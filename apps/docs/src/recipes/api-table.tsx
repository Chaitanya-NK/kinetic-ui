"use client";

import * as React from "react";
import { Badge, DataTable, toast, type DataTableColumn } from "@kineticui/ui";
import { ArchiveIcon, DownloadIcon } from "@kineticui/icons";

type Invoice = {
  id: string;
  customer: string;
  amount: number;
  status: "paid" | "due" | "overdue";
};

// Stand-in for your API: returns one page of rows at a time.
const names = [
  "Maya Kapoor",
  "Rohan Joshi",
  "Kemi Okafor",
  "Lena Fischer",
  "Arjun Rao",
];
async function fetchInvoices(
  page: number,
  size = 12,
): Promise<{ rows: Invoice[]; hasMore: boolean }> {
  await new Promise((r) => setTimeout(r, 600));
  const rows = Array.from({ length: size }, (_, i) => {
    const n = page * size + i;
    return {
      id: `INV-${1040 + n}`,
      customer: names[n % names.length],
      amount: 120 + ((n * 73) % 900),
      status: (["paid", "due", "overdue"] as const)[n % 3],
    };
  });
  return { rows, hasMore: page < 3 };
}

const tone = { paid: "success", due: "neutral", overdue: "danger" } as const;
const columns: DataTableColumn<Invoice>[] = [
  { key: "id", header: "Invoice", sortable: true },
  { key: "customer", header: "Customer", sortable: true },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    align: "right",
    cell: (r) => `$${r.amount.toLocaleString()}`,
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    cell: (r) => <Badge variant={tone[r.status]}>{r.status}</Badge>,
  },
];

export default function ApiTable() {
  const [rows, setRows] = React.useState<Invoice[]>([]);
  const [page, setPage] = React.useState(0);
  const [hasMore, setHasMore] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    const res = await fetchInvoices(page);
    setRows((r) => [...r, ...res.rows]);
    setHasMore(res.hasMore);
    setPage((p) => p + 1);
    setLoading(false);
  }, [page]);

  React.useEffect(() => {
    void load();
    // load the first page once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full">
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(r) => r.id}
        searchable
        searchPlaceholder="Search invoices"
        selectable
        pagination="infinite"
        onLoadMore={load}
        hasMore={hasMore}
        loadingMore={loading}
        maxHeight={360}
        emptyMessage={loading ? "Loading invoices…" : "No invoices"}
        bulkActions={(selected, clear) => (
          <div className="flex gap-2">
            <button
              className="inline-flex items-center gap-1.5 text-sm"
              onClick={() => {
                toast.success(`Exported ${selected.length}`);
                clear();
              }}
            >
              <DownloadIcon className="size-4" /> Export
            </button>
            <button
              className="inline-flex items-center gap-1.5 text-sm"
              onClick={() => {
                setRows((r) => r.filter((x) => !selected.includes(x)));
                toast(`Archived ${selected.length}`);
                clear();
              }}
            >
              <ArchiveIcon className="size-4" /> Archive
            </button>
          </div>
        )}
      />
    </div>
  );
}
