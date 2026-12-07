import { MobileMenu } from "@/components/motion/MobileMenu";
import { t, type Key, type Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { aboutPath, homePath } from "@/lib/paths";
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

const langs: { lang: Lang; label: string; name: string }[] = [
  { lang: "en", label: "EN", name: "English" },
  { lang: "fr", label: "FR", name: "Français" },
  { lang: "ja", label: "日本語", name: "日本語" },
];

/** Where an in-page link goes: on the home page, the anchor; elsewhere, the home page's anchor. "About" is its own page. */
export function hrefFor(lang: Lang, href: string, onHome: boolean) {
  if (href === "#about") return aboutPath[lang];
  return onHome ? href : `${homePath[lang]}${href}`;
}

/** EN · FR · 日本語: each language is its own static page, so search engines index all three. `page` keeps you on the same page. */
export function LangSwitch({ lang, page = "home" }: { lang: Lang; page?: "home" | "about" }) {
  const target = page === "about" ? aboutPath : homePath;
  return (
    <div className="lang" role="group" aria-label={t(lang, "languageLabel")}>
      {langs.map((l) => (
        <a key={l.lang} href={target[l.lang]} hrefLang={l.lang} lang={l.lang} aria-label={l.name} aria-current={l.lang === lang ? "page" : undefined}>
          {l.label}
        </a>
      ))}
    </div>
  );
}

export function Header({ lang, onHome = true, page = "home" }: { lang: Lang; onHome?: boolean; page?: "home" | "about" }) {
  const items = links.map((l) => ({ href: hrefFor(lang, l.href, onHome), label: t(lang, l.key), current: l.href === "#about" && page === "about" }));
  const A = aboutText[lang];
  const aboutSub = [
    { href: aboutPath[lang], label: t(lang, "navAbout") },
    { href: `${aboutPath[lang]}#governance`, label: A.chips[1] },
    { href: `${aboutPath[lang]}#honour`, label: A.chips[2] },
    { href: `${aboutPath[lang]}#team`, label: A.chips[3] },
  ];
  // the mobile sheet lists the About sub-pages under "About"
  const sheetItems = items.flatMap((it) => (it.href === aboutPath[lang] ? [it, ...aboutSub.slice(1).map((sub) => ({ ...sub, sub: true }))] : [it]));
  return (
    <header className="header">
      <a className="skip-link" href="#main">{t(lang, "skip")}</a>
      <div className="wrap header__bar">
        <Logo label="BIJAL" href={onHome ? "#top" : homePath[lang]} />
        <nav className="nav" aria-label={t(lang, "primaryNav")}>
          {items.filter((it) => !it.href.includes("-desk")).map((it) =>
            it.href === aboutPath[lang] ? (
              <div className="nav__drop" key={it.href}>
                <a href={it.href} aria-current={it.current ? "page" : undefined} aria-haspopup="true">
                  {it.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
                <div className="nav__menu">
                  {aboutSub.map((sub) => <a key={sub.href} href={sub.href}>{sub.label}</a>)}
                </div>
              </div>
            ) : (
              <a key={it.href} href={it.href} aria-current={it.current ? "page" : undefined}>{it.label}</a>
            ),
          )}
        </nav>
        <div className="header__actions">
          <LangSwitch lang={lang} page={page} />
          <a className="btn btn--navy" href={hrefFor(lang, "#membership", onHome)}>{t(lang, "joinNav")}</a>
          <MobileMenu items={sheetItems} openLabel={t(lang, "openMenu")} closeLabel={t(lang, "close")}>
            <LangSwitch lang={lang} page={page} />
            <a className="btn btn--navy" href={hrefFor(lang, "#membership", onHome)} style={{ marginTop: 20, width: "100%" }}>{t(lang, "joinNav")}</a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
