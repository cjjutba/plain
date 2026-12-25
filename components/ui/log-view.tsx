"use client"

import * as React from "react"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CircleDashedIcon } from "@/components/icons/circle-dashed"
import { CircleXIcon } from "@/components/icons/circle-x"
import { MinusIcon } from "@/components/icons/minus"
import { SearchIcon } from "@/components/icons/search"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

/*
 * A log: lines that stream in, folding groups, search marks, and lines you can
 * pick. Only the lines in view are drawn, so ten thousand stay quick.
 *
 * The list is one tab stop. Arrows, Page Up and Down, Home and End move, Enter
 * or Space picks (Shift for a range), n and Shift n step through matches, Cmd
 * or Ctrl C copies, Escape drops the pick.
 *
 * To give it a look of its own set these on it (each falls back to a token):
 *   size    --log-height --log-fs --log-row --log-pad --log-gap --log-font
 *           --log-number-w --log-time-w --log-source-w --log-radius
 *   box     --log-bg --log-ink --log-muted --log-line --log-head-bg
 *           --log-hover --log-picked-fill --log-picked-bar
 *   levels  --log-debug-ink --log-ok-ink --log-warn-fill --log-warn-ink
 *           --log-error-fill --log-error-ink --log-cause-fill --log-cause-bar
 *   groups  --log-group-fill --log-group-ink
 *   search  --log-mark-fill --log-mark-ink --log-match-fill --log-match-ink
 *   ansi    --log-ansi-black -red -green -yellow -blue -magenta -cyan -white,
 *           and the same with -bright- before the colour
 */

type LogLevel = "debug" | "info" | "ok" | "warn" | "error"

type LogLine = {
  /** Unique in the log. Picking, links and the cause line use it. */
  id: string
  /** The raw text. ANSI colour codes are read, every other escape is dropped. */
  text: string
  /** A string shows as it is. A number or a Date shows as UTC, 09:41:07.204. */
  time?: string | number | Date
  level?: LogLevel
  source?: string
  /** The id of the group it folds under. */
  group?: string
  /** Its line number. Its place in `lines`, counted from 1, unless you say. */
  number?: number
}

type LogGroupState = "waiting" | "running" | "ok" | "warn" | "error" | "skipped"

type LogGroup = {
  id: string
  title: string
  state?: LogGroupState
  duration?: React.ReactNode
  /** Whether it starts open. True unless you say. */
  defaultOpen?: boolean
}

/** The picked lines: `from` is where the pick started, `to` where it ended. They are the same for one line. */
type LogSelection = { from: string; to: string }

type LogViewLabels = {
  log: string
  empty: string
  waiting: string
  jump: string
  newLines: (count: number) => string
  search: string
  searchPlaceholder: string
  matches: (at: number, of: number) => string
  noMatches: string
  nextMatch: string
  previousMatch: string
  picked: (count: number) => string
  copy: string
  copied: (count: number) => string
  copyFailed: string
  clear: string
  cause: string
  level: Record<LogLevel, string>
  state: Record<LogGroupState, string>
  lineCount: (count: number) => string
}

const english: LogViewLabels = {
  log: "Log",
  empty: "No lines yet.",
  waiting: "Waiting for output",
  jump: "Jump to latest",
  newLines: (count) => `${count} new`,
  search: "Find in log",
  searchPlaceholder: "Find",
  matches: (at, of) => `${at} of ${of}`,
  noMatches: "No matches",
  nextMatch: "Next match",
  previousMatch: "Previous match",
  picked: (count) => (count === 1 ? "1 line" : `${count} lines`),
  copy: "Copy",
  copied: (count) => (count === 1 ? "Copied 1 line" : `Copied ${count} lines`),
  copyFailed: "Could not copy",
  clear: "Clear selection",
  cause: "Cause",
  level: { debug: "Debug", info: "", ok: "Done", warn: "Warning", error: "Error" },
  state: { waiting: "Waiting", running: "Running", ok: "Passed", warn: "Passed with warnings", error: "Failed", skipped: "Skipped" },
  lineCount: (count) => (count === 1 ? "1 line" : `${count} lines`),
}

/* ---- ANSI ---------------------------------------------------------------- */

type AnsiStyle = { fg?: string; bg?: string; bold?: boolean; dim?: boolean; italic?: boolean; underline?: boolean; strike?: boolean; inverse?: boolean }
type Segment = { start: number; end: number; style: AnsiStyle }

const ANSI_NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]
/* Quiet by default: red, green and yellow mean state, the rest stay in the greys. */
const ANSI_FALLBACK = ["var(--ink-2)", "var(--danger-ink)", "var(--ok-ink)", "var(--warn-ink)", "var(--ink)", "var(--ink)", "var(--ink)", "var(--ink)"]

/** One of the first 16 colours as a variable, the rest of the 256 as the colour the program asked for. */
function ansiColor(n: number): string {
  if (n < 8) return `var(--log-ansi-${ANSI_NAMES[n]}, ${ANSI_FALLBACK[n]})`
  if (n < 16) return `var(--log-ansi-bright-${ANSI_NAMES[n - 8]}, ${ansiColor(n - 8)})`
  if (n > 231) return `rgb(${[0, 0, 0].map(() => 8 + (n - 232) * 10).join(" ")})`
  const levels = [36, 6, 1].map((step) => Math.floor((n - 16) / step) % 6)
  return `rgb(${levels.map((v) => (v ? 55 + v * 40 : 0)).join(" ")})`
}

function applySgr(style: AnsiStyle, params: string): AnsiStyle {
  const codes = params.split(/[;:]/).map((part) => Number(part) || 0)
  let next = { ...style }
  for (let i = 0; i < codes.length; i++) {
    const c = codes[i]
    if (c === 0) next = {}
    else if (c === 1) next.bold = true
    else if (c === 2) next.dim = true
    else if (c === 3) next.italic = true
    else if (c === 4) next.underline = true
    else if (c === 7) next.inverse = true
    else if (c === 9) next.strike = true
    else if (c === 22) next.bold = next.dim = false
    else if (c === 23) next.italic = false
    else if (c === 24) next.underline = false
    else if (c === 27) next.inverse = false
    else if (c === 29) next.strike = false
    else if (c >= 30 && c <= 37) next.fg = ansiColor(c - 30)
    else if (c >= 90 && c <= 97) next.fg = ansiColor(c - 82)
    else if (c >= 40 && c <= 47) next.bg = ansiColor(c - 40)
    else if (c >= 100 && c <= 107) next.bg = ansiColor(c - 92)
    else if (c === 39) next.fg = undefined
    else if (c === 49) next.bg = undefined
    else if (c === 38 || c === 48) {
      let color: string | undefined
      if (codes[i + 1] === 5) {
        color = ansiColor(Math.min(255, codes[i + 2] ?? 0))
        i += 2
      } else if (codes[i + 1] === 2) {
        color = `rgb(${[2, 3, 4].map((at) => Math.min(255, codes[i + at] ?? 0)).join(" ")})`
        i += 4
      }
      if (c === 38) next.fg = color
      else next.bg = color
    }
  }
  return next
}

