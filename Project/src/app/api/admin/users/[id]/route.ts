import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        const token = cookies().get('token')?.value;
        if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const secret = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod';
        const decoded: any = jwt.verify(token, secret);

        if (decoded.role !== 'admin') {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        await dbConnect();
        await User.findByIdAndDelete(params.id);

        return NextResponse.json({ message: 'User deleted' }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    try {
        const token = cookies().get('token')?.value;
        if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const secret = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod';
        const decoded: any = jwt.verify(token, secret);

        if (decoded.role !== 'admin') {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        const body = await req.json();
        await dbConnect();

        const user = await User.findByIdAndUpdate(params.id, body, { new: true });

        return NextResponse.json(user, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
