"use client";

import { useEffect, useId, useRef } from "react";
import { createScope, createTimeline, svg } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";

interface JharokhaArchProps {
  className?: string;
  animateReveal?: boolean;
  showBells?: boolean;
}

/**
 * Symmetrical Gujarati / Rajasthani scalloped jharokha arch filigree SVG
 * with Anime.js v4 SVG stroke drawing, top lotus finial, and hanging bells.
 */
export function JharokhaArch({
  className = "",
  animateReveal = true,
  showBells = true,
}: JharokhaArchProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradId = useId();

  useEffect(() => {
    const root = svgRef.current;
    if (!root || !animateReveal || prefersReducedMotion()) return;

    const scope = createScope({ root }).add(() => {
      const drawables = svg.createDrawable(".jharokha-draw");
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
      });

      tl.add(drawables, {
        draw: ["0 0", "0 1"],
        duration: 1650,
        delay: (_el, idx) => (idx ?? 0) * 180,
      });
    });

    return () => scope.revert();
  }, [animateReveal]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 800 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A743B" />
          <stop offset="35%" stopColor="#DFC28C" />
          <stop offset="65%" stopColor="#C5A16A" />
          <stop offset="100%" stopColor="#8A642D" />
        </linearGradient>
      </defs>

      {/* Outer rectangular heritage trim */}
      <rect
        x="22"
        y="22"
        width="756"
        height="956"
        rx="14"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeOpacity="0.65"
        className="jharokha-draw"
      />

      {/* Inner fine border */}
      <rect
        x="34"
        y="34"
        width="732"
        height="932"
        rx="10"
        stroke={`url(#${gradId})`}
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />

      {/* Symmetrical scalloped royal jharokha arch */}
      <path
        d="M 64 950 L 64 295 C 64 235 95 205 130 190 C 122 155 152 125 190 128 C 202 95 245 78 282 92 C 308 62 355 54 400 30 C 445 54 492 62 518 92 C 555 78 598 95 610 128 C 648 125 678 155 670 190 C 705 205 736 235 736 295 L 736 950"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.92"
        className="jharokha-draw"
      />

      {/* Double inner scalloped shadow line */}
      <path
        d="M 78 945 L 78 302 C 78 248 106 218 140 204 C 134 170 162 142 198 145 C 210 112 250 96 286 108 C 312 80 356 72 400 50 C 444 72 488 80 514 108 C 550 96 590 112 602 145 C 638 142 666 170 660 204 C 694 218 722 248 722 302 L 722 945"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeOpacity="0.6"
        className="jharokha-draw"
      />

      {/* Top Lotus Kalash Finial */}
      <g transform="translate(400, 30)">
        <path
          d="M 0 -16 C 4 -8 7 -3 0 2 C -7 -3 -4 -8 0 -16 Z"
          fill="#C5A16A"
          opacity="0.9"
        />
        <path
          d="M -14 4 C -8 -3 -3 -2 0 4 C 3 -2 8 -3 14 4 C 7 8 -7 8 -14 4 Z"
          fill="#702D3A"
          fillOpacity="0.85"
          stroke="#C5A16A"
          strokeWidth="1"
        />
        <circle cx="0" cy="-18" r="2.5" fill="#DFC28C" />
      </g>

      {/* Ornamental corner rosettes */}
      {[
        [48, 48],
        [752, 48],
        [48, 952],
        [752, 952],
      ].map(([cx, cy], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy})`}>
          <circle r="8" stroke="#C5A16A" strokeWidth="1" fill="#FFF9EE" fillOpacity="0.8" />
          <circle r="3" fill="#702D3A" fillOpacity="0.75" />
        </g>
      ))}

      {/* Delicate Hanging Bells under upper arch eaves */}
      {showBells && (
        <g opacity="0.85">
          {[
            { x: 155, y: 170, len: 42 },
            { x: 245, y: 112, len: 34 },
            { x: 555, y: 112, len: 34 },
            { x: 645, y: 170, len: 42 },
          ].map((bell, idx) => (
            <g key={idx} transform={`translate(${bell.x}, ${bell.y})`}>
              <line x1="0" y1="0" x2="0" y2={bell.len} stroke="#C5A16A" strokeWidth="1.2" />
              <circle cx="0" cy={bell.len * 0.45} r="2.2" fill="#D9AAA5" />
              <path
                d={`M -8 ${bell.len + 13} C -8 ${bell.len + 3} -4 ${bell.len} 0 ${bell.len} C 4 ${bell.len} 8 ${bell.len + 3} 8 ${bell.len + 13} L 10 ${bell.len + 16} L -10 ${bell.len + 16} Z`}
                fill={`url(#${gradId})`}
              />
              <circle cx="0" cy={bell.len + 18} r="2" fill="#702D3A" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
