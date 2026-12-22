"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Stepper, StepperItem } from "@/components/ui/stepper"

export function OrderTracking() {
  return (
    <Stepper value={2} orientation="vertical" aria-label="Order status" className="max-w-xs">
      <StepperItem title="Order placed" description="Dec 18, 09:14" />
      <StepperItem title="Packed" description="Dec 18, 15:40" />
      <StepperItem title="Shipped" description="Arriving on Dec 21" />
      <StepperItem title="Delivered" />
    </Stepper>
  )
}

export function TitlesOnly() {
  return (
    <Stepper value={1} aria-label="Import contacts" className="max-w-lg">
      <StepperItem title="Upload" />
      <StepperItem title="Map columns" />
      <StepperItem title="Review" />
      <StepperItem title="Import" />
    </Stepper>
  )
}

export function CheckoutFlow() {
  const steps = ["Shipping", "Payment", "Review"]
  const [step, setStep] = useState(0)

  return (
    <div className="w-full max-w-md rounded-card border border-line bg-surface p-5 shadow-card">
      <Stepper value={step} aria-label="Checkout">
        {steps.map((title) => (
          <StepperItem key={title} title={title} />
        ))}
      </Stepper>
      <div className="mt-6 grid min-h-[84px] content-start gap-1.5">
        {step === 0 && (
          <>
            <Label htmlFor="address">Street address</Label>
            <Input id="address" defaultValue="14 Harbour Road" />
          </>
        )}
        {step === 1 && (
          <>
            <Label htmlFor="card">Card number</Label>
            <Input id="card" inputMode="numeric" defaultValue="4242 4242 4242 4242" />
          </>
        )}
        {step === 2 && <p className="text-ink-2">2 items, $64.00, shipped to 14 Harbour Road.</p>}
        {step === 3 && <p className="text-ink-2">Order placed. A receipt is on its way.</p>}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <Button variant="outline" disabled={step === 0 || step === 3} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        {step < 3 ? (
          <Button onClick={() => setStep(step + 1)}>{step === 2 ? "Place order" : "Continue"}</Button>
        ) : (
          <Button variant="ghost" onClick={() => setStep(0)}>
            Start again
          </Button>
        )}
      </div>
    </div>
  )
}
