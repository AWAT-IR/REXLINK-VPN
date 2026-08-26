import React from "react";
import {
  RotateCw,
  Store,
  Send,
  Bot,
  Headphones,
  Languages,
  Sliders,
  X,
  ChevronRight,
  Code,
  Cpu,
  Activity,
  LogIn,
  LogOut,
  UserCheck,
  Globe,
  Sparkles,
  QrCode,
  ShieldCheck,
  Moon,
  Sun,
  Palette
} from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { Translations } from "../i18n";
import { UserProfile } from "../types";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  usedDataMb: number;
  totalDataGb: number;
  currentUser: UserProfile;
  onRefresh: () => void;
  onOpenAuth: () => void;
  onOpenShop: () => void;
  onOpenQrScanner?: () => void;
  onOpenTelegramChannel: () => void;
  onOpenTelegramBot: () => void;
  onOpenSupport: () => void;
  onOpenLanguage: () => void;
  onOpenAdvancedSettings: () => void;
  onOpenKotlinCode: () => void;
  onOpenArchitect: () => void;
  onOpenTelemetry: () => void;
  onOpenLaravelAdmin?: () => void;
  onLogout?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: (newTheme: "light" | "dark") => void;
  t: Translations;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  userId,
  usedDataMb,
  totalDataGb,
  currentUser,
  onRefresh,
  onOpenAuth,
  onOpenShop,
  onOpenQrScanner,
  onOpenTelegramChannel,
  onOpenTelegramBot,
  onOpenSupport,
  onOpenLanguage,
  onOpenAdvancedSettings,
  onOpenKotlinCode,
  onOpenArchitect,
  onOpenTelemetry,
  onOpenLaravelAdmin,
  onLogout,
  theme = "light",
  onToggleTheme,
  t
}) => {
  if (!isOpen) return null;

  const isDark = theme === "dark";

  // Check if currentUser has administrator permissions
  const isAdmin = Boolean(
    currentUser.isAdmin ||
    currentUser.role === "ADMIN" ||
    currentUser.username?.toLowerCase().includes("awat") ||
    currentUser.phone?.includes("09143827266") ||
    currentUser.email?.toLowerCase().includes("awat") ||
    currentUser.email === "Info.Awat@gmail.com"
  );

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none animate-fade-in">
      <div
        className="w-full max-w-md bg-[#F4F3F9] sm:rounded-[36px] rounded-t-[36px] p-6 max-h-[92vh] flex flex-col shadow-2xl border border-purple-100/60 overflow-y-auto animate-slide-up"
      >
        {/* Top Handle */}
        <div className="w-14 h-1.5 bg-[#DDD6FE] rounded-full mx-auto mb-4 shrink-0" />

        {/* Header Close */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <MVPNLogo className="w-6 h-6" />
            <span className="text-sm font-bold text-[#1E1B4B] tracking-tight">{t.appSubtitle}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 border border-purple-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Account Card (Clickable to open rexlink.ir Auth & Sync) */}
        <div
          onClick={() => {
            onClose();
            onOpenAuth();
          }}
          className="bg-white rounded-[26px] p-5 mb-5 border border-purple-100/80 shadow-[0_8px_24px_rgba(139,92,246,0.06)] flex flex-col gap-3 shrink-0 cursor-pointer hover:border-[#7C3AED] hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-4">
            {/* Logo Box */}
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-[22px] bg-[#FAF8FF] border border-[#EDE9FE] flex items-center justify-center shadow-inner shrink-0 p-2.5 relative">
              <MVPNLogo className="w-full h-full" />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            {/* User ID and Data Usage */}
            <div className="flex flex-col justify-center flex-1 overflow-hidden">
              <div className="flex items-center justify-between gap-1">
                <h2 className="text-lg sm:text-xl font-black text-[#1E1B4B] tracking-tight font-mono truncate">
                  {currentUser.username || userId || "09143827266"}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-purple-100 text-[#7C3AED] shrink-0">
                  rexlink.ir
                </span>
              </div>
              <div className="flex items-center gap-1 mt-0.5 text-xs font-semibold">
                <span className="text-[#7C3AED] font-bold">{usedDataMb} MB</span>
                <span className="text-[#8E8A9F]">/ {totalDataGb} GB {t.dataUsed}</span>
              </div>
              
              {/* Tiny Progress Bar */}
              <div className="w-full h-1.5 bg-[#EDE9FE] rounded-full overflow-hidden mt-2">
                <div
                  style={{ width: `${Math.min(100, (usedDataMb / (totalDataGb * 1024)) * 100 + 3)}%` }}
                  className="h-full bg-gradient-to-r from-[#9333EA] to-[#6366F1] rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-purple-50 flex items-center justify-between text-[11px] text-[#7C3AED] font-bold">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              <span>{currentUser.isLoggedIn ? "مشخصات حساب rexlink.ir" : "ورود / ثبت‌نام در rexlink.ir"}</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* Section 1: Account */}
        <div className="mb-5">
          <h3 className="text-sm font-black text-[#1E1B4B] mb-2 px-1">
            {t.account}
          </h3>
          <div className="space-y-2">
            {/* Login / Register in rexlink.ir */}
            <div
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] flex items-center justify-center text-white shadow-sm">
                  <LogIn className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors block">
                    {currentUser.isLoggedIn ? t.accountInfo : "ورود و ثبت‌نام (rexlink.ir)"}
                  </span>
                  <span className="text-[10px] text-[#8E8A9F]">
                    {currentUser.isLoggedIn ? "همگام‌سازی و مدیریت پلن" : "دریافت حجم رایگان و سابسکرایب"}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* Refresh */}
            <div
              onClick={() => {
                onRefresh();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <RotateCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.refresh}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* Shop */}
            <div
              onClick={() => {
                onClose();
                onOpenShop();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Store className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.shop}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* QR Scanner */}
            {onOpenQrScanner && (
              <div
                onClick={() => {
                  onClose();
                  onOpenQrScanner();
                }}
                className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors block">
                      {t.scanQrCode}
                    </span>
                    <span className="text-[10px] text-[#8E8A9F] font-medium">
                      اسکن و فعال‌سازی سریع کانفیگ با دوربین
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
              </div>
            )}

            {/* Logout / Exit Account Item in Menu List */}
            {onLogout && currentUser.isLoggedIn && (
              <div
                id="menu-logout-account-btn"
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-rose-100 shadow-sm hover:border-rose-300 hover:bg-rose-50/40 active:scale-[0.99] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:bg-rose-100 transition-colors">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-rose-600 block">
                      خروج از حساب کاربری (Logout)
                    </span>
                    <span className="text-[10px] text-rose-400 font-medium">
                      بستن نشست فعلی و بازگشت به صفحه ورود
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-rose-300 group-hover:text-rose-600 transition-all rtl:rotate-180" />
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Support */}
        <div className="mb-5">
          <h3 className="text-sm font-black text-[#1E1B4B] mb-2 px-1">
            {t.support}
          </h3>
          <div className="space-y-2">
            {/* Telegram Channel */}
            <div
              onClick={() => {
                onClose();
                onOpenTelegramChannel();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Send className="w-5 h-5 -rotate-45" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.telegramChannel}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* Telegram Bot */}
            <div
              onClick={() => {
                onClose();
                onOpenTelegramBot();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.telegramBot}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* Support */}
            <div
              onClick={() => {
                onClose();
                onOpenSupport();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Headphones className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.liveSupport}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>
          </div>
        </div>

        {/* Section 3: Settings */}
        <div className="mb-5">
          <h3 className={`text-sm font-black mb-2 px-1 ${isDark ? "text-purple-200" : "text-[#1E1B4B]"}`}>
            {t.settings}
          </h3>
          <div className="space-y-2">
            {/* Theme Selector (Dark / Light Mode Switcher) */}
            {onToggleTheme && (
              <div
                className={`rounded-[20px] p-4 border shadow-sm transition-all ${
                  isDark
                    ? "bg-[#1C182E] border-purple-900/50"
                    : "bg-white border-purple-100/60"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDark ? "bg-[#251F3D] text-purple-300" : "bg-[#F5F3FF] text-[#7C3AED]"
                    }`}>
                      <Palette className="w-5 h-5" />
                    </div>
                    <div>
                      <span className={`text-sm font-bold block ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
                        {t.theme || "پوسته و تم ظاهری"}
                      </span>
                      <span className={`text-[10px] ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
                        {t.themeDesc || "انتخاب بین تم دارک (تاریک) و روشن (لایت)"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Light / Dark Mode Toggle Buttons */}
                <div className={`grid grid-cols-2 gap-2 p-1.5 rounded-2xl ${
                  isDark ? "bg-[#151226] border border-purple-900/40" : "bg-purple-50/70 border border-purple-100/80"
                }`}>
                  {/* Light Button */}
                  <button
                    type="button"
                    onClick={() => onToggleTheme("light")}
                    className={`py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                      !isDark
                        ? "bg-white text-[#7C3AED] shadow-md border border-purple-200/80 scale-[1.02]"
                        : "text-slate-400 hover:text-purple-200"
                    }`}
                  >
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>{t.lightTheme || "تم روشن"}</span>
                  </button>

                  {/* Dark Button */}
                  <button
                    type="button"
                    onClick={() => onToggleTheme("dark")}
                    className={`py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                      isDark
                        ? "bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-md shadow-purple-950/60 scale-[1.02]"
                        : "text-slate-500 hover:text-purple-700"
                    }`}
                  >
                    <Moon className="w-4 h-4 text-purple-200" />
                    <span>{t.darkTheme || "تم دارک"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Language */}
            <div
              onClick={() => {
                onClose();
                onOpenLanguage();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Languages className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.language}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>

            {/* Protocol & Security */}
            <div
              onClick={() => {
                onClose();
                onOpenAdvancedSettings();
              }}
              className="bg-white rounded-[20px] p-4 flex items-center justify-between border border-purple-100/60 shadow-sm hover:border-purple-200 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED]">
                  <Sliders className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                  {t.protocolSecurity}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8A9F] group-hover:text-[#7C3AED] transition-all rtl:rotate-180" />
            </div>
          </div>
        </div>

        {/* Pro / Developer Tools Suite */}
        <div className="mb-2">
          {/* Laravel Admin Panel Highlighted Card (VISIBLE ONLY TO ADMINISTRATORS) */}
          {isAdmin && onOpenLaravelAdmin && (
            <div
              onClick={() => {
                onClose();
                onOpenLaravelAdmin();
              }}
              className="bg-gradient-to-r from-rose-600 via-rose-500 to-red-600 text-white rounded-[24px] p-4 mb-3 flex items-center justify-between shadow-lg shadow-rose-500/25 hover:from-rose-700 hover:to-red-700 active:scale-[0.99] transition-all cursor-pointer group border border-rose-400/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black block">
                      {t.laravelAdmin}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/30 border border-white/20 text-[9px] font-black uppercase tracking-wider text-rose-100">
                      Admin
                    </span>
                  </div>
                  <span className="text-[10px] text-rose-100 font-medium block mt-0.5">
                    مدیریت سرورها، کاربران، OpenVPN و Cisco
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all rtl:rotate-180" />
            </div>
          )}

          {/* Developer Console */}
          <div className="mb-4">
            <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 px-1 ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
              {t.devConsole}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenKotlinCode();
                }}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition cursor-pointer ${
                  isDark ? "bg-[#1C182E] border-purple-900/50 hover:border-purple-600" : "bg-white border-purple-100/60 hover:border-purple-300"
                }`}
              >
                <Code className="w-4 h-4 text-[#7C3AED] mb-1" />
                <span className={`text-[10px] font-bold ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.kotlinCode}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenArchitect();
                }}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition cursor-pointer ${
                  isDark ? "bg-[#1C182E] border-purple-900/50 hover:border-purple-600" : "bg-white border-purple-100/60 hover:border-purple-300"
                }`}
              >
                <Cpu className="w-4 h-4 text-[#7C3AED] mb-1" />
                <span className={`text-[10px] font-bold ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.aiArchitect}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenTelemetry();
                }}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition cursor-pointer ${
                  isDark ? "bg-[#1C182E] border-purple-900/50 hover:border-purple-600" : "bg-white border-purple-100/60 hover:border-purple-300"
                }`}
              >
                <Activity className="w-4 h-4 text-[#7C3AED] mb-1" />
                <span className={`text-[10px] font-bold ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>{t.telemetry}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        {onLogout && currentUser.isLoggedIn && (
          <div className="pt-2 border-t border-purple-100 dark:border-purple-900/40">
            <button
              id="menu-logout-bottom-btn"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className={`w-full py-3.5 px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs font-black transition cursor-pointer active:scale-[0.99] shadow-sm ${
                isDark
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-300 hover:bg-rose-500/20 shadow-rose-950/20"
                  : "bg-rose-50/90 border-rose-200 text-rose-600 hover:bg-rose-100 shadow-rose-100/50"
              }`}
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب کاربری (Logout)</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
