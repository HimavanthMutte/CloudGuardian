"use client"

import { useEffect, useState } from "react"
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
import { Button } from "@/components/ui/button"
import { formatDistanceToNow } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"

interface BlockedIp {
  _id: string;
  ip: string;
  reason: string;
  status: 'BLOCKED' | 'UNBLOCKED';
  blockedAt: string;
  metadata?: {
    attackType?: string;
    lastDetectedAt?: string;
    source?: string;
  }
}

export default function IpManagementPage() {
  const [ips, setIps] = useState<BlockedIp[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingIp, setProcessingIp] = useState<string | null>(null);

  const fetchIps = async () => {
    try {
      const res = await fetch('/api/admin/ip-management');
      if (res.ok) {
        const data = await res.json();
        setIps(data);
      }
    } catch (error) {
      console.error("Failed to fetch IPs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIps();
  }, []);

  const handleUnblock = async (ip: string) => {
    setProcessingIp(ip);
    try {
      const res = await fetch('/api/admin/ip-management', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip, action: 'UNBLOCK' }),
      });

      if (res.ok) {
        fetchIps(); // Refresh list
      } else {
        alert('Failed to unblock IP');
      }
    } catch (error) {
      console.error('Error unblocking IP:', error);
    } finally {
      setProcessingIp(null);
    }
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Blocked IP Management</CardTitle>
          <CardDescription>
            View and manage IP addresses that have been automatically or manually blocked.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-4">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reason for Block</TableHead>
                  <TableHead>Attack Type</TableHead>
                  <TableHead>Blocked</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ips.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                      No blocked IPs found.
                    </TableCell>
                  </TableRow>
                ) : (
                  ips.map((entry) => (
                    <TableRow key={entry._id || entry.ip}>
                      <TableCell className="font-mono">{entry.ip}</TableCell>
                      <TableCell>
                        <Badge variant={entry.status === 'BLOCKED' ? 'destructive' : 'outline'}>
                          {entry.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{entry.reason}</TableCell>
                      <TableCell>{entry.metadata?.attackType || 'N/A'}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {entry.blockedAt ? formatDistanceToNow(new Date(entry.blockedAt), { addSuffix: true }) : 'Unknown'}
                      </TableCell>
                      <TableCell className="text-right">
                        {entry.status === 'BLOCKED' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUnblock(entry.ip)}
                            disabled={processingIp === entry.ip}
                          >
                            {processingIp === entry.ip && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Unblock
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
