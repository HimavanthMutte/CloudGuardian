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
import { generateTrafficData } from "@/lib/data"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"
import type { TrafficData } from "@/lib/types"
import FormattedTime from '@/components/formatted-time'
import TrafficChart from "./traffic-chart"
import SystemHealth from "./system-health"
import useSWR from 'swr'

const chartConfig = {
  requests: {
    label: "Requests",
  },
  sql: {
    label: "SQLi",
    color: "hsl(var(--chart-1))",
  },
  xss: {
    label: "XSS",
    color: "hsl(var(--chart-2))",
  },
  bruteforce: {
    label: "Brute-force",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminDashboard() {
  const [trafficData, setTrafficData] = React.useState<TrafficData[]>([]);
  const [totalRequests, setTotalRequests] = React.useState(0);

  const { data: attackLogs, isLoading } = useSWR('/api/logs?category=attack&limit=100', fetcher);

  React.useEffect(() => {
    const data = generateTrafficData();
    setTrafficData(data);
    const total = data.reduce((acc, curr) => acc + curr.requests, 0)
    setTotalRequests(total)
  }, []);

  const recentDetections = attackLogs ? attackLogs.slice(0, 10) : []

  const attackCounts = React.useMemo(() => {
    if (!attackLogs) return { sql: 0, xss: 0, bruteforce: 0 };
    return attackLogs.reduce((acc: any, log: any) => {
      const type = log.attackType || log.details?.attackType;
      if (type === 'SQL Injection') acc.sql = (acc.sql || 0) + 1;
      if (type === 'XSS') acc.xss = (acc.xss || 0) + 1;
      if (type === 'Brute-force') acc.bruteforce = (acc.bruteforce || 0) + 1;
      return acc;
    }, { sql: 0, xss: 0, bruteforce: 0 });
  }, [attackLogs]);

  const chartData = [
    { type: "SQLi", sql: attackCounts.sql },
    { type: "XSS", xss: attackCounts.xss },
    { type: "Brute-force", bruteforce: attackCounts.bruteforce },
  ];

  const totalBlocked = attackLogs ? attackLogs.filter((log: any) => log.status === 'Blocked' || log.details?.status === 'Blocked').length : 0;

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Requests (30min)
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRequests > 0 ? totalRequests.toLocaleString() : '...'}</div>
            <p className="text-xs text-muted-foreground">
              in the last 30 minutes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Attacks Detected (24h)
            </CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? '...' : attackLogs?.length ?? 0}</div>
            <p className="text-xs text-muted-foreground">
              +2 critical in the last hour
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Threats Blocked</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? '...' : totalBlocked}</div>
            <p className="text-xs text-muted-foreground">
              Total IPs blocked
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
          {isLoading && <p>Loading detections...</p>}
          {!isLoading && (!attackLogs || attackLogs.length === 0) && <p>No recent detections.</p>}
          {!isLoading && attackLogs && attackLogs.length > 0 && (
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
                {recentDetections.map((log: any) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.attackType || log.details?.attackType}</TableCell>
                    <TableCell>
                      <Badge
                        variant={log.severity === 'Critical' ? 'destructive' : 'default'}
                        className={log.severity === 'Warning' ? 'bg-yellow-500 text-black' : ''}
                      >
                        {log.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.sourceIp}</TableCell>
                    <TableCell className="max-w-xs truncate">{log.message || log.description}</TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      <FormattedTime timestamp={log.timestamp} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <TrafficChart />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Attack Types</CardTitle>
            <CardDescription>Breakdown of detected attack vectors.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="type"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Bar dataKey="sql" fill="var(--color-sql)" radius={8} />
                  <Bar dataKey="xss" fill="var(--color-xss)" radius={8} />
                  <Bar dataKey="bruteforce" fill="var(--color-bruteforce)" radius={8} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <SystemHealth />
      </div>
    </div>
  )
}
