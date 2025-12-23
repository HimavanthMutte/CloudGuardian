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
import { userAlerts } from "@/lib/data"
import { format } from "date-fns"
import { STATIC_ATTACK_LOGS } from "@/lib/static-data"

export default function UserAlertsPage() {
  // Use static data
  const attackLogs = STATIC_ATTACK_LOGS;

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
                <TableRow key={log.id} className={userAlerts.find(a => a.id === log.id && !a.read) ? 'bg-primary/5' : ''}>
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
        </CardContent>
      </Card>
    </div>
  )
}
