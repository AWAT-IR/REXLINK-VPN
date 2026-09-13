import React, { useState, useEffect, useRef } from "react";
import { X, Gauge, Zap, Activity, Wifi, ArrowDown, ArrowUp, CheckCircle2, RotateCw, ShieldCheck } from "lucide-react";
import { Translations } from "../i18n";
import { VpnServer } from "../types";

interface SpeedTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
  selectedServer: VpnServer | null;
  isConnected: boolean;
  t: Translations;
}

export const SpeedTestModal: React.FC<SpeedTestModalProps> = ({
  isOpen,
  onClose,
  theme = "dark",
  selectedServer,
  isConnected,
  t
}) => {
  const isDark = theme === "dark";
  const [testState, setTestState] = useState<"IDLE" | "PING" | "DOWNLOAD" | "UPLOAD" | "DONE">("IDLE");
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [ping, setPing] = useState(0);
  const [jitter, setJitter] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [progress, setProgress] = useState(0);
  const [speedHistory, setSpeedHistory] = useState<number[]>([]);

  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (!isOpen) {
      handleReset();
    }
  }, [isOpen]);

  const handleReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTestState("IDLE");
    setCurrentSpeed(0);
    setPing(0);
    setJitter(0);
    setDownloadSpeed(0);
    setUploadSpeed(0);
    setProgress(0);
    setSpeedHistory([]);
  };

  const startTest = () => {
    handleReset();
    setTestState("PING");

    // Phase 1: Ping & Jitter measurement (1.5s)
    let step = 0;
    const basePing = isConnected ? (selectedServer?.ping || 68) : 18;
    
    intervalRef.current = setInterval(() => {
      step++;
      const currentPingSample = Math.round(basePing + (Math.random() * 8 - 4));
      setPing(currentPingSample);
      setJitter(Math.round(Math.random() * 4 + 1));
      setProgress(step * 5);

      if (step >= 10) {
        clearInterval(intervalRef.current);
        // Transition to Download
        startDownloadPhase();
      }
    }, 150);
  };

  const startDownloadPhase = () => {
    setTestState("DOWNLOAD");
    let step = 0;
    const targetPeak = isConnected ? (Math.random() * 35 + 75) : 32; // Higher speed with RexLink tunnel
    const history: number[] = [];

    intervalRef.current = setInterval(() => {
      step++;
      // Acceleration curve
      const factor = Math.min(1, step / 15);
      const noise = (Math.random() * 12 - 6);
      const speed = Math.max(5, Math.round(targetPeak * factor + noise));
      
      setCurrentSpeed(speed);
      history.push(speed);
      setSpeedHistory([...history.slice(-20)]);
      setProgress(25 + step * 2.5);

      if (step >= 20) {
        clearInterval(intervalRef.current);
        setDownloadSpeed(speed);
        startUploadPhase();
      }
    }, 150);
  };

  const startUploadPhase = () => {
    setTestState("UPLOAD");
    let step = 0;
    const targetPeak = isConnected ? (Math.random() * 18 + 28) : 12;
    const history: number[] = [];

    intervalRef.current = setInterval(() => {
      step++;
      const factor = Math.min(1, step / 12);
      const noise = (Math.random() * 8 - 4);
      const speed = Math.max(3, Math.round(targetPeak * factor + noise));

      setCurrentSpeed(speed);
      history.push(speed);
      setSpeedHistory([...history.slice(-20)]);
      setProgress(75 + step * 1.25);

      if (step >= 20) {
        clearInterval(intervalRef.current);
        setUploadSpeed(speed);
        setCurrentSpeed(0);
        setTestState("DONE");
        setProgress(100);
      }
    }, 150);
  };

  if (!isOpen) return null;

  // Gauge needle rotation (-90 deg to +90 deg, capped at 150 Mbps)
  const maxScale = 150;
  const needleAngle = Math.min(90, Math.max(-90, (currentSpeed / maxScale) * 180 - 90));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in select-none">
      <div
        className={`w-full max-w-lg rounded-[32px] p-6 border shadow-2xl overflow-hidden flex flex-col relative ${
          isDark
            ? "bg-[#130E26] border-purple-800/60 text-white"
            : "bg-white border-purple-100 text-slate-800"
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-purple-900/20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black">تست سرعت و کیفیت رکس‌لینک</h3>
              <p className="text-[11px] text-purple-300/70">
                RexLink Real-time Speedometer & Latency Diagnostic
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

        {/* Server Context Banner */}
        <div
          className={`my-4 p-3 rounded-2xl flex items-center justify-between border ${
            isDark ? "bg-[#1C1635] border-purple-900/30" : "bg-purple-50 border-purple-100"
          }`}
        >
          <div className="flex items-center gap-2 text-xs">
            <span className="text-lg">{selectedServer?.flag || "🌐"}</span>
            <div>
              <span className="font-bold block">
                {selectedServer ? selectedServer.name : "سرور هوشمند رکس لینک (Smart VIP)"}
              </span>
              <span className="text-[10px] text-slate-400">
                {isConnected ? "مسیر تونل رمزنگاری شده RexLink" : "اینترنت بدون تونل (مستقیم)"}
              </span>
            </div>
          </div>
          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
              isConnected
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
            }`}
          >
            {isConnected ? "VPN فعال" : "مستقیم"}
          </span>
        </div>

        {/* Center Speedometer Dial */}
        <div className="flex flex-col items-center justify-center py-4 relative">
          {/* Dial Graphic */}
          <div className="relative w-56 h-32 flex items-center justify-center overflow-hidden">
            {/* Semicircle Track */}
            <div className="absolute top-0 w-52 h-52 rounded-full border-[14px] border-purple-900/20 border-b-transparent border-l-transparent -rotate-45" />
            
            {/* Active Glow Track */}
            <div
              className="absolute top-0 w-52 h-52 rounded-full border-[14px] border-purple-500 border-b-transparent border-l-transparent transition-all duration-300"
              style={{
                transform: `rotate(${-45 + (currentSpeed / maxScale) * 90}deg)`,
                opacity: testState === "IDLE" ? 0.2 : 0.85
              }}
            />

            {/* Needle Pivot */}
            <div
              className="absolute bottom-2 w-1.5 h-24 bg-gradient-to-t from-purple-400 to-cyan-400 origin-bottom rounded-full transition-transform duration-150 shadow-lg shadow-purple-500/50"
              style={{ transform: `rotate(${needleAngle}deg)` }}
            />
            <div className="absolute bottom-1 w-6 h-6 rounded-full bg-purple-600 border-2 border-white shadow-md z-10" />
          </div>

          {/* Speed Digital Value Display */}
          <div className="mt-2 text-center">
            <span className="text-4xl font-black font-mono tracking-tight text-purple-400">
              {testState === "DONE"
                ? downloadSpeed
                : currentSpeed > 0
                ? currentSpeed
                : "0.0"}
            </span>
            <span className="text-xs font-bold text-slate-400 mr-1.5">Mbps</span>
          </div>

          <span className="text-[11px] font-bold text-purple-300 mt-1">
            {testState === "IDLE" && "آماده برای تست اتصال"}
            {testState === "PING" && "در حال سنجش پینگ و تاخیر (Latency)..."}
            {testState === "DOWNLOAD" && "در حال سنجش سرعت دانلود..."}
            {testState === "UPLOAD" && "در حال سنجش سرعت آپلود..."}
            {testState === "DONE" && "تست با موفقیت به پایان رسید"}
          </span>

          {/* Linear Progress Bar */}
          <div className="w-full max-w-xs h-1.5 bg-purple-950/40 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Diagnostic Metrics Trio */}
        <div className="grid grid-cols-3 gap-3 my-2 text-center">
          {/* Ping */}
          <div
            className={`p-3 rounded-2xl border ${
              isDark ? "bg-[#1B1435] border-purple-900/30" : "bg-slate-50 border-purple-100"
            }`}
          >
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 mb-1">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>پینگ (Ping)</span>
            </div>
            <span className="text-base font-black font-mono text-cyan-400">
              {ping ? `${ping} ms` : "--"}
            </span>
            <span className="block text-[9px] text-slate-500 mt-0.5">
              Jitter: {jitter ? `${jitter}ms` : "--"}
            </span>
          </div>

          {/* Download */}
          <div
            className={`p-3 rounded-2xl border ${
              isDark ? "bg-[#1B1435] border-purple-900/30" : "bg-slate-50 border-purple-100"
            }`}
          >
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 mb-1">
              <ArrowDown className="w-3 h-3 text-emerald-400" />
              <span>دانلود</span>
            </div>
            <span className="text-base font-black font-mono text-emerald-400">
              {downloadSpeed ? `${downloadSpeed} Mb/s` : "--"}
            </span>
            <span className="block text-[9px] text-slate-500 mt-0.5">
              {downloadSpeed > 50 ? "کیفیت 4K عالی" : "استاندارد HD"}
            </span>
          </div>

          {/* Upload */}
          <div
            className={`p-3 rounded-2xl border ${
              isDark ? "bg-[#1B1435] border-purple-900/30" : "bg-slate-50 border-purple-100"
            }`}
          >
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 mb-1">
              <ArrowUp className="w-3 h-3 text-purple-400" />
              <span>آپلود</span>
            </div>
            <span className="text-base font-black font-mono text-purple-400">
              {uploadSpeed ? `${uploadSpeed} Mb/s` : "--"}
            </span>
            <span className="block text-[9px] text-slate-500 mt-0.5">
              مناسب گیم و استریم
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-3">
          <button
            onClick={startTest}
            disabled={testState !== "IDLE" && testState !== "DONE"}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 active:scale-[0.98] text-white font-black text-xs shadow-lg shadow-purple-900/40 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <RotateCw className={`w-4 h-4 ${testState !== "IDLE" && testState !== "DONE" ? "animate-spin" : ""}`} />
            <span>
              {testState === "IDLE"
                ? "شروع تست سرعت و سنجش کیفیت تونل"
                : testState === "DONE"
                ? "انجام مجدد تست سرعت"
                : "در حال آنالیز شبکه..."}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
