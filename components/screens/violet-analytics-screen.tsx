"use client"

import "@fontsource-variable/dm-sans"
import "@fontsource-variable/fira-code"

import * as React from "react"

import { attempt, followLink, initials, newId } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { FilterIcon } from "@/components/icons/filter"
import { GridIcon } from "@/components/icons/grid"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { HashIcon } from "@/components/icons/hash"
import { HomeIcon } from "@/components/icons/home"
import { LayersIcon } from "@/components/icons/layers"
import { LinkIcon } from "@/components/icons/link"
import { MenuIcon } from "@/components/icons/menu"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PinIcon } from "@/components/icons/pin"
import { PlusIcon } from "@/components/icons/plus"
import { RedoIcon } from "@/components/icons/redo"
import { SearchIcon } from "@/components/icons/search"
import { SlidersIcon } from "@/components/icons/sliders"
import { StarIcon } from "@/components/icons/star"
import { TableIcon } from "@/components/icons/table"
import { TrashIcon } from "@/components/icons/trash"
import { TypeIcon } from "@/components/icons/type"
import { UndoIcon } from "@/components/icons/undo"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Calendar } from "@/components/ui/calendar"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A report builder for product numbers. You give it events and it answers: the
 * chart in the middle, the table under it, and on the right the question, as
 * cards you can change. Every number is worked out from the events, in this
 * file, or by your server when you pass onQuery.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. --violet is
 * the accent on text and icons, --tint and --tint-2 lie under it. --s1 to --s8
 * are the lines of a chart, in the order they are given out. They stay apart
 * for people who are colour blind, any two of them, in both modes, so check
 * them again when you change one.
 */
const look = [
  "font-['DM_Sans_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#f5f5f5] [--surface:#ffffff] [--fill:#f5f5f5] [--field:#ffffff] [--hover:#f4f2ff] [--raised:#ffffff] [--row-on:#e7e7e7] [--row-over:#ececec]",
  "[--ink:#1f2023] [--ink-2:#5f5f64] [--ink-3:#6d6d72] [--line:#e6e6e6] [--line-soft:#f1f1f1] [--line-strong:#d4d4d8] [--line-field:#d4d4d8] [--radius:10px] [--card-radius:18px] [--edge:#88888e] [--switch-off:#85858b]",
  "[--brand:#4c42e0] [--brand-ink:#ffffff] [--focus:#4c42e0] [--violet:#4c42e0] [--tint:#f4f2ff] [--tint-2:#e5e3fb] [--tag:#0d7550] [--coral:#d8452a] [--teal:#0a8468]",
  "[--ok-ink:#0d7550] [--danger:#d92d20] [--danger-ink:#b42318] [--stop:#b42318] [--plan:#f8bc3b] [--plan-ink:#1f2023] [--deep:#28282c] [--deep-ink:#ffffff] [--heat:120_86_255]",
  "[--s1:#7856ff] [--s2:#ff455e] [--s3:#0a9977] [--s4:#9d790c] [--s5:#aa1871] [--s6:#3d97f5] [--s7:#c36bbd] [--s8:#1b6131] [--s0:#85858b]",
  "[--elev-pop:0_1px_2px_rgb(0_0_0/0.06),0_8px_24px_rgb(0_0_0/0.13)] [--card-shadow:0_1px_1px_rgb(0_0_0/0.07)]",
  "dark:[--page:#18181b] dark:[--canvas:#111113] dark:[--surface:#1f1f23] dark:[--fill:#26262b] dark:[--field:#1f1f23] dark:[--hover:#2c2949] dark:[--raised:#232328] dark:[--row-on:#2c2c32] dark:[--row-over:#222227]",
  "dark:[--ink:#f4f4f6] dark:[--ink-2:#b7b7be] dark:[--ink-3:#a0a0a8] dark:[--line:#313138] dark:[--line-soft:#28282e] dark:[--line-strong:#44444d] dark:[--line-field:#44444d] dark:[--edge:#85858f] dark:[--switch-off:#7c7c86]",
  "dark:[--brand:#6156ec] dark:[--brand-ink:#ffffff] dark:[--focus:#a89eff] dark:[--violet:#b0a7ff] dark:[--tint:#262342] dark:[--tint-2:#353060] dark:[--tag:#5fd0a3] dark:[--coral:#ff8a73] dark:[--teal:#46cfae]",
  "dark:[--ok-ink:#5fd0a3] dark:[--danger:#ff7a70] dark:[--danger-ink:#ff9d94] dark:[--deep:#3a3a42] dark:[--heat:139_111_255]",
  "dark:[--s1:#8b6fff] dark:[--s2:#ca3c28] dark:[--s3:#08b983] dark:[--s4:#c59200] dark:[--s5:#8f4c8e] dark:[--s6:#3995c1] dark:[--s7:#fc43c4] dark:[--s8:#187d54] dark:[--s0:#8f8f98]",
  "dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.05),0_12px_32px_rgb(0_0_0/0.5)] dark:[--card-shadow:0_1px_1px_rgb(0_0_0/0.4)]",
  "[--face-1:#e5dcff] [--face-1-ink:#40258f] [--face-2:#ffdcd3] [--face-2-ink:#8a2b14] [--face-3:#cdeee4] [--face-3-ink:#0b5744] [--face-4:#fbe6bb] [--face-4-ink:#664900]",
  "[--face-5:#d6e8fd] [--face-5-ink:#174a80] [--face-6:#f7d8ec] [--face-6-ink:#7c1c5a]",
]

/** Numbers. The zero has a line through it, and every digit is as wide as the next. */
const mono = "[font-family:'Fira_Code_Variable',ui-monospace,monospace] [font-feature-settings:'zero','calt'_0]"
const pop = "rounded-[10px] border-line bg-raised p-2 text-[13px] text-ink"
const item = "h-auto min-h-[33px] gap-2.5 rounded-[5px] px-2.5 py-1.5 text-[13px] font-medium focus:text-(--violet) focus:[&_svg]:text-(--violet) max-md:min-h-10"
const itemOn = "bg-brand text-brand-ink focus:bg-brand focus:text-brand-ink [&_svg]:text-brand-ink focus:[&_svg]:text-brand-ink"
const button = "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-[5px] border border-line bg-page px-2.5 text-[13px] font-medium whitespace-nowrap text-ink transition-colors duration-(--motion-fast) focus-ring hover:border-line-strong data-[state=open]:border-(--tint-2) data-[state=open]:bg-(--tint-2) data-[state=open]:text-(--violet) max-md:h-10"
const strong = "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-[5px] bg-brand px-4 text-[13px] font-medium whitespace-nowrap text-brand-ink transition-colors duration-(--motion-fast) focus-ring hover:bg-[color-mix(in_srgb,var(--brand),black_12%)] disabled:pointer-events-none max-md:h-10"
const quiet = "inline-flex size-7 shrink-0 items-center justify-center rounded-[5px] text-ink transition-colors duration-(--motion-fast) focus-ring hover:bg-(--row-over) data-[state=open]:bg-(--tint-2) data-[state=open]:text-(--violet) max-md:size-10"
const word = "inline-flex min-w-0 items-center gap-1 rounded-[4px] px-1 py-0.5 text-start text-[12px] font-medium text-ink transition-colors duration-(--motion-fast) focus-ring hover:bg-(--tint) hover:text-(--violet) data-[state=open]:bg-(--tint-2) data-[state=open]:text-(--violet) max-md:min-h-10 max-md:px-2"
const field = "h-9 w-full min-w-0 rounded-[5px] border border-edge bg-field px-2.5 text-[13px] text-ink focus-ring-inset placeholder:text-ink-3 max-md:h-10 max-md:text-[16px]"

const MOTION = `
@keyframes violet-draw{from{clip-path:inset(-20px 100% -40px 0)}to{clip-path:inset(-20px -20px -40px 0)}}
@keyframes violet-grow{from{transform:scaleY(0)}}
@keyframes violet-wide{from{transform:scaleX(0)}}
@keyframes violet-in{from{opacity:0;transform:translateY(6px)}}
@keyframes violet-pulse{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){[data-violet-motion],[data-violet-motion] *{animation:none!important;transition:none!important}}
`

export type EventValue = string | number | boolean
export type AnalyticsEvent = {
  id: string
  name: string
  /** ISO, in the time of the project, such as 2026-12-23T09:12:00. A zone at the end is not read. */
  time: string
  /** The id of who did it. */
  user: string
  props?: Record<string, EventValue>
}
export type AnalyticsUser = { id: string; name: string; email?: string; props?: Record<string, EventValue> }
/** What an event means. An event without one shows its own name. */
export type EventInfo = { name: string; description?: string; group?: string }
export type PropertyInfo = {
  /** The key in props. */
  name: string
  label?: string
  description?: string
  type?: "text" | "number"
  /** Where it is kept. */
  on?: "event" | "user"
  /** Written before a number, such as $. */
  prefix?: string
}
export type FilterTest = "is" | "is-not" | "has" | "has-not" | "set" | "not-set" | "more" | "less" | "between"
export type ReportFilter = { id: string; property: string; test: FilterTest; values: string[] }
export type ReportStep = { id: string; /** The name of an event, or * for all of them. */ event: string; filters?: ReportFilter[] }
export type Measure = "uniques" | "total" | "per-user" | "sum" | "average" | "median" | "min" | "max"
export type ReportMetric = {
  id: string
  /** One of these events counts. */
  events: ReportStep[]
  measure: Measure
  /** For sum, average, median, min and max. */
  property?: string
  /** Count users when it is empty, or one of `groups`, such as companies. */
  by?: string
  running?: "sum" | "average"
  /** Works with the other metrics by their letters, such as A / B * 100. */
  formula?: string
  name?: string
  hidden?: boolean
}
export type ReportRange = { last: "today" | "yesterday" | "7d" | "30d" | "3m" | "6m" | "12m" } | { from: string; to: string }
export type ReportUnit = "hour" | "day" | "week" | "month"
export type ReportChart = "line" | "area" | "column" | "stack" | "bar" | "pie" | "metric" | "table"
export type ReportKind = "insights" | "funnel" | "retention"
export type AnalyticsReport = {
  id: string
  name: string
  description?: string
  kind: ReportKind
  metrics: ReportMetric[]
  funnel: { steps: ReportStep[]; within: number; unit: "hour" | "day" | "week"; anyOrder?: boolean; /** Count every time someone starts, not each person once. */ every?: boolean; without?: string; by?: string; show?: "steps" | "trend" }
  retention: { first: ReportStep; then: ReportStep; unit: "day" | "week" | "month"; orLater?: boolean; by?: string; show?: "curve" | "trend"; at?: number }
  filters: ReportFilter[]
  /** Names of properties. */
  breakdown: string[]
  range: ReportRange
  unit: ReportUnit
  compare?: "period" | "week" | "month" | "year"
  without?: { weekends?: boolean; today?: boolean }
  chart: ReportChart
  /** The series that are drawn. Empty draws the biggest ones. */
  picked?: string[]
  log?: boolean
  labels?: boolean
  legend?: boolean
  /** A colour from 1 to 8 for a series, by its key. */
  colours?: Record<string, number>
  /** The id of a person, and when it last changed. */
  by?: string
  updated?: string
}
export type BoardCard = { id: string; /** The id of a report. */ report?: string; /** Words, when it has no report. */ text?: string; /** Of 12 columns. */ wide: number; /** Of the chart, in px. */ tall: number }
export type AnalyticsBoard = { id: string; name: string; description?: string | null; cards: BoardCard[]; pinned?: boolean; starred?: boolean; by?: string; updated?: string }
/** Something that happened, on the day it did. It shows under the chart. */
export type AnalyticsNote = { id: string; date: string; text: string; tag?: string | null; by?: string }
export type AnalyticsPerson = { id: string; name: string }

export type AnalyticsSeries = {
  key: string
  /** Which metric it is, from 0. */
  metric: number
  /** The value of each property it is broken down by. */
  parts: string[]
  /** One for each bucket. */
  values: (number | null)[]
  /** Over the whole time. Not always the sum: a person counts once. */
  total: number | null
  past?: (number | null)[]
  pastTotal?: number | null
}
export type InsightsAnswer = { kind: "insights"; /** When each one starts. */ buckets: string[]; series: AnalyticsSeries[] }
export type FunnelGroup = { key: string; parts: string[]; /** How many got to each step. */ counts: number[]; /** The median from the step before, in seconds. */ seconds: (number | null)[]; pastCounts?: number[]; trend: (number | null)[] }
export type FunnelAnswer = { kind: "funnel"; buckets: string[]; groups: FunnelGroup[] }
export type RetentionGroup = {
  key: string
  parts: string[]
  size: number
  /** From 0 to 1, for each step. */
  rate: (number | null)[]
  /** From this step on, not everyone had the time yet. */
  openFrom: number
  rows: { date: string; size: number; kept: (number | null)[] }[]
}
export type RetentionAnswer = { kind: "retention"; groups: RetentionGroup[] }
export type ReportAnswer = InsightsAnswer | FunnelAnswer | RetentionAnswer

export type AnalyticsPage = { at: "home" | "events" | "users" | "properties" | "reports" } | { at: "report" | "board"; id: string }
export type VioletAnalyticsOpen = "search" | "create" | "chart-menu" | "metric" | "filter" | "dates" | "save" | "shortcuts" | "query" | "menu" | "annotations" | "chart"

/* Time. Everything is counted in the time of the project, as if it were UTC, so a server and a browser agree. */
const HOUR = 3_600_000
const DAY = 24 * HOUR
const toMs = (iso: string) => Date.parse(`${(iso.length < 11 ? `${iso.slice(0, 10)}T00:00:00` : iso.slice(0, 19)).padEnd(19, ":00")}Z`)
const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 19)
const dayOf = (ms: number) => toIso(ms).slice(0, 10)
const startOfDay = (ms: number) => Math.floor(ms / DAY) * DAY
const weekday = (ms: number) => new Date(ms).getUTCDay()
/** A month or a year earlier, on the last day when the month is too short. */
function monthsBack(ms: number, months: number) {
  const d = new Date(ms)
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - months, 1))
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate()
  return first.getTime() + (Math.min(d.getUTCDate(), last) - 1) * DAY + (ms - startOfDay(ms))
}
const formats = new Map<string, Intl.DateTimeFormat>()
function say(ms: number, options: Intl.DateTimeFormatOptions) {
  const key = JSON.stringify(options)
  const format = formats.get(key) ?? new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" })
  formats.set(key, format)
  return format.format(ms)
}
const shortDay = (ms: number) => say(ms, { month: "short", day: "numeric" })
const longDay = (ms: number) => say(ms, { month: "short", day: "numeric", year: "numeric" })
const clock = (ms: number) => say(ms, { hour: "numeric", minute: "2-digit" })
const bucketShort = (ms: number, unit: ReportUnit, many: boolean) =>
  unit === "hour" ? (many ? say(ms, { weekday: "short", hour: "numeric" }) : say(ms, { hour: "numeric" })) : unit === "month" ? say(ms, { month: "short", year: "2-digit" }) : shortDay(ms)
const bucketLong = (ms: number, unit: ReportUnit) =>
  unit === "hour" ? `${say(ms, { weekday: "short", month: "short", day: "numeric" })}, ${say(ms, { hour: "numeric" })}` : unit === "week" ? `${shortDay(ms)} to ${shortDay(ms + 6 * DAY)}` : unit === "month" ? say(ms, { month: "long", year: "numeric" }) : say(ms, { weekday: "short", month: "short", day: "numeric", year: "numeric" })

const LAST: { value: "today" | "yesterday" | "7d" | "30d" | "3m" | "6m" | "12m"; label: string; long: string }[] = [
  { value: "today", label: "Today", long: "Today" },
  { value: "yesterday", label: "Yesterday", long: "Yesterday" },
  { value: "7d", label: "7D", long: "Last 7 days" },
  { value: "30d", label: "30D", long: "Last 30 days" },
  { value: "3m", label: "3M", long: "Last 3 months" },
  { value: "6m", label: "6M", long: "Last 6 months" },
  { value: "12m", label: "12M", long: "Last 12 months" },
]
const rangeWords = (range: ReportRange) => ("last" in range ? LAST.find((l) => l.value === range.last)!.long : range.from === range.to ? longDay(toMs(range.from)) : `${longDay(toMs(range.from))} to ${longDay(toMs(range.to))}`)

/** From and to, without the last moment. */
function spanOf(range: ReportRange, now: number): [number, number] {
  const today = startOfDay(now)
  if (!("last" in range)) return range.from <= range.to ? [toMs(range.from), toMs(range.to) + DAY] : [toMs(range.to), toMs(range.from) + DAY]
  if (range.last === "today") return [today, today + DAY]
  if (range.last === "yesterday") return [today - DAY, today]
  if (range.last === "7d") return [today - 6 * DAY, today + DAY]
  if (range.last === "30d") return [today - 29 * DAY, today + DAY]
  return [monthsBack(today, range.last === "3m" ? 3 : range.last === "6m" ? 6 : 12), today + DAY]
}
/** The units that make sense for this many days. */
const unitsFor = (days: number): ReportUnit[] => (days <= 2 ? ["hour", "day"] : days <= 14 ? ["hour", "day", "week"] : days <= 45 ? ["day", "week", "month"] : ["day", "week", "month"])

function bucketsOf(report: AnalyticsReport, now: number) {
  const [from, end] = spanOf(report.range, now)
  const to = report.without?.today ? Math.min(end, startOfDay(now)) : end
  const units = unitsFor((end - from) / DAY)
  const unit = units.includes(report.unit) ? report.unit : units.includes("day") ? "day" : units[0]
  const starts: number[] = []
  let at = from
  if (unit === "week") at = from - ((weekday(from) + 6) % 7) * DAY
  if (unit === "month") at = toMs(`${dayOf(from).slice(0, 7)}-01`)
  while (at < to && at <= Math.max(now, from)) {
    const off = weekday(at) % 6 === 0
    if (!(report.without?.weekends && off && (unit === "hour" || unit === "day"))) starts.push(at)
    at = unit === "hour" ? at + HOUR : unit === "day" ? at + DAY : unit === "week" ? at + 7 * DAY : monthsBack(at, -1)
  }
  const stop = (start: number) => Math.min(to, unit === "hour" ? start + HOUR : unit === "day" ? start + DAY : unit === "week" ? start + 7 * DAY : monthsBack(start, -1))
  /* The last one is not over yet, so its number will still grow. */
  const last = starts.at(-1)
  const open = last !== undefined && stop(last) > now ? starts.length - 1 : -1
  return { from, to, unit, units, starts, stop, open }
}

/* The numbers. */
const NOT_SET = "Not set"
const SEP = "\u0001"
const EVERY = "*"

export type AnalyticsData = { rows: { event: AnalyticsEvent; at: number }[]; users: Map<string, AnalyticsUser>; now: number }

const read = (data: AnalyticsData, event: AnalyticsEvent, property: string): EventValue | undefined =>
  property === "$event" ? event.name : property === "$user" ? (data.users.get(event.user)?.name ?? event.user) : (event.props?.[property] ?? data.users.get(event.user)?.props?.[property])

function passes(value: EventValue | undefined, { test, values }: ReportFilter) {
  if (test === "set") return value !== undefined
  if (test === "not-set") return value === undefined
  const words = String(value ?? NOT_SET).toLowerCase()
  if (test === "is") return values.some((v) => v.toLowerCase() === words)
  if (test === "is-not") return !values.some((v) => v.toLowerCase() === words)
  if (test === "has") return value !== undefined && values.some((v) => words.includes(v.toLowerCase()))
  if (test === "has-not") return !values.some((v) => words.includes(v.toLowerCase()))
  const n = Number(value)
  if (value === undefined || Number.isNaN(n)) return false
  if (test === "more") return n > Number(values[0])
  if (test === "less") return n < Number(values[0])
  return n >= Math.min(Number(values[0]), Number(values[1])) && n <= Math.max(Number(values[0]), Number(values[1]))
}
/** A filter that is not filled in yet leaves nothing out. */
const isReady = (f: ReportFilter) => f.test === "set" || f.test === "not-set" || (f.test === "between" ? f.values.length > 1 && f.values.every((v) => v !== "") : f.values.some((v) => v !== ""))
function sieve(data: AnalyticsData, filters: ReportFilter[] = []) {
  const ready = filters.filter(isReady)
  return (event: AnalyticsEvent) => ready.every((f) => passes(read(data, event, f.property), f))
}
const stepTest = (data: AnalyticsData, step: ReportStep) => {
  const keep = sieve(data, step.filters)
  return (event: AnalyticsEvent) => (step.event === EVERY || event.name === step.event) && keep(event)
}

/** The first row at this time or after it. */
function firstAt(rows: AnalyticsData["rows"], at: number) {
  let low = 0
  let high = rows.length
  while (low < high) {
    const mid = (low + high) >> 1
    if (rows[mid].at < at) low = mid + 1
    else high = mid
  }
  return low
}
function lastStart(starts: number[], at: number) {
  let low = 0
  let high = starts.length
  while (low < high) {
    const mid = (low + high) >> 1
    if (starts[mid] <= at) low = mid + 1
    else high = mid
  }
  return low - 1
}

const niceStep = (rough: number) => {
  if (!(rough > 0)) return 1
  const power = 10 ** Math.floor(Math.log10(rough))
  const n = rough / power
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * power
}

/** Turns an event into the values it is broken down by. Numbers with many values become ranges. */
function splitter(data: AnalyticsData, breakdown: string[], events: AnalyticsEvent[]) {
  const cuts = breakdown.map((property) => {
    const seen = new Set<number>()
    for (const event of events) {
      const value = read(data, event, property)
      if (typeof value === "number") seen.add(value)
      else if (value !== undefined) return 0
    }
    if (seen.size <= 10) return 0
    const all = [...seen]
    return niceStep((Math.max(...all) - Math.min(...all)) / 6)
  })
  return (event: AnalyticsEvent) =>
    breakdown.map((property, i) => {
      const value = read(data, event, property)
      if (value === undefined) return NOT_SET
      if (!cuts[i] || typeof value !== "number") return String(value)
      const low = Math.floor(value / cuts[i]) * cuts[i]
      return `${low} to ${low + cuts[i]}`
    })
}

type Cell = { n: number; who: Set<string>; nums: number[] }
const cell = (): Cell => ({ n: 0, who: new Set(), nums: [] })
function measureOf(c: Cell | undefined, measure: Measure): number | null {
  const none = measure === "uniques" || measure === "total" || measure === "sum" || measure === "per-user" ? 0 : null
  if (!c) return none
  if (measure === "uniques") return c.who.size
  if (measure === "total") return c.n
  if (measure === "per-user") return c.who.size ? c.n / c.who.size : 0
  if (!c.nums.length) return none
  if (measure === "min") return c.nums.reduce((a, b) => Math.min(a, b))
  if (measure === "max") return c.nums.reduce((a, b) => Math.max(a, b))
  const sum = c.nums.reduce((a, b) => a + b, 0)
  if (measure === "sum") return sum
  if (measure === "average") return sum / c.nums.length
  const sorted = [...c.nums].sort((a, b) => a - b)
  const half = sorted.length >> 1
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2
}

type Counted = Map<string, { parts: string[]; values: (number | null)[]; total: number | null }>
/** The events a metric is about, each in its bucket. */
function eventsFor(data: AnalyticsData, report: AnalyticsReport, metric: ReportMetric, from: number, starts: number[], stops: number[]) {
  const found: { event: AnalyticsEvent; slot: number }[] = []
  const keep = sieve(data, report.filters)
  const tests = metric.events.map((step) => stepTest(data, step))
  for (let i = firstAt(data.rows, Math.max(from, starts[0] ?? Infinity)); i < data.rows.length; i++) {
    const { event, at } = data.rows[i]
    if (at >= stops[stops.length - 1]) break
    const slot = lastStart(starts, at)
    if (slot < 0 || at >= stops[slot]) continue
    if (report.without?.weekends && weekday(at) % 6 === 0) continue
    if (tests.some((test) => test(event)) && keep(event)) found.push({ event, slot })
  }
  return found
}
/** One way to split for the whole report, so a range has the same name in every metric and in the past. */
function splitFor(data: AnalyticsData, report: AnalyticsReport, from: number, to: number) {
  if (!report.breakdown.length) return splitter(data, [], NONE)
  const spans = [[from, to]]
  if (report.compare) spans.push([pastOf(from, report.compare, to - from), pastOf(to, report.compare, to - from)])
  const keep = sieve(data, report.filters)
  const tests = report.metrics.flatMap((m) => (m.formula === undefined ? m.events.map((step) => stepTest(data, step)) : []))
  const events = spans.flatMap(([start, end]) => data.rows.slice(firstAt(data.rows, start), firstAt(data.rows, end)).map((row) => row.event))
  return splitter(data, report.breakdown, events.filter((event) => tests.some((test) => test(event)) && keep(event)))
}
function count(data: AnalyticsData, report: AnalyticsReport, metric: ReportMetric, split: ReturnType<typeof splitter>, from: number, starts: number[], stops: number[]): Counted {
  const out: Counted = new Map()
  if (!starts.length) return out
  const found = eventsFor(data, report, metric, from, starts, stops)
  const cells = new Map<string, { parts: string[]; all: Cell; slots: (Cell | undefined)[] }>()
  for (const { event, slot } of found) {
    const parts = split(event)
    const key = parts.join(SEP)
    let row = cells.get(key)
    if (!row) cells.set(key, (row = { parts, all: cell(), slots: new Array(starts.length) }))
    const who = metric.by ? String(read(data, event, metric.by) ?? NOT_SET) : event.user
    const value = metric.property ? read(data, event, metric.property) : undefined
    for (const c of [row.all, (row.slots[slot] ??= cell())]) {
      c.n++
      c.who.add(who)
      if (typeof value === "number") c.nums.push(value)
    }
  }
  if (!cells.size && !report.breakdown.length) cells.set("", { parts: [], all: cell(), slots: new Array(starts.length) })
  for (const [key, row] of cells) {
    let values = Array.from({ length: starts.length }, (_, i) => measureOf(row.slots[i], metric.measure))
    if (metric.running === "sum" && metric.measure === "uniques") {
      const seen = new Set<string>()
      values = Array.from(row.slots, (c) => (c?.who.forEach((w) => seen.add(w)), seen.size))
    } else if (metric.running === "sum") {
      let sum = 0
      values = values.map((v) => (sum += v ?? 0))
    } else if (metric.running === "average") {
      const plain = values
      values = plain.map((_, i) => {
        const near = plain.slice(Math.max(0, i - 6), i + 1).filter((v) => v !== null)
        return near.length ? near.reduce((a, b) => a + b, 0) / near.length : null
      })
    }
    out.set(key, { parts: row.parts, values, total: measureOf(row.all, metric.measure) })
  }
  return out
}

/** Works out A / B * 100. Gives null for a formula that is not right, or a division by nothing. */
function reckon(formula: string, letters: (number | null | undefined)[]): number | null {
  const parts = formula.toUpperCase().match(/\d+(\.\d+)?|[A-Z]|[()+\-*/]/g) ?? []
  if (parts.join("") !== formula.toUpperCase().replace(/\s+/g, "") || !parts.length) return null
  let i = 0
  const one = (): number => {
    const part = parts[i++]
    if (part === "(") {
      const value = sum()
      return parts[i++] === ")" ? value : NaN
    }
    if (part === "-") return -one()
    if (part && /^[A-Z]$/.test(part)) return letters[part.charCodeAt(0) - 65] ?? NaN
    return part && /^\d/.test(part) ? Number(part) : NaN
  }
  const product = (): number => {
    let value = one()
    while (parts[i] === "*" || parts[i] === "/") value = parts[i++] === "*" ? value * one() : value / one()
    return value
  }
  function sum(): number {
    let value = product()
    while (parts[i] === "+" || parts[i] === "-") value = parts[i++] === "+" ? value + product() : value - product()
    return value
  }
  const value = sum()
  return i === parts.length && Number.isFinite(value) ? value : null
}

/** Who is behind one point of a line, the busiest first. */
function whoAt(data: AnalyticsData, report: AnalyticsReport, line: { metric: number; parts: string[] }, slot: number) {
  const { from, to, starts, stop } = bucketsOf(report, data.now)
  const found = eventsFor(data, report, report.metrics[line.metric], from, starts, starts.map(stop))
  const split = splitFor(data, report, from, to)
  const people = new Map<string, number>()
  for (const f of found) if (f.slot === slot && split(f.event).join(SEP) === line.parts.join(SEP)) people.set(f.event.user, (people.get(f.event.user) ?? 0) + 1)
  return [...people].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([id, times]) => ({ id, times }))
}

const pastOf = (ms: number, compare: NonNullable<AnalyticsReport["compare"]>, length: number) => (compare === "period" ? ms - length : compare === "week" ? ms - 7 * DAY : monthsBack(ms, compare === "month" ? 1 : 12))

function answerInsights(data: AnalyticsData, report: AnalyticsReport): InsightsAnswer {
  const { from, to, starts, stop } = bucketsOf(report, data.now)
  const split = splitFor(data, report, from, to)
  const run = (shift: (ms: number) => number, until = Infinity) => {
    const at = starts.map(shift)
    const stops = starts.map((s) => Math.min(until, shift(stop(s))))
    const plain = report.metrics.map((m) => (m.formula === undefined ? count(data, report, m, split, shift(from), at, stops) : undefined))
    return report.metrics.map((m, i): Counted => {
      const own = plain[i]
      if (own) return own
      const used = [...new Set(m.formula!.toUpperCase().match(/[A-Z]/g) ?? [])].map((l) => plain[l.charCodeAt(0) - 65]).filter((p) => p !== undefined)
      const keys = new Map(used.flatMap((p) => [...p].map(([key, row]) => [key, row.parts] as const)))
      return new Map([...keys].map(([key, parts]) => [key, { parts, values: starts.map((_, b) => reckon(m.formula!, plain.map((p) => p?.get(key)?.values[b]))), total: reckon(m.formula!, plain.map((p) => p?.get(key)?.total)) }]))
    })
  }
  const here = run((ms) => ms)
  const back = (ms: number) => pastOf(ms, report.compare!, to - from)
  const past = report.compare ? run(back) : undefined
  /* Half a day is set against half a day, so the change is fair before the day is over. */
  const even = past && to > data.now ? run(back, back(data.now)) : past
  return {
    kind: "insights",
    buckets: starts.map(toIso),
    series: here.flatMap((rows, metric) =>
      [...rows]
        .sort((a, b) => (b[1].total ?? 0) - (a[1].total ?? 0) || a[0].localeCompare(b[0]))
        .slice(0, 60)
        .map(([key, row]) => {
          const old = past?.[metric].get(key)
          return { key: `${report.metrics[metric].id}${SEP}${key}`, metric, ...row, ...(past && { past: old?.values ?? starts.map(() => 0), pastTotal: even?.[metric].get(key)?.total ?? 0 }) }
        })
    ),
  }
}

/** Everything each person did, in order. */
function byWho(data: AnalyticsData, by: string | undefined, from: number, to: number) {
  const people = new Map<string, AnalyticsData["rows"]>()
  for (let i = firstAt(data.rows, from); i < data.rows.length && data.rows[i].at < to; i++) {
    const row = data.rows[i]
    const who = by ? String(read(data, row.event, by) ?? NOT_SET) : row.event.user
    const list = people.get(who)
    if (list) list.push(row)
    else people.set(who, [row])
  }
  return people
}
const middle = (list: number[]) => (list.length ? [...list].sort((a, b) => a - b)[list.length >> 1] : null)

function answerFunnel(data: AnalyticsData, report: AnalyticsReport): FunnelAnswer {
  const { from, to, starts, stop } = bucketsOf(report, data.now)
  const { steps, within, unit, anyOrder, every, without, by } = report.funnel
  const wait = Math.max(1, within) * (unit === "hour" ? HOUR : unit === "day" ? DAY : 7 * DAY)
  const keep = sieve(data, report.filters)
  const tests = steps.map((step) => stepTest(data, step))
  type Try = { start: AnalyticsData["rows"][number]; at: number[] }
  const run = (start: number, end: number) => {
    const best: Try[] = []
    if (!steps.length) return best
    for (const rows of byWho(data, by, start, end + wait).values()) {
      let top: Try | undefined
      const used = new Set<number>()
      for (let i = 0; i < rows.length && rows[i].at < end; i++) {
        const row = rows[i]
        if (!keep(row.event) || (report.without?.weekends && weekday(row.at) % 6 === 0)) continue
        const left = new Set(tests.map((_, n) => n))
        if (used.has(i)) continue
        if (anyOrder ? !tests.some((test) => test(row.event)) : !tests[0](row.event)) continue
        const now: Try = { start: row, at: [row.at] }
        left.delete(anyOrder ? tests.findIndex((test) => test(row.event)) : 0)
        for (let j = i + 1; j < rows.length && left.size && rows[j].at <= row.at + wait; j++) {
          const event = rows[j].event
          /* Whoever does this on the way is out of the funnel from there. */
          if (without && event.name === without) break
          if (used.has(j)) continue
          const next = anyOrder ? [...left].find((n) => tests[n](event)) : tests[now.at.length](event) ? now.at.length : undefined
          if (next === undefined) continue
          left.delete(next)
          now.at.push(rows[j].at)
          if (every) used.add(j)
        }
        if (every) {
          best.push(now)
          continue
        }
        if (!top || now.at.length > top.at.length) top = now
        if (top.at.length === steps.length) break
      }
      if (top) best.push(top)
    }
    return best
  }
  const here = run(from, to)
  const past = report.compare ? run(pastOf(from, report.compare, to - from), pastOf(to, report.compare, to - from)) : undefined
  const split = splitter(data, report.breakdown, [...here, ...(past ?? [])].map((t) => t.start.event))
  const groups = new Map<string, { parts: string[]; tries: Try[]; old: Try[] }>()
  if (!report.breakdown.length) groups.set("", { parts: [], tries: [], old: [] })
  for (const [list, name] of [[here, "tries"], [past ?? [], "old"]] as const)
    for (const t of list) {
      const parts = split(t.start.event)
      const key = parts.join(SEP)
      if (!groups.has(key)) groups.set(key, { parts, tries: [], old: [] })
      groups.get(key)![name].push(t)
    }
  const reached = (list: Try[]) => steps.map((_, n) => list.filter((t) => t.at.length > n).length)
  return {
    kind: "funnel",
    buckets: starts.map(toIso),
    groups: [...groups]
      .filter(([, g]) => g.tries.length || !report.breakdown.length)
      .sort((a, b) => b[1].tries.length - a[1].tries.length || a[0].localeCompare(b[0]))
      .slice(0, 40)
      .map(([key, g]) => ({
        key,
        parts: g.parts,
        counts: reached(g.tries),
        seconds: steps.map((_, n) => (n ? middle(g.tries.filter((t) => t.at.length > n).map((t) => (t.at[n] - t.at[n - 1]) / 1000)) : null)),
        ...(past && { pastCounts: reached(g.old) }),
        trend: starts.map((s) => {
          const begun = g.tries.filter((t) => t.start.at >= s && t.start.at < stop(s))
          return begun.length ? begun.filter((t) => t.at.length === steps.length).length / begun.length : null
        }),
      })),
  }
}

