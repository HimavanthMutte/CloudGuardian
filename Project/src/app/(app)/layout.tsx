'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { AdminNav } from '@/components/layout/admin-nav';
import { UserNavSidebar } from '@/components/layout/user-nav-sidebar';
import { Logo } from '@/components/icons';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAdmin } from '@/hooks/use-admin';
import { startAttackSimulator, stopAttackSimulator } from '@/lib/attack-simulator';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading: isUserLoading, logout } = useAuth();
  const { isAdmin, isAdminLoading } = useAdmin();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login
    if (!isUserLoading && !user) {
      router.push('/login');
      return;
    }

    // Run this check only after all initial loading is complete.
    if (!isUserLoading && !isAdminLoading && user) {

      const checkUserStatus = async () => {
        // Start the attack simulator once the user is authenticated
        startAttackSimulator();

        // If a user is not approved (and not admin), they might stay on pending.
        // Assuming user.approved is populated from context/api.
        // Since the current useUser/useAuth doesn't strictly have 'approved' on the type, only role,
        // we might check it here if we extended the type or fetched it.
        // For now, let's assume if role is user and specific logic applies.

        /* 
        if (user.approved === false && !isAdmin) {
           if (pathname !== '/pending-approval') {
             router.push('/pending-approval');
           }
           return;
        }
        */

        // If an admin is on a user page, redirect to the admin dashboard.
        if (isAdmin && !pathname.startsWith('/admin')) {
          if (pathname.startsWith('/blogs') || pathname.startsWith('/alerts') || pathname.startsWith('/history') || pathname.startsWith('/profile') || pathname.startsWith('/pending-approval')) {
            router.push('/admin');
          }
          return;
        }

        // If a non-admin user is trying to access an admin page, redirect to blogs.
        if (!isAdmin && pathname.startsWith('/admin')) {
          router.push('/blogs');
          return;
        }
      };

      checkUserStatus();
    }

    // Cleanup function to stop the simulator
    return () => {
      stopAttackSimulator();
    };
  }, [user, isUserLoading, isAdmin, isAdminLoading, pathname, router]);


  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const isLoading = isUserLoading || isAdminLoading;

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Logo className="h-12 w-12 animate-pulse text-primary" />
      </div>
    );
  }

  // Special case for pending approval page
  if (pathname === '/pending-approval') {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-8 justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold tracking-tight">CloudGuardian</span>
          </Link>
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </header>
        <main className="flex-1 flex items-center justify-center bg-background/95 p-4">
          {children}
        </main>
      </div>
    );
  }


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link
            href={isAdmin ? '/admin' : '/blogs'}
            className="flex items-center gap-2"
          >
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold tracking-tight">
              CloudGuardian
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent className="p-2">
          {isAdmin ? <AdminNav /> : <UserNavSidebar />}
        </SidebarContent>
        <SidebarFooter>
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background/95">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
