"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Activity,
  FileText,
  History,
  Ban,
  ShieldCheck,
  GanttChartSquare,
  Users,
} from "lucide-react"

const adminNavLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/user-management", label: "User Management", icon: Users },
  { href: "/admin/traffic", label: "Traffic Monitoring", icon: Activity },
  { href: "/admin/logs", label: "Detection Logs", icon: FileText },
  { href: "/admin/history", label: "Attack History", icon: History },
  { href: "/admin/ip-management", label: "IP Management", icon: Ban },
  { href: "/admin/actions", label: "Manual Actions", icon: ShieldCheck },
  { href: "/admin/audit", label: "Audit Logs", icon: GanttChartSquare },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {adminNavLinks.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href}>
            <SidebarMenuButton
              isActive={pathname.startsWith(link.href) && (link.href !== '/admin' || pathname === '/admin')}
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
