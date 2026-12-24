"use client"

import * as React from "react"

import { BarChartIcon } from "@/components/icons/bar-chart"
import { formatDate, minorUnits, money } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state"
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Metric = {
  id: string
  label: string
  /** Money is in the smallest unit of the currency, the way payment providers send it: cents for USD, whole yen for JPY. */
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
  /** Money is in the smallest unit of the currency, the way payment providers send it: cents for USD, whole yen for JPY. */
  format?: "number" | "money"
  rows: { label: string; value: number }[]
}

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
  metrics = [],
  days = [],
  breakdowns = [],
  defaultRange = 30,
  currency = "USD",
  onRangeChange,
  className,
}: {
  title?: React.ReactNode
  /** What to show on top. The first one is in the chart to begin with. */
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
  const metric = metrics.find((m) => m.id === picked) ?? metrics.at(0)
  const total = (list: Day[], id: string) => list.reduce((sum, d) => sum + valueOf(d, id), 0)

  /** What the chart and the table show for each day. */
  const series = (list: Day[]) => {
    let sum = 0
    return list.map((d) => {
      const value = metric ? valueOf(d, metric.id) : 0
      return metric?.running ? (sum += value) : value
    })
  }
  const nowSeries = series(now)
  const beforeSeries = series(before)

  const show = (m: Pick<Metric, "format">, value: number) =>
    m.format === "money" ? money(value, currency, { maximumFractionDigits: 0 }) : whole.format(value)
  /* A new workspace has no days yet, and a chart of nothing has no scale. */
  const ready = metric !== undefined && now.length > 0
  const columns = columnsFor(metrics.length)

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-4 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.015em]">{title}</h2>
        {ready && (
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
        )}
      </div>

      {!ready ? (
        <Card className="p-0">
          <EmptyState className="py-16">
            <EmptyStateIcon>
              <BarChartIcon />
            </EmptyStateIcon>
            <EmptyStateTitle>No numbers yet</EmptyStateTitle>
            <EmptyStateDescription>They show up here once there is a day to count.</EmptyStateDescription>
          </EmptyState>
        </Card>
      ) : (
        <Card className="gap-0 overflow-hidden p-0">
          {/* The last row stretches to the edge, so no count leaves an empty cell. */}
          <div
            role="group"
            aria-label="Show in the chart"
            style={{ "--columns": columns } as React.CSSProperties}
            className="flex flex-wrap gap-px border-b border-line bg-line"
          >
            {metrics.map((m) => {
              const value = total(now, m.id)
              const was = total(before, m.id)
              const change = was !== 0 ? ((value - was) / Math.abs(was)) * 100 : null
              const on = m.id === metric.id
              return (
                <div key={m.id} className="relative min-w-0 grow basis-[calc(50%-1px)] bg-surface p-4 transition-colors sm:p-5 md:basis-[calc(100%/var(--columns)-1px)] has-[button:hover]:bg-hover">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={m.label}
                    onClick={() => setPicked(m.id)}
                    /* The corners of the card would cut a square outline. */
                    className="absolute inset-0 z-10 focus-ring-inset focus-visible:rounded-(--card-radius) aria-pressed:shadow-[inset_0_-2px_0_var(--brand)]"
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
              <Button variant="ghost" size="sm" className="-me-2 ms-auto" onClick={() => setAsTable(!asTable)}>
                {asTable ? "Show chart" : "Show table"}
              </Button>
            </div>
            {asTable ? (
              <div className="overflow-y-auto" style={{ height: HEIGHT + 28 }}>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="ps-0">Day</TableHead>
                      <TableHead className="text-end">{metric.label}</TableHead>
                      {before.length > 0 && <TableHead className="pe-0 text-end">{range} days earlier</TableHead>}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {now.map((d, i) => (
                      <TableRow key={d.date}>
                        <TableCell className="ps-0">{formatDate(d.date, longDay, d.date)}</TableCell>
                        <TableCell className="text-end tabular-nums">{show(metric, nowSeries[i])}</TableCell>
                        {before.length > 0 && (
                          <TableCell className="pe-0 text-end text-ink-2 tabular-nums">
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
                tick={(value, short) =>
                  !short ? show(metric, value) : metric.format === "money" ? money(value, currency, { notation: "compact" }) : compact.format(value)
                }
                unit={metric.format === "money" ? minorUnits(currency) : 1}
              />
            )}
          </div>
        </Card>
      )}

      {breakdowns.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {breakdowns.map((b) => {
            const most = Math.max(1, ...b.rows.map((r) => r.value))
            return (
              <Card key={b.title} className="gap-4">
                <CardHeader>
                  <CardTitle>{b.title}</CardTitle>
                </CardHeader>
                {b.rows.length === 0 && <p className="text-ink-2">Nothing yet.</p>}
                <ul className="grid gap-3.5 empty:hidden">
                  {b.rows.map((row) => (
                    <li key={row.label} className="grid gap-1.5">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="min-w-0 truncate">{row.label}</span>
                        <span className="text-ink-2 tabular-nums">{show(b, row.value)}</span>
                      </span>
                      <span
                        aria-hidden
                        className="h-1.5 min-w-1 rounded-e-[4px] bg-(--chart-1) transition-[width] duration-(--motion-slow) ease-plain motion-reduce:transition-none"
                        style={{ width: `${(Math.max(0, row.value) / most) * 100}%` }}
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

/** A day that leaves a metric out counts as zero. */
const valueOf = (day: Day, id: string) => day.values?.[id] ?? 0

/** Up to four in a row. Five or six go in rows of three, so the last row is not one wide cell. */
const columnsFor = (count: number) => (count <= 4 ? Math.max(1, count) : count % 4 === 0 || count % 4 === 3 ? 4 : 3)

/*
 * Two lines on one scale. Zero is always on it, and a value below zero is
 * drawn under that line. The SVG stretches to the width it gets and the
 * labels are HTML on top, so the text never stretches with it.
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
  /** The words on the scale. `short` once they would be long: 12K, $1.2M. */
  tick: (value: number, short: boolean) => string
  /** What one whole step on the scale is made of: 100 for cents. */
  unit: number
}) {
  const [pointed, setAt] = React.useState<number | null>(null)
  const last = now.length - 1
  /* The list may have become shorter since someone pointed at it. */
  const at = pointed === null ? null : Math.min(pointed, last)
  const highest = Math.max(0, ...now, ...before)
  const lowest = Math.min(0, ...now, ...before)
  const step = niceStep(Math.max(unit, highest - lowest), unit)
  const bottom = Math.floor(lowest / step)
  const top = Math.max(Math.ceil(highest / step), bottom + 1)
  const ticks = Array.from({ length: top - bottom + 1 }, (_, i) => (bottom + i) * step)
  const short = Math.max(top, -bottom) * step >= 10000 * unit

  const x = (i: number) => (last > 0 ? (i / last) * 100 : 50)
  const y = (value: number) => ((top - value / step) / (top - bottom)) * 100
  /* One day alone is a flat line, because a path with one point draws nothing. */
  const path = (values: number[]) =>
    values.length === 1
      ? `M0 ${y(values[0]).toFixed(3)}L100 ${y(values[0]).toFixed(3)}`
      : values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(3)} ${y(v).toFixed(3)}`).join("")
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
    <div className="flex gap-3 text-[12px] text-ink-2 tabular-nums">
      <div aria-hidden className="relative min-w-10 shrink-0" style={{ height: HEIGHT }}>
        {ticks.map((value) => (
          <React.Fragment key={value}>
            {/* Takes no height and draws nothing. The widest one sets the width of the scale. */}
            <span className="invisible block h-0 overflow-hidden whitespace-nowrap">{tick(value, short)}</span>
            <span className="absolute end-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${y(value)}%` }}>
              {tick(value, short)}
            </span>
          </React.Fragment>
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
          aria-valuetext={`${formatDate(dates[at ?? last], longDay, dates[at ?? last])}: ${show(now[at ?? last])}${before.length ? `, ${show(before[at ?? last])} the time before` : ""}`}
          onKeyDown={move}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setAt(at ?? last)}
          onBlur={() => setAt(null)}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            setAt(Math.min(last, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * last))))
          }}
          onPointerLeave={() => setAt(null)}
          className="relative touch-pan-y rounded-sm focus-ring"
          style={{ height: HEIGHT }}
        >
          {ticks.map((value) => (
            <span
              key={value}
              aria-hidden
              className={cn("absolute inset-x-0 h-px", value === 0 && bottom < 0 ? "bg-edge" : "bg-line")}
              style={{ top: `${y(value)}%` }}
            />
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
                  "pointer-events-none absolute top-2 z-10 grid gap-1.5 rounded-lg border border-line bg-popover px-3 py-2.5 whitespace-nowrap text-ink-2 shadow-(--elev-pop)",
                  at > last / 2 ? "-translate-x-[calc(100%+12px)]" : "translate-x-3"
                )}
                style={{ left: `${x(at)}%` }}
              >
                <span>{formatDate(dates[at], longDay, dates[at])}</span>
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
                marks.length === 1 ? "-translate-x-1/2" : n === 0 ? "" : n === marks.length - 1 ? "-translate-x-full" : "-translate-x-1/2",
                /* Three labels fit on a phone, not five. */
                marks.length > 3 && n % 2 === 1 && n < marks.length - 1 && "max-sm:hidden"
              )}
              style={{ left: `${x(i)}%` }}
            >
              {formatDate(dates[i], shortDay, dates[i])}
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

export { Analytics, type Breakdown, type Day, type Metric }
