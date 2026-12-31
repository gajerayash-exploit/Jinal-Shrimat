"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Ultra-thin antique-gold scroll progress indicator pinned to the top edge.
 * Uses GPU-friendly scaleX updates via requestAnimationFrame for 60fps scrolling.
 */
export function ScrollProgressBar({ active = true }: { active?: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const handleScroll = () => {
      if (rafId) return;
      if (prefersReducedMotion()) {
        updateProgress();
      } else {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-gold/15"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold shadow-[0_0_8px_rgba(197,161,106,0.55)] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
