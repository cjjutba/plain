"use client"

import * as React from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"

import { cn } from "@/lib/utils"

/*
 * A measurement inside a known range: storage used, seats taken, a score.
 * Progress is for a task that will finish. A meter just reads a level.
 * Built on Base UI, because Radix has no meter.
 */
function Meter({ className, ...props }: React.ComponentProps<typeof MeterPrimitive.Root>) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)_fit-content(60%)] items-baseline gap-x-3 gap-y-2 text-[length:var(--fs-ui)]", className)}
      {...props}
    />
  )
}

function MeterLabel({ className, ...props }: React.ComponentProps<typeof MeterPrimitive.Label>) {
  return <MeterPrimitive.Label data-slot="meter-label" className={cn("font-medium wrap-break-word text-ink", className)} {...props} />
}

function MeterValue({ className, ...props }: React.ComponentProps<typeof MeterPrimitive.Value>) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn("text-end text-[13px] text-ink-2 tabular-nums", className)}
      {...props}
    />
  )
}

/** The bar. `tone` colours the fill by state: fine, getting close, over. */
function MeterTrack({
  className,
  tone = "default",
  ...props
}: React.ComponentProps<typeof MeterPrimitive.Track> & {
  tone?: "default" | "ok" | "warn" | "danger"
}) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      data-tone={tone}
      className={cn(
        "group/meter col-span-2 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_12%,transparent)]",
        className
      )}
      {...props}
    >
      <MeterPrimitive.Indicator
        data-slot="meter-indicator"
        className="rounded-full bg-ink transition-[width,background-color] duration-(--motion-slow) ease-plain group-data-[tone=danger]/meter:bg-danger group-data-[tone=ok]/meter:bg-ok group-data-[tone=warn]/meter:bg-warn motion-reduce:transition-none"
      />
    </MeterPrimitive.Track>
  )
}

export { Meter, MeterLabel, MeterTrack, MeterValue }
