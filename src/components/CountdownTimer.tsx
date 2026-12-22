"use client";

import { useEffect, useRef, useState } from "react";
import { createScope, createTimeline, stagger } from "animejs";
import { CalendarPlus, Download, Sparkles } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { downloadIcsFile, getGoogleCalendarUrl } from "@/lib/calendar";
import {
  calculateTimeRemaining,
  getTargetTimestampMs,
  type CountdownRemaining,
} from "@/lib/countdown";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { observeSectionReveal, prefersReducedMotion } from "@/lib/motion";

interface TimeUnitBoxProps {
  value: number | null;
  label: string;
  accent?: "ivory" | "maroon";
}

function TimeUnitBox({ value, label, accent = "ivory" }: TimeUnitBoxProps) {
  const display = value === null ? "--" : String(value).padStart(2, "0");
  const isMaroon = accent === "maroon";

  return (
    <div
      className={`countdown-tile royal-tile-shadow relative flex flex-col items-center justify-center rounded-2xl border px-2.5 py-3.5 sm:px-4 sm:py-5 ${
        isMaroon
          ? "border-gold bg-maroon text-cream"
          : "border-gold/70 bg-ivory/90 text-maroon-deep"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-1.5 rounded-xl border ${
          isMaroon ? "border-gold-light/35" : "border-gold/30"
        }`}
      />
      <span
        className={`font-en-serif relative text-[1.85rem] font-semibold tabular-nums sm:text-4xl ${
          isMaroon ? "text-cream" : "text-maroon-deep"
        }`}
      >
        {display}
      </span>
      <span
        className={`font-en-sans relative mt-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase ${
          isMaroon ? "text-gold-light" : "text-gold-dark"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Compact Royal Closing Countdown (English-only) anchored to Asia/Kolkata (+05:30),
 * paired with an heirloom developer signature footer crediting Yash Gajera.
 */
export function CountdownTimer({ active = true }: { active?: boolean }) {
  const footerRef = useRef<HTMLElement>(null);
  const [remaining, setRemaining] = useState<CountdownRemaining | null>(null);

  useEffect(() => {
    const targetMs = getTargetTimestampMs(INVITATION_DATA.eventTiming);

    const update = () => {
      setRemaining(calculateTimeRemaining(targetMs, Date.now()));
    };

    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!active) return;
    const root = footerRef.current;
    if (!root || prefersReducedMotion()) return;

    let disconnectReveal: (() => void) | null = null;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outCubic" },
        autoplay: false,
      });

      tl.add(".countdown-frame", {
        opacity: [0, 1],
        scale: [0.96, 1],
        translateY: [22, 0],
        duration: 800,
      })
        .add(
          ".countdown-tile",
          {
            opacity: [0, 1],
            translateY: [16, 0],
            scale: [0.94, 1],
            duration: 600,
            delay: stagger(90),
          },
          "-=450"
        )
        .add(
          ".developer-footer",
          {
            opacity: [0, 1],
            translateY: [12, 0],
            duration: 650,
          },
          "-=300"
        );

      disconnectReveal = observeSectionReveal(root, () => tl.play());
    });

    return () => {
      disconnectReveal?.();
      scope.revert();
    };
  }, [active]);

  const { countdown, eventTiming, calendar, developerCredit } = INVITATION_DATA;
  const googleCalendarUrl = getGoogleCalendarUrl();

  return (
    <footer
      ref={footerRef}
      id="countdown"
      aria-labelledby="countdown-heading"
      className="ivory-royal-bg relative overflow-hidden pt-8 pb-24 sm:pt-14 sm:pb-24"
    >
      <JaaliOverlay opacity={0.045} />

      <div className="relative z-10 mx-auto max-w-3xl px-3 sm:px-6">
        <div className="countdown-frame">
          <OrnamentalFrame variant="parchment" innerClassName="px-3.5 py-6 text-center sm:px-9 sm:py-9">
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <DiyaAccent size="sm" className="hidden min-[380px]:inline-flex" />
              <h2
                id="countdown-heading"
                className="font-en-serif text-xl font-semibold tracking-[0.1em] text-maroon uppercase sm:text-3xl sm:tracking-[0.14em]"
              >
                {countdown.headingEn}
              </h2>
              <DiyaAccent size="sm" className="hidden min-[380px]:inline-flex" />
            </div>

            <p className="font-en-sans mt-1.5 text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase sm:text-xs sm:tracking-[0.26em]">
              {calendar.dateEn} • {eventTiming.ceremonyTimeLabelEn} IST
            </p>

            <LotusDivider className="my-4 max-w-[10rem] sm:my-5 sm:max-w-[12rem]" />

            {remaining?.isPast ? (
              <div className="mx-auto max-w-md rounded-2xl border border-gold/75 bg-ivory/90 px-5 py-7 shadow-xs">
                <Sparkles className="mx-auto mb-2.5 h-6 w-6 text-gold-dark" aria-hidden="true" />
                <p className="font-en-serif text-2xl font-semibold tracking-[0.14em] text-maroon uppercase sm:text-3xl">
                  {countdown.arrivedEn}
                </p>
              </div>
            ) : (
              <>
                <div
                  role="timer"
                  aria-live="off"
                  className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
                >
                  <TimeUnitBox
                    value={remaining ? remaining.days : null}
                    label={countdown.labelsEn.days}
                    accent="maroon"
                  />
                  <TimeUnitBox
                    value={remaining ? remaining.hours : null}
                    label={countdown.labelsEn.hours}
                    accent="ivory"
                  />
                  <TimeUnitBox
                    value={remaining ? remaining.minutes : null}
                    label={countdown.labelsEn.minutes}
                    accent="ivory"
                  />
                  <TimeUnitBox
                    value={remaining ? remaining.seconds : null}
                    label={countdown.labelsEn.seconds}
                    accent="maroon"
                  />
                </div>

                {eventTiming.eventTime === null && (
                  <p className="font-en-sans mt-4 text-[11px] tracking-[0.14em] text-sage sm:text-xs">
                    {countdown.dateOnlyNoteEn}
                  </p>
                )}

                <div className="mt-6 flex flex-col items-center gap-2.5 sm:mt-7">
                  <p className="font-en-sans text-[10px] font-semibold tracking-[0.24em] text-gold-dark uppercase">
                    Save the Date
                  </p>
                  <div className="flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
                    <a
                      href={googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="royal-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-gold bg-maroon px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-cream uppercase hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                      <span className="font-en-sans">Google Calendar</span>
                    </a>

                    <button
                      type="button"
                      onClick={downloadIcsFile}
                      className="royal-btn-secondary inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory/95 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-maroon uppercase hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
                    >
                      <Download className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                      <span className="font-en-sans">Apple / iCal (.ics)</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </OrnamentalFrame>
        </div>

        {/* Subtle Editorial Colophon & Developer Signature */}
        <div className="developer-footer mt-12 flex flex-col items-center text-center">
          <p className="font-en-serif text-xs tracking-wide italic text-sage/90 sm:text-sm">
            {INVITATION_DATA.projectTitle}
          </p>

          <div
            aria-hidden="true"
            className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-gold/65 to-transparent"
          />

          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="font-en-sans text-[10px] font-medium tracking-[0.22em] text-sage/85 uppercase">
              {developerCredit.labelEn}
            </span>
            <span className="font-en-serif text-sm font-semibold tracking-[0.14em] text-maroon uppercase sm:text-[15px]">
              {developerCredit.name}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
