"use client";

import * as React from "react";
import { cn } from "@kineticui/core";

export type SpoilerProps = {
  children: React.ReactNode;
  /** Height in px shown when collapsed. Default 120. */
  maxHeight?: number;
  showLabel?: React.ReactNode;
  hideLabel?: React.ReactNode;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
};

/** Long content cut to a height with a fade and a "Show more" button. No button if it already fits. */
export function Spoiler({ children, maxHeight = 120, showLabel = "Show more", hideLabel = "Show less", expanded: expandedProp, onExpandedChange, className }: SpoilerProps) {
  const [own, setOwn] = React.useState(false);
  const expanded = expandedProp ?? own;
  const inner = React.useRef<HTMLDivElement>(null);
  const [full, setFull] = React.useState(0);
  const id = React.useId();
  React.useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setFull(el.scrollHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const overflows = full > maxHeight + 8;
  const toggle = () => {
    const next = !expanded;
    if (expandedProp === undefined) setOwn(next);
    onExpandedChange?.(next);
  };
  return (
    <div className={cn("flex flex-col items-start gap-2", className)}>
      <div
        id={id}
        className="relative w-full overflow-hidden transition-[max-height] duration-300 ease-kn-out motion-reduce:transition-none"
        style={{ maxHeight: !overflows || expanded ? full || undefined : maxHeight }}
      >
        <div ref={inner}>{children}</div>
        {overflows && !expanded && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent" />}
      </div>
      {overflows && (
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={toggle} className="rounded-md text-sm font-medium text-accent outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
          {expanded ? hideLabel : showLabel}
        </button>
      )}
    </div>
  );
}
