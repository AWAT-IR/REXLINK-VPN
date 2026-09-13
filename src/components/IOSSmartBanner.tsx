import React, { useState, useEffect } from "react";
import { Apple, X, ChevronLeft, Download, Smartphone } from "lucide-react";
import { getIOSDeviceInfo } from "../utils/iosUtils";

interface IOSSmartBannerProps {
  onOpenIOSCenter: () => void;
  theme?: "light" | "dark";
}

export const IOSSmartBanner: React.FC<IOSSmartBannerProps> = ({
  onOpenIOSCenter,
  theme = "light"
}) => {
  const [isDismissed, setIsDismissed] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState(getIOSDeviceInfo());

  useEffect(() => {
    setDeviceInfo(getIOSDeviceInfo());
    try {
      const dismissed = sessionStorage.getItem("rexlink_ios_banner_dismissed");
      if (dismissed === "true") {
        setIsDismissed(true);
      }
    } catch (e) {}
  }, []);

  if (isDismissed || deviceInfo.isStandalone) {
    return null;
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDismissed(true);
    try {
      sessionStorage.setItem("rexlink_ios_banner_dismissed", "true");
    } catch (e) {}
  };

  const isDark = theme === "dark";

  return (
    <div
      onClick={onOpenIOSCenter}
      className={`w-full px-3 py-2 flex items-center justify-between border-b cursor-pointer transition-all active:brightness-95 select-none ${
        isDark
          ? "bg-[#181329] border-purple-900/40 text-white hover:bg-[#1E1834]"
          : "bg-white/95 border-purple-100 text-[#1E1B4B] shadow-xs hover:bg-purple-50/50"
      }`}
    >
      <div className="flex items-center gap-2.5 overflow-hidden">
        <button
          onClick={handleDismiss}
          className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition shrink-0"
          aria-label="بستن بنر"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
          <Apple className="w-4 h-4" />
        </div>

        <div className="text-right truncate">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold truncate">نسخه اختصاصی آیفون (iOS)</span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-600 dark:text-purple-300 font-bold border border-purple-500/20">
              PWA & Profile
            </span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-purple-300/70 truncate">
            نصب مستقیم روی صفحه اصلی آیفون و دانلود پروفایل VPN
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0 pl-1">
        <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
          راهنما و نصب
        </span>
        <ChevronLeft className="w-3.5 h-3.5 text-purple-500 rtl:rotate-180" />
      </div>
    </div>
  );
};
