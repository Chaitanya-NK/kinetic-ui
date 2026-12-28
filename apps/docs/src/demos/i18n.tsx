"use client";

import * as React from "react";
import {
  Breadcrumb,
  Calendar,
  CopyButton,
  Input,
  LocaleProvider,
  Pagination,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  localeDirection,
  useLocale,
} from "@kineticui/ui";
import { ar, de, en, hi, ja, type KineticMessages } from "@kineticui/ui/locales";
import { SearchIcon } from "@kineticui/icons";

const languages: { value: string; label: string; messages: KineticMessages }[] = [
  { value: "en-US", label: "English", messages: en },
  { value: "hi-IN", label: "हिन्दी", messages: hi },
  { value: "ar-EG", label: "العربية", messages: ar },
  { value: "de-DE", label: "Deutsch", messages: de },
  { value: "ja-JP", label: "日本語", messages: ja },
];

/** Formatted values from useLocale(): the same numbers, written the way each locale writes them. */
function Formats() {
  const { formatCurrency, formatNumber, formatDate } = useLocale();
  const cell = "rounded-xl border border-border p-3";
  return (
    <dl className="grid grid-cols-3 gap-3 text-sm">
      <div className={cell}>
        <dt className="text-xs text-subtle">MRR</dt>
        <dd className="mt-1 font-medium tabular-nums text-foreground">{formatCurrency(48210.5, "USD")}</dd>
      </div>
      <div className={cell}>
        <dt className="text-xs text-subtle">Users</dt>
        <dd className="mt-1 font-medium tabular-nums text-foreground">{formatNumber(1284330)}</dd>
      </div>
      <div className={cell}>
        <dt className="text-xs text-subtle">Renews</dt>
        <dd className="mt-1 font-medium text-foreground">{formatDate(new Date(2026, 6, 14), { dateStyle: "medium" })}</dd>
      </div>
    </dl>
  );
}

function LocaleProviderDemo() {
  const [lang, setLang] = React.useState("ar-EG");
  const [page, setPage] = React.useState(2);
  const current = languages.find((l) => l.value === lang)!;
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <Select aria-label="Language" value={lang} onValueChange={setLang} options={languages.map(({ value, label }) => ({ value, label }))} className="w-48" />
      <LocaleProvider locale={current.value} messages={current.messages}>
        {/* In an app this dir and lang go on <html>; here they scope the preview. */}
        <div dir={localeDirection(current.value)} lang={current.value} className="flex w-full flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between gap-3">
            <Breadcrumb items={[{ label: "Home", href: "#" }, { label: "Settings", href: "#" }, { label: "Billing" }]} />
            <CopyButton value="INV-1042" />
          </div>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Formats />
            </TabsContent>
            <TabsContent value="invoices" />
            <TabsContent value="usage" />
          </Tabs>
          <div className="relative">
            <SearchIcon size={16} className="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-subtle" />
            <Input aria-label="Search invoices" placeholder={current.messages.search} className="ps-9" />
          </div>
          <div className="grid items-start gap-4 sm:grid-cols-[auto_1fr]">
            <Calendar defaultMonth={new Date(2026, 6, 1)} selected={new Date(2026, 6, 14)} />
            <div className="flex flex-col gap-3">
              <Select aria-label="Plan" options={[{ value: "pro", label: "Pro" }, { value: "team", label: "Team" }]} />
              <Pagination page={page} totalPages={8} onPageChange={setPage} />
            </div>
          </div>
        </div>
      </LocaleProvider>
    </div>
  );
}

export const i18nDemos: Record<string, () => React.ReactNode> = {
  "locale-provider": () => <LocaleProviderDemo />,
};
