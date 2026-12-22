"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Per = "month" | "year"
type PlanOption = {
  id: string
  name: string
  text: string
  /** For one seat, in cents, so there is no rounding. */
  price: { month: number; year: number }
  features: string[]
}
type Choice = { id: string; per: Per }

/* Sample data, cheapest first. Pass your own through `plans`. */
const PLANS: PlanOption[] = [
  { id: "free", name: "Free", text: "For trying it out.", price: { month: 0, year: 0 }, features: ["Up to 3 people", "250 issues", "1 GB of files"] },
  { id: "team", name: "Team", text: "For a team that ships together.", price: { month: 800, year: 8000 }, features: ["Up to 10 people", "Unlimited issues", "50 GB of files", "API keys and webhooks"] },
  { id: "business", name: "Business", text: "For several teams in one place.", price: { month: 1600, year: 16000 }, features: ["Unlimited people", "500 GB of files", "Audit log", "Single sign on", "Replies within 4 hours"] },
]

/* What your billing does with a change. Say it here, because people look for it before they press the button. */
const WHEN = {
  up: (date: string) => `It starts now. The difference is on your next invoice, on ${date}.`,
  down: (date: string, plan: string) => `You keep ${plan} until ${date}. Nothing is deleted.`,
  stay: (date: string) => `The change planned for ${date} is called off.`,
}

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/*
 * The plans side by side, by month or by year. Picking one opens a summary
 * with the new price before anything changes. Moving up starts now, moving
 * down waits for the next invoice and can be called off until then.
 */
