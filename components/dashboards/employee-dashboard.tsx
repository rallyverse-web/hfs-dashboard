"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { useToast } from "@/components/ui/toast";
import {
  metrics,
  tasks,
  clients,
  whatsappMessages,
  pendingFollowUps,
} from "@/lib/mock-data";

export function EmployeeDashboard() {
  const { addToast } = useToast();
  const myTasks = tasks.filter((t) => t.assignee === "Priya Sharma");
  const myClients = clients.filter((c) => c.advisor === "Priya Sharma");
  const todayFollowUps = pendingFollowUps.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My Dashboard</h1>
          <p className="text-muted-foreground">Your personal workspace and tasks</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => addToast("Opening calendar view", "info")}>
            <Icons.calendar className="mr-2 h-4 w-4" /> My Schedule
          </Button>
          <Button size="sm" onClick={() => addToast("Starting new task creation", "info")}>
            <Icons.plus className="mr-2 h-4 w-4" /> New Task
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="My Clients" value={metrics.employee.myClients} icon="clients" onClick={() => addToast("Viewing my clients", "info")} />
        <MetricCard title="Pending Tasks" value={metrics.employee.pendingTasks} icon="clock" onClick={() => addToast("Viewing pending tasks", "info")} />
        <MetricCard title="Today&apos;s Follow-Ups" value={metrics.employee.todayFollowUps} icon="calendar" onClick={() => addToast("Viewing today&apos;s follow-ups", "info")} />
        <MetricCard title="Upcoming Reviews" value={metrics.employee.upcomingReviews} icon="fileCheck" onClick={() => addToast("Viewing upcoming reviews", "info")} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">My Tasks</CardTitle>
            <div className="flex gap-2">
              <Badge variant="secondary">{myTasks.filter((t) => t.status === "Pending").length} Pending</Badge>
              <Badge variant="secondary">{myTasks.filter((t) => t.status === "In Progress").length} In Progress</Badge>
              <Badge className="bg-foreground">{myTasks.filter((t) => t.status === "Completed").length} Completed</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {myTasks.map((task) => (
              <TaskCard key={task.id} task={task} onClick={() => addToast(`Viewing task: ${task.title}`, "info")} />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Clients</CardTitle>
              <Link href="/clients" className="text-sm text-muted-foreground hover:text-foreground">View All</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myClients.map((client) => (
                <Link key={client.id} href={`/clients/${client.id}`}>
                  <div className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-muted">
                          {client.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{client.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{client.serviceType}</span>
                          <span>&bull;</span>
                          <span>Last: {client.lastContact}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={client.status} />
                      <p className="mt-1 text-xs text-muted-foreground">Follow-up: {client.nextFollowUp}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Today&apos;s Follow-Ups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-px bg-border" />
              <div className="space-y-6">
                {todayFollowUps.map((followUp) => (
                  <div key={followUp.id} className="relative flex gap-4 pl-10">
                    <div className="absolute left-2.5 top-1 h-3 w-3 rounded-full border-2 border-foreground bg-background" />
                    <div className="flex-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 cursor-pointer" onClick={() => addToast(`Opening follow-up: ${followUp.client}`, "info")}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{followUp.client}</p>
                          <p className="text-sm text-muted-foreground">{followUp.type}</p>
                        </div>
                        <Badge variant={followUp.priority === "High" ? "default" : "secondary"} className={followUp.priority === "High" ? "bg-foreground" : ""}>
                          {followUp.priority}
                        </Badge>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">Due: {followUp.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {whatsappMessages.map((message) => (
              <div key={message.id} className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 cursor-pointer" onClick={() => addToast(`Opening conversation with ${message.client}`, "info")}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    <Icons.message className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{message.client}</p>
                    <p className="text-sm text-muted-foreground line-clamp-1">{message.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{message.direction === "sent" ? "Sent" : "Received"}</Badge>
                  <span className="text-sm text-muted-foreground">{message.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, icon, onClick }: { title: string; value: number; icon: keyof typeof Icons; onClick?: () => void }) {
  const Icon = Icons[icon];
  return (
    <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={onClick}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-muted p-2">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
        <div className="mt-4">
          <p className="text-3xl font-semibold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function TaskCard({ task, onClick }: { task: typeof tasks[0]; onClick: () => void }) {
  return (
    <div className="rounded-lg border border-border p-4 cursor-pointer transition-shadow hover:shadow-md" onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-medium">{task.title}</p>
          <p className="text-sm text-muted-foreground">{task.client}</p>
        </div>
        <StatusBadge status={task.status} />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <Badge variant={task.priority === "High" ? "default" : "secondary"} className={task.priority === "High" ? "bg-foreground" : ""}>
          {task.priority}
        </Badge>
        <span className="text-muted-foreground">{task.deadline}</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    Active: "bg-foreground text-background",
    "Awaiting Documents": "bg-muted text-foreground",
    "Portfolio Review": "bg-muted text-foreground",
    "Tax Planning": "bg-muted text-foreground",
    "Insurance Review": "bg-muted text-foreground",
    Inactive: "bg-muted text-muted-foreground",
    Pending: "bg-muted text-foreground",
    "In Progress": "bg-foreground/80 text-background",
    Completed: "bg-foreground text-background",
  };
  return <Badge className={variants[status] || "bg-muted"}>{status}</Badge>;
}
