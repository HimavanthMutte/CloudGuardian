import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
    try {
        const token = cookies().get('token')?.value;
        if (!token) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        // Verify token (optional strictly here if middleware exists, but good practice)
        try {
            jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod');
        } catch (e) {
            return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category'); // 'attack', 'ids', 'system_audit'
        const limitParam = searchParams.get('limit');
        const limit = limitParam ? parseInt(limitParam) : 50;

        await dbConnect();

        const query: any = {};
        if (category) {
            query.category = category;
        }

        // Fetch logs sorted by timestamp descending
        const logs = await Log.find(query)
            .sort({ timestamp: -1 })
            .limit(limit)
            .lean(); // Convert to plain JS objects

        // Map _id to id for frontend compatibility if needed, though usually _id is fine
        const formattedLogs = logs.map(log => ({
            id: log._id.toString(),
            ...log,
            _id: undefined
        }));

        return NextResponse.json(formattedLogs, { status: 200 });

    } catch (error: any) {
        console.error('Logs API Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        // Allow POST without auth for simulation? 
        // For security, usually requires an API Key or Auth Token.
        // Since the attack simulator runs in the client (which has auth), we can check auth.
        const token = cookies().get('token')?.value;
        // For a real IDS, this would use a machine-to-machine API key. 
        // For this simulation running in client, we use the user's token.

        if (!token) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();

        // Force category to 'attack' if it looks like an attack
        const category = body.category || 'attack';

        await dbConnect();

        const logData = {
            ...body,
            category,
            timestamp: body.timestamp || new Date(),
        };

        const log = await Log.create(logData);

        return NextResponse.json(log, { status: 201 });

    } catch (error: any) {
        console.error('Log Ingestion Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
