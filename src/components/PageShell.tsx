"use client";

import type { ReactNode, RefObject } from "react";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navigation } from "@/components/Navigation";
import { BackToTopButton } from "@/components/BackToTopButton";
import { MusicController, type MusicControllerHandle } from "@/components/MusicController";

interface PageShellProps {
  children: ReactNode;
  showChrome?: boolean;
  musicRef?: RefObject<MusicControllerHandle | null>;
  onReplayOpening?: () => void;
}

/**
 * Reusable royal ivory shell shared by the primary invitation experience
 * and future dedicated routes (/countdown, /location, /regards).
 */
export function PageShell({
  children,
  showChrome = true,
  musicRef,
  onReplayOpening,
}: PageShellProps) {
  return (
    <div className="relative min-h-screen bg-ivory text-ink">
      <ScrollProgressBar visible={showChrome} />
      <Navigation visible={showChrome} onReplayOpening={onReplayOpening} />
      {children}
      <BackToTopButton visible={showChrome} />
      <MusicController ref={musicRef} />
    </div>
  );
}
