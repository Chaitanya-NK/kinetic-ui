# Props for core components

Generated from source. Everything else is documented at https://kinetic-ui.chaitanya-nk.com/components/<name>.

## button

**Button** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `variant?`: `"link" | "default" | "destructive" | "soft" | "outline" | "neutral" | "secondary" | "primary" | "ghost"`
- `size?`: `"default" | "sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-xs" | "icon-lg"`
- `asChild?`: `boolean` = false. Render as the child element (e.g. a Next.js <Link>).
- `loading?`: `boolean` = false. Shows a spinner and disables the button.

**CloseButton** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `size?`: `"sm" | "md" | "lg"` = "md"

## badge

**Badge** (also accepts HTMLAttributes)

- `variant?`: `"default" | "warning" | "destructive" | "info" | "success" | "danger" | "solid" | "soft" | "outline" | "neutral" | "secondary"`
- `size?`: `"sm" | "md" | "lg"`
- `dot?`: `boolean | "pulse"`. Show a status dot. `pulse` animates it.

## input

**Input** (also accepts InputHTMLAttributes, HTMLAttributes)

- `leading?`: `ReactNode`. Icon or text shown before the value.
- `trailing?`: `ReactNode`. Icon, text or button shown after the value.
- `invalid?`: `boolean`. Marks the field invalid and styles it red.
- `wrapperClassName?`: `string`. Class for the outer wrapper (border, size).

**Textarea** (also accepts TextareaHTMLAttributes, HTMLAttributes)

- `invalid?`: `boolean`
- `showCount?`: `boolean`. Show "used / max" under the field when maxLength is set.

**Field** (also accepts HTMLAttributes)

- `label?`: `ReactNode`. All-in-one: the label above the control.
- `hint?`: `ReactNode`. All-in-one: help text under the control.
- `error?`: `ReactNode`. All-in-one: an error under the control, in place of the hint.
- `htmlFor?`: `string`
- `orientation?`: `"horizontal" | "vertical" | "responsive"` = "vertical". vertical stacks label and control; horizontal puts them side by side (a switch beside its label); responsive is vertical on narrow screens and horizontal from md.
- `children?`: `ReactNode`

**FieldError** (also accepts HTMLAttributes)

- `errors?`: `({ message?: string; })[]`. Errors as validation libraries return them. Duplicates are shown once; several become a list.

**FieldLegend** (also accepts HTMLAttributes)

- `variant?`: `"label" | "legend"` = "legend". legend is a heading for the set; label sizes it like a field label (for a radio group).

## select

**Select**

- `options?`: `SelectOption[]`
- `value?`: `string`
- `defaultValue?`: `string`
- `onValueChange?`: `((value: string) => void) | ((value: string) => void)`
- `disabled?`: `boolean`
- `name?`: `string`
- `children?`: `ReactNode`

**SelectTrigger** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `variant?`: `"default" | "ghost"` = "default". ghost drops the border, for a select embedded in another control.
- `size?`: `"default" | "xs" | "sm" | "md"` = "default". sm is 32px; default follows the density (44px, or 36px when compact); xs is 28px.

## checkbox

**Checkbox** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `label?`: `ReactNode`
- `description?`: `ReactNode`

## switch

**Switch** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `label?`: `ReactNode`
- `description?`: `ReactNode`

## radio-group

**Radio** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `label?`: `ReactNode`
- `description?`: `ReactNode`

**RadioCard** (also accepts ButtonHTMLAttributes, HTMLAttributes)

- `description?`: `ReactNode`
- `aside?`: `ReactNode`. Extra content, e.g. a price, on the right.

## slider

**Slider** (also accepts HTMLAttributes)

- `showValue?`: `boolean`. Show the value in a bubble above each thumb.
- `formatValue?`: `((value: number) => string)` = String

## tabs

**Tabs** (also accepts HTMLAttributes)

- `defaultValue`: `string`
- `value?`: `string`
- `onValueChange?`: `((value: string) => void)`
- `variant?`: `"pill" | "underline"` = "underline". underline: sliding underline. pill: sliding pill (segmented control).

**SegmentedControl**

- `options`: `{ value: string; label: ReactNode; ariaLabel?: string; }[]`. `ariaLabel` names icon-only segments.
- `defaultValue`: `string`
- `value?`: `string`
- `onValueChange?`: `((value: string) => void)`
- `className?`: `string`
- `aria-label?`: `string`

## dialog

**DialogContent** (also accepts HTMLAttributes)

- `size?`: `"sm" | "md" | "lg" | "xl"` = "md"
- `hideClose?`: `boolean`. Hide the × button in the corner.

**SheetContent** (also accepts HTMLAttributes)

- `side?`: `"start" | "end" | "top" | "right" | "bottom" | "left"` = "end". start and end follow the reading direction (end is the right edge in LTR, the left in RTL); left and right are fixed.
- `showCloseButton?`: `boolean` = true. The × in the corner. Turn it off when the sheet has its own close control.

## popover

**PopoverContent** (also accepts HTMLAttributes)

- `arrow?`: `boolean` = false

## tooltip

**Tooltip**

- `content?`: `ReactNode`
- `children?`: `ReactNode`

## dropdown-menu

**DropdownMenuItem** (also accepts HTMLAttributes)

- `shortcut?`: `string`
- `destructive?`: `boolean`

**DropdownMenuSeparator**

- `className?`: `string`

## toast

**Toaster**

- `position?`: `"top-left" | "top-right" | "bottom-left" | "bottom-right" | "bottom-center" | "top-center"` = "bottom-right"
- `visible?`: `number` = 3. How many toasts are visible before they stack.
- `showProgress?`: `boolean` = true. Thin countdown bar along the bottom of each toast.

