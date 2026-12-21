"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { VIDEO_ASSETS } from "@/data/assets";
import { INVITATION_DATA } from "@/data/invitation";

export interface MusicControllerHandle {
  startMusic: () => Promise<void>;
  stopMusic: () => void;
}

interface SynthNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  stopAll: (immediate?: boolean) => void;
}

const SOUNDTRACK_SOURCES = [
  VIDEO_ASSETS.hosts.src,
  VIDEO_ASSETS.blessings.src,
  VIDEO_ASSETS.formalInvitation.src,
];

const TARGET_VOLUME = 0.55;
const CROSSFADE_SEC = 1.4;

/**
 * Use single-deck sequential playback on iOS & touch-primary mobile browsers:
 * - Avoids downloading a second HD MP4 concurrently on mobile data.
 * - Prevents iOS Safari from blocking `deckB.play()` inside a timer outside user gesture.
 */
function shouldUseSingleDeckMode(): boolean {
  if (typeof window === "undefined") return false;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (typeof navigator !== "undefined" &&
      navigator.platform === "MacIntel" &&
      navigator.maxTouchPoints > 1);
  return isIOS || window.matchMedia("(pointer: coarse)").matches;
}

function releaseAudioElement(audio: HTMLAudioElement | null): void {
  if (!audio) return;
  audio.onended = null;
  audio.pause();
  audio.volume = 0;
  audio.removeAttribute("src");
  audio.load();
}

/**
 * Fallback Indian classical Raag Bhupali harmonic synth if HTMLAudioElement playback fails.
 */
function createRaagFallback(): SynthNodes | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(620, ctx.currentTime);

  masterGain.connect(ctx.destination);
  filter.connect(masterGain);

  const frequencies = [146.83, 220.0, 293.66, 369.99];
  const oscillators: OscillatorNode[] = [];

  frequencies.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = idx === 1 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    oscGain.gain.setValueAtTime(idx === 0 ? 0.3 : 0.16, ctx.currentTime);

    osc.connect(oscGain);
    oscGain.connect(filter);
    osc.start();
    oscillators.push(osc);
  });

  masterGain.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + 1.2);

  let stopTimeoutId: number | null = null;

  const teardownNow = () => {
    if (stopTimeoutId !== null) {
      window.clearTimeout(stopTimeoutId);
      stopTimeoutId = null;
    }
    oscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // ignore already stopped
      }
    });
    ctx.close().catch(() => undefined);
  };

  const stopAll = (immediate = false) => {
    if (immediate) {
      teardownNow();
      return;
    }
    try {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      stopTimeoutId = window.setTimeout(teardownNow, 400);
    } catch {
      teardownNow();
    }
  };

  return { ctx, masterGain, stopAll };
}

/**
 * Accessible user-controlled Indian classical background music player.
 * Uses a dual-deck crossfading engine on desktop and an iOS-safe single unlocked deck
 * on smartphones streaming studio bansuri/santoor/tanpura AAC tracks (or a custom MP3).
 * Never autoplays on page load; starts strictly on guest interaction.
 */
