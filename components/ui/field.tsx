import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

/*
 * One labelled control: label, the control, then a hint or an error.
 * orientation="horizontal" puts the control beside the text, for a switch
 * or a checkbox. Set `invalid` and the label and message turn red.
 */
function Field({
  className,
  orientation = "vertical",
  invalid = false,
  disabled = false,
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "vertical" | "horizontal"
  invalid?: boolean
  disabled?: boolean
}) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid || undefined}
      data-disabled={disabled}
      className={cn(
        "group flex min-w-0 gap-1.5 data-[orientation=horizontal]:items-start data-[orientation=horizontal]:gap-3 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

/** The label and hint of a horizontal field, stacked beside the control. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="field-content" className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />
  )
}

function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn("group-data-[invalid]:text-danger-ink in-[fieldset:disabled]:opacity-50", className)}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-[13px] leading-snug wrap-break-word text-ink-2", className)}
      {...props}
    />
  )
}

/** Renders nothing when it has no children, so it can stay in the markup. */
function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  if (!children) return null

  return (
    <p
      role="alert"
      data-slot="field-error"
      className={cn("text-[13px] leading-snug wrap-break-word text-danger-ink animate-in fade-in-0 slide-in-from-top-1 duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!", className)}
      {...props}
    >
      {children}
    </p>
  )
}

/** Fields stacked with the spacing a form uses. */
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("flex flex-col gap-5", className)} {...props} />
}

/** A disabled fieldset dims its legend and labels. The controls in it dim themselves. */
function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex min-w-0 flex-col gap-3", className)}
      {...props}
    />
  )
}

function FieldLegend({ className, ...props }: React.ComponentProps<"legend">) {
  return (
    <legend
      data-slot="field-legend"
      className={cn("mb-3 text-[13px] leading-none font-medium text-ink in-[fieldset:disabled]:opacity-50", className)}
      {...props}
    />
  )
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
}