function answerRetention(data: AnalyticsData, report: AnalyticsReport): RetentionAnswer {
  const { from, to } = bucketsOf(report, data.now)
  const { first, then, unit, orLater, by } = report.retention
  const long = unit === "day" ? DAY : unit === "week" ? 7 * DAY : 30 * DAY
  const steps = Math.max(1, Math.min(unit === "day" ? 30 : unit === "week" ? 12 : 12, Math.ceil((data.now - from) / long)))
  const keep = sieve(data, report.filters)
  const isFirst = stepTest(data, first)
  const isThen = stepTest(data, then)
  const cohort = (at: number) => (unit === "day" ? startOfDay(at) : unit === "week" ? startOfDay(at) - ((weekday(at) + 6) % 7) * DAY : toMs(`${dayOf(at).slice(0, 7)}-01`))
  const born: { row: AnalyticsData["rows"][number]; back: Set<number>; last: number }[] = []
  for (const rows of byWho(data, by, from, data.now + 1).values()) {
    const at = rows.findIndex((r) => r.at < to && isFirst(r.event) && keep(r.event) && !(report.without?.weekends && weekday(r.at) % 6 === 0))
    if (at < 0) continue
    const back = new Set<number>()
    let last = -1
    for (const r of rows.slice(at + 1))
      if (isThen(r.event)) {
        last = Math.floor((r.at - rows[at].at) / long)
        back.add(last)
      }
    born.push({ row: rows[at], back, last })
  }
  const split = splitter(data, report.breakdown, born.map((b) => b.row.event))
  const groups = new Map<string, { parts: string[]; born: typeof born }>()
  if (!report.breakdown.length) groups.set("", { parts: [], born: [] })
  for (const b of born) {
    const parts = split(b.row.event)
    const key = parts.join(SEP)
    if (!groups.has(key)) groups.set(key, { parts, born: [] })
    groups.get(key)!.born.push(b)
  }
  const isBack = (b: (typeof born)[number], n: number) => (orLater ? b.last >= n : b.back.has(n))
  const share = (list: typeof born, n: number) => {
    const had = list.filter((b) => b.row.at + n * long <= data.now)
    return had.length ? had.filter((b) => isBack(b, n)).length / had.length : null
  }
  const NUMBERS = Array.from({ length: steps }, (_, n) => n)
  return {
    kind: "retention",
    groups: [...groups]
      .sort((a, b) => b[1].born.length - a[1].born.length || a[0].localeCompare(b[0]))
      .slice(0, 40)
      .map(([key, g]) => {
        const dates = new Map<number, typeof born>()
        for (const b of g.born) dates.set(cohort(b.row.at), [...(dates.get(cohort(b.row.at)) ?? []), b])
        const open = NUMBERS.findIndex((n) => g.born.filter((b) => b.row.at + (n + 1) * long > data.now).length * 2 > g.born.length)
        return {
          key,
          parts: g.parts,
          size: g.born.length,
          rate: NUMBERS.map((n) => share(g.born, n)),
          openFrom: open < 0 ? steps : open,
          rows: [...dates].sort((a, b) => a[0] - b[0]).map(([date, list]) => ({ date: dayOf(date), size: list.length, kept: NUMBERS.map((n) => share(list, n)) })),
        }
      }),
  }
}

const answerReport = (data: AnalyticsData, report: AnalyticsReport): ReportAnswer => (report.kind === "funnel" ? answerFunnel(data, report) : report.kind === "retention" ? answerRetention(data, report) : answerInsights(data, report))

/* Words for numbers. */
const FULL = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })
const SHORT = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
type Format = (value: number | null | undefined) => string
const plain = (prefix = ""): Format => (value) => (value === null || value === undefined ? "None" : `${value < 0 ? "-" : ""}${prefix}${FULL.format(Math.abs(value))}`)
const share: Format = (value) => (value === null || value === undefined ? "None" : `${FULL.format(value * 100)}%`)
const axisWords = (value: number, percent: boolean, prefix = "") => (percent ? `${FULL.format(value * 100)}%` : `${prefix}${value >= 10_000 ? SHORT.format(value) : FULL.format(value)}`)
/** The change from before, as words. */
function change(value: number | null | undefined, past: number | null | undefined) {
  if (value === null || value === undefined || past === null || past === undefined) return null
  if (!past) return value ? { up: true, text: "new" } : { up: null, text: "0%" }
  const by = ((value - past) / past) * 100
  return { up: Math.abs(by) < 0.05 ? null : by > 0, text: `${by > 0 ? "+" : ""}${Math.abs(by) >= 100 ? Math.round(by) : FULL.format(by)}%` }
}
const span = (seconds: number | null) => (seconds === null ? "None" : seconds < 60 ? `${Math.round(seconds)}s` : seconds < 3600 ? `${Math.round(seconds / 60)}m` : seconds < 86400 ? `${FULL.format(seconds / 3600)}h` : `${FULL.format(seconds / 86400)}d`)

const UNITS: Record<ReportUnit, string> = { hour: "Hour", day: "Day", week: "Week", month: "Month" }
const letter = (n: number) => String.fromCharCode(65 + n)

/** One line, bar or slice. A slot past 8 gets the colour again, with a broken line. */
type Drawn = { key: string; name: string; metric: number; parts: string[]; slot: number; values: (number | null)[]; total: number | null; past?: (number | null)[]; pastTotal?: number | null; format: Format }
const colour = (slot: number) => (slot ? `var(--s${((slot - 1) % 8) + 1})` : "var(--s0)")

/** How wide an element is, before it is painted. Zero on the server. */
function useWide(ref: React.RefObject<HTMLElement | null>, side: "clientWidth" | "clientHeight" = "clientWidth") {
  const [wide, setWide] = React.useState(0)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const put = () => setWide(Math.round(el[side]))
    const watch = new ResizeObserver(put)
    watch.observe(el)
    put()
    return () => watch.disconnect()
  }, [ref, side])
  return wide
}
function useMedia(query: string, server: boolean) {
  return React.useSyncExternalStore(
    React.useCallback((change) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", change)
      return () => media.removeEventListener("change", change)
    }, [query]),
    () => window.matchMedia(query).matches,
    () => server
  )
}

function Swatch({ slot, className }: { slot: number; className?: string }) {
  return <span aria-hidden="true" className={cn("size-2.5 shrink-0 rounded-[2px]", className)} style={{ background: slot > 8 ? `repeating-linear-gradient(135deg, ${colour(slot)} 0 3px, transparent 3px 5px)` : colour(slot) }} />
}

/** The names over a chart. Pressing one takes it off. */
function Legend({ lines, room, onToggle, hint }: { lines: Drawn[]; room: number; onToggle?: (key: string) => void; hint?: (line: Drawn) => string }) {
  const fit = lines.length < 3 ? lines.length : Math.max(1, Math.min(lines.length, Math.floor((room - 90) / 173)))
  const rest = lines.slice(fit)
  const part = (line: Drawn, long?: boolean) => {
    const inside = (
      <>
        <Swatch slot={line.slot} />
        <span className={cn("truncate", !long && lines.length > 2 && "max-w-[136px]")}>
          {line.name}
          {hint && ` • ${hint(line)}`}
        </span>
      </>
    )
    const looks = "flex min-w-0 items-center gap-[5px] rounded-[4px] px-1 text-[11.5px] font-medium text-ink-2"
    return onToggle ? (
      <button key={line.key} type="button" title={`Take ${line.name} off the chart`} onClick={() => onToggle(line.key)} className={cn(looks, "h-5 focus-ring hover:text-ink max-md:h-8", long && "h-8 w-full text-[12.5px]")}>
        {inside}
      </button>
    ) : (
      <span key={line.key} className={looks}>{inside}</span>
    )
  }
  return (
    <div className="flex h-5 items-center justify-center gap-2.5 max-md:h-8">
      {lines.slice(0, fit).map((line) => part(line))}
      {rest.length > 0 && (
        <Popover>
          <PopoverTrigger className="h-5 shrink-0 rounded-[4px] px-1 text-[11.5px] font-medium text-ink-2 focus-ring hover:text-ink max-md:h-8">+{rest.length} more</PopoverTrigger>
          <PopoverContent aria-label="More lines" className={cn(look, pop, "max-h-72 w-72 overflow-y-auto")} data-density="comfortable">{rest.map((line) => part(line, true))}</PopoverContent>
        </Popover>
      )}
    </div>
  )
}

/** The numbers beside the axis: about five, on round values. */
function ticksOf(top: number, log: boolean, percent: boolean) {
  if (log) {
    const list = [0]
    for (let n = 1; ; n *= 10) {
      list.push(n)
      if (n >= top) return list
    }
  }
  const most = percent ? Math.max(top, 0.01) : Math.max(top, 1)
  const step = percent || most > 5 ? niceStep(most / 5) : 1
  const end = percent ? Math.min(Math.ceil(most / step - 1e-9) * step, Math.max(1, most)) : Math.ceil(most / step - 1e-9) * step
  return Array.from({ length: Math.round(end / step) + 1 }, (_, i) => +(i * step).toFixed(6))
}

export type ChartMark = { at: number; items: AnalyticsNote[] }
type TimeChartProps = {
  mode: "line" | "area" | "column" | "stack"
  /** One for each point. */
  xs: { short: string; long: string }[]
  lines: Drawn[]
  /** From here on the numbers can still grow. */
  openFrom: number
  tall: number
  log?: boolean
  percent?: boolean
  labels?: boolean
  prefix?: string
  marks?: ChartMark[]
  /** What is under the axis. */
  caption?: string
  label: string
  onPick?: (index: number, key: string | undefined, at: { x: number; y: number }) => void
  onZoom?: (from: number, to: number) => void
  onMark?: (mark: ChartMark) => void
}

/** Lines, areas and columns over time, with the crosshair. */
function TimeChart({ mode, xs, lines, openFrom, tall, log = false, percent = false, labels, prefix, marks, caption, label, onPick, onZoom, onMark }: TimeChartProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const wide = useWide(box)
  const stacked = mode === "area" || mode === "stack"
  const columns = mode === "column" || mode === "stack"
  const n = xs.length
  const plot = React.useMemo(() => {
    let top = 0
    const heaps: number[][] = []
    if (stacked) {
      const sum = new Array<number>(n).fill(0)
      for (const line of lines) {
        heaps.push([...sum])
        for (let i = 0; i < n; i++) sum[i] += Math.max(0, line.values[i] ?? 0)
      }
      top = Math.max(0, ...sum)
    } else for (const line of lines) for (const list of [line.values, line.past ?? []]) for (const v of list) if (v !== null && v > top) top = v
    const ticks = ticksOf(top, log && !stacked, percent)
    const end = ticks.at(-1)!
    const words = ticks.map((t) => axisWords(t, percent, prefix))
    const start = 25 + 6.6 * Math.max(...words.map((w) => w.length))
    const room = Math.max(10, wide - start - 10)
    const band = room / Math.max(1, n)
    const x = columns ? (i: number) => start + band * (i + 0.5) : n < 2 ? () => start + room / 2 : (i: number) => start + (room * i) / (n - 1)
    const y = (v: number) => TOP + tall - tall * (log && !stacked ? Math.log10(v + 1) / Math.log10(end + 1) : v / end)
    return { ticks, words, start, room, band, x, y, heaps }
  }, [lines, n, wide, tall, log, percent, prefix, stacked, columns])
  const { start, room, x, y } = plot
  const gap = n > 1 ? x(1) - x(0) : room
  const every = Math.max(1, Math.ceil((Math.max(...xs.map((t) => t.short.length)) * 6.1 + 12) / Math.max(1, gap)))
  const ticksAt = xs.map((_, i) => i).filter((i) => (caption ? i % (every > 1 ? Math.ceil(every / 5) * 5 : 1) === 0 : i % every === Math.floor(every / 2)))
  const foot = TOP + tall
  const high = foot + 22 + (caption ? 18 : 0) + (marks ? 26 : 0)

  return (
    <div ref={box} dir="ltr" className="relative w-full" style={{ height: high }}>
      {wide > 0 && (
        <>
          <svg width={wide} height={high} className="absolute inset-0 overflow-visible" aria-hidden="true">
            {plot.ticks.map((t, i) => (
              <g key={i} style={{ transform: `translateY(${Math.round(y(t)) + 0.5}px)` }} className="transition-transform duration-300">
                <line x1={start} x2={start + room} stroke={i ? "var(--line)" : "var(--line-strong)"} shapeRendering="crispEdges" />
                <text x={start - 15} y={4} textAnchor="end" className={cn(mono, "fill-ink-2 text-[11px]")}>{plot.words[i]}</text>
              </g>
            ))}
            {ticksAt.map((i) => (
              <g key={xs[i].long} transform={`translate(${Math.round(x(i)) + 0.5} ${foot})`}>
                <line y2={5} stroke="var(--line-strong)" shapeRendering="crispEdges" />
                <text y={17} textAnchor="middle" className="fill-ink-2 text-[11px]">{xs[i].short}</text>
              </g>
            ))}
            {marks?.map((m) => <line key={m.at} x1={Math.round(x(m.at)) + 0.5} x2={Math.round(x(m.at)) + 0.5} y1={TOP} y2={foot} stroke="var(--line-strong)" shapeRendering="crispEdges" />)}
            <Marks key={`${mode}${n}${xs[0]?.long}`} mode={mode} lines={lines} plot={plot} openFrom={openFrom} foot={foot} labelsAt={labels ? ticksAt : undefined} />
            {caption && <text x={start + room / 2} y={foot + 36} textAnchor="middle" className="fill-ink-2 text-[12px]">{caption}</text>}
          </svg>
          <Crosshair xs={xs} lines={lines} plot={plot} foot={foot} columns={columns} stacked={stacked} openFrom={openFrom} label={label} onPick={onPick} onZoom={onZoom} />
          {marks?.map((m) => (
            <button
              key={m.at}
              type="button"
              aria-label={`${m.items.length === 1 ? "Note" : `${m.items.length} notes`}, ${xs[m.at].long}: ${m.items.map((i) => i.text).join(". ")}`}
              title={m.items.map((i) => i.text).join("\n")}
              onClick={() => onMark?.(m)}
              disabled={!onMark}
              className="absolute grid size-5 -translate-x-1/2 place-items-center rounded-[3px] border border-line-strong bg-page text-[11px] text-ink-2 focus-ring after:absolute after:-inset-2.5 enabled:hover:border-(--violet) enabled:hover:text-(--violet)"
              style={{ insetInlineStart: x(m.at), top: foot + 24 }}
            >
              {m.items.length}
            </button>
          ))}
        </>
      )}
    </div>
  )
}
/** Room over the top line for its number. */
const TOP = 7

type Plot = { start: number; room: number; band: number; x: (i: number) => number; y: (v: number) => number; heaps: number[][] }
const at = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`
/** A path through the points that have a number. */
function pathOf(values: (number | null)[], from: number, to: number, plot: Plot) {
  let d = ""
  let down = false
  for (let i = Math.max(0, from); i <= to && i < values.length; i++) {
    const v = values[i]
    if (v === null) down = false
    else {
      d += `${down ? "L" : "M"}${at(plot.x(i), plot.y(v))}`
      down = true
    }
  }
  return d
}

const Marks = React.memo(function Marks({ mode, lines, plot, openFrom, foot, labelsAt }: { mode: TimeChartProps["mode"]; lines: Drawn[]; plot: Plot; openFrom: number; foot: number; labelsAt?: number[] }) {
  const move = "transition-[d,y,height] duration-300 ease-out"
  const open = openFrom < 0 ? Infinity : openFrom
  const words = (line: Drawn, tops: (i: number) => number) =>
    labelsAt?.map((i) =>
      line.values[i] === null ? null : (
        <text key={i} x={plot.x(i)} y={tops(i) - 7} textAnchor="middle" className={cn(mono, "fill-ink stroke-page text-[10.5px]")} strokeWidth={3} paintOrder="stroke">{line.format(line.values[i])}</text>
      )
    )
  if (mode === "column" || mode === "stack") {
    const count = mode === "stack" ? 1 : Math.max(1, lines.length)
    const each = Math.max(1, Math.min(mode === "stack" ? 44 : 26, (plot.band * 0.78) / count - (count > 1 ? 1 : 0)))
    const step = each + (count > 1 && each > 3 ? 1 : 0)
    return (
      <g>
        {lines.map((line, l) => (
          <g key={line.key} fill={colour(line.slot)}>
            {line.values.map((v, i) => {
              const low = mode === "stack" ? plot.heaps[l][i] : 0
              const top = plot.y(low + Math.max(0, v ?? 0))
              const tall = Math.max(0, plot.y(low) - top - (mode === "stack" && low ? 2 : 0))
              const x = plot.x(i) + (mode === "stack" ? -each / 2 : (l - count / 2) * step)
              return <rect key={i} x={x.toFixed(1)} y={top.toFixed(1)} width={each.toFixed(1)} height={tall.toFixed(1)} rx={Math.min(3, each / 4)} opacity={i >= open ? 0.55 : 1} className={cn(move, "origin-bottom animate-[violet-grow_360ms_ease-out]")} style={{ transformBox: "view-box", transformOrigin: `0 ${foot}px` }} />
            })}
            {words(line, (i) => plot.y((mode === "stack" ? plot.heaps[l][i] : 0) + (line.values[i] ?? 0)))}
          </g>
        ))}
      </g>
    )
  }
  const last = (lines[0]?.values.length ?? 0) - 1
  return (
    <g className="animate-[violet-draw_600ms_ease-out]">
      {mode === "area" &&
        lines.map((line, l) => {
          const tops = line.values.map((v, i) => plot.heaps[l][i] + Math.max(0, v ?? 0))
          const back = plot.heaps[l].map((v, i) => `L${at(plot.x(i), plot.y(v))}`).reverse().join("")
          return (
            <g key={line.key}>
              <path d={`${pathOf(tops, 0, last, plot)}${back}Z`} fill={colour(line.slot)} fillOpacity={0.28} stroke="var(--page)" strokeWidth={1} className={move} />
              <path d={pathOf(tops, 0, last, plot)} fill="none" stroke={colour(line.slot)} strokeWidth={2} strokeLinejoin="round" className={move} />
              {words(line, (i) => plot.y(tops[i]))}
            </g>
          )
        })}
      {mode === "line" &&
        lines.map((line) => (
          <g key={line.key} fill="none" stroke={colour(line.slot)} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
            {line.past && <path d={pathOf(line.past, 0, last, plot)} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.55} className={move} />}
            <path d={pathOf(line.values, 0, Math.min(last, open - 1), plot)} strokeDasharray={line.slot > 8 ? "7 5" : undefined} className={move} />
            {open <= last && <path d={pathOf(line.values, open - 1, last, plot)} strokeDasharray="0 6" className={move} />}
            {/* A number with none on either side has no line to be on. */}
            {line.values.map((v, i) => (v !== null && (line.values[i - 1] ?? null) === null && (line.values[i + 1] ?? null) === null ? <circle key={i} cx={plot.x(i)} cy={plot.y(v)} r={2.5} fill={colour(line.slot)} stroke="none" /> : null))}
            <g stroke="none">{words(line, (i) => plot.y(line.values[i] ?? 0))}</g>
          </g>
        ))}
    </g>
  )
})

/*
 * What follows the pointer and the arrow keys. It is apart from the lines, so
 * a move draws only this again. The names are in order of their numbers, and
 * the one nearest to the pointer stands out.
 */
function Crosshair({ xs, lines, plot, foot, columns, stacked, openFrom, label, onPick, onZoom }: { xs: TimeChartProps["xs"]; lines: Drawn[]; plot: Plot; foot: number; columns: boolean; stacked: boolean; openFrom: number; label: string; onPick: TimeChartProps["onPick"]; onZoom: TimeChartProps["onZoom"] }) {
  const [on, setOn] = React.useState<{ i: number; key?: string; keys?: boolean } | null>(null)
  const [drag, setDrag] = React.useState<number | null>(null)
  const last = xs.length - 1
  const heightOf = (l: number, i: number) => plot.y((stacked ? plot.heaps[l][i] : 0) + Math.max(0, lines[l].values[i] ?? 0))
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - box.left
    const py = e.clientY - box.top + TOP
    const i = Math.max(0, Math.min(last, columns ? Math.floor(px / plot.band) : Math.round((px / plot.room) * last)))
    let key: string | undefined
    let near = Infinity
    lines.forEach((line, l) => {
      if (line.values[i] === null) return
      const y = heightOf(l, i)
      const off = stacked ? (py >= y && py <= plot.y(plot.heaps[l][i]) ? 0 : Math.abs(py - y) + 1) : Math.abs(py - y)
      if (off < near) [near, key] = [off, line.key]
    })
    return { i, key }
  }
  if (on && on.i > last) setOn(null)
  const i = on && on.i <= last ? on.i : -1
  const sorted = i < 0 ? [] : lines.map((line, l) => ({ line, l, value: line.values[i] })).sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity))
  const near = sorted.findIndex((s) => s.line.key === on?.key)
  const from = Math.max(0, Math.min(near - 5, sorted.length - 10))
  const shown = sorted.slice(from, from + 10)
  const x = i < 0 ? 0 : plot.x(i)
  const flip = x > plot.start + plot.room * 0.55
  const pick = (index: number, key: string | undefined) => {
    const l = lines.findIndex((line) => line.key === key)
    onPick?.(index, key, { x: plot.x(index), y: l < 0 ? foot : heightOf(l, index) })
  }

  return (
    <div
      role="group"
      aria-roledescription="chart"
      aria-label={`${label}. ${xs.length} points. The arrow keys go from one to the next${onPick ? ", Enter opens its menu" : ""}.`}
      tabIndex={0}
      className={cn("absolute touch-pan-y rounded-[3px] focus-ring select-none", onPick && "cursor-crosshair")}
      style={{ insetInlineStart: plot.start, width: plot.room, top: TOP, height: foot - TOP }}
      onPointerMove={(e) => {
        const next = spot(e)
        if (next.i !== on?.i || next.key !== on.key) setOn(next)
      }}
      onPointerLeave={() => {
        setOn(null)
        setDrag(null)
      }}
      onPointerDown={(e) => {
        if (e.button) return
        const next = spot(e)
        setOn(next)
        if (onZoom && e.pointerType === "mouse") setDrag(next.i)
      }}
      onPointerUp={(e) => {
        const next = spot(e)
        const began = drag
        setDrag(null)
        if (began !== null && began !== next.i && onZoom) return onZoom(Math.min(began, next.i), Math.max(began, next.i))
        if (!e.button) pick(next.i, next.key)
      }}
      onPointerCancel={() => setDrag(null)}
      onBlur={() => setOn((now) => (now?.keys ? null : now))}
      onKeyDown={(e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || last < 0) return
        const now = i < 0 ? { i: last, key: lines[0]?.key } : { i, key: on?.key ?? sorted[0]?.line.key }
        const move = (next: { i: number; key?: string }) => {
          e.preventDefault()
          e.stopPropagation()
          setOn({ ...next, keys: true })
        }
        if (e.key === "ArrowLeft") move({ ...now, i: i < 0 ? last : Math.max(0, i - 1) })
        else if (e.key === "ArrowRight") move({ ...now, i: i < 0 ? 0 : Math.min(last, i + 1) })
        else if (e.key === "Home") move({ ...now, i: 0 })
        else if (e.key === "End") move({ ...now, i: last })
        else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && sorted.length) {
          const place = sorted.findIndex((s) => s.line.key === now.key)
          move({ i: now.i, key: sorted[Math.max(0, Math.min(sorted.length - 1, place + (e.key === "ArrowUp" ? -1 : 1)))].line.key })
        } else if (e.key === "Enter" && i >= 0) {
          e.preventDefault()
          pick(i, now.key)
        } else if (e.key === "Escape" && on) {
          e.stopPropagation()
          setOn(null)
          setDrag(null)
        }
      }}
    >
      <span className="sr-only" role="status">{on?.keys && i >= 0 && `${xs[i].long}. ${shown.map((s) => `${s.line.name}: ${s.line.format(s.value)}`).join(". ")}`}</span>
      {i >= 0 && (
        <>
          <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
            {columns ? (
              <rect x={x - plot.start - plot.band / 2} width={plot.band} y={0} height={foot - TOP} fill="var(--ink)" opacity={0.05} />
            ) : (
              <line x1={Math.round(x - plot.start) + 0.5} x2={Math.round(x - plot.start) + 0.5} y2={foot - TOP} stroke="var(--ink-3)" strokeDasharray="3 3" shapeRendering="crispEdges" />
            )}
            {drag !== null && drag !== i && <rect x={Math.min(plot.x(drag), x) - plot.start} width={Math.abs(plot.x(drag) - x)} height={foot - TOP} fill="var(--violet)" opacity={0.12} />}
            {!columns && lines.map((line, l) => (line.values[i] === null ? null : <circle key={line.key} cx={x - plot.start} cy={heightOf(l, i) - TOP} r={line.key === on?.key ? 5.5 : 4} fill={colour(line.slot)} stroke="var(--page)" strokeWidth={2} />))}
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1 z-20 w-max max-w-[min(320px,72vw)] rounded-[8px] border border-line bg-raised p-2.5 text-[12px] text-ink shadow-(--elev-pop)"
            style={{ insetInlineStart: x - plot.start, transform: `translateX(${flip ? "calc(-100% - 14px)" : "14px"})` }}
          >
            <p className="mb-1.5 px-1 font-semibold">
              {xs[i].long}
              {openFrom >= 0 && i >= openFrom && <span className="font-normal text-ink-2"> so far</span>}
            </p>
            {shown.map(({ line, value }) => {
              const moved = line.past ? change(value, line.past[i]) : null
              return (
                <p key={line.key} className={cn("flex items-center gap-2 rounded-[4px] px-1 py-[3px]", line.key === on?.key && "bg-(--tint) font-semibold")}>
                  <span className="h-3.5 w-[3px] shrink-0 rounded-full" style={{ background: colour(line.slot) }} />
                  <span className="min-w-0 truncate">{line.name}</span>
                  <span className={cn(mono, "ms-auto ps-3")}>{line.format(value)}</span>
                  {moved && <span className={cn("min-w-11 text-end text-[11px] font-medium", moved.up === null ? "text-ink-2" : moved.up ? "text-(--tag)" : "text-danger-ink")}>{moved.text}</span>}
                </p>
              )
            })}
            {sorted.length > shown.length && <p className="px-1 pt-1 text-ink-2">{sorted.length - shown.length} more in the table</p>}
          </div>
        </>
      )}
    </div>
  )
}

/** Moves between things that lie in a row with the arrow keys, for charts with no axis of time. */
function useSteps(length: number) {
  const [on, setOn] = React.useState(-1)
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const next = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on < 0 ? length - 1 : on - 1, ArrowUp: on < 0 ? length - 1 : on - 1, Home: 0, End: length - 1, Escape: -1 }[e.key]
    if (next === undefined || (e.key === "Escape" && on < 0)) return
    e.preventDefault()
    e.stopPropagation()
    setOn(e.key === "Escape" ? -1 : Math.max(0, Math.min(length - 1, next)))
  }
  return { on: on < length ? on : -1, setOn, onKeyDown }
}

function Tip({ x, y, slot, title, children, flip }: { x: number; y: number; slot: number; title: string; children: React.ReactNode; flip?: boolean }) {
  return (
    <div className="pointer-events-none absolute z-20 flex w-max max-w-60 gap-2.5 rounded-[8px] border border-line bg-raised p-3 text-[13px] text-ink shadow-(--elev-pop)" style={{ insetInlineStart: x, top: y, transform: `translateX(${flip ? "calc(-100% - 8px)" : "8px"})` }}>
      <span className="w-[3px] shrink-0 rounded-full" style={{ background: colour(slot) }} />
      <div className="grid gap-1">
        <p className="font-semibold">{title}</p>
        {children}
      </div>
    </div>
  )
}

type FunnelBar = { key: string; name: string; slot: number; counts: number[]; pastCounts?: number[]; seconds: (number | null)[] }
/** Each step as a bar. The part that fades out is who left on the way there. */
function FunnelChart({ bars, steps, tall, label }: { bars: FunnelBar[]; steps: string[]; tall: number; label: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const wide = useWide(box)
  const id = React.useId()
  const { on, setOn, onKeyDown } = useSteps(bars.length * steps.length)
  const start = 43
  const each = (Math.max(60, wide - start - 5) - 8 * (steps.length - 1)) / Math.max(1, steps.length)
  const thin = (each - 2 * (bars.length - 1)) / Math.max(1, bars.length)
  const foot = TOP + tall
  const rate = (bar: FunnelBar, s: number) => (bar.counts[0] ? bar.counts[s] / bar.counts[0] : 0)
  const xOf = (s: number, b: number) => start + s * (each + 8) + b * (thin + 2)
  const step = on < 0 ? 0 : Math.floor(on / bars.length)
  const bar = on < 0 ? undefined : bars[on % bars.length]
  const lost = bar && step ? bar.counts[step - 1] - bar.counts[step] : 0
  return (
    <div ref={box} dir="ltr" className="relative w-full" style={{ height: foot + 40 }}>
      {wide > 0 && (
        <div role="group" aria-roledescription="chart" aria-label={`${label}. The arrow keys go from bar to bar.`} tabIndex={0} onKeyDown={onKeyDown} onBlur={() => setOn(-1)} onPointerLeave={() => setOn(-1)} className="absolute inset-0 rounded-[3px] focus-ring">
          <svg width={wide} height={foot + 40} className="absolute inset-0 overflow-visible" aria-hidden="true">
            <defs>
              {bars.map((b) => (
                <linearGradient key={b.key} id={`${id}${b.slot}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor={colour(b.slot)} stopOpacity={0.34} />
                  <stop offset="1" stopColor={colour(b.slot)} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            {[0, 0.25, 0.5, 0.75].map((t) => (
              <text key={t} x={28} y={foot - tall * t + 4} textAnchor="end" className={cn(mono, "fill-ink-2 text-[11px]")}>{t * 100}%</text>
            ))}
            <line x1={start} x2={wide - 5} y1={foot + 0.5} y2={foot + 0.5} stroke="var(--line-strong)" shapeRendering="crispEdges" />
            {steps.map((name, s) => (
              <g key={s}>
                {bars.map((b, k) => {
                  const now = rate(b, s) * tall
                  const before = (s ? rate(b, s - 1) : 1) * tall
                  const x = xOf(s, k)
                  return (
                    <g key={b.key} onPointerEnter={() => setOn(s * bars.length + k)} onPointerDown={() => setOn(s * bars.length + k)}>
                      <rect x={x} y={TOP} width={thin} height={tall} fill="transparent" />
                      {s > 0 && <rect x={x} y={foot - before} width={thin} height={Math.max(0, before - now)} fill={`url(#${id}${b.slot})`} className="transition-[y,height] duration-300" />}
                      <rect x={x} y={foot - now} width={thin} height={now} rx={s ? 0 : 2} fill={colour(b.slot)} className="animate-[violet-grow_360ms_ease-out] transition-[y,height] duration-300" style={{ transformBox: "view-box", transformOrigin: `0 ${foot}px` }} />
                      {b.pastCounts && b.pastCounts[0] > 0 && <line x1={x} x2={x + thin} y1={foot - (b.pastCounts[s] / b.pastCounts[0]) * tall} y2={foot - (b.pastCounts[s] / b.pastCounts[0]) * tall} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="4 3" />}
                      {on === s * bars.length + k && <rect x={x - 1} y={foot - before - 1} width={thin + 2} height={before + 2} rx={3} fill="none" stroke="var(--violet)" strokeWidth={1.5} />}
                    </g>
                  )
                })}
                {bars.map((b, k) => {
                  if (thin < 42) return null
                  const y = Math.max(TOP - 6, foot - rate(b, s) * tall - 19)
                  const mid = xOf(s, k) + thin / 2
                  return (
                    <g key={b.key} pointerEvents="none">
                      <rect x={mid - 23} y={y} width={46} height={37} rx={3} fill="var(--raised)" stroke="var(--line)" />
                      <text x={mid} y={y + 15} textAnchor="middle" className={cn(mono, "fill-ink text-[11.5px]")}>{share(Math.round(rate(b, s) * 1000) / 1000)}</text>
                      <text x={mid} y={y + 29} textAnchor="middle" className={cn(mono, "fill-ink-2 text-[10px]")}>{FULL.format(b.counts[s])}</text>
                    </g>
                  )
                })}
              </g>
            ))}
          </svg>
          {steps.map((name, s) => (
            <p key={s} className="absolute flex gap-1.5 text-[13.5px] font-medium max-md:text-[12px]" style={{ insetInlineStart: xOf(s, 0), width: each, top: foot + 14 }}>
              <span className="text-ink-3">{s + 1}</span>
              <span className="truncate">{name}</span>
            </p>
          ))}
          <span className="sr-only" role="status">{bar && `${bar.name}, step ${step + 1}, ${steps[step]}: ${share(rate(bar, step))}, ${bar.counts[step]}`}</span>
          {bar && (
            <Tip x={xOf(step, on % bars.length) + (step > steps.length / 2 - 0.5 ? 0 : thin)} y={TOP + 6} slot={bar.slot} title={bar.name} flip={step > steps.length / 2 - 0.5}>
              <p className="text-ink-2"><b className={cn(mono, "font-medium text-ink")}>{share(rate(bar, step))}</b> got here, {FULL.format(bar.counts[step])} in all</p>
              {step > 0 && <p className="text-ink-2"><b className={cn(mono, "font-medium text-ink")}>{share(bar.counts[step - 1] ? lost / bar.counts[step - 1] : 0)}</b> left on the way, {FULL.format(lost)}</p>}
              {bar.seconds[step] !== null && <p className="text-ink-2"><b className={cn(mono, "font-medium text-ink")}>{span(bar.seconds[step])}</b> since the step before</p>}
              {bar.pastCounts && bar.pastCounts[0] > 0 && <p className="text-ink-2"><b className={cn(mono, "font-medium text-ink")}>{share(bar.pastCounts[step] / bar.pastCounts[0])}</b> before</p>}
            </Tip>
          )}
        </div>
      )}
    </div>
  )
}

