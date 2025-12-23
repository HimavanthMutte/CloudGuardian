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
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { format } from "date-fns"
import { useState, useEffect } from 'react';

// Interfaces matching API response
interface Alert {
  id: string;
  timestamp: string;
  type: string;
  severity: string;
  source_ip: string;
  status: string;
  description: string;
}

export default function AttackHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [attackLogs, setAttackLogs] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real data from API
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch('/api/ids/alerts');
        if (res.ok) {
          const data = await res.json();
          setAttackLogs(data);
        }
      } catch (error) {
        console.error('Failed to fetch alerts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const filteredLogs = attackLogs.filter((log) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      log.source_ip?.toLowerCase().includes(searchLower) ||
      log.description?.toLowerCase().includes(searchLower) ||
      log.type?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Attack History</CardTitle>
          <CardDescription>
            A complete log of all historical attacks detected by the system.
          </CardDescription>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by IP, type, or description..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {filteredLogs.length === 0 && !loading && <p>No attack history found.</p>}
          {loading && <p>Loading history...</p>}
          {filteredLogs.length > 0 && (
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
                {filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(log.timestamp), "yyyy-MM-dd HH:mm:ss")}
                    </TableCell>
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
                    <TableCell>
                      <Badge
                        variant={log.status === 'Blocked' || log.status === 'BLOCKED' ? 'destructive' : 'secondary'}
                        className={log.status === 'Resolved' ? 'bg-green-600' : ''}
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-sm text-muted-foreground">{log.description}</TableCell>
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
