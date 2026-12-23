"use client";

import * as React from "react";
import { cn } from "@kineticui/core";

export type ImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string | null;
  alt: string;
  /** Shown if the image fails or there's no src: a URL, or any element. */
  fallback?: string | React.ReactNode;
  fit?: "cover" | "contain" | "fill" | "none";
  /** Width / height. Reserves space so the layout doesn't jump while loading. */
  ratio?: number;
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  /** Caption under the image (wraps it in a figure). */
  caption?: React.ReactNode;
  /** Shimmer while loading. Default true. */
  placeholder?: boolean;
};

const radii = { none: "rounded-none", sm: "rounded-md", md: "rounded-xl", lg: "rounded-2xl", xl: "rounded-3xl", full: "rounded-full" } as const;

/** An image with a loading shimmer, a fallback on error, a fixed ratio and an optional caption. */
export function Image({ src, alt, fallback, fit = "cover", ratio, radius = "md", caption, placeholder = true, className, style, onLoad, onError, ...props }: ImageProps) {
  const [state, setState] = React.useState<"loading" | "loaded" | "error">(src ? "loading" : "error");
  const ref = React.useRef<HTMLImageElement>(null);
  React.useEffect(() => {
    setState(src ? "loading" : "error");
    // A server-rendered image can load or fail before React attaches onLoad/onError.
    const el = ref.current;
    if (src && el?.complete) setState(el.naturalWidth ? "loaded" : "error");
  }, [src]);

  const failed = state === "error";
  const fallbackIsUrl = typeof fallback === "string";
  const box = (
    <div className={cn("relative overflow-hidden bg-surface-raised", radii[radius], className)} style={{ aspectRatio: ratio ? String(ratio) : undefined, ...style }}>
      {placeholder && state === "loading" && <span aria-hidden className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.06)_50%,transparent_70%)] bg-[length:200%_100%]" />}
      {!failed || fallbackIsUrl ? (
        <img
          ref={ref}
          src={failed ? (fallback as string) : (src as string)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={(e) => {
            if (!failed) setState("loaded");
            onLoad?.(e);
          }}
          onError={(e) => {
            setState("error");
            onError?.(e);
          }}
          className={cn("block size-full transition-opacity duration-300", state === "loading" ? "opacity-0" : "opacity-100", ratio && "absolute inset-0")}
          style={{ objectFit: fit }}
          {...props}
        />
      ) : (
        <div role="img" aria-label={alt} className={cn("grid size-full min-h-24 place-items-center text-subtle", ratio && "absolute inset-0")}>
          {fallback ?? (
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
  return caption ? (
    <figure className="m-0 flex flex-col gap-2">
      {box}
      <figcaption className="text-center text-xs text-subtle">{caption}</figcaption>
    </figure>
  ) : (
    box
  );
}
