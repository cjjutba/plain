import * as React from "react"

import { cn } from "@/lib/utils"

/** One key. Mono, because keys are data. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-fill px-1.5 font-mono text-[11px] leading-none font-normal text-ink-2 select-none",
        className
      )}
      {...props}
    />
  )
}

/** Keys pressed together, for example ⌘ and K. */
function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span dir="ltr" data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />
  )
}

export { Kbd, KbdGroup }
