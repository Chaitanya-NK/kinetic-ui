import * as React from "react";

export type FormatNumberOptions = {
  /** decimal (default), currency, percent (0.42 → 42%), compact (12,400 → 12.4K), unit. */
  format?: "decimal" | "currency" | "percent" | "compact" | "unit";
  /** For currency, e.g. "INR", "USD". Default "USD". */
  currency?: string;
  /** For unit, e.g. "kilobyte", "kilometer-per-hour". */
  unit?: string;
  /** Default: the browser's locale. "en-IN" groups as 1,25,000. */
  locale?: string;
  /** Fixed decimal places. */
  decimals?: number;
  /** Show + for positive numbers (for changes). */
  signed?: boolean;
  prefix?: string;
  suffix?: string;
};

/** Format a number with Intl: currency, percent, compact, units, Indian grouping, signs. */
export function formatNumber(value: number, { format = "decimal", currency = "USD", unit, locale, decimals, signed, prefix = "", suffix = "" }: FormatNumberOptions = {}) {
  if (!Number.isFinite(value)) return "—";
  const opts: Intl.NumberFormatOptions = {
    style: format === "compact" ? "decimal" : format,
    notation: format === "compact" ? "compact" : undefined,
    currency: format === "currency" ? currency : undefined,
    unit: format === "unit" ? unit : undefined,
    signDisplay: signed ? "exceptZero" : undefined,
  };
  if (decimals !== undefined) {
    opts.minimumFractionDigits = decimals;
    opts.maximumFractionDigits = decimals;
  } else if (format === "compact") opts.maximumFractionDigits = 1;
  return `${prefix}${new Intl.NumberFormat(locale, opts).format(value)}${suffix}`;
}

export type NumberFormatterProps = FormatNumberOptions & {
  value: number;
  className?: string;
  /** Colour positive green and negative red (with `signed`). */
  colored?: boolean;
};

/** Renders a formatted number in tabular figures. See formatNumber for the options. */
export function NumberFormatter({ value, className, colored, ...opts }: NumberFormatterProps) {
  const tone = colored ? (value > 0 ? "text-success" : value < 0 ? "text-danger" : "text-muted") : "";
  return <span className={["tabular-nums", tone, className].filter(Boolean).join(" ")}>{formatNumber(value, opts)}</span>;
}
