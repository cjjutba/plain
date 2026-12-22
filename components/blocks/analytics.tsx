"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Metric = {
  id: string
  label: string
  /** Money is in cents. */
  format?: "number" | "money"
  /** Which direction is good news. Refunds going down is good. */
  good?: "up" | "down"
  /** Draws the total so far, in place of each day alone. For something that happens a few times a month. */
  running?: boolean
}
/** One day: its date and a value for each metric id. */
type Day = { date: string; values: Record<string, number> }
type Breakdown = {
  title: string
  /** Money is in cents. */
  format?: "number" | "money"
  rows: { label: string; value: number }[]
}

/* Sample data. Pass your own through the props. */
const METRICS: Metric[] = [
  { id: "visitors", label: "Visitors" },
  { id: "signups", label: "Sign ups" },
  { id: "revenue", label: "Revenue", format: "money" },
  { id: "refunds", label: "Refunds", format: "money", good: "down" },
]
const DAYS = sampleDays(180, "2026-12-21")
const BREAKDOWNS: Breakdown[] = [
  {
    title: "Top pages",
    rows: [
      { label: "/", value: 9120 },
      { label: "/pricing", value: 4380 },
      { label: "/docs", value: 3910 },
      { label: "/blog/offline-sync", value: 1640 },
      { label: "/changelog", value: 870 },
    ],
  },
  {
    title: "Sources",
    rows: [
      { label: "Direct", value: 7450 },
      { label: "Search", value: 6210 },
      { label: "GitHub", value: 2980 },
      { label: "Newsletter", value: 1530 },
      { label: "Other", value: 760 },
    ],
  },
]

const RANGES = [7, 30, 90]
const HEIGHT = 240

const shortDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const longDay = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })
const whole = new Intl.NumberFormat("en-US")
const compact = new Intl.NumberFormat("en-US", { notation: "compact" })

/*
 * How things went over the last week, month or quarter, against the days
 * before. The numbers on top pick what the chart draws. The chart is plain
 * SVG, so there is no chart library to install.
 */
