"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, createScope } from "animejs";
import { isMobileViewport, prefersReducedMotion } from "@/lib/motion";

interface AmbientParticlesProps {
  density?: "opening" | "hero" | "closing";
  className?: string;
}

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  kind: "gold" | "petal" | "marigold";
}

// Deterministic coordinates prevent SSR/client hydration mismatches.
const PARTICLES: readonly ParticleSpec[] = [
  { id: 1, left: "8%", top: "14%", size: 5, duration: 9500, delay: 200, driftX: 16, kind: "gold" },
  { id: 2, left: "16%", top: "6%", size: 11, duration: 13500, delay: 900, driftX: -20, kind: "petal" },
  { id: 3, left: "26%", top: "30%", size: 4, duration: 8500, delay: 700, driftX: 12, kind: "gold" },
  { id: 4, left: "36%", top: "10%", size: 10, duration: 12500, delay: 1800, driftX: 18, kind: "marigold" },
  { id: 5, left: "48%", top: "18%", size: 5, duration: 10500, delay: 1400, driftX: -14, kind: "gold" },
  { id: 6, left: "60%", top: "8%", size: 11, duration: 14000, delay: 500, driftX: -22, kind: "petal" },
  { id: 7, left: "70%", top: "26%", size: 4, duration: 9000, delay: 2200, driftX: 14, kind: "gold" },
  { id: 8, left: "80%", top: "12%", size: 10, duration: 13000, delay: 1200, driftX: -16, kind: "petal" },
  { id: 9, left: "88%", top: "24%", size: 5, duration: 10000, delay: 400, driftX: -12, kind: "gold" },
  { id: 10, left: "92%", top: "9%", size: 9, duration: 12000, delay: 2600, driftX: -18, kind: "marigold" },
];

/**
 * Floating golden dust motes and gentle blush/marigold flower petals
 * animated on GPU transforms with Anime.js v4. Automatically reduces particle count
 * on mobile and disables completely when prefers-reduced-motion is active.
 */
export function AmbientParticles({ density = "opening", className = "" }: AmbientParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [disabled, setDisabled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisabled(true);
      return;
    }
    setMobile(isMobileViewport());
  }, []);

  const maxCount = mobile
    ? 5
    : density === "closing"
      ? 6
      : density === "hero"
        ? 8
        : PARTICLES.length;

  const visibleParticles = useMemo(() => PARTICLES.slice(0, maxCount), [maxCount]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || disabled) return;

    const scope = createScope({ root }).add(() => {
      visibleParticles.forEach((p) => {
        const target = root.querySelector<HTMLElement>(`[data-particle="${p.id}"]`);
        if (!target) return;

        if (p.kind === "gold") {
          animate(target, {
            translateY: [0, -26, 10, 0],
            translateX: [0, p.driftX, -p.driftX * 0.4, 0],
            opacity: [0.25, 0.85, 0.35, 0.25],
            scale: [0.9, 1.25, 0.95, 0.9],
            duration: p.duration,
            delay: p.delay,
            loop: true,
            ease: "inOutSine",
          });
        } else {
          animate(target, {
            translateY: [0, mobile ? 140 : 230],
            translateX: [0, p.driftX],
            rotate: [0, 170],
            opacity: [0, 0.65, 0],
            duration: p.duration,
            delay: p.delay,
            loop: true,
            ease: "linear",
          });
        }
      });
    });

    return () => scope.revert();
  }, [disabled, mobile, visibleParticles]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {visibleParticles.map((p) => {
        if (p.kind === "gold") {
          return (
            <span
              key={p.id}
              data-particle={p.id}
              className="absolute rounded-full bg-gold-light/85 shadow-[0_0_8px_rgba(197,161,106,0.7)] will-change-transform"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
            />
          );
        }

        const petalColor = p.kind === "petal" ? "#D9AAA5" : "#E6AA4E";

        return (
          <span
            key={p.id}
            data-particle={p.id}
            className="absolute will-change-transform"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size * 1.35,
              borderRadius: "65% 35% 70% 30% / 55% 45% 55% 45%",
              backgroundColor: petalColor,
              opacity: 0,
            }}
          />
        );
      })}
    </div>
  );
}
