"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { Icons } from "@/components/icons";
import { aiMockResults, clients } from "@/lib/mock-data";

export default function AICenterPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { addToast } = useToast();

  const runAnalysis = () => {
    setIsAnalyzing(true);
    addToast("AI analysis started...", "info");
    setTimeout(() => {
      setIsAnalyzing(false);
      addToast("AI analysis complete!", "success");
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground">
              <Icons.sparkles className="h-6 w-6 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">AI Operations Center</h1>
              <p className="text-muted-foreground">AI-powered automation and insights for your advisory operations</p>
            </div>
          </div>
        </div>
        <Button onClick={runAnalysis} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <><Icons.refresh className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
          ) : (
            <><Icons.zap className="mr-2 h-4 w-4" /> Run AI Analysis</>
          )}
        </Button>
      </div>

      <Card className="border-foreground/20 bg-foreground/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Icons.brain className="h-5 w-5 shrink-0" />
            <p className="text-sm font-medium">
              AI is actively processing your data. Last updated: 5 minutes ago
            </p>
            <Badge variant="secondary" className="ml-auto text-xs">Live Demo Mode</Badge>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="extraction">Task Extraction</TabsTrigger>
          <TabsTrigger value="summary">Daily Summary</TabsTrigger>
          <TabsTrigger value="categorization">Client Categorization</TabsTrigger>
          <TabsTrigger value="insights">Conversation Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <OverviewCard icon="tasks" label="Tasks Extracted Today" value="5" />
            <OverviewCard icon="clients" label="Clients Categorized" value="8" />
            <OverviewCard icon="message" label="Conversations Analyzed" value="24" />
            <OverviewCard icon="bell" label="Follow-ups Detected" value="7" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Capabilities</CardTitle>
              <CardDescription>All AI features are active in demo mode</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "AI Task Extraction", description: "Automatically extract tasks from conversations and emails", icon: "tasks", color: "bg-foreground/5" },
                  { title: "AI Daily Summary", description: "Get intelligent daily summaries of all activities", icon: "sparkles", color: "bg-foreground/5" },
                  { title: "Client Categorization", description: "AI-powered client segmentation based on behavior", icon: "clients", color: "bg-foreground/5" },
                  { title: "Follow-Up Detection", description: "Intelligent detection of required follow-ups", icon: "bell", color: "bg-foreground/5" },
                  { title: "Conversation Insights", description: "Deep analysis of client conversations", icon: "message", color: "bg-foreground/5" },
                  { title: "Document Intelligence", description: "AI-powered document processing", icon: "documents", color: "bg-foreground/5" },
                ].map((cap) => {
                  const Icon = Icons[cap.icon as keyof typeof Icons];
                  return (
                    <div key={cap.title} className={`rounded-xl p-4 ${cap.color} border border-border/50`}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-3 font-medium">{cap.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{cap.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="extraction" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">AI Task Extraction Results</CardTitle>
                  <CardDescription>Tasks automatically extracted from client conversations</CardDescription>
                </div>
                <Badge className="bg-foreground">5 tasks found</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiMockResults.taskExtraction.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div className="space-y-1">
                      <p className="font-medium">{item.task}</p>
                      <p className="text-sm text-muted-foreground">{item.source}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="text-xs">
                        {item.confidence}% confidence
                      </Badge>
                      <Badge className={item.status === "Confirmed" ? "bg-foreground" : "bg-muted text-foreground"}>
                        {item.status}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToast("Task confirmed and added to queue", "success")}>
                        <Icons.checkCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">AI Daily Summary</CardTitle>
                  <CardDescription>Intelligent briefing for {aiMockResults.dailySummary.date}</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => addToast("Summary downloaded as PDF", "success")}>
                  <Icons.download className="mr-2 h-4 w-4" /> Download Summary
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-4">
                <SummaryStat label="Interactions" value={String(aiMockResults.dailySummary.totalInteractions)} />
                <SummaryStat label="Tasks Completed" value={String(aiMockResults.dailySummary.tasksCompleted)} />
                <SummaryStat label="New Tasks" value={String(aiMockResults.dailySummary.newTasks)} />
                <SummaryStat label="Pending Follow-ups" value={String(aiMockResults.dailySummary.pendingFollowUps)} />
              </div>

              <div>
                <h4 className="mb-3 font-medium">Key Highlights</h4>
                <div className="space-y-2">
                  {aiMockResults.dailySummary.keyHighlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-lg bg-muted/30 p-3">
                      <Icons.checkCircle className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                      <span className="text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-medium text-destructive">Urgent Items</h4>
                <div className="space-y-2">
                  {aiMockResults.dailySummary.urgentItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3">
                      <Icons.alertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categorization" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Client Categorization</CardTitle>
              <CardDescription>Intelligent segmentation based on behavior and engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {aiMockResults.clientCategorization.map((cat) => (
                  <div key={cat.category} className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{cat.category}</h4>
                      <Badge className="bg-foreground">{cat.count} clients</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cat.clients.map((name) => {
                        const c = clients.find((cl) => cl.name === name);
                        return (
                          <Badge key={name} variant="secondary" className="text-xs">
                            {name}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Conversation Insights</CardTitle>
              <CardDescription>AI-powered analysis of client conversations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiMockResults.conversationInsights.map((insight) => (
                  <div key={insight.client} className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{insight.client}</h4>
                        <SentimentBadge sentiment={insight.sentiment} />
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {insight.topics.map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">{topic}</Badge>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{insight.summary}</p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => addToast(`Viewing conversation with ${insight.client}`, "info")}>
                        <Icons.message className="mr-2 h-4 w-4" /> View Conversation
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => addToast(`Follow-up scheduled for ${insight.client}`, "success")}>
                        <Icons.bell className="mr-2 h-4 w-4" /> Set Follow-up
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function OverviewCard({ icon, label, value }: { icon: keyof typeof Icons; label: string; value: string }) {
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
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/30 p-4 text-center">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function SentimentBadge({ sentiment }: { sentiment: string }) {
  const variants: Record<string, string> = {
    Positive: "bg-foreground text-background",
    Neutral: "bg-muted text-foreground",
    Urgent: "bg-destructive text-destructive-foreground",
  };
  return <Badge className={variants[sentiment] || "bg-muted"}>{sentiment}</Badge>;
}
