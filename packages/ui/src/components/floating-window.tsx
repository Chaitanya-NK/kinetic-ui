"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn, useMounted } from "@kineticui/core";

export type FloatingWindowProps = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  children: React.ReactNode;
  /** Starting position in px from the top-left. Default: bottom-right corner. */
  defaultPosition?: { x: number; y: number };
  width?: number;
  /** Show a minimise button that collapses to the title bar. Default true. */
  minimizable?: boolean;
  /** Render into document.body. Default true. */
  withinPortal?: boolean;
  className?: string;
};

/**
 * A non-modal panel you can drag by its title bar (or move with arrow keys when the bar is focused),
 * kept inside the viewport: a chat, a video, inspector tools.
 */
export function FloatingWindow({ open, onOpenChange, title, children, defaultPosition, width = 320, minimizable = true, withinPortal = true, className }: FloatingWindowProps) {
  const mounted = useMounted();
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(defaultPosition ?? null);
  const [min, setMin] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const titleId = React.useId();

  const clamp = React.useCallback((p: { x: number; y: number }) => {
    const el = ref.current;
    const w = el?.offsetWidth ?? width;
    const h = el?.offsetHeight ?? 200;
    return { x: Math.max(8, Math.min(window.innerWidth - w - 8, p.x)), y: Math.max(8, Math.min(window.innerHeight - h - 8, p.y)) };
  }, [width]);

  // Default to the bottom-right corner once we can measure, and stay inside on resize.
  React.useLayoutEffect(() => {
    if (!open || !ref.current) return;
    if (!pos) setPos(clamp({ x: window.innerWidth - ref.current.offsetWidth - 24, y: window.innerHeight - ref.current.offsetHeight - 24 }));
    const onResize = () => setPos((p) => (p ? clamp(p) : p));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, pos, clamp]);

  if (!open || !mounted) return null;

  const node = (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={cn(
        "fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface-raised text-foreground shadow-overlay animate-[kn-pop_0.2s_var(--ease-kn-out)]",
        dragging && "select-none shadow-[0_32px_64px_rgb(0_0_0/0.5)]",
        className,
      )}
      style={{ width, left: pos?.x ?? -9999, top: pos?.y ?? -9999 }}
    >
      <div
        tabIndex={0}
        aria-roledescription="draggable title bar"
        aria-describedby={`${titleId}-hint`}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          const start = { x: e.clientX, y: e.clientY, px: pos?.x ?? 0, py: pos?.y ?? 0 };
          setDragging(true);
          const move = (ev: PointerEvent) => setPos(clamp({ x: start.px + ev.clientX - start.x, y: start.py + ev.clientY - start.y }));
          const up = () => {
            setDragging(false);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 40 : 10;
          const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
          if (d && pos) {
            e.preventDefault();
            setPos(clamp({ x: pos.x + d[0]!, y: pos.y + d[1]! }));
          } else if (e.key === "Escape") onOpenChange?.(false);
        }}
        className={cn("flex h-11 shrink-0 touch-none items-center gap-2 border-b border-border pl-4 pr-1.5 outline-none focus-visible:bg-surface-overlay", dragging ? "cursor-grabbing" : "cursor-grab", min && "border-b-0")}
      >
        <span aria-hidden className="grid grid-cols-2 gap-[3px] opacity-40">
          {Array.from({ length: 6 }, (_, i) => <span key={i} className="size-[3px] rounded-full bg-current" />)}
        </span>
        <span id={titleId} className="min-w-0 flex-1 truncate text-sm font-semibold">
          {title}
        </span>
        <span id={`${titleId}-hint`} className="sr-only">Use arrow keys to move the window, Escape to close.</span>
        {minimizable && (
          <button type="button" aria-label={min ? "Restore" : "Minimise"} aria-expanded={!min} onClick={() => setMin(!min)} className="grid size-8 place-items-center rounded-lg text-subtle hover:bg-surface-overlay hover:text-foreground">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {min ? <path d="M7 14l5-5 5 5" /> : <path d="M6 12h12" />}
            </svg>
          </button>
        )}
        <button type="button" aria-label="Close" onClick={() => onOpenChange?.(false)} className="grid size-8 place-items-center rounded-lg text-subtle hover:bg-surface-overlay hover:text-foreground">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      {!min && <div className="min-h-0 flex-1 overflow-auto p-4 text-sm">{children}</div>}
    </div>
  );
  return withinPortal ? createPortal(node, document.body) : node;
}
