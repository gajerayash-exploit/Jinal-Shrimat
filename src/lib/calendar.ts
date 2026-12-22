import { INVITATION_DATA, getResolvedMapsUrl, liveSiteUrl } from "@/data/invitation";

const EVENT_START_UTC = "20270110T043000Z"; // 10:00 AM IST (10 Jan 2027)
const EVENT_END_UTC = "20270110T083000Z"; // 2:00 PM IST (covers Muhurat + Bhojan)
const EVENT_TITLE = "Jinal's Shrimant Sanskar — A Beautiful New Beginning";
const EVENT_LOCATION = `${INVITATION_DATA.venue.nameEn}, ${INVITATION_DATA.venue.addressEn}, Gujarat`;

function getEventDescription(): string {
  const mapsUrl = getResolvedMapsUrl();
  return [
    "Gujarati Shrimant Sanskar ceremony blessing Jinal (W/o Jenil Vanpariya).",
    `Muhurat: ${INVITATION_DATA.eventTiming.ceremonyTimeLabelEn} IST`,
    `Bhojan Samarambh: ${INVITATION_DATA.eventTiming.bhojanTimeLabelEn} IST`,
    `Venue: ${EVENT_LOCATION}`,
    `Directions: ${mapsUrl}`,
    `Invitation: ${liveSiteUrl}`,
  ].join("\n");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Generates a one-tap Google Calendar template URL pre-filled with
 * date, time (IST), Mota Mava venue, and verified Maps link.
 */
export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_TITLE,
    dates: `${EVENT_START_UTC}/${EVENT_END_UTC}`,
    details: getEventDescription(),
    location: EVENT_LOCATION,
    ctz: INVITATION_DATA.eventTiming.timezone,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates and downloads an RFC 5545 .ics calendar file compatible with
 * Apple Calendar (iPhone/Mac), Outlook, and Android Calendar apps.
 */
export function downloadIcsFile(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jinal Shrimant//Digital Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:jinal-shrimant-2027-01-10@jinal-shrimant.vercel.app",
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${EVENT_START_UTC}`,
    `DTEND:${EVENT_END_UTC}`,
    `SUMMARY:${escapeIcsText(EVENT_TITLE)}`,
    `DESCRIPTION:${escapeIcsText(getEventDescription())}`,
    `LOCATION:${escapeIcsText(EVENT_LOCATION)}`,
    `URL:${liveSiteUrl}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([`${icsLines.join("\r\n")}\r\n`], {
    type: "text/calendar;charset=utf-8",
  });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = "jinal-shrimant-2027.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 2000);
}
