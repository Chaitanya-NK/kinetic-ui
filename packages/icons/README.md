# @kineticui/icons

2,081 original 24 px stroke icons as tree-shakable React components: 906 drawn on one grid, plus variants that add a badge (plus, check, lock, clock, star…) to a drawn icon, like `FolderLockIcon` or `UserClockIcon`.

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
<BrandIcon name="aws-s3" variant="color" />   // 439 catalogued brands: AWS, GCP, Azure, Atlassian, Slack…
```

Prefer files in your repo? `npx @kineticui/cli icons add tabler:rocket simple-icons:github` copies them
in as components, with their licences. Guide: https://kinetic-ui.chaitanya-nk.com/docs/iconify

Docs: https://kinetic-ui.chaitanya-nk.com

Part of [Kinetic UI](https://github.com/Chaitanya-NK/kinetic-ui). MIT licensed.
