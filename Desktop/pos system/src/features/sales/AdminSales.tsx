import { useState } from "react";
import { Search, Calendar, X, Download, Eye, Printer } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { SALES } from "../../constants/data";
import type { Sale } from "../../types";

export function AdminSales() {
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selected, setSelected] = useState<Sale | null>(null);

  const filtered = SALES.filter(s => {
    const ms = s.receipt.toLowerCase().includes(search.toLowerCase()) || s.cashier.toLowerCase().includes(search.toLowerCase());
    const md = !dateFilter || s.date === dateFilter;
    return ms && md;
  });
  const totalRev = filtered.reduce((a, s) => a + s.total, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Sales History</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} transactions · ${totalRev.toFixed(2)} total</p>
        </div>
        <Button variant="outline"><Download size={15} /> Export CSV</Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `$${SALES.reduce((a, s) => a + s.total, 0).toFixed(2)}` },
          { label: "Transactions",  value: SALES.length.toString() },
          { label: "Avg. Order",    value: `$${(SALES.reduce((a, s) => a + s.total, 0) / SALES.length).toFixed(2)}` },
          { label: "Cashiers",      value: "2" },
        ].map(s => (
          <Card key={s.label} className="p-4">
            <p className="text-xs text-muted-foreground font-medium mb-1">{s.label}</p>
            <p className="text-xl font-bold text-foreground">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <div className="flex items-center gap-3 p-4 border-b border-border flex-wrap">
            <div className="relative flex-1 min-w-[180px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Receipt # or cashier…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="relative">
              <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
                className="pl-9 pr-4 py-2 border border-border bg-input-background rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            {dateFilter && <Button variant="ghost" size="sm" onClick={() => setDateFilter("")}><X size={12} /> Clear</Button>}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Receipt #", "Date", "Cashier", "Items", "Total", "Method", ""].map(h => (
                    <th key={h} className="text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors cursor-pointer" onClick={() => setSelected(s)}>
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{s.receipt.slice(-10)}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{s.date} {s.time}</td>
                    <td className="px-5 py-3 font-medium text-foreground">{s.cashier}</td>
                    <td className="px-5 py-3 text-muted-foreground">{s.items}</td>
                    <td className="px-5 py-3 font-semibold text-foreground">${s.total.toFixed(2)}</td>
                    <td className="px-5 py-3"><Badge variant={s.method === "Cash" ? "success" : s.method === "Card" ? "info" : "warning"}>{s.method}</Badge></td>
                    <td className="px-5 py-3">
                      <button className="text-primary text-xs font-medium hover:underline flex items-center gap-1"><Eye size={11} /> View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          {selected ? (
            <>
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground text-sm">Transaction Detail</h3>
                <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground"><X size={14} /></button>
              </div>
              <div className="p-5 space-y-3 text-sm">
                {[
                  ["Receipt", selected.receipt],
                  ["Date", selected.date],
                  ["Time", selected.time],
                  ["Cashier", selected.cashier],
                  ["Payment", selected.method],
                  ["Items", `${selected.items} products`],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between">
                    <span className="text-muted-foreground">{l}</span>
                    <span className="font-medium text-foreground text-xs font-mono">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold text-primary">${selected.total.toFixed(2)}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full justify-center"><Printer size={13} /> Reprint</Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-16 text-muted-foreground">
              <Eye size={28} className="opacity-20 mb-2" />
              <p className="text-sm">Select a transaction</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
