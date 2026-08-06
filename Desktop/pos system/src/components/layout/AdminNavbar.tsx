import { useState } from "react";
import {
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Moon,
  Sun
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

interface AdminNavbarProps {
  title: string;
  onLogout?: () => void;
}

export function AdminNavbar({ title, onLogout }: AdminNavbarProps) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const now = new Date();

  const handleSignOut = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-6 gap-4 shrink-0">
      {/* Title */}
      <h1 className="text-sm font-semibold text-foreground flex-1">{title}</h1>

      {/* Date Display */}
      <span className="text-xs text-muted-foreground font-mono hidden sm:block">
        {now.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric"
        })}
      </span>

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
        aria-label="Toggle theme"
      >
        {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
      </button>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
        <Bell size={17} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
      </button>

      {/* User Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
            AD
          </div>
          <span className="text-sm font-medium text-foreground hidden sm:block">
            Admin
          </span>
          <ChevronDown
            size={13}
            className={`text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <>
            {/* Backdrop for clicking outside */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />

            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-xl shadow-xl z-50 py-2 text-sm animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-border mb-1">
                <p className="text-xs text-muted-foreground">Signed in as</p>
                <p className="text-sm font-semibold text-foreground">
                  admin@dotpos.com
                </p>
              </div>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted text-foreground transition-colors">
                <User size={14} />
                <span>Profile</span>
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted text-foreground transition-colors">
                <Settings size={14} />
                <span>Account Settings</span>
              </button>

              <div className="border-t border-border my-1" />

              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 transition-colors"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
