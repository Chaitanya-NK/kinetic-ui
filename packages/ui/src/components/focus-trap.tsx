"use client";

import * as React from "react";

const FOCUSABLE = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

export type FocusTrapProps = {
  children: React.ReactNode;
  /** Trap only while active. Default true. */
  active?: boolean;
  /** Focus this on activation (a selector inside the trap). Default: the first focusable element. */
  initialFocus?: string;
  /** Put focus back where it was when the trap deactivates. Default true. */
  returnFocus?: boolean;
  className?: string;
};

/**
 * Keeps Tab and Shift+Tab inside its children while active, for custom popups and panels. Dialogs,
 * sheets and popovers already trap focus.
 */
export function FocusTrap({ children, active = true, initialFocus, returnFocus = true, className }: FocusTrapProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!active) return;
    const root = ref.current;
    if (!root) return;
    const previous = document.activeElement as HTMLElement | null;
    const items = () => Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
    const first = (initialFocus && root.querySelector<HTMLElement>(initialFocus)) || items()[0] || root;
    first.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = items();
      if (!list.length) {
        e.preventDefault();
        return;
      }
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && (i <= 0)) {
        e.preventDefault();
        list[list.length - 1]!.focus();
      } else if (!e.shiftKey && (i === -1 || i === list.length - 1)) {
        e.preventDefault();
        list[0]!.focus();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!root.contains(e.target as Node)) (items()[0] ?? root).focus();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
      if (returnFocus && previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [active, initialFocus, returnFocus]);

  return (
    <div ref={ref} tabIndex={-1} className={className} style={{ outline: "none" }}>
      {children}
    </div>
  );
}
