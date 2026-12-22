"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Spinner } from "@/components/ui/spinner"

type AgentStep = {
  id: string
  title: string
  state: "waiting" | "running" | "done" | "failed"
  /** A file, a query, a short result. Shown after the title. */
  note?: string
  /** What came back. The step opens to show it. */
  output?: string
}

/* Sample data. Pass your own through `steps`. */
const SAMPLE: AgentStep[] = [
  { id: "1", title: "Searched invoices", note: "status:overdue", state: "done", output: "INV-0040  Northwind  $36  due Dec 10\nINV-0037  Fabrikam   $48  due Dec 19" },
  { id: "2", title: "Read the payment log", note: "INV-0040", state: "done", output: "Dec 10 09:02  charge failed: card_declined\nDec 13 09:02  charge failed: card_declined" },
  { id: "3", title: "Looked up the contact", note: "Northwind", state: "failed", output: "No billing contact on file. Used the account owner." },
  { id: "4", title: "Wrote a reminder", state: "done" },
]

const STATE = { waiting: "Waiting", running: "Running", done: "Done", failed: "Failed" }

const rowClasses =
  "flex w-full min-w-0 items-center gap-2.5 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
const chevronClasses =
  "size-3.5 shrink-0 text-ink-3 transition-transform duration-(--motion-base) ease-plain group-data-[state=open]/steps:rotate-90 motion-reduce:transition-none"

/*
 * What an agent did on the way to its answer. While it works the list is
 * open and the header names the step it is on. When it is done the list
 * folds to one line, unless you opened or closed it yourself.
 */
function AgentSteps({
  steps = SAMPLE,
  seconds,
  className,
}: {
  steps?: AgentStep[]
  /** How long it took, once it is done. */
  seconds?: number
  className?: string
}) {
  const current = steps.findLast((s) => s.state === "running")
  const working = steps.some((s) => s.state === "running" || s.state === "waiting")
  /* Null until someone presses the header. From then on it is theirs. */
  const [picked, setPicked] = React.useState<boolean | null>(null)
  const count = `${steps.length} ${steps.length === 1 ? "step" : "steps"}`

  if (steps.length === 0) return null

  return (
    <Collapsible
      open={picked ?? working}
      onOpenChange={setPicked}
      className={cn("min-w-0 text-[length:var(--fs-ui)] text-ink", className)}
    >
      <CollapsibleTrigger className={cn(rowClasses, "group/steps w-fit max-w-full py-1 text-ink-2 transition-colors hover:text-ink")}>
        {working && <Spinner className="size-3.5" label="Working" />}
        <span className="truncate font-medium">
          {working ? (current?.title ?? "Working") : seconds === undefined ? count : `Worked for ${duration(seconds)}, ${count}`}
        </span>
        <ChevronRightIcon aria-hidden play="none" className={chevronClasses} />
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ol className="pt-2">
          {steps.map((step) => (
            <li
              key={step.id}
              /* The line runs from this mark to the next one. */
              className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 pb-3 before:absolute before:top-6 before:bottom-0.5 before:left-[9.5px] before:w-px before:bg-line last:pb-1 last:before:hidden"
            >
              <span
                className={cn(
                  "grid size-5 place-items-center",
                  step.state === "failed" ? "text-danger" : step.state === "done" ? "text-ok" : "text-ink-3"
                )}
              >
                {step.state === "running" ? (
                  <Spinner className="size-3.5" label={STATE.running} />
                ) : (
                  <>
                    <span className="sr-only">{STATE[step.state]}</span>
                    {step.state === "done" && <CheckIcon aria-hidden play="mount" className="size-3.5" strokeWidth={1.75} />}
                    {step.state === "failed" && <XIcon aria-hidden play="mount" className="size-3.5" strokeWidth={1.75} />}
                    {step.state === "waiting" && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
                  </>
                )}
              </span>
              {step.output ? (
                <Collapsible className="min-w-0">
                  <CollapsibleTrigger className={cn(rowClasses, "group/steps")}>
                    <StepLine step={step} />
                    <ChevronRightIcon aria-hidden play="none" className={chevronClasses} />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <pre className="mt-2 max-h-52 overflow-auto rounded-xl bg-fill px-3.5 py-2.5 font-mono text-[12px] leading-relaxed">
                      {step.output}
                    </pre>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <div className={rowClasses}>
                  <StepLine step={step} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  )
}

function StepLine({ step }: { step: AgentStep }) {
  return (
    <>
      <span className={cn("max-w-full shrink-0 truncate leading-5", step.state === "waiting" && "text-ink-3")}>{step.title}</span>
      {step.note && <span className="min-w-0 truncate font-mono text-[12px] text-ink-3">{step.note}</span>}
    </>
  )
}

/** 8 becomes 8s, and 95 becomes 1m 35s. */
function duration(seconds: number) {
  const whole = Math.max(1, Math.round(seconds))
  return whole < 60 ? `${whole}s` : `${Math.floor(whole / 60)}m ${whole % 60}s`
}

export { AgentSteps, type AgentStep }
