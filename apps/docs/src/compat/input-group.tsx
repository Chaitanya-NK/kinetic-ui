"use client";

import * as React from "react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, Kbd, toast } from "@kineticui/ui";
import { CopyIcon, SearchIcon } from "@kineticui/icons";

export default function InputGroupComposable() {
  const link = "https://kinetic.dev/invite/7f3a";
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search issues" aria-label="Search issues" />
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput readOnly value={link} aria-label="Invite link" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Copy link"
            onClick={() => {
              void navigator.clipboard?.writeText(link);
              toast.success("Link copied");
            }}
          >
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>kinetic.dev/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput defaultValue="maya" aria-label="Profile address" />
      </InputGroup>
    </div>
  );
}
