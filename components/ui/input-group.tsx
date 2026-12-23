"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * An input with something fixed at either end: an icon, a unit, a prefix
 * like https://, or a small button. The group is the field, so the border
 * and the focus ring wrap all of it, and a press on the fixed part goes to
 * the input.
 */
function InputGroup({ className, onMouseDown, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      onMouseDown={(event) => {
        onMouseDown?.(event)
        const group = event.currentTarget
        /* A dialog or a page around the group can have a tabindex too, so look no further than the group. */
        const part = (event.target as Element).closest("a, button, input, label, select, textarea, [tabindex]")
        /* React also sends the presses in a popover opened from an addon, which is somewhere else on the page. */
        if (event.defaultPrevented || !group.contains(event.target as Element)) return
        if (part && part !== group && group.contains(part)) return
        const input = group.querySelector("input")
        if (!input || input.disabled) return
        event.preventDefault()
        input.focus()
      }}
      className={cn(
        fieldWrapClasses,
        /* The whole group dims when it is disabled, so a disabled button in it does not dim again. */
        "h-(--control) items-center has-[input:disabled]:[&_[data-slot=button]]:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & {
  align?: "inline-start" | "inline-end"
}) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex h-full shrink-0 items-center gap-1.5 text-[length:var(--fs-ui)] whitespace-nowrap text-ink-2 select-none data-[align=inline-end]:order-last data-[align=inline-end]:pe-2.5 data-[align=inline-start]:ps-2.5 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&>[data-slot=button]]:-mx-1.5",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input-group-input"
      className={cn(bareInputClasses, "h-full px-2.5", className)}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupInput }
