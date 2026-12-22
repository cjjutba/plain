"use client"

import { useState } from "react"

import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function Small() {
  const events = [
    ["Deploy succeeded", true],
    ["Deploy failed", true],
    ["Comment added", false],
  ] as const

  return (
    <div className="w-full max-w-sm">
      {events.map(([name, on], index) => (
        <div
          key={name}
          className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0"
        >
          <Label htmlFor={`webhook-${index}`}>{name}</Label>
          <Switch id={`webhook-${index}`} size="sm" defaultChecked={on} />
        </div>
      ))}
    </div>
  )
}

export function SavesOnChange() {
  const [on, setOn] = useState(false)
  const [saving, setSaving] = useState(false)

  function change(next: boolean) {
    setOn(next)
    setSaving(true)
    setTimeout(() => setSaving(false), 800)
  }

  return (
    <div className="flex w-full max-w-sm items-start justify-between gap-4">
      <div className="grid gap-1">
        <Label htmlFor="maintenance">Maintenance mode</Label>
        <p id="maintenance-hint" className="text-[13px] text-ink-2">
          Visitors see a notice instead of the site.
        </p>
      </div>
      <div className="flex items-center gap-2.5">
        <span role="status" className="text-[12.5px] text-ink-3">
          {saving ? "Saving" : ""}
        </span>
        <Switch
          id="maintenance"
          checked={on}
          onCheckedChange={change}
          disabled={saving}
          aria-describedby="maintenance-hint"
        />
      </div>
    </div>
  )
}

export function Disabled() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field orientation="horizontal" disabled>
        <FieldContent>
          <FieldLabel htmlFor="plan-sso">Single sign-on</FieldLabel>
          <FieldDescription>Available on the Business plan.</FieldDescription>
        </FieldContent>
        <Switch id="plan-sso" disabled />
      </Field>
      <Field orientation="horizontal" disabled>
        <FieldContent>
          <FieldLabel htmlFor="plan-audit">Audit log</FieldLabel>
          <FieldDescription>Always on for workspaces with more than 10 seats.</FieldDescription>
        </FieldContent>
        <Switch id="plan-audit" defaultChecked disabled />
      </Field>
    </FieldGroup>
  )
}
