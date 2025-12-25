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
            const attackType = log.attackType || 'Unknown';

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
                timestamp: log.timestamp, // or log.details?.timestamp if we want the IDS timestamp vs server receipt time
                type: attackType,
                severity: severity,
                source_ip: log.sourceIp,
                status: log.details?.status || 'Active', // Fallback to Active if not logged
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
