"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MotionScope } from "./MotionScope";

type Item = { href: string; label: string; sub?: boolean };

/**
  The menu under 1180px: a full-height sheet that slides down; closes on a link, Escape or the button.
  The sheet is portalled to <body>: the header's backdrop-filter makes it the containing block for
  position: fixed children, and Safari then squeezes the sheet into the header's 76px.
*/
function Menu({ items, openLabel, closeLabel, children }: { items: Item[]; openLabel: string; closeLabel: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    // lock <body> only: hiding overflow on <html> too makes Safari drop the sticky header (and its close button)
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="sheet" aria-label={open ? closeLabel : openLabel} onClick={() => setOpen((v) => !v)}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          {open ? (
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          ) : (
            <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          )}
        </svg>
      </button>
      {mounted && createPortal(
      <AnimatePresence>
        {open && (
          <m.div
            id="sheet"
            className="sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menu">
              {items.map((it) => (
                <a key={it.href} href={it.href} className={it.sub ? "sheet__sub" : undefined} onClick={() => setOpen(false)}>
                  {it.label}
                </a>
              ))}
            </nav>
            <div onClick={() => setOpen(false)}>{children}</div>
          </m.div>
        )}
      </AnimatePresence>,
      document.body)}
    </>
  );
}

export function MobileMenu(props: { items: Item[]; openLabel: string; closeLabel: string; children: React.ReactNode }) {
  return (
    <MotionScope>
      <Menu {...props} />
    </MotionScope>
  );
}
