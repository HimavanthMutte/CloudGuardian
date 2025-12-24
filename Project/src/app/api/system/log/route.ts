import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export const runtime = 'nodejs'; // 🔥 IMPORTANT

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await dbConnect();

    await Log.create({
      category: 'traffic',
      severity: 'info',
      message: `HTTP ${body.http_method} ${body.endpoint}`,
      sourceIp: body.source_ip,
      timestamp: new Date(body.timestamp),
      details: body,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
