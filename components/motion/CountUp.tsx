"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * A figure that counts up from 0 to its value the first time it scrolls into view (0, 1, 2, 3 ...).
 * The final value is in the HTML, so it reads correctly without script and under reduced motion.
 * The digits are written straight to the element, so the count never re-renders React.
 */
export function CountUp({ to, duration = 1.8 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = "0";
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
      onComplete: () => {
        el.textContent = String(to);
      },
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="count">{to}</span>
      <span className="sr-only">{to}</span>
    </>
  );
}
