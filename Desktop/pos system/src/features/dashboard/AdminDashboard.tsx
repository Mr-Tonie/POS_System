import { useState, useEffect } from "react";
import {
  DollarSign,
  Package,
  ShoppingCart,
  AlertTriangle,
  ArrowUpRight,
  ChevronRight,
  Sun,
  Moon,
  Users,
  Clock,
  TrendingUp,
  Zap,
  Search,
  CheckCircle,
  UserCheck,
  Crown,
  LogOut,
  QrCode,
  Receipt,
  X
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useTheme } from "../../contexts/ThemeContext";
import type { AdminPage, Cashier, Product, Sale } from "../../types";

// Mock grocery products
const GROCERY_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Organic Bananas",
    category: "Produce",
    price: 0.99,
    stock: 45,
    barcode: "890123456789",
    sku: "PR001",
    isWeightBased: true,
    unit: "kg",
    reorderPoint: 20,
    supplier: "Fresh Farms"
  },
  {
    id: 2,
    name: "Whole Milk (1L)",
    category: "Dairy",
    price: 1.29,
    stock: 32,
    barcode: "890123456790",
    sku: "DA002",
    isWeightBased: false,
    unit: "each",
    expiryDate: "2026-06-15",
    reorderPoint: 15,
    supplier: "DairyBest"
  },
  {
    id: 3,
    name: "Farmhouse Eggs (12pk)",
    category: "Dairy",
    price: 4.99,
    stock: 18,
    barcode: "890123456791",
    sku: "DA003",
    isWeightBased: false,
    unit: "each",
    expiryDate: "2026-06-10",
    reorderPoint: 10,
    supplier: "Fresh Farms"
  },
  {
    id: 4,
    name: "Whole Wheat Bread",
    category: "Bakery",
    price: 3.49,
    stock: 8,
    barcode: "890123456792",
    sku: "BA004",
    isWeightBased: false,
    unit: "each",
    expiryDate: "2026-06-05",
    reorderPoint: 12,
    supplier: "Local Bakery"
  },
  {
    id: 5,
    name: "Chicken Breast (1kg)",
    category: "Meat",
    price: 8.99,
    stock: 6,
    barcode: "890123456793",
    sku: "ME005",
    isWeightBased: true,
    unit: "kg",
    expiryDate: "2026-06-08",
    reorderPoint: 10,
    supplier: "Quality Meats"
  },
  {
    id: 6,
    name: "Coca-Cola (2L)",
    category: "Beverages",
    price: 2.49,
    stock: 52,
    barcode: "890123456794",
    sku: "BE006",
    isWeightBased: false,
    unit: "each",
    reorderPoint: 20,
    supplier: "BevCo"
  },
  {
    id: 7,
    name: "Lays Classic Chips",
    category: "Snacks",
    price: 3.99,
    stock: 24,
    barcode: "890123456795",
    sku: "SN007",
    isWeightBased: false,
    unit: "each",
    reorderPoint: 15,
    supplier: "SnackCorp"
  },
  {
    id: 8,
    name: "Toilet Paper (12 rolls)",
    category: "Household",
    price: 12.99,
    stock: 5,
    barcode: "890123456796",
    sku: "HO008",
    isWeightBased: false,
    unit: "each",
    reorderPoint: 8,
    supplier: "HomeSupplies"
  }
];

// Mock cashiers (max 5)
const CASHIERS: Cashier[] = [
  {
    id: "1",
    name: "Sarah Mlambo",
    email: "sarah@grocery.com",
    pin: "1234",
    isActive: true,
    shiftSales: 2847,
    transactionCount: 63,
    lastActive: new Date()
  },
  {
    id: "2",
    name: "Mike Chinembiri",
    email: "mike@grocery.com",
    pin: "2345",
    isActive: true,
    shiftSales: 2156,
    transactionCount: 48,
    lastActive: new Date()
  },
  {
    id: "3",
    name: "Elena Tawenga",
    email: "elena@grocery.com",
    pin: "3456",
    isActive: true,
    shiftSales: 1923,
    transactionCount: 42,
    lastActive: new Date()
  },
  {
    id: "4",
    name: "David Kuraira",
    email: "david@grocery.com",
    pin: "4567",
    isActive: false,
    shiftSales: 0,
    transactionCount: 0,
    lastActive: undefined
  },
  {
    id: "5",
    name: "Lisa Wonga",
    email: "lisa@grocery.com",
    pin: "5678",
    isActive: true,
    shiftSales: 1678,
    transactionCount: 35,
    lastActive: new Date()
  }
];

