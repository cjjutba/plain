"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-pill p-0.5 transition-colors outline-none after:absolute after:-inset-x-2 after:-inset-y-1.5 focus-visible:ring-3 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[19px] data-[size=default]:w-8 data-[size=sm]:h-[15px] data-[size=sm]:w-[26px] data-[state=checked]:bg-brand data-[state=unchecked]:bg-switch-off",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.18)] transition-transform duration-150 group-data-[size=default]/switch:size-[15px] group-data-[size=sm]/switch:size-[11px] data-[state=checked]:bg-brand-ink group-data-[size=default]/switch:data-[state=checked]:translate-x-[13px] group-data-[size=sm]/switch:data-[state=checked]:translate-x-[11px]"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
