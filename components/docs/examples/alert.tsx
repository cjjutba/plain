"use client"

import { useState } from "react"

import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { InfoIcon } from "@/components/icons/info"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { XIcon } from "@/components/icons/x"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export function TitleOnly() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Imports run in the background</AlertTitle>
      </Alert>
      <Alert variant="ok">
        <CircleCheckIcon />
        <AlertTitle>Invoice INV-2041 was sent</AlertTitle>
      </Alert>
      <Alert variant="warn">
        <TriangleAlertIcon />
        <AlertTitle>Two seats are not assigned</AlertTitle>
      </Alert>
      <Alert variant="danger">
        <CircleAlertIcon />
        <AlertTitle>The last payment failed</AlertTitle>
      </Alert>
    </div>
  )
}

export function WithAction() {
  return (
    <Alert variant="danger" className="w-full max-w-md">
      <CircleAlertIcon />
      <AlertTitle>The last payment failed</AlertTitle>
      <AlertDescription>Your card ending 4242 was declined. Update it by the 28th to keep your plan.</AlertDescription>
      <Button size="sm" variant="outline" className="col-start-2 mt-2 justify-self-start">
        Update card
      </Button>
    </Alert>
  )
}

export function Dismissible() {
  const [open, setOpen] = useState(true)

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        Show the notice again
      </Button>
    )
  }

  return (
    <Alert className="w-full max-w-md pr-12">
      <InfoIcon />
      <AlertTitle>New billing page</AlertTitle>
      <AlertDescription>Invoices and payment methods now live under Settings.</AlertDescription>
      <Button
        size="icon-xs"
        variant="ghost"
        aria-label="Dismiss"
        className="absolute top-3 right-3"
        onClick={() => setOpen(false)}
      >
        <XIcon />
      </Button>
    </Alert>
  )
}
