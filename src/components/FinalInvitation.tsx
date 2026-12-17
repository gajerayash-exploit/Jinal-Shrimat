"use client";

import { useState } from "react";
import { Check, ExternalLink, MapPin, Share2 } from "lucide-react";
import { INVITATION_DATA, getResolvedMapsUrl } from "@/data/invitation";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { AmbientParticles } from "@/components/ornaments/AmbientParticles";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { GoogleMapsQR } from "@/components/GoogleMapsQR";

/**
 * Reusable Location & QR Directions Screen (prepared for activation on the future `/location` route).
 */
export function FinalInvitation() {
  const [copied, setCopied] = useState(false);
  const mapsUrl = getResolvedMapsUrl();

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: INVITATION_DATA.share.title,
          text: INVITATION_DATA.share.text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard && shareUrl) {
      try {
        await navigator.clipboard.writeText(`${INVITATION_DATA.share.text}\n${shareUrl}`);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3200);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  return (
    <section
      id="directions"
      aria-labelledby="final-welcome-heading"
      className="ivory-royal-bg relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
    >
      <JaaliOverlay opacity={0.05} />
      <AmbientParticles density="closing" />

      <div className="relative z-10 w-full max-w-2xl">
        <OrnamentalFrame variant="parchment" innerClassName="text-center">
          <div className="inline-flex items-center gap-2 text-gold-dark">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span className="font-en-sans text-[11px] font-semibold tracking-[0.26em] uppercase">
              {INVITATION_DATA.finalScreen.mapsLabelEn}
            </span>
          </div>

          <h2
            className="font-guj-serif mt-3 text-2xl font-bold text-maroon-deep sm:text-3xl"
            style={{ lineHeight: 1.55 }}
          >
            {INVITATION_DATA.venue.nameGu}
          </h2>
          <p
            className="font-guj-sans mt-1 text-base font-medium text-ink sm:text-lg"
            style={{ lineHeight: 1.7 }}
          >
            {INVITATION_DATA.venue.addressGu}
          </p>

          <div className="my-7 flex flex-col items-center">
            <GoogleMapsQR size="large" />
            <p className="font-en-sans mt-4 text-xs font-semibold tracking-[0.28em] text-maroon uppercase">
              {INVITATION_DATA.finalScreen.scanLabelEn}
            </p>
            <p className="font-en-sans mt-0.5 text-[11px] font-medium tracking-[0.22em] text-gold-dark uppercase">
              {INVITATION_DATA.finalScreen.mapsLabelEn}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-maroon px-7 py-3.5 text-sm font-medium tracking-wider text-cream shadow-[0_12px_28px_-10px_rgba(112,45,58,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
            >
              <MapPin className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="font-en-sans">{INVITATION_DATA.finalScreen.openMapsButtonEn}</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold-light/90" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory px-7 py-3.5 text-sm font-medium tracking-wider text-maroon transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
            >
              {copied ? (
                <Check className="h-4 w-4 text-sage" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              )}
              <span className="font-en-sans">
                {copied
                  ? INVITATION_DATA.finalScreen.linkCopiedEn
                  : INVITATION_DATA.finalScreen.shareButtonEn}
              </span>
            </button>
          </div>

          {copied && (
            <p
              role="status"
              aria-live="polite"
              className="font-guj-sans mt-3 text-sm font-medium text-sage"
            >
              {INVITATION_DATA.finalScreen.linkCopiedGu}
            </p>
          )}

          <LotusDivider className="my-8" />

          <p
            id="final-welcome-heading"
            className="font-guj-serif text-2xl font-bold text-maroon sm:text-3xl"
            style={{ lineHeight: 1.55 }}
          >
            {INVITATION_DATA.finalScreen.welcomeGu}
          </p>
          <p className="font-en-sans mt-2 text-xs font-medium tracking-[0.26em] text-gold-dark uppercase sm:text-sm">
            {INVITATION_DATA.finalScreen.thankYouEn}
          </p>
        </OrnamentalFrame>
      </div>
    </section>
  );
}
