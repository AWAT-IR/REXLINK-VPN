import React from "react";
import { Shield, Lock, Cpu, Settings, User } from "lucide-react";

interface HeaderProps {
  userName: string;
  userEmail: string;
  subscriptionLevel: string;
  sslPinning: boolean;
  rootBypass: boolean;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
  activeProtocol: string;
}

export const Header: React.FC<HeaderProps> = ({
  userName,
  userEmail,
  subscriptionLevel,
  sslPinning,
  rootBypass,
  onOpenProfile,
  onOpenAdmin,
  activeProtocol
}) => {
  return (
    <header className="h-16 px-6 lg:px-8 flex items-center justify-between bg-[#1E293B] border-b border-slate-700/50 select-none shrink-0 z-20">
      {/* Brand Identity */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Shield className="w-6 h-6 text-slate-950 fill-slate-950/20" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base lg:text-lg font-bold tracking-tight uppercase text-white">
              REXVPN
            </h1>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded">
              PRO-ARCH
            </span>
          </div>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest hidden sm:block">
            Architecture: Clean / MVVM / Hilt / Room
          </p>
        </div>
      </div>

      {/* Security Status & User Actions */}
      <div className="flex items-center gap-4 lg:gap-6">
        <div className="hidden md:flex flex-col items-end">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Security Status</span>
          <div className="flex gap-2 mt-1">
            <span className={`px-2 py-0.5 rounded border text-[9px] font-mono ${
              sslPinning ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-800 text-slate-400 border-slate-700"
            }`}>
              SSL-PINNED
            </span>
            <span className={`px-2 py-0.5 rounded border text-[9px] font-mono ${
              rootBypass ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-800 text-slate-400 border-slate-700"
            }`}>
              NO-ROOT
            </span>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] rounded border border-emerald-500/20 font-mono">
              ENC-JWT
            </span>
          </div>
        </div>

        {/* Quick Admin Settings Action */}
        <button
          onClick={onOpenAdmin}
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-slate-700 transition"
          title="System & Gateway Control"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Profile Avatar */}
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2.5 p-1 pr-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
          title="User Account & Security"
        >
          <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-cyan-500/40 flex items-center justify-center text-xs font-bold text-cyan-300">
            {userName ? userName.split(" ").map(n => n[0]).slice(0, 2).join("") : "JD"}
          </div>
          <span className="text-xs font-semibold text-slate-200 hidden lg:inline-block max-w-[100px] truncate">
            {userName.split(" ")[0]}
          </span>
        </button>
      </div>
    </header>
  );
};
