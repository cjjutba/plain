import * as React from "react"

import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * An input with something fixed at either end: an icon, a unit, a prefix
 * like https://, or a small button. The group is the field, so the border
 * and the focus ring wrap all of it.
 */
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(fieldWrapClasses, "h-(--control) items-center", className)}
      {...props}
    />
  )
}

function InputGroupAddon({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
}) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex h-full shrink-0 items-center gap-1.5 text-[length:var(--fs-ui)] whitespace-nowrap text-ink-2 select-none data-[align=end]:order-last data-[align=end]:pr-2.5 data-[align=start]:pl-2.5 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&>[data-slot=button]]:-mx-1.5",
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
