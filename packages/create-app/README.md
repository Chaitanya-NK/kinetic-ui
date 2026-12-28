# @kineticui/create-app

Start a Next.js or Vite app with [Kinetic UI](https://kinetic-ui.chaitanya-nk.com) set up.

```bash
npm create @kineticui/app my-app
# or: pnpm create @kineticui/app · yarn create @kineticui/app · bun create @kineticui/app
```

You get Tailwind CSS v4, Kinetic's styles, `ThemeProvider` (dark/light, accents, presets, reduced motion), `LocaleProvider`, `Toaster`, a starter page, and `.mcp.json` so AI assistants can use the Kinetic registry.

| Option | |
|---|---|
| `--next`, `--vite` | Framework (asked if not given) |
| `--template <name>` | Start from a Kinetic template (Next.js): `saas-landing`, `portfolio`, `saas-dashboard`, `ai-chatbot`, `docs-site`, `link-in-bio`, `event-page` |
| `--pm <npm\|pnpm\|yarn\|bun>` | Package manager (default: the one you ran) |
| `--no-install` | Skip installing |
| `-y`, `--yes` | Defaults for anything not given |

Requires Node.js 20 or later. MIT licensed.
