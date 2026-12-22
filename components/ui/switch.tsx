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
        /* --thumb is the knob, --travel how far it moves, --grow how much it
           stretches while pressed. The checked knob moves back by --grow so
           it stays against the right edge. */
        "peer group/switch relative inline-flex shrink-0 items-center rounded-pill p-0.5 transition-colors duration-(--motion-base) ease-plain outline-none after:absolute after:-inset-x-2 after:-inset-y-1.5 focus-visible:ring-3 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[19px] data-[size=default]:w-8 data-[size=default]:[--thumb:15px] data-[size=default]:[--travel:13px] data-[size=sm]:h-[15px] data-[size=sm]:w-[26px] data-[size=sm]:[--thumb:11px] data-[size=sm]:[--travel:11px] data-[state=checked]:bg-brand data-[state=unchecked]:bg-switch-off enabled:active:[--grow:4px] data-[size=sm]:enabled:active:[--grow:3px]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block h-(--thumb) w-[calc(var(--thumb)+var(--grow,0px))] rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.18)] transition-[translate,width,background-color] duration-(--motion-base) ease-spring data-[state=checked]:translate-x-[calc(var(--travel)-var(--grow,0px))] data-[state=checked]:bg-brand-ink"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
