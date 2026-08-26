import React, { useState } from "react";
import { VpnServer } from "../types";
import { Search, Zap, Check, Lock, Globe, Signal, ArrowUpDown } from "lucide-react";

interface ServersViewProps {
  servers: VpnServer[];
  selectedServer: VpnServer | null;
  onSelectServer: (server: VpnServer) => void;
  connectionStatus: "IDLE" | "CONNECTING" | "CONNECTED";
  onConnectNow: (server: VpnServer) => void;
  activeProtocol: string;
}

export const ServersView: React.FC<ServersViewProps> = ({
  servers,
  selectedServer,
  onSelectServer,
  connectionStatus,
  onConnectNow,
  activeProtocol
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("ALL");

  const filtered = servers.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.countryCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "ALL" || s.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-8 bg-[#0F172A] overflow-y-auto select-none">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            Global Edge Servers
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Optimized for ultra-low latency, BGP anycast routing, and zero logs
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search location or protocol..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>
      </div>

      {/* Protocol filter pills */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        {["ALL", "WireGuard", "VMess", "VLESS", "Trojan", "Shadowsocks"].map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${
              filterType === type
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                : "bg-slate-800/60 text-slate-400 border border-slate-700/60 hover:text-white"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Servers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(server => {
          const isSelected = selectedServer?.id === server.id;
          const isConnected = isSelected && connectionStatus === "CONNECTED";
          const loadPercent = Math.floor((server.ping / 3) % 50 + 20);

          return (
            <div
              key={server.id}
              onClick={() => onSelectServer(server)}
              className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-slate-800/80 border-cyan-500 shadow-lg shadow-cyan-500/10"
                  : "bg-slate-800/30 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-base shadow-inner">
                    {server.flag}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {server.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {server.host}:{server.port}
                    </p>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-700/50 text-cyan-300 border border-slate-600">
                  {server.type}
                </span>
              </div>

              {/* Ping and Server Load Meter */}
              <div className="space-y-2 mb-4 pt-2 border-t border-slate-700/40">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Signal className="w-3.5 h-3.5 text-emerald-400" />
                    Ping: <span className="text-white font-bold">{server.ping} ms</span>
                  </span>
                  <span className="text-slate-400">
                    Load: <span className="text-cyan-300 font-bold">{loadPercent}%</span>
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${loadPercent}%` }}
                    className={`h-full rounded-full ${
                      loadPercent > 60 ? "bg-amber-400" : "bg-cyan-400"
                    }`}
                  />
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center justify-between pt-1">
                {server.isPremium ? (
                  <span className="text-[10px] text-indigo-400 font-mono flex items-center gap-1">
                    <Lock className="w-3 h-3" /> VIP High Speed
                  </span>
                ) : (
                  <span className="text-[10px] text-emerald-400 font-mono">
                    Free Tier Gateway
                  </span>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectServer(server);
                    onConnectNow(server);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    isConnected
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : isSelected
                      ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold"
                      : "bg-slate-700 hover:bg-cyan-500/20 text-slate-200 hover:text-cyan-300"
                  }`}
                >
                  {isConnected ? "Active" : isSelected ? "Connect" : "Select"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
