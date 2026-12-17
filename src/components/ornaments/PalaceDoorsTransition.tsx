"use client";

import { useId } from "react";

interface PalaceDoorsTransitionProps {
  active: boolean;
}

interface PetalSpec {
  id: number;
  top: string;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
}

const DWAR_PETALS: readonly PetalSpec[] = [
  { id: 1, top: "18%", dx: -95, dy: 70, rot: -110, size: 11, color: "#D9AAA5" },
  { id: 2, top: "24%", dx: 110, dy: 85, rot: 125, size: 10, color: "#E6AA4E" },
  { id: 3, top: "34%", dx: -135, dy: 95, rot: -140, size: 12, color: "#D9AAA5" },
  { id: 4, top: "40%", dx: 125, dy: 110, rot: 95, size: 10, color: "#D9AAA5" },
  { id: 5, top: "48%", dx: -105, dy: 120, rot: -85, size: 11, color: "#E6AA4E" },
  { id: 6, top: "52%", dx: 140, dy: 105, rot: 150, size: 12, color: "#D9AAA5" },
  { id: 7, top: "62%", dx: -120, dy: 130, rot: -130, size: 10, color: "#D9AAA5" },
  { id: 8, top: "68%", dx: 95, dy: 125, rot: 115, size: 11, color: "#E6AA4E" },
  { id: 9, top: "76%", dx: -85, dy: 115, rot: -95, size: 10, color: "#D9AAA5" },
  { id: 10, top: "82%", dx: 105, dy: 110, rot: 140, size: 10, color: "#E6AA4E" },
];

function HalfJharokhaDoorSVG({ side }: { side: "left" | "right" }) {
  const patternId = useId();
  const isLeft = side === "left";

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Repeating subtle carved stone jaali lattice on the door panel */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.08]">
        <defs>
          <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M32 4 L60 32 L32 60 L4 32 Z" fill="none" stroke="#9A743B" strokeWidth="0.9" />
            <circle cx="32" cy="32" r="12" fill="none" stroke="#C5A16A" strokeWidth="0.8" />
            <circle cx="32" cy="32" r="2.2" fill="#702D3A" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Ornate antique-gold scalloped panel frame */}
      <div
        className={`pointer-events-none absolute inset-3 rounded-xl border border-gold/60 sm:inset-5 ${
          isLeft ? "border-r-gold/80" : "border-l-gold/80"
        }`}
      >
        <div className="absolute inset-2 rounded-lg border border-gold/35" />
      </div>

      {/* Half-jharokha scalloped arch ornament facing center seam */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 600"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-y-8 h-[calc(100%-4rem)] w-3/4 opacity-65 ${
          isLeft ? "right-4" : "left-4 -scale-x-100"
        }`}
      >
        <path
          d="M 200 40 C 165 48 145 78 152 110 C 118 118 96 146 104 180 C 64 196 44 232 44 282 L 44 560 L 200 560"
          fill="none"
          stroke="#C5A16A"
          strokeWidth="2.2"
        />
        <path
          d="M 200 62 C 172 68 154 94 160 122 C 130 128 112 152 118 182 C 84 196 66 228 66 276 L 66 544 L 200 544"
          fill="none"
          stroke="#9A743B"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Antique Brass Palace Door Ring Handle near center seam */}
      <div
        aria-hidden="true"
        className={`absolute top-1/2 -translate-y-1/2 ${
          isLeft ? "right-4 sm:right-7" : "left-4 sm:left-7"
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-cream/90 shadow-[0_6px_18px_-4px_rgba(83,31,41,0.35)] sm:h-14 sm:w-14">
          <div className="h-7 w-7 rounded-full border-2 border-gold-dark bg-maroon/90 sm:h-8 sm:w-8" />
        </div>
      </div>
    </div>
  );
}

/**
 * Royal Jharokha Dwar-Darshan transition overlay:
 * Two symmetrical carved ivory-and-gold jaali palace doors sealed with a central
 * maroon-and-gold lotus crest, parting smoothly to unveil the Main Hero amidst
 * a golden light seam and delicate Pushpa-Varsha petals.
 */
export function PalaceDoorsTransition({ active }: PalaceDoorsTransitionProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="dwar-doors-layer pointer-events-none fixed inset-0 z-30 flex overflow-hidden opacity-0"
      style={{ perspective: "1400px" }}
    >
      {/* Left Carved Palace Door */}
      <div
        className="dwar-left parchment-surface relative h-full w-1/2 border-r-2 border-maroon/40 shadow-[12px_0_40px_rgba(83,31,41,0.28)] will-change-transform"
        style={{ transformOrigin: "left center" }}
      >
        <HalfJharokhaDoorSVG side="left" />
      </div>

      {/* Right Carved Palace Door */}
      <div
        className="dwar-right parchment-surface relative h-full w-1/2 border-l-2 border-maroon/40 shadow-[-12px_0_40px_rgba(83,31,41,0.28)] will-change-transform"
        style={{ transformOrigin: "right center" }}
      >
        <HalfJharokhaDoorSVG side="right" />
      </div>

      {/* Golden Sunlight Seam along the parting center */}
      <div className="dwar-seam pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-light/90 to-transparent opacity-0 blur-[3px] will-change-transform" />

      {/* Central Royal Maroon & Gold Lotus Seal */}
      <div className="dwar-seal pointer-events-none absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-maroon shadow-[0_0_32px_rgba(197,161,106,0.7)] will-change-transform sm:h-24 sm:w-24">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/70 bg-maroon-deep sm:h-16 sm:w-16">
          <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 sm:h-10 sm:w-10">
            <path
              d="M18 5 C21.5 12 21.5 17 18 23 C14.5 17 14.5 12 18 5 Z"
              fill="#FFF9EE"
              stroke="#C5A16A"
              strokeWidth="1"
            />
            <path
              d="M18 23 C11.5 21 8 16 9.5 10 C14 12.5 16.5 16 18 23 Z"
              fill="#D9AAA5"
              stroke="#C5A16A"
              strokeWidth="0.9"
            />
            <path
              d="M18 23 C24.5 21 28 16 26.5 10 C22 12.5 19.5 16 18 23 Z"
              fill="#D9AAA5"
              stroke="#C5A16A"
              strokeWidth="0.9"
            />
            <circle cx="18" cy="27.5" r="2.2" fill="#E2C99A" />
          </svg>
        </div>
      </div>

      {/* Pushpa-Varsha Celebratory Petals */}
      {DWAR_PETALS.map((petal) => (
        <span
          key={petal.id}
          data-dwar-petal={petal.id}
          data-dx={petal.dx}
          data-dy={petal.dy}
          data-rot={petal.rot}
          className="dwar-petal pointer-events-none absolute left-1/2 -translate-x-1/2 opacity-0 will-change-transform"
          style={{
            top: petal.top,
            width: petal.size,
            height: petal.size * 1.35,
            borderRadius: "65% 35% 70% 30% / 55% 45% 55% 45%",
            backgroundColor: petal.color,
          }}
        />
      ))}
    </div>
  );
}
