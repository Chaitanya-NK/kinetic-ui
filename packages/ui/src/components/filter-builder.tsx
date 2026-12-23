"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@kineticui/core";
import { PlusIcon, XIcon } from "@kineticui/icons";
import { DatePicker } from "./calendar";
import { Select } from "./select";

export type FilterField =
  | { key: string; label: string; type: "text" }
  | { key: string; label: string; type: "number" }
  | { key: string; label: string; type: "select"; options: { value: string; label: string }[] }
  | { key: string; label: string; type: "date" };

export type FilterRule = { id: string; field: string; op: string; value: string };
export type FilterGroup = { join: "and" | "or"; rules: FilterRule[] };

const OPS: Record<FilterField["type"], { value: string; label: string }[]> = {
  text: [{ value: "contains", label: "contains" }, { value: "is", label: "is" }, { value: "not", label: "is not" }, { value: "starts", label: "starts with" }, { value: "empty", label: "is empty" }],
  number: [{ value: "eq", label: "=" }, { value: "gt", label: ">" }, { value: "lt", label: "<" }, { value: "gte", label: "≥" }, { value: "lte", label: "≤" }],
  select: [{ value: "is", label: "is" }, { value: "not", label: "is not" }],
  date: [{ value: "before", label: "is before" }, { value: "after", label: "is after" }, { value: "on", label: "is on" }],
};

/** Evaluates a filter group against a record. Use it client-side or mirror the rules on your server. */
export function applyFilters<T extends Record<string, unknown>>(rows: T[], g: FilterGroup, fields: FilterField[]): T[] {
  const test = (row: T, r: FilterRule) => {
    const f = fields.find((x) => x.key === r.field);
    const raw = row[r.field];
    if (!f) return true;
    if (r.op === "empty") return raw == null || raw === "";
    if (r.value === "") return true;
    if (f.type === "number") {
      const a = Number(raw);
      const b = Number(r.value);
      return { eq: a === b, gt: a > b, lt: a < b, gte: a >= b, lte: a <= b }[r.op as "eq"] ?? true;
    }
    if (f.type === "date") {
      const a = new Date(String(raw)).getTime();
      const b = new Date(r.value).getTime();
      return r.op === "before" ? a < b : r.op === "after" ? a > b : new Date(a).toDateString() === new Date(b).toDateString();
    }
    const s = String(raw ?? "").toLowerCase();
    const v = r.value.toLowerCase();
    return { contains: s.includes(v), is: s === v, not: s !== v, starts: s.startsWith(v) }[r.op as "is"] ?? true;
  };
  if (!g.rules.length) return rows;
  return rows.filter((row) => (g.join === "and" ? g.rules.every((r) => test(row, r)) : g.rules.some((r) => test(row, r))));
}

export type FilterBuilderProps = {
  fields: FilterField[];
  value: FilterGroup;
  onChange: (g: FilterGroup) => void;
  className?: string;
};

