"use client"

import * as React from "react"

import { problemIn, useBusy, useFollowed } from "@/lib/block-hooks"
import { attempt, type ActionError } from "@/lib/block-utils"
import { CheckIcon } from "@/components/icons/check"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"

type SetupStep = {
  id: string
  title: string
  text: string
  /** What the button says. */
  action: string
  done?: boolean
}

/* One empty list, so a missing prop is the same value on every render. */
const NONE: SetupStep[] = []

/*
 * The first things to do in a new workspace. The first open step is unfolded.
 * Finishing one unfolds the next. A button that only opens a page finishes
 * nothing: the step is done when your data says so. When every step is done,
 * it says so and can be put away for good. With no steps there is no card.
 */
function SetupChecklist({
  defaultSteps = NONE,
  onAction,
  onSkip,
  onDismiss,
  className,
}: {
  /** The steps. New data you pass shows as soon as nothing is being saved. */
  defaultSteps?: SetupStep[]
  /** Do the step, or open the page for it. Answer true when it is done here and now. Anything else leaves it open, and `{ error }` says why. */
  onAction?: (id: string) => Promise<boolean | ActionError | void> | boolean | ActionError | void
  /** Save that someone marked a step as done. Leave out to hide the button. */
  onSkip?: (id: string) => Promise<ActionError | void> | ActionError | void
  /** Save that the card was closed, so it stays away. Leave out to hide the button. */
  onDismiss?: () => Promise<ActionError | void> | ActionError | void
  className?: string
}) {
  /* What runs: "do" or "skip", and the id of the step. */
  const { busy, start, fail: stop } = useBusy<string>()
  const [steps, setSteps] = useFollowed(defaultSteps, busy !== null)
  /*
   * The step someone unfolded, and if it was done then. Until then it is the
   * first open one, and again once your data marks the unfolded one as done.
   */
  const [chosen, setChosen] = React.useState<{ id: string; done: boolean } | null>(null)
  const [problem, setProblem] = React.useState<{ id: string; text: string } | null>(null)
  const [shown, setShown] = React.useState(true)
  const card = React.useRef<HTMLDivElement>(null)
  const finished = React.useRef(false)

  const isDone = (id: string) => !!steps.find((s) => s.id === id)?.done
  const pinned = chosen && (!chosen.id || (chosen.done === isDone(chosen.id) && steps.some((s) => s.id === chosen.id)))
  const open = pinned ? chosen.id : (steps.find((s) => !s.done)?.id ?? "")
  const done = steps.filter((s) => s.done).length
  const all = done === steps.length

  /* The button of a finished step is gone, so the focus moves to the step that opened, or to the title. */
  React.useEffect(() => {
    if (!finished.current) return
    finished.current = false
    ;(card.current?.querySelector<HTMLElement>("[data-slot=accordion-trigger][data-state=open]") ?? card.current?.querySelector("h2"))?.focus()
  }, [steps])

  function finish(id: string) {
    const next = steps.map((s) => (s.id === id ? { ...s, done: true } : s))
    setSteps(next)
    /* The next open one after this, or the first one left. */
    const from = next.findIndex((s) => s.id === id)
    setChosen({ id: (next.slice(from).find((s) => !s.done) ?? next.find((s) => !s.done))?.id ?? "", done: false })
    finished.current = true
  }

  async function run(kind: "do" | "skip", id: string) {
    if (busy) return
    start(`${kind}:${id}`)
    setProblem(null)
    const result = await attempt<unknown>(() => (kind === "do" ? onAction?.(id) : onSkip?.(id)), "That did not work. Try again.")
    const text = result.ok ? problemIn(result.value) : result.message
    if (text) setProblem({ id, text })
    else if (kind === "skip" || (result.ok && result.value === true)) finish(id)
    stop()
  }

  async function dismiss() {
    setShown(false)
    const result = await attempt(() => onDismiss?.(), "The checklist was not closed. Try again.")
    if (result.ok) return
    setProblem({ id: "", text: result.message })
    setShown(true)
  }

  if (!shown || steps.length === 0) return null

  return (
    <Card ref={card} className={className}>
      <CardHeader>
        <h2 tabIndex={-1} className="col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em] outline-none">
          {all ? "You are all set" : "Set up your workspace"}
        </h2>
        <CardDescription aria-live="polite">
          {done} of {steps.length} done
        </CardDescription>
        {onDismiss && (
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="Close the checklist" onClick={dismiss}>
              <XIcon />
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <FieldError>{problem?.id === "" && problem.text}</FieldError>

      <Progress value={done} max={steps.length} aria-label="Setup" />

      <Accordion type="single" collapsible value={open} onValueChange={(id) => setChosen({ id, done: isDone(id) })} className="-my-2 border-0">
        {steps.map((step) => (
          <AccordionItem key={step.id} value={step.id} className="last:border-0">
            <AccordionTrigger className="py-3">
              <span className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-(--motion-base) ease-plain",
                    step.done ? "border-transparent bg-ok text-page" : "border-ink-3"
                  )}
                >
                  {step.done && (
                    <CheckIcon
                      variant="solid"
                      play="mount"
                      className="size-3 animate-in zoom-in-50 duration-(--motion-base) ease-spring motion-reduce:animate-none"
                    />
                  )}
                </span>
                <span className={cn("min-w-0", step.done && "font-normal text-ink-2")}>{step.title}</span>
                {step.done && <span className="sr-only">Done</span>}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4 ps-8">
              <p>{step.text}</p>
              {!step.done && (onAction || onSkip) && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {onAction && (
                    <Button size="sm" disabled={busy !== null} onClick={() => run("do", step.id)}>
                      {busy === `do:${step.id}` && <Spinner />}
                      {step.action}
                    </Button>
                  )}
                  {onSkip && (
                    <Button size="sm" variant="ghost" disabled={busy !== null} onClick={() => run("skip", step.id)}>
                      {busy === `skip:${step.id}` && <Spinner />}
                      Mark as done
                    </Button>
                  )}
                </div>
              )}
              {!step.done && problem?.id === step.id && <FieldError className="mt-3">{problem.text}</FieldError>}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  )
}

export { SetupChecklist, type SetupStep }
