import * as React from "react";
import { MotionConfig } from "motion/react";
import { themePresets } from "./themes";

export type ThemeMode = "dark" | "light" | "system";
export type ThemeAccent = "lime" | "blue" | "orange" | "rose" | "mint";
/** A full preset from styles.css (overrides mode colours and accent), or "default". */
export type ThemeName = "default" | "midnight" | "sunset" | "paper" | "mono" | "forest" | "ocean" | "saffron";

type ThemeContextValue = {
  mode: ThemeMode;
  resolvedMode: "dark" | "light";
  accent: ThemeAccent;
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: ThemeAccent) => void;
  density: ThemeDensity;
};

/** comfortable: 44px controls (the default). compact: 36px controls and tighter menus, tabs and table rows, for dense apps. */
export type ThemeDensity = "comfortable" | "compact";

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
  defaultAccent?: ThemeAccent;
  defaultTheme?: ThemeName;
  /** localStorage key used to remember the choice. Set to null to disable. */
  storageKey?: string | null;
  /**
   * How motion responds to the OS "reduce motion" setting. "user" (default) skips movement for people
   * who ask for less of it, while fades and colour changes still run; "always" and "never" force it.
   */
  reducedMotion?: "user" | "always" | "never";
  /**
   * "compact" shrinks medium controls (Button, Input, Select) to 36px and tightens menus, tabs and
   * table rows, by setting data-kn-density="compact" on <html>. Set that attribute in your HTML too
   * to avoid a jump on first paint, or on any element to make just that part compact.
   */
  density?: ThemeDensity;
};

function readStored<T extends string>(key: string | null, fallback: T): T {
  if (!key || typeof window === "undefined") return fallback;
  try {
    return (window.localStorage.getItem(key) as T) || fallback;
  } catch {
    return fallback;
  }
}

/**
 * Applies `class="dark"` / `class="light"`, `data-accent` and `data-theme` (presets) to <html>.
 * All Kinetic tokens read from those, so every component restyles instantly.
 */
export function ThemeProvider({
  children,
  defaultMode = "dark",
  defaultAccent = "lime",
  defaultTheme = "default",
  storageKey = "kinetic-theme",
  reducedMotion = "user",
  density = "comfortable",
}: ThemeProviderProps) {
  const [mode, setModeState] = React.useState<ThemeMode>(defaultMode);
  const [accent, setAccentState] = React.useState<ThemeAccent>(defaultAccent);
  const [theme, setThemeState] = React.useState<ThemeName>(defaultTheme);
  const [systemDark, setSystemDark] = React.useState(true);

  React.useEffect(() => {
    setModeState(readStored(storageKey && `${storageKey}-mode`, defaultMode));
    setAccentState(readStored(storageKey && `${storageKey}-accent`, defaultAccent));
    setThemeState(readStored(storageKey && `${storageKey}-preset`, defaultTheme));
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mql.matches);
    const onChange = () => setSystemDark(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [storageKey, defaultMode, defaultAccent, defaultTheme]);

  // A preset carries its own mode, so light-only variants follow the preset rather than the toggle.
  const resolvedMode = theme !== "default" ? themePresets[theme].seed.mode : mode === "system" ? (systemDark ? "dark" : "light") : mode;

  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(resolvedMode);
    root.style.colorScheme = resolvedMode;
    root.dataset.accent = accent;
    if (theme === "default") delete root.dataset.theme;
    else root.dataset.theme = theme;
  }, [resolvedMode, accent, theme]);

  React.useEffect(() => {
    const root = document.documentElement;
    if (density === "compact") root.dataset.knDensity = "compact";
    else delete root.dataset.knDensity;
  }, [density]);

  const persist = (suffix: string, value: string) => {
    if (!storageKey) return;
    try {
      window.localStorage.setItem(`${storageKey}-${suffix}`, value);
    } catch {
      /* storage unavailable */
    }
  };

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      mode,
      resolvedMode,
      accent,
      theme,
      setTheme: (t) => {
        setThemeState(t);
        persist("preset", t);
      },
      setMode: (m) => {
        setModeState(m);
        persist("mode", m);
      },
      setAccent: (a) => {
        setAccentState(a);
        persist("accent", a);
      },
      density,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, resolvedMode, accent, theme, density],
  );

  return (
    <ThemeContext.Provider value={value}>
      <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
