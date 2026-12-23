import * as React from "react";
import { cn } from "@kineticui/core";
import { Avatar, type AvatarProps } from "./avatar";

export type PersonaProps = {
  name: string;
  /** Role, email or other secondary line. */
  subtitle?: React.ReactNode;
  /** A third line, e.g. "Last active 2h ago". */
  meta?: React.ReactNode;
  src?: string;
  color?: string;
  status?: AvatarProps["status"];
  size?: "sm" | "md" | "lg";
  /** Extra content on the right: a badge, a button. */
  aside?: React.ReactNode;
  className?: string;
};

const avatarSize = { sm: "sm", md: "md", lg: "lg" } as const;

/** A person at a glance: avatar, name, a subtitle and an optional status and action. */
export function Persona({ name, subtitle, meta, src, color, status, size = "md", aside, className }: PersonaProps) {
  return (
    <div className={cn("flex min-w-0 items-center", size === "sm" ? "gap-2.5" : "gap-3", className)}>
      <Avatar alt={name} src={src} color={color} status={status} size={avatarSize[size]} />
      <div className="min-w-0 flex-1">
        <p className={cn("truncate font-medium text-foreground", size === "lg" ? "text-base" : "text-sm")}>{name}</p>
        {subtitle && <p className={cn("truncate text-subtle", size === "sm" ? "text-[11px]" : "text-xs")}>{subtitle}</p>}
        {meta && <p className="truncate text-[11px] text-subtle">{meta}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
