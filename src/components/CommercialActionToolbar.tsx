import React from "react";
import { Gauge, ShieldCheck, Share2, Zap, ArrowRightLeft, Sparkles, Clock, HardDrive } from "lucide-react";
import { UserProfile, VpnProtocol, VpnServer } from "../types";
import { Translations } from "../i18n";

interface CommercialActionToolbarProps {
  currentUser: UserProfile;
  activeProtocol: VpnProtocol;
  onChangeProtocol: (proto: VpnProtocol) => void;
  onOpenSpeedTest: () => void;
  onOpenDiagnostics: () => void;
  onOpenExporter: () => void;
  onOpenShop: () => void;
  theme?: "light" | "dark";
  t: Translations;
  isConnected: boolean;
  selectedServer: VpnServer | null;
}

export const CommercialActionToolbar: React.FC<CommercialActionToolbarProps> = ({
  currentUser,
  activeProtocol,
  onChangeProtocol,
  onOpenSpeedTest,
  onOpenDiagnostics,
  onOpenExporter,
  onOpenShop,
  theme = "light",
  t,
  isConnected,
  selectedServer
}) => {
  const isDark = theme === "dark";

  const protocols: { id: VpnProtocol; label: string; tag: string }[] = [
    { id: "VLESS", label: "VLESS Reality", tag: "ضد فیلتر قوی" },
    { id: "CiscoAnyConnect", label: "AnyConnect", tag: "پایدار سازمانی" },
    { id: "WireGuard", label: "WireGuard Pro", tag: "پینگ بسیار پایین" },
    { id: "OpenVPN", label: "OpenVPN Turbo", tag: "استاندارد جهانی" }
  ];

  const daysRemaining = currentUser.daysRemaining || (currentUser.hasActiveSubscription ? 30 : 0);
  const totalGb = currentUser.totalTrafficGb || (currentUser.hasActiveSubscription ? 60 : 0);
  const usedMb = currentUser.usedTrafficMb || 0;
  const usedGb = (usedMb / 1024).toFixed(1);
  const remainingGb = Math.max(0, totalGb - parseFloat(usedGb)).toFixed(1);
  const usagePercent = totalGb > 0 ? Math.min(100, Math.round((parseFloat(usedGb) / totalGb) * 100)) : 0;

  return (
    <div className="w-full px-5 mt-1 mb-2 space-y-2.5 select-none">
      {/* 1. Commercial Subscription Badge Bar */}
      <div
        className={`w-full p-3 rounded-2xl border transition-all flex items-center justify-between shadow-sm ${
          isDark
            ? "bg-[#18132F]/90 border-purple-900/50 text-white"
            : "bg-white border-purple-100 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black">
                {currentUser.hasActiveSubscription ? currentUser.planName || "اشتراک VIP الماس" : "اشتراک ویژه فعال"}
              </span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                فعال
              </span>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-0.5">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-purple-400" />
                {daysRemaining > 0 ? `${daysRemaining} روز مانده` : "نامحدود"}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <HardDrive className="w-3 h-3 text-cyan-400" />
                {totalGb > 0 ? `${remainingGb} گیگ از ${totalGb}GB` : "۶۰ گیگابایت"}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onOpenShop}
          className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-bold text-[10px] transition cursor-pointer flex items-center gap-1"
        >
          <Zap className="w-3 h-3 text-amber-400" />
          <span>تمدید / ارتقا</span>
        </button>
      </div>

      {/* 2. Interactive Tool Buttons (Speed Test, Diagnostics, Exporter) */}
      <div className="grid grid-cols-3 gap-2">
        {/* Speed Test Button */}
        <button
          onClick={onOpenSpeedTest}
          className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 shadow-sm ${
            isDark
              ? "bg-[#18132F]/80 border-purple-900/40 text-purple-200 hover:border-purple-600 hover:text-white"
              : "bg-white border-purple-100 text-slate-700 hover:border-purple-300"
          }`}
        >
          <Gauge className="w-4 h-4 text-cyan-400" />
          <span>تست سرعت</span>
        </button>

        {/* Diagnostics Button */}
        <button
          onClick={onOpenDiagnostics}
          className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 shadow-sm ${
            isDark
              ? "bg-[#18132F]/80 border-purple-900/40 text-purple-200 hover:border-purple-600 hover:text-white"
              : "bg-white border-purple-100 text-slate-700 hover:border-purple-300"
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>ضد فیلتر و امنیت</span>
        </button>

        {/* Config & Sub Exporter */}
        <button
          onClick={onOpenExporter}
          className={`p-2 rounded-xl border flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 shadow-sm ${
            isDark
              ? "bg-[#18132F]/80 border-purple-900/40 text-purple-200 hover:border-purple-600 hover:text-white"
              : "bg-white border-purple-100 text-slate-700 hover:border-purple-300"
          }`}
        >
          <Share2 className="w-4 h-4 text-purple-400" />
          <span>لینک Sub & بارکد</span>
        </button>
      </div>

      {/* 3. Protocol Switcher Strip */}
      <div
        className={`p-1.5 rounded-2xl border flex items-center justify-between gap-1 overflow-x-auto no-scrollbar shadow-inner ${
          isDark ? "bg-[#120D24] border-purple-900/40" : "bg-purple-50/70 border-purple-100"
        }`}
      >
        {protocols.map((proto) => {
          const isActive = activeProtocol === proto.id;
          return (
            <button
              key={proto.id}
              onClick={() => onChangeProtocol(proto.id)}
              className={`flex-1 py-1 px-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                isActive
                  ? "bg-purple-600 text-white shadow-md shadow-purple-900/50"
                  : isDark
                  ? "text-slate-400 hover:text-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title={proto.tag}
            >
              <span>{proto.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
