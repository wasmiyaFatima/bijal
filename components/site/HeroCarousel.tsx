"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export type CarouselSlide = {
  id: string;
  theme: "light" | "dark";
  label: string;
  node: React.ReactNode;
};

type Labels = { region: string; prev: string; next: string; pause: string; play: string; goto: string; slide: string };

const DELAY = 7000;

/**
 * The hero as a moving carousel: slides stack in one grid cell and cross-fade (opacity and transform only).
 * Autoplays every 7 s; pauses on hover, focus or a hidden tab; never autoplays under reduced motion. Previous / next, dots with a progress fill, arrow keys and swipe.
 */
export function HeroCarousel({ slides, labels }: { slides: CarouselSlide[]; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", set);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const playing = !hovering && !focused && !hidden && !reduced;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), DELAY);
    return () => window.clearTimeout(id);
  }, [playing, index, count]);

  const theme = slides[index].theme;

  return (
    <section
      className="carousel"
      data-theme={theme}
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="carousel__stage" aria-live={playing ? "off" : "polite"}>
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`slide slide--${s.theme}${i === index ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}: ${s.label}`}
            aria-hidden={i === index ? undefined : true}
            inert={i !== index}
          >
            {s.node}
          </div>
        ))}
      </div>

      <div className="carousel__controls">
        <div className="wrap carousel__bar">
          <div className="carousel__nav">
            <button type="button" className="ctl" onClick={() => go(index - 1)} aria-label={labels.prev}>
              <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}><Icon name="arrow" size={18} /></span>
            </button>
            <button type="button" className="ctl" onClick={() => go(index + 1)} aria-label={labels.next}>
              <Icon name="arrow" size={18} />
            </button>
          </div>

          <div className="dots" role="group" aria-label={labels.goto}>
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`dot${i === index ? " is-active" : ""}`}
                onClick={() => go(i)}
                aria-label={`${labels.goto} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              >
                {i === index && <span key={index} className={`dot__fill${playing ? "" : " is-paused"}`} style={{ animationDuration: `${DELAY}ms` }} />}
              </button>
            ))}
          </div>

          <div aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
