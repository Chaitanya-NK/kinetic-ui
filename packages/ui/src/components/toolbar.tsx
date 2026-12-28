"use client";

import * as React from "react";
import { cn, useControllableState, logicalKey } from "@kineticui/core";

/**
 * A row of controls that's one Tab stop, moved through with the arrow keys (the WAI-ARIA toolbar
 * pattern): Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator, ToolbarToggleGroup and
 * ToolbarToggleItem.
 */

const ITEM = "[data-toolbar-item]:not([disabled])";

export type ToolbarProps = React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
  /** Wrap from the last control to the first. Default true. */
  loop?: boolean;
};

export const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(({ orientation = "horizontal", loop = true, className, onKeyDown, onFocus, ...props }, ref) => {
  const inner = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => inner.current!);

  const items = () => Array.from(inner.current?.querySelectorAll<HTMLElement>(ITEM) ?? []);
  // Exactly one control is tabbable: the last focused one (the first by default).
  const setTabStop = (target: HTMLElement) => items().forEach((el) => (el.tabIndex = el === target ? 0 : -1));
  React.useLayoutEffect(() => {
    const list = items();
    const current = list.find((el) => el.tabIndex === 0) ?? list[0];
    if (current) setTabStop(current);
  });

  return (
    <div
      ref={inner}
      role="toolbar"
      aria-orientation={orientation}
      data-orientation={orientation}
      onFocus={(e) => {
        onFocus?.(e);
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-toolbar-item]");
        if (t) setTabStop(t);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        const next = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
        const prev = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
        const key = logicalKey(e.key, e.currentTarget);
        if (![next, prev, "Home", "End"].includes(key)) return;
        const list = items();
        const i = list.indexOf(document.activeElement as HTMLElement);
        if (i < 0) return;
        e.preventDefault();
        let j = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : i + (key === next ? 1 : -1);
        if (loop) j = (j + list.length) % list.length;
        else j = Math.max(0, Math.min(list.length - 1, j));
        list[j]!.focus();
      }}
      className={cn("flex w-fit items-center gap-1 rounded-xl border border-border bg-surface p-1 data-[orientation=vertical]:flex-col", className)}
      {...props}
    />
  );
});
Toolbar.displayName = "Toolbar";

const item =
  "inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted outline-none transition-colors hover:bg-surface-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4";

export const ToolbarButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => (
  <button ref={ref} type="button" data-toolbar-item="" tabIndex={-1} className={cn(item, className)} {...props} />
));
ToolbarButton.displayName = "ToolbarButton";

export const ToolbarLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(({ className, ...props }, ref) => (
  <a ref={ref} data-toolbar-item="" tabIndex={-1} className={cn(item, "text-accent", className)} {...props} />
));
ToolbarLink.displayName = "ToolbarLink";

export function ToolbarSeparator({ className }: { className?: string }) {
  return <div role="separator" aria-orientation="vertical" className={cn("mx-1 h-5 w-px shrink-0 bg-border [[data-orientation=vertical]_&]:mx-0 [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:h-px [[data-orientation=vertical]_&]:w-5", className)} />;
}

type GroupCtx = { type: "single" | "multiple"; value: string[]; toggle: (v: string) => void };
const ToggleCtx = React.createContext<GroupCtx | null>(null);

type SingleProps = { type: "single"; value?: string; defaultValue?: string; onValueChange?: (value: string) => void };
type MultipleProps = { type: "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void };

export type ToolbarToggleGroupProps = (SingleProps | MultipleProps) & {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/** Pressed buttons inside a Toolbar: one at a time (alignment) or several (bold, italic). */
export function ToolbarToggleGroup(props: ToolbarToggleGroupProps) {
  const toArr = (v: string | string[] | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : v ? [v] : []);
  const [value, setValue] = useControllableState<string[]>({
    value: toArr(props.value),
    defaultValue: toArr(props.defaultValue) ?? [],
    onChange: (v) => (props.type === "single" ? (props.onValueChange as ((x: string) => void) | undefined)?.(v[0] ?? "") : (props.onValueChange as ((x: string[]) => void) | undefined)?.(v)),
  });
  const toggle = (v: string) => {
    if (props.type === "single") setValue(value[0] === v ? [] : [v]);
    else setValue(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };
  return (
    <ToggleCtx.Provider value={{ type: props.type, value, toggle }}>
      <div role="group" aria-label={props["aria-label"]} className={cn("flex items-center gap-1", props.className)}>
        {props.children}
      </div>
    </ToggleCtx.Provider>
  );
}

export type ToolbarToggleItemProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> & { value: string };

export const ToolbarToggleItem = React.forwardRef<HTMLButtonElement, ToolbarToggleItemProps>(({ value, className, onClick, ...props }, ref) => {
  const group = React.useContext(ToggleCtx);
  const on = !!group?.value.includes(value);
  return (
    <button
      ref={ref}
      type="button"
      data-toolbar-item=""
      tabIndex={-1}
      aria-pressed={on}
      data-state={on ? "on" : "off"}
      onClick={(e) => {
        onClick?.(e);
        group?.toggle(value);
      }}
      className={cn(item, "data-[state=on]:bg-accent-soft data-[state=on]:text-accent-soft-foreground", className)}
      {...props}
    />
  );
});
ToolbarToggleItem.displayName = "ToolbarToggleItem";
