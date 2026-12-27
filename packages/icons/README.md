# @kineticui/icons

348 original 24 px stroke icons as tree-shakable React components.

```bash
npm i @kineticui/icons
```

```tsx
import { SearchIcon, Icon } from "@kineticui/icons";

<SearchIcon size={18} strokeWidth={1.75} />
<Icon name="search" />
```

Browse and copy icons at https://kinetic-ui.chaitanya-nk.com/icons.

## Every other icon, and brand logos

`@kineticui/icons/iconify` renders any of the 200,000+ open-source icons on [Iconify](https://iconify.design)
(Tabler, Lucide, Phosphor, Material, Simple Icons brand logos and more). They load on first use and
are cached; register data with `addCollection()` to render on the server or offline.

```tsx
import { Icon, BrandIcon } from "@kineticui/icons/iconify";

<Icon icon="tabler:rocket" />
<BrandIcon name="github" title="GitHub" />
```

Prefer files in your repo? `npx @kineticui/cli icons add tabler:rocket simple-icons:github` copies them
in as components, with their licences. Guide: https://kinetic-ui.chaitanya-nk.com/docs/iconify

Docs: https://kinetic-ui.chaitanya-nk.com

Part of [Kinetic UI](https://github.com/Chaitanya-NK/kinetic-ui). MIT licensed.
