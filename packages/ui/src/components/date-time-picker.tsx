"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn, useControllableState, useMounted } from "@kineticui/core";
import { CalendarIcon } from "@kineticui/icons";
import { Calendar } from "./calendar";
import { TimePicker, type TimeValue } from "./time-picker";
import { useLocale } from "./locale-provider";

export type DateTimePickerProps = {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  placeholder?: string;
  /** 12-hour clock with AM/PM. Default true. */
  hour12?: boolean;
  /** Minute increments. Default 5. */
  minuteStep?: number;
  /** Return true to disable a day. */
  disabled?: (date: Date) => boolean;
  /** Time used when a day is picked before a time. Default 09:00. */
  defaultTime?: TimeValue;
  locale?: string;
  weekStartsOn?: 0 | 1;
  /** Quick picks shown under the calendar. Pass [] to hide. */
  shortcuts?: { label: string; value: () => Date }[];
  className?: string;
  id?: string;
  /** Names the field for screen readers ("Meeting time: Thu, Jun 18…"). Or use a <label htmlFor={id}>. */
  "aria-label"?: string;
};

const at = (d: Date, t: TimeValue) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), t.hours, t.minutes);
const roundTo = (d: Date, step: number) => {
  const r = new Date(d);
  r.setSeconds(0, 0);
  r.setMinutes(Math.ceil(r.getMinutes() / step) * step);
  return r;
};

const defaultShortcuts = (step: number) => [
  { label: "Now", value: () => roundTo(new Date(), step) },
  { label: "In 1 hour", value: () => roundTo(new Date(Date.now() + 3_600_000), step) },
  {
    label: "Tomorrow 9 AM",
    value: () => {
      const d = new Date();
      return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 9, 0);
    },
  },
  {
    label: "Next Monday",
    value: () => {
      const d = new Date();
      return new Date(d.getFullYear(), d.getMonth(), d.getDate() + (((8 - d.getDay()) % 7) || 7), 9, 0);
    },
  },
];

/** Pick a day and a time in one popover: calendar on the left, time wheels on the right. */
export function DateTimePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  placeholder: placeholderProp,
  hour12: hour12Prop,
  minuteStep = 5,
  disabled,
  defaultTime = { hours: 9, minutes: 0 },
  locale: localeProp,
  weekStartsOn,
  shortcuts,
  className,
  id,
  "aria-label": ariaLabel,
}: DateTimePickerProps) {
  const lc = useLocale();
  const placeholder = placeholderProp ?? lc.t("pickDateTime");
  const hour12 = hour12Prop ?? lc.hour12;
  const locale = localeProp ?? lc.locale;
  const [value, setValue] = useControllableState<Date | null>({
    value: valueProp,
    defaultValue,
    onChange: (d) => d && onValueChange?.(d),
  });
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Date | null>(value);
  React.useEffect(() => {
    if (open) setDraft(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const time: TimeValue = draft ? { hours: draft.getHours(), minutes: draft.getMinutes() } : defaultTime;
  const quick = shortcuts ?? defaultShortcuts(minuteStep);

  // Format in UTC until mounted so the server and hydration render the same text, then local time.
  const timeZone = useMounted() ? undefined : "UTC";
  const label = (d: Date) =>
    new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12, timeZone }).format(d);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        id={id}
        className={cn(
          "flex h-11 w-full min-w-0 items-center gap-2.5 rounded-xl border border-border bg-background px-3.5 text-start text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-accent focus-visible:shadow-[0_0_0_4px_var(--kn-ring)] data-[state=open]:border-accent",
          className,
        )}
      >
        <CalendarIcon size={16} className="shrink-0 text-subtle" aria-hidden />
        {/* A prefix, not aria-label, so the accessible name still contains the visible text. */}
        {ariaLabel && <span className="sr-only">{ariaLabel}: </span>}
        <span className={cn("truncate", !value && "text-subtle")}>{value ? label(value) : placeholder}</span>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 max-h-[var(--radix-popover-content-available-height)] max-w-[calc(100vw-24px)] overflow-y-auto rounded-2xl border border-border-strong bg-surface-raised shadow-overlay data-[state=open]:animate-[kn-pop_0.16s_ease-out]"
        >
          <div className="flex flex-col sm:flex-row">
            <div className="p-4">
              <Calendar
                selected={draft ?? undefined}
                defaultMonth={draft ?? undefined}
                disabled={disabled}
                locale={locale}
                weekStartsOn={weekStartsOn}
                onSelect={(d) => setDraft(at(d, time))}
              />
            </div>
            <div className="flex flex-col items-center gap-3 border-t border-border p-4 sm:border-s sm:border-t-0">
              <span className="self-start font-mono text-[10px] uppercase tracking-widest text-subtle">Time</span>
              <TimePicker
                className="w-56"
                hour12={hour12}
                minuteStep={minuteStep}
                value={time}
                onValueChange={(t) => setDraft(at(draft ?? new Date(), t))}
              />
              <span aria-live="polite" className="font-display text-sm tabular-nums text-muted">
                {draft ? label(draft) : "No day picked"}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border px-4 py-3">
            {quick.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setDraft(s.value())}
                className="rounded-full border border-border-strong px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {s.label}
              </button>
            ))}
            <div className="ms-auto flex gap-2">
              <PopoverPrimitive.Close className="h-8 rounded-[9px] px-3 text-xs font-medium text-muted hover:bg-surface-overlay hover:text-foreground">Cancel</PopoverPrimitive.Close>
              <button
                type="button"
                disabled={!draft || !!(draft && disabled?.(draft))}
                onClick={() => {
                  if (!draft) return;
                  setValue(draft);
                  setOpen(false);
                }}
                className="h-8 rounded-[9px] bg-accent px-3.5 text-xs font-semibold text-accent-foreground transition hover:brightness-105 disabled:opacity-40"
              >
                Done
              </button>
            </div>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
