"use client"

import * as React from "react"

import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { FilterIcon } from "@/components/icons/filter"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EmptyState, EmptyStateDescription, EmptyStateTitle } from "@/components/ui/empty-state"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/*
 * Times are what the clock on the wall says, with no time zone: "2026-12-22T09:30".
 * A day on its own, "2026-12-24", is an all day event, and its end is the last day.
 */
type CalendarEvent = {
  id: string
  title: string
  start: string
  end: string
  /** The id of its kind, for the colour and the filter. */
  kind?: string
  where?: string
}
type EventTone = "ink" | "warn" | "ok" | "outline"
type EventKind = { id: string; label: string; tone: EventTone }
type CalendarView = "month" | "week" | "list"
type Span = Pick<CalendarEvent, "start" | "end">

/* Sample data. Pass your own through the props. */
const KINDS: EventKind[] = [
  { id: "meeting", label: "Meetings", tone: "ink" },
  { id: "due", label: "Due dates", tone: "warn" },
  { id: "release", label: "Releases", tone: "ok" },
  { id: "off", label: "Time off", tone: "outline" },
]
const EVENTS: CalendarEvent[] = [
  { id: "1", title: "Planning", start: "2026-12-07T10:00", end: "2026-12-07T11:00", kind: "meeting", where: "Room 2" },
  { id: "2", title: "Design review", start: "2026-12-10T14:00", end: "2026-12-10T15:00", kind: "meeting", where: "Video call" },
  { id: "3", title: "Priya away", start: "2026-12-14", end: "2026-12-16", kind: "off" },
  { id: "4", title: "Dark mode", start: "2026-12-18", end: "2026-12-18", kind: "release" },
  { id: "5", title: "Planning", start: "2026-12-21T10:00", end: "2026-12-21T11:00", kind: "meeting", where: "Room 2" },
  { id: "6", title: "Webhook retries", start: "2026-12-22", end: "2026-12-22", kind: "due" },
  { id: "7", title: "Stand-up", start: "2026-12-22T09:30", end: "2026-12-22T09:45", kind: "meeting", where: "Video call" },
  { id: "8", title: "Call with Northwind", start: "2026-12-22T13:00", end: "2026-12-22T14:00", kind: "meeting", where: "Video call" },
  { id: "9", title: "Billing exports", start: "2026-12-22T13:30", end: "2026-12-22T15:00", kind: "meeting", where: "Room 2" },
  { id: "10", title: "Export fix", start: "2026-12-23", end: "2026-12-23", kind: "due" },
  { id: "11", title: "One to one", start: "2026-12-23T11:00", end: "2026-12-23T11:30", kind: "meeting", where: "Room 1" },
  { id: "12", title: "Office closed", start: "2026-12-24", end: "2026-12-27", kind: "off" },
  { id: "13", title: "Audit log", start: "2026-12-30", end: "2026-12-30", kind: "release" },
  { id: "14", title: "Launch rehearsal", start: "2027-01-06T15:00", end: "2027-01-06T16:30", kind: "meeting", where: "Room 2" },
]

const TONES: Record<EventTone, { block: string; dot: string }> = {
  ink: { block: "border-transparent bg-[color-mix(in_srgb,var(--surface),var(--ink)_11%)] text-ink", dot: "bg-ink" },
  warn: { block: "border-transparent bg-[color-mix(in_srgb,var(--surface),var(--warn)_18%)] text-[color-mix(in_srgb,var(--warn),var(--ink)_35%)]", dot: "bg-warn" },
  ok: { block: "border-transparent bg-[color-mix(in_srgb,var(--surface),var(--ok)_16%)] text-[color-mix(in_srgb,var(--ok),var(--ink)_25%)]", dot: "bg-ok" },
  outline: { block: "border-line-strong bg-surface text-ink-2", dot: "border border-ink-3" },
}

const VIEWS: Record<CalendarView, string> = { month: "Month", week: "Week", list: "List" }
/* How many events a day in the month shows before "2 more". */
const LANES = 3
/* The height of an hour in the week, in pixels, and the hour it opens at. */
const HOUR = 52
const OPEN_AT = 8
/* Moves in the week snap to this many minutes. */
const SNAP = 15

/* Everything is counted in UTC, so a day is always 24 hours and no clock change gets in the way. */
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const LOCALE = "en-US"
const format = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: "UTC" })
  return (ms: number) => f.format(ms)
}
const monthName = format({ month: "long", year: "numeric" })
const shortDay = format({ month: "short", day: "numeric" })
const longDay = format({ weekday: "long", month: "long", day: "numeric" })
const weekday = format({ weekday: "short" })
const clock = format({ hour: "numeric", minute: "2-digit" })
const hourName = format({ hour: "numeric" })