// Mock sales data
const RECENT_SALES: Sale[] = [
  {
    id: "1",
    receipt: "REC-001234",
    cashier: "Sarah Mlambo",
    cashierId: "1",
    items: 5,
    total: 47.85,
    method: "Card",
    date: "2026-05-28",
    time: "09:45 AM"
  },
  {
    id: "2",
    receipt: "REC-001235",
    cashier: "Mike Chinembiri",
    cashierId: "2",
    items: 3,
    total: 23.47,
    method: "Cash",
    date: "2026-05-28",
    time: "10:15 AM"
  },
  {
    id: "3",
    receipt: "REC-001236",
    cashier: "Elena Tawenga",
    cashierId: "3",
    items: 8,
    total: 89.32,
    method: "Card",
    date: "2026-05-28",
    time: "10:45 AM"
  },
  {
    id: "4",
    receipt: "REC-001237",
    cashier: "Lisa Wonga",
    cashierId: "5",
    items: 2,
    total: 15.98,
    method: "Cash",
    date: "2026-05-28",
    time: "11:20 AM"
  },
  {
    id: "5",
    receipt: "REC-001238",
    cashier: "Sarah Mlambo",
    cashierId: "1",
    items: 12,
    total: 156.43,
    method: "Card",
    date: "2026-05-28",
    time: "11:55 AM"
  }
];

// Revenue data for chart
const REVENUE_DATA = [
  { day: "Mon", sales: 1250 },
  { day: "Tue", sales: 1830 },
  { day: "Wed", sales: 2100 },
  { day: "Thu", sales: 1950 },
  { day: "Fri", sales: 2720 },
  { day: "Sat", sales: 3150 },
  { day: "Sun", sales: 2980 }
];

// Category sales data
const CATEGORY_DATA = [
  { name: "Produce", value: 28, color: "#10b981" },
  { name: "Dairy", value: 18, color: "#3b82f6" },
  { name: "Meat", value: 22, color: "#ef4444" },
  { name: "Bakery", value: 12, color: "#f59e0b" },
  { name: "Beverages", value: 12, color: "#8b5cf6" },
  { name: "Snacks", value: 8, color: "#ec4899" }
];

interface AdminDashboardProps {
  setPage: (page: AdminPage) => void;
  user?: { name: string; role: string };
  onLogout?: () => void;
}

const QUICK_ACTIONS = [
  {
    label: "New Sale",
    icon: <ShoppingCart size={18} />,
    shortcut: "F1",
    color: "emerald",
    action: "sales" as AdminPage
  },
  {
    label: "Add Product",
    icon: <Package size={18} />,
    shortcut: "F2",
    color: "blue",
    action: "products" as AdminPage
  },
  {
    label: "Scan Barcode",
    icon: <QrCode size={18} />,
    shortcut: "F3",
    color: "purple",
    action: "sales" as AdminPage
  },
  {
    label: "Stock Alert",
    icon: <AlertTriangle size={18} />,
    shortcut: "F4",
    color: "amber",
    action: "stock" as AdminPage
  },
  {
    label: "Cashiers",
    icon: <Users size={18} />,
    shortcut: "F5",
    color: "slate",
    action: "cashiers" as AdminPage
  }
];

