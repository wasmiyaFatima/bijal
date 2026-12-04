import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { t, type Key, type Lang } from "@/lib/copy";
import { carouselLabels, slideMeta, slideOrder, slideText } from "@/lib/slides";
import { HeroCarousel, type CarouselSlide } from "./HeroCarousel";
import { Header, LangSwitch } from "./Header";
import { BackgroundVideo } from "./BackgroundVideo";
import { Flag } from "./Flag";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";

/*
  BIJAL — one page, three languages (copy: the BIJAL website package, lib/copy.ts).
  Type: Inria Serif headings, Poppins text. Colour: ivory, midnight navy, heritage red, gold hairlines.
  Photographs: the client's own, from the Figma deck, each shown in a frame of its own proportion.
*/

type Pic = { src: string; width: number; height: number; alt: string; position?: string };

const img = {
  lux: { src: "/photos/lux-viaduct-1078.webp", width: 1078, height: 1002, alt: "A tram crossing a stone viaduct below the cathedral in Luxembourg City" },
  fuji: { src: "/photos/fuji-pagoda-736.webp", width: 736, height: 736, alt: "The Chureito Pagoda among cherry blossom with Mount Fuji behind" },
  forum: { src: "/photos/eu-building-1600.webp", width: 1600, height: 900, alt: "Flags in front of a glass institutional building at dawn" },
  summit: { src: "/photos/flags-sunset-1600.webp", width: 1600, height: 900, alt: "The flags of Luxembourg and Japan side by side at sunrise", position: "62% 50%" },
  gala: { src: "/photos/lux-adolphe-bridge-1000.webp", width: 1000, height: 728, alt: "The Adolphe Bridge in Luxembourg City above the Pétrusse valley" },
  startup: { src: "/photos/ai-hand-1000.webp", width: 1000, height: 563, alt: "A robotic hand and a human hand reaching toward each other over a city" },
  esg: { src: "/photos/wind-turbines-1000.webp", width: 1000, height: 563, alt: "Wind turbines on a wooded ridge at sunrise" },
} satisfies Record<string, Pic>;

function Arrow() {
  return (
    <span className="btn__badge" aria-hidden="true">
      <Icon name="arrow" size={16} />
    </span>
  );
}

