import * as React from "react";
import { ThemeProvider as EmotionThemeProvider, useTheme as useEmotionTheme, type Theme } from "@emotion/react";
import { tokens } from "./tokens";

/**
 * Emotion adapter for Kinetic UI.
 *
 *   import { KineticEmotionProvider } from "@kineticui/core/emotion";
 *
 *   <ThemeProvider>                 // Kinetic's: sets dark/light, accent and theme on <html>
 *     <KineticEmotionProvider>      // Emotion's, filled with Kinetic tokens
 *       <App />
 *     </KineticEmotionProvider>
 *   </ThemeProvider>
 *
 *   <div css={(t) => ({ background: t.colors.surface, borderRadius: t.radii.lg })} />
 *
 * Colours are CSS variables (`var(--kn-accent)`), not hex values, so switching dark/light mode,
 * the accent or a named theme restyles Emotion styles instantly with no re-render, exactly like
 * the Tailwind classes. Use `tokens` from "@kineticui/core" when you need raw hex values.
 */

const v = (name: string) => `var(--kn-${name})`;

export const kineticTheme = {
  colors: {
    background: v("background"),
    surface: v("surface"),
    surfaceRaised: v("surface-raised"),
    surfaceOverlay: v("surface-overlay"),
    border: v("border"),
    borderStrong: v("border-strong"),
    foreground: v("foreground"),
    muted: v("muted"),
    subtle: v("subtle"),
    accent: v("accent"),
    accentForeground: v("accent-foreground"),
    accentSoft: v("accent-soft"),
    accentSoftForeground: v("accent-soft-foreground"),
    ring: v("ring"),
    success: v("success"),
    successSoft: v("success-soft"),
    warning: v("warning"),
    warningSoft: v("warning-soft"),
    danger: v("danger"),
    dangerSoft: v("danger-soft"),
    info: v("info"),
    infoSoft: v("info-soft"),
  },
  fonts: {
    sans: '"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif',
    display: '"Space Grotesk Variable", "Space Grotesk", ui-sans-serif, system-ui, sans-serif',
    mono: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  fontSizes: { xs: "12px", sm: "14px", md: "16px", lg: "18px", xl: "20px", "2xl": "24px", "3xl": "30px", "4xl": "36px" },
  radii: { ...tokens.radius, kn: "12px" },
  /** Spacing scale: space[4] → "16px". */
  space: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map((n) => `${n}px`),
  shadows: { overlay: v("shadow"), ring: `0 0 0 4px ${v("ring")}` },
  easings: { out: tokens.ease.out, spring: tokens.ease.spring },
  durations: { fast: "120ms", base: "200ms", slow: "360ms" },
  breakpoints: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
  /** `${t.mq.md} { … }` → min-width media query. */
  mq: {
    sm: "@media (min-width: 640px)",
    md: "@media (min-width: 768px)",
    lg: "@media (min-width: 1024px)",
    xl: "@media (min-width: 1280px)",
    reducedMotion: "@media (prefers-reduced-motion: reduce)",
  },
};

export type KineticTheme = typeof kineticTheme;

/** Reference any Kinetic CSS variable by name: `kn("accent")` → `var(--kn-accent)`. */
export const kn = (token: string) => v(token);

/** Make the theme available in `css` props, `styled` and `useTheme()`. */
declare module "@emotion/react" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface Theme extends KineticTheme {}
}

type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

function merge<T>(base: T, extra?: DeepPartial<T>): T {
  if (!extra) return base;
  const out: Record<string, unknown> = Array.isArray(base) ? [...(base as unknown[])] as unknown as Record<string, unknown> : { ...(base as Record<string, unknown>) };
  for (const [k, val] of Object.entries(extra)) {
    const cur = out[k];
    out[k] = val && typeof val === "object" && !Array.isArray(val) && cur && typeof cur === "object" ? merge(cur, val as never) : val;
  }
  return out as T;
}

/** Extend the Kinetic theme with your own values (deep-merged). */
export function createKineticTheme<E extends object = object>(overrides?: DeepPartial<KineticTheme> & E): KineticTheme & E {
  return merge(kineticTheme, overrides as DeepPartial<KineticTheme>) as KineticTheme & E;
}

export type KineticEmotionProviderProps = {
  children: React.ReactNode;
  /** A theme from createKineticTheme(), or overrides to deep-merge into the default. */
  theme?: DeepPartial<KineticTheme> & Record<string, unknown>;
};

/** Emotion's ThemeProvider, pre-filled with Kinetic tokens. */
export function KineticEmotionProvider({ children, theme }: KineticEmotionProviderProps) {
  const value = React.useMemo(() => createKineticTheme(theme), [theme]);
  return <EmotionThemeProvider theme={value as Theme}>{children}</EmotionThemeProvider>;
}

/** Typed access to the Kinetic theme inside Emotion. */
export function useKineticTheme(): KineticTheme {
  return useEmotionTheme() as KineticTheme;
}
