"use client";

import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function FieldDemo() {
  return (
    <FieldGroup className="w-full max-w-[300px]">
      <Field>
        <FieldLabel htmlFor="field-name">Workspace name</FieldLabel>
        <Input id="field-name" defaultValue="Acme" aria-describedby="field-name-hint" />
        <FieldDescription id="field-name-hint">Shown in the sidebar and on invoices.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="field-url">URL</FieldLabel>
        <Input id="field-url" defaultValue="acme inc" aria-invalid aria-describedby="field-url-error" />
        <FieldError id="field-url-error">Use letters, numbers and dashes only.</FieldError>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="field-public">Public workspace</FieldLabel>
          <FieldDescription id="field-public-hint">Anyone with the link can view it.</FieldDescription>
        </FieldContent>
        <Switch id="field-public" aria-describedby="field-public-hint" />
      </Field>
    </FieldGroup>
  );
}
