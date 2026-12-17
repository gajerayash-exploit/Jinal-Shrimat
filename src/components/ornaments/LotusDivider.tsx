"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, onScroll } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface LotusDividerProps {
  className?: string;
  tone?: "gold" | "maroon";
}

/**
 * Scroll-animated antique-gold horizontal divider featuring a central lotus
 * and peacock-feather filigree accents powered by Anime.js v4 onScroll.
 */
export function LotusDivider({ className = "", tone = "gold" }: LotusDividerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const strokeColor = tone === "maroon" ? "#702D3A" : "#C5A16A";

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const scope = createScope({ root }).add(() => {
      animate(root, {
        opacity: [0.35, 1],
        scaleX: [0.82, 1],
        duration: 750,
        ease: "outCubic",
        autoplay: onScroll({
          target: root,
          enter: "bottom-=40 top",
          repeat: false,
        }),
      });
    });

    return () => scope.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-xs items-center justify-center gap-3 ${className}`}
    >
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${strokeColor})`,
        }}
      />

      <svg
        viewBox="0 0 88 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-20 shrink-0"
      >
        <path
          d="M 6 16 C 14 10 22 10 28 16 C 22 22 14 22 6 16 Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill="#858A72"
          fillOpacity="0.22"
        />
        <path
          d="M 82 16 C 74 10 66 10 60 16 C 66 22 74 22 82 16 Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill="#858A72"
          fillOpacity="0.22"
        />
        <path
          d="M 44 5 C 48 11 48 17 44 22 C 40 17 40 11 44 5 Z"
          fill="#702D3A"
          fillOpacity="0.82"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M 44 22 C 37 20 33 15 34 9 C 39 11 42 15 44 22 Z"
          fill="#D9AAA5"
          fillOpacity="0.7"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
        <path
          d="M 44 22 C 51 20 55 15 54 9 C 49 11 46 15 44 22 Z"
          fill="#D9AAA5"
          fillOpacity="0.7"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
        <circle cx="44" cy="25.5" r="2" fill={strokeColor} />
        <circle cx="17" cy="16" r="1.5" fill="#702D3A" fillOpacity="0.65" />
        <circle cx="71" cy="16" r="1.5" fill="#702D3A" fillOpacity="0.65" />
      </svg>

      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
}
