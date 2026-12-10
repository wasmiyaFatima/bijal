import { Reveal } from "@/components/motion/Reveal";
import type { FaqBlock } from "@/lib/faq";
import { JsonLd, SITE } from "@/lib/seo";

/*
  Frequently asked questions. Native <details>/<summary>, so the answers are in the
  server-rendered HTML (readable by search engines and AI crawlers without JavaScript)
  and work with the keyboard and screen readers without any script. The first one is open.
  The same questions are marked up as FAQPage structured data.
*/
export function FaqSection({ block, id, path, tone = "plain" }: { block: FaqBlock; id: string; path: string; tone?: "plain" | "paper" }) {
  const url = `${SITE}${path}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: block.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className={`section faq${tone === "paper" ? " section--paper" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <JsonLd data={schema} />
      <div className="wrap faq__wrap">
        <Reveal className="intro faq__intro">
          <p className="eyebrow">{block.eyebrow}</p>
          <h2 id={`${id}-h`} className="h2">{block.title}</h2>
          <span className="rule" aria-hidden="true" />
        </Reveal>
        <Reveal className="faq__list" delay={0.08}>
          {block.items.map((f, i) => (
            <details className="faq__item" key={f.q} open={i === 0}>
              <summary>
                <h3 className="faq__q">{f.q}</h3>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
