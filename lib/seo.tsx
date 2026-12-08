// Structured data (schema.org JSON-LD) for search engines and AI answer engines.
// One linked graph: the Organization and WebSite are declared once (in the root shell),
// and every page adds its own WebPage node pointing at them by @id.
import type { Lang } from "./copy";
import { org } from "./contact";

export const SITE = "https://bijalconnect.com";
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const SHARE_IMAGE = { url: `${SITE}/bijal-logo-1200.jpg`, width: 1200, height: 1200 };
export const homeTitles: Record<Lang, string> = {
  en: "BIJAL: Japan–Luxembourg Business Network and Market Entry",
  fr: "BIJAL : réseau d’affaires Japon–Luxembourg",
  ja: "BIJAL｜日本・ルクセンブルク ビジネスイニシアティブ",
};
export const homeDescriptions: Record<Lang, string> = {
  en: "BIJAL, the Business Initiative Japan–Luxembourg, connects companies, startups, investors and institutions across Japan and Luxembourg through membership, events and market desks.",
  fr: "BIJAL, la Business Initiative Japan–Luxembourg, relie entreprises, startups, investisseurs et institutions du Japon et du Luxembourg : adhésion, événements et guichets marché.",
  ja: "BIJAL（日本・ルクセンブルク ビジネスイニシアティブ）は、会員制度、イベント、市場デスクを通じて日本とルクセンブルクの企業、スタートアップ、投資家、機関をつなぎます。",
};

const inLang: Record<Lang, string> = { en: "en", fr: "fr", ja: "ja" };

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": ORG_ID,
      name: "BIJAL",
      alternateName: ["Business Initiative Japan-Luxembourg", "Business Initiative Japan Luxembourg", "BIJAL Japan Luxembourg"],
      legalName: org.legalName,
      description:
        "BIJAL (Business Initiative Japan-Luxembourg) is a non-profit association in Luxembourg that connects Japan and Luxembourg through business, innovation, investment and cultural exchange: a professional platform for collaboration, knowledge sharing and excellence.",
      slogan: "Connecting Japan and Luxembourg for Business, Innovation and Growth",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", "@id": `${SITE}/#logo`, url: `${SITE}/bijal-logo-512.png`, width: 512, height: 512, caption: "BIJAL: Business Initiative Japan-Luxembourg" },
      image: { "@type": "ImageObject", url: SHARE_IMAGE.url, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height },
      telephone: org.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: org.street,
        postalCode: org.postalCode,
        addressLocality: org.city,
        addressRegion: "Luxembourg",
        addressCountry: "LU",
      },
      location: { "@type": "Place", name: "Howald, Luxembourg", geo: { "@type": "GeoCoordinates", latitude: 49.5829, longitude: 6.1426 } },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "general enquiries",
          telephone: org.phone,
          url: `https://wa.me/${org.phone.replace(/\D/g, "")}`,
          availableLanguage: ["English", "French", "Japanese"],
          areaServed: ["LU", "JP", "EU"],
        },
      ],
      areaServed: [
        { "@type": "Country", name: "Luxembourg" },
        { "@type": "Country", name: "Japan" },
        { "@type": "Place", name: "Europe" },
        { "@type": "Place", name: "Asia" },
      ],
      knowsLanguage: ["en", "fr", "ja"],
      knowsAbout: [
        "Japan–Luxembourg business relations",
        "Market entry into Japan",
        "Market entry into Luxembourg and the European Union",
        "Cross-border investment",
        "Startups and innovation",
        "Fintech and financial services",
        "Space industry",
        "Business networking and matchmaking",
        "Cross-cultural business",
        "Sustainability and ESG",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "BIJAL membership",
        itemListElement: ["Corporate", "SME", "Startup", "Individual", "Institutional"].map((n) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `${n} membership`, provider: { "@id": ORG_ID } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE}/`,
      name: "BIJAL",
      alternateName: "Business Initiative Japan-Luxembourg",
      inLanguage: ["en", "fr", "ja"],
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** The page's own node, linked to the site graph. */
export function pageGraph(opts: {
  lang: Lang;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage";
  crumbs?: { name: string; path: string }[];
}) {
  const url = `${SITE}${opts.path}`;
  const nodes: Record<string, unknown>[] = [
    {
      "@type": opts.type ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: opts.name,
      description: opts.description,
      inLanguage: inLang[opts.lang],
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: SHARE_IMAGE.url },
      ...(opts.crumbs ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    },
  ];
  if (opts.crumbs) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: opts.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE}${c.path}` })),
    });
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
