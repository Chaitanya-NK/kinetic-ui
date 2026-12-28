import * as React from "react";
import { cn } from "@kineticui/core";

/**
 * A styled, static HTML table: striped rows, hover, borders, sticky header and density. For sorting,
 * selection and pagination use DataTable.
 */

type TableCtx = { density: "compact" | "normal" | "comfortable"; withColumnBorders: boolean };
const Ctx = React.createContext<TableCtx>({ density: "normal", withColumnBorders: false });
const pad = { compact: "px-3 py-1.5", normal: "px-4 py-3", comfortable: "px-5 py-4" } as const;

export type TableData = {
  caption?: React.ReactNode;
  head?: React.ReactNode[];
  body: React.ReactNode[][];
  foot?: React.ReactNode[];
};

export type TableProps = React.TableHTMLAttributes<HTMLTableElement> & {
  striped?: boolean;
  highlightOnHover?: boolean;
  /** Border and rounded corners around the table. Default true. */
  withBorder?: boolean;
  withColumnBorders?: boolean;
  /** Keep the header visible while the wrapper scrolls (set `maxHeight`). */
  stickyHeader?: boolean;
  maxHeight?: number | string;
  density?: "compact" | "normal" | "comfortable";
  /** Shortcut: render from data instead of children. */
  data?: TableData;
  wrapperClassName?: string;
};

export function Table({ striped, highlightOnHover, withBorder = true, withColumnBorders = false, stickyHeader, maxHeight, density = "normal", data, className, wrapperClassName, children, ...props }: TableProps) {
  return (
    <Ctx.Provider value={{ density, withColumnBorders }}>
      <div
        className={cn("w-full overflow-auto", withBorder && "rounded-2xl border border-border bg-surface", wrapperClassName)}
        style={{ maxHeight }}
        tabIndex={maxHeight ? 0 : undefined}
        role={maxHeight ? "region" : undefined}
        aria-label={maxHeight ? "Table" : undefined}
      >
        <table
          className={cn(
            "w-full border-separate border-spacing-0 text-sm text-foreground",
            striped && "[&_tbody_tr:nth-child(even)]:bg-surface-raised/60",
            highlightOnHover && "[&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-surface-raised",
            stickyHeader && "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-[1] [&_thead_th]:bg-surface",
            !withBorder && "[&_thead_th]:bg-transparent",
            "[&_tbody_tr:last-child_td]:border-b-0",
            className,
          )}
          {...props}
        >
          {data ? (
            <>
              {data.caption && <TableCaption>{data.caption}</TableCaption>}
              {data.head && (
                <TableHead>
                  <TableRow>{data.head.map((h, i) => <TableHeader key={i}>{h}</TableHeader>)}</TableRow>
                </TableHead>
              )}
              <TableBody>
                {data.body.map((row, r) => (
                  <TableRow key={r}>{row.map((c, i) => <TableCell key={i}>{c}</TableCell>)}</TableRow>
                ))}
              </TableBody>
              {data.foot && (
                <TableFoot>
                  <TableRow>{data.foot.map((f, i) => <TableCell key={i} className="font-semibold">{f}</TableCell>)}</TableRow>
                </TableFoot>
              )}
            </>
          ) : (
            children
          )}
        </table>
      </div>
    </Ctx.Provider>
  );
}

export const TableHead = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <thead {...p} />;
export const TableBody = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <tbody {...p} />;
export const TableFoot = ({ className, ...p }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tfoot className={cn("[&_td]:border-b-0 [&_td]:border-t [&_td]:border-border-strong", className)} {...p} />
);
export const TableRow = (p: React.HTMLAttributes<HTMLTableRowElement>) => <tr {...p} />;

export function TableHeader({ className, ...p }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  const { density, withColumnBorders } = React.useContext(Ctx);
  return (
    <th
      scope="col"
      className={cn("border-b border-border text-start font-mono text-[10px] font-medium uppercase tracking-wider text-subtle", pad[density], withColumnBorders && "border-e last:border-e-0", className)}
      {...p}
    />
  );
}

export function TableCell({ className, ...p }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  const { density, withColumnBorders } = React.useContext(Ctx);
  return <td className={cn("border-b border-border align-middle", pad[density], withColumnBorders && "border-e last:border-e-0", className)} {...p} />;
}

export function TableCaption({ className, ...p }: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption className={cn("caption-bottom px-4 py-3 text-start text-xs text-subtle", className)} {...p} />;
}
