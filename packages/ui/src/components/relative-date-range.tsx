"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn, useMounted } from "@kineticui/core";
import { CalendarIcon, CheckIcon, ClockIcon } from "@kineticui/icons";
import { Calendar, type DateRange } from "./calendar";
import { useLocale } from "./locale-provider";

/* ================================================================== parsing */

type Unit = "s" | "m" | "h" | "d" | "w" | "M" | "y";
const UNITS: Record<Unit, string> = { s: "second", m: "minute", h: "hour", d: "day", w: "week", M: "month", y: "year" };

export type RelativeDateOptions = {
  /** Reference time. Default: the current time. */
  now?: Date;
  /** Round `/unit` up to the end of the unit instead of the start (use for the end of a range). */
  roundUp?: boolean;
  /** 0 = Sunday, 1 = Monday (default). Used by `/w`. */
  weekStartsOn?: 0 | 1;
};

function add(d: Date, n: number, unit: Unit) {
  const r = new Date(d);
  switch (unit) {
    case "s": r.setSeconds(r.getSeconds() + n); break;
    case "m": r.setMinutes(r.getMinutes() + n); break;
    case "h": r.setHours(r.getHours() + n); break;
    case "d": r.setDate(r.getDate() + n); break;
    case "w": r.setDate(r.getDate() + n * 7); break;
    case "M": {
      // Clamp so Jan 31 − 1M is the end of December, not March.
      const day = r.getDate();
      r.setDate(1);
      r.setMonth(r.getMonth() + n);
      r.setDate(Math.min(day, new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate()));
      break;
    }
    case "y": r.setFullYear(r.getFullYear() + n); break;
  }
  return r;
}

function startOf(d: Date, unit: Unit, weekStartsOn: 0 | 1) {
  const r = new Date(d);
  switch (unit) {
    case "y": r.setMonth(0, 1); r.setHours(0, 0, 0, 0); break;
    case "M": r.setDate(1); r.setHours(0, 0, 0, 0); break;
    case "w": r.setDate(r.getDate() - ((r.getDay() - weekStartsOn + 7) % 7)); r.setHours(0, 0, 0, 0); break;
    case "d": r.setHours(0, 0, 0, 0); break;
    case "h": r.setMinutes(0, 0, 0); break;
    case "m": r.setSeconds(0, 0); break;
    case "s": r.setMilliseconds(0); break;
  }
  return r;
}

function endOf(d: Date, unit: Unit, weekStartsOn: 0 | 1) {
  return new Date(add(startOf(d, unit, weekStartsOn), 1, unit).getTime() - 1);
}

/**
 * Parse date math like Grafana and Elasticsearch: `now`, `now-1d`, `now+3h`, `now/d` (start of
 * today), `now-1d/d` (yesterday), `now/w`, `now-1M/M` (last month). Units: s m h d w M y.
 * ISO dates (`2026-06-01`, `2026-06-01T09:00`) also work, optionally followed by `||` and math
 * (`2026-06-01||+1M/d`). Returns null when the expression is invalid.
 */
export function parseRelativeDate(expr: string, { now = new Date(), roundUp = false, weekStartsOn = 1 }: RelativeDateOptions = {}): Date | null {
  const s = expr.trim();
  if (!s) return null;
  let base: Date;
  let rest: string;
  if (s.startsWith("now")) {
    base = new Date(now);
    rest = s.slice(3);
  } else {
    const [anchor, math = ""] = s.split("||");
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(anchor!.trim());
    let d = dateOnly ? new Date(`${anchor!.trim()}T00:00:00`) : new Date(anchor!.trim());
    if (Number.isNaN(d.getTime())) return null;
    // A bare date as the end of a range means the whole day.
    if (dateOnly && roundUp && !math.trim()) d = endOf(d, "d", weekStartsOn);
    base = d;
    rest = math;
  }
  const re = /([+-])(\d+)([smhdwMy])|\/([smhdwMy])/gy;
  let pos = 0;
  let out = base;
  rest = rest.replace(/\s+/g, "");
  while (pos < rest.length) {
    re.lastIndex = pos;
    const m = re.exec(rest);
    if (!m) return null;
    pos = re.lastIndex;
    if (m[4]) out = roundUp ? endOf(out, m[4] as Unit, weekStartsOn) : startOf(out, m[4] as Unit, weekStartsOn);
    else out = add(out, (m[1] === "-" ? -1 : 1) * Number(m[2]), m[3] as Unit);
  }
  return out;
}

