"use client";

import { Badge, Button } from "@kineticui/ui";
import { PlusIcon } from "@kineticui/icons";

// shadcn/ui's variant names work as aliases: default → primary, and neutral is shadcn's secondary.
export default function ButtonAliases() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="default">Default</Button>
        <Button variant="neutral">Neutral</Button>
        <Button variant="outline" size="sm">Small</Button>
        <Button variant="ghost" size="icon" aria-label="Add"><PlusIcon /></Button>
        <Button variant="ghost" size="icon-xs" aria-label="Add"><PlusIcon /></Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant="default">default</Badge>
        <Badge variant="secondary">secondary</Badge>
        <Badge variant="destructive">destructive</Badge>
        <Badge variant="outline">outline</Badge>
      </div>
    </div>
  );
}
