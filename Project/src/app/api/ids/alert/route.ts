import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import BlockedIp from '@/models/BlockedIp';
import Log from '@/models/Log';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { attack_type, source_ip, timestamp, metric } = body;

        if (!source_ip || !attack_type || !timestamp) {
            return NextResponse.json(
                { message: 'Missing required fields: attack_type, source_ip, timestamp' },
                { status: 400 }
            );
        }

        await dbConnect();

        // 1. Integration: Upsert BlockedIp
        let blockedIp = await BlockedIp.findOne({ ip: source_ip });
        let status = 'BLOCKED'; // Default status for new attacks

        if (!blockedIp) {
            blockedIp = new BlockedIp({
                ip: source_ip,
                reason: `IDS Alert: ${attack_type}`,
                status: 'BLOCKED',
                blockedAt: new Date(timestamp),
                metadata: {
                    attackType: attack_type,
                    lastDetectedAt: new Date(timestamp),
                    source: 'IDS'
                }
            });
        } else {
            blockedIp.metadata = {
                attackType: attack_type,
                lastDetectedAt: new Date(timestamp),
                source: 'IDS'
            };
            blockedIp.blockedAt = new Date(timestamp);
            blockedIp.reason = `IDS Alert: ${attack_type}`;
            blockedIp.status = 'BLOCKED';
        }

        await blockedIp.save();

        // 2. Integration: Log to Log model with STATUS
        // This is crucial for the history view
        await Log.create({
            category: 'ids',
            severity: 'high',
            message: `IDS detected ${attack_type} from ${source_ip}`,
            sourceIp: source_ip,
            attackType: attack_type,
            details: {
                metric,
                timestamp,
                status: 'Blocked' // Explicitly logging the status action taken
            }
        });

        return NextResponse.json({ message: 'Alert processed' }, { status: 200 });

    } catch (error) {
        console.error('IDS Alert Ingestion Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
