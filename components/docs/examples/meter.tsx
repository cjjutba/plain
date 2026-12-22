"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Meter, MeterLabel, MeterTrack, MeterValue } from "@/components/ui/meter"

export function StorageQuota() {
  const limit = 10
  const [used, setUsed] = useState(6.5)
  const tone = used >= limit ? "danger" : used >= limit * 0.8 ? "warn" : "default"

  return (
    <div className="grid w-full max-w-xs gap-4">
      <Meter value={used} max={limit} getAriaValueText={() => `${used.toFixed(1)} of ${limit} GB used`}>
        <MeterLabel>Storage</MeterLabel>
        <MeterValue>{() => `${used.toFixed(1)} of ${limit} GB`}</MeterValue>
        <MeterTrack tone={tone} />
      </Meter>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={used >= limit}
          onClick={() => setUsed((u) => Math.min(limit, u + 1.5))}
        >
          Add 1.5 GB
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setUsed(6.5)}>
          Reset
        </Button>
      </div>
    </div>
  )
}

export function BudgetUsed() {
  const currency = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const

  return (
    <div className="grid w-full max-w-xs gap-6">
      <Meter
        value={3200}
        max={5000}
        locale="en-US"
        format={currency}
        getAriaValueText={(spent) => `${spent} of $5,000 spent`}
      >
        <MeterLabel>Ad budget</MeterLabel>
        <MeterValue>{(spent) => `${spent} of $5,000`}</MeterValue>
        <MeterTrack />
      </Meter>
      <Meter
        value={4780}
        max={5000}
        locale="en-US"
        format={currency}
        getAriaValueText={(spent) => `${spent} of $5,000 spent`}
      >
        <MeterLabel>Cloud spend</MeterLabel>
        <MeterValue>{(spent) => `${spent} of $5,000`}</MeterValue>
        <MeterTrack tone="warn" />
      </Meter>
    </div>
  )
}

export function CustomRange() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Meter
        value={4.2}
        min={1}
        max={5}
        locale="en-US"
        format={{ maximumFractionDigits: 1 }}
        getAriaValueText={(score) => `${score} out of 5`}
      >
        <MeterLabel>Customer satisfaction</MeterLabel>
        <MeterValue>{(score) => `${score} out of 5`}</MeterValue>
        <MeterTrack />
      </Meter>
      <Meter
        value={42}
        min={-100}
        max={100}
        locale="en-US"
        format={{ signDisplay: "exceptZero" }}
        getAriaValueText={(score) => `Net promoter score ${score}`}
      >
        <MeterLabel>Net promoter score</MeterLabel>
        <MeterValue>{(score) => score}</MeterValue>
        <MeterTrack />
      </Meter>
    </div>
  )
}
