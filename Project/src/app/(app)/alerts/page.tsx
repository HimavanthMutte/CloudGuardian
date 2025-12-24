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
import { useState, useEffect } from "react"
// import { userAlerts } from "@/lib/data" // Assuming this is also static/dummy for now

export default function UserAlertsPage() {
  const [attackLogs, setAttackLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await fetch('/api/ids/alerts');
        if (res.ok) {
          const data = await res.json();
          setAttackLogs(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchLogs();
  }, []);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>My Alerts</CardTitle>
          <CardDescription>
            All security alerts for your website, sorted by most recent.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {attackLogs.length === 0 && !loading && <p>No alerts found.</p>}
          {loading && <p>Loading alerts...</p>}
          {attackLogs.length > 0 && (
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
                {attackLogs.slice(0, 50).map((log: any) => (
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
