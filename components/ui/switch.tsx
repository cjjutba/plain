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
           it stays against the far edge. The state is read from aria-checked,
           because a Tooltip around the switch takes data-state for itself. */
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-(--motion-base) ease-plain after:absolute after:-inset-x-2 after:-inset-y-1.5 focus-ring disabled:cursor-not-allowed disabled:opacity-50 bg-switch-off aria-checked:bg-brand motion-reduce:[--grow:0px]!",
        size === "sm"
          ? "h-[15px] w-[26px] [--thumb:11px] [--travel:11px] enabled:active:[--grow:3px]"
          : "h-[19px] w-8 [--thumb:15px] [--travel:13px] enabled:active:[--grow:4px]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block h-(--thumb) w-[calc(var(--thumb)+var(--grow,0px))] rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.18)] transition-[translate,width,background-color] duration-(--motion-base) ease-spring data-[state=checked]:translate-x-[calc(var(--travel)-var(--grow,0px))] data-[state=checked]:bg-brand-ink motion-reduce:transition-none rtl:data-[state=checked]:translate-x-[calc(var(--grow,0px)-var(--travel))]"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
