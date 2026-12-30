/** Migration guides: /docs/migrate/[from]. Each maps a library's components, props and theme to Kinetic UI. */

export type MapRow = { theirs: string; ours: string; slug: string; note: string };
export type Guide = {
  id: "shadcn" | "mui" | "mantine";
  name: string;
  intro: string;
  steps: string[];
  tokens: { title: string; rows: [string, string][]; note: string };
  rows: MapRow[];
  example: { title: string; before: string; after: string };
  tips: string[];
};

export const guides: Guide[] = [
  {
    id: "shadcn",
    name: "shadcn/ui",
    intro:
      "Kinetic UI is built the same way as shadcn/ui: Radix primitives, Tailwind, and source you own. Most components keep their names and props. Select, Tooltip, Field, Sidebar, AlertDialog, Sheet, Command and InputGroup also come in shadcn/ui's composable form, with the same part names, so most files move over with an import change. Motion is on by default, and the registry is shadcn-compatible, so you can move one component at a time.",
    steps: [
      "Add the Kinetic styles next to your own: `@import \"@kineticui/core/styles.css\";` in your global CSS, after `@import \"tailwindcss\";`.",
      "Wrap the app in `ThemeProvider` from `@kineticui/core/theme` (it also sets reduced motion).",
      "Move components one at a time: `npx @kineticui/cli add button` copies Kinetic's Button next to yours, or `npx shadcn@latest add https://kinetic-ui.chaitanya-nk.com/r/button.json`.",
      "Swap imports from `@/components/ui/*` to the Kinetic file (or `@kineticui/ui`) and apply the prop changes below.",
      "Optional: `@import \"@kineticui/core/shadcn-compat.css\";` maps shadcn/ui's colour names (`text-muted-foreground`, `bg-primary`, `bg-destructive`, `bg-popover`, `bg-sidebar`…) to Kinetic's tokens, so classes in your own code keep working during the move.",
      "When nothing imports the old file, delete it.",
    ],
    tokens: {
      title: "CSS variables",
      note: "Kinetic tokens live in `--kn-*` variables and Tailwind colours of the same names (`bg-surface`, `text-muted`, `border-border`). Set them with a preset (`data-theme`) or `createTheme`.",
      rows: [
        ["--background", "--kn-background"],
        ["--foreground", "--kn-foreground"],
        ["--card", "--kn-surface"],
        ["--popover", "--kn-surface-overlay"],
        ["--primary / --primary-foreground", "--kn-accent / --kn-accent-foreground"],
        ["--secondary, --muted", "--kn-surface-raised"],
        ["--muted-foreground", "--kn-muted"],
        ["--accent (hover background)", "--kn-surface-overlay"],
        ["--destructive", "--kn-danger"],
        ["--border, --input", "--kn-border"],
        ["--ring", "--kn-ring"],
      ],
    },
    rows: [
      { theirs: "Button", ours: "Button", slug: "button", note: "variant `default` works (an alias of `primary`); shadcn's `secondary` is `neutral` here. Sizes `default`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg` work. Adds `soft` and `loading`." },
      { theirs: "Badge", ours: "Badge", slug: "badge", note: "variants `default`, `secondary`, `destructive` and `outline` work as aliases; adds `success`, `warning`, `info`, `soft`, and `dot`." },
      { theirs: "Alert, AlertTitle, AlertDescription", ours: "Alert", slug: "alert", note: "One component: `<Alert tone=\"danger\" title=\"…\">description</Alert>`. variant `destructive` → `tone=\"danger\"`." },
      { theirs: "AlertDialog (+ parts)", ours: "AlertDialog (+ parts), ConfirmDialog", slug: "alert-dialog", note: "Same parts and names. `AlertDialogAction asChild` takes your own Button. `ConfirmDialog` is the one-line version with type-to-confirm." },
      { theirs: "Avatar, AvatarImage, AvatarFallback", ours: "Avatar", slug: "avatar", note: "One component: `<Avatar src alt fallback=\"MK\" />`; `AvatarStack` for groups." },
      { theirs: "Accordion", ours: "Accordion, AccordionItem", slug: "accordion", note: "`AccordionTrigger` + `AccordionContent` → `<AccordionItem value title>content</AccordionItem>`." },
      { theirs: "Breadcrumb (compound)", ours: "Breadcrumb", slug: "breadcrumb", note: "Data-driven: `items={[{ label, href }]}`, with collapsing via `maxItems`." },
      { theirs: "Calendar, Date Picker", ours: "Calendar, DatePicker, DateRangePicker", slug: "calendar", note: "`mode`, `selected`, `onSelect` keep their meaning; no react-day-picker dependency." },
      { theirs: "Card (+ parts)", ours: "Card (+ parts)", slug: "card", note: "Same parts: `CardHeader`, `CardTitle`, `CardDescription`, `CardFooter`." },
      { theirs: "Carousel (Embla)", ours: "Carousel", slug: "carousel", note: "Children are the slides; `perView`, `loop`, `autoplay`, `showArrows`, `showDots`. No Embla." },
      { theirs: "Checkbox, Switch", ours: "Checkbox, Switch", slug: "checkbox", note: "Same Radix props; optional `label` and `description` render the label for you." },
      { theirs: "Collapsible", ours: "Collapsible", slug: "collapsible", note: "Same parts; `CollapsibleTrigger chevron` adds an animated chevron." },
      { theirs: "Combobox (recipe)", ours: "Combobox", slug: "combobox", note: "Built in: `options`, `value`, `onValueChange`, and `multiple` for multi-select." },
      { theirs: "Command (cmdk)", ours: "Command (+ parts), CommandPalette", slug: "command", note: "Same parts: `CommandInput`, `CommandList`, `CommandItem`, `CommandDialog`… `CommandPalette` is the data-driven ⌘K version." },
      { theirs: "ContextMenu, DropdownMenu, Menubar", ours: "Same names", slug: "dropdown-menu", note: "Same Radix parts and props." },
      { theirs: "Dialog", ours: "Dialog", slug: "dialog", note: "Same parts; `DialogContent size=\"sm|md|lg|xl\"` and `hideClose`." },
      { theirs: "Drawer (Vaul)", ours: "Sheet, ActionSheet", slug: "action-sheet", note: "`SheetContent side=\"bottom\"` for a drawer; `ActionSheet` for an iOS-style list of actions." },
      { theirs: "Sheet", ours: "Sheet", slug: "dialog", note: "Same parts, including `SheetHeader`, `SheetTitle`, `SheetFooter`, `SheetClose` and `showCloseButton`; `side` adds `start` and `end`, which follow the reading direction." },
      { theirs: "Field (+ parts)", ours: "Field (+ parts)", slug: "input", note: "Same parts: `FieldLabel`, `FieldDescription`, `FieldError errors`, `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldSeparator`. No form library needed, and they render on the server." },
      { theirs: "Form (react-hook-form)", ours: "Form", slug: "form", note: "Same idea: `@kineticui/ui/form` wraps react-hook-form with `Field` labels and errors." },
      { theirs: "InputGroup (+ parts)", ours: "InputGroup (+ parts)", slug: "input-group", note: "Same parts: `InputGroupAddon align`, `InputGroupInput`, `InputGroupButton`, `InputGroupText`." },
      { theirs: "HoverCard, Popover", ours: "HoverCard, Popover", slug: "popover", note: "Popover has the same parts. HoverCard is one component: `<HoverCard content={…}>trigger</HoverCard>`." },
      { theirs: "Input, Textarea, Label", ours: "Input, Textarea, Label, Field", slug: "input", note: "Adds `leading`/`trailing` slots and `invalid`; `aria-invalid` gives the red border as in shadcn/ui." },
      { theirs: "Input OTP", ours: "OtpInput", slug: "otp-input", note: "`length`, `value`, `onChange`, `onComplete`; no extra dependency." },
      { theirs: "NavigationMenu", ours: "MegaMenu, Navbar", slug: "mega-menu", note: "Data-driven `items` with columns of links." },
      { theirs: "Pagination (compound)", ours: "Pagination", slug: "pagination", note: "`page`, `totalPages`, `onPageChange`." },
      { theirs: "Progress", ours: "Progress, ProgressRing", slug: "progress", note: "Same `value`; adds `label`, `showValue`, `striped`." },
      { theirs: "RadioGroup", ours: "RadioGroup, Radio, RadioCard", slug: "radio-group", note: "`RadioGroupItem` works; `Radio` adds `label` and `description`." },
      { theirs: "Resizable", ours: "Resizable", slug: "resizable", note: "Panels and handles with keyboard resizing and persistence." },
      { theirs: "ScrollArea", ours: "ScrollArea", slug: "scroll-area", note: "Same; `fade` adds edge fades." },
      { theirs: "Select (compound)", ours: "Select (+ parts)", slug: "select", note: "Same parts: `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`. Or pass `options` for the one-line version." },
      { theirs: "Separator", ours: "Separator", slug: "card", note: "Same; adds an optional `label`." },
      { theirs: "Sidebar (+ parts)", ours: "Sidebar (+ parts)", slug: "sidebar", note: "Same parts and `useSidebar()`: `SidebarProvider`, `SidebarMenuButton tooltip`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, the `sidebar_state` cookie and Ctrl/⌘ + B." },
      { theirs: "Skeleton", ours: "Skeleton, SkeletonText, SkeletonCard…", slug: "skeletons", note: "`Skeleton` takes a className as before; ready-made shapes for text, cards, lists and tables." },
      { theirs: "Slider", ours: "Slider", slug: "slider", note: "Same Radix props (`value` is an array); `showValue` adds a tooltip." },
      { theirs: "Sonner (toast)", ours: "toast, Toaster", slug: "toast", note: "`toast()`, `toast.success()`, `toast.promise()` work the same; render `<Toaster />` once." },
      { theirs: "Table, Data Table (TanStack)", ours: "Table, DataTable", slug: "data-table", note: "`DataTable` has sorting, search, selection, pinning, resizing and a column chooser without TanStack: `columns={[{ key, header, accessor }]}`." },
      { theirs: "Tabs", ours: "Tabs", slug: "tabs", note: "Same parts; `defaultValue` is required; `variant=\"underline|pill\"`." },
      { theirs: "Toggle, ToggleGroup", ours: "Toggle, ToggleGroup", slug: "toggle-group", note: "Same Radix props." },
      { theirs: "Tooltip (Provider, Trigger, Content)", ours: "Tooltip (+ parts)", slug: "tooltip", note: "Same parts; the provider is optional. Or `<Tooltip content=\"Copy\"><Button>…</Button></Tooltip>`." },
    ],
    example: {
      title: "A settings form, using the shorter forms (the parts also work)",
      before: `import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

<TooltipProvider>
  <Label htmlFor="plan">Plan</Label>
  <Select value={plan} onValueChange={setPlan}>
    <SelectTrigger id="plan"><SelectValue placeholder="Choose a plan" /></SelectTrigger>
    <SelectContent>
      <SelectItem value="pro">Pro</SelectItem>
      <SelectItem value="team">Team</SelectItem>
    </SelectContent>
  </Select>
  <Tooltip>
    <TooltipTrigger asChild><Button>Save</Button></TooltipTrigger>
    <TooltipContent>Saves your plan</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
      after: `import { Button, Field, Select, Tooltip } from "@kineticui/ui";

<Field label="Plan" htmlFor="plan">
  <Select
    id="plan"
    value={plan}
    onValueChange={setPlan}
    placeholder="Choose a plan"
    options={[{ value: "pro", label: "Pro" }, { value: "team", label: "Team" }]}
  />
</Field>
<Tooltip content="Saves your plan">
  <Button variant="primary">Save</Button>
</Tooltip>`,
    },
    tips: [
      "`cn()` comes from `@kineticui/core`; your own `cn` from `@/lib/utils` keeps working next to it.",
      "Motion is on by default and honours the OS reduce-motion setting through `ThemeProvider`.",
      "Run both libraries side by side while you migrate; Kinetic's styles only touch its own `--kn-*` variables.",
      "Dense screens: `<ThemeProvider density=\"compact\">` makes controls 36px instead of 44px and tightens menus, tabs and table cells.",
      "Kinetic's Table foot part is `TableFoot` (shadcn/ui: `TableFooter`).",
    ],
  },
  {
    id: "mui",
    name: "MUI (Material UI)",
    intro:
      "Moving from MUI swaps runtime styling (Emotion, `sx`) for Tailwind classes and design tokens, and theme objects for CSS variables. Component names are close; event handlers get simpler (`onValueChange(value)` instead of `onChange(event, value)`), and `open`/`onClose` becomes `open`/`onOpenChange`. Kinetic can also read an Emotion theme if you use `@kineticui/core/emotion`.",
    steps: [
      "Install Tailwind CSS v4 if the app doesn't use it yet, and add `@import \"@kineticui/core/styles.css\";` after `@import \"tailwindcss\";`.",
      "Wrap the app in Kinetic's `ThemeProvider`. Keep MUI's `ThemeProvider` while both are in use.",
      "Recreate your palette with `createTheme({ mode, background, foreground, accent })` from `@kineticui/core`, or pick a preset.",
      "Move screens one at a time; replace `sx` and `styled()` with Tailwind classes using Kinetic's colours (`bg-surface`, `text-muted`).",
      "When nothing imports `@mui/material`, remove it and Emotion (unless you keep `@kineticui/core/emotion`).",
    ],
    tokens: {
      title: "Theme palette",
      note: "`createTheme({ mode: \"dark\", background, foreground, accent })` derives the rest, including soft and status colours.",
      rows: [
        ["palette.background.default", "--kn-background"],
        ["palette.background.paper", "--kn-surface"],
        ["palette.text.primary", "--kn-foreground"],
        ["palette.text.secondary", "--kn-muted"],
        ["palette.text.disabled", "--kn-subtle"],
        ["palette.primary.main / contrastText", "--kn-accent / --kn-accent-foreground"],
        ["palette.error.main", "--kn-danger"],
        ["palette.warning.main", "--kn-warning"],
        ["palette.success.main", "--kn-success"],
        ["palette.info.main", "--kn-info"],
        ["palette.divider", "--kn-border"],
      ],
    },
    rows: [
      { theirs: "Button", ours: "Button", slug: "button", note: "variant `contained` → `primary`, `outlined` → `outline`, `text` → `ghost`; `color=\"error\"` → `variant=\"destructive\"`; size `small/medium/large` → `sm/md/lg`; put `startIcon`/`endIcon` inside the children." },
      { theirs: "IconButton", ours: "Button size=\"icon\"", slug: "button", note: "Give it an `aria-label`." },
      { theirs: "TextField", ours: "Field + Input", slug: "input", note: "`label` → `Field label`, `helperText` → `hint`, `error` + text → `Field error` and `Input invalid`; `InputAdornment` → `leading`/`trailing`." },
      { theirs: "TextField multiline", ours: "Textarea", slug: "input", note: "`showCount` adds a character counter." },
      { theirs: "Select + MenuItem", ours: "Select", slug: "select", note: "`options={[{ value, label }]}`; `onChange(e)` → `onValueChange(value)`." },
      { theirs: "Autocomplete", ours: "Combobox, Autocomplete", slug: "combobox", note: "Combobox picks from options (`multiple` too); Autocomplete suggests while typing, with async `onSearch`." },
      { theirs: "Checkbox + FormControlLabel", ours: "Checkbox", slug: "checkbox", note: "`label` and `description` props; `onChange(e)` → `onCheckedChange(checked)`." },
      { theirs: "RadioGroup + Radio", ours: "RadioGroup, Radio", slug: "radio-group", note: "`onChange(e, value)` → `onValueChange(value)`." },
      { theirs: "Switch", ours: "Switch", slug: "switch", note: "`onChange(e)` → `onCheckedChange(checked)`." },
      { theirs: "Slider", ours: "Slider", slug: "slider", note: "`value` is an array (`[40]`); `onChange(e, v)` → `onValueChange(v)`." },
      { theirs: "Rating", ours: "Rating", slug: "rating", note: "`value`, `onValueChange`, `max`, `readOnly`." },
      { theirs: "ToggleButtonGroup", ours: "ToggleGroup, SegmentedControl", slug: "toggle-group", note: "`exclusive` → `type=\"single\"`." },
      { theirs: "Dialog", ours: "Dialog", slug: "dialog", note: "`open` + `onClose` → `open` + `onOpenChange`; `DialogTitle`/`DialogContent`/`DialogActions` → `DialogHeader`/`DialogTitle`, body, `DialogFooter`." },
      { theirs: "Drawer", ours: "Sheet", slug: "dialog", note: "`anchor=\"right\"` → `SheetContent side=\"end\"` (or `\"right\"`)." },
      { theirs: "Menu + MenuItem", ours: "DropdownMenu", slug: "dropdown-menu", note: "No `anchorEl` state: `DropdownMenuTrigger` opens it." },
      { theirs: "Popover", ours: "Popover", slug: "popover", note: "Trigger-based instead of `anchorEl`." },
      { theirs: "Tooltip", ours: "Tooltip", slug: "tooltip", note: "`title` → `content`; `placement` → `side`." },
      { theirs: "Snackbar", ours: "toast, Toaster", slug: "toast", note: "Call `toast.success(\"Saved\")`; no open state to manage." },
      { theirs: "Alert", ours: "Alert", slug: "alert", note: "`severity` → `tone` (`error` → `danger`); `AlertTitle` → `title` prop; `action` stays." },
      { theirs: "Chip", ours: "Chip, Badge", slug: "chip", note: "Selectable chips → `Chip`/`ChipGroup`; static labels → `Badge`." },
      { theirs: "Avatar, AvatarGroup", ours: "Avatar, AvatarStack", slug: "avatar", note: "`children` initials → `fallback`; `max` stays." },
      { theirs: "Badge", ours: "Indicator", slug: "indicator", note: "`badgeContent` → `label`; `anchorOrigin` → `position`." },
      { theirs: "Tabs + Tab + TabPanel", ours: "Tabs", slug: "tabs", note: "`value` + `onChange(e, v)` → `value` + `onValueChange(v)`; `Tab label` → `TabsTrigger`; panels → `TabsContent`." },
      { theirs: "Accordion", ours: "Accordion, AccordionItem", slug: "accordion", note: "`AccordionSummary` → `title`; `AccordionDetails` → children." },
      { theirs: "Card, CardContent, CardActions", ours: "Card, CardHeader, CardFooter", slug: "card", note: "Content goes straight in the card." },
      { theirs: "Table", ours: "Table", slug: "table", note: "Same parts; `striped`, `density`, `stickyHeader` props." },
      { theirs: "DataGrid (MUI X)", ours: "DataTable", slug: "data-table", note: "`rows` → `data`, `columns[].field` → `key`, `headerName` → `header`, `valueGetter` → `accessor`, `renderCell` → `cell`." },
      { theirs: "DatePicker (MUI X)", ours: "DatePicker, DateTimePicker", slug: "date-time-picker", note: "Works with plain `Date` values; no adapter needed." },
      { theirs: "TreeView (MUI X)", ours: "TreeView, TreeSelect", slug: "tree-view", note: "Data-driven `data={[{ id, label, children }]}`." },
      { theirs: "CircularProgress, LinearProgress", ours: "Spinner, ProgressRing, Progress", slug: "progress", note: "Indeterminate → `Spinner`; determinate → `ProgressRing` / `Progress` with `value`." },
      { theirs: "Skeleton", ours: "Skeleton, SkeletonText…", slug: "skeletons", note: "Ready-made shapes for text, cards, lists and tables." },
      { theirs: "Pagination", ours: "Pagination", slug: "pagination", note: "`count` → `totalPages`; `onChange(e, page)` → `onPageChange(page)`." },
      { theirs: "Stepper + Step", ours: "Stepper, ProgressSteps", slug: "stepper", note: "`activeStep` → `current`; step labels → `steps` array." },
      { theirs: "Breadcrumbs", ours: "Breadcrumb", slug: "breadcrumb", note: "`items={[{ label, href }]}`." },
      { theirs: "SpeedDial", ours: "SpeedDial", slug: "speed-dial", note: "`actions={[{ label, icon, onClick }]}`." },
      { theirs: "Backdrop", ours: "LoadingOverlay", slug: "loading-overlay", note: "`open` → `visible`; wraps the content it covers." },
      { theirs: "Typography", ours: "Title, Text", slug: "typography", note: "`variant=\"h2\"` → `<Title order={2}>`; body variants → `<Text size>`; `color=\"text.secondary\"` → `tone`." },
      { theirs: "Stack, Box, Grid, Container", ours: "Stack, Group, SimpleGrid, Container", slug: "layout", note: "`direction=\"row\"` → `Group`; `spacing` → `gap`; `Grid` → `SimpleGrid cols`; `Box` → a `div` with classes." },
      { theirs: "Divider", ours: "Separator", slug: "card", note: "Optional `label`." },
      { theirs: "Link", ours: "Anchor", slug: "typography", note: "`underline=\"hover\"` keeps its meaning." },
    ],
    example: {
      title: "A sign-up dialog",
      before: `import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

<Dialog open={open} onClose={() => setOpen(false)}>
  <DialogTitle>Create account</DialogTitle>
  <DialogContent>
    <TextField label="Email" helperText="We'll never share it" fullWidth />
  </DialogContent>
  <DialogActions>
    <Button variant="text" onClick={() => setOpen(false)}>Cancel</Button>
    <Button variant="contained">Sign up</Button>
  </DialogActions>
</Dialog>`,
      after: `import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Field, Input } from "@kineticui/ui";

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create account</DialogTitle>
    </DialogHeader>
    <Field label="Email" hint="We'll never share it" htmlFor="email">
      <Input id="email" type="email" />
    </Field>
    <DialogFooter>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary">Sign up</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    },
    tips: [
      "Replace `sx={{ mt: 2, color: \"text.secondary\" }}` with `className=\"mt-4 text-muted\"`; MUI's spacing unit is 8px, Tailwind's is 4px.",
      "Handlers get the value, not an event: `onValueChange`, `onCheckedChange`, `onOpenChange`, `onPageChange`.",
      "If your components read an Emotion theme, `@kineticui/core/emotion` provides one built from Kinetic's tokens, so the two can run together.",
    ],
  },
  {
    id: "mantine",
    name: "Mantine",
    intro:
      "Mantine is the closest match: many Kinetic components share Mantine's names and props (Stack, Group, SimpleGrid, Title, Text, Highlight, Spoiler, Indicator, Chip, NumberInput, JsonInput, LoadingOverlay, Affix). The main changes are Tailwind classes instead of style props, `options` instead of `data` in selects, and `open`/`onOpenChange` instead of `opened`/`onClose`.",
    steps: [
      "Install Tailwind CSS v4 if needed, and add `@import \"@kineticui/core/styles.css\";` after `@import \"tailwindcss\";`.",
      "Wrap the app in Kinetic's `ThemeProvider` (keep `MantineProvider` while both are in use).",
      "Map your theme: `primaryColor` becomes `accent` in `createTheme`, or pick a preset.",
      "Move components one at a time; replace style props (`mt`, `c`, `fw`) and `styles` with Tailwind classes.",
      "When nothing imports `@mantine/*`, remove it and its PostCSS preset.",
    ],
    tokens: {
      title: "CSS variables",
      note: "Mantine's scales (`--mantine-color-blue-6`) don't carry over one to one; Kinetic derives soft and status colours from three seeds.",
      rows: [
        ["--mantine-color-body", "--kn-background"],
        ["--mantine-color-text", "--kn-foreground"],
        ["--mantine-color-dimmed", "--kn-muted"],
        ["--mantine-primary-color-filled", "--kn-accent"],
        ["--mantine-primary-color-light", "--kn-accent-soft"],
        ["--mantine-color-default", "--kn-surface"],
        ["--mantine-color-default-hover", "--kn-surface-raised"],
        ["--mantine-color-default-border", "--kn-border"],
        ["--mantine-color-error", "--kn-danger"],
        ["--mantine-color-placeholder", "--kn-subtle"],
      ],
    },
    rows: [
      { theirs: "Button", ours: "Button", slug: "button", note: "variant `filled` → `primary`, `light` → `soft`, `outline` stays, `subtle` → `ghost`, `default` → `secondary`; `color=\"red\"` → `destructive`; put `leftSection`/`rightSection` in the children; `loading` stays." },
      { theirs: "ActionIcon", ours: "Button size=\"icon\"", slug: "button", note: "Give it an `aria-label`." },
      { theirs: "TextInput", ours: "Field + Input", slug: "input", note: "`label`, `description` → `hint`, `error` → `Field error` + `Input invalid`; `leftSection` → `leading`." },
      { theirs: "Textarea, PasswordInput", ours: "Textarea, PasswordInput", slug: "password-input", note: "Same idea; PasswordInput adds a strength meter." },
      { theirs: "NumberInput", ours: "NumberInput", slug: "number-input", note: "`onChange` → `onValueChange`; `min`, `max`, `step` stay." },
      { theirs: "PinInput", ours: "OtpInput", slug: "otp-input", note: "`length` stays; `onComplete` stays." },
      { theirs: "Select", ours: "Select", slug: "select", note: "`data` → `options` (`{ value, label }` objects; plain strings need mapping); `onChange` → `onValueChange`." },
      { theirs: "MultiSelect", ours: "Combobox multiple", slug: "combobox", note: "`data` → `options`; value is a string array." },
      { theirs: "Autocomplete", ours: "Autocomplete", slug: "autocomplete", note: "`data` → `items`; async with `onSearch`." },
      { theirs: "TagsInput", ours: "TagInput", slug: "tag-input", note: "`onChange` → `onValueChange`; `maxTags` → `max`." },
      { theirs: "Checkbox, Switch", ours: "Checkbox, Switch", slug: "checkbox", note: "`label`, `description` stay; `onChange(e)` → `onCheckedChange(checked)`." },
      { theirs: "Radio.Group + Radio", ours: "RadioGroup + Radio", slug: "radio-group", note: "`onChange` → `onValueChange`." },
      { theirs: "Slider, RangeSlider", ours: "Slider", slug: "slider", note: "`value` is an array: `[40]`, or `[20, 80]` for a range." },
      { theirs: "SegmentedControl", ours: "SegmentedControl", slug: "tabs", note: "`data` → `options`; `onChange` → `onValueChange`." },
      { theirs: "Chip, Chip.Group", ours: "Chip, ChipGroup", slug: "chip", note: "Same idea; `multiple` on the group." },
      { theirs: "ColorInput, ColorPicker", ours: "ColorInput, ColorPicker", slug: "color-picker", note: "Hex values; `swatches` stay." },
      { theirs: "FileInput, Dropzone", ours: "FileInput, FileDropzone", slug: "file-dropzone", note: "`onDrop` → `onFiles`." },
      { theirs: "JsonInput", ours: "JsonInput", slug: "json-input", note: "Same idea, with formatting and validation." },
      { theirs: "Modal", ours: "Dialog", slug: "dialog", note: "`opened` + `onClose` → `open` + `onOpenChange`; `title` → `DialogTitle`; `size` → `DialogContent size`." },
      { theirs: "Drawer", ours: "Sheet", slug: "dialog", note: "`position=\"right\"` → `SheetContent side=\"end\"`." },
      { theirs: "Menu", ours: "DropdownMenu", slug: "dropdown-menu", note: "`Menu.Target` → `DropdownMenuTrigger asChild`; `Menu.Item` → `DropdownMenuItem`." },
      { theirs: "Popover, HoverCard", ours: "Popover, HoverCard", slug: "popover", note: "`Popover.Target` → `PopoverTrigger asChild`; `Popover.Dropdown` → `PopoverContent`." },
      { theirs: "Tooltip", ours: "Tooltip", slug: "tooltip", note: "`label` → `content`; `position` → `side`." },
      { theirs: "notifications.show", ours: "toast", slug: "toast", note: "`notifications.show({ title, message, color: \"green\" })` → `toast.success(title, { description })`." },
      { theirs: "Alert", ours: "Alert", slug: "alert", note: "`color` → `tone`; `title` stays." },
      { theirs: "Badge", ours: "Badge", slug: "badge", note: "`variant`/`color` → `variant` (`success`, `warning`, `danger`, `info`, `soft`, `outline`)." },
      { theirs: "Avatar, Avatar.Group", ours: "Avatar, AvatarStack", slug: "avatar", note: "Initials → `fallback`." },
      { theirs: "Indicator", ours: "Indicator", slug: "indicator", note: "Same props: `label`, `position`, `processing`, `disabled`." },
      { theirs: "Tabs", ours: "Tabs", slug: "tabs", note: "`Tabs.List`/`Tabs.Tab`/`Tabs.Panel` → `TabsList`/`TabsTrigger`/`TabsContent`." },
      { theirs: "Accordion", ours: "Accordion, AccordionItem", slug: "accordion", note: "`Accordion.Control` → `title`; `Accordion.Panel` → children." },
      { theirs: "Stepper", ours: "Stepper, ProgressSteps", slug: "stepper", note: "`active` → `current`; steps → `steps` array." },
      { theirs: "Pagination", ours: "Pagination", slug: "pagination", note: "`total` → `totalPages`; `value` → `page`; `onChange` → `onPageChange`." },
      { theirs: "Table", ours: "Table", slug: "table", note: "Same props: `striped`, `highlightOnHover`, `withTableBorder` → `withBorder`, `data`." },
      { theirs: "Stack, Group, SimpleGrid, Center, Container, AspectRatio", ours: "Same names", slug: "layout", note: "Same props; `gap` and `spacing` take Tailwind spacing steps." },
      { theirs: "Title, Text, Anchor, Code, Mark, Highlight, Blockquote", ours: "Same names", slug: "typography", note: "`order` and `lineClamp` stay; `c=\"dimmed\"` → `tone`." },
      { theirs: "Loader, LoadingOverlay", ours: "Spinner, LoadingOverlay", slug: "loading-overlay", note: "`visible` stays." },
      { theirs: "RingProgress, Progress", ours: "ProgressRing, Progress", slug: "progress", note: "`sections` → one `value` (use `UsageMeter` for several)." },
      { theirs: "Spotlight", ours: "CommandPalette", slug: "command-palette", note: "`actions` → `items`; ⌘K built in." },
      { theirs: "Tree", ours: "TreeView", slug: "tree-view", note: "Data-driven `data={[{ id, label, children }]}`." },
      { theirs: "DatePickerInput, TimeInput", ours: "DatePicker, TimePicker", slug: "calendar", note: "Plain `Date` values; no dayjs." },
    ],
    example: {
      title: "A filter bar",
      before: `import { Button, Group, MultiSelect, SegmentedControl, TextInput } from "@mantine/core";

<Group gap="sm">
  <TextInput placeholder="Search" leftSection={<IconSearch size={16} />} />
  <SegmentedControl data={["Day", "Week", "Month"]} value={range} onChange={setRange} />
  <MultiSelect data={["Design", "Engineering"]} value={teams} onChange={setTeams} />
  <Button variant="light" color="red" onClick={reset}>Reset</Button>
</Group>`,
      after: `import { Button, Combobox, Group, Input, SegmentedControl } from "@kineticui/ui";
import { SearchIcon } from "@kineticui/icons";

<Group gap={3}>
  <Input aria-label="Search" placeholder="Search" leading={<SearchIcon size={16} />} />
  <SegmentedControl
    defaultValue="week"
    value={range}
    onValueChange={setRange}
    options={["Day", "Week", "Month"].map((l) => ({ value: l.toLowerCase(), label: l }))}
  />
  <Combobox multiple aria-label="Teams" value={teams} onValueChange={setTeams} options={[{ value: "design", label: "Design" }, { value: "eng", label: "Engineering" }]} />
  <Button variant="destructive" onClick={reset}>Reset</Button>
</Group>`,
    },
    tips: [
      "Style props (`mt=\"md\"`, `c=\"dimmed\"`, `fw={600}`) become classes (`mt-4 text-muted font-semibold`).",
      "Hooks such as `useDisclosure` are easy to replace with `useState`; `useMediaQuery` and `useReducedMotion` come from `@kineticui/core`.",
      "Both libraries can run side by side; Kinetic's styles only touch its own `--kn-*` variables.",
    ],
  },
];

export const guideById = (id: string) => guides.find((g) => g.id === id);
