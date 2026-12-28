"use client";

import * as React from "react";
import { Direction as DirectionPrimitive } from "radix-ui";
import type { Direction } from "@kineticui/core";

const DirectionContext = React.createContext<Direction | undefined>(undefined);

export type DirectionProviderProps = {
  /** "rtl" for Arabic, Hebrew, Persian and Urdu; "ltr" otherwise. */
  dir: Direction;
  children: React.ReactNode;
};

/**
 * Sets the reading direction for Kinetic UI and the Radix primitives under it. Use it when only part
 * of a page is right-to-left, or alongside `<html dir="rtl">` so arrow keys in Radix-based components
 * (Tabs, Slider, RadioGroup, menus) flip too. Portalled content (popovers, dialogs, tooltips) follows it.
 */
export function DirectionProvider({ dir, children }: DirectionProviderProps) {
  return (
    <DirectionContext.Provider value={dir}>
      <DirectionPrimitive.Provider dir={dir}>{children}</DirectionPrimitive.Provider>
    </DirectionContext.Provider>
  );
}

/**
 * The direction set by the nearest DirectionProvider, or undefined without one (content then
 * inherits the page's `dir`). Portalled content passes it on as its `dir` attribute.
 */
export function useDirectionContext(): Direction | undefined {
  return React.useContext(DirectionContext);
}

/* The page's direction (<html dir>), kept current if the app switches it. */
function subscribePageDir(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
  return () => mo.disconnect();
}
const pageDir = (): Direction => (document.documentElement.dir === "rtl" ? "rtl" : "ltr");
const serverDir = (): Direction => "ltr";

/**
 * The direction for a Radix-based component: the nearest DirectionProvider, else the page's
 * `<html dir>`. Radix stamps an explicit dir attribute and defaults it to "ltr", which would undo
 * `<html dir="rtl">` in apps without a provider; passing this as `dir` avoids that.
 */
export function useResolvedDirection(): Direction {
  const ctx = React.useContext(DirectionContext);
  const page = React.useSyncExternalStore(subscribePageDir, pageDir, serverDir);
  return ctx ?? page;
}