/** Eyebrow, heading and the gold rule under it, as the deck sets every slide title. */
function Title({ eyebrow, title, id, as = "h2" }: { eyebrow: string; title: string; id: string; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <H id={id} className={as === "h1" ? "h1" : "h2"}>{title}</H>
      <span className="rule" aria-hidden="true" />
    </>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const T = (k: Key) => t(lang, k);

  const tiers: { cat: Key; title: Key; body: Key; icon: IconName }[] = [
    { cat: "categoryCorporate", title: "corporateTitle", body: "corporateBody", icon: "building" },
    { cat: "categorySME", title: "smeTitle", body: "smeBody", icon: "growth" },
    { cat: "categoryStartup", title: "startupTitle", body: "startupBody", icon: "rocket" },
    { cat: "categoryIndividual", title: "individualTitle", body: "individualBody", icon: "person" },
    { cat: "categoryInstitution", title: "institutionTitle", body: "institutionBody", icon: "columns" },
  ];

  const events: { key: string; cat: Key; title: Key; body: Key; photo: Pic }[] = [
    { key: "gala", cat: "eventCategoryCommunity", title: "eventGala", body: "eventGalaBody", photo: img.gala },
    { key: "summit", cat: "eventCategoryFinance", title: "eventSummit", body: "eventSummitBody", photo: img.summit },
    { key: "innovation", cat: "eventCategoryInnovation", title: "eventInnovation", body: "eventInnovationBody", photo: img.startup },
    { key: "esg", cat: "eventCategoryESG", title: "eventESG", body: "eventESGBody", photo: img.esg },
  ];

  const news: [Key, Key, Pic][] = [
    ["newsPillar1", "newsTopic1", { src: "/photos/fuji-lux-composite-1000.webp", width: 1000, height: 941, alt: "Mount Fuji and Tokyo Tower above a Luxembourg bridge and old town", position: "50% 45%" }],
    ["newsPillar2", "newsTopic2", { src: "/photos/globe-desk-754.webp", width: 754, height: 754, alt: "A globe, a fountain pen and city plans on a desk", position: "50% 55%" }],
    ["newsPillar3", "newsTopic3", { src: "/photos/lux-grund-1254.webp", width: 1254, height: 1254, alt: "The Grund quarter of Luxembourg City by the Alzette", position: "50% 60%" }],
  ];

  const heroSlide = (
    <div className="hero slide__hero slide__hero--navy">
      <div className="hero__sun" aria-hidden="true" />
      <div className="wrap hero__grid">
        <Reveal className="hero__copy">
          <Title as="h1" id="hero-h" eyebrow={T("heroEyebrow")} title={T("heroTitle")} />
          <p className="lead">{T("heroLead")}</p>
          <div className="btn-row">
            <a className="btn btn--red" href="#membership">{T("heroJoin")} <Arrow /></a>
            <a className="btn btn--outline" href="#events">{T("heroEvents")} <Arrow /></a>
          </div>
        </Reveal>
        <Reveal className="hero__art" delay={0.15}>
          <div role="img" aria-label={T("heroArtLabel")} style={{ position: "absolute", inset: 0 }}>
            <span className="ring ring--a" aria-hidden="true" />
            <span className="ring ring--b" aria-hidden="true" />
            <figure className="orb orb--a"><Image {...img.lux} alt="" sizes="(min-width: 900px) 34vw, 72vw" priority /></figure>
            <span className="disc" aria-hidden="true" />
            <figure className="orb orb--b"><Image {...img.fuji} alt="" sizes="(min-width: 900px) 24vw, 52vw" priority /></figure>
          </div>
        </Reveal>
      </div>
    </div>
  );

  const slides: CarouselSlide[] = [
    { id: "intro", theme: "dark", label: T("heroEyebrow"), node: heroSlide },
    ...slideOrder.map((id): CarouselSlide => {
      const meta = slideMeta[id];
      const tx = slideText[lang][id];
      return {
        id,
        theme: "dark",
        label: tx.eyebrow,
        node: (
          <div className="slide__photo">
            <Image className="slide__img" src={meta.photo.src} width={meta.photo.width} height={meta.photo.height} alt="" sizes="100vw" style={{ objectPosition: meta.photo.position }} />
            <div className="slide__shade" aria-hidden="true" />
            <div className="wrap slide__inner">
              <div className="slide__copy">
                <p className="eyebrow">{tx.eyebrow}</p>
                <h2 className="slide__title">{tx.title}</h2>
                <p className="lead">{tx.line}</p>
                <a className="btn btn--red" href={meta.href}>{tx.cta} <Arrow /></a>
              </div>
            </div>
          </div>
        ),
      };
    }),
  ];

  return (
    <>
      <Header lang={lang} />

      <main id="main">
        {/* ============ HERO: a moving carousel. Slide 1 is the original hero; slides 2-5 are placeholder text to confirm. ============ */}
        <div id="top">
          <HeroCarousel labels={carouselLabels[lang]} slides={slides} />
        </div>

        <div className="signal">
          <div className="signal__track">
            {[0, 1].map((copy) => (
              <ul className="signal__list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {(["signal1", "signal2", "signal3", "signal4", "signal1", "signal2", "signal3", "signal4"] as Key[]).map((k, i) => (
                  <li key={`${k}${i}`}>{T(k)}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ============ ABOUT ============ */}
        <section className="section" id="about" aria-labelledby="about-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="about-h" eyebrow={T("aboutEyebrow")} title={T("aboutTitle")} />
              </div>
              <div className="intro__aside">
                <p className="lead">{T("aboutLead")}</p>
                <a className="link" href="#markets">{T("aboutLink")}</a>
              </div>
            </Reveal>

            <div className="about__story">
              <Reveal className="seal">
                <div className="seal__inner">
                  <span className="seal__medallion"><Image className="seal__crest" src="/brand/crest-480.webp" width={443} height={480} alt="" /></span>
                  <p className="seal__kicker">{T("storyKicker")}</p>
                  <p className="seal__quote">{T("storyQuote")}</p>
                </div>
              </Reveal>
              <Reveal className="story" delay={0.1}>
                <p className="label">{T("storyEyebrow")}</p>
                <h3 className="h2">{T("storyTitle")}</h3>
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

            <Reveal className="governance">
              <div>
                <span className="label" style={{ color: "var(--gold-soft)" }}>{T("governanceLabel")}</span>
                <h3 className="h3">{T("governanceTitle")}</h3>
              </div>
              <p>{T("governanceBody")}</p>
              <a className="link" href="#contact">{T("governanceLink")}</a>
            </Reveal>
          </div>
        </section>

        {/* ============ MARKETS ============ */}
        <section className="section section--paper" id="markets" aria-labelledby="markets-h">
          <div className="wrap">
            <Reveal className="intro intro--center">
              <Title id="markets-h" eyebrow={T("marketsEyebrow")} title={T("marketsTitle")} />
              <p className="lead">{T("marketsLead")}</p>
            </Reveal>
            <div className="markets">
              {([
                ["jp", "日", "japanMarketLabel", "japanMarketTitle", "japanMarketBody", ["japanMarket1", "japanMarket2", "japanMarket3"], "#japan-desk", "japanMarketLink"],
                ["lu", "L", "luxMarketLabel", "luxMarketTitle", "luxMarketBody", ["luxMarket1", "luxMarket2", "luxMarket3"], "#luxembourg-desk", "luxMarketLink"],
              ] as [string, string, Key, Key, Key, Key[], string, Key][]).map(([id, , label, title, body, list, href, link], i) => (
                <Reveal as="article" className="market" key={id} delay={i * 0.1}>
                  <div className="market__top">
                    <Flag country={id as "jp" | "lu"} className="flag--lg" />
                    <span className="label">{T(label)}</span>
                  </div>
                  <h3 className="h3">{T(title)}</h3>
                  <p>{T(body)}</p>
                  <ul className="dash-list">{list.map((k) => <li key={k}>{T(k)}</li>)}</ul>
                  <a className="link" href={href} style={{ justifySelf: "start" }}>{T(link)}</a>
                </Reveal>
              ))}
            </div>
            <p className="note">{T("marketsNote")}</p>
          </div>
        </section>

        {/* ============ MEMBERSHIP: the five layers, no prices ============ */}
        <section className="section" id="membership" aria-labelledby="membership-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="membership-h" eyebrow={T("memberEyebrow")} title={T("memberTitle")} />
              </div>
              <div className="intro__aside">
                <p className="lead">{T("memberLead")}</p>
                <a className="link" href="#member-steps">{T("memberLink")}</a>
              </div>
            </Reveal>

            <div className="tiers">
              {tiers.map((tr, i) => (
                <Reveal as="article" className={`tier${i === 0 ? " tier--featured" : ""}`} key={tr.cat} delay={i * 0.06}>
                  <div className="tier__head">
                    <span className="icon-badge"><Icon name={tr.icon} /></span>
                    <span className="tier__num">0{i + 1}</span>
                  </div>
                  <div className="tier__text">
                    <span className="label">{T(tr.cat)}</span>
                    <h3 className="h3">{T(tr.title)}</h3>
                    <p className="small">{T(tr.body)}</p>
                  </div>
                  {i === 0 && <a className="btn btn--light" href="#contact">{T("heroJoin")} <Arrow /></a>}
                </Reveal>
              ))}
            </div>

            <div className="benefits">
              <Reveal className="intro">
                <p className="eyebrow">{T("benefitsLabel")}</p>
                <h3 className="h2">{T("benefitsTitle")}</h3>
              </Reveal>
              <Reveal className="benefit-list" delay={0.1}>
                {([["benefitNetwork", "benefitNetworkBody", "network"], ["benefitIntelligence", "benefitIntelligenceBody", "insight"], ["benefitVisibility", "benefitVisibilityBody", "megaphone"], ["benefitEvents", "benefitEventsBody", "calendar"]] as [Key, Key, IconName][]).map(([h, b, icon]) => (
                  <div className="benefit" key={h}>
                    <span className="icon-badge icon-badge--soft"><Icon name={icon} size={22} /></span>
                    <div>
                      <strong>{T(h)}</strong>
                      <p className="small muted">{T(b)}</p>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="pathway">
              <div className="pathway__head" id="member-steps">
                <div className="intro">
                  <p className="eyebrow">{T("applyLabel")}</p>
                  <h3 className="h2">{T("applyTitle")}</h3>
                </div>
                <a className="btn btn--red" href="#contact">{T("heroJoin")} <Arrow /></a>
              </div>
              <ol className="steps">
                {(["applyStep1", "applyStep2", "applyStep3"] as Key[]).map((k, i) => (
                  <li className="step" key={k}>
                    <span className="step__n">0{i + 1}</span>
                    <p>{T(k)}</p>
                    {i < 2 && <span className="step__next" aria-hidden="true"><Icon name="arrow" size={18} /></span>}
                  </li>
                ))}
              </ol>
              <p className="small muted">{T("paymentNote")}</p>
            </Reveal>
          </div>
        </section>

        {/* ============ EVENTS ============ */}
        <section className="section section--paper" id="events" aria-labelledby="events-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="events-h" eyebrow={T("eventsEyebrow")} title={T("eventsTitle")} />
              </div>
              <div className="intro__aside">
                <p className="lead">{T("eventsLead")}</p>
                <span className="status"><i aria-hidden="true" />{T("calendarStatus")}</span>
              </div>
            </Reveal>
            <Reveal as="article" className="event-feature">
              <div className="event-feature__media">
                <Image src={img.forum.src} width={img.forum.width} height={img.forum.height} alt={img.forum.alt} sizes="(min-width: 900px) 58vw, 100vw" />
              </div>
              <div className="event-feature__body">
                <span className="label">{T("eventCategoryBusiness")}</span>
                <h3 className="h2 event-feature__title">{T("eventForum")}</h3>
                <p>{T("eventForumBody")}</p>
                <span className="status"><i aria-hidden="true" />{T("calendarCaption")}</span>
                <a className="btn btn--navy" href="#newsletter">{T("eventDetails")} <Arrow /></a>
              </div>
            </Reveal>
            <div className="event-cards">
              {events.map((e, i) => (
                <Reveal as="article" className="event-card" key={e.key} delay={i * 0.06}>
                  <div className="event-card__media">
                    <Image src={e.photo.src} width={e.photo.width} height={e.photo.height} alt={e.photo.alt} sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw" style={e.photo.position ? { objectPosition: e.photo.position } : undefined} />
                  </div>
                  <div className="event-card__body">
                    <span className="label">{T(e.cat)}</span>
                    <h3 className="h3">{T(e.title)}</h3>
                    <p className="small muted">{T(e.body)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="event-foot">
              <p className="small muted">{T("eventPastNote")}</p>
              <a className="btn btn--outline" href="#newsletter">{T("eventSubscribe")} <Arrow /></a>
            </div>
          </div>
        </section>

        {/* ============ BUSINESS HUB (navy) ============ */}
        <section className="section section--navy section--video" id="hub" aria-labelledby="hub-h">
          <BackgroundVideo src="/video/tokyo-skytree-night-720.mp4" />
          <div className="video-shade" aria-hidden="true" />
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="hub-h" eyebrow={T("hubEyebrow")} title={T("hubTitle")} />
              </div>
              <div className="intro__aside"><p className="lead">{T("hubLead")}</p></div>
            </Reveal>
            <Reveal className="hub-grid">
              {([["directoryTitle", "directoryBody", "book"], ["opportunitiesTitle", "opportunitiesBody", "compass"], ["matchTitle", "matchBody", "link"], ["jobsTitle", "jobsBody", "briefcase"]] as [Key, Key, IconName][]).map(([h, b, icon]) => (
                <a className="hub-card" href="#contact" key={h}>
                  <span className="hub-card__top"><span className="icon-badge icon-badge--dark"><Icon name={icon} size={22} /></span><span className="hub-card__plus" aria-hidden="true"><Icon name="plus" size={16} /></span></span>
                  <span className="label">{T("hubTool")}</span>
                  <h3 className="h3">{T(h)}</h3>
                  <p className="small">{T(b)}</p>
                  <span className="pill">{T("comingSoon")}</span>
                </a>
              ))}
            </Reveal>
            <div className="hub-foot">
              <span>{T("hubFooter")}</span>
              <a className="link" href="#membership">{T("hubJoin")}</a>
            </div>
          </div>
        </section>

        {/* ============ MARKET DESKS ============ */}
        <section className="section" aria-label={T("footerMarkets")}>
          <div className="wrap">
            <div className="deskrows">
              {([
                ["japan-desk", "jp", "light", "japanDeskEyebrow", "japanDeskTitle", "japanDeskLead", ["japanStep1", "japanStep2", "japanStep3", "japanStep4"]],
                ["luxembourg-desk", "lu", "navy", "luxDeskEyebrow", "luxDeskTitle", "luxDeskLead", ["luxStep1", "luxStep2", "luxStep3", "luxStep4"]],
              ] as [string, "jp" | "lu", "light" | "navy", Key, Key, Key, Key[]][]).map(([id, flag, tone, eyebrow, title, lead, steps]) => (
                <Reveal as="article" className={`deskrow deskrow--${tone}`} key={id}>
                  <div className="deskrow__intro" id={id}>
                    <Flag country={flag} className="flag--lg" />
                    <p className="label">{T(eyebrow)}</p>
                    <h2 className="h2 deskrow__title">{T(title)}</h2>
                    <p className="lead">{T(lead)}</p>
                    <a className={`btn ${tone === "navy" ? "btn--light" : "btn--navy"}`} href="#contact">{T("requestGuide")} <Arrow /></a>
                  </div>
                  <ol className="deskrow__steps">
                    {steps.map((k, j) => (
                      <li key={k}>
                        <span className="deskrow__n">0{j + 1}</span>
                        <span>{T(k)}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              ))}
            </div>
            <p className="note">{T("deskDisclaimer")}</p>
          </div>
        </section>

        {/* ============ KNOWLEDGE ============ */}
        <section className="section section--paper" id="knowledge" aria-labelledby="knowledge-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="knowledge-h" eyebrow={T("knowledgeEyebrow")} title={T("knowledgeTitle")} />
              </div>
              <div className="intro__aside">
                <p className="lead">{T("knowledgeLead")}</p>
                <span className="status"><i aria-hidden="true" />{T("libraryStatus")}</span>
              </div>
            </Reveal>
            <div className="knowledge">
              <Reveal as="article" className="feature">
                <div className="feature__body">
                  <span className="label">{T("knowledgeFeatureLabel")}</span>
                  <h3 className="h3">{T("knowledgeFeatureTitle")}</h3>
                  <p>{T("knowledgeFeatureBody")}</p>
                  <a className="link" href="#newsletter">{T("knowledgeUpdate")}</a>
                </div>
              </Reveal>
              <Reveal className="resources" delay={0.1}>
                {([["article", "knowledgeArticles", "knowledgeArticlesBody"], ["report", "knowledgeReports", "knowledgeReportsBody"], ["guide", "knowledgeGuides", "knowledgeGuidesBody"], ["play", "knowledgeMedia", "knowledgeMediaBody"]] as [IconName, Key, Key][]).map(([icon, h, b]) => (
                  <a className="resource" href="#newsletter" key={h}>
                    <span className="icon-badge icon-badge--soft"><Icon name={icon} size={22} /></span>
                    <span><strong>{T(h)}</strong><small>{T(b)}</small></span>
                    <span className="resource__plus" aria-hidden="true"><Icon name="arrow" size={18} /></span>
                  </a>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ PARTNERS ============ */}
        <section className="section" id="partners" aria-labelledby="partners-h">
          <div className="wrap partners">
            <Reveal className="partners__copy">
              <Title id="partners-h" eyebrow={T("partnersEyebrow")} title={T("partnersTitle")} />
              <p className="lead">{T("partnersLead")}</p>
              <a className="btn btn--navy" href="#contact">{T("sponsorCTA")} <Arrow /></a>
              <p className="small muted">{T("partnerNote")}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="label" style={{ marginBottom: 14 }}>{T("sponsorAreasLabel")}</p>
              {([["sponsorForum", "sponsorForumBody"], ["sponsorInsight", "sponsorInsightBody"], ["sponsorMission", "sponsorMissionBody"]] as Key[][]).map(([h, b], i) => (
                <div className="sponsor" key={h}>
                  <span>0{i + 1}</span>
                  <h3>{T(h)}</h3>
                  <p className="muted">{T(b)}</p>
                </div>
              ))}
              <div className="ecosystem">
                <span className="label">{T("ecosystemLabel")}</span>
                <p>{T("ecosystemBody")}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ NEWSROOM ============ */}
        <section className="section section--paper" id="newsroom" aria-labelledby="newsroom-h">
          <div className="wrap">
            <Reveal className="intro intro--split">
              <div className="intro">
                <Title id="newsroom-h" eyebrow={T("newsroomEyebrow")} title={T("newsroomTitle")} />
              </div>
              <div className="intro__aside">
                <p className="lead">{T("newsroomLead")}</p>
                <a className="link" href="#newsletter">{T("newsroomSubscribe")}</a>
              </div>
            </Reveal>
            <div className="news">
              {news.map(([k, h, ph], i) => (
                <Reveal as="article" className="news-card" key={k} delay={i * 0.08}>
                  <div className="news-card__media">
                    <Image src={ph.src} width={ph.width} height={ph.height} alt={ph.alt} sizes="(min-width: 900px) 33vw, 100vw" style={ph.position ? { objectPosition: ph.position } : undefined} />
                  </div>
                  <span className="label">{T(k)}</span>
                  <h3 className="h3">{T(h)}</h3>
                  <p className="small muted">{T("newsTopicNote")}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="downloads">
              <div>
                <span className="label">{T("downloadLabel")}</span>
                <h3>{T("downloadTitle")}</h3>
              </div>
              <span className="status"><i aria-hidden="true" />{T("downloadStatus")}</span>
            </Reveal>
          </div>
        </section>

        {/* ============ NEWSLETTER (navy) ============ */}
        <section className="section section--red" id="newsletter" aria-labelledby="newsletter-h">
          <div className="wrap newsletter">
            <Reveal className="intro">
              <Title id="newsletter-h" eyebrow={T("newsletterEyebrow")} title={T("newsletterTitle")} />
              <p className="lead">{T("newsletterLead")}</p>
            </Reveal>
            <Reveal delay={0.1}>
              {/* no mailing service connected yet: the address goes to a placeholder inbox on .example */}
              <form className="newsletter__form" action="mailto:news@bijal.example" method="post" encType="text/plain">
                <label htmlFor="n-email">{T("emailLabel")}</label>
                <div className="newsletter__row">
                  <input id="n-email" name="email" type="email" autoComplete="email" required placeholder={T("emailPlaceholder")} />
                  <button className="btn btn--light" type="submit">{T("subscribe")} <Arrow /></button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section className="section" id="contact" aria-labelledby="contact-h">
          <div className="wrap contact">
            <Reveal className="contact__copy">
              <Title id="contact-h" eyebrow={T("contactEyebrow")} title={T("contactTitle")} />
              <p className="lead">{T("contactLead")}</p>
              <div className="secretariat">
                <Image src="/brand/crest-160.png" width={148} height={160} alt="" />
                <div><strong>{T("secretariat")}</strong><small>{T("secretariatBody")}</small></div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              {/* no form service connected yet: the enquiry goes to a placeholder inbox on .example */}
              <form className="form" action="mailto:hello@bijal.example" method="post" encType="text/plain">
                <p className="label full">{T("contactFormLabel")}</p>
                <div className="field">
                  <label htmlFor="f-name">{T("nameLabel")}</label>
                  <input id="f-name" name="name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="f-org">{T("organizationLabel")}</label>
                  <input id="f-org" name="organization" autoComplete="organization" />
                </div>
                <div className="field full">
                  <label htmlFor="f-email">{T("emailLabel")}</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" required placeholder={T("emailPlaceholder")} />
                </div>
                <div className="field full">
                  <label htmlFor="f-interest">{T("interestLabel")}</label>
                  <select id="f-interest" name="interest" required defaultValue="">
                    <option value="" disabled>{T("selectPrompt")}</option>
                    <option value="membership">{T("interestMembership")}</option>
                    <option value="sponsorship">{T("interestSponsor")}</option>
                    <option value="market-entry">{T("interestMarket")}</option>
                    <option value="events">{T("interestEvent")}</option>
                    <option value="other">{T("interestOther")}</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="f-message">{T("messageLabel")}</label>
                  <textarea id="f-message" name="message" rows={5} required />
                </div>
                <button className="btn btn--navy" type="submit">{T("sendEnquiry")} <Arrow /></button>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="wrap footer__main">
          <div className="footer__brand">
            <Logo />
            <p>{T("footerMission")}</p>
            <LangSwitch lang={lang} />
          </div>
          <div className="footer__col">
            <strong>{T("footerExplore")}</strong>
            <a href="#about">{T("navAbout")}</a>
            <a href="#membership">{T("navMembership")}</a>
            <a href="#events">{T("navEvents")}</a>
            <a href="#hub">{T("navHub")}</a>
          </div>
          <div className="footer__col">
            <strong>{T("footerMarkets")}</strong>
            <a href="#japan-desk">{T("navJapan")}</a>
            <a href="#luxembourg-desk">{T("navLux")}</a>
            <a href="#knowledge">{T("navKnowledge")}</a>
            <a href="#newsroom">{T("navNews")}</a>
          </div>
          <div className="footer__col">
            <strong>{T("footerConnect")}</strong>
            <a href="#partners">{T("navPartners")}</a>
            <a href="#contact">{T("navContact")}</a>
            <a href="/privacy/">{T("privacy")}</a>
            <a href="/terms/">{T("terms")}</a>
          </div>
        </div>
        <div className="wrap footer__bottom">
          <span>© 2026 BIJAL · {T("footerRights")}</span>
          <a href="#top">{T("backTop")} ↑</a>
        </div>
      </footer>
    </>
  );
}
