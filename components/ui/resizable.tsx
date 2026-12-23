"use client"

import * as React from "react"
import { Group, Panel, Separator } from "react-resizable-panels"

import { cn } from "@/lib/utils"

/*
 * Panels that share a box and can be dragged wider or narrower. The handle
 * is a hairline with a wider area to grab. Focus it and the arrow keys
 * resize too.
 */
function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof Group>) {
  return <Group data-slot="resizable-panel-group" className={cn("h-full w-full", className)} {...props} />
}

function ResizablePanel({ className, ...props }: React.ComponentProps<typeof Panel>) {
  return <Panel data-slot="resizable-panel" className={cn("min-h-0 min-w-0", className)} {...props} />
}

function ResizableHandle({
  className,
  withHandle = false,
  ...props
}: React.ComponentProps<typeof Separator> & {
  /** Show a small grip in the middle of the line. */
  withHandle?: boolean
}) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "relative flex shrink-0 items-center justify-center bg-line focus-ring focus-visible:outline-offset-0 transition-colors duration-(--motion-fast) ease-plain after:absolute hover:bg-line-strong focus-visible:bg-brand data-[separator=active]:bg-brand aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:-inset-y-1.5 aria-[orientation=vertical]:h-full aria-[orientation=vertical]:w-px aria-[orientation=vertical]:after:-inset-x-1.5 aria-[orientation=vertical]:after:inset-y-0",
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden
          className="z-10 shrink-0 rounded-full border border-line bg-surface shadow-(--elev-card) [[aria-orientation=horizontal]>&]:h-1.5 [[aria-orientation=horizontal]>&]:w-7 [[aria-orientation=vertical]>&]:h-7 [[aria-orientation=vertical]>&]:w-1.5"
        />
      )}
    </Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
