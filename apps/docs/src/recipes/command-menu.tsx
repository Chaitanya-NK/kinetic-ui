"use client";

import * as React from "react";
import { Button, CommandPalette, Kbd, toast, type CommandPaletteItem } from "@kineticui/ui";
import { FileTextIcon, HomeIcon, LogOutIcon, MoonIcon, PlusIcon, SettingsIcon, UserPlusIcon } from "@kineticui/icons";
import { useTheme } from "@kineticui/core/theme";

export default function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const { resolvedMode, setMode } = useTheme();
  const go = (page: string) => () => toast(`Go to ${page}`); // router.push(...) in your app

  const items: CommandPaletteItem[] = [
    { id: "home", label: "Home", group: "Pages", icon: <HomeIcon />, onSelect: go("Home") },
    { id: "docs", label: "Documents", group: "Pages", icon: <FileTextIcon />, keywords: ["files"], onSelect: go("Documents") },
    { id: "settings", label: "Settings", group: "Pages", icon: <SettingsIcon />, shortcut: "⌘,", onSelect: go("Settings") },
    { id: "new", label: "New document", group: "Actions", icon: <PlusIcon />, shortcut: "⌘N", onSelect: () => toast.success("Created “Untitled”") },
    { id: "invite", label: "Invite Rohan Joshi", group: "Actions", icon: <UserPlusIcon />, keywords: ["team", "member"], onSelect: () => toast.success("Invite sent") },
    { id: "theme", label: `Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`, group: "Actions", icon: <MoonIcon />, onSelect: () => setMode(resolvedMode === "dark" ? "light" : "dark") },
    { id: "out", label: "Sign out", group: "Account", icon: <LogOutIcon />, onSelect: () => toast("Signed out (demo)") },
  ];

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Search or run a command <Kbd>⌘K</Kbd>
      </Button>
      <p className="text-xs text-muted">Or press ⌘K (Ctrl K) anywhere.</p>
      <CommandPalette items={items} open={open} onOpenChange={setOpen} hotkey placeholder="Type a command or search…" />
    </div>
  );
}
