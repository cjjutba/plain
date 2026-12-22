"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * How far a task has got. Leave `value` out while the length is unknown and
 * the bar slides from side to side instead.
 */
function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const known = typeof value === "number"

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-pill bg-[color-mix(in_srgb,var(--ink)_12%,transparent)]",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-pill bg-brand",
          known
            ? "w-full transition-transform duration-(--motion-slow) ease-plain motion-reduce:transition-none"
            : "w-2/5 animate-[progress-slide_1.4s_var(--motion-in-out)_infinite] motion-reduce:w-full motion-reduce:animate-pulse"
        )}
        style={known ? { transform: `translateX(-${100 - (value / max) * 100}%)` } : undefined}
      />
      {/* The keyframes travel with the component, so it needs no global CSS. */}
      {!known && (
        <style>{"@keyframes progress-slide{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}"}</style>
      )}
    </ProgressPrimitive.Root>
  )
}

export { Progress }
