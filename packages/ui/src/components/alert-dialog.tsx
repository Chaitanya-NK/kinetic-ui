"use client";

import * as React from "react";
import { AlertDialog as AlertPrimitive } from "radix-ui";
import { useDirectionContext, useLocale } from "./locale-provider";
import { cn } from "@kineticui/core";
import { AlertIcon, TrashIcon } from "@kineticui/icons";
import { buttonVariants } from "./button";

export type ConfirmDialogProps = {
  /** The button that opens the dialog. */
  trigger: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** destructive: red styling and a trash icon. */
  tone?: "default" | "warning" | "destructive";
  /** If set, the user must type this text before confirming. */
  confirmText?: string;
  onConfirm: () => void | Promise<void>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const toneStyles = {
  default: { icon: null, iconBg: "", button: "bg-accent text-accent-foreground" },
  warning: { icon: AlertIcon, iconBg: "bg-warning-soft text-warning", button: "bg-warning text-background" },
  destructive: { icon: TrashIcon, iconBg: "bg-danger-soft text-danger", button: "bg-danger text-background" },
};

/** Confirmation that can't be dismissed by clicking outside. Optional type-to-confirm. */
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel: confirmProp,
  cancelLabel: cancelProp,
  tone = "default",
  confirmText,
  onConfirm,
  open,
  onOpenChange,
}: ConfirmDialogProps) {
  const dir = useDirectionContext();
  const { t: tr } = useLocale();
  const confirmLabel = confirmProp ?? tr("confirm");
  const cancelLabel = cancelProp ?? tr("cancel");
  const [typed, setTyped] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const t = toneStyles[tone];
  const Icon = t.icon;
  const locked = !!confirmText && typed !== confirmText;

  return (
    <AlertPrimitive.Root open={open} onOpenChange={(o) => { if (!o) setTyped(""); onOpenChange?.(o); }}>
      <AlertPrimitive.Trigger asChild>{trigger}</AlertPrimitive.Trigger>
      <AlertPrimitive.Portal>
        <AlertPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] data-[state=open]:animate-[kn-fade_0.2s_ease-out]" />
        <AlertPrimitive.Content dir={dir} className="fixed left-1/2 top-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-[20px] border border-border-strong bg-surface-raised p-6 shadow-overlay data-[state=open]:animate-[kn-dialog-in_0.25s_var(--ease-kn-spring)] focus:outline-none">
          <div className="flex gap-4">
            {Icon ? (
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", t.iconBg)}>
                <Icon size={18} />
              </span>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <AlertPrimitive.Title className="text-lg font-semibold tracking-tight">{title}</AlertPrimitive.Title>
              {description ? <AlertPrimitive.Description className="text-sm leading-relaxed text-muted">{description}</AlertPrimitive.Description> : null}
            </div>
          </div>
          {confirmText ? (
            <label className="flex flex-col gap-1.5 text-xs text-muted">
              <span>
                Type <code className="font-mono text-foreground">{confirmText}</code> to confirm
              </span>
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                autoComplete="off"
                className="h-10 rounded-[10px] border border-border bg-background px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
              />
            </label>
          ) : null}
          <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AlertPrimitive.Cancel className="h-10 rounded-[10px] border border-border-strong px-4 text-sm font-medium hover:bg-surface-overlay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
              {cancelLabel}
            </AlertPrimitive.Cancel>
            <AlertPrimitive.Action
              disabled={locked || busy}
              onClick={async (e) => {
                const r = onConfirm();
                if (r instanceof Promise) {
                  e.preventDefault();
                  setBusy(true);
                  await r.finally(() => setBusy(false));
                  onOpenChange?.(false);
                }
              }}
              className={cn("h-10 rounded-[10px] px-4 text-sm font-semibold transition-opacity disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground", t.button)}
            >
              {busy ? "Working…" : confirmLabel}
            </AlertPrimitive.Action>
          </div>
        </AlertPrimitive.Content>
      </AlertPrimitive.Portal>
    </AlertPrimitive.Root>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Composable alert dialog, with shadcn/ui's part names, for when ConfirmDialog's layout doesn't fit.
 * AlertDialogAction and AlertDialogCancel look like Buttons; with asChild they take your own Button.
 * ----------------------------------------------------------------------------------------------*/

export const AlertDialog = AlertPrimitive.Root;
export const AlertDialogTrigger = AlertPrimitive.Trigger;
export const AlertDialogPortal = AlertPrimitive.Portal;

export const AlertDialogOverlay = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof AlertPrimitive.Overlay>>(({ className, ...props }, ref) => (
  <AlertPrimitive.Overlay
    ref={ref}
    data-slot="alert-dialog-overlay"
    className={cn("fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] data-[state=open]:animate-[kn-fade_0.2s_ease-out]", className)}
    {...props}
  />
));
AlertDialogOverlay.displayName = "AlertDialogOverlay";

export const AlertDialogContent = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof AlertPrimitive.Content>>(({ className, dir, ...props }, ref) => {
  const ctxDir = useDirectionContext();
  return (
    <AlertPrimitive.Portal>
      <AlertDialogOverlay />
      <AlertPrimitive.Content
        ref={ref}
        dir={dir ?? ctxDir}
        data-slot="alert-dialog-content"
        className={cn(
          "fixed left-1/2 top-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-[20px] border border-border-strong bg-surface-raised p-6 text-foreground shadow-overlay data-[state=open]:animate-[kn-dialog-in_0.25s_var(--ease-kn-spring)] focus:outline-none", // rtl-ok: centring
          className,
        )}
        {...props}
      />
    </AlertPrimitive.Portal>
  );
});
AlertDialogContent.displayName = "AlertDialogContent";

export function AlertDialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-1.5 text-start", className)} {...props} />;
}

export function AlertDialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-dialog-footer" className={cn("mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export const AlertDialogTitle = React.forwardRef<HTMLHeadingElement, React.ComponentProps<typeof AlertPrimitive.Title>>(({ className, ...props }, ref) => (
  <AlertPrimitive.Title ref={ref} data-slot="alert-dialog-title" className={cn("text-lg font-semibold tracking-tight", className)} {...props} />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

export const AlertDialogDescription = React.forwardRef<HTMLParagraphElement, React.ComponentProps<typeof AlertPrimitive.Description>>(({ className, ...props }, ref) => (
  <AlertPrimitive.Description ref={ref} data-slot="alert-dialog-description" className={cn("text-sm leading-relaxed text-muted", className)} {...props} />
));
AlertDialogDescription.displayName = "AlertDialogDescription";

export const AlertDialogAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof AlertPrimitive.Action>>(({ className, asChild, ...props }, ref) => (
  <AlertPrimitive.Action ref={ref} asChild={asChild} data-slot="alert-dialog-action" className={asChild ? className : cn(buttonVariants({ size: "sm" }), "h-10 px-4", className)} {...props} />
));
AlertDialogAction.displayName = "AlertDialogAction";

export const AlertDialogCancel = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof AlertPrimitive.Cancel>>(({ className, asChild, ...props }, ref) => (
  <AlertPrimitive.Cancel
    ref={ref}
    asChild={asChild}
    data-slot="alert-dialog-cancel"
    className={asChild ? className : cn(buttonVariants({ variant: "outline", size: "sm" }), "h-10 px-4", className)}
    {...props}
  />
));
AlertDialogCancel.displayName = "AlertDialogCancel";
