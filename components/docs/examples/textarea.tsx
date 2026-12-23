"use client"

import { useState } from "react"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function WithCounter() {
  const limit = 280
  const [summary, setSummary] = useState("Checkout fails on Safari 17 when the cart has a gift card.")

  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="counter-summary">Issue summary</Label>
      <Textarea
        id="counter-summary"
        value={summary}
        maxLength={limit}
        onChange={(event) => setSummary(event.target.value)}
        aria-describedby="counter-count"
        className="min-h-24"
      />
      <p id="counter-count" className="text-right font-mono text-[12.5px] text-ink-2 tabular-nums">
        {summary.length} / {limit}
      </p>
    </div>
  )
}

export function MaxHeight() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="max-notes">Release notes</Label>
      <Textarea
        id="max-notes"
        className="max-h-40 min-h-24"
        defaultValue={[
          "Fixed the export button on the invoices page.",
          "Added a filter for overdue invoices.",
          "Moved billing settings under Workspace.",
          "Removed the old CSV import.",
          "Sped up the projects list.",
          "Fixed a crash when a comment has no author.",
          "Added dark mode to the public roadmap.",
          "Changed the default sort to last updated.",
        ].join("\n")}
      />
    </div>
  )
}

export function WithError() {
  const [steps, setSteps] = useState("")
  const [touched, setTouched] = useState(false)
  const error = touched && steps.trim().length < 20 ? "Add at least 20 characters so we can reproduce it." : ""

  return (
    <Field invalid={Boolean(error)} className="w-full max-w-sm">
      <FieldLabel htmlFor="repro-steps">Steps to reproduce</FieldLabel>
      <Textarea
        id="repro-steps"
        value={steps}
        onChange={(event) => setSteps(event.target.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={Boolean(error)}
        aria-describedby="repro-steps-error"
        placeholder="Open the cart, add a gift card, press Pay."
        className="min-h-24"
      />
      <FieldError id="repro-steps-error">{error}</FieldError>
    </Field>
  )
}
