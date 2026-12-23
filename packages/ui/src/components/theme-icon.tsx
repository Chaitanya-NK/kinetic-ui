import * as React from "react";
import { cn } from "@kineticui/core";

type Tone = "accent" | "success" | "warning" | "danger" | "info" | "neutral";
const soft: Record<Tone, string> = { accent: "bg-accent-soft text-accent-soft-foreground", success: "bg-success-soft text-success", warning: "bg-warning-soft text-warning", danger: "bg-danger-soft text-danger", info: "bg-info-soft text-info", neutral: "bg-surface-raised text-muted" };
const solid: Record<Tone, string> = { accent: "bg-accent text-accent-foreground", success: "bg-success text-background", warning: "bg-warning text-background", danger: "bg-danger text-background", info: "bg-info text-background", neutral: "bg-foreground text-background" };
const outline: Record<Tone, string> = { accent: "border-accent text-accent", success: "border-success text-success", warning: "border-warning text-warning", danger: "border-danger text-danger", info: "border-info text-info", neutral: "border-border-strong text-muted" };
const sizes = { xs: "size-6 [&_svg]:size-3.5", sm: "size-8 [&_svg]:size-4", md: "size-10 [&_svg]:size-5", lg: "size-12 [&_svg]:size-6", xl: "size-14 [&_svg]:size-7" } as const;
const radii = { sm: "rounded-md", md: "rounded-xl", full: "rounded-full" } as const;

export type ThemeIconProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: Tone;
  variant?: "soft" | "solid" | "outline" | "gradient";
  size?: keyof typeof sizes;
  radius?: keyof typeof radii;
};

/** An icon in a coloured tile, for feature lists, stats and empty states. Decorative by default. */
export function ThemeIcon({ tone = "accent", variant = "soft", size = "md", radius = "md", className, children, ...props }: ThemeIconProps) {
  return (
    <span
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn(
        "inline-grid shrink-0 place-items-center",
        sizes[size],
        radii[radius],
        variant === "soft" && soft[tone],
        variant === "solid" && solid[tone],
        variant === "outline" && cn("border-[1.5px]", outline[tone]),
        variant === "gradient" && "bg-[linear-gradient(135deg,var(--kn-accent),color-mix(in_oklab,var(--kn-accent),var(--kn-info)_60%))] text-accent-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
