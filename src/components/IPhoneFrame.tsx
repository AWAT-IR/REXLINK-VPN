import React from "react";
import {
  Wifi,
  BatteryMedium,
  Signal,
  X,
  ShieldCheck,
  Power,
  Globe,
  Lock,
  ArrowUpRight,
  ArrowDownLeft,
  Share2,
  CheckCircle2,
  Apple
} from "lucide-react";
import { VpnServer } from "../types";

interface IPhoneFrameProps {
  isOpen: boolean;
  onClose: () => void;
  server: VpnServer;
  status: "IDLE" | "CONNECTING" | "CONNECTED";
  onToggleConnect: () => void;
  theme?: "light" | "dark";
  onOpenIOSCenter?: () => void;
}

export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({
  isOpen,
  onClose,
  server,
  status,
  onToggleConnect,
  theme = "light",
  onOpenIOSCenter
}) => {
  if (!isOpen) return null;

  const isConnected = status === "CONNECTED";
  const isConnecting = status === "CONNECTING";
  const isDark = theme === "dark";
  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/85 backdrop-blur-xl overflow-y-auto animate-fade-in">
      {/* Top Controls: Exit & Info */}
      <div className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/95 text-white border border-slate-700 shadow-2xl backdrop-blur-md text-xs select-none">
        <span className="font-bold flex items-center gap-2">
          <Apple className="w-4 h-4 text-white" />
          <span>شبیه‌ساز نمای زنده iPhone 16 Pro (iOS 18)</span>
        </span>
        <div className="w-[1px] h-3.5 bg-slate-700" />
        <button
          onClick={onClose}
          className="flex items-center gap-1 text-slate-400 hover:text-white transition font-medium cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>بستن شبیه‌ساز</span>
        </button>
      </div>

      {/* iPhone 16 Pro Titanium Chassis */}
      <div className="relative w-full max-w-[380px] h-[800px] max-h-[90vh] rounded-[52px] p-3.5 bg-[#1F1F22] shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.15)] ring-1 ring-white/15 flex flex-col my-auto transition-all select-none">
        {/* Inner Bezel Screen */}
        <div
          className={`relative w-full h-full rounded-[42px] overflow-hidden flex flex-col justify-between shadow-inner border border-white/5 transition-colors ${
            isDark ? "bg-[#0E0B19] text-[#F3F0FF]" : "bg-[#ECEBF5] text-[#1E1B4B]"
          }`}
        >
          {/* iOS Dynamic Island & Status Bar */}
          <div className="pt-3 pb-2 px-7 flex items-center justify-between pointer-events-none select-none z-20">
            {/* Clock */}
            <span className={`text-xs font-semibold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              {timeString}
            </span>

            {/* Dynamic Island Capsule */}
            <div className="w-[116px] h-[28px] rounded-full bg-black border border-white/10 shadow-md flex items-center justify-between px-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#111] border border-[#222]" />
              <div className="flex items-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isConnected ? "bg-emerald-400" : isConnecting ? "bg-amber-400 animate-ping" : "bg-purple-500"
                  }`}
                />
                <span className="text-[9px] font-bold text-white tracking-widest">
                  {isConnected ? "VPN ON" : "REXLINK"}
                </span>
              </div>
            </div>

            {/* System Status Icons */}
            <div className={`flex items-center gap-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <BatteryMedium className="w-4 h-4" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="px-5 py-3 flex-1 flex flex-col justify-between items-center text-center">
            {/* iPhone Top Header Mock */}
            <div className="w-full flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-600/20 text-purple-600 dark:text-purple-400 flex items-center justify-center font-black text-xs">
                  REX
                </div>
                <div className="text-right">
                  <span className="text-xs font-black block">RexLink iOS</span>
                  <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" /> وب‌اپ بهینه‌شده
                  </span>
                </div>
              </div>

              {onOpenIOSCenter && (
                <button
                  onClick={onOpenIOSCenter}
                  className="px-2.5 py-1 rounded-xl bg-purple-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm"
                >
                  <Apple className="w-3 h-3" />
                  <span>تنظیمات</span>
                </button>
              )}
            </div>

            {/* Server Card in iPhone View */}
            <div
              className={`w-full p-3.5 rounded-2xl border transition-all ${
                isDark ? "bg-[#1A162B] border-purple-900/40" : "bg-white border-purple-100 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{server.flag}</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">{server.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {server.type.toUpperCase()} &bull; {server.ping}ms
                    </span>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-bold">
                  سرعت فوق‌العاده
                </span>
              </div>
            </div>

            {/* Neumorphic iPhone Power Button */}
            <div className="my-auto flex flex-col items-center">
              <div className="relative">
                {/* Outer Glow */}
                <div
                  className={`absolute -inset-4 rounded-full blur-xl transition-opacity duration-500 ${
                    isConnected
                      ? "bg-emerald-500/30 opacity-100"
                      : isConnecting
                      ? "bg-amber-500/30 opacity-100 animate-pulse"
                      : "bg-purple-600/10 opacity-50"
                  }`}
                />

                <button
                  onClick={onToggleConnect}
                  disabled={isConnecting}
                  className={`relative w-36 h-36 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer ${
                    isConnected
                      ? "bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-emerald-500/40"
                      : isConnecting
                      ? "bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-amber-500/40"
                      : isDark
                      ? "bg-[#1E1933] border-4 border-purple-900/50 text-purple-400 shadow-purple-950/60"
                      : "bg-white border-4 border-purple-100 text-purple-600 shadow-purple-200/50"
                  }`}
                >
                  <Power className={`w-12 h-12 mb-1 ${isConnecting ? "animate-spin" : ""}`} />
                  <span className="text-[11px] font-black tracking-wider uppercase">
                    {isConnected ? "متصل شد" : isConnecting ? "در حال اتصال" : "اتصال سریع"}
                  </span>
                </button>
              </div>

              {/* Status Text & Biometrics Indicator */}
              <div className="mt-4 flex flex-col items-center gap-1">
                <span className="text-xs font-bold text-slate-500 dark:text-purple-300/80">
                  {isConnected
                    ? "تونل امن رمزنگاری‌شده AES-256 فعال است"
                    : "برای شروع، دکمه اتصال را لمس کنید"}
                </span>
                <span className="text-[10px] text-purple-600 dark:text-purple-400 font-medium flex items-center gap-1">
                  <Lock className="w-3 h-3" /> محافظت شده با Face ID و Touch ID
                </span>
              </div>
            </div>

            {/* Live Stats Row */}
            <div
              className={`w-full p-3 rounded-2xl border flex items-center justify-around text-xs ${
                isDark ? "bg-[#18132A] border-purple-900/30" : "bg-white border-slate-200/70 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block">دانلود</span>
                  <span className="font-mono font-bold text-[11px]">
                    {isConnected ? "18.4 MB/s" : "0.0 MB/s"}
                  </span>
                </div>
              </div>

              <div className="w-[1px] h-6 bg-slate-200 dark:bg-purple-900/40" />

              <div className="flex items-center gap-1.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-500" />
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block">آپلود</span>
                  <span className="font-mono font-bold text-[11px]">
                    {isConnected ? "4.2 MB/s" : "0.0 MB/s"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* iOS Home Indicator Bar */}
          <div className="py-2 flex justify-center pointer-events-none select-none">
            <div className={`w-32 h-1 rounded-full ${isDark ? "bg-white/30" : "bg-black/30"}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
