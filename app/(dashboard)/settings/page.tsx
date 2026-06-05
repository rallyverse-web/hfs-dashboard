"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";
import { Icons } from "@/components/icons";

const integrations = [
  { name: "WhatsApp (Evolution API)", description: "Connect WhatsApp for client messaging", icon: "message", status: "coming-soon" },
  { name: "Supabase", description: "Database and authentication", icon: "layers", status: "coming-soon" },
  { name: "AI Engine", description: "AI-powered task extraction and summaries", icon: "brain", status: "coming-soon" },
  { name: "Email Integration", description: "Connect email for client communication", icon: "mail", status: "coming-soon" },
];

export default function SettingsPage() {
  const { addToast } = useToast();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList>
          <TabsTrigger value="company">Company</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle>Company Settings</CardTitle>
              <CardDescription>Manage your company information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input id="company-name" defaultValue="HappyWise Financial Advisors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-email">Company Email</Label>
                  <Input id="company-email" defaultValue="contact@happywise.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-phone">Phone Number</Label>
                  <Input id="company-phone" defaultValue="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-address">Address</Label>
                  <Input id="company-address" defaultValue="Mumbai, India" />
                </div>
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button onClick={() => addToast("Company settings saved successfully!", "success")}>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-foreground text-background text-xl">AK</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm" onClick={() => addToast("Photo upload dialog opened", "info")}>Change Photo</Button>
                  <p className="mt-1 text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" defaultValue="Aditya" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" defaultValue="Kumar" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" defaultValue="aditya@happywise.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue="+91 98765 43210" />
                </div>
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button onClick={() => addToast("Profile saved successfully!", "success")}>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to be notified</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <NotificationToggle title="Email Notifications" description="Receive email updates about your activity" defaultChecked />
                <NotificationToggle title="Task Reminders" description="Get notified about upcoming task deadlines" defaultChecked />
                <NotificationToggle title="Client Follow-ups" description="Reminders for client follow-ups" defaultChecked />
                <NotificationToggle title="Document Uploads" description="Notifications when documents are uploaded" />
                <NotificationToggle title="Team Activity" description="Updates about team member activities" />
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button onClick={() => addToast("Notification preferences saved!", "success")}>Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dashboard">
          <Card>
            <CardHeader>
              <CardTitle>Dashboard Preferences</CardTitle>
              <CardDescription>Customize your dashboard experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <NotificationToggle title="Compact View" description="Show more information in less space" />
                <NotificationToggle title="Show Analytics Charts" description="Display analytics charts on dashboard" defaultChecked />
                <NotificationToggle title="Auto-refresh Data" description="Automatically refresh dashboard data" defaultChecked />
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button onClick={() => addToast("Dashboard preferences saved!", "success")}>Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Role Management</CardTitle>
              <CardDescription>Manage user roles and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <RoleCard role="Founder" description="Full access to all features and settings" users={1} onEdit={() => addToast("Editing Founder role", "info")} />
                <RoleCard role="Manager" description="Access to team management and analytics" users={2} onEdit={() => addToast("Editing Manager role", "info")} />
                <RoleCard role="Advisor" description="Access to assigned clients and tasks" users={3} onEdit={() => addToast("Editing Advisor role", "info")} />
                <RoleCard role="Support" description="Limited access to client information" users={1} onEdit={() => addToast("Editing Support role", "info")} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>Connect with external services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {integrations.map((integration) => {
                  const Icon = Icons[integration.icon as keyof typeof Icons];
                  return (
                    <div key={integration.name} className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{integration.name}</p>
                          <p className="text-sm text-muted-foreground">{integration.description}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => addToast(`${integration.name} integration coming soon!`, "info")}>
                        Coming Soon
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function NotificationToggle({ title, description, defaultChecked }: { title: string; description: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function RoleCard({ role, description, users, onEdit }: { role: string; description: string; users: number; onEdit: () => void }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border p-4">
      <div>
        <p className="font-medium">{role}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="secondary">{users} users</Badge>
        <Button variant="ghost" size="sm" onClick={onEdit}>
          <Icons.edit className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
