import React from "react";
import { User, Shield, Lock, Key, Check, X, ShieldCheck, Smartphone } from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userEmail: string;
  subscriptionLevel: string;
  subscriptionExpDate: string;
  jwtToken: string;
  killSwitch: boolean;
  onToggleKillSwitch: () => void;
  splitTunneling: boolean;
  onToggleSplitTunneling: () => void;
  sslPinning: boolean;
  onToggleSslPinning: () => void;
  rootBypass: boolean;
  onToggleRootBypass: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userName,
  userEmail,
  subscriptionLevel,
  subscriptionExpDate,
  jwtToken,
  killSwitch,
  onToggleKillSwitch,
  splitTunneling,
  onToggleSplitTunneling,
  sslPinning,
  onToggleSslPinning,
  rootBypass,
  onToggleRootBypass
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-cyan-500/40 flex items-center justify-center text-sm font-bold text-cyan-300">
              {userName ? userName.split(" ").map(n => n[0]).slice(0, 2).join("") : "JD"}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{userName}</h3>
              <p className="text-xs text-slate-400 font-mono">{userEmail}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Subscription Status Card */}
        <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/80 mb-6">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Account License</span>
            <span className="text-[10px] text-cyan-400 font-mono font-bold">STATUS: ACTIVE</span>
          </div>
          <p className="text-sm font-bold text-white">{subscriptionLevel}</p>
          <p className="text-xs text-slate-400 font-mono mt-0.5">Valid until: {subscriptionExpDate}</p>
        </div>

        {/* Security Feature Toggles */}
        <div className="space-y-3 mb-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Security & Handshake Controls
          </h4>

          {/* Kill Switch */}
          <div className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-800 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-white">Always-On VPN Kill Switch</p>
              <p className="text-[10px] text-slate-500">Blocks non-VPN traffic during disconnect</p>
            </div>
            <button
              onClick={onToggleKillSwitch}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                killSwitch ? "bg-cyan-500" : "bg-slate-700"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  killSwitch ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* SSL Pinning */}
          <div className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-800 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-white">X.509 SSL Certificate Pinning</p>
              <p className="text-[10px] text-slate-500">Prevents MITM proxy interception</p>
            </div>
            <button
              onClick={onToggleSslPinning}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                sslPinning ? "bg-cyan-500" : "bg-slate-700"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  sslPinning ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Root Detection */}
          <div className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-800 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-white">Anti-Root / Hooking Shield</p>
              <p className="text-[10px] text-slate-500">Guards against Frida and Magisk</p>
            </div>
            <button
              onClick={onToggleRootBypass}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                rootBypass ? "bg-cyan-500" : "bg-slate-700"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  rootBypass ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* JWT Token */}
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[10px] text-slate-500 mb-6">
          <p className="text-slate-400 font-bold mb-1">Encrypted JWT Authorization Bearer:</p>
          <p className="break-all text-cyan-400/80">{jwtToken}</p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition"
        >
          Close
        </button>

      </div>
    </div>
  );
};
