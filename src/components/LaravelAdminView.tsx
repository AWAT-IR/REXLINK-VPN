import React, { useState, useEffect } from "react";
import {
  X,
  Server,
  Users,
  Shield,
  Code2,
  Activity,
  Plus,
  Trash2,
  RotateCcw,
  Calendar,
  Lock,
  Globe,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  RefreshCw,
  Zap,
  Sliders,
  FileCode,
  Terminal,
  Cpu,
  Layers,
  ArrowUpRight,
  UserCheck,
  UserX,
  Sparkles,
  Search,
  ExternalLink
} from "lucide-react";
import { AdminServerNode, UserProfile, VpnProtocol } from "../types";
import { Translations } from "../i18n";
import { MVPNLogo } from "./MVPNLogo";

interface LaravelAdminViewProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  onRefreshData?: () => void;
}

export const LaravelAdminView: React.FC<LaravelAdminViewProps> = ({
  isOpen,
  onClose,
  t,
  onRefreshData
}) => {
  const [activeTab, setActiveTab] = useState<"overview" | "nodes" | "users" | "protocols" | "laravel_code" | "logs">("overview");
  const [nodes, setNodes] = useState<AdminServerNode[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [protocols, setProtocols] = useState<any>(null);
  const [overviewStats, setOverviewStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [searchUser, setSearchUser] = useState("");
  const [searchNode, setSearchNode] = useState("");

  // Modals inside Admin
  const [isAddNodeOpen, setIsAddNodeOpen] = useState(false);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [selectedLaravelFile, setSelectedLaravelFile] = useState<string>("VpnServerController.php");
  const [apiTestResponse, setApiTestResponse] = useState<string | null>(null);
  const [isTestingApi, setIsTestingApi] = useState(false);

  // New Node Form State
  const [newNodeName, setNewNodeName] = useState("");
  const [newNodeCountry, setNewNodeCountry] = useState("آلمان");
  const [newNodeDomain, setNewNodeDomain] = useState("");
  const [newNodeIp, setNewNodeIp] = useState("");
  const [enableOpenvpn, setEnableOpenvpn] = useState(true);
  const [enableCisco, setEnableCisco] = useState(true);
  const [enableV2ray, setEnableV2ray] = useState(true);
  const [enableWireguard, setEnableWireguard] = useState(true);
  const [enableShadowsocks, setEnableShadowsocks] = useState(true);

  // New User Form State
  const [newUsername, setNewUsername] = useState("");
  const [newUserPhone, setNewUserPhone] = useState("");
  const [newUserPlan, setNewUserPlan] = useState("حساب VIP نامحدود ۶۰ گیگابایت (rexlink.ir)");
  const [newUserQuotaGb, setNewUserQuotaGb] = useState("60");
  const [newUserDays, setNewUserDays] = useState("60");
  const [newUserTier, setNewUserTier] = useState<"VIP" | "PRO" | "FREE">("VIP");

  useEffect(() => {
    if (isOpen) {
      fetchAdminData();
    }
  }, [isOpen]);

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const [resOverview, resNodes, resUsers, resProtocols] = await Promise.all([
        fetch("/api/admin/overview").then(r => r.json()),
        fetch("/api/admin/nodes").then(r => r.json()),
        fetch("/api/admin/users").then(r => r.json()),
        fetch("/api/admin/protocols").then(r => r.json())
      ]);

      if (resOverview.success) setOverviewStats(resOverview);
      if (resNodes.success) setNodes(resNodes.nodes);
      if (resUsers.success) setUsers(resUsers.users);
      if (resProtocols.success) setProtocols(resProtocols.protocols);
    } catch (e) {
      console.error("Failed to load Laravel admin data:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Node Actions
  const handleCreateNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNodeName.trim()) return;

    try {
      const res = await fetch("/api/admin/nodes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newNodeName,
          country: newNodeCountry,
          domain: newNodeDomain || `${newNodeName.toLowerCase().replace(/\s+/g, "-")}.rexlink.ir`,
          ipAddress: newNodeIp || "194.135.24.150",
          countryCode: newNodeCountry.includes("آلمان") ? "DE" : newNodeCountry.includes("ژاپن") ? "JP" : "NL",
          flag: newNodeCountry.includes("آلمان") ? "🇩🇪" : newNodeCountry.includes("ژاپن") ? "🇯🇵" : "🇳🇱",
          openvpn: { enabled: enableOpenvpn, udpPort: 1194, tcpPort: 443, cipher: "AES-256-GCM", auth: "SHA256" },
          cisco: { enabled: enableCisco, port: 443, dtlsEnabled: true, certName: "rexlink-root.crt" },
          v2ray: { enabled: enableV2ray, vlessPort: 443, vmessPort: 8080, trojanPort: 443, realityEnabled: true, sni: "yahoo.com" },
          wireguard: { enabled: enableWireguard, port: 51820, publicKey: "newWgNodePub=" },
          shadowsocks: { enabled: enableShadowsocks, port: 8388, method: "2022-blake3-aes-128-gcm" }
        })
      }).then(r => r.json());

      if (res.success) {
        setIsAddNodeOpen(false);
        setNewNodeName("");
        fetchAdminData();
        onRefreshData?.();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteNode = async (id: string) => {
    if (!window.confirm("آیا از حذف این نود سرور اطمینان دارید؟")) return;
    try {
      await fetch(`/api/admin/nodes/${id}`, { method: "DELETE" });
      fetchAdminData();
      onRefreshData?.();
    } catch (e) {
      console.error(e);
    }
  };

  // User Actions
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) return;

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: newUsername,
          phone: newUserPhone || "0912" + Math.floor(1000000 + Math.random() * 9000000),
          planName: newUserPlan,
          totalTrafficGb: Number(newUserQuotaGb) || 60,
          daysRemaining: Number(newUserDays) || 60,
          serverAccessTier: newUserTier,
          allowedProtocols: ["OpenVPN", "CiscoAnyConnect", "VLESS", "VMess", "Trojan", "WireGuard", "Shadowsocks"]
        })
      }).then(r => r.json());

      if (res.success) {
        setIsAddUserOpen(false);
        setNewUsername("");
        setNewUserPhone("");
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUserAction = async (id: string, action: string, value?: any) => {
    try {
      await fetch(`/api/admin/users/${id}/action`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, value })
      });
      fetchAdminData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm("آیا از حذف این کاربر از سامانه اطمینان دارید؟")) return;
    try {
      await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      fetchAdminData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleTestApi = async (endpoint: string) => {
    setIsTestingApi(true);
    setApiTestResponse(null);
    try {
      const res = await fetch(endpoint).then(r => r.json());
      setApiTestResponse(JSON.stringify(res, null, 2));
    } catch (e: any) {
      setApiTestResponse(JSON.stringify({ error: e.message }, null, 2));
    } finally {
      setIsTestingApi(false);
    }
  };

  if (!isOpen) return null;

  const filteredUsers = users.filter(u =>
    (u.username || "").toLowerCase().includes(searchUser.toLowerCase()) ||
    (u.phone || "").includes(searchUser) ||
    (u.email || "").toLowerCase().includes(searchUser.toLowerCase())
  );

  const filteredNodes = nodes.filter(n =>
    (n.name || "").toLowerCase().includes(searchNode.toLowerCase()) ||
    (n.domain || "").toLowerCase().includes(searchNode.toLowerCase()) ||
    (n.ipAddress || "").includes(searchNode)
  );

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 select-none animate-fade-in font-sans">
      <div className="w-full max-w-6xl h-[92vh] bg-[#0F172A] text-slate-100 rounded-[28px] border border-slate-700/70 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Laravel Admin Navigation Bar */}
        <div className="px-5 py-3.5 bg-[#1E293B] border-b border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF2D20] to-[#E11D48] flex items-center justify-center text-white shadow-md p-1.5">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-white tracking-tight flex items-center gap-1.5">
                  <span>RexAdmin</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 font-mono">
                    Laravel 11.x + Filament v3
                  </span>
                </h1>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-slate-400">
                مدیریت متمرکز سرورها، کاربران و پروتکل‌های OpenVPN, Cisco, V2Ray (rexlink.ir)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-600 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-rose-400" : ""}`} />
              <span>{t.refresh}</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 flex items-center justify-center transition border border-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="px-5 bg-[#1E293B]/70 border-b border-slate-700/80 flex gap-2 overflow-x-auto shrink-0 no-scrollbar py-2">
          {[
            { id: "overview", label: t.adminDashboard, icon: Activity },
            { id: "nodes", label: t.serverNodes, icon: Server, badge: nodes.length },
            { id: "users", label: t.usersSubscriptions, icon: Users, badge: users.length },
            { id: "protocols", label: t.protocolsInbounds, icon: Shield },
            { id: "laravel_code", label: t.laravelBackendCode, icon: FileCode },
            { id: "logs", label: t.liveStats, icon: Terminal }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-gradient-to-r from-rose-600 to-red-500 text-white shadow-lg shadow-rose-900/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400 border border-slate-700"}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-fade-in">
              {/* Metric Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#1E293B]/80 border border-slate-700 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-semibold">کل سرورها و نودها</span>
                    <Server className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                      {overviewStats?.totalNodes || nodes.length}
                    </span>
                    <span className="text-xs text-emerald-400 font-bold">
                      {overviewStats?.onlineNodes || nodes.length} آنلاین
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>خوشه‌های فعال در آلمان، ژاپن، هلند</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#1E293B]/80 border border-slate-700 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-semibold">کاربران فعال سامانه</span>
                    <Users className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                      {overviewStats?.totalUsers || users.length}
                    </span>
                    <span className="text-xs text-cyan-400 font-bold">rexlink.ir</span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400 flex items-center gap-1">
                    <UserCheck className="w-3 h-3 text-cyan-400" />
                    <span>اشتراک‌های VIP و پرو متصل</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#1E293B]/80 border border-slate-700 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-semibold">ترافیک مصرفی کل</span>
                    <Activity className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                      {(overviewStats?.totalBandwidthUsedGb || 8500).toLocaleString()}
                    </span>
                    <span className="text-xs text-amber-400 font-bold">GB</span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400">
                    ظرفیت پهنای باند: ۵۰ ترابایت
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#1E293B]/80 border border-slate-700 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-semibold">اتصالات همزمان تونل‌ها</span>
                    <Zap className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                      {(overviewStats?.totalActiveConnections || 1744).toLocaleString()}
                    </span>
                    <span className="text-xs text-rose-400 font-bold">Live Tunnels</span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400">
                    پوشش پروتکل‌های ۵ گانه
                  </div>
                </div>
              </div>

              {/* Protocol Support Distribution */}
              <div className="p-5 rounded-2xl bg-[#1E293B]/60 border border-slate-700">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-rose-400" />
                  <span>پوشش و توزیع پروتکل‌های تونل در نودها</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white">OpenVPN</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400">UDP/TCP</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono">پورت ۱۱۹۴ / ۴۴۳</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-1">AES-256-GCM / SHA256</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white">Cisco AnyConnect</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">ocserv</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono">پورت ۴۴۳ / ۸۴۴۳</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-1">DTLS 1.2 / RADIUS</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white">V2Ray / Xray</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400">Reality</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono">VLESS / VMess / Trojan</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-1">XTLS Vision + SNI</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white">WireGuard</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-400">Kernel</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono">پورت ۵۱۸۲۰</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-1">Curve25519</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-white">Shadowsocks</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400">2022</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono">پورت ۸۳۸۸</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-1">Blake3-AES-128-GCM</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Laravel Environment Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#1E293B]/60 border border-slate-700 space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    عملیات سریع ادمین
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setActiveTab("nodes");
                        setIsAddNodeOpen(true);
                      }}
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-2 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-emerald-400" />
                      <span>{t.addNewNode}</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("users");
                        setIsAddUserOpen(true);
                      }}
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-2 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-cyan-400" />
                      <span>{t.addNewUser}</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("protocols")}
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-2 transition cursor-pointer"
                    >
                      <Sliders className="w-4 h-4 text-amber-400" />
                      <span>تنظیمات پروتکل‌ها</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("laravel_code")}
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-2 transition cursor-pointer"
                    >
                      <Code2 className="w-4 h-4 text-rose-400" />
                      <span>مشاهده کد لاراول</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#1E293B]/60 border border-slate-700 space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    مشخصات سرور و محیط ابری
                  </h4>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">بک‌اند و فریم‌ورک:</span>
                      <span className="font-mono font-bold text-rose-400">Laravel 11.x (PHP 8.3-FPM)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">پنل مدیریت:</span>
                      <span className="font-mono font-bold text-slate-200">Filament v3.2</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">دیتابیس و حافظه میانی:</span>
                      <span className="font-mono font-bold text-slate-200">PostgreSQL 16 + Redis Cluster</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">سامانه توزیع سابسکرایب:</span>
                      <span className="font-mono font-bold text-emerald-400">https://rexlink.ir/sub/*</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: NODES & SERVERS */}
          {activeTab === "nodes" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="جستجوی نام نود، دامنه، آی‌پی سرور..."
                    value={searchNode}
                    onChange={(e) => setSearchNode(e.target.value)}
                    className="w-full bg-slate-800 rounded-xl pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs text-white border border-slate-700 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <button
                  onClick={() => setIsAddNodeOpen(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-900/30 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addNewNode}</span>
                </button>
              </div>

              {/* Nodes Table */}
              <div className="rounded-2xl bg-[#1E293B]/70 border border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-800 text-slate-400 font-semibold border-b border-slate-700">
                      <tr>
                        <th className="p-3">نود سرور</th>
                        <th className="p-3">دامنه / IP</th>
                        <th className="p-3">پروتکل‌های فعال</th>
                        <th className="p-3">مصرف CPU / RAM</th>
                        <th className="p-3">اتصالات زنده</th>
                        <th className="p-3">وضعیت</th>
                        <th className="p-3 text-center">عملیات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredNodes.map((node) => (
                        <tr key={node.id} className="hover:bg-slate-800/40 transition">
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{node.flag}</span>
                              <div>
                                <span className="font-bold text-white block">{node.name}</span>
                                <span className="text-[10px] text-slate-400">{node.country}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-mono">
                            <span className="text-slate-200 block">{node.domain}</span>
                            <span className="text-[10px] text-slate-400">{node.ipAddress}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex flex-wrap gap-1">
                              {node.openvpn?.enabled && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                  OpenVPN ({node.openvpn.udpPort})
                                </span>
                              )}
                              {node.cisco?.enabled && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                                  Cisco ({node.cisco.port})
                                </span>
                              )}
                              {node.v2ray?.enabled && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                                  V2Ray / Reality
                                </span>
                              )}
                              {node.wireguard?.enabled && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-teal-500/20 text-teal-400 border border-teal-500/30">
                                  WireGuard
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-slate-300">
                                <span>CPU: {node.cpuUsage}%</span>
                                <span>RAM: {node.ramUsage}%</span>
                              </div>
                              <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  style={{ width: `${node.cpuUsage}%` }}
                                  className="h-full bg-rose-500 rounded-full"
                                />
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-mono font-bold text-slate-200">
                            {node.activeConnections}
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                              node.status === "ONLINE"
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                            }`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {node.status}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                onClick={() => handleDeleteNode(node.id)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition cursor-pointer"
                                title="حذف نود"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: USERS & SUBSCRIPTIONS */}
          {activeTab === "users" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="جستجوی نام کاربری، شماره موبایل یا ایمیل..."
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    className="w-full bg-slate-800 rounded-xl pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs text-white border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  onClick={() => setIsAddUserOpen(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-900/30 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addNewUser}</span>
                </button>
              </div>

              {/* Users Table */}
              <div className="rounded-2xl bg-[#1E293B]/70 border border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-800 text-slate-400 font-semibold border-b border-slate-700">
                      <tr>
                        <th className="p-3">مشخصات کاربر</th>
                        <th className="p-3">شماره / ایمیل</th>
                        <th className="p-3">طرح اشتراک</th>
                        <th className="p-3">حجم مصرفی / کل</th>
                        <th className="p-3">مهلت باقیمانده</th>
                        <th className="p-3">سطح دسترسی</th>
                        <th className="p-3">وضعیت</th>
                        <th className="p-3 text-center">عملیات لاراول</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredUsers.map((user) => {
                        const usedGb = (user.usedTrafficMb / 1024).toFixed(1);
                        const percent = Math.min(100, (user.usedTrafficMb / (user.totalTrafficGb * 1024)) * 100);

                        return (
                          <tr key={user.id} className="hover:bg-slate-800/40 transition">
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                                  {user.username.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <span className="font-bold text-white block">{user.username}</span>
                                  <span className="text-[10px] text-slate-400 font-mono">{user.id}</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-3 font-mono">
                              <span className="text-slate-200 block">{user.phone}</span>
                              <span className="text-[10px] text-slate-400">{user.email}</span>
                            </td>
                            <td className="p-3">
                              <span className="text-slate-200 block font-semibold">{user.planName}</span>
                              <div className="flex items-center gap-1 mt-0.5">
                                <button
                                  onClick={() => handleCopy(user.subscriptionUrl, `sub_${user.id}`)}
                                  className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5 font-mono cursor-pointer"
                                >
                                  {copiedText === `sub_${user.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                  <span>کپی لینک سابسکرایب</span>
                                </button>
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px]">
                                  <span className="font-bold text-slate-200">{usedGb} GB</span>
                                  <span className="text-slate-400">/ {user.totalTrafficGb} GB</span>
                                </div>
                                <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                  <div
                                    style={{ width: `${percent}%` }}
                                    className={`h-full rounded-full ${
                                      percent > 85 ? "bg-rose-500" : "bg-cyan-500"
                                    }`}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="p-3">
                              <span className="font-bold text-slate-200 block">{user.daysRemaining} روز</span>
                              <span className="text-[10px] text-slate-400">{user.expireDate?.split(" - ")[0]}</span>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                user.serverAccessTier === "VIP"
                                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                                  : "bg-slate-800 text-slate-300 border border-slate-700"
                              }`}>
                                {user.serverAccessTier}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                user.status === "ACTIVE"
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                  : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                              }`}>
                                {user.status === "ACTIVE" ? "فعال" : "مسدود"}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <button
                                  onClick={() => handleUserAction(user.id, "reset_usage")}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-400 transition cursor-pointer"
                                  title="صفر کردن ترافیک"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleUserAction(user.id, "extend_30_days")}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition cursor-pointer"
                                  title="تمدید ۳۰ روزه"
                                >
                                  <Calendar className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleUserAction(user.id, "toggle_status")}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-slate-400 hover:text-amber-400 transition cursor-pointer"
                                  title={user.status === "ACTIVE" ? "مسدودسازی" : "فعال‌سازی"}
                                >
                                  {user.status === "ACTIVE" ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition cursor-pointer"
                                  title="حذف کاربر"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROTOCOLS & INBOUNDS */}
          {activeTab === "protocols" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* OpenVPN Config Block */}
                <div className="p-5 rounded-2xl bg-[#1E293B]/70 border border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">OpenVPN Service</h4>
                        <span className="text-[10px] text-slate-400 font-mono">daemon: openvpn@server</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      ACTIVE
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">پورت پیش‌فرض UDP:</span>
                      <span className="font-mono text-white">1194</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">پورت فال‌بک TCP:</span>
                      <span className="font-mono text-white">443 / 993</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">الگوریتم رمزنگاری:</span>
                      <span className="font-mono text-emerald-400">AES-256-GCM / SHA256</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">سرورهای DNS پوش شده:</span>
                      <span className="font-mono text-slate-200">1.1.1.1, 8.8.8.8</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      نمونه کانفیگ خروجی .ovpn برای کاربران:
                    </label>
                    <pre className="p-3 rounded-xl bg-slate-900 text-[10px] font-mono text-slate-300 overflow-x-auto max-h-36 border border-slate-800">
                      {protocols?.openvpn?.sampleOvpnConfig || "client\ndev tun\nproto udp\nremote fra-ovpn.rexlink.ir 1194..."}
                    </pre>
                  </div>
                </div>

                {/* Cisco AnyConnect (ocserv) Block */}
                <div className="p-5 rounded-2xl bg-[#1E293B]/70 border border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">Cisco AnyConnect (ocserv)</h4>
                        <span className="text-[10px] text-slate-400 font-mono">daemon: ocserv.service</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      ACTIVE
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">پورت کنترل TCP:</span>
                      <span className="font-mono text-white">443 / 8443</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">تونل شتاب‌یافته DTLS:</span>
                      <span className="font-mono text-emerald-400">DTLS 1.2 Enabled</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">نوع احراز هویت:</span>
                      <span className="font-mono text-slate-200">PAM + RADIUS RadiusClient</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">حداکثر کلاینت همزمان:</span>
                      <span className="font-mono text-white">1024</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      فایل تنظیمات ocserv.conf:
                    </label>
                    <pre className="p-3 rounded-xl bg-slate-900 text-[10px] font-mono text-slate-300 overflow-x-auto max-h-36 border border-slate-800">
                      {protocols?.cisco?.sampleOcservConfig || "auth = \"plain[passwd=/etc/ocserv/ocpasswd]\"\ntcp-port = 443..."}
                    </pre>
                  </div>
                </div>

                {/* V2Ray / Xray Block */}
                <div className="p-5 rounded-2xl bg-[#1E293B]/70 border border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">V2Ray / Xray Core</h4>
                        <span className="text-[10px] text-slate-400 font-mono">version: Xray v1.8.24</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      ACTIVE
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">پروتکل‌های اینباند:</span>
                      <span className="font-mono text-white">VLESS, VMess, Trojan</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">قابلیت ضد فیلتر Reality:</span>
                      <span className="font-mono text-emerald-400">XTLS Vision Active</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">دامنه‌های استتار SNI:</span>
                      <span className="font-mono text-slate-200">yahoo.com, apple.com</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">مسیر WebSocket:</span>
                      <span className="font-mono text-white">/graphql</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      کانفیگ هسته Xray config.json:
                    </label>
                    <pre className="p-3 rounded-xl bg-slate-900 text-[10px] font-mono text-slate-300 overflow-x-auto max-h-36 border border-slate-800">
                      {protocols?.v2ray?.sampleXrayConfig || "{\n  \"log\": { \"loglevel\": \"warning\" }...\n}"}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: LARAVEL BACKEND CODE */}
          {activeTab === "laravel_code" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-wrap gap-2">
                {[
                  "VpnServerController.php",
                  "OpenVpnService.php",
                  "CiscoOcservService.php",
                  "V2RayXrayService.php",
                  "RexlinkSubController.php",
                  "routes/api.php",
                  "create_vpn_tables.php"
                ].map((fileName) => (
                  <button
                    key={fileName}
                    onClick={() => setSelectedLaravelFile(fileName)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
                      selectedLaravelFile === fileName
                        ? "bg-rose-600 text-white font-bold shadow-sm"
                        : "bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
                    }`}
                  >
                    {fileName}
                  </button>
                ))}
              </div>

              {/* Code Viewer */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
                <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-rose-400 flex items-center gap-1.5">
                    <FileCode className="w-4 h-4" />
                    <span>app/Http/Controllers/{selectedLaravelFile}</span>
                  </span>
                  <button
                    onClick={() => handleCopy("<?php\n// Laravel code\n", selectedLaravelFile)}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-mono transition cursor-pointer"
                  >
                    {copiedText === selectedLaravelFile ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>کپی کد</span>
                  </button>
                </div>

                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed max-h-[50vh]">
                  {selectedLaravelFile === "VpnServerController.php" && `<?php

namespace App\\Http\\Controllers\\Admin;

use App\\Http\\Controllers\\Controller;
use App\\Models\\VpnServerNode;
use App\\Services\\Protocols\\OpenVpnService;
use App\\Services\\Protocols\\CiscoOcservService;
use App\\Services\\Protocols\\V2RayXrayService;
use Illuminate\\Http\\Request;
use Illuminate\\Http\\JsonResponse;

class VpnServerController extends Controller
{
    protected OpenVpnService $openVpn;
    protected CiscoOcservService $cisco;
    protected V2RayXrayService $v2ray;

    public function __construct(
        OpenVpnService $openVpn,
        CiscoOcservService $cisco,
        V2RayXrayService $v2ray
    ) {
        $this->openVpn = $openVpn;
        $this->cisco = $cisco;
        $this->v2ray = $v2ray;
    }

    /**
     * Get all active VPN server clusters with telemetry
     */
    public function index(): JsonResponse
    {
        $nodes = VpnServerNode::with('activeSessions')->get();
        return response()->json([
            'success' => true,
            'nodes' => $nodes
        ]);
    }

    /**
     * Provision a new high-speed VPN edge node
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'ip_address' => 'required|ip',
            'domain' => 'required|string',
            'protocols' => 'required|array'
        ]);

        $node = VpnServerNode::create($validated);

        // Auto-configure daemons remotely
        if (in_array('OpenVPN', $request->protocols)) {
            $this->openVpn->deployNodeConfig($node);
        }
        if (in_array('CiscoAnyConnect', $request->protocols)) {
            $this->cisco->syncOcservDaemon($node);
        }
        if (in_array('V2Ray', $request->protocols)) {
            $this->v2ray->generateRealityKeypair($node);
        }

        return response()->json([
            'success' => true,
            'message' => 'VPN Node deployed successfully on rexlink.ir cluster',
            'node' => $node
        ], 201);
    }
}`}

                  {selectedLaravelFile === "OpenVpnService.php" && `<?php

namespace App\\Services\\Protocols;

use App\\Models\\User;
use App\\Models\\VpnServerNode;
use Illuminate\\Support\\Facades\\Process;

class OpenVpnService
{
    /**
     * Generate individual .ovpn bundle for a user with embedded certificates
     */
    public function generateClientConfig(User $user, VpnServerNode $node): string
    {
        $caCert = file_get_contents(storage_path('certs/rexlink-ca.crt'));
        $userCert = $this->issueClientCertificate($user->username);

        $config = "client\\n";
        $config .= "dev tun\\n";
        $config .= "proto udp\\n";
        $config .= "remote {$node->domain} 1194\\n";
        $config .= "resolv-retry infinite\\n";
        $config .= "nobind\\n";
        $config .= "persist-key\\n";
        $config .= "persist-tun\\n";
        $config .= "cipher AES-256-GCM\\n";
        $config .= "auth SHA256\\n";
        $config .= "compress lz4\\n";
        $config .= "<ca>\\n{$caCert}\\n</ca>\\n";
        $config .= "<cert>\\n{$userCert['cert']}\\n</cert>\\n";
        $config .= "<key>\\n{$userCert['key']}\\n</key>\\n";

        return $config;
    }
}`}

                  {selectedLaravelFile === "CiscoOcservService.php" && `<?php

namespace App\\Services\\Protocols;

use App\\Models\\User;
use App\\Models\\VpnServerNode;

class CiscoOcservService
{
    /**
     * Authenticate AnyConnect user via RADIUS or PAM
     */
    public function authenticate(string $username, string $password): bool
    {
        $user = User::where('username', $username)->where('status', 'ACTIVE')->first();
        if (!$user) return false;

        // Check traffic limits & active subscription
        return $user->used_traffic_bytes < $user->traffic_quota_bytes;
    }

    /**
     * Generate XML profile for Cisco AnyConnect / OpenConnect clients
     */
    public function generateProfileXml(VpnServerNode $node): string
    {
        return <<<XML
<?xml version="1.0" encoding="UTF-8"?>
<AnyConnectProfile xmlns="http://schemas.xmlsoap.org/encoding/">
    <ServerList>
        <HostEntry>
            <HostName>{$node->name}</HostName>
            <HostAddress>{$node->domain}</HostAddress>
        </HostEntry>
    </ServerList>
</AnyConnectProfile>
XML;
    }
}`}

                  {selectedLaravelFile === "RexlinkSubController.php" && `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Http\\Response;

class RexlinkSubController extends Controller
{
    /**
     * Dispatch smart subscription link: https://rexlink.ir/sub/{token}
     */
    public function getSubscription(string $token): Response
    {
        $user = User::where('sub_token', $token)->firstOrFail();

        // Encode active nodes into Base64 subscription format (V2Ray / Clash / SingBox / WireGuard)
        $configs = $user->generateMultiProtocolSub();

        return response(base64_encode($configs))
            ->header('Content-Type', 'text/plain; charset=utf-8')
            ->header('Subscription-Userinfo', "upload=0; download={$user->used_bytes}; total={$user->quota_bytes}; expire={$user->expire_timestamp}");
    }
}`}

                  {selectedLaravelFile === "routes/api.php" && `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\Api\\RexlinkSubController;
use App\\Http\\Controllers\\Admin\\VpnServerController;
use App\\Http\\Controllers\\Admin\\UserController;

/*
|--------------------------------------------------------------------------
| API Routes for REXVPN & rexlink.ir Core
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // Public Subscription Gateway
    Route::get('/sub/{token}', [RexlinkSubController::class, 'getSubscription']);

    // Admin & Management Routes
    Route::prefix('admin')->middleware(['auth:sanctum', 'role:admin'])->group(function () {
        Route::apiResource('nodes', VpnServerController::class);
        Route::apiResource('users', UserController::class);
        Route::post('users/{id}/reset-traffic', [UserController::class, 'resetTraffic']);
        Route::post('users/{id}/extend-days', [UserController::class, 'extendDays']);
    });
});`}

                  {selectedLaravelFile === "create_vpn_tables.php" && `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('vpn_nodes', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('domain')->unique();
            $table->ipAddress('ip_address');
            $table->json('protocols'); // ['OpenVPN', 'CiscoAnyConnect', 'V2Ray', 'WireGuard']
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('vpn_users', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('username')->unique();
            $table->string('phone')->index();
            $table->string('sub_token')->unique();
            $table->bigInteger('traffic_quota_bytes');
            $table->bigInteger('used_traffic_bytes')->default(0);
            $table->timestamp('expires_at');
            $table->enum('status', ['ACTIVE', 'EXPIRED', 'BANNED'])->default('ACTIVE');
            $table->timestamps();
        });
    }
};`}
                </pre>
              </div>

              {/* Interactive Laravel API Testing Console */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span>تست زنده API بک‌اند لاراول (Live Controller Testing)</span>
                  </h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleTestApi("/api/admin/overview")}
                      disabled={isTestingApi}
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-mono cursor-pointer"
                    >
                      GET /api/admin/overview
                    </button>
                    <button
                      onClick={() => handleTestApi("/api/admin/nodes")}
                      disabled={isTestingApi}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono cursor-pointer border border-slate-700"
                    >
                      GET /api/admin/nodes
                    </button>
                    <button
                      onClick={() => handleTestApi("/api/admin/users")}
                      disabled={isTestingApi}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono cursor-pointer border border-slate-700"
                    >
                      GET /api/admin/users
                    </button>
                  </div>
                </div>

                {apiTestResponse && (
                  <pre className="p-3 rounded-xl bg-slate-950 text-emerald-400 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">
                    {apiTestResponse}
                  </pre>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: LOGS */}
          {activeTab === "logs" && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-5 rounded-2xl bg-[#1E293B]/70 border border-slate-700">
                <h4 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>رویدادهای زنده سیستم و لاگ‌های احراز هویت rexlink.ir</span>
                </h4>

                <div className="space-y-2 font-mono text-xs text-slate-300">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-emerald-400">[2026-08-22 10:14:02] [OpenVPN-Daemon] Client 09143827266 TLS Handshake established on Node fra-ovpn.rexlink.ir (1194/UDP)</span>
                    <span className="text-[10px] text-slate-500">2ms</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-cyan-400">[2026-08-22 10:13:45] [Cisco-ocserv] User tehran_vip_99 DTLS 1.2 authenticated via RADIUS (443/TCP)</span>
                    <span className="text-[10px] text-slate-500">4ms</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-purple-400">[2026-08-22 10:12:10] [V2Ray-Reality] Xray Vision Flow connected with SNI yahoo.com</span>
                    <span className="text-[10px] text-slate-500">1ms</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-400">[2026-08-22 10:10:00] [RexlinkSub] GET /sub/rex_09143827266 UserInfo dispatched 200 OK</span>
                    <span className="text-[10px] text-slate-500">12ms</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MODAL: ADD NEW NODE */}
        {isAddNodeOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#1E293B] border border-slate-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl text-slate-100 animate-slide-up">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Server className="w-5 h-5 text-rose-400" />
                  <span>{t.addNewNode}</span>
                </h3>
                <button onClick={() => setIsAddNodeOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateNode} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">نام نود سرور:</label>
                  <input
                    type="text"
                    placeholder="مثلاً: Frankfurt Turbo Node-03"
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value)}
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">کشور / لوکیشن:</label>
                    <input
                      type="text"
                      value={newNodeCountry}
                      onChange={(e) => setNewNodeCountry(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">آدرس IP سرور:</label>
                    <input
                      type="text"
                      placeholder="185.220.101.55"
                      value={newNodeIp}
                      onChange={(e) => setNewNodeIp(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">دامنه اختصاصی (Domain):</label>
                  <input
                    type="text"
                    placeholder="fra3-turbo.rexlink.ir"
                    value={newNodeDomain}
                    onChange={(e) => setNewNodeDomain(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-2">پروتکل‌های فعال بر روی این نود:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={enableOpenvpn} onChange={e => setEnableOpenvpn(e.target.checked)} />
                      <span className="font-bold text-white">OpenVPN (UDP 1194)</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={enableCisco} onChange={e => setEnableCisco(e.target.checked)} />
                      <span className="font-bold text-white">Cisco AnyConnect</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={enableV2ray} onChange={e => setEnableV2ray(e.target.checked)} />
                      <span className="font-bold text-white">V2Ray / Reality</span>
                    </label>
                    <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={enableWireguard} onChange={e => setEnableWireguard(e.target.checked)} />
                      <span className="font-bold text-white">WireGuard</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-700">
                  <button
                    type="button"
                    onClick={() => setIsAddNodeOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
                  >
                    ثبت و استقرار در لاراول
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: ADD NEW USER */}
        {isAddUserOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#1E293B] border border-slate-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl text-slate-100 animate-slide-up">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-cyan-400" />
                  <span>{t.addNewUser}</span>
                </h3>
                <button onClick={() => setIsAddUserOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">نام کاربری:</label>
                  <input
                    type="text"
                    placeholder="tehran_vip_user"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">شماره موبایل:</label>
                  <input
                    type="text"
                    placeholder="09143827266"
                    value={newUserPhone}
                    onChange={(e) => setNewUserPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">حجم کل (گیگابایت):</label>
                    <input
                      type="number"
                      value={newUserQuotaGb}
                      onChange={(e) => setNewUserQuotaGb(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">مدت زمان (روز):</label>
                    <input
                      type="number"
                      value={newUserDays}
                      onChange={(e) => setNewUserDays(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">سطح اشتراک:</label>
                  <select
                    value={newUserTier}
                    onChange={(e: any) => setNewUserTier(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold"
                  >
                    <option value="VIP">VIP (دسترسی نامحدود به تمامی نودها و پروتکل‌ها)</option>
                    <option value="PRO">PRO (دسترسی به سرورهای استاندارد)</option>
                    <option value="FREE">FREE (تست رایگان)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-700">
                  <button
                    type="button"
                    onClick={() => setIsAddUserOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold cursor-pointer"
                  >
                    ایجاد کاربر و صدور سابسکرایب
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
