"use client";

import * as React from "react";
import { cn } from "@kineticui/core";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export type OverflowListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  /** The "+N" control. Default: a chip that opens a popover listing the hidden items. */
  renderOverflow?: (hidden: T[]) => React.ReactNode;
  /** Gap between items in px. Default 6. */
  gap?: number;
  /** Always show at least this many. Default 1. */
  minVisible?: number;
  className?: string;
};

/** Shows as many items as fit on one line, then "+N" for the rest. Re-measures on resize. */
export function OverflowList<T>({ items, renderItem, renderOverflow, gap = 6, minVisible = 1, className }: OverflowListProps<T>) {
  const wrap = React.useRef<HTMLDivElement>(null);
  const measure = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(items.length);

  React.useLayoutEffect(() => {
    const el = wrap.current;
    const m = measure.current;
    if (!el || !m) return;
    const calc = () => {
      const avail = el.clientWidth;
      const kids = Array.from(m.children) as HTMLElement[];
      const more = kids[kids.length - 1]!.offsetWidth; // the measuring "+99" chip
      let used = 0;
      let n = 0;
      for (let i = 0; i < items.length; i++) {
        const w = kids[i]!.offsetWidth + (i ? gap : 0);
        const needMore = i < items.length - 1 ? more + gap : 0;
        if (used + w + needMore > avail && n >= minVisible) break;
        used += w;
        n++;
      }
      setVisible(n);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items, gap, minVisible]);

  const hidden = items.slice(visible);
  const chip = "inline-flex h-7 shrink-0 items-center rounded-full border border-border-strong px-2.5 font-mono text-xs text-muted";
  return (
    <div ref={wrap} className={cn("relative w-full min-w-0", className)}>
      <div className="flex items-center overflow-hidden" style={{ gap }}>
        {items.slice(0, visible).map((it, i) => (
          <React.Fragment key={i}>{renderItem(it, i)}</React.Fragment>
        ))}
        {hidden.length > 0 &&
          (renderOverflow ? (
            renderOverflow(hidden)
          ) : (
            <Popover>
              <PopoverTrigger className={cn(chip, "outline-none transition-colors hover:border-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring")} aria-label={`Show ${hidden.length} more`}>
                +{hidden.length}
              </PopoverTrigger>
              <PopoverContent align="end" className="flex max-w-72 flex-wrap gap-1.5 p-2.5">
                {hidden.map((it, i) => (
                  <React.Fragment key={i}>{renderItem(it, visible + i)}</React.Fragment>
                ))}
              </PopoverContent>
            </Popover>
          ))}
      </div>
      {/* Off-screen copy used to measure every item at its natural width. */}
      <div ref={measure} aria-hidden className="pointer-events-none invisible absolute inset-s-0 top-0 flex h-0 overflow-hidden whitespace-nowrap" style={{ gap }} inert>
        {items.map((it, i) => (
          <div key={i} className="shrink-0">{renderItem(it, i)}</div>
        ))}
        <span className={chip}>+99</span>
      </div>
    </div>
  );
}
