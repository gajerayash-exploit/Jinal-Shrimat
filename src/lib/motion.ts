import { animate } from "animejs";

/** Returns true when the visitor has requested reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Returns true on small/mobile viewports where parallax & particle counts are toned down. */
export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return true;
  return window.innerWidth < 768;
}

/** Returns true if the browser reports Save-Data mode (used to fall back to poster imagery). */
export function isSaveDataEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

/**
 * Attaches a subtle magnetic pointer pull on desktop fine-pointer devices only.
 * Never activates on touch devices or when reduced motion is enabled.
 */
export function attachMagneticHover(
  element: HTMLElement | null,
  strength = 6
): () => void {
  if (!element || typeof window === "undefined") return () => undefined;
  if (prefersReducedMotion()) return () => undefined;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return () => undefined;
  }

  const handleMove = (e: PointerEvent) => {
    const rect = element.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    animate(element, {
      translateX: relX * strength * 2,
      translateY: relY * strength * 2,
      duration: 240,
      ease: "outQuad",
    });
  };

  const handleLeave = () => {
    animate(element, {
      translateX: 0,
      translateY: 0,
      duration: 380,
      ease: "outElastic(1, .6)",
    });
  };

  element.addEventListener("pointermove", handleMove);
  element.addEventListener("pointerleave", handleLeave);

  return () => {
    element.removeEventListener("pointermove", handleMove);
    element.removeEventListener("pointerleave", handleLeave);
  };
}
