"use client";

import { Button, Kbd, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@kineticui/ui";
import { CopyIcon, LinkIcon } from "@kineticui/icons";

// Mount TooltipProvider once in your app shell; every composed tooltip inside uses its delay.
export default function TooltipComposable() {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Copy link">
              <LinkIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Copy link <Kbd>⌘⇧C</Kbd>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Duplicate">
              <CopyIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Duplicate</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
