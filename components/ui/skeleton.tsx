import * as React from "react"

import { cn } from "@/lib/utils"

/** A grey block that stands in for content while it loads. Size it with classes. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("animate-pulse rounded-lg bg-fill motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Skeleton }
