"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, createScope, createTimeline, onScroll } from "animejs";
import { IMAGE_ASSETS } from "@/data/assets";
import { INVITATION_DATA } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { isMobileViewport, observeSectionReveal, prefersReducedMotion } from "@/lib/motion";

/**
 * Section 03 — Family Blessings.
 * Places the blessings typography inside `scene-4.mp4`'s carved golden jharokha arch.
 * As the video pulls back from the close-up blush rose to reveal the full arch,
 * the inner content scales down smoothly in one cohesive motion (`1.14 -> 1`)
 * to fit cleanly inside the arch frame without overflowing.
 */
export function FamilyBlessings({ active = true }: { active?: boolean }) {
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

      tl.add(".blessings-stage", {
        opacity: [0, 1],
        scale: [0.95, 1],
        translateY: [mobile ? 16 : 26, 0],
        duration: 850,
      }).add(
        ".blessings-arch-content",
        {
          opacity: [0, 1],
          scale: [1.14, 1],
          duration: 2000,
          ease: "outCubic",
        },
        "-=600"
      );

      disconnectReveal = observeSectionReveal(root, () => tl.play());

      if (!mobile) {
        animate(".blessings-scroll-zoom", {
          scale: [1.04, 1],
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
      id="blessings"
      aria-labelledby="blessings-heading"
      className="ivory-silk-brocade relative overflow-hidden py-10 sm:py-22"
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
        {/* Proportional 9:16 Scene 4 Jharokha Arch Stage */}
        <div className="blessings-stage royal-video-frame relative mx-auto aspect-[9/16] w-full max-w-[440px] overflow-hidden rounded-3xl border-2 border-gold/70 bg-cream will-change-transform sm:max-w-[500px]">
          <div className="blessings-scroll-zoom pointer-events-none absolute inset-0 z-0 will-change-transform">
            <CinematicVideo
              assetKey="blessings"
              active={active}
              objectPosition="center center"
              className="pointer-events-none absolute inset-0 z-0"
            />
          </div>

          {/* Feathered warm ivory veil strictly inside the central jharokha arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[13%] top-[20%] bottom-[32%] z-10 rounded-t-[130px] rounded-b-3xl bg-[radial-gradient(ellipse_at_center,rgba(255,249,238,0.94)_0%,rgba(255,249,238,0.84)_70%,rgba(255,249,238,0.08)_100%)]"
          />

          {/* Safe Arch Inset: content scales down smoothly from 1.14 -> 1 to fit inside the arch */}
          <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-[15%] pt-[21%] pb-[33%] text-center">
            <div className="blessings-arch-content flex w-full flex-col items-center will-change-transform">
              <DiyaAccent size="sm" />

              <h2
                id="blessings-heading"
                className="font-guj-serif mt-1.5 text-[0.98rem] font-semibold text-maroon sm:mt-2 sm:text-[1.35rem]"
                style={{ lineHeight: 1.45 }}
              >
                {INVITATION_DATA.blessings.headingGu}
              </h2>

              <LotusDivider className="my-2 max-w-[7.5rem] sm:my-3.5 sm:max-w-[10.5rem]" />

              <div className="w-full space-y-1.5 sm:space-y-2.5">
                {INVITATION_DATA.blessings.linesGu.map((line, index) => {
                  const isHonouree = index === INVITATION_DATA.blessings.linesGu.length - 1;
                  const husbandGu = INVITATION_DATA.husband.gu;
                  const startsWithHusband = line.startsWith(husbandGu);

                  return (
                    <p
                      key={line}
                      className={
                        isHonouree
                          ? "font-guj-serif pt-0.5 text-[1.25rem] font-bold text-maroon-deep sm:pt-1 sm:text-[1.7rem]"
                          : "font-guj-sans text-[0.78rem] font-medium text-ink sm:text-[0.98rem]"
                      }
                      style={{ lineHeight: isHonouree ? 1.4 : 1.6 }}
                    >
                      {startsWithHusband ? (
                        <>
                          <strong className="font-guj-serif font-bold text-maroon-deep">
                            {husbandGu}
                          </strong>
                          {line.slice(husbandGu.length)}
                        </>
                      ) : (
                        line
                      )}
                    </p>
                  );
                })}
              </div>

              <LotusDivider
                className="my-2 max-w-[7.5rem] sm:my-3.5 sm:max-w-[10.5rem]"
                tone="maroon"
              />

              <p className="font-en-serif mx-auto max-w-[16rem] text-[11px] italic leading-snug text-maroon/90 sm:max-w-xs sm:text-sm">
                &ldquo;{INVITATION_DATA.blessings.translationEn}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
