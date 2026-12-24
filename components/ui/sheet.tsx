"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { PortalHost, usePortalHost, useScrollStop } from "@/components/ui/portal-container"

function Sheet(props: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

/*
 * Chosen here rather than with data-[side=…] classes, which are stronger than a
 * plain className: w-[600px] on SheetContent has to win. The padding on the
 * edges it touches grows for a notch or a home bar.
 */
const sides = {
  right:
    "inset-y-0 right-0 w-[min(380px,calc(100%-3rem))] border-l pt-[max(1.5rem,env(safe-area-inset-top))] pr-[max(1.5rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
  left:
    "inset-y-0 left-0 w-[min(380px,calc(100%-3rem))] border-r pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
  top:
    "inset-x-0 top-0 max-h-[calc(100dvh-3rem)] border-b pt-[max(1.5rem,env(safe-area-inset-top))] data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
  bottom:
    "inset-x-0 bottom-0 max-h-[calc(100dvh-3rem)] border-t pb-[max(1.5rem,env(safe-area-inset-bottom))] data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
}

/** A panel that slides in from one edge, over the same overlay as Dialog. */
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  closeLabel = "Close",
  ref,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
  /** What a screen reader hears on the close button. */
  closeLabel?: string
}) {
  const { host, ...content } = usePortalHost(ref, props)

  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay
        data-slot="sheet-overlay"
        className="fixed inset-0 z-50 bg-overlay transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-(--motion-base)"
      />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain border-line bg-surface p-6 text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-pop) [--avatar-ring:var(--surface)] transition-none ease-plain outline-none data-[state=open]:animate-in data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:duration-(--motion-base) motion-reduce:data-[state=open]:fade-in-0 motion-reduce:data-[state=closed]:fade-out-0 motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]! motion-reduce:[--tw-exit-translate-x:0]! motion-reduce:[--tw-exit-translate-y:0]!",
          sides[side],
          className
        )}
        {...props}
        {...content}
      >
        <PortalHost value={host}>{children}</PortalHost>
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <Button variant="ghost" size="icon-sm" className="absolute end-4 top-4">
              <XIcon />
              <span className="sr-only">{closeLabel}</span>
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5 pe-8", className)} {...props} />
  )
}

/** The scrolling middle, between the header and the footer. */
function SheetBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  const stop = useScrollStop(ref)

  return (
    <div
      data-slot="sheet-body"
      /* Out to the edge of the panel, so the scrollbar sits there and a focus outline is not cut off. */
      className={cn("relative focus-ring-inset -mx-6 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1", className)}
      {...stop}
      {...props}
    />
  )
}

/** Actions sit at the bottom right, Cancel first. */
function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-[17px] leading-snug font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("leading-relaxed text-ink-2", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
