import React, { useState, useEffect } from "react";
import {
  Terminal,
  RotateCw,
  Trash2,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  Search
} from "lucide-react";

interface LogsTabProps {
  theme: "light" | "dark";
}

interface LogEntry {
  id: string;
  timestamp: string;
  method: string;
  endpoint: string;
  status: number;
  ip: string;
  latencyMs: number;
}

export const LogsTab: React.FC<LogsTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [search, setSearch] = useState("");

  const sampleEndpoints = [
    { method: "GET", endpoint: "/api/user/subscription", status: 200, ms: 14 },
    { method: "POST", endpoint: "/api/admin/nodes/node-1/ping", status: 200, ms: 38 },
    { method: "GET", endpoint: "/api/admin/overview", status: 200, ms: 22 },
    { method: "POST", endpoint: "/api/v2ray/inbound/handshake", status: 101, ms: 8 },
    { method: "GET", endpoint: "/api/cisco/session-auth", status: 200, ms: 45 },
    { method: "POST", endpoint: "/api/admin/routing", status: 200, ms: 60 },
    { method: "GET", endpoint: "/api/admin/users", status: 200, ms: 19 },
    { method: "POST", endpoint: "/api/wireguard/handshake", status: 200, ms: 5 },
  ];

  const generateMockLog = (): LogEntry => {
    const item = sampleEndpoints[Math.floor(Math.random() * sampleEndpoints.length)];
    return {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString("fa-IR"),
      method: item.method,
      endpoint: item.endpoint,
      status: item.status,
      ip: `185.143.22.${Math.floor(Math.random() * 200) + 10}`,
      latencyMs: item.ms + Math.floor(Math.random() * 10)
    };
  };

  useEffect(() => {
    // Initial logs
    const initLogs = Array.from({ length: 12 }, () => generateMockLog());
    setLogs(initLogs);

    const interval = setInterval(() => {
      if (autoRefresh) {
        setLogs((prev) => [generateMockLog(), ...prev.slice(0, 49)]);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const filteredLogs = logs.filter(
    (l) =>
      l.endpoint.toLowerCase().includes(search.toLowerCase()) ||
      l.ip.includes(search) ||
      l.method.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-400" />
            <span>لاگ‌های زنده تله‌متری، ترافیک و هسته پروکسی</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            مانیتورینگ بلادرنگ ریکوئست‌ها، کدهای وضعیت HTTP و زمان پاسخگویی API
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              autoRefresh
                ? "bg-emerald-950/40 border-emerald-800/50 text-emerald-400"
                : "bg-slate-800/40 border-slate-700 text-slate-400"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                autoRefresh ? "bg-emerald-500 animate-pulse" : "bg-slate-500"
              }`}
            />
            <span>{autoRefresh ? "بروزرسانی زنده: فعال" : "متوقف شده"}</span>
          </button>

          <button
            onClick={() => setLogs([])}
            className="p-2 rounded-xl border border-purple-900/40 text-slate-400 hover:text-white cursor-pointer"
            title="پاکسازی لاگ‌ها"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div
        className={`p-3 rounded-2xl border ${
          isDark
            ? "bg-[#130E26] border-purple-900/30"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="فیلتر لاگ‌ها (IP، متد یا آدرس API)..."
          className="w-full px-3 py-1.5 bg-transparent text-xs outline-none font-mono"
        />
      </div>

      {/* Logs Frame */}
      <div
        className={`rounded-[24px] border overflow-hidden ${
          isDark
            ? "bg-[#0A0716] border-purple-900/40 text-purple-200"
            : "bg-slate-900 border-slate-800 text-slate-200"
        }`}
      >
        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-xs font-mono text-start">
            <thead className="bg-[#120D26] border-b border-purple-900/30 text-[11px] text-slate-400 sticky top-0">
              <tr>
                <th className="p-3 text-start">زمان</th>
                <th className="p-3 text-start">متد</th>
                <th className="p-3 text-start">آدرس روت (Endpoint)</th>
                <th className="p-3 text-start">وضعیت HTTP</th>
                <th className="p-3 text-start">آی‌پی درخواست‌دهنده</th>
                <th className="p-3 text-start">پاسخگویی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-900/15">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-purple-950/20">
                  <td className="p-3 text-slate-400">{log.timestamp}</td>
                  <td className="p-3">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        log.method === "POST"
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-emerald-500/20 text-emerald-400"
                      }`}
                    >
                      {log.method}
                    </span>
                  </td>
                  <td className="p-3 text-slate-200">{log.endpoint}</td>
                  <td className="p-3">
                    <span className="font-bold text-emerald-400">{log.status}</span>
                  </td>
                  <td className="p-3 text-slate-400">{log.ip}</td>
                  <td className="p-3 text-cyan-400">{log.latencyMs} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
