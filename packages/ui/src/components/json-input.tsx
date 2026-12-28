"use client";

import * as React from "react";
import { cn, useControllableState } from "@kineticui/core";

export type JsonInputProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the parsed value whenever the text is valid JSON. */
  onParsed?: (value: unknown) => void;
  /** Pretty-print when the field loses focus (if valid). Default true. */
  formatOnBlur?: boolean;
  /** Spaces per indent level. Default 2. */
  indent?: number;
  /** Message shown when invalid. Default: the parser's message. */
  validationError?: string;
  minRows?: number;
  maxRows?: number;
};

function parse(text: string): { ok: true; value: unknown } | { ok: false; error: string } {
  if (!text.trim()) return { ok: true, value: undefined };
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (e) {
    return { ok: false, error: (e as Error).message.replace(/^JSON\.parse: /, "") };
  }
}

/** A JSON editor field: validates as you type, formats on blur, Tab indents. */
export const JsonInput = React.forwardRef<HTMLTextAreaElement, JsonInputProps>(
  ({ value: valueProp, defaultValue = "", onValueChange, onParsed, formatOnBlur = true, indent = 2, validationError, minRows = 6, maxRows = 18, className, onBlur, id, ...props }, ref) => {
    const [value, setValue] = useControllableState({ value: valueProp, defaultValue, onChange: onValueChange });
    const [touched, setTouched] = React.useState(false);
    const result = parse(value);
    const autoId = React.useId();
    const fieldId = id ?? autoId;
    const lines = Math.min(maxRows, Math.max(minRows, value.split("\n").length));
    const showError = !result.ok && touched;

    // Report a valid starting value too, not just edits.
    React.useEffect(() => {
      const r = parse(value);
      if (r.ok && r.value !== undefined) onParsed?.(r.value);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const format = () => {
      if (result.ok && result.value !== undefined) setValue(JSON.stringify(result.value, null, indent));
    };

    return (
      <div className={cn("flex flex-col gap-1.5", className)}>
        <div className="relative">
          <textarea dir="ltr"
            ref={ref}
            id={fieldId}
            value={value}
            rows={lines}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            aria-invalid={showError || undefined}
            aria-describedby={`${fieldId}-status`}
            onChange={(e) => {
              setValue(e.target.value);
              const r = parse(e.target.value);
              if (r.ok) onParsed?.(r.value);
            }}
            onBlur={(e) => {
              setTouched(true);
              if (formatOnBlur) format();
              onBlur?.(e);
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab" && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                // Indent instead of leaving the field; Esc then Tab still moves focus on.
                const el = e.currentTarget;
                if (el.dataset.escaped === "1") return;
                e.preventDefault();
                const { selectionStart: s, selectionEnd: end } = el;
                const pad = " ".repeat(indent);
                const next = value.slice(0, s) + pad + value.slice(end);
                setValue(next);
                requestAnimationFrame(() => el.setSelectionRange(s + indent, s + indent));
              } else if (e.key === "Escape") {
                e.currentTarget.dataset.escaped = "1";
              } else {
                e.currentTarget.dataset.escaped = "";
              }
            }}
            className={cn(
              "w-full resize-y rounded-xl border bg-background px-3.5 py-3 font-mono text-[13px] leading-relaxed text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-subtle",
              "focus:shadow-[0_0_0_4px_var(--kn-ring)]",
              showError ? "border-danger focus:border-danger" : "border-border focus:border-accent",
            )}
            {...props}
          />
          <button
            type="button"
            onClick={format}
            disabled={!result.ok || result.value === undefined}
            className="absolute right-2 top-2 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:text-foreground disabled:opacity-0"
          >
            Format
          </button>
        </div>
        <p id={`${fieldId}-status`} aria-live="polite" className={cn("min-h-4 text-xs", showError ? "text-danger" : "text-subtle")}>
          {showError ? (validationError ?? `Invalid JSON: ${(result as { error: string }).error}`) : result.ok && result.value !== undefined ? "Valid JSON · Tab indents, Esc then Tab leaves" : ""}
        </p>
      </div>
    );
  },
);
JsonInput.displayName = "JsonInput";
