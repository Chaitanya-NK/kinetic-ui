"use client";

import * as React from "react";
import { cn, isRtl, scrollStart } from "@kineticui/core";
import { ChevronLeftIcon, ChevronRightIcon } from "@kineticui/icons";

export type ScrollerProps = {
  children: React.ReactNode;
  /** Pixels per arrow click. Default: 80% of the visible width. */
  step?: number;
  /** Gap between children in px. Default 12. */
  gap?: number;
  /** Fade the edges that have more content. Default true. */
  fade?: boolean;
  /** Snap children into place. */
  snap?: boolean;
  className?: string;
  "aria-label"?: string;
};

/** A horizontal row that scrolls, with arrow buttons that appear only when there's more to see. */
export function Scroller({ children, step, gap = 12, fade = true, snap, className, "aria-label": label = "Scrollable list" }: ScrollerProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState({ start: false, end: false });
  const update = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = scrollStart(el);
    setEdges({ start: pos > 2, end: pos + el.clientWidth < el.scrollWidth - 2 });
  }, []);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [update]);
  const go = (dir: 1 | -1) => {
    const el = ref.current!;
    // dir is logical (+1 towards the end); RTL scrolls towards negative scrollLeft.
    el.scrollBy({ left: dir * (isRtl(el) ? -1 : 1) * (step ?? el.clientWidth * 0.8), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const btn = "absolute top-1/2 z-[1] grid size-8 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-surface-raised text-foreground shadow-overlay outline-none transition-[opacity,transform] hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring";
  const mask = fade ? `linear-gradient(to right, ${edges.start ? "transparent" : "#000"}, #000 48px, #000 calc(100% - 48px), ${edges.end ? "transparent" : "#000"})` : undefined;
  return (
    <div className={cn("relative", className)}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        className={cn("flex overflow-x-auto scroll-smooth outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden", snap && "snap-x snap-mandatory [&>*]:snap-start")}
        style={{ gap, maskImage: mask, WebkitMaskImage: mask }}
      >
        {children}
      </div>
      <button type="button" aria-label="Scroll left" tabIndex={edges.start ? 0 : -1} onClick={() => go(-1)} className={cn(btn, "inset-s-1", edges.start ? "opacity-100" : "pointer-events-none opacity-0")}>
        <ChevronLeftIcon size={16} aria-hidden />
      </button>
      <button type="button" aria-label="Scroll right" tabIndex={edges.end ? 0 : -1} onClick={() => go(1)} className={cn(btn, "inset-e-1", edges.end ? "opacity-100" : "pointer-events-none opacity-0")}>
        <ChevronRightIcon size={16} aria-hidden />
      </button>
    </div>
  );
}
