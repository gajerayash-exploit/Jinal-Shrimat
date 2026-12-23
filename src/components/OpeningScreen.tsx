"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createScope, createTimeline } from "animejs";
import { Sparkles, VolumeX } from "lucide-react";
import { IMAGE_ASSETS } from "@/data/assets";
import { INVITATION_DATA } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { AmbientParticles } from "@/components/ornaments/AmbientParticles";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { PalaceDoorsTransition } from "@/components/ornaments/PalaceDoorsTransition";
import { attachMagneticHover, isMobileViewport, prefersReducedMotion } from "@/lib/motion";

interface OpeningScreenProps {
  isOpen: boolean;
  guestName?: string | null;
  onEnter: (withMusic: boolean) => void;
  onHeroPeek?: () => void;
  onUserGestureMusic?: () => void;
}

/**
 * Section 01 — Invitation Opening.
 * Features the Royal Jharokha Dwar-Darshan (carved ivory-and-gold palace doors parting)
 * + subtle Pushpa-Varsha petal drift triggered on click via Anime.js v4.
 */
export function OpeningScreen({
  isOpen,
  guestName,
  onEnter,
  onHeroPeek,
  onUserGestureMusic,
}: OpeningScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopBtnRef = useRef<HTMLButtonElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const pendingMusicRef = useRef(false);
  const onEnterRef = useRef(onEnter);
  const onHeroPeekRef = useRef(onHeroPeek);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    onHeroPeekRef.current = onHeroPeek;
  }, [onHeroPeek]);

  // Entrance timeline + desktop magnetic pointer micro-interaction
  useEffect(() => {
    if (isOpen) {
      setExiting(false);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const detachDesktop = attachMagneticHover(desktopBtnRef.current, 6);
    const detachMobile = attachMagneticHover(mobileBtnRef.current, 6);

    if (prefersReducedMotion()) {
      return () => {
        detachDesktop();
        detachMobile();
      };
    }

    const mobile = isMobileViewport();
    const scopeCls = mobile ? ".opening-mobile" : ".opening-desktop";

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
      });

      tl.add(`${scopeCls} .opening-media-reveal`, {
        scale: [0.95, 1],
        opacity: [0, 1],
        duration: 950,
      }).add(
        `${scopeCls} .opening-card-stagger`,
        {
          opacity: [0, 1],
          translateY: [18, 0],
          filter: ["blur(4px)", "blur(0px)"],
          duration: 750,
          delay: (_el, idx) => (idx ?? 0) * 95,
        },
        "-=550"
      );
    });

    return () => {
      detachDesktop();
      detachMobile();
      scope.revert();
    };
  }, [isOpen]);

  // Royal Jharokha Dwar-Darshan exit sequence when exiting becomes true
  useEffect(() => {
    if (!exiting || isOpen) return;
    const root = rootRef.current;
    if (!root) return;

    const mobile = isMobileViewport();

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        onComplete: () => onEnterRef.current(pendingMusicRef.current),
      });

      // Step 1: Close carved palace doors over the opening cover
      tl.add(".opening-cover-layer", {
        opacity: [1, 0],
        scale: [1, 0.97],
        duration: 360,
        ease: "outQuad",
      })
        .add(
          ".dwar-doors-layer",
          {
            opacity: [0, 1],
            duration: 360,
            ease: "outQuad",
          },
          0
        )
        // Step 2: Reveal live MainHero directly behind the closed doors
        .add(
          ".opening-solid-bg",
          {
            opacity: [1, 0],
            duration: 80,
            onBegin: () => {
              onHeroPeekRef.current?.();
            },
          },
          350
        )
        // Step 3: Ignite golden seam & unseal central royal lotus crest
        .add(
          ".dwar-seam",
          {
            opacity: [0, 1],
            scaleY: [0.35, 1.05],
            duration: 480,
            ease: "outCubic",
          },
          380
        )
        .add(
          ".dwar-seal",
          {
            rotate: [0, 24],
            scale: [1, 1.24],
            opacity: [1, 0],
            duration: 480,
            ease: "outCubic",
          },
          380
        )
        // Step 4: Part palace doors gracefully left & right to unveil MainHero (~2.4s total)
        .add(
          ".dwar-left",
          {
            translateX: ["0%", "-102%"],
            rotateY: mobile ? [0, 0] : [0, 16],
            duration: 1650,
            ease: "inOutCubic",
          },
          720
        )
        .add(
          ".dwar-right",
          {
            translateX: ["0%", "102%"],
            rotateY: mobile ? [0, 0] : [0, -16],
            duration: 1650,
            ease: "inOutCubic",
          },
          720
        )
        .add(
          ".dwar-seam",
          {
            opacity: [1, 0],
            duration: 950,
            ease: "outQuad",
          },
          1050
        );

      // Step 5: Subtle Pushpa-Varsha petals drifting outward along the parting seam
      root.querySelectorAll<HTMLElement>(".dwar-petal").forEach((petal, idx) => {
        const dx = Number(petal.dataset.dx ?? 0);
        const dy = Number(petal.dataset.dy ?? 80);
        const rot = Number(petal.dataset.rot ?? 90);

        tl.add(
          petal,
          {
            opacity: [0, 0.85, 0],
            translateX: [0, dx],
            translateY: [0, dy],
            rotate: [0, rot],
            duration: 1500,
            ease: "outCubic",
          },
          740 + idx * 55
        );
      });
    });

    return () => scope.revert();
  }, [exiting, isOpen]);

  const handleAction = (withMusic: boolean) => {
    if (exiting) return;
    pendingMusicRef.current = withMusic;

    // Trigger audio synchronously within the user gesture
    if (withMusic) {
      onUserGestureMusic?.();
    }

    if (prefersReducedMotion()) {
      onEnter(withMusic);
      return;
    }

    setExiting(true);
  };

  if (isOpen) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={INVITATION_DATA.opening.openButtonEn}
      className="fixed inset-0 z-50 flex min-h-[100dvh] w-full items-center justify-center overflow-hidden"
    >
      {/* Opaque royal ivory backdrop that drops out cleanly once Dwar-Darshan doors close */}
      <div className="opening-solid-bg ivory-royal-bg pointer-events-none fixed inset-0 z-0">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 hidden md:block">
          <Image
            src={IMAGE_ASSETS.heroJharokha}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="scale-105 object-cover opacity-18 blur-md"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,237,223,0.48)_0%,rgba(245,237,223,0.92)_75%)]" />
        </div>
        <JaaliOverlay opacity={0.05} />
      </div>

      {/* Opening Cover Content Layer */}
      <div className="opening-cover-layer relative z-10 flex h-[100dvh] max-h-[100dvh] w-full items-center justify-center overflow-hidden">
        <AmbientParticles density="opening" />

        {/* MOBILE EXPERIENCE (< 768px): Sculpted Unobstructed 9:16 Jharokha Video Stage + Compact Top/Bottom Royal Chrome */}
        <div className="opening-mobile pt-safe pb-safe relative flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-3 md:hidden">
          {/* Top Compact Sacred Header */}
          <div className="shrink-0 pt-1 text-center">
            <p
              className="opening-card-stagger font-guj-serif text-[1.05rem] font-bold tracking-wide text-maroon-deep sm:text-lg"
              style={{ lineHeight: 1.4 }}
            >
              {INVITATION_DATA.opening.mantraGu}
            </p>
            <p className="opening-card-stagger mt-0.5 flex items-center justify-center gap-2">
              <span
                className="font-guj-serif text-sm font-bold text-maroon sm:text-base"
                style={{ lineHeight: 1.35 }}
              >
                {INVITATION_DATA.honouree.gu}
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
              <span className="font-en-serif gold-shimmer-text text-sm font-semibold tracking-[0.2em] uppercase sm:text-base">
                {INVITATION_DATA.honouree.en}
              </span>
            </p>
            <p className="opening-card-stagger font-en-sans mt-0.5 text-[8.5px] font-semibold tracking-[0.26em] text-gold-dark uppercase">
              {INVITATION_DATA.occasion.en}
            </p>
            {guestName && (
              <p className="opening-card-stagger mt-1 inline-flex max-w-[92vw] items-center gap-1.5 rounded-full border border-gold/65 bg-cream/90 px-3 py-0.5 text-[11px] shadow-xs">
                <span className="font-guj-sans shrink-0 font-medium text-gold-dark">
                  સાદર નિમંત્રણ
                </span>
                <span aria-hidden="true" className="text-gold">
                  •
                </span>
                <span className="font-en-serif truncate font-semibold text-maroon-deep">
                  {guestName}
                </span>
              </p>
            )}
          </div>

          {/* Centerpiece Unobstructed Arched Video Stage (Ganesha + Glowing Brass Diya) */}
          <div className="opening-media-reveal relative my-2 flex min-h-0 w-full flex-1 items-center justify-center">
            <div className="royal-video-frame relative aspect-[9/16] h-full max-h-[min(65dvh,620px)] max-w-[min(92vw,370px)] overflow-hidden rounded-t-[160px] rounded-b-3xl border-2 border-gold/75 bg-cream p-1.5">
              <div className="relative h-full w-full overflow-hidden rounded-t-[152px] rounded-b-2xl">
                <CinematicVideo
                  assetKey="opening"
                  viewport="mobile"
                  active={!isOpen && !exiting}
                  priority={true}
                  observeVisibility={false}
                  objectPosition="center center"
                  className="pointer-events-none absolute inset-0 z-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/12 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Bottom Compact Royal CTA Dock */}
          <div className="opening-card-stagger flex w-full max-w-xs shrink-0 flex-col items-center gap-1.5 pb-1">
            <button
              ref={mobileBtnRef}
              type="button"
              onClick={() => handleAction(true)}
              className="royal-btn-primary group relative inline-flex min-h-[48px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border border-gold bg-maroon px-5 py-2 text-cream hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:min-h-[52px] sm:px-6 sm:py-2.5"
            >
              <span
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-gold-light/35 to-transparent"
              />
              <span className="font-guj-serif relative flex items-center gap-2 text-base font-semibold tracking-wide text-cream sm:text-lg">
                <Sparkles className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{INVITATION_DATA.opening.openButtonGu}</span>
                <Sparkles className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              </span>
              <span className="font-en-sans relative mt-0.5 text-[10px] font-medium tracking-[0.26em] text-gold-light uppercase">
                {INVITATION_DATA.opening.openButtonEn}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleAction(false)}
              className="font-guj-sans inline-flex min-h-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-maroon/85 hover:bg-ivory/80 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <VolumeX className="h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>{INVITATION_DATA.opening.silentContinueGu}</span>
            </button>
          </div>
        </div>

        {/* DESKTOP EXPERIENCE (>= 768px): 2-Column Royal Cover */}
        <div className="opening-desktop relative z-10 mx-auto hidden w-full max-w-5xl px-6 py-10 md:grid md:grid-cols-12 md:items-stretch md:gap-6 lg:gap-12">
          <div className="opening-media-reveal md:col-span-5 md:flex md:justify-center">
            <div className="royal-video-frame relative mx-auto h-full min-h-[500px] w-full max-w-[380px] overflow-hidden rounded-t-[190px] rounded-b-3xl border-2 border-gold/75 bg-cream p-2 lg:min-h-[620px]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[180px] rounded-b-2xl">
                <CinematicVideo
                  assetKey="opening"
                  viewport="desktop"
                  active={!isOpen && !exiting}
                  priority={true}
                  observeVisibility={false}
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

          <div className="md:col-span-7 md:flex">
            <OrnamentalFrame
              variant="parchment"
              className="h-full w-full"
              innerClassName="flex flex-col items-center justify-center text-center"
            >
              <div className="opening-card-stagger flex flex-col items-center">
                <DiyaAccent size="md" />
                <p
                  className="font-guj-serif mt-3 text-2xl font-bold tracking-wide text-maroon-deep lg:text-[1.75rem]"
                  style={{ lineHeight: 1.5 }}
                >
                  {INVITATION_DATA.opening.mantraGu}
                </p>
              </div>

              <LotusDivider className="my-5 max-w-[14rem]" />

              <p className="opening-card-stagger font-en-sans text-xs font-semibold tracking-[0.28em] text-gold-dark uppercase">
                {INVITATION_DATA.occasion.en}
              </p>

              <h1
                className="opening-card-stagger font-guj-serif mt-3 py-1 text-4xl font-bold text-maroon lg:text-5xl"
                style={{ lineHeight: 1.45 }}
              >
                {INVITATION_DATA.honouree.gu}
              </h1>

              <p className="opening-card-stagger font-en-serif gold-shimmer-text mt-1 text-3xl font-semibold tracking-[0.26em] uppercase lg:text-4xl">
                {INVITATION_DATA.honouree.en}
              </p>

              <p className="opening-card-stagger font-en-sans mt-3 text-xs font-medium tracking-[0.22em] text-sage uppercase">
                {INVITATION_DATA.calendar.dateEn}
              </p>

              {guestName && (
                <p className="opening-card-stagger mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/70 bg-ivory/95 px-4 py-1.5 text-xs shadow-xs">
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

              <div className="opening-card-stagger mx-auto mt-7 flex w-full max-w-xs flex-col items-center gap-3">
                <button
                  ref={desktopBtnRef}
                  type="button"
                  onClick={() => handleAction(true)}
                  className="royal-btn-primary group relative inline-flex min-h-[54px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border border-gold bg-maroon px-8 py-3 text-cream hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-gold-light/35 to-transparent"
                  />
                  <span className="font-guj-serif relative flex items-center gap-2 text-lg font-semibold tracking-wide text-cream sm:text-xl">
                    <Sparkles className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                    <span>{INVITATION_DATA.opening.openButtonGu}</span>
                    <Sparkles className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  </span>
                  <span className="font-en-sans relative mt-0.5 text-[10px] font-medium tracking-[0.28em] text-gold-light uppercase">
                    {INVITATION_DATA.opening.openButtonEn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAction(false)}
                  className="font-guj-sans inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-maroon/85 transition-colors hover:bg-ivory hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <VolumeX className="h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>{INVITATION_DATA.opening.silentContinueGu}</span>
                  <span className="font-en-sans text-[10px] text-gold-dark">
                    · {INVITATION_DATA.opening.silentContinueEn}
                  </span>
                </button>
              </div>
            </OrnamentalFrame>
          </div>
        </div>
      </div>

      {/* Royal Jharokha Dwar-Darshan Parting Doors Layer */}
      <PalaceDoorsTransition active={exiting} />
    </div>
  );
}
