"use client";

import { useDashboard } from "@/lib/store";
import { FounderDashboard } from "@/components/dashboards/founder-dashboard";
import { EmployeeDashboard } from "@/components/dashboards/employee-dashboard";

export default function DashboardPage() {
  const { role } = useDashboard();

  return role === "founder" ? <FounderDashboard /> : <EmployeeDashboard />;
}
