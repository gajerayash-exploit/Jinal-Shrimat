"use client";

import { useEffect, useRef } from "react";

/**
 * Ultra-lightweight antique-gold top scroll progress bar driven by
 * requestAnimationFrame and GPU transform scaleX (never mutates layout).
 */
export function ScrollProgressBar({ visible = true }: { visible?: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;

      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-gold/15"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-gold-dark via-gold to-maroon will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
