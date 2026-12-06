import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { t, type Key, type Lang } from "@/lib/copy";
import { aboutText } from "@/lib/about";
import { addressLabels, directionsUrl, org } from "@/lib/contact";
import { homePath } from "@/lib/paths";
import { BackgroundVideo } from "./BackgroundVideo";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Icon, type IconName } from "./Icon";

/*
  The About page. Content: the BIJAL "Governance and Community" PowerPoint
  (01 Introduction, 02 Governance, 03 Comité d'Honneur, 04 Our Team), in English and French;
  the Japanese is our translation. The figures and the contact panel come from the website content.
*/

function Arrow() {
  return (
    <span className="btn__badge" aria-hidden="true">
      <Icon name="arrow" size={16} />
    </span>
  );
}

const areaIcons: IconName[] = ["compass", "calendar", "megaphone", "rocket"];
const structureIcons: IconName[] = ["columns", "building", "person", "book"];

export function AboutPage({ lang }: { lang: Lang }) {
  const T = (k: Key) => t(lang, k);
  const A = aboutText[lang];
  const home = homePath[lang];
  const L = addressLabels[lang];

  return (
    <>
      <Header lang={lang} onHome={false} page="about" />

      <main id="main">
        {/* ============ PAGE HERO (video) ============ */}
        <section className="pagehero section--video" aria-labelledby="about-h1">
          <BackgroundVideo src="/video/tokyo-aerial-dusk-720.mp4" />
          <div className="video-shade" aria-hidden="true" />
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
            </Reveal>
          </div>
        </section>

        {/* ============ 01 INTRODUCTION ============ */}
        <section className="section ab" id="story" aria-labelledby="story-h">
          <div className="wrap">
            <Reveal className="ab-head">
              <span className="ab-num" aria-hidden="true">01</span>
              <div>
                <p className="eyebrow">{A.chips[0]}</p>
                <h2 id="story-h" className="h2">{A.introHeadline}</h2>
              </div>
            </Reveal>
            <div className="ab-intro">
              <Reveal className="ab-intro__main">
                <p className="lead">{A.introBody}</p>
                <blockquote className="ab-quote">
                  <span className="label">{A.visionLabel}</span>
                  <p>{A.vision}</p>
                </blockquote>
              </Reveal>
              <Reveal className="ab-mission" delay={0.1}>
                <p className="label">{A.missionLabel}</p>
                <ol>
                  {A.mission.map((m, i) => (
                    <li key={m}><span>0{i + 1}</span><p>{m}</p></li>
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
          </div>
        </section>

        {/* ============ 02 GOVERNANCE ============ */}
        <section className="section section--paper ab" id="governance" aria-labelledby="governance-h">
          <div className="wrap">
            <Reveal className="ab-head">
              <span className="ab-num" aria-hidden="true">02</span>
              <div>
                <p className="eyebrow">{A.govEyebrow}</p>
                <h2 id="governance-h" className="h2">{A.govTitle}</h2>
              </div>
            </Reveal>
            <Reveal><p className="lead ab-lead">{A.govLead}</p></Reveal>

            <p className="label ab-label">{A.principlesLabel}</p>
            <ul className="ab-principles">
              {A.principles.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.05}><span aria-hidden="true">{i + 1}</span>{p}</Reveal>
              ))}
            </ul>

            <p className="label ab-label">{A.structureLabel}</p>
            <ol className="ab-flow">
              {A.structure.slice(0, 3).map((s, i) => (
                <Reveal as="li" key={s.name} className={`ab-flow__step${i === 1 ? " is-key" : ""}`} delay={i * 0.08}>
                  <span className="icon-badge icon-badge--soft"><Icon name={structureIcons[i]} size={22} /></span>
                  <strong>{s.name}</strong>
                  <p className="small">{s.line}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="ab-advisory">
              <span className="org__tag">{A.honourEyebrow}</span>
              <span className="icon-badge icon-badge--soft"><Icon name={structureIcons[3]} size={22} /></span>
              <div><strong>{A.structure[3].name}</strong><p className="small">{A.structure[3].line}</p></div>
            </Reveal>
            <p className="small muted ab-note">{A.govNote}</p>
          </div>
        </section>

        {/* ============ 03 COMITÉ D'HONNEUR ============ */}
        <section className="section ab" id="honour" aria-labelledby="honour-h">
          <div className="wrap">
            <Reveal className="ab-head">
              <span className="ab-num" aria-hidden="true">03</span>
              <div>
                <p className="eyebrow">{A.honourEyebrow}</p>
                <h2 id="honour-h" className="h2">{A.honourTitle}</h2>
              </div>
            </Reveal>
            <div className="ab-honour">
              <Reveal className="ab-photo">
                <Image src="/photos/lux-adolphe-bridge-1000.webp" fill sizes="(max-width: 860px) 100vw, 40vw" alt="" />
                <span className="ab-photo__tag">{A.honourEyebrow}</span>
              </Reveal>
              <div className="ab-honour__body">
                <Reveal className="ab-honour__side">
                  <p className="lead">{A.honourLead}</p>
                  <p className="label">{A.compositionLabel}</p>
                  <p className="ab-honour__comp">{A.composition1}</p>
                  <p>{A.composition2}</p>
                </Reveal>
                <Reveal className="ab-roles" delay={0.1}>
                  <p className="label">{A.roleLabel}</p>
                  <ul>
                    {A.roles.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </Reveal>
                <p className="status"><i aria-hidden="true" />{A.honourStatus}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 04 OUR TEAM ============ */}
        <section className="section ab ab--dark" id="team" aria-labelledby="team-h">
          <div className="wrap">
            <Reveal className="ab-head">
              <span className="ab-num" aria-hidden="true">04</span>
              <div>
                <p className="eyebrow">{A.teamEyebrow}</p>
                <h2 id="team-h" className="h2">{A.teamTitle}</h2>
              </div>
            </Reveal>
            <Reveal><p className="lead ab-lead">{A.teamLead}</p></Reveal>
            <div className="ab-areas">
              {A.areas.map((a, i) => (
                <Reveal as="article" className="ab-area" key={a.name} delay={i * 0.07}>
                  <Icon name={areaIcons[i]} size={28} />
                  <h3 className="h3">{a.name}</h3>
                  <p className="small">{a.line}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="ab-commit">
              <span className="label">{A.commitmentLabel}</span>
              <p>{A.commitment}</p>
            </Reveal>
          </div>
        </section>

        {/* ============ CONTACT PANEL ============ */}
        <section className="section ab-contact" aria-labelledby="aboutcta-h">
          <Image className="ab-contact__bg" src="/photos/flags-sunset-1600.webp" fill sizes="100vw" alt="" />
          <div className="ab-contact__veil" aria-hidden="true" />
          <div className="wrap">
            <Reveal className="ab-contact__panel">
              <Image className="ab-contact__mark" src="/brand/crest-480.webp" width={443} height={480} alt="" />
              <div className="ab-contact__copy">
                <p className="eyebrow">{T("navContact")}</p>
                <h2 id="aboutcta-h" className="h2">{A.ctaTitle}</h2>
                <p className="lead">{A.ctaBody}</p>
                <div className="ab-contact__actions">
                  <a className="btn btn--red" href={`${home}#contact`}>{T("governanceLink")} <Arrow /></a>
                  <a className="btn btn--outline" href={`tel:${org.phone.replace(/[^+\d]/g, "")}`}>{org.phone}</a>
                </div>
              </div>
              <ul className="ab-contact__list">
                <li>
                  <span className="address__icon" aria-hidden="true"><Icon name="phone" size={22} /></span>
                  <div>
                    <span className="label">{L.phone}</span>
                    <a className="ab-contact__tel" href={`tel:${org.phone.replace(/[^+\d]/g, "")}`}>{org.phone}</a>
                  </div>
                </li>
                <li>
                  <span className="address__icon" aria-hidden="true"><Icon name="pin" size={22} /></span>
                  <address>
                    <span className="label">{L.address}</span>
                    <strong>{org.legalName}</strong>
                    <span>{org.legalForm}</span>
                    <span>{org.street}, {org.postalCode} {org.city}</span>
                    <span>{org.country}</span>
                    <a className="link" href={directionsUrl} target="_blank" rel="noopener noreferrer">{L.directions}</a>
                  </address>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer lang={lang} onHome={false} page="about" />
    </>
  );
}
