import * as React from "react";
import { cn } from "@kineticui/core";

/**
 * Typography: Title, Text, Anchor, Code, Mark, Highlight, Blockquote, List and Typography (a wrapper
 * that styles raw HTML such as Markdown or CMS output).
 */

/* ------------------------------------------------------------------ Title */

const titleSizes = {
  1: "text-4xl sm:text-5xl tracking-tight",
  2: "text-3xl sm:text-4xl tracking-tight",
  3: "text-2xl sm:text-3xl tracking-tight",
  4: "text-xl sm:text-2xl",
  5: "text-lg",
  6: "text-base",
} as const;

export type TitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level, h1–h6. Default 2. */
  order?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Look like another level while keeping the semantic one. */
  size?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Clamp to this many lines. */
  lineClamp?: number;
};

/** A heading in the display font, h1–h6. */
export function Title({ order = 2, size, lineClamp, className, style, ...props }: TitleProps) {
  const Tag = `h${order}` as "h1";
  return (
    <Tag
      className={cn("font-display font-semibold leading-tight text-foreground text-balance", titleSizes[size ?? order], lineClamp && "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical]", className)}
      style={lineClamp ? { WebkitLineClamp: lineClamp, ...style } : style}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ Text */

const textSizes = { xs: "text-xs", sm: "text-sm", md: "text-base", lg: "text-lg", xl: "text-xl" } as const;
const tones = {
  default: "text-foreground",
  muted: "text-muted",
  subtle: "text-subtle",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
} as const;
const weights = { regular: "font-normal", medium: "font-medium", semibold: "font-semibold", bold: "font-bold" } as const;

export type TextProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  size?: keyof typeof textSizes;
  tone?: keyof typeof tones;
  weight?: keyof typeof weights;
  /** Font family. Default sans. */
  font?: "sans" | "display" | "mono";
  /** Cut to one line with an ellipsis. */
  truncate?: boolean;
  /** Clamp to this many lines. */
  lineClamp?: number;
};

/** Body text with size, tone, weight and truncation. */
export function Text({ as: As = "p", size = "md", tone = "default", weight = "regular", font = "sans", truncate, lineClamp, className, style, ...props }: TextProps) {
  return (
    <As
      className={cn(
        textSizes[size],
        tones[tone],
        weights[weight],
        font === "display" ? "font-display" : font === "mono" ? "font-mono" : "",
        "leading-relaxed",
        truncate && "truncate",
        lineClamp && "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical]",
        className,
      )}
      style={lineClamp ? { WebkitLineClamp: lineClamp, ...style } : style}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ Anchor */

export type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Underline: always, on hover only, or never. Default hover. */
  underline?: "always" | "hover" | "never";
  /** Open in a new tab with a marker. Defaults to true for absolute URLs. */
  external?: boolean;
  /** Render your router's link, e.g. Next's Link. */
  as?: React.ElementType;
};

/** A styled link. External links open in a new tab and say so to screen readers. */
export const Anchor = React.forwardRef<HTMLAnchorElement, AnchorProps>(({ underline = "hover", external, as: As = "a", className, children, href, ...props }, ref) => {
  const ext = external ?? (typeof href === "string" && /^https?:\/\//.test(href));
  return (
    <As
      ref={ref}
      href={href}
      {...(ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "rounded-sm font-medium text-accent underline-offset-4 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
        underline === "always" && "underline decoration-accent/40 hover:decoration-accent",
        underline === "hover" && "hover:underline",
        className,
      )}
      {...props}
    >
      {children}
      {ext && (
        <>
          <svg aria-hidden viewBox="0 0 12 12" className="ms-0.5 inline size-[0.7em] align-baseline" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4.5 2.5h5v5M9.5 2.5l-7 7" />
          </svg>
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </As>
  );
});
Anchor.displayName = "Anchor";

/* ------------------------------------------------------------------ Code, Mark, Highlight */

/** Inline code, or a simple block with `block`. Use CodeBlock for highlighting and copy. */
export function Code({ block, className, children, ...props }: React.HTMLAttributes<HTMLElement> & { block?: boolean }) {
  if (block)
    return (
      <pre className={cn("overflow-x-auto rounded-xl border border-border bg-surface-raised p-4 font-mono text-[13px] leading-relaxed text-foreground", className)} {...props}>
        <code>{children}</code>
      </pre>
    );
  return (
    <code className={cn("rounded-md border border-border bg-surface-raised px-1.5 py-0.5 font-mono text-[0.85em] text-foreground", className)} {...props}>
      {children}
    </code>
  );
}

const markTones = {
  accent: "bg-accent-soft text-accent-soft-foreground",
  warning: "bg-warning-soft text-foreground",
  success: "bg-success-soft text-foreground",
  danger: "bg-danger-soft text-foreground",
  info: "bg-info-soft text-foreground",
} as const;

/** Highlighted text. */
export function Mark({ tone = "accent", className, ...props }: React.HTMLAttributes<HTMLElement> & { tone?: keyof typeof markTones }) {
  return <mark className={cn("rounded-[4px] px-0.5 [box-decoration-break:clone]", markTones[tone], className)} {...props} />;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export type HighlightProps = {
  /** The text to search in. */
  children: string;
  /** Word or words to highlight (case-insensitive). */
  highlight: string | string[];
  tone?: keyof typeof markTones;
  className?: string;
};

/** Highlights every match of one or more terms in a string, e.g. search results. */
export function Highlight({ children, highlight, tone, className }: HighlightProps) {
  const terms = (Array.isArray(highlight) ? highlight : [highlight]).map((t) => t.trim()).filter(Boolean);
  if (!terms.length) return <span className={className}>{children}</span>;
  const re = new RegExp(`(${terms.map(escapeRe).join("|")})`, "gi");
  const parts = children.split(re);
  return (
    <span className={className}>
      {parts.map((part, i) => (i % 2 === 1 ? <Mark key={i} tone={tone}>{part}</Mark> : <React.Fragment key={i}>{part}</React.Fragment>))}
    </span>
  );
}

/* ------------------------------------------------------------------ Blockquote */

export type BlockquoteProps = React.HTMLAttributes<HTMLQuoteElement> & {
  /** Who said it. */
  cite?: React.ReactNode;
  /** Icon in the corner. Defaults to a quote mark. Pass null to hide. */
  icon?: React.ReactNode;
  tone?: "accent" | "info" | "success" | "warning" | "danger";
};

const barTones = { accent: "border-accent", info: "border-info", success: "border-success", warning: "border-warning", danger: "border-danger" } as const;
const iconTones = { accent: "bg-accent text-accent-foreground", info: "bg-info text-background", success: "bg-success text-background", warning: "bg-warning text-background", danger: "bg-danger text-background" } as const;

/** A quotation with a coloured bar, an optional source and a corner icon. */
export function Blockquote({ cite, icon, tone = "accent", className, children, ...props }: BlockquoteProps) {
  return (
    <figure className={cn("relative rounded-e-2xl border-s-[3px] bg-surface py-5 ps-6 pe-5", barTones[tone], className)}>
      {icon !== null && (
        <span aria-hidden className={cn("absolute -inset-s-[15px] -top-3.5 grid size-7 place-items-center rounded-full", iconTones[tone])}>
          {icon ?? (
            <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
              <path d="M9.6 6C6.5 7.4 4.5 10.2 4.5 13.6V18h6v-6H7.7c.2-1.9 1.4-3.4 3.3-4.3L9.6 6zm9 0c-3.1 1.4-5.1 4.2-5.1 7.6V18h6v-6h-2.8c.2-1.9 1.4-3.4 3.3-4.3L18.6 6z" />
            </svg>
          )}
        </span>
      )}
      <blockquote className="text-base leading-relaxed text-foreground" {...props}>
        {children}
      </blockquote>
      {cite && <figcaption className="mt-3 text-sm text-subtle">— {cite}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ List */

export type ListProps = React.HTMLAttributes<HTMLUListElement | HTMLOListElement> & {
  type?: "unordered" | "ordered";
  /** Replace bullets with an icon for every item (ListItem can override). */
  icon?: React.ReactNode;
  spacing?: "xs" | "sm" | "md" | "lg";
  size?: "sm" | "md" | "lg";
};

const ListIcon = React.createContext<React.ReactNode>(null);
const listSpacing = { xs: "gap-1", sm: "gap-2", md: "gap-3", lg: "gap-4" } as const;

/** A bulleted or numbered list, or a list with icons. */
export function List({ type = "unordered", icon, spacing = "sm", size = "md", className, children, ...props }: ListProps) {
  const Tag = type === "ordered" ? "ol" : "ul";
  return (
    <ListIcon.Provider value={icon}>
      <Tag
        className={cn(
          "flex flex-col text-muted",
          listSpacing[spacing],
          size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base",
          icon ? "list-none" : type === "ordered" ? "list-decimal ps-5 marker:font-mono marker:text-subtle" : "list-disc ps-5 marker:text-accent",
          className,
        )}
        {...props}
      >
        {children}
      </Tag>
    </ListIcon.Provider>
  );
}

/** An item in a List. `icon` overrides the list's icon. */
export function ListItem({ icon, className, children, ...props }: React.LiHTMLAttributes<HTMLLIElement> & { icon?: React.ReactNode }) {
  const inherited = React.useContext(ListIcon);
  const shown = icon ?? inherited;
  return (
    <li className={cn(shown ? "flex items-start gap-2.5" : "ps-1", className)} {...props}>
      {shown && <span aria-hidden className="mt-[0.2em] flex shrink-0 text-accent [&_svg]:size-[1.1em]">{shown}</span>}
      <span className="min-w-0">{children}</span>
    </li>
  );
}

/* ------------------------------------------------------------------ Typography (prose) */

/**
 * Styles plain HTML inside it (h1–h4, p, a, lists, code, pre, blockquote, hr, tables, images), for
 * Markdown or CMS output you can't add classes to.
 */
export function Typography({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "max-w-[70ch] text-base leading-[1.75] text-muted",
        "[&>*+*]:mt-5",
        "[&_h1]:font-display [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-foreground",
        "[&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground",
        "[&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground",
        "[&_h4]:mt-6 [&_h4]:font-semibold [&_h4]:text-foreground",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-accent",
        "[&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_li]:mt-1.5 [&_li]:ps-1 [&_ul_li]:marker:text-accent [&_ol_li]:marker:font-mono [&_ol_li]:marker:text-subtle",
        "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:border [&_:not(pre)>code]:border-border [&_:not(pre)>code]:bg-surface-raised [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.85em] [&_:not(pre)>code]:text-foreground",
        "[&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface-raised [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_pre]:text-foreground",
        "[&_blockquote]:border-s-[3px] [&_blockquote]:border-accent [&_blockquote]:ps-5 [&_blockquote]:italic [&_blockquote]:text-foreground",
        "[&_hr]:my-10 [&_hr]:border-border",
        "[&_img]:rounded-xl [&_img]:border [&_img]:border-border",
        "[&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_th]:border-b [&_th]:border-border-strong [&_th]:px-3 [&_th]:py-2 [&_th]:text-start [&_th]:font-semibold [&_th]:text-foreground [&_td]:border-b [&_td]:border-border [&_td]:px-3 [&_td]:py-2",
        className,
      )}
      {...props}
    />
  );
}
