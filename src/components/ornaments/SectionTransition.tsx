"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, onScroll } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface SectionTransitionProps {
  tone?: "gold" | "maroon";
}

/**
 * Scroll-synchronized royal heritage bridge placed between major sections.
 * Uses Anime.js v4 `onScroll` to expand antique-gold filigree rules outward and
 * bloom a central lotus medallion smoothly as the visitor scrolls across sections.
 */
export function SectionTransition({ tone = "gold" }: SectionTransitionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const strokeColor = tone === "maroon" ? "#702D3A" : "#C5A16A";

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const scope = createScope({ root }).add(() => {
      animate(".transition-rule", {
        scaleX: [0.22, 1],
        opacity: [0.25, 1],
        ease: "outQuad",
        autoplay: onScroll({
          target: root,
          enter: "bottom top",
          leave: "top bottom",
          sync: 0.65,
        }),
      });

      animate(".transition-lotus", {
        scale: [0.74, 1.04],
        rotate: [-14, 0],
        opacity: [0.45, 1],
        ease: "outQuad",
        autoplay: onScroll({
          target: root,
          enter: "bottom top",
          leave: "top bottom",
          sync: 0.65,
        }),
      });
    });

    return () => scope.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative flex w-full items-center justify-center overflow-hidden border-y border-gold/25 bg-ivory py-4 sm:py-6"
    >
      <div className="mx-auto flex w-full max-w-2xl items-center justify-center gap-4 px-6">
        <div
          className="transition-rule h-px flex-1 origin-right will-change-transform"
          style={{
            background: `linear-gradient(to right, transparent, ${strokeColor})`,
          }}
        />

        <div className="transition-lotus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-cream shadow-[0_4px_14px_-6px_rgba(112,45,58,0.25)] will-change-transform">
          <svg viewBox="0 0 36 36" fill="none" className="h-5 w-5">
            <path
              d="M18 6 C21 12 21 17 18 22 C15 17 15 12 18 6 Z"
              fill="#702D3A"
              stroke={strokeColor}
              strokeWidth="1"
            />
            <path
              d="M18 22 C12 20 9 16 10 11 C14 13 16 16 18 22 Z"
              fill="#D9AAA5"
              stroke={strokeColor}
              strokeWidth="0.9"
            />
            <path
              d="M18 22 C24 20 27 16 26 11 C22 13 20 16 18 22 Z"
              fill="#D9AAA5"
              stroke={strokeColor}
              strokeWidth="0.9"
            />
            <circle cx="18" cy="26.5" r="2" fill={strokeColor} />
          </svg>
        </div>

        <div
          className="transition-rule h-px flex-1 origin-left will-change-transform"
          style={{
            background: `linear-gradient(to left, transparent, ${strokeColor})`,
          }}
        />
      </div>
    </div>
  );
}
