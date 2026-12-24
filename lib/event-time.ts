export type Span = { start: string; end: string }

/*
 * Time for the event calendar. Inside the calendar a time is what the clock on
 * the wall says, counted in milliseconds as if that wall were in UTC. A day is
 * then always 24 hours, and no clock change gets in the way.
 *
 * The type stands above this on purpose: the shadcn CLI drops a comment on the
 * first line of a file.
 */

export const MINUTE = 60_000
export const HOUR = 60 * MINUTE
export const DAY = 24 * HOUR
/** Moves in the week go in steps of this. */
export const SNAP = 15 * MINUTE

const FORM = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)? ?(Z|[+-]\d{2}(?::?\d{2})?)?)?$/i

const clocks = new Map<string, Intl.DateTimeFormat>()

/** What the clock says in a time zone at a moment. */
export function wallTime(moment: number, zone: string) {
  let clock = clocks.get(zone)
  if (!clock) {
    clock = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })
    clocks.set(zone, clock)
  }
  const part = Object.fromEntries(clock.formatToParts(moment).map(({ type, value }) => [type, Number(value)]))
  return Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute, part.second)
}

/** The moment at which the clock in a time zone says this. */
export function momentOf(wall: number, zone: string) {
  const guess = wall - (wallTime(wall, zone) - wall)
  /* The first try can be off by an hour around a clock change. */
  const moment = wall - (wallTime(guess, zone) - guess)
  /* The clock never says a time in the hour it skips. West of UTC that would end up an hour early. */
  return wallTime(moment, zone) < wall ? guess : moment
}

/** The parts of a day or a time as it is written, or null when it is neither. */
function read(value: string) {
  const [, day, clock, zone] = FORM.exec(value.trim()) ?? []
  if (!day) return null
  const offset = !zone || /^z$/i.test(zone) ? zone && "Z" : `${zone.slice(0, 3)}:${zone.slice(3).replace(":", "") || "00"}`
  const ms = Date.parse(`${day}T${clock ?? "00:00"}${offset ?? "Z"}`)
  return Number.isNaN(ms) ? null : { ms, timed: !!clock, zoned: !!zone }
}

/**
 * An event with its times as the clock on the wall in `zone` says them:
 * "2026-12-22T09:30", or "2026-12-24" for a whole day. A time with a Z or an
 * offset is a moment, so it is converted. One without is taken as it is. Null
 * when a time can't be read.
 */
export function onTheWall<T extends Span>(event: T, zone: string): T | null {
  const [start, end] = [read(String(event.start)), read(String(event.end))]
  if (!start || !end) return null
  const write = start.timed ? toTime : toDay
  const wall = (time: typeof start) => (time.zoned ? wallTime(time.ms, zone) : time.ms)
  const from = wall(start)
  let to = wall(end)
  /* In the hour the clock repeats, the end can read as before the start. Then it shows as long as it is. */
  if (to <= from && start.zoned && end.zoned) to = from + (end.ms - start.ms)
  return { ...event, start: write(from), end: write(Math.max(from, to)) }
}

/**
 * The same event with its times as moments in UTC, for a server that stores
 * those. A time without a zone is what the clock says in `zone`. A day on its
 * own, and a time that has a zone already, stay as they are.
 */
export function toMoments<T extends Partial<Span>>(event: T, zone: string): T {
  const [start, end] = [event.start, event.end].map((value) => {
    const time = value === undefined ? null : read(value)
    return time && { wall: time.ms, ms: time.timed && !time.zoned ? momentOf(time.ms, zone) : time.ms, plain: time.timed && !time.zoned }
  })
  /* Around a clock change the end can land on or before the start. Then the event keeps its length. */
  if (start?.plain && end?.plain && end.ms <= start.ms) end.ms = start.ms + Math.max(0, end.wall - start.wall)
  const write = (time: typeof start) => (time?.plain ? new Date(time.ms).toISOString() : undefined)
  return { ...event, ...(start?.plain && { start: write(start) }), ...(end?.plain && { end: write(end) }) }
}

/** New times in the form the event had them: with a zone they are moments in UTC, without one they stay as the clock says. */
export function likeBefore(before: Span, next: Span, zone: string): Span {
  if (!read(before.start)?.zoned || allDay(next)) return { start: next.start, end: next.end }
  /* A time nobody changed stays the moment it was. The clock says some times twice a year. */
  const old = onTheWall(before, zone)
  if (old?.start === next.start && old.end === next.end) return { start: before.start, end: before.end }
  const made = toMoments({ start: next.start, end: next.end }, zone)
  const length = toMs(next.end) - toMs(next.start)
  /* Moved, not pulled, to a start the clock skips: it starts later, so it ends later too. */
  if (old && old.start !== next.start && toMs(old.end) - toMs(old.start) === length && wallTime(read(made.start)!.ms, zone) !== toMs(next.start))
    return { start: made.start, end: new Date(read(made.start)!.ms + length).toISOString() }
  const start = old?.start === next.start ? before.start : made.start
  const end = old?.end === next.end ? before.end : made.end
  const [from, to] = [read(start), read(end)]
  if (from && to && to.ms <= from.ms) return { start, end: new Date(from.ms + Math.max(0, length)).toISOString() }
  return { start, end }
}

