import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * What a list shows before it has anything in it: an icon, a title, one
 * line on what goes here, and the action that adds the first item.
 */
function EmptyState({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex w-full flex-col items-center justify-center px-6 py-10 text-center text-[length:var(--fs-ui)]",
        className
      )}
      {...props}
    />
  )
}

function EmptyStateIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="empty-state-icon"
      className={cn(
        "mb-4 grid size-10 place-items-center rounded-xl bg-fill text-ink-2 [&_svg:not([class*='size-'])]:size-[18px]",
        className
      )}
      {...props}
    />
  )
}

function EmptyStateTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="empty-state-title"
      className={cn("text-[15px] leading-snug font-semibold text-ink", className)}
      {...props}
    />
  )
}

function EmptyStateDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-state-description"
      className={cn("mt-1.5 max-w-[42ch] leading-relaxed text-pretty text-ink-2", className)}
      {...props}
    />
  )
}

function EmptyStateActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn("mt-5 flex flex-wrap items-center justify-center gap-2", className)}
      {...props}
    />
  )
}

export { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle }
