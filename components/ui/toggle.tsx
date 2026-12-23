"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Toggle as TogglePrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/* One button that stays pressed: bold, pin, mute. On is the grey fill. It
   presses like Button: down to --motion-press, back on the spring. The look
   reads aria-pressed, because a Tooltip around it takes data-state. */
const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-transparent font-medium whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow,scale] duration-(--motion-base) ease-spring will-change-[scale] active:scale-(--motion-press) active:duration-(--motion-fast) active:ease-plain select-none hover:bg-hover hover:text-ink focus-ring disabled:pointer-events-none disabled:opacity-45 aria-pressed:bg-fill aria-pressed:text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "",
        outline: "border-line bg-surface shadow-(--elev-card) aria-pressed:bg-fill",
      },
      size: {
        sm: "h-7 min-w-7 px-2 text-[13px] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-(--control) min-w-(--control) px-2.5 text-[length:var(--fs-ui)]",
        lg: "h-10 min-w-10 px-3 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
