"use client";

import * as React from "react";
import { cn, useControllableState } from "@kineticui/core";

export type AngleSliderProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (degrees: number) => void;
  /** Called when dragging ends. */
  onValueCommit?: (degrees: number) => void;
  /** Snap to multiples of this. Default 1. */
  step?: number;
  /** Tick marks every this many degrees, e.g. 45. */
  marks?: number;
  size?: number;
  /** Show the value in the middle. Default true. */
  showValue?: boolean;
  formatValue?: (deg: number) => string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

/** A dial for picking an angle (0–359°): gradients, rotation, direction. Drag or use arrow keys. */
export function AngleSlider({ value, defaultValue = 0, onValueChange, onValueCommit, step = 1, marks, size = 88, showValue = true, formatValue = (d) => `${d}°`, disabled, className, "aria-label": ariaLabel = "Angle" }: AngleSliderProps) {
  const [deg, setDeg] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const ref = React.useRef<HTMLDivElement>(null);
  const snap = (d: number) => ((Math.round(d / step) * step) % 360 + 360) % 360;
  const fromPointer = (e: { clientX: number; clientY: number }) => {
    const r = ref.current!.getBoundingClientRect();
    setDeg(snap((Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI));
  };
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={deg}
      aria-valuetext={formatValue(deg)}
      aria-disabled={disabled || undefined}
      onPointerDown={(e) => {
        if (disabled) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => !disabled && e.buttons === 1 && fromPointer(e)}
      onPointerUp={() => onValueCommit?.(deg)}
      onKeyDown={(e) => {
        if (disabled) return;
        const big = Math.max(step, 15);
        const map: Record<string, number> = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: big, PageDown: -big };
        if (e.key in map) {
          e.preventDefault();
          setDeg(snap(deg + map[e.key]!));
        } else if (e.key === "Home") {
          e.preventDefault();
          setDeg(0);
        }
      }}
      onKeyUp={() => onValueCommit?.(deg)}
      className={cn("relative shrink-0 touch-none select-none rounded-full border border-border-strong bg-surface outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", disabled ? "opacity-50" : "cursor-grab active:cursor-grabbing", className)}
      style={{ width: size, height: size }}
    >
      {marks
        ? Array.from({ length: Math.floor(360 / marks) }, (_, i) => (
            <span key={i} aria-hidden className="absolute left-1/2 top-1 h-1.5 w-px -translate-x-1/2 bg-border-strong" style={{ transformOrigin: `50% ${size / 2 - 4}px`, rotate: `${i * marks}deg` }} />
          ))
        : null}
      <span aria-hidden className="absolute inset-0 transition-[rotate] duration-75" style={{ rotate: `${deg}deg` }}>
        <span className="absolute left-1/2 top-1.5 h-[calc(50%-6px)] w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-transparent to-accent" />
        <span className="absolute left-1/2 top-1 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_4px_var(--kn-ring)]" />
      </span>
      {showValue && <span className="absolute inset-0 grid place-items-center font-mono text-xs tabular-nums text-foreground">{formatValue(deg)}</span>}
    </div>
  );
}
