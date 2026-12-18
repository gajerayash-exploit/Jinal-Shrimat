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

    if (isPriority) {
      if (active) {
        setShouldLoad(true);
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "360px 0px" }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.12 }
    );

    loadObserver.observe(el);
    visibilityObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [active, isPriority, matchesViewport, useStaticFallback]);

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

    let retryArmed = false;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setVideoReady(true);
          })
          .catch(() => {
            if (!retryArmed) {
              retryArmed = true;
              const unlock = () => {
                retryArmed = false;
                if (active && isVisible) {
                  void video.play().then(() => setVideoReady(true)).catch(() => {});
                }
              };
              window.addEventListener("touchstart", unlock, { once: true, passive: true });
              window.addEventListener("pointerdown", unlock, { once: true, passive: true });
            }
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
          poster={asset.poster}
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
