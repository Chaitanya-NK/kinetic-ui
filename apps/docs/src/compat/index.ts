/**
 * "Coming from shadcn/ui" sections on component pages. Each example is one file in this folder,
 * run live and shown as its own code. `parts` lists the shadcn-named exports the page covers.
 */
export type CompatEntry = { file: string; note: string; parts: string[] };

export const compat: Record<string, CompatEntry> = {
  select: {
    file: "select",
    parts: ["Select", "SelectTrigger", "SelectValue", "SelectContent", "SelectItem", "SelectGroup", "SelectLabel", "SelectSeparator"],
    note: "Leave out `options` and Select becomes the composable root, with shadcn/ui's parts inside: code written for it moves over with an import change. Items take any children (avatars, colour dots, badges) and the trigger shows the selected one. SelectTrigger fits its content like shadcn's; give it a width class. size=\"sm\" is 32px and the default follows the density. With `options`, Select works exactly as before.",
  },
  input: {
    file: "input",
    parts: ["Field", "FieldLabel", "FieldDescription", "FieldError", "FieldGroup", "FieldSet", "FieldLegend", "FieldContent", "FieldTitle", "FieldSeparator"],
    note: "The Field parts work like shadcn/ui's and need no form library: plain state and server actions are fine. `data-invalid` on Field turns its label and description red, and a control with `aria-invalid` gets the red border. FieldError takes children or an `errors` array from a validator and renders nothing when there are none. A FieldLabel can wrap a whole choice card. None of the parts use hooks, so they render on the server. `Field label hint error` and `Fieldset` keep working.",
  },
  tooltip: {
    file: "tooltip",
    parts: ["TooltipProvider", "Tooltip", "TooltipTrigger", "TooltipContent"],
    note: "Leave out `content` and Tooltip becomes the composable root. Mount TooltipProvider once in your app shell to set the delay; without one, each tooltip still works on its own. A <Kbd> inside the content restyles for the dark surface. `<Tooltip content shortcut>` keeps working.",
  },
  sidebar: {
    file: "sidebar",
    parts: ["SidebarProvider", "Sidebar", "SidebarHeader", "SidebarContent", "SidebarFooter", "SidebarGroup", "SidebarGroupLabel", "SidebarGroupContent", "SidebarMenu", "SidebarMenuItem", "SidebarMenuButton", "SidebarMenuBadge", "SidebarMenuSkeleton", "SidebarTrigger", "SidebarRail", "SidebarInset", "useSidebar"],
    note: "Inside a SidebarProvider, <Sidebar> is the composable sidebar: collapsible=\"icon\" | \"offcanvas\" | \"none\", side and variant as in shadcn/ui. The provider remembers the state in the `sidebar_state` cookie, so read it on the server for `defaultOpen`, and Ctrl/⌘ + B toggles it. SidebarMenuButton's `tooltip` shows only when collapsed to icons. Below md the sidebar becomes a sheet that SidebarTrigger opens, with focus kept inside. useSidebar() returns state, open, setOpen, openMobile, setOpenMobile, isMobile and toggleSidebar. side=\"left\" means the start edge, so it moves to the right in right-to-left layouts. Outside a provider, Sidebar, SidebarSection and SidebarItem work as before.",
  },
  "alert-dialog": {
    file: "alert-dialog",
    parts: ["AlertDialog", "AlertDialogTrigger", "AlertDialogContent", "AlertDialogHeader", "AlertDialogTitle", "AlertDialogDescription", "AlertDialogFooter", "AlertDialogCancel", "AlertDialogAction"],
    note: "The composable alert dialog sits beside ConfirmDialog. AlertDialogAction and AlertDialogCancel look like Buttons, and with `asChild` they take your own Button, such as a destructive one.",
  },
  dialog: {
    file: "dialog",
    parts: ["Sheet", "SheetTrigger", "SheetContent", "SheetHeader", "SheetTitle", "SheetDescription", "SheetFooter", "SheetClose"],
    note: "Sheet now has shadcn/ui's header, title, description, footer and close parts. SheetContent takes side=\"top\" | \"right\" | \"bottom\" | \"left\" as in shadcn (plus start and end, which follow the reading direction) and `showCloseButton`.",
  },
  command: {
    file: "command",
    parts: ["Command", "CommandDialog", "CommandInput", "CommandList", "CommandEmpty", "CommandGroup", "CommandItem", "CommandSeparator", "CommandShortcut"],
    note: "cmdk wrappers with shadcn/ui's names, for searchable pickers in a popover or, with CommandDialog, a ⌘K menu. CommandEmpty and CommandInput default to the locale's text. CommandPalette stays the all-in-one version; its item type is now CommandPaletteItem (the old CommandItem type still compiles).",
  },
  "input-group": {
    file: "input-group",
    parts: ["InputGroup", "InputGroupAddon", "InputGroupInput", "InputGroupTextarea", "InputGroupButton", "InputGroupText"],
    note: "Icons, text and buttons inside one border, as in shadcn/ui. align=\"inline-start\" and \"inline-end\" follow the reading direction; \"block-start\" and \"block-end\" add a row above or below.",
  },
  button: {
    file: "button",
    parts: ["variant=\"default\"", "variant=\"neutral\"", "size=\"default\"", "size=\"icon-xs\""],
    note: "variant=\"default\" is primary, and the new neutral variant is what shadcn/ui calls secondary (a grey surface). Kinetic's own secondary is an inverted solid, so map shadcn's secondary to neutral. size=\"default\" follows the density, 44px or 36px when compact, and icon-xs is 24px. On Badge, default, secondary and destructive map to solid, neutral and danger.",
  },
  badge: {
    file: "button",
    parts: ["variant=\"default\"", "variant=\"secondary\"", "variant=\"destructive\""],
    note: "shadcn/ui's Badge variants work as aliases: default is solid, secondary is neutral, destructive is danger, and outline already matches.",
  },
};