/* Escape sequences: control sequences, system commands (titles, links), and the two byte ones. */
const ESCAPE = /\u001b(?:\[([0-9;:?<=>]*)[ -/]*([@-~])|\][^\u0007\u001b]*(?:\u0007|\u001b\\)?|[ -/]*[0-~])?/g
const CONTROL = /[\u0000-\u0008\u000b-\u001a\u001c-\u001f\u007f]/g

/**
 * Splits text with ANSI codes into the plain text and the styled stretches of
 * it. A carriage return rewrites the line, as in a terminal. Nothing carries
 * over to the next line.
 */
function parseAnsi(text: string): { plain: string; segments: Segment[] } {
  let source = text.replace(/[\r\n]+$/, "")
  if (source.includes("\r")) source = source.split("\n").map((line) => line.replace(/\r+$/, "").split("\r").pop()!).join("\n")
  if (!source.includes("\u001b")) return { plain: source.replace(CONTROL, ""), segments: [] }
  const segments: Segment[] = []
  let plain = ""
  let style: AnsiStyle = {}
  let at = 0
  const push = (chunk: string) => {
    const clean = chunk.replace(CONTROL, "")
    if (!clean) return
    if (Object.values(style).some(Boolean)) segments.push({ start: plain.length, end: plain.length + clean.length, style })
    plain += clean
  }
  for (const match of source.matchAll(ESCAPE)) {
    push(source.slice(at, match.index))
    at = match.index + match[0].length
    if (match[2] === "m") style = applySgr(style, match[1])
  }
  push(source.slice(at))
  return { plain, segments }
}

/* Read once per line object. New lines cost, the ones already seen do not. */
const parsed = new WeakMap<LogLine, { text: string; plain: string; lower: string; segments: Segment[] }>()

function read(line: LogLine) {
  let entry = parsed.get(line)
  if (!entry || entry.text !== line.text) {
    const { plain, segments } = parseAnsi(line.text)
    const lower = plain.toLowerCase()
    /* A few letters grow when lowered, which would shift every mark after them. */
    entry = { text: line.text, plain, segments, lower: lower.length === plain.length ? lower : plain }
    parsed.set(line, entry)
  }
  return entry
}

/* The text cut wherever a colour or a match starts or ends. */
function paint(plain: string, segments: Segment[], ranges: number[] | undefined, current: number): React.ReactNode {
  if (!segments.length && !ranges) return plain
  const cuts = new Set([0, plain.length])
  for (const s of segments) cuts.add(s.start).add(s.end)
  const length = ranges ? ranges[ranges.length - 1] : 0
  const starts = ranges?.slice(0, -1)
  for (const start of starts ?? []) cuts.add(start).add(start + length)
  const points = [...cuts].filter((p) => p <= plain.length).sort((a, b) => a - b)
  return points.slice(0, -1).map((from, i) => {
    const text = plain.slice(from, points[i + 1])
    const style = segments.find((s) => s.start <= from && from < s.end)?.style
    const match = starts ? starts.findIndex((start) => start <= from && from < start + length) : -1
    const css: React.CSSProperties | undefined = style && {
      color: style.inverse ? (style.bg ?? "var(--log-bg, var(--surface))") : style.fg,
      backgroundColor: style.inverse ? (style.fg ?? "var(--log-ink, var(--ink))") : style.bg && `color-mix(in oklab, ${style.bg} 22%, transparent)`,
      fontWeight: style.bold ? 700 : undefined,
      opacity: style.dim ? 0.7 : undefined,
      fontStyle: style.italic ? "italic" : undefined,
      textDecorationLine: [style.underline && "underline", style.strike && "line-through"].filter(Boolean).join(" ") || undefined,
    }
    if (match >= 0)
      return (
        <mark
          key={from}
          data-slot="log-view-match"
          data-current={match === current || undefined}
          className="rounded-[2px] bg-(--log-mark-fill,color-mix(in_oklab,var(--warn)_30%,transparent)) text-(--log-mark-ink,inherit) data-current:bg-(--log-match-fill,var(--ink)) data-current:text-(--log-match-ink,var(--page))!"
          style={match === current ? undefined : css}
        >
          {text}
        </mark>
      )
    return css ? (
      <span key={from} style={css}>
        {text}
      </span>
    ) : (
      text
    )
  })
}

/* ---- Rows ---------------------------------------------------------------- */

const utc = (time: number | Date) => {
  const date = new Date(time)
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(11, 23)
}

/* Every fill is opaque, so the end of a row can stay put over the text that scrolls under it. */
const FILLS = {
  plain: "[--row-bg:var(--log-bg,var(--surface))] hover:[--row-bg:var(--log-hover,color-mix(in_oklab,var(--ink)_5%,var(--log-bg,var(--surface))))]",
  warn: "[--row-bg:var(--log-warn-fill,color-mix(in_oklab,var(--warn)_13%,var(--log-bg,var(--surface))))] text-(--log-warn-ink,var(--warn-ink)) shadow-[inset_2px_0_0_var(--warn)]",
  error: "[--row-bg:var(--log-error-fill,color-mix(in_oklab,var(--danger)_12%,var(--log-bg,var(--surface))))] text-(--log-error-ink,var(--danger-ink)) shadow-[inset_2px_0_0_var(--danger)]",
  cause: "[--row-bg:var(--log-cause-fill,color-mix(in_oklab,var(--danger)_24%,var(--log-bg,var(--surface))))] text-(--log-error-ink,var(--danger-ink)) font-medium shadow-[inset_4px_0_0_var(--log-cause-bar,var(--danger))]",
  picked: "[--row-bg:var(--log-picked-fill,color-mix(in_oklab,var(--brand)_13%,var(--log-bg,var(--surface))))] shadow-[inset_2px_0_0_var(--log-picked-bar,var(--brand))]",
}
/* A picked line keeps the colour of its level. */
const PICKED_INK: Partial<Record<LogLevel, string>> = { warn: "text-(--log-warn-ink,var(--warn-ink))", error: "text-(--log-error-ink,var(--danger-ink))" }
const TEXT: Partial<Record<LogLevel, string>> = { debug: "text-(--log-debug-ink,var(--ink-2))", ok: "text-(--log-ok-ink,var(--ok-ink))" }

