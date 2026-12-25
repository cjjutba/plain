"use client"

import "@fontsource-variable/inter"

import * as React from "react"
import { flushSync } from "react-dom"

import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BellIcon } from "@/components/icons/bell"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { ClipboardIcon } from "@/components/icons/clipboard"
import { ClockIcon } from "@/components/icons/clock"
import { CloudAlertIcon } from "@/components/icons/cloud-alert"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { FlagIcon } from "@/components/icons/flag"
import { InboxIcon } from "@/components/icons/inbox"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { LockIcon } from "@/components/icons/lock"
import { LogOutIcon } from "@/components/icons/log-out"
import { MapPinIcon } from "@/components/icons/map-pin"
import { MenuIcon } from "@/components/icons/menu"
import { MinusIcon } from "@/components/icons/minus"
import { MoreIcon } from "@/components/icons/more"
import { PlusIcon } from "@/components/icons/plus"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SlidersIcon } from "@/components/icons/sliders"
import { SparklesIcon } from "@/components/icons/sparkles"
import { SunIcon } from "@/components/icons/sun"
import { TrashIcon } from "@/components/icons/trash"
import { UserIcon } from "@/components/icons/user"
import { VideoIcon } from "@/components/icons/video"
import { XIcon } from "@/components/icons/x"
import { ZapIcon } from "@/components/icons/zap"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { attempt, followLink, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, restoreItems, useSavedList, type Created, type Failed } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"

/*
 * A calendar and the todos that go on it, side by side. A slim rail, a column
 * of todos, and a week of soft blocks. Drag over an empty hour to make an
 * event, drag a block to move it, pull its edge to make it longer, and drag a
 * todo onto the hour you will do it. The bar at the bottom reads plain words,
 * such as "lunch with Ana fri 1pm".
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, so nothing outside it changes. Change the colours
 * here. --glass is what cards and menus are made of, --weekend the days off,
 * --now the time line, --go the button that makes an event. The colours an
 * event can have are in TONES, under it.
 */
const look = cn(
  "[font-family:'Inter_Variable',system-ui,sans-serif] tracking-normal",
  "[--page:#fafafa] [--canvas:#fafafa] [--surface:#ffffff] [--fill:#ebebeb] [--field:#f2f2f2] [--hover:#ebebeb] [--picked:#dedede]",
  "[--glass:rgb(255_255_255/0.97)] [--weekend:#f6f6f6] [--line:#ebebeb] [--line-soft:#f2f2f2] [--line-strong:#dedede] [--line-field:#dedede] [--radius:10px] [--card-radius:18px] [--edge:#757575]",
  "[--ink:#0f0f0f] [--ink-2:#5c5c5c] [--ink-3:#707070] [--brand:#0b77bf] [--brand-ink:#ffffff] [--focus:#0b77bf] [--mark:#d5ecfb]",
  "[--now:#fd2b38] [--now-soft:#fbd9d9] [--badge:#dd1f2c] [--danger:#e5484d] [--danger-ink:#c4202c] [--on-tone:#111111] [--late:#8f5a00] [--go:#1d7f3e]",
  "[--elev-pop:0_0_0_1px_rgb(0_0_0/0.05),0_1px_3px_rgb(0_0_0/0.16),0_8px_18px_rgb(0_0_0/0.1)] [--elev-float:0_0_0_1px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.08)]",
  "dark:[--page:#0f0f0f] dark:[--canvas:#0f0f0f] dark:[--surface:#2b2b2b] dark:[--fill:#2e2e2e] dark:[--field:#212121] dark:[--hover:#3c3c3c] dark:[--picked:#3d3d3d]",
  "dark:[--glass:rgb(43_43_43/0.97)] dark:[--weekend:#131313] dark:[--line:#242424] dark:[--line-soft:#1b1b1b] dark:[--line-strong:#3a3a3a] dark:[--line-field:#3a3a3a] dark:[--edge:#8f8f8f]",
  "dark:[--ink:#f2f2f2] dark:[--ink-2:#b4b4b4] dark:[--ink-3:#a0a0a0] dark:[--brand:#52b9fa] dark:[--brand-ink:#08202f] dark:[--focus:#52b9fa] dark:[--mark:#17394e]",
  "dark:[--now:#ff4d62] dark:[--now-soft:#4d2027] dark:[--badge:#d8234a] dark:[--danger:#ff6166] dark:[--danger-ink:#ff8790] dark:[--late:#f4b73d] dark:[--go:#8ae0a8]",
  "dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.07),0_10px_28px_rgb(0_0_0/0.5)] dark:[--elev-float:0_0_0_1px_rgb(255_255_255/0.09)]"
)

/*
 * One colour in five steps: --t1 the block, --t2 and --t4 the bar and a chosen
 * block, --t8 and --t9 the words. In dark --t9 is the block and --t2 the words.
 * --t5 is the dot in a menu.
 */
const TONES = {
  cyan: "[--t1:#cdf0f6] [--t2:#9be2ee] [--t4:#38c5dd] [--t5:#06a9c6] [--t8:#265a63] [--t9:#274146]",
  blue: "[--t1:#cfeeff] [--t2:#a0ddff] [--t4:#41baff] [--t5:#119df0] [--t8:#2f5b73] [--t9:#324956]",
  indigo: "[--t1:#e0e0fc] [--t2:#c6c7fa] [--t4:#8285f4] [--t5:#6366f1] [--t8:#4d4e78] [--t9:#46475c]",
  purple: "[--t1:#ecdcff] [--t2:#dcc0ff] [--t4:#b372ff] [--t5:#a050ff] [--t8:#5d4678] [--t9:#4c415a]",
  fuchsia: "[--t1:#f7dafc] [--t2:#f0b5f9] [--t4:#e16bf2] [--t5:#d946ef] [--t8:#6c4273] [--t9:#533e56]",
  pink: "[--t1:#ffd6eb] [--t2:#ffb3da] [--t4:#ff5baf] [--t5:#ff329a] [--t8:#773c5a] [--t9:#573a49]",
  red: "[--t1:#ffd5d7] [--t2:#feb0b6] [--t4:#fd5561] [--t5:#fd2b38] [--t8:#78393e] [--t9:#57383a]",
  orange: "[--t1:#ffe1cc] [--t2:#ffc299] [--t4:#fe8533] [--t5:#fe6600] [--t8:#6f4427] [--t9:#533c2d]",
  yellow: "[--t1:#fdefcc] [--t2:#fbdf99] [--t4:#f6bf33] [--t5:#f0a900] [--t8:#6b5726] [--t9:#4f452b]",
  green: "[--t1:#ccf4da] [--t2:#99eab5] [--t4:#34d56b] [--t5:#01bd41] [--t8:#225d36] [--t9:#24422e]",
  teal: "[--t1:#d0f1ed] [--t2:#a1e3db] [--t4:#43c6b8] [--t5:#14b3a1] [--t8:#275853] [--t9:#273f3d]",
} as const

type PastelTone = keyof typeof TONES
const TONE_NAMES = Object.keys(TONES) as PastelTone[]

/* What a menu, a card and a window are made of. `data-density` goes on each of them too. */
const glass = "border-0 bg-(--glass) backdrop-blur-xl shadow-(--elev-pop)"
const menu = cn(look, glass, "rounded-[10px] p-[5px] text-[13px]")
const row = "min-h-[30px] rounded-[6px] px-2 text-[13px] pointer-coarse:min-h-10 [&_svg:not([class*='size-'])]:size-3.5"
const quiet = "inline-flex shrink-0 cursor-pointer items-center justify-center text-ink-2 transition-[background-color,color,scale] duration-150 ease-[ease] select-none hover:bg-hover hover:text-ink active:scale-[0.97] focus-ring disabled:pointer-events-none disabled:opacity-45 data-[state=open]:bg-(--picked) data-[state=open]:text-ink"
const iconButton = cn(quiet, "size-7 rounded-[8px] max-md:size-10")
const chip = "inline-flex h-7 shrink-0 cursor-pointer items-center gap-[5px] rounded-[8px] bg-surface px-2 text-[12px] font-semibold text-ink shadow-(--elev-float) transition-[background-color,scale] duration-150 ease-[ease] hover:bg-hover active:scale-[0.97] focus-ring max-md:h-10 dark:bg-fill"
const bareField = "min-w-0 bg-transparent outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"

/** The height of an hour at 100%, in pixels, and of a row at the top for whole days. */
const HOUR_TALL = 69.4
const LONG_TALL = 24
/** Times go in steps of this many minutes when you drag. */
const STEP = 15
/** An event that starts this long after another lies on it. Sooner, they share the width. */
const TITLE_ROOM = 45
/** How many a day in the month shows before "2 more". */
const MONTH_ROWS = 4

type PastelAnswer = "going" | "maybe" | "declined" | "waiting"
type PastelRepeat = "day" | "weekday" | "week" | "month"
type PastelMode = "day" | "week" | "month" | "agenda"

type PastelPerson = { id: string; name: string; email?: string }
type PastelGuest = { who: string; answer: PastelAnswer }

type PastelCalendar = {
  id: string
  name: string
  tone: PastelTone
  /** The account it belongs to. Calendars of one account are together in the menu. */
  group?: string
  hidden?: boolean | null
  /** Holidays and calendars of others. Its events can be read and not changed. */
  readOnly?: boolean
}

type PastelEvent = {
  id: string
  title: string
  /** What the clock says: "2026-12-16T10:30". "2026-12-18" is a whole day. */
  start: string
  /** The last day, for whole days. */
  end: string
  /** The id of its calendar. */
  calendar: string
  /** A colour of its own. Without it, the one of its calendar. */
  tone?: PastelTone | null
  /** Other calendars it is on. They peek out behind it. */
  also?: string[] | null
  note?: string | null
  where?: string | null
  /** The address of the video call. */
  call?: string | null
  guests?: PastelGuest[] | null
  /** Your own answer. Declined is struck through, maybe is striped. */
  answer?: PastelAnswer | null
  done?: boolean | null
  /** Others can still book this time. */
  free?: boolean | null
  private?: boolean | null
  /** Minutes before it starts. */
  remind?: number | null
  repeat?: PastelRepeat | null
  /** Days it leaves out, when it repeats. */
  skip?: string[] | null
}

type PastelList = { id: string; name: string; tone: PastelTone }
type PastelStep = { id: string; title: string; done?: boolean }

type PastelTodo = {
  id: string
  title: string
  note?: string | null
  /** The id of its list. Without one it is in the inbox. */
  list?: string | null
  /** When you will do it, a day or a time. Then it is on the calendar too. */
  start?: string | null
  /** How long it takes. */
  minutes?: number | null
  /** The day it has to be done, an ISO date. */
  due?: string | null
  done?: boolean | null
  steps?: PastelStep[] | null
}

/** The name of a time zone, and how many minutes its clock is ahead of the calendar's. */
type PastelZone = { name: string; ahead: number }
/** A page of your app in the rail. */
type PastelPage = { label: string; href: string; icon: React.ReactNode }
type PastelWindow = "calendars" | "display" | "view" | "search" | "shortcuts" | "free-times" | "schedule"

type Save<T> = (id: string, changes: Partial<T>) => SaveAnswer

type PastelActions = {
  /** Save a new event. Answer the saved one, or its id, to use the id of your server. */
  onCreateEvent?: (event: PastelEvent) => Created<PastelEvent>
  /** Only what changed. A value that was taken away is null. */
  onUpdateEvent?: Save<PastelEvent>
  onDeleteEvent?: (id: string) => SaveAnswer
  /** Every event, once a change is saved. On its own it is enough to change events. */
  onEventsChange?: (events: PastelEvent[]) => void
  onCreateTodo?: (todo: PastelTodo) => Created<PastelTodo>
  onUpdateTodo?: Save<PastelTodo>
  onDeleteTodo?: (id: string) => SaveAnswer
  onTodosChange?: (todos: PastelTodo[]) => void
  /** Hidden or shown. Without it the menu still hides calendars, until the page is loaded again. */
  onUpdateCalendar?: Save<PastelCalendar>
  /** Without it there is no button that makes a list. */
  onCreateList?: (list: PastelList) => Created<PastelList>
  /** Start a call now. */
  onMeet?: () => void
  onSignOut?: () => void
  onNavigate?: (href: string) => void
  onModeChange?: (mode: PastelMode) => void
  /** The first day that shows, an ISO date. */
  onDateChange?: (day: string) => void
  onRetry?: () => void
}

/*
 * Times. Everything is what the clock on the wall says, held as milliseconds
 * as if that clock were UTC. So the server and the browser agree, and no hour
 * is lost when the clocks change.
 */
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

function toMs(text: string) {
  const [day, time = "00:00"] = text.split("T")
  const [year, month, date] = day.split("-").map(Number)
  const [hour, minute] = time.split(":").map(Number)
  return Date.UTC(year, month - 1, date, hour, minute)
}
const two = (n: number) => String(n).padStart(2, "0")
const dayText = (ms: number) => new Date(ms).toISOString().slice(0, 10)
const timeText = (ms: number) => new Date(ms).toISOString().slice(0, 16)
const toText = (ms: number, whole: boolean) => (whole ? dayText(ms) : timeText(ms))
const isDay = (text: string) => !text.includes("T")
const dayOf = (ms: number) => Math.floor(ms / DAY) * DAY
const weekday = (ms: number) => new Date(ms).getUTCDay()
const isWeekend = (ms: number) => weekday(ms) % 6 === 0
const monthName = (ms: number) => MONTHS[new Date(ms).getUTCMonth()]
const dateOf = (ms: number) => new Date(ms).getUTCDate()
const yearOf = (ms: number) => new Date(ms).getUTCFullYear()
const weekStartOf = (ms: number, first: number) => dayOf(ms) - ((weekday(ms) - first + 7) % 7) * DAY
const monthStartOf = (ms: number) => dayOf(ms) - (dateOf(ms) - 1) * DAY
const addMonths = (ms: number, n: number) => Date.UTC(yearOf(ms), new Date(ms).getUTCMonth() + n, 1)
const near = (ms: number, step = STEP) => Math.round(ms / (step * MINUTE)) * step * MINUTE

/** "9:45 AM". */
function clock(ms: number) {
  const hour = Math.floor((((ms % DAY) + DAY) % DAY) / HOUR)
  return `${hour % 12 || 12}:${two(new Date(ms).getUTCMinutes())} ${hour < 12 ? "AM" : "PM"}`
}
/** "9:45 to 10:30 AM". The first half of the day is not said twice. */
function clocks(start: number, end: number) {
  const from = clock(start)
  const to = clock(end)
  return `${from.slice(-2) === to.slice(-2) ? from.slice(0, -3) : from} to ${to}`
}
const hourName = (hour: number) => (hour % 24 === 0 ? "" : hour === 12 ? "Noon" : `${hour % 12} ${hour < 12 ? "am" : "pm"}`)
const shortDay = (ms: number) => `${monthName(ms).slice(0, 3)} ${dateOf(ms)}`
const shortWeekday = (ms: number) => WEEKDAYS[weekday(ms)].slice(0, 3)
const longDay = (ms: number) => `${WEEKDAYS[weekday(ms)]}, ${monthName(ms)} ${dateOf(ms)}`
const length = (minutes: number) => (minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`)
function nearDay(ms: number, today: number) {
  const away = (dayOf(ms) - today) / DAY
  return away === 0 ? "Today" : away === 1 ? "Tomorrow" : away === -1 ? "Yesterday" : shortDay(ms)
}
/** The number of the week as ISO counts it, by the Thursday in it. */
function weekNumber(ms: number) {
  const thursday = weekStartOf(ms, 1) + 3 * DAY
  return 1 + Math.floor((thursday - Date.UTC(yearOf(thursday), 0, 1)) / (7 * DAY))
}

const REPEATS: Record<PastelRepeat, string> = { day: "Every day", weekday: "Every weekday", week: "Every week", month: "Every month" }
function repeatsOn(repeat: PastelRepeat, first: number, day: number) {
  if (repeat === "day") return true
  if (repeat === "weekday") return !isWeekend(day)
  if (repeat === "week") return ((day - first) / DAY) % 7 === 0
  return dateOf(day) === dateOf(first)
}

/** One block on the calendar: a day of an event, or a todo that has a time. `end` is the moment after it. */
type Entry = {
  key: string
  id: string
  kind: "event" | "todo"
  /** The day it is on in the event's own count. A repeating event leaves a day out by this. */
  day: string
  start: number
  end: number
  whole: boolean
  title: string
  tone: PastelTone
  bar: PastelTone
  also: PastelTone[]
  where?: string
  off: boolean
  maybe: boolean
  waiting: boolean
  locked: boolean
  done: boolean
  readOnly: boolean
  repeats: boolean
}

type Span = Pick<Entry, "start" | "end" | "whole">

function eventSpan(event: PastelEvent): Span {
  const whole = isDay(event.start)
  const start = toMs(event.start)
  return { start, end: whole ? Math.max(toMs(event.end), start) + DAY : Math.max(toMs(event.end), start + 5 * MINUTE), whole }
}

function eventEntries(event: PastelEvent, tones: Map<string, PastelCalendar>, from: number, to: number): Entry[] {
  const { start, end, whole } = eventSpan(event)
  const calendar = tones.get(event.calendar)
  const bar = calendar?.tone ?? "blue"
  const base = {
    id: event.id,
    kind: "event" as const,
    whole,
    title: event.title || "New event",
    tone: event.tone ?? bar,
    bar,
    also: (event.also ?? []).map((id) => tones.get(id)?.tone ?? "cyan"),
    where: event.where ?? undefined,
    off: event.answer === "declined" || !!event.done,
    maybe: event.answer === "maybe",
    waiting: event.answer === "waiting",
    locked: !!event.private,
    done: !!event.done,
    readOnly: !!calendar?.readOnly,
    repeats: !!event.repeat,
  }
  const at = (begin: number, day: string): Entry => ({ ...base, key: event.repeat ? `${event.id}/${day}` : event.id, day, start: begin, end: begin + end - start })
  if (!event.repeat) return end > from && start < to ? [at(start, dayText(start))] : []
  const list: Entry[] = []
  const first = dayOf(start)
  for (let day = Math.max(first, dayOf(from - (end - start))); day < to; day += DAY) {
    const text = dayText(day)
    const begin = day + (start - first)
    if (repeatsOn(event.repeat, first, day) && !event.skip?.includes(text) && begin + (end - start) > from) list.push(at(begin, text))
  }
  return list
}

function todoEntry(todo: PastelTodo, lists: Map<string, PastelList>): Entry | null {
  if (!todo.start) return null
  const whole = isDay(todo.start)
  const start = toMs(todo.start)
  const tone = lists.get(todo.list ?? "")?.tone ?? "blue"
  return {
    key: `${todo.id}/todo`,
    id: todo.id,
    kind: "todo",
    day: dayText(start),
    start,
    end: whole ? start + DAY : start + (todo.minutes ?? 30) * MINUTE,
    whole,
    title: todo.title,
    tone,
    bar: tone,
    also: [],
    off: !!todo.done,
    maybe: false,
    waiting: false,
    locked: false,
    done: !!todo.done,
    readOnly: false,
    repeats: false,
  }
}

/** The part of a block another one lies on: from where across it, from 0 to 1, and for how many hours down. */
type Cover = { from: number; hours: number }
type Placed = { entry: Entry; start: number; end: number; deep: number; column: number; columns: number; cover: Cover | null; order: number }

/**
 * Where the blocks of one day go. Two that start at almost the same time share
 * the width, and the later one lies half over the earlier. One that starts
 * later, while another still runs, lies on it a step to the side, so the name
 * of the one below stays in view.
 */
function arrange(entries: Entry[], day: number): Placed[] {
  const short = 15 * MINUTE
  const placed: Placed[] = []
  const groups: Placed[][] = []
  const sorted = entries
    .filter((entry) => !entry.whole && entry.start < day + DAY && entry.end > day)
    .sort((a, b) => a.start - b.start || b.end - a.end || (a.key < b.key ? -1 : 1))
  for (const entry of sorted) {
    const start = Math.max(entry.start, day)
    const item: Placed = { entry, start, end: Math.max(Math.min(entry.end, day + DAY), start + short), deep: 0, column: 0, columns: 1, cover: null, order: placed.length }
    const under = placed.filter((other) => other.end > start)
    const beside = under.findLast((other) => start - other.start < TITLE_ROOM * MINUTE)
    const group = beside && groups.find((one) => one.includes(beside))
    if (group) {
      item.deep = group[0].deep
      while (group.some((other) => other.column === item.column && other.end > start)) item.column += 1
      group.push(item)
      const columns = Math.max(...group.map((other) => other.column)) + 1
      for (const other of group) other.columns = columns
    } else {
      item.deep = under.length ? Math.max(...under.map((other) => other.deep)) + 1 : 0
      groups.push([item])
    }
    placed.push(item)
  }
  for (const group of groups)
    for (const item of group) {
      const next = group.find((other) => other.column === item.column + 1 && other.start < item.start + 40 * MINUTE && other.end > item.start)
      if (next) item.cover = { from: 1 / item.columns / wide(item), hours: (next.end - item.start) / HOUR }
    }
  return placed
}
/** How much of the day a block takes, from 0 to 1. All but the last run on under the next. */
const wide = ({ column, columns }: { column: number; columns: number }) => (column === columns - 1 ? 1 / columns : Math.min(1.68 / columns, 1 - column / columns))

type Bar = { entry: Entry; from: number; to: number; lane: number; opens: boolean; closes: boolean }

/** The whole days, in as few rows as they fit. `from` and `to` count the days that show. */
function lanes(entries: Entry[], days: number[]): Bar[] {
  const bars: Bar[] = []
  const last = days.length - 1
  entries
    .filter((entry) => entry.whole)
    .sort((a, b) => Number(a.readOnly) - Number(b.readOnly) || a.start - b.start || b.end - b.start - (a.end - a.start))
    .forEach((entry) => {
      const from = days.findIndex((day) => day < entry.end && day + DAY > entry.start)
      if (from < 0) return
      let to = from
      while (to < last && days[to + 1] < entry.end) to += 1
      let lane = 0
      while (bars.some((bar) => bar.lane === lane && bar.from <= to && bar.to >= from)) lane += 1
      bars.push({ entry, from, to, lane, opens: entry.start >= days[from], closes: entry.end <= days[to] + DAY })
    })
  return bars
}

/** What plain words say. Every part is there only when it was said. */
type Words = {
  kind: "event" | "todo"
  title: string
  start?: number
  end?: number
  whole: boolean
  due?: number
  repeat?: PastelRepeat
  list?: string
  calendar?: string
  guests: string[]
  where?: string
  /** The parts that were understood, so the field can mark them. */
  marks: [number, number][]
}
type Named = { id: string; name: string }
type Known = { now: number; minutes: number; people: Named[]; lists: Named[]; calendars: Named[]; as: "event" | "todo" | "any" }

const DAY_NAMES = "sun(?:day)?|mon(?:day)?|tue(?:s|sday)?|wed(?:s|nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?"
const MONTH_NAMES = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?"
const DAY_WORDS = `today|tonight|tomorrow|tmrw|(?:next |this )?(?:${DAY_NAMES})|next week|in \\d+ (?:day|week)s?|(?:${MONTH_NAMES})\\.? \\d{1,2}(?:st|nd|rd|th)?|\\d{1,2}(?:st|nd|rd|th)? (?:${MONTH_NAMES})|\\d{1,2}/\\d{1,2}`
const CLOCK_WORDS = "(\\d{1,2})(?::(\\d{2}))? ?(am|pm|a|p)?"
const HOURS: Record<string, number> = { noon: 12, midnight: 24, morning: 9, afternoon: 14, evening: 18, tonight: 20 }

/** "fri", "next monday", "dec 18", "in 3 days", as the start of that day. */
function readDay(text: string, today: number) {
  const words = text.toLowerCase()
  if (/^to(day|night)/.test(words)) return today
  if (/^(tomorrow|tmrw)/.test(words)) return today + DAY
  if (words === "next week") return weekStartOf(today, 1) + 7 * DAY
  const away = /^in (\d+) (day|week)/.exec(words)
  if (away) return today + Number(away[1]) * (away[2] === "week" ? 7 : 1) * DAY
  const slash = /^(\d{1,2})\/(\d{1,2})/.exec(words)
  const named = new RegExp(MONTH_NAMES).exec(words)
  if (slash || (named && /\d/.test(words))) {
    const month = slash ? Number(slash[1]) - 1 : MONTHS.findIndex((name) => name.toLowerCase().startsWith(named![0].slice(0, 3)))
    const day = Date.UTC(yearOf(today), month, slash ? Number(slash[2]) : Number(/\d+/.exec(words)![0]))
    return day < today - 60 * DAY ? Date.UTC(yearOf(today) + 1, month, dateOf(day)) : day
  }
  const target = WEEKDAYS.findIndex((name) => name.toLowerCase().startsWith(words.replace(/^(next|this) /, "").slice(0, 3)))
  if (words.startsWith("next ")) return weekStartOf(today, 1) + (7 + ((target + 6) % 7)) * DAY
  return today + ((target - weekday(today) + 7) % 7) * DAY
}

function readHour(hour: string, minute: string | undefined, half: string | undefined) {
  let n = Number(hour)
  if (n > 24 || Number(minute ?? 0) > 59) return null
  if (half) n = (n % 12) + (half.toLowerCase().startsWith("p") ? 12 : 0)
  else if (n < 8 && !minute) n += 12
  return n * HOUR + Number(minute ?? 0) * MINUTE
}

/**
 * Reads "lunch with Ana fri 1pm for 45m @Personal". What it understands is
 * taken out, and what is left is the title. Nothing leaves the browser.
 */
function readWords(text: string, { now, minutes, people, lists, calendars, as }: Known): Words {
  const today = dayOf(now)
  const marks: [number, number][] = []
  let rest = text
  const mark = (at: number, size: number) => marks.push([at, at + size])
  const take = (pattern: string, flags = "i") => {
    const found = new RegExp(pattern, flags).exec(rest)
    if (!found || !found[0]) return null
    mark(found.index, found[0].length)
    rest = rest.slice(0, found.index) + "\u0001".repeat(found[0].length) + rest.slice(found.index + found[0].length)
    return found
  }
  const words: Words = { kind: as === "any" ? "event" : as, title: "", whole: false, guests: [], marks }

  const asked = as !== "event" && !!take("^\\s*(?:todo|to do|task|remind me to|remember to)\\b:?")

  /* The longest name first, so "@Work travel" is not read as "@Work". */
  const named = [
    ...lists.map((item) => ({ ...item, set: () => (words.list = item.id) })),
    ...calendars.map((item) => ({ ...item, set: () => (words.calendar = item.id) })),
    ...people.map((item) => ({ ...item, set: () => words.guests.push(item.id) })),
    ...people.map((item) => ({ ...item, name: item.name.split(" ")[0], set: () => words.guests.push(item.id) })),
  ].sort((a, b) => b.name.length - a.name.length)
  for (const { name, set } of named) if (take(`@${name.replace(/[^a-z0-9 ]/gi, "\\$&")}(?![a-z\\d])`)) set()

  const every = take(`\\b(?:every (day|weekday|week|month|${DAY_NAMES})|daily|weekly|monthly)\\b`)
  if (every) {
    const what = (every[1] ?? every[0]).toLowerCase()
    words.repeat = what === "weekday" ? "weekday" : /^(day|daily)$/.test(what) ? "day" : /^month/.test(what) ? "month" : "week"
  }
  const due = take(`\\b(?:due|by|before) (${DAY_WORDS})\\b`)
  if (due) words.due = readDay(due[1], today)

  /* "dec 18 to 20" and "mon to wed" are days, not hours. */
  const days = take(`\\b(?:from )?(?:((?:${MONTH_NAMES})\\.? \\d{1,2}) ?(?:-|\\u2013|to|until) ?((?:(?:${MONTH_NAMES})\\.? )?\\d{1,2})|(${DAY_NAMES}) ?(?:-|\\u2013|to|until) ?(${DAY_NAMES}))\\b(?!:| ?[ap]m)`)

  let size = minutes * MINUTE
  const lasting = take("\\bfor (?:(an|half an) hour|(\\d+(?:\\.\\d+)?) ?(h|hours?|hrs?|m|mins?|minutes?))\\b") ?? take("\\b()(\\d+(?:\\.\\d+)?) ?(h|hours?|hrs?|mins?|minutes?)\\b")
  if (lasting) size = lasting[1] ? (lasting[1].toLowerCase() === "an" ? HOUR : HOUR / 2) : Number(lasting[2]) * (lasting[3].toLowerCase().startsWith("h") ? HOUR : MINUTE)

  let time: number | null = null
  let until: number | null = null
  const range = !days && take(`\\b(?:from )?${CLOCK_WORDS} ?(?:-|\\u2013|to|until) ?${CLOCK_WORDS}\\b(?!/)`)
  if (days) {
    const first = days[1] ?? days[3]
    const last = days[2] ?? days[4]
    words.start = readDay(first, today)
    words.end = readDay(/^\d/.test(last) ? first.replace(/\d+$/, last) : last, today) + DAY
    if (words.end <= words.start) words.end += days[3] ? 7 * DAY : words.start + DAY - words.end
    words.whole = true
  } else if (range) {
    const half = range[6] ?? range[3]
    until = readHour(range[4], range[5], half)
    time = readHour(range[1], range[2], range[3] ?? half)
    if (time !== null && until !== null && time >= until) {
      const said = !!range[3]
      /* "11 to 1pm" starts in the morning, and "10 to 1am" in the evening. */
      if (!said && time - 12 * HOUR >= 0 && time - 12 * HOUR < until) time -= 12 * HOUR
      else {
        if (!said && range[6] && time < 12 * HOUR) time += 12 * HOUR
        /* "10pm to 1am" ends on the next day. */
        until = time === until ? null : until + DAY
      }
    }
  } else {
    const at = take("\\b(?:at )?(\\d{1,2})(?::(\\d{2}))? ?(am|pm)\\b") ?? take("\\b(?:at )?(\\d{1,2}):(\\d{2})\\b") ?? take("\\bat (\\d{1,2})\\b")
    if (at) time = readHour(at[1], at[2], at[3])
    else {
      const part = take("\\b(?:at |in the )?(noon|midnight|morning|afternoon|evening)\\b")
      if (part) time = HOURS[part[1].toLowerCase()] * HOUR
    }
  }

  const said = !days && take(`\\b(?:on )?(${DAY_WORDS})\\b`)
  const everyName = every?.[1] && new RegExp(`^(?:${DAY_NAMES})$`, "i").test(every[1]) ? every[1] : null
  let day = said ? readDay(said[1], today) : everyName ? readDay(everyName, today) : null
  if (said && said[1].toLowerCase() === "tonight" && time === null) time = HOURS.tonight * HOUR
  /* A time that has gone by today means tomorrow. */
  if (day === null && time !== null) day = today + time < now ? today + DAY : today
  if (day === null && words.repeat && !days) day = today
  if (day !== null) {
    words.whole = time === null
    words.start = day + (time ?? 0)
    words.end = time === null ? words.start + DAY : until !== null && until > time ? day + until : words.start + size
  }
  words.kind = as !== "any" ? as : asked || words.start === undefined || words.due !== undefined || words.list ? "todo" : "event"

  if (words.kind === "event") {
    const place = take("\\bat ((?:the |[A-Z])[^\\u0001]*?)(?=\\s*(?:\\u0001|$| with ))", "")
    if (place) words.where = place[1].trim()
    /* The names stay in the title, "Lunch with Ana". */
    const together = /\bwith ([^\u0001]+)/i.exec(rest)
    for (const person of together ? people : []) {
      const first = person.name.split(" ")[0]
      const at = first && new RegExp(`(?<![\\p{L}\\p{N}])${first.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "iu").exec(together![1])
      if (!at || words.guests.includes(person.id)) continue
      words.guests.push(person.id)
      mark(together!.index + 5 + at.index, first.length)
    }
  }
  const title = rest
    .replace(/\u0001+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/(?:\s|^)(?:on|at|from|in|for|by)$/i, "")
    .replace(/^[,.]\s*|[,]\s*$/g, "")
  words.title = title && title[0].toUpperCase() + title.slice(1)
  marks.sort((a, b) => a[0] - b[0])
  return words
}

