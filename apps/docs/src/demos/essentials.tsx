"use client";

import * as React from "react";
import {
  AngleSlider,
  Anchor,
  AspectRatio,
  Badge,
  Blockquote,
  Button,
  Center,
  CloseButton,
  Code,
  Container,
  FocusTrap,
  Group,
  Highlight,
  Input,
  List,
  ListItem,
  Mark,
  Separator,
  SimpleGrid,
  Stack,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  Title,
  Typography,
  VisuallyHidden,
  Cascader,
  Chip,
  ChipGroup,
  ColorInput,
  ColorWheel,
  Fieldset,
  FileButton,
  FileInput,
  JsonInput,
  MaskInput,
  Switch,
  Toggle,
  masks,
  Affix,
  Burger,
  ColorSwatch,
  DataList,
  DownloadTrigger,
  FloatingWindow,
  Image,
  Indicator,
  LoadingOverlay,
  NumberFormatter,
  OverflowList,
  Persona,
  Scroller,
  Spoiler,
  ThemeIcon,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarToggleGroup,
  ToolbarToggleItem,
  Avatar,
  Card,
  toast,
  type CascaderOption,
} from "@kineticui/ui";

const Box = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`grid min-h-12 place-items-center rounded-xl border border-dashed border-border-strong bg-surface px-4 py-3 font-mono text-xs text-muted ${className}`}>{children}</div>
);
const Label = ({ children }: { children: React.ReactNode }) => <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">{children}</span>;

function LayoutDemo() {
  return (
    <Container size="md" className="flex flex-col gap-8 px-0 sm:px-0">
      <Stack gap="xs">
        <Label>Stack</Label>
        <Stack gap="sm">
          <Box>Profile</Box>
          <Box>Notifications</Box>
          <Box>Billing</Box>
        </Stack>
      </Stack>
      <Stack gap="xs">
        <Label>Group · justify between</Label>
        <Group justify="between">
          <Group gap="sm">
            <Box>Draft</Box>
            <Box>Saved 2m ago</Box>
          </Group>
          <Group gap="sm">
            <Button variant="ghost" size="sm">Preview</Button>
            <Button size="sm">Publish</Button>
          </Group>
        </Group>
      </Stack>
      <Stack gap="xs">
        <Label>SimpleGrid · cols 1 → 2 → 4</Label>
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="sm">
          {["Revenue", "Orders", "Customers", "Refunds"].map((x) => (
            <Box key={x}>{x}</Box>
          ))}
        </SimpleGrid>
      </Stack>
      <Group gap="lg" align="start" grow>
        <Stack gap="xs">
          <Label>AspectRatio 16 / 9</Label>
          <AspectRatio ratio={16 / 9} className="rounded-xl border border-border bg-[linear-gradient(135deg,var(--kn-accent-soft),var(--kn-surface-raised))]">
            <Center className="absolute inset-0 font-mono text-xs text-muted">16 : 9</Center>
          </AspectRatio>
        </Stack>
        <Stack gap="xs">
          <Label>Center</Label>
          <Center className="h-full min-h-28 rounded-xl border border-dashed border-border-strong">
            <Badge variant="soft">Centred both ways</Badge>
          </Center>
        </Stack>
      </Group>
    </Container>
  );
}

