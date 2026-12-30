"use client";

import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@kineticui/core";
import { ChevronLeftIcon, PanelLeftIcon } from "@kineticui/icons";
import { Button } from "./button";
import { Input } from "./input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import { useLocale, useResolvedDirection } from "./locale-provider";

type SidebarContextValue = { collapsed: boolean };
const SidebarContext = React.createContext<SidebarContextValue>({ collapsed: false });

export type SidebarProps = React.HTMLAttributes<HTMLElement> & {
  /** Icon-only mode. */
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Top slot, e.g. a workspace switcher. */
  header?: React.ReactNode;
  /** Bottom slot, e.g. a user card or upgrade prompt. */
  footer?: React.ReactNode;
};

/**
 * App sidebar. Inside a SidebarProvider it is the composable, shadcn-style sidebar (SidebarPanelProps);
 * outside one it is the all-in-one sidebar with sections, badges and a collapse-to-icons mode.
 */
export function Sidebar(props: SidebarProps & SidebarPanelProps) {
  const inProvider = React.useContext(ProviderContext) !== null;
  if (inProvider) {
    const { collapsed: _c, onCollapsedChange: _o, header: _h, footer: _f, ...panel } = props;
    return <SidebarPanel {...panel} />;
  }
  const { side: _s, variant: _v, collapsible: _k, ...simple } = props;
  return <SidebarSimple {...simple} />;
}

function SidebarSimple({ collapsed = false, onCollapsedChange, header, footer, className, children, ...props }: SidebarProps) {
  return (
    <SidebarContext.Provider value={{ collapsed }}>
      <aside
        data-collapsed={collapsed || undefined}
        className={cn(
          "flex h-full flex-col gap-2 border-e border-border bg-surface p-3 transition-[width] duration-300 ease-kn-out",
          collapsed ? "w-[68px]" : "w-64",
          className,
        )}
        {...props}
      >
        {header ? <div className="mb-2">{header}</div> : null}
        <nav aria-label="Sidebar" className="flex flex-1 flex-col gap-4 overflow-y-auto">
          {children}
        </nav>
        {footer && !collapsed ? <div className="mt-2">{footer}</div> : null}
        {onCollapsedChange ? (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => onCollapsedChange(!collapsed)}
            className="flex h-9 items-center justify-center gap-2 rounded-lg text-sm text-subtle hover:bg-surface-raised hover:text-foreground"
          >
            <ChevronLeftIcon size={16} className={cn("transition-transform duration-300", collapsed && "rotate-180")} />
            {collapsed ? null : "Collapse"}
          </button>
        ) : null}
      </aside>
    </SidebarContext.Provider>
  );
}

export function SidebarSection({ title, children }: { title?: string; children: React.ReactNode }) {
  const { collapsed } = React.useContext(SidebarContext);
  return (
    <div className="flex flex-col gap-0.5">
      {title && !collapsed ? <span className="px-3 pb-1 font-mono text-[10px] uppercase tracking-wider text-subtle">{title}</span> : null}
      {title && collapsed ? <span className="mx-3 mb-1 h-px bg-border" /> : null}
      {children}
    </div>
  );
}

export type SidebarItemProps = {
  icon?: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
};

export function SidebarItem({ icon, label, href, active, badge, onClick }: SidebarItemProps) {
  const { collapsed } = React.useContext(SidebarContext);
  const className = cn(
    "group relative flex h-10 w-full items-center gap-3 rounded-[10px] px-3 text-start text-sm transition-colors [&_svg]:size-[18px] [&_svg]:shrink-0",
    active ? "bg-surface-overlay font-medium text-foreground [&_svg]:text-accent" : "text-muted hover:bg-surface-raised hover:text-foreground",
    collapsed && "justify-center px-0",
  );
  const inner = (
    <>
      {icon}
      {collapsed ? null : <span className="flex-1 truncate">{label}</span>}
      {!collapsed && badge !== undefined ? <span className="rounded-full bg-surface-overlay px-2 py-0.5 text-[11px] text-muted">{badge}</span> : null}
      {collapsed ? (
        <span className="pointer-events-none absolute inset-s-full z-50 ms-3 hidden whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-background group-hover:block group-focus-visible:block">
          {label}
        </span>
      ) : null}
    </>
  );
  return href ? (
    <a href={href} aria-current={active ? "page" : undefined} aria-label={collapsed ? label : undefined} className={className}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={collapsed ? label : undefined} className={className}>
      {inner}
    </button>
  );
}

