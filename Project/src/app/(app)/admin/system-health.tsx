"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { systemHealth } from "@/lib/data";
import { cn } from "@/lib/utils";

function StatusIndicator({ status }: { status: string }) {
  const isOperational = status === "Operational";
  const isDegraded = status === "Degraded Performance";

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn("h-2.5 w-2.5 rounded-full", {
          "bg-green-500": isOperational,
          "bg-yellow-500": isDegraded,
          "bg-red-500": !isOperational && !isDegraded,
        })}
      />
      <span className="text-sm text-muted-foreground">{status}</span>
    </div>
  );
}

export default function SystemHealth() {
  return (
    <Card className="shadow-sm h-full">
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {systemHealth.map((service, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-secondary p-2">
                  <service.icon className="h-5 w-5 text-secondary-foreground" />
                </div>
                <span className="font-medium">{service.name}</span>
              </div>
              <StatusIndicator status={service.status} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