const sel = "h-9 rounded-[10px] border border-border bg-background px-2 text-sm outline-none transition-[border-color,box-shadow] placeholder:text-subtle focus:border-accent focus:shadow-[0_0_0_3px_var(--kn-ring)]";
const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Notion-style filter builder: field / operator / value rows joined by AND / OR, with summary chips. */
export function FilterBuilder({ fields, value, onChange, className }: FilterBuilderProps) {
  const [open, setOpen] = React.useState(true);
  const set = (rules: FilterRule[]) => onChange({ ...value, rules });
  const setRuleValue = (id: string, v: string) => set(value.rules.map((x) => (x.id === id ? { ...x, value: v } : x)));
  const add = () => {
    const f = fields[0]!;
    set([...value.rules, { id: Math.random().toString(36).slice(2, 8), field: f.key, op: OPS[f.type][0]!.value, value: "" }]);
    setOpen(true);
  };
  const label = (r: FilterRule) => {
    const f = fields.find((x) => x.key === r.field);
    const op = f ? OPS[f.type].find((o) => o.value === r.op)?.label : r.op;
    const v = f?.type === "select" ? f.options.find((o) => o.value === r.value)?.label : r.value;
    return `${f?.label ?? r.field} ${op}${r.op === "empty" ? "" : ` ${v || "…"}`}`;
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <AnimatePresence initial={false}>
          {value.rules.map((r, i) => (
            <motion.span key={r.id} layout initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="flex items-center gap-1">
              {i ? <span className="font-mono text-[10px] uppercase text-subtle">{value.join}</span> : null}
              <span className="flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent-soft py-1 pl-3 pr-1.5 text-xs">
                <button type="button" onClick={() => setOpen(true)}>{label(r)}</button>
                <button type="button" aria-label="Remove filter" onClick={() => set(value.rules.filter((x) => x.id !== r.id))} className="rounded-full p-0.5 hover:bg-background/40"><XIcon size={11} /></button>
              </span>
            </motion.span>
          ))}
        </AnimatePresence>
        <button type="button" onClick={add} className="flex h-7 items-center gap-1 rounded-full border border-dashed border-border-strong px-3 text-xs text-muted hover:text-foreground">
          <PlusIcon size={12} /> Add filter
        </button>
        {value.rules.length ? (
          <>
            <button type="button" onClick={() => setOpen(!open)} className="text-xs text-subtle hover:text-foreground">{open ? "Hide editor" : "Edit"}</button>
            <button type="button" onClick={() => set([])} className="text-xs text-subtle hover:text-danger">Clear</button>
          </>
        ) : null}
      </div>
      <AnimatePresence initial={false}>
        {open && value.rules.length ? (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-3">
              {value.rules.map((r, i) => {
                const f = fields.find((x) => x.key === r.field) ?? fields[0]!;
                return (
                  <motion.div key={r.id} layout className="flex flex-wrap items-center gap-2">
                    <span className="flex w-16 shrink-0 justify-end text-xs text-subtle">
                      {i === 0 ? "Where" : i === 1 ? (
                        <Select
                          size="xs"
                          variant="ghost"
                          aria-label="Join"
                          className="w-auto font-mono uppercase"
                          value={value.join}
                          onValueChange={(v) => onChange({ ...value, join: v as "and" | "or" })}
                          options={[{ value: "and", label: "and" }, { value: "or", label: "or" }]}
                        />
                      ) : <span className="px-2 font-mono uppercase">{value.join}</span>}
                    </span>
                    <Select
                      size="sm"
                      aria-label="Field"
                      className="w-auto min-w-32"
                      value={r.field}
                      onValueChange={(v) => { const nf = fields.find((x) => x.key === v)!; set(value.rules.map((x) => (x.id === r.id ? { ...x, field: nf.key, op: OPS[nf.type][0]!.value, value: "" } : x))); }}
                      options={fields.map((x) => ({ value: x.key, label: x.label }))}
                    />
                    <Select
                      size="sm"
                      aria-label="Operator"
                      className="w-auto min-w-28"
                      value={r.op}
                      onValueChange={(v) => set(value.rules.map((x) => (x.id === r.id ? { ...x, op: v } : x)))}
                      options={OPS[f.type].map((o) => ({ value: o.value, label: o.label }))}
                    />
                    {r.op === "empty" ? null : f.type === "select" ? (
                      <Select
                        size="sm"
                        aria-label="Value"
                        placeholder="Choose…"
                        className="w-auto min-w-36"
                        value={r.value || undefined}
                        onValueChange={(v) => setRuleValue(r.id, v)}
                        options={f.options.map((o) => ({ value: o.value, label: o.label }))}
                      />
                    ) : f.type === "date" ? (
                      <DatePicker
                        aria-label="Value"
                        placeholder="Pick a date"
                        className="h-9 w-44 rounded-[10px] px-3"
                        value={r.value ? new Date(`${r.value}T00:00:00`) : undefined}
                        onValueChange={(d) => setRuleValue(r.id, isoDay(d))}
                      />
                    ) : (
                      <input
                        className={cn(sel, "w-40 px-3")}
                        aria-label="Value"
                        type="text"
                        inputMode={f.type === "number" ? "decimal" : undefined}
                        value={r.value}
                        placeholder={f.type === "number" ? "0" : "Value"}
                        onChange={(e) => setRuleValue(r.id, f.type === "number" ? e.target.value.replace(/[^\d.,-]/g, "") : e.target.value)}
                      />
                    )}
                    <button type="button" aria-label="Remove rule" onClick={() => set(value.rules.filter((x) => x.id !== r.id))} className="ml-auto flex size-8 items-center justify-center rounded-lg text-subtle hover:bg-surface-raised hover:text-danger"><XIcon size={14} /></button>
                  </motion.div>
                );
              })}
              <button type="button" onClick={add} className="ml-16 flex w-fit items-center gap-1 text-xs text-accent"><PlusIcon size={12} /> Add rule</button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