function TypographyDemo() {
  const [q, setQ] = React.useState("motion");
  return (
    <div className="grid w-full max-w-4xl gap-10 lg:grid-cols-2">
      <Stack gap="md">
        <Title order={1}>Ship interfaces that move</Title>
        <Title order={3} className="text-muted">Titles from h1 to h6, in the display font</Title>
        <Text tone="muted">
          Kinetic components are <Mark>motion-first</Mark>, so feedback feels physical. Install with <Code>npx kinetic add button</Code> or read the{" "}
          <Anchor href="https://kinetic-ui.chaitanya-nk.com/docs">docs</Anchor>.
        </Text>
        <Text size="sm" tone="subtle" lineClamp={2}>
          Long descriptions can be clamped to a set number of lines so cards stay even, with the rest hidden behind an ellipsis instead of pushing the layout around.
        </Text>
        <List icon={<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8.5l3 3 7-7" /></svg>} spacing="xs" size="sm">
          <ListItem>Spring physics on every press</ListItem>
          <ListItem>Accessible by default</ListItem>
          <ListItem>Copy the source, or install from npm</ListItem>
        </List>
        <Blockquote cite="Maya Kapoor, design lead">The best motion is the kind you only notice when it's missing.</Blockquote>
        <Stack gap="xs">
          <Input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Highlight words" placeholder="Words to highlight" />
          <Text size="sm" tone="muted">
            <Highlight highlight={q.split(/\s+/)}>Highlight finds every match of one or more words, so search results can show why they matched. Motion and colour carry meaning.</Highlight>
          </Text>
        </Stack>
      </Stack>
      <div className="rounded-2xl border border-border bg-surface p-6">
        <Label>Typography · styles plain HTML</Label>
        <Typography className="mt-4">
          <h2>Release notes</h2>
          <p>
            This block is plain HTML, the kind you get from <strong>Markdown</strong> or a CMS. Wrap it in <code>Typography</code> and it picks up the theme,
            including <a href="#release">links</a>.
          </p>
          <ul>
            <li>Column pinning in DataTable</li>
            <li>Relative date ranges</li>
          </ul>
          <blockquote>Upgrade with kinetic update.</blockquote>
          <pre>npx kinetic update --all</pre>
        </Typography>
      </div>
    </div>
  );
}

const invoices = [
  ["INV-1040", "Maya Kapoor", "Paid", "$1,240.00"],
  ["INV-1041", "Rohan Joshi", "Pending", "$860.00"],
  ["INV-1042", "Kemi Okafor", "Paid", "$2,315.50"],
  ["INV-1043", "Lena Fischer", "Overdue", "$420.00"],
];
const tone = { Paid: "success", Pending: "warning", Overdue: "danger" } as const;

function TableDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-2">
      <Stack gap="xs">
        <Label>Composed · striped, hover</Label>
        <Table striped highlightOnHover>
          <TableHead>
            <TableRow>
              <TableHeader>Invoice</TableHeader>
              <TableHeader>Customer</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader className="text-right">Amount</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map(([id, who, status, amt]) => (
              <TableRow key={id}>
                <TableCell className="font-mono text-xs">{id}</TableCell>
                <TableCell>{who}</TableCell>
                <TableCell>
                  <Badge size="sm" dot variant={tone[status as keyof typeof tone]}>{status}</Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">{amt}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableCaption>4 invoices · June 2026</TableCaption>
        </Table>
      </Stack>
      <Stack gap="xs">
        <Label>From data · compact, column borders</Label>
        <Table
          density="compact"
          withColumnBorders
          data={{
            head: ["Plan", "Seats", "Price"],
            body: [["Free", "1", "$0"], ["Pro", "5", "$29"], ["Team", "25", "$99"], ["Enterprise", "Unlimited", "Custom"]],
            foot: ["", "Total", "$128"],
          }}
        />
      </Stack>
    </div>
  );
}

function FocusTrapDemo() {
  const [on, setOn] = React.useState(false);
  return (
    <Stack gap="md" align="center" className="w-full max-w-md">
      <Button variant={on ? "outline" : "primary"} onClick={() => setOn(true)} disabled={on}>
        {on ? "Focus is trapped below" : "Open inline panel"}
      </Button>
      {on && (
        <FocusTrap className="w-full rounded-2xl border border-accent bg-surface p-5">
          <Group justify="between" className="mb-3">
            <Text weight="semibold">Rename project</Text>
            <CloseButton aria-label="Close panel" onClick={() => setOn(false)} />
          </Group>
          <Stack gap="sm">
            <Input aria-label="Project name" defaultValue="Kinetic docs" />
            <Group justify="end" gap="sm">
              <Button variant="ghost" size="sm" onClick={() => setOn(false)}>Cancel</Button>
              <Button size="sm" onClick={() => setOn(false)}>Save</Button>
            </Group>
          </Stack>
          <Text size="xs" tone="subtle" className="mt-3">Press Tab: focus cycles inside this panel until you close it.</Text>
        </FocusTrap>
      )}
      <Separator label="or" />
      <Text size="sm" tone="muted" className="text-center">
        Dialogs, sheets and popovers already trap focus. Use FocusTrap for custom panels.
      </Text>
    </Stack>
  );
}

function VisuallyHiddenDemo() {
  return (
    <Stack gap="md" align="center">
      <Group gap="sm">
        {["Bold", "Italic", "Link"].map((x) => (
          <button key={x} type="button" className="grid size-10 place-items-center rounded-xl border border-border bg-surface font-display font-semibold text-foreground hover:bg-surface-raised">
            <span aria-hidden>{x[0]}</span>
            <VisuallyHidden>{x}</VisuallyHidden>
          </button>
        ))}
      </Group>
      <Text size="sm" tone="muted" className="max-w-sm text-center">
        Each button shows a letter but is announced by its full name. Tab to the page top to try a focusable skip link.
      </Text>
      <VisuallyHidden as="a" href="#main" focusable>
        Skip to content
      </VisuallyHidden>
    </Stack>
  );
}


function ChipDemo() {
  const [plan, setPlan] = React.useState(["pro"]);
  const [tags, setTags] = React.useState(["design", "react"]);
  return (
    <Stack gap="lg" className="w-full max-w-lg">
      <Stack gap="xs">
        <Label>Single choice</Label>
        <ChipGroup aria-label="Plan" value={plan} onValueChange={setPlan} allowDeselect={false}>
          {["free", "pro", "team", "enterprise"].map((p) => (
            <Chip key={p} value={p} className="capitalize">{p}</Chip>
          ))}
        </ChipGroup>
      </Stack>
      <Stack gap="xs">
        <Label>Multiple · filled</Label>
        <ChipGroup aria-label="Topics" multiple value={tags} onValueChange={setTags}>
          {["design", "react", "motion", "a11y", "typescript", "testing"].map((t) => (
            <Chip key={t} value={t} variant="filled" size="sm">{t}</Chip>
          ))}
        </ChipGroup>
        <Text size="xs" tone="subtle">{tags.length ? `Following ${tags.join(", ")}` : "No topics yet"}</Text>
      </Stack>
      <Stack gap="xs">
        <Label>Toggle</Label>
        <Group gap="xs">
          <Toggle aria-label="Bold" defaultPressed><span className="font-bold">B</span></Toggle>
          <Toggle aria-label="Italic"><span className="italic">I</span></Toggle>
          <Toggle aria-label="Underline"><span className="underline">U</span></Toggle>
          <Toggle variant="outline" size="sm" className="ml-2">Show grid</Toggle>
        </Group>
      </Stack>
    </Stack>
  );
}

function FieldsetDemo() {
  const [off, setOff] = React.useState(false);
  return (
    <Stack gap="md" className="w-full max-w-md">
      <Group justify="between">
        <Text size="sm" tone="muted">Disable the group</Text>
        <Switch checked={off} onCheckedChange={setOff} aria-label="Disable the fieldset" />
      </Group>
      <Fieldset legend="Billing contact" description="Invoices and receipts go here." disabled={off}>
        <Input aria-label="Full name" defaultValue="Maya Kapoor" />
        <Input aria-label="Email" defaultValue="maya@kinetic.dev" />
        <MaskInput aria-label="Phone" mask={masks.phoneIN} defaultValue="9876543210" />
      </Fieldset>
      <Fieldset legend="Preferences" variant="filled">
        <Group justify="between"><Text size="sm">Product updates</Text><Switch defaultChecked aria-label="Product updates" /></Group>
      </Fieldset>
    </Stack>
  );
}

function MaskDemo() {
  const [raw, setRaw] = React.useState("");
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" className="w-full max-w-2xl">
      {([
        ["Phone (India)", masks.phoneIN],
        ["Card number", masks.card],
        ["Expiry", masks.expiry],
        ["Date", masks.date],
        ["PAN", masks.pan],
        ["Time", masks.time],
      ] as const).map(([label, mask]) => (
        <label key={label} className="flex flex-col gap-1.5 text-sm">
          <span className="text-muted">{label}</span>
          <MaskInput mask={mask} uppercase={mask === masks.pan} onValueChange={label === "Card number" ? (_, r) => setRaw(r) : undefined} />
        </label>
      ))}
      <Text size="xs" tone="subtle" className="sm:col-span-2">Card raw value: <Code>{raw || "—"}</Code></Text>
    </SimpleGrid>
  );
}

