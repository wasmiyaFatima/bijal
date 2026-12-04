"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/** One small motion island: the dom-animation features only (m.* components, strict), and reduced motion honoured. */
export function MotionScope({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
