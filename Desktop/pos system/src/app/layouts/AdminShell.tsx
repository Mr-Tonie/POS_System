import { useState } from "react";
import { AdminSidebar } from "../../components/layout/AdminSidebar";
import { AdminNavbar } from "../../components/layout/AdminNavbar";
import { AdminDashboard } from "../../features/dashboard/AdminDashboard";
import { AdminStock } from "../../features/stock/AdminStock";
import { AdminSales } from "../../features/sales/AdminSales";
import { AdminReports } from "../../features/reports/AdminReports";
import { AdminUsers } from "../../features/users/AdminUsers";
import { AdminSettings } from "../../features/settings/AdminSettings";
import { AdminCashiers } from "../../features/cashier/AdminCashiers";
import type { AdminPage } from "../../types";

interface AdminShellProps {
  onLogout: () => void;
}

const titles: Record<AdminPage, string> = {
  dashboard: "Dashboard",
  stock: "Stock & Inventory",
  sales: "Sales History",
  reports: "Reports & Analytics",
  users: "Users",
  cashiers: "Cashiers",
  settings: "Settings"
};

export function AdminShell({ onLogout }: AdminShellProps) {
  const [page, setPage] = useState<AdminPage>("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const content: Record<AdminPage, React.ReactNode> = {
    dashboard: <AdminDashboard setPage={setPage} />,
    stock: <AdminStock />,
    sales: <AdminSales />,
    reports: <AdminReports />,
    users: <AdminUsers />,
    cashiers: <AdminCashiers />,
    settings: <AdminSettings />
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AdminSidebar
        page={page}
        setPage={setPage}
        onLogout={onLogout}
        collapsed={collapsed}
        toggle={() => setCollapsed(!collapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminNavbar title={titles[page]} />
        <main className="flex-1 overflow-y-auto p-6">{content[page]}</main>
      </div>
    </div>
  );
}
