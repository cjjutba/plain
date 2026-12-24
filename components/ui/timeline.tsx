import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * Events in order, newest first or oldest first, joined by a line. Each
 * item has a dot, a title, a time in mono and an optional body.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex w-full min-w-0 flex-col text-[length:var(--fs-ui)]", className)}
      {...props}
    />
  )
}

function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="timeline-item"
      className={cn(
        "relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 pb-6 before:absolute before:top-7 before:bottom-1 before:start-[11.5px] before:w-px before:bg-line last:pb-0 last:before:hidden",
        className
      )}
      {...props}
    />
  )
}

/** The mark on the line. Pass an icon as children for a 24px badge, or nothing for a dot. */
function TimelineDot({
  className,
  tone = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: "default" | "ok" | "warn" | "danger" | "brand"
}) {
  return (
    <span
      aria-hidden
      data-slot="timeline-dot"
      data-tone={tone}
      className={cn(
        "relative z-10 col-start-1 grid size-6 place-items-center rounded-full text-ink-2 data-[tone=brand]:text-brand data-[tone=danger]:text-danger-ink data-[tone=ok]:text-ok-ink data-[tone=warn]:text-warn-ink [&_svg]:size-3.5",
        children ? "bg-fill" : "after:size-2 after:rounded-full after:bg-current",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline-content" className={cn("col-start-2 flex min-w-0 flex-col gap-1 wrap-break-word", className)} {...props} />
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="timeline-title" className={cn("leading-6 font-medium text-ink", className)} {...props} />
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return <time data-slot="timeline-time" className={cn("font-mono text-[12px] text-ink-2", className)} {...props} />
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="timeline-description" className={cn("leading-relaxed text-ink-2", className)} {...props} />
  )
}

export { Timeline, TimelineContent, TimelineDescription, TimelineDot, TimelineItem, TimelineTime, TimelineTitle }
