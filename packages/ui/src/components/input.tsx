import * as React from "react";
import { cn } from "@kineticui/core";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  /** Icon or text shown before the value. */
  leading?: React.ReactNode;
  /** Icon, text or button shown after the value. */
  trailing?: React.ReactNode;
  /** Marks the field invalid and styles it red. */
  invalid?: boolean;
  /** Class for the outer wrapper (border, size). */
  wrapperClassName?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, wrapperClassName, leading, trailing, invalid, disabled, ...props }, ref) => (
    <div
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cn(
        "flex h-[var(--kn-control-h,2.75rem)] w-full items-center gap-2.5 rounded-xl border border-border bg-background px-3.5 text-sm transition-[border-color,box-shadow] duration-150",
        "has-[>input[aria-invalid=true]]:border-danger",
        "focus-within:border-accent focus-within:shadow-[0_0_0_4px_var(--kn-ring)]",
        "data-[invalid]:border-danger data-[invalid]:bg-danger-soft/40 data-[invalid]:focus-within:shadow-[0_0_0_4px_rgb(255_138_138/0.2)]",
        "data-[disabled]:cursor-not-allowed data-[disabled]:border-dashed data-[disabled]:opacity-60",
        wrapperClassName,
      )}
    >
      {leading ? <span className="flex shrink-0 text-subtle [&_svg]:size-4">{leading}</span> : null}
      <input
        ref={ref}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-subtle disabled:cursor-not-allowed",
          className,
        )}
        {...props}
      />
      {trailing ? <span className="flex shrink-0 items-center text-subtle [&_svg]:size-4">{trailing}</span> : null}
    </div>
  ),
);
Input.displayName = "Input";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
  /** Show "used / max" under the field when maxLength is set. */
  showCount?: boolean;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, showCount, maxLength, onChange, ...props }, ref) => {
    const [count, setCount] = React.useState(
      String(props.value ?? props.defaultValue ?? "").length,
    );
    return (
      <div className="flex w-full flex-col gap-1.5">
        <textarea
          ref={ref}
          maxLength={maxLength}
          aria-invalid={invalid || undefined}
          onChange={(e) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          className={cn(
            "min-h-24 w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-sm leading-relaxed text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-subtle focus:border-accent focus:shadow-[0_0_0_4px_var(--kn-ring)]",
            invalid && "border-danger",
            "aria-[invalid=true]:border-danger",
            className,
          )}
          {...props}
        />
        {showCount && maxLength ? (
          <span className="self-end font-mono text-xs text-subtle">
            {count} / {maxLength}
          </span>
        ) : null}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return <label className={cn("text-sm font-medium text-foreground", className)} {...props} />;
}

export type FieldProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  /** All-in-one: the label above the control. */
  label?: React.ReactNode;
  /** All-in-one: help text under the control. */
  hint?: React.ReactNode;
  /** All-in-one: an error under the control, in place of the hint. */
  error?: React.ReactNode;
  htmlFor?: string;
  /**
   * vertical stacks label and control; horizontal puts them side by side (a switch beside its label);
   * responsive is vertical on narrow screens and horizontal from md.
   */
  orientation?: "vertical" | "horizontal" | "responsive";
  children?: React.ReactNode;
};

const fieldOrientation = {
  vertical: "flex-col gap-1.5",
  horizontal: "flex-row items-center gap-3 [&>[data-slot=field-label]]:flex-auto",
  responsive: "flex-col gap-1.5 md:flex-row md:items-center md:gap-3",
};

/**
 * A label, a control and its help or error, spaced consistently.
 * Pass `label`, `hint` and `error`, or compose `FieldLabel`, `FieldDescription` and `FieldError` as children.
 * `data-invalid` turns the label and description red; a control with `aria-invalid` gets the red border.
 */
export function Field({ label, hint, error, htmlFor, orientation = "vertical", className, children, ...props }: FieldProps) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn("group/field flex data-[disabled=true]:opacity-60", !(label || hint || error) && "w-full", fieldOrientation[orientation], className)}
      {...props}
    >
      {label ? <Label htmlFor={htmlFor}>{label}</Label> : null}
      {children}
      {error ? (
        <span role="alert" className="text-xs text-danger">
          {error}
        </span>
      ) : hint ? (
        <span className="text-xs text-subtle">{hint}</span>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Composable field parts, named and shaped like shadcn/ui's. No hooks, so they render on the server.
 * ----------------------------------------------------------------------------------------------*/

export type FieldLabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

/**
 * The field's label. It can also wrap a whole choice card: put a Field with a radio or checkbox,
 * FieldContent, FieldTitle and FieldDescription inside, and the card highlights when checked.
 */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "flex w-fit select-none items-center gap-2 text-sm font-medium leading-snug text-foreground group-data-[disabled=true]/field:opacity-60 group-data-[invalid=true]/field:text-danger",
        // As a choice card.
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:items-stretch has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-border has-[>[data-slot=field]]:p-4 has-[>[data-slot=field]]:transition-colors",
        "has-[[data-state=checked]]:border-accent has-[[data-state=checked]]:bg-accent-soft/40 has-[:checked]:border-accent",
        className,
      )}
      {...props}
    />
  );
}

