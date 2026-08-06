import { useState } from "react";
import { CashierHome } from "../../features/cashier/CashierHome";
import { POSScreen } from "../../features/sales/POSScreen";
import type { CashierPage } from "../../types";

interface CashierShellProps {
  onLogout: () => void;
}

export function CashierShell({ onLogout }: CashierShellProps) {
  const [page, setPage] = useState<CashierPage>("home");

  if (page === "pos") return <POSScreen onBack={() => setPage("home")} />;
  return <CashierHome onStartSale={() => setPage("pos")} onLogout={onLogout} />;
}
