"use client"

import * as React from "react"

import { CreditCardIcon } from "@/components/icons/credit-card"
import { DownloadIcon } from "@/components/icons/download"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Meter, MeterLabel, MeterTrack } from "@/components/ui/meter"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Plan = {
  name: string
  /** In cents, so there is no rounding. */
  price: number
  per: "month" | "year"
  /** An ISO date. */
  renews: string
}
type Usage = { label: string; used: number; limit: number; unit?: string }
type Invoice = { id: string; date: string; amount: number; status: "paid" | "due" | "failed"; href: string }

/* Sample data. Pass your own through the props. */
const PLAN: Plan = { name: "Team", price: 4800, per: "month", renews: "2027-01-14" }
const USAGE: Usage[] = [
  { label: "Seats", used: 6, limit: 10 },
  { label: "Storage", used: 46.2, limit: 50, unit: "GB" },
  { label: "API calls", used: 312000, limit: 1000000 },
]
const INVOICES: Invoice[] = [
  { id: "INV-0042", date: "2026-12-14", amount: 4800, status: "paid", href: "#" },
  { id: "INV-0041", date: "2026-11-14", amount: 4800, status: "paid", href: "#" },
  { id: "INV-0040", date: "2026-10-14", amount: 3600, status: "failed", href: "#" },
  { id: "INV-0039", date: "2026-09-14", amount: 3600, status: "paid", href: "#" },
]

const STATUS = {
  paid: { label: "Paid", badge: "ok" },
  due: { label: "Due", badge: "warn" },
  failed: { label: "Failed", badge: "danger" },
} as const

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
const number = new Intl.NumberFormat("en-US")

/*
 * What a workspace pays for: the plan, how much of it is used, the card on
 * file and past invoices. A meter turns amber at 80% and red at the limit.
 */
function Billing({
  plan = PLAN,
  usage = USAGE,
  card = { brand: "Visa", last4: "4242", expires: "08/28" },
  invoices = INVOICES,
  currency = "USD",
  onChangePlan,
  onUpdateCard,
  className,
}: {
  plan?: Plan
  usage?: Usage[]
  card?: { brand: string; last4: string; expires: string } | null
  invoices?: Invoice[]
  currency?: string
  onChangePlan?: () => void
  onUpdateCard?: () => void
  className?: string
}) {
  /* Whole amounts drop the cents: $48, but $48.50. */
  const money = (cents: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: cents % 100 ? 2 : 0,
    }).format(cents / 100)

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-4", className)}>
      <Card>
        <CardHeader>
          <CardTitle>{plan.name} plan</CardTitle>
          <CardDescription>Renews on {day.format(new Date(plan.renews))}</CardDescription>
          <CardAction>
            <Button onClick={onChangePlan}>Change plan</Button>
          </CardAction>
        </CardHeader>
        <p className="flex items-baseline gap-1.5">
          <span className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
            {money(plan.price)}
          </span>
          <span className="text-ink-2">a {plan.per}</span>
        </p>
        <div className="grid gap-x-8 gap-y-5 border-t border-line pt-5 sm:grid-cols-3">
          {usage.map((u) => {
            const share = u.used / u.limit
            const reading = `${number.format(u.used)} of ${number.format(u.limit)}${u.unit ? ` ${u.unit}` : ""}`
            return (
              <Meter key={u.label} value={Math.min(u.used, u.limit)} max={u.limit} getAriaValueText={() => reading}>
                <MeterLabel className="col-span-2">{u.label}</MeterLabel>
                <MeterTrack tone={share >= 1 ? "danger" : share >= 0.8 ? "warn" : "default"} />
                <span aria-hidden className="col-span-2 text-[13px] text-ink-2 tabular-nums">
                  {reading}
                </span>
              </Meter>
            )
          })}
        </div>
      </Card>

      <Card className="flex-row flex-wrap items-center gap-x-4 gap-y-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-fill text-ink-2">
          <CreditCardIcon className="size-[18px]" />
        </span>
        <div className="min-w-0 flex-1 basis-32 leading-snug">
          <p className="font-medium">{card ? `${card.brand} ending in ${card.last4}` : "No card on file"}</p>
          <p className="text-[13px] text-ink-2">
            {card ? `Expires ${card.expires}` : "Add one before the plan renews."}
          </p>
        </div>
        <Button variant="outline" onClick={onUpdateCard}>
          {card ? "Update card" : "Add card"}
        </Button>
      </Card>

      <Card className="gap-3">
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        {invoices.length === 0 ? (
          <p className="py-6 text-center text-ink-2">The first one shows up when the plan renews.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-0">Date</TableHead>
                <TableHead className="hidden sm:table-cell">Number</TableHead>
                <TableHead className="max-sm:px-1.5">Status</TableHead>
                <TableHead className="text-right max-sm:px-1.5">Amount</TableHead>
                <TableHead className="w-10 pr-0 max-sm:w-7 max-sm:pl-0">
                  <span className="sr-only">Download</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="pl-0 whitespace-nowrap">{day.format(new Date(invoice.date))}</TableCell>
                  <TableCell className="hidden font-mono text-[12.5px] text-ink-2 sm:table-cell">
                    {invoice.id}
                  </TableCell>
                  <TableCell className="max-sm:px-1.5">
                    <Badge variant={STATUS[invoice.status].badge}>{STATUS[invoice.status].label}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums max-sm:px-1.5">{money(invoice.amount)}</TableCell>
                  <TableCell className="pr-0 text-right max-sm:pl-0">
                    <Button asChild variant="ghost" size="icon-sm">
                      <a href={invoice.href} aria-label={`Download ${invoice.id}`}>
                        <DownloadIcon />
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  )
}

export { Billing, type Invoice, type Plan, type Usage }
