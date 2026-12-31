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
 * Mobile: proportional 9:16 `scene-2.mp4` stage with unobstructed golden Om in the center
 * and centered bold typography above and below.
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
        `${scopeCls} .hero-upper-arch`,
        {
          opacity: [0, 1],
          scale: [1.08, 1],
          duration: 1100,
        },
        mobile ? 1300 : 320
      )
        .add(
          `${scopeCls} .hero-occasion`,
          {
            opacity: [0, 1],
            translateY: [10, 0],
            duration: 700,
          },
          mobile ? 1400 : 360
        )
        .add(
          `${scopeCls} .hero-lower-arch`,
          {
            opacity: [0, 1],
            scale: [1.08, 1],
            translateY: [10, 0],
            duration: 1200,
          },
          mobile ? 1500 : "-=500"
        )
        .add(
          `${scopeCls} .hero-honouree-gu`,
          {
            opacity: [0, 1],
            translateY: [12, 0],
            clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
            duration: 850,
          },
          mobile ? 1650 : "-=450"
        )
        .add(
          `${scopeCls} .hero-honouree-en`,
          {
            opacity: [0, 1],
            translateY: [12, 0],
            duration: 750,
          },
          "-=480"
        )
        .add(
          `${scopeCls} .hero-meta-stagger`,
          {
            opacity: [0, 1],
            translateY: [10, 0],
            duration: 650,
            delay: (_el, idx) => (idx ?? 0) * 100,
          },
          "-=420"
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
      className="ivory-royal-bg relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden py-10 sm:py-14 md:py-16"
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

      <JaaliOverlay opacity={0.05} />
      <AmbientParticles density="hero" className="z-10" />

      {/* MOBILE PROPORTIONAL 9:16 JHAROKHA ARCH STAGE (< 768px) */}
      <div className="hero-mobile relative z-20 mx-auto w-full px-3 sm:px-4 md:hidden">
        <div className="royal-video-frame relative mx-auto aspect-[9/16] w-full max-w-[440px] overflow-hidden rounded-3xl border-2 border-gold/70 bg-cream sm:max-w-[500px]">
          <div className="hero-mobile-video-zoom pointer-events-none absolute inset-0 z-0 will-change-transform">
            <CinematicVideo
              assetKey="hero"
              viewport="mobile"
              active={isOpened}
              priority={true}
              objectPosition="center center"
              className="pointer-events-none absolute inset-0 z-0"
            />
          </div>

          {/* Upper Arch Text: centered directly between the two hanging bells (32.5%..43%) */}
          <div className="hero-upper-arch pointer-events-none absolute inset-x-[20%] top-[32.5%] z-20 flex flex-col items-center text-center will-change-transform">
            <p className="hero-occasion font-en-sans text-[11px] font-extrabold tracking-[0.22em] text-maroon uppercase drop-shadow-[0_1px_4px_rgba(255,249,238,0.9)] sm:text-xs">
              ॥ શ્રી ગણેશાય નમઃ ॥
            </p>

            <h2
              className="hero-occasion font-guj-serif mt-1 text-[1.45rem] font-extrabold tracking-wider text-maroon-deep drop-shadow-[0_1px_6px_rgba(255,249,238,0.95)] sm:text-[1.72rem]"
              style={{ lineHeight: 1.32 }}
            >
              {INVITATION_DATA.hero.occasionGu}
            </h2>
          </div>

          {/* Lower Arch Text: strictly below Om (60.5%..92.5%) without overlapping Om or bottom border */}
          <div className="hero-lower-arch pointer-events-auto absolute inset-x-[11%] top-[60.5%] bottom-[7.5%] z-20 flex flex-col items-center justify-center text-center will-change-transform">
            <div className="w-full">
              <h1
                className="hero-honouree-gu font-guj-serif text-[2.05rem] font-extrabold tracking-wide text-maroon-deep drop-shadow-[0_2px_8px_rgba(255,249,238,0.95)] sm:text-[2.45rem]"
                style={{ lineHeight: 1.24 }}
              >
                {INVITATION_DATA.hero.honoureeGu}
              </h1>

              <p className="hero-honouree-en font-en-serif mt-0.5 text-[1.75rem] font-extrabold tracking-[0.22em] text-maroon uppercase drop-shadow-[0_1px_6px_rgba(255,249,238,0.9)] sm:text-[2.15rem]">
                {INVITATION_DATA.hero.honoureeEn}
              </p>

              <p className="hero-meta-stagger font-en-sans mt-1 text-[10.5px] font-extrabold tracking-[0.2em] text-maroon uppercase sm:text-xs">
                {INVITATION_DATA.hero.subtitleEn}
              </p>

              {guestName && (
                <p className="hero-meta-stagger mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-gold/70 bg-ivory/90 px-3 py-0.5 text-[11px] shadow-xs">
                  <span className="font-guj-sans shrink-0 font-bold text-gold-dark">
                    સાદર નિમંત્રણ
                  </span>
                  <span aria-hidden="true" className="text-gold">
                    •
                  </span>
                  <span className="font-en-serif truncate text-xs font-bold text-maroon-deep">
                    {guestName}
                  </span>
                </p>
              )}

              <div className="hero-meta-stagger mt-2 flex flex-col items-center">
                <span className="font-en-sans text-[11.5px] font-extrabold tracking-[0.16em] text-maroon-deep uppercase sm:text-[13px]">
                  {INVITATION_DATA.calendar.dateEn}
                </span>
                <span
                  className="font-guj-sans mt-0.5 text-[12.5px] font-bold text-gold-dark sm:text-sm"
                  style={{ lineHeight: 1.35 }}
                >
                  {INVITATION_DATA.calendar.hinduCalendarGu}
                </span>
              </div>

              <div className="hero-meta-stagger mt-2">
                <a
                  href="#blessings"
                  aria-label={INVITATION_DATA.hero.scrollCueEn}
                  className="inline-flex flex-col items-center gap-0.5 text-maroon transition-colors hover:text-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className="font-en-sans text-[10px] font-extrabold tracking-[0.2em] uppercase">
                    {INVITATION_DATA.hero.scrollCueEn}
                  </span>
                  <ChevronDown className="animate-gentle-float h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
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

            <p className="hero-honouree-en font-en-serif mt-1 text-4xl font-bold tracking-[0.26em] text-maroon uppercase lg:text-5xl">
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
    </section>
  );
}
