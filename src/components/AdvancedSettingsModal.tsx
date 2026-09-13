import React, { useState } from "react";
import { X, ShieldAlert, Zap, Network, ShieldCheck, Lock, Sliders, Fingerprint } from "lucide-react";
import { VpnProtocol } from "../types";
import { Translations } from "../i18n";

interface AdvancedSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProtocol: VpnProtocol;
  onProtocolChange: (proto: VpnProtocol) => void;
  killSwitch: boolean;
  onToggleKillSwitch: () => void;
  splitTunneling: boolean;
  onToggleSplitTunneling: () => void;
  autoReconnect: boolean;
  onToggleAutoReconnect: () => void;
  biometricLock?: boolean;
  onToggleBiometricLock?: () => void;
  theme?: "light" | "dark";
  t: Translations;
}

export const AdvancedSettingsModal: React.FC<AdvancedSettingsModalProps> = ({
  isOpen,
  onClose,
  currentProtocol,
  onProtocolChange,
  killSwitch,
  onToggleKillSwitch,
  splitTunneling,
  onToggleSplitTunneling,
  autoReconnect,
  onToggleAutoReconnect,
  biometricLock = true,
  onToggleBiometricLock,
  theme = "light",
  t
}) => {
  const [obfuscation, setObfuscation] = useState(true);
  const isDark = theme === "dark";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div
        className={`w-full max-w-lg sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[88vh] flex flex-col shadow-2xl border overflow-hidden animate-slide-up ${
          isDark
            ? "bg-[#140E26] border-purple-900/60 text-white"
            : "bg-[#F4F3F9] border-purple-100/60 text-[#1E1B4B]"
        }`}
      >
        {/* Top Handle */}
        <div className={`w-14 h-1.5 rounded-full mx-auto mb-4 shrink-0 ${isDark ? "bg-purple-900/60" : "bg-[#DDD6FE]"}`} />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#7C3AED]" />
            <h2 className={`text-xl font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
              {t.protocolSecurity}
            </h2>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
              isDark
                ? "bg-[#1F1738] border border-purple-800 text-slate-300 hover:text-white"
                : "bg-white border border-purple-100 text-slate-500 hover:text-slate-900"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto pr-1 flex-1">
          {/* Protocol Selection */}
          <div>
            <label className={`text-xs font-bold uppercase tracking-wider block mb-2 px-1 ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
              {t.protocol}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["VLESS", "VMess", "WireGuard", "Trojan", "Shadowsocks"] as VpnProtocol[]).map((proto) => (
                <button
                  key={proto}
                  onClick={() => onProtocolChange(proto)}
                  className={`p-3 rounded-2xl border text-left rtl:text-right flex items-center justify-between transition-all cursor-pointer ${
                    currentProtocol === proto
                      ? isDark
                        ? "bg-purple-950/60 border-[#8B5CF6] shadow-sm ring-1 ring-[#8B5CF6]"
                        : "bg-[#FAF5FF] border-[#7C3AED] shadow-sm ring-1 ring-[#7C3AED]"
                      : isDark
                      ? "bg-[#1B1435] border-purple-900/50 hover:border-purple-700"
                      : "bg-white border-purple-100/80 hover:border-purple-200"
                  }`}
                >
                  <div>
                    <span className={`text-xs font-black block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{proto}</span>
                    <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>
                      {proto === "VLESS"
                        ? "XTLS Vision Flow"
                        : proto === "WireGuard"
                        ? "ChaCha20 Kernel"
                        : proto === "Trojan"
                        ? "TLS 1.3 Mimic"
                        : proto === "VMess"
                        ? "WebSocket AEAD"
                        : "AEAD 256-bit"}
                    </span>
                  </div>
                  {currentProtocol === proto && (
                    <div className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2">
            <label className={`text-xs font-bold uppercase tracking-wider block mb-1 px-1 ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
              {t.security}
            </label>

            {/* WebAuthn Biometric Lock Toggle */}
            {onToggleBiometricLock && (
              <div
                onClick={onToggleBiometricLock}
                className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer shadow-sm transition ${
                  isDark ? "bg-[#1B1435] border-purple-900/60 hover:border-purple-700" : "bg-white border-purple-100/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#271E47] text-cyan-400" : "bg-cyan-50 text-cyan-600"}`}>
                    <Fingerprint className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
                        قفل بیومتریک اتصال (WebAuthn API)
                      </span>
                      <span className="px-1.5 py-0.2 rounded text-[8px] font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        امنیت بالا
                      </span>
                    </div>
                    <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>
                      الزام احراز هویت با اثر انگشت یا چهره هنگام اتصال کاربران وارد شده
                    </span>
                  </div>
                </div>
                <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${biometricLock ? "bg-[#7C3AED]" : "bg-slate-200 dark:bg-slate-700"}`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${biometricLock ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
                </div>
              </div>
            )}

            {/* Kill Switch */}
            <div
              onClick={onToggleKillSwitch}
              className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer shadow-sm transition ${
                isDark ? "bg-[#1B1435] border-purple-900/60 hover:border-purple-700" : "bg-white border-purple-100/80"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#271E47] text-[#A78BFA]" : "bg-[#F5F3FF] text-[#7C3AED]"}`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-xs font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.killSwitch}</span>
                  <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>{t.killSwitchDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${killSwitch ? "bg-[#7C3AED]" : "bg-slate-200 dark:bg-slate-700"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${killSwitch ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* Split Tunneling */}
            <div
              onClick={onToggleSplitTunneling}
              className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer shadow-sm transition ${
                isDark ? "bg-[#1B1435] border-purple-900/60 hover:border-purple-700" : "bg-white border-purple-100/80"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#271E47] text-[#A78BFA]" : "bg-[#F5F3FF] text-[#7C3AED]"}`}>
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-xs font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.splitTunneling}</span>
                  <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>{t.splitTunnelingDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${splitTunneling ? "bg-[#7C3AED]" : "bg-slate-200 dark:bg-slate-700"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${splitTunneling ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* Auto Reconnect */}
            <div
              onClick={onToggleAutoReconnect}
              className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer shadow-sm transition ${
                isDark ? "bg-[#1B1435] border-purple-900/60 hover:border-purple-700" : "bg-white border-purple-100/80"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#271E47] text-[#A78BFA]" : "bg-[#F5F3FF] text-[#7C3AED]"}`}>
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-xs font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.autoReconnect}</span>
                  <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>{t.autoReconnectDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${autoReconnect ? "bg-[#7C3AED]" : "bg-slate-200 dark:bg-slate-700"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${autoReconnect ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* TLS Obfuscation */}
            <div
              onClick={() => setObfuscation(!obfuscation)}
              className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer shadow-sm transition ${
                isDark ? "bg-[#1B1435] border-purple-900/60 hover:border-purple-700" : "bg-white border-purple-100/80"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#271E47] text-[#A78BFA]" : "bg-[#F5F3FF] text-[#7C3AED]"}`}>
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-xs font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.trafficObfuscation}</span>
                  <span className={`text-[10px] ${isDark ? "text-purple-300/60" : "text-[#8E8A9F]"}`}>{t.trafficObfuscationDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${obfuscation ? "bg-[#7C3AED]" : "bg-slate-200 dark:bg-slate-700"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${obfuscation ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
