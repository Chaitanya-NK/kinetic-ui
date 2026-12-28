"use client";

import dynamic from "next/dynamic";

const loading = () => <p className="text-sm text-subtle">Loading demo…</p>;
const demos: Record<string, React.ComponentType> = {
  "validated-form": dynamic(() => import("./validated-form"), { ssr: false, loading }),
  "settings-page": dynamic(() => import("./settings-page"), { ssr: false, loading }),
  "sign-in": dynamic(() => import("./sign-in"), { ssr: false, loading }),
  "api-table": dynamic(() => import("./api-table"), { ssr: false, loading }),
  "theme-toggle": dynamic(() => import("./theme-toggle"), { ssr: false, loading }),
  "command-menu": dynamic(() => import("./command-menu"), { ssr: false, loading }),
  "undo-toast": dynamic(() => import("./undo-toast"), { ssr: false, loading }),
  wizard: dynamic(() => import("./wizard"), { ssr: false, loading }),
  "file-upload": dynamic(() => import("./file-upload"), { ssr: false, loading }),
  "confirm-delete": dynamic(() => import("./confirm-delete"), { ssr: false, loading }),
};

export function RecipeDemo({ slug }: { slug: string }) {
  const Demo = demos[slug];
  return (
    <div data-recipe-demo className="flex min-h-72 items-center justify-center rounded-2xl border border-border bg-surface/40 p-6 sm:p-10">
      {Demo ? <Demo /> : null}
    </div>
  );
}
