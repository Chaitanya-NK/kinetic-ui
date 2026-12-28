"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button, toast } from "@kineticui/ui";
import { TrashIcon } from "@kineticui/icons";

const initial = ["Q4 planning notes", "Launch checklist", "Design review with Kemi", "Hiring plan"];

export default function UndoToast() {
  const [items, setItems] = React.useState(initial);

  function remove(name: string) {
    const index = items.indexOf(name);
    setItems((list) => list.filter((x) => x !== name)); // optimistic: gone at once
    toast({
      title: `Deleted “${name}”`,
      action: {
        label: "Undo",
        onClick: () => setItems((list) => [...list.slice(0, index), name, ...list.slice(index)]),
      },
    });
    // Send the real delete after the toast closes, or delete now and restore on undo.
  }

  return (
    <ul className="flex w-full max-w-sm flex-col gap-2">
      <AnimatePresence initial={false}>
        {items.map((name) => (
          <motion.li
            key={name}
            layout
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-2.5 text-sm">
              {name}
              <Button variant="ghost" size="icon-sm" aria-label={`Delete ${name}`} onClick={() => remove(name)}>
                <TrashIcon className="size-4" />
              </Button>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
      {items.length === 0 ? (
        <Button variant="outline" onClick={() => setItems(initial)}>Restore all</Button>
      ) : null}
    </ul>
  );
}
