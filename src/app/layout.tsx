import type { Metadata, Viewport } from "next";
import {
  Noto_Serif_Gujarati,
  Noto_Sans_Gujarati,
  Rasa,
  Cormorant_Garamond,
  Montserrat,
} from "next/font/google";
import "./globals.css";

const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-gujarati",
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-noto-sans-gujarati",
  display: "swap",
});

const rasaGujarati = Rasa({
  subsets: ["gujarati", "latin"],
  weight: ["600", "700"],
  variable: "--font-rasa-gujarati",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F5EDDF",
};

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

const siteOrigin = resolvedSiteUrl.replace(/\/+$/, "");
const ogImageUrl = `${siteOrigin}/images/whatsapp-og-card.jpg?v=3`;

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Jinal's Shrimant Sanskar | 10 January 2027",
  description:
    "સહર્ષ આમંત્રણ! અમારી લાડકી જીનલના સિમંત સંસ્કાર પ્રસંગે આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
  keywords: [
    "Jinal Shrimant",
    "Jinal's Shrimant Sanskar",
    "Gujarati Shrimant Invitation",
    "સિમંત સંસ્કાર",
    "અ. સૌ. જીનલ",
    "Rajkot",
    "Speed Well Party Plot",
  ],
  openGraph: {
    title: "Jinal's Shrimant Sanskar | 10 January 2027",
    description:
      "સહર્ષ આમંત્રણ! અમારી લાડકી જીનલના સિમંત સંસ્કાર પ્રસંગે આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
    url: "/",
    type: "website",
    locale: "gu_IN",
    siteName: "Jinal Shrimant — A Beautiful New Beginning",
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Jinal's Shrimant Sanskar — Sunday, 10 January 2027 • Rajkot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jinal's Shrimant Sanskar | 10 January 2027",
    description:
      "સહર્ષ આમંત્રણ! અમારી લાડકી જીનલના સિમંત સંસ્કાર પ્રસંગે આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
    images: [ogImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="gu"
      className={`${notoSerifGujarati.variable} ${notoSansGujarati.variable} ${rasaGujarati.variable} ${cormorantGaramond.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen antialiased bg-ivory text-ink selection:bg-gold/30 selection:text-maroon-deep">
        {children}
      </body>
    </html>
  );
}
