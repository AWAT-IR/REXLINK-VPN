import React, { useState } from "react";
import { LogItem, VpnServer } from "../types";
import { Activity, ArrowDown, ArrowUp, RefreshCw, Terminal, CheckCircle, ShieldAlert, Cpu } from "lucide-react";

interface StatsViewProps {
  logs: LogItem[];
  onRefreshLogs?: () => void;
  onClearLogs?: () => void;
  downloadSpeed?: number;
  uploadSpeed?: number;
  sessionDuration?: number;
  selectedServer?: VpnServer | null;
  connectionStatus?: string;
  isConnected?: boolean;
  activeProtocol?: string;
}

export const StatsView: React.FC<StatsViewProps> = ({
  logs,
  onRefreshLogs,
  onClearLogs,
  downloadSpeed = 0,
  uploadSpeed = 0,
  sessionDuration = 0,
  selectedServer,
  connectionStatus = "IDLE",
  isConnected = false,
  activeProtocol = "VLESS"
}) => {
  const [filter, setFilter] = useState<string>("ALL");

  const filteredLogs = logs.filter(l => {
    if (filter === "ALL") return true;
    if (filter === "REST") return l.method === "GET" || l.method === "POST";
    if (filter === "SYSTEM") return l.method === "SYSTEM";
    return true;
  });

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-8 bg-[#0F172A] overflow-y-auto select-none">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Live Tunnel Telemetry & Diagnostics
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time packet inspection, socket latency, and REST API telemetry logs
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onClearLogs && (
            <button
              onClick={onClearLogs}
              className="px-3 py-1.5 bg-slate-800 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-700/50 rounded-xl text-xs text-slate-300 hover:text-rose-300 flex items-center gap-1.5 transition"
            >
              <span>Clear</span>
            </button>
          )}
          {onRefreshLogs && (
            <button
              onClick={onRefreshLogs}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
          )}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Download Throughput</p>
          <p className="text-xl font-mono text-cyan-400 font-bold">{downloadSpeed.toFixed(1)} MB/s</p>
          <span className="text-[10px] text-slate-400">Peak: 98.4 MB/s</span>
        </div>

        <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Upload Throughput</p>
          <p className="text-xl font-mono text-indigo-400 font-bold">{uploadSpeed.toFixed(1)} MB/s</p>
          <span className="text-[10px] text-slate-400">Peak: 34.1 MB/s</span>
        </div>

        <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Packet Loss / Jitter</p>
          <p className="text-xl font-mono text-emerald-400 font-bold">0.00%</p>
          <span className="text-[10px] text-slate-400">Jitter: &lt;1.2 ms</span>
        </div>

        <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Active Cypher</p>
          <p className="text-sm font-mono text-white font-bold mt-1">{activeProtocol}</p>
          <span className="text-[10px] text-cyan-400">Hardware AES-NI Accel</span>
        </div>
      </div>

      {/* REST Gateway & Audit Log Terminal */}
      <div className="flex-1 bg-slate-950/80 border border-slate-800 rounded-3xl p-5 flex flex-col min-h-[300px]">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              REST API & Socket Telemetry Stream
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {["ALL", "REST", "SYSTEM"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2.5 py-1 rounded text-[10px] font-mono transition ${
                  filter === f
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Logs Table */}
        <div className="flex-1 overflow-y-auto space-y-2 font-mono text-xs pr-1">
          {filteredLogs.length === 0 ? (
            <p className="text-slate-600 text-center py-8">No log events recorded yet</p>
          ) : (
            filteredLogs.map(log => (
              <div
                key={log.id}
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    log.method === "GET"
                      ? "bg-blue-500/20 text-blue-400"
                      : log.method === "POST"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-purple-500/20 text-purple-400"
                  }`}>
                    {log.method}
                  </span>
                  <span className="text-slate-300 text-xs truncate">{log.url}</span>
                </div>

                <div className="flex items-center gap-3 shrink-0 text-[10px]">
                  <span className="text-emerald-400">{log.status} OK</span>
                  <span className="text-slate-500">{log.latency}ms</span>
                  <span className="text-slate-500">{log.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
