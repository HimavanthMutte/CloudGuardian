'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
    const loginImage = PlaceHolderImages.find((img) => img.id === 'login-image');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { toast } = useToast();

    const handleRequestReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            setIsSubmitted(true);
            toast({
                title: 'Request Sent',
                description: 'If an account exists, you will receive a reset link.',
            });

            // For demo purposes, we log the debug link if provided
            if (data.debug_reset_token) {
                console.log("DEBUG: Reset token is", data.debug_reset_token);
                console.log("DEBUG: URL is", `${window.location.origin}/reset-password?token=${data.debug_reset_token}`);
            }

        } catch (e: any) {
            toast({
                title: 'Error',
                description: e.message || 'Failed to send reset request.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-background">
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-card">
                <Card className="w-full max-w-sm border-0 shadow-none">
                    <CardHeader className="space-y-1 text-center">
                        <div className="flex justify-center pb-2">
                            <Logo className="h-10 w-10 text-primary" />
                        </div>
                        <CardTitle className="text-2xl">Reset Password</CardTitle>
                        <CardDescription>
                            {isSubmitted
                                ? "Check your email (or console for demo) for the reset link."
                                : "Enter your email to receive a password reset link."
                            }
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!isSubmitted ? (
                            <form onSubmit={handleRequestReset} className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                                </Button>
                            </form>
                        ) : (
                            <div className="text-center space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    We've sent a password reset link to <strong>{email}</strong>.
                                </p>
                                <Button variant="outline" onClick={() => setIsSubmitted(false)} className="w-full">
                                    Use a different email
                                </Button>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Link
                            href="/login"
                            className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Login
                        </Link>
                    </CardFooter>
                </Card>
            </div>
            <div className="w-1/2 relative hidden md:block border-l">
                {loginImage && (
                    <Image
                        src={loginImage.imageUrl}
                        alt={loginImage.description}
                        fill
                        className="object-cover"
                    />
                )}
            </div>
        </div>
    );
}
