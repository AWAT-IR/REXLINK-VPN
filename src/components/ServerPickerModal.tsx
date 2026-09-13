import React, { useState } from "react";
import { X, Search, Zap, Check, ShieldCheck, Globe, Wifi } from "lucide-react";
import { VpnServer } from "../types";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";

interface ServerPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  servers: VpnServer[];
  selectedServer: VpnServer | null;
  isSmartMode: boolean;
  onSelectServer: (server: VpnServer | null) => void;
  t: Translations;
  theme?: "light" | "dark";
}

export const ServerPickerModal: React.FC<ServerPickerModalProps> = ({
  isOpen,
  onClose,
  servers,
  selectedServer,
  isSmartMode,
  onSelectServer,
  t,
  theme = "light"
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const isDark = theme === "dark";

  if (!isOpen) return null;

  const filteredServers = servers.filter((srv) => {
    const matchesSearch =
      srv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (srv.country && srv.country.toLowerCase().includes(searchTerm.toLowerCase())) ||
      srv.countryCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      activeFilter === "ALL" ||
      srv.type.toLowerCase() === activeFilter.toLowerCase() ||
      (activeFilter === "CISCO" && srv.type.toLowerCase().includes("cisco"));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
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
          <div>
            <h2 className={`text-xl font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
              {t.selectLocation}
            </h2>
            <p className={`text-xs ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
              {t.selectLocationDesc}
            </p>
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

        {/* Search Bar */}
        <div className="relative mb-3 shrink-0">
          <Search className={`w-4 h-4 absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 ${isDark ? "text-purple-400" : "text-[#8E8A9F]"}`} />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full rounded-2xl pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-sm border focus:outline-none focus:border-[#7C3AED] shadow-sm transition ${
              isDark
                ? "bg-[#1C1635] text-white border-purple-900/60 placeholder:text-purple-300/40"
                : "bg-white text-[#1E1B4B] border-purple-100 placeholder:text-[#8E8A9F]"
            }`}
          />
        </div>

        {/* Protocol Filter Pills */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1 shrink-0 no-scrollbar">
          {(["ALL", "VLESS", "CISCO", "WIREGUARD", "OPENVPN", "TROJAN"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === filter
                  ? "bg-[#7C3AED] text-white shadow-sm"
                  : isDark
                  ? "bg-[#1C1635] text-purple-300/80 border border-purple-900/50 hover:text-white"
                  : "bg-white text-[#8E8A9F] border border-purple-100 hover:text-[#1E1B4B]"
              }`}
            >
              {filter === "ALL" ? t.all : filter}
            </button>
          ))}
        </div>

        {/* Server List */}
        <div className="space-y-2 overflow-y-auto pr-1 flex-1 custom-scrollbar">
          {/* Smart Server Auto Option */}
          <div
            onClick={() => {
              onSelectServer(null);
              onClose();
            }}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              isSmartMode
                ? isDark
                  ? "bg-purple-950/50 border-[#8B5CF6] shadow-md ring-2 ring-[#8B5CF6]/30"
                  : "bg-[#FAF5FF] border-[#7C3AED] shadow-md ring-2 ring-[#7C3AED]/20"
                : isDark
                ? "bg-[#1A1433] border-purple-900/40 hover:border-purple-700"
                : "bg-white border-purple-100/80 hover:border-purple-200 shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-[#251D45] border border-purple-800/40" : "bg-[#F5F3FF] border border-[#DDD6FE]"}`}>
                <MVPNLogo className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-black ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.smartServer}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDE9FE] text-[#7C3AED]">
                    VIP Auto
                  </span>
                </div>
                <span className={`text-xs ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
                  {t.smartServerDesc}
                </span>
              </div>
            </div>
            {isSmartMode && <Check className="w-5 h-5 text-[#7C3AED]" />}
          </div>

          {/* Individual Servers */}
          {filteredServers.map((server) => {
            const isSelected = !isSmartMode && selectedServer?.id === server.id;
            return (
              <div
                key={server.id}
                onClick={() => {
                  onSelectServer(server);
                  onClose();
                }}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? isDark
                      ? "bg-purple-950/50 border-[#8B5CF6] shadow-md ring-2 ring-[#8B5CF6]/30"
                      : "bg-[#FAF5FF] border-[#7C3AED] shadow-md ring-2 ring-[#7C3AED]/20"
                    : isDark
                    ? "bg-[#1A1433] border-purple-900/40 hover:border-purple-700"
                    : "bg-white border-purple-100/80 hover:border-purple-200 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-inner ${isDark ? "bg-[#231B42]" : "bg-[#F4F3F9]"}`}>
                    {server.flag}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-black ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
                        {server.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[9px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {server.type}
                      </span>
                      {server.isVip && (
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-black bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          VIP
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1 font-mono">
                        <Wifi className="w-3 h-3 text-emerald-400" />
                        {server.ping} {t.ms}
                      </span>
                      <span>•</span>
                      <span>ترافیک: {server.load}%</span>
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-5 h-5 text-[#7C3AED]" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