export const allDay = (e: Span) => !e.start.includes("T")
export const toMs = (value: string) => Date.parse(value.includes("T") ? `${value}Z` : `${value}T00:00Z`)
export const dayOf = (ms: number) => Math.floor(ms / DAY) * DAY
export const toDay = (ms: number) => new Date(ms).toISOString().slice(0, 10)
export const toTime = (ms: number) => new Date(ms).toISOString().slice(0, 16)
export const firstDay = (e: Span) => dayOf(toMs(e.start))
/** The last day it is on. An event that ends at midnight does not touch the next day. */
export const lastDay = (e: Span) => (allDay(e) ? toMs(e.end) : Math.max(firstDay(e), dayOf(toMs(e.end) - 1)))
/** These sit at the top of the week, not between the hours. */
export const isLong = (e: Span) => allDay(e) || toMs(e.end) - toMs(e.start) >= DAY

const byTime = (a: Span, b: Span) => firstDay(a) - firstDay(b) || Number(isLong(b)) - Number(isLong(a)) || toMs(a.start) - toMs(b.start) || lastDay(b) - lastDay(a)
/** The events on a day, in order. */
export const eventsOn = <T extends Span>(events: T[], day: number) => events.filter((e) => firstDay(e) <= day && lastDay(e) >= day).sort(byTime)

/** The same length, so many milliseconds later. */
export function shift(e: Span, by: number): Span {
  const write = allDay(e) ? toDay : toTime
  return { start: write(toMs(e.start) + by), end: write(toMs(e.end) + by) }
}

export function addMonths(ms: number, by: number) {
  const d = new Date(ms)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by + 1, 0)).getUTCDate()
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by, Math.min(d.getUTCDate(), last))
}

const snap = (ms: number) => Math.round(ms / SNAP) * SNAP
const clamp = (n: number, least: number, most: number) => Math.min(Math.max(n, least), most)

/**
 * Drags an event from one time to another. The part you hold stays on the day
 * under the pointer: for the part after midnight that is the second day, and
 * the start stays on the day before it.
 */
export function dragTo(event: Span, from: number, to: number): Span {
  const by = snap(to - from)
  if (!by) return { start: event.start, end: event.end }
  const start = toMs(event.start)
  const before = dayOf(from) - dayOf(start)
  const day = dayOf(to) - before
  return shift(event, clamp(start + by, day, day + DAY - SNAP) - start)
}

/** Pulls the end of an event, also past midnight. It stays under a day long, because a longer one is not between the hours. */
export function pullEnd(event: Span, from: number, to: number): Span {
  const by = snap(to - from)
  const [start, end] = [toMs(event.start), toMs(event.end)]
  return { start: event.start, end: !by ? event.end : toTime(clamp(end + by, start + SNAP, start + DAY - SNAP)) }
}

export type Placed<T> = { event: T; lane: number; from: number; to: number; before: boolean; after: boolean }

/** Gives each event of a week the first lane that is free on all of its days. */
export function lanes<T extends Span>(events: T[], start: number): Placed<T>[] {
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

/**
 * The events of one day between the hours. The ones that overlap share the
 * width. A short event is drawn at least `least` long, so that counts too:
 * two of 15 minutes in a row would lie on top of each other.
 */
export function stack<T extends Span>(events: T[], day: number, least = 0) {
  const items = events
    .filter((event) => firstDay(event) <= day && lastDay(event) >= day)
    .map((event) => {
      const from = Math.max(toMs(event.start), day)
      const to = Math.min(toMs(event.end), day + DAY)
      return { event, from, to, shown: Math.max(to, from + least), column: 0, columns: 1 }
    })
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
    const busy = new Set(group.filter((i) => i.shown > item.from).map((i) => i.column))
    while (busy.has(item.column)) item.column += 1
    group.push(item)
    end = Math.max(group.length === 1 ? 0 : end, item.shown)
  }
  close()
  return items
}

const LOCALE = "en-US"
const format = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: "UTC" })
  return (ms: number) => f.format(ms)
}
export const monthName = format({ month: "long", year: "numeric" })
export const shortDay = format({ month: "short", day: "numeric" })
export const longDay = format({ weekday: "long", month: "long", day: "numeric" })
export const weekday = format({ weekday: "short" })
export const hourName = format({ hour: "numeric" })
const clock = format({ hour: "numeric", minute: "2-digit" })

/** "10 AM" or "9:30 AM" */
export const shortClock = (time: string) => clock(toMs(time)).replace(":00", "")

/** "9:30 AM to 9:45 AM", "All day", "Dec 24 to Dec 27" or "Dec 22, 9 AM to Dec 23, 11 AM". With a day, an all day event is just that. */
export function times(e: Span, day?: number) {
  const [first, last] = [firstDay(e), lastDay(e)]
  if (allDay(e)) return first === last || day !== undefined ? "All day" : `${shortDay(first)} to ${shortDay(last)}`
  if (isLong(e)) return `${shortDay(first)}, ${shortClock(e.start)} to ${shortDay(toMs(e.end))}, ${shortClock(e.end)}`
  return `${clock(toMs(e.start))} to ${clock(toMs(e.end))}`
}

/** "10 to 11 AM", where there is little room. */
export function brief(e: Span) {
  const [start, end] = [shortClock(e.start), shortClock(e.end)]
  return `${start.slice(-2) === end.slice(-2) ? start.slice(0, -3) : start} to ${end}`
}

/** "Dec 21 to 27, 2026" */
export function weekTitle(start: number) {
  const end = start + 6 * DAY
  const [a, b] = [new Date(start), new Date(end)]
  if (a.getUTCFullYear() !== b.getUTCFullYear()) return `${shortDay(start)}, ${a.getUTCFullYear()} to ${shortDay(end)}, ${b.getUTCFullYear()}`
  return `${shortDay(start)} to ${a.getUTCMonth() === b.getUTCMonth() ? b.getUTCDate() : shortDay(end)}, ${b.getUTCFullYear()}`
}
