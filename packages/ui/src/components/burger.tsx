"use client";

import * as React from "react";
import { cn } from "@kineticui/core";

export type BurgerProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> & {
  opened: boolean;
  onToggle?: (opened: boolean) => void;
  size?: "sm" | "md" | "lg";
  /** Line thickness in px. Default 2. */
  lineSize?: number;
};

const dims = { sm: 18, md: 22, lg: 28 } as const;

/** The menu button whose three lines morph into an ×. Sets aria-expanded. */
export const Burger = React.forwardRef<HTMLButtonElement, BurgerProps>(({ opened, onToggle, size = "md", lineSize = 2, className, onClick, "aria-label": label, ...props }, ref) => {
  const w = dims[size];
  const gap = Math.round(w / 3.6);
  const line = "absolute inset-s-0 h-[var(--lh)] w-full rounded-full bg-current transition-[transform,opacity,top] duration-300 ease-kn-spring motion-reduce:transition-none";
  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={opened}
      aria-label={label ?? (opened ? "Close menu" : "Open menu")}
      onClick={(e) => {
        onClick?.(e);
        onToggle?.(!opened);
      }}
      className={cn("inline-grid shrink-0 place-items-center rounded-lg p-2 text-foreground outline-none transition-colors hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-ring", className)}
      {...props}
    >
      <span aria-hidden className="relative block" style={{ width: w, height: gap * 2 + lineSize, ["--lh" as string]: `${lineSize}px` }}>
        <span className={line} style={{ top: opened ? gap : 0, transform: opened ? "rotate(45deg)" : "none" }} />
        <span className={line} style={{ top: gap, opacity: opened ? 0 : 1, transform: opened ? "scaleX(0.2)" : "none" }} />
        <span className={line} style={{ top: opened ? gap : gap * 2, transform: opened ? "rotate(-45deg)" : "none" }} />
      </span>
    </button>
  );
});
Burger.displayName = "Burger";
