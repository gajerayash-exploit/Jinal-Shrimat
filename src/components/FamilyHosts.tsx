"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createScope, createTimeline, stagger } from "animejs";
import { ExternalLink, Heart, MapPin, Share2, Sparkles } from "lucide-react";
import { IMAGE_ASSETS } from "@/data/assets";
import {
  INVITATION_DATA,
  buildWhatsAppInvitationMessage,
  getResolvedMapsUrl,
  liveSiteUrl,
} from "@/data/invitation";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { PushpaVarsha } from "@/components/ornaments/PushpaVarsha";
import {
  attachMagneticHover,
  isMobileViewport,
  observeSectionReveal,
  prefersReducedMotion,
} from "@/lib/motion";
import { getWhatsAppShareUrl } from "@/lib/share";

/**
 * Section 07 — Family Hosts & Grand Closing.
 * Showcases `scene-8.mp4` (royal ivory & maroon filigree parchment border with lotus & roses)
 * framing the exact four family host names, closing blessings, and direct WhatsApp
 * Share Invitation + Google Maps navigation actions.
 */
export function FamilyHosts({ active = true }: { active?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const shareBtnRef = useRef<HTMLButtonElement>(null);
  const [invitationUrl, setInvitationUrl] = useState(liveSiteUrl);
  const [isSharing, setIsSharing] = useState(false);
  const [blessingBurst, setBlessingBurst] = useState(0);
  const hasBlessed = blessingBurst > 0;

  const mapsUrl = getResolvedMapsUrl();

  useEffect(() => {
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl)) {
      setInvitationUrl(envUrl.replace(/\/+$/, ""));
      return;
    }
    if (
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1"
    ) {
      setInvitationUrl(`${window.location.origin}${window.location.pathname}`.replace(/\/+$/, ""));
    }
  }, []);

  const invitationMessage = buildWhatsAppInvitationMessage(invitationUrl);
  const whatsappInvitationUrl = getWhatsAppShareUrl(invitationMessage);

  const handleShareInvitation = async () => {
    if (isSharing) return;
    setIsSharing(true);

    try {
      const canUseNativeShare =
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function";

      if (canUseNativeShare) {
        try {
          const response = await fetch("/images/whatsapp-og-card.jpg?v=4");
          if (response.ok) {
            const blob = await response.blob();
            const file = new File([blob], "jinal-shrimant-invitation.jpg", {
              type: "image/jpeg",
            });

            if (navigator.canShare({ files: [file] })) {
              await navigator.share({
                title: INVITATION_DATA.share.title,
                text: invitationMessage,
                files: [file],
              });
              return;
            }
          }
        } catch (err) {
          if (err instanceof Error && err.name === "AbortError") {
            return;
          }
        }
      }

      window.open(whatsappInvitationUrl, "_blank", "noopener,noreferrer");
    } finally {
      setIsSharing(false);
    }
  };
  const whatsappWishesUrl = getWhatsAppShareUrl(
    `🌸 *Warm Blessings for ${INVITATION_DATA.honouree.en} & Jenil* 🌸\n\nઅ. સૌ. જીનલના સિમંત સંસ્કાર પ્રસંગે હૃદયપૂર્વકના શુભાશીર્વાદ અને અભિનંદન! 🪔✨`
  );

  useEffect(() => {
    if (!active) return;
    const root = sectionRef.current;
    const detachMagnetic = attachMagneticHover(shareBtnRef.current, 5);
    if (!root || prefersReducedMotion()) return detachMagnetic;

    const mobile = isMobileViewport();
    let disconnectReveal: (() => void) | null = null;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
        autoplay: false,
      });

      tl.add(".hosts-stage", {
        opacity: [0, 1],
        scale: [0.93, 1],
        translateY: [mobile ? 16 : 30, 0],
        duration: 950,
      }).add(
        ".hosts-stagger",
        {
          opacity: [0, 1],
          translateY: [14, 0],
          duration: 680,
          delay: stagger(125),
        },
        "-=550"
      );

      disconnectReveal = observeSectionReveal(root, () => tl.play());
    });

    return () => {
      disconnectReveal?.();
      detachMagnetic();
      scope.revert();
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="hosts"
      aria-labelledby="hosts-heading"
      className="ivory-royal-bg relative overflow-hidden py-10 sm:py-22"
    >
      {/* Desktop Ambient Architectural Surround */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <Image
          src={IMAGE_ASSETS.heroJharokha}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="scale-105 object-cover opacity-15 blur-md"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,237,223,0.48)_0%,rgba(245,237,223,0.92)_75%)]" />
      </div>

      <JaaliOverlay opacity={0.045} />

      <div className="relative z-10 mx-auto max-w-5xl px-3 sm:px-6">
        {/* Scene 8 Video Framed as Living Royal Stationery */}
        <div className="hosts-stage royal-video-frame relative mx-auto flex min-h-[600px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-3xl border-2 border-gold/70 bg-cream will-change-transform sm:min-h-[800px] sm:max-w-[520px]">
          <CinematicVideo
            assetKey="hosts"
            active={active}
            objectPosition="center center"
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Controlled warm ivory veil inside the ornate maroon & gold arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3.5 inset-y-10 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(255,249,238,0.93)_0%,rgba(255,249,238,0.82)_68%,rgba(255,249,238,0.12)_100%)] sm:inset-x-10 sm:inset-y-20"
          />

          {/* Safe inset keeping host list clear of top golden lotus & corner floral bouquets */}
          <div className="relative z-20 mx-auto w-full px-5 py-14 text-center sm:px-14 sm:py-28">
            <h2
              id="hosts-heading"
              className="hosts-stagger font-guj-serif text-2xl font-bold text-maroon sm:text-4xl"
              style={{ lineHeight: 1.5 }}
            >
              {INVITATION_DATA.hosts.headingGu}
            </h2>

            <p className="hosts-stagger font-en-sans mt-1 text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase sm:mt-1.5 sm:text-xs sm:tracking-[0.24em]">
              {INVITATION_DATA.hosts.subtitleEn}
            </p>

            <LotusDivider className="my-4 max-w-[10rem] sm:my-5 sm:max-w-[12rem]" />

            <ul className="mx-auto max-w-md space-y-3 sm:space-y-3.5">
              {INVITATION_DATA.hosts.membersGu.map((member) => (
                <li
                  key={member}
                  className="hosts-stagger relative overflow-hidden rounded-xl border border-gold/75 bg-[linear-gradient(135deg,rgba(255,249,238,0.98)_0%,rgba(245,237,223,0.92)_50%,rgba(255,249,238,0.98)_100%)] px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(197,161,106,0.32),0_10px_24px_-12px_rgba(83,31,41,0.34)] sm:px-5 sm:py-3"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-[9px] border border-gold/30"
                  />
                  <span className="relative flex items-center justify-center gap-2.5 sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold ring-2 ring-gold/25"
                    />
                    <span
                      className="font-guj-royal text-[1.12rem] font-bold tracking-[0.015em] text-maroon-deep drop-shadow-[0_1px_0_rgba(255,249,238,0.9)] sm:text-[1.3rem]"
                      style={{ lineHeight: 1.55 }}
                    >
                      {member}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold ring-2 ring-gold/25"
                    />
                  </span>
                </li>
              ))}
            </ul>

            <LotusDivider className="my-5 max-w-[10rem] sm:my-6 sm:max-w-[12rem]" tone="maroon" />

            <p
              className="hosts-stagger font-guj-serif text-xl font-bold text-maroon-deep sm:text-[1.75rem]"
              style={{ lineHeight: 1.5 }}
            >
              {INVITATION_DATA.finalScreen.welcomeGu}
            </p>
            <p className="hosts-stagger font-en-sans mt-1 text-[10px] font-medium tracking-[0.2em] text-gold-dark uppercase sm:text-xs sm:tracking-[0.24em]">
              {INVITATION_DATA.finalScreen.thankYouEn}
            </p>

            {/* Interactive Pushpa-Varsha Shower Blessings Ritual */}
            <div className="hosts-stagger mt-5 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setBlessingBurst((count) => count + 1)}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-cream/95 px-5 py-2 text-xs font-semibold text-maroon shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_20px_-10px_rgba(112,45,58,0.28)] transition-all hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="font-guj-serif text-sm font-semibold">પુષ્પવર્ષા કરો</span>
                <span aria-hidden="true" className="text-gold">
                  •
                </span>
                <span className="font-en-sans text-[10px] tracking-[0.14em] uppercase">
                  Shower Blessings
                </span>
              </button>

              {hasBlessed && (
                <div aria-live="polite" className="mt-2.5 flex flex-col items-center text-center">
                  <p className="font-guj-sans text-xs font-medium text-maroon">
                    આપના હૃદયપૂર્વકના આશીર્વાદ બદલ આભાર
                  </p>
                  <p className="font-en-serif text-xs italic text-gold-dark">
                    Thank you for your warm blessings
                  </p>
                  <a
                    href={whatsappWishesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-gold/60 bg-ivory/95 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-maroon uppercase transition-colors hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <Heart className="h-3 w-3 text-maroon" aria-hidden="true" />
                    <span className="font-en-sans">Send Wishes on WhatsApp</span>
                    <ExternalLink className="h-2.5 w-2.5 text-gold-dark" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Primary Actions: Direct Image+Text Share on Mobile / WhatsApp Fallback & Google Maps */}
            <div className="hosts-stagger mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                ref={shareBtnRef}
                type="button"
                onClick={handleShareInvitation}
                disabled={isSharing}
                aria-label="Share invitation with banner on WhatsApp"
                className="royal-btn-primary inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold bg-maroon px-6 py-2.5 text-xs font-semibold tracking-wider text-cream uppercase hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:opacity-70 sm:w-auto"
              >
                <Share2 className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span className="font-en-sans">
                  {isSharing ? "Preparing..." : INVITATION_DATA.finalScreen.shareButtonEn}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-gold-light/90" aria-hidden="true" />
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full border border-gold/80 bg-ivory/95 px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="font-en-sans">Google Maps</span>
                <ExternalLink className="h-3 w-3 text-gold-dark" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <PushpaVarsha burstKey={blessingBurst} />
    </section>
  );
}