/* ================================================================================================
 * Composable sidebar, named and shaped like shadcn/ui's: SidebarProvider holds the open state
 * (remembered in a cookie, toggled with Ctrl/⌘ + B), Sidebar collapses to icons or off canvas on
 * desktop and becomes a sheet below md. Inside a SidebarProvider, <Sidebar> is this one; outside
 * it, <Sidebar> is the all-in-one above.
 * ==============================================================================================*/

const SIDEBAR_COOKIE = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_KEY = "b";
const MOBILE_QUERY = "(max-width: 767px)";

export type SidebarState = "expanded" | "collapsed";

export type SidebarProviderValue = {
  state: SidebarState;
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const ProviderContext = React.createContext<SidebarProviderValue | null>(null);

/** Open state, mobile state and the toggle, from inside a SidebarProvider. */
export function useSidebar(): SidebarProviderValue {
  const ctx = React.useContext(ProviderContext);
  if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>");
  return ctx;
}

function useIsMobile() {
  const [mobile, setMobile] = React.useState(false);
  React.useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const update = () => setMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  return mobile;
}

export type SidebarProviderProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Expanded on first render. Read the `sidebar_state` cookie on the server to render the remembered state. */
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/**
 * Wraps the sidebar and the page beside it. Remembers expanded or collapsed in the `sidebar_state`
 * cookie, toggles with Ctrl/⌘ + B, and sets `--sidebar-width` (16rem) and `--sidebar-width-icon` (3.5rem).
 */
export function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange, className, style, children, ...props }: SidebarProviderProps) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean) => {
      if (onOpenChange) onOpenChange(value);
      if (openProp === undefined) _setOpen(value);
      document.cookie = `${SIDEBAR_COOKIE}=${value}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`;
    },
    [onOpenChange, openProp],
  );
  const toggleSidebar = React.useCallback(() => (isMobile ? setOpenMobile((o) => !o) : setOpen(!open)), [isMobile, open, setOpen]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === SIDEBAR_KEY && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);

  const value = React.useMemo<SidebarProviderValue>(
    () => ({ state: open ? "expanded" : "collapsed", open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }),
    [open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <ProviderContext.Provider value={value}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={{ "--sidebar-width": "16rem", "--sidebar-width-icon": "3.5rem", ...style } as React.CSSProperties}
          className={cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-surface", className)}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </ProviderContext.Provider>
  );
}

export type SidebarPanelProps = React.HTMLAttributes<HTMLDivElement> & {
  /** left and right follow the reading direction: left is the start edge (the right edge in RTL). */
  side?: "left" | "right";
  /** sidebar sits flush; floating is a card with a gap; inset leaves the page as a raised card beside it. */
  variant?: "sidebar" | "floating" | "inset";
  /** icon shrinks to icons when collapsed, offcanvas slides away, none never collapses. */
  collapsible?: "offcanvas" | "icon" | "none";
};

function SidebarPanel({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }: SidebarPanelProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const { t } = useLocale();

  if (collapsible === "none") {
    return (
      <div data-slot="sidebar" className={cn("flex h-full w-(--sidebar-width) flex-col bg-surface text-foreground", className)} {...props}>
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          data-slot="sidebar"
          data-mobile="true"
          side={side === "left" ? "start" : "end"}
          showCloseButton={false}
          className="w-(--sidebar-width) gap-0 bg-surface p-0 [&>button]:hidden"
          style={{ "--sidebar-width": "18rem" } as React.CSSProperties}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{t("sidebar")}</SheetTitle>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className="group peer hidden text-foreground md:block"
      data-slot="sidebar"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
    >
      {/* Takes the sidebar's width in the layout, so the page beside it moves over. */}
      <div
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-kn-out motion-reduce:transition-none",
          "group-data-[collapsible=offcanvas]:w-0",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[inset-inline-start,inset-inline-end,width] duration-200 ease-kn-out motion-reduce:transition-none md:flex",
          side === "left"
            ? "inset-s-0 group-data-[collapsible=offcanvas]:inset-s-[calc(var(--sidebar-width)*-1)]"
            : "inset-e-0 group-data-[collapsible=offcanvas]:inset-e-[calc(var(--sidebar-width)*-1)]",
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem+2px)]"
            : cn("group-data-[collapsible=icon]:w-(--sidebar-width-icon)", side === "left" ? "border-e border-border" : "border-s border-border"),
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-surface group-data-[variant=floating]:rounded-2xl group-data-[variant=floating]:border group-data-[variant=floating]:border-border group-data-[variant=floating]:shadow-overlay"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** A button that opens and closes the sidebar (the sheet on mobile). */
export const SidebarTrigger = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  const { t } = useLocale();
  return (
    <Button
      ref={ref}
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label={t("toggleSidebar")}
      className={cn("text-muted", className)}
      onClick={(e) => {
        onClick?.(e);
        toggleSidebar();
      }}
      {...props}
    >
      <PanelLeftIcon data-kn-flip="true" />
    </Button>
  );
});
SidebarTrigger.displayName = "SidebarTrigger";

