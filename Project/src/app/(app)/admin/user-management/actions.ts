'use server';

import admin from 'firebase-admin';
import { getApps, initializeApp, credential } from 'firebase-admin/app';

// This is a server-only file. We initialize the Admin SDK here.
// This is the correct and robust way to initialize the Admin SDK in a Next.js Server Action environment.
if (!getApps().length) {
  try {
    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (!serviceAccountKey || serviceAccountKey.trim() === '""' || serviceAccountKey.trim() === "''" || serviceAccountKey.trim() === 'YOUR_KEY_HERE') {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set, is empty, or is a placeholder. Please provide a valid service account key in your .env file.');
    }
    
    let serviceAccount;
    try {
      serviceAccount = JSON.parse(serviceAccountKey);
    } catch (e: any) {
      throw new Error(`The FIREBASE_SERVICE_ACCOUNT_KEY is not a valid JSON object. Please check the formatting. Parsing error: ${e.message}`);
    }

    initializeApp({
      credential: credential.cert(serviceAccount),
    });
  } catch (error: any) {
    console.error('CRITICAL: Firebase Admin SDK initialization failed.');
    console.error('Specific Error:', error.message);
    // Re-throw the specific, actionable error to the client.
    throw new Error(`Firebase Admin SDK could not be initialized: ${error.message}`);
  }
}


const adminAuth = admin.auth();
const adminFirestore = admin.firestore();


interface CreateUserDocumentsInput {
  userId: string;
  email: string;
  username: string;
}

export async function createUserDocuments(input: CreateUserDocumentsInput) {
  const { userId, email, username } = input;

  const userDocRef = adminFirestore.collection('users').doc(userId);
  
  // All new users from public registration are unapproved by default.
  await userDocRef.set({
    id: userId,
    username: username,
    email: email,
    approved: false, 
    websiteUrl: 'https://webapp-prod.com',
    emailVerified: false,
  });

  return { success: true };
}


interface CreateAdminUserInput {
  email: string;
  username: string;
  userId: string;
}

export async function createAdminUser(input: CreateAdminUserInput) {
  const { userId, email, username } = input;

  const batch = adminFirestore.batch();

  // 1. Create the user's profile document in /users (admins are also users)
  const userDocRef = adminFirestore.collection('users').doc(userId);
  batch.set(userDocRef, {
    id: userId,
    username: username,
    email: email,
    approved: true, // Admins are always approved
    websiteUrl: 'https://webapp-prod.com',
    emailVerified: false, // Will be updated by a trigger or callback later
  });

  // 2. Create the admin role document in /admins
  const adminDocRef = adminFirestore.collection('admins').doc(userId);
  batch.set(adminDocRef, {
    id: userId,
    username: username,
    email: email,
    emailVerified: false, // Initially false
  });

  // 3. Commit the batch write
  await batch.commit();

  // 4. Set a custom claim on the user to identify them as an admin
  await adminAuth.setCustomUserClaims(userId, { admin: true });
  
  return { success: true };
}


interface DeleteUserInput {
  userId: string;
}

export async function deleteUser(input: DeleteUserInput) {
  if (!input.userId) {
    throw new Error('User ID is required');
  }

  try {
    // Start a batch write to ensure atomicity
    const batch = adminFirestore.batch();

    // 1. Delete from Firebase Authentication
    await adminAuth.deleteUser(input.userId);

    // 2. Delete the user document from Firestore
    const userDocRef = adminFirestore.collection('users').doc(input.userId);
    batch.delete(userDocRef);

    // 3. Delete the admin role document if it exists
    const adminRoleDocRef = adminFirestore.collection('admins').doc(input.userId);
    // We can just delete it; if it doesn't exist, this operation does nothing.
    batch.delete(adminRoleDocRef);

    // Commit the batch
    await batch.commit();

    return { success: true, message: `User ${input.userId} deleted successfully.` };
  } catch (error: any) {
    console.error('Error deleting user:', error);
    // Re-throw a more generic error to the client to avoid leaking implementation details
    throw new Error(`Failed to delete user: ${error.message}`);
  }
}
