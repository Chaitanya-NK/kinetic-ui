"use client";

import * as React from "react";
import { cn, useMounted } from "@kineticui/core";
import { ExternalLinkIcon, HistoryIcon } from "@kineticui/icons";
import { Badge, type BadgeProps } from "./badge";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

/**
 * Ready-made cell renderers for DataTable (or any table). Each returns a `(row) => ReactNode`
 * you pass as a column's `cell`:
 *
 *   { key: "site", header: "Site", cell: cells.link({ href: (r) => r.url }) }
 */

type Get<T, V> = (row: T) => V;

/* ------------------------------------------------------------------ link */

export type LinkCellOptions<T> = {
  href: Get<T, string | null | undefined>;
  /** Text to show. Defaults to the href without its protocol. */
  label?: Get<T, React.ReactNode>;
  /** Open in a new tab. Defaults to true for absolute URLs. */
  external?: boolean;
};

function LinkCell({ href, label, external }: { href?: string | null; label?: React.ReactNode; external?: boolean }) {
  if (!href) return <span className="text-subtle">—</span>;
  const ext = external ?? /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      onClick={(e) => e.stopPropagation()}
      {...(ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="inline-flex max-w-full items-center gap-1 font-medium text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent"
    >
      <span className="truncate">{label ?? href.replace(/^https?:\/\/(www\.)?/, "")}</span>
      {ext && <ExternalLinkIcon size={12} aria-hidden className="shrink-0 opacity-70" />}
      {ext && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/* ------------------------------------------------------------------ image */

export type ImageCellOptions<T> = {
  src: Get<T, string | null | undefined>;
  alt: Get<T, string>;
  /** Thumbnail size in px. Default 36. */
  size?: number;
  shape?: "rounded" | "circle" | "square";
  /** Click to view full size. Default true. */
  preview?: boolean;
  /** Text beside the thumbnail, e.g. a product name. */
  caption?: Get<T, React.ReactNode>;
};

function ImageCell({ src, alt, size = 36, shape = "rounded", preview = true, caption }: { src?: string | null; alt: string; size?: number; shape?: ImageCellOptions<unknown>["shape"]; preview?: boolean; caption?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const radius = shape === "circle" ? "rounded-full" : shape === "square" ? "rounded-none" : "rounded-lg";
  const thumb = src ? (
    <img src={src} alt={preview ? "" : alt} width={size} height={size} loading="lazy" className={cn("shrink-0 object-cover bg-surface-overlay", radius)} style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden className={cn("shrink-0 bg-surface-overlay", radius)} style={{ width: size, height: size }} />
  );
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      {src && preview ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          aria-label={`View ${alt}`}
          className={cn("shrink-0 outline-none ring-offset-2 ring-offset-surface transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring", radius)}
        >
          {thumb}
        </button>
      ) : (
        thumb
      )}
      {caption != null && <span className="truncate">{caption}</span>}
      {src && preview && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent size="lg" className="p-3" onClick={(e) => e.stopPropagation()}>
            <DialogTitle className="sr-only">{alt}</DialogTitle>
            <img src={src} alt={alt} className="max-h-[75vh] w-full rounded-xl object-contain" />
          </DialogContent>
        </Dialog>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ popup */

export type PopupCellOptions<T> = {
  /** What the cell shows; clicking it opens the popup. */
  trigger: Get<T, React.ReactNode>;
  /** The popup's content. */
  content: Get<T, React.ReactNode>;
  /** Accessible name for the trigger. Start it with the visible text (e.g. "View note for Orbit lamp"). */
  label?: Get<T, string>;
  width?: number;
};

function PopupCell({ trigger, content, label, width = 280 }: { trigger: React.ReactNode; content: React.ReactNode; label?: string; width?: number }) {
  return (
    <Popover>
      <PopoverTrigger
        onClick={(e) => e.stopPropagation()}
        aria-label={label}
        className="inline-flex max-w-full items-center gap-1 rounded-md text-start underline decoration-dotted decoration-subtle underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {trigger}
      </PopoverTrigger>
      <PopoverContent align="start" style={{ width }} onClick={(e) => e.stopPropagation()} className="text-sm">
        {content}
      </PopoverContent>
    </Popover>
  );
}

/* ------------------------------------------------------------------ date */

export type DateCellOptions<T> = {
  /** Defaults to row[key] via the column accessor; pass to read another field. */
  value: Get<T, Date | string | number | null | undefined>;
  /** "relative" (3h ago), "date", "datetime" or "time". Default "date". */
  format?: "relative" | "date" | "datetime" | "time";
  locale?: string;
};

const toDate = (v: Date | string | number | null | undefined) => (v == null || v === "" ? null : v instanceof Date ? v : new Date(v));

/** "3 hours ago", "in 2 days", "yesterday", using Intl. */
export function formatRelative(d: Date, locale?: string, now = Date.now()) {
  const diff = (d.getTime() - now) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, s] of units) if (Math.abs(diff) >= s || unit === "second") return rtf.format(Math.round(diff / s), unit);
  return "";
}

/**
 * Dates depend on the viewer's clock and time zone, which the server doesn't know. The first render
 * (server and hydration) formats in UTC so both match; after mount it switches to local time, and
 * relative text ("3 hours ago") appears.
 */
function useClientTZ() {
  const mounted = useMounted();
  return mounted ? undefined : "UTC";
}

function Ago({ d, locale }: { d: Date; locale?: string }) {
  const tz = useClientTZ();
  return <>{tz ? d.toLocaleDateString(locale, { dateStyle: "medium", timeZone: tz }) : formatRelative(d, locale)}</>;
}

function DateCell({ value, format = "date", locale }: { value: Date | string | number | null | undefined; format?: DateCellOptions<unknown>["format"]; locale?: string }) {
  const timeZone = useClientTZ();
  const d = toDate(value);
  if (!d || Number.isNaN(d.getTime())) return <span className="text-subtle">—</span>;
  const full = d.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short", timeZone });
  const shown =
    format === "relative" ? <Ago d={d} locale={locale} />
    : format === "datetime" ? full
    : format === "time" ? d.toLocaleTimeString(locale, { timeStyle: "short", timeZone })
    : d.toLocaleDateString(locale, { dateStyle: "medium", timeZone });
  return (
    <time dateTime={d.toISOString()} title={full} className="whitespace-nowrap tabular-nums">
      {shown}
    </time>
  );
}

/* ------------------------------------------------------------------ history */

export type HistoryEntry = { at: Date | string | number; label: React.ReactNode; by?: string; detail?: React.ReactNode };

export type HistoryCellOptions<T> = {
  entries: Get<T, HistoryEntry[]>;
  locale?: string;
  /** Popup title. Default "History". */
  title?: string;
};

function HistoryCell({ entries, locale, title = "History" }: { entries: HistoryEntry[]; locale?: string; title?: string }) {
  const timeZone = useClientTZ();
  if (!entries.length) return <span className="text-subtle">—</span>;
  const sorted = [...entries].sort((a, b) => toDate(b.at)!.getTime() - toDate(a.at)!.getTime());
  const latest = sorted[0]!;
  return (
    <Popover>
      <PopoverTrigger
        onClick={(e) => e.stopPropagation()}
        className="group inline-flex max-w-full items-center gap-2 rounded-md text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <HistoryIcon size={14} aria-hidden className="shrink-0 text-subtle group-hover:text-foreground" />
        <span className="min-w-0">
          <span className="block truncate">{latest.label}</span>
          <span className="block text-xs text-subtle">
            <Ago d={toDate(latest.at)!} locale={locale} />
            {sorted.length > 1 ? ` · ${sorted.length} changes` : ""}
          </span>
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-0" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-subtle">{title}</div>
        <ol className="max-h-72 overflow-y-auto px-4 py-3">
          {sorted.map((e, i) => {
            const d = toDate(e.at)!;
            return (
              <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
                {i < sorted.length - 1 && <span aria-hidden className="absolute inset-s-[5px] top-4 h-full w-px bg-border" />}
                <span aria-hidden className={cn("mt-1.5 size-[11px] shrink-0 rounded-full border-2", i === 0 ? "border-accent bg-accent" : "border-border-strong bg-surface")} />
                <span className="min-w-0 text-sm">
                  <span className="block text-foreground">{e.label}</span>
                  {e.detail && <span className="block text-muted">{e.detail}</span>}
                  <span className="block text-xs text-subtle">
                    <time dateTime={d.toISOString()} title={d.toLocaleString(locale, { timeZone })}><Ago d={d} locale={locale} /></time>
                    {e.by ? ` · ${e.by}` : ""}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </PopoverContent>
    </Popover>
  );
}

/* ------------------------------------------------------------------ badge and tags */

export type BadgeCellOptions<T> = {
  value: Get<T, string | null | undefined>;
  /** Badge variant per value, e.g. { active: "success", paused: "warning" }. */
  tones?: Record<string, BadgeProps["variant"]>;
  dot?: boolean;
  /** Display text per value. Defaults to the value with its first letter capitalised. */
  labels?: Record<string, React.ReactNode>;
};

export type TagsCellOptions<T> = {
  value: Get<T, string[] | null | undefined>;
  /** Show this many, then "+N". Default 3. */
  max?: number;
};

/* ------------------------------------------------------------------ helpers */

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const cells = {
  link: <T,>(o: LinkCellOptions<T>) => (row: T) => <LinkCell href={o.href(row)} label={o.label?.(row)} external={o.external} />,
  image: <T,>(o: ImageCellOptions<T>) => (row: T) => <ImageCell src={o.src(row)} alt={o.alt(row)} size={o.size} shape={o.shape} preview={o.preview} caption={o.caption?.(row)} />,
  popup: <T,>(o: PopupCellOptions<T>) => (row: T) => <PopupCell trigger={o.trigger(row)} content={o.content(row)} label={o.label?.(row)} width={o.width} />,
  date: <T,>(o: DateCellOptions<T>) => (row: T) => <DateCell value={o.value(row)} format={o.format} locale={o.locale} />,
  history: <T,>(o: HistoryCellOptions<T>) => (row: T) => <HistoryCell entries={o.entries(row)} locale={o.locale} title={o.title} />,
  badge: <T,>(o: BadgeCellOptions<T>) => (row: T) => {
    const v = o.value(row);
    if (!v) return <span className="text-subtle">—</span>;
    return (
      <Badge variant={o.tones?.[v] ?? "neutral"} dot={o.dot} size="sm">
        {o.labels?.[v] ?? cap(v)}
      </Badge>
    );
  },
  tags: <T,>(o: TagsCellOptions<T>) => (row: T) => {
    const tags = o.value(row) ?? [];
    const max = o.max ?? 3;
    if (!tags.length) return <span className="text-subtle">—</span>;
    return (
      <span className="inline-flex flex-wrap gap-1">
        {tags.slice(0, max).map((t) => (
          <span key={t} className="rounded-md border border-border bg-surface-overlay px-1.5 py-0.5 text-xs text-muted">
            {t}
          </span>
        ))}
        {tags.length > max && (
          <span className="rounded-md px-1.5 py-0.5 text-xs text-subtle" title={tags.slice(max).join(", ")}>
            +{tags.length - max}
          </span>
        )}
      </span>
    );
  },
};

export { LinkCell, ImageCell, PopupCell, DateCell, HistoryCell };
