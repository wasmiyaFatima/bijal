import Link from "next/link";
import { Logo } from "./Logo";

/** A short legal page in the site's own system: the header, one section, back to the home page. */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="header">
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="wrap header__bar">
          <Logo href="/" />
          <div className="header__actions">
            <Link className="btn btn--outline" href="/">Back to the home page</Link>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="section" aria-labelledby="legal-h">
          <div className="wrap legal">
            <p className="eyebrow">BIJAL</p>
            <h1 id="legal-h" className="h2">{title}</h1>
            <span className="rule" aria-hidden="true" />
            {children}
          </div>
        </section>
      </main>
    </>
  );
}
