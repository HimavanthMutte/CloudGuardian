"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  Bell,
  History,
  User,
  BookOpen,
} from "lucide-react"

const userNavLinks = [
  { href: "/blogs", label: "Blogs", icon: BookOpen },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/history", label: "Attack History", icon: History },
  { href: "/profile", label: "Profile", icon: User },
]

export function UserNavSidebar() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {userNavLinks.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href}>
            <SidebarMenuButton
              isActive={pathname === link.href}
              tooltip={link.label}
            >
              <link.icon />
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
