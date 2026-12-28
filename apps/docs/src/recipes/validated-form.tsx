"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Checkbox, Input, Select, toast } from "@kineticui/ui";
import { Form, FormErrorSummary, FormField, FormSubmit } from "@kineticui/ui/form";
import { MailIcon } from "@kineticui/icons";

const schema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  team: z.string().min(1, "Choose a team."),
  terms: z.literal(true, { error: "Accept the terms to continue." }),
});
type Values = z.infer<typeof schema>;

export default function ValidatedForm() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", team: "", terms: false as unknown as true },
  });

  async function onSubmit(values: Values) {
    await new Promise((r) => setTimeout(r, 900)); // your API call
    toast.success(`Welcome, ${values.name.split(" ")[0]}`);
    form.reset();
  }

  return (
    <Form form={form} onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-5">
      <FormErrorSummary />
      <FormField<Values, "name"> name="name" label="Name" required showValid>
        {(f) => <Input {...f} placeholder="Maya Kapoor" />}
      </FormField>
      <FormField<Values, "email"> name="email" label="Work email" required showValid>
        {(f) => <Input {...f} type="email" leading={<MailIcon />} placeholder="maya@kinetic.dev" />}
      </FormField>
      <FormField<Values, "team"> name="team" label="Team" required>
        {({ value, onChange, id, invalid }) => (
          <Select
            id={id}
            invalid={invalid}
            value={value}
            onValueChange={onChange}
            placeholder="Choose a team"
            options={[
              { value: "design", label: "Design" },
              { value: "engineering", label: "Engineering" },
              { value: "sales", label: "Sales" },
            ]}
          />
        )}
      </FormField>
      <FormField<Values, "terms"> name="terms" inline label="I accept the terms">
        {({ value, onChange, id, ...rest }) => <Checkbox id={id} checked={!!value} onCheckedChange={(c) => onChange(c === true)} aria-invalid={rest["aria-invalid"]} />}
      </FormField>
      <FormSubmit className="w-full">Create account</FormSubmit>
    </Form>
  );
}
