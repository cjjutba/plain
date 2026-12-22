"use client"

import * as React from "react"

import { ask, useFollowed, type Answer } from "@/lib/block-hooks"
import { formatDate, minorUnits, money } from "@/lib/block-utils"
import { CheckIcon } from "@/components/icons/check"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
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
  /** For one seat, in the smallest unit of the currency, such as cents, so there is no rounding. */
  price: { month: number; year: number }
  features: string[]
}
type Choice = { id: string; per: Per }
type Way = keyof typeof WHEN

/* Columns on a wide page, by how many plans there are. */
const COLUMNS = ["", "", "@xl:grid-cols-2", "@3xl:grid-cols-3", "@xl:grid-cols-2 @5xl:grid-cols-4"]


/*
 * What your billing does with a change. Say it here, because people look for
 * it before they press the button. There is no date when nothing renews.
 */
const WHEN = {
  up: (date: string) => (date ? `It starts now. The difference is on your next invoice, on ${date}.` : "It starts now."),
  down: (date: string, plan: string) => `You keep ${plan} until ${date || "the time you paid for is over"}. Nothing is deleted.`,
  stay: (date: string) => (date ? `The change planned for ${date} is called off.` : "The change you planned is called off."),
}

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/*
 * The plans side by side, by month or by year. Picking one opens a summary
 * with the new price before anything changes. Moving up starts now, moving
 * down waits for the next invoice and can be called off until then.
 */
