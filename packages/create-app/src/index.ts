/**
 * npm create @kineticui/app [dir] [--next | --vite] [--template <name>] [--pm npm|pnpm|yarn|bun] [--no-install] [--yes]
 *
 * Copies a Next.js or Vite starter with Kinetic UI set up (Tailwind v4, ThemeProvider, LocaleProvider,
 * Toaster, MCP config), installs dependencies, and optionally adds a Kinetic template with the CLI.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";

const here = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = join(here, "..", "templates");
const VERSION: string = JSON.parse(readFileSync(join(here, "..", "package.json"), "utf8")).version;
const KINETIC_TEMPLATES = ["saas-landing", "portfolio", "saas-dashboard", "ai-chatbot", "docs-site", "link-in-bio", "event-page"];

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code: number) => (s: string) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const c = { lime: paint(92), dim: paint(2), bold: paint(1), red: paint(31), yellow: paint(33) };

type Framework = "next" | "vite";
type Options = { dir?: string; framework?: Framework; template?: string; pm?: string; install: boolean; yes: boolean; local?: string; kinetic?: string };

export function parseArgs(argv: string[]): Options {
  const o: Options = { install: true, yes: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    const next = () => argv[++i];
    if (a === "--next") o.framework = "next";
    else if (a === "--vite") o.framework = "vite";
    else if (a === "--framework") o.framework = next() as Framework;
    else if (a === "--template" || a === "-t") o.template = next();
    else if (a === "--pm") o.pm = next();
    else if (a === "--no-install") o.install = false;
    else if (a === "--yes" || a === "-y") o.yes = true;
    // For CI: point @kineticui/* at local tarballs (a folder of `npm pack` output) or a version.
    else if (a === "--local") o.local = next();
    else if (a === "--kinetic-version") o.kinetic = next();
    else if (a === "--help" || a === "-h") {
      help();
      process.exit(0);
    } else if (!a.startsWith("-") && !o.dir) o.dir = a;
    else {
      console.error(c.red(`Unknown option ${a}`));
      process.exit(1);
    }
  }
  return o;
}

function help() {
  console.log(`
${c.lime("◆")} ${c.bold("Create a Kinetic UI app")} ${c.dim(`v${VERSION}`)}

  npm create @kineticui/app [dir] [options]

  --next | --vite          Framework (asked if not given)
  --template <name>        Start from a Kinetic template (Next.js): ${KINETIC_TEMPLATES.join(", ")}
  --pm <npm|pnpm|yarn|bun> Package manager (default: the one running this)
  --no-install             Skip installing dependencies
  -y, --yes                Accept the defaults for anything not given
`);
}

/** Package names: lower case, no spaces, safe characters only. */
export function toPackageName(dir: string) {
  return basename(resolve(dir)).toLowerCase().replace(/[^a-z0-9-~._]+/g, "-").replace(/^[-._]+|-+$/g, "") || "kinetic-app";
}
export function toTitle(dir: string) {
  return basename(resolve(dir)).replace(/[-_]+/g, " ").replace(/[{}<>`"]/g, "").replace(/\b\w/g, (m) => m.toUpperCase()) || "Kinetic App";
}

function detectPm() {
  const ua = process.env.npm_config_user_agent ?? "";
  return ua.startsWith("pnpm") ? "pnpm" : ua.startsWith("yarn") ? "yarn" : ua.startsWith("bun") ? "bun" : "npm";
}

/** Copy a template folder, filling {{name}}, {{title}} and {{kinetic}} and renaming _gitignore. */
export function copyTemplate(framework: Framework, target: string, vars: { name: string; title: string; kinetic: string }) {
  const from = join(TEMPLATES_DIR, framework);
  const walk = (src: string, dest: string) => {
    mkdirSync(dest, { recursive: true });
    for (const entry of readdirSync(src)) {
      const s = join(src, entry);
      const d = join(dest, entry === "_gitignore" ? ".gitignore" : entry);
      if (statSync(s).isDirectory()) walk(s, d);
      else writeFileSync(d, readFileSync(s, "utf8").replaceAll("{{name}}", vars.name).replaceAll("{{title}}", vars.title).replaceAll("{{kinetic}}", vars.kinetic));
    }
  };
  walk(from, target);
}

/** Point @kineticui/* dependencies at tarballs in `dir` (CI tests unreleased packages this way). */
export function useLocalPackages(target: string, dir: string) {
  const pkgPath = join(target, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  const tarballs = readdirSync(dir).filter((f) => f.startsWith("kineticui-") && f.endsWith(".tgz"));
  for (const field of ["dependencies", "devDependencies"]) {
    for (const name of Object.keys(pkg[field] ?? {})) {
      if (!name.startsWith("@kineticui/")) continue;
      const short = name.slice("@kineticui/".length);
      const file = tarballs.find((t) => new RegExp(`^kineticui-${short}-\\d`).test(t));
      if (file) pkg[field][name] = `file:${resolve(dir, file)}`;
    }
  }
  // Packages that depend on each other must resolve to the same local copies.
  pkg.overrides = Object.fromEntries(tarballs.map((t) => [`@kineticui/${t.replace(/^kineticui-/, "").replace(/-\d.*$/, "")}`, `file:${resolve(dir, t)}`]));
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
}

async function ask(o: Options) {
  if (o.yes || !process.stdin.isTTY) {
    return { dir: o.dir ?? "kinetic-app", framework: o.framework ?? "next", template: o.template };
  }
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const dir = o.dir ?? ((await rl.question(`${c.lime("?")} Project folder ${c.dim("(kinetic-app)")} `)).trim() || "kinetic-app");
    let framework = o.framework;
    while (!framework) {
      const a = (await rl.question(`${c.lime("?")} Framework: ${c.bold("next")} or vite? `)).trim().toLowerCase() || "next";
      if (a === "next" || a === "vite") framework = a;
    }
    let template = o.template;
    if (!template && framework === "next" && !o.dir) {
      const a = (await rl.question(`${c.lime("?")} Start from a template? ${c.dim(`(none, ${KINETIC_TEMPLATES.join(", ")})`)} `)).trim();
      template = a && a !== "none" ? a : undefined;
    }
    return { dir, framework, template };
  } finally {
    rl.close();
  }
}

export async function main(argv = process.argv.slice(2)) {
  const o = parseArgs(argv);
  console.log(`\n${c.lime("◆")} ${c.bold("Kinetic UI")} ${c.dim(`create-app v${VERSION}`)}\n`);
  const { dir, framework, template } = await ask(o);
  if (framework !== "next" && framework !== "vite") throw new Error(`Unknown framework "${framework}". Use --next or --vite.`);
  if (template && !KINETIC_TEMPLATES.includes(template)) throw new Error(`Unknown template "${template}". Choose one of: ${KINETIC_TEMPLATES.join(", ")}.`);
  if (template && framework !== "next") throw new Error("Templates are Next.js pages. Use --next with --template.");

  const target = resolve(dir);
  if (existsSync(target) && readdirSync(target).filter((f) => f !== ".git").length) throw new Error(`${dir} isn't empty. Pick a new folder.`);

  const kinetic = o.kinetic ?? `^${VERSION}`;
  copyTemplate(framework, target, { name: toPackageName(dir), title: toTitle(dir), kinetic });
  if (o.local) useLocalPackages(target, o.local);
  console.log(`${c.lime("✓")} Created ${c.bold(dir)} ${c.dim(`(${framework === "next" ? "Next.js" : "Vite + React"})`)}`);

  const pm = o.pm ?? detectPm();
  const run = (cmd: string, args: string[]) => {
    const r = spawnSync(cmd, args, { cwd: target, stdio: "inherit", shell: process.platform === "win32" });
    if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed`);
  };
  if (o.install) {
    console.log(`${c.lime("◆")} Installing with ${pm}…`);
    run(pm, ["install"]);
  }
  if (template) {
    if (!o.install) console.log(c.yellow(`  Skipped the ${template} template: it needs installed dependencies. Run: npx @kineticui/cli add ${template} --overwrite`));
    else {
      console.log(`${c.lime("◆")} Adding the ${template} template…`);
      run("npx", ["--yes", `@kineticui/cli@${VERSION}`, "add", template, "--overwrite"]);
    }
  }

  const dev = pm === "npm" ? "npm run dev" : `${pm} dev`;
  console.log(`\n${c.lime("◆")} Ready. Next:\n\n  cd ${dir}\n${o.install ? "" : `  ${pm} install\n`}  ${dev}\n\n${c.dim("Docs: https://kinetic-ui.chaitanya-nk.com · Add components: npx @kineticui/cli add dialog")}\n`);
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly || process.argv[1]?.endsWith("create-app")) {
  main().catch((e: Error) => {
    console.error(`\n${c.red("✗")} ${e.message}\n`);
    process.exit(1);
  });
}
