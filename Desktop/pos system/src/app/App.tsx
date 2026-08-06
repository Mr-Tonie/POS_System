import { useState } from "react";
import { LoginPage } from "../features/auth/LoginPage";
import { AdminShell } from "./layouts/AdminShell";
import { CashierShell } from "./layouts/CashierShell";
import { ThemeProvider } from "../contexts/ThemeContext";
import type { AppState, Role } from "../types";

export default function App() {
  const [state, setState] = useState<AppState>({ screen: "login" });

  if (state.screen === "login") {
    return (
      <LoginPage
        onLogin={(role: Role) =>
          setState(
            role === "admin"
              ? { screen: "admin", page: "dashboard" }
              : { screen: "cashier", page: "home" }
          )
        }
      />
    );
  }
  if (state.screen === "admin") {
    return (
      <ThemeProvider>
        <AdminShell onLogout={() => setState({ screen: "login" })} />
      </ThemeProvider>
    );
  }
  return (
    <ThemeProvider>
      <CashierShell onLogout={() => setState({ screen: "login" })} />
    </ThemeProvider>
  );
}
