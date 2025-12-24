
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { startOfMinute, subMinutes, format, isAfter } from 'date-fns';

// Force Node.js runtime for file system access and disable caching
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const logDir = path.join(process.cwd(), 'logs');
        const logFile = path.join(logDir, 'access.log');

        if (!fs.existsSync(logFile)) {
            // Return empty data if no logs yet
            return NextResponse.json([]);
        }

        const fileContent = await fs.promises.readFile(logFile, 'utf-8');
        const lines = fileContent.split('\n').filter(line => line.trim());

        // Get logs from the last 30 minutes
        const now = new Date();
        const thirtyMinutesAgo = subMinutes(now, 30);

        // Group by minute
        const groupedData: Record<string, number> = {};

        // Initialize all minutes to 0 to ensure continuous graph
        for (let i = 0; i < 30; i++) {
            const time = subMinutes(now, i);
            const timeKey = format(time, 'HH:mm');
            groupedData[timeKey] = 0;
        }

        lines.forEach(line => {
            try {
                const log = JSON.parse(line);
                if (log.timestamp) {
                    const logTime = new Date(log.timestamp);
                    if (isAfter(logTime, thirtyMinutesAgo)) {
                        const timeKey = format(logTime, 'HH:mm');
                        if (groupedData[timeKey] !== undefined) {
                            groupedData[timeKey]++;
                        }
                    }
                }
            } catch (e) {
                // Skip malformed lines
            }
        });

        // Convert to array and sort by time
        // We need to sort by the actual time, not just the HH:mm string which might wrap around midnight
        // But for last 30 mins, HH:mm sort might break if it crosses midnight (e.g. 23:50 to 00:20)
        // Better to reconstruct the order based on the 30 minute buckets we created.

        const result = [];
        for (let i = 29; i >= 0; i--) {
            const time = subMinutes(now, i);
            const timeKey = format(time, 'HH:mm');
            result.push({
                time: timeKey,
                requests: groupedData[timeKey] || 0
            });
        }

        return NextResponse.json(result);
    } catch (err) {
        console.error('Error fetching traffic data:', err);
        return NextResponse.json({ error: 'Failed to fetch traffic data' }, { status: 500 });
    }
}