/** True when `expr` is valid date math or an ISO date. */
export const isRelativeDate = (expr: string) => parseRelativeDate(expr) !== null;

export type RelativeRange = { from: string; to: string };

/** Resolve a relative range. `to` rounds up, so `now-1w/w` → `now-1w/w` covers the whole of last week. */
export function resolveRelativeRange(range: RelativeRange, options: Omit<RelativeDateOptions, "roundUp"> = {}): { from: Date; to: Date } | null {
  const from = parseRelativeDate(range.from, options);
  const to = parseRelativeDate(range.to, { ...options, roundUp: true });
  return from && to ? { from, to } : null;
}

/** "now-3d" → "3 days ago", "now/d" → "Start of today". Falls back to the expression. */
export function describeRelativeDate(expr: string) {
  const s = expr.trim();
  if (s === "now") return "Now";
  const m = /^now(?:([+-])(\d+)([smhdwMy]))?(?:\/([smhdwMy]))?$/.exec(s);
  if (!m) return s;
  const [, sign, n, unit, round] = m;
  const amount = n ? `${n} ${UNITS[unit as Unit]}${n === "1" ? "" : "s"} ${sign === "-" ? "ago" : "from now"}` : "";
  if (!round) return amount ? amount.charAt(0).toUpperCase() + amount.slice(1) : s;
  const unitName = UNITS[round as Unit];
  if (!n) return `This ${unitName}`;
  if (n === "1" && unit === round && sign === "-") return round === "d" ? "Yesterday" : `Last ${unitName}`;
  return `${unitName.charAt(0).toUpperCase() + unitName.slice(1)} of ${amount}`;
}

export type RelativePreset = { label: string; from: string; to: string };

/** Quick-selects grouped the way most analytics tools show them. */
export const relativePresets: RelativePreset[] = [
  { label: "Last 15 minutes", from: "now-15m", to: "now" },
  { label: "Last hour", from: "now-1h", to: "now" },
  { label: "Last 24 hours", from: "now-24h", to: "now" },
  { label: "Today", from: "now/d", to: "now/d" },
  { label: "Yesterday", from: "now-1d/d", to: "now-1d/d" },
  { label: "Last 7 days", from: "now-6d/d", to: "now/d" },
  { label: "Last 30 days", from: "now-29d/d", to: "now/d" },
  { label: "This week", from: "now/w", to: "now/w" },
  { label: "Last week", from: "now-1w/w", to: "now-1w/w" },
  { label: "This month", from: "now/M", to: "now/M" },
  { label: "Last month", from: "now-1M/M", to: "now-1M/M" },
  { label: "This year", from: "now/y", to: "now/y" },
];

/* ================================================================== picker */

export type RelativeDateRangeValue = {
  from: Date;
  to: Date;
  /** The expressions, when the range is relative. Store these to keep "Last week" meaning last week. */
  relative?: RelativeRange;
  /** The quick-select label, when one was used. */
  label?: string;
};

export type RelativeDateRangePickerProps = {
  /** Controlled value. Pass `relative` to keep it relative; `from`/`to` are re-resolved from it. */
  value?: RelativeDateRangeValue | RelativeRange;
  defaultValue?: RelativeDateRangeValue | RelativeRange;
  onValueChange?: (value: RelativeDateRangeValue) => void;
  presets?: RelativePreset[];
  placeholder?: string;
  locale?: string;
  weekStartsOn?: 0 | 1;
  /** Reference time for resolving expressions (handy for tests). */
  now?: Date;
  className?: string;
};

const isExpr = (v: unknown): v is RelativeRange => !!v && typeof (v as RelativeRange).from === "string";

