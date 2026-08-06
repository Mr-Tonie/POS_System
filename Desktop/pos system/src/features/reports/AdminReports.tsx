import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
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
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  AlertTriangle,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Milk,
  Wine,
  Carrot,
  Beef,
  Croissant
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { PRODUCTS, CATEGORY_DATA } from "../../constants/data";

// Grocery-specific metrics data
const GROCERY_REVENUE_DATA = [
  { day: "Mon", sales: 2847, transactions: 63, avgOrder: 45.19 },
  { day: "Tue", sales: 3120, transactions: 71, avgOrder: 43.94 },
  { day: "Wed", sales: 3560, transactions: 82, avgOrder: 43.41 },
  { day: "Thu", sales: 4010, transactions: 94, avgOrder: 42.66 },
  { day: "Fri", sales: 5280, transactions: 118, avgOrder: 44.75 },
  { day: "Sat", sales: 6450, transactions: 142, avgOrder: 45.42 },
  { day: "Sun", sales: 5890, transactions: 128, avgOrder: 46.02 }
];

const GROCERY_WEEKLY_DATA = [
  { week: "Week 1", revenue: 28470, transactions: 623, target: 25000 },
  { week: "Week 2", revenue: 31250, transactions: 698, target: 28000 },
  { week: "Week 3", revenue: 35890, transactions: 745, target: 32000 },
  { week: "Week 4", revenue: 40120, transactions: 812, target: 38000 }
];

const TOP_PRODUCTS = [
  {
    name: "Fresh Bananas (Organic)",
    sold: 342,
    revenue: 338.58,
    category: "Produce",
    growth: "+12%"
  },
  {
    name: "Whole Milk (1L)",
    sold: 289,
    revenue: 372.81,
    category: "Dairy",
    growth: "+8%"
  },
  {
    name: "Farm Fresh Eggs (12pk)",
    sold: 267,
    revenue: 1332.33,
    category: "Dairy",
    growth: "+15%"
  },
  {
    name: "Chicken Breast (1kg)",
    sold: 201,
    revenue: 1806.99,
    category: "Meat",
    growth: "+5%"
  },
  {
    name: "Sourdough Bread",
    sold: 189,
    revenue: 944.11,
    category: "Bakery",
    growth: "+22%"
  },
  {
    name: "Coca-Cola (2L)",
    sold: 178,
    revenue: 443.22,
    category: "Beverages",
    growth: "+3%"
  },
  {
    name: "Lays Classic Chips",
    sold: 156,
    revenue: 622.44,
    category: "Snacks",
    growth: "+18%"
  }
];

const HOURLY_SALES = [
  { hour: "8am", sales: 850, transactions: 18 },
  { hour: "9am", sales: 1240, transactions: 26 },
  { hour: "10am", sales: 2100, transactions: 44 },
  { hour: "11am", sales: 3250, transactions: 68 },
  { hour: "12pm", sales: 4180, transactions: 87 },
  { hour: "1pm", sales: 4520, transactions: 94 },
  { hour: "2pm", sales: 3890, transactions: 81 },
  { hour: "3pm", sales: 3420, transactions: 71 },
  { hour: "4pm", sales: 5100, transactions: 106 },
  { hour: "5pm", sales: 6780, transactions: 141 },
  { hour: "6pm", sales: 5890, transactions: 123 },
  { hour: "7pm", sales: 4210, transactions: 88 }
];

const EXPIRING_PRODUCTS = PRODUCTS.filter(
  (p) => p.stock <= (p.reorderPoint || 10)
).slice(0, 5);

