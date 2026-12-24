"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"

import { cn } from "@/lib/utils"
import { PortalHost, usePortalHost, useScrollStop } from "@/components/ui/portal-container"

/*
 * A panel that slides up from the bottom and can be dragged down to close.
 * For phones, where it sits under the thumb. On a wide screen, Sheet or
 * Dialog usually fits better.
 */
function Drawer({
  shouldScaleBackground = false,
  /* Vaul leaves the focus on the page behind unless it is told. */
  autoFocus = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root data-slot="drawer" shouldScaleBackground={shouldScaleBackground} autoFocus={autoFocus} {...props} />
}

function DrawerTrigger(props: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerClose(props: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerContent({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  const { host, ...content } = usePortalHost(ref, props)

  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay data-slot="drawer-overlay" className="fixed inset-0 z-50 bg-overlay" />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          /* Vaul owns the slide and the drag. Under reduced motion it appears in place. */
          "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88dvh] w-full max-w-[520px] flex-col rounded-t-[22px] border border-b-0 border-line bg-surface text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-pop) [--avatar-ring:var(--surface)] outline-none motion-reduce:animate-none! motion-reduce:transition-none!",
          className
        )}
        {...props}
        {...content}
      >
        <div aria-hidden className="mx-auto mt-2.5 h-1 w-9 shrink-0 rounded-full bg-[color-mix(in_srgb,var(--ink)_18%,transparent)]" />
        <PortalHost value={host}>{children}</PortalHost>
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="drawer-header" className={cn("flex flex-col gap-1.5 px-6 pt-5 pb-1", className)} {...props} />
}

/** The scrolling middle, between the header and the footer. */
function DrawerBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  const stop = useScrollStop(ref)

  return <div data-slot="drawer-body" className={cn("relative focus-ring-inset min-h-0 flex-1 overflow-y-auto px-6 py-4", className)} {...stop} {...props} />
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("flex flex-col gap-2 px-6 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]", className)}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-[17px] leading-snug font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("leading-relaxed text-ink-2", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
}
