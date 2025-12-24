import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Log from '@/models/Log';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await dbConnect();

        // Last 30 minutes
        const since = new Date(Date.now() - 30 * 60 * 1000);

        const logs = await Log.aggregate([
  {
    $match: {
      category: 'traffic',
      timestamp: { $gte: since }
    }
  },
  {
    $group: {
      _id: {
        minute: {
          $dateToString: {
            format: "%H:%M",
            date: "$timestamp"
          }
        }
      },
      requests: { $sum: 1 }
    }
  },
  { $sort: { "_id.minute": 1 } }
]);

        // Normalize output for chart
        const trafficData = logs.map(item => ({
            time: item._id.minute,
            requests: item.requests
        }));

        return NextResponse.json(trafficData, { status: 200 });

    } catch (error) {
        console.error('Traffic API Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
