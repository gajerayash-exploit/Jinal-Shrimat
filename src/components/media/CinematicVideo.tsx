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
}

/**
 * Intelligent HTML5 Video background component:
 * - Lazy-loads src via IntersectionObserver for below-the-fold scenes.
 * - Pauses automatically when scrolled offscreen so all 7 videos never play concurrently.
 * - Falls back cleanly to a crisp poster image on Save-Data, reduced-motion, or load errors.
 * - Preserves natural 9:16 portrait aspect ratio without distortion.
 */
export function CinematicVideo({
  assetKey,
  active = true,
  className = "",
  objectPosition = "center center",
  priority,
}: CinematicVideoProps) {
  const asset = VIDEO_ASSETS[assetKey];
  const isPriority = priority ?? asset.priority;

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [shouldLoad, setShouldLoad] = useState(isPriority);
  const [isVisible, setIsVisible] = useState(isPriority);
  const [videoReady, setVideoReady] = useState(false);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  // Respect reduced motion and Data-Saver mode on client mount
  useEffect(() => {
    if (prefersReducedMotion() || isSaveDataEnabled()) {
      setUseStaticFallback(true);
    }
  }, []);

  // Lazy-attach video src when approaching viewport + track visibility for play/pause
  useEffect(() => {
    if (useStaticFallback) return;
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
      { threshold: 0.15 }
    );

    if (!isPriority) {
      loadObserver.observe(el);
    }
    visibilityObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [isPriority, useStaticFallback]);

  // Play only when both section-visible and `active`, pause otherwise
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || useStaticFallback) return;

    if (active && isVisible) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Poster remains visible gracefully if browser blocks autoplay
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [active, isVisible, shouldLoad, useStaticFallback]);

  const positionClass = className.includes("absolute") ? "" : "relative";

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
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{
          objectPosition,
          opacity: videoReady && !useStaticFallback ? 0 : 1,
        }}
      />

      {!useStaticFallback && shouldLoad && (
        <video
          ref={videoRef}
          src={asset.src}
          poster={asset.poster}
          muted
          playsInline
          loop={asset.loop}
          preload={isPriority ? "metadata" : "none"}
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setUseStaticFallback(true)}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{
            objectPosition,
            opacity: videoReady ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}
