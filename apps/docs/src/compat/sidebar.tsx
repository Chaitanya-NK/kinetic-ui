"use client";

import * as React from "react";
import {
  Avatar,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@kineticui/ui";
import { BarChartIcon, FlagIcon, InboxIcon, KanbanIcon, SettingsIcon } from "@kineticui/icons";

const items = [
  { title: "Inbox", icon: InboxIcon, badge: 3 },
  { title: "Board", icon: KanbanIcon },
  { title: "Roadmap", icon: FlagIcon },
  { title: "Reports", icon: BarChartIcon },
];

function Status() {
  const { state, isMobile } = useSidebar();
  return <p className="text-sm text-muted">Sidebar is {isMobile ? "a sheet on this screen" : state}. Press Ctrl/⌘ + B to toggle it.</p>;
}

// In an app, read the "sidebar_state" cookie on the server: <SidebarProvider defaultOpen={cookie !== "false"}>.
// Here the demo sits in a box, so the sidebar fills the box instead of the window.
export default function SidebarComposable() {
  const [active, setActive] = React.useState("Board");
  return (
    <div className="relative h-[460px] w-full overflow-hidden rounded-xl border border-border [transform:translateZ(0)]">
      <SidebarProvider className="min-h-0 h-full">
        <Sidebar collapsible="icon" className="h-full!">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Kinetic Labs">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-sm font-bold text-accent-foreground">K</span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-medium text-foreground">Kinetic Labs</span>
                    <span className="text-xs text-subtle">Pro plan</span>
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={active === item.title} tooltip={item.title} onClick={() => setActive(item.title)}>
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
                    </SidebarMenuItem>
                  ))}
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Maya Kapoor">
                  <Avatar alt="Maya Kapoor" size="xs" />
                  <span>Maya Kapoor</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 border-b border-border px-3">
            <SidebarTrigger />
            <span className="text-sm font-medium">{active}</span>
          </header>
          <div className="p-4">
            <Status />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
