'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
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
import { Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function ResetPasswordPage() {
    const loginImage = PlaceHolderImages.find((img) => img.id === 'login-image');
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (!token) {
            toast({
                title: 'Invalid Request',
                description: 'No reset token found in the URL.',
                variant: 'destructive',
            });
            router.push('/login');
        }
    }, [token, router, toast]);

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast({
                title: 'Passwords Mismatch',
                description: 'Please make sure both passwords match.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to reset password');
            }

            setIsSuccess(true);
            toast({
                title: 'Password Updated',
                description: 'Your password has been reset successfully.',
            });

            setTimeout(() => {
                router.push('/login');
            }, 3000);

        } catch (e: any) {
            toast({
                title: 'Error',
                description: e.message || 'An error occurred while resetting your password.',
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
                        <CardTitle className="text-2xl">Create New Password</CardTitle>
                        <CardDescription>
                            Choose a strong password for your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isSuccess ? (
                            <div className="flex flex-col items-center justify-center py-6 space-y-4 text-center">
                                <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/30">
                                    <ShieldCheck className="h-10 w-10 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="text-lg font-semibold">Password Changed!</h3>
                                <p className="text-sm text-muted-foreground">
                                    Your password has been successfully reset. Redirecting you to the login page...
                                </p>
                                <Button className="w-full" asChild>
                                    <Link href="/login">Login Now</Link>
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleResetPassword} className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="password">New Password</Label>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            disabled={isLoading}
                                            className="pr-10"
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                            onClick={() => setShowPassword(!showPassword)}
                                            disabled={isLoading}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4 text-muted-foreground" />
                                            ) : (
                                                <Eye className="h-4 w-4 text-muted-foreground" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                    <Input
                                        id="confirmPassword"
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={isLoading || !token}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {isLoading ? 'Resetting...' : 'Reset Password'}
                                </Button>
                            </form>
                        )}
                    </CardContent>
                    <CardFooter className="text-center text-sm">
                        <Link href="/login" className="underline hover:text-primary transition-colors">
                            Return to Login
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
