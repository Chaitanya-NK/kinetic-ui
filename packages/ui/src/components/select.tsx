"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "radix-ui";
import { useResolvedDirection, useLocale } from "./locale-provider";
import { cn } from "@kineticui/core";
import { CheckIcon, ChevronDownIcon } from "@kineticui/icons";

export type SelectOption = {
  value: string;
  label: React.ReactNode;
  /** Small text under the label. */
  description?: React.ReactNode;
  /** Icon or colour dot before the label. */
  icon?: React.ReactNode;
  /** Options with the same group are listed under one heading. */
  group?: string;
  disabled?: boolean;
};

/** The all-in-one form: pass `options` and Select renders the trigger, list and items for you. */
export type SelectOptionsProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  contentClassName?: string;
  name?: string;
  "aria-label"?: string;
  id?: string;
  /** md (44px, default) for forms, sm (36px) for toolbars and table rows, xs (28px) for inline chips. */
  size?: "xs" | "sm" | "md";
  /** ghost drops the border, for a select embedded in another control. */
  variant?: "default" | "ghost";
  children?: undefined;
};

/**
 * The composable form, with shadcn/ui's part names: leave out `options` and compose
 * `SelectTrigger`, `SelectValue`, `SelectContent` and `SelectItem` inside.
 */
export type SelectRootProps = React.ComponentProps<typeof SelectPrimitive.Root> & {
  options?: undefined;
  children: React.ReactNode;
};

export type SelectProps = SelectOptionsProps | SelectRootProps;

const triggerStates =
  "focus-visible:border-accent focus-visible:shadow-[0_0_0_4px_var(--kn-ring)] data-[state=open]:border-accent data-[placeholder]:text-subtle disabled:opacity-50 aria-[invalid=true]:border-danger";
const contentClass =
  "z-50 max-h-[min(360px,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-border-strong bg-surface-raised p-1.5 text-sm shadow-overlay data-[state=open]:animate-[kn-pop_0.16s_var(--ease-kn-out)]";
const itemClass =
  "relative flex cursor-default select-none items-center gap-2.5 rounded-lg py-2 ps-2.5 pe-8 text-foreground outline-none data-[disabled]:opacity-40 data-[highlighted]:bg-surface-overlay [&_svg]:size-4";
const labelClass = "px-2.5 pb-1 pt-2 font-mono text-[10px] uppercase tracking-wider text-subtle";

const triggerSizes = {
  xs: "h-7 gap-1 rounded-md px-2 text-xs",
  sm: "h-9 rounded-[10px] px-3 text-sm",
  md: "h-[var(--kn-control-h,2.75rem)] rounded-xl px-3.5 text-sm",
};

/**
 * Accessible custom select with groups, icons and descriptions.
 * Pass `options` for the all-in-one select, or compose shadcn-style parts as children.
 */
export function Select(props: SelectProps) {
  if (props.options === undefined) return <SelectRoot {...(props as SelectRootProps)} />;
  return <SelectWithOptions {...props} />;
}

function SelectRoot({ options: _options, dir, ...props }: SelectRootProps) {
  const resolved = useResolvedDirection();
  return <SelectPrimitive.Root dir={dir ?? resolved} {...props} />;
}