/** The same function on every render, that always runs the newest one. */
function useLatest<A extends unknown[], R>(run: (...args: A) => R) {
  const latest = React.useRef(run)
  React.useLayoutEffect(() => {
    latest.current = run
  })
  return React.useCallback((...args: A) => latest.current(...args), [])
}

const PHONE = "(max-width: 767px)"
function useMedia(query: string) {
  return React.useSyncExternalStore(
    React.useCallback(
      (changed) => {
        const media = window.matchMedia(query)
        media.addEventListener("change", changed)
        return () => media.removeEventListener("change", changed)
      },
      [query]
    ),
    () => window.matchMedia(query).matches,
    () => false
  )
}

function everyMinute(changed: () => void) {
  const timer = setInterval(changed, 10_000)
  return () => clearInterval(timer)
}
/** The time on the wall, to the minute. Unknown on the server, unless the app says it. */
function useNow(given?: string) {
  const here = React.useSyncExternalStore(
    everyMinute,
    () => {
      const now = new Date()
      return Math.floor((now.getTime() - now.getTimezoneOffset() * MINUTE) / MINUTE) * MINUTE
    },
    () => null
  )
  return given ? toMs(given) : here
}

/** What the pointer holds, and where it would land. Kept out of React's state, so a move draws the ghost and nothing else. */
type Held = {
  what: "new" | "move" | "start" | "end" | "todo"
  key?: string
  ids: string[]
  title: string
  tone: PastelTone
  span: Span | null
  /** The list under the pointer, "" for the inbox. */
  list?: string
  x: number
  y: number
}
function makeStore<T>(first: T) {
  let value = first
  const listeners = new Set<() => void>()
  return {
    get: () => value,
    set(next: T) {
      value = next
      listeners.forEach((listener) => listener())
    },
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
type HeldStore = ReturnType<typeof makeStore<Held | null>>
function useHeld<T>(store: HeldStore, pick: (held: Held | null) => T) {
  return React.useSyncExternalStore(
    store.subscribe,
    () => pick(store.get()),
    () => pick(null)
  )
}

/** The click that comes after letting go is the end of the drag. */
function swallowClick() {
  const stop = (event: Event) => {
    event.preventDefault()
    event.stopPropagation()
  }
  window.addEventListener("click", stop, { capture: true, once: true })
  setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0)
}

/**
 * Follows one press. A mouse drags after 4 pixels. A finger holds for a
 * quarter of a second first, so a swipe still scrolls. Escape lets go without
 * a change. `move` is asked on every frame, so the day can scroll at its edge.
 */
function follow(press: React.PointerEvent, { start, move, end }: { start: () => void; move: (x: number, y: number) => void; end: (kept: boolean) => void }) {
  const touch = press.pointerType === "touch"
  const pressed = press.target as Element
  const { clientX, clientY, pointerId } = press
  const listening = new AbortController()
  const { signal } = listening
  let at = [clientX, clientY] as const
  let held = false
  let over = false
  let frame = 0

  const tick = () => {
    move(...at)
    frame = requestAnimationFrame(tick)
  }
  const begin = () => {
    held = true
    start()
    tick()
  }
  const hold = touch ? setTimeout(begin, 250) : undefined
  function finish(kept: boolean) {
    if (over) return
    over = true
    clearTimeout(hold)
    cancelAnimationFrame(frame)
    listening.abort()
    if (!held) return
    if (kept) {
      swallowClick()
      move(...at)
    }
    end(kept)
  }
  function go(x: number, y: number) {
    at = [x, y]
    if (held || Math.hypot(x - clientX, y - clientY) < 4) return
    if (touch) finish(false)
    else begin()
  }
  const mine = (then: (event: PointerEvent) => void) => (event: PointerEvent) => event.pointerId === pointerId && then(event)
  window.addEventListener("pointermove", mine((event) => go(event.clientX, event.clientY)), { signal })
  window.addEventListener("pointerup", mine((event) => {
    at = [event.clientX, event.clientY]
    finish(true)
  }), { signal })
  window.addEventListener("pointercancel", mine(() => finish(false)), { signal })
  window.addEventListener("contextmenu", (event) => held && event.preventDefault(), { signal })
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !held) return
    event.preventDefault()
    event.stopPropagation()
    window.addEventListener("pointerup", swallowClick, { once: true })
    finish(false)
  }, { signal, capture: true })
  /* Touch events stay with the element the finger came down on, so it is followed there. */
  if (touch) {
    pressed.addEventListener("touchmove", (event) => {
      const finger = (event as TouchEvent).targetTouches[0]
      if (finger) go(finger.clientX, finger.clientY)
    }, { signal })
    pressed.addEventListener("touchend", () => finish(true), { signal })
    pressed.addEventListener("touchcancel", () => finish(false), { signal })
  }
}

type Step = { undo: () => void; redo: () => void }
/** What was done, so Cmd Z takes it back and Shift Cmd Z does it again. */
function useHistory() {
  const past = React.useRef<Step[]>([])
  const future = React.useRef<Step[]>([])
  return React.useMemo(
    () => ({
      /** Answers how to forget it, for a change that did not save. */
      add(step: Step) {
        past.current = [...past.current.slice(-49), step]
        future.current = []
        return () => {
          past.current = past.current.filter((other) => other !== step)
        }
      },
      /** What is done in here is one step. */
      batch(run: () => void) {
        const before = past.current
        past.current = []
        run()
        const steps = past.current
        past.current = steps.length ? [...before, { undo: () => steps.toReversed().forEach((step) => step.undo()), redo: () => steps.forEach((step) => step.redo()) }] : before
      },
      undo() {
        const step = past.current.pop()
        if (!step) return false
        future.current.push(step)
        step.undo()
        return true
      },
      redo() {
        const step = future.current.pop()
        if (!step) return false
        past.current.push(step)
        step.redo()
        return true
      },
    }),
    []
  )
}
type History = ReturnType<typeof useHistory>

type Saves<T extends { id: string }> = {
  items: T[]
  /** "event" or "todo", for the messages. */
  word: string
  create?: (item: T) => Created<T>
  update?: Save<T>
  remove?: (id: string) => SaveAnswer
  onChange?: (items: T[]) => void
  history: History
}
/** A list whose changes show right away, save behind it, and go back when the save fails. */
function useThings<T extends { id: string }>({ items, word, create, update, remove, onChange, history }: Saves<T>) {
  const list = useSavedList<T>({ defaultItems: items, onChange })
  function say(what: string, failed: Failed | undefined) {
    if (failed && !failed.replaced) toast.error(`${what} did not save`, { description: failed.error })
    return !failed
  }
  const doCreate = async (item: T, title: string) =>
    say(title, await list.change({ ids: [item.id], apply: addItem(item, true), save: create && (() => create(item)), creates: true, fallback: "It was taken out again. Try once more." }))
  const doUpdate = async (id: string, changes: Partial<T>, title: string) =>
    say(title, await list.change({ ids: [id], apply: patchItems<T>([id], changes), save: update && ((now) => update(now(id), emptied(changes))), fallback: "It is back as it was. Try once more." }))
  const doRemove = async (id: string, title: string) =>
    say(title, await list.change({ ids: [id], apply: dropItems<T>([id]), save: remove && ((now) => remove(now(id))), fallback: "It is back. Try once more." }))
  const doRestore = async (item: T, before: T[], title: string) =>
    say(title, await list.change({ ids: [item.id], apply: restoreItems([item.id], before), save: create && (() => create(item)), creates: true, fallback: "It could not be brought back." }))
  const find = (id: string) => list.current().find((item) => item.id === list.currentId(id))
  const nameOf = (item: T) => ("title" in item && item.title ? `“${item.title}”` : `The ${word}`)

  return {
    items: list.items,
    keyOf: list.keyOf,
    idNow: list.idNow,
    currentId: list.currentId,
    find,
    can: { create: !!(create || onChange), update: !!(update || onChange), remove: !!(remove || onChange) },
    async create(item: T) {
      const forget = !(remove || onChange) ? () => {} : history.add({ undo: () => doRemove(item.id, nameOf(item)), redo: () => doCreate(item, nameOf(item)) })
      const ok = await doCreate(item, nameOf(item))
      if (!ok) forget()
      return ok
    },
    async update(id: string, changes: Partial<T>) {
      const before = find(id)
      if (!before) return false
      const keys = (Object.keys(changes) as (keyof T)[]).filter((key) => JSON.stringify(before[key]) !== JSON.stringify(changes[key]))
      if (!keys.length) return true
      const next = Object.fromEntries(keys.map((key) => [key, changes[key]])) as Partial<T>
      const back = Object.fromEntries(keys.map((key) => [key, before[key]])) as Partial<T>
      const forget = history.add({ undo: () => doUpdate(id, back, nameOf(before)), redo: () => doUpdate(id, next, nameOf(before)) })
      const ok = await doUpdate(id, next, nameOf(before))
      if (!ok) forget()
      return ok
    },
    /** Changes one and adds another as one step. Both are saved or neither is. */
    async split(id: string, changes: Partial<T>, item: T) {
      const before = find(id)
      if (!before) return false
      const back = Object.fromEntries(Object.keys(changes).map((key) => [key, before[key as keyof T]])) as Partial<T>
      const title = nameOf(before)
      const again = "Try once more."
      /* When the second save fails, the first one is sent back too. */
      async function both(first: () => unknown, second: () => unknown, undoFirst: () => unknown) {
        const one = await attempt(first, again)
        if (!one.ok) return { error: one.message }
        const two = await attempt(second, again)
        if (two.ok) return { value: two.value }
        const undone = await attempt(undoFirst, again)
        return { error: undone.ok ? two.message : `${two.message} Only half of it was saved, so load the page again.` }
      }
      const make = async () =>
        say(title, await list.change({
          ids: [id, item.id],
          apply: (all, now) => addItem(item, true)(patchItems<T>([id], changes)(all, now), now),
          save: (create || update) && (async (now) => {
            const answer = await both(() => update?.(now(id), emptied(changes)), () => create?.(item), () => update?.(now(id), emptied(back)))
            if ("error" in answer) return answer
            return [{ id: now(id) }, (answer.value as T | undefined)?.id ? answer.value : { id: now(item.id) }]
          }),
          creates: true,
        }))
      const undo = async () =>
        say(title, await list.change({
          ids: [id, item.id],
          apply: (all, now) => dropItems<T>([item.id])(patchItems<T>([id], back)(all, now), now),
          save: (remove || update) && (async (now) => {
            const answer = await both(() => update?.(now(id), emptied(back)), () => remove?.(now(item.id)), () => update?.(now(id), emptied(changes)))
            return "error" in answer ? answer : undefined
          }),
        }))
      const forget = !(remove || onChange) ? () => {} : history.add({ undo, redo: make })
      const ok = await make()
      if (!ok) forget()
      return ok
    },
    async remove(id: string) {
      const before = list.current()
      const item = find(id)
      if (!item) return
      const undo = () => doRestore(item, before, nameOf(item))
      const forget = !(create || onChange) ? () => {} : history.add({ undo, redo: () => doRemove(id, nameOf(item)) })
      toast(`${nameOf(item)} was deleted`, {
        id: "pastel-deleted",
        action: create || onChange ? { label: "Undo", onClick: () => { forget(); undo() } } : undefined,
      })
      if (!(await doRemove(id, nameOf(item)))) {
        forget()
        toast.dismiss("pastel-deleted")
      }
    },
  }
}

/** An icon with its name in a tooltip, and the key that does the same. */
function Named({ name, keys, side = "bottom", children }: { name: string; keys?: string; side?: "top" | "bottom" | "left" | "right"; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} shortcut={keys} className={cn(look, "bg-ink text-page")} data-density="compact">
        {name}
      </TooltipContent>
    </Tooltip>
  )
}

function Dot({ tone, className }: { tone?: PastelTone; className?: string }) {
  return <span aria-hidden className={cn("size-[13px] shrink-0 rounded-full bg-(--t5)", TONES[tone ?? "blue"], className)} />
}

/** The mark in front of a list: a ring in its colour. */
function Ring({ tone, className }: { tone: PastelTone; className?: string }) {
  return <span aria-hidden className={cn("size-[15px] shrink-0 rounded-full border-2 border-(--t5)", TONES[tone], className)} />
}

function Face({ person, quiet, className }: { person: PastelPerson; quiet?: boolean; className?: string }) {
  const tone = TONE_NAMES[[...person.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % TONE_NAMES.length]
  return (
    <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-semibold", quiet ? "bg-(--picked) text-ink-2" : cn("bg-(--t2) text-(--on-tone)", TONES[tone]), className)}>
      {initials(person.name)}
    </span>
  )
}

function Key({ children, className }: { children: string; className?: string }) {
  return (
    <kbd aria-hidden className={cn("grid h-5 min-w-5 shrink-0 place-items-center rounded-[5px] bg-fill px-1 font-sans text-[11px] font-medium text-ink-2 max-md:hidden", className)}>
      {children}
    </kbd>
  )
}

/** A round square that ticks. The same in the list, on a card and on a step. */
function Tick({ checked, onChange, label, small }: { checked: boolean; onChange?: (checked: boolean) => void; label: string; small?: boolean }) {
  return (
    <Checkbox
      checked={checked}
      disabled={!onChange}
      onCheckedChange={(value) => onChange?.(value === true)}
      aria-label={label}
      className={cn("rounded-[7px] border-[1.75px] border-(--edge) bg-transparent after:-inset-3 disabled:opacity-60", small ? "size-[15px]" : "size-[17px]")}
    />
  )
}

/** The rows of a menu, with a little less air than the kit's own. */
function Row({ icon, keys, danger, onPick, disabled, children }: { icon?: React.ReactNode; keys?: string; danger?: boolean; onPick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <DropdownMenuItem className={row} variant={danger ? "destructive" : "default"} onSelect={onPick} disabled={disabled}>
      {icon}
      {children}
      {keys && <DropdownMenuShortcut className="font-sans text-[12px] max-md:hidden">{keys}</DropdownMenuShortcut>}
    </DropdownMenuItem>
  )
}

const menuProps = { className: menu, "data-density": "compact" as const, collisionPadding: 8 }

/* The three ways a block looks: soft, chosen, and struck through because it is off. */
function skin(entry: Pick<Entry, "off" | "maybe">, open: boolean) {
  const stripes = "bg-[repeating-linear-gradient(135deg,var(--a)_0_8px,var(--b)_8px_16px)]"
  if (open) return entry.maybe ? cn(stripes, "[--a:var(--t2)] [--b:color-mix(in_srgb,var(--t2),var(--t4)_40%)] text-(--on-tone)") : "bg-(--t4) text-(--on-tone) dark:bg-(--t2)"
  if (entry.off) return "bg-[color-mix(in_srgb,var(--t1),var(--page)_55%)] text-(--t8) line-through dark:bg-[color-mix(in_srgb,var(--t9),var(--page)_55%)] dark:text-[color-mix(in_srgb,var(--t2),var(--page)_30%)]"
  if (entry.maybe) return cn(stripes, "[--a:var(--t1)] [--b:color-mix(in_srgb,var(--t1),var(--t2)_45%)] text-(--t9) dark:[--a:var(--t9)] dark:[--b:color-mix(in_srgb,var(--t9),var(--page)_28%)] dark:text-(--t2)")
  return "bg-(--t1) text-(--t9) dark:bg-(--t9) dark:text-(--t2)"
}

/** What a screen reader hears for a block. */
function spoken(entry: Entry) {
  const when = entry.whole ? "all day" : clocks(entry.start, entry.end)
  const more = [entry.where, entry.maybe && "maybe", entry.waiting && "not answered", entry.done ? "done" : entry.off && "declined", entry.locked && "private", entry.repeats && "repeats"]
  return [entry.title, longDay(entry.start), when, entry.kind === "todo" && "todo", ...more].filter(Boolean).join(", ")
}

/** The small marks at the end of a block: a todo, a private event, an invite without an answer. */
function Marks({ entry, className }: { entry: Entry; className?: string }) {
  if (entry.kind === "todo")
    return (
      <span aria-hidden className={cn("grid size-[10px] shrink-0 place-items-center rounded-[3px] border border-current", className)}>
        {entry.done && <CheckIcon play="none" strokeWidth={1.7} className="size-2" />}
      </span>
    )
  if (entry.waiting) return (
      <span aria-hidden className={cn("flex size-[11px] shrink-0 flex-col items-center justify-center gap-px rounded-full bg-current opacity-75", className)}>
        <span className="h-[4px] w-[1.5px] rounded-full bg-page" />
        <span className="size-[1.5px] rounded-full bg-page" />
      </span>
    )
  if (entry.locked) return <LockIcon play="none" variant="solid" className={cn("size-[11px] shrink-0", className)} />
  return null
}

type BlockProps = { entry: Entry; tall: number; style: React.CSSProperties; layered: boolean; cover: Cover | null; hour: number; open: boolean; first: boolean; fixed: boolean }

/** One block in the hours. Its edges can be pulled, and the day it is on reads the press. */
const Block = React.memo(
  function Block({ entry, tall, style, layered, cover: over, hour, open, first, fixed }: BlockProps) {
    const tiny = tall < 27
    const small = tall < 42
    const lines = Math.max(1, Math.floor((tall - 9 - 13) / 16))
    const marked = !over && (entry.kind === "todo" || entry.waiting || entry.locked)
    const aside = entry.also.length * 5.5
    /* Where the block that lies on this one starts. The words go around a low one, and stay beside a tall one. */
    const taken = over ? `(100% + ${16 + aside}px) * ${1 - over.from} - ${aside}px` : ""
    const cover = over && over.hours * hour < 30 ? over : null
    return (
      <li className="absolute min-h-[15px]" style={style}>
        <button
          type="button"
          data-entry={entry.key}
          tabIndex={first ? 0 : -1}
          aria-label={spoken(entry)}
          aria-expanded={open}
          className={cn("group/block absolute inset-0 cursor-pointer rounded-[6px] text-start focus-ring data-dragging:opacity-40", TONES[entry.tone])}
        >
          {entry.also.map((tone, n) => (
            <span
              key={n}
              aria-hidden
              className={cn("absolute inset-y-0 w-6 rounded-[6px] shadow-[0_0_0_1.5px_var(--page)]", TONES[tone], open ? "bg-(--t4) dark:bg-(--t2)" : "bg-(--t1) dark:bg-(--t9)")}
              style={{ insetInlineEnd: n * 5.5, zIndex: n - 9 }}
            />
          ))}
          <span
            className={cn("absolute inset-y-0 start-0 block overflow-hidden rounded-[6px] transition-[background-color] duration-150 ease-[ease]", skin(entry, open), (layered || entry.also.length > 0) && "shadow-[0_0_0_1.5px_var(--page)]")}
            style={{ insetInlineEnd: entry.also.length * 5.5 }}
          >
            <span aria-hidden className={cn("absolute start-1 w-[3px] rounded-full bg-(--t4)", tiny ? "inset-y-[4px]" : "inset-y-1", open && "bg-(--on-tone)/45 dark:bg-(--on-tone)/45", entry.off && "opacity-60", !open && TONES[entry.bar])} />
            <span className={cn("block ps-3 pe-1", tiny ? "" : "pt-[3px]")}>
              {cover && <span className="float-end -me-1" style={{ width: `calc(${taken})`, height: cover.hours * hour }} />}
              {tiny ? (
                <span className="flex items-center gap-1 text-[13px] leading-[15px] font-medium">
                  <span className="min-w-0 flex-1 overflow-hidden whitespace-nowrap">{entry.title}</span>
                  {marked && <Marks entry={entry} />}
                </span>
              ) : (
                <span className={cn("block", over && !cover && "overflow-hidden")} style={over && !cover ? { width: `calc(100% + 2px - (${taken}))` } : undefined}>
                  <span className={cn("gap-1 text-[13px] font-medium", small ? "leading-[15px]" : "leading-4", cover ? "block overflow-clip" : "flex")} style={cover && !small ? { maxHeight: lines * 16 } : undefined}>
                    <span
                      className={cn("min-w-0", cover ? "block" : "overflow-hidden", small ? "whitespace-nowrap" : !cover && "[display:-webkit-box] [-webkit-box-orient:vertical]", marked && "flex-1")}
                      style={small || cover ? undefined : { WebkitLineClamp: lines }}
                    >
                      {entry.title}
                      {small && entry.where && <span className="ms-1 text-[11px] text-(--t8) dark:text-inherit">{entry.where}</span>}
                    </span>
                    {marked && <Marks entry={entry} className="mt-[2px]" />}
                  </span>
                  <span className={cn("block overflow-hidden text-[11px] font-medium whitespace-nowrap", small ? "leading-[13px]" : "leading-[15px]", !open && !entry.off && "text-(--t8) dark:text-inherit dark:opacity-90")}>{clock(entry.start)}</span>
                  {!small && entry.where && tall > 56 && (
                    <span className={cn("block overflow-hidden text-[11px] leading-[14px] font-medium whitespace-nowrap", !open && !entry.off && "text-(--t8) dark:text-inherit dark:opacity-90")}>{entry.where}</span>
                  )}
                </span>
              )}
            </span>
          </span>
          {!fixed && !tiny && <span data-edge="start" aria-hidden className="absolute inset-x-2 top-0 h-[5px] cursor-ns-resize pointer-coarse:hidden" />}
          {!fixed && (
            <span data-edge="end" aria-hidden className={cn("absolute inset-x-2 bottom-0 cursor-ns-resize", tiny ? "h-1" : "h-[6px]", "pointer-coarse:h-3", open && "after:absolute after:inset-x-0 after:bottom-[2px] after:mx-auto after:h-[3px] after:w-5 after:rounded-full after:bg-(--on-tone)/45")} />
          )}
        </button>
      </li>
    )
  },
  (a, b) => JSON.stringify(a) === JSON.stringify(b)
)

/** A whole day, as one low row over the days it takes. */
const LongBlock = React.memo(
  function LongBlock({ entry, style, open, first, opens, closes }: { entry: Entry; style: React.CSSProperties; open: boolean; first: boolean; opens: boolean; closes: boolean }) {
    return (
      <li className="absolute" style={style}>
        <button
          type="button"
          data-entry={entry.key}
          tabIndex={first ? 0 : -1}
          aria-label={spoken(entry)}
          aria-expanded={open}
          className={cn("absolute inset-0 cursor-pointer rounded-[5px] focus-ring data-dragging:opacity-40", TONES[entry.tone])}
        >
          {entry.also.length > 0 && <span aria-hidden className={cn("absolute inset-y-0 end-0 w-4 rounded-[5px] bg-(--t1) dark:bg-(--t9)", TONES[entry.also[0]])} />}
          <span
            className={cn("absolute inset-y-0 start-0 flex items-center gap-1 overflow-hidden ps-3 pe-2 text-[13px] font-medium", opens ? "rounded-s-[5px]" : "rounded-s-none", closes ? "rounded-e-[5px]" : "rounded-e-none", skin(entry, open), entry.also.length && "shadow-[0_0_0_1.5px_var(--page)]")}
            style={{ insetInlineEnd: entry.also.length ? 4.5 : 0 }}
          >
            {opens && <span aria-hidden className={cn("absolute inset-y-1 start-1 w-[3px] rounded-full bg-(--t4)", TONES[entry.bar], open && "bg-(--on-tone)/45", entry.off && "opacity-60")} />}
            <span className="min-w-0 flex-1 truncate text-start">{entry.title}</span>
            <Marks entry={entry} />
          </span>
        </button>
      </li>
    )
  },
  (a, b) => JSON.stringify(a) === JSON.stringify(b)
)

/** Where what you hold would land, with the time it would get. */
function HourGhost({ store, days }: { store: HeldStore; days: number[] }) {
  const span = useHeld(store, (held) => held?.span ?? null)
  const tone = useHeld(store, (held) => held?.tone ?? "blue")
  const title = useHeld(store, (held) => held?.title ?? "")
  const at = span && !span.whole ? days.findIndex((day) => day === dayOf(span.start)) : -1
  if (!span || at < 0) return null
  const tall = ((span.end - span.start) / HOUR) * HOUR_TALL
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute z-40 overflow-hidden rounded-[6px] bg-(--t2) ps-3 pt-[3px] text-(--on-tone) shadow-[0_0_0_1.5px_var(--page),0_6px_16px_rgb(0_0_0/0.16)]", TONES[tone])}
      style={{
        top: `calc(var(--hour) * ${(span.start - days[at]) / HOUR} + 2px)`,
        height: `max(15px, calc(var(--hour) * ${(span.end - span.start) / HOUR} - 2.5px))`,
        insetInlineStart: `calc(100% / ${days.length} * ${at} + var(--in))`,
        width: `calc(100% / ${days.length} - var(--in) - 1.5px)`,
      }}
    >
      <span className="absolute inset-y-1 start-1 w-[3px] rounded-full bg-(--t5)" />
      <span className={cn("block truncate text-[13px] font-medium", tall < 27 ? "-mt-[3px] leading-[15px]" : "leading-4")}>{tall < 27 ? `${title}, ${clock(span.start)}` : title}</span>
      {tall >= 27 && <span className="block truncate text-[11px] leading-[14px] font-medium tabular-nums">{clocks(span.start, span.end)}</span>}
    </div>
  )
}

