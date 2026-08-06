import { useState } from "react";
import { Zap, Shield, UserCheck, Store, ArrowRight } from "lucide-react";
import type { Role } from "../../types";

interface LoginPageProps {
  onLogin: (role: Role) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [userRole, setUserRole] = useState<Role>("cashier");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // Auto-fill credentials based on selected role
  const handleRoleChange = (role: Role) => {
    setUserRole(role);
    setEmail(role === "admin" ? "admin@dotpos.com" : "cashier@dotpos.com");
    setPassword("password");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[1100px] bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid lg:grid-cols-2">
          {/* Left Column - Welcome Section */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-12">
                <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Store size={20} className="text-white" />
                </div>
                <span className="text-white font-semibold text-xl tracking-tight">
                  DotPOS
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Welcome to
                  <br />
                  DotPOS System
                </h1>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Your complete point-of-sale solution for seamless retail
                  management. Log in to start your session.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-12 space-y-3">
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                <span>Real-time inventory tracking</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                <span>Fast checkout processing</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                <span>Comprehensive sales reports</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-700">
              <p className="text-slate-500 text-xs">
                © 2026 UncleTonySoftwares.inc
              </p>
            </div>
          </div>

          {/* Right Column - Login Form */}
          <div className="bg-white p-8 lg:p-12">
            <div className="max-w-sm mx-auto">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Sign In
              </h2>
              <p className="text-slate-500 text-sm mb-8">
                Select your role and enter your credentials
              </p>

              {/* Role Selection Toggle - Classic Toggle Button */}
              <div className="mb-8">
                <label className="text-sm font-medium text-slate-700 block mb-3">
                  Login as
                </label>
                <div className="relative">
                  <div className="bg-slate-100 rounded-lg p-1 flex gap-1">
                    <button
                      type="button"
                      onClick={() => handleRoleChange("cashier")}
                      className={`
                        flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md
                        text-sm font-medium transition-all duration-200
                        ${
                          userRole === "cashier"
                            ? "bg-white text-slate-800 shadow-sm"
                            : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
                        }
                      `}
                    >
                      <UserCheck size={16} />
                      Cashier
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleChange("admin")}
                      className={`
                        flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md
                        text-sm font-medium transition-all duration-200
                        ${
                          userRole === "admin"
                            ? "bg-white text-slate-800 shadow-sm"
                            : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
                        }
                      `}
                    >
                      <Shield size={16} />
                      Admin
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-slate-600">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 mt-6"
                >
                  Sign In
                  <ArrowRight size={18} />
                </button>

                {/* Role Indicator */}
                <div className="mt-6 pt-4 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full">
                    <div
                      className={`w-2 h-2 rounded-full ${userRole === "admin" ? "bg-purple-500" : "bg-emerald-500"}`}
                    ></div>
                    <span className="text-xs text-slate-600">
                      Logging in as{" "}
                      <span className="font-semibold text-slate-700 capitalize">
                        {userRole}
                      </span>
                    </span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
