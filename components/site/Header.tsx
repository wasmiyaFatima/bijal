import { MobileMenu } from "@/components/motion/MobileMenu";
import { t, type Key, type Lang } from "@/lib/copy";
import { Logo } from "./Logo";

const links: { href: string; key: Key }[] = [
  { href: "#about", key: "navAbout" },
  { href: "#membership", key: "navMembership" },
  { href: "#events", key: "navEvents" },
  { href: "#hub", key: "navHub" },
  { href: "#japan-desk", key: "navJapan" },
  { href: "#luxembourg-desk", key: "navLux" },
  { href: "#knowledge", key: "navKnowledge" },
  { href: "#partners", key: "navPartners" },
];

const langs: { lang: Lang; href: string; label: string; name: string }[] = [
  { lang: "en", href: "/", label: "EN", name: "English" },
  { lang: "fr", href: "/fr/", label: "FR", name: "Français" },
  { lang: "ja", href: "/ja/", label: "日本語", name: "日本語" },
];

/** EN · FR · 日本語: each language is its own static page, so search engines index all three. */
export function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <div className="lang" role="group" aria-label={t(lang, "languageLabel")}>
      {langs.map((l) => (
        <a key={l.lang} href={l.href} hrefLang={l.lang} lang={l.lang} aria-label={l.name} aria-current={l.lang === lang ? "page" : undefined}>
          {l.label}
        </a>
      ))}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const items = links.map((l) => ({ href: l.href, label: t(lang, l.key) }));
  return (
    <header className="header">
      <a className="skip-link" href="#main">{t(lang, "skip")}</a>
      <div className="wrap header__bar">
        <Logo label="BIJAL" />
        <nav className="nav" aria-label={t(lang, "primaryNav")}>
          {items.filter((it) => !it.href.includes("-desk")).map((it) => (
            <a key={it.href} href={it.href}>{it.label}</a>
          ))}
        </nav>
        <div className="header__actions">
          <LangSwitch lang={lang} />
          <a className="btn btn--navy" href="#membership">{t(lang, "joinNav")}</a>
          <MobileMenu items={items} openLabel={t(lang, "openMenu")} closeLabel={t(lang, "close")}>
            <LangSwitch lang={lang} />
            <a className="btn btn--navy" href="#membership" style={{ marginTop: 20, width: "100%" }}>{t(lang, "joinNav")}</a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
