"use client";

import Image from "next/image";
import { INVITATION_DATA } from "@/data/invitation";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";

interface GaneshaHeroProps {
  compact?: boolean;
}

/**
 * Reusable sacred Ganesha medallion card with glowing antique-gold halo and flanking diyas.
 */
export function GaneshaHero({ compact = false }: GaneshaHeroProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute rounded-full bg-radial from-gold-light/45 via-gold/15 to-transparent blur-2xl"
          style={{
            width: compact ? 220 : 280,
            height: compact ? 220 : 280,
          }}
        />

        <div
          aria-hidden="true"
          className="absolute rounded-full border border-gold/45"
          style={{
            width: compact ? 186 : 236,
            height: compact ? 186 : 236,
          }}
        />

        <div
          className={`relative overflow-hidden rounded-full border-2 border-gold/55 bg-ivory shadow-[0_12px_40px_-10px_rgba(154,116,59,0.35)] ${
            compact ? "h-44 w-44 sm:h-48 sm:w-48" : "h-48 w-48 sm:h-56 sm:w-56"
          }`}
        >
          <Image
            src="/images/ganesha-medallion.png"
            alt={INVITATION_DATA.opening.ganeshaAlt}
            fill
            priority
            sizes="(max-width: 640px) 192px, 224px"
            className="object-cover scale-[1.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_58%,rgba(245,237,223,0.85)_98%)]"
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 sm:gap-4">
        <DiyaAccent size="sm" className="hidden sm:inline-flex" />
        <p
          className="font-guj-serif px-1 py-1 text-xl font-semibold tracking-wide text-maroon sm:text-2xl md:text-[1.7rem]"
          style={{ lineHeight: 1.55 }}
        >
          {INVITATION_DATA.opening.mantraGu}
        </p>
        <DiyaAccent size="sm" className="hidden sm:inline-flex" />
      </div>
    </div>
  );
}
