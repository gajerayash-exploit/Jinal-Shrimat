"use client";

interface DiyaAccentProps {
  className?: string;
  size?: "sm" | "md";
}

/**
 * Ornate traditional brass diya SVG with gentle warm ambient glow
 * and subtle flame flicker (honours prefers-reduced-motion via CSS).
 */
export function DiyaAccent({ className = "", size = "md" }: DiyaAccentProps) {
  const dimensions = size === "sm" ? "h-10 w-10" : "h-14 w-14";

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center ${dimensions} ${className}`}
    >
      {/* Warm ambient radial halo */}
      <div className="absolute -top-1 h-8 w-8 rounded-full bg-amber-300/35 blur-md" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
      >
        <defs>
          <radialGradient id="flameGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="55%" stopColor="#F4B956" />
            <stop offset="100%" stopColor="#D97A2B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brassBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4C68E" />
            <stop offset="55%" stopColor="#C5A16A" />
            <stop offset="100%" stopColor="#8E6730" />
          </linearGradient>
        </defs>

        {/* Soft glow behind flame */}
        <circle cx="32" cy="21" r="14" fill="url(#flameGlow)" opacity="0.65" />

        {/* Flame */}
        <g className="animate-diya-flame">
          <path
            d="M 32 10 C 37 18 39 24 32 29 C 25 24 27 18 32 10 Z"
            fill="#F3B249"
          />
          <path
            d="M 32 15 C 35 20 35.5 24 32 27.5 C 28.5 24 29 20 32 15 Z"
            fill="#FFF6CC"
          />
        </g>

        {/* Brass lamp bowl */}
        <path
          d="M 14 33 C 18 34 25 32 32 32 C 39 32 46 34 50 33 C 47 42 40 46 32 46 C 24 46 17 42 14 33 Z"
          fill="url(#brassBody)"
          stroke="#702D3A"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
        {/* Decorative maroon inlay band */}
        <path
          d="M 19 37.5 Q 32 41 45 37.5"
          stroke="#702D3A"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Pedestal base */}
        <path
          d="M 27 46 L 37 46 L 40 52 L 24 52 Z"
          fill="url(#brassBody)"
        />
        <ellipse cx="32" cy="52.5" rx="11" ry="2.2" fill="#9A743B" />
      </svg>
    </div>
  );
}
