"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, createScope, createTimeline, onScroll } from "animejs";
import { CalendarPlus, Clock, Download, UtensilsCrossed } from "lucide-react";
import { IMAGE_ASSETS } from "@/data/assets";
import { INVITATION_DATA } from "@/data/invitation";
import { downloadIcsFile, getGoogleCalendarUrl } from "@/lib/calendar";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { isMobileViewport, observeSectionReveal, prefersReducedMotion } from "@/lib/motion";

/**
 * Section 04 — Formal Digital Invitation.
 * Showcases `scene-5.mp4` (3D floating handmade ivory parchment card with roses,
 * marigolds & golden light sweep) framed inside a lush desktop palace backdrop with
 * 3D perspective parchment unfold and blur-to-sharp staggered text reveals.
 */
export function FormalInvitation({ active = true }: { active?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!active) return;
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const mobile = isMobileViewport();
    let disconnectReveal: (() => void) | null = null;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
        autoplay: false,
      });

      tl.add(".invitation-stage", {
        opacity: [0, 1],
        scale: [0.95, 1],
        translateY: [mobile ? 16 : 26, 0],
        rotateX: mobile ? [0, 0] : [5, 0],
        duration: 850,
      })
        .add(
          ".invitation-arch-content",
          {
            opacity: [0, 1],
            scale: [1.14, 1],
            duration: 2000,
            ease: "outCubic",
          },
          "-=600"
        )
        .add(
          ".invitation-schedule",
          {
            opacity: [0, 1],
            translateY: [16, 0],
            duration: 650,
          },
          "-=900"
        );

      disconnectReveal = observeSectionReveal(root, () => tl.play());

      if (!mobile) {
        animate(".invitation-video-zoom", {
          scale: [1.05, 1],
          ease: "linear",
          autoplay: onScroll({
            target: root,
            enter: "bottom top",
            leave: "top bottom",
            sync: 0.7,
          }),
        });
      }
    });

    return () => {
      disconnectReveal?.();
      scope.revert();
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      aria-labelledby="formal-invitation-heading"
      className="ivory-royal-bg relative overflow-hidden py-6 sm:py-20"
      style={{ perspective: "1200px" }}
    >
      {/* Desktop Ambient Architectural Surround */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <Image
          src={IMAGE_ASSETS.palaceAlcove}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="scale-105 object-cover opacity-15 blur-md"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,237,223,0.5)_0%,rgba(245,237,223,0.92)_75%)]" />
      </div>

      <JaaliOverlay opacity={0.045} />

      <div className="relative z-10 mx-auto max-w-5xl px-3 sm:px-6">
        {/* Proportional 9:16 Cinema Parchment Card Stage */}
        <div className="invitation-stage royal-video-frame relative mx-auto aspect-[9/16] w-full max-w-[440px] overflow-hidden rounded-3xl border-2 border-gold/70 bg-cream will-change-transform sm:max-w-[500px]">
          <div className="invitation-video-zoom pointer-events-none absolute inset-0 z-0 will-change-transform">
            <CinematicVideo
              assetKey="formalInvitation"
              active={active}
              objectPosition="center center"
              className="pointer-events-none absolute inset-0 z-0"
            />
          </div>

          {/* Diagonal soft gold light sweep overlay */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            <div className="animate-light-sweep absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-gold-light/18 to-transparent" />
          </div>

          {/* Safe Arch Inset: content scales down smoothly from 1.14 -> 1 to fit inside the parchment */}
          <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-[13%] pt-[19%] pb-[22%] text-center">
            <div className="invitation-arch-content flex w-full flex-col items-center will-change-transform">
              <p
                id="formal-invitation-heading"
                className="font-en-sans text-[9.5px] font-bold tracking-[0.22em] text-maroon uppercase sm:text-[11px] sm:tracking-[0.24em]"
              >
                {INVITATION_DATA.formalInvitation.headingEn}
              </p>

              <LotusDivider className="my-1.5 max-w-[7.5rem] sm:my-3 sm:max-w-[10.5rem]" />

              <div className="w-full space-y-1 sm:space-y-1.5">
                {INVITATION_DATA.formalInvitation.paragraph1Gu.map((line) => {
                  const honoureeGu = INVITATION_DATA.honouree.gu;
                  const startsWithHonouree = line.startsWith(honoureeGu);

                  return (
                    <p
                      key={line}
                      className="font-guj-serif text-[0.76rem] font-semibold text-ink sm:text-[0.98rem]"
                      style={{ lineHeight: 1.55 }}
                    >
                      {startsWithHonouree ? (
                        <>
                          <strong className="font-bold text-maroon-deep">
                            {honoureeGu}
                          </strong>
                          {line.slice(honoureeGu.length)}
                        </>
                      ) : (
                        line
                      )}
                    </p>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="my-1.5 flex items-center justify-center gap-2 sm:my-2.5"
              >
                <span className="h-1 w-1 rounded-full bg-gold sm:h-1.5 sm:w-1.5" />
                <span className="h-1.5 w-1.5 rounded-full bg-maroon/80 sm:h-2 sm:w-2" />
                <span className="h-1 w-1 rounded-full bg-gold sm:h-1.5 sm:w-1.5" />
              </div>

              <div className="w-full space-y-1 sm:space-y-1.5">
                {INVITATION_DATA.formalInvitation.paragraph2Gu.map((line) => (
                  <p
                    key={line}
                    className="font-guj-sans text-[0.74rem] font-semibold text-maroon-deep sm:text-[0.92rem]"
                    style={{ lineHeight: 1.55 }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <LotusDivider
                className="my-1.5 max-w-[7.5rem] sm:my-3 sm:max-w-[10.5rem]"
                tone="maroon"
              />

              <p className="font-en-serif mx-auto w-full whitespace-pre-line text-center text-[10.5px] font-bold italic leading-snug text-maroon-deep/90 sm:text-sm">
                {INVITATION_DATA.formalInvitation.translationEn}
              </p>
            </div>
          </div>
        </div>

        {/* Clean 2-Step Sunday Program Schedule Strip */}
        <div className="invitation-schedule royal-card-shadow mx-auto mt-6 w-full max-w-[440px] rounded-2xl border border-gold/65 bg-cream/95 px-4 py-4 text-center sm:mt-8 sm:max-w-[500px] sm:px-6 sm:py-5">
          <p className="font-en-sans text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
            {INVITATION_DATA.calendar.dateEn} • PROGRAM SCHEDULE
          </p>
          <div className="mt-3.5 grid grid-cols-2 items-center divide-x divide-gold/40">
            <div className="flex flex-col items-center px-2 sm:px-4">
              <span className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold bg-maroon text-gold-light shadow-xs">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-en-serif text-lg font-bold text-maroon-deep sm:text-xl">
                {INVITATION_DATA.eventTiming.ceremonyTimeLabelEn}
              </p>
              <p
                className="font-guj-serif mt-0.5 text-sm font-semibold text-maroon sm:text-base"
                style={{ lineHeight: 1.45 }}
              >
                {INVITATION_DATA.ceremonyCard.headingGu}
              </p>
              <p className="font-en-sans mt-0.5 text-[10px] tracking-[0.14em] text-sage uppercase">
                Shrimant Sanskar
              </p>
            </div>

            <div className="flex flex-col items-center px-2 sm:px-4">
              <span className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold bg-maroon text-gold-light shadow-xs">
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-en-serif text-lg font-bold text-maroon-deep sm:text-xl">
                {INVITATION_DATA.eventTiming.bhojanTimeLabelEn}
              </p>
              <p
                className="font-guj-serif mt-0.5 text-sm font-semibold text-maroon sm:text-base"
                style={{ lineHeight: 1.45 }}
              >
                {INVITATION_DATA.bhojanCard.headingGu}
              </p>
              <p className="font-en-sans mt-0.5 text-[10px] tracking-[0.14em] text-sage uppercase">
                {INVITATION_DATA.bhojanCard.titleEn}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-gold/30 pt-3.5">
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold/80 bg-maroon px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-cream uppercase shadow-xs transition-colors hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span className="font-en-sans">Add to Calendar</span>
            </a>

            <button
              type="button"
              onClick={downloadIcsFile}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-gold/75 bg-ivory/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-maroon uppercase transition-colors hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Download className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span className="font-en-sans">Save .ICS</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
