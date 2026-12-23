import * as React from "react";
import { cn } from "@kineticui/core";

export type FieldsetProps = React.FieldsetHTMLAttributes<HTMLFieldSetElement> & {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  /** default: bordered card; filled: tinted card; unstyled: just the grouping. */
  variant?: "default" | "filled" | "unstyled";
};

/** Groups related fields under a legend. `disabled` disables every control inside. */
export function Fieldset({ legend, description, variant = "default", className, children, ...props }: FieldsetProps) {
  const id = React.useId();
  return (
    <fieldset
      aria-describedby={description ? `${id}-desc` : undefined}
      className={cn(
        "m-0 min-w-0 disabled:opacity-60",
        variant === "default" && "rounded-2xl border border-border p-5 pt-4",
        variant === "filled" && "rounded-2xl border border-border bg-surface-raised p-5 pt-4",
        variant === "unstyled" && "border-0 p-0",
        className,
      )}
      {...props}
    >
      {legend && <legend className={cn("font-display text-sm font-semibold text-foreground", variant !== "unstyled" && "-ml-1 px-1")}>{legend}</legend>}
      {description && (
        <p id={`${id}-desc`} className="mb-4 mt-1 text-xs text-subtle">
          {description}
        </p>
      )}
      <div className={cn("flex flex-col gap-4", !description && legend && "mt-3")}>{children}</div>
    </fieldset>
  );
}