function JsonDemo() {
  const [parsed, setParsed] = React.useState<unknown>(null);
  return (
    <Stack gap="sm" className="w-full max-w-xl">
      <label htmlFor="json-config" className="text-sm font-medium">Webhook payload</label>
      <JsonInput id="json-config" defaultValue={'{"event":"invoice.paid","amount":1240,"customer":{"name":"Maya Kapoor","email":"maya@kinetic.dev"}}'} onParsed={setParsed} />
      <Text size="xs" tone="subtle">Parsed keys: {parsed && typeof parsed === "object" ? Object.keys(parsed as object).join(", ") : "—"}</Text>
    </Stack>
  );
}

const places: CascaderOption[] = [
  { value: "in", label: "India", children: [
    { value: "ka", label: "Karnataka", children: [{ value: "blr", label: "Bengaluru" }, { value: "mys", label: "Mysuru" }] },
    { value: "mh", label: "Maharashtra", children: [{ value: "bom", label: "Mumbai" }, { value: "pnq", label: "Pune" }] },
    { value: "tg", label: "Telangana", children: [{ value: "hyd", label: "Hyderabad" }] },
  ] },
  { value: "de", label: "Germany", children: [
    { value: "be", label: "Berlin", children: [{ value: "ber", label: "Berlin" }] },
    { value: "by", label: "Bavaria", children: [{ value: "muc", label: "Munich" }, { value: "nue", label: "Nuremberg" }] },
  ] },
  { value: "us", label: "United States", children: [
    { value: "ca", label: "California", children: [{ value: "sf", label: "San Francisco" }, { value: "la", label: "Los Angeles" }] },
    { value: "ny", label: "New York", children: [{ value: "nyc", label: "New York City" }] },
  ] },
  { value: "jp", label: "Japan", disabled: true },
];

