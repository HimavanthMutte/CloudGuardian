
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export const runtime = 'nodejs';

export async function GET() {
    try {
        await dbConnect();

        // Count logs with category 'traffic'
        const count = await Log.countDocuments({ category: 'traffic' });

        return NextResponse.json({ count });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch traffic stats' }, { status: 500 });
    }
}
