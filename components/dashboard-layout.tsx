"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { DashboardContext, type Role } from "@/lib/store";
import { ToastProvider } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [role, setRole] = useState<Role>("founder");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <DashboardContext.Provider
      value={{ role, setRole, sidebarCollapsed, setSidebarCollapsed }}
    >
      <ToastProvider>
        <div className="min-h-screen bg-background">
          <Sidebar />
          <div
            className={cn(
              "transition-all duration-300",
              sidebarCollapsed ? "lg:pl-16" : "lg:pl-64"
            )}
          >
            <Header />
            <main className="p-6">{children}</main>
          </div>
        </div>
      </ToastProvider>
    </DashboardContext.Provider>
  );
}
