import React, { useState, useEffect } from "react";
import {
  Shield,
  CheckCircle2,
  Globe,
  Sliders,
  Plus,
  Trash2,
  Lock,
  Zap,
  Save,
  Radio,
  Server
} from "lucide-react";
import { AdminRoutingConfig } from "../types";

interface RoutingTabProps {
  theme: "light" | "dark";
}

export const RoutingTab: React.FC<RoutingTabProps> = ({ theme }) => {
  const isDark = theme === "dark";
  const [config, setConfig] = useState<AdminRoutingConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // New domain input
  const [newDirectDomain, setNewDirectDomain] = useState("");
  const [newSni, setNewSni] = useState("");

  useEffect(() => {
    fetchRoutingConfig();
  }, []);

  const fetchRoutingConfig = async () => {
    try {
      const res = await fetch("/api/admin/routing");
      const data = await res.json();
      if (data.success && data.routing) {
        setConfig(data.routing);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggle = (key: keyof AdminRoutingConfig) => {
    if (!config) return;
    setConfig({
      ...config,
      [key]: !config[key]
    });
  };

  const handleAddDirectDomain = () => {
    if (!config || !newDirectDomain.trim()) return;
    const domain = newDirectDomain.trim().toLowerCase();
    if (!config.customDirectDomains.includes(domain)) {
      setConfig({
        ...config,
        customDirectDomains: [...config.customDirectDomains, domain]
      });
    }
    setNewDirectDomain("");
  };

  const handleRemoveDirectDomain = (domain: string) => {
    if (!config) return;
    setConfig({
      ...config,
      customDirectDomains: config.customDirectDomains.filter((d) => d !== domain)
    });
  };

  const handleAddSni = () => {
    if (!config || !newSni.trim()) return;
    const sni = newSni.trim().toLowerCase();
    if (!config.activeSnilist.includes(sni)) {
      setConfig({
        ...config,
        activeSnilist: [...config.activeSnilist, sni]
      });
    }
    setNewSni("");
  };

  const handleRemoveSni = (sni: string) => {
    if (!config) return;
    setConfig({
      ...config,
      activeSnilist: config.activeSnilist.filter((s) => s !== sni)
    });
  };

  const handleSaveConfig = async () => {
    if (!config) return;
    setIsSaving(true);
    try {
      await fetch("/api/admin/routing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });
      setAlertMsg("قوانین روتینگ و فایروال با موفقیت روی هسته سرورها اعمال گردید.");
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
      setTimeout(() => setAlertMsg(null), 3500);
    }
  };

  if (!config) {
    return (
      <div className="p-8 text-center text-slate-400 text-xs">
        در حال بارگذاری قوانین روتینگ...
      </div>
    );
  }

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

      {/* Header with Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-100 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-400" />
            <span>تنظیمات روتینگ هوشمند، فایروال و دامنه‌های Anti-Filter</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            تعیین قوانین تونل مستقیم (Direct)، دور زدن بانک‌ها، مسدودسازی بدافزارها و لیست SNI های فعال
          </p>
        </div>

        <button
          onClick={handleSaveConfig}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/25 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? "در حال اعمال..." : "ذخیره و اعمال قوانین"}</span>
        </button>
      </div>

      {/* Routing Toggles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Bypass Iran IPs */}
        <div
          onClick={() => handleToggle("bypassIranIps")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.bypassIranIps
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              دور زدن آی‌پی‌های ایران (Split Tunnel)
            </h4>
            <p className="text-[11px] text-slate-400">
              ترافیک وب‌سایت‌های داخلی بدون عبور از فیلترشکن و با نیم‌بها باز می‌شوند.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.bypassIranIps ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.bypassIranIps ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>

        {/* Bypass Domestic Banks */}
        <div
          onClick={() => handleToggle("bypassDomesticBanks")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.bypassDomesticBanks
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              عدم عبور درگاه‌های بانکی و شاپرک
            </h4>
            <p className="text-[11px] text-slate-400">
              جلوگیری از مسدود شدن حساب‌های بانکی و تراکنش بدون قطعی VPN.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.bypassDomesticBanks ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.bypassDomesticBanks ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>

        {/* Ad Blocking */}
        <div
          onClick={() => handleToggle("blockAdvertisements")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.blockAdvertisements
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              مسدودسازی تبلیغات موذی (AdBlock)
            </h4>
            <p className="text-[11px] text-slate-400">
              فیلتر کردن اسکریپت‌های ردیاب و پاپ‌آپ‌ها در سطح هسته DNS پروکسی.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.blockAdvertisements ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.blockAdvertisements ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>

        {/* Block Malware */}
        <div
          onClick={() => handleToggle("blockMalware")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.blockMalware
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              سپر امنیتی ضد بدافزار و فیشینگ
            </h4>
            <p className="text-[11px] text-slate-400">
              مسدود کردن دامنه‌های مشکوک به سرقت اطلاعات کارت‌های بانکی.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.blockMalware ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.blockMalware ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>

        {/* Block Torrent */}
        <div
          onClick={() => handleToggle("blockTorrents")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.blockTorrents
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              جلوگیری از دانلود تورنت (Anti-Abuse)
            </h4>
            <p className="text-[11px] text-slate-400">
              جلوگیری از دریافت اخطار DMCA و انسداد IP سرورهای هتزنر و اووی‌اچ.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.blockTorrents ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.blockTorrents ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>

        {/* Clean Browsing */}
        <div
          onClick={() => handleToggle("cleanBrowsing")}
          className={`p-4 rounded-[20px] border transition-all cursor-pointer flex items-start justify-between gap-3 ${
            config.cleanBrowsing
              ? isDark
                ? "bg-purple-950/20 border-purple-600/50"
                : "bg-purple-50/70 border-purple-300"
              : isDark
              ? "bg-[#130E26] border-purple-900/30 opacity-70"
              : "bg-white border-slate-200 opacity-70"
          }`}
        >
          <div>
            <h4 className="font-bold text-xs text-slate-100 dark:text-white mb-1">
              سرویس DNS امن خانواده
            </h4>
            <p className="text-[11px] text-slate-400">
              فیلتر خودکار سایت‌های غیراخلاقی و مستهجن برای کاربران خانوادگی.
            </p>
          </div>
          <div
            className={`w-11 h-6 rounded-full p-1 transition-colors ${
              config.cleanBrowsing ? "bg-purple-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                config.cleanBrowsing ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </div>
        </div>
      </div>

      {/* DNS Servers Configuration */}
      <div
        className={`p-5 rounded-[24px] border ${
          isDark
            ? "bg-[#130E26] border-purple-900/30"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        <h3 className="text-sm font-black text-slate-100 dark:text-white mb-1">
          تنظیمات سرورهای DNS ایمن
        </h3>
        <p className="text-[11px] text-slate-400 mb-4">
          آدرس‌های DNS داخلی برای حل نام‌ها بدون پدیده‌ی نشت DNS (DNS Leak)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              DNS اصلی (Primary):
            </label>
            <input
              type="text"
              value={config.dnsServerPrimary}
              onChange={(e) =>
                setConfig({ ...config, dnsServerPrimary: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl border border-purple-900/30 bg-transparent text-xs font-mono outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              DNS دوم (Secondary):
            </label>
            <input
              type="text"
              value={config.dnsServerSecondary}
              onChange={(e) =>
                setConfig({ ...config, dnsServerSecondary: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl border border-purple-900/30 bg-transparent text-xs font-mono outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Two columns: Direct Domains vs Active Anti-Filter SNIs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Direct Domains */}
        <div
          className={`p-5 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <h3 className="text-sm font-black text-slate-100 dark:text-white mb-1">
              دامنه‌های مستقیم (Direct Routing)
            </h3>
            <p className="text-[11px] text-slate-400 mb-3">
              سایت‌هایی که نباید از سرور خارجی رد شوند (بانک‌ها، آپارات، دیجی‌کالا و...)
            </p>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newDirectDomain}
                onChange={(e) => setNewDirectDomain(e.target.value)}
                placeholder="مثال: snapp.ir"
                className="flex-1 px-3 py-2 rounded-xl border border-purple-900/30 bg-transparent text-xs font-mono outline-none focus:border-purple-500"
              />
              <button
                onClick={handleAddDirectDomain}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer shrink-0"
              >
                افزودن دامنه
              </button>
            </div>

            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 rounded-xl bg-purple-950/20 border border-purple-900/20">
              {config.customDirectDomains.map((dom) => (
                <span
                  key={dom}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-mono flex items-center gap-1.5"
                >
                  <span>{dom}</span>
                  <button
                    onClick={() => handleRemoveDirectDomain(dom)}
                    className="text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Anti-Filter SNIs */}
        <div
          className={`p-5 rounded-[24px] border flex flex-col justify-between ${
            isDark
              ? "bg-[#130E26] border-purple-900/30"
              : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div>
            <h3 className="text-sm font-black text-slate-100 dark:text-white mb-1">
              دامنه‌های شبیه‌ساز Reality (SNI Pool)
            </h3>
            <p className="text-[11px] text-slate-400 mb-3">
              دامنه‌های معتبر جهانی دارای گواهی TLS 1.3 برای استتار تونل VLESS Reality
            </p>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newSni}
                onChange={(e) => setNewSni(e.target.value)}
                placeholder="مثال: speedtest.net"
                className="flex-1 px-3 py-2 rounded-xl border border-purple-900/30 bg-transparent text-xs font-mono outline-none focus:border-purple-500"
              />
              <button
                onClick={handleAddSni}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs cursor-pointer shrink-0"
              >
                افزودن SNI
              </button>
            </div>

            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 rounded-xl bg-cyan-950/20 border border-cyan-900/20">
              {config.activeSnilist.map((sni) => (
                <span
                  key={sni}
                  className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center gap-1.5"
                >
                  <span>{sni}</span>
                  <button
                    onClick={() => handleRemoveSni(sni)}
                    className="text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