function LongGhost({ store, days }: { store: HeldStore; days: number[] }) {
  const span = useHeld(store, (held) => held?.span ?? null)
  const tone = useHeld(store, (held) => held?.tone ?? "blue")
  if (!span?.whole) return null
  const from = days.findIndex((day) => day >= span.start && day < span.end)
  if (from < 0) return null
  const count = days.filter((day) => day >= span.start && day < span.end).length
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-[3px] rounded-[5px] bg-(--t2)/60 ring-[1.5px] ring-(--t4) ring-inset", TONES[tone])}
      style={{ insetInlineStart: `calc(100% / ${days.length} * ${from} + var(--in))`, width: `calc(100% / ${days.length} * ${count} - var(--in) - 1.5px)` }}
    />
  )
}

type GridProps = {
  days: number[]
  entries: Entry[]
  now: number | null
  today: number
  openKey: string | null
  store: HeldStore
}

const columns = (days: number[]) => ({ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` })

type HoursProps = GridProps & {
  zoom: number
  hour: number
  folded: boolean
  onFold: () => void
  zone?: string
  zones: PastelZone[]
  second?: PastelZone
  onSecond: (name: string) => void
  onOpenDay: (day: number) => void
  canChange: boolean
  back: boolean
}

/** The week and the day: whole days in rows on top, and the hours under them. */
function Hours({ days, entries, now, today, openKey, store, zoom, hour, folded, onFold, zone, zones, second, onSecond, onOpenDay, canChange, back }: HoursProps) {
  const scroller = React.useRef<HTMLDivElement>(null)
  const hint = React.useRef<HTMLSpanElement>(null)
  React.useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = hour * HOUR_TALL * zoom
    /* Only where it starts. After that the reader decides. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const bars = React.useMemo(() => lanes(entries, days), [entries, days])
  const placed = React.useMemo(() => days.map((day) => arrange(entries, day)), [entries, days])
  const rows = bars.length ? Math.max(...bars.map((bar) => bar.lane)) + 1 : 1
  const shown = folded ? 1 : Math.min(rows, 6)
  const firstKey = placed.flat()[0]?.entry.key ?? bars[0]?.entry.key
  const [focused, setFocused] = React.useState<string | null>(null)
  const reach = focused && entries.some((entry) => entry.key === focused) ? focused : firstKey
  const tick = now === null ? null : (now - today) / HOUR
  const height = { "--hour": `${HOUR_TALL * zoom}px` } as React.CSSProperties

  /* A small mark follows the mouse over the empty hours, where a click would make an event. */
  function point(event: React.PointerEvent<HTMLDivElement>) {
    const mark = hint.current
    if (!mark) return
    const over = event.pointerType === "mouse" && !event.buttons && canChange && !(event.target as Element).closest("[data-entry]")
    mark.style.opacity = over ? "1" : "0"
    if (!over) return
    const box = event.currentTarget.getBoundingClientRect()
    const wide = box.width / days.length
    const side = getComputedStyle(event.currentTarget).direction === "rtl" ? box.right - event.clientX : event.clientX - box.left
    const step = (HOUR_TALL * zoom) / 4
    mark.style.top = `${Math.floor((event.clientY - box.top) / step) * step}px`
    mark.style.insetInlineStart = `${Math.floor(side / wide) * wide + 2}px`
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col [--gutter:71px] [--in:14px] max-md:[--gutter:46px] max-md:[--in:3px]" style={height} onFocus={(event) => setFocused((event.target as HTMLElement).dataset.entry ?? null)}>
      <div className="flex h-9 shrink-0 pt-[2px] max-md:h-11">
        <div className="flex w-(--gutter) shrink-0 items-center overflow-hidden ps-2 text-[11px] text-ink-3 max-md:ps-1">
          {zones.length > 0 ? (
            <DropdownMenu>
              <Named name="Show a second time zone">
                <DropdownMenuTrigger aria-label={`Time zones${zone ? `, ${zone}` : ""}`} className="flex h-6 cursor-pointer items-center gap-2 overflow-hidden rounded-[6px] [mask-image:linear-gradient(to_right,black_70%,transparent)] whitespace-nowrap hover:text-ink focus-ring-inset max-md:h-10 rtl:[mask-image:linear-gradient(to_left,black_70%,transparent)]">
                  <PlusIcon className="size-3 shrink-0" />
                  <span className="max-md:hidden">{zone}</span>
                </DropdownMenuTrigger>
              </Named>
              <DropdownMenuContent {...menuProps}>
                <DropdownMenuLabel>Second time zone</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={second?.name ?? ""} onValueChange={onSecond}>
                  <DropdownMenuRadioItem value="" className={row}>None</DropdownMenuRadioItem>
                  {zones.map((item) => (
                    <DropdownMenuRadioItem key={item.name} value={item.name} className={row}>{item.name}</DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <span className="truncate max-md:hidden">{zone}</span>
          )}
        </div>
        <div className="grid min-w-0 flex-1" style={columns(days)}>
          {days.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => onOpenDay(day)}
              aria-label={`${longDay(day)}, open the day`}
              aria-current={day === today ? "date" : undefined}
              className={cn("flex cursor-pointer items-center justify-center gap-1.5 text-[12px] font-medium text-ink-3 hover:text-ink focus-ring-inset max-md:text-[13px]", day === today && "text-ink")}
            >
              {shortWeekday(day)}
              <span className={cn("tabular-nums", day === today && "grid h-[22px] min-w-[22px] place-items-center rounded-[6px] bg-(--badge) px-1 text-white")}>{dateOf(day)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 border-y border-line">
        <div className="flex w-(--gutter) shrink-0 items-start pt-px max-md:justify-end max-md:pe-1">
          <Named name={folded ? "Show every row" : "Show one row"}>
            <button type="button" onClick={onFold} aria-expanded={!folded} className="flex h-[22px] cursor-pointer items-center gap-2 rounded-[6px] ps-2 pe-1 text-[11px] text-ink-3 hover:text-ink focus-ring-inset max-md:min-h-6 max-md:ps-1">
              <ChevronsUpDownIcon className="size-3 max-md:hidden" />
              <span className="whitespace-nowrap">All day</span>
            </button>
          </Named>
        </div>
        <div data-lanes className="relative grid min-w-0 flex-1 overflow-y-auto transition-[height] duration-200 ease-[ease] [scrollbar-width:none]" style={{ ...columns(days), height: shown * LONG_TALL }}>
          {days.map((day) => (
            <div key={day} className={cn("border-s border-line", isWeekend(day) && "bg-(--weekend)")} />
          ))}
          <ul aria-label="All day" className="absolute inset-x-0 top-0" style={{ height: rows * LONG_TALL }}>
            {bars.map((bar) =>
              bar.lane >= shown && folded ? null : (
                <LongBlock
                  key={bar.entry.key}
                  entry={bar.entry}
                  open={bar.entry.key === openKey}
                  first={bar.entry.key === reach}
                  opens={bar.opens}
                  closes={bar.closes}
                  style={{
                    top: bar.lane * LONG_TALL + 1,
                    height: LONG_TALL - 2.5,
                    insetInlineStart: `calc(100% / ${days.length} * ${bar.from} + var(--in))`,
                    width: `calc(100% / ${days.length} * ${bar.to - bar.from + 1} - var(--in) - 1.5px)`,
                  }}
                />
              )
            )}
          </ul>
          <LongGhost store={store} days={days} />
        </div>
      </div>

      <div ref={scroller} data-scroller tabIndex={-1} className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain outline-none [scrollbar-width:none]">
        <div className="relative flex" style={{ height: `calc(var(--hour) * 24)` }}>
          <div aria-hidden className="relative w-(--gutter) shrink-0 text-end text-[11px] text-ink-3 tabular-nums">
            {Array.from({ length: 23 }, (_, n) => n + 1).map((n) => (
              <span key={n} className="absolute end-[14px] -translate-y-1/2 leading-none whitespace-nowrap max-md:end-1.5" style={{ top: `calc(var(--hour) * ${n})`, opacity: tick !== null && Math.abs(tick - n) < 0.22 ? 0 : 1 }}>
                {hourName(n)}
                {second && <span className="absolute end-0 top-[15px] text-[10px]">{hourName((n + Math.floor(second.ahead / 60) + 24) % 24) || "12 am"}{second.ahead % 60 ? ` ${Math.abs(second.ahead % 60)}` : ""}</span>}
              </span>
            ))}
            {tick !== null && (
              <span className="absolute end-[14px] z-10 -translate-y-1/2 text-[11px] leading-none font-semibold whitespace-nowrap text-(--badge) max-md:end-1 max-md:text-[10px] dark:text-(--now)" style={{ top: `calc(var(--hour) * ${tick})` }}>
                {clock(now!).slice(0, -3)}
                <span className="max-md:hidden">{clock(now!).slice(-3).toLowerCase()}</span>
              </span>
            )}
          </div>
          <div data-hours className="relative min-w-0 flex-1" onPointerMove={point} onPointerLeave={() => hint.current && (hint.current.style.opacity = "0")}>
            <div key={days[0]} className={cn("absolute inset-0 grid animate-in duration-200 ease-[ease] fade-in-0 motion-reduce:animate-none", back ? "slide-in-from-start-3" : "slide-in-from-end-3")} style={columns(days)}>
              {days.map((day, n) => (
                <div key={day} role="group" aria-label={longDay(day)} className={cn("relative isolate border-s border-line", isWeekend(day) && "bg-(--weekend)")}>
                  <div aria-hidden className="absolute inset-0 -z-20">
                    {Array.from({ length: 23 }, (_, h) => (
                      <span key={h} className="absolute inset-x-0 h-px bg-(--line-soft)" style={{ top: `calc(var(--hour) * ${h + 1})` }} />
                    ))}
                  </div>
                  <ul>
                    {placed[n].map(({ entry, start, end, deep, column, columns: count, cover, order }) => {
                      const space = `100% - var(--in) - 1.5px - ${deep * 8}px`
                      return (
                        <Block
                          key={entry.key}
                          entry={entry}
                          tall={((end - start) / HOUR) * HOUR_TALL * zoom - 2.5}
                          layered={deep > 0 || column > 0}
                          cover={cover}
                          hour={HOUR_TALL * zoom}
                          open={entry.key === openKey}
                          first={entry.key === reach}
                          fixed={!canChange || entry.readOnly}
                          style={{
                            top: `calc(var(--hour) * ${(start - day) / HOUR} + 2px)`,
                            height: `calc(var(--hour) * ${(end - start) / HOUR} - 2.5px)`,
                            insetInlineStart: `calc(var(--in) + ${deep * 8}px + (${space}) * ${column / count})`,
                            width: `calc((${space}) * ${wide({ column, columns: count })})`,
                            zIndex: entry.key === openKey ? 30 : order,
                          }}
                        />
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <HourGhost store={store} days={days} />
            <span ref={hint} aria-hidden className="pointer-events-none absolute z-10 h-[5px] w-[10px] rounded-[2.5px] bg-ink-3/70 opacity-0" />
            {tick !== null && (
              <div aria-hidden className="pointer-events-none absolute inset-x-0 z-20 h-[2px] -translate-y-1/2 bg-(--now-soft)" style={{ top: `calc(var(--hour) * ${tick})` }}>
                {days.includes(today) && (
                  <div className="absolute inset-y-0" style={{ insetInlineStart: `calc(100% / ${days.length} * ${days.indexOf(today)} + 2px)`, width: `calc(100% / ${days.length} - 4px)` }}>
                    <span className="absolute -inset-y-[4.5px] start-0 w-[3px] rounded-full bg-(--now)" />
                    <span className="absolute inset-y-0 start-[5px] end-0 rounded-full bg-(--now)" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Six weeks. Whole days run over the days they take, and what does not fit is counted. */
function Month({ days, entries, today, openKey, month, onOpenDay }: Omit<GridProps, "store" | "now"> & { month: number; onOpenDay: (day: number) => void }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [room, setRoom] = React.useState(MONTH_ROWS)
  const weeks = days.length / 7
  React.useLayoutEffect(() => {
    const element = box.current
    if (!element) return
    const measure = () => setRoom(Math.max(1, Math.floor((element.clientHeight / weeks - 36) / 22)))
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(element)
    return () => watch.disconnect()
  }, [weeks])
  const [focused, setFocused] = React.useState<string | null>(null)
  const parts = React.useMemo(
    () =>
      Array.from({ length: weeks }, (_, n) => {
        const week = days.slice(n * 7, n * 7 + 7)
        const bars = lanes(entries, week)
        const timed = week.map((day) => entries.filter((entry) => !entry.whole && dayOf(entry.start) === day).sort((a, b) => a.start - b.start))
        return { week, bars, timed }
      }),
    [entries, days, weeks]
  )
  const reach = focused && entries.some((entry) => entry.key === focused) ? focused : entries[0]?.key
  return (
    <div className="flex min-h-0 flex-1 flex-col" onFocus={(event) => setFocused((event.target as HTMLElement).dataset.entry ?? null)}>
      <div className="grid h-[34px] shrink-0 grid-cols-7">
        {days.slice(0, 7).map((day) => (
          <span key={day} className="self-center pe-3.5 text-end text-[12px] font-medium text-ink-3 max-md:pe-0 max-md:text-center">
            {shortWeekday(day)}
          </span>
        ))}
      </div>
      <div ref={box} data-cells className="grid min-h-0 flex-1" style={{ gridTemplateRows: `repeat(${weeks}, minmax(0, 1fr))` }}>
        {parts.map(({ week, bars, timed }) => (
          <div key={week[0]} className="relative grid min-h-0 grid-cols-7 overflow-hidden border-t border-line">
            {week.map((day, n) => {
              const long = bars.filter((bar) => bar.from <= n && bar.to >= n)
              const total = timed[n].length + long.length
              const most = total > room ? room - 1 : room
              /* The rows the whole days leave free. */
              const free = Array.from({ length: most }, (_, lane) => lane).filter((lane) => !long.some((bar) => bar.lane === lane))
              const seen = long.filter((bar) => bar.lane < most).length + Math.min(free.length, timed[n].length)
              const outside = new Date(day).getUTCMonth() !== new Date(month).getUTCMonth()
              return (
                <div key={day} role="group" aria-label={longDay(day)} data-cell={day} className={cn("relative min-w-0 border-line", n > 0 && "border-s")}>
                  <button
                    type="button"
                    onClick={() => onOpenDay(day)}
                    aria-label={`${longDay(day)}, open the day`}
                    aria-current={day === today ? "date" : undefined}
                    className={cn(
                      "absolute end-1.5 top-[7px] z-10 flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-[7px] text-[13px] font-medium text-ink-2 tabular-nums hover:bg-hover hover:text-ink focus-ring max-md:inset-0 max-md:h-auto max-md:items-start max-md:rounded-none max-md:pt-1.5 max-md:hover:bg-transparent",
                      outside && "text-ink-3",
                      day === today && "end-[7px] text-white hover:text-white"
                    )}
                  >
                    <span className={cn("flex h-6 min-w-6 items-center justify-center gap-1.5 rounded-[7px] px-1.5 max-md:gap-1 max-md:px-1", day === today && "bg-(--badge) px-1")}>
                      {dateOf(day) === 1 && (
                        <span className={cn(!outside && "font-semibold text-ink")}>
                          {monthName(day).slice(0, 3)}
                          {!outside && <span className="max-md:hidden">{monthName(day).slice(3)}</span>}
                        </span>
                      )}
                      {dateOf(day)}
                    </span>
                  </button>
                  <ul className="max-md:pointer-events-none">
                    {timed[n].slice(0, free.length).map((entry, at) => (
                      <li key={entry.key} className="absolute inset-x-[3px] h-5" style={{ top: 36 + free[at] * 22 }}>
                        <button
                          type="button"
                          data-entry={entry.key}
                          tabIndex={entry.key === reach ? 0 : -1}
                          aria-label={spoken(entry)}
                          aria-expanded={entry.key === openKey}
                          className={cn("flex size-full cursor-pointer items-center gap-1.5 rounded-[5px] ps-1 pe-1 text-[12.5px] text-ink hover:bg-hover focus-ring-inset max-md:gap-1 max-md:px-0 max-md:text-[11px] data-dragging:opacity-40", entry.key === openKey && "bg-(--picked)", entry.off && "text-ink-3")}
                        >
                          <span aria-hidden className={cn("h-[13px] w-[3px] shrink-0 rounded-full bg-(--t4)", TONES[entry.tone], entry.off && "opacity-50")} />
                          <span className={cn("min-w-0 flex-1 truncate text-start max-md:text-clip", entry.off && "line-through")}>{entry.title}</span>
                          <Marks entry={entry} className="opacity-70 max-md:hidden" />
                          <span className="shrink-0 text-[11.5px] tabular-nums max-md:hidden">{clock(entry.start)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {total > seen && (
                    <button type="button" onClick={() => onOpenDay(day)} aria-label={`${total - seen} more on ${longDay(day)}`} className="absolute inset-x-[3px] h-5 cursor-pointer rounded-[5px] text-[11.5px] font-medium text-ink-3 hover:bg-hover hover:text-ink focus-ring-inset" style={{ top: 36 + most * 22 }}>
                      {total - seen} more
                    </button>
                  )}
                </div>
              )
            })}
            <ul className="contents max-md:pointer-events-none">
              {bars.map((bar) => {
                /* A day with a count in its last row has no room for a bar there. */
                const tight = week.some((_, n) => n >= bar.from && n <= bar.to && timed[n].length + bars.filter((other) => other.from <= n && other.to >= n).length > room)
                if (bar.lane >= (tight ? room - 1 : room)) return null
                return (
                  <LongBlock
                    key={bar.entry.key}
                    entry={bar.entry}
                    open={bar.entry.key === openKey}
                    first={bar.entry.key === reach}
                    opens={bar.opens}
                    closes={bar.closes}
                    style={{ top: 36 + bar.lane * 22, height: 20, insetInlineStart: `calc(100% / 7 * ${bar.from} + 3px)`, width: `calc(100% / 7 * ${bar.to - bar.from + 1} - 5px)` }}
                  />
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/** The days as a list, for reading. */
function Agenda({ days, entries, today, openKey, onOpenDay, empty }: { days: number[]; entries: Entry[]; today: number; openKey: string | null; onOpenDay?: (day: number) => void; empty: string }) {
  const [focused, setFocused] = React.useState<string | null>(null)
  const parts = days.map((day) => ({ day, list: entries.filter((entry) => entry.start < day + DAY && entry.end > day).sort((a, b) => Number(b.whole) - Number(a.whole) || a.start - b.start) })).filter((part) => part.list.length)
  const reach = focused && entries.some((entry) => entry.key === focused) ? focused : parts[0]?.list[0]?.key
  if (!parts.length) return <p className="px-4 py-10 text-center text-[13px] text-ink-2">{empty}</p>
  return (
    <div className="mx-auto w-full max-w-[720px] px-4 pt-2 pb-24" onFocus={(event) => setFocused((event.target as HTMLElement).dataset.entry ?? null)}>
      {parts.map(({ day, list }) => (
        <section key={day} aria-label={longDay(day)} className="flex gap-4 border-b border-line py-3 last:border-0 max-md:gap-2">
          <button
            type="button"
            disabled={!onOpenDay}
            onClick={() => onOpenDay?.(day)}
            aria-label={`${longDay(day)}, open the day`}
            aria-current={day === today ? "date" : undefined}
            className="sticky top-2 flex h-8 w-[74px] shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-[6px] text-[13px] font-medium text-ink-2 hover:text-ink focus-ring disabled:cursor-default disabled:hover:text-ink-2 max-md:w-[62px]"
          >
            {shortWeekday(day)}
            <span className={cn("tabular-nums", day === today && "grid h-[22px] min-w-[22px] place-items-center rounded-[6px] bg-(--badge) px-1 text-white")}>{dateOf(day)}</span>
          </button>
          <ul className="min-w-0 flex-1">
            {list.map((entry) => (
              <li key={entry.key}>
                <button
                  type="button"
                  data-entry={entry.key}
                  tabIndex={entry.key === reach ? 0 : -1}
                  aria-label={spoken(entry)}
                  aria-expanded={entry.key === openKey}
                  className={cn("flex min-h-8 w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 text-start text-[13px] hover:bg-hover focus-ring-inset max-md:min-h-11 max-md:text-[14px]", entry.key === openKey && "bg-(--picked)")}
                >
                  <span aria-hidden className={cn("h-4 w-[3px] shrink-0 rounded-full bg-(--t4)", TONES[entry.tone])} />
                  <span className={cn("min-w-0 truncate font-medium", entry.off && "text-ink-3 line-through")}>{entry.title}</span>
                  <Marks entry={entry} className="text-ink-2" />
                  {entry.where && <span className="min-w-0 flex-1 truncate text-ink-3 max-md:hidden">{entry.where}</span>}
                  <span className="ms-auto shrink-0 text-[12px] text-ink-2 tabular-nums">{entry.whole ? "All day" : clocks(entry.start, entry.end)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Text that is kept here while you type, and saved when you leave it or close what it is in. */
function useText(value: string, save: (next: string) => void) {
  const [text, setText] = React.useState<string | null>(null)
  const typed = React.useRef<string | null>(null)
  const flush = useLatest(() => {
    const next = typed.current
    typed.current = null
    setText(null)
    if (next !== null && next !== value) save(next)
  })
  React.useEffect(() => () => flush(), [flush])
  return {
    flush,
    field: {
      value: text ?? value,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        typed.current = event.target.value
        setText(event.target.value)
      },
      onBlur: flush,
    },
  }
}

type Offer = { key: string; group: string; name: string; tone?: PastelTone; icon?: React.ReactNode; keys?: string; put: string }

/** What "@" offers: the lists, the calendars and the people, and a few times that are often picked. */
function offersFor(query: string, known: { lists: PastelList[]; calendars: PastelCalendar[]; people: PastelPerson[]; now: number }): Offer[] {
  const { lists, calendars, people, now } = known
  const today = dayOf(now)
  const soon = near(now + 15 * MINUTE, 30)
  const times = [
    { name: "Today", put: "today" },
    { name: "Tomorrow at 9:00 AM", put: "tomorrow 9:00am" },
    ...[0, 1].map((n) => ({ name: clock(soon + n * 30 * MINUTE), put: clock(soon + n * 30 * MINUTE).replace(" ", "").toLowerCase() })),
  ]
  const all: Offer[] = [
    ...lists.map((list) => ({ key: `l${list.id}`, group: "Lists", name: list.name, tone: list.tone, put: `@${list.name}` })),
    ...calendars.map((item) => ({ key: `c${item.id}`, group: "Calendars", name: item.name, tone: item.tone, put: `@${item.name}` })),
    ...people.map((person) => ({ key: `p${person.id}`, group: "People", name: person.name, icon: <Face person={person} className="size-4 text-[7.5px]" />, put: `@${person.name}` })),
    ...times.map((time) => ({ key: time.name, group: "Date", icon: <CalendarIcon className="size-3.5 text-ink-2" />, ...time })),
    { key: "due1", group: "Deadline", name: "Due today", icon: <FlagIcon variant="solid" className="size-3.5 text-(--now)" />, put: "due today" },
    { key: "due2", group: "Deadline", name: `Due ${WEEKDAYS[weekday(today + DAY)]}`, icon: <FlagIcon variant="solid" className="size-3.5 text-(--now)" />, put: `due ${WEEKDAYS[weekday(today + DAY)].toLowerCase()}` },
  ]
  const words = query.trim().toLowerCase()
  const found = words ? all.filter((offer) => offer.name.toLowerCase().includes(words)) : all
  const counts = new Map<string, number>()
  return found.filter((offer) => {
    const n = (counts.get(offer.group) ?? 0) + 1
    counts.set(offer.group, n)
    return n <= 4
  })
}

type WordsFieldProps = {
  value: string
  onChange: (value: string) => void
  marks: [number, number][]
  offers: (query: string) => Offer[]
  onSubmit: () => void
  onLeave?: () => void
  label: string
  placeholder: string
  above?: boolean
  field: React.RefObject<HTMLInputElement | null>
  className?: string
}

/** A field that reads what you type. The words it understood are marked, and "@" offers names. */
function WordsField({ value, onChange, marks, offers, onSubmit, onLeave, label, placeholder, above, field, className }: WordsFieldProps) {
  const id = React.useId()
  const mirror = React.useRef<HTMLSpanElement>(null)
  const [at, setAt] = React.useState(0)
  const [shut, setShut] = React.useState(false)
  const [inside, setInside] = React.useState(false)
  const asked = /(?:^|\s)@([^@]*)$/.exec(value)
  const list = asked && inside && !shut ? offers(asked[1]) : []
  const chosen = Math.min(at, list.length - 1)

  function pick(offer: Offer) {
    onChange(`${value.slice(0, value.lastIndexOf("@"))}${offer.put} `)
    setAt(0)
    setShut(true)
    field.current?.focus()
  }
  function keys(event: React.KeyboardEvent) {
    if (event.nativeEvent.isComposing) return
    if (list.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault()
      setAt((chosen + (event.key === "ArrowDown" ? 1 : list.length - 1)) % list.length)
    } else if (list.length && (event.key === "Enter" || event.key === "Tab") && asked![1].trim().toLowerCase() !== list[chosen].put.slice(1).toLowerCase()) {
      event.preventDefault()
      pick(list[chosen])
    } else if (event.key === "Enter") {
      event.preventDefault()
      onSubmit()
    } else if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      if (list.length) return setShut(true)
      if (value) onChange("")
      else field.current?.blur()
      onLeave?.()
    }
  }

  const parts: React.ReactNode[] = []
  let done = 0
  for (const [from, to] of marks) {
    if (from < done) continue
    parts.push(value.slice(done, from), <mark key={from} className="rounded-[4px] bg-(--mark) text-transparent">{value.slice(from, to)}</mark>)
    done = to
  }

  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre text-transparent">
        <span ref={mirror}>{parts}{value.slice(done)}</span>
      </span>
      <input
        ref={field}
        value={value}
        onChange={(event) => {
          onChange(event.target.value)
          setShut(false)
          setAt(0)
        }}
        onFocus={() => setInside(true)}
        onBlur={() => setInside(false)}
        onScroll={(event) => mirror.current && (mirror.current.style.transform = `translateX(${-event.currentTarget.scrollLeft}px)`)}
        onKeyDown={keys}
        role="combobox"
        aria-label={label}
        aria-expanded={list.length > 0}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={list.length ? `${id}-${chosen}` : undefined}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="done"
        className="relative block size-full truncate bg-transparent text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3"
      />
      {list.length > 0 && (
        <ul id={id} role="listbox" aria-label="Names and times" className={cn("absolute -start-3 z-50 max-h-[336px] w-[236px] animate-in overflow-y-auto p-[5px] text-[13px] duration-150 ease-[ease] fade-in-0 zoom-in-95 motion-reduce:animate-none", glass, "rounded-[10px]", above ? "bottom-[calc(100%+14px)] origin-bottom" : "top-[calc(100%+6px)] origin-top")}>
          {list.map((offer, n) => (
            <React.Fragment key={offer.key}>
              {offer.group !== list[n - 1]?.group && <li role="presentation" className="px-2 pt-2 pb-1 text-[11px] font-medium text-ink-3">{offer.group}</li>}
              <li
                id={`${id}-${n}`}
                role="option"
                aria-selected={n === chosen}
                onPointerMove={() => n !== chosen && setAt(n)}
                onPointerDown={(event) => {
                  event.preventDefault()
                  pick(offer)
                }}
                className={cn("flex h-[29px] cursor-pointer items-center gap-2 rounded-[6px] px-2 max-md:h-10", n === chosen && "bg-hover")}
              >
                {offer.tone ? <Dot tone={offer.tone} className="size-3" /> : offer.icon}
                <span className="truncate">{offer.name}</span>
              </li>
            </React.Fragment>
          ))}
        </ul>
      )}
    </div>
  )
}

type Tab = "all" | "inbox" | "today" | (string & {})
type GroupBy = "list" | "date" | "none"
type SortBy = "added" | "title" | "due" | "soonest" | "latest"
type Display = { group: GroupBy | null; sort: SortBy; done: boolean }
type Bunch = { key: string; name: string; tone?: PastelTone; inbox?: boolean; todos: PastelTodo[]; drop?: string }

const SORTS: Record<SortBy, string> = { added: "Order added", title: "Title", due: "Deadline", soonest: "Scheduled, earliest", latest: "Scheduled, latest" }
const GROUPS: Record<GroupBy, string> = { list: "List", date: "Date", none: "Nothing" }
const inTab = (todo: PastelTodo, tab: Tab, today: number) =>
  tab === "all" ||
  (tab === "inbox" ? !todo.list : tab === "today" ? !!(todo.start && dayOf(toMs(todo.start)) <= today) || !!(todo.due && toMs(todo.due) <= today) : todo.list === tab)

function bunches(todos: PastelTodo[], tab: Tab, { group, sort, done }: Display, lists: PastelList[], today: number): Bunch[] {
  const by = group ?? (tab === "all" ? "list" : tab === "today" ? "none" : "date")
  const mine = todos.filter((todo) => inTab(todo, tab, today))
  const value = (todo: PastelTodo) => (sort === "title" ? todo.title.toLowerCase() : sort === "due" ? (todo.due ?? "9") : sort === "soonest" ? (todo.start ?? "9") : (todo.start ?? "0"))
  if (sort !== "added") mine.sort((a, b) => (value(a) < value(b) ? -1 : value(a) > value(b) ? 1 : 0) * (sort === "latest" ? -1 : 1))
  const open = mine.filter((todo) => !todo.done)
  const result: Bunch[] = []
  if (by === "list") {
    result.push({ key: "inbox", name: "Inbox", inbox: true, todos: open.filter((todo) => !todo.list), drop: "" })
    for (const list of lists) result.push({ key: list.id, name: list.name, tone: list.tone, todos: open.filter((todo) => todo.list === list.id), drop: list.id })
  } else if (by === "date") {
    const when = (todo: PastelTodo) => {
      if (!todo.start) return "No date"
      const away = (dayOf(toMs(todo.start)) - today) / DAY
      return away < 0 ? "Earlier" : away === 0 ? "Today" : away === 1 ? "Tomorrow" : "Later"
    }
    for (const name of ["No date", "Earlier", "Today", "Tomorrow", "Later"]) result.push({ key: name, name, todos: open.filter((todo) => when(todo) === name) })
  } else result.push({ key: "open", name: "To do", todos: open })
  const kept = result.filter((bunch) => bunch.todos.length || (by === "list" && tab === "all"))
  if (done) kept.push({ key: "done", name: "Done", todos: mine.filter((todo) => todo.done) })
  return kept
}

const tag = "inline-flex h-[18px] shrink-0 items-center gap-1 rounded-[4px] px-[5px] text-[11px] font-semibold tabular-nums"

/** The small tags at the end of a todo: its steps, its deadline and when it is planned. */
function Tags({ todo, now }: { todo: PastelTodo; now: number }) {
  const today = dayOf(now)
  const steps = todo.steps?.length ?? 0
  const start = todo.start ? toMs(todo.start) : null
  const late = start !== null && !todo.done && (isDay(todo.start!) ? start < today : start < now - 12 * HOUR || dayOf(start) < today)
  const due = todo.due ? toMs(todo.due) : null
  return (
    <span className="flex shrink-0 items-center gap-1">
      {todo.note && <InboxNote />}
      {steps > 0 && (
        <span className="text-[11px] font-medium text-ink-3 tabular-nums">
          {todo.steps!.filter((step) => step.done).length}/{steps}
        </span>
      )}
      {due !== null && (
        <span className={cn(tag, "border border-line", due < today && !todo.done ? "text-danger-ink" : "text-ink-2")}>
          <FlagIcon variant="solid" play="none" className="size-2.5 text-(--now)" />
          <span className="sr-only">Due </span>
          {nearDay(due, today)}
        </span>
      )}
      {start !== null && (
        <span className={cn(tag, "bg-fill", late ? "text-(--late)" : "text-ink-2")}>
          {isDay(todo.start!) ? nearDay(start, today) : dayOf(start) === today ? clock(start) : `${nearDay(start, today)}, ${clock(start)}`}
        </span>
      )}
    </span>
  )
}
const InboxNote = () => (
  <span className="grid size-4 place-items-center text-ink-3">
    <MenuIcon play="none" className="size-3" />
    <span className="sr-only">Has a note</span>
  </span>
)

type PanelActs = {
  pick: (id: string, how: "one" | "add" | "range") => void
  edit: (id: string | null) => void
  tick: (id: string, done: boolean) => void
  press: (event: React.PointerEvent, id: string) => void
  save: (id: string, changes: Partial<PastelTodo>) => void
  copy: (id: string) => void
  double: (id: string) => void
  remove: (id: string) => void
  plan: (id: string) => void
  add: (todo: PastelTodo) => void
}

type RowProps = { todo: PastelTodo; now: number; selected: boolean; editing: boolean; can: boolean; canRemove: boolean; canCreate: boolean; phone: boolean; lists: PastelList[]; acts: PanelActs }

const TodoRow = React.memo(function TodoRow({ todo, now, selected, editing, can, canRemove, canCreate, phone, lists, acts }: RowProps) {
  return (
    <li
      data-todo={todo.id}
      onPointerDown={(event) => can && !editing && acts.press(event, todo.id)}
      className={cn("group/todo relative -mx-3 flex h-[46px] items-center gap-[9px] rounded-[10px] ps-[14px] pe-3 transition-[background-color,opacity] duration-150 ease-[ease] data-dragging:opacity-40 max-md:h-12", selected && "bg-fill")}
    >
      <Tick checked={!!todo.done} onChange={can ? (done) => acts.tick(todo.id, done) : undefined} label={`${todo.title}, done`} />
      <button
        type="button"
        aria-pressed={selected}
        aria-expanded={editing}
        onClick={(event) => {
          if (event.detail === 0 || phone || (selected && !event.shiftKey && !event.metaKey && !event.ctrlKey)) acts.edit(todo.id)
          else acts.pick(todo.id, event.shiftKey ? "range" : event.metaKey || event.ctrlKey ? "add" : "one")
        }}
        className={cn("h-full min-w-0 flex-1 cursor-pointer truncate rounded-[6px] text-start text-[14px] focus-ring-inset max-md:text-[15px]", todo.done && "text-ink-3 line-through")}
      >
        {todo.title}
      </button>
      <Tags todo={todo} now={now} />
      {editing && <TodoCard todo={todo} can={can} canRemove={canRemove} canCreate={canCreate} lists={lists} acts={acts} />}
    </li>
  )
})

const LENGTHS = [15, 30, 45, 60, 90, 120, 180]

/** A todo opened in its place. It lies over the rows under it and saves as you go. */
function TodoCard({ todo, can, canRemove, canCreate, lists, acts }: { todo: PastelTodo; can: boolean; canRemove: boolean; canCreate: boolean; lists: PastelList[]; acts: PanelActs }) {
  const card = React.useRef<HTMLDivElement>(null)
  const title = useText(todo.title, (next) => next.trim() && acts.save(todo.id, { title: next.trim() }))
  const note = useText(todo.note ?? "", (next) => acts.save(todo.id, { note: next.trim() || undefined }))
  const steps = todo.steps ?? []
  /* Enter saves the words and then adds a step, before the first change is drawn. So each change starts from the last one. */
  const latest = React.useRef(steps)
  React.useLayoutEffect(() => {
    latest.current = steps
  })
  function saveSteps(change: (now: PastelStep[]) => PastelStep[]) {
    latest.current = change(latest.current)
    acts.save(todo.id, { steps: latest.current.length ? latest.current : undefined })
  }
  React.useEffect(() => {
    card.current?.scrollIntoView({ block: "nearest" })
    card.current?.querySelector<HTMLElement>("[data-title]")?.focus()
  }, [])
  /* A new step is empty, so the words go right into it. */
  function addStep() {
    const step = { id: newId("step"), title: "" }
    saveSteps((now) => [...now, step])
    requestAnimationFrame(() => card.current?.querySelector<HTMLElement>(`[data-step="${step.id}"]`)?.focus())
  }
  return (
    <div
      ref={card}
      data-card
      role="group"
      aria-label={todo.title}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.stopPropagation()
        acts.edit(null)
      }}
      className="absolute start-0 top-0 z-20 w-full scroll-m-3 animate-in rounded-[12px] bg-(--surface) pt-[14px] pb-2.5 shadow-(--elev-pop) duration-150 ease-[ease] fade-in-0 zoom-in-[0.98] motion-reduce:animate-none"
    >
      <div className="flex gap-[9px] ps-[14px] pe-3">
        <span className="pt-px"><Tick checked={!!todo.done} onChange={can ? (done) => acts.tick(todo.id, done) : undefined} label={`${todo.title}, done`} /></span>
        <div className="min-w-0 flex-1">
          <input {...title.field} data-title readOnly={!can} aria-label="Title" onKeyDown={(event) => event.key === "Enter" && acts.edit(null)} className={cn(bareField, "block h-5 w-full text-[14px]")} />
          <textarea {...note.field} readOnly={!can} aria-label="Note" placeholder="Add a note" rows={1} className={cn(bareField, "mt-1 block field-sizing-content max-h-40 w-full resize-none text-[14px] leading-5 text-ink-2")} />
          {steps.length > 0 && (
            <ul className="mt-1.5 grid gap-1" aria-label="Steps">
              {steps.map((step) => (
                <StepRow
                  key={step.id}
                  step={step}
                  onSave={(changes) => saveSteps((now) => now.map((other) => (other.id === step.id ? { ...other, ...changes } : other)))}
                  onDrop={() => saveSteps((now) => now.filter((other) => other.id !== step.id))}
                  onNext={addStep}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
      {can && (
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto ps-10 pe-3 pt-px pb-1 [scrollbar-width:none]">
          <button type="button" className={chip} onClick={addStep}>
            <span aria-hidden className={cn("size-2.5 rounded-full border-[3px] border-(--t5)", TONES.yellow)} />
            Step
          </button>
          <button type="button" className={chip} onClick={() => acts.plan(todo.id)}>
            <ZapIcon variant="solid" className="size-3.5 text-ink-2" />
            Schedule
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger className={chip} aria-label={`Takes ${length(todo.minutes ?? 30)}`}>
              <ClockIcon variant="solid" className="size-3.5 text-ink-2" />
              {length(todo.minutes ?? 30)}
            </DropdownMenuTrigger>
            <DropdownMenuContent {...menuProps}>
              <DropdownMenuRadioGroup value={String(todo.minutes ?? 30)} onValueChange={(value) => acts.save(todo.id, { minutes: Number(value) })}>
                {LENGTHS.map((minutes) => (
                  <DropdownMenuRadioItem key={minutes} value={String(minutes)} className={row}>{length(minutes)}</DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <DayPick day={todo.due ? toMs(todo.due) : null} onPick={(day) => acts.save(todo.id, { due: day === null ? undefined : dayText(day) })} clear="No deadline">
            <button type="button" className={chip}>
              <FlagIcon variant="solid" className="size-3.5 text-ink-2" />
              {todo.due ? shortDay(toMs(todo.due)) : "Deadline"}
            </button>
          </DayPick>
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(chip, "px-2")} aria-label="More">
              <MoreIcon className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent {...menuProps} align="end">
              <MoveTo lists={lists} at={todo.list} onMove={(list) => acts.save(todo.id, { list })} />
              <DropdownMenuSeparator />
              <Row icon={<ClipboardIcon variant="solid" />} onPick={() => acts.copy(todo.id)}>Copy title</Row>
              {canCreate && <Row icon={<CopyIcon variant="solid" />} onPick={() => acts.double(todo.id)}>Duplicate</Row>}
              {canRemove && <DropdownMenuSeparator />}
              {canRemove && <Row icon={<TrashIcon variant="solid" />} danger onPick={() => acts.remove(todo.id)}>Delete</Row>}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  )
}

function StepRow({ step, onSave, onDrop, onNext }: { step: PastelStep; onSave: (changes: Partial<PastelStep>) => void; onDrop: () => void; onNext: () => void }) {
  const title = useText(step.title, (next) => (next.trim() ? onSave({ title: next.trim() }) : onDrop()))
  return (
    <li className="flex min-h-6 items-center gap-2 max-md:min-h-10">
      <Tick small checked={!!step.done} onChange={(done) => onSave({ done })} label={`${step.title || "Step"}, done`} />
      <input
        {...title.field}
        data-step={step.id}
        aria-label="Step"
        placeholder="Next step"
        onKeyDown={(event) => {
          if (event.key === "Enter" && title.field.value.trim()) {
            title.flush()
            onNext()
          }
          if (event.key === "Backspace" && !title.field.value) onDrop()
        }}
        className={cn(bareField, "flex-1 text-[13px]", step.done && "text-ink-3 line-through")}
      />
    </li>
  )
}

/** The focus goes back to the button of a menu, unless what was picked has taken it. */
const backIfLost = (event: Event) => {
  if (document.activeElement !== document.body) event.preventDefault()
}

function MoveTo({ lists, at, onMove }: { lists: PastelList[]; at?: string | null; onMove: (list?: string) => void }) {
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className={row}>
        <InboxIcon variant="solid" />
        Move to
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className={menu} data-density="compact">
        <DropdownMenuRadioGroup value={at ?? ""} onValueChange={(value) => onMove(value || undefined)}>
          <DropdownMenuRadioItem value="" className={row}>
            <InboxIcon variant="solid" />
            Inbox
          </DropdownMenuRadioItem>
          {lists.map((list) => (
            <DropdownMenuRadioItem key={list.id} value={list.id} className={row}>
              <Ring tone={list.tone} className="size-3.5" />
              {list.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  )
}

/** A month to pick a day from. The kit's calendar works with local dates, so the day goes in and out as one. */
function DayPick({ day, onPick, clear, align = "start", children }: { day: number | null; onPick: (day: number | null) => void; clear?: string; align?: "start" | "center" | "end"; children: React.ReactElement }) {
  const [open, setOpen] = React.useState(false)
  const local = day === null ? undefined : new Date(yearOf(day), new Date(day).getUTCMonth(), dateOf(day))
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent aria-label="Date" align={align} data-density="compact" className={cn(menu, "w-auto rounded-[12px] p-0")}>
        <Calendar
          mode="single"
          selected={local}
          defaultMonth={local}
          onSelect={(date) => {
            if (date) onPick(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
            setOpen(false)
          }}
        />
        {clear && day !== null && (
          <button type="button" onClick={() => { onPick(null); setOpen(false) }} className="mx-3 mb-3 flex h-7 w-[calc(100%-1.5rem)] cursor-pointer items-center justify-center rounded-[7px] bg-fill text-[12px] font-medium hover:bg-hover focus-ring max-md:h-10">
            {clear}
          </button>
        )}
      </PopoverContent>
    </Popover>
  )
}

type PanelProps = {
  todos: PastelTodo[]
  lists: PastelList[]
  now: number
  tab: Tab
  onTab: (tab: Tab) => void
  display: Display
  onDisplay: (display: Display) => void
  selected: string[]
  editing: string | null
  can: { create: boolean; update: boolean; remove: boolean }
  onNewList?: (list: PastelList) => void
  onHide: () => void
  store: HeldStore
  acts: PanelActs
  field: React.RefObject<HTMLInputElement | null>
  phone: boolean
  openMenu: boolean
  loading: boolean
  failed: boolean
  keyOf: (id: string) => string
}

/** The column of todos: the lists as tabs, a field that reads plain words, and the todos in groups. */
const TodoPanel = React.memo(function TodoPanel({ todos, lists, now, tab, onTab, display, onDisplay, selected, editing, can, onNewList, onHide, store, acts, field, phone, openMenu, loading, failed, keyOf }: PanelProps) {
  const [text, setText] = React.useState("")
  const [folded, setFolded] = React.useState<string[]>([])
  const today = dayOf(now)
  const over = useHeld(store, (held) => (held?.what === "todo" || held?.what === "move" ? held.list : undefined))
  const open = todos.filter((todo) => !todo.done)
  const tabs = [
    { id: "all", name: "All" },
    { id: "inbox", name: "Inbox" },
    ...lists.map((list) => ({ id: list.id, name: list.name })),
    { id: "today", name: "Today" },
  ].map((item) => ({ ...item, count: open.filter((todo) => inTab(todo, item.id, today)).length }))
  const current = tabs.find((item) => item.id === tab) ?? tabs[0]
  const list = lists.find((item) => item.id === tab)
  const groups = bunches(todos, current.id, display, lists, today)
  const words = readWords(text, { now, minutes: 30, people: [], lists, calendars: [], as: "todo" })
  const offers = React.useCallback((query: string) => offersFor(query, { lists, calendars: [], people: [], now }), [lists, now])
  const total = groups.reduce((sum, group) => sum + group.todos.length, 0)

  function submit() {
    if (!words.title) return
    acts.add({
      id: newId("todo"),
      title: words.title,
      list: words.list ?? list?.id,
      start: words.start !== undefined ? toText(words.start, words.whole) : tab === "today" ? dayText(today) : undefined,
      minutes: words.start !== undefined && !words.whole ? Math.round((words.end! - words.start) / MINUTE) : undefined,
      due: words.due !== undefined ? dayText(words.due) : undefined,
    })
    setText("")
  }

  return (
    <>
      <div className="flex h-12 shrink-0 items-center ps-2 pe-3 max-md:h-14">
        {!phone && (
          <Named name="Hide the todos" keys="[">
            <button type="button" aria-label="Hide the todos" onClick={onHide} className={iconButton}>
              <MenuIcon className="size-3.5" />
            </button>
          </Named>
        )}
        <div role="tablist" aria-label="Lists" className="ms-0.5 flex min-w-0 flex-1 gap-1 overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%_-_24px),transparent)] py-1 pe-6 [scrollbar-width:none] rtl:[mask-image:linear-gradient(to_left,black_calc(100%_-_24px),transparent)]">
          {tabs.map((item) => (
            <button
              key={item.id}
              id={`pastel-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={item.id === current.id}
              aria-controls="pastel-todos"
              tabIndex={item.id === current.id ? 0 : -1}
              onClick={() => onTab(item.id)}
              onKeyDown={(event) => {
                const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
                if (!step) return
                event.stopPropagation()
                const all = [...event.currentTarget.parentElement!.children] as HTMLElement[]
                const next = all[(all.indexOf(event.currentTarget) + step + all.length) % all.length]
                next.focus()
                next.click()
              }}
              className={cn(
                "flex h-7 shrink-0 cursor-pointer items-center gap-[5px] rounded-[8px] px-[9px] text-[13px] font-medium whitespace-nowrap text-ink-2 transition-[background-color,color] duration-150 ease-[ease] hover:bg-hover hover:text-ink focus-ring-inset max-md:h-10 max-md:px-3 max-md:text-[14px]",
                item.id === current.id && "bg-(--picked) text-ink hover:bg-(--picked)"
              )}
            >
              {item.name}
              <span className="text-[12px] font-normal">{item.count}</span>
            </button>
          ))}
        </div>
        {onNewList && <NewList onMake={onNewList} />}
      </div>

      <div id="pastel-todos" role="tabpanel" aria-labelledby={`pastel-tab-${current.id}`} className={cn("min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-8 pt-[27px] [scrollbar-width:none] max-md:px-4 max-md:pt-2", editing ? "pb-60" : "pb-10")}>
        <div className="flex h-[39px] items-center">
          <h2 className="flex min-w-0 items-center gap-[7px] text-[20px] font-semibold tracking-[-0.01em]">
            <span className="grid w-[22px] shrink-0 place-items-center ps-0.5">
              {list ? <Ring tone={list.tone} className="size-[17px]" /> : tab === "inbox" ? <InboxIcon variant="solid" className="size-4 text-ink-2" /> : tab === "today" ? <SunIcon variant="solid" className="size-4 text-ink-2" /> : <ListChecksIcon className="size-4" />}
            </span>
            <span className="truncate">{current.name}</span>
            <span className="text-[16px] font-normal text-ink-3">{current.count}</span>
          </h2>
          <DropdownMenu defaultOpen={openMenu} modal={false}>
            <DropdownMenuTrigger className="ms-auto flex h-7 shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-2 text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink focus-ring data-[state=open]:bg-(--picked) max-md:h-10">
              <SlidersIcon className="size-3.5" />
              Display
            </DropdownMenuTrigger>
            <DropdownMenuContent {...menuProps} align="end" className={cn(menu, "w-[212px]")}>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className={row}>Group by <span className="ms-auto text-ink-3">{GROUPS[display.group ?? (tab === "all" ? "list" : tab === "today" ? "none" : "date")]}</span></DropdownMenuSubTrigger>
                <DropdownMenuSubContent className={menu} data-density="compact">
                  <DropdownMenuRadioGroup value={display.group ?? (tab === "all" ? "list" : tab === "today" ? "none" : "date")} onValueChange={(group) => onDisplay({ ...display, group: group as GroupBy })}>
                    {Object.entries(GROUPS).map(([value, name]) => <DropdownMenuRadioItem key={value} value={value} className={row}>{name}</DropdownMenuRadioItem>)}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className={row}>Sort by <span className="ms-auto truncate text-ink-3">{SORTS[display.sort]}</span></DropdownMenuSubTrigger>
                <DropdownMenuSubContent className={menu} data-density="compact">
                  <DropdownMenuRadioGroup value={display.sort} onValueChange={(sort) => onDisplay({ ...display, sort: sort as SortBy })}>
                    {Object.entries(SORTS).map(([value, name]) => <DropdownMenuRadioItem key={value} value={value} className={row}>{name}</DropdownMenuRadioItem>)}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={display.done} onCheckedChange={(done) => onDisplay({ ...display, done })} onSelect={(event) => event.preventDefault()} className={row}>Show done todos</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {can.create && (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              submit()
            }}
            className="mt-[7px] flex h-10 items-center gap-2 rounded-[8px] border border-line bg-(--field) px-[11px] text-[14px] transition-[border-color,background-color] duration-150 focus-within:border-(--brand) focus-within:bg-(--surface) max-md:h-12 max-md:text-[16px]"
          >
            <WordsField value={text} onChange={setText} marks={words.marks} offers={offers} onSubmit={submit} label="New todo" placeholder="New todo @list @2pm" field={field} className="h-full" />
            {text ? <Key>↵</Key> : <Key>N</Key>}
          </form>
        )}

        {loading ? (
          <div className="mt-6 grid gap-6" aria-hidden>
            {[62, 48, 70, 40, 56].map((width, n) => (
              <div key={n} className="flex items-center gap-3">
                <Skeleton className="size-[17px] rounded-[6px]" />
                <Skeleton className="h-3.5 rounded-[5px]" style={{ width: `${width}%` }} />
              </div>
            ))}
          </div>
        ) : (
          groups.map((group) => {
            const shut = folded.includes(group.key)
            return (
              <section key={group.key} aria-label={group.name} data-drop={group.drop} className={cn("-mx-3 mt-3 rounded-[10px] px-3 transition-[background-color] duration-150", over !== undefined && over === group.drop && "bg-(--mark)")}>
                <h3 className="flex h-[34px] items-center">
                  <button
                    type="button"
                    aria-expanded={!shut}
                    onClick={() => setFolded((keys) => (shut ? keys.filter((key) => key !== group.key) : [...keys, group.key]))}
                    className="-ms-[15px] flex h-7 min-w-0 cursor-pointer items-center rounded-[6px] pe-1.5 text-[13px] font-medium focus-ring-inset max-md:-ms-1 max-md:h-10"
                  >
                    <ChevronDownIcon play="none" className={cn("size-3 shrink-0 text-ink-2 transition-transform duration-150 ease-[ease] motion-reduce:transition-none", shut && "-rotate-90 rtl:rotate-90")} />
                    {(group.inbox || group.tone) && (
                      <span className="ms-[5px] grid w-[17px] shrink-0 place-items-center">{group.tone ? <Ring tone={group.tone} /> : <InboxIcon variant="solid" className="size-3.5 text-ink-2" />}</span>
                    )}
                    <span className={cn("truncate", group.inbox || group.tone ? "ms-[9px]" : "ms-[6px]")}>{group.name}</span>
                    <span className="ms-1 font-normal text-ink-3">{group.todos.length}</span>
                  </button>
                </h3>
                {!shut && group.todos.length > 0 && (
                  <ul aria-label={group.name}>
                    {group.todos.map((todo) => (
                      <TodoRow key={keyOf(todo.id)} todo={todo} now={now} selected={selected.includes(todo.id)} editing={editing === todo.id} can={can.update} canRemove={can.remove} canCreate={can.create} phone={phone} lists={lists} acts={acts} />
                    ))}
                  </ul>
                )}
              </section>
            )
          })
        )}
        {!loading && total === 0 && (
          <div className="mt-8 text-center text-[13px] leading-5 text-ink-2">
            <p className="font-medium text-ink">{failed ? "Your todos did not load" : todos.length ? "Nothing here" : "No todos yet"}</p>
            {!failed && can.create && <p className="mx-auto mt-0.5 max-w-[250px] text-balance">{todos.length ? "Add one, or drag a todo from another list." : phone ? "Write one above. Add a time and it is on the calendar too." : "Write one above. Then drag it onto the calendar to give it a time."}</p>}
          </div>
        )}
      </div>
    </>
  )
})

