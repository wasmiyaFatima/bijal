import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { t, type Key, type Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { homePath } from "@/lib/paths";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Icon, type IconName } from "./Icon";

/*
  The About page. Content: the BIJAL "Governance and Community" PowerPoint
  (01 Introduction, 02 Governance, 03 Comité d'Honneur, 04 Our Team), in English and French;
  the Japanese is our translation. The seal, the figures and the closing band come from the website content.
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

const areaIcons: IconName[] = ["compass", "calendar", "megaphone", "rocket"];
const structureIcons: IconName[] = ["columns", "building", "person", "book"];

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
              <p className="eyebrow">{A.chips[0]}</p>
              <h1 id="about-h1" className="h1 pagehero__title">{A.crumbAbout}</h1>
              <p className="lead">{A.introHeadline}</p>
              <ul className="chips" aria-label={A.crumbAbout}>
                {(["#story", "#governance", "#honour", "#team"] as const).map((href, i) => (
                  <li key={href}><a className="chip" href={href}>{A.chips[i]}</a></li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============ 01 INTRODUCTION ============ */}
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
                <p className="eyebrow">{A.chips[0]}</p>
                <h2 id="story-h" className="h2">{A.introHeadline}</h2>
                <p className="lead">{A.introBody}</p>
                <p className="label" style={{ marginTop: 10 }}>{A.missionLabel}</p>
                <ol className="points points--mission">
                  {A.mission.map((m, i) => (
                    <li key={m}><span>0{i + 1}</span>{m}</li>
                  ))}
                </ol>
                <blockquote className="vision">
                  <span className="label">{A.visionLabel}</span>
                  <p>{A.vision}</p>
                </blockquote>
              </Reveal>
            </div>

            <Reveal className="figures">
              <div className="figure"><strong><CountUp to={3} /></strong><span>{T("figureLang")}</span></div>
              <div className="figure"><strong><CountUp to={2} /></strong><span>{T("figureMarkets")}</span></div>
              <div className="figure"><strong><CountUp to={5} /></strong><span>{T("figureMembership")}</span></div>
              <p className="figures__note">{T("figureNote")}</p>
            </Reveal>
          </div>
        </section>

        {/* ============ 02 GOVERNANCE ============ */}
        <section className="section section--paper" id="governance" aria-labelledby="governance-h">
          <div className="wrap">
            <div className="gov">
              <Reveal className="gov__copy">
                <Title id="governance-h" eyebrow={A.govEyebrow} title={A.govTitle} />
                <p className="lead">{A.govLead}</p>
                <p className="label">{A.principlesLabel}</p>
                <ul className="principles">
                  {A.principles.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p className="small muted">{A.govNote}</p>
              </Reveal>

              <Reveal className="org" delay={0.1}>
                <p className="label org__label">{A.structureLabel}</p>
                {A.structure.slice(0, 3).map((s, i) => (
                  <div key={s.name} className="org__step">
                    {i > 0 && <span className="org__line" aria-hidden="true" />}
                    <div className={`org__node${i === 1 ? " org__node--navy" : ""}`}>
                      <span className="icon-badge icon-badge--soft"><Icon name={structureIcons[i]} size={22} /></span>
                      <div><strong>{s.name}</strong><p className="small">{s.line}</p></div>
                    </div>
                  </div>
                ))}
                <div className="org__advisory">
                  <span className="org__tag">{A.honourEyebrow}</span>
                  <div className="org__node org__node--dashed">
                    <span className="icon-badge icon-badge--soft"><Icon name={structureIcons[3]} size={22} /></span>
                    <div><strong>{A.structure[3].name}</strong><p className="small">{A.structure[3].line}</p></div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ 03 COMITÉ D'HONNEUR ============ */}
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
            <div className="honour2">
              <Reveal className="honour2__role">
                <p className="label">{A.roleLabel}</p>
                <ul className="checks">
                  {A.roles.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </Reveal>
              <Reveal className="honour2__comp" delay={0.1}>
                <p className="label">{A.compositionLabel}</p>
                <p className="lead">{A.composition1}</p>
                <p>{A.composition2}</p>
              </Reveal>
            </div>
            <p className="status honour2__status"><i aria-hidden="true" />{A.honourStatus}</p>
          </div>
        </section>

        {/* ============ 04 OUR TEAM ============ */}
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

            <div className="areas">
              {A.areas.map((a, i) => (
                <Reveal as="article" className="area" key={a.name} delay={i * 0.07}>
                  <span className="icon-badge"><Icon name={areaIcons[i]} /></span>
                  <h3 className="h3">{a.name}</h3>
                  <p className="small">{a.line}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="commitment">
              <span className="label">{A.commitmentLabel}</span>
              <p>{A.commitment}</p>
            </Reveal>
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