/** A thin strip on the sidebar's edge that toggles it on click or drag. */
export function SidebarRail({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { toggleSidebar, open } = useSidebar();
  const { t } = useLocale();
  const drag = React.useRef<{ x: number; done: boolean } | null>(null);
  return (
    <button
      type="button"
      data-slot="sidebar-rail"
      aria-label={t("toggleSidebar")}
      tabIndex={-1}
      title={t("toggleSidebar")}
      onClick={() => {
        if (drag.current?.done) return;
        toggleSidebar();
      }}
      onPointerDown={(e) => (drag.current = { x: e.clientX, done: false })}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || d.done || e.buttons !== 1) return;
        const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
        const dx = (e.clientX - d.x) * (rtl ? -1 : 1);
        // Drag outwards to open, inwards to close.
        if ((open && dx < -24) || (!open && dx > 24)) {
          d.done = true;
          toggleSidebar();
        }
      }}
      onPointerUp={() => setTimeout(() => (drag.current = null))}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-colors after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 hover:after:bg-border-strong sm:flex rtl:translate-x-1/2",
        "group-data-[side=left]:inset-e-[-1rem] group-data-[side=right]:inset-s-0",
        "cursor-ew-resize group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:start-full",
        className,
      )}
      {...props}
    />
  );
}

/** The main area beside the sidebar. With variant="inset" it becomes a raised card. */
export function SidebarInset({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex w-full min-w-0 flex-1 flex-col bg-background",
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-border md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sidebar-header" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
}

export function SidebarFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sidebar-footer" className={cn("mt-auto flex flex-col gap-2 p-2", className)} {...props} />;
}

/** The scrolling middle of the sidebar, holding its groups. */
export function SidebarContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className)}
      {...props}
    />
  );
}

export function SidebarSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" data-slot="sidebar-separator" className={cn("mx-2 h-px w-auto bg-border", className)} {...props} />;
}

export function SidebarGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sidebar-group" className={cn("relative flex w-full min-w-0 flex-col p-2", className)} {...props} />;
}

type AsChildProps<T> = T & { asChild?: boolean };

