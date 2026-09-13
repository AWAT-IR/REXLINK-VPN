import React, { useState } from "react";
import { X, Copy, Check, QrCode, Download, ShieldCheck, Share2, Smartphone, Terminal, FileText } from "lucide-react";
import { Translations } from "../i18n";
import { UserProfile, VpnServer } from "../types";

interface SubscriptionExporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
  currentUser: UserProfile;
  servers: VpnServer[];
  t: Translations;
}

export const SubscriptionExporterModal: React.FC<SubscriptionExporterModalProps> = ({
  isOpen,
  onClose,
  theme = "dark",
  currentUser,
  servers,
  t
}) => {
  const isDark = theme === "dark";
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"sub" | "vless" | "clash" | "singbox">("sub");

  if (!isOpen) return null;

  const subUrl = `https://sub.rexlink.net/api/v1/client/subscribe?token=${currentUser.phone || "user"}_rex_${Math.random().toString(36).substring(2, 8)}`;
  const sampleVless = `vless://8532c58a-6b83-4903-b0ee-e27efadfb2bb@de.rexlink.ir:443?encryption=none&flow=xtls-rprx-vision&security=reality&sni=yahoo.com&fp=chrome&pbk=Z1A09B8F7D6E&sid=1a2b3c4d&type=tcp&headerType=none#RexLink-Germany-VIP`;
  
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clashConfigYaml = `# RexLink Commercial VPN Clash Meta Configuration
port: 7890
socks-port: 7891
allow-lan: false
mode: rule
log-level: info
ipv6: false

proxies:
  - name: "🇩🇪 RexLink Frankfurt VIP"
    type: vless
    server: de.rexlink.ir
    port: 443
    uuid: 8532c58a-6b83-4903-b0ee-e27efadfb2bb
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: yahoo.com
    reality-opts:
      public-key: Z1A09B8F7D6E
      short-id: 1a2b3c4d
    client-fingerprint: chrome

proxy-groups:
  - name: PROXY
    type: select
    proxies:
      - "🇩🇪 RexLink Frankfurt VIP"
      - DIRECT
`;

  const singboxJson = JSON.stringify(
    {
      log: { level: "info" },
      inbounds: [
        { type: "tun", tag: "tun-in", interface_name: "tun0", inet4_address: "172.19.0.1/30", auto_route: true, strict_route: true }
      ],
      outbounds: [
        {
          type: "vless",
          tag: "proxy-out",
          server: "de.rexlink.ir",
          server_port: 443,
          uuid: "8532c58a-6b83-4903-b0ee-e27efadfb2bb",
          flow: "xtls-rprx-vision",
          tls: {
            enabled: true,
            server_name: "yahoo.com",
            reality: { enabled: true, public_key: "Z1A09B8F7D6E", short_id: "1a2b3c4d" }
          }
        },
        { type: "direct", tag: "direct" }
      ]
    },
    null,
    2
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in select-none">
      <div
        className={`w-full max-w-lg rounded-[32px] p-6 border shadow-2xl overflow-hidden flex flex-col ${
          isDark
            ? "bg-[#130E26] border-purple-800/60 text-white"
            : "bg-white border-purple-100 text-slate-800"
        }`}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-purple-900/20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black">لینک سابسکریپشن و خروجی کانفیگ‌ها</h3>
              <p className="text-[11px] text-purple-300/70">
                RexLink Universal Subscription & Multi-Client Exporter
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 my-3 p-1 rounded-xl bg-purple-950/40 border border-purple-900/30 text-xs font-bold">
          <button
            onClick={() => setActiveTab("sub")}
            className={`flex-1 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === "sub" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            لینک هوشمند Sub
          </button>
          <button
            onClick={() => setActiveTab("vless")}
            className={`flex-1 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === "vless" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            VLESS Reality
          </button>
          <button
            onClick={() => setActiveTab("clash")}
            className={`flex-1 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === "clash" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            Clash Meta
          </button>
          <button
            onClick={() => setActiveTab("singbox")}
            className={`flex-1 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === "singbox" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            Sing-box
          </button>
        </div>

        {/* Tab 1: Universal Subscription URL */}
        {activeTab === "sub" && (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#1A1433] border border-purple-900/30 text-xs">
              <span className="block text-slate-400 text-[10px] mb-1 font-bold">
                لینک سابسکریپشن خودکار (پشتیبانی از V2rayNG, v2box, Streisand, Sing-box, NekoBox):
              </span>
              <div className="p-2.5 rounded-xl bg-black/40 font-mono text-[11px] text-purple-300 break-all select-all border border-purple-900/40">
                {subUrl}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleCopy(subUrl, "sub")}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copiedType === "sub" ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedType === "sub" ? "کپی شد!" : "کپی لینک سابسکریپشن"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: VLESS Reality Raw URI */}
        {activeTab === "vless" && (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#1A1433] border border-purple-900/30 text-xs">
              <span className="block text-slate-400 text-[10px] mb-1 font-bold">
                کانفیگ مستقیم VLESS Reality (XTLS-Vision):
              </span>
              <div className="p-2.5 rounded-xl bg-black/40 font-mono text-[11px] text-cyan-300 break-all select-all border border-purple-900/40 max-h-28 overflow-y-auto">
                {sampleVless}
              </div>
            </div>

            <button
              onClick={() => handleCopy(sampleVless, "vless")}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              {copiedType === "vless" ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copiedType === "vless" ? "کانفیگ کپی شد!" : "کپی کانفیگ VLESS"}</span>
            </button>
          </div>
        )}

        {/* Tab 3: Clash Meta YAML */}
        {activeTab === "clash" && (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#1A1433] border border-purple-900/30 text-xs">
              <span className="block text-slate-400 text-[10px] mb-1 font-bold">
                پیکربندی Clash Meta / Mihomo (YAML):
              </span>
              <pre className="p-2.5 rounded-xl bg-black/40 font-mono text-[10px] text-amber-200 overflow-x-auto max-h-32 border border-purple-900/40" dir="ltr">
                {clashConfigYaml}
              </pre>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleCopy(clashConfigYaml, "clash")}
                className="flex-1 py-2.5 rounded-xl border border-purple-800 hover:bg-white/5 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>کپی متن YAML</span>
              </button>
              <button
                onClick={() => handleDownloadFile(clashConfigYaml, "rexlink-clash-meta.yaml", "text/yaml")}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>دانلود فایل YAML</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Sing-box JSON */}
        {activeTab === "singbox" && (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#1A1433] border border-purple-900/30 text-xs">
              <span className="block text-slate-400 text-[10px] mb-1 font-bold">
                پیکربندی Sing-box Core (JSON):
              </span>
              <pre className="p-2.5 rounded-xl bg-black/40 font-mono text-[10px] text-emerald-300 overflow-x-auto max-h-32 border border-purple-900/40" dir="ltr">
                {singboxJson}
              </pre>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleCopy(singboxJson, "singbox")}
                className="flex-1 py-2.5 rounded-xl border border-purple-800 hover:bg-white/5 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>کپی متن JSON</span>
              </button>
              <button
                onClick={() => handleDownloadFile(singboxJson, "rexlink-singbox.json", "application/json")}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>دانلود فایل JSON</span>
              </button>
            </div>
          </div>
        )}

        {/* QR Code Quick View */}
        <div className="mt-3 p-3 rounded-2xl border border-purple-900/30 bg-[#16102D] flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
            {/* Simple Crisp SVG QR representation */}
            <svg viewBox="0 0 24 24" className="w-full h-full text-black fill-current">
              <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 0h4v2h-4v-2zm-4 0h2v4h-2v-4zm2 4h4v2h-4v-2zm2-2h2v2h-2v-2zm-6-2h2v2h-2v-2zm4 4h2v2h-2v-2z" />
            </svg>
          </div>
          <div className="text-xs">
            <span className="font-bold text-purple-200 block">اسکن آنی بارکد با تلفن همراه</span>
            <p className="text-[10px] text-slate-400 mt-0.5">
              دوربین گوشی یا اپلیکیشن V2RayNG/Sing-box را باز کنید و مستقیماً اسکن نمایید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
