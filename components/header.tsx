"use client";

import { useState } from "react";
import { useDashboard } from "@/lib/store";
import { Icons } from "./icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Header() {
  const { role, setRole, sidebarCollapsed, setSidebarCollapsed } = useDashboard();
  const [searchFocused, setSearchFocused] = useState(false);
  const { addToast } = useToast();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
        >
          <Icons.menu className="h-5 w-5" />
        </button>

        <div className="relative hidden md:block">
          <Icons.search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search clients, tasks..."
            className="w-64 pl-9 lg:w-80"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addToast(`Search: ${(e.target as HTMLInputElement).value}`, "info");
                (e.target as HTMLInputElement).blur();
              }
            }}
          />
          {searchFocused && (
            <div className="absolute left-0 right-0 top-full mt-1 rounded-lg border border-border bg-background p-2 shadow-lg">
              <p className="px-2 py-3 text-sm text-muted-foreground text-center">Type your query and press Enter to search</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-border p-1">
          <button
            onClick={() => setRole("founder")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              role === "founder" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Founder
          </button>
          <button
            onClick={() => setRole("employee")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              role === "employee" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Employee
          </button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Icons.bell className="h-5 w-5" />
              <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">3</Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">New document uploaded</span>
              <span className="text-xs text-muted-foreground">Tax Report for Arjun Kapoor - 5 min ago</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">Task deadline approaching</span>
              <span className="text-xs text-muted-foreground">Insurance renewal for Kavitha Nair - Due today</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">Follow-up reminder</span>
              <span className="text-xs text-muted-foreground">Scheduled call with Sanjay Kumar - 1 hour ago</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 pl-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-foreground text-background text-xs">
                  {role === "founder" ? "AK" : "PS"}
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium">
                  {role === "founder" ? "Aditya Kumar" : "Priya Sharma"}
                </span>
                <span className="text-xs text-muted-foreground capitalize">{role}</span>
              </div>
              <Icons.chevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Icons.settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/" className="flex items-center text-destructive">
                <Icons.logout className="mr-2 h-4 w-4" />
                Log out
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
