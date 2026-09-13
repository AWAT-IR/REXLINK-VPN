import React from "react";
import {
  LayoutDashboard,
  Server,
  Users,
  CreditCard,
  Receipt,
  Shield,
  Zap,
  Megaphone,
  HardDriveDownload,
  Terminal,
  ChevronLeft,
  ChevronRight,
  Globe,
  Radio,
  Sliders,
  Cpu
} from "lucide-react";
import { AdminActiveTab } from "../types";

interface AdminSidebarProps {
  activeTab: AdminActiveTab;
  onSelectTab: (tab: AdminActiveTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  theme: "light" | "dark";
  stats?: {
    nodesCount: number;
    usersCount: number;
    pendingOrdersCount: number;
  };
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  theme,
  stats
}) => {
  const isDark = theme === "dark";

  const navigationItems = [
    {
      id: "overview" as AdminActiveTab,
      label: "داشبورد و آمار لحظه‌ای",
      shortLabel: "داشبورد",
      icon: LayoutDashboard,
      badge: null,
      color: "from-purple-500 to-indigo-600"
    },
    {
      id: "nodes" as AdminActiveTab,
      label: "ناوگان سرورها و نودها",
      shortLabel: "سرورها",
      icon: Server,
      badge: stats ? `${stats.nodesCount}` : undefined,
      color: "from-blue-500 to-cyan-600"
    },
    {
      id: "users" as AdminActiveTab,
      label: "کاربران و اشتراک‌ها",
      shortLabel: "کاربران",
      icon: Users,
      badge: stats ? `${stats.usersCount}` : undefined,
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: "plans" as AdminActiveTab,
      label: "پلن‌ها و تعرفه‌ها",
      shortLabel: "تعرفه‌ها",
      icon: CreditCard,
      badge: null,
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "orders" as AdminActiveTab,
      label: "سفارشات و امور مالی",
      shortLabel: "سفارشات",
      icon: Receipt,
      badge: stats?.pendingOrdersCount ? `${stats.pendingOrdersCount} جدید` : null,
      badgeColor: "bg-rose-500 text-white",
      color: "from-pink-500 to-rose-600"
    },
    {
      id: "routing" as AdminActiveTab,
      label: "فایروال و روتینگ هوشمند",
      shortLabel: "روتینگ",
      icon: Shield,
      badge: "Anti-Filter",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
      color: "from-indigo-500 to-purple-600"
    },
    {
      id: "protocols" as AdminActiveTab,
      label: "هسته پروتکل‌ها (V2Ray/Cisco)",
      shortLabel: "پروتکل‌ها",
      icon: Zap,
      badge: "Core",
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: "broadcast" as AdminActiveTab,
      label: "اطلاعیه و اعلان همگانی",
      shortLabel: "پیام‌ها",
      icon: Megaphone,
      badge: null,
      color: "from-violet-500 to-purple-600"
    },
    {
      id: "backup" as AdminActiveTab,
      label: "بک‌آپ و بازیابی داده‌ها",
      shortLabel: "پشتیبان",
      icon: HardDriveDownload,
      badge: null,
      color: "from-teal-500 to-emerald-600"
    },
    {
      id: "logs" as AdminActiveTab,
      label: "لاگ‌های تله‌متری زنده",
      shortLabel: "لاگ‌ها",
      icon: Terminal,
      badge: "Live",
      badgeColor: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
      color: "from-slate-500 to-slate-700"
    }
  ];

  return (
    <aside
      id="admin-sidebar"
      className={`h-[calc(100vh-61px)] sticky top-[61px] border-e flex flex-col justify-between transition-all duration-300 z-20 select-none ${
        collapsed ? "w-18" : "w-64 lg:w-72"
      } ${
        isDark
          ? "bg-[#0E0A1E] border-purple-900/30 text-slate-300"
          : "bg-white border-slate-200 text-slate-700 shadow-xs"
      }`}
    >
      {/* Top Menu Items */}
      <div className="p-3 flex-1 overflow-y-auto overflow-x-hidden space-y-1">
        <div className="flex items-center justify-between px-2 py-1.5 mb-2">
          {!collapsed && (
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              منوی عملیاتی سیستم
            </span>
          )}
          <button
            onClick={onToggleCollapse}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              isDark
                ? "bg-[#181330] border-purple-900/40 text-slate-400 hover:text-white"
                : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
            title={collapsed ? "گسترش منو" : "جمع کردن منو"}
          >
            {collapsed ? (
              <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            )}
          </button>
        </div>

        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              id={`admin-nav-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer group relative ${
                isActive
                  ? isDark
                    ? "bg-gradient-to-r from-purple-600/30 via-indigo-600/20 to-transparent border border-purple-500/40 text-white shadow-sm"
                    : "bg-purple-50 border border-purple-200 text-purple-900 shadow-xs"
                  : isDark
                  ? "hover:bg-[#181330] text-slate-400 hover:text-slate-200 border border-transparent"
                  : "hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent"
              } ${collapsed ? "justify-center px-2" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                  isActive
                    ? `bg-gradient-to-br ${item.color} text-white shadow-md shadow-purple-500/20`
                    : isDark
                    ? "bg-[#1C1635] text-slate-400 group-hover:text-purple-300"
                    : "bg-slate-100 text-slate-500 group-hover:text-purple-600"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              {!collapsed && (
                <div className="flex-1 flex items-center justify-between overflow-hidden text-start">
                  <span className="truncate font-bold tracking-tight">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`ms-2 px-1.5 py-0.5 rounded-md text-[10px] font-black shrink-0 ${
                        item.badgeColor ||
                        (isDark
                          ? "bg-purple-950 border border-purple-800/40 text-purple-300"
                          : "bg-purple-100 text-purple-700")
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Daemon Status Card */}
      {!collapsed ? (
        <div className="p-3 border-t border-purple-900/20">
          <div
            className={`p-3 rounded-xl border ${
              isDark
                ? "bg-[#16112C] border-purple-900/30"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-[11px] font-bold text-slate-300">
                  وضعیت هسته سرور
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-1 text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>هسته پروکسی:</span>
                <span className="font-mono text-purple-300 font-semibold">
                  Xray v1.8.24
                </span>
              </div>
              <div className="flex justify-between">
                <span>سیسکو:</span>
                <span className="font-mono text-cyan-300 font-semibold">
                  ocserv 1.2.4
                </span>
              </div>
              <div className="flex justify-between">
                <span>رم مصرفی:</span>
                <span className="font-mono text-emerald-400 font-semibold">
                  ۴۲٪ (۳.۲GB / ۸GB)
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-2 border-t border-purple-900/20 flex justify-center">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" title="Core Online" />
        </div>
      )}
    </aside>
  );
};
