import React, { useState } from "react";
import { X, ShieldAlert, Zap, Network, ShieldCheck, Lock, Sliders } from "lucide-react";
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
  t
}) => {
  const [obfuscation, setObfuscation] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div className="w-full max-w-lg bg-[#F4F3F9] sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[88vh] flex flex-col shadow-2xl border border-purple-100/60 overflow-hidden animate-slide-up">
        {/* Top Handle */}
        <div className="w-14 h-1.5 bg-[#DDD6FE] rounded-full mx-auto mb-4 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#7C3AED]" />
            <h2 className="text-xl font-black text-[#1E1B4B] tracking-tight">
              {t.protocolSecurity}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-purple-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto pr-1 flex-1">
          {/* Protocol Selection */}
          <div>
            <label className="text-xs font-bold text-[#8E8A9F] uppercase tracking-wider block mb-2 px-1">
              {t.protocol}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["VLESS", "VMess", "WireGuard", "Trojan", "Shadowsocks"] as VpnProtocol[]).map((proto) => (
                <button
                  key={proto}
                  onClick={() => onProtocolChange(proto)}
                  className={`p-3 rounded-2xl border text-left rtl:text-right flex items-center justify-between transition-all cursor-pointer ${
                    currentProtocol === proto
                      ? "bg-[#FAF5FF] border-[#7C3AED] shadow-sm ring-1 ring-[#7C3AED]"
                      : "bg-white border-purple-100/80 hover:border-purple-200"
                  }`}
                >
                  <div>
                    <span className="text-xs font-black text-[#1E1B4B] block">{proto}</span>
                    <span className="text-[10px] text-[#8E8A9F]">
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
            <label className="text-xs font-bold text-[#8E8A9F] uppercase tracking-wider block mb-1 px-1">
              {t.security}
            </label>

            {/* Kill Switch */}
            <div
              onClick={onToggleKillSwitch}
              className="bg-white rounded-2xl p-4 flex items-center justify-between border border-purple-100/80 cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E1B4B] block">{t.killSwitch}</span>
                  <span className="text-[10px] text-[#8E8A9F]">{t.killSwitchDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${killSwitch ? "bg-[#7C3AED]" : "bg-slate-200"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${killSwitch ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* Split Tunneling */}
            <div
              onClick={onToggleSplitTunneling}
              className="bg-white rounded-2xl p-4 flex items-center justify-between border border-purple-100/80 cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E1B4B] block">{t.splitTunneling}</span>
                  <span className="text-[10px] text-[#8E8A9F]">{t.splitTunnelingDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${splitTunneling ? "bg-[#7C3AED]" : "bg-slate-200"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${splitTunneling ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* Auto Reconnect */}
            <div
              onClick={onToggleAutoReconnect}
              className="bg-white rounded-2xl p-4 flex items-center justify-between border border-purple-100/80 cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E1B4B] block">{t.autoReconnect}</span>
                  <span className="text-[10px] text-[#8E8A9F]">{t.autoReconnectDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${autoReconnect ? "bg-[#7C3AED]" : "bg-slate-200"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${autoReconnect ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

            {/* TLS Obfuscation */}
            <div
              onClick={() => setObfuscation(!obfuscation)}
              className="bg-white rounded-2xl p-4 flex items-center justify-between border border-purple-100/80 cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E1B4B] block">{t.trafficObfuscation}</span>
                  <span className="text-[10px] text-[#8E8A9F]">{t.trafficObfuscationDesc}</span>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors flex items-center p-1 ${obfuscation ? "bg-[#7C3AED]" : "bg-slate-200"}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${obfuscation ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0"}`} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
