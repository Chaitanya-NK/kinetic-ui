"use client";

import * as React from "react";
import { Button, ConfirmDialog, Input, Switch, Tabs, TabsContent, TabsList, TabsTrigger, toast } from "@kineticui/ui";

type Settings = { name: string; email: string; digest: boolean; mentions: boolean; product: boolean };
const saved: Settings = { name: "Maya Kapoor", email: "maya@kinetic.dev", digest: true, mentions: true, product: false };

export default function SettingsPage() {
  const [values, setValues] = React.useState(saved);
  const [base, setBase] = React.useState(saved);
  const dirty = JSON.stringify(values) !== JSON.stringify(base);
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setValues((v) => ({ ...v, [key]: value }));

  function save() {
    toast.promise(new Promise((r) => setTimeout(r, 700)), {
      loading: "Saving…",
      success: () => {
        setBase(values);
        return "Settings saved";
      },
      error: "Couldn't save. Try again.",
    });
  }

  return (
    <div className="w-full max-w-lg">
      <Tabs defaultValue="profile" variant="underline">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="flex flex-col gap-4 pt-5">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Display name
            <Input value={values.name} onChange={(e) => set("name", e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Email
            <Input type="email" value={values.email} onChange={(e) => set("email", e.target.value)} />
          </label>
        </TabsContent>
        <TabsContent value="notifications" className="flex flex-col gap-4 pt-5">
          <Switch label="Weekly digest" description="A summary of activity every Monday." checked={values.digest} onCheckedChange={(c) => set("digest", c)} />
          <Switch label="Mentions" description="When someone mentions you in a comment." checked={values.mentions} onCheckedChange={(c) => set("mentions", c)} />
          <Switch label="Product news" description="New features, at most once a month." checked={values.product} onCheckedChange={(c) => set("product", c)} />
        </TabsContent>
        <TabsContent value="account" className="pt-5">
          <div className="rounded-xl border border-danger/40 p-4">
            <p className="text-sm font-semibold">Delete workspace</p>
            <p className="mt-1 text-sm text-muted">Removes every project and member. This can't be undone.</p>
            <ConfirmDialog
              trigger={<Button variant="destructive" size="sm" className="mt-3">Delete workspace</Button>}
              title="Delete the Kinetic workspace?"
              description="Type the workspace name to confirm."
              confirmText="kinetic"
              confirmLabel="Delete"
              tone="destructive"
              onConfirm={() => void toast("Workspace deleted (demo)")}
            />
          </div>
        </TabsContent>
      </Tabs>
      <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
        <Button variant="ghost" disabled={!dirty} onClick={() => setValues(base)}>Discard</Button>
        <Button disabled={!dirty} onClick={save}>Save changes</Button>
      </div>
    </div>
  );
}
