"use client"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Bell, Loader2 } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { FormattedRelativeTime } from "@/components/formatted-relative-time"
import { useEffect, useState } from "react"

interface Alert {
  id: string;
  type: string;
  severity: string;
  timestamp: string;
  read: boolean; // API might not return this yet, assume false or 'active' implies unread logic if needed, but for now we show latest
}

export function Notifications() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  // For this simple implementation, we consider the latest 5 alerts as "notifications"
  // In a real app, tracking "read" status per user requires a more complex backend
  const unreadCount = alerts.length > 0 ? alerts.length : 0; // Just showing count of latest fetched

  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/ids/alerts', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        // Take top 5
        setAlerts(data.slice(0, 5));
      }
    } catch (e) {
      console.error("Failed to fetch notifications", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 60000); // 1 min refresh
    return () => clearInterval(interval);
  }, []);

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
          {loading ? (
            <div className="p-4 flex justify-center">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          ) : alerts.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No recent alerts.
            </div>
          ) : (
            alerts.map(alert => (
              <Link key={alert.id} href="/alerts" className="border-b last:border-b-0">
                <div className="p-4 hover:bg-muted/50">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium">{alert.type}</p>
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
            ))
          )}
        </div>
        <div className="p-2 text-center border-t">
          <Button variant="link" asChild size="sm">
            <Link href="/alerts">View all alerts</Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
