import * as React from "react"

import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col gap-5 rounded-(--card-radius) border border-line bg-surface p-5 text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-card) [--avatar-ring:var(--surface)]",
        className
      )}
      {...props}
    />
  )
}

/** Title and description on the left, an optional CardAction on the right. */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 has-[>[data-slot=card-action]]:items-center",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({
  className,
  level = 3,
  ...props
}: React.ComponentProps<"h3"> & {
  /** The heading level, one below the heading above the card. It changes the tag and not the look. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}) {
  const Heading = `h${level}` as const

  return (
    <Heading
      data-slot="card-title"
      className={cn("col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("col-start-1 leading-relaxed text-ink-2", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("min-w-0", className)} {...props} />
}

/** Actions sit right, Cancel first. No grey band. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex flex-wrap items-center justify-end gap-2", className)}
      {...props}
    />
  )
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
