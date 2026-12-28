"use client";

/**
 * Example data for the props playground (components/playground.tsx). A component appears in the
 * playground when its required props are simple (text, numbers, booleans, options) or it has a
 * preset here. Data is fictional: Maya Kapoor, Rohan Joshi, Kemi Okafor, Lena Fischer, Arjun Rao.
 */
import * as React from "react";
import * as UI from "@kineticui/ui";
import * as Motion from "@kineticui/motion";
import {
  ArchiveIcon,
  BellIcon,
  CalendarIcon,
  CodeIcon,
  CopyIcon,
  DownloadIcon,
  FolderIcon,
  HeartIcon,
  HomeIcon,
  ImageIcon,
  InboxIcon,
  LinkIcon,
  MailIcon,
  PencilIcon,
  PlusIcon,
  RocketIcon,
  SearchIcon,
  SettingsIcon,
  ShareIcon,
  SparkleIcon,
  StarIcon,
  TrashIcon,
  UserIcon,
  UsersIcon,
} from "@kineticui/icons";

export type Preset = {
  /** The export to render when it isn't the file's main component. */
  component?: string;
  /** Props passed as they are and shown as identifiers in the code (arrays, objects, callbacks). */
  data?: Record<string, unknown>;
  /** Starting values for generated controls. */
  values?: Record<string, unknown>;
  /** Adds a "children" text control with this starting text. */
  text?: string;
  /** Fixed children (not a control), and how they read in the code. */
  children?: React.ReactNode;
  childrenCode?: string;
  /** Props to leave out of the controls. */
  hide?: string[];
  /** Full control over rendering, for compound components. Gets the control values. */
  render?: (v: Record<string, unknown>) => React.ReactNode;
  code?: (v: Record<string, unknown>) => string;
};

const noop = () => {};
const wait = () => new Promise<void>((r) => setTimeout(r, 900));
const people = [
  { id: "1", name: "Maya Kapoor", color: "#7C8CFF", role: "Design lead" },
  { id: "2", name: "Rohan Joshi", color: "#F4A86A", role: "Engineer" },
  { id: "3", name: "Kemi Okafor", color: "#6EE7A0", role: "Product" },
  { id: "4", name: "Lena Fischer", color: "#F0A3D0", role: "Engineer" },
  { id: "5", name: "Arjun Rao", color: "#FBBF5A", role: "Sales" },
];
const fruit = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => ({ month: m, revenue: [32, 41, 38, 52, 61, 74][i]!, costs: [21, 24, 26, 29, 33, 35][i]! }));
const series = [
  { key: "revenue", name: "Revenue" },
  { key: "costs", name: "Costs" },
];
const day = (d: number, h = 9) => new Date(2026, 5, d, h);
const gradient = (a: string, b: string) => <div className="grid size-full place-items-center rounded-xl text-sm font-medium text-white" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />;

/** Wrappers for components that need state or refs to show anything. */
function Controlled({ children }: { children: (open: boolean, setOpen: (o: boolean) => void) => React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return <>{children(open, setOpen)}</>;
}
function Beam(v: Record<string, unknown>) {
  const box = React.useRef<HTMLDivElement>(null);
  const a = React.useRef<HTMLDivElement>(null);
  const b = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="relative flex w-full max-w-sm items-center justify-between p-6">
      <Motion.BeamNode ref={a}><UserIcon size={18} /></Motion.BeamNode>
      <Motion.BeamNode ref={b}><RocketIcon size={18} /></Motion.BeamNode>
      <Motion.AnimatedBeam containerRef={box} fromRef={a} toRef={b} {...v} />
    </div>
  );
}
function Stateful<T>({ initial, children }: { initial: T; children: (v: T, set: (v: T) => void) => React.ReactNode }) {
  const [v, set] = React.useState(initial);
  return <>{children(v, set)}</>;
}

