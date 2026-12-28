"use client";

import type { ReactNode, RefObject } from "react";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { BackToTopButton } from "@/components/BackToTopButton";
import { MusicController, type MusicControllerHandle } from "@/components/MusicController";

interface PageShellProps {
  children: ReactNode;
  showChrome?: boolean;
  musicRef?: RefObject<MusicControllerHandle | null>;
}

/**
 * Reusable royal ivory shell shared by the primary invitation experience
 * and future dedicated routes (/countdown, /location, /regards).
 */
export function PageShell({
  children,
  showChrome = true,
  musicRef,
}: PageShellProps) {
  return (
    <div className="relative min-h-screen bg-ivory text-ink">
      <ScrollProgressBar visible={showChrome} />
      {children}
      <BackToTopButton visible={showChrome} />
      <MusicController ref={musicRef} />
    </div>
  );
}
