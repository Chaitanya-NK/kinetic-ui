"use client";

import * as React from "react";
import {
  Breadcrumb,
  DirectionProvider,
  Input,
  Pagination,
  SegmentedControl,
  Select,
  Slider,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@kineticui/ui";
import { SearchIcon } from "@kineticui/icons";

function LocaleProviderDemo() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("rtl");
  const [page, setPage] = React.useState(2);
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5">
      <SegmentedControl
        aria-label="Direction"
        defaultValue="rtl"
        value={dir}
        onValueChange={(v) => setDir(v as "ltr" | "rtl")}
        options={[
          { value: "ltr", label: "LTR", ariaLabel: "Left to right" },
          { value: "rtl", label: "RTL", ariaLabel: "Right to left" },
        ]}
      />
      <DirectionProvider dir={dir}>
        <div dir={dir} className="flex w-full flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
          <Breadcrumb items={[{ label: "Home", href: "#" }, { label: "Settings", href: "#" }, { label: "Billing" }]} />
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative">
            <SearchIcon size={16} className="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-subtle" />
            <Input aria-label="Search invoices" placeholder="Search invoices" className="ps-9" />
          </div>
          <Select
            aria-label="Plan"
            defaultValue="pro"
            options={[
              { value: "hobby", label: "Hobby" },
              { value: "pro", label: "Pro" },
              { value: "team", label: "Team" },
            ]}
          />
          <Slider aria-label="Seats" defaultValue={[40]} />
          <Pagination page={page} totalPages={8} onPageChange={setPage} />
        </div>
      </DirectionProvider>
    </div>
  );
}

export const i18nDemos: Record<string, () => React.ReactNode> = {
  "locale-provider": () => <LocaleProviderDemo />,
};
