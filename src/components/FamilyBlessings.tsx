"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, createTimeline, onScroll, stagger } from "animejs";
import { INVITATION_DATA } from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { isMobileViewport, prefersReducedMotion } from "@/lib/motion";

/**
 * Section 03 — Family Blessings.
 * Mobile: full-bleed blush rose & jharokha video (`scene-4.mp4`) behind a luminous frosted parchment card.
 * Desktop: 2-column royal editorial spread with scalloped arch clip-path bloom and scroll parallax.
 */
export function FamilyBlessings() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const mobile = isMobileViewport();

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
        autoplay: onScroll({
          target: root,
          enter: "bottom-=80 top",
          repeat: false,
        }),
      });

      tl.add(".blessings-media-arch", {
        opacity: [0, 1],
        clipPath: [
          "inset(10% 5% 10% 5% round 190px 190px 24px 24px)",
          "inset(0% 0% 0% 0% round 190px 190px 24px 24px)",
        ],
        duration: 1000,
      }).add(
        ".blessings-stagger",
        {
          opacity: [0, 1],
          translateY: [mobile ? 14 : 22, 0],
          duration: 720,
          delay: stagger(130),
        },
        "-=650"
      );

      if (!mobile) {
        animate(".blessings-scroll-zoom", {
          scale: [1.06, 1],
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

    return () => scope.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blessings"
      aria-labelledby="blessings-heading"
      className="relative flex min-h-[82dvh] items-center overflow-hidden bg-ivory py-10 sm:py-20 md:min-h-0"
    >
      {/* Mobile Background Video Layer (md:hidden) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 md:hidden">
        <CinematicVideo
          assetKey="blessings"
          objectPosition="center center"
          className="pointer-events-none absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,249,238,0.88)_0%,rgba(245,237,223,0.78)_70%,rgba(245,237,223,0.94)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:items-stretch md:gap-6 lg:gap-12">
          {/* Desktop Left Column: Uncropped 9:16 Scene 4 Video Arch */}
          <div className="blessings-media-arch hidden will-change-transform md:col-span-5 md:flex md:justify-center">
            <div className="royal-video-frame relative mx-auto h-full min-h-[500px] w-full max-w-[380px] overflow-hidden rounded-t-[190px] rounded-b-3xl border-2 border-gold/70 bg-cream p-2 lg:min-h-[620px]">
              <div className="blessings-scroll-zoom relative h-full w-full overflow-hidden rounded-t-[180px] rounded-b-2xl will-change-transform">
                <CinematicVideo
                  assetKey="blessings"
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

          {/* Right Column (Full width on mobile): Editorial Blessings Card */}
          <div className="md:col-span-7 md:flex">
            <OrnamentalFrame
              variant="parchment"
              className="h-full w-full bg-cream/90 backdrop-blur-xs md:bg-cream"
              innerClassName="flex flex-col items-center justify-center text-center"
            >
              <div className="blessings-stagger flex flex-col items-center">
                <DiyaAccent size="md" />
                <h2
                  id="blessings-heading"
                  className="font-guj-serif mt-2.5 text-[1.35rem] font-semibold text-maroon sm:mt-3 sm:text-3xl lg:text-[2.15rem]"
                  style={{ lineHeight: 1.55 }}
                >
                  {INVITATION_DATA.blessings.headingGu}
                </h2>
              </div>

              <LotusDivider className="my-4 sm:my-6" />

              <div className="space-y-3 sm:space-y-5">
                {INVITATION_DATA.blessings.linesGu.map((line, index) => {
                  const isHonouree = index === INVITATION_DATA.blessings.linesGu.length - 1;
                  return (
                    <p
                      key={line}
                      className={`blessings-stagger ${
                        isHonouree
                          ? "font-guj-serif pt-1.5 text-[1.7rem] font-bold text-maroon-deep sm:pt-2 sm:text-4xl"
                          : "font-guj-sans text-base font-medium text-ink sm:text-xl"
                      }`}
                      style={{ lineHeight: isHonouree ? 1.5 : 1.82 }}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>

              <LotusDivider className="my-5 sm:my-7" tone="maroon" />

              <p className="blessings-stagger font-en-serif mx-auto max-w-lg text-base italic leading-relaxed text-maroon/90 sm:text-xl">
                &ldquo;{INVITATION_DATA.blessings.translationEn}&rdquo;
              </p>
            </OrnamentalFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
