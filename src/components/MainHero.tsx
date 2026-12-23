"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, createScope, createTimeline, onScroll } from "animejs";
import { ChevronDown } from "lucide-react";
import { IMAGE_ASSETS } from "@/data/assets";
import { INVITATION_DATA } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { AmbientParticles } from "@/components/ornaments/AmbientParticles";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { isMobileViewport, prefersReducedMotion } from "@/lib/motion";

interface MainHeroProps {
  isOpened: boolean;
  guestName?: string | null;
}

/**
 * Section 02 — Main Hero.
 * Desktop: spacious 2-column royal editorial spread pairing high-contrast parchment
 * typography with the unobstructed 9:16 `scene-2.mp4` jharokha arch & marigold toran.
 * Mobile: full-bleed `scene-2.mp4` (top marigold toran & bells completely visible!)
 * behind a centered frosted-parchment sanctuary card.
 */
export function MainHero({ isOpened, guestName }: MainHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpened) return;
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const mobile = isMobileViewport();
    const scopeCls = mobile ? ".hero-mobile" : ".hero-desktop";
    const videoZoomCls = mobile ? ".hero-mobile-video-zoom" : ".hero-desktop-video-zoom";

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
      });

      if (!mobile) {
        tl.add(
          ".hero-desktop .hero-arch-reveal",
          {
            scale: [0.95, 1],
            opacity: [0, 1],
            duration: 1000,
          },
          260
        );
      }

      tl.add(
        `${scopeCls} .hero-occasion`,
        {
          opacity: [0, 1],
          translateY: [16, 0],
          duration: 700,
        },
        360
      )
        .add(
          `${scopeCls} .hero-honouree-gu`,
          {
            opacity: [0, 1],
            translateY: [20, 0],
            clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
            duration: 900,
          },
          "-=420"
        )
        .add(
          `${scopeCls} .hero-honouree-en`,
          {
            opacity: [0, 1],
            translateY: [14, 0],
            duration: 800,
          },
          "-=500"
        )
        .add(
          `${scopeCls} .hero-meta-stagger`,
          {
            opacity: [0, 1],
            translateY: [12, 0],
            duration: 650,
            delay: (_el, idx) => (idx ?? 0) * 100,
          },
          "-=450"
        );

      // Scroll-linked gentle internal video zoom (keeps outer borders flush)
      animate(videoZoomCls, {
        scale: [1, mobile ? 1.04 : 1.07],
        ease: "linear",
        autoplay: onScroll({
          target: root,
          enter: "top top",
          leave: "bottom top",
          sync: 0.7,
        }),
      });
    });

    return () => scope.revert();
  }, [isOpened]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label={INVITATION_DATA.hero.occasionGu}
      className="ivory-royal-bg relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden pt-16 pb-8 sm:pt-20 sm:pb-12 md:pt-24 md:pb-16"
    >
      {/* Desktop Ambient Architectural Surround */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden md:block">
        <Image
          src={IMAGE_ASSETS.heroJharokha}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="scale-105 object-cover opacity-15 blur-md"
        />
      </div>

      {/* Mobile Full-Bleed Jharokha Video Backdrop (md:hidden) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 md:hidden">
        <div className="hero-mobile-video-zoom absolute inset-0 will-change-transform">
          <CinematicVideo
            assetKey="hero"
            viewport="mobile"
            active={isOpened}
            priority={true}
            objectPosition="center top"
            className="pointer-events-none absolute inset-0 z-0"
          />
        </div>
        {/* Keep upper marigold toran vivid while giving centered card clean contrast */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(245,237,223,0.06)_0%,rgba(245,237,223,0.3)_34%,rgba(245,237,223,0.46)_76%,rgba(245,237,223,0.82)_100%)]" />
      </div>

      <JaaliOverlay opacity={0.05} />
      <AmbientParticles density="hero" className="z-10" />

      {/* MOBILE FOREGROUND CARD (< 768px) */}
      <div className="hero-mobile relative z-20 mx-3 mt-8 w-full max-w-md rounded-3xl border border-gold/65 bg-cream/82 px-4 py-6 text-center shadow-[0_24px_54px_-16px_rgba(83,31,41,0.34)] backdrop-blur-xs sm:mx-4 sm:mt-12 sm:px-6 sm:py-7 md:hidden">
        <p className="hero-occasion font-en-sans text-[10px] font-semibold tracking-[0.26em] text-gold-dark uppercase">
          ॥ શ્રી ગણેશાય નમઃ ॥
        </p>

        <h2
          className="hero-occasion font-guj-serif mt-1.5 text-xl font-semibold tracking-wider text-maroon sm:mt-2 sm:text-2xl"
          style={{ lineHeight: 1.5 }}
        >
          {INVITATION_DATA.hero.occasionGu}
        </h2>

        <LotusDivider className="my-3 max-w-[10rem] sm:my-3.5 sm:max-w-[11rem]" />

        <div className="py-1">
          <h1
            className="hero-honouree-gu font-guj-serif py-0.5 text-[2rem] font-bold tracking-wide text-maroon-deep sm:py-1 sm:text-4xl"
            style={{ lineHeight: 1.45 }}
          >
            {INVITATION_DATA.hero.honoureeGu}
          </h1>
        </div>

        <p className="hero-honouree-en font-en-serif gold-shimmer-text mt-0.5 text-3xl font-semibold tracking-[0.2em] uppercase sm:mt-1 sm:text-4xl sm:tracking-[0.24em]">
          {INVITATION_DATA.hero.honoureeEn}
        </p>

        <p className="hero-meta-stagger font-en-sans mt-2 text-[10px] font-medium tracking-[0.22em] text-sage uppercase sm:mt-2.5 sm:text-[11px] sm:tracking-[0.24em]">
          {INVITATION_DATA.hero.subtitleEn}
        </p>

        {guestName && (
          <p className="hero-meta-stagger mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold/65 bg-cream/95 px-4 py-1 text-xs shadow-xs">
            <span className="font-guj-sans shrink-0 font-medium text-gold-dark">
              સાદર નિમંત્રણ
            </span>
            <span aria-hidden="true" className="text-gold">
              •
            </span>
            <span className="font-en-serif truncate text-sm font-semibold text-maroon-deep">
              {guestName}
            </span>
          </p>
        )}

        <div className="hero-meta-stagger mt-4 inline-flex flex-col items-center rounded-full border border-gold/65 bg-ivory/95 px-4 py-1.5 shadow-xs sm:mt-5 sm:px-5 sm:py-2">
          <span className="font-en-sans text-[10px] font-semibold tracking-[0.16em] text-maroon uppercase sm:text-[11px] sm:tracking-[0.18em]">
            {INVITATION_DATA.calendar.dateEn}
          </span>
          <span
            className="font-guj-sans mt-0.5 text-[11px] font-medium text-gold-dark sm:text-xs"
            style={{ lineHeight: 1.5 }}
          >
            {INVITATION_DATA.calendar.hinduCalendarGu}
          </span>
        </div>

        <div className="hero-meta-stagger mt-5 sm:mt-6">
          <a
            href="#blessings"
            aria-label={INVITATION_DATA.hero.scrollCueEn}
            className="inline-flex flex-col items-center gap-1 text-gold-dark transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="font-en-sans text-[10px] font-medium tracking-[0.22em] uppercase">
              {INVITATION_DATA.hero.scrollCueEn}
            </span>
            <ChevronDown className="animate-gentle-float h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* DESKTOP 2-COLUMN EDITORIAL SPREAD (>= 768px) */}
      <div className="hero-desktop relative z-20 mx-auto hidden w-full max-w-6xl px-6 md:grid md:grid-cols-12 md:items-stretch md:gap-6 lg:gap-12">
        {/* Left Column: Royal Editorial Typography Sanctuary */}
        <div className="md:col-span-7 md:flex">
          <OrnamentalFrame
            variant="parchment"
            className="h-full w-full"
            innerClassName="flex flex-col items-center justify-center text-center"
          >
            <p className="hero-occasion font-en-sans text-xs font-semibold tracking-[0.32em] text-gold-dark uppercase">
              ॥ શ્રી ગણેશાય નમઃ ॥
            </p>

            <h2
              className="hero-occasion font-guj-serif mt-2.5 text-3xl font-semibold tracking-wider text-maroon lg:text-[2.1rem]"
              style={{ lineHeight: 1.5 }}
            >
              {INVITATION_DATA.hero.occasionGu}
            </h2>

            <LotusDivider className="my-5 max-w-[14rem]" />

            <div className="py-1.5">
              <h1
                className="hero-honouree-gu font-guj-serif py-1 text-5xl font-bold tracking-wide text-maroon-deep lg:text-6xl"
                style={{ lineHeight: 1.45 }}
              >
                {INVITATION_DATA.hero.honoureeGu}
              </h1>
            </div>

            <p className="hero-honouree-en font-en-serif gold-shimmer-text mt-1 text-4xl font-semibold tracking-[0.26em] uppercase lg:text-5xl">
              {INVITATION_DATA.hero.honoureeEn}
            </p>

            <p className="hero-meta-stagger font-en-sans mt-3 text-xs font-medium tracking-[0.28em] text-sage uppercase lg:text-sm">
              {INVITATION_DATA.hero.subtitleEn}
            </p>

            {guestName && (
              <p className="hero-meta-stagger mt-4 inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold/65 bg-cream/95 px-4 py-1 text-xs shadow-xs">
                <span className="font-guj-sans shrink-0 font-medium text-gold-dark">
                  સાદર નિમંત્રણ
                </span>
                <span aria-hidden="true" className="text-gold">
                  •
                </span>
                <span className="font-en-serif truncate text-sm font-semibold text-maroon-deep">
                  {guestName}
                </span>
              </p>
            )}

            <div className="hero-meta-stagger mt-7 inline-flex flex-col items-center rounded-full border border-gold/70 bg-ivory/95 px-6 py-2.5 shadow-[inset_0_1px_0_rgba(255,249,238,0.95),0_10px_24px_-10px_rgba(112,45,58,0.22)]">
              <span className="font-en-sans text-xs font-semibold tracking-[0.22em] text-maroon uppercase">
                {INVITATION_DATA.calendar.dateEn}
              </span>
              <span
                className="font-guj-sans mt-0.5 text-sm font-medium text-gold-dark"
                style={{ lineHeight: 1.55 }}
              >
                {INVITATION_DATA.calendar.hinduCalendarGu}
              </span>
            </div>

            <div className="hero-meta-stagger mt-8">
              <a
                href="#blessings"
                aria-label={INVITATION_DATA.hero.scrollCueEn}
                className="inline-flex flex-col items-center gap-1 text-gold-dark transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="font-en-sans text-[10px] font-medium tracking-[0.24em] uppercase">
                  {INVITATION_DATA.hero.scrollCueEn}
                </span>
                <ChevronDown className="animate-gentle-float h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </OrnamentalFrame>
        </div>

        {/* Right Column: Unobstructed 9:16 Jharokha & Marigold Toran Video Arch */}
        <div className="hero-arch-reveal md:col-span-5 md:flex md:justify-center">
          <div className="royal-video-frame relative mx-auto h-full min-h-[500px] w-full max-w-[380px] overflow-hidden rounded-t-[190px] rounded-b-3xl border-2 border-gold/75 bg-cream p-2 lg:min-h-[630px]">
            <div className="hero-desktop-video-zoom relative h-full w-full overflow-hidden rounded-t-[180px] rounded-b-2xl will-change-transform">
              <CinematicVideo
                assetKey="hero"
                viewport="desktop"
                active={isOpened}
                priority={true}
                objectPosition="center top"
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
    </section>
  );
}
