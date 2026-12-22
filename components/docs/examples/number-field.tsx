"use client"

import { useState } from "react"

import { Label } from "@/components/ui/label"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/number-field"

export function Seats() {
  const members = 8
  const [seats, setSeats] = useState<number | null>(10)
  const total = (seats ?? 0) * 12

  return (
    <div className="grid w-full max-w-sm justify-items-start gap-2">
      <NumberField id="plan-seats" value={seats} onValueChange={setSeats} min={members} max={100}>
        <Label htmlFor="plan-seats">Seats</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <p className="text-[13px] text-ink-2">{members} people are in this workspace, so you cannot go lower.</p>
      <p className="font-mono text-[12.5px] text-ink-3">
        {total.toLocaleString("en-US", { style: "currency", currency: "USD" })} a month
      </p>
    </div>
  )
}

export function Units() {
  return (
    <NumberField
      id="upload-limit"
      defaultValue={25}
      min={1}
      max={500}
      step={5}
      largeStep={50}
      format={{ style: "unit", unit: "megabyte", unitDisplay: "short" }}
    >
      <Label htmlFor="upload-limit">Upload limit</Label>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput className="w-[10ch]" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}

export function Decimals() {
  return (
    <NumberField
      id="line-height"
      defaultValue={1.5}
      min={1}
      max={3}
      step={0.1}
      largeStep={0.5}
      format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
    >
      <Label htmlFor="line-height">Line height</Label>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}
