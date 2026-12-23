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
};