export const presets: Record<string, Preset> = {
  /* ---------------------------------------------------------------- foundations */
  button: { text: "Save changes" },
  badge: { text: "Paid" },
  kbd: { text: "⌘K" },
  card: {
    render: () => (
      <UI.Card className="w-full max-w-sm">
        <UI.CardHeader>
          <UI.CardTitle>Team plan</UI.CardTitle>
          <UI.CardDescription>5 seats, billed yearly.</UI.CardDescription>
        </UI.CardHeader>
        <UI.CardFooter>
          <UI.Button size="sm">Upgrade</UI.Button>
        </UI.CardFooter>
      </UI.Card>
    ),
    code: () => `<Card>\n  <CardHeader>\n    <CardTitle>Team plan</CardTitle>\n    <CardDescription>5 seats, billed yearly.</CardDescription>\n  </CardHeader>\n  <CardFooter>\n    <Button size="sm">Upgrade</Button>\n  </CardFooter>\n</Card>`,
  },
  typography: {
    component: "Title",
    text: "Components that move",
  },
  "copy-button": { values: { value: "npx @kineticui/cli add button" } },
  "qr-code": { values: { value: "https://kinetic-ui.chaitanya-nk.com" } },
  "number-formatter": { values: { value: 48210.5, format: "currency" } },
  gauge: { values: { value: 72 } },
  countdown: { data: { to: "2027-01-01T00:00:00" } },
  stepper: { data: { steps: ["Account", "Team", "Billing", "Launch"] }, values: { current: 1 } },
  "rating-summary": { data: { counts: [4, 2, 9, 31, 87] } },

  /* ---------------------------------------------------------------- compound */
  accordion: {
    render: (v) => (
      <UI.Accordion type={(v.type as "single" | "multiple") ?? "single"} collapsible className="w-full max-w-md">
        <UI.AccordionItem value="a" title="Is it free?">Yes, MIT licensed.</UI.AccordionItem>
        <UI.AccordionItem value="b" title="Does it work with Vite?">Yes, any React app.</UI.AccordionItem>
        <UI.AccordionItem value="c" title="Can I edit the code?">Copy it in with the CLI and it is yours.</UI.AccordionItem>
      </UI.Accordion>
    ),
    code: () => `<Accordion type="single" collapsible>\n  <AccordionItem value="a" title="Is it free?">Yes, MIT licensed.</AccordionItem>\n  <AccordionItem value="b" title="Does it work with Vite?">Yes, any React app.</AccordionItem>\n</Accordion>`,
  },
  tabs: {
    render: (v) => (
      <UI.Tabs defaultValue="overview" variant={(v.variant as "underline" | "pill") ?? "underline"} className="w-full max-w-md">
        <UI.TabsList>
          <UI.TabsTrigger value="overview">Overview</UI.TabsTrigger>
          <UI.TabsTrigger value="activity">Activity</UI.TabsTrigger>
          <UI.TabsTrigger value="settings">Settings</UI.TabsTrigger>
        </UI.TabsList>
        <UI.TabsContent value="overview" className="text-sm text-muted">12,480 visitors this week.</UI.TabsContent>
        <UI.TabsContent value="activity" className="text-sm text-muted">3 new comments.</UI.TabsContent>
        <UI.TabsContent value="settings" className="text-sm text-muted">Notifications are on.</UI.TabsContent>
      </UI.Tabs>
    ),
    code: (v) => `<Tabs defaultValue="overview"${v.variant ? ` variant="${v.variant}"` : ""}>\n  <TabsList>\n    <TabsTrigger value="overview">Overview</TabsTrigger>\n    <TabsTrigger value="activity">Activity</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">…</TabsContent>\n  <TabsContent value="activity">…</TabsContent>\n</Tabs>`,
  },
  "radio-group": {
    render: () => (
      <UI.RadioGroup defaultValue="monthly" aria-label="Billing">
        <UI.Radio value="monthly" label="Monthly" description="$12 per seat" />
        <UI.Radio value="yearly" label="Yearly" description="$10 per seat" />
      </UI.RadioGroup>
    ),
    code: () => `<RadioGroup defaultValue="monthly" aria-label="Billing">\n  <Radio value="monthly" label="Monthly" />\n  <Radio value="yearly" label="Yearly" />\n</RadioGroup>`,
  },
  "toggle-group": {
    render: (v) => (
      <UI.ToggleGroup type={(v.type as "single" | "multiple") ?? "multiple"} aria-label="Text style">
        <UI.ToggleGroupItem value="bold">Bold</UI.ToggleGroupItem>
        <UI.ToggleGroupItem value="italic">Italic</UI.ToggleGroupItem>
        <UI.ToggleGroupItem value="underline">Underline</UI.ToggleGroupItem>
      </UI.ToggleGroup>
    ),
    code: () => `<ToggleGroup type="multiple" aria-label="Text style">\n  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>\n  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>\n</ToggleGroup>`,
  },
  "dropdown-menu": {
    render: () => (
      <UI.DropdownMenu>
        <UI.DropdownMenuTrigger asChild>
          <UI.Button variant="outline">Actions</UI.Button>
        </UI.DropdownMenuTrigger>
        <UI.DropdownMenuContent>
          <UI.DropdownMenuItem><PencilIcon size={14} /> Edit</UI.DropdownMenuItem>
          <UI.DropdownMenuItem><CopyIcon size={14} /> Duplicate</UI.DropdownMenuItem>
          <UI.DropdownMenuItem><TrashIcon size={14} /> Delete</UI.DropdownMenuItem>
        </UI.DropdownMenuContent>
      </UI.DropdownMenu>
    ),
    code: () => `<DropdownMenu>\n  <DropdownMenuTrigger asChild>\n    <Button variant="outline">Actions</Button>\n  </DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem>Edit</DropdownMenuItem>\n    <DropdownMenuItem>Delete</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>`,
  },
  "context-menu": {
    render: () => (
      <UI.ContextMenu>
        <UI.ContextMenuTrigger className="grid h-32 w-64 place-items-center rounded-xl border border-dashed border-border text-sm text-subtle">Right-click here</UI.ContextMenuTrigger>
        <UI.ContextMenuContent>
          <UI.ContextMenuItem>Copy link</UI.ContextMenuItem>
          <UI.ContextMenuItem>Rename</UI.ContextMenuItem>
          <UI.ContextMenuItem>Move to trash</UI.ContextMenuItem>
        </UI.ContextMenuContent>
      </UI.ContextMenu>
    ),
    code: () => `<ContextMenu>\n  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuItem>Copy link</ContextMenuItem>\n    <ContextMenuItem>Rename</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>`,
  },
  menubar: {
    render: () => (
      <UI.Menubar>
        <UI.MenubarMenu>
          <UI.MenubarTrigger>File</UI.MenubarTrigger>
          <UI.MenubarContent>
            <UI.MenubarItem>New file</UI.MenubarItem>
            <UI.MenubarItem>Open…</UI.MenubarItem>
          </UI.MenubarContent>
        </UI.MenubarMenu>
        <UI.MenubarMenu>
          <UI.MenubarTrigger>Edit</UI.MenubarTrigger>
          <UI.MenubarContent>
            <UI.MenubarItem>Undo</UI.MenubarItem>
            <UI.MenubarItem>Redo</UI.MenubarItem>
          </UI.MenubarContent>
        </UI.MenubarMenu>
      </UI.Menubar>
    ),
    code: () => `<Menubar>\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent>\n      <MenubarItem>New file</MenubarItem>\n    </MenubarContent>\n  </MenubarMenu>\n</Menubar>`,
  },
  "hover-card": { data: { content: <div className="text-sm">Maya Kapoor · Design lead</div> }, children: <UI.Button variant="link">@maya</UI.Button>, childrenCode: `<Button variant="link">@maya</Button>` },

  /* ---------------------------------------------------------------- forms */
  select: { data: { options: fruit }, values: { placeholder: "Pick a fruit" } },
  combobox: { data: { options: fruit, "aria-label": "Fruit" } },
  cascader: { data: { options: [{ value: "in", label: "India", children: [{ value: "mh", label: "Maharashtra", children: [{ value: "mum", label: "Mumbai" }, { value: "pune", label: "Pune" }] }, { value: "ka", label: "Karnataka", children: [{ value: "blr", label: "Bengaluru" }] }] }, { value: "de", label: "Germany", children: [{ value: "be", label: "Berlin" }] }] } },
  autocomplete: { data: { items: ["Mumbai", "Lagos", "Berlin", "Bengaluru", "Tokyo"].map((c) => ({ value: c.toLowerCase(), label: c })), onSelect: noop, "aria-label": "City" } },
  "address-autocomplete": { data: { onSelect: noop } },
  "mention-input": { data: { users: people.map(({ id, name, color }) => ({ id, name, color })), "aria-label": "Comment" } },
  "transfer-list": { data: { items: people.map((p) => ({ value: p.id, label: p.name, text: p.name })), defaultValue: ["2"] } },
  "tree-select": {
    render: (v) => (
      <Stateful initial={["app"]}>
        {(val, set) => <UI.TreeSelect {...v} className="w-72" value={val} onValueChange={set} data={[{ id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }, { id: "main", label: "main.tsx" }] }, { id: "public", label: "public", children: [{ id: "logo", label: "logo.svg" }] }]} />}
      </Stateful>
    ),
  },
  "filter-builder": {
    render: () => (
      <Stateful<UI.FilterGroup> initial={{ join: "and", rules: [{ id: "r1", field: "plan", op: "is", value: "pro" }] }}>
        {(val, set) => (
          <UI.FilterBuilder
            value={val}
            onChange={set}
            fields={[
              { key: "name", label: "Name", type: "text" },
              { key: "seats", label: "Seats", type: "number" },
              { key: "plan", label: "Plan", type: "select", options: [{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }] },
            ]}
          />
        )}
      </Stateful>
    ),
  },
  "inline-edit": { data: { onSave: noop }, values: { value: "Q3 roadmap" } },
  "file-dropzone": { data: { onFiles: noop } },
  "avatar-uploader": { data: { onUpload: () => wait() } },
  "upload-queue": { data: { upload: (_f: File, p: (n: number) => void) => new Promise<void>((r) => { p(1); r(); }) } },
  "emoji-picker": { data: { onSelect: noop } },
  "prompt-box": { data: { onSubmit: noop, suggestions: ["Summarise this page", "Draft a reply"] } },
  "passkey-login": { data: { onPasskey: wait, onMagicLink: wait } },
  nps: { data: { onSubmit: noop } },
  "download-trigger": { data: { data: { name: "Maya Kapoor", plan: "Pro" }, filename: "account.json" }, text: "Download JSON" },
  "chat-contact": { data: { host: { name: "Maya Kapoor", status: "Usually replies in an hour" }, onComplete: noop } },
  "compose-form": { data: { to: { name: "Maya Kapoor" }, onSubmit: wait } },
  "contact-widget": { data: { host: { name: "Maya Kapoor", role: "Design lead" }, onSubmit: wait } },
  "contact-methods": { data: { methods: [{ kind: "email", value: "maya@kinetic.dev" }, { kind: "phone", value: "+91 98765 43210" }, { kind: "website", value: "kinetic-ui.chaitanya-nk.com" }] } },

  /* ---------------------------------------------------------------- navigation */
  breadcrumb: { data: { items: [{ label: "Home", href: "#" }, { label: "Settings", href: "#" }, { label: "Billing" }] } },
  pagination: { render: (v) => <Stateful initial={3}>{(p, set) => <UI.Pagination {...v} page={p} totalPages={12} onPageChange={set} />}</Stateful> },
  navbar: { data: { items: [{ label: "Product", href: "#", active: true }, { label: "Pricing", href: "#" }, { label: "Docs", href: "#" }], logo: <span className="font-semibold">Kinetic</span> } },
  "mobile-menu": { data: { links: [{ label: "Product", href: "#", active: true }, { label: "Pricing", href: "#" }, { label: "Docs", href: "#" }] } },
  "mega-menu": { data: { items: [{ label: "Product", columns: [{ heading: "Build", links: [{ title: "Components", description: "246 of them", href: "#" }, { title: "Blocks", description: "Whole screens", href: "#" }] }] }, { label: "Pricing", href: "#" }] } },
  "bottom-tab-bar": { data: { items: [{ value: "home", label: "Home", icon: <HomeIcon /> }, { value: "search", label: "Search", icon: <SearchIcon /> }, { value: "inbox", label: "Inbox", icon: <InboxIcon />, badge: 3 }, { value: "me", label: "Profile", icon: <UserIcon /> }], defaultValue: "home" } },
  "overflow-tabs": { data: { tabs: ["Overview", "Activity", "Members", "Billing", "Integrations", "Security", "Audit log", "Settings"].map((l) => ({ value: l.toLowerCase(), label: l })), defaultValue: "overview" } },
  "table-of-contents": { data: { headings: [{ id: "install", label: "Installation" }, { id: "usage", label: "Usage" }, { id: "api", label: "API reference" }, { id: "props", label: "Props", level: 3 }] } },
  "command-palette": {
    render: () => (
      <Controlled>
        {(open, setOpen) => (
          <>
            <UI.Button variant="outline" onClick={() => setOpen(true)}><SearchIcon size={15} /> Open palette</UI.Button>
            <UI.CommandPalette open={open} onOpenChange={setOpen} items={["New file", "Open settings", "Invite teammate", "Toggle theme"].map((label, i) => ({ id: String(i), label, onSelect: noop }))} />
          </>
        )}
      </Controlled>
    ),
  },
  "command-bar": { data: { items: [{ id: "b", label: "Bold", icon: <PencilIcon size={15} /> }, { id: "l", label: "Link", icon: <LinkIcon size={15} />, shortcut: "⌘K" }, { id: "i", label: "Image", icon: <ImageIcon size={15} /> }] } },
  "speed-dial": { data: { actions: [{ label: "New note", icon: <PencilIcon size={16} />, onClick: noop }, { label: "Upload", icon: <DownloadIcon size={16} />, onClick: noop }, { label: "Share", icon: <ShareIcon size={16} />, onClick: noop }] } },
  "shortcut-overlay": { data: { shortcuts: [{ keys: "⌘ K", label: "Command palette", group: "General" }, { keys: "⌘ /", label: "Search docs", group: "General" }, { keys: "G H", label: "Go home", group: "Navigation" }] } },
  "bulk-action-bar": { data: { actions: [{ id: "a", label: "Archive", icon: <ArchiveIcon size={15} />, onClick: noop }, { id: "d", label: "Delete", icon: <TrashIcon size={15} />, destructive: true, onClick: noop }], onClear: noop }, values: { count: 3 } },
  "action-sheet": {
    render: () => (
      <Controlled>
        {(open, setOpen) => (
          <>
            <UI.Button variant="outline" onClick={() => setOpen(true)}>Open sheet</UI.Button>
            <UI.ActionSheet open={open} onOpenChange={setOpen} actions={[{ label: "Share", icon: <ShareIcon size={16} />, onSelect: noop }, { label: "Delete", icon: <TrashIcon size={16} />, destructive: true, onSelect: noop }]} />
          </>
        )}
      </Controlled>
    ),
  },
  "share-sheet": { data: { url: "https://kinetic-ui.chaitanya-nk.com", trigger: <UI.Button variant="outline"><ShareIcon size={15} /> Share</UI.Button> } },
  "alert-dialog": { data: { trigger: <UI.Button variant="outline">Delete project</UI.Button>, onConfirm: noop }, values: { title: "Delete project?", description: "This can't be undone." } },
  tour: {
    render: () => (
      <Controlled>
        {(open, setOpen) => (
          <div className="flex flex-col items-center gap-3">
            <UI.Button id="pg-tour-start" onClick={() => setOpen(true)}>Start tour</UI.Button>
            <UI.Tour open={open} onOpenChange={setOpen} steps={[{ target: "#pg-tour-start", title: "Welcome", body: "This button starts the tour." }]} />
          </div>
        )}
      </Controlled>
    ),
  },
  "whats-new": { data: { version: "0.8", slides: [{ title: "Props playground", body: "Tweak any component and copy the code.", tag: "New" }, { title: "Recipes", body: "Ten guides with live demos." }] } },

  /* ---------------------------------------------------------------- data display */
  "data-table": {
    render: (v) => (
      <UI.DataTable
        {...v}
        className="w-full"
        data={people}
        getRowId={(r) => r.id}
        columns={[
          { key: "name", header: "Name", accessor: (r) => r.name, sortable: true },
          { key: "role", header: "Role", accessor: (r) => r.role, sortable: true },
        ]}
      />
    ),
    hide: ["toolbar", "emptyMessage", "maxHeight", "hasMore", "loadingMore"],
  },
  "virtual-list": {
    component: "VirtualTable",
    data: { rows: Array.from({ length: 1000 }, (_, i) => ({ id: i, name: people[i % 5]!.name, n: i + 1 })), height: 240, columns: [{ key: "n", header: "#", render: (r: { n: number }) => r.n }, { key: "name", header: "Name", render: (r: { name: string }) => r.name }] },
  },
  "data-list": { data: { items: [{ label: "Plan", value: "Pro" }, { label: "Seats", value: "5 of 10" }, { label: "Renews", value: "14 Jul 2026" }] } },
  "activity-feed": { data: { items: [{ id: "1", actor: { name: "Maya Kapoor", color: "#7C8CFF" }, verb: "commented on", target: "Q3 roadmap", group: "Today", time: "2h" }, { id: "2", actor: { name: "Rohan Joshi", color: "#F4A86A" }, verb: "merged", target: "#412", group: "Today", time: "4h" }] } },
  timeline: { data: { items: [{ title: "Order placed", time: "9:12", tone: "success" }, { title: "Packed", time: "11:40", tone: "accent" }, { title: "Out for delivery", description: "Arriving by 6 pm" }] } },
  "tree-view": { data: { data: [{ id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }, { id: "main", label: "main.tsx" }] }, { id: "readme", label: "README.md" }], defaultExpanded: ["src"] } },
  "org-chart": { data: { data: { id: "1", name: "Maya Kapoor", title: "CEO", children: [{ id: "2", name: "Rohan Joshi", title: "CTO" }, { id: "3", name: "Kemi Okafor", title: "CPO" }] } } },
  leaderboard: { data: { entries: people.map((p, i) => ({ id: p.id, name: p.name, score: 980 - i * 85, change: [2, -1, 0, 1, -2][i] })) } },
  reviews: { data: { reviews: [{ id: "1", author: "Maya Kapoor", rating: 5, title: "Lovely motion", body: "It feels polished out of the box.", date: "2 days ago", verified: true }, { id: "2", author: "Arjun Rao", rating: 4, body: "Great docs, quick to set up.", date: "1 week ago" }] } },
  changelog: { data: { entries: [{ version: "0.8.0", date: "Jan 2027", title: "Playground and recipes", changes: [{ type: "new", text: "Props playground" }, { type: "improved", text: "Search finds props" }] }] } },
  "version-history": { data: { versions: [{ id: "3", time: "Today 10:24", author: "Maya Kapoor", label: "Final copy", current: true }, { id: "2", time: "Yesterday", author: "Rohan Joshi", changes: "+120 −14" }] } },
  "feature-voting": { render: () => <Stateful initial={[{ id: "1", title: "Dark mode for emails", votes: 42, status: "planned" as const }, { id: "2", title: "Calendar sync", votes: 31 }]}>{(items, set) => <UI.FeatureVoting items={items} onVote={(id, voted) => set(items.map((x) => (x.id === id ? { ...x, votes: x.votes + (voted ? 1 : -1), voted } : x)))} />}</Stateful> },
  "notification-center": { render: () => <Stateful<UI.AppNotification[]> initial={[{ id: "1", title: "Maya Kapoor mentioned you", time: "2m", icon: <BellIcon size={16} /> }, { id: "2", title: "Invoice paid", time: "1h", read: true }]}>{(n, set) => <UI.NotificationCenter notifications={n} onChange={set} />}</Stateful> },
  "comment-thread": { render: () => <Stateful<UI.ThreadComment[]> initial={[{ id: "1", author: { id: "1", name: "Maya Kapoor", color: "#7C8CFF" }, body: "Can we tighten the spacing here?", time: "2h" }]}>{(c, set) => <UI.CommentThread comments={c} onChange={set} me={{ id: "2", name: "Rohan Joshi", color: "#F4A86A" }} />}</Stateful> },
  "onboarding-checklist": { data: { tasks: [{ id: "1", title: "Create your workspace", done: true }, { id: "2", title: "Invite your team" }, { id: "3", title: "Connect a data source" }] } },
  "progress-steps": { data: { steps: [{ id: "1", title: "Plan", done: true }, { id: "2", title: "Build", tasks: [{ id: "a", label: "Write tests", done: true }, { id: "b", label: "Ship it" }] }, { id: "3", title: "Launch" }] } },
  "agent-plan": { data: { steps: [{ id: "1", title: "Read the repo", status: "done" }, { id: "2", title: "Write the fix", status: "running" }, { id: "3", title: "Run the tests", status: "pending" }] } },
  presence: { data: { users: people.map(({ id, name, color }, i) => ({ id, name, color, status: (["active", "idle", "away", "active", "idle"] as const)[i] })) } },
  "live-cursors": { data: { cursors: [{ id: "1", name: "Maya", color: "#7C8CFF", x: 30, y: 40 }, { id: "2", name: "Rohan", color: "#F4A86A", x: 65, y: 60 }] } },
  "profile-hover-card": { data: { profile: { name: "Maya Kapoor", handle: "maya", bio: "Design lead at Kinetic.", color: "#7C8CFF", stats: [{ label: "Followers", value: 1240 }] } } },
  citations: { component: "Sources", data: { sources: [{ id: 1, title: "Kinetic UI docs", url: "https://kinetic-ui.chaitanya-nk.com" }, { id: 2, title: "WAI-ARIA patterns", url: "https://www.w3.org/WAI/ARIA/apg/" }] } },
  "json-viewer": { data: { data: { name: "Maya Kapoor", plan: "Pro", seats: 5, tags: ["design", "motion"] } } },
  "log-viewer": { data: { lines: [{ time: "10:24:01", level: "info", message: "Server started on :3000" }, { time: "10:24:03", level: "success", message: "Connected to database" }, { time: "10:24:09", level: "warn", message: "Slow query: 820 ms" }] } },
  "code-block": { data: { files: { name: "button.tsx", code: `<Button variant="primary">Save</Button>` } } },
  "file-preview": { data: { file: { name: "notes.md", content: "# Launch notes\n\n- Playground\n- Recipes" } } },
  "invoice-preview": { data: { invoice: { number: "INV-1042", issued: "1 Jul 2026", due: "15 Jul 2026", status: "due", from: { name: "Kinetic Labs" }, to: { name: "Maya Kapoor" }, items: [{ description: "Pro plan", qty: 5, price: 12 }] } } },
  "receipt-printer": { data: { merchant: "Kinetic Café", items: [{ label: "Flat white", qty: 2, amount: 6.4 }, { label: "Croissant", amount: 3.2 }] } },
  vcard: { data: { contact: { name: "Maya Kapoor", title: "Design lead", email: "maya@kinetic.dev", phone: "+91 98765 43210" } } },
  "terminal-contact": { data: { contact: { name: "Maya Kapoor", title: "Design lead", email: "maya@kinetic.dev" } } },
  "usage-meter": { data: { segments: [{ label: "Images", value: 3.2 }, { label: "Video", value: 5.1 }, { label: "Docs", value: 1.4 }] }, values: { limit: 20, unit: "GB" } },
  "uptime-bars": { data: { days: Array.from({ length: 30 }, (_, i) => ({ date: `2026-06-${String(i + 1).padStart(2, "0")}`, status: i === 12 ? "degraded" : i === 21 ? "down" : "up" })) }, values: { name: "API" } },
  "dynamic-island": { data: { activity: { id: "call", label: "Maya Kapoor", leading: <UserIcon size={14} />, trailing: <span className="text-xs">2:14</span> } } },
  "model-selector": { data: { models: [{ id: "fast", name: "Swift", description: "Quick answers", speed: 3 }, { id: "deep", name: "Deep", description: "Best reasoning", intelligence: 3 }], defaultValue: "fast" } },
  "message-branch": { data: { branches: ["Here's a shorter version.", "Here's a version with examples.", "Here's a formal version."] } },
  "artifact-panel": { render: () => <Controlled>{(open, setOpen) => <><UI.Button variant="outline" onClick={() => setOpen(true)}>Open artifact</UI.Button><UI.ArtifactPanel open={open} onOpenChange={setOpen} title="Landing page" versions={[{ id: "v1", label: "v1", code: "<h1>Hello</h1>" }]} /></>}</Controlled> },
  "morph-surface": { data: { children: () => <div className="p-4 text-sm">Thanks, we&apos;ll be in touch.</div> }, values: { label: "Feedback" } },
  stories: { data: { stories: people.slice(0, 4).map((p) => ({ id: p.id, name: p.name, items: [{ id: `${p.id}a`, content: gradient(p.color, "#111") }] })) } },
  lightbox: { data: { images: ["#7C8CFF", "#F4A86A", "#6EE7A0"].map((c, i) => ({ src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='${c}'/></svg>`)}`, alt: `Sample ${i + 1}` })) } },
  "swipe-card-stack": { data: { items: people, getKey: (p: { id: string }) => p.id, renderCard: (p: { name: string; role: string; color: string }) => <div className="flex h-56 w-48 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: p.color }}><b>{p.name}</b><span className="text-sm">{p.role}</span></div> } },
  "sortable-list": { render: () => <Stateful initial={["Research", "Design", "Build", "Ship"]}>{(items, set) => <UI.SortableList items={items} onReorder={set} getKey={(x) => x} renderItem={(x, s) => <div className="flex items-center gap-2 rounded-lg border border-border bg-surface p-3"><UI.SortableHandle {...s.handleProps} />{x}</div>} className="w-64" />}</Stateful> },
  "overflow-list": { data: { items: ["Design", "Motion", "React", "Tailwind", "Radix", "TypeScript", "Accessibility"], renderItem: (x: string) => <UI.Badge>{x}</UI.Badge> }, values: { className: "w-64" } },
  kanban: { render: () => <Stateful initial={[{ id: "todo", title: "To do", cards: [{ id: "1", title: "Write recipes" }] }, { id: "doing", title: "Doing", cards: [{ id: "2", title: "Playground" }] }, { id: "done", title: "Done", cards: [{ id: "3", title: "0.7 release" }] }]}>{(c, set) => <UI.Kanban columns={c} onChange={set} />}</Stateful> },
  "comment-pin": { render: () => <Stateful<UI.PinThread[]> initial={[{ id: "t1", x: 40, y: 40, comments: [{ id: "c1", author: "Maya", body: "Make this bigger?", time: "2h" }] }] as unknown as UI.PinThread[]}>{(t, set) => <UI.CommentLayer threads={t} onThreadsChange={set} me={{ name: "Rohan" }} className="h-48 w-80 rounded-xl border border-border bg-surface"><div className="p-4 text-sm text-muted">Click to add a comment.</div></UI.CommentLayer>}</Stateful> },
  "infinite-scroll": { render: () => <Stateful initial={10}>{(n, set) => <div className="h-56 w-64 overflow-auto rounded-xl border border-border"><UI.InfiniteScroll onLoadMore={() => set(n + 10)} hasMore={n < 60}>{Array.from({ length: n }, (_, i) => <div key={i} className="border-b border-border px-3 py-2 text-sm">Item {i + 1}</div>)}</UI.InfiniteScroll></div>}</Stateful> },
  "pull-to-refresh": { data: { onRefresh: wait }, children: <div className="w-64 rounded-xl border border-border p-4 text-sm">Pull down to refresh</div>, childrenCode: "…" },
  "month-calendar": { data: { month: new Date(2026, 5, 1), events: [{ id: "1", title: "Design review", date: day(9), color: "#7C8CFF" }, { id: "2", title: "Launch", date: day(18), color: "#C6F432" }] } },
  "week-calendar": { data: { week: day(15), events: [{ id: "1", title: "Standup", start: day(15, 9), end: day(15, 10) }, { id: "2", title: "Design review", start: day(17, 14), end: day(17, 15) }] } },
  gantt: { data: { tasks: [{ id: "1", name: "Research", start: "2026-06-01", end: "2026-06-10", progress: 100 }, { id: "2", name: "Build", start: "2026-06-08", end: "2026-06-25", progress: 40 }, { id: "3", name: "Launch", start: "2026-06-26", end: "2026-06-26", milestone: true }] } },
  heatmap: { data: { values: Object.fromEntries(Array.from({ length: 120 }, (_, i) => [new Date(2026, 0, 1 + i).toISOString().slice(0, 10), (i * 7) % 5])) } },

  /* ---------------------------------------------------------------- charts */
  charts: { component: "BarChart", data: { data: months, index: "month", series } },
  "radar-chart": { data: { data: ["Speed", "Design", "Docs", "A11y", "Motion"].map((k, i) => ({ k, a: [8, 9, 7, 9, 10][i], b: [6, 7, 8, 6, 5][i] })), index: "k", series: [{ key: "a", name: "Kinetic" }, { key: "b", name: "Other" }] } },
  "candlestick-chart": { data: { data: Array.from({ length: 30 }, (_, i) => { const o = 100 + Math.sin(i / 3) * 8 + i; return { time: `Jun ${i + 1}`, open: o, close: o + Math.cos(i) * 4, high: o + 6, low: o - 6 }; }) } },
  "sankey-chart": { data: { nodes: [{ id: "visits" }, { id: "signup" }, { id: "paid" }, { id: "left" }], links: [{ source: "visits", target: "signup", value: 60 }, { source: "visits", target: "left", value: 40 }, { source: "signup", target: "paid", value: 25 }] } },
  "scatter-chart": { data: { groups: [{ key: "a", name: "Team A", points: [{ x: 1, y: 3 }, { x: 2, y: 5 }, { x: 4, y: 4 }, { x: 5, y: 8 }] }, { key: "b", name: "Team B", points: [{ x: 1, y: 6 }, { x: 3, y: 2 }, { x: 4, y: 7 }] }] } },
  treemap: { data: { data: [{ name: "Design", value: 40 }, { name: "Engineering", value: 70 }, { name: "Sales", value: 25 }, { name: "Support", value: 15 }] } },
  "bar-list": { data: { items: [{ name: "/docs", value: 1820 }, { name: "/components", value: 1340 }, { name: "/blocks", value: 720 }] } },

  /* ---------------------------------------------------------------- motion */
  "animated-beam": { render: (v) => <Beam {...v} /> },
  parallax: { data: { layers: [{ content: <div className="size-24 rounded-full bg-accent/40" />, speed: 0.2 }, { content: <div className="size-12 rounded-full bg-accent" />, speed: 0.6 }] } },
  "rotating-words": { data: { words: ["faster", "smoother", "kinder"] } },
  typewriter: { data: { words: ["Components that move.", "Built for everyone."] } },
  "number-ticker": { values: { value: 12480 } },
  "shiny-text": { text: "Now with a playground" },
  confetti: { text: "Celebrate" },
  /* ---------------------------------------------------------------- more */
  "audio-player": { data: { src: "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" }, values: { title: "Launch theme", artist: "Kinetic" } },
  carousel: { children: ["#7C8CFF", "#F4A86A", "#6EE7A0", "#F0A3D0"].map((c, i) => <div key={c} className="grid h-40 place-items-center rounded-xl font-medium text-white" style={{ background: c }}>Slide {i + 1}</div>), childrenCode: "{slides}", values: { perView: 2 }, hide: ["autoplay"] },
  dialog: {
    render: (v) => (
      <UI.Dialog>
        <UI.DialogTrigger asChild>
          <UI.Button variant="outline">Edit profile</UI.Button>
        </UI.DialogTrigger>
        <UI.DialogContent size={(v.size as "sm" | "md" | "lg" | "xl") ?? "md"} hideClose={!!v.hideClose}>
          <UI.DialogHeader>
            <UI.DialogTitle>Edit profile</UI.DialogTitle>
            <UI.DialogDescription>Change how others see you.</UI.DialogDescription>
          </UI.DialogHeader>
          <UI.Input aria-label="Name" defaultValue="Maya Kapoor" />
          <UI.DialogFooter>
            <UI.DialogClose asChild>
              <UI.Button>Save</UI.Button>
            </UI.DialogClose>
          </UI.DialogFooter>
        </UI.DialogContent>
      </UI.Dialog>
    ),
    code: (v) => `<Dialog>\n  <DialogTrigger asChild>\n    <Button variant="outline">Edit profile</Button>\n  </DialogTrigger>\n  <DialogContent${v.size ? ` size="${v.size}"` : ""}${v.hideClose ? " hideClose" : ""}>\n    <DialogHeader>\n      <DialogTitle>Edit profile</DialogTitle>\n    </DialogHeader>\n    …\n  </DialogContent>\n</Dialog>`,
  },
  popover: {
    render: (v) => (
      <UI.Popover>
        <UI.PopoverTrigger asChild>
          <UI.Button variant="outline">Filters</UI.Button>
        </UI.PopoverTrigger>
        <UI.PopoverContent arrow={!!v.arrow} className="w-64">
          <UI.Input aria-label="Search filters" placeholder="Search" />
        </UI.PopoverContent>
      </UI.Popover>
    ),
    code: (v) => `<Popover>\n  <PopoverTrigger asChild>\n    <Button variant="outline">Filters</Button>\n  </PopoverTrigger>\n  <PopoverContent${v.arrow ? " arrow" : ""}>…</PopoverContent>\n</Popover>`,
  },
  "diff-viewer": { data: { before: "const size = 12;\nexport default size;", after: "const size = 16;\nconst gap = 8;\nexport default size;" }, values: { filename: "tokens.ts" } },
  "locale-provider": {
    render: (v) => (
      <UI.LocaleProvider locale={(v.locale as string) || "de-DE"}>
        <div dir={UI.localeDirection((v.locale as string) || "de-DE")} className="flex w-72 flex-col gap-3">
          <UI.Select aria-label="Plan" options={fruit} />
          <UI.Pagination page={2} totalPages={8} onPageChange={noop} />
        </div>
      </UI.LocaleProvider>
    ),
    values: { locale: "de-DE" },
    code: (v) => `<LocaleProvider locale="${(v.locale as string) || "de-DE"}" messages={de}>\n  <App />\n</LocaleProvider>`,
  },
  "mask-input": { values: { mask: "+91 99999 99999" }, data: { "aria-label": "Phone" } },
  "blur-text": { values: { text: "Components that move, for everyone." } },
  "kinetic-type": { values: { text: "Hover me" } },
  "before-after": { data: { before: gradient("#334155", "#0f172a"), after: gradient("#7C8CFF", "#C6F432") }, values: { beforeLabel: "Before", afterLabel: "After" } },
  "split-compare": { data: { left: <div className="p-4 text-sm">Version A</div>, right: <div className="p-4 text-sm">Version B</div> }, values: { height: 200 } },
  "color-picker": { data: { defaultValue: "#C6F432" } },
  "gradient-picker": { data: {} },
  "mood-picker": { data: { defaultValue: 4 } },
  skeletons: { component: "SkeletonCard", data: {} },
  "stat-card": { data: { value: "$48,210" }, values: { label: "Revenue", delta: 12.4 } },
  "ai-chat": {
    render: () => (
      <div className="h-80 w-full max-w-md">
        <UI.AIChat
          chat={{
            messages: [
              { id: "1", role: "user", parts: [{ type: "text", text: "Summarise the 0.8 release." }] },
              { id: "2", role: "assistant", parts: [{ type: "text", text: "A props playground, migration guides, a starter and ten recipes." }] },
            ],
            status: "ready",
            sendMessage: noop,
            stop: noop,
          }}
        />
      </div>
    ),
    code: () => `const chat = useChat();\n<AIChat chat={chat} />`,
  },
};

void [CalendarIcon, CodeIcon, FolderIcon, HeartIcon, MailIcon, PlusIcon, SettingsIcon, SparkleIcon, StarIcon, UsersIcon];
