"use client";

import * as React from "react";
import { cn } from "@kineticui/core";

export type FileButtonProps = {
  /** Receives the chosen files. */
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** Render prop: call `open()` from your own button. */
  children: (api: { open: () => void }) => React.ReactNode;
};

/** Opens the system file picker from any button you render. */
export function FileButton({ onFiles, accept, multiple, disabled, children }: FileButtonProps) {
  const ref = React.useRef<HTMLInputElement>(null);
  return (
    <>
      {children({ open: () => !disabled && ref.current?.click() })}
      <input
        ref={ref}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />
    </>
  );
}

const fmtSize = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);

export type FileInputProps = {
  value?: File[];
  onValueChange?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  placeholder?: string;
  /** Show a clear button when files are chosen. Default true. */
  clearable?: boolean;
  /** Reject files over this many bytes (they're reported through onReject). */
  maxSize?: number;
  onReject?: (files: File[]) => void;
  disabled?: boolean;
  invalid?: boolean;
  icon?: React.ReactNode;
  className?: string;
  id?: string;
  "aria-label"?: string;
};

/** A form field that shows the chosen file names, like a text input. For drag and drop use FileDropzone. */
export function FileInput({ value: valueProp, onValueChange, accept, multiple, placeholder = "Choose a file", clearable = true, maxSize, onReject, disabled, invalid, icon, className, id, "aria-label": ariaLabel }: FileInputProps) {
  const [own, setOwn] = React.useState<File[]>([]);
  const files = valueProp ?? own;
  const set = (f: File[]) => {
    if (valueProp === undefined) setOwn(f);
    onValueChange?.(f);
  };
  const label = files.length === 0 ? placeholder : files.length === 1 ? files[0]!.name : `${files.length} files`;
  return (
    <FileButton
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      onFiles={(chosen) => {
        const tooBig = maxSize ? chosen.filter((f) => f.size > maxSize) : [];
        if (tooBig.length) onReject?.(tooBig);
        set(chosen.filter((f) => !tooBig.includes(f)));
      }}
    >
      {({ open }) => (
        <div
          className={cn(
            "flex h-11 w-full items-center gap-2.5 rounded-xl border bg-background ps-1.5 pe-2 text-sm transition-[border-color,box-shadow] focus-within:border-accent focus-within:shadow-[0_0_0_4px_var(--kn-ring)]",
            invalid ? "border-danger" : "border-border",
            disabled && "opacity-50",
            className,
          )}
        >
          <button
            id={id}
            type="button"
            disabled={disabled}
            onClick={open}
            aria-label={ariaLabel ? `${ariaLabel}: ${label}` : undefined}
            className="flex h-8 min-w-0 flex-1 items-center gap-2.5 rounded-[9px] ps-2 text-start outline-none"
          >
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface-raised text-subtle [&_svg]:size-4">
              {icon ?? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.4 11.1l-9.2 9.2a6 6 0 01-8.5-8.5l9.2-9.2a4 4 0 015.7 5.7l-9.2 9.2a2 2 0 01-2.8-2.8l8.5-8.5" />
                </svg>
              )}
            </span>
            <span className={cn("truncate", files.length ? "text-foreground" : "text-subtle")}>{label}</span>
            {files.length === 1 && <span className="shrink-0 font-mono text-xs text-subtle">{fmtSize(files[0]!.size)}</span>}
          </button>
          {clearable && files.length > 0 && !disabled ? (
            <button type="button" aria-label="Clear files" onClick={() => set([])} className="grid size-7 shrink-0 place-items-center rounded-lg text-subtle hover:bg-surface-raised hover:text-foreground">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <span aria-hidden className="shrink-0 rounded-md border border-border px-2 py-1 text-xs text-muted">
              Browse
            </span>
          )}
        </div>
      )}
    </FileButton>
  );
}