function SelectWithOptions({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder: placeholderProp,
  disabled,
  invalid,
  className,
  contentClassName,
  name,
  id,
  size = "md",
  variant = "default",
  ...rest
}: SelectOptionsProps) {
  const { t } = useLocale();
  const placeholder = placeholderProp ?? t("select");
  const dir = useResolvedDirection();
  const groups = React.useMemo(() => {
    const map = new Map<string, SelectOption[]>();
    for (const o of options) map.set(o.group ?? "", [...(map.get(o.group ?? "") ?? []), o]);
    return [...map.entries()];
  }, [options]);

  return (
    <SelectPrimitive.Root dir={dir} value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} name={name}>
      <SelectPrimitive.Trigger
        id={id}
        // A combobox takes no name from its text: fall back to the placeholder when there is no label.
        aria-label={rest["aria-label"] ?? (id ? undefined : typeof placeholder === "string" ? placeholder : undefined)}
        aria-invalid={invalid || undefined}
        className={cn(
          "group flex w-full items-center justify-between gap-2 border text-start text-foreground outline-none transition-[border-color,box-shadow,background-color]",
          triggerSizes[size],
          variant === "ghost" ? "border-transparent bg-surface-raised hover:bg-surface-overlay" : "border-border bg-background",
          triggerStates,
          invalid && "border-danger",
          className,
        )}
      >
        <span className="flex min-w-0 items-center gap-2 truncate [&_svg]:size-4">
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon size={size === "xs" ? 12 : 15} className="shrink-0 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className={cn(contentClass, contentClassName)}
        >
          <SelectPrimitive.Viewport>
            {groups.map(([group, items], gi) => (
              <SelectPrimitive.Group key={group || gi}>
                {group ? (
                  <SelectPrimitive.Label className={labelClass}>{group}</SelectPrimitive.Label>
                ) : null}
                {items.map((o) => (
                  <SelectPrimitive.Item
                    key={o.value}
                    value={o.value}
                    disabled={o.disabled}
                    className={itemClass}
                  >
                    {o.icon}
                    <span className="flex flex-col">
                      <SelectPrimitive.ItemText>{o.label}</SelectPrimitive.ItemText>
                      {o.description ? <span className="text-xs text-subtle">{o.description}</span> : null}
                    </span>
                    <SelectPrimitive.ItemIndicator className="absolute inset-e-2.5 text-accent">
                      <CheckIcon size={14} strokeWidth={2.5} />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Group>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Composable parts, named and shaped like shadcn/ui's, so code written for it moves over with an
 * import change. Use them inside <Select> without `options`.
 * ----------------------------------------------------------------------------------------------*/

const composedTriggerSizes = {
  xs: "h-7 gap-1 rounded-md px-2 text-xs",
  sm: "h-8 rounded-[9px] px-2.5 text-sm",
  default: "h-[var(--kn-control-h,2.75rem)] rounded-xl px-3.5 text-sm",
  md: "h-[var(--kn-control-h,2.75rem)] rounded-xl px-3.5 text-sm",
};

export type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  /** sm is 32px; default follows the density (44px, or 36px when compact); xs is 28px. */
  size?: "xs" | "sm" | "default" | "md";
  /** ghost drops the border, for a select embedded in another control. */
  variant?: "default" | "ghost";
};

/** The button that opens the list. Put a <SelectValue /> inside. Fits its content unless you give it a width. */
export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, size = "default", variant = "default", children, ...props }, ref) => (
    <SelectPrimitive.Trigger
      ref={ref}
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "group flex w-fit items-center justify-between gap-2 whitespace-nowrap border text-start text-foreground outline-none transition-[border-color,box-shadow,background-color]",
        "[&>span]:flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-2 [&>span]:truncate [&_svg]:size-4 [&_svg]:shrink-0",
        composedTriggerSizes[size],
        variant === "ghost" ? "border-transparent bg-surface-raised hover:bg-surface-overlay" : "border-border bg-background",
        triggerStates,
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon size={size === "xs" ? 12 : 15} className="shrink-0 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  ),
);
SelectTrigger.displayName = "SelectTrigger";

export type SelectValueProps = React.ComponentProps<typeof SelectPrimitive.Value>;

/** Shows the selected item's content, or the placeholder (by default the locale's "Select"). */
export function SelectValue({ placeholder, ...props }: SelectValueProps) {
  const { t } = useLocale();
  return <SelectPrimitive.Value data-slot="select-value" placeholder={placeholder ?? t("select")} {...props} />;
}

export type SelectContentProps = React.ComponentProps<typeof SelectPrimitive.Content>;

/** The list. As wide as the trigger at least; `align` and `position` work as in shadcn/ui. */
export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ className, children, position = "popper", sideOffset = 6, ...props }, ref) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        data-slot="select-content"
        position={position}
        sideOffset={position === "popper" ? sideOffset : undefined}
        className={cn(contentClass, className)}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex h-6 items-center justify-center text-subtle">
          <ChevronDownIcon size={14} className="rotate-180" />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex h-6 items-center justify-center text-subtle">
          <ChevronDownIcon size={14} />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);
SelectContent.displayName = "SelectContent";

export type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item>;

/** One option. Children can be any content (an avatar, a colour dot, a badge); the trigger shows the same. */
export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item ref={ref} data-slot="select-item" className={cn(itemClass, className)} {...props}>
    <SelectPrimitive.ItemText>
      <span className="flex min-w-0 items-center gap-2">{children}</span>
    </SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator className="absolute inset-e-2.5 text-accent">
      <CheckIcon size={14} strokeWidth={2.5} />
    </SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
));
SelectItem.displayName = "SelectItem";

/** Groups items under a SelectLabel. */
export const SelectGroup = SelectPrimitive.Group;

export const SelectLabel = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof SelectPrimitive.Label>>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} data-slot="select-label" className={cn(labelClass, className)} {...props} />
));
SelectLabel.displayName = "SelectLabel";

export const SelectSeparator = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof SelectPrimitive.Separator>>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} data-slot="select-separator" className={cn("-mx-1.5 my-1.5 h-px bg-border", className)} {...props} />
));
SelectSeparator.displayName = "SelectSeparator";

export const SelectScrollUpButton = SelectPrimitive.ScrollUpButton;
export const SelectScrollDownButton = SelectPrimitive.ScrollDownButton;