/** A small window that makes a list: its name and its colour. */
function NewList({ onMake }: { onMake: (list: PastelList) => void }) {
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [tone, setTone] = React.useState<PastelTone>("green")
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Named name="New list">
        <PopoverTrigger aria-label="New list" className={iconButton}>
          <PlusIcon className="size-4" />
        </PopoverTrigger>
      </Named>
      <PopoverContent aria-label="New list" align="end" data-density="compact" className={cn(menu, "w-[252px] rounded-[12px] p-3")}>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!name.trim()) return
            onMake({ id: newId("list"), name: name.trim(), tone })
            setName("")
            setOpen(false)
          }}
          className="grid gap-3"
        >
          <input value={name} onChange={(event) => setName(event.target.value)} aria-label="Name of the list" placeholder="Name of the list" className="h-8 min-w-0 rounded-[8px] bg-(--field) px-2.5 text-[13px] outline-none placeholder:text-ink-3 focus-visible:outline-2 focus-visible:outline-(--focus) max-md:h-11 max-md:text-[16px]" />
          <Tones value={tone} onPick={setTone} />
          <button type="submit" disabled={!name.trim()} className="h-7 cursor-pointer rounded-[8px] bg-brand text-[13px] font-semibold text-brand-ink transition-[opacity,scale] duration-150 focus-ring active:scale-[0.98] disabled:cursor-default disabled:opacity-50 max-md:h-11">
            Make the list
          </button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

function Tones({ value, onPick }: { value?: PastelTone; onPick: (tone: PastelTone) => void }) {
  return (
    <div role="group" aria-label="Colour" className="flex flex-wrap gap-1">
      {TONE_NAMES.map((tone) => (
        <button key={tone} type="button" aria-label={tone} aria-pressed={tone === value} onClick={() => onPick(tone)} className="grid size-[30px] cursor-pointer place-items-center rounded-full hover:bg-hover focus-ring aria-pressed:shadow-[inset_0_0_0_1.5px_var(--ink)] max-md:size-10">
          <Dot tone={tone} className="size-[18px]" />
        </button>
      ))}
    </div>
  )
}

type QuickProps = {
  known: Omit<Known, "as">
  lists: PastelList[]
  calendars: PastelCalendar[]
  people: PastelPerson[]
  can: { event: boolean; todo: boolean }
  store: HeldStore
  start: string
  onAdd: (words: Words) => void
  field: React.RefObject<HTMLInputElement | null>
  onLeave?: () => void
}

