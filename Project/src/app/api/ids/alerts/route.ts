import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch logs categorized as 'ids'
        const logs = await Log.find({ category: 'ids' }).sort({ timestamp: -1 });

        // Map to API contract
        // Map to API contract
        const alerts = logs.map(log => {
            let severity = log.severity || 'high';
            let attackType = log.attackType || 'Unknown';

            // Normalize Name: Replace underscores with spaces and enforce Title Case
            // (PORT_SCAN -> Port Scan, port scan -> Port Scan)
            if (typeof attackType === 'string') {
                attackType = attackType
                    .replace(/_/g, ' ')
                    .toLowerCase()
                    .replace(/\b\w/g, c => c.toUpperCase())
                    .trim();
            }

            // Custom severity rules
            if (typeof attackType === 'string') {
                const lowerType = attackType.toLowerCase();

                if (lowerType.includes('dos') || lowerType.includes('denial of service')) {
                    severity = 'Critical';
                } else if (lowerType.includes('port scan')) {
                    severity = 'High';
                } else {
                    // Syn Flood and all others
                    severity = 'Warning';
                }
            } else {
                severity = 'Warning';
            }

            return {
                id: log._id,
                timestamp: log.timestamp,
                type: attackType, // Return normalized name
                severity: severity,
                source_ip: log.sourceIp,
                status: log.details?.status || 'Active',
                description: log.message
            };
        });

        return NextResponse.json(alerts, { status: 200 });

    } catch (error) {
        console.error('IDS Alerts Fetch Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
