"use client";

import * as React from "react";
import { Button, Input, PasswordInput, toast } from "@kineticui/ui";
import { MailIcon } from "@kineticui/icons";

export default function SignIn() {
  const [mode, setMode] = React.useState<"password" | "link">("password");
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));
    setError(null);
    setPending(true);
    await new Promise((r) => setTimeout(r, 800)); // your auth call
    setPending(false);
    if (mode === "link") return toast.success("Check your inbox", { description: `We sent a sign-in link to ${email}.` });
    if (data.get("password") !== "kinetic") return setError("That email and password don't match.");
    toast.success("Signed in");
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm flex-col gap-4" noValidate={false}>
      <div>
        <h2 className="font-display text-2xl font-semibold text-foreground">Welcome back</h2>
        <p className="mt-1 text-sm text-muted">Sign in to your workspace. The demo password is "kinetic".</p>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <Input name="email" type="email" required autoComplete="email" defaultValue="maya@kinetic.dev" leading={<MailIcon />} />
      </label>
      {mode === "password" ? (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Password
          <PasswordInput name="password" required autoComplete="current-password" invalid={!!error} aria-describedby={error ? "signin-error" : undefined} />
        </label>
      ) : null}
      {error ? (
        <p id="signin-error" role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>{pending ? "Signing in…" : mode === "password" ? "Sign in" : "Email me a link"}</Button>
      <Button type="button" variant="link" className="self-center" onClick={() => { setMode(mode === "password" ? "link" : "password"); setError(null); }}>
        {mode === "password" ? "Sign in with an email link instead" : "Use a password instead"}
      </Button>
    </form>
  );
}
