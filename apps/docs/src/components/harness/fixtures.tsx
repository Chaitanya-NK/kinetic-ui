"use client";

/**
 * Minimal fixtures for the behaviour tests in tests/behaviour. Each one renders a component with
 * fictional data and prints its state in <output data-testid="out">, so tests can drive the
 * component by keyboard and check the result.
 */
import * as React from "react";
import {
  Accordion,
  AccordionItem,
  Autocomplete,
  Button,
  Calendar,
  Carousel,
  Checkbox,
  Combobox,
  CommandPalette,
  ConfirmDialog,
  DataTable,
  DirectionProvider,
  LocaleProvider,
  localeDirection,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  InlineEdit,
  Input,
  NumberInput,
  OtpInput,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Radio,
  RadioGroup,
  Rating,
  SegmentedControl,
  Select,
  Slider,
  SortableHandle,
  SortableList,
  Switch,
  TagInput,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TimePicker,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TransferList,
  TreeView,
  toast,
} from "@kineticui/ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useSidebar,
} from "@kineticui/ui";
import { ar, de, en, hi, ja, type KineticMessages } from "@kineticui/ui/locales";
import type { HarnessName } from "./names";

function Out({ v }: { v: unknown }) {
  return (
    <output data-testid="out" className="mt-6 block font-mono text-xs text-muted-foreground">
      {typeof v === "string" ? v : JSON.stringify(v)}
    </output>
  );
}

const people = [
  { id: "1", name: "Maya Kapoor", role: "Design", score: 92 },
  { id: "2", name: "Rohan Joshi", role: "Engineering", score: 78 },
  { id: "3", name: "Kemi Okafor", role: "Product", score: 85 },
  { id: "4", name: "Lena Fischer", role: "Engineering", score: 64 },
  { id: "5", name: "Arjun Rao", role: "Sales", score: 71 },
];
const fruit = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
];

function useLog<T>(initial: T) {
  return React.useState<T>(initial);
}