function CascaderDemo() {
  const [path, setPath] = React.useState(["in", "ka", "blr"]);
  return (
    <Stack gap="md" className="w-full max-w-sm">
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-muted">Office location</span>
        <Cascader aria-label="Office location" options={places} value={path} onValueChange={setPath} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-muted">Region (parents selectable)</span>
        <Cascader aria-label="Region" options={places} changeOnSelect size="sm" placeholder="Any region" />
      </label>
      <Text size="xs" tone="subtle">Value: <Code>{JSON.stringify(path)}</Code></Text>
    </Stack>
  );
}

function FileInputDemo() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [avatar, setAvatar] = React.useState<string | null>(null);
  return (
    <Stack gap="lg" className="w-full max-w-md">
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-muted">Resume (PDF, up to 5 MB)</span>
        <FileInput aria-label="Resume" accept=".pdf" maxSize={5 * 1024 * 1024} value={files} onValueChange={setFiles} placeholder="Choose a PDF" />
      </label>
      <Group gap="md">
        <span className="grid size-14 place-items-center overflow-hidden rounded-full border border-border bg-surface-raised text-sm font-semibold text-muted">
          {avatar ? <img src={avatar} alt="" className="size-full object-cover" /> : "MK"}
        </span>
        <FileButton accept="image/*" onFiles={(f) => f[0] && setAvatar(URL.createObjectURL(f[0]))}>
          {({ open }) => <Button variant="outline" size="sm" onClick={open}>Upload photo</Button>}
        </FileButton>
      </Group>
    </Stack>
  );
}

function ColorInputDemo() {
  const [brand, setBrand] = React.useState("#C6F432");
  const [angle, setAngle] = React.useState(135);
  return (
    <div className="grid w-full max-w-3xl items-start gap-8 md:grid-cols-3">
      <Stack gap="sm">
        <Label>ColorInput</Label>
        <ColorInput aria-label="Brand colour" value={brand} onValueChange={setBrand} />
        <div className="h-16 rounded-xl border border-border" style={{ background: `linear-gradient(${angle}deg, ${brand}, transparent)` }} />
      </Stack>
      <Stack gap="sm" align="center">
        <Label>ColorWheel</Label>
        <ColorWheel value={brand} onValueChange={setBrand} size={168} aria-label="Brand colour wheel" />
      </Stack>
      <Stack gap="sm" align="center">
        <Label>AngleSlider</Label>
        <AngleSlider value={angle} onValueChange={setAngle} marks={45} step={5} size={112} aria-label="Gradient angle" />
        <Text size="xs" tone="subtle">Gradient angle</Text>
      </Stack>
    </div>
  );
}

