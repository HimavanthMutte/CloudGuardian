'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from 'next/image';
import Link from 'next/link';
import useSWR from 'swr';
import { Calendar, User, ArrowRight, PenSquare } from 'lucide-react';
import FormattedTime from '@/components/formatted-time';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function BlogsPage() {
    const { data, isLoading, error } = useSWR('/api/blogs?limit=20', fetcher);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Blogs</h1>
                    <p className="text-muted-foreground mt-2">
                        Explore the latest insights on cybersecurity, cloud security, and threat detection
                    </p>
                </div>
                <Link href="/dashboard/blogs/new">
                    <Button>
                        <PenSquare className="mr-2 h-4 w-4" />
                        Write New Blog
                    </Button>
                </Link>
            </div>

            {isLoading && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="overflow-hidden">
                            <div className="h-48 bg-muted animate-pulse" />
                            <CardHeader>
                                <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                                <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            )}

            {error && (
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-destructive">Failed to load blogs. Please try again later.</p>
                    </CardContent>
                </Card>
            )}

            {!isLoading && data?.blogs && data.blogs.length === 0 && (
                <Card>
                    <CardContent className="pt-6 text-center">
                        <p className="text-muted-foreground">No blogs found. Be the first to write one!</p>
                    </CardContent>
                </Card>
            )}

            {!isLoading && data?.blogs && data.blogs.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {data.blogs.map((blog: any) => (
                        <Card key={blog._id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                            {blog.coverImage && (
                                <div className="relative h-48 w-full bg-muted">
                                    <Image
                                        src={blog.coverImage}
                                        alt={blog.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                                <CardDescription className="line-clamp-3">
                                    {blog.excerpt || blog.content.substring(0, 150) + '...'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {blog.tags?.slice(0, 3).map((tag: string) => (
                                        <Badge key={tag} variant="secondary">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <User className="h-4 w-4" />
                                        <span>{blog.authorName}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        <FormattedTime timestamp={blog.createdAt} />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Link href={`/dashboard/blogs/${blog._id}`} className="w-full">
                                    <Button variant="outline" className="w-full group">
                                        Read More
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
