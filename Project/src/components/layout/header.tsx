"use client"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "@/components/layout/user-nav"
import { usePathname } from "next/navigation"
import { Notifications } from "./notifications"
import { useAdmin } from "@/hooks/use-admin"

const getTitleFromPath = (path: string) => {
  const pathSegments = path.split('/').filter(Boolean);
  if (pathSegments.length === 0) return "Dashboard";

  // Check if we're on a blog detail page (e.g., /blogs/[id] or /blogs/[id]/edit)
  if (pathSegments.includes('blogs')) {
    const blogIndex = pathSegments.indexOf('blogs');
    const nextSegment = pathSegments[blogIndex + 1];

    // If there's a segment after 'blogs'
    if (nextSegment) {
      // Check if it's 'new' or 'edit'
      if (nextSegment === 'new') return 'New Blog';
      if (nextSegment === 'edit' || pathSegments.includes('edit')) return 'Edit Blog';

      // If it looks like an ID (long string, not a known route)
      if (nextSegment.length > 10) {
        return 'Blog';
      }
    }

    // Default for /blogs route
    return 'Blogs';
  }

  const lastSegment = pathSegments[pathSegments.length - 1];

  if (lastSegment === 'admin' || lastSegment === 'dashboard') return 'Dashboard Overview';
  if (lastSegment === 'ip-management') return 'IP Management';
  if (lastSegment === 'user-management') return 'User Management';

  return lastSegment
    .replace(/-/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}


export function Header() {
  const pathname = usePathname();
  const { isAdmin } = useAdmin();
  const title = getTitleFromPath(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-8">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold md:text-2xl">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        {!isAdmin && <Notifications />}
        <UserNav />
      </div>
    </header>
  )
}
