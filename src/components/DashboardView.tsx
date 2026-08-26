import React, { useState, useEffect } from "react";
import { VpnServer } from "../types";
import { Shield, Power, Wifi, Lock, ArrowDown, ArrowUp, Activity, CheckCircle2 } from "lucide-react";

interface DashboardViewProps {
  selectedServer: VpnServer | null;
  connectionStatus: "IDLE" | "CONNECTING" | "CONNECTED";
  onToggleConnection: () => void;
  sessionDuration: number;
  downloadSpeed: number;
  uploadSpeed: number;
  activeProtocol: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  selectedServer,
  connectionStatus,
  onToggleConnection,
  sessionDuration,
  downloadSpeed,
  uploadSpeed,
  activeProtocol
}) => {
  // Format uptime HH:MM:SS
  const formatUptime = (secs: number) => {
    if (connectionStatus !== "CONNECTED") return "00:00:00";
    const h = Math.floor(secs / 3600).toString().padStart(2, "0");
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, "0");
    const s = Math.floor(secs % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // Generate dynamic live traffic bars for the bottom histogram
  const [trafficBars, setTrafficBars] = useState<number[]>([
    25, 40, 30, 65, 80, 45, 90, 70, 55, 85, 40, 60, 95, 50, 75, 60, 85, 45, 70, 90, 60, 40, 80, 65
  ]);

  useEffect(() => {
    if (connectionStatus !== "CONNECTED") return;
    const interval = setInterval(() => {
      setTrafficBars(prev => {
        const nextVal = Math.floor(Math.random() * 65) + 30;
        return [...prev.slice(1), nextVal];
      });
    }, 800);
    return () => clearInterval(interval);
  }, [connectionStatus]);

  const isConnected = connectionStatus === "CONNECTED";
  const isConnecting = connectionStatus === "CONNECTING";

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-8 gap-6 lg:gap-8 bg-[#0F172A] overflow-y-auto select-none">
      
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        
        {/* Public IP */}
        <div className="bg-slate-800/30 border border-slate-800/80 p-5 rounded-3xl backdrop-blur-sm">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
            Public IP
          </p>
          <p className="text-xl font-mono text-cyan-400 font-semibold">
            {isConnected ? (selectedServer ? `104.24.${selectedServer.port % 90 + 10}.${selectedServer.ping + 4}` : "104.24.18.252") : "192.168.1.108"}
          </p>
          <div className="mt-2 flex items-center gap-2 text-[10px]">
            {isConnected ? (
              <>
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400 animate-pulse"></span>
                <span className="text-slate-300">Masking Enabled</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span className="text-slate-400">Direct Route (Unprotected)</span>
              </>
            )}
          </div>
        </div>

        {/* Uptime */}
        <div className="bg-slate-800/30 border border-slate-800/80 p-5 rounded-3xl backdrop-blur-sm">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
            Uptime
          </p>
          <p className="text-xl font-mono text-slate-100 font-semibold">
            {formatUptime(sessionDuration)}
          </p>
          <div className="mt-2 text-[10px]">
            {isConnected ? (
              <span className="text-emerald-400 font-medium">↑ Stable Connection</span>
            ) : (
              <span className="text-slate-500">Idle / Ready</span>
            )}
          </div>
        </div>

        {/* Encryption */}
        <div className="bg-slate-800/30 border border-slate-800/80 p-5 rounded-3xl backdrop-blur-sm">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
            Encryption
          </p>
          <p className="text-xl font-mono text-slate-100 font-semibold">
            {activeProtocol === "WireGuard" ? "ChaCha20-Poly1305" : "AES-256-GCM"}
          </p>
          <div className="mt-2 text-[10px] text-slate-400">
            Cert: Nexus-CA-v2 ({activeProtocol})
          </div>
        </div>

      </div>

      {/* Center Connection Control */}
      <div className="flex-1 flex items-center justify-center relative min-h-[300px] lg:min-h-[340px]">
        {/* Ambient background glow */}
        <div className={`absolute w-80 lg:w-96 h-80 lg:h-96 rounded-full blur-[90px] transition-all duration-700 pointer-events-none ${
          isConnected ? "bg-cyan-500/20 scale-105" : isConnecting ? "bg-amber-500/15 animate-pulse" : "bg-cyan-500/5 scale-90"
        }`}></div>

        <div className="relative flex flex-col items-center">
          
          {/* Concentric rings */}
          <div className={`w-56 h-56 sm:w-64 sm:h-64 rounded-full border-4 transition-all duration-500 p-3 sm:p-4 flex items-center justify-center ${
            isConnected
              ? "border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
              : isConnecting
              ? "border-amber-500/30 animate-spin"
              : "border-slate-800"
          }`}>
            <div className={`w-full h-full rounded-full border-2 transition-all duration-500 p-3 sm:p-4 flex items-center justify-center ${
              isConnected
                ? "border-cyan-500/40"
                : isConnecting
                ? "border-amber-500/40"
                : "border-slate-800/80"
            }`}>
              
              {/* Power / Connect Action Button */}
              <button
                id="main-vpn-toggle-btn"
                onClick={onToggleConnection}
                disabled={isConnecting}
                className={`w-full h-full rounded-full flex flex-col items-center justify-center group active:scale-95 transition-all duration-300 cursor-pointer ${
                  isConnected
                    ? "bg-gradient-to-b from-cyan-400 to-cyan-600 shadow-[0_0_50px_rgba(34,211,238,0.45)] text-slate-950 hover:brightness-110"
                    : isConnecting
                    ? "bg-gradient-to-b from-amber-400 to-amber-600 shadow-[0_0_40px_rgba(245,158,11,0.3)] text-slate-950"
                    : "bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-white shadow-lg"
                }`}
              >
                {isConnected ? (
                  <Shield className="w-12 h-12 sm:w-14 sm:h-14 text-slate-950 fill-slate-950/20 group-hover:scale-105 transition" />
                ) : isConnecting ? (
                  <Activity className="w-12 h-12 sm:w-14 sm:h-14 text-slate-950 animate-spin" />
                ) : (
                  <Power className="w-12 h-12 sm:w-14 sm:h-14 text-slate-400 group-hover:text-cyan-400 transition" />
                )}
                
                <span className={`mt-2 font-black tracking-tighter text-lg sm:text-xl uppercase ${
                  isConnected ? "text-slate-950" : isConnecting ? "text-slate-950" : "text-slate-200 group-hover:text-cyan-300"
                }`}>
                  {isConnected ? "Secure" : isConnecting ? "Connecting" : "Connect"}
                </span>
              </button>

            </div>
          </div>

          {/* Status Text Block */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-xl sm:text-2xl font-bold text-slate-100 mb-1 flex items-center justify-center gap-2">
              {isConnected ? (
                <>
                  <span>Connected to {selectedServer?.name || "Tokyo II (Edge)"}</span>
                  <span className="text-lg">{selectedServer?.flag || "🇯🇵"}</span>
                </>
              ) : isConnecting ? (
                <span>Establishing Secure Tunnel...</span>
              ) : (
                <span>Disconnected</span>
              )}
            </p>
            <p className={`font-mono text-xs sm:text-sm tracking-widest ${
              isConnected ? "text-cyan-400 font-semibold" : isConnecting ? "text-amber-400" : "text-slate-500"
            }`}>
              {isConnected
                ? "SECURE TUNNELING ACTIVE"
                : isConnecting
                ? "EXCHANGING CRYPTOGRAPHIC KEYS"
                : "READY TO ESTABLISH ENCRYPTED TUNNEL"}
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Bandwidth Graphic */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-5 lg:p-6 backdrop-blur-sm">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Live Traffic
            </h4>
            <p className="text-lg sm:text-xl font-mono text-cyan-400 font-bold">
              {isConnected ? `${downloadSpeed.toFixed(1)} MB/s` : "0.0 MB/s"}
              <span className="text-slate-500 text-xs ml-2 font-normal">↓ Down</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg sm:text-xl font-mono text-indigo-400 font-bold">
              {isConnected ? `${uploadSpeed.toFixed(1)} MB/s` : "0.0 MB/s"}
              <span className="text-slate-500 text-xs ml-2 font-normal">↑ Up</span>
            </p>
          </div>
        </div>

        {/* Live Histogram Bar visualizer */}
        <div className="h-16 sm:h-20 flex items-end gap-1 sm:gap-1.5 px-1 overflow-hidden">
          {trafficBars.map((height, idx) => {
            const isHigh = height > 65;
            return (
              <div
                key={idx}
                style={{ height: isConnected ? `${height}%` : "6%" }}
                className={`flex-1 rounded-t transition-all duration-300 ${
                  !isConnected
                    ? "bg-slate-800/40"
                    : isHigh
                    ? "bg-cyan-400 shadow-sm shadow-cyan-400/30"
                    : "bg-slate-700 hover:bg-cyan-500/60"
                }`}
              />
            );
          })}
        </div>
      </div>

    </div>
  );
};