type RowProps = {
  line: LogLine
  id: string
  index: number
  number?: number
  time?: string
  source?: string
  level: number | undefined
  picked: boolean
  active: boolean
  cause: boolean
  wrap: boolean
  /** Where each match starts, then their length. */
  ranges?: number[]
  current: number
  top?: number
  labels: LogViewLabels
  renderStart?: (line: LogLine) => React.ReactNode
  renderEnd?: (line: LogLine) => React.ReactNode
  renderText?: (line: LogLine, text: React.ReactNode) => React.ReactNode
}

const Row = React.memo(function Row({ line, id, index, number, time, source, level, picked, active, cause, wrap, ranges, current, top, labels, renderStart, renderEnd, renderText }: RowProps) {
  const { plain, segments } = read(line)
  const text = paint(plain, segments, ranges, current)
  const end = renderEnd?.(line)
  const word = cause ? labels.cause : line.level ? labels.level[line.level] : ""
  const gutter = "shrink-0 select-none text-(--log-muted,var(--ink-2)) tabular-nums"
  return (
    <div
      role="row"
      id={id}
      data-slot="log-view-line"
      data-row={`l:${line.id}`}
      data-level={line.level}
      data-picked={picked || undefined}
      data-cause={cause || undefined}
      data-active={active || undefined}
      aria-rowindex={index + 1}
      aria-level={level}
      aria-selected={picked}
      style={top === undefined ? undefined : { position: "absolute", top, insetInline: 0 }}
      className={cn(
        "flex min-h-(--row-h) w-full cursor-default bg-(--row-bg) group-focus-visible/log:data-active:focus-outline-inset",
        picked ? FILLS.picked : cause ? FILLS.cause : line.level === "warn" || line.level === "error" ? FILLS[line.level] : FILLS.plain,
        picked && line.level && PICKED_INK[line.level],
        !cause && line.level && TEXT[line.level]
      )}
    >
      <div role="gridcell" className={cn("flex min-w-0 flex-1 items-start gap-(--log-gap,1.25ch) px-(--log-pad,12px) leading-(--row-h)", wrap && "@max-md/lv:flex-wrap @max-md/lv:gap-y-0")}>
        {number !== undefined && (
          <span data-slot="log-view-number" className={cn(gutter, "w-(--log-number-w,var(--number-w)) text-end")}>
            {number}
          </span>
        )}
        {time !== undefined && (
          <span data-slot="log-view-time" className={cn(gutter, "w-(--log-time-w,var(--time-w)) overflow-hidden whitespace-nowrap")}>
            {time}
          </span>
        )}
        {source !== undefined && (
          <span data-slot="log-view-source" title={source || undefined} className={cn(gutter, "w-(--log-source-w,var(--source-w)) truncate")}>
            {source}
          </span>
        )}
        {word && <span className="sr-only">{word}: </span>}
        {renderStart && (
          <span data-slot="log-view-start" className="flex h-(--row-h) shrink-0 items-center">
            {renderStart(line)}
          </span>
        )}
        <span data-slot="log-view-text" className={cn("flex-1", wrap ? "min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere] @max-md/lv:order-1 @max-md/lv:basis-full" : "whitespace-pre")}>
          {renderText ? renderText(line, text) : text}
          {!plain && " "}
        </span>
        {end !== undefined && end !== null && end !== false && (
          <span data-slot="log-view-end" className="sticky end-0 flex h-(--row-h) shrink-0 items-center gap-1.5 bg-(--row-bg) ps-2">
            {end}
          </span>
        )}
      </div>
    </div>
  )
})

const STATE_MARK: Record<LogGroupState, React.ReactNode> = {
  waiting: <CircleDashedIcon play="none" className="size-3.5 text-ink-3" />,
  running: <Spinner role="presentation" aria-label={undefined} aria-hidden className="size-3.5 text-(--log-group-ink,var(--ink))" />,
  ok: <CheckIcon play="none" className="size-3.5 text-ok-ink" />,
  warn: <TriangleAlertIcon play="none" className="size-3.5 text-warn-ink" />,
  error: <CircleXIcon play="none" className="size-3.5 text-danger-ink" />,
  skipped: <MinusIcon play="none" className="size-3.5 text-ink-3" />,
}

type Item<T> = { key: string; line: T; group?: undefined } | { key: string; line?: undefined; group: LogGroup; count: number; open: boolean }

/* The lines of a group stand together under its title, even when two groups write at once. */
function arrange<T extends LogLine>(lines: T[], groups: LogGroup[] | undefined) {
  const byId = new Map(groups?.map((group) => [group.id, group]))
  const blocks: { group?: LogGroup; lines: T[] }[] = []
  const made = new Map<string, { group?: LogGroup; lines: T[] }>()
  for (const line of lines) {
    const group = line.group === undefined ? undefined : byId.get(line.group)
    if (group) {
      let block = made.get(group.id)
      if (!block) {
        made.set(group.id, (block = { group, lines: [] }))
        blocks.push(block)
      }
      block.lines.push(line)
    } else {
      const last = blocks[blocks.length - 1]
      if (last && !last.group) last.lines.push(line)
      else blocks.push({ lines: [line] })
    }
  }
  for (const group of groups ?? []) if (!made.has(group.id)) blocks.push({ group, lines: [] })
  return blocks
}

/* The last row whose top is at or above y. */
function rowAt(tops: (i: number) => number, count: number, y: number) {
  let low = 0
  let high = count - 1
  while (low < high) {
    const mid = (low + high + 1) >> 1
    if (tops(mid) <= y) low = mid
    else high = mid - 1
  }
  return Math.max(0, low)
}

const OVERSCAN = 10

/* Puts the text together again only when the pick changes, not on every scroll. */
const PickCopy = React.memo(
  function PickCopy<T>({ lines, format, label }: { lines: T[]; format: (lines: T[]) => string; label: string }) {
    return <CopyButton value={format(lines)} label={label} />
  },
  (a, b) => a.lines === b.lines && a.label === b.label
) as <T>(props: { lines: T[]; format: (lines: T[]) => string; label: string }) => React.ReactElement

/* ---- The view ------------------------------------------------------------ */

