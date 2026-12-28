import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";

export const metadata: Metadata = {
  title: "Languages and right to left",
  description: "Translate Kinetic UI's built-in labels, format numbers and dates per locale, and mirror every component for Arabic, Hebrew, Persian and Urdu.",
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

const follows = [
  ["Built-in labels", "Placeholders, close and pagination buttons, table menus, carousel and calendar labels: about 70 strings."],
  ["Dates", "Calendar, date pickers and date-time pickers use the locale's month and weekday names and its first day of the week."],
  ["Time", "TimePicker and DateTimePicker show a 12- or 24-hour clock to match the locale."],
  ["Numbers", "useLocale() gives formatNumber, formatCurrency and formatDate for your own text."],
  ["Direction", "Arabic, Hebrew, Persian and Urdu switch components to right to left, arrow keys included."],
];

export default function I18nPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-3xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GETTING STARTED</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Languages and right to left</h1>
        <p className="text-lg">
          Wrap your app in <code className="font-mono text-foreground">LocaleProvider</code> and every component speaks the language: its own labels,
          date and number formats, and layout direction. Without it, components are English and left to right.
        </p>

        <H2 id="setup">Set up</H2>
        <p>Set <code className="font-mono text-foreground">lang</code> and <code className="font-mono text-foreground">dir</code> on the page, then wrap the app.</p>
        <CodeBlock
          code={`// app/layout.tsx
import { LocaleProvider, localeDirection } from "@kineticui/ui";
import { ar } from "@kineticui/ui/locales";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = "ar-EG";
  return (
    <html lang={locale} dir={localeDirection(locale)}>
      <body>
        <LocaleProvider locale={locale} messages={ar}>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}`}
        />
        <p>
          Ready-made strings: English (<code className="font-mono text-foreground">en</code>), Hindi (<code className="font-mono text-foreground">hi</code>), Arabic
          (<code className="font-mono text-foreground">ar</code>), German (<code className="font-mono text-foreground">de</code>) and Japanese
          (<code className="font-mono text-foreground">ja</code>). Each is its own export, so you only ship the languages you import.
        </p>

        <H2 id="what-follows">What follows the locale</H2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {follows.map(([what, how]) => (
                <tr key={what} className="border-b border-border last:border-0">
                  <td className="w-40 px-4 py-3 align-top font-medium text-foreground">{what}</td>
                  <td className="px-4 py-3">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>A prop always wins: <code className="font-mono text-foreground">{`<Select placeholder="Choose a plan" />`}</code> keeps its text in every language.</p>

        <H2 id="your-language">Another language</H2>
        <p>Pass any subset of the strings. Missing keys fall back to English, so you can translate a few at a time.</p>
        <CodeBlock
          code={`import type { KineticMessages } from "@kineticui/ui/locales";

const fr: Partial<KineticMessages> = {
  select: "Choisir…",
  search: "Rechercher…",
  noResults: "Aucun résultat.",
  close: "Fermer",
  selectedCount: "{n} sélectionné(s)",
};

<LocaleProvider locale="fr-FR" messages={fr}>…</LocaleProvider>`}
        />
        <p>
          The full list of keys is <code className="font-mono text-foreground">defaultMessages</code>, exported from{" "}
          <code className="font-mono text-foreground">@kineticui/ui</code>. Placeholders such as <code className="font-mono text-foreground">{"{n}"}</code> are filled in for you.
        </p>

        <H2 id="formatting">Formatting your own text</H2>
        <CodeBlock
          code={`"use client";
import { useLocale } from "@kineticui/ui";

function Revenue({ amount, since }: { amount: number; since: Date }) {
  const { formatCurrency, formatDate, t } = useLocale();
  return (
    <p>
      {formatCurrency(amount, "EUR")} · {formatDate(since, { dateStyle: "medium" })} · {t("selectedCount", { n: 3 })}
    </p>
  );
}`}
        />

        <H2 id="rtl">Right to left</H2>
        <p>
          With <code className="font-mono text-foreground">dir=&quot;rtl&quot;</code> on the page, components mirror: spacing and alignment use logical properties,
          left and right arrows and chevrons point the other way, and arrow keys follow what the user sees (ArrowLeft moves forward). Code blocks,
          logs, terminals and one-time-code inputs stay left to right, and so do charts.
        </p>
        <p>
          For only part of a page, wrap it in <code className="font-mono text-foreground">{`<DirectionProvider dir="rtl">`}</code> and set{" "}
          <code className="font-mono text-foreground">dir</code> on the same element. Try it on any component page with the RTL button above the preview, or see the{" "}
          <Link href="/components/locale-provider" className="text-foreground underline underline-offset-4">locale demo</Link>.
        </p>
        <p>
          In your own styles, use the logical utilities: <code className="font-mono text-foreground">ms-</code>/<code className="font-mono text-foreground">me-</code> instead of{" "}
          <code className="font-mono text-foreground">ml-</code>/<code className="font-mono text-foreground">mr-</code>,{" "}
          <code className="font-mono text-foreground">ps-</code>/<code className="font-mono text-foreground">pe-</code>,{" "}
          <code className="font-mono text-foreground">inset-s-</code>/<code className="font-mono text-foreground">inset-e-</code> and{" "}
          <code className="font-mono text-foreground">text-start</code>/<code className="font-mono text-foreground">text-end</code>.
        </p>

        <H2 id="server">Server components</H2>
        <p>
          A few display components render on the server and don&apos;t read the provider: Breadcrumb, Spinner and NumberFormatter. Pass their label or locale as a
          prop, for example <code className="font-mono text-foreground">{`<NumberFormatter value={n} locale="de-DE" />`}</code>.
        </p>
      </article>
    </div>
  );
}
