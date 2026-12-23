"use client";

import * as React from "react";
import { cn, useControllableState } from "@kineticui/core";

/**
 * Mask tokens: 9 = digit, a = letter, * = letter or digit. Everything else is a literal that's
 * inserted for you, e.g. "(999) 999-9999" or "99/99/9999". Escape a token character with a
 * backslash to make it literal: "+\\91 99999 99999" for an Indian number.
 */
const tokens: Record<string, RegExp> = { "9": /\d/, a: /[a-z]/i, "*": /[a-z\d]/i };

type Slot = { token: RegExp } | { literal: string };

/** Split a mask into token and literal slots, honouring backslash escapes. */
export function parseMask(mask: string): Slot[] {
  const out: Slot[] = [];
  for (let i = 0; i < mask.length; i++) {
    const c = mask[i]!;
    if (c === "\\" && i + 1 < mask.length) out.push({ literal: mask[++i]! });
    else out.push(tokens[c] ? { token: tokens[c]! } : { literal: c });
  }
  return out;
}

/** The mask as users see it, with escapes removed and slots shown as `slotChar`. */
export function maskPlaceholder(mask: string, slotChar = "_") {
  return parseMask(mask).map((s) => ("literal" in s ? s.literal : slotChar)).join("");
}

/** Apply a mask to input. Returns the formatted value and the raw characters that fit the slots. */
export function applyMask(input: string, mask: string) {
  const slots = parseMask(mask);
  // A fixed prefix (like "+91 ") is never user input: strip it, so digits inside it aren't
  // mistaken for typed characters.
  let prefix = "";
  for (const s of slots) {
    if ("literal" in s) prefix += s.literal;
    else break;
  }
  let rest = input;
  if (prefix && rest.startsWith(prefix)) rest = rest.slice(prefix.length);
  else if (prefix && prefix.startsWith(rest)) rest = "";
  const chars = rest.split("");
  let out = "";
  let raw = "";
  let ci = 0;
  for (let si = 0; si < slots.length && (ci < chars.length || si < prefix.length); si++) {
    const s = slots[si]!;
    if ("literal" in s) {
      if (si >= prefix.length && ci >= chars.length) break;
      out += s.literal;
      if (si >= prefix.length && chars[ci] === s.literal) ci++;
      continue;
    }
    // Skip characters that don't fit this slot.
    while (ci < chars.length && !s.token.test(chars[ci]!)) ci++;
    if (ci >= chars.length) break;
    out += chars[ci];
    raw += chars[ci];
    ci++;
  }
  return { value: raw ? out : "", raw };
}

/** Ready-made masks. */
export const masks = {
  phoneIN: "+\\91 99999 99999",
  phoneUS: "(999) 999-9999",
  card: "9999 9999 9999 9999",
  expiry: "99/99",
  date: "99/99/9999",
  time: "99:99",
  pin: "999 999",
  pan: "aaaaa9999a",
} as const;

export type MaskInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> & {
  /** 9 digit, a letter, * either; other characters are literals. See `masks`. */
  mask: string;
  value?: string;
  defaultValue?: string;
  /** Called with the formatted value and the raw characters. */
  onValueChange?: (value: string, raw: string) => void;
  /** Character shown for unfilled slots in the placeholder. Default "_". */
  slotChar?: string;
  invalid?: boolean;
  /** Upper-case letters as they're typed. */
  uppercase?: boolean;
};

/** A text field that formats as you type: phone numbers, cards, dates, IDs. */
export const MaskInput = React.forwardRef<HTMLInputElement, MaskInputProps>(
  ({ mask, value: valueProp, defaultValue = "", onValueChange, slotChar = "_", invalid, uppercase, placeholder, className, inputMode, ...props }, ref) => {
    const [value, setValue] = useControllableState({ value: valueProp, defaultValue: applyMask(defaultValue, mask).value });
    const allDigits = !/[a*]/.test(mask);
    const complete = value.length === parseMask(mask).length;
    return (
      <input
        ref={ref}
        value={value}
        inputMode={inputMode ?? (allDigits ? "numeric" : undefined)}
        placeholder={placeholder ?? maskPlaceholder(mask, slotChar)}
        aria-invalid={invalid || undefined}
        data-complete={complete || undefined}
        onChange={(e) => {
          let input = e.target.value;
          if (uppercase) input = input.toUpperCase();
          // Deleting a literal: drop the literal and the slot before it.
          const deleting = input.length < value.length;
          let next = applyMask(input, mask);
          if (deleting && next.value === value) next = applyMask(next.raw.slice(0, -1), mask);
          // Don't leave a trailing literal after deleting.
          if (deleting) next = { ...next, value: next.value.replace(/[^a-z\d]+$/i, "") };
          setValue(next.value);
          onValueChange?.(next.value, next.raw);
        }}
        className={cn(
          "h-11 w-full rounded-xl border border-border bg-background px-3.5 font-mono text-sm tracking-wide text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-subtle",
          "focus:border-accent focus:shadow-[0_0_0_4px_var(--kn-ring)] disabled:opacity-50",
          invalid && "border-danger",
          className,
        )}
        {...props}
      />
    );
  },
);
MaskInput.displayName = "MaskInput";
