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
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import useSWR from 'swr';
import { useState } from 'react';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function UserAttackHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: attackLogs, isLoading } = useSWR(
    '/api/logs?category=attack&limit=100',
    fetcher
  );

  const filteredLogs = attackLogs?.filter((log: any) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      log.sourceIp?.toLowerCase().includes(searchLower) ||
      log.description?.toLowerCase().includes(searchLower) ||
      log.message?.toLowerCase().includes(searchLower) ||
      log.attackType?.toLowerCase().includes(searchLower)
    );
  }) || [];

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>My Website Attack History</CardTitle>
          <CardDescription>
            A complete log of all historical attacks detected on your website.
          </CardDescription>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by IP or description..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && <p>Loading history...</p>}
          {!isLoading && filteredLogs.length === 0 && <p>No attack history found.</p>}
          {!isLoading && filteredLogs.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Source IP</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log: any) => (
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
                    <TableCell>
                      <Badge
                        variant={(log.status || log.details?.status) === 'Blocked' ? 'destructive' : 'secondary'}
                        className={(log.status || log.details?.status) === 'Resolved' ? 'bg-green-600' : ''}
                      >
                        {log.status || log.details?.status || 'Active'}
                      </Badge>
                    </TableCell>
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
