import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

// GET /api/blogs/[id] - Fetch a single blog by ID
export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        await dbConnect();

        const blog = await Blog.findById(params.id).lean();

        if (!blog) {
            return NextResponse.json(
                { message: 'Blog not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ blog }, { status: 200 });

    } catch (error: any) {
        console.error('Get Blog Error:', error);
        return NextResponse.json(
            { message: 'Failed to fetch blog' },
            { status: 500 }
        );
    }
}

// PUT /api/blogs/[id] - Update a blog post
export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        await dbConnect();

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

        const user = await User.findById(decoded.userId);

        if (!user) {
            return NextResponse.json(
                { message: 'User not found' },
                { status: 404 }
            );
        }

        // Find the blog
        const blog = await Blog.findById(params.id);

        if (!blog) {
            return NextResponse.json(
                { message: 'Blog not found' },
                { status: 404 }
            );
        }

        // Check if user is the author
        if (blog.author.toString() !== user._id.toString()) {
            return NextResponse.json(
                { message: 'Forbidden: You can only edit your own blogs' },
                { status: 403 }
            );
        }

        // Get update data
        const { title, content, excerpt, coverImage, tags } = await req.json();

        // Update blog
        blog.title = title || blog.title;
        blog.content = content || blog.content;
        blog.excerpt = excerpt || content?.substring(0, 200) || blog.excerpt;
        blog.coverImage = coverImage !== undefined ? coverImage : blog.coverImage;
        blog.tags = tags || blog.tags;

        await blog.save();

        return NextResponse.json(
            { message: 'Blog updated successfully', blog },
            { status: 200 }
        );

    } catch (error: any) {
        console.error('Update Blog Error:', error);
        return NextResponse.json(
            { message: 'Failed to update blog' },
            { status: 500 }
        );
    }
}

// DELETE /api/blogs/[id] - Delete a blog post
export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        await dbConnect();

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

        const user = await User.findById(decoded.userId);

        if (!user) {
            return NextResponse.json(
                { message: 'User not found' },
                { status: 404 }
            );
        }

        // Find the blog
        const blog = await Blog.findById(params.id);

        if (!blog) {
            return NextResponse.json(
                { message: 'Blog not found' },
                { status: 404 }
            );
        }

        // Check if user is the author
        if (blog.author.toString() !== user._id.toString()) {
            return NextResponse.json(
                { message: 'Forbidden: You can only delete your own blogs' },
                { status: 403 }
            );
        }

        // Delete blog
        await Blog.findByIdAndDelete(params.id);

        return NextResponse.json(
            { message: 'Blog deleted successfully' },
            { status: 200 }
        );

    } catch (error: any) {
        console.error('Delete Blog Error:', error);
        return NextResponse.json(
            { message: 'Failed to delete blog' },
            { status: 500 }
        );
    }
}