function Analytics({
  title = "Analytics",
  metrics = METRICS,
  days = DAYS,
  breakdowns = BREAKDOWNS,
  defaultRange = 30,
  currency = "USD",
  onRangeChange,
  className,
}: {
  title?: React.ReactNode
  metrics?: Metric[]
  /** Oldest first, one a day. Pass twice the longest range, so there is a time before to compare with. */
  days?: Day[]
  breakdowns?: Breakdown[]
  /** 7, 30 or 90 days. */
  defaultRange?: number
  currency?: string
  /** Called with the number of days. Load the breakdowns for it. */
  onRangeChange?: (days: number) => void
  className?: string
}) {
  const [range, setRange] = React.useState(defaultRange)
  const [picked, setPicked] = React.useState(metrics[0]?.id ?? "")
  const [asTable, setAsTable] = React.useState(false)

  const now = days.slice(-range)
  /* Only a full stretch is a fair comparison. */
  const before = days.length >= range * 2 ? days.slice(-range * 2, -range) : []
  const metric = metrics.find((m) => m.id === picked) ?? metrics[0]
  const total = (list: Day[], id: string) => list.reduce((sum, d) => sum + (d.values[id] ?? 0), 0)

  /** What the chart and the table show for each day. */
  const series = (list: Day[]) => {
    let sum = 0
    return list.map((d) => (metric.running ? (sum += d.values[metric.id] ?? 0) : (d.values[metric.id] ?? 0)))
  }
  const nowSeries = series(now)
  const beforeSeries = series(before)

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 })
  const show = (m: Pick<Metric, "format">, value: number) => (m.format === "money" ? money.format(value / 100) : whole.format(value))

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-4 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.015em]">{title}</h2>
        <ToggleGroup
          type="single"
          aria-label="Range"
          value={String(range)}
          onValueChange={(next) => {
            if (!next) return
            setRange(Number(next))
            onRangeChange?.(Number(next))
          }}
        >
          {RANGES.map((n) => (
            <ToggleGroupItem key={n} value={String(n)}>
              {n} days
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <Card className="gap-0 overflow-hidden p-0">
        <div role="group" aria-label="Show in the chart" className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
          {metrics.map((m) => {
            const value = total(now, m.id)
            const was = total(before, m.id)
            const change = was > 0 ? ((value - was) / was) * 100 : null
            const on = m.id === metric.id
            return (
              <div key={m.id} className="relative bg-surface p-4 transition-colors sm:p-5 has-[button:hover]:bg-hover">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={m.label}
                  onClick={() => setPicked(m.id)}
                  className="absolute inset-0 z-10 outline-none focus-visible:ring-3 focus-visible:ring-brand/25 focus-visible:ring-inset aria-pressed:shadow-[inset_0_-2px_0_var(--ink)]"
                />
                <Stat>
                  <StatLabel className={cn(on && "text-ink")}>{m.label}</StatLabel>
                  <StatValue className="text-[24px] leading-none">{show(m, value)}</StatValue>
                  <StatHint>
                    {change === null ? (
                      "Nothing to compare"
                    ) : (
                      <StatDelta trend={Math.abs(change) < 0.05 ? "flat" : change > 0 ? "up" : "down"} good={m.good}>
                        {Math.abs(change).toFixed(1)}%
                      </StatDelta>
                    )}
                  </StatHint>
                </Stat>
              </div>
            )
          })}
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-4 flex min-h-7 flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ink-2">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-0.5 w-4 rounded-full bg-(--chart-1)" />
              Last {range} days{metric.running && ", added up"}
            </span>
            {before.length > 0 && (
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-0.5 w-4 rounded-full bg-(--chart-3)" />
                The {range} days before
              </span>
            )}
            <Button variant="ghost" size="sm" className="-mr-2 ml-auto" onClick={() => setAsTable(!asTable)}>
              {asTable ? "Show chart" : "Show table"}
            </Button>
          </div>
          {asTable ? (
            <div className="overflow-y-auto" style={{ height: HEIGHT + 28 }}>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-0">Day</TableHead>
                    <TableHead className="text-right">{metric.label}</TableHead>
                    {before.length > 0 && <TableHead className="pr-0 text-right">{range} days earlier</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {now.map((d, i) => (
                    <TableRow key={d.date}>
                      <TableCell className="pl-0">{longDay.format(new Date(d.date))}</TableCell>
                      <TableCell className="text-right tabular-nums">{show(metric, nowSeries[i])}</TableCell>
                      {before.length > 0 && (
                        <TableCell className="pr-0 text-right text-ink-2 tabular-nums">
                          {show(metric, beforeSeries[i])}
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <LineChart
              key={range}
              label={metric.label}
              dates={now.map((d) => d.date)}
              now={nowSeries}
              before={beforeSeries}
              show={(value) => show(metric, value)}
              tick={(value) => (metric.format === "money" ? money.format(value / 100) : value < 10000 ? whole.format(value) : compact.format(value))}
              unit={metric.format === "money" ? 100 : 1}
            />
          )}
        </div>
      </Card>

      {breakdowns.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {breakdowns.map((b) => {
            const most = Math.max(1, ...b.rows.map((r) => r.value))
            return (
              <Card key={b.title} className="gap-4">
                <CardHeader>
                  <CardTitle>{b.title}</CardTitle>
                </CardHeader>
                <ul className="grid gap-3.5">
                  {b.rows.map((row) => (
                    <li key={row.label} className="grid gap-1.5">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="min-w-0 truncate">{row.label}</span>
                        <span className="text-ink-2 tabular-nums">{show(b, row.value)}</span>
                      </span>
                      <span
                        aria-hidden
                        className="h-1.5 min-w-1 rounded-r-[4px] bg-(--chart-1) transition-[width] duration-(--motion-slow) ease-plain motion-reduce:transition-none"
                        style={{ width: `${(row.value / most) * 100}%` }}
                      />
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

/*
 * Two lines on one scale from zero. The SVG stretches to the width it gets
 * and the labels are HTML on top, so the text never stretches with it.
 * Point at it, or focus it and use the arrow keys, to read one day.
 */
function LineChart({
  label,
  dates,
  now,
  before,
  show,
  tick,
  unit,
}: {
  label: string
  dates: string[]
  now: number[]
  before: number[]
  show: (value: number) => string
  tick: (value: number) => string
  /** What one whole step on the scale is made of: 100 for cents. */
  unit: number
}) {
  const [at, setAt] = React.useState<number | null>(null)
  const last = now.length - 1
  const step = niceStep(Math.max(unit, ...now, ...before), unit)
  const top = step * Math.max(1, Math.ceil(Math.max(...now, ...before, 1) / step))
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step)

  const x = (i: number) => (last > 0 ? (i / last) * 100 : 50)
  const y = (value: number) => (1 - value / top) * 100
  const path = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(3)} ${y(v).toFixed(3)}`).join("")
  /* First, last and two or three between them. */
  const marks = [...new Set([0, 0.25, 0.5, 0.75, 1].map((part) => Math.round(part * last)))]

  function move(event: React.KeyboardEvent) {
    const from = at ?? last
    const to = { ArrowLeft: from - 1, ArrowRight: from + 1, Home: 0, End: last }[event.key]
    if (event.key === "Escape") setAt(null)
    if (to === undefined) return
    event.preventDefault()
    setAt(Math.min(last, Math.max(0, to)))
  }

  return (
    <div className="flex gap-3 text-[12px] text-ink-3 tabular-nums">
      <div aria-hidden className="relative w-10 shrink-0" style={{ height: HEIGHT }}>
        {ticks.map((value) => (
          <span key={value} className="absolute right-0 -translate-y-1/2" style={{ top: `${y(value)}%` }}>
            {tick(value)}
          </span>
        ))}
      </div>

      <div className="min-w-0 flex-1">
        <div
          role="slider"
          tabIndex={0}
          aria-label={`${label} by day`}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={at ?? last}
          aria-valuetext={`${longDay.format(new Date(dates[at ?? last]))}: ${show(now[at ?? last])}${before.length ? `, ${show(before[at ?? last])} the time before` : ""}`}
          onKeyDown={move}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setAt(at ?? last)}
          onBlur={() => setAt(null)}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            setAt(Math.min(last, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * last))))
          }}
          onPointerLeave={() => setAt(null)}
          className="relative touch-pan-y rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
          style={{ height: HEIGHT }}
        >
          {ticks.map((value) => (
            <span key={value} aria-hidden className="absolute inset-x-0 h-px bg-line" style={{ top: `${y(value)}%` }} />
          ))}
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinejoin="round" strokeLinecap="round">
            {before.length > 0 && <path d={path(before)} stroke="var(--chart-3)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
            <path d={path(now)} stroke="var(--chart-1)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          </svg>

          {at !== null && (
            <>
              <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-ink-3" style={{ left: `${x(at)}%` }} />
              <span
                aria-hidden
                className="pointer-events-none absolute size-2.5 -translate-1/2 rounded-full bg-(--chart-1) ring-2 ring-surface"
                style={{ left: `${x(at)}%`, top: `${y(now[at])}%` }}
              />
              {/* On the side with room. */}
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-2 z-10 grid gap-1.5 rounded-lg border border-line bg-popover px-3 py-2.5 whitespace-nowrap text-ink-2 shadow-pop",
                  at > last / 2 ? "-translate-x-[calc(100%+12px)]" : "translate-x-3"
                )}
                style={{ left: `${x(at)}%` }}
              >
                <span>{longDay.format(new Date(dates[at]))}</span>
                <span className="flex items-center gap-2">
                  <span className="h-0.5 w-3 rounded-full bg-(--chart-1)" />
                  <span className="text-[14px] font-semibold text-ink">{show(now[at])}</span>
                </span>
                {before.length > 0 && (
                  <span className="flex items-center gap-2">
                    <span className="h-0.5 w-3 rounded-full bg-(--chart-3)" />
                    <span className="font-medium text-ink">{show(before[at])}</span>
                    before
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <div aria-hidden className="relative mt-2.5 h-4">
          {marks.map((i, n) => (
            <span
              key={i}
              className={cn(
                "absolute whitespace-nowrap",
                n === 0 ? "" : n === marks.length - 1 ? "-translate-x-full" : "-translate-x-1/2",
                /* Three labels fit on a phone, not five. */
                n % 2 === 1 && "max-sm:hidden"
              )}
              style={{ left: `${x(i)}%` }}
            >
              {shortDay.format(new Date(dates[i]))}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** A step of 1, 2 or 5 times a power of ten that gives three to five lines. */
function niceStep(max: number, unit: number) {
  const rough = max / unit / 4
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 5, 10].find((n) => n * power >= rough)! * power
  return Math.max(1, step) * unit
}

/** Made up numbers that are the same on the server and in every browser. */
function sampleDays(count: number, end: string): Day[] {
  let seed = 7
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const lastDay = Date.parse(end)
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(lastDay - (count - 1 - i) * 86400000)
    const weekend = date.getUTCDay() % 6 === 0 ? 0.82 : 1
    const visitors = Math.round((380 + i * 1.6 + random() * 150) * weekend)
    const signups = Math.round(visitors * (0.04 + random() * 0.025))
    return {
      date: date.toISOString().slice(0, 10),
      values: {
        visitors,
        signups,
        revenue: signups * 2400 + Math.round(random() * 90) * 100,
        refunds: Math.round(random() * (90 - i * 0.25)) * 100,
      },
    }
  })
}

export { Analytics, type Breakdown, type Day, type Metric }
