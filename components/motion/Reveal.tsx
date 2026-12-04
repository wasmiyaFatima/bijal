"use client";

import { m } from "motion/react";
import { MotionScope } from "./MotionScope";

/** A quiet entrance: opacity and a 24px rise, once, when a fifth of the block is in view. Transform and opacity only. */
export function Reveal({ children, className, delay = 0, as = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "section" | "article" | "li" }) {
  const Tag = m[as];
  return (
    <MotionScope>
      <Tag
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 90, damping: 22, mass: 0.9, delay }}
      >
        {children}
      </Tag>
    </MotionScope>
  );
}
