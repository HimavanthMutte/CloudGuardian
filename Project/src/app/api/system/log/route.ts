import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Force Node.js runtime for file system access
export const runtime = 'nodejs';

export async function POST(req: Request) {
    try {
        const logEntry = await req.json();

        // Define log directory and file
        // In production/VM, this will be relative to where `npm start` is run
        const logDir = path.join(process.cwd(), 'logs');
        const logFile = path.join(logDir, 'access.log');

        // Ensure logs directory exists
        if (!fs.existsSync(logDir)) {
            fs.mkdirSync(logDir, { recursive: true });
        }

        // Prepare log line
        const logLine = JSON.stringify(logEntry) + '\n';

        // Append to file asynchronously
        fs.appendFile(logFile, logLine, (err) => {
            if (err) console.error('Failed to write to log file:', err);
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Logging API Error:', error);
        return NextResponse.json(
            { success: false },
            { status: 500 }
        );
    }
}
