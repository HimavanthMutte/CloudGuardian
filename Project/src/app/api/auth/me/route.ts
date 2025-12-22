import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';

export async function GET(req: Request) {
    try {
        const token = cookies().get('token')?.value;

        if (!token) {
            return NextResponse.json(
                { message: 'Not authenticated' },
                { status: 401 }
            );
        }

        const secret = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod';

        let decoded: any;
        try {
            decoded = jwt.verify(token, secret);
        } catch (e) {
            return NextResponse.json(
                { message: 'Invalid token' },
                { status: 401 }
            );
        }

        await dbConnect();
        const user = await User.findById(decoded.userId);

        if (!user) {
            return NextResponse.json(
                { message: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                user: {
                    _id: user._id,
                    email: user.email,
                    role: user.role,
                    displayName: user.displayName,
                    approved: user.approved
                }
            },
            { status: 200 }
        );

    } catch (error: any) {
        console.error('Auth Check Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function PATCH(req: Request) {
    try {
        const token = cookies().get('token')?.value;
        if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const secret = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod';
        let decoded: any;
        try {
            decoded = jwt.verify(token, secret);
        } catch (e) {
            return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
        }

        const body = await req.json();
        const { displayName } = body;

        await dbConnect();
        const user = await User.findByIdAndUpdate(
            decoded.userId,
            { displayName },
            { new: true }
        );

        if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

        return NextResponse.json({
            user: {
                _id: user._id,
                email: user.email,
                role: user.role,
                displayName: user.displayName,
                approved: user.approved
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Profile Update Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
