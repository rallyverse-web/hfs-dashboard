"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Dialog, ConfirmDialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";
import { Icons } from "@/components/icons";
import { clients, clientTimeline, clientNotes, tasks, documents } from "@/lib/mock-data";

export default function ClientProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const client = clients.find((c) => c.id === id) || clients[0];
  const clientTasks = tasks.filter((t) => t.client === client.name);
  const clientDocs = documents.filter((d) => d.client === client.name);
  const { addToast } = useToast();
  const [showNoteDialog, setShowNoteDialog] = useState(false);
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/clients" className="hover:text-foreground">Clients</Link>
        <Icons.chevronRight className="h-4 w-4" />
        <span className="text-foreground">{client.name}</span>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-foreground text-background text-xl">
                  {client.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-semibold">{client.name}</h1>
                  <StatusBadge status={client.status} />
                </div>
                <p className="text-muted-foreground">
                  Assigned to {client.advisor} &bull; {client.serviceType}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => addToast(`Calling ${client.name}...`, "info")}>
                <Icons.phone className="mr-2 h-4 w-4" /> Call
              </Button>
              <Button variant="outline" size="sm" onClick={() => addToast(`Email opened for ${client.email}`, "info")}>
                <Icons.mail className="mr-2 h-4 w-4" /> Email
              </Button>
              <Button variant="outline" size="sm" onClick={() => addToast(`Opening WhatsApp chat with ${client.name}`, "info")}>
                <Icons.message className="mr-2 h-4 w-4" /> Message
              </Button>
              <Button size="sm" onClick={() => setShowEditDialog(true)}>
                <Icons.edit className="mr-2 h-4 w-4" /> Edit Client
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-lg">Client Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <InfoRow label="Email" value={client.email} />
                <InfoRow label="Phone" value={client.phone} />
                <InfoRow label="AUM" value={client.aum} />
                <Separator />
                <InfoRow label="Last Contact" value={client.lastContact} />
                <InfoRow label="Next Review" value={client.nextFollowUp} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-lg">Services</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {client.services.map((service) => (
                    <Badge key={service} variant="secondary" className="px-3 py-1">{service}</Badge>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Tasks</span>
                    <span className="font-medium">{clientTasks.filter((t) => t.status !== "Completed").length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Documents</span>
                    <span className="font-medium">{clientDocs.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader><CardTitle className="text-lg">Quick Actions</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Button variant="outline" className="h-auto flex-col gap-2 p-4" onClick={() => setShowTaskDialog(true)}>
                  <Icons.tasks className="h-5 w-5" />
                  <span>Create Task</span>
                </Button>
                <Button variant="outline" className="h-auto flex-col gap-2 p-4" onClick={() => setShowUploadDialog(true)}>
                  <Icons.upload className="h-5 w-5" />
                  <span>Upload Document</span>
                </Button>
                <Button variant="outline" className="h-auto flex-col gap-2 p-4" onClick={() => addToast(`Meeting scheduled with ${client.name}`, "success")}>
                  <Icons.calendar className="h-5 w-5" />
                  <span>Schedule Meeting</span>
                </Button>
                <Button variant="outline" className="h-auto flex-col gap-2 p-4" onClick={() => setShowNoteDialog(true)}>
                  <Icons.edit className="h-5 w-5" />
                  <span>Add Note</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader><CardTitle className="text-lg">Activity Timeline</CardTitle></CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-4 top-0 h-full w-px bg-border" />
                <div className="space-y-8">
                  {clientTimeline.map((item) => (
                    <div key={item.id} className="relative flex gap-6 pl-10">
                      <div className="absolute left-2 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-foreground bg-background">
                        <TimelineIcon type={item.type} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{item.title}</h4>
                          <span className="text-sm text-muted-foreground">{item.time}</span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Client Tasks</CardTitle>
              <Button size="sm" onClick={() => setShowTaskDialog(true)}>
                <Icons.plus className="mr-2 h-4 w-4" /> Add Task
              </Button>
            </CardHeader>
            <CardContent>
              {clientTasks.length > 0 ? (
                <div className="space-y-3">
                  {clientTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${task.status === "Completed" ? "bg-foreground" : task.status === "In Progress" ? "bg-muted-foreground" : "bg-muted-foreground/50"}`} />
                        <div>
                          <p className="font-medium">{task.title}</p>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={task.priority === "High" ? "default" : "secondary"}>{task.priority}</Badge>
                        <span className="text-sm text-muted-foreground">{task.deadline}</span>
                        <Badge className={task.status === "Completed" ? "bg-foreground text-background" : "bg-muted"}>{task.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="No tasks found for this client" />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Documents</CardTitle>
              <Button size="sm" onClick={() => setShowUploadDialog(true)}>
                <Icons.upload className="mr-2 h-4 w-4" /> Upload
              </Button>
            </CardHeader>
            <CardContent>
              {clientDocs.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {clientDocs.map((doc) => (
                    <div key={doc.id} className="group relative rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Icons.documents className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium line-clamp-1">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.category}</p>
                          <p className="mt-2 text-xs text-muted-foreground">{doc.uploadDate} &bull; {doc.size}</p>
                        </div>
                      </div>
                      <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToast(`Viewing ${doc.name}`, "info")}>
                          <Icons.eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToast(`Downloading ${doc.name}`, "success")}>
                          <Icons.download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="No documents found for this client" />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Advisor Notes</CardTitle>
              <Button size="sm" onClick={() => setShowNoteDialog(true)}>
                <Icons.plus className="mr-2 h-4 w-4" /> Add Note
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {clientNotes.map((note) => (
                  <div key={note.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{note.author}</span>
                      <span className="text-sm text-muted-foreground">{note.date}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{note.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showNoteDialog} onClose={() => setShowNoteDialog(false)} title="Add Note" description="Add a note for this client">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="note-content">Note</Label>
            <textarea id="note-content" className="w-full rounded-lg border border-input bg-transparent p-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" rows={4} placeholder="Enter your note..." />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowNoteDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowNoteDialog(false); addToast("Note added successfully!", "success"); }}>Save Note</Button>
          </div>
        </div>
      </Dialog>

      <Dialog open={showTaskDialog} onClose={() => setShowTaskDialog(false)} title="Create Task" description="Add a new task for this client">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Task Title</Label>
            <Input id="task-title" placeholder="Enter task title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-desc">Description</Label>
            <textarea id="task-desc" className="w-full rounded-lg border border-input bg-transparent p-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" rows={3} placeholder="Enter description..." />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowTaskDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowTaskDialog(false); addToast("Task created successfully!", "success"); }}>Create Task</Button>
          </div>
        </div>
      </Dialog>

      <Dialog open={showUploadDialog} onClose={() => setShowUploadDialog(false)} title="Upload Document" description="Upload a document for this client">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="doc-name">Document Name</Label>
            <Input id="doc-name" placeholder="Enter document name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="doc-file">File</Label>
            <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-sm text-muted-foreground cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex flex-col items-center gap-1">
                <Icons.upload className="h-5 w-5" />
                <span>Click to upload or drag and drop</span>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowUploadDialog(false); addToast("Document uploaded successfully!", "success"); }}>Upload</Button>
          </div>
        </div>
      </Dialog>

      <Dialog open={showEditDialog} onClose={() => setShowEditDialog(false)} title="Edit Client" description="Update client information">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue={client.name} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue={client.email} />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue={client.phone} />
            </div>
            <div className="space-y-2">
              <Label>Service Type</Label>
              <Input defaultValue={client.serviceType} />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowEditDialog(false); addToast("Client updated successfully!", "success"); }}>Save Changes</Button>
          </div>
        </div>
      </Dialog>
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
  };
  return <Badge className={variants[status] || "bg-muted"}>{status}</Badge>;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function TimelineIcon({ type }: { type: string }) {
  const iconClass = "h-3 w-3";
  switch (type) {
    case "document": return <Icons.documents className={iconClass} />;
    case "task": return <Icons.checkCircle className={iconClass} />;
    case "interaction": return <Icons.phone className={iconClass} />;
    case "meeting": return <Icons.calendar className={iconClass} />;
    default: return <Icons.circle className={iconClass} />;
  }
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="rounded-full bg-muted p-3">
        <Icons.documents className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="mt-4 text-muted-foreground">{message}</p>
    </div>
  );
}
