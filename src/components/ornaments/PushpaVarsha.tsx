"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface PushpaVarshaProps {
  burstKey: number;
}

interface BurstPetalSpec {
  id: number;
  left: string;
  size: number;
  driftX: number;
  rotation: number;
  delay: number;
  duration: number;
  color: string;
}

const BURST_PETALS: readonly BurstPetalSpec[] = [
  { id: 1, left: "6%", size: 12, driftX: 28, rotation: 240, delay: 0, duration: 2300, color: "#D9AAA5" },
  { id: 2, left: "12%", size: 10, driftX: -22, rotation: -210, delay: 110, duration: 2450, color: "#E6AA4E" },
  { id: 3, left: "18%", size: 13, driftX: 34, rotation: 290, delay: 60, duration: 2200, color: "#D9AAA5" },
  { id: 4, left: "24%", size: 9, driftX: -18, rotation: -180, delay: 210, duration: 2600, color: "#C5A16A" },
  { id: 5, left: "30%", size: 12, driftX: 24, rotation: 260, delay: 140, duration: 2350, color: "#FFF9EE" },
  { id: 6, left: "36%", size: 11, driftX: -30, rotation: -250, delay: 40, duration: 2500, color: "#E6AA4E" },
  { id: 7, left: "42%", size: 13, driftX: 20, rotation: 310, delay: 180, duration: 2250, color: "#D9AAA5" },
  { id: 8, left: "48%", size: 10, driftX: -24, rotation: -220, delay: 90, duration: 2400, color: "#C5A16A" },
  { id: 9, left: "54%", size: 12, driftX: 32, rotation: 270, delay: 20, duration: 2550, color: "#D9AAA5" },
  { id: 10, left: "60%", size: 11, driftX: -28, rotation: -280, delay: 150, duration: 2300, color: "#E6AA4E" },
  { id: 11, left: "66%", size: 13, driftX: 22, rotation: 245, delay: 75, duration: 2650, color: "#FFF9EE" },
  { id: 12, left: "72%", size: 10, driftX: -32, rotation: -260, delay: 230, duration: 2400, color: "#D9AAA5" },
  { id: 13, left: "78%", size: 12, driftX: 26, rotation: 295, delay: 120, duration: 2250, color: "#E6AA4E" },
  { id: 14, left: "84%", size: 11, driftX: -20, rotation: -230, delay: 50, duration: 2500, color: "#C5A16A" },
  { id: 15, left: "90%", size: 13, driftX: -34, rotation: 275, delay: 190, duration: 2350, color: "#D9AAA5" },
  { id: 16, left: "94%", size: 10, driftX: -26, rotation: -215, delay: 95, duration: 2600, color: "#E6AA4E" },
  { id: 17, left: "33%", size: 10, driftX: 16, rotation: 210, delay: 260, duration: 2750, color: "#D9AAA5" },
  { id: 18, left: "69%", size: 10, driftX: -18, rotation: -195, delay: 280, duration: 2700, color: "#E6AA4E" },
];

/**
 * Interactive Pushpa-Varsha (shower of rose, marigold & gold petals) overlay
 * triggered on user tap via Anime.js v4. Cleans up automatically after each burst.
 */
export function PushpaVarsha({ burstKey }: PushpaVarshaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (burstKey === 0 || prefersReducedMotion()) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3200);

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [burstKey]);

  useEffect(() => {
    if (!visible || burstKey === 0 || prefersReducedMotion()) return;
    const root = containerRef.current;
    if (!root) return;

    const scope = createScope({ root }).add(() => {
      BURST_PETALS.forEach((petal) => {
        const el = root.querySelector<HTMLElement>(`[data-burst-petal="${petal.id}"]`);
        if (!el) return;

        animate(el, {
          translateY: ["-8vh", "108vh"],
          translateX: [0, petal.driftX, -petal.driftX * 0.45],
          rotate: [0, petal.rotation],
          opacity: [0, 0.92, 0.85, 0],
          scale: [0.85, 1.08, 0.95],
          duration: petal.duration,
          delay: petal.delay,
          ease: "outSine",
        });
      });
    });

    return () => scope.revert();
  }, [visible, burstKey]);

  if (!visible) return null;

  return (
    <div
      key={burstKey}
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {BURST_PETALS.map((petal) => (
        <span
          key={petal.id}
          data-burst-petal={petal.id}
          className="absolute top-0 will-change-transform"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.38,
            borderRadius: "65% 35% 70% 30% / 55% 45% 55% 45%",
            backgroundColor: petal.color,
            border:
              petal.color === "#FFF9EE"
                ? "1px solid rgba(197, 161, 106, 0.55)"
                : undefined,
            opacity: 0,
            boxShadow: "0 2px 6px rgba(83, 31, 41, 0.14)",
          }}
        />
      ))}
    </div>
  );
}
