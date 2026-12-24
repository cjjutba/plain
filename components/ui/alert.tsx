import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
 * A note inside the page. The card stays surface in every variant. Only the
 * icon takes the state colour, because colour means state.
 */
const alertVariants = cva(
  "relative grid w-full grid-cols-[0_minmax(0,1fr)] items-start gap-y-1 rounded-xl border border-line bg-surface px-4 py-3.5 text-[length:var(--fs-ui)] text-ink wrap-break-word shadow-(--elev-card) has-[>svg]:grid-cols-[16px_minmax(0,1fr)] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "[&>svg]:text-ink-2",
        ok: "[&>svg]:text-ok-ink",
        warn: "[&>svg]:text-warn-ink",
        danger: "[&>svg]:text-danger-ink",
        /* Another name for danger, the one buttons use. */
        destructive: "[&>svg]:text-danger-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/*
 * warn and danger interrupt a screen reader. The calm ones wait their turn.
 * Pass `role` to choose yourself: "note" for a box that is there from the start.
 */
function Alert({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role={variant === "warn" || variant === "danger" || variant === "destructive" ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 leading-snug font-medium", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 leading-relaxed text-ink-2 *:[a]:text-brand *:[a]:underline-offset-4 *:[a]:hover:underline",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertDescription, AlertTitle, alertVariants }
