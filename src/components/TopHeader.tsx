import React from "react";
import { Store, QrCode, Smartphone, ShieldCheck, Apple } from "lucide-react";
import { Translations } from "../i18n";

interface TopHeaderProps {
  status: "IDLE" | "CONNECTING" | "CONNECTED";
  onOpenMenu: () => void;
  onOpenShop: () => void;
  onOpenQrScanner?: () => void;
  onOpenAndroidBuild?: () => void;
  onOpenIOSCenter?: () => void;
  onOpenAdmin?: () => void;
  theme?: "light" | "dark";
  t: Translations;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  status,
  onOpenMenu,
  onOpenShop,
  onOpenQrScanner,
  onOpenAndroidBuild,
  onOpenIOSCenter,
  onOpenAdmin,
  theme = "light",
  t
}) => {
  const isConnected = status === "CONNECTED";
  const isConnecting = status === "CONNECTING";
  const isDark = theme === "dark";

  return (
    <header className="w-full flex items-center justify-between px-5 pt-4 pb-2 select-none z-10">
      {/* 4-Square Menu Button */}
      <button
        id="mvpn-menu-btn"
        onClick={onOpenMenu}
        className={`w-11 h-11 rounded-2xl flex items-center justify-center border active:scale-95 transition-all cursor-pointer ${
          isDark
            ? "bg-[#1C182E] border-purple-900/50 shadow-md hover:border-purple-600"
            : "bg-white border-purple-100/60 shadow-[0_4px_16px_rgba(124,58,237,0.08)] hover:shadow-md hover:border-purple-200"
        }`}
        title={t.account}
        aria-label={t.account}
      >
        <div className="grid grid-cols-2 gap-1 w-4 h-4">
          <div className="w-1.5 h-1.5 rounded-[2px] bg-[#8B5CF6]" />
          <div className="w-1.5 h-1.5 rounded-[2px] bg-[#8B5CF6]" />
          <div className="w-1.5 h-1.5 rounded-[2px] bg-[#8B5CF6]" />
          <div className="w-1.5 h-1.5 rounded-[2px] bg-[#8B5CF6]" />
        </div>
      </button>

      {/* Center Status Display */}
      <div className="flex flex-col items-center justify-center">
        <span className={`text-[11px] font-semibold tracking-wide ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
          {t.statusLabel}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={`text-base font-bold tracking-tight ${
              isConnected
                ? "text-emerald-400"
                : isConnecting
                ? "text-amber-400 animate-pulse"
                : "text-rose-500"
            }`}
          >
            {isConnected
              ? t.connected
              : isConnecting
              ? t.connecting
              : t.disconnected}
          </span>
          <span
            className={`w-2 h-2 rounded-full ${
              isConnected
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                : isConnecting
                ? "bg-amber-400 animate-ping"
                : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
            }`}
          />
        </div>
      </div>

      {/* Actions: Admin Console, Android Build, QR Scanner & Shop */}
      <div className="flex items-center gap-1.5">
        {onOpenAdmin && (
          <button
            id="mvpn-admin-dashboard-btn"
            onClick={onOpenAdmin}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center border active:scale-95 transition-all cursor-pointer ${
              isDark
                ? "bg-[#1C182E] border-purple-800/60 hover:border-purple-500 text-purple-300 shadow-md shadow-purple-950/40"
                : "bg-white border-purple-200 shadow-[0_4px_16px_rgba(147,51,234,0.12)] hover:border-purple-300 text-purple-700"
            }`}
            title="کنسول مدیریت و داشبورد حرفه‌ای ادمین (Admin Console)"
            aria-label="Admin Console"
          >
            <ShieldCheck className="w-5 h-5 text-purple-500" />
          </button>
        )}

        {onOpenIOSCenter && (
          <button
            id="mvpn-ios-center-btn"
            onClick={onOpenIOSCenter}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center border active:scale-95 transition-all cursor-pointer ${
              isDark
                ? "bg-[#1C182E] border-purple-800/60 hover:border-purple-500 text-purple-300 shadow-md shadow-purple-950/40"
                : "bg-white border-purple-100 shadow-[0_4px_16px_rgba(124,58,237,0.12)] hover:border-purple-200 text-purple-600"
            }`}
            title="مرکز اختصاصی آیفون و iOS (دانلود پروفایل و وب‌اپ PWA)"
            aria-label="iOS Center"
          >
            <Apple className="w-5 h-5 text-purple-500" />
          </button>
        )}

        {onOpenAndroidBuild && (
          <button
            id="mvpn-android-build-btn"
            onClick={onOpenAndroidBuild}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center border active:scale-95 transition-all cursor-pointer ${
              isDark
                ? "bg-[#1C182E] border-emerald-900/50 hover:border-emerald-600 text-emerald-400 shadow-md shadow-emerald-950/30"
                : "bg-white border-emerald-100 shadow-[0_4px_16px_rgba(16,185,129,0.12)] hover:border-emerald-200 text-emerald-600"
            }`}
            title="تولید فایل APK و AAB اندروید (Android Build)"
            aria-label="Android Build"
          >
            <Smartphone className="w-5 h-5 text-emerald-500" />
          </button>
        )}

        {onOpenQrScanner && (
          <button
            id="mvpn-qr-scan-btn"
            onClick={onOpenQrScanner}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center border active:scale-95 transition-all cursor-pointer ${
              isDark
                ? "bg-[#1C182E] border-purple-900/50 hover:border-purple-600 text-purple-300"
                : "bg-white border-purple-100/60 shadow-[0_4px_16px_rgba(124,58,237,0.08)] hover:border-purple-200 text-[#7C3AED]"
            }`}
            title={t.scanQrCode}
            aria-label={t.scanQrCode}
          >
            <QrCode className="w-5 h-5 text-[#8B5CF6]" />
          </button>
        )}

        <button
          id="mvpn-shop-btn"
          onClick={onOpenShop}
          className="h-11 px-3.5 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white flex items-center gap-1.5 shadow-[0_6px_20px_rgba(124,58,237,0.35)] hover:shadow-[0_8px_24px_rgba(124,58,237,0.45)] hover:brightness-105 active:scale-95 transition-all cursor-pointer font-bold text-xs"
          aria-label={t.shop}
        >
          <Store className="w-3.5 h-3.5 text-white" />
          <span>{t.shop}</span>
        </button>
      </div>
    </header>
  );
};
