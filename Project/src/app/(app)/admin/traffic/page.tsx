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
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { LineChart, Line, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Loader2 } from "lucide-react"

interface TrafficData {
  time: string;
  requests: number;
}

const chartConfig = {
  requests: {
    label: "Requests",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function TrafficMonitoringPage() {
  const [trafficData, setTrafficData] = React.useState<TrafficData[]>([]);
<<<<<<< HEAD

  const fetchTraffic = async () => {
    try {
      const res = await fetch("/api/admin/traffic", { cache: 'no-store' });
=======
  const [loading, setLoading] = React.useState(true);

  const fetchTraffic = async () => {
    try {
      const res = await fetch("/api/admin/traffic");
>>>>>>> 108a26be12474d006cd9a529a887256909b0ec42
      if (res.ok) {
        const data = await res.json();
        setTrafficData(data);
      }
    } catch (err) {
      console.error("Failed to fetch traffic data", err);
<<<<<<< HEAD
=======
    } finally {
      setLoading(false);
>>>>>>> 108a26be12474d006cd9a529a887256909b0ec42
    }
  };

  React.useEffect(() => {
    fetchTraffic();
<<<<<<< HEAD
    // Refresh every 30 seconds
=======

    // 🔁 Auto-refresh every 30 seconds (REAL-TIME FEEL)
>>>>>>> 108a26be12474d006cd9a529a887256909b0ec42
    const interval = setInterval(fetchTraffic, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Live Traffic Monitoring</CardTitle>
          <CardDescription>
            Real-time visualization of requests detected by IDS over the last 30 minutes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-6">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="time" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="line" />}
                  />
                  <Line
                    type="monotone"
                    dataKey="requests"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
