"use client";

import * as React from "react";
import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  Input,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "@kineticui/ui";

export default function FieldComposable() {
  const [email, setEmail] = React.useState("maya@");
  const invalid = !/^\S+@\S+\.\S+$/.test(email);
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <Field data-invalid={invalid || undefined}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={invalid || undefined} />
          <FieldDescription>We'll send a confirmation link.</FieldDescription>
          <FieldError errors={invalid ? [{ message: "Enter a valid email address." }] : []} />
        </Field>
        <Field orientation="horizontal">
          <Switch id="digest" defaultChecked />
          <FieldLabel htmlFor="digest">Weekly digest</FieldLabel>
        </Field>
        <FieldSet>
          <FieldLegend variant="label">Plan</FieldLegend>
          <RadioGroup defaultValue="pro" className="flex flex-col gap-3">
            {[
              { value: "starter", title: "Starter", text: "For one person and a few projects." },
              { value: "pro", title: "Pro", text: "For teams, with unlimited projects." },
            ].map((plan) => (
              <FieldLabel key={plan.value} htmlFor={`plan-${plan.value}`}>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{plan.title}</FieldTitle>
                    <FieldDescription>{plan.text}</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem id={`plan-${plan.value}`} value={plan.value} aria-label={plan.title} />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </FieldSet>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Button variant="outline" type="button">Sign in with a passkey</Button>
      </FieldGroup>
    </form>
  );
}
