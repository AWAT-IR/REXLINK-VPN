import React from "react";
import {
  Smartphone,
  RefreshCw,
  Moon,
  Sun,
  ShieldCheck,
  Search,
  Sliders,
  Activity,
  UserCheck,
  ChevronRight,
  Wifi,
  Cpu,
  Layers,
  Sparkles
} from "lucide-react";
import { MVPNLogo } from "../../components/MVPNLogo";

interface AdminHeaderProps {
  theme: "light" | "dark";
  onToggleTheme: (newTheme: "light" | "dark") => void;
  onSwitchToClient: () => void;
  onRefreshData: () => void;
  isLoading: boolean;
  onlineCount: number;
  totalNodes: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  theme,
  onToggleTheme,
  onSwitchToClient,
  onRefreshData,
  isLoading,
  onlineCount,
  totalNodes,
  searchQuery,
  onSearchChange
}) => {
  const isDark = theme === "dark";

  return (
    <header
      id="admin-global-header"
      className={`w-full px-4 lg:px-6 py-3 border-b flex items-center justify-between gap-3 sticky top-0 z-30 transition-colors ${
        isDark
          ? "bg-[#110D24]/95 border-purple-900/30 text-white backdrop-blur-md"
          : "bg-white/95 border-purple-100 text-slate-800 backdrop-blur-md shadow-xs"
      }`}
    >
      {/* Brand & System Status */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-0.5 shadow-md shadow-purple-500/20">
            <div className="w-full h-full rounded-[10px] bg-[#0E0B19] flex items-center justify-center">
              <MVPNLogo size={20} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm lg:text-base tracking-tight bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                REX LINK
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-500/15 text-purple-400 border border-purple-500/30">
                Enterprise v2.6
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden md:block">
              کنسول جامع مدیریت زیرساخت سرورها، ترافیک و کاربران
            </p>
          </div>
        </div>

        {/* Live Network Pill */}
        <div
          className={`hidden xl:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${
            onlineCount > 0
              ? isDark
                ? "bg-emerald-950/40 border-emerald-800/50 text-emerald-400"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
              : isDark
              ? "bg-rose-950/40 border-rose-800/50 text-rose-400"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>
            {onlineCount} از {totalNodes} نود سرور آنلاین
          </span>
          <span className="text-[10px] opacity-70">| بار میانگین ۰.۳۵</span>
        </div>
      </div>

      {/* Center Search Input */}
      <div className="flex-1 max-w-md mx-2 hidden md:block">
        <div
          className={`relative rounded-xl border flex items-center transition-all ${
            isDark
              ? "bg-[#181330] border-purple-900/40 focus-within:border-purple-500"
              : "bg-slate-50 border-slate-200 focus-within:border-purple-500 focus-within:bg-white"
          }`}
        >
          <Search className="w-4 h-4 text-slate-400 absolute start-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="جستجوی سریع سرور، کاربر، شماره تماس، کد پیگیری..."
            className="w-full py-1.5 ps-9 pe-3 text-xs bg-transparent border-none outline-none font-medium placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="pe-3 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              پاک
            </button>
          )}
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Refresh Data Button */}
        <button
          id="admin-refresh-data-btn"
          onClick={onRefreshData}
          disabled={isLoading}
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            isDark
              ? "bg-[#1C1736] border-purple-900/40 text-slate-300 hover:bg-purple-900/30 hover:text-white"
              : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200"
          } ${isLoading ? "opacity-50" : "active:scale-95"}`}
          title="بروزرسانی داده‌ها"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-purple-400" : ""}`} />
        </button>

        {/* Theme Toggle */}
        <button
          id="admin-toggle-theme-btn"
          onClick={() => onToggleTheme(isDark ? "light" : "dark")}
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            isDark
              ? "bg-[#1C1736] border-purple-900/40 text-amber-300 hover:bg-purple-900/30"
              : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
          } active:scale-95`}
          title={isDark ? "تغییر به تم روشن" : "تغییر به تم تاریک"}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Switch to Client App Button (HIGHLIGHTED) */}
        <button
          id="admin-switch-to-client-btn"
          onClick={onSwitchToClient}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-purple-600/25 active:scale-95 transition-all cursor-pointer group"
          title="بازگشت به نمای اپلیکیشن کلاینت VPN"
        >
          <Smartphone className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-bold">اپلیکیشن کلاینت</span>
          <span className="sm:hidden font-bold">کلاینت</span>
        </button>
      </div>
    </header>
  );
};
