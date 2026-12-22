"use client";

import { useEffect, useRef, useState } from "react";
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
  const musicRef = useRef<MusicControllerHandle>(null);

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
    if (!isOpened) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.overscrollBehavior = "none";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
    };
  }, [isOpened]);

  const handleUserGestureMusic = () => {
    void musicRef.current?.startMusic();
  };

  const handleHeroPeek = () => {
    setHeroRevealed(true);
  };

  const handleEnterInvitation = (_withMusic: boolean) => {
    setHeroRevealed(true);
    setIsOpened(true);
    try {
      window.sessionStorage.setItem(SESSION_OPENED_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  };

  const handleReplayOpening = () => {
    setHeroRevealed(false);
    setIsOpened(false);
    try {
      window.sessionStorage.removeItem(SESSION_OPENED_KEY);
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  };

  return (
    <PageShell
      showChrome={isOpened}
      musicRef={musicRef}
      onReplayOpening={handleReplayOpening}
    >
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
        <FamilyBlessings />

        <SectionTransition tone="maroon" />

        {/* Section 04: Formal Digital Invitation Parchment */}
        <FormalInvitation />

        <SectionTransition tone="gold" />

        {/* Section 05: Bhojan Samarambh */}
        <BhojanDetails />

        <SectionTransition tone="maroon" />

        {/* Section 06: Venue Introduction */}
        <VenueSection />

        <SectionTransition tone="gold" />

        {/* Section 07: Family Hosts & Closing Blessings */}
        <FamilyHosts />

        <SectionTransition tone="maroon" />

        {/* Compact Live Countdown Closing Section */}
        <CountdownTimer />
      </main>
    </PageShell>
  );
}
