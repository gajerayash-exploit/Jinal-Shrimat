import type { EventTimingConfig } from "@/data/invitation";

export interface CountdownRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

/**
 * Computes the UTC epoch timestamp in milliseconds for the configured event date
 * and optional event start time in the fixed event timezone (Asia/Kolkata +05:30).
 *
 * When `eventTime` is null, targets the beginning of the auspicious day (00:00:00)
 * in the configured timezone without making unverified AM/PM assumptions.
 */
export function getTargetTimestampMs(config: EventTimingConfig): number {
  const timePart = config.eventTime ?? "00:00:00";
  const isoString = `${config.eventDate}T${timePart}${config.timezoneOffset}`;
  const parsed = Date.parse(isoString);

  if (Number.isNaN(parsed)) {
    return Date.parse("2027-01-10T00:00:00+05:30");
  }

  return parsed;
}

/**
 * Calculates remaining days, hours, minutes, and seconds between `nowMs` and `targetMs`.
 * Clamps all values to zero once the target timestamp has passed (never returns negatives).
 */
export function calculateTimeRemaining(targetMs: number, nowMs: number): CountdownRemaining {
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: false,
  };
}
