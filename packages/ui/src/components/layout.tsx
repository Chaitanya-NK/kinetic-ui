import * as React from "react";
import { cn } from "@kineticui/core";

/**
 * Layout primitives: Container, Stack, Group, SimpleGrid, Center, AspectRatio and Space.
 * They're thin wrappers over flex and grid with a shared spacing scale, for when a component reads
 * better than a string of utility classes.
 */

export type Space = "0" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | number;
const scale = { "0": 0, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, "2xl": 48 } as const;
/** Resolve a spacing token or a number of pixels. */
export const space = (s: Space | undefined) => (s === undefined ? undefined : typeof s === "number" ? s : scale[s]);

type Poly<P> = P & Omit<React.HTMLAttributes<HTMLElement>, keyof P> & { as?: React.ElementType };

const alignMap = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" } as const;
const justifyMap = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around", evenly: "space-evenly" } as const;
type Align = keyof typeof alignMap;
type Justify = keyof typeof justifyMap;

/* ------------------------------------------------------------------ Container */

const widths = { xs: 540, sm: 720, md: 960, lg: 1140, xl: 1320 } as const;

export type ContainerProps = Poly<{
  /** Max width: xs 540, sm 720, md 960, lg 1140, xl 1320, or a number. Default lg. */
  size?: keyof typeof widths | number;
  /** Full width, keeping only the side padding. */
  fluid?: boolean;
}>;

/** Centres content with a max width and responsive side padding. */
export function Container({ size = "lg", fluid, as: As = "div", className, style, ...props }: ContainerProps) {
  const max = fluid ? undefined : typeof size === "number" ? size : widths[size];
  return <As className={cn("mx-auto w-full px-4 sm:px-6", className)} style={{ maxWidth: max, ...style }} {...props} />;
}

/* ------------------------------------------------------------------ Stack and Group */

export type StackProps = Poly<{ gap?: Space; align?: Align; justify?: Justify }>;

/** Vertical flex column with even gaps. */
export function Stack({ gap = "md", align = "stretch", justify = "start", as: As = "div", className, style, ...props }: StackProps) {
  return <As className={cn("flex flex-col", className)} style={{ gap: space(gap), alignItems: alignMap[align], justifyContent: justifyMap[justify], ...style }} {...props} />;
}

export type GroupProps = Poly<{
  gap?: Space;
  align?: Align;
  justify?: Justify;
  /** Wrap onto new lines. Default true. */
  wrap?: boolean;
  /** Let every child grow to share the row equally. */
  grow?: boolean;
}>;

/** Horizontal flex row with even gaps, wrapping by default. */
export function Group({ gap = "md", align = "center", justify = "start", wrap = true, grow, as: As = "div", className, style, ...props }: GroupProps) {
  return (
    <As
      className={cn("flex", wrap ? "flex-wrap" : "flex-nowrap", grow && "[&>*]:min-w-0 [&>*]:flex-1", className)}
      style={{ gap: space(gap), alignItems: alignMap[align], justifyContent: justifyMap[justify], ...style }}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ SimpleGrid */

// Literal class names so Tailwind can see them.
const colClasses = {
  base: ["", "grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4", "grid-cols-5", "grid-cols-6"],
  sm: ["", "sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-4", "sm:grid-cols-5", "sm:grid-cols-6"],
  md: ["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5", "md:grid-cols-6"],
  lg: ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4", "lg:grid-cols-5", "lg:grid-cols-6"],
} as const;
type Cols = 1 | 2 | 3 | 4 | 5 | 6;

export type SimpleGridProps = Poly<{
  /** Columns, or columns per breakpoint: { base: 1, sm: 2, lg: 4 }. Default 3. */
  cols?: Cols | Partial<Record<keyof typeof colClasses, Cols>>;
  /** Or: as many columns as fit, each at least this wide (px). Overrides `cols`. */
  minChildWidth?: number;
  spacing?: Space;
  verticalSpacing?: Space;
}>;

/** Equal-width grid by column count (responsive) or by minimum child width. */
export function SimpleGrid({ cols = 3, minChildWidth, spacing = "md", verticalSpacing, as: As = "div", className, style, ...props }: SimpleGridProps) {
  const map = typeof cols === "number" ? { base: cols } : cols;
  const classes = minChildWidth ? [] : (Object.keys(map) as (keyof typeof colClasses)[]).map((bp) => colClasses[bp][map[bp]!]);
  return (
    <As
      className={cn("grid", classes, className)}
      style={{
        columnGap: space(spacing),
        rowGap: space(verticalSpacing ?? spacing),
        gridTemplateColumns: minChildWidth ? `repeat(auto-fill, minmax(min(${minChildWidth}px, 100%), 1fr))` : undefined,
        ...style,
      }}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ Center, AspectRatio, Space */

export type CenterProps = Poly<{ inline?: boolean }>;

/** Centres its children both ways. */
export function Center({ inline, as: As = "div", className, ...props }: CenterProps) {
  return <As className={cn(inline ? "inline-flex" : "flex", "items-center justify-center", className)} {...props} />;
}

export type AspectRatioProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Width / height, e.g. 16 / 9. Default 1. */
  ratio?: number;
};

/** Keeps a box at a fixed ratio; images and videos inside fill it. */
export function AspectRatio({ ratio = 1, className, style, ...props }: AspectRatioProps) {
  return (
    <div
      className={cn("relative w-full overflow-hidden [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:size-full [&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover [&>video]:absolute [&>video]:inset-0 [&>video]:size-full [&>video]:object-cover", className)}
      style={{ aspectRatio: String(ratio), ...style }}
      {...props}
    />
  );
}

/** Empty space: `h` for vertical, `w` for horizontal. */
export function Spacer({ h, w }: { h?: Space; w?: Space }) {
  return <div aria-hidden style={{ height: space(h), width: space(w), flexShrink: 0 }} />;
}
