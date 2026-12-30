"use client";

import * as React from "react";
import { Avatar, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@kineticui/ui";

const people = [
  { id: "maya", name: "Maya Kapoor" },
  { id: "rohan", name: "Rohan Joshi" },
  { id: "kemi", name: "Kemi Okafor" },
];

export default function SelectComposable() {
  const [assignee, setAssignee] = React.useState("maya");
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="assignee" className="text-sm font-medium">Assignee</label>
      <Select value={assignee} onValueChange={setAssignee}>
        <SelectTrigger id="assignee" size="sm" className="w-56">
          <SelectValue placeholder="Unassigned" />
        </SelectTrigger>
        <SelectContent align="end">
          <SelectGroup>
            <SelectLabel>People</SelectLabel>
            {people.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                <Avatar alt={p.name} size="xs" /> {p.name}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectItem value="none">Unassigned</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
