"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Input, Radio, RadioGroup, Stepper, toast } from "@kineticui/ui";
import { Form, FormField } from "@kineticui/ui/form";

const schema = z.object({
  company: z.string().min(2, "Enter your company name."),
  size: z.enum(["1-10", "11-50", "51+"], { error: "Choose a team size." }),
  email: z.email("Enter a valid email address."),
});
type Values = z.infer<typeof schema>;

const steps = ["Company", "Team", "Contact", "Review"];
const fieldsByStep: (keyof Values)[][] = [["company"], ["size"], ["email"], []];

export default function Wizard() {
  const [step, setStep] = React.useState(0);
  const form = useForm<Values>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: { company: "", email: "" } });

  async function next() {
    if (await form.trigger(fieldsByStep[step], { shouldFocus: true })) setStep((s) => s + 1);
  }

  async function onSubmit(values: Values) {
    await new Promise((r) => setTimeout(r, 700));
    toast.success(`Workspace for ${values.company} is ready`);
    form.reset();
    setStep(0);
  }

  const v = form.watch();
  return (
    <Form form={form} onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-6">
      <Stepper steps={steps} current={step} />
      <div className="min-h-32">
        {step === 0 ? (
          <FormField<Values, "company"> name="company" label="Company name" required>
            {(f) => <Input {...f} placeholder="Kinetic Labs" />}
          </FormField>
        ) : step === 1 ? (
          <FormField<Values, "size"> name="size" label="Team size" required>
            {({ value, onChange, id }) => (
              <RadioGroup id={id} value={value ?? ""} onValueChange={onChange} className="flex flex-col gap-3">
                <Radio value="1-10" label="Just a few of us" description="1 to 10 people" />
                <Radio value="11-50" label="A growing team" description="11 to 50 people" />
                <Radio value="51+" label="A whole company" description="More than 50 people" />
              </RadioGroup>
            )}
          </FormField>
        ) : step === 2 ? (
          <FormField<Values, "email"> name="email" label="Work email" required>
            {(f) => <Input {...f} type="email" placeholder="maya@kinetic.dev" />}
          </FormField>
        ) : (
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-muted">Company</dt><dd>{v.company}</dd>
            <dt className="text-muted">Team size</dt><dd>{v.size}</dd>
            <dt className="text-muted">Email</dt><dd>{v.email}</dd>
          </dl>
        )}
      </div>
      <div className="flex justify-between">
        <Button type="button" variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
        {step < steps.length - 1 ? (
          <Button type="button" onClick={next}>Continue</Button>
        ) : (
          <Button type="submit" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? "Creating…" : "Create workspace"}</Button>
        )}
      </div>
    </Form>
  );
}
