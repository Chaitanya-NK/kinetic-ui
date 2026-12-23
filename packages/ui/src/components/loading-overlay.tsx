"use client";

import * as React from "react";
import { cn } from "@kineticui/core";
import { Spinner } from "./spinner";

export type LoadingOverlayProps = {
  visible: boolean;
  children: React.ReactNode;
  /** Announced and shown under the spinner. Default "Loading". */
  label?: string;
  /** Show the label visually too. Default false. */
  showLabel?: boolean;
  /** Blur the content underneath. Default true. */
  blur?: boolean;
  /** Custom loader instead of the spinner. */
  loader?: React.ReactNode;
  className?: string;
};

/** Covers a region with a spinner while it loads, and blocks interaction underneath. */
export function LoadingOverlay({ visible, children, label = "Loading", showLabel, blur = true, loader, className }: LoadingOverlayProps) {
  return (
    <div className={cn("relative", className)} aria-busy={visible || undefined}>
      <div inert={visible || undefined} className={cn("transition-[filter] duration-200", visible && blur && "blur-[2px]")}>
        {children}
      </div>
      <div
        className={cn(
          "absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-[inherit] bg-background/60 transition-opacity duration-200",
          visible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!visible}
      >
        {visible && (loader ?? <Spinner size="lg" label={label} />)}
        {visible && showLabel && <span className="text-sm text-muted">{label}</span>}
      </div>
    </div>
  );
}