export const MusicController = forwardRef<MusicControllerHandle>(function MusicController(_, ref) {
  const [isPlaying, setIsPlaying] = useState(false);

  const playingRef = useRef(false);
  const startingRef = useRef(false);
  const singleDeckRef = useRef(false);
  const deckARef = useRef<HTMLAudioElement | null>(null);
  const deckBRef = useRef<HTMLAudioElement | null>(null);
  const activeDeckRef = useRef<"A" | "B">("A");
  const trackIndexRef = useRef(0);
  const crossfadingRef = useRef(false);
  const rafRef = useRef<number>(0);
  const customAudioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SynthNodes | null>(null);

  const cancelFadeRaf = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const stopMusic = useCallback(
    (immediate = false) => {
      playingRef.current = false;
      startingRef.current = false;
      crossfadingRef.current = false;
      cancelFadeRaf();

      [deckARef.current, deckBRef.current, customAudioRef.current].forEach((audio) => {
        if (audio) {
          audio.onended = null;
          audio.pause();
          audio.volume = 0;
        }
      });

      if (synthRef.current) {
        synthRef.current.stopAll(immediate);
        synthRef.current = null;
      }

      setIsPlaying(false);
    },
    [cancelFadeRaf]
  );

  const fadeVolume = useCallback(
    (
      outgoing: HTMLAudioElement | null,
      incoming: HTMLAudioElement,
      durationMs: number,
      onDone?: () => void
    ) => {
      cancelFadeRaf();
      const start = performance.now();
      const outStartVol = outgoing ? outgoing.volume : 0;

      const step = (now: number) => {
        if (!playingRef.current) return;
        const t = Math.min(1, Math.max(0, (now - start) / durationMs));
        incoming.volume = Math.max(0, Math.min(TARGET_VOLUME, t * TARGET_VOLUME));
        if (outgoing) {
          outgoing.volume = Math.max(0, Math.min(1, outStartVol * (1 - t)));
        }
        if (t < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          if (outgoing) {
            outgoing.onended = null;
            outgoing.pause();
            outgoing.currentTime = 0;
          }
          onDone?.();
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFadeRaf]
  );

  const triggerNextCrossfade = useCallback(() => {
    if (!playingRef.current || crossfadingRef.current || singleDeckRef.current) return;
    const outgoing = activeDeckRef.current === "A" ? deckARef.current : deckBRef.current;
    const incoming = activeDeckRef.current === "A" ? deckBRef.current : deckARef.current;
    if (!outgoing || !incoming) return;

    crossfadingRef.current = true;
    const nextIdx = (trackIndexRef.current + 1) % SOUNDTRACK_SOURCES.length;
    trackIndexRef.current = nextIdx;

    incoming.src = SOUNDTRACK_SOURCES[nextIdx];
    incoming.currentTime = 0;
    incoming.volume = 0;
    incoming.onended = () => triggerNextCrossfade();

    incoming
      .play()
      .then(() => {
        activeDeckRef.current = activeDeckRef.current === "A" ? "B" : "A";
        fadeVolume(outgoing, incoming, CROSSFADE_SEC * 1000, () => {
          crossfadingRef.current = false;
        });
      })
      .catch(() => {
        crossfadingRef.current = false;
      });
  }, [fadeVolume]);

  const startMusic = useCallback(async () => {
    if (playingRef.current || startingRef.current) return;
    startingRef.current = true;
    const customUrl = INVITATION_DATA.audio.customAudioUrl;

    try {
      const isSingleDeck = shouldUseSingleDeckMode();
      singleDeckRef.current = isSingleDeck;

      if (customUrl) {
        try {
          if (!customAudioRef.current) {
            const el = new Audio(customUrl);
            el.loop = true;
            el.preload = "auto";
            el.volume = isSingleDeck ? TARGET_VOLUME : 0;
            customAudioRef.current = el;
          } else {
            customAudioRef.current.volume = isSingleDeck ? TARGET_VOLUME : 0;
          }
          playingRef.current = true;
          await customAudioRef.current.play();
          if (!isSingleDeck) {
            fadeVolume(null, customAudioRef.current, 900);
          }
          setIsPlaying(true);
          return;
        } catch {
          playingRef.current = false;
        }
      }

      try {
        if (!deckARef.current) {
          deckARef.current = new Audio();
          deckARef.current.preload = "auto";
        }
        if (!isSingleDeck && !deckBRef.current) {
          deckBRef.current = new Audio();
          deckBRef.current.preload = "auto";
        }

        const activeDeck = isSingleDeck
          ? deckARef.current
          : activeDeckRef.current === "A"
            ? deckARef.current
            : deckBRef.current!;

        activeDeck.src = SOUNDTRACK_SOURCES[trackIndexRef.current];
        activeDeck.currentTime = 0;
        activeDeck.volume = isSingleDeck ? TARGET_VOLUME : 0;

        if (isSingleDeck) {
          activeDeckRef.current = "A";
          activeDeck.onended = () => {
            if (!playingRef.current) return;
            const nextIdx = (trackIndexRef.current + 1) % SOUNDTRACK_SOURCES.length;
            trackIndexRef.current = nextIdx;
            activeDeck.src = SOUNDTRACK_SOURCES[nextIdx];
            activeDeck.currentTime = 0;
            void activeDeck.play().catch(() => undefined);
          };
        } else {
          activeDeck.onended = () => triggerNextCrossfade();
        }

        playingRef.current = true;
        await activeDeck.play();
        if (!isSingleDeck) {
          fadeVolume(null, activeDeck, 1000);
        }
        setIsPlaying(true);
        return;
      } catch {
        playingRef.current = false;
      }

      // Web Audio Raag Bhupali fallback
      const synth = createRaagFallback();
      if (synth) {
        if (synth.ctx.state === "suspended") {
          await synth.ctx.resume();
        }
        synthRef.current = synth;
        playingRef.current = true;
        setIsPlaying(true);
      }
    } finally {
      startingRef.current = false;
    }
  }, [fadeVolume, triggerNextCrossfade]);

  // Monitor playback time on desktop dual-deck mode to trigger smooth crossfades before track end
  useEffect(() => {
    if (!isPlaying || INVITATION_DATA.audio.customAudioUrl || singleDeckRef.current) return;

    const interval = window.setInterval(() => {
      if (!playingRef.current || crossfadingRef.current) return;
      const activeDeck = activeDeckRef.current === "A" ? deckARef.current : deckBRef.current;
      if (!activeDeck || !Number.isFinite(activeDeck.duration) || activeDeck.duration <= 0) {
        return;
      }
      const remaining = activeDeck.duration - activeDeck.currentTime;
      if (remaining <= CROSSFADE_SEC) {
        triggerNextCrossfade();
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isPlaying, triggerNextCrossfade]);

  useImperativeHandle(
    ref,
    () => ({
      startMusic,
      stopMusic: () => stopMusic(false),
    }),
    [startMusic, stopMusic]
  );

  useEffect(() => {
    return () => {
      stopMusic(true);
      releaseAudioElement(deckARef.current);
      releaseAudioElement(deckBRef.current);
      releaseAudioElement(customAudioRef.current);
      deckARef.current = null;
      deckBRef.current = null;
      customAudioRef.current = null;
    };
  }, [stopMusic]);

  const toggleAudio = () => {
    if (isPlaying) {
      stopMusic(false);
    } else {
      void startMusic();
    }
  };

  const label = isPlaying
    ? INVITATION_DATA.audio.pauseLabelEn
    : INVITATION_DATA.audio.playLabelEn;

  return (
    <div className="pb-safe fixed right-3 bottom-3 z-40 sm:right-6 sm:bottom-5">
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={label}
        aria-pressed={isPlaying}
        className="group inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-cream/95 px-2.5 py-2 text-maroon shadow-[0_10px_28px_-8px_rgba(83,31,41,0.35)] backdrop-blur-md transition-all duration-300 hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:px-4"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-maroon text-cream">
          {isPlaying && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full bg-gold/40"
            />
          )}
          {isPlaying ? (
            <Pause className="relative h-3 w-3" aria-hidden="true" />
          ) : (
            <Play className="relative h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
          )}
        </span>

        {/* 3-bar golden equalizer indicator when music is active */}
        {isPlaying && (
          <span aria-hidden="true" className="flex h-3.5 items-end gap-[2px]">
            <span className="animate-eq-1 h-full w-[2.5px] rounded-full bg-gold-dark" />
            <span className="animate-eq-2 h-full w-[2.5px] rounded-full bg-maroon" />
            <span className="animate-eq-3 h-full w-[2.5px] rounded-full bg-gold-dark" />
          </span>
        )}

        <span className="font-en-sans hidden text-[11px] font-semibold tracking-[0.16em] text-maroon uppercase sm:inline">
          {isPlaying ? "Music On" : "Music"}
        </span>
      </button>
    </div>
  );
});
