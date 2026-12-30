"use client";

import * as React from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { useDirectionContext } from "./locale-provider";
import { cn } from "@kineticui/core";

const contentClass = cn(
  "z-50 flex items-center gap-2 rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-overlay",
  "origin-[var(--radix-tooltip-content-transform-origin)] data-[state=delayed-open]:animate-[kn-pop_0.15s_ease-out]",
  // A <Kbd> inside reads on the inverted surface.
  "[&_kbd]:border-background/25 [&_kbd]:bg-transparent [&_kbd]:text-background/70",
);

/** Set when a TooltipProvider is above, so composed tooltips use its delay instead of adding their own. */
const ProviderContext = React.createContext(false);

/** The all-in-one form: wrap one focusable element and pass `content`. */
export type TooltipSimpleProps = {
  content: React.ReactNode;
  /** Keyboard shortcut shown on the right, e.g. "⌘ C". */
  shortcut?: string;
  side?: "top" | "right" | "bottom" | "left";
  delay?: number;
  children: React.ReactElement;
  className?: string;
};

/**
 * The composable form, with shadcn/ui's part names: leave out `content` and compose
 * `TooltipTrigger` and `TooltipContent` inside.
 */
export type TooltipRootProps = React.ComponentProps<typeof TooltipPrimitive.Root> & { content?: undefined };

export type TooltipProps = TooltipSimpleProps | TooltipRootProps;

/**
 * Wrap any focusable element and pass `content`, or compose `TooltipTrigger` + `TooltipContent`.
 * Works with no setup; a `TooltipProvider` above sets the delay for every tooltip inside it.
 */
export function Tooltip(props: TooltipProps) {
  if (props.content === undefined) return <TooltipRoot {...(props as TooltipRootProps)} />;
  return <TooltipWithContent {...props} />;
}

function TooltipRoot({ content: _content, delayDuration, ...props }: TooltipRootProps) {
  const hasProvider = React.useContext(ProviderContext);
  const root = <TooltipPrimitive.Root delayDuration={delayDuration} {...props} />;
  return hasProvider ? root : <TooltipPrimitive.Provider delayDuration={delayDuration ?? 300}>{root}</TooltipPrimitive.Provider>;
}

function TooltipWithContent({ content, shortcut, side = "top", delay = 300, children, className }: TooltipSimpleProps) {
  const dir = useDirectionContext();
  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content dir={dir} side={side} sideOffset={8} className={cn(contentClass, className)}>
            {content}
            {shortcut ? <span className="font-mono text-[11px] opacity-60">{shortcut}</span> : null}
            <TooltipPrimitive.Arrow className="fill-foreground" width={10} height={5} />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

export type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;

/** Mount once (for example in the app shell) to set the delay for every composed tooltip inside. */
export function TooltipProvider({ delayDuration = 300, ...props }: TooltipProviderProps) {
  return (
    <ProviderContext.Provider value>
      <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />
    </ProviderContext.Provider>
  );
}

/** The element that shows the tooltip on hover and focus. Use `asChild` to wrap a Button or link. */
export const TooltipTrigger = TooltipPrimitive.Trigger;

export type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content>;

/** The tooltip itself. Any content works, such as text and a <Kbd> shortcut. */
export const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, sideOffset = 8, children, dir, ...props }, ref) => {
    const ctxDir = useDirectionContext();
    return (
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content ref={ref} data-slot="tooltip-content" dir={dir ?? ctxDir} sideOffset={sideOffset} className={cn(contentClass, className)} {...props}>
          {children}
          <TooltipPrimitive.Arrow className="fill-foreground" width={10} height={5} />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    );
  },
);
TooltipContent.displayName = "TooltipContent";
