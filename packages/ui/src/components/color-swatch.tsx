import * as React from "react";
import { cn, contrast } from "@kineticui/core";

export type ColorSwatchProps = Omit<React.HTMLAttributes<HTMLElement>, "color"> & {
  color: string;
  size?: number;
  radius?: "sm" | "md" | "full";
  /** Show a tick (for a selected swatch). */
  checked?: boolean;
  /** Render as a button. */
  onClick?: () => void;
  /** Accessible name. Defaults to the colour value. */
  label?: string;
};

const radii = { sm: "rounded-md", md: "rounded-lg", full: "rounded-full" } as const;

/** A colour chip; a button when it has onClick, with a tick that contrasts with the colour. */
export function ColorSwatch({ color, size = 28, radius = "full", checked, onClick, label, className, ...props }: ColorSwatchProps) {
  const ink = /^#([0-9a-f]{6})$/i.test(color) && contrast(color, "#0a0a0b") >= contrast(color, "#ffffff") ? "#0a0a0b" : "#ffffff";
  const cls = cn("relative inline-grid shrink-0 place-items-center border border-black/10 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]", radii[radius], onClick && "outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95", className);
  const tick = checked ? (
    <svg aria-hidden viewBox="0 0 12 12" className="size-[45%]" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.2l2.3 2.3 4.7-5" />
    </svg>
  ) : null;
  if (onClick)
    return (
      <button type="button" aria-label={label ?? color} aria-pressed={checked} onClick={onClick} className={cls} style={{ width: size, height: size, background: color }} {...props}>
        {tick}
      </button>
    );
  return (
    <span role="img" aria-label={label ?? color} className={cls} style={{ width: size, height: size, background: color }} {...props}>
      {tick}
    </span>
  );
}
