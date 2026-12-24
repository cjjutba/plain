"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { PortalHost, usePortalHost, useScrollStop } from "@/components/ui/portal-container"

/*
 * A dialog that has to be answered. It does not close on an outside click,
 * and focus starts on Cancel. Use it to confirm something that cannot be
 * undone, and Dialog for everything else.
 */
function AlertDialog(props: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger(props: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
}

/* Centred with margins, not a transform, for the same reason as DialogContent. */
function AlertDialogContent({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  const { host, ...content } = usePortalHost(ref, props)

  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay
        data-slot="alert-dialog-overlay"
        className="fixed inset-0 isolate z-50 bg-overlay transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-(--motion-base)"
      />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(
          "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain rounded-(--card-radius) border border-line bg-surface p-6 text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-pop) [--avatar-ring:var(--surface)] outline-none sm:max-w-[420px] transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-bottom-2 data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-(--motion-fast) motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-enter-translate-y:0]!",
          className
        )}
        {...props}
        {...content}
      >
        <PortalHost value={host}>{children}</PortalHost>
      </AlertDialogPrimitive.Content>
    </AlertDialogPrimitive.Portal>
  )
}

function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-1.5", className)} {...props} />
}

/** The scrolling middle, between the header and the footer. Cancel and the action stay in reach. */
function AlertDialogBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  const stop = useScrollStop(ref)

  return (
    <div
      data-slot="alert-dialog-body"
      className={cn("relative focus-ring-inset -mx-6 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1", className)}
      {...stop}
      {...props}
    />
  )
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("text-[17px] leading-snug font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("leading-relaxed text-ink-2", className)}
      {...props}
    />
  )
}

/** The confirming button. variant="destructive" is the one solid red button in the kit. */
function AlertDialogAction({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> & {
  /** "danger" is another name for destructive. */
  variant?: "default" | "destructive" | "danger"
}) {
  return (
    <AlertDialogPrimitive.Action
      data-slot="alert-dialog-action"
      className={cn(
        buttonVariants(),
        (variant === "destructive" || variant === "danger") && "bg-danger-fill text-white hover:bg-[color-mix(in_srgb,var(--danger-fill),black_12%)]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel
      data-slot="alert-dialog-cancel"
      className={cn(buttonVariants({ variant: "outline" }), className)}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
}
