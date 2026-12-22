"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"

import { MinusIcon } from "@/components/icons/minus"
import { PlusIcon } from "@/components/icons/plus"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

const stepClasses =
  "flex w-8 shrink-0 items-center justify-center text-ink-2 transition-colors duration-(--motion-fast) ease-plain focus-ring-inset select-none hover:bg-hover hover:text-ink focus-visible:bg-hover data-[disabled]:pointer-events-none data-[disabled]:opacity-40 [&_svg]:size-3.5"

/*
 * A number with minus and plus on either side. Arrow keys step it, Shift
 * steps by ten, and min, max, step and format come from the root.
 */
function NumberField({
  className,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Root>) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("flex w-fit flex-col gap-1.5", className)}
      {...props}
    />
  )
}

function NumberFieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Group>) {
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      className={cn(fieldWrapClasses, "h-(--control) items-stretch overflow-hidden", className)}
      {...props}
    />
  )
}

function NumberFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Input>) {
  return (
    <NumberFieldPrimitive.Input
      data-slot="number-field-input"
      className={cn(bareInputClasses, "w-[7ch] px-2 text-center tabular-nums", className)}
      {...props}
    />
  )
}

function NumberFieldDecrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Decrement>) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-field-decrement"
      className={cn(stepClasses, "border-r border-line", className)}
      {...props}
    >
      {children ?? <MinusIcon />}
    </NumberFieldPrimitive.Decrement>
  )
}

function NumberFieldIncrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NumberFieldPrimitive.Increment>) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-field-increment"
      className={cn(stepClasses, "border-l border-line", className)}
      {...props}
    >
      {children ?? <PlusIcon />}
    </NumberFieldPrimitive.Increment>
  )
}

export {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
}
