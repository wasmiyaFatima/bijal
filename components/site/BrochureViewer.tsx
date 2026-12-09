"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
  The membership brochure, slide by slide, in a full-screen dialog.
  The slides are WebP renders of the PDF (public/brochure); the original PDF is the download.
  Keys: ← → to move, Home/End, Esc to close. Swipe on touch screens. #brochure in the URL opens it.
*/

const COUNT = 15;
const PDF = "/brochure/BIJAL-Membership-Brochure.pdf";
const src = (i: number, w: 320 | 960 | 1920) => `/brochure/slide-${String(i + 1).padStart(2, "0")}-${w}.webp`;

export type BrochureLabels = {
  open: string;
  title: string;
  download: string;
  close: string;
  prev: string;
  next: string;
  slide: string; // "Slide"
  of: string; // "of"
};

export function BrochureViewer({ labels, className = "btn btn--outline" }: { labels: BrochureLabels; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);

  const go = useCallback((n: number) => setI(() => Math.max(0, Math.min(COUNT - 1, n))), []);

  const show = useCallback(() => {
    setI(0);
    setOpen(true);
    dialog.current?.showModal();
  }, []);

  const hide = useCallback(() => {
    dialog.current?.close();
  }, []);

  // #brochure opens the viewer (a link anyone can share)
  useEffect(() => {
    if (window.location.hash !== "#brochure") return;
    const t = window.setTimeout(show, 0);
    return () => window.clearTimeout(t);
  }, [show]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      if (window.location.hash === "#brochure") history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(i + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(COUNT - 1); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, i, go]);

  const counter = `${labels.slide} ${i + 1} ${labels.of} ${COUNT}`;

  return (
    <>
      <button type="button" className={className} onClick={show} aria-haspopup="dialog">
        {labels.open}
        <span className="btn__badge" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" /></svg>
        </span>
      </button>

      <dialog
        ref={dialog}
        className="brochure"
        aria-labelledby="brochure-title"
        onClick={(e) => { if (e.target === dialog.current) hide(); }}
      >
        {open && (
          <div className="brochure__frame">
            <header className="brochure__bar">
              <div className="brochure__heading">
                <strong id="brochure-title">{labels.title}</strong>
                <span aria-live="polite">{counter}</span>
              </div>
              <div className="brochure__tools">
                <a className="btn btn--red brochure__download" href={PDF} download="BIJAL-Membership-Brochure.pdf">
                  {labels.download}
                  <span className="btn__badge" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                  </span>
                </a>
                <button type="button" className="brochure__close" onClick={hide} aria-label={labels.close}>
                  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </button>
              </div>
            </header>

            <div
              className="brochure__stage"
              onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const dx = e.changedTouches[0].clientX - touch.current;
                if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
                touch.current = null;
              }}
            >
              <button type="button" className="brochure__nav brochure__nav--prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label={labels.prev}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={i}
                className="brochure__slide"
                src={src(i, 1920)}
                srcSet={`${src(i, 960)} 960w, ${src(i, 1920)} 1920w`}
                sizes="(max-width: 1100px) 100vw, 1100px"
                width={1920}
                height={1080}
                alt={`${labels.title}, ${counter}`}
                decoding="async"
              />
              <button type="button" className="brochure__nav brochure__nav--next" onClick={() => go(i + 1)} disabled={i === COUNT - 1} aria-label={labels.next}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              {/* the neighbours load in the background, so the next click is instant */}
              <link rel="prefetch" as="image" href={src(Math.min(COUNT - 1, i + 1), 1920)} />
            </div>

            <nav className="brochure__thumbs" aria-label={labels.title}>
              {Array.from({ length: COUNT }, (_, k) => (
                <button key={k} type="button" className="brochure__thumb" aria-current={k === i ? "true" : undefined} aria-label={`${labels.slide} ${k + 1}`} onClick={() => go(k)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(k, 320)} width={160} height={90} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </nav>
          </div>
        )}
      </dialog>
    </>
  );
}
