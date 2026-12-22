"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-2.5 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-4", className)}
      {...props}
    />
  )
}

/* Same border, size, fill and press as Checkbox, round instead of square. */
function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--ink)_24%,transparent)] bg-field transition-[background-color,border-color,scale] duration-(--motion-base) ease-spring outline-none after:absolute after:-inset-2 focus-visible:ring-3 focus-visible:ring-brand/20 enabled:active:scale-(--motion-press-sm) enabled:active:duration-(--motion-fast) enabled:active:ease-plain disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/14 data-[state=checked]:border-brand data-[state=checked]:bg-brand",
        className
      )}
      {...props}
    >
      {/* The dot grows out of the centre on the spring and shrinks away when another is picked. */}
      <RadioGroupPrimitive.Indicator
        forceMount
        data-slot="radio-group-indicator"
        className="size-1.5 scale-0 rounded-full bg-brand-ink transition-[scale] duration-(--motion-fast) ease-plain data-[state=checked]:scale-100 data-[state=checked]:duration-(--motion-base) data-[state=checked]:ease-spring motion-reduce:transition-none"
      />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
