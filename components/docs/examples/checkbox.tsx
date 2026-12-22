"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

export function SelectAll() {
  const invoices = ["INV-2039", "INV-2040", "INV-2041"]
  const [picked, setPicked] = useState(["INV-2041"])
  const all = picked.length === invoices.length ? true : picked.length > 0 ? "indeterminate" : false

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        <Checkbox
          id="invoices-all"
          checked={all}
          onCheckedChange={(next) => setPicked(next === true ? invoices : [])}
        />
        <Label htmlFor="invoices-all">Select all invoices</Label>
      </div>
      {invoices.map((invoice) => (
        <div key={invoice} className="flex items-center gap-2.5">
          <Checkbox
            id={invoice}
            checked={picked.includes(invoice)}
            onCheckedChange={(next) =>
              setPicked(next === true ? [...picked, invoice] : picked.filter((item) => item !== invoice))
            }
          />
          <Label htmlFor={invoice} className="font-mono">
            {invoice}
          </Label>
        </div>
      ))}
      <p className="text-[13px] text-ink-2">
        {picked.length} of {invoices.length} selected
      </p>
    </div>
  )
}

export function WithDescription() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field orientation="horizontal">
        <Checkbox id="notify-mentions" defaultChecked className="mt-0.5" />
        <FieldContent>
          <FieldLabel htmlFor="notify-mentions">Mentions</FieldLabel>
          <FieldDescription>Email me when someone tags me in a comment.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="notify-deploys" className="mt-0.5" />
        <FieldContent>
          <FieldLabel htmlFor="notify-deploys">Deploys</FieldLabel>
          <FieldDescription>Email me when a deploy to production fails.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}

export function MustAccept() {
  const [accepted, setAccepted] = useState(false)
  const [tried, setTried] = useState(false)
  const error = tried && !accepted ? "Accept the terms to create the workspace." : ""

  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field orientation="horizontal" invalid={Boolean(error)}>
        <Checkbox
          id="terms-accept"
          checked={accepted}
          onCheckedChange={(next) => setAccepted(next === true)}
          aria-invalid={Boolean(error)}
          aria-describedby="terms-accept-error"
          className="mt-0.5"
        />
        <FieldContent>
          <FieldLabel htmlFor="terms-accept">I agree to the terms of service</FieldLabel>
          <FieldError id="terms-accept-error">{error}</FieldError>
        </FieldContent>
      </Field>
      <Button onClick={() => setTried(true)}>Create workspace</Button>
    </div>
  )
}
