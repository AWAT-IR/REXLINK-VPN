import React from "react";
import { Shield, Globe, CreditCard, Activity, Cpu, Code } from "lucide-react";

export type NavTab = "dashboard" | "servers" | "store" | "stats" | "architect" | "code";

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  serverCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  serverCount
}) => {
  const navItems = [
    { id: "dashboard" as NavTab, label: "Dashboard", icon: Shield },
    { id: "servers" as NavTab, label: `Servers (${serverCount})`, icon: Globe },
    { id: "store" as NavTab, label: "VIP Store", icon: CreditCard },
    { id: "stats" as NavTab, label: "Telemetry", icon: Activity },
    { id: "architect" as NavTab, label: "AI Architect", icon: Cpu },
    { id: "code" as NavTab, label: "Kotlin Code", icon: Code }
  ];

  return (
    <nav className="h-18 lg:h-20 bg-[#1E293B] border-t border-slate-700/60 flex items-center justify-around px-4 sm:px-12 lg:px-24 select-none shrink-0 z-20">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            id={`nav-tab-${item.id}`}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 cursor-pointer ${
              isActive
                ? "text-cyan-400 bg-cyan-500/10 font-bold scale-105 shadow-sm shadow-cyan-500/10 border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            }`}
          >
            <Icon className={`w-5 h-5 mb-1 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
            <span className="text-[11px] tracking-tight whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
