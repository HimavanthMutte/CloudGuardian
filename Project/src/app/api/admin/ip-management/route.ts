import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import BlockedIp from '@/models/BlockedIp';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all blocked IPs (and unblocked ones if we want specific history, 
        // but typically management view shows active blocks or all history. 
        // Given current UI shows "Unblock" button, it likely implies listing 'BLOCKED' entries primarily, 
        // but user might want to see history. Let's return all for now to be safe, sorted by blockedAt.
        const ips = await BlockedIp.find({}).sort({ blockedAt: -1 });

        return NextResponse.json(ips, { status: 200 });

    } catch (error) {
        console.error('IP Management API Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { ip, action } = body; // action: 'UNBLOCK' or 'BLOCK' (if manual block added later)

        if (!ip || !action) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }

        await dbConnect();

        if (action === 'UNBLOCK') {
            await BlockedIp.findOneAndUpdate(
                { ip },
                { status: 'UNBLOCKED' },
                { new: true }
            );
            return NextResponse.json({ message: 'IP Unblocked successfully' }, { status: 200 });
        }

        // Potential future manual block handling here

        return NextResponse.json({ message: 'Invalid action' }, { status: 400 });

    } catch (error) {
        console.error('IP Management Action Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