export function AdminDashboard({
  setPage,
  user = { name: "Super Admin", role: "super_admin" },
  onLogout
}: AdminDashboardProps) {
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCashier, setSelectedCashier] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [showHoldDialog, setShowHoldDialog] = useState(false);

  const lowStockProducts = GROCERY_PRODUCTS.filter(
    (p) => p.stock < (p.reorderPoint || 10)
  );
  const activeCashiers = CASHIERS.filter((c) => c.isActive);
  const totalTodayRevenue = activeCashiers.reduce(
    (sum, c) => sum + c.shiftSales,
    0
  );
  const totalTransactions = activeCashiers.reduce(
    (sum, c) => sum + c.transactionCount,
    0
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "F1":
          setPage("sales");
          showToast("New Sale opened (F1)", "success");
          break;
        case "F2":
          setPage("products");
          showToast("Add Product (F2)", "success");
          break;
        case "F3":
          setPage("sales");
          showToast("Ready to scan barcode (F3)", "success");
          break;
        case "F4":
          setPage("stock");
          showToast("Stock Management (F4)", "success");
          break;
        case "F5":
          setPage("cashiers");
          showToast("Cashier Management (F5)", "success");
          break;
        case "Escape":
          setShowHoldDialog(false);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleHoldTransaction = () => {
    setShowHoldDialog(true);
  };

  const stats = [
    {
      label: "Today's Revenue",
      value: `$${totalTodayRevenue.toLocaleString()}`,
      change: "+12.4%",
      up: true,
      icon: <DollarSign size={19} />,
      color:
        "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
    },
    {
      label: "Active Cashiers",
      value: `${activeCashiers.length}/5`,
      change: `${activeCashiers.length} on shift`,
      up: true,
      icon: <Users size={19} />,
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
    },
    {
      label: "Today Transactions",
      value: totalTransactions.toString(),
      change: "+8 vs yesterday",
      up: true,
      icon: <ShoppingCart size={19} />,
      color:
        "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400"
    },
    {
      label: "Low Stock Alerts",
      value: `${lowStockProducts.length} items`,
      change: "Needs restocking",
      up: false,
      icon: <AlertTriangle size={19} />,
      color:
        "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
    }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2 fade-in duration-200">
          <div
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg shadow-lg ${
              toast.type === "success"
                ? "bg-emerald-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle size={16} />
            ) : (
              <AlertTriangle size={16} />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-foreground">
              Grocery Dashboard
            </h1>
            {user.role === "super_admin" && (
              <Badge variant="info" className="flex items-center gap-1">
                {" "}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Welcome back, {user.name}{" "}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Global Search - Auto-focus ready */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search products, sales, cashiers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              autoFocus
            />
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-background border border-border hover:bg-muted/50 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          {onLogout && (
            <button
              onClick={onLogout}
              className="p-2 rounded-lg bg-background border border-border hover:bg-muted/50 transition-colors text-red-600 dark:text-red-400"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Stats Grid - Large touch targets */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card
            key={s.label}
            className="p-5 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => {
              if (s.label === "Active Cashiers") setPage("cashiers");
              if (s.label === "Low Stock Alerts") setPage("stock");
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  {s.label}
                </p>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p
                  className={`text-xs font-medium mt-1.5 flex items-center gap-1 ${s.up ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}
                >
                  <ArrowUpRight size={11} />
                  {s.change}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl ${s.color}`}>{s.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Active Cashiers Section */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <Users size={14} /> Active Cashiers • {activeCashiers.length}/5
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Click on any cashier for detailed stats
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage("cashiers")}
          >
            <UserCheck size={14} className="mr-1" /> Manage All
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {CASHIERS.map((cashier) => (
            <button
              key={cashier.id}
              onClick={() =>
                setSelectedCashier(
                  selectedCashier === cashier.id ? null : cashier.id
                )
              }
              className={`p-3 rounded-xl border transition-all text-left min-h-[90px] ${
                cashier.isActive
                  ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 hover:border-emerald-300"
                  : "bg-muted/30 border-border opacity-60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      cashier.isActive
                        ? "bg-emerald-100 dark:bg-emerald-900/50"
                        : "bg-muted"
                    }`}
                  >
                    <UserCheck
                      size={14}
                      className={
                        cashier.isActive
                          ? "text-emerald-600"
                          : "text-muted-foreground"
                      }
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {cashier.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PIN: {cashier.pin}
                    </p>
                  </div>
                </div>
                {cashier.isActive && (
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                )}
              </div>
              {selectedCashier === cashier.id && cashier.isActive && (
                <div className="mt-3 pt-3 border-t border-emerald-200 dark:border-emerald-800">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      Today's Sales:
                    </span>
                    <span className="font-semibold text-foreground">
                      ${cashier.shiftSales.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-muted-foreground">Transactions:</span>
                    <span className="font-semibold text-foreground">
                      {cashier.transactionCount}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-muted-foreground">Avg per sale:</span>
                    <span className="font-semibold text-foreground">
                      $
                      {(cashier.shiftSales / cashier.transactionCount).toFixed(
                        0
                      )}
                    </span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground text-sm">
                Weekly Revenue Trend
              </h3>
              <p className="text-xs text-muted-foreground">
                Daily sales breakdown
              </p>
            </div>
            <Badge variant="success">+18.2% vs last week</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={REVENUE_DATA}>
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  fontSize: 12,
                  background: theme === "dark" ? "#1e293b" : "#fff",
                  border: `1px solid ${theme === "dark" ? "#334155" : "#e2e8f0"}`
                }}
                formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]}
              />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
                dot={{ fill: "#059669", r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-foreground text-sm mb-1">
            Category Sales
          </h3>
          <p className="text-xs text-muted-foreground mb-3">This month share</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                dataKey="value"
                paddingAngle={3}
              >
                {CATEGORY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => [`${v}%`, "Share"]}
                contentStyle={{ borderRadius: "8px", fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3">
            {CATEGORY_DATA.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: c.color }}
                  />
                  <span className="text-muted-foreground">{c.name}</span>
                </div>
                <span className="font-medium text-foreground">{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions - Large, touch-friendly buttons following Fitts's Law */}
      <Card className="p-5">
        <h3 className="font-semibold text-foreground text-sm mb-4 flex items-center gap-2">
          <Zap size={14} /> Quick Actions • Keyboard Shortcuts Active
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              onClick={() => setPage(action.action)}
              className="group p-4 rounded-xl bg-muted/30 hover:bg-muted/50 border border-border transition-all text-center min-h-[85px] hover:scale-105 active:scale-95"
            >
              <div
                className={`w-10 h-10 mx-auto rounded-lg flex items-center justify-center mb-2 transition-transform group-hover:scale-105`}
                style={{
                  backgroundColor:
                    action.color === "emerald"
                      ? "#d1fae5"
                      : action.color === "blue"
                        ? "#dbeafe"
                        : action.color === "purple"
                          ? "#f3e8ff"
                          : action.color === "amber"
                            ? "#fef3c7"
                            : "#e2e8f0",
                  color:
                    action.color === "emerald"
                      ? "#065f46"
                      : action.color === "blue"
                        ? "#1e40af"
                        : action.color === "purple"
                          ? "#5b21b6"
                          : action.color === "amber"
                            ? "#92400e"
                            : "#334155"
                }}
              >
                {action.icon}
              </div>
              <p className="text-sm font-medium text-foreground">
                {action.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {action.shortcut}
              </p>
            </button>
          ))}
        </div>
      </Card>

      {/* Recent Transactions & Low Stock */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <Receipt size={14} /> Recent Transactions
            </h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleHoldTransaction}>
                <Clock size={13} className="mr-1" /> Hold
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPage("sales")}
              >
                View all <ChevronRight size={13} />
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "Receipt",
                    "Cashier",
                    "Items",
                    "Total",
                    "Method",
                    "Time"
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT_SALES.map((sale) => (
                  <tr
                    key={sale.id}
                    className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors cursor-pointer"
                    onClick={() => setPage("sales")}
                  >
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                      {sale.receipt}
                    </td>
                    <td className="px-5 py-3 font-medium text-foreground">
                      {sale.cashier}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {sale.items}
                    </td>
                    <td className="px-5 py-3 font-semibold text-foreground">
                      ${sale.total.toFixed(2)}
                    </td>
                    <td className="px-5 py-3">
                      <Badge
                        variant={sale.method === "Cash" ? "success" : "info"}
                      >
                        {sale.method}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-xs text-muted-foreground font-mono">
                      {sale.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-500" /> Low Stock
              Alerts
            </h3>
            <Badge variant="danger">{lowStockProducts.length} items</Badge>
          </div>
          <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
            {lowStockProducts.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between px-5 py-3 hover:bg-muted/30 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {product.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-muted-foreground">
                      {product.category}
                    </p>
                    {product.expiryDate &&
                      new Date(product.expiryDate) <
                        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) && (
                        <Badge variant="warning" size="sm">
                          Expiring soon
                        </Badge>
                      )}
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={product.stock <= 5 ? "danger" : "warning"}>
                    {product.stock} left
                  </Badge>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    Reorder at {product.reorderPoint || 10}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-border">
            <Button
              variant="secondary"
              size="sm"
              className="w-full justify-center"
              onClick={() => setPage("stock")}
            >
              <Package size={14} className="mr-1" /> Manage Stock & Reorder
            </Button>
          </div>
        </Card>
      </div>

      {/* Cashier Performance Summary */}
      <Card className="p-5">
        <h3 className="font-semibold text-foreground text-sm mb-4 flex items-center gap-2">
          <TrendingUp size={14} /> Cashier Performance • Today
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeCashiers.map((cashier) => (
            <div
              key={cashier.id}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
            >
              <div>
                <p className="font-medium text-foreground">{cashier.name}</p>
                <p className="text-xs text-muted-foreground">
                  {cashier.transactionCount} transactions
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-emerald-600 dark:text-emerald-400">
                  ${cashier.shiftSales.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  avg $
                  {(cashier.shiftSales / cashier.transactionCount).toFixed(0)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Hold Transaction Dialog */}
      {showHoldDialog && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowHoldDialog(false)}
        >
          <div
            className="bg-background rounded-xl p-6 max-w-md w-full mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">
                Hold Current Transaction
              </h3>
              <button
                onClick={() => setShowHoldDialog(false)}
                className="p-1 hover:bg-muted rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              This transaction will be saved and can be resumed later from the
              POS screen.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowHoldDialog(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  setShowHoldDialog(false);
                  showToast("Transaction held successfully", "success");
                }}
              >
                Hold Transaction
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
