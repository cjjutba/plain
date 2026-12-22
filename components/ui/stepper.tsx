"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { cn } from "@/lib/utils"

type Step = { index: number; last: boolean; state: "done" | "current" | "upcoming" }

const StepContext = React.createContext<Step>({ index: 0, last: true, state: "upcoming" })

/*
 * Where someone is in a fixed sequence. `value` is the current step,
 * counted from 0. Steps before it show a check, steps after it are grey.
 * It shows progress and does not move between steps on its own.
 */
function Stepper({
  className,
  value,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<"ol"> & {
  value: number
  orientation?: "horizontal" | "vertical"
}) {
  const steps = React.Children.toArray(children)

  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        "group/stepper flex w-full min-w-0 text-[length:var(--fs-ui)] data-[orientation=horizontal]:items-start data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    >
      {steps.map((step, index) => (
        <StepContext.Provider
          key={index}
          value={{
            index,
            last: index === steps.length - 1,
            state: index < value ? "done" : index === value ? "current" : "upcoming",
          }}
        >
          {step}
        </StepContext.Provider>
      ))}
    </ol>
  )
}

function StepperItem({
  className,
  title,
  description,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
}) {
  const { index, last, state } = React.useContext(StepContext)

  return (
    <li
      data-slot="stepper-item"
      data-state={state}
      aria-current={state === "current" ? "step" : undefined}
      className={cn(
        "group/step relative flex min-w-0 gap-3 group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:last:flex-none group-data-[orientation=vertical]/stepper:pb-6 group-data-[orientation=vertical]/stepper:last:pb-0",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3 group-data-[orientation=vertical]/stepper:flex-col group-data-[orientation=vertical]/stepper:self-stretch">
        <span
          aria-hidden
          className="grid size-6 shrink-0 place-items-center rounded-full bg-fill font-mono text-[12px] text-ink-3 transition-[background-color,color] duration-(--motion-base) ease-plain group-data-[state=current]/step:bg-ink group-data-[state=current]/step:text-page group-data-[state=done]/step:bg-ink group-data-[state=done]/step:text-page"
        >
          {state === "done" ? (
            <CheckIcon
              variant="solid"
              play="mount"
              className="size-3 animate-in fade-in-0 zoom-in-50 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!"
            />
          ) : (
            index + 1
          )}
        </span>
        {!last && (
          <span
            aria-hidden
            className="relative overflow-hidden rounded-pill bg-line group-data-[orientation=horizontal]/stepper:mr-3 group-data-[orientation=horizontal]/stepper:h-px group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=vertical]/stepper:absolute group-data-[orientation=vertical]/stepper:top-8 group-data-[orientation=vertical]/stepper:bottom-2 group-data-[orientation=vertical]/stepper:left-3 group-data-[orientation=vertical]/stepper:w-px"
          >
            {/* The line fills in the reading direction once the step is done. */}
            <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-[scale] duration-(--motion-slow) ease-plain group-data-[orientation=vertical]/stepper:origin-top group-data-[orientation=vertical]/stepper:scale-x-100 group-data-[orientation=vertical]/stepper:scale-y-0 group-data-[state=done]/step:scale-100 motion-reduce:transition-none" />
          </span>
        )}
      </div>
      <div className="min-w-0 group-data-[orientation=horizontal]/stepper:pr-4 group-data-[orientation=vertical]/stepper:pt-0.5">
        <p className="leading-tight font-medium text-ink group-data-[state=upcoming]/step:text-ink-2">
          {title}
          {state === "done" && <span className="sr-only"> (done)</span>}
        </p>
        {description && <p className="mt-1 text-[13px] leading-snug text-ink-3">{description}</p>}
      </div>
    </li>
  )
}

export { Stepper, StepperItem }
