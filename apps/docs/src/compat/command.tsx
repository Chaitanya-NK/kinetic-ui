"use client";

import * as React from "react";
import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@kineticui/ui";
import { CheckIcon, ChevronDownIcon } from "@kineticui/icons";

const labels = [
  { value: "bug", label: "Bug", color: "bg-danger" },
  { value: "feature", label: "Feature", color: "bg-accent" },
  { value: "docs", label: "Docs", color: "bg-info" },
  { value: "design", label: "Design", color: "bg-warning" },
];

// A searchable picker inside a Popover. For a ⌘K menu, put the same parts in <CommandDialog>.
export default function CommandComposable() {
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState<string[]>(["feature"]);
  const toggle = (v: string) => setPicked((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-56 justify-between">
          {picked.length ? `${picked.length} label${picked.length > 1 ? "s" : ""}` : "Add labels"}
          <ChevronDownIcon size={15} className="text-subtle" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="start">
        <Command>
          <CommandInput placeholder="Search labels…" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Labels">
              {labels.map((l) => (
                <CommandItem key={l.value} value={l.label} onSelect={() => toggle(l.value)}>
                  <span className={`size-2.5 rounded-full ${l.color}`} />
                  {l.label}
                  {picked.includes(l.value) ? <CheckIcon className="ms-auto text-accent!" /> : null}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem onSelect={() => setPicked([])}>
                Clear labels
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
