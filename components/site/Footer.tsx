import { t, type Lang } from "@/lib/copy";
import { homePath } from "@/lib/paths";
import { hrefFor, LangSwitch } from "./Header";
import { Address } from "./Address";
import { Logo } from "./Logo";

/** The footer, shared by the home page and the About page. */
export function Footer({ lang, onHome = true, page = "home" }: { lang: Lang; onHome?: boolean; page?: "home" | "about" }) {
  const T = (k: Parameters<typeof t>[1]) => t(lang, k);
  const h = (a: string) => hrefFor(lang, a, onHome);
  return (
    <footer className="footer">
      <div className="wrap footer__main">
        <div className="footer__brand">
          <Logo href={onHome ? "#top" : homePath[lang]} />
          <p>{T("footerMission")}</p>
          <Address lang={lang} variant="footer" />
          <LangSwitch lang={lang} page={page} />
        </div>
        <div className="footer__col">
          <strong>{T("footerExplore")}</strong>
          <a href={h("#about")}>{T("navAbout")}</a>
          <a href={h("#membership")}>{T("navMembership")}</a>
          <a href={h("#events")}>{T("navEvents")}</a>
          <a href={h("#hub")}>{T("navHub")}</a>
        </div>
        <div className="footer__col">
          <strong>{T("footerMarkets")}</strong>
          <a href={h("#japan-desk")}>{T("navJapan")}</a>
          <a href={h("#luxembourg-desk")}>{T("navLux")}</a>
          <a href={h("#knowledge")}>{T("navKnowledge")}</a>
          <a href={h("#newsroom")}>{T("navNews")}</a>
        </div>
        <div className="footer__col">
          <strong>{T("footerConnect")}</strong>
          <a href={h("#partners")}>{T("navPartners")}</a>
          <a href={h("#contact")}>{T("navContact")}</a>
          <a href="/privacy/">{T("privacy")}</a>
          <a href="/terms/">{T("terms")}</a>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <span>© 2026 BIJAL · {T("footerRights")}</span>
        <a href={onHome ? "#top" : "#main"}>{T("backTop")} ↑</a>
      </div>
    </footer>
  );
}
