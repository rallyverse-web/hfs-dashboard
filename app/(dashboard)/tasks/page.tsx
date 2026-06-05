"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, ConfirmDialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { Icons } from "@/components/icons";
import { tasks as mockTasks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type ViewMode = "list" | "board";

const statusFilters = ["All", "Pending", "In Progress", "Completed"];

export default function TasksPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState<string | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null);
  const { addToast } = useToast();

  const tasks = mockTasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.client.toLowerCase().includes(search.toLowerCase()) ||
      t.assignee.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedTask = showDetailDialog ? mockTasks.find((t) => t.id === showDetailDialog) : null;

  const pendingTasks = tasks.filter((t) => t.status === "Pending");
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress");
  const completedTasks = tasks.filter((t) => t.status === "Completed");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">Manage and track all tasks</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-border p-1">
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                viewMode === "list" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icons.list className="h-4 w-4" /> List
            </button>
            <button
              onClick={() => setViewMode("board")}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                viewMode === "board" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icons.kanban className="h-4 w-4" /> Board
            </button>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Icons.plus className="mr-2 h-4 w-4" /> Add Task
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-sm">
              <Icons.search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((filter) => (
                <Button
                  key={filter}
                  variant={statusFilter === filter ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(filter)}
                  className={statusFilter === filter ? "bg-foreground text-background" : ""}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {viewMode === "list" ? (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50">
                  <div className="flex items-center gap-4">
                    <div className={cn("h-2 w-2 rounded-full", task.status === "Completed" ? "bg-foreground" : task.status === "In Progress" ? "bg-muted-foreground" : "bg-muted-foreground/50")} />
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-muted-foreground">{task.client}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-muted text-xs">
                        {task.assignee.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <Badge variant={task.priority === "High" ? "default" : "secondary"} className={task.priority === "High" ? "bg-foreground" : ""}>
                      {task.priority}
                    </Badge>
                    <span className="text-sm text-muted-foreground w-24">{task.deadline}</span>
                    <StatusBadge status={task.status} />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Icons.moreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setShowDetailDialog(task.id)}>
                          <Icons.eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => addToast(`Editing: ${task.title}`, "info")}>
                          <Icons.edit className="mr-2 h-4 w-4" /> Edit Task
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { addToast(`Task completed: ${task.title}`, "success"); }}>
                          <Icons.checkCircle className="mr-2 h-4 w-4" /> Mark Complete
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setShowConfirmDelete(task.id)} className="text-destructive">
                          <Icons.trash className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <KanbanColumn title="Pending" count={pendingTasks.length} tasks={pendingTasks} onView={(id) => setShowDetailDialog(id)} />
          <KanbanColumn title="In Progress" count={inProgressTasks.length} tasks={inProgressTasks} onView={(id) => setShowDetailDialog(id)} />
          <KanbanColumn title="Completed" count={completedTasks.length} tasks={completedTasks} onView={(id) => setShowDetailDialog(id)} />
        </div>
      )}

      {/* Add Task Dialog */}
      <Dialog open={showAddDialog} onClose={() => setShowAddDialog(false)} title="Create New Task" description="Add a new task to the system">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="new-task-title">Task Title</Label>
            <Input id="new-task-title" placeholder="Enter task title" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-task-client">Client</Label>
              <Input id="new-task-client" placeholder="Client name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-task-assignee">Assignee</Label>
              <Input id="new-task-assignee" placeholder="Assignee name" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-task-priority">Priority</Label>
              <Input id="new-task-priority" placeholder="High / Medium / Low" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-task-deadline">Deadline</Label>
              <Input id="new-task-deadline" placeholder="Dec 25, 2024" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowAddDialog(false); addToast("Task created successfully!", "success"); }}>Create Task</Button>
          </div>
        </div>
      </Dialog>

      {/* Task Detail Dialog */}
      <Dialog open={!!showDetailDialog} onClose={() => setShowDetailDialog(null)} title={selectedTask?.title || "Task Details"}>
        {selectedTask && (
          <div className="space-y-4">
            <div className="rounded-lg bg-muted/30 p-4">
              <p className="text-sm text-muted-foreground">{selectedTask.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Client</p>
                <p className="font-medium">{selectedTask.client}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Assignee</p>
                <p className="font-medium">{selectedTask.assignee}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Priority</p>
                <Badge variant={selectedTask.priority === "High" ? "default" : "secondary"}>{selectedTask.priority}</Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <StatusBadge status={selectedTask.status} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="font-medium">{selectedTask.deadline}</p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowDetailDialog(null)}>Close</Button>
              <Button onClick={() => { addToast(`Task completed: ${selectedTask.title}`, "success"); setShowDetailDialog(null); }}>
                <Icons.checkCircle className="mr-2 h-4 w-4" /> Mark Complete
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!showConfirmDelete}
        onClose={() => setShowConfirmDelete(null)}
        onConfirm={() => addToast("Task deleted successfully!", "success")}
        title="Delete Task"
        description="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}

function KanbanColumn({ title, count, tasks, onView }: { title: string; count: number; tasks: typeof mockTasks; onView: (id: string) => void }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-medium">{title}</h3>
          <Badge variant="secondary" className="rounded-full">{count}</Badge>
        </div>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={() => onView(task.id)} />
        ))}
      </div>
    </div>
  );
}

function TaskCard({ task, onClick }: { task: typeof mockTasks[0]; onClick: () => void }) {
  return (
    <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <h4 className="font-medium">{task.title}</h4>
          <Badge variant={task.priority === "High" ? "default" : "secondary"} className={cn("text-xs", task.priority === "High" ? "bg-foreground" : "")}>
            {task.priority}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{task.client}</p>
        <div className="mt-4 flex items-center justify-between">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="bg-muted text-xs">
              {task.assignee.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Icons.calendar className="h-3 w-3" />
            {task.deadline}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    Pending: "bg-muted text-foreground",
    "In Progress": "bg-foreground/80 text-background",
    Completed: "bg-foreground text-background",
  };
  return <Badge className={cn("w-24 justify-center", variants[status])}>{status}</Badge>;
}