type LogViewProps<T extends LogLine> = Omit<React.ComponentProps<"div">, "children"> & {
  lines: T[]
  groups?: LogGroup[]
  openGroups?: string[]
  defaultOpenGroups?: string[]
  onOpenGroupsChange?: (ids: string[]) => void
  follow?: boolean
  defaultFollow?: boolean
  onFollowChange?: (follow: boolean) => void
  wrap?: boolean
  numbers?: boolean
  times?: boolean
  sources?: boolean
  formatTime?: (time: number | Date) => string
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  searchable?: boolean
  match?: number
  defaultMatch?: number
  onMatchChange?: (match: number) => void
  onMatchesChange?: (count: number) => void
  selectable?: boolean
  selected?: LogSelection | null
  defaultSelected?: LogSelection | null
  onSelectedChange?: (selected: LogSelection | null, lines: T[]) => void
  copyText?: (lines: T[]) => string
  cause?: string
  revealLine?: string
  renderStart?: (line: T) => React.ReactNode
  renderEnd?: (line: T) => React.ReactNode
  renderText?: (line: T, text: React.ReactNode) => React.ReactNode
  renderGroup?: (group: LogGroup, state: { open: boolean; count: number }) => React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode
  selectionActions?: (lines: T[], selected: LogSelection) => React.ReactNode
  empty?: React.ReactNode
  waiting?: boolean
  labels?: Partial<LogViewLabels>
}

