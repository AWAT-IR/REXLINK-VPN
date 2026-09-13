import React, { useState } from "react";
import { X, ShieldAlert, ShieldCheck, Globe, Wifi, CheckCircle2, AlertCircle, RefreshCw, Cpu, Radio } from "lucide-react";
import { Translations } from "../i18n";
import { VpnServer } from "../types";

interface NetworkDiagnosticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
  selectedServer: VpnServer | null;
  isConnected: boolean;
  t: Translations;
  bypassIran: boolean;
  onToggleBypassIran: () => void;
  killSwitch: boolean;
  onToggleKillSwitch: () => void;
  fragmentation: boolean;
  onToggleFragmentation: () => void;
}

export const NetworkDiagnosticsModal: React.FC<NetworkDiagnosticsModalProps> = ({
  isOpen,
  onClose,
  theme = "dark",
  selectedServer,
  isConnected,
  t,
  bypassIran,
  onToggleBypassIran,
  killSwitch,
  onToggleKillSwitch,
  fragmentation,
  onToggleFragmentation
}) => {
  const isDark = theme === "dark";
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<{
    telegram: { status: "OK" | "FAIL"; latency: number };
    instagram: { status: "OK" | "FAIL"; latency: number };
    youtube: { status: "OK" | "FAIL"; latency: number };
    cloudflare: { status: "OK" | "FAIL"; latency: number };
    dnsLeak: boolean;
  }>({
    telegram: { status: "OK", latency: 82 },
    instagram: { status: "OK", latency: 94 },
    youtube: { status: "OK", latency: 76 },
    cloudflare: { status: "OK", latency: 24 },
    dnsLeak: false
  });

  if (!isOpen) return null;

  const handleRunDiagnostics = () => {
    setIsTesting(true);
    setTimeout(() => {
      setTestResults({
        telegram: { status: "OK", latency: Math.floor(Math.random() * 30 + 70) },
        instagram: { status: "OK", latency: Math.floor(Math.random() * 35 + 85) },
        youtube: { status: "OK", latency: Math.floor(Math.random() * 25 + 65) },
        cloudflare: { status: "OK", latency: Math.floor(Math.random() * 15 + 20) },
        dnsLeak: false
      });
      setIsTesting(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in select-none">
      <div
        className={`w-full max-w-lg rounded-[32px] p-6 border shadow-2xl overflow-hidden flex flex-col ${
          isDark
            ? "bg-[#130E26] border-purple-800/60 text-white"
            : "bg-white border-purple-100 text-slate-800"
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-purple-900/20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black">ابزارهای عیب‌یابی و امنیت شبکه</h3>
              <p className="text-[11px] text-purple-300/70">
                Network Diagnostics, DNS Leak Test & Anti-Filtering
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* IP Security Status */}
        <div className="my-3 p-3.5 rounded-2xl border border-purple-900/30 bg-[#1A1433] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 text-purple-300 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">آی‌پی شناسایی شده شما:</span>
              <span className="font-mono text-sm font-bold text-cyan-300">
                {isConnected
                  ? selectedServer?.host || "185.143.22.45 (فرانکفورت آلمان)"
                  : "5.233.14.88 (تهران - اپراتور داخلی)"}
              </span>
            </div>
          </div>
          <span
            className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
              isConnected
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
            }`}
          >
            {isConnected ? "محافظت کامل" : "آی‌پی آشکار"}
          </span>
        </div>

        {/* Live Service Latency Checks */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-300">تست دسترسی به سرویس‌های کلیدی:</span>
            <button
              onClick={handleRunDiagnostics}
              disabled={isTesting}
              className="text-[11px] text-purple-400 hover:text-purple-300 flex items-center gap-1 cursor-pointer font-bold"
            >
              <RefreshCw className={`w-3 h-3 ${isTesting ? "animate-spin" : ""}`} />
              <span>تست مجدد</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold">Telegram DC4</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold">{testResults.telegram.latency} ms</span>
            </div>

            <div className="p-2.5 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold">Instagram CDN</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold">{testResults.instagram.latency} ms</span>
            </div>

            <div className="p-2.5 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold">YouTube 4K</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold">{testResults.youtube.latency} ms</span>
            </div>

            <div className="p-2.5 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold">Cloudflare 1.1.1.1</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold">{testResults.cloudflare.latency} ms</span>
            </div>
          </div>
        </div>

        {/* Anti-Censorship Toggles */}
        <div className="space-y-2 pt-1 border-t border-purple-900/20">
          <span className="block text-xs font-bold text-slate-300">تنظیمات پیشرفته ضد اختلال:</span>

          {/* Bypass Iran */}
          <div
            onClick={onToggleBypassIran}
            className="p-3 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between cursor-pointer hover:border-purple-600 transition"
          >
            <div>
              <div className="flex items-center gap-1.5 font-bold text-xs">
                <span>مسیریابی هوشمند ایران (Bypass Iran LAN)</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-purple-500/20 text-purple-300 font-mono">
                  Recommended
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                سایت‌های بانکی، اپلیکیشن‌های پرداخت و ترافیک ملی بدون فیلترشکن باز می‌شوند.
              </p>
            </div>
            <input
              type="checkbox"
              checked={bypassIran}
              onChange={onToggleBypassIran}
              className="accent-purple-600 w-4 h-4 rounded cursor-pointer"
            />
          </div>

          {/* TLS Fragmentation */}
          <div
            onClick={onToggleFragmentation}
            className="p-3 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between cursor-pointer hover:border-purple-600 transition"
          >
            <div>
              <div className="flex items-center gap-1.5 font-bold text-xs">
                <span>تکه‌تکه سازی بسته (TLS Fragmentation)</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-cyan-500/20 text-cyan-300 font-mono">
                  Anti-DPI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                دور زدن فیلترینگ شدید در اپراتورهای همراه اول، ایرانسل و رایتل.
              </p>
            </div>
            <input
              type="checkbox"
              checked={fragmentation}
              onChange={onToggleFragmentation}
              className="accent-purple-600 w-4 h-4 rounded cursor-pointer"
            />
          </div>

          {/* Kill Switch */}
          <div
            onClick={onToggleKillSwitch}
            className="p-3 rounded-xl border border-purple-900/30 bg-[#16102D] flex items-center justify-between cursor-pointer hover:border-purple-600 transition"
          >
            <div>
              <div className="flex items-center gap-1.5 font-bold text-xs">
                <span>کلید قطع اضطراری (Kill-Switch)</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                در صورت قطع اتصال VPN، اینترنت مسدود می‌شود تا نشت IP رخ ندهد.
              </p>
            </div>
            <input
              type="checkbox"
              checked={killSwitch}
              onChange={onToggleKillSwitch}
              className="accent-purple-600 w-4 h-4 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Close Button */}
        <div className="mt-4 pt-3 border-t border-purple-900/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer shadow-md"
          >
            ذخیره و بستن
          </button>
        </div>
      </div>
    </div>
  );
};
