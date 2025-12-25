import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch logs categorized as 'system_audit'
        const logs = await Log.find({ category: 'system_audit' }).sort({ timestamp: -1 });

        // Map to API contract expected by frontend
        const auditLogs = logs.map(log => ({
            id: log._id,
            timestamp: log.timestamp,
            user: log.actorId || 'SYSTEM', // Ideally populate this, but for now ID or 'SYSTEM'
            action: log.action || 'UNKNOWN',
            details: log.message
        }));

        return NextResponse.json(auditLogs, { status: 200 });

    } catch (error) {
        console.error('Audit Logs Fetch Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
