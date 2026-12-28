import { writeFileSync } from "node:fs";
import type { CoverageReportOptions } from "monocart-coverage-reports";

/** Line coverage of the packages' own source, measured in the browser while the e2e and behaviour tests run. */
export const coverageOptions: CoverageReportOptions = {
  name: "Kinetic UI coverage",
  outputDir: "coverage",
  reports: ["v8", "console-summary", "json-summary", "markdown-summary"],
  sourcePath: (p: string) => p.replace(/^(turbopack:\/\/\/)?\[project\]\//, ""),
  // Barrel files (src/index.ts) only re-export, so they are left out.
  sourceFilter: (p: string) => /packages\/(ui|motion|core)\/src\//.test(p) && !/\/src\/index\.ts$/.test(p),
  all: { dir: ["packages/ui/src", "packages/motion/src", "packages/core/src"], filter: (p: string) => /\.tsx?$/.test(p) && !p.endsWith(".d.ts") && !/\/src\/index\.ts$/.test(p) },
  cleanCache: false,
  // Line coverage per package, for scripts/coverage.mjs and the docs.
  onEnd: (results) => {
    const pkgs: Record<string, { covered: number; total: number; files: number }> = {};
    for (const f of results?.files ?? []) {
      const m = f.sourcePath.match(/packages\/(\w+)\/src\//);
      if (!m) continue;
      const p = (pkgs[m[1]] ??= { covered: 0, total: 0, files: 0 });
      p.covered += Number(f.summary.lines.covered);
      p.total += Number(f.summary.lines.total);
      p.files += 1;
    }
    const files = (results?.files ?? [])
      .filter((f) => /packages\/ui\/src\//.test(f.sourcePath))
      .map((f) => ({ file: f.sourcePath.replace(/.*packages\/ui\/src\//, ""), covered: Number(f.summary.lines.covered), total: Number(f.summary.lines.total) }))
      .sort((a, b) => b.total - b.covered - (a.total - a.covered));
    writeFileSync("coverage/ui-files.json", JSON.stringify(files, null, 1));
    writeFileSync("coverage/packages.json", JSON.stringify({ generated: new Date().toISOString().slice(0, 10), packages: pkgs }, null, 2));
  },
};