function LogView<T extends LogLine = LogLine>({
  lines,
  groups,
  openGroups,
  defaultOpenGroups,
  onOpenGroupsChange,
  follow,
  defaultFollow = false,
  onFollowChange,
  wrap = false,
  numbers = true,
  times = true,
  sources = true,
  formatTime = utc,
  query,
  defaultQuery = "",
  onQueryChange,
  searchable = false,
  match,
  defaultMatch = 0,
  onMatchChange,
  onMatchesChange,
  selectable = true,
  selected,
  defaultSelected = null,
  onSelectedChange,
  copyText,
  cause,
  revealLine,
  renderStart,
  renderEnd,
  renderText,
  renderGroup,
  header,
  footer,
  selectionActions,
  empty,
  waiting = false,
  labels,
  className,
  onClick,
  onKeyDown,
  onMouseDown,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: LogViewProps<T>) {
  const words = React.useMemo(() => ({ ...english, ...labels, level: { ...english.level, ...labels?.level }, state: { ...english.state, ...labels?.state } }), [labels])
  const uid = React.useId()
  const scroller = React.useRef<HTMLDivElement>(null)
  const probe = React.useRef<HTMLDivElement>(null)
  const search = React.useRef<HTMLInputElement>(null)

  /* ---- search ---- */
  const [ownQuery, setOwnQuery] = React.useState(defaultQuery)
  const needle = (query ?? ownQuery).toLowerCase()
  const blocks = React.useMemo(() => arrange(lines, groups), [lines, groups])
  const ordered = React.useMemo(() => blocks.flatMap((block) => block.lines), [blocks])
  const places = React.useMemo(() => new Map(ordered.map((line, i) => [line.id, i])), [ordered])
  const lineById = (id: string | undefined) => {
    const at = id === undefined ? undefined : places.get(id)
    return at === undefined ? undefined : ordered[at]
  }

  const found = React.useMemo(() => {
    const byLine = new Map<string, { first: number; ranges: number[] }>()
    const hits: string[] = []
    if (needle)
      for (const line of ordered) {
        const { lower } = read(line)
        let at = lower.indexOf(needle)
        if (at < 0) continue
        const entry = { first: hits.length, ranges: [] as number[] }
        for (; at >= 0; at = lower.indexOf(needle, at + needle.length)) {
          entry.ranges.push(at)
          hits.push(line.id)
        }
        entry.ranges.push(needle.length)
        byLine.set(line.id, entry)
      }
    return { byLine, hits }
  }, [ordered, needle])

  const [ownMatch, setOwnMatch] = React.useState(defaultMatch)
  const count = found.hits.length
  const at = count ? (((match ?? ownMatch) % count) + count) % count : 0

  function goToMatch(to: number) {
    if (!count) return
    const next = ((to % count) + count) % count
    if (match === undefined) setOwnMatch(next)
    onMatchChange?.(next)
    /* One match has nowhere to go, but the button still brings it back into view. */
    if (next === at) reveal(found.hits[next])
  }

  function changeQuery(next: string) {
    if (query === undefined) setOwnQuery(next)
    /* A new word starts at its first match. */
    if (match === undefined) setOwnMatch(0)
    onQueryChange?.(next)
  }

  const reported = React.useRef(0)
  React.useEffect(() => {
    if (reported.current !== count) onMatchesChange?.((reported.current = count))
  }, [count, onMatchesChange])

  /* ---- follow ---- */
  const followable = follow !== undefined || defaultFollow || onFollowChange !== undefined
  const [ownFollow, setOwnFollow] = React.useState(defaultFollow)
  const following = follow ?? ownFollow
  /* How long the log was when the reader left the end, to count what came since. */
  const [left, setLeft] = React.useState<number | null>(null)
  if (following && left !== null) setLeft(null)
  if (!following && left === null) setLeft(lines.length)

  function setFollow(next: boolean) {
    if (!followable || next === following) return
    if (follow === undefined) setOwnFollow(next)
    onFollowChange?.(next)
  }

  /* ---- reveal: a line someone asked to see ---- */
  const [want, setWant] = React.useState<{ id: string; n: number } | null>(() => {
    const id = revealLine ?? (needle && !(follow ?? defaultFollow) ? found.hits[at] : undefined) ?? (selected ?? defaultSelected)?.from
    return id === undefined ? null : { id, n: 1 }
  })
  /* The line whose group is held open so it shows. Folding that group lets go. */
  const [held, setHeld] = React.useState(want?.id)
  const forced = lineById(held)?.group
  const hit = needle ? found.hits[at] : undefined
  const asked = `${needle}\n${at}\n${count > 0}`
  const [seen, setSeen] = React.useState({ revealLine, asked })

  function reveal(id: string) {
    setWant((last) => ({ id, n: (last?.n ?? 0) + 1 }))
    setHeld(id)
  }

  if (seen.revealLine !== revealLine || seen.asked !== asked) {
    setSeen({ revealLine, asked })
    if (revealLine !== undefined && seen.revealLine !== revealLine) reveal(revealLine)
    else if (seen.asked !== asked && hit !== undefined) reveal(hit)
  }
  /* ---- groups and rows ---- */
  const [toggled, setToggled] = React.useState<Record<string, boolean>>({})
  const isOpen = (group: LogGroup) => (openGroups ? openGroups.includes(group.id) : forced === group.id || (toggled[group.id] ?? (defaultOpenGroups ? defaultOpenGroups.includes(group.id) : (group.defaultOpen ?? true))))

  /* The rows, made again only when the lines change or a group folds, never on a key or a scroll. */
  const shut = blocks.flatMap((block) => (block.group && !isOpen(block.group) ? [block.group.id] : [])).join("\n")
  const { items, indexes } = React.useMemo(() => {
    const closed = new Set(shut.split("\n"))
    const items: Item<T>[] = []
    for (const block of blocks) {
      const open = !block.group || !closed.has(block.group.id)
      if (block.group) items.push({ key: `g:${block.group.id}`, group: block.group, count: block.lines.length, open })
      if (open) for (const line of block.lines) items.push({ key: `l:${line.id}`, line })
    }
    return { items, indexes: new Map(items.map((item, i) => [item.key, i])) }
  }, [blocks, shut])
  const total = items.length
  const indexOf = (key: string | undefined) => (key === undefined ? -1 : (indexes.get(key) ?? -1))

  function toggle(group: LogGroup, open = !isOpen(group)) {
    if (forced === group.id) setHeld(undefined)
    if (!openGroups) setToggled((all) => ({ ...all, [group.id]: open }))
    const now = (groups ?? []).filter((other) => (other.id === group.id ? open : isOpen(other))).map((other) => other.id)
    onOpenGroupsChange?.(now)
  }

  /* With openGroups, a line in a folded group asks for it once. After that openGroups decides. */
  const askedFor = React.useRef(0)
  React.useEffect(() => {
    if (!openGroups || !want || forced === undefined || askedFor.current === want.n) return
    askedFor.current = want.n
    if (!openGroups.includes(forced)) onOpenGroupsChange?.([...openGroups, forced])
  }, [want, forced, openGroups, onOpenGroupsChange])

  /* ---- heights and the window of rows in view ---- */
  const [rowH, setRowH] = React.useState(20)
  const [view, setView] = React.useState(360)
  const [width, setWidth] = React.useState(0)
  const [top, setTop] = React.useState(0)
  const tall = React.useMemo(() => lines.some((line) => line.text.includes("\n")), [lines])
  const variable = wrap || tall

  const [measured, setMeasured] = React.useState<{ of: string; heights: Map<string, number> }>({ of: "", heights: new Map() })
  const shape = `${wrap}:${width}:${rowH}`
  const heights = measured.of === shape ? measured.heights : undefined

  const offsets = React.useMemo(() => {
    if (!variable) return
    const tops = new Float64Array(items.length + 1)
    for (let i = 0; i < items.length; i++) tops[i + 1] = tops[i] + (heights?.get(items[i].key) ?? rowH)
    return tops
  }, [variable, items, heights, rowH])
  const offset = (i: number) => (offsets ? offsets[i] : i * rowH)
  const height = offset(total)

  const visible = Math.ceil(view / rowH)
  const first = following ? Math.max(0, total - visible - 1) : rowAt(offset, total, top)
  const start = Math.max(0, first - OVERSCAN)
  const end = Math.min(total, (following ? total : rowAt(offset, total, offset(first) + view) + 1) + OVERSCAN)

  React.useLayoutEffect(() => {
    const el = scroller.current!
    const watch = new ResizeObserver(() => {
      setRowH(probe.current!.offsetHeight || 20)
      setView(el.clientHeight)
      setWidth(el.clientWidth)
    })
    watch.observe(el)
    watch.observe(probe.current!)
    return () => watch.disconnect()
  }, [])

  /* Wrapped rows are as tall as their words. The browser says how tall before it paints. */
  const watcher = React.useRef<ResizeObserver | null>(null)
  React.useLayoutEffect(() => {
    if (!variable) return
    const watch = new ResizeObserver((entries) => {
      const changed: [string, number][] = []
      for (const entry of entries) {
        const row = entry.target as HTMLElement
        if (row.isConnected) changed.push([row.dataset.row!, entry.borderBoxSize[0].blockSize])
      }
      setMeasured((last) => {
        const next = new Map(last.of === shape ? last.heights : [])
        let grew = last.of !== shape
        for (const [key, h] of changed)
          if (Math.abs((next.get(key) ?? rowH) - h) > 0.5) {
            next.set(key, h)
            grew = true
          }
        return grew ? { of: shape, heights: next } : last
      })
    })
    watcher.current = watch
    for (const row of scroller.current!.querySelectorAll("[data-row]")) watch.observe(row)
    return () => {
      watch.disconnect()
      watcher.current = null
    }
  }, [variable, shape, rowH])

  /* Keeps the first row in view where it is when the rows above it turn out taller. */
  const anchor = React.useRef<{ key: string; by: number } | null>(null)
  const lastTop = React.useRef(0)
  const corrected = React.useRef(measured)
  const done = React.useRef(0)

  React.useLayoutEffect(() => {
    const el = scroller.current!
    if (following) {
      el.scrollTop = el.scrollHeight
      lastTop.current = el.scrollTop
    } else if (variable && anchor.current && corrected.current !== measured) {
      const i = indexOf(anchor.current.key)
      if (i >= 0 && Math.abs(offset(i) + anchor.current.by - el.scrollTop) > 1) {
        el.scrollTop = offset(i) + anchor.current.by
        lastTop.current = el.scrollTop
      }
    }
    corrected.current = measured
    if (want && done.current !== want.n) {
      const i = indexOf(`l:${want.id}`)
      if (i >= 0) {
        done.current = want.n
        const y = offset(i)
        let away = false
        /* Near the middle, unless it is already well inside the view. */
        if (y < el.scrollTop + rowH || y > el.scrollTop + el.clientHeight - rowH * 3) {
          away = true
          anchor.current = { key: `l:${want.id}`, by: -Math.round(el.clientHeight / 3) }
          el.scrollTop = y - el.clientHeight / 3
          lastTop.current = el.scrollTop
        }
        requestAnimationFrame(() => {
          if (away) setFollow(false)
          setActive(`l:${want.id}`)
          const mark = el.querySelector<HTMLElement>('[data-slot="log-view-match"][data-current]')
          if (!mark) return
          const box = el.getBoundingClientRect()
          const its = mark.getBoundingClientRect()
          if (its.left < box.left || its.right > box.right) el.scrollLeft += its.left - box.left - box.width / 2
        })
      }
    }
    if (watcher.current) for (const row of el.querySelectorAll("[data-row]")) watcher.current.observe(row)
  })

  function hold() {
    const y = scroller.current!.scrollTop
    const i = rowAt(offset, total, y)
    anchor.current = items[i] ? { key: items[i].key, by: y - offset(i) } : null
  }

  function handleScroll() {
    const el = scroller.current
    /* A scroll can arrive late, when the page around this is already put away. */
    if (!el) return
    const y = el.scrollTop
    const atEnd = el.scrollHeight - y - el.clientHeight < 4
    /* Only a move up leaves the end: lines arriving below also leave a gap. */
    if (atEnd) setFollow(true)
    else if (y < lastTop.current - 1) setFollow(false)
    lastTop.current = y
    hold()
    /* The window moves every few rows, not on every pixel. */
    const step = rowH * 4
    setTop(Math.floor(y / step) * step)
  }

  function jump() {
    setFollow(true)
    scroller.current!.focus({ preventScroll: true })
    setActive(items[total - 1]?.key)
  }

  /* ---- the pick ---- */
  const [ownPicked, setOwnPicked] = React.useState<LogSelection | null>(defaultSelected)
  const picked = selectable ? (selected !== undefined ? selected : ownPicked) : null
  const ends = picked ? [places.get(picked.from), places.get(picked.to)].filter((i) => i !== undefined) : []
  const low = ends.length ? Math.min(...ends) : -1
  const high = ends.length ? Math.max(...ends) : -2
  const pickedCount = high - low + 1
  const pickedLines = React.useMemo(() => ordered.slice(low, high + 1), [ordered, low, high])
  const linesBetween = (selection: LogSelection) => {
    const a = places.get(selection.from)
    const b = places.get(selection.to)
    return a === undefined || b === undefined ? [] : ordered.slice(Math.min(a, b), Math.max(a, b) + 1)
  }

  function pick(next: LogSelection | null) {
    if (!selectable) return
    if (selected === undefined) setOwnPicked(next)
    onSelectedChange?.(next, next ? linesBetween(next) : [])
  }

  const has = React.useMemo(() => ({ time: lines.some((line) => line.time !== undefined), source: lines.some((line) => line.source !== undefined) }), [lines])
  const showTimes = times && has.time
  const showSources = sources && has.source
  const stamp = (line: LogLine) => (line.time === undefined ? "" : typeof line.time === "string" ? line.time : formatTime(line.time))
  const asText = (some: T[]) =>
    copyText ? copyText(some) : some.map((line) => [showTimes && stamp(line), showSources && line.source, read(line).plain].filter(Boolean).join("  ")).join("\n")

  const [said, setSaid] = React.useState("")

  async function copy(some: T[]) {
    try {
      await navigator.clipboard.writeText(asText(some))
      setSaid(words.copied(some.length))
    } catch {
      setSaid(words.copyFailed)
    }
  }

  /* ---- the cursor ---- */
  const [active, setActive] = React.useState<string>()
  const activeIndex = indexOf(active)

  function moveTo(i: number, extend: boolean) {
    const item = items[Math.max(0, Math.min(total - 1, i))]
    if (!item) return
    const el = scroller.current!
    const j = indexOf(item.key)
    setActive(item.key)
    if (extend && item.line) {
      const from = picked?.from ?? items[activeIndex]?.line?.id ?? item.line.id
      pick({ from, to: item.line.id })
    }
    if (j < total - 1) setFollow(false)
    const y = offset(j)
    const h = offset(j + 1) - y
    if (y < el.scrollTop) el.scrollTop = y
    else {
      /* Clear of the bar that floats over the bottom of a pick. */
      const under = picked || extend ? rowH + 24 : 0
      if (y + h + under > el.scrollTop + el.clientHeight) el.scrollTop = y + h + under - el.clientHeight
    }
    hold()
    if (j === total - 1) setFollow(true)
  }

  const inList = (event: React.SyntheticEvent) => scroller.current?.contains(event.target as Node)

  function handleKey(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const mod = event.metaKey || event.ctrlKey
    if (searchable && mod && event.key.toLowerCase() === "f") {
      event.preventDefault()
      search.current?.select()
      return
    }
    if (event.key === "F3" || (mod && event.key.toLowerCase() === "g" && needle)) {
      event.preventDefault()
      goToMatch(at + (event.shiftKey ? -1 : 1))
      return
    }
    if (event.target !== scroller.current) return
    const item = items[activeIndex]
    const page = Math.max(1, visible - 2)
    if (mod && event.key.toLowerCase() === "c") {
      if (window.getSelection()?.toString()) return
      const some = picked ? linesBetween(picked) : item?.line ? [item.line] : []
      if (!some.length) return
      event.preventDefault()
      void copy(some)
      return
    }
    if (mod && event.key.toLowerCase() === "a") {
      if (!selectable || !ordered.length) return
      event.preventDefault()
      pick({ from: ordered[0].id, to: ordered[ordered.length - 1].id })
      return
    }
    /* Alt and an arrow goes back a page, and Cmd with one is the browser's too. */
    if (event.altKey || (mod && event.key !== "Home" && event.key !== "End")) return
    if (event.key === "ArrowDown") moveTo(activeIndex + 1, event.shiftKey)
    else if (event.key === "ArrowUp") moveTo(activeIndex < 0 ? total - 1 : activeIndex - 1, event.shiftKey)
    else if (event.key === "PageDown") moveTo(activeIndex + page, event.shiftKey)
    else if (event.key === "PageUp") moveTo(activeIndex - page, event.shiftKey)
    else if (event.key === "Home") moveTo(0, event.shiftKey)
    else if (event.key === "End") moveTo(total - 1, event.shiftKey)
    else if (event.key === "ArrowRight" && item?.group) toggle(item.group, true)
    else if (event.key === "ArrowLeft" && item?.group) toggle(item.group, false)
    else if (event.key === "ArrowLeft" && item?.line?.group !== undefined && scroller.current!.scrollLeft === 0 && indexOf(`g:${item.line.group}`) >= 0) moveTo(indexOf(`g:${item.line.group}`), false)
    else if (event.key === "Enter" || event.key === " ") {
      if (item?.group) toggle(item.group)
      else if (item?.line) {
        const id = item.line.id
        if (event.shiftKey && picked) pick({ from: picked.from, to: id })
        else pick(picked?.from === id && picked.to === id ? null : { from: id, to: id })
      }
    } else if (event.key === "Escape" && picked) pick(null)
    else if (event.key.toLowerCase() === "n" && needle) goToMatch(at + (event.shiftKey ? -1 : 1))
    else return
    event.preventDefault()
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    onClick?.(event)
    if (event.defaultPrevented || !inList(event)) return
    const target = event.target as Element
    if (target.closest("a, button, input, select, textarea, label")) return
    const key = target.closest<HTMLElement>("[data-row]")?.dataset.row
    const item = items[indexOf(key)]
    if (!item) return
    setActive(item.key)
    if (item.group) return toggle(item.group)
    /* Dragging over the words, or a double click on one, is reading, not picking. */
    if (!event.shiftKey && (event.detail > 1 || window.getSelection()?.toString())) return
    const id = item.line.id
    if (event.shiftKey && picked) pick({ from: picked.from, to: id })
    else pick(picked?.from === id && picked.to === id ? null : { from: id, to: id })
  }

  /* ---- drawing ---- */
  const widest = React.useMemo(() => {
    let longest: T | undefined
    let size = -1
    let number = lines.length
    let source = 0
    for (const line of lines) {
      const { plain } = read(line)
      if (plain.length > size) {
        size = plain.length
        longest = line
      }
      if (line.number !== undefined && line.number > number) number = line.number
      if (line.source && line.source.length > source) source = line.source.length
    }
    return { longest, number: String(number).length, source: Math.min(source, 18), time: lines.find((line) => line.time !== undefined) }
  }, [lines])
  const numberOf = React.useMemo(() => new Map(numbers ? lines.map((line, i) => [line.id, line.number ?? i + 1]) : []), [lines, numbers])

  const rowProps = (line: T, i: number) => ({
    line,
    id: `${uid}l-${line.id}`,
    index: i,
    number: numbers ? numberOf.get(line.id) : undefined,
    time: showTimes ? stamp(line) : undefined,
    source: showSources ? (line.source ?? "") : undefined,
    level: groups?.length ? (line.group === undefined ? 1 : 2) : undefined,
    picked: (places.get(line.id) ?? -3) >= low && (places.get(line.id) ?? -3) <= high,
    active: active === `l:${line.id}`,
    cause: cause === line.id,
    wrap,
    ranges: found.byLine.get(line.id)?.ranges,
    current: needle && found.hits[at] === line.id ? at - found.byLine.get(line.id)!.first : -1,
    labels: words,
    renderStart: renderStart as RowProps["renderStart"],
    renderEnd: renderEnd as RowProps["renderEnd"],
    renderText: renderText as RowProps["renderText"],
  })

  function draw(item: Item<T>, i: number, apart?: boolean) {
    if (!item.group) return <Row key={item.key} {...rowProps(item.line, i)} top={apart ? offset(i) : undefined} />
    const { group, open } = item
    return (
      <div
        key={item.key}
        role="row"
        id={`${uid}g-${group.id}`}
        data-slot="log-view-group"
        data-row={item.key}
        data-state={group.state}
        data-open={open || undefined}
        data-active={active === item.key || undefined}
        aria-rowindex={i + 1}
        aria-level={1}
        aria-expanded={open}
        style={apart ? { position: "absolute", top: offset(i), insetInline: 0 } : undefined}
        className="flex min-h-(--row-h) w-full cursor-pointer bg-(--log-group-fill,var(--log-bg,var(--surface))) text-(--log-group-ink,var(--ink)) select-none hover:bg-(--log-hover,color-mix(in_oklab,var(--ink)_5%,var(--log-bg,var(--surface)))) group-focus-visible/log:data-active:focus-outline-inset"
      >
        <div role="gridcell" className="sticky start-0 flex w-(--view-w) shrink-0 items-center gap-2 px-(--log-pad,12px) leading-(--row-h) font-medium">
          <ChevronRightIcon play="none" className={cn("size-3.5 shrink-0 text-(--log-muted,var(--ink-2)) transition-transform duration-(--motion-fast) motion-reduce:transition-none", open && "rotate-90")} />
          {renderGroup ? (
            renderGroup(group, { open, count: item.count })
          ) : (
            <>
              {group.state && <span className="flex shrink-0">{STATE_MARK[group.state]}</span>}
              {group.state && <span className="sr-only">{words.state[group.state]}: </span>}
              <span className="min-w-0 truncate" title={group.title}>
                {group.title}
              </span>
              <span className="sr-only">, {words.lineCount(item.count)}</span>
              {group.duration !== undefined && <span className="ms-auto shrink-0 ps-2 font-normal text-(--log-muted,var(--ink-2)) tabular-nums">{group.duration}</span>}
            </>
          )}
        </div>
      </div>
    )
  }

  const rows = items.slice(start, end).map((item, i) => draw(item, start + i))
  /* The row under the cursor stays in the page when it scrolls away, so a screen reader keeps its place. */
  const apart = activeIndex >= 0 && (activeIndex < start || activeIndex >= end) ? draw(items[activeIndex], activeIndex, true) : null
  const activeItem = items[activeIndex]
  const activeId = activeItem ? (activeItem.group ? `${uid}g-${activeItem.group.id}` : `${uid}l-${activeItem.line.id}`) : undefined
  const showJump = followable && !following && height > view + rowH
  const arrived = left === null ? 0 : Math.max(0, lines.length - left)
  const bare = total === 0

  return (
    <div
      {...props}
      data-slot="log-view"
      data-wrap={wrap || undefined}
      data-following={following || undefined}
      onClick={handleClick}
      onKeyDown={handleKey}
      onMouseDown={(event) => {
        onMouseDown?.(event)
        /* Shift and click picks a range. Without this it would paint the text blue as well. */
        if (!event.defaultPrevented && event.shiftKey && inList(event) && selectable) {
          event.preventDefault()
          scroller.current!.focus({ preventScroll: true })
        }
      }}
      className={cn(
        "flex h-[var(--log-height,360px)] w-full min-w-0 flex-col overflow-hidden rounded-[var(--log-radius,var(--radius))] border border-(--log-line,var(--line)) bg-(--log-bg,var(--surface)) text-(--log-ink,var(--ink))",
        className
      )}
    >
      {(header || searchable) && (
        <div data-slot="log-view-header" className="flex min-w-0 flex-wrap items-center gap-2 border-b border-(--log-line,var(--line)) bg-(--log-head-bg,transparent) px-2 py-1.5">
          {header}
          {searchable && (
            <div data-slot="log-view-search" role="search" className="ms-auto flex min-w-0 flex-1 basis-56 items-center justify-end gap-1">
              <div className={cn(fieldWrapClasses, "h-(--control) max-w-72 items-center gap-1.5 px-2.5")}>
                <SearchIcon play="none" className="size-3.5 shrink-0 text-ink-3" />
                <input
                  ref={search}
                  type="search"
                  dir="auto"
                  value={query ?? ownQuery}
                  aria-label={words.search}
                  placeholder={words.searchPlaceholder}
                  spellCheck={false}
                  autoComplete="off"
                  className={cn(bareInputClasses, "w-full [&::-webkit-search-cancel-button]:hidden")}
                  onChange={(event) => changeQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault()
                      goToMatch(at + (event.shiftKey ? -1 : 1))
                    } else if (event.key === "Escape") {
                      event.preventDefault()
                      event.stopPropagation()
                      if (needle) changeQuery("")
                      else scroller.current?.focus()
                    }
                  }}
                />
                {needle && (
                  <span data-slot="log-view-count" role="status" className="shrink-0 text-[length:var(--fs-ui)] whitespace-nowrap text-ink-2 tabular-nums">
                    {count ? words.matches(at + 1, count) : words.noMatches}
                  </span>
                )}
              </div>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={words.previousMatch} disabled={!count} onClick={() => goToMatch(at - 1)}>
                <ChevronUpIcon />
              </Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={words.nextMatch} disabled={!count} onClick={() => goToMatch(at + 1)}>
                <ChevronDownIcon />
              </Button>
            </div>
          )}
        </div>
      )}
      <div
        className="@container/lv relative min-h-0 flex-1 font-[family-name:var(--log-font,var(--font-mono))] text-[length:var(--log-fs,calc(var(--fs-ui)_-_1.5px))] [--row-h:var(--log-row,calc(var(--fs-ui)_+_8px))]"
        style={{ "--number-w": `${widest.number}ch`, "--time-w": `${widest.time ? stamp(widest.time).length : 0}ch`, "--source-w": `${widest.source}ch`, "--view-w": width ? `${width}px` : "100%" } as React.CSSProperties}
      >
        <div ref={probe} aria-hidden className="invisible absolute h-(--row-h) w-0" />
        <div
          ref={scroller}
          dir="ltr"
          data-slot="log-view-scroll"
          role={groups?.length ? "treegrid" : "grid"}
          aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : words.log)}
          aria-labelledby={ariaLabelledBy}
          aria-rowcount={total}
          aria-multiselectable={selectable || undefined}
          aria-activedescendant={activeId}
          aria-busy={waiting || undefined}
          tabIndex={0}
          onScroll={handleScroll}
          onFocus={(event) => {
            if (event.target !== event.currentTarget || activeItem || !total) return
            /* The first key lands where the reader is looking: the pick, the end of a followed log, or the top of the view. */
            const pickedAt = picked ? indexOf(`l:${picked.from}`) : -1
            const i = pickedAt >= 0 ? pickedAt : following ? total - 1 : Math.min(total - 1, rowAt(offset, total, event.currentTarget.scrollTop + rowH - 1))
            setActive(items[i].key)
          }}
          className={cn("group/log size-full overflow-auto overscroll-contain py-1 [overflow-anchor:none]", bare ? "focus-ring-inset" : "outline-none")}
        >
          <div role="presentation" className={cn("relative min-w-full", wrap ? "w-full" : "w-max")}>
            {/* The longest line, unseen, so the scrollbar is right before that line is drawn. */}
            {!wrap && widest.longest && (
              <div aria-hidden className="invisible flex h-0 w-max gap-(--log-gap,1.25ch) overflow-y-clip px-(--log-pad,12px) whitespace-pre">
                {numbers && <span className="w-(--log-number-w,var(--number-w))" />}
                {showTimes && <span className="w-(--log-time-w,var(--time-w))" />}
                {showSources && <span className="w-(--log-source-w,var(--source-w))" />}
                {renderStart && <span>{renderStart(widest.longest)}</span>}
                <span>{read(widest.longest).plain}</span>
                {renderEnd && <span className="flex ps-2">{renderEnd(widest.longest)}</span>}
              </div>
            )}
            <div role="presentation" className="relative" style={{ height }}>
              <div role="rowgroup" className="absolute inset-x-0" style={{ top: offset(start) }}>
                {rows}
              </div>
              {apart && <div role="rowgroup">{apart}</div>}
            </div>
            {waiting && !bare && (
              <div data-slot="log-view-waiting" aria-hidden className="sticky start-0 flex h-(--row-h) w-max items-center gap-2 px-(--log-pad,12px) text-(--log-muted,var(--ink-2))">
                <Spinner role="presentation" aria-label={undefined} className="size-3" />
                {words.waiting}
              </div>
            )}
          </div>
        </div>
        {bare && (
          <div data-slot={waiting ? "log-view-waiting" : "log-view-empty"} className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 p-4 text-center font-sans text-[length:var(--fs-ui)] text-(--log-muted,var(--ink-2))">
            {waiting ? (
              <>
                <Spinner role="presentation" aria-label={undefined} />
                {words.waiting}
              </>
            ) : (
              (empty ?? words.empty)
            )}
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-wrap items-center justify-end gap-2 px-3 font-sans text-[length:var(--fs-ui)]">
          {picked && pickedCount > 0 && (
            <div
              data-slot="log-view-selection"
              role="toolbar"
              aria-label={words.picked(pickedCount)}
              className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-surface py-0.5 ps-3 pe-0.5 text-ink shadow-(--elev-pop)"
            >
              <span className="me-1 whitespace-nowrap tabular-nums">{words.picked(pickedCount)}</span>
              {selectionActions?.(pickedLines, picked)}
              <PickCopy lines={pickedLines} format={asText} label={words.copy} />
              <Button type="button" variant="ghost" size="icon-sm" aria-label={words.clear} onClick={() => {
                pick(null)
                scroller.current?.focus({ preventScroll: true })
              }}>
                <XIcon />
              </Button>
            </div>
          )}
          {showJump && (
            <Button type="button" data-slot="log-view-jump" variant="outline" size="sm" className="pointer-events-auto animate-in fade-in-0 slide-in-from-bottom-1 motion-reduce:[--tw-enter-translate-y:0]! bg-surface shadow-(--elev-pop)" onClick={jump}>
              <ArrowDownIcon />
              {words.jump}
              {arrived > 0 && <span className="text-ink-2 tabular-nums">{words.newLines(arrived)}</span>}
            </Button>
          )}
        </div>
      </div>
      {footer && (
        <div data-slot="log-view-footer" className="border-t border-(--log-line,var(--line)) bg-(--log-head-bg,transparent) px-3 py-1.5 text-[length:var(--fs-ui)] text-(--log-muted,var(--ink-2))">
          {footer}
        </div>
      )}
      <span aria-live="polite" className="sr-only">
        {said}
      </span>
    </div>
  )
}

export { LogView, parseAnsi }
export type { LogGroup, LogGroupState, LogLevel, LogLine, LogSelection, LogViewLabels, LogViewProps }
