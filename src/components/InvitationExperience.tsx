"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { OpeningScreen } from "@/components/OpeningScreen";
import { MainHero } from "@/components/MainHero";
import { FamilyBlessings } from "@/components/FamilyBlessings";
import { FormalInvitation } from "@/components/FormalInvitation";
import { BhojanDetails } from "@/components/BhojanDetails";
import { VenueSection } from "@/components/VenueSection";
import { FamilyHosts } from "@/components/FamilyHosts";
import { CountdownTimer } from "@/components/CountdownTimer";
import { SectionTransition } from "@/components/ornaments/SectionTransition";
import type { MusicControllerHandle } from "@/components/MusicController";

const SESSION_OPENED_KEY = "jinal_shrimant_opened_v1";

/**
 * Root interactive orchestrator for the 7-section video-led Shrimant invitation.
 * Preserves natural native scrolling (no scroll-jacking), locks scroll while
 * Section 01 is active, coordinates the Dwar-Darshan reveal with MainHero,
 * and starts classical music strictly on user action.
 */
export function InvitationExperience() {
  const [isOpened, setIsOpened] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);
  const [veilVisible, setVeilVisible] = useState(true);
  const musicRef = useRef<MusicControllerHandle>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVeilVisible(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawGuest = params.get("to") ?? params.get("guest") ?? params.get("name");
      if (rawGuest) {
        const cleaned = rawGuest.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 48);
        if (cleaned.length > 0) {
          setGuestName(cleaned);
        }
      }
    } catch {
      // URLSearchParams unavailable
    }

    try {
      if (window.sessionStorage.getItem(SESSION_OPENED_KEY) === "1") {
        setIsOpened(true);
        setHeroRevealed(true);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    if (!isOpened) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.overscrollBehavior = "none";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
      rafId = window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
      });
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
    };
  }, [isOpened]);

  const handleUserGestureMusic = useCallback(() => {
    void musicRef.current?.startMusic();
  }, []);

  const handleHeroPeek = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleEnterInvitation = useCallback((_withMusic: boolean) => {
    setHeroRevealed(true);
    setIsOpened(true);
    try {
      window.sessionStorage.setItem(SESSION_OPENED_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  }, []);

  const handleReplayOpening = useCallback(() => {
    setHeroRevealed(false);
    setIsOpened(false);
    try {
      window.sessionStorage.removeItem(SESSION_OPENED_KEY);
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageShell
      showChrome={isOpened}
      musicRef={musicRef}
      onReplayOpening={handleReplayOpening}
    >
      {/* Gentle 450ms warm ivory entrance veil so mobile cover settles cleanly */}
      {!isOpened && (
        <div
          aria-hidden="true"
          className={`ivory-royal-bg pointer-events-none fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-500 motion-reduce:hidden ${
            veilVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-maroon text-gold-light shadow-[0_0_24px_rgba(197,161,106,0.45)]">
              <span className="font-guj-serif text-xl font-bold">ૐ</span>
            </span>
          </div>
        </div>
      )}

      {/* Section 01: Ganesha & Brass Diya Opening Experience + Dwar-Darshan Doors */}
      <OpeningScreen
        isOpen={isOpened}
        guestName={guestName}
        onEnter={handleEnterInvitation}
        onHeroPeek={handleHeroPeek}
        onUserGestureMusic={handleUserGestureMusic}
      />

      <main aria-hidden={!isOpened}>
        {/* Section 02: Royal Jharokha & Shrimant Hero */}
        <MainHero isOpened={heroRevealed || isOpened} guestName={guestName} />

        <SectionTransition tone="gold" />

        {/* Section 03: Family & Kuldevi Blessings */}
        <FamilyBlessings active={isOpened} />

        <SectionTransition tone="maroon" />

        {/* Section 04: Formal Digital Invitation Parchment */}
        <FormalInvitation active={isOpened} />

        <SectionTransition tone="gold" />

        {/* Section 05: Bhojan Samarambh */}
        <BhojanDetails active={isOpened} />

        <SectionTransition tone="maroon" />

        {/* Section 06: Venue Introduction */}
        <VenueSection active={isOpened} />

        <SectionTransition tone="gold" />

        {/* Section 07: Family Hosts & Closing Blessings */}
        <FamilyHosts active={isOpened} />

        <SectionTransition tone="maroon" />

        {/* Compact Live Countdown Closing Section */}
        <CountdownTimer active={isOpened} />
      </main>
    </PageShell>
  );
}
