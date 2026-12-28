import * as React from "react";
import { cn } from "@kineticui/core";

export type VisuallyHiddenProps = React.HTMLAttributes<HTMLElement> & {
  /** For `as="a"`. */
  href?: string;
  as?: React.ElementType;
  /** Become visible when focused, e.g. for a skip link. */
  focusable?: boolean;
};

/** Hidden on screen but read by screen readers: labels for icon buttons, extra context, skip links. */
export function VisuallyHidden({ as: As = "span", focusable, className, ...props }: VisuallyHiddenProps) {
  return (
    <As
      className={cn(
        "sr-only",
        focusable && "focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-background",
        className,
      )}
      {...props}
    />
  );
}