/** A group's heading. It fades out when the sidebar collapses to icons. */
export function SidebarGroupLabel({ className, asChild, ...props }: AsChildProps<React.HTMLAttributes<HTMLDivElement>>) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="sidebar-group-label"
      className={cn(
        "flex h-8 shrink-0 items-center rounded-lg px-2 font-mono text-[10px] uppercase tracking-wider text-subtle outline-none transition-[margin,opacity] duration-200 ease-kn-out focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

/** A button beside a group's label, such as "Add project". */
export function SidebarGroupAction({ className, asChild, ...props }: AsChildProps<React.ButtonHTMLAttributes<HTMLButtonElement>>) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="sidebar-group-action"
      className={cn(
        "absolute inset-e-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-subtle outline-none hover:bg-surface-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

export function SidebarGroupContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sidebar-group-content" className={cn("w-full text-sm", className)} {...props} />;
}

export function SidebarMenu({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return <ul data-slot="sidebar-menu" className={cn("m-0 flex w-full min-w-0 list-none flex-col gap-0.5 p-0", className)} {...props} />;
}

export function SidebarMenuItem({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) {
  return <li data-slot="sidebar-menu-item" className={cn("group/menu-item relative", className)} {...props} />;
}

const menuButtonSizes = {
  default: "h-9 text-sm",
  sm: "h-7 text-xs",
  lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
};

export type SidebarMenuButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Render as the child element, such as a Next.js <Link>. */
  asChild?: boolean;
  isActive?: boolean;
  /** Shown beside the button only while the sidebar is collapsed to icons. */
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "outline";
};

/** A menu entry. Put an icon and a <span> label inside; the label hides when collapsed to icons. */
export const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(
  ({ asChild = false, isActive = false, tooltip, size = "default", variant = "default", className, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "button";
    const { isMobile, state } = useSidebar();
    const dir = useResolvedDirection();
    const button = (
      <Comp
        ref={ref}
        data-slot="sidebar-menu-button"
        data-size={size}
        data-active={isActive || undefined}
        aria-current={isActive && asChild ? "page" : undefined}
        className={cn(
          "peer/menu-button flex w-full items-center gap-2.5 overflow-hidden rounded-[10px] p-2 text-start text-muted outline-none transition-[width,height,padding,background-color,color] duration-150 motion-reduce:transition-none",
          "hover:bg-surface-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
          "data-[active]:bg-surface-overlay data-[active]:font-medium data-[active]:text-foreground data-[active]:[&>svg]:text-accent",
          "group-has-[[data-slot=sidebar-menu-action]]/menu-item:pe-8 group-has-[[data-slot=sidebar-menu-badge]]/menu-item:pe-10",
          "group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-[18px] [&>svg]:shrink-0",
          variant === "outline" && "border border-border bg-background",
          menuButtonSizes[size],
          className,
        )}
        {...props}
      />
    );
    if (!tooltip) return button;
    const content = typeof tooltip === "string" ? { children: tooltip } : tooltip;
    return (
      // Kept closed (not just hidden) when expanded or on a phone, so it never takes the Escape key from the sheet.
      <Tooltip {...(state !== "collapsed" || isMobile ? { open: false } : {})}>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent side={dir === "rtl" ? "left" : "right"} align="center" {...content} />
      </Tooltip>
    );
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";

/** A small button at the end of a menu item, such as "More". */
export function SidebarMenuAction({
  className,
  asChild,
  showOnHover = false,
  ...props
}: AsChildProps<React.ButtonHTMLAttributes<HTMLButtonElement>> & { showOnHover?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="sidebar-menu-action"
      className={cn(
        "absolute inset-e-1 top-1.5 flex aspect-square w-6 items-center justify-center rounded-md text-subtle outline-none hover:bg-surface-overlay hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:hidden",
        showOnHover && "md:opacity-0 group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

/** A count at the end of a menu item, such as unread items. Hidden when collapsed to icons. */
export function SidebarMenuBadge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      className={cn(
        "pointer-events-none absolute inset-e-1.5 top-1.5 flex h-6 min-w-6 select-none items-center justify-center rounded-full bg-surface-overlay px-1.5 text-[11px] font-medium tabular-nums text-muted",
        "group-data-[collapsible=icon]:hidden peer-data-[active]/menu-button:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** A placeholder menu row while items load. */
export function SidebarMenuSkeleton({ className, showIcon = false, ...props }: React.HTMLAttributes<HTMLDivElement> & { showIcon?: boolean }) {
  return (
    <div data-slot="sidebar-menu-skeleton" aria-hidden className={cn("flex h-9 items-center gap-2.5 rounded-[10px] px-2", className)} {...props}>
      {showIcon ? <span className="size-[18px] shrink-0 animate-pulse rounded-md bg-surface-overlay" /> : null}
      <span className="h-3.5 w-[65%] animate-pulse rounded bg-surface-overlay group-data-[collapsible=icon]:hidden" />
    </div>
  );
}

/** Nested items under a menu item. Hidden when collapsed to icons. */
export function SidebarMenuSub({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn("mx-3.5 my-0.5 flex min-w-0 list-none flex-col gap-0.5 border-s border-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden", className)}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) {
  return <li data-slot="sidebar-menu-sub-item" className={cn("group/menu-sub-item relative", className)} {...props} />;
}

export function SidebarMenuSubButton({
  asChild = false,
  isActive = false,
  size = "md",
  className,
  ...props
}: AsChildProps<React.AnchorHTMLAttributes<HTMLAnchorElement>> & { isActive?: boolean; size?: "sm" | "md" }) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-active={isActive || undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex h-7 min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2 text-muted outline-none hover:bg-surface-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        "data-[active]:bg-surface-overlay data-[active]:text-foreground",
        size === "sm" ? "text-xs" : "text-sm",
        className,
      )}
      {...props}
    />
  );
}

/** A search or filter field at the top of the sidebar. */
export const SidebarInput = React.forwardRef<HTMLInputElement, React.ComponentProps<typeof Input>>(({ wrapperClassName, ...props }, ref) => (
  <Input ref={ref} data-slot="sidebar-input" wrapperClassName={cn("h-9 rounded-[10px] bg-background", wrapperClassName)} {...props} />
));
SidebarInput.displayName = "SidebarInput";
