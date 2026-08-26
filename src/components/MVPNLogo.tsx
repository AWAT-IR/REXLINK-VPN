import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export const RexVpnLogo: React.FC<LogoProps> = ({ className = "w-8 h-8", size }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rexvpnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <filter id="rexGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#7C3AED" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Stylized geometric REXVPN Emblem with modern shield & keyhole */}
      <g filter="url(#rexGlow)">
        {/* Dynamic geometric crown/shield wings */}
        <path
          d="M 20 80 L 20 34 C 20 22 32 16 42 28 L 50 38 L 58 28 C 68 16 80 22 80 34 L 80 80 C 80 83 74 83 72 79 L 72 38 C 72 31 65 27 60 34 L 54 44 C 52 47 48 47 46 44 L 40 34 C 35 27 28 31 28 38 L 28 79 C 28 83 20 83 20 80 Z"
          fill="url(#rexvpnGrad)"
        />
        {/* Keyhole / Lock detail in center */}
        <path
          d="M 50 54 C 46 54 43 57 43 61 C 43 63.5 45 65.5 47 67 L 46 76 C 46 78 47.5 79.5 50 79.5 C 52.5 79.5 54 78 54 76 L 53 67 C 55 65.5 57 63.5 57 61 C 57 57 54 54 50 54 Z"
          fill="url(#rexvpnGrad)"
        />
      </g>
    </svg>
  );
};

// Backwards-compatible alias
export const MVPNLogo = RexVpnLogo;

