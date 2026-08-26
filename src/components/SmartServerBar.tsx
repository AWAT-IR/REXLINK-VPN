import React from "react";
import { ChevronRight } from "lucide-react";
import { MVPNLogo } from "./MVPNLogo";
import { VpnServer } from "../types";
import { Translations } from "../i18n";

interface SmartServerBarProps {
  selectedServer: VpnServer | null;
  onOpenServerList: () => void;
  isSmartMode: boolean;
  theme?: "light" | "dark";
  t: Translations;
}

export const SmartServerBar: React.FC<SmartServerBarProps> = ({
  selectedServer,
  onOpenServerList,
  isSmartMode,
  theme = "light",
  t
}) => {
  const isDark = theme === "dark";

  return (
    <div className="w-full px-4 pb-4 select-none">
      <div
        onClick={onOpenServerList}
        className={`w-full backdrop-blur-md rounded-t-[32px] rounded-b-[24px] px-6 py-4 flex flex-col cursor-pointer active:scale-[0.99] transition-all group ${
          isDark
            ? "bg-[#18142A]/95 border border-purple-900/60 shadow-[0_-6px_24px_rgba(0,0,0,0.5)] hover:border-purple-700"
            : "bg-white/95 border border-purple-100/90 shadow-[0_-6px_24px_rgba(139,92,246,0.06)] hover:border-purple-200"
        }`}
      >
        {/* Top Handle Pill */}
        <div className={`w-12 h-1.5 rounded-full mx-auto mb-3 ${isDark ? "bg-purple-900/60" : "bg-[#DDD6FE]"}`} />

        {/* Server Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            {/* Origami Emblem Logo */}
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-inner ${
              isDark ? "bg-[#251F3D] border border-purple-800/40" : "bg-[#F5F3FF] border border-[#DDD6FE]/60"
            }`}>
              <MVPNLogo className="w-6 h-6" />
            </div>

            <div className="flex flex-col">
              <span className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                isDark ? "text-white group-hover:text-purple-300" : "text-[#1E1B4B] group-hover:text-[#7C3AED]"
              }`}>
                {isSmartMode || !selectedServer ? t.smartServer : selectedServer.name}
              </span>
              <span className={`text-[11px] ${isDark ? "text-purple-300/70" : "text-[#8E8A9F]"}`}>
                {isSmartMode || !selectedServer
                  ? t.fastestRouting
                  : `${selectedServer.countryCode} • ${selectedServer.ping}${t.ms} • ${selectedServer.type}`}
              </span>
            </div>
          </div>

          <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            isDark ? "bg-[#251F3D] text-purple-300 group-hover:bg-[#322A50]" : "bg-[#F5F3FF] text-[#7C3AED] group-hover:bg-[#EDE9FE]"
          }`}>
            <ChevronRight className="w-5 h-5 stroke-[2.5] rtl:rotate-180" />
          </div>
        </div>
      </div>
    </div>
  );
};
