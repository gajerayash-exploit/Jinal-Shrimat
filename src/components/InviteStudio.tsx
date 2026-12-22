"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  INVITATION_DATA,
  buildPersonalizedInvitationUrl,
  buildWhatsAppInvitationMessage,
  liveSiteUrl,
} from "@/data/invitation";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { DiyaAccent } from "@/components/ornaments/DiyaAccent";
import { JaaliOverlay } from "@/components/ornaments/JaaliOverlay";
import { getWhatsAppShareUrl } from "@/lib/share";

const MAX_GUEST_LENGTH = 48;

function sanitizeGuest(value: string): string {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX_GUEST_LENGTH);
}

/**
 * Private Family VIP Invite Studio (/invite).
 * Lets non-tech family members enter a guest or family name, preview the exact
 * golden greeting badge and WhatsApp text, and send personalized invitations in 1 tap.
 */
export function InviteStudio() {
  const [rawName, setRawName] = useState("");
  const [baseUrl, setBaseUrl] = useState(liveSiteUrl);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl)) {
      setBaseUrl(envUrl.replace(/\/+$/, ""));
      return;
    }
    if (
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1"
    ) {
      setBaseUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const cleanGuest = sanitizeGuest(rawName);
  const personalizedUrl = buildPersonalizedInvitationUrl(baseUrl, cleanGuest);
  const whatsappMessage = buildWhatsAppInvitationMessage(personalizedUrl, cleanGuest);
  const whatsappUrl = getWhatsAppShareUrl(whatsappMessage);

  const appendSuffix = (suffix: string) => {
    const current = rawName.trim();
    if (!current) {
      return;
    }
    if (current.toLowerCase().endsWith(suffix.trim().toLowerCase())) {
      return;
    }
    const next = `${current} ${suffix.trim()}`.slice(0, MAX_GUEST_LENGTH);
    setRawName(next);
  };

  const handleCopy = async () => {
    let copiedOk = false;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(personalizedUrl);
        copiedOk = true;
      } catch {
        copiedOk = false;
      }
    }

    if (!copiedOk && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = personalizedUrl;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copiedOk = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copiedOk = false;
      }
    }

    if (copiedOk) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2500);
    }
  };

  const handleReset = () => {
    setRawName("");
    setCopied(false);
  };

  return (
    <main className="ivory-royal-bg relative min-h-[100dvh] overflow-x-clip px-3 py-6 sm:px-6 sm:py-10">
      <JaaliOverlay opacity={0.045} />

      <div className="relative z-10 mx-auto max-w-xl">
        {/* Minimal Return Link */}
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold/60 bg-cream/90 px-4 py-1.5 text-xs font-medium text-maroon shadow-xs transition-colors hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            <span className="font-en-sans tracking-wider uppercase">View Invitation</span>
          </Link>

          <span className="font-en-sans text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Family Tool
          </span>
        </div>

        <OrnamentalFrame variant="parchment" innerClassName="px-4 py-6 sm:px-8 sm:py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <DiyaAccent size="sm" />
              <p className="font-en-sans text-[10px] font-semibold tracking-[0.26em] text-gold-dark uppercase sm:text-xs">
                VIP INVITE STUDIO
              </p>
              <DiyaAccent size="sm" />
            </div>

            <h1
              className="font-guj-serif mt-2 text-2xl font-bold text-maroon-deep sm:text-3xl"
              style={{ lineHeight: 1.45 }}
            >
              વ્યક્તિગત આમંત્રણ બનાવો
            </h1>
            <p className="font-en-sans mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-sage sm:text-[13px]">
              Type a guest or family name and tap Send on WhatsApp — no link editing needed.
            </p>
          </div>

          <LotusDivider className="my-5 max-w-[11rem]" />

          {/* Guest Name Input */}
          <div>
            <label
              htmlFor="guest-name-input"
              className="font-en-sans mb-2 block text-[11px] font-semibold tracking-[0.18em] text-maroon uppercase"
            >
              Guest or Family Name (Optional)
            </label>
            <div className="relative flex items-center">
              <input
                id="guest-name-input"
                type="text"
                value={rawName}
                onChange={(event) => setRawName(event.target.value)}
                maxLength={MAX_GUEST_LENGTH}
                placeholder="e.g., Patel Family or રમેશભાઈ પરિવાર"
                className="w-full rounded-2xl border-2 border-gold/65 bg-cream px-4 py-3.5 pr-11 text-base font-medium text-ink shadow-[inset_0_1px_3px_rgba(83,31,41,0.08)] transition-colors placeholder:text-sage/70 focus:border-maroon focus:outline-none"
              />
              {rawName.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Clear guest name"
                  className="absolute right-2.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-maroon/70 transition-colors hover:bg-gold/20 hover:text-maroon"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* 1-Tap Suffix Helpers */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!rawName.trim()}
                onClick={() => appendSuffix("& Family")}
                className="cursor-pointer rounded-full border border-gold/60 bg-ivory/90 px-3 py-1 text-[11px] font-medium text-maroon transition-colors hover:bg-gold/20 disabled:cursor-not-allowed disabled:opacity-45"
              >
                + &amp; Family
              </button>
              <button
                type="button"
                disabled={!rawName.trim()}
                onClick={() => appendSuffix("અને પરિવાર")}
                className="font-guj-sans cursor-pointer rounded-full border border-gold/60 bg-ivory/90 px-3 py-1 text-[11px] font-medium text-maroon transition-colors hover:bg-gold/20 disabled:cursor-not-allowed disabled:opacity-45"
              >
                + અને પરિવાર
              </button>
              <span className="font-en-sans ml-auto text-[10px] text-sage">
                {rawName.length}/{MAX_GUEST_LENGTH}
              </span>
            </div>
          </div>

          {/* Live Greeting Badge Preview */}
          <div className="mt-5 rounded-2xl border border-gold/55 bg-ivory/80 px-4 py-4 text-center">
            <p className="font-en-sans text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Live Greeting Preview
            </p>
            <div className="mt-2.5 flex min-h-[38px] items-center justify-center">
              {cleanGuest ? (
                <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/75 bg-cream px-4 py-1.5 text-xs shadow-xs sm:text-sm">
                  <span className="font-guj-sans shrink-0 font-medium text-gold-dark">
                    સાદર નિમંત્રણ
                  </span>
                  <span aria-hidden="true" className="text-gold">
                    •
                  </span>
                  <span className="font-en-serif truncate font-semibold text-maroon-deep">
                    {cleanGuest}
                  </span>
                </p>
              ) : (
                <p className="font-en-serif text-sm italic text-sage">
                  General invitation (leave blank to send without a specific name)
                </p>
              )}
            </div>
          </div>

          {/* Primary 1-Tap Actions */}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn-primary inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-gold bg-maroon px-6 py-3 text-sm font-semibold tracking-wider text-cream uppercase hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Send className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="font-en-sans">Send on WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold-light/85" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="royal-btn-secondary inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory/95 px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-sage" aria-hidden="true" />
                    <span className="font-en-sans">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <span className="font-en-sans">Copy Link</span>
                  </>
                )}
              </button>

              <a
                href={personalizedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory/95 px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase hover:bg-gold/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span className="font-en-sans">Preview Card</span>
                <ExternalLink className="h-3 w-3 text-gold-dark" aria-hidden="true" />
              </a>
            </div>

            {rawName.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="mx-auto inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-1 text-xs font-medium text-maroon/80 transition-colors hover:bg-gold/15 hover:text-maroon"
              >
                <RotateCcw className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span className="font-en-sans">Next Guest</span>
              </button>
            )}
          </div>

          {/* WhatsApp Message Preview */}
          <div className="mt-6 rounded-2xl border border-gold/45 bg-cream/90 p-4 text-left">
            <p className="font-en-sans mb-2 text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              WhatsApp Message Preview
            </p>
            <p className="font-en-sans whitespace-pre-line break-words text-xs leading-relaxed text-ink/90">
              {whatsappMessage}
            </p>
          </div>
        </OrnamentalFrame>

        <p className="font-en-serif mt-6 text-center text-xs italic text-sage">
          {INVITATION_DATA.projectTitle}
        </p>
      </div>
    </main>
  );
}
