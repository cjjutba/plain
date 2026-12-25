"use client"

import * as React from "react"

import { addItem, dropItems, emptied, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { attempt, formatDate, initials, localDay, newId, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { BoldIcon } from "@/components/icons/bold"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronsLeftIcon } from "@/components/icons/chevrons-left"
import { ChevronsRightIcon } from "@/components/icons/chevrons-right"
import { ClipboardIcon } from "@/components/icons/clipboard"
import { CodeIcon } from "@/components/icons/code"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { ExpandIcon } from "@/components/icons/expand"
import { FileTextIcon } from "@/components/icons/file-text"
import { FileIcon } from "@/components/icons/file"
import { FilterIcon } from "@/components/icons/filter"
import { ForwardIcon } from "@/components/icons/forward"
import { GlobeIcon } from "@/components/icons/globe"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { HashIcon } from "@/components/icons/hash"
import { HistoryIcon } from "@/components/icons/history"
import { HomeIcon } from "@/components/icons/home"
import { InboxIcon } from "@/components/icons/inbox"
import { InfoIcon } from "@/components/icons/info"
import { ItalicIcon } from "@/components/icons/italic"
import { KanbanIcon } from "@/components/icons/kanban"
import { LinkIcon } from "@/components/icons/link"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { ListOrderedIcon } from "@/components/icons/list-ordered"
import { ListIcon } from "@/components/icons/list"
import { LockIcon } from "@/components/icons/lock"
import { LogOutIcon } from "@/components/icons/log-out"
import { MenuIcon } from "@/components/icons/menu"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MinusIcon } from "@/components/icons/minus"
import { MoreIcon } from "@/components/icons/more"
import { PaletteIcon } from "@/components/icons/palette"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { QuoteIcon } from "@/components/icons/quote"
import { RedoIcon } from "@/components/icons/redo"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SmileIcon } from "@/components/icons/smile"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StarIcon } from "@/components/icons/star"
import { StrikethroughIcon } from "@/components/icons/strikethrough"
import { TableIcon } from "@/components/icons/table"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TypeIcon } from "@/components/icons/type"
import { UnderlineIcon } from "@/components/icons/underline"
import { UndoIcon } from "@/components/icons/undo"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A place to write together: a tree of pages on warm grey, and one white page
 * made of blocks. The editor is in this file and needs no package.
 *
 * How the editor works. A page is a flat list of blocks, each with an id, a
 * depth and its text as spans with marks. Every change is a pure function on
 * that list, goes through `commit` and lands in one undo history. React draws
 * the blocks, but not the text inside them after the first time: `Leaf` paints
 * a line only when what it shows differs from the model. So the browser types,
 * composes accents and moves the caret, and nothing is drawn under it.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, light and dark. Change the colours here. --t- is a text colour,
 * --b- the soft colour behind text, --g- the stronger one of a label.
 */
const look = [
  "[font-family:ui-sans-serif,system-ui,'Segoe_UI',Roboto,'Helvetica_Neue',Arial,sans-serif,'Apple_Color_Emoji','Segoe_UI_Emoji']",
  "[--serif:'Iowan_Old_Style',Georgia,Cambria,'Times_New_Roman',serif] [--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation_Mono',monospace]",
  "[--page:#ffffff] [--canvas:#f9f8f7] [--surface:#ffffff] [--popover:#ffffff] [--field:#f9f8f7] [--fill:#f0efed] [--hover:#f0efed] [--raised:#f0efed]",
  "[--ink:#2c2c2b] [--ink-2:#5f5e59] [--ink-3:#73716c] [--line:#e9e8e6] [--line-soft:#efeeec] [--line-strong:#dddcd9] [--line-field:#dddcd9] [--card-radius:18px] [--edge:#8b8983]",
  "[--brand:#1f74c9] [--brand-ink:#ffffff] [--focus:#2383e2] [--danger:#d9443c] [--danger-ink:#c4362f] [--switch-off:#a5a39d] [--radius:6px] [--pick:rgb(35_131_226/0.14)] [--select:rgb(35_131_226/0.28)] [--drop:#5aa7ea] [--note:#fbf0cf] [--note-line:#d9a50f]",
  "[--elev-pop:0_0_0_1px_rgb(42_28_0/0.05),0_14px_28px_-6px_rgb(25_25_25/0.1),0_2px_4px_-1px_rgb(25_25_25/0.06)] [--elev-card:0_2px_4px_rgb(25_25_25/0.04)] [--elev-raised:0_0_#0000] [--overlay:rgb(15_15_15/0.6)]",
  "[--t-gray:#73716c] [--t-brown:#8d5f45] [--t-orange:#b3560d] [--t-yellow:#8a6410] [--t-green:#3c7a58] [--t-blue:#1f6fc0] [--t-purple:#8250a6] [--t-pink:#b23f7c] [--t-red:#c23b34]",
  "[--b-gray:#f0efed] [--b-brown:#f5ede9] [--b-orange:#fbebde] [--b-yellow:#f9f3dc] [--b-green:#e8f1ec] [--b-blue:#e5f2fc] [--b-purple:#f3ebf9] [--b-pink:#fae9f1] [--b-red:#fce9e7]",
  "[--g-gray:#e4e3e0] [--g-brown:#eedfd8] [--g-orange:#f8dcc5] [--g-yellow:#f8e9b7] [--g-green:#d6e9dd] [--g-blue:#cfe5f6] [--g-purple:#e6dbef] [--g-pink:#f5d8e6] [--g-red:#fcdfdc]",
  "dark:[--page:#191919] dark:[--canvas:#202020] dark:[--surface:#252525] dark:[--popover:#252525] dark:[--field:#2c2c2c] dark:[--fill:#2f2f2f] dark:[--hover:#333332] dark:[--raised:#2c2c2c]",
  "dark:[--ink:#f0efed] dark:[--ink-2:#bcbab6] dark:[--ink-3:#a3a19c] dark:[--line:#30302f] dark:[--line-soft:#2a2a2a] dark:[--line-strong:#3d3d3c] dark:[--line-field:#3d3d3c] dark:[--edge:#85837e]",
  "dark:[--brand:#5aa7ea] dark:[--brand-ink:#0d1a26] dark:[--focus:#5aa7ea] dark:[--danger:#f08a82] dark:[--danger-ink:#f08a82] dark:[--switch-off:#6b6964] dark:[--pick:rgb(90_167_234/0.2)] dark:[--select:rgb(90_167_234/0.38)] dark:[--note:#4a3d1c] dark:[--note-line:#c99a2e]",
  "dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.08),0_14px_28px_-6px_rgb(0_0_0/0.5)] dark:[--elev-card:0_0_#0000] dark:[--overlay:rgb(0_0_0/0.65)]",
  "dark:[--t-gray:#a8a6a1] dark:[--t-brown:#cba288] dark:[--t-orange:#e39b60] dark:[--t-yellow:#d5a955] dark:[--t-green:#78b895] dark:[--t-blue:#74afec] dark:[--t-purple:#bf97dc] dark:[--t-pink:#e08dba] dark:[--t-red:#ef928a]",
  "dark:[--b-gray:#2f2f2f] dark:[--b-brown:#3d2c24] dark:[--b-orange:#46301d] dark:[--b-yellow:#42341c] dark:[--b-green:#22352b] dark:[--b-blue:#1b3145] dark:[--b-purple:#33283e] dark:[--b-pink:#402635] dark:[--b-red:#442825]",
  "dark:[--g-gray:#454441] dark:[--g-brown:#573d31] dark:[--g-orange:#663f20] dark:[--g-yellow:#5e4a22] dark:[--g-green:#2d4d3b] dark:[--g-blue:#234766] dark:[--g-purple:#493759] dark:[--g-pink:#5a334a] dark:[--g-red:#62372f]",
  "[--count:#cf3e36] [--gold:#d9a50f]",
].join(" ")

const pop = cn(look, "rounded-[10px] border-0 p-0 text-[14px] text-ink")
const menuItem = "min-h-[29px] gap-2 rounded-[6px] px-2 text-[14px] max-sm:min-h-10"
const quietButton = "focus-ring grid size-7 shrink-0 cursor-pointer place-items-center rounded-[6px] text-ink-2 transition-colors duration-100 hover:bg-hover disabled:pointer-events-none disabled:opacity-40 max-sm:size-10"
const input = "h-7 w-full min-w-0 rounded-[6px] border border-line-field bg-field px-2 text-[14px] text-ink outline-none placeholder:text-ink-3 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-(--focus) max-sm:h-10 max-sm:text-base"
const mainButton = "focus-ring inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] bg-brand px-3 text-[14px] font-medium whitespace-nowrap text-brand-ink transition-[filter] duration-100 hover:brightness-92 disabled:pointer-events-none disabled:opacity-50 max-sm:h-10"
const plainButton = "focus-ring inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border border-line-field px-3 text-[14px] font-medium whitespace-nowrap text-ink transition-colors duration-100 hover:bg-hover disabled:pointer-events-none disabled:opacity-50 max-sm:h-10"

/* ------------------------------------------------------------------ Types */

export type Tint = "gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red"

/** What a stretch of text can carry. `comment` is the id of a thread. */
export type Marks = {
  bold?: true
  italic?: true
  underline?: true
  strike?: true
  code?: true
  link?: string
  color?: Tint
  back?: Tint
  comment?: string
}
export type Span = Marks & { text: string }

export type BlockType =
  | "text"
  | "h1"
  | "h2"
  | "h3"
  | "bullet"
  | "number"
  | "todo"
  | "toggle"
  | "quote"
  | "callout"
  | "code"
  | "divider"
  | "table"
  | "page"
  | "database"

/** One block. The blocks under it with a greater `depth` belong to it: the inside of a toggle, a nested list. */
export type Block = {
  id: string
  type: BlockType
  text?: Span[]
  depth?: number
  /** A to-do that is done. */
  checked?: boolean
  /** A toggle that shows what is in it. */
  open?: boolean
  /** The emoji of a callout. */
  icon?: string
  /** The language of a code block. */
  language?: string
  color?: Tint
  back?: Tint
  /** The cells of a table, row by row. */
  rows?: Span[][][]
  /** The first row of a table is its header. */
  header?: boolean
  /** The page a "page" block leads to. */
  page?: string
  database?: Database
}

export type ColumnType = "title" | "text" | "number" | "select" | "status" | "date" | "person" | "check"
export type Column = { id: string; name: string; type: ColumnType; width?: number; options?: { id: string; name: string; color: Tint }[] }
export type Cell = string | number | boolean | null | undefined
/** A line of a database. It opens as a small page of its own, with `blocks` as its text. */
export type Line = { id: string; cells: Record<string, Cell>; blocks?: Block[] }
export type FilterOp = "is" | "is-not" | "contains" | "empty" | "not-empty"
export type DatabaseView = {
  id: string
  name: string
  type: "table" | "board"
  sort?: { column: string; down?: boolean }
  filters?: { id: string; column: string; op: FilterOp; value: string }[]
  /** The select or status column a board has its lanes from. */
  group?: string
}
export type Database = { name: string; columns: Column[]; lines: Line[]; views: DatabaseView[]; view: string }

export type Person = { id: string; name: string; email?: string; color?: Tint }
export type Message = { id: string; by: string; at: string; text: string }
/** A talk about some words of the page, or about the whole page when no text carries its id. */
export type Thread = { id: string; quote?: string; messages: Message[]; resolved?: boolean }
export type Role = "full" | "edit" | "comment" | "view"
export type Access = { people: { id: string; role: Role }[]; general: "invited" | "workspace" | "link" }
export type Version = { id: string; at: string; by: string[]; title: string; blocks: Block[]; icon?: string; cover?: string }

export type DocPage = {
  id: string
  title: string
  /** An emoji. */
  icon?: string | null
  /** The id of one of the drawn covers, see COVERS. */
  cover?: string | null
  /** How far down the cover is moved, from 0 to 1. */
  coverY?: number | null
  blocks: Block[]
  /** The page it is in. */
  parent?: string | null
  /** "private", "shared" or the id of a team. */
  space: string
  favorite?: boolean
  font?: "default" | "serif" | "mono"
  small?: boolean
  wide?: boolean
  locked?: boolean
  trashed?: boolean
  editedAt: string
  editedBy?: string | null
  threads?: Thread[]
  /** Newest first. */
  versions?: Version[]
  access?: Access
}

export type Team = { id: string; name: string; icon?: string }
/** A page to start from. */
export type Template = { id: string; name: string; icon?: string; blocks: Block[] }
/** Where a page goes: into `parent`, or to the top of `space`. `before` is the page it comes before, or the end. */
export type Place = { space: string; parent: string | null; before: string | null }

export type PaperDocsView = "page" | "slash" | "format" | "block-menu" | "comments" | "share" | "page-menu" | "history" | "search" | "database" | "trash" | "inbox"

/* The part of a page the editor changes, in one history. */
type Doc = Pick<DocPage, "title" | "icon" | "cover" | "coverY" | "blocks">

/* ------------------------------------------------- The model: rich text */

const MARKS = ["bold", "italic", "underline", "strike", "code", "link", "color", "back", "comment"] as const

const textOf = (spans: Span[] = []) => spans.map((span) => span.text).join("")
const sameMarks = (a: Marks, b: Marks) => MARKS.every((mark) => a[mark] === b[mark])
const marksOf = (span: Span): Marks => {
  const marks: Marks & { text?: string } = { ...span }
  delete marks.text
  return marks
}

/** Drops empty spans and joins neighbours that carry the same marks. */
function tidy(spans: Span[]) {
  const out: Span[] = []
  for (const span of spans) {
    if (!span.text) continue
    const last = out.at(-1)
    if (last && sameMarks(last, span)) out[out.length - 1] = { ...last, text: last.text + span.text }
    else out.push(span)
  }
  return out
}

function cut(spans: Span[], from: number, to = Infinity) {
  const out: Span[] = []
  let at = 0
  for (const span of spans) {
    const start = Math.max(from - at, 0)
    const end = Math.min(to - at, span.text.length)
    if (start < end) out.push({ ...span, text: span.text.slice(start, end) })
    at += span.text.length
  }
  return out
}

const splice = (spans: Span[], from: number, to: number, add: Span[] = []) => tidy([...cut(spans, 0, from), ...add, ...cut(spans, to)])

const setMarks = (spans: Span[], from: number, to: number, marks: Marks) =>
  splice(
    spans,
    from,
    to,
    cut(spans, from, to).map((span) => {
      const next = { ...span, ...marks }
      for (const mark of MARKS) if (next[mark] === undefined) delete next[mark]
      return next
    })
  )

/** What newly typed text takes on: the marks of the letter before it. A link, code and a comment end where they end. */
function marksAt(spans: Span[], at: number): Marks {
  const before = cut(spans, at - 1, at)[0]
  const after = cut(spans, at, at + 1)[0]
  if (!before) return {}
  const marks = marksOf(before)
  if (marks.link !== after?.link) delete marks.link
  if (marks.code !== after?.code) delete marks.code
  if (marks.comment !== after?.comment) delete marks.comment
  return marks
}

/** The marks every letter of a stretch has. */
function commonMarks(spans: Span[]): Marks {
  if (!spans.length) return {}
  const marks = marksOf(spans[0])
  for (const mark of MARKS) if (spans.some((span) => span[mark] !== marks[mark])) delete marks[mark]
  return marks
}

/** Only these addresses may be opened. Anything else is not made into a link. */
const safeLink = (href: string) => /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim())
function asLink(typed: string) {
  const text = typed.trim()
  if (!text || /\s/.test(text)) return ""
  if (safeLink(text)) return text
  if (/^[^\s@/]+@[^\s@]+\.[a-z]{2,}$/i.test(text)) return `mailto:${text}`
  return /^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(text) ? `https://${text}` : ""
}

/* ---------------------------------------------------- The model: blocks */

/** A place in the text: the title, a block, or a cell as "block|row|column". */
type Point = { leaf: string; at: number }
type Sel = { anchor: Point; focus: Point }

const TITLE = "title"
const cellKey = (id: string, row: number, column: number) => `${id}|${row}|${column}`
const blockOf = (leaf: string) => leaf.split("|")[0]
const isCell = (leaf: string) => leaf.includes("|")
const caret = (leaf: string, at: number): Sel => ({ anchor: { leaf, at }, focus: { leaf, at } })
const isCaret = (sel: Sel) => sel.anchor.leaf === sel.focus.leaf && sel.anchor.at === sel.focus.at
const sameSel = (a: Sel | null, b: Sel | null) =>
  a === b || (!!a && !!b && a.anchor.leaf === b.anchor.leaf && a.anchor.at === b.anchor.at && a.focus.leaf === b.focus.leaf && a.focus.at === b.focus.at)

const NO_TEXT = new Set<BlockType>(["divider", "table", "page", "database"])
const hasText = (block?: Block) => !!block && !NO_TEXT.has(block.type)
const isList = (block?: Block) => !!block && (block.type === "bullet" || block.type === "number" || block.type === "todo")
const depthOf = (block?: Block) => block?.depth ?? 0
const newBlock = (type: BlockType = "text", more: Partial<Block> = {}): Block => ({ id: newId("block"), type, ...(NO_TEXT.has(type) ? {} : { text: [] }), ...more })

/** No block sits more than one step deeper than the one above it. */
function settle(blocks: Block[]) {
  let above = -1
  return blocks.map((block) => {
    const depth = Math.min(depthOf(block), above + 1)
    above = depth
    return depth === depthOf(block) ? block : { ...block, depth: depth || undefined }
  })
}

/** Where a block and everything in it ends. */
function endOf(blocks: Block[], index: number) {
  let end = index + 1
  while (end < blocks.length && depthOf(blocks[end]) > depthOf(blocks[index])) end += 1
  return end
}

/** The blocks that show, without what is in a closed toggle. */
function shown(blocks: Block[]) {
  const out: Block[] = []
  for (let n = 0; n < blocks.length; n += 1) {
    out.push(blocks[n])
    if (blocks[n].type === "toggle" && !blocks[n].open) n = endOf(blocks, n) - 1
  }
  return out
}

function readLeaf(doc: Doc, leaf: string): Span[] {
  if (leaf === TITLE) return doc.title ? [{ text: doc.title }] : []
  const [id, row, column] = leaf.split("|")
  const block = doc.blocks.find((b) => b.id === id)
  return (row === undefined ? block?.text : block?.rows?.[+row]?.[+column]) ?? []
}

const patchBlock = (doc: Doc, id: string, patch: Partial<Block>): Doc => ({ ...doc, blocks: doc.blocks.map((block) => (block.id === id ? { ...block, ...patch } : block)) })

function writeLeaf(doc: Doc, leaf: string, spans: Span[]): Doc {
  if (leaf === TITLE) return { ...doc, title: textOf(spans).replace(/\s*\n\s*/g, " ") }
  const [id, row, column] = leaf.split("|")
  if (row === undefined) return patchBlock(doc, id, { text: spans })
  const rows = doc.blocks.find((b) => b.id === id)?.rows ?? []
  return patchBlock(doc, id, { rows: rows.map((cells, r) => (r === +row ? cells.map((cell, c) => (c === +column ? spans : cell)) : cells)) })
}

/** The two ends of a selection in the order of the page. */
function inOrder(doc: Doc, { anchor, focus }: Sel): [Point, Point] {
  const place = (point: Point) => (point.leaf === TITLE ? -1 : doc.blocks.findIndex((block) => block.id === blockOf(point.leaf)))
  const turned = anchor.leaf === focus.leaf ? anchor.at > focus.at : place(anchor) > place(focus)
  return turned ? [focus, anchor] : [anchor, focus]
}

type Change = { doc: Doc; sel: Sel | null }

/** Takes out what is selected. What is left of the last line joins the first. */
function removeRange(doc: Doc, sel: Sel): Change {
  const [from, to] = inOrder(doc, sel)
  if (from.leaf === to.leaf || isCell(from.leaf) || isCell(to.leaf)) {
    const end = from.leaf === to.leaf ? to.at : Infinity
    return { doc: writeLeaf(doc, from.leaf, splice(readLeaf(doc, from.leaf), from.at, end)), sel: caret(from.leaf, from.at) }
  }
  const last = doc.blocks.findIndex((block) => block.id === to.leaf)
  const joined = [...cut(readLeaf(doc, from.leaf), 0, from.at), ...cut(readLeaf(doc, to.leaf), to.at)]
  const first = from.leaf === TITLE ? -1 : doc.blocks.findIndex((block) => block.id === from.leaf)
  const blocks = settle([...doc.blocks.slice(0, first + 1), ...doc.blocks.slice(last + 1)])
  return { doc: writeLeaf({ ...doc, blocks }, from.leaf, tidy(joined)), sel: caret(from.leaf, from.at) }
}

/** The caret after a removal, for changes that write at one place. */
const asCaret = (doc: Doc, sel: Sel): { doc: Doc; at: Point } => {
  if (isCaret(sel)) return { doc, at: sel.anchor }
  const next = removeRange(doc, sel)
  return { doc: next.doc, at: next.sel!.anchor }
}

function insertSpans(doc: Doc, sel: Sel, spans: Span[]): Change {
  const { doc: base, at } = asCaret(doc, sel)
  const next = writeLeaf(base, at.leaf, splice(readLeaf(base, at.leaf), at.at, at.at, spans))
  return { doc: next, sel: caret(at.leaf, at.at + textOf(spans).length) }
}

const insertAt = (doc: Doc, index: number, ...blocks: Block[]): Doc => ({ ...doc, blocks: settle([...doc.blocks.slice(0, index), ...blocks, ...doc.blocks.slice(index)]) })

/** Enter. */
function breakLine(doc: Doc, sel: Sel): Change {
  const { doc: base, at } = asCaret(doc, sel)
  const spans = readLeaf(base, at.leaf)
  const head = cut(spans, 0, at.at)
  const tail = cut(spans, at.at)
  if (at.leaf === TITLE) {
    const block = newBlock("text", { text: tail })
    return { doc: insertAt({ ...base, title: textOf(head) }, 0, block), sel: caret(block.id, 0) }
  }
  const [id, row, column] = at.leaf.split("|")
  const index = base.blocks.findIndex((b) => b.id === id)
  const block = base.blocks[index]
  if (row !== undefined) {
    if (+row + 1 < (block.rows?.length ?? 0)) return { doc: base, sel: caret(cellKey(id, +row + 1, +column), 0) }
    return writeBelow(base, id)
  }
  const text = textOf(spans)
  if (block.type === "code" || block.type === "callout") {
    /* An empty last line is the way out of the box. */
    if (at.at === text.length && text.endsWith("\n")) {
      const next = newBlock("text", { depth: block.depth })
      return { doc: insertAt(writeLeaf(base, id, splice(spans, text.length - 1, text.length)), endOf(base.blocks, index), next), sel: caret(next.id, 0) }
    }
    const indent = block.type === "code" ? (/^[ \t]*/.exec(text.slice(text.lastIndexOf("\n", at.at - 1) + 1, at.at))?.[0] ?? "") : ""
    return insertSpans(base, caret(id, at.at), [{ ...(block.type === "code" ? {} : marksAt(spans, at.at)), text: `\n${indent}` }])
  }
  if (!text) {
    if (depthOf(block)) return { doc: shiftDepth(base, [id], -1), sel: caret(id, 0) }
    if (block.type !== "text") return { doc: patchBlock(base, id, { type: "text", checked: undefined, open: undefined }), sel: caret(id, 0) }
  }
  /* At the start of a line the new one comes above, so the block keeps its id, its comments and what is in it. */
  if (!at.at && text) {
    const above = newBlock(isList(block) ? block.type : "text", { depth: block.depth })
    return { doc: insertAt(base, index, above), sel: caret(id, 0) }
  }
  const kept = writeLeaf(base, id, head)
  if (block.type === "toggle" && block.open) {
    const inside = newBlock("text", { text: tail, depth: depthOf(block) + 1 })
    return { doc: insertAt(kept, index + 1, inside), sel: caret(inside.id, 0) }
  }
  const same = isList(block) || block.type === "toggle" || (tail.length > 0 && block.type !== "quote")
  const next = newBlock(same ? block.type : "text", { text: tail, depth: block.depth, ...(same && { color: block.color, back: block.back }) })
  return { doc: insertAt(kept, block.type === "toggle" ? endOf(base.blocks, index) : index + 1, next), sel: caret(next.id, 0) }
}

/** A line to write on after a block: the one that is there and empty, or a new one. */
function writeBelow(doc: Doc, id: string): Change {
  const index = doc.blocks.findIndex((block) => block.id === id)
  const end = endOf(doc.blocks, index)
  const after = doc.blocks[end]
  if (after?.type === "text" && !textOf(after.text)) return { doc, sel: caret(after.id, 0) }
  const block = newBlock("text", { depth: doc.blocks[index]?.depth })
  return { doc: insertAt(doc, end, block), sel: caret(block.id, 0) }
}

/** Backspace at the start of a line. Answers the id to select when the thing above has no text to join. */
function joinBack(doc: Doc, leaf: string): Change | { select: string; doc: Doc } | null {
  if (leaf === TITLE || isCell(leaf)) return null
  const index = doc.blocks.findIndex((block) => block.id === leaf)
  const block = doc.blocks[index]
  if (block.type !== "text") return { doc: patchBlock(doc, leaf, { type: "text", checked: undefined, open: undefined }), sel: caret(leaf, 0) }
  if (depthOf(block) && endOf(doc.blocks, index) === index + 1 && depthOf(doc.blocks[index + 1]) < depthOf(block)) return { doc: shiftDepth(doc, [leaf], -1), sel: caret(leaf, 0) }
  const visible = shown(doc.blocks)
  const above = visible[visible.findIndex((other) => other.id === leaf) - 1]
  const without = { ...doc, blocks: settle(doc.blocks.filter((other) => other.id !== leaf)) }
  if (above && !hasText(above)) return { select: above.id, doc: textOf(block.text) ? doc : without }
  const into = above ? above.id : TITLE
  const spans = readLeaf(doc, into)
  return { doc: writeLeaf(without, into, tidy([...spans, ...(block.text ?? [])])), sel: caret(into, textOf(spans).length) }
}

/** Delete at the end of a line pulls the next one up. */
function joinNext(doc: Doc, leaf: string): Change | { select: string; doc: Doc } | null {
  if (isCell(leaf)) return null
  const visible = shown(doc.blocks)
  const next = visible[leaf === TITLE ? 0 : visible.findIndex((block) => block.id === leaf) + 1]
  if (!next) return null
  if (!hasText(next)) return { select: next.id, doc }
  const spans = readLeaf(doc, leaf)
  const without = { ...doc, blocks: settle(doc.blocks.filter((block) => block.id !== next.id)) }
  return { doc: writeLeaf(without, leaf, tidy([...spans, ...(next.text ?? [])])), sel: caret(leaf, textOf(spans).length) }
}

/** The blocks picked, and everything in them, in the order of the page. */
function withInside(blocks: Block[], ids: string[]) {
  const all = new Set<string>()
  blocks.forEach((block, n) => {
    if (ids.includes(block.id)) for (const inside of blocks.slice(n, endOf(blocks, n))) all.add(inside.id)
  })
  return all
}

function shiftDepth(doc: Doc, ids: string[], by: number): Doc {
  const all = withInside(doc.blocks, ids)
  return { ...doc, blocks: settle(doc.blocks.map((block) => (all.has(block.id) ? { ...block, depth: Math.min(Math.max(depthOf(block) + by, 0), 8) || undefined } : block))) }
}

function dropBlocks(doc: Doc, ids: string[]): Doc {
  const all = withInside(doc.blocks, ids)
  return { ...doc, blocks: settle(doc.blocks.filter((block) => !all.has(block.id))) }
}

/** A copy with ids of its own. A comment stays with the first text it was made on. */
function copyBlocks(blocks: Block[]): Block[] {
  return blocks.map((block) => ({ ...block, id: newId("block"), ...(block.text && { text: tidy(block.text.map((span) => ({ ...span, comment: undefined }))) }) }))
}

function duplicateBlocks(doc: Doc, ids: string[]): { doc: Doc; ids: string[] } {
  const all = withInside(doc.blocks, ids)
  const copies = copyBlocks(doc.blocks.filter((block) => all.has(block.id)))
  const last = doc.blocks.findLastIndex((block) => all.has(block.id))
  return { doc: insertAt(doc, last + 1, ...copies), ids: copies.map((block) => block.id) }
}

/** Puts blocks before `before`, or at the end, `depth` steps in. */
function moveBlocks(doc: Doc, ids: string[], before: string | null, depth: number): Doc {
  const all = withInside(doc.blocks, ids)
  if (before && all.has(before)) return doc
  const moving = doc.blocks.filter((block) => all.has(block.id))
  const rest = doc.blocks.filter((block) => !all.has(block.id))
  const by = depth - depthOf(moving[0])
  const index = before ? rest.findIndex((block) => block.id === before) : rest.length
  return insertAt({ ...doc, blocks: rest }, index, ...moving.map((block) => ({ ...block, depth: Math.max(depthOf(block) + by, 0) || undefined })))
}

/** One step up or down among the blocks at the same depth. */
function nudgeBlocks(doc: Doc, ids: string[], up: boolean): Doc {
  const all = withInside(doc.blocks, ids)
  const first = doc.blocks.findIndex((block) => all.has(block.id))
  const last = doc.blocks.findLastIndex((block) => all.has(block.id))
  const depth = depthOf(doc.blocks[first])
  if (up) {
    let above = first - 1
    while (above > 0 && depthOf(doc.blocks[above]) > depth) above -= 1
    return above < 0 ? doc : moveBlocks(doc, ids, doc.blocks[above].id, Math.min(depth, depthOf(doc.blocks[above])))
  }
  const below = doc.blocks[last + 1]
  if (!below) return doc
  return moveBlocks(doc, ids, doc.blocks[endOf(doc.blocks, last + 1)]?.id ?? null, Math.min(depth, depthOf(below)))
}

function turnInto(doc: Doc, ids: string[], type: BlockType): Doc {
  return {
    ...doc,
    blocks: doc.blocks.map((block) => {
      if (!ids.includes(block.id) || !hasText(block) || block.type === type) return block
      const text = type === "code" ? (textOf(block.text) ? [{ text: textOf(block.text) }] : []) : block.text
      return { ...block, type, text, checked: undefined, open: type === "toggle" || undefined, icon: type === "callout" ? (block.icon ?? "💡") : undefined }
    }),
  }
}

/** Paste: the first block joins the line the caret is in, and what was after the caret comes after the last one. */
function insertBlocks(doc: Doc, sel: Sel, pasted: Block[]): Change {
  const { doc: base, at } = asCaret(doc, sel)
  const blocks = copyBlocks(pasted)
  const here = base.blocks.find((block) => block.id === at.leaf)
  if (!blocks.length) return { doc: base, sel: caret(at.leaf, at.at) }
  if (isCell(at.leaf) || here?.type === "code") return insertSpans(base, caret(at.leaf, at.at), [{ text: toText(blocks) }])
  const spans = readLeaf(base, at.leaf)
  if (blocks.length === 1 && blocks[0].type === "text") return insertSpans(base, caret(at.leaf, at.at), blocks[0].text ?? [])

  const head = cut(spans, 0, at.at)
  const tail = cut(spans, at.at)
  const depth = depthOf(here)
  const list: Block[] = blocks.map((block) => ({ ...block, depth: depthOf(block) + depth || undefined }))
  let next = base
  let index = here ? base.blocks.indexOf(here) + 1 : 0
  if (here && !head.length && (here.type === "text" || list[0].type !== "text")) {
    next = { ...base, blocks: base.blocks.filter((block) => block.id !== here.id) }
    index -= 1
    /* The line keeps its id when it can, so a link to it still works. */
    if (hasText(list[0])) list[0] = { ...list[0], id: here.id }
  } else if (list[0].type === "text") {
    next = writeLeaf(base, at.leaf, tidy([...head, ...(list.shift()!.text ?? [])]))
  } else next = writeLeaf(base, at.leaf, head)
  let end: Point = { leaf: at.leaf, at: textOf(readLeaf(next, at.leaf)).length }
  const last = list.at(-1)
  if (last && hasText(last)) {
    end = { leaf: last.id, at: textOf(last.text).length }
    if (tail.length) list[list.length - 1] = { ...last, text: tidy([...(last.text ?? []), ...tail]) }
  } else if (last || tail.length) {
    const rest = newBlock("text", { text: tail, depth: depth || undefined })
    list.push(rest)
    end = { leaf: rest.id, at: 0 }
  }
  return { doc: insertAt(next, index, ...list), sel: { anchor: end, focus: end } }
}

/** The part of the page that is selected, as blocks of their own. */
function copyRange(doc: Doc, sel: Sel): Block[] {
  const [from, to] = inOrder(doc, sel)
  if (from.leaf === to.leaf) {
    const block = doc.blocks.find((b) => b.id === from.leaf)
    const text = cut(readLeaf(doc, from.leaf), from.at, to.at)
    const whole = block && from.at === 0 && to.at === textOf(block.text).length
    return [whole ? { ...block, depth: undefined } : { id: "copy", type: "text", text }]
  }
  const first = doc.blocks.findIndex((block) => block.id === from.leaf)
  const last = doc.blocks.findIndex((block) => block.id === to.leaf)
  const blocks = doc.blocks.slice(Math.max(first, 0), last + 1).map((block) => {
    if (block.id === from.leaf) return { ...block, type: from.at ? ("text" as const) : block.type, text: cut(block.text ?? [], from.at) }
    return block.id === to.leaf ? { ...block, text: cut(block.text ?? [], 0, to.at) } : block
  })
  if (from.leaf === TITLE) blocks.unshift({ id: "copy", type: "text", text: cut(readLeaf(doc, TITLE), from.at) })
  const least = Math.min(...blocks.map(depthOf))
  return blocks.map((block) => ({ ...block, depth: depthOf(block) - least || undefined }))
}

/** What typing "# " and its like at the start of a line turns it into. */
function lineShortcut(typed: string): Partial<Block> | null {
  if (/^#{1,3}$/.test(typed)) return { type: `h${typed.length as 1 | 2 | 3}` }
  if (/^[-*+]$/.test(typed)) return { type: "bullet" }
  if (/^(1|a)[.)]$/.test(typed)) return { type: "number" }
  if (/^\[ ?\]$/.test(typed)) return { type: "todo" }
  if (/^\[x\]$/i.test(typed)) return { type: "todo", checked: true }
  if (typed === ">") return { type: "toggle", open: true }
  if (typed === '"' || typed === "“" || typed === "|") return { type: "quote" }
  return null
}

/** **bold**, *italic*, _italic_, ~~struck~~ and `code`, once the closing sign is typed. */
const INLINE: [RegExp, Marks][] = [
  [/\*\*([^*\s](?:[^*]*[^*\s])?)\*\*$/, { bold: true }],
  [/(?<![*\w])\*([^*\s](?:[^*]*[^*\s])?)\*$/, { italic: true }],
  [/(?<![_\w])_([^_\s](?:[^_]*[^_\s])?)_$/, { italic: true }],
  [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, { strike: true }],
  [/`([^`]+)`$/, { code: true }],
]

/* ----------------------------------- The model: text, Markdown and HTML */

function inlineMarkdown(span: Span) {
  const { text } = span
  if (!text.trim()) return text
  if (span.code) return `\`${text}\``
  const [, before, words, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text)!
  let out = words
  if (span.bold) out = `**${out}**`
  if (span.italic) out = `_${out}_`
  if (span.strike) out = `~~${out}~~`
  if (span.link) out = `[${out}](${span.link})`
  return before + out + after
}

/** Blocks as plain text with the signs of a list. `rich` writes Markdown, with the marks and the headings. */
function toText(blocks: Block[], rich = false, titleOf: (id: string) => string = () => "") {
  const counts: number[] = []
  return blocks
    .map((block) => {
      const depth = depthOf(block)
      counts.length = depth + 1
      counts[depth] = block.type === "number" ? (counts[depth] ?? 0) + 1 : 0
      const words = rich && block.type !== "code" ? (block.text ?? []).map(inlineMarkdown).join("") : textOf(block.text)
      const pad = "  ".repeat(depth)
      const line = (sign: string) => pad + sign + words.replace(/\n/g, `\n${pad}`)
      if (block.type === "bullet") return line("- ")
      if (block.type === "number") return line(`${counts[depth]}. `)
      if (block.type === "todo") return line(block.checked ? "[x] " : "[ ] ")
      if (block.type === "divider") return `${pad}---`
      if (block.type === "page") return line(titleOf(block.page ?? "") || "Page")
      if (block.type === "table") return (block.rows ?? []).map((row) => row.map(textOf).join(rich ? " | " : "\t")).join("\n")
      if (block.type === "database" && block.database) {
        const { name, columns, lines } = block.database
        return [name, columns.map((c) => c.name).join("\t"), ...lines.map((l) => columns.map((c) => cellText(c, l.cells[c.id])).join("\t"))].join("\n")
      }
      if (!rich) return line("")
      if (block.type === "code") return `\`\`\`${block.language ?? ""}\n${words}\n\`\`\``
      if (block.type === "h1" || block.type === "h2" || block.type === "h3") return `${"#".repeat(+block.type[1])} ${words}`
      return block.type === "quote" ? `> ${words.replace(/\n/g, "\n> ")}` : line("")
    })
    .join("\n")
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]!)

/** For the clipboard, so another editor keeps the headings, lists and marks. It is never drawn here. */
function toHtml(blocks: Block[]) {
  const spans = (list: Span[] = []) =>
    list
      .map((span) => {
        let out = escapeHtml(span.text).replace(/\n/g, "<br>")
        if (span.code) out = `<code>${out}</code>`
        if (span.bold) out = `<strong>${out}</strong>`
        if (span.italic) out = `<em>${out}</em>`
        if (span.underline) out = `<u>${out}</u>`
        if (span.strike) out = `<s>${out}</s>`
        return span.link ? `<a href="${escapeHtml(span.link)}">${out}</a>` : out
      })
      .join("")
  return blocks
    .map((block) => {
      const words = spans(block.text)
      if (block.type === "bullet" || block.type === "todo") return `<ul><li>${words}</li></ul>`
      if (block.type === "number") return `<ol><li>${words}</li></ol>`
      if (block.type === "divider") return "<hr>"
      if (block.type === "quote") return `<blockquote>${words}</blockquote>`
      if (block.type === "code") return `<pre><code>${escapeHtml(textOf(block.text))}</code></pre>`
      if (block.type === "table") return `<table>${(block.rows ?? []).map((row) => `<tr>${row.map((cell) => `<td>${spans(cell)}</td>`).join("")}</tr>`).join("")}</table>`
      return /^h[1-3]$/.test(block.type) ? `<${block.type}>${words}</${block.type}>` : `<p>${words}</p>`
    })
    .join("")
}

/** Plain text of several lines. Each line is a block, and the signs of a list are read. */
function fromText(text: string): Block[] {
  const out: Block[] = []
  let code: string[] | null = null
  for (const raw of text.replace(/\r\n?/g, "\n").replace(/\n+$/, "").split("\n")) {
    if (/^\s*```/.test(raw)) {
      if (code) out.push(newBlock("code", { text: code.length ? [{ text: code.join("\n") }] : [] }))
      code = code ? null : []
      continue
    }
    if (code) {
      code.push(raw)
      continue
    }
    const [, space, sign, words] = /^(\s*)(?:(#{1,3}|[-*+•](?: \[[ xX]?\])?|\d+[.)]|\[[ xX]?\]|>)\s+)?(.*)$/.exec(raw)!
    if (/^-{3,}$/.test(raw.trim())) {
      out.push(newBlock("divider"))
      continue
    }
    if (!raw.trim()) continue
    let type: BlockType = "text"
    if (sign?.startsWith("#")) type = `h${sign.length as 1 | 2 | 3}`
    else if (sign?.includes("[")) type = "todo"
    else if (sign && /\d/.test(sign)) type = "number"
    else if (sign === ">") type = "quote"
    else if (sign) type = "bullet"
    const depth = sign ? Math.floor(space.replace(/\t/g, "  ").length / 2) : 0
    out.push(newBlock(type, { text: words ? [{ text: words }] : [], depth: depth || undefined, checked: /x/i.test(sign ?? "") || undefined }))
  }
  if (code) out.push(newBlock("code", { text: [{ text: code.join("\n") }] }))
  return settle(out)
}

/** Reads copied HTML into blocks. Only text, known marks and safe links come through, and nothing of it is put on the page. */
function fromHtml(html: string): Block[] {
  const out: Block[] = []
  let line: Block | null = null
  const start = (type: BlockType, depth: number, more: Partial<Block> = {}) => out.push((line = newBlock(type, { depth: depth || undefined, ...more })))
  const TYPES: Record<string, BlockType> = { H1: "h1", H2: "h2", H3: "h3", H4: "h3", H5: "h3", H6: "h3", BLOCKQUOTE: "quote", PRE: "code" }

  function walk(node: Node, marks: Marks, place: { type: BlockType; depth: number; pre?: boolean }) {
    if (node.nodeType === 3) {
      const text = place.pre ? node.nodeValue! : node.nodeValue!.replace(/\s+/g, " ")
      if (!text.trim() && !line?.text?.length) return
      if (!line) start(place.type, place.depth)
      line!.text!.push({ ...(place.pre ? {} : marks), text })
      return
    }
    if (!(node instanceof Element)) return
    const tag = node.tagName
    if (/^(SCRIPT|STYLE|HEAD|TITLE|META|TEMPLATE|NOSCRIPT|SVG|IFRAME|BUTTON|SELECT)$/i.test(tag)) return
    const each = (m = marks, p = place) => node.childNodes.forEach((child) => walk(child, m, p))
    if (tag === "BR") {
      if (line?.text?.length) line.text.push({ text: "\n" })
      return
    }
    if (tag === "HR") {
      out.push(newBlock("divider"))
      line = null
      return
    }
    if (tag === "TABLE") {
      const rows = Array.from(node.querySelectorAll("tr"), (row) => Array.from(row.children, (cell): Span[] => tidy([{ text: (cell.textContent ?? "").replace(/\s+/g, " ").trim() }])))
      const wide = Math.max(0, ...rows.map((row) => row.length))
      if (wide) out.push(newBlock("table", { header: !!node.querySelector("th") || undefined, rows: rows.map((row) => [...row, ...Array.from({ length: wide - row.length }, () => [])]) }))
      line = null
      return
    }
    if (tag === "UL" || tag === "OL") {
      const depth = line && isList(line) ? depthOf(line) + 1 : place.depth
      line = null
      each(marks, { type: tag === "UL" ? "bullet" : "number", depth })
      line = null
      return
    }
    if (tag === "LI") {
      const box = node.querySelector(":scope > input[type=checkbox], :scope > label > input[type=checkbox], :scope > p > input[type=checkbox]")
      start(box ? "todo" : place.type === "number" ? "number" : "bullet", place.depth, box?.hasAttribute("checked") ? { checked: true } : {})
      each(marks, { ...place, type: "text" })
      line = null
      return
    }
    if (TYPES[tag]) {
      start(TYPES[tag], 0)
      each({}, { type: "text", depth: 0, pre: tag === "PRE" })
      line = null
      return
    }
    if (/^(P|DIV|SECTION|ARTICLE|HEADER|FOOTER|MAIN|FIGURE|DL|DT|DD|TR)$/.test(tag)) {
      /* The first paragraph of a list item is that item. */
      const inside = line && isList(line) && !line.text?.length
      if (!inside) line = null
      each()
      if (!inside) line = null
      return
    }
    const next = { ...marks }
    const style = node instanceof HTMLElement ? node.style : null
    if (/^(B|STRONG)$/.test(tag) || Number(style?.fontWeight) >= 600 || style?.fontWeight === "bold") next.bold = true
    if (style?.fontWeight === "normal" || style?.fontWeight === "400") delete next.bold
    if (/^(I|EM)$/.test(tag) || style?.fontStyle === "italic") next.italic = true
    if (tag === "U") next.underline = true
    if (/^(S|DEL|STRIKE)$/.test(tag) || style?.textDecorationLine === "line-through") next.strike = true
    if (/^(CODE|KBD|SAMP|TT)$/.test(tag)) next.code = true
    if (tag === "A" && safeLink(node.getAttribute("href") ?? "") && !node.getAttribute("href")!.startsWith("#")) next.link = node.getAttribute("href")!.trim()
    each(next)
  }

  walk(new DOMParser().parseFromString(html, "text/html").body, {}, { type: "text", depth: 0 })
  return settle(
    out.map((block) => {
      if (!block.text) return block
      const text = tidy(block.text)
      const end = textOf(text).trimEnd().length
      const lead = block.type === "code" ? 0 : textOf(text).length - textOf(text).trimStart().length
      return { ...block, text: tidy(cut(text, lead, end)) }
    })
  ).filter((block) => !block.text || block.text.length)
}

/* ------------------------------------------------ The editor: its store */

type Snapshot = { doc: Doc; sel: Sel | null; picked: string[] }
type EditorState = Snapshot & {
  /** Marks for the next letter, set with a key while nothing is selected. */
  typed: Marks | null
  /** Where the "/" is that opened the menu. */
  slash: Point | null
  focused: boolean
  canUndo: boolean
  canRedo: boolean
  /** Goes up when the caret has to be put where the model says. */
  tick: number
}

/** One page that is open. It outlives the view, so going to another page and back keeps the undo history. */
function createEditor(first: Doc) {
  let past: Snapshot[] = []
  let future: Snapshot[] = []
  let last = { tag: "", at: 0 }
  const listeners = new Set<() => void>()

  const editor = {
    state: { doc: first, sel: null, picked: [], typed: null, slash: null, focused: false, canUndo: false, canRedo: false, tick: 0 } as EditorState,
    box: null as HTMLElement | null,
    composing: false,
    readOnly: false,
    /** The threads that are open. Their words are marked. */
    talks: new Set<string>(),
    /** An open menu takes the arrows, Enter and Escape first. */
    keys: null as ((event: KeyboardEvent) => boolean) | null,
    onEdit: null as ((doc: Doc) => void) | null,

    /** What the view around it decides. */
    tune(options: { readOnly?: boolean; talks?: Set<string>; keys?: ((event: KeyboardEvent) => boolean) | null; onEdit?: ((doc: Doc) => void) | null }) {
      Object.assign(editor, options)
    },
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    set(patch: Partial<EditorState>) {
      editor.state = { ...editor.state, ...patch }
      listeners.forEach((listener) => listener())
    },
    /** Every change of the page goes through here. Changes with the same tag without a pause of half a second are one step to undo. */
    commit(doc: Doc, { sel, picked, tag = "", slash = null }: { sel?: Sel | null; picked?: string[]; tag?: string; slash?: Point | null } = {}) {
      if (editor.readOnly) return
      const { state } = editor
      if (doc !== state.doc) {
        const at = Date.now()
        if (!tag || tag !== last.tag || at - last.at > 500) past = [...past.slice(-199), { doc: state.doc, sel: state.sel, picked: state.picked }]
        last = { tag, at }
        future = []
      }
      const moved = sel !== undefined || picked !== undefined
      editor.set({
        doc,
        sel: sel === undefined ? state.sel : sel,
        picked: picked ?? (sel ? [] : state.picked.filter((id) => doc.blocks.some((block) => block.id === id))),
        typed: null,
        slash,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
        tick: state.tick + (moved ? 1 : 0),
      })
      if (doc !== state.doc) editor.onEdit?.(doc)
    },
    travel(back: boolean) {
      const [from, to] = back ? [past, future] : [future, past]
      const step = from.at(-1)
      if (!step || editor.readOnly || editor.composing) return
      from.pop()
      to.push({ doc: editor.state.doc, sel: editor.state.sel, picked: editor.state.picked })
      last = { tag: "", at: 0 }
      editor.set({ ...step, typed: null, slash: null, canUndo: past.length > 0, canRedo: future.length > 0, tick: editor.state.tick + 1 })
      editor.onEdit?.(step.doc)
    },
    /** The page as the server has it. Only for a page nobody is writing in. */
    load(doc: Doc) {
      past = []
      future = []
      editor.set({ doc, sel: null, picked: [], typed: null, slash: null, canUndo: false, canRedo: false })
    },
  }
  return editor
}
type Editor = ReturnType<typeof createEditor>

function useEditor<T>(editor: Editor, pick: (state: EditorState) => T): T {
  const read = () => pick(editor.state)
  return React.useSyncExternalStore(editor.subscribe, read, read)
}

/* ------------------------------------- The editor: drawing a line of text */

/** How a stretch of text is drawn. The first drawing by React and every later one by hand both read this. */
function shape(span: Span, talks: Set<string>) {
  const talk = span.comment && talks.has(span.comment) ? span.comment : undefined
  if (sameMarks(span, {}) || (span.comment && !talk && sameMarks({ ...span, comment: undefined }, {}))) return null
  return {
    tag: span.link ? ("a" as const) : span.code ? ("code" as const) : ("span" as const),
    href: span.link && safeLink(span.link) ? span.link : undefined,
    talk,
    className: cn(
      span.bold && "font-semibold",
      span.italic && "italic",
      span.link ? "cursor-pointer text-ink-2 underline decoration-ink-3/50 underline-offset-[3px] hover:text-ink" : span.underline && "underline underline-offset-[3px]",
      span.strike && (span.underline || span.link ? "[text-decoration-line:underline_line-through]" : "line-through"),
      span.code && "rounded-[4px] bg-(--code) px-[0.4em] py-[0.2em] [font-family:var(--mono)] text-[85%] text-(--t-red)",
      span.color && TEXT[span.color],
      span.back && cn("rounded-[3px] box-decoration-clone py-[0.15em]", BACK[span.back]),
      talk && "cursor-pointer border-b-2 border-(--note-line) bg-(--note) pb-px"
    ),
  }
}

const TEXT: Record<Tint, string> = {
  gray: "text-(--t-gray)",
  brown: "text-(--t-brown)",
  orange: "text-(--t-orange)",
  yellow: "text-(--t-yellow)",
  green: "text-(--t-green)",
  blue: "text-(--t-blue)",
  purple: "text-(--t-purple)",
  pink: "text-(--t-pink)",
  red: "text-(--t-red)",
}
const BACK: Record<Tint, string> = {
  gray: "bg-(--b-gray)",
  brown: "bg-(--b-brown)",
  orange: "bg-(--b-orange)",
  yellow: "bg-(--b-yellow)",
  green: "bg-(--b-green)",
  blue: "bg-(--b-blue)",
  purple: "bg-(--b-purple)",
  pink: "bg-(--b-pink)",
  red: "bg-(--b-red)",
}
const TAG: Record<Tint, string> = {
  gray: "bg-(--g-gray)",
  brown: "bg-(--g-brown)",
  orange: "bg-(--g-orange)",
  yellow: "bg-(--g-yellow)",
  green: "bg-(--g-green)",
  blue: "bg-(--g-blue)",
  purple: "bg-(--g-purple)",
  pink: "bg-(--g-pink)",
  red: "bg-(--g-red)",
}
const TINTS = Object.keys(TEXT) as Tint[]

/** An empty line, and a line after a line break at the end, need something to stand on. */
const needsFill = (spans: Span[]) => !spans.length || textOf(spans).endsWith("\n")

function drawSpan(span: Span, n: number, talks: Set<string>) {
  const look = shape(span, talks)
  if (!look) return span.text
  const { tag: Tag, talk, ...rest } = look
  return (
    <Tag key={n} {...rest} data-talk={talk}>
      {span.text}
    </Tag>
  )
}

/** Draws a line again, but only when it does not show what it should. What the browser typed is left alone. */
function paint(el: HTMLElement, spans: Span[], talks: Set<string>) {
  const next = spans.map((span) => {
    const look = shape(span, talks)
    if (!look) return document.createTextNode(span.text)
    const node = document.createElement(look.tag)
    node.className = look.className
    if (look.href) node.setAttribute("href", look.href)
    if (look.talk) node.dataset.talk = look.talk
    node.textContent = span.text
    return node
  })
  const nodes: Node[] = needsFill(spans) ? [...next, document.createElement("br")] : next
  /* Two plain stretches side by side, such as before and after a closed comment, are one text. */
  const holder = document.createElement("div")
  holder.append(...nodes)
  holder.normalize()
  el.normalize()
  const same = holder.childNodes.length === el.childNodes.length && Array.from(holder.childNodes).every((node, n) => node.isEqualNode(el.childNodes[n]))
  if (!same) el.replaceChildren(...holder.childNodes)
  el.toggleAttribute("data-empty", !textOf(spans))
}

type LeafProps = Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  editor: Editor
  leaf: string
  spans?: Span[]
  as?: "div" | "h1" | "h2" | "h3" | "h4"
  /** Changes when the open threads do, so their words are drawn again. */
  talks?: string
  /** What an empty line says. `always` shows it without the caret in it. */
  hint?: string
  always?: boolean
}

const NO_SPANS: Span[] = []

/** One line of text. React draws it once, after that `paint` keeps it. */
function Leaf({ editor, leaf, spans = NO_SPANS, as: Tag = "div", talks, hint, always, className, ...rest }: LeafProps) {
  const ref = React.useRef<HTMLDivElement & HTMLHeadingElement>(null)
  const open = React.useMemo(() => new Set(talks?.split(" ")), [talks])
  const here = useEditor(editor, (state) => !!hint && !always && state.focused && state.sel?.focus.leaf === leaf)
  const [first] = React.useState(() => (
    <>
      {spans.map((span, n) => drawSpan(span, n, open))}
      {needsFill(spans) && <br />}
    </>
  ))
  React.useLayoutEffect(() => {
    if (ref.current && !editor.composing) paint(ref.current, spans, open)
  }, [editor, spans, open])
  return (
    <Tag
      ref={ref}
      data-leaf={leaf}
      data-empty={textOf(spans) ? undefined : ""}
      data-ph={hint}
      aria-label={leaf === "title" && !textOf(spans) ? hint : undefined}
      data-here={here ? "" : undefined}
      className={cn(
        "relative min-w-px px-0.5 py-0.5 break-words whitespace-break-spaces outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2",
        "data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:text-ink-3/85 data-empty:before:content-none",
        always ? "data-empty:before:content-[attr(data-ph)]" : "data-here:data-empty:before:content-[attr(data-ph)]",
        className
      )}
      {...rest}
    >
      {first}
    </Tag>
  )
}

/* ---------------------------------- The editor: between the page and the model */

const leafElement = (box: HTMLElement | null, leaf: string) => box?.querySelector<HTMLElement>(`[data-leaf="${CSS.escape(leaf)}"]`) ?? null
const closest = (node: Node | null, selector: string) => (node instanceof Element ? node : node?.parentElement)?.closest<HTMLElement>(selector) ?? null

function pointOf(box: HTMLElement, node: Node | null, offset: number): Point | null {
  if (!node || !box.contains(node)) return null
  let el = closest(node, "[data-leaf]")
  let at = 0
  if (el) {
    const range = document.createRange()
    range.setStart(el, 0)
    range.setEnd(node, offset)
    at = range.toString().length
  } else {
    /* Between two lines: the start of the next one, or the end of the last. */
    const spot = node.childNodes[offset] ?? null
    const leaves = Array.from(box.querySelectorAll<HTMLElement>("[data-leaf]"))
    const next = leaves.find((leaf) => (spot ? spot.contains(leaf) || !!(spot.compareDocumentPosition(leaf) & 4) : !!(node.compareDocumentPosition(leaf) & 4) && !node.contains(leaf)))
    el = next ?? leaves.at(-1) ?? null
    if (!next && el) at = (el.textContent ?? "").length
  }
  return el ? { leaf: el.dataset.leaf!, at } : null
}

function readSelection(box: HTMLElement): Sel | null {
  const selection = document.getSelection()
  if (!selection?.rangeCount) return null
  const anchor = pointOf(box, selection.anchorNode, selection.anchorOffset)
  const focus = pointOf(box, selection.focusNode, selection.focusOffset)
  return anchor && focus && { anchor, focus }
}

function locate(el: HTMLElement, at: number): [Node, number] {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  let left = at
  let last: [Node, number] = [el, 0]
  while (walker.nextNode()) {
    const { length } = walker.currentNode.nodeValue!
    if (left <= length) return [walker.currentNode, left]
    left -= length
    last = [walker.currentNode, length]
  }
  return last
}

/** Puts the caret, or the selection, where the model says. Does nothing when it is there. */
function placeSelection(editor: Editor) {
  const { box, state } = editor
  if (!box || editor.composing) return
  if (state.picked.length) {
    const inside = box.contains(document.activeElement)
    if (!inside || closest(document.activeElement, "[contenteditable=true]")) {
      document.getSelection()?.removeAllRanges()
      box.focus({ preventScroll: true })
    }
    leafSpot(box, state.picked.at(-1)!)
    return
  }
  if (!state.sel) return
  const from = leafElement(box, state.sel.anchor.leaf)
  const to = leafElement(box, state.sel.focus.leaf)
  if (!from || !to) return
  const host = closest(from, "[contenteditable=true]")
  if (host && document.activeElement !== host) host.focus({ preventScroll: true })
  if (!sameSel(readSelection(box), state.sel) || !closest(document.getSelection()!.anchorNode, "[data-leaf]")) {
    document.getSelection()?.setBaseAndExtent(...locate(from, state.sel.anchor.at), ...locate(to, state.sel.focus.at))
  }
  keepInView(box, rangeRect(to))
  /* In a window that is not in front the browser moves the focus without telling anyone. */
  if (!state.focused) editor.set({ focused: true })
}

const leafSpot = (box: HTMLElement, id: string) => {
  const row = box.querySelector<HTMLElement>(`[data-block="${CSS.escape(id)}"]`)
  if (row) keepInView(box, row.getBoundingClientRect())
}

function keepInView(box: HTMLElement, rect: DOMRect) {
  const pane = box.closest<HTMLElement>("[data-pane]")
  if (!pane) return
  const { top, bottom } = pane.getBoundingClientRect()
  const foot = 72 + Number(pane.dataset.foot ?? 0)
  if (rect.bottom > bottom - foot && rect.top > top + 60) pane.scrollTop += rect.bottom - bottom + foot
  else if (rect.top < top + 56 && rect.bottom < bottom - foot) pane.scrollTop -= top + 56 - rect.top
}

/** Where the caret is. A caret in an empty line has no box of its own, the line does. */
function rangeRect(leaf: HTMLElement) {
  const selection = document.getSelection()
  if (selection?.rangeCount && selection.focusNode && leaf.contains(selection.focusNode)) {
    const range = document.createRange()
    range.setStart(selection.focusNode, selection.focusOffset)
    const rect = range.getClientRects()[0] ?? null
    if (rect?.height) return rect
  }
  const box = leaf.getBoundingClientRect()
  const line = parseFloat(getComputedStyle(leaf).lineHeight) || 24
  return new DOMRect(box.x + 2, box.y + 2, 0, line)
}

/** Whether the caret is on the first or the last line that shows. */
function onEdge(leaf: HTMLElement, up: boolean) {
  const rect = rangeRect(leaf)
  const box = leaf.getBoundingClientRect()
  return up ? rect.top - box.top < rect.height * 0.8 : box.bottom - rect.bottom < rect.height * 0.8
}

/* ----------------------------------------------- The editor: what it can do */

/** The stretches a selection is made of, line by line. */
function stretches(doc: Doc, sel: Sel) {
  const [from, to] = inOrder(doc, sel)
  if (from.leaf === to.leaf) return [{ leaf: from.leaf, from: from.at, to: to.at }]
  const first = doc.blocks.findIndex((block) => block.id === blockOf(from.leaf))
  const last = doc.blocks.findIndex((block) => block.id === blockOf(to.leaf))
  const out = from.leaf === TITLE ? [{ leaf: TITLE, from: from.at, to: doc.title.length }] : []
  doc.blocks.slice(Math.max(first, 0), last + 1).forEach((block) => {
    if (hasText(block)) out.push({ leaf: block.id, from: block.id === from.leaf ? from.at : 0, to: block.id === to.leaf ? to.at : textOf(block.text).length })
  })
  return out
}

/** The marks all of the selected text has, or the ones the next letter gets. */
function marksNow({ doc, sel, typed }: EditorState): Marks {
  if (typed) return typed
  if (!sel) return {}
  if (isCaret(sel)) return marksAt(readLeaf(doc, sel.anchor.leaf), sel.anchor.at)
  return commonMarks(stretches(doc, sel).flatMap((part) => (part.leaf === TITLE ? [] : cut(readLeaf(doc, part.leaf), part.from, part.to))))
}

/** Sets marks on the selected text, or for the next letter. A code block and the title stay plain. */
function mark(editor: Editor, marks: Marks) {
  const { doc, sel } = editor.state
  if (!sel || editor.readOnly) return
  if (isCaret(sel)) {
    const next = { ...marksNow(editor.state), ...marks }
    editor.set({ typed: next, tick: editor.state.tick + 1 })
    return
  }
  const next = stretches(doc, sel).reduce((now, part) => {
    if (part.leaf === TITLE || doc.blocks.find((block) => block.id === part.leaf)?.type === "code") return now
    return writeLeaf(now, part.leaf, setMarks(readLeaf(now, part.leaf), part.from, part.to, marks))
  }, doc)
  editor.commit(next, { sel })
}

function toggleMark(editor: Editor, name: "bold" | "italic" | "underline" | "strike" | "code") {
  mark(editor, { [name]: marksNow(editor.state)[name] ? undefined : true })
}

/** The blocks a command is about: the ones picked, or the ones the caret or the selection is in. */
function targets({ doc, sel, picked }: EditorState) {
  if (picked.length) return picked
  if (!sel) return []
  return [...new Set(stretches(doc, sel).map((part) => blockOf(part.leaf)))].filter((id) => id !== TITLE)
}

function pickBlocks(editor: Editor, picked: string[]) {
  editor.set({ picked, sel: null, slash: null, typed: null, tick: editor.state.tick + 1 })
}

/** Keeps what was picked, or the caret, through a change of the blocks. */
function changeBlocks(editor: Editor, doc: Doc) {
  const { sel, picked } = editor.state
  editor.commit(doc, picked.length ? { picked } : { sel })
}

function removeBlocks(editor: Editor, ids: string[]) {
  const { doc } = editor.state
  const next = dropBlocks(doc, ids)
  if (!next.blocks.length) {
    const line = newBlock("text")
    return editor.commit({ ...next, blocks: [line] }, { sel: caret(line.id, 0) })
  }
  const visible = shown(doc.blocks)
  const above = visible[visible.findIndex((block) => ids.includes(block.id)) - 1]
  const stay = above && next.blocks.some((block) => block.id === above.id) ? above : undefined
  if (stay && !hasText(stay)) return editor.commit(next, { picked: [stay.id] })
  editor.commit(next, { sel: caret(stay?.id ?? TITLE, textOf(readLeaf(next, stay?.id ?? TITLE)).length) })
}

/** Turns the line the menu was opened in into something else, or puts it below when there are words in the line. */
function putBlock(editor: Editor, make: Partial<Block> & { type: BlockType }, after?: string): string {
  const { doc, sel, slash } = editor.state
  const id = after ?? blockOf(slash?.leaf ?? sel?.anchor.leaf ?? TITLE)
  let base = doc
  if (slash && sel) base = writeLeaf(doc, slash.leaf, splice(readLeaf(doc, slash.leaf), slash.at, sel.focus.at))
  const here = base.blocks.find((block) => block.id === id)
  const plain = here?.type === "text" && !textOf(here.text)
  let next: Block
  if (here && plain) {
    next = { ...here, ...make, text: NO_TEXT.has(make.type) ? undefined : here.text }
    base = { ...base, blocks: base.blocks.map((block) => (block.id === id ? next : block)) }
  } else {
    next = newBlock(make.type, { depth: here?.depth, ...make })
    base = insertAt(base, here ? endOf(base.blocks, base.blocks.indexOf(here)) : 0, next)
  }
  if (hasText(next)) editor.commit(base, { sel: caret(next.id, 0) })
  else if (next.type === "table") editor.commit(base, { sel: caret(cellKey(next.id, 0, 0), 0) })
  else if (next.type === "divider") {
    const below = writeBelow(base, next.id)
    editor.commit(below.doc, { sel: below.sel })
  } else editor.commit(base, { picked: [next.id] })
  return next.id
}

/* What was copied here. The clipboard only carries its key, so nothing from outside is ever read as blocks. */
let copied: { key: string; blocks: Block[] } | null = null
const COPIED = "application/x-paper-docs"

/** What changed between two texts, the caret being right after the change. */
function difference(before: string, after: string, caretAt: number) {
  const most = Math.min(before.length, after.length)
  let end = 0
  while (end < Math.min(most, after.length - caretAt) && before[before.length - 1 - end] === after[after.length - 1 - end]) end += 1
  let start = 0
  while (start < most - end && before[start] === after[start]) start += 1
  return { from: start, to: before.length - end, text: after.slice(start, after.length - end) }
}

type Acts = {
  menu: () => void
  link: () => void
  comment: () => void
  openTalk: (id: string) => void
  follow: (event: MouseEvent, href: string) => void
  open: (id: string) => void
}

const isMac = () => /Mac|iP(hone|ad|od)/.test(navigator.platform)
const TURN: BlockType[] = ["text", "h1", "h2", "h3", "todo", "bullet", "number", "toggle", "code"]

/** Listens to the page. Letters and accents are the browser's, everything else goes through the model. */
function attach(editor: Editor, box: HTMLElement, acts: { current: Acts }) {
  editor.box = box
  /* A field inside a block, such as the name of a table, is not the page's text. */
  const foreign = (event: Event) => event.target instanceof Element && !!event.target.closest("input, textarea, select, [data-own-keys]")
  const change = (next: Change | null, tag?: string) => next && editor.commit(next.doc, { sel: next.sel, tag })
  const stop = (event: Event) => {
    event.preventDefault()
    return true
  }

  /** Takes over what the browser wrote in a line. */
  function readBack(leaf: string, tag = `type:${leaf}`) {
    const el = leafElement(box, leaf)
    if (!el) return
    const { doc, typed, slash } = editor.state
    const before = readLeaf(doc, leaf)
    const sel = readSelection(box)
    const text = el.textContent ?? ""
    const at = sel?.focus.leaf === leaf ? sel.focus.at : text.length
    const { from, to, text: added } = difference(textOf(before), text, at)
    if (from === to && !added) {
      paint(el, before, editor.talks)
      return
    }
    const plain = leaf === TITLE || doc.blocks.find((block) => block.id === leaf)?.type === "code"
    const marks = plain ? {} : (typed ?? (to > from ? marksAt(before, from + 1) : marksAt(before, from)))
    editor.commit(writeLeaf(doc, leaf, splice(before, from, to, added ? [{ ...marks, text: added }] : [])), { sel: caret(leaf, at), tag, slash: slash && slash.leaf === leaf && at > slash.at ? slash : null })
  }

  /** Signs that turn into something once they are typed. Each is a step of its own, so one undo gives the signs back. */
  function shortcuts(leaf: string, data: string) {
    const { doc, sel } = editor.state
    if (!sel || !isCaret(sel) || leaf === TITLE) return
    const { at } = sel.anchor
    const spans = readLeaf(doc, leaf)
    const block = doc.blocks.find((other) => other.id === leaf)
    if (block?.type === "code") return
    const before = textOf(cut(spans, 0, at))

    if (data === " " && block && block.type !== "callout") {
      const make = lineShortcut(before.slice(0, -1))
      if (make && make.type !== block.type && (block.type === "text" || make.type !== "number")) {
        const next = patchBlock(doc, leaf, { checked: undefined, open: undefined, ...make, text: cut(spans, at) })
        return editor.commit(next, { sel: caret(leaf, 0) })
      }
    }
    if (block?.type === "text" && before === "```") return editor.commit(patchBlock(doc, leaf, { type: "code", text: cut(spans, at) }), { sel: caret(leaf, 0) })
    if (block?.type === "text" && (before === "---" || before === "\u2014-" || before === "--\u2013")) {
      const line = newBlock("divider", { depth: block.depth })
      const index = doc.blocks.indexOf(block)
      return editor.commit(insertAt(writeLeaf(doc, leaf, cut(spans, at)), index, line), { sel: caret(leaf, 0) })
    }
    if ("*_~`".includes(data)) {
      for (const [pattern, marks] of INLINE) {
        const found = pattern.exec(before)
        if (!found) continue
        const from = at - found[0].length
        const words = cut(spans, from + found[0].indexOf(found[1]), from + found[0].indexOf(found[1]) + found[1].length)
        if (words.some((span) => span.code)) return
        const next = splice(spans, from, at, words.map((span) => ({ ...span, ...marks })))
        const end = from + found[1].length
        editor.commit(writeLeaf(doc, leaf, next), { sel: caret(leaf, end) })
        /* What comes next is plain again. */
        editor.set({ typed: marksAt(spans, from) })
        return
      }
    }
    if (data === " ") {
      const word = /(?:^|\s)((?:https?:\/\/|www\.)\S+[^\s.,;:!?)\]'"])\s$/.exec(before)?.[1]
      const from = word ? before.length - 1 - word.length : 0
      if (word && !cut(spans, from, from + word.length).some((span) => span.link || span.code)) {
        editor.commit(writeLeaf(doc, leaf, setMarks(spans, from, from + word.length, { link: asLink(word) })), { sel })
      }
    }
  }

  function backspace(range: Sel | null, forward: boolean) {
    const { doc, sel } = editor.state
    if (!sel) return
    if (!isCaret(sel)) return change(removeRange(doc, sel))
    const { leaf, at } = sel.anchor
    const length = textOf(readLeaf(doc, leaf)).length
    if (forward ? at < length : at > 0) {
      /* The browser knows how far a letter with accents, a word or a line goes. */
      const [from, to] = range && range.anchor.leaf === leaf && range.focus.leaf === leaf && !isCaret(range) ? inOrder(doc, range) : [{ leaf, at: forward ? at : at - 1 }, { leaf, at: forward ? at + 1 : at }]
      const next = removeRange(doc, { anchor: from, focus: to })
      const { slash } = editor.state
      return editor.commit(next.doc, { sel: next.sel, tag: `delete:${leaf}`, slash: slash && from.at > slash.at ? slash : null })
    }
    const next = forward ? joinNext(doc, leaf) : joinBack(doc, leaf)
    if (next && "select" in next) editor.commit(next.doc, { picked: [next.select] })
    else change(next)
  }

  function type(text: string, sel = editor.state.sel) {
    const { doc, typed } = editor.state
    if (!sel) return
    const [from] = inOrder(doc, sel)
    const plain = from.leaf === TITLE || doc.blocks.find((block) => block.id === from.leaf)?.type === "code"
    const marks = plain ? {} : (typed ?? (isCaret(sel) ? marksAt(readLeaf(doc, from.leaf), from.at) : marksAt(readLeaf(doc, from.leaf), from.at + 1)))
    change(insertSpans(doc, sel, [{ ...marks, text }]), `type:${from.leaf}`)
  }

  function beforeInput(event: InputEvent) {
    if (foreign(event) || editor.composing || event.inputType === "insertCompositionText") return
    if (/Composition/.test(event.inputType)) return
    const target = event.getTargetRanges()[0]
    const anchor = target && pointOf(box, target.startContainer, target.startOffset)
    const focus = target && pointOf(box, target.endContainer, target.endOffset)
    const range = anchor && focus ? { anchor, focus } : null
    const now = readSelection(box)
    if (now && !sameSel(now, editor.state.sel)) editor.set({ sel: now })
    const { sel, typed } = editor.state
    if (!sel || editor.readOnly) return event.preventDefault()

    if (event.inputType === "insertText" && event.data && isCaret(sel) && !typed) return
    event.preventDefault()
    switch (event.inputType) {
      case "insertText":
      case "insertReplacementText": {
        const text = event.data ?? event.dataTransfer?.getData("text/plain")
        if (!text) return
        type(text, event.inputType === "insertReplacementText" && range ? range : sel)
        return typedOne(text)
      }
      case "insertParagraph":
        return change(breakLine(editor.state.doc, sel))
      case "insertLineBreak":
        return sel.anchor.leaf === TITLE ? undefined : type("\n")
      case "formatBold":
        return toggleMark(editor, "bold")
      case "formatItalic":
        return toggleMark(editor, "italic")
      case "formatUnderline":
        return toggleMark(editor, "underline")
      case "formatStrikeThrough":
        return toggleMark(editor, "strike")
      case "historyUndo":
        return editor.travel(true)
      case "historyRedo":
        return editor.travel(false)
    }
    if (event.inputType.startsWith("delete")) backspace(range, event.inputType.endsWith("Forward"))
  }

  /** After a letter: the menu of the "/", and the shortcuts. */
  function typedOne(data: string) {
    const { doc, sel } = editor.state
    if (!sel) return
    const { leaf, at } = sel.anchor
    const block = doc.blocks.find((other) => other.id === leaf)
    if (data === "/" && block && block.type !== "code" && /(^|\s)\/$/.test(textOf(cut(readLeaf(doc, leaf), 0, at)))) return editor.set({ slash: { leaf, at: at - 1 } })
    shortcuts(leaf, data)
  }

  function input(event: Event) {
    if (foreign(event) || editor.composing) return
    const leaf = closest(document.getSelection()?.anchorNode ?? null, "[data-leaf]")?.dataset.leaf
    if (!leaf) return
    readBack(leaf)
    const { data, inputType } = event as InputEvent
    if (data && inputType === "insertText") typedOne(data.slice(-1))
  }

  function composeStart(event: Event) {
    if (foreign(event)) return
    const { doc, sel } = editor.state
    /* Over several lines the model makes room first, the browser would tear them apart. */
    if (sel && sel.anchor.leaf !== sel.focus.leaf) {
      change(removeRange(doc, sel))
      /* React draws in a microtask of its own that is already waiting. From then on the line is the browser's. */
      queueMicrotask(() => (editor.composing = true))
    } else editor.composing = true
  }
  function composeEnd(event: Event) {
    if (!editor.composing || foreign(event)) return
    editor.composing = false
    const leaf = closest(document.getSelection()?.anchorNode ?? null, "[data-leaf]")?.dataset.leaf
    if (!leaf) return
    readBack(leaf, "")
    const { data } = event as CompositionEvent
    if (data) typedOne(data.slice(-1))
  }

  /* ---- Keys */

  const word = (step: string) => step.toLowerCase()

  function keysOnBlocks(event: KeyboardEvent, mod: boolean): boolean {
    const { doc, picked } = editor.state
    const visible = shown(doc.blocks)
    const spots = picked.map((id) => visible.findIndex((block) => block.id === id))
    const up = event.key === "ArrowUp" || event.key === "ArrowLeft"
    if (/^Arrow/.test(event.key)) {
      if (mod && event.shiftKey && !editor.readOnly) editor.commit(nudgeBlocks(doc, picked, up), { picked })
      else if (event.shiftKey) {
        const next = visible[spots.at(-1)! + (up ? -1 : 1)]
        if (next) pickBlocks(editor, picked.includes(next.id) ? picked.slice(0, -1) : [...picked, next.id])
      } else {
        const next = visible[up ? Math.min(...spots) - 1 : Math.max(...spots) + 1]
        if (next) pickBlocks(editor, [next.id])
        else if (up) editor.set({ picked: [], sel: caret(TITLE, doc.title.length), tick: editor.state.tick + 1 })
      }
      return stop(event)
    }
    if (event.key === "Escape") {
      const block = visible[spots.at(-1)!]
      editor.set({ picked: [], sel: hasText(block) ? caret(block.id, textOf(block.text).length) : null, tick: editor.state.tick + 1 })
      if (!hasText(block)) box.blur()
      return stop(event)
    }
    if (event.key === "Enter" && !mod) {
      const block = visible[spots.at(-1)!]
      if (block.type === "page" && block.page) acts.current.open(block.page)
      else if (block.type === "table") editor.commit(doc, { sel: caret(cellKey(block.id, 0, 0), 0) })
      else if (hasText(block)) editor.commit(doc, { sel: caret(block.id, textOf(block.text).length) })
      else if (!editor.readOnly) change(writeBelow(doc, block.id))
      return stop(event)
    }
    if (mod && word(event.key) === "a") {
      pickBlocks(editor, visible.map((block) => block.id))
      return stop(event)
    }
    if (editor.readOnly) return false
    if (event.key === "Backspace" || event.key === "Delete") {
      removeBlocks(editor, picked)
      return stop(event)
    }
    if (event.key === "Tab") {
      editor.commit(shiftDepth(doc, picked, event.shiftKey ? -1 : 1), { picked })
      return stop(event)
    }
    if (event.key === "/" ) {
      acts.current.menu()
      return stop(event)
    }
    return false
  }

  function keyDown(event: KeyboardEvent) {
    if (foreign(event) || editor.composing || event.isComposing || event.keyCode === 229) return
    if (editor.keys?.(event)) return void stop(event)
    const mod = isMac() ? event.metaKey : event.ctrlKey
    const now = readSelection(box)
    if (now && !editor.state.picked.length && !sameSel(now, editor.state.sel)) editor.set({ sel: now })
    const { doc, sel, picked } = editor.state
    const key = word(event.key)

    if (mod && key === "z") {
      editor.travel(!event.shiftKey)
      return void stop(event)
    }
    if (mod && key === "y" && !isMac()) {
      editor.travel(false)
      return void stop(event)
    }
    const ids = targets(editor.state)
    if (mod && !editor.readOnly) {
      if (key === "d" && ids.length) {
        const copy = duplicateBlocks(doc, ids)
        editor.commit(copy.doc, { picked: copy.ids })
        return void stop(event)
      }
      if ((key === "/" || event.code === "Slash") && ids.length) {
        acts.current.menu()
        return void stop(event)
      }
      if (key === "enter" && ids.length) {
        const block = doc.blocks.find((other) => other.id === ids[0])
        if (block?.type === "todo") changeBlocks(editor, patchBlock(doc, block.id, { checked: !block.checked || undefined }))
        if (block?.type === "toggle") changeBlocks(editor, patchBlock(doc, block.id, { open: !block.open || undefined }))
        if (block?.type === "page" && block.page) acts.current.open(block.page)
        return void stop(event)
      }
      const turn = event.altKey || (event.shiftKey && !isMac()) ? TURN[Number(/^Digit(\d)$/.exec(event.code)?.[1] ?? -1)] : undefined
      if (turn && ids.length) {
        changeBlocks(editor, turnInto(doc, ids, turn))
        return void stop(event)
      }
    }
    if (picked.length) return void keysOnBlocks(event, mod)
    if (!sel) return
    const { leaf, at } = sel.focus
    const el = leafElement(box, leaf)
    const length = textOf(readLeaf(doc, leaf)).length
    const visible = shown(doc.blocks)
    const place = leaf === TITLE ? -1 : visible.findIndex((block) => block.id === blockOf(leaf))

    if (mod && !event.altKey && !editor.readOnly) {
      const marks = event.shiftKey ? ({ s: "strike", x: "strike" } as const) : ({ b: "bold", i: "italic", u: "underline", e: "code" } as const)
      const name = (marks as Partial<Record<string, "bold" | "italic" | "underline" | "strike" | "code">>)[key]
      if (name && !(event.shiftKey && key === "x" && isCaret(sel))) {
        toggleMark(editor, name)
        return void stop(event)
      }
      if (key === "k" && !event.shiftKey && !isCaret(sel)) {
        acts.current.link()
        return void stop(event)
      }
      if (key === "m" && event.shiftKey && !isCaret(sel)) {
        acts.current.comment()
        return void stop(event)
      }
      if (event.shiftKey && /^Arrow(Up|Down)$/.test(event.key) && ids.length) {
        editor.commit(nudgeBlocks(doc, ids, event.key === "ArrowUp"), { sel })
        return void stop(event)
      }
    }
    /* The first press takes the line, the second every block. */
    if (mod && key === "a") {
      const [from, to] = inOrder(doc, sel)
      if (length && !(from.leaf === to.leaf && from.at === 0 && to.at === length)) editor.set({ sel: { anchor: { leaf, at: 0 }, focus: { leaf, at: length } }, tick: editor.state.tick + 1 })
      else if (visible.length) pickBlocks(editor, visible.map((block) => block.id))
      return void stop(event)
    }
    if (event.key === "Escape") {
      if (place >= 0) pickBlocks(editor, ids.filter((id) => visible.some((block) => block.id === id)))
      else box.querySelector<HTMLElement>("[contenteditable=true]")?.blur()
      return void stop(event)
    }
    if (event.key === "Tab") {
      if (isCell(leaf)) {
        const [id, row, column] = leaf.split("|")
        const rows = visible[place].rows ?? []
        const wide = rows[0]?.length ?? 0
        const next = +row * wide + +column + (event.shiftKey ? -1 : 1)
        if (next >= 0 && next < rows.length * wide) editor.commit(doc, { sel: caret(cellKey(id, Math.floor(next / wide), next % wide), 0) })
        else if (next > 0 && !editor.readOnly) editor.commit(patchBlock(doc, id, { rows: [...rows, Array.from({ length: wide }, () => [])] }), { sel: caret(cellKey(id, rows.length, 0), 0) })
        return void stop(event)
      }
      if (editor.readOnly || leaf === TITLE) return
      if (visible[place].type === "code" && !event.shiftKey) type("  ")
      else editor.commit(shiftDepth(doc, ids, event.shiftKey ? -1 : 1), { sel })
      return void stop(event)
    }
    /* An arrow into something that has no line of its own: a table takes the caret, the rest is picked as a block. */
    if (/^Arrow/.test(event.key) && !event.shiftKey && !mod && !event.altKey && isCaret(sel) && el) {
      const up = event.key === "ArrowUp" || event.key === "ArrowLeft"
      const across = event.key === "ArrowLeft" || event.key === "ArrowRight"
      if (across ? at !== (up ? 0 : length) : !onEdge(el, up)) return
      if (isCell(leaf)) {
        const [id, row, column] = leaf.split("|").map((part, n) => (n ? +part : part)) as [string, number, number]
        const rows = visible[place].rows ?? []
        const wide = rows[0]?.length ?? 0
        const spot = across ? row * wide + column + (up ? -1 : 1) : (row + (up ? -1 : 1)) * wide + column
        if (spot >= 0 && spot < rows.length * wide) {
          const next = cellKey(id, Math.floor(spot / wide), spot % wide)
          editor.commit(doc, { sel: caret(next, up ? textOf(readLeaf(doc, next)).length : 0) })
          return void stop(event)
        }
      }
      const next = visible[place + (up ? -1 : 1)]
      if (!next) {
        if (up && leaf !== TITLE && isCell(leaf)) {
          editor.commit(doc, { sel: caret(TITLE, doc.title.length) })
          stop(event)
        } else if (!up && isCell(leaf) && !editor.readOnly) {
          change(writeBelow(doc, blockOf(leaf)))
          stop(event)
        }
        return
      }
      if (hasText(next)) {
        if (!isCell(leaf)) return
        editor.commit(doc, { sel: caret(next.id, up ? textOf(next.text).length : 0) })
      } else if (next.type === "table") {
        const rows = next.rows ?? []
        const cell = cellKey(next.id, up ? rows.length - 1 : 0, up && across ? (rows[0]?.length ?? 1) - 1 : 0)
        editor.commit(doc, { sel: caret(cell, up ? textOf(readLeaf(doc, cell)).length : 0) })
      } else pickBlocks(editor, [next.id])
      return void stop(event)
    }
  }

  /* ---- Copy, cut and paste */

  function copy(event: ClipboardEvent) {
    if (foreign(event)) return
    const { doc, sel, picked } = editor.state
    const all = withInside(doc.blocks, picked)
    const blocks = picked.length ? doc.blocks.filter((block) => all.has(block.id)) : sel && !isCaret(sel) ? copyRange(doc, sel) : []
    if (!blocks.length || !event.clipboardData) return
    event.preventDefault()
    const least = Math.min(...blocks.map(depthOf))
    copied = { key: newId("copy"), blocks: blocks.map((block) => ({ ...block, depth: depthOf(block) - least || undefined })) }
    event.clipboardData.setData(COPIED, copied.key)
    event.clipboardData.setData("text/plain", blocks.length === 1 && !picked.length ? textOf(blocks[0].text) : toText(copied.blocks))
    event.clipboardData.setData("text/html", toHtml(copied.blocks))
    if (event.type !== "cut" || editor.readOnly) return
    if (picked.length) removeBlocks(editor, picked)
    else if (sel) change(removeRange(doc, sel))
  }

  function insert(data: DataTransfer, sel: Sel) {
    const { doc } = editor.state
    const text = data.getData("text/plain")
    const [from] = inOrder(doc, sel)
    if (from.leaf === TITLE || isCell(from.leaf) || doc.blocks.find((block) => block.id === from.leaf)?.type === "code") {
      const words = from.leaf === TITLE || isCell(from.leaf) ? text.trim().replace(/\s*\n\s*/g, " ") : text.replace(/\r\n?/g, "\n")
      return words ? change(insertSpans(doc, sel, [{ text: words }])) : undefined
    }
    const href = asLink(text)
    if (href && /^(https?:|mailto:)/.test(text.trim())) {
      if (!isCaret(sel)) return mark(editor, { link: href })
      return change(insertSpans(doc, sel, [{ text: text.trim(), link: href }]))
    }
    const own = copied && data.getData(COPIED) === copied.key ? copied.blocks : null
    const html = own ? "" : data.getData("text/html")
    let blocks = own ?? (html ? fromHtml(html) : [])
    if (!blocks.length && text) blocks = /\n/.test(text.trim()) ? fromText(text) : [newBlock("text", { text: [{ text }] })]
    if (blocks.length) change(insertBlocks(doc, sel, blocks))
  }

  function paste(event: ClipboardEvent) {
    if (foreign(event)) return
    event.preventDefault()
    if (!event.clipboardData || editor.readOnly) return
    const { doc, sel, picked } = editor.state
    if (!picked.length) return sel ? insert(event.clipboardData, sel) : undefined
    /* Over blocks it comes after them. */
    const below = writeBelow(doc, picked.at(-1)!)
    change(below)
    insert(event.clipboardData, below.sel!)
  }

  function drop(event: DragEvent) {
    if (foreign(event)) return
    event.preventDefault()
    const spot = document.caretRangeFromPoint?.(event.clientX, event.clientY)
    const point = spot && pointOf(box, spot.startContainer, spot.startOffset)
    if (point && event.dataTransfer && !editor.readOnly) insert(event.dataTransfer, { anchor: point, focus: point })
  }

  /* ---- Where the caret is */

  function selectionChange() {
    if (editor.composing) return
    const sel = readSelection(box)
    /* A field in a block keeps its own caret. */
    if (!sel || closest(document.activeElement, "input, textarea")) return
    const { state } = editor
    if (sameSel(sel, state.sel) && !state.picked.length) return
    if (state.picked.length && document.activeElement === box) return
    const { slash } = state
    editor.set({ sel, picked: [], typed: null, slash: slash && isCaret(sel) && sel.focus.leaf === slash.leaf && sel.focus.at > slash.at ? slash : null })
  }
  const focus = (event: FocusEvent) => {
    const inside = event.type === "focusin" ? !foreign(event) : event.relatedTarget instanceof Node && box.contains(event.relatedTarget)
    if (inside !== editor.state.focused) editor.set({ focused: inside })
  }

  function click(event: MouseEvent) {
    const link = closest(event.target as Node, "a[href]")
    const talk = closest(event.target as Node, "[data-talk]")?.dataset.talk
    if (link && link.closest("[data-leaf]")) {
      event.preventDefault()
      if (isCaret(editor.state.sel ?? caret("", 0))) acts.current.follow(event, link.getAttribute("href")!)
    }
    if (talk && !link) acts.current.openTalk(talk)
  }
  /** Three clicks take the line, and not the start of the next one as a browser does. */
  function mouseDown(event: MouseEvent) {
    const leaf = closest(event.target as Node, "[data-leaf]")?.dataset.leaf
    if (event.detail < 3 || !leaf || event.button) return
    event.preventDefault()
    editor.set({ sel: { anchor: { leaf, at: 0 }, focus: { leaf, at: textOf(readLeaf(editor.state.doc, leaf)).length } }, picked: [], tick: editor.state.tick + 1 })
  }

  const own = new AbortController()
  const { signal } = own
  const on = <K extends keyof HTMLElementEventMap>(name: K, run: (event: HTMLElementEventMap[K]) => void) => box.addEventListener(name, run, { signal })
  on("beforeinput", beforeInput)
  on("input", input)
  on("compositionstart", composeStart)
  on("compositionend", composeEnd)
  on("keydown", keyDown)
  on("copy", copy)
  on("cut", copy)
  on("paste", paste)
  on("drop", drop)
  on("dragstart", (event) => event.preventDefault())
  on("focusin", focus)
  on("focusout", focus)
  on("click", click)
  on("mousedown", mouseDown)
  document.addEventListener("selectionchange", selectionChange, { signal })
  /* Undo works from a cell, a card or a button too, but a field has its own. */
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.defaultPrevented || !(isMac() ? event.metaKey : event.ctrlKey) || event.key.toLowerCase() !== "z") return
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable=true], [role=dialog]")) return
      editor.travel(!event.shiftKey)
      event.preventDefault()
    },
    { signal }
  )
  if (box.contains(document.activeElement)) editor.set({ focused: true })
  return () => {
    own.abort()
    if (editor.box === box) editor.box = null
    editor.composing = false
    editor.set({ focused: false, slash: null })
  }
}

/* ---------------------------------------------------------- Small parts */

/** An icon button with its name in a tooltip. */
function IconButton({ label, shortcut, className, children, ...rest }: { label: string; shortcut?: string } & React.ComponentProps<"button">) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" aria-label={label} className={cn(quietButton, className)} {...rest}>
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent shortcut={shortcut}>{label}</TooltipContent>
    </Tooltip>
  )
}

const PERSON_TINTS: Tint[] = ["blue", "orange", "green", "purple", "pink", "yellow", "red", "brown"]
const tintOf = (person: Person) => person.color ?? PERSON_TINTS[Array.from(person.id).reduce((sum, sign) => sum + sign.charCodeAt(0), 0) % PERSON_TINTS.length]

function Face({ person, size = 24, className }: { person?: Person; size?: number; className?: string }) {
  if (!person) return null
  return (
    <span
      aria-hidden
      className={cn("inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold select-none", TAG[tintOf(person)], className)}
      /* Small letters on a tint, so a step darker than the words of a tag. */
      style={{ color: `color-mix(in srgb, var(--t-${tintOf(person)}), var(--ink) 35%)`, width: size, height: size, fontSize: Math.round(size * 0.42) }}
    >
      {initials(person.name)}
    </span>
  )
}

/** The emoji of a page, or a sheet of paper. */
function PageIcon({ icon, size = 20, full = true }: { icon?: string | null; size?: number; full?: boolean }) {
  return (
    <span aria-hidden className="grid shrink-0 place-items-center leading-none text-ink-3" style={{ width: size, height: size, fontSize: size * 0.8 }}>
      {icon ? <span>{icon}</span> : full ? <FileTextIcon size={Math.round(size * 0.9)} /> : <FileIcon size={Math.round(size * 0.9)} />}
    </span>
  )
}

const titleOf = (page?: { title: string }) => page?.title.trim() || "New page"

/* ---- Time. Everything is told from `now`, so the server and the browser draw the same. */

const minute = 60_000
const watchMinutes = (tell: () => void) => {
  const timer = setInterval(tell, minute / 2)
  return () => clearInterval(timer)
}
/** The time in whole minutes. 0 until the page is in the browser. */
function useNow(now?: string) {
  const clock = React.useSyncExternalStore(
    watchMinutes,
    () => Math.floor(Date.now() / minute) * minute,
    () => 0
  )
  return now ? Date.parse(now) : clock
}
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const longDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
const dayTime = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
function ago(at: string, now: number) {
  const gone = now ? now - Date.parse(at) : Infinity
  if (gone < minute) return "just now"
  if (gone < 60 * minute) return `${Math.floor(gone / minute)}m ago`
  if (gone < 24 * 60 * minute) return `${Math.floor(gone / 60 / minute)}h ago`
  if (gone < 7 * 24 * 60 * minute) return `${Math.floor(gone / 24 / 60 / minute)}d ago`
  return formatDate(at, shortDate)
}

const never = () => () => {}
/** "⌘" on a Mac, "Ctrl+" elsewhere. */
const useMod = () => (React.useSyncExternalStore(never, isMac, () => true) ? "⌘" : "Ctrl+")
function useWidth(query: string) {
  return React.useSyncExternalStore(
    React.useCallback(
      (tell: () => void) => {
        const media = window.matchMedia(query)
        media.addEventListener("change", tell)
        return () => media.removeEventListener("change", tell)
      },
      [query]
    ),
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** Something to place a popup against that is not an element, such as the caret. */
type Spot = { getBoundingClientRect: () => DOMRect }

/** A popup of this screen, with its look. */
function Pop({ className, ...rest }: React.ComponentProps<typeof PopoverContent>) {
  return <PopoverContent data-density="default" align="start" className={cn(pop, "overscroll-contain", className)} {...rest} />
}

function Ask({
  open,
  onClose,
  title,
  text,
  action,
  onAction,
}: {
  open: boolean
  onClose: () => void
  title: string
  text: string
  action: string
  onAction: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={(on) => !on && onClose()}>
      <DialogContent aria-describedby={undefined} showCloseButton={false} data-density="default" className={cn(look, "gap-0 rounded-[12px] border-0 p-5 text-center sm:max-w-[320px]")}>
        <DialogTitle className="text-[15px]">{title}</DialogTitle>
        <p className="mt-1.5 text-[14px] leading-5 text-ink-2">{text}</p>
        <div className="mt-4 grid gap-2">
          <button
            type="button"
            className={cn(plainButton, "text-danger-ink")}
            onClick={() => {
              onAction()
              onClose()
            }}
          >
            {action}
          </button>
          <button type="button" className={plainButton} onClick={onClose}>
            Cancel
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ---- A list of things to do, with a field to search it and lists inside */

type Action = {
  id: string
  label: string
  icon?: React.ReactNode
  /** On the right, such as the keys. */
  hint?: string
  /** More words it is found by. */
  words?: string
  group?: string
  danger?: boolean
  /** The one that is chosen now. */
  picked?: boolean
  /** Draws a switch. The list stays open. */
  on?: boolean
  run?: () => void
  items?: Action[]
}

const found = (query: string, ...texts: (string | undefined)[]) => {
  const all = texts.join(" ").toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => all.includes(word))
}

function Actions({
  label,
  items,
  placeholder,
  head,
  foot,
  onMake,
  onClose,
  onBack,
}: {
  label: string
  items: Action[]
  /** Shows a field to search with. */
  placeholder?: string
  head?: React.ReactNode
  foot?: React.ReactNode
  /** Offers to make what was typed when no row has that name. */
  onMake?: (name: string) => void
  onClose: () => void
  /** For a list inside another: the arrow back. */
  onBack?: () => void
}) {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(placeholder ? -1 : 0)
  const [open, setOpen] = React.useState<string | null>(null)
  const base = React.useRef<HTMLDivElement>(null)
  const words = query.trim()
  /* A search looks in the lists inside too. */
  const make = words && onMake && !items.some((item) => item.label.toLowerCase() === words.toLowerCase()) ? [{ id: "make", label: `Create “${words}”`, icon: <PlusIcon />, run: () => onMake(words) }] : []
  const rows: Action[] = words ? [...items.flatMap((item) => [item, ...(item.items ?? []).map((inside) => ({ ...inside, group: item.label }))]).filter((item) => found(words, item.label, item.words)), ...make] : items
  const at = words ? Math.max(active, 0) : active

  function run(item: Action, byKey = false) {
    if (item.items) return setOpen(item.id)
    item.run?.()
    if (item.on === undefined) onClose()
    else if (byKey) setActive(rows.indexOf(item))
  }
  function onKeyDown(event: React.KeyboardEvent) {
    if (event.nativeEvent.isComposing) return
    const move = (to: number) => {
      event.preventDefault()
      setOpen(null)
      setActive((to + rows.length) % rows.length)
      document.getElementById(`${id}-${(to + rows.length) % rows.length}`)?.scrollIntoView({ block: "nearest" })
    }
    if (!rows.length) return
    if (event.key === "ArrowDown") move(at + 1)
    else if (event.key === "ArrowUp") move(at < 0 ? rows.length - 1 : at - 1)
    else if ((event.key === "Enter" || (event.key === " " && !placeholder) || (event.key === "ArrowRight" && rows[at]?.items)) && rows[at]) {
      event.preventDefault()
      run(rows[at], true)
    } else if (event.key === "ArrowLeft" && onBack) {
      event.preventDefault()
      onBack()
    }
  }
  const list = {
    "aria-label": label,
    "aria-activedescendant": at >= 0 && rows[at] ? `${id}-${at}` : undefined,
    onKeyDown,
  }

  return (
    <div ref={base} className="flex max-h-[inherit] min-h-0 flex-col">
      {placeholder && (
        <div className="p-2 pb-0">
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            value={query}
            placeholder={placeholder}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(event.target.value.trim() ? 0 : -1)
              setOpen(null)
            }}
            className={input}
            {...list}
          />
        </div>
      )}
      {!words && head}
      <div
        id={`${id}-list`}
        role={placeholder ? "listbox" : "menu"}
        tabIndex={placeholder ? undefined : 0}
        ref={(node) => {
          if (!placeholder) node?.focus({ preventScroll: true })
        }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1 outline-none"
        {...(placeholder ? { "aria-label": label } : list)}
      >
        {rows.map((item, n) => (
          <React.Fragment key={`${item.group}-${item.id}`}>
            {item.group !== rows[n - 1]?.group && (
              <div role="presentation" className={cn("px-2 pt-2 pb-1 text-[12px] font-medium text-ink-3", n > 0 && !item.group?.trim() && "mx-1 my-1 h-px bg-line p-0", n === 0 && !item.group?.trim() && "hidden")}>
                {item.group}
              </div>
            )}
            <Row item={item} id={`${id}-${n}`} option={!!placeholder} active={at === n} open={open === item.id} onOpen={(on) => setOpen(on ? item.id : null)} onPoint={() => active !== n && (setActive(n), setOpen(item.items ? item.id : null))} onRun={() => run(item)} onClose={onClose} />
          </React.Fragment>
        ))}
        {!rows.length && <p className="px-2 py-1.5 text-[14px] text-ink-3">No results</p>}
      </div>
      {!words && foot}
    </div>
  )
}

function Row({
  item,
  id,
  option,
  active,
  open,
  onOpen,
  onPoint,
  onRun,
  onClose,
}: {
  item: Action
  id: string
  option: boolean
  active: boolean
  open: boolean
  onOpen: (open: boolean) => void
  onPoint: () => void
  onRun: () => void
  onClose: () => void
}) {
  const row = (
    <div
      id={id}
      role={option ? "option" : item.on === undefined ? (item.picked === undefined ? "menuitem" : "menuitemradio") : "menuitemcheckbox"}
      aria-selected={option ? active : undefined}
      aria-checked={option ? undefined : (item.on ?? item.picked)}
      aria-haspopup={item.items ? "menu" : undefined}
      aria-expanded={item.items ? open : undefined}
      onPointerMove={(event) => event.pointerType === "mouse" && onPoint()}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onRun}
      className={cn("flex min-h-[29px] cursor-pointer items-center gap-2 rounded-[6px] px-2 text-[14px] leading-5 select-none max-sm:min-h-10", active && "bg-hover", item.danger && active && "text-danger-ink")}
    >
      {item.icon && <span className={cn("grid size-5 shrink-0 place-items-center text-ink-2", item.danger && active && "text-danger-ink")}>{item.icon}</span>}
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.hint && <span className="shrink-0 [@media(hover:none)]:hidden text-[12px] text-ink-3">{item.hint}</span>}
      {item.picked && <CheckIcon size={16} />}
      {item.on !== undefined && <Switch checked={item.on} tabIndex={-1} aria-hidden className="pointer-events-none scale-75" />}
      {item.items && <ChevronRightIcon size={14} className="text-ink-3 rtl:-scale-x-100" />}
    </div>
  )
  if (!item.items) return row
  return (
    <Popover open={open} onOpenChange={onOpen}>
      <PopoverAnchor asChild>{row}</PopoverAnchor>
      <Pop
        side="right"
        align="start"
        sideOffset={2}
        alignOffset={-5}
        aria-label={item.label}
        className="flex max-h-[min(420px,var(--radix-popover-content-available-height))] w-[220px] flex-col overflow-hidden"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <Actions label={item.label} items={item.items} onClose={onClose} onBack={() => onOpen(false)} />
      </Pop>
    </Popover>
  )
}

/* ---- Emoji */

/* Each with the words it is found by. */
const EMOJI = [
  "😀 grin happy", "😄 smile happy", "😅 sweat laugh", "😂 joy tears laugh", "🙂 slight smile", "😉 wink", "😍 love eyes", "🤩 star eyes wow", "🤔 thinking hmm", "😴 sleep", "😎 cool sunglasses", "🥳 party", "😬 grimace oops", "😭 cry sad", "😡 angry", "🤯 mind blown",
  "👋 wave hello", "👍 thumbs up yes", "👎 thumbs down no", "👏 clap", "🙌 hands praise", "🙏 thanks please", "💪 strong", "🤝 handshake deal", "✍️ write", "👀 eyes look", "🧠 brain idea", "❤️ heart love", "💛 yellow heart", "💚 green heart", "💙 blue heart",
  "🔥 fire hot", "✨ sparkles new", "⭐ star favorite", "⚡ lightning fast", "💡 light bulb idea lamp", "🏮 lantern lamp light", "🕯️ candle light", "🔦 torch light", "🌞 sun", "🌙 moon night", "☁️ cloud weather", "🌧️ rain", "❄️ snow cold", "🌈 rainbow", "🌊 wave sea",
  "🌱 seedling plant grow", "🌿 herb leaf", "🌳 tree", "🌸 blossom flower", "🌻 sunflower", "🍂 autumn leaves", "🍎 apple fruit", "🍋 lemon", "🥑 avocado", "🍞 bread", "🧀 cheese", "🍕 pizza", "🍜 noodles", "🍰 cake", "☕ coffee", "🍵 tea", "🥂 cheers toast",
  "🐶 dog", "🐱 cat", "🐝 bee", "🦋 butterfly", "🐢 turtle slow", "🐙 octopus", "🦉 owl", "🐳 whale",
  "🏠 house home", "🏢 office building", "🏭 factory", "🏪 shop store", "🗺️ map", "🧭 compass direction", "✈️ plane travel", "🚚 truck delivery", "🚲 bike", "🚀 rocket launch", "⛰️ mountain", "🏕️ camp", "🎡 fair",
  "📌 pin", "📎 paperclip", "📐 triangle ruler measure", "📏 ruler", "✏️ pencil draw", "🖊️ pen", "📝 note memo", "📄 page document", "📚 books library", "📖 book read", "🗂️ folder dividers", "📦 box package parcel", "🧾 receipt invoice", "💳 card payment", "💰 money bag budget", "📊 bar chart numbers", "📈 chart up growth", "📉 chart down", "📅 calendar date", "⏰ alarm clock time", "⏳ hourglass wait", "🔍 search find", "🔒 lock private", "🔑 key", "🔧 wrench tool fix", "🔨 hammer build", "🧰 toolbox", "🪚 saw wood", "🪵 wood log", "🧵 thread sew", "🧪 test experiment", "🎨 palette art design", "🖼️ picture frame", "📷 camera photo", "🎬 film video", "🎤 microphone interview", "🎧 headphones music", "🎯 target goal", "🏆 trophy win", "🎉 party popper launch", "🎁 gift", "📣 megaphone news", "💬 speech chat", "✉️ mail letter", "☎️ telephone", "💻 laptop computer", "🖨️ printer", "🧑‍🍳 cook", "🧑‍🔧 mechanic", "🧑‍🎨 artist", "🧑‍💻 developer", "👥 people team",
  "✅ check done", "☑️ box checked", "❌ cross no", "⚠️ warning careful", "⛔ stop no entry", "❓ question", "❗ exclamation important", "ℹ️ info", "🟢 green circle", "🟡 yellow circle", "🔴 red circle", "🔵 blue circle", "♻️ recycle reuse", "🏁 finish flag", "🚩 red flag",
]

function EmojiPicker({ onPick, onRemove }: { onPick: (emoji: string) => void; onRemove?: () => void }) {
  const [query, setQuery] = React.useState("")
  const grid = React.useRef<HTMLDivElement>(null)
  const list = EMOJI.filter((entry) => found(query.trim(), entry))
  function onKeyDown(event: React.KeyboardEvent) {
    const cells = Array.from(grid.current?.querySelectorAll("button") ?? [])
    const at = cells.indexOf(document.activeElement as HTMLButtonElement)
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 9, ArrowUp: -9 }[event.key]
    if (!by || (at < 0 && event.key !== "ArrowDown")) return
    event.preventDefault()
    if (at >= 0 && at + by < 0) grid.current?.parentElement?.querySelector("input")?.focus()
    else cells[at < 0 ? 0 : Math.min(at + by, cells.length - 1)]?.focus()
  }
  return (
    <div onKeyDown={onKeyDown}>
      <div className="flex gap-2 p-2 pb-1">
        <input
          autoFocus
          aria-label="Search emoji"
          placeholder="Search emoji"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && list[0] && !event.nativeEvent.isComposing && onPick(list[0].split(" ")[0])}
          className={input}
        />
        {onRemove && (
          <button type="button" className={cn(plainButton, "h-7 px-2")} onClick={onRemove}>
            Remove
          </button>
        )}
      </div>
      <div ref={grid} role="group" aria-label="Emoji" className="grid h-[232px] grid-cols-9 content-start overflow-y-auto overscroll-contain p-2 pt-1">
        {list.map((entry) => {
          const [emoji, ...words] = entry.split(" ")
          return (
            <button key={emoji} type="button" tabIndex={-1} aria-label={words.join(" ")} title={words.join(" ")} onClick={() => onPick(emoji)} className="focus-ring-inset grid aspect-square cursor-pointer place-items-center rounded-[6px] text-[21px] leading-none hover:bg-hover">
              {emoji}
            </button>
          )
        })}
        {!list.length && <p className="col-span-9 px-1 py-2 text-[14px] text-ink-3">No results</p>}
      </div>
    </div>
  )
}

/* ---- Covers. Each is drawn, so nothing has to load. */

export type Cover = { id: string; name: string; art: React.ReactNode }

const Art = ({ children }: { children: React.ReactNode }) => (
  <svg aria-hidden viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" className="block size-full">
    {children}
  </svg>
)

/** The covers a page can have. Give the screen more in `covers`. */
export const COVERS: Cover[] = [
  {
    id: "hills",
    name: "Hills",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#f4d9bd" />
        <circle cx="860" cy="150" r="70" fill="#fbeedd" />
        <path d="M0 250Q180 150 380 230T780 210T1200 240V420H0Z" fill="#d99f78" />
        <path d="M0 310Q240 200 520 300T1200 270V420H0Z" fill="#a8694f" />
        <path d="M0 370Q320 290 640 360T1200 340V420H0Z" fill="#5f3d38" />
      </Art>
    ),
  },
  {
    id: "sea",
    name: "Sea",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#dcebf1" />
        {["#b9d8e3", "#8dbfd0", "#5f9fb8", "#3b7d9b", "#245c78"].map((fill, n) => (
          <path key={fill} d={`M0 ${130 + n * 58}q75 -34 150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0V420H0Z`} fill={fill} transform={`translate(${n % 2 ? -60 : 0} 0)`} />
        ))}
      </Art>
    ),
  },
  {
    id: "paper",
    name: "Cut paper",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#efe6da" />
        <path d="M0 0H470Q560 120 430 230T280 420H0Z" fill="#e2725b" />
        <path d="M1200 0H820Q700 140 860 250T980 420H1200Z" fill="#2f5d62" />
        <circle cx="640" cy="215" r="88" fill="#f2b84b" />
        <path d="M560 420q80 -110 160 0Z" fill="#7a9e7e" />
      </Art>
    ),
  },
  {
    id: "tiles",
    name: "Tiles",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#26315c" />
        {Array.from({ length: 40 }, (_, n) => {
          const x = (n % 10) * 120
          const y = Math.floor(n / 10) * 120 - 30
          const fill = ["#f3c969", "#e9724c", "#8fb8de", "#f5efe6"][(n * 7 + Math.floor(n / 10)) % 4]
          return (n * 5 + Math.floor(n / 10) * 3) % 3 ? <path key={n} d={`M${x} ${y}h120a120 120 0 0 1 -120 120Z`} fill={fill} /> : <circle key={n} cx={x + 60} cy={y + 60} r="38" fill={fill} />
        })}
      </Art>
    ),
  },
  {
    id: "night",
    name: "Night",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#1b2038" />
        {Array.from({ length: 46 }, (_, n) => (
          <circle key={n} cx={(n * 263) % 1200} cy={(n * 97) % 260} r={n % 5 ? 1.4 : 2.6} fill="#f7f1dc" opacity={n % 3 ? 0.55 : 0.95} />
        ))}
        <circle cx="930" cy="110" r="46" fill="#f4e6b6" />
        <path d="M0 330L160 230L300 320L470 190L660 330L820 250L980 330L1200 220V420H0Z" fill="#2e3a5f" />
        <path d="M0 380L240 300L460 380L700 290L940 380L1200 310V420H0Z" fill="#131729" />
      </Art>
    ),
  },
  {
    id: "leaves",
    name: "Leaves",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#e6eddc" />
        {Array.from({ length: 24 }, (_, n) => (
          <g key={n} transform={`translate(${(n * 157) % 1240 - 20} ${(n * 113) % 440}) rotate(${(n * 47) % 360}) scale(${1 + (n % 3) * 0.3})`}>
            <path d="M0 -58Q36 -10 0 58Q-36 -10 0 -58Z" fill={["#5c8a5a", "#86a873", "#3d6b50", "#b8c98f"][n % 4]} />
            <path d="M0 -46V70" stroke="#e6eddc" strokeWidth="2.5" />
          </g>
        ))}
      </Art>
    ),
  },
  {
    id: "sunrise",
    name: "Sunrise",
    art: (
      <Art>
        {["#fbe3c0", "#f9cf9c", "#f5b37d", "#ec9068", "#d96c5c"].map((fill, n) => (
          <rect key={fill} y={n * 84} width="1200" height="84" fill={fill} />
        ))}
        <circle cx="600" cy="336" r="118" fill="#fff4dd" />
        <rect y="336" width="1200" height="84" fill="#8e4155" />
        <path d="M500 360h200M530 382h140M560 404h80" stroke="#fff4dd" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
      </Art>
    ),
  },
  {
    id: "stone",
    name: "Stone",
    art: (
      <Art>
        <rect width="1200" height="420" fill="#d8d5cf" />
        <path d="M0 0H760L520 420H0Z" fill="#c5c1b9" />
        <path d="M0 0H330L150 420H0Z" fill="#b1aca2" />
        <path d="M1200 420H700L1200 90Z" fill="#e8e6e1" />
      </Art>
    ),
  },
]

/** A drawn cover, or a picture by its address. */
function CoverArt({ cover, covers, y = 0.5 }: { cover: string; covers: Cover[]; y?: number }) {
  const drawn = covers.find((one) => one.id === cover)
  const move = { objectPosition: `50% ${y * 100}%` }
  // eslint-disable-next-line @next/next/no-img-element -- it runs in any React app
  if (!drawn) return safeLink(cover) ? <img src={cover} alt="" draggable={false} className="size-full object-cover" style={move} /> : null
  /* 45% taller than the page shows, so it can be moved. */
  return (
    <div className="absolute inset-x-0 h-[145%]" style={{ top: `${-45 * y}%` }}>
      {drawn.art}
    </div>
  )
}

/* --------------------------------------------- What the blocks need to know */

type Desk = {
  /** The page that is open. */
  page: string
  title: (id: string) => string
  icon: (id: string) => string | null | undefined
  /** Null when there is no such page. `inside` when it is in the open page. */
  where: (id: string) => "inside" | "elsewhere" | null
  all: { id: string; title: string; icon?: string | null }[]
  people: Person[]
  me?: Person
  now: number
  open: (id: string) => void
  /** Makes a page inside the open one and answers its id. Missing when pages cannot be made. */
  make?: (title?: string) => string
  follow: (event: MouseEvent | React.MouseEvent, href: string) => void
  copyLink: (block?: string) => void
  /** Opens the list of pages to move blocks to. */
  send?: (ids: string[]) => void
}
const DeskContext = React.createContext<Desk | null>(null)
const useDesk = () => React.useContext(DeskContext)!

const KINDS: { type: BlockType; name: string; icon: React.ReactNode; keys: string; words: string }[] = [
  { type: "text", name: "Text", icon: <TypeIcon size={18} />, keys: "", words: "plain paragraph" },
  { type: "h1", name: "Heading 1", icon: <Letters>H1</Letters>, keys: "#", words: "title large h1" },
  { type: "h2", name: "Heading 2", icon: <Letters>H2</Letters>, keys: "##", words: "title medium h2" },
  { type: "h3", name: "Heading 3", icon: <Letters>H3</Letters>, keys: "###", words: "title small h3" },
  { type: "bullet", name: "Bulleted list", icon: <ListIcon size={18} />, keys: "-", words: "unordered points" },
  { type: "number", name: "Numbered list", icon: <ListOrderedIcon size={18} />, keys: "1.", words: "ordered steps" },
  { type: "todo", name: "To-do list", icon: <ListChecksIcon size={18} />, keys: "[]", words: "todo task checkbox check" },
  { type: "toggle", name: "Folding list", icon: <ChevronRightIcon size={18} />, keys: ">", words: "fold hide collapse" },
  { type: "callout", name: "Note box", icon: <InfoIcon size={18} />, keys: "", words: "box note tip" },
  { type: "quote", name: "Quote", icon: <QuoteIcon size={18} />, keys: "“", words: "citation" },
  { type: "code", name: "Code", icon: <CodeIcon size={18} />, keys: "```", words: "snippet program" },
  { type: "table", name: "Table", icon: <TableIcon size={18} />, keys: "", words: "simple grid rows columns" },
  { type: "divider", name: "Divider", icon: <MinusIcon size={18} />, keys: "---", words: "line rule separator" },
]
const CAN_TURN = KINDS.filter((kind) => !NO_TEXT.has(kind.type))
const kindOf = (type?: BlockType) => KINDS.find((kind) => kind.type === type)

function Letters({ children }: { children: string }) {
  return <span className="text-[13px] font-semibold tracking-tight">{children}</span>
}

const tintName = (tint: Tint) => tint[0].toUpperCase() + tint.slice(1)
const Swatch = ({ text, back }: { text?: Tint; back?: Tint }) => (
  <span className={cn("grid size-[22px] place-items-center rounded-[5px] text-[14px] leading-none font-medium shadow-[inset_0_0_0_1px_var(--line-strong)]", text ? TEXT[text] : "text-ink", back && BACK[back])}>A</span>
)

/* --------------------------------------------------------- The blocks */

const ROMAN: [number, string][] = [[10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]]
function numeral(n: number, depth: number) {
  if (depth % 3 === 1) return String.fromCharCode(97 + ((n - 1) % 26))
  if (depth % 3 === 0) return String(n)
  let left = n
  return ROMAN.map(([value, sign]) => {
    const times = Math.floor(left / value)
    left -= times * value
    return sign.repeat(times)
  }).join("")
}

/** What a block has to know about the ones around it. */
function layOut(blocks: Block[]) {
  const counts: number[] = []
  const visible = shown(blocks)
  return visible.map((block, n) => {
    const depth = depthOf(block)
    counts.length = depth + 1
    counts[depth] = block.type === "number" ? (counts[depth] ?? 0) + 1 : 0
    return {
      block,
      number: counts[depth],
      first: !isList(visible[n - 1]),
      last: !isList(visible[n + 1]),
      hollow: block.type === "toggle" && !!block.open && depthOf(visible[n + 1]) <= depth,
    }
  })
}

type RowProps = {
  editor: Editor
  block: Block
  number: number
  first: boolean
  last: boolean
  hollow: boolean
  picked: boolean
  readOnly: boolean
  talks: string
}

const HEADING = {
  h1: { as: "h2", row: "pt-[30px] pb-1.5", text: "text-[1.875em] leading-[1.3]", hint: "Heading 1" },
  h2: { as: "h3", row: "pt-[26px] pb-1.5", text: "text-[1.5em] leading-[1.3]", hint: "Heading 2" },
  h3: { as: "h4", row: "pt-[22px] pb-1.5", text: "text-[1.25em] leading-[1.3]", hint: "Heading 3" },
} as const

const BlockRow = React.memo(function BlockRow(props: RowProps) {
  const { editor, block, picked } = props
  const depth = depthOf(block)
  return (
    <div data-block={block.id} data-type={block.type} className="relative" style={depth ? { paddingInlineStart: depth * 32 } : undefined}>
      <div className={cn("relative", block.color && TEXT[block.color])}>
        <BlockBody {...props} />
        {picked && <div contentEditable={false} aria-hidden className="pointer-events-none absolute inset-x-0.5 inset-y-px z-10 rounded-[4px] bg-(--pick)" />}
      </div>
      {picked && editor.state.picked[0] === block.id && <span className="sr-only">Selected</span>}
    </div>
  )
})

function BlockBody({ editor, block, number, first, last, hollow, readOnly, talks }: RowProps) {
  const { id, type } = block
  const leaf = { editor, leaf: id, spans: block.text, talks }
  const back = block.back && BACK[block.back]
  const set = (patch: Partial<Block>) => editor.commit(patchBlock(editor.state.doc, id, patch))

  if (type === "h1" || type === "h2" || type === "h3") {
    const look = HEADING[type]
    return (
      <div className={cn("px-1.5", look.row)}>
        <Leaf {...leaf} as={look.as} hint={look.hint} always className={cn("font-semibold", look.text, back)} />
      </div>
    )
  }
  if (type === "bullet" || type === "number" || type === "todo" || type === "toggle") {
    const own = type === "toggle"
    const done = type === "todo" && block.checked
    return (
      <div className={cn("px-1.5", own ? "py-1.5" : cn(first ? "pt-1.5" : "pt-px", last ? "pb-1.5" : "pb-px"))}>
        <div className={cn("flex items-start rounded-[4px] ps-0.5", back)}>
          <span contentEditable={false} data-own-keys="" className="grid h-[calc(1.5em+4px)] w-6 shrink-0 place-items-center select-none">
            {type === "bullet" && (
              <span aria-hidden className="text-[1.5em] leading-none">
                {["•", "◦", "▪"][depthOf(block) % 3]}
              </span>
            )}
            {type === "number" && <span className="min-w-6 text-center whitespace-nowrap tabular-nums">{numeral(number, depthOf(block))}.</span>}
            {type === "todo" && (
              <button
                type="button"
                role="checkbox"
                aria-checked={!!block.checked}
                aria-label={textOf(block.text) || "To-do"}
                disabled={readOnly}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => set({ checked: !block.checked || undefined })}
                className={cn(
                  "focus-ring relative grid size-4 cursor-pointer place-items-center rounded-[3px] transition-colors duration-150 before:absolute before:-inset-1.5 max-sm:before:-inset-3 disabled:cursor-default",
                  block.checked ? "bg-brand text-brand-ink" : "shadow-[inset_0_0_0_1.5px_var(--edge)] hover:bg-hover"
                )}
              >
                {block.checked && <CheckIcon size={12} strokeWidth={1.7} play="mount" />}
              </button>
            )}
            {own && (
              <button
                type="button"
                aria-expanded={!!block.open}
                aria-label={block.open ? "Close toggle" : "Open toggle"}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => (readOnly ? editor.set({ doc: patchBlock(editor.state.doc, id, { open: !block.open }) }) : set({ open: !block.open || undefined }))}
                className="focus-ring relative grid size-6 cursor-pointer place-items-center rounded-[4px] hover:bg-hover max-sm:before:absolute max-sm:before:-inset-2"
              >
                <svg aria-hidden viewBox="0 0 10 10" className={cn("size-[0.8em] fill-current transition-transform duration-200 ease-out motion-reduce:transition-none", !block.open && "-rotate-90 rtl:rotate-90")}>
                  <path d="M1.6 2.2h6.8a.6.6 0 0 1 .5.93L5.5 8.1a.6.6 0 0 1-1 0L1.1 3.13a.6.6 0 0 1 .5-.93Z" />
                </svg>
              </button>
            )}
          </span>
          <Leaf {...leaf} hint={type === "todo" ? "To-do" : own ? "Toggle" : "List"} always className={cn("min-w-0 flex-1 ps-1.5 transition-colors duration-150", done && "text-ink-3 line-through decoration-ink-3/70")} />
        </div>
        {hollow && !readOnly && (
          <button
            type="button"
            contentEditable={false}
            data-own-keys=""
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              const { doc } = editor.state
              const inside = newBlock("text", { depth: depthOf(block) + 1 })
              editor.commit(insertAt(doc, doc.blocks.findIndex((other) => other.id === id) + 1, inside), { sel: caret(inside.id, 0) })
            }}
            className="focus-ring ms-[30px] mt-1 block cursor-pointer rounded-[4px] px-1 py-0.5 text-start text-ink-3 select-none hover:bg-hover"
          >
            Nothing folded in here. Click to write.
          </button>
        )}
      </div>
    )
  }
  if (type === "quote") {
    return (
      <div className="p-2">
        <blockquote className={cn("border-s-[3px] border-current ps-3.5 pe-3.5", back)}>
          <Leaf {...leaf} hint="Quote" always className="px-2" />
        </blockquote>
      </div>
    )
  }
  if (type === "callout") {
    return (
      <div className="px-1.5 py-2">
        <div className={cn("flex items-start rounded-[10px] border p-3 ps-3", back ? cn(back, "border-transparent") : "border-line-strong")}>
          <CalloutIcon icon={block.icon} readOnly={readOnly} onPick={(icon) => set({ icon })} />
          <Leaf {...leaf} hint="Write something" always className="min-w-0 flex-1 p-2 leading-[1.5]" />
        </div>
      </div>
    )
  }
  if (type === "code") return <CodeBlock leaf={leaf} block={block} readOnly={readOnly} set={set} />
  if (type === "divider") {
    return (
      <div contentEditable={false} role="separator" className="flex h-[13px] cursor-default items-center px-2" onMouseDown={(event) => (event.preventDefault(), pickBlocks(editor, [id]))}>
        <span className="h-px w-full bg-line-strong" />
      </div>
    )
  }
  if (type === "table") return <TableBlock editor={editor} block={block} readOnly={readOnly} talks={talks} />
  if (type === "page") return <PageRow id={block.page ?? ""} />
  if (type === "database" && block.database) return <DatabaseBlock value={block.database} readOnly={readOnly} onChange={(database, tag) => editor.commit(patchBlock(editor.state.doc, id, { database }), { tag: tag && `${id}:${tag}` })} />
  return (
    <div className="px-1.5 py-1.5">
      <Leaf {...leaf} hint="Start writing, or type / to add something" className={back && cn(back, "rounded-[4px]")} />
    </div>
  )
}

function CalloutIcon({ icon = "💡", readOnly, onPick }: { icon?: string; readOnly: boolean; onPick: (icon: string) => void }) {
  const [open, setOpen] = React.useState(false)
  return (
    <span contentEditable={false} data-own-keys="" className="mt-[7.5px] shrink-0 select-none">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button type="button" aria-label="Change icon" disabled={readOnly} className="focus-ring grid size-6 cursor-pointer place-items-center rounded-[6px] text-[19px] leading-none hover:bg-hover disabled:cursor-default disabled:hover:bg-transparent">
            {icon}
          </button>
        </PopoverTrigger>
        <Pop aria-label="Icon" className="w-[344px]">
          <EmojiPicker
            onPick={(emoji) => {
              onPick(emoji)
              setOpen(false)
            }}
          />
        </Pop>
      </Popover>
    </span>
  )
}

const LANGUAGES = ["Plain text", "Bash", "CSS", "HTML", "JavaScript", "JSON", "Markdown", "Python", "SQL", "TypeScript"]

function CodeBlock({ leaf, block, readOnly, set }: { leaf: { editor: Editor; leaf: string; spans?: Span[]; talks: string }; block: Block; readOnly: boolean; set: (patch: Partial<Block>) => void }) {
  const [copied, setCopied] = React.useState(false)
  const small = "focus-ring flex h-6 cursor-pointer items-center gap-1 rounded-[6px] px-1.5 text-[12px] text-ink-2 hover:bg-hover max-sm:h-9"
  return (
    <div className="px-1.5 py-1">
      <div className="group/code relative rounded-[10px] bg-(--canvas)">
        <div contentEditable={false} data-own-keys="" className="flex h-9 items-center justify-between px-2 pt-1 select-none">
          {readOnly ? (
            <span className="px-1.5 text-[12px] text-ink-3">{block.language ?? LANGUAGES[0]}</span>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className={small}>
                {block.language ?? LANGUAGES[0]}
                <ChevronDownIcon size={12} />
              </DropdownMenuTrigger>
              <DropdownMenuContent data-density="default" className={cn(pop, "min-w-40 p-1")}>
                {LANGUAGES.map((language) => (
                  <DropdownMenuItem key={language} className={menuItem} onSelect={() => set({ language })}>
                    <span className="flex-1">{language}</span>
                    {language === (block.language ?? LANGUAGES[0]) && <CheckIcon />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <button
            type="button"
            className={cn(small, "opacity-0 transition-opacity duration-100 group-hover/code:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100")}
            onClick={async () => {
              if (!(await toClipboard(textOf(block.text)))) return
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
          >
            {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <Leaf {...leaf} spellCheck={false} hint="Code" className="overflow-x-auto px-[30px] pt-1 pb-7 [font-family:var(--mono)] text-[85%] leading-[1.6] [tab-size:2] max-sm:px-4" />
      </div>
    </div>
  )
}

async function toClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    toast.error("Couldn’t copy", { description: "The browser did not allow it." })
    return false
  }
}

function PageRow({ id }: { id: string }) {
  const desk = useDesk()
  const where = desk.where(id)
  return (
    <div contentEditable={false} data-own-keys="" className="px-1.5 py-px">
      {where ? (
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => desk.open(id)} className="focus-ring flex min-h-7 w-full cursor-pointer items-center gap-1.5 rounded-[6px] px-0.5 text-start select-none hover:bg-hover max-sm:min-h-10">
          <span className="relative">
            <PageIcon icon={desk.icon(id)} size={24} />
            {where === "elsewhere" && <ArrowUpRightIcon size={10} strokeWidth={1.4} className="absolute end-0 bottom-0 rounded-[2px] bg-(--page)" />}
          </span>
          <span className="min-w-0 truncate font-medium underline decoration-line-strong underline-offset-[3px]">{desk.title(id)}</span>
        </button>
      ) : (
        <span className="flex min-h-7 items-center gap-1.5 px-0.5 text-ink-3">
          <PageIcon full={false} size={24} />A page that is gone, or that you cannot open
        </span>
      )}
    </div>
  )
}

/* ---- A small table. Each cell is a line of the page. */

function TableBlock({ editor, block, readOnly, talks }: { editor: Editor; block: Block; readOnly: boolean; talks: string }) {
  const rows = block.rows ?? []
  const wide = rows[0]?.length ?? 0
  const set = (next: Span[][][]) => editor.commit(patchBlock(editor.state.doc, block.id, { rows: next }))
  const addRow = (at: number) => set([...rows.slice(0, at), Array.from({ length: wide }, () => []), ...rows.slice(at)])
  const addColumn = (at: number) => set(rows.map((row) => [...row.slice(0, at), [], ...row.slice(at)]))
  /* The cell with the caret has the handles of its row and its column. */
  const here = useEditor(editor, (state) => (!readOnly && state.focused && state.sel && blockOf(state.sel.focus.leaf) === block.id ? state.sel.focus.leaf : ""))
  const [, hereRow, hereColumn] = here.split("|").map(Number)
  const bar = "focus-ring absolute grid cursor-pointer place-items-center rounded-[4px] bg-hover text-ink-2 opacity-0 transition-opacity duration-150 group-hover/table:opacity-100 focus-visible:opacity-100 hover:bg-line-strong [@media(hover:none)]:opacity-100"
  const grip = "focus-ring absolute z-10 grid cursor-pointer place-items-center rounded-[4px] border border-line-strong bg-(--popover) text-ink-2 hover:bg-hover"

  return (
    <div contentEditable={false} className="px-1.5 py-2">
      <div className="group/table relative w-fit max-w-full min-w-[min(100%,360px)] pe-5 pb-5">
        <div className="relative overflow-x-auto overscroll-x-contain">
          <table className="border-collapse text-[0.875em] leading-[1.45]" style={{ minWidth: Math.max(wide * 120, 240) }}>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => {
                    const Cell = block.header && r === 0 ? "th" : "td"
                    return (
                      <Cell key={c} scope={block.header && r === 0 ? "col" : undefined} className={cn("relative min-w-[120px] border border-line-strong p-0 text-start align-top font-normal", block.header && r === 0 && "bg-(--canvas) font-medium", here === cellKey(block.id, r, c) && "shadow-[inset_0_0_0_2px_var(--focus)]")}>
                        <Leaf
                          editor={editor}
                          leaf={cellKey(block.id, r, c)}
                          spans={cell}
                          talks={talks}
                          contentEditable={!readOnly}
                          suppressContentEditableWarning
                          role="textbox"
                          aria-label={`Row ${r + 1}, column ${c + 1}`}
                          className="h-full px-[9px] py-[7px]"
                        />
                        {here === cellKey(block.id, r, c) && c === hereColumn && r === hereRow && (
                          <span className="contents" data-own-keys="">
                            <CellMenu
                              label="Column"
                              className={cn(grip, "inset-x-0 -top-px mx-auto h-3.5 w-7")}
                              turned
                              items={[
                                ["Insert before", () => addColumn(c)],
                                ["Insert after", () => addColumn(c + 1)],
                                ["Clear", () => set(rows.map((line) => line.map((other, n) => (n === c ? [] : other))))],
                                ...(wide > 1 ? [["Delete column", () => set(rows.map((line) => line.filter((_, n) => n !== c)))] as [string, () => void]] : []),
                              ]}
                            />
                            <CellMenu
                              label="Row"
                              className={cn(grip, "-start-px inset-y-0 my-auto h-6 w-3.5")}
                              items={[
                                ["Insert above", () => addRow(r)],
                                ["Insert below", () => addRow(r + 1)],
                                ["Clear", () => set(rows.map((line, n) => (n === r ? line.map(() => []) : line)))],
                                ...(rows.length > 1 ? [["Delete row", () => set(rows.filter((_, n) => n !== r))] as [string, () => void]] : []),
                              ]}
                            />
                          </span>
                        )}
                      </Cell>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!readOnly && (
          <span data-own-keys="">
            <button type="button" aria-label="Add a column" className={cn(bar, "end-0 top-0 bottom-5 w-4")} onClick={() => addColumn(wide)}>
              <PlusIcon size={12} />
            </button>
            <button type="button" aria-label="Add a row" className={cn(bar, "start-0 end-5 bottom-0 h-4")} onClick={() => addRow(rows.length)}>
              <PlusIcon size={12} />
            </button>
          </span>
        )}
      </div>
    </div>
  )
}

function CellMenu({ label, items, className, turned }: { label: string; items: [string, () => void][]; className: string; turned?: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`${label} menu`} className={className}>
        <GripVerticalIcon size={12} className={turned ? "rotate-90" : undefined} />
      </DropdownMenuTrigger>
      <DropdownMenuContent data-density="default" className={cn(pop, "min-w-44 p-1")}>
        {items.map(([name, run]) => (
          <DropdownMenuItem key={name} className={menuItem} onSelect={run}>
            {name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ------------------------------------------------------- The menu of the "/" */

const emptyDatabase = (type: "table" | "board"): Database => {
  const status = newId("column")
  return {
    name: "",
    columns: [
      { id: "name", name: "Name", type: "title" },
      {
        id: status,
        name: "Status",
        type: "status",
        options: [
          { id: "todo", name: "Not started", color: "gray" },
          { id: "doing", name: "In progress", color: "blue" },
          { id: "done", name: "Done", color: "green" },
        ],
      },
    ],
    lines: [1, 2, 3].map((n) => ({ id: newId(`line${n}`), cells: {} })),
    views: [{ id: "view", name: type === "table" ? "Table" : "Board", type, group: status }],
    view: "view",
  }
}

type Offer = { id: string; group: string; name: string; icon: React.ReactNode; hint?: string; words: string; run: () => void }

/** Everything "/" offers. The colours only come up in a search. */
function useOffers(editor: Editor, desk: Desk, onEmoji: () => void): (query: string) => Offer[] {
  const list: Offer[] = [
    ...KINDS.map((kind) => ({
      id: kind.type,
      group: "Basic blocks",
      name: kind.name,
      icon: kind.icon,
      hint: kind.keys,
      words: kind.words,
      run: () =>
        void putBlock(editor, {
          type: kind.type,
          ...(kind.type === "toggle" && { open: true }),
          ...(kind.type === "callout" && { icon: "💡" }),
          ...(kind.type === "table" && { header: true, rows: Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => [])) }),
        }),
    })),
    ...(desk.make
      ? [
          {
            id: "page",
            group: "Basic blocks",
            name: "Page",
            icon: <FileTextIcon size={18} />,
            words: "sub page new document",
            run: () => {
              const page = desk.make!()
              putBlock(editor, { type: "page", page })
              desk.open(page)
            },
          },
        ]
      : []),
    ...(["table", "board"] as const).map((type) => ({
      id: `database-${type}`,
      group: "Database",
      name: type === "table" ? "Table view" : "Board view",
      icon: type === "table" ? <TableIcon size={18} /> : <KanbanIcon size={18} />,
      words: `database inline ${type}`,
      run: () => void putBlock(editor, { type: "database", database: emptyDatabase(type) }),
    })),
    { id: "emoji", group: "Inline", name: "Emoji", icon: <SmileIcon size={18} />, words: "smiley symbol", run: onEmoji },
  ]
  const colours: Offer[] = TINTS.flatMap((tint) => [
    { id: `text-${tint}`, group: "Colour", name: tintName(tint), icon: <Swatch text={tint} />, words: "color colour text", run: () => colour(editor, { color: tint }) },
    { id: `back-${tint}`, group: "Colour", name: `${tintName(tint)} background`, icon: <Swatch back={tint} />, words: "color colour highlight", run: () => colour(editor, { back: tint }) },
  ])
  colours.push({ id: "plain", group: "Colour", name: "Default", icon: <Swatch />, words: "color colour none remove", run: () => colour(editor, { color: undefined, back: undefined }) })
  return (query) => (query ? [...list, ...colours].filter((offer) => found(query, offer.name, offer.words)) : list)
}

/** Takes the "/" and what was typed after it out, and colours the block. */
function colour(editor: Editor, patch: Pick<Block, "color" | "back">) {
  const { doc, slash, sel } = editor.state
  if (!slash || !sel) return
  const next = writeLeaf(doc, slash.leaf, splice(readLeaf(doc, slash.leaf), slash.at, sel.focus.at))
  editor.commit(patchBlock(next, slash.leaf, patch), { sel: caret(slash.leaf, slash.at) })
}

function SlashMenu({ editor, slash }: { editor: Editor; slash: Point }) {
  const id = React.useId()
  const desk = useDesk()
  const [active, setActive] = React.useState(0)
  const [emoji, setEmoji] = React.useState(false)
  const query = useEditor(editor, (state) => textOf(cut(readLeaf(state.doc, slash.leaf), slash.at + 1, state.sel?.focus.leaf === slash.leaf ? state.sel.focus.at : slash.at + 1)))
  const alone = useEditor(editor, (state) => textOf(readLeaf(state.doc, slash.leaf)).length === slash.at + 1)
  const offers = useOffers(editor, desk, () => setEmoji(true))(query.trim())
  const close = React.useCallback(() => editor.set({ slash: null }), [editor])
  const at = Math.min(active, offers.length - 1)
  const nothing = !offers.length

  /* When nothing was found and typing goes on, it was only a slash. */
  React.useEffect(() => {
    if (nothing && query.length > 12) close()
  }, [nothing, query, close])

  const keys = (event: KeyboardEvent) => {
    if (emoji) return false
    if (event.key === "Escape") {
      close()
      return true
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const next = (at + (event.key === "ArrowDown" ? 1 : -1) + offers.length) % Math.max(offers.length, 1)
      setActive(next)
      document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" })
      return true
    }
    if ((event.key === "Enter" || event.key === "Tab") && offers[at]) {
      offers[at].run()
      return true
    }
    return false
  }
  React.useEffect(() => {
    editor.tune({ keys })
    return () => editor.tune({ keys: null })
  })
  /* The text keeps the caret, and says which row is the one to take. */
  React.useEffect(() => {
    const root = editor.box?.querySelector("[contenteditable=true]")
    root?.setAttribute("aria-controls", `${id}-list`)
    root?.setAttribute("aria-activedescendant", `${id}-${at}`)
    return () => {
      root?.removeAttribute("aria-controls")
      root?.removeAttribute("aria-activedescendant")
    }
  }, [editor, id, at])

  const [anchor] = React.useState<Spot>(() => {
    const rect = () => {
      const leaf = leafElement(editor.box, slash.leaf)
      return leaf ? spotRect(leaf, slash.at) : new DOMRect()
    }
    return { getBoundingClientRect: rect }
  })

  return (
    <>
      {!emoji && <SlashPill editor={editor} slash={slash} empty={alone} />}
      <Popover open onOpenChange={(on) => !on && close()}>
        <PopoverAnchor virtualRef={{ current: anchor }} />
        <Pop
          sideOffset={8}
          updatePositionStrategy="always"
          onOpenAutoFocus={(event) => !emoji && event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onEscapeKeyDown={(event) => event.preventDefault()}
          onFocusOutside={(event) => event.preventDefault()}
          aria-label={emoji ? "Emoji" : "Blocks"}
          className={cn("flex flex-col overflow-hidden", emoji ? "w-[344px]" : "max-h-[min(385px,var(--radix-popover-content-available-height))] w-[324px]")}
        >
          {emoji ? (
            <EmojiPicker
              onPick={(sign) => {
                const { doc, sel } = editor.state
                if (!sel) return
                const next = insertSpans(doc, { anchor: slash, focus: { leaf: slash.leaf, at: Math.max(sel.focus.at, slash.at) } }, [{ text: sign }])
                editor.commit(next.doc, { sel: next.sel })
              }}
            />
          ) : (
            <>
              <div id={`${id}-list`} role="listbox" aria-label="Blocks" className="min-h-0 flex-1 scroll-py-1 overflow-y-auto overscroll-contain p-1">
                {offers.map((offer, n) => (
                  <React.Fragment key={offer.id}>
                    {offer.group !== offers[n - 1]?.group && <div className="px-2 pt-2 pb-1.5 text-[12px] leading-4 font-medium text-ink-3">{offer.group}</div>}
                    <div
                      id={`${id}-${n}`}
                      role="option"
                      aria-selected={n === at}
                      onPointerMove={() => n !== at && setActive(n)}
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={offer.run}
                      className={cn("flex h-[33px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2 text-[14px] select-none max-sm:h-10", n === at && "bg-hover")}
                    >
                      <span className="grid size-5 shrink-0 place-items-center text-ink-2">{offer.icon}</span>
                      <span className="min-w-0 flex-1 truncate">{offer.name}</span>
                      {offer.hint && <span className="text-[12px] text-ink-3">{offer.hint}</span>}
                    </div>
                  </React.Fragment>
                ))}
                {nothing && <p className="px-2 py-1.5 text-[14px] text-ink-3">No results</p>}
              </div>
              <button type="button" tabIndex={-1} onPointerDown={(event) => event.preventDefault()} onClick={close} className="flex h-9 shrink-0 cursor-pointer items-center justify-between border-t border-line px-3 text-[14px] text-ink-2 hover:bg-hover">
                Close menu <span className="text-[12px] text-ink-3">esc</span>
              </button>
            </>
          )}
        </Pop>
      </Popover>
    </>
  )
}

function spotRect(leaf: HTMLElement, at: number) {
  const range = document.createRange()
  range.setStart(...locate(leaf, at))
  const rects = range.getClientRects()
  const rect = rects[rects.length - 1]
  if (rect?.height) return rect
  const box = leaf.getBoundingClientRect()
  return new DOMRect(box.x + 2, box.y + 2, 0, parseFloat(getComputedStyle(leaf).lineHeight) || 24)
}

/** The grey behind the "/" while the menu is open, with a word on what to do next. */
function SlashPill({ editor, slash, empty }: { editor: Editor; slash: Point; empty: boolean }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const doc = useEditor(editor, (state) => state.doc)
  const at = useEditor(editor, (state) => state.sel?.focus.at ?? 0)
  React.useLayoutEffect(() => {
    const leaf = leafElement(editor.box, slash.leaf)
    if (!leaf || !ref.current || !editor.box) return
    const from = spotRect(leaf, slash.at)
    const to = spotRect(leaf, Math.max(at, slash.at))
    const base = editor.box.getBoundingClientRect()
    const rtl = getComputedStyle(leaf).direction === "rtl"
    const { style } = ref.current
    style.top = `${from.top - base.top - (29 - from.height) / 2}px`
    style.insetInlineStart = `${(rtl ? base.right - from.right : from.left - base.left) - 4}px`
    style.paddingInlineStart = `${Math.abs(to.left - from.left) + 6}px`
    style.visibility = to.top - from.top > 4 ? "hidden" : "visible"
  }, [editor, slash, doc, at])
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute -z-10 flex h-[29px] items-center rounded-[6px] bg-fill pe-2 whitespace-nowrap text-ink-3">
      {empty && "Type to search"}
    </span>
  )
}

/* ------------------------------------------------ The toolbar over selected text */

function ColourPanel({ marks, onPick }: { marks: Marks; onPick: (marks: Marks) => void }) {
  return (
    <div className="p-3 pt-2">
      {(["color", "back"] as const).map((kind) => (
        <div key={kind} role="group" aria-label={kind === "color" ? "Text colour" : "Background colour"} className="not-first:mt-2">
          <p className="pb-1.5 text-[12px] font-medium text-ink-3">{kind === "color" ? "Text colour" : "Background colour"}</p>
          <div className="grid w-fit grid-cols-5 gap-2">
            {[undefined, ...TINTS].map((tint) => (
              <button
                key={tint ?? "none"}
                type="button"
                aria-label={tint ? tintName(tint) : "Default"}
                title={tint ? tintName(tint) : "Default"}
                aria-pressed={marks[kind] === tint}
                onClick={() => onPick({ [kind]: tint })}
                className={cn("focus-ring grid size-[26px] cursor-pointer place-items-center rounded-[6px] text-[14px] font-medium shadow-[inset_0_0_0_1px_var(--line-strong)] hover:brightness-95 max-sm:size-10", kind === "color" ? tint && TEXT[tint] : tint && BACK[tint], marks[kind] === tint && "shadow-[inset_0_0_0_2px_var(--focus)]")}
              >
                {kind === "color" && "A"}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function LinkPanel({ editor, onDone }: { editor: Editor; onDone: () => void }) {
  const desk = useDesk()
  const now = useEditor(editor, (state) => marksNow(state).link)
  const [typed, setTyped] = React.useState(now ?? "")
  const href = asLink(typed)
  const pages = desk.all.filter((page) => page.id !== desk.page && found(href ? "" : typed.trim(), titleOf(page))).slice(0, 6)
  const items: { id: string; icon: React.ReactNode; name: string; link?: string }[] = [
    ...(href && href !== now ? [{ id: "typed", icon: <GlobeIcon size={18} />, name: `Link to ${typed.trim()}`, link: href }] : []),
    ...(!href || !typed ? pages.map((page) => ({ id: page.id, icon: <PageIcon icon={page.icon} />, name: titleOf(page), link: `#${page.id}` })) : []),
    ...(now ? [{ id: "remove", icon: <TrashIcon size={18} />, name: "Remove link" }] : []),
  ]
  const pick = (link?: string) => {
    mark(editor, { link })
    onDone()
  }
  return (
    <div className="p-2">
      <input
        autoFocus
        aria-label="Link"
        placeholder="Paste a link or search your pages"
        value={typed}
        onChange={(event) => setTyped(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault()
            if (!typed.trim() && now) pick()
            else if (items[0]?.link) pick(items[0].link)
          }
        }}
        className={cn(input, "h-8")}
      />
      {typed.trim() && !href && !pages.length && <p className="px-2 pt-2 text-[12px] text-ink-3">That is not an address, and no page has that name.</p>}
      <div className="mt-1.5">
        {!href && pages.length > 0 && <p className="px-2 pb-1 text-[12px] font-medium text-ink-3">Pages</p>}
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => pick(item.link)} className="focus-ring-inset flex h-8 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2 text-start text-[14px] hover:bg-hover max-sm:h-10">
            <span className="grid size-5 shrink-0 place-items-center text-ink-2">{item.icon}</span>
            <span className="truncate">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

const MARK_BUTTONS = [
  { name: "bold", label: "Bold", key: "B", icon: <BoldIcon /> },
  { name: "italic", label: "Italic", key: "I", icon: <ItalicIcon /> },
  { name: "underline", label: "Underline", key: "U", icon: <UnderlineIcon /> },
  { name: "strike", label: "Strikethrough", key: "⇧S", icon: <StrikethroughIcon /> },
  { name: "code", label: "Code", key: "E", icon: <CodeIcon /> },
] as const

/** The rectangles of the selected text, against the box. They stand in for the selection while a field has the focus. */
function selectedRects(editor: Editor): { left: number; top: number; width: number; height: number }[] {
  const { box, state } = editor
  if (!box || !state.sel) return []
  const [from, to] = inOrder(state.doc, state.sel)
  const start = leafElement(box, from.leaf)
  const end = leafElement(box, to.leaf)
  if (!start || !end) return []
  const range = document.createRange()
  range.setStart(...locate(start, from.at))
  range.setEnd(...locate(end, to.at))
  const base = box.getBoundingClientRect()
  return Array.from(range.getClientRects(), ({ left, top, width, height }) => ({ left: left - base.left, top: top - base.top, width, height })).filter((rect) => rect.width > 0 && rect.height < 80)
}

/** Colours the selected text while the selection itself is in a field. */
function RangeMarks({ editor, className }: { editor: Editor; className: string }) {
  const holder = React.useRef<HTMLDivElement>(null)
  const doc = useEditor(editor, (state) => state.doc)
  const sel = useEditor(editor, (state) => state.sel)
  React.useLayoutEffect(() => {
    holder.current?.replaceChildren(
      ...selectedRects(editor).map((rect) => {
        const mark = document.createElement("span")
        mark.className = cn("absolute", className)
        mark.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`
        return mark
      })
    )
  }, [editor, doc, sel, className])
  return <div ref={holder} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />
}

type ToolbarPanel = "link" | "colour" | "turn" | null

function Toolbar({ editor, panel, onPanel, onMore, onComment }: { editor: Editor; panel: ToolbarPanel; onPanel: (panel: ToolbarPanel) => void; onMore: () => void; onComment?: () => void }) {
  const mod = useMod()
  const doc = useEditor(editor, (state) => state.doc)
  const sel = useEditor(editor, (state) => state.sel)
  const typed = useEditor(editor, (state) => state.typed)
  const focused = useEditor(editor, (state) => state.focused)
  const [pressing, setPressing] = React.useState(false)
  React.useEffect(() => {
    const down = (event: PointerEvent) => event.target instanceof Node && editor.box?.contains(event.target) && setPressing(true)
    const up = () => setPressing(false)
    document.addEventListener("pointerdown", down)
    document.addEventListener("pointerup", up)
    document.addEventListener("pointercancel", up)
    return () => {
      document.removeEventListener("pointerdown", down)
      document.removeEventListener("pointerup", up)
      document.removeEventListener("pointercancel", up)
    }
  }, [editor])
  const [anchor] = React.useState<Spot>(() => ({
    getBoundingClientRect: () => {
      const list = selectedRects(editor)
      const base = editor.box?.getBoundingClientRect()
      if (!list.length || !base) return new DOMRect()
      return new DOMRect(base.left + list[0].left, base.top + list[0].top, list[0].width, Math.max(...list.map((rect) => rect.top + rect.height)) - list[0].top)
    },
  }))

  const text = sel && !isCaret(sel) && stretches(doc, sel).some((part) => part.leaf !== TITLE && part.to > part.from)
  const open = !!text && !pressing && (focused || panel !== null)
  if (!open) return null
  const marks = marksNow({ ...editor.state, doc, sel, typed })
  const ids = targets(editor.state).filter((id) => hasText(doc.blocks.find((block) => block.id === id)))
  const kind = kindOf(doc.blocks.find((block) => block.id === ids[0])?.type)
  const plain = ids.every((id) => doc.blocks.find((block) => block.id === id)?.type === "code")
  const cell = isCell(sel!.focus.leaf)
  const tool = "focus-ring grid size-8 cursor-pointer place-items-center rounded-[6px] text-ink transition-colors duration-100 hover:bg-hover aria-pressed:text-brand"
  const back = () => {
    onPanel(null)
    editor.set({ tick: editor.state.tick + 1 })
  }

  return (
    <>
      {panel === "link" && <RangeMarks editor={editor} className="bg-(--select)" />}
      <Popover open onOpenChange={(on) => !on && (panel ? back() : editor.set({ sel: caret(sel!.focus.leaf, sel!.focus.at), tick: editor.state.tick + 1 }))}>
        <PopoverAnchor virtualRef={{ current: anchor }} />
        <Pop
          key={panel === "link" ? "link" : "tools"}
          side="top"
          updatePositionStrategy="always"
          onOpenAutoFocus={(event) => panel !== "link" && event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onEscapeKeyDown={(event) => !panel && event.preventDefault()}
          onInteractOutside={(event) => !panel && event.preventDefault()}
          onFocusOutside={(event) => event.preventDefault()}
          onMouseDown={(event) => !(event.target instanceof HTMLInputElement) && event.preventDefault()}
          role={panel === "link" ? "dialog" : "toolbar"}
          aria-label={panel === "link" ? "Link" : "Text"}
          className={panel === "link" ? "w-[330px]" : "w-[192px]"}
        >
          {panel === "link" ? (
            <LinkPanel editor={editor} onDone={back} />
          ) : (
            <>
              <div className="grid grid-cols-5 gap-x-1 px-2 py-1.5">
                {ids.length > 0 && !cell ? (
                  <Popover open={panel === "turn"} onOpenChange={(on) => onPanel(on ? "turn" : null)}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <PopoverTrigger aria-label={`Change to, now ${kind?.name}`} className={tool}>
                          {kind?.icon}
                        </PopoverTrigger>
                      </TooltipTrigger>
                      <TooltipContent>Change to</TooltipContent>
                    </Tooltip>
                    <Pop side="bottom" sideOffset={6} aria-label="Change to" className="flex max-h-[min(420px,var(--radix-popover-content-available-height))] w-[220px] flex-col overflow-hidden" onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => event.preventDefault()}>
                      <Actions label="Change to" onClose={back} items={turnActions(editor, ids)} />
                    </Pop>
                  </Popover>
                ) : (
                  <span />
                )}
                <Popover open={panel === "colour"} onOpenChange={(on) => onPanel(on ? "colour" : null)}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <PopoverTrigger aria-label="Colour" className={tool} disabled={plain}>
                        <span className={cn("grid size-5 place-items-center rounded-[4px] text-[13px] font-medium shadow-[inset_0_0_0_1px_var(--line-strong)]", marks.color && TEXT[marks.color], marks.back && BACK[marks.back])}>A</span>
                      </PopoverTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Colour</TooltipContent>
                  </Tooltip>
                  <Pop side="bottom" aria-label="Colour" className="w-[190px] max-sm:w-[264px]" onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => event.preventDefault()}>
                    <ColourPanel marks={marks} onPick={(next) => mark(editor, next)} />
                  </Pop>
                </Popover>
                {MARK_BUTTONS.slice(0, 3).map((button) => (
                  <IconButton key={button.name} label={button.label} shortcut={mod + button.key} aria-pressed={!!marks[button.name]} disabled={plain} className={tool} onClick={() => toggleMark(editor, button.name)}>
                    {button.icon}
                  </IconButton>
                ))}
                <IconButton label="Link" shortcut={`${mod}K`} aria-pressed={!!marks.link} disabled={plain} className={tool} onClick={() => onPanel("link")}>
                  <LinkIcon />
                </IconButton>
                {MARK_BUTTONS.slice(3).map((button) => (
                  <IconButton key={button.name} label={button.label} shortcut={mod + button.key} aria-pressed={!!marks[button.name]} disabled={plain} className={tool} onClick={() => toggleMark(editor, button.name)}>
                    {button.icon}
                  </IconButton>
                ))}
                <IconButton label="Clear the look" className={tool} disabled={plain} onClick={() => mark(editor, { bold: undefined, italic: undefined, underline: undefined, strike: undefined, code: undefined, color: undefined, back: undefined })}>
                  <XIcon />
                </IconButton>
                {ids.length > 0 && !cell && (
                  <IconButton label="More" className={tool} onClick={onMore}>
                    <MoreIcon />
                  </IconButton>
                )}
              </div>
              {onComment && !plain && !cell && (
                <div className="border-t border-line p-1">
                  <button type="button" className="focus-ring flex h-8 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2.5 text-[14px] hover:bg-hover" onClick={onComment}>
                    <MessageTextIcon />
                    Comment
                    <span className="ms-auto text-[12px] text-ink-3">{mod}⇧M</span>
                  </button>
                </div>
              )}
            </>
          )}
        </Pop>
      </Popover>
    </>
  )
}

const turnActions = (editor: Editor, ids: string[]): Action[] => {
  const { doc } = editor.state
  const type = doc.blocks.find((block) => block.id === ids[0])?.type
  return CAN_TURN.map((kind) => ({ id: kind.type, label: kind.name, icon: kind.icon, words: kind.words, picked: kind.type === type, run: () => changeBlocks(editor, turnInto(editor.state.doc, ids, kind.type)) }))
}

/* --------------------------------------------- The menu and the handle of a block */

function BlockMenu({ editor, ids, onComment, onClose }: { editor: Editor; ids: string[]; onComment?: (ids: string[]) => void; onClose: () => void }) {
  const desk = useDesk()
  const mod = useMod()
  const doc = useEditor(editor, (state) => state.doc)
  const block = doc.blocks.find((other) => other.id === ids[0])
  if (!block) return null
  const words = ids.filter((id) => hasText(doc.blocks.find((other) => other.id === id)))
  const paint = (patch: Pick<Block, "color" | "back">) =>
    changeBlocks(editor, { ...editor.state.doc, blocks: editor.state.doc.blocks.map((other) => (ids.includes(other.id) ? { ...other, ...patch } : other)) })
  const items: Action[] = [
    ...(words.length ? [{ id: "turn", label: "Change to", icon: <RotateCcwIcon size={18} />, items: turnActions(editor, words) }] : []),
    ...(words.length
      ? [
          {
            id: "colour",
            label: "Colour",
            icon: <PaletteIcon size={18} />,
            items: [
              ...[undefined, ...TINTS].map((tint) => ({ id: `t-${tint}`, group: "Text", label: tint ? tintName(tint) : "Default", words: "colour color text", icon: <Swatch text={tint} />, picked: block.color === tint, run: () => paint({ color: tint }) })),
              ...[undefined, ...TINTS].map((tint) => ({ id: `b-${tint}`, group: "Background", label: tint ? `${tintName(tint)} background` : "No background", words: "colour color", icon: <Swatch back={tint} />, picked: block.back === tint, run: () => paint({ back: tint }) })),
            ],
          },
        ]
      : []),
    ...(block.type === "table" ? [{ id: "header", label: "Header row", icon: <TableIcon size={18} />, on: !!block.header, run: () => editor.commit(patchBlock(editor.state.doc, block.id, { header: !block.header || undefined })) }] : []),
    ...(ids.length === 1 ? [{ id: "link", group: " ", label: "Copy link to block", icon: <LinkIcon size={18} />, run: () => desk.copyLink(block.id) }] : []),
    {
      id: "duplicate",
      group: " ",
      label: "Duplicate",
      hint: `${mod}D`,
      words: "copy",
      icon: <CopyIcon size={18} />,
      run: () => {
        const copy = duplicateBlocks(editor.state.doc, ids)
        editor.commit(copy.doc, { picked: copy.ids })
      },
    },
    ...(desk.send ? [{ id: "send", group: " ", label: "Move to", icon: <ForwardIcon size={18} />, run: () => desk.send!(ids) }] : []),
    { id: "up", group: " ", label: "Move up", hint: `${mod}⇧↑`, icon: <ArrowUpIcon size={18} />, run: () => editor.commit(nudgeBlocks(editor.state.doc, ids, true), { picked: ids }) },
    { id: "down", group: " ", label: "Move down", hint: `${mod}⇧↓`, icon: <ArrowUpIcon size={18} className="rotate-180" />, run: () => editor.commit(nudgeBlocks(editor.state.doc, ids, false), { picked: ids }) },
    { id: "delete", group: " ", label: "Delete", hint: "Del", icon: <TrashIcon size={18} />, danger: true, run: () => removeBlocks(editor, ids) },
    ...(onComment && words.length ? [{ id: "comment", group: "  ", label: "Comment", hint: `${mod}⇧M`, icon: <MessageTextIcon size={18} />, run: () => onComment(words) }] : []),
  ]
  return <Actions label="Block" placeholder="Search actions" items={items} onClose={onClose} head={<p className="px-3 pt-2 text-[12px] font-medium text-ink-3">{ids.length > 1 ? `${ids.length} blocks` : (kindOf(block.type)?.name ?? (block.type === "page" ? "Page" : "Database"))}</p>} />
}

type Drop = { before: string | null; depth: number; top: number }

/** The "+" and the grip beside the block the pointer is on. One pair for the whole page. */
function Handles({ editor, menuOpen, onMenu }: { editor: Editor; menuOpen: string[] | null; onMenu: (ids: string[], at: HTMLElement) => void }) {
  const mod = useMod()
  const [over, setOver] = React.useState<string | null>(null)
  const [drop, setDrop] = React.useState<Drop | null>(null)
  const doc = useEditor(editor, (state) => state.doc)
  const bar = React.useRef<HTMLDivElement>(null)
  const moved = React.useRef(false)
  const drag = React.useRef<{ ids: string[]; x: number; y: number; ghost: HTMLElement | null; at: { x: number; y: number }; timer: number } | null>(null)
  const id = menuOpen?.[0] ?? over

  React.useEffect(() => {
    const { box } = editor
    const pane = box?.closest<HTMLElement>("[data-pane]")
    if (!box || !pane) return
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || drag.current) return
      if (event.target instanceof Element && event.target.closest("[data-handles]")) return
      const { left, width } = box.getBoundingClientRect()
      const row = document.elementsFromPoint(left + width / 2, event.clientY).find((el) => el.closest("[data-block]"))?.closest<HTMLElement>("[data-block]")
      setOver(row && box.contains(row) ? row.dataset.block! : null)
    }
    const hide = (event: Event) => {
      if (event instanceof KeyboardEvent && (event.metaKey || event.ctrlKey || event.key === "Shift" || event.key === "Escape")) return
      setOver(null)
    }
    pane.addEventListener("pointermove", move)
    pane.addEventListener("pointerleave", hide)
    box.addEventListener("keydown", hide)
    return () => {
      pane.removeEventListener("pointermove", move)
      pane.removeEventListener("pointerleave", hide)
      box.removeEventListener("keydown", hide)
    }
  }, [editor])

  React.useLayoutEffect(() => {
    const { box } = editor
    const row = id ? box?.querySelector<HTMLElement>(`[data-block="${CSS.escape(id)}"]`) : null
    const line = row?.querySelector<HTMLElement>("[data-leaf], [data-line], button, [role=separator]")
    if (!bar.current) return
    bar.current.style.visibility = row && line ? "visible" : "hidden"
    if (!row || !line || !box) return
    const rect = line.getBoundingClientRect()
    const high = line.dataset.leaf ? parseFloat(getComputedStyle(line).lineHeight) + 2 * parseFloat(getComputedStyle(line).paddingTop) : Math.min(rect.height, 40)
    bar.current.style.top = `${rect.top - box.getBoundingClientRect().top + high / 2}px`
    bar.current.style.insetInlineStart = `${depthOf(editor.state.doc.blocks.find((block) => block.id === id)) * 32 - 59}px`
  }, [editor, id, doc])

  /** Where the blocks would go for this place of the pointer. The further in it is, the deeper they go. */
  function aim(x: number, y: number): Drop | null {
    const { box, state } = editor
    if (!box || !drag.current) return null
    const moving = withInside(state.doc.blocks, drag.current.ids)
    const base = box.getBoundingClientRect()
    const rows = Array.from(box.querySelectorAll<HTMLElement>("[data-block]")).filter((row) => !moving.has(row.dataset.block!))
    const n = rows.findIndex((row) => {
      const rect = row.getBoundingClientRect()
      return y < rect.top + rect.height / 2
    })
    const next = n < 0 ? undefined : rows[n]
    const above = n < 0 ? rows.at(-1) : rows[n - 1]
    const of = (row?: HTMLElement) => state.doc.blocks.find((block) => block.id === row?.dataset.block)
    const top = next ? next.getBoundingClientRect().top : above ? above.getBoundingClientRect().bottom : base.top
    const upper = of(above)
    const most = upper ? depthOf(upper) + (isList(upper) || (upper.type === "toggle" && upper.open) ? 1 : 0) : 0
    const least = Math.min(depthOf(of(next)), most)
    const rtl = getComputedStyle(box).direction === "rtl"
    const wish = Math.floor(((rtl ? base.right - x : x - base.left) + 4) / 32)
    /* After a closed toggle comes what is hidden in it. The move goes past that. */
    const all = state.doc.blocks
    const before = next ? next.dataset.block! : null
    const last = above && !before ? null : before
    return { before: last, depth: Math.max(Math.min(wish, most), Math.min(least, all.length)), top: top - base.top }
  }

  function finish(done: boolean) {
    const now = drag.current
    if (!now) return
    drag.current = null
    cancelAnimationFrame(now.timer)
    now.ghost?.remove()
    document.body.style.cursor = ""
    if (done && drop && now.ghost) editor.commit(moveBlocks(editor.state.doc, now.ids, drop.before, drop.depth), { picked: now.ids })
    setDrop(null)
  }

  function start() {
    const now = drag.current
    const { box } = editor
    if (!now || !box) return
    moved.current = true
    const ghost = document.createElement("div")
    ghost.inert = true
    ghost.setAttribute("aria-hidden", "true")
    ghost.style.cssText = `position:absolute;top:0;inset-inline-start:0;width:${box.offsetWidth}px;opacity:.5;pointer-events:none;z-index:40`
    const all = withInside(editor.state.doc.blocks, now.ids)
    box.querySelectorAll<HTMLElement>("[data-block]").forEach((row) => {
      if (!all.has(row.dataset.block!) || ghost.childElementCount > 11) return
      const copy = row.cloneNode(true) as HTMLElement
      copy.removeAttribute("data-block")
      copy.querySelectorAll("[data-leaf]").forEach((leaf) => leaf.removeAttribute("data-leaf"))
      ghost.append(copy)
    })
    box.append(ghost)
    now.ghost = ghost
    document.body.style.cursor = "grabbing"
    /* At the edges of the page it scrolls along. */
    const pane = box.closest<HTMLElement>("[data-pane]")
    const step = () => {
      const live = drag.current
      if (!live || !pane) return
      const { top, bottom } = pane.getBoundingClientRect()
      const by = live.at.y < top + 60 ? live.at.y - top - 60 : live.at.y > bottom - 60 ? live.at.y - bottom + 60 : 0
      if (by) {
        pane.scrollTop += by / 5
        follow()
      }
      live.timer = requestAnimationFrame(step)
    }
    now.timer = requestAnimationFrame(step)
  }

  function follow() {
    const now = drag.current
    const { box } = editor
    if (!now?.ghost || !box) return
    const base = box.getBoundingClientRect()
    now.ghost.style.transform = `translate(${now.at.x - base.left + 12}px, ${now.at.y - base.top - 14}px)`
    setDrop(aim(now.at.x, now.at.y))
  }

  React.useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !drag.current) return
      event.stopPropagation()
      finish(false)
    }
    window.addEventListener("keydown", key, true)
    return () => window.removeEventListener("keydown", key, true)
  })
  React.useEffect(
    () => () => {
      drag.current?.ghost?.remove()
      if (drag.current) document.body.style.cursor = ""
    },
    []
  )

  const button = "focus-ring grid h-6 cursor-pointer place-items-center rounded-[6px] text-ink-3 transition-colors duration-100 hover:bg-hover"
  return (
    <>
      {id && (
        <div ref={bar} data-handles="" className="absolute z-20 flex -translate-y-1/2 items-center max-sm:hidden">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Add a block below"
                className={cn(button, "w-6")}
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  const block = doc.blocks.find((other) => other.id === id)
                  const at = doc.blocks.findIndex((other) => other.id === id)
                  if (!block) return
                  /* An empty line needs no new one. */
                  const empty = block.type === "text" && !textOf(block.text)
                  const line = empty ? { ...block, text: [{ text: "/" }] } : newBlock("text", { depth: block.depth, text: [{ text: "/" }] })
                  const next = empty ? patchBlock(doc, id, { text: line.text }) : insertAt(doc, event.altKey ? at : endOf(doc.blocks, at), line)
                  editor.commit(next, { sel: caret(line.id, 1), slash: { leaf: line.id, at: 0 } })
                }}
              >
                <PlusIcon size={18} />
              </button>
            </TooltipTrigger>
            <TooltipContent>Click to add below, {isMac() ? "⌥" : "Alt"} click to add above</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Move or open the menu of the block"
                aria-haspopup="menu"
                className={cn(button, "w-[18px] cursor-grab touch-none")}
                onPointerDown={(event) => {
                  if (event.button) return
                  const { picked } = editor.state
                  event.currentTarget.setPointerCapture(event.pointerId)
                  moved.current = false
                  drag.current = { ids: picked.includes(id) ? picked : [id], x: event.clientX, y: event.clientY, ghost: null, at: { x: event.clientX, y: event.clientY }, timer: 0 }
                }}
                onPointerMove={(event) => {
                  const now = drag.current
                  if (!now) return
                  now.at = { x: event.clientX, y: event.clientY }
                  if (!now.ghost && Math.hypot(event.clientX - now.x, event.clientY - now.y) > 4) start()
                  follow()
                }}
                onPointerUp={() => finish(true)}
                onPointerCancel={() => finish(false)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  /* The end of a drag is a click too. */
                  if (moved.current) return
                  const { picked } = editor.state
                  const ids = picked.includes(id) ? picked : [id]
                  pickBlocks(editor, ids)
                  onMenu(ids, event.currentTarget)
                }}
              >
                <GripVerticalIcon size={18} />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              Drag to move, click for the menu ({mod}/)
            </TooltipContent>
          </Tooltip>
        </div>
      )}
      {drop && <div aria-hidden className="pointer-events-none absolute end-1 z-30 h-1 -translate-y-1/2 rounded-[2px] bg-(--drop)" style={{ top: drop.top, insetInlineStart: drop.depth * 32 + 4 }} />}
    </>
  )
}

/* --------------------------------------------------------- A database in a page */

const DOT: Record<Tint, string> = {
  gray: "bg-(--t-gray)",
  brown: "bg-(--t-brown)",
  orange: "bg-(--t-orange)",
  yellow: "bg-(--t-yellow)",
  green: "bg-(--t-green)",
  blue: "bg-(--t-blue)",
  purple: "bg-(--t-purple)",
  pink: "bg-(--t-pink)",
  red: "bg-(--t-red)",
}

const COLUMN_TYPES: { type: ColumnType; name: string; icon: (props: { size?: number }) => React.ReactNode }[] = [
  { type: "title", name: "Name", icon: FileIcon },
  { type: "text", name: "Text", icon: TypeIcon },
  { type: "number", name: "Number", icon: HashIcon },
  { type: "select", name: "Select", icon: TagIcon },
  { type: "status", name: "Status", icon: SettingsIcon },
  { type: "date", name: "Date", icon: CalendarIcon },
  { type: "person", name: "Person", icon: UsersIcon },
  { type: "check", name: "Checkbox", icon: ListChecksIcon },
]
function ColumnIcon({ type, size = 16 }: { type: ColumnType; size?: number }) {
  const Icon = COLUMN_TYPES.find((one) => one.type === type)!.icon
  return <Icon size={size} />
}

const numbers = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 })
function cellText(column: Column, cell: Cell, people: Person[] = []) {
  if (cell === undefined || cell === null || cell === "") return ""
  if (column.type === "select" || column.type === "status") return column.options?.find((option) => option.id === cell)?.name ?? ""
  if (column.type === "person") return people.find((person) => person.id === cell)?.name ?? ""
  if (column.type === "date") return formatDate(String(cell), longDate)
  if (column.type === "check") return cell ? "Yes" : "No"
  return typeof cell === "number" ? numbers.format(cell) : String(cell)
}

function passes(database: Database, line: Line, filter: NonNullable<DatabaseView["filters"]>[number], people: Person[]) {
  const column = database.columns.find((one) => one.id === filter.column)
  if (!column) return true
  const cell = line.cells[column.id]
  const text = cellText(column, cell, people)
  if (filter.op === "empty") return column.type === "check" ? !cell : !text
  if (filter.op === "not-empty") return column.type === "check" ? !!cell : !!text
  if (!filter.value) return true
  if (filter.op === "contains") return text.toLowerCase().includes(filter.value.toLowerCase())
  const same = column.type === "text" || column.type === "title" || column.type === "number" ? text.toLowerCase() === filter.value.toLowerCase() : String(cell ?? "") === filter.value
  return filter.op === "is" ? same : !same
}

/** The lines a view shows, in its order. */
function linesOf(database: Database, view: DatabaseView, query: string, people: Person[]) {
  const lines = database.lines.filter(
    (line) => (view.filters ?? []).every((filter) => passes(database, line, filter, people)) && (!query || database.columns.some((column) => cellText(column, line.cells[column.id], people).toLowerCase().includes(query.toLowerCase())))
  )
  const column = database.columns.find((one) => one.id === view.sort?.column)
  if (!column) return lines
  const rank = (line: Line) => {
    const cell = line.cells[column.id]
    if (column.type === "check") return cell ? 1 : 0
    if (cell === undefined || cell === null || cell === "") return null
    if (column.type === "select" || column.type === "status") return column.options?.findIndex((option) => option.id === cell) ?? 0
    if (column.type === "number") return Number(cell)
    return column.type === "date" ? String(cell) : cellText(column, cell, people).toLowerCase()
  }
  const way = view.sort?.down ? -1 : 1
  /* What is empty stays at the end both ways. */
  return lines
    .map((line) => ({ line, key: rank(line) }))
    .sort((a, b) => (a.key === null || b.key === null ? Number(a.key === null) - Number(b.key === null) : typeof a.key === "string" && typeof b.key === "string" ? a.key.localeCompare(b.key) * way : (Number(a.key) - Number(b.key)) * way))
    .map(({ line }) => line)
}

function Label({ option, status }: { option?: { name: string; color: Tint }; status?: boolean }) {
  if (!option) return null
  return (
    <span className={cn("inline-flex h-5 max-w-full items-center gap-1.5 text-[14px] leading-5 whitespace-nowrap text-ink", TAG[option.color], status ? "rounded-full ps-[7px] pe-2" : "rounded-[4px] px-1.5")}>
      {status && <span aria-hidden className={cn("size-2 shrink-0 rounded-full", DOT[option.color])} />}
      <span className="truncate">{option.name}</span>
    </span>
  )
}

function CellValue({ column, cell, people }: { column: Column; cell: Cell; people: Person[] }) {
  if (column.type === "select" || column.type === "status") return <Label status={column.type === "status"} option={column.options?.find((option) => option.id === cell)} />
  if (column.type === "person") {
    const person = people.find((one) => one.id === cell)
    return person ? (
      <span className="flex min-w-0 items-center gap-1.5">
        <Face person={person} size={20} />
        <span className="truncate">{person.name}</span>
      </span>
    ) : null
  }
  if (column.type === "check") {
    return (
      <span aria-hidden className={cn("grid size-4 place-items-center rounded-[3px]", cell ? "bg-brand text-brand-ink" : "shadow-[inset_0_0_0_1.5px_var(--edge)]")}>
        {cell && <CheckIcon size={12} strokeWidth={1.7} />}
      </span>
    )
  }
  return <span className="truncate">{cellText(column, cell)}</span>
}

type DatabaseEdit = (database: Database, tag?: string) => void

/** What a cell opens to be changed. */
function CellEditor({ column, cell, people, onChange, onOptions, onClose }: { column: Column; cell: Cell; people: Person[]; onChange: (cell: Cell) => void; onOptions: (options: NonNullable<Column["options"]>, pick: string) => void; onClose: () => void }) {
  if (column.type === "date") {
    const day = typeof cell === "string" && cell ? new Date(`${cell.slice(0, 10)}T00:00:00`) : undefined
    return (
      <div className="p-2">
        <Calendar
          autoFocus
          mode="single"
          selected={day}
          defaultMonth={day}
          onSelect={(next) => {
            onChange(next ? localDay(next) : undefined)
            onClose()
          }}
        />
        {day && (
          <button type="button" className={cn(plainButton, "mt-1 w-full")} onClick={() => (onChange(undefined), onClose())}>
            Clear
          </button>
        )}
      </div>
    )
  }
  const options =
    column.type === "person"
      ? people.map((person) => ({ id: person.id, label: person.name, words: person.email, icon: <Face person={person} size={20} />, picked: person.id === cell, run: () => onChange(person.id) }))
      : (column.options ?? []).map((option) => ({ id: option.id, label: option.name, icon: <span aria-hidden className={cn("size-3 rounded-full", DOT[option.color])} />, picked: option.id === cell, run: () => onChange(option.id) }))
  const none = cell ? [{ id: "none", group: " ", label: "Clear", icon: <XIcon />, run: () => onChange(undefined) }] : []
  const now = column.options ?? []
  const make = (name: string) => {
    const id = newId("option")
    onOptions([...now, { id, name, color: TINTS[(now.length * 3 + 5) % TINTS.length] }], id)
  }
  return <Actions label={column.name} placeholder={column.type === "person" ? "Search people" : "Search or type a new one"} items={[...options, ...none]} onMake={column.type === "person" ? undefined : make} onClose={onClose} />
}

const typedColumn = (type: ColumnType) => type === "title" || type === "text" || type === "number"

function DatabaseBlock({ value, readOnly, onChange }: { value: Database; readOnly: boolean; onChange: DatabaseEdit }) {
  const { people } = useDesk()
  const view = value.views.find((one) => one.id === value.view) ?? value.views[0]
  const [query, setQuery] = React.useState<string | null>(null)
  const [peek, setPeek] = React.useState<string | null>(null)
  const [edit, setEdit] = React.useState<string | null>(null)
  const [panel, setPanel] = React.useState<"filter" | "sort" | null>(null)
  const lines = linesOf(value, view, query?.trim() ?? "", people)
  const setView = (patch: Partial<DatabaseView>) => onChange({ ...value, views: value.views.map((one) => (one.id === view.id ? { ...one, ...patch } : one)) })
  const setLines = (next: Line[], tag?: string) => onChange({ ...value, lines: next }, tag)
  const setCell = (line: string, column: string, cell: Cell) => setLines(value.lines.map((one) => (one.id === line ? { ...one, cells: { ...one.cells, [column]: cell } } : one)))
  const setOptions = (line: string, column: string, options: NonNullable<Column["options"]>, pick: string) =>
    onChange({ ...value, columns: value.columns.map((one) => (one.id === column ? { ...one, options } : one)), lines: value.lines.map((one) => (one.id === line ? { ...one, cells: { ...one.cells, [column]: pick } } : one)) })
  /** A new line gets what the filters ask for, or it would be gone at once. */
  const addLine = (cells: Record<string, Cell> = {}, first = false) => {
    const line: Line = { id: newId("line"), cells: { ...cells } }
    for (const filter of view.filters ?? []) if (filter.op === "is" && filter.value) line.cells[filter.column] = value.columns.find((one) => one.id === filter.column)?.type === "check" ? filter.value === "true" : filter.value
    setLines(first ? [line, ...value.lines] : [...value.lines, line])
    return line.id
  }
  const title = value.columns.find((column) => column.type === "title")!
  const line = value.lines.find((one) => one.id === peek)
  const lineActions = (id: string): [string, React.ReactNode, () => void][] => [
    ["Open", <ExpandIcon key="open" />, () => setPeek(id)],
    ...(readOnly
      ? []
      : ([
          [
            "Duplicate",
            <CopyIcon key="copy" />,
            () => {
              const at = value.lines.findIndex((one) => one.id === id)
              const copy = { ...value.lines[at], id: newId("line") }
              setLines([...value.lines.slice(0, at + 1), copy, ...value.lines.slice(at + 1)])
            },
          ],
          ["Delete", <TrashIcon key="delete" />, () => setLines(value.lines.filter((one) => one.id !== id))],
        ] as [string, React.ReactNode, () => void][])),
  ]
  const tool = cn(quietButton, "text-ink-3")
  const sorted = value.columns.find((column) => column.id === view.sort?.column)
  const rules = view.filters?.length ?? 0

  return (
    <div contentEditable={false} data-own-keys="" className="px-1.5 pt-4 pb-3 text-[16px]">
      <div className="flex min-h-8 flex-wrap items-center gap-x-1 gap-y-1 px-0.5">
        <input
          data-line=""
          aria-label="Name of the database"
          placeholder="Untitled"
          value={value.name}
          readOnly={readOnly}
          onChange={(event) => onChange({ ...value, name: event.target.value }, "name")}
          className="h-8 min-w-24 flex-1 truncate rounded-[4px] bg-transparent text-[22px] font-bold tracking-[-0.01em] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3/70"
        />
        <div className="ms-auto flex items-center max-sm:-ms-2 max-sm:flex-wrap">
          {!readOnly && (
            <>
              <Popover open={panel === "filter"} onOpenChange={(on) => setPanel(on ? "filter" : null)}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger aria-label="Filter" className={cn(tool, rules && "text-brand")}>
                      <FilterIcon />
                    </PopoverTrigger>
                  </TooltipTrigger>
                  <TooltipContent>Filter</TooltipContent>
                </Tooltip>
                <Pop align="end" aria-label="Filter" className="w-[min(500px,var(--radix-popover-content-available-width))]">
                  <FilterPanel database={value} view={view} onChange={(filters) => setView({ filters })} />
                </Pop>
              </Popover>
              <Popover open={panel === "sort"} onOpenChange={(on) => setPanel(on ? "sort" : null)}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger aria-label="Sort" className={cn(tool, sorted && "text-brand")}>
                      <ArrowUpDownIcon />
                    </PopoverTrigger>
                  </TooltipTrigger>
                  <TooltipContent>Sort</TooltipContent>
                </Tooltip>
                <Pop align="end" aria-label="Sort" className="w-[260px]">
                  <Actions
                    label="Sort by"
                    placeholder="Sort by"
                    onClose={() => setPanel(null)}
                    items={[
                      ...value.columns.map((column) => ({
                        id: column.id,
                        label: column.name,
                        icon: <ColumnIcon type={column.type} />,
                        hint: view.sort?.column === column.id ? (view.sort.down ? "Descending" : "Ascending") : undefined,
                        run: () => setView({ sort: { column: column.id, down: view.sort?.column === column.id && !view.sort.down } }),
                      })),
                      ...(sorted ? [{ id: "none", group: " ", label: "Remove the sort", icon: <XIcon />, run: () => setView({ sort: undefined }) }] : []),
                    ]}
                  />
                </Pop>
              </Popover>
            </>
          )}
          <IconButton label="Search" className={tool} aria-expanded={query !== null} onClick={() => setQuery(query === null ? "" : null)}>
            <SearchIcon />
          </IconButton>
          {query !== null && (
            <input
              autoFocus
              aria-label="Search the database"
              placeholder="Type to search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Escape" && setQuery(null)}
              className="h-7 w-32 bg-transparent text-[14px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-base"
            />
          )}
          {!readOnly && (
            <>
              <ViewMenu database={value} view={view} onChange={onChange} onView={setView} className={tool} />
              <button type="button" className={cn(mainButton, "ms-2 h-7 px-2 max-sm:h-10")} onClick={() => setPeek(addLine({}, true))}>
                New
              </button>
            </>
          )}
        </div>
      </div>
      {value.views.length > 1 && (
        <div role="tablist" aria-label="Views" className="mt-1 flex flex-wrap gap-1">
          {value.views.map((one) => (
            <button
              key={one.id}
              type="button"
              role="tab"
              aria-selected={one.id === view.id}
              onClick={() => (readOnly ? undefined : onChange({ ...value, view: one.id }))}
              disabled={readOnly && one.id !== view.id}
              className={cn("focus-ring flex h-8 cursor-pointer items-center gap-2 rounded-full px-3 text-[14px] font-medium transition-colors duration-100 max-sm:h-10", one.id === view.id ? "bg-fill text-ink" : "text-ink-2 hover:bg-hover")}
            >
              {one.type === "table" ? <TableIcon /> : <KanbanIcon />}
              {one.name}
            </button>
          ))}
        </div>
      )}
      {(rules > 0 || sorted) && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {sorted && (
            <button type="button" disabled={readOnly} onClick={() => setPanel("sort")} className="focus-ring flex h-6 cursor-pointer items-center gap-1 rounded-full bg-(--b-blue) px-2.5 text-[14px] text-(--t-blue) max-sm:h-10">
              <ArrowUpIcon size={14} className={view.sort?.down ? "rotate-180" : undefined} />
              {sorted.name}
            </button>
          )}
          {rules > 0 && (
            <button type="button" disabled={readOnly} onClick={() => setPanel("filter")} className="focus-ring flex h-6 cursor-pointer items-center gap-1 rounded-full bg-(--b-blue) px-2.5 text-[14px] text-(--t-blue) max-sm:h-10">
              <FilterIcon size={14} />
              {rules} {rules === 1 ? "rule" : "rules"}
              <ChevronDownIcon size={12} />
            </button>
          )}
        </div>
      )}
      {view.type === "board" ? (
        <Board database={value} view={view} lines={lines} readOnly={readOnly} onLines={setLines} onOpen={setPeek} onAdd={(cells) => setPeek(addLine(cells))} actions={lineActions} />
      ) : (
        <Grid database={value} lines={lines} people={people} readOnly={readOnly} edit={edit} onEdit={setEdit} onCell={setCell} onOptions={setOptions} onChange={onChange} onView={setView} actions={lineActions} onAdd={() => setEdit(`${addLine()}|${title.id}`)} />
      )}
      {!lines.length && value.lines.length > 0 && (
        <p role="status" className="px-2 py-2 text-[14px] text-ink-3">
          Nothing matches.{" "}
          <button
            type="button"
            className="focus-ring cursor-pointer rounded-[4px] text-ink underline underline-offset-[3px]"
            onClick={() => {
              setQuery(null)
              if (rules && !readOnly) setView({ filters: [] })
            }}
          >
            Clear the {rules && !readOnly ? "filters" : "search"}
          </button>
        </p>
      )}
      {line && <LinePeek key={line.id} database={value} line={line} readOnly={readOnly} onClose={() => setPeek(null)} onCell={setCell} onOptions={setOptions} onBlocks={(blocks, tag) => setLines(value.lines.map((one) => (one.id === line.id ? { ...one, blocks } : one)), tag)} />}
    </div>
  )
}

function ViewMenu({ database, view, onChange, onView, className }: { database: Database; view: DatabaseView; onChange: DatabaseEdit; onView: (patch: Partial<DatabaseView>) => void; className: string }) {
  const [open, setOpen] = React.useState(false)
  const groups = database.columns.filter((column) => column.type === "status" || column.type === "select")
  const add = (type: "table" | "board") => {
    const id = newId("view")
    onChange({ ...database, views: [...database.views, { id, name: type === "table" ? "Table" : "Board", type, group: groups[0]?.id }], view: id })
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger aria-label="View" className={className}>
            <SettingsIcon />
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>View</TooltipContent>
      </Tooltip>
      <Pop align="end" aria-label="View" className="flex w-[260px] flex-col overflow-hidden">
        <Actions
          label="View"
          onClose={() => setOpen(false)}
          head={
            <div className="p-2 pb-0">
              <input aria-label="Name of the view" value={view.name} onChange={(event) => onView({ name: event.target.value })} className={input} />
            </div>
          }
          items={[
            { id: "table", group: "Layout", label: "Table", icon: <TableIcon />, picked: view.type === "table", run: () => onView({ type: "table" }) },
            ...(groups.length ? [{ id: "board", group: "Layout", label: "Board", icon: <KanbanIcon />, picked: view.type === "board", run: () => onView({ type: "board", group: view.group ?? groups[0].id }) }] : []),
            ...(view.type === "board" ? [{ id: "group", group: "Layout", label: "Group by", icon: <TagIcon />, items: groups.map((column) => ({ id: column.id, label: column.name, icon: <ColumnIcon type={column.type} />, picked: (view.group ?? groups[0]?.id) === column.id, run: () => onView({ group: column.id }) })) }] : []),
            { id: "add-table", group: "Views", label: "Add a table", icon: <PlusIcon />, run: () => add("table") },
            ...(groups.length ? [{ id: "add-board", group: "Views", label: "Add a board", icon: <PlusIcon />, run: () => add("board") }] : []),
            ...(database.views.length > 1
              ? [
                  {
                    id: "delete",
                    group: "Views",
                    label: "Delete this view",
                    icon: <TrashIcon />,
                    danger: true,
                    run: () => {
                      const views = database.views.filter((one) => one.id !== view.id)
                      onChange({ ...database, views, view: views[0].id })
                    },
                  },
                ]
              : []),
          ]}
        />
      </Pop>
    </Popover>
  )
}

const OPS: { op: FilterOp; name: string }[] = [
  { op: "is", name: "Is" },
  { op: "is-not", name: "Is not" },
  { op: "contains", name: "Contains" },
  { op: "empty", name: "Is empty" },
  { op: "not-empty", name: "Is not empty" },
]
const selectBox = "h-8 min-w-0 cursor-pointer appearance-none rounded-[6px] border border-line-field bg-(--popover) px-2 text-[14px] text-ink outline-none focus-visible:outline-2 focus-visible:outline-(--focus) max-sm:h-10 max-sm:text-base"

function FilterPanel({ database, view, onChange }: { database: Database; view: DatabaseView; onChange: (filters: NonNullable<DatabaseView["filters"]>) => void }) {
  const { people } = useDesk()
  const filters = view.filters ?? []
  const set = (id: string, patch: Partial<(typeof filters)[number]>) => onChange(filters.map((filter) => (filter.id === id ? { ...filter, ...patch } : filter)))
  return (
    <div className="p-2">
      {filters.map((filter, n) => {
        const column = database.columns.find((one) => one.id === filter.column) ?? database.columns[0]
        const choices =
          column.type === "person" ? people.map((person) => ({ id: person.id, name: person.name })) : column.type === "check" ? [{ id: "true", name: "Checked" }, { id: "false", name: "Not checked" }] : column.options
        const free = typedColumn(column.type)
        return (
          <div key={filter.id} className="mb-2 flex flex-wrap items-center gap-2">
            <span className="w-12 ps-2 text-[14px] text-ink-2">{n ? "And" : "Where"}</span>
            <select
              aria-label="Column"
              value={column.id}
              onChange={(event) => {
                const next = database.columns.find((one) => one.id === event.target.value)!
                set(filter.id, { column: next.id, op: typedColumn(next.type) ? "contains" : "is", value: "" })
              }}
              className={cn(selectBox, "max-w-32")}
            >
              {database.columns.map((one) => (
                <option key={one.id} value={one.id}>
                  {one.name}
                </option>
              ))}
            </select>
            <select aria-label="Rule" value={filter.op} onChange={(event) => set(filter.id, { op: event.target.value as FilterOp })} className={selectBox}>
              {OPS.filter((one) => free || one.op !== "contains").map((one) => (
                <option key={one.op} value={one.op}>
                  {one.name}
                </option>
              ))}
            </select>
            {filter.op !== "empty" &&
              filter.op !== "not-empty" &&
              (free || column.type === "date" ? (
                <input aria-label="Value" type={column.type === "date" ? "date" : "text"} placeholder="Type a value" value={filter.value} onChange={(event) => set(filter.id, { value: event.target.value })} className={cn(input, "h-8 w-auto min-w-24 flex-1")} />
              ) : (
                <select aria-label="Value" value={filter.value} onChange={(event) => set(filter.id, { value: event.target.value })} className={cn(selectBox, "min-w-24 flex-1")}>
                  <option value="">Choose</option>
                  {choices?.map((choice) => (
                    <option key={choice.id} value={choice.id}>
                      {choice.name}
                    </option>
                  ))}
                </select>
              ))}
            <button type="button" aria-label="Remove the rule" className={cn(quietButton, "ms-auto")} onClick={() => onChange(filters.filter((one) => one.id !== filter.id))}>
              <TrashIcon />
            </button>
          </div>
        )
      })}
      {!filters.length && <p className="px-2 pt-1 pb-2 text-[14px] text-ink-3">No rules yet. Every line shows.</p>}
      <button
        type="button"
        className="focus-ring-inset flex h-8 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2 text-[14px] text-ink-2 hover:bg-hover max-sm:h-10"
        onClick={() => {
          const column = database.columns.find((one) => one.type === "status") ?? database.columns[0]
          onChange([...filters, { id: newId("rule"), column: column.id, op: typedColumn(column.type) ? "contains" : "is", value: "" }])
        }}
      >
        <PlusIcon />
        Add a rule
      </button>
      {filters.length > 0 && (
        <button type="button" className="focus-ring-inset flex h-8 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2 text-[14px] text-ink-2 hover:bg-hover max-sm:h-10" onClick={() => onChange([])}>
          <TrashIcon />
          Delete the filter
        </button>
      )}
    </div>
  )
}

/* ---- As a table. The arrows walk its cells, Enter or a letter writes in one. */

const widthOf = (column: Column) => column.width ?? { title: 156, text: 180, number: 110, select: 141, status: 141, date: 141, person: 145, check: 90 }[column.type]

type GridProps = {
  database: Database
  lines: Line[]
  people: Person[]
  readOnly: boolean
  edit: string | null
  onEdit: (key: string | null) => void
  onCell: (line: string, column: string, cell: Cell) => void
  onOptions: (line: string, column: string, options: NonNullable<Column["options"]>, pick: string) => void
  onChange: DatabaseEdit
  onView: (patch: Partial<DatabaseView>) => void
  actions: (line: string) => [string, React.ReactNode, () => void][]
  onAdd: () => void
}

function Grid({ database, lines, people, readOnly, edit, onEdit, onCell, onOptions, onChange, onView, actions, onAdd }: GridProps) {
  const { columns } = database
  const grid = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState<[number, number]>([0, 0])
  const [first, setFirst] = React.useState("")
  const total = columns.reduce((sum, column) => sum + widthOf(column), 0)
  const go = (row: number, column: number) => {
    const next: [number, number] = [Math.min(Math.max(row, 0), lines.length - 1), Math.min(Math.max(column, 0), columns.length - 1)]
    setAt(next)
    grid.current?.querySelector<HTMLElement>(`[data-cell="${next[0]}-${next[1]}"]`)?.focus()
  }
  function onKeyDown(event: React.KeyboardEvent, row: number, n: number) {
    if (event.target !== event.currentTarget || edit) return
    const line = lines[row]
    const column = columns[n]
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (step) go(row + step[0], n + step[1])
    else if (event.key === "Home") go(row, 0)
    else if (event.key === "End") go(row, columns.length - 1)
    else if (readOnly) return
    else if (event.key === "Enter" || event.key === "F2" || (event.key === " " && column.type === "check")) {
      if (column.type === "check") onCell(line.id, column.id, !line.cells[column.id])
      else {
        setFirst("")
        onEdit(`${line.id}|${column.id}`)
      }
    } else if (event.key === "Backspace" || event.key === "Delete") onCell(line.id, column.id, undefined)
    else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && typedColumn(column.type)) {
      setFirst(event.key)
      onEdit(`${line.id}|${column.id}`)
    } else return
    event.preventDefault()
  }
  return (
    <div className="relative me-[calc(-1*var(--end,0px))] mt-1 overflow-x-auto overscroll-x-contain pe-[var(--end,0px)]">
      <div ref={grid} role="grid" aria-label={database.name || "Database"} aria-rowcount={lines.length + 1} className="w-max text-[14px]" style={{ minWidth: total + (readOnly ? 0 : 64) }}>
        <div role="row" className="flex h-[37px] border-b border-line text-ink-2">
          {columns.map((column) => (
            <ColumnHead key={column.id} database={database} column={column} readOnly={readOnly} onChange={onChange} onView={onView} />
          ))}
          {!readOnly && (
            <div role="columnheader" className="flex items-center">
              <AddColumn onPick={(type, name) => onChange({ ...database, columns: [...columns, { id: newId("column"), name, type, ...((type === "select" || type === "status") && { options: [] }) }] })} />
            </div>
          )}
        </div>
        {lines.map((line, row) => (
          <div key={line.id} role="row" aria-rowindex={row + 2} className="group/line flex h-[38px] border-b border-line">
            {columns.map((column, n) => {
              const key = `${line.id}|${column.id}`
              const editing = edit === key
              const cell = line.cells[column.id]
              const typed = typedColumn(column.type)
              const box = (
                <div
                  data-cell={`${row}-${n}`}
                  role="gridcell"
                  tabIndex={at[0] === row && at[1] === n ? 0 : -1}
                  aria-readonly={readOnly || undefined}
                  aria-checked={column.type === "check" ? !!cell : undefined}
                  aria-label={cellText(column, cell, people) ? undefined : `${column.name}, empty`}
                  onFocus={() => setAt([row, n])}
                  onKeyDown={(event) => onKeyDown(event, row, n)}
                  onClick={() => {
                    if (readOnly || editing) return
                    if (column.type === "check") return onCell(line.id, column.id, !cell)
                    setFirst("")
                    onEdit(key)
                  }}
                  className={cn("focus-ring-inset relative flex shrink-0 items-center px-2 outline-none", !readOnly && "cursor-pointer", n < columns.length && "border-e border-line", column.type === "title" && "font-medium", column.type === "number" && "justify-end tabular-nums")}
                  style={{ width: widthOf(column) }}
                >
                  {column.type === "title" && <FileTextIcon size={18} className="me-1.5 shrink-0 text-ink-3" />}
                  {editing && typed ? (
                    <CellInput
                      label={column.name}
                      type={column.type}
                      value={first || (cell === undefined || cell === null ? "" : String(cell))}
                      onDone={(next, way) => {
                        const text = next?.trim()
                        if (text !== undefined) {
                          const number = Number(text.replace(/,/g, ""))
                          const now = column.type === "number" ? (text && Number.isFinite(number) ? number : undefined) : text || undefined
                          if (now !== (cell ?? undefined)) onCell(line.id, column.id, now)
                        }
                        onEdit(null)
                        if (way) queueMicrotask(() => go(row + way[0], n + way[1]))
                      }}
                    />
                  ) : (
                    <CellValue column={column} cell={cell} people={people} />
                  )}
                  {column.type === "title" && !editing && (
                    <span className="absolute end-1 flex rounded-[6px] bg-(--page) opacity-0 shadow-[0_0_0_1px_var(--line-strong)] group-hover/line:opacity-100 focus-within:opacity-100 [@media(hover:none)]:static [@media(hover:none)]:ms-auto [@media(hover:none)]:opacity-100" onClick={(event) => event.stopPropagation()}>
                      <LineMenu items={actions(line.id)} name={cellText(column, cell) || "New page"} />
                    </span>
                  )}
                </div>
              )
              return (
                <React.Fragment key={column.id}>
                  {box}
                  {editing && !typed && column.type !== "check" && (
                    <CellPop label={column.name} wide={column.type !== "date"} find={() => grid.current?.querySelector(`[data-cell="${row}-${n}"]`)} onClose={() => (onEdit(null), go(row, n))}>
                      <CellEditor column={column} cell={cell} people={people} onChange={(next) => onCell(line.id, column.id, next)} onOptions={(options, pick) => onOptions(line.id, column.id, options, pick)} onClose={() => (onEdit(null), go(row, n))} />
                    </CellPop>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        ))}
        {!readOnly && (
          <div role="row">
            <div role="gridcell">
              <button type="button" onClick={onAdd} className="focus-ring-inset flex h-[38px] w-full cursor-pointer items-center gap-2 px-2.5 text-ink-3 hover:bg-hover">
                <PlusIcon size={16} />
                New page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/** The list or the calendar under a cell. It stands beside the cell and not around it, so the cell keeps the focus it gets back. */
function CellPop({ label, wide, find, onClose, children }: { label: string; wide: boolean; find: () => Element | null | undefined; onClose: () => void; children: React.ReactNode }) {
  const [anchor] = React.useState<Spot>(() => ({ getBoundingClientRect: () => find()?.getBoundingClientRect() ?? new DOMRect() }))
  return (
    <Popover open onOpenChange={(on) => !on && onClose()}>
      <PopoverAnchor virtualRef={{ current: anchor }} />
      <Pop aria-label={label} sideOffset={-1} className={cn("flex flex-col overflow-hidden", wide ? "w-[240px]" : "w-auto")} onCloseAutoFocus={(event) => event.preventDefault()}>
        {children}
      </Pop>
    </Popover>
  )
}

function CellInput({ label, type, value, onDone }: { label: string; type: ColumnType; value: string; onDone: (value: string | null, way?: [number, number]) => void }) {
  const [text, setText] = React.useState(value)
  const done = React.useRef(false)
  const finish = (next: string | null, way?: [number, number]) => {
    if (done.current) return
    done.current = true
    onDone(next, way)
  }
  return (
    <input
      autoFocus
      aria-label={label}
      inputMode={type === "number" ? "decimal" : undefined}
      value={text}
      onFocus={(event) => event.target.setSelectionRange(text.length, text.length)}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => finish(text)}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return
        const way = { Enter: [1, 0], Tab: [0, event.shiftKey ? -1 : 1], Escape: [0, 0] }[event.key] as [number, number] | undefined
        if (!way) return
        event.preventDefault()
        event.stopPropagation()
        finish(event.key === "Escape" ? null : text, way)
      }}
      className={cn("absolute inset-0 z-10 rounded-[6px] bg-(--popover) px-2 text-[14px] shadow-(--elev-pop) outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 max-sm:text-base", type === "title" && "font-medium", type === "number" && "text-end")}
    />
  )
}

function LineMenu({ items, name }: { items: [string, React.ReactNode, () => void][]; name: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`Menu of ${name}`} className="focus-ring grid size-6 cursor-pointer place-items-center rounded-[6px] text-ink-2 hover:bg-hover [@media(hover:none)]:size-9">
        <MoreIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="default" className={cn(pop, "min-w-40 p-1")}>
        {items.map(([label, icon, run]) => (
          <DropdownMenuItem key={label} variant={label === "Delete" ? "destructive" : "default"} className={menuItem} onSelect={run}>
            {icon}
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ColumnHead({ database, column, readOnly, onChange, onView }: { database: Database; column: Column; readOnly: boolean; onChange: DatabaseEdit; onView: (patch: Partial<DatabaseView>) => void }) {
  const [open, setOpen] = React.useState(false)
  const from = React.useRef<{ x: number; width: number } | null>(null)
  const { columns } = database
  const at = columns.findIndex((one) => one.id === column.id)
  const set = (patch: Partial<Column>, tag?: string) => onChange({ ...database, columns: columns.map((one) => (one.id === column.id ? { ...one, ...patch } : one)) }, tag)
  const insert = (index: number) => onChange({ ...database, columns: [...columns.slice(0, index), { id: newId("column"), name: "Text", type: "text" }, ...columns.slice(index)] })
  const move = (by: number) => {
    const next = columns.filter((one) => one.id !== column.id)
    next.splice(at + by, 0, column)
    onChange({ ...database, columns: next })
  }
  const words = (
    <>
      <span className="text-ink-3">
        <ColumnIcon type={column.type} />
      </span>
      <span className="truncate">{column.name}</span>
    </>
  )
  if (readOnly) {
    return (
      <div role="columnheader" className="flex shrink-0 items-center gap-1.5 px-2" style={{ width: widthOf(column) }}>
        {words}
      </div>
    )
  }
  return (
    <div role="columnheader" className="relative flex shrink-0 items-center" style={{ width: widthOf(column) }}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="focus-ring-inset flex h-full w-full cursor-pointer items-center gap-1.5 rounded-[4px] px-2 text-start hover:bg-hover">{words}</PopoverTrigger>
        <Pop aria-label={column.name} sideOffset={2} className="flex w-[240px] flex-col overflow-hidden">
          <Actions
            label={column.name}
            onClose={() => setOpen(false)}
            head={
              <div className="p-2 pb-0">
                <input autoFocus aria-label="Name of the column" value={column.name} onChange={(event) => set({ name: event.target.value }, `head-${column.id}`)} onKeyDown={(event) => event.key === "Enter" && setOpen(false)} className={input} />
              </div>
            }
            items={[
              ...(column.type === "title"
                ? []
                : [
                    {
                      id: "type",
                      label: "Type",
                      icon: <ColumnIcon type={column.type} />,
                      items: COLUMN_TYPES.slice(1).map((one) => ({
                        id: one.type,
                        label: one.name,
                        icon: <one.icon size={16} />,
                        picked: one.type === column.type,
                        run: () => {
                          if (one.type !== column.type) onChange(retype(database, column, one.type))
                        },
                      })),
                    },
                  ]),
              { id: "up", group: " ", label: "Sort ascending", icon: <ArrowUpIcon />, run: () => onView({ sort: { column: column.id } }) },
              { id: "down", group: " ", label: "Sort descending", icon: <ArrowUpIcon className="rotate-180" />, run: () => onView({ sort: { column: column.id, down: true } }) },
              { id: "before", group: "  ", label: "Insert before", icon: <PlusIcon />, run: () => insert(at) },
              { id: "after", group: "  ", label: "Insert after", icon: <PlusIcon />, run: () => insert(at + 1) },
              ...(at > 0 ? [{ id: "left", group: "  ", label: "Move towards the start", icon: <ArrowUpIcon className="-rotate-90 rtl:rotate-90" />, run: () => move(-1) }] : []),
              ...(at < columns.length - 1 ? [{ id: "right", group: "  ", label: "Move towards the end", icon: <ArrowUpIcon className="rotate-90 rtl:-rotate-90" />, run: () => move(1) }] : []),
              ...(column.type === "title"
                ? []
                : [
                    {
                      id: "delete",
                      group: "   ",
                      label: "Delete column",
                      icon: <TrashIcon />,
                      danger: true,
                      run: () =>
                        onChange({
                          ...database,
                          columns: columns.filter((one) => one.id !== column.id),
                          views: database.views.map((view) => ({ ...view, sort: view.sort?.column === column.id ? undefined : view.sort, filters: view.filters?.filter((filter) => filter.column !== column.id), ...(view.group === column.id && { group: undefined, type: "table" as const }) })),
                        }),
                    },
                  ]),
            ]}
          />
        </Pop>
      </Popover>
      <span
        aria-hidden
        className="absolute -end-1 inset-y-0 z-10 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:start-[3px] after:w-[3px] after:rounded-full hover:after:bg-(--drop) max-sm:hidden"
        onPointerDown={(event) => {
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = { x: event.clientX, width: widthOf(column) }
        }}
        onPointerMove={(event) => {
          if (!from.current) return
          const way = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
          set({ width: Math.round(Math.max(72, from.current.width + (event.clientX - from.current.x) * way)) }, `width-${column.id}`)
        }}
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
      />
    </div>
  )
}

/** Another type for a column keeps what can be kept. */
function retype(database: Database, column: Column, type: ColumnType): Database {
  const pick = type === "select" || type === "status"
  const texts = new Map(database.lines.map((line) => [line.id, cellText(column, line.cells[column.id])]))
  const names = [...new Set([...texts.values()].filter(Boolean))]
  const options = pick ? (column.options ?? names.map((name, n) => ({ id: newId(`option${n}`), name, color: TINTS[(n * 3 + 5) % TINTS.length] }))) : undefined
  const cellOf = (line: Line): Cell => {
    const text = texts.get(line.id) ?? ""
    if (pick) return column.options ? line.cells[column.id] : options?.find((option) => option.name === text)?.id
    if (type === "number") return text && Number.isFinite(Number(text.replace(/,/g, ""))) ? Number(text.replace(/,/g, "")) : undefined
    if (type === "check") return column.type === "check" ? line.cells[column.id] : undefined
    return type === "text" ? text || undefined : undefined
  }
  return {
    ...database,
    columns: database.columns.map((one) => (one.id === column.id ? { ...one, type, options } : one)),
    lines: database.lines.map((line) => ({ ...line, cells: { ...line.cells, [column.id]: cellOf(line) } })),
    views: database.views.map((view) => ({ ...view, filters: view.filters?.filter((filter) => filter.column !== column.id), ...(!pick && view.group === column.id && { group: undefined, type: "table" as const }) })),
  }
}

function AddColumn({ onPick }: { onPick: (type: ColumnType, name: string) => void }) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label="Add a column" className={cn(quietButton, "mx-0.5 text-ink-3")}>
        <PlusIcon />
      </PopoverTrigger>
      <Pop aria-label="New column" className="flex w-[220px] flex-col overflow-hidden">
        <Actions label="New column" onClose={() => setOpen(false)} items={COLUMN_TYPES.slice(1).map((one) => ({ id: one.type, group: "Type", label: one.name, icon: <one.icon size={16} />, run: () => onPick(one.type, one.name) }))} />
      </Pop>
    </Popover>
  )
}

/* ---- As a board. A card is dragged to another lane, or moved with its menu. */

function Board({ database, view, lines, readOnly, onLines, onOpen, onAdd, actions }: { database: Database; view: DatabaseView; lines: Line[]; readOnly: boolean; onLines: (lines: Line[]) => void; onOpen: (line: string) => void; onAdd: (cells: Record<string, Cell>) => void; actions: (line: string) => [string, React.ReactNode, () => void][] }) {
  const groups = database.columns.filter((column) => column.type === "status" || column.type === "select")
  const column = groups.find((one) => one.id === view.group) ?? groups[0]
  const title = database.columns.find((one) => one.type === "title")!
  const board = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ id: string; x: number; y: number; card: HTMLElement; ghost: HTMLElement | null; timer: number; at: { x: number; y: number } } | null>(null)
  const moved = React.useRef(false)
  const [drop, setDrop] = React.useState<{ lane: string; before: string | null } | null>(null)
  const [dragging, setDragging] = React.useState<string | null>(null)
  if (!column) return <p className="px-2 py-3 text-[14px] text-ink-3">Add a status or a select column to see a board.</p>
  const none = lines.some((line) => !column.options?.some((option) => option.id === line.cells[column.id]))
  const lanes: { id: string; name: string; color: Tint }[] = [...(none ? [{ id: "", name: `No ${column.name.toLowerCase()}`, color: "gray" as Tint }] : []), ...(column.options ?? [])]
  const laneOf = (line: Line) => (column.options?.some((option) => option.id === line.cells[column.id]) ? String(line.cells[column.id]) : "")

  function put(id: string, lane: string, before: string | null) {
    const line = database.lines.find((one) => one.id === id)
    if (!line || before === id) return
    const rest = database.lines.filter((one) => one.id !== id)
    const at = before ? rest.findIndex((one) => one.id === before) : rest.length
    onLines([...rest.slice(0, at), { ...line, cells: { ...line.cells, [column.id]: lane || undefined } }, ...rest.slice(at)])
  }
  function aim() {
    const now = drag.current
    if (!now?.ghost || !board.current) return
    now.ghost.style.transform = `translate(${now.at.x - now.x}px, ${now.at.y - now.y}px) rotate(2deg)`
    const lane = Array.from(board.current.querySelectorAll<HTMLElement>("[data-lane]")).find((el) => {
      const rect = el.getBoundingClientRect()
      return now.at.x >= rect.left - 6 && now.at.x <= rect.right + 6
    })
    if (!lane) return setDrop(null)
    const next = Array.from(lane.querySelectorAll<HTMLElement>("[data-card]")).find((el) => {
      const rect = el.getBoundingClientRect()
      return el.dataset.card !== now.id && now.at.y < rect.top + rect.height / 2
    })
    setDrop({ lane: lane.dataset.lane!, before: next?.dataset.card ?? null })
  }
  function finish(done: boolean) {
    const now = drag.current
    if (!now) return
    drag.current = null
    cancelAnimationFrame(now.timer)
    now.ghost?.remove()
    if (done && now.ghost && drop) put(now.id, drop.lane, drop.before)
    setDrop(null)
    setDragging(null)
  }
  const line = <div aria-hidden className="h-1 rounded-[2px] bg-(--drop)" />

  return (
    <div ref={board} className="relative me-[calc(-1*var(--end,0px))] mt-3 flex gap-3 overflow-x-auto overscroll-x-contain pe-[var(--end,0px)] pb-2">
      {lanes.map((lane) => {
        const cards = lines.filter((one) => laneOf(one) === lane.id)
        return (
          <section key={lane.id} data-lane={lane.id} aria-label={`${lane.name}, ${cards.length}`} className={cn("flex w-[196px] shrink-0 flex-col gap-1.5 self-start rounded-[10px] p-[7px]", lane.color === "gray" ? "bg-(--canvas)" : BACK[lane.color])}>
            <h4 className="mb-1 flex h-6 items-center gap-2.5 text-[14px] font-normal">
              <Label status={column.type === "status"} option={lane} />
              <span className={cn("tabular-nums", TEXT[lane.color])}>{cards.length}</span>
            </h4>
            {cards.map((card) => {
              const name = cellText(title, card.cells[title.id]) || "New page"
              return (
                <React.Fragment key={card.id}>
                  {drop?.lane === lane.id && drop.before === card.id && line}
                  <div
                    data-card={card.id}
                    onPointerDown={(event) => {
                      moved.current = false
                      if (readOnly || event.button || event.pointerType === "touch" || (event.target as Element).closest("[aria-haspopup]")) return
                      drag.current = { id: card.id, x: event.clientX, y: event.clientY, card: event.currentTarget, ghost: null, timer: 0, at: { x: event.clientX, y: event.clientY } }
                    }}
                    onPointerMove={(event) => {
                      const now = drag.current
                      if (!now || !board.current) return
                      now.at = { x: event.clientX, y: event.clientY }
                      if (!now.ghost && Math.hypot(event.clientX - now.x, event.clientY - now.y) > 4) {
                        moved.current = true
                        event.currentTarget.setPointerCapture(event.pointerId)
                        const rect = now.card.getBoundingClientRect()
                        const ghost = now.card.cloneNode(true) as HTMLElement
                        ghost.removeAttribute("data-card")
                        ghost.inert = true
                        ghost.style.cssText = `position:fixed;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;z-index:60;pointer-events:none;box-shadow:var(--elev-pop)`
                        board.current.append(ghost)
                        now.ghost = ghost
                        setDragging(now.id)
                        const step = () => {
                          const live = drag.current
                          const el = board.current
                          if (!live || !el) return
                          const { left, right } = el.getBoundingClientRect()
                          const by = live.at.x < left + 40 ? -8 : live.at.x > Math.min(right, window.innerWidth) - 40 ? 8 : 0
                          if (by) {
                            el.scrollLeft += by
                            aim()
                          }
                          live.timer = requestAnimationFrame(step)
                        }
                        now.timer = requestAnimationFrame(step)
                      }
                      aim()
                    }}
                    onPointerUp={() => finish(true)}
                    onPointerCancel={() => finish(false)}
                    className={cn("group/card relative rounded-[10px] bg-(--surface) shadow-[0_0_0_1px_var(--line),var(--elev-card)] select-none", dragging === card.id && "opacity-40")}
                  >
                    <button type="button" onClick={() => !moved.current && onOpen(card.id)} className="focus-ring flex min-h-[41px] w-full cursor-pointer items-center gap-2 rounded-[10px] px-3 py-2 text-start text-[16px] font-medium">
                      <FileTextIcon size={18} className="shrink-0 text-ink-3" />
                      <span className="min-w-0 break-words">{name}</span>
                    </button>
                    {!readOnly && (
                      <span className="absolute end-1.5 top-1.5 rounded-[6px] bg-(--surface) opacity-0 shadow-[0_0_0_1px_var(--line-strong)] group-hover/card:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
                        <LineMenu
                          name={name}
                          items={[...actions(card.id), ...lanes.filter((other) => other.id !== lane.id && other.id).map((other): [string, React.ReactNode, () => void] => [`Move to ${other.name}`, <span key={other.id} className={cn("size-2 rounded-full", DOT[other.color])} />, () => put(card.id, other.id, null)])]}
                        />
                      </span>
                    )}
                  </div>
                </React.Fragment>
              )
            })}
            {drop?.lane === lane.id && drop.before === null && line}
            {!readOnly && (
              <button type="button" onClick={() => onAdd({ [column.id]: lane.id || undefined })} className={cn("focus-ring flex h-[41px] cursor-pointer items-center gap-2 rounded-[10px] px-3 text-[16px] shadow-[inset_0_0_0_1px_var(--line)] transition-colors duration-100 hover:bg-hover", TEXT[lane.color])}>
                <PlusIcon size={18} />
                New page
              </button>
            )}
          </section>
        )
      })}
    </div>
  )
}

/* ---- A line, opened as a small page */

function LinePeek({ database, line, readOnly, onClose, onCell, onOptions, onBlocks }: { database: Database; line: Line; readOnly: boolean; onClose: () => void; onCell: GridProps["onCell"]; onOptions: GridProps["onOptions"]; onBlocks: (blocks: Block[], tag: string) => void }) {
  const { people } = useDesk()
  const [edit, setEdit] = React.useState<string | null>(null)
  const title = database.columns.find((column) => column.type === "title")!
  const [editor] = React.useState(() => createEditor({ title: cellText(title, line.cells[title.id]), blocks: line.blocks ?? [] }))
  const last = React.useRef({ onBlocks, onCell, title: editor.state.doc.title })
  React.useEffect(() => {
    last.current = { ...last.current, onBlocks, onCell }
    const onEdit = (doc: Doc) => {
      if (doc.title !== last.current.title) {
        last.current.title = doc.title
        last.current.onCell(line.id, title.id, doc.title || undefined)
      } else last.current.onBlocks(doc.blocks, `line-${line.id}`)
    }
    editor.tune({ onEdit })
    return () => editor.tune({ onEdit: null })
  }, [editor, line.id, title.id, onBlocks, onCell])

  return (
    <Dialog open onOpenChange={(on) => !on && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        data-density="default"
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          if (!readOnly) editor.set({ sel: caret(TITLE, editor.state.doc.title.length), tick: editor.state.tick + 1 })
        }}
        className={cn(look, "h-[min(720px,calc(100dvh-4rem))] gap-0 overflow-hidden rounded-[12px] border-0 bg-(--page) p-0 sm:max-w-[820px] max-sm:mb-0 max-sm:h-[calc(100dvh-2.5rem)] max-sm:max-w-full max-sm:rounded-b-none")}
      >
        <DialogTitle className="sr-only">{cellText(title, line.cells[title.id]) || "New page"}</DialogTitle>
        <div className="flex h-11 shrink-0 items-center px-2">
          <IconButton label="Close" onClick={onClose}>
            <XIcon />
          </IconButton>
          <span className="truncate ps-1 text-[14px] text-ink-3">In {database.name || "Untitled"}</span>
        </div>
        <div data-pane="" className="@container min-h-0 flex-1 overflow-y-auto overscroll-contain pt-6 pb-10">
          <PageBody editor={editor} readOnly={readOnly} className="mx-auto w-full max-w-[660px] px-6 max-sm:px-3">
            <div className="px-2 pt-3 pb-1 text-[14px]">
              {database.columns.filter((column) => column !== title).map((column) => {
                const cell = line.cells[column.id]
                const typed = typedColumn(column.type)
                const words = `${column.name}, ${cellText(column, cell, people) || "empty"}`
                const value = (
                  <button
                    type="button"
                    disabled={readOnly}
                    role={column.type === "check" ? "checkbox" : undefined}
                    aria-checked={column.type === "check" ? !!cell : undefined}
                    aria-label={words}
                    onClick={() => (column.type === "check" ? onCell(line.id, column.id, !cell) : setEdit(column.id))}
                    className="focus-ring flex min-h-[34px] min-w-0 flex-1 cursor-pointer items-center rounded-[6px] px-2 text-start hover:bg-hover disabled:cursor-default max-sm:min-h-10"
                  >
                    {cellText(column, cell, people) || column.type === "check" ? <CellValue column={column} cell={cell} people={people} /> : <span className="text-ink-3">Empty</span>}
                  </button>
                )
                return (
                  <div key={column.id} className="relative flex items-center gap-1">
                    <span className="flex w-40 shrink-0 items-center gap-1.5 text-ink-2 max-sm:w-28">
                      <span className="text-ink-3">
                        <ColumnIcon type={column.type} />
                      </span>
                      <span className="truncate">{column.name}</span>
                    </span>
                    {edit === column.id && typed ? (
                      <span className="relative h-[34px] flex-1">
                        <CellInput
                          label={column.name}
                          type={column.type}
                          value={cell === undefined || cell === null ? "" : String(cell)}
                          onDone={(next) => {
                            const text = next?.trim()
                            if (text !== undefined) onCell(line.id, column.id, column.type === "number" ? (text && Number.isFinite(Number(text)) ? Number(text) : undefined) : text || undefined)
                            setEdit(null)
                          }}
                        />
                      </span>
                    ) : edit === column.id ? (
                      <Popover open onOpenChange={(on) => !on && setEdit(null)}>
                        <PopoverAnchor asChild>{value}</PopoverAnchor>
                        <Pop aria-label={column.name} className={cn("flex flex-col overflow-hidden", column.type === "date" ? "w-auto" : "w-[240px]")}>
                          <CellEditor column={column} cell={cell} people={people} onChange={(next) => onCell(line.id, column.id, next)} onOptions={(options, pick) => onOptions(line.id, column.id, options, pick)} onClose={() => setEdit(null)} />
                        </Pop>
                      </Popover>
                    ) : (
                      value
                    )}
                  </div>
                )
              })}
              <div className="mt-2 h-px bg-line" />
            </div>
          </PageBody>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ------------------------------------------------ The title, the blocks and their tools */

type BodyProps = {
  editor: Editor
  readOnly: boolean
  className?: string
  /** Between the title and the first block. */
  children?: React.ReactNode
  /** The ids of the open threads, with a space between. */
  talks?: string
  onTalk?: (id: string) => void
  onComment?: (sel: Sel) => void
  /** Inside the box the text is in, so it can be placed beside a line. */
  beside?: React.ReactNode
  /** After the last block. */
  after?: React.ReactNode
  start?: "slash" | "format" | "block-menu"
}

function PageBody({ editor, readOnly, className, children, talks = "", onTalk, onComment, beside, after, start }: BodyProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const outer = useDesk()
  const doc = useEditor(editor, (state) => state.doc)
  const picked = useEditor(editor, (state) => state.picked)
  const slash = useEditor(editor, (state) => state.slash)
  const tick = useEditor(editor, (state) => state.tick)
  const [menu, setMenu] = React.useState<{ ids: string[]; at: Spot } | null>(null)
  const [panel, setPanel] = React.useState<ToolbarPanel>(null)
  const phone = useWidth("(max-width: 639px)")
  const rows = React.useMemo(() => layOut(doc.blocks), [doc.blocks])

  const menuAt = (ids: string[]) => {
    if (!ids.length) return
    const row = editor.box?.querySelector<HTMLElement>(`[data-block="${CSS.escape(ids[0])}"]`)
    if (row) setMenu({ ids, at: { getBoundingClientRect: () => row.getBoundingClientRect() } })
  }
  const talkAbout = (ids: string[]) => {
    const list = editor.state.doc.blocks.filter((block) => ids.includes(block.id) && hasText(block) && textOf(block.text))
    if (list.length) onComment?.({ anchor: { leaf: list[0].id, at: 0 }, focus: { leaf: list.at(-1)!.id, at: textOf(list.at(-1)!.text).length } })
  }
  const acts = React.useRef<Acts>(null!)
  React.useLayoutEffect(() => {
    acts.current = {
      menu: () => menuAt(targets(editor.state)),
      link: () => setPanel("link"),
      comment: () => editor.state.sel && onComment?.(editor.state.sel),
      openTalk: (id) => onTalk?.(id),
      follow: outer.follow,
      open: outer.open,
    }
  })

  React.useLayoutEffect(() => {
    editor.tune({ readOnly, talks: new Set(talks.split(" ")) })
  }, [editor, readOnly, talks])
  React.useLayoutEffect(() => (box.current ? attach(editor, box.current, acts) : undefined), [editor])
  /* React has drawn the change, so now the caret goes where it belongs. */
  React.useLayoutEffect(() => {
    if (tick) placeSelection(editor)
  }, [editor, tick])

  /* Opens the page with a menu in it. For a demo, or for a link that shows how something works. */
  const begin = React.useRef(start)
  function show() {
    if (!begin.current) return
    const { blocks } = editor.state.doc
    const line = blocks.find((block) => block.type === "text" && textOf(block.text).length > 40)
    if (!line) return
    if (begin.current === "slash") {
      const next = newBlock("text", { text: [{ text: "/" }] })
      editor.commit(insertAt(editor.state.doc, blocks.indexOf(line) + 1, next), { sel: caret(next.id, 1), slash: { leaf: next.id, at: 0 } })
    } else if (begin.current === "format") {
      const words = /^\S+\s\S+\s\S+/.exec(textOf(line.text))![0]
      editor.set({ sel: { anchor: { leaf: line.id, at: 0 }, focus: { leaf: line.id, at: words.length } }, tick: editor.state.tick + 1 })
    } else {
      pickBlocks(editor, [line.id])
      menuAt([line.id])
    }
    begin.current = undefined
  }
  React.useEffect(() => {
    const frame = requestAnimationFrame(show)
    return () => cancelAnimationFrame(frame)
  })

  /** Below the last line: write there. */
  function writeAtEnd() {
    if (readOnly) return
    const { doc: now } = editor.state
    const last = now.blocks.at(-1)
    if (last && hasText(last) && !textOf(last.text) && last.type === "text") return editor.commit(now, { sel: caret(last.id, 0) })
    const block = newBlock()
    editor.commit(insertAt(now, now.blocks.length, block), { sel: caret(block.id, 0) })
  }

  return (
    <>
      <div className={className}>
        <div ref={box} tabIndex={-1} className="relative isolate outline-none [--code:color-mix(in_srgb,var(--ink)_7%,transparent)]">
          <div
            contentEditable={!readOnly}
            suppressContentEditableWarning
            role={readOnly ? undefined : "textbox"}
            aria-multiline={readOnly ? undefined : true}
            aria-label={readOnly ? undefined : "Page"}
            className="caret-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 selection:bg-(--select)"
          >
            <Leaf editor={editor} leaf={TITLE} as="h1" spans={React.useMemo(() => (doc.title ? [{ text: doc.title }] : NO_SPANS), [doc.title])} hint="New page" always className="px-2 py-0 text-[40px] leading-[1.2] font-bold tracking-[-0.004em] data-empty:before:text-ink-3/45 max-sm:text-[32px]" />
            <div contentEditable={false} data-own-keys="">
              {children}
            </div>
            {rows.map((row) => (
              <BlockRow key={row.block.id} editor={editor} {...row} picked={picked.includes(row.block.id)} readOnly={readOnly} talks={talks} />
            ))}
          </div>
          {!readOnly && <Handles editor={editor} menuOpen={menu?.ids ?? null} onMenu={(ids, at) => setMenu({ ids, at })} />}
          {slash && !readOnly && <SlashMenu key={`${slash.leaf}${slash.at}`} editor={editor} slash={slash} />}
          {!readOnly && !slash && !menu && !(phone && panel !== "link") && <Toolbar editor={editor} panel={panel} onPanel={setPanel} onMore={() => menuAt(targets(editor.state))} onComment={onComment && (() => editor.state.sel && onComment(editor.state.sel))} />}
          {beside}
        </div>
        {after}
        {!readOnly && <div aria-hidden className="min-h-[24svh] cursor-text" onMouseDown={(event) => (event.preventDefault(), writeAtEnd())} />}
      </div>
      {menu && (
        <Popover open onOpenChange={(on) => !on && setMenu(null)}>
          <PopoverAnchor virtualRef={{ current: menu.at }} />
          <Pop
            side={phone ? "bottom" : "left"}
            align="start"
            sideOffset={4}
            aria-label="Block"
            className="flex max-h-[min(460px,var(--radix-popover-content-available-height))] w-[265px] flex-col overflow-hidden"
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              if (editor.state.picked.length) editor.box?.focus({ preventScroll: true })
            }}
          >
            <BlockMenu editor={editor} ids={menu.ids} onComment={onComment && talkAbout} onClose={() => setMenu(null)} />
          </Pop>
        </Popover>
      )}
      <span role="status" className="sr-only">
        {picked.length ? `${picked.length} ${picked.length === 1 ? "block" : "blocks"} selected` : ""}
      </span>
      {phone && !readOnly && <PhoneBar editor={editor} onMenu={() => menuAt(targets(editor.state))} />}
    </>
  )
}

/** On a phone the tools are above the keyboard, in one row that scrolls. */
function PhoneBar({ editor, onMenu }: { editor: Editor; onMenu: () => void }) {
  const focused = useEditor(editor, (state) => state.focused || state.picked.length > 0)
  const canUndo = useEditor(editor, (state) => state.canUndo)
  const canRedo = useEditor(editor, (state) => state.canRedo)
  const state = useEditor(editor, (now) => now)
  const [bottom, setBottom] = React.useState(0)
  React.useEffect(() => {
    const view = window.visualViewport
    if (!view) return
    const follow = () => setBottom(Math.max(0, window.innerHeight - view.height - view.offsetTop))
    view.addEventListener("resize", follow)
    view.addEventListener("scroll", follow)
    return () => {
      view.removeEventListener("resize", follow)
      view.removeEventListener("scroll", follow)
    }
  }, [])
  if (!focused) return null
  const marks = marksNow(state)
  const ids = targets(state)
  const tool = "focus-ring-inset grid size-11 shrink-0 cursor-pointer place-items-center rounded-[8px] text-ink disabled:opacity-35 aria-pressed:text-brand"
  const button = (label: string, icon: React.ReactNode, run: () => void, more?: { disabled?: boolean; pressed?: boolean }) => (
    <button key={label} type="button" aria-label={label} aria-pressed={more?.pressed} disabled={more?.disabled} className={tool} onClick={run}>
      {icon}
    </button>
  )
  return (
    <div
      role="toolbar"
      aria-label="Editing"
      onPointerDown={(event) => event.pointerType === "mouse" && event.preventDefault()}
      onMouseDown={(event) => event.preventDefault()}
      className="fixed inset-x-0 z-30 flex overflow-x-auto border-t border-line bg-(--popover) px-1 py-0.5 [scrollbar-width:none]"
      style={{ bottom }}
    >
      {button("Add a block", <PlusIcon size={20} />, () => {
        const { doc, sel } = editor.state
        if (sel && sel.focus.leaf !== TITLE && !isCell(sel.focus.leaf) && doc.blocks.find((block) => block.id === sel.focus.leaf)?.type !== "code") {
          const { doc: base, at } = asCaret(doc, sel)
          const next = insertSpans(base, caret(at.leaf, at.at), [{ text: "/" }])
          editor.commit(next.doc, { sel: next.sel, slash: at })
        } else {
          const below = ids.length ? writeBelow(doc, ids.at(-1)!) : breakLine(doc, sel ?? caret(TITLE, doc.title.length))
          const at = below.sel!.anchor
          const next = insertSpans(below.doc, below.sel!, [{ text: "/" }])
          editor.commit(next.doc, { sel: next.sel, slash: at })
        }
      })}
      {button("Undo", <UndoIcon size={20} />, () => editor.travel(true), { disabled: !canUndo })}
      {button("Redo", <RedoIcon size={20} />, () => editor.travel(false), { disabled: !canRedo })}
      {button("Block menu", <MoreIcon size={20} />, onMenu, { disabled: !ids.length })}
      {MARK_BUTTONS.map((one) => button(one.label, <span className="[&_svg]:size-5">{one.icon}</span>, () => toggleMark(editor, one.name), { pressed: !!marks[one.name], disabled: !state.sel }))}
      {button("Move out", <ChevronsLeftIcon size={20} />, () => changeBlocks(editor, shiftDepth(editor.state.doc, ids, -1)), { disabled: !ids.length })}
      {button("Move in", <ChevronsRightIcon size={20} />, () => changeBlocks(editor, shiftDepth(editor.state.doc, ids, 1)), { disabled: !ids.length })}
      {button("Move up", <ArrowUpIcon size={20} />, () => changeBlocks(editor, nudgeBlocks(editor.state.doc, ids, true)), { disabled: !ids.length })}
      {button("Move down", <ArrowUpIcon size={20} className="rotate-180" />, () => changeBlocks(editor, nudgeBlocks(editor.state.doc, ids, false)), { disabled: !ids.length })}
      {button("Delete block", <TrashIcon size={20} />, () => removeBlocks(editor, ids), { disabled: !ids.length })}
    </div>
  )
}

/* ------------------------------------------------------------------ Comments */

/** The threads the words of the page still carry. */
function talksIn(blocks: Block[]) {
  const ids = new Set<string>()
  for (const block of blocks) {
    for (const span of block.text ?? []) if (span.comment) ids.add(span.comment)
    for (const row of block.rows ?? []) for (const cell of row) for (const span of cell) if (span.comment) ids.add(span.comment)
  }
  return ids
}

function CommentBox({ placeholder, me, onSend, focus, onCancel }: { placeholder: string; me?: Person; onSend: (text: string) => void; focus?: boolean; onCancel?: () => void }) {
  const [text, setText] = React.useState("")
  const send = () => {
    if (!text.trim()) return
    onSend(text.trim())
    setText("")
  }
  return (
    <form
      className="flex items-start gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <Face person={me} />
      <textarea
        autoFocus={focus}
        rows={1}
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            send()
          }
          if (event.key === "Escape") {
            event.stopPropagation()
            if (onCancel) onCancel()
            else event.currentTarget.blur()
          }
        }}
        className="field-sizing-content max-h-40 min-h-6 min-w-0 flex-1 resize-none bg-transparent py-0.5 text-[14px] leading-5 text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-base"
      />
      <button type="submit" aria-label="Send" disabled={!text.trim()} className="focus-ring relative mt-0.5 grid size-5 shrink-0 cursor-pointer place-items-center rounded-full bg-brand text-brand-ink transition-colors duration-150 before:absolute before:-inset-2.5 disabled:bg-(--line-strong) disabled:text-(--page)">
        <ArrowUpIcon size={14} strokeWidth={1.4} />
      </button>
    </form>
  )
}

type TalkActs = {
  onReply?: (thread: string, text: string) => void
  onResolve?: (thread: string, resolved: boolean) => void
  onRemove?: (thread: string, message: string) => void
}

function Messages({ thread, line, loose, onRemove }: { thread: Thread; line?: boolean; loose?: boolean } & Pick<TalkActs, "onRemove">) {
  const { people, me, now } = useDesk()
  return (
    <ul className="grid gap-3">
      {thread.messages.map((message, n) => {
        const by = people.find((person) => person.id === message.by) ?? { id: message.by, name: "Someone" }
        return (
          <li key={message.id} className="group/message relative flex gap-2">
            {line && n < thread.messages.length - 1 && <span aria-hidden className="absolute start-3 top-7 -bottom-2 w-px bg-line" />}
            <Face person={by} />
            <div className="min-w-0 flex-1">
              <p className="flex h-6 items-center gap-1.5 text-[14px]">
                <span className="truncate font-medium">{by.name}</span>
                <span className="shrink-0 text-[12px] text-ink-3">{ago(message.at, now)}</span>
              </p>
              <p className={cn("text-[14px] leading-5 break-words whitespace-pre-wrap", loose && "mt-[3px]")}>{message.text}</p>
            </div>
            {onRemove && message.by === me?.id && (
              <IconButton label="Delete comment" className="size-6 opacity-0 transition-opacity duration-100 group-hover/message:opacity-100 focus-visible:opacity-100 max-sm:size-10 [@media(hover:none)]:opacity-100" onClick={() => onRemove(thread.id, message.id)}>
                <TrashIcon size={14} />
              </IconButton>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function ThreadCard({ thread, active, onReply, onResolve, onRemove, className }: { thread: Thread; active?: boolean; className?: string } & TalkActs) {
  const { me } = useDesk()
  return (
    <div className={cn("group/thread relative p-3.5 text-ink", className)}>
      {onResolve && (
        <span className={cn("absolute end-2 top-2 z-10 rounded-[6px] bg-(--popover) transition-opacity duration-100 group-hover/thread:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100", !active && "opacity-0")}>
          <IconButton label={thread.resolved ? "Open again" : "Resolve"} onClick={() => onResolve(thread.id, !thread.resolved)}>
            {thread.resolved ? <RotateCcwIcon /> : <CheckIcon />}
          </IconButton>
        </span>
      )}
      <div className={onResolve && "max-sm:pe-9 [@media(hover:none)]:pe-9"}>
        <Messages thread={thread} line onRemove={onRemove} />
      </div>
      {onReply && !thread.resolved && (
        <div className="mt-3">
          <CommentBox placeholder="Reply" me={me} onSend={(text) => onReply(thread.id, text)} />
        </div>
      )}
    </div>
  )
}

/** The cards beside the page, each next to its words. Two that would lie on each other are moved apart. */
function Margin({ editor, threads, active, onActive, ...acts }: { editor: Editor; threads: Thread[]; active: string | null; onActive: (id: string | null) => void } & TalkActs) {
  const holder = React.useRef<HTMLDivElement>(null)
  const [tops, setTops] = React.useState<Record<string, number>>({})
  const doc = useEditor(editor, (state) => state.doc)
  React.useLayoutEffect(() => {
    const { box } = editor
    const el = holder.current
    if (!box || !el) return
    const place = () => {
      const base = box.getBoundingClientRect().top
      const cards = Array.from(el.children) as HTMLElement[]
      const spots = cards.flatMap((card) => {
        const words = box.querySelector(`[data-talk="${CSS.escape(card.dataset.thread!)}"]`)?.getClientRects()[0]
        return words ? [{ id: card.dataset.thread!, wish: words.top + words.height / 2 - base - 26, height: card.offsetHeight }] : []
      })
      spots.sort((a, b) => a.wish - b.wish)
      /* The one that is open stays beside its words, the others make room. */
      const fixed = spots.findIndex((spot) => spot.id === active)
      const next: Record<string, number> = {}
      let floor = -Infinity
      spots.forEach((spot, n) => {
        next[spot.id] = n === fixed ? spot.wish : Math.max(spot.wish, floor)
        floor = next[spot.id] + spot.height + 10
      })
      for (let n = fixed - 1; n >= 0; n -= 1) next[spots[n].id] = Math.min(next[spots[n].id], next[spots[n + 1].id] - spots[n].height - 10)
      setTops((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next))
    }
    place()
    const watch = new ResizeObserver(place)
    watch.observe(box)
    for (const card of el.children) watch.observe(card)
    return () => watch.disconnect()
  }, [editor, doc, threads, active])
  return (
    <div ref={holder} role="group" aria-label="Comments" className="absolute start-[calc(100%+11px)] top-0 w-[309px]">
      {threads.map((thread) => (
        <div
          key={thread.id}
          data-thread={thread.id}
          onFocus={() => onActive(thread.id)}
          onPointerDown={() => onActive(thread.id)}
          className={cn(
            "absolute inset-x-0 rounded-[10px] bg-(--popover) shadow-[0_0_0_1px_var(--line),var(--elev-card)] transition-[top,box-shadow,translate] duration-200 ease-out motion-reduce:transition-none",
            active === thread.id && "-translate-x-1.5 shadow-(--elev-pop) rtl:translate-x-1.5",
            tops[thread.id] === undefined && "invisible"
          )}
          style={{ top: tops[thread.id] ?? 0 }}
        >
          <ThreadCard thread={thread} active={active === thread.id} {...acts} />
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------- The page itself */

/** The dashes at the edge, one for each heading. They open into the list of them. */
function Contents({ editor }: { editor: Editor }) {
  const title = useEditor(editor, (state) => state.doc.title)
  const blocks = useEditor(editor, (state) => state.doc.blocks)
  const nav = React.useRef<HTMLElement>(null)
  const [here, setHere] = React.useState(TITLE)
  const heads = React.useMemo(() => [{ id: TITLE, text: title || "New page", depth: 0 }, ...shown(blocks).flatMap((block) => (/^h[123]$/.test(block.type) && textOf(block.text).trim() ? [{ id: block.id, text: textOf(block.text), depth: Number(block.type[1]) - 1 }] : []))], [title, blocks])
  React.useEffect(() => {
    const pane = nav.current?.closest<HTMLElement>("[data-pane]")
    if (!pane) return
    let frame = 0
    const look = () => {
      frame = 0
      const top = pane.getBoundingClientRect().top + 90
      const end = pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 4 && pane.scrollTop > 0
      let last = TITLE
      for (const head of heads.slice(1)) {
        const leaf = leafElement(pane, head.id)
        if (leaf && (end || leaf.getBoundingClientRect().top < top)) last = head.id
      }
      setHere(last)
    }
    const soon = () => (frame ||= requestAnimationFrame(look))
    soon()
    pane.addEventListener("scroll", soon, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      pane.removeEventListener("scroll", soon)
    }
  }, [heads])
  if (heads.length < 3) return null
  const go = (id: string) => {
    const pane = nav.current?.closest<HTMLElement>("[data-pane]")
    const leaf = pane && leafElement(pane, id)
    if (!pane || !leaf) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    pane.scrollTo({ top: id === TITLE ? 0 : pane.scrollTop + leaf.getBoundingClientRect().top - pane.getBoundingClientRect().top - 24, behavior: calm ? "auto" : "smooth" })
  }
  return (
    <nav ref={nav} aria-label="On this page" className="group/toc pointer-events-auto relative w-8 pe-3">
      <div aria-hidden className="grid max-h-[60svh] justify-items-end gap-3 overflow-hidden py-1.5 transition-opacity duration-150 group-focus-within/toc:opacity-0 group-hover/toc:opacity-0">
        {heads.map((head) => (
          <span key={head.id} className={cn("h-0.5 rounded-full transition-colors duration-200", head.depth > 1 ? "w-3" : "w-4", here === head.id ? "bg-ink" : "bg-(--line-strong)")} />
        ))}
      </div>
      <div className="pointer-events-none absolute end-3 -top-2 max-h-[60svh] w-[232px] translate-x-2 overflow-y-auto rounded-[10px] bg-(--popover) p-1.5 opacity-0 shadow-(--elev-pop) transition-[opacity,translate] duration-150 ease-out group-focus-within/toc:pointer-events-auto group-focus-within/toc:translate-x-0 group-focus-within/toc:opacity-100 group-hover/toc:pointer-events-auto group-hover/toc:translate-x-0 group-hover/toc:opacity-100 motion-reduce:transition-none rtl:-translate-x-2">
        {heads.map((head) => (
          <button key={head.id} type="button" aria-current={here === head.id ? "location" : undefined} onClick={() => go(head.id)} className={cn("focus-ring-inset block w-full cursor-pointer truncate rounded-[6px] py-1 pe-2 text-start text-[13px] leading-5 hover:bg-hover", here === head.id ? "font-medium text-(--t-blue)" : "text-ink-2")} style={{ paddingInlineStart: 8 + head.depth * 12 }}>
            {head.text}
          </button>
        ))}
      </div>
    </nav>
  )
}

function CoverBar({ covers, cover, onPick, onMove, onRemove }: { covers: Cover[]; cover: string; onPick: (id: string) => void; onMove: () => void; onRemove: () => void }) {
  const [open, setOpen] = React.useState(false)
  const button = "focus-ring-inset h-7 cursor-pointer px-3 text-[12px] font-medium text-ink-2 hover:bg-hover max-sm:h-10"
  return (
    <div className={cn("absolute end-3 top-[11px] z-10 flex divide-x divide-line overflow-hidden rounded-[6px] bg-(--popover) shadow-(--elev-card) transition-opacity duration-150 group-hover/cover:opacity-100 focus-within:opacity-100 rtl:divide-x-reverse [@media(hover:none)]:opacity-100", !open && "opacity-0")}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className={button}>Change</PopoverTrigger>
        <Pop align="end" aria-label="Cover" className="w-[344px]">
          <CoverPicker
            covers={covers}
            cover={cover}
            onPick={(id) => {
              onPick(id)
              setOpen(false)
            }}
            onRemove={() => {
              setOpen(false)
              onRemove()
            }}
          />
        </Pop>
      </Popover>
      <button type="button" className={button} onClick={onMove}>
        Reposition
      </button>
    </div>
  )
}

function CoverPicker({ covers, cover, onPick, onRemove }: { covers: Cover[]; cover?: string; onPick: (id: string) => void; onRemove?: () => void }) {
  return (
    <div className="p-3">
      <div className="flex h-7 items-center justify-between pb-1">
        <p className="text-[12px] font-medium text-ink-3">Covers</p>
        {onRemove && (
          <button type="button" className="focus-ring cursor-pointer rounded-[6px] px-1.5 py-0.5 text-[14px] text-ink-2 hover:bg-hover" onClick={onRemove}>
            Remove
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {covers.map((one) => (
          <button key={one.id} type="button" aria-label={one.name} aria-pressed={one.id === cover} onClick={() => onPick(one.id)} className="focus-ring h-16 cursor-pointer overflow-hidden rounded-[6px] transition-[filter] duration-100 hover:brightness-90 aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-(--focus)">
            {one.art}
          </button>
        ))}
      </div>
    </div>
  )
}

function CoverPlace({ doc, covers, readOnly, onChange }: { doc: Doc; covers: Cover[]; readOnly: boolean; onChange: (patch: Partial<Doc>) => void }) {
  const [y, setY] = React.useState<number | null>(null)
  const from = React.useRef<{ y: number; at: number } | null>(null)
  if (!doc.cover) return null
  const at = y ?? doc.coverY ?? 0.5
  const moving = y !== null
  const clamp = (n: number) => Math.min(Math.max(n, 0), 1)
  return (
    <div className="group/cover relative h-[280px] max-sm:h-40">
      <div
        className={cn("absolute inset-0 overflow-hidden", moving && "cursor-grab touch-none active:cursor-grabbing")}
        role={moving ? "slider" : undefined}
        tabIndex={moving ? 0 : undefined}
        aria-label={moving ? "Place of the cover" : undefined}
        aria-valuemin={moving ? 0 : undefined}
        aria-valuemax={moving ? 100 : undefined}
        aria-valuenow={moving ? Math.round(at * 100) : undefined}
        aria-orientation={moving ? "vertical" : undefined}
        ref={(node) => {
          if (moving && document.activeElement?.closest("[data-pane]") !== node?.closest("[data-pane]")) node?.focus({ preventScroll: true })
        }}
        onKeyDown={(event) => {
          if (!moving) return
          const by = { ArrowUp: -0.05, ArrowDown: 0.05 }[event.key]
          if (by) setY(clamp(at + by))
          else if (event.key === "Enter") {
            onChange({ coverY: at })
            setY(null)
          } else if (event.key === "Escape") setY(null)
          else return
          event.preventDefault()
        }}
        onPointerDown={(event) => {
          if (!moving) return
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = { y: event.clientY, at }
        }}
        onPointerMove={(event) => {
          if (from.current) setY(clamp(from.current.at - (event.clientY - from.current.y) / (event.currentTarget.offsetHeight * 0.45)))
        }}
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
      >
        <CoverArt cover={doc.cover} covers={covers} y={at} />
        {moving && <span className="absolute inset-x-0 top-1/2 mx-auto w-fit -translate-y-1/2 rounded-[6px] bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white">Drag up or down</span>}
      </div>
      {!readOnly &&
        (moving ? (
          <div className="absolute end-3 top-[11px] z-10 flex gap-1.5">
            <button
              type="button"
              className={cn(plainButton, "h-7 bg-(--popover) text-[12px]")}
              onClick={() => {
                onChange({ coverY: at })
                setY(null)
              }}
            >
              Save position
            </button>
            <button type="button" className={cn(plainButton, "h-7 bg-(--popover) text-[12px]")} onClick={() => setY(null)}>
              Cancel
            </button>
          </div>
        ) : (
          <CoverBar covers={covers} cover={doc.cover} onPick={(cover) => onChange({ cover, coverY: 0.5 })} onMove={() => setY(at)} onRemove={() => onChange({ cover: undefined, coverY: undefined })} />
        ))}
    </div>
  )
}

type PageViewProps = {
  page: DocPage
  editor: Editor
  covers: Cover[]
  readOnly: boolean
  /** Without it nobody can comment. */
  onThreads?: (threads: Thread[]) => void
  /** The pages inside this one that no block leads to. */
  inside: string[]
  templates: Template[]
  start?: BodyProps["start"] | "comments"
  /** An older version, shown beside the list of versions. */
  old?: boolean
}

function PageView({ page, editor, covers, readOnly, onThreads, inside, templates, start, old }: PageViewProps) {
  const { me, make, open } = useDesk()
  const doc = useEditor(editor, (state) => state.doc)
  const threads = page.threads ?? []
  const carried = React.useMemo(() => talksIn(doc.blocks), [doc.blocks])
  const about = threads.filter((thread) => !thread.quote && !carried.has(thread.id) && !thread.resolved)
  const open_ = threads.filter((thread) => !thread.resolved && carried.has(thread.id))
  const talks = open_.map((thread) => thread.id).join(" ")
  const roomy = useWidth("(min-width: 1400px)")
  const [active, setActive] = React.useState<string | null>(start === "comments" ? (page.threads?.find((thread) => thread.quote && !thread.resolved)?.id ?? null) : null)
  const [draft, setDraft] = React.useState<{ sel: Sel } | null>(null)
  const [writing, setWriting] = React.useState(false)
  const [picker, setPicker] = React.useState<"icon" | "cover" | null>(null)
  const margin = roomy && open_.length > 0

  const set = (patch: Partial<Doc>) => editor.commit({ ...editor.state.doc, ...patch })
  const say = (text: string): Message => ({ id: newId("message"), by: me?.id ?? "", at: new Date().toISOString(), text })
  const acts: TalkActs = onThreads
    ? {
        onReply: (id, text) => onThreads(threads.map((thread) => (thread.id === id ? { ...thread, messages: [...thread.messages, say(text)] } : thread))),
        onResolve: (id, resolved) => {
          onThreads(threads.map((thread) => (thread.id === id ? { ...thread, resolved: resolved || undefined } : thread)))
          setActive(null)
        },
        onRemove: (id, message) => onThreads(threads.map((thread) => (thread.id === id ? { ...thread, messages: thread.messages.filter((one) => one.id !== message) } : thread)).filter((thread) => thread.messages.length)),
      }
    : {}
  const current = !margin && active ? open_.find((thread) => thread.id === active) : undefined
  const [anchor] = React.useState(() => (id: string): Spot => ({ getBoundingClientRect: () => editor.box?.querySelector(`[data-talk="${CSS.escape(id)}"]`)?.getClientRects()[0] ?? new DOMRect() }))

  const bare = !doc.blocks.length || (doc.blocks.length === 1 && doc.blocks[0].type === "text" && !textOf(doc.blocks[0].text))
  const small = "focus-ring flex h-7 cursor-pointer items-center gap-1.5 rounded-[6px] px-2 text-[14px] text-ink-3 hover:bg-hover max-sm:h-10"
  const column = cn("mx-auto w-full", page.wide || old ? "max-w-none px-[88px] max-lg:px-12" : "max-w-[720px] max-[880px]:max-w-none max-[880px]:px-12", "max-sm:px-3")

  return (
    <div
      className={cn(
        "relative flex min-h-full flex-col text-[16px] leading-[1.5]",
        page.font === "serif" && "[&_[data-leaf]:not([data-type=code]_*)]:[font-family:var(--serif)]",
        page.font === "mono" && "[&_[data-leaf]]:[font-family:var(--mono)]",
        page.wide || old ? "[--end:88px]" : margin ? "[--end:0px]" : "[--end:max(0px,calc((100cqw-720px)/2))]",
        "max-[880px]:[--end:48px] max-sm:[--end:12px]"
      )}
    >
      <CoverPlace doc={doc} covers={covers} readOnly={readOnly} onChange={set} />
      <div className={cn("group/head", column, margin && !page.wide && "lg:-translate-x-[129px] rtl:lg:translate-x-[129px]", margin && page.wide && "pe-[340px]")}>
        <div className={cn("relative px-2", !doc.cover && (doc.icon ? "pt-[62px]" : "pt-[81px] max-sm:pt-8"))}>
          {doc.icon && (
            <Popover open={picker === "icon"} onOpenChange={(on) => setPicker(on ? "icon" : null)}>
              <PopoverTrigger disabled={readOnly} aria-label="Change icon" className={cn("focus-ring relative z-10 block size-[78px] cursor-pointer rounded-[8px] text-[78px] leading-[78px] transition-colors duration-100 enabled:hover:bg-hover/70 disabled:cursor-default max-sm:size-16 max-sm:text-[60px] max-sm:leading-[64px]", doc.cover && "-mt-[42px]")}>
                {doc.icon}
              </PopoverTrigger>
              <Pop aria-label="Icon" className="w-[344px]">
                <EmojiPicker
                  onPick={(icon) => {
                    set({ icon })
                    setPicker(null)
                  }}
                  onRemove={() => {
                    set({ icon: undefined })
                    setPicker(null)
                  }}
                />
              </Pop>
            </Popover>
          )}
          <div className={cn("flex items-center", doc.icon ? "h-3" : "h-[30px]", doc.icon && doc.cover && "h-3")}>
            {!readOnly && (
              <div className={cn("-ms-2 flex transition-opacity duration-150 group-hover/head:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100", doc.icon && "-mt-7 ms-20", picker !== "cover" && "opacity-0")}>
                {!doc.icon && (
                  <button type="button" className={small} onClick={() => set({ icon: "📄" })}>
                    <SmileIcon />
                    Add icon
                  </button>
                )}
                {!doc.cover && (
                  <Popover open={picker === "cover"} onOpenChange={(on) => setPicker(on ? "cover" : null)}>
                    <PopoverTrigger className={small}>
                      <PaletteIcon />
                      Add cover
                    </PopoverTrigger>
                    <Pop aria-label="Cover" className="w-[344px]">
                      <CoverPicker
                        covers={covers}
                        onPick={(cover) => {
                          set({ cover, coverY: 0.5 })
                          setPicker(null)
                        }}
                      />
                    </Pop>
                  </Popover>
                )}
                {onThreads && !about.length && !writing && (
                  <button type="button" className={small} onClick={() => setWriting(true)}>
                    <MessageTextIcon />
                    Add comment
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        <PageBody
          editor={editor}
          readOnly={readOnly}
          start={start === "comments" ? undefined : start}
          talks={talks}
          onTalk={setActive}
          onComment={onThreads ? (sel) => (setDraft({ sel }), setActive(null)) : undefined}
          className={page.small ? "text-[14px]" : undefined}
          after={
            inside.length > 0 && (
              <section aria-label="Pages in this page" className="pt-1">
                {inside.map((id) => (
                  <PageRow key={id} id={id} />
                ))}
              </section>
            )
          }
          beside={
            <>
              {margin && <Margin editor={editor} threads={open_} active={active} onActive={setActive} {...acts} />}
              {draft && (
                <CommentDraft
                  editor={editor}
                  sel={draft.sel}
                  me={me}
                  onClose={() => setDraft(null)}
                  onSend={(text) => {
                    const id = newId("thread")
                    const { doc: now } = editor.state
                    const parts = stretches(now, draft.sel).filter((part) => part.leaf !== TITLE && part.to > part.from)
                    const quote = parts.map((part) => textOf(cut(readLeaf(now, part.leaf), part.from, part.to))).join(" ")
                    onThreads!([...threads, { id, quote: quote.slice(0, 280), messages: [say(text)] }])
                    editor.commit(parts.reduce((next, part) => writeLeaf(next, part.leaf, setMarks(readLeaf(next, part.leaf), part.from, part.to, { comment: id })), now), { sel: caret(draft.sel.focus.leaf, draft.sel.focus.at) })
                    setDraft(null)
                    setActive(id)
                  }}
                />
              )}
              {current && (
                <Popover key={current.id} open onOpenChange={(on) => !on && setActive(null)}>
                  <PopoverAnchor virtualRef={{ current: anchor(current.id) }} />
                  <Pop aria-label="Comment" className="w-[320px]" onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => event.preventDefault()}>
                    <ThreadCard thread={current} active {...acts} />
                  </Pop>
                </Popover>
              )}
            </>
          }
        >
          {(about.length > 0 || writing) && (
            <div className="mb-[17px] border-b border-line px-2 pt-[31px] pb-[18px] text-[14px]">
              {about.map((thread) => (
                <div key={thread.id} className="group/thread relative pb-4">
                  <Messages loose thread={thread} onRemove={acts.onRemove} />
                  {acts.onResolve && (
                    <IconButton label="Resolve" className="absolute end-0 top-0 opacity-0 transition-opacity duration-100 group-hover/thread:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100" onClick={() => acts.onResolve!(thread.id, true)}>
                      <CheckIcon />
                    </IconButton>
                  )}
                </div>
              ))}
              {onThreads && (
                <CommentBox
                  placeholder="Add a comment"
                  me={me}
                  focus={writing}
                  onCancel={writing ? () => setWriting(false) : undefined}
                  onSend={(text) => {
                    setWriting(false)
                    if (about.length) acts.onReply!(about[0].id, text)
                    else onThreads([...threads, { id: newId("thread"), messages: [say(text)] }])
                  }}
                />
              )}
            </div>
          )}
          {!about.length && !writing && <div className="h-2" />}
        </PageBody>
      </div>
      {bare && !readOnly && !inside.length && (
        <div className={cn(column, "sticky bottom-0 mt-auto bg-(--page) px-px pb-14 max-sm:px-1 max-sm:pb-20")}>
          <p className="px-2.5 pb-[11px] text-[12px] font-medium text-ink-3">Start from</p>
          <div className="flex flex-wrap gap-2">
            {[
              ...(["table", "board"] as const).map((type) => ({ id: type, name: type === "table" ? "Table" : "Board", icon: type === "table" ? <TableIcon /> : <KanbanIcon />, blocks: () => [newBlock("database", { database: emptyDatabase(type) })] })),
              ...templates.map((template) => ({ id: template.id, name: template.name, icon: <PageIcon icon={template.icon} />, blocks: () => copyBlocks(template.blocks) })),
            ].map((one) => (
              <button
                key={one.id}
                type="button"
                className="focus-ring flex h-8 cursor-pointer items-center gap-2 rounded-full bg-fill px-3 text-[14px] font-medium transition-colors duration-100 hover:bg-(--line-strong) max-sm:h-10"
                onClick={() => {
                  const template = templates.find((other) => other.id === one.id)
                  editor.commit({ ...editor.state.doc, blocks: one.blocks(), ...(template?.icon && !doc.icon && { icon: template.icon }), title: doc.title || (template?.name ?? "") }, { sel: caret(TITLE, (doc.title || (template?.name ?? "")).length) })
                }}
              >
                {one.icon}
                {one.name}
              </button>
            ))}
            {make && (
              <button
                type="button"
                className="focus-ring flex h-8 cursor-pointer items-center gap-2 rounded-full bg-fill px-3 text-[14px] font-medium transition-colors duration-100 hover:bg-(--line-strong) max-sm:h-10"
                onClick={() => {
                  const id = make()
                  editor.commit({ ...editor.state.doc, blocks: [newBlock("page", { page: id })] })
                  open(id)
                }}
              >
                <FileTextIcon />
                Page inside
              </button>
            )}
          </div>
        </div>
      )}
      <div className={cn("pointer-events-none absolute end-0 bottom-0 z-20 max-lg:hidden", doc.cover ? "top-[340px]" : "top-[150px]")}>
        <div className="sticky top-[122px] flex justify-end pe-2">
          {!old && <Contents editor={editor} />}
        </div>
      </div>
    </div>
  )
}

function CommentDraft({ editor, sel, me, onSend, onClose }: { editor: Editor; sel: Sel; me?: Person; onSend: (text: string) => void; onClose: () => void }) {
  React.useLayoutEffect(() => editor.set({ sel, picked: [] }), [editor, sel])
  const [anchor] = React.useState<Spot>(() => ({
    getBoundingClientRect: () => {
      const last = selectedRects(editor).at(-1)
      const base = editor.box?.getBoundingClientRect()
      return last && base ? new DOMRect(base.left + last.left, base.top + last.top, last.width, last.height) : new DOMRect()
    },
  }))
  return (
    <>
      <RangeMarks editor={editor} className="border-b-2 border-(--note-line) bg-(--note)" />
      <Popover open onOpenChange={(on) => !on && onClose()}>
        <PopoverAnchor virtualRef={{ current: anchor }} />
        <Pop
          aria-label="New comment"
          updatePositionStrategy="always"
          className="w-[320px] p-3"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            editor.set({ tick: editor.state.tick + 1 })
          }}
        >
          <CommentBox focus placeholder="Add a comment" me={me} onSend={onSend} onCancel={onClose} />
        </Pop>
      </Popover>
    </>
  )
}

/* ---------------------------------------------------------------- The sidebar */

type Tree = { pages: DocPage[]; childrenOf: (parent: string | null, space?: string) => DocPage[]; get: (id: string) => DocPage | undefined }

/** The pages above a page, the top one first. */
function above(tree: Tree, page?: DocPage) {
  const out: DocPage[] = []
  for (let up = page?.parent ? tree.get(page.parent) : undefined; up && !out.includes(up); up = up.parent ? tree.get(up.parent) : undefined) out.unshift(up)
  return out
}

const sideRow = "group/row relative flex h-[30px] items-center rounded-[6px] text-[14px] font-medium max-sm:h-11"
const sideTool = "focus-ring grid size-[22px] cursor-pointer place-items-center rounded-[4px] text-ink-3 hover:bg-(--line-strong) max-sm:size-10"
const sideTools = "ms-auto flex shrink-0 pe-1 opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100 max-sm:opacity-100 [@media(hover:none)]:opacity-100"

type SideProps = {
  tree: Tree
  teams: Team[]
  recent: string[]
  current?: string
  onOpen: (id: string) => void
  onCreate?: (place: { space: string; parent: string | null }) => void
  onMove?: (id: string, place: Place) => void
  /** Opens the menu of a page beside a button. */
  onMenu?: (id: string, at: Spot) => void
  menuFor?: string
}

/** Where a dragged page would go. */
type PageDrop = { id: string; how: "before" | "inside" | "after" } | { space: string }

function PageTree({ tree, teams, recent, current, onOpen, onCreate, onMove, onMenu, menuFor }: SideProps) {
  const [closed, setClosed] = React.useState<Record<string, boolean>>({})
  /* A page that is open shows where it is. */
  const [open, setOpen] = React.useState<Record<string, boolean>>(() => Object.fromEntries(above(tree, tree.get(current ?? "")).map((page) => [page.id, true])))
  const [focus, setFocus] = React.useState("")
  const [drop, setDrop] = React.useState<PageDrop | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ id: string; x: number; y: number; ghost: HTMLElement | null; timer: number; at: { x: number; y: number } } | null>(null)
  const moved = React.useRef(false)

  function aim() {
    const now = drag.current
    if (!now?.ghost || !root.current) return
    now.ghost.style.transform = `translate(${now.at.x + 10}px, ${now.at.y - 12}px)`
    const el = document.elementFromPoint(now.at.x, now.at.y)
    const row = el?.closest<HTMLElement>("[data-tree-page]")
    const space = el?.closest<HTMLElement>("[data-space]")?.dataset.space
    if (!row) return setDrop(space ? { space } : null)
    const id = row.dataset.treePage!
    const page = tree.get(id)
    if (!page || id === now.id || above(tree, page).some((up) => up.id === now.id)) return setDrop(null)
    const rect = row.getBoundingClientRect()
    const part = (now.at.y - rect.top) / rect.height
    setDrop({ id, how: part < 0.28 ? "before" : part > 0.72 && !open[id] ? "after" : "inside" })
  }
  function finish(done: boolean) {
    const now = drag.current
    if (!now) return
    drag.current = null
    cancelAnimationFrame(now.timer)
    now.ghost?.remove()
    if (done && now.ghost && drop) {
      if ("space" in drop) onMove?.(now.id, { space: drop.space, parent: null, before: null })
      else {
        const page = tree.get(drop.id)!
        const parent = page.parent ?? null
        const list = tree.childrenOf(parent, page.space)
        const next = list[list.findIndex((one) => one.id === page.id) + 1]
        onMove?.(now.id, drop.how === "inside" ? { space: page.space, parent: page.id, before: null } : { space: page.space, parent, before: drop.how === "before" ? page.id : (next?.id ?? null) })
        if (drop.how === "inside") setOpen((all) => ({ ...all, [page.id]: true }))
      }
    }
    setDrop(null)
  }
  const press = (id: string) =>
    onMove && {
      onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
        moved.current = false
        if (event.button || event.pointerType !== "mouse" || (event.target as Element).closest("button")) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { id, x: event.clientX, y: event.clientY, ghost: null, timer: 0, at: { x: event.clientX, y: event.clientY } }
      },
      onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
        const now = drag.current
        if (!now || !root.current) return
        now.at = { x: event.clientX, y: event.clientY }
        if (!now.ghost && Math.hypot(event.clientX - now.x, event.clientY - now.y) > 5) {
          moved.current = true
          const ghost = event.currentTarget.cloneNode(true) as HTMLElement
          ghost.removeAttribute("data-tree-page")
          ghost.inert = true
          ghost.style.cssText = "position:fixed;top:0;left:0;width:220px;opacity:.7;pointer-events:none;z-index:60"
          root.current.append(ghost)
          now.ghost = ghost
          const pane = root.current.closest<HTMLElement>("[data-side-pane]")
          const step = () => {
            const live = drag.current
            if (!live || !pane) return
            const { top, bottom } = pane.getBoundingClientRect()
            const by = live.at.y < top + 30 ? -6 : live.at.y > bottom - 70 ? 6 : 0
            if (by) {
              pane.scrollTop += by
              aim()
            }
            live.timer = requestAnimationFrame(step)
          }
          now.timer = requestAnimationFrame(step)
        }
        aim()
      },
      onPointerUp: () => finish(true),
      onPointerCancel: () => finish(false),
    }

  /* The arrows walk every row that shows, in all the sections. */
  function onKeyDown(event: React.KeyboardEvent) {
    const row = (event.target as Element).closest<HTMLElement>("[data-key]")
    if (!row || event.target !== row) return
    const rows = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-key]") ?? [])
    const at = rows.indexOf(row)
    const id = row.dataset.id!
    const expanded = row.getAttribute("aria-expanded")
    const to = (n: number) => rows[Math.min(Math.max(n, 0), rows.length - 1)]?.focus()
    if (event.key === "ArrowDown") to(at + 1)
    else if (event.key === "ArrowUp") to(at - 1)
    else if (event.key === "Home") to(0)
    else if (event.key === "End") to(rows.length - 1)
    else if (event.key === "ArrowRight" && expanded) {
      if (expanded === "true") to(at + 1)
      else setOpen((all) => ({ ...all, [row.dataset.key!]: true }))
    }
    else if (event.key === "ArrowLeft" && expanded === "true") setOpen((all) => ({ ...all, [row.dataset.key!]: false }))
    else if (event.key === "ArrowLeft") to(rows.findLastIndex((other, n) => n < at && Number(other.getAttribute("aria-level")) < Number(row.getAttribute("aria-level"))))
    else if (event.key === "Enter" || event.key === " ") onOpen(id)
    else if ((event.key === "ContextMenu" || (event.key === "F10" && event.shiftKey)) && onMenu) onMenu(id, row)
    else return
    event.preventDefault()
  }

  function row(page: DocPage, level: number, section: string, nested = true): React.ReactNode {
    const key = section === "tree" ? page.id : `${section}:${page.id}`
    const kids = nested ? tree.childrenOf(page.id) : []
    const on = open[key]
    const over = drop && "id" in drop && section === "tree" && drop.id === page.id ? drop.how : null
    return (
      <React.Fragment key={key}>
        <div
          role="treeitem"
          data-key={key}
          data-id={page.id}
          data-tree-page={section === "tree" ? page.id : undefined}
          aria-level={level + 1}
          aria-expanded={nested ? !!on : undefined}
          aria-selected={current === page.id}
          aria-label={titleOf(page)}
          tabIndex={focus === key ? 0 : -1}
          onFocus={(event) => event.target === event.currentTarget && setFocus(key)}
          onClick={() => !moved.current && onOpen(page.id)}
          onContextMenu={(event) => {
            if (!onMenu) return
            event.preventDefault()
            const spot = new DOMRect(event.clientX, event.clientY, 0, 0)
            onMenu(page.id, { getBoundingClientRect: () => spot })
          }}
          {...(section === "tree" ? press(page.id) : undefined)}
          className={cn(sideRow, "focus-ring-inset cursor-pointer select-none hover:bg-hover", current === page.id ? "bg-fill text-ink" : "text-ink-2", over === "inside" && "bg-(--pick)", menuFor === page.id && "bg-hover")}
          style={{ paddingInlineStart: 8 + level * 10 }}
        >
          {over && over !== "inside" && <span aria-hidden className={cn("absolute inset-x-1 h-1 rounded-[2px] bg-(--drop)", over === "before" ? "-top-0.5" : "-bottom-0.5")} />}
          <span className="relative grid size-[22px] shrink-0 place-items-center">
            <span className={cn(nested && "group-hover/row:opacity-0 max-sm:group-hover/row:opacity-100 [@media(hover:none)]:opacity-100")}>
              <PageIcon icon={page.icon} full={page.blocks.length > 0} />
            </span>
            {nested && (
              <button
                type="button"
                tabIndex={-1}
                aria-label={on ? `Close ${titleOf(page)}` : `Show what is in ${titleOf(page)}`}
                onClick={(event) => {
                  event.stopPropagation()
                  setOpen((all) => ({ ...all, [key]: !on }))
                }}
                className="absolute inset-0 grid cursor-pointer place-items-center rounded-[4px] text-ink-3 opacity-0 group-hover/row:opacity-100 hover:bg-(--line-strong) [@media(hover:none)]:hidden"
              >
                <ChevronRightIcon size={14} strokeWidth={1.4} className={cn("transition-transform duration-200 ease-out motion-reduce:transition-none rtl:-scale-x-100", on && "rotate-90")} />
              </button>
            )}
          </span>
          <span className="min-w-0 truncate ps-2">{titleOf(page)}</span>
          <span className={cn(sideTools, menuFor === page.id && "opacity-100")} onClick={(event) => event.stopPropagation()}>
            {nested && kids.length > 0 && (
              <button type="button" tabIndex={-1} aria-label={on ? "Close" : "Show pages inside"} className={cn(sideTool, "hidden [@media(hover:none)]:grid")} onClick={() => setOpen((all) => ({ ...all, [key]: !on }))}>
                <ChevronRightIcon size={16} className={cn("transition-transform duration-200", on && "rotate-90")} />
              </button>
            )}
            {onMenu && (
              <button type="button" tabIndex={-1} aria-label={`Menu of ${titleOf(page)}`} aria-haspopup="menu" className={sideTool} onClick={(event) => onMenu(page.id, event.currentTarget)}>
                <MoreIcon size={16} />
              </button>
            )}
            {onCreate && nested && (
              <button
                type="button"
                tabIndex={-1}
                aria-label={`Add a page inside ${titleOf(page)}`}
                className={cn(sideTool, "max-sm:hidden")}
                onClick={() => {
                  setOpen((all) => ({ ...all, [key]: true }))
                  onCreate({ space: page.space, parent: page.id })
                }}
              >
                <PlusIcon size={16} />
              </button>
            )}
          </span>
        </div>
        {on &&
          (kids.length ? (
            kids.map((kid) => row(kid, level + 1, section))
          ) : (
            <p className="flex h-[30px] items-center text-[14px] text-ink-3" style={{ paddingInlineStart: 46 + level * 10 }}>
              No pages inside
            </p>
          ))}
      </React.Fragment>
    )
  }

  function section(id: string, name: string, pages: DocPage[], options: { space?: string; nested?: boolean; empty?: string; icon?: string } = {}) {
    const { space, nested = true, empty, icon } = options
    if (!pages.length && !space) return null
    const shut = closed[id]
    return (
      <section key={id} data-space={space} aria-label={name} className={cn("mt-3.5 first:mt-0", drop && "space" in drop && drop.space === space && "rounded-[6px] bg-(--pick)")}>
        <div className="group/row flex h-[30px] items-center ps-[9px] pe-1 max-sm:h-10">
          <button type="button" aria-expanded={!shut} onClick={() => setClosed((all) => ({ ...all, [id]: !shut }))} className="focus-ring flex h-6 min-w-0 cursor-pointer items-center gap-1 rounded-[4px] px-0 text-[12px] font-medium text-ink-3 hover:text-ink-2">
            {icon && <span className="me-1 text-[14px]">{icon}</span>}
            <span className="truncate">{name}</span>
            <ChevronRightIcon size={12} strokeWidth={1.4} className={cn("shrink-0 opacity-0 transition-[rotate,opacity] duration-200 group-hover/row:opacity-100 motion-reduce:transition-none", !shut && "rotate-90")} />
          </button>
          {space && onCreate && (
            <span className={sideTools}>
              <button type="button" aria-label={`Add a page to ${name}`} className={sideTool} onClick={() => onCreate({ space, parent: null })}>
                <PlusIcon size={16} />
              </button>
            </span>
          )}
        </div>
        {!shut && (
          <div role="tree" aria-label={name} className="grid grid-cols-[minmax(0,1fr)] gap-px">
            {pages.map((page) => row(page, 0, nested && space ? "tree" : id, nested))}
            {!pages.length && empty && <p className="flex h-[30px] items-center ps-[46px] text-[14px] text-ink-3">{empty}</p>}
          </div>
        )}
      </section>
    )
  }

  /* One row can be reached with Tab: the one with the focus last, or the open page. */
  React.useLayoutEffect(() => {
    const rows = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-key]") ?? [])
    const first = rows.find((one) => one.dataset.id === current) ?? rows[0]
    if (first && !rows.some((one) => one.tabIndex === 0)) first.tabIndex = 0
  })
  React.useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drag.current) finish(false)
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  })

  const alive = (ids: string[]) => ids.flatMap((id) => tree.get(id) ?? [])
  const shared = tree.childrenOf(null, "shared")
  return (
    <div ref={root} onKeyDown={onKeyDown}>
      {section("recent", "Opened lately", alive(recent).slice(0, 5), { nested: false })}
      {section("favorites", "Favorites", tree.pages.filter((page) => page.favorite))}
      {teams.map((team) => section(team.id, team.name, tree.childrenOf(null, team.id), { space: team.id, empty: "No pages yet", icon: team.icon }))}
      {shared.length > 0 && section("shared", "Shared", shared, { space: "shared" })}
      {section("private", "Private", tree.childrenOf(null, "private"), { space: "private", empty: "No pages yet" })}
    </div>
  )
}

/** What can be done with a page from the sidebar. What the app does not take is not in it. */
function PageRowMenu({ page, now, onClose, ...on }: { page: DocPage; now: number; onClose: () => void; onStar?: () => void; onLink: () => void; onCopy?: () => void; onRename?: () => void; onMove?: () => void; onInside?: () => void; onTrash?: () => void }) {
  const items: Action[] = [
    ...(on.onStar ? [{ id: "star", label: page.favorite ? "Remove from favorites" : "Add to favorites", icon: <StarIcon size={18} variant={page.favorite ? "solid" : "outline"} />, run: on.onStar }] : []),
    { id: "link", group: " ", label: "Copy link", icon: <LinkIcon size={18} />, run: on.onLink },
    ...(on.onCopy ? [{ id: "copy", group: " ", label: "Duplicate", icon: <CopyIcon size={18} />, run: on.onCopy }] : []),
    ...(on.onRename ? [{ id: "rename", group: " ", label: "Rename", icon: <PencilIcon size={18} />, run: on.onRename }] : []),
    ...(on.onMove ? [{ id: "move", group: " ", label: "Move to", icon: <ForwardIcon size={18} />, run: on.onMove }] : []),
    ...(on.onInside ? [{ id: "inside", group: " ", label: "Add a page inside", icon: <PlusIcon size={18} />, run: on.onInside }] : []),
    ...(on.onTrash ? [{ id: "trash", group: "  ", label: "Move to trash", icon: <TrashIcon size={18} />, danger: true, run: on.onTrash }] : []),
  ]
  return <Actions label={titleOf(page)} items={items} onClose={onClose} foot={<p className="border-t border-line px-3 py-2 text-[12px] text-ink-3">Edited {ago(page.editedAt, now)}</p>} />
}

type Notice = { id: string; page: DocPage; thread: Thread; message: Message }

function Inbox({ notices, unread, people, now, onOpen, onRead }: { notices: Notice[]; unread: Set<string>; people: Person[]; now: number; onOpen: (notice: Notice) => void; onRead: () => void }) {
  if (!notices.length) return <p className="px-3 py-6 text-center text-[14px] text-ink-3">Nothing here yet. Comments on your pages show up in this list.</p>
  return (
    <div>
      <div className="flex h-9 items-center justify-between px-2">
        <h2 className="text-[12px] font-medium text-ink-3">Comments</h2>
        {unread.size > 0 && (
          <button type="button" className="focus-ring cursor-pointer rounded-[4px] px-1.5 py-0.5 text-[12px] font-medium text-ink-2 hover:bg-hover" onClick={onRead}>
            Mark all as read
          </button>
        )}
      </div>
      <ul>
        {notices.map((notice) => {
          const by = people.find((person) => person.id === notice.message.by)
          const isNew = unread.has(notice.thread.id)
          return (
            <li key={notice.id}>
              <button type="button" onClick={() => onOpen(notice)} className="focus-ring-inset relative flex w-full cursor-pointer gap-2 rounded-[6px] px-2 py-2.5 text-start hover:bg-hover">
                <Face person={by} size={22} />
                <span className="min-w-0 flex-1 text-[13px] leading-[18px]">
                  <span className="flex gap-1.5">
                    <span className="min-w-0 truncate font-medium">{by?.name ?? "Someone"}</span>
                    <span className="shrink-0 text-ink-3">{ago(notice.message.at, now)}</span>
                    {isNew && <span className="ms-auto mt-[5px] size-2 shrink-0 rounded-full bg-brand" aria-label="Unread" role="img" />}
                  </span>
                  <span className="block truncate text-ink-3">
                    {notice.page.icon} {titleOf(notice.page)}
                  </span>
                  <span className={cn("mt-0.5 line-clamp-2", isNew ? "text-ink" : "text-ink-2")}>{notice.message.text}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function TrashList({ pages, now, onRestore, onDelete, onClose }: { pages: DocPage[]; now: number; onRestore?: (id: string) => void; onDelete?: (id: string) => void; onClose: () => void }) {
  const [query, setQuery] = React.useState("")
  const [asked, setAsked] = React.useState<DocPage | null>(null)
  const list = pages.filter((page) => found(query.trim(), titleOf(page)))
  return (
    <div className="flex max-h-[inherit] flex-col">
      <div className="p-2">
        <input autoFocus aria-label="Search the trash" placeholder="Search the trash" value={query} onChange={(event) => setQuery(event.target.value)} className={input} />
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-1">
        {list.map((page) => (
          <li key={page.id} className="group flex items-center gap-2 rounded-[6px] px-2 py-1 hover:bg-hover">
            <PageIcon icon={page.icon} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] leading-5">{titleOf(page)}</span>
              <span className="block text-[12px] leading-4 text-ink-3">Edited {ago(page.editedAt, now)}</span>
            </span>
            {onRestore && (
              <IconButton label={`Restore ${titleOf(page)}`} className="size-6 max-sm:size-10" onClick={() => onRestore(page.id)}>
                <UndoIcon />
              </IconButton>
            )}
            {onDelete && (
              <IconButton label={`Delete ${titleOf(page)} for good`} className="size-6 max-sm:size-10" onClick={() => setAsked(page)}>
                <TrashIcon />
              </IconButton>
            )}
          </li>
        ))}
        {!list.length && <li className="px-2 py-6 text-center text-[14px] text-ink-3">{pages.length ? "No page has that name." : "The trash is empty."}</li>}
      </ul>
      <Ask
        open={!!asked}
        onClose={() => setAsked(null)}
        title="Delete this page for good?"
        text={`“${titleOf(asked ?? undefined)}” and the pages inside it cannot be brought back.`}
        action="Delete page"
        onAction={() => {
          if (asked) onDelete?.(asked.id)
          if (pages.length < 2) onClose()
        }}
      />
    </div>
  )
}

/* ----------------------------------------------------- Dialogs: search, move, history */

/** The part of a page around the words that were found. */
function snippet(page: DocPage, query: string) {
  const text = page.blocks.map((block) => textOf(block.text)).filter(Boolean).join(" ")
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return ""
  const from = at > 60 ? text.indexOf(" ", at - 50) + 1 : 0
  return `${from ? "… " : ""}${text.slice(from, from + 180)}`
}

function Found({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent font-medium text-(--t-blue)">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

function SearchDialog({ tree, people, now, covers, onOpen, onClose }: { tree: Tree; people: Person[]; now: number; covers: Cover[]; onOpen: (id: string) => void; onClose: () => void }) {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [titleOnly, setTitleOnly] = React.useState(false)
  const [preview, setPreview] = React.useState(true)
  const [active, setActive] = React.useState(0)
  const words = query.trim()
  const rows = tree.pages
    .flatMap((page) => {
      const named = found(words, titleOf(page))
      const text = words && !titleOnly ? snippet(page, words) : ""
      return !words || named || text ? [{ page, text, named }] : []
    })
    .sort((a, b) => (words ? Number(b.named) - Number(a.named) : 0) || b.page.editedAt.localeCompare(a.page.editedAt))
    .slice(0, 50)
  const at = Math.min(active, rows.length - 1)
  const day = 24 * 60 * minute
  const groupOf = (page: DocPage) => {
    const gone = now - Date.parse(page.editedAt)
    return gone < day ? "Today" : gone < 7 * day ? "Past week" : gone < 31 * day ? "Past 30 days" : "Older"
  }
  const shownPage = rows[at]?.page
  return (
    <Dialog open onOpenChange={(on) => !on && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        data-density="default"
        className={cn(look, "mt-[min(83px,9dvh)] h-[min(700px,calc(100dvh-4rem))] max-w-[1006px] gap-0 overflow-hidden rounded-[14px] border-0 bg-(--popover) p-0 sm:max-w-[min(1006px,calc(100%-2rem))] max-sm:mt-0 max-sm:h-dvh max-sm:max-h-dvh max-sm:max-w-full max-sm:rounded-none")}
      >
        <DialogTitle className="sr-only">Search your pages</DialogTitle>
        <div className="flex h-12 shrink-0 items-center gap-3.5 ps-[18px] pe-3">
          <SearchIcon size={18} className="shrink-0 text-ink-2" />
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-activedescendant={rows[at] ? `${id}-${at}` : undefined}
            aria-label="Search your pages"
            placeholder="Search your pages"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || !rows.length) return
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault()
                const next = (at + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length
                setActive(next)
                document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" })
              } else if (event.key === "Enter") {
                event.preventDefault()
                onOpen(rows[at].page.id)
              }
            }}
            className="h-10 min-w-0 flex-1 bg-transparent text-[17px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3"
          />
          <IconButton label={preview ? "Hide the preview" : "Show the preview"} aria-pressed={preview} className="aria-pressed:text-brand max-md:hidden" onClick={() => setPreview(!preview)}>
            <FileTextIcon size={18} />
          </IconButton>
          <IconButton label="Close" className="sm:hidden" onClick={onClose}>
            <XIcon size={18} />
          </IconButton>
        </div>
        <div className="flex shrink-0 gap-2 px-4 pt-1 pb-2">
          <button type="button" aria-pressed={titleOnly} onClick={() => setTitleOnly(!titleOnly)} className="focus-ring flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[14px] text-ink-2 hover:bg-hover aria-pressed:bg-(--b-blue) aria-pressed:text-(--t-blue) max-sm:h-10">
            <TypeIcon />
            Title only
          </button>
        </div>
        <div className="flex min-h-0 flex-1">
          <div id={`${id}-list`} role="listbox" aria-label="Pages" className="min-w-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2">
            {rows.map(({ page, text }, n) => {
              const group = words ? `Closest (${rows.length})` : groupOf(page)
              const last = n && !words ? groupOf(rows[n - 1].page) : n ? group : ""
              const path = above(tree, page).map(titleOf).join(" / ")
              const by = people.find((person) => person.id === page.editedBy)
              return (
                <React.Fragment key={page.id}>
                  {group !== last && <div className="px-3 pt-2.5 pb-2 text-[12px] font-medium text-ink-3">{group}</div>}
                  <div id={`${id}-${n}`} role="option" aria-selected={n === at} onPointerMove={() => n !== at && setActive(n)} onClick={() => onOpen(page.id)} className={cn("flex cursor-pointer gap-2 rounded-[10px] px-2 py-2 select-none", n === at && "bg-hover")}>
                    <PageIcon icon={page.icon} full={page.blocks.length > 0} />
                    <span className="min-w-0 flex-1 text-[14px] leading-5">
                      <span className="block truncate font-medium">
                        <Found text={titleOf(page)} query={words} />
                      </span>
                      <span className={cn("block truncate text-[12px]", n === at ? "text-ink-2" : "text-ink-3")}>{[path, by?.name, `Edited ${ago(page.editedAt, now)}`].filter(Boolean).join(" · ")}</span>
                      {text && (
                        <span className="line-clamp-2 text-[12px] leading-4 text-ink-2">
                          <Found text={text} query={words} />
                        </span>
                      )}
                    </span>
                  </div>
                </React.Fragment>
              )
            })}
            {!rows.length && (
              <div role="status" className="px-3 py-10 text-center text-[14px]">
                <p className="font-medium">No results</p>
                <p className="mt-1 text-ink-3">{titleOnly ? "No title has those words. The text of the pages was not searched." : "No page has those words."}</p>
                {titleOnly && (
                  <button type="button" className={cn(plainButton, "mt-3")} onClick={() => setTitleOnly(false)}>
                    Search the text too
                  </button>
                )}
              </div>
            )}
          </div>
          {preview && shownPage && (
            <div aria-hidden className="w-[40%] shrink-0 px-5 pt-9 pb-5 max-md:hidden">
              <div className="h-full overflow-hidden rounded-[12px] bg-(--page) shadow-[0_0_0_1px_var(--line),var(--elev-card)]">
                <div className="relative h-20 overflow-hidden bg-(--canvas)">{shownPage.cover && <CoverArt cover={shownPage.cover} covers={covers} y={shownPage.coverY ?? undefined} />}</div>
                <div className="relative -mt-7 px-6">
                  {shownPage.icon && <span className="block text-[46px] leading-[52px]">{shownPage.icon}</span>}
                  <p className={cn("text-[20px] leading-7 font-bold", !shownPage.icon && "pt-10")}>{titleOf(shownPage)}</p>
                  <div className="mt-2 grid gap-1.5 text-[12px] leading-[18px]">
                    {shown(shownPage.blocks)
                      .filter((block) => textOf(block.text))
                      .slice(0, 14)
                      .map((block) => (
                        <p key={block.id} className={cn("line-clamp-4", /^h\d$/.test(block.type) && "pt-1.5 text-[14px] font-semibold", block.type === "quote" && "border-s-2 border-ink ps-2")} style={{ paddingInlineStart: depthOf(block) * 12 || undefined }}>
                          {isList(block) && "• "}
                          {textOf(block.text)}
                        </p>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex h-10 shrink-0 items-center gap-4 border-t border-line px-4 text-[12px] text-ink-3 max-sm:hidden">
          <span>↑↓ Choose</span>
          <span>↵ Open</span>
          <span>esc Close</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Picks a page, or the top of a space, to move something to. */
function MoveDialog({ title, tree, teams, not, spaces, onPick, onClose }: { title: string; tree: Tree; teams: Team[]; not: string[]; spaces: boolean; onPick: (to: { page?: DocPage; space: string }) => void; onClose: () => void }) {
  const items: Action[] = [
    ...(spaces ? [...teams, { id: "private", name: "Private", icon: "🔒" }].map((space) => ({ id: space.id, group: "Spaces", label: space.name, icon: <PageIcon icon={space.icon ?? "📁"} />, run: () => onPick({ space: space.id }) })) : []),
    ...tree.pages
      .filter((page) => !not.includes(page.id) && !above(tree, page).some((up) => not.includes(up.id) && spaces))
      .map((page) => ({ id: page.id, group: "Pages", label: titleOf(page), hint: above(tree, page).map(titleOf).at(-1), icon: <PageIcon icon={page.icon} />, run: () => onPick({ page, space: page.space }) })),
  ]
  return (
    <Dialog open onOpenChange={(on) => !on && onClose()}>
      <DialogContent aria-describedby={undefined} showCloseButton={false} data-density="default" className={cn(look, "max-h-[min(460px,calc(100dvh-2rem))] gap-0 overflow-hidden rounded-[12px] border-0 bg-(--popover) p-0 sm:max-w-[400px]")}>
        <DialogTitle className="px-4 pt-3 text-[14px]">{title}</DialogTitle>
        <Actions label={title} placeholder="Search for a page" items={items} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}

function HistoryDialog({ page, people, now, covers, onRestore, onClose }: { page: DocPage; people: Person[]; now: number; covers: Cover[]; onRestore?: (version: Version) => void; onClose: () => void }) {
  const versions = page.versions ?? []
  const [picked, setPicked] = React.useState(versions[0]?.id)
  const [asked, setAsked] = React.useState(false)
  const version = versions.find((one) => one.id === picked)
  const names = (ids: string[]) => ids.map((id) => people.find((person) => person.id === id)?.name ?? "Someone").join(", ")
  const list = React.useRef<HTMLDivElement>(null)
  return (
    <Dialog open onOpenChange={(on) => !on && onClose()}>
      <DialogContent aria-describedby={undefined} showCloseButton={false} data-density="default" className={cn(look, "h-[calc(100dvh-94px)] max-h-none max-w-[calc(100%-150px)] flex-row gap-0 overflow-hidden rounded-[14px] border-0 bg-(--page) p-0 sm:max-w-[calc(100%-150px)] max-lg:max-w-[calc(100%-2rem)]! max-sm:h-dvh max-sm:max-w-full! max-sm:flex-col-reverse max-sm:rounded-none")}>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex h-[45px] shrink-0 items-center gap-1.5 px-3.5 text-[14px] text-ink-3 max-sm:hidden">
            <PageIcon icon={version?.icon ?? page.icon} />
            <span className="truncate">{version?.title || titleOf(page)}</span>
          </div>
          <div data-pane="" tabIndex={0} role="region" aria-label="The page as it was" className="focus-ring-inset @container min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {version && <VersionView key={version.id} version={version} page={page} covers={covers} />}
            {!version && <p className="px-6 py-10 text-center text-[14px] text-ink-3">There is no older version of this page yet.</p>}
          </div>
        </div>
        <div className="flex w-[274px] shrink-0 flex-col border-s border-line max-sm:max-h-[40dvh] max-sm:w-full max-sm:border-s-0 max-sm:border-b">
          <div className="flex h-[49px] shrink-0 items-center justify-between ps-4 pe-2.5">
            <DialogTitle className="text-[16px]">Version history</DialogTitle>
            <IconButton label="Close" className="rounded-full bg-fill" onClick={onClose}>
              <XIcon size={14} />
            </IconButton>
          </div>
          <div
            ref={list}
            role="radiogroup"
            aria-label="Versions"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3"
            onKeyDown={(event) => {
              const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]
              if (!by) return
              event.preventDefault()
              const next = Math.min(Math.max(versions.findIndex((one) => one.id === picked) + by, 0), versions.length - 1)
              setPicked(versions[next].id)
              list.current?.querySelectorAll<HTMLElement>("[role=radio]")[next]?.focus()
            }}
          >
            {versions.map((one) => {
              const at = formatDate(one.at, dayTime)
              /* In the time zone of the reader, like the time. */
              const [day, before] = [new Date(now), new Date(now)]
              before.setDate(before.getDate() - 1)
              const [today, yesterday] = [day, before].map((other) => !!now && other.toDateString() === new Date(one.at).toDateString())
              const label = today || yesterday ? at.replace(/^[^,]*, /, today ? "Today · " : "Yesterday · ") : at.replace(", ", " · ")
              return (
                <button key={one.id} type="button" role="radio" aria-checked={one.id === picked} tabIndex={one.id === picked ? 0 : -1} onClick={() => setPicked(one.id)} className={cn("focus-ring-inset block h-[45px] w-full cursor-pointer rounded-[6px] px-4 text-start hover:bg-hover not-first:mt-px", one.id === picked && "bg-fill")}>
                  <span className="block truncate text-[14px] leading-5">{label}</span>
                  <span className={cn("block truncate text-[12px] leading-4", one.id === picked ? "text-ink-2" : "text-ink-3")}>{names(one.by)}</span>
                </button>
              )
            })}
          </div>
          <div className="flex h-14 shrink-0 items-center justify-end border-t border-line px-3">
            {onRestore && (
              <button type="button" disabled={!version} className={mainButton} onClick={() => setAsked(true)}>
                Restore
              </button>
            )}
          </div>
        </div>
        <Ask open={asked} onClose={() => setAsked(false)} title="Go back to this version?" text="The page of today is replaced. You can undo it." action="Restore" onAction={() => version && onRestore?.(version)} />
      </DialogContent>
    </Dialog>
  )
}

function VersionView({ version, page, covers }: { version: Version; page: DocPage; covers: Cover[] }) {
  const [editor] = React.useState(() => createEditor({ title: version.title, icon: version.icon ?? page.icon, cover: version.cover ?? page.cover, coverY: page.coverY, blocks: version.blocks }))
  return <PageView page={{ ...page, threads: [] }} editor={editor} covers={covers} readOnly old inside={[]} templates={[]} />
}

/* ------------------------------------------------------------------- The top bar */

const ROLES: { role: Role; name: string; text: string }[] = [
  { role: "full", name: "Full access", text: "Edit, and share with others" },
  { role: "edit", name: "Can edit", text: "Edit, but not share" },
  { role: "comment", name: "Can comment", text: "Read and comment" },
  { role: "view", name: "Can view", text: "Only read" },
]
const roleName = (role: Role) => ROLES.find((one) => one.role === role)!.name

function RoleMenu({ role, name, onPick, onRemove }: { role: Role; name: string; onPick?: (role: Role) => void; onRemove?: () => void }) {
  if (!onPick) return <span className="px-2 text-[14px] text-ink-3">{roleName(role)}</span>
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`${name}: ${roleName(role)}`} className="focus-ring flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[6px] px-2 text-[14px] text-ink-2 hover:bg-hover max-sm:h-10">
        {roleName(role)}
        <ChevronDownIcon size={12} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="default" className={cn(pop, "w-[260px] p-1")}>
        {ROLES.map((one) => (
          <DropdownMenuItem key={one.role} className="h-auto gap-2 rounded-[6px] px-2 py-1.5" onSelect={() => onPick(one.role)}>
            <span className="flex-1">
              <span className="block text-[14px] leading-5">{one.name}</span>
              <span className="block text-[12px] leading-4 text-ink-3">{one.text}</span>
            </span>
            {one.role === role && <CheckIcon />}
          </DropdownMenuItem>
        ))}
        {onRemove && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" className={menuItem} onSelect={onRemove}>
              Remove
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const GENERAL: { id: Access["general"]; name: string; text: string; icon: React.ReactNode }[] = [
  { id: "invited", name: "Only people invited", text: "Nobody else can open the page", icon: <LockIcon /> },
  { id: "workspace", name: "Everyone in the workspace", text: "They can find it in search too", icon: <UsersIcon /> },
  { id: "link", name: "Anyone with the link", text: "No account needed to read it", icon: <GlobeIcon /> },
]

function SharePanel({ page, people, me, onAccess, onInvite, onCopy }: { page: DocPage; people: Person[]; me?: Person; onAccess?: (access: Access) => void; onInvite?: (emails: string[], role: Role) => unknown; onCopy: () => void }) {
  const [typed, setTyped] = React.useState("")
  const [role, setRole] = React.useState<Role>("edit")
  const [note, setNote] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const field = React.useRef<HTMLInputElement>(null)
  const wait = (text: string) => {
    setNote(text)
    field.current?.focus()
  }
  const access: Access = page.access ?? { people: me ? [{ id: me.id, role: "full" }] : [], general: "invited" }
  const known = (id: string): Person => people.find((person) => person.id === id) ?? { id, name: id, email: "Invited" }
  const general = GENERAL.find((one) => one.id === access.general)!
  const word = typed.split(/[,\s]+/).at(-1)?.trim() ?? ""
  const near = word ? people.filter((person) => !access.people.some((one) => one.id === person.id) && found(word, person.name, person.email)).slice(0, 4) : []
  async function invite() {
    const emails = [...new Set(typed.split(/[,\s]+/).filter(Boolean))]
    const wrong = emails.find((email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    if (!emails.length) return wait("Type an email address first.")
    if (wrong) return wait(`“${wrong}” is not an email address.`)
    setBusy(true)
    const result = await attempt(() => onInvite?.(emails, role), "The invitation was not sent. Try again.")
    setBusy(false)
    if (!result.ok) return wait(result.message)
    const ids = emails.map((email) => people.find((person) => person.email === email)?.id ?? email)
    onAccess?.({ ...access, people: [...access.people.filter((one) => !ids.includes(one.id)), ...ids.map((id) => ({ id, role }))] })
    setTyped("")
    setNote(emails.length > 1 ? `${emails.length} people were invited.` : `${emails[0]} was invited.`)
  }
  return (
    <div className="text-[14px]">
      <div className="flex h-10 items-center border-b border-line px-4 font-medium">Share</div>
      {onInvite && onAccess && (
        <form
          noValidate
          className="flex gap-1.5 px-4 pt-4"
          onSubmit={(event) => {
            event.preventDefault()
            void invite()
          }}
        >
          <span className="relative min-w-0 flex-1">
            <input
              ref={field}
              autoFocus
              type="email"
              multiple
              autoComplete="off"
              aria-label="Email addresses"
              aria-invalid={note.includes("not an email") || undefined}
              placeholder="Emails, with commas between"
              value={typed}
              onChange={(event) => {
                setTyped(event.target.value)
                setNote("")
              }}
              className={cn(input, "h-8 pe-24")}
            />
            <span className="absolute end-0.5 top-0.5 max-sm:top-0">
              <RoleMenu name="Access for the people you invite" role={role} onPick={setRole} />
            </span>
          </span>
          <button type="submit" disabled={busy} className={mainButton}>
            {busy && <Spinner className="size-3.5" />}
            Invite
          </button>
        </form>
      )}
      {near.length > 0 && (
        <div className="px-3 pt-1">
          {near.map((person) => (
            <button key={person.id} type="button" onClick={() => setTyped(`${typed.slice(0, typed.length - word.length)}${person.email ?? person.name}`)} className="focus-ring-inset flex h-9 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2 text-start hover:bg-hover max-sm:h-11">
              <Face person={person} />
              <span className="truncate">{person.name}</span>
              <span className="truncate text-[12px] text-ink-3">{person.email}</span>
            </button>
          ))}
        </div>
      )}
      <p role="status" className={cn("px-4 text-[12px] leading-4 text-ink-2", note && "pt-2")}>
        {note}
      </p>
      <ul className="max-h-[240px] overflow-y-auto px-2 pt-2">
        {access.people.map((one) => {
          const person = known(one.id)
          return (
            <li key={one.id} className="flex min-h-11 items-center gap-2 rounded-[6px] px-2">
              <Face person={person} size={28} />
              <span className="min-w-0 flex-1 leading-5">
                <span className="block truncate">
                  {person.name} {one.id === me?.id && <span className="text-ink-3">(you)</span>}
                </span>
                <span className="block truncate text-[12px] leading-4 text-ink-3">{person.email}</span>
              </span>
              <RoleMenu
                name={person.name}
                role={one.role}
                onPick={onAccess && one.id !== me?.id ? (next) => onAccess({ ...access, people: access.people.map((other) => (other.id === one.id ? { ...other, role: next } : other)) }) : undefined}
                onRemove={() => onAccess?.({ ...access, people: access.people.filter((other) => other.id !== one.id) })}
              />
            </li>
          )
        })}
      </ul>
      <p className="px-4 pt-2 pb-1 text-[12px] font-medium text-ink-3">Everybody else</p>
      <div className="px-2">
        <DropdownMenu>
          <DropdownMenuTrigger disabled={!onAccess} className="focus-ring-inset flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-[6px] px-2 text-start hover:bg-hover disabled:cursor-default">
            <span className="grid size-7 place-items-center rounded-[6px] bg-fill">{general.icon}</span>
            <span className="min-w-0 flex-1 leading-5">
              <span className="block">{general.name}</span>
              <span className="block text-[12px] leading-4 text-ink-3">{general.text}</span>
            </span>
            {onAccess && <ChevronDownIcon size={14} className="text-ink-3" />}
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="default" className={cn(pop, "w-[300px] p-1")}>
            {GENERAL.map((one) => (
              <DropdownMenuItem key={one.id} className="h-auto gap-2 rounded-[6px] px-2 py-1.5" onSelect={() => onAccess?.({ ...access, general: one.id })}>
                {one.icon}
                <span className="flex-1">
                  <span className="block text-[14px] leading-5">{one.name}</span>
                  <span className="block text-[12px] leading-4 text-ink-3">{one.text}</span>
                </span>
                {one.id === access.general && <CheckIcon />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="mt-2 flex h-12 items-center justify-end border-t border-line px-3 max-sm:h-14">
        <button type="button" className={cn(plainButton, "h-7")} onClick={onCopy}>
          <LinkIcon />
          Copy link
        </button>
      </div>
    </div>
  )
}

/** Every comment of the page, the open ones first. */
function AllComments({ threads, carried, onGo, ...acts }: { threads: Thread[]; carried: Set<string>; onGo: (id: string) => void } & TalkActs) {
  const [tab, setTab] = React.useState<"open" | "resolved">("open")
  const list = threads.filter((thread) => !!thread.resolved === (tab === "resolved"))
  return (
    <div className="flex max-h-[inherit] flex-col">
      <div role="tablist" aria-label="Comments" className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2">
        {(["open", "resolved"] as const).map((name) => (
          <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)} className="focus-ring h-7 cursor-pointer rounded-full px-3 text-[14px] font-medium text-ink-2 hover:bg-hover aria-selected:bg-fill aria-selected:text-ink max-sm:h-10">
            {name === "open" ? "Open" : "Resolved"}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain">
        {list.map((thread) => (
          <div key={thread.id}>
            {thread.quote && (
              <button type="button" disabled={!carried.has(thread.id) || !!thread.resolved} onClick={() => onGo(thread.id)} className="focus-ring-inset mx-3.5 mt-3 line-clamp-2 cursor-pointer border-s-2 border-(--note-line) ps-2 text-start text-[13px] leading-[18px] text-ink-2 enabled:hover:text-ink disabled:cursor-default">
                {thread.quote}
              </button>
            )}
            <ThreadCard thread={thread} active {...acts} className={thread.quote ? "pt-2" : undefined} />
          </div>
        ))}
        {!list.length && <p className="px-6 py-8 text-center text-[14px] text-ink-3">{tab === "open" ? "No open comments. Select some words and choose Comment to start one." : "Nothing has been resolved yet."}</p>}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- The screen */

/** The pages that were opened, each with its editor and its undo history. */
function createShelf() {
  const editors = new Map<string, Editor>()
  let onEdit: ((id: string, doc: Doc) => void) | null = null
  const shelf = {
    listen(run: typeof onEdit) {
      onEdit = run
    },
    get: (id: string) => editors.get(id),
    of(page: DocPage) {
      let editor = editors.get(page.id)
      if (!editor) {
        editor = createEditor(docOf(page))
        editor.tune({ onEdit: (doc) => onEdit?.(page.id, doc) })
        editors.set(page.id, editor)
      }
      return editor
    },
  }
  return shelf
}
const docOf = ({ title, icon, cover, coverY, blocks }: DocPage): Doc => ({ title, icon, cover, coverY, blocks })

export type PaperDocsScreenProps = {
  className?: string
  /** Your product's name. It is read out, not drawn. */
  appName?: string
  /** Your mark, 20px. Without a workspace icon it is drawn beside the name of the workspace. */
  logo?: React.ReactNode
  workspace?: { name: string; icon?: string }
  me?: Person
  people?: Person[]
  teams?: Team[]
  /** Every page, in the order the sidebar shows them. */
  pages?: DocPage[]
  templates?: Template[]
  /** Covers besides the drawn ones the screen comes with. */
  covers?: Cover[]
  /** The ids of the pages opened last, the newest first. */
  recent?: string[]
  /** The ids of the threads with something new in them. */
  unread?: string[]
  /** The ids of the people who have the open page open too. */
  viewers?: string[]
  /** The time now, as an ISO date. Without it the clock of the browser is used. */
  now?: string
  loading?: boolean
  /** Why the pages could not be loaded. */
  error?: string
  onRetry?: () => void
  /** The page to start on. */
  defaultPage?: string
  defaultView?: PaperDocsView
  /** The address of a page, for the links people copy. */
  pageHref?: (id: string) => string
  /** Everything about a page that changes: its words, look, comments, access, and `trashed`. Without it the pages can only be read. */
  onPageChange?: (id: string, change: Partial<DocPage>) => SaveAnswer
  /** May answer the saved page, so your id is used. */
  onPageCreate?: (page: DocPage) => Created<DocPage>
  onPageMove?: (id: string, place: Place) => SaveAnswer
  /** Deletes a page in the trash for good. */
  onPageDelete?: (id: string) => SaveAnswer
  onPageOpen?: (id: string) => void
  onInvite?: (page: string, emails: string[], role: Role) => SaveAnswer
  onRead?: (threads: string[]) => void
  /** Opens your settings. */
  onSettings?: () => void
  onSignOut?: () => void
  /** Gets every link in a page that does not lead to another page. Without it the browser opens it. */
  onNavigate?: (href: string) => void
}

const NOBODY: Person[] = []
const NOTHING: never[] = []

export function PaperDocsScreen({
  className,
  appName = "Docs",
  logo,
  workspace,
  me,
  people = NOBODY,
  teams = NOTHING,
  pages = NOTHING,
  templates = NOTHING,
  covers = NOTHING,
  recent = NOTHING,
  unread = NOTHING,
  viewers = NOTHING,
  now: nowText,
  loading = false,
  error,
  onRetry,
  defaultPage,
  defaultView = "page",
  pageHref = (id) => `/pages/${id}`,
  onPageChange,
  onPageCreate,
  onPageMove,
  onPageDelete,
  onPageOpen,
  onInvite,
  onRead,
  onSettings,
  onSignOut,
  onNavigate,
}: PaperDocsScreenProps) {
  const now = useNow(nowText)
  const mod = useMod()
  const phone = useWidth("(max-width: 767px)")
  const saved = useSavedList<DocPage>({ defaultItems: pages })
  const [shelf] = React.useState(createShelf)
  const [current, setCurrent] = React.useState<string | null>(defaultPage ?? recent[0] ?? null)
  const [opened, setOpened] = React.useState<string[]>(recent)
  const [drafts, setDrafts] = React.useState<Record<string, Pick<DocPage, "title" | "icon">>>({})
  const [saving, setSaving] = React.useState<Record<string, "waiting" | "failed">>({})
  const [side, setSide] = React.useState(true)
  const [sheet, setSheet] = React.useState(false)
  const [tab, setTab] = React.useState<"home" | "inbox">(defaultView === "inbox" ? "inbox" : "home")
  const [seen, setSeen] = React.useState<string[]>([])
  const [panel, setPanel] = React.useState<"share" | "comments" | "menu" | null>(defaultView === "share" ? "share" : defaultView === "page-menu" ? "menu" : null)
  const [dialog, setDialog] = React.useState<"search" | "history" | null>(defaultView === "search" || defaultView === "history" ? defaultView : null)
  const [trash, setTrash] = React.useState(defaultView === "trash")
  const [menu, setMenu] = React.useState<{ id: string; at: Spot } | null>(null)
  const [rename, setRename] = React.useState<{ id: string; at: Spot } | null>(null)
  const [moving, setMoving] = React.useState<{ page: string } | { blocks: string[] } | null>(null)
  const pane = React.useRef<HTMLDivElement>(null)

  const allCovers = React.useMemo(() => [...covers, ...COVERS], [covers])
  const items = saved.items
  const tree = React.useMemo<Tree>(() => {
    const all = items.map((page) => (drafts[page.id] ? { ...page, ...drafts[page.id] } : page))
    const byId = new Map(all.map((page) => [page.id, page]))
    /* What is inside a page in the trash is gone too. */
    const gone = (page: DocPage) => {
      const passed = new Set<string>()
      for (let at: DocPage | undefined = page; at && !passed.has(at.id); at = at.parent ? byId.get(at.parent) : undefined) {
        if (at.trashed) return true
        passed.add(at.id)
      }
      return false
    }
    const alive = all.filter((page) => !gone(page))
    const kids = new Map<string, DocPage[]>()
    for (const page of alive) {
      const key = page.parent && byId.has(page.parent) ? page.parent : `:${page.space}`
      kids.set(key, [...(kids.get(key) ?? []), page])
    }
    const living = new Map(alive.map((page) => [page.id, page]))
    return { pages: alive, get: (id) => living.get(id), childrenOf: (parent, space) => kids.get(parent ?? `:${space}`) ?? [] }
  }, [items, drafts])

  const id = current ? saved.idNow(current) : null
  const page = (id ? tree.get(id) : undefined) ?? (id && items.some((one) => one.id === id && !one.trashed) ? undefined : tree.pages[0])
  const key = page ? saved.keyOf(page.id) : null
  const editor = page && key ? shelf.of({ ...page, id: key }) : null
  const role = page?.access?.people.find((one) => one.id === me?.id)?.role ?? "full"
  const canEdit = !!onPageChange && (role === "full" || role === "edit")
  const readOnly = !canEdit || !!page?.locked

  /* ---- Saving. The words stay in the editor whatever happens, only the mark in the top bar says so. */

  const timers = React.useRef(new Map<string, ReturnType<typeof setTimeout>>())
  async function save(which: string) {
    clearTimeout(timers.current.get(which))
    timers.current.delete(which)
    const open = shelf.get(which)
    if (!open || !onPageChange) return
    const { doc } = open.state
    const change: Partial<DocPage> = { ...doc, editedAt: new Date().toISOString(), editedBy: me?.id }
    const failed = await saved.change({ ids: [which], apply: patchItems<DocPage>([which], change), save: (idNow) => onPageChange(idNow(which), emptied(change)), fallback: "The server did not answer." })
    /* More was written in the meantime, and that is on its way too. */
    if (open.state.doc !== doc || failed?.replaced) return
    setSaving((all) => {
      const rest = { ...all }
      delete rest[which]
      return failed ? { ...rest, [which]: "failed" } : rest
    })
    if (!failed) setDrafts((all) => Object.fromEntries(Object.entries(all).filter(([other]) => other !== which && other !== saved.currentId(which))))
  }
  function edited(which: string, doc: Doc) {
    setSaving((all) => (all[which] === "waiting" ? all : { ...all, [which]: "waiting" }))
    const real = saved.currentId(which)
    setDrafts((all) => (all[real]?.title === doc.title && all[real]?.icon === doc.icon ? all : { ...all, [real]: { title: doc.title, icon: doc.icon } }))
    clearTimeout(timers.current.get(which))
    timers.current.set(which, setTimeout(() => void live.current.save(which), 700))
  }
  const live = React.useRef({ save, edited })
  React.useLayoutEffect(() => {
    live.current = { save, edited }
  })
  React.useEffect(() => {
    shelf.listen((which, doc) => live.current.edited(which, doc))
    const waiting = timers.current
    /* Nothing that was written is lost when the page closes. */
    const flush = () => [...waiting.keys()].forEach((which) => void live.current.save(which))
    window.addEventListener("pagehide", flush)
    return () => {
      window.removeEventListener("pagehide", flush)
      flush()
    }
  }, [shelf])

  /* New data from the server for a page nobody is writing in. */
  const fresh = page && key && !saving[key] ? items.find((one) => one.id === page.id) : undefined
  React.useEffect(() => {
    if (!fresh || !editor || editor.state.focused) return
    const next = docOf(fresh)
    if (next.blocks !== editor.state.doc.blocks && JSON.stringify(next) !== JSON.stringify(docOf({ ...fresh, ...editor.state.doc }))) editor.load(next)
  }, [fresh, editor])

  /** A change to a page that is not its text. When it cannot be saved it is taken back. */
  async function patch(which: string, change: Partial<DocPage>, why: string) {
    const failed = await saved.change({ ids: [which], apply: patchItems<DocPage>([which], change), save: onPageChange && ((idNow) => onPageChange(idNow(which), emptied(change))) })
    if (failed && !failed.replaced) toast.error(why, { description: failed.error })
    return !failed
  }

  function open(which: string) {
    if (key && key !== which && timers.current.has(key)) void save(key)
    setCurrent(which)
    setOpened((all) => [which, ...all.filter((one) => one !== which)].slice(0, 12))
    setPanel(null)
    setDialog(null)
    setSheet(false)
    pane.current?.scrollTo(0, 0)
    onPageOpen?.(which)
  }

  function create(more: Partial<DocPage> = {}) {
    const made: DocPage = { id: newId("page"), title: "", blocks: [], parent: null, space: "private", editedAt: new Date().toISOString(), editedBy: me?.id, access: { people: me ? [{ id: me.id, role: "full" }] : [], general: more.space && more.space !== "private" ? "workspace" : "invited" }, ...more }
    const parent = made.parent
    void saved
      .change({ ids: [made.id], after: parent ? [parent] : [], apply: addItem(made, true), save: onPageCreate && ((idNow) => onPageCreate({ ...made, id: idNow(made.id), parent: parent ? idNow(parent) : null })), creates: true })
      .then((failed) => failed && toast.error("The page was not created", { description: failed.error }))
    return made.id
  }
  function createAndOpen(place?: { space: string; parent: string | null }) {
    const which = create(place)
    open(which)
    const made = saved.current().find((one) => one.id === which)
    if (made) shelf.of(made).set({ sel: caret(TITLE, 0), tick: 1 })
  }

  /* A move can wait for older ones, and then your newest callback gets it. */
  const sent = React.useRef(onPageMove)
  React.useLayoutEffect(() => {
    sent.current = onPageMove
  })
  /** A page and every page under it. */
  const inside = (list: DocPage[], root: string) => {
    const ids = new Set([root])
    for (let grew = true; grew; ) {
      grew = false
      for (const one of list) if (one.parent && ids.has(one.parent) && !ids.has(one.id)) grew = !!ids.add(one.id)
    }
    return ids
  }
  async function move(which: string, place: Place) {
    /* It goes above the first page that was under it and is still there, on the list as it is when the move is shown or saved. An older move can have failed by then. */
    const others = saved.current().filter((one) => one.id !== saved.currentId(which))
    const from = place.before ? others.findIndex((one) => one.id === saved.currentId(place.before!)) : -1
    const beside = (one: DocPage) => one.space === place.space && (one.parent ? saved.currentId(one.parent) : null) === (place.parent && saved.currentId(place.parent))
    const below = from < 0 ? [] : others.slice(from).filter(beside).map((one) => one.id)
    const spot = (list: DocPage[], idNow: (id: string) => string) => below.map(idNow).find((id) => list.some((one) => one.id === id && beside(one))) ?? null
    const was = saved.current().find((one) => one.id === saved.currentId(which))
    /* A move counts from the pages around it, so your server gets the moves in one place in the order they were made. */
    const queueOf = (at: { space: string; parent?: string | null }) => (at.parent ? `page ${saved.keyOf(at.parent)}` : `space ${at.space}`)
    const failed = await saved.change({
      ids: [which],
      queues: [...new Set([...(was ? [queueOf(was)] : []), queueOf(place)])],
      after: [place.parent, place.before].filter((one) => one !== null),
      apply: (list, idNow) => {
        const real = idNow(which)
        const moved = list.find((one) => one.id === real)
        if (!moved) return list
        const ids = inside(list, real)
        const rest = list.filter((one) => one.id !== real).map((one) => (ids.has(one.id) ? { ...one, space: place.space } : one))
        const under = spot(rest, idNow)
        const at = rest.findIndex((one) => one.id === under)
        const next = { ...moved, parent: place.parent ? idNow(place.parent) : null, space: place.space }
        return at < 0 ? [...rest, next] : [...rest.slice(0, at), next, ...rest.slice(at)]
      },
      save: onPageMove && ((idNow, made) => sent.current?.(idNow(which), { ...place, parent: place.parent && idNow(place.parent), before: spot(made(), idNow) })),
    })
    if (failed && !failed.replaced) toast.error("The page was not moved", { description: failed.error })
  }

  async function throwAway(which: string) {
    const name = titleOf(tree.get(which))
    const next = tree.get(which)?.parent ?? opened.find((one) => one !== which && tree.get(one)) ?? null
    if (page?.id === which) setCurrent(next)
    const undo = () => {
      void patch(which, { trashed: false }, "The page was not brought back")
      open(which)
    }
    toast(`“${name}” is in the trash`, { id: `trash-${which}`, action: { label: "Undo", onClick: undo } })
    if (!(await patch(which, { trashed: true }, "The page was not moved to the trash"))) toast.dismiss(`trash-${which}`)
  }
  async function deleteForGood(which: string) {
    /* The pages inside go with it. Left behind, they would have no parent and show up as pages of their own. */
    const failed = await saved.change({
      ids: [which],
      apply: (list, idNow) => dropItems<DocPage>([...inside(list, idNow(which))])(list, idNow),
      save: (idNow) => onPageDelete?.(idNow(which)),
    })
    if (failed) toast.error("The page was not deleted", { description: failed.error })
  }
  function duplicate(which: string) {
    const from = tree.get(which)
    if (!from) return
    const doc = shelf.get(saved.keyOf(which))?.state.doc ?? docOf(from)
    open(create({ ...from, ...doc, id: newId("page"), title: `${titleOf(from)} (copy)`, blocks: copyBlocks(doc.blocks), favorite: false, threads: [], versions: [], editedAt: new Date().toISOString(), editedBy: me?.id }))
  }
  async function copyLink(which: string, block?: string) {
    if (await toClipboard(`${window.location.origin}${pageHref(which)}${block ? `#${block}` : ""}`)) toast("Link copied")
  }
  function goToBlock(block: string) {
    const row = pane.current?.querySelector<HTMLElement>(`[data-block="${CSS.escape(block)}"]`)
    row?.scrollIntoView({ block: "center" })
  }

  /* What the blocks call. It stays the same between saves, so a letter typed does not draw them all again. */
  const call = { open, create, copyLink, goToBlock, onNavigate, setMoving, tree }
  const latest = React.useRef(call)
  React.useLayoutEffect(() => {
    latest.current = call
  })
  const pageId = page?.id ?? ""
  const space = page?.space ?? "private"
  const canCreate = !!onPageCreate
  const desk = React.useMemo<Desk>(
    () => ({
      page: pageId,
      title: (which) => titleOf(tree.get(saved.idNow(which))),
      icon: (which) => tree.get(saved.idNow(which))?.icon,
      where: (which) => {
        const there = tree.get(saved.idNow(which))
        return there ? (there.parent === pageId ? "inside" : "elsewhere") : null
      },
      all: tree.pages,
      people,
      me,
      now,
      open: (which) => latest.current.open(which),
      make: canCreate ? (title = "") => latest.current.create({ title, parent: pageId, space }) : undefined,
      follow: (event, href) => {
        event.preventDefault()
        const { tree: all, onNavigate: go } = latest.current
        if (!safeLink(href)) return
        if (href.startsWith("#")) return all.get(href.slice(1)) ? latest.current.open(href.slice(1)) : latest.current.goToBlock(href.slice(1))
        if (go) return go(href)
        window.open(href, "_blank", "noopener,noreferrer")
      },
      copyLink: (block) => void latest.current.copyLink(pageId, block),
      send: (blocks) => latest.current.setMoving({ blocks }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `saved.idNow` changes with every render, `tree` with every change it can see.
    [tree, pageId, space, people, me, now, canCreate]
  )

  /* ---- The inbox */

  const notices = React.useMemo<Notice[]>(
    () =>
      tree.pages
        .flatMap((one) =>
          (one.threads ?? []).flatMap((thread) => {
            const message = thread.messages.findLast((other) => other.by !== me?.id)
            return message && !thread.resolved ? [{ id: `${one.id}-${thread.id}`, page: one, thread, message }] : []
          })
        )
        .sort((a, b) => b.message.at.localeCompare(a.message.at)),
    [tree, me]
  )
  const news = new Set(unread.filter((one) => !seen.includes(one) && notices.some((notice) => notice.thread.id === one)))
  const read = (ids: string[]) => {
    if (!ids.length) return
    setSeen((all) => [...all, ...ids])
    onRead?.(ids)
  }

  /* ---- Keys for the whole screen */

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    const native = event.nativeEvent
    const on = isMac() ? event.metaKey : event.ctrlKey
    if (!on) return
    const letter = event.key.toLowerCase()
    if ((letter === "k" || letter === "p") && !event.shiftKey && !event.altKey) setDialog("search")
    else if (letter === "\\" || native.code === "Backslash") setSide(!side)
    else if (event.altKey && native.code === "KeyN" && onPageCreate) createAndOpen()
    else return
    event.preventDefault()
  }
  /* The same keys when nothing on the page has the focus. */
  const keys = React.useRef(onKeyDown)
  React.useEffect(() => {
    keys.current = onKeyDown
  })
  React.useEffect(() => {
    const onBody = (event: KeyboardEvent) => event.target === document.body && keys.current({ ...event, key: event.key, metaKey: event.metaKey, ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey, defaultPrevented: false, nativeEvent: event, preventDefault: () => event.preventDefault() } as unknown as React.KeyboardEvent)
    window.addEventListener("keydown", onBody)
    return () => window.removeEventListener("keydown", onBody)
  }, [])

  const begun = React.useRef(false)
  React.useEffect(() => {
    if (begun.current || defaultView !== "database" || !editor) return
    begun.current = true
    pane.current?.querySelector("[data-type=database]")?.scrollIntoView({ block: "start" })
  }, [defaultView, editor])

  /* ---- The parts */

  const empty = !loading && !error && !tree.pages.length
  const trashed = items.filter((one) => one.trashed)
  const sidebar = (
    <nav aria-label="Pages" className="relative flex h-full min-h-0 flex-col bg-(--canvas)">
      <div className="flex h-11 shrink-0 items-center px-2">
        <DropdownMenu>
          <DropdownMenuTrigger className="focus-ring flex h-[30px] min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-[6px] px-2 text-start text-[14px] font-semibold hover:bg-hover max-sm:h-11">
            <span aria-hidden className="grid size-[22px] shrink-0 place-items-center text-[17px] leading-none">
              {workspace?.icon ?? logo ?? <span className="grid size-5 place-items-center rounded-[4px] bg-fill text-[12px]">{(workspace?.name ?? appName)[0]}</span>}
            </span>
            <span className="truncate">{workspace?.name ?? appName}</span>
            <ChevronDownIcon size={12} className="shrink-0 text-ink-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="default" className={cn(pop, "w-[252px] p-1")}>
            {me && (
              <DropdownMenuLabel className="flex items-center gap-2 py-2 font-normal text-ink">
                <Face person={me} size={28} />
                <span className="min-w-0 leading-[18px]">
                  <span className="block truncate text-[14px]">{me.name}</span>
                  <span className="block truncate text-ink-3">{me.email}</span>
                </span>
              </DropdownMenuLabel>
            )}
            <DropdownMenuItem className={menuItem} onSelect={() => setDialog("search")}>
              <SearchIcon />
              Search
              <DropdownMenuShortcut>{mod}K</DropdownMenuShortcut>
            </DropdownMenuItem>
            {onSettings && (
              <DropdownMenuItem className={menuItem} onSelect={onSettings}>
                <SettingsIcon />
                Settings
              </DropdownMenuItem>
            )}
            {onSignOut && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem className={menuItem} onSelect={onSignOut}>
                  <LogOutIcon />
                  Log out
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {!phone && (
          <IconButton label="Close the sidebar" shortcut={`${mod}\\`} className="opacity-0 transition-opacity duration-150 group-hover/side:opacity-100 focus-visible:opacity-100" onClick={() => setSide(false)}>
            <ChevronsLeftIcon size={18} />
          </IconButton>
        )}
      </div>
      <div className="flex h-12 shrink-0 items-center gap-0.5 px-2">
        {(["home", "inbox"] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={tab === name}
            aria-label={name === "home" ? "Home" : news.size ? `Inbox, ${news.size} unread` : "Inbox"}
            onClick={() => setTab(name)}
            className={cn("focus-ring relative flex h-8 cursor-pointer items-center gap-2 rounded-full text-[14px] font-medium text-ink-2 transition-colors duration-150 max-sm:h-10", tab === name ? "bg-(--fill) ps-2.5 pe-3 text-ink dark:bg-hover" : "w-8 justify-center hover:bg-hover max-sm:w-10")}
          >
            {name === "home" ? <HomeIcon size={18} /> : <InboxIcon size={18} />}
            {tab === name && <span>{name === "home" ? "Home" : "Inbox"}</span>}
            {name === "inbox" && news.size > 0 && <span className={cn("grid h-[13px] min-w-[13px] place-items-center rounded-full bg-(--count) px-[3px] text-[9px] leading-none font-semibold text-white", tab !== name && "absolute end-0.5 top-0.5")}>{news.size}</span>}
          </button>
        ))}
        <IconButton label="Search" shortcut={`${mod}K`} className="ms-auto size-8 rounded-full" onClick={() => setDialog("search")}>
          <SearchIcon size={18} />
        </IconButton>
      </div>
      <div data-side-pane="" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-2.5 pb-24">
        {loading ? (
          <div className="grid gap-2.5 px-2 pt-2" aria-hidden>
            {[60, 78, 52, 70, 64, 40, 74, 58].map((width, n) => (
              <span key={n} className={cn("flex items-center gap-2.5", n === 5 && "mt-5")}>
                <Skeleton className="size-5 rounded-[4px]" />
                <Skeleton className="h-3 rounded-[4px]" style={{ width: `${width}%` }} />
              </span>
            ))}
          </div>
        ) : tab === "inbox" ? (
          <Inbox
            notices={notices}
            unread={news}
            people={people}
            now={now}
            onRead={() => read([...news])}
            onOpen={(notice) => {
              read(news.has(notice.thread.id) ? [notice.thread.id] : [])
              open(notice.page.id)
              if (notice.thread.quote) setTimeout(() => pane.current?.querySelector(`[data-talk="${CSS.escape(notice.thread.id)}"]`)?.scrollIntoView({ block: "center" }), 60)
            }}
          />
        ) : (
          !error && (
            <PageTree
              key={tree.pages.length ? "tree" : "none"}
              tree={tree}
              teams={teams}
              recent={opened.map(saved.idNow)}
              current={page?.id}
              onOpen={open}
              onCreate={onPageCreate && createAndOpen}
              onMove={onPageMove && ((which, place) => void move(which, place))}
              onMenu={(which, at) => setMenu({ id: which, at })}
              menuFor={menu?.id}
            />
          )
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex gap-2 bg-linear-to-t from-(--canvas) from-60% to-transparent px-4 pt-8 pb-4 *:pointer-events-auto">
        {onPageCreate && (
          <button type="button" disabled={loading || !!error} onClick={() => createAndOpen()} className="focus-ring flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-(--surface) text-[14px] font-medium text-ink-2 shadow-[0_0_0_1px_var(--line),var(--elev-card)] transition-colors duration-100 hover:bg-hover disabled:opacity-60">
            <SquarePenIcon size={16} />
            New page
            <span className="text-[12px] font-normal text-ink-3 max-sm:hidden">{mod === "⌘" ? "⌘⌥N" : "Ctrl+Alt+N"}</span>
          </button>
        )}
        {(trashed.length > 0 || onPageChange) && (
          <Popover open={trash} onOpenChange={setTrash}>
            <Tooltip>
              <TooltipTrigger asChild>
                <PopoverTrigger aria-label="Trash" className="focus-ring grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-(--surface) text-ink-2 shadow-[0_0_0_1px_var(--line),var(--elev-card)] transition-colors duration-100 hover:bg-hover">
                  <TrashIcon size={18} />
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent>Trash</TooltipContent>
            </Tooltip>
            <Pop side={phone ? "top" : "right"} align="end" aria-label="Trash" className="flex max-h-[min(460px,var(--radix-popover-content-available-height))] w-[360px] flex-col overflow-hidden">
              <TrashList
                pages={trashed}
                now={now}
                onClose={() => setTrash(false)}
                onDelete={onPageDelete && ((which) => void deleteForGood(which))}
                onRestore={
                  onPageChange &&
                  ((which) => {
                    void patch(which, { trashed: false }, "The page was not brought back")
                    setTrash(false)
                    open(which)
                  })
                }
              />
            </Pop>
          </Popover>
        )}
      </div>
    </nav>
  )

  const state = key ? saving[key] : undefined
  const menuPage = menu ? tree.get(menu.id) : undefined
  const path = page ? above(tree, page) : []
  const watching = viewers.flatMap((one) => people.find((person) => person.id === one) ?? []).slice(0, 4)

  return (
    <TooltipProvider>
      <DeskContext value={desk}>
        <div data-density="default" onKeyDown={onKeyDown} className={cn(look, "relative flex h-svh w-full overflow-hidden bg-(--page) text-[14px] text-ink antialiased", className)}>
          <div className={cn("group/side relative shrink-0 overflow-hidden transition-[width] duration-200 ease-out motion-reduce:transition-none max-md:hidden", side ? "w-[270px]" : "w-0")} inert={!side || undefined}>
            <div className="h-full w-[270px] border-e border-line">{!phone && sidebar}</div>
          </div>
          <Sheet open={phone && sheet} onOpenChange={setSheet}>
            <SheetContent side="left" aria-describedby={undefined} showCloseButton={false} data-density="default" className={cn(look, "w-[min(330px,calc(100%-3rem))] gap-0 border-0 bg-(--canvas) p-0 text-[14px]")}>
              <SheetTitle className="sr-only">Pages</SheetTitle>
              {phone && sidebar}
            </SheetContent>
          </Sheet>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-11 shrink-0 items-center gap-1 ps-4 pe-[11px] max-md:h-12 max-md:ps-1 max-md:pe-1">
              {(!side || phone) && (
                <IconButton label="Open the sidebar" shortcut={`${mod}\\`} className={cn("md:-ms-1.5 md:size-7", !phone && "max-md:hidden")} onClick={() => (phone ? setSheet(true) : setSide(true))}>
                  {phone ? <MenuIcon size={20} /> : <ChevronsRightIcon size={18} />}
                </IconButton>
              )}
              {page && (
                <>
                  <ol aria-label="Where this page is" className="flex min-w-0 flex-1 items-center text-[14px]">
                    {[...path, page].map((one, n, all) =>
                      all.length > 3 && n > 0 && n < all.length - 1 ? (
                        n === 1 && (
                          <li key="more" className="flex shrink-0 items-center max-md:hidden">
                            <DropdownMenu>
                              <DropdownMenuTrigger aria-label="Pages between" className="focus-ring grid h-6 w-7 cursor-pointer place-items-center rounded-[6px] text-ink-2 hover:bg-hover">
                                <MoreIcon />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent data-density="default" className={cn(pop, "max-w-64 p-1")}>
                                {all.slice(1, -1).map((mid) => (
                                  <DropdownMenuItem key={mid.id} className={menuItem} onSelect={() => open(mid.id)}>
                                    <PageIcon icon={mid.icon} />
                                    <span className="truncate">{titleOf(mid)}</span>
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            </DropdownMenu>
                            <span aria-hidden className="px-0.5 text-ink-3">
                              /
                            </span>
                          </li>
                        )
                      ) : (
                        <li key={one.id} className={cn("flex min-w-0 items-center", n < all.length - 1 && "max-md:hidden")}>
                          <button type="button" aria-current={n === all.length - 1 ? "page" : undefined} onClick={() => (n === all.length - 1 ? pane.current?.scrollTo({ top: 0 }) : open(one.id))} className="focus-ring flex h-7 min-w-0 cursor-pointer items-center gap-1.5 rounded-[6px] px-0.5 hover:bg-hover max-sm:h-10">
                            <PageIcon icon={one.icon} full={one.blocks.length > 0} />
                            <span className={cn("truncate", all.length > 1 ? "max-w-[180px]" : "max-w-[240px]")}>{titleOf(one)}</span>
                          </button>
                          {n < all.length - 1 && (
                            <span aria-hidden className="px-1 text-ink-3">
                              /
                            </span>
                          )}
                        </li>
                      )
                    )}
                    {page.locked && (
                      <li className="ms-1.5 shrink-0">
                        <button type="button" disabled={!canEdit} onClick={() => void patch(page.id, { locked: false }, "The page was not unlocked")} className="focus-ring flex h-6 cursor-pointer items-center gap-1 rounded-[6px] bg-fill px-1.5 text-[12px] text-ink-2 hover:bg-hover disabled:cursor-default max-sm:h-10" title={canEdit ? "Unlock the page" : undefined}>
                          <LockIcon size={14} />
                          Locked
                        </button>
                      </li>
                    )}
                  </ol>
                  <div className="ms-auto flex shrink-0 items-center">
                    <span role="status" className="max-sm:hidden">
                      {state === "failed" ? null : <span className="px-2.5 text-ink-3 max-lg:hidden">{now ? `Edited ${state ? "just now" : ago(page.editedAt, now)}` : ""}</span>}
                    </span>
                    {state === "failed" && key && (
                      <button type="button" role="alert" onClick={() => void save(key)} className="focus-ring me-1.5 flex h-7 cursor-pointer items-center gap-1.5 rounded-[6px] px-2 text-[14px] font-medium text-(--danger-ink) hover:bg-hover max-sm:h-10">
                        <InfoIcon />
                        <span>
                          Not saved<span className="max-sm:sr-only">. Your words are still here.</span> <span className="underline underline-offset-[3px]">Try again</span>
                        </span>
                      </button>
                    )}
                    {watching.length > 0 && (
                      <span className="me-1.5 flex max-md:hidden" role="img" aria-label={`${watching.map((person) => person.name).join(", ")} ${watching.length > 1 ? "are" : "is"} here`}>
                        {watching.map((person, n) => (
                          <span key={person.id} title={person.name} className={cn("rounded-full border-2 border-(--page)", n > 0 && "-ms-2")}>
                            <Face person={person} />
                          </span>
                        ))}
                      </span>
                    )}
                    <Popover open={panel === "share"} onOpenChange={(on) => setPanel(on ? "share" : null)}>
                      <PopoverTrigger className="focus-ring flex h-7 cursor-pointer items-center gap-1.5 rounded-[6px] border border-line-strong px-2 text-[14px] font-medium transition-colors duration-100 hover:bg-hover aria-expanded:bg-hover max-md:border-0 max-sm:h-10 max-sm:w-10 max-sm:justify-center">
                        {page.access?.general === "link" ? <GlobeIcon /> : (page.access?.people.length ?? 0) > 1 || page.access?.general === "workspace" ? <UsersIcon /> : <LockIcon />}
                        <span className="max-sm:sr-only">Share</span>
                        <ChevronDownIcon size={12} className="text-ink-3 max-sm:hidden" />
                      </PopoverTrigger>
                      <Pop align="end" sideOffset={8} aria-label="Share" className="w-[456px] max-w-[calc(100vw-16px)]">
                        <SharePanel page={page} people={people} me={me} onAccess={onPageChange && role === "full" ? (access) => void patch(page.id, { access }, "The access was not changed") : undefined} onInvite={onInvite && ((emails, as) => onInvite(page.id, emails, as))} onCopy={() => void copyLink(page.id)} />
                      </Pop>
                    </Popover>
                    <CommentsButton page={page} editor={editor!} open={panel === "comments"} onOpen={(on) => setPanel(on ? "comments" : null)} pane={pane} onThreads={onPageChange && role !== "view" ? (threads) => void patch(page.id, { threads }, "The comment was not saved") : undefined} />
                    {onPageChange && (
                      <IconButton label={page.favorite ? "Remove from favorites" : "Add to favorites"} aria-pressed={!!page.favorite} className="mx-px max-sm:hidden" onClick={() => void patch(page.id, { favorite: !page.favorite }, "The favorites were not saved")}>
                        <StarIcon size={18} variant={page.favorite ? "solid" : "outline"} className={cn(page.favorite && "text-(--gold)")} />
                      </IconButton>
                    )}
                    <Popover open={panel === "menu"} onOpenChange={(on) => setPanel(on ? "menu" : null)}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <PopoverTrigger aria-label="Page menu" className={cn(quietButton, "aria-expanded:bg-hover")}>
                            <MoreIcon size={18} />
                          </PopoverTrigger>
                        </TooltipTrigger>
                        <TooltipContent>Font, history and more</TooltipContent>
                      </Tooltip>
                      <Pop align="end" sideOffset={6} aria-label="Page menu" className="flex max-h-[min(760px,var(--radix-popover-content-available-height))] w-[257px] flex-col overflow-hidden">
                        <PageMenu
                          page={page}
                          editor={editor!}
                          now={now}
                          by={people.find((person) => person.id === page.editedBy)?.name}
                          onClose={() => setPanel(null)}
                          onLook={onPageChange && ((change) => void patch(page.id, change, "The look was not saved"))}
                          readOnly={readOnly}
                          titleOf={desk.title}
                          onCopyLink={() => void copyLink(page.id)}
                          onDuplicate={onPageCreate && (() => duplicate(page.id))}
                          onMove={onPageMove && (() => setMoving({ page: page.id }))}
                          onTrash={onPageChange && (() => void throwAway(page.id))}
                          onHistory={page.versions ? () => setDialog("history") : undefined}
                        />
                      </Pop>
                    </Popover>
                  </div>
                </>
              )}
            </header>

            <main ref={pane} data-pane="" data-foot={phone ? 56 : 0} className="@container relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
              {loading ? (
                <>
                  <h1 className="sr-only">Pages</h1>
                  <PageSkeleton />
                </>
              ) : error ? (
                <Notice icon={<InfoIcon size={22} />} title="Your pages did not load" text={error} alert>
                  {onRetry && (
                    <button type="button" className={plainButton} onClick={onRetry}>
                      <RotateCcwIcon />
                      Try again
                    </button>
                  )}
                </Notice>
              ) : empty ? (
                <Notice icon={<FileTextIcon size={22} />} title="No pages yet" text="A page can be a note, a plan or a list. Pages go inside other pages.">
                  {onPageCreate && (
                    <button type="button" className={mainButton} onClick={() => createAndOpen()}>
                      <PlusIcon />
                      Create your first page
                    </button>
                  )}
                </Notice>
              ) : (
                page &&
                editor && (
                  <PageView
                    key={key}
                    page={page}
                    editor={editor}
                    covers={allCovers}
                    readOnly={readOnly}
                    templates={templates}
                    inside={insideOf(tree, page, editor.state.doc.blocks, saved.idNow)}
                    start={defaultView === "slash" || defaultView === "format" || defaultView === "block-menu" || defaultView === "comments" ? defaultView : undefined}
                    onThreads={onPageChange && role !== "view" ? (threads) => void patch(page.id, { threads }, "The comment was not saved") : undefined}
                  />
                )
              )}
            </main>
          </div>

          {menu && menuPage && (
            <Popover open onOpenChange={(on) => !on && setMenu(null)}>
              <PopoverAnchor virtualRef={{ current: menu.at }} />
              <Pop side="bottom" sideOffset={4} aria-label={titleOf(menuPage)} className="flex w-[240px] flex-col overflow-hidden" onOpenAutoFocus={(event) => event.preventDefault()}>
                <PageRowMenu
                  page={menuPage}
                  now={now}
                  onClose={() => setMenu(null)}
                  onStar={onPageChange && (() => void patch(menuPage.id, { favorite: !menuPage.favorite }, "The favorites were not saved"))}
                  onLink={() => void copyLink(menuPage.id)}
                  onCopy={onPageCreate && (() => duplicate(menuPage.id))}
                  onRename={onPageChange && (() => setRename(menu))}
                  onMove={onPageMove && (() => setMoving({ page: menuPage.id }))}
                  onInside={onPageCreate && (() => createAndOpen({ space: menuPage.space, parent: menuPage.id }))}
                  onTrash={onPageChange && (() => void throwAway(menuPage.id))}
                />
              </Pop>
            </Popover>
          )}
          {rename && <Rename spot={rename.at} page={tree.get(rename.id)} onClose={() => setRename(null)} onDone={(title, icon) => shelfRename(rename.id, title, icon)} />}
          {dialog === "search" && <SearchDialog tree={tree} people={people} now={now} covers={allCovers} onOpen={open} onClose={() => setDialog(null)} />}
          {dialog === "history" && page && (
            <HistoryDialog
              page={page}
              people={people}
              now={now}
              covers={allCovers}
              onClose={() => setDialog(null)}
              onRestore={
                readOnly || !editor
                  ? undefined
                  : (version) => {
                      editor.commit({ ...editor.state.doc, title: version.title, blocks: version.blocks, icon: version.icon ?? editor.state.doc.icon, cover: version.cover ?? editor.state.doc.cover })
                      setDialog(null)
                      const restored = editor.state.doc
                      const back = () => (editor.state.doc === restored ? editor.travel(true) : void toast("The page has changed since. Undo those changes first."))
                      toast("The older version is back", { action: { label: "Undo", onClick: back } })
                    }
              }
            />
          )}
          {moving && (
            <MoveDialog
              title={"page" in moving ? `Move “${titleOf(tree.get(moving.page))}” to` : `Move ${moving.blocks.length > 1 ? `${moving.blocks.length} blocks` : "the block"} to`}
              tree={tree}
              teams={teams}
              spaces={"page" in moving}
              not={["page" in moving ? moving.page : pageId]}
              onClose={() => setMoving(null)}
              onPick={(to) => {
                if ("page" in moving) {
                  void move(moving.page, { space: to.space, parent: to.page?.id ?? null, before: null })
                  return
                }
                if (!to.page || !editor) return
                const target = shelf.of({ ...to.page, id: saved.keyOf(to.page.id) })
                const all = withInside(editor.state.doc.blocks, moving.blocks)
                const blocks = editor.state.doc.blocks.filter((block) => all.has(block.id))
                target.tune({ readOnly: false })
                target.commit(insertAt(target.state.doc, target.state.doc.blocks.length, ...blocks))
                removeBlocks(editor, moving.blocks)
                const there = to.page
                toast(`Moved to “${titleOf(there)}”`, { action: { label: "Open", onClick: () => latest.current.open(there.id) } })
              }}
            />
          )}
          <span role="status" className="sr-only">
            {loading ? "Loading your pages" : ""}
          </span>
        </div>
      </DeskContext>
    </TooltipProvider>
  )

  /** A new name goes through the editor of the page, so it can be undone there and is saved like the rest. */
  function shelfRename(which: string, title: string, icon?: string | null) {
    const one = tree.get(which)
    if (!one || (title === one.title && icon === one.icon)) return
    const target = shelf.of({ ...one, id: saved.keyOf(which) })
    target.tune({ readOnly: false })
    target.commit({ ...target.state.doc, title, icon })
  }
}

/** The pages in a page that no block of it leads to. */
function insideOf(tree: Tree, page: DocPage, blocks: Block[], idNow: (id: string) => string) {
  const led = new Set(blocks.flatMap((block) => (block.type === "page" && block.page ? [idNow(block.page)] : [])))
  return tree.childrenOf(page.id).flatMap((one) => (led.has(one.id) ? [] : [one.id]))
}

function Notice({ icon, title, text, alert, children }: { icon: React.ReactNode; title: string; text: string; alert?: boolean; children?: React.ReactNode }) {
  return (
    <div role={alert ? "alert" : undefined} className="mx-auto flex min-h-full max-w-[360px] flex-col items-center justify-center px-4 py-10 text-center">
      <span className="grid size-11 place-items-center rounded-[10px] bg-fill text-ink-2">{icon}</span>
      <h1 className="mt-4 text-[16px] font-semibold">{title}</h1>
      <p className="mt-1 mb-4 text-[14px] leading-5 text-ink-2">{text}</p>
      {children}
    </div>
  )
}

function PageSkeleton() {
  return (
    <div aria-hidden>
      <Skeleton className="h-[280px] rounded-none max-sm:h-40" />
      <div className="mx-auto max-w-[720px] px-2 pt-20 max-[880px]:px-12 max-sm:px-5">
        <Skeleton className="h-10 w-3/5 rounded-[6px]" />
        <div className="mt-9 grid gap-3.5">
          {[96, 100, 88, 62].map((width) => (
            <Skeleton key={width} className="h-4 rounded-[4px]" style={{ width: `${width}%` }} />
          ))}
        </div>
        <Skeleton className="mt-10 h-6 w-1/3 rounded-[6px]" />
        <div className="mt-5 grid gap-3.5">
          {[90, 97, 45].map((width) => (
            <Skeleton key={width} className="h-4 rounded-[4px]" style={{ width: `${width}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Rename({ spot, page, onDone, onClose }: { spot: Spot; page?: DocPage; onDone: (title: string, icon?: string | null) => void; onClose: () => void }) {
  const [title, setTitle] = React.useState(page?.title ?? "")
  const [icon, setIcon] = React.useState(page?.icon)
  const [picking, setPicking] = React.useState(false)
  const finish = () => {
    onDone(title.trim(), icon)
    onClose()
  }
  return (
    <Popover open onOpenChange={(on) => !on && finish()}>
      <PopoverAnchor virtualRef={{ current: spot }} />
      <Pop aria-label="Rename" className={cn("p-1.5", picking ? "w-[344px]" : "w-[300px]")} onEscapeKeyDown={(event) => (event.preventDefault(), onClose())}>
        <div className="flex gap-1.5">
          <button type="button" aria-label="Change icon" aria-expanded={picking} onClick={() => setPicking(!picking)} className="focus-ring grid size-7 shrink-0 cursor-pointer place-items-center rounded-[6px] border border-line-field hover:bg-hover max-sm:size-10">
            <PageIcon icon={icon} />
          </button>
          <input autoFocus aria-label="Name" placeholder="New page" value={title} onFocus={(event) => event.target.select()} onChange={(event) => setTitle(event.target.value)} onKeyDown={(event) => event.key === "Enter" && !event.nativeEvent.isComposing && finish()} className={input} />
        </div>
        {picking && (
          <EmojiPicker
            onPick={(emoji) => {
              setIcon(emoji)
              setPicking(false)
            }}
            onRemove={
              icon
                ? () => {
                    setIcon(undefined)
                    setPicking(false)
                  }
                : undefined
            }
          />
        )}
      </Pop>
    </Popover>
  )
}

function CommentsButton({ page, editor, open, onOpen, pane, onThreads }: { page: DocPage; editor: Editor; open: boolean; onOpen: (open: boolean) => void; pane: React.RefObject<HTMLElement | null>; onThreads?: (threads: Thread[]) => void }) {
  const { me } = useDesk()
  const blocks = useEditor(editor, (state) => state.doc.blocks)
  const carried = React.useMemo(() => talksIn(blocks), [blocks])
  const threads = page.threads ?? []
  const count = threads.filter((thread) => !thread.resolved).length
  return (
    <Popover open={open} onOpenChange={onOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger aria-label={count ? `Comments, ${count} open` : "Comments"} className={cn(quietButton, "ms-1.5 aria-expanded:bg-hover")}>
            <MessageTextIcon size={18} />
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent>All comments</TooltipContent>
      </Tooltip>
      <Pop align="end" aria-label="All comments" className="flex max-h-[min(640px,var(--radix-popover-content-available-height))] w-[360px] flex-col overflow-hidden">
        <AllComments
          threads={threads}
          carried={carried}
          onGo={(id) => {
            onOpen(false)
            pane.current?.querySelector(`[data-talk="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "center" })
          }}
          {...(onThreads && {
            onReply: (id, text) => onThreads(threads.map((thread) => (thread.id === id ? { ...thread, messages: [...thread.messages, { id: newId("message"), by: me?.id ?? "", at: new Date().toISOString(), text }] } : thread))),
            onResolve: (id, resolved) => onThreads(threads.map((thread) => (thread.id === id ? { ...thread, resolved: resolved || undefined } : thread))),
            onRemove: (id, message) => onThreads(threads.map((thread) => (thread.id === id ? { ...thread, messages: thread.messages.filter((one) => one.id !== message) } : thread)).filter((thread) => thread.messages.length)),
          })}
        />
      </Pop>
    </Popover>
  )
}

function PageMenu({
  page,
  editor,
  now,
  by,
  readOnly,
  titleOf: nameOf,
  onClose,
  onLook,
  onCopyLink,
  onDuplicate,
  onMove,
  onTrash,
  onHistory,
}: {
  page: DocPage
  editor: Editor
  now: number
  by?: string
  readOnly: boolean
  titleOf: (id: string) => string
  onClose: () => void
  onLook?: (change: Partial<DocPage>) => void
  onCopyLink: () => void
  onDuplicate?: () => void
  onMove?: () => void
  onTrash?: () => void
  onHistory?: () => void
}) {
  const mod = useMod()
  const doc = useEditor(editor, (state) => state.doc)
  const canUndo = useEditor(editor, (state) => state.canUndo)
  const canRedo = useEditor(editor, (state) => state.canRedo)
  const words = doc.blocks.flatMap((block) => [block.text, ...(block.rows ?? []).flat()]).map(textOf).join(" ").split(/\s+/).filter(Boolean).length
  const markdown = () => `# ${titleOf(doc)}\n\n${toText(doc.blocks, true, nameOf)}\n`
  function download() {
    const url = URL.createObjectURL(new Blob([markdown()], { type: "text/markdown" }))
    const link = document.createElement("a")
    link.href = url
    link.download = `${titleOf(doc).replace(/[\\/:*?"<>|]+/g, " ").trim()}.md`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const items: Action[] = [
    { id: "link", group: " ", label: "Copy link", icon: <LinkIcon size={18} />, run: onCopyLink },
    { id: "contents", group: " ", label: "Copy page contents", icon: <ClipboardIcon size={18} />, run: async () => void ((await toClipboard(markdown())) && toast("The page was copied as Markdown")) },
    ...(onDuplicate ? [{ id: "duplicate", group: " ", label: "Duplicate", icon: <CopyIcon size={18} />, run: onDuplicate }] : []),
    ...(onMove ? [{ id: "move", group: " ", label: "Move to", icon: <ForwardIcon size={18} />, run: onMove }] : []),
    ...(onTrash ? [{ id: "trash", group: " ", label: "Move to trash", icon: <TrashIcon size={18} />, danger: true, run: onTrash }] : []),
    ...(onLook
      ? [
          { id: "small", group: "  ", label: "Smaller letters", icon: <TypeIcon size={18} />, on: !!page.small, run: () => onLook({ small: !page.small }) },
          { id: "wide", group: "  ", label: "Full width", icon: <ExpandIcon size={18} />, on: !!page.wide, run: () => onLook({ wide: !page.wide }) },
          { id: "lock", group: "   ", label: "Lock page", icon: <LockIcon size={18} />, on: !!page.locked, run: () => onLook({ locked: !page.locked }) },
        ]
      : []),
    ...(!readOnly && canUndo ? [{ id: "undo", group: "    ", label: "Undo", hint: `${mod}Z`, icon: <UndoIcon size={18} />, run: () => editor.travel(true) }] : []),
    ...(!readOnly && canRedo ? [{ id: "redo", group: "    ", label: "Redo", hint: mod === "⌘" ? "⌘⇧Z" : "Ctrl+Y", icon: <RedoIcon size={18} />, run: () => editor.travel(false) }] : []),
    { id: "export", group: "     ", label: "Export as Markdown", icon: <DownloadIcon size={18} />, run: download },
    ...(onHistory ? [{ id: "history", group: "     ", label: "Version history", icon: <HistoryIcon size={18} />, run: onHistory }] : []),
  ]
  return (
    <Actions
      label="Page"
      placeholder="Search actions"
      items={items}
      onClose={onClose}
      head={
        onLook && (
          <div role="group" aria-label="Font" className="grid grid-cols-3 px-2 pt-2.5 pb-1">
            {(["default", "serif", "mono"] as const).map((font) => (
              <button key={font} type="button" aria-pressed={(page.font ?? "default") === font} onClick={() => onLook({ font })} className="group focus-ring cursor-pointer rounded-[6px] py-1.5 text-center hover:bg-hover">
                <span aria-hidden className={cn("block text-[24px] leading-7 font-medium group-aria-pressed:text-(--t-blue)", font === "serif" && "[font-family:var(--serif)]", font === "mono" && "[font-family:var(--mono)]")}>
                  Ag
                </span>
                <span className="block text-[12px] leading-4 text-ink-2">{font[0].toUpperCase() + font.slice(1)}</span>
              </button>
            ))}
          </div>
        )
      }
      foot={
        <div className="border-t border-line px-3 py-2.5 text-[12px] leading-4 text-ink-3">
          <p>
            {numbers.format(words)} {words === 1 ? "word" : "words"}
          </p>
          <p className="mt-1">
            Last edited {by ? `by ${by} ` : ""}
            {ago(page.editedAt, now)}
          </p>
        </div>
      }
    />
  )
}