function ToggleDemo() {
  const [grid, setGrid] = React.useState(true);
  return (
    <Stack gap="md" align="center">
      <Group gap="xs" className="rounded-xl border border-border bg-surface p-1.5" role="toolbar" aria-label="Formatting">
        <Toggle aria-label="Bold" defaultPressed><span className="font-bold">B</span></Toggle>
        <Toggle aria-label="Italic"><span className="font-serif italic">I</span></Toggle>
        <Toggle aria-label="Underline"><span className="underline">U</span></Toggle>
        <Toggle aria-label="Strikethrough"><span className="line-through">S</span></Toggle>
      </Group>
      <Group gap="sm">
        <Toggle variant="outline" size="sm" pressed={grid} onPressedChange={setGrid}>Show grid</Toggle>
        <Toggle variant="outline" size="sm">Snap to guides</Toggle>
      </Group>
      <Text size="xs" tone="subtle">Grid is {grid ? "on" : "off"}</Text>
    </Stack>
  );
}

function ColorWheelDemo() {
  const [c, setC] = React.useState("#7C8CFF");
  const [b, setB] = React.useState(1);
  return (
    <Group gap="xl" align="center" justify="center">
      <ColorWheel value={c} onValueChange={setC} brightness={b} aria-label="Accent colour" />
      <Stack gap="sm" className="w-44">
        <div className="h-20 rounded-2xl border border-border" style={{ background: c }} />
        <Code>{c}</Code>
        <Text size="xs" tone="muted">Brightness {Math.round(b * 100)}%</Text>
        <Group gap="xs">
          {[1, 0.8, 0.6].map((v) => (
            <Chip key={v} size="sm" checked={b === v} onCheckedChange={() => setB(v)}>{Math.round(v * 100)}%</Chip>
          ))}
        </Group>
      </Stack>
    </Group>
  );
}

function AngleDemo() {
  const [a, setA] = React.useState(135);
  return (
    <Group gap="xl" align="center" justify="center">
      <AngleSlider value={a} onValueChange={setA} marks={45} size={128} aria-label="Gradient angle" />
      <div className="h-32 w-56 rounded-2xl border border-border" style={{ background: `linear-gradient(${a}deg, var(--kn-accent), #7C8CFF 55%, transparent)` }} />
      <Stack gap="xs">
        <AngleSlider defaultValue={90} step={15} size={64} showValue={false} aria-label="Shadow direction" />
        <Text size="xs" tone="subtle">Step 15°, no label</Text>
      </Stack>
    </Group>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
const icons = {
  bolt: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-6",
  bell: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0",
  mail: "M4 4h16v16H4zM22 6l-10 7L2 6",
  bold: "M6 4h8a4 4 0 010 8H6zM6 12h9a4 4 0 010 8H6z",
  italic: "M19 4h-9M14 20H5M15 4L9 20",
  left: "M3 6h18M3 12h12M3 18h18",
  center: "M3 6h18M6 12h12M3 18h18",
  right: "M3 6h18M9 12h12M3 18h18",
  link: "M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7",
};

function DataListDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-8 md:grid-cols-2">
      <Card className="p-5">
        <Text weight="semibold" className="mb-2">Order #3021</Text>
        <DataList
          items={[
            { label: "Customer", value: <Persona name="Maya Kapoor" subtitle="maya@kinetic.dev" size="sm" /> },
            { label: "Placed", value: "15 Jun 2026, 10:30 AM" },
            { label: "Total", value: <NumberFormatter value={124000} format="currency" currency="INR" locale="en-IN" />, hint: "Incl. 18% GST" },
            { label: "Status", value: <Badge size="sm" dot variant="success">Paid</Badge> },
          ]}
          labelWidth={110}
        />
      </Card>
      <Card className="p-5">
        <Text weight="semibold" className="mb-2">Vertical</Text>
        <DataList orientation="vertical" divided={false} items={[{ label: "Phone", value: "+91 98765 43210" }, { label: "Workspace", value: "kinetic.dev" }, { label: "Plan", value: "Team · 25 seats" }]} />
      </Card>
    </div>
  );
}

