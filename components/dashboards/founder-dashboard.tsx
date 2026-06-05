"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Icons } from "@/components/icons";
import { useToast } from "@/components/ui/toast";
import {
  metrics,
  employees,
  activities,
  healthOverview,
  pendingFollowUps,
  recentDocuments,
  chartData,
} from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function FounderDashboard() {
  const { addToast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState("7d");

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Executive Dashboard</h1>
          <p className="text-muted-foreground">Overview of your operations and team performance</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-border p-1">
            {["7d", "30d", "90d"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  selectedPeriod === period ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => addToast("Report downloaded as PDF", "success")}>
            <Icons.download className="mr-2 h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard title="Total Clients" value={metrics.founder.totalClients} icon="clients" trend="+12%" onClick={() => addToast("Opening client analytics...", "info")} />
        <MetricCard title="Active Clients" value={metrics.founder.activeClients} icon="checkCircle" onClick={() => addToast("Viewing active clients", "info")} />
        <MetricCard title="Pending Tasks" value={metrics.founder.pendingTasks} icon="clock" onClick={() => addToast("Navigating to tasks...", "info")} />
        <MetricCard title="Overdue Tasks" value={metrics.founder.overdueTasks} icon="alertCircle" alert onClick={() => addToast("Viewing overdue tasks", "info")} />
        <MetricCard title="Employees" value={metrics.founder.employees} icon="briefcase" onClick={() => addToast("Viewing team overview", "info")} />
        <MetricCard title="Today&apos;s Conversations" value={metrics.founder.todayConversations} icon="message" onClick={() => addToast("Opening conversations...", "info")} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Team Performance</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => addToast("Opening full team report", "info")}>
              <Icons.externalLink className="mr-2 h-4 w-4" /> View All
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead className="text-center">Clients</TableHead>
                  <TableHead className="text-center">Completed</TableHead>
                  <TableHead className="text-center">Pending</TableHead>
                  <TableHead className="text-right">Last Active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id} className="cursor-pointer hover:bg-muted/50" onClick={() => addToast(`Viewing ${employee.name}&apos;s profile`, "info")}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-muted text-xs">
                            {employee.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{employee.name}</p>
                          <p className="text-xs text-muted-foreground">{employee.role}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{employee.assignedClients}</TableCell>
                    <TableCell className="text-center">{employee.tasksCompleted}</TableCell>
                    <TableCell className="text-center">{employee.pendingTasks}</TableCell>
                    <TableCell className="text-right text-muted-foreground text-sm">{employee.lastActive}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Client Health Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <HealthCard title="Healthy Clients" value={healthOverview.healthy} icon="checkCircle" color="bg-foreground/5" onClick={() => addToast("Viewing healthy clients", "info")} />
              <HealthCard title="Needs Attention" value={healthOverview.needsAttention} icon="alertCircle" color="bg-foreground/10" onClick={() => addToast("Viewing clients needing attention", "info")} />
              <HealthCard title="Inactive Clients" value={healthOverview.inactive} icon="circle" color="bg-muted" onClick={() => addToast("Viewing inactive clients", "info")} />
              <HealthCard title="Upcoming Reviews" value={healthOverview.upcomingReviews} icon="calendar" color="bg-foreground/5" onClick={() => addToast("Viewing upcoming reviews", "info")} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.slice(0, 6).map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 cursor-pointer" onClick={() => addToast(`Viewing activity detail: ${activity.action}`, "info")}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <ActivityIcon type={activity.icon} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">{activity.action}</span>{" "}
                      <span className="font-medium">{activity.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/activity" className="text-sm font-medium text-foreground hover:underline">View all activity</Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pending Follow-Ups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingFollowUps.map((followUp) => (
                <div key={followUp.id} className="flex items-center justify-between rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => addToast(`Follow-up: ${followUp.client} - ${followUp.type}`, "info")}>
                  <div className="space-y-1">
                    <p className="font-medium">{followUp.client}</p>
                    <p className="text-sm text-muted-foreground">{followUp.type}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={followUp.priority === "High" ? "default" : "secondary"} className={followUp.priority === "High" ? "bg-foreground" : ""}>
                      {followUp.priority}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{followUp.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => addToast(`Viewing document: ${doc.name}`, "info")}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Icons.documents className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.type}</p>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">{doc.date}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/documents" className="text-sm font-medium text-foreground hover:underline">View all documents</Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">WhatsApp Activity - Last 7 Days</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData.conversationVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Bar dataKey="sent" fill="hsl(var(--foreground))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="received" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-foreground" />
                <span className="text-sm text-muted-foreground">Sent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-muted-foreground" />
                <span className="text-sm text-muted-foreground">Received</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";

function MetricCard({
  title, value, icon, trend, alert, onClick,
}: {
  title: string; value: number; icon: keyof typeof Icons; trend?: string; alert?: boolean; onClick?: () => void;
}) {
  const Icon = Icons[icon];
  return (
    <Card className={`cursor-pointer transition-shadow hover:shadow-md ${alert ? "border-foreground/20" : ""}`} onClick={onClick}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className={`rounded-lg p-2 ${alert ? "bg-foreground/10" : "bg-muted"}`}>
            <Icon className={`h-5 w-5 ${alert ? "text-foreground" : "text-muted-foreground"}`} />
          </div>
          {trend && <Badge variant="secondary" className="text-xs">{trend}</Badge>}
        </div>
        <div className="mt-4">
          <p className="text-3xl font-semibold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function HealthCard({ title, value, icon, color, onClick }: { title: string; value: number; icon: keyof typeof Icons; color: string; onClick?: () => void }) {
  const Icon = Icons[icon];
  return (
    <div className={`rounded-xl p-4 cursor-pointer transition-opacity hover:opacity-80 ${color}`} onClick={onClick}>
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-muted-foreground" />
        <div>
          <p className="text-2xl font-semibold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ type }: { type: string }) {
  switch (type) {
    case "phone": return <Icons.phone className="h-4 w-4" />;
    case "file": return <Icons.documents className="h-4 w-4" />;
    case "check": return <Icons.checkCircle className="h-4 w-4" />;
    case "bell": return <Icons.bell className="h-4 w-4" />;
    case "user-plus": return <Icons.userPlus className="h-4 w-4" />;
    case "mail": return <Icons.mail className="h-4 w-4" />;
    case "share": return <Icons.share className="h-4 w-4" />;
    case "play": return <Icons.play className="h-4 w-4" />;
    case "calendar": return <Icons.calendar className="h-4 w-4" />;
    case "alert": return <Icons.alertCircle className="h-4 w-4" />;
    default: return <Icons.circle className="h-4 w-4" />;
  }
}
