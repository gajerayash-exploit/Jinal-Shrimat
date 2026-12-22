"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

interface BackToTopButtonProps {
  visible?: boolean;
}

/**
 * Petite antique-gold scroll-to-top pill balanced symmetrically opposite
 * the MusicController pill on the bottom-left edge of the viewport.
 */
export function BackToTopButton({ visible = true }: BackToTopButtonProps) {
  const [pastThreshold, setPastThreshold] = useState(false);

  useEffect(() => {
    if (!visible) {
      setPastThreshold(false);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      setPastThreshold(window.scrollY > 400);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
    };
  }, [visible]);

  const isActive = visible && pastThreshold;

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <div
      className={`pb-safe fixed bottom-3 left-3 z-40 transition-all duration-300 ease-out sm:bottom-5 sm:left-6 ${
        isActive
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-hidden={!isActive}
        tabIndex={isActive ? 0 : -1}
        aria-label="Scroll back to top"
        title="Back to top"
        className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-gold/80 bg-cream/95 text-maroon shadow-[0_10px_28px_-8px_rgba(83,31,41,0.32)] backdrop-blur-md transition-colors duration-200 hover:bg-ivory hover:text-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
