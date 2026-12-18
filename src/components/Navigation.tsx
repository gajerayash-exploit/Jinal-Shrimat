"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";

interface NavigationProps {
  visible: boolean;
  onReplayOpening?: () => void;
}

/**
 * Sleek full-width royal ivory-and-gold top navigation bar appearing once the
 * invitation opens. Features a balanced brand crest, accurate active-section tracking
 * (highlighting #hero at the top of the page), replay-opening button, and a unified mobile bar.
 */
export function Navigation({ visible, onReplayOpening }: NavigationProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const enabledFutureRoutes = INVITATION_DATA.futureRoutes.filter((r) => r.enabled);
  const isNavVisible = isAtTop || mobileMenuOpen;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDownOutside = (event: PointerEvent) => {
      const header = headerRef.current;
      if (header && !header.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDownOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDownOutside);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!visible) return;

    let rafId = 0;

    const handleScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setIsAtTop(y <= 80);
      if (y < 120) {
        setActiveId("hero");
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(handleScrollState);
      }
    };

    handleScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = INVITATION_DATA.navigation.items.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer =
      elements.length > 0
        ? new IntersectionObserver(
            (entries) => {
              if (window.scrollY < 120) {
                setActiveId("hero");
                return;
              }
              const visibleEntry = entries.find((entry) => entry.isIntersecting);
              if (visibleEntry?.target?.id) {
                setActiveId(visibleEntry.target.id);
              }
            },
            { rootMargin: "-30% 0px -48% 0px", threshold: 0.05 }
          )
        : null;

    if (observer) {
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <header
      ref={headerRef}
      aria-hidden={!isNavVisible}
      inert={!isNavVisible}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-in-out motion-reduce:transition-none ${
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      } ${
        scrolled
          ? "border-b border-gold/50 bg-cream/92 shadow-[0_10px_28px_-12px_rgba(83,31,41,0.24)] backdrop-blur-md"
          : "border-b border-gold/25 bg-cream/82 backdrop-blur-md"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      {scrolled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        />
      )}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Left: Royal Brand Crest */}
        <a
          href="#hero"
          onClick={() => setMobileMenuOpen(false)}
          className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/75 bg-maroon text-cream shadow-xs transition-transform duration-300 group-hover:scale-105"
          >
            <svg viewBox="0 0 36 36" fill="none" className="h-4 w-4">
              <path
                d="M18 6 C21 12 21 17 18 22 C15 17 15 12 18 6 Z"
                fill="#FFF9EE"
                stroke="#C5A16A"
                strokeWidth="1.1"
              />
              <path
                d="M18 22 C12 20 9 16 10 11 C14 13 16 16 18 22 Z"
                fill="#D9AAA5"
                stroke="#C5A16A"
                strokeWidth="1"
              />
              <path
                d="M18 22 C24 20 27 16 26 11 C22 13 20 16 18 22 Z"
                fill="#D9AAA5"
                stroke="#C5A16A"
                strokeWidth="1"
              />
              <circle cx="18" cy="26.5" r="2" fill="#C5A16A" />
            </svg>
          </span>

          <span className="flex flex-col leading-none">
            <span
              className="font-guj-serif text-sm font-semibold text-maroon sm:text-base"
              style={{ lineHeight: 1.35 }}
            >
              {INVITATION_DATA.honouree.gu}
            </span>
            <span className="font-en-sans text-[9px] font-semibold tracking-[0.26em] text-gold-dark uppercase">
              {INVITATION_DATA.honouree.en}
            </span>
          </span>
        </a>

        {/* Desktop Links + Replay Opening */}
        <nav aria-label="Invitation sections" className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {INVITATION_DATA.navigation.items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`font-guj-sans rounded-full px-2.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:px-3.5 lg:text-sm ${
                  isActive
                    ? "bg-maroon text-cream shadow-[0_4px_12px_-4px_rgba(83,31,41,0.5)]"
                    : "text-maroon-deep/85 hover:bg-gold/15 hover:text-maroon"
                }`}
              >
                {item.labelGu}
              </a>
            );
          })}

          {enabledFutureRoutes.map((route) => (
            <Link
              key={route.slug}
              href={route.slug}
              className="font-guj-sans rounded-full px-2.5 py-1.5 text-xs font-medium text-gold-dark transition-colors hover:bg-gold/15 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:px-3.5 lg:text-sm"
            >
              {route.labelGu}
            </Link>
          ))}

          {onReplayOpening && (
            <>
              <span aria-hidden="true" className="mx-1 h-5 w-px bg-gold/45 lg:mx-1.5" />
              <button
                type="button"
                onClick={onReplayOpening}
                title="Replay Ganesha Opening"
                aria-label="Replay Ganesha Opening"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-gold/65 bg-ivory/80 px-2.5 py-1.5 text-xs font-medium text-maroon transition-colors hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:gap-1.5 lg:px-3.5"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="font-guj-sans">પ્રારંભ</span>
              </button>
            </>
          )}
        </nav>

        {/* Mobile Menu Toggle inside Unified Top Bar */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/70 bg-ivory/90 text-maroon shadow-xs transition-colors hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Full-Width Drop-Down Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile invitation navigation"
          className="border-t border-gold/35 bg-cream/98 px-4 py-3 shadow-[0_18px_36px_-14px_rgba(83,31,41,0.3)] backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto max-w-md space-y-1">
            {INVITATION_DATA.navigation.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-maroon text-cream"
                        : "text-maroon-deep hover:bg-gold/15"
                    }`}
                  >
                    <span className="font-guj-sans font-medium">{item.labelGu}</span>
                    <span
                      className={`font-en-sans text-[10px] tracking-wider uppercase ${
                        isActive ? "text-gold-light" : "text-gold-dark"
                      }`}
                    >
                      {item.labelEn}
                    </span>
                  </a>
                </li>
              );
            })}

            {enabledFutureRoutes.map((route) => (
              <li key={route.slug}>
                <Link
                  href={route.slug}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2 text-sm text-gold-dark hover:bg-gold/15"
                >
                  <span className="font-guj-sans font-medium">{route.labelGu}</span>
                  <span className="font-en-sans text-[10px] tracking-wider uppercase">
                    {route.labelEn}
                  </span>
                </Link>
              </li>
            ))}

            {onReplayOpening && (
              <li className="border-t border-gold/25 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onReplayOpening();
                  }}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-gold/45 bg-ivory/75 px-4 py-2 text-sm text-maroon hover:bg-gold/15"
                >
                  <span className="font-guj-sans inline-flex items-center gap-1.5 font-medium">
                    <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                    <span>પ્રારંભ</span>
                  </span>
                  <span className="font-en-sans text-[10px] tracking-wider text-gold-dark uppercase">
                    Replay Opening
                  </span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
