import type { Metadata, Viewport } from "next";
import { Inria_Serif, Noto_Sans_JP, Noto_Serif_JP, Poppins } from "next/font/google";
import { t, type Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { org } from "@/lib/contact";
import { aboutPath } from "@/lib/paths";
import "@/app/globals.css";

// The brand pairing (the deck's own faces): Inria Serif for headings, Poppins for text.
// Self-hosted by next/font with size-adjusted fallbacks, so the swap causes no layout shift.
const serif = Inria_Serif({ subsets: ["latin"], weight: ["300", "400", "700"], style: ["normal", "italic"], variable: "--ff-serif", display: "swap" });
const sans = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ff-sans", display: "swap" });
// Japanese glyphs on /ja/ only: Noto Serif JP under the headings, Noto Sans JP under the text
const jpSerif = Noto_Serif_JP({ weight: ["400", "600"], variable: "--ff-jp-serif", display: "swap", preload: false });
const jpSans = Noto_Sans_JP({ weight: ["300", "400", "500"], variable: "--ff-jp-sans", display: "swap", preload: false });

export const SITE = "https://bijal-theta.vercel.app";
export const PATHS: Record<Lang, string> = { en: "/", fr: "/fr/", ja: "/ja/" };

const titles: Record<Lang, string> = {
  en: "BIJAL: Business Initiative Japan Luxembourg",
  fr: "BIJAL : Business Initiative Japan Luxembourg",
  ja: "BIJAL：日本・ルクセンブルク ビジネスイニシアティブ",
};
const descriptions: Record<Lang, string> = {
  en: "BIJAL connects Japan and Luxembourg through business, innovation, investment and cultural exchange.",
  fr: "BIJAL relie le Japon et le Luxembourg par les affaires, l’innovation, l’investissement et les échanges culturels.",
  ja: "BIJALはビジネス、イノベーション、投資、文化交流を通じて日本とルクセンブルクをつなぎます。",
};
const locales: Record<Lang, string> = { en: "en_GB", fr: "fr_FR", ja: "ja_JP" };

export function metadataFor(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE),
    title: titles[lang],
    description: descriptions[lang],
    applicationName: "BIJAL",
    alternates: {
      canonical: PATHS[lang],
      languages: { en: PATHS.en, fr: PATHS.fr, ja: PATHS.ja, "x-default": PATHS.en },
    },
    openGraph: {
      type: "website",
      title: titles[lang],
      description: t(lang, "heroLead"),
      url: PATHS[lang],
      images: [{ url: "/share.jpg", width: 1440, height: 900, alt: "BIJAL, Business Initiative Japan Luxembourg" }],
      locale: locales[lang],
      alternateLocale: Object.values(locales).filter((l) => l !== locales[lang]),
      siteName: "BIJAL",
    },
    twitter: { card: "summary_large_image", title: titles[lang], images: ["/share.jpg"] },
  };
}

export function metadataForAbout(lang: Lang): Metadata {
  const base = metadataFor(lang);
  const A = aboutText[lang];
  return {
    ...base,
    title: A.metaTitle,
    description: A.metaDescription,
    alternates: {
      canonical: aboutPath[lang],
      languages: { en: aboutPath.en, fr: aboutPath.fr, ja: aboutPath.ja, "x-default": aboutPath.en },
    },
    openGraph: { ...base.openGraph, title: A.metaTitle, description: A.metaDescription, url: aboutPath[lang] },
    twitter: { ...base.twitter, title: A.metaTitle },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf8f1",
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BIJAL — Business Initiative Japan Luxembourg",
  alternateName: "BIJAL",
  legalName: "Business Initiative Japan-Luxembourg",
  url: SITE,
  telephone: org.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "24, boulevard des Scillas",
    postalCode: "L-2529",
    addressLocality: "Howald",
    addressCountry: "LU",
  },
  logo: `${SITE}/brand/crest-160.png`,
  description:
    "A business initiative strengthening economic, commercial, cultural, innovation, startup, investment and institutional relations between Japan and Luxembourg.",
  knowsAbout: ["Japan–Luxembourg business relations", "Market entry", "Innovation", "Investment", "Cross-cultural cooperation"],
  areaServed: ["Japan", "Luxembourg", "Europe", "Asia"],
  availableLanguage: ["English", "French", "Japanese"],
};

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const fonts = [serif.variable, sans.variable, lang === "ja" ? `${jpSerif.variable} ${jpSans.variable}` : ""].join(" ");
  return (
    <html lang={lang} className={fonts}>
      {/* suppressHydrationWarning: browser extensions (Grammarly, ColorZilla ...) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        {children}
      </body>
    </html>
  );
}
