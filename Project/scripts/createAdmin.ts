
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import User from '../src/models/User';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function forceAdmin() {
    const email = "himu.mutte5@gmail.com";
    const password = "HHimavanth123";

    if (!process.env.MONGODB_URI) {
        console.error('Error: MONGODB_URI is not defined in .env.local');
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log('User found. Updating role to admin...');
            existingUser.role = 'admin';
            // If you want to update password as well:
            // const salt = await bcrypt.genSalt(10);
            // existingUser.passwordHash = await bcrypt.hash(password, salt);
            await existingUser.save();
            console.log(`User ${email} updated to admin.`);
        } else {
            console.log('User not found. Creating new admin user...');
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(password, salt);

            const newUser = await User.create({
                email,
                passwordHash,
                role: 'admin',
                displayName: 'Admin User',
            });
            console.log(`Admin user created: ${newUser.email}`);
        }

    } catch (error) {
        console.error('Error creating/updating admin:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
        process.exit(0);
    }
}

forceAdmin();