const allDay = (e: Span) => !e.start.includes("T")
const toMs = (value: string) => Date.parse(value.includes("T") ? `${value}Z` : `${value}T00:00Z`)
const dayOf = (ms: number) => Math.floor(ms / DAY) * DAY
const toDay = (ms: number) => new Date(ms).toISOString().slice(0, 10)
const toTime = (ms: number) => new Date(ms).toISOString().slice(0, 16)
const firstDay = (e: Span) => dayOf(toMs(e.start))
/* An event that ends at midnight does not touch the next day. */
const lastDay = (e: Span) => (allDay(e) ? toMs(e.end) : Math.max(firstDay(e), dayOf(toMs(e.end) - 1)))
/* These sit at the top of the week, not between the hours. */
const isLong = (e: Span) => allDay(e) || toMs(e.end) - toMs(e.start) >= DAY
const byTime = (a: CalendarEvent, b: CalendarEvent) => firstDay(a) - firstDay(b) || Number(isLong(b)) - Number(isLong(a)) || toMs(a.start) - toMs(b.start) || lastDay(b) - lastDay(a)
const on = (events: CalendarEvent[], day: number) => events.filter((e) => firstDay(e) <= day && lastDay(e) >= day).sort(byTime)

/** The same length, so many milliseconds later. */
function shift(e: Span, by: number): Span {
  const write = allDay(e) ? toDay : toTime
  return { start: write(toMs(e.start) + by), end: write(toMs(e.end) + by) }
}

function addMonths(ms: number, by: number) {
  const d = new Date(ms)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by + 1, 0)).getUTCDate()
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by, Math.min(d.getUTCDate(), last))
}

/** What the clock says here, or null until the page runs in a browser. The server does not know. */
function useNow() {
  const [now, setNow] = React.useState<number | null>(null)
  React.useEffect(() => {
    const tick = () => setNow(Date.now() - new Date().getTimezoneOffset() * MINUTE)
    queueMicrotask(tick)
    const timer = setInterval(tick, MINUTE / 2)
    return () => clearInterval(timer)
  }, [])
  return now
}

type Move = { id: string } & Span

/*
 * A calendar by month, by week or as a list. Drag an event to another day or
 * time, and pull its lower edge in the week to change how long it is. The
 * arrow keys move between days. In a narrow space the month shows dots with
 * the chosen day under it, and the week shows one day at a time.
 */