## card

**Separator** (also accepts HTMLAttributes)

- `orientation?`: `"horizontal" | "vertical"` = "horizontal"
- `label?`: `ReactNode`. Text in the line, e.g. "or". Horizontal only.
- `labelPosition?`: `"center" | "start" | "end"` = "center"

## avatar

**Avatar**

- `src?`: `string`
- `alt?`: `string` = ""
- `fallback?`: `string`. Shown while the image loads or if it fails. Defaults to initials of `alt`.
- `size?`: `"xs" | "sm" | "md" | "lg" | "xl"` = "md"
- `status?`: `"online" | "away" | "busy" | "offline"`
- `ring?`: `boolean`. Accent ring, e.g. for "has a new story".
- `color?`: `string`. Fallback background colour.
- `className?`: `string`

**AvatarStack**

- `avatars`: `AvatarProps[]`
- `max?`: `number` = 4. Show at most this many, then "+N".
- `size?`: `"xs" | "sm" | "md" | "lg" | "xl"` = "md"
- `className?`: `string`

## combobox

**Combobox**

- `options`: `ComboboxOption[]`
- `placeholder?`: `string`
- `searchPlaceholder?`: `string`
- `emptyText?`: `string`
- `onCreate?`: `((label: string) => void)`. Show "Create “…”" when nothing matches. Called with the typed text.
- `disabled?`: `boolean`
- `className?`: `string`
- `aria-label?`: `string`
- `multiple?`: `boolean`
- `value?`: `string | string[]`
- `onValueChange?`: `((value: string) => void) | ((value: string[]) => void)`
- `defaultValue?`: `string | string[]`

## data-table

**DataTable**

- `data`: `T[]`
- `columns`: `DataTableColumn<T>[]`
- `getRowId`: `(row: T) => string`. Unique id per row.
- `searchable?`: `boolean` = true. Show a search box that filters across columns.
- `searchPlaceholder?`: `string`
- `selectable?`: `boolean`. Row checkboxes plus a bulk-action bar.
- `bulkActions?`: `((selected: T[], clear: () => void) => ReactNode)`
- `pageSize?`: `number` = 8. Rows per page, or per batch in infinite mode.
- `pagination?`: `"none" | "pages" | "infinite"` = "pages". "pages" (default), "infinite" (load as you scroll) or "none" (every row).
- `onLoadMore?`: `(() => void | Promise<unknown>)`. Infinite mode: fetch the next batch and append it to `data`. Without it, infinite mode reveals `data` that's already loaded, `pageSize` rows at a time.
- `hasMore?`: `boolean`. Infinite mode with `onLoadMore`: whether the server has more rows.
- `loadingMore?`: `boolean`. Infinite mode with `onLoadMore`: set while a batch is loading (optional if onLoadMore returns a promise).
- `maxHeight?`: `string | number`. Fixed height with a sticky header and internal scrolling. Defaults to 480px in infinite mode.
- `resizableColumns?`: `boolean` = false. Drag a header's edge (or use arrow keys on it) to resize.
- `reorderableColumns?`: `boolean` = false. Drag headers to reorder them.
- `columnMenu?`: `boolean` = false. A ⋯ menu on each header for sorting, pinning, moving and hiding.
- `columnChooser?`: `boolean` = false. A "Columns" button in the toolbar that opens a column chooser dialog.
- `columnState?`: `DataTableColumnState`
- `defaultColumnState?`: `DataTableColumnState`
- `onColumnStateChange?`: `((state: DataTableColumnState) => void)`
- `storageKey?`: `string`. Save column order, widths, visibility and pins in localStorage under this key.
- `toolbar?`: `ReactNode | ((api: DataTableColumnApi<T>) => ReactNode)`. Extra controls next to the search box. Receives the column API for building your own controls.
- `emptyMessage?`: `ReactNode`
- `onRowClick?`: `((row: T) => void)`
- `className?`: `string`

## command-palette

**CommandPalette**

- `items`: `CommandPaletteItem[]`
- `open?`: `boolean`
- `onOpenChange?`: `((open: boolean) => void)`
- `placeholder?`: `string`
- `hotkey?`: `boolean` = true. Open with ⌘K / Ctrl+K. Default true.
- `emptyText?`: `string`
- `onQueryChange?`: `((query: string) => void)`. Called as the user types. Use with `filter={false}` to search yourself (a large index, or a server).
- `filter?`: `boolean` = true. Built-in fuzzy filtering of `items`. Turn off when you pass already-filtered results. Default true.

## progress

**Progress** (also accepts HTMLAttributes)

- `value?`: `number`. 0–100. Leave undefined for an indeterminate bar.
- `label?`: `ReactNode`
- `showValue?`: `boolean`
- `size?`: `"sm" | "md" | "lg"` = "md"
- `striped?`: `boolean`

**ProgressRing**

- `value`: `number`
- `size?`: `number` = 72
- `thickness?`: `number` = 6
- `label?`: `ReactNode`. Text in the middle. Defaults to the percentage.
- `color?`: `string` = "var(--kn-accent)"
- `className?`: `string`
- `aria-label?`: `string`. Accessible name. Defaults to "Progress".

## alert

**Alert** (also accepts HTMLAttributes)

- `tone?`: `"warning" | "info" | "success" | "danger"` = "info"
- `action?`: `ReactNode`. Buttons or links on the right.

**EmptyState**

- `title`: `ReactNode`
- `icon?`: `ReactNode`
- `description?`: `ReactNode`
- `actions?`: `ReactNode`
- `className?`: `string`