function toValue(v: RelativeDateRangeValue | RelativeRange | undefined, presets: RelativePreset[], opts: Omit<RelativeDateOptions, "roundUp">): RelativeDateRangeValue | undefined {
  if (!v) return undefined;
  const rel = isExpr(v) ? v : v.relative;
  if (rel) {
    const r = resolveRelativeRange(rel, opts);
    if (!r) return undefined;
    const label = (isExpr(v) ? undefined : v.label) ?? presets.find((p) => p.from === rel.from && p.to === rel.to)?.label;
    return { ...r, relative: rel, label };
  }
  return v as RelativeDateRangeValue;
}

/**
 * Date range picker with relative quick-selects (Last 24 hours, Yesterday, Last week…), date-math
 * inputs (`now-1d/d`, `now/w`) and a calendar for absolute ranges.
 */
export function RelativeDateRangePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  presets = relativePresets,
  placeholder = "Select a time range",
  locale: localeProp,
  weekStartsOn = 1,
  now,
  className,
}: RelativeDateRangePickerProps) {
  const lc = useLocale();
  const locale = localeProp ?? lc.locale;
  const opts = { now, weekStartsOn };
  // Relative ranges depend on the viewer's clock and time zone, so resolve them only in the browser.
  // The server renders the preset label (or the placeholder) and the dates fill in after mount.
  const mounted = useMounted();
  const [internal, setInternal] = React.useState<RelativeDateRangeValue | RelativeRange | undefined>(defaultValue);
  const raw = valueProp !== undefined ? valueProp : internal;
  const value = mounted ? toValue(raw, presets, opts) : undefined;
  const pendingLabel = !mounted && raw ? (isExpr(raw) ? presets.find((p) => p.from === raw.from && p.to === raw.to)?.label : raw.label) : undefined;
  const [open, setOpen] = React.useState(false);
  const [fromText, setFromText] = React.useState("");
  const [toText, setToText] = React.useState("");
  const [calendar, setCalendar] = React.useState<DateRange>({});

  React.useEffect(() => {
    if (!open) return;
    setFromText(value?.relative?.from ?? (value ? isoDate(value.from) : "now-7d/d"));
    setToText(value?.relative?.to ?? (value ? isoDate(value.to) : "now/d"));
    setCalendar(value ? { from: value.from, to: value.to } : {});
    // Reset the inputs each time the popover opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const commit = (next: RelativeDateRangeValue) => {
    if (valueProp === undefined) setInternal(next);
    onValueChange?.(next);
    setOpen(false);
  };

  const fromParsed = parseRelativeDate(fromText, opts);
  const toParsed = parseRelativeDate(toText, { ...opts, roundUp: true });
  const order = fromParsed && toParsed && fromParsed > toParsed;
  const canApply = !!fromParsed && !!toParsed && !order;
  const applyText = () => {
    if (!canApply) return;
    const rel = { from: fromText.trim(), to: toText.trim() };
    const relative = rel.from.startsWith("now") || rel.to.startsWith("now") ? rel : undefined;
    commit({ from: fromParsed!, to: toParsed!, relative, label: presets.find((p) => p.from === rel.from && p.to === rel.to)?.label });
  };

  const fmtDate = (d: Date, withTime: boolean) =>
    new Intl.DateTimeFormat(locale, withTime ? { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" } : { day: "numeric", month: "short", year: "numeric" }).format(d);
  const hasTime = (d: Date) => d.getHours() !== 0 || d.getMinutes() !== 0;
  const isEndOfDay = (d: Date) => d.getHours() === 23 && d.getMinutes() === 59;
  const span = (f: Date, t: Date) => {
    if (f.toDateString() === t.toDateString() && !hasTime(f) && isEndOfDay(t)) return fmtDate(f, false);
    const timed = (hasTime(f) && !isEndOfDay(f)) || (hasTime(t) && !isEndOfDay(t));
    return `${fmtDate(f, timed)} – ${fmtDate(t, timed)}`;
  };

  const activePreset = value?.label;
  const ids = React.useId();

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        className={cn(
          "flex h-11 w-full min-w-0 items-center gap-2.5 rounded-xl border border-border bg-background px-3.5 text-start text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-accent focus-visible:shadow-[0_0_0_4px_var(--kn-ring)] data-[state=open]:border-accent",
          className,
        )}
      >
        <ClockIcon size={16} className="shrink-0 text-subtle" aria-hidden />
        {value ? (
          <span className="flex min-w-0 items-baseline gap-2">
            {value.label && <span className="shrink-0 font-medium">{value.label}</span>}
            <span className={cn("truncate", value.label ? "text-xs text-subtle" : "")}>{span(value.from, value.to)}</span>
          </span>
        ) : pendingLabel ? (
          <span className="font-medium">{pendingLabel}</span>
        ) : (
          <span className="text-subtle">{placeholder}</span>
        )}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 flex max-h-[min(640px,var(--radix-popover-content-available-height))] max-w-[calc(100vw-24px)] flex-col overflow-y-auto rounded-2xl border border-border-strong bg-surface-raised shadow-overlay data-[state=open]:animate-[kn-pop_0.16s_ease-out] sm:flex-row"
        >
          <div className="flex shrink-0 flex-col border-b border-border p-2 sm:w-44 sm:border-b-0 sm:border-e" role="group" aria-label="Quick ranges">
            <span className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-widest text-subtle">Quick ranges</span>
            <div className="flex gap-1 overflow-x-auto sm:flex-col sm:overflow-visible">
              {presets.map((p) => {
                const on = activePreset === p.label;
                return (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      const r = resolveRelativeRange(p, opts);
                      if (r) commit({ ...r, relative: { from: p.from, to: p.to }, label: p.label });
                    }}
                    className={cn(
                      "flex shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-start text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                      on ? "bg-accent-soft text-foreground" : "text-muted hover:bg-surface-overlay hover:text-foreground",
                    )}
                  >
                    {p.label}
                    {on && <CheckIcon size={13} aria-hidden className="text-accent max-sm:hidden" />}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-4 p-4">
            <form
              className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
              onSubmit={(e) => {
                e.preventDefault();
                applyText();
              }}
            >
              {(
                [
                  ["From", fromText, setFromText, fromParsed, `${ids}-from`],
                  ["To", toText, setToText, toParsed, `${ids}-to`],
                ] as const
              ).map(([lbl, text, setText, parsed, id]) => (
                <div key={lbl} className="flex min-w-0 flex-col gap-1">
                  <label htmlFor={id} className="text-xs font-medium text-muted">
                    {lbl}
                  </label>
                  <input
                    id={id}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    spellCheck={false}
                    autoComplete="off"
                    aria-invalid={!parsed || undefined}
                    aria-describedby={`${id}-hint`}
                    className={cn(
                      "h-9 w-full rounded-lg border bg-background px-2.5 font-mono text-[13px] outline-none transition-[border-color,box-shadow] focus:shadow-[0_0_0_3px_var(--kn-ring)]",
                      parsed ? "border-border focus:border-accent" : "border-danger/60",
                    )}
                  />
                  <span id={`${id}-hint`} className={cn("truncate text-[11px]", parsed ? "text-subtle" : "text-danger")}>
                    {parsed ? `${describeRelativeDate(text) !== text.trim() ? `${describeRelativeDate(text)} · ` : ""}${fmtDate(parsed, true)}` : "Try now-1d/d or 2026-06-01"}
                  </span>
                </div>
              ))}
              <button
                type="submit"
                disabled={!canApply}
                className="mb-[19px] h-9 rounded-lg bg-accent px-3.5 text-sm font-semibold text-accent-foreground transition hover:brightness-105 disabled:opacity-40"
              >
                Apply
              </button>
              {order && (
                <span role="alert" className="text-xs text-danger sm:col-span-3">
                  The start is after the end.
                </span>
              )}
            </form>
            <div className="border-t border-border pt-4">
              <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
                <CalendarIcon size={13} aria-hidden /> Or pick dates
              </span>
              <Calendar
                mode="range"
                selected={calendar}
                weekStartsOn={weekStartsOn}
                locale={locale}
                defaultMonth={value?.from}
                onSelect={(r) => {
                  setCalendar(r);
                  if (r.from) setFromText(isoDate(r.from));
                  if (r.to) {
                    setToText(isoDate(r.to));
                    const to = new Date(r.to);
                    to.setHours(23, 59, 59, 999);
                    setTimeout(() => commit({ from: r.from!, to }), 150);
                  }
                }}
              />
            </div>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
