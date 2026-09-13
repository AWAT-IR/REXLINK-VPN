import React, { useState } from "react";
import { X, Server, Globe, Shield, Zap, Activity } from "lucide-react";

interface AddNodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  theme: "light" | "dark";
}

export const AddNodeModal: React.FC<AddNodeModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  theme
}) => {
  const isDark = theme === "dark";
  const [name, setName] = useState("");
  const [country, setCountry] = useState("آلمان (فرانکفورت)");
  const [flag, setFlag] = useState("🇩🇪");
  const [ipAddress, setIpAddress] = useState("");
  const [domain, setDomain] = useState("");
  const [enableV2ray, setEnableV2ray] = useState(true);
  const [enableCisco, setEnableCisco] = useState(true);
  const [enableWireguard, setEnableWireguard] = useState(true);
  const [enableOpenvpn, setEnableOpenvpn] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const countryFlags: Record<string, string> = {
    "آلمان (فرانکفورت)": "🇩🇪",
    "هلند (آمستردام)": "🇳🇱",
    "فنلاند (هلسینکی)": "🇫🇮",
    "ترکیه (استانبول)": "🇹🇷",
    "فرانسه (پاریس)": "🇫🇷",
    "انگلیس (لندن)": "🇬🇧",
    "آمریکا (ویرجینیا)": "🇺🇸"
  };

  const handleCountryChange = (c: string) => {
    setCountry(c);
    setFlag(countryFlags[c] || "🌐");
    if (!name || Object.keys(countryFlags).some((k) => name.includes(k))) {
      setName(`سرور پرسرعت ${c}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !domain.trim()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name,
        country,
        flag,
        ipAddress: ipAddress || "185.143.22.45",
        domain,
        status: "ONLINE",
        cpuUsage: 18,
        ramUsage: 35,
        activeConnections: 0,
        v2ray: {
          enabled: enableV2ray,
          port: 443,
          uuid: "e4b6c8a2-11ef-4a92-91e8-" + Math.random().toString(36).substring(2, 10),
          sni: "www.microsoft.com"
        },
        cisco: {
          enabled: enableCisco,
          port: 4433
        },
        wireguard: {
          enabled: enableWireguard,
          port: 51820
        },
        openvpn: {
          enabled: enableOpenvpn,
          port: 1194
        }
      };

      const res = await fetch("/api/admin/nodes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
      <div
        className={`w-full max-w-lg rounded-[24px] p-6 border shadow-2xl ${
          isDark
            ? "bg-[#130E26] border-purple-800/50 text-white"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-900/20">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-black">افزودن نود سرور جدید به ناوگان</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold mb-1">کشور / لوکیشن سرور:</label>
            <select
              value={country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border font-bold outline-none cursor-pointer ${
                isDark
                  ? "bg-[#1C1635] border-purple-900/40 text-slate-200"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              {Object.keys(countryFlags).map((c) => (
                <option key={c} value={c}>
                  {countryFlags[c]} {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold mb-1">نام نود سرور:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: آلمان فرانکفورت ۱ (VIP Ultra)"
              className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-bold"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">دامنه اختصاصی (Domain):</label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="de-node1.rexlink.net"
                className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono"
                required
              />
            </div>
            <div>
              <label className="block font-bold mb-1">آی‌پی سرور (IPv4):</label>
              <input
                type="text"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                placeholder="185.143.22.45"
                className="w-full px-3 py-2 rounded-xl border bg-transparent outline-none focus:border-purple-500 font-mono"
              />
            </div>
          </div>

          <div className="pt-2">
            <span className="block font-bold mb-2">فعال‌سازی پروتکل‌ها روی این نود:</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableV2ray}
                  onChange={(e) => setEnableV2ray(e.target.checked)}
                  className="rounded accent-purple-600"
                />
                <span className="font-bold">VLESS Reality</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableCisco}
                  onChange={(e) => setEnableCisco(e.target.checked)}
                  className="rounded accent-purple-600"
                />
                <span className="font-bold">Cisco AnyConnect</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableWireguard}
                  onChange={(e) => setEnableWireguard(e.target.checked)}
                  className="rounded accent-purple-600"
                />
                <span className="font-bold">WireGuard</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-900/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableOpenvpn}
                  onChange={(e) => setEnableOpenvpn(e.target.checked)}
                  className="rounded accent-purple-600"
                />
                <span className="font-bold">OpenVPN</span>
              </label>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-purple-900/20 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              {isSubmitting ? "در حال ثبت سرور..." : "ایجاد و پیکربندی نود"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