function PlanPicker({
  plans = PLANS,
  defaultCurrent = { id: "team", per: "month" },
  seats = 6,
  renews = "2027-01-14",
  currency = "USD",
  onChange,
  className,
}: {
  /** Cheapest first. The order decides what is a move up. */
  plans?: PlanOption[]
  /** The plan the workspace is on. */
  defaultCurrent?: Choice
  /** How many people it pays for. */
  seats?: number
  /** The date of the next invoice, an ISO date. */
  renews?: string
  currency?: string
  /** Change the plan. Return nothing when it worked, or the message to show. */
  onChange?: (plan: string, per: Per) => Promise<string | void>
  className?: string
}) {
  const [current, setCurrent] = React.useState(defaultCurrent)
  /* A move down that waits for the next invoice. */
  const [planned, setPlanned] = React.useState<Choice | null>(null)
  const [per, setPer] = React.useState<Per>(defaultCurrent.per)
  const [open, setOpen] = React.useState(false)
  /* Stays set while the dialog closes, so the text does not change on the way out. */
  const [picked, setPicked] = React.useState<Choice>(defaultCurrent)
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  const date = day.format(new Date(renews))
  const find = (id: string) => plans.find((p) => p.id === id)
  const rank = (choice: Choice) => plans.findIndex((p) => p.id === choice.id) * 2 + (choice.per === "year" ? 1 : 0)
  const same = (a: Choice | null, b: Choice) => !!a && a.id === b.id && (a.per === b.per || find(a.id)?.price.month === 0)
  const move = (choice: Choice) => (same(current, choice) ? "stay" : rank(choice) > rank(current) ? "up" : "down")

  /* Whole amounts drop the cents: $8, but $6.67. */
  const money = (cents: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: Math.round(cents) % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(cents / 100)
  const total = (choice: Choice) => {
    const cents = (find(choice.id)?.price[choice.per] ?? 0) * seats
    return cents === 0 ? "Free" : `${money(cents)} a ${choice.per}`
  }

  const saving = Math.max(0, ...plans.map((p) => (p.price.month ? Math.round((1 - p.price.year / (p.price.month * 12)) * 100) : 0)))
  /* One main button: the first plan above the one they have. */
  const next = plans[plans.findIndex((p) => p.id === current.id) + 1]?.id

  function label(plan: PlanOption) {
    const choice = { id: plan.id, per }
    if (same(planned, choice)) return `Starts ${date}`
    if (same(current, choice)) return planned ? `Keep ${plan.name}` : "Your plan"
    if (plan.id === current.id) return per === "year" ? "Pay by year" : "Pay by month"
    return move(choice) === "up" ? `Upgrade to ${plan.name}` : `Move to ${plan.name}`
  }

  async function confirm() {
    if (pending) return
    setPending(true)
    setError("")
    try {
      const message = await onChange?.(picked.id, picked.per)
      if (message) setError(message)
      else {
        const name = find(picked.id)?.name
        const way = move(picked)
        if (way === "up") setCurrent(picked)
        setPlanned(way === "down" ? picked : null)
        setOpen(false)
        toast.success(way === "down" ? `You move to ${name} on ${date}` : way === "up" ? `You are on ${name}` : `You stay on ${name}`)
      }
    } catch {
      setError("The plan was not changed. Try again.")
    }
    setPending(false)
  }

  const now = find(current.id)
  const to = find(picked.id)
  const way = move(picked)

  return (
    <div className={cn("@container min-w-0 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="mb-6 flex justify-center">
        <ToggleGroup
          type="single"
          aria-label="Pay by"
          value={per}
          /* Pressing the active one again sends an empty value. Keep it on. */
          onValueChange={(value) => value && setPer(value as Per)}
        >
          <ToggleGroupItem value="month">Monthly</ToggleGroupItem>
          <ToggleGroupItem value="year">
            Yearly
            {saving > 0 && <span className="text-[12.5px] font-normal text-ink-2">Save {saving}%</span>}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <ul className="grid gap-4 @3xl:grid-cols-3">
        {plans.map((plan) => {
          const choice = { id: plan.id, per }
          const settled = same(planned, choice) || (same(current, choice) && !planned)
          const each = per === "year" ? plan.price.year / 12 : plan.price.month
          return (
            <li key={plan.id} className="grid">
              <Card className={cn(plan.id === current.id && "border-line-strong")}>
                <CardHeader>
                  <CardTitle className="flex h-6 items-center gap-2">
                    {plan.name}
                    {plan.id === current.id && <Badge>Your plan</Badge>}
                  </CardTitle>
                  <CardDescription>{plan.text}</CardDescription>
                </CardHeader>
                <div>
                  <p className="flex h-8 items-baseline gap-1.5">
                    <span className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{money(each)}</span>
                    {plan.price.month > 0 && <span className="text-ink-2">a person, a month</span>}
                  </p>
                  <p className="mt-2 text-[13px] text-ink-2">
                    {plan.price.month === 0 ? "Free for as long as you like" : `${total(choice)} for ${seats} ${seats === 1 ? "person" : "people"}`}
                  </p>
                </div>
                <Button
                  size="lg"
                  variant={plan.id === next ? "default" : "outline"}
                  disabled={settled}
                  onClick={() => {
                    setPicked(choice)
                    setError("")
                    setOpen(true)
                  }}
                >
                  {label(plan)}
                </Button>
                <ul className="grid gap-2.5 border-t border-line pt-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 leading-snug">
                      <CheckIcon aria-hidden className="mt-px size-4 shrink-0 text-ink-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          )
        })}
      </ul>

      <Dialog open={open} onOpenChange={(value) => !pending && setOpen(value)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{way === "stay" ? `Keep ${to?.name}?` : picked.id === current.id ? `Pay by ${picked.per}?` : `Move to ${to?.name}?`}</DialogTitle>
            <DialogDescription>{WHEN[way](date, now?.name ?? "")}</DialogDescription>
          </DialogHeader>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 rounded-xl bg-fill px-4 py-3.5">
            <dt className="text-ink-2">Now</dt>
            <dd className="text-right">
              {now?.price.month === 0 ? now.name : `${now?.name}, ${total(current)}`}
            </dd>
            <dt className="text-ink-2">{way === "down" ? `From ${date}` : "After"}</dt>
            <dd className="text-right font-medium">{to?.price.month === 0 ? to.name : `${to?.name}, ${total(picked)}`}</dd>
          </dl>
          <FieldError>{error}</FieldError>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={pending}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={confirm} disabled={pending}>
              {pending && <Spinner />}
              {way === "stay" ? `Keep ${to?.name}` : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { PLANS, PlanPicker, type PlanOption }
