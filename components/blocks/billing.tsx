"use client"

import { formatDate, minorUnits, money } from "@/lib/block-utils"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { DownloadIcon } from "@/components/icons/download"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader } from "@/components/ui/card"
import { Meter, MeterLabel, MeterTrack } from "@/components/ui/meter"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Plan = {
  name: string
  /** In the smallest unit of the currency, such as cents, so there is no rounding. */
  price: number
  per: "month" | "year"
  /** The next invoice, an ISO date. Leave it out for a free plan. */
  renews?: string
  /** The last day of a plan that was cancelled, an ISO date. */
  ends?: string
}
/** Leave `limit` out when there is none. */
type Usage = { label: string; used: number; limit?: number; unit?: string }
type InvoiceStatus = "paid" | "due" | "open" | "failed" | "uncollectible" | "void" | "draft"
type Invoice = {
  id: string
  /** An ISO date. */
  date: string
  /** In the smallest unit of the currency. */
  amount: number
  /** One that is not in the list shows in grey, in its own words. */
  status: InvoiceStatus | (string & {})
  /** The file to download. Leave it out when there is none yet. */
  href?: string
}
type PaymentCard = { brand: string; last4: string; expires: string }

const STATUS: Record<string, { label: string; badge: "ok" | "warn" | "danger" | "default" }> = {
  paid: { label: "Paid", badge: "ok" },
  due: { label: "Due", badge: "warn" },
  open: { label: "Open", badge: "warn" },
  failed: { label: "Failed", badge: "danger" },
  uncollectible: { label: "Not paid", badge: "danger" },
  void: { label: "Cancelled", badge: "default" },
  draft: { label: "Draft", badge: "default" },
}

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
const number = new Intl.NumberFormat("en-US")

const titleClasses = "col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em]"

/* "past_due" from a server reads as "Past due". */
function statusOf(status: string) {
  if (Object.hasOwn(STATUS, status)) return STATUS[status]
  const words = status.replace(/[_-]+/g, " ").trim()
  return { label: words ? words[0].toUpperCase() + words.slice(1) : "Unknown", badge: "default" as const }
}

/*
 * What a workspace pays for: the plan, how much of it is used, the card on
 * file and past invoices. A meter turns amber at 80% and red at the limit.
 * A part you leave out is not drawn, so nothing is said while it loads. Pass
 * null, or an empty list, to say there is none.
 */
function Billing({
  plan,
  usage = [],
  card,
  invoices,
  currency = "USD",
  onChangePlan,
  onUpdateCard,
  className,
}: {
  /** null when there is no plan. */
  plan?: Plan | null
  usage?: Usage[]
  /** null when there is no card on file. */
  card?: PaymentCard | null
  /** Newest first. */
  invoices?: Invoice[]
  currency?: string
  /** Leave out to hide the button. */
  onChangePlan?: () => void
  /** Leave out to hide the button. */
  onUpdateCard?: () => void
  className?: string
}) {
  /* Whole amounts drop the decimals: $48, but $48.50. */
  const price = (amount: number) => money(amount, currency, amount % minorUnits(currency) ? {} : { minimumFractionDigits: 0 })
  const ends = formatDate(plan?.ends, day)
  const renews = formatDate(plan?.renews, day)

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-4", className)}>
      {plan !== undefined && (
        <Card>
          <CardHeader>
            <h2 className={titleClasses}>{plan ? `${plan.name} plan` : "No plan yet"}</h2>
            {(ends || renews) && <CardDescription>{ends ? `Ends on ${ends}` : `Renews on ${renews}`}</CardDescription>}
            {onChangePlan && (
              <CardAction>
                <Button onClick={onChangePlan}>{plan ? "Change plan" : "Choose a plan"}</Button>
              </CardAction>
            )}
          </CardHeader>
          {plan && (
            <p className="flex items-baseline gap-1.5">
              <span className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                {plan.price === 0 ? "Free" : price(plan.price)}
              </span>
              {plan.price !== 0 && <span className="text-ink-2">a {plan.per}</span>}
            </p>
          )}
          {usage.length > 0 && (
            <div className="grid gap-x-8 gap-y-5 border-t border-line pt-5 sm:grid-cols-3">
              {usage.map((u) => (
                <UsageMeter key={u.label} {...u} />
              ))}
            </div>
          )}
        </Card>
      )}

      {card !== undefined && (
        <Card className="flex-row flex-wrap items-center gap-x-4 gap-y-3">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-fill text-ink-2">
            <CreditCardIcon className="size-[18px]" />
          </span>
          <div className="min-w-0 flex-1 basis-32 leading-snug">
            <p className="font-medium">{card ? `${card.brand} ending in ${card.last4}` : "No card on file"}</p>
            {card ? (
              <p className="text-[13px] text-ink-2">Expires {card.expires}</p>
            ) : (
              renews && !ends && <p className="text-[13px] text-ink-2">Add one before the plan renews.</p>
            )}
          </div>
          {onUpdateCard && (
            <Button variant="outline" onClick={onUpdateCard}>
              {card ? "Update card" : "Add card"}
            </Button>
          )}
        </Card>
      )}

      {invoices && (
        <Card className="gap-3">
          <CardHeader>
            <h2 className={titleClasses}>Invoices</h2>
          </CardHeader>
          {invoices.length === 0 ? (
            <p className="py-6 text-center text-ink-2">No invoices yet.</p>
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
                {invoices.map((invoice) => {
                  const status = statusOf(invoice.status)
                  return (
                    <TableRow key={invoice.id}>
                      <TableCell className="pl-0 whitespace-nowrap">{formatDate(invoice.date, day, "No date")}</TableCell>
                      <TableCell className="hidden font-mono text-[12.5px] text-ink-2 sm:table-cell">{invoice.id}</TableCell>
                      <TableCell className="max-sm:px-1.5">
                        <Badge variant={status.badge}>{status.label}</Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums max-sm:px-1.5">{price(invoice.amount)}</TableCell>
                      <TableCell className="pr-0 text-right max-sm:pl-0">
                        {invoice.href && (
                          <Button asChild variant="ghost" size="icon-sm">
                            <a href={invoice.href} aria-label={`Download ${invoice.id}`}>
                              <DownloadIcon />
                            </a>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </Card>
      )}
    </div>
  )
}

/* With no limit there is nothing to measure, so there is no bar. */
function UsageMeter({ label, used, limit, unit }: Usage) {
  const amount = (n: number) => `${number.format(n)}${unit ? ` ${unit}` : ""}`
  if (limit === undefined)
    return (
      <div>
        <p className="font-medium">{label}</p>
        <p className="mt-2 text-[13px] text-ink-2 tabular-nums">{amount(used)}, no limit</p>
      </div>
    )

  const share = limit > 0 ? used / limit : used > 0 ? 1 : 0
  const reading = `${number.format(used)} of ${amount(limit)}`
  return (
    <Meter value={Math.min(used, limit)} max={limit || 1} getAriaValueText={() => reading}>
      <MeterLabel className="col-span-2">{label}</MeterLabel>
      <MeterTrack tone={share >= 1 ? "danger" : share >= 0.8 ? "warn" : "default"} />
      <span aria-hidden className="col-span-2 text-[13px] text-ink-2 tabular-nums">
        {reading}
      </span>
    </Meter>
  )
}

export { Billing, type Invoice, type InvoiceStatus, type PaymentCard, type Plan, type Usage }