/** Help text under the control. */
export function FieldDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-xs leading-relaxed text-subtle group-data-[invalid=true]/field:text-danger [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-foreground", className)}
      {...props}
    />
  );
}

export type FieldErrorProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Errors as validation libraries return them. Duplicates are shown once; several become a list. */
  errors?: Array<{ message?: string } | undefined>;
};

/** The field's error. Renders nothing when there are no children and no error messages. */
export function FieldError({ className, children, errors, ...props }: FieldErrorProps) {
  let content: React.ReactNode = children;
  if (!content && errors?.length) {
    const messages = [...new Set(errors.map((e) => e?.message).filter((m): m is string => !!m))];
    content = messages.length === 1 ? messages[0] : messages.length ? (
      <ul className="ms-4 flex list-disc flex-col gap-1">
        {messages.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    ) : null;
  }
  if (!content) return null;
  return (
    <div role="alert" data-slot="field-error" className={cn("text-xs text-danger", className)} {...props}>
      {content}
    </div>
  );
}

/** A vertical stack of fields with consistent spacing. */
export function FieldGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="field-group" className={cn("flex w-full flex-col gap-6 [&>[data-slot=field-group]]:gap-4", className)} {...props} />;
}

/** Groups related fields; `disabled` disables every control inside. The composable partner of Fieldset. */
export function FieldSet({ className, ...props }: React.FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  return <fieldset data-slot="field-set" className={cn("m-0 flex min-w-0 flex-col gap-6 border-0 p-0 disabled:opacity-60", className)} {...props} />;
}

export type FieldLegendProps = React.HTMLAttributes<HTMLLegendElement> & {
  /** legend is a heading for the set; label sizes it like a field label (for a radio group). */
  variant?: "legend" | "label";
};

export function FieldLegend({ className, variant = "legend", ...props }: FieldLegendProps) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-3 font-medium text-foreground", variant === "legend" ? "font-display text-base font-semibold" : "text-sm", className)}
      {...props}
    />
  );
}

/** Stacks a FieldTitle and FieldDescription beside a control. */
export function FieldContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="field-content" className={cn("flex flex-1 flex-col gap-1 leading-snug", className)} {...props} />;
}

/** A title that isn't a label, such as the name of a choice card. */
export function FieldTitle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="field-title" className={cn("flex w-fit items-center gap-2 text-sm font-medium text-foreground", className)} {...props} />;
}

/** A divider between fields, optionally with text in the middle ("Or continue with email"). */
export function FieldSeparator({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-slot="field-separator" role={children ? undefined : "separator"} className={cn("relative flex items-center gap-3 text-xs text-subtle", className)} {...props}>
      <span aria-hidden className="h-px flex-1 bg-border" />
      {children ? (
        <>
          <span>{children}</span>
          <span aria-hidden className="h-px flex-1 bg-border" />
        </>
      ) : null}
    </div>
  );
}
