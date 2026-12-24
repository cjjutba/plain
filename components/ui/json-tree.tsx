"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CopyIcon } from "@/components/icons/copy"
import { SearchIcon } from "@/components/icons/search"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * A JSON value as a tree: folds with counts, search, compare and copy. Only
 * the rows in view are drawn, so a few megabytes stay quick.
 *
 * Every variable has a fallback. Set them on the tree or on any box around it.
 *   size    --json-row, --json-font-size, --json-font, --json-indent,
 *           --json-padding, --json-height, --json-max-height (26rem)
 *   text    --json-ink, --json-key, --json-string, --json-number,
 *           --json-boolean, --json-null, --json-punctuation, --json-summary,
 *           --json-link (the colours fall back to --code-* first)
 *   fills   --json-hover, --json-selected-fill, --json-match-fill,
 *           --json-match-current-fill, --json-added-fill,
 *           --json-removed-fill, --json-changed-fill, --json-guide,
 *           --json-actions (behind the row buttons)
 *   marks   --json-added, --json-removed, --json-changed
 */

type JsonType = "object" | "array" | "string" | "number" | "boolean" | "null" | "other"

/* "inside" is a container that holds a difference. */
type JsonChange = "added" | "removed" | "changed" | "inside"

type JsonNode = {
  /** Where it is: `$`, `$.items[0].name`, `$["content-type"]`. */
  path: string
  /** The same as a list of keys and indexes. Empty for the root. */
  keys: (string | number)[]
  key?: string | number
  value: unknown
  type: JsonType
  /** How many keys or items an object or array has. */
  count: number
  depth: number
  /** Set when `compare` is given and this differs from it. */
  change?: JsonChange
  /** The value in `compare`, when it changed. */
  before?: unknown
}

type JsonAction = {
  id: string
  /** The words on the button, and its name when there is an icon. */
  label: string
  icon?: React.ReactNode
  /** Leave the button out on rows where this answers false. */
  show?: (node: JsonNode) => boolean
  onSelect: (node: JsonNode) => void
}

type JsonTreeLabels = {
  search: string
  matches: (at: number, total: number) => string
  noMatches: string
  previousMatch: string
  nextMatch: string
  openAll: string
  closeAll: string
  copyValue: string
  copyPath: string
  path: string
  copied: string
  notCopied: string
  keys: (count: number) => string
  items: (count: number) => string
  more: (hidden: number) => string
  less: string
  added: string
  removed: string
  changed: string
  inside: string
  was: string
  circular: string
  empty: string
  same: string
}

const english: JsonTreeLabels = {
  search: "Search keys and values",
  matches: (at, total) => `${at} of ${total}`,
  noMatches: "No matches",
  previousMatch: "Previous match",
  nextMatch: "Next match",
  openAll: "Open all",
  closeAll: "Close all",
  copyValue: "Copy value",
  copyPath: "Copy path",
  path: "Path",
  copied: "Copied",
  notCopied: "Not copied",
  keys: (count) => (count === 1 ? "1 key" : `${count} keys`),
  items: (count) => (count === 1 ? "1 item" : `${count} items`),
  more: (hidden) => `${hidden.toLocaleString("en-US")} more`,
  less: "Less",
  added: "Added",
  removed: "Removed",
  changed: "Changed",
  inside: "Has changes",
  was: "was",
  circular: "circular",
  empty: "Nothing to show.",
  same: "No differences.",
}

/* The values. JSON types first, and the few that a JavaScript object can also hold. */

function typeOf(value: unknown): JsonType {
  if (value === null) return "null"
  if (Array.isArray(value) || value instanceof Set) return "array"
  if (value instanceof Date) return "other"
  const type = typeof value
  if (type === "object") return "object"
  if (type === "string" || type === "boolean") return type
  if (type === "number") return "number"
  return "other"
}

const isContainer = (type: JsonType) => type === "object" || type === "array"

function asList(value: unknown): unknown[] {
  return value instanceof Set ? [...value] : (value as unknown[])
}

function asRecord(value: unknown): Record<string, unknown> {
  return value instanceof Map ? Object.fromEntries(value) : (value as Record<string, unknown>)
}

function plainText(value: unknown): string {
  if (typeof value === "string") return value
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? "Invalid Date" : value.toISOString()
  if (typeof value === "bigint") return `${value}n`
  if (typeof value === "function") return `ƒ ${value.name}`
  return String(value)
}

/** The value as text, for the clipboard. A string is itself, the rest is indented JSON. */
function jsonText(value: unknown): string {
  if (typeof value === "string") return value
  const above: object[] = []
  const text = JSON.stringify(
    value,
    function (this: unknown, _key, item: unknown) {
      if (typeof item === "bigint") return item.toString()
      if (typeof item !== "object" || item === null) return item
      while (above.length && above[above.length - 1] !== this) above.pop()
      if (above.includes(item)) return "[circular]"
      const next = item instanceof Map ? Object.fromEntries(item) : item instanceof Set ? [...item] : item
      above.push(next)
      return next
    },
    2
  )
  return text ?? plainText(value)
}

const identifier = /^[A-Za-z_$][\w$]*$/