/** The bar at the bottom. It turns plain words into an event or a todo, and shows which as you type. */
function QuickBar({ known, lists, calendars, people, can, store, start, onAdd, field, onLeave }: QuickProps) {
  const [text, setText] = React.useState(start)
  const [as, setAs] = React.useState<"event" | "todo" | null>(null)
  const read = readWords(text, { ...known, as: as ?? (can.event && can.todo ? "any" : can.event ? "event" : "todo") })
  /* An event needs a time, so one without gets the next half hour. */
  const soon = near(known.now + 15 * MINUTE, 30)
  const words = read.kind === "event" && read.start === undefined ? { ...read, start: soon, end: soon + known.minutes * MINUTE } : read
  const offers = React.useCallback((query: string) => offersFor(query, { lists, calendars, people, now: known.now }), [lists, calendars, people, known.now])
  const today = dayOf(known.now)
  const typed = text.trim() !== ""

  /* The block shows on the calendar while you type. */
  const { start: from, end: to, whole, title } = words
  const tone = calendars.find((item) => item.id === words.calendar)?.tone ?? lists.find((item) => item.id === words.list)?.tone ?? "blue"
  React.useEffect(() => {
    store.set(typed && from !== undefined ? { what: "new", ids: [], title: title || "New event", tone, span: { start: from, end: to!, whole }, x: 0, y: 0 } : null)
    return () => store.set(null)
  }, [store, typed, from, to, whole, title, tone])

  function submit() {
    if (!words.title) return
    onAdd(words)
    setText("")
    setAs(null)
  }
  const guests = words.guests.map((id) => people.find((person) => person.id === id)?.name.split(" ")[0]).filter(Boolean)
  const list = lists.find((item) => item.id === words.list)
  const calendar = calendars.find((item) => item.id === words.calendar)
  const facts = [
    words.start !== undefined && { icon: <ClockIcon variant="solid" play="none" />, text: `${nearDay(words.start, today)}${words.whole ? (words.kind === "event" && words.end! - words.start > DAY ? ` to ${shortDay(words.end! - DAY)}` : "") : `, ${words.kind === "todo" ? clock(words.start) : clocks(words.start, words.end!)}`}` },
    words.due !== undefined && { icon: <FlagIcon variant="solid" play="none" />, text: `Due ${nearDay(words.due, today).toLowerCase()}` },
    words.repeat && { icon: <RotateCcwIcon play="none" />, text: REPEATS[words.repeat] },
    words.where && { icon: <MapPinIcon variant="solid" play="none" />, text: words.where },
    guests.length > 0 && { icon: <UserIcon variant="solid" play="none" />, text: guests.join(", ") },
    calendar && { icon: <Dot tone={calendar.tone} className="size-2.5" />, text: calendar.name },
    list && { icon: <Dot tone={list.tone} className="size-2.5" />, text: list.name },
  ].filter((fact) => !!fact)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      className={cn("w-full max-w-[600px] rounded-[12px]", glass)}
    >
      <div className={cn("grid transition-[grid-template-rows] duration-200 ease-[ease] motion-reduce:transition-none", typed ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden" aria-live="polite">
          {typed && (
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-line px-2 py-[7px] text-[12px] font-medium whitespace-nowrap [scrollbar-width:none]">
              <button
                type="button"
                disabled={!can.event || !can.todo}
                onClick={() => {
                  setAs(words.kind === "event" ? "todo" : "event")
                  field.current?.focus()
                }}
                aria-label={`This makes ${words.kind === "event" ? "an event" : "a todo"}. Change it to ${words.kind === "event" ? "a todo" : "an event"}`}
                className="flex h-[22px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[6px] bg-(--mark) px-2 text-ink focus-ring-inset disabled:cursor-default max-md:h-9"
              >
                {words.kind === "event" ? <CalendarIcon play="none" className="size-3" /> : <ListChecksIcon play="none" className="size-3" />}
                {words.kind === "event" ? "Event" : "Todo"}
                {can.event && can.todo && <ChevronsUpDownIcon play="none" className="size-2.5 opacity-60" />}
              </button>
              {facts.map((fact) => (
                <span key={fact.text} className="flex h-[22px] shrink-0 items-center gap-1.5 rounded-[6px] bg-fill px-2 text-ink-2 [&_svg]:size-3">
                  {fact.icon}
                  {fact.text}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex h-12 items-center gap-1 ps-[14px] pe-2 text-[14px] max-md:h-14 max-md:text-[16px]">
        <WordsField value={text} onChange={setText} marks={words.marks} offers={offers} onSubmit={submit} onLeave={onLeave} label="Add an event or a todo in plain words" placeholder="Lunch fri 1pm" above field={field} className="h-full" />
        <Named name="Add a list, a person or a time" side="top">
          <button
            type="button"
            aria-label="Add a list, a person or a time"
            onClick={() => {
              setText((now) => (/(^|\s)$/.test(now) ? `${now}@` : `${now} @`))
              field.current?.focus()
            }}
            className={cn(iconButton, "size-8")}
          >
            <AtSignIcon className="size-4" />
          </button>
        </Named>
        <button type="submit" aria-label="Add" disabled={!words.title} className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-[8px] bg-brand text-brand-ink transition-[opacity,scale] duration-150 ease-[ease] focus-ring active:scale-[0.94] disabled:cursor-default max-md:size-10">
          <ArrowUpIcon className="size-4" strokeWidth={1.4} />
        </button>
      </div>
    </form>
  )
}

type Choice = { key: string; name: string; when: string; start: number; whole: boolean }

/** Gives the chosen todos a time: a few good guesses, or what you type. */
function Planner({ now, free, onPick, onClose }: { now: number; free: number; onPick: (start: number | null, whole: boolean) => void; onClose: () => void }) {
  const id = React.useId()
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const field = React.useRef<HTMLInputElement>(null)
  const today = dayOf(now)
  React.useEffect(() => field.current?.focus({ preventScroll: true }), [])
  const say = (start: number, whole = false) => `${shortWeekday(start)}, ${shortDay(start)}${whole ? "" : `, ${clock(start)}`}`
  const read = readWords(text, { now, minutes: 60, people: [], lists: [], calendars: [], as: "todo" })
  const choice = (key: string, name: string, start: number, whole = false): Choice => ({ key, name, start, whole, when: say(start, whole) })
  const choices: Choice[] = text.trim()
    ? read.start === undefined
      ? []
      : [choice("typed", nearDay(read.start, today) === shortDay(read.start) ? WEEKDAYS[weekday(read.start)] : nearDay(read.start, today), read.start, read.whole), ...(read.whole ? [choice("typed9", "In the morning", read.start + 9 * HOUR), choice("typed14", "In the afternoon", read.start + 14 * HOUR)] : [])]
    : [
        choice("free", "Next free time", free),
        ...(now < today + 17 * HOUR ? [choice("evening", "This evening", today + 18 * HOUR)] : []),
        choice("tomorrow", "Tomorrow", today + DAY + 9 * HOUR),
        choice("week", "Next week", weekStartOf(today, 1) + 7 * DAY + 9 * HOUR),
      ]
  const chosen = Math.min(at, choices.length - 1)
  return (
    <div role="dialog" aria-label="Schedule" className={cn("mb-2 w-full max-w-[470px] animate-in rounded-[12px] p-[6px] text-[13px] duration-150 ease-[ease] fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none", glass)}>
      <ul id={id} role="listbox" aria-label="Times">
        {choices.map((item, n) => (
          <li
            key={item.key}
            id={`${id}-${n}`}
            role="option"
            aria-selected={n === chosen}
            onPointerMove={() => n !== chosen && setAt(n)}
            onClick={() => onPick(item.start, item.whole)}
            className={cn("flex h-8 cursor-pointer items-center gap-2 rounded-[7px] px-2.5 font-medium max-md:h-11", n === chosen && "bg-hover")}
          >
            {item.name}
            <span className="ms-auto text-[12px] text-ink-2 tabular-nums">{item.when}</span>
            <span aria-hidden className={cn("w-3 text-ink-3", n !== chosen && "opacity-0")}>↵</span>
          </li>
        ))}
        {!choices.length && <li role="presentation" className="px-2.5 py-1.5 text-ink-2">Try “friday 3pm” or “in 2 days”.</li>}
      </ul>
      <div className="mt-[6px] flex items-center gap-1.5">
        <input
          ref={field}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              if (choices.length) setAt((chosen + (event.key === "ArrowDown" ? 1 : choices.length - 1)) % choices.length)
            } else if (event.key === "Enter" && choices.length) {
              event.preventDefault()
              onPick(choices[chosen].start, choices[chosen].whole)
            } else if (event.key === "Escape") {
              event.stopPropagation()
              onClose()
            }
          }}
          role="combobox"
          aria-label="When"
          aria-expanded={choices.length > 0}
          aria-controls={id}
          aria-activedescendant={choices.length ? `${id}-${chosen}` : undefined}
          placeholder="such as next friday"
          autoComplete="off"
          className="h-9 min-w-0 flex-1 rounded-[8px] bg-fill px-3 text-ink focus-ring-inset placeholder:text-ink-3 max-md:h-11 max-md:text-[16px]"
        />
        <button type="button" onClick={() => onPick(null, false)} className="h-9 shrink-0 cursor-pointer rounded-[8px] px-3 font-medium text-ink-2 hover:bg-hover hover:text-ink focus-ring max-md:h-11">
          No time
        </button>
      </div>
    </div>
  )
}

/** The bar for the todos you chose, with the keys that do the same. */
function ChosenBar({ todos, now, can, canCreate, canRemove, lists, acts, planning, onPlan, onDone, onClear, onCopy, onDouble, onRemove, onMove }: {
  todos: PastelTodo[]
  now: number
  can: boolean
  canCreate: boolean
  canRemove: boolean
  lists: PastelList[]
  acts: PanelActs
  planning: boolean
  onPlan: () => void
  onDone: () => void
  onClear: () => void
  onCopy: () => void
  onDouble: () => void
  onRemove: () => void
  onMove: (list?: string) => void
}) {
  const one = todos.length === 1 ? todos[0] : null
  const start = one?.start ? toMs(one.start) : null
  const all = todos.every((todo) => todo.done)
  const button = "flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-2.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-hover focus-ring data-[state=open]:bg-(--picked) aria-expanded:bg-(--picked) max-md:h-10"
  return (
    <div role="toolbar" aria-label="Chosen todos" className={cn("flex h-[54px] w-full max-w-[470px] animate-in items-center gap-1 rounded-[12px] px-2.5 duration-150 ease-[ease] fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none", glass)}>
      <Named name="Let go" keys="Esc" side="top">
        <button type="button" aria-label="Let go of them" onClick={onClear} className={cn(iconButton, "size-8")}>
          <ArrowLeftIcon className="size-4 rtl:-scale-x-100" />
        </button>
      </Named>
      <span role="status" className="me-auto truncate px-1 text-[13px] font-medium">
        {todos.length} selected
      </span>
      {can && (
        <button type="button" onClick={onDone} className={button}>
          <CheckIcon className="size-4 text-ink-2" />
          {all ? "Not done" : "Done"}
          <Key>D</Key>
        </button>
      )}
      {can && (
        <button type="button" onClick={onPlan} aria-expanded={planning} className={button}>
          <ZapIcon variant="solid" className="size-3.5 text-ink-2" />
          {start === null ? "Schedule" : isDay(one!.start!) ? nearDay(start, dayOf(now)) : `${nearDay(start, dayOf(now))}, ${clock(start)}`}
          <Key>H</Key>
        </button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More" className={cn(iconButton, "size-8")}>
          <MoreIcon className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent {...menuProps} side="top" align="end" className={cn(menu, "w-[196px]")}>
          {one && <Row icon={<ListChecksIcon />} keys="↵" onPick={() => acts.edit(one.id)}>Open</Row>}
          {can && <MoveTo lists={lists} at={one?.list ?? (one ? "" : "-")} onMove={onMove} />}
          <DropdownMenuSeparator />
          <Row icon={<ClipboardIcon variant="solid" />} keys="⌘C" onPick={onCopy}>{one ? "Copy title" : "Copy titles"}</Row>
          {canCreate && <Row icon={<CopyIcon variant="solid" />} keys="⌘D" onPick={onDouble}>Duplicate</Row>}
          {canRemove && <DropdownMenuSeparator />}
          {canRemove && <Row icon={<TrashIcon variant="solid" />} danger keys="⌫" onPick={onRemove}>Delete</Row>}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/* The list opens at the time it has, once the menu knows how tall it can be. */
function showTime(node: HTMLElement | null) {
  requestAnimationFrame(() => {
    const box = node?.closest<HTMLElement>("[role=menu]")
    if (!node || !box) return
    box.scrollTop = node.offsetTop - 110
    node.focus({ preventScroll: true })
  })
}

/** A time as a menu. Typing "9:4" goes to 9:45. */
function TimePick({ at, from, onPick, label, disabled }: { at: number; from?: number; onPick: (ms: number) => void; label: string; disabled: boolean }) {
  const day = dayOf(at)
  const first = from === undefined ? day : from + STEP * MINUTE
  const times = Array.from({ length: from === undefined ? 96 : 48 }, (_, n) => first + n * STEP * MINUTE)
  if (!times.includes(at)) times.push(at)
  times.sort((a, b) => a - b)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger disabled={disabled} aria-label={`${label}, ${clock(at)}`} className="-mx-1.5 h-6 cursor-pointer justify-self-start rounded-[6px] px-1.5 text-[13px] font-semibold tabular-nums enabled:hover:bg-hover focus-ring disabled:cursor-default data-[state=open]:bg-(--picked) max-md:h-10">
        {clock(at)}
      </DropdownMenuTrigger>
      <DropdownMenuContent {...menuProps} className={cn(menu, "max-h-[min(280px,var(--radix-dropdown-menu-content-available-height))] min-w-[150px]")}>
        <DropdownMenuRadioGroup value={String(at)} onValueChange={(value) => onPick(Number(value))}>
          {times.map((time) => (
            <DropdownMenuRadioItem
              key={time}
              value={String(time)}
              className={cn(row, "tabular-nums")}
              ref={time === at ? showTime : undefined}
            >
              {clock(time)}
              {from !== undefined && <span className="text-[12px] text-ink-3">{length((time - from) / MINUTE)}</span>}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const ANSWERS: Record<PastelAnswer, { name: string; sum: string; dot: string }> = {
  going: { name: "Going", sum: "going", dot: cn(TONES.green, "bg-(--t4)") },
  maybe: { name: "Maybe", sum: "maybe", dot: cn(TONES.orange, "bg-(--t4)") },
  declined: { name: "Not going", sum: "not going", dot: cn(TONES.red, "bg-(--t4)") },
  waiting: { name: "Answer", sum: "awaiting", dot: "bg-(--edge)" },
}
const REMINDERS = [0, 5, 10, 30, 60, 1440]
const remindText = (minutes: number) => (minutes === 0 ? "When it starts" : minutes === 1440 ? "A day before" : `${length(minutes)} before`)
const section = "relative flex gap-2.5 border-t border-line px-4 py-3 first:border-0"
const cardIcon = "mt-[3px] size-4 shrink-0 text-ink-2"

type CardProps = {
  /** The one that is open. Of a repeating event, the day that was opened. */
  span: Span
  event?: PastelEvent
  todo?: PastelTodo
  draft: boolean
  readOnly: boolean
  people: PastelPerson[]
  calendars: PastelCalendar[]
  lists: PastelList[]
  canRemove: boolean
  canCreate: boolean
  canTodo: boolean
  onEvent: (changes: Partial<PastelEvent>) => void
  onTodo: (changes: Partial<PastelTodo>) => void
  onSpan: (span: Span) => void
  onCreate: (as: "event" | "todo") => void
  onClose: () => void
  onCopy: () => void
  onDouble: () => void
  onRemove: (once: boolean) => void
}

/** What is inside the card: every part can be changed where it stands, and saves by itself. */
function CardBody({ span, event, todo, draft, readOnly, people, calendars, lists, canRemove, canCreate, canTodo, onEvent, onTodo, onSpan, onCreate, onClose, onCopy, onDouble, onRemove }: CardProps) {
  const item = event ?? todo!
  const save = (changes: { title?: string; note?: string; done?: boolean }) => (event ? onEvent(changes) : onTodo(changes))
  const saved = useText(item.title, (title) => save({ title: title.trim() || item.title }))
  const note = useText(item.note ?? "", (next) => save({ note: next.trim() || undefined }))
  const where = useText(event?.where ?? "", (next) => onEvent(/^https?:\/\//.test(next.trim()) ? { call: next.trim() } : { where: next.trim() || undefined }))
  const title = draft ? { flush: () => {}, field: { value: item.title, onChange: (change: React.ChangeEvent<HTMLInputElement>) => onEvent({ title: change.target.value }), onBlur: () => {} } } : saved
  const field = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    if (draft) field.current?.focus({ preventScroll: true })
  }, [draft])
  const calendar = calendars.find((one) => one.id === event?.calendar)
  const list = lists.find((one) => one.id === todo?.list)
  const last = span.whole ? span.end - DAY : span.end
  const lasts = span.end - span.start
  const fixed = readOnly
  const day = (ms: number) => `${shortDay(ms)} ${yearOf(ms)}`
  const answer = event?.answer && ANSWERS[event.answer]
  const small = "-mx-1.5 flex h-6 cursor-pointer items-center gap-1.5 rounded-[6px] px-1.5 text-[12px] font-medium text-ink-2 enabled:hover:bg-hover enabled:hover:text-ink focus-ring disabled:cursor-default data-[state=open]:bg-(--picked) max-md:h-10 max-md:text-[13px]"
  const foot = cn(quiet, "h-8 min-w-8 gap-1.5 rounded-[8px] px-1.5 text-[13px] font-medium max-md:h-10 max-md:min-w-10")

  return (
    <>
      <div className={cn(section, "pt-[13px]")}>
        <span className="pt-[3px]"><Tick checked={!!item.done} onChange={fixed || draft ? undefined : (done) => save({ done })} label="Done" /></span>
        <div className="min-w-0 flex-1">
          <input
            {...title.field}
            ref={field}
            readOnly={fixed}
            aria-label="Title"
            placeholder="New event"
            onKeyDown={(press) => {
              if (press.key !== "Enter" || press.nativeEvent.isComposing) return
              title.flush()
              if (draft) onCreate("event")
              else onClose()
            }}
            className={cn(bareField, "block h-6 w-full text-[16px] font-medium", item.done && "line-through")}
          />
          {(!fixed || item.note) && <textarea {...note.field} readOnly={fixed} aria-label="Note" placeholder="Add a note" rows={1} className={cn(bareField, "mt-0.5 block field-sizing-content max-h-32 w-full resize-none text-[13px] leading-5 text-ink-2")} />}
        </div>
      </div>

      {event && (!fixed || !!event.guests?.length) && <Guests guests={event.guests ?? []} people={people} fixed={fixed} onChange={(guests) => onEvent({ guests: guests.length ? guests : undefined })} />}

      {event && (!fixed || event.where) && (
        <div className={cn(section, "h-[45px] items-center py-0 max-md:h-14")}>
          <MapPinIcon variant="solid" className={cn(cardIcon, "mt-0")} />
          <input {...where.field} readOnly={fixed} aria-label="Place or the address of a call" placeholder="Place, or the address of a call" onKeyDown={(press) => press.key === "Enter" && where.flush()} className={cn(bareField, "h-full flex-1 text-[13px] font-medium")} />
          {event.call && (
            <span className="flex h-7 shrink-0 items-center rounded-[8px] bg-fill max-md:h-10">
              <a href={/^(https?:|tel:|mailto:|\/)/.test(event.call) ? event.call : undefined} target="_blank" rel="noreferrer" className="flex h-full items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] font-semibold hover:bg-hover focus-ring">
                <VideoIcon variant="solid" className="size-3.5 text-ink-2" />
                Join the call
              </a>
              {!fixed && (
                <button type="button" aria-label="Take the call off" onClick={() => onEvent({ call: undefined })} className={cn(quiet, "h-full w-6 rounded-[8px] max-md:w-10")}>
                  <XIcon className="size-3" />
                </button>
              )}
            </span>
          )}
        </div>
      )}

      <div className={cn(section, "py-[13px]")}>
        <ClockIcon variant="solid" className={cn(cardIcon, "mt-1")} />
        <div className="grid min-w-0 flex-1 grid-cols-[auto_16px_auto_1fr] items-center gap-x-2.5 gap-y-0.5 text-[13px]">
          {!span.whole && (
            <>
              <TimePick at={span.start} label="Starts" disabled={fixed} onPick={(start) => onSpan({ ...span, start, end: start + lasts })} />
              <ArrowRightIcon className="size-3.5 text-ink-3 rtl:-scale-x-100" />
              <TimePick at={span.end} from={span.start} label="Ends" disabled={fixed} onPick={(end) => onSpan({ ...span, end })} />
            </>
          )}
          {span.whole && <span className="col-span-3 h-6 leading-6 font-semibold">All day</span>}
          <label className={cn("flex h-6 items-center gap-2 justify-self-end text-[12px] font-medium text-ink-2 max-md:h-10", !fixed && "cursor-pointer")}>
            <Switch
              size="sm"
              checked={span.whole}
              disabled={fixed}
              onCheckedChange={(whole) => onSpan(whole ? { whole, start: dayOf(span.start), end: dayOf(span.start) + DAY } : { whole, start: span.start + 9 * HOUR, end: span.start + 10 * HOUR })}
            />
            All day
          </label>
          <DayPick day={dayOf(span.start)} onPick={(to) => to !== null && onSpan({ ...span, start: span.start + to - dayOf(span.start), end: span.end + to - dayOf(span.start) })}>
            <button type="button" disabled={fixed} aria-label={`Day, ${longDay(span.start)}`} className={small}>{day(span.start)}</button>
          </DayPick>
          {span.whole || dayOf(last) !== dayOf(span.start) ? (
            <>
              <ArrowRightIcon className="size-3.5 text-ink-3 rtl:-scale-x-100" />
              <DayPick day={dayOf(last)} onPick={(to) => to !== null && to >= dayOf(span.start) && onSpan({ ...span, end: span.whole ? to + DAY : to + (span.end - dayOf(span.end)) })}>
                <button type="button" disabled={fixed || !!todo} aria-label={`Last day, ${longDay(last)}`} className={small}>{day(last)}</button>
              </DayPick>
            </>
          ) : (
            <span className="col-span-2 truncate text-[12px] text-ink-3">{length((span.end - span.start) / MINUTE)}</span>
          )}
          {event ? (
            <DropdownMenu>
              <DropdownMenuTrigger disabled={fixed} className={cn(small, "justify-self-end whitespace-nowrap")}>
                <RotateCcwIcon className="size-3.5" />
                {event.repeat ? REPEATS[event.repeat] : "Repeat"}
              </DropdownMenuTrigger>
              <DropdownMenuContent {...menuProps} align="end">
                <DropdownMenuRadioGroup value={event.repeat ?? ""} onValueChange={(repeat) => onEvent({ repeat: (repeat || undefined) as PastelRepeat | undefined })}>
                  <DropdownMenuRadioItem value="" className={row}>Does not repeat</DropdownMenuRadioItem>
                  {Object.entries(REPEATS).map(([value, name]) => <DropdownMenuRadioItem key={value} value={value} className={row}>{name}</DropdownMenuRadioItem>)}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <span />
          )}
        </div>
      </div>

      <div className={cn(section, "h-[49px] items-center gap-0.5 px-2 py-0 max-md:h-14")}>
        {fixed ? (
          <span className="flex min-w-0 items-center gap-2 px-2 text-[12px] text-ink-2">
            <Dot tone={calendar?.tone} />
            <span className="truncate">{calendar?.name}. It can be read, not changed.</span>
          </span>
        ) : (
          <>
            {event && (
              <Popover>
                <Named name="Colour" side="top">
                  <PopoverTrigger aria-label="Colour" className={foot}>
                    <Dot tone={event.tone ?? calendar?.tone} />
                  </PopoverTrigger>
                </Named>
                <PopoverContent aria-label="Colour" align="start" side="top" data-density="compact" className={cn(menu, "w-[216px] rounded-[12px] p-2 max-md:w-[276px]")}>
                  <Tones value={event.tone ?? calendar?.tone} onPick={(tone) => onEvent({ tone: tone === calendar?.tone ? undefined : tone })} />
                </PopoverContent>
              </Popover>
            )}
            <DropdownMenu>
              <Named name={event ? "Calendar" : "List"} side="top">
                <DropdownMenuTrigger aria-label={event ? `Calendar, ${calendar?.name ?? ""}` : `List, ${list?.name ?? "Inbox"}`} className={cn(foot, "min-w-0 shrink")}>
                  {event ? <CalendarIcon variant="solid" className={cn("size-4 text-(--t4)", TONES[calendar?.tone ?? "blue"])} /> : list ? <Ring tone={list.tone} /> : <InboxIcon variant="solid" className="size-4" />}
                  {todo && <span className="truncate">{list?.name ?? "Inbox"}</span>}
                </DropdownMenuTrigger>
              </Named>
              <DropdownMenuContent {...menuProps} side="top">
                <DropdownMenuRadioGroup value={event ? event.calendar : (todo!.list ?? "")} onValueChange={(value) => (event ? onEvent({ calendar: value }) : onTodo({ list: value || undefined }))}>
                  {todo && <DropdownMenuRadioItem value="" className={row}><InboxIcon variant="solid" />Inbox</DropdownMenuRadioItem>}
                  {(event ? calendars.filter((one) => !one.readOnly) : lists).map((one) => (
                    <DropdownMenuRadioItem key={one.id} value={one.id} className={row}>
                      {event ? <Dot tone={one.tone} className="size-3" /> : <Ring tone={one.tone} className="size-3.5" />}
                      {one.name}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {event && (
              <>
                <Named name={event.private ? "Private" : "Others can see it"} side="top">
                  <button type="button" aria-label="Private" aria-pressed={!!event.private} onClick={() => onEvent({ private: event.private ? undefined : true })} className={cn(foot, event.private && "bg-fill text-ink")}>
                    <LockIcon variant={event.private ? "solid" : "outline"} className="size-4" />
                  </button>
                </Named>
                <DropdownMenu>
                  <Named name="Reminder" side="top">
                    <DropdownMenuTrigger aria-label={`Reminder, ${typeof event.remind !== "number" ? "none" : remindText(event.remind)}`} className={foot}>
                      <BellIcon variant={typeof event.remind !== "number" ? "outline" : "solid"} className="size-4" />
                    </DropdownMenuTrigger>
                  </Named>
                  <DropdownMenuContent {...menuProps} side="top">
                    <DropdownMenuRadioGroup value={String(event.remind ?? "")} onValueChange={(value) => onEvent({ remind: value === "" ? undefined : Number(value) })}>
                      <DropdownMenuRadioItem value="" className={row}>No reminder</DropdownMenuRadioItem>
                      {REMINDERS.map((minutes) => <DropdownMenuRadioItem key={minutes} value={String(minutes)} className={row}>{remindText(minutes)}</DropdownMenuRadioItem>)}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
                <button type="button" aria-label={event.free ? "Free, others can book this time" : "Busy, others cannot book this time"} onClick={() => onEvent({ free: event.free ? undefined : true })} className={cn(foot, "px-2")}>
                  <span aria-hidden className="grid gap-[3px]">
                    <span className={cn("size-1 rounded-full", event.free ? "bg-ink" : "bg-ink/30")} />
                    <span className={cn("size-1 rounded-full", event.free ? "bg-ink/30" : "bg-ink")} />
                  </span>
                  {event.free ? "Free" : "Busy"}
                </button>
              </>
            )}
          </>
        )}
        <span className="ms-auto" />
        {draft ? (
          <span className="me-1.5 flex h-7 items-center rounded-[7px] bg-(--go) text-[12px] font-semibold text-(--surface) max-md:h-10 dark:text-(--on-tone)">
            <button type="button" onClick={() => onCreate("event")} className="flex h-full cursor-pointer items-center rounded-s-[7px] px-3 transition-opacity duration-150 hover:opacity-85 focus-ring">
              Create event
            </button>
            {canTodo && (
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="More ways to save it" className="grid h-full w-7 cursor-pointer place-items-center rounded-e-[7px] border-s border-current/25 transition-opacity duration-150 hover:opacity-85 focus-ring max-md:w-10">
                  <ChevronDownIcon className="size-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent {...menuProps} align="end">
                  <Row icon={<CalendarIcon variant="solid" />} keys="↵" onPick={() => onCreate("event")}>Create event</Row>
                  <Row icon={<ListChecksIcon />} onPick={() => onCreate("todo")}>Create a todo</Row>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </span>
        ) : (
          <>
            {event?.answer && answer && !fixed && (
              <DropdownMenu>
                <DropdownMenuTrigger aria-label={`Your answer, ${event.answer === "waiting" ? "none yet" : answer.name}`} className={cn(foot, "px-2 whitespace-nowrap")}>
                  <span aria-hidden className={cn("h-2 w-3.5 rounded-full", answer.dot)} />
                  {answer.name}
                </DropdownMenuTrigger>
                <DropdownMenuContent {...menuProps} align="end" side="top">
                  <DropdownMenuRadioGroup value={event.answer} onValueChange={(value) => onEvent({ answer: value as PastelAnswer })}>
                    {(["going", "maybe", "declined"] as const).map((value) => (
                      <DropdownMenuRadioItem key={value} value={value} className={row}>
                        <span aria-hidden className={cn("h-2 w-3.5 rounded-full", ANSWERS[value].dot)} />
                        {ANSWERS[value].name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {(!fixed || canCreate) && (
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="More" className={cn(foot, "size-9 max-md:size-10")}>
                  <MoreIcon className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent {...menuProps} align="end" side="top" className={cn(menu, "min-w-[162px]")}>
                  {canCreate && <Row icon={<CopyIcon variant="solid" />} keys="⌘D" onPick={onDouble}>Duplicate</Row>}
                  <Row icon={<ClipboardIcon variant="solid" />} keys="⌘C" onPick={onCopy}>Copy</Row>
                  {todo && !fixed && <Row icon={<ZapIcon variant="solid" />} onPick={() => onTodo({ start: undefined })}>Take off the calendar</Row>}
                  {canRemove && !fixed && <DropdownMenuSeparator />}
                  {canRemove && !fixed && event?.repeat && <Row icon={<XIcon />} danger onPick={() => onRemove(true)}>Delete this one</Row>}
                  {canRemove && !fixed && <Row icon={<TrashIcon variant="solid" />} danger keys="⌫" onPick={() => onRemove(false)}>{event?.repeat ? "Delete all of them" : event ? "Delete event" : "Delete todo"}</Row>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </>
        )}
      </div>
    </>
  )
}

function Guests({ guests, people, fixed, onChange }: { guests: PastelGuest[]; people: PastelPerson[]; fixed: boolean; onChange: (guests: PastelGuest[]) => void }) {
  const id = React.useId()
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const named = (who: string): PastelPerson => people.find((person) => person.id === who) ?? { id: who, name: who }
  const words = text.trim().toLowerCase()
  const found = words ? people.filter((person) => !guests.some((guest) => guest.who === person.id) && `${person.name} ${person.email ?? ""}`.toLowerCase().includes(words)).slice(0, 5) : []
  const chosen = Math.min(at, found.length - 1)
  const counts = (["going", "maybe", "declined", "waiting"] as const).map((answer) => [guests.filter((guest) => guest.answer === answer).length, ANSWERS[answer].sum] as const).filter(([count]) => count > 0)
  function add(who: string) {
    onChange([...guests, { who, answer: "waiting" }])
    setText("")
    setAt(0)
  }
  return (
    <div className={section}>
      <UserIcon variant="solid" className={cardIcon} />
      <div className="relative min-w-0 flex-1">
        {!fixed && (
          <input
            value={text}
            onChange={(event) => {
              setText(event.target.value)
              setAt(0)
            }}
            onBlur={() => setText("")}
            onKeyDown={(event) => {
              if (found.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
                event.preventDefault()
                setAt((chosen + (event.key === "ArrowDown" ? 1 : found.length - 1)) % found.length)
              } else if (event.key === "Enter" && words) {
                event.preventDefault()
                if (found.length) add(found[chosen].id)
                else if (/^\S+@\S+\.\S+$/.test(words)) add(text.trim())
              } else if (event.key === "Escape" && text) {
                event.stopPropagation()
                setText("")
              }
            }}
            role="combobox"
            aria-label="Add guests"
            aria-expanded={found.length > 0}
            aria-controls={id}
            aria-activedescendant={found.length ? `${id}-${chosen}` : undefined}
            placeholder="Add guests"
            autoComplete="off"
            className={cn(bareField, "block h-[22px] w-full text-[13px] font-medium max-md:h-10")}
          />
        )}
        {found.length > 0 && (
          <ul id={id} role="listbox" aria-label="People" className={cn("absolute start-0 top-7 z-50 w-64 rounded-[10px] p-[5px] text-[13px]", glass)}>
            {found.map((person, n) => (
              <li
                key={person.id}
                id={`${id}-${n}`}
                role="option"
                aria-selected={n === chosen}
                onPointerMove={() => n !== chosen && setAt(n)}
                onPointerDown={(event) => {
                  event.preventDefault()
                  add(person.id)
                }}
                className={cn("flex h-[34px] cursor-pointer items-center gap-2 rounded-[6px] px-2 max-md:h-11", n === chosen && "bg-hover")}
              >
                <Face person={person} />
                <span className="truncate">{person.name}</span>
              </li>
            ))}
          </ul>
        )}
        {words && !found.length && <p className="text-[12px] text-ink-2">{/^\S+@\S+\.\S+$/.test(words) ? "Press Enter to invite them." : "Nobody by that name. Write an email address to invite someone new."}</p>}
        {guests.length > 0 && (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cn("flex min-h-6 cursor-pointer items-center gap-2 rounded-[6px] text-[12px] font-medium text-ink-2 hover:text-ink focus-ring max-md:min-h-10", !fixed && "mt-1.5")}>
            <span className="flex -space-x-0.5 rtl:space-x-reverse">
              {guests.slice(0, 5).map((guest) => <Face key={guest.who} person={named(guest.who)} quiet={guest.answer !== "going"} className="ring-[1.5px] ring-(--surface)" />)}
            </span>
            {counts.map(([count, name]) => `${count} ${name}`).join(", ")}
          </button>
        )}
        {open && (
          <ul aria-label="Guests" className="mt-1 grid max-h-36 overflow-y-auto">
            {guests.map((guest) => (
              <li key={guest.who} className="flex min-h-7 items-center gap-2 text-[13px] max-md:min-h-10">
                <Face person={named(guest.who)} />
                <span className="min-w-0 flex-1 truncate">{named(guest.who).name}</span>
                <span className="text-[12px] text-ink-2">{guest.answer === "waiting" ? "Awaiting" : ANSWERS[guest.answer].name}</span>
                {!fixed && (
                  <button type="button" aria-label={`Take ${named(guest.who).name} off`} onClick={() => onChange(guests.filter((other) => other.who !== guest.who))} className={cn(quiet, "size-6 rounded-[6px] max-md:size-10")}>
                    <XIcon className="size-3" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/** Search over everything: events, todos and people's names in them. */
function Search({ open, onOpenChange, events, todos, now, people, onPick }: { open: boolean; onOpenChange: (open: boolean) => void; events: Entry[]; todos: PastelTodo[]; now: number; people: Map<string, string>; onPick: (hit: { entry?: Entry; todo?: PastelTodo }) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} data-density="compact" className={cn(look, glass, "top-[8vh] bottom-auto mt-0 max-h-[70vh] gap-0 overflow-hidden rounded-[12px] p-0 sm:max-w-[760px]")}>
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">Events and todos by their name, place or guests.</DialogDescription>
        <SearchList events={events} todos={todos} now={now} people={people} onPick={onPick} />
      </DialogContent>
    </Dialog>
  )
}

function SearchList({ events, todos, now, people, onPick }: { events: Entry[]; todos: PastelTodo[]; now: number; people: Map<string, string>; onPick: (hit: { entry?: Entry; todo?: PastelTodo }) => void }) {
  const id = React.useId()
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const words = React.useDeferredValue(text.trim().toLowerCase()).split(/\s+/)
  const today = dayOf(now)
  const weekEnd = weekStartOf(today, 1) + 7 * DAY
  const has = (haystack: string) => words.every((word) => haystack.toLowerCase().includes(word))
  const hits = [
    ...events
      .filter((entry) => (words[0] ? true : entry.start >= today) && has(`${entry.title} ${entry.where ?? ""} ${people.get(entry.id) ?? ""}`))
      .sort((a, b) => Number(a.start < today) - Number(b.start < today) || a.start - b.start)
      .map((entry) => ({ key: entry.key, name: entry.title, tone: entry.tone, off: entry.off, entry, group: entry.start < today ? "Earlier" : entry.start < today + DAY ? "Today" : entry.start < today + 2 * DAY ? "Tomorrow" : entry.start < weekEnd ? "Later this week" : "Later", when: `${entry.start < weekEnd && entry.start >= today ? shortWeekday(entry.start) : shortDay(entry.start)}${entry.whole ? "" : `, ${clock(entry.start)}`}` })),
    ...todos
      .filter((todo) => !todo.start && has(`${todo.title} ${todo.note ?? ""}`))
      .map((todo) => ({ key: todo.id, name: todo.title, tone: "blue" as PastelTone, off: !!todo.done, todo, group: "Todos", when: todo.due ? `Due ${nearDay(toMs(todo.due), today).toLowerCase()}` : "" })),
  ].slice(0, 40)
  const chosen = Math.min(at, hits.length - 1)
  const list = React.useRef<HTMLDivElement>(null)
  return (
    <>
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4 text-[15px] max-md:h-14">
        <SearchIcon className="size-4 text-ink-2" />
        <input
          autoFocus
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              if (!hits.length) return
              const next = (chosen + (event.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length
              setAt(next)
              list.current?.querySelector(`[id="${id}-${next}"]`)?.scrollIntoView({ block: "nearest" })
            } else if (event.key === "Enter" && hits.length) {
              event.preventDefault()
              onPick(hits[chosen])
            }
          }}
          role="combobox"
          aria-label="Search events and todos"
          aria-expanded
          aria-controls={id}
          aria-activedescendant={hits.length ? `${id}-${chosen}` : undefined}
          placeholder="Search events and todos"
          autoComplete="off"
          className={cn(bareField, "h-full flex-1")}
        />
      </div>
      <div ref={list} id={id} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
        {hits.map((hit, n) => (
          <React.Fragment key={hit.key}>
            {hit.group !== hits[n - 1]?.group && <p role="presentation" className="px-2 pt-2.5 pb-1.5 text-[12px] font-medium text-ink-2">{hit.group}</p>}
            <div
              id={`${id}-${n}`}
              role="option"
              aria-selected={n === chosen}
              onPointerMove={() => n !== chosen && setAt(n)}
              onClick={() => onPick(hit)}
              className={cn("flex h-9 cursor-pointer items-center gap-3 rounded-[8px] px-2 text-[14px] max-md:h-11", n === chosen && "bg-hover")}
            >
              {"todo" in hit ? <span aria-hidden className="size-4 shrink-0 rounded-[5px] border-[1.5px] border-(--edge)" /> : <span aria-hidden className={cn("size-4 shrink-0 rounded-[5px] bg-(--t4)", TONES[hit.tone])} />}
              <span className={cn("min-w-0 truncate", hit.off && "text-ink-3 line-through")}>{hit.name}</span>
              <span className="ms-auto shrink-0 text-[13px] text-ink-2 tabular-nums">{hit.when}</span>
            </div>
          </React.Fragment>
        ))}
        {!hits.length && (
          <div role="presentation" className="py-10 text-center text-[13px] text-ink-2">
            <p className="font-medium text-ink">Nothing matches “{text.trim()}”</p>
            <p className="mt-0.5">Try a shorter word, a place or the name of a guest.</p>
          </div>
        )}
      </div>
    </>
  )
}

const KEYS: [string, [string, string][]][] = [
  ["Go", [["Day, week, month, list", "D W M A"], ["Today", "T"], ["Back and forward", "← →"], ["Search", "/"], ["Calendars", "O"], ["Todos", "["]]],
  ["Make", [["New event", "E"], ["New todo", "N"], ["Write in plain words", "Q"]]],
  ["Chosen todos", [["Done", "D"], ["Schedule", "H"], ["Choose more", "⇧ click"], ["Move up and down", "↑ ↓"]]],
  ["An event", [["Move it", "⌥ ← ↑ ↓ →"], ["Make it longer or shorter", "⌥⇧ ↑ ↓"], ["Duplicate", "⌘D"], ["Copy and paste", "⌘C ⌘V"], ["Delete", "⌫"]]],
  ["Everywhere", [["Undo", "⌘Z"], ["Redo", "⇧⌘Z"], ["Close", "Esc"], ["This list", "?"]]],
]
function Shortcuts({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="compact" className={cn(look, "gap-4 rounded-[14px] border-0 p-5 sm:max-w-[640px]")}>
        <DialogTitle className="text-[16px]">Keyboard shortcuts</DialogTitle>
        <DialogDescription className="sr-only">Every key that does something here.</DialogDescription>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {KEYS.map(([name, keys]) => (
            <section key={name}>
              <h3 className="mb-1 text-[12px] font-medium text-ink-3">{name}</h3>
              <dl className="text-[13px]">
                {keys.map(([what, key]) => (
                  <div key={what} className="flex min-h-7 items-center justify-between gap-3">
                    <dt>{what}</dt>
                    <dd className="font-medium whitespace-nowrap text-ink-2">{key}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Every calendar, by the account it belongs to. A tick shows or hides it. */
function Calendars({ calendars, onShow, open, onOpenChange, narrow }: { calendars: PastelCalendar[]; onShow: (id: string, shown: boolean) => void; open: boolean; onOpenChange: (open: boolean) => void; narrow: boolean }) {
  const [text, setText] = React.useState("")
  const shown = calendars.filter((item) => !item.hidden)
  const found = calendars.filter((item) => `${item.name} ${item.group ?? ""}`.toLowerCase().includes(text.trim().toLowerCase()))
  const groups = [...new Set(found.map((item) => item.group ?? ""))]
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        setText("")
      }}
    >
      <Named name="Calendars" keys="O">
        <PopoverTrigger aria-label={`${shown.length} calendars shown`} className="flex h-full cursor-pointer items-center gap-1.5 rounded-s-[7px] ps-[7px] pe-2.5 text-[13px] font-medium transition-colors duration-150 last:rounded-e-[7px] hover:bg-hover focus-ring-inset data-[state=open]:bg-(--picked)">
          <span aria-hidden className="flex">
            {shown.slice(0, narrow ? 4 : 10).map((item) => <Dot key={item.id} tone={item.tone} className="-me-[2.5px] size-[13px] ring-[1.5px] ring-(--bar)" />)}
          </span>
          <span className="ps-1 whitespace-nowrap max-xl:sr-only">{shown.length} calendars</span>
        </PopoverTrigger>
      </Named>
      <PopoverContent aria-label="Calendars" align="end" sideOffset={4} data-density="compact" className={cn(menu, "flex w-[277px] flex-col p-0")}>
        <div className="flex shrink-0 items-center gap-2 p-1.5">
          <input value={text} onChange={(event) => setText(event.target.value)} aria-label="Find a calendar" placeholder="Find a calendar" className="h-8 min-w-0 flex-1 rounded-[7px] bg-(--field) px-2.5 text-[13px] focus-ring-inset placeholder:text-ink-3 max-md:h-11 max-md:text-[16px]" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-[5px] pb-[5px]">
          {groups.map((group) => (
            <div key={group} role="group" aria-label={group || "Calendars"}>
              {group && <p className="truncate px-2 pt-2 pb-1 text-[11px] font-medium text-ink-3">{group}</p>}
              {found.filter((item) => (item.group ?? "") === group).map((item) => (
                <label key={item.id} className="flex h-[30px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2 text-[13px] hover:bg-hover max-md:h-11">
                  <Checkbox checked={!item.hidden} onCheckedChange={(checked) => onShow(item.id, checked === true)} aria-label={item.name} />
                  <Dot tone={item.tone} />
                  <span className="min-w-0 flex-1 truncate">{item.name}</span>
                  {item.readOnly && <LockIcon play="none" className="size-3 text-ink-3" />}
                </label>
              ))}
            </div>
          ))}
          {!found.length && <p className="px-2 py-4 text-center text-[13px] text-ink-2">{calendars.length ? "No calendar by that name." : "No calendars yet."}</p>}
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** The hours you still have, as text to send to someone. */
function FreeTimes({ free, zone, open, onOpenChange }: { free: { day: number; spans: [number, number][] }[]; zone?: string; open: boolean; onOpenChange: (open: boolean) => void }) {
  const lines = free.map(({ day, spans }) => `${shortWeekday(day)}, ${shortDay(day)}: ${spans.map(([from, to]) => clocks(from, to)).join(", ")}`)
  async function copy() {
    try {
      await navigator.clipboard.writeText(`I am free at these times${zone ? ` (${zone} time)` : ""}:\n${lines.join("\n")}`)
      toast("Your free times are copied")
      onOpenChange(false)
    } catch {
      toast.error("They could not be copied", { description: "Your browser did not allow it. Select the text instead." })
    }
  }
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger className="h-7 shrink-0 cursor-pointer rounded-[8px] bg-brand px-[11px] text-[13px] font-semibold text-brand-ink transition-[opacity,scale] duration-150 ease-[ease] hover:opacity-90 focus-ring active:scale-[0.97] max-md:hidden">Share</PopoverTrigger>
      <PopoverContent aria-label="Your free times" align="end" sideOffset={4} data-density="compact" className={cn(menu, "w-[320px] rounded-[12px] p-3.5")}>
        <h2 className="text-[13px] font-semibold">Your free times</h2>
        <p className="mt-0.5 text-[12px] text-ink-2">Working hours without an event{zone ? `, ${zone} time` : ""}.</p>
        <ul className="mt-3 grid gap-2 text-[12px] leading-4">
          {free.map(({ day, spans }) => (
            <li key={day} className="flex gap-3">
              <span className="w-[72px] shrink-0 font-medium">{shortWeekday(day)}, {shortDay(day)}</span>
              <span className="text-ink-2 tabular-nums">{spans.map(([from, to]) => clocks(from, to)).join(", ")}</span>
            </li>
          ))}
          {!free.length && <li className="text-ink-2">The next days are full.</li>}
        </ul>
        <button type="button" disabled={!free.length} onClick={copy} className="mt-3.5 h-7 w-full cursor-pointer rounded-[8px] bg-brand text-[13px] font-semibold text-brand-ink transition-[opacity,scale] duration-150 hover:opacity-90 focus-ring active:scale-[0.98] disabled:opacity-50">
          Copy as text
        </button>
      </PopoverContent>
    </Popover>
  )
}

type PastelCalendarScreenProps = PastelActions & {
  appName?: string
  /** Your logo, 24px, at the top of the rail. Without it, the first letter of the name. */
  logo?: React.ReactNode
  me?: PastelPerson
  /** The people you can invite. */
  people?: PastelPerson[]
  events?: PastelEvent[]
  todos?: PastelTodo[]
  lists?: PastelList[]
  calendars?: PastelCalendar[]
  /** The name of the time zone the times are in, such as "New York". */
  zone?: string
  /** Other zones that can be shown next to it. */
  zones?: PastelZone[]
  /** What the clock says now, "2026-12-15T10:00". Without it, the clock of the browser. */
  now?: string
  /** The day it opens on. Without it, today. */
  defaultDate?: string
  defaultMode?: PastelMode
  /** The hour at the top when it opens. */
  defaultHour?: number
  /** How long a new event is, in minutes. */
  defaultMinutes?: number
  /** The id of an event that starts open. */
  defaultOpen?: string
  /** The list that starts open: "all", "inbox", "today" or the id of one. */
  defaultList?: string
  /** Ids of todos that start chosen. */
  defaultSelected?: string[]
  /** The id of a todo that starts open for editing. */
  defaultTodo?: string
  /** A menu or a window that starts open. */
  defaultWindow?: PastelWindow
  /** What is in the bar at the bottom at the start. */
  defaultWords?: string
  /** 0 for Sunday, 1 for Monday. */
  weekStart?: 0 | 1
  /** Where the card of an event opens: beside its block, or in the corner. */
  cardPlace?: "beside" | "corner"
  /** The pages of your app in the rail. */
  pages?: PastelPage[]
  /** The page in `pages` that is this one. */
  currentHref?: string
  settingsHref?: string
  loading?: boolean
  /** Why the calendar could not be loaded. */
  error?: string
  className?: string
}

type Opened = { kind: "event" | "todo"; id: string; day: string }
type View = { weekends: boolean; declined: boolean; todos: boolean; fromToday: boolean; count: number; zoom: number }

const NO_PEOPLE: PastelPerson[] = []
const NO_EVENTS: PastelEvent[] = []
const NO_TODOS: PastelTodo[] = []
const NO_LISTS: PastelList[] = []
const NO_CALENDARS: PastelCalendar[] = []
const NO_ZONES: PastelZone[] = []
const NO_PAGES: PastelPage[] = []
const NO_IDS: string[] = []
const DRAFT = "draft"
const MODES: [PastelMode, string, string][] = [["agenda", "List", "A"], ["day", "Day", "D"], ["week", "Week", "W"], ["month", "Month", "M"]]
/* Grey blocks while it loads: the day, the hour it starts and how long it is. */
const WAITING = [[0, 2, 1], [1, 0.5, 2], [1, 6, 1], [2, 3, 1.5], [3, 1, 1], [3, 5, 2], [4, 2.5, 1], [5, 4, 2], [6, 1.5, 1]]

function PastelCalendarScreen({
  appName = "Calendar",
  logo,
  me,
  people = NO_PEOPLE,
  events: givenEvents = NO_EVENTS,
  todos: givenTodos = NO_TODOS,
  lists: givenLists = NO_LISTS,
  calendars: givenCalendars = NO_CALENDARS,
  zone,
  zones = NO_ZONES,
  now: givenNow,
  defaultDate,
  defaultMode = "week",
  defaultHour = 8,
  defaultMinutes = 60,
  defaultOpen,
  defaultList = "all",
  defaultSelected = NO_IDS,
  defaultTodo,
  defaultWindow,
  defaultWords = "",
  weekStart = 0,
  cardPlace = "beside",
  pages = NO_PAGES,
  currentHref,
  settingsHref,
  loading = false,
  error,
  className,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
  onEventsChange,
  onCreateTodo,
  onUpdateTodo,
  onDeleteTodo,
  onTodosChange,
  onUpdateCalendar,
  onCreateList,
  onMeet,
  onSignOut,
  onNavigate,
  onModeChange,
  onDateChange,
  onRetry,
}: PastelCalendarScreenProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const pane = React.useRef<HTMLDivElement>(null)
  const todoField = React.useRef<HTMLInputElement>(null)
  const quickField = React.useRef<HTMLInputElement>(null)
  const phone = useMedia(PHONE)
  const narrow = useMedia("(max-width: 1099px)")

  const history = useHistory()
  const events = useThings<PastelEvent>({ items: givenEvents, word: "event", create: onCreateEvent, update: onUpdateEvent, remove: onDeleteEvent, onChange: onEventsChange, history })
  const todos = useThings<PastelTodo>({ items: givenTodos, word: "todo", create: onCreateTodo, update: onUpdateTodo, remove: onDeleteTodo, onChange: onTodosChange, history })
  const lists = useSavedList<PastelList>({ defaultItems: givenLists })
  const calendars = useSavedList<PastelCalendar>({ defaultItems: givenCalendars })
  const canEvent = events.can.create && calendars.items.some((item) => !item.readOnly)

  const clockNow = useNow(givenNow)
  const now = clockNow ?? toMs(defaultDate ?? givenEvents[0]?.start ?? "2026-01-05")
  const today = dayOf(now)

  const [mode, setMode] = React.useState<PastelMode>(defaultMode)
  const [anchor, setAnchor] = React.useState<number | null>(defaultDate ? toMs(defaultDate) : null)
  const [back, setBack] = React.useState(false)
  const [view, setView] = React.useState<View>({ weekends: true, declined: true, todos: true, fromToday: false, count: 7, zoom: 1 })
  const [folded, setFolded] = React.useState(false)
  const [second, setSecond] = React.useState("")
  const [tab, setTab] = React.useState<Tab>(defaultList)
  const [display, setDisplay] = React.useState<Display>({ group: null, sort: "added", done: false })
  const [panel, setPanel] = React.useState<boolean | null>(defaultTodo ? true : null)
  const [page, setPage] = React.useState<"calendar" | "todos">(defaultTodo || defaultSelected.length || defaultWindow === "display" ? "todos" : "calendar")
  const [selected, setSelected] = React.useState<string[]>(defaultSelected)
  const [editing, setEditing] = React.useState<string | null>(defaultTodo ?? null)
  const [draft, setDraft] = React.useState<PastelEvent | null>(null)
  const draftNow = useLatest(() => draft)
  const [opened, setOpened] = React.useState<Opened | null>(() => {
    const event = givenEvents.find((item) => item.id === defaultOpen)
    return event ? { kind: "event", id: event.id, day: dayText(toMs(event.start)) } : null
  })
  const [open, setOpen] = React.useState<PastelWindow | null>(defaultWindow ?? null)
  const [writing, setWriting] = React.useState(defaultWords !== "")
  const [said, setSaid] = React.useState("")
  const [store] = React.useState(() => makeStore<Held | null>(null))
  const shut = React.useRef(false)
  const clip = React.useRef<PastelEvent | null>(null)
  const windowIs = (name: PastelWindow) => ({ open: open === name, onOpenChange: (next: boolean) => setOpen(next ? name : null) })

  /* The days that show. */
  const at = anchor ?? today
  const count = phone ? 3 : view.count
  const loose = phone || view.fromToday || view.count !== 7
  const first = mode === "week" ? (loose ? at : weekStartOf(at, weekStart)) : mode === "month" ? weekStartOf(monthStartOf(at), weekStart) : at
  const amount = mode === "day" ? 1 : mode === "week" ? count : mode === "month" ? 42 : 21
  const weekends = view.weekends || mode !== "week"
  const days = React.useMemo(() => Array.from({ length: amount }, (_, n) => first + n * DAY).filter((day) => weekends || !isWeekend(day)), [first, amount, weekends])

  const calendarById = React.useMemo(() => new Map(calendars.items.map((item) => [item.id, item])), [calendars.items])
  const listById = React.useMemo(() => new Map(lists.items.map((item) => [item.id, item])), [lists.items])
  const { declined, todos: withTodos } = view
  const entries = React.useMemo(() => {
    const from = first
    const to = first + amount * DAY
    return [
      ...(withTodos ? todos.items : []).map((todo) => todoEntry(todo, listById)).filter((entry): entry is Entry => !!entry && entry.end > from && entry.start < to),
      ...[...events.items, ...(draft ? [draft] : [])]
        .filter((event) => !calendarById.get(event.calendar)?.hidden && (declined || event.answer !== "declined"))
        .flatMap((event) => eventEntries(event, calendarById, from, to)),
    ]
  }, [events.items, todos.items, draft, calendarById, listById, first, amount, declined, withTodos])

  /* The one that is open, by the id it has now. */
  const openId = opened && (opened.kind === "event" ? events.idNow(opened.id) : todos.idNow(opened.id))
  const openEvent = opened?.kind === "event" ? (opened.id === DRAFT ? draft : events.items.find((event) => event.id === openId)) : undefined
  const openTodo = opened?.kind === "todo" ? todos.items.find((todo) => todo.id === openId) : undefined
  const openKey = openEvent ? (openEvent.repeat && opened?.id !== DRAFT ? `${openEvent.id}/${opened!.day}` : openEvent.id) : openTodo ? `${openTodo.id}/todo` : null
  const openSpan = openEvent ? spanOn(openEvent, opened!.day) : openTodo ? todoEntry(openTodo, listById) : null
  const editId = editing && todos.idNow(editing)
  const chosen = todos.items.filter((todo) => selected.some((id) => todos.idNow(id) === todo.id))
  const chosenIds = React.useMemo(() => selected.map((id) => id), [selected])

  const findEntry = (key: string) => entries.find((entry) => entry.key === key)
  const focusEntry = (key: string) => requestAnimationFrame(() => pane.current?.querySelector<HTMLElement>(`[data-entry="${key}"]`)?.focus({ preventScroll: false }))

  /** The hours without an event in the next working days. */
  const free = React.useMemo(() => {
    const until = today + 9 * DAY
    const busy = events.items
      .filter((event) => !event.free && event.answer !== "declined" && !isDay(event.start) && !calendarById.get(event.calendar)?.readOnly)
      .flatMap((event) => eventEntries(event, calendarById, today, until))
      .sort((a, b) => a.start - b.start)
    const result: { day: number; spans: [number, number][] }[] = []
    for (let day = today; day < until && result.length < 5; day += DAY) {
      if (isWeekend(day)) continue
      let from = Math.max(day + 9 * HOUR, Math.ceil(now / (30 * MINUTE)) * 30 * MINUTE)
      const spans: [number, number][] = []
      for (const entry of [...busy.filter((one) => dayOf(one.start) === day), { start: day + 18 * HOUR, end: day + 18 * HOUR }]) {
        if (entry.start - from >= 30 * MINUTE) spans.push([from, entry.start])
        from = Math.max(from, entry.end)
      }
      if (spans.length) result.push({ day, spans })
    }
    return result
  }, [events.items, calendarById, today, now])

  /* Going somewhere. */
  function show(day: number) {
    setBack(day < at)
    setAnchor(day)
    onDateChange?.(dayText(day))
  }
  function go(step: 1 | -1) {
    show(mode === "month" ? addMonths(at, step) : at + step * (mode === "day" ? 1 : mode === "agenda" ? 7 : loose ? count : 7) * DAY)
  }
  function change(next: PastelMode) {
    setMode(next)
    setPage("calendar")
    onModeChange?.(next)
  }
  const openDay = useLatest((day: number) => {
    show(day)
    change("day")
  })

  /* Opening, making and closing. */
  function closeCard() {
    if (draft) {
      if (draft.title.trim()) saveDraft("event")
      else setDraft(null)
    }
    if (openKey && !draft && root.current?.querySelector("[data-card]")?.contains(document.activeElement)) focusEntry(openKey)
    setOpened(null)
  }
  function startDraft(span: Span, title = "") {
    if (!canEvent) return
    if (draft) closeCard()
    const calendar = calendars.items.find((item) => !item.readOnly && !item.hidden) ?? calendars.items.find((item) => !item.readOnly)!
    setSelected(NO_IDS)
    setEditing(null)
    setPage("calendar")
    setDraft({ id: DRAFT, title, calendar: calendar.id, ...spanText(span) })
    setOpened({ kind: "event", id: DRAFT, day: dayText(span.start) })
  }
  function saveDraft(as: "event" | "todo") {
    /* A field of the card gives its words when it is left, and a key or a press outside does not leave it. */
    const field = document.activeElement
    if (field instanceof HTMLElement && field.closest("[data-card]")) flushSync(() => field.blur())
    const draft = draftNow()
    if (!draft) return
    const title = draft.title.trim() || "New event"
    if (as === "event") void events.create({ ...draft, id: newId("event"), title })
    else {
      const span = eventSpan(draft)
      void todos.create({ id: newId("todo"), title, note: draft.note, start: draft.start, minutes: span.whole ? undefined : (span.end - span.start) / MINUTE })
    }
    setSaid(`${title} was added`)
    setDraft(null)
    setOpened(null)
  }
  function openEntry(key: string) {
    const entry = findEntry(key)
    if (!entry || entry.id === DRAFT) return
    if (draft) closeCard()
    setSelected(NO_IDS)
    setEditing(null)
    setOpened(key === openKey ? null : { kind: entry.kind, id: entry.id, day: entry.day })
  }
  function newEvent() {
    const from = days.includes(today) ? near(now + 15 * MINUTE, 30) : days[0] + 9 * HOUR
    startDraft({ start: from, end: from + defaultMinutes * MINUTE, whole: false })
  }

  /** Gives something a new time. Of a repeating event only the one you held moves, and the message can move the rest. */
  function setSpan(kind: "event" | "todo", id: string, day: string, span: Span): string | undefined {
    if (kind === "todo") {
      void todos.update(id, { start: toText(span.start, span.whole), ...(span.whole ? {} : { minutes: Math.round((span.end - span.start) / MINUTE) }) })
      return `${id}/todo`
    }
    if (id === DRAFT) {
      setDraft((now) => now && { ...now, ...spanText(span) })
      return DRAFT
    }
    const event = events.find(id)
    if (!event) return
    if (!event.repeat) {
      void events.update(id, spanText(span))
      return id
    }
    const was = spanOn(event, day)
    if (was.start === span.start && was.end === span.end && was.whole === span.whole) return
    const { repeat, skip, ...rest } = event
    const one: PastelEvent = { ...rest, id: newId("event"), ...spanText(span) }
    void events.split(id, { skip: [...(skip ?? []), day] }, one).then((ok) => ok || toast.dismiss("pastel-once"))
    toast("Only this one was changed", {
      id: "pastel-once",
      description: `“${event.title}” repeats.`,
      action: events.can.remove && {
        label: "Change all",
        onClick: () => {
          history.undo()
          const master = eventSpan(event)
          /* On every weekday there is no other day to go to, so only the hour changes. */
          const shift = repeat === "day" || repeat === "weekday" ? span.start - dayOf(span.start) - (was.start - dayOf(was.start)) : span.start - was.start
          void events.update(id, spanText({ whole: span.whole, start: master.start + shift, end: master.start + shift + span.end - span.start }))
          setOpened(null)
        },
      },
    })
    setOpened((now) => now && { kind: "event", id: one.id, day: dayText(span.start) })
    return one.id
  }
  function removeEntry(kind: "event" | "todo", id: string, day: string, once = false) {
    setOpened(null)
    if (id === DRAFT) return setDraft(null)
    if (kind === "todo") return void todos.remove(id)
    if (!once) return void events.remove(id)
    const event = events.find(id)
    void events.update(id, { skip: [...(event?.skip ?? []), day] })
    toast("Only this one was deleted", { id: "pastel-once", action: { label: "Undo", onClick: () => history.undo() } })
  }
  function doubleEntry(event: PastelEvent, span: Span) {
    if (draft) closeCard()
    const copy = { ...event, repeat: undefined, skip: undefined, id: newId("event"), ...spanText(span) }
    void events.create(copy)
    setOpened({ kind: "event", id: copy.id, day: dayText(span.start) })
  }
  function copyEntry(event: PastelEvent, span: Span) {
    clip.current = { ...event, repeat: undefined, skip: undefined, ...spanText(span) }
    toast("Copied", { description: "Paste it with ⌘V on another day." })
  }
  function paste() {
    if (!clip.current || !canEvent) return
    const span = eventSpan(clip.current)
    const focused = findEntry((document.activeElement as HTMLElement | null)?.dataset.entry ?? "")
    const day = focused ? dayOf(focused.start) : days.includes(today) ? today : days[0]
    const to = day + (span.start - dayOf(span.start))
    doubleEntry(clip.current, { ...span, start: to, end: to + span.end - span.start })
  }

  /* Todos. */
  const each = (ids: string[], run: (id: string) => void) => history.batch(() => ids.forEach(run))
  function plan(ids: string[], span: Span | null) {
    let from = span?.start ?? 0
    each(ids, (id) => {
      const todo = todos.find(id)
      const minutes = todo?.minutes ?? 30
      void todos.update(id, { start: span ? toText(from, span.whole) : undefined, ...(span && !span.whole ? { minutes } : {}) })
      if (span && !span.whole) from += minutes * MINUTE
    })
    if (span) setSaid(`Planned for ${longDay(span.start)}`)
  }
  function pick(id: string, how: "one" | "add" | "range") {
    if (draft || opened) closeCard()
    setEditing(null)
    if (how === "one") return setSelected([id])
    if (how === "add") return setSelected((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]))
    const all = rowIds()
    const [from, to] = [all.indexOf(selected[0] ?? id), all.indexOf(id)]
    setSelected(from < 0 ? [id] : from <= to ? all.slice(from, to + 1) : all.slice(to, from + 1).toReversed())
  }
  const rowIds = () => [...(root.current?.querySelectorAll<HTMLElement>("[data-todo]") ?? [])].map((element) => element.dataset.todo!)
  function doneAll(ids: string[]) {
    const done = !ids.every((id) => todos.find(id)?.done)
    each(ids, (id) => void todos.update(id, { done: done || undefined }))
  }
  function doubleTodos(ids: string[]) {
    each(ids, (id) => {
      const todo = todos.find(id)
      if (todo) void todos.create({ ...todo, id: newId("todo"), done: undefined })
    })
  }
  function removeTodos(ids: string[]) {
    setSelected(NO_IDS)
    setEditing(null)
    each(ids, (id) => void todos.remove(id))
  }
  async function copyTitles(ids: string[]) {
    try {
      await navigator.clipboard.writeText(ids.map((id) => todos.find(id)?.title).join("\n"))
      toast(ids.length > 1 ? "The titles are copied" : "The title is copied")
    } catch {
      toast.error("It could not be copied", { description: "Your browser did not allow it." })
    }
  }

  function add(words: Words) {
    setWriting(false)
    if (words.kind === "todo") {
      void todos.create({
        id: newId("todo"),
        title: words.title,
        list: words.list,
        start: words.start === undefined ? undefined : toText(words.start, words.whole),
        minutes: words.start === undefined || words.whole ? undefined : (words.end! - words.start) / MINUTE,
        due: words.due === undefined ? undefined : dayText(words.due),
      })
      setSaid(`${words.title} was added to your todos`)
      if (phone || !panelOpen) toast("Added to your todos", { id: "pastel-added", description: words.title })
      return
    }
    const span = { start: words.start!, end: words.end!, whole: words.whole }
    const event: PastelEvent = {
      id: newId("event"),
      title: words.title,
      calendar: words.calendar ?? (calendars.items.find((item) => !item.readOnly && !item.hidden) ?? calendars.items.find((item) => !item.readOnly)!).id,
      ...spanText(span),
      where: words.where,
      repeat: words.repeat,
      guests: words.guests.length ? words.guests.map((who) => ({ who, answer: "waiting" })) : undefined,
    }
    void events.create(event)
    setSaid(`${words.title} was added, ${longDay(span.start)}${span.whole ? "" : `, ${clock(span.start)}`}`)
    if (!days.includes(dayOf(span.start)))
      toast(`${words.title} was added`, { id: "pastel-added", description: `${longDay(span.start)}${span.whole ? "" : `, ${clock(span.start)}`}`, action: { label: "Show it", onClick: () => show(dayOf(span.start)) } })
  }

  /* Dragging. Where the pointer is, as a time or as a day. */
  function spotAt(x: number, y: number, hoursOnly = false): { at: number; whole: boolean; day: number } | null {
    const box = pane.current
    const find = (name: string) => box?.querySelector<HTMLElement>(`[data-${name}]`)
    const cells = find("cells")
    const area = cells ?? find("hours")
    if (!box || !area) return null
    const rect = area.getBoundingClientRect()
    const inside = box.getBoundingClientRect()
    if (x < inside.left || x > inside.right || y < inside.top || y > inside.bottom) return null
    const wide = cells ? 7 : days.length
    const along = getComputedStyle(area).direction === "rtl" ? rect.right - x : x - rect.left
    const column = Math.min(wide - 1, Math.max(0, Math.floor((along / rect.width) * wide)))
    if (cells) {
      const weeks = days.length / 7
      const day = days[Math.min(weeks - 1, Math.max(0, Math.floor(((y - rect.top) / rect.height) * weeks))) * 7 + column]
      return { at: day, whole: true, day }
    }
    const day = days[column]
    const lane = find("lanes")!.getBoundingClientRect()
    if (!hoursOnly && y < lane.bottom) return { at: day, whole: true, day }
    return { at: day + Math.min(DAY, Math.max(0, ((y - rect.top) / rect.height) * DAY)), whole: false, day }
  }
  function scrollAt(y: number) {
    const box = pane.current?.querySelector<HTMLElement>("[data-scroller]")
    if (!box) return
    const { top, bottom } = box.getBoundingClientRect()
    if (y > top - 24 && y < top + 32) box.scrollTop -= Math.ceil((top + 32 - y) / 5)
    else if (y > bottom - 56 && y < bottom + 40) box.scrollTop += Math.ceil((y - bottom + 56) / 7)
  }
  function hold(next: Held) {
    const was = store.get()
    /* The ghost needs no more than its time. Only the chip follows every pixel. */
    if (next.span && was?.span) next = { ...next, x: was.x, y: was.y }
    if (JSON.stringify(was) !== JSON.stringify(next)) store.set(next)
  }
  const fits = (start: number, size: number, day: number) => Math.min(Math.max(start, day), day + DAY - Math.min(size, DAY))
  const mark = (selector: string, on: boolean) => root.current?.querySelectorAll(selector).forEach((element) => element.toggleAttribute("data-dragging", on))
  const listUnder = (x: number, y: number) => document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-drop]")?.dataset.drop
  const overPanel = (x: number, y: number) => !!document.elementFromPoint(x, y)?.closest("[data-panel]")

  function pressGrid(event: React.PointerEvent) {
    const target = event.target as Element
    if (event.button !== 0 || !pane.current?.contains(target)) return
    const element = target.closest<HTMLElement>("[data-entry]")
    const area = target.closest("[data-hours], [data-lanes], [data-cell]")
    if (element) {
      const entry = findEntry(element.dataset.entry!)
      const can = entry && !entry.readOnly && (entry.id === DRAFT || (entry.kind === "event" ? events.can.update : todos.can.update))
      if (!can || !area) return
      const edge = target.closest<HTMLElement>("[data-edge]")?.dataset.edge as "start" | "end" | undefined
      const from = spotAt(event.clientX, event.clientY)
      const size = entry.end - entry.start
      const grab = from ? (from.whole ? from.day : from.at) - entry.start : 0
      const base = { what: edge ?? "move", key: entry.key, ids: [entry.id], title: entry.title, tone: entry.tone } as const
      let out = false
      follow(event, {
        start: () => mark(`[data-entry="${entry.key}"]`, true),
        move(x, y) {
          scrollAt(y)
          const held = store.get()
          const spot = spotAt(x, y, !!edge)
          let span: Span | null = held?.span ?? { start: entry.start, end: entry.end, whole: entry.whole }
          out = !edge && entry.kind === "todo" && overPanel(x, y)
          if (out) span = null
          else if (spot && edge) {
            const time = dayOf(entry.start) + near(spot.at - spot.day)
            span = edge === "end" ? { ...entry, end: Math.max(time, entry.start + STEP * MINUTE) } : { ...entry, start: Math.min(time, entry.end - STEP * MINUTE) }
          } else if (spot && mode === "month") {
            const start = entry.start + Math.round((spot.day - dayOf(entry.start + grab)) / DAY) * DAY
            span = { start, end: start + size, whole: entry.whole }
          } else if (spot?.whole) {
            const start = entry.whole ? spot.day - Math.floor(grab / DAY) * DAY : spot.day
            span = { start, end: start + (entry.whole ? size : DAY), whole: true }
          } else if (spot) {
            const long = entry.whole ? (entry.kind === "todo" ? 30 : defaultMinutes) * MINUTE : size
            const start = fits(near(spot.at - (entry.whole ? long / 4 : grab)), long, spot.day)
            span = { start, end: start + long, whole: false }
          }
          if (span) span = { start: span.start, end: span.end, whole: span.whole }
          hold({ ...base, ids: [entry.id], span, list: out ? listUnder(x, y) : undefined, x, y })
        },
        end(kept) {
          const held = store.get()
          store.set(null)
          mark("[data-dragging]", false)
          if (!kept || !held) return
          if (out) return void todos.update(entry.id, { start: undefined, ...(held.list === undefined ? {} : { list: held.list || undefined }) })
          const span = held.span
          if (span && (span.start !== entry.start || span.end !== entry.end || span.whole !== entry.whole)) setSpan(entry.kind, entry.id, entry.day, span)
        },
      })
      return
    }
    if (!area || !canEvent || shut.current || target.closest("button")) return
    const from = spotAt(event.clientX, event.clientY)
    if (!from) return
    let span: Span | null = null
    follow(event, {
      start: () => {},
      move(x, y) {
        scrollAt(y)
        const spot = spotAt(x, y, !from.whole)
        if (!spot) return
        if (from.whole) span = { start: Math.min(from.day, spot.day), end: Math.max(from.day, spot.day) + DAY, whole: true }
        else {
          const [one, other] = [from.day + near(from.at - from.day), from.day + near(spot.at - spot.day)]
          span = { start: Math.min(one, other), end: Math.max(one, other, Math.min(one, other) + STEP * MINUTE), whole: false }
        }
        hold({ what: "new", ids: [], title: "New event", tone: "blue", span, x, y })
      },
      end(kept) {
        store.set(null)
        if (kept && span) startDraft(span)
      },
    })
  }
  function clickGrid(event: React.MouseEvent) {
    const target = event.target as Element
    if (!pane.current?.contains(target)) return
    const element = target.closest<HTMLElement>("[data-entry]")
    if (element) return openEntry(element.dataset.entry!)
    if (shut.current || target.closest("button") || !target.closest("[data-hours], [data-lanes], [data-cell]")) return
    const spot = spotAt(event.clientX, event.clientY)
    if (!spot) return
    const from = spot.whole ? spot.day : spot.day + Math.floor((spot.at - spot.day) / (STEP * MINUTE)) * STEP * MINUTE
    startDraft(spot.whole ? { start: from, end: from + DAY, whole: true } : { start: from, end: from + defaultMinutes * MINUTE, whole: false })
  }
  function pressTodo(event: React.PointerEvent, id: string) {
    if (event.button !== 0 || (event.target as Element).closest("[role=checkbox]")) return
    const ids = selected.includes(id) ? selected : [id]
    const todo = todos.find(id)
    if (!todo) return
    const minutes = ids.reduce((sum, one) => sum + (todos.find(one)?.minutes ?? 30), 0)
    const base = { what: "todo" as const, ids, title: ids.length > 1 ? `${ids.length} todos` : todo.title, tone: listById.get(todo.list ?? "")?.tone ?? ("blue" as const) }
    follow(event, {
      start: () => ids.forEach((one) => mark(`[data-todo="${one}"]`, true)),
      move(x, y) {
        const panelled = overPanel(x, y)
        if (!panelled) scrollAt(y)
        const spot = panelled ? null : spotAt(x, y)
        const start = spot && !spot.whole ? fits(near(spot.at - 8 * MINUTE), minutes * MINUTE, spot.day) : (spot?.day ?? 0)
        hold({ ...base, span: spot ? { start, end: start + (spot.whole ? DAY : minutes * MINUTE), whole: spot.whole } : null, list: panelled ? listUnder(x, y) : undefined, x, y })
      },
      end(kept) {
        const held = store.get()
        store.set(null)
        mark("[data-dragging]", false)
        if (!kept || !held) return
        if (held.span) plan(ids, held.span)
        else if (held.list !== undefined) each(ids, (one) => void todos.update(one, { list: held.list || undefined }))
      },
    })
  }

  const acts: PanelActs = {
    pick: useLatest(pick),
    edit: useLatest((id: string | null) => {
      setSelected(NO_IDS)
      if (id && (draft || opened)) closeCard()
      setEditing(id)
    }),
    tick: useLatest((id: string, done: boolean) => void todos.update(id, { done: done || undefined })),
    press: useLatest(pressTodo),
    save: useLatest((id: string, changes: Partial<PastelTodo>) => void todos.update(id, changes)),
    copy: useLatest((id: string) => void copyTitles([id])),
    double: useLatest((id: string) => doubleTodos([id])),
    remove: useLatest((id: string) => removeTodos([id])),
    plan: useLatest((id: string) => {
      setEditing(null)
      setSelected([id])
      setOpen("schedule")
    }),
    add: useLatest((todo: PastelTodo) => void todos.create(todo)),
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps -- every one of them stays the same
  const panelActs = React.useMemo(() => acts, [])
  const newList = useLatest(async (list: PastelList) => {
    setTab(list.id)
    const failed = await lists.change({ ids: [list.id], apply: addItem(list, true), save: () => onCreateList?.(list), creates: true, fallback: "Try once more." })
    if (!failed) return setTab((tab) => (tab === list.id ? lists.currentId(list.id) : tab))
    setTab("all")
    toast.error("The list was not made", { description: failed.error })
  })
  async function showCalendar(id: string, shown: boolean) {
    const failed = await calendars.change({ ids: [id], apply: patchItems<PastelCalendar>([id], { hidden: !shown }), save: onUpdateCalendar && ((now) => onUpdateCalendar(now(id), { hidden: !shown })), fallback: "Try once more." })
    if (failed && !failed.replaced) toast.error("That did not save", { description: failed.error })
  }

  const panelOpen = phone ? page === "todos" : (panel ?? !narrow)
  const hidePanel = useLatest(() => setPanel(!panelOpen))
  function writeWords() {
    if (phone) setWriting(true)
    else requestAnimationFrame(() => quickField.current?.focus())
    setSelected(NO_IDS)
  }
  function writeTodo() {
    if (phone) setPage("todos")
    else setPanel(true)
    requestAnimationFrame(() => todoField.current?.focus())
  }

  /* From one block to the next with the arrows: the nearest one that way. */
  function step(from: HTMLElement, key: string) {
    const all = [...(pane.current?.querySelectorAll<HTMLElement>("[data-entry]") ?? [])].filter((element) => element !== from)
    const here = from.getBoundingClientRect()
    const flat = key === "ArrowLeft" || key === "ArrowRight"
    const sign = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1
    let best: HTMLElement | null = null
    let least = Infinity
    for (const element of all) {
      const there = element.getBoundingClientRect()
      const dx = there.left - here.left
      const dy = there.top - here.top
      const ahead = (flat ? dx : dy) * sign
      if (ahead <= (flat ? here.width * 0.6 : 0.5)) continue
      const far = ahead + Math.abs(flat ? dy : dx) * (flat ? 1 : 6)
      if (far < least) [best, least] = [element, far]
    }
    best?.focus()
    return !!best
  }
  function nudge(entry: Entry, key: string, size: boolean) {
    const can = !entry.readOnly && (entry.kind === "event" ? events.can.update || entry.id === DRAFT : todos.can.update)
    if (!can) return
    const by = key === "ArrowLeft" ? -DAY : key === "ArrowRight" ? DAY : (key === "ArrowUp" ? -1 : 1) * STEP * MINUTE
    if (entry.whole && Math.abs(by) < DAY) return
    if (size && Math.abs(by) === DAY && !entry.whole) return
    const span = size ? { start: entry.start, end: Math.max(entry.end + by, entry.start + (entry.whole ? DAY : STEP * MINUTE)), whole: entry.whole } : { start: entry.start + by, end: entry.end + by, whole: entry.whole }
    const next = setSpan(entry.kind, entry.id, entry.day, span)
    setSaid(`${longDay(span.start)}${span.whole ? "" : `, ${clocks(span.start, span.end)}`}`)
    if (!days.includes(dayOf(span.start))) show(dayOf(span.start))
    if (next) focusEntry(next)
  }

  const onKey = useLatest((event: KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (event.defaultPrevented || event.isComposing || (target !== document.body && !root.current?.contains(target))) return
    const typing = !!target.closest?.("input:not([type=checkbox]), textarea, select, [contenteditable=true]")
    const mod = event.metaKey || event.ctrlKey
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    const did = () => event.preventDefault()
    if (mod && !event.altKey) {
      if (key === "k" && !event.shiftKey) return did(), setOpen("search")
      if (key === "Enter" && draft) return did(), saveDraft("event")
      if (typing) return
      if (key === "z") return did(), void (event.shiftKey ? history.redo() : history.undo())
      if (event.shiftKey) return
      const entry = findEntry(target.closest<HTMLElement>("[data-entry]")?.dataset.entry ?? openKey ?? "")
      const found = entry?.kind === "event" && entry.id !== DRAFT ? events.find(entry.id) : undefined
      if (key === "d") {
        if (selected.length && todos.can.create) return did(), doubleTodos(selected)
        if (entry && found && canEvent) return did(), doubleEntry(found, entry)
      }
      if (key === "c" && !window.getSelection()?.toString()) {
        if (selected.length) return did(), void copyTitles(selected)
        if (entry && found) return did(), copyEntry(found, entry)
      }
      if (key === "v" && clip.current) return did(), paste()
      return
    }
    if (typing || event.ctrlKey || event.metaKey) return
    const element = target.closest<HTMLElement>("[data-entry]")
    const entry = findEntry(element?.dataset.entry ?? "")
    if (key.startsWith("Arrow")) {
      if (target.closest("[role=tablist], [role=toolbar], [data-card]")) return
      if (event.altKey) {
        const held = entry ?? findEntry(openKey ?? "")
        if (held) return did(), nudge(held, key, event.shiftKey)
        return
      }
      if (element) return did(), void step(element, key)
      if (key === "ArrowUp" || key === "ArrowDown") {
        const all = rowIds()
        if (!selected.length || !all.length) return
        const from = all.indexOf(selected[selected.length - 1])
        const next = all[Math.min(all.length - 1, Math.max(0, from + (key === "ArrowDown" ? 1 : -1)))]
        did()
        setSelected(event.shiftKey ? [...new Set([...selected, next])] : [next])
        root.current?.querySelector(`[data-todo="${next}"] button:not([role])`)?.scrollIntoView({ block: "nearest" })
        return
      }
      return did(), go((key === "ArrowRight") === (getComputedStyle(root.current!).direction !== "rtl") ? 1 : -1)
    }
    if (event.altKey) return
    if (key === "Escape") {
      if (open === "schedule") return setOpen(null)
      if (writing) return setWriting(false)
      if (opened) return closeCard()
      if (editing) return setEditing(null)
      return setSelected(NO_IDS)
    }
    if (key === "Backspace" || key === "Delete") {
      if (selected.length && todos.can.remove) return did(), removeTodos(selected)
      const gone = entry ?? findEntry(openKey ?? "")
      if (gone && !gone.readOnly && (gone.kind === "event" ? events.can.remove : todos.can.remove)) return did(), removeEntry(gone.kind, gone.id, gone.day, gone.repeats)
      return
    }
    if (key === "Enter" && selected.length === 1 && target === document.body) return did(), acts.edit(selected[0])
    if (event.shiftKey && key !== "?") return
    if (selected.length && todos.can.update) {
      if (key === "d") return did(), doneAll(selected)
      if (key === "h") return did(), setOpen("schedule")
    }
    const jobs: Record<string, () => void> = {
      d: () => change("day"),
      w: () => change("week"),
      m: () => change("month"),
      a: () => change("agenda"),
      t: () => show(today),
      o: () => setOpen("calendars"),
      "/": () => setOpen("search"),
      "?": () => setOpen("shortcuts"),
      "[": hidePanel,
      ...(todos.can.create ? { n: writeTodo } : {}),
      ...(canEvent ? { e: newEvent } : {}),
      ...(canEvent || todos.can.create ? { q: writeWords } : {}),
    }
    if (jobs[key]) {
      did()
      jobs[key]()
    }
  })
  React.useEffect(() => {
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onKey])

  /* A press outside an open card closes it, and does nothing else. */
  function pressAnywhere(event: React.PointerEvent) {
    const target = event.target as Element
    shut.current = false
    if (!root.current?.contains(target) || target.closest("[data-card]")) return
    if (opened && !target.closest("[data-entry]")) {
      closeCard()
      shut.current = true
    }
    if (editing && !target.closest(`[data-todo="${editId}"]`)) setEditing(null)
    if (selected.length && target.closest("[data-hours], [data-lanes], [data-cell]")) {
      setSelected(NO_IDS)
      shut.current = true
    }
    if (writing && phone && !target.closest("form")) setWriting(false)
  }
  /* While a finger holds something the page must not scroll. The browser only asks a listener that was there before the finger. */
  React.useEffect(() => {
    const element = root.current
    const still = (event: TouchEvent) => store.get() && event.preventDefault()
    element?.addEventListener("touchmove", still, { passive: false })
    return () => element?.removeEventListener("touchmove", still)
  }, [store])

  /* A swipe to the side turns the page on a phone. */
  const swipe = React.useRef<[number, number] | null>(null)
  const swiping = {
    onTouchStart: (event: React.TouchEvent) => {
      swipe.current = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null
    },
    onTouchEnd: (event: React.TouchEvent) => {
      const from = swipe.current
      const to = event.changedTouches[0]
      if (!from || store.get() || !pane.current?.contains(event.target as Element) || (event.target as Element).closest("[data-card]")) return
      const [x, y] = [to.clientX - from[0], to.clientY - from[1]]
      if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) go((x < 0) === (getComputedStyle(root.current!).direction !== "rtl") ? 1 : -1)
    },
  }

  /* What Search looks through: a year of events around today. */
  const searching = open === "search"
  const everything = React.useMemo(
    () => (searching ? events.items.flatMap((event) => eventEntries(event, calendarById, event.repeat ? today : today - 180 * DAY, event.repeat ? today + 21 * DAY : today + 365 * DAY)).concat(todos.items.map((todo) => todoEntry(todo, listById)).filter((entry): entry is Entry => !!entry)) : []),
    [searching, events.items, todos.items, calendarById, listById, today]
  )
  const guestNames = React.useMemo(() => new Map(events.items.map((event) => [event.id, (event.guests ?? []).map((guest) => people.find((person) => person.id === guest.who)?.name ?? guest.who).join(" ")])), [events.items, people])

  const known = React.useMemo(() => ({ now, minutes: defaultMinutes, people, lists: lists.items, calendars: calendars.items.filter((item) => !item.readOnly) }), [now, defaultMinutes, people, lists.items, calendars.items])
  const zoom = view.zoom
  const month = `${monthName(at).slice(0, 3)} ${yearOf(at)}`
  const inWeek = mode === "week" ? days[Math.min(3, days.length - 1)] : at
  const crumb = cn(quiet, "h-7 rounded-[8px] px-2 text-[13px] font-medium whitespace-nowrap tabular-nums max-md:h-10")
  const chevron = <ChevronRightIcon aria-hidden play="none" className="mx-1 size-3.5 shrink-0 text-ink-2 max-md:hidden rtl:-scale-x-100" />
  const railButton = cn(quiet, "size-9 rounded-[10px] aria-[current=page]:bg-fill")
  const canWrite = canEvent || todos.can.create

  const quick = (
    <QuickBar known={known} lists={lists.items} calendars={known.calendars} people={people} can={{ event: canEvent, todo: todos.can.create }} store={store} start={defaultWords} onAdd={add} field={quickField} onLeave={() => setWriting(false)} />
  )
  const meMenu = (
    <DropdownMenuContent {...menuProps} side={phone ? "top" : "right"} align="end" className={cn(menu, "w-[212px]")}>
      {me && (
        <div className="px-2 pt-1.5 pb-2 text-[13px] leading-5">
          <p className="truncate font-medium">{me.name}</p>
          {me.email && <p className="truncate text-[12px] text-ink-2">{me.email}</p>}
        </div>
      )}
      <DropdownMenuSeparator />
      <Row icon={<CommandIcon />} keys="?" onPick={() => setOpen("shortcuts")}>Keyboard shortcuts</Row>
      {settingsHref && (
        <DropdownMenuItem asChild className={row}>
          <a href={settingsHref} onClick={(event) => followLink(event, settingsHref, onNavigate)}><SettingsIcon variant="solid" />Settings</a>
        </DropdownMenuItem>
      )}
      {onSignOut && <DropdownMenuSeparator />}
      {onSignOut && <Row icon={<LogOutIcon />} onPick={onSignOut}>Sign out</Row>}
    </DropdownMenuContent>
  )
  const face = me ? <Face person={me} className="size-6 bg-brand text-[10px] text-brand-ink" /> : <UserIcon className="size-4" />

  return (
    <TooltipProvider delayDuration={500}>
      <div
        ref={root}
        data-density="compact"
        onPointerDownCapture={pressAnywhere}
        className={cn(look, "relative flex h-svh w-full overflow-hidden bg-page text-[13px] text-ink antialiased select-none max-md:flex-col [&_input]:select-text [&_textarea]:select-text", className)}
      >
        <h1 className="sr-only">{appName}, {mode === "month" ? `${monthName(at)} ${yearOf(at)}` : `${longDay(days[0])}${days.length > 1 ? ` to ${longDay(days[days.length - 1])}` : ""}`}</h1>
        <p role="status" className="sr-only">{said}</p>

        <nav aria-label={appName} className="flex w-[68px] shrink-0 flex-col items-center border-e border-line pt-4 pb-4 max-md:hidden">
          <span className="grid size-6 place-items-center">{logo ?? <span className="grid size-6 place-items-center rounded-[7px] bg-ink text-[13px] font-bold text-page">{appName[0]}</span>}</span>
          <span aria-hidden className="mt-[18px] h-px w-[27px] bg-line-strong" />
          <div className="mt-[13px] mb-[11px] grid gap-[11.5px]">
            {pages.map((item) => (
              <Named key={item.href} name={item.label} side="right">
                <a href={item.href} aria-label={item.label} aria-current={item.href === currentHref ? "page" : undefined} onClick={(event) => followLink(event, item.href, onNavigate)} className={cn(railButton, "[&_svg]:size-[18px]")}>
                  {item.icon}
                </a>
              </Named>
            ))}
          </div>
          {pages.length > 0 && <span aria-hidden className="h-px w-[27px] bg-line-strong" />}
          <div className="mt-[13px] grid gap-3">
            <Named name="Search" keys="/" side="right">
              <button type="button" aria-label="Search" onClick={() => setOpen("search")} className={railButton}>
                <SearchIcon className="size-[18px]" />
              </button>
            </Named>
            {canWrite && (
              <DropdownMenu>
                <Named name="New" side="right">
                  <DropdownMenuTrigger aria-label="New" className={railButton}>
                    <PlusIcon className="size-[18px]" />
                  </DropdownMenuTrigger>
                </Named>
                <DropdownMenuContent {...menuProps} side="right" align="start" className={cn(menu, "w-[196px]")} onCloseAutoFocus={backIfLost}>
                  {canEvent && <Row icon={<CalendarIcon variant="solid" />} keys="E" onPick={() => setTimeout(newEvent)}>New event</Row>}
                  {todos.can.create && <Row icon={<ListChecksIcon />} keys="N" onPick={writeTodo}>New todo</Row>}
                  <Row icon={<SparklesIcon variant="solid" />} keys="Q" onPick={writeWords}>In plain words</Row>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <span className="flex-1" />
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={me ? `${me.name}, your menu` : "Your menu"} className="grid size-9 cursor-pointer place-items-center rounded-full transition-opacity duration-150 hover:opacity-85 focus-ring">{face}</DropdownMenuTrigger>
            {!phone && meMenu}
          </DropdownMenu>
        </nav>

        <aside
          data-panel
          aria-label="Todos"
          className={cn(
            "z-30 min-h-0 w-[376px] shrink-0 flex-col border-e border-line bg-page max-md:w-full max-md:flex-1 max-md:border-0",
            panel === null ? "flex max-[1099px]:hidden" : panel ? "flex max-[1099px]:absolute max-[1099px]:inset-y-0 max-[1099px]:start-[68px] max-[1099px]:animate-in max-[1099px]:shadow-(--elev-pop) max-[1099px]:duration-200 max-[1099px]:fade-in-0 max-[1099px]:slide-in-from-start-4 motion-reduce:animate-none" : "hidden",
            page === "todos" ? "max-md:static max-md:flex max-md:animate-none max-md:shadow-none" : "max-md:hidden"
          )}
        >
          <TodoPanel
            todos={todos.items}
            lists={lists.items}
            now={now}
            tab={tab}
            onTab={setTab}
            display={display}
            onDisplay={setDisplay}
            selected={chosenIds}
            editing={editId}
            can={todos.can}
            onNewList={onCreateList ? newList : undefined}
            onHide={hidePanel}
            store={store}
            acts={panelActs}
            field={todoField}
            phone={phone}
            openMenu={defaultWindow === "display"}
            loading={loading}
            failed={!!error}
            keyOf={todos.keyOf}
          />
        </aside>

        <main ref={pane} className={cn("relative flex min-h-0 min-w-0 flex-1 flex-col", page === "todos" && "max-md:hidden")} {...swiping}>
          <header className="flex h-12 shrink-0 items-center gap-1 ps-2 pe-2 max-md:h-14 max-md:gap-0">
            {!panelOpen && !phone && (
              <Named name="Show the todos" keys="[">
                <button type="button" aria-label="Show the todos" onClick={hidePanel} className={iconButton}>
                  <MenuIcon className="size-3.5" />
                </button>
              </Named>
            )}
            <div className="flex min-w-0 items-center gap-0 max-md:me-auto max-md:flex-row-reverse">
              <DropdownMenu open={open === "view"} onOpenChange={(next) => setOpen(next ? "view" : null)} modal={false}>
                <Named name="How it shows">
                  <DropdownMenuTrigger aria-label="Calendar, how it shows" className={cn(crumb, "max-md:px-2.5")}>
                    <span className="max-md:hidden">Calendar</span>
                    <span className="md:hidden">{MODES.find(([id]) => id === mode)![1]}</span>
                  </DropdownMenuTrigger>
                </Named>
                <DropdownMenuContent {...menuProps} sideOffset={3.5} align={phone ? "end" : "start"} className={cn(menu, "w-[187px]")}>
                  <DropdownMenuRadioGroup value={mode} onValueChange={(value) => change(value as PastelMode)}>
                    {MODES.map(([id, name, key]) => (
                      <DropdownMenuRadioItem key={id} value={id} className={row}>
                        {name}
                        {id !== mode && <DropdownMenuShortcut className="absolute end-2.5 font-sans text-[12px] max-md:hidden">{key}</DropdownMenuShortcut>}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                  <DropdownMenuSeparator />
                  {!phone && (
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger className={row}>Visible days <span className="ms-auto text-ink-3">{view.count}</span></DropdownMenuSubTrigger>
                      <DropdownMenuSubContent className={cn(menu, "min-w-[110px]")} data-density="compact">
                        <DropdownMenuRadioGroup value={String(view.count)} onValueChange={(value) => { setView({ ...view, count: Number(value) }); change("week") }}>
                          {[2, 3, 4, 5, 6, 7, 10, 14].map((n) => <DropdownMenuRadioItem key={n} value={String(n)} className={row}>{n}</DropdownMenuRadioItem>)}
                        </DropdownMenuRadioGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  )}
                  {([["weekends", "Show weekends"], ["declined", "Show declined events"], ["todos", "Show todos"], ["fromToday", "Start with today"]] as const).map(([id, name]) => (
                    <DropdownMenuCheckboxItem key={id} checked={view[id]} onCheckedChange={(checked) => setView({ ...view, [id]: checked })} onSelect={(event) => event.preventDefault()} className={row}>{name}</DropdownMenuCheckboxItem>
                  ))}
                  <DropdownMenuSeparator />
                  <div className="flex h-[30px] items-center gap-1 ps-2 text-[13px] max-md:h-10">
                    <span role="status">Zoom <span className="ms-1 text-ink-3 tabular-nums">{Math.round(zoom * 100)}%</span></span>
                    <DropdownMenuItem aria-label="Smaller hours" disabled={zoom <= 0.6} onSelect={(event) => { event.preventDefault(); setView({ ...view, zoom: Math.round((zoom - 0.2) * 10) / 10 }) }} className="ms-auto grid size-6 place-items-center rounded-[6px] p-0 max-md:size-10"><MinusIcon className="size-3.5" /></DropdownMenuItem>
                    <DropdownMenuItem aria-label="Taller hours" disabled={zoom >= 1.8} onSelect={(event) => { event.preventDefault(); setView({ ...view, zoom: Math.round((zoom + 0.2) * 10) / 10 }) }} className="grid size-6 place-items-center rounded-[6px] p-0 max-md:size-10"><PlusIcon className="size-3.5" /></DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
              {chevron}
              {mode !== "month" && mode !== "agenda" && (
                <>
                  <button type="button" onClick={() => change("month")} className={cn(crumb, "max-md:hidden")}>{month}</button>
                  {chevron}
                </>
              )}
              {mode === "day" && (
                <>
                  <button type="button" onClick={() => change("week")} aria-label={`Week ${weekNumber(inWeek)}`} className={cn(crumb, "max-md:hidden")}>W{weekNumber(inWeek)}</button>
                  {chevron}
                </>
              )}
              <DayPick day={at} onPick={(day) => day !== null && show(day)}>
                <button type="button" aria-label="Go to a day" className={cn(crumb, "gap-2.5 font-semibold text-ink max-md:text-[16px] max-[374px]:gap-1")}>
                  <span className="max-md:hidden">{mode === "week" ? `W${weekNumber(inWeek)}` : mode === "day" ? `${shortWeekday(at)} ${dateOf(at)}` : month}</span>
                  <span className="md:hidden">{monthName(at).slice(0, 3)}<span className="max-[374px]:hidden">{monthName(at).slice(3)}</span></span>
                  <ChevronDownIcon className="size-3.5" />
                </button>
              </DayPick>
            </div>
            <span className="flex-1 max-md:hidden" />
            {clockNow !== null && !days.includes(today) && (
              <button type="button" onClick={() => show(today)} className={cn(crumb, "me-1 text-ink")}>Today</button>
            )}
            <Named name="Back" keys="←">
              <button type="button" aria-label="Back" onClick={() => go(-1)} className={iconButton}><ChevronLeftIcon className="size-4 rtl:-scale-x-100" /></button>
            </Named>
            <Named name="Forward" keys="→">
              <button type="button" aria-label="Forward" onClick={() => go(1)} className={cn(iconButton, "me-1.5 max-md:me-0")}><ChevronRightIcon className="size-4 rtl:-scale-x-100" /></button>
            </Named>
            {calendars.items.length > 0 && (
              <div className="me-1 flex h-7 shrink-0 items-center rounded-[8px] border border-line-strong [--bar:var(--page)] dark:[--bar:var(--page)] max-md:me-0 max-md:h-10 max-md:border-0">
                <Calendars calendars={calendars.items} onShow={showCalendar} narrow={phone} {...windowIs("calendars")} />
                {onMeet && <button type="button" onClick={onMeet} className="h-full cursor-pointer rounded-e-[7px] border-s border-line-strong px-2.5 text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink focus-ring-inset max-md:hidden">Meet</button>}
              </div>
            )}
            {!loading && !error && <FreeTimes free={free} zone={zone} {...windowIs("free-times")} />}
          </header>

          {error ? (
            <div role="alert" className="flex flex-1 flex-col items-center justify-center gap-1 border-t border-line px-6 pb-16 text-center">
              <CloudAlertIcon className="mb-2 size-6 text-ink-2" />
              <p className="text-[15px] font-semibold">Your calendar did not load</p>
              <p className="max-w-[320px] text-[13px] leading-5 text-ink-2">{error}</p>
              {onRetry && <button type="button" onClick={onRetry} className="mt-3 h-8 cursor-pointer rounded-[8px] bg-brand px-3.5 text-[13px] font-semibold text-brand-ink transition-[opacity,scale] duration-150 hover:opacity-90 focus-ring active:scale-[0.97] max-md:h-11">Try again</button>}
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col" onPointerDown={pressGrid} onClick={clickGrid}>
              {mode === "month" ? (
                <Month days={days} entries={loading ? [] : entries} today={clockNow === null ? -1 : today} openKey={openKey} month={at} onOpenDay={openDay} />
              ) : mode === "agenda" ? (
                <div data-scroller className="min-h-0 flex-1 overflow-y-auto border-t border-line">
                  <Agenda days={days} entries={loading ? [] : entries} today={clockNow === null ? -1 : today} openKey={openKey} onOpenDay={openDay} empty={loading ? "" : "Nothing in these three weeks."} />
                </div>
              ) : (
                <Hours
                  days={days}
                  entries={loading ? [] : entries}
                  now={clockNow}
                  today={clockNow === null ? -1 : today}
                  openKey={openKey}
                  store={store}
                  zoom={zoom}
                  hour={defaultHour}
                  folded={folded}
                  onFold={() => setFolded(!folded)}
                  zone={zone}
                  zones={zones}
                  second={zones.find((item) => item.name === second)}
                  onSecond={setSecond}
                  onOpenDay={openDay}
                  canChange={canEvent}
                  back={back}
                />
              )}
              {mode === "month" && <MonthGhost store={store} days={days} />}
            </div>
          )}

          {loading && (
            <div role="status" className="pointer-events-none absolute inset-0 top-[110px]">
              <span className="sr-only">Loading your calendar</span>
              {WAITING.filter(([day]) => day < days.length).map(([day, from, size], n) => (
                <Skeleton key={n} className="absolute rounded-[6px]" style={{ insetInlineStart: `calc(${phone ? 46 : 71}px + (100% - ${phone ? 46 : 71}px) / ${Math.min(days.length, 7)} * ${day} + ${phone ? 3 : 14}px)`, width: `calc((100% - ${phone ? 46 : 71}px) / ${Math.min(days.length, 7)} - ${phone ? 6 : 18}px)`, top: from * HOUR_TALL + 2, height: size * HOUR_TALL - 4 }} />
              ))}
            </div>
          )}
          {!loading && !error && !events.items.length && !draft && (
            <div className="pointer-events-none absolute inset-x-0 top-[34%] z-10 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-[12px] bg-(--glass) px-5 py-4 text-center text-[13px] leading-5 text-ink-2 shadow-(--elev-pop)">
              <p className="font-semibold text-ink">Nothing planned yet</p>
              <p className="max-w-[270px] text-balance">{canEvent ? (phone ? "Tap an hour to make an event, or press the plus." : "Drag over a few hours to make an event, or write one in the bar below.") : "Events show here as soon as there are some."}</p>
            </div>
          )}

          {!phone && !loading && !error && (
            <div className="pointer-events-none absolute inset-x-[11.5px] bottom-[14px] z-30 flex flex-col items-start *:pointer-events-auto">
              {chosen.length > 0 ? (
                <>
                  {open === "schedule" && todos.can.update && <Planner now={now} free={free[0]?.spans[0][0] ?? today + DAY + 9 * HOUR} onClose={() => setOpen(null)} onPick={(start, whole) => { plan(chosen.map((todo) => todo.id), start === null ? null : { start, end: start, whole }); setOpen(null) }} />}
                  <ChosenBar
                    todos={chosen}
                    now={now}
                    can={todos.can.update}
                    canCreate={todos.can.create}
                    canRemove={todos.can.remove}
                    lists={lists.items}
                    acts={panelActs}
                    planning={open === "schedule"}
                    onPlan={() => setOpen(open === "schedule" ? null : "schedule")}
                    onDone={() => doneAll(chosen.map((todo) => todo.id))}
                    onClear={() => setSelected(NO_IDS)}
                    onCopy={() => void copyTitles(chosen.map((todo) => todo.id))}
                    onDouble={() => doubleTodos(chosen.map((todo) => todo.id))}
                    onRemove={() => removeTodos(chosen.map((todo) => todo.id))}
                    onMove={(list) => each(chosen.map((todo) => todo.id), (id) => void todos.update(id, { list }))}
                  />
                </>
              ) : (
                canWrite && quick
              )}
            </div>
          )}

          {opened && openSpan && (openEvent || openTodo) && !loading && !error && (
            <EventCard key={opened.id} entryKey={openKey!} place={mode === "agenda" ? "corner" : cardPlace} phone={phone} label={openEvent?.title || openTodo?.title || "New event"} onClose={closeCard} moved={`${openSpan.start}/${openSpan.end}/${first}/${mode}/${zoom}`}>
              <CardBody
                span={openSpan}
                event={openEvent ?? undefined}
                todo={openTodo}
                draft={opened.id === DRAFT}
                readOnly={openEvent ? !!calendarById.get(openEvent.calendar)?.readOnly || (opened.id !== DRAFT && !events.can.update) : !todos.can.update}
                people={people}
                calendars={calendars.items}
                lists={lists.items}
                canRemove={openEvent ? events.can.remove : todos.can.remove}
                canCreate={openEvent ? canEvent : todos.can.create}
                canTodo={todos.can.create}
                onEvent={(changes) => (opened.id === DRAFT ? setDraft((now) => now && { ...now, ...changes }) : void events.update(opened.id, changes))}
                onTodo={(changes) => void todos.update(opened.id, changes)}
                onSpan={(span) => setSpan(opened.kind, events.currentId(todos.currentId(opened.id)), opened.day, span)}
                onCreate={saveDraft}
                onClose={closeCard}
                onCopy={() => (openEvent ? copyEntry(openEvent, openSpan) : void copyTitles([opened.id]))}
                onDouble={() => (openEvent ? doubleEntry(openEvent, openSpan) : doubleTodos([opened.id]))}
                onRemove={(once) => removeEntry(opened.kind, opened.id, opened.day, once)}
              />
            </EventCard>
          )}
        </main>

        {phone && open === "schedule" && chosen.length > 0 && (
          <div className="absolute inset-x-2 bottom-2 z-50">
            <Planner now={now} free={free[0]?.spans[0][0] ?? today + DAY + 9 * HOUR} onClose={() => { setOpen(null); setSelected(NO_IDS) }} onPick={(start, whole) => { plan(chosen.map((todo) => todo.id), start === null ? null : { start, end: start, whole }); setOpen(null); setSelected(NO_IDS) }} />
          </div>
        )}
        {phone && writing && <div className="absolute inset-x-2 bottom-2 z-50 animate-in duration-200 ease-[ease] fade-in-0 slide-in-from-bottom-4 motion-reduce:animate-none">{quick}</div>}
        <nav aria-label="Pages" className="grid h-[60px] shrink-0 auto-cols-fr grid-flow-col items-center border-t border-line bg-page pb-[env(safe-area-inset-bottom)] md:hidden">
          <button type="button" aria-label="Calendar" aria-current={page === "calendar" ? "page" : undefined} onClick={() => setPage("calendar")} className="grid h-full cursor-pointer place-items-center text-ink-3 focus-ring-inset aria-[current=page]:text-ink"><CalendarIcon variant={page === "calendar" ? "solid" : "outline"} className="size-[22px]" /></button>
          <button type="button" aria-label="Todos" aria-current={page === "todos" ? "page" : undefined} onClick={() => setPage("todos")} className="grid h-full cursor-pointer place-items-center text-ink-3 focus-ring-inset aria-[current=page]:text-ink"><ListChecksIcon className="size-[22px]" /></button>
          {canWrite && (
            <button type="button" aria-label="Add in plain words" onClick={() => { setWriting(true); requestAnimationFrame(() => quickField.current?.focus()) }} className="mx-auto grid size-11 cursor-pointer place-items-center rounded-full bg-brand text-brand-ink transition-[scale] duration-150 focus-ring active:scale-95"><PlusIcon className="size-5" /></button>
          )}
          <button type="button" aria-label="Search" onClick={() => setOpen("search")} className="grid h-full cursor-pointer place-items-center text-ink-3 focus-ring-inset"><SearchIcon className="size-[22px]" /></button>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Your menu" className="grid h-full cursor-pointer place-items-center focus-ring-inset">{face}</DropdownMenuTrigger>
            {phone && meMenu}
          </DropdownMenu>
        </nav>

        <HeldChip store={store} />
        <Search
          {...windowIs("search")}
          events={everything}
          todos={todos.items}
          now={now}
          people={guestNames}
          onPick={({ entry, todo }) => {
            setOpen(null)
            if (draft) closeCard()
            if (entry) {
              setPage("calendar")
              if (mode === "month" || mode === "agenda") setMode("week")
              show(dayOf(entry.start))
              setOpened({ kind: entry.kind, id: entry.id, day: entry.day })
            } else if (todo) {
              if (phone) setPage("todos")
              else setPanel(true)
              setTab("all")
              setEditing(todo.id)
            }
          }}
        />
        <Shortcuts {...windowIs("shortcuts")} />
      </div>
    </TooltipProvider>
  )
}

/** The times of an event as the two texts it is saved with. */
function spanText({ start, end, whole }: Span) {
  return { start: toText(start, whole), end: whole ? dayText(end - DAY) : timeText(end) }
}
/** The span of an event on one of its days. */
function spanOn(event: PastelEvent, day: string): Span {
  const span = eventSpan(event)
  if (!event.repeat) return span
  const start = toMs(day) + (span.start - dayOf(span.start))
  return { ...span, start, end: start + span.end - span.start }
}

/** The card of an event. It floats beside the block, and stays beside it while the day scrolls. On a phone it comes up from the bottom. */
function EventCard({ entryKey, place, phone, label, moved, onClose, children }: { entryKey: string; place: "beside" | "corner"; phone: boolean; label: string; moved: string; onClose: () => void; children: React.ReactNode }) {
  const card = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const element = card.current
    const area = element?.closest("main")
    if (!element || !area) return
    if (phone) return void ["translate", "transition"].forEach((name) => element.style.removeProperty(name))
    const put = () => {
      const box = area.getBoundingClientRect()
      const block = area.querySelector(`[data-entry="${entryKey}"]`)?.getBoundingClientRect()
      const [wide, tall] = [element.offsetWidth, element.offsetHeight]
      const rtl = getComputedStyle(area).direction === "rtl"
      let x = rtl ? box.width - 77 - wide : 77
      let y = box.height - tall - 14
      if (place === "beside" && block) {
        const after = block.right - box.left + 8
        const before = block.left - box.left - wide - 8
        const fits = [after + wide <= box.width - 4 && after, before >= 4 && before]
        const side = (rtl ? fits.reverse() : fits).find((one) => one !== false)
        if (side !== undefined) {
          x = side
          y = Math.min(Math.max(block.top - box.top - 12, 56), y)
        } else {
          /* No room at the sides, so it goes under the block or over it, or where it hides least of it. */
          const [under, over] = [block.bottom - box.top + 8, block.top - box.top - tall - 8]
          const last = box.width - wide - 8
          const free = under <= y ? under : over >= 56 && over
          x = free !== false ? Math.min(Math.max(block.left - box.left, 8), last) : 8 - before < after - last ? 8 : last
          y = free !== false ? free : Math.min(Math.max(block.top - box.top - 12, 56), y)
        }
      }
      element.style.translate = `${Math.round(x)}px ${Math.round(y)}px`
    }
    put()
    /* It glides after the first time only. */
    const frame = requestAnimationFrame(() => element.style.setProperty("transition", "translate 200ms ease"))
    const scroller = area.querySelector("[data-scroller]")
    const scrolled = () => {
      element.style.setProperty("transition", "none")
      put()
    }
    scroller?.addEventListener("scroll", scrolled, { passive: true })
    const watch = new ResizeObserver(put)
    watch.observe(area)
    watch.observe(element)
    return () => {
      cancelAnimationFrame(frame)
      scroller?.removeEventListener("scroll", scrolled)
      watch.disconnect()
    }
  }, [entryKey, place, phone, moved])
  return (
    <>
      {phone && <div aria-hidden className="fixed inset-0 z-40 animate-in bg-black/25 duration-200 fade-in-0" />}
      <div
        ref={card}
        data-card
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return
          event.stopPropagation()
          event.preventDefault()
          onClose()
        }}
        className={cn(
          glass,
          "z-50 text-start outline-none",
          phone
            ? "fixed inset-x-0 bottom-0 max-h-[86svh] animate-in overflow-y-auto rounded-t-[16px] pb-[env(safe-area-inset-bottom)] duration-250 ease-[ease] slide-in-from-bottom-full motion-reduce:animate-none"
            : "absolute top-0 max-h-[calc(100%-70px)] w-[470px] max-w-[calc(100%-16px)] animate-in rounded-[12px] duration-150 ease-[ease] fade-in-0 motion-reduce:animate-none"
        )}
        style={phone ? undefined : { left: 0 }}
      >
        {children}
      </div>
    </>
  )
}

/** In the month the day you are over is marked. */
function MonthGhost({ store, days }: { store: HeldStore; days: number[] }) {
  const span = useHeld(store, (held) => held?.span ?? null)
  const tone = useHeld(store, (held) => held?.tone ?? "blue")
  if (!span) return null
  const from = days.indexOf(dayOf(span.start))
  if (from < 0) return null
  const weeks = days.length / 7
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[82px] bottom-0 z-20">
      <div
        className={cn("absolute rounded-[8px] bg-(--t2)/35 ring-[1.5px] ring-(--t4) ring-inset", TONES[tone])}
        style={{ top: `calc(100% / ${weeks} * ${Math.floor(from / 7)} + 2px)`, height: `calc(100% / ${weeks} - 3px)`, insetInlineStart: `calc(100% / 7 * ${from % 7} + 2px)`, width: `calc(100% / 7 * ${Math.min(7 - (from % 7), Math.max(1, Math.ceil((span.end - dayOf(span.start)) / DAY)))} - 3px)` }}
      />
    </div>
  )
}

/** What you hold, at the pointer, until it is over the calendar. */
function HeldChip({ store }: { store: HeldStore }) {
  const held = useHeld(store, (held) => held)
  if (!held || held.span || !held.title) return null
  return (
    <div aria-hidden className={cn("pointer-events-none fixed top-0 z-50 flex h-8 max-w-[260px] items-center gap-2 rounded-[8px] bg-(--t2) px-3 text-[13px] font-medium text-(--on-tone) shadow-[0_8px_20px_rgb(0_0_0/0.18)]", TONES[held.tone])} style={{ left: 0, transform: `translate(${held.x + 10}px, ${held.y + 8}px)` }}>
      <span className="truncate">{held.title}</span>
    </div>
  )
}

export { PastelCalendarScreen }
export type { PastelAnswer, PastelCalendar, PastelCalendarScreenProps, PastelEvent, PastelGuest, PastelList, PastelMode, PastelPage, PastelPerson, PastelRepeat, PastelStep, PastelTodo, PastelTone, PastelWindow, PastelZone }
