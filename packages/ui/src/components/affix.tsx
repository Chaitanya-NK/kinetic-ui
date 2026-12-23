"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn, useMounted } from "@kineticui/core";

export type AffixProps = {
  children: React.ReactNode;
  /** Offsets from the viewport edges in px. Default { bottom: 24, right: 24 }. */
  position?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Only show after the page has scrolled this far (px). */
  showAfter?: number;
  /** Render into document.body. Default true. */
  withinPortal?: boolean;
  zIndex?: number;
  className?: string;
};

/** Pins content to a corner of the viewport (a help button, "back to top"), optionally after scrolling. */
export function Affix({ children, position = { bottom: 24, right: 24 }, showAfter = 0, withinPortal = true, zIndex = 40, className }: AffixProps) {
  const mounted = useMounted();
  const [shown, setShown] = React.useState(showAfter <= 0);
  React.useEffect(() => {
    if (showAfter <= 0) return;
    const on = () => setShown(window.scrollY > showAfter);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [showAfter]);
  const node = (
    <div
      className={cn("fixed transition-[opacity,transform] duration-300 ease-kn-out motion-reduce:transition-none", shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0", className)}
      style={{ ...position, zIndex }}
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
    >
      {children}
    </div>
  );
  if (!withinPortal) return node;
  return mounted ? createPortal(node, document.body) : null;
}
