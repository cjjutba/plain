"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function Optional() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="optional-vat">
        VAT number
        <span className="font-normal text-ink-3">Optional</span>
      </Label>
      <Input id="optional-vat" placeholder="NL123456789B01" className="font-mono" />
    </div>
  )
}

export function WholeRow() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label className="rounded-lg border border-line px-3 py-2.5 hover:bg-hover">
        <Checkbox defaultChecked />
        Email me when a deploy fails
      </Label>
      <Label className="rounded-lg border border-line px-3 py-2.5 hover:bg-hover">
        <Checkbox />
        Email me when a comment mentions me
      </Label>
    </div>
  )
}

export function Dimmed() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex items-center gap-2.5">
        <Switch id="dimmed-archive" disabled />
        <Label htmlFor="dimmed-archive">Archive after 30 days</Label>
      </div>
      <Field disabled>
        <FieldLabel htmlFor="dimmed-domain">Custom domain</FieldLabel>
        <Input id="dimmed-domain" placeholder="app.acme.co" disabled />
      </Field>
    </div>
  )
}
