"use client"

import * as React from "react"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { CopyIcon } from "@/components/icons/copy"
import { ExpandIcon } from "@/components/icons/expand"
import { UndoIcon } from "@/components/icons/undo"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "@/components/ui/context-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"

/*
 * A grid of typed cells that are edited in place. It draws only the rows in
 * view, and never sorts, filters or saves: the app does, through callbacks.
 *
 * Sizes: --grid-row (a row, --row), --grid-head (the header, --grid-row),
 * --grid-max-height (32rem), --grid-font (--fs-ui), --grid-font-family,
 * --grid-head-font (12px), --grid-pad (10px), --grid-gutter (44px, 68px with a
 * row button), --grid-radius (0).
 *
 * Colours: --grid-bg (surface), --grid-head-bg (surface), --grid-ink (ink),
 * --grid-head-ink (ink), --grid-type-ink (ink-2), --grid-line (line),
 * --grid-row-hover (hover), --grid-row-selected (brand), --grid-row-active
 * (hover), --grid-range-fill (brand), --grid-active (focus), --grid-null-ink
 * (ink-3), --grid-number-ink (ink), --grid-boolean-ink (ink),
 * --grid-pending-fill and --grid-pending-mark (warn), --grid-added-fill (ok),
 * --grid-deleted-fill (danger), --grid-deleted-ink (ink-2), --grid-error
 * (danger), --grid-match-fill (warn).
 */

type GridColumnType = "text" | "number" | "boolean" | "date" | "json" | "enum" | "uuid" | "array"

type GridCellInfo<Row> = {
  /** What the cell shows: the pending value when there is one. */
  value: unknown
  /** The value in the row. */
  original: unknown
  row: Row
  rowId: string
  columnId: string
  pending: boolean
}

type GridEditorInfo<Row> = GridCellInfo<Row> & {
  /** The character that opened the editor, when typing did. */
  typed: string | undefined
  commit: (value: unknown) => void
  cancel: () => void
}

type GridColumn<Row> = {
  /** Unique, and the key of the value in the row unless `value` is given. */
  id: string
  /** What the header says. `name` when left out. */
  header?: React.ReactNode
  /** The column in words, for screen readers and menus. The id when left out. */
  name?: string
  type?: GridColumnType
  /** The label beside the name, such as int8 or timestamptz. The type when left out. */
  typeLabel?: string
  /** Before the name in the header: a key or a link mark. */
  icon?: React.ReactNode
  /** In pixels. */
  width?: number
  minWidth?: number
  /** The choices of an enum. */
  options?: string[]
  editable?: boolean
  /** The cell can hold null, apart from empty. */
  nullable?: boolean
  sortable?: boolean
  align?: "start" | "end"
  value?: (row: Row) => unknown
  cell?: (info: GridCellInfo<Row>) => React.ReactNode
  editor?: (info: GridEditorInfo<Row>) => React.ReactNode
  /** Turns typed or pasted text into a value, or says why it cannot. */
  parse?: (text: string) => { value: unknown } | { error: string }
  /** A button in the cell, also Alt+Enter: follow a foreign key, open a link. */
  action?: { label: string; onPress: (info: GridCellInfo<Row>) => void; icon?: React.ReactNode }
}

type GridChanges = Record<string, Record<string, unknown>>
type GridCell = { rowId: string; columnId: string }
type GridSort = { columnId: string; direction: "asc" | "desc" } | null
type GridEdit = { rowId: string; columnId: string; value: unknown; previous: unknown }
type GridSelection = { rowIds: string[]; columnIds: string[] }
type GridMenuInfo = GridSelection & { rowId: string; columnId: string; value: unknown }
type GridFooterInfo = { rows: number; pending: number; ticked: number; selection: GridSelection }

type GridLabels = {
  null: string
  empty: string
  selectAll: string
  selectRow: (row: number) => string
  openRow: (row: number) => string
  rowColumn: string
  resize: string
  columnMenu: (column: string) => string
  copy: string
  setNull: string
  fillDown: string
  undo: string
  edited: string
  added: string
  deleted: string
  matched: string
  required: string
  notNumber: string
  notBoolean: string
  notDate: string
  notJson: string
  notUuid: string
  notOption: string
  saveFailed: string
  skipped: (count: number) => string
  copied: (cells: number) => string
  loading: string
}

const english: GridLabels = {
  null: "NULL",
  empty: "EMPTY",
  selectAll: "Select all rows",
  selectRow: (row) => `Select row ${row}`,
  openRow: (row) => `Open row ${row}`,
  rowColumn: "Row",
  resize: "Resize column",
  columnMenu: (column) => `${column} column menu`,
  copy: "Copy",
  setNull: "Set to NULL",
  fillDown: "Fill down",
  undo: "Undo change",
  edited: "Edited",
  added: "New row",
  deleted: "Deleted row",
  matched: "Match",
  required: "This cell needs a value.",
  notNumber: "Type a number.",
  notBoolean: "Type true or false.",
  notDate: "Type a date as 2026-01-31.",
  notJson: "This is not valid JSON.",
  notUuid: "This is not a UUID.",
  notOption: "Pick one of the choices.",
  saveFailed: "Could not save.",
  skipped: (count) => `${count} ${count === 1 ? "cell" : "cells"} did not fit the column type and stayed as before.`,
  copied: (cells) => `Copied ${cells} ${cells === 1 ? "cell" : "cells"}.`,
  loading: "Loading rows",
}

const GUTTER = "__gutter"
const OVERSCAN = 6
const WIDTHS: Record<GridColumnType, number> = { text: 200, number: 112, boolean: 100, date: 190, json: 240, enum: 140, uuid: 288, array: 200 }

function valueOf<Row>(column: GridColumn<Row>, row: Row) {
  return column.value ? column.value(row) : (row as Record<string, unknown>)[column.id]
}

/** A value as text: what copy, search and the editor read. */
function textOf(value: unknown): string {
  if (value === null || value === undefined) return ""
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? "" : value.toISOString()
  if (typeof value === "object") return JSON.stringify(value) ?? ""
  return String(value)
}

function same(a: unknown, b: unknown) {
  if (Object.is(a, b)) return true
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false
  return textOf(a) === textOf(b)
}

function sameChanges(a: GridChanges, b: GridChanges) {
  if (a === b) return true
  const rows = Object.keys(a)
  return (
    rows.length === Object.keys(b).length &&
    rows.every((id) => {
      const cells = Object.keys(a[id])
      return !!b[id] && cells.length === Object.keys(b[id]).length && cells.every((key) => key in b[id] && same(a[id][key], b[id][key]))
    })
  )
}

/* Text to a value of the column's type. */
function parseText<Row>(column: GridColumn<Row>, text: string, was: unknown, words: GridLabels): { value: unknown } | { error: string } {
  if (column.parse) return column.parse(text)
  const type = column.type ?? "text"
  if (type === "text") return { value: text }
  const t = text.trim()
  if (t === "") return column.nullable ? { value: null } : { error: words.required }
  if (type === "number") {
    const n = Number(t)
    if (!Number.isFinite(n)) return { error: words.notNumber }
    /* A big id kept as text stays text, so no digit is lost. */
    return { value: typeof was === "string" || (Number.isInteger(n) && !Number.isSafeInteger(n)) ? t : n }
  }
  if (type === "boolean") {
    if (/^(true|t|yes|1)$/i.test(t)) return { value: true }
    if (/^(false|f|no|0)$/i.test(t)) return { value: false }
    return { error: words.notBoolean }
  }
  if (type === "date") return /^\d{4}-\d{2}-\d{2}([T ].*)?$/.test(t) && !Number.isNaN(Date.parse(t.slice(0, 10))) ? { value: t } : { error: words.notDate }
  if (type === "uuid") return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) ? { value: t } : { error: words.notUuid }
  if (type === "enum") return !column.options || column.options.includes(t) ? { value: t } : { error: words.notOption }
  try {
    const parsed: unknown = JSON.parse(t)
    if (type === "array" && !Array.isArray(parsed)) return { error: words.notJson }
    return { value: parsed }
  } catch {
    if (type === "array" && !t.startsWith("[")) return { value: t.split(",").map((part) => part.trim()) }
    return { error: words.notJson }
  }
}

