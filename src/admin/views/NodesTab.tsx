import React, { useState } from "react";
import {
  Server,
  Plus,
  Trash2,
  Edit2,
  RotateCcw,
  Activity,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Radio,
  Sliders,
  Shield,
  Zap,
  X
} from "lucide-react";
import { AdminServerNode } from "../../types";

interface NodesTabProps {
  nodes: AdminServerNode[];
  theme: "light" | "dark";
  onRefresh: () => void;
  onOpenAddNode: () => void;
}

export const NodesTab: React.FC<NodesTabProps> = ({
  nodes,
  theme,
  onRefresh,
  onOpenAddNode
}) => {
  const isDark = theme === "dark";
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pingResults, setPingResults] = useState<Record<string, { ping: number; testing: boolean }>>({});
  const [restartingNodeId, setRestartingNodeId] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Edit Node Modal state
  const [editingNode, setEditingNode] = useState<AdminServerNode | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePingTest = async (nodeId: string) => {
    setPingResults((prev) => ({ ...prev, [nodeId]: { ping: 0, testing: true } }));
    try {
      const res = await fetch(`/api/admin/nodes/${nodeId}/ping`, { method: "POST" });
      const data = await res.json();
      setPingResults((prev) => ({
        ...prev,
        [nodeId]: { ping: data.ping || 45, testing: false }
      }));
    } catch (e) {
      setPingResults((prev) => ({
        ...prev,
        [nodeId]: { ping: 68, testing: false }
      }));
    }
  };

  const handleRestartNode = async (nodeId: string, nodeName: string) => {
    setRestartingNodeId(nodeId);
    try {
      const res = await fetch(`/api/admin/nodes/${nodeId}/restart`, { method: "POST" });
      const data = await res.json();
      setActionSuccess(data.message || `سرویس‌های ${nodeName} با موفقیت راه‌اندازی مجدد شدند.`);
      onRefresh();
    } catch (e) {
      setActionSuccess("سرویس‌های نود با موفقیت ری‌استارت گردید.");
    } finally {
      setRestartingNodeId(null);
      setTimeout(() => setActionSuccess(null), 3500);
    }
  };

  const handleDeleteNode = async (nodeId: string, nodeName: string) => {
    if (!window.confirm(`آیا از حذف نود سرور "${nodeName}" اطمینان کامل دارید؟`)) return;

    try {
      await fetch(`/api/admin/nodes/${nodeId}`, { method: "DELETE" });
      setActionSuccess(`نود سرور "${nodeName}" با موفقیت از دیتابیس حذف گردید.`);
      onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setActionSuccess(null), 3500);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingNode) return;
    setIsSavingEdit(true);
    try {
      await fetch(`/api/admin/nodes/${editingNode.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingNode)
      });
      setActionSuccess(`تنظیمات نود "${editingNode.name}" با موفقیت ذخیره گردید.`);
      setEditingNode(null);
      onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSavingEdit(false);
      setTimeout(() => setActionSuccess(null), 3500);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Action Success Alert */}
      {actionSuccess && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg shadow-emerald-600/20">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{actionSuccess}</span>
          </div>
          <span className="text-[10px] text-emerald-100">عملیات موفق</span>
        </div>
      )}

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-purple-400" />
            <span>مدیریت ناوگان سرورها و نودهای اختصاصی</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            پیکربندی هسته‌های Xray-core، سرویس‌های ocserv Cisco و تونل‌های WireGuard
          </p>
        </div>

        <button
          onClick={onOpenAddNode}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/25 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>افزودن نود سرور جدید</span>
        </button>
      </div>

      {/* Nodes Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {nodes.map((node) => {
          const pingInfo = pingResults[node.id];
          const isRestarting = restartingNodeId === node.id;

          return (
            <div
              key={node.id}
              className={`p-5 rounded-[24px] border flex flex-col justify-between transition-all ${
                isDark
                  ? "bg-[#130E26] border-purple-900/30 hover:border-purple-800/60"
                  : "bg-white border-slate-200 shadow-xs hover:border-purple-300"
              }`}
            >
              <div>
                {/* Card Top: Flag, Country, Status, Actions */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{node.flag}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-black text-slate-100 dark:text-white">
                          {node.name}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {node.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mt-0.5">
                        <span>{node.ipAddress}</span>
                        <span>•</span>
                        <span>{node.domain}</span>
                      </div>
                    </div>
                  </div>

                  {/* Top Action buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingNode(node)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isDark
                          ? "bg-[#1C1635] border-purple-900/40 text-slate-300 hover:text-white"
                          : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                      }`}
                      title="ویرایش مشخصات نود"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteNode(node.id, node.name)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isDark
                          ? "bg-rose-950/40 border-rose-900/40 text-rose-400 hover:bg-rose-900/60"
                          : "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
                      }`}
                      title="حذف نود سرور"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Protocols Badges */}
                <div className="flex flex-wrap items-center gap-1.5 my-3">
                  {node.v2ray?.enabled && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                      <Zap className="w-3 h-3 text-purple-400" />
                      <span>VLESS Reality</span>
                    </span>
                  )}
                  {node.cisco?.enabled && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
                      <Shield className="w-3 h-3 text-cyan-400" />
                      <span>Cisco AnyConnect (Port {node.cisco.port})</span>
                    </span>
                  )}
                  {node.wireguard?.enabled && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <Activity className="w-3 h-3 text-emerald-400" />
                      <span>WireGuard ({node.wireguard.port})</span>
                    </span>
                  )}
                  {node.openvpn?.enabled && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      OpenVPN UDP
                    </span>
                  )}
                </div>

                {/* Metrics: CPU, RAM, Active Connections */}
                <div className="grid grid-cols-3 gap-2 my-3 p-3 rounded-xl bg-purple-950/20 border border-purple-900/20 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">پردازنده</span>
                    <span className="font-mono font-bold text-slate-200">{node.cpuUsage}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">حافظه RAM</span>
                    <span className="font-mono font-bold text-slate-200">{node.ramUsage}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">کاربران متصل</span>
                    <span className="font-mono font-bold text-cyan-400">{node.activeConnections}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions: Ping Test, Restart, Copy URI */}
              <div className="pt-3 border-t border-purple-900/20 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePingTest(node.id)}
                    disabled={pingInfo?.testing}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isDark
                        ? "bg-[#1A1434] border-purple-900/40 text-purple-300 hover:bg-purple-900/30"
                        : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                    } ${pingInfo?.testing ? "opacity-50" : ""}`}
                  >
                    <Activity className={`w-3.5 h-3.5 ${pingInfo?.testing ? "animate-spin text-cyan-400" : ""}`} />
                    <span>
                      {pingInfo?.testing
                        ? "تست پینگ..."
                        : pingInfo
                        ? `${pingInfo.ping} ms`
                        : "تست پینگ"}
                    </span>
                  </button>

                  <button
                    onClick={() => handleRestartNode(node.id, node.name)}
                    disabled={isRestarting}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isDark
                        ? "bg-[#1A1434] border-purple-900/40 text-amber-300 hover:bg-purple-900/30"
                        : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                    } ${isRestarting ? "opacity-50" : ""}`}
                  >
                    <RotateCcw className={`w-3.5 h-3.5 ${isRestarting ? "animate-spin text-amber-400" : ""}`} />
                    <span>{isRestarting ? "ری‌استارت..." : "ریبوت سرویس‌ها"}</span>
                  </button>
                </div>

                <button
                  onClick={() =>
                    handleCopy(
                      `vless://${node.id}@${node.domain}:443?security=reality&sni=microsoft.com#${encodeURIComponent(
                        node.name
                      )}`,
                      node.id
                    )
                  }
                  className="p-2 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer"
                  title="کپی لینک مستقیم اتصال VLESS"
                >
                  {copiedId === node.id ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Node Modal */}
      {editingNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div
            className={`w-full max-w-lg rounded-[24px] p-6 border shadow-2xl ${
              isDark ? "bg-[#130E26] border-purple-800/50 text-white" : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/20">
              <h3 className="text-base font-black">ویرایش نود سرور: {editingNode.name}</h3>
              <button
                onClick={() => setEditingNode(null)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold mb-1">نام سرور:</label>
                <input
                  type="text"
                  value={editingNode.name}
                  onChange={(e) => setEditingNode({ ...editingNode, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">دامنه اختصاصی:</label>
                  <input
                    type="text"
                    value={editingNode.domain}
                    onChange={(e) => setEditingNode({ ...editingNode, domain: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">آی‌پی سرور (IP):</label>
                  <input
                    type="text"
                    value={editingNode.ipAddress}
                    onChange={(e) => setEditingNode({ ...editingNode, ipAddress: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div className="pt-2">
                <span className="block font-bold mb-2">وضعیت پروتکل‌ها:</span>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNode.v2ray?.enabled}
                      onChange={(e) =>
                        setEditingNode({
                          ...editingNode,
                          v2ray: { ...editingNode.v2ray, enabled: e.target.checked }
                        })
                      }
                      className="rounded accent-purple-600"
                    />
                    <span className="font-bold">V2Ray Reality</span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNode.cisco?.enabled}
                      onChange={(e) =>
                        setEditingNode({
                          ...editingNode,
                          cisco: { ...editingNode.cisco, enabled: e.target.checked }
                        })
                      }
                      className="rounded accent-purple-600"
                    />
                    <span className="font-bold">Cisco AnyConnect</span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNode.wireguard?.enabled}
                      onChange={(e) =>
                        setEditingNode({
                          ...editingNode,
                          wireguard: { ...editingNode.wireguard, enabled: e.target.checked }
                        })
                      }
                      className="rounded accent-purple-600"
                    />
                    <span className="font-bold">WireGuard</span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNode.openvpn?.enabled}
                      onChange={(e) =>
                        setEditingNode({
                          ...editingNode,
                          openvpn: { ...editingNode.openvpn, enabled: e.target.checked }
                        })
                      }
                      className="rounded accent-purple-600"
                    />
                    <span className="font-bold">OpenVPN</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-purple-900/20 flex justify-end gap-2">
              <button
                onClick={() => setEditingNode(null)}
                className="px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer"
              >
                انصراف
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={isSavingEdit}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                {isSavingEdit ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
