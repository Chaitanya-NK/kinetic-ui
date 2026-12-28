"use client";

import { Button, ConfirmDialog, toast } from "@kineticui/ui";

async function deleteProject() {
  await new Promise((r) => setTimeout(r, 800)); // your API call
}

export default function ConfirmDelete() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {/* Low risk: a plain confirm. */}
      <ConfirmDialog
        trigger={<Button variant="outline">Remove Lena Fischer</Button>}
        title="Remove Lena Fischer from the team?"
        description="She loses access to every project. You can invite her again later."
        confirmLabel="Remove"
        tone="warning"
        onConfirm={() => void toast("Lena Fischer removed")}
      />
      {/* High risk: type the name to confirm. The dialog waits for the promise and shows progress. */}
      <ConfirmDialog
        trigger={<Button variant="destructive">Delete project</Button>}
        title="Delete “Atlas”?"
        description="All files, comments and history are deleted for everyone. This can't be undone."
        confirmText="Atlas"
        confirmLabel="Delete project"
        tone="destructive"
        onConfirm={async () => {
          await deleteProject();
          toast.success("Project deleted");
        }}
      />
    </div>
  );
}
