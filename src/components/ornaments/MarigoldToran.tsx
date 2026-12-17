"use client";

/**
 * Traditional Gujarati marigold, jasmine, blush rose, and hanging golden bell toran
 * rendered as a crisp foreground floral garland along the top of the hero arch.
 */
export function MarigoldToran({ className = "" }: { className?: string }) {
  const swags = [
    { cx: 120, r: 16, bellDrop: 38 },
    { cx: 240, r: 18, bellDrop: 46 },
    { cx: 360, r: 15, bellDrop: 34 },
    { cx: 480, r: 20, bellDrop: 52 },
    { cx: 600, r: 15, bellDrop: 34 },
    { cx: 720, r: 18, bellDrop: 46 },
    { cx: 840, r: 16, bellDrop: 38 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 960 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMin slice"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Draped jasmine & sage vine garlands */}
      <path
        d="M 0 18 Q 120 72 240 28 Q 360 72 480 24 Q 600 72 720 28 Q 840 72 960 18"
        stroke="#858A72"
        strokeWidth="2.5"
        strokeOpacity="0.6"
        fill="none"
      />
      <path
        d="M 0 24 Q 120 82 240 34 Q 360 82 480 30 Q 600 82 720 34 Q 840 82 960 24"
        stroke="#FFF9EE"
        strokeWidth="3"
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Sage leaves & blush rose clusters along the top */}
      {[60, 180, 300, 420, 540, 660, 780, 900].map((x, idx) => (
        <g key={`rose-${idx}`} transform={`translate(${x}, ${idx % 2 === 0 ? 32 : 42})`}>
          <ellipse cx="-10" cy="2" rx="8" ry="3.5" transform="rotate(-22 -10 2)" fill="#858A72" fillOpacity="0.7" />
          <ellipse cx="10" cy="2" rx="8" ry="3.5" transform="rotate(22 10 2)" fill="#858A72" fillOpacity="0.7" />
          <circle cx="0" cy="0" r="8.5" fill="#D9AAA5" />
          <circle cx="0" cy="0" r="5" fill="#C48882" />
          <circle cx="0" cy="0" r="2.2" fill="#FFF9EE" fillOpacity="0.75" />
        </g>
      ))}

      {/* Marigold blooms + jasmine strings + hanging antique golden bells */}
      {swags.map((item, idx) => (
        <g key={`swag-${idx}`} transform={`translate(${item.cx}, 28)`}>
          {/* Hanging jasmine drop */}
          <line x1="0" y1="0" x2="0" y2={item.bellDrop} stroke="#C5A16A" strokeWidth="1" />
          <circle cx="0" cy={item.bellDrop * 0.48} r="3" fill="#FFF9EE" stroke="#C5A16A" strokeWidth="0.6" />
          <circle cx="0" cy={item.bellDrop * 0.72} r="2.5" fill="#FFF9EE" stroke="#C5A16A" strokeWidth="0.6" />

          {/* Hanging antique brass bell */}
          <path
            d={`M -6 ${item.bellDrop + 10} C -6 ${item.bellDrop + 2} -3 ${item.bellDrop} 0 ${item.bellDrop} C 3 ${item.bellDrop} 6 ${item.bellDrop + 2} 6 ${item.bellDrop + 10} L 8 ${item.bellDrop + 13} L -8 ${item.bellDrop + 13} Z`}
            fill="#C5A16A"
          />
          <circle cx="0" cy={item.bellDrop + 14.5} r="1.8" fill="#702D3A" />

          {/* Marigold bloom */}
          <circle cx="0" cy="0" r={item.r} fill="#DDA04B" fillOpacity="0.92" />
          <circle cx="0" cy="0" r={item.r * 0.72} fill="#EAA944" />
          <circle cx="0" cy="0" r={item.r * 0.42} fill="#C67827" />
          <circle cx="0" cy="0" r={item.r * 0.18} fill="#702D3A" fillOpacity="0.6" />
        </g>
      ))}
    </svg>
  );
}
