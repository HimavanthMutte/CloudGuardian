"use client"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { userAlerts } from "@/lib/data"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { FormattedRelativeTime } from "@/components/formatted-relative-time"

export function Notifications() {
  const unreadCount = userAlerts.filter(a => !a.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4 font-medium border-b">
          Notifications
        </div>
        <div className="flex flex-col">
          {userAlerts.slice(0, 5).map(alert => (
            <Link key={alert.id} href="/dashboard/alerts" className="border-b last:border-b-0">
                <div className={`p-4 hover:bg-muted/50 ${!alert.read ? 'bg-primary/5' : ''}`}>
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium">{alert.attackType}</p>
                         <Badge
                            variant={alert.severity === 'Critical' ? 'destructive' : 'default'}
                            className={alert.severity === 'Warning' ? 'bg-yellow-500 text-black' : ''}
                        >
                            {alert.severity}
                        </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        <FormattedRelativeTime timestamp={alert.timestamp} />
                    </p>
                </div>
            </Link>
          ))}
        </div>
        <div className="p-2 text-center border-t">
          <Button variant="link" asChild size="sm">
            <Link href="/dashboard/alerts">View all alerts</Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