/* A last line with nothing in it gets a line end of its own, because reading drops one. */
function toTsv(lines: string[][]) {
  return lines.map((line) => line.map((v) => (/[\t\n\r"]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)).join("\t")).join("\n") + (lines[lines.length - 1]?.join("") === "" ? "\n" : "")
}

function fromTsv(text: string) {
  const lines: string[][] = []
  let line: string[] = []
  let cell = ""
  let quoted = false
  const s = text.replace(/\r\n?/g, "\n").replace(/\n$/, "")
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (s[i + 1] === '"') cell += s[++i]
      else quoted = false
    } else if (c === '"' && cell === "") quoted = true
    else if (c === "\t" || c === "\n") {
      line.push(cell)
      cell = ""
      if (c === "\n") {
        lines.push(line)
        line = []
      }
    } else cell += c
  }
  line.push(cell)
  lines.push(line)
  return lines
}

/** Every cell that holds the text, row by row. Set `activeCell` to one to jump to it. */
function findInGrid<Row>(rows: Row[], columns: GridColumn<Row>[], rowId: (row: Row) => string, query: string, changes: GridChanges = {}): GridCell[] {
  const needle = query.toLowerCase()
  if (!needle) return []
  const found: GridCell[] = []
  for (const row of rows) {
    const id = rowId(row)
    const change = changes[id]
    for (const column of columns) {
      const value = change && column.id in change ? change[column.id] : valueOf(column, row)
      if (textOf(value).toLowerCase().includes(needle)) found.push({ rowId: id, columnId: column.id })
    }
  }
  return found
}

/** How many cells are changed. */
function countChanges(changes: GridChanges) {
  return Object.values(changes).reduce((sum, row) => sum + Object.keys(row).length, 0)
}

/* ---------- classes ---------- */

/* Three layers over an opaque base, so a stuck cell hides what scrolls under it. */
const cellClass =
  "relative flex shrink-0 items-center gap-1.5 border-e border-b border-(--grid-line,var(--line)) bg-(--grid-bg,var(--surface)) bg-[image:linear-gradient(var(--c-range,transparent),var(--c-range,transparent)),linear-gradient(var(--c-state,transparent),var(--c-state,transparent)),linear-gradient(var(--c-row,transparent),var(--c-row,transparent))] px-[var(--grid-pad,10px)] outline-none select-none data-[active]:z-[1] data-[active]:shadow-[inset_0_0_0_1px_var(--grid-active,var(--focus))] focus-visible:focus-outline-inset data-[pinned]:sticky data-[pinned]:z-[2] data-[editing]:z-[5]"

const rangeFill = "[--c-range:color-mix(in_srgb,var(--grid-range-fill,var(--brand))_9%,transparent)]"
const pendingFill = "[--c-state:var(--grid-pending-fill,color-mix(in_srgb,var(--warn)_18%,transparent))]"
const addedFill = "[--c-state:var(--grid-added-fill,color-mix(in_srgb,var(--ok)_13%,transparent))]"
const deletedFill = "[--c-state:var(--grid-deleted-fill,color-mix(in_srgb,var(--danger)_13%,transparent))]"
const errorMark = "shadow-[inset_0_0_0_1px_var(--grid-error,var(--danger))]"
const iconButton =
  "grid size-5 shrink-0 place-items-center rounded-[min(var(--radius),6px)] text-ink-2 transition-colors duration-(--motion-fast) hover:bg-fill hover:text-ink focus-ring-inset [&_svg]:size-3.5"

/* ---------- editor ---------- */

type EditorProps<Row> = {
  column: GridColumn<Row>
  info: GridCellInfo<Row>
  typed: string | undefined
  words: GridLabels
  label: string
  /** `move` says where the focus goes next. */
  done: (value: unknown, move: "down" | "next" | "previous" | "stay" | "blur") => void
  cancel: (refocus: boolean) => void
}

const fieldClass =
  "w-full min-w-0 bg-(--grid-bg,var(--surface)) px-[var(--grid-pad,10px)] font-[inherit] text-(--grid-ink,var(--ink)) shadow-[0_0_0_2px_var(--grid-active,var(--focus)),var(--elev-pop)] outline-none aria-invalid:shadow-[0_0_0_2px_var(--grid-error,var(--danger)),var(--elev-pop)] max-sm:text-[16px] pointer-coarse:text-[16px]"

function Editor<Row>({ column, info, typed, words, label, done, cancel }: EditorProps<Row>) {
  const type = column.type ?? "text"
  const first = info.value === null || info.value === undefined ? "" : type === "json" || type === "array" ? JSON.stringify(info.value, null, 2) : textOf(info.value)
  const [draft, setDraft] = React.useState(typed ?? first)
  const [error, setError] = React.useState("")
  const finished = React.useRef(false)
  const errorId = React.useId()
  const choices = type === "enum" && column.options ? [...(column.nullable ? [null] : []), ...column.options] : null
  const [at, setAt] = React.useState(() => {
    if (!choices) return 0
    const hit = typed ? choices.findIndex((c) => c?.toLowerCase().startsWith(typed.toLowerCase())) : -1
    /* -1 for a value that is not one of the choices: it stays until another one is picked. */
    return hit < 0 ? choices.indexOf(info.value as string) : hit
  })
  /* Pointing at a choice marks it, but only a key or a click picks it. */
  const keyed = React.useRef(typed !== undefined)
  const long = type === "json" || type === "array" || first.includes("\n") || first.length > 80

  /* A callback ref, because a list or a text box is in a popover that mounts a moment later. The grid does the scrolling. */
  const focusField = React.useCallback(
    (el: (HTMLInputElement & HTMLTextAreaElement & HTMLUListElement) | null) => {
      if (!el) return
      el.focus({ preventScroll: true })
      if ("select" in el && typed === undefined) el.select()
    },
    [typed]
  )

  function finish(move: Parameters<EditorProps<Row>["done"]>[1]) {
    if (finished.current) return
    let value: unknown
    if (choices && move === "blur" && !keyed.current) return quit(false)
    if (choices) value = at < 0 ? info.value : choices[at]
    else if (draft === first && typed === undefined) value = info.value
    else {
      const parsed = parseText(column, draft, info.original, words)
      if ("error" in parsed) {
        /* Leaving with a bad value gives the old one back. */
        if (move === "blur") {
          finished.current = true
          cancel(false)
        } else setError(parsed.error)
        return
      }
      value = parsed.value
    }
    finished.current = true
    done(value, move)
  }

  function quit(refocus: boolean) {
    finished.current = true
    cancel(refocus)
  }

  if (column.editor) {
    return (
      <div data-slot="data-grid-editor" className="absolute inset-x-0 top-0 min-h-full" onKeyDown={(e) => e.key === "Escape" && cancel(true)}>
        {column.editor({
          ...info,
          typed,
          commit: (value) => done(value, "stay"),
          cancel: () => cancel(true),
        })}
      </div>
    )
  }

  function onKeyDown(e: React.KeyboardEvent) {
    e.stopPropagation()
    if (e.nativeEvent.isComposing) return
    if (e.key === "Escape") {
      e.preventDefault()
      quit(true)
    } else if (e.key === "Tab") {
      e.preventDefault()
      finish(e.shiftKey ? "previous" : "next")
    } else if (e.key === "Enter" && !(e.shiftKey && long)) {
      e.preventDefault()
      finish("down")
    } else if (choices) {
      const to = e.key === "ArrowDown" ? at + 1 : e.key === "ArrowUp" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? choices.length - 1 : null
      if (to !== null) {
        e.preventDefault()
        keyed.current = true
        setAt(Math.min(choices.length - 1, Math.max(0, to)))
      } else if (e.key === " ") {
        e.preventDefault()
        finish("stay")
      } else if (e.key.length === 1) {
        const order = [...choices.keys()].map((i) => (at + 1 + i) % choices.length)
        const hit = order.find((i) => choices[i]?.toLowerCase().startsWith(e.key.toLowerCase()))
        if (hit !== undefined) {
          keyed.current = true
          setAt(hit)
        }
      }
    }
  }

  const shared = {
    ref: focusField,
    "aria-label": label,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onKeyDown,
    onBlur: () => finish("blur"),
  }

  const problem = error && (
    <p id={errorId} role="alert" className="w-max max-w-72 rounded-md border border-line bg-popover px-2 py-1 text-[12px] text-danger-ink shadow-(--elev-pop)">
      {error}
    </p>
  )

  if (choices || long) {
    return (
      <Popover open>
        <PopoverAnchor asChild>
          <div data-slot="data-grid-editor" className="absolute inset-0" />
        </PopoverAnchor>
        <PopoverContent
          data-slot="data-grid-editor"
          align="start"
          sideOffset={2}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          onContextMenu={(e) => e.stopPropagation()}
          onCopy={(e) => e.stopPropagation()}
          onCut={(e) => e.stopPropagation()}
          onPaste={(e) => e.stopPropagation()}
          className="grid w-auto min-w-(--radix-popover-trigger-width) gap-1 overflow-visible rounded-none border-0 bg-transparent p-0 text-[length:var(--grid-font,var(--fs-ui))] shadow-none"
        >
          {choices ? (
            <ul
          {...shared}
          role="listbox"
          tabIndex={0}
          aria-activedescendant={at < 0 ? undefined : `${errorId}-${at}`}
          className="kit-scroll max-h-56 min-w-32 overflow-y-auto rounded-lg border border-line bg-popover p-1 shadow-(--elev-pop) outline-none focus-visible:focus-outline"
        >
          {choices.map((choice, i) => (
            <li
              key={choice ?? "__null"}
              id={`${errorId}-${i}`}
              role="option"
              aria-selected={i === at}
              onPointerDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation()
                finished.current = true
                done(choice, "stay")
              }}
              onPointerEnter={() => setAt(i)}
              className={cn("flex h-7 cursor-default items-center rounded-md px-2", i === at && "bg-hover", choice === null && "text-(--grid-null-ink,var(--ink-3))")}
            >
              {choice ?? words.null}
            </li>
          ))}
        </ul>
          ) : (
            <textarea
              {...shared}
              rows={5}
              value={draft}
              spellCheck={false}
              dir={type === "text" ? "auto" : "ltr"}
              onChange={(e) => {
                setDraft(e.target.value)
                setError("")
              }}
              className={cn(fieldClass, "min-h-30 w-80 max-w-[min(28rem,var(--radix-popover-content-available-width))] resize py-1.5 leading-5", (type === "json" || type === "array") && "font-mono")}
            />
          )}
          {problem}
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <div data-slot="data-grid-editor" className="absolute inset-x-0 top-0 h-full cursor-auto select-text">
      <input
        {...shared}
        type="text"
        inputMode={type === "number" ? "decimal" : undefined}
        value={draft}
        placeholder={info.value === null ? words.null : type === "date" ? "YYYY-MM-DD" : undefined}
        autoComplete="off"
        spellCheck={false}
        dir={type === "text" || type === "enum" ? "auto" : "ltr"}
        onChange={(e) => {
          setDraft(e.target.value)
          setError("")
        }}
        className={cn(fieldClass, "h-full", column.align === "end" && "text-end")}
      />
      {problem && <div className="absolute start-0 top-full z-20 mt-1">{problem}</div>}
    </div>
  )
}

/* ---------- row ---------- */

type Editing = { rowId: string; columnId: string; typed?: string }

type RowProps<Row> = {
  row: Row
  id: string
  index: number
  columns: GridColumn<Row>[]
  styles: React.CSSProperties[]
  pinned: number
  gutter: boolean
  selectable: boolean
  openable: boolean
  rowStart?: (row: Row, rowId: string) => React.ReactNode
  endColumn: boolean
  rowEnd?: (row: Row, rowId: string) => React.ReactNode
  /** The column with the focus, -1 for the gutter, null for none in this row. */
  activeAt: number | null
  from: number
  to: number
  ticked: boolean
  isActive: boolean
  added: boolean
  deleted: boolean
  change: Record<string, unknown> | undefined
  errors: Record<string, string> | undefined
  query: string
  undoable: boolean
  editing: Editing | null
  words: GridLabels
  editorDone: (cell: GridCell, value: unknown, move: Parameters<EditorProps<Row>["done"]>[1]) => void
  editorCancel: (refocus: boolean) => void
}

function Shown<Row>({ column, value, words }: { column: GridColumn<Row>; value: unknown; words: GridLabels }) {
  if (value === null || value === undefined || value === "") {
    return (
      <span data-slot="data-grid-null" className="truncate font-mono text-[0.85em] tracking-wide text-(--grid-null-ink,var(--ink-3))">
        {value === "" ? words.empty : words.null}
      </span>
    )
  }
  const type = column.type ?? "text"
  const full = textOf(value)
  /* A very long value is cut before it reaches the page. */
  const text = full.length > 300 ? `${full.slice(0, 300)}…` : full
  return (
    <span
      data-slot="data-grid-value"
      dir={type === "text" ? "auto" : "ltr"}
      className={cn(
        "min-w-0 flex-1 truncate",
        column.align === "end" || (type === "number" && column.align !== "start") ? "text-end" : "text-start",
        type === "number" && "text-(--grid-number-ink,var(--ink)) tabular-nums",
        type === "boolean" && "font-mono text-[0.93em] text-(--grid-boolean-ink,var(--ink))",
        (type === "uuid" || type === "json" || type === "array" || type === "date") && "font-mono text-[0.93em]"
      )}
    >
      {text}
    </span>
  )
}

function RowInner<Row>({
  row,
  id,
  index,
  columns,
  styles,
  pinned,
  gutter,
  selectable,
  openable,
  rowStart,
  endColumn,
  rowEnd,
  activeAt,
  from,
  to,
  ticked,
  isActive,
  added,
  deleted,
  change,
  errors,
  query,
  undoable,
  editing,
  words,
  editorDone,
  editorCancel,
}: RowProps<Row>) {
  const needle = query.toLowerCase()
  const state = deleted ? deletedFill : added ? addedFill : undefined
  return (
    <div
      role="row"
      aria-rowindex={index + 2}
      aria-selected={selectable ? ticked : undefined}
      data-slot="data-grid-row"
      data-state={ticked ? "selected" : undefined}
      data-added={added || undefined}
      data-deleted={deleted || undefined}
      data-current={isActive || undefined}
      className={cn(
        "absolute start-0 flex h-(--g-row) min-w-full",
        ticked
          ? "[--c-row:color-mix(in_srgb,var(--grid-row-selected,var(--brand))_6%,transparent)]"
          : isActive
            ? "[--c-row:color-mix(in_srgb,var(--grid-row-active,var(--hover))_55%,transparent)]"
            : "[--c-row:transparent] hover:[--c-row:color-mix(in_srgb,var(--grid-row-hover,var(--hover))_55%,transparent)]",
        editing && "z-[4]"
      )}
      style={{ top: `calc(${index} * var(--g-row))` }}
    >
      {gutter && (
        <div
          role="gridcell"
          aria-colindex={1}
          data-slot="data-grid-gutter"
          data-r={index}
          data-c={-1}
          data-pinned=""
          data-active={(isActive && activeAt === -1) || undefined}
          tabIndex={activeAt === -1 ? 0 : -1}
          className={cn(cellClass, "w-(--g-gutter) justify-center gap-1 px-1", state)}
          style={{ insetInlineStart: 0 }}
        >
          {selectable && <Checkbox tabIndex={-1} checked={ticked} aria-label={words.selectRow(index + 1)} />}
          {rowStart?.(row, id)}
          {openable && (
            <button type="button" tabIndex={-1} data-act="open" aria-label={words.openRow(index + 1)} className={iconButton}>
              <ExpandIcon />
            </button>
          )}
          {!selectable && !openable && !rowStart && <span className="font-mono text-[11px] text-ink-2 tabular-nums">{index + 1}</span>}
          {(added || deleted) && <span className="sr-only">{added ? words.added : words.deleted}</span>}
        </div>
      )}
      {columns.map((column, c) => {
        const original = valueOf(column, row)
        const pending = !!change && column.id in change && !same(change[column.id], original)
        const value = pending ? change[column.id] : original
        const info: GridCellInfo<Row> = { value, original, row, rowId: id, columnId: column.id, pending }
        const error = errors?.[column.id]
        const open = editing?.columnId === column.id
        const hit = !!needle && textOf(value).toLowerCase().includes(needle)
        const inRange = c >= from && c <= to
        return (
          <div
            key={column.id}
            role="gridcell"
            aria-colindex={c + (gutter ? 2 : 1)}
            aria-selected={inRange}
            aria-readonly={column.editable === false || undefined}
            aria-invalid={error ? true : undefined}
            title={error ?? (pending ? `${words.edited}: ${textOf(original) || (original === null ? words.null : words.empty)}` : undefined)}
            data-slot="data-grid-cell"
            data-column={column.id}
            data-type={column.type ?? "text"}
            data-r={index}
            data-c={c}
            data-pinned={c < pinned ? "" : undefined}
            data-active={(isActive && activeAt === c) || undefined}
            data-editing={open || undefined}
            data-pending={pending || undefined}
            data-match={hit || undefined}
            tabIndex={activeAt === c ? 0 : -1}
            className={cn(
              cellClass,
              "group/cell",
              inRange && rangeFill,
              hit && "[--c-range:var(--grid-match-fill,color-mix(in_srgb,var(--warn)_34%,transparent))]",
              state,
              pending && !deleted && pendingFill,
              deleted && "text-(--grid-deleted-ink,var(--ink-2)) line-through",
              error && errorMark
            )}
            style={styles[c]}
          >
            {column.cell ? (
              <div data-slot="data-grid-value" className={cn("flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden whitespace-nowrap", column.align === "end" && "justify-end")}>
                {column.cell(info)}
              </div>
            ) : (
              <Shown column={column} value={value} words={words} />
            )}
            {error && <span className="sr-only">{error}</span>}
            {hit && <span className="sr-only">{words.matched}</span>}
            {pending && (
              <>
                <span aria-hidden data-slot="data-grid-pending-mark" className="absolute inset-y-0 start-0 w-0.5 bg-(--grid-pending-mark,var(--warn))" />
                <span className="sr-only">{words.edited}</span>
                {undoable && column.editable !== false && (
                  <button type="button" tabIndex={-1} data-act="undo" aria-label={words.undo} className={cn(iconButton, "hidden group-hover/cell:grid group-data-[active]/cell:grid")}>
                    <UndoIcon />
                  </button>
                )}
              </>
            )}
            {column.action && value !== null && value !== undefined && value !== "" && (
              <button type="button" tabIndex={-1} data-act="action" aria-label={column.action.label} title={column.action.label} className={iconButton}>
                {column.action.icon ?? <ArrowUpRightIcon className="rtl:-scale-x-100" />}
              </button>
            )}
            {open && (
              <Editor
                column={column}
                info={info}
                typed={editing.typed}
                words={words}
                label={column.name ?? column.id}
                done={(next, move) => editorDone({ rowId: id, columnId: column.id }, next, move)}
                cancel={editorCancel}
              />
            )}
          </div>
        )
      })}
      {endColumn && (
        <div role="gridcell" data-slot="data-grid-row-end" className={cn(cellClass, "w-(--g-end) justify-center px-1", state)}>
          {rowEnd?.(row, id)}
        </div>
      )}
    </div>
  )
}

const Row = React.memo(RowInner) as typeof RowInner

/* ---------- grid ---------- */

type Spot = { r: number; c: number }

type Entry = { rowId: string; columnId: string; had: boolean; value: unknown }

function patch(base: GridChanges, list: { rowId: string; columnId: string; value: unknown; drop: boolean }[]) {
  const next = { ...base }
  const copied = new Set<string>()
  for (const item of list) {
    if (!copied.has(item.rowId)) {
      next[item.rowId] = { ...next[item.rowId] }
      copied.add(item.rowId)
    }
    if (item.drop) delete next[item.rowId][item.columnId]
    else next[item.rowId][item.columnId] = item.value
  }
  for (const id of copied) if (Object.keys(next[id]).length === 0) delete next[id]
  return next
}

/* Saves of one cell: `open` ones have no answer yet, `due` ones did not show up in
 * the rows yet. `moved` is set when the rows changed under a newer edit. */
type Saving = Record<string, Record<string, { open: number; due: number; moved: boolean }>>

function countSaves(now: Saving, cells: GridCell[], open: number, due: number, moved?: boolean) {
  const next = { ...now }
  for (const { rowId, columnId } of cells) {
    const was = next[rowId]?.[columnId] ?? { open: 0, due: 0, moved: false }
    next[rowId] = { ...next[rowId], [columnId]: { open: Math.max(0, was.open + open), due: Math.max(0, was.due + due), moved: moved ?? was.moved } }
  }
  return next
}

type DataGridProps<R> = Omit<React.ComponentProps<"div">, "children" | "onSelect"> & {
  columns: GridColumn<R>[]
  rows: R[]
  rowId: (row: R) => string
  /** The values not saved yet, by row id and column id, when you control them. */
  changes?: GridChanges
  defaultChanges?: GridChanges
  onChangesChange?: (changes: GridChanges) => void
  /** Saves each edit at once. Leave it out to keep edits as pending changes. */
  onSave?: (edits: GridEdit[]) => SaveAnswer
  /** Ids of rows that are new and not saved. */
  added?: string[]
  /** Ids of rows that will be deleted. They cannot be edited. */
  deleted?: string[]
  errors?: Record<string, Record<string, string>>
  readOnly?: boolean
  activeCell?: GridCell | null
  defaultActiveCell?: GridCell | null
  onActiveCellChange?: (cell: GridCell) => void
  onSelectionChange?: (selection: GridSelection) => void
  selectable?: boolean
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** Delete or Backspace on the tick column. */
  onDeleteRows?: (ids: string[]) => void
  onRowOpen?: (rowId: string) => void
  rowStart?: (row: R, rowId: string) => React.ReactNode
  rowEnd?: (row: R, rowId: string) => React.ReactNode
  /** After the last column in the header, such as an Add column button. */
  headerEnd?: React.ReactNode
  /** Width of the last column, for rowEnd and headerEnd. */
  endWidth?: number
  sort?: GridSort
  defaultSort?: GridSort
  onSortChange?: (sort: GridSort) => void
  widths?: Record<string, number>
  defaultWidths?: Record<string, number>
  onWidthsChange?: (widths: Record<string, number>) => void
  order?: string[]
  defaultOrder?: string[]
  onOrderChange?: (order: string[]) => void
  resizable?: boolean
  reorderable?: boolean
  /** How many columns at the start stay in place while the rest scroll. */
  pinned?: number
  showTypes?: boolean
  /** Items of the menu on a column header. */
  columnMenu?: (columnId: string) => React.ReactNode
  /** More items for the menu of a cell. */
  cellMenu?: (info: GridMenuInfo) => React.ReactNode
  query?: string
  loading?: boolean
  loadingRows?: number
  empty?: React.ReactNode
  footer?: React.ReactNode | ((info: GridFooterInfo) => React.ReactNode)
  labels?: Partial<GridLabels>
}

const NONE: string[] = []

function DataGrid<R>({
  className,
  columns: given,
  rows,
  rowId,
  changes: changesProp,
  defaultChanges,
  onChangesChange,
  onSave,
  added = NONE,
  deleted = NONE,
  errors,
  readOnly = false,
  activeCell,
  defaultActiveCell = null,
  onActiveCellChange,
  onSelectionChange,
  selectable = false,
  selected,
  defaultSelected,
  onSelectedChange,
  onDeleteRows,
  onRowOpen,
  rowStart,
  rowEnd,
  headerEnd,
  endWidth = 56,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  widths: widthsProp,
  defaultWidths,
  onWidthsChange,
  order: orderProp,
  defaultOrder,
  onOrderChange,
  resizable = true,
  reorderable = true,
  pinned = 1,
  showTypes = true,
  columnMenu,
  cellMenu,
  query = "",
  loading = false,
  loadingRows = 8,
  empty = "No rows.",
  footer,
  labels,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  onKeyDown,
  onClick,
  onDoubleClick,
  onPointerDown,
  onCopy,
  onCut,
  onPaste,
  onContextMenu,
  onFocus,
  ...props
}: DataGridProps<R>) {
  const words = React.useMemo(() => ({ ...english, ...labels }), [labels])
  const viewport = React.useRef<HTMLDivElement>(null)

  /* ----- columns ----- */

  const [ownOrder, setOwnOrder] = React.useState(defaultOrder)
  const order = orderProp ?? ownOrder
  const columns = React.useMemo(() => {
    if (!order) return given
    const place = (id: string) => {
      const at = order.indexOf(id)
      return at === -1 ? order.length + given.findIndex((c) => c.id === id) : at
    }
    return [...given].sort((a, b) => place(a.id) - place(b.id))
  }, [given, order])

  const [ownWidths, setOwnWidths] = React.useState(defaultWidths ?? {})
  const widths = widthsProp ?? ownWidths
  const widthOf = (column: GridColumn<R>) => widths[column.id] ?? column.width ?? WIDTHS[column.type ?? "text"]

  const gutter = selectable || !!onRowOpen || !!rowStart
  const endColumn = !!rowEnd || !!headerEnd
  const stuck = Math.min(pinned, columns.length)
  const styles = React.useMemo(
    () =>
      columns.map((_, c): React.CSSProperties => {
        const before = [gutter ? "var(--g-gutter)" : "0px", ...Array.from({ length: c }, (_, i) => `var(--g-w${i})`)]
        return c < stuck ? { width: `var(--g-w${c})`, insetInlineStart: `calc(${before.join(" + ")})` } : { width: `var(--g-w${c})` }
      }),
    [columns, gutter, stuck]
  )
  const total = `calc(${[gutter ? "var(--g-gutter)" : "0px", ...columns.map((_, i) => `var(--g-w${i})`), endColumn ? "var(--g-end)" : "0px"].join(" + ")})`

  /* ----- rows ----- */

  const ids = React.useMemo(() => rows.map(rowId), [rows, rowId])
  const indexOf = React.useMemo(() => new Map(ids.map((id, i) => [id, i])), [ids])
  const columnOf = React.useMemo(() => new Map(columns.map((c, i) => [c.id, i])), [columns])
  const addedSet = React.useMemo(() => new Set(added), [added])
  const deletedSet = React.useMemo(() => new Set(deleted), [deleted])

  const [ownSelected, setOwnSelected] = React.useState(defaultSelected ?? NONE)
  const picked = selected ?? ownSelected
  const pickedSet = React.useMemo(() => new Set(picked), [picked])
  /* A pick can be on another page or behind a filter, so these are the ones on show. */
  const shownPicks = React.useMemo(() => ids.filter((id) => pickedSet.has(id)), [ids, pickedSet])
  const allPicked = ids.length > 0 && shownPicks.length === ids.length
  const lastTick = React.useRef<string | null>(null)

  function pick(next: string[]) {
    setOwnSelected(next)
    onSelectedChange?.(next)
  }

  function tickAll() {
    const shown = new Set(ids)
    pick(allPicked ? picked.filter((id) => !shown.has(id)) : [...new Set([...picked, ...ids])])
  }

  function tick(r: number, range: boolean) {
    const id = ids[r]
    const on = !pickedSet.has(id)
    const last = range && lastTick.current !== null ? indexOf.get(lastTick.current) : undefined
    const span = last === undefined ? [id] : ids.slice(Math.min(last, r), Math.max(last, r) + 1)
    const set = new Set(picked)
    for (const each of span) if (on) set.add(each)
    else set.delete(each)
    lastTick.current = id
    pick([...set])
  }

  /* ----- values ----- */

  const [ownChanges, setOwnChanges] = React.useState<GridChanges>(defaultChanges ?? {})
  /* With onSave: what was typed and the rows do not show yet. */
  const [sent, setSent] = React.useState<GridChanges>({})
  /* And what the row held then, to tell when the rows have caught up. */
  const [before, setBefore] = React.useState<GridChanges>({})
  const [saving, setSaving] = React.useState<Saving>({})
  const changes = changesProp ?? ownChanges
  const [seenRows, setSeenRows] = React.useState(rows)
  if (seenRows !== rows) {
    setSeenRows(rows)
    /* While a save is on its way, only a value that moved lets go of what was typed. */
    const gone: { rowId: string; columnId: string; value: unknown; drop: boolean }[] = []
    const behind: typeof gone = []
    const touched: GridCell[] = []
    const old = new Map(Object.keys(sent).length ? seenRows.map((row) => [rowId(row), row]) : [])
    for (const [id, cells] of Object.entries(sent)) {
      for (const [key, typed] of Object.entries(cells)) {
        const r = indexOf.get(id)
        const c = columnOf.get(key)
        const cell = { rowId: id, columnId: key }
        const value = r === undefined || c === undefined ? undefined : valueOf(columns[c], rows[r])
        const wait = saving[id]?.[key]
        if (r !== undefined && c !== undefined && same(value, before[id]?.[key])) {
          /* A new row with the old value: the server may have cleaned up what was typed, such as a space at the end. */
          if (old.get(id) === rows[r]) continue
          if (wait?.open) touched.push(cell)
          else gone.push({ ...cell, value: undefined, drop: true })
          continue
        }
        /* An earlier save that lands must not take away what was typed after it. */
        const early = !!wait && r !== undefined && c !== undefined && !same(value, typed) && wait.open > 0 && wait.due > 1
        if (early) behind.push({ ...cell, value, drop: false })
        else gone.push({ ...cell, value: undefined, drop: true })
      }
    }
    if (gone.length) setSent(patch(sent, gone))
    if (behind.length) setBefore(patch(before, behind))
    if (gone.length || behind.length || touched.length)
      setSaving(countSaves(countSaves(countSaves(saving, gone, 0, -Infinity, false), behind, 0, -1, true), touched, 0, 0, true))
  }
  /* Once every save has an answer, a row that moved in the meantime is the truth. */
  const [seenSaving, setSeenSaving] = React.useState(saving)
  if (seenSaving !== saving) {
    setSeenSaving(saving)
    const over = Object.entries(saving).flatMap(([rowId, cells]) =>
      Object.entries(cells).flatMap(([columnId, wait]) => (wait.moved && !wait.open ? [{ rowId, columnId, value: undefined, drop: true }] : []))
    )
    if (over.length) {
      setSent((now) => patch(now, over))
      setSaving((now) => countSaves(now, over, 0, -Infinity, false))
    }
  }
  /* Two edits in one tick must both land, so the latest is kept in a ref too. */
  const latest = React.useRef(changes)
  const emitted = React.useRef(changes)
  const history = React.useRef<Entry[][]>([])
  React.useLayoutEffect(() => {
    /* Changes the grid did not make, such as after a save, leave nothing to undo. */
    if (!sameChanges(changes, emitted.current)) history.current = []
    latest.current = changes
    emitted.current = changes
  }, [changes])
  const [said, setSaid] = React.useState("")
  const [failed, setFailed] = React.useState("")

  const read = (r: number, c: number) => {
    const column = columns[c]
    const id = ids[r]
    const change = (onSave ? sent : changes)[id]
    return change && column.id in change ? change[column.id] : valueOf(column, rows[r])
  }

  const press = (r: number, c: number) => {
    const value = read(r, c)
    const original = valueOf(columns[c], rows[r])
    columns[c].action!.onPress({ value, original, row: rows[r], rowId: ids[r], columnId: columns[c].id, pending: !same(value, original) })
  }

  const canEdit = (r: number, c: number) => !readOnly && !!columns[c] && columns[c].editable !== false && !deletedSet.has(ids[r])

  function putChanges(next: GridChanges) {
    latest.current = next
    emitted.current = next
    setOwnChanges(next)
    onChangesChange?.(next)
  }

  function write(list: { r: number; c: number; value: unknown }[]) {
    const edits: GridEdit[] = []
    for (const { r, c, value } of list) {
      if (!canEdit(r, c)) continue
      const previous = read(r, c)
      if (!same(previous, value)) edits.push({ rowId: ids[r], columnId: columns[c].id, value, previous })
    }
    if (!edits.length) return
    setFailed("")
    if (onSave) {
      setSent((now) => patch(now, edits.map((e) => ({ ...e, drop: false }))))
      setBefore((now) => patch(now, edits.map((e) => ({ ...e, value: valueOf(columns[columnOf.get(e.columnId)!], rows[indexOf.get(e.rowId)!]), drop: false }))))
      setSaving((now) => countSaves(now, edits, 1, 1, false))
      void attempt(() => onSave(edits), words.saveFailed).then((result) => {
        setSaving((now) => countSaves(now, edits, -1, result.ok ? 0 : -1))
        if (result.ok) return
        /* Back to the value in the rows, unless it was typed over since. */
        setSent((now) =>
          patch(
            now,
            edits.filter((e) => same(now[e.rowId]?.[e.columnId], e.value)).map((e) => ({ ...e, drop: true }))
          )
        )
        setFailed(result.message)
      })
      return
    }
    const base = latest.current
    history.current.push(edits.map((e) => ({ rowId: e.rowId, columnId: e.columnId, had: !!base[e.rowId] && e.columnId in base[e.rowId], value: base[e.rowId]?.[e.columnId] })))
    if (history.current.length > 100) history.current.shift()
    putChanges(
      patch(
        base,
        edits.map((e) => ({
          ...e,
          drop: same(valueOf(columns[columnOf.get(e.columnId)!], rows[indexOf.get(e.rowId)!]), e.value),
        }))
      )
    )
  }

  /* Back to the value in the row. */
  function revert(cells: Spot[]) {
    const base = latest.current
    const list = cells.flatMap(({ r, c }) => {
      const id = ids[r]
      const column = columns[c]
      return canEdit(r, c) && base[id] && column.id in base[id] ? [{ rowId: id, columnId: column.id, value: undefined, drop: true }] : []
    })
    if (!list.length) return
    history.current.push(list.map((e) => ({ rowId: e.rowId, columnId: e.columnId, had: true, value: base[e.rowId][e.columnId] })))
    putChanges(patch(base, list))
  }

  function undoLast() {
    if (readOnly) return
    /* A row marked to be deleted since then stays as it is. */
    const last = history.current.pop()?.filter((e) => !deletedSet.has(e.rowId))
    if (last?.length) putChanges(patch(latest.current, last.map((e) => ({ ...e, drop: !e.had }))))
  }

  /* ----- the active cell and the range ----- */

  const [ownCell, setOwnCell] = React.useState<GridCell | null>(defaultActiveCell)
  const cell = activeCell !== undefined ? activeCell : ownCell
  /* The column that has focus in the header. */
  const [head, setHead] = React.useState<string | null>(null)
  const [anchor, setAnchor] = React.useState<GridCell | null>(null)
  const [editing, setEditing] = React.useState<Editing | null>(null)
  const [seenCell, setSeenCell] = React.useState(activeCell)
  if (seenCell?.rowId !== activeCell?.rowId || seenCell?.columnId !== activeCell?.columnId) {
    setSeenCell(activeCell)
    if (activeCell) setHead(null)
  }

  const minColumn = gutter ? -1 : 0
  const columnIndex = (id: string) => (id === GUTTER ? (gutter ? -1 : 0) : (columnOf.get(id) ?? -2))
  const columnId = (c: number) => (c < 0 ? GUTTER : columns[c].id)

  let at: Spot | null = null
  if (head !== null && columnIndex(head) >= minColumn) at = { r: -1, c: columnIndex(head) }
  else if (cell && indexOf.has(cell.rowId) && columnIndex(cell.columnId) >= minColumn) at = { r: indexOf.get(cell.rowId)!, c: columnIndex(cell.columnId) }
  const stop: Spot = at ?? { r: rows.length ? 0 : -1, c: 0 }

  let from: Spot | null = at
  if (at && at.r >= 0 && anchor && indexOf.has(anchor.rowId) && columnIndex(anchor.columnId) >= -1) {
    from = { r: indexOf.get(anchor.rowId)!, c: columnIndex(anchor.columnId) }
  }
  const box =
    at && from && at.r >= 0
      ? { r0: Math.min(at.r, from.r), r1: Math.max(at.r, from.r), c0: Math.max(0, Math.min(at.c, from.c)), c1: at.c < 0 && from.c < 0 ? -1 : Math.max(at.c, from.c) }
      : null

  const selection = (): GridSelection => ({
    rowIds: box ? ids.slice(box.r0, box.r1 + 1) : [],
    columnIds: box ? columns.slice(box.c0, box.c1 + 1).map((c) => c.id) : [],
  })

  const boxKey = box ? `${ids[box.r0]} ${ids[box.r1]} ${box.c0} ${box.c1}` : ""
  const report = React.useRef(onSelectionChange)
  const current = React.useRef(selection)
  React.useLayoutEffect(() => {
    report.current = onSelectionChange
    current.current = selection
  })
  React.useEffect(() => {
    if (boxKey) report.current?.(current.current())
  }, [boxKey])

  function area() {
    const cells: Spot[] = []
    if (box) for (let r = box.r0; r <= box.r1; r++) for (let c = box.c0; c <= box.c1; c++) cells.push({ r, c })
    return cells
  }

  /* Set to true when a move came from the reader, so the cell takes real focus. */
  const wantFocus = React.useRef(false)
  const [turn, setTurn] = React.useState(0)

  function refocus() {
    wantFocus.current = true
    setTurn((n) => n + 1)
  }

  function go(r: number, c: number, extend = false, focus = true) {
    const rr = Math.min(rows.length - 1, Math.max(-1, r))
    const cc = Math.min(columns.length - 1, Math.max(minColumn, c))
    if (focus) refocus()
    if (rr < 0) {
      setHead(columnId(cc))
      setAnchor(null)
      return
    }
    setHead(null)
    const next = { rowId: ids[rr], columnId: columnId(cc) }
    setAnchor(extend ? (anchor && at && at.r >= 0 ? anchor : at && at.r >= 0 ? { rowId: ids[at.r], columnId: columnId(at.c) } : next) : null)
    if (cell?.rowId !== next.rowId || cell.columnId !== next.columnId) {
      setOwnCell(next)
      onActiveCellChange?.(next)
    }
  }

  /* ----- window ----- */

  /* The row height in pixels, measured, so --grid-row and density just work. */
  const probe = React.useRef<HTMLDivElement>(null)
  const [rowPx, setRowPx] = React.useState(42)
  const [view, setView] = React.useState(480)
  const [first, setFirst] = React.useState(0)

  React.useLayoutEffect(() => {
    const el = viewport.current!
    const measure = () => {
      const h = probe.current!.getBoundingClientRect().height
      if (h > 0) setRowPx(h)
      if (el.clientHeight > 0) setView(el.clientHeight)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    watch.observe(probe.current!)
    return () => watch.disconnect()
  }, [])

  const start = Math.max(0, Math.min(first, rows.length - 1) - OVERSCAN)
  const end = Math.min(rows.length, first + Math.ceil(Math.min(view, 4000) / rowPx) + OVERSCAN)
  const drawn: number[] = []
  /* The row with the focus stays in the page when it scrolls away, or the focus would be lost. */
  if (stop.r >= 0 && stop.r < start) drawn.push(stop.r)
  for (let r = start; r < end; r++) drawn.push(r)
  if (stop.r >= end && stop.r < rows.length) drawn.push(stop.r)
  const editRow = editing ? indexOf.get(editing.rowId) : undefined
  if (editRow !== undefined && !drawn.includes(editRow)) drawn.push(editRow)

  const atKey = at ? `${at.r < 0 ? "" : ids[at.r]} ${at.c < 0 ? GUTTER : columns[at.c]?.id}` : ""
  const lastKey = React.useRef(atKey)
  React.useLayoutEffect(() => {
    const el = viewport.current!
    const focus = wantFocus.current
    wantFocus.current = false
    const moved = lastKey.current !== atKey
    lastKey.current = atKey
    if (!at || (!focus && !moved)) return
    const target = el.querySelector<HTMLElement>(`[data-r="${at.r}"][data-c="${at.c}"]`)
    if (!target) return
    if (focus && !editing) target.focus({ preventScroll: true })
    /* Only the grid scrolls, never the page. */
    const box = el.getBoundingClientRect()
    const spot = target.getBoundingClientRect()
    const headPx = el.querySelector("[data-slot=data-grid-header]")!.getBoundingClientRect().height
    if (at.r >= 0) {
      if (spot.top < box.top + headPx) el.scrollTop -= box.top + headPx - spot.top
      else if (spot.bottom > box.top + el.clientHeight) el.scrollTop += spot.bottom - box.top - el.clientHeight
    }
    if (!target.hasAttribute("data-pinned") && !target.dataset.headPinned) {
      let cover = 0
      for (const each of el.querySelectorAll<HTMLElement>("[data-head-pinned]")) cover += each.getBoundingClientRect().width
      const rtl = getComputedStyle(el).direction === "rtl"
      const left = box.left + (rtl ? 0 : cover)
      const right = box.left + el.clientWidth - (rtl ? cover : 0)
      if (spot.left < left) el.scrollLeft -= left - spot.left
      else if (spot.right > right) el.scrollLeft += Math.min(spot.right - right, spot.left - left)
    }
  }, [atKey, turn]) // eslint-disable-line react-hooks/exhaustive-deps

  /* ----- editing ----- */

  function edit(r: number, c: number, typed?: string) {
    if (!canEdit(r, c)) return
    const column = columns[c]
    if ((column.type ?? "text") === "boolean" && !column.editor) {
      const value = read(r, c)
      const next = typed !== undefined && /[tfy10n]/i.test(typed) ? /[ty1]/i.test(typed) : value === true ? false : value === false && column.nullable ? null : true
      write([{ r, c, value: next }])
      return
    }
    setEditing({ rowId: ids[r], columnId: column.id, typed })
  }

  const actions = React.useRef({
    done: (() => {}) as RowProps<R>["editorDone"],
    cancel: (() => {}) as (refocus: boolean) => void,
  })
  React.useLayoutEffect(() => {
    actions.current = {
      done: (target, value, move) => {
        setEditing(null)
        const r = indexOf.get(target.rowId)
        const c = columnOf.get(target.columnId)
        if (r === undefined || c === undefined) return
        write([{ r, c, value }])
        if (move === "down") go(r + 1, c)
        else if (move === "stay") refocus()
        else if (move === "next" || move === "previous") {
          /* Tab walks the cells and goes on to the next row, still typing. */
          let rr = r
          let cc = c + (move === "next" ? 1 : -1)
          if (cc >= columns.length) [rr, cc] = [r + 1, 0]
          else if (cc < 0) [rr, cc] = [r - 1, columns.length - 1]
          if (rr < 0 || rr >= rows.length) go(r, c)
          else {
            go(rr, cc)
            if (canEdit(rr, cc) && (columns[cc].type ?? "text") !== "boolean") edit(rr, cc)
          }
        }
      },
      cancel: (focus) => {
        setEditing(null)
        if (focus) refocus()
      },
    }
  })
  const editorDone = React.useCallback<RowProps<R>["editorDone"]>((target, value, move) => actions.current.done(target, value, move), [])
  const editorCancel = React.useCallback((focus: boolean) => actions.current.cancel(focus), [])

  /* ----- clipboard ----- */

  const copyText = () => {
    if (!box) return ""
    const lines: string[][] = []
    for (let r = box.r0; r <= box.r1; r++) {
      const line: string[] = []
      for (let c = box.c0; c <= box.c1; c++) {
        const value = read(r, c)
        line.push(value === null || value === undefined ? (columns[c].nullable ? "NULL" : "") : textOf(value))
      }
      lines.push(line)
    }
    setSaid(words.copied(lines.length * lines[0].length))
    return toTsv(lines)
  }

  function paste(text: string) {
    if (!box) return
    const lines = fromTsv(text)
    const one = lines.length === 1 && lines[0].length === 1
    const height = one ? box.r1 - box.r0 + 1 : lines.length
    const width = one ? box.c1 - box.c0 + 1 : Math.max(...lines.map((l) => l.length))
    const list: { r: number; c: number; value: unknown }[] = []
    let skipped = 0
    for (let y = 0; y < height && box.r0 + y < rows.length; y++) {
      for (let x = 0; x < width && box.c0 + x < columns.length; x++) {
        const raw = one ? lines[0][0] : lines[y][x]
        const r = box.r0 + y
        const c = box.c0 + x
        if (raw === undefined || !canEdit(r, c)) continue
        const parsed = columns[c].nullable && raw === "NULL" ? { value: null } : parseText(columns[c], raw, valueOf(columns[c], rows[r]), words)
        if ("error" in parsed) skipped++
        else list.push({ r, c, value: parsed.value })
      }
    }
    write(list)
    setFailed(skipped ? words.skipped(skipped) : "")
    if (!one) {
      setAnchor({ rowId: ids[box.r0], columnId: columns[box.c0].id })
      const next = { rowId: ids[Math.min(rows.length - 1, box.r0 + height - 1)], columnId: columns[Math.min(columns.length - 1, box.c0 + width - 1)].id }
      setOwnCell(next)
      onActiveCellChange?.(next)
      refocus()
    }
  }

  function clear() {
    write(
      area().flatMap(({ r, c }): { r: number; c: number; value: unknown }[] => {
        const column = columns[c]
        if (column.nullable) return [{ r, c, value: null }]
        return (column.type ?? "text") === "text" ? [{ r, c, value: "" }] : []
      })
    )
  }

  function fillDown() {
    if (!box) return
    write(area().flatMap(({ r, c }) => (r > box.r0 ? [{ r, c, value: read(box.r0, c) }] : [])))
  }

  /* ----- columns by hand ----- */

  const [sortOwn, setSortOwn] = React.useState<GridSort>(defaultSort)
  const sort = sortProp !== undefined ? sortProp : sortOwn
  const sortable = (column: GridColumn<R>) => column.sortable ?? !!onSortChange

  function cycle(column: GridColumn<R>) {
    if (!sortable(column)) return
    const next: GridSort = sort?.columnId !== column.id ? { columnId: column.id, direction: "asc" } : sort.direction === "asc" ? { columnId: column.id, direction: "desc" } : null
    setSortOwn(next)
    onSortChange?.(next)
  }

  function setWidth(id: string, width: number | null) {
    const next = { ...widths }
    if (width === null) delete next[id]
    else next[id] = width
    setOwnWidths(next)
    onWidthsChange?.(next)
  }

  function moveColumn(id: string, to: number) {
    const next = columns.map((c) => c.id).filter((c) => c !== id)
    next.splice(to, 0, id)
    setOwnOrder(next)
    onOrderChange?.(next)
  }

  const [menu, setMenu] = React.useState<string | null>(null)
  const [drag, setDrag] = React.useState<{ id: string; to: number } | null>(null)
  /* A drag ends with a click on the header, which must not sort. */
  const dragged = React.useRef(false)

  function follow(move: (e: PointerEvent) => void, up: () => void) {
    const stopAll = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", stopAll)
      window.removeEventListener("pointercancel", stopAll)
      up()
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", stopAll)
    window.addEventListener("pointercancel", stopAll)
  }

  function startResize(e: React.PointerEvent, c: number) {
    e.preventDefault()
    e.stopPropagation()
    const column = columns[c]
    const el = viewport.current!
    const rtl = getComputedStyle(el).direction === "rtl"
    const startX = e.clientX
    const startWidth = widthOf(column)
    let width = startWidth
    dragged.current = true
    const name = `--g-w${c}`
    /* Until the pointer lets go, the width is only on what this column sizes: its cells, the pinned ones after it
       and what is as wide as all columns. On the grid it would style every cell again for each move. */
    const parts = () => [...el.querySelectorAll<HTMLElement>(`[style*="var(${name})"]`)]
    const wide = (part: HTMLElement) => part.style.width.startsWith("calc")
    const show = () => {
      for (const part of parts()) {
        if (wide(part)) part.style.minWidth = part.style.maxWidth = `max(100%, ${total} + ${width - startWidth}px)`
        else part.style.setProperty(name, `${width}px`)
      }
    }
    /* Rows that scroll in meanwhile. */
    const added = new MutationObserver(show)
    added.observe(el, { childList: true, subtree: true })
    follow(
      (move) => {
        width = Math.max(column.minWidth ?? 60, Math.round(startWidth + (move.clientX - startX) * (rtl ? -1 : 1)))
        show()
      },
      () => {
        added.disconnect()
        el.style.setProperty(name, `${width}px`)
        for (const part of parts()) {
          if (wide(part)) part.style.minWidth = part.style.maxWidth = ""
          else part.style.removeProperty(name)
        }
        if (width !== startWidth) setWidth(column.id, width)
        setTimeout(() => (dragged.current = false))
      }
    )
  }

  function startReorder(e: React.PointerEvent, c: number) {
    if (!reorderable || e.button !== 0 || e.pointerType === "touch") return
    const id = columns[c].id
    const startX = e.clientX
    let to: number | null = null
    dragged.current = false
    follow(
      (move) => {
        if (!dragged.current && Math.abs(move.clientX - startX) < 6) return
        dragged.current = true
        const over = document.elementFromPoint(move.clientX, viewport.current!.getBoundingClientRect().top + 8)?.closest<HTMLElement>("[data-head]")
        if (!over || !viewport.current!.contains(over)) return
        const next = Number(over.dataset.c)
        if (next >= 0 && next !== to) {
          to = next
          setDrag({ id, to })
        }
      },
      () => {
        setDrag(null)
        if (dragged.current && to !== null && to !== c) moveColumn(id, to)
        setTimeout(() => (dragged.current = false))
      }
    )
  }

  /* ----- pointer ----- */

  const spotOf = (target: EventTarget | Element | null) => {
    const el = (target as Element | null)?.closest?.<HTMLElement>("[data-r][data-c]")
    if (!el || !viewport.current?.contains(el)) return null
    return { el, r: Number(el.dataset.r), c: Number(el.dataset.c) }
  }
  const inside = (e: React.SyntheticEvent) => !!viewport.current?.contains(e.target as Node)
  /* Which cell was active before this press, for the second tap on touch. */
  const tapped = React.useRef(false)
  /* Whether a finger made this press. The click itself can't say: Safari's engine calls it a mouse. */
  const finger = React.useRef(false)

  function pointerDown(e: React.PointerEvent<HTMLDivElement>) {
    onPointerDown?.(e)
    if (e.defaultPrevented || !inside(e)) return
    const target = e.target as Element
    if (target.closest("[data-slot=data-grid-editor], [data-resize]")) return
    const spot = spotOf(target)
    tapped.current = !!spot && !!at && at.r === spot.r && at.c === spot.c
    finger.current = e.pointerType === "touch"
    if (!spot || spot.r < 0 || e.pointerType === "touch") return
    if (target.closest("button, a, input")) return
    if (e.button !== 0) return
    e.preventDefault()
    if (editing) {
      /* preventDefault keeps the focus where it is, so the open editor is told to finish here. */
      ;(document.activeElement as HTMLElement | null)?.blur()
      setEditing(null)
    }
    go(spot.r, spot.c, e.shiftKey)
    if (spot.c < 0) return
    const origin = e.shiftKey && at && at.r >= 0 ? { r: from!.r, c: from!.c } : spot
    const first = { rowId: ids[origin.r], columnId: columnId(origin.c) }
    let last = `${spot.r} ${spot.c}`
    let speed = 0
    let timer: number | undefined
    let point = { x: e.clientX, y: e.clientY }
    const hit = () => {
      const over = spotOf(document.elementFromPoint(point.x, point.y))
      if (!over || over.r < 0 || over.c < 0 || `${over.r} ${over.c}` === last) return
      last = `${over.r} ${over.c}`
      const next = { rowId: ids[over.r], columnId: columns[over.c].id }
      setAnchor(first)
      setOwnCell(next)
      onActiveCellChange?.(next)
    }
    follow(
      (move) => {
        point = { x: move.clientX, y: move.clientY }
        if (!viewport.current) return
        const rect = viewport.current.getBoundingClientRect()
        speed = move.clientY > rect.bottom - 24 ? 12 : move.clientY < rect.top + rowPx + 12 ? -12 : 0
        if (speed && timer === undefined) {
          timer = window.setInterval(() => {
            viewport.current!.scrollTop += speed
            hit()
          }, 30)
        } else if (!speed && timer !== undefined) {
          clearInterval(timer)
          timer = undefined
        }
        hit()
      },
      () => {
        clearInterval(timer)
        /* The focus follows the end of the range, so the keys carry on from there. */
        refocus()
      }
    )
  }

  function click(e: React.MouseEvent<HTMLDivElement>) {
    onClick?.(e)
    if (e.defaultPrevented || !inside(e)) return
    const target = e.target as Element
    if (target.closest("[data-slot=data-grid-editor]")) return
    const act = target.closest<HTMLElement>("[data-act]")?.dataset.act
    const headCell = target.closest<HTMLElement>("[data-head]")
    if (headCell) {
      const c = Number(headCell.dataset.c)
      if (dragged.current || act === "menu") return
      if (c < 0) {
        if (selectable) tickAll()
        go(-1, c)
      } else if (!target.closest("[data-resize]")) {
        go(-1, c)
        cycle(columns[c])
      }
      return
    }
    const spot = spotOf(target)
    if (!spot) return
    const { r, c } = spot
    if (c < 0) {
      if (act === "open") onRowOpen?.(ids[r])
      else if (selectable && (target.closest("[data-slot=checkbox]") || target === spot.el)) tick(r, e.shiftKey)
      go(r, c)
      return
    }
    if (act === "undo") {
      revert([{ r, c }])
      go(r, c)
    } else if (act === "action") {
      press(r, c)
    } else if (finger.current) {
      /* A tap selects. A second tap on the same cell edits. */
      if (tapped.current) edit(r, c)
      else go(r, c)
    }
  }

  /* ----- keyboard ----- */

  function keyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(e)
    if (e.defaultPrevented || !inside(e)) return
    const target = e.target as HTMLElement
    if (target.closest("[data-slot=data-grid-editor]") || !target.hasAttribute("data-c") || e.nativeEvent.isComposing) return
    const r = Number(target.dataset.r)
    const c = Number(target.dataset.c)
    const mod = e.metaKey || e.ctrlKey
    const rtl = getComputedStyle(viewport.current!).direction === "rtl"
    const key = e.key === "ArrowLeft" && rtl ? "ArrowRight" : e.key === "ArrowRight" && rtl ? "ArrowLeft" : e.key
    const page = Math.max(1, Math.floor(view / rowPx) - 2)
    const done = () => e.preventDefault()
    const column = columns[c]

    if (r < 0 && column) {
      if (e.shiftKey && (key === "ArrowLeft" || key === "ArrowRight")) {
        done()
        const to = c + (key === "ArrowRight" ? 1 : -1)
        if (reorderable && to >= 0 && to < columns.length) {
          moveColumn(column.id, to)
          refocus()
        }
        return
      }
      if (e.altKey && (key === "ArrowLeft" || key === "ArrowRight")) {
        done()
        if (resizable) setWidth(column.id, Math.max(column.minWidth ?? 60, widthOf(column) + (key === "ArrowRight" ? 16 : -16)))
        return
      }
      if (e.altKey && key === "ArrowDown" && columnMenu) {
        done()
        setMenu(column.id)
        return
      }
    }

    const move: Record<string, [number, number] | undefined> = {
      ArrowUp: [mod ? 0 : r - 1, c],
      ArrowDown: [mod ? rows.length - 1 : r + 1, c],
      ArrowLeft: [r, mod ? 0 : c - 1],
      ArrowRight: [r, mod ? columns.length - 1 : c + 1],
      Home: [mod ? 0 : r, mod ? 0 : minColumn],
      End: [mod ? rows.length - 1 : r, columns.length - 1],
      PageUp: [Math.max(0, r - page), c],
      PageDown: [r + page, c],
    }
    const to = move[key]
    if (to && !e.altKey) {
      done()
      /* Ctrl+Up stops at the first row. A plain Up goes on to the header. */
      go(e.shiftKey ? Math.max(0, to[0]) : to[0], to[1], e.shiftKey && r >= 0)
      return
    }

    if (r < 0) {
      if (key === "Enter" || key === " ") {
        done()
        if (c >= 0) cycle(column)
        else if (selectable) tickAll()
      }
      return
    }

    if (mod) {
      const letter = e.key.toLowerCase()
      if (letter === "a") {
        done()
        setAnchor({ rowId: ids[0], columnId: columns[0].id })
        const next = { rowId: ids[rows.length - 1], columnId: columns[columns.length - 1].id }
        setOwnCell(next)
        onActiveCellChange?.(next)
        refocus()
      } else if (letter === "d") {
        done()
        fillDown()
      } else if (letter === "z" && !onSave) {
        done()
        undoLast()
      }
      return
    }
    if (e.altKey && (key === "Backspace" || key === "Delete")) {
      done()
      revert(area())
      return
    }
    if (key === " " && selectable && (e.shiftKey || c < 0)) {
      done()
      tick(r, e.shiftKey && c < 0)
      return
    }
    if (c < 0) {
      if (key === "Enter" && onRowOpen) {
        done()
        onRowOpen(ids[r])
      } else if ((key === "Delete" || key === "Backspace") && onDeleteRows) {
        done()
        onDeleteRows(shownPicks.length ? shownPicks : [ids[r]])
      }
      return
    }
    if (key === "Enter" && e.altKey) {
      done()
      if (column.action) press(r, c)
      else onRowOpen?.(ids[r])
    } else if (key === "Enter" || key === "F2") {
      done()
      edit(r, c)
    } else if (key === " " && column.type === "boolean") {
      done()
      edit(r, c)
    } else if (key === "Delete" || key === "Backspace") {
      done()
      clear()
    } else if (key === "Escape") {
      if (anchor) {
        done()
        setAnchor(null)
      }
    } else if (e.key.length === 1 && canEdit(r, c)) {
      done()
      edit(r, c, e.key)
    }
  }

  /* ----- context menu ----- */

  const [menuCell, setMenuCell] = React.useState<GridCell | null>(null)

  /* A long press opens the menu too, and Safari on a phone sends no contextmenu event for it. */
  const pressed = React.useRef<EventTarget | null>(null)

  function menuFor(target: EventTarget) {
    const spot = spotOf(target)
    const on = spot && spot.r >= 0 && spot.c >= 0 && !(target as Element).closest("[data-slot=data-grid-editor]") ? spot : null
    setMenuCell(on && { rowId: ids[on.r], columnId: columns[on.c].id })
    if (on && (!box || on.r < box.r0 || on.r > box.r1 || on.c < box.c0 || on.c > box.c1)) go(on.r, on.c, false, false)
    return !!on
  }

  function openMenu(e: React.MouseEvent<HTMLDivElement>) {
    onContextMenu?.(e)
    pressed.current = null
    /* No menu of ours in the header and in a field. */
    if (e.defaultPrevented || !menuFor(e.target)) e.preventDefault()
  }

  let menuItems: React.ReactNode = null
  if (menuCell && box && indexOf.has(menuCell.rowId) && columnOf.has(menuCell.columnId)) {
    const r = indexOf.get(menuCell.rowId)!
    const c = columnOf.get(menuCell.columnId)!
    const cells = area()
    const nullable = cells.some((s) => columns[s.c].nullable && canEdit(s.r, s.c))
    const changed = !onSave && cells.some((s) => canEdit(s.r, s.c) && changes[ids[s.r]] && columns[s.c].id in changes[ids[s.r]])
    menuItems = (
      <>
        <ContextMenuItem onSelect={() => void navigator.clipboard?.writeText(copyText())}>
          <CopyIcon />
          {words.copy}
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        {nullable && <ContextMenuItem onSelect={() => write(cells.flatMap((s) => (columns[s.c].nullable ? [{ ...s, value: null }] : [])))}>{words.setNull}</ContextMenuItem>}
        {box.r1 > box.r0 && !readOnly && (
          <ContextMenuItem onSelect={fillDown}>
            <ArrowDownIcon />
            {words.fillDown}
            <ContextMenuShortcut>⌘D</ContextMenuShortcut>
          </ContextMenuItem>
        )}
        {changed && (
          <ContextMenuItem onSelect={() => revert(cells)}>
            <UndoIcon />
            {words.undo}
          </ContextMenuItem>
        )}
        {cellMenu && (
          <>
            <ContextMenuSeparator />
            {cellMenu({ ...selection(), rowId: menuCell.rowId, columnId: menuCell.columnId, value: read(r, c) })}
          </>
        )}
      </>
    )
  }

  /* ----- drawing ----- */

  const shownChanges = onSave ? sent : changes
  const pendingCount = onSave ? 0 : countChanges(changes)
  const colCount = columns.length + (gutter ? 1 : 0) + (endColumn ? 1 : 0)
  const skeletons = loading ? loadingRows : 0
  const headClass = cn(
    cellClass,
    "h-full bg-(--grid-head-bg,var(--surface)) font-medium text-(--grid-head-ink,var(--ink))"
  )

  return (
    <div
      data-slot="data-grid"
      data-loading={loading || undefined}
      className={cn(
        "flex max-h-(--grid-max-height,32rem) w-full min-h-0 min-w-0 flex-col overflow-hidden rounded-(--grid-radius,0px) border border-(--grid-line,var(--line)) bg-(--grid-bg,var(--surface)) text-[length:var(--grid-font,var(--fs-ui))] [font-family:var(--grid-font-family,inherit)] text-(--grid-ink,var(--ink))",
        className
      )}
      onKeyDown={keyDown}
      onClick={click}
      onPointerDown={pointerDown}
      onDoubleClick={(e) => {
        onDoubleClick?.(e)
        const spot = spotOf(e.target)
        if (!e.defaultPrevented && spot && spot.r >= 0 && spot.c >= 0 && !(e.target as Element).closest("button, [data-slot=data-grid-editor]")) edit(spot.r, spot.c)
      }}
      onCopy={(e) => {
        onCopy?.(e)
        if (e.defaultPrevented || !spotOf(e.target) || (e.target as Element).closest("[data-slot=data-grid-editor]") || !box) return
        e.clipboardData.setData("text/plain", copyText())
        e.preventDefault()
      }}
      onCut={(e) => {
        onCut?.(e)
        if (e.defaultPrevented || !spotOf(e.target) || (e.target as Element).closest("[data-slot=data-grid-editor]") || !box) return
        e.clipboardData.setData("text/plain", copyText())
        e.preventDefault()
        clear()
      }}
      onFocus={(e) => {
        onFocus?.(e)
        /* Tab into a grid with no active cell yet makes the focused one active, so every key works on it. */
        if (e.defaultPrevented || at || !(e.target as Element).hasAttribute("data-c")) return
        const spot = spotOf(e.target)
        if (spot) go(spot.r, spot.c, false, false)
      }}
      onPaste={(e) => {
        onPaste?.(e)
        if (e.defaultPrevented || !spotOf(e.target) || (e.target as Element).closest("[data-slot=data-grid-editor]")) return
        e.preventDefault()
        /* A copied picture or file has no text, and must not empty the cells. */
        if (Array.from(e.clipboardData.types).includes("text/plain")) paste(e.clipboardData.getData("text/plain"))
      }}
      {...props}
    >
      <ContextMenu
        onOpenChange={(open) => {
          if (open && pressed.current) menuFor(pressed.current)
          pressed.current = null
        }}
      >
        <ContextMenuTrigger asChild>
          <div
            ref={viewport}
            role="grid"
            aria-label={label}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            aria-rowcount={rows.length + 1}
            aria-colcount={colCount}
            aria-multiselectable
            aria-readonly={readOnly || undefined}
            aria-busy={loading || undefined}
            data-slot="data-grid-viewport"
            onContextMenu={openMenu}
            onPointerDownCapture={(e) => {
              pressed.current = e.pointerType === "mouse" ? null : e.target
            }}
            onScroll={(e) => setFirst(Math.floor(e.currentTarget.scrollTop / rowPx))}
            className="kit-scroll relative min-h-0 flex-1 overflow-auto overscroll-x-contain [--g-gutter:var(--grid-gutter,var(--g-gutter-base))] [--g-row:var(--grid-row,var(--row))]"
            style={
              {
                ...Object.fromEntries(columns.map((c, i) => [`--g-w${i}`, `${widthOf(c)}px`])),
                "--g-gutter-base": onRowOpen || rowStart ? "68px" : "44px",
                "--g-end": `${endWidth}px`,
              } as React.CSSProperties
            }
          >
            <div ref={probe} aria-hidden className="invisible absolute h-(--g-row) w-px" />
            <div role="rowgroup" className="sticky top-0 z-[6] w-max min-w-full" style={{ width: total }}>
              <div role="row" aria-rowindex={1} data-slot="data-grid-header" className="flex h-(--grid-head,var(--g-row))">
                {gutter && (
                  <div
                    role="columnheader"
                    aria-colindex={1}
                    data-head=""
                    data-head-pinned="true"
                    data-pinned=""
                    data-r={-1}
                    data-c={-1}
                    data-active={(at?.r === -1 && at.c === -1) || undefined}
                    tabIndex={stop.r === -1 && stop.c === -1 ? 0 : -1}
                    className={cn(headClass, "w-(--g-gutter) justify-center px-1")}
                    style={{ insetInlineStart: 0 }}
                  >
                    {selectable ? (
                      <Checkbox
                        tabIndex={-1}
                        checked={allPicked ? true : shownPicks.length > 0 ? "indeterminate" : false}
                        aria-label={words.selectAll}
                      />
                    ) : (
                      <span className="sr-only">{words.rowColumn}</span>
                    )}
                  </div>
                )}
                {columns.map((column, c) => {
                  const dir = sort?.columnId === column.id ? sort.direction : undefined
                  const name = column.name ?? column.id
                  return (
                    <div
                      key={column.id}
                      role="columnheader"
                      aria-colindex={c + (gutter ? 2 : 1)}
                      aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : undefined}
                      data-slot="data-grid-head"
                      data-head=""
                      data-head-pinned={c < stuck ? "true" : undefined}
                      data-pinned={c < stuck ? "" : undefined}
                      data-column={column.id}
                      data-r={-1}
                      data-c={c}
                      data-active={(at?.r === -1 && at.c === c) || undefined}
                      data-dragging={drag?.id === column.id || undefined}
                      tabIndex={stop.r === -1 && stop.c === c ? 0 : -1}
                      onPointerDown={(e) => {
                        if (!(e.target as Element).closest("button, [data-resize]")) startReorder(e, c)
                      }}
                      className={cn(headClass, "group/head data-[dragging]:opacity-50", (sortable(column) || reorderable) && "cursor-default hover:[--c-state:color-mix(in_srgb,var(--grid-row-hover,var(--hover))_55%,transparent)]")}
                      style={styles[c]}
                    >
                      {column.icon && <span className="grid shrink-0 place-items-center text-ink-2 [&_svg]:size-3.5">{column.icon}</span>}
                      <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
                        <span className="max-w-full shrink-0 truncate">{column.header ?? name}</span>
                        {showTypes && (column.typeLabel ?? column.type) && (
                          <span data-slot="data-grid-type" dir="ltr" className="min-w-0 truncate font-mono text-[length:var(--grid-head-font,12px)] font-normal text-(--grid-type-ink,var(--ink-2))">
                            {column.typeLabel ?? column.type}
                          </span>
                        )}
                      </span>
                      {dir && (dir === "asc" ? <ArrowUpIcon className="size-3.5 shrink-0" /> : <ArrowDownIcon className="size-3.5 shrink-0" />)}
                      {columnMenu && (
                        <DropdownMenu open={menu === column.id} onOpenChange={(open) => setMenu(open ? column.id : null)}>
                          <DropdownMenuTrigger tabIndex={-1} data-act="menu" aria-label={words.columnMenu(name)} className={iconButton}>
                            <ChevronDownIcon />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            onCloseAutoFocus={(e) => {
                              e.preventDefault()
                              refocus()
                            }}
                          >
                            {menu === column.id && columnMenu(column.id)}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                      {resizable && (
                        <span
                          data-resize=""
                          data-slot="data-grid-resize"
                          aria-hidden
                          title={words.resize}
                          onPointerDown={(e) => startResize(e, c)}
                          onDoubleClick={(e) => {
                            e.stopPropagation()
                            setWidth(column.id, null)
                          }}
                          className="absolute inset-y-0 -end-px z-10 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:end-0 after:w-0.5 hover:after:bg-(--grid-active,var(--focus)) pointer-coarse:w-4"
                        />
                      )}
                      {drag && drag.id !== column.id && drag.to === c && <span aria-hidden className="absolute inset-y-0 start-0 w-0.5 bg-(--grid-active,var(--focus))" />}
                    </div>
                  )
                })}
                {endColumn && (
                  <div role="columnheader" data-slot="data-grid-header-end" className={cn(headClass, "w-(--g-end) justify-center px-1")}>
                    {headerEnd}
                  </div>
                )}
              </div>
            </div>
            <div role="rowgroup" data-slot="data-grid-body" className="relative min-w-full" style={{ height: `calc(${rows.length} * var(--g-row))`, width: total }}>
              {drawn.map((r) => {
                const id = ids[r]
                const inBox = box && r >= box.r0 && r <= box.r1 && (box.r1 > box.r0 || box.c1 > box.c0)
                return (
                  <Row<R>
                    key={id}
                    row={rows[r]}
                    id={id}
                    index={r}
                    columns={columns}
                    styles={styles}
                    pinned={stuck}
                    gutter={gutter}
                    selectable={selectable}
                    openable={!!onRowOpen}
                    rowStart={rowStart}
                    endColumn={endColumn}
                    rowEnd={rowEnd}
                    activeAt={stop.r === r ? stop.c : null}
                    from={inBox ? box.c0 : 0}
                    to={inBox ? box.c1 : -1}
                    ticked={pickedSet.has(id)}
                    isActive={at?.r === r}
                    added={addedSet.has(id)}
                    deleted={deletedSet.has(id)}
                    change={shownChanges[id]}
                    errors={errors?.[id]}
                    query={query}
                    undoable={!onSave && !readOnly && !deletedSet.has(ids[r])}
                    editing={editing?.rowId === id ? editing : null}
                    words={words}
                    editorDone={editorDone}
                    editorCancel={editorCancel}
                  />
                )
              })}
            </div>
            {Array.from({ length: skeletons }, (_, i) => (
              <div key={i} aria-hidden data-slot="data-grid-loading-row" className="flex h-(--g-row) min-w-full items-center border-b border-(--grid-line,var(--line))" style={{ width: total }}>
                {gutter && (
                  <div className="flex w-(--g-gutter) shrink-0 justify-center">
                    <Skeleton className="size-4 rounded-[5px]" />
                  </div>
                )}
                {columns.map((column, c) => (
                  <div key={column.id} className="shrink-0 px-[var(--grid-pad,10px)]" style={{ width: `var(--g-w${c})` }}>
                    <Skeleton className="h-3" style={{ width: `${40 + ((i * 17 + c * 29) % 50)}%` }} />
                  </div>
                ))}
              </div>
            ))}
            {rows.length === 0 && !loading && (
              <div data-slot="data-grid-empty" className="sticky start-0 grid min-h-32 place-items-center p-6 text-center text-ink-2">
                {empty}
              </div>
            )}
          </div>
        </ContextMenuTrigger>
        {menuItems && (
          <ContextMenuContent
            onCloseAutoFocus={(e) => {
              e.preventDefault()
              refocus()
            }}
          >
            {menuItems}
          </ContextMenuContent>
        )}
      </ContextMenu>
      <span aria-live="polite" className="sr-only">
        {loading ? words.loading : said}
      </span>
      <div aria-live="polite" data-slot="data-grid-message">
        {failed && <p className="border-t border-(--grid-line,var(--line)) px-3 py-1.5 text-[12.5px] text-danger-ink">{failed}</p>}
      </div>
      {footer && (
        <div data-slot="data-grid-footer" className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-(--grid-line,var(--line)) px-3 py-1.5 text-[12.5px] text-ink-2">
          {typeof footer === "function" ? footer({ rows: rows.length, pending: pendingCount, ticked: picked.length, selection: selection() }) : footer}
        </div>
      )}
    </div>
  )
}

export {
  DataGrid,
  countChanges,
  findInGrid,
  type GridCell,
  type GridCellInfo,
  type GridChanges,
  type GridColumn,
  type GridColumnType,
  type GridEdit,
  type GridEditorInfo,
  type GridFooterInfo,
  type GridLabels,
  type GridMenuInfo,
  type GridSelection,
  type GridSort,
}
