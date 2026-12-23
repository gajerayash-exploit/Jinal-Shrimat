"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { VIDEO_ASSETS, type VideoAssetKey } from "@/data/assets";
import { isSaveDataEnabled, prefersReducedMotion } from "@/lib/motion";

interface CinematicVideoProps {
  assetKey: VideoAssetKey;
  active?: boolean;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  viewport?: "mobile" | "desktop" | "all";
  observeVisibility?: boolean;
}

/**
 * Intelligent HTML5 Video background component:
 * - Restricts duplicate responsive mounts via `viewport` so only the active screen layout downloads/decodes video.
 * - Gates priority preloading on `active && matchesViewport` so below-cover scenes don't starve Section 01 on startup.
 * - Uses native `autoPlay` + imperative `defaultMuted`/`muted`/`playsInline` + readyState/first-touch fallback for iOS/Android/WhatsApp WebView.
 * - Lazy-loads below-the-fold scenes and pauses automatically when offscreen.
 */
export function CinematicVideo({
  assetKey,
  active = true,
  className = "",
  objectPosition = "center center",
  priority,
  viewport = "all",
  observeVisibility = true,
}: CinematicVideoProps) {
  const asset = VIDEO_ASSETS[assetKey];
  const isPriority = priority ?? asset.priority;

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [matchesViewport, setMatchesViewport] = useState(viewport === "all");
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  // Respect reduced motion and Data-Saver mode on client mount
  useEffect(() => {
    if (prefersReducedMotion() || isSaveDataEnabled()) {
      setUseStaticFallback(true);
    }
  }, []);

  // Track responsive viewport match so hidden mobile/desktop duplicates stay idle
  useEffect(() => {
    if (viewport === "all") {
      setMatchesViewport(true);
      return;
    }

    const query =
      viewport === "desktop" ? "(min-width: 768px)" : "(max-width: 767.98px)";
    const mql = window.matchMedia(query);

    const syncMatch = () => {
      const matched = mql.matches;
      setMatchesViewport(matched);
      if (!matched) {
        setVideoReady(false);
      }
    };

    syncMatch();
    mql.addEventListener("change", syncMatch);
    return () => mql.removeEventListener("change", syncMatch);
  }, [viewport]);

  // Lazy-attach video src when approaching viewport + track visibility for play/pause
  useEffect(() => {
    if (useStaticFallback || !matchesViewport) return;

    if (!active) {
      setIsVisible(false);
      return;
    }

    if (isPriority) {
      setShouldLoad(true);
      setIsVisible(true);
      if (!observeVisibility) {
        return;
      }
    }

    const el = containerRef.current;
    if (!el) return;

    const loadObserver = !isPriority
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setShouldLoad(true);
              loadObserver?.disconnect();
            }
          },
          { rootMargin: "360px 0px" }
        )
      : null;

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08 }
    );

    if (loadObserver) {
      loadObserver.observe(el);
    }
    visibilityObserver.observe(el);

    return () => {
      loadObserver?.disconnect();
      visibilityObserver.disconnect();
    };
  }, [active, isPriority, matchesViewport, observeVisibility, useStaticFallback]);

  // Imperative muted/playsInline + readyState + first-touch & visibilitychange resilience
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || !matchesViewport || useStaticFallback) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");

    if (video.readyState >= 2) {
      setVideoReady(true);
    }

    let cancelled = false;
    let cleanupUnlock: (() => void) | null = null;

    const removeUnlockListeners = () => {
      cleanupUnlock?.();
      cleanupUnlock = null;
    };

    const attemptPlay = () => {
      if (cancelled) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (!cancelled) {
              setVideoReady(true);
            }
          })
          .catch(() => {
            if (cancelled || cleanupUnlock) return;

            const unlock = () => {
              removeUnlockListeners();
              if (cancelled || !active || !isVisible) return;
              const retryPromise = video.play();
              if (retryPromise && typeof retryPromise.then === "function") {
                void retryPromise
                  .then(() => {
                    if (!cancelled) {
                      setVideoReady(true);
                    }
                  })
                  .catch(() => {});
              }
            };

            window.addEventListener("touchstart", unlock, { passive: true });
            window.addEventListener("pointerdown", unlock, { passive: true });
            cleanupUnlock = () => {
              window.removeEventListener("touchstart", unlock);
              window.removeEventListener("pointerdown", unlock);
            };
          });
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && active && isVisible && video.paused) {
        attemptPlay();
      }
    };

    if (active && isVisible) {
      attemptPlay();
      document.addEventListener("visibilitychange", handleVisibility);
    } else if (!video.paused) {
      video.pause();
    }

    return () => {
      cancelled = true;
      removeUnlockListeners();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [active, isVisible, shouldLoad, matchesViewport, useStaticFallback]);

  const positionClass = className.includes("absolute") ? "" : "relative";
  const showVideoElement = !useStaticFallback && matchesViewport && shouldLoad;

  return (
    <div
      ref={containerRef}
      className={`${positionClass} h-full w-full overflow-hidden bg-ivory ${className}`}
    >
      {/* Always-available Poster Image Layer with explicit intrinsic dimensions */}
      <Image
        src={asset.poster}
        alt={asset.ariaDescription}
        width={asset.width}
        height={asset.height}
        priority={isPriority}
        loading={isPriority ? "eager" : "lazy"}
        sizes="(max-width: 768px) 100vw, 520px"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
        style={{
          objectPosition,
          opacity: videoReady && showVideoElement ? 0 : 1,
        }}
      />

      {showVideoElement && (
        <video
          ref={videoRef}
          src={asset.src}
          autoPlay
          muted
          playsInline
          loop={asset.loop}
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          preload={isPriority ? "auto" : "metadata"}
          aria-hidden="true"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onTimeUpdate={() => {
            if (!videoReady) {
              setVideoReady(true);
            }
          }}
          onError={() => setUseStaticFallback(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          style={{
            objectPosition,
            opacity: videoReady ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}
