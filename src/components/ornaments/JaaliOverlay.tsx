"use client";

import { useId } from "react";

interface JaaliOverlayProps {
  className?: string;
  opacity?: number;
}

/**
 * Low-opacity repeating Indian carved stone jaali lattice pattern.
 * Adds subtle palace architectural depth without competing with Gujarati typography.
 */
export function JaaliOverlay({ className = "", opacity = 0.055 }: JaaliOverlayProps) {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer scalloped lattice */}
            <path
              d="M36 4 L68 36 L36 68 L4 36 Z"
              fill="none"
              stroke="#9A743B"
              strokeWidth="0.9"
            />
            <circle
              cx="36"
              cy="36"
              r="14"
              fill="none"
              stroke="#C5A16A"
              strokeWidth="0.8"
            />
            {/* Central 8-petal heritage rosette */}
            <path
              d="M36 18 C40 26 40 30 36 36 C32 30 32 26 36 18 Z M36 54 C40 46 40 42 36 36 C32 42 32 46 36 54 Z M18 36 C26 32 30 32 36 36 C30 40 26 40 18 36 Z M54 36 C46 32 42 32 36 36 C42 40 46 40 54 36 Z"
              fill="none"
              stroke="#9A743B"
              strokeWidth="0.7"
            />
            {/* Corner quatrefoil dots */}
            <circle cx="36" cy="4" r="1.4" fill="#C5A16A" />
            <circle cx="68" cy="36" r="1.4" fill="#C5A16A" />
            <circle cx="36" cy="68" r="1.4" fill="#C5A16A" />
            <circle cx="4" cy="36" r="1.4" fill="#C5A16A" />
            <circle cx="36" cy="36" r="2.2" fill="#702D3A" opacity="0.55" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
