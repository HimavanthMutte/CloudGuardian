import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        await dbConnect();

        await Log.create({
            category: 'traffic',           // 🔥 THIS IS IMPORTANT
            severity: 'info',
            message: `HTTP ${body.http_method} ${body.endpoint}`,
            sourceIp: body.source_ip,
            userId: body.user_id,
            timestamp: new Date(body.timestamp),
            details: {
                method: body.http_method,
                endpoint: body.endpoint,
                statusCode: body.status_code,
                responseTimeMs: body.response_time_ms,
                userAgent: body.user_agent,
            }
        });

        return NextResponse.json({ success: true }, { status: 200 });

    } catch (err) {
        console.error('System Log Error:', err);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
