"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, createTimeline, onScroll, stagger } from "animejs";
import { Clock, UtensilsCrossed } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { isMobileViewport, observeSectionReveal, prefersReducedMotion } from "@/lib/motion";

/**
 * Section 05 — Bhojan Samarambh (Lunch Celebration).
 * Split editorial glide: desktop brings the maroon-accented card from the left and the
 * uncropped 9:16 festive brass thali video (`scene-6.mp4`) from the right with scroll depth.
 * Mobile stacks cleanly with proportional max-height so the brass thali shines unobstructed.
 */
export function BhojanDetails({ active = true }: { active?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { bhojanCard } = INVITATION_DATA;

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

      tl.add(".bhojan-card-col", {
        opacity: [0, 1],
        translateX: mobile ? [0, 0] : [-36, 0],
        translateY: mobile ? [20, 0] : [0, 0],
        duration: 850,
      })
        .add(
          ".bhojan-video-col",
          {
            opacity: [0, 1],
            translateX: mobile ? [0, 0] : [36, 0],
            translateY: mobile ? [22, 0] : [0, 0],
            scale: [0.94, 1],
            duration: 900,
          },
          "-=650"
        )
        .add(
          ".bhojan-stagger",
          {
            opacity: [0, 1],
            translateY: [12, 0],
            duration: 600,
            delay: stagger(100),
          },
          "-=550"
        );

      disconnectReveal = observeSectionReveal(root, () => tl.play());

      // Subtle internal video scale zoom on scroll (keeps outer card/video heights flush)
      animate(".bhojan-scroll-zoom", {
        scale: [mobile ? 1.04 : 1.06, 1],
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
      scope.revert();
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="bhojan"
      aria-labelledby="bhojan-card-heading"
      className="ivory-silk-brocade relative overflow-hidden py-10 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:items-stretch md:gap-6 lg:gap-12">
          {/* Desktop Left Column / Mobile Top Card */}
          <div className="bhojan-card-col will-change-transform md:col-span-6 md:flex">
            <OrnamentalFrame
              variant="maroon-accent"
              className="h-full w-full"
              innerClassName="flex flex-col items-center justify-center text-center"
            >
              <div className="bhojan-stagger mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-gold bg-maroon text-cream shadow-xs sm:mb-4 sm:h-12 sm:w-12">
                <UtensilsCrossed className="h-5 w-5 text-gold-light" aria-hidden="true" />
              </div>

              <p className="bhojan-stagger font-en-sans text-[11px] font-semibold tracking-[0.24em] text-gold-dark uppercase sm:text-xs sm:tracking-[0.26em]">
                {bhojanCard.titleEn}
              </p>

              <h2
                id="bhojan-card-heading"
                className="bhojan-stagger font-guj-serif mt-2 text-2xl font-bold text-maroon sm:text-4xl"
                style={{ lineHeight: 1.5 }}
              >
                {bhojanCard.headingGu}
              </h2>

              <LotusDivider className="my-4 max-w-[10rem] sm:my-5 sm:max-w-[12rem]" tone="maroon" />

              <p
                className="bhojan-stagger font-guj-sans text-base font-semibold text-maroon-deep sm:text-xl"
                style={{ lineHeight: 1.75 }}
              >
                {bhojanCard.dateLineGu}
              </p>

              <div className="bhojan-stagger mt-4 inline-flex items-center gap-2 rounded-full border border-gold/80 bg-maroon px-5 py-2 text-cream shadow-[inset_0_1px_0_rgba(226,201,154,0.45),0_10px_22px_-8px_rgba(83,31,41,0.45)] sm:mt-5 sm:gap-2.5 sm:px-6 sm:py-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span
                  className="font-guj-serif text-base font-semibold sm:text-xl"
                  style={{ lineHeight: 1.5 }}
                >
                  {bhojanCard.timeLineGu}
                </span>
              </div>

              <p className="bhojan-stagger font-en-serif mt-5 text-base font-medium tracking-wider text-gold-dark sm:mt-6 sm:text-lg">
                {bhojanCard.timeEn}
              </p>
            </OrnamentalFrame>
          </div>

          {/* Right Column: Clean Uncropped 9:16 Brass Thali Video */}
          <div className="bhojan-video-col will-change-transform md:col-span-6 md:flex md:justify-center">
            <div className="royal-video-frame relative mx-auto aspect-[9/16] h-[min(64dvh,500px)] w-auto max-w-full overflow-hidden rounded-3xl border-2 border-gold/70 bg-cream p-1.5 sm:p-2 md:aspect-auto md:h-full md:min-h-[500px] md:w-full md:max-w-[380px] lg:min-h-[620px]">
              <div className="bhojan-scroll-zoom relative h-full w-full overflow-hidden rounded-2xl will-change-transform">
                <CinematicVideo
                  assetKey="bhojan"
                  active={active}
                  objectPosition="center center"
                  className="pointer-events-none absolute inset-0 z-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/15 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