/** Longest first, with the part of each metric in a grey block. */
function BarChart({ lines, metrics, onToggle, tall }: { lines: Drawn[]; metrics: { name: string; total: number | null; format: Format }[]; onToggle?: (key: string) => void; tall?: number }) {
  const most = Math.max(1e-9, ...lines.flatMap((l) => [l.total ?? 0, l.pastTotal ?? 0]))
  return (
    <div className="grid content-start gap-2 overflow-y-auto text-[13px]" style={{ maxHeight: tall }} tabIndex={tall ? 0 : undefined} role={tall ? "group" : undefined} aria-label={tall ? "Bars" : undefined}>
      {metrics.map((metric, m) => {
        const own = lines.filter((l) => l.metric === m).sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
        if (!own.length) return null
        return (
          <div key={m} className="flex gap-3 max-md:flex-col max-md:gap-1">
            <div className="w-[193px] shrink-0 rounded-[4px] bg-fill px-3 py-2.5 max-md:w-full max-md:py-1.5">
              <p className="truncate text-ink-2" title={metric.name}>{metric.name}</p>
              {metric.total !== null && <p className={cn(mono, "mt-0.5 text-ink max-md:hidden")}>{metric.format(metric.total)}</p>}
            </div>
            <ul className="min-w-0 flex-1 py-1">
              {own.map((line) => (
                <li key={line.key} className="group/bar relative flex h-8 items-center gap-3 rounded-[4px] hover:bg-fill">
                  <span className="w-[26%] max-w-40 shrink-0 truncate text-end text-ink-2" title={line.name}>{line.parts.join(", ") || line.name}</span>
                  <span className={cn("relative h-[18px] min-w-0 flex-1", onToggle && "max-md:me-8")}>
                    <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                      <rect width={`${(((line.total ?? 0) / most) * 100 * 0.84).toFixed(2)}%`} height={18} rx={3} fill={colour(line.slot)} className="animate-[violet-wide_360ms_ease-out] transition-[width] duration-300" />
                      {line.pastTotal !== undefined && line.pastTotal !== null && <line x1={`${((line.pastTotal / most) * 84).toFixed(2)}%`} x2={`${((line.pastTotal / most) * 84).toFixed(2)}%`} y1={-3} y2={21} stroke="var(--ink)" strokeWidth={2} />}
                    </svg>
                    <span className={cn(mono, "absolute top-1/2 -translate-y-1/2 ps-2 text-[12px] whitespace-nowrap")} style={{ insetInlineStart: `${((line.total ?? 0) / most) * 84}%` }}>
                      {line.format(line.total)}
                      {line.pastTotal !== undefined && <span className="ps-1.5 text-[11px] text-ink-2">{change(line.total, line.pastTotal)?.text}</span>}
                    </span>
                  </span>
                  {onToggle && (
                    <button type="button" aria-label={`Take ${line.name} off the chart`} onClick={() => onToggle(line.key)} className={cn(quiet, "absolute end-0 size-7 opacity-0 group-hover/bar:opacity-100 focus-visible:opacity-100 max-md:size-8 max-md:opacity-100")}>
                      <XIcon play="none" className="size-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

/** One pie for each metric. The slices go round from the top, the biggest first. */
function PieChart({ lines, metrics, tall }: { lines: Drawn[]; metrics: { name: string; format: Format }[]; tall: number }) {
  const parts = lines.filter((l) => (l.total ?? 0) > 0)
  const { on, setOn, onKeyDown } = useSteps(parts.length)
  const r = Math.max(50, Math.min(124, tall / 2 - 16))
  const spot = parts[on]
  return (
    <div role="group" aria-roledescription="chart" aria-label="Pie. The arrow keys go from slice to slice." tabIndex={0} onKeyDown={onKeyDown} onBlur={() => setOn(-1)} onPointerLeave={() => setOn(-1)} className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 rounded-[3px] focus-ring" style={{ minHeight: tall }}>
      <span className="sr-only" role="status">{spot && `${spot.name}: ${spot.format(spot.total)}`}</span>
      {metrics.map((metric, m) => {
        const own = parts.filter((l) => l.metric === m).sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
        const sum = own.reduce((s, l) => s + (l.total ?? 0), 0)
        if (!sum) return null
        const turns = own.map((_, i) => own.slice(0, i).reduce((s, l) => s + (l.total ?? 0), 0) / sum)
        const point = (turn: number, far: number) => at(Math.sin(turn * 2 * Math.PI) * far, -Math.cos(turn * 2 * Math.PI) * far)
        return (
          <figure key={m} className="relative">
            <svg width={r * 2 + 104} height={r * 2 + 24} viewBox={`${-r - 52} ${-r - 12} ${r * 2 + 104} ${r * 2 + 24}`} aria-hidden="true" className="overflow-visible">
              {own.map((line, i) => {
                const size = (line.total ?? 0) / sum
                const end = turns[i] + size
                const active = spot?.key === line.key
                const d = size > 0.9999 ? `M0 ${-r}A${r} ${r} 0 1 1 -0.01 ${-r}Z` : `M0 0L${point(turns[i], r)}A${r} ${r} 0 ${size > 0.5 ? 1 : 0} 1 ${point(end, r)}Z`
                return (
                  <g key={line.key} onPointerEnter={() => setOn(parts.indexOf(line))} onPointerDown={() => setOn(parts.indexOf(line))}>
                    <path d={d} fill={colour(line.slot)} stroke={active ? "var(--ink)" : "var(--page)"} strokeWidth={2} strokeLinejoin="round" opacity={spot && !active && spot.metric === m ? 0.6 : 1} className="transition-opacity duration-150" />
                    {size > 0.035 && <text transform={`translate(${point((turns[i] + end) / 2, r + 22)})`} y={4} textAnchor="middle" className={cn(mono, "fill-ink-2 text-[11px]")}>{share(Math.round(size * 100) / 100)}</text>}
                  </g>
                )
              })}
            </svg>
            {metrics.length > 1 && <figcaption className="text-center text-[12px] text-ink-2">{metric.name}</figcaption>}
            {spot && spot.metric === m && (
              <Tip x={r + 52} y={r - 14} slot={spot.slot} title={spot.name}>
                <p className="text-ink-2"><b className={cn(mono, "font-medium text-ink")}>{spot.format(spot.total)}</b>, {share((spot.total ?? 0) / sum)}</p>
              </Tip>
            )}
          </figure>
        )
      })}
    </div>
  )
}

/** Big numbers, each with its line. */
function MetricTiles({ lines, small }: { lines: Drawn[]; small?: boolean }) {
  return (
    <ul className={cn("flex min-h-full flex-wrap content-center items-center justify-center gap-y-5", small ? "py-2" : "py-8")}>
      {lines.map((line) => {
        const moved = change(line.total, line.pastTotal)
        const top = Math.max(1, ...line.values.map((v) => v ?? 0))
        const n = Math.max(1, line.values.length - 1)
        return (
          <li key={line.key} className="grid min-w-40 flex-1 justify-items-center gap-1 px-4 text-center max-md:min-w-28 max-md:px-2">
            <span className={cn("font-semibold tracking-[-0.02em] tabular-nums", small ? "text-[34px] leading-10" : "text-[52px] leading-14 max-md:text-[36px]")}>{line.total !== null && line.total >= 1e6 ? SHORT.format(line.total) : line.format(line.total)}</span>
            {moved && <span className={cn("text-[12.5px] font-medium", moved.up === null ? "text-ink-2" : moved.up ? "text-(--tag)" : "text-danger-ink")}>{moved.text} from before</span>}
            <span className="flex max-w-52 items-center gap-1.5 text-[12.5px] text-ink-2">
              <Swatch slot={line.slot} />
              <span className="truncate">{line.name}</span>
            </span>
            {line.values.length > 1 && (
              <svg viewBox="0 0 120 26" className="mt-1 h-6 w-30 overflow-visible" aria-hidden="true">
                <path d={line.values.map((v, i) => `${i ? "L" : "M"}${at((120 * i) / n, 25 - (24 * (v ?? 0)) / top)}`).join("")} fill="none" stroke={colour(line.slot)} strokeWidth={1.5} strokeLinejoin="round" />
              </svg>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/* What there is to ask about. */
type Scope = {
  data: AnalyticsData
  events: EventItem[]
  properties: PropertyItem[]
  /** What can be counted instead of people. */
  groups: { property: string; label: string }[]
  onQuery?: VioletAnalyticsScreenProps["onQuery"]
}
type EventItem = { name: string; label: string; description: string; group: string; count: number }
type PropertyItem = { name: string; label: string; description: string; type: "text" | "number"; group: string; prefix: string; examples: { value: string; count: number }[] }
const ScopeContext = React.createContext<Scope | null>(null)
const useScope = () => React.useContext(ScopeContext)!
const sameWord = (n: number, one: string, many = `${one}s`) => `${FULL.format(n)} ${n === 1 ? one : many}`

function scopeOf(events: AnalyticsEvent[], users: AnalyticsUser[], info: EventInfo[], props: PropertyInfo[], now: number): Omit<Scope, "groups" | "onQuery"> {
  const rows = events.map((event) => ({ event, at: toMs(event.time) }))
  if (rows.some((row, i) => i > 0 && rows[i - 1].at > row.at)) rows.sort((a, b) => a.at - b.at)
  const people = new Map(users.map((user) => [user.id, user]))
  const names = new Map<string, number>()
  const seen = new Map<string, { on: "event" | "user"; numbers: boolean; values: Map<string, number> }>()
  const note = (on: "event" | "user", all: Record<string, EventValue> = {}) => {
    for (const [name, value] of Object.entries(all)) {
      let p = seen.get(name)
      if (!p) seen.set(name, (p = { on, numbers: true, values: new Map() }))
      if (typeof value !== "number") p.numbers = false
      p.values.set(String(value), (p.values.get(String(value)) ?? 0) + 1)
    }
  }
  /* The last 30 days, which is what the counts beside the names are about. */
  const recent = firstAt(rows, now - 30 * DAY)
  rows.forEach(({ event }, i) => {
    names.set(event.name, (names.get(event.name) ?? 0) + (i >= recent ? 1 : 0))
    note("event", event.props)
  })
  users.forEach((user) => note("user", user.props))
  for (const p of props) if (!seen.has(p.name)) seen.set(p.name, { on: p.on ?? "event", numbers: p.type === "number", values: new Map() })
  const label = (name: string) => info.find((i) => i.name === name)
  return {
    data: { rows, users: people, now },
    events: [
      { name: EVERY, label: "All events", description: "Everything anyone did.", group: "All", count: rows.length - recent },
      ...[...new Set([...info.map((i) => i.name), ...names.keys()])].map((name) => ({ name, label: name, description: label(name)?.description ?? "", group: label(name)?.group ?? "Other", count: names.get(name) ?? 0 })),
    ],
    properties: [
      { name: "$event", label: "Event name", description: "What the event is called.", type: "text", group: "Event", prefix: "", examples: [...names].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count) },
      ...[...seen].map(([name, p]): PropertyItem => {
        const own = props.find((i) => i.name === name)
        return {
          name,
          label: own?.label ?? name,
          description: own?.description ?? "",
          type: own?.type ?? (p.numbers && p.values.size ? "number" : "text"),
          group: (own?.on ?? p.on) === "user" ? "Person" : "Event",
          prefix: own?.prefix ?? "",
          examples: [...p.values].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count),
        }
      }),
    ],
  }
}

const eventWord = (scope: Scope, name: string) => scope.events.find((e) => e.name === name)?.label ?? name
const propertyOf = (scope: Scope, name: string): PropertyItem => scope.properties.find((p) => p.name === name) ?? { name, label: name, description: "", type: "text", group: "Event", prefix: "", examples: [] }
const eventsWord = (scope: Scope, steps: ReportStep[]) => steps.map((s) => eventWord(scope, s.event)).join(" or ")
const MEASURES: Record<Measure, string> = { uniques: "Different people", total: "Total events", "per-user": "Events per person", sum: "Sum", average: "Average", median: "Median", min: "Lowest", max: "Highest" }
const NEEDS: Measure[] = ["sum", "average", "median", "min", "max"]
function metricWord(scope: Scope, metric: ReportMetric) {
  if (metric.name) return metric.name
  if (metric.formula !== undefined) return metric.formula || "Formula"
  const what = metric.property ? `${MEASURES[metric.measure]} of ${propertyOf(scope, metric.property).label}` : MEASURES[metric.measure]
  return metric.property ? `${what}, ${eventsWord(scope, metric.events)}` : `${what} of ${eventsWord(scope, metric.events)}`
}
const TESTS: { value: FilterTest; label: string; for: "text" | "number" | "both" }[] = [
  { value: "is", label: "Is", for: "both" },
  { value: "is-not", label: "Is not", for: "both" },
  { value: "has", label: "Contains", for: "text" },
  { value: "has-not", label: "Does not contain", for: "text" },
  { value: "more", label: "Is more than", for: "number" },
  { value: "less", label: "Is less than", for: "number" },
  { value: "between", label: "Is between", for: "number" },
  { value: "set", label: "Is set", for: "both" },
  { value: "not-set", label: "Is not set", for: "both" },
]
const valuesWord = (f: ReportFilter) => (f.test === "between" ? f.values.filter(Boolean).join(" and ") : f.values.length > 3 ? `${f.values.slice(0, 2).join(", ")} and ${f.values.length - 2} more` : f.values.filter(Boolean).join(" or "))

/* Small drawings of its own: a hexagon for an event, and one for each kind of report. */
const HEXAGON = "M8 1.6l5.5 3.2v6.4L8 14.4l-5.5-3.2V4.8z"
function EventMark({ tone = "violet", empty }: { tone?: "violet" | "coral" | "teal"; empty?: boolean }) {
  const ink = tone === "violet" ? "var(--s1)" : `var(--${tone})`
  return (
    <svg viewBox="0 0 16 16" className="size-[17px] shrink-0" fill="none" strokeWidth={1.2} strokeLinejoin="round" aria-hidden="true">
      <path d={HEXAGON} fill={empty ? "none" : ink} fillOpacity={0.45} stroke={empty ? "var(--ink-3)" : ink} />
      {empty && <path d="M8 5.6v4.8M5.6 8h4.8" stroke="var(--ink-3)" strokeLinecap="round" />}
    </svg>
  )
}
const KINDS: { value: ReportKind; label: string; hint: string; ink: string }[] = [
  { value: "insights", label: "Over time", hint: "How much and how often", ink: "var(--violet)" },
  { value: "funnel", label: "Funnel", hint: "How many get from one step to the next", ink: "var(--coral)" },
  { value: "retention", label: "Retention", hint: "How many come back, and when", ink: "var(--teal)" },
]
function KindMark({ kind, className, plain: grey }: { kind: ReportKind; className?: string; plain?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-[19px] shrink-0", className)} fill="none" stroke={grey ? "currentColor" : KINDS.find((k) => k.value === kind)!.ink} strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "insights" ? (
        <path d="M3.5 2.5h13a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zM5.5 10l3-3 2.5 2 3.5-4M6 14.5v-1M10 14.5V13M14 14.5v-3" />
      ) : kind === "funnel" ? (
        <path d="M3 3h2.5v14H3zM9 8h2.5v9H9zM15 12.5h2.5V17H15z" />
      ) : (
        <path d="M4 2.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM10 2.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM16 2.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM4 8.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM10 8.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM4 14.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z" />
      )}
    </svg>
  )
}
type ChartWord = ReportChart | "steps" | "curve"
const CHART_PATHS: Record<ChartWord, string> = {
  line: "M5.5 12l3-4 2.5 2.5L16 5",
  area: "M5.5 9l3-3.5L11 8l5-5M5.5 13l3-3 2.5 2 5-4",
  column: "M6.5 13V9M10.5 13V5M14.5 13V7.5",
  stack: "M6.5 13v-2M6.5 9V7.5M10.5 13V9.5M10.5 7.5V4M14.5 13v-3M14.5 8V6",
  bar: "M6 4.5h9M6 8.5h6M6 12.5h3.5",
  pie: "M10 2.8a7.2 7.2 0 1 0 7.2 7.2H10zM12.5 2.6a7 7 0 0 1 4.9 4.9h-4.9z",
  metric: "M7.5 3L6 17M14 3l-1.5 14M3.5 7.5h14M2.5 12.5h14",
  table: "M3 3h14v14H3zM3 7.7h14M3 12.3h14M7.7 3v14M12.3 3v14",
  steps: "M6 13V4M9.5 13V7M13 13V9.5M16.5 13v-2",
  curve: "M6 4c.5 5.5 3.5 8 10.5 8.5",
}
function ChartMarkIcon({ chart }: { chart: ChartWord }) {
  const axis = !["pie", "metric", "table"].includes(chart)
  return (
    <svg viewBox="0 0 20 20" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {axis && <path d="M3 3v12.5h14" />}
      <path d={CHART_PATHS[chart]} />
    </svg>
  )
}
const CHARTS: { value: ReportChart; label: string; group: number }[] = [
  { value: "line", label: "Line", group: 0 },
  { value: "area", label: "Stacked line", group: 0 },
  { value: "column", label: "Column", group: 0 },
  { value: "stack", label: "Stacked column", group: 0 },
  { value: "bar", label: "Bar", group: 1 },
  { value: "pie", label: "Pie", group: 2 },
  { value: "table", label: "Table", group: 2 },
  { value: "metric", label: "Metric", group: 2 },
]
function PropertyMark({ type }: { type: "text" | "number" }) {
  return type === "number" ? <HashIcon play="none" className="size-4 shrink-0 text-(--tag)" /> : <TypeIcon play="none" className="size-4 shrink-0 text-(--tag)" />
}

/** A tip over a button that shows only a drawing. */
function Hint({ label, keys, children, side }: { label: string; keys?: string; children: React.ReactElement; side?: "top" | "bottom" | "left" | "right" }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} shortcut={keys} className={cn(look, "bg-(--deep) text-[12px] text-(--deep-ink) [&_kbd]:text-(--deep-ink)")} data-density="comfortable">{label}</TooltipContent>
    </Tooltip>
  )
}
/** A list that opens from a button, in this screen's look. */
function MenuList({ className, ...props }: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent className={cn(look, pop, "min-w-40", className)} data-density="comfortable" {...props} />
}

type PickItem = { value: string; label: string; group: string; description: string; mark: React.ReactNode; note?: string; examples?: string[] }
/*
 * The list to choose an event or a property from: search, groups on the start
 * side, and what the one you point at means on the other.
 */
function PickList({ items, picked, onPick, noun }: { items: PickItem[]; picked?: string; onPick: (value: string) => void; noun: string }) {
  const [words, setWords] = React.useState("")
  const [group, setGroup] = React.useState("All")
  const [on, setOn] = React.useState(() => picked ?? items[0]?.value)
  const id = React.useId()
  const groups = ["All", ...new Set(items.map((i) => i.group).filter((g) => g !== "All"))]
  const found = items.filter((i) => (group === "All" || i.group === group) && `${i.label} ${i.description}`.toLowerCase().includes(words.trim().toLowerCase()))
  const at = Math.max(0, found.findIndex((i) => i.value === on))
  const now = found[at]
  const move = (to: number) => {
    const next = found[Math.max(0, Math.min(found.length - 1, to))]
    if (!next) return
    setOn(next.value)
    document.getElementById(`${id}${next.value}`)?.scrollIntoView({ block: "nearest" })
  }
  return (
    <div className="flex h-full flex-col">
      <label className="mb-3 flex h-10 shrink-0 items-center gap-2.5 rounded-[6px] bg-fill px-3 focus-within:ring-1 focus-within:ring-(--focus)">
        <SearchIcon play="none" className="size-4 text-ink-3" />
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}list`}
          aria-activedescendant={now ? `${id}${now.value}` : undefined}
          aria-label={`Search ${noun}`}
          placeholder={`Search ${noun}`}
          value={words}
          onChange={(e) => {
            setWords(e.target.value)
            setOn("")
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault()
              move(at + (e.key === "ArrowDown" ? 1 : -1))
            } else if (e.key === "Enter" && now) {
              e.preventDefault()
              onPick(now.value)
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"
        />
      </label>
      <div className="flex min-h-0 flex-1">
        <div role="group" aria-label="Groups" className="w-[116px] shrink-0 border-e border-line pe-2 max-md:hidden">
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className={cn("block h-8 w-full truncate rounded-[5px] px-2 text-start text-[12.5px] font-medium focus-ring hover:bg-(--tint)", g === group && "bg-(--tint) text-(--violet)")}>
              {g}
            </button>
          ))}
        </div>
        <ul id={`${id}list`} role="listbox" aria-label={noun} className="min-w-0 flex-1 overflow-y-auto overscroll-contain px-2">
          {found.map((i) => (
            <li
              key={i.value}
              id={`${id}${i.value}`}
              role="option"
              aria-selected={i.value === picked}
              onPointerMove={() => i.value !== now?.value && setOn(i.value)}
              onClick={() => onPick(i.value)}
              className={cn("flex min-h-[33px] cursor-default items-center gap-2.5 rounded-[5px] px-2 text-[13px] font-medium max-md:min-h-11", i === now && "bg-(--tint) text-(--violet)")}
            >
              {i.mark}
              <span className="truncate">{i.label}</span>
              {i.value === picked && <CheckIcon play="none" className="ms-auto size-4 shrink-0" />}
            </li>
          ))}
          {!found.length && <li className="px-2 py-6 text-center text-ink-2">Nothing has that name.</li>}
        </ul>
        {now && (
          <div className="w-[216px] shrink-0 border-s border-line ps-4 max-md:hidden">
            <p className="flex items-center gap-2 pt-1 text-[13px] font-semibold">
              {now.mark}
              <span className="truncate">{now.label}</span>
            </p>
            {now.description && <p className="mt-2 text-[12.5px] leading-[19px] text-ink-2">{now.description}</p>}
            {now.note && <p className="mt-3 text-[12px] text-ink-2">{now.note}</p>}
            {now.examples && now.examples.length > 0 && (
              <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[12px] text-ink-2">
                For example
                {now.examples.slice(0, 5).map((e) => <span key={e} className="max-w-full truncate rounded-[3px] bg-fill px-1.5 py-0.5 text-ink">{e}</span>)}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
/** A button that opens the list. */
function PickButton({ items, picked, onPick, noun, children, defaultOpen, ...props }: { items: PickItem[]; picked?: string; onPick: (value: string) => void; noun: string; defaultOpen?: boolean } & Omit<React.ComponentProps<"button">, "onPick">) {
  const [open, setOpen] = React.useState(defaultOpen ?? false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...props}>{children}</PopoverTrigger>
      <PopoverContent align="end" collisionPadding={8} aria-label={`Choose ${noun}`} className={cn(look, pop, "h-[min(420px,var(--radix-popover-content-available-height))] w-[min(620px,calc(100vw-1rem))] p-4")} data-density="comfortable">
        <PickList
          items={items}
          picked={picked}
          noun={noun}
          onPick={(value) => {
            setOpen(false)
            onPick(value)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
const eventItems = (scope: Scope, tone?: "violet" | "coral" | "teal", all = true): PickItem[] =>
  scope.events.filter((e) => all || e.name !== EVERY).map((e) => ({ value: e.name, label: e.label, group: e.group, description: e.description, mark: <EventMark tone={tone} />, note: `${sameWord(e.count, "time")} in the last 30 days` }))
const propertyItems = (scope: Scope, numbers = false): PickItem[] =>
  scope.properties.filter((p) => !numbers || p.type === "number").map((p) => ({ value: p.name, label: p.label, group: p.group, description: p.description, mark: <PropertyMark type={p.type} />, examples: p.examples.map((e) => e.value) }))

/** The values of a filter: a list to tick, or fields for a number or a word. */
function ValuePicker({ filter, property, onChange, defaultOpen }: { filter: ReportFilter; property: PropertyItem; onChange: (values: string[]) => void; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen ?? false)
  const [words, setWords] = React.useState("")
  if (filter.test === "set" || filter.test === "not-set") return null
  const list = filter.test === "is" || filter.test === "is-not"
  const found = property.examples.filter((e) => e.value.toLowerCase().includes(words.trim().toLowerCase())).slice(0, 80)
  const toggle = (value: string) => onChange(filter.values.includes(value) ? filter.values.filter((v) => v !== value) : [...filter.values, value])
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={cn(word, "min-w-0 flex-1 justify-start", !isReady(filter) && "text-(--violet)")}>
        <span className="truncate">{valuesWord(filter) || "Choose a value"}</span>
      </PopoverTrigger>
      <PopoverContent align="end" collisionPadding={8} aria-label={`Values of ${property.label}`} className={cn(look, pop, "w-[min(300px,calc(100vw-1rem))] p-3")} data-density="comfortable">
        {list ? (
          <>
            <input
              autoFocus
              aria-label="Search values"
              placeholder="Search values"
              value={words}
              onChange={(e) => setWords(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" || !found.length || !words.trim()) return
                e.preventDefault()
                toggle(found[0].value)
                setWords("")
              }}
              className={cn(field, "mb-2")}
            />
            <ul className="max-h-60 overflow-y-auto overscroll-contain">
              {found.map((e) => (
                <li key={e.value}>
                  <label className="flex min-h-[33px] items-center gap-2.5 rounded-[5px] px-2 font-medium hover:bg-(--tint) max-md:min-h-11">
                    <Tick on={filter.values.includes(e.value)} onChange={() => toggle(e.value)} />
                    <span className="truncate">{e.value}</span>
                    <span className={cn(mono, "ms-auto text-[11.5px] text-ink-2")}>{FULL.format(e.count)}</span>
                  </label>
                </li>
              ))}
              {!found.length && <li className="px-2 py-4 text-center text-ink-2">No value has that in it.</li>}
            </ul>
          </>
        ) : (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              setOpen(false)
            }}
          >
            {(filter.test === "between" ? [0, 1] : [0]).map((i) => (
              <React.Fragment key={i}>
                {i === 1 && <span className="text-ink-2">and</span>}
                <input autoFocus={!i} aria-label={i ? "To" : filter.test === "between" ? "From" : "Value"} inputMode={property.type === "number" ? "decimal" : undefined} value={filter.values[i] ?? ""} onChange={(e) => onChange(filter.test === "between" ? [i ? (filter.values[0] ?? "") : e.target.value, i ? e.target.value : (filter.values[1] ?? "")] : [e.target.value])} className={field} />
              </React.Fragment>
            ))}
            <button type="submit" className={cn(strong, "h-9 px-3")}>Done</button>
          </form>
        )}
      </PopoverContent>
    </Popover>
  )
}
/** A square to tick, in a colour of its own when it stands for a line. */
function Tick({ on, onChange, tone, label }: { on: boolean; onChange: () => void; tone?: string; label?: string }) {
  return (
    <span className="relative grid size-[18px] shrink-0 place-items-center">
      <input type="checkbox" checked={on} onChange={onChange} aria-label={label} className="peer absolute -inset-1.5 z-10 m-0 cursor-pointer opacity-0 max-md:-inset-3" />
      <span aria-hidden="true" className={cn("grid size-[18px] place-items-center rounded-[4px] border text-white transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus)", on ? "border-transparent" : "border-edge bg-page")} style={on ? { background: tone ?? "var(--brand)" } : undefined}>
        {on && (
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.3l2.3 2.3 4.7-5" /></svg>
        )}
      </span>
    </span>
  )
}

/** One filter: the property, the test and the values, all of them buttons. */
function FilterRow({ filter, onChange, onRemove, inset, defaultOpen }: { filter: ReportFilter; onChange: (filter: ReportFilter) => void; onRemove: () => void; inset?: boolean; defaultOpen?: boolean }) {
  const scope = useScope()
  const property = propertyOf(scope, filter.property)
  const tests = TESTS.filter((t) => t.for === "both" || t.for === property.type)
  return (
    <div className={cn("group/filter relative", inset ? "ps-[34px] pe-1 pb-1.5" : "px-2.5 py-2.5")}>
      <div className="flex items-center gap-1.5">
        <PropertyMark type={property.type} />
        <PickButton items={propertyItems(scope)} picked={filter.property} noun="properties" onPick={(name) => onChange({ ...filter, property: name, test: propertyOf(scope, name).type === property.type ? filter.test : "is", values: name === filter.property ? filter.values : [] })} className={cn(word, "flex-1 text-[13px]")}>
          <span className="truncate">{property.label}</span>
        </PickButton>
        <button type="button" aria-label={`Remove the filter on ${property.label}`} onClick={onRemove} className={cn(quiet, "size-6 text-ink-3 hover:text-ink")}>
          <XIcon play="none" className="size-3.5" />
        </button>
      </div>
      <div className="mt-0.5 flex min-w-0 items-center gap-1 ps-[18px]">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(word, "shrink-0 font-normal text-ink-2")}>{TESTS.find((t) => t.value === filter.test)!.label}</DropdownMenuTrigger>
          <MenuList>
            {tests.map((t) => (
              <DropdownMenuItem key={t.value} className={cn(item, t.value === filter.test && itemOn)} onSelect={() => onChange({ ...filter, test: t.value, values: (t.value === "is" || t.value === "is-not") === (filter.test === "is" || filter.test === "is-not") ? filter.values : [] })}>{t.label}</DropdownMenuItem>
            ))}
          </MenuList>
        </DropdownMenu>
        <ValuePicker filter={filter} property={property} onChange={(values) => onChange({ ...filter, values })} defaultOpen={defaultOpen} />
      </div>
    </div>
  )
}
const newFilter = (property: string): ReportFilter => ({ id: newId("filter"), property, test: "is", values: [] })
const newStep = (event: string): ReportStep => ({ id: newId("step"), event })

/** One event with its own filters. */
function StepRow({ step, tone, after, onChange, onRemove, onMove }: { step: ReportStep; tone?: "violet" | "coral" | "teal"; after?: string; onChange: (step: ReportStep) => void; onRemove?: () => void; onMove?: (by: number) => void }) {
  const scope = useScope()
  const [fresh, setFresh] = React.useState<string>()
  const filters = step.filters ?? []
  const label = eventWord(scope, step.event)
  return (
    <div>
      <div className="group/step flex h-8 items-center gap-2 ps-2.5 pe-1 max-md:h-10">
        <EventMark tone={tone} />
        <PickButton items={eventItems(scope, tone)} picked={step.event} noun="events" onPick={(event) => onChange({ ...step, event })} className={cn(word, "text-[13px]")}>
          <span className="truncate">{label}</span>
        </PickButton>
        {after && <span className="-ms-1.5 shrink-0 text-[13px] text-ink-2">{after}</span>}
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`More for ${label}`} className={cn(quiet, "ms-auto size-6 text-ink-3 opacity-0 group-hover/step:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100 max-md:size-10 max-md:opacity-100")}>
            <MoreIcon play="none" className="size-4 rotate-90" />
          </DropdownMenuTrigger>
          <MenuList align="end">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className={item}>
                <FilterIcon play="none" className="size-4" />
                Add a filter
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className={cn(look, pop, "max-h-80")} data-density="comfortable">
                {scope.properties.map((p) => (
                  <DropdownMenuItem
                    key={p.name}
                    className={item}
                    onSelect={() => {
                      const next = newFilter(p.name)
                      setFresh(next.id)
                      onChange({ ...step, filters: [...filters, next] })
                    }}
                  >
                    <PropertyMark type={p.type} />
                    {p.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            {onMove && (
              <>
                <DropdownMenuItem className={item} onSelect={() => onMove(-1)}><ArrowUpIcon play="none" className="size-4" />Move up</DropdownMenuItem>
                <DropdownMenuItem className={item} onSelect={() => onMove(1)}><ArrowDownIcon play="none" className="size-4" />Move down</DropdownMenuItem>
              </>
            )}
            {onRemove && (
              <DropdownMenuItem className={item} onSelect={onRemove}><XIcon play="none" className="size-4" />Remove</DropdownMenuItem>
            )}
          </MenuList>
        </DropdownMenu>
      </div>
      {filters.map((f) => (
        <FilterRow key={f.id} inset filter={f} defaultOpen={f.id === fresh} onChange={(next) => onChange({ ...step, filters: filters.map((x) => (x.id === f.id ? next : x)) })} onRemove={() => onChange({ ...step, filters: filters.filter((x) => x.id !== f.id) })} />
      ))}
    </div>
  )
}
const moved = <T,>(list: T[], from: number, by: number) => {
  const next = [...list]
  const [one] = next.splice(from, 1)
  next.splice(Math.max(0, Math.min(next.length, from + by)), 0, one)
  return next
}

/** Words that turn into a field when you press them. */
function Rename({ value, placeholder, label, onSave, className, editing, onDone }: { value: string; placeholder: string; label: string; onSave: (value: string) => void; className?: string; editing?: boolean; onDone?: () => void }) {
  const [open, setOpen] = React.useState(false)
  const [words, setWords] = React.useState(value)
  const button = React.useRef<HTMLButtonElement>(null)
  const isOpen = open || editing
  const close = (save: boolean, back = false) => {
    setOpen(false)
    onDone?.()
    if (save && words.trim() !== value) onSave(words.trim())
    if (back) requestAnimationFrame(() => button.current?.focus())
  }
  if (!isOpen)
    return (
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${value || placeholder}`}
        onClick={() => {
          setWords(value)
          setOpen(true)
        }}
        className={cn("min-w-0 truncate rounded-[4px] px-1 text-start focus-ring hover:bg-(--row-over)", !value && "text-ink-2", className)}
      >
        {value || placeholder}
      </button>
    )
  return (
    <input
      autoFocus
      aria-label={label}
      value={words}
      onChange={(e) => setWords(e.target.value)}
      onFocus={(e) => e.target.select()}
      onBlur={() => close(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter") close(true, true)
        else if (e.key === "Escape") {
          e.stopPropagation()
          close(false, true)
        }
      }}
      className={cn("min-w-0 rounded-[4px] bg-field px-1 text-start ring-1 ring-(--focus) focus-ring-inset max-md:text-[16px]", className)}
    />
  )
}

const card = "rounded-[10px] border border-line bg-surface shadow-(--card-shadow)"
const FormulaMark = () => (
  <svg viewBox="0 0 16 16" className="size-[17px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" aria-hidden="true"><path d="M9.5 2.5c-2-.6-2.6.4-2.9 2L5 13.2M4 6.5h5M9.8 9l3.4 4M13.2 9l-3.4 4" /></svg>
)

type Edit = (change: Partial<AnalyticsReport>, merge?: string) => void

function MetricCard({ metric, at: place, report, edit, defaultOpen }: { metric: ReportMetric; at: number; report: AnalyticsReport; edit: Edit; defaultOpen?: boolean }) {
  const scope = useScope()
  const [naming, setNaming] = React.useState(false)
  const put = (change: Partial<ReportMetric>, merge?: string) => edit({ metrics: report.metrics.map((m) => (m.id === metric.id ? { ...m, ...change } : m)) }, merge)
  const title = metricWord(scope, metric)
  const numbers = scope.properties.filter((p) => p.type === "number")
  const formula = metric.formula !== undefined
  const broken = formula && metric.formula !== "" && reckon(metric.formula!, report.metrics.map((m, i) => (i === place || m.formula !== undefined ? undefined : 1.7 + i))) === null
  return (
    <section aria-label={`Metric ${letter(place)}`} className={cn(card, "group/card", metric.hidden && "opacity-65")}>
      <header className="flex h-[41px] items-center gap-2 ps-2 pe-1.5">
        <span className="grid size-4 place-items-center rounded-[3px] bg-(--row-on) text-[10.5px] font-semibold text-ink-2">{letter(place)}</span>
        {formula ? <FormulaMark /> : <LayersIcon play="none" className="size-[17px] shrink-0" />}
        <Rename value={metric.name ?? ""} placeholder={title} label={`Name of metric ${letter(place)}`} onSave={(name) => put({ name: name || undefined })} editing={naming} onDone={() => setNaming(false)} className="flex-1 text-[13px] text-ink-2 max-md:h-10" />
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`More for metric ${letter(place)}`} className={cn(quiet, "size-6 text-ink-3 opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100 max-md:size-10 max-md:opacity-100")}>
            <MoreIcon play="none" className="size-4 rotate-90" />
          </DropdownMenuTrigger>
          <MenuList align="end">
            <DropdownMenuItem className={item} onSelect={() => setTimeout(() => setNaming(true))}><PencilIcon play="none" className="size-4" />Rename</DropdownMenuItem>
            <DropdownMenuItem className={item} onSelect={() => edit({ metrics: [...report.metrics.slice(0, place + 1), { ...metric, id: newId("metric") }, ...report.metrics.slice(place + 1)], picked: undefined })}><CopyIcon play="none" className="size-4" />Duplicate</DropdownMenuItem>
            <DropdownMenuItem className={item} onSelect={() => put({ hidden: !metric.hidden })}><SlidersIcon play="none" className="size-4" />{metric.hidden ? "Show on the chart" : "Hide from the chart"}</DropdownMenuItem>
            {place > 0 && <DropdownMenuItem className={item} onSelect={() => edit({ metrics: moved(report.metrics, place, -1) })}><ArrowUpIcon play="none" className="size-4" />Move up</DropdownMenuItem>}
            {place < report.metrics.length - 1 && <DropdownMenuItem className={item} onSelect={() => edit({ metrics: moved(report.metrics, place, 1) })}><ArrowDownIcon play="none" className="size-4" />Move down</DropdownMenuItem>}
            {report.metrics.length > 1 && (
              <>
                <DropdownMenuSeparator className="mx-0 my-1.5" />
                <DropdownMenuItem className={item} onSelect={() => edit({ metrics: report.metrics.filter((m) => m.id !== metric.id) })}><TrashIcon play="none" className="size-4" />Remove</DropdownMenuItem>
              </>
            )}
          </MenuList>
        </DropdownMenu>
      </header>
      {formula ? (
        <div className="px-2.5 pb-2.5">
          <input aria-label={`Formula of metric ${letter(place)}`} aria-invalid={broken || undefined} placeholder="B / A * 100" autoFocus={!metric.formula} value={metric.formula} onChange={(e) => put({ formula: e.target.value }, `formula${metric.id}`)} className={cn(field, mono)} />
          <p role={broken ? "alert" : undefined} className={cn("pt-1.5 text-[12px]", broken ? "text-danger-ink" : "text-ink-2")}>{broken ? "Use the letters of the other metrics with + - * / and brackets." : "Works with the letters of the other metrics."}</p>
        </div>
      ) : (
        <>
          <div className="ms-6 me-1 rounded-[10px] border border-line-soft">
            {metric.events.map((step, i) => (
              <StepRow key={step.id} step={step} after={i < metric.events.length - 1 ? "or" : undefined} onChange={(next) => put({ events: metric.events.map((s) => (s.id === step.id ? next : s)) })} onRemove={metric.events.length > 1 ? () => put({ events: metric.events.filter((s) => s.id !== step.id) }) : undefined} />
            ))}
            <PickButton items={eventItems(scope, undefined, false)} noun="events" defaultOpen={defaultOpen} onPick={(event) => put({ events: metric.events[0]?.event === EVERY && metric.events.length === 1 ? [newStep(event)] : [...metric.events, newStep(event)] })} className="flex h-8 w-full items-center gap-2 rounded-b-[10px] ps-2.5 text-[13px] text-ink-2 focus-ring-inset hover:text-(--violet) max-md:h-10">
              <EventMark empty />
              <span className="ps-1">Add event</span>
            </PickButton>
          </div>
          <div className="flex min-h-[33px] flex-wrap items-center gap-x-1 ps-[26px] pe-2 pb-1">
            <HashIcon play="none" className="size-3.5 text-ink-2" />
            <CountBy value={metric.by} onChange={(by) => put({ by })} />
            <DropdownMenu>
              <DropdownMenuTrigger className={word}>
                <span className="truncate">{metric.property ? `${MEASURES[metric.measure]} of ${propertyOf(scope, metric.property).label}` : MEASURES[metric.measure]}</span>
                <ChevronDownIcon play="none" className="size-3.5" />
              </DropdownMenuTrigger>
              <MenuList align="end" className="min-w-52">
                {(["uniques", "total", "per-user"] as const).map((m) => (
                  <DropdownMenuItem key={m} className={cn(item, metric.measure === m && itemOn)} onSelect={() => put({ measure: m, property: undefined })}>{MEASURES[m]}</DropdownMenuItem>
                ))}
                {numbers.length > 0 && <DropdownMenuSeparator className="mx-0 my-1.5" />}
                {numbers.length > 0 &&
                  NEEDS.map((m) => (
                    <DropdownMenuSub key={m}>
                      <DropdownMenuSubTrigger className={cn(item, metric.measure === m && "text-(--violet)")}>{MEASURES[m]} of</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent className={cn(look, pop)} data-density="comfortable">
                        {numbers.map((p) => (
                          <DropdownMenuItem key={p.name} className={cn(item, metric.measure === m && metric.property === p.name && itemOn)} onSelect={() => put({ measure: m, property: p.name })}>
                            <PropertyMark type="number" />
                            {p.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  ))}
                <DropdownMenuSeparator className="mx-0 my-1.5" />
                <DropdownMenuItem className={item} onSelect={() => put({ running: "sum" })}>Add up over time</DropdownMenuItem>
                <DropdownMenuItem className={item} onSelect={() => put({ running: "average" })}>Smooth over 7 points</DropdownMenuItem>
              </MenuList>
            </DropdownMenu>
            {metric.running && (
              <button type="button" onClick={() => put({ running: undefined })} className={cn(word, "basis-full")} aria-label={`Remove ${metric.running === "sum" ? "Added up" : "Smoothed over 7 points"}`}>
                {metric.running === "sum" ? "Added up over time" : "Smoothed over 7 points"}
                <XIcon play="none" className="size-3" />
              </button>
            )}
          </div>
        </>
      )}
    </section>
  )
}
/** Who is counted: people, or what they belong to. */
function CountBy({ value, onChange }: { value?: string; onChange: (value: string | undefined) => void }) {
  const { groups } = useScope()
  if (!groups.length) return <span className="px-1 text-[12px] font-medium">Person</span>
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn(word, "shrink-0")}>
        {groups.find((g) => g.property === value)?.label ?? "Person"}
        <ChevronDownIcon play="none" className="size-3.5" />
      </DropdownMenuTrigger>
      <MenuList>
        <DropdownMenuLabel>Count each</DropdownMenuLabel>
        {[{ property: "", label: "Person" }, ...groups].map((g) => (
          <DropdownMenuItem key={g.property} className={cn(item, (value ?? "") === g.property && itemOn)} onSelect={() => onChange(g.property || undefined)}>{g.label}</DropdownMenuItem>
        ))}
      </MenuList>
    </DropdownMenu>
  )
}

/** A small menu that picks one of a few words. */
function Choose<T extends string>({ value, options, onChange, label, className }: { value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; label: string; className?: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`${label}: ${options.find((o) => o.value === value)?.label}`} className={className ?? cn(word, "h-[25px] rounded-[5px] border border-line px-2")}>
        <span className="truncate">{options.find((o) => o.value === value)?.label}</span>
        <ChevronDownIcon play="none" className="size-3.5" />
      </DropdownMenuTrigger>
      <MenuList>
        {options.map((o) => <DropdownMenuItem key={o.value} className={cn(item, o.value === value && itemOn)} onSelect={() => onChange(o.value)}>{o.label}</DropdownMenuItem>)}
      </MenuList>
    </DropdownMenu>
  )
}
function SwitchRow({ label, hint, on, onChange }: { label: string; hint?: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex min-h-9 items-center gap-3 rounded-[5px] px-2 py-1 text-[13px] font-medium hover:bg-(--tint) max-md:min-h-11">
      <span className="flex-1">
        {label}
        {hint && <span className="block text-[12px] font-normal text-ink-2">{hint}</span>}
      </span>
      <Switch size="sm" checked={on} onCheckedChange={onChange} />
    </label>
  )
}

function FunnelCard({ report, edit }: { report: AnalyticsReport; edit: Edit }) {
  const scope = useScope()
  const funnel = report.funnel
  const put = (change: Partial<AnalyticsReport["funnel"]>, merge?: string) => edit({ funnel: { ...funnel, ...change } }, merge)
  const title = funnel.steps.length > 1 ? `Conversion from ${eventWord(scope, funnel.steps[0].event)} to ${eventWord(scope, funnel.steps.at(-1)!.event)}` : "Conversion"
  return (
    <section aria-label="Steps" className={card}>
      <CardHead title={title} />
      <div className="ms-6 me-1 rounded-[10px] border border-line-soft pb-1.5">
        {funnel.steps.map((step, i) => (
          <StepRow key={step.id} step={step} tone="coral" after={i < funnel.steps.length - 1 ? "then" : undefined} onChange={(next) => put({ steps: funnel.steps.map((s) => (s.id === step.id ? next : s)) })} onRemove={() => put({ steps: funnel.steps.filter((s) => s.id !== step.id) })} onMove={(by) => put({ steps: moved(funnel.steps, i, by) })} />
        ))}
        <PickButton items={eventItems(scope, "coral")} noun="events" onPick={(event) => put({ steps: [...funnel.steps, newStep(event)] })} className="flex h-8 w-full items-center gap-2 ps-2.5 text-[13px] text-ink-2 focus-ring-inset hover:text-(--violet) max-md:h-10">
          <EventMark empty />
          <span className="ps-1">Add step</span>
        </PickButton>
        <div className="flex flex-wrap items-center gap-1.5 px-2 pt-1.5 text-[12px] font-medium">
          <label className="flex items-center gap-1.5">
            Within
            <input type="number" min={1} max={365} value={funnel.within || ""} onChange={(e) => put({ within: Math.min(365, Math.max(0, Math.round(Number(e.target.value)))) }, "within")} className="h-[25px] w-14 rounded-[5px] border border-edge bg-field px-2 focus-ring-inset max-md:h-10 max-md:text-[16px]" />
          </label>
          <Choose label="Unit" value={funnel.unit} options={[{ value: "hour", label: "hours" }, { value: "day", label: "days" }, { value: "week", label: "weeks" }]} onChange={(unit) => put({ unit })} />
          <Popover>
            <PopoverTrigger className={cn(word, "ms-auto font-normal text-ink-2")}>
              More
              <ChevronDownIcon play="none" className="size-3.5" />
            </PopoverTrigger>
            <PopoverContent aria-label="More settings" align="end" className={cn(look, pop, "w-72")} data-density="comfortable">
              <SwitchRow label="Any order" hint="The steps may come in any order" on={!!funnel.anyOrder} onChange={(anyOrder) => put({ anyOrder })} />
              <SwitchRow label="Count every time" hint="Not each person once" on={!!funnel.every} onChange={(every) => put({ every })} />
              <div className="flex min-h-10 items-center gap-2 px-2 text-[13px] font-medium">
                <span className="flex-1">Leave out who also did</span>
                <Choose label="Leave out who also did" value={funnel.without ?? ""} options={[{ value: "", label: "Nothing" }, ...scope.events.filter((e) => e.name !== EVERY).map((e) => ({ value: e.name, label: e.label }))]} onChange={(without) => put({ without: without || undefined })} />
              </div>
            </PopoverContent>
          </Popover>
        </div>
        {funnel.without && (
          <p className="mx-2 mt-2 flex items-center gap-1.5 rounded-[8px] border border-line px-2.5 py-1.5 text-[12.5px]">
            <span className="text-ink-2">Without</span>
            <b className="min-w-0 truncate font-medium">{eventWord(scope, funnel.without)}</b>
            <button type="button" aria-label="Stop leaving it out" onClick={() => put({ without: undefined })} className={cn(quiet, "ms-auto size-6")}><XIcon play="none" className="size-3.5" /></button>
          </p>
        )}
      </div>
      <div className="flex min-h-[33px] items-center gap-1 ps-[26px] pb-1 text-[12px] font-medium">
        <span className={cn(mono, "text-ink-2")}>%</span>
        <CountBy value={funnel.by} onChange={(by) => put({ by })} />
        <span className="text-ink-2">who got to the end</span>
      </div>
    </section>
  )
}
function CardHead({ title }: { title: string }) {
  return (
    <header className="flex h-[41px] items-center gap-2 ps-2 pe-3">
      <span className="grid size-4 place-items-center rounded-[3px] bg-(--row-on) text-[10.5px] font-semibold text-ink-2">A</span>
      <LayersIcon play="none" className="size-[17px] shrink-0" />
      <span className="truncate px-1 text-[13px] text-ink-2" title={title}>{title}</span>
    </header>
  )
}
const TIMES = { day: "Day", week: "Week", month: "Month" }
function RetentionCard({ report, edit }: { report: AnalyticsReport; edit: Edit }) {
  const scope = useScope()
  const keep = report.retention
  const put = (change: Partial<AnalyticsReport["retention"]>) => edit({ retention: { ...keep, ...change } })
  return (
    <section aria-label="Who comes back" className={card}>
      <CardHead title={`Who comes back after ${eventWord(scope, keep.first.event)}`} />
      <div className="ms-6 me-1 rounded-[10px] border border-line-soft pb-1.5">
        <StepRow step={keep.first} tone="teal" after="then" onChange={(first) => put({ first })} />
        <StepRow step={keep.then} tone="teal" onChange={(then) => put({ then })} />
        <div className="flex flex-wrap items-center gap-1.5 px-2 pt-1.5 text-[12px] font-medium">
          Back
          <Choose label="Back" value={keep.orLater ? "later" : "on"} options={[{ value: "on", label: "on" }, { value: "later", label: "on or after" }]} onChange={(v) => put({ orLater: v === "later" })} />
          <Choose label="Each" value={keep.unit} options={[{ value: "day", label: "each day" }, { value: "week", label: "each week" }, { value: "month", label: "each month" }]} onChange={(unit) => put({ unit, at: undefined })} />
        </div>
      </div>
      <div className="flex min-h-[33px] items-center gap-1 ps-[26px] pb-1 text-[12px] font-medium">
        <span className={cn(mono, "text-ink-2")}>%</span>
        <CountBy value={keep.by} onChange={(by) => put({ by })} />
        <span className="text-ink-2">who came back</span>
      </div>
    </section>
  )
}

/** The title of a part of the question, with the plus that adds to it. */
function PartHead({ title, on, children }: { title: string; on: boolean; children?: React.ReactNode }) {
  return (
    <div className="flex h-8 items-center justify-between ps-3 pe-2">
      <h3 className={cn("text-[13px] font-semibold", !on && "text-ink-2")}>{title}</h3>
      {children}
    </div>
  )
}
const plusButton = cn(quiet, "text-ink-2 hover:text-(--violet) hover:bg-(--tint)")

function QueryTab({ report, edit, defaultOpen }: { report: AnalyticsReport; edit: Edit; defaultOpen?: VioletAnalyticsOpen }) {
  const scope = useScope()
  const [fresh, setFresh] = React.useState<string>()
  const last = report.metrics.length
  const addMetric = (event: string) => edit({ metrics: [...report.metrics, { id: newId("metric"), events: [newStep(event)], measure: "uniques" }], picked: undefined })
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-[38px] px-[17px] pt-7 pb-10 max-md:px-4">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
        {report.kind === "insights" && (
          <>
            <PartHead title="Metrics" on>
              <Hint label="Add a metric">
                <PickButton items={eventItems(scope)} noun="events" onPick={addMetric} aria-label="Add a metric" className={plusButton}><PlusIcon play="none" className="size-4" /></PickButton>
              </Hint>
            </PartHead>
            {report.metrics.map((m, i) => <MetricCard key={m.id} metric={m} at={i} report={report} edit={edit} defaultOpen={defaultOpen === "metric" && i === 0} />)}
            {last < 8 && (
              <div className={cn(card, "flex h-[42px] items-center gap-3.5 ps-2 pe-2")}>
                <span className="grid size-4 place-items-center rounded-[3px] bg-(--row-on) text-[10.5px] font-semibold text-ink-2">{letter(last)}</span>
                <PickButton items={eventItems(scope)} noun="events" onPick={addMetric} className="flex-1 rounded-[4px] text-start text-[13px] font-medium focus-ring hover:text-(--violet) max-md:h-10">Add metric</PickButton>
                <button type="button" onClick={() => edit({ metrics: [...report.metrics, { id: newId("metric"), events: [], measure: "total", formula: "" }], picked: undefined })} className={cn(word, "font-normal text-ink-2")}>Formula</button>
              </div>
            )}
          </>
        )}
        {report.kind === "funnel" && (
          <>
            <PartHead title="Steps" on />
            <FunnelCard report={report} edit={edit} />
          </>
        )}
        {report.kind === "retention" && (
          <>
            <PartHead title="Coming back" on />
            <RetentionCard report={report} edit={edit} />
          </>
        )}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
        <PartHead title="Filter" on={report.filters.length > 0}>
          <PickButton
            items={propertyItems(scope)}
            noun="properties"
            aria-label="Add a filter"
            defaultOpen={defaultOpen === "filter"}
            onPick={(name) => {
              const next = newFilter(name)
              setFresh(next.id)
              edit({ filters: [...report.filters, next] })
            }}
            className={plusButton}
          >
            <PlusIcon play="none" className="size-4" />
          </PickButton>
        </PartHead>
        {report.filters.map((f) => (
          <div key={f.id} className={card}>
            <FilterRow filter={f} defaultOpen={f.id === fresh} onChange={(next) => edit({ filters: report.filters.map((x) => (x.id === f.id ? next : x)) }, `filter${f.id}${next.test}${next.property}`)} onRemove={() => edit({ filters: report.filters.filter((x) => x.id !== f.id) })} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
        <PartHead title="Breakdown" on={report.breakdown.length > 0}>
          {report.breakdown.length < 3 && (
            <PickButton items={propertyItems(scope).filter((p) => !report.breakdown.includes(p.value))} noun="properties" aria-label="Add a breakdown" onPick={(name) => edit({ breakdown: [...report.breakdown, name], picked: undefined })} className={plusButton}>
              <PlusIcon play="none" className="size-4" />
            </PickButton>
          )}
        </PartHead>
        {report.breakdown.map((name, i) => {
          const property = propertyOf(scope, name)
          return (
            <div key={name} className={cn(card, "flex h-[42px] items-center gap-1.5 px-2.5")}>
              <PropertyMark type={property.type} />
              <PickButton items={propertyItems(scope).filter((p) => p.value === name || !report.breakdown.includes(p.value))} picked={name} noun="properties" onPick={(next) => edit({ breakdown: report.breakdown.map((b) => (b === name ? next : b)), picked: undefined })} className={cn(word, "flex-1 text-[13px]")}>
                <span className="truncate">{property.label}</span>
              </PickButton>
              {i > 0 && <button type="button" aria-label={`Move ${property.label} up`} onClick={() => edit({ breakdown: moved(report.breakdown, i, -1), picked: undefined })} className={cn(quiet, "size-6 text-ink-3 hover:text-ink")}><ArrowUpIcon play="none" className="size-3.5" /></button>}
              <button type="button" aria-label={`Remove the breakdown by ${property.label}`} onClick={() => edit({ breakdown: report.breakdown.filter((b) => b !== name), picked: undefined })} className={cn(quiet, "size-6 text-ink-3 hover:text-ink")}><XIcon play="none" className="size-3.5" /></button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** How it is drawn. */
function ChartTab({ report, edit, lines }: { report: AnalyticsReport; edit: Edit; lines: Drawn[] }) {
  const time = report.kind === "insights" && ["line", "area", "column", "stack"].includes(report.chart)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-7 px-[17px] pt-[26px] pb-10 max-md:px-4">
      <div className="grid gap-1">
        <PartHead title="Axis and words" on />
        {time && !(report.chart === "area" || report.chart === "stack") && <SwitchRow label="Log scale" hint="For small and big numbers together" on={!!report.log} onChange={(log) => edit({ log })} />}
        {time && <SwitchRow label="Numbers on the chart" on={!!report.labels} onChange={(labels) => edit({ labels })} />}
        <SwitchRow label="Names over the chart" on={report.legend !== false} onChange={(legend) => edit({ legend })} />
      </div>
      {lines.length > 0 && (
        <div className="grid gap-1">
          <PartHead title="Colours" on={lines.length > 0}>
            {report.colours && <button type="button" onClick={() => edit({ colours: undefined })} className={cn(word, "font-normal text-ink-2")}>Put back</button>}
          </PartHead>
          {lines.map((line) => (
            <Popover key={line.key}>
              <PopoverTrigger className="flex h-9 items-center gap-2.5 rounded-[5px] px-3 text-[13px] font-medium focus-ring hover:bg-(--tint) data-[state=open]:bg-(--tint) max-md:h-11">
                <Swatch slot={line.slot} className="size-4 rounded-[4px]" />
                <span className="truncate">{line.name}</span>
              </PopoverTrigger>
              <PopoverContent align="end" aria-label={`Colour of ${line.name}`} className={cn(look, pop, "flex w-auto gap-1.5")} data-density="comfortable">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => (
                  <button key={slot} type="button" aria-label={`Colour ${slot}`} aria-pressed={line.slot === slot} onClick={() => edit({ colours: { ...report.colours, [line.key]: slot } })} className={cn("size-7 rounded-[6px] ring-offset-2 ring-offset-raised focus-ring aria-pressed:ring-2 aria-pressed:ring-ink max-md:size-9")} style={{ background: colour(slot) }} />
                ))}
              </PopoverContent>
            </Popover>
          ))}
        </div>
      )}
    </div>
  )
}

/** The form for a note: the day, the words and a tag. */
function NoteForm({ note, tags, onSave, onCancel }: { note: { date: string; text?: string; tag?: string | null }; tags: string[]; onSave: (note: { date: string; text: string; tag?: string }) => Promise<string | void>; onCancel: () => void }) {
  const [date, setDate] = React.useState(note.date)
  const [text, setText] = React.useState(note.text ?? "")
  const [tag, setTag] = React.useState(note.tag ?? "")
  const [state, setState] = React.useState<{ busy?: boolean; error?: string }>({})
  const id = React.useId()
  return (
    <form
      className="grid gap-2.5"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!text.trim()) return setState({ error: "Write what happened first." })
        setState({ busy: true })
        const error = await onSave({ date, text: text.trim(), tag: tag.trim() || undefined })
        if (error) setState({ error })
      }}
    >
      <label className="flex items-center gap-2 text-[12.5px] font-medium">
        <span className="shrink-0 text-ink-2">On</span>
        <input type="date" required value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className={cn(field, "dark:[color-scheme:dark]")} />
      </label>
      <textarea autoFocus rows={3} aria-label="What happened" aria-invalid={state.error ? true : undefined} aria-describedby={state.error ? `${id}error` : undefined} placeholder="What happened?" value={text} onChange={(e) => setText(e.target.value)} className={cn(field, "h-auto resize-none py-2 leading-5 max-md:h-auto")} />
      <input aria-label="Tag" placeholder="Tag, if you want" list={`${id}tags`} value={tag} onChange={(e) => setTag(e.target.value)} className={field} />
      <datalist id={`${id}tags`}>{tags.map((t) => <option key={t} value={t} />)}</datalist>
      {state.error && <p id={`${id}error`} role="alert" className="text-[12.5px] text-danger-ink">{state.error}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={button}>Cancel</button>
        <button type="submit" disabled={state.busy} className={strong}>{state.busy ? <Spinner className="size-4" /> : "Save"}</button>
      </div>
    </form>
  )
}
type NoteActions = { add?: (note: { date: string; text: string; tag?: string }) => Promise<string | void>; change?: (id: string, note: Partial<AnalyticsNote>) => Promise<string | void>; remove?: (id: string) => void }
/** Every note, the ones in the time on screen first. */
function NotesTab({ notes, from, to, today, actions, people }: { notes: AnalyticsNote[]; from: number; to: number; today: string; actions: NoteActions; people: AnalyticsPerson[] }) {
  const [open, setOpen] = React.useState<string>()
  const [tag, setTag] = React.useState("")
  const tags = [...new Set(notes.flatMap((n) => n.tag ?? []))].sort()
  const shown = notes.filter((n) => !tag || n.tag === tag).sort((a, b) => b.date.localeCompare(a.date))
  const parts = [
    { title: "On this chart", list: shown.filter((n) => toMs(n.date) >= from && toMs(n.date) < to) },
    { title: "At other times", list: shown.filter((n) => toMs(n.date) < from || toMs(n.date) >= to) },
  ]
  return (
    <div className="grid content-start gap-6 px-[17px] pt-[26px] pb-10 max-md:px-4">
      <div className="flex items-center gap-2 ps-3">
        {tags.length > 1 && <Choose label="Tag" value={tag} options={[{ value: "", label: "All tags" }, ...tags.map((t) => ({ value: t, label: t }))]} onChange={setTag} className={cn(button, "px-2.5")} />}
        {actions.add && open !== "new" && (
          <button type="button" onClick={() => setOpen("new")} className={cn(button, "ms-auto")}>
            <PlusIcon play="none" className="size-4" />
            Add a note
          </button>
        )}
      </div>
      {open === "new" && actions.add && (
        <div className={cn(card, "p-3")}>
          <NoteForm
            note={{ date: today }}
            tags={tags}
            onCancel={() => setOpen(undefined)}
            onSave={async (note) => {
              const error = await actions.add!(note)
              if (!error) setOpen(undefined)
              return error
            }}
          />
        </div>
      )}
      {!notes.length && open !== "new" && <p className="px-3 text-[13px] leading-5 text-ink-2">A note says what happened on a day, such as a release. It shows under every chart of that time.</p>}
      {parts.map(
        ({ title, list }) =>
          list.length > 0 && (
            <section key={title} className="grid gap-2">
              <PartHead title={title} on />
              {list.map((n) =>
                open === n.id && actions.change ? (
                  <div key={n.id} className={cn(card, "p-3")}>
                    <NoteForm
                      note={n}
                      tags={tags}
                      onCancel={() => setOpen(undefined)}
                      onSave={async (note) => {
                        const error = await actions.change!(n.id, note)
                        if (!error) setOpen(undefined)
                        return error
                      }}
                    />
                  </div>
                ) : (
                  <article key={n.id} className={cn(card, "group/note relative px-3 py-2.5 text-[13px]")}>
                    <p className="pe-14 font-medium">{n.text}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-ink-2">
                      <time dateTime={n.date}>{longDay(toMs(n.date))}</time>
                      {n.tag && <span className="rounded-full bg-(--tint) px-2 text-(--violet)">{n.tag}</span>}
                      {n.by && people.find((p) => p.id === n.by)?.name}
                    </p>
                    <span className="absolute end-1.5 top-1.5 flex opacity-0 group-focus-within/note:opacity-100 group-hover/note:opacity-100 max-md:opacity-100">
                      {actions.change && <button type="button" aria-label={`Change the note ${n.text}`} onClick={() => setOpen(n.id)} className={cn(quiet, "max-md:size-9")}><PencilIcon play="none" className="size-4" /></button>}
                      {actions.remove && <button type="button" aria-label={`Delete the note ${n.text}`} onClick={() => actions.remove!(n.id)} className={cn(quiet, "max-md:size-9")}><TrashIcon play="none" className="size-4" /></button>}
                    </span>
                  </article>
                )
              )}
            </section>
          )
      )}
    </div>
  )
}

/* From a report to what is drawn. */
const isTime = (chart: ReportChart) => chart === "line" || chart === "area" || chart === "column" || chart === "stack"
/** Only what changes the answer, so a new colour asks nothing again. */
const questionOf = ({ id, name, kind, metrics, funnel, retention, filters, breakdown, range, unit, compare, without, chart }: AnalyticsReport): AnalyticsReport => ({ id, name, kind, metrics: metrics.map((m) => ({ ...m, name: undefined, hidden: undefined })), funnel: { ...funnel, show: undefined }, retention: { ...retention, show: undefined, at: undefined }, filters: filters.filter(isReady), breakdown, range, unit, compare, without, chart: isTime(chart) ? "line" : "bar" })

/** The answer to a report: worked out here, or by the app when it has onQuery. */
function useAnswer(report: AnalyticsReport) {
  const { data, onQuery } = useScope()
  const key = JSON.stringify(questionOf(report))
  const asks = !!onQuery
  const own = React.useMemo(() => (asks ? undefined : answerReport(data, JSON.parse(key) as AnalyticsReport)), [asks, data, key])
  const [got, setGot] = React.useState<{ key: string; shape: string; answer?: ReportAnswer; error?: string }>()
  const [again, setAgain] = React.useState(0)
  const ask = React.useRef(onQuery)
  React.useLayoutEffect(() => {
    ask.current = onQuery
  })
  const turn = `${key}${again}`
  /* The answer before this one stays, dimmed, as long as it has the same metrics and rows. */
  const shape = JSON.stringify([report.kind, report.metrics.map((m) => m.id), report.funnel.steps.map((step) => step.id), report.breakdown])
  React.useEffect(() => {
    if (!asks) return
    let live = true
    void attempt(() => ask.current!(JSON.parse(key) as AnalyticsReport), "The numbers did not load.").then((result) => {
      if (!live) return
      setGot((old) => (result.ok ? { key: turn, shape, answer: result.value as ReportAnswer } : { key: turn, shape, answer: old?.shape === shape ? old.answer : undefined, error: result.message }))
    })
    return () => {
      live = false
    }
  }, [asks, key, turn, shape])
  const answer = own ?? (got?.shape === shape ? got.answer : undefined)
  return {
    answer: answer?.kind === report.kind ? answer : undefined,
    busy: asks && got?.key !== turn,
    error: asks && got?.key === turn ? got.error : undefined,
    retry: () => setAgain((n) => n + 1),
  }
}

/** A colour for each line. It keeps it while other lines come and go. */
function useSlots(keys: string[], own: Record<string, number> = {}) {
  const [slots, setSlots] = React.useState<Record<string, number>>({})
  const taken = new Set(Object.values(own))
  let next = slots
  for (const key of keys) {
    if (own[key]) continue
    if (next[key] && !taken.has(next[key])) {
      taken.add(next[key])
      continue
    }
    let slot = 1
    while (taken.has(slot)) slot++
    taken.add(slot)
    next = { ...next, [key]: slot }
  }
  if (next !== slots) setSlots(next)
  return (key: string) => own[key] ?? next[key] ?? 0
}

const DRAWN = 8
/** Every line of the answer, and which of them are on the chart. */
function useLines(report: AnalyticsReport, answer: ReportAnswer | undefined) {
  const scope = useScope()
  const base = React.useMemo((): Omit<Drawn, "slot">[] => {
    if (!answer) return []
    if (answer.kind === "funnel") return answer.groups.map((g) => ({ key: g.key, name: g.parts.join(", ") || "Everyone", metric: 0, parts: g.parts, values: g.trend, total: g.counts[0] ? (g.counts.at(-1) ?? 0) / g.counts[0] : 0, format: share }))
    if (answer.kind === "retention") return answer.groups.map((g) => ({ key: g.key, name: g.parts.join(", ") || "Everyone", metric: 0, parts: g.parts, values: g.rate, total: g.size, format: share }))
    const many = report.metrics.length > 1
    return answer.series.flatMap((s) => {
      const metric = report.metrics[s.metric]
      if (!metric || metric.hidden) return []
      const words = s.parts.join(", ") || metricWord(scope, metric)
      const prefix = metric.property && metric.formula === undefined ? propertyOf(scope, metric.property).prefix : ""
      return { ...s, name: many ? `${letter(s.metric)}. ${words}` : words, format: plain(prefix) }
    })
  }, [answer, report.metrics, scope])
  const metrics = new Set(base.map((l) => l.metric)).size || 1
  const most = report.kind === "funnel" ? 4 : Math.max(1, Math.floor(DRAWN / metrics))
  const top = base.filter((line) => base.filter((l) => l.metric === line.metric).indexOf(line) < most).map((l) => l.key)
  const on = new Set(report.picked ?? top)
  const slotOf = useSlots([...top, ...base.map((l) => l.key).filter((k) => !top.includes(k))], report.colours)
  const lines: Drawn[] = base.map((line) => ({ ...line, slot: slotOf(line.key) }))
  return { lines, shown: lines.filter((l) => on.has(l.key)) }
}
const stepWord = (unit: "day" | "week" | "month", n: number) => (n ? `${TIMES[unit]} ${n}` : `< 1 ${unit}`)

function Blank({ title, children, tall }: { title: string; children?: React.ReactNode; tall: number }) {
  return (
    <div className="grid place-content-center justify-items-center gap-2 px-6 text-center text-[13px] text-ink-2" style={{ minHeight: tall }}>
      <p className="text-[14px] font-semibold text-ink">{title}</p>
      {children}
    </div>
  )
}
/** Grey shapes where the chart will be. */
function ChartWait({ tall }: { tall: number }) {
  return (
    <div role="status" aria-label="Loading the numbers" className="flex items-end gap-[1.5%] overflow-hidden px-1" style={{ height: tall }}>
      {[42, 55, 48, 70, 62, 30, 34, 66, 74, 61, 80, 72, 38, 45, 84, 78, 69, 88].map((h, i) => <span key={i} className="flex-1 animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-t-[3px] bg-fill" style={{ height: `${h}%`, animationDelay: `${i * 40}ms` }} />)}
    </div>
  )
}

type DrawingProps = {
  report: AnalyticsReport
  answer: ReportAnswer | undefined
  lines: Drawn[]
  shown: Drawn[]
  tall: number
  small?: boolean
  notes: AnalyticsNote[]
  onToggle?: (key: string) => void
  onReset?: () => void
  onPick?: TimeChartProps["onPick"]
  onZoom?: TimeChartProps["onZoom"]
  onMark?: (mark: ChartMark) => void
}
/** The chart of a report, on its page and on a board. */
function Drawing({ report, answer, lines, shown, tall, small, notes, onToggle, onReset, onPick, onZoom, onMark }: DrawingProps) {
  const scope = useScope()
  const box = React.useRef<HTMLDivElement>(null)
  const wide = useWide(box)
  const buckets = React.useMemo(() => bucketsOf(report, scope.data.now), [report, scope.data.now])
  const xs = React.useMemo(() => {
    if (!answer) return []
    if (answer.kind === "retention" && report.retention.show !== "trend") return (answer.groups[0]?.rate ?? []).map((_, n) => ({ short: stepWord(report.retention.unit, n), long: n ? `${TIMES[report.retention.unit]} ${n}` : `Within the first ${report.retention.unit}` }))
    const list = answer.kind === "retention" ? [...new Set(answer.groups.flatMap((g) => g.rows.map((r) => r.date)))].sort() : answer.buckets
    const unit = answer.kind === "retention" ? report.retention.unit : buckets.unit
    return list.map((iso) => ({ short: bucketShort(toMs(iso), unit, buckets.to - buckets.from > 2 * DAY), long: bucketLong(toMs(iso), unit), iso }))
  }, [answer, report, buckets])
  const marks = React.useMemo(() => {
    if (!answer || answer.kind === "retention") return []
    const list = new Map<number, AnalyticsNote[]>()
    for (const n of notes) {
      const day = toMs(n.date)
      const i = lastStart(buckets.starts, day + (buckets.unit === "hour" ? 0 : DAY - 1))
            /* Where the drawn answer has that day. It can be the answer before this one, while a new one is on its way. */
      const spot = i < 0 ? -1 : answer.buckets.indexOf(toIso(buckets.starts[i]))
      if (spot >= 0 && day + DAY > buckets.from && day < buckets.stop(buckets.starts[i])) list.set(spot, [...(list.get(spot) ?? []), n])
    }
    return [...list].map(([at, items]) => ({ at, items })).sort((a, b) => a.at - b.at)
  }, [answer, notes, buckets])

  if (!answer) return null
  const full = TOP + tall + 22
  const names = report.metrics.map((m, i) => ({ name: report.metrics.length > 1 ? `${letter(i)}. ${metricWord(scope, m)}` : metricWord(scope, m), format: lines.find((l) => l.metric === i)?.format ?? plain(), total: sumOf(report, answer, i) }))
  const nothing = answer.kind === "insights" ? !lines.some((l) => l.total) : answer.kind === "funnel" ? !answer.groups.some((g) => g.counts[0]) : !answer.groups.some((g) => g.size)
  let chart: React.ReactNode
  let hint: ((line: Drawn) => string) | undefined
  if (report.kind === "funnel" && report.funnel.steps.length < 2) chart = <Blank title="A funnel needs two steps" tall={full}><p>Add the steps on the right, in the order they happen.</p></Blank>
  else if (nothing) chart = <Blank title="Nothing in this time matches" tall={full}><p>{report.filters.length ? "Take a filter off, or look at a longer time." : "Look at a longer time, or at another event."}</p></Blank>
  else if (!shown.length)
    chart = (
      <Blank title="Every line is off" tall={full}>
        {onReset && <button type="button" onClick={onReset} className={button}>Show the biggest</button>}
      </Blank>
    )
  else if (answer.kind === "funnel" && report.funnel.show !== "trend") {
    hint = (line) => share(Math.round((line.total ?? 0) * 1000) / 1000)
    chart = <FunnelChart tall={tall - 12} label={report.name} steps={report.funnel.steps.map((s) => eventWord(scope, s.event))} bars={shown.flatMap((line) => answer.groups.filter((g) => g.key === line.key).map((g) => ({ ...g, name: line.name, slot: line.slot })))} />
  } else if (answer.kind !== "insights" || isTime(report.chart)) {
    const trend = answer.kind === "retention" && report.retention.show === "trend"
    const step = Math.min(report.retention.at ?? 1, Math.max(0, (answer.kind === "retention" ? (answer.groups[0]?.rate.length ?? 1) : 1) - 1))
    const drawn = trend ? shown.map((line) => ({ ...line, values: xs.map((x) => ("iso" in x ? (answer.groups.find((g) => g.key === line.key)?.rows.find((r) => r.date === x.iso)?.kept[step] ?? null) : null)) })) : shown
    const curve = answer.kind === "retention" && !trend
    const prefixes = new Set(shown.map((l) => l.format(0)))
    chart = (
      <TimeChart
        mode={answer.kind === "insights" ? (report.chart as TimeChartProps["mode"]) : "line"}
        xs={xs}
        lines={drawn}
        openFrom={curve ? Math.min(...answer.groups.filter((g) => shown.some((l) => l.key === g.key)).map((g) => g.openFrom)) : trend || answer.kind === "retention" || buckets.open < 0 ? -1 : answer.buckets.indexOf(toIso(buckets.starts[buckets.open]))}
        tall={tall}
        log={report.log}
        labels={report.labels}
        percent={answer.kind !== "insights"}
        prefix={prefixes.size === 1 && !prefixes.has("0") ? shown[0].format(0).replace(/[\d.]/g, "") : ""}
        marks={small && !marks.length ? undefined : marks}
        caption={small || answer.kind !== "retention" ? undefined : trend ? `Who came back on ${stepWord(report.retention.unit, step).toLowerCase()}, by the day they began` : `How many ${TIMES[report.retention.unit].toLowerCase()}s later they came back`}
        label={report.name}
        onPick={curve || trend ? undefined : onPick}
        onZoom={curve || trend ? undefined : onZoom}
        onMark={onMark}
      />
    )
  } else if (report.chart === "bar") chart = <div className="pt-2" style={{ minHeight: full }}><BarChart lines={shown} metrics={names} onToggle={onToggle} tall={full} /></div>
  else if (report.chart === "pie") chart = <PieChart lines={shown} metrics={names} tall={full} />
  else if (report.chart === "metric") chart = <div style={{ "--tall": `${full}px` } as React.CSSProperties} className="overflow-y-auto md:h-(--tall)" tabIndex={0} role="group" aria-label="Numbers"><MetricTiles lines={shown} small={small} /></div>
  else chart = <div style={{ height: full }}><InsightsTable report={report} answer={answer} lines={lines} shown={shown} total /></div>
  const legend = report.legend !== false && !nothing && shown.length > 0 && !(report.kind === "insights" && (report.chart === "metric" || report.chart === "table" || report.chart === "bar")) && !(report.kind === "funnel" && report.funnel.steps.length < 2)
  return (
    <div ref={box}>
      <div className={cn(small ? "mb-1" : "min-h-5 max-md:min-h-8")}>{legend && wide > 0 && <Legend lines={shown} room={wide} onToggle={onToggle} hint={hint} />}</div>
      {chart}
    </div>
  )
}
/** The whole of a metric, when the parts can be added up. */
const sumOf = (report: AnalyticsReport, answer: ReportAnswer, i: number) => {
  const metric = report.metrics[i]
  if (answer.kind !== "insights" || !report.breakdown.length || metric.formula !== undefined || (metric.measure !== "total" && metric.measure !== "sum")) return null
  return answer.series.filter((s) => s.metric === i).reduce((sum, s) => sum + (s.total ?? 0), 0)
}

/* The tables under the chart. */
type Sort = { by: string; down: boolean }
function HeadButton({ label, sort, by, onSort, className, note }: { label: string; sort: Sort; by: string; onSort: (sort: Sort) => void; className?: string; note?: number }) {
  const on = sort.by === by
  return (
    <button type="button" onClick={() => onSort({ by, down: on ? !sort.down : by !== "name" })} className={cn("group/head inline-flex max-w-full items-center gap-1.5 rounded-[4px] text-[13px] font-medium text-ink-2 focus-ring hover:text-ink", on && "text-ink", className)}>
      <span className="truncate">{label}</span>
      {note !== undefined && <span className="font-normal text-ink-2">{note}</span>}
      <ArrowDownIcon play="none" className={cn("size-3.5 shrink-0 transition-transform", !on && "opacity-0 group-hover/head:opacity-60 group-focus-visible/head:opacity-60", on && !sort.down && "rotate-180")} />
    </button>
  )
}
const ariaSort = (sort: Sort, by: string) => (sort.by === by ? (sort.down ? "descending" : "ascending") : undefined)
const cellText = cn(mono, "truncate pe-4 text-end text-[12.5px] text-ink")

function InsightsTable({ report, answer, lines, shown, onToggle, total }: { report: AnalyticsReport; answer: InsightsAnswer; lines: Drawn[]; shown: Drawn[]; onToggle?: (key: string) => void; total?: boolean }) {
  const scope = useScope()
  const scroller = React.useRef<HTMLDivElement>(null)
  const wide = useWide(scroller)
  const [first, setFirst] = React.useState(0)
  const [words, setWords] = React.useState("")
  const [sort, setSort] = React.useState<Sort>({ by: "value", down: true })
  const many = new Set(lines.map((l) => l.metric)).size > 1
  const heads = [...(many || !report.breakdown.length ? [{ label: "Metric", of: (l: Drawn) => `${many ? `${letter(l.metric)}. ` : ""}${metricWord(scope, report.metrics[l.metric])}` }] : []), ...report.breakdown.map((name, i) => ({ label: propertyOf(scope, name).label, of: (l: Drawn) => l.parts[i] ?? "" }))]
  const unit = bucketsOf(report, scope.data.now)
  const open = unit.open < 0 ? -1 : answer.buckets.indexOf(toIso(unit.starts[unit.open]))
  /* The day that is not over would pull the average down, so it is left out. */
  const average = (l: Drawn) => {
    const had = (open > 0 ? l.values.slice(0, open) : l.values).filter((v) => v !== null)
    return had.length ? had.reduce((a, b) => a + b, 0) / had.length : null
  }
  const timely = isTime(report.chart) && !total
  const valueOf = (l: Drawn) => (sort.by === "value" ? (timely ? average(l) : l.total) : sort.by === "past" ? (l.pastTotal ?? null) : (l.values[Number(sort.by)] ?? null))
  const found = lines.filter((l) => `${heads.map((h) => h.of(l)).join(" ")}`.toLowerCase().includes(words.trim().toLowerCase()))
  /* Rows that belong together stay together. The groups go in the order of their best row. */
  const order = (rows: Drawn[], depth: number): Drawn[] => {
    const best = (list: Drawn[]) => list.reduce((m, l) => Math.max(m, valueOf(l) ?? -Infinity), -Infinity)
    const groups = new Map<string, Drawn[]>()
    for (const r of rows) groups.set(heads[depth].of(r), [...(groups.get(heads[depth].of(r)) ?? []), r])
    const sorted = [...groups].sort((a, b) => {
      const by = depth === 0 && many && sort.by !== "name" ? a[1][0].metric - b[1][0].metric : sort.by === "name" ? a[0].localeCompare(b[0], "en", { numeric: true }) : best(a[1]) - best(b[1])
      return depth === 0 && many && sort.by !== "name" ? by : sort.down ? -by : by
    })
    return sorted.flatMap(([, list]) => (depth === heads.length - 1 ? list : order(list, depth + 1)))
  }
  const rows = order(found, 0)
  const spans = (row: number, depth: number) => {
    const same = (a: Drawn, b: Drawn) => heads.slice(0, depth + 1).every((h) => h.of(a) === h.of(b))
    if (row && same(rows[row], rows[row - 1])) return 0
    let n = 1
    while (rows[row + n] && same(rows[row], rows[row + n])) n++
    return n
  }
  const COLUMN = 110
  const lead = wide > 640 ? 200 : Math.round(Math.max(96, Math.min(150, (wide - COLUMN - 28) / heads.length)))
  const past = lines.some((l) => l.pastTotal !== undefined)
  const buckets = timely ? answer.buckets : []
  const from = Math.max(0, Math.min(first, buckets.length - 1))
  const seen = buckets.slice(from, from + Math.ceil(Math.max(wide, 400) / COLUMN) + 8)
  const stick = wide > 640
  const start = (i: number) => (stick ? { insetInlineStart: i * lead } : undefined)
  const side = cn("bg-page", stick && "sticky z-10")
  const on = new Set(shown.map((l) => l.key))
  const after = buckets.length - from - seen.length
  const fixed = heads.length * lead + COLUMN + 27 + (past ? 178 : 0)
  return (
    <div className="flex h-full min-h-0 flex-col">
      {report.breakdown.length > 0 && !total && (
        <div className="flex shrink-0 items-center gap-2 ps-3 pb-2 max-md:ps-0">
          <label className="flex h-8 w-[300px] min-w-0 items-center gap-2.5 rounded-[6px] bg-fill px-2.5 focus-within:ring-1 focus-within:ring-(--focus) max-md:h-10 max-md:flex-1">
            <SearchIcon play="none" className="size-4 shrink-0 text-ink-2" />
            <input aria-label="Search the table" placeholder="Search" value={words} onChange={(e) => setWords(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-md:text-[16px]" />
          </label>
          <SegmentMenu />
        </div>
      )}
      <div
        ref={scroller}
        role="group"
        aria-label="Table"
        tabIndex={0}
        onScroll={(e) => {
          const next = Math.max(0, Math.floor((Math.abs(e.currentTarget.scrollLeft) - (stick ? 0 : fixed)) / COLUMN / 4) * 4 - 1)
          if (next !== first) setFirst(next)
        }}
        className="min-h-0 flex-1 overflow-auto overscroll-contain focus-ring-inset"
      >
        <table className="table-fixed border-separate border-spacing-0" style={{ width: fixed + buckets.length * COLUMN }}>
          <thead>
            <tr className="h-[41px]">
              {heads.map((h, i) => (
                <th key={h.label + i} scope="col" aria-sort={i === heads.length - 1 ? ariaSort(sort, "name") : undefined} style={{ width: lead, ...start(i) }} className={cn("sticky top-0 z-20 border-b border-line bg-page ps-3 text-start", i === heads.length - 1 && "border-e")}>
                  {i === heads.length - 1 ? <HeadButton label={h.label} note={heads.length > 1 || report.breakdown.length ? new Set(rows.map(h.of)).size : undefined} sort={sort} by="name" onSort={setSort} /> : <span className="text-[13px] font-medium text-ink-2">{h.label} <span className="font-normal">{new Set(rows.map(h.of)).size}</span></span>}
                </th>
              ))}
              <th scope="col" aria-sort={ariaSort(sort, "value")} style={{ width: COLUMN + (past ? 0 : 27), ...start(heads.length) }} className={cn("sticky top-0 z-20 border-b border-line bg-page pe-4 text-end", !past && buckets.length > 0 && "border-e-2")}>
                <HeadButton label={timely ? "Average" : "Value"} sort={sort} by="value" onSort={setSort} className="flex-row-reverse" />
              </th>
              {past && (
                <th scope="col" aria-sort={ariaSort(sort, "past")} style={{ width: 205 }} className={cn("sticky top-0 z-[15] border-b border-line bg-page pe-4 text-end", buckets.length > 0 && "border-e-2")}>
                  <HeadButton label="Before, and change" sort={sort} by="past" onSort={setSort} className="flex-row-reverse" />
                </th>
              )}
              {from > 0 && <th aria-hidden="true" style={{ width: from * COLUMN }} className="sticky top-0 border-b border-line bg-page" />}
              {seen.map((iso, i) => (
                <th key={iso} scope="col" aria-sort={ariaSort(sort, String(from + i))} style={{ width: COLUMN }} className="sticky top-0 z-[15] border-b border-line bg-page pe-4 text-end">
                  <HeadButton label={bucketShort(toMs(iso), unit.unit, unit.to - unit.from > 2 * DAY)} sort={sort} by={String(from + i)} onSort={setSort} className="flex-row-reverse" />
                </th>
              ))}
              {after > 0 && <th aria-hidden="true" style={{ width: after * COLUMN }} className="sticky top-0 border-b border-line bg-page" />}
            </tr>
          </thead>
          <tbody>
            {rows.map((line, r) => (
              <tr key={line.key} className="group/row h-[37px]">
                {heads.map((h, i) => {
                  const last = i === heads.length - 1
                  const size = last ? 1 : spans(r, i)
                  if (!size) return null
                  return last ? (
                    <th key={i} scope="row" style={start(i)} className={cn(side, "border-e border-b border-line-soft border-e-line ps-3 pe-2 text-start font-normal")}>
                      <span className="flex items-center gap-2.5 text-[13px]">
                        <SeriesMark line={line} on={on.has(line.key)} manual={!!report.picked} onToggle={onToggle} />
                        <span className={cn("truncate", !on.has(line.key) && "text-ink-2")} title={h.of(line)}>{h.of(line)}</span>
                      </span>
                    </th>
                  ) : (
                    <th key={i} scope="rowgroup" rowSpan={size} style={start(i)} className={cn(side, "h-px pt-1 pe-[7px] text-start align-top font-normal")}>
                      <span className="block h-full truncate rounded-[4px] bg-fill px-3 pt-[7px] text-[13px] text-ink-2" title={h.of(line)}>{h.of(line)}</span>
                    </th>
                  )
                })}
                <td style={start(heads.length)} className={cn(side, cellText, "border-b border-line-soft", !past && buckets.length > 0 && "border-e-2 border-e-line")}>{line.format(timely ? average(line) : line.total)}</td>
                {past && (
                  <td className={cn(cellText, "border-b border-line-soft", buckets.length > 0 && "border-e-2 border-e-line")}>
                    {line.format(timely ? average({ ...line, values: line.past ?? [] }) : line.pastTotal)}
                    <span className="inline-block min-w-16 text-ink-2">{change(timely ? average(line) : line.total, timely ? average({ ...line, values: line.past ?? [] }) : line.pastTotal)?.text}</span>
                  </td>
                )}
                {from > 0 && <td aria-hidden="true" className="border-b border-line-soft" />}
                {seen.map((iso, i) => <td key={iso} className={cn(cellText, "border-b border-line-soft group-hover/row:bg-fill")}>{line.format(line.values[from + i])}</td>)}
                {after > 0 && <td aria-hidden="true" className="border-b border-line-soft" />}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="sticky start-0 w-full max-w-sm px-3 py-6 text-[13px] text-ink-2">{lines.length ? "No row has that in it." : "There is nothing to list."}</p>}
      </div>
    </div>
  )
}
const SegmentContext = React.createContext<{ picked: boolean; onPick: (manual: boolean) => void } | null>(null)
/** Who chooses the lines: the size of their numbers, or you. */
function SegmentMenu() {
  const state = React.useContext(SegmentContext)
  if (!state) return null
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={button}>
        {state.picked ? "Picked lines" : "Biggest lines"}
        <ChevronDownIcon play="none" className="size-3.5" />
      </DropdownMenuTrigger>
      <MenuList className="w-72">
        {[{ manual: false, label: "Biggest lines", hint: `The ${DRAWN} with the highest numbers are on the chart` }, { manual: true, label: "Picked lines", hint: "The ones you tick are on the chart" }].map((o) => (
          <DropdownMenuItem key={o.label} onSelect={() => state.onPick(o.manual)} className={cn(item, "flex-col items-start gap-0", o.manual === state.picked && itemOn)}>
            {o.label}
            <span className={cn("text-[12px] font-normal", o.manual === state.picked ? "text-brand-ink" : "text-ink-2")}>{o.hint}</span>
          </DropdownMenuItem>
        ))}
      </MenuList>
    </DropdownMenu>
  )
}
/** The square before a row: a dot while the biggest are drawn, a tick when you pick. */
function SeriesMark({ line, on, manual, onToggle }: { line: Drawn; on: boolean; manual: boolean; onToggle?: (key: string) => void }) {
  if (!onToggle) return <Swatch slot={on ? line.slot : 0} className="size-3 rounded-[3px]" />
  if (manual || !on) return <Tick on={on} onChange={() => onToggle(line.key)} tone={colour(line.slot)} label={`${line.name} on the chart`} />
  return (
    <button type="button" aria-label={`Take ${line.name} off the chart`} onClick={() => onToggle(line.key)} className="relative grid size-[18px] shrink-0 place-items-center rounded-[4px] focus-ring after:absolute after:-inset-1.5 max-md:after:-inset-3" style={{ background: colour(line.slot) }}>
      <span className="size-1.5 rounded-full bg-white" />
    </button>
  )
}

function FunnelTable({ report, answer, lines, shown, onToggle }: { report: AnalyticsReport; answer: FunnelAnswer; lines: Drawn[]; shown: Drawn[]; onToggle?: (key: string) => void }) {
  const scope = useScope()
  const on = new Set(shown.map((l) => l.key))
  const title = report.breakdown.map((b) => propertyOf(scope, b).label).join(", ") || "Property"
  return (
    <div role="group" aria-label="Table" tabIndex={0} className="h-full overflow-auto overscroll-contain focus-ring-inset">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="h-9">
            <td colSpan={2} className="border-e-2 border-line" />
            {report.funnel.steps.map((s, i) => (
              <th key={s.id} scope="colgroup" colSpan={i ? 3 : 1} className="border-e border-line px-4 text-start text-[13.5px] font-medium whitespace-nowrap">
                <span className="pe-1.5 text-ink-3">{i + 1}</span>
                {eventWord(scope, s.event)}
              </th>
            ))}
          </tr>
          <tr className="h-9 text-[12.5px] text-ink-2 [&>th]:border-b [&>th]:border-line [&>th]:font-medium">
            <th scope="col" className="min-w-48 border-e ps-3 text-start">{title}</th>
            <th scope="col" className="min-w-28 border-e-2 pe-4 text-end">In the end</th>
            {report.funnel.steps.map((s, i) => (
              <React.Fragment key={s.id}>
                {i > 0 && <th scope="col" className="min-w-24 pe-4 text-end">Time</th>}
                {i > 0 && <th scope="col" className="min-w-24 pe-4 text-end">Share</th>}
                <th scope="col" className="min-w-24 border-e pe-4 text-end">Count</th>
              </React.Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => {
            const g = answer.groups.find((x) => x.key === line.key)!
            return (
              <tr key={line.key} className="h-[37px] [&>*]:border-b [&>*]:border-line-soft">
                <th scope="row" className="border-e border-e-line ps-3 pe-3 text-start font-normal">
                  <span className="flex items-center gap-2.5 text-[13px]">
                    <SeriesMark line={line} on={on.has(line.key)} manual={!!report.picked} onToggle={onToggle} />
                    <span className="truncate">{line.name}</span>
                  </span>
                </th>
                <td className={cn(cellText, "border-e-2 border-e-line")}>{share(line.total)}</td>
                {g.counts.map((n, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <td className={cellText}>{span(g.seconds[i])}</td>}
                    {i > 0 && <td className={cellText}>{share(g.counts[0] ? n / g.counts[0] : 0)}</td>}
                    <td className={cn(cellText, "border-e border-e-line")}>{FULL.format(n)}</td>
                  </React.Fragment>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const heat = (rate: number | null) => (rate === null ? undefined : { background: `rgb(var(--heat) / ${(0.07 + rate * 0.5).toFixed(3)})` })
function RetentionTable({ report, answer, lines, shown, onToggle }: { report: AnalyticsReport; answer: RetentionAnswer; lines: Drawn[]; shown: Drawn[]; onToggle?: (key: string) => void }) {
  const [open, setOpen] = React.useState<string[]>([])
  const unit = report.retention.unit
  const on = new Set(shown.map((l) => l.key))
  const side = "bg-page md:sticky md:start-0 md:z-10"
  const cells = (rates: (number | null)[]) => rates.map((v, n) => <td key={n} style={heat(v)} className={cn(cellText, "border-e border-b border-page text-[12px]")}>{v === null ? "" : share(Math.round(v * 1000) / 1000)}</td>)
  return (
    <div role="group" aria-label="Table" tabIndex={0} className="h-full overflow-auto overscroll-contain focus-ring-inset">
      <table className="border-separate border-spacing-0">
        <thead>
          <tr className="h-[41px] text-[13px] text-ink-2 [&>th]:sticky [&>th]:top-0 [&>th]:border-b [&>th]:border-line [&>th]:bg-page [&>th]:font-medium">
            <th scope="col" className="z-20 min-w-[199px] border-e ps-3 text-start md:start-0">Began</th>
            <th scope="col" className="min-w-[122px] pe-4 text-end">{report.retention.by ? "In all" : "People"}</th>
            {answer.groups[0]?.rate.map((_, n) => <th key={n} scope="col" className="min-w-[91px] pe-4 text-end whitespace-nowrap">{stepWord(unit, n)}</th>)}
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => {
            const g = answer.groups.find((x) => x.key === line.key)!
            const isOpen = open.includes(line.key)
            return (
              <React.Fragment key={line.key}>
                <tr className="h-[34px]">
                  <th scope="row" className={cn(side, "border-e border-b border-line-soft border-e-line ps-3 text-start font-normal")}>
                    <span className="flex items-center gap-2 text-[13px]">
                      <SeriesMark line={line} on={on.has(line.key)} manual={!!report.picked} onToggle={onToggle} />
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpen((list) => (isOpen ? list.filter((k) => k !== line.key) : [...list, line.key]))} className="flex min-w-0 items-center gap-1.5 rounded-[4px] pe-1 focus-ring hover:text-(--violet) max-md:min-h-10">
                        <ChevronDownIcon play="none" className={cn("size-3.5 transition-transform", !isOpen && "-rotate-90")} />
                        <span className="truncate">{line.name}</span>
                      </button>
                    </span>
                  </th>
                  <td className={cn(cellText, "border-b border-page bg-fill")}>{FULL.format(g.size)}</td>
                  {cells(g.rate)}
                </tr>
                {isOpen &&
                  g.rows.map((row) => (
                    <tr key={row.date} className="h-[34px]">
                      <th scope="row" className={cn(side, "border-e border-b border-line-soft border-e-line ps-[66px] text-start text-[13px] font-normal text-ink-2")}>{unit === "month" ? say(toMs(row.date), { month: "long", year: "numeric" }) : longDay(toMs(row.date))}</th>
                      <td className={cn(cellText, "border-b border-page bg-fill")}>{FULL.format(row.size)}</td>
                      {cells(row.kept)}
                    </tr>
                  ))}
              </React.Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* The row over a chart. */
const toDate = (day: string) => new Date(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)))
const fromDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

/** The days to look at, as chips, and a calendar for any other. */
function DateBar({ range, onChange, now, plus, defaultOpen }: { range?: ReportRange; onChange: (range: ReportRange | undefined) => void; now: number; /** Adds a chip that leaves each report its own time. */ plus?: boolean; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen ?? false)
  const [first, end] = spanOf(range ?? { last: "30d" }, now)
  const [draft, setDraft] = React.useState({ from: dayOf(first), to: dayOf(end - 1) })
  const custom = range && !("last" in range)
  const roomy = useMedia("(min-width: 768px)", true)
  const chip = "h-full shrink-0 border-e border-line px-3 text-[13px] font-medium whitespace-nowrap text-ink-2 transition-colors duration-(--motion-fast) focus-ring-inset last:rounded-e-[5px] last:border-e-0 hover:text-ink aria-pressed:bg-fill aria-pressed:text-ink data-[state=open]:bg-(--tint-2) data-[state=open]:text-(--violet)"
  const chips = [...LAST.map((l) => ({ ...l, on: !!range && "last" in range && range.last === l.value, pick: (): ReportRange | undefined => ({ last: l.value }) })), ...(plus ? [{ value: "own", label: "Default", long: "The time of each report", on: !range, pick: () => undefined }] : [])]
  /* On a phone the chips scroll, so the one that is on is brought into sight. */
  const row = React.useRef<HTMLDivElement>(null)
  const picked = range && "last" in range ? range.last : range ? "custom" : "own"
  React.useEffect(() => {
    const on = row.current?.querySelector<HTMLElement>("[aria-pressed=true]")
    if (row.current && on) row.current.scrollLeft = on.offsetLeft - (row.current.clientWidth - on.offsetWidth) / 2
  }, [picked])
  return (
    <div ref={row} role="group" aria-label="Time" className={cn("relative flex h-8 max-w-full overflow-x-auto rounded-[5px] border border-line bg-page [scrollbar-width:none] max-md:h-10 max-md:min-w-0", plus ? "max-md:flex-1" : "max-md:w-full")}>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (next) setDraft({ from: dayOf(first), to: dayOf(end - 1) })
        }}
      >
        <PopoverTrigger aria-pressed={!!custom} className={cn(chip, "flex items-center gap-2.5 rounded-s-[5px] ps-3 pe-[13px]")}>
          <CalendarIcon play="none" className="size-[18px]" />
          {custom ? rangeWords(range) : "Custom"}
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={8} aria-label="Choose the days" className={cn(look, pop, "w-auto p-3")} data-density="comfortable">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setOpen(false)
              onChange(draft)
            }}
          >
            <div className="flex items-center gap-2 px-1 text-[12.5px] text-ink-2">
              {(["from", "to"] as const).map((side) => (
                <React.Fragment key={side}>
                  {side === "to" && "to"}
                  <input type="date" required aria-label={side === "from" ? "From" : "To"} value={draft[side]} max={dayOf(now)} onChange={(e) => e.target.value && setDraft({ ...draft, [side]: e.target.value })} className={cn(field, "dark:[color-scheme:dark]")} />
                </React.Fragment>
              ))}
            </div>
            <Calendar
              mode="range"
              numberOfMonths={roomy ? 2 : 1}
              defaultMonth={toDate(`${dayOf(roomy ? monthsBack(toMs(draft.to), 1) : toMs(draft.to)).slice(0, 7)}-01`)}
              today={toDate(dayOf(now))}
              disabled={{ after: toDate(dayOf(now)) }}
              selected={{ from: toDate(draft.from), to: toDate(draft.to) }}
              onSelect={(_, day) => {
                const picked = fromDate(day)
                /* The first press starts a new stretch, the second one ends it. */
                setDraft((d) => (d.from !== d.to || picked < d.from ? { from: picked, to: picked } : { from: d.from, to: picked }))
              }}
            />
            <div className="flex items-center justify-between gap-3 px-1">
              <span className="text-[12.5px] text-ink-2">{sameWord(Math.max(1, Math.round((toMs(draft.to) - toMs(draft.from)) / DAY) + 1), "day")}</span>
              <button type="submit" className={strong}>Apply</button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
      {chips.map((c) => (
        <button key={c.value} type="button" aria-pressed={c.on} aria-label={c.long} onClick={() => onChange(c.pick())} className={chip}>{c.label}</button>
      ))}
    </div>
  )
}

const COMPARES = [
  { value: "period", label: "The time before", word: "the time before" },
  { value: "week", label: "A week earlier", word: "a week earlier" },
  { value: "month", label: "A month earlier", word: "a month earlier" },
  { value: "year", label: "A year earlier", word: "a year earlier" },
] as const

function Toolbar({ report, edit, defaultOpen, onPanel }: { report: AnalyticsReport; edit: Edit; defaultOpen?: VioletAnalyticsOpen; onPanel?: () => void }) {
  const { data } = useScope()
  const { units, unit } = bucketsOf(report, data.now)
  const [charts, setCharts] = React.useState(defaultOpen === "chart-menu")
  const compared = COMPARES.find((c) => c.value === report.compare)
  const without = report.without ?? {}
  const shows: { value: ChartWord | "trend"; mark: ChartWord; label: string; group: number; on: boolean; change: Partial<AnalyticsReport> }[] =
    report.kind === "insights"
      ? CHARTS.map((c) => ({ ...c, mark: c.value, on: c.value === report.chart, change: { chart: c.value } }))
      : report.kind === "funnel"
        ? [
            { value: "steps", mark: "steps", label: "Funnel steps", group: 0, on: report.funnel.show !== "trend", change: { funnel: { ...report.funnel, show: "steps" } } },
            { value: "trend", mark: "line", label: "Conversion over time", group: 0, on: report.funnel.show === "trend", change: { funnel: { ...report.funnel, show: "trend" } } },
          ]
        : [
            { value: "curve", mark: "curve", label: "Retention curve", group: 0, on: report.retention.show !== "trend", change: { retention: { ...report.retention, show: "curve" } } },
            { value: "trend", mark: "line", label: "Retention over time", group: 0, on: report.retention.show === "trend", change: { retention: { ...report.retention, show: "trend" } } },
          ]
  const now = shows.find((s) => s.on)!
  const steps = report.retention.unit === "day" ? [1, 2, 3, 7, 14, 21, 28] : [1, 2, 3, 4, 6, 8, 11]
  return (
    <div className="flex items-start justify-between gap-2 max-md:flex-wrap max-md:justify-start">
      <div className="flex min-w-0 flex-1 flex-wrap gap-y-2 max-md:contents">
        <DateBar range={report.range} now={data.now} defaultOpen={defaultOpen === "dates"} onChange={(range) => range && edit({ range, unit: "last" in range && (range.last === "today" || range.last === "yesterday") ? "hour" : report.unit === "hour" ? "day" : report.unit })} />
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(button, "ms-2 max-md:ms-0", (without.weekends || without.today) && "border-(--violet) text-(--violet) hover:border-(--violet)")}>
            {without.weekends && without.today ? "Without 2" : without.weekends ? "No weekends" : without.today ? "Without today" : "Exclude"}
            <ChevronDownIcon play="none" className="size-3.5" />
          </DropdownMenuTrigger>
          <MenuList>
            {([["weekends", "Weekends"], ["today", "Today, it is not over"]] as const).map(([key, label]) => (
              <DropdownMenuItem key={key} role="menuitemcheckbox" aria-checked={!!without[key]} className={item} onSelect={() => edit({ without: { ...without, [key]: !without[key] } })}>
                <span className="grid size-4 place-items-center">{without[key] && <CheckIcon play="none" className="size-4" />}</span>
                {label}
              </DropdownMenuItem>
            ))}
          </MenuList>
        </DropdownMenu>
        {report.kind !== "retention" && (
          <span className="ms-2 flex max-md:ms-0">
            <DropdownMenu>
              <DropdownMenuTrigger className={cn(button, compared && "rounded-e-none border-e-0")}>
                {compared ? `Compared to ${compared.word}` : "Compare"}
                {!compared && <ChevronDownIcon play="none" className="size-3.5" />}
              </DropdownMenuTrigger>
              <MenuList className="w-52">
                {COMPARES.map((c) => <DropdownMenuItem key={c.value} className={cn(item, report.compare === c.value && itemOn)} onSelect={() => edit({ compare: c.value })}>{c.label}</DropdownMenuItem>)}
              </MenuList>
            </DropdownMenu>
            {compared && (
              <button type="button" aria-label="Stop comparing" onClick={() => edit({ compare: undefined })} className={cn(button, "rounded-s-none border-s-0 px-2")}>
                <XIcon play="none" className="size-3.5" />
              </button>
            )}
          </span>
        )}
      </div>
      <div className="flex shrink-0 gap-[9px] max-md:gap-2">
        {report.kind === "retention" ? (
          report.retention.show === "trend" && <Choose label="Back on" value={String(report.retention.at ?? 1)} options={steps.map((n) => ({ value: String(n), label: stepWord(report.retention.unit, n) }))} onChange={(at) => edit({ retention: { ...report.retention, at: Number(at) } })} className={button} />
        ) : (
          (report.kind === "insights" ? isTime(report.chart) : report.funnel.show === "trend") && <Choose label="Each point is a" value={unit} options={units.map((u) => ({ value: u, label: UNITS[u] }))} onChange={(next) => edit({ unit: next })} className={button} />
        )}
        <DropdownMenu open={charts} onOpenChange={setCharts}>
          <DropdownMenuTrigger aria-label={`Chart: ${now.label}`} className={cn(button, "gap-2")}>
            <ChartMarkIcon chart={now.mark} />
            {now.label}
            <ChevronDownIcon play="none" className="size-3.5" />
          </DropdownMenuTrigger>
          <MenuList align="end">
            {shows.map((s, i) => (
              <React.Fragment key={s.value}>
                {i > 0 && shows[i - 1].group !== s.group && <DropdownMenuSeparator className="mx-0 my-2" />}
                <DropdownMenuItem className={cn(item, "min-h-[41px]", s.on && itemOn)} onSelect={() => edit(s.change)}>
                  <ChartMarkIcon chart={s.mark} />
                  {s.label}
                </DropdownMenuItem>
              </React.Fragment>
            ))}
          </MenuList>
        </DropdownMenu>
        {onPanel && (
          <Hint label="Show the question">
            <button type="button" aria-label="Show the question" onClick={onPanel} className={cn(button, "px-2")}><SlidersIcon play="none" className="size-[18px]" /></button>
          </Hint>
        )}
      </div>
    </div>
  )
}

/* Files. */
function saveFile(name: string, part: BlobPart, type: string) {
  const url = URL.createObjectURL(new Blob([part], { type }))
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
const fileName = (report: AnalyticsReport, end: string) => `${(report.name || "report").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "report"}.${end}`
/** The numbers as rows, the first one with the names. */
function rowsOf(report: AnalyticsReport, answer: ReportAnswer, lines: Drawn[], scope: Scope): (string | number)[][] {
  const by = report.breakdown.map((b) => propertyOf(scope, b).label)
  if (answer.kind === "insights") return [["Metric", ...by, "Total", ...answer.buckets.map((b) => b.replace("T00:00:00", ""))], ...lines.map((l) => [metricWord(scope, report.metrics[l.metric]), ...by.map((_, i) => l.parts[i] ?? ""), l.total ?? "", ...l.values.map((v) => v ?? "")])]
  if (answer.kind === "funnel") return [[...by, "Step", "Count", "Share", "Seconds from the step before"], ...answer.groups.flatMap((g) => g.counts.map((n, i) => [...by.map((_, p) => g.parts[p] ?? ""), eventWord(scope, report.funnel.steps[i].event), n, g.counts[0] ? +(n / g.counts[0]).toFixed(4) : 0, g.seconds[i] ?? ""]))]
  return [[...by, "Began", "Size", ...(answer.groups[0]?.rate ?? []).map((_, n) => stepWord(report.retention.unit, n))], ...answer.groups.flatMap((g) => g.rows.map((r) => [...by.map((_, p) => g.parts[p] ?? ""), r.date, r.size, ...r.kept.map((v) => (v === null ? "" : +v.toFixed(4)))]))]
}
/** A cell that starts like a formula gets a quote, so a spreadsheet does not run it. */
const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => (typeof c === "number" ? c : `"${(/^[=+\-@\t]/.test(c) ? `'${c}` : c).replaceAll('"', '""')}"`)).join(",")).join("\r\n")
/** Draws the chart on screen into a picture, with its name and the names of its lines. */
async function savePicture(box: HTMLElement | null, report: AnalyticsReport, lines: Drawn[]) {
  const svg = box?.querySelector<SVGSVGElement>("svg[width]")
  if (!box || !svg) return false
  const { width, height } = svg.getBoundingClientRect()
  const copy = svg.cloneNode(true) as SVGSVGElement
  const from = [svg, ...svg.querySelectorAll<SVGElement>("*")]
  ;[copy, ...copy.querySelectorAll<SVGElement>("*")].forEach((el, i) => {
    const now = getComputedStyle(from[i])
    for (const name of ["fill", "stroke", "opacity", "fill-opacity", "stroke-width", "stroke-dasharray", "font-family", "font-size", "text-anchor", "stop-color", "stop-opacity", "transform"]) el.style.setProperty(name, now.getPropertyValue(name))
    el.style.animation = "none"
  })
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  copy.style.overflow = "visible"
  const image = new Image()
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  await image.decode()
  const canvas = document.createElement("canvas")
  const top = 72
  canvas.width = (width + 48) * 2
  canvas.height = (height + top + 24) * 2
  const pen = canvas.getContext("2d")!
  const style = getComputedStyle(box)
  pen.scale(2, 2)
  pen.fillStyle = style.getPropertyValue("--page")
  pen.fillRect(0, 0, width + 48, height + top + 24)
  pen.fillStyle = style.getPropertyValue("--ink")
  pen.font = `600 16px ${style.fontFamily}`
  pen.fillText(report.name || "Untitled", 24, 32)
  pen.font = `500 12px ${style.fontFamily}`
  let x = 24
  for (const line of lines) {
    const size = pen.measureText(line.name).width
    if (x + size > width) break
    pen.fillStyle = getComputedStyle(box).getPropertyValue(colour(line.slot).slice(4, -1))
    pen.fillRect(x, 48, 10, 10)
    pen.fillStyle = style.getPropertyValue("--ink-2")
    pen.fillText(line.name, x + 15, 57)
    x += size + 34
  }
  pen.drawImage(image, 24, top, width, height)
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done))
  if (blob) saveFile(fileName(report, "png"), blob, "image/png")
  return !!blob
}

/** Keys that work while nothing is being typed and no menu is open. */
function useKeys(run: (e: KeyboardEvent) => void) {
  const latest = React.useRef(run)
  React.useLayoutEffect(() => {
    latest.current = run
  })
  React.useEffect(() => {
    const press = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (e.defaultPrevented || el?.closest?.("input, textarea, select, [contenteditable=true], [role=dialog], [role=menu], [role=listbox]")) return
      latest.current(e)
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [])
}

/** The bar over every page, 60 high. */
function PageHead({ children, onMenu, className }: { children: React.ReactNode; onMenu: () => void; className?: string }) {
  return (
    <header className={cn("flex h-[61px] shrink-0 items-center gap-3 border-b border-line ps-8 pe-8 max-md:h-[57px] max-md:gap-1 max-md:px-2", className)}>
      <button type="button" aria-label="Open the menu" onClick={onMenu} className={cn(quiet, "-ms-2 size-9 max-md:ms-0 max-md:size-10 min-[1180px]:hidden min-[1180px]:group-data-rail/shell:inline-flex")}><MenuIcon play="none" className="size-[18px]" /></button>
      {children}
    </header>
  )
}
const Slash = () => <span aria-hidden="true" className="px-2 text-ink-3 max-md:hidden">/</span>
const FACES = ["bg-(--face-1) text-(--face-1-ink)", "bg-(--face-2) text-(--face-2-ink)", "bg-(--face-3) text-(--face-3-ink)", "bg-(--face-4) text-(--face-4-ink)", "bg-(--face-5) text-(--face-5-ink)", "bg-(--face-6) text-(--face-6-ink)"]
function Face({ name, className }: { name: string; className?: string }) {
  const n = [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0)
  return <span aria-hidden="true" className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold", FACES[n % FACES.length], className)}>{initials(name)}</span>
}

type LayoutWord = "both" | "chart" | "table"
const LAYOUTS: { value: LayoutWord; label: string; path: string }[] = [
  { value: "both", label: "Chart and table", path: "M2.5 10h15" },
  { value: "chart", label: "Only the chart", path: "M2.5 6h15" },
  { value: "table", label: "Only the table", path: "M2.5 14.5h15" },
]

type ReportPageProps = {
  report: AnalyticsReport
  isNew: boolean
  dirty: boolean
  saving: boolean
  canUndo: boolean
  canRedo: boolean
  edit: Edit
  undo: () => void
  redo: () => void
  onSave?: () => void
  onSaveAs?: () => void
  onClose: () => void
  onDuplicate: () => void
  onDelete?: () => void
  onCopyLink?: () => void
  onAddToBoard?: (board: string) => void
  onBoard?: (id: string) => void
  onUser: (id: string) => void
  onMenu: () => void
  board?: AnalyticsBoard
  boards: AnalyticsBoard[]
  project: string
  people: AnalyticsPerson[]
  notes: AnalyticsNote[]
  noteActions: NoteActions
  defaultOpen?: VioletAnalyticsOpen
}
function ReportPage(props: ReportPageProps) {
  const { report, isNew, dirty, saving, edit, undo, redo, notes, noteActions, defaultOpen } = props
  /* A name only makes sense when it can be saved. */
  const canName = !!(props.onSave || props.onSaveAs)
  const scope = useScope()
  const { answer, busy, error, retry } = useAnswer(report)
  const { lines, shown } = useLines(report, answer)
  const [chosen, setLayout] = React.useState<LayoutWord>("both")
  /* A table does not need a second one under it. */
  const alone = report.kind === "insights" && report.chart === "table"
  const layout = alone ? "table" : chosen
  const [tab, setTab] = React.useState<"query" | "chart" | "notes">(defaultOpen === "annotations" ? "notes" : defaultOpen === "chart" ? "chart" : "query")
  const [panel, setPanel] = React.useState(true)
  const [sheet, setSheet] = React.useState(!!defaultOpen && ["query", "metric", "filter", "chart", "annotations"].includes(defaultOpen))
  const [spot, setSpot] = React.useState<{ index: number; key?: string; x: number; y: number } | null>(null)
  const [noting, setNoting] = React.useState<{ x: number; note: Pick<AnalyticsNote, "date"> & Partial<AnalyticsNote>; list?: AnalyticsNote[] } | null>(null)
  const [who, setWho] = React.useState<{ title: string; people: { id: string; times: number }[] } | null>(null)
  const main = React.useRef<HTMLDivElement>(null)
  const chart = React.useRef<HTMLDivElement>(null)
  const high = useWide(main, "clientHeight")
  const roomy = useMedia("(min-width: 900px)", true)
  const tall = !roomy ? 220 : layout === "chart" ? Math.max(260, high - 236) : Math.max(190, Math.min(460, Math.round(302 + (high - 884) * 0.55)))
  const buckets = bucketsOf(report, scope.data.now)
  const starts = answer && answer.kind !== "retention" ? answer.buckets.map(toMs) : buckets.starts
  const spotAt = spot ? starts[spot.index] : undefined
  const spotLine = spot ? shown.find((l) => l.key === spot.key) : undefined
  const toggle = (key: string) => edit({ picked: shown.some((l) => l.key === key) ? shown.filter((l) => l.key !== key).map((l) => l.key) : [...shown.map((l) => l.key), key] })
  const zoom = (from: number, to: number) => {
    const [start, end] = [dayOf(starts[from]), dayOf(buckets.stop(starts[to]) - 1)]
    edit({ range: { from: start, to: end }, unit: start === end ? "hour" : buckets.unit === "hour" || (from === to && buckets.unit !== "day") ? "day" : buckets.unit })
  }
  useKeys((e) => {
    const layoutKey = { 1: "both", 2: "chart", 3: "table" }[e.key]
    if (layoutKey && !e.metaKey && !e.ctrlKey && !e.altKey) setLayout(layoutKey as LayoutWord)
  })
  const picture = (report.kind === "insights" ? isTime(report.chart) : true) && layout !== "table"
  const lastDay = dayOf(Math.min(scope.data.now, buckets.to - 1))
  const tabs = [
    { value: "query" as const, label: "Query" },
    { value: "chart" as const, label: "Chart" },
    { value: "notes" as const, label: "Annotations" },
  ]
  const question = (
    <div className="flex min-h-0 flex-1 flex-col">
      <div role="tablist" aria-label="The report" className="flex h-[39px] shrink-0 items-end gap-6 border-b border-line ps-3 max-md:gap-3">
        {tabs.map((t, i) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            id={`violet-tab-${t.value}`}
            aria-selected={tab === t.value}
            tabIndex={tab === t.value ? 0 : -1}
            onClick={() => setTab(t.value)}
            onKeyDown={(e) => {
              const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
              if (!by) return
              const next = tabs[(i + by + tabs.length) % tabs.length].value
              setTab(next)
              document.getElementById(`violet-tab-${next}`)?.focus()
            }}
            className={cn("relative h-[39px] text-[13px] font-medium text-ink-2 focus-ring-inset hover:text-ink max-md:px-2", tab === t.value && "text-(--violet) after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-t-[3px] after:bg-(--violet) hover:text-(--violet)")}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === "query" && (
        <div role="radiogroup" aria-label="Kind of report" className="flex h-[46px] shrink-0 bg-page">
          {KINDS.map((k, i) => {
            const on = k.value === report.kind
            const at = KINDS.findIndex((x) => x.value === report.kind)
            return (
              <Hint key={k.value} label={k.label} side="bottom">
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={k.label}
                  tabIndex={on ? 0 : -1}
                  onClick={() => !on && edit({ kind: k.value, picked: undefined, colours: undefined })}
                  onKeyDown={(e) => {
                    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
                    if (!by) return
                    e.preventDefault()
                    edit({ kind: KINDS[(i + by + KINDS.length) % KINDS.length].value, picked: undefined, colours: undefined })
                    ;(e.currentTarget.parentElement?.children[(i + by + KINDS.length) % KINDS.length] as HTMLElement | undefined)?.focus()
                  }}
                  className={cn("grid flex-1 place-items-center focus-ring-inset", on ? "" : "border-b border-line bg-fill text-ink-2 hover:text-ink", !on && i === at + 1 && "rounded-es-[8px] border-s", !on && i === at - 1 && "rounded-ee-[8px] border-e", !on && i > at + 1 && "border-s", !on && i < at - 1 && "border-e")}
                >
                  <KindMark kind={k.value} plain={!on} />
                </button>
              </Hint>
            )
          })}
        </div>
      )}
      <div role="tabpanel" aria-labelledby={`violet-tab-${tab}`} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {tab === "query" ? <QueryTab report={report} edit={edit} defaultOpen={defaultOpen} /> : tab === "chart" ? <ChartTab report={report} edit={edit} lines={shown} /> : <NotesTab notes={notes} from={buckets.from} to={buckets.to} today={lastDay} actions={noteActions} people={props.people} />}
      </div>
    </div>
  )

  return (
    <>
      <PageHead onMenu={props.onMenu}>
        <nav aria-label="Where you are" className="flex min-w-0 flex-1 items-center text-[13px] font-medium">
          <button type="button" onClick={props.onClose} className="shrink-0 rounded-[4px] text-ink-2 focus-ring hover:text-ink max-lg:hidden">{props.project}</button>
          {props.board && (
            <>
              <span className="max-lg:hidden"><Slash /></span>
              <button type="button" onClick={() => props.onBoard?.(props.board!.id)} className="min-w-0 truncate rounded-[4px] text-ink-2 focus-ring hover:text-ink max-md:hidden">{props.board.name}</button>
            </>
          )}
          <Slash />
          <h1 className="flex min-w-0 flex-[0_1_auto]">
            {canName ? <Rename value={report.name} placeholder="Untitled" label="Name of the report" onSave={(name) => name && edit({ name })} className="-ms-1 max-w-[calc(100%+4px)]" /> : <span className="truncate">{report.name || "Untitled"}</span>}
          </h1>
          {canName ? <Rename value={report.description ?? ""} placeholder="+ Say what it is for" label="Description" onSave={(description) => edit({ description: description || undefined })} className="ms-1.5 min-w-20 flex-[0_2_auto] font-normal text-ink-2 max-lg:hidden" /> : report.description && <p className="ms-2.5 min-w-20 flex-[0_2_auto] truncate font-normal text-ink-2 max-lg:hidden">{report.description}</p>}
          {busy && <Spinner className="ms-2 size-3.5 text-ink-2" />}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          {report.by && <span className="me-2 max-md:hidden" title={props.people.find((p) => p.id === report.by)?.name}><Face name={props.people.find((p) => p.id === report.by)?.name ?? "?"} /></span>}
          {props.onCopyLink && !isNew && (
            <Hint label="Copy the link">
              <button type="button" aria-label="Copy the link" onClick={props.onCopyLink} className={cn(quiet, "me-3 max-md:hidden")}><LinkIcon play="none" className="size-4" /></button>
            </Hint>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="More for this report" className={cn(quiet, "me-1")}><MoreIcon play="none" className="size-[18px]" /></DropdownMenuTrigger>
            <MenuList align="end" className="w-56">
              <DropdownMenuItem disabled={!props.canUndo} className={item} onSelect={undo}><UndoIcon play="none" className="size-4" />Undo</DropdownMenuItem>
              <DropdownMenuItem disabled={!props.canRedo} className={item} onSelect={redo}><RedoIcon play="none" className="size-4" />Redo</DropdownMenuItem>
              <DropdownMenuSeparator className="mx-0 my-1.5" />
              {!isNew && <DropdownMenuItem className={item} onSelect={props.onDuplicate}><CopyIcon play="none" className="size-4" />Duplicate</DropdownMenuItem>}
              {props.onAddToBoard && !isNew && props.boards.length > 0 && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className={item}><GridIcon play="none" className="size-4" />Add to a board</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className={cn(look, pop)} data-density="comfortable">
                    {props.boards.map((b) => <DropdownMenuItem key={b.id} disabled={b.cards.some((c) => c.report === report.id)} className={item} onSelect={() => props.onAddToBoard!(b.id)}>{b.name}</DropdownMenuItem>)}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              )}
              {answer && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className={item}><DownloadIcon play="none" className="size-4" />Export</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className={cn(look, pop)} data-density="comfortable">
                    <DropdownMenuItem className={item} onSelect={() => saveFile(fileName(report, "csv"), csv(rowsOf(report, answer, lines, scope)), "text/csv")}>Table as CSV</DropdownMenuItem>
                    <DropdownMenuItem className={item} onSelect={() => void navigator.clipboard.writeText(rowsOf(report, answer, lines, scope).map((r) => r.join("\t")).join("\n")).then(() => toast("The table is copied"), () => toast.error("The table was not copied"))}>Copy the table</DropdownMenuItem>
                    {picture && <DropdownMenuItem className={item} onSelect={() => void savePicture(chart.current, report, shown).then((ok) => ok || toast.error("There is no chart to save"), () => toast.error("The picture was not saved"))}>Chart as PNG</DropdownMenuItem>}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              )}
              {props.onSaveAs && !isNew && <DropdownMenuItem className={cn(item, "min-[1000px]:hidden")} onSelect={props.onSaveAs}><PlusIcon play="none" className="size-4" />Save a copy</DropdownMenuItem>}
              {props.onDelete && !isNew && (
                <>
                  <DropdownMenuSeparator className="mx-0 my-1.5" />
                  <DropdownMenuItem variant="destructive" className={cn(item, "focus:text-danger-ink focus:[&_svg]:text-danger-ink")} onSelect={props.onDelete}><TrashIcon play="none" className="size-4" />Delete</DropdownMenuItem>
                </>
              )}
            </MenuList>
          </DropdownMenu>
          <span aria-hidden="true" className="me-3 h-6 border-s border-line max-md:hidden" />
          <button type="button" onClick={props.onClose} className="me-2 h-8 rounded-[5px] px-3 text-[13px] font-medium focus-ring hover:bg-(--row-over) max-md:hidden">Close</button>
          {props.onSaveAs && !isNew && <button type="button" onClick={props.onSaveAs} className={cn(button, "me-2 max-[999px]:hidden")}>Save a copy</button>}
          {props.onSave && (
            <button type="button" onClick={props.onSave} disabled={!dirty || saving} className={cn(strong, "min-w-24 max-md:min-w-16 max-md:px-3", !dirty && "bg-[color-mix(in_srgb,var(--brand)_16%,var(--page))] text-(--violet)")}>
              {saving ? <Spinner className="size-4" /> : dirty ? "Save" : <><CheckIcon play="none" className="size-4 max-md:hidden" />Saved</>}
            </button>
          )}
        </div>
      </PageHead>
      <div className="flex min-h-0 flex-1">
        <main ref={main} className="relative flex min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain max-[899px]:pb-16">
          {layout !== "table" && (
            <div className="shrink-0 px-8 pt-8 max-md:px-4 max-md:pt-4">
              <Toolbar report={report} edit={edit} defaultOpen={defaultOpen} onPanel={panel ? undefined : () => setPanel(true)} />
              <div ref={chart} aria-busy={busy} className={cn("relative mt-[22px] transition-opacity duration-200 max-md:mt-3", busy && answer && "opacity-50")}>
                {error ? (
                  <div role="alert" className="grid place-content-center justify-items-center gap-3 text-center text-[13px]" style={{ minHeight: TOP + tall + 68 }}>
                    <CircleAlertIcon play="none" className="size-6 text-danger-ink" />
                    <p className="text-[14px] font-semibold">{error}</p>
                    <button type="button" onClick={retry} className={button}>Try again</button>
                  </div>
                ) : answer ? (
                  <Drawing report={report} answer={answer} lines={lines} shown={shown} tall={tall - (report.kind === "retention" ? 18 : 0)} notes={notes} onToggle={toggle} onReset={() => edit({ picked: undefined })} onPick={(index, key, at) => setSpot({ index, key, ...at })} onZoom={buckets.unit === "hour" && buckets.to - buckets.from <= DAY ? undefined : zoom} onMark={(mark) => setNoting({ x: 0, note: mark.items[0], list: mark.items })} />
                ) : (
                  <ChartWait tall={TOP + tall + 68} />
                )}
                <DropdownMenu open={!!spot} onOpenChange={(open) => !open && setSpot(null)}>
                  <DropdownMenuTrigger asChild>
                    <span aria-hidden="true" className="pointer-events-none absolute size-px" style={{ insetInlineStart: spot?.x, top: (spot?.y ?? 0) + 24 }} />
                  </DropdownMenuTrigger>
                  <MenuList align="start" className="w-60" onCloseAutoFocus={(e) => {
                    e.preventDefault()
                    if (!document.querySelector("[role=dialog]")) chart.current?.querySelector<HTMLElement>("[aria-roledescription=chart]")?.focus({ preventScroll: true })
                  }}>
                    <DropdownMenuLabel className="truncate">{spotAt !== undefined && bucketLong(spotAt, buckets.unit)}{spotLine && `, ${spotLine.name}`}</DropdownMenuLabel>
                    {spotAt !== undefined && spotLine && !scope.onQuery && report.kind === "insights" && report.metrics[spotLine.metric]?.formula === undefined && (
                      <DropdownMenuItem className={item} onSelect={() => setWho({ title: `${spotLine.name}, ${bucketLong(spotAt, buckets.unit)}`, people: whoAt(scope.data, report, spotLine, spot!.index) })}><UsersIcon play="none" className="size-4" />See who</DropdownMenuItem>
                    )}
                    {spot && buckets.unit !== "hour" && <DropdownMenuItem className={item} onSelect={() => zoom(spot.index, spot.index)}><SearchIcon play="none" className="size-4" />Zoom in to this {buckets.unit}</DropdownMenuItem>}
                    {spotLine && shown.length > 1 && <DropdownMenuItem className={item} onSelect={() => edit({ picked: [spotLine.key] })}><LayersIcon play="none" className="size-4" />Show only this line</DropdownMenuItem>}
                    {spotAt !== undefined && noteActions.add && <DropdownMenuItem className={item} onSelect={() => setNoting({ x: spot!.x, note: { date: dayOf(Math.max(spotAt, buckets.from)) } })}><PencilIcon play="none" className="size-4" />Add a note</DropdownMenuItem>}
                  </MenuList>
                </DropdownMenu>
              </div>
            </div>
          )}
          {layout === "table" && <div className="shrink-0 px-8 pt-8 pb-3 max-md:px-4 max-md:pt-4"><Toolbar report={report} edit={edit} onPanel={panel ? undefined : () => setPanel(true)} /></div>}
          <div className={cn("relative flex h-[38px] shrink-0 items-center justify-center max-md:mt-2", alone && "hidden")}>
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-line" />
            <div role="radiogroup" aria-label="What to show" className="relative flex h-8 rounded-[5px] border border-line bg-page max-md:h-10">
              {LAYOUTS.map((l, i) => (
                <Hint key={l.value} label={l.label} keys={String(i + 1)}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={layout === l.value}
                    aria-label={l.label}
                    tabIndex={layout === l.value ? 0 : -1}
                    onClick={() => setLayout(l.value)}
                    onKeyDown={(e) => {
                      const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
                      if (!by) return
                      setLayout(LAYOUTS[(i + by + 3) % 3].value)
                      ;(e.currentTarget.parentElement?.children[(i + by + 3) % 3] as HTMLElement | undefined)?.focus()
                    }}
                    className={cn("grid w-[33px] place-items-center border-line text-ink-3 focus-ring-inset not-last:border-e hover:text-ink max-md:w-12", layout === l.value && "bg-fill text-ink")}
                  >
                    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinejoin="round" aria-hidden="true"><path d={`M4 3h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 16 17H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 3z${l.path}`} /></svg>
                  </button>
                </Hint>
              ))}
            </div>
          </div>
          {layout !== "chart" && (
            <div className={cn("min-h-[260px] flex-1 overflow-hidden ps-8 pt-4 max-md:px-4", report.kind === "insights" && report.breakdown.length > 0 && "pt-3")}>
              {answer && lines.length > 0 ? (
                <SegmentContext.Provider value={{ picked: !!report.picked, onPick: (manual) => edit({ picked: manual ? shown.map((l) => l.key) : undefined }) }}>
                  {answer.kind === "insights" ? <InsightsTable report={report} answer={answer} lines={lines} shown={shown} onToggle={toggle} /> : answer.kind === "funnel" ? <FunnelTable report={report} answer={answer} lines={lines} shown={shown} onToggle={toggle} /> : <RetentionTable report={report} answer={answer} lines={lines} shown={shown} onToggle={toggle} />}
                </SegmentContext.Provider>
              ) : error && layout === "table" ? (
                <Blank title={error} tall={260}><button type="button" onClick={retry} className={button}>Try again</button></Blank>
              ) : (
                !answer && !error && <div aria-hidden="true" className="grid gap-3 pe-8 pt-3">{[0, 1, 2, 3].map((i) => <span key={i} className="h-5 animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-[4px] bg-fill" />)}</div>
              )}
            </div>
          )}
        </main>
        {roomy && panel && (
          <aside aria-label="Question" className="flex w-[330px] shrink-0 flex-col border-s border-line bg-page max-[899px]:hidden">
            {question}
            <div className="flex h-[41px] shrink-0 items-center border-t border-line px-[7px]">
              <Hint label="Hide the question" side="top">
                <button type="button" aria-label="Hide the question" onClick={() => setPanel(false)} className={quiet}>
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 8h8.5M7.5 5l3 3-3 3M14 3v10" /></svg>
                </button>
              </Hint>
            </div>
          </aside>
        )}
        {!roomy && (
          <>
            <div className="absolute inset-x-0 bottom-0 z-30 flex h-16 items-center gap-2 border-t border-line bg-page px-4 min-[900px]:hidden">
              <button type="button" onClick={() => (setTab("query"), setSheet(true))} className={cn(strong, "h-11 flex-1")}><SlidersIcon play="none" className="size-4" />Change the question</button>
              <button type="button" aria-label="Annotations" onClick={() => (setTab("notes"), setSheet(true))} className={cn(button, "h-11 w-12 px-0")}><PencilIcon play="none" className="size-4" /></button>
            </div>
            <Sheet open={sheet} onOpenChange={setSheet}>
              <SheetContent side="bottom" className={cn(look, "flex h-[88svh] flex-col gap-0 rounded-t-[14px] bg-page p-0 pt-2 text-ink")} data-density="comfortable">
                <SheetTitle className="sr-only">The question of the report</SheetTitle>
                <SheetDescription className="sr-only">The chart changes with it.</SheetDescription>
                {question}
              </SheetContent>
            </Sheet>
          </>
        )}
      </div>
      <Dialog open={!!noting} onOpenChange={(open) => !open && setNoting(null)}>
        <DialogContent
          onOpenAutoFocus={(e) => {
            const box = (e.currentTarget as HTMLElement).querySelector("textarea")
            if (!box) return
            e.preventDefault()
            box.focus()
          }} className={cn(look, "gap-4 rounded-[10px] bg-raised p-5 text-ink sm:max-w-[380px]")} data-density="comfortable">
          <DialogTitle className="text-[15px]">{noting?.list ? (noting.list.length > 1 ? `${noting.list.length} notes` : "Note") : "Add a note"}</DialogTitle>
          <DialogDescription className="sr-only">Something that happened on this day.</DialogDescription>
          {noting?.list ? (
            <ul className="grid gap-3">
              {noting.list.map((n) => (
                <li key={n.id} className="text-[13px]">
                  <p className="font-medium">{n.text}</p>
                  <p className="mt-0.5 text-[12.5px] text-ink-2">{longDay(toMs(n.date))}{n.tag && `, ${n.tag}`}{n.by && `, ${props.people.find((p) => p.id === n.by)?.name ?? ""}`}</p>
                  <span className="mt-2 flex gap-2">
                    {noteActions.change && <button type="button" onClick={() => setNoting({ x: 0, note: n })} className={button}>Change</button>}
                    {noteActions.remove && <button type="button" onClick={() => (noteActions.remove!(n.id), setNoting(null))} className={button}>Delete</button>}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            noting && (
              <NoteForm
                note={noting.note}
                tags={[...new Set(notes.flatMap((n) => n.tag ?? []))]}
                onCancel={() => setNoting(null)}
                onSave={async (note) => {
                  const error = await (noting.note.id ? noteActions.change!(noting.note.id, note) : noteActions.add!(note))
                  if (!error) setNoting(null)
                  return error
                }}
              />
            )
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={!!who} onOpenChange={(open) => !open && setWho(null)}>
        <DialogContent className={cn(look, "max-h-[70svh] gap-3 rounded-[10px] bg-raised p-5 text-ink sm:max-w-[440px]")} data-density="comfortable">
          <DialogTitle className="text-[15px]">{sameWord(who?.people.length ?? 0, "person", "people")}</DialogTitle>
          <DialogDescription className="text-[12.5px] text-ink-2">{who?.title}</DialogDescription>
          <ul className="-mx-2 min-h-0 flex-1 overflow-y-auto">
            {who?.people.map((p) => {
              const user = scope.data.users.get(p.id)
              return (
                <li key={p.id}>
                  <button type="button" onClick={() => (setWho(null), props.onUser(p.id))} className="flex min-h-11 w-full items-center gap-3 rounded-[6px] px-2 text-start text-[13px] focus-ring-inset hover:bg-(--tint)">
                    <Face name={user?.name ?? p.id} className="size-7" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{user?.name ?? p.id}</span>
                      {user?.email && <span className="block truncate text-[12px] text-ink-2">{user.email}</span>}
                    </span>
                    <span className="text-[12px] text-ink-2">{sameWord(p.times, "time")}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  )
}

/** What a report is about, in a few words. */
function reportWords(report: AnalyticsReport, range: ReportRange) {
  const what = report.kind === "funnel" ? `${sameWord(report.funnel.steps.length, "step")} funnel` : report.kind === "retention" ? "Retention" : CHARTS.find((c) => c.value === report.chart)!.label
  return `${what}, ${rangeWords(range).replace(/^(Last|Today|Yesterday)/, (w) => w.toLowerCase())}`
}

/** A report on a board. It works out its own numbers. */
const ReportCard = React.memo(function ReportCard({ report, tall, notes, range, filters, onOpen }: { report: AnalyticsReport; tall: number; notes: AnalyticsNote[]; range?: ReportRange; filters: ReportFilter[]; onOpen: (id: string) => void }) {
  const asked = React.useMemo(() => ({ ...report, range: range ?? report.range, filters: filters.length ? [...report.filters, ...filters] : report.filters }), [report, range, filters])
  const { answer, busy, error, retry } = useAnswer(asked)
  const { lines, shown } = useLines(asked, answer)
  return (
    <>
      <header className="border-b border-line-soft px-4 pt-3 pb-2.5 pe-16 max-md:pe-24">
        <h2 className="flex items-center gap-2.5 text-[14px] font-semibold">
          <KindMark kind={report.kind} className="size-[17px]" />
          <button type="button" onClick={() => onOpen(report.id)} className="truncate rounded-[4px] focus-ring hover:text-(--violet)">{report.name}</button>
        </h2>
        <p className="mt-0.5 truncate text-[12.5px] text-ink-2">
          {reportWords(report, asked.range)}
          {report.description && ` • ${report.description}`}
        </p>
      </header>
      <div className={cn("px-3 pt-2.5 pb-2 transition-opacity duration-200", busy && answer && "opacity-50")}>
        {error ? (
          <div role="alert" className="grid place-content-center justify-items-center gap-2 text-[13px]" style={{ height: tall + 50 }}>
            <p className="font-medium">{error}</p>
            <button type="button" onClick={retry} className={button}>Try again</button>
          </div>
        ) : answer ? (
          <Drawing report={asked} answer={answer} lines={lines} shown={shown} tall={tall} small notes={notes} />
        ) : (
          <ChartWait tall={tall + 50} />
        )}
      </div>
    </>
  )
})

type BoardPageProps = {
  board: AnalyticsBoard
  reports: AnalyticsReport[]
  notes: AnalyticsNote[]
  project: string
  onOpen: (id: string) => void
  onHome: () => void
  onMenu: () => void
  onChange?: (change: Partial<AnalyticsBoard>, keep?: boolean) => void
  onDelete?: () => void
  onCopyLink?: () => void
  onNewReport?: (kind: ReportKind) => void
  onUndo?: () => void
}
/*
 * Cards in 12 columns. The handle moves a card: drag it, or press the arrow
 * keys on it. The corner makes it wider and taller, and so do Shift and the
 * arrow keys on the handle.
 */
function BoardPage({ board, reports, notes, project, onOpen, onHome, onMenu, onChange, onDelete, onCopyLink, onNewReport, onUndo }: BoardPageProps) {
  const scope = useScope()
  const [range, setRange] = React.useState<ReportRange>()
  const [filters, setFilters] = React.useState<ReportFilter[]>([])
  const [fresh, setFresh] = React.useState<string>()
  const [writing, setWriting] = React.useState<string>()
  const toWrite = React.useRef<string>(undefined)
  const [drag, setDrag] = React.useState<{ id: string; x: number; y: number; to: number } | null>(null)
  const [size, setSize] = React.useState<{ id: string; wide: number; tall: number } | null>(null)
  const [said, setSaid] = React.useState("")
  const grid = React.useRef<HTMLDivElement>(null)
  const scroller = React.useRef<HTMLDivElement>(null)
  const pull = React.useRef<{ x: number; y: number; scroll: number; frame: number; px: number; py: number } | null>(null)
  const cards = board.cards
  const put = (next: BoardCard[]) => onChange?.({ cards: next }, true)
  const nameOf = (c: BoardCard) => reports.find((r) => r.id === c.report)?.name ?? (c.text ? "Text" : "Card")
  const place = (id: string, to: number) => {
    const from = cards.findIndex((c) => c.id === id)
    const end = Math.max(0, Math.min(cards.length - 1, to))
    if (from < 0 || from === end) return
    put(moved(cards, from, end - from))
    setSaid(`${nameOf(cards[from])} is now ${end + 1} of ${cards.length}`)
  }
  const resize = (card: BoardCard, wide: number, tall: number) => {
    const next = { ...card, wide: Math.max(3, Math.min(12, wide)), tall: Math.max(110, Math.min(640, tall)) }
    if (next.wide === card.wide && next.tall === card.tall) return
    put(cards.map((c) => (c.id === card.id ? next : c)))
    setSaid(`${nameOf(card)} is ${next.wide} of 12 wide and ${next.tall} tall`)
  }
  /** The gap the pointer is nearest to: before the card it is over, or after it. */
  const gapAt = (x: number, y: number) => {
    const boxes = [...(grid.current?.querySelectorAll<HTMLElement>("[data-card]") ?? [])].map((el) => el.getBoundingClientRect())
    let best = 0
    let near = Infinity
    boxes.forEach((b, i) => {
      const off = Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom))
      if (off < near) [near, best] = [off, x > b.left + b.width / 2 ? i + 1 : i]
    })
    return best
  }
  const begin = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button || !onChange) return
    const handle = e.currentTarget
    handle.setPointerCapture(e.pointerId)
    const pane = scroller.current!
    pull.current = { x: e.clientX, y: e.clientY, scroll: pane.scrollTop, frame: 0, px: e.clientX, py: e.clientY }
    /* Also runs while the pointer rests, so the board scrolls when it is held at an edge. */
    const step = () => {
      const p = pull.current
      if (!p) return
      const box = pane.getBoundingClientRect()
      const push = p.py < box.top + 50 ? -10 : p.py > box.bottom - 50 ? 10 : 0
      if (push) pane.scrollTop += push
      if (Math.hypot(p.px - p.x, p.py - p.y) > 4 || push) {
        const next = { id, x: p.px - p.x, y: p.py - p.y + pane.scrollTop - p.scroll, to: gapAt(p.px, p.py) }
        setDrag((old) => (old && old.x === next.x && old.y === next.y && old.to === next.to ? old : next))
      }
      p.frame = requestAnimationFrame(step)
    }
    pull.current.frame = requestAnimationFrame(step)
  }
  const drop = (keep: boolean) => {
    if (!pull.current) return
    cancelAnimationFrame(pull.current.frame)
    pull.current = null
    if (keep && drag) {
      const from = cards.findIndex((c) => c.id === drag.id)
      place(drag.id, drag.to > from ? drag.to - 1 : drag.to)
    }
    setDrag(null)
  }
  const add = (card: Omit<BoardCard, "id">) => {
    const id = newId("card")
    put([...cards, { id, ...card }])
    if (card.report === undefined) toWrite.current = id
    requestAnimationFrame(() => grid.current?.querySelector(`[data-card="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }))
  }
  const rest = reports.filter((r) => !cards.some((c) => c.report === r.id))
  /* A menu gives the focus back when it is gone, so writing starts after that. */
  const startWriting = (e: Event) => {
    if (!toWrite.current) return
    e.preventDefault()
    setWriting(toWrite.current)
    toWrite.current = undefined
  }
  const addMenu = (
    <MenuList align="start" className="w-72" onCloseAutoFocus={startWriting}>
      {onNewReport && KINDS.map((k) => (
        <DropdownMenuItem key={k.value} className={cn(item, "items-start")} onSelect={() => onNewReport(k.value)}>
          <KindMark kind={k.value} className="mt-0.5" />
          <span>
            {k.label}
            <span className="block text-[12px] font-normal text-ink-2">{k.hint}</span>
          </span>
        </DropdownMenuItem>
      ))}
      <DropdownMenuItem className={cn(item, "items-start")} onSelect={() => setTimeout(() => add({ text: "", wide: 4, tall: 180 }))}>
        <TypeIcon play="none" className="mt-0.5 size-[19px]" />
        <span>
          Text
          <span className="block text-[12px] font-normal text-ink-2">Say what the numbers mean</span>
        </span>
      </DropdownMenuItem>
      {rest.length > 0 && (
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className={item}><LayersIcon play="none" className="size-[19px]" />A saved report</DropdownMenuSubTrigger>
          <DropdownMenuSubContent className={cn(look, pop, "max-h-80 max-w-72")} data-density="comfortable">
            {rest.map((r) => <DropdownMenuItem key={r.id} className={item} onSelect={() => add({ report: r.id, wide: 6, tall: 240 })}><KindMark kind={r.kind} /><span className="truncate">{r.name}</span></DropdownMenuItem>)}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      )}
    </MenuList>
  )
  return (
    <>
      <PageHead onMenu={onMenu}>
        <nav aria-label="Where you are" className="flex min-w-0 flex-1 items-center text-[13px] font-medium">
          <button type="button" onClick={onHome} className="shrink-0 rounded-[4px] text-ink-2 focus-ring hover:text-ink max-md:hidden">{project}</button>
          <Slash />
          <span className="truncate">{board.name}</span>
        </nav>
        {onUndo && (
          <Hint label="Undo" keys="⌘Z"><button type="button" aria-label="Undo" onClick={onUndo} className={quiet}><UndoIcon play="none" className="size-4" /></button></Hint>
        )}
        {onCopyLink && <Hint label="Copy the link"><button type="button" aria-label="Copy the link" onClick={onCopyLink} className={quiet}><LinkIcon play="none" className="size-4" /></button></Hint>}
        {onChange && (
          <Hint label={board.starred ? "Take out of your favourites" : "Add to your favourites"}>
            <button type="button" aria-pressed={!!board.starred} aria-label="Favourite" onClick={() => onChange({ starred: !board.starred })} className={quiet}><StarIcon play="click" variant={board.starred ? "solid" : "outline"} className={cn("size-[18px]", board.starred && "text-(--violet)")} /></button>
          </Hint>
        )}
        {(onChange || onDelete) && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="More for this board" className={quiet}><MoreIcon play="none" className="size-[18px]" /></DropdownMenuTrigger>
            <MenuList align="end">
              {onChange && <DropdownMenuItem className={item} onSelect={() => onChange({ pinned: !board.pinned })}><PinIcon play="none" className="size-4" />{board.pinned ? "Take the pin out" : "Pin for everyone"}</DropdownMenuItem>}
              {onDelete && <DropdownMenuItem variant="destructive" className={cn(item, "focus:text-danger-ink focus:[&_svg]:text-danger-ink")} onSelect={onDelete}><TrashIcon play="none" className="size-4" />Delete the board</DropdownMenuItem>}
            </MenuList>
          </DropdownMenu>
        )}
      </PageHead>
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-8 py-2 max-md:px-4">
        <DateBar plus range={range} onChange={setRange} now={scope.data.now} />
        {filters.map((f) => (
          <span key={f.id} className="flex w-72 max-w-full rounded-[8px] border border-line [&>div]:w-full [&>div]:py-1">
            <FilterRow filter={f} defaultOpen={f.id === fresh} onChange={(next) => setFilters(filters.map((x) => (x.id === f.id ? next : x)))} onRemove={() => setFilters(filters.filter((x) => x.id !== f.id))} />
          </span>
        ))}
        <Hint label="Filter the whole board">
          <PickButton
            items={propertyItems(scope)}
            noun="properties"
            aria-label="Filter the whole board"
            onPick={(name) => {
              const next = newFilter(name)
              setFresh(next.id)
              setFilters([...filters, next])
            }}
            className={quiet}
          >
            <PlusIcon play="none" className="size-4" />
          </PickButton>
        </Hint>
      </div>
      <main ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pt-6 pb-24 max-md:px-4">
        <h1 className="flex text-[30px] leading-9 font-semibold tracking-[-0.01em] max-md:text-[24px]">
          {onChange ? <Rename value={board.name} placeholder="Untitled board" label="Name of the board" onSave={(name) => name && onChange({ name })} className="-ms-1 max-w-[calc(100%+4px)]" /> : board.name}
        </h1>
        <div className="mt-1.5 flex text-[13px]">
          {onChange ? <Rename value={board.description ?? ""} placeholder="+ Say what it is for" label="Description" onSave={(description) => onChange({ description: description || undefined })} className="-ms-1 max-w-[calc(100%+4px)] min-w-40 text-ink-2" /> : <p className="text-ink-2">{board.description}</p>}
        </div>
        <span role="status" className="sr-only">{said}</span>
        <div ref={grid} className="mt-6 grid grid-cols-12 items-start gap-5 max-md:gap-3">
          {cards.map((card, i) => {
            const report = reports.find((r) => r.id === card.report)
            const now = size?.id === card.id ? size : card
            const dragged = drag?.id === card.id
            return (
              <section
                key={card.id}
                data-card={card.id}
                aria-label={nameOf(card)}
                className={cn("group/tile relative max-lg:col-span-12!", dragged && "z-30 opacity-90")}
                style={{ gridColumn: `span ${now.wide}`, transform: dragged ? `translate(${drag.x}px, ${drag.y}px)` : undefined }}
              >
                {drag && !dragged && (drag.to === i || (drag.to === cards.length && i === cards.length - 1)) && <span aria-hidden="true" className={cn("absolute inset-y-0 w-[3px] rounded-full bg-(--violet)", drag.to === i ? "-start-3" : "-end-3")} />}
                <div className={cn("overflow-clip rounded-[10px] border border-line bg-surface", card.report === undefined && "border-transparent bg-transparent group-hover/tile:border-line", dragged && "border-(--violet) bg-surface shadow-(--elev-pop)")}>
                  {report ? (
                    <ReportCard report={report} tall={now.tall} notes={notes} range={range} filters={filters} onOpen={onOpen} />
                  ) : card.report !== undefined ? (
                    <Blank title="This report is gone" tall={now.tall + 100}><p>It was deleted, or you may not see it.</p></Blank>
                  ) : (
                    <TextCard text={card.text ?? ""} tall={now.tall} editing={writing === card.id} onEdit={onChange && (() => setWriting(card.id))} onSave={(text) => (setWriting(undefined), text !== card.text && put(cards.map((c) => (c.id === card.id ? { ...c, text } : c))))} />
                  )}
                </div>
                {onChange && (
                  <div className={cn("absolute end-2 top-2 z-10 flex rounded-[6px] opacity-0 group-focus-within/tile:opacity-100 group-hover/tile:opacity-100 max-md:opacity-100", report && "bg-surface")}>
                    <Hint label="Drag, or use the arrow keys">
                      <button
                        type="button"
                        aria-label={`Move ${nameOf(card)}. Arrow keys move it, with Shift they resize it.`}
                        onPointerDown={(e) => begin(e, card.id)}
                        onPointerMove={(e) => pull.current && Object.assign(pull.current, { px: e.clientX, py: e.clientY })}
                        onPointerUp={() => drop(true)}
                        onPointerCancel={() => drop(false)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape" && drag) return drop(false)
                          const by = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]
                          if (!by) return
                          e.preventDefault()
                          if (!e.shiftKey) place(card.id, i + by)
                          else if (e.key === "ArrowLeft" || e.key === "ArrowRight") resize(card, card.wide + by, card.tall)
                          else resize(card, card.wide, card.tall + by * 20)
                        }}
                        className={cn(quiet, "cursor-grab touch-none text-ink-2 active:cursor-grabbing")}
                      >
                        <GripVerticalIcon play="none" className="size-4" />
                      </button>
                    </Hint>
                    <DropdownMenu>
                      <DropdownMenuTrigger aria-label={`More for ${nameOf(card)}`} className={cn(quiet, "text-ink-2")}><MoreIcon play="none" className="size-4 rotate-90" /></DropdownMenuTrigger>
                      <MenuList align="end" className="w-52" onCloseAutoFocus={startWriting}>
                        {report && <DropdownMenuItem className={item} onSelect={() => onOpen(report.id)}><ArrowRightIcon play="none" className="size-4 rtl:-scale-x-100" />Open</DropdownMenuItem>}
                        {card.report === undefined && <DropdownMenuItem className={item} onSelect={() => void (toWrite.current = card.id)}><PencilIcon play="none" className="size-4" />Write</DropdownMenuItem>}
                        {([[4, "A third"], [6, "Half"], [8, "Two thirds"], [12, "Full width"]] as const).map(([wide, label]) => (
                          <DropdownMenuItem key={wide} className={cn(item, "max-lg:hidden", card.wide === wide && "text-(--violet)")} onSelect={() => resize(card, wide, card.tall)}>
                            <span aria-hidden="true" className="h-3 w-4 rounded-[2px] border border-current"><span className="block h-full bg-current" style={{ width: `${(wide / 12) * 100}%` }} /></span>
                            {label}
                          </DropdownMenuItem>
                        ))}
                        <DropdownMenuSeparator className="mx-0 my-1.5" />
                        <DropdownMenuItem className={item} onSelect={() => put(cards.filter((c) => c.id !== card.id))}><XIcon play="none" className="size-4" />Take off the board</DropdownMenuItem>
                      </MenuList>
                    </DropdownMenu>
                  </div>
                )}
                {onChange && (
                  <span
                    aria-hidden="true"
                    onPointerDown={(e) => {
                      if (e.button) return
                      e.currentTarget.setPointerCapture(e.pointerId)
                      pull.current = { x: e.clientX, y: e.clientY, scroll: card.wide, frame: 0, px: 0, py: 0 }
                      setSize({ id: card.id, wide: card.wide, tall: card.tall })
                    }}
                    onPointerMove={(e) => {
                      const p = pull.current
                      if (!p || size?.id !== card.id || !grid.current) return
                      const column = (grid.current.clientWidth + 20) / 12
                      const next = { id: card.id, wide: Math.max(3, Math.min(12, card.wide + Math.round((e.clientX - p.x) / column))), tall: Math.max(110, Math.min(640, card.tall + Math.round((e.clientY - p.y) / 10) * 10)) }
                      if (next.wide !== size.wide || next.tall !== size.tall) setSize(next)
                    }}
                    onPointerUp={() => {
                      if (size) resize(card, size.wide, size.tall)
                      pull.current = null
                      setSize(null)
                    }}
                    onPointerCancel={() => {
                      pull.current = null
                      setSize(null)
                    }}
                    className="absolute -end-1 -bottom-1 size-6 cursor-nwse-resize touch-none opacity-0 group-hover/tile:opacity-100 max-lg:hidden"
                  >
                    <svg viewBox="0 0 24 24" className="size-6 text-ink-3" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"><path d="M16 9v3.5a3.5 3.5 0 0 1-3.5 3.5H9" /></svg>
                  </span>
                )}
              </section>
            )
          })}
        </div>
        {!cards.length && (
          <div className="rounded-[10px] border border-dashed border-line-strong">
            <Blank title="This board is empty" tall={220}><p>Put reports side by side, with words between them.</p></Blank>
          </div>
        )}
        {onChange && (
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(word, "mt-6 gap-1.5 px-2 py-1.5 text-[14px] text-ink-2")}><PlusIcon play="none" className="size-4" />Add content</DropdownMenuTrigger>
            {addMenu}
          </DropdownMenu>
        )}
      </main>
    </>
  )
}
function TextCard({ text, tall, editing, onEdit, onSave }: { text: string; tall: number; editing: boolean; onEdit?: () => void; onSave: (text: string) => void }) {
  if (editing) return <TextEdit text={text} tall={tall} onSave={onSave} />
  return (
    <div className="p-5 pe-16" style={{ minHeight: Math.min(tall, 120) }}>
      <p className="text-[17px] leading-[27px] font-semibold whitespace-pre-line text-pretty">{text || "Nothing written yet"}</p>
      {onEdit && !text && <button type="button" onClick={onEdit} className={cn(button, "mt-3")}>Write</button>}
    </div>
  )
}
function TextEdit({ text, tall, onSave }: { text: string; tall: number; onSave: (text: string) => void }) {
  const [words, setWords] = React.useState(text)
  return (
    <textarea autoFocus aria-label="Text" placeholder="Say what the numbers mean" value={words} onChange={(e) => setWords(e.target.value)} onBlur={() => onSave(words)} onKeyDown={(e) => e.key === "Escape" && (e.stopPropagation(), e.currentTarget.blur())} className="block w-full resize-none bg-surface p-5 text-[17px] leading-[27px] font-semibold focus-ring-inset ring-1 ring-(--focus) ring-inset rounded-[10px]" style={{ height: tall + 60 }} />
  )
}

/* The other pages. */
function PageTitle({ title, hint, children }: { title: string; hint?: string; children?: React.ReactNode }) {
  return (
    <div className="flex shrink-0 flex-wrap items-end justify-between gap-x-6 gap-y-3 px-8 pt-7 pb-4 max-md:px-4 max-md:pt-5">
      <div>
        <h1 className="text-[24px] leading-8 font-semibold tracking-[-0.01em]">{title}</h1>
        {hint && <p className="mt-0.5 text-[13px] text-ink-2">{hint}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2 max-md:w-full">{children}</div>
    </div>
  )
}
function SearchField({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return (
    <label className="flex h-8 w-64 items-center gap-2.5 rounded-[6px] bg-fill px-2.5 focus-within:ring-1 focus-within:ring-(--focus) max-md:h-10 max-md:w-full">
      <SearchIcon play="none" className="size-4 text-ink-2" />
      <input aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-md:text-[16px]" />
    </label>
  )
}
const headCell = "sticky top-0 z-10 h-10 border-b border-line bg-page px-3 text-start text-[12.5px] font-medium text-ink-2 first:ps-8 max-md:first:ps-4"
const bodyCell = "h-11 truncate border-b border-line-soft px-3 text-[13px] first:ps-8 max-md:first:ps-4"
function ago(ms: number, now: number) {
  const by = now - ms
  return by < 60_000 ? "Just now" : by < HOUR ? `${Math.floor(by / 60_000)} min ago` : by < DAY ? `${Math.floor(by / HOUR)}h ago` : by < 2 * DAY ? "Yesterday" : by < 30 * DAY ? `${Math.floor(by / DAY)} days ago` : longDay(ms)
}
function More({ left, onMore }: { left: number; onMore: () => void }) {
  if (left <= 0) return null
  return <div className="px-8 py-4 max-md:px-4"><button type="button" onClick={onMore} className={button}>Show {Math.min(50, left)} more</button></div>
}
function Details({ all, scope }: { all: Record<string, EventValue> | undefined; scope: Scope }) {
  return (
    <dl className="grid gap-x-6 gap-y-1.5 text-[12.5px] sm:grid-cols-[auto_1fr]">
      {Object.entries(all ?? {}).map(([name, value]) => (
        <div key={name} className="contents">
          <dt className="text-ink-2">{propertyOf(scope, name).label}</dt>
          <dd className="font-medium break-words">{propertyOf(scope, name).prefix}{String(value)}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Every event as it came in, the newest first. */
function EventsPage({ onUser }: { onUser: (id: string) => void }) {
  const scope = useScope()
  const [name, setName] = React.useState(EVERY)
  const [filters, setFilters] = React.useState<ReportFilter[]>([])
  const [fresh, setFresh] = React.useState<string>()
  const [open, setOpen] = React.useState<string>()
  const [many, setMany] = React.useState(50)
  const found = React.useMemo(() => {
    const keep = stepTest(scope.data, { id: "", event: name, filters })
    return scope.data.rows.filter((r) => r.at <= scope.data.now && keep(r.event)).reverse()
  }, [scope, name, filters])
  /* The two properties that most of these events have. */
  const columns = React.useMemo(() => {
    const some = found.slice(0, 200)
    const has = (p: string) => some.filter((r) => read(scope.data, r.event, p) !== undefined).length
    return scope.properties.filter((p) => p.name !== "$event").map((p) => ({ ...p, has: has(p.name) })).sort((a, b) => b.has - a.has).slice(0, 2)
  }, [scope, found])
  return (
    <>
      <PageTitle title="Events" hint={`${sameWord(found.length, "event")}, the newest first`}>
        <PickButton items={eventItems(scope)} picked={name} noun="events" onPick={setName} className={button}>
          <EventMark />
          {eventWord(scope, name)}
          <ChevronDownIcon play="none" className="size-3.5" />
        </PickButton>
        <PickButton
          items={propertyItems(scope)}
          noun="properties"
          onPick={(property) => {
            const next = newFilter(property)
            setFresh(next.id)
            setFilters([...filters, next])
          }}
          className={button}
        >
          <FilterIcon play="none" className="size-4" />
          Filter
        </PickButton>
      </PageTitle>
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-2 px-8 pb-3 max-md:px-4">
          {filters.map((f) => <div key={f.id} className={cn(card, "w-72 max-w-full")}><FilterRow filter={f} defaultOpen={f.id === fresh} onChange={(next) => setFilters(filters.map((x) => (x.id === f.id ? next : x)))} onRemove={() => setFilters(filters.filter((x) => x.id !== f.id))} /></div>)}
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain focus-ring-inset" tabIndex={0} role="group" aria-label="Events">
        <table className="w-full table-fixed border-separate border-spacing-0">
          <thead>
            <tr>
              <th scope="col" className={cn(headCell, "w-[40%] md:w-72")}>Event</th>
              <th scope="col" className={cn(headCell, "w-36 max-md:w-28")}>Time</th>
              <th scope="col" className={headCell}>Person</th>
              {columns.map((p) => <th key={p.name} scope="col" className={cn(headCell, "max-lg:hidden")}>{p.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {found.slice(0, many).map(({ event, at: when }) => {
              const user = scope.data.users.get(event.user)
              return (
                <React.Fragment key={event.id}>
                  <tr className="hover:bg-fill">
                    <td className={bodyCell}>
                      <button type="button" aria-expanded={open === event.id} onClick={() => setOpen(open === event.id ? undefined : event.id)} className="flex max-w-full items-center gap-2 rounded-[4px] font-medium focus-ring hover:text-(--violet) max-md:min-h-10">
                        <ChevronDownIcon play="none" className={cn("size-3.5 shrink-0 text-ink-2 transition-transform", open !== event.id && "-rotate-90")} />
                        <EventMark />
                        <span className="truncate">{eventWord(scope, event.name)}</span>
                      </button>
                    </td>
                    <td className={cn(bodyCell, "text-ink-2")} title={`${longDay(when)}, ${clock(when)}`}>{ago(when, scope.data.now)}</td>
                    <td className={bodyCell}><button type="button" onClick={() => onUser(event.user)} className="max-w-full truncate rounded-[4px] focus-ring hover:text-(--violet) hover:underline">{user?.name ?? event.user}</button></td>
                    {columns.map((p) => <td key={p.name} className={cn(bodyCell, "text-ink-2 max-lg:hidden")}>{String(read(scope.data, event, p.name) ?? "")}</td>)}
                  </tr>
                  {open === event.id && (
                    <tr>
                      <td colSpan={5} className="border-b border-line-soft bg-fill px-8 py-4 md:ps-[74px]">
                        <p className="mb-3 text-[12.5px] text-ink-2">{longDay(when)}, {clock(when)}</p>
                        <Details all={{ ...user?.props, ...event.props }} scope={scope} />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              )
            })}
          </tbody>
        </table>
        {!found.length && <Blank title={scope.data.rows.length ? "No event matches" : "No events yet"} tall={260}><p>{scope.data.rows.length ? "Take a filter off, or choose another event." : "They show up here as soon as your app sends the first one."}</p></Blank>}
        <More left={found.length - many} onMore={() => setMany(many + 50)} />
      </div>
    </>
  )
}

type UserRow = { user: AnalyticsUser; count: number; last: number }
/** Everyone, with how much they did. */
function UsersPage({ onUser }: { onUser: (id: string) => void }) {
  const scope = useScope()
  const [words, setWords] = React.useState("")
  const [sort, setSort] = React.useState<Sort>({ by: "last", down: true })
  const [many, setMany] = React.useState(50)
  const all = React.useMemo(() => {
    const rows = new Map<string, UserRow>([...scope.data.users.values()].map((user) => [user.id, { user, count: 0, last: 0 }]))
    for (const { event, at: when } of scope.data.rows) {
      const row = rows.get(event.user)
      if (!row) continue
      row.count++
      row.last = when
    }
    return [...rows.values()]
  }, [scope.data])
  const props = scope.properties.filter((p) => p.group === "Person").slice(0, 3)
  const text = words.trim().toLowerCase()
  const valueOf = (r: UserRow) => (sort.by === "count" ? r.count : sort.by === "last" ? r.last : sort.by === "name" ? r.user.name : String(r.user.props?.[sort.by] ?? ""))
  const found = all
    .filter((r) => !text || `${r.user.name} ${r.user.email ?? ""} ${Object.values(r.user.props ?? {}).join(" ")}`.toLowerCase().includes(text))
    .sort((a, b) => {
      const [x, y] = [valueOf(a), valueOf(b)]
      const by = typeof x === "number" ? x - (y as number) : x.localeCompare(y as string)
      return (sort.down ? -by : by) || a.user.id.localeCompare(b.user.id)
    })
  const head = (by: string, label: string, className?: string) => <th scope="col" aria-sort={ariaSort(sort, by)} className={cn(headCell, className)}><HeadButton label={label} sort={sort} by={by} onSort={setSort} className="text-[12.5px]" /></th>
  return (
    <>
      <PageTitle title="Users" hint={sameWord(found.length, "person", "people")}>
        <SearchField label="Search people" value={words} onChange={(v) => (setWords(v), setMany(50))} />
      </PageTitle>
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain focus-ring-inset" tabIndex={0} role="group" aria-label="Users">
        <table className="w-full table-fixed border-separate border-spacing-0">
          <thead>
            <tr>
              {head("name", "Name", "w-[58%] md:w-80")}
              {props.map((p) => <React.Fragment key={p.name}>{head(p.name, p.label, "max-lg:hidden")}</React.Fragment>)}
              {head("count", "Events", "w-24 max-md:hidden")}
              {head("last", "Last seen", "w-36 max-md:w-32")}
            </tr>
          </thead>
          <tbody>
            {found.slice(0, many).map((r) => (
              <tr key={r.user.id} className="hover:bg-fill">
                <td className={cn(bodyCell, "h-13")}>
                  <button type="button" onClick={() => onUser(r.user.id)} className="group/user flex max-w-full items-center gap-3 rounded-[6px] text-start focus-ring">
                    <Face name={r.user.name} className="size-7" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium group-hover/user:text-(--violet)">{r.user.name}</span>
                      {r.user.email && <span className="block truncate text-[12px] text-ink-2">{r.user.email}</span>}
                    </span>
                  </button>
                </td>
                {props.map((p) => <td key={p.name} className={cn(bodyCell, "text-ink-2 max-lg:hidden")}>{String(r.user.props?.[p.name] ?? "")}</td>)}
                <td className={cn(bodyCell, mono, "text-[12.5px] max-md:hidden")}>{FULL.format(r.count)}</td>
                <td className={cn(bodyCell, "text-ink-2")}>{r.last ? ago(r.last, scope.data.now) : "Never"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!found.length && <Blank title={words ? "Nobody matches" : "No users yet"} tall={260}><p>{words ? "Try fewer letters." : "They show up with their first event."}</p></Blank>}
        <More left={found.length - many} onMore={() => setMany(many + 50)} />
      </div>
    </>
  )
}
/** One person: what is known, and what they did last. */
function UserSheet({ id, onClose }: { id?: string; onClose: () => void }) {
  const scope = useScope()
  const [kept, setKept] = React.useState(id)
  if (id && id !== kept) setKept(id)
  const user = kept ? scope.data.users.get(kept) : undefined
  const rows = React.useMemo(() => scope.data.rows.filter((r) => r.event.user === kept).reverse(), [scope.data, kept])
  const today = startOfDay(scope.data.now)
  const days = Array.from({ length: 30 }, (_, i) => rows.filter((r) => startOfDay(r.at) === today - (29 - i) * DAY).length)
  const top = Math.max(1, ...days)
  return (
    <Sheet open={!!id} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className={cn(look, "flex w-[min(420px,100vw)] max-w-none flex-col gap-0 bg-page p-0 text-ink sm:max-w-none")} data-density="comfortable">
        <div className="flex items-center gap-3 px-6 pt-6 pb-5">
          <Face name={user?.name ?? kept ?? "?"} className="size-11 text-[15px]" />
          <div className="min-w-0 pe-8">
            <SheetTitle className="truncate text-[17px] font-semibold">{user?.name ?? kept}</SheetTitle>
            <SheetDescription className="truncate text-[13px] text-ink-2">{user?.email ?? "No email"}</SheetDescription>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-8" tabIndex={0} role="group" aria-label="Profile">
          <Details all={user?.props} scope={scope} />
          <h3 className="mt-7 text-[13px] font-semibold">Last 30 days</h3>
          <svg viewBox="0 0 360 56" className="mt-2 h-14 w-full" preserveAspectRatio="none" role="img" aria-label={`${sameWord(days.reduce((a, b) => a + b, 0), "event")} in 30 days`}>
            {days.map((n, i) => <rect key={i} x={i * 12 + 1} width={10} y={54 - (n / top) * 52} height={n ? (n / top) * 52 : 2} rx={2} fill={n ? "var(--s1)" : "var(--line-strong)"} />)}
          </svg>
          <h3 className="mt-7 mb-1 text-[13px] font-semibold">What they did</h3>
          <ol>
            {rows.slice(0, 40).map(({ event, at: when }) => (
              <li key={event.id} className="flex min-h-10 items-center gap-2.5 border-b border-line-soft text-[13px]">
                <EventMark />
                <span className="min-w-0 flex-1 truncate font-medium">{eventWord(scope, event.name)}</span>
                <span className="shrink-0 text-[12px] text-ink-2" title={`${longDay(when)}, ${clock(when)}`}>{ago(when, scope.data.now)}</span>
              </li>
            ))}
          </ol>
          {!rows.length && <p className="text-[13px] text-ink-2">Nothing yet.</p>}
        </div>
      </SheetContent>
    </Sheet>
  )
}

/** What every event and property means. */
function PropertiesPage({ onAsk }: { onAsk?: (event: string) => void }) {
  const scope = useScope()
  const [words, setWords] = React.useState("")
  const has = (...list: string[]) => list.join(" ").toLowerCase().includes(words.trim().toLowerCase())
  const events = scope.events.filter((e) => e.name !== EVERY && has(e.label, e.description))
  const properties = scope.properties.filter((p) => p.name !== "$event" && has(p.label, p.description))
  return (
    <>
      <PageTitle title="Names" hint="What every event and property means">
        <SearchField label="Search names" value={words} onChange={setWords} />
      </PageTitle>
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain focus-ring-inset" tabIndex={0} role="group" aria-label="Names">
        <table className="w-full table-fixed border-separate border-spacing-0">
          <thead>
            <tr>
              <th scope="col" className={cn(headCell, "w-1/2 md:w-60")}>Name</th>
              <th scope="col" className={cn(headCell, "w-28 max-lg:hidden")}>Kind</th>
              <th scope="col" className={headCell}>What it means</th>
              <th scope="col" className={cn(headCell, "w-[30%] max-md:hidden")}>Seen</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.name} className="hover:bg-fill">
                <td className={cn(bodyCell, "font-medium")}>
                  <span className="flex items-center gap-2">
                    <EventMark />
                    {onAsk ? <button type="button" title="Make a report of it" onClick={() => onAsk(e.name)} className="truncate rounded-[4px] focus-ring hover:text-(--violet) hover:underline">{e.label}</button> : <span className="truncate">{e.label}</span>}
                  </span>
                </td>
                <td className={cn(bodyCell, "text-ink-2 max-lg:hidden")}>Event</td>
                <td className={cn(bodyCell, "text-ink-2 max-md:whitespace-normal")}>{e.description}</td>
                <td className={cn(bodyCell, "text-ink-2 max-md:hidden")}>{sameWord(e.count, "time")} in 30 days</td>
              </tr>
            ))}
            {properties.map((p) => (
              <tr key={p.name} className="hover:bg-fill">
                <td className={cn(bodyCell, "font-medium")}><span className="flex items-center gap-2"><PropertyMark type={p.type} /><span className="truncate">{p.label}</span></span></td>
                <td className={cn(bodyCell, "text-ink-2 max-lg:hidden")}>{p.group === "Person" ? "Of a person" : "Of an event"}</td>
                <td className={cn(bodyCell, "text-ink-2 max-md:whitespace-normal")}>{p.description}</td>
                <td className={cn(bodyCell, "text-ink-2 max-md:hidden")}>{p.examples.slice(0, 3).map((e) => e.value).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!events.length && !properties.length && <Blank title={words ? "No name matches" : "No names yet"} tall={260}><p>{words ? "Try fewer letters." : "They come with your first events."}</p></Blank>}
      </div>
    </>
  )
}

/** Every saved report. */
function ReportsPage({ reports, boards, people, onOpen, onNew, onDelete }: { reports: AnalyticsReport[]; boards: AnalyticsBoard[]; people: AnalyticsPerson[]; onOpen: (id: string) => void; onNew?: () => void; onDelete?: (id: string) => void }) {
  const { data } = useScope()
  const [words, setWords] = React.useState("")
  const [kind, setKind] = React.useState<ReportKind | "all">("all")
  const [sort, setSort] = React.useState<Sort>({ by: "updated", down: true })
  const boardOf = (id: string) => boards.filter((b) => b.cards.some((c) => c.report === id)).map((b) => b.name).join(", ")
  const found = reports
    .filter((r) => (kind === "all" || r.kind === kind) && `${r.name} ${r.description ?? ""} ${boardOf(r.id)}`.toLowerCase().includes(words.trim().toLowerCase()))
    .sort((a, b) => (sort.by === "name" ? a.name.localeCompare(b.name) : (a.updated ?? "").localeCompare(b.updated ?? "")) * (sort.down ? -1 : 1))
  return (
    <>
      <PageTitle title="Reports" hint={sameWord(found.length, "report")}>
        <SearchField label="Search reports" value={words} onChange={setWords} />
        <Choose label="Kind" value={kind} options={[{ value: "all" as const, label: "Every kind" }, ...KINDS.map((k) => ({ value: k.value, label: k.label }))]} onChange={setKind} className={button} />
      </PageTitle>
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain focus-ring-inset" tabIndex={0} role="group" aria-label="Reports">
        {found.length > 0 && (
          <table className="w-full table-fixed border-separate border-spacing-0">
            <thead>
              <tr>
                <th scope="col" aria-sort={ariaSort(sort, "name")} className={cn(headCell, "w-[60%] md:w-96")}><HeadButton label="Name" sort={sort} by="name" onSort={setSort} className="text-[12.5px]" /></th>
                <th scope="col" className={cn(headCell, "max-lg:hidden")}>Boards</th>
                <th scope="col" className={cn(headCell, "max-md:hidden")}>By</th>
                <th scope="col" aria-sort={ariaSort(sort, "updated")} className={cn(headCell, "w-36 max-md:w-28")}><HeadButton label="Changed" sort={sort} by="updated" onSort={setSort} className="text-[12.5px]" /></th>
                {onDelete && <th scope="col" className={cn(headCell, "w-16")}><span className="sr-only">Actions</span></th>}
              </tr>
            </thead>
            <tbody>
              {found.map((r) => (
                <tr key={r.id} className="group/line hover:bg-fill">
                  <td className={cn(bodyCell, "h-13")}>
                    <button type="button" onClick={() => onOpen(r.id)} className="flex max-w-full items-center gap-3 rounded-[6px] text-start focus-ring hover:text-(--violet)">
                      <KindMark kind={r.kind} />
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{r.name}</span>
                        <span className="block truncate text-[12px] text-ink-2">{reportWords(r, r.range)}</span>
                      </span>
                    </button>
                  </td>
                  <td className={cn(bodyCell, "text-ink-2 max-lg:hidden")}>{boardOf(r.id)}</td>
                  <td className={cn(bodyCell, "text-ink-2 max-md:hidden")}>{people.find((p) => p.id === r.by)?.name}</td>
                  <td className={cn(bodyCell, "text-ink-2")}>{r.updated && ago(toMs(r.updated), data.now)}</td>
                  {onDelete && <td className={bodyCell}><button type="button" aria-label={`Delete ${r.name}`} onClick={() => onDelete(r.id)} className={cn(quiet, "text-ink-2 md:opacity-0 md:group-hover/line:opacity-100 md:focus-visible:opacity-100")}><TrashIcon play="none" className="size-4" /></button></td>}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!found.length && <Blank title={reports.length ? "No report matches" : "No reports yet"} tall={300}>{reports.length ? <p>Try fewer letters, or every kind.</p> : <><p>Ask a question about your events, and save the answer.</p>{onNew && <button type="button" onClick={onNew} className={cn(strong, "mt-2")}>Make the first one</button>}</>}</Blank>}
      </div>
    </>
  )
}

const QUICK: AnalyticsReport = { id: "", name: "", kind: "insights", metrics: [{ id: "a", events: [{ id: "a", event: EVERY }], measure: "uniques" }], funnel: { steps: [], within: 14, unit: "day" }, retention: { first: { id: "r1", event: EVERY }, then: { id: "r2", event: EVERY }, unit: "day" }, filters: [], breakdown: [], range: { last: "30d" }, unit: "day", chart: "line" }
const HOME_TILES: AnalyticsReport[] = [
  { ...QUICK, id: "today", name: "Active people today", range: { last: "today" }, unit: "hour", compare: "week" },
  { ...QUICK, id: "week", name: "Active people this week", range: { last: "7d" }, compare: "period" },
  { ...QUICK, id: "month", name: "Events this month", metrics: [{ ...QUICK.metrics[0], measure: "total" }], compare: "period" },
]
function HomeTile({ report, onOpen }: { report: AnalyticsReport; onOpen: () => void }) {
  const { answer, error, retry } = useAnswer(report)
  const { lines } = useLines(report, answer)
  const line = lines[0]
  const moved = line && change(line.total, line.pastTotal)
  const top = Math.max(1, ...(line?.values ?? []).map((v) => v ?? 0))
  const last = Math.max(1, (line?.values.length ?? 1) - 1)
  return (
    <div className="relative min-w-0 flex-1 rounded-[8px] p-6 max-md:p-4">
      {error ? (
        <p role="alert" className="grid justify-items-start gap-2 text-[13px]">{error}<button type="button" onClick={retry} className={button}>Try again</button></p>
      ) : !line ? (
        <div role="status" aria-label="Loading" className="h-36 animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-[8px] bg-fill" />
      ) : (
        <>
          <p className="text-[34px] leading-10 font-semibold tracking-[-0.02em] tabular-nums">{line.format(line.total)}</p>
          <button type="button" onClick={onOpen} className="rounded-[4px] text-[13px] font-medium focus-ring after:absolute after:inset-0 after:rounded-[8px] hover:text-(--violet)">{report.name}</button>
          {moved && <p className={cn("mt-0.5 text-[12.5px]", moved.up === null ? "text-ink-2" : moved.up ? "text-(--tag)" : "text-danger-ink")}>{moved.text} from {COMPARES.find((c) => c.value === report.compare)?.word}</p>}
          <svg viewBox="0 0 300 64" preserveAspectRatio="none" className="mt-8 h-24 w-full max-md:mt-4 max-md:h-16 overflow-visible" aria-hidden="true">
            <path d={line.values.map((v, i) => `${i ? "L" : "M"}${at((300 * i) / last, 62 - (60 * (v ?? 0)) / top)}`).join("")} fill="none" stroke="var(--s1)" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </>
      )}
    </div>
  )
}
/** A small picture of a report or a board, from its kind and not from its numbers. */
function Thumb({ kind }: { kind: ReportKind | "board" }) {
  const ink = kind === "board" ? "var(--ink-3)" : KINDS.find((k) => k.value === kind)!.ink
  return (
    <span aria-hidden="true" className="relative block h-[62px] overflow-hidden rounded-[7px]" style={{ background: `color-mix(in srgb, ${ink} 9%, var(--page))` }}>
      <svg viewBox="0 0 180 72" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none" stroke={ink} strokeOpacity={0.55} strokeWidth={1.5} strokeLinejoin="round">
        {kind === "insights" ? <path d="M0 40l18-6 20 8 22-16 20 9 22-14 20 12 22-6 18 5 18-4M0 54l22-3 24 4 24-6 26 4 28-5 28 4 28-3" /> : kind === "funnel" ? <path d="M22 16h26v44H22zM60 28h26v32H60zM98 38h26v22H98zM136 46h26v14h-26z" fill={ink} fillOpacity={0.25} /> : kind === "retention" ? <path d="M16 12c6 26 30 38 60 41s58 4 88 5" /> : <path d="M20 14h66v20H20zM94 14h66v20H94zM20 42h42v18H20zM70 42h90v18H70z" fill={ink} fillOpacity={0.15} />}
      </svg>
    </span>
  )
}
function HomePage({ me, setupHref, onNavigate, reports, boards, notes, people, onReport, onBoard, onReports, onQuick }: { me: { name: string }; reports: AnalyticsReport[]; boards: AnalyticsBoard[]; notes: AnalyticsNote[]; people: AnalyticsPerson[]; setupHref?: string; onNavigate?: (href: string) => void; onReport: (id: string) => void; onBoard: (id: string) => void; onReports: () => void; onQuick: (report: AnalyticsReport) => void }) {
  const { data, onQuery } = useScope()
  const hour = new Date(data.now).getUTCHours()
  const recent = [...reports.map((r) => ({ id: r.id, name: r.name, kind: r.kind as ReportKind | "board", updated: r.updated ?? "" })), ...boards.map((b) => ({ id: b.id, name: b.name, kind: "board" as const, updated: b.updated ?? "" }))].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 5)
  const latest = [...notes].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pt-[54px] pb-16 max-md:px-4 max-md:pt-5">
      <h1 className="text-[27px] leading-9 font-semibold tracking-[-0.01em]">Good {hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"}, {me.name.split(" ")[0]}</h1>
      {recent.length > 0 && (
        <>
          <h2 className="mt-[41px] mb-4 text-[15px] font-semibold">Changed lately</h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(168px,1fr))] gap-3 max-md:grid-cols-2">
            {recent.map((r) => (
              <li key={r.id} className="relative rounded-[9px] border border-line p-1.5 pb-3 hover:border-line-strong">
                <Thumb kind={r.kind} />
                <button type="button" onClick={() => (r.kind === "board" ? onBoard(r.id) : onReport(r.id))} className="mt-2.5 block w-full truncate rounded-[4px] px-2 text-start text-[13px] font-medium focus-ring after:absolute after:inset-0 after:rounded-[9px]">{r.name}</button>
              </li>
            ))}
            <li className="relative grid min-h-[107px] place-items-center rounded-[9px] border border-line hover:border-line-strong">
              <button type="button" onClick={onReports} className="grid justify-items-center gap-1.5 rounded-[4px] text-[13px] font-medium focus-ring after:absolute after:inset-0 after:rounded-[9px]"><ArrowRightIcon play="none" className="size-4 rtl:-scale-x-100" />See all</button>
            </li>
          </ul>
        </>
      )}
      <h2 className="mt-10 mb-3.5 text-[15px] font-semibold">Your product</h2>
      {data.rows.length || onQuery ? (
        <div className={cn(card, "flex max-md:flex-col")}>{HOME_TILES.map((r) => <HomeTile key={r.id} report={r} onOpen={() => onQuick(r)} />)}</div>
      ) : (
        <div className={card}>
          <Blank title="No events yet" tall={234}>
            <p className="max-w-80 leading-5">An event is something a person does in your app. The numbers show up here as soon as the first one comes in.</p>
            {setupHref && <a href={setupHref} onClick={(e) => followLink(e, setupHref, onNavigate)} className={cn(strong, "mt-2")}>Send your first event</a>}
          </Blank>
        </div>
      )}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="mb-3.5 text-[15px] font-semibold">Boards</h2>
          <div className={cn(card, "px-5 py-2")}>
            {boards.map((b) => (
              <button key={b.id} type="button" onClick={() => onBoard(b.id)} className="flex min-h-[41px] w-full items-center gap-3 rounded-[4px] text-start text-[13px] font-medium focus-ring hover:text-(--violet)">
                <GridIcon play="none" className="size-[17px] text-ink-2" />
                <span className="min-w-0 flex-1 truncate">{b.name}</span>
                {b.by && <Face name={people.find((p) => p.id === b.by)?.name ?? "?"} />}
              </button>
            ))}
            {!boards.length && <p className="py-3 text-[13px] text-ink-2">No boards yet.</p>}
          </div>
        </section>
        <section>
          <h2 className="mb-3.5 text-[15px] font-semibold">What happened</h2>
          <div className={cn(card, "px-5 py-2")}>
            {latest.map((n) => (
              <p key={n.id} className="flex min-h-[41px] items-center gap-3 text-[13px]">
                <span className="min-w-0 flex-1 truncate font-medium">{n.text}</span>
                <time dateTime={n.date} className="shrink-0 text-[12.5px] text-ink-2">{shortDay(toMs(n.date))}</time>
              </p>
            ))}
            {!latest.length && <p className="py-3 text-[13px] text-ink-2">Notes on a chart show up here.</p>}
          </div>
        </section>
      </div>
    </div>
  )
}

type Saves = Answer
export type VioletAnalyticsScreenProps = {
  /** What happened. Any order. */
  events?: AnalyticsEvent[]
  users?: AnalyticsUser[]
  /** What the events are called and mean. */
  eventInfo?: EventInfo[]
  properties?: PropertyInfo[]
  /** Properties that can be counted instead of people, such as the company. */
  groups?: { property: string; label: string }[]
  /** Answers a report on your server. Without it every number comes from `events`. */
  onQuery?: (report: AnalyticsReport) => Promise<ReportAnswer | { error: string }>
  /** The list when your app keeps it. */
  reports?: AnalyticsReport[]
  defaultReports?: AnalyticsReport[]
  onReportsChange?: (reports: AnalyticsReport[]) => void
  onCreateReport?: (report: AnalyticsReport) => Created<AnalyticsReport>
  onUpdateReport?: (id: string, report: AnalyticsReport) => Saves
  onDeleteReport?: (id: string) => Saves
  boards?: AnalyticsBoard[]
  defaultBoards?: AnalyticsBoard[]
  onBoardsChange?: (boards: AnalyticsBoard[]) => void
  onCreateBoard?: (board: AnalyticsBoard) => Created<AnalyticsBoard>
  onUpdateBoard?: (id: string, change: Partial<AnalyticsBoard>) => Saves
  onDeleteBoard?: (id: string) => Saves
  notes?: AnalyticsNote[]
  defaultNotes?: AnalyticsNote[]
  onNotesChange?: (notes: AnalyticsNote[]) => void
  onCreateNote?: (note: AnalyticsNote) => Created<AnalyticsNote>
  onUpdateNote?: (id: string, change: Partial<AnalyticsNote>) => Saves
  onDeleteNote?: (id: string) => Saves
  people?: AnalyticsPerson[]
  me?: { id?: string; name: string; email?: string }
  project?: string
  /** Under the name of the project. */
  projectNote?: string
  projects?: { id: string; name: string }[]
  onProjectChange?: (id: string) => void
  onSignOut?: () => void
  appName?: string
  logo?: React.ReactNode
  /** The time in the project, ISO. The newest event when it is empty. */
  now?: string
  defaultPage?: AnalyticsPage
  onPageChange?: (page: AnalyticsPage) => void
  /** The address of a page, for the button that copies a link. */
  linkTo?: (page: AnalyticsPage) => string
  /** Starts with something open. */
  defaultOpen?: VioletAnalyticsOpen
  /** Shows the button for a bigger plan. */
  upgradeHref?: string
  /** Where people learn to send events. Shown while there are none. */
  setupHref?: string
  onNavigate?: (href: string) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  className?: string
}

type Draft = { past: AnalyticsReport[]; now: AnalyticsReport; next: AnalyticsReport[]; merge?: string; board?: string }
const NEW = "new"
const NONE: never[] = []
const same = (a: AnalyticsReport, b: AnalyticsReport) => {
  const flat = (r: AnalyticsReport) => JSON.stringify(Object.entries({ ...r, updated: undefined, by: undefined }).filter(([, v]) => v !== undefined).sort(([x], [y]) => x.localeCompare(y)))
  return flat(a) === flat(b)
}
function blankReport(kind: ReportKind, events: EventItem[], event?: string): AnalyticsReport {
  const names = events.filter((e) => e.name !== EVERY).map((e) => e.name)
  return {
    ...QUICK,
    id: NEW,
    kind,
    metrics: [{ id: newId("metric"), events: [newStep(event ?? EVERY)], measure: event ? "total" : "uniques" }],
    funnel: { steps: names.slice(0, 2).map(newStep), within: 14, unit: "day" },
    retention: { first: newStep(names[0] ?? EVERY), then: newStep(EVERY), unit: "day" },
  }
}

export function VioletAnalyticsScreen({
  events = NONE,
  users = NONE,
  eventInfo = NONE,
  properties = NONE,
  groups = NONE,
  onQuery,
  reports: givenReports,
  defaultReports,
  onReportsChange,
  onCreateReport,
  onUpdateReport,
  onDeleteReport,
  boards: givenBoards,
  defaultBoards,
  onBoardsChange,
  onCreateBoard,
  onUpdateBoard,
  onDeleteBoard,
  notes: givenNotes,
  defaultNotes,
  onNotesChange,
  onCreateNote,
  onUpdateNote,
  onDeleteNote,
  people = NONE,
  me = { name: "You" },
  project = "Your project",
  projectNote = "Everything we track",
  projects = NONE,
  onProjectChange,
  onSignOut,
  appName = "Plain",
  logo,
  now,
  defaultPage = { at: "home" },
  onPageChange,
  linkTo,
  defaultOpen,
  upgradeHref,
  setupHref,
  onNavigate,
  loading,
  error,
  onRetry,
  className,
}: VioletAnalyticsScreenProps) {
  const reports = useSavedList<AnalyticsReport>({ items: givenReports, defaultItems: defaultReports, onChange: onReportsChange })
  const boards = useSavedList<AnalyticsBoard>({ items: givenBoards, defaultItems: defaultBoards, onChange: onBoardsChange })
  const notes = useSavedList<AnalyticsNote>({ items: givenNotes, defaultItems: defaultNotes, onChange: onNotesChange })
  const time = React.useMemo(() => (now ? toMs(now) : events.reduce((last, e) => Math.max(last, toMs(e.time)), 0) || toMs("2026-01-01")), [now, events])
  const base = React.useMemo(() => scopeOf(events, users, eventInfo, properties, time), [events, users, eventInfo, properties, time])
  const scope = React.useMemo((): Scope => ({ ...base, groups, onQuery }), [base, groups, onQuery])

  const [page, setPage] = React.useState<AnalyticsPage>(defaultPage)
  const [drafts, setDrafts] = React.useState((): Record<string, Draft> => (defaultPage.at === "report" && defaultPage.id === NEW ? { [NEW]: { past: [], now: blankReport("insights", base.events), next: [] } } : {}))
  const [steps, setSteps] = React.useState<{ id: string; cards: BoardCard[] }[]>([])
  const [saving, setSaving] = React.useState<string>()
  const [menu, setMenu] = React.useState(defaultOpen === "menu")
  const [rail, setRail] = React.useState(false)
  const [search, setSearch] = React.useState(defaultOpen === "search")
  const [dialog, setDialog] = React.useState<{ kind: "save"; as?: boolean } | { kind: "board" } | { kind: "keys" } | { kind: "delete"; what: "report" | "board"; id: string; name: string } | null>(defaultOpen === "save" ? { kind: "save" } : defaultOpen === "shortcuts" ? { kind: "keys" } : null)
  const [person, setPerson] = React.useState<string>()
  const wide = useMedia("(min-width: 1180px)", true)

  const go = (next: AnalyticsPage) => {
    setPage(next)
    setMenu(false)
    onPageChange?.(next)
  }
  const reportId = page.at === "report" ? (page.id === NEW ? NEW : reports.idNow(page.id)) : undefined
  const saved = reports.items.find((r) => r.id === reportId)
  const draft = reportId ? (drafts[reportId] ?? (saved && { past: [], now: saved, next: [] })) : undefined
  const report = draft?.now
  const board = page.at === "board" ? boards.items.find((b) => b.id === boards.idNow(page.id)) : undefined
  const homeBoard = report && (boards.items.find((b) => b.id === draft?.board) ?? boards.items.find((b) => b.cards.some((c) => c.report === report.id)))
  const stamp = toIso(time)

  const edit: Edit = (change, merge) => {
    if (!reportId || !draft) return
    setDrafts((all) => {
      const old = all[reportId] ?? draft
      const next = { ...old.now, ...change }
      return { ...all, [reportId]: { ...old, past: merge && old.merge === merge ? old.past : [...old.past.slice(-60), old.now], now: next, next: [], merge } }
    })
  }
  const undo = () =>
    reportId &&
    setDrafts((all) => {
      const old = all[reportId]
      const back = old?.past.at(-1)
      return back ? { ...all, [reportId]: { ...old, past: old.past.slice(0, -1), now: back, next: [old.now, ...old.next], merge: undefined } } : all
    })
  const redo = () =>
    reportId &&
    setDrafts((all) => {
      const old = all[reportId]
      const [next, ...rest] = old?.next ?? []
      return next ? { ...all, [reportId]: { ...old, past: [...old.past, old.now], now: next, next: rest, merge: undefined } } : all
    })

  const openNew = (kind: ReportKind, from?: { board?: string; event?: string; report?: AnalyticsReport }) => {
    const start = from?.report ? { ...from.report, id: NEW, name: from.report.name } : blankReport(kind, scope.events, from?.event)
    setDrafts((all) => ({ ...all, [NEW]: { past: [], now: start, next: [], board: from?.board } }))
    go({ at: "report", id: NEW })
  }
  const createReport = async (made: AnalyticsReport, boardId?: string): Promise<string | void> => {
    const id = newId("report")
    const next: AnalyticsReport = { ...made, id, by: me.id, updated: stamp }
    const failed = await reports.change({ ids: [id], apply: addItem<AnalyticsReport>(next, true), save: () => onCreateReport!(next), fallback: "The report was not saved.", creates: true })
    if (failed) return failed.error
    setDrafts((all) => Object.fromEntries(Object.entries(all).filter(([key]) => key !== NEW)))
    if (boardId) {
      const list = boards.items.find((b) => b.id === boardId)?.cards ?? []
      changeBoard(boardId, { cards: [...list, { id: newId("card"), report: reports.currentId(id), wide: 6, tall: 240 }] })
    }
    go({ at: "report", id })
    toast("The report is saved")
  }
  const saveReport = async () => {
    if (!report || !reportId) return
    if (!saved) return setDialog({ kind: "save" })
    const next = { ...report, updated: stamp }
    setSaving(reportId)
    const failed = await reports.change({ ids: [reportId], apply: patchItems<AnalyticsReport>([reportId], next), save: (idNow) => onUpdateReport?.(idNow(reportId), next), fallback: "The report was not saved." })
    setSaving(undefined)
    /* What was changed stays on screen, so nothing is lost and Save works again. */
    if (failed) toast.error(failed.error)
  }
  const changeBoard = (id: string, change: Partial<AnalyticsBoard>, keep?: boolean) => {
    const before = boards.items.find((b) => b.id === id)
    if (keep && before) setSteps((list) => [...list.slice(-40), { id, cards: before.cards }])
    const next = { ...change, updated: stamp }
    void boards.change({ ids: [id], apply: patchItems<AnalyticsBoard>([id], next), save: (idNow) => onUpdateBoard?.(idNow(id), emptied(next)), fallback: "The board was not saved." }).then((failed) => failed && !failed.replaced && toast.error(failed.error))
  }
  const lastStep = board && steps.findLast((s) => s.id === board.id)
  const undoBoard = () => {
    if (!lastStep) return
    setSteps((list) => list.filter((s) => s !== lastStep))
    changeBoard(lastStep.id, { cards: lastStep.cards })
  }
  const createBoard = async (name: string): Promise<string | void> => {
    const id = newId("board")
    const next: AnalyticsBoard = { id, name, cards: [], by: me.id, updated: stamp }
    const failed = await boards.change({ ids: [id], apply: addItem(next, true), save: () => onCreateBoard!(next), fallback: "The board was not made.", creates: true })
    if (failed) return failed.error
    go({ at: "board", id })
  }
  const remove = (what: "report" | "board", id: string) => {
    setDialog(null)
    if (page.at === what && "id" in page) go({ at: what === "report" ? "reports" : "home" })
    const run = what === "report" ? reports.change({ ids: [id], apply: dropItems([id]), save: (idNow) => onDeleteReport?.(idNow(id)), fallback: "The report was not deleted." }) : boards.change({ ids: [id], apply: dropItems([id]), save: (idNow) => onDeleteBoard?.(idNow(id)), fallback: "The board was not deleted." })
    void run.then((failed) => (failed ? toast.error(failed.error) : toast(`The ${what} is deleted`)))
  }
  const noteActions: NoteActions = {
    add: onCreateNote && (async (note) => {
      const next = { ...note, id: newId("note"), by: me.id }
      const failed = await notes.change({ ids: [next.id], apply: addItem<AnalyticsNote>(next, true), save: () => onCreateNote(next), fallback: "The note was not saved.", creates: true })
      return failed?.error
    }),
    change: onUpdateNote && (async (id, change) => (await notes.change({ ids: [id], apply: patchItems([id], change), save: (idNow) => onUpdateNote(idNow(id), emptied(change)), fallback: "The note was not saved." }))?.error),
    remove: onDeleteNote && ((id) => void notes.change({ ids: [id], apply: dropItems([id]), save: (idNow) => onDeleteNote(idNow(id)), fallback: "The note was not deleted." }).then((failed) => failed && toast.error(failed.error))),
  }
  const copyLink = linkTo && (() => void navigator.clipboard.writeText(new URL(linkTo(page), window.location.href).href).then(() => toast("The link is copied"), () => toast.error("The link was not copied")))

  /* These work while something is typed too, so they are not in useKeys. */
  const quick = React.useRef<(e: KeyboardEvent) => void>(() => {})
  React.useLayoutEffect(() => {
    quick.current = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return
      const typing = (e.target as HTMLElement | null)?.closest?.("input, textarea, [contenteditable=true]")
      const key = e.key.toLowerCase()
      if (key === "k") {
        e.preventDefault()
        setSearch((open) => !open)
      } else if (key === "s" && page.at === "report" && (onUpdateReport || onCreateReport)) {
        e.preventDefault()
        if (report && (!saved || !same(report, saved))) void saveReport()
      } else if (key === "z" && !typing && (page.at === "report" || page.at === "board")) {
        e.preventDefault()
        if (page.at === "board") undoBoard()
        else if (e.shiftKey) redo()
        else undo()
      }
    }
  })
  React.useEffect(() => {
    const press = (e: KeyboardEvent) => quick.current(e)
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [])
  useKeys((e) => e.key === "?" && setDialog({ kind: "keys" }))

  const openMenu = () => (wide ? setRail(false) : setMenu(true))
  const canCreate = !!onCreateReport || !!onCreateBoard
  const newReport = onCreateReport && ((kind: ReportKind) => openNew(kind))
  const sidebar = (
    <Sidebar
      {...{ project, projectNote, projects, onProjectChange, onSignOut, appName, logo, upgradeHref, onNavigate, me, page, go }}
      boards={boards.items}
      boardId={board?.id ?? homeBoard?.id}
      createOpen={defaultOpen === "create"}
      onSearch={() => (setMenu(false), setSearch(true))}
      onNewReport={newReport}
      onNewBoard={onCreateBoard && (() => (setMenu(false), setDialog({ kind: "board" })))}
      onKeys={() => (setMenu(false), setDialog({ kind: "keys" }))}
      onHide={wide ? () => setRail(true) : undefined}
      waiting={!!loading}
      canCreate={canCreate}
    />
  )
  const bare = (children: React.ReactNode) => (
    <>
      <PageHead onMenu={openMenu} className="min-[1180px]:hidden min-[1180px]:group-data-rail/shell:flex"><span className="truncate text-[13px] font-medium">{project}</span></PageHead>
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </>
  )
  let body: React.ReactNode
  if (loading)
    body = bare(
      <div role="status" className="grid content-start gap-6 px-8 pt-8 max-md:px-4">
        <h1 className="sr-only">Loading your numbers</h1>
        <span className="h-8 w-[60%] animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-[6px] bg-fill" />
        <ChartWait tall={320} />
        {[0, 1, 2, 3].map((i) => <span key={i} className="h-6 animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-[4px] bg-fill" />)}
      </div>
    )
  else if (error)
    body = bare(
      <div role="alert" className="m-auto grid max-w-sm justify-items-center gap-3 px-6 text-center">
        <CircleAlertIcon play="none" className="size-7 text-danger-ink" />
        <h1 className="text-[17px] font-semibold">Your numbers did not load</h1>
        <p className="text-[13px] leading-5 text-ink-2">{error}</p>
        {onRetry && <button type="button" onClick={onRetry} className={strong}>Try again</button>}
      </div>
    )
  else if (report && draft)
    body = (
      <ReportPage
        key={reportId}
        report={report}
        isNew={!saved}
        dirty={!saved || !same(report, saved)}
        saving={saving === reportId}
        canUndo={draft.past.length > 0}
        canRedo={draft.next.length > 0}
        edit={edit}
        undo={undo}
        redo={redo}
        onSave={saved ? onUpdateReport && (() => void saveReport()) : onCreateReport && (() => setDialog({ kind: "save" }))}
        onSaveAs={onCreateReport && (() => setDialog({ kind: "save", as: true }))}
        onClose={() => go(homeBoard ? { at: "board", id: homeBoard.id } : { at: "home" })}
        onDuplicate={() => openNew(report.kind, { report: { ...report, name: `${report.name} copy` } })}
        onDelete={onDeleteReport && (() => setDialog({ kind: "delete", what: "report", id: report.id, name: report.name }))}
        onCopyLink={copyLink}
        onAddToBoard={onUpdateBoard && ((id) => {
          changeBoard(id, { cards: [...(boards.items.find((b) => b.id === id)?.cards ?? []), { id: newId("card"), report: report.id, wide: 6, tall: 240 }] }, true)
          toast(`It is on ${boards.items.find((b) => b.id === id)?.name}`)
        })}
        onBoard={(id) => go({ at: "board", id })}
        onUser={setPerson}
        onMenu={openMenu}
        board={homeBoard}
        boards={boards.items}
        project={project}
        people={people}
        notes={notes.items}
        noteActions={noteActions}
        defaultOpen={defaultOpen}
      />
    )
  else if (board)
    body = (
      <BoardPage
        key={boards.keyOf(board.id)}
        board={board}
        reports={reports.items}
        notes={notes.items}
        project={project}
        onOpen={(id) => go({ at: "report", id })}
        onHome={() => go({ at: "home" })}
        onMenu={openMenu}
        onChange={onUpdateBoard && ((change, keep) => changeBoard(board.id, change, keep))}
        onDelete={onDeleteBoard && (() => setDialog({ kind: "delete", what: "board", id: board.id, name: board.name }))}
        onCopyLink={copyLink}
        onNewReport={onCreateReport && ((kind) => openNew(kind, { board: board.id }))}
        onUndo={lastStep ? undoBoard : undefined}
      />
    )
  else if (page.at === "events") body = bare(<EventsPage onUser={setPerson} />)
  else if (page.at === "users") body = bare(<UsersPage onUser={setPerson} />)
  else if (page.at === "properties") body = bare(<PropertiesPage onAsk={onCreateReport && ((event) => openNew("insights", { event }))} />)
  else if (page.at === "reports")
    body = bare(<ReportsPage reports={reports.items} boards={boards.items} people={people} onOpen={(id) => go({ at: "report", id })} onNew={newReport && (() => newReport("insights"))} onDelete={onDeleteReport && ((id) => setDialog({ kind: "delete", what: "report", id, name: reports.items.find((r) => r.id === id)?.name ?? "" }))} />)
  else if (page.at !== "home") body = bare(<Blank title={`This ${page.at} is gone`} tall={420}><p>It was deleted, or the link is wrong.</p></Blank>)
  else body = bare(<HomePage {...{ me, setupHref, onNavigate }} reports={reports.items} boards={boards.items} notes={notes.items} people={people} onReport={(id) => go({ at: "report", id })} onBoard={(id) => go({ at: "board", id })} onReports={() => go({ at: "reports" })} onQuick={(r) => openNew("insights", { report: { ...r, name: "" } })} />)

  return (
    <ScopeContext.Provider value={scope}>
      <TooltipProvider delayDuration={400}>
        <div data-violet-motion data-density="comfortable" data-rail={rail || undefined} className={cn(look, "group/shell relative flex h-svh overflow-hidden bg-page text-[13px] text-ink", className)}>
          <style>{MOTION}</style>
          {!rail && <aside aria-label="Menu" className="flex w-[250px] shrink-0 flex-col border-e border-line bg-canvas max-[1179px]:hidden">{sidebar}</aside>}
          {!wide && (
            <Sheet open={menu} onOpenChange={setMenu}>
              <SheetContent side="left" showCloseButton={false} className={cn(look, "flex w-[280px] flex-col gap-0 bg-canvas p-0 text-ink")} data-density="comfortable">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Pages and boards</SheetDescription>
                {sidebar}
              </SheetContent>
            </Sheet>
          )}
          <div className="relative flex min-w-0 flex-1 flex-col">{body}</div>

          <UserSheet id={person} onClose={() => setPerson(undefined)} />
          <SearchDialog open={search} onOpenChange={setSearch} reports={reports.items} boards={boards.items} go={go} onNew={newReport} onUser={setPerson} onAsk={onCreateReport && ((event) => openNew("insights", { event }))} />
          <Dialog open={!!dialog} onOpenChange={(open) => !open && setDialog(null)}>
            <DialogContent className={cn(look, "gap-4 rounded-[8px] bg-raised p-6 text-ink sm:max-w-[400px]")} data-density="comfortable">
              {dialog?.kind === "save" && report && (
                <SaveForm title={dialog.as ? "Save as a new report" : "Save the report"} name={dialog.as ? `${report.name} copy` : report.name} description={report.description} board={dialog.as ? undefined : draft?.board} boards={onUpdateBoard ? boards.items : NONE} onCancel={() => setDialog(null)} onSave={async (name, description, boardId) => {
                  const failed = await createReport({ ...report, name, description }, boardId)
                  if (!failed) {
                    /* The one it came from goes back to how it was saved. */
                    if (dialog.as && reportId) setDrafts((all) => Object.fromEntries(Object.entries(all).filter(([key]) => key !== reportId)))
                    setDialog(null)
                  }
                  return failed
                }} />
              )}
              {dialog?.kind === "board" && (
                <SaveForm title="Make a board" name="" noun="board" onCancel={() => setDialog(null)} onSave={async (name) => {
                  const failed = await createBoard(name)
                  if (!failed) setDialog(null)
                  return failed
                }} />
              )}
              {dialog?.kind === "keys" && <KeysList />}
              {dialog?.kind === "delete" && (
                <>
                  <DialogTitle className="text-[16px]">Delete {dialog.name || `this ${dialog.what}`}?</DialogTitle>
                  <DialogDescription className="text-[13px] leading-5 text-ink-2">{dialog.what === "report" ? "It goes for everyone, and boards that show it lose their card." : "It goes for everyone. The reports on it stay."}</DialogDescription>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setDialog(null)} className={button}>Cancel</button>
                    <button type="button" onClick={() => remove(dialog.what, dialog.id)} className={cn(strong, "bg-(--stop) hover:bg-[color-mix(in_srgb,var(--stop),black_15%)]")}>Delete</button>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </TooltipProvider>
    </ScopeContext.Provider>
  )
}

function SaveForm({ title, name: first, description: words, board, boards = NONE, noun = "report", onSave, onCancel }: { title: string; name: string; description?: string; board?: string; boards?: AnalyticsBoard[]; noun?: string; onSave: (name: string, description?: string, board?: string) => Promise<string | void>; onCancel: () => void }) {
  const [name, setName] = React.useState(first)
  const [description, setDescription] = React.useState(words ?? "")
  const [on, setOn] = React.useState(board ?? "")
  const [state, setState] = React.useState<{ busy?: boolean; error?: string }>({})
  const id = React.useId()
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!name.trim()) return setState({ error: `Give the ${noun} a name.` })
        setState({ busy: true })
        const failed = await onSave(name.trim(), description.trim() || undefined, on || undefined)
        if (failed) setState({ error: failed })
      }}
    >
      <DialogTitle className="text-[16px]">{title}</DialogTitle>
      <DialogDescription className="sr-only">Give it a name, so others can find it.</DialogDescription>
      <label className="grid gap-1.5 text-[13px] font-medium">
        Name
        <input autoFocus value={name} onChange={(e) => setName(e.target.value)} aria-invalid={state.error ? true : undefined} aria-describedby={state.error ? id : undefined} className={cn(field, "font-normal")} />
      </label>
      {noun === "report" && (
        <label className="grid gap-1.5 text-[13px] font-medium">
          Description
          <input value={description} onChange={(e) => setDescription(e.target.value)} className={cn(field, "font-normal")} />
        </label>
      )}
      {boards.length > 0 && (
        <div className="grid justify-items-start gap-1.5 text-[13px] font-medium">
          Board
          <Choose label="Board" value={on} options={[{ value: "", label: "No board" }, ...boards.map((b) => ({ value: b.id, label: b.name }))]} onChange={setOn} className={cn(button, "h-9 w-full justify-between px-2.5 max-md:h-10")} />
        </div>
      )}
      {state.error && <p id={id} role="alert" className="text-[12.5px] text-danger-ink">{state.error}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={button}>Cancel</button>
        <button type="submit" disabled={state.busy} className={cn(strong, "min-w-20")}>{state.busy ? <Spinner className="size-4" /> : noun === "board" ? "Make it" : "Save"}</button>
      </div>
    </form>
  )
}

const KEYS: [string, string[]][] = [
  ["Search everything", ["⌘", "K"]],
  ["Save the report", ["⌘", "S"]],
  ["Undo", ["⌘", "Z"]],
  ["Redo", ["⌘", "Shift", "Z"]],
  ["Chart and table", ["1"]],
  ["Only the chart", ["2"]],
  ["Only the table", ["3"]],
  ["Go along the chart", ["←", "→"]],
  ["From line to line", ["↑", "↓"]],
  ["The menu of a point", ["Enter"]],
  ["These keys", ["?"]],
]
function KeysList() {
  return (
    <>
      <DialogTitle className="text-[16px]">Keys</DialogTitle>
      <DialogDescription className="sr-only">What the keyboard can do here. On Windows, Ctrl is the key with the loop.</DialogDescription>
      <ul className="grid">
        {KEYS.map(([what, keys]) => (
          <li key={what} className="flex min-h-9 items-center justify-between gap-4 border-b border-line-soft text-[13px] last:border-b-0">
            {what}
            <span className="flex gap-1">{keys.map((k) => <kbd key={k} className="grid h-6 min-w-6 place-items-center rounded-[4px] bg-fill px-1.5 text-[12px] font-medium text-ink-2">{k}</kbd>)}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function SearchDialog({ open, onOpenChange, reports, boards, go, onNew, onUser, onAsk }: { open: boolean; onOpenChange: (open: boolean) => void; reports: AnalyticsReport[]; boards: AnalyticsBoard[]; go: (page: AnalyticsPage) => void; onNew?: (kind: ReportKind) => void; onUser: (id: string) => void; onAsk?: (event: string) => void }) {
  const scope = useScope()
  const [words, setWords] = React.useState("")
  const text = words.trim().toLowerCase()
  const hit = (...list: (string | null | undefined)[]) => !text || list.join(" ").toLowerCase().includes(text)
  const run = (what: () => void) => {
    onOpenChange(false)
    setWords("")
    what()
  }
  const people = text ? [...scope.data.users.values()].filter((u) => hit(u.name)).slice(0, 6) : []
  const parts = [
    { title: "Boards", list: boards.filter((b) => hit(b.name, b.description)).map((b) => ({ id: `b${b.id}`, label: b.name, mark: <GridIcon play="none" className="size-4" />, run: () => go({ at: "board", id: b.id }) })) },
    { title: "Reports", list: reports.filter((r) => hit(r.name, r.description, r.kind)).map((r) => ({ id: `r${r.id}`, label: r.name, mark: <KindMark kind={r.kind} className="size-4" />, run: () => go({ at: "report", id: r.id }) })) },
    { title: "People", list: people.map((u) => ({ id: `u${u.id}`, label: u.name, mark: <Face name={u.name} className="size-5 text-[9px]" />, run: () => onUser(u.id) })) },
    { title: "Events", list: onAsk && text ? scope.events.filter((e) => e.name !== EVERY && hit(e.label)).map((e) => ({ id: `e${e.name}`, label: e.label, mark: <EventMark />, run: () => onAsk(e.name) })) : [] },
    {
      title: "Go to",
      list: [
        ...PAGES.filter((p) => hit(p.label)).map((p) => ({ id: `p${p.at}`, label: p.label, mark: <ArrowRightIcon play="none" className="size-4 rtl:-scale-x-100" />, run: () => go({ at: p.at }) })),
        ...(onNew ? KINDS.filter((k) => hit("New", k.label)).map((k) => ({ id: `n${k.value}`, label: `New ${k.label.toLowerCase()} report`, mark: <PlusIcon play="none" className="size-4" />, run: () => onNew(k.value) })) : []),
      ],
    },
  ].filter((p) => p.list.length)
  return (
    <CommandDialog open={open} onOpenChange={(next) => (onOpenChange(next), next || setWords(""))} title="Search" description="Boards, reports, people and events" shouldFilter={false} className={cn(look, "rounded-[10px] bg-raised text-ink")}>
      <CommandInput placeholder="Search boards, reports, people and events" value={words} onValueChange={setWords} className="text-[14px] max-md:text-[16px]" />
      <CommandList className="max-h-[420px] p-2">
        <CommandEmpty>Nothing has that name.</CommandEmpty>
        {parts.map((p) => (
          <CommandGroup key={p.title} heading={p.title}>
            {p.list.map((i) => (
              <CommandItem key={i.id} value={i.id} onSelect={() => run(i.run)} className="rounded-[5px] text-[13px] font-medium data-[selected=true]:text-(--violet) max-md:min-h-11">
                {i.mark}
                <span className="truncate">{i.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}

const PAGES = [
  { at: "home" as const, label: "Home" },
  { at: "events" as const, label: "Events" },
  { at: "users" as const, label: "Users" },
  { at: "properties" as const, label: "Names" },
  { at: "reports" as const, label: "Reports" },
]
type SidebarProps = Pick<VioletAnalyticsScreenProps, "onProjectChange" | "onSignOut" | "logo" | "upgradeHref" | "onNavigate"> & {
  project: string
  projectNote: string
  projects: { id: string; name: string }[]
  appName: string
  me: { name: string; email?: string }
  page: AnalyticsPage
  go: (page: AnalyticsPage) => void
  boards: AnalyticsBoard[]
  boardId?: string
  createOpen: boolean
  canCreate: boolean
  waiting: boolean
  onSearch: () => void
  onNewReport?: (kind: ReportKind) => void
  onNewBoard?: () => void
  onKeys: () => void
  onHide?: () => void
}
function Sidebar({ project, projectNote, projects, onProjectChange, onSignOut, appName, logo, upgradeHref, onNavigate, me, page, go, boards, boardId, createOpen, canCreate, waiting, onSearch, onNewReport, onNewBoard, onKeys, onHide }: SidebarProps) {
  const [data, setData] = React.useState(true)
  const [shut, setShut] = React.useState<string[]>([])
  const row = "flex h-8 w-full shrink-0 items-center rounded-[6px] text-start text-[13px] font-medium transition-colors duration-(--motion-fast) focus-ring hover:bg-(--row-over) max-md:h-10"
  const here = (on: boolean) => cn(on && "bg-(--row-on) hover:bg-(--row-on)")
  const hasMenu = (projects.length > 1 && !!onProjectChange) || !!onSignOut
  const parts = [
    { title: "Favourites", list: boards.filter((b) => b.starred) },
    { title: "Pinned", list: boards.filter((b) => b.pinned) },
    { title: "Your boards", list: boards.filter((b) => !b.pinned) },
  ].filter((p) => p.list.length)
  /* The board of a report is lit once, in the last list that has it. */
  const lit = parts.findLastIndex((p) => p.list.some((b) => b.id === boardId))
  const top = (
    <>
      <span aria-hidden="true" className="grid size-[21px] shrink-0 place-items-center">{logo ?? <LayersIcon play="none" className="size-5" />}</span>
      <span className="min-w-0 flex-1 text-start">
        <span className="block truncate text-[13px] leading-[18px] font-medium">{project}</span>
        <span className="block truncate text-[12px] leading-[17px] text-ink-2">{projectNote}</span>
      </span>
    </>
  )
  return (
    <>
      <div className="shrink-0 px-2 pt-[13px]">
        {hasMenu ? (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`${appName}, ${project}`} className="flex h-[43px] w-full items-center gap-3 rounded-[6px] ps-2 pe-2.5 focus-ring hover:bg-(--row-over)">
              {top}
              <ChevronDownIcon play="none" className="size-4" />
            </DropdownMenuTrigger>
            <MenuList className="w-[234px]">
              {projects.length > 1 && onProjectChange && (
                <>
                  <DropdownMenuLabel>Projects</DropdownMenuLabel>
                  {projects.map((p) => <DropdownMenuItem key={p.id} className={cn(item, p.name === project && itemOn)} onSelect={() => p.name !== project && onProjectChange(p.id)}><span className="truncate">{p.name}</span></DropdownMenuItem>)}
                </>
              )}
              {onSignOut && (
                <>
                  {projects.length > 1 && <DropdownMenuSeparator className="mx-0 my-1.5" />}
                  <DropdownMenuLabel className="truncate">{me.email ?? me.name}</DropdownMenuLabel>
                  <DropdownMenuItem className={item} onSelect={onSignOut}>Log out</DropdownMenuItem>
                </>
              )}
            </MenuList>
          </DropdownMenu>
        ) : (
          <div className="flex h-[43px] items-center gap-3 ps-2 pe-2.5">{top}</div>
        )}
        {canCreate && (
          <DropdownMenu defaultOpen={createOpen}>
            <DropdownMenuTrigger className={cn(strong, "mt-3 w-full justify-start gap-2 ps-3 pe-2.5")}>
              <PlusIcon play="none" className="size-4" />
              Create new
              <ChevronDownIcon play="none" className="ms-auto size-3.5" />
            </DropdownMenuTrigger>
            <MenuList className="w-72">
              {onNewBoard && (
                <DropdownMenuItem className={cn(item, "items-start")} onSelect={onNewBoard}>
                  <GridIcon play="none" className="mt-0.5 size-[19px]" />
                  <span>Board<span className="block text-[12px] font-normal text-ink-2">Reports side by side, with words</span></span>
                </DropdownMenuItem>
              )}
              {onNewReport && KINDS.map((k) => (
                <DropdownMenuItem key={k.value} className={cn(item, "items-start")} onSelect={() => onNewReport(k.value)}>
                  <KindMark kind={k.value} className="mt-0.5" />
                  <span>{k.label}<span className="block text-[12px] font-normal text-ink-2">{k.hint}</span></span>
                </DropdownMenuItem>
              ))}
            </MenuList>
          </DropdownMenu>
        )}
      </div>
      <nav aria-label="Pages" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-2 pb-4">
        <button type="button" onClick={onSearch} className={cn(row, "ps-2.5 pe-2")}>
          <SearchIcon play="none" className="size-[17px]" />
          <span className="flex-1 ps-[11px]">Search</span>
          <span aria-hidden="true" className="text-[12px] font-normal text-ink-2 max-md:hidden">⌘ + K</span>
        </button>
        <button type="button" aria-current={page.at === "home" ? "page" : undefined} onClick={() => go({ at: "home" })} className={cn(row, "ps-2.5", here(page.at === "home"))}>
          <HomeIcon play="none" className="size-[17px]" />
          <span className="ps-[11px]">Home</span>
        </button>
        <button type="button" aria-expanded={data} onClick={() => setData(!data)} className={cn(row, "ps-2.5 pe-2.5")}>
          <TableIcon play="none" className="size-[17px]" />
          <span className="flex-1 ps-[11px]">Data</span>
          <ChevronDownIcon play="none" className={cn("size-4 transition-transform", !data && "-rotate-90")} />
        </button>
        {data && PAGES.slice(1, 4).map((p) => <button key={p.at} type="button" aria-current={page.at === p.at ? "page" : undefined} onClick={() => go({ at: p.at })} className={cn(row, "ps-[38px]", here(page.at === p.at))}>{p.label}</button>)}
        <button type="button" aria-current={page.at === "reports" ? "page" : undefined} onClick={() => go({ at: "reports" })} className={cn(row, "ps-2.5", here(page.at === "reports"))}>
          <LayersIcon play="none" className="size-[17px]" />
          <span className="ps-[11px]">Reports</span>
        </button>
        <hr className="mt-[11px] mb-[13px] border-line" />
        {waiting && [0, 1, 2, 3].map((i) => <span key={i} aria-hidden="true" className="mx-2 mb-3 block h-5 animate-[violet-pulse_1.6s_ease-in-out_infinite] rounded-[4px] bg-(--row-on)" />)}
        {!waiting && parts.map((p, n) => {
          const isShut = shut.includes(p.title)
          return (
            <section key={p.title} className="mb-[14px]">
              <h2>
                <button type="button" aria-expanded={!isShut} onClick={() => setShut((list) => (isShut ? list.filter((t) => t !== p.title) : [...list, p.title]))} className="flex h-7 items-center gap-[7px] rounded-[4px] ps-[5px] pe-2 text-[11px] font-medium tracking-[0.09em] text-ink-2 uppercase focus-ring hover:text-ink max-md:h-10">
                  <ChevronDownIcon play="none" className={cn("size-3 transition-transform", isShut && "-rotate-90")} />
                  {p.title}
                </button>
              </h2>
              {!isShut && (
                <ul className="mt-[5px]">
                  {p.list.map((b) => {
                    const on = n === lit && b.id === boardId
                    return <li key={b.id}><button type="button" aria-current={on ? "page" : undefined} onClick={() => go({ at: "board", id: b.id })} className={cn(row, "h-[38px] px-2 max-md:h-11", here(on))}><span className="truncate">{b.name}</span></button></li>
                  })}
                </ul>
              )}
            </section>
          )
        })}
      </nav>
      <div className="shrink-0 border-t border-line px-1 pt-[5px]">
        {upgradeHref && (
          <a href={upgradeHref} onClick={(e) => followLink(e, upgradeHref, onNavigate)} className="flex h-[31px] items-center justify-center gap-2.5 rounded-[5px] bg-(--plan) text-[13px] font-medium text-(--plan-ink) focus-ring hover:brightness-95">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1} strokeLinejoin="round" aria-hidden="true"><path d="M4.5 2.5h7L14.5 6 8 13.8 1.5 6zM1.5 6h13M5.8 6L8 13.5 10.2 6 8 2.5z" /></svg>
            Upgrade plan
          </a>
        )}
        <div className="flex h-[43px] items-center justify-between px-1.5">
          <Hint label="Keys" keys="?"><button type="button" aria-label="Keys" onClick={onKeys} className={quiet}><CircleHelpIcon play="none" className="size-[18px]" /></button></Hint>
          {onHide && (
            <Hint label="Hide the menu">
              <button type="button" aria-label="Hide the menu" onClick={onHide} className={quiet}>
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 8H5.5M8.5 5l-3 3 3 3M2 3v10" /></svg>
              </button>
            </Hint>
          )}
        </div>
      </div>
    </>
  )
}
