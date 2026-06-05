"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { activities as mockActivities, metrics } from "@/lib/mock-data";

export default function ActivityPage() {
  const [showAll, setShowAll] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const displayedActivities = showAll ? mockActivities : mockActivities.slice(0, 5);

  const todayActivities = mockActivities.filter((a) => a.time.includes("minute") || a.time.includes("hour")).length;
  const clientInteractions = mockActivities.filter((a) => a.type === "interaction").length;
  const docsUploaded = mockActivities.filter((a) => a.type === "document").length;
  const tasksCompleted = mockActivities.filter((a) => a.type === "task").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Activity Feed</h1>
          <p className="text-muted-foreground">Centralized company activity</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setFilterOpen(!filterOpen)}>
            <Icons.filter className="mr-2 h-4 w-4" />
            Filter
            {filterOpen && <span className="ml-1 text-xs">(active)</span>}
          </Button>
        </div>
      </div>

      {filterOpen && (
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              {["All", "Interactions", "Documents", "Tasks", "Reminders", "Clients"].map((f) => (
                <Button key={f} variant="outline" size="sm" onClick={() => {}}>{f}</Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Today&apos;s Activities" value={String(todayActivities)} icon="activity" />
        <StatCard title="Client Interactions" value={String(clientInteractions)} icon="clients" />
        <StatCard title="Documents Uploaded" value={String(docsUploaded)} icon="documents" />
        <StatCard title="Tasks Completed" value={String(tasksCompleted)} icon="checkCircle" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-5 top-0 h-full w-px bg-border" />
            <div className="space-y-6">
              {displayedActivities.map((activity) => (
                <div key={activity.id} className="relative flex gap-4 pl-12">
                  <div className="absolute left-3 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-border bg-background">
                    <ActivityIcon type={activity.icon} />
                  </div>
                  <div className="flex-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-muted text-xs">
                            {activity.user === "System" ? "SY" : activity.user.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{activity.user}</span>{" "}
                            <span className="text-muted-foreground">{activity.action}</span>{" "}
                            <span className="font-medium">{activity.target}</span>
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Badge variant="secondary" className="text-xs">{activity.type}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <Button variant="outline" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Less" : "Load More"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string; icon: keyof typeof Icons }) {
  const Icon = Icons[icon];
  return (
    <Card>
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

function ActivityIcon({ type }: { type: string }) {
  const iconClass = "h-2.5 w-2.5";
  switch (type) {
    case "phone": return <Icons.phone className={iconClass} />;
    case "file": return <Icons.documents className={iconClass} />;
    case "check": return <Icons.checkCircle className={iconClass} />;
    case "bell": return <Icons.bell className={iconClass} />;
    case "user-plus": return <Icons.userPlus className={iconClass} />;
    case "mail": return <Icons.mail className={iconClass} />;
    case "share": return <Icons.share className={iconClass} />;
    case "play": return <Icons.play className={iconClass} />;
    case "calendar": return <Icons.calendar className={iconClass} />;
    case "alert": return <Icons.alertCircle className={iconClass} />;
    default: return <Icons.circle className={iconClass} />;
  }
}
