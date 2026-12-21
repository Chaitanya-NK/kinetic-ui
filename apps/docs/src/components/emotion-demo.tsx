/** @jsxImportSource @emotion/react */
"use client";

import * as React from "react";
import createCache from "@emotion/cache";
import { CacheProvider, keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useServerInsertedHTML } from "next/navigation";
import { KineticEmotionProvider, useKineticTheme } from "@kineticui/core/emotion";
import { useTheme } from "@kineticui/core/theme";

/**
 * Emotion style registry for the App Router: collects the styles each server render inserts and
 * writes them into the HTML before the content that uses them, so there's no flash of unstyled
 * content. This is the same pattern MUI documents for Next.js.
 */
export function EmotionRegistry({ children }: { children: React.ReactNode }) {
  const [{ cache, flush }] = React.useState(() => {
    const cache = createCache({ key: "kn" });
    cache.compat = true;
    const prevInsert = cache.insert;
    let inserted: string[] = [];
    cache.insert = (...args) => {
      const serialized = args[1];
      if (cache.inserted[serialized.name] === undefined) inserted.push(serialized.name);
      return prevInsert(...args);
    };
    const flush = () => {
      const prev = inserted;
      inserted = [];
      return prev;
    };
    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const names = flush();
    if (!names.length) return null;
    const styles = names.map((n) => cache.inserted[n]).join("");
    return <style key={cache.key} data-emotion={`${cache.key} ${names.join(" ")}`} dangerouslySetInnerHTML={{ __html: styles }} />;
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}

const rise = keyframes`
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: none; }
`;

/** A styled component: every value comes from the Kinetic theme. */
const Card = styled.article(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.space[3],
  padding: theme.space[6],
  borderRadius: theme.radii.lg,
  background: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  color: theme.colors.muted,
  fontFamily: theme.fonts.sans,
  animation: `${rise} 0.5s ${theme.easings.out} both`,
  [theme.mq.reducedMotion]: { animation: "none" },
}));

const Pill = styled.span<{ tone: "success" | "warning" | "info" }>(({ theme, tone }) => ({
  alignSelf: "flex-start",
  padding: `2px ${theme.space[2]}`,
  borderRadius: theme.radii.full,
  fontSize: theme.fontSizes.xs,
  fontWeight: 600,
  color: theme.colors[tone],
  background: theme.colors[`${tone}Soft`],
}));

function Swatches() {
  const t = useKineticTheme();
  const keys = ["background", "surface", "surfaceRaised", "border", "foreground", "muted", "accent", "success", "warning", "danger"] as const;
  return (
    <div css={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: t.space[2] }}>
      {keys.map((k) => (
        <div key={k} css={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
          <span css={{ height: 36, borderRadius: t.radii.sm, background: t.colors[k], border: `1px solid ${t.colors.borderStrong}` }} />
          <code css={{ fontFamily: t.fonts.mono, fontSize: 11, color: t.colors.subtle, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{k}</code>
        </div>
      ))}
    </div>
  );
}

function Demo() {
  const { resolvedMode, setMode, accent, setAccent } = useTheme();
  const accents = ["lime", "blue", "orange", "rose", "mint"] as const;
  return (
    <Card>
      <div css={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <h3 css={(t) => ({ margin: 0, fontFamily: t.fonts.display, fontSize: t.fontSizes.xl, fontWeight: 600, color: t.colors.foreground })}>Styled with Emotion</h3>
        <Pill tone="success">css prop + styled</Pill>
      </div>
      <p css={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>
        Every colour below is a Kinetic token. Switch the mode or accent: Emotion styles follow instantly because the theme points at CSS variables, so nothing
        re-renders.
      </p>
      <Swatches />
      <div css={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 4 }}>
        <button
          type="button"
          onClick={() => setMode(resolvedMode === "dark" ? "light" : "dark")}
          css={(t) => ({
            height: 36,
            padding: "0 14px",
            borderRadius: t.radii.md,
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: t.fontSizes.sm,
            background: t.colors.accent,
            color: t.colors.accentForeground,
            transition: `transform ${t.durations.fast} ${t.easings.out}`,
            "&:active": { transform: "scale(0.97)" },
            "&:focus-visible": { outline: "none", boxShadow: t.shadows.ring },
          })}
        >
          Switch to {resolvedMode === "dark" ? "light" : "dark"}
        </button>
        <div role="radiogroup" aria-label="Accent" css={{ display: "flex", gap: 6 }}>
          {accents.map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={accent === a}
              aria-label={a}
              onClick={() => setAccent(a)}
              css={(t) => ({
                width: 28,
                height: 28,
                borderRadius: t.radii.full,
                cursor: "pointer",
                border: `2px solid ${accent === a ? t.colors.foreground : "transparent"}`,
                "&:focus-visible": { outline: "none", boxShadow: t.shadows.ring },
              })}
              style={{ background: { lime: "#C6F432", blue: "#7C8CFF", orange: "#F4A86A", rose: "#F0A3D0", mint: "#6EE7A0" }[a] }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

export function EmotionDemo() {
  return (
    <EmotionRegistry>
      <KineticEmotionProvider>
        <Demo />
      </KineticEmotionProvider>
    </EmotionRegistry>
  );
}
