"use client";

import * as React from "react";
import { cn, useControllableState } from "@kineticui/core";

const hsvToHex = (h: number, s: number, v: number) => {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return `#${[f(5), f(3), f(1)].map((x) => x.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
};
const hexToHs = (hex: string) => {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0 };
};

export type ColorWheelProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (hex: string) => void;
  /** Brightness 0–1 used for the output colour. Default 1. */
  brightness?: number;
  /** Diameter in px. Default 200. */
  size?: number;
  className?: string;
  "aria-label"?: string;
};

/** Pick hue (angle) and saturation (distance from the centre) on a wheel. Arrow keys adjust both. */
export function ColorWheel({ value, defaultValue = "#C6F432", onValueChange, brightness = 1, size = 200, className, "aria-label": ariaLabel = "Colour wheel" }: ColorWheelProps) {
  const [hex, setHex] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const [hs, setHs] = React.useState(() => hexToHs(hex));
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (hsvToHex(hs.h, hs.s, brightness) !== hex.toUpperCase()) setHs(hexToHs(hex));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hex]);

  const update = (h: number, s: number) => {
    const next = { h: (h + 360) % 360, s: Math.max(0, Math.min(1, s)) };
    setHs(next);
    setHex(hsvToHex(next.h, next.s, brightness));
  };
  const fromPointer = (e: { clientX: number; clientY: number }) => {
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    update((Math.atan2(x, -y) * 180) / Math.PI, Math.hypot(x, y) / (r.width / 2));
  };

  const rad = (hs.h * Math.PI) / 180;
  const thumbX = 50 + Math.sin(rad) * hs.s * 50;
  const thumbY = 50 - Math.cos(rad) * hs.s * 50;

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round(hs.h)}
      aria-valuetext={`${hsvToHex(hs.h, hs.s, brightness)}, hue ${Math.round(hs.h)} degrees, saturation ${Math.round(hs.s * 100)}%`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => e.buttons === 1 && fromPointer(e)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 10 : 2;
        if (e.key === "ArrowRight") update(hs.h + step, hs.s);
        else if (e.key === "ArrowLeft") update(hs.h - step, hs.s);
        else if (e.key === "ArrowUp") update(hs.h, hs.s + step / 100);
        else if (e.key === "ArrowDown") update(hs.h, hs.s - step / 100);
        else return;
        e.preventDefault();
      }}
      className={cn("relative shrink-0 touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background", className)}
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle closest-side, #fff, transparent), conic-gradient(red, yellow, lime, cyan, blue, magenta, red)",
        filter: brightness < 1 ? `brightness(${brightness})` : undefined,
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_2px_6px_rgb(0_0_0/0.35)]"
        style={{ left: `${thumbX}%`, top: `${thumbY}%`, background: hex }}
      />
    </div>
  );
}
