'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, ShieldCheck, Globe, Bell } from 'lucide-react';
import { userAlerts } from '@/lib/data';
import { FormattedRelativeTime } from '@/components/formatted-relative-time';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import useSWR from 'swr';
import { useAuth } from '@/context/AuthContext';


const chartConfig = {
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
} satisfies ChartConfig;

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function UserDashboard() {
  const { user } = useAuth();

  // Fetch attack logs from our new API
  const { data: attackLogs, error, isLoading } = useSWR(
    '/api/logs?category=attack&limit=100', // Fetch enough for charts
    fetcher
  );

  const recentAlerts = attackLogs ? attackLogs.slice(0, 5) : [];

  // Calculate stats from the API data
  // Note: AttackLog type from API might slightly differ from previous types, adjusting dynamically
  const totalBlocked = attackLogs
    ? attackLogs.filter((log: any) => log.message?.includes('Blocked') || log.details?.status === 'Blocked').length
    : 0;

  const criticalThreats = attackLogs
    ? attackLogs.filter((a: any) => a.severity === 'Critical').length
    : 0;

  const attackCountsOverTime = (attackLogs || []).reduce((acc: any[], log: any) => {
    const time = new Date(log.timestamp).toLocaleDateString();
    let row = acc.find(r => r.time === time);
    if (!row) {
      row = { time, sql: 0, xss: 0, bruteforce: 0 };
      acc.push(row);
    }

    // Check against standard attack types. 
    // In our new Log model, we put specifics in 'attackType' or 'details.attackType'
    const type = log.attackType || log.details?.attackType;

    if (type === 'SQL Injection') row.sql++;
    if (type === 'XSS') row.xss++;
    if (type === 'Brute-force') row.bruteforce++;

    return acc;
  }, []);

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Website Health
            </CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Online</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              No downtime detected
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Alerts (24h)
            </CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? '...' : attackLogs?.length ?? 0}</div>
            <p className="text-xs text-muted-foreground">
              {userAlerts.filter((a) => !a.read).length} unread
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Critical Threats
            </CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? '...' : criticalThreats}
            </div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Threats Mitigated
            </CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? '...' : totalBlocked}</div>
            <p className="text-xs text-muted-foreground">
              Via automated IP blocking
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Security Alerts</CardTitle>
            <CardDescription>
              The latest threats detected across your monitored assets.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && <p>Loading alerts...</p>}
            {!isLoading && (!attackLogs || attackLogs.length === 0) && <p>No security alerts to display.</p>}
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
                  {recentAlerts.map((alert: any) => (
                    <TableRow
                      key={alert.id}
                      className={
                        userAlerts.find((a) => a.id === alert.id && !a.read)
                          ? 'bg-primary/5'
                          : ''
                      }
                    >
                      <TableCell className="font-medium">
                        {alert.attackType || alert.details?.attackType}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            alert.severity === 'Critical' ? 'destructive' : 'default'
                          }
                          className={
                            alert.severity === 'Warning'
                              ? 'bg-yellow-500 text-black'
                              : ''
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{alert.sourceIp}</TableCell>
                      <TableCell className="max-w-xs truncate">{alert.message || alert.description}</TableCell>
                      <TableCell className="text-right text-xs text-muted-foreground">
                        <FormattedRelativeTime timestamp={alert.timestamp} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Threat Breakdown</CardTitle>
            <CardDescription>Breakdown of detected attack vectors over the last 24 hours.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <AreaChart
                accessibilityLayer
                data={attackCountsOverTime}
                margin={{ left: 12, right: 12, top: 10, }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="time"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Area dataKey="sql" type="natural" fill="var(--color-sql)" fillOpacity={0.4} stroke="var(--color-sql)" stackId="a" />
                <Area dataKey="xss" type="natural" fill="var(--color-xss)" fillOpacity={0.4} stroke="var(--color-xss)" stackId="a" />
                <Area dataKey="bruteforce" type="natural" fill="var(--color-bruteforce)" fillOpacity={0.4} stroke="var(--color-bruteforce)" stackId="a" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monitored Website</CardTitle>
            <CardDescription>
              Live status and details of your monitored asset.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col justify-center items-center text-center gap-4 pt-8">
            <Globe className="w-16 h-16 text-primary" />
            <p className="text-2xl font-bold">webapp-prod.com</p>
            <div className="flex items-center text-lg">
              <span className="relative flex h-3 w-3 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="font-semibold">Online</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              This is your primary production web application. CloudGuardian is actively monitoring this asset for threats and analyzing its traffic patterns to ensure it remains secure and available.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
