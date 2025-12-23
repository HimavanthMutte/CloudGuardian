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
import FormattedTime from '@/components/formatted-time'
import { STATIC_ATTACK_LOGS } from "@/lib/static-data"

export default function DetectionLogsPage() {
  // Use static data
  const attackLogs = STATIC_ATTACK_LOGS.slice(0, 50);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>IDS Detection Logs</CardTitle>
            <CardDescription>
              Detailed logs of all events classified as potential attacks by the IDS.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attackLogs.map((log: any) => (
                <TableRow key={log.id}>
                  <TableCell className="text-xs text-muted-foreground">
                    <FormattedTime timestamp={log.timestamp} />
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
                  <TableCell className="text-right">
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
