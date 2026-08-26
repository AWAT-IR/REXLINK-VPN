import React from "react";
import { RotateCw } from "lucide-react";
import { Translations } from "../i18n";

interface TrafficCardProps {
  downloadBytes: string;
  uploadBytes: string;
  isConnected: boolean;
  onRefresh: () => void;
  isRefreshing?: boolean;
  theme?: "light" | "dark";
  t: Translations;
}

export const TrafficCard: React.FC<TrafficCardProps> = ({
  downloadBytes,
  uploadBytes,
  isConnected,
  onRefresh,
  isRefreshing,
  theme = "light",
  t
}) => {
  const isDark = theme === "dark";

  return (
    <div className="w-full px-6 my-4 select-none">
      <div
        className={`w-full backdrop-blur-md rounded-[28px] p-4 sm:p-5 flex items-center justify-between transition-all duration-300 ${
          isDark
            ? "bg-[#18142A]/90 border border-purple-900/50 text-[#F3F0FF] shadow-[0_10px_30px_-5px_rgba(0,0,0,0.5)]"
            : "bg-white/90 border border-purple-100/80 text-[#1E1B4B] shadow-[0_10px_30px_-5px_rgba(139,92,246,0.08)]"
        }`}
      >
        {/* Refresh Sync Button */}
        <button
          onClick={onRefresh}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center active:scale-95 transition-all cursor-pointer group ${
            isDark
              ? "bg-[#251F3D] border border-purple-800/40 text-purple-300 hover:bg-[#322A50]"
              : "bg-[#F5F3FF] border border-[#DDD6FE]/60 text-[#7C3AED] hover:bg-[#EDE9FE]"
          }`}
          title={t.refresh}
          aria-label={t.refresh}
        >
          <RotateCw
            className={`w-5 h-5 group-hover:rotate-180 transition-transform duration-500 ${
              isRefreshing ? "animate-spin text-[#8B5CF6]" : ""
            }`}
          />
        </button>

        {/* Download Metric */}
        <div className="flex flex-col items-center justify-center flex-1">
          <span className={`text-xs font-semibold tracking-wide mb-0.5 ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
            {t.download}
          </span>
          <span className={`text-base sm:text-lg font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
            {isConnected ? downloadBytes : "0 bytes"}
          </span>
        </div>

        {/* Upload Metric */}
        <div className="flex flex-col items-center justify-center flex-1">
          <span className={`text-xs font-semibold tracking-wide mb-0.5 ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
            {t.upload}
          </span>
          <span className={`text-base sm:text-lg font-black tracking-tight ${isDark ? "text-white" : "text-[#1E1B4B]"}`}>
            {isConnected ? uploadBytes : "0 bytes"}
          </span>
        </div>
      </div>
    </div>
  );
};
