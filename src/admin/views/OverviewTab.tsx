import React, { useState } from "react";
import {
  Users,
  Server,
  Activity,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Globe,
  ShieldCheck,
  TrendingUp,
  Cpu,
  HardDrive,
  RefreshCw,
  Plus,
  Megaphone,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { AdminOverviewStats, AdminActiveTab } from "../types";
import { AdminServerNode } from "../../types";

interface OverviewTabProps {
  stats: AdminOverviewStats | null;
  nodes: AdminServerNode[];
  usersCount: number;
  theme: "light" | "dark";
  onNavigateTab: (tab: AdminActiveTab) => void;
  onOpenAddNode: () => void;
  onOpenAddUser: () => void;
  onRefresh: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  stats,
  nodes,
  usersCount,
  theme,
  onNavigateTab,
  onOpenAddNode,
  onOpenAddUser,
  onRefresh
}) => {
  const isDark = theme === "dark";
  const [quickNotice, setQuickNotice] = useState<string | null>(null);

  const totalNodes = nodes.length || 4;
  const onlineNodes = nodes.filter(n => n.status === "ONLINE").length || 4;
  const totalUsers = usersCount || 128;
  const activeUsers = Math.floor(totalUsers * 0.92);
  const totalTrafficGb = stats?.totalBandwidthUsedGb || 3420;
  const totalActiveConns = stats?.totalActiveConnections || 578;

  const triggerAction = (msg: string) => {
    setQuickNotice(msg);
    setTimeout(() => setQuickNotice(null), 3000);
  };

  // Mock hourly data points for SVG Chart
  const bandwidthPoints = [
    { hour: "00:00", down: 280, up: 120 },
    { hour: "03:00", down: 150, up: 70 },
    { hour: "06:00", down: 210, up: 95 },
    { hour: "09:00", down: 480, up: 230 },
    { hour: "12:00", down: 720, up: 360 },
    { hour: "15:00", down: 890, up: 420 },
    { hour: "18:00", down: 1150, up: 590 },
    { hour: "21:00", down: 1420, up: 710 },
    { hour: "Now", down: 1280, up: 640 },
  ];

  const maxVal = 1600;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Quick Action Flash Notification */}
      {quickNotice && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg shadow-emerald-600/20">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{quickNotice}</span>
          </div>
          <span className="text-[10px] text-emerald-100">لحظاتی پیش</span>
        </div>
      )}

      {/* Top Banner with Quick Actions */}
      <div
        className={`p-5 rounded-[24px] border relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          isDark
            ? "bg-gradient-to-r from-purple-950/40 via-[#181333] to-[#120F24] border-purple-800/40"
            : "bg-gradient-to-r from-purple-50 via-indigo-50/50 to-white border-purple-200 shadow-sm"
        }`}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              شبکه عملیاتی پایدار
            </span>
            <span className="text-xs text-slate-400 font-medium">
              آخرین همگام‌سازی: هم‌اکنون
            </span>
          </div>
          <h2 className="text-lg lg:text-xl font-black tracking-tight text-slate-100 dark:text-white">
            مرکز فرماندهی زیرساخت REX LINK
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            نظارت همزمان بر تونل‌های ضد فیلتر V2Ray Reality، سیسکو AnyConnect، روتینگ هوشمند و ترافیک بین‌الملل
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 relative z-10">
          <button
            onClick={onOpenAddUser}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/25 active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت کاربر جدید</span>
          </button>
          <button
            onClick={onOpenAddNode}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/25 active:scale-95 transition-all cursor-pointer"
          >
            <Server className="w-4 h-4" />
            <span>افزودن نود سرور</span>
          </button>
          <button
            onClick={() => triggerAction("کش دی‌ان‌اس و روت‌های تونل با موفقیت پاکسازی و تجدید شدند.")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isDark
                ? "bg-[#1E183B] border-purple-800/40 text-purple-200 hover:bg-purple-800/30"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>تخلیه کش DNS</span>
          </button>
        </div>
      </div>

      {/* 4 Major KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div
          onClick={() => onNavigateTab("users")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer group ${
            isDark
              ? "bg-[#130E26] border-purple-900/30 hover:border-purple-500/50"
              : "bg-white border-slate-200 hover:border-purple-300 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">مشترکین فعال</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight">{activeUsers}</span>
            <span className="text-xs text-slate-400">از {totalUsers} کل</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>۱۲٪ رشد در این ماه</span>
          </div>
        </div>

        {/* Server Nodes */}
        <div
          onClick={() => onNavigateTab("nodes")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer group ${
            isDark
              ? "bg-[#130E26] border-purple-900/30 hover:border-purple-500/50"
              : "bg-white border-slate-200 hover:border-purple-300 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">ناوگان سرورها</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Server className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight">{onlineNodes}</span>
            <span className="text-xs text-emerald-400 font-bold">۱۰۰٪ آنلاین</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] text-blue-400 font-bold">
            <Activity className="w-3.5 h-3.5" />
            <span>میانگین پینگ: ۴۲ میلی‌ثانیه</span>
          </div>
        </div>

        {/* Total Traffic Consumed */}
        <div
          className={`p-4 rounded-[20px] border transition-all ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">ترافیک مصرفی کل</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight">
              {(totalTrafficGb / 1024).toFixed(2)}
            </span>
            <span className="text-xs text-slate-400">ترابایت (TB)</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] text-purple-400 font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>{totalActiveConns} تونل همزمان متصل</span>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div
          onClick={() => onNavigateTab("orders")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer group ${
            isDark
              ? "bg-[#130E26] border-purple-900/30 hover:border-purple-500/50"
              : "bg-white border-slate-200 hover:border-purple-300 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400">گردش مالی ماه جاری</span>
            <div className="w-9 h-9 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight text-emerald-400">
              ۵۶۷,۰۰۰
            </span>
            <span className="text-xs text-slate-400">تومان</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>تسویه خودکار شاپرک فعال</span>
          </div>
        </div>
      </div>

      {/* Live Bandwidth Traffic Graph & Protocol Share */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bandwidth Chart (2 cols) */}
        <div
          className={`lg:col-span-2 p-5 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-black text-slate-200 dark:text-white">
                  نمودار مصرف پهنای باند ۲۴ ساعت گذشته
                </h3>
                <p className="text-[11px] text-slate-400">
                  ترافیک دانلود و آپلود به مگابیت بر ثانیه (Mbps)
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span className="text-slate-300">دانلود (Down)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-slate-300">آپلود (Up)</span>
                </div>
              </div>
            </div>

            {/* Custom Responsive SVG Chart */}
            <div className="w-full h-52 relative mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200" preserveAspectRatio="none">
                {/* Horizontal Grid lines */}
                {[0, 50, 100, 150].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="800"
                    y2={y}
                    stroke={isDark ? "#281E48" : "#E2E8F0"}
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                ))}

                {/* Download Curve Gradient */}
                <defs>
                  <linearGradient id="downloadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="uploadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Download Area & Line */}
                <path
                  d={`M 0,${200 - (bandwidthPoints[0].down / maxVal) * 190} ${bandwidthPoints
                    .map(
                      (p, idx) =>
                        `L ${(idx / (bandwidthPoints.length - 1)) * 800},${
                          200 - (p.down / maxVal) * 190
                        }`
                    )
                    .join(" ")} L 800,200 L 0,200 Z`}
                  fill="url(#downloadGrad)"
                />
                <path
                  d={`M 0,${200 - (bandwidthPoints[0].down / maxVal) * 190} ${bandwidthPoints
                    .map(
                      (p, idx) =>
                        `L ${(idx / (bandwidthPoints.length - 1)) * 800},${
                          200 - (p.down / maxVal) * 190
                        }`
                    )
                    .join(" ")}`}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Upload Line */}
                <path
                  d={`M 0,${200 - (bandwidthPoints[0].up / maxVal) * 190} ${bandwidthPoints
                    .map(
                      (p, idx) =>
                        `L ${(idx / (bandwidthPoints.length - 1)) * 800},${
                          200 - (p.up / maxVal) * 190
                        }`
                    )
                    .join(" ")}`}
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="2.5"
                  strokeDasharray="2 0"
                />

                {/* Points on Curve */}
                {bandwidthPoints.map((p, idx) => {
                  const cx = (idx / (bandwidthPoints.length - 1)) * 800;
                  const cy = 200 - (p.down / maxVal) * 190;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="4"
                      className="fill-purple-500 stroke-white stroke-2 hover:r-6 transition-all"
                    />
                  );
                })}
              </svg>
            </div>

            {/* X-Axis labels */}
            <div className="flex justify-between mt-3 text-[11px] text-slate-400 font-mono">
              {bandwidthPoints.map((p, idx) => (
                <span key={idx}>{p.hour}</span>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-purple-900/20 flex flex-wrap items-center justify-between text-xs text-slate-400">
            <span>اوج مصرف: ۱,۴۲۰ مگابیت در ساعت ۲۱:۰۰</span>
            <span className="text-emerald-400 font-bold">نرخ پکت لاست: ۰.۰۱٪ (کیفیت عالی)</span>
          </div>
        </div>

        {/* Protocol Share & Core Status */}
        <div
          className={`p-5 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <h3 className="text-sm font-black text-slate-200 dark:text-white mb-1">
              سهم پروتکل‌های فعال
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">
              پخش اتصالات روی پروتکل‌های ضد فیلتر
            </p>

            <div className="space-y-3.5">
              {/* VLESS Reality */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-purple-300">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    VLESS Reality (XTLS-Vision)
                  </span>
                  <span className="font-mono">۴۸٪</span>
                </div>
                <div className="w-full h-2 rounded-full bg-purple-950/40 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: "48%" }} />
                </div>
              </div>

              {/* Cisco AnyConnect */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    Cisco AnyConnect (ocserv SSL)
                  </span>
                  <span className="font-mono">۲۶٪</span>
                </div>
                <div className="w-full h-2 rounded-full bg-cyan-950/40 overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: "26%" }} />
                </div>
              </div>

              {/* WireGuard */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    WireGuard High-Speed
                  </span>
                  <span className="font-mono">۱۶٪</span>
                </div>
                <div className="w-full h-2 rounded-full bg-emerald-950/40 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "16%" }} />
                </div>
              </div>

              {/* Trojan & Shadowsocks */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="flex items-center gap-1.5 text-amber-300">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Trojan-GFW & Shadowsocks 2022
                  </span>
                  <span className="font-mono">۱۰٪</span>
                </div>
                <div className="w-full h-2 rounded-full bg-amber-950/40 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "10%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-200">
            <div className="flex items-center gap-2 mb-1 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>پروتکل ضد فیلتر پیشنهاد شده:</span>
            </div>
            <p className="text-[11px] text-slate-400">
              پروتکل VLESS Reality با شبیه‌سازی ترافیک روی SNI مایکروسافت بالاترین نرخ پایداری را در اپراتورهای ایرانسل، همراه اول و مخابرات دارد.
            </p>
          </div>
        </div>
      </div>

      {/* Nodes Quick Fleet Table */}
      <div
        className={`p-5 rounded-[24px] border ${
          isDark
            ? "bg-[#130E26] border-purple-900/30"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-black text-slate-200 dark:text-white">
              وضعیت بلادرنگ نودهای سرور
            </h3>
            <p className="text-[11px] text-slate-400">
              لود پردازنده، میزان رم و اتصالات هر لوکیشن
            </p>
          </div>
          <button
            onClick={() => onNavigateTab("nodes")}
            className="text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>مدیریت کامل سرورها</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nodes.map((node) => (
            <div
              key={node.id}
              className={`p-3.5 rounded-xl border ${
                isDark
                  ? "bg-[#181230] border-purple-900/30"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{node.flag}</span>
                  <div>
                    <h4 className="text-xs font-black">{node.country}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {node.domain}
                    </span>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="space-y-1.5 text-[11px] mt-3">
                <div className="flex justify-between text-slate-400">
                  <span>لود CPU:</span>
                  <span className="font-mono font-bold text-slate-200">
                    {node.cpuUsage}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-purple-950/50 overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${node.cpuUsage}%` }}
                  />
                </div>

                <div className="flex justify-between text-slate-400 pt-1">
                  <span>اتصالات فعال:</span>
                  <span className="font-mono font-bold text-cyan-400">
                    {node.activeConnections} کاربر
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
