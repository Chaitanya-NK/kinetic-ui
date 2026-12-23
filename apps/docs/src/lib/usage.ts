/** Real-world usage snippets shown on component pages, for components that wire into other libraries. */
export const usage: Record<string, { title?: string; note?: string; code: string }[]> = {
  "node-editor": [
    {
      code: `const [nodes, setNodes] = useState<EditorNode[]>([
  { id: "in", x: 0, y: 0, title: "Webhook", outputs: [{ id: "body" }] },
  { id: "llm", x: 300, y: 0, title: "Summarise", inputs: [{ id: "text" }], outputs: [{ id: "summary" }] },
]);
const [edges, setEdges] = useState<EditorEdge[]>([]);

<NodeEditor
  nodes={nodes}
  onNodesChange={setNodes}
  edges={edges}
  onEdgesChange={setEdges}   // save the graph wherever you like
  isValidConnection={(from, to) => from.node !== to.node}
/>`,
    },
  ],
  "voice-orb": [
    {
      code: `const mic = useMicrophoneLevel();
const [state, setState] = useState<VoiceOrbState>("idle");

<VoiceOrb
  state={state}
  level={mic.active ? mic.level : undefined}  // read every frame, no re-renders
  onClick={async () => {
    if (mic.active) { mic.stop(); setState("thinking"); }
    else { await mic.start(); setState("listening"); }
  }}
/>`,
    },
  ],
  stories: [
    {
      code: `const stories: Story[] = [
  {
    id: "maya",
    name: "Maya Kapoor",
    avatar: "/maya.jpg",
    items: [
      { id: "1", src: "/stories/launch.jpg", caption: "We shipped it", time: "2h" },
      { id: "2", content: <ReleaseCard />, duration: 8 },
    ],
  },
];

// Rings that open a full-screen player
<Stories stories={stories} onSeenChange={saveSeen} />

// Or just the player, inline
<StoryPlayer stories={stories} onClose={() => router.back()} />`,
    },
  ],
  "receipt-printer": [
    {
      code: `const { play } = useSound();

<ReceiptPrinter
  merchant="Kinetic Coffee"
  meta={["Order #2048", "17 Nov 2026, 09:41"]}
  items={[{ label: "Flat white", qty: 2, amount: 4.5 }, { label: "Croissant", amount: 3.75 }]}
  tax={0.05}
  barcode="KC-2048-0941"
  printKey={order.id}          // print again whenever this changes
  onLine={() => play("type")}  // tick per line with UI Sounds
/>`,
    },
  ],
  "dynamic-island": [
    {
      code: `const [playing, setPlaying] = useState(true);

<DynamicIsland
  fixed
  activity={islandMusic({
    title: "Midnight Drive",
    artist: "Neon Coast",
    playing,
    progress: 0.42,
    onToggle: () => setPlaying((p) => !p),
  })}
/>

// Other ready-made activities: islandTimer, islandUpload, islandCall, islandThinking.
// Or pass your own: { id, label, leading, trailing, expanded }.`,
    },
  ],
  "ui-sounds": [
    {
      code: `// Wrap the app once
<SoundProvider>
  <App />
</SoundProvider>

// Anywhere inside
const { play } = useSound();
<Button onClick={() => { save(); play("success"); }}>Save</Button>

// Let people turn sounds on (they're off by default)
<SoundToggle />`,
    },
  ],
  "morph-surface": [
    {
      code: `<MorphSurface label="Feedback" width={320}>
  {({ close, done }) => (
    <form onSubmit={async (e) => { e.preventDefault(); await send(); done("Thanks!"); }}>
      <MorphSurfaceHeader onClose={close}>Send feedback</MorphSurfaceHeader>
      <Textarea />
      <Button type="submit">Send</Button>
    </form>
  )}
</MorphSurface>`,
    },
  ],
  form: [
    {
      note: "Install the form peer dependencies once: npm i react-hook-form zod @hookform/resolvers",
      code: `"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@kineticui/ui";
import { Form, FormField, FormSubmit } from "@kineticui/ui/form";

const schema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
});

export function SignIn() {
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });
  return (
    <Form form={form} onSubmit={async (values) => { await signIn(values); }}>
      <FormField name="email" label="Email" required>
        {(field) => <Input {...field} type="email" />}
      </FormField>
      <FormField name="password" label="Password" required>
        {(field) => <Input {...field} type="password" />}
      </FormField>
      <FormSubmit>Sign in</FormSubmit>
    </Form>
  );
}`,
    },
  ],
  "ai-chat": [
    {
      title: "Client",
      code: `"use client";
import { useChat } from "@ai-sdk/react";
import { AIChat, ContextMeter } from "@kineticui/ui";

export default function Chat() {
  const chat = useChat(); // POSTs to /api/chat by default
  return <AIChat chat={chat} className="h-dvh" empty={{ title: "How can I help?" }} />;
}`,
    },
    {
      title: "Route handler (app/api/chat/route.ts)",
      code: `import { convertToModelMessages, streamText, type UIMessage } from "ai";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const result = streamText({
    model: "anthropic/claude-sonnet-5.5", // any AI Gateway or provider model
    messages: await convertToModelMessages(messages),
  });
  return result.toUIMessageStreamResponse({ sendReasoning: true, sendSources: true });
}`,
    },
    {
      title: "Only the message renderer",
      note: "Already have your own layout? Render AI SDK message parts with Kinetic components.",
      code: `import { MessageParts } from "@kineticui/ui";

{messages.map((m) => (
  <MessageParts
    key={m.id}
    message={m}
    onApproval={chat.addToolApprovalResponse}
    renderTool={(part) => part.type === "tool-weather" ? <WeatherCard {...part.output} /> : undefined}
  />
))}`,
    },
  ],
  "sortable-list": [
    {
      code: `const [items, setItems] = useState(tasks);

<SortableList
  items={items}
  onReorder={setItems}
  getKey={(t) => t.id}
  getLabel={(t) => t.title}
  renderItem={(t, { handleProps }) => (
    <div className="flex items-center gap-3 rounded-xl border p-2">
      <SortableHandle {...handleProps} />
      {t.title}
    </div>
  )}
/>`,
    },
  ],
  resizable: [
    {
      code: `<ResizablePanelGroup direction="horizontal" autoSaveId="editor">
  <ResizablePanel defaultSize={22} minSize={15} collapsible>
    <Sidebar />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>
    <Editor />
  </ResizablePanel>
</ResizablePanelGroup>`,
    },
  ],
  "virtual-list": [
    {
      code: `<VirtualTable
  rows={customers}           // 100,000 rows is fine
  height={480}
  columns={[
    { key: "name", header: "Name", width: "2fr", sortValue: (r) => r.name, render: (r) => r.name },
    { key: "mrr", header: "MRR", align: "right", sortValue: (r) => r.mrr, render: (r) => \`$\${r.mrr}\` },
  ]}
/>`,
    },
  ],
  "data-table": [
    {
      title: "Resize, reorder, pin and hide",
      note: "Column layout is saved in localStorage under storageKey. Use columnState and onColumnStateChange to save it on your server instead.",
      code: `<DataTable
  data={invoices}
  getRowId={(r) => r.id}
  columns={[
    { key: "id", header: "Invoice", pin: "left", lockPin: true },
    { key: "customer", header: "Customer", sortable: true, minWidth: 180 },
    { key: "notes", header: "Notes", hidden: true },        // people can show it from the menu
    { key: "amount", header: "Amount", align: "right", pin: "right" },
  ]}
  resizableColumns
  reorderableColumns
  columnMenu
  storageKey="invoices"
/>`,
    },
    {
      title: "Infinite scroll from your API",
      code: `const { data, fetchNextPage, hasNextPage } = useInfiniteQuery(/* … */);

<DataTable
  data={data.pages.flat()}
  columns={columns}
  getRowId={(r) => r.id}
  pagination="infinite"
  maxHeight={520}
  onLoadMore={fetchNextPage}   // return a promise and the table waits for it
  hasMore={hasNextPage}
/>`,
    },
  ],
  "data-cells": [
    {
      code: `import { cells } from "@/components/ui/data-cells";

const columns: DataTableColumn<Product>[] = [
  { key: "name", header: "Product", cell: cells.image({ src: (r) => r.photo, alt: (r) => r.name, caption: (r) => r.name }) },
  { key: "url", header: "Page", cell: cells.link({ href: (r) => r.url }) },
  { key: "status", header: "Status", cell: cells.badge({ value: (r) => r.status, tones: { active: "success", paused: "warning" } }) },
  { key: "tags", header: "Tags", cell: cells.tags({ value: (r) => r.tags, max: 2 }) },
  { key: "notes", header: "Notes", cell: cells.popup({ trigger: () => "View", content: (r) => r.notes }) },
  { key: "updated", header: "Updated", cell: cells.date({ value: (r) => r.updatedAt, format: "relative" }) },
  { key: "history", header: "History", cell: cells.history({ entries: (r) => r.changes }) },
];`,
    },
  ],
  "infinite-scroll": [
    {
      code: `<InfiniteScroll
  hasMore={hasNextPage}
  onLoadMore={fetchNextPage}     // a returned promise blocks repeat calls until it settles
  end={<p>You're all caught up</p>}
>
  {posts.map((p) => <Post key={p.id} post={p} />)}
</InfiniteScroll>

// Or build your own with the hook
const { sentinelRef, loading } = useInfiniteScroll({ onLoadMore, hasMore });`,
    },
  ],
  "transfer-list": [
    {
      code: `const [fields, setFields] = useState(["id", "name", "email"]);

<TransferList
  items={[
    { value: "id", label: "Customer ID", locked: true },   // can't be removed
    { value: "name", label: "Full name" },
    { value: "email", label: "Email" },
    { value: "plan", label: "Plan", description: "Select" },
  ]}
  value={fields}                 // chosen side, in order
  onValueChange={setFields}
  availableTitle="Fields"
  chosenTitle="Export columns"
/>`,
    },
  ],
  "column-chooser": [
    {
      title: "With DataTable",
      note: "The choice is saved with the table's storageKey, along with widths and pins.",
      code: `<DataTable data={rows} columns={columns} getRowId={(r) => r.id} columnChooser storageKey="invoices" />

// Or place it yourself
<DataTable toolbar={(api) => <ColumnChooser api={api} />} storageKey="invoices" … />`,
    },
    {
      title: "Standalone",
      code: `<ColumnChooser
  storageKey="report"            // saved under kinetic-columns:report
  columns={[{ key: "id", label: "ID", required: true }, { key: "name", label: "Name" }]}
  onValueChange={(visible) => setVisible(visible)}
/>

// Read the saved choice on load
const initial = readSavedColumns("report") ?? defaultColumns;`,
    },
  ],
  "date-time-picker": [
    {
      code: `const [startsAt, setStartsAt] = useState<Date | null>(null);

<DateTimePicker
  value={startsAt}
  onValueChange={setStartsAt}
  minuteStep={15}
  hour12={false}
  disabled={(d) => d < new Date()}              // no past days
  shortcuts={[{ label: "Tomorrow 9 AM", value: () => tomorrowAt(9) }]}
/>`,
    },
  ],
  "relative-date-range": [
    {
      title: "Picker",
      note: "Save value.relative, not the dates, so a saved \"Last week\" still means last week next month.",
      code: `<RelativeDateRangePicker
  defaultValue={{ from: "now-1w/w", to: "now-1w/w" }}   // Last week
  onValueChange={({ from, to, relative, label }) => {
    setQuery({ from, to });
    saveView(relative);                                 // { from: "now-1w/w", to: "now-1w/w" }
  }}
/>`,
    },
    {
      title: "Date math on its own",
      code: `parseRelativeDate("now-1d/d")                    // start of yesterday
parseRelativeDate("now-1d/d", { roundUp: true })  // end of yesterday
parseRelativeDate("now/w", { weekStartsOn: 0 })   // this Sunday, 00:00
parseRelativeDate("2026-06-01||+1M/d")            // 1 July 2026
resolveRelativeRange({ from: "now-1M/M", to: "now-1M/M" })  // all of last month`,
    },
  ],
  charts: [
    {
      title: "Pie chart",
      code: `<PieChart
  data={[
    { label: "Free", value: 6120 },
    { label: "Pro", value: 2840 },
    { label: "Team", value: 1290 },
  ]}
  innerRadius={0}          // 0.6 for a donut
  onSliceClick={(slice) => setFilter(slice.label)}
/>`,
    },
  ],
  "color-picker": [
    {
      title: "In a popover",
      note: "A swatch button that opens the picker: use it wherever you'd reach for <input type=\"color\">.",
      code: `<ColorPickerPopover value={brand} onValueChange={setBrand} aria-label="Brand colour" showValue />`,
    },
  ],
  select: [
    {
      title: "Sizes and ghost",
      code: `<Select size="sm" options={roles} value={role} onValueChange={setRole} aria-label="Role" />   // 36px, for toolbars and table rows
<Select size="xs" variant="ghost" options={joins} value={join} onValueChange={setJoin} aria-label="Join" />  // inline chip`,
    },
  ],
};
