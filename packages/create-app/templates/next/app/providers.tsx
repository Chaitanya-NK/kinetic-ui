"use client";

import { ThemeProvider } from "@kineticui/core/theme";
import { LocaleProvider, Toaster } from "@kineticui/ui";

/** Theme (dark, light, accents, presets), locale and toasts for the whole app. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultMode="dark" defaultAccent="lime">
      <LocaleProvider locale="en-US">
        {children}
        <Toaster />
      </LocaleProvider>
    </ThemeProvider>
  );
}
