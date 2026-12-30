import * as React from "react";
import { cn } from "@kineticui/core";
import { Button } from "./button";

/*
 * An input with icons, text, buttons or a second row inside its border, with shadcn/ui's part names.
 * For a search field with an icon, a copy-to-clipboard field or a URL prefix. No hooks: it renders on
 * the server, except InputGroupButton, which is a Button.
 */

/** The bordered box. Focus and aria-invalid on the control inside style the whole group. */
export function InputGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(
        "group/input-group relative flex w-full items-center rounded-xl border border-border bg-background text-sm transition-[border-color,box-shadow] duration-150",
        "h-[var(--kn-control-h,2.75rem)] has-[>textarea]:h-auto has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:flex-col",
        "has-[[data-slot=input-group-control]:focus-visible]:border-accent has-[[data-slot=input-group-control]:focus-visible]:shadow-[0_0_0_4px_var(--kn-ring)]",
        "has-[[data-slot][aria-invalid=true]]:border-danger has-[:disabled]:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export type InputGroupAddonProps = React.HTMLAttributes<HTMLDivElement> & {
  /** inline-start and inline-end sit beside the input (they follow the reading direction); block-start and block-end are rows above and below. */
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
};

const addonAlign = {
  "inline-start": "order-first ps-3.5 has-[>button]:-me-1.5 has-[>button]:ps-1.5",
  "inline-end": "order-last pe-3.5 has-[>button]:-ms-1.5 has-[>button]:pe-1.5",
  "block-start": "order-first w-full justify-start px-3.5 pt-3",
  "block-end": "order-last w-full justify-start px-3.5 pb-3",
};

/** Icons, text or buttons inside the group. */
export function InputGroupAddon({ className, align = "inline-start", ...props }: InputGroupAddonProps) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn("flex h-auto cursor-text select-none items-center gap-2 text-subtle [&>svg]:size-4 [&>svg]:shrink-0", addonAlign[align], className)}
      {...props}
    />
  );
}

/** The text input inside the group. */
export const InputGroupInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    data-slot="input-group-control"
    className={cn("h-full min-w-0 flex-1 bg-transparent px-3.5 text-foreground outline-none placeholder:text-subtle disabled:cursor-not-allowed group-has-[[data-align=inline-start]]/input-group:ps-0 group-has-[[data-align=inline-end]]/input-group:pe-0", className)}
    {...props}
  />
));
InputGroupInput.displayName = "InputGroupInput";

/** A textarea inside the group, for a message box with a toolbar row. */
export const InputGroupTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    data-slot="input-group-control"
    className={cn("min-h-20 w-full flex-1 resize-none bg-transparent px-3.5 py-3 text-foreground outline-none placeholder:text-subtle", className)}
    {...props}
  />
));
InputGroupTextarea.displayName = "InputGroupTextarea";

/** Plain text inside an addon, such as a URL prefix or a unit. */
export function InputGroupText({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="input-group-text" className={cn("flex items-center gap-2 whitespace-nowrap text-sm text-subtle [&_svg]:size-4", className)} {...props} />;
}

export type InputGroupButtonProps = Omit<React.ComponentProps<typeof Button>, "size"> & {
  size?: "xs" | "sm" | "icon-xs" | "icon-sm";
};

const groupButtonSizes = {
  xs: "h-6 gap-1 rounded-md px-2 text-xs",
  sm: "h-8 gap-1.5 rounded-lg px-2.5 text-xs",
  "icon-xs": "size-6 rounded-md p-0 [&_svg]:size-3.5",
  "icon-sm": "size-8 rounded-lg p-0",
};

/** A small button inside an addon, such as Copy or Clear. Defaults to the ghost style. */
export const InputGroupButton = React.forwardRef<HTMLButtonElement, InputGroupButtonProps>(({ className, size = "xs", variant = "ghost", type = "button", ...props }, ref) => (
  <Button ref={ref} type={type} variant={variant} data-size={size} className={cn("shadow-none", groupButtonSizes[size], className)} {...props} />
));
InputGroupButton.displayName = "InputGroupButton";
