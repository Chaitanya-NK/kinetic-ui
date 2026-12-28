import * as React from "react";
import { cn } from "@kineticui/core";

const tones = { accent: "bg-accent text-accent-foreground", danger: "bg-danger text-background", success: "bg-success text-background", warning: "bg-warning text-background", info: "bg-info text-background", neutral: "bg-foreground text-background" } as const;
const positions = {
  "top-end": "inset-e-0 top-0 translate-x-1/3 -translate-y-1/3",
  "top-start": "inset-s-0 top-0 -translate-x-1/3 -translate-y-1/3",
  "bottom-end": "bottom-0 inset-e-0 translate-x-1/3 translate-y-1/3",
  "bottom-start": "bottom-0 inset-s-0 -translate-x-1/3 translate-y-1/3",
  "middle-end": "inset-e-0 top-1/2 translate-x-1/2 -translate-y-1/2",
} as const;

export type IndicatorProps = {
  children: React.ReactNode;
  /** A count or short text. Without it you get a dot. */
  label?: React.ReactNode;
  /** Cap numbers, e.g. 99 shows "99+". */
  max?: number;
  tone?: keyof typeof tones;
  position?: keyof typeof positions;
  /** Pulsing ring, for live or unread states. */
  processing?: boolean;
  /** Hide without removing it from the layout. */
  disabled?: boolean;
  /** Dot size in px (dot mode). Default 10. */
  size?: number;
  /** For round children like avatars: pull the badge in. Default false. */
  inset?: boolean;
  /** Read out with the content, e.g. "3 unread". */
  srLabel?: string;
  className?: string;
};

/** A dot or count pinned to the corner of anything: avatars, icons, buttons. */
export function Indicator({ children, label, max, tone = "danger", position = "top-end", processing, disabled, size = 10, inset, srLabel, className }: IndicatorProps) {
  const text = typeof label === "number" && max !== undefined && label > max ? `${max}+` : label;
  const dot = label === undefined || label === null || label === "";
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      {children}
      {!disabled && (
        <span
          className={cn("pointer-events-none absolute z-[1] flex items-center justify-center rounded-full ring-2 ring-background", tones[tone], positions[position], inset && "scale-90 [--tw-translate-x:0] [--tw-translate-y:0]", !dot && "h-[18px] min-w-[18px] px-1.5 font-mono text-[10px] font-semibold tabular-nums leading-none")}
          style={dot ? { width: size, height: size } : undefined}
        >
          {processing && <span aria-hidden className={cn("absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:hidden", tones[tone])} />}
          {!dot && <span className="relative">{text}</span>}
        </span>
      )}
      {srLabel && !disabled && <span className="sr-only">{srLabel}</span>}
    </span>
  );
}
