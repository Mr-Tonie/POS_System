import {
  LayoutDashboard,
  Package,
  Layers,
  BarChart2,
  Users,
  Settings,
  LogOut,
  Zap,
  Menu,
  Receipt
} from "lucide-react";
import type { AdminPage } from "../../types";

interface AdminSidebarProps {
  page: AdminPage;
  setPage: (p: AdminPage) => void;
  onLogout: () => void;
  collapsed: boolean;
  toggle: () => void;
}

const nav: { page: AdminPage; label: string; icon: React.ReactNode }[] = [
  {
    page: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={18} />
  },

  { page: "stock", label: "Stock", icon: <Layers size={18} /> },
  { page: "sales", label: "Sales History", icon: <Receipt size={18} /> },
  { page: "reports", label: "Reports", icon: <BarChart2 size={18} /> },
  { page: "users", label: "Users", icon: <Users size={18} /> },
  { page: "settings", label: "Settings", icon: <Settings size={18} /> }
];

export function AdminSidebar({
  page,
  setPage,
  onLogout,
  collapsed,
  toggle
}: AdminSidebarProps) {
  return (
    <aside
      className={`flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0 ${collapsed ? "w-16" : "w-60"}`}
    >
      <div
        className={`flex items-center gap-3 h-16 px-4 border-b border-sidebar-border ${collapsed ? "justify-center" : ""}`}
      >
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <Zap size={15} className="text-white" />
        </div>
        {!collapsed && (
          <span className="text-sidebar-foreground font-bold text-base tracking-tight flex-1">
            DotPOS
          </span>
        )}
        {!collapsed && (
          <button
            onClick={toggle}
            className="text-sidebar-foreground/40 hover:text-sidebar-foreground"
          >
            <Menu size={15} />
          </button>
        )}
      </div>
      {collapsed && (
        <button
          onClick={toggle}
          className="py-2 flex justify-center text-sidebar-foreground/30 hover:text-sidebar-foreground border-b border-sidebar-border"
        >
          <Menu size={14} />
        </button>
      )}
      {!collapsed && (
        <div className="px-3 pt-4 pb-1">
          <p className="text-xs font-semibold text-sidebar-foreground/30 uppercase tracking-widest px-2">
            Admin Panel
          </p>
        </div>
      )}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {nav.map(({ page: p, label, icon }) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            title={collapsed ? label : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${p === page ? "bg-primary text-primary-foreground" : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"} ${collapsed ? "justify-center" : ""}`}
          >
            <span className="shrink-0">{icon}</span>
            {!collapsed && label}
          </button>
        ))}
      </nav>
      <div
        className={`px-2 pb-4 pt-3 border-t border-sidebar-border ${collapsed ? "flex justify-center" : ""}`}
      >
        <button
          onClick={onLogout}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/40 hover:text-red-400 hover:bg-red-500/10 transition-all w-full ${collapsed ? "justify-center" : ""}`}
        >
          <LogOut size={17} />
          {!collapsed && "Sign Out"}
        </button>
      </div>
    </aside>
  );
}