export function AdminReports() {
  const [timeRange, setTimeRange] = useState<"week" | "month" | "year">("week");
  const [selectedMetric, setSelectedMetric] = useState<
    "revenue" | "transactions"
  >("revenue");

  const totalMetrics = useMemo(() => {
    if (timeRange === "week") {
      const revenue = GROCERY_REVENUE_DATA.reduce((sum, d) => sum + d.sales, 0);
      const transactions = GROCERY_REVENUE_DATA.reduce(
        (sum, d) => sum + d.transactions,
        0
      );
      return { revenue, transactions, avgOrder: revenue / transactions };
    } else if (timeRange === "month") {
      const revenue = GROCERY_WEEKLY_DATA.reduce(
        (sum, d) => sum + d.revenue,
        0
      );
      const transactions = GROCERY_WEEKLY_DATA.reduce(
        (sum, d) => sum + d.transactions,
        0
      );
      return { revenue, transactions, avgOrder: revenue / transactions };
    }
    return { revenue: 135730, transactions: 2878, avgOrder: 47.18 };
  }, [timeRange]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Produce":
        return <Carrot size={14} />;
      case "Dairy":
        return <Milk size={14} />;
      case "Meat":
        return <Beef size={14} />;
      case "Bakery":
        return <Croissant size={14} />;
      case "Beverages":
        return <Wine size={14} />;
      default:
        return <Package size={14} />;
    }
  };

  const handleExport = () => {
    const csv = [
      ["Metric", "Value"],
      ["Total Revenue", `$${totalMetrics.revenue.toLocaleString()}`],
      ["Transactions", totalMetrics.transactions],
      ["Average Order", `$${totalMetrics.avgOrder.toFixed(2)}`],
      ["Top Product", TOP_PRODUCTS[0].name],
      ["Top Product Sales", TOP_PRODUCTS[0].sold]
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `grocery_report_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalMetrics.revenue.toLocaleString()}`,
      change: "+18.2%",
      up: true,
      icon: <DollarSign size={18} />,
      color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
    },
    {
      label: "Transactions",
      value: totalMetrics.transactions.toLocaleString(),
      change: "+12.4%",
      up: true,
      icon: <ShoppingCart size={18} />,
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600"
    },
    {
      label: "Avg Order Value",
      value: `$${totalMetrics.avgOrder.toFixed(2)}`,
      change: "+5.8%",
      up: true,
      icon: <TrendingUp size={18} />,
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600"
    },
    {
      label: "Unique Customers",
      value: "1,847",
      change: "+23%",
      up: true,
      icon: <Users size={18} />,
      color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600"
    }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Grocery Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time sales insights and performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 p-1 bg-muted/30 rounded-lg">
            {["week", "month", "year"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors capitalize ${
                  timeRange === range
                    ? "bg-background shadow-sm text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download size={14} className="mr-1" /> Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  {s.label}
                </p>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p
                  className={`text-xs font-medium mt-1.5 flex items-center gap-1 ${s.up ? "text-emerald-600" : "text-red-600"}`}
                >
                  {s.up ? (
                    <ArrowUpRight size={11} />
                  ) : (
                    <ArrowDownRight size={11} />
                  )}
                  {s.change}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl ${s.color}`}>{s.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground text-sm">
                Daily Sales Trend
              </h3>
              <p className="text-xs text-muted-foreground">
                Revenue & transaction volume
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedMetric("revenue")}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  selectedMetric === "revenue"
                    ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
                    : "text-muted-foreground"
                }`}
              >
                Revenue
              </button>
              <button
                onClick={() => setSelectedMetric("transactions")}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  selectedMetric === "transactions"
                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600"
                    : "text-muted-foreground"
                }`}
              >
                Transactions
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={GROCERY_REVENUE_DATA}
              barSize={selectedMetric === "revenue" ? 32 : 28}
            >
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
                tickFormatter={(v) =>
                  selectedMetric === "revenue" ? `$${v}` : v
                }
              />
              <Tooltip
                contentStyle={{ borderRadius: "10px", fontSize: 12 }}
                formatter={(v: number) => [
                  selectedMetric === "revenue" ? `$${v.toLocaleString()}` : v,
                  selectedMetric === "revenue" ? "Revenue" : "Transactions"
                ]}
              />
              <Bar
                dataKey={
                  selectedMetric === "revenue" ? "sales" : "transactions"
                }
                fill={selectedMetric === "revenue" ? "#059669" : "#3b82f6"}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-foreground text-sm mb-1">
            Weekly Performance vs Target
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Revenue targets & actual sales
          </p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={GROCERY_WEEKLY_DATA}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis
                dataKey="week"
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
                contentStyle={{ borderRadius: "10px", fontSize: 12 }}
                formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#revenueGrad)"
                dot={{ fill: "#059669", r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="#8b5cf6"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#targetGrad)"
                dot={{ fill: "#8b5cf6", r: 3 }}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-4 mt-3 pt-2 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-xs text-muted-foreground">
                Actual Revenue
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full border border-purple-500 border-dashed" />
              <span className="text-xs text-muted-foreground">Target</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Peak Hours & Category Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <Card className="p-5">
          <h3 className="font-semibold text-foreground text-sm mb-1">
            Peak Shopping Hours
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Busiest times for staffing optimization
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={HOURLY_SALES}>
              <defs>
                <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip contentStyle={{ borderRadius: "10px", fontSize: 12 }} />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#hourGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-border">
            <div className="text-center p-2 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
              <p className="text-xs text-muted-foreground">Peak Hour</p>
              <p className="text-lg font-bold text-foreground">
                5:00 PM - 6:00 PM
              </p>
              <p className="text-xs text-emerald-600">$6,780 in sales</p>
            </div>
            <div className="text-center p-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <p className="text-xs text-muted-foreground">Busiest Day</p>
              <p className="text-lg font-bold text-foreground">Saturday</p>
              <p className="text-xs text-emerald-600">$6,450 in sales</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-foreground text-sm mb-1">
            Category Performance
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Sales distribution by department
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {CATEGORY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-border">
            {CATEGORY_DATA.slice(0, 4).map((cat) => (
              <div
                key={cat.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: cat.color }}
                  />
                  <span className="text-muted-foreground">{cat.name}</span>
                </div>
                <span className="font-semibold text-foreground">
                  {cat.value}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Products & Inventory Health */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm">
              Top Selling Products
            </h3>
            <Badge variant="success">Last 30 days</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {[
                    "#",
                    "Product",
                    "Category",
                    "Units Sold",
                    "Revenue",
                    "Growth"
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
                {TOP_PRODUCTS.map((p, i) => (
                  <tr
                    key={p.name}
                    className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          i === 0
                            ? "bg-amber-100 text-amber-700"
                            : i === 1
                              ? "bg-slate-100 text-slate-600"
                              : i === 2
                                ? "bg-amber-100 text-amber-700"
                                : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {i + 1}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          SKU: {p.name.slice(0, 3).toUpperCase()}-{1000 + i}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        {getCategoryIcon(p.category)}
                        <Badge variant="default">{p.category}</Badge>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-semibold text-foreground">
                      {p.sold} units
                    </td>
                    <td className="px-5 py-3 font-semibold text-emerald-600 dark:text-emerald-400">
                      ${p.revenue.toFixed(2)}
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs text-emerald-600 flex items-center gap-1">
                        <ArrowUpRight size={11} /> {p.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-500" /> Inventory
              Alerts
            </h3>
          </div>
          <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
            {EXPIRING_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="p-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {product.category}
                    </p>
                  </div>
                  <Badge variant={product.stock <= 4 ? "danger" : "warning"}>
                    {product.stock} left
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Reorder at: {product.reorderPoint || 10}
                  </span>
                  <Button variant="ghost" size="sm" className="h-6 text-xs">
                    Restock Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border bg-muted/20">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Total low stock items:
              </span>
              <Badge variant="danger">
                {EXPIRING_PRODUCTS.length} need attention
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card className="p-5">
        <h3 className="font-semibold text-foreground text-sm mb-4 flex items-center gap-2">
          <TrendingUp size={14} /> Key Insights & Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
            <p className="text-xs font-semibold text-emerald-600 mb-1">
              Top Performer
            </p>
            <p className="text-sm font-medium text-foreground">
              Bakery section
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Up 22% this week - Consider expanding display space
            </p>
          </div>
          <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20">
            <p className="text-xs font-semibold text-amber-600 mb-1">
              Low Stock Alert
            </p>
            <p className="text-sm font-medium text-foreground">
              Dairy products running low
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Place urgent order for milk & eggs
            </p>
          </div>
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
            <p className="text-xs font-semibold text-blue-600 mb-1">
              Peak Hours
            </p>
            <p className="text-sm font-medium text-foreground">
              5-7 PM needs more staff
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Add 2 cashiers during rush hour
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
