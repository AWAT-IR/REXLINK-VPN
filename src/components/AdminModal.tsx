import React, { useState } from "react";
import { VpnServer } from "../types";
import { Settings, X, Bell, AlertTriangle, RefreshCw, Power } from "lucide-react";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  servers: VpnServer[];
  onToggleServer: (serverId: string, currentlyEnabled: boolean) => void;
  maintenanceMode: boolean;
  onToggleMaintenance: (enabled: boolean) => void;
  onSendPushAlert: (title: string, body: string) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  servers,
  onToggleServer,
  maintenanceMode,
  onToggleMaintenance,
  onSendPushAlert
}) => {
  const [alertTitle, setAlertTitle] = useState("High Speed WireGuard Node Deployed");
  const [alertBody, setAlertBody] = useState("New Tokyo II and Frankfurt edge servers now active with 10 Gbps uplinks.");
  const [pushSent, setPushSent] = useState(false);

  if (!isOpen) return null;

  const handlePush = () => {
    if (!alertTitle.trim()) return;
    onSendPushAlert(alertTitle, alertBody);
    setPushSent(true);
    setTimeout(() => setPushSent(false), 2500);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">System & Cloud Gateway Admin</h3>
              <p className="text-xs text-slate-400">Live remote control over API gateway & clusters</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Maintenance Mode Switch */}
        <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-2xl mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-white flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Global Maintenance Mode
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Disables client handshake & shows maintenance broadcast
            </p>
          </div>

          <button
            onClick={() => onToggleMaintenance(!maintenanceMode)}
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
              maintenanceMode ? "bg-amber-500" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                maintenanceMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Push Notification Dispatcher */}
        <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-2xl mb-6">
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-3">
            <Bell className="w-4 h-4 text-cyan-400" />
            Dispatch Live OTA Push Notification
          </h4>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Notification Title
              </label>
              <input
                type="text"
                value={alertTitle}
                onChange={e => setAlertTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Body Message
              </label>
              <textarea
                value={alertBody}
                onChange={e => setAlertBody(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              onClick={handlePush}
              className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{pushSent ? "Dispatched Successfully!" : "Broadcast Notification"}</span>
            </button>
          </div>
        </div>

        {/* Server Cluster Toggle */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Server Cluster Status Controls
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {servers.map(server => (
              <div
                key={server.id}
                className="p-3 bg-slate-900/70 border border-slate-800 rounded-xl flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span>{server.flag}</span>
                  <span className="font-semibold text-white">{server.name}</span>
                </div>

                <button
                  onClick={() => onToggleServer(server.id, server.isEnabled)}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition ${
                    server.isEnabled
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-red-500/20 text-red-400 border border-red-500/40"
                  }`}
                >
                  {server.isEnabled ? "ONLINE" : "DISABLED"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition"
        >
          Close Admin Console
        </button>

      </div>
    </div>
  );
};
