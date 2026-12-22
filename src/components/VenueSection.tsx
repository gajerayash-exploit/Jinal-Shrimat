"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope, createTimeline, onScroll, stagger } from "animejs";
import {
  ExternalLink,
  MapPin,
  Navigation as NavigationIcon,
  QrCode,
  Share2,
  X,
} from "lucide-react";
import { INVITATION_DATA, getResolvedMapsUrl } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { GoogleMapsQR } from "@/components/GoogleMapsQR";
import {
  attachMagneticHover,
  isMobileViewport,
  observeSectionReveal,
  prefersReducedMotion,
} from "@/lib/motion";
import { getWhatsAppShareUrl } from "@/lib/share";

/**
 * Section 06 — Venue Introduction.
 * Cinematic corridor approach: Anime.js v4 scroll-linked scale-settle glides down
 * the rose-petal royal walkway (`scene-7.mp4`) toward Speed Well Party Plot, Rajkot,
 * with Open in Google Maps and direct WhatsApp Share Location actions.
 */
export function VenueSection({ active = true }: { active?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const mapsBtnRef = useRef<HTMLAnchorElement>(null);
  const shareLocRef = useRef<HTMLAnchorElement>(null);
  const [qrOpen, setQrOpen] = useState(false);

  const mapsUrl = getResolvedMapsUrl();
  const whatsappLocationUrl = getWhatsAppShareUrl(
    `${INVITATION_DATA.share.locationText}\n${mapsUrl}`
  );

  useEffect(() => {
    if (!qrOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setQrOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [qrOpen]);

  useEffect(() => {
    if (!active) return;
    const root = sectionRef.current;
    const detachMaps = attachMagneticHover(mapsBtnRef.current, 5);
    const detachShare = attachMagneticHover(shareLocRef.current, 5);
    if (!root || prefersReducedMotion()) {
      return () => {
        detachMaps();
        detachShare();
      };
    }

    const mobile = isMobileViewport();
    let disconnectReveal: (() => void) | null = null;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
        autoplay: false,
      });

      tl.add(".venue-media", {
        opacity: [0, 1],
        scale: [0.95, 1],
        duration: 900,
      }).add(
        ".venue-stagger",
        {
          opacity: [0, 1],
          translateY: [mobile ? 14 : 20, 0],
          duration: 700,
          delay: stagger(110),
        },
        "-=550"
      );

      disconnectReveal = observeSectionReveal(root, () => tl.play());

      animate(".venue-walkway-zoom", {
        scale: [mobile ? 1.05 : 1.09, 1],
        ease: "linear",
        autoplay: onScroll({
          target: root,
          enter: "bottom top",
          leave: "top bottom",
          sync: 0.7,
        }),
      });
    });

    return () => {
      disconnectReveal?.();
      detachMaps();
      detachShare();
      scope.revert();
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="venue"
      aria-labelledby="venue-heading"
      className="ivory-royal-bg relative overflow-hidden py-10 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        <div className="mb-7 text-center sm:mb-10">
          <div className="venue-stagger flex items-center justify-center gap-2 sm:gap-3">
            <DiyaAccent size="sm" />
            <h2
              id="venue-heading"
              className="font-guj-serif text-2xl font-bold text-maroon sm:text-4xl"
              style={{ lineHeight: 1.5 }}
            >
              {INVITATION_DATA.venue.headingGu}
            </h2>
            <DiyaAccent size="sm" />
          </div>
          <LotusDivider className="mt-4 sm:mt-5" />
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:items-stretch md:gap-6 lg:gap-12">
          {/* Scene 7 Video: Rose-Petal Royal Palace Walkway */}
          <div className="venue-media md:col-span-5 md:flex md:justify-center">
            <div className="royal-video-frame relative mx-auto aspect-[9/16] h-[min(64dvh,500px)] w-auto max-w-full overflow-hidden rounded-t-[190px] rounded-b-3xl border-2 border-gold/70 bg-cream p-1.5 sm:p-2 md:aspect-auto md:h-full md:min-h-[500px] md:w-full md:max-w-[380px] lg:min-h-[620px]">
              <div className="venue-walkway-zoom relative h-full w-full overflow-hidden rounded-t-[180px] rounded-b-2xl will-change-transform">
                <CinematicVideo
                  assetKey="venue"
                  active={active}
                  objectPosition="center center"
                  className="pointer-events-none absolute inset-0 z-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/20 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Venue Architecture & Navigation Card */}
          <div className="md:col-span-7 md:flex">
            <OrnamentalFrame
              variant="parchment"
              className="h-full w-full"
              innerClassName="flex flex-col justify-center text-center md:text-left"
            >
              <div className="venue-stagger inline-flex items-center gap-2 rounded-full border border-gold/55 bg-ivory px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-maroon uppercase sm:text-xs">
                <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="font-en-sans">Venue</span>
              </div>

              <h3
                className="venue-stagger font-guj-serif mt-4 text-2xl font-bold text-maroon-deep sm:mt-5 sm:text-4xl"
                style={{ lineHeight: 1.55 }}
              >
                {INVITATION_DATA.venue.nameGu}
              </h3>

              <p
                className="venue-stagger font-guj-sans mt-1.5 text-base font-medium text-ink sm:mt-2 sm:text-xl"
                style={{ lineHeight: 1.75 }}
              >
                {INVITATION_DATA.venue.addressGu}
              </p>

              <div className="venue-stagger my-5 h-px w-full bg-gradient-to-r from-gold/55 via-gold/25 to-transparent sm:my-6" />

              <p className="venue-stagger font-en-serif text-xl font-semibold tracking-wider text-maroon uppercase sm:text-[1.7rem]">
                {INVITATION_DATA.venue.nameEn}
              </p>
              <p className="venue-stagger font-en-sans mt-1 text-[11px] font-medium tracking-[0.2em] text-sage uppercase sm:mt-1.5 sm:text-sm sm:tracking-[0.22em]">
                {INVITATION_DATA.venue.addressEn}
              </p>

              <div className="venue-stagger mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap md:justify-start">
                <a
                  ref={mapsBtnRef}
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="royal-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-gold bg-maroon px-6 py-3.5 text-sm font-medium tracking-wider text-cream hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
                >
                  <NavigationIcon className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span className="font-en-sans">{INVITATION_DATA.venue.mapsButtonEn}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold-light/90" aria-hidden="true" />
                </a>

                <a
                  ref={shareLocRef}
                  href={whatsappLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share venue location directly on WhatsApp"
                  className="royal-btn-secondary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory/95 px-6 py-3.5 text-sm font-medium tracking-wider text-maroon hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
                >
                  <Share2 className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span className="font-en-sans">{INVITATION_DATA.venue.shareLocationButtonEn}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold-dark/80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={qrOpen}
                  className="royal-btn-secondary inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory/95 px-5 py-3.5 text-sm font-medium tracking-wider text-maroon hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
                >
                  <QrCode className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span className="font-en-sans">Show QR</span>
                </button>
              </div>
            </OrnamentalFrame>
          </div>
        </div>
      </div>

      {/* Directions QR Code Modal */}
      {qrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="venue-qr-title"
          onClick={() => setQrOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/55 px-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl border-2 border-gold/80 bg-cream p-6 text-center shadow-[0_28px_64px_-16px_rgba(40,12,18,0.55)]"
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close directions QR code"
              className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-ivory/90 text-maroon transition-colors hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="font-en-sans text-[10px] font-semibold tracking-[0.24em] text-gold-dark uppercase">
              {INVITATION_DATA.finalScreen.scanLabelEn}
            </p>
            <h3
              id="venue-qr-title"
              className="font-guj-serif mt-1.5 text-xl font-bold text-maroon-deep"
              style={{ lineHeight: 1.45 }}
            >
              {INVITATION_DATA.venue.nameGu}
            </h3>
            <p
              className="font-guj-sans text-sm font-medium text-ink"
              style={{ lineHeight: 1.5 }}
            >
              {INVITATION_DATA.venue.addressGu}
            </p>

            <div className="my-4 flex justify-center">
              <GoogleMapsQR size="large" />
            </div>

            <p className="font-en-sans mb-4 text-[10px] font-semibold tracking-[0.24em] text-maroon uppercase">
              {INVITATION_DATA.finalScreen.mapsLabelEn}
            </p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-gold bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-cream uppercase hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <NavigationIcon className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="font-en-sans">{INVITATION_DATA.venue.mapsButtonEn}</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold-light/90" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
