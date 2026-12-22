"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * The box fills with the accent and the tick draws itself the way a hand
 * does: down the short arm, then up the long one. The indeterminate dash
 * draws from left to right. Pressing shrinks the box to --motion-press-sm
 * and it springs back.
 */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox relative flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-[color-mix(in_srgb,var(--ink)_24%,transparent)] bg-field text-brand-ink transition-[background-color,border-color,scale] duration-(--motion-base) ease-spring outline-none after:absolute after:-inset-2 focus-visible:ring-3 focus-visible:ring-brand/20 enabled:active:scale-(--motion-press-sm) enabled:active:duration-(--motion-fast) enabled:active:ease-plain disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/14 data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        forceMount
        data-slot="checkbox-indicator"
        className="pointer-events-none grid place-content-center text-current"
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3 [grid-area:1/1]"
        >
          <path
            d="M3 8.5l3.25 3.25L13 4.5"
            pathLength={1}
            strokeDasharray={1}
            className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-(--motion-fast) ease-plain group-data-[state=checked]/checkbox:[stroke-dashoffset:0] group-data-[state=checked]/checkbox:delay-[40ms] group-data-[state=checked]/checkbox:duration-(--motion-slow) motion-reduce:transition-none"
          />
          <path
            d="M4 8h8"
            pathLength={1}
            strokeDasharray={1}
            className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-(--motion-fast) ease-plain group-data-[state=indeterminate]/checkbox:[stroke-dashoffset:0] group-data-[state=indeterminate]/checkbox:duration-(--motion-base) motion-reduce:transition-none"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
