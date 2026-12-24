"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { PlusIcon } from "@/components/icons/plus"
import { cn } from "@/lib/utils"

function Accordion({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("border-t border-line text-[length:var(--fs-ui)]", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-line", className)}
      {...props}
    />
  )
}

/** The plus turns into a cross when the item is open. */
function AccordionTrigger({
  className,
  children,
  level = 3,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  /** The heading level around the button, one below the heading above the accordion. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}) {
  const Heading = `h${level}` as const

  return (
    <AccordionPrimitive.Header asChild>
      <Heading className="flex">
        <AccordionPrimitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            "group/accordion-trigger flex flex-1 items-center justify-between gap-4 rounded-lg py-4 text-start font-medium wrap-anywhere text-ink focus-ring disabled:pointer-events-none disabled:opacity-45",
            className
          )}
          {...props}
        >
          {children}
          <span
            aria-hidden
            className="grid size-6 shrink-0 place-items-center rounded-full bg-fill text-ink-2 transition-transform duration-(--motion-base) ease-spring group-data-[state=open]/accordion-trigger:rotate-45 motion-reduce:transition-none"
          >
            <PlusIcon play="none" className="size-3.5" />
          </span>
        </AccordionPrimitive.Trigger>
      </Heading>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      /* 4px wider than the text on each side, or the box cuts the focus outline of what is in it. */
      className="-mx-1 overflow-hidden ease-plain data-[state=open]:animate-accordion-down data-[state=open]:duration-(--motion-slow) data-[state=closed]:animate-accordion-up data-[state=closed]:duration-(--motion-base) motion-reduce:animate-none!"
      {...props}
    >
      <div className={cn("px-1 pt-1 pb-5 leading-relaxed wrap-break-word text-ink-2", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
