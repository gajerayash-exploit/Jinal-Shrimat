"use client";

import type { ReactNode } from "react";

interface OrnamentalFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: "parchment" | "ivory" | "maroon-accent";
}

function CornerFloral({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none h-8 w-8 sm:h-11 sm:w-11 ${className}`}
    >
      <path
        d="M4 4 L4 36 M4 4 L36 4"
        stroke="#C5A16A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10 10 L10 26 M10 10 L26 10"
        stroke="#C5A16A"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Delicate corner petal motif */}
      <path
        d="M12 12 C18 12 22 16 22 22 C16 22 12 18 12 12 Z"
        fill="#D9AAA5"
        fillOpacity="0.55"
        stroke="#C5A16A"
        strokeWidth="0.9"
      />
      <path
        d="M22 10 C25 14 28 15 32 14 C28 19 24 18 22 10 Z"
        fill="#858A72"
        fillOpacity="0.5"
      />
      <path
        d="M10 22 C14 25 15 28 14 32 C19 28 18 24 10 22 Z"
        fill="#858A72"
        fillOpacity="0.5"
      />
      <circle cx="12" cy="12" r="2.2" fill="#702D3A" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Reusable royal ivory parchment card frame with antique-gold double border
 * and symmetrical floral heritage corners.
 */
export function OrnamentalFrame({
  children,
  className = "",
  innerClassName = "",
  variant = "parchment",
}: OrnamentalFrameProps) {
  const surfaceClasses =
    variant === "ivory"
      ? "bg-ivory/95 border-gold/50"
      : variant === "maroon-accent"
        ? "parchment-surface border-maroon/25"
        : "parchment-surface border-gold/55";

  return (
    <div
      className={`royal-card-shadow relative flex flex-col rounded-2xl border p-1.5 sm:p-3 ${surfaceClasses} ${className}`}
    >
      {/* Inner fine gold hairline frame with subtle top & bottom center jewel accents */}
      <div
        className={`relative flex-1 rounded-xl border border-gold/50 px-4 py-6 sm:px-8 sm:py-9 lg:px-10 lg:py-11 ${innerClassName}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-gold bg-cream"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-gold bg-cream"
        />

        <CornerFloral className="absolute top-2 left-2" />
        <CornerFloral className="absolute top-2 right-2 -scale-x-100" />
        <CornerFloral className="absolute bottom-2 left-2 -scale-y-100" />
        <CornerFloral className="absolute bottom-2 right-2 -scale-x-100 -scale-y-100" />

        <div className="relative z-10 w-full">{children}</div>
      </div>
    </div>
  );
}
