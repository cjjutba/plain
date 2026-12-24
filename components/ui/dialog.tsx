"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { PortalHost, usePortalHost, useScrollStop } from "@/components/ui/portal-container"

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-overlay transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-(--motion-base)",
        className
      )}
      {...props}
    />
  )
}

/* The card rises 8px and grows from 95% as the tint fades in. Closing is a
   quick fade with almost no scale, so it gets out of the way.
   It is centred with margins, not a transform: a list opened inside it is
   placed against the screen, and a transform would cut it off at the card. */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  ref,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
  /** What a screen reader hears on the close button. */
  closeLabel?: string
}) {
  const { host, ...content } = usePortalHost(ref, props)

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain rounded-(--card-radius) border border-line bg-surface p-6 text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-pop) [--avatar-ring:var(--surface)] outline-none sm:max-w-[440px] transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-bottom-2 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-(--motion-fast) motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-enter-translate-y:0]!",
          className
        )}
        {...props}
        {...content}
      >
        <PortalHost value={host}>{children}</PortalHost>
        {showCloseButton && (
          <DialogPrimitive.Close data-slot="dialog-close" asChild>
            <Button variant="ghost" size="icon-sm" className="absolute end-4 top-4">
              <XIcon />
              <span className="sr-only">{closeLabel}</span>
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5 pe-8", className)} {...props} />
  )
}

/** The scrolling middle, between the header and the footer, for a form that may be taller than the screen. */
function DialogBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  const stop = useScrollStop(ref)

  return (
    <div
      data-slot="dialog-body"
      /* relative keeps the hidden inputs of a form inside the part that scrolls.
         Out to the edge of the card, so the scrollbar sits there and a focus outline is not cut off. */
      className={cn("relative focus-ring-inset -mx-6 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1", className)}
      {...stop}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  closeLabel = "Cancel",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a Cancel button that closes the dialog. */
  showCloseButton?: boolean
  closeLabel?: string
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">{closeLabel}</Button>
        </DialogPrimitive.Close>
      )}
      {children}
    </div>
  )
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-[17px] leading-snug font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "leading-relaxed text-ink-2 *:[a]:text-brand *:[a]:underline-offset-4 *:[a]:hover:underline",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
