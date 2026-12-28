"use client";

import { useTheme, type ThemeAccent, type ThemeMode } from "@kineticui/core/theme";
import { SegmentedControl } from "@kineticui/ui";

const accents: { value: ThemeAccent; label: string }[] = [
  { value: "lime", label: "Lime" },
  { value: "blue", label: "Blue" },
  { value: "orange", label: "Orange" },
  { value: "rose", label: "Rose" },
  { value: "mint", label: "Mint" },
];

// ThemeProvider (with storageKey) remembers both choices and sets class, data-accent on <html>.
export default function ThemeToggle() {
  const { mode, setMode, accent, setAccent, resolvedMode } = useTheme();
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium" id="mode-label">Appearance</span>
        <SegmentedControl
          aria-label="Appearance"
          defaultValue="system"
          value={mode}
          onValueChange={(v) => setMode(v as ThemeMode)}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "system", label: "System" },
          ]}
        />
        <span className="text-xs text-muted">Showing {resolvedMode} mode.</span>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Accent</span>
        <div role="radiogroup" aria-label="Accent" className="flex gap-2">
          {accents.map((a) => (
            <button
              key={a.value}
              role="radio"
              aria-checked={accent === a.value}
              aria-label={a.label}
              data-accent={a.value}
              onClick={() => setAccent(a.value)}
              className="size-9 rounded-full bg-accent ring-offset-2 ring-offset-background transition-transform hover:scale-110 aria-checked:ring-2 aria-checked:ring-foreground"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
