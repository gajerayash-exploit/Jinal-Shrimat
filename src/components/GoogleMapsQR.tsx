"use client";

import { QRCodeSVG } from "qrcode.react";
import { getResolvedMapsUrl } from "@/data/invitation";

interface GoogleMapsQRProps {
  size?: "compact" | "large";
  className?: string;
}

/**
 * Genuine scannable QR code encoding the resolved Google Maps venue URL,
 * framed in an antique champagne-gold double border.
 */
export function GoogleMapsQR({ size = "large", className = "" }: GoogleMapsQRProps) {
  const url = getResolvedMapsUrl();
  const qrPixels = size === "compact" ? 132 : 188;

  return (
    <div
      className={`inline-flex flex-col items-center rounded-2xl border-2 border-gold/75 bg-cream p-3 shadow-[0_14px_36px_-14px_rgba(83,31,41,0.22)] sm:p-4 ${className}`}
    >
      <div className="relative rounded-xl border border-gold/45 bg-cream p-2.5 sm:p-3">
        {/* Corner gold accents */}
        <span aria-hidden="true" className="absolute top-1 left-1 h-2.5 w-2.5 border-t-2 border-l-2 border-maroon/70" />
        <span aria-hidden="true" className="absolute top-1 right-1 h-2.5 w-2.5 border-t-2 border-r-2 border-maroon/70" />
        <span aria-hidden="true" className="absolute bottom-1 left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-maroon/70" />
        <span aria-hidden="true" className="absolute bottom-1 right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-maroon/70" />

        <QRCodeSVG
          value={url}
          size={qrPixels}
          bgColor="#FFF9EE"
          fgColor="#702D3A"
          level="H"
          includeMargin={false}
          title="Google Maps QR Code for Speed Well Party Plot, Rajkot"
        />
      </div>
    </div>
  );
}
