"use client"

import * as React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react"
import FormattedTime from '@/components/formatted-time'
import TrafficChart from "./traffic-chart"

export default function AdminDashboard() {
  const [totalRequests, setTotalRequests] = React.useState(0);
  const [attackLogs, setAttackLogs] = React.useState<any[]>([]);
  const [blockedIpCount, setBlockedIpCount] = React.useState(0);

  const fetchData = React.useCallback(async () => {
    // 1. Fetch Traffic for Total Requests
    try {
      const res = await fetch("/api/admin/traffic", { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        // Sum up requests from the traffic data points
        const total = data.reduce((acc: number, curr: any) => acc + (curr.requests || 0), 0);
        setTotalRequests(total);
      }
    } catch (err) {
      console.error("Failed to fetch traffic data", err);
    }

    // 2. Fetch Attack Logs
    try {
      const res = await fetch('/api/ids/alerts', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setAttackLogs(data);
      }
    } catch (e) {
      console.error("Failed to fetch alerts", e);
    }

    // 3. Fetch Blocked IPs
    try {
      const res = await fetch('/api/admin/ip-management', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        // Count only currently BLOCKED ips
        const count = data.filter((ip: any) => ip.status === 'BLOCKED').length;
        setBlockedIpCount(count);
      }
    } catch (e) {
      console.error("Failed to fetch blocked IPs", e);
    }
  }, []);

  React.useEffect(() => {
    fetchData();
    // Optional: Set up an interval to refresh data (e.g., every 30s) to match the chart
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const recentDetections = attackLogs.slice(0, 10);

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Requests
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRequests.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Real-time server requests
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Attacks Detected
            </CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attackLogs.length}</div>
            <p className="text-xs text-muted-foreground">
              All time detections
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">IPs Blocked</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{blockedIpCount}</div>
            <p className="text-xs text-muted-foreground">
              Currently blocked IPs
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monitored Websites</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Currently in scope
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Detections</CardTitle>
          <CardDescription>
            A summary of the latest threats detected by the IDS.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentDetections.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">No recent detections.</TableCell>
                </TableRow>
              ) : (
                recentDetections.map((log: any) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.type}</TableCell>
                    <TableCell>
                      <Badge
                        variant={log.severity === 'Critical' ? 'destructive' : 'default'}
                        className={log.severity === 'Warning' ? 'bg-yellow-500 text-black' : ''}
                      >
                        {log.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.source_ip}</TableCell>
                    <TableCell className="max-w-xs truncate">{log.description}</TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      <FormattedTime timestamp={log.timestamp} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <TrafficChart />
    </div>
  )
}
