"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { trafficAnalysisData } from "@/lib/data";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { ChartConfig } from "@/components/ui/chart";
import React from "react";
import { TrafficAnalysisData } from "@/lib/types";

const chartConfig = {
  normal: {
    label: "Normal",
    color: "hsl(var(--chart-1))",
  },
  suspicious: {
    label: "Suspicious",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function TrafficChart() {
    const [chartData, setChartData] = React.useState<TrafficAnalysisData[]>([]);

    React.useEffect(() => {
        setChartData(trafficAnalysisData);
    }, []);

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Traffic Analysis</CardTitle>
        <CardDescription>
          Normal vs. Suspicious traffic over the last 24 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 10,
            }}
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
            <defs>
              <linearGradient id="fillNormal" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-normal)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-normal)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillSuspicious" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-suspicious)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-suspicious)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="suspicious"
              type="natural"
              fill="url(#fillSuspicious)"
              fillOpacity={0.4}
              stroke="var(--color-suspicious)"
              stackId="a"
            />
            <Area
              dataKey="normal"
              type="natural"
              fill="url(#fillNormal)"
              fillOpacity={0.4}
              stroke="var(--color-normal)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
