"use client";

import { createContext, useContext } from "react";

export type Role = "founder" | "employee";

export interface DashboardContextType {
  role: Role;
  setRole: (role: Role) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const DashboardContext = createContext<DashboardContextType | null>(null);

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
