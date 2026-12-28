/**
 * Right-to-left helpers. Components read the direction from the DOM (the nearest `dir` attribute,
 * through CSS `direction`), so they mirror correctly wherever `dir="rtl"` is set, with no provider.
 */
export type Direction = "ltr" | "rtl";

/** The writing direction at `el` (or the document when no element is given). */
export function getDirection(el?: Element | null): Direction {
  if (typeof window === "undefined") return "ltr";
  const target = el ?? document.documentElement;
  return getComputedStyle(target).direction === "rtl" ? "rtl" : "ltr";
}

/** True when `el` sits in a right-to-left context. */
export function isRtl(el?: Element | null): boolean {
  return getDirection(el) === "rtl";
}

/**
 * Maps a physical arrow key to its logical meaning: in RTL, ArrowLeft moves forward and ArrowRight
 * back. Returns "next", "prev", or undefined for any other key. Up/Down are passed through as
 * "next"/"prev" only when `vertical` is set.
 */
export function arrowIntent(key: string, el?: Element | null, vertical = false): "next" | "prev" | undefined {
  if (vertical) {
    if (key === "ArrowDown") return "next";
    if (key === "ArrowUp") return "prev";
  }
  if (key !== "ArrowLeft" && key !== "ArrowRight") return undefined;
  const forward = isRtl(el) ? "ArrowLeft" : "ArrowRight";
  return key === forward ? "next" : "prev";
}

/**
 * Scroll offset from the inline start, positive in both directions. Browsers report RTL
 * `scrollLeft` as zero at the start and negative towards the end.
 */
export function scrollStart(el: HTMLElement): number {
  return Math.abs(el.scrollLeft);
}

/** Scrolls `el` so that `offset` pixels from its inline start are at the start edge. */
export function scrollToStart(el: HTMLElement, offset: number, behavior: ScrollBehavior = "auto") {
  el.scrollTo({ left: isRtl(el) ? -offset : offset, behavior });
}

/** Distance of `child`'s inline-start edge from `parent`'s, in either direction. */
export function inlineOffset(child: Element, parent: Element): number {
  const c = child.getBoundingClientRect();
  const p = parent.getBoundingClientRect();
  return isRtl(parent) ? p.right - c.right : c.left - p.left;
}

/**
 * The key as it would be pressed in a left-to-right layout: swaps ArrowLeft and ArrowRight in RTL,
 * so handlers written for "ArrowRight = next" mirror without other changes.
 */
export function logicalKey(key: string, el?: Element | null): string {
  if (key !== "ArrowLeft" && key !== "ArrowRight") return key;
  if (!isRtl(el)) return key;
  return key === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
}
