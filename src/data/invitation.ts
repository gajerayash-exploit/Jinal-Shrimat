/**
 * Centralized source-of-truth configuration for Jinal's Gujarati Shrimant Sanskar invitation.
 * Preserves exact Gujarati spellings, relationships, dates, and configurable details verified
 * against the original invitation card image (content/Gemini_Generated_Image_ea247e71f81609d1.png).
 */

export const mapsPlaceUrl = "https://maps.app.goo.gl/HeMx9jbfUJXd8WNJ7?g_st=ac";
export const liveSiteUrl = "https://jinal-shrimant.vercel.app";

export interface EventTimingConfig {
  /** ISO calendar date in YYYY-MM-DD format (event timezone). */
  eventDate: string;
  /**
   * Optional 24-hour local start time in HH:mm:ss (e.g. "10:00:00").
   * Remains null until the exact AM/PM start time of બપોરે ૧૦:૦૦ કલાકે is confirmed;
   * when null, future countdown routes target the start of 10 January 2027 in Asia/Kolkata.
   */
  eventTime: string | null;
  timezone: string;
  timezoneOffset: string;
  /**
   * IMPORTANT: Preserved verbatim from the printed invitation ("બપોરે ૧૦:૦૦ કલાકે").
   * Requires family confirmation before publication; never silently alter the printed time wording.
   */
  ceremonyTimeLabelGu: string;
  ceremonyTimeLabelEn: string;
  ceremonyTimeNeedsConfirmation: boolean;
  bhojanTimeLabelGu: string;
  bhojanTimeLabelEn: string;
}

export interface FutureRouteConfig {
  slug: "/countdown" | "/location" | "/regards";
  labelGu: string;
  labelEn: string;
  description: string;
  /** Set true once the dedicated App Router page for this route is created. */
  enabled: boolean;
}

export interface InvitationData {
  projectTitle: string;
  occasion: {
    gu: string;
    en: string;
  };
  honouree: {
    gu: string;
    en: string;
  };
  husband: {
    gu: string;
  };
  calendar: {
    dateEn: string;
    hinduCalendarGu: string;
    samvatGu: string;
    tithiGu: string;
    dayDateGu: string;
    bhojanDayDateGu: string;
  };
  eventTiming: EventTimingConfig;
  opening: {
    mantraGu: string;
    openButtonGu: string;
    openButtonEn: string;
    silentContinueGu: string;
    silentContinueEn: string;
    ganeshaAlt: string;
  };
  hero: {
    occasionGu: string;
    honoureeGu: string;
    honoureeEn: string;
    subtitleEn: string;
    scrollCueEn: string;
    bgAlt: string;
  };
  blessings: {
    headingGu: string;
    linesGu: readonly string[];
    translationEn: string;
    alcoveAlt: string;
  };
  formalInvitation: {
    headingEn: string;
    paragraph1Gu: readonly string[];
    paragraph2Gu: readonly string[];
    translationEn: string;
  };
  ceremonyCard: {
    headingGu: string;
    samvatGu: string;
    tithiGu: string;
    dateLineGu: string;
    timeLineGu: string;
    dateEn: string;
  };
  bhojanCard: {
    headingGu: string;
    dateLineGu: string;
    timeLineGu: string;
    titleEn: string;
    timeEn: string;
  };
  venue: {
    headingGu: string;
    nameGu: string;
    addressGu: string;
    nameEn: string;
    addressEn: string;
    mapsButtonEn: string;
    shareLocationButtonEn: string;
    locationCopiedGu: string;
    locationCopiedEn: string;
    locationSharedGu: string;
    locationSharedEn: string;
    mapsUrl: string;
    artworkAlt: string;
  };
  hosts: {
    headingGu: string;
    subtitleEn: string;
    membersGu: readonly string[];
  };
  countdown: {
    headingGu: string;
    headingEn: string;
    dateOnlyNoteEn: string;
    arrivedGu: string;
    arrivedEn: string;
    labelsEn: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
  };
  finalScreen: {
    scanLabelEn: string;
    mapsLabelEn: string;
    welcomeGu: string;
    thankYouEn: string;
    openMapsButtonEn: string;
    shareButtonEn: string;
    linkCopiedGu: string;
    linkCopiedEn: string;
    shareErrorEn: string;
  };
  share: {
    title: string;
    text: string;
    locationTitle: string;
    locationText: string;
  };
  audio: {
    /** Optional MP3/OGG path under /public/audio/. Null uses built-in classical tanpura ambience. */
    customAudioUrl: string | null;
    playLabelEn: string;
    pauseLabelEn: string;
  };
  navigation: {
    items: ReadonlyArray<{
      id: string;
      labelGu: string;
      labelEn: string;
    }>;
  };
  futureRoutes: readonly FutureRouteConfig[];
  developerCredit: {
    labelEn: string;
    name: string;
  };
}

