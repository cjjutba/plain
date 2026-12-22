import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * Buttons joined into one control. Only the two ends keep the pill's round
 * corners, and neighbours share a border.
 */
function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        "inline-flex w-fit items-stretch *:relative *:rounded-none *:focus-visible:z-10 data-[orientation=horizontal]:*:not-first:-ml-px data-[orientation=horizontal]:*:first:rounded-l-full data-[orientation=horizontal]:*:last:rounded-r-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:*:not-first:-mt-px data-[orientation=vertical]:*:first:rounded-t-xl data-[orientation=vertical]:*:last:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}

/** Fixed text inside a group, a unit or a count beside the buttons. */
function ButtonGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="button-group-text"
      className={cn(
        "inline-flex items-center border border-line bg-fill px-3 text-[length:var(--fs-ui)] text-ink-2",
        className
      )}
      {...props}
    />
  )
}

export { ButtonGroup, ButtonGroupText }
