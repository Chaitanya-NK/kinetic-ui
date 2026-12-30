# Changelog

All packages (`@kineticui/core`, `icons`, `motion`, `ui`, `blocks`, `cli`, `mcp`, `create-app`) share one version number.

## [0.9.0] - 2026-12-30

shadcn/ui-compatible composable APIs. Code written for shadcn/ui's parts now moves over with an import change. Every existing all-in-one API works exactly as before.

### Added
- `Select` parts: leave out `options` and `Select` is the composable root, with `SelectTrigger` (`size="sm" | "default"`), `SelectValue`, `SelectContent`, `SelectItem` (any children: avatars, colour dots, badges), `SelectGroup`, `SelectLabel`, `SelectSeparator` and the scroll buttons. The trigger has `role="combobox"` and items `role="option"`; typeahead and arrow keys work.
- `Field` parts, with no form library needed and no hooks, so they render on the server: `FieldLabel` (also wraps a choice card), `FieldDescription`, `FieldError` (children or an `errors` array, de-duplicated, nothing rendered when empty), `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator`. `Field` takes `orientation` and `data-invalid`; `aria-invalid` on Input, Textarea and SelectTrigger gives the red border.
- `Tooltip` parts: leave out `content` and `Tooltip` is the composable root, with `TooltipTrigger`, `TooltipContent` and an optional `TooltipProvider` for the delay. A `Kbd` inside the content restyles for the dark surface.
- `Sidebar` parts: inside a `SidebarProvider`, `Sidebar` is shadcn/ui's composable sidebar (`side`, `variant`, `collapsible="offcanvas" | "icon" | "none"`) with `useSidebar()`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup` (+ label, action, content), `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton` (`isActive`, `tooltip` when collapsed, `asChild`), `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSkeleton`, `SidebarMenuSub` (+ item, button), `SidebarInput` and `SidebarSeparator`. The state is kept in the `sidebar_state` cookie, Ctrl/⌘ + B toggles it, and below 768px it opens as a sheet that keeps focus inside. It follows right-to-left layouts.
- `AlertDialog` parts: `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction` and `AlertDialogCancel` (both take your own Button with `asChild`). `ConfirmDialog` is unchanged.
- `Sheet` parts: `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose`; `SheetContent` adds `side="top"` and `showCloseButton`.
- `Command` parts (cmdk): `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`, `CommandShortcut`, with locale defaults for the placeholder and empty text.
- `InputGroup` parts: `InputGroup`, `InputGroupAddon` (`align="inline-start" | "inline-end" | "block-start" | "block-end"`), `InputGroupInput`, `InputGroupTextarea`, `InputGroupButton`, `InputGroupText`.
- `RadioGroupItem`: the bare radio button, as in shadcn/ui.
- Density: `<ThemeProvider density="compact">`, or `data-kn-density="compact"` on any element, makes medium controls 36px instead of 44px and tightens menu items, options, tabs and table cells. Controls read `--kn-control-h`.
- shadcn/ui variant names: Button `variant="default"` (primary) and a new `neutral` variant (shadcn's secondary), sizes `default`, `icon-xs` and `icon-lg`; Badge `default`, `secondary` and `destructive`. Avatar `size="xs"` (24px).
- `@kineticui/core/shadcn-compat.css`: maps shadcn/ui's colour names (`muted-foreground`, `primary`, `secondary`, `destructive`, `popover`, `card`, `input`, `sidebar-*`, `chart-1` to `chart-5`) to Kinetic's tokens.
- Docs: a "Coming from shadcn/ui" section with a live example on the Select, Input, Tooltip, Sidebar, AlertDialog, Dialog, Command, InputGroup, Button and Badge pages; new Command and InputGroup pages; density and colour-name sections in the docs; an updated shadcn/ui migration guide.
- Tests: keyboard tests for the new parts (Select typeahead and arrows, Tooltip on focus, Sidebar Ctrl/⌘ + B and its cookie, the focus trap in the phone sheet, Field errors, AlertDialog, Command filtering) and axe checks on every "Coming from shadcn/ui" section.

### Changed
- The `CommandPalette` item type is now `CommandPaletteItem`. Importing it as the type `CommandItem` still compiles, but is deprecated, because `CommandItem` is now the cmdk part.

## [0.8.0] - 2026-12-28

### Added
- `npm create @kineticui/app`: a new package, `@kineticui/create-app`, that sets up a Next.js or Vite app with Kinetic UI, Tailwind CSS v4, ThemeProvider, LocaleProvider, Toaster, the Kinetic fonts and `.mcp.json`, optionally starting from one of the 7 templates. Works with npm, pnpm, yarn and bun on Node 20 and later.
- Props playground on 245 component pages: controls generated from each component's prop types (switches, segmented controls, selects, numbers, text), a live preview, and the matching code to copy. Reset returns to the defaults.
- Recipes: ten complete, one-file patterns with live demos at /docs/recipes (a validated form, a settings page, sign-in, a data table backed by an API, theme and accent toggle, a command menu, delete with undo, a multi-step form, file upload with progress, confirming destructive actions).
- Migration guides from shadcn/ui, MUI and Mantine: a component map, prop changes, theme tokens and a worked example for each.
- API reference version switcher: see any component's props as of any release since 0.1.0, with props that changed or were removed later marked, and a version history of props added, changed and removed alongside the changelog lines about it.
- Site search covers every prop (jumping to its row in the API reference), every icon, the recipes and the guides.
- `CommandPalette`: `onQueryChange` and `filter={false}` to show your own results (a large index or a server search), and `description` on items for a second line.
- CONTRIBUTING.md: setup, repo layout, adding a component, the rules every component follows, and the checks.
- CI: the starters are created and built on Node 20 and 22, and a coverage job measures line coverage of each package's source from the browser tests (`npm run coverage`): `@kineticui/ui` 75.4%, `motion` 81.7%, `core` 89.8%. CI fails if `ui` drops below 70%.

### Fixed
- TimePicker: no longer selects a value half way through scrolling a wheel into place, which could happen on slow devices.
- Select uses its placeholder as its accessible name when it has no label, and Combobox does the same.

## [0.7.0] - 2026-12-28

### Added
- `LocaleProvider` and `useLocale()` in `@kineticui/ui`: set `locale` (and optional `messages`, `currency`, `timeZone`, `dir`) once and components follow it. About 70 built-in strings (placeholders, close and pagination buttons, DataTable menus and counts, Calendar, Carousel, TimePicker and more) are translatable plain strings with `{name}` placeholders; missing keys fall back to English. `useLocale()` gives `t`, `formatNumber`, `formatCurrency`, `formatDate`, `firstDayOfWeek` and `hour12`. `defaultMessages` and `localeDirection` are exported.
- `@kineticui/ui/locales`: ready-made strings for English, Hindi, Arabic, German and Japanese, each tree-shaken on its own.
- Calendar, DatePicker, DateRangePicker and DateTimePicker follow the locale's month and weekday names, digits and first day of the week; TimePicker and DateTimePicker choose 12- or 24-hour time from it.
- Right-to-left support: components mirror inside `dir="rtl"` with no other setup. `DirectionProvider` covers a right-to-left section of a page; Radix-based components follow `<html dir>` without it, and popovers, dialogs and tooltips follow the provider.
- Directional icons (left/right arrows and chevrons, undo, redo, reply, forward) carry `data-kn-flip` and mirror in right-to-left layouts.
- `ThemeProvider` honours the OS reduce-motion setting: a new `reducedMotion` prop (`"user"` by default, or `"always"`/`"never"`) sets Motion's behaviour, and `@kineticui/core/styles.css` ends CSS animations at once for people who ask for less motion. Spinners and anything marked `data-kn-motion="essential"` keep turning, slowly.
- `Sheet` gains `side="start"` and `side="end"` (the new default, the same as `right` in left-to-right layouts).
- `@kineticui/core`: `getDirection`, `isRtl`, `arrowIntent`, `logicalKey`, `scrollStart`, `scrollToStart`, `inlineOffset` and `useDirection`.
- Docs: "Languages & RTL" and "Accessibility" guides, a per-component accessibility report, a five-language demo, and an RTL toggle on every component preview.
- CI: 78 keyboard, focus and state tests for 32 components (in left-to-right, right-to-left and five locales), a check that every demo holds still with reduced motion, and `npm run check:rtl`, which keeps styles on logical properties.

### Changed
- Styles use logical properties throughout (`ms-`/`me-`, `ps-`/`pe-`, `inset-s-`/`inset-e-`, `rounded-ss-`, `text-start`…), 485 classes in all. They render the same in left-to-right layouts. Charts, code, media timelines and drawing canvases stay left to right on purpose.
- Arrow keys follow the reading direction in Calendar, TreeView, TreeSelect, Cascader, SegmentedControl, Toolbar, Chip, Kanban, SortableList, Carousel, Lightbox, Stories, Tour and What's new; DataTable column resizing and the Resizable panels do too. Carousel, Scroller, Resizable and DataTable (pinned columns, column drag) measure from the inline start.
- Code blocks, editors, logs, terminals, JSON views and one-time-code inputs are always left to right.
- `DropdownMenu` and `ContextMenu` are now function components (same props) so they can pass the direction to Radix.

### Fixed
- SegmentedControl: arrow keys, Home and End move and select, and the group is a single tab stop.
- TreeView: the tree item itself takes focus (with `aria-level`), and an empty `selected` no longer leaves the tree with no tab stop.
- Calendar: keyboard focus starts on the selected day; Home/End, PageUp/PageDown and Shift+PageUp/PageDown work; the grid keeps a tab stop after the month buttons change the view, and is labelled with its month.
- DataTable: rows with `onRowClick` can be reached with Tab and opened with Enter.
- CommandPalette: focus returns to whatever opened it.
- Combobox: exposed as a combobox with its label, and its search box is labelled.
- SplitCompare: the divider has an accessible name. Donut chart slices show a focus outline.

### Upgrading from 0.6
- Copied components: `npx @kineticui/cli diff` will show changes in most files, because classes moved to logical properties. `kinetic update` merges them with your edits.
- Your own styles render the same; switch them to logical utilities when you add right-to-left support (see /docs/i18n).
- If an animation must keep running for people who ask for less motion (a loading indicator of your own), add `data-kn-motion="essential"` to it.

## [0.6.0] - 2026-12-27

### Added
- 2,081 Kinetic icons, up from 348: 906 drawn icons (558 new) across 27 categories, including new household, food and drink, health, education and science, sports and games, and tools sets, plus 1,175 variants that add a badge (plus, minus, x, check, alert, clock, lock, search, star, heart, up, down, cog, notification dot) to a drawn icon, such as `FolderLockIcon` or `UserClockIcon`. The badge sits in a circle cut out of the icon, so the two never collide. Each icon is still its own tree-shakeable component; one costs about 0.5 KB.
- `iconCategories`, `iconCategoryList`, `iconVariants` and `iconBadges` exports, and `<Icon name>` renders variants too. `<Icon name>` no longer uses a hook, so it works in server components.
- `@kineticui/icons/iconify`: `<Icon icon="tabler:rocket" />` renders any of the 200,000+ open-source icons on Iconify, and `<BrandIcon name="github" />` any of 3,700+ Simple Icons brand logos. Requests are batched per set and cached; `addCollection`, `addIcon` and `loadIcons` register data up front for server rendering and offline use, and `IconifyProvider` points at a self-hosted API. 1.8 KB gzipped.
- Brand logos: `<BrandIcon name="aws-s3" variant="color" />` knows 439 catalogued brands in 15 categories, including about 65 AWS services, Google Cloud, Azure and Microsoft 365 products, Atlassian (Jira, Confluence, Bitbucket), GitHub, GitLab, Jenkins and the rest of the DevOps toolchain, Slack, Mattermost, Teams, Messenger, Instagram, Facebook, databases, AI, payments and more. `variant="mono"` (default) takes the text colour (Simple Icons, CC0); `variant="color"` shows the brand's colours (SVG Logos, CC0). Any other Simple Icons slug works too. `brandCatalog`, `brandCategoryList` and `resolveBrandIcon` are exported, and `@kineticui/icons/brands` gives the catalog to server code. The catalog is built from `scripts/icons/brands.txt` with `npm run brands`, which checks every id.
- CLI: `kinetic icons add brand:aws-s3 brand-color:jira` copies brand logos by name, like any other icon.
- CLI: `kinetic icons add tabler:rocket simple-icons:github` copies icons into `components/kinetic/icons` as React components, with an index and a `LICENSES.md` naming each set's licence; `kinetic icons search <word>` (with `--set`) and `kinetic icons list`. Installed `@iconify-json/<set>` packages are read before the network.
- Docs: an icon gallery with categories, a variants toggle and paged rendering, and a new "Every icon, every brand" page with live Iconify search, a set comparison and a brand wall.
- CI: `npm run check:icons` renders every Kinetic icon against the ~9,400 Lucide and Tabler drawings and fails on a near copy, and generated icon sources must match their drawings.

### Changed
- Every icon is drawn by us. An audit found that 176 of the previous 348 icons closely matched Lucide (a few, Tabler), so they are redrawn in a Kinetic house style: softer 3.5-radius frames, slightly smaller rings, a file with a scooped corner, a rounded-tab folder. Icon names and components are unchanged, but those icons look different. Versions up to 0.5.1 included those Lucide-derived drawings without Lucide's ISC notice.
- Icons are now defined in `scripts/icons/defs/` (one file per category) and generated with `npm run icons`.

## [0.5.1] - 2026-12-23

### Changed
- Much smaller bundles: `@kineticui/ui`, `@kineticui/motion` and `@kineticui/blocks` now ship one ES module per component instead of a single file, so bundlers keep only what you import. Importing `Button` alone goes from 133 KB to 11 KB gzipped; a typical form from 143 KB to 91 KB; a dashboard from 144 KB to 97 KB. Exports are unchanged.
- `@kineticui/icons`: each icon is now its own tree-shakeable constant, so one icon costs 0.5 KB instead of the whole 16 KB set. `iconPaths`, `iconNames` and `Icon` are unchanged and only cost their size when used.
- Docs and package descriptions no longer imply Kinetic is Next.js-only. A new Frameworks section shows setup for Next.js, Vite, React Router, Astro and TanStack Start.

### Fixed
- Unused imports in 22 component files broke TypeScript in strict projects (such as Vite's starter) after `kinetic add`. The packages now typecheck with `noUnusedLocals` and `noUnusedParameters`.

### Added
- CI checks: bundle-size budgets for typical imports (`npm run size`), and loading every package in plain Node ESM with a server render (`npm run check:esm`).

## [0.5.0] - 2026-12-23

### Added
- `DataTable` columns can be resized (drag the edge, or arrow keys on the handle; double-click resets), reordered (drag a header), pinned left or right (sticky while scrolling sideways, with `lockPin` for columns that must stay put) and hidden. New `columnMenu` adds a ⋯ menu per header for sorting, pinning, moving and hiding, so every drag action also works from the keyboard. Column layout can be controlled (`columnState`, `onColumnStateChange`) or saved in localStorage with `storageKey`. Column options: `minWidth`, `maxWidth`, `resizable`, `reorderable`, `pin`, `lockPin`, `hidden`, `hideable`, `label`.
- `DataTable` infinite scroll: `pagination="infinite"` with `onLoadMore` and `hasMore` (or reveal already-loaded rows in batches), plus `maxHeight` for a sticky header. `pagination="none"` shows every row. `toolbar` can be a function that receives the column API.
- `cells`: ready-made table cells for links, images with a full-size preview, popups, dates (relative, date, time), change history with a timeline popover, status badges and tags. New Data Cells docs page.
- `TransferList`: two lists side by side to move items across, filter, and drag the chosen ones into order. Items can be `locked` to the chosen side. Full keyboard support: Space selects, Enter moves, Alt+Arrow reorders.
- `ColumnChooser`: a Columns button that opens a transfer list in a dialog to pick and order columns. Add it to a DataTable with `columnChooser` (saved with the table's `storageKey`), or use it on its own with `columns` and `storageKey`. `readSavedColumns` reads a saved choice.
- `DateTimePicker`: a calendar and time wheels in one popover, with quick picks (Now, In 1 hour, Tomorrow 9 AM, Next Monday), 12- or 24-hour clocks, minute steps and disabled days.
- `RelativeDateRangePicker`: quick-selects (Last 15 minutes … This year, including Yesterday and Last week), From and To fields that take date math like `now-1d/d` and `now/w`, and a calendar for fixed dates. The value keeps the expressions so saved views stay relative.
- `parseRelativeDate`, `resolveRelativeRange`, `describeRelativeDate` and `relativePresets`: Grafana/Elasticsearch-style date math (`now-7d`, `now/M`, `now-1w/w`, `2026-06-01||+1M/d`) with no date library. Covered by new unit tests.
- `PieChart`: a pie (or donut, with `innerRadius`) with hover and keyboard tooltips, slice pull-out, percentage labels, a legend and `onSliceClick`.
- `InfiniteScroll` and `useInfiniteScroll`: load more as people scroll, with loading, end and error states, retry, and a Load more button for keyboard users.

- Emotion theming: `@kineticui/core/emotion` exports `KineticEmotionProvider`, a typed `kineticTheme` (colours, fonts, sizes, radii, spacing, shadows, easings, media queries) for the `css` prop and `styled`, `createKineticTheme()` to extend it, `useKineticTheme()` and `kn()`. Colours are CSS variables, so dark/light mode, accents and named themes apply to Emotion styles with no re-render. `@emotion/react` is an optional peer dependency. New "Emotion theming" docs page, including an App Router style registry.

- Saffron theme (`data-theme="saffron"`): crisp white cards on a cool-grey canvas with a confident orange accent and white button labels. Every text colour meets 4.5:1 on every surface. Presets can now carry hand-tuned `overrides` on top of the tokens derived from their seed, and the theme editor and homepage preview apply them.

- `Select`: `size` (`xs` 28px, `sm` 36px, `md` 44px) and `variant="ghost"` for selects embedded in toolbars, table rows and other controls.
- `ColorPickerPopover`: a colour swatch button that opens the `ColorPicker` in a popover, as a drop-in for `<input type="color">`.
- `DatePicker`: `id` and `aria-label` props.

- Layout primitives: `Container`, `Stack`, `Group`, `SimpleGrid` (responsive columns or minimum child width), `Center`, `AspectRatio` and `Spacer`, on one spacing scale.
- Typography: `Title` (h1–h6, with `size` to restyle without breaking the outline), `Text`, `Anchor`, `Code`, `Mark`, `Highlight`, `Blockquote`, `List`/`ListItem`, and `Typography` to style plain HTML from Markdown or a CMS.
- `Table`: a styled static table (striped, hover, borders, sticky header, density, `data` shortcut). DataTable remains the interactive one.
- Inputs:
  - `Chip` and `ChipGroup` (single choice like radios, or multiple), and `Toggle` (a single pressed/unpressed button).
  - `Fieldset`.
  - `MaskInput`, with `applyMask` and ready-made `masks` for phone, card, expiry, date, time, PIN and PAN. A backslash escapes literal characters.
  - `JsonInput`: validates as you type, formats on blur, Tab indents.
  - `Cascader`: nested options in side-by-side columns with full keyboard support.
  - `FileInput` and `FileButton`.
  - `ColorInput` (a hex field with a picker), `ColorWheel` and `AngleSlider`.
- Display:
  - `DataList`, `NumberFormatter` with `formatNumber` (currency, percent, compact, units, Indian grouping, signed and coloured changes), and `Image` (loading shimmer, fallback, ratio, caption).
  - `Indicator`, `Persona`, `Spoiler`, `ThemeIcon`, `ColorSwatch` and `OverflowList`.
- Overlays and utilities:
  - `Affix`, `FloatingWindow` (drag or arrow keys, kept inside the viewport, minimisable) and `LoadingOverlay`.
  - `Scroller`, `Toolbar` (WAI-ARIA roving focus), `Burger`, and `DownloadTrigger` with `downloadFile`.
- `FocusTrap` and `VisuallyHidden` (with a focusable mode for skip links).
- `Separator` takes a `label` (for example "or"), and `CloseButton` joins Button.

- Docs site: a "New in" section on the homepage highlighting this release, the themes count read from the presets (now 7), and the Emotion guide linked from the theming docs.

### Changed
- No native form controls are left anywhere in the library, blocks, templates or docs. Everything now uses Kinetic components:
  - `FilterBuilder`: the field, operator, value and AND/OR menus are Kinetic `Select`s, and date values use `DatePicker`. Number values are a text field with a numeric keyboard instead of a native number spinner.
  - `CurrencyInput`, `FeatureVoting` and the Admin Users block use `Select`.
  - The Notification Preferences block's quiet hours use half-hour `Select`s instead of native time inputs.
  - `VersionHistory`, `ProgressSteps` and `MarkdownEditor` use `Checkbox`.
  - `ShareSheet` access options use `RadioGroup` and `RadioCard`.
  - `ImageCropper`, `FontPicker` and the `VideoPlayer` volume use `Slider`.
  - `GradientPicker` and the theme editor use `ColorPickerPopover`.
  - Hidden file inputs behind upload buttons and Rating's screen-reader-only radios stay, because they are invisible and needed for the file picker and accessibility.

### Fixed
- `Dialog`, `AlertDialog`, `WhatsNew` and everything built on them (like `ColumnChooser`) no longer appear in the top-left corner while they open and close. The animation used `transform: translate(-50%, -50%)` on top of Tailwind v4's `-translate-1/2` classes (the `translate` property), so the centring was applied twice until the animation ended. The keyframes now only scale and nudge.
- `Tour`: steps placed above, to the left of their target, or centred no longer start off-position. Motion's `y` animation was replacing the inline `transform` that placed them, so they now use the `translate` property.
- `Masonry`: items no longer vanish when the column count changes after the first layout, and with reduced motion they appear immediately instead of fading in. An inline `columns` prop no longer reconnects the resize observer on every render.
- `Calendar` no longer causes a hydration mismatch when the server and the visitor disagree on today's date (different time zone or clock). Without an explicit month it now settles on the current month after mount.
- `Calendar` ranges ending late in the day (such as 23:59) showed the last day with low-contrast text. `aria-selected` moved from the day button to its grid cell, where it's allowed.

## [0.4.0] — 2026-11-18

### Added
- CLI: `kinetic diff` shows what changed upstream since you added a component, and `kinetic update` pulls fixes in with a three-way merge that keeps your edits. Lines changed on both sides get git-style conflict markers. `add` and `update` now keep install records in `.kinetic/` (commit it). New "Updating components" docs page.
- Agent Skill for Claude and Cursor, generated from the registry (`skills/kinetic-ui`). Install it with `npx @kineticui/cli skill`, or download the zip for the Claude app from the AI tools page.

- Figma kit: a plugin (`figma/`) that builds variables with dark and light modes, text styles, all 348 icons and the core components as variant sets, generated from the same tokens and icons as the code. Download it from the new Figma kit docs page.
- Homepage: a "Fits your workflow" section for the Figma kit, Agent Skill, MCP server, `kinetic update` and the CI accessibility checks.
- Tests in CI: axe accessibility checks (WCAG 2.1 AA) and visual snapshots for every demo, block and template, plus a workflow that records new baselines and opens a pull request.

### Fixed
- Accessibility fixes found by the new checks, across about 50 components and blocks: progress bars and sliders now have names; selects, combobox and tree-select are labelled properly; the calendar is a valid grid; text effects (Blur Text, Kinetic Type, Text Scramble) expose their text without ARIA misuse; label and visible text now match on story rings, votes, comment pins, phone input and more; scrollable code blocks, carousels and scroll areas can be reached by keyboard; the marquee's duplicate copy is inert; lists and definition lists are well formed; low-contrast text fixed in code blocks, logs, Gantt, Treemap, receipts and the light theme's subtle text.
- `SegmentedControl` options take an `ariaLabel` for icon-only segments.
- `TerminalContact` skips its typing intro for people who prefer reduced motion.
- `font-display` now works outside the docs site: core styles define it (Space Grotesk when loaded, else the system font).

## [0.3.0] — 2026-11-17

### Added
- Signature components: `DynamicIsland` (with `islandMusic`, `islandTimer`, `islandUpload`, `islandCall` and `islandThinking` presets), `MorphSurface` (a pill that morphs into a panel and back), `useThemeRipple` / `ThemeRippleButton` (theme changes spread out from the pointer using View Transitions), and UI sounds (`SoundProvider`, `useSound`, `playSound`, `SoundToggle`: synthesised with WebAudio, no audio files, off by default).
- Playful components: `HoloCard` (holographic foil with rainbow, sparkle and line patterns), `Ticket` (perforated QR stub you drag to tear off), `GravityBox` / `GravityPill` (tags that tumble and stack with physics; drag and throw), `Stories` / `StoryPlayer` / `StoryRing` (story rings and a player with tap, hold-to-pause and a cube turn between people) and `ReceiptPrinter` (a receipt that prints line by line, totals worked out, then tears off). New Playful category in the docs.
- `NodeEditor`: a node-graph editor with draggable nodes, bezier wires from outputs to inputs (pick a wire up from an input to move it), pan, Ctrl/pinch zoom, fit to view, a draggable minimap, keyboard moves and deletes, and running/done/error states with animated wires.
- `VoiceOrb` and `useMicrophoneLevel`: an orb for voice assistants with idle, listening, thinking and speaking states that follows the microphone level.
- `SankeyChart`: flows across stages with automatic column layout, gradient or source-coloured bands, and hover tracing.
- Templates: **Link in Bio** (holographic profile card, story highlights, a now-playing Dynamic Island, animated links, newsletter and optional sounds) and **Event Page** (countdown, globe of attendee cities, speakers, two-day agenda, ticket tiers, a tear-off pass and FAQ).
- Effects: `LiquidGlass` (refracting glass using an SVG displacement map in Chromium, with a frosted fallback elsewhere) and `KineticType` (variable-font weight, lens and wave effects that follow the pointer).

### Changed
- `ThemeSwitch` now uses the ripple transition. Pass `ripple={false}` for an instant switch.

## [0.2.1] — 2026-11-17

### Fixed
- Code surfaces follow the theme. New `--kn-code-*` tokens (with Tailwind colours `code`, `code-foreground`, `code-muted`, `code-border`, `code-string`, `code-tag`, `code-number`, `code-function`) give light and dark code colours, used by `CodeBlock`, `CodeEditor`, `LogViewer`, `FilePreview` and code inside `ChatMessage`. Previously these stayed dark in light mode.

## [0.2.0] — 2026-11-16

### Added
- `@kineticui/ui/form`: `Form`, `FormField`, `FormSubmit`, `FormErrorSummary` built on React Hook Form (optional peer dependency); works with zod, valibot or any resolver.
- `SortableList` with keyboard reordering, `ResizablePanelGroup` / `ResizablePanel` / `ResizableHandle`, `VirtualList` and `VirtualTable`, `ButtonGroup`, `Menubar`, `ScrollArea`, `Collapsible` and `TreeSelect`.
- AI: `AIChat` and `MessageParts` for the Vercel AI SDK (pass `useChat()` in; no runtime dependency on the SDK), `useMockChat`, `Conversation` with stick-to-bottom scrolling, `MessageBranch`, `WebPreview`, `ArtifactPanel` and `ContextMeter`.
- Motion: `AnimatedBeam` / `BeamNode`, `Globe` (canvas, built-in land map), `PhoneMockup` / `LaptopMockup` / `TabletMockup` / `BrowserMockup`, `AuroraBackground`, `Particles`, `Meteors`, `GradientText`, `BlurText`, `OrbitingCircles` and `ScrollShowcase`.
- Charts: `RadarChart`, `ScatterChart` (bubbles, trend lines), `Gauge`, `Treemap` (drilldown), `CandlestickChart` (volume, moving averages) and `BarList`. `charts` now also exports `ChartTooltip`, `useChartSize` and `defaultFormat`.
- Templates: `saas-landing`, `portfolio`, `saas-dashboard`, `ai-chatbot` and `docs-site`, installed with `kinetic add <name>` and previewed at `/templates`.
- CLI: installs template pages at the project root (or `src/app`) and points their imports at your components folder.
- `@kineticui/mcp`: MCP server for AI coding tools (`npx -y @kineticui/mcp`), also hosted at `/mcp` on the docs site. Tools: search, list, get component, install command and setup.
- Docs: usage snippets on component pages, an AI tools page, `llms.txt`, `llms-full.txt` and per-item Markdown at `/md/<name>.md`. Registry items now carry `meta.package` and `meta.exports`.

## [0.1.1] — 2026-11-15

### Fixed

- `kinetic list`: the name column now fits the longest name, so long names like `notification-preferences` no longer run into their descriptions.
- Package metadata: repository URLs use the canonical `git+https` form, so npm no longer rewrites them on publish.

## [0.1.0] — 2026-11-15

First public release.

### Components (`@kineticui/ui`, `@kineticui/motion`)

- 164 motion-first components across forms, editors, navigation, overlays, data display, AI, collaboration, social, media, mobile, contact and feedback.
- Editors: rich text, Markdown and code editor, emoji picker with reactions, currency, gradient and font pickers.
- Data: data table, charts, heatmap, Kanban, Gantt, world map, org chart, diff and log viewers, filter builder with `applyFilters()`.
- Mixed components: share sheet with QR code, bulk action bar, upload queue with pause/resume/retry, threaded comments with @mentions, passkey login with magic-link fallback, profile hover card.
- Contact: terminal contact card, email-style compose form, downloadable vCard, contact widget.
- Toasts with promise, loading, actions, pause on hover and update-in-place.
- 14 motion effects, including Spotlight Card, Border Beam, Marquee, Text Scramble and Parallax.

### Blocks (`@kineticui/blocks`)

- 78 ready-made blocks: app screens (dashboard, billing, admin users, API keys, roles, CRM), marketing pages (heroes, pricing, blog, docs, careers, case study, changelog, roadmap), commerce screens (product listing, wishlist, orders, returns) and personal-site widgets (printable résumé, GitHub graph, /now).

### Theming (`@kineticui/core`)

- Six full theme presets: midnight, sunset, paper, mono, forest and ocean, via `data-theme` or `<ThemeProvider defaultTheme>`.
- `createTheme()` derives every token from background, foreground and accent; `themeToCss()`, `themeToStyle()` and `contrast()` helpers.
- Five accent presets and light/dark modes.

### Icons and CLI

- 348 original 24 px stroke icons (`@kineticui/icons`).
- `npx @kineticui/cli init | add | list` copies source into your project from a shadcn-compatible registry and installs dependencies.