function NumberDemo() {
  const rows: [string, React.ReactNode][] = [
    ["Indian grouping", <NumberFormatter key="1" value={1250000} locale="en-IN" />],
    ["Currency (INR)", <NumberFormatter key="2" value={124999.5} format="currency" currency="INR" locale="en-IN" />],
    ["Currency (USD)", <NumberFormatter key="3" value={48210} format="currency" currency="USD" locale="en-US" decimals={0} />],
    ["Compact", <NumberFormatter key="4" value={12480} format="compact" locale="en-US" />],
    ["Percent", <NumberFormatter key="5" value={0.4218} format="percent" decimals={1} locale="en-US" />],
    ["Signed change", <NumberFormatter key="6" value={12.4} signed colored suffix="%" decimals={1} locale="en-US" />],
    ["Negative change", <NumberFormatter key="7" value={-3.1} signed colored suffix="%" decimals={1} locale="en-US" />],
    ["Unit", <NumberFormatter key="8" value={2048} format="unit" unit="kilobyte" locale="en-US" />],
  ];
  return (
    <div className="w-full max-w-md">
      <DataList items={rows.map(([label, value]) => ({ label, value: <span className="font-mono">{value}</span> }))} labelWidth={150} />
    </div>
  );
}

function ImageDemo() {
  const art = (a: string, b: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="100" fill="url(#g)"/><circle cx="118" cy="30" r="14" fill="#fff" fill-opacity=".5"/><path d="M0 100L52 46l30 30 22-18 56 42z" fill="#0b0b0c" fill-opacity=".35"/></svg>`)}`;
  return (
    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" className="w-full max-w-3xl">
      <Image src={art("#C6F432", "#1d3b12")} alt="Hills at dawn" ratio={16 / 10} caption="Ratio 16:10 with caption" />
      <Image src="/does-not-exist.jpg" alt="Missing photo" ratio={16 / 10} caption="Broken src shows the fallback" />
      <Image src={null} alt="Team photo" ratio={16 / 10} radius="lg" fallback={<Text size="sm" tone="subtle">No photo yet</Text>} caption="Custom fallback" />
    </SimpleGrid>
  );
}

function IndicatorDemo() {
  return (
    <Group gap="xl" justify="center">
      <Indicator label={3} srLabel="3 unread"><button type="button" aria-label="Notifications" className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-muted [&_svg]:size-5"><Icon d={icons.bell} /></button></Indicator>
      <Indicator label={128} max={99} tone="accent"><button type="button" aria-label="Inbox" className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-muted [&_svg]:size-5"><Icon d={icons.mail} /></button></Indicator>
      <Indicator tone="success" position="bottom-end" inset processing srLabel="Online"><Avatar alt="Maya Kapoor" size="lg" /></Indicator>
      <Indicator label="New" tone="info"><Badge variant="outline">Changelog</Badge></Indicator>
    </Group>
  );
}

function PersonaDemo() {
  return (
    <Card className="w-full max-w-md divide-y divide-border p-2">
      {[
        { name: "Maya Kapoor", subtitle: "Design lead · maya@kinetic.dev", status: "online" as const, aside: <Badge size="sm">Owner</Badge> },
        { name: "Rohan Joshi", subtitle: "Engineer", meta: "Last active 2h ago", status: "away" as const, aside: <Button size="sm" variant="ghost">Message</Button> },
        { name: "Kemi Okafor", subtitle: "Product", status: "busy" as const },
      ].map((p) => (
        <Persona key={p.name} {...p} className="px-3 py-3" />
      ))}
    </Card>
  );
}

function SpoilerDemo() {
  return (
    <Card className="w-full max-w-lg p-5">
      <Text weight="semibold" className="mb-2">Release 0.5.0</Text>
      <Spoiler maxHeight={96}>
        <Text size="sm" tone="muted" className="space-y-3">
          <span className="block">DataTable gains column resizing, reordering, pinning and hiding, with every action available from the keyboard and saved under a storage key.</span>
          <span className="block">New date tools: a date-time picker, relative ranges like "last week" with date math, and a pie chart. Emotion users get a typed theme and provider.</span>
          <span className="block">Every native form control was replaced with a Kinetic component, and dialogs no longer jump from the corner while they animate.</span>
        </Text>
      </Spoiler>
    </Card>
  );
}

function ThemeIconDemo() {
  return (
    <Stack gap="lg" align="center">
      <Group gap="md">
        {(["soft", "solid", "outline", "gradient"] as const).map((v) => (
          <ThemeIcon key={v} variant={v} size="lg"><Icon d={icons.bolt} /></ThemeIcon>
        ))}
      </Group>
      <Group gap="md">
        {(["accent", "success", "warning", "danger", "info", "neutral"] as const).map((t) => (
          <ThemeIcon key={t} tone={t} radius="full"><Icon d={icons.shield} /></ThemeIcon>
        ))}
      </Group>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" className="w-full max-w-2xl">
        {[["Fast", icons.bolt, "Spring physics, 60fps."], ["Safe", icons.shield, "WCAG AA by default."], ["Measured", icons.chart, "Charts with zero deps."]].map(([t, d, c]) => (
          <Card key={t} className="flex flex-col gap-3 p-4">
            <ThemeIcon variant="gradient"><Icon d={d!} /></ThemeIcon>
            <Text weight="semibold">{t}</Text>
            <Text size="sm" tone="muted">{c}</Text>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
}

function SwatchDemo() {
  const colors = ["#C6F432", "#7C8CFF", "#F4A86A", "#F0A3D0", "#6EE7A0", "#FBBF5A", "#FF8A8A", "#F4F4F5", "#1C1F23"];
  const [pick, setPick] = React.useState(colors[1]!);
  return (
    <Stack gap="md" align="center">
      <Group gap="sm">{colors.map((c) => <ColorSwatch key={c} color={c} checked={pick === c} onClick={() => setPick(c)} />)}</Group>
      <Group gap="sm">{colors.slice(0, 5).map((c) => <ColorSwatch key={c} color={c} size={40} radius="md" />)}</Group>
      <Text size="sm" tone="muted">Selected <Code>{pick}</Code></Text>
    </Stack>
  );
}

function OverflowDemo() {
  const people = ["Maya Kapoor", "Rohan Joshi", "Kemi Okafor", "Lena Fischer", "Arjun Rao", "Sam Okafor", "Noor Haddad", "Kenji Sato", "Ines Moreau"];
  const tags = ["design", "react", "motion", "a11y", "typescript", "testing", "tailwind", "radix", "figma", "docs"];
  return (
    <Stack gap="lg" className="w-full max-w-xl">
      <Text size="xs" tone="subtle">Resize the window: items that don't fit fold into +N.</Text>
      <div className="resize-x overflow-hidden rounded-xl border border-dashed border-border-strong p-3" style={{ minWidth: 180, width: 420 }}>
        <OverflowList items={tags} renderItem={(t) => <Badge variant="outline">{t}</Badge>} />
      </div>
      <OverflowList items={people} gap={8} renderItem={(p) => <Badge variant="soft">{p}</Badge>} />
    </Stack>
  );
}

function BurgerDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack gap="md" align="center">
      <Group gap="lg">
        <Burger opened={open} onToggle={setOpen} />
        <Burger opened={open} onToggle={setOpen} size="lg" lineSize={3} />
        <Burger opened={open} onToggle={setOpen} size="sm" />
      </Group>
      <Text size="sm" tone="muted">Menu is {open ? "open" : "closed"}</Text>
    </Stack>
  );
}

function DownloadDemo() {
  const rows = [["Invoice", "Customer", "Amount"], ["INV-1040", "Maya Kapoor", "1240.00"], ["INV-1041", "Rohan Joshi", "860.00"]];
  return (
    <Group gap="sm" justify="center">
      <DownloadTrigger asChild data={rows.map((r) => r.join(",")).join("\n")} fileName="invoices.csv" mimeType="text/csv" onDownloaded={(f) => toast.success(`${f} downloaded`)}>
        <Button>Export CSV</Button>
      </DownloadTrigger>
      <DownloadTrigger asChild data={() => ({ exportedAt: "2026-06-15T10:30:00+05:30", invoices: rows.slice(1) })} fileName="invoices.json" onDownloaded={(f) => toast.success(`${f} downloaded`)}>
        <Button variant="outline">Export JSON</Button>
      </DownloadTrigger>
    </Group>
  );
}

function AffixDemo() {
  const [on, setOn] = React.useState(false);
  return (
    <Stack gap="md" align="center">
      <Switch checked={on} onCheckedChange={setOn} aria-label="Show the affixed button" />
      <Text size="sm" tone="muted">{on ? "A help button is pinned to the bottom-right of the window." : "Turn on to pin a help button to the corner."}</Text>
      {on && (
        <Affix>
          <Button className="rounded-full shadow-overlay" onClick={() => toast("Need help? Chat with us.")}>Help</Button>
        </Affix>
      )}
    </Stack>
  );
}

function FloatingWindowDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack gap="md" align="center">
      <Button onClick={() => setOpen(true)} disabled={open}>Open inspector</Button>
      <Text size="sm" tone="muted" className="max-w-sm text-center">Drag the title bar, or focus it and use the arrow keys. It stays inside the window.</Text>
      <FloatingWindow open={open} onOpenChange={setOpen} title="Inspector" width={300}>
        <DataList size="sm" labelWidth={90} items={[{ label: "Element", value: <Code>Button</Code> }, { label: "Variant", value: "primary" }, { label: "Size", value: "md · 44px" }, { label: "Contrast", value: "12.8 : 1" }]} />
      </FloatingWindow>
    </Stack>
  );
}

function LoadingOverlayDemo() {
  const [busy, setBusy] = React.useState(false);
  return (
    <Stack gap="md" className="w-full max-w-md">
      <LoadingOverlay visible={busy} label="Saving profile" className="rounded-2xl">
        <Card className="flex flex-col gap-3 p-5">
          <Input aria-label="Name" defaultValue="Maya Kapoor" />
          <Input aria-label="Email" defaultValue="maya@kinetic.dev" />
          <Button onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1600); }}>Save</Button>
        </Card>
      </LoadingOverlay>
    </Stack>
  );
}

function ScrollerDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Scroller aria-label="Categories" snap>
        {["All", "Design", "Engineering", "Product", "Marketing", "Sales", "Support", "Finance", "People", "Legal", "Security", "Data"].map((c, i) => (
          <Chip key={c} defaultChecked={i === 0}>{c}</Chip>
        ))}
      </Scroller>
    </div>
  );
}

function ToolbarDemo() {
  return (
    <Stack gap="md" align="center">
      <Toolbar aria-label="Text formatting">
        <ToolbarToggleGroup type="multiple" aria-label="Style" defaultValue={["bold"]} className="flex gap-1">
          <ToolbarToggleItem value="bold" aria-label="Bold"><Icon d={icons.bold} /></ToolbarToggleItem>
          <ToolbarToggleItem value="italic" aria-label="Italic"><Icon d={icons.italic} /></ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarSeparator />
        <ToolbarToggleGroup type="single" aria-label="Alignment" defaultValue="left" className="flex gap-1">
          <ToolbarToggleItem value="left" aria-label="Align left"><Icon d={icons.left} /></ToolbarToggleItem>
          <ToolbarToggleItem value="center" aria-label="Align centre"><Icon d={icons.center} /></ToolbarToggleItem>
          <ToolbarToggleItem value="right" aria-label="Align right"><Icon d={icons.right} /></ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarSeparator />
        <ToolbarButton aria-label="Insert link"><Icon d={icons.link} /></ToolbarButton>
        <ToolbarButton className="ml-1 bg-accent px-3 text-accent-foreground hover:bg-accent hover:text-accent-foreground">Share</ToolbarButton>
      </Toolbar>
      <Text size="xs" tone="subtle">One Tab stop. Arrow keys move between controls.</Text>
    </Stack>
  );
}

