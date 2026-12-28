"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn, useControllableState, logicalKey } from "@kineticui/core";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon } from "@kineticui/icons";
import { useLocale } from "./locale-provider";

export type CascaderOption = {
  value: string;
  label: string;
  children?: CascaderOption[];
  disabled?: boolean;
};

export type CascaderProps = {
  options: CascaderOption[];
  /** The selected path, e.g. ["in", "ka", "blr"]. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (path: string[], options: CascaderOption[]) => void;
  placeholder?: string;
  /** Allow picking a parent, not just a leaf. */
  changeOnSelect?: boolean;
  /** Open child columns on hover as well as click. Default true. */
  expandOnHover?: boolean;
  separator?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
  id?: string;
  "aria-label"?: string;
};

/** Walk the tree along a path, returning the option at each level. */
function resolve(options: CascaderOption[], path: string[]) {
  const out: CascaderOption[] = [];
  let level = options;
  for (const v of path) {
    const o = level.find((x) => x.value === v);
    if (!o) break;
    out.push(o);
    level = o.children ?? [];
  }
  return out;
}

/** Pick from nested options (country → state → city) in side-by-side columns. */
export function Cascader({
  options,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  placeholder: placeholderProp,
  changeOnSelect,
  expandOnHover = true,
  separator = " / ",
  size = "md",
  disabled,
  className,
  id,
  "aria-label": ariaLabel,
}: CascaderProps) {
  const { t } = useLocale();
  const placeholder = placeholderProp ?? t("select");
  const [value, setValue] = useControllableState({ value: valueProp, defaultValue });
  const [open, setOpen] = React.useState(false);
  // The path being browsed (may differ from the committed value until a leaf is picked).
  const [active, setActive] = React.useState<string[]>(value);
  const [focus, setFocus] = React.useState<{ col: number; row: number }>({ col: 0, row: 0 });
  const colsRef = React.useRef<HTMLDivElement>(null);
  const selected = resolve(options, value);
  const browsing = resolve(options, active);
  const columns: CascaderOption[][] = [options, ...browsing.filter((o) => o.children?.length).map((o) => o.children!)];
  const listId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    setActive(value);
    const col = Math.max(0, value.length - 1);
    const level = col === 0 ? options : resolve(options, value)[col - 1]?.children ?? options;
    setFocus({ col, row: Math.max(0, level.findIndex((o) => o.value === value[col])) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Move focus in the same frame as the state change, so fast key presses land on the right cell.
  // On first open the portal may not be mounted yet, hence the frame fallback.
  React.useLayoutEffect(() => {
    if (!open) return;
    const sel = `[data-cell="${focus.col}-${focus.row}"]`;
    const el = colsRef.current?.querySelector<HTMLElement>(sel);
    if (el) el.focus();
    else requestAnimationFrame(() => colsRef.current?.querySelector<HTMLElement>(sel)?.focus());
  }, [open, focus]);

  const commit = (path: string[]) => {
    setValue(path);
    onValueChange?.(path, resolve(options, path));
  };

  const pick = (col: number, o: CascaderOption, fromKeyboard = false) => {
    if (o.disabled) return;
    const path = [...active.slice(0, col), o.value];
    setActive(path);
    if (o.children?.length) {
      if (changeOnSelect) commit(path);
      if (fromKeyboard) setFocus({ col: col + 1, row: 0 });
    } else {
      commit(path);
      setOpen(false);
    }
  };

  const onKey = (e: React.KeyboardEvent, col: number, row: number) => {
    const list = columns[col]!;
    const o = list[row]!;
    const move = (r: number) => setFocus({ col, row: (r + list.length) % list.length });
    switch (logicalKey(e.key, e.currentTarget)) {
      case "ArrowDown": e.preventDefault(); move(row + 1); break;
      case "ArrowUp": e.preventDefault(); move(row - 1); break;
      case "Home": e.preventDefault(); move(0); break;
      case "End": e.preventDefault(); move(list.length - 1); break;
      case "ArrowRight":
        e.preventDefault();
        if (o.children?.length && !o.disabled) {
          setActive([...active.slice(0, col), o.value]);
          setFocus({ col: col + 1, row: 0 });
        }
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (col > 0) {
          const parent = active[col - 1];
          setActive(active.slice(0, col));
          setFocus({ col: col - 1, row: Math.max(0, columns[col - 1]!.findIndex((x) => x.value === parent)) });
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(col, o, true);
        break;
    }
  };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        id={id}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-controls={open ? listId : undefined}
        className={cn(
          "group flex w-full items-center justify-between gap-2 border border-border bg-background text-start text-foreground outline-none transition-[border-color,box-shadow]",
          "focus-visible:border-accent focus-visible:shadow-[0_0_0_4px_var(--kn-ring)] data-[state=open]:border-accent disabled:opacity-50",
          size === "sm" ? "h-9 rounded-[10px] px-3 text-sm" : "h-11 rounded-xl px-3.5 text-sm",
          className,
        )}
      >
        {/* A prefix rather than aria-label, so the accessible name still contains the visible text. */}
        {ariaLabel && <span className="sr-only">{ariaLabel}: </span>}
        <span className={cn("truncate", !selected.length && "text-subtle")}>{selected.length ? selected.map((o) => o.label).join(separator) : placeholder}</span>
        <ChevronDownIcon size={15} className="shrink-0 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="z-50 max-w-[calc(100vw-24px)] overflow-x-auto rounded-xl border border-border-strong bg-surface-raised shadow-overlay data-[state=open]:animate-[kn-pop_0.16s_var(--ease-kn-out)]"
        >
          <div ref={colsRef} id={listId} className="flex">
            {columns.map((list, col) => (
              <div
                key={col}
                role="listbox"
                aria-label={col === 0 ? (ariaLabel ?? "Options") : `${browsing[col - 1]?.label ?? ""} options`}
                className={cn("flex max-h-72 w-48 shrink-0 flex-col overflow-y-auto p-1.5 animate-[kn-pop_0.18s_var(--ease-kn-out)]", col > 0 && "border-s border-border")}
              >
                {list.map((o, row) => {
                  const onPath = active[col] === o.value;
                  const isSelected = value[col] === o.value && value.length === col + 1;
                  return (
                    <div
                      key={o.value}
                      role="option"
                      aria-selected={onPath}
                      aria-disabled={o.disabled || undefined}
                      aria-haspopup={o.children?.length ? "listbox" : undefined}
                      tabIndex={focus.col === col && focus.row === row ? 0 : -1}
                      data-cell={`${col}-${row}`}
                      onKeyDown={(e) => onKey(e, col, row)}
                      onFocus={() => setFocus({ col, row })}
                      onClick={() => pick(col, o)}
                      onPointerEnter={() => {
                        if (expandOnHover && o.children?.length && !o.disabled) setActive([...active.slice(0, col), o.value]);
                      }}
                      className={cn(
                        "flex cursor-default select-none items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none",
                        "hover:bg-surface-overlay focus-visible:bg-surface-overlay focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        onPath && "bg-surface-overlay font-medium",
                        o.disabled && "pointer-events-none opacity-40",
                      )}
                    >
                      <span className="truncate">{o.label}</span>
                      {o.children?.length ? (
                        <ChevronRightIcon size={14} className="shrink-0 text-subtle" aria-hidden />
                      ) : isSelected ? (
                        <CheckIcon size={14} strokeWidth={2.5} className="shrink-0 text-accent" aria-hidden />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
