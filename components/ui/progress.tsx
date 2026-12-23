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
  const known = typeof value === "number" && !Number.isNaN(value)
  /* Nothing to do yet, like 0 of 0 files, is an empty bar, not a full one. */
  const total = max > 0 ? max : 1
  const done = known && max > 0 ? Math.min(Math.max(value, 0), max) : 0

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={known ? done : null}
      max={total}
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_12%,transparent)]",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full bg-brand",
          known
            ? "w-full -translate-x-(--rest) transition-transform duration-(--motion-slow) ease-plain motion-reduce:transition-none rtl:translate-x-(--rest)"
            : "absolute left-0 w-2/5 animate-[progress-slide_1.4s_var(--motion-in-out)_infinite] motion-reduce:w-full motion-reduce:animate-pulse"
        )}
        style={known ? ({ "--rest": `${100 - (done / total) * 100}%` } as React.CSSProperties) : undefined}
      />
      {/* The keyframes travel with the component, so it needs no global CSS. */}
      {!known && (
        <style>{"@keyframes progress-slide{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}"}</style>
      )}
    </ProgressPrimitive.Root>
  )
}

export { Progress }