function PlanPicker({
  plans,
  defaultCurrent = null,
  defaultPlanned = null,
  seats = 1,
  renews,
  currency = "USD",
  onChange,
  onCancelPlanned,
  className,
}: {
  /** Cheapest first. The order decides what is a move up. */
  plans: PlanOption[]
  /** The plan the workspace is on. Leave it out when it has none yet. */
  defaultCurrent?: Choice | null
  /** The smaller plan that is on its way, from your server, so it still shows after a reload. */
  defaultPlanned?: Choice | null
  /** How many people it pays for. */
  seats?: number
  /** The date of the next invoice, an ISO date. Leave it out when there is none, as on a free plan. */
  renews?: string
  currency?: string
  /** Change the plan. Return nothing when it worked, or the message to show. Leave out and the plans can only be read. */
  onChange?: (plan: string, per: Per) => Promise<Answer> | Answer
  /** Call off the move that is planned. Without it, onChange is called with the plan they have. */
  onCancelPlanned?: () => Promise<Answer> | Answer
  className?: string
}) {
  const [pending, setPending] = React.useState(false)
  const [current, setCurrent] = useFollowed<Choice | null>(defaultCurrent, pending)
  /* A move down that waits for the next invoice. */
  const [planned, setPlanned] = useFollowed<Choice | null>(defaultPlanned, pending)
  /* What the switch says. Until someone uses it, it is how they pay now. */
  const [chosenPer, setPer] = React.useState<Per | null>(null)
  const per = chosenPer ?? current?.per ?? "month"
  const [open, setOpen] = React.useState(false)
  /* What the summary shows. It stays as it was while the dialog closes, so the text does not change on the way out. */
  const [picked, setPicked] = React.useState<{ choice: Choice; way: Way; from: Choice | null; date: string } | null>(null)
  const [error, setError] = React.useState("")
  const list = React.useRef<HTMLUListElement>(null)

  const find = (id: string | undefined) => plans.find((p) => p.id === id)
  const free = (plan: PlanOption | undefined) => plan?.price.month === 0 && plan.price.year === 0
  const now = find(current?.id)
  /* Nobody gets an invoice for a free plan. */
  const date = !now || free(now) ? "" : formatDate(renews, day)
  const rank = (choice: Choice) => plans.findIndex((p) => p.id === choice.id) * 2 + (choice.per === "year" ? 1 : 0)
  const same = (a: Choice | null, b: Choice) => !!a && a.id === b.id && (a.per === b.per || free(find(a.id)))
  const move = (choice: Choice): Way => (same(current, choice) ? "stay" : !now || !current || rank(choice) > rank(current) ? "up" : "down")

  /* Whole amounts drop the decimals: $8, but $6.67. */
  const price = (amount: number) => money(amount, currency, Math.round(amount) % minorUnits(currency) ? {} : { minimumFractionDigits: 0 })
  const total = (choice: Choice) => {
    const amount = (find(choice.id)?.price[choice.per] ?? 0) * seats
    return amount === 0 ? "Free" : `${price(amount)} a ${choice.per}`
  }

  function summary(choice: Choice | null) {
    const plan = find(choice?.id)
    if (!plan || !choice) return "No plan"
    return free(plan) ? plan.name : `${plan.name}, ${total(choice)}`
  }

  const saving = Math.max(0, ...plans.map((p) => (p.price.month ? Math.round((1 - p.price.year / (p.price.month * 12)) * 100) : 0)))
  /* One main button: the first plan above the one they have. */
  const next = plans[plans.findIndex((p) => p.id === current?.id) + 1]?.id

  function label(plan: PlanOption) {
    const choice = { id: plan.id, per }
    if (same(planned, choice)) return date ? `Starts ${date}` : "Starts later"
    if (same(current, choice)) return planned ? `Keep ${plan.name}` : "Your plan"
    if (plan.id === current?.id) return per === "year" ? "Pay by year" : "Pay by month"
    if (!now) return `Choose ${plan.name}`
    return move(choice) === "up" ? `Upgrade to ${plan.name}` : `Move to ${plan.name}`
  }

  const to = find(picked?.choice.id)
  const from = find(picked?.from?.id)
  const way = picked?.way ?? "stay"

  async function confirm() {
    if (pending || !picked) return
    const { choice } = picked
    setPending(true)
    setError("")
    const message = await ask(
      () => (way === "stay" && onCancelPlanned ? onCancelPlanned() : onChange?.(choice.id, choice.per)),
      way === "stay" ? "The change was not called off. Try again." : "The plan was not changed. Try again."
    )
    setPending(false)
    if (message) return setError(message)
    if (way === "up") setCurrent(choice)
    setPlanned(way === "down" ? choice : null)
    setOpen(false)
    toast.success(way === "down" ? `You move to ${to?.name} ${date ? `on ${date}` : "later"}` : way === "up" ? `You are on ${to?.name}` : `You stay on ${to?.name}`)
  }

  /* The button that opened the summary is off once that is the plan, so its card takes the focus. */
  function refocus(event: Event) {
    event.preventDefault()
    const item = list.current?.querySelector<HTMLElement>(`[data-plan="${CSS.escape(picked?.choice.id ?? "")}"]`)
    ;(item?.querySelector<HTMLElement>("button:enabled") ?? item)?.focus()
  }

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

      <ul ref={list} className={cn("grid gap-4", COLUMNS[Math.min(plans.length, 4)])}>
        {plans.map((plan) => {
          const choice = { id: plan.id, per }
          const settled = same(planned, choice) || (same(current, choice) && !planned)
          const mine = plan.id === current?.id
          const each = per === "year" ? plan.price.year / 12 : plan.price.month
          return (
            <li key={plan.id} data-plan={plan.id} tabIndex={-1} className="grid rounded-(--card-radius) focus-ring">
              <Card className={cn(mine && "border-line-strong")}>
                <CardHeader>
                  <h2 className="col-start-1 flex h-6 items-center gap-2 text-[15px] leading-snug font-semibold tracking-[-0.01em]">
                    {plan.name}
                    {mine && <Badge>Your plan</Badge>}
                  </h2>
                  <CardDescription>{plan.text}</CardDescription>
                </CardHeader>
                <div>
                  <p className="flex h-8 items-baseline gap-1.5">
                    <span className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{price(each)}</span>
                    {!free(plan) && <span className="text-ink-2">a person, a month</span>}
                  </p>
                  <p className="mt-2 text-[13px] text-ink-2">
                    {free(plan) ? "Free for as long as you like" : `${total(choice)} for ${seats} ${seats === 1 ? "person" : "people"}`}
                  </p>
                </div>
                {onChange && (
                  <Button
                    size="lg"
                    variant={plan.id === next ? "default" : "outline"}
                    disabled={settled}
                    onClick={() => {
                      setPicked({ choice, way: move(choice), from: current, date })
                      setError("")
                      setOpen(true)
                    }}
                  >
                    {label(plan)}
                  </Button>
                )}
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
        <DialogContent onCloseAutoFocus={refocus}>
          <DialogHeader>
            <DialogTitle>{way === "stay" ? `Keep ${to?.name}?` : to === from ? `Pay by ${picked?.choice.per}?` : `Move to ${to?.name}?`}</DialogTitle>
            <DialogDescription>{WHEN[way](picked?.date ?? "", from?.name ?? "")}</DialogDescription>
          </DialogHeader>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 rounded-xl bg-fill px-4 py-3.5">
            <dt className="text-ink-2">Now</dt>
            <dd className="text-right">{summary(picked?.from ?? null)}</dd>
            <dt className="text-ink-2">{way === "down" && picked?.date ? `From ${picked.date}` : "After"}</dt>
            <dd className="text-right font-medium">{summary(picked?.choice ?? null)}</dd>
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

export { PlanPicker, type PlanOption }
