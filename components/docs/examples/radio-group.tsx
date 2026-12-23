"use client"

import { useState } from "react"

import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

export function BillingCycle() {
  const [cycle, setCycle] = useState("yearly")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <RadioGroup value={cycle} onValueChange={setCycle} orientation="horizontal" aria-label="Billing cycle">
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="monthly" id="cycle-monthly" />
          <Label htmlFor="cycle-monthly">Monthly</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="yearly" id="cycle-yearly" />
          <Label htmlFor="cycle-yearly">Yearly</Label>
        </div>
      </RadioGroup>
      <p className="text-[13px] text-ink-2">
        {cycle === "yearly" ? "$120 a year, two months free." : "$12 a month."}
      </p>
    </div>
  )
}

export function ShippingCards() {
  const options = [
    { value: "standard", title: "Standard", text: "3 to 5 days, free", disabled: false },
    { value: "express", title: "Express", text: "Next day, $9", disabled: false },
    { value: "same-day", title: "Same day", text: "Not available for this address", disabled: true },
  ]

  return (
    <RadioGroup defaultValue="standard" aria-label="Shipping" className="w-full max-w-sm">
      {options.map((option) => (
        <Label
          key={option.value}
          className={cn(
            "items-start gap-3 rounded-lg border border-line p-3 leading-snug has-[[data-state=checked]]:border-brand",
            option.disabled && "cursor-not-allowed bg-fill text-ink-2"
          )}
        >
          <RadioGroupItem value={option.value} disabled={option.disabled} className="mt-px" />
          <span className="grid gap-1">
            {option.title}
            <span className={cn("font-normal", option.disabled ? "text-ink-2" : "text-ink-2")}>{option.text}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  )
}

export function MustChoose() {
  const [visibility, setVisibility] = useState("")
  const error = visibility ? "" : "Choose who can see this repository."

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Visibility</FieldLegend>
      <RadioGroup value={visibility} onValueChange={setVisibility} aria-describedby="visibility-error">
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="private" id="visibility-private" aria-invalid={Boolean(error)} />
          <Label htmlFor="visibility-private">Private, only the team</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="public" id="visibility-public" aria-invalid={Boolean(error)} />
          <Label htmlFor="visibility-public">Public, anyone with the link</Label>
        </div>
      </RadioGroup>
      <FieldError id="visibility-error">{error}</FieldError>
    </FieldSet>
  )
}
