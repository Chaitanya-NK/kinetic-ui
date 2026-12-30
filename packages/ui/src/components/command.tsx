"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { cn } from "@kineticui/core";
import { SearchIcon } from "@kineticui/icons";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";
import { useLocale } from "./locale-provider";
import type { CommandPaletteItem } from "./command-palette";

/**
 * The item type of CommandPalette's `items`. Kept under its old name so existing code compiles;
 * as a value, CommandItem is the composable item below.
 * @deprecated Use CommandPaletteItem.
 */
export type CommandItem = CommandPaletteItem;

/*
 * Composable command menu with shadcn/ui's part names, built on cmdk. Use it for searchable pickers
 * inside a Popover (labels, people, time zones) or, with CommandDialog, a ⌘K menu. CommandPalette is
 * the all-in-one version.
 */

/** The searchable list's root. Filters and handles arrow keys and Enter. */
export const Command = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive>>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    data-slot="command"
    className={cn("flex h-full w-full flex-col overflow-hidden rounded-xl bg-surface-raised text-foreground", className)}
    {...props}
  />
));
Command.displayName = "Command";

export type CommandDialogProps = React.ComponentProps<typeof Dialog> & {
  /** Read out to screen readers; defaults to the locale's "Command palette". */
  title?: string;
  description?: string;
  className?: string;
  /** Props for the inner Command, such as `shouldFilter` or `filter`. */
  commandProps?: React.ComponentProps<typeof CommandPrimitive>;
};

/** A Command inside a dialog, for a ⌘K menu. Opening and the shortcut are yours to wire. */
export function CommandDialog({ title, description, className, commandProps, children, ...props }: CommandDialogProps) {
  const { t } = useLocale();
  return (
    <Dialog {...props}>
      <DialogContent className={cn("gap-0 overflow-hidden p-0 [&>button:last-child]:hidden", className)}>
        <DialogTitle className="sr-only">{title ?? t("commandPalette")}</DialogTitle>
        {description ? <DialogDescription className="sr-only">{description}</DialogDescription> : null}
        <Command loop {...commandProps}>
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/** The search field, with a search icon. */
export const CommandInput = React.forwardRef<HTMLInputElement, React.ComponentProps<typeof CommandPrimitive.Input>>(({ className, placeholder, ...props }, ref) => {
  const { t } = useLocale();
  return (
    <div data-slot="command-input-wrapper" className="flex items-center gap-2.5 border-b border-border px-3">
      <SearchIcon size={15} className="shrink-0 text-subtle" />
      <CommandPrimitive.Input
        ref={ref}
        data-slot="command-input"
        placeholder={placeholder ?? t("search")}
        className={cn("flex h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-subtle disabled:opacity-50", className)}
        {...props}
      />
    </div>
  );
});
CommandInput.displayName = "CommandInput";

export const CommandList = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive.List>>(({ className, ...props }, ref) => (
  <CommandPrimitive.List ref={ref} data-slot="command-list" className={cn("max-h-[300px] scroll-py-1 overflow-y-auto overflow-x-hidden p-1.5", className)} {...props} />
));
CommandList.displayName = "CommandList";

/** Shown when nothing matches. Defaults to the locale's "No results." */
export const CommandEmpty = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive.Empty>>(({ className, children, ...props }, ref) => {
  const { t } = useLocale();
  return (
    <CommandPrimitive.Empty ref={ref} data-slot="command-empty" className={cn("py-6 text-center text-sm text-subtle", className)} {...props}>
      {children ?? t("noResults")}
    </CommandPrimitive.Empty>
  );
});
CommandEmpty.displayName = "CommandEmpty";

export const CommandGroup = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive.Group>>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    data-slot="command-group"
    className={cn(
      "overflow-hidden text-foreground [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle",
      className,
    )}
    {...props}
  />
));
CommandGroup.displayName = "CommandGroup";

export const CommandSeparator = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive.Separator>>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator ref={ref} data-slot="command-separator" className={cn("-mx-1.5 my-1.5 h-px bg-border", className)} {...props} />
));
CommandSeparator.displayName = "CommandSeparator";

/** One choice. Children can be any content: an icon, an avatar, a colour dot. */
export const CommandItem = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof CommandPrimitive.Item>>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    data-slot="command-item"
    className={cn(
      "relative flex cursor-default select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 data-[selected=true]:bg-surface-overlay [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-subtle",
      className,
    )}
    {...props}
  />
));
CommandItem.displayName = "CommandItem";

/** A keyboard shortcut at the end of an item. */
export function CommandShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="command-shortcut" className={cn("ms-auto font-mono text-[11px] tracking-widest text-subtle", className)} {...props} />;
}