function step(path: string, key: string | number) {
  if (typeof key === "number") return `${path}[${key}]`
  return identifier.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`
}

/* The entries of a container beside the ones of the value it is compared with.
   `sides` is which of the two has the entry: 1 the value, 2 the other, 3 both. */
type Entry = { key: string | number; value: unknown; before: unknown; sides: 1 | 2 | 3 }

function entries(type: JsonType, value: unknown, before: unknown, sides: 1 | 2 | 3): Entry[] {
  const list: Entry[] = []
  const has = sides !== 2
  const had = sides !== 1
  if (type === "array") {
    const a = has ? asList(value) : []
    const b = had ? asList(sides === 2 ? value : before) : []
    const length = Math.max(a.length, b.length)
    for (let i = 0; i < length; i++) {
      const at = ((i < a.length ? 1 : 0) | (i < b.length ? 2 : 0)) as 1 | 2 | 3
      list.push({ key: i, value: at === 2 ? b[i] : a[i], before: b[i], sides: at })
    }
    return list
  }
  const a = has ? asRecord(value) : {}
  const b = had ? asRecord(sides === 2 ? value : before) : {}
  for (const key of Object.keys(a)) {
    const both = had && Object.prototype.hasOwnProperty.call(b, key)
    list.push({ key, value: a[key], before: b[key], sides: both ? 3 : 1 })
  }
  if (had)
    for (const key of Object.keys(b)) {
      if (!has || !Object.prototype.hasOwnProperty.call(a, key)) list.push({ key, value: b[key], before: b[key], sides: 2 })
    }
  return list
}

type Same = (a: unknown, b: unknown) => boolean

/* Deep equality that answers each pair of containers once. */
function sameness(): Same {
  const known = new WeakMap<object, Map<unknown, boolean>>()
  const same: Same = (a, b) => {
    if (Object.is(a, b)) return true
    const type = typeOf(a)
    if (type !== typeOf(b)) return false
    if (!isContainer(type)) return type === "other" && plainText(a) === plainText(b)
    let pairs = known.get(a as object)
    if (!pairs) known.set(a as object, (pairs = new Map()))
    const seen = pairs.get(b)
    if (seen !== undefined) return seen
    pairs.set(b, true) // a value that holds itself
    const answer = entries(type, a, b, 3).every((e) => e.sides === 3 && same(e.value, e.before))
    pairs.set(b, answer)
    return answer
  }
  return same
}

type Row = JsonNode & { open: boolean; size: number; place: number; loop: boolean }

type Walk = {
  comparing: boolean
  same: Same
  changesOnly: boolean
  hideRoot: boolean
  isOpen: (path: string, depth: number, change?: JsonChange) => boolean
}

/* The rows that show, top to bottom. */
function flatten(value: unknown, compare: unknown, { comparing, same, changesOnly, hideRoot, isOpen }: Walk): Row[] {
  const rows: Row[] = []
  const above = new Set<unknown>()

  function visit(value: unknown, before: unknown, sides: 1 | 2 | 3, path: string, keys: (string | number)[], depth: number, place: number, size: number) {
    const type = typeOf(value)
    let change: JsonChange | undefined
    if (comparing) {
      if (sides === 1) change = "added"
      else if (sides === 2) change = "removed"
      else if (!same(value, before)) change = isContainer(type) && typeOf(before) === type ? "inside" : "changed"
    }
    const container = isContainer(type)
    const loop = container && above.has(value)
    /* A container that changed type has nothing of the same type to compare with. */
    const childSides = sides === 3 && typeOf(before) !== type ? 1 : sides
    const children = container && !loop ? entries(type, value, before, comparing ? childSides : 1) : []
    const hidden = hideRoot && depth < 0
    const open = hidden || (children.length > 0 && isOpen(path, depth, change))
    if (!hidden)
      rows.push({
        path,
        keys,
        key: keys[keys.length - 1],
        value,
        type,
        count: children.length,
        depth,
        change,
        before: change === "changed" ? before : undefined,
        open,
        place,
        size,
        loop,
      })
    if (!open) return
    above.add(value)
    const kept =
      changesOnly && comparing && (change === "inside" || change === undefined)
        ? children.filter((e) => e.sides !== 3 || !same(e.value, e.before))
        : children
    kept.forEach((e, i) => visit(e.value, e.before, e.sides, step(path, e.key), [...keys, e.key], depth + 1, i + 1, kept.length))
    above.delete(value)
  }

  if (value === undefined && !comparing) return rows
  if (changesOnly && comparing && same(value, compare)) return rows
  visit(value, compare, 3, "$", [], hideRoot && isContainer(typeOf(value)) ? -1 : 0, 1, 1)
  return rows
}

/** The paths of every object and array down to `depth` levels, for `expanded`: all of them to open all. */
function jsonPaths(value: unknown, depth = Infinity): string[] {
  const paths: string[] = []
  const above = new Set<unknown>()
  function visit(value: unknown, path: string, level: number) {
    const type = typeOf(value)
    if (!isContainer(type) || level >= depth || above.has(value)) return
    paths.push(path)
    above.add(value)
    for (const e of entries(type, value, undefined, 1)) visit(e.value, step(path, e.key), level + 1)
    above.delete(value)
  }
  visit(value, "$", 0)
  return paths
}

const MATCHES = 5000

type Found = { paths: string[]; parents: Set<string>; more: boolean }

/* Every key and value that holds the words, in the order of the tree, and the branches around them. */
function search(value: unknown, compare: unknown, { comparing, same, changesOnly }: Omit<Walk, "isOpen">, needle: string): Found {
  const paths: string[] = []
  const parents = new Set<string>()
  const above = new Set<unknown>()
  const trail: (string | number)[] = []
  let more = false

  function visit(value: unknown, before: unknown, sides: 1 | 2 | 3) {
    if (more) return
    const type = typeOf(value)
    const container = isContainer(type)
    const key = trail[trail.length - 1]
    const hit =
      (typeof key === "string" && key.toLowerCase().includes(needle)) ||
      (!container && plainText(value).toLowerCase().includes(needle))
    if (hit) {
      if (paths.length >= MATCHES) {
        more = true
        return
      }
      let path = "$"
      for (const k of trail) {
        parents.add(path)
        path = step(path, k)
      }
      paths.push(path)
    }
    if (!container || above.has(value)) return
    above.add(value)
    const childSides = sides === 3 && typeOf(before) !== type ? 1 : sides
    /* What the tree leaves out can't be shown, so it is not a match. */
    const skips = changesOnly && comparing && childSides === 3
    for (const e of entries(type, value, before, comparing ? childSides : 1)) {
      if (skips && e.sides === 3 && same(e.value, e.before)) continue
      trail.push(e.key)
      visit(e.value, e.before, e.sides)
      trail.pop()
    }
    above.delete(value)
  }

  if (!(changesOnly && comparing && same(value, compare))) visit(value, compare, 3)
  return { paths, parents, more }
}

/* The keys that lead to a path, so a selection from outside can be shown. */
function trailTo(value: unknown, target: string): string[] | undefined {
  const above = new Set<unknown>()
  function visit(value: unknown, path: string): string[] | undefined {
    if (path === target) return []
    const type = typeOf(value)
    if (!isContainer(type) || above.has(value)) return
    above.add(value)
    for (const e of entries(type, value, undefined, 1)) {
      const next = step(path, e.key)
      if (!target.startsWith(next) || (target.length > next.length && !".[".includes(target[next.length]))) continue
      const rest = visit(e.value, next)
      if (rest) return [path, ...rest]
    }
  }
  return visit(value, "$")
}

const isoDate = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2}))?$/
const httpLink = /^https?:\/\/[^\s]+$/i
/* UTC, so the server and the browser draw the same words. */
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })
const moment = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "medium", timeZone: "UTC" })

function readDate(text: string) {
  if (text.length > 35 || !isoDate.test(text)) return ""
  const date = new Date(text)
  if (Number.isNaN(date.getTime())) return ""
  return text.length === 10 ? day.format(date) : `${moment.format(date)} UTC`
}

/* The words with what was searched for marked. */
function marked(text: string, needle: string): React.ReactNode {
  if (!needle) return text
  const low = text.toLowerCase()
  const parts: React.ReactNode[] = []
  let from = 0
  for (let at = low.indexOf(needle); at >= 0 && parts.length < 40; at = low.indexOf(needle, from)) {
    parts.push(
      text.slice(from, at),
      <mark key={at} className="rounded-[2px] bg-(--json-match-fill,color-mix(in_srgb,var(--warn)_30%,transparent)) text-inherit">
        {text.slice(at, at + needle.length)}
      </mark>
    )
    from = at + needle.length
  }
  parts.push(text.slice(from))
  return parts
}

/* A long string cut short, around the match when the match is further on. */
function shorten(text: string, max: number, needle: string) {
  const flat = text.length > max ? text.slice(0, max) : text
  const at = needle ? text.toLowerCase().indexOf(needle) : -1
  if (at < 0 || at + needle.length <= flat.length) return flat.replace(/\n/g, "↵") + (text.length > max ? "…" : "")
  const from = Math.max(0, at - Math.floor(max / 3))
  return `…${text.slice(from, from + max).replace(/\n/g, "↵")}${from + max < text.length ? "…" : ""}`
}

const colors: Record<JsonType, string> = {
  string: "text-(--json-string,var(--code-string,var(--json-ink,var(--ink))))",
  number: "text-(--json-number,var(--code-number,var(--json-ink,var(--ink))))",
  boolean: "text-(--json-boolean,var(--code-keyword,var(--json-ink,var(--ink))))",
  null: "text-(--json-null,var(--code-comment,var(--ink-2))) italic",
  other: "text-(--json-null,var(--ink-2)) italic",
  object: "",
  array: "",
}
const punctuation = "text-(--json-punctuation,var(--code-punctuation,var(--ink-3)))"

/* What an old value looks like beside the new one. */
function preview(value: unknown, words: JsonTreeLabels) {
  const type = typeOf(value)
  if (type === "object") return `{…} ${words.keys(Object.keys(asRecord(value)).length)}`
  if (type === "array") return `[…] ${words.items(asList(value).length)}`
  const text = plainText(value)
  const cut = text.length > 40 ? `${text.slice(0, 40)}…` : text
  return type === "string" ? `"${cut}"` : cut
}

type Copied = { path: string; what: "value" | "path"; ok: boolean }

const changeFill: Record<JsonChange, string> = {
  added: "bg-(--json-added-fill,color-mix(in_srgb,var(--ok)_14%,transparent))",
  removed: "bg-(--json-removed-fill,color-mix(in_srgb,var(--danger)_13%,transparent))",
  changed: "bg-(--json-changed-fill,color-mix(in_srgb,var(--warn)_14%,transparent))",
  inside: "",
}
const changeSign: Record<JsonChange, [string, string]> = {
  added: ["+", "text-(--json-added,var(--ok-ink))"],
  removed: ["−", "text-(--json-removed,var(--danger-ink))"],
  changed: ["~", "text-(--json-changed,var(--warn-ink))"],
  inside: ["•", "text-(--json-changed,var(--warn-ink))"],
}

const rowButton =
  "relative inline-flex h-[calc(var(--jt-row)_-_4px)] shrink-0 items-center gap-1 rounded-md px-1.5 font-sans text-[11.5px] text-ink-2 hover:bg-hover hover:text-ink focus-ring-inset pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1 pointer-coarse:after:inset-x-0 [&_svg]:size-3.5"

type RowProps = {
  row: Row
  index: number
  top: number | string
  height?: number
  selected: boolean
  active: boolean
  current: boolean
  expanded: boolean
  needle: string
  maxString: number
  comparing: boolean
  guides: number
  copy: boolean
  copied?: Copied
  actions?: JsonAction[]
  renderValue?: (node: JsonNode, value: React.ReactNode) => React.ReactNode
  renderEnd?: (node: JsonNode) => React.ReactNode
  words: JsonTreeLabels
}

/* Kept while its own props stay the same, so scrolling and arrow keys draw the few rows that changed. */
const TreeRow = React.memo(function TreeRow({
  row,
  index,
  top,
  height,
  selected,
  active,
  current,
  expanded,
  needle,
  maxString,
  comparing,
  guides,
  copy,
  copied,
  actions,
  renderValue,
  renderEnd,
  words,
}: RowProps) {
  const { type, value, change, depth, count } = row
  const container = isContainer(type)
  const branch = container && count > 0
  const text = type === "string" ? (value as string) : ""
  const long = type === "string" && (text.length > maxString || text.includes("\n"))
  const link = type === "string" && text.length <= 2048 && httpLink.test(text)
  const date = type === "string" ? readDate(text) : ""
  const tab = active ? 0 : -1

  let shown: React.ReactNode
  if (container) {
    const [start, end] = type === "array" ? ["[", "]"] : ["{", "}"]
    shown = (
      <span data-slot="json-tree-summary" className="whitespace-pre">
        <span className={punctuation}>{branch ? (row.open ? start : `${start}…${end}`) : `${start}${end}`}</span>
        {row.loop ? (
          <span className="ms-2 text-(--json-summary,var(--ink-2)) italic">{words.circular}</span>
        ) : (
          branch && <span className="ms-2 text-(--json-summary,var(--ink-2))">{type === "array" ? words.items(count) : words.keys(count)}</span>
        )}
      </span>
    )
  } else if (type === "string") {
    const inner = expanded ? marked(text.slice(0, 100_000), needle) : marked(shorten(text, maxString, needle), needle)
    shown = (
      <>
        <span className={punctuation}>&quot;</span>
        {link ? (
          <a
            href={text}
            target="_blank"
            rel="noreferrer noopener"
            tabIndex={tab}
            className="rounded-sm text-(--json-link,var(--json-string,var(--ink))) underline decoration-ink-3 underline-offset-3 hover:decoration-current focus-ring"
          >
            {inner}
          </a>
        ) : (
          inner
        )}
        <span className={punctuation}>&quot;</span>
      </>
    )
  } else shown = marked(plainText(value), needle)

  const extra = actions?.filter((action) => action.show?.(row) ?? true)
  const mine = copied?.path === row.path ? copied : undefined

  return (
    <div
      role="treeitem"
      data-slot="json-tree-row"
      data-index={index}
      data-type={type}
      data-change={change}
      data-current={current || undefined}
      aria-level={depth + 1}
      aria-posinset={row.place}
      aria-setsize={row.size}
      aria-expanded={branch ? row.open : undefined}
      aria-selected={selected}
      tabIndex={tab}
      style={{ top, height, paddingInlineStart: `calc(var(--jt-pad) + ${Math.min(depth, 16)} * var(--jt-indent))` }}
      className={cn(
        "group/row absolute inset-x-0 flex h-(--jt-row) cursor-default items-start gap-1 pe-2 leading-(--jt-row) focus-ring-inset",
        change && changeFill[change],
        current && "bg-(--json-match-current-fill,color-mix(in_srgb,var(--warn)_22%,transparent))",
        selected ? "bg-(--json-selected-fill,var(--fill))" : !change && !current && "hover:bg-(--json-hover,var(--hover))"
      )}
    >
      {/* One quiet line under each branch above. */}
      {Array.from({ length: Math.min(guides, 16) }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-(--json-guide,var(--line))"
          style={{ insetInlineStart: `calc(var(--jt-pad) + ${i} * var(--jt-indent) + 7px)` }}
        />
      ))}
      {comparing && (
        <span aria-hidden className={cn("absolute start-1 top-0 font-semibold", change && changeSign[change][1])}>
          {change && changeSign[change][0]}
        </span>
      )}
      <span
        aria-hidden
        data-slot="json-tree-toggle"
        data-act={branch ? "toggle" : undefined}
        className="grid h-(--jt-row) w-3.5 shrink-0 place-items-center text-ink-3"
      >
        {branch && (
          <ChevronRightIcon
            play="none"
            className={cn("size-3.5 transition-[rotate] duration-(--motion-fast) ease-plain motion-reduce:transition-none", row.open && "rotate-90")}
          />
        )}
      </span>
      {change && <span className="sr-only">{words[change]}: </span>}
      {row.key !== undefined && (
        <span data-slot="json-tree-key" className="max-w-[45%] shrink-0 truncate whitespace-pre">
          <span className={typeof row.key === "number" ? "text-ink-3" : "text-(--json-key,var(--code-name,var(--ink-2)))"}>
            {typeof row.key === "number" ? row.key : marked(row.key, needle)}
          </span>
          <span className={punctuation}>:</span>
        </span>
      )}
      <span
        data-slot="json-tree-value"
        className={cn(
          "min-w-0",
          expanded
            ? "h-[calc(100%_-_var(--jt-row))] flex-1 overflow-auto overscroll-contain pt-[calc(var(--jt-row)_*_0.125)] leading-[calc(var(--jt-row)_*_0.75)] break-words whitespace-pre-wrap"
            : "truncate whitespace-pre",
          row.key !== undefined && "ms-1",
          change === "removed" && "line-through decoration-1",
          colors[type]
        )}
        title={!expanded && type === "string" && text.length > 24 ? text.slice(0, 500) : undefined}
      >
        {change === "changed" && (
          <>
            <span className="sr-only">{words.was} </span>
            <del className="text-ink-2 decoration-1">{preview(row.before, words)}</del>
            <span aria-hidden className={punctuation}>
              {" → "}
            </span>
          </>
        )}
        {renderValue ? renderValue(row, shown) : shown}
        {date && (
          <span data-slot="json-tree-date" className="ms-2 text-(--json-summary,var(--ink-2))">
            {date}
          </span>
        )}
      </span>
      {/* What stays at the end of the row. The buttons that come and go sit before it, so they never cover it. */}
      <span className={cn("flex h-(--jt-row) shrink-0 items-center gap-1", expanded ? "absolute end-2 bottom-0" : "relative ms-auto")}>
        {(long || expanded) && (
          <button type="button" data-slot="json-tree-more" data-act="more" tabIndex={tab} aria-expanded={expanded} className={rowButton}>
            {expanded ? words.less : words.more(text.length > maxString ? text.length - maxString : text.length)}
          </button>
        )}
        {renderEnd && (
          <span data-slot="json-tree-end" className="flex items-center font-sans">
            {renderEnd(row)}
          </span>
        )}
        {(copy || extra?.length) && (active || mine) ? (
          <Actions copy={copy} extra={extra} copied={mine} tab={tab} words={words} />
        ) : copy || extra?.length ? (
          /* Under the pointer only. The row that has Tab keeps them for good, above. */
          <Actions copy={copy} extra={extra} tab={-1} words={words} hover />
        ) : null}
      </span>
    </div>
  )
})

function Actions({ copy, extra, copied, tab, words, hover }: { copy: boolean; extra?: JsonAction[]; copied?: Copied; tab: number; words: JsonTreeLabels; hover?: boolean }) {
  return (
    <span
      data-slot="json-tree-actions"
      className={cn(
        "absolute end-full top-px z-10 h-[calc(var(--jt-row)_-_2px)] items-center gap-px rounded-md border border-line bg-(--json-actions,var(--surface)) px-px font-sans leading-none select-none",
        hover
          ? "hidden [@media(hover:hover)]:group-hover/row:flex"
          : copied
            ? "flex"
            : "hidden group-focus-within/row:flex group-aria-selected/row:flex [@media(hover:hover)]:group-hover/row:flex"
      )}
    >
      {extra?.map((action) => (
        <button
          key={action.id}
          type="button"
          data-act={`action:${action.id}`}
          tabIndex={tab}
          aria-label={action.icon ? action.label : undefined}
          title={action.icon ? action.label : undefined}
          className={rowButton}
        >
          {action.icon ?? action.label}
        </button>
      ))}
      {copy && (
        <>
          <button type="button" data-act="copy-value" tabIndex={tab} aria-label={words.copyValue} title={words.copyValue} className={rowButton}>
            {copied?.what === "value" ? <CheckIcon play="mount" className={copied.ok ? "text-ok-ink" : "text-danger-ink"} /> : <CopyIcon />}
          </button>
          <button type="button" data-act="copy-path" tabIndex={tab} aria-label={words.copyPath} title={words.copyPath} className={rowButton}>
            {copied?.what === "path" ? <CheckIcon play="mount" className={copied.ok ? "text-ok-ink" : "text-danger-ink"} /> : words.path}
          </button>
        </>
      )}
    </span>
  )
}

type OpenState = { depth: number; set: Map<string, boolean> }

const FIRST_PAINT = 40
const OVERSCAN = 8
/* The text of an opened string takes this many rows at most. */
const TALL = 10

function JsonTree({
  className,
  value,
  compare,
  changesOnly = false,
  defaultOpen = 1,
  expanded,
  onExpandedChange,
  hideRoot = false,
  selected,
  defaultSelected,
  onSelectedChange,
  onActivate,
  search: searchable = false,
  query,
  defaultQuery = "",
  onQueryChange,
  maxString = 90,
  copy = true,
  formatPath,
  actions,
  renderValue,
  renderEnd,
  bar,
  empty,
  label = "JSON",
  labels,
  onClick,
  onKeyDown,
  onFocus,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value: unknown
  /** The value to compare with, the older one. Rows that differ are marked. */
  compare?: unknown
  /** With `compare`, leave out everything that is the same. */
  changesOnly?: boolean
  /** How many levels start open, or true for all. */
  defaultOpen?: number | boolean
  /** The open paths, when you control them. */
  expanded?: string[]
  onExpandedChange?: (paths: string[]) => void
  /** Show the keys of the value with no row around them. */
  hideRoot?: boolean
  selected?: string | null
  defaultSelected?: string
  onSelectedChange?: (path: string, node: JsonNode) => void
  /** A click or Enter on a row, every time. */
  onActivate?: (node: JsonNode) => void
  /** Show the search field. */
  search?: boolean
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  /** Strings longer than this are cut short with a button for the rest. */
  maxString?: number
  /** Buttons and keys that copy a value or its path. */
  copy?: boolean
  /** The text "Copy path" puts on the clipboard. */
  formatPath?: (node: JsonNode) => string
  /** Your own buttons on a row, such as "Filter". */
  actions?: JsonAction[]
  renderValue?: (node: JsonNode, value: React.ReactNode) => React.ReactNode
  renderEnd?: (node: JsonNode) => React.ReactNode
  /** Your own controls in the bar above the tree. */
  bar?: React.ReactNode
  empty?: React.ReactNode
  /** What the tree is called. */
  label?: string
  labels?: Partial<JsonTreeLabels>
}) {
  const words = React.useMemo(() => ({ ...english, ...labels }), [labels])
  const comparing = compare !== undefined
  const same = React.useMemo(() => (void value, void compare, sameness()), [value, compare])

  const [innerQuery, setInnerQuery] = React.useState(defaultQuery)
  const typed = query ?? innerQuery
  const needle = React.useDeferredValue(typed).trim().toLowerCase()
  const walk = React.useMemo(() => ({ comparing, same, changesOnly, hideRoot }), [comparing, same, changesOnly, hideRoot])
  const found = React.useMemo(() => (needle ? search(value, compare, walk, needle) : undefined), [value, compare, walk, needle])

  const start = defaultOpen === true ? Infinity : defaultOpen === false ? 0 : defaultOpen
  const [own, setOwn] = React.useState<OpenState>({ depth: start, set: new Map() })
  const controlled = React.useMemo(() => expanded && new Set(expanded), [expanded])
  /* Branches opened or closed by hand while a search holds them open. */
  const [during, setDuring] = React.useState<{ needle: string; set: Map<string, boolean> }>({ needle: "", set: new Map() })
  const held = during.needle === needle ? during.set : undefined

  const isOpen = React.useCallback(
    (path: string, depth: number, change?: JsonChange) => {
      if (found) {
        const hand = held?.get(path)
        if (hand !== undefined) return hand
        if (found.parents.has(path)) return true
      }
      if (controlled) return controlled.has(path)
      const hand = own.set.get(path)
      if (hand !== undefined) return hand
      /* With a comparison the way to every difference is open. */
      if (change === "inside" && own.depth > 0) return true
      return depth < own.depth
    },
    [found, held, controlled, own]
  )

  const rows = React.useMemo(() => flatten(value, compare, { ...walk, isOpen }), [value, compare, walk, isOpen])

  const [innerSelected, setInnerSelected] = React.useState(defaultSelected)
  const chosen = selected === undefined ? innerSelected : (selected ?? undefined)
  const [activePath, setActive] = React.useState(chosen)
  const [long, setLong] = React.useState<ReadonlySet<string>>(() => new Set())
  const [copied, setCopied] = React.useState<Copied>()
  const [match, setMatch] = React.useState({ needle: "", at: 0 })
  const matchAt = found && found.paths.length ? (match.needle === needle ? Math.min(match.at, found.paths.length - 1) : 0) : -1
  const currentPath = matchAt < 0 ? undefined : found!.paths[matchAt]

  const viewport = React.useRef<HTMLDivElement>(null)
  const probe = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState({ row: 24, view: 0, width: 600 })
  const [scroll, setScroll] = React.useState(0)

  React.useEffect(() => {
    const view = viewport.current
    const mark = probe.current
    if (!view || !mark) return
    const watch = new ResizeObserver(() => {
      const row = mark.offsetHeight || 24
      const { clientHeight: height, clientWidth: width } = view
      setSize((was) => (was.row === row && was.view === height && was.width === width ? was : { row, view: height, width }))
    })
    watch.observe(view)
    watch.observe(mark)
    return () => watch.disconnect()
  }, [])

  /* The rows that are taller than one, and how much taller, in order. */
  const tall = React.useMemo(() => {
    if (!long.size) return []
    /* A guess at the letters on a line. The box scrolls, so a wrong guess only leaves a little room. */
    const perLine = Math.max(16, Math.floor((size.width - 160) / 7.5))
    let added = 0
    const list: { index: number; height: number; added: number }[] = []
    rows.forEach((row, index) => {
      if (!long.has(row.path) || typeof row.value !== "string") return
      const lines = row.value.slice(0, 2000).split("\n").reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / perLine)), 0)
      /* The text, and a line under it for the buttons. */
      const height = Math.min(TALL, Math.ceil(Math.max(1, lines) * 0.75 + 0.25)) * size.row + size.row
      added += height - size.row
      list.push({ index, height, added })
    })
    return list
  }, [rows, long, size.row, size.width])

  const topOf = (index: number) => {
    let added = 0
    for (const item of tall) {
      if (item.index >= index) break
      added = item.added
    }
    return index * size.row + added
  }
  const heightOf = (index: number) => tall.find((item) => item.index === index)?.height ?? size.row
  const indexAt = (y: number) => {
    let added = 0
    for (const item of tall) {
      const top = item.index * size.row + added
      if (y < top) break
      if (y < top + item.height) return item.index
      added = item.added
    }
    return Math.floor((y - added) / size.row)
  }
  const total = topOf(rows.length)

  const activeIndex = React.useMemo(() => {
    const at = activePath === undefined ? -1 : rows.findIndex((row) => row.path === activePath)
    return at < 0 ? 0 : at
  }, [rows, activePath])

  const first = size.view ? Math.max(0, indexAt(scroll) - OVERSCAN) : 0
  const last = Math.min(rows.length, size.view ? indexAt(scroll + size.view) + 1 + OVERSCAN : FIRST_PAINT)
  const drawn: number[] = []
  /* The row with Tab is always there, so scrolling never drops the focus. */
  if (rows.length && activeIndex < first) drawn.push(activeIndex)
  for (let i = first; i < last; i++) drawn.push(i)
  if (rows.length && activeIndex >= last) drawn.push(activeIndex)

  /* A new match is scrolled to, once it has been found and opened. */
  const wanted = React.useRef<{ path: string; focus: boolean; center?: boolean }>(null)
  /* For a jump to the row that already has Tab, which alone would draw nothing again. */
  const [, redraw] = React.useReducer((n: number) => n + 1, 0)
  React.useLayoutEffect(() => {
    if (currentPath !== undefined) wanted.current = { path: currentPath, focus: false, center: true }
  }, [currentPath, needle])
  /* And it is the row Tab goes to. */
  const [lastMatch, setLastMatch] = React.useState(currentPath)
  if (lastMatch !== currentPath) {
    setLastMatch(currentPath)
    if (currentPath !== undefined) setActive(currentPath)
  }

  /* A selection that comes from outside opens the branches around it. */
  const [seen, setSeen] = React.useState<{ selected?: string | null }>({})
  if (seen.selected !== selected) {
    setSeen({ selected })
    if (selected) {
      setActive(selected)
      const trail = expanded === undefined ? trailTo(value, selected) : undefined
      if (trail?.some((path, depth) => !(own.set.get(path) ?? depth - (hideRoot ? 1 : 0) < own.depth)))
        setOwn({ depth: own.depth, set: new Map([...own.set, ...trail.map((path) => [path, true] as const)]) })
    }
  }
  React.useLayoutEffect(() => {
    if (selected) wanted.current = { path: selected, focus: false }
  }, [selected])

  /* What to do once the rows are there: scroll to one, and maybe focus it. */
  React.useLayoutEffect(() => {
    const want = wanted.current
    const view = viewport.current
    if (!want || !view) return
    const index = rows.findIndex((row) => row.path === want.path)
    if (index < 0) return
    wanted.current = null
    const top = topOf(index)
    /* The box has a little room above and below the rows, which a row at either end keeps. */
    const bottom = top + heightOf(index) + 2 * parseFloat(getComputedStyle(view).paddingTop)
    const out = top < view.scrollTop || bottom > view.scrollTop + view.clientHeight
    if (want.center && out) view.scrollTop = top - view.clientHeight / 2
    else if (top < view.scrollTop) view.scrollTop = top
    else if (out) view.scrollTop = bottom - view.clientHeight
    if (want.focus) view.querySelector<HTMLElement>(`[data-index="${index}"]`)?.focus({ preventScroll: true })
  })

  function nodeOf(row: Row): JsonNode {
    const { path, keys, key, value, type, count, depth, change, before } = row
    return { path, keys, key, value, type, count, depth, change, before }
  }

  function setOpenState(next: OpenState) {
    setOwn(next)
    if (!onExpandedChange) return
    /* Only the branches that show are worth reporting. */
    const open = flatten(value, compare, {
      ...walk,
      isOpen: (path, depth, change) => next.set.get(path) ?? ((change === "inside" && next.depth > 0) || depth < next.depth),
    })
      .filter((row) => row.open)
      .map((row) => row.path)
    onExpandedChange(hideRoot ? ["$", ...open] : open)
  }

  function toggle(row: Row, open = !row.open, deep = false) {
    if (!row.count || (!deep && open === row.open)) return
    const below = deep ? jsonPaths(row.value).map((path) => row.path + path.slice(1)) : [row.path]
    setActive(row.path)
    if (found) setDuring({ needle, set: new Map([...(held ?? []), ...below.map((path) => [path, open] as const)]) })
    else if (controlled) {
      const next = new Set(controlled)
      for (const path of below) if (open) next.add(path)
      else next.delete(path)
      onExpandedChange?.([...next])
    } else setOpenState({ depth: own.depth, set: new Map([...own.set, ...below.map((path) => [path, open] as const)]) })
  }

  function all(open: boolean) {
    setDuring({ needle, set: open || !found ? new Map() : new Map([...found.parents].map((path) => [path, false])) })
    if (controlled) return onExpandedChange?.(open ? jsonPaths(value) : ["$"])
    /* Closed all still shows the first level: a lone root row says nothing. */
    setOpenState({ depth: open ? Infinity : hideRoot ? 0 : 1, set: new Map() })
  }

  function select(row: Row) {
    setActive(row.path)
    if (row.path !== chosen) {
      if (selected === undefined) setInnerSelected(row.path)
      onSelectedChange?.(row.path, nodeOf(row))
    }
    onActivate?.(nodeOf(row))
  }

  /* A string that does not fit: long, or cut by the width, as on a phone. */
  function cut(row: Row, element: Element) {
    if (typeof row.value !== "string") return false
    if (long.has(row.path) || row.value.length > maxString || row.value.includes("\n")) return true
    const value = element.closest('[data-slot="json-tree-row"]')?.querySelector('[data-slot="json-tree-value"]')
    return !!value && value.scrollWidth > value.clientWidth
  }

  function more(row: Row) {
    setActive(row.path)
    setLong((was) => {
      const next = new Set(was)
      if (!next.delete(row.path)) next.add(row.path)
      return next
    })
  }

  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  async function copyOf(row: Row, what: "value" | "path") {
    let ok = true
    try {
      await navigator.clipboard.writeText(what === "value" ? jsonText(row.value) : (formatPath?.(nodeOf(row)) ?? row.path))
    } catch {
      ok = false
    }
    setCopied({ path: row.path, what, ok })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(undefined), 1600)
  }

  function move(index: number) {
    const row = rows[Math.max(0, Math.min(rows.length - 1, index))]
    if (!row) return
    setActive(row.path)
    wanted.current = { path: row.path, focus: true }
    redraw()
  }

  function go(by: number) {
    if (!found?.paths.length) return
    const at = (matchAt + by + found.paths.length) % found.paths.length
    setMatch({ needle, at })
    const path = found.paths[at]
    /* A branch closed by hand opens again for the match inside it. */
    if (held?.size && !rows.some((row) => row.path === path)) setDuring({ needle, set: new Map() })
    wanted.current = { path, focus: false, center: true }
    setActive(path)
  }

  function type(next: string) {
    setInnerQuery(next)
    onQueryChange?.(next)
  }

  const rowOf = (target: EventTarget) => {
    const element = (target as Element).closest<HTMLElement>('[data-slot="json-tree-row"]')
    return element && viewport.current?.contains(element) ? rows[Number(element.dataset.index)] : undefined
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    onClick?.(event)
    const row = rowOf(event.target)
    if (event.defaultPrevented || !row) return
    const target = event.target as Element
    const act = target.closest<HTMLElement>("[data-act]")?.dataset.act
    if (act === "toggle") return toggle(row, !row.open, event.altKey)
    if (act === "more") return more(row)
    if (act === "copy-value") return void copyOf(row, "value")
    if (act === "copy-path") return void copyOf(row, "path")
    if (act?.startsWith("action:")) {
      setActive(row.path)
      return actions?.find((action) => action.id === act.slice(7))?.onSelect(nodeOf(row))
    }
    /* A link, or a control of yours. Or text that was just dragged over. */
    if (target.closest("a,button,input,select,textarea") || String(window.getSelection() ?? "")) return
    select(row)
    if (row.count) toggle(row, !row.open, event.altKey)
    /* A finger has no pointer to rest on a cut value, so a tap shows it. */
    else if (window.matchMedia("(pointer: coarse)").matches && cut(row, target)) more(row)
  }

  function handleKey(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const target = event.target as HTMLElement
    const mod = event.metaKey || event.ctrlKey
    if (searchable && mod && event.key.toLowerCase() === "f") {
      event.preventDefault()
      const input = event.currentTarget.querySelector<HTMLInputElement>('[data-slot="json-tree-search"] input')
      input?.focus()
      input?.select()
      return
    }
    const row = rowOf(target)
    if (!row) return
    const index = rows.indexOf(row)
    if (mod && event.key.toLowerCase() === "c" && copy && !String(window.getSelection() ?? "")) {
      event.preventDefault()
      return void copyOf(row, event.shiftKey ? "path" : "value")
    }
    /* Keys on a button or a link inside a row are its own, apart from Escape back to the row. */
    if (target.dataset.slot !== "json-tree-row") {
      if (event.key === "Escape") {
        event.preventDefault()
        move(index)
      }
      return
    }
    if (mod || event.altKey) {
      if (mod && event.key === "Home") move(0)
      else if (mod && event.key === "End") move(rows.length - 1)
      else return
      event.preventDefault()
      return
    }
    const page = Math.max(1, Math.floor((size.view || 240) / size.row) - 1)
    const key = event.key
    if (key === "ArrowDown") move(index + 1)
    else if (key === "ArrowUp") move(index - 1)
    else if (key === "Home") move(0)
    else if (key === "End") move(rows.length - 1)
    else if (key === "PageDown") move(index + page)
    else if (key === "PageUp") move(index - page)
    else if (key === "ArrowRight") {
      if (row.count && !row.open) toggle(row, true)
      else if (row.count) move(index + 1)
    } else if (key === "ArrowLeft") {
      if (row.open) toggle(row, false)
      else {
        for (let i = index - 1; i >= 0; i--)
          if (rows[i].depth < row.depth) {
            move(i)
            break
          }
      }
    } else if (key === "Enter" || key === " ") {
      select(row)
      if (row.count) toggle(row)
      else if (cut(row, target)) more(row)
    } else if (key === "*") toggle(row, true, true)
    else if (key.length === 1) {
      const letter = key.toLowerCase()
      for (let n = 1; n < rows.length; n++) {
        const i = (index + n) % rows.length
        if (String(rows[i].key ?? "").toLowerCase().startsWith(letter)) {
          move(i)
          break
        }
      }
    } else return
    event.preventDefault()
  }

  const count = !needle ? "" : !found?.paths.length ? words.noMatches : words.matches(matchAt + 1, found.paths.length) + (found.more ? "+" : "")
  const guideBase = hideRoot ? 0 : 1

  return (
    <div
      {...props}
      data-slot="json-tree"
      onClick={handleClick}
      onKeyDown={handleKey}
      onFocus={(event) => {
        onFocus?.(event)
        const row = rowOf(event.target)
        if (row) setActive(row.path)
      }}
      className={cn(
        "flex w-full min-w-0 flex-col text-(--json-ink,var(--ink))",
        "[--jt-indent:var(--json-indent,14px)] [--jt-pad:var(--json-padding,14px)] [--jt-row:var(--json-row,calc(var(--fs-ui)_+_11px))] pointer-coarse:[--jt-row:var(--json-row,calc(var(--fs-ui)_+_19px))]",
        className
      )}
    >
      {(searchable || bar) && (
        <div data-slot="json-tree-bar" className="flex flex-wrap items-center gap-x-1 gap-y-1.5 border-b border-line p-1.5">
          {searchable && (
            <div data-slot="json-tree-search" role="search" className={cn(fieldWrapClasses, "h-(--control) min-w-44 flex-1 items-center gap-1.5 ps-2.5 pe-0.5")}>
              <SearchIcon aria-hidden className="size-3.5 shrink-0 text-ink-3" />
              <input
                type="text"
                value={typed}
                spellCheck={false}
                autoComplete="off"
                aria-label={words.search}
                placeholder={words.search}
                onChange={(event) => type(event.target.value)}
                onKeyDown={(event) => {
                  if (event.nativeEvent.isComposing) return
                  if (event.key === "Enter") go(event.shiftKey ? -1 : 1)
                  else if (event.key === "Escape" && typed) type("")
                  else if (event.key === "ArrowDown") move(currentPath === undefined ? activeIndex : rows.findIndex((row) => row.path === currentPath))
                  else return
                  event.preventDefault()
                  event.stopPropagation()
                }}
                className={cn(bareInputClasses, "h-full")}
              />
              {needle && (
                <>
                  <span aria-live="polite" data-slot="json-tree-count" className="shrink-0 text-[12px] whitespace-nowrap text-ink-2 tabular-nums">
                    {count}
                  </span>
                  <Button type="button" variant="ghost" size="icon-xs" aria-label={words.previousMatch} onClick={() => go(-1)}>
                    <ChevronUpIcon />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-xs" aria-label={words.nextMatch} onClick={() => go(1)}>
                    <ChevronDownIcon />
                  </Button>
                </>
              )}
            </div>
          )}
          {bar}
          <div className="ms-auto flex shrink-0 items-center">
            <Button type="button" variant="ghost" size="xs" onClick={() => all(true)}>
              {words.openAll}
            </Button>
            <Button type="button" variant="ghost" size="xs" onClick={() => all(false)}>
              {words.closeAll}
            </Button>
          </div>
        </div>
      )}
      <div
        ref={viewport}
        dir="ltr"
        data-slot="json-tree-view"
        onScroll={(event) => setScroll(event.currentTarget.scrollTop)}
        className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto py-1 text-start font-(family-name:--json-font,var(--font-mono)) text-[length:var(--json-font-size,calc(var(--fs-ui)_-_1.5px))] [height:var(--json-height,auto)] [max-height:var(--json-max-height,26rem)]"
      >
        <div ref={probe} aria-hidden className="pointer-events-none invisible absolute h-(--jt-row) w-0" />
        {rows.length ? (
          <div role="tree" aria-label={label} className="relative" style={size.view ? { height: total } : { height: `calc(${rows.length} * var(--jt-row))` }}>
            {drawn.map((index) => {
              const row = rows[index]
              /* Before the first measure the rows are placed by the variable, so a dense tree is right at once. */
              const top = size.view ? topOf(index) : `calc(${index} * var(--jt-row))`
              return (
                <TreeRow
                  key={row.path}
                  row={row}
                  index={index}
                  top={top}
                  height={long.has(row.path) ? heightOf(index) : undefined}
                  selected={chosen === row.path}
                  active={index === activeIndex}
                  current={currentPath === row.path}
                  expanded={long.has(row.path)}
                  needle={needle}
                  maxString={maxString}
                  comparing={comparing}
                  guides={Math.max(0, row.depth + 1 - guideBase)}
                  copy={copy}
                  copied={copied?.path === row.path ? copied : undefined}
                  actions={actions}
                  renderValue={renderValue}
                  renderEnd={renderEnd}
                  words={words}
                />
              )
            })}
          </div>
        ) : (
          <div data-slot="json-tree-empty" className="px-(--jt-pad) py-3 font-sans text-[length:var(--fs-ui)] text-ink-2">
            {empty ?? (changesOnly && comparing ? words.same : words.empty)}
          </div>
        )}
      </div>
      <span role="status" className="sr-only">
        {copied ? (copied.ok ? words.copied : words.notCopied) : ""}
      </span>
    </div>
  )
}

export { JsonTree, jsonPaths, jsonText, type JsonAction, type JsonNode, type JsonTreeLabels, type JsonChange, type JsonType }
