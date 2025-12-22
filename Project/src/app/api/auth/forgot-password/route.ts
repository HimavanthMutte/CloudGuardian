import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json(
                { message: 'Email is required' },
                { status: 400 }
            );
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            // For security reasons, don't reveal if user exists
            return NextResponse.json(
                { message: 'If an account with that email exists, a reset link has been generated.' },
                { status: 200 }
            );
        }

        // Generate token
        const token = crypto.randomBytes(32).toString('hex');
        const expires = new Date(Date.now() + 3600000); // 1 hour from now

        user.resetPasswordToken = token;
        user.resetPasswordExpires = expires;
        await user.save();

        // In a real app, you would send an email here.
        // For this demo, we'll return the token in the response or just log it.
        console.log(`Password reset token for ${email}: ${token}`);

        // Construct the reset URL
        const resetUrl = `${new URL(req.url).origin}/reset-password?token=${token}`;
        console.log(`Reset URL: ${resetUrl}`);

        return NextResponse.json(
            {
                message: 'If an account with that email exists, a reset link has been generated.',
                // Returning token for demo/testing purposes
                debug_reset_token: token
            },
            { status: 200 }
        );

    } catch (error: any) {
        console.error('Forgot Password Error:', error);
        return NextResponse.json(
            { message: 'Failed to process request' },
            { status: 500 }
        );
    }
}
