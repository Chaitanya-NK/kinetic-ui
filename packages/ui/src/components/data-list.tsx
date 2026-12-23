import * as React from "react";
import { cn } from "@kineticui/core";

export type DataListItem = { label: React.ReactNode; value: React.ReactNode; hint?: React.ReactNode };

export type DataListProps = {
  items: DataListItem[];
  /** horizontal: label and value side by side; vertical: label above value. Default horizontal. */
  orientation?: "horizontal" | "vertical";
  /** Lines between rows. Default true. */
  divided?: boolean;
  /** Width of the label column (horizontal). Default 160px. */
  labelWidth?: number | string;
  size?: "sm" | "md";
  className?: string;
};

/** Label/value pairs, like an order summary or a profile's details. Uses dl/dt/dd. */
export function DataList({ items, orientation = "horizontal", divided = true, labelWidth = 160, size = "md", className }: DataListProps) {
  return (
    <dl className={cn("flex flex-col", size === "sm" ? "text-xs" : "text-sm", divided && "divide-y divide-border", className)}>
      {items.map((it, i) => (
        <div
          key={i}
          className={cn(orientation === "horizontal" ? "grid items-baseline gap-4" : "flex flex-col gap-1", size === "sm" ? "py-2" : "py-3", !divided && "py-1.5")}
          style={orientation === "horizontal" ? { gridTemplateColumns: `${typeof labelWidth === "number" ? `${labelWidth}px` : labelWidth} minmax(0, 1fr)` } : undefined}
        >
          <dt className="text-subtle">{it.label}</dt>
          <dd className="m-0 min-w-0 text-foreground">
            {it.value}
            {it.hint && <span className="mt-0.5 block text-xs text-subtle">{it.hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
