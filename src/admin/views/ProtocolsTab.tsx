import React, { useState } from "react";
import {
  Zap,
  Shield,
  Activity,
  CheckCircle2,
  Copy,
  Check,
  RotateCw,
  Terminal,
  Save,
  Key,
  Layers
} from "lucide-react";

interface ProtocolsTabProps {
  theme: "light" | "dark";
}

export const ProtocolsTab: React.FC<ProtocolsTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [activeProto, setActiveProto] = useState<"v2ray" | "cisco" | "wireguard" | "openvpn">("v2ray");
  const [copied, setCopied] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const sampleConfigs = {
    v2ray: `// Xray-Core Reality Server Configuration (v1.8.24)
{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "port": 443,
      "protocol": "vless",
      "settings": {
        "clients": [
          {
            "id": "e4b6c8a2-11ef-4a92-91e8-78c9d0123456",
            "flow": "xtls-rprx-vision"
          }
        ],
        "decryption": "none"
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "show": false,
          "dest": "www.microsoft.com:443",
          "xver": 0,
          "serverNames": [
            "www.microsoft.com",
            "learn.microsoft.com"
          ],
          "privateKey": "uO591a_EXAMPLE_REALITY_PRIVATE_KEY_HERE=",
          "shortIds": [
            "16",
            "a1b2c3d4"
          ]
        }
      },
      "sniffing": {
        "enabled": true,
        "destOverride": ["http", "tls", "quic"]
      }
    }
  ]
}`,
    cisco: `# Cisco AnyConnect (OpenConnect ocserv) Configuration
# /etc/ocserv/ocserv.conf
auth = "plain[passwd=/etc/ocserv/ocpasswd]"
tcp-port = 4433
udp-port = 4433
run-as-user = ocserv
run-as-group = ocserv
net-priority = 6
default-domain = rexlink.net
ipv4-network = 192.168.100.0/24
dns = 1.1.1.1
dns = 8.8.8.8
server-cert = /etc/ssl/certs/rexlink-server.crt
server-key = /etc/ssl/private/rexlink-server.key
cisco-client-compat = true
dtls-legacy = true
try-mtu-discovery = true
idle-timeout = 1200
mobile-idle-timeout = 2400
max-same-clients = 2
max-clients = 1024`,
    wireguard: `[Interface]
# Server WireGuard High-Performance Tunnel
Address = 10.66.66.1/24
ListenPort = 51820
PrivateKey = yAnz...EXAMPLE_WIREGUARD_PRIVATE_KEY...=
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE
SaveConfig = true

[Peer]
# Peer 1 (VIP User)
PublicKey = 3X8...EXAMPLE_PEER_PUBLIC_KEY...=
AllowedIPs = 10.66.66.2/32`,
    openvpn: `# OpenVPN 2.6 Server Configuration
port 1194
proto udp
dev tun
ca /etc/openvpn/ca.crt
cert /etc/openvpn/server.crt
key /etc/openvpn/server.key
dh /etc/openvpn/dh.pem
server 10.8.0.0 255.255.255.0
push "redirect-gateway def1 bypass-dhcp"
push "dhcp-option DNS 1.1.1.1"
push "dhcp-option DNS 8.8.8.8"
keepalive 10 120
cipher AES-256-GCM
auth SHA256
user nobody
group nogroup
persist-key
persist-tun
status /var/log/openvpn-status.log
verb 3`
  };

  const [currentConfig, setCurrentConfig] = useState(sampleConfigs.v2ray);

  const handleSelectProto = (proto: "v2ray" | "cisco" | "wireguard" | "openvpn") => {
    setActiveProto(proto);
    setCurrentConfig(sampleConfigs[proto]);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentConfig);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyConfig = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setAlertMsg(`هسته ${activeProto.toUpperCase()} با موفقیت ری‌لود شد.`);
      setTimeout(() => setAlertMsg(null), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {alertMsg && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{alertMsg}</span>
          </div>
          <span className="text-[10px] text-emerald-100">هسته بروز شد</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span>پیکربندی هسته پروتکل‌های تونلینگ (Daemon Core Engine)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            ویرایش مستقیم فایل‌های کانفیگ دیمن‌های Xray Reality، Cisco ocserv، WireGuard و OpenVPN
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isDark
                ? "bg-[#181230] border-purple-900/40 text-slate-300 hover:text-white"
                : "bg-white border-slate-200 text-slate-700"
            }`}
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "کپی شد" : "کپی فایل کانفیگ"}</span>
          </button>

          <button
            onClick={handleApplyConfig}
            disabled={isApplying}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-600/25 active:scale-95 transition-all cursor-pointer"
          >
            <RotateCw className={`w-4 h-4 ${isApplying ? "animate-spin" : ""}`} />
            <span>{isApplying ? "بارگذاری مجدد..." : "ری‌لود و اعمال بر سرورها"}</span>
          </button>
        </div>
      </div>

      {/* Protocol selector tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleSelectProto("v2ray")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeProto === "v2ray"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
              : isDark
              ? "bg-[#140F28] text-slate-400 hover:text-white border border-purple-900/20"
              : "bg-slate-100 text-slate-700 border border-slate-200"
          }`}
        >
          <Zap className="w-4 h-4 text-purple-300" />
          <span>Xray VLESS Reality (XTLS-Vision)</span>
        </button>

        <button
          onClick={() => handleSelectProto("cisco")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeProto === "cisco"
              ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/30"
              : isDark
              ? "bg-[#140F28] text-slate-400 hover:text-white border border-purple-900/20"
              : "bg-slate-100 text-slate-700 border border-slate-200"
          }`}
        >
          <Shield className="w-4 h-4 text-cyan-300" />
          <span>Cisco AnyConnect (ocserv SSL)</span>
        </button>

        <button
          onClick={() => handleSelectProto("wireguard")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeProto === "wireguard"
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
              : isDark
              ? "bg-[#140F28] text-slate-400 hover:text-white border border-purple-900/20"
              : "bg-slate-100 text-slate-700 border border-slate-200"
          }`}
        >
          <Activity className="w-4 h-4 text-emerald-300" />
          <span>WireGuard Interface (wg0)</span>
        </button>

        <button
          onClick={() => handleSelectProto("openvpn")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeProto === "openvpn"
              ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
              : isDark
              ? "bg-[#140F28] text-slate-400 hover:text-white border border-purple-900/20"
              : "bg-slate-100 text-slate-700 border border-slate-200"
          }`}
        >
          <Layers className="w-4 h-4 text-amber-300" />
          <span>OpenVPN 2.6 UDP</span>
        </button>
      </div>

      {/* Code Editor Frame */}
      <div
        className={`rounded-[24px] border overflow-hidden ${
          isDark
            ? "bg-[#0B0818] border-purple-900/40 text-purple-100"
            : "bg-slate-900 border-slate-800 text-slate-100"
        }`}
      >
        <div className="px-4 py-3 bg-[#110D24] border-b border-purple-900/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ms-2 font-mono text-[11px] text-slate-400">
              {activeProto === "v2ray"
                ? "/usr/local/etc/xray/config.json"
                : activeProto === "cisco"
                ? "/etc/ocserv/ocserv.conf"
                : activeProto === "wireguard"
                ? "/etc/wireguard/wg0.conf"
                : "/etc/openvpn/server.conf"}
            </span>
          </div>

          <span className="text-[10px] font-mono text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/30">
            Read-Write Mode
          </span>
        </div>

        <textarea
          value={currentConfig}
          onChange={(e) => setCurrentConfig(e.target.value)}
          rows={16}
          className="w-full p-4 bg-transparent font-mono text-xs leading-relaxed outline-none resize-y text-start dir-ltr"
          spellCheck={false}
        />
      </div>
    </div>
  );
};
