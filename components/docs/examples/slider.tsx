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
import { Slider } from "@/components/ui/slider"

export function WithNumberField() {
  const [opacity, setOpacity] = useState(80)

  return (
    <div className="grid w-full max-w-md gap-3">
      <Label htmlFor="opacity-value">Layer opacity</Label>
      <div className="flex items-center gap-5">
        <Slider
          value={[opacity]}
          onValueChange={(values) => setOpacity(values[0])}
          aria-label="Layer opacity"
          getValueText={(value) => `${value}%`}
          className="flex-1"
        />
        <NumberField
          id="opacity-value"
          value={opacity}
          onValueChange={(next) => setOpacity(next ?? 0)}
          min={0}
          max={100}
        >
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </div>
    </div>
  )
}

export function Range() {
  const [budget, setBudget] = useState([500, 2500])
  const money = (amount: number) => `$${amount.toLocaleString("en-US")}`

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex items-center justify-between">
        <Label id="budget-label">Monthly budget</Label>
        <span className="font-mono text-[12.5px] text-ink-2">
          {money(budget[0])} to {money(budget[1])}
        </span>
      </div>
      <Slider
        value={budget}
        onValueChange={setBudget}
        min={0}
        max={5000}
        step={100}
        minStepsBetweenThumbs={5}
        aria-labelledby="budget-label"
        thumbLabels={["From", "To"]}
        getValueText={money}
      />
      <p className="text-[13px] text-ink-2">The thumbs stay at least $500 apart.</p>
    </div>
  )
}

export function Vertical() {
  const channels = [
    ["Brightness", 70, false],
    ["Contrast", 45, false],
    ["Saturation", 30, true],
  ] as const

  return (
    <div className="flex h-44 items-stretch justify-center gap-10">
      {channels.map(([name, value, disabled]) => (
        <div key={name} className="grid grid-rows-[1fr_auto] justify-items-center gap-3">
          <Slider defaultValue={[value]} orientation="vertical" disabled={disabled} aria-label={name} />
          <span className="text-[13px] text-ink-2">{name}</span>
        </div>
      ))}
    </div>
  )
}
