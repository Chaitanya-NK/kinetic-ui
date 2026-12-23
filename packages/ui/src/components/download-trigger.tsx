"use client";

import * as React from "react";
import { Slot } from "radix-ui";

export type DownloadData = string | Blob | object | (() => string | Blob | object | Promise<string | Blob | object>);

export type DownloadTriggerProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onError"> & {
  /** Text, a Blob, an object (saved as JSON), or a function returning one (sync or async). */
  data: DownloadData;
  fileName: string;
  /** Default: from the data (text/plain, application/json, or the Blob's type). */
  mimeType?: string;
  /** Merge onto your own button or link instead of rendering a button. */
  asChild?: boolean;
  onDownloaded?: (fileName: string) => void;
  onError?: (error: unknown) => void;
};

/** Save a file the page generates (CSV, JSON, text, a Blob) without a server round trip. */
export function downloadFile(data: string | Blob | object, fileName: string, mimeType?: string) {
  const blob = data instanceof Blob ? data : typeof data === "string" ? new Blob([data], { type: mimeType ?? "text/plain;charset=utf-8" }) : new Blob([JSON.stringify(data, null, 2)], { type: mimeType ?? "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** A button that downloads generated data. Use asChild to put the behaviour on your own Button. */
export const DownloadTrigger = React.forwardRef<HTMLButtonElement, DownloadTriggerProps>(({ data, fileName, mimeType, asChild, onDownloaded, onError, onClick, ...props }, ref) => {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : "button"}
      onClick={async (e: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        try {
          const value = typeof data === "function" ? await (data as () => unknown)() : data;
          downloadFile(value as string | Blob | object, fileName, mimeType);
          onDownloaded?.(fileName);
        } catch (err) {
          onError?.(err);
        }
      }}
      {...props}
    />
  );
});
DownloadTrigger.displayName = "DownloadTrigger";
