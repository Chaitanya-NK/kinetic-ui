"use client";

import * as React from "react";
import { cn, useControllableState, logicalKey } from "@kineticui/core";

type GroupCtx = { multiple: boolean; value: string[]; toggle: (v: string) => void } | null;
const Ctx = React.createContext<GroupCtx>(null);

export type ChipProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  /** Needed inside a ChipGroup. */
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: "sm" | "md";
  variant?: "outline" | "filled";
  /** Optional icon or dot before the label (replaced by the tick when checked). */
  icon?: React.ReactNode;
};

/** A pill you switch on and off, alone or in a ChipGroup (single or multiple choice). */
export const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  ({ value, checked: checkedProp, defaultChecked = false, onCheckedChange, size = "md", variant = "outline", icon, className, children, onClick, ...props }, ref) => {
    const group = React.useContext(Ctx);
    const [own, setOwn] = useControllableState({ value: checkedProp, defaultValue: defaultChecked, onChange: onCheckedChange });
    const checked = group && value !== undefined ? group.value.includes(value) : own;
    const single = group && !group.multiple;
    return (
      <button
        ref={ref}
        type="button"
        role={single ? "radio" : "checkbox"}
        aria-checked={checked}
        tabIndex={single && !checked && group.value.length ? -1 : undefined}
        onClick={(e) => {
          onClick?.(e);
          if (group && value !== undefined) group.toggle(value);
          else setOwn(!own);
        }}
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full border font-medium outline-none transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.96]",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40",
          size === "sm" ? "h-7 px-3 text-xs" : "h-9 px-3.5 text-sm",
          checked
            ? variant === "filled"
              ? "border-accent bg-accent text-accent-foreground"
              : "border-accent bg-accent-soft text-accent-soft-foreground"
            : "border-border-strong bg-transparent text-muted hover:border-subtle hover:text-foreground",
          className,
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn("grid shrink-0 place-items-center overflow-hidden transition-[width,opacity] duration-200 ease-kn-spring", checked || icon ? "w-3.5 opacity-100" : "w-0 opacity-0")}
        >
          {checked ? (
            <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 6.2l2.3 2.3 4.7-5" />
            </svg>
          ) : (
            icon
          )}
        </span>
        {children}
      </button>
    );
  },
);
Chip.displayName = "Chip";

export type ChipGroupProps = {
  /** Allow several chips at once. Default false (one at a time). */
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Allow unselecting the only selected chip in single mode. Default true. */
  allowDeselect?: boolean;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/** Groups Chips. Single choice behaves like radios (arrow keys move), multiple like checkboxes. */
export function ChipGroup({ multiple = false, value: valueProp, defaultValue = [], onValueChange, allowDeselect = true, className, children, "aria-label": label }: ChipGroupProps) {
  const [value, setValue] = useControllableState({ value: valueProp, defaultValue, onChange: onValueChange });
  const ref = React.useRef<HTMLDivElement>(null);
  const toggle = (v: string) => {
    if (multiple) setValue(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
    else setValue(value[0] === v ? (allowDeselect ? [] : value) : [v]);
  };
  return (
    <Ctx.Provider value={{ multiple, value, toggle }}>
      <div
        ref={ref}
        role={multiple ? "group" : "radiogroup"}
        aria-label={label}
        className={cn("flex flex-wrap gap-2", className)}
        onKeyDown={(e) => {
          if (multiple || !["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
          const items = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)') ?? []);
          const i = items.indexOf(document.activeElement as HTMLButtonElement);
          if (i < 0) return;
          e.preventDefault();
          const key = logicalKey(e.key, e.currentTarget);
          const next = items[(i + (key === "ArrowRight" || key === "ArrowDown" ? 1 : -1) + items.length) % items.length]!;
          next.focus();
          next.click();
        }}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
}