const fixtures: Record<HarnessName, () => React.ReactNode> = {
  select() {
    const [v, set] = useLog("");
    return (
      <>
        <Select aria-label="Fruit" options={fruit} value={v} onValueChange={set} />
        <Out v={v} />
      </>
    );
  },
  combobox() {
    const [v, set] = useLog("");
    return (
      <>
        <Combobox aria-label="Fruit" options={fruit} value={v} onValueChange={set} />
        <Out v={v} />
      </>
    );
  },
  "combobox-multi"() {
    const [v, set] = useLog<string[]>([]);
    return (
      <>
        <Combobox aria-label="Fruit" multiple options={fruit} value={v} onValueChange={set} />
        <Out v={v} />
      </>
    );
  },
  "dropdown-menu"() {
    const [v, set] = useLog("");
    const [pinned, setPinned] = useLog(false);
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Actions</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => set("edit")}>Edit</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => set("duplicate")}>Duplicate</DropdownMenuItem>
            <DropdownMenuItem disabled onSelect={() => set("archive")}>Archive</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => set("delete")}>Delete</DropdownMenuItem>
            <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>Pinned</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Out v={{ v, pinned }} />
      </>
    );
  },
  dialog() {
    const [open, setOpen] = useLog(false);
    return (
      <>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Edit profile</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Change how others see you.</DialogDescription>
            <Input aria-label="Name" defaultValue="Maya Kapoor" className="mt-4" />
            <Button className="mt-4" onClick={() => setOpen(false)}>Save</Button>
          </DialogContent>
        </Dialog>
        <Button variant="secondary" className="ml-3">After</Button>
        <Out v={{ open }} />
      </>
    );
  },
  "confirm-dialog"() {
    const [n, set] = useLog(0);
    return (
      <>
        <ConfirmDialog
          trigger={<Button>Delete project</Button>}
          title="Delete project?"
          description="This can't be undone."
          tone="destructive"
          confirmLabel="Delete"
          confirmText="kinetic"
          onConfirm={() => set((x) => x + 1)}
        />
        <Out v={{ confirmed: n }} />
      </>
    );
  },
  popover() {
    const [open, setOpen] = useLog(false);
    return (
      <>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button>Filters</Button>
          </PopoverTrigger>
          <PopoverContent>
            <Input aria-label="Search filters" placeholder="Search" />
            <Button className="mt-3">Apply</Button>
          </PopoverContent>
        </Popover>
        <Out v={{ open }} />
      </>
    );
  },
  tabs() {
    const [v, set] = useLog("overview");
    return (
      <>
        <Tabs defaultValue="overview" value={v} onValueChange={set}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview panel</TabsContent>
          <TabsContent value="activity">Activity panel</TabsContent>
          <TabsContent value="settings">Settings panel</TabsContent>
        </Tabs>
        <Out v={v} />
      </>
    );
  },
  segmented() {
    const [v, set] = useLog("week");
    return (
      <>
        <SegmentedControl
          aria-label="Range"
          defaultValue="week"
          value={v}
          onValueChange={set}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
        <Out v={v} />
      </>
    );
  },
  slider() {
    const [v, set] = useLog([40]);
    return (
      <>
        <Slider aria-label="Volume" value={v} onValueChange={set} min={0} max={100} step={5} />
        <Out v={v} />
      </>
    );
  },
  checkbox() {
    const [v, set] = useLog<boolean | "indeterminate">(false);
    return (
      <>
        <label className="flex items-center gap-2">
          <Checkbox checked={v} onCheckedChange={set} /> Email me updates
        </label>
        <Out v={v} />
      </>
    );
  },
  switch() {
    const [v, set] = useLog(false);
    return (
      <>
        <Switch aria-label="Dark mode" checked={v} onCheckedChange={set} />
        <Out v={v} />
      </>
    );
  },
  "radio-group"() {
    const [v, set] = useLog("monthly");
    return (
      <>
        <RadioGroup aria-label="Billing" value={v} onValueChange={set}>
          <Radio value="monthly" label="Monthly" />
          <Radio value="yearly" label="Yearly" />
          <Radio value="lifetime" label="Lifetime" />
        </RadioGroup>
        <Out v={v} />
      </>
    );
  },
  accordion() {
    const [v, set] = useLog<string[]>([]);
    return (
      <>
        <Accordion type="multiple" value={v} onValueChange={set}>
          <AccordionItem value="a" title="What is Kinetic UI?">A motion-first React library.</AccordionItem>
          <AccordionItem value="b" title="Is it free?">Yes, MIT.</AccordionItem>
          <AccordionItem value="c" title="Does it work with Vite?">Yes.</AccordionItem>
        </Accordion>
        <Out v={v} />
      </>
    );
  },
  "toggle-group"() {
    const [v, set] = useLog<string[]>([]);
    return (
      <>
        <ToggleGroup type="multiple" aria-label="Text style" value={v} onValueChange={set}>
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
          <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
        </ToggleGroup>
        <Out v={v} />
      </>
    );
  },
  "command-palette"() {
    const [open, setOpen] = useLog(false);
    const [v, set] = useLog("");
    const items = ["New file", "Open settings", "Invite teammate", "Toggle theme"].map((label, i) => ({
      id: String(i),
      label,
      group: i < 2 ? "General" : "Team",
      keywords: label === "Toggle theme" ? ["dark", "light"] : undefined,
      onSelect: () => set(label),
    }));
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open commands</Button>
        <CommandPalette items={items} open={open} onOpenChange={setOpen} hotkey />
        <Out v={{ open, v }} />
      </>
    );
  },
  otp() {
    const [v, set] = useLog("");
    const [done, setDone] = useLog("");
    return (
      <>
        <OtpInput aria-label="Code" length={6} value={v} onChange={set} onComplete={setDone} />
        <Out v={{ v, done }} />
      </>
    );
  },
  "number-input"() {
    const [v, set] = useLog(5);
    return (
      <>
        <NumberInput aria-label="Seats" value={v} onValueChange={set} min={1} max={10} />
        <Out v={v} />
      </>
    );
  },
  "tag-input"() {
    const [v, set] = useLog<string[]>(["design"]);
    return (
      <>
        <TagInput aria-label="Tags" value={v} onValueChange={set} max={4} />
        <Out v={v} />
      </>
    );
  },
  rating() {
    const [v, set] = useLog(2);
    return (
      <>
        <Rating aria-label="Rating" value={v} onValueChange={set} />
        <Out v={v} />
      </>
    );
  },
  calendar() {
    const [v, set] = useLog<Date | undefined>(new Date(2026, 5, 15));
    return (
      <>
        <Calendar selected={v} onSelect={set} defaultMonth={new Date(2026, 5, 1)} />
        <Out v={v ? `${v.getFullYear()}-${v.getMonth() + 1}-${v.getDate()}` : ""} />
      </>
    );
  },
  "tree-view"() {
    const [v, set] = useLog("");
    return (
      <>
        <TreeView
          selected={v}
          onSelect={(n) => set(n.id)}
          data={[
            { id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }, { id: "main", label: "main.tsx" }] },
            { id: "public", label: "public", children: [{ id: "logo", label: "logo.svg" }] },
            { id: "readme", label: "README.md" },
          ]}
        />
        <Out v={v} />
      </>
    );
  },
  pagination() {
    const [p, set] = useLog(1);
    return (
      <>
        <Pagination page={p} totalPages={12} onPageChange={set} />
        <Out v={p} />
      </>
    );
  },
  "transfer-list"() {
    const [v, set] = useLog<string[]>(["2"]);
    return (
      <>
        <TransferList items={people.map((p) => ({ value: p.id, label: p.name, text: p.name }))} value={v} onValueChange={set} />
        <Out v={v} />
      </>
    );
  },
  "inline-edit"() {
    const [v, set] = useLog("Q3 roadmap");
    return (
      <>
        <InlineEdit value={v} onSave={set} />
        <Out v={v} />
      </>
    );
  },
  autocomplete() {
    const [v, set] = useLog("");
    return (
      <>
        <Autocomplete aria-label="City" items={["Mumbai", "Lagos", "Berlin", "Bengaluru"].map((c) => ({ value: c.toLowerCase(), label: c }))} onSelect={(i) => set(i.value)} />
        <Out v={v} />
      </>
    );
  },
  "data-table"() {
    const [clicked, set] = useLog("");
    return (
      <>
        <DataTable
          data={people}
          getRowId={(r) => r.id}
          searchable
          selectable
          pageSize={10}
          onRowClick={(r) => set(r.name)}
          columns={[
            { key: "name", header: "Name", accessor: (r) => r.name, sortable: true },
            { key: "role", header: "Role", accessor: (r) => r.role, sortable: true },
            { key: "score", header: "Score", accessor: (r) => r.score, sortable: true, align: "right" },
          ]}
        />
        <Out v={clicked} />
      </>
    );
  },
  tooltip() {
    return (
      <>
        <Tooltip content="Copy link" delay={0}>
          <Button>Share</Button>
        </Tooltip>
        <Out v="" />
      </>
    );
  },
  toast() {
    return (
      <>
        <Button onClick={() => toast.success("Saved", { description: "Your changes are live." } as never)}>Save</Button>
        <Out v="" />
      </>
    );
  },
  "time-picker"() {
    const [v, set] = useLog({ hours: 9, minutes: 30 });
    return (
      <>
        <TimePicker value={v} onValueChange={set} hour12={false} />
        <Out v={v} />
      </>
    );
  },
  "sortable-list"() {
    const [items, set] = useLog(["Research", "Design", "Build", "Ship"]);
    return (
      <>
        <SortableList items={items} onReorder={set} getKey={(x) => x} getLabel={(x) => x}
          renderItem={(x, st) => (
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <SortableHandle {...st.handleProps} />
              {x}
            </div>
          )} />
        <Out v={items} />
      </>
    );
  },
  carousel() {
    return (
      <>
        <Carousel label="Featured" loop={false}>
          {["One", "Two", "Three"].map((s) => (
            <div key={s} className="grid h-40 place-items-center rounded-xl bg-muted">{s}</div>
          ))}
        </Carousel>
        <Out v="" />
      </>
    );
  },
  "select-parts"() {
    const [v, set] = useLog("");
    return (
      <>
        <Select value={v} onValueChange={set}>
          <SelectTrigger aria-label="Fruit" className="w-48">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            {fruit.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Out v={v} />
      </>
    );
  },
  "tooltip-parts"() {
    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Save</Button>
          </TooltipTrigger>
          <TooltipContent>Save changes</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
  "sidebar-parts"() {
    function State() {
      const { state, openMobile } = useSidebar();
      return <Out v={`${state}${openMobile ? " mobile-open" : ""}`} />;
    }
    return (
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <span aria-hidden>I</span>
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Reports">
                  <span aria-hidden>R</span>
                  <span>Reports</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger />
          <State />
        </SidebarInset>
      </SidebarProvider>
    );
  },
  "field-parts"() {
    const [email, setEmail] = useLog("maya@");
    const invalid = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    return (
      <Field data-invalid={invalid || undefined} className="max-w-sm">
        <FieldLabel htmlFor="f-email">Email</FieldLabel>
        <Input id="f-email" value={email} aria-invalid={invalid} onChange={(e) => setEmail(e.target.value)} />
        <FieldDescription>We only use it for receipts.</FieldDescription>
        <FieldError errors={invalid ? [{ message: "Enter a valid email" }, { message: "Enter a valid email" }] : []} />
      </Field>
    );
  },
  "alert-dialog-parts"() {
    const [v, set] = useLog("");
    return (
      <>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Delete</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete project?</AlertDialogTitle>
              <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => set("cancelled")}>Cancel</AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button variant="destructive" onClick={() => set("deleted")}>
                  Delete project
                </Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Out v={v} />
      </>
    );
  },
  "command-parts"() {
    const [v, set] = useLog("");
    return (
      <>
        <Command className="max-w-sm rounded-xl border border-border">
          <CommandInput placeholder="Search fruit" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Fruit">
              {fruit.map((f) => (
                <CommandItem key={f.value} value={f.label} onSelect={() => set(f.value)}>
                  {f.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
        <Out v={v} />
      </>
    );
  },
};

const catalogs: Record<string, KineticMessages> = { en, hi, ar, de, ja };

export function HarnessFixture({ name, dir = "ltr", locale }: { name: HarnessName; dir?: "ltr" | "rtl"; locale?: string }) {
  const F = fixtures[name];
  if (locale) {
    // ?locale=de-DE: the LocaleProvider sets strings, formats and direction.
    const d = localeDirection(locale);
    return (
      <LocaleProvider locale={locale} messages={catalogs[locale.slice(0, 2)]}>
        <div dir={d} lang={locale} className="mx-auto max-w-2xl p-10 outline-none" data-testid="fixture" tabIndex={-1}>
          <F />
        </div>
      </LocaleProvider>
    );
  }
  return (
    <DirectionProvider dir={dir}>
      <div dir={dir} className="mx-auto max-w-2xl p-10 outline-none" data-testid="fixture" tabIndex={-1}>
        <F />
      </div>
    </DirectionProvider>
  );
}
