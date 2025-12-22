'use client';

import * as React from 'react';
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
import { Check, Circle, Loader2, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

function PasswordRequirement({
  meets,
  label,
}: {
  meets: boolean;
  label: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center text-sm',
        meets ? 'text-green-400' : 'text-muted-foreground'
      )}
    >
      {meets ? (
        <Check className="h-4 w-4 mr-2" />
      ) : (
        <Circle className="h-4 w-4 mr-2" />
      )}
      {label}
    </div>
  );
}

export default function RegisterPage() {
  const registerImage = PlaceHolderImages.find(
    (img) => img.id === 'register-image'
  );
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const { register } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const canSubmit = hasMinLength && hasNumber && hasUppercase && name && email;

  const handleRegister = async () => {
    if (!canSubmit || isLoading) return;
    setIsLoading(true);

    try {
      await register({ email, password, displayName: name });

      toast({
        title: 'Account Created!',
        description: 'You have successfully registered and logged in.',
      });
      // AuthContext handles redirect

    } catch (e: any) {
      toast({
        title: 'Registration Failed',
        description: e.message || 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="w-1/2 flex flex-col items-center justify-center p-8 bg-card">
        <Card className="w-full max-w-sm border-0 shadow-none">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center pb-2">
              <Logo className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl">Create an account</CardTitle>
            <CardDescription>
              Enter your details below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            <div className="grid gap-2.5">
              <PasswordRequirement
                meets={hasMinLength}
                label="At least 8 characters"
              />
              <PasswordRequirement meets={hasNumber} label="Contains a number" />
              <PasswordRequirement
                meets={hasUppercase}
                label="Contains an uppercase letter"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button
              className="w-full"
              onClick={handleRegister}
              disabled={!canSubmit || isLoading}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="underline hover:text-primary">
                Login
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
      <div className="w-1/2 relative hidden md:block">
        {registerImage && (
          <Image
            src={registerImage.imageUrl}
            alt={registerImage.description}
            fill
            className="object-cover"
            data-ai-hint={registerImage.imageHint}
          />
        )}
      </div>
    </>
  );
}
