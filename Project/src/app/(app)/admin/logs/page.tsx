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
import { SuggestRulesDialog } from "@/components/suggest-rules-dialog"
import type { AttackLog } from "@/lib/types"
import { SummarizeLogDialog } from "@/components/summarize-log-dialog";
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DetectionLogsPage() {
  const { data: attackLogs, isLoading } = useSWR('/api/logs?category=attack&limit=50', fetcher);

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
          {attackLogs && <SummarizeLogDialog attacks={attackLogs} />}
        </CardHeader>
        <CardContent>
          {isLoading && <p>Loading logs...</p>}
          {!isLoading && (!attackLogs || attackLogs.length === 0) && <p>No detection logs found.</p>}
          {!isLoading && attackLogs && attackLogs.length > 0 && (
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
                      <SuggestRulesDialog attack={log} />
                    </TableCell>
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