function EventCalendar({
  defaultEvents = EVENTS,
  events: controlled,
  kinds = KINDS,
  defaultDate = "2026-12-22",
  defaultView = "month",
  weekStart = 1,
  openId,
  onOpen,
  onPick,
  onMove,
  onViewChange,
  onDateChange,
  className,
}: {
  defaultEvents?: CalendarEvent[]
  /** The events, when you keep them yourself. Update them in onMove. */
  events?: CalendarEvent[]
  kinds?: EventKind[]
  /** The day to start on, an ISO date. Pass today. */
  defaultDate?: string
  defaultView?: CalendarView
  /** 0 for Sunday, 1 for Monday. */
  weekStart?: 0 | 1
  /** The event that is open somewhere else, to mark it. */
  openId?: string | null
  onOpen?: (id: string) => void
  /** An empty day or hour was clicked. Open your form for a new event with these times. */
  onPick?: (span: Span) => void
  /** Save new times. If it throws, the event goes back. */
  onMove?: (id: string, span: Span) => Promise<void> | void
  onViewChange?: (view: CalendarView) => void
  /** The chosen day changed, an ISO date. */
  onDateChange?: (date: string) => void
  className?: string
}) {
  const [own, setOwn] = React.useState(defaultEvents)
  const [view, setView] = React.useState(defaultView)
  /* The chosen day. The month and the week that show are the ones it is in. */
  const [day, setDay] = React.useState(() => toMs(defaultDate))
  const [hidden, setHidden] = React.useState<string[]>([])
  /* Where the event you hold would land. */
  const [move, setMove] = React.useState<Move | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const now = useNow()
  const today = now === null ? null : dayOf(now)

  const events = (controlled ?? own)
    .filter((e) => !e.kind || !hidden.includes(e.kind))
    .map((e) => (e.id === move?.id ? { ...e, start: move.start, end: move.end } : e))

  const startOfWeek = (ms: number) => ms - ((new Date(ms).getUTCDay() - weekStart + 7) % 7) * DAY
  const monthStart = Date.UTC(new Date(day).getUTCFullYear(), new Date(day).getUTCMonth(), 1)
  const monthEnd = addMonths(monthStart, 1) - DAY
  const week = startOfWeek(day)
  const title = view === "week" ? weekTitle(week) : monthName(day)

  function go(to: number, focus = false) {
    setDay(to)
    onDateChange?.(toDay(to))
    if (focus) requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-key="${toDay(to)}"]`)?.focus())
  }

  function show(next: CalendarView) {
    setView(next)
    onViewChange?.(next)
  }

  function keys(event: React.KeyboardEvent) {
    const steps: Record<string, number> = { ArrowLeft: day - DAY, ArrowRight: day + DAY, ArrowUp: day - 7 * DAY, ArrowDown: day + 7 * DAY, Home: week, End: week + 6 * DAY, PageUp: addMonths(day, -1), PageDown: addMonths(day, 1) }
    const to = steps[event.key]
    if (to === undefined || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    go(to, true)
  }

  async function save(event: CalendarEvent, span: Span) {
    if (span.start === event.start && span.end === event.end) return
    const put = (values: Span) => setOwn((all) => all.map((e) => (e.id === event.id ? { ...e, ...values } : e)))
    put(span)
    try {
      await onMove?.(event.id, span)
    } catch {
      put({ start: event.start, end: event.end })
      toast.error("The event was not moved", { description: `${event.title} is back where it was.` })
    }
  }

  /** Hold an event. `aim` turns the pointer into new times, and is asked again on every move. */
  function hold(press: React.PointerEvent, event: CalendarEvent, aim: (x: number, y: number) => Span | null) {
    let last: Span | null = null
    startDrag(press, {
      onMove: (x, y) => {
        const next = aim(x, y)
        if (!next || (next.start === last?.start && next.end === last?.end)) return
        last = next
        setMove({ id: event.id, ...next })
      },
      onEnd: (kept) => {
        if (kept && last) save(event, last)
        setMove(null)
      },
    })
  }

  /** To another day, at the same time. */
  function holdDay(press: React.PointerEvent, event: CalendarEvent) {
    const from = dayAt(root.current, press.clientX, press.clientY)
    hold(press, event, (x, y) => {
      const to = dayAt(root.current, x, y)
      return from === null || to === null ? null : shift(event, to - from)
    })
  }

  const chip = (event: CalendarEvent) => ({
    event,
    tone: TONES[kinds.find((k) => k.id === event.kind)?.tone ?? "ink"],
    open: event.id === openId,
    held: event.id === move?.id,
    onOpen: () => onOpen?.(event.id),
  })
  const rows = (list: CalendarEvent[], of: number) => list.map((e) => <EventRow key={e.id} {...chip(e)} day={of} kind={kinds.find((k) => k.id === e.kind)?.label} />)

  return (
    <div ref={root} className={cn("@container flex min-h-0 min-w-0 flex-col text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-2.5 pb-4">
        <h2 aria-live="polite" className="mr-auto text-[17px] font-semibold tracking-[-0.015em] @max-xl:-order-1 @max-xl:flex-[1_0_calc(100%-3.5rem)]">
          {title}
        </h2>
        <Button variant="outline" disabled={today === null} onClick={() => today !== null && go(today)}>
          Today
        </Button>
        <div className="flex @max-xl:mr-auto">
          <Button variant="ghost" size="icon" aria-label={view === "week" ? "Previous week" : "Previous month"} onClick={() => go(view === "week" ? day - 7 * DAY : addMonths(day, -1))}>
            <ChevronLeftIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label={view === "week" ? "Next week" : "Next month"} onClick={() => go(view === "week" ? day + 7 * DAY : addMonths(day, 1))}>
            <ChevronRightIcon />
          </Button>
        </div>
        {kinds.length > 1 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" aria-label={hidden.length ? `Filter, ${hidden.length} hidden` : "Filter"} className="relative @max-xl:-order-1">
                <FilterIcon />
                {hidden.length > 0 && <span aria-hidden className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-page bg-brand" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {kinds.map((kind) => (
                <DropdownMenuCheckboxItem
                  key={kind.id}
                  checked={!hidden.includes(kind.id)}
                  /* Stays open, to pick more than one. */
                  onSelect={(event) => event.preventDefault()}
                  onCheckedChange={(checked) => setHidden((all) => (checked ? all.filter((k) => k !== kind.id) : [...all, kind.id]))}
                >
                  <span aria-hidden className={cn("size-2 rounded-full", TONES[kind.tone].dot)} />
                  {kind.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <ToggleGroup
          type="single"
          aria-label="View"
          value={view}
          /* Pressing the active one again sends an empty value. Keep it on. */
          onValueChange={(value) => value && show(value as CalendarView)}
        >
          {(Object.keys(VIEWS) as CalendarView[]).map((key) => (
            <ToggleGroupItem key={key} value={key}>
              {VIEWS[key]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {view === "month" && (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="flex shrink-0 flex-col @xl:min-h-full @xl:flex-1">
            <div aria-hidden className="grid shrink-0 grid-cols-7 pb-2 text-[12.5px] text-ink-3">
              {days(week).map((d) => (
                <span key={d} className="text-center @xl:pl-2.5 @xl:text-left">
                  {weekday(d)}
                </span>
              ))}
            </div>
            {/* Keyed by the month, so the next one fades in. */}
            <div
              key={monthStart}
              onKeyDown={(event) => (event.target as Element).matches("[data-key]") && keys(event)}
              className="flex flex-1 animate-in flex-col overflow-hidden rounded-card border border-line bg-surface fade-in-0 duration-(--motion-base) ease-plain"
            >
              {Array.from({ length: Math.round((startOfWeek(monthEnd) - startOfWeek(monthStart)) / (7 * DAY)) + 1 }, (_, n) => startOfWeek(monthStart) + n * 7 * DAY).map((start) => (
                <MonthWeek
                  key={start}
                  start={start}
                  day={day}
                  today={today}
                  month={[monthStart, monthEnd]}
                  events={events}
                  chip={chip}
                  rows={rows}
                  onHold={holdDay}
                  onDay={(d) => {
                    go(d)
                    if (isWide(root.current)) show("week")
                  }}
                  onEmpty={(d) => {
                    go(d)
                    if (isWide(root.current)) onPick?.({ start: toDay(d), end: toDay(d) })
                  }}
                />
              ))}
            </div>
          </div>
          <section aria-label={longDay(day)} className="pt-5 @xl:hidden">
            <h3 className="px-1 pb-1.5 font-medium">{longDay(day)}</h3>
            {on(events, day).length ? <ul>{rows(on(events, day), day)}</ul> : <p className="px-1 py-1 text-ink-3">Nothing on this day.</p>}
          </section>
        </div>
      )}

      {view === "week" && (
        <Week
          start={week}
          day={day}
          now={now}
          events={events}
          chip={chip}
          onDay={(d) => go(d)}
          onKeyDown={keys}
          onPick={(from) => onPick?.({ start: toTime(from), end: toTime(from + 60 * MINUTE) })}
          onHold={holdDay}
          onHoldTime={(press, event, edge) => {
            const scroller = (press.currentTarget as HTMLElement).closest<HTMLElement>("[data-hours]")
            const from = timeAt(root.current, press.clientX, press.clientY)
            const length = toMs(event.end) - toMs(event.start)
            hold(press, event, (x, y) => {
              if (scroller) {
                const box = scroller.getBoundingClientRect()
                scroller.scrollTop += y < box.top + 32 ? -12 : y > box.bottom - 32 ? 12 : 0
              }
              const to = timeAt(root.current, x, y)
              if (from === null || to === null) return null
              const snap = (ms: number) => Math.round(ms / (SNAP * MINUTE)) * SNAP * MINUTE
              if (edge) {
                const start = toMs(event.start)
                /* It ends on the day it starts, at the latest at midnight. */
                const minutes = to - dayOf(to)
                const end = Math.min(snap(dayOf(start) + minutes), dayOf(start) + DAY)
                return { start: event.start, end: toTime(Math.max(end, start + SNAP * MINUTE)) }
              }
              const start = Math.min(Math.max(snap(toMs(event.start) + to - from), dayOf(to)), dayOf(to) + DAY - SNAP * MINUTE)
              return { start: toTime(start), end: toTime(start + length) }
            })
          }}
        />
      )}

      {view === "list" && (
        <div key={monthStart} className="min-h-0 flex-1 animate-in overflow-y-auto fade-in-0 duration-(--motion-base)">
          {days(monthStart, (monthEnd - monthStart) / DAY + 1)
            .filter((d) => on(events, d).length)
            .map((d) => (
              <section key={d} aria-label={longDay(d)} className="grid gap-x-6 border-t border-line py-3 first:border-0 first:pt-0 @xl:grid-cols-[210px_minmax(0,1fr)]">
                <h3 className="px-1 py-2 font-medium">
                  {longDay(d)}
                  {d === today && <span className="ml-2 text-[12.5px] font-normal text-ink-3">Today</span>}
                </h3>
                <ul>{rows(on(events, d), d)}</ul>
              </section>
            ))}
          {!events.some((e) => firstDay(e) <= monthEnd && lastDay(e) >= monthStart) && (
            <EmptyState>
              <EmptyStateTitle>Nothing in {monthName(day)}</EmptyStateTitle>
              <EmptyStateDescription>{hidden.length ? "Some kinds of events are hidden by the filter." : "Go to another month, or add an event."}</EmptyStateDescription>
            </EmptyState>
          )}
        </div>
      )}
    </div>
  )
}

type Chip = { event: CalendarEvent; tone: { block: string; dot: string }; open: boolean; held: boolean; onOpen: () => void }

/* One row of the month. The days are the squares, and the events lie over them, one lane each. */
function MonthWeek({
  start,
  day,
  today,
  month,
  events,
  chip,
  rows,
  onHold,
  onDay,
  onEmpty,
}: {
  start: number
  day: number
  today: number | null
  month: [first: number, last: number]
  events: CalendarEvent[]
  chip: (event: CalendarEvent) => Chip
  rows: (events: CalendarEvent[], day: number) => React.ReactNode
  onHold: (press: React.PointerEvent, event: CalendarEvent) => void
  onDay: (day: number) => void
  onEmpty: (day: number) => void
}) {
  const placed = lanes(events, start)
  return (
    <div className="grid min-h-12 flex-1 grid-cols-7 border-t border-line first:border-t-0 @xl:min-h-[126px] @xl:grid-rows-[34px_repeat(3,24px)_22px_1fr]">
      {days(start).map((d, column) => {
        const list = on(events, d)
        const more = placed.filter((p) => p.lane >= LANES && p.from <= column && p.to >= column).length
        const out = d < month[0] || d > month[1]
        return (
          <React.Fragment key={d}>
            <div
              data-day={d}
              style={{ gridColumn: column + 1 }}
              onClick={() => onEmpty(d)}
              className={cn("row-start-1 border-l border-line pt-1.5 text-center @xl:row-span-full @xl:pl-1.5 @xl:text-left", column === 0 && "border-l-0", out && "bg-canvas/60")}
            >
              <button
                type="button"
                data-key={toDay(d)}
                tabIndex={d === day ? 0 : -1}
                aria-label={`${longDay(d)}, ${list.length === 0 ? "nothing" : list.length === 1 ? "1 event" : `${list.length} events`}`}
                aria-current={d === today ? "date" : undefined}
                aria-pressed={d === day}
                onClick={(event) => {
                  event.stopPropagation()
                  onDay(d)
                }}
                className={cn(
                  "inline-grid size-6 place-items-center rounded-full text-[12.5px] tabular-nums outline-none hover:bg-hover focus-visible:ring-3 focus-visible:ring-brand/25",
                  out && "text-ink-3",
                  d === day && "@max-xl:bg-fill @max-xl:font-medium",
                  d === today && "bg-ink! font-medium text-page"
                )}
              >
                {new Date(d).getUTCDate()}
              </button>
              <span aria-hidden className="mt-0.5 flex h-2 items-center justify-center gap-1 @xl:hidden">
                {list.slice(0, 3).map((e) => (
                  <span key={e.id} className={cn("size-1.5 rounded-full", chip(e).tone.dot)} />
                ))}
              </span>
            </div>
            {more > 0 && (
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    style={{ gridColumn: column + 1 }}
                    className="row-start-5 mx-1 hidden self-start rounded-md px-1.5 text-left text-[12px] leading-5 text-ink-2 outline-none hover:bg-hover hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 @xl:block"
                  >
                    {more} more
                  </button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-72 p-2">
                  <h3 className="px-2 pt-1 pb-1.5 font-medium">{longDay(d)}</h3>
                  <ul>{rows(list, d)}</ul>
                </PopoverContent>
              </Popover>
            )}
          </React.Fragment>
        )
      })}
      {placed
        .filter((p) => p.lane < LANES)
        .map((p) => (
          <Bar key={p.event.id} {...chip(p.event)} place={p} row={p.lane + 2} onHold={(press) => onHold(press, p.event)} className="hidden @xl:flex" />
        ))}
    </div>
  )
}

function Week({
  start,
  day,
  now,
  events,
  chip,
  onDay,
  onKeyDown,
  onPick,
  onHold,
  onHoldTime,
}: {
  start: number
  day: number
  now: number | null
  events: CalendarEvent[]
  chip: (event: CalendarEvent) => Chip
  onDay: (day: number) => void
  onKeyDown: (event: React.KeyboardEvent) => void
  onPick: (from: number) => void
  onHold: (press: React.PointerEvent, event: CalendarEvent) => void
  onHoldTime: (press: React.PointerEvent, event: CalendarEvent, edge: boolean) => void
}) {
  const hours = React.useRef<HTMLDivElement>(null)
  const long = lanes(events.filter(isLong), start)
  const longToday = on(events, day).filter(isLong)
  const today = now === null ? null : dayOf(now)

  React.useLayoutEffect(() => {
    if (hours.current) hours.current.scrollTop = OPEN_AT * HOUR - 14
  }, [])

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-card border border-line bg-surface">
      <div onKeyDown={onKeyDown} className="grid shrink-0 grid-cols-7 border-b border-line px-1 @xl:grid-cols-[56px_repeat(7,minmax(0,1fr))] @xl:px-0">
        {days(start).map((d) => (
          <button
            key={d}
            type="button"
            data-key={toDay(d)}
            tabIndex={d === day ? 0 : -1}
            aria-label={longDay(d)}
            aria-pressed={d === day}
            aria-current={d === today ? "date" : undefined}
            onClick={() => onDay(d)}
            className="group/day flex flex-col items-center gap-1 rounded-lg py-2 text-[12.5px] text-ink-3 outline-none focus-visible:ring-3 focus-visible:ring-brand/25 focus-visible:ring-inset @xl:flex-row @xl:justify-center @xl:gap-1.5 @xl:first:col-start-2"
          >
            {weekday(d)}
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full font-medium text-ink tabular-nums group-hover/day:bg-hover",
                d === day && "@max-xl:bg-fill",
                d === today && "bg-ink! text-page"
              )}
            >
              {new Date(d).getUTCDate()}
            </span>
          </button>
        ))}
      </div>

      {long.length > 0 && (
        <div className="hidden max-h-28 shrink-0 auto-rows-[24px] grid-cols-[56px_repeat(7,minmax(0,1fr))] overflow-y-auto border-b border-line py-1 @xl:grid">
          <span className="row-start-1 pr-2 text-right text-[11.5px] leading-6 text-ink-3">All day</span>
          {/* Nothing to see: these are the days an event can be dropped on. */}
          {days(start).map((d, n) => (
            <span key={d} aria-hidden data-day={d} style={{ gridColumn: n + 2, gridRow: `1 / ${Math.max(...long.map((p) => p.lane)) + 2}` }} />
          ))}
          {long.map((p) => (
            <Bar key={p.event.id} {...chip(p.event)} place={p} row={p.lane + 1} offset={1} onHold={(press) => onHold(press, p.event)} />
          ))}
        </div>
      )}
      {longToday.length > 0 && (
        <ul className="grid shrink-0 gap-0.5 border-b border-line p-1.5 @xl:hidden">
          {longToday.map((e) => (
            <li key={e.id} className="grid h-6">
              <Bar {...chip(e)} />
            </li>
          ))}
        </ul>
      )}

      <div ref={hours} data-hours className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative grid grid-cols-[56px_minmax(0,1fr)] @xl:grid-cols-[56px_repeat(7,minmax(0,1fr))]" style={{ height: 24 * HOUR }}>
          <div aria-hidden className="relative">
            {Array.from({ length: 23 }, (_, n) => (
              <span key={n} style={{ top: (n + 1) * HOUR }} className="absolute right-2 -translate-y-1/2 text-[11.5px] whitespace-nowrap text-ink-3 tabular-nums">
                {hourName((n + 1) * 60 * MINUTE)}
              </span>
            ))}
          </div>
          {days(start).map((d) => (
            <div
              key={d}
              data-day={d}
              data-times
              role="group"
              aria-label={longDay(d)}
              onClick={(event) => {
                const y = event.clientY - event.currentTarget.getBoundingClientRect().top
                onPick(d + Math.min(Math.floor((y / HOUR) * 2) * 30, 23 * 60) * MINUTE)
              }}
              style={{ backgroundSize: `100% ${HOUR}px` }}
              className={cn("relative border-l border-line bg-[linear-gradient(to_bottom,var(--line-soft)_1px,transparent_1px)] dark:bg-[linear-gradient(to_bottom,var(--line)_1px,transparent_1px)]", d !== day && "hidden @xl:block")}
            >
              {stack(events.filter((e) => !isLong(e)), d).map(({ event, from, to, column, columns }) => {
                const { tone, open, held, onOpen } = chip(event)
                const height = Math.max(((to - from) / 60 / MINUTE) * HOUR, 22) - 2
                return (
                  <button
                    key={event.id}
                    type="button"
                    aria-label={`${event.title}, ${times(event, d)}`}
                    aria-current={open || undefined}
                    onPointerDown={(press) => onHoldTime(press, event, !!(press.target as Element).closest("[data-edge]"))}
                    onClick={(click) => {
                      click.stopPropagation()
                      onOpen()
                    }}
                    style={{ top: ((from - d) / 60 / MINUTE) * HOUR + 1, height, left: `calc(${(column / columns) * 100}% + 2px)`, width: `calc(${100 / columns}% - 5px)` }}
                    className={cn(
                      "group/event absolute flex flex-col overflow-hidden rounded-md border px-2 text-left text-[12.5px] leading-tight outline-none select-none focus-visible:ring-3 focus-visible:ring-brand/25 aria-[current=true]:border-ink",
                      height < 36 ? "justify-center" : "py-1.5",
                      tone.block,
                      held && "z-10 cursor-grabbing shadow-pop"
                    )}
                  >
                    <span className="max-w-full truncate font-medium">{event.title}</span>
                    {height >= 36 && <span className="max-w-full truncate opacity-75">{brief(event)}</span>}
                    {height >= 66 && event.where && <span className="max-w-full truncate opacity-75">{event.where}</span>}
                    {to === toMs(event.end) && <span data-edge aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 cursor-ns-resize" />}
                  </button>
                )
              })}
              {d === today && now !== null && (
                <span aria-hidden style={{ top: ((now - d) / 60 / MINUTE) * HOUR }} className="pointer-events-none absolute inset-x-0 z-10 h-px bg-danger">
                  <span className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full bg-danger" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* An event as a strip, over one day or several. The side it goes on past is cut straight. */
function Bar({
  event,
  tone,
  open,
  held,
  onOpen,
  place,
  row,
  offset = 0,
  onHold,
  className,
}: Chip & { place?: Placed; row?: number; offset?: number; onHold?: (press: React.PointerEvent) => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={`${event.title}, ${times(event)}`}
      aria-current={open || undefined}
      onPointerDown={onHold}
      onClick={(click) => {
        click.stopPropagation()
        onOpen()
      }}
      style={place && { gridColumn: `${place.from + 1 + offset} / ${place.to + 2 + offset}`, gridRow: row }}
      className={cn(
        "mx-1 flex h-[22px] min-w-0 items-center gap-1.5 self-start rounded-md border px-1.5 text-left text-[12.5px] leading-none outline-none select-none focus-visible:ring-3 focus-visible:ring-brand/25 aria-[current=true]:border-ink",
        tone.block,
        place?.before && "ml-0 rounded-l-none border-l-0",
        place?.after && "mr-0 rounded-r-none border-r-0",
        held && "z-10 cursor-grabbing shadow-pop",
        className
      )}
    >
      <span className="truncate leading-normal font-medium">{event.title}</span>
      {!isLong(event) && <span className="ml-auto shrink-0 text-[11.5px] tabular-nums opacity-75 @max-4xl:hidden">{shortClock(event.start)}</span>}
    </button>
  )
}

function EventRow({ event, tone, open, onOpen, day, kind }: Chip & { day: number; kind?: string }) {
  return (
    <li>
      <button
        type="button"
        aria-current={open || undefined}
        onClick={onOpen}
        className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors duration-(--motion-fast) outline-none hover:bg-hover focus-visible:ring-3 focus-visible:ring-brand/25 focus-visible:ring-inset aria-[current=true]:bg-fill"
      >
        <span aria-hidden className={cn("size-2 shrink-0 rounded-full", tone.dot)} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{event.title}</span>
          <span className="block truncate text-[13px] text-ink-2">{[times(event, day), event.where ?? kind].filter(Boolean).join(", ")}</span>
        </span>
      </button>
    </li>
  )
}

const days = (from: number, count = 7) => Array.from({ length: count }, (_, n) => from + n * DAY)
/* The 36rem in the @xl classes, measured the same way: inside the padding. */
function isWide(root: HTMLElement | null) {
  if (!root) return false
  const { paddingLeft, paddingRight } = getComputedStyle(root)
  return root.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight) >= 36 * parseFloat(getComputedStyle(document.documentElement).fontSize)
}

/** "Dec 21 to 27, 2026" */
function weekTitle(start: number) {
  const end = start + 6 * DAY
  const [a, b] = [new Date(start), new Date(end)]
  if (a.getUTCFullYear() !== b.getUTCFullYear()) return `${shortDay(start)}, ${a.getUTCFullYear()} to ${shortDay(end)}, ${b.getUTCFullYear()}`
  return `${shortDay(start)} to ${a.getUTCMonth() === b.getUTCMonth() ? b.getUTCDate() : shortDay(end)}, ${b.getUTCFullYear()}`
}

/** "9:30 AM to 9:45 AM", "All day" or "Dec 24 to Dec 27". With a day, only the part on that day. */
function times(e: Span, day?: number) {
  const [first, last] = [firstDay(e), lastDay(e)]
  if (isLong(e)) return first === last || day !== undefined ? "All day" : `${shortDay(first)} to ${shortDay(last)}`
  return `${clock(toMs(e.start))} to ${clock(toMs(e.end))}`
}

/** "10 AM" or "9:30 AM" */
const shortClock = (time: string) => clock(toMs(time)).replace(":00", "")

/** "10 to 11 AM", where there is little room. */
function brief(e: Span) {
  const [start, end] = [shortClock(e.start), shortClock(e.end)]
  return `${start.slice(-2) === end.slice(-2) ? start.slice(0, -3) : start} to ${end}`
}

type Placed = { event: CalendarEvent; lane: number; from: number; to: number; before: boolean; after: boolean }

/** Gives each event of a week the first lane that is free on all of its days. */
function lanes(events: CalendarEvent[], start: number): Placed[] {
  const taken: number[] = []
  return events
    .filter((e) => firstDay(e) <= start + 6 * DAY && lastDay(e) >= start)
    .sort((a, b) => Math.max(firstDay(a), start) - Math.max(firstDay(b), start) || lastDay(b) - firstDay(b) - (lastDay(a) - firstDay(a)) || byTime(a, b))
    .map((event) => {
      const from = Math.max(0, (firstDay(event) - start) / DAY)
      const to = Math.min(6, (lastDay(event) - start) / DAY)
      let lane = 0
      while ((taken[lane] ?? -1) >= from) lane += 1
      taken[lane] = to
      return { event, lane, from, to, before: firstDay(event) < start, after: lastDay(event) > start + 6 * DAY }
    })
}

/** The events of one day between the hours. The ones that overlap share the width. */
function stack(events: CalendarEvent[], day: number) {
  const items = events
    .map((event) => ({ event, from: Math.max(toMs(event.start), day), to: Math.min(toMs(event.end), day + DAY), column: 0, columns: 1 }))
    .filter((i) => i.to > i.from)
    .sort((a, b) => a.from - b.from || b.to - a.to)
  let group: typeof items = []
  let end = 0
  const close = () => {
    const columns = Math.max(0, ...group.map((i) => i.column)) + 1
    for (const i of group) i.columns = columns
    group = []
  }
  for (const item of items) {
    if (item.from >= end) close()
    const busy = new Set(group.filter((i) => i.to > item.from).map((i) => i.column))
    while (busy.has(item.column)) item.column += 1
    group.push(item)
    end = Math.max(group.length === 1 ? 0 : end, item.to)
  }
  close()
  return items
}

/** The day under the pointer. */
function dayAt(root: HTMLElement | null, x: number, y: number, only = "[data-day]") {
  const boxes = [...(root?.querySelectorAll<HTMLElement>(only) ?? [])].map((el) => ({ el, box: el.getBoundingClientRect() })).filter(({ box }) => box.width > 0 && x >= box.left && x < box.right)
  /* In the week the all day row and the hours are the same days, so the column is enough. */
  const hit = boxes.find(({ box }) => y >= box.top && y < box.bottom) ?? (boxes.length <= 2 ? boxes[0] : undefined)
  return hit ? Number(hit.el.dataset.day) : null
}

/** The time under the pointer in the week. */
function timeAt(root: HTMLElement | null, x: number, y: number) {
  const day = dayAt(root, x, y, "[data-times]")
  const column = root?.querySelector(`[data-times][data-day="${day}"]`)
  if (day === null || !column) return null
  const at = ((y - column.getBoundingClientRect().top) / HOUR) * 60 * MINUTE
  return day + Math.min(Math.max(at, 0), DAY - MINUTE)
}

/* A mouse drags after 5px. A finger holds for a moment first, so a swipe still scrolls. Escape lets go without a change. */
function startDrag(press: React.PointerEvent, { onMove, onEnd }: { onMove: (x: number, y: number) => void; onEnd: (kept: boolean) => void }) {
  if (press.button !== 0) return
  const { clientX: x0, clientY: y0, pointerId } = press
  const touch = press.pointerType === "touch"
  let held = false
  const hold = touch ? setTimeout(() => begin(), 250) : undefined
  const begin = () => {
    held = true
    onMove(x0, y0)
  }
  const stop = () => {
    clearTimeout(hold)
    window.removeEventListener("pointermove", move)
    window.removeEventListener("pointerup", up)
    window.removeEventListener("pointercancel", cancel)
    window.removeEventListener("keydown", key, true)
    window.removeEventListener("touchmove", still)
    window.removeEventListener("contextmenu", still)
  }
  const move = (e: PointerEvent) => {
    if (e.pointerId !== pointerId) return
    if (!held) {
      if (Math.hypot(e.clientX - x0, e.clientY - y0) < 5) return
      if (touch) return stop()
      begin()
    }
    onMove(e.clientX, e.clientY)
  }
  /* Letting go is not a click on what is under the pointer. */
  const swallow = () => {
    const click = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
    }
    window.addEventListener("click", click, { capture: true, once: true })
    setTimeout(() => window.removeEventListener("click", click, { capture: true }), 0)
  }
  const up = (e: PointerEvent) => {
    if (e.pointerId !== pointerId) return
    stop()
    if (!held) return
    swallow()
    onEnd(true)
  }
  const cancel = () => {
    stop()
    if (held) onEnd(false)
  }
  const key = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !held) return
    e.preventDefault()
    e.stopPropagation()
    window.addEventListener("pointerup", swallow, { once: true })
    cancel()
  }
  const still = (e: Event) => held && e.preventDefault()
  window.addEventListener("pointermove", move)
  window.addEventListener("pointerup", up)
  window.addEventListener("pointercancel", cancel)
  window.addEventListener("keydown", key, true)
  window.addEventListener("touchmove", still, { passive: false })
  window.addEventListener("contextmenu", still)
}

export { EventCalendar, KINDS, type CalendarEvent, type CalendarView, type EventKind }
