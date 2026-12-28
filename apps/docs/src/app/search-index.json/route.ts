// The site search index, fetched by the ⌘K palette the first time it opens.
// Pages, components, blocks and recipes are in the palette already; this adds every prop and every icon.
import { iconCategories, iconNames, iconVariants } from "@kineticui/icons";
import propsData from "@/generated/props.json";

export const dynamic = "force-static";

type Prop = { name: string; type: string; description: string };
type Comp = { name: string; props: Prop[] };

/** [kind, label, href, description, extra keywords] */
export type SearchRow = ["prop" | "icon", string, string, string, string];

export function GET() {
  const rows: SearchRow[] = [];
  for (const [slug, comps] of Object.entries(propsData as Record<string, Comp[]>)) {
    for (const c of comps) {
      for (const p of c.props) {
        rows.push(["prop", `${c.name} ${p.name}`, `/components/${slug}#prop-${c.name}-${p.name}`, p.type.length > 70 ? `${p.type.slice(0, 67)}…` : p.type, p.description.slice(0, 120)]);
      }
    }
  }
  for (const n of iconNames) {
    if (n in iconVariants) continue;
    rows.push(["icon", n, `/icons?icon=${n}`, iconCategories[n] ?? "", ""]);
  }
  return Response.json(rows, { headers: { "Cache-Control": "public, max-age=3600" } });
}
