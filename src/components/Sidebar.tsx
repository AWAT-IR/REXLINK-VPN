import React from "react";
import { VpnServer } from "../types";
import { ShieldCheck, ChevronRight, Zap, Globe } from "lucide-react";

interface SidebarProps {
  activeProtocol: string;
  onSelectProtocol: (proto: string) => void;
  servers: VpnServer[];
  selectedServer: VpnServer | null;
  onSelectServer: (server: VpnServer) => void;
  subscriptionLevel: string;
  subscriptionExpDate: string;
  onOpenStore: () => void;
  onViewAllServers: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeProtocol,
  onSelectProtocol,
  servers,
  selectedServer,
  onSelectServer,
  subscriptionLevel,
  subscriptionExpDate,
  onOpenStore,
  onViewAllServers
}) => {
  const protocols = [
    { id: "WireGuard", label: "WireGuard" },
    { id: "VMess", label: "VMess+TLS" },
    { id: "VLESS", label: "VLESS" },
    { id: "Trojan", label: "Trojan" }
  ];

  // Display top 3-4 servers in the sidebar
  const displayServers = servers.slice(0, 4);

  return (
    <aside className="w-full lg:w-80 bg-[#111827] border-r border-slate-800 p-6 flex flex-col gap-6 shrink-0 select-none overflow-y-auto">
      {/* Protocol Selection */}
      <section>
        <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">
          Protocol Selection
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {protocols.map(proto => {
            const isSelected = activeProtocol === proto.id || (activeProtocol === "VMess" && proto.id === "VMess");
            return (
              <button
                key={proto.id}
                onClick={() => onSelectProtocol(proto.id)}
                className={`p-2.5 rounded-lg border text-[11px] font-mono text-left transition ${
                  isSelected
                    ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 font-semibold shadow-sm shadow-cyan-500/10"
                    : "bg-slate-800/80 border-slate-700 text-slate-300 hover:border-cyan-500/40 hover:text-white"
                }`}
              >
                {proto.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Server Quick List */}
      <section className="flex-1 flex flex-col min-h-0">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            Server List
          </h3>
          <span className="text-[10px] text-cyan-400 font-mono italic">
            api: active
          </span>
        </div>

        <div className="space-y-2 overflow-y-auto pr-0.5">
          {displayServers.map(server => {
            const isSelected = selectedServer?.id === server.id;
            return (
              <div
                key={server.id}
                onClick={() => onSelectServer(server)}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  isSelected
                    ? "bg-cyan-500/10 border-cyan-500/40 shadow-sm"
                    : "bg-slate-800/40 border-slate-700/80 hover:bg-slate-800/80 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-6 bg-slate-700/80 rounded overflow-hidden flex items-center justify-center text-xs shadow-inner">
                    {server.flag}
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${isSelected ? "text-cyan-400 font-bold" : "text-slate-200"}`}>
                      {server.countryCode} - {server.name.split(" ")[0]} {server.name.includes("Tokyo") ? "II (Edge)" : ""}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {server.ping}ms • Load {Math.floor((server.ping / 3) % 60 + 12)}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {isSelected ? (
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-sm shadow-cyan-400" />
                  ) : server.ping < 70 ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onViewAllServers}
          className="mt-2 py-1.5 text-[11px] text-slate-400 hover:text-cyan-400 flex items-center justify-center gap-1 transition"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Browse All Servers ({servers.length})</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Premium Status Card */}
      <section className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/90 shadow-sm mt-auto">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
            Premium Status
          </span>
          <span className="text-[10px] text-cyan-400 font-mono">
            Expires {subscriptionExpDate || "12/28"}
          </span>
        </div>
        <p className="text-sm font-semibold text-white mb-2">
          {subscriptionLevel || "Unlimited Annual Plan"}
        </p>
        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden mb-3">
          <div className="w-3/4 h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"></div>
        </div>
        <button
          onClick={onOpenStore}
          className="w-full py-1.5 px-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-[11px] font-semibold text-cyan-300 transition text-center"
        >
          Manage Subscription
        </button>
      </section>
    </aside>
  );
};
