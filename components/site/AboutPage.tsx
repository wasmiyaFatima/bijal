import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { t, type Key, type Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { homePath } from "@/lib/paths";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Icon } from "./Icon";

/*
  The About page: the long version of the home page's About section.
  Our story, governance, Comité d'Honneur, team. Governance, honour and team are placeholders until confirmed.
*/

function Arrow() {
  return (
    <span className="btn__badge" aria-hidden="true">
      <Icon name="arrow" size={16} />
    </span>
  );
}

function Title({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h2">{title}</h2>
      <span className="rule" aria-hidden="true" />
    </>
  );
}

function Avatar({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className={`avatar avatar--${size}`} aria-hidden="true">
      <Icon name="person" size={size === "lg" ? 40 : 30} />
    </span>
  );
}

export function AboutPage({ lang }: { lang: Lang }) {
  const T = (k: Key) => t(lang, k);
  const A = aboutText[lang];
  const home = homePath[lang];

  return (
    <>
      <Header lang={lang} onHome={false} page="about" />

      <main id="main">
        {/* ============ PAGE HERO ============ */}
        <section className="pagehero" aria-labelledby="about-h1">
          <div className="wrap">
            <Reveal className="pagehero__inner">
              <nav className="crumbs" aria-label={A.crumbAbout}>
                <a href={home}>{A.crumbHome}</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{A.crumbAbout}</span>
              </nav>
              <p className="eyebrow">{A.crumbAbout}</p>
              <h1 id="about-h1" className="h1 pagehero__title">{T("aboutTitle")}</h1>
              <p className="lead">{T("aboutLead")}</p>
              <ul className="chips" aria-label={A.crumbAbout}>
                {(["#story", "#governance", "#honour", "#team"] as const).map((href, i) => (
                  <li key={href}><a className="chip" href={href}>{A.chips[i]}</a></li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============ OUR STORY ============ */}
        <section className="section" id="story" aria-labelledby="story-h">
          <div className="wrap">
            <div className="about__story about__story--first">
              <Reveal className="seal">
                <div className="seal__inner">
                  <span className="seal__medallion"><Image className="seal__crest" src="/brand/crest-480.webp" width={443} height={480} alt="" /></span>
                  <p className="seal__kicker">{T("storyKicker")}</p>
                  <p className="seal__quote">{T("storyQuote")}</p>
                </div>
              </Reveal>
              <Reveal className="story" delay={0.1}>
                <p className="eyebrow">{T("storyEyebrow")}</p>
                <h2 id="story-h" className="h2">{T("storyTitle")}</h2>
                <p>{T("storyBody")}</p>
                <ol className="points">
                  {(["storyPoint1", "storyPoint2", "storyPoint3"] as Key[]).map((k, i) => (
                    <li key={k}><span>0{i + 1}</span>{T(k)}</li>
                  ))}
                </ol>
              </Reveal>
            </div>

            <Reveal className="figures">
              <div className="figure"><strong><CountUp to={3} /></strong><span>{T("figureLang")}</span></div>
              <div className="figure"><strong><CountUp to={2} /></strong><span>{T("figureMarkets")}</span></div>
              <div className="figure"><strong><CountUp to={5} /></strong><span>{T("figureMembership")}</span></div>
              <p className="figures__note">{T("figureNote")}</p>
            </Reveal>

            <div className="purpose">
              {([["visionLabel", "visionTitle", "visionBody"], ["missionLabel", "missionTitle", "missionBody"], ["valuesLabel", "valuesTitle", "valuesBody"]] as Key[][]).map(([l, h, b], i) => (
                <Reveal as="article" key={l} delay={i * 0.08}>
                  <span className="index">0{i + 1} / {T(l)}</span>
                  <h3 className="h3">{T(h)}</h3>
                  <p>{T(b)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ GOVERNANCE ============ */}
        <section className="section section--paper" id="governance" aria-labelledby="governance-h">
          <div className="wrap">
            <div className="gov">
              <Reveal className="gov__copy">
                <Title id="governance-h" eyebrow={T("governanceLabel")} title={T("governanceTitle")} />
                <p className="lead">{T("governanceBody")}</p>
              </Reveal>

              <Reveal className="org" delay={0.1}>
                <p className="label org__label">{A.structureLabel}</p>
                <div className="org__node org__node--top">
                  <span className="icon-badge icon-badge--soft"><Icon name="columns" size={22} /></span>
                  <div><strong>{A.assembly.name}</strong><p className="small muted">{A.assembly.line}</p></div>
                </div>
                <span className="org__line" aria-hidden="true" />
                <div className="org__board">
                  <div className="org__boardhead">
                    <strong>{A.board.name}</strong>
                    <p className="small">{A.board.line}</p>
                  </div>
                  <ul className="org__roles">
                    {A.boardRoles.map((role) => (
                      <li key={role}>
                        <Avatar />
                        <span><strong>{role}</strong><small>{A.tbc}</small></span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="org__line" aria-hidden="true" />
                <div className="org__pair">
                  <div className="org__node">
                    <span className="icon-badge icon-badge--soft"><Icon name="person" size={22} /></span>
                    <div><strong>{A.ceo.name}</strong><p className="small muted">{A.ceo.line}</p></div>
                  </div>
                  <div className="org__node">
                    <span className="icon-badge icon-badge--soft"><Icon name="network" size={22} /></span>
                    <div><strong>{A.committees.name}</strong><p className="small muted">{A.committees.line}</p></div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ COMITÉ D'HONNEUR ============ */}
        <section className="section" id="honour" aria-labelledby="honour-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="honour-h" eyebrow={A.honourEyebrow} title={A.honourTitle} />
              </div>
              <div className="intro__aside">
                <p className="lead">{A.honourLead}</p>
              </div>
            </Reveal>
            <ul className="honour">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Reveal as="li" key={i} delay={(i % 3) * 0.07}>
                  <span className="honour__ring"><Avatar size="lg" /></span>
                  <strong>{A.honourTbc}</strong>
                  <span className="label">{A.honourRole}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ TEAM ============ */}
        <section className="section section--paper" id="team" aria-labelledby="team-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="team-h" eyebrow={A.teamEyebrow} title={A.teamTitle} />
              </div>
              <div className="intro__aside">
                <p className="lead">{A.teamLead}</p>
              </div>
            </Reveal>

            <div className="team">
              <Reveal as="article" className="member member--lead">
                <Avatar size="lg" />
                <div>
                  <span className="label">{A.teamCeoRole}</span>
                  <h3 className="h3">{A.tbc}</h3>
                  <p className="small">{A.ceo.line}</p>
                </div>
              </Reveal>
              {A.depts.map((d, i) => (
                <Reveal as="article" className="member" key={d.name} delay={(i % 3) * 0.06}>
                  <Avatar />
                  <div>
                    <span className="label">{A.headOf.replace("{n}", d.name)}</span>
                    <h3 className="h3">{A.tbc}</h3>
                    <p className="small muted">{d.line}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CLOSING BAND ============ */}
        <section className="section section--red aboutcta" aria-labelledby="aboutcta-h">
          <div className="wrap aboutcta__inner">
            <Reveal className="intro">
              <h2 id="aboutcta-h" className="h2">{A.ctaTitle}</h2>
              <span className="rule" aria-hidden="true" />
              <p className="lead">{A.ctaBody}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <a className="btn btn--light" href={`${home}#contact`}>{T("governanceLink")} <Arrow /></a>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer lang={lang} onHome={false} page="about" />
    </>
  );
}
