import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

// GET /api/blogs - Fetch all blogs
export async function GET(req: Request) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');
        const skip = (page - 1) * limit;

        const blogs = await Blog.find()
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await Blog.countDocuments();

        return NextResponse.json({
            blogs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Get Blogs Error:', error);
        return NextResponse.json(
            { message: 'Failed to fetch blogs' },
            { status: 500 }
        );
    }
}

// POST /api/blogs - Create a new blog
export async function POST(req: Request) {
    try {
        // Verify authentication
        const cookieStore = cookies();
        const token = cookieStore.get('token')?.value;

        if (!token) {
            return NextResponse.json(
                { message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const decoded: any = jwt.verify(
            token,
            process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-prod'
        );

        await dbConnect();

        const body = await req.json();
        const { title, content, excerpt, coverImage, tags } = body;

        if (!title || !content) {
            return NextResponse.json(
                { message: 'Title and content are required' },
                { status: 400 }
            );
        }

        // Fetch user details
        const user = await User.findById(decoded.userId);
        if (!user) {
            return NextResponse.json(
                { message: 'User not found' },
                { status: 404 }
            );
        }

        // Create blog
        const blog = await Blog.create({
            title,
            content,
            excerpt: excerpt || content.substring(0, 200),
            author: user._id,
            authorName: user.displayName || user.email,
            coverImage: coverImage || undefined,
            tags: tags || []
        });

        return NextResponse.json(
            { blog, message: 'Blog created successfully' },
            { status: 201 }
        );

    } catch (error: any) {
        console.error('Create Blog Error:', error);
        return NextResponse.json(
            { message: 'Failed to create blog' },
            { status: 500 }
        );
    }
}
