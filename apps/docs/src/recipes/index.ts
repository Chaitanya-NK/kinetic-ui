/** Recipes: /docs/recipes/[slug]. Each is one self-contained file in this folder, shown live and as code. */
export type Recipe = { slug: string; title: string; summary: string; uses: string[] };

export const recipes: Recipe[] = [
  { slug: "validated-form", title: "A form with validation", summary: "Sign-up with zod rules, inline errors, an error summary and a submit button that shows progress.", uses: ["form", "input", "select", "checkbox"] },
  { slug: "settings-page", title: "A settings page", summary: "Tabs of switches and fields that save with a toast, and a danger zone behind a confirm dialog.", uses: ["tabs", "switch", "input", "toast", "alert-dialog"] },
  { slug: "sign-in", title: "Sign-in screen", summary: "Email and password with show/hide, a magic-link option, and clear errors.", uses: ["input", "password-input", "button", "toast"] },
  { slug: "api-table", title: "A data table backed by an API", summary: "Load rows from an API page by page, with search, sorting, selection and bulk actions.", uses: ["data-table", "badge"] },
  { slug: "theme-toggle", title: "Dark mode and accent picker", summary: "Switch light, dark and system mode, and the accent colour, remembered across visits.", uses: ["tabs", "theme-switch"] },
  { slug: "command-menu", title: "A ⌘K command menu", summary: "Navigate pages and run actions from the keyboard, with groups, shortcuts and recent items.", uses: ["command-palette", "badge"] },
  { slug: "undo-toast", title: "Delete with undo", summary: "Remove an item at once and offer undo in a toast, instead of asking first.", uses: ["toast", "button"] },
  { slug: "wizard", title: "A multi-step form", summary: "Split a long form into steps with progress, per-step validation and a review screen.", uses: ["stepper", "form", "radio-group"] },
  { slug: "file-upload", title: "File upload with progress", summary: "Drop files, show progress for each, retry failures and cancel uploads.", uses: ["upload-queue", "file-dropzone"] },
  { slug: "confirm-delete", title: "Confirm a destructive action", summary: "Ask before deleting something important, with type-to-confirm for the riskiest actions.", uses: ["alert-dialog", "button", "toast"] },
];

export const recipeBySlug = (slug: string) => recipes.find((r) => r.slug === slug);
