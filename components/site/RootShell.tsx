import type { Metadata, Viewport } from "next";
import { Inria_Serif, Noto_Sans_JP, Noto_Serif_JP, Poppins } from "next/font/google";
import type { Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { aboutPath } from "@/lib/paths";
import { homeDescriptions, homeTitles, SHARE_IMAGE, SITE, siteGraph, JsonLd } from "@/lib/seo";
import "@/app/globals.css";

// The brand pairing (the deck's own faces): Inria Serif for headings, Poppins for text.
// Self-hosted by next/font with size-adjusted fallbacks, so the swap causes no layout shift.
const serif = Inria_Serif({ subsets: ["latin"], weight: ["300", "400", "700"], style: ["normal", "italic"], variable: "--ff-serif", display: "swap" });
const sans = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ff-sans", display: "swap" });
// Japanese glyphs on /ja/ only: Noto Serif JP under the headings, Noto Sans JP under the text
const jpSerif = Noto_Serif_JP({ weight: ["400", "600"], variable: "--ff-jp-serif", display: "swap", preload: false });
const jpSans = Noto_Sans_JP({ weight: ["300", "400", "500"], variable: "--ff-jp-sans", display: "swap", preload: false });

export { SITE };
export const PATHS: Record<Lang, string> = { en: "/", fr: "/fr/", ja: "/ja/" };

const locales: Record<Lang, string> = { en: "en_GB", fr: "fr_FR", ja: "ja_JP" };

export function metadataFor(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE),
    title: homeTitles[lang],
    description: homeDescriptions[lang],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    authors: [{ name: "BIJAL", url: SITE }],
    creator: "BIJAL",
    publisher: "Business Initiative Japan-Luxembourg",
    category: "business",
    manifest: "/site.webmanifest",
    formatDetection: { telephone: true, address: true, email: false },
    applicationName: "BIJAL",
    // Google Search Console ownership (URL-prefix property https://bijalconnect.com/). Keep it: removing it unverifies the site.
    verification: { google: "Ye5SnkUnYA0iVj0xyPnWeGg8MYmftJsdOZeiUPkjaoU" },
    alternates: {
      canonical: PATHS[lang],
      languages: { en: PATHS.en, fr: PATHS.fr, ja: PATHS.ja, "x-default": PATHS.en },
    },
    openGraph: {
      type: "website",
      title: homeTitles[lang],
      description: homeDescriptions[lang],
      url: PATHS[lang],
      images: [{ url: "/bijal-logo-1200.jpg", width: SHARE_IMAGE.width, height: SHARE_IMAGE.height, alt: "BIJAL, Business Initiative Japan Luxembourg", type: "image/jpeg" }],
      locale: locales[lang],
      alternateLocale: Object.values(locales).filter((l) => l !== locales[lang]),
      siteName: "BIJAL",
    },
    twitter: { card: "summary", title: homeTitles[lang], description: homeDescriptions[lang], images: ["/bijal-logo-1200.jpg"] },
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
    twitter: { ...base.twitter, title: A.metaTitle, description: A.metaDescription },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf8f1",
};

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const fonts = [serif.variable, sans.variable, lang === "ja" ? `${jpSerif.variable} ${jpSans.variable}` : ""].join(" ");
  return (
    <html lang={lang} className={fonts}>
      {/* suppressHydrationWarning: browser extensions (Grammarly, ColorZilla ...) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <JsonLd data={siteGraph} />
        {children}
      </body>
    </html>
  );
}
