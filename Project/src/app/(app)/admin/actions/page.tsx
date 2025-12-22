import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Power, ShieldOff, TrafficCone } from "lucide-react"

export default function ManualActionsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Manual System Controls</CardTitle>
          <CardDescription>
            Perform high-level administrative actions on the system. Use with caution.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg">
            <div>
              <h3 className="font-semibold flex items-center gap-2"><TrafficCone className="h-5 w-5 text-yellow-500" /> Manually Block an IP</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Immediately block an IP address from accessing any resource.
              </p>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0 w-full md:w-auto">
              <Input placeholder="Enter IP Address" className="w-full md:w-auto"/>
              <Button variant="secondary">Block IP</Button>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg border-yellow-500/50 bg-yellow-500/5">
             <div>
              <h3 className="font-semibold flex items-center gap-2"><ShieldOff className="h-5 w-5 text-yellow-500" /> Temporarily Disable Web Server</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Take the target web application offline for maintenance or during a critical incident.
              </p>
            </div>
            <Button variant="secondary" className="mt-4 md:mt-0">Disable Access</Button>
          </div>
          
           <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg border-destructive/50 bg-destructive/5">
            <div>
              <h3 className="font-semibold flex items-center gap-2 text-destructive"><Power className="h-5 w-5" /> IDS Maintenance Mode</h3>
              <p className="text-sm text-destructive/80 mt-1">
                Disable the Intrusion Detection System. This will stop all monitoring and alerts.
              </p>
            </div>
            <Button variant="destructive" className="mt-4 md:mt-0">Disable IDS</Button>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
