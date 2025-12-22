'use client';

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
import { format } from "date-fns"
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminAlertsPage() {

    const { data: attackLogs, isLoading } = useSWR(
        '/api/logs?category=attack&limit=100',
        fetcher
    );

    return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>System Security Alerts</CardTitle>
                    <CardDescription>
                        All critical security alerts across the system, sorted by most recent.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading && <p>Loading alerts...</p>}
                    {!isLoading && (!attackLogs || attackLogs.length === 0) && <p>No security alerts to display.</p>}
                    {!isLoading && attackLogs && attackLogs.length > 0 && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Timestamp</TableHead>
                                    <TableHead>Attack Type</TableHead>
                                    <TableHead>Severity</TableHead>
                                    <TableHead>Source IP</TableHead>
                                    <TableHead>Description</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {attackLogs.map((log: any) => (
                                    <TableRow key={log.id}>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {format(new Date(log.timestamp), "yyyy-MM-dd HH:mm:ss")}
                                        </TableCell>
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
                                        <TableCell className="max-w-xs truncate text-sm text-muted-foreground">{log.message || log.description}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
