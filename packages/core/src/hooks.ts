import * as React from "react";
import { getDirection, type Direction } from "./direction";

/** True when the user has asked the OS to minimise motion. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** Subscribe to a CSS media query. Returns false during SSR. */
export function useMediaQuery(query: string): boolean {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True after the first client render — useful to avoid hydration mismatches. */
/**
 * The writing direction at `ref` (or the document), read after mount so server and client agree.
 * Use it for labels and icons that name a physical side ("Pin left"); keyboard handlers should
 * read the direction at event time with `arrowIntent` instead.
 */
export function useDirection(ref?: React.RefObject<Element | null>): Direction {
  const [dir, setDir] = React.useState<Direction>("ltr");
  React.useEffect(() => setDir(getDirection(ref?.current)), [ref]);
  return dir;
}

export function useMounted(): boolean {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * State that can be controlled (value + onChange) or uncontrolled (defaultValue).
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}): [T, (next: T) => void] {
  const [internal, setInternal] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? (value as T) : internal;
  const setValue = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange],
  );
  return [current, setValue];
}
