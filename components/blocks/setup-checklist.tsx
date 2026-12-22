"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type SetupStep = {
  id: string
  title: string
  text: string
  /** What the button says. */
  action: string
  done?: boolean
}

/* Sample data. Pass your own through `defaultSteps`. */
const SAMPLE: SetupStep[] = [
  { id: "workspace", title: "Name your workspace", text: "People see the name when you invite them.", action: "Name it", done: true },
  { id: "invite", title: "Invite your team", text: "Add the people you work with. They get an email with a link to join.", action: "Invite people" },
  { id: "import", title: "Bring in your issues", text: "Import a CSV file, or start from an empty list.", action: "Import a file" },
  { id: "notify", title: "Choose your notifications", text: "Pick what you get by email and what stays in the inbox.", action: "Open settings" },
]

/*
 * The first things to do in a new workspace. The first open step is unfolded.
 * Finishing one unfolds the next. When every step is done, it says so and can
 * be put away for good.
 */
function SetupChecklist({
  defaultSteps = SAMPLE,
  onAction,
  onSkip,
  onDismiss,
  className,
}: {
  defaultSteps?: SetupStep[]
  /** Do the step. Return false if it was not finished, and it stays open. */
  onAction?: (id: string) => Promise<boolean | void> | boolean | void
  /** Called when someone marks a step done without doing it here. */
  onSkip?: (id: string) => void
  /** Called when the card is closed. Save it, so it stays away. */
  onDismiss?: () => void
  className?: string
}) {
  const [steps, setSteps] = React.useState(defaultSteps)
  const [open, setOpen] = React.useState(defaultSteps.find((s) => !s.done)?.id ?? "")
  const [pending, setPending] = React.useState("")
  const [shown, setShown] = React.useState(true)

  const done = steps.filter((s) => s.done).length
  const all = done === steps.length

  function finish(id: string) {
    const next = steps.map((s) => (s.id === id ? { ...s, done: true } : s))
    setSteps(next)
    /* The next open one after this, or the first one left. */
    const from = next.findIndex((s) => s.id === id)
    setOpen((next.slice(from).find((s) => !s.done) ?? next.find((s) => !s.done))?.id ?? "")
  }

  async function act(id: string) {
    setPending(id)
    try {
      if ((await onAction?.(id)) !== false) finish(id)
    } catch {
      /* It did not finish. The step stays open to try again. */
    } finally {
      setPending("")
    }
  }

  if (!shown) return null

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{all ? "You are all set" : "Set up your workspace"}</CardTitle>
        <CardDescription aria-live="polite">
          {done} of {steps.length} done
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close the checklist"
            onClick={() => {
              setShown(false)
              onDismiss?.()
            }}
          >
            <XIcon />
          </Button>
        </CardAction>
      </CardHeader>

      <Progress value={done} max={steps.length} aria-label="Setup" />

      <Accordion type="single" collapsible value={open} onValueChange={setOpen} className="-my-2 border-0">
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
            <AccordionContent className="pb-4 pl-8">
              <p>{step.text}</p>
              {!step.done && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <Button size="sm" disabled={pending !== ""} onClick={() => act(step.id)}>
                    {step.action}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={pending !== ""}
                    onClick={() => {
                      finish(step.id)
                      onSkip?.(step.id)
                    }}
                  >
                    Mark as done
                  </Button>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  )
}

export { SetupChecklist, type SetupStep }
