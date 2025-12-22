'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Image from 'next/image';
import Link from 'next/link';
import useSWR from 'swr';
import { ArrowLeft, Calendar, User, Edit, Trash2 } from 'lucide-react';
import FormattedTime from '@/components/formatted-time';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function BlogDetailPage({ params }: { params: { id: string } }) {
    const { data, isLoading, error } = useSWR(`/api/blogs/${params.id}`, fetcher);
    const { user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const blog = data?.blog;
    const isAuthor = user && blog && blog.author === user._id;

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            const response = await fetch(`/api/blogs/${params.id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to delete blog');
            }

            toast({
                title: 'Blog Deleted',
                description: 'Your blog post has been deleted successfully.',
            });

            router.push('/dashboard/blogs');
        } catch (error: any) {
            toast({
                title: 'Error',
                description: error.message || 'Failed to delete blog.',
                variant: 'destructive',
            });
            setIsDeleting(false);
            setShowDeleteDialog(false);
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-8 w-32 bg-muted rounded animate-pulse" />
                <Card>
                    <div className="h-96 bg-muted animate-pulse" />
                    <CardHeader>
                        <div className="h-10 bg-muted rounded animate-pulse mb-4" />
                        <div className="h-6 bg-muted rounded animate-pulse w-1/2 mb-2" />
                        <div className="h-40 bg-muted rounded animate-pulse" />
                    </CardHeader>
                </Card>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="space-y-6">
                <Link href="/dashboard/blogs">
                    <Button variant="ghost">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Blogs
                    </Button>
                </Link>
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-destructive">Failed to load blog. Please try again later.</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <Link href="/dashboard/blogs">
                    <Button variant="ghost">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Blogs
                    </Button>
                </Link>

                {isAuthor && (
                    <div className="flex gap-2">
                        <Link href={`/dashboard/blogs/${params.id}/edit`}>
                            <Button variant="outline">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </Button>
                        </Link>
                        <Button
                            variant="destructive"
                            onClick={() => setShowDeleteDialog(true)}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </Button>
                    </div>
                )}
            </div>

            <article>
                <Card className="overflow-hidden">
                    {blog.coverImage && (
                        <div className="relative h-96 w-full bg-muted">
                            <Image
                                src={blog.coverImage}
                                alt={blog.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    )}
                    <CardHeader className="space-y-4">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight mb-4">
                                {blog.title}
                            </h1>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    <span className="font-medium">{blog.authorName}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <FormattedTime timestamp={blog.createdAt} />
                                </div>
                            </div>
                        </div>

                        {blog.tags && blog.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {blog.tags.map((tag: string) => (
                                    <Badge key={tag} variant="secondary">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </CardHeader>
                    <CardContent className="prose prose-neutral dark:prose-invert max-w-none">
                        <div className="whitespace-pre-wrap">{blog.content}</div>
                    </CardContent>
                </Card>
            </article>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your blog post.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {isDeleting ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
