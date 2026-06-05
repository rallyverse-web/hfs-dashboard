"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { Icons } from "@/components/icons";
import { documents } from "@/lib/mock-data";

const categories = [
  "All",
  "Financial Plans",
  "Insurance Reports",
  "Tax Reports",
  "KYC Documents",
  "Investment Proposals",
];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const { addToast } = useToast();

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.client.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedDocs = categories.slice(1).reduce((acc, category) => {
    acc[category] = filteredDocs.filter((d) => d.category === category);
    return acc;
  }, {} as Record<string, typeof documents>);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">Document management center</p>
        </div>
        <Button onClick={() => setShowUploadDialog(true)}>
          <Icons.upload className="mr-2 h-4 w-4" /> Upload Document
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-sm">
              <Icons.search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={activeCategory === category ? "bg-foreground text-background" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {activeCategory === "All" ? (
        <div className="space-y-8">
          {categories.slice(1).map((category) => (
            groupedDocs[category].length > 0 && (
              <section key={category}>
                <h2 className="mb-4 text-lg font-semibold">{category}</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {groupedDocs[category].map((doc) => (
                    <DocumentCard key={doc.id} document={doc} addToast={addToast} />
                  ))}
                </div>
              </section>
            )
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDocs.map((doc) => (
            <DocumentCard key={doc.id} document={doc} addToast={addToast} />
          ))}
        </div>
      )}

      {filteredDocs.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-muted p-4">
              <Icons.documents className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="mt-4 text-lg font-medium">No documents found</p>
            <p className="text-muted-foreground">Try adjusting your search or filter</p>
          </CardContent>
        </Card>
      )}

      <Dialog open={showUploadDialog} onClose={() => setShowUploadDialog(false)} title="Upload Document" description="Upload a new document">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upload-name">Document Name</Label>
            <Input id="upload-name" placeholder="Enter document name" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="upload-client">Client</Label>
              <Input id="upload-client" placeholder="Client name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="upload-category">Category</Label>
              <Input id="upload-category" placeholder="e.g. Tax Reports" />
            </div>
          </div>
          <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-sm text-muted-foreground cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex flex-col items-center gap-1">
              <Icons.upload className="h-5 w-5" />
              <span>Click to upload or drag and drop</span>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>Cancel</Button>
            <Button onClick={() => { setShowUploadDialog(false); addToast("Document uploaded successfully!", "success"); }}>Upload</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

function DocumentCard({ document, addToast }: { document: typeof documents[0]; addToast: (msg: string, type?: "success" | "error" | "info") => void }) {
  return (
    <Card className="group relative transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Icons.documents className="h-6 w-6" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-medium line-clamp-2">{document.name}</p>
            <p className="text-sm text-muted-foreground">{document.client}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">{document.category}</Badge>
          <span className="text-xs text-muted-foreground">{document.size}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{document.uploadDate}</p>
        <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToast(`Viewing ${document.name}`, "info")}>
            <Icons.eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToast(`Downloading ${document.name}`, "success")}>
            <Icons.download className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
