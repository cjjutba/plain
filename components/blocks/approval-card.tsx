"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

type Decision = "allowed" | "denied"

/* Sample data. Pass your own through the props. */
const DETAILS = [
  { label: "To", value: "sam@northwind.dev" },
  { label: "Subject", value: "Payment for INV-0040" },
]

/*
 * An agent stops and asks before it does something. The card says what will
 * happen in full, so nobody approves a summary. Once answered it folds to
 * one line that stays in the thread as a record.
 */
function ApprovalCard({
  title = "Send this email?",
  description = "It goes out from billing@acme.dev right away.",
  details = DETAILS,
  command,
  allowLabel = "Send email",
  denyLabel = "Don't send",
  alwaysLabel,
  destructive = false,
  decision,
  onDecide,
  className,
}: {
  title?: string
  description?: React.ReactNode
  /** What it will act on, as label and value. */
  details?: { label: string; value: React.ReactNode }[]
  /** The exact command or query, when there is one. */
  command?: string
  /** Say what the button does. "Send email", not "OK". */
  allowLabel?: string
  denyLabel?: string
  /** The words beside a checkbox that skips the question next time. Leave out to hide it. */
  alwaysLabel?: string
  /** Makes the button red. Use it when the action can't be undone. */
  destructive?: boolean
  /** An answer saved earlier. */
  decision?: Decision
  /** If it throws, the card stays open and says so. */
  onDecide?: (decision: Decision, always: boolean) => Promise<void> | void
  className?: string
}) {
  const [own, setOwn] = React.useState<Decision | null>(null)
  const [pending, setPending] = React.useState<Decision | null>(null)
  const [always, setAlways] = React.useState(false)
  const [error, setError] = React.useState("")
  const answered = decision ?? own
  const id = React.useId()

  async function decide(next: Decision) {
    if (pending) return
    setPending(next)
    setError("")
    try {
      await onDecide?.(next, next === "allowed" && always)
      setOwn(next)
    } catch {
      setError("Your answer was not saved. Try again.")
    }
    setPending(null)
  }

  if (answered) {
    const Icon = answered === "allowed" ? CheckIcon : XIcon
    return (
      <p
        role="status"
        className={cn(
          "flex min-w-0 items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-[length:var(--fs-ui)] text-ink-2 animate-in fade-in-0 duration-(--motion-base)",
          className
        )}
      >
        <Icon aria-hidden className={cn("size-4 shrink-0", answered === "allowed" ? "text-ok-ink" : "text-ink-3")} />
        <span className="min-w-0">
          <span className="font-medium text-ink">{answered === "allowed" ? "Allowed" : "Not allowed"}</span>
          {": "}
          {title.replace(/\?$/, "")}
        </span>
      </p>
    )
  }

  return (
    <Card role="group" aria-labelledby={`${id}-title`} className={cn("gap-4", className)}>
      <CardHeader>
        <CardTitle id={`${id}-title`}>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      {details.length > 0 && (
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5">
          {details.map((detail) => (
            <React.Fragment key={detail.label}>
              <dt className="text-ink-2">{detail.label}</dt>
              <dd className="break-words">{detail.value}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      {command && (
        <pre className="max-h-52 overflow-auto rounded-xl bg-fill px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed break-words whitespace-pre-wrap">
          {command}
        </pre>
      )}

      <FieldError>{error}</FieldError>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        {alwaysLabel ? (
          <label className="flex items-center gap-2.5 text-ink-2">
            <Checkbox checked={always} onCheckedChange={(next) => setAlways(next === true)} />
            {alwaysLabel}
          </label>
        ) : null}
        <div className="ml-auto flex flex-wrap justify-end gap-2">
          <Button variant="outline" disabled={pending !== null} onClick={() => decide("denied")}>
            {pending === "denied" && <Spinner />}
            {denyLabel}
          </Button>
          <Button variant={destructive ? "destructive" : "default"} disabled={pending !== null} onClick={() => decide("allowed")}>
            {pending === "allowed" && <Spinner />}
            {allowLabel}
          </Button>
        </div>
      </div>
    </Card>
  )
}

export { ApprovalCard, type Decision }