const EVENT_TIMING: EventTimingConfig = {
  eventDate: "2027-01-10",
  eventTime: "10:00:00",
  timezone: "Asia/Kolkata",
  timezoneOffset: "+05:30",
  ceremonyTimeLabelGu: "સવારે ૧૦:૦૦ કલાકે",
  ceremonyTimeLabelEn: "10:00 AM",
  ceremonyTimeNeedsConfirmation: false,
  bhojanTimeLabelGu: "બપોરે : ૧૨:૦૦ કલાકે",
  bhojanTimeLabelEn: "12:00 PM",
};

const VENUE_SEARCH_QUERY = "Speedwell Party Plot, Field Marshal Road, Near Ambika Township, Mota Mava, Rajkot, Gujarat";

/**
 * Resolves the configured Google Maps place URL.
 * Uses a Google Maps venue search URL fallback until a verified Place link is supplied.
 */
export function getResolvedMapsUrl(): string {
  const trimmed = mapsPlaceUrl.trim();
  const isConfigured =
    trimmed.length > 0 &&
    !trimmed.includes("PASTE_VERIFIED_GOOGLE_MAPS_URL_HERE") &&
    /^https?:\/\//i.test(trimmed);

  if (isConfigured) {
    return trimmed;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_SEARCH_QUERY)}`;
}

/**
 * Returns a Google Maps search embed URL without inventing unverified coordinates.
 */
export function getMapsEmbedUrl(): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(VENUE_SEARCH_QUERY)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export const INVITATION_DATA: InvitationData = {
  projectTitle: "Jinal Shrimant — A Beautiful New Beginning",
  occasion: {
    gu: "સિમંત સંસ્કાર",
    en: "Gujarati Shrimant Sanskar",
  },
  honouree: {
    gu: "અ. સૌ. જીનલ",
    en: "JINAL",
  },
  husband: {
    gu: "શ્રી જેનિલ",
  },
  calendar: {
    dateEn: "SUNDAY, 10 JANUARY 2027",
    hinduCalendarGu: "સંવત ૨૦૮૩, પોષ સુદ ૩",
    samvatGu: "સંવત ૨૦૮૩",
    tithiGu: "પોષ સુદ ૩",
    dayDateGu: "રવિવાર, તા. ૧૦-૧-૨૦૨૭",
    bhojanDayDateGu: "તા. ૧૦-૧-૨૦૨૭, રવિવાર",
  },
  eventTiming: EVENT_TIMING,
  opening: {
    mantraGu: "॥ શ્રી ગણેશાય નમઃ ॥",
    openButtonGu: "આમંત્રણ ખોલો",
    openButtonEn: "OPEN INVITATION",
    silentContinueGu: "સંગીત વિના આગળ વધો",
    silentContinueEn: "Continue without music",
    ganeshaAlt: "Traditional golden Lord Ganesha illustration seated on a lotus inside a jharokha arch",
  },
  hero: {
    occasionGu: "સિમંત સંસ્કાર",
    honoureeGu: "અ. સૌ. જીનલ",
    honoureeEn: "JINAL",
    subtitleEn: "A BEAUTIFUL NEW BEGINNING",
    scrollCueEn: "Scroll to begin",
    bgAlt: "Royal Gujarati marble jharokha arch with marigold toran, jasmine garlands, and brass bells",
  },
  blessings: {
    headingGu: "સહર્ષ ખુશાલી સાથ જણાવવાનું કે",
    linesGu: [
      "અમારા કુળદેવીની અસીમ કૃપાથી",
      "શ્રીમતી ઈલાબેન તથા",
      "શ્રી અશોકભાઈ વણપરીયાના સુપુત્ર",
      "શ્રી જેનિલના ધર્મપત્ની",
      "અ. સૌ. જીનલ",
    ],
    translationEn:
      "By the grace of our family deity, with immense joy, we invite you to celebrate this auspicious occasion.",
    alcoveAlt: "Blush pink rose and golden jharokha palace sanctuary",
  },
  formalInvitation: {
    headingEn: "YOU ARE CORDIALLY INVITED",
    paragraph1Gu: [
      "અ. સૌ. જીનલના સિમંત સંસ્કારનું",
      "શુભ મુહૂર્ત સંવત ૨૦૮૩ ના",
      "પોષ સુદ ૩ ને રવિવાર, તા. ૧૦-૧-૨૦૨૭ ના શુભ દિને",
      `${EVENT_TIMING.ceremonyTimeLabelGu} રાખેલ છે.`,
    ],
    paragraph2Gu: [
      "તો આ શુભ પ્રસંગે",
      "અમારાં પુત્રવધૂને આશીર્વાદ આપવા",
      "આપશ્રીને સહપરિવાર પધારવા",
      "અમારું ભાવભર્યું નિમંત્રણ છે.",
    ],
    translationEn:
      "We warmly invite you and your family to join us\nand bless our beloved daughter-in-law\non this auspicious occasion.",
  },
  ceremonyCard: {
    headingGu: "શુભ મુહૂર્ત",
    samvatGu: "સંવત ૨૦૮૩",
    tithiGu: "પોષ સુદ ૩",
    dateLineGu: "રવિવાર, તા. ૧૦-૧-૨૦૨૭",
    timeLineGu: EVENT_TIMING.ceremonyTimeLabelGu,
    dateEn: "SUNDAY, 10 JANUARY 2027",
  },
  bhojanCard: {
    headingGu: "ભોજન સમારંભ",
    dateLineGu: "તા. ૧૦-૧-૨૦૨૭, રવિવાર",
    timeLineGu: EVENT_TIMING.bhojanTimeLabelGu,
    titleEn: "LUNCH CELEBRATION",
    timeEn: EVENT_TIMING.bhojanTimeLabelEn,
  },
  venue: {
    headingGu: "શુભ સ્થળ",
    nameGu: "સ્પીડ વેલ પાર્ટી પ્લોટ",
    addressGu: "ફીલ્ડ માર્શલ રોડ, અંબિકા ટાઉનશીપ પાસે, મોટા મવા, રાજકોટ",
    nameEn: "SPEED WELL PARTY PLOT",
    addressEn: "FIELD MARSHAL ROAD, NEAR AMBIKA TOWNSHIP, MOTA MAVA, RAJKOT",
    mapsButtonEn: "Open in Google Maps",
    shareLocationButtonEn: "Share Location",
    locationCopiedGu: "સ્થળની લિંક કોપી થઈ ગઈ",
    locationCopiedEn: "Location link copied",
    locationSharedGu: "સ્થળની લિંક શેર થઈ ગઈ",
    locationSharedEn: "Location shared",
    mapsUrl: getResolvedMapsUrl(),
    artworkAlt: "Royal palace walkway lined with rose petals, marigold pillars, and glowing brass diyas",
  },
  hosts: {
    headingGu: "નિમંત્રક",
    subtitleEn: "WITH LOVE AND BLESSINGS FROM THE FAMILY",
    membersGu: [
      "શ્રી અશોકભાઈ મોહનભાઈ વણપરીયા",
      "શ્રી ઈલાબેન અશોકભાઈ વણપરીયા",
      "શ્રી જેનિલભાઈ અશોકભાઈ વણપરીયા",
      "ચિ. વાસુ અશોકભાઈ વણપરીયા",
    ],
  },
  countdown: {
    headingGu: "પ્રસંગ સુધી બાકી...",
    headingEn: "THE CELEBRATION BEGINS IN",
    dateOnlyNoteEn: "Countdown to the auspicious day — Sunday, 10 January 2027 (IST)",
    arrivedGu: "આજે શુભ પ્રસંગ છે",
    arrivedEn: "THE AUSPICIOUS DAY HAS ARRIVED",
    labelsEn: {
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
    },
  },
  finalScreen: {
    scanLabelEn: "SCAN FOR DIRECTIONS",
    mapsLabelEn: "GOOGLE MAPS",
    welcomeGu: "આપનું હાર્દિક સ્વાગત છે",
    thankYouEn: "THANK YOU FOR YOUR LOVE AND BLESSINGS",
    openMapsButtonEn: "Open Google Maps",
    shareButtonEn: "Share Invitation",
    linkCopiedGu: "આમંત્રણ લિંક કોપી થઈ ગઈ",
    linkCopiedEn: "Invitation link copied",
    shareErrorEn: "Unable to copy link automatically — please copy the address bar URL.",
  },
  share: {
    title: "Jinal's Shrimant Sanskar | 10 January 2027",
    text: "સહર્ષ આમંત્રણ! અમારી લાડકી જીનલના સિમંત સંસ્કાર પ્રસંગે (રવિવાર, તા. ૧૦-૧-૨૦૨૭ | સ્પીડ વેલ પાર્ટી પ્લોટ, ફીલ્ડ માર્શલ રોડ, અંબિકા ટાઉનશીપ પાસે, મોટા મવા, રાજકોટ) આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
    locationTitle: "સ્પીડ વેલ પાર્ટી પ્લોટ — શુભ સ્થળ | Speed Well Party Plot, Rajkot",
    locationText:
      "શુભ સ્થળ: સ્પીડ વેલ પાર્ટી પ્લોટ, ફીલ્ડ માર્શલ રોડ, અંબિકા ટાઉનશીપ પાસે, મોટા મવા, રાજકોટ (Speed Well Party Plot, Field Marshal Road, Near Ambika Township, Mota Mava, Rajkot)",
  },
  audio: {
    customAudioUrl: "/audio/ambience.mp3",
    playLabelEn: "Play sacred ambience",
    pauseLabelEn: "Pause sacred ambience",
  },
  navigation: {
    items: [
      { id: "hero", labelGu: "મુખ્ય", labelEn: "Home" },
      { id: "blessings", labelGu: "આશીર્વાદ", labelEn: "Blessings" },
      { id: "invitation", labelGu: "નિમંત્રણ", labelEn: "Invitation" },
      { id: "bhojan", labelGu: "ભોજન", labelEn: "Lunch" },
      { id: "venue", labelGu: "સ્થળ", labelEn: "Venue" },
      { id: "hosts", labelGu: "નિમંત્રક", labelEn: "Hosts" },
    ],
  },
  futureRoutes: [
    {
      slug: "/countdown",
      labelGu: "કાઉન્ટડાઉન",
      labelEn: "Countdown",
      description: "Live reverse countdown to 10 January 2027 (IST)",
      enabled: false,
    },
    {
      slug: "/location",
      labelGu: "સ્થળ અને QR",
      labelEn: "Directions & QR",
      description: "Interactive Google Maps preview and scannable QR directions",
      enabled: false,
    },
    {
      slug: "/regards",
      labelGu: "શુભેચ્છાઓ",
      labelEn: "Family Regards",
      description: "Special family blessings, regards, and ceremony notes",
      enabled: false,
    },
  ],
  developerCredit: {
    labelEn: "Crafted with elegance by",
    name: "Yash Gajera",
  },
};

/**
 * Sanitizes an optional guest name and builds a personalized invitation link.
 * Returns the clean base URL when no guest name is provided.
 */
export function buildPersonalizedInvitationUrl(
  baseUrl: string,
  guestName?: string
): string {
  const cleanBase = (baseUrl.trim() || liveSiteUrl).replace(/\/+$/, "");
  const cleanGuest = guestName
    ? guestName.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 48)
    : "";

  if (!cleanGuest) {
    return cleanBase;
  }

  return `${cleanBase}/?to=${encodeURIComponent(cleanGuest)}`;
}

/**
 * Generates a modern, luxury English WhatsApp invitation message populated directly
 * from INVITATION_DATA and EVENT_TIMING, placing the live deployment URL on its own
 * line so WhatsApp automatically renders a rich Open Graph preview card.
 */
export function buildWhatsAppInvitationMessage(
  liveUrl?: string,
  guestName?: string
): string {
  const cleanUrl = liveUrl?.trim() ?? "";
  const cleanGuest = guestName
    ? guestName.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 48)
    : "";

  const lines = [
    "✨ *SHRIMANT SANSKAR INVITATION* ✨",
    "_A Beautiful New Beginning_",
    "",
  ];

  if (cleanGuest) {
    lines.push(`🙏 *Dear ${cleanGuest},*`);
  }

  lines.push(
    `Warmly welcoming you and your family to bless *${INVITATION_DATA.honouree.en}* (W/o Jenil Vanpariya) on this auspicious occasion. 🌸🪔`,
    "",
    "📅 *Date:* Sunday, 10 January 2027",
    "🪔 *Tithi:* Samvat 2083, Posh Sud 3",
    `🕰️ *Muhurat:* ${EVENT_TIMING.ceremonyTimeLabelEn}`,
    `🍽️ *Bhojan:* ${EVENT_TIMING.bhojanTimeLabelEn}`,
    "📍 *Venue:* Speed Well Party Plot, Field Marshal Road, Near Ambika Township, Mota Mava, Rajkot",
    "",
    "🤍 *With Love & Blessings:*",
    "Ashokbhai, Ilaben, Jenilbhai & Vasu Vanpariya"
  );

  if (cleanUrl) {
    lines.push("", "✨ *Open Digital Invitation:*", cleanUrl);
  }

  return lines.join("\n");
}
