import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import BlockedIp from '@/models/BlockedIp';
import { exec } from 'child_process';

export const dynamic = 'force-dynamic';

/**
 * Helper: Remove iptables DROP rule locally (on the same server where Next.js runs)
 */
function unblockIpLocally(ip: string): Promise<void> {
    return new Promise((resolve, reject) => {
        // Run the iptables command locally (without SSH)
        const cmd = `iptables -D INPUT -s ${ip} -j DROP`;

        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                console.error('iptables UNBLOCK error:', stderr);
                reject(new Error(stderr));
            } else {
                resolve();
            }
        });
    });
}

/**
 * GET — Fetch blocked IPs
 */
export async function GET() {
    try {
        await dbConnect();

        // Fetch all blocked IPs sorted by the time they were blocked (descending)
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

/**
 * POST — UNBLOCK IP
 */
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { ip, action } = body; // action: 'UNBLOCK' or 'BLOCK' (for future use)

        if (!ip || !action) {
            return NextResponse.json(
                { message: 'Missing required fields: ip, action' },
                { status: 400 }
            );
        }

        await dbConnect();

        if (action === 'UNBLOCK') {

            // 1️⃣ Remove firewall rule locally (on the same server where Next.js app is running)
            await unblockIpLocally(ip);

            // 2️⃣ Update DB state to 'UNBLOCKED'
            await BlockedIp.findOneAndUpdate(
                { ip },
                { status: 'UNBLOCKED' },
                { new: true }
            );

            return NextResponse.json(
                { message: `IP ${ip} unblocked successfully` },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { message: 'Invalid action' },
            { status: 400 }
        );

    } catch (error) {
        console.error('IP Management Action Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
