import React, { useState, useEffect } from "react";
import {
  X,
  Apple,
  Download,
  Share2,
  PlusSquare,
  Smartphone,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Settings2,
  Sparkles,
  Info,
  ChevronRight,
  ArrowDown
} from "lucide-react";
import { VpnServer } from "../types";
import {
  getIOSDeviceInfo,
  downloadAppleMobileConfig,
  getIOSAppDeepLinks,
  IOS_APP_STORE_LINKS
} from "../utils/iosUtils";

interface IOSInstallCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServer: VpnServer;
  theme?: "light" | "dark";
  onToggleIphoneFramePreview?: () => void;
  isIphoneFrameActive?: boolean;
}

export const IOSInstallCenterModal: React.FC<IOSInstallCenterModalProps> = ({
  isOpen,
  onClose,
  selectedServer,
  theme = "light",
  onToggleIphoneFramePreview,
  isIphoneFrameActive = false
}) => {
  const [activeTab, setActiveTab] = useState<"pwa" | "mobileconfig" | "apps" | "compatibility">("pwa");
  const [deviceInfo, setDeviceInfo] = useState(getIOSDeviceInfo());
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadedConfig, setDownloadedConfig] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDeviceInfo(getIOSDeviceInfo());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isDark = theme === "dark";
  const subscriptionUrl = `https://sub.rexlink.net/api/v1/sub?token=rex_ios_${selectedServer.id}&client=ios`;
  const deepLinks = getIOSAppDeepLinks(subscriptionUrl);

  const handleCopySub = () => {
    navigator.clipboard.writeText(subscriptionUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadProfile = () => {
    downloadAppleMobileConfig({
      name: selectedServer.name,
      host: selectedServer.host,
      port: selectedServer.port,
      type: selectedServer.type,
      username: "rex_ios_user"
    });
    setDownloadedConfig(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in ios-scroll">
      <div
        className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[92vh] transition-colors ${
          isDark
            ? "bg-[#161226] border-purple-900/60 text-white"
            : "bg-[#FAFAFD] border-purple-100 text-[#1E1B4B]"
        }`}
      >
        {/* Header with Apple Brand Gradient */}
        <div className="relative p-5 pb-4 bg-gradient-to-r from-purple-700 via-indigo-700 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
              <Apple className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">مرکز اختصاصی آیفون و iOS</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-xs">
                  iOS 12 — 18+
                </span>
              </div>
              <p className="text-xs text-purple-200/90 mt-0.5">
                راهنمای نصب PWA، پروفایل سیستمی و اتصال اپلیکیشن‌ها در آیفون
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition active:scale-95"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Device Detection Banner */}
        <div
          className={`px-5 py-2.5 flex items-center justify-between text-xs border-b ${
            deviceInfo.isIOS
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
              : isDark
              ? "bg-[#1E1933] text-purple-300 border-purple-900/40"
              : "bg-purple-50 text-purple-700 border-purple-100"
          }`}
        >
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            <span>
              {deviceInfo.isIPhone
                ? `دستگاه شما: iPhone ${deviceInfo.iosVersion ? `(iOS ${deviceInfo.iosVersion})` : ""}`
                : deviceInfo.isIPad
                ? "دستگاه شما: iPad (iPadOS)"
                : "پیش‌نمایش سازگار با تمامی مدل‌های آیفون و سیستم‌عامل iOS"}
            </span>
          </div>

          {deviceInfo.isStandalone ? (
            <span className="inline-flex items-center gap-1 font-bold text-[11px] text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> وب‌اپ فعال است
            </span>
          ) : (
            <span className="text-[10px] opacity-80">
              {deviceInfo.isIOS ? "قابل نصب در Safari" : "سازگاری کامل ۱۰۰٪"}
            </span>
          )}
        </div>

        {/* Tab Navigation */}
        <div className={`flex border-b px-3 pt-2 gap-1 overflow-x-auto ${isDark ? "border-purple-900/40" : "border-slate-200"}`}>
          <button
            onClick={() => setActiveTab("pwa")}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap ${
              activeTab === "pwa"
                ? isDark
                  ? "bg-[#251F3D] text-purple-300 border-b-2 border-purple-500"
                  : "bg-white text-purple-700 border-b-2 border-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>نصب وب‌اپ (PWA)</span>
          </button>

          <button
            onClick={() => setActiveTab("mobileconfig")}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap ${
              activeTab === "mobileconfig"
                ? isDark
                  ? "bg-[#251F3D] text-purple-300 border-b-2 border-purple-500"
                  : "bg-white text-purple-700 border-b-2 border-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>پروفایل آیفون (.mobileconfig)</span>
          </button>

          <button
            onClick={() => setActiveTab("apps")}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap ${
              activeTab === "apps"
                ? isDark
                  ? "bg-[#251F3D] text-purple-300 border-b-2 border-purple-500"
                  : "bg-white text-purple-700 border-b-2 border-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <Apple className="w-3.5 h-3.5" />
            <span>برنامه‌های App Store</span>
          </button>

          <button
            onClick={() => setActiveTab("compatibility")}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap ${
              activeTab === "compatibility"
                ? isDark
                  ? "bg-[#251F3D] text-purple-300 border-b-2 border-purple-500"
                  : "bg-white text-purple-700 border-b-2 border-purple-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>سازگاری iOS</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto space-y-4 ios-scroll">
          {/* TAB 1: PWA Add to Home Screen for iPhone */}
          {activeTab === "pwa" && (
            <div className="space-y-4 animate-fade-in">
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? "bg-[#1E1933] border-purple-900/40" : "bg-purple-50/70 border-purple-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
                    <Apple className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">نصب مستقیم در صفحه اصلی آیفون</h3>
                    <p className="text-xs text-slate-500 dark:text-purple-300/80 mt-0.5">
                      تجربه ۱۰۰٪ بومی بدون نوار آدرس سافاری با انیمیشن‌های روان و آیکون اختصاصی
                    </p>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Visual Instruction */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500 dark:text-purple-300 uppercase tracking-wider">
                  مراحل ساده نصب در مرورگر Safari آیفون:
                </h4>

                <div
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200/80 shadow-xs"
                  }`}
                >
                  <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ۱
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">لمس دکمه اشتراک‌گذاری (Share)</span>
                      <div className="p-1 rounded-md bg-blue-500/10 text-blue-500">
                        <Share2 className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      در پایین صفحه مرورگر سافاری، روی آیکون مربع با فلش رو به بالا ضربه بزنید.
                    </p>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200/80 shadow-xs"
                  }`}
                >
                  <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ۲
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">انتخاب گزینه «Add to Home Screen»</span>
                      <div className="p-1 rounded-md bg-purple-500/10 text-purple-500">
                        <PlusSquare className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      منو را به پایین اسکرول کرده و گزینه «افزودن به صفحه اصلی» را انتخاب نمایید.
                    </p>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200/80 shadow-xs"
                  }`}
                >
                  <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ۳
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold">لمس دکمه «Add» در گوشه بالا</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      آیکون بنفش شیلد RexLink روی صفحه اصلی آیفون شما قرار می‌گیرد و با لمس آن بدون نیاز به مرورگر اجرا می‌شود.
                    </p>
                  </div>
                </div>
              </div>

              {/* iPhone Simulator Switch Button */}
              {onToggleIphoneFramePreview && (
                <div
                  className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                    isDark ? "bg-[#1C172F] border-purple-900/50" : "bg-white border-purple-100 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-purple-500" />
                    <div>
                      <span className="text-xs font-bold block">شبیه‌ساز قاب iPhone 16 Pro</span>
                      <span className="text-[10px] text-slate-500">
                        نمایش زنده با Dynamic Island و حاشیه‌های اختصاصی اپل
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={onToggleIphoneFramePreview}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isIphoneFrameActive
                        ? "bg-purple-600 text-white"
                        : "bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 hover:bg-purple-200"
                    }`}
                  >
                    {isIphoneFrameActive ? "غیرفعال‌سازی قاب" : "مشاهده در قاب آیفون"}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Apple MobileConfig (Native iOS Settings VPN) */}
          {activeTab === "mobileconfig" && (
            <div className="space-y-4 animate-fade-in">
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? "bg-[#1E1933] border-purple-900/40" : "bg-indigo-50/70 border-indigo-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md">
                    <Settings2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">پروفایل سیستمی اپل (.mobileconfig)</h3>
                    <p className="text-xs text-slate-500 dark:text-indigo-300/80 mt-0.5">
                      اتصال مستقیم در تنظیمات اصلی آیفون (Settings &rarr; VPN) بدون نیاز به برنامه جانبی
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-3 ${
                  isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200/80 shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">سرور انتخابی برای پروفایل:</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    {selectedServer.name} ({selectedServer.type.toUpperCase()})
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">آدرس سرور (RemoteAddress):</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300">
                    {selectedServer.host}:{selectedServer.port}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">سازگاری نسخه‌های iOS:</span>
                  <span className="font-bold text-emerald-500">iOS 12، 13، 14، 15، 16، 17 و 18+</span>
                </div>

                <button
                  onClick={handleDownloadProfile}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] transition cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>دانلود مستقیم پروفایل آیفون ({selectedServer.name}.mobileconfig)</span>
                </button>

                {downloadedConfig && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      فایل پروفایل با موفقیت تولید شد. در آیفون کافیست به <strong>Settings &rarr; Profile Downloaded</strong> رفته و روی <strong>Install</strong> بزنید.
                    </span>
                  </div>
                )}
              </div>

              {/* Instructions on iOS Installation */}
              <div
                className={`p-3.5 rounded-2xl border text-xs space-y-2 ${
                  isDark ? "bg-[#1A162B] border-purple-900/30" : "bg-slate-50 border-slate-200"
                }`}
              >
                <span className="font-bold text-purple-600 dark:text-purple-400 block">
                  نحوه فعال‌سازی در آیفون پس از دانلود:
                </span>
                <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <li>پیغام «Profile Downloaded» در سافاری را Allow بزنید.</li>
                  <li>وارد برنامه <strong>Settings (تنظیمات)</strong> آیفون شوید.</li>
                  <li>گزینه <strong>Profile Downloaded</strong> را لمس نمایید.</li>
                  <li>دکمه <strong>Install</strong> در گوشه بالا را زده و رمز عبور گوشی را وارد کنید.</li>
                  <li>حالا از بخش <strong>Settings &rarr; VPN</strong>، سوئیچ اتصال را روشن کنید!</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: iOS App Store Clients & 1-Click Import */}
          {activeTab === "apps" && (
            <div className="space-y-4 animate-fade-in">
              {/* Subscription Copy Section */}
              <div
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 ${
                  isDark ? "bg-[#1E1933] border-purple-900/40" : "bg-white border-purple-100 shadow-xs"
                }`}
              >
                <div className="overflow-hidden">
                  <span className="text-[10px] text-slate-400 block">لینک اشتراک هوشمند iOS:</span>
                  <span className="text-xs font-mono truncate text-purple-600 dark:text-purple-400 block max-w-[280px]">
                    {subscriptionUrl}
                  </span>
                </div>
                <button
                  onClick={handleCopySub}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 active:scale-95 transition"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "کپی شد" : "کپی لینک"}</span>
                </button>
              </div>

              {/* 1-Click Open Deep Links */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 dark:text-purple-300">
                  اتصال با ۱ کلیک در اپلیکیشن‌های نصب‌شده آیفون:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={deepLinks.v2box}
                    className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 flex items-center justify-between text-xs font-bold transition"
                  >
                    <span>باز کردن در V2Box</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={deepLinks.streisand}
                    className="p-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/20 flex items-center justify-between text-xs font-bold transition"
                  >
                    <span>باز کردن در Streisand</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={deepLinks.shadowrocket}
                    className="p-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 flex items-center justify-between text-xs font-bold transition"
                  >
                    <span>باز کردن در Shadowrocket</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={deepLinks.singbox}
                    className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 flex items-center justify-between text-xs font-bold transition"
                  >
                    <span>باز کردن در Sing-box</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* App Store Directory */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-500 dark:text-purple-300">
                  دانلود کلاینت‌های رایگان از App Store اپل:
                </span>
                {IOS_APP_STORE_LINKS.map((app) => (
                  <div
                    key={app.id}
                    className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                      isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200/80 shadow-xs"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold">{app.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-medium">
                          {app.badge}
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono">
                          {app.iosMinVersion}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {app.desc}
                      </p>
                    </div>

                    <a
                      href={app.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-black dark:bg-purple-900/60 dark:hover:bg-purple-900 text-white text-xs font-bold flex items-center gap-1 shrink-0 transition"
                    >
                      <Apple className="w-3.5 h-3.5" />
                      <span>App Store</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: iOS Compatibility Checklist */}
          {activeTab === "compatibility" && (
            <div className="space-y-3.5 animate-fade-in">
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? "bg-[#1E1933] border-purple-900/40" : "bg-emerald-50/70 border-emerald-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">بررسی سازگاری همه نسخه‌های iOS</h3>
                    <p className="text-xs text-slate-500 dark:text-emerald-400/80 mt-0.5">
                      این سامانه به صورت اختصاصی برای تمامی نسخه‌ها و مدل‌های آیفون بهینه‌سازی شده است
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div
                  className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold block">iOS 12 — 15 (iPhone 6s/7/8/X)</span>
                    <span className="text-[10px] text-slate-400">سازگار با پروفایل IKEv2 و Shadowrocket</span>
                  </div>
                </div>

                <div
                  className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold block">iOS 16 — 17 (iPhone 11/12/13/14)</span>
                    <span className="text-[10px] text-slate-400">پشتیبانی کامل از WebAuthn و PWA Standalone</span>
                  </div>
                </div>

                <div
                  className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold block">iOS 18+ (iPhone 15/16 Pro)</span>
                    <span className="text-[10px] text-slate-400">بهینه‌سازی کامل با Dynamic Island و Safe Area</span>
                  </div>
                </div>

                <div
                  className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
                    isDark ? "bg-[#1E1933] border-purple-900/30" : "bg-white border-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold block">Face ID / Touch ID بیومتریک</span>
                    <span className="text-[10px] text-slate-400">ادغام با Web Authentication API در Safari</span>
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div
                className={`p-3.5 rounded-2xl border space-y-1.5 text-[11px] ${
                  isDark ? "bg-[#171328] border-purple-900/40 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-600"
                }`}
              >
                <div className="flex justify-between">
                  <span className="font-medium">Viewport Mode:</span>
                  <span className="font-mono font-bold">viewport-fit=cover (Full Notch/Island)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status Bar Style:</span>
                  <span className="font-mono font-bold">black-translucent</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Touch Callouts:</span>
                  <span className="font-mono font-bold">-webkit-touch-callout: none</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Input Auto-Zoom Prevention:</span>
                  <span className="font-mono font-bold">Active (&gt;= 16px baseline)</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`p-4 border-t flex items-center justify-between text-xs ${
            isDark ? "bg-[#18132A] border-purple-900/40" : "bg-slate-50 border-slate-200"
          }`}
        >
          <div className="flex items-center gap-2 text-slate-500 dark:text-purple-300/70">
            <Apple className="w-4 h-4" />
            <span>طراحی شده مطابق استانداردهای طراحی اپل Human Interface Guidelines</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition active:scale-95 cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
};
