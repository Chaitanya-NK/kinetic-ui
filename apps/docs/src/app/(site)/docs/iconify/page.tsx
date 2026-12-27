import type { Metadata } from "next";
import { CodeBlock, Command } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { BrandGallery, IconifySearch, IconSetsCompare } from "@/components/iconify-showcase";
import { brandCatalog } from "@kineticui/icons/brands";
import { SETS } from "@/lib/iconify-sets";
import { pickIcons } from "@/lib/iconify-subset";

export const metadata: Metadata = {
  title: "Every icon and brand logo",
  description:
    "Use any of 200,000+ open-source icons and 3,700+ brand logos next to Kinetic UI's own icons: render them with <Icon>, or copy them into your project with the CLI.",
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

const code = (s: string) => <code className="font-mono text-foreground">{s}</code>;

export default function IconifyPage() {
  const setIcons = pickIcons(SETS.filter((s) => s.prefix !== "kinetic").flatMap((s) => s.names.map((n) => `${s.prefix}:${n}`)));
  // Preload the first page of brands (one-colour) so the gallery renders on the server.
  const brandIcons = pickIcons(brandCatalog.slice(0, 48).map((b) => b.mono ?? b.color!));

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">ICONS</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Every icon, every brand</h1>
        <p className="max-w-3xl text-lg">
          Kinetic UI draws its own icons in {code("@kineticui/icons")}. When you need something we haven&apos;t drawn, or a company&apos;s logo, you can
          use any open-source set on <a className="text-accent underline decoration-accent/40 underline-offset-2" href="https://iconify.design">Iconify</a>:
          Tabler, Lucide, Phosphor, Material, Simple Icons and 150+ more, over 200,000 icons in all. Load them at runtime with {code("<Icon>")}, or copy the
          ones you use into your project with the CLI.
        </p>

        <IconifySearch />

        <H2 id="cli">Copy icons into your project</H2>
        <p className="max-w-3xl">
          The CLI writes each icon as a small React component in {code("components/kinetic/icons")}, with an index file and a {code("LICENSES.md")} that
          names each set&apos;s licence. Nothing is fetched when your app runs, and the files are yours to edit.
        </p>
        <Command command="npx @kineticui/cli icons add tabler:rocket lucide:camera simple-icons:github" />
        <CodeBlock
          code={`import { TablerRocket, LucideCamera, SimpleIconsGithub } from "@/components/kinetic/icons";

<TablerRocket size={20} />
<SimpleIconsGithub title="GitHub" />`}
        />
        <p className="max-w-3xl">
          Find names with {code("npx @kineticui/cli icons search invoice")} (add {code("--set tabler")} to search one set) and see what you&apos;ve added
          with {code("icons list")}. If your project has an {code("@iconify-json/<set>")} package installed, the CLI reads it instead of the network.
        </p>

        <H2 id="runtime">Render any icon at runtime</H2>
        <p className="max-w-3xl">
          {code("<Icon>")} fetches icons from the Iconify API the first time they render, batches every icon on the page into one request per set, and
          keeps them in memory. It takes the text colour, holds its space while loading, and is hidden from screen readers unless you give it a{" "}
          {code("title")}.
        </p>
        <Command command="npm i @kineticui/icons" />
        <CodeBlock
          code={`import { Icon, BrandIcon } from "@kineticui/icons/iconify";

<Icon icon="tabler:rocket" />
<Icon icon="ph:house" size={32} className="text-accent" />
<Icon icon="mdi:arrow-left" flip="horizontal" />
<BrandIcon name="github" title="GitHub" />`}
        />
        <IconSetsCompare collections={setIcons} />
        <p className="max-w-3xl">
          Each row above is the same six ideas in a different set. The first row is ours. The others render on the server because this page registers them
          up front: do the same to skip the request, or to work offline.
        </p>
        <CodeBlock
          code={`import { addCollection, addIcon, loadIcons } from "@kineticui/icons/iconify";
import tabler from "@iconify-json/tabler/icons.json"; // or pick just the icons you use

addCollection(tabler);                       // no request, renders on the server
addIcon("acme:logo", { body: "<path d='…'/>", width: 24, height: 24 });
await loadIcons(["tabler:rocket", "tabler:bolt"]); // warm the cache before opening a menu`}
        />
        <p className="max-w-3xl">
          Self-host the API, or put it behind your CDN, with {code('<IconifyProvider api="https://icons.example.com">')}.
        </p>

        <H2 id="brands">Brand logos</H2>
        <p className="max-w-3xl">
          {code("<BrandIcon>")} renders {brandCatalog.length} catalogued brands by name, including AWS, Google Cloud and Azure services, Atlassian,
          GitHub, GitLab, Slack, Microsoft 365 and the big social networks, in one colour (the text colour) or the brand&apos;s own colours. Any other{" "}
          <a className="text-accent underline decoration-accent/40 underline-offset-2" href="https://simpleicons.org">Simple Icons</a> slug works too,
          over 3,700 in all.
        </p>
        <CodeBlock
          code={`import { BrandIcon } from "@kineticui/icons/iconify";

<BrandIcon name="aws-s3" />                       // one colour, follows the text
<BrandIcon name="microsoft-teams" variant="color" />
<BrandIcon name="google-cloud-run" size={32} />

# or copy them into your project
npx @kineticui/cli icons add brand:aws-lambda brand-color:jira`}
        />
        <BrandGallery collections={brandIcons} />
        <p className="max-w-3xl text-sm">
          One-colour logos come from Simple Icons and colour logos from SVG Logos, both CC0; a few Azure logos come from Devicon (MIT). Logos are trademarks
          of their owners: use them to refer to the brand, and follow each brand&apos;s guidelines. Some brands, such as GitGuardian and CrowdStrike, aren&apos;t
          in an open logo set yet; register the brand&apos;s official SVG with {code('addIcon("brand:gitguardian", …)')} and render it with {code('<Icon icon="brand:gitguardian" />')}.
        </p>

        <H2 id="licences">Licences</H2>
        <p className="max-w-3xl">
          Kinetic&apos;s own icons are MIT, like the rest of the library. Other sets keep their own licences: Tabler and Phosphor are MIT, Lucide is ISC,
          Material is Apache 2.0, and Simple Icons is CC0. Most ask you to keep their notice, which is why the CLI writes {code("LICENSES.md")} next to
          the icons. Check a set&apos;s licence on Iconify before using it in something you sell.
        </p>
      </article>
    </div>
  );
}
