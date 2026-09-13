import React, { useRef, useEffect } from "react";
import { Power, Fingerprint } from "lucide-react";
import gsap from "gsap";

interface NeumorphicPowerButtonProps {
  status: "IDLE" | "CONNECTING" | "CONNECTED";
  onToggle: () => void;
  theme?: "light" | "dark";
  selectedServerName?: string;
  ping?: number;
  isBiometricProtected?: boolean;
}

export const NeumorphicPowerButton: React.FC<NeumorphicPowerButtonProps> = ({
  status,
  onToggle,
  theme = "light",
  selectedServerName,
  ping,
  isBiometricProtected = false
}) => {
  const isConnected = status === "CONNECTED";
  const isConnecting = status === "CONNECTING";
  const isDark = theme === "dark";

  // DOM element references for GSAP animation
  const containerRef = useRef<HTMLDivElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const outerBezelRef = useRef<HTMLDivElement>(null);
  const innerBezelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const spinnerRingRef = useRef<HTMLDivElement>(null);
  const statusDotRef = useRef<HTMLSpanElement>(null);
  const statusPillRef = useRef<HTMLDivElement>(null);

  // GSAP Animation Effect on Connection State & Theme Changes
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kill any running infinite tweens before applying new state
      if (buttonRef.current) gsap.killTweensOf(buttonRef.current);
      if (ambientGlowRef.current) gsap.killTweensOf(ambientGlowRef.current);
      if (spinnerRingRef.current) gsap.killTweensOf(spinnerRingRef.current);
      if (rippleRef.current) gsap.killTweensOf(rippleRef.current);

      const animDuration = 0.75;
      const animEase = "power2.out";

      if (status === "IDLE") {
        // --- 1. IDLE STATE ---
        // Ambient glow: subtle, resting
        if (ambientGlowRef.current) {
          gsap.to(ambientGlowRef.current, {
            scale: 0.92,
            opacity: isDark ? 0.12 : 0.08,
            backgroundColor: isDark ? "#7E22CE" : "#A855F7",
            filter: "blur(60px)",
            duration: animDuration,
            ease: animEase
          });
        }

        // Outer Bezel: Deep resting neumorphic shadow
        if (outerBezelRef.current) {
          gsap.to(outerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #1C1535 0%, #0E091E 100%)"
              : "linear-gradient(145deg, #E6E4F0 0%, #D8D4E6 100%)",
            boxShadow: isDark
              ? "16px 16px 36px #06030c, -16px -16px 36px #20173d, 0 0 0px rgba(0, 0, 0, 0)"
              : "20px 20px 45px #CAC5DD, -20px -20px 45px #FFFFFF, 0 0 0px rgba(0, 0, 0, 0)",
            duration: animDuration,
            ease: animEase
          });
        }

        // Inner Bezel: Soft inset depth
        if (innerBezelRef.current) {
          gsap.to(innerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #140E26 0%, #1D1438 100%)"
              : "linear-gradient(145deg, #DFDCEB 0%, #ECEBF5 100%)",
            boxShadow: isDark
              ? "inset 6px 6px 14px #080410, inset -6px -6px 14px #2D2054"
              : "inset 6px 6px 12px #CCC7DE, inset -6px -6px 12px #FFFFFF",
            duration: animDuration,
            ease: animEase
          });
        }

        // Button: Resting state with subtle elevation
        if (buttonRef.current) {
          gsap.to(buttonRef.current, {
            scale: 1,
            background: isDark
              ? "linear-gradient(145deg, #1B1233 0%, #130B24 100%)"
              : "linear-gradient(145deg, #FFFFFF 0%, #EDEDF6 100%)",
            boxShadow: isDark
              ? "8px 8px 20px #090414, -8px -8px 20px #271A47, 0 0 0px rgba(0,0,0,0)"
              : "10px 10px 24px #C7C2DC, -10px -10px 24px #FFFFFF, 0 0 0px rgba(0,0,0,0)",
            duration: animDuration,
            ease: animEase
          });
        }

        // Power Icon: Crimson Red (Disconnected)
        if (iconRef.current) {
          gsap.to(iconRef.current, {
            color: "#EF4444",
            filter: "drop-shadow(0px 0px 8px rgba(239, 68, 68, 0.35))",
            scale: 1,
            rotation: 0,
            duration: animDuration,
            ease: animEase
          });
        }

        // Status dot & pill
        if (statusDotRef.current) {
          gsap.to(statusDotRef.current, {
            backgroundColor: "#F43F5E",
            boxShadow: "0 0 8px rgba(244, 63, 94, 0.5)",
            scale: 1,
            duration: 0.4
          });
        }
        if (statusPillRef.current) {
          gsap.to(statusPillRef.current, {
            borderColor: isDark ? "rgba(124, 58, 237, 0.2)" : "rgba(124, 58, 237, 0.15)",
            backgroundColor: isDark ? "rgba(28, 24, 46, 0.6)" : "rgba(255, 255, 255, 0.7)",
            duration: 0.4
          });
        }
      } else if (status === "CONNECTING") {
        // --- 2. CONNECTING STATE ---
        // Ambient glow: Warm amber/orange pulsating aura
        if (ambientGlowRef.current) {
          gsap.to(ambientGlowRef.current, {
            scale: 1.1,
            opacity: 0.45,
            backgroundColor: "#F59E0B",
            filter: "blur(75px)",
            duration: 0.6,
            ease: animEase
          });
          // Gentle breathing glow loop while connecting
          gsap.to(ambientGlowRef.current, {
            opacity: 0.65,
            scale: 1.18,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }

        // Outer Bezel: Warm amber aura overlaying the neumorphic shadows
        if (outerBezelRef.current) {
          gsap.to(outerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #241A2D 0%, #150F1E 100%)"
              : "linear-gradient(145deg, #EFECE4 0%, #E2DDD0 100%)",
            boxShadow: isDark
              ? "16px 16px 36px #06030c, -16px -16px 36px #281D1E, 0 0 35px rgba(245, 158, 11, 0.35)"
              : "20px 20px 45px #D5CFBF, -20px -20px 45px #FFFFFF, 0 0 32px rgba(245, 158, 11, 0.35)",
            duration: animDuration,
            ease: animEase
          });
        }

        // Inner Bezel: Subtle warm amber inset tone
        if (innerBezelRef.current) {
          gsap.to(innerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #1C1226 0%, #170E1A 100%)"
              : "linear-gradient(145deg, #ECE5D5 0%, #F5F0E4 100%)",
            boxShadow: isDark
              ? "inset 6px 6px 14px #080410, inset -6px -6px 14px #332115"
              : "inset 6px 6px 12px #D3C9B5, inset -6px -6px 12px #FFFFFF",
            duration: animDuration,
            ease: animEase
          });
        }

        // Button: Amber warmth with rhythmic breathing
        if (buttonRef.current) {
          gsap.to(buttonRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #2A1D1A 0%, #1A1115 100%)"
              : "linear-gradient(145deg, #FFFDF8 0%, #FDF4E3 100%)",
            boxShadow: isDark
              ? "8px 8px 20px #090414, -8px -8px 20px #3A2518, 0 0 25px rgba(245, 158, 11, 0.45)"
              : "10px 10px 24px #DDD2BE, -10px -10px 24px #FFFFFF, 0 0 22px rgba(245, 158, 11, 0.4)",
            duration: animDuration,
            ease: animEase
          });

          // Rhythmic scale pulse on button during connection handshake
          gsap.to(buttonRef.current, {
            scale: 1.025,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }

        // Power Icon: Glowing Golden Amber with breathing intensity
        if (iconRef.current) {
          gsap.to(iconRef.current, {
            color: "#F59E0B",
            filter: "drop-shadow(0px 0px 16px rgba(245, 158, 11, 0.8))",
            scale: 1.05,
            duration: animDuration,
            ease: animEase
          });
        }

        // Spinning indicator ring animation
        if (spinnerRingRef.current) {
          gsap.fromTo(
            spinnerRingRef.current,
            { rotation: 0, opacity: 0, scale: 0.8 },
            { rotation: 360, opacity: 1, scale: 1, duration: 1.1, repeat: -1, ease: "linear" }
          );
        }

        // Status dot & pill
        if (statusDotRef.current) {
          gsap.to(statusDotRef.current, {
            backgroundColor: "#F59E0B",
            boxShadow: "0 0 10px rgba(245, 158, 11, 0.8)",
            duration: 0.3
          });
          gsap.to(statusDotRef.current, {
            scale: 1.35,
            opacity: 0.6,
            duration: 0.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }
        if (statusPillRef.current) {
          gsap.to(statusPillRef.current, {
            borderColor: "rgba(245, 158, 11, 0.4)",
            backgroundColor: isDark ? "rgba(35, 25, 20, 0.7)" : "rgba(255, 251, 235, 0.8)",
            duration: 0.4
          });
        }
      } else if (status === "CONNECTED") {
        // --- 3. CONNECTED STATE ---
        // Ambient glow: Expansive, high-intensity neon purple / emerald cyan shield aura
        if (ambientGlowRef.current) {
          gsap.to(ambientGlowRef.current, {
            scale: 1.3,
            opacity: isDark ? 0.65 : 0.4,
            backgroundColor: isDark ? "#9333EA" : "#7C3AED",
            filter: "blur(85px)",
            duration: 0.85,
            ease: animEase
          });
        }

        // Outer Bezel: Deep radiant purple neon halo with intense neumorphic shadow
        if (outerBezelRef.current) {
          gsap.to(outerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #26164A 0%, #100824 100%)"
              : "linear-gradient(145deg, #EDE8FA 0%, #D8CEF2 100%)",
            boxShadow: isDark
              ? "0 0 65px rgba(168, 85, 247, 0.55), 16px 16px 40px #06030c, -16px -16px 40px #241a45"
              : "0 0 45px rgba(124, 58, 237, 0.4), 20px 20px 45px #C3B5E8, -20px -20px 45px #FFFFFF",
            duration: animDuration,
            ease: animEase
          });
        }

        // Inner Bezel: Illuminated purple inset groove
        if (innerBezelRef.current) {
          gsap.to(innerBezelRef.current, {
            background: isDark
              ? "linear-gradient(145deg, #241445 0%, #150A28 100%)"
              : "linear-gradient(145deg, #E2DCF5 0%, #F0ECFC 100%)",
            boxShadow: isDark
              ? "inset 6px 6px 14px #080410, inset -6px -6px 14px #3C226D, 0 0 15px rgba(168, 85, 247, 0.25)"
              : "inset 6px 6px 12px #C5B8EA, inset -6px -6px 12px #FFFFFF, 0 0 12px rgba(124, 58, 237, 0.2)",
            duration: animDuration,
            ease: animEase
          });
        }

        // Central Power Button: Radiant electric elevated button with elastic landing
        if (buttonRef.current) {
          // Elastic spring transition to emphasize successful tunnel activation
          gsap.fromTo(
            buttonRef.current,
            { scale: 0.93 },
            {
              scale: 1,
              duration: 0.85,
              ease: "elastic.out(1.1, 0.45)",
              background: isDark
                ? "linear-gradient(145deg, #3E1C75 0%, #200E40 100%)"
                : "linear-gradient(145deg, #FAF8FF 0%, #ECE9FA 100%)",
              boxShadow: isDark
                ? "0 0 38px rgba(192, 132, 252, 0.55), 8px 8px 20px #090414, -8px -8px 20px #2A1C4F"
                : "0 0 32px rgba(124, 58, 237, 0.45), 10px 10px 24px #BFB0E6, -10px -10px 24px #FFFFFF"
            }
          );
        }

        // Power Icon: Brilliant glowing purple icon with drop shadow
        if (iconRef.current) {
          gsap.fromTo(
            iconRef.current,
            { scale: 0.85, rotation: -15 },
            {
              scale: 1,
              rotation: 0,
              color: isDark ? "#D8B4FE" : "#7C3AED",
              filter: isDark
                ? "drop-shadow(0px 0px 20px rgba(192, 132, 252, 0.95))"
                : "drop-shadow(0px 0px 16px rgba(124, 58, 237, 0.7))",
              duration: 0.65,
              ease: "back.out(2)"
            }
          );
        }

        // Shockwave Ripple effect radiating outward on connect
        if (rippleRef.current) {
          gsap.fromTo(
            rippleRef.current,
            { scale: 0.75, opacity: 0.85, borderColor: isDark ? "#C084FC" : "#7C3AED" },
            {
              scale: 1.5,
              opacity: 0,
              duration: 1.3,
              ease: "power2.out",
              repeat: -1,
              repeatDelay: 1.8
            }
          );
        }

        // Status dot & pill
        if (statusDotRef.current) {
          gsap.to(statusDotRef.current, {
            backgroundColor: "#10B981",
            boxShadow: "0 0 12px #10B981",
            scale: 1,
            opacity: 1,
            duration: 0.4
          });
        }
        if (statusPillRef.current) {
          gsap.to(statusPillRef.current, {
            borderColor: isDark ? "rgba(168, 85, 247, 0.4)" : "rgba(124, 58, 237, 0.3)",
            backgroundColor: isDark ? "rgba(35, 20, 55, 0.75)" : "rgba(250, 248, 255, 0.9)",
            duration: 0.4
          });
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [status, isDark]);

  // Tactile Press Handling with GSAP
  const handleMouseDown = () => {
    if (isConnecting || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: 0.93,
      duration: 0.15,
      ease: "power2.out"
    });
  };

  const handleMouseUp = () => {
    if (isConnecting || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.35,
      ease: "elastic.out(1, 0.4)"
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center my-auto py-4 sm:py-6 select-none"
    >
      {/* Background World Map Vector Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 600 320"
          className={`w-full max-w-lg h-auto ${isDark ? "text-purple-600" : "text-purple-200"} fill-current`}
        >
          {/* Subtle world map simplified polygons */}
          <path d="M 60 70 Q 100 50 140 80 T 200 70 T 250 110 T 210 160 T 130 180 T 70 140 Z" opacity="0.4" />
          <path d="M 120 190 Q 160 200 170 240 T 140 300 T 100 270 T 110 210 Z" opacity="0.35" />
          <path d="M 280 60 Q 340 40 410 60 T 470 120 T 430 180 T 360 170 T 300 120 Z" opacity="0.4" />
          <path d="M 320 180 Q 370 190 380 250 T 330 300 T 290 240 Z" opacity="0.35" />
          <path d="M 440 190 Q 520 190 530 260 T 470 290 T 430 240 Z" opacity="0.3" />

          {/* Subtle pulse pins around map */}
          <circle cx="150" cy="120" r="8" fill="none" stroke={isDark ? "#A855F7" : "#C4B5FD"} strokeWidth="2" strokeDasharray="2 2" opacity="0.6" />
          <circle cx="150" cy="120" r="3" fill={isDark ? "#C084FC" : "#A78BFA"} opacity="0.8" />

          <circle cx="370" cy="120" r="10" fill="none" stroke={isDark ? "#A855F7" : "#C4B5FD"} strokeWidth="2" strokeDasharray="3 3" opacity="0.5" />
          <circle cx="370" cy="120" r="4" fill={isDark ? "#C084FC" : "#A78BFA"} opacity="0.8" />

          <circle cx="490" cy="220" r="8" fill="none" stroke={isDark ? "#A855F7" : "#C4B5FD"} strokeWidth="2" strokeDasharray="2 2" opacity="0.6" />
          <circle cx="490" cy="220" r="3" fill={isDark ? "#C084FC" : "#A78BFA"} opacity="0.8" />
        </svg>
      </div>

      {/* GSAP Animated Outer Ambient Glow */}
      <div
        ref={ambientGlowRef}
        className="absolute w-72 h-72 rounded-full pointer-events-none transition-none"
      />

      {/* Layer 1: Outermost Soft 3D Bezel / Ring with GSAP Transitioned Shadow & Color */}
      <div
        ref={outerBezelRef}
        className="w-64 h-64 sm:w-72 sm:h-72 rounded-full flex items-center justify-center p-3 relative"
      >
        {/* Radiating Shockwave Ring (GSAP Controlled on Connected) */}
        <div
          ref={rippleRef}
          className="absolute inset-0 rounded-full border-2 pointer-events-none opacity-0"
        />

        {/* Layer 2: Intermediate Ring with Soft Inset Depth */}
        <div
          ref={innerBezelRef}
          className="w-full h-full rounded-full flex items-center justify-center p-3"
        >
          {/* Layer 3: Central Circular Elevated Button with GSAP Tactile & Color Transitions */}
          <button
            id="mvpn-power-toggle"
            ref={buttonRef}
            onClick={onToggle}
            disabled={isConnecting}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            className="w-full h-full rounded-full flex items-center justify-center cursor-pointer group focus:outline-none relative overflow-hidden"
            aria-label={isConnected ? "Disconnect VPN" : "Connect VPN"}
          >
            {/* Spinning Indicator Ring on Connecting */}
            {isConnecting && (
              <div
                ref={spinnerRingRef}
                className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-400 border-t-transparent pointer-events-none z-10"
              />
            )}

            {/* Power Icon Animated with GSAP */}
            <div className="relative flex items-center justify-center z-20">
              <Power
                ref={iconRef}
                className="w-14 h-14 sm:w-16 sm:h-16 stroke-[2.5]"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Dynamic Status Feedback Pill with GSAP-Animated Color & Glow */}
      <div
        ref={statusPillRef}
        className="mt-4 flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur-md shadow-sm transition-none"
      >
        <span
          ref={statusDotRef}
          className="w-2.5 h-2.5 rounded-full"
        />
        <span
          className={`text-xs font-bold ${
            isDark ? "text-slate-200" : "text-slate-700"
          }`}
        >
          {isConnected
            ? "متصل و محافظت‌شده (RexLink Shield Active)"
            : isConnecting
            ? "در حال برقراری تونل امن..."
            : "برای برقراری اتصال لمس کنید"}
        </span>
      </div>

      {/* Biometric Shield Armed Indicator */}
      {isBiometricProtected && !isConnected && (
        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20 animate-fade-in">
          <Fingerprint className="w-3.5 h-3.5 text-cyan-500 animate-pulse" />
          <span>تأیید بیومتریک WebAuthn فعال است</span>
        </div>
      )}
    </div>
  );
};
