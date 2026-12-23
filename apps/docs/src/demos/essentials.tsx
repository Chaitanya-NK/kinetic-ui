"use client";

import * as React from "react";
import {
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

export const essentialDemos: Record<string, () => React.ReactNode> = {
  layout: () => <LayoutDemo />,
  typography: () => <TypographyDemo />,
  table: () => <TableDemo />,
  "focus-trap": () => <FocusTrapDemo />,
  "visually-hidden": () => <VisuallyHiddenDemo />,
};
