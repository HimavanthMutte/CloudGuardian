'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import useSWR from 'swr';

const coverImages = [
    { value: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80', label: 'Cloud & Technology' },
    { value: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80', label: 'Network Security' },
    { value: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80', label: 'Cybersecurity Monitoring' },
    { value: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80', label: 'AI & Technology' },
];

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EditBlogPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { toast } = useToast();
    const { data, isLoading: isLoadingBlog } = useSWR(`/api/blogs/${params.id}`, fetcher);

    const [isLoading, setIsLoading] = useState(false);
    const [imageOption, setImageOption] = useState<'none' | 'url' | 'upload'>('url');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [uploadedImageUrl, setUploadedImageUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        excerpt: '',
        coverImage: '',
        tags: ''
    });

    // Pre-fill form when blog data loads
    useEffect(() => {
        if (data?.blog) {
            const blog = data.blog;
            setFormData({
                title: blog.title || '',
                content: blog.content || '',
                excerpt: blog.excerpt || '',
                coverImage: blog.coverImage || '',
                tags: blog.tags?.join(', ') || ''
            });

            // Determine image option
            if (!blog.coverImage) {
                setImageOption('none');
            } else if (blog.coverImage.startsWith('/uploads/')) {
                setImageOption('upload');
                setUploadedImageUrl(blog.coverImage);
            } else {
                setImageOption('url');
            }
        }
    }, [data]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            toast({
                title: 'Invalid File',
                description: 'Please select an image file.',
                variant: 'destructive',
            });
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast({
                title: 'File Too Large',
                description: 'Please select an image smaller than 5MB.',
                variant: 'destructive',
            });
            return;
        }

        setUploadedFile(file);

        // Upload immediately
        setIsUploading(true);
        try {
            const uploadFormData = new FormData();
            uploadFormData.append('file', file);

            const response = await fetch('/api/upload/image', {
                method: 'POST',
                body: uploadFormData,
            });

            const uploadData = await response.json();

            if (!response.ok) {
                throw new Error(uploadData.message || 'Failed to upload image');
            }

            setUploadedImageUrl(uploadData.imageUrl);
            toast({
                title: 'Image Uploaded!',
                description: 'Your image has been uploaded successfully.',
            });
        } catch (error: any) {
            toast({
                title: 'Upload Failed',
                description: error.message || 'Failed to upload image.',
                variant: 'destructive',
            });
            setUploadedFile(null);
        } finally {
            setIsUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.content) {
            toast({
                title: 'Validation Error',
                description: 'Please fill in title and content fields.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);

        try {
            const tagsArray = formData.tags
                .split(',')
                .map(tag => tag.trim())
                .filter(tag => tag.length > 0);

            // Determine final cover image
            let finalCoverImage: string | undefined;
            if (imageOption === 'upload' && uploadedImageUrl) {
                finalCoverImage = uploadedImageUrl;
            } else if (imageOption === 'url') {
                finalCoverImage = formData.coverImage;
            }
            // If imageOption is 'none', finalCoverImage remains undefined

            const response = await fetch(`/api/blogs/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: formData.title,
                    content: formData.content,
                    excerpt: formData.excerpt || formData.content.substring(0, 200),
                    coverImage: finalCoverImage,
                    tags: tagsArray
                }),
            });

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.message || 'Failed to update blog');
            }

            toast({
                title: 'Blog Updated!',
                description: 'Your blog post has been updated successfully.',
            });

            router.push(`/dashboard/blogs/${params.id}`);
        } catch (error: any) {
            toast({
                title: 'Error',
                description: error.message || 'An unexpected error occurred.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoadingBlog) {
        return (
            <div className="space-y-6">
                <div className="h-10 w-32 bg-muted rounded animate-pulse" />
                <Card>
                    <CardHeader>
                        <div className="h-8 bg-muted rounded animate-pulse mb-2" />
                        <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="h-10 bg-muted rounded animate-pulse" />
                            <div className="h-32 bg-muted rounded animate-pulse" />
                            <div className="h-64 bg-muted rounded animate-pulse" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (!data?.blog) {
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
                        <p className="text-destructive">Blog not found.</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <Link href={`/dashboard/blogs/${params.id}`}>
                <Button variant="ghost">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                </Button>
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle>Edit Blog Post</CardTitle>
                    <CardDescription>
                        Update your blog post details
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                placeholder="Enter blog title..."
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                disabled={isLoading}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="excerpt">Excerpt (Optional)</Label>
                            <Textarea
                                id="excerpt"
                                placeholder="Brief summary of your blog post..."
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                disabled={isLoading}
                                rows={3}
                            />
                            <p className="text-xs text-muted-foreground">
                                If not provided, the first 200 characters of your content will be used.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content *</Label>
                            <Textarea
                                id="content"
                                placeholder="Write your blog content here..."
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                disabled={isLoading}
                                rows={15}
                                required
                                className="font-mono text-sm"
                            />
                        </div>

                        <div className="space-y-4">
                            <Label>Cover Image (Optional)</Label>
                            <RadioGroup value={imageOption} onValueChange={(value: any) => setImageOption(value)} disabled={isLoading}>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="none" id="none" />
                                    <Label htmlFor="none" className="font-normal cursor-pointer">No Image</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="url" id="url" />
                                    <Label htmlFor="url" className="font-normal cursor-pointer">Select from Unsplash</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="upload" id="upload" />
                                    <Label htmlFor="upload" className="font-normal cursor-pointer">Upload Your Own</Label>
                                </div>
                            </RadioGroup>

                            {imageOption === 'url' && (
                                <Select
                                    value={formData.coverImage}
                                    onValueChange={(value) => setFormData({ ...formData, coverImage: value })}
                                    disabled={isLoading}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a cover image" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {coverImages.map((image) => (
                                            <SelectItem key={image.value} value={image.value}>
                                                {image.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}

                            {imageOption === 'upload' && (
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            disabled={isLoading || isUploading}
                                            className="cursor-pointer"
                                        />
                                    </div>
                                    {isUploading && (
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Uploading...</span>
                                        </div>
                                    )}
                                    {uploadedImageUrl && !isUploading && (
                                        <div className="flex items-center gap-2 text-sm text-green-600">
                                            <ImageIcon className="h-4 w-4" />
                                            <span>Image uploaded successfully</span>
                                        </div>
                                    )}
                                    <p className="text-xs text-muted-foreground">
                                        Maximum file size: 5MB. Supported formats: JPG, PNG, WebP, GIF
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tags">Tags (Optional)</Label>
                            <Input
                                id="tags"
                                placeholder="security, cloud, network (comma-separated)"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                disabled={isLoading}
                            />
                            <p className="text-xs text-muted-foreground">
                                Separate multiple tags with commas.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <Button type="submit" disabled={isLoading || isUploading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {isLoading ? 'Updating...' : 'Update Blog'}
                            </Button>
                            <Link href={`/dashboard/blogs/${params.id}`}>
                                <Button type="button" variant="outline" disabled={isLoading}>
                                    Cancel
                                </Button>
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
