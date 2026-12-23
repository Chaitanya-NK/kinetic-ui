"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "radix-ui";
import { cn } from "@kineticui/core";

export type ToggleProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & {
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "outline";
};

const sizes = { sm: "h-8 min-w-8 px-2 text-xs [&_svg]:size-3.5", md: "h-10 min-w-10 px-2.5 text-sm [&_svg]:size-4", lg: "h-12 min-w-12 px-3 text-base [&_svg]:size-5" } as const;

/** A single on/off button, like Bold in a toolbar. Use ToggleGroup for sets. */
export const Toggle = React.forwardRef<React.ElementRef<typeof TogglePrimitive.Root>, ToggleProps>(({ size = "md", variant = "ghost", className, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center gap-1.5 rounded-[10px] font-medium text-muted outline-none transition-[background-color,color,transform,border-color] duration-150 active:scale-95",
      "hover:bg-surface-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
      "data-[state=on]:bg-accent-soft data-[state=on]:text-accent-soft-foreground",
      variant === "outline" && "border border-border data-[state=on]:border-accent",
      sizes[size],
      className,
    )}
    {...props}
  />
));
Toggle.displayName = "Toggle";
