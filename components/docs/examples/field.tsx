"use client"

import { useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ErrorOnBlur() {
  const [email, setEmail] = useState("maya@acme")
  const [touched, setTouched] = useState(false)
  const error = touched && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a full email address, like maya@acme.co." : ""

  return (
    <Field invalid={Boolean(error)} className="w-full max-w-sm">
      <FieldLabel htmlFor="billing-email">Billing email</FieldLabel>
      <Input
        id="billing-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={Boolean(error)}
        aria-describedby="billing-email-hint billing-email-error"
      />
      <FieldDescription id="billing-email-hint">Invoices go to this address.</FieldDescription>
      <FieldError id="billing-email-error">{error}</FieldError>
    </Field>
  )
}

export function Fieldset() {
  const options = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "never", label: "Never" },
  ]

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Email digest</FieldLegend>
      <FieldDescription>How often we send a summary of project activity.</FieldDescription>
      <RadioGroup defaultValue="weekly">
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-2.5">
            <RadioGroupItem value={option.value} id={`digest-${option.value}`} />
            <Label htmlFor={`digest-${option.value}`}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}

export function BillingDetails() {
  return (
    <FieldGroup className="w-full max-w-md">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <Field>
          <FieldLabel htmlFor="details-first">First name</FieldLabel>
          <Input id="details-first" defaultValue="Maya" autoComplete="given-name" />
        </Field>
        <Field>
          <FieldLabel htmlFor="details-last">Last name</FieldLabel>
          <Input id="details-last" defaultValue="Chen" autoComplete="family-name" />
        </Field>
      </div>
      <Field>
        <FieldLabel htmlFor="details-company">Company</FieldLabel>
        <Input id="details-company" defaultValue="Acme BV" autoComplete="organization" />
        <FieldDescription>Printed at the top of every invoice.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="details-country">Country</FieldLabel>
        <Select defaultValue="nl">
          <SelectTrigger id="details-country" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nl">Netherlands</SelectItem>
            <SelectItem value="ph">Philippines</SelectItem>
            <SelectItem value="us">United States</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="details-email-invoices" defaultChecked className="-mt-px" />
        <FieldContent>
          <FieldLabel htmlFor="details-email-invoices">Send invoices by email</FieldLabel>
          <FieldDescription>A PDF arrives on the first of each month.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}
