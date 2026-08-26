import React from "react";
import { Power } from "lucide-react";

interface NeumorphicPowerButtonProps {
  status: "IDLE" | "CONNECTING" | "CONNECTED";
  onToggle: () => void;
}

export const NeumorphicPowerButton: React.FC<NeumorphicPowerButtonProps> = ({
  status,
  onToggle
}) => {
  const isConnected = status === "CONNECTED";
  const isConnecting = status === "CONNECTING";

  return (
    <div className="relative flex items-center justify-center my-auto py-6 select-none">
      
      {/* Background World Map Vector Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 600 320"
          className="w-full max-w-lg h-auto text-purple-200 fill-current"
        >
          {/* Subtle world map simplified polygons */}
          <path d="M 60 70 Q 100 50 140 80 T 200 70 T 250 110 T 210 160 T 130 180 T 70 140 Z" opacity="0.4" />
          <path d="M 120 190 Q 160 200 170 240 T 140 300 T 100 270 T 110 210 Z" opacity="0.35" />
          <path d="M 280 60 Q 340 40 410 60 T 470 120 T 430 180 T 360 170 T 300 120 Z" opacity="0.4" />
          <path d="M 320 180 Q 370 190 380 250 T 330 300 T 290 240 Z" opacity="0.35" />
          <path d="M 440 190 Q 520 190 530 260 T 470 290 T 430 240 Z" opacity="0.3" />
          
          {/* Subtle pulse pins around map */}
          <circle cx="150" cy="120" r="8" fill="none" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="2 2" opacity="0.6" />
          <circle cx="150" cy="120" r="3" fill="#A78BFA" opacity="0.8" />

          <circle cx="370" cy="120" r="10" fill="none" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="3 3" opacity="0.5" />
          <circle cx="370" cy="120" r="4" fill="#A78BFA" opacity="0.8" />

          <circle cx="490" cy="220" r="8" fill="none" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="2 2" opacity="0.6" />
          <circle cx="490" cy="220" r="3" fill="#A78BFA" opacity="0.8" />
        </svg>
      </div>

      {/* Outer ambient glow when connected */}
      <div
        className={`absolute w-72 h-72 rounded-full transition-all duration-700 pointer-events-none ${
          isConnected
            ? "bg-purple-400/25 blur-3xl scale-110"
            : isConnecting
            ? "bg-amber-400/20 blur-3xl animate-pulse"
            : "bg-purple-300/10 blur-2xl scale-95"
        }`}
      />

      {/* Layer 1: Outermost Soft 3D Bezel / Ring */}
      <div
        className="w-64 h-64 sm:w-72 sm:h-72 rounded-full flex items-center justify-center p-3 transition-transform duration-300"
        style={{
          background: "linear-gradient(145deg, #E6E4F0 0%, #D8D4E6 100%)",
          boxShadow: "20px 20px 45px #CAC5DD, -20px -20px 45px #FFFFFF"
        }}
      >
        {/* Layer 2: Intermediate Ring with Soft Inset Depth */}
        <div
          className="w-full h-full rounded-full flex items-center justify-center p-3"
          style={{
            background: "linear-gradient(145deg, #DFDCEB 0%, #ECEBF5 100%)",
            boxShadow: "inset 6px 6px 12px #CCC7DE, inset -6px -6px 12px #FFFFFF"
          }}
        >
          {/* Layer 3: Central Circular Elevated Button */}
          <button
            id="mvpn-power-toggle"
            onClick={onToggle}
            disabled={isConnecting}
            className="w-full h-full rounded-full flex items-center justify-center active:scale-95 transition-all duration-200 cursor-pointer group focus:outline-none"
            style={{
              background: isConnected
                ? "linear-gradient(145deg, #FAF8FF 0%, #ECE9FA 100%)"
                : "linear-gradient(145deg, #FFFFFF 0%, #EDEDF6 100%)",
              boxShadow: "10px 10px 24px #C7C2DC, -10px -10px 24px #FFFFFF"
            }}
            aria-label={isConnected ? "Disconnect VPN" : "Connect VPN"}
          >
            {/* Power Icon */}
            <div className="relative flex items-center justify-center">
              {/* Pulsing ring if connecting */}
              {isConnecting && (
                <div className="absolute w-20 h-20 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
              )}

              {/* Power SVG Icon in exact matching style */}
              <Power
                className={`w-14 h-14 sm:w-16 sm:h-16 stroke-[2.5] transition-all duration-300 ${
                  isConnected
                    ? "text-[#7C3AED] drop-shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                    : isConnecting
                    ? "text-amber-500 animate-pulse"
                    : "text-[#EF4444] drop-shadow-[0_0_8px_rgba(239,68,68,0.3)] group-hover:scale-105"
                }`}
              />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