export const essentialDemos: Record<string, () => React.ReactNode> = {
  layout: () => <LayoutDemo />,
  typography: () => <TypographyDemo />,
  table: () => <TableDemo />,
  "focus-trap": () => <FocusTrapDemo />,
  "visually-hidden": () => <VisuallyHiddenDemo />,
  chip: () => <ChipDemo />,
  toggle: () => <ToggleDemo />,
  fieldset: () => <FieldsetDemo />,
  "mask-input": () => <MaskDemo />,
  "json-input": () => <JsonDemo />,
  cascader: () => <CascaderDemo />,
  "file-input": () => <FileInputDemo />,
  "color-input": () => <ColorInputDemo />,
  "color-wheel": () => <ColorWheelDemo />,
  "angle-slider": () => <AngleDemo />,
  "data-list": () => <DataListDemo />,
  "number-formatter": () => <NumberDemo />,
  image: () => <ImageDemo />,
  indicator: () => <IndicatorDemo />,
  persona: () => <PersonaDemo />,
  spoiler: () => <SpoilerDemo />,
  "theme-icon": () => <ThemeIconDemo />,
  "color-swatch": () => <SwatchDemo />,
  "overflow-list": () => <OverflowDemo />,
  burger: () => <BurgerDemo />,
  "download-trigger": () => <DownloadDemo />,
  affix: () => <AffixDemo />,
  "floating-window": () => <FloatingWindowDemo />,
  "loading-overlay": () => <LoadingOverlayDemo />,
  scroller: () => <ScrollerDemo />,
  toolbar: () => <ToolbarDemo />,
};
