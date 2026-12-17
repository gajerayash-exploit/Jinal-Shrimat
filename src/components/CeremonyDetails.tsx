"use client";

import { Calendar, Clock, Sparkles } from "lucide-react";
import { INVITATION_DATA } from "@/data/invitation";
import { OrnamentalFrame } from "@/components/ornaments/OrnamentalFrame";
import { LotusDivider } from "@/components/ornaments/LotusDivider";

/**
 * Reusable Shubh Muhurat Ceremony Details card (available for future /regards or /countdown routes).
 */
export function CeremonyDetails() {
  const { ceremonyCard } = INVITATION_DATA;

  return (
    <article aria-labelledby="ceremony-card-heading" className="h-full">
      <OrnamentalFrame
        variant="parchment"
        className="h-full"
        innerClassName="flex h-full flex-col items-center justify-between text-center"
      >
        <div className="w-full">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ivory text-maroon shadow-xs">
            <Sparkles className="h-5 w-5 text-gold-dark" aria-hidden="true" />
          </div>

          <h3
            id="ceremony-card-heading"
            className="font-guj-serif text-2xl font-bold text-maroon sm:text-3xl"
            style={{ lineHeight: 1.5 }}
          >
            {ceremonyCard.headingGu}
          </h3>

          <LotusDivider className="my-5 max-w-[12rem]" />

          <div className="space-y-2">
            <p
              className="font-guj-serif text-lg font-medium text-gold-dark sm:text-xl"
              style={{ lineHeight: 1.7 }}
            >
              {ceremonyCard.samvatGu}
            </p>
            <p
              className="font-guj-serif text-lg font-medium text-ink sm:text-xl"
              style={{ lineHeight: 1.7 }}
            >
              {ceremonyCard.tithiGu}
            </p>
            <p
              className="font-guj-sans pt-1 text-base font-semibold text-maroon-deep sm:text-lg"
              style={{ lineHeight: 1.7 }}
            >
              {ceremonyCard.dateLineGu}
            </p>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/65 bg-ivory px-5 py-2 text-maroon-deep">
            <Clock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
            <span
              className="font-guj-serif text-base font-semibold sm:text-lg"
              style={{ lineHeight: 1.5 }}
            >
              {ceremonyCard.timeLineGu}
            </span>
          </div>
        </div>

        <div className="mt-7 w-full border-t border-gold/30 pt-4">
          <div className="flex items-center justify-center gap-2 text-gold-dark">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-en-sans text-xs font-semibold tracking-[0.22em] uppercase">
              {ceremonyCard.dateEn}
            </span>
          </div>
        </div>
      </OrnamentalFrame>
    </article>
  );
}
