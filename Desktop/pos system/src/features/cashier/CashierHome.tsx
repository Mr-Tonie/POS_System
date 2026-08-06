import { useState, useEffect } from "react";
import { Zap, LogOut, ShoppingCart, Receipt } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { SALES } from "../../constants/data";

interface CashierHomeProps {
  onStartSale: () => void;
  onLogout: () => void;
}

const TODAY = "2026-06-15";

export function CashierHome({ onStartSale, onLogout }: CashierHomeProps) {
  const now = new Date();
  const [time, setTime] = useState(
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })
  );

  useEffect(() => {
    const t = setInterval(
      () =>
        setTime(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          })
        ),
      1000
    );
    return () => clearInterval(t);
  }, []);

  const todaySales = SALES.filter((s) => s.date === TODAY);
  const mySales = todaySales.filter((s) => s.cashier === "Sarah M.");
  const myRevenue = mySales.reduce((a, s) => a + s.total, 0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-sidebar px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <Zap size={17} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-base leading-tight">
              DotPOS
            </p>
            <p className="text-slate-400 text-xs">Cashier Portal</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-white font-mono text-2xl font-bold tracking-wider">
            {time}
          </p>
          <p className="text-slate-400 text-xs mt-0.5">
            {now.toLocaleDateString([], {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-white font-semibold text-sm">Sarah Mlambo</p>
            <p className="text-slate-400 text-xs">
              Cashier · Shift started 08:00
            </p>
          </div>
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
            SM
          </div>
          <button
            onClick={onLogout}
            className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <div className="flex-1 p-8 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">
            Good morning, Sarah
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Here's your shift summary so far.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-5 text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              My Sales Today
            </p>
            <p className="text-4xl font-bold text-primary">{mySales.length}</p>
            <p className="text-xs text-muted-foreground mt-1">transactions</p>
          </Card>
          <Card className="p-5 text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              My Revenue
            </p>
            <p className="text-4xl font-bold text-foreground">
              ${myRevenue.toFixed(0)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">total today</p>
          </Card>
          <Card className="p-5 text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Last Sale
            </p>
            <p className="text-4xl font-bold text-foreground">11:30</p>
            <p className="text-xs text-muted-foreground mt-1">AM · $88.97</p>
          </Card>
        </div>

        <button
          onClick={onStartSale}
          className="w-full bg-primary hover:bg-emerald-700 text-white rounded-2xl p-8 flex items-center justify-between transition-all shadow-lg hover:shadow-xl group mb-6"
        >
          <div className="text-left">
            <p className="text-2xl font-bold mb-1">Start New Sale</p>
            <p className="text-emerald-100 text-sm">
              Open the POS screen to begin a transaction
            </p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-all">
            <ShoppingCart size={30} />
          </div>
        </button>

        <Card>
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm">
              My Recent Transactions
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Today only</p>
          </div>
          {todaySales.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground text-sm">
              No transactions yet today
            </div>
          ) : (
            <div className="divide-y divide-border">
              {todaySales.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                      <Receipt size={14} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground font-mono">
                        {s.receipt.slice(-7)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {s.items} items · {s.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">
                      ${s.total.toFixed(2)}
                    </p>
                    <Badge
                      variant={
                        s.method === "Cash"
                          ? "success"
                          : s.method === "Card"
                            ? "info"
                            : "warning"
                      }
                    >
                      {s.method}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
