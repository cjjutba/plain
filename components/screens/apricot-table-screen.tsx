"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { useLatest } from "@/lib/block-hooks"
import { attempt, followLink, initials, localDay, newId, type Attempt, type SaveAnswer } from "@/lib/block-utils"
import { readNumberWithUnit, writeNumber } from "@/lib/read-number"
import { cn } from "@/lib/utils"
import { AlignLeftIcon } from "@/components/icons/align-left"
import { AppWindowIcon } from "@/components/icons/app-window"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { BellIcon } from "@/components/icons/bell"
import { BoxIcon } from "@/components/icons/box"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ColumnsIcon } from "@/components/icons/columns"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { DollarSignIcon } from "@/components/icons/dollar-sign"
import { DownloadIcon } from "@/components/icons/download"
import { ExpandIcon } from "@/components/icons/expand"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { FileIcon } from "@/components/icons/file"
import { FilterIcon } from "@/components/icons/filter"
import { ForwardIcon } from "@/components/icons/forward"
import { GridIcon } from "@/components/icons/grid"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { HashIcon } from "@/components/icons/hash"
import { HistoryIcon } from "@/components/icons/history"
import { KanbanIcon } from "@/components/icons/kanban"
import { LayersIcon } from "@/components/icons/layers"
import { LinkIcon } from "@/components/icons/link"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { MenuIcon } from "@/components/icons/menu"
import { MessageIcon } from "@/components/icons/message"
import { MinusIcon } from "@/components/icons/minus"
import { MoreIcon } from "@/components/icons/more"
import { PaletteIcon } from "@/components/icons/palette"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { RedoIcon } from "@/components/icons/redo"
import { RowsIcon } from "@/components/icons/rows"
import { SearchIcon } from "@/components/icons/search"
import { StarIcon } from "@/components/icons/star"
import { TableIcon } from "@/components/icons/table"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { TypeIcon } from "@/components/icons/type"
import { UndoIcon } from "@/components/icons/undo"
import { UploadIcon } from "@/components/icons/upload"
import { UserIcon } from "@/components/icons/user"
import { XIcon } from "@/components/icons/x"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Calendar } from "@/components/ui/calendar"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useParts } from "@/components/ui/find-in-page"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A workbook: tables of records in a grid that works like a spreadsheet, with a
 * type for each field, saved views, and the same records as a board of stacks
 * or a gallery of cards.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, light and dark. Change the colours here.
 * --tint and --tint-2 are the colour of the workbook, --stripe the line under the
 * page you are on. --rule is the lines of the grid, --cut the edge of the
 * column that stays. --pick is a selected cell, --point a row under the
 * pointer. --sort, --group, --match and --hide are a setting that is on, and
 * the -soft ones tint the columns it reads.
 */
const look = [
  "[font-family:-apple-system,system-ui,'Segoe_UI',Roboto,sans-serif] [--radius:6px] [--card-radius:6px]",
  "[--page:#ffffff] [--canvas:#f6f8fc] [--surface:#ffffff] [--field:#ffffff] [--fill:#f2f2f2] [--hover:#f0f1f3] [--raised:#ffffff]",
  "[--line:#e2e4e8] [--line-soft:#eceef1] [--line-strong:#d3d6db] [--line-field:#dcdee3] [--edge:#878d97] [--switch-off:#8b919b]",
  "[--ink:#1d1f25] [--ink-2:#616670] [--ink-3:#6a707a] [--danger:#dc043b] [--danger-ink:#c4043a] [--danger-fill:#c9043a]",
  "[--brand:#166ee1] [--brand-ink:#ffffff] [--focus:#166ee1] [--press:#0d5bc2]",
  "[--elev-raised:0_0_0_1px_rgb(0_0_0/0.1),0_1px_2px_rgb(0_0_0/0.08)]",
  "[--elev-card:0_0_1px_rgb(0_0_0/0.32),0_0_2px_rgb(0_0_0/0.08),0_1px_3px_rgb(0_0_0/0.08)]",
  "[--elev-pop:0_0_1px_rgb(0_0_0/0.24),0_0_2px_rgb(0_0_0/0.16),0_3px_4px_rgb(0_0_0/0.06),0_6px_8px_rgb(0_0_0/0.06),0_12px_16px_rgb(0_0_0/0.08),0_18px_32px_rgb(0_0_0/0.06)] [--overlay:rgb(0_0_0/0.25)]",
  "[--tint:#ffece3] [--tint-2:#ffe0cc] [--tint-ink:#5f4a3f] [--stripe:#aa2d00] [--rule:#dde1e3] [--cut:#c4c7cc] [--pick:#f1f6ff] [--point:#f8f8f8] [--link:#e9eef9] [--caps:#6a707a]",
  "[--sort:#ffe0cc] [--group:#e0dafd] [--match:#cff5d1] [--hide:#c4ecff] [--sort-soft:#fff2ea] [--group-soft:#f2f0fe] [--match-soft:#e9fbeb] [--on-ink:#1d1f25] [--hit:#fff1c2] [--hit-now:#ffd66b]",
  "dark:[--page:#15171b] dark:[--canvas:#0f1114] dark:[--surface:#1d2025] dark:[--field:#191b20] dark:[--fill:#272a31] dark:[--hover:#2a2e35] dark:[--raised:#24272d]",
  "dark:[--line:#2b2f36] dark:[--line-soft:#23262c] dark:[--line-strong:#3a3f48] dark:[--line-field:#383d46] dark:[--edge:#7b828e] dark:[--switch-off:#6d7480]",
  "dark:[--ink:#e9ebef] dark:[--ink-2:#a5abb6] dark:[--ink-3:#939aa6] dark:[--danger:#ff5c7c] dark:[--danger-ink:#ff8099] dark:[--danger-fill:#c9043a]",
  "dark:[--brand:#1f73e6] dark:[--brand-ink:#ffffff] dark:[--focus:#5b9bf5] dark:[--press:#3a86ee]",
  "dark:[--elev-raised:0_0_0_1px_rgb(255_255_255/0.12)] dark:[--elev-card:0_0_0_1px_rgb(255_255_255/0.1),0_1px_3px_rgb(0_0_0/0.4)]",
  "dark:[--elev-pop:0_0_0_1px_#343942,0_16px_40px_rgb(0_0_0/0.6)] dark:[--overlay:rgb(0_0_0/0.55)]",
  "dark:[--tint:#33211a] dark:[--tint-2:#54301f] dark:[--tint-ink:#d9bdae] dark:[--stripe:#ff8a5c] dark:[--rule:#2b2f36] dark:[--cut:#474d57] dark:[--pick:#1b2a43] dark:[--point:#1b1e23] dark:[--link:#2a3243] dark:[--caps:#939aa6]",
  "dark:[--sort:#5a3522] dark:[--group:#3b3466] dark:[--match:#1f4a2a] dark:[--hide:#173f55] dark:[--sort-soft:#2a1e18] dark:[--group-soft:#211e33] dark:[--match-soft:#17271b] dark:[--on-ink:#f1f2f5] dark:[--hit:#4a3d12] dark:[--hit-now:#7a5d0e]",
  "[--hue-blue:#d1e2ff] [--hue-blue-ink:#1d1f25] [--hue-cyan:#c4ecff] [--hue-cyan-ink:#1d1f25] [--hue-teal:#c1f5f0] [--hue-teal-ink:#1d1f25] [--hue-green:#cff5d1] [--hue-green-ink:#1d1f25]",
  "[--hue-yellow:#ffeab6] [--hue-yellow-ink:#1d1f25] [--hue-orange:#ffe0cc] [--hue-orange-ink:#1d1f25] [--hue-red:#ffd4e0] [--hue-red-ink:#1d1f25] [--hue-pink:#fad2fc] [--hue-pink-ink:#1d1f25]",
  "[--hue-purple:#e0dafd] [--hue-purple-ink:#1d1f25] [--hue-gray:#e5e9f0] [--hue-gray-ink:#1d1f25] [--hue-deep-blue:#166ee1] [--hue-deep-cyan:#0b76b7] [--hue-deep-teal:#0a7a70] [--hue-deep-green:#048a0e]",
  "[--hue-deep-yellow:#a06300] [--hue-deep-orange:#c93f00] [--hue-deep-red:#dc043b] [--hue-deep-pink:#b1249c] [--hue-deep-purple:#7c37ef] [--hue-deep-gray:#616670] [--tick:#048a0e] [--gallery:#7c37ef]",
  "[--nobody:#616670] [--gold:#e8a200] [--was:#ffd4e0] [--change-ink:#1d1f25] [--now:#cff5d1]",
  "dark:[--tick:#5fc46a] dark:[--gallery:#b08bff]",
]

/** The colours of the options, the same in light and dark. Every one is readable with its own ink. */
const TONES = {
  blue: "bg-(--hue-blue) text-(--hue-blue-ink)",
  cyan: "bg-(--hue-cyan) text-(--hue-cyan-ink)",
  teal: "bg-(--hue-teal) text-(--hue-teal-ink)",
  green: "bg-(--hue-green) text-(--hue-green-ink)",
  yellow: "bg-(--hue-yellow) text-(--hue-yellow-ink)",
  orange: "bg-(--hue-orange) text-(--hue-orange-ink)",
  red: "bg-(--hue-red) text-(--hue-red-ink)",
  pink: "bg-(--hue-pink) text-(--hue-pink-ink)",
  purple: "bg-(--hue-purple) text-(--hue-purple-ink)",
  gray: "bg-(--hue-gray) text-(--hue-gray-ink)",
  "deep-blue": "bg-(--hue-deep-blue) text-white",
  "deep-cyan": "bg-(--hue-deep-cyan) text-white",
  "deep-teal": "bg-(--hue-deep-teal) text-white",
  "deep-green": "bg-(--hue-deep-green) text-white",
  "deep-yellow": "bg-(--hue-deep-yellow) text-white",
  "deep-orange": "bg-(--hue-deep-orange) text-white",
  "deep-red": "bg-(--hue-deep-red) text-white",
  "deep-pink": "bg-(--hue-deep-pink) text-white",
  "deep-purple": "bg-(--hue-deep-purple) text-white",
  "deep-gray": "bg-(--hue-deep-gray) text-white",
} as const
const TONE_NAMES = Object.keys(TONES) as TableTone[]

/** A setting of the view that is on, in the colour of its columns. */
const ON = {
  hide: "bg-(--hide) text-(--on-ink) hover:bg-(--hide)",
  filter: "bg-(--match) text-(--on-ink) hover:bg-(--match)",
  group: "bg-(--group) text-(--on-ink) hover:bg-(--group)",
  sort: "bg-(--sort) text-(--on-ink) hover:bg-(--sort)",
}

const pop = cn(look, "rounded-[6px] border-0 bg-surface p-0 text-[13px] text-ink shadow-(--elev-pop)")
const menu = cn(
  look,
  "min-w-[230px] rounded-[6px] border-0 bg-surface p-2 text-[13px] shadow-(--elev-pop) [&_[role^=menuitem]]:min-h-[34px] [&_[role^=menuitem]]:rounded-[3px] [&_[role^=menuitem]]:text-[13px] max-sm:[&_[role^=menuitem]]:min-h-10"
)
const iconButton =
  "relative inline-flex size-[26px] shrink-0 items-center justify-center rounded-[3px] text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink focus-ring disabled:pointer-events-none disabled:opacity-40 max-sm:size-10"
const softButton =
  "inline-flex h-[26px] shrink-0 items-center justify-center gap-1.5 rounded-[3px] bg-fill px-2 text-[12px] font-medium text-ink hover:bg-raised hover:shadow-(--elev-raised) focus-ring disabled:pointer-events-none disabled:opacity-50 max-sm:h-10 max-sm:px-3"
const outlineButton =
  "inline-flex h-[30px] shrink-0 items-center gap-1.5 rounded-[6px] bg-surface px-2.5 text-[13px] text-ink shadow-(--elev-card) hover:bg-hover focus-ring disabled:pointer-events-none disabled:opacity-50 max-sm:h-10 max-sm:px-3.5"
const solidButton =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-[6px] bg-brand px-3 text-[13px] font-medium text-brand-ink hover:bg-(--press) focus-ring disabled:pointer-events-none disabled:opacity-50 max-sm:h-10 max-sm:px-4"
const plainButton = "inline-flex h-8 shrink-0 items-center justify-center rounded-[6px] px-3 text-[13px] font-medium text-ink hover:bg-hover focus-ring max-sm:h-10 max-sm:px-4"
const input =
  "h-8 w-full min-w-0 rounded-[6px] bg-field px-2 text-[13px] text-ink shadow-[inset_0_0_0_1px_var(--line-field)] focus-ring-inset placeholder:text-ink-3 max-sm:h-10 max-sm:text-[16px]"
const selectBox = "h-8 gap-1 rounded-[3px] border-0 bg-field ps-2 pe-1.5 text-[13px] shadow-[inset_0_0_0_1px_var(--line-field)] max-sm:h-10 md:text-[13px]"

type TableTone = keyof typeof TONES
type TableFieldType =
  | "text"
  | "longText"
  | "attachment"
  | "checkbox"
  | "multiSelect"
  | "select"
  | "person"
  | "date"
  | "url"
  | "number"
  | "currency"
  | "percent"
  | "rating"
  | "link"

type TableOption = { id: string; name: string; tone: TableTone }
type TableField = {
  id: string
  name: string
  type: TableFieldType
  description?: string
  /** For select and multiSelect. */
  options?: TableOption[]
  /** For currency. "$" when left out. */
  symbol?: string
  /** For number, currency and percent. */
  decimals?: number
  /** For rating. 5 when left out. */
  max?: number
  /** For date: 3/4/2026, 4/3/2026, 2026-03-04 or Mar 4, 2026. */
  dateFormat?: "us" | "eu" | "iso" | "long"
  /** For link: the id of the table it points at. */
  table?: string
  /** For link: the field in that table that points back, kept in step with this one. */
  back?: string
}

type TableFile = { id: string; name: string; type?: string; url?: string }
/** A select holds the id of its option, a date yyyy-mm-dd, a person and a link a list of ids. A percent of 40 is 40. */
type TableValue = string | number | boolean | string[] | TableFile[] | null
type TableValues = Record<string, TableValue | undefined>
type TableComment = { id: string; who: string; at: string; text: string }
/** One line of the history of a record. */
type TableChange = { id: string; who: string; at: string; field?: string; before?: string; after?: string }
type TableRecord = { id: string; values: TableValues; comments?: TableComment[]; history?: TableChange[] }

type TableOperator =
  | "contains"
  | "lacks"
  | "is"
  | "isNot"
  | "more"
  | "less"
  | "atLeast"
  | "atMost"
  | "anyOf"
  | "allOf"
  | "noneOf"
  | "before"
  | "after"
  | "onBefore"
  | "onAfter"
  | "empty"
  | "filled"
type TableFilter = { id: string; field: string; is: TableOperator; value?: string | string[] }
type TableSort = { field: string; down?: boolean }
type TableSummary =
  | "empty"
  | "filled"
  | "unique"
  | "percentFilled"
  | "sum"
  | "average"
  | "median"
  | "min"
  | "max"
  | "range"
  | "earliest"
  | "latest"
  | "checked"
  | "unchecked"
  | "percentChecked"
type TableRowHeight = "short" | "medium" | "tall" | "extra"

type TableView = {
  id: string
  name: string
  kind: "grid" | "kanban" | "gallery"
  starred?: boolean
  /** Ids of the fields it does not show. */
  hidden?: string[]
  /** The order of the fields. The first field of the table always comes first. */
  order?: string[]
  widths?: Record<string, number>
  filters?: TableFilter[]
  /** Whether a record has to pass every filter or one of them. */
  join?: "and" | "or"
  sorts?: TableSort[]
  /** Up to three. */
  groups?: TableSort[]
  rowHeight?: TableRowHeight
  /** Long names of fields take more than one line. */
  wrapNames?: boolean
  /** A select field whose colour marks each record. */
  colorBy?: string
  summaries?: Record<string, TableSummary>
  /** The select field a kanban puts its stacks by. */
  stackBy?: string
  /** The attachment field on top of a card. */
  cover?: string
}

type WorkbookTable = {
  id: string
  name: string
  /** What one record is called: "piece". "record" when left out. */
  item?: string
  /** What several are called: "pieces". */
  items?: string
  /** The first one names the record. */
  fields: TableField[]
  records: TableRecord[]
  views: TableView[]
}

type TablePerson = { id: string; name: string; email?: string; /** Behind the initials, dark enough for white. */ color?: string }
type TableNote = { id: string; who: string; text: string; at: string; unread?: boolean; table?: string; record?: string }
type TableLink = { label: string; href: string }

type TablePatch = { id: string; values: TableValues }
/** Where a new record goes: before this one, or at the end. */
type TablePlace = { before: string | null }
type Maybe<T> = T | { error: string } | void | undefined | null
type Answer<T> = Maybe<T> | Promise<Maybe<T>>

type ApricotTablePanel = "hide" | "filter" | "group" | "sort" | "color" | "height" | "addField" | "newView" | "find" | "changes" | "shortcuts" | "share" | "shareView"

type ApricotTableScreenProps = {
  /** Every table of the workbook, with its fields, records and views. */
  tables?: WorkbookTable[]
  people?: TablePerson[]
  /** The id of the person who is signed in. */
  me?: string
  workbookName?: string
  appName?: string
  logo?: React.ReactNode
  homeHref?: string
  /** The pages of the workbook beside this one. */
  sections?: (TableLink & { current?: boolean })[]
  /** A line about the plan, such as "Trial: 9 days left". */
  plan?: TableLink
  /** A page made from this workbook, such as the app your team uses. */
  launch?: TableLink
  accountLinks?: TableLink[]
  notes?: TableNote[]
  /** The day it is, as yyyy-mm-dd. Without it the screen reads the clock of the browser. */
  today?: string
  defaultTable?: string
  /** The id of the view it opens on. */
  defaultView?: string
  /** The id of the record that is open. */
  defaultRecord?: string
  defaultPanel?: ApricotTablePanel
  /** The cells that are selected at the start, by record and field. */
  defaultCells?: { from: { record: string; field: string }; to?: { record: string; field: string } }
  loading?: boolean
  /** Says what went wrong, in place of the table. */
  error?: string
  onRetry?: () => void
  onNavigate?: (href: string) => void
  /** Draws a file. Without it the screen shows its picture, or the end of its name. */
  renderFile?: (file: TableFile) => React.ReactNode
  /** The address of a view or a record, for the buttons that copy a link. */
  hrefFor?: (at: { table: string; view: string; record?: string }) => string
  /*
   * Everything below saves. Each may be async, and fails by throwing or by
   * answering { error }, and the screen puts back what it showed. A control
   * with no callback is not drawn.
   */
  onUpdateRecords?: (table: string, patches: TablePatch[]) => SaveAnswer
  /** May answer the saved records in the same order, so your own ids are used. */
  onCreateRecords?: (table: string, records: TableRecord[], place: TablePlace) => Answer<TableRecord[]>
  onDeleteRecords?: (table: string, ids: string[]) => SaveAnswer
  /** Every id of the table in its new order. */
  onMoveRecords?: (table: string, ids: string[]) => SaveAnswer
  onFieldsChange?: (table: string, fields: TableField[]) => SaveAnswer
  /** Without it a view still changes on the screen, for this visit. */
  onViewsChange?: (table: string, views: TableView[]) => SaveAnswer
  onCreateTable?: (table: WorkbookTable) => SaveAnswer
  onRenameTable?: (table: string, name: string) => SaveAnswer
  onDeleteTable?: (table: string) => SaveAnswer
  onRenameWorkbook?: (name: string) => SaveAnswer
  /** May answer the saved comment. */
  onComment?: (table: string, record: string, comment: TableComment) => Answer<TableComment>
  onDeleteComment?: (table: string, record: string, comment: string) => SaveAnswer
  /** Stores the files and answers what to keep in the cell. */
  onAttach?: (files: File[]) => Answer<TableFile[]>
  onInvite?: (email: string) => SaveAnswer
  onReadNotes?: () => SaveAnswer
  onSignOut?: () => void
  className?: string
}

type Panel = ApricotTablePanel | null
type Place = { table: string; record: string }
/** What the app lets people do here. A control with no callback behind it is not drawn. */
type Can = Record<"edit" | "add" | "remove" | "move" | "fields" | "tables" | "renameTable" | "dropTable" | "comment" | "uncomment" | "attach" | "views", boolean>

/** The words of comments that were not sent, one text a record. */
class Unsent {
  private words = new Map<string, string>()
  private listeners = new Set<() => void>()
  read = (key: string) => this.words.get(key) ?? ""
  write = (key: string, words: string) => {
    this.words.set(key, words)
    this.listeners.forEach((listener) => listener())
  }
  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => void this.listeners.delete(listener)
  }
}

/** What every part of the screen needs. */
type Kit = {
  store: WorkbookStore
  unsent: Unsent
  tables: WorkbookTable[]
  log: Record<string, TableChange[]>
  people: TablePerson[]
  peopleById: Map<string, TablePerson>
  me: string
  today: string
  now: number | null
  can: Can
  phone: boolean
  renderFile?: (file: TableFile) => React.ReactNode
  linkTo?: (record?: Place) => string
  openRecord: (at: Place | null) => void
  attach: (files: File[]) => Promise<TableFile[]>
  comment: (at: Place, text: string) => Promise<boolean>
  uncomment: (at: Place, comment: TableComment) => void
}
const KitContext = React.createContext<Kit | null>(null)
const useKit = () => React.useContext(KitContext)!

const NO_TABLES: WorkbookTable[] = []
const NO_PEOPLE: TablePerson[] = []
const HEIGHTS: Record<TableRowHeight, number> = { short: 32, medium: 56, tall: 88, extra: 128 }
const VIEW_KINDS = {
  grid: { label: "Grid", icon: TableIcon, color: "text-brand dark:text-focus" },
  kanban: { label: "Kanban", icon: KanbanIcon, color: "text-(--tick)" },
  gallery: { label: "Gallery", icon: GridIcon, color: "text-(--gallery)" },
}

function ApricotTableScreen({
  tables = NO_TABLES,
  people = NO_PEOPLE,
  me = "",
  workbookName = "Untitled workbook",
  appName = "Plain",
  logo,
  homeHref = "#",
  sections = [],
  plan,
  launch,
  accountLinks = [],
  notes = [],
  today: fixedDay,
  defaultTable,
  defaultView,
  defaultRecord,
  defaultPanel,
  defaultCells,
  loading = false,
  error,
  onRetry,
  onNavigate,
  renderFile,
  hrefFor,
  onUpdateRecords,
  onCreateRecords,
  onDeleteRecords,
  onMoveRecords,
  onFieldsChange,
  onViewsChange,
  onCreateTable,
  onRenameTable,
  onDeleteTable,
  onRenameWorkbook,
  onComment,
  onDeleteComment,
  onAttach,
  onInvite,
  onReadNotes,
  onSignOut,
  className,
}: ApricotTableScreenProps) {
  const [store] = React.useState(() => new WorkbookStore(tables))
  const [unsent] = React.useState(() => new Unsent())
  const data = React.useSyncExternalStore(store.subscribe, store.read, store.read)
  const phone = useMedia("(max-width: 639px)")
  const browserDay = React.useSyncExternalStore(never, () => localDay(), () => "2026-01-01")
  const minute = React.useSyncExternalStore<number | null>(never, () => Math.floor(Date.now() / 60000) * 60000, () => null)
  const today = fixedDay ?? browserDay
  const now = fixedDay ? Date.parse(`${fixedDay}T12:00:00`) : minute

  const save = useLatest((step: Step): Promise<Attempt<unknown>> => {
    const run = (call: () => unknown) => attempt(async () => call(), FALLBACK) as Promise<Attempt<unknown>>
    switch (step.kind) {
      case "cells": {
        const patches = new Map<string, TableValues>()
        for (const cell of step.cells) patches.set(cell.record, { ...patches.get(cell.record), [cell.field]: cell.after })
        return run(() => onUpdateRecords?.(step.table, [...patches].map(([id, values]) => ({ id, values }))))
      }
      case "add":
        return (async () => {
          const saved: (TableRecord | undefined)[] = []
          for (let from = 0; from < step.records.length; ) {
            const before = step.before?.[from] ?? null
            let to = from + 1
            while (to < step.records.length && (step.before?.[to] ?? null) === before) to++
            const [first, last] = [from, to]
            const answer = await run(() => onCreateRecords?.(step.table, step.records.slice(first, last), { before }))
            if (!answer.ok) {
              /* All of them or none: the ones that were made already go again. */
              if (first && onDeleteRecords) await run(() => onDeleteRecords(step.table, step.records.slice(0, first).map((r, n) => saved[n]?.id ?? r.id)))
              return answer
            }
            for (let n = from; n < to; n++) saved[n] = Array.isArray(answer.value) ? answer.value[n - from] : undefined
            from = to
          }
          return { ok: true, value: saved }
        })()
      case "drop":
        return run(() => onDeleteRecords?.(step.table, step.records.map((r) => r.id)))
      case "order":
        return run(() => onMoveRecords?.(step.table, step.after))
      case "fields":
        return run(() => onFieldsChange?.(step.table, step.after))
      case "views":
        return run(() => onViewsChange?.(step.table, step.after))
      case "addTable":
        return run(() => onCreateTable?.(step.table))
      case "dropTable":
        return run(() => onDeleteTable?.(step.table.id))
      case "rename":
        return run(() => onRenameTable?.(step.table, step.after))
    }
  })
  const peopleById = React.useMemo(() => new Map(people.map((p) => [p.id, p])), [people])
  React.useEffect(() => store.listen(save, me, peopleById, fixedDay), [store, save, me, peopleById, fixedDay])
  React.useEffect(() => store.receive(tables), [store, tables])

  const [tableId, setTableId] = React.useState(() => defaultTable ?? tables.find((t) => t.views.some((v) => v.id === defaultView))?.id ?? tables[0]?.id ?? "")
  const [viewIds, setViewIds] = React.useState<Record<string, string>>(() => (defaultView ? { [tableId]: defaultView } : {}))
  const [open, setOpen] = React.useState<Place | null>(() => (defaultRecord ? { table: tableId, record: defaultRecord } : null))
  const [panel, setPanel] = React.useState<Panel>(defaultPanel ?? null)
  const [sidebar, setSidebar] = React.useState(true)
  const [viewSheet, setViewSheet] = React.useState(false)
  const [held, setHeld] = React.useState<Held>({})
  const [closed, setClosed] = React.useState<ReadonlySet<string>>(() => new Set())
  const [find, setFind] = React.useState({ text: defaultPanel === "find" ? "glaze" : "", at: 0 })
  const [name, setName] = React.useState(workbookName)
  const [dropping, setDropping] = React.useState<WorkbookTable | null>(null)

  const table = data.tables.find((t) => t.id === tableId) ?? data.tables.at(0)
  const view = table?.views.find((v) => v.id === viewIds[table.id]) ?? table?.views.at(0)
  const can: Can = {
    edit: !!onUpdateRecords,
    add: !!onCreateRecords,
    remove: !!onDeleteRecords,
    move: !!onMoveRecords,
    fields: !!onFieldsChange,
    tables: !!onCreateTable,
    renameTable: !!onRenameTable,
    dropTable: !!onDeleteTable,
    comment: !!onComment,
    uncomment: !!onDeleteComment,
    attach: !!onAttach,
    views: !!onViewsChange,
  }

  const lookup = React.useMemo(() => (table ? lookupOf(table, data.tables, peopleById) : { people: peopleById, names: {} }), [table, data.tables, peopleById])
  const rowHeight = view?.rowHeight && view.rowHeight !== "short" ? HEIGHTS[view.rowHeight] : phone ? 40 : HEIGHTS.short
  const shown = React.useMemo(() => (table && view ? arrange(table, view, lookup, today, held, closed, rowHeight, can.add) : null), [table, view, lookup, today, held, closed, rowHeight, can.add])
  const fields = React.useMemo(() => (table && view ? viewFields(table, view).filter((f, n) => !n || !view.hidden?.includes(f.id)) : []), [table, view])

  const word = find.text.trim().toLowerCase()
  const finding = panel === "find"
  const hits = React.useMemo(() => {
    if (!finding || !word || !shown) return []
    return shown.records.flatMap((record) => fields.filter((f) => cellText(record.values[f.id], f, lookup).toLowerCase().includes(word)).map((f) => ({ record: record.id, field: f.id })))
  }, [finding, word, shown, fields, lookup])

  const changeView = useLatest((patch: Partial<TableView>, label: string = "Change the view", merge?: string) => {
    if (!table || !view) return
    setHeld({})
    const after = table.views.map((v) => (v.id === view.id ? { ...v, ...patch } : v))
    store.run(label, [{ kind: "views", table: table.id, before: table.views, after }], merge && `${view.id}:${merge}`)
  })
  const setViews = (label: string, after: TableView[]) => table && store.run(label, [{ kind: "views", table: table.id, before: table.views, after }])
  const openView = (id: string) => {
    if (!table) return
    setViewIds((all) => ({ ...all, [table.id]: id }))
    setHeld({})
    setViewSheet(false)
    setPanel(null)
  }
  const openTable = (id: string) => {
    setTableId(id)
    setHeld({})
    setPanel(null)
  }
  const createView = (kind: TableView["kind"], title: string) => {
    if (!table) return
    const made: TableView = {
      id: newId("view"),
      name: title,
      kind,
      ...(kind === "kanban" && { stackBy: table.fields.find((f) => f.type === "select")?.id }),
      ...(kind !== "grid" && { cover: table.fields.find((f) => f.type === "attachment")?.id }),
    }
    setViews(`Create ${title}`, [...table.views, made])
    openView(made.id)
  }
  const createTable = () => {
    const made: WorkbookTable = {
      id: newId("table"),
      name: nextName("Table", data.tables.map((t) => t.name)),
      fields: [
        { id: newId("field"), name: "Name", type: "text" },
        { id: newId("field"), name: "Notes", type: "longText" },
        { id: newId("field"), name: "Assignee", type: "person" },
        { id: newId("field"), name: "Status", type: "select", options: ["Todo", "In progress", "Done"].map((label, n) => ({ id: newId("option"), name: label, tone: (["red", "yellow", "green"] as const)[n] })) },
      ],
      records: Array.from({ length: 3 }, () => ({ id: newId("record"), values: {} })),
      views: [{ id: newId("view"), name: "Grid view", kind: "grid" }],
    }
    store.run(`Create ${made.name}`, [{ kind: "addTable", table: made, at: data.tables.length }])
    openTable(made.id)
  }

  const undo = () => {
    setHeld({})
    const move = store.undo()
    toast(move ? `Undid: ${move.label}` : "Nothing to undo", { id: "apricot-undo", action: undefined })
  }
  const redo = () => {
    setHeld({})
    const move = store.redo()
    toast(move ? `Did again: ${move.label}` : "Nothing to do again", { id: "apricot-undo", action: undefined })
  }

  const attach = useLatest(async (files: File[]): Promise<TableFile[]> => {
    if (!onAttach || !files.length) return []
    const answer = await attempt(() => onAttach(files), "Those files did not upload. Try again.")
    if (!answer.ok) toast.error(answer.message)
    return answer.ok && Array.isArray(answer.value) ? answer.value : []
  })
  const comment = useLatest(async (at: Place, text: string) => {
    const made: TableComment = { id: newId("comment"), who: me, at: fixedDay ? `${fixedDay}T12:00:00` : new Date().toISOString(), text }
    store.patch(at.table, at.record, (r) => ({ ...r, comments: [...(r.comments ?? []), made] }))
    const answer = await attempt(() => onComment?.(at.table, store.serverId(at.record), made), "That comment was not sent. Try again.")
    const saved = answer.ok ? answer.value : null
    store.patch(at.table, at.record, (r) => ({
      ...r,
      comments: r.comments?.flatMap((c) => (c.id !== made.id ? [c] : !answer.ok ? [] : [saved && typeof saved === "object" && "id" in saved ? saved : c])),
    }))
    if (!answer.ok) toast.error(answer.message)
    return answer.ok
  })
  const uncomment = useLatest(async (at: Place, gone: TableComment) => {
    store.patch(at.table, at.record, (r) => ({ ...r, comments: r.comments?.filter((c) => c.id !== gone.id) }))
    const answer = await attempt(() => onDeleteComment?.(at.table, store.serverId(at.record), gone.id), "That comment is still there. Try again.")
    if (answer.ok) return
    store.patch(at.table, at.record, (r) => ({ ...r, comments: [...(r.comments ?? []), gone].sort((a, b) => (a.at < b.at ? -1 : 1)) }))
    toast.error(answer.message)
  })

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (event.defaultPrevented || target.closest("input,textarea,[contenteditable=true]")) return
      const command = event.metaKey || event.ctrlKey
      const key = event.key.toLowerCase()
      if (command && !event.altKey && (key === "z" || key === "y")) {
        event.preventDefault()
        if (key === "y" || event.shiftKey) redo()
        else undo()
      } else if (command && key === "f" && !open) {
        event.preventDefault()
        setPanel("find")
      } else if (event.key === "?" && !command && !target.closest("[role=menu],[role=dialog]")) {
        event.preventDefault()
        setPanel("shortcuts")
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  const linkTo = hrefFor && table && view ? (record?: Place) => hrefFor({ table: record?.table ?? table.id, view: view.id, record: record && store.serverId(record.record) }) : undefined
  const kit: Kit = { store, unsent, tables: data.tables, log: data.log, people, peopleById, me, today, now, can, phone, renderFile, linkTo, openRecord: setOpen, attach, comment, uncomment }
  const togglePanel = (which: ApricotTablePanel) => (on: boolean) => setPanel(on ? which : null)
  const openTableOf = open && data.tables.find((t) => t.id === open.table)

  const account: AccountProps = {
    notes,
    accountLinks,
    onNavigate,
    onReadNotes,
    onSignOut,
    onOpenNote: (note) => note.table && note.record && setOpen({ table: note.table, record: note.record }),
    onHelp: () => setPanel("shortcuts"),
  }

  const download = () => table && view && shown && downloadCsv(`${table.name}, ${view.name}.csv`, fields, shown.records, lookup)
  const failed = error !== undefined
  const ready = !loading && !failed
  return (
    <KitContext value={kit}>
      <TooltipProvider>
        <div data-density="compact" className={cn(look, "relative flex h-svh w-full overflow-hidden bg-page text-[13px] leading-[18px] text-ink antialiased", className)}>
          <h1 className="sr-only">
            {table && view ? `${name}, ${table.name}, ${view.name}` : name}
          </h1>
          <Rail
            appName={appName}
            logo={logo}
            homeHref={homeHref}
            {...account}
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar
              name={name}
              sections={sections}
              plan={plan}
              launch={launch}
              onNavigate={onNavigate}
              onRename={
                onRenameWorkbook &&
                (async (next) => {
                  setName(next)
                  const answer = await attempt(() => onRenameWorkbook(next), FALLBACK)
                  if (answer.ok) return
                  setName(name)
                  toast.error(answer.message)
                })
              }
              saving={data.waiting > 0}
              saved={data.saved}
              changes={{ past: data.past, future: data.future, undo, redo, open: panel === "changes", onOpenChange: togglePanel("changes") }}
              share={{ onInvite, open: panel === "share", onOpenChange: togglePanel("share") }}
              account={account}
            />
            {ready && table && view && shown ? (
              <>
                <TableTabs
                  table={table}
                  onOpen={openTable}
                  onCreate={createTable}
                  onDelete={() => setDropping(table)}
                  onUndo={undo}
                  onRedo={redo}
                  onShortcuts={() => setPanel("shortcuts")}
                  onDownload={download}
                />
                <ViewBar
                  table={table}
                  view={view}
                  lookup={lookup}
                  sidebar={sidebar}
                  onSidebar={() => (phone ? setViewSheet(true) : setSidebar((on) => !on))}
                  change={changeView}
                  setViews={setViews}
                  panel={panel}
                  togglePanel={togglePanel}
                  onCollapse={(all) => setClosed(all ? new Set(shown.groups) : new Set())}
                  find={find}
                  hits={hits.length}
                  onFind={setFind}
                  onDownload={download}
                />
                <div className="flex min-h-0 flex-1">
                  {sidebar && !phone && (
                    <nav aria-label="Views" className="flex w-[280px] shrink-0 flex-col overflow-y-auto border-e border-line px-2 pt-[9px] pb-4 max-lg:w-[220px]">
                      <ViewList table={table} view={view} onOpen={openView} onCreate={createView} setViews={setViews} creating={panel === "newView"} onCreating={togglePanel("newView")} />
                    </nav>
                  )}
                  <main className="relative min-w-0 flex-1">
                    {view.kind === "grid" ? (
                      <Grid
                        key={view.id}
                        table={table}
                        view={view}
                        fields={fields}
                        shown={shown}
                        lookup={lookup}
                        rowHeight={rowHeight}
                        change={changeView}
                        held={held}
                        setHeld={setHeld}
                        onToggleGroup={(key) => setClosed((all) => withToggled(all, key))}
                        hits={hits}
                        hit={hits.length ? hits[find.at % hits.length] : null}
                        start={defaultCells}
                        adding={panel === "addField"}
                        onAdding={togglePanel("addField")}
                      />
                    ) : view.kind === "kanban" ? (
                      <Kanban key={view.id} table={table} view={view} fields={fields} records={shown.records} lookup={lookup} change={changeView} />
                    ) : (
                      <Gallery key={view.id} table={table} view={view} fields={fields} records={shown.records} lookup={lookup} />
                    )}
                    {shown.filtered > 0 && !shown.records.length && (
                      <Nothing title={`No ${itemsWord(table)} match`} text={`${plural(shown.filtered, `${itemWord(table)} is`, `${itemsWord(table)} are`)} hidden by the filters of this view.`}>
                        <button type="button" className={outlineButton} onClick={() => changeView({ filters: [] }, "Clear the filters")}>
                          Clear the filters
                        </button>
                      </Nothing>
                    )}
                    {!table.records.length && (
                      <Nothing title={`No ${itemsWord(table)} yet`} text={can.add ? "Add the first one with the plus, or paste rows from a spreadsheet." : "They show up here once somebody adds them."} />
                    )}
                  </main>
                </div>
              </>
            ) : loading ? (
              <Loading sidebar={!phone} />
            ) : (
              <main className="relative flex flex-1 items-center justify-center bg-canvas p-6">
                {failed ? (
                  <div role="alert" className="flex max-w-[340px] flex-col items-center gap-1 text-center">
                    <TriangleAlertIcon size={24} play="none" className="mb-2 text-ink-2" />
                    <h2 className="text-[17px] font-medium">This workbook did not open</h2>
                    <p className="text-pretty text-ink-2">{error}</p>
                    {onRetry && (
                      <button type="button" className={cn(solidButton, "mt-3")} onClick={onRetry}>
                        Try again
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex max-w-[340px] flex-col items-center gap-1 text-center">
                    <TableIcon size={24} play="none" className="mb-2 text-ink-2" />
                    <h2 className="text-[17px] font-medium">Start with a table</h2>
                    <p className="text-pretty text-ink-2">A table holds one kind of thing, such as orders, people or ideas. Its fields say what you keep about each one.</p>
                    {can.tables && (
                      <button type="button" className={cn(solidButton, "mt-3")} onClick={createTable}>
                        <PlusIcon play="none" /> Create a table
                      </button>
                    )}
                  </div>
                )}
              </main>
            )}
          </div>
          {phone && table && view && (
            <Sheet open={viewSheet} onOpenChange={setViewSheet}>
              <SheetContent side="bottom" data-density="compact" closeLabel="Close the views" className={cn(look, "max-h-[80svh] gap-3 rounded-t-[14px] border-0 px-4 pt-5")}>
                <SheetTitle className="text-[17px] font-semibold">Views of {table.name}</SheetTitle>
                <SheetDescription className="sr-only">Pick a view, or make a new one.</SheetDescription>
                <ViewList table={table} view={view} onOpen={openView} onCreate={createView} setViews={setViews} creating={panel === "newView"} onCreating={togglePanel("newView")} />
              </SheetContent>
            </Sheet>
          )}
          {openTableOf && open && (
            <RecordWindow key={openTableOf.id} table={openTableOf} id={open.record} order={shown && openTableOf.id === table?.id ? shown.records : []} onOpen={(id) => setOpen({ table: openTableOf.id, record: id })} onClose={() => setOpen(null)} />
          )}
          <Shortcuts open={panel === "shortcuts"} onOpenChange={togglePanel("shortcuts")} />
          <AlertDialog open={!!dropping} onOpenChange={(on) => !on && setDropping(null)}>
            <AlertDialogContent data-density="compact" className={cn(look, "border-0 bg-surface")}>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {dropping?.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  Its {plural(dropping?.records.length ?? 0, "record", "records")} and {plural(dropping?.views.length ?? 0, "view", "views")} go with it. You can undo this while the page is open.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    if (dropping) store.run(`Delete ${dropping.name}`, [{ kind: "dropTable", table: dropping, at: data.tables.indexOf(dropping) }])
                    setDropping(null)
                  }}
                >
                  Delete the table
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </TooltipProvider>
    </KitContext>
  )
}

/* The frame: the rail, the bar of the workbook and the tabs of its tables */

function Tip({ label, shortcut, side, children }: { label: string; shortcut?: string; side?: "top" | "right" | "bottom" | "left"; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} shortcut={shortcut} data-density="compact" className={cn(look, "rounded-[4px] px-2 py-1 text-[12px]")}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function Face({ person, size = 26 }: { person?: TablePerson; size?: number }) {
  return (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-full bg-(--nobody) font-medium text-white" style={{ width: size, height: size, fontSize: size * 0.42, background: person?.color }}>
      {initials(person?.name ?? "?").slice(0, size < 22 ? 1 : 2)}
    </span>
  )
}

/** A stack of sheets with one corner folded. Not the mark of any product. */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-6">
      <path d="M4 8.5 12 4l8 4.5-8 4.5z" fill="currentColor" />
      <path d="M4 12.6v3L12 20v-3z M20 12.6v3L12 20v-3z" fill="currentColor" opacity=".55" />
    </svg>
  )
}

type AccountProps = {
  notes: TableNote[]
  accountLinks: TableLink[]
  onNavigate?: (href: string) => void
  onReadNotes?: () => SaveAnswer
  onSignOut?: () => void
  onOpenNote: (note: TableNote) => void
  onHelp: () => void
}

function Rail({ appName, logo, homeHref, ...account }: AccountProps & { appName: string; logo?: React.ReactNode; homeHref: string }) {
  return (
    <aside aria-label={appName} className="flex w-14 shrink-0 flex-col items-center border-e border-line pt-4 pb-[13px] max-sm:hidden">
      <Tip label="Home" side="right">
        <a href={homeHref} aria-label={`${appName} home`} onClick={(e) => followLink(e, homeHref, account.onNavigate)} className="flex size-7 items-center justify-center rounded-[4px] text-ink focus-ring">
          {logo ?? <Mark />}
        </a>
      </Tip>
      <div className="mt-auto flex flex-col items-center gap-[14px]">
        <Tip label="Keyboard shortcuts" shortcut="?" side="right">
          <button type="button" aria-label="Keyboard shortcuts" className={cn(iconButton, "text-ink")} onClick={account.onHelp}>
            <CircleHelpIcon />
          </button>
        </Tip>
        <Notes {...account} side="right" />
        <Account {...account} side="right" />
      </div>
    </aside>
  )
}

function Notes({ notes, onReadNotes, onOpenNote, side }: AccountProps & { side: "right" | "bottom" }) {
  const { peopleById, now } = useKit()
  const [read, setRead] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const unread = read ? 0 : notes.filter((n) => n.unread).length
  const readAll = async () => {
    setRead(true)
    const answer = await attempt(async () => onReadNotes?.(), FALLBACK)
    if (answer.ok) return
    setRead(false)
    toast.error(answer.message)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tip label="Notifications" side={side}>
        <PopoverTrigger asChild>
          <button type="button" aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"} className={cn(iconButton, "text-ink")}>
            <BellIcon />
            {unread > 0 && <span aria-hidden className="absolute end-0.5 top-0.5 size-2 rounded-full bg-(--danger) shadow-[0_0_0_2px_var(--page)] max-sm:end-2.5 max-sm:top-2.5" />}
          </button>
        </PopoverTrigger>
      </Tip>
      <PopoverContent aria-label="Notifications" side={side} align="end" data-density="compact" className={cn(pop, "w-[360px]")}>
        <div className="flex h-12 items-center justify-between border-b border-line ps-4 pe-2">
          <h2 className="text-[15px] font-medium">Notifications</h2>
          {onReadNotes && unread > 0 && (
            <button type="button" className={plainButton} onClick={readAll}>
              Mark all as read
            </button>
          )}
        </div>
        {notes.length ? (
          <ul className="p-2">
            {notes.map((note) => (
              <li key={note.id}>
                <button
                  type="button"
                  className="flex w-full items-start gap-2.5 rounded-[3px] p-2 text-start hover:bg-hover focus-ring-inset"
                  onClick={() => {
                    setOpen(false)
                    onOpenNote(note)
                  }}
                >
                  <Face person={peopleById.get(note.who)} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-pretty">
                      <b className="font-medium">{peopleById.get(note.who)?.name ?? "Somebody"}</b> {note.text}
                    </span>
                    <span className="text-[12px] text-ink-2">{ago(note.at, now)}</span>
                  </span>
                  {note.unread && !read && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-8 text-center text-ink-2">Nothing new. A comment that names you shows up here.</p>
        )}
      </PopoverContent>
    </Popover>
  )
}

function Account({ accountLinks, onNavigate, onSignOut, onHelp, side }: AccountProps & { side: "right" | "bottom" }) {
  const { peopleById, me } = useKit()
  const person = peopleById.get(me)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={person ? `Account of ${person.name}` : "Account"} className="flex shrink-0 items-center justify-center rounded-full focus-ring max-sm:size-10">
          <Face person={person} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align="end" data-density="compact" className={menu}>
        {person && (
          <DropdownMenuLabel className="flex flex-col px-2 pt-1 pb-2 text-[13px] text-ink">
            {person.name}
            {person.email && <span className="font-normal text-ink-2">{person.email}</span>}
          </DropdownMenuLabel>
        )}
        <DropdownMenuSeparator />
        {accountLinks.map((link) => (
          <DropdownMenuItem key={link.label} asChild>
            <a href={link.href} onClick={(e) => followLink(e, link.href, onNavigate)}>
              {link.label}
            </a>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem onSelect={onHelp}>
          Keyboard shortcuts <DropdownMenuShortcut>?</DropdownMenuShortcut>
        </DropdownMenuItem>
        {onSignOut && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onSignOut}>Sign out</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function TopBar({
  name,
  sections,
  plan,
  launch,
  onNavigate,
  onRename,
  saving,
  saved,
  changes,
  share,
  account,
}: {
  name: string
  sections: (TableLink & { current?: boolean })[]
  plan?: TableLink
  launch?: TableLink
  onNavigate?: (href: string) => void
  onRename?: (name: string) => void
  saving: boolean
  saved: boolean
  changes: ChangesProps
  share: { onInvite?: (email: string) => SaveAnswer; open: boolean; onOpenChange: (open: boolean) => void }
  account: AccountProps
}) {
  const { linkTo } = useKit()
  const [renaming, setRenaming] = React.useState(false)
  return (
    <header className="relative flex h-14 shrink-0 items-center border-b border-line px-4 max-sm:h-[52px] max-sm:px-3">
      <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-(--tint-2) text-ink shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]">
        <BoxIcon play="none" size={18} />
      </span>
      {onRename ? (
        <Popover open={renaming} onOpenChange={setRenaming}>
          <PopoverTrigger asChild>
            <button type="button" className="ms-1 flex h-8 min-w-0 items-center gap-1.5 rounded-[4px] px-1 text-[17px] font-bold tracking-[-0.012em] hover:bg-hover focus-ring aria-expanded:bg-hover max-sm:text-[16px] lg:max-w-[calc(50%-170px)]">
              <span className="truncate">{name}</span>
              <ChevronDownIcon play="none" size={14} className="shrink-0 text-ink-2" />
              <span className="sr-only">Rename the workbook</span>
            </button>
          </PopoverTrigger>
          <PopoverContent aria-label="Rename the workbook" align="start" data-density="compact" className={cn(pop, "w-[320px] p-4")}>
            <NameForm label="Name of the workbook" value={name} action="Rename" onDone={() => setRenaming(false)} onSave={onRename} />
          </PopoverContent>
        </Popover>
      ) : (
        <p className="ms-2 truncate text-[17px] font-bold tracking-[-0.012em]">{name}</p>
      )}
      {sections.length > 0 && (
        <nav aria-label="Workbook" className="pointer-events-none absolute inset-0 flex justify-center gap-4 max-lg:hidden">
          {sections.map((section) => (
            <a
              key={section.label}
              href={section.href}
              aria-current={section.current ? "page" : undefined}
              onClick={(e) => followLink(e, section.href, onNavigate)}
              className="pointer-events-auto relative flex h-full items-center font-medium text-ink-2 hover:text-ink focus-ring-inset aria-[current]:text-ink aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:-bottom-px aria-[current]:after:h-0.5 aria-[current]:after:bg-(--stripe)"
            >
              {section.label}
            </a>
          ))}
        </nav>
      )}
      <div className="ms-auto flex shrink-0 items-center gap-1.5 ps-3">
        <p role="status" className="text-ink-2 max-xl:sr-only">
          {saving ? "Saving…" : saved ? "All changes saved" : ""}
        </p>
        <Changes {...changes} />
        {plan && (
          <a href={plan.href} onClick={(e) => followLink(e, plan.href, onNavigate)} className="ms-1.5 me-2 flex h-8 items-center rounded-full bg-fill px-3 hover:bg-hover focus-ring max-md:hidden lg:max-xl:hidden">
            {plan.label}
          </a>
        )}
        {launch && (
          <a href={launch.href} onClick={(e) => followLink(e, launch.href, onNavigate)} className={cn(outlineButton, "max-md:hidden")}>
            <AppWindowIcon /> {launch.label}
          </a>
        )}
        {linkTo && (
          <Tip label="Copy a link to this view">
            <button type="button" aria-label="Copy a link to this view" className={cn(outlineButton, "w-[30px] justify-center px-0 max-sm:hidden")} onClick={() => copyLink(linkTo())}>
              <LinkIcon />
            </button>
          </Tip>
        )}
        {(share.onInvite || linkTo) && <Share {...share} />}
        <span className="flex items-center sm:hidden">
          <Notes {...account} side="bottom" />
          <Account {...account} side="bottom" />
        </span>
      </div>
    </header>
  )
}

/** One name, saved with Enter. Used for a workbook, a table, a view and a new view. */
function NameForm({ label, value, action, onSave, onDone, children }: { label: string; value: string; action: string; onSave: (name: string) => void; onDone: () => void; children?: React.ReactNode }) {
  const [text, setText] = React.useState(value)
  const id = React.useId()
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const next = text.trim()
        if (!next) return
        onDone()
        if (next !== value || children) onSave(next)
      }}
    >
      <label htmlFor={id} className="font-medium text-ink-2">
        {label}
      </label>
      <input id={id} value={text} onChange={(e) => setText(e.target.value)} onFocus={(e) => e.target.select()} autoFocus className={input} />
      {children}
      <div className="flex justify-end gap-1.5">
        <button type="button" className={plainButton} onClick={onDone}>
          Cancel
        </button>
        <button type="submit" className={solidButton} disabled={!text.trim()}>
          {action}
        </button>
      </div>
    </form>
  )
}

type ChangesProps = { past: Move[]; future: Move[]; undo: () => void; redo: () => void; open: boolean; onOpenChange: (open: boolean) => void }

/** Undo and redo, with what each of them would do. */
function Changes({ past, future, undo, redo, open, onOpenChange }: ChangesProps) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <Tip label="Undo and changes">
        <PopoverTrigger asChild>
          <button type="button" aria-label="Undo and changes" className={cn(iconButton, "text-ink")}>
            <HistoryIcon />
          </button>
        </PopoverTrigger>
      </Tip>
      <PopoverContent aria-label="Your changes" align="end" data-density="compact" className={cn(pop, "w-[300px]")}>
        <div className="flex items-center gap-1 border-b border-line py-2 ps-4 pe-2">
          <h2 className="flex-1 text-[15px] font-medium">Your changes</h2>
          <button type="button" className={softButton} disabled={!past.length} onClick={undo}>
            <UndoIcon /> Undo
          </button>
          <button type="button" className={softButton} disabled={!future.length} onClick={redo}>
            <RedoIcon /> Redo
          </button>
        </div>
        {past.length || future.length ? (
          <ol className="max-h-[280px] overflow-y-auto px-4 py-2">
            {future.map((move) => (
              <li key={move.id} className="truncate py-1.5 text-ink-2 line-through">
                {move.label}
              </li>
            ))}
            {[...past].reverse().map((move, n) => (
              <li key={move.id} className={cn("truncate py-1.5", !n && "font-medium")}>
                {move.label}
              </li>
            ))}
          </ol>
        ) : (
          <p className="px-4 py-6 text-center text-ink-2">What you change while this page is open is listed here.</p>
        )}
      </PopoverContent>
    </Popover>
  )
}

function Share({ onInvite, open, onOpenChange }: { onInvite?: (email: string) => SaveAnswer; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { people, linkTo } = useKit()
  const [email, setEmail] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [problem, setProblem] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const id = React.useId()
  const invite = async (event: React.FormEvent) => {
    event.preventDefault()
    const to = email.trim()
    if (busy) return
    if (!/^\S+@\S+\.\S+$/.test(to)) return setProblem("Enter a whole email address, such as ana@example.com.")
    setBusy(true)
    const answer = await attempt(async () => onInvite?.(to), "That invite was not sent. Try again.")
    setBusy(false)
    if (!answer.ok) return setProblem(answer.message)
    setSent((all) => [...all, to])
    setEmail("")
  }
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <button type="button" className="inline-flex h-[30px] items-center rounded-[6px] bg-(--tint-2) px-3.5 font-medium text-ink shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)] hover:brightness-[0.97] focus-ring dark:hover:brightness-110 max-sm:hidden">
          Share
        </button>
      </PopoverTrigger>
      <PopoverContent aria-label="Share this workbook" align="end" data-density="compact" className={cn(pop, "w-[380px] p-4")}>
        <h2 className="mb-3 text-[17px] font-medium">Share this workbook</h2>
        {onInvite && (
          <form noValidate onSubmit={invite} className="mb-3">
            <div className="flex gap-2">
              <label htmlFor={id} className="sr-only">
                Email to invite
              </label>
              <input
                id={id}
                type="email"
                value={email}
                placeholder="Invite by email"
                aria-invalid={!!problem}
                aria-describedby={problem ? `${id}-problem` : undefined}
                className={input}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setProblem("")
                }}
              />
              <button type="submit" className={solidButton} disabled={busy}>
                {busy ? "Sending" : "Invite"}
              </button>
            </div>
            {problem && (
              <p id={`${id}-problem`} role="alert" className="mt-1.5 text-danger-ink">
                {problem}
              </p>
            )}
          </form>
        )}
        <ul className="max-h-[260px] overflow-y-auto">
          {people.map((person) => (
            <li key={person.id} className="flex items-center gap-2.5 py-1.5">
              <Face person={person} />
              <span className="min-w-0 flex-1 truncate">
                {person.name}
                {person.email && <span className="ms-1.5 text-ink-2">{person.email}</span>}
              </span>
            </li>
          ))}
          {sent.map((to) => (
            <li key={to} className="flex items-center gap-2.5 py-1.5">
              <Face />
              <span className="min-w-0 flex-1 truncate">{to}</span>
              <span className="text-ink-2">Invited</span>
            </li>
          ))}
        </ul>
        {linkTo && (
          <button type="button" className={cn(outlineButton, "mt-3")} onClick={() => copyLink(linkTo())}>
            <LinkIcon /> Copy a link to this view
          </button>
        )}
      </PopoverContent>
    </Popover>
  )
}

function TableTabs({
  table,
  onOpen,
  onCreate,
  onDelete,
  onUndo,
  onRedo,
  onShortcuts,
  onDownload,
}: {
  table: WorkbookTable
  onOpen: (id: string) => void
  onCreate: () => void
  onDelete: () => void
  onUndo: () => void
  onRedo: () => void
  onShortcuts: () => void
  onDownload: () => void
}) {
  const { tables, store, can } = useKit()
  const [renaming, setRenaming] = React.useState(false)
  const tab = "relative flex h-full shrink-0 items-center px-3 whitespace-nowrap focus-ring-inset"
  const hasMenu = can.renameTable || can.dropTable
  return (
    <div className="flex h-8 shrink-0 bg-(--tint) text-(--tint-ink) max-sm:h-11">
      <nav aria-label="Tables" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
        {tables.map((t, n) => {
          const current = t.id === table.id
          return (
            <span key={t.id} className={cn("flex shrink-0 items-center", current && "rounded-te-[3px] bg-page text-ink", current && n > 0 && "rounded-ts-[3px]")}>
              <button type="button" aria-current={current ? "page" : undefined} className={cn(tab, current ? "font-medium" : "hover:text-ink", current && hasMenu && "pe-1")} onClick={() => onOpen(t.id)}>
                {t.name}
              </button>
              {current && hasMenu && (
                <Popover open={renaming} onOpenChange={setRenaming}>
                  <DropdownMenu>
                    <PopoverAnchor asChild>
                      <DropdownMenuTrigger asChild>
                        <button type="button" aria-label={`Menu of ${t.name}`} className="me-1.5 flex size-6 items-center justify-center rounded-[3px] text-ink-2 hover:bg-hover focus-ring-inset max-sm:h-10 max-sm:w-8">
                          <ChevronDownIcon play="none" size={14} />
                        </button>
                      </DropdownMenuTrigger>
                    </PopoverAnchor>
                    <DropdownMenuContent align="start" data-density="compact" className={menu} onCloseAutoFocus={(e) => renaming && e.preventDefault()}>
                      {can.renameTable && (
                        <DropdownMenuItem onSelect={() => setRenaming(true)}>
                          <PencilIcon /> Rename the table
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onSelect={onDownload}>
                        <DownloadIcon /> Download this view as CSV
                      </DropdownMenuItem>
                      {can.dropTable && tables.length > 1 && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" onSelect={onDelete}>
                            <TrashIcon /> Delete the table
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <PopoverContent aria-label="Rename the table" align="start" data-density="compact" className={cn(pop, "w-[320px] p-4")}>
                    <NameForm label="Name of the table" value={t.name} action="Rename" onDone={() => setRenaming(false)} onSave={(next) => store.run(`Rename ${t.name}`, [{ kind: "rename", table: t.id, before: t.name, after: next }])} />
                  </PopoverContent>
                </Popover>
              )}
              {!current && tables[n + 1] && tables[n + 1].id !== table.id && <span aria-hidden className="h-3 w-px bg-ink/12" />}
            </span>
          )
        })}
        {can.tables && (
          <Tip label="Add a table">
            <button type="button" aria-label="Add a table" className={cn(tab, "px-2.5 hover:text-ink")} onClick={onCreate}>
              <PlusIcon />
            </button>
          </Tip>
        )}
      </nav>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className={cn(tab, "gap-1.5 pe-[18px] hover:text-ink aria-expanded:text-ink max-sm:hidden")}>
            Tools <ChevronDownIcon play="none" size={14} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" data-density="compact" className={menu}>
          <DropdownMenuItem onSelect={onUndo}>
            <UndoIcon /> Undo <DropdownMenuShortcut>⌘Z</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onRedo}>
            <RedoIcon /> Redo <DropdownMenuShortcut>⇧⌘Z</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={onDownload}>
            <DownloadIcon /> Download this view as CSV
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onShortcuts}>
            <CommandIcon /> Keyboard shortcuts <DropdownMenuShortcut>?</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/* The views of a table */

function ViewList({
  table,
  view,
  onOpen,
  onCreate,
  setViews,
  creating,
  onCreating,
}: {
  table: WorkbookTable
  view: TableView
  onOpen: (id: string) => void
  onCreate: (kind: TableView["kind"], name: string) => void
  setViews: (label: string, views: TableView[]) => void
  creating: boolean
  onCreating: (open: boolean) => void
}) {
  const { can } = useKit()
  const [query, setQuery] = React.useState("")
  const [kind, setKind] = React.useState<TableView["kind"] | null>(null)
  const found = table.views.filter((v) => v.name.toLowerCase().includes(query.trim().toLowerCase()))
  const starred = found.filter((v) => v.starred)
  const row = (v: TableView, nested: boolean) => <ViewRow key={v.id} table={table} view={v} current={v.id === view.id} nested={nested} onOpen={onOpen} setViews={setViews} />
  return (
    <>
      {can.views && (
        <Popover
          open={creating}
          onOpenChange={(on) => {
            onCreating(on)
            setKind(null)
          }}
        >
          <PopoverTrigger asChild>
            <button type="button" className="flex h-8 w-full shrink-0 items-center gap-2 rounded-[3px] px-3 hover:bg-hover focus-ring-inset aria-expanded:bg-hover max-sm:h-11">
              <PlusIcon /> Make a view…
            </button>
          </PopoverTrigger>
          <PopoverContent aria-label="New view" side="bottom" align="start" data-density="compact" className={cn(pop, kind ? "w-[340px] p-4" : "w-[240px] p-2")}>
            {kind ? (
              <NameForm
                key={kind}
                label={`New ${VIEW_KINDS[kind].label.toLowerCase()} view`}
                value={nextName(VIEW_KINDS[kind].label, table.views.map((v) => v.name))}
                action="Create the view"
                onDone={() => {
                  onCreating(false)
                  setKind(null)
                }}
                onSave={(name) => onCreate(kind, name)}
              >
                <p className="text-ink-2">It shows the same {itemsWord(table)}, with its own fields, filters and order.</p>
              </NameForm>
            ) : (
              (Object.keys(VIEW_KINDS) as TableView["kind"][]).map((key) => {
                const { icon: KindIcon, color, label } = VIEW_KINDS[key]
                return (
                  <button key={key} type="button" className="flex h-[34px] w-full items-center gap-2 rounded-[3px] px-2 hover:bg-hover focus-ring-inset max-sm:h-11" onClick={() => setKind(key)}>
                    <KindIcon className={color} /> {label}
                  </button>
                )
              })
            )}
          </PopoverContent>
        </Popover>
      )}
      <label className="mt-1 flex h-8 shrink-0 items-center gap-2 rounded-[3px] px-3 has-[input:focus-visible]:focus-outline-inset max-sm:h-11">
        <SearchIcon play="none" className="shrink-0 text-ink-2" />
        <span className="sr-only">Find a view</span>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a view" className="w-full min-w-0 bg-transparent outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-sm:text-[16px] [&::-webkit-search-cancel-button]:hidden" />
      </label>
      {starred.length > 0 && (
        <>
          <h2 className="mt-2.5 flex h-8 shrink-0 items-center gap-2 px-3 font-medium">
            <StarIcon variant="solid" play="none" className="text-(--gold)" /> Starred
          </h2>
          <ul className="ms-5 border-s border-line ps-2">{starred.map((v) => row(v, true))}</ul>
        </>
      )}
      <ul className={starred.length ? "mt-0" : "mt-2"}>{found.map((v) => row(v, false))}</ul>
      {!found.length && <p className="px-3 py-2 text-ink-2">No view is called that.</p>}
    </>
  )
}

function ViewRow({ table, view, current, nested, onOpen, setViews }: { table: WorkbookTable; view: TableView; current: boolean; nested: boolean; onOpen: (id: string) => void; setViews: (label: string, views: TableView[]) => void }) {
  const { store, can } = useKit()
  const [renaming, setRenaming] = React.useState(false)
  const { icon: KindIcon, color } = VIEW_KINDS[view.kind]
  const at = table.views.indexOf(view)
  const move = (by: number) => {
    const next = table.views.filter((v) => v !== view)
    next.splice(at + by, 0, view)
    setViews(`Move ${view.name}`, next)
  }
  const edit = (patch: Partial<TableView>, label: string) => setViews(label, table.views.map((v) => (v === view ? { ...v, ...patch } : v)))
  return (
    <li className={cn("group/view relative flex h-8 items-center rounded-[3px] hover:bg-hover has-[[data-state=open]]:bg-hover max-sm:h-11", current && "bg-fill")}>
      <button type="button" aria-current={current ? "page" : undefined} className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-[3px] px-3 text-start font-medium focus-ring-inset" onClick={() => onOpen(view.id)}>
        <KindIcon play="none" className={cn("shrink-0", color)} />
        <span className="truncate">{view.name}</span>
      </button>
      {can.views && (
        <Popover open={renaming} onOpenChange={setRenaming}>
          <DropdownMenu>
            <PopoverAnchor asChild>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label={`Menu of ${view.name}${nested ? ", starred" : ""}`} className="me-1 flex size-6 shrink-0 items-center justify-center rounded-[3px] text-ink-2 opacity-0 group-hover/view:opacity-100 hover:bg-raised focus-ring-inset focus-visible:opacity-100 aria-expanded:opacity-100 max-sm:size-10 pointer-coarse:opacity-100">
                  <MoreIcon />
                </button>
              </DropdownMenuTrigger>
            </PopoverAnchor>
            <DropdownMenuContent align="start" data-density="compact" className={menu} onCloseAutoFocus={(e) => renaming && e.preventDefault()}>
              <DropdownMenuItem onSelect={() => edit({ starred: !view.starred }, view.starred ? `Unstar ${view.name}` : `Star ${view.name}`)}>
                <StarIcon /> {view.starred ? "Unstar" : "Star"}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setRenaming(true)}>
                <PencilIcon /> Rename
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setViews(`Duplicate ${view.name}`, [...table.views.slice(0, at + 1), { ...view, id: newId("view"), name: `${view.name} copy`, starred: false }, ...table.views.slice(at + 1)])}>
                <CopyIcon /> Duplicate
              </DropdownMenuItem>
              {at > 0 && (
                <DropdownMenuItem onSelect={() => move(-1)}>
                  <ArrowUpIcon /> Move up
                </DropdownMenuItem>
              )}
              {at < table.views.length - 1 && (
                <DropdownMenuItem onSelect={() => move(1)}>
                  <ArrowDownIcon /> Move down
                </DropdownMenuItem>
              )}
              {table.views.length > 1 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onSelect={() => (setViews(`Delete ${view.name}`, table.views.filter((v) => v !== view)), offerUndo(store, `${view.name} deleted`))}>
                    <TrashIcon /> Delete
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <PopoverContent aria-label="Rename the view" align="start" data-density="compact" className={cn(pop, "w-[300px] p-4")}>
            <NameForm label="Name of the view" value={view.name} action="Rename" onDone={() => setRenaming(false)} onSave={(name) => edit({ name }, `Rename ${view.name}`)} />
          </PopoverContent>
        </Popover>
      )}
    </li>
  )
}

/** Said in the middle of a view that has nothing to show. The grid under it stays usable. */
function Nothing({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-1 px-8 pt-10 text-center">
      {/* The line after the first column goes on behind this. */}
      <div className="flex flex-col items-center gap-1 bg-canvas py-1">
        <h2 className="text-[17px] font-medium">{title}</h2>
        <p className="max-w-[320px] text-pretty text-ink-2">{text}</p>
      </div>
      {children && <div className="pointer-events-auto mt-3">{children}</div>}
    </div>
  )
}

function Loading({ sidebar }: { sidebar: boolean }) {
  const bar = "rounded-[3px] bg-fill"
  return (
    <main aria-busy className="flex min-h-0 flex-1 flex-col">
      <p role="status" className="sr-only">
        Loading the workbook
      </p>
      <div aria-hidden className="flex min-h-0 flex-1 animate-pulse flex-col motion-reduce:animate-none">
        <div className="flex h-8 shrink-0 items-center gap-7 bg-(--tint) px-3">
          {[64, 48, 74, 56].map((w) => (
            <span key={w} className="h-2.5 rounded-[3px] bg-ink/8" style={{ width: w }} />
          ))}
        </div>
        <div className="flex h-12 shrink-0 items-center gap-6 border-b border-line px-5">
          <span className={cn(bar, "h-3 w-28")} />
          <span className="ms-auto" />
          {[62, 40, 46, 38].map((w) => (
            <span key={w} className={cn(bar, "h-3 max-sm:hidden")} style={{ width: w }} />
          ))}
        </div>
        <div className="flex min-h-0 flex-1">
          {sidebar && (
            <div className="flex w-[280px] shrink-0 flex-col gap-5 border-e border-line px-5 py-5 max-lg:w-[220px]">
              {[96, 84, 120, 104, 90].map((w) => (
                <span key={w} className={cn(bar, "h-3")} style={{ width: w }} />
              ))}
            </div>
          )}
          <div className="min-w-0 flex-1 overflow-hidden bg-canvas">
            {Array.from({ length: 14 }, (_, n) => (
              <div key={n} className="flex h-8 items-center border-b border-(--rule) bg-page">
                <span className={cn(bar, "ms-6 h-2.5 w-3 shrink-0")} />
                {[118, 40, 70, 84, 60, 96].map((w, i) => (
                  <span key={i} className="flex h-full w-[180px] shrink-0 items-center first-of-type:ps-0 ps-[26px]">
                    <span className={cn(bar, "h-2.5")} style={{ width: w - ((n * 7 + i * 5) % 24) }} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

const SHORTCUTS: [string, [string, string][]][] = [
  [
    "Move and select",
    [
      ["Move by one cell", "↑ ↓ ← →"],
      ["Move to the edge", "⌘ ↑ ↓ ← →"],
      ["Select more", "⇧ ↑ ↓ ← →"],
      ["Select everything", "⌘ A"],
      ["Next and previous cell", "Tab, ⇧ Tab"],
      ["Open the whole record", "Space"],
    ],
  ],
  [
    "Edit",
    [
      ["Edit the cell", "Enter, F2 or type"],
      ["Insert a record below", "⇧ Enter"],
      ["Clear the cells", "Delete"],
      ["Copy, cut and paste", "⌘ C, ⌘ X, ⌘ V"],
      ["Fill down", "⌘ D"],
      ["Undo and redo", "⌘ Z, ⇧ ⌘ Z"],
    ],
  ],
  [
    "Views and records",
    [
      ["Find in the view", "⌘ F"],
      ["Open the menu of the column", "⌥ ↓"],
      ["Move a card to another stack", "⌥ ← →"],
      ["Previous and next record", "⌘ ⇧ , and ."],
      ["Show this list", "?"],
    ],
  ],
]

function Shortcuts({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="compact" className={cn(look, "gap-4 border-0 sm:max-w-[720px]")}>
        <DialogTitle className="text-[19px] font-medium">Keyboard shortcuts</DialogTitle>
        <DialogDescription className="text-ink-2">Every key this screen answers to. On Windows and Linux, ⌘ is Ctrl.</DialogDescription>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {SHORTCUTS.map(([title, keys]) => (
            <section key={title}>
              <h3 className="mb-1 font-medium text-ink-2">{title}</h3>
              <dl>
                {keys.map(([what, key]) => (
                  <div key={what} className="flex items-center justify-between gap-4 border-b border-line-soft py-1.5">
                    <dt>{what}</dt>
                    <dd className="shrink-0 text-ink-2">{key}</dd>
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

/* The bar of the view: which fields, filters, groups, order and colour it has */

type ChangeView = (patch: Partial<TableView>, label?: string, merge?: string) => void

const FIELD_TYPES: Record<TableFieldType, { label: string; icon: (props: { className?: string }) => React.ReactNode }> = {
  text: { label: "Short text", icon: (p) => <TypeIcon play="none" {...p} /> },
  longText: { label: "Long text", icon: (p) => <AlignLeftIcon play="none" {...p} /> },
  attachment: { label: "Files", icon: (p) => <FileIcon play="none" {...p} /> },
  checkbox: { label: "Checkbox", icon: (p) => <CircleCheckIcon play="none" {...p} /> },
  multiSelect: { label: "Several choices", icon: (p) => <ListChecksIcon play="none" {...p} /> },
  select: {
    label: "One choice",
    icon: ({ className }) => (
      <span className={cn("flex size-4 items-center justify-center", className)}>
        <span className="flex size-[13px] items-center justify-center rounded-full border-[1.5px] border-current">
          <ChevronDownIcon play="none" size={8} strokeWidth={1.6} className="size-2!" />
        </span>
      </span>
    ),
  },
  person: { label: "Person", icon: (p) => <UserIcon play="none" {...p} /> },
  date: { label: "Date", icon: (p) => <CalendarIcon play="none" {...p} /> },
  url: { label: "Web address", icon: (p) => <LinkIcon play="none" {...p} /> },
  number: { label: "Number", icon: (p) => <HashIcon play="none" {...p} /> },
  currency: { label: "Currency", icon: (p) => <DollarSignIcon play="none" {...p} /> },
  percent: { label: "Percent", icon: ({ className }) => <span className={cn("flex size-4 items-center justify-center text-[13px] leading-none", className)}>%</span> },
  rating: { label: "Rating", icon: (p) => <StarIcon play="none" {...p} /> },
  link: { label: "Row in another table", icon: (p) => <ForwardIcon play="none" {...p} /> },
}

function FieldIcon({ type, className }: { type: TableFieldType; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex shrink-0", className)}>
      {FIELD_TYPES[type].icon({})}
    </span>
  )
}

function ToolButton({
  icon: ToolIcon,
  label,
  short,
  on,
  open,
  onOpenChange,
  width,
  children,
}: {
  icon: React.ComponentType<{ play?: "none"; className?: string }>
  label: string
  /** What it says while the setting is off. */
  short?: string
  /** The colour it takes while the setting is on. */
  on?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  width: string
  children: React.ReactNode
}) {
  const button = (
    <PopoverTrigger asChild>
      <button
        type="button"
        aria-label={label}
        className={cn(
          "flex h-[26px] shrink-0 items-center gap-1 rounded-[3px] px-2 whitespace-nowrap text-ink-2 hover:bg-hover hover:text-ink focus-ring-inset max-sm:h-10 max-sm:min-w-10 max-sm:justify-center",
          on ?? "aria-expanded:bg-hover aria-expanded:text-ink",
          on && "aria-expanded:shadow-[inset_0_0_0_2px_rgb(0_0_0/0.1)]"
        )}
      >
        <ToolIcon play="none" className="shrink-0" />
        {short !== undefined && <span className={on ? "max-sm:hidden" : "max-lg:hidden"}>{on ? label : short}</span>}
      </button>
    </PopoverTrigger>
  )
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      {short === undefined ? <Tip label={label}>{button}</Tip> : button}
      <PopoverContent aria-label={label} align="end" sideOffset={4} data-density="compact" className={cn(pop, width)}>
        {children}
      </PopoverContent>
    </Popover>
  )
}

function ViewBar({
  table,
  view,
  lookup,
  sidebar,
  onSidebar,
  change,
  setViews,
  panel,
  togglePanel,
  onCollapse,
  find,
  hits,
  onFind,
  onDownload,
}: {
  table: WorkbookTable
  view: TableView
  lookup: Lookup
  sidebar: boolean
  onSidebar: () => void
  change: ChangeView
  setViews: (label: string, views: TableView[]) => void
  panel: Panel
  togglePanel: (which: ApricotTablePanel) => (open: boolean) => void
  onCollapse: (all: boolean) => void
  find: { text: string; at: number }
  hits: number
  onFind: (find: { text: string; at: number }) => void
  onDownload: () => void
}) {
  const { store, phone, linkTo, can } = useKit()
  const [renaming, setRenaming] = React.useState(false)
  const { icon: KindIcon, color } = VIEW_KINDS[view.kind]
  const named = (id: string) => table.fields.find((f) => f.id === id)
  const hidden = (view.hidden ?? []).filter((id) => named(id) && id !== table.fields[0]?.id).length
  const filters = (view.filters ?? []).filter((f) => named(f.field) && filterReady(f))
  const filterNames = [...new Set(filters.map((f) => named(f.field)!.name))]
  const groups = (view.groups ?? []).filter((g) => named(g.field))
  const sorts = (view.sorts ?? []).filter((s) => named(s.field))
  const tool = (which: ApricotTablePanel) => ({ open: panel === which, onOpenChange: togglePanel(which) })
  const grid = view.kind === "grid"
  const stack = view.kind === "kanban" ? named(view.stackBy ?? "") : undefined
  return (
    <div className="relative flex h-12 shrink-0 items-center gap-1 border-b border-line ps-[15px] pe-[9px] max-sm:h-[52px] max-sm:px-1.5">
      {!phone && (
        <Tip label={sidebar ? "Close the views" : "Open the views"}>
          <button type="button" aria-label={sidebar ? "Close the views" : "Open the views"} aria-pressed={sidebar} className={cn(iconButton, "text-ink")} onClick={onSidebar}>
            <MenuIcon />
          </button>
        </Tip>
      )}
      <Popover open={renaming} onOpenChange={setRenaming}>
        <DropdownMenu>
          <PopoverAnchor asChild>
            {phone ? (
              <button type="button" className="flex h-10 min-w-0 shrink-0 items-center gap-2 rounded-[4px] px-2 font-medium focus-ring-inset" onClick={onSidebar}>
                <KindIcon play="none" className={cn("shrink-0", color)} />
                <span className="max-w-[120px] truncate">{view.name}</span>
                <ChevronDownIcon play="none" size={14} className="shrink-0 text-ink-2" />
              </button>
            ) : !can.views && !linkTo ? (
              <span className="ms-1.5 flex h-[26px] min-w-0 shrink-0 items-center gap-2 px-2 font-medium">
                <KindIcon play="none" className={cn("shrink-0", color)} />
                <span className="max-w-[180px] truncate">{view.name}</span>
              </span>
            ) : (
              <DropdownMenuTrigger asChild>
                <button type="button" className="ms-1.5 flex h-[26px] min-w-0 shrink-0 items-center gap-2 rounded-[3px] px-2 font-medium hover:bg-hover focus-ring-inset aria-expanded:bg-hover">
                  <KindIcon play="none" className={cn("shrink-0", color)} />
                  <span className="max-w-[180px] truncate">{view.name}</span>
                  <ChevronDownIcon play="none" size={14} className="shrink-0 text-ink-2" />
                </button>
              </DropdownMenuTrigger>
            )}
          </PopoverAnchor>
          <DropdownMenuContent align="start" data-density="compact" className={menu} onCloseAutoFocus={(e) => renaming && e.preventDefault()}>
            {can.views && (
              <>
                <DropdownMenuItem onSelect={() => setRenaming(true)}>
                  <PencilIcon /> Rename the view
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setViews(`Duplicate ${view.name}`, [...table.views, { ...view, id: newId("view"), name: `${view.name} copy`, starred: false }])}>
                  <CopyIcon /> Duplicate the view
                </DropdownMenuItem>
              </>
            )}
            {linkTo && (
              <DropdownMenuItem onSelect={() => copyLink(linkTo())}>
                <LinkIcon /> Copy a link to the view
              </DropdownMenuItem>
            )}
            {can.views && table.views.length > 1 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onSelect={() => (setViews(`Delete ${view.name}`, table.views.filter((v) => v.id !== view.id)), offerUndo(store, `${view.name} deleted`))}>
                  <TrashIcon /> Delete the view
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        <PopoverContent aria-label="Rename the view" align="start" data-density="compact" className={cn(pop, "w-[300px] p-4")}>
          <NameForm label="Name of the view" value={view.name} action="Rename" onDone={() => setRenaming(false)} onSave={(name) => change({ name }, `Rename ${view.name}`)} />
        </PopoverContent>
      </Popover>

      <div role="toolbar" aria-label="View settings" className="ms-auto flex min-w-0 items-center gap-2 overflow-x-auto [scrollbar-width:none] max-lg:gap-1 max-sm:gap-0">
        {stack && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label={`Stacked by ${stack.name}`} className="flex h-[26px] shrink-0 items-center gap-1.5 rounded-[3px] px-2 font-medium whitespace-nowrap hover:bg-hover focus-ring-inset aria-expanded:bg-hover max-sm:h-10 max-sm:min-w-10 max-sm:justify-center">
                <KanbanIcon play="none" /> <span className="max-lg:hidden">Stacked by {stack.name}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" data-density="compact" className={menu}>
              <DropdownMenuLabel>Stack by</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={stack.id} onValueChange={(stackBy) => change({ stackBy }, "Change the stacks")}>
                {table.fields.filter((f) => f.type === "select").map((f) => (
                  <DropdownMenuRadioItem key={f.id} value={f.id}>
                    {f.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <ToolButton icon={EyeOffIcon} short={grid ? "Hide fields" : "What cards show"} label={hidden ? plural(hidden, "hidden field", "hidden fields") : grid ? "Hide fields" : "What cards show"} on={hidden ? ON.hide : undefined} width="w-[320px]" {...tool("hide")}>
          <HideFields table={table} view={view} change={change} />
        </ToolButton>
        <ToolButton icon={FilterIcon} short="Filter" label={filterNames.length ? `Filtered by ${filterNames.length > 1 ? `${filterNames[0]} and ${filterNames.length - 1} more` : filterNames[0]}` : "Filter"} on={filters.length ? ON.filter : undefined} width="w-[590px]" {...tool("filter")}>
          <Filters table={table} view={view} lookup={lookup} change={change} />
        </ToolButton>
        {grid && (
          <ToolButton icon={LayersIcon} short="Group" label={groups.length ? `Grouped by ${plural(groups.length, "field", "fields")}` : "Group"} on={groups.length ? ON.group : undefined} width={groups.length ? "w-[452px]" : "w-[280px]"} {...tool("group")}>
            <Order key="group" kind="groups" table={table} view={view} change={change} onCollapse={onCollapse} />
          </ToolButton>
        )}
        <ToolButton icon={ArrowUpDownIcon} short="Sort" label={sorts.length ? `Sorted by ${plural(sorts.length, "field", "fields")}` : "Sort"} on={sorts.length ? ON.sort : undefined} width={sorts.length ? "w-[452px]" : "w-[280px]"} {...tool("sort")}>
          <Order key="sort" kind="sorts" table={table} view={view} change={change} />
        </ToolButton>
        <ToolButton icon={PaletteIcon} short="Color" label={view.colorBy ? "Colored by a field" : "Color"} on={view.colorBy ? "bg-hover text-ink" : undefined} width="w-[280px]" {...tool("color")}>
          <Coloring table={table} view={view} change={change} onDone={() => togglePanel("color")(false)} />
        </ToolButton>
        {grid && !phone && (
          <ToolButton icon={RowsIcon} label="Row height" width="w-[240px]" {...tool("height")}>
            <h2 className="px-3 pt-3 pb-1 text-[12px] text-ink-2">Select a row height</h2>
            <div role="radiogroup" aria-label="Row height" className="px-2">
              {(["short", "medium", "tall", "extra"] as const).map((size) => {
                const on = (view.rowHeight ?? "short") === size
                return (
                  <button key={size} type="button" role="radio" aria-checked={on} className={cn("flex h-[34px] w-full items-center gap-2 rounded-[3px] px-2 hover:bg-hover focus-ring-inset max-sm:h-11", on && "text-brand dark:text-focus")} onClick={() => change({ rowHeight: size }, "Change the row height")}>
                    <span aria-hidden className="flex w-4 flex-col">
                      {Array.from({ length: { short: 4, medium: 3, tall: 2, extra: 1 }[size] }, (_, n) => (
                        <span key={n} className="border-t-[1.5px] border-current" style={{ height: { short: 3, medium: 4, tall: 6, extra: 12 }[size] }} />
                      ))}
                    </span>
                    {{ short: "Short", medium: "Medium", tall: "Tall", extra: "Roomy" }[size]}
                  </button>
                )
              })}
            </div>
            <label className="m-2 mt-1 flex h-[34px] items-center justify-between border-t border-line px-2 pt-1 max-sm:h-11">
              Long names on more lines
              <Switch size="sm" checked={!!view.wrapNames} onCheckedChange={(wrapNames) => change({ wrapNames }, "Long names on more lines")} />
            </label>
          </ToolButton>
        )}
        {linkTo && !phone && (
          <ToolButton icon={ArrowUpRightIcon} short="Share view" label="Share view" width="w-[320px]" {...tool("shareView")}>
            <div className="flex flex-col gap-2 p-4">
              <h2 className="font-medium text-ink-2">Link to {view.name}</h2>
              <input readOnly value={linkTo()} aria-label="Address of this view" className={input} onFocus={(e) => e.target.select()} />
              <div className="mt-1 flex gap-2">
                <button type="button" className={outlineButton} onClick={() => copyLink(linkTo())}>
                  <LinkIcon /> Copy the link
                </button>
                <button type="button" className={outlineButton} onClick={onDownload}>
                  <DownloadIcon /> Download as CSV
                </button>
              </div>
            </div>
          </ToolButton>
        )}
        <Tip label="Find in this view" shortcut="⌘F">
          <button type="button" aria-label="Find in this view" aria-expanded={panel === "find"} className={iconButton} onClick={() => togglePanel("find")(panel !== "find")}>
            <SearchIcon />
          </button>
        </Tip>
      </div>
      {panel === "find" && <FindBar find={find} hits={hits} onFind={onFind} onClose={() => togglePanel("find")(false)} />}
    </div>
  )
}

function FindBar({ find, hits, onFind, onClose }: { find: { text: string; at: number }; hits: number; onFind: (find: { text: string; at: number }) => void; onClose: () => void }) {
  const step = (by: number) => hits && onFind({ ...find, at: (find.at + by + hits) % hits })
  const close = (event: React.SyntheticEvent) => {
    const grid = event.currentTarget.closest("[data-density]")?.querySelector<HTMLElement>("[role=grid]")
    onClose()
    grid?.focus({ preventScroll: true })
  }
  return (
    <div role="search" className="absolute end-2 top-full z-40 flex h-11 w-[340px] max-w-[calc(100%-1rem)] items-center gap-0.5 rounded-b-[6px] bg-surface ps-3 pe-1.5 shadow-(--elev-pop)">
      <input
        type="search"
        aria-label="Find in this view"
        placeholder="Find in this view"
        value={find.text}
        autoFocus
        onChange={(e) => onFind({ text: e.target.value, at: 0 })}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
            step(e.shiftKey ? -1 : 1)
          }
          if (e.key === "Escape") close(e)
        }}
        className="min-w-0 flex-1 bg-transparent outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px] [&::-webkit-search-cancel-button]:hidden"
      />
      <span role="status" className="px-1.5 whitespace-nowrap text-ink-2">
        {find.text.trim() ? (hits ? `${(find.at % hits) + 1} of ${hits}` : "No results") : ""}
      </span>
      <button type="button" aria-label="Previous result" disabled={!hits} className={iconButton} onClick={() => step(-1)}>
        <ChevronUpIcon play="none" />
      </button>
      <button type="button" aria-label="Next result" disabled={!hits} className={iconButton} onClick={() => step(1)}>
        <ChevronDownIcon play="none" />
      </button>
      <button type="button" aria-label="Close the search" className={iconButton} onClick={close}>
        <XIcon play="none" />
      </button>
    </div>
  )
}

function HideFields({ table, view, change }: { table: WorkbookTable; view: TableView; change: ChangeView }) {
  const [query, setQuery] = React.useState("")
  const fields = viewFields(table, view).slice(1)
  const hidden = new Set(view.hidden)
  const found = fields.filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()))
  const covers = table.fields.filter((f) => f.type === "attachment")
  const move = (id: string, by: number) => {
    const ids = fields.map((f) => f.id)
    const at = ids.indexOf(id)
    if (!ids[at + by]) return
    ids.splice(at + by, 0, ids.splice(at, 1)[0])
    change({ order: ids }, "Move a field")
  }
  return (
    <>
      <div className="p-2 pb-0">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Find a field" placeholder="Find a field" className={cn(input, "h-[34px] rounded-[3px]")} />
      </div>
      {view.kind !== "grid" && covers.length > 0 && !query && (
        <label className="mx-4 mt-3 flex items-center justify-between gap-3">
          Cover
          <Select value={view.cover ?? "none"} onValueChange={(cover) => change({ cover: cover === "none" ? undefined : cover }, "Change the cover")}>
            <SelectTrigger className={cn(selectBox, "w-[180px]")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
              <SelectItem value="none">No cover</SelectItem>
              {covers.map((f) => (
                <SelectItem key={f.id} value={f.id}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
      )}
      <ul className="p-2">
        {found.map((field) => (
          <li key={field.id} className="flex items-center rounded-[3px] hover:bg-hover">
            <label className="flex h-[30px] min-w-0 flex-1 items-center gap-2 ps-2 max-sm:h-11">
              <Switch size="sm" checked={!hidden.has(field.id)} className="h-3! w-[19px]! [--thumb:8px]! [--travel:7px]!" onCheckedChange={(on) => change({ hidden: on ? [...hidden].filter((id) => id !== field.id) : [...hidden, field.id] }, on ? `Show ${field.name}` : `Hide ${field.name}`)} />
              <FieldIcon type={field.type} className="ms-1 text-ink-2" />
              <span className="truncate">{field.name}</span>
            </label>
            {!query && (
              <button
                type="button"
                aria-label={`Move ${field.name}. Press the up and down keys.`}
                className="flex size-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-[3px] text-ink-3 focus-ring-inset max-sm:size-10"
                onKeyDown={(e) => {
                  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
                  e.preventDefault()
                  move(field.id, e.key === "ArrowUp" ? -1 : 1)
                }}
                onPointerDown={(e) => {
                  const item = e.currentTarget.closest("li")!
                  const list = [...item.parentElement!.children] as HTMLElement[]
                  const from = list.indexOf(item)
                  const start = e.clientY
                  const row = item.offsetHeight
                  let by = 0
                  dragUntilUp(e, (event) => {
                    by = Math.max(-from, Math.min(list.length - 1 - from, Math.round((event.clientY - start) / row)))
                    item.style.translate = `0 ${event.clientY - start}px`
                    item.style.zIndex = "1"
                  }, () => {
                    item.style.translate = ""
                    item.style.zIndex = ""
                    if (by) move(field.id, by)
                  })
                }}
              >
                <GripVerticalIcon play="none" />
              </button>
            )}
          </li>
        ))}
        {!found.length && <li className="px-2 py-3 text-ink-2">No field is called that.</li>}
      </ul>
      <div className="flex gap-2 border-t border-line p-2">
        <button type="button" className={cn(softButton, "flex-1")} onClick={() => change({ hidden: fields.map((f) => f.id) }, "Hide all fields")}>
          Hide all
        </button>
        <button type="button" className={cn(softButton, "flex-1")} onClick={() => change({ hidden: [] }, "Show all fields")}>
          Show all
        </button>
      </div>
    </>
  )
}

function FieldSelect({ fields, value, onChange, label, className }: { fields: TableField[]; value: string; onChange: (id: string) => void; label: string; className?: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={cn(selectBox, className)}>
        <span className="truncate">
          <SelectValue />
        </span>
      </SelectTrigger>
      <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
        {fields.map((f) => (
          <SelectItem key={f.id} value={f.id}>
            {f.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

const addLink = "flex h-8 items-center gap-1 rounded-[3px] px-1.5 font-medium text-brand hover:underline focus-ring dark:text-focus max-sm:h-10"

function Filters({ table, view, lookup, change }: { table: WorkbookTable; view: TableView; lookup: Lookup; change: ChangeView }) {
  const { phone } = useKit()
  const filters = (view.filters ?? []).filter((f) => table.fields.some((x) => x.id === f.field))
  const set = (next: TableFilter[], merge?: string) => change({ filters: next }, "Change the filters", merge)
  const edit = (filter: TableFilter, patch: Partial<TableFilter>, merge?: string) => set(filters.map((f) => (f.id === filter.id ? { ...f, ...patch } : f)), merge)
  const add = () => {
    const field = table.fields[0]
    set([...filters, { id: newId("filter"), field: field.id, is: OPERATORS[field.type][0] }])
  }
  const box = "rounded-none bg-field shadow-none! border-e! border-line-field! h-full! max-sm:h-10! max-sm:w-full max-sm:border-e-0! max-sm:border-b!"
  return (
    <div className="p-4">
      <h2 className="mb-3 font-medium text-ink-2">Filter</h2>
      {filters.length ? <p className="mb-2 text-ink-2">In this view, show {itemsWord(table)}</p> : <p className="text-ink-2">No filter yet, so every {itemWord(table)} shows.</p>}
      <ul className="flex flex-col gap-2">
        {filters.map((filter, n) => {
          const field = table.fields.find((f) => f.id === filter.field)!
          const operators = OPERATORS[field.type]
          return (
            <li key={filter.id} className="flex items-center gap-2 max-sm:flex-col max-sm:items-stretch">
              {n === 1 ? (
                <Select value={view.join ?? "and"} onValueChange={(join) => change({ join: join as "and" | "or" }, "Change the filters")}>
                  <SelectTrigger aria-label="All or any of the filters" className={cn(selectBox, "w-14 shrink-0 max-sm:w-20")}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent data-density="compact" className={cn(look, "min-w-24 border-0 shadow-(--elev-pop)")}>
                    <SelectItem value="and">and</SelectItem>
                    <SelectItem value="or">or</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <span className="w-14 shrink-0 ps-2">{n ? (view.join ?? "and") : "Where"}</span>
              )}
              <div className="flex min-w-0 flex-1 overflow-hidden rounded-[3px] border border-line-field max-sm:flex-col sm:h-8">
                <FieldSelect
                  fields={table.fields}
                  label="Field"
                  value={field.id}
                  className={cn(box, "sm:w-[125px] sm:shrink-0")}
                  onChange={(id) => {
                    const next = table.fields.find((f) => f.id === id)!
                    edit(filter, { field: id, is: OPERATORS[next.type].includes(filter.is) ? filter.is : OPERATORS[next.type][0], value: undefined })
                  }}
                />
                <Select value={filter.is} onValueChange={(is) => edit(filter, { is: is as TableOperator, ...(Array.isArray(filter.value) !== ["anyOf", "allOf", "noneOf"].includes(is) && { value: undefined }) })}>
                  <SelectTrigger aria-label="Condition" className={cn(selectBox, box, "sm:w-[125px] sm:shrink-0")}>
                    <span className="truncate">
                      <SelectValue />
                    </span>
                  </SelectTrigger>
                  <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
                    {operators.map((is) => (
                      <SelectItem key={is} value={is}>
                        {operatorName(is, field.type)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FilterValue key={`${field.id}${filter.is}`} filter={filter} field={field} lookup={lookup} onChange={(value) => edit(filter, { value }, filter.id)} />
                <button type="button" aria-label={`Remove the filter on ${field.name}`} className="flex w-8 shrink-0 items-center justify-center rounded-e-[3px] text-ink-2 hover:bg-hover hover:text-ink focus-ring-inset max-sm:h-10 max-sm:w-full max-sm:gap-2 max-sm:border-t max-sm:border-line-field" onClick={() => set(filters.filter((f) => f.id !== filter.id))}>
                  <TrashIcon />
                  {phone && "Remove"}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      <button type="button" className={cn(addLink, "-ms-1.5 mt-2 -mb-1")} onClick={add}>
        <PlusIcon /> Add condition
      </button>
    </div>
  )
}

function FilterValue({ filter, field, lookup, onChange }: { filter: TableFilter; field: TableField; lookup: Lookup; onChange: (value: string | string[]) => void }) {
  const { people } = useKit()
  const [text, setText] = React.useState(typeof filter.value === "string" ? filter.value : "")
  const [open, setOpen] = React.useState(false)
  const timer = React.useRef(0)
  const cell = "min-w-0 flex-1 bg-field px-2 text-start outline-none focus-ring-inset border-e border-line-field max-sm:h-10 max-sm:flex-none max-sm:border-e-0"
  if (filter.is === "empty" || filter.is === "filled") return <span className={cn(cell, "max-sm:hidden")} />
  const value = filter.value
  const plain = (choices: { value: string; label: string }[]) => (
    <Select value={typeof value === "string" ? value : ""} onValueChange={onChange}>
      <SelectTrigger aria-label="Value" className={cn(selectBox, "h-full! min-w-0 flex-1 rounded-none border-e! border-line-field! shadow-none! max-sm:h-10! max-sm:w-full")}>
        <SelectValue placeholder="Pick one" />
      </SelectTrigger>
      <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
        {choices.map((c) => (
          <SelectItem key={c.value} value={c.value}>
            {c.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
  if (field.type === "checkbox") return plain([{ value: "true", label: "checked" }, { value: "false", label: "unchecked" }])
  if (field.type === "date") {
    const day = typeof value === "string" ? value : ""
    const exact = /^\d{4}-/.test(day)
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button type="button" className={cn(cell, "truncate", !day && "text-ink-3")}>
            {exact ? showDate(day, field) : (DAYS.find((d) => d.value === day)?.label ?? "Pick a day")}
          </button>
        </PopoverTrigger>
        <PopoverContent aria-label="Date" align="start" data-density="compact" className={cn(pop, "w-[270px] p-2")}>
          <ul className="mb-2 grid grid-cols-2 border-b border-line pb-2">
            {DAYS.map((d) => (
              <li key={d.value}>
                <button type="button" aria-pressed={d.value === day} className="h-7 w-full rounded-[3px] px-2 text-start hover:bg-hover focus-ring-inset aria-pressed:bg-(--pick) max-sm:h-10" onClick={() => (onChange(d.value), setOpen(false))}>
                  {d.label}
                </button>
              </li>
            ))}
          </ul>
          <Calendar mode="single" selected={exact ? toDate(day) : undefined} defaultMonth={exact ? toDate(day) : undefined} onSelect={(date) => date && (onChange(localDay(date)), setOpen(false))} />
        </PopoverContent>
      </Popover>
    )
  }
  if (field.type === "select" || field.type === "multiSelect" || field.type === "person") {
    const many = Array.isArray(value) || ["anyOf", "allOf", "noneOf"].includes(filter.is)
    const chosen = Array.isArray(value) ? value : value ? [value] : []
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button type="button" aria-label="Value" className={cn(cell, "flex items-center gap-1 overflow-hidden")}>
            {chosen.length ? chosen.map((id) => <Token key={id} id={id} field={field} lookup={lookup} />) : <span className="text-ink-3">{many ? "Pick some" : "Pick one"}</span>}
          </button>
        </PopoverTrigger>
        <PopoverContent aria-label={`Options of ${field.name}`} align="start" data-density="compact" className={cn(pop, "w-[240px]")}>
          <Picker label={`Options of ${field.name}`} choices={choicesOf(field, lookup, people)} value={chosen} many={many} onChange={(ids) => onChange(many ? ids : (ids[0] ?? ""))} onDone={() => setOpen(false)} />
        </PopoverContent>
      </Popover>
    )
  }
  return (
    <input
      aria-label="Value"
      placeholder="Enter a value"
      inputMode={isNumeric(field.type) ? "decimal" : undefined}
      value={text}
      className={cn(cell, "placeholder:text-ink-3 max-sm:text-[16px]")}
      onChange={(e) => {
        const next = e.target.value
        setText(next)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => onChange(next), 200)
      }}
    />
  )
}

/** The words for up and down, for each type. */
function directions(type: TableFieldType): [string, string] {
  if (isNumeric(type)) return ["1 → 9", "9 → 1"]
  if (type === "checkbox") return ["□ → ✓", "✓ → □"]
  if (type === "select" || type === "multiSelect") return ["First → Last", "Last → First"]
  if (type === "date") return ["Old → New", "New → Old"]
  return ["A → Z", "Z → A"]
}

/** Sort and group are the same list of fields with a direction. */
function Order({ kind, table, view, change, onCollapse }: { kind: "sorts" | "groups"; table: WorkbookTable; view: TableView; change: ChangeView; onCollapse?: (all: boolean) => void }) {
  const list = (view[kind] ?? []).filter((s) => table.fields.some((f) => f.id === s.field))
  const [adding, setAdding] = React.useState(false)
  const free = table.fields.filter((f) => !list.some((s) => s.field === f.id))
  const word = kind === "sorts" ? "sort" : "group"
  const set = (next: TableSort[]) => change({ [kind]: next }, next.length ? `Change the ${word}` : `Clear the ${word}`)
  const picker = (
    <Picker
      label={`Pick a field to ${word} by`}
      placeholder="Find a field"
      choices={free.map((f) => ({ id: f.id, label: f.name, icon: <FieldIcon type={f.type} className="text-ink-2" /> }))}
      value={[]}
      onChange={([field]) => {
        if (field) set([...list, { field }])
      }}
      onDone={() => setAdding(false)}
    />
  )
  if (!list.length)
    return (
      <>
        <h2 className="px-4 pt-3 pb-1 font-medium text-ink-2">{kind === "sorts" ? "Sort by" : "Group by"}</h2>
        {picker}
      </>
    )
  return (
    <div className="p-4 pt-3">
      <div className="mb-2 flex h-7 items-center justify-between">
        <h2 className="font-medium text-ink-2">{kind === "sorts" ? "Sort by" : "Group by"}</h2>
        {onCollapse && (
          <span className="flex">
            <button type="button" className={cn(plainButton, "h-7 px-2 font-normal text-ink-2")} onClick={() => onCollapse(true)}>
              Collapse all
            </button>
            <button type="button" className={cn(plainButton, "h-7 px-2 font-normal text-ink-2")} onClick={() => onCollapse(false)}>
              Expand all
            </button>
          </span>
        )}
      </div>
      <ul className="flex flex-col gap-2">
        {list.map((item, n) => {
          const field = table.fields.find((f) => f.id === item.field)!
          const [up, down] = directions(field.type)
          const swap = (next: TableSort) => set(list.map((s) => (s === item ? next : s)))
          return (
            <li key={item.field} className="flex items-center gap-2">
              <FieldSelect fields={[field, ...free]} label="Field" value={field.id} className="h-7 w-[240px] min-w-0 shrink max-sm:flex-1" onChange={(id) => swap({ field: id })} />
              <Select value={item.down ? "down" : "up"} onValueChange={(way) => swap({ ...item, down: way === "down" })}>
                <SelectTrigger aria-label={`Order of ${field.name}`} className={cn(selectBox, "h-7 w-[120px] shrink-0")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-density="compact" className={cn(look, "min-w-32 border-0 shadow-(--elev-pop)")}>
                  <SelectItem value="up">{up}</SelectItem>
                  <SelectItem value="down">{down}</SelectItem>
                </SelectContent>
              </Select>
              {n > 0 && (
                <button type="button" aria-label={`Move ${field.name} up`} className={cn(iconButton, "ms-auto")} onClick={() => set(list.toSpliced(n - 1, 2, item, list[n - 1]))}>
                  <ArrowUpIcon play="none" />
                </button>
              )}
              <button type="button" aria-label={`Remove the ${word} on ${field.name}`} className={cn(iconButton, !n && "ms-auto")} onClick={() => set(list.filter((s) => s !== item))}>
                <XIcon play="none" />
              </button>
            </li>
          )
        })}
      </ul>
      {free.length > 0 && (kind === "sorts" || list.length < 3) && (
        <Popover open={adding} onOpenChange={setAdding}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(addLink, "-ms-1.5 mt-2 -mb-1")}>
              <PlusIcon /> {kind === "sorts" ? "Add another sort" : "Add a subgroup"}
            </button>
          </PopoverTrigger>
          <PopoverContent aria-label={kind === "sorts" ? "Add another sort" : "Add a subgroup"} align="start" data-density="compact" className={cn(pop, "w-[260px]")}>
            {picker}
          </PopoverContent>
        </Popover>
      )}
    </div>
  )
}

function Coloring({ table, view, change, onDone }: { table: WorkbookTable; view: TableView; change: ChangeView; onDone: () => void }) {
  const fields = table.fields.filter((f) => f.type === "select")
  return (
    <>
      <h2 className="px-4 pt-3 font-medium text-ink-2">Color {itemsWord(table)}</h2>
      {fields.length ? (
        <Picker
          label="Pick a field to color by"
          choices={[{ id: "none", label: "No color" }, ...fields.map((f) => ({ id: f.id, label: f.name, icon: <FieldIcon type={f.type} className="text-ink-2" /> }))]}
          value={[view.colorBy ?? "none"]}
          onChange={([id]) => change({ colorBy: !id || id === "none" ? undefined : id }, "Change the color")}
          onDone={onDone}
        />
      ) : (
        <p className="p-4 text-ink-2">A color comes from a field with one choice. Add one to this table first.</p>
      )}
    </>
  )
}

/* The picker: a list you search. Options, people, records and fields all use it. */

type Choice = { id: string; label: string; icon?: React.ReactNode; node?: React.ReactNode }

function Token({ id, field, lookup, onRemove }: { id: string; field: TableField; lookup: Lookup; onRemove?: () => void }) {
  const remove = (label: string) =>
    onRemove && (
      <button type="button" aria-label={`Remove ${label}`} className="-me-1 flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 hover:opacity-100 focus-ring-inset max-sm:size-6" onClick={onRemove}>
        <XIcon play="none" size={12} />
      </button>
    )
  if (field.type === "person") {
    const person = lookup.people.get(id)
    if (!person) return null
    return (
      <span className="inline-flex h-[22px] max-w-full shrink-0 items-center gap-1.5 rounded-full bg-fill ps-px pe-2">
        <Face person={person} size={20} />
        <span className="truncate">{person.name}</span>
        {remove(person.name)}
      </span>
    )
  }
  if (field.type === "link") {
    const name = lookup.names[field.table ?? ""]?.get(id)
    if (name === undefined) return null
    return (
      <span className="inline-flex h-[22px] max-w-full shrink-0 items-center gap-1 rounded-[3px] bg-(--link) px-1.5">
        <span className="truncate">{name || "Unnamed record"}</span>
        {remove(name)}
      </span>
    )
  }
  const option = optionOf(field, id)
  if (!option) return null
  return (
    <span className={cn("inline-flex h-[22px] max-w-full shrink-0 items-center gap-1 rounded-full px-2.5", TONES[option.tone])}>
      <span className="truncate">{option.name}</span>
      {remove(option.name)}
    </span>
  )
}

function choicesOf(field: TableField, lookup: Lookup, people: TablePerson[]): Choice[] {
  if (field.type === "person") return people.map((p) => ({ id: p.id, label: p.name, icon: <Face person={p} size={22} /> }))
  if (field.type === "link") return [...(lookup.names[field.table ?? ""] ?? [])].map(([id, name]) => ({ id, label: name || "Unnamed record" }))
  return (field.options ?? []).map((o) => ({ id: o.id, label: o.name, node: <Token id={o.id} field={field} lookup={lookup} /> }))
}

function Picker({
  label,
  placeholder = "Find an option",
  choices,
  value,
  many = false,
  start = "",
  onChange,
  onCreate,
  onDone,
  onKeyDown,
}: {
  label: string
  placeholder?: string
  choices: Choice[]
  value: string[]
  many?: boolean
  /** What is already typed when it opens. */
  start?: string
  onChange: (ids: string[]) => void
  /** Offered when no choice has the typed name. */
  onCreate?: (name: string) => void
  onDone: () => void
  onKeyDown?: (event: React.KeyboardEvent) => void
}) {
  const [query, setQuery] = React.useState(start)
  const [at, setAt] = React.useState(0)
  const list = React.useRef<HTMLUListElement>(null)
  const id = React.useId()
  const word = query.trim().toLowerCase()
  const found = choices.filter((c) => c.label.toLowerCase().includes(word))
  const rows = found.slice(0, 80)
  const canCreate = !!onCreate && !!word && !choices.some((c) => c.label.toLowerCase() === word)
  const last = rows.length - 1 + (canCreate ? 1 : 0)
  const now = Math.min(at, last)
  const pick = (n: number) => {
    if (n === rows.length) {
      onCreate?.(query.trim())
      setQuery("")
      if (!many) onDone()
      return
    }
    const choice = rows[n]
    if (!choice) return
    if (many) {
      onChange(value.includes(choice.id) ? value.filter((x) => x !== choice.id) : [...value, choice.id])
      setQuery("")
      setAt(0)
    } else {
      onChange([choice.id])
      onDone()
    }
  }
  const go = (to: number) => {
    setAt(to)
    list.current?.children[to]?.scrollIntoView({ block: "nearest" })
  }
  return (
    <div>
      <div className="p-2 pb-0">
        <input
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={now >= 0 ? `${id}-${now}` : undefined}
          placeholder={placeholder}
          value={query}
          autoFocus
          autoComplete="off"
          onFocus={(e) => e.target.setSelectionRange(start.length, start.length)}
          className={cn(input, "rounded-[3px]")}
          onChange={(e) => {
            setQuery(e.target.value)
            setAt(0)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault()
              go(e.key === "ArrowDown" ? Math.min(last, now + 1) : Math.max(0, now - 1))
            } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault()
              pick(now)
            } else if (e.key === "Backspace" && !query && many && value.length) onChange(value.slice(0, -1))
            else onKeyDown?.(e)
          }}
        />
      </div>
      <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label} aria-multiselectable={many || undefined} className="max-h-[264px] overflow-y-auto p-2">
        {rows.map((c, n) => (
          <li
            key={c.id}
            id={`${id}-${n}`}
            role="option"
            aria-selected={value.includes(c.id)}
            className={cn("flex min-h-[30px] cursor-default items-center gap-2 rounded-[3px] px-2 py-1 max-sm:min-h-11", n === now && "bg-hover")}
            onPointerMove={() => n !== now && setAt(n)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => pick(n)}
          >
            {c.icon}
            {c.node ?? <span className="truncate">{c.label}</span>}
            {value.includes(c.id) && <CheckIcon play="none" className="ms-auto shrink-0 text-ink-2" />}
          </li>
        ))}
        {canCreate && (
          <li id={`${id}-${rows.length}`} role="option" aria-selected={false} className={cn("flex min-h-[30px] cursor-default items-center gap-2 rounded-[3px] px-2 py-1 max-sm:min-h-11", now === rows.length && "bg-hover")} onPointerMove={() => setAt(rows.length)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(rows.length)}>
            <PlusIcon play="none" className="text-ink-2" /> Add “{query.trim()}”
          </li>
        )}
        {!rows.length && !canCreate && <li className="px-2 py-2 text-ink-2">Nothing here by that name.</li>}
      </ul>
      {found.length > rows.length && <p className="border-t border-line px-4 py-2 text-[12px] text-ink-2">{found.length - rows.length} more. Type to find them.</p>}
    </div>
  )
}

/* The grid */

type Spot = { record: string; field: string }
/** The first cell stays the active one while a range grows from it. */
type Selection = { anchor: Spot; focus: Spot }
type Editing = Spot & { seed: string | null }
type Band = { r0: number; r1: number; c0: number; c1: number }
type FormAt = { field: string } | { after: string | null }

const COLUMN = 180

/** Follows the pointer until it is let go. Escape gives up. */
function dragUntilUp(start: React.PointerEvent, move: (event: PointerEvent) => void, done: (event: PointerEvent | null) => void) {
  const id = start.pointerId
  const onMove = (event: PointerEvent) => event.pointerId === id && move(event)
  const stop = (event: PointerEvent | null) => {
    window.removeEventListener("pointermove", onMove)
    window.removeEventListener("pointerup", onUp)
    window.removeEventListener("pointercancel", onCancel)
    window.removeEventListener("keydown", onKey, true)
    done(event)
  }
  const onUp = (event: PointerEvent) => event.pointerId === id && stop(event)
  const onCancel = (event: PointerEvent) => event.pointerId === id && stop(null)
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return
    event.stopPropagation()
    stop(null)
  }
  window.addEventListener("pointermove", onMove)
  window.addEventListener("pointerup", onUp)
  window.addEventListener("pointercancel", onCancel)
  window.addEventListener("keydown", onKey, true)
}

/** Scrolls a pane while the pointer rests at one of its edges. The last 20px count, as the pane may end where the window does. Answers a function that stops it. */
function edgeScroll(pane: HTMLElement, at: () => { x: number; y: number }, edges: { top: number; bottom: number; start: number; end: number }, moved: () => void) {
  let frame = 0
  const speed = (over: number) => (over > 0 ? Math.min(22, 4 + over / 3) : 0)
  const tick = () => {
    const box = pane.getBoundingClientRect()
    const { x, y } = at()
    const down = speed(y - (box.bottom - edges.bottom - 20)) - speed(box.top + edges.top - y)
    const over = speed(x - (box.right - edges.end - 20)) - speed(box.left + edges.start - x)
    if (down || over) {
      const before = pane.scrollTop + pane.scrollLeft
      pane.scrollBy(over, down)
      if (pane.scrollTop + pane.scrollLeft !== before) moved()
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

function Grid({
  table,
  view,
  fields,
  shown,
  lookup,
  rowHeight,
  change,
  held,
  setHeld,
  onToggleGroup,
  hits,
  hit,
  start,
  adding,
  onAdding,
}: {
  table: WorkbookTable
  view: TableView
  fields: TableField[]
  shown: Shown
  lookup: Lookup
  rowHeight: number
  change: ChangeView
  held: Held
  setHeld: React.Dispatch<React.SetStateAction<Held>>
  onToggleGroup: (key: string) => void
  hits: Spot[]
  hit: Spot | null
  start?: ApricotTableScreenProps["defaultCells"]
  adding: boolean
  onAdding: (open: boolean) => void
}) {
  const { store, can, today, phone, openRecord, renderFile, attach, linkTo } = useKit()
  const scroller = React.useRef<HTMLDivElement>(null)
  const gridId = React.useId()
  const [selection, setSelection] = React.useState<Selection | null>(() => (start ? { anchor: start.from, focus: start.to ?? start.from } : null))
  const [editing, setEditing] = React.useState<Editing | null>(null)
  const [checked, setChecked] = React.useState<ReadonlySet<string>>(() => new Set())
  const lastChecked = React.useRef<string | null>(null)
  /** What the search last stood on. The grid selects it when the search closes. */
  const lastHit = React.useRef<Spot | null>(null)
  const [aim, setAim] = React.useState<Spot | null>(null)
  const [box, setBox] = React.useState({ top: 0, height: 900 })
  const [moved, setMoved] = React.useState(false)
  const [filling, setFilling] = React.useState<{ r0: number; r1: number } | null>(null)
  const [sizing, setSizing] = React.useState<{ field: string; width: number } | null>(null)
  const [columnAt, setColumnAt] = React.useState<{ field: string; to: number } | null>(null)
  const [rowAt, setRowAt] = React.useState<{ ids: string[]; to: number } | null>(null)
  const [menuField, setMenuField] = React.useState<string | null>(null)
  const [menuRow, setMenuRow] = React.useState<string | null>(null)
  const [form, setForm] = React.useState<FormAt | null>(null)
  const copied = React.useRef<{ text: string; types: TableFieldType[]; cells: TableValue[][] } | null>(null)
  const [said, setSaid] = React.useState("")

  /* Where everything is */
  const gutter = phone ? 48 : 84
  const widthOf = (field: TableField, n: number) => (sizing?.field === field.id ? sizing.width : (view.widths?.[field.id] ?? (n ? COLUMN : phone ? 150 : COLUMN)))
  const widths = fields.map(widthOf)
  const lefts = widths.map((_, n) => gutter + widths.slice(0, n).reduce((a, b) => a + b, 0))
  const total = gutter + widths.reduce((a, b) => a + b, 0)
  const frozen = gutter + (widths[0] ?? 0)
  const head = view.wrapNames ? 55 : 32
  const foot = 30
  const rows = React.useMemo(() => shown.items.filter((item) => item.kind === "row"), [shown])
  const rowIndex = React.useMemo(() => new Map(rows.map((row, n) => [row.record.id, n])), [rows])
  const recordById = React.useMemo(() => new Map(table.records.map((r) => [r.id, r])), [table.records])
  const columnOf = (id: string) => fields.findIndex((f) => f.id === id)
  const from = Math.max(0, itemAt(shown.items, box.top - 400))
  const to = Math.min(shown.items.length, itemAt(shown.items, box.top + box.height + 400) + 1)
  const reads = {
    filter: new Set((view.filters ?? []).filter(filterReady).map((f) => f.field)),
    sort: new Set((view.sorts ?? []).map((s) => s.field)),
    group: new Set((view.groups ?? []).map((g) => g.field)),
  }
  const arranged = reads.filter.size + reads.sort.size + reads.group.size > 0
  const canOrder = can.move && !reads.sort.size && !reads.group.size

  const band = ((): Band | null => {
    if (!selection) return null
    const r = [rowIndex.get(selection.anchor.record), rowIndex.get(selection.focus.record)]
    const c = [columnOf(selection.anchor.field), columnOf(selection.focus.field)]
    if (r[0] === undefined || r[1] === undefined || c[0] < 0 || c[1] < 0) return null
    return { r0: Math.min(r[0], r[1]), r1: Math.max(r[0], r[1]), c0: Math.min(c[0], c[1]), c1: Math.max(c[0], c[1]) }
  })()
  const many = !!band && (band.r0 !== band.r1 || band.c0 !== band.c1)
  const anchor = band ? selection!.anchor : null

  React.useEffect(() => {
    const pane = scroller.current
    if (!pane) return
    const read = () => {
      const next = { top: Math.floor(pane.scrollTop / 200) * 200, height: Math.ceil(pane.clientHeight / 200) * 200 + 200 }
      setBox((old) => (old.top === next.top && old.height === next.height ? old : next))
      setMoved(Math.abs(pane.scrollLeft) > 0)
    }
    const watch = new ResizeObserver(read)
    watch.observe(pane)
    pane.addEventListener("scroll", read, { passive: true })
    return () => {
      watch.disconnect()
      pane.removeEventListener("scroll", read)
    }
  }, [])

  const reveal = useLatest((spot: Spot) => {
    const pane = scroller.current
    const n = rowIndex.get(spot.record)
    const c = columnOf(spot.field)
    if (!pane || n === undefined) return
    const { top, height } = rows[n]
    /* The buttons that float over the end of the grid never cover the cell. */
    const room = pane.clientHeight - head - foot - (can.add ? (phone ? 56 : 44) : 0)
    if (top < pane.scrollTop) pane.scrollTop = top
    else if (top + height > pane.scrollTop + room) pane.scrollTop = top + height - room + 2
    if (c > 0) {
      const sign = getComputedStyle(pane).direction === "rtl" ? -1 : 1
      const left = Math.abs(pane.scrollLeft)
      if (lefts[c] - frozen < left) pane.scrollLeft = sign * (lefts[c] - frozen)
      else if (lefts[c] + widths[c] > left + pane.clientWidth) pane.scrollLeft = sign * (lefts[c] + widths[c] - pane.clientWidth + 2)
    }
  })
  React.useLayoutEffect(() => {
    if (aim) reveal(aim)
  }, [aim, reveal])
  React.useLayoutEffect(() => {
    if (!hit) return
    lastHit.current = hit
    reveal(hit)
  }, [hit, reveal])
  /* Adding a field from outside, such as a panel, starts at the end of the grid. */
  React.useLayoutEffect(() => {
    const pane = scroller.current
    if (adding && pane) pane.scrollLeft = (getComputedStyle(pane).direction === "rtl" ? -1 : 1) * pane.scrollWidth
  }, [adding])

  /* Selecting */
  const focusGrid = () => scroller.current?.focus({ preventScroll: true })
  const select = (next: Selection | null, follow?: Spot | null) => {
    setSelection(next)
    if (next) setHeld((all) => (Object.keys(all).some((id) => id !== next.anchor.record) ? Object.fromEntries(Object.entries(all).filter(([id]) => id === next.anchor.record)) : all))
    else setHeld({})
    if (follow) setAim({ ...follow })
  }
  const spotAt = (r: number, c: number): Spot => ({ record: rows[Math.max(0, Math.min(rows.length - 1, r))].record.id, field: fields[Math.max(0, Math.min(fields.length - 1, c))].id })
  const step = (down: number, across: number, grow = false, far = false) => {
    if (!rows.length) return
    const from = selection && band ? (grow ? selection.focus : selection.anchor) : null
    if (!from) {
      const first = spotAt(0, 0)
      return select({ anchor: first, focus: first }, first)
    }
    const r = rowIndex.get(from.record)!
    const c = columnOf(from.field)
    const next = spotAt(far && down ? (down < 0 ? 0 : rows.length - 1) : r + down, far && across ? (across < 0 ? 0 : fields.length - 1) : c + across)
    select(grow ? { anchor: selection!.anchor, focus: next } : { anchor: next, focus: next }, next)
  }
  /** The cell under a point, or the nearest one. */
  const nearest = (x: number, y: number) => {
    const pane = scroller.current!
    const area = pane.getBoundingClientRect()
    const rtl = getComputedStyle(pane).direction === "rtl"
    const across = rtl ? area.right - x : x - area.left
    const left = across < frozen && across > 0 && moved ? across : across + Math.abs(pane.scrollLeft)
    const top = y - area.top - head + pane.scrollTop
    let c = lefts.findLastIndex((l) => l <= left)
    if (c < 0) c = 0
    let r = rows.findIndex((row) => row.top + row.height > top)
    if (r < 0) r = rows.length - 1
    return { r, c }
  }

  /* Changing */
  const hold = (ids: string[]) => {
    if (!arranged) return
    setHeld((all) => ({ ...all, ...Object.fromEntries(ids.flatMap((id) => (id in all || !recordById.has(id) ? [] : [[id, { was: recordById.get(id)! }]]))) }))
  }
  const write = (label: string, cells: { record: string; field: string; value: TableValue }[], more: Step[] = []) => {
    const changes = cells.map((c): CellChange => ({ record: c.record, field: c.field, before: recordById.get(c.record)?.values[c.field] ?? null, after: c.value }))
    hold([...new Set(cells.map((c) => c.record))])
    store.run(label, [...more, ...cellSteps(store.state.tables, table, changes)])
  }
  /** What the filters of the view ask of a new record, so that it does not vanish at once. */
  const asked = () => {
    const values: TableValues = {}
    if (view.join === "or") return values
    for (const filter of view.filters ?? []) {
      const field = table.fields.find((f) => f.id === filter.field)
      if (!field || !filterReady(filter)) continue
      const one = Array.isArray(filter.value) ? filter.value[0] : filter.value
      if (field.type === "checkbox") values[field.id] = one === "true"
      else if (field.type === "select" && (filter.is === "is" || filter.is === "anyOf")) values[field.id] = one
      else if ((field.type === "multiSelect" || field.type === "person") && (filter.is === "anyOf" || filter.is === "allOf")) values[field.id] = Array.isArray(filter.value) ? (filter.is === "allOf" ? filter.value : [filter.value[0]]) : null
      else if (field.type === "text" && filter.is === "is") values[field.id] = one
      else if (field.type === "date" && filter.is === "is" && one) values[field.id] = /^-?\d{1,3}$/.test(one) ? addDays(today, Number(one)) : one
    }
    return values
  }
  /* A phone has no keys to type with until a field has the focus, so there the new record opens. */
  const add = (preset: TableValues = {}, after?: string | null, before?: string, opens = phone) => {
    if (!can.add) return
    const record: TableRecord = { id: newId("record"), values: { ...asked(), ...preset } }
    const near = before ?? after
    const n = near ? table.records.findIndex((r) => r.id === near) : -1
    const at = n < 0 ? table.records.length : before ? n : n + 1
    const above = before ? (rows[(rowIndex.get(before) ?? 0) - 1]?.record.id ?? null) : after
    store.run(`Add a ${itemWord(table)}`, [{ kind: "add", table: table.id, records: [record], at: [at] }])
    setHeld({ [record.id]: { was: null, after: above } })
    const spot = { record: record.id, field: fields[0].id }
    setSelection({ anchor: spot, focus: spot })
    setAim(spot)
    if (opens) openRecord({ table: table.id, record: record.id })
    else focusGrid()
  }
  const remove = (ids: string[]) => {
    const gone = new Set(ids)
    const records = table.records.filter((r) => gone.has(r.id))
    if (!can.remove || !records.length) return
    const label = `Delete ${plural(records.length, itemWord(table), itemsWord(table))}`
    store.run(label, [{ kind: "drop", table: table.id, records, at: records.map((r) => table.records.indexOf(r)) }])
    setChecked(new Set())
    select(null)
    offerUndo(store, `${plural(records.length, itemWord(table), itemsWord(table))} deleted`)
  }
  const duplicate = (ids: string[]) => {
    const records = ids.flatMap((id) => {
      const record = recordById.get(id)
      return record ? [{ id: newId("record"), values: record.values }] : []
    })
    const at = Math.max(...ids.map((id) => table.records.findIndex((r) => r.id === id))) + 1
    store.run(`Duplicate ${plural(records.length, itemWord(table), itemsWord(table))}`, [{ kind: "add", table: table.id, records, at: records.map((_, n) => at + n) }])
    setHeld(Object.fromEntries(records.map((r, n) => [r.id, { was: null, after: n ? records[n - 1].id : ids[ids.length - 1] }])))
  }
  const moveRows = (ids: string[], before: string | null) => {
    const going = new Set(ids)
    const order = table.records.map((r) => r.id)
    const rest = order.filter((id) => !going.has(id))
    const at = before === null ? rest.length : rest.indexOf(before)
    const after = [...rest.slice(0, at), ...order.filter((id) => going.has(id)), ...rest.slice(at)]
    if (after.join() !== order.join()) store.run(`Move ${plural(ids.length, itemWord(table), itemsWord(table))}`, [{ kind: "order", table: table.id, before: order, after }])
  }
  const chosen = () => (checked.size ? rows.filter((row) => checked.has(row.record.id)).map((row) => row.record.id) : [])

  /* The clipboard */
  const cellsIn = ({ r0, r1, c0, c1 }: Band) => rows.slice(r0, r1 + 1).map((row) => fields.slice(c0, c1 + 1).map((field) => row.record.values[field.id] ?? null))
  const textOf = (where: Band) => {
    const cells = cellsIn(where)
    const names = fields.slice(where.c0, where.c1 + 1)
    const text = cells.map((line) => line.map((value, n) => cellText(value, names[n], lookup)))
    copied.current = { text: toLines(text), types: names.map((f) => f.type), cells }
    return text
  }
  /** What copy takes: the ticked records when there are any, or else the selected cells. */
  const copyText = () => {
    const ids = chosen()
    if (ids.length > 0 && !many) {
      copied.current = null
      return ids.map((id) => fields.map((field) => cellText(recordById.get(id)?.values[field.id], field, lookup)))
    }
    return band && textOf(band)
  }
  const clear = (where: Band, label = "Clear the cells") => {
    if (!can.edit) return
    write(label, rows.slice(where.r0, where.r1 + 1).flatMap((row) => fields.slice(where.c0, where.c1 + 1).map((field) => ({ record: row.record.id, field: field.id, value: null }))))
  }
  const paste = (text: string) => {
    if (!band || !can.edit || !text) return
    const lines = readLines(text)
    const rich = copied.current?.text === toLines(lines) ? copied.current : null
    const wide = Math.max(...lines.map((line) => line.length))
    const area = { rows: band.r1 - band.r0 + 1, columns: band.c1 - band.c0 + 1 }
    /* A copy that fits the selection a whole number of times fills all of it. */
    const tall = area.rows % lines.length === 0 ? area.rows : lines.length
    const across = Math.min(area.columns % wide === 0 ? area.columns : wide, fields.length - band.c0)
    let nextFields = table.fields
    const made: TableRecord[] = []
    const changes: { record: string; field: string; value: TableValue }[] = []
    let skipped = 0
    for (let i = 0; i < tall; i++) {
      const row = rows[band.r0 + i]
      if (!row && !can.add) break
      const values: TableValues = {}
      for (let j = 0; j < across; j++) {
        const id = fields[band.c0 + j].id
        const field = nextFields.find((f) => f.id === id)!
        const [r, c] = [i % lines.length, j % wide]
        const createOption = can.fields
          ? (name: string) => {
              const now = nextFields.find((f) => f.id === id)!
              const same = now.options?.find((o) => o.name.toLowerCase() === name.toLowerCase())
              if (same) return same.id
              const option: TableOption = { id: newId("option"), name, tone: TONE_NAMES[(now.options?.length ?? 0) % 10] }
              nextFields = nextFields.map((f) => (f.id === id ? { ...f, options: [...(f.options ?? []), option] } : f))
              return option.id
            }
          : undefined
        const isSame = !!rich && ((rich.types[c] === field.type && !["select", "multiSelect", "link"].includes(field.type)) || (isNumeric(rich.types[c]) && isNumeric(field.type) && field.type !== "rating"))
        const value = isSame ? rich.cells[r][c] : readCell(lines[r][c] ?? "", field, lookup, today, createOption)
        if (value === undefined) skipped++
        else if (row) changes.push({ record: row.record.id, field: id, value })
        else values[id] = value
      }
      if (!row) made.push({ id: newId("record"), values: { ...asked(), ...values } })
    }
    const more: Step[] = []
    if (nextFields !== table.fields) more.push({ kind: "fields", table: table.id, before: table.fields, after: nextFields })
    if (made.length) {
      const at = arranged ? table.records.length : table.records.findIndex((r) => r.id === rows[rows.length - 1].record.id) + 1
      more.push({ kind: "add", table: table.id, records: made, at: made.map((_, n) => at + n) })
    }
    write("Paste", changes, more)
    if (made.length) setHeld((all) => ({ ...all, ...Object.fromEntries(made.map((r, n) => [r.id, { was: null, after: n ? made[n - 1].id : (rows.at(-1)?.record.id ?? null) }])) }))
    const last = made.at(-1)?.id ?? rows[band.r0 + tall - 1]?.record.id
    if (last) setSelection({ anchor: spotAt(band.r0, band.c0), focus: { record: last, field: fields[band.c0 + across - 1].id } })
    setSaid(`${plural(changes.length + made.length * across, "cell", "cells")} pasted`)
    if (skipped) toast(`${plural(skipped, "cell was", "cells were")} left out`, { id: "apricot-paste", description: "The field cannot hold what was pasted there." })
  }
  const fill = (source: Band, target: { r0: number; r1: number }) => {
    if (!can.edit) return
    const up = target.r0 < source.r0
    const lines = up ? rows.slice(target.r0, source.r0).reverse() : rows.slice(source.r1 + 1, target.r1 + 1)
    if (!lines.length) return
    const cells = cellsIn(source)
    write(
      "Fill",
      fields.slice(source.c0, source.c1 + 1).flatMap((field, n) => fillSeries(cells.map((line) => line[n]), lines.length, up).map((value, i) => ({ record: lines[i].record.id, field: field.id, value })))
    )
    const [a, b] = [spotAt(Math.min(source.r0, target.r0), source.c0), spotAt(Math.max(source.r1, target.r1), source.c1)]
    setSelection(up ? { anchor: b, focus: a } : { anchor: a, focus: b })
  }

  /* Editing */
  const beginEdit = (spot: Spot, seed: string | null) => {
    const field = fields[columnOf(spot.field)]
    if (!can.edit || !field) return
    if (field.type === "checkbox") {
      write(`Edit ${field.name}`, [{ ...spot, value: recordById.get(spot.record)?.values[field.id] !== true }])
      return
    }
    if (field.type === "rating") {
      const digit = Number(seed)
      if (seed && digit >= 0) write(`Edit ${field.name}`, [{ ...spot, value: Math.min(digit, field.max ?? 5) || null }])
      return
    }
    flushSync(() => setEditing({ ...spot, seed }))
  }
  const finishEdit = useLatest((value: TableValue | undefined, go: Go, options?: TableOption[]) => {
    if (!editing) return
    const field = table.fields.find((f) => f.id === editing.field)
    setEditing(null)
    if (value !== undefined && field) {
      const more: Step[] = options ? [{ kind: "fields", table: table.id, before: table.fields, after: table.fields.map((f) => (f.id === field.id ? { ...f, options } : f)) }] : []
      write(`Edit ${field.name}`, [{ record: editing.record, field: editing.field, value }], more)
    }
    if (go !== null || !document.activeElement || document.activeElement === document.body || scroller.current?.contains(document.activeElement)) focusGrid()
    if (go === "down") step(1, 0)
    if (go === "right") step(0, 1)
    if (go === "left") step(0, -1)
  })
  const cancelEdit = useLatest(() => {
    setEditing(null)
    focusGrid()
  })
  const act = useLatest((what: string, spot: Spot, detail: string) => {
    const field = table.fields.find((f) => f.id === spot.field)
    const value = recordById.get(spot.record)?.values[spot.field]
    if (what === "expand") openRecord({ table: table.id, record: spot.record })
    if (what === "tick" && field && can.edit) write(`Edit ${field.name}`, [{ ...spot, value: value !== true }])
    if (what === "star" && field && can.edit) write(`Edit ${field.name}`, [{ ...spot, value: Number(detail) === value ? null : Number(detail) }])
    if (what === "open" && field?.table) openRecord({ table: field.table, record: detail })
    if (what === "file") beginEdit(spot, null)
  })
  const check = (id: string, grow: boolean) => {
    const on = !checked.has(id)
    const [a, b] = [rowIndex.get(lastChecked.current ?? ""), rowIndex.get(id)]
    const ids = grow && a !== undefined && b !== undefined ? rows.slice(Math.min(a, b), Math.max(a, b) + 1).map((row) => row.record.id) : [id]
    lastChecked.current = id
    setChecked((all) => {
      const next = new Set(all)
      ids.forEach((x) => (on ? next.add(x) : next.delete(x)))
      return next
    })
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.target !== event.currentTarget || editing) return
    const command = event.metaKey || event.ctrlKey
    const key = event.key
    const spot = anchor
    const done = () => event.preventDefault()
    if (key === "ArrowDown" && event.altKey && spot) return done(), setMenuField(spot.field)
    if (key.startsWith("Arrow")) {
      const flip = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
      done()
      return step(key === "ArrowDown" ? 1 : key === "ArrowUp" ? -1 : 0, key === "ArrowRight" ? flip : key === "ArrowLeft" ? -flip : 0, event.shiftKey, command)
    }
    if (key === "Tab" && spot) {
      const c = columnOf(spot.field)
      const r = rowIndex.get(spot.record)!
      /* Past the first or the last cell, Tab leaves the grid. */
      if (event.shiftKey ? !c && !r : c === fields.length - 1 && r === rows.length - 1) return
      done()
      if (event.shiftKey ? !c : c === fields.length - 1) {
        const next = spotAt(r + (event.shiftKey ? -1 : 1), event.shiftKey ? fields.length - 1 : 0)
        return select({ anchor: next, focus: next }, next)
      }
      return step(0, event.shiftKey ? -1 : 1)
    }
    if (key === "Home" || key === "End") return done(), step(command ? (key === "Home" ? -1 : 1) : 0, key === "Home" ? -1 : 1, event.shiftKey, true)
    if (key === "PageDown" || key === "PageUp") return done(), step((key === "PageDown" ? 1 : -1) * Math.max(1, Math.floor((box.height - 300) / rowHeight)), 0, event.shiftKey)
    if (command && key.toLowerCase() === "a" && rows.length) return done(), setSelection({ anchor: spotAt(0, 0), focus: spotAt(rows.length - 1, fields.length - 1) })
    if (command && key.toLowerCase() === "d" && band) {
      done()
      return band.r1 > band.r0 ? fill({ ...band, r1: band.r0 }, band) : band.r0 > 0 ? write("Fill", fields.slice(band.c0, band.c1 + 1).map((f) => ({ record: rows[band.r0].record.id, field: f.id, value: rows[band.r0 - 1].record.values[f.id] ?? null }))) : undefined
    }
    if (command || event.altKey) return
    if (key === "Escape") {
      if (checked.size) setChecked(new Set())
      else if (selection && many) setSelection({ anchor: selection.anchor, focus: selection.anchor })
      else select(null)
      return
    }
    if ((key === "Delete" || key === "Backspace") && checked.size && !many) return done(), remove(chosen())
    if (!spot || !band) return
    if (key === "Enter" && event.shiftKey) return done(), add({}, spot.record)
    if (key === "Enter" || key === "F2") return done(), beginEdit(spot, null)
    if (key === " ") return done(), openRecord({ table: table.id, record: spot.record })
    if (key === "Delete" || key === "Backspace") return done(), clear(band)
    if (key.length !== 1 || event.nativeEvent.isComposing) return
    /* The editor opens before the letter lands, so the browser writes it there itself. */
    const type = fields[columnOf(spot.field)].type
    const lists = type === "select" || type === "multiSelect" || type === "person" || type === "link" || type === "attachment"
    if (lists || type === "checkbox" || type === "rating") done()
    beginEdit(spot, lists || type === "rating" ? key : "")
  }

  /* Whether a finger made this press. The click itself can't say: Safari's engine calls it a mouse. */
  const finger = React.useRef(false)
  const onPointerDown = (event: React.PointerEvent) => {
    const target = event.target as HTMLElement
    finger.current = event.pointerType === "touch"
    if (event.button || event.pointerType === "touch" || !scroller.current?.contains(target) || target.closest("[data-editor]")) return
    const at = { x: event.clientX, y: event.clientY }
    const edges = { top: head, bottom: foot, start: frozen, end: 0 }
    if (target.closest("[data-fill]") && band) {
      const source = band
      const read = () => {
        const { r } = nearest(at.x, at.y)
        setFilling(r > source.r1 ? { r0: source.r0, r1: r } : r < source.r0 ? { r0: r, r1: source.r1 } : null)
        return r
      }
      const stop = edgeScroll(scroller.current, () => at, { ...edges, start: -1e4, end: -1e4 }, read)
      return dragUntilUp(
        event,
        (e) => {
          at.x = e.clientX
          at.y = e.clientY
          read()
        },
        (e) => {
          stop()
          const r = e ? read() : source.r0
          setFilling(null)
          if (r > source.r1) fill(source, { r0: source.r0, r1: r })
          else if (r < source.r0) fill(source, { r0: r, r1: source.r1 })
        }
      )
    }
    const row = target.closest<HTMLElement>("[data-row]")?.dataset.row
    if (target.closest("[data-grip]") && row && canOrder) {
      const ids = checked.has(row) ? chosen() : [row]
      const read = () => {
        const pane = scroller.current!.getBoundingClientRect()
        const y = at.y - pane.top - head + scroller.current!.scrollTop
        const n = rows.findIndex((r) => r.top + r.height / 2 > y)
        const to = n < 0 ? rows.length : n
        setRowAt({ ids, to })
        return to
      }
      const stop = edgeScroll(scroller.current, () => at, { ...edges, start: -1e4, end: -1e4 }, read)
      return dragUntilUp(
        event,
        (e) => {
          at.x = e.clientX
          at.y = e.clientY
          read()
        },
        (e) => {
          stop()
          if (e) moveRows(ids, rows.slice(read()).find((r) => !ids.includes(r.record.id))?.record.id ?? null)
          setRowAt(null)
        }
      )
    }
    const field = target.closest<HTMLElement>("[data-cell]")?.dataset.cell
    if (!row || !field) return
    const spot = { record: row, field }
    if (event.shiftKey && selection) return setSelection({ anchor: selection.anchor, focus: spot })
    select({ anchor: spot, focus: spot })
    if (target.closest("button,a")) return
    const read = () => {
      const { r, c } = nearest(at.x, at.y)
      const focus = spotAt(r, c)
      setSelection((old) => (old && old.focus.record === focus.record && old.focus.field === focus.field ? old : { anchor: spot, focus }))
    }
    let far = false
    let stop = () => {}
    dragUntilUp(
      event,
      (e) => {
        at.x = e.clientX
        at.y = e.clientY
        if (!far && Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) < 4) return
        if (!far && scroller.current) stop = edgeScroll(scroller.current, () => at, edges, read)
        far = true
        read()
      },
      () => stop()
    )
  }

  const onClick = (event: React.MouseEvent) => {
    const target = event.target as HTMLElement
    if (!scroller.current?.contains(target) || target.closest("[data-editor]")) return
    const row = target.closest<HTMLElement>("[data-row]")?.dataset.row
    if (!row) return
    if (target.closest("[data-check]")) return check(row, event.shiftKey)
    const field = target.closest<HTMLElement>("[data-cell]")?.dataset.cell
    const button = target.closest<HTMLElement>("[data-act]")
    if (button) return act(button.dataset.act!, { record: row, field: field ?? "" }, button.dataset.detail ?? "")
    if (!field) return phone ? openRecord({ table: table.id, record: row }) : undefined
    const spot = { record: row, field }
    const same = anchor?.record === row && anchor.field === field
    const anchorLink = target.closest("a")
    if (anchorLink && !same) event.preventDefault()
    if (!finger.current || anchorLink) return
    if (same && !many) beginEdit(spot, null)
    else select({ anchor: spot, focus: spot })
  }

  /* Fields */
  const setFields = (label: string, after: TableField[], order?: string[], cells: Step[] = []) => {
    const steps: Step[] = [{ kind: "fields", table: table.id, before: table.fields, after }]
    if (order) steps.push({ kind: "views", table: table.id, before: table.views, after: table.views.map((v) => (v.id === view.id ? { ...v, order } : v)) })
    store.run(label, [...steps, ...cells])
  }
  const saveField = (field: TableField, options?: Step[]) => {
    const old = table.fields.find((f) => f.id === field.id)
    if (old) return setFields(`Edit ${old.name}`, table.fields.map((f) => (f.id === field.id ? field : f)), undefined, options)
    const ids = viewFields(table, view).slice(1).map((f) => f.id)
    const after = form && "after" in form ? form.after : null
    const at = after === null ? ids.length : ids.indexOf(after) + 1
    setFields(`Add ${field.name}`, [...table.fields, field], [...ids.slice(0, at), field.id, ...ids.slice(at)])
  }
  const closeForm = () => {
    setForm(null)
    onAdding(false)
  }
  const moveField = (id: string, by: number) => {
    const ids = viewFields(table, view).slice(1).map((f) => f.id)
    const [at, other] = [ids.indexOf(id), ids.indexOf(fields[columnOf(id) + by]?.id)]
    if (other < 0) return
    ids.splice(other, 0, ids.splice(at, 1)[0])
    change({ order: ids }, "Move a field")
  }
  const onHeaderDown = useLatest((event: React.PointerEvent, field: TableField, n: number) => {
    if (event.button || event.pointerType === "touch") return
    const target = event.target as HTMLElement
    if (target.closest("[data-size]")) {
      const startWidth = widths[n]
      const flip = getComputedStyle(target).direction === "rtl" ? -1 : 1
      let width = startWidth
      return dragUntilUp(
        event,
        (e) => {
          width = Math.max(64, Math.min(700, startWidth + (e.clientX - event.clientX) * flip))
          setSizing({ field: field.id, width })
        },
        (e) => {
          setSizing(null)
          if (e && width !== startWidth) change({ widths: { ...view.widths, [field.id]: Math.round(width) } }, `Resize ${field.name}`)
        }
      )
    }
    if (target.closest("button")) return
    if (rows.length) {
      const [first, last] = [spotAt(0, n), spotAt(rows.length - 1, n)]
      if (event.shiftKey && selection) setSelection({ anchor: spotAt(0, columnOf(selection.anchor.field)), focus: last })
      else select({ anchor: first, focus: last })
    }
    if (!n) return
    let to = n
    dragUntilUp(
      event,
      (e) => {
        if (to === n && Math.abs(e.clientX - event.clientX) < 5) return
        const { c } = nearest(e.clientX, e.clientY)
        to = Math.max(1, c)
        setColumnAt({ field: field.id, to })
      },
      (e) => {
        setColumnAt(null)
        if (e && to !== n) moveField(field.id, to - n)
      }
    )
  })

  const menuFor = menuRow ? recordById.get(menuRow) : undefined
  const menuIds = menuRow && checked.has(menuRow) ? chosen() : menuRow ? [menuRow] : []
  const menuAt = menuRow ? (rowIndex.get(menuRow) ?? -1) : -1
  const activeHeld = anchor && held[anchor.record]
  const leaves = !!activeHeld && !!anchor && (() => {
    const record = recordById.get(anchor.record)
    const filters = (view.filters ?? []).filter(filterReady)
    const pass = (f: TableFilter) => {
      const field = table.fields.find((x) => x.id === f.field)
      return !field || !record || passes(f, record, field, lookup, today)
    }
    return filters.length > 0 && !(view.join === "or" ? filters.some(pass) : filters.every(pass))
  })()
  const hitRows = new Map<string, string>()
  for (const h of hits) hitRows.set(h.record, `${hitRows.get(h.record) ?? ""} ${h.field}`)
  const cellId = (spot: Spot) => `${gridId}-${spot.record}-${spot.field}`
  const activeShown = anchor && rows[rowIndex.get(anchor.record)!] && (() => {
    const row = rows[rowIndex.get(anchor.record)!]
    return row.top + row.height >= box.top - 400 && row.top <= box.top + box.height + 400
  })()
  const widthKey = widths.join()
  const columnWidths = React.useMemo(() => widthKey.split(",").map(Number), [widthKey])
  const tints = fields.map((f) => (reads.sort.has(f.id) ? "s" : reads.group.has(f.id) ? "g" : reads.filter.has(f.id) ? "f" : "-")).join("")
  const colorField = table.fields.find((f) => f.id === view.colorBy)
  const allChecked = rows.length > 0 && rows.every((row) => checked.has(row.record.id))
  const count = table.records.length - shown.filtered

  const headerCell = (field: TableField, n: number) => {
    const formHere = (form && "field" in form && form.field === field.id) || (form && "after" in form && form.after === field.id)
    return (
      <Popover key={field.id} open={!!formHere} onOpenChange={(on) => !on && closeForm()}>
        <PopoverAnchor asChild>
          <div
            role="columnheader"
            aria-colindex={n + 2}
            aria-sort={view.sorts?.[0]?.field === field.id ? (view.sorts[0].down ? "descending" : "ascending") : undefined}
            className={cn(
              "group/head relative flex shrink-0 gap-[3px] ps-2 pe-1.5 pt-[7px] font-medium",
              n > 0 && "border-e border-(--rule)",
              reads.sort.has(field.id) && "bg-(--sort-soft)/40",
              columnAt?.field === field.id && "opacity-50",
              band && many && n >= band.c0 && n <= band.c1 && band.r0 === 0 && band.r1 === rows.length - 1 && "bg-(--pick)"
            )}
            style={{ width: widths[n] }}
            onPointerDown={(e) => onHeaderDown(e, field, n)}
            onDoubleClick={() => can.fields && setForm({ field: field.id })}
            onContextMenu={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setMenuField(field.id)
            }}
          >
            <FieldIcon type={field.type} className="text-ink [&_svg]:mx-px [&_svg]:size-3.5" />
            <span className={cn("min-w-0 flex-1", view.wrapNames ? "line-clamp-2" : "truncate")}>{field.name}</span>
            {field.description && (
              <Tip label={field.description}>
                <button type="button" tabIndex={-1} aria-label={`About ${field.name}`} className="flex h-[18px] shrink-0 items-center text-ink-3">
                  <CircleHelpIcon play="none" size={14} />
                </button>
              </Tip>
            )}
            <ColumnMenu
              view={view}
              field={field}
              first={!n}
              last={n === fields.length - 1}
              open={menuField === field.id}
              tabbable={anchor ? anchor.field === field.id : !n}
              onOpenChange={(on) => setMenuField(on ? field.id : null)}
              change={change}
              onEdit={() => setForm({ field: field.id })}
              onInsert={() => setForm({ after: n ? field.id : null })}
              onMove={(by) => moveField(field.id, by)}
              onDuplicate={() => {
                const copy = { ...field, id: newId("field"), name: `${field.name} copy`, back: undefined }
                const cells = table.records.flatMap((r) => (isEmpty(r.values[field.id]) ? [] : [{ record: r.id, field: copy.id, before: null, after: r.values[field.id]! }]))
                const ids = viewFields(table, view).slice(1).map((f) => f.id)
                ids.splice(ids.indexOf(field.id) + 1, 0, copy.id)
                setFields(`Duplicate ${field.name}`, [...table.fields, copy], ids, [{ kind: "cells", table: table.id, cells }])
              }}
              onDelete={() => {
                select(null)
                setFields(`Delete ${field.name}`, table.fields.filter((f) => f.id !== field.id))
              }}
              onClosed={focusGrid}
            />
            <span data-size aria-hidden className="absolute inset-y-0 -end-[5px] z-10 w-[9px] cursor-col-resize touch-none after:absolute after:inset-y-0 after:start-[3px] after:w-[3px] after:bg-brand after:opacity-0 hover:after:opacity-100 max-sm:hidden" />
          </div>
        </PopoverAnchor>
        <PopoverContent aria-label={form && "field" in form ? "Edit field" : "New field"} align="start" sideOffset={2} data-density="compact" className={cn(pop, "w-[400px]")}>
          {formHere && <FieldForm key={field.id} table={table} field={form && "field" in form ? field : undefined} lookup={lookup} onSave={saveField} onClose={closeForm} />}
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <div
            ref={scroller}
            role="grid"
            tabIndex={0}
            aria-label={`${table.name}, ${view.name}`}
            aria-rowcount={rows.length + 1}
            aria-colcount={fields.length + (can.fields ? 2 : 1)}
            aria-multiselectable
            aria-activedescendant={anchor && activeShown ? cellId(anchor) : undefined}
            className={cn("absolute inset-0 overflow-auto overscroll-none bg-canvas outline-none [overflow-anchor:none] focus-visible:shadow-none select-none", !anchor && "focus-ring-inset")}
            onKeyDown={onKeyDown}
            onFocus={(e) => {
              const spot = lastHit.current
              if (e.target !== e.currentTarget || !spot) return
              lastHit.current = null
              if (rowIndex.has(spot.record)) select({ anchor: spot, focus: spot })
            }}
            onPointerDown={onPointerDown}
            onMouseDown={(e) => {
              const target = e.target as HTMLElement
              if (e.button || !scroller.current?.contains(target) || target.closest("[data-editor],input,textarea,[data-tab]")) return
              if (!target.closest("[data-row],[role=columnheader]")) return
              e.preventDefault()
              focusGrid()
            }}
            onClick={onClick}
            onDoubleClick={(e) => {
              const target = e.target as HTMLElement
              const row = target.closest<HTMLElement>("[data-row]")?.dataset.row
              const field = target.closest<HTMLElement>("[data-cell]")?.dataset.cell
              if (row && field && !editing && !target.closest("[data-act],[data-editor]") && fields[columnOf(field)]?.type !== "checkbox") beginEdit({ record: row, field }, null)
            }}
            onContextMenu={(e) => {
              const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]")?.dataset.row
              if (!row || editing) return e.preventDefault()
              const field = (e.target as HTMLElement).closest<HTMLElement>("[data-cell]")?.dataset.cell
              setMenuRow(row)
              const n = rowIndex.get(row)!
              const c = field ? columnOf(field) : 0
              if (field && !(band && n >= band.r0 && n <= band.r1 && c >= band.c0 && c <= band.c1)) select({ anchor: { record: row, field }, focus: { record: row, field } })
            }}
            onCopy={(e) => {
              const text = e.target === e.currentTarget && copyText()
              if (!text) return
              e.preventDefault()
              e.clipboardData.setData("text/plain", toLines(text))
              e.clipboardData.setData("text/html", toHtml(text))
              setSaid(`${plural(text.length * (text[0]?.length ?? 0), "cell", "cells")} copied`)
            }}
            onCut={(e) => {
              const text = e.target === e.currentTarget && band && textOf(band)
              if (!text || !band) return
              e.preventDefault()
              e.clipboardData.setData("text/plain", toLines(text))
              e.clipboardData.setData("text/html", toHtml(text))
              clear(band, "Cut the cells")
            }}
            onPaste={(e) => {
              if (e.target !== e.currentTarget) return
              e.preventDefault()
              paste(e.clipboardData.getData("text/plain"))
            }}
            onDragOver={(e) => {
              if (can.attach && e.dataTransfer.types.includes("Files")) e.preventDefault()
            }}
            onDrop={async (e) => {
              const target = e.target as HTMLElement
              const row = target.closest<HTMLElement>("[data-row]")?.dataset.row
              const field = fields.find((f) => f.id === target.closest<HTMLElement>("[data-cell]")?.dataset.cell)
              if (!e.dataTransfer.files.length) return
              e.preventDefault()
              if (!row || field?.type !== "attachment") return
              const files = await attach([...e.dataTransfer.files])
              if (files.length) write("Attach files", [{ record: row, field: field.id, value: [...filesOf(recordById.get(row)?.values[field.id]), ...files] }])
            }}
          >
            <div className="relative flex min-h-full flex-col" style={{ width: `max(100%, ${total + 94}px)` }}>
              <div role="row" aria-rowindex={1} className="sticky top-0 z-30 flex w-fit shrink-0 border-b border-(--line-strong) bg-page" style={{ height: head }}>
                <div className="sticky start-0 z-20 flex bg-page">
                  <div role="gridcell" aria-colindex={1} className="relative shrink-0" style={{ width: gutter }}>
                    <button type="button" role="checkbox" aria-checked={allChecked ? true : checked.size ? "mixed" : false} aria-label="Select every record" className={cn("absolute top-0 flex h-8 items-center justify-center focus-ring-inset", phone ? "start-0 w-12" : "start-3 w-8")} onClick={() => setChecked(allChecked ? new Set() : new Set(rows.map((row) => row.record.id)))}>
                      <Box on={allChecked ? true : checked.size ? "some" : false} />
                    </button>
                  </div>
                  {fields[0] && headerCell(fields[0], 0)}
                </div>
                {fields.slice(1).map((field, n) => headerCell(field, n + 1))}
                {can.fields && (
                  <Popover open={adding || (!!form && "after" in form && form.after === null)} onOpenChange={(on) => (on ? onAdding(true) : closeForm())}>
                    <div role="gridcell" aria-colindex={fields.length + 2} className="flex shrink-0">
                      <PopoverTrigger asChild>
                        <button type="button" data-tab aria-label="Add a field" className="flex w-[94px] shrink-0 items-center justify-center border-e border-(--rule) hover:bg-(--point) focus-ring-inset">
                          <PlusIcon />
                        </button>
                      </PopoverTrigger>
                    </div>
                    <PopoverContent aria-label="New field" align="end" sideOffset={2} data-density="compact" className={cn(pop, "w-[400px]")}>
                      <FieldForm table={table} lookup={lookup} onSave={saveField} onClose={closeForm} />
                    </PopoverContent>
                  </Popover>
                )}
              </div>

              <div role="rowgroup" className="relative flex-1" style={{ minHeight: shown.height + 56 }}>
                {shown.items.slice(from, to).map((item) => {
                  if (item.kind === "group") return <GroupRow key={item.key} item={item} fields={fields} widths={widths} gutter={gutter} tints={tints} view={view} lookup={lookup} onToggle={onToggleGroup} />
                  if (item.kind === "add")
                    return (
                      <div key={item.key} role="row" className="absolute start-0 flex border-b border-(--rule) bg-page" style={{ top: item.top, height: item.height, width: arranged || !fields.length ? total : `max(100%, ${total}px)` }}>
                        <button type="button" data-tab role="gridcell" aria-label={`Add a ${itemWord(table)}`} className="flex h-full w-full items-center hover:bg-(--point) focus-ring-inset" onClick={() => add(item.preset, item.last)}>
                          <span className="sticky start-0 flex justify-center" style={{ width: phone ? 48 : 56 }}>
                            <PlusIcon play="none" />
                          </span>
                        </button>
                      </div>
                    )
                  const n = rowIndex.get(item.record.id)!
                  const inBand = band && n >= band.r0 && n <= band.r1
                  const isAnchor = anchor?.record === item.record.id
                  return (
                    <Row
                      key={item.record.id}
                      gridId={gridId}
                      record={item.record}
                      number={item.number}
                      index={n}
                      top={item.top}
                      height={item.height}
                      gutter={gutter}
                      phone={phone}
                      fields={fields}
                      widths={columnWidths}
                      tints={tints}
                      color={colorField && optionOf(colorField, String(item.record.values[colorField.id] ?? ""))?.tone}
                      lookup={lookup}
                      active={isAnchor && anchor ? columnOf(anchor.field) : -1}
                      picked={inBand && many ? `${band.c0}-${band.c1}` : ""}
                      handle={can.edit && band && n === band.r1 && !filling && !editing && !phone ? band.c1 : -1}
                      filling={filling && band && n >= filling.r0 && n <= filling.r1 && (n < band.r0 || n > band.r1) ? `${band.c0}-${band.c1}` : ""}
                      checked={checked.has(item.record.id)}
                      dragged={!!rowAt?.ids.includes(item.record.id)}
                      hits={hitRows.get(item.record.id) ?? ""}
                      hit={hit?.record === item.record.id ? hit.field : ""}
                      editing={editing?.record === item.record.id ? editing : null}
                      comments={item.record.comments?.length ?? 0}
                      canOrder={canOrder}
                      canEdit={can.edit}
                      renderFile={renderFile}
                      finish={finishEdit}
                      cancel={cancelEdit}
                    />
                  )
                })}
                {rowAt && <span aria-hidden className="absolute start-0 z-20 h-0.5 bg-brand" style={{ top: (rows[rowAt.to]?.top ?? (rows.at(-1)?.top ?? 0) + rowHeight) - 1, width: total }} />}
              </div>

              {columnAt && <span aria-hidden className="absolute inset-y-0 z-30 w-0.5 bg-brand" style={{ insetInlineStart: columnAt.to > columnOf(columnAt.field) ? lefts[columnAt.to] + widths[columnAt.to] - 1 : lefts[columnAt.to] - 1 }} />}

              <div role="row" className="sticky bottom-0 z-30 flex shrink-0 border-t border-(--rule) bg-canvas" style={{ height: foot }}>
                <div className="sticky start-0 z-10 flex bg-canvas">
                  <p role="gridcell" aria-colindex={1} aria-colspan={2} className="truncate ps-2 pt-[5px] text-[11px] leading-4 text-ink" style={{ width: gutter + (widths[0] ?? 0) }}>
                    {many && band ? `${(band.r1 - band.r0 + 1) * (band.c1 - band.c0 + 1)} cells selected` : checked.size ? `${checked.size} selected` : plural(count, itemWord(table), itemsWord(table))}
                  </p>
                </div>
                {fields.slice(1).map((field, n) => (
                  <div key={field.id} role="gridcell" aria-colindex={n + 3} className="flex shrink-0">
                    <Summary field={field} width={widths[n + 1]} kind={view.summaries?.[field.id]} records={shown.records} lookup={lookup} onPick={(kind) => change({ summaries: withKey(view.summaries, field.id, kind) }, `Change the summary of ${field.name}`)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent data-density="compact" className={menu} onCloseAutoFocus={(e) => (e.preventDefault(), focusGrid())}>
          {menuFor && (
            <>
              <ContextMenuItem onSelect={() => openRecord({ table: table.id, record: menuFor.id })}>
                <ExpandIcon /> Expand the {itemWord(table)} <ContextMenuShortcut>Space</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem
                onSelect={() => {
                  const text = copyText()
                  if (text) void copyWords(toLines(text), `${plural(text.length * (text[0]?.length ?? 0), "cell", "cells")} copied`)
                }}
              >
                <CopyIcon /> Copy {checked.size > 0 && !many ? plural(checked.size, itemWord(table), itemsWord(table)) : many ? "the cells" : "the cell"} <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              {linkTo && (
                <ContextMenuItem onSelect={() => copyLink(linkTo({ table: table.id, record: menuFor.id }))}>
                  <LinkIcon /> Copy a link to the {itemWord(table)}
                </ContextMenuItem>
              )}
              {can.add && (
                <>
                  <ContextMenuSeparator />
                  <ContextMenuItem onSelect={() => add(groupValues(view, menuFor), undefined, menuFor.id)}>
                    <ArrowUpIcon /> Insert above
                  </ContextMenuItem>
                  <ContextMenuItem onSelect={() => add(groupValues(view, menuFor), menuFor.id)}>
                    <ArrowDownIcon /> Insert below <ContextMenuShortcut>⇧↵</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem onSelect={() => duplicate(menuIds)}>
                    <CopyIcon /> Duplicate {menuIds.length > 1 ? `${menuIds.length} ${itemsWord(table)}` : `the ${itemWord(table)}`}
                  </ContextMenuItem>
                </>
              )}
              {canOrder && menuAt > 0 && (
                <ContextMenuItem onSelect={() => moveRows(menuIds, rows[menuAt - 1].record.id)}>
                  <ChevronUpIcon /> Move up
                </ContextMenuItem>
              )}
              {canOrder && menuAt < rows.length - 1 && (
                <ContextMenuItem onSelect={() => moveRows(menuIds, rows[menuAt + 2]?.record.id ?? null)}>
                  <ChevronDownIcon /> Move down
                </ContextMenuItem>
              )}
              {can.remove && (
                <>
                  <ContextMenuSeparator />
                  <ContextMenuItem variant="destructive" onSelect={() => remove(menuIds)}>
                    <TrashIcon /> Delete {menuIds.length > 1 ? `${menuIds.length} ${itemsWord(table)}` : `the ${itemWord(table)}`}
                  </ContextMenuItem>
                </>
              )}
            </>
          )}
        </ContextMenuContent>
      </ContextMenu>

      <span aria-hidden className={cn("pointer-events-none absolute inset-y-0 z-30 w-px bg-(--cut)", moved && "shadow-[2px_0_3px_rgb(0_0_0/0.14)] rtl:shadow-[-2px_0_3px_rgb(0_0_0/0.14)]")} style={{ insetInlineStart: frozen - 1 }} />

      {can.add && (
        <div className="absolute start-2 bottom-[26px] z-30 flex h-9 overflow-hidden rounded-full bg-surface shadow-(--elev-card) max-sm:bottom-11 max-sm:h-12">
          <Tip label={`Add a ${itemWord(table)}`} shortcut="⇧↵" side="top">
            <button type="button" aria-label={`Add a ${itemWord(table)}`} className="flex w-[46px] items-center justify-center border-e border-line-soft hover:bg-hover focus-ring-inset max-sm:w-14" onClick={() => add()}>
              <PlusIcon />
            </button>
          </Tip>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="flex items-center gap-2 px-4 hover:bg-hover focus-ring-inset aria-expanded:bg-hover">
                <TableIcon play="none" /> Add…
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" data-density="compact" className={menu}>
              <DropdownMenuItem onSelect={() => add()}>
                <PlusIcon /> Add a {itemWord(table)}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => add({}, undefined, undefined, true)}>
                <ExpandIcon /> Add a {itemWord(table)} and open it
              </DropdownMenuItem>
              {can.fields && (
                <DropdownMenuItem onSelect={() => window.setTimeout(() => onAdding(true))}>
                  <ColumnsIcon /> Add a field
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {leaves && (
        <p role="status" className={cn(look, "absolute inset-x-0 bottom-[34px] z-30 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full bg-ink px-4 py-2 text-page shadow-(--elev-pop) max-sm:bottom-28")}>
          This {itemWord(table)} no longer matches the filters. It goes when you leave it.
        </p>
      )}
      <p role="status" className="sr-only">
        {said}
      </p>
    </>
  )
}

const groupValues = (view: TableView, record: TableRecord): TableValues => Object.fromEntries((view.groups ?? []).map((g) => [g.field, record.values[g.field] ?? null]))

function Box({ on }: { on: boolean | "some" }) {
  return (
    <span aria-hidden className={cn("flex size-4 items-center justify-center rounded-[3px] border", on ? "border-brand bg-brand text-brand-ink" : "border-edge bg-field")}>
      {on === "some" ? <MinusIcon play="none" size={12} strokeWidth={1.5} /> : on && <CheckIcon play="none" size={12} strokeWidth={1.5} />}
    </span>
  )
}

const TINTS: Record<string, string> = { s: "bg-(--sort-soft)", g: "bg-(--group-soft)", f: "bg-(--match-soft)", "-": "" }

type RowProps = {
  gridId: string
  record: TableRecord
  number: number
  index: number
  top: number
  height: number
  gutter: number
  phone: boolean
  fields: TableField[]
  widths: number[]
  /** One letter for each column: sorted, grouped, filtered or none. */
  tints: string
  color?: TableTone
  lookup: Lookup
  active: number
  picked: string
  handle: number
  filling: string
  checked: boolean
  dragged: boolean
  hits: string
  hit: string
  editing: Editing | null
  comments: number
  canOrder: boolean
  canEdit: boolean
  renderFile?: (file: TableFile) => React.ReactNode
  finish: FinishEdit
  cancel: () => void
}
/** Where the selection goes after an edit. "stay" gives the grid the focus back, null leaves it where a click put it. */
type Go = "down" | "right" | "left" | "stay" | null
type FinishEdit = (value: TableValue | undefined, go: Go, options?: TableOption[]) => void

/** One record. It draws again only when something in it changed, so a long table stays quick. */
const Row = React.memo(
  function Row({ gridId, record, number, index, top, height, gutter, phone, fields, widths, tints, color, lookup, active, picked, handle, filling, checked, dragged, hits, hit, editing, comments, canOrder, canEdit, renderFile, finish, cancel }: RowProps) {
    const inside = (band: string, n: number) => {
      if (!band) return false
      const [a, b] = band.split("-").map(Number)
      return n >= a && n <= b
    }
    const found = hits ? hits.split(" ") : []
    const cell = (field: TableField, n: number) => {
      const on = active === n
      const edits = editing?.field === field.id
      const value = record.values[field.id]
      return (
        <div
          key={field.id}
          id={`${gridId}-${record.id}-${field.id}`}
          role="gridcell"
          aria-colindex={n + 2}
          aria-selected={on || inside(picked, n)}
          data-cell={field.id}
          className={cn(
            "relative shrink-0",
            n > 0 && "border-e border-(--rule)",
            TINTS[tints[n]],
            checked && "bg-(--pick)",
            inside(picked, n) && !on && "bg-(--pick)",
            inside(filling, n) && "bg-(--pick) shadow-[inset_0_-1px_0_var(--brand)]",
            found.includes(field.id) && (hit === field.id ? "bg-(--hit-now)" : "bg-(--hit)"),
            on && "z-[1] rounded-[1px] shadow-[0_0_0_2px_var(--focus)]",
            on && !found.includes(field.id) && "bg-page",
            edits && "z-20 bg-surface"
          )}
          style={{ width: widths[n] }}
        >
          {edits ? (
            <CellEditor field={field} value={value ?? null} seed={editing.seed} lookup={lookup} height={height} finish={finish} cancel={cancel} />
          ) : (
            <CellView field={field} value={value} lookup={lookup} height={height} active={on} canEdit={canEdit} renderFile={renderFile} />
          )}
          {handle === n && !edits && <span data-fill aria-hidden className="absolute -end-[5px] -bottom-[5px] z-10 size-[9px] cursor-crosshair touch-none border border-page bg-(--focus)" />}
        </div>
      )
    }
    const raised = active >= 0 || handle >= 0 || !!editing
    return (
      <div
        role="row"
        aria-rowindex={index + 2}
        aria-selected={checked}
        data-row={record.id}
        className={cn("group/row absolute start-0 flex border-b border-(--rule) bg-page hover:bg-(--point)", raised && "z-[12]", editing && "z-[13]", dragged && "opacity-50")}
        style={{ top, height }}
      >
        <div className="sticky start-0 z-10 flex bg-inherit">
          <div role="gridcell" aria-colindex={1} className={cn("relative shrink-0", checked && "bg-(--pick)")} style={{ width: gutter }}>
            {canOrder && (
              <span data-grip aria-hidden className="absolute start-0.5 top-2 hidden cursor-grab touch-none text-ink-3 group-hover/row:block pointer-coarse:hidden">
                <GripVerticalIcon play="none" size={14} />
              </span>
            )}
            <span aria-hidden className={cn("absolute top-[7px] text-center text-[12px] leading-[18px] text-ink-2", phone ? "start-0 w-10 pt-[3px]" : "start-3 w-8 group-hover/row:invisible", checked && "invisible")}>
              {number}
            </span>
            <button type="button" tabIndex={-1} data-check role="checkbox" aria-checked={checked} aria-label={`Select record ${number}`} className={cn("absolute start-3 top-0 flex h-8 w-8 items-center justify-center", phone ? "start-1 h-full" : "group-hover/row:flex", !checked && (phone ? "hidden" : "hidden group-hover/row:flex"))}>
              <Box on={checked} />
            </button>
            {color && <span aria-hidden className={cn("absolute inset-y-1 w-1 rounded-full", TONES[color], phone ? "end-1" : "start-[45px]")} />}
            <button type="button" tabIndex={-1} data-act="expand" aria-label={`Open record ${number}`} className={cn("absolute start-[52px] top-[3px] hidden size-6 items-center justify-center rounded-[3px] bg-surface shadow-(--elev-card) hover:bg-hover", !phone && "group-hover/row:flex", !phone && active >= 0 && "flex")}>
              <ExpandIcon play="none" size={14} />
            </button>
            {comments > 0 && !phone && (
              <span title={plural(comments, "comment", "comments")} className={cn("absolute start-[54px] top-[7px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-fill px-1 text-[11px] text-ink-2 group-hover/row:hidden", active >= 0 && "hidden")}>
                <span className="sr-only">Comments: </span>
                {comments}
              </span>
            )}
          </div>
          {fields[0] && cell(fields[0], 0)}
        </div>
        {fields.slice(1).map((field, n) => cell(field, n + 1))}
      </div>
    )
  },
  (a, b) => (Object.keys(a) as (keyof RowProps)[]).every((key) => (key === "lookup" ? sameLookup(a.lookup, b.lookup) : key === "fields" ? a.fields.length === b.fields.length && a.fields.every((f, n) => f === b.fields[n]) : a[key] === b[key]))
)

function GroupRow({ item, fields, widths, gutter, tints, view, lookup, onToggle }: { item: Extract<LayoutItem, { kind: "group" }>; fields: TableField[]; widths: number[]; gutter: number; tints: string; view: TableView; lookup: Lookup; onToggle: (key: string) => void }) {
  const { field, value, depth, open, records } = item
  const levels = (view.groups ?? []).length
  const indent = levels > 1 ? 8 + depth * 16 : gutter > 60 ? 24 : 4
  const chips = field.type === "select" ? [String(value)] : listOf(value)
  return (
    <div role="row" aria-expanded={open} className="absolute start-0 flex border-y border-(--rule) bg-canvas" style={{ top: item.top - 1, height: item.height + 1 }}>
      <div className="sticky start-0 z-10 flex bg-canvas" style={{ width: gutter + widths[0] }}>
        <button type="button" data-tab role="gridcell" aria-colindex={1} aria-colspan={2} className="relative flex h-full w-full items-start text-start focus-ring-inset" onClick={() => onToggle(item.key)} aria-label={`${field.name}: ${cellText(value, field, lookup) || "empty"}, ${records.length}. ${open ? "Collapse" : "Expand"}`}>
          <ChevronDownIcon play="none" className={cn("absolute top-4 transition-transform duration-150 motion-reduce:transition-none", !open && "-rotate-90 rtl:rotate-90")} style={{ insetInlineStart: indent }} />
          <span className="flex min-w-0 flex-1 flex-col pt-[7px]" style={{ paddingInlineStart: indent + 24 }}>
            <span className="truncate text-[9px] leading-3 tracking-[0.9px] text-(--caps) uppercase">{field.name}</span>
            <span className="flex h-[22px] items-center gap-1 overflow-hidden text-[15px] font-medium">
              {isEmpty(value) ? (
                field.type === "checkbox" ? <Box on={false} /> : <span className="font-normal text-ink-2">(Empty)</span>
              ) : field.type === "checkbox" ? (
                <Box on />
              ) : ["select", "multiSelect", "person", "link"].includes(field.type) ? (
                chips.map((id) => <Token key={id} id={id} field={field} lookup={lookup} />)
              ) : (
                <span className="truncate">{cellText(value, field, lookup)}</span>
              )}
            </span>
          </span>
          <span className="shrink-0 pe-3 pt-4 text-[12px] leading-4 text-ink-2">{records.length}</span>
        </button>
      </div>
      {fields.slice(1).map((f, n) => {
        const kind = view.summaries?.[f.id]
        return (
          <div key={f.id} role="gridcell" aria-colindex={n + 3} className={cn("flex shrink-0 items-start justify-end gap-1 border-e border-(--rule) pe-[7px] pt-[15px]", tints[n + 1] === "g" && "bg-(--group-soft)")} style={{ width: widths[n + 1] }}>
            {kind && (
              <>
                <span className="text-[11px] leading-[18px] text-ink-2">{SUMMARIES[kind].short}</span>
                <span className="truncate text-ink-2">{summarize(kind, f, records, lookup)}</span>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Summary({ field, width, kind, records, lookup, onPick }: { field: TableField; width: number; kind?: TableSummary; records: TableRecord[]; lookup: Lookup; onPick: (kind?: TableSummary) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" data-tab className="group/sum flex shrink-0 items-start justify-end gap-1 pe-[8px] pt-[5px] hover:bg-hover focus-ring-inset aria-expanded:bg-hover" style={{ width }} aria-label={kind ? `${SUMMARIES[kind].long} of ${field.name}: ${summarize(kind, field, records, lookup)}` : `Summary of ${field.name}`}>
          <ChevronDownIcon play="none" size={12} className="mt-0.5 text-ink-2 opacity-0 group-hover/sum:opacity-100 group-focus-visible/sum:opacity-100 group-aria-expanded/sum:opacity-100" />
          {kind ? (
            <>
              <span className="text-[11px] leading-4 text-ink-2">{SUMMARIES[kind].short}</span>
              <span className="truncate leading-4 text-ink-2">{summarize(kind, field, records, lookup)}</span>
            </>
          ) : (
            <span className="text-[11px] leading-4 text-ink-2 opacity-0 group-hover/sum:opacity-100 group-focus-visible/sum:opacity-100 group-aria-expanded/sum:opacity-100">Summary</span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="end" data-density="compact" className={cn(menu, "min-w-[180px] [&_[role^=menuitem]]:min-h-7")}>
        <DropdownMenuRadioGroup value={kind ?? "none"} onValueChange={(next) => onPick(next === "none" ? undefined : (next as TableSummary))}>
          {["none", ...summariesFor(field.type)].map((key) => (
            <DropdownMenuRadioItem key={key} value={key}>
              {key === "none" ? "None" : SUMMARIES[key as TableSummary].long}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ColumnMenu({
  view,
  field,
  first,
  last,
  open,
  tabbable,
  onOpenChange,
  change,
  onEdit,
  onInsert,
  onMove,
  onDuplicate,
  onDelete,
  onClosed,
}: {
  view: TableView
  field: TableField
  first: boolean
  last: boolean
  open: boolean
  tabbable: boolean
  onOpenChange: (open: boolean) => void
  change: ChangeView
  onEdit: () => void
  onInsert: () => void
  onMove: (by: number) => void
  onDuplicate: () => void
  onDelete: () => void
  onClosed: () => void
}) {
  const { can } = useKit()
  const [up, down] = directions(field.type)
  const opens = React.useRef(false)
  const sort = (way: boolean) => change({ sorts: [{ field: field.id, down: way }, ...(view.sorts ?? []).filter((s) => s.field !== field.id)] }, `Sort by ${field.name}`)
  const grouped = view.groups?.some((g) => g.field === field.id)
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          data-tab
          tabIndex={tabbable ? 0 : -1}
          aria-label={`Menu of ${field.name}`}
          className="-mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-[3px] text-ink-2 opacity-0 group-hover/head:opacity-100 hover:bg-hover focus-ring-inset focus-visible:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <ChevronDownIcon play="none" size={14} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={4}
        data-density="compact"
        className={cn(menu, "min-w-[260px]")}
        onPointerDown={(e) => e.stopPropagation()}
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          if (!opens.current) onClosed()
          opens.current = false
        }}
      >
        {can.fields && (
          <>
            <DropdownMenuItem onSelect={() => ((opens.current = true), onEdit())}>
              <PencilIcon /> Edit the field
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onDuplicate}>
              <CopyIcon /> Duplicate the field
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => ((opens.current = true), onInsert())}>
              <PlusIcon /> {first ? "Add a field at the end" : "Insert a field after"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {!first && (
          <DropdownMenuItem onSelect={() => onMove(1)} disabled={last}>
            <ArrowRightIcon className="rtl:rotate-180" /> Move toward the end
          </DropdownMenuItem>
        )}
        {!first && view.order?.[0] !== field.id && (
          <DropdownMenuItem onSelect={() => onMove(-1)}>
            <ArrowLeftIcon className="rtl:rotate-180" /> Move toward the start
          </DropdownMenuItem>
        )}
        {!first && <DropdownMenuSeparator />}
        <DropdownMenuItem onSelect={() => sort(false)}>
          <ArrowUpDownIcon /> Sort {up}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => sort(true)}>
          <ArrowUpDownIcon /> Sort {down}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => change({ filters: [...(view.filters ?? []), { id: newId("filter"), field: field.id, is: "filled" }] }, `Filter by ${field.name}`)}>
          <FilterIcon /> Show only filled ones
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => change({ groups: grouped ? view.groups?.filter((g) => g.field !== field.id) : [...(view.groups ?? []).slice(0, 2), { field: field.id }] }, grouped ? `Stop grouping by ${field.name}` : `Group by ${field.name}`)}>
          <LayersIcon /> {grouped ? "Stop grouping by this field" : "Group by this field"}
        </DropdownMenuItem>
        {!first && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => change({ hidden: [...(view.hidden ?? []), field.id] }, `Hide ${field.name}`)}>
              <EyeOffIcon /> Hide the field
            </DropdownMenuItem>
            {can.fields && (
              <DropdownMenuItem variant="destructive" onSelect={onDelete}>
                <TrashIcon /> Delete the field
              </DropdownMenuItem>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The form that makes a field, and the one that changes it. A change of type reads every value again. */
function FieldForm({ table, field, lookup, onSave, onClose }: { table: WorkbookTable; field?: TableField; lookup: Lookup; onSave: (field: TableField, cells?: Step[]) => void; onClose: () => void }) {
  const { tables, today } = useKit()
  const [draft, setDraft] = React.useState<TableField>(() => field ?? { id: newId("field"), name: "", type: "text" })
  const [picking, setPicking] = React.useState(!field)
  const [describing, setDescribing] = React.useState(!!field?.description)
  const [problem, setProblem] = React.useState("")
  const id = React.useId()
  const set = (patch: Partial<TableField>) => setDraft((old) => ({ ...old, ...patch }))
  const first = field && table.fields[0]?.id === field.id
  const types = (Object.keys(FIELD_TYPES) as TableFieldType[]).filter((type) => !first || ["text", "longText", "number", "currency", "percent", "date", "url"].includes(type))
  const pickType = (type: TableFieldType) => {
    const lists = type === "select" || type === "multiSelect"
    set({ type, options: lists ? (draft.options ?? []) : undefined, ...(type === "link" && { table: draft.table ?? tables.find((t) => t.id !== table.id)?.id ?? table.id }) })
    setPicking(false)
  }
  const save = (event: React.FormEvent) => {
    event.preventDefault()
    const name = draft.name.trim() || FIELD_TYPES[draft.type].label
    if (table.fields.some((f) => f.id !== draft.id && f.name.toLowerCase() === name.toLowerCase())) return setProblem("Another field has this name.")
    let next: TableField = { ...draft, name, description: draft.description?.trim() || undefined, options: draft.options?.filter((o) => o.name.trim()) }
    let cells: CellChange[] = []
    if (field && field.type !== next.type) {
      const options = [...(next.options ?? [])]
      const create = (label: string) => {
        const same = options.find((o) => o.name.toLowerCase() === label.toLowerCase())
        if (same) return same.id
        const made = { id: newId("option"), name: label, tone: TONE_NAMES[options.length % 10] }
        options.push(made)
        return made.id
      }
      cells = table.records.map((r) => {
        const before = r.values[field.id] ?? null
        const words = isNumeric(next.type) ? rawText(before, field, lookup) : cellText(before, field, lookup)
        const text = isNumeric(field.type) ? writeNumber(words) : words
        return { record: r.id, field: field.id, before, after: text ? (readCell(text, { ...next, options }, lookup, today, create) ?? null) : null }
      })
      if (next.type === "select" || next.type === "multiSelect") next = { ...next, options }
    } else if (field) {
      /* An option that is gone leaves the cells that had it. */
      const kept = new Set(next.options?.map((o) => o.id))
      if (field.options?.some((o) => !kept.has(o.id)))
        cells = table.records.flatMap((r) => {
          const before = r.values[field.id] ?? null
          const after = Array.isArray(before) ? listOf(before).filter((x) => kept.has(x)) : typeof before === "string" && !kept.has(before) ? null : before
          return sameValue(before, after) ? [] : [{ record: r.id, field: field.id, before, after }]
        })
    }
    onSave(next, cells.length ? [{ kind: "cells", table: table.id, cells: cells.filter((c) => !sameValue(c.before, c.after)) }] : [])
    onClose()
  }
  const lists = draft.type === "select" || draft.type === "multiSelect"
  const label = "mb-1 block text-[12px] font-medium text-ink-2"
  return (
    <form onSubmit={save} className="flex flex-col gap-3 p-4" onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
      <div>
        <label htmlFor={id} className="sr-only">
          Field name
        </label>
        <input
          id={id}
          value={draft.name}
          autoFocus
          placeholder="Field name (optional)"
          aria-invalid={!!problem}
          aria-describedby={problem ? `${id}-problem` : undefined}
          className={cn(input, "h-9")}
          onChange={(e) => {
            set({ name: e.target.value })
            setProblem("")
          }}
        />
        {problem && (
          <p id={`${id}-problem`} role="alert" className="mt-1.5 text-danger-ink">
            {problem}
          </p>
        )}
      </div>
      {picking ? (
        <div className="-mx-4 -mb-2 border-t border-line">
          <TypePicker types={types} onPick={pickType} />
        </div>
      ) : (
        <>
          <button type="button" className={cn(outlineButton, "h-8 w-full justify-start shadow-[inset_0_0_0_1px_var(--line-field)]")} onClick={() => setPicking(true)}>
            <FieldIcon type={draft.type} /> {FIELD_TYPES[draft.type].label}
            <ChevronDownIcon play="none" size={14} className="ms-auto text-ink-2" />
          </button>
          {lists && <OptionList options={draft.options ?? []} onChange={(options) => set({ options })} />}
          {(draft.type === "number" || draft.type === "currency" || draft.type === "percent") && (
            <div className="flex gap-3">
              {draft.type === "currency" && (
                <label className="flex-1">
                  <span className={label}>Symbol</span>
                  <input className={input} value={draft.symbol ?? "$"} maxLength={4} onChange={(e) => set({ symbol: e.target.value })} />
                </label>
              )}
              <div className="flex-1">
                <span className={label}>Decimals</span>
                <Select value={String(draft.decimals ?? (draft.type === "currency" ? 2 : 0))} onValueChange={(n) => set({ decimals: Number(n) })}>
                  <SelectTrigger aria-label="Decimals" className={cn(selectBox, "w-full rounded-[6px]")}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
                    {[0, 1, 2, 3].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {(1).toFixed(n)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          {draft.type === "date" && (
            <div>
              <span className={label}>Format</span>
              <Select value={draft.dateFormat ?? "us"} onValueChange={(dateFormat) => set({ dateFormat: dateFormat as TableField["dateFormat"] })}>
                <SelectTrigger aria-label="Format" className={cn(selectBox, "w-full rounded-[6px]")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
                  {(["us", "eu", "iso", "long"] as const).map((dateFormat) => (
                    <SelectItem key={dateFormat} value={dateFormat}>
                      {showDate("2026-03-14", { ...draft, dateFormat })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {draft.type === "rating" && (
            <div>
              <span className={label}>How many stars</span>
              <Select value={String(draft.max ?? 5)} onValueChange={(max) => set({ max: Number(max) })}>
                <SelectTrigger aria-label="How many stars" className={cn(selectBox, "w-full rounded-[6px]")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
                  {[3, 4, 5, 6, 7].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {draft.type === "link" && (
            <div>
              <span className={label}>Table it links to</span>
              <Select value={draft.table} onValueChange={(to) => set({ table: to, back: undefined })}>
                <SelectTrigger aria-label="Table it links to" className={cn(selectBox, "w-full rounded-[6px]")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-density="compact" className={cn(look, "border-0 shadow-(--elev-pop)")}>
                  {tables.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {describing ? (
            <label>
              <span className={label}>Description</span>
              <textarea rows={2} className={cn(input, "h-auto resize-none py-1.5")} value={draft.description ?? ""} onChange={(e) => set({ description: e.target.value })} />
            </label>
          ) : null}
          {field && field.type !== draft.type && <p className="text-[12px] text-ink-2">What does not fit the new type is left out. You can undo this.</p>}
          <div className="flex items-center gap-1.5">
            {!describing && (
              <button type="button" className="me-auto flex h-8 items-center gap-1 rounded-[3px] pe-1.5 text-ink-2 hover:text-ink focus-ring max-sm:h-10" onClick={() => setDescribing(true)}>
                <PlusIcon play="none" /> Add a description
              </button>
            )}
            <button type="button" className={cn(plainButton, "ms-auto")} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={solidButton}>
              {field ? "Save" : "Create the field"}
            </button>
          </div>
        </>
      )}
    </form>
  )
}

function TypePicker({ types, onPick }: { types: TableFieldType[]; onPick: (type: TableFieldType) => void }) {
  const [query, setQuery] = React.useState("")
  const found = types.filter((type) => FIELD_TYPES[type].label.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <label className="flex h-10 items-center gap-2 border-b border-line px-4 has-[input:focus-visible]:focus-outline-inset">
        <SearchIcon play="none" className="text-ink-2" />
        <span className="sr-only">Find a field type</span>
        <input
          type="search"
          value={query}
          placeholder="Find a field type"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return
            e.preventDefault()
            if (found[0]) onPick(found[0])
          }}
          className="w-full min-w-0 bg-transparent outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px] [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
      <ul className="max-h-[300px] overflow-y-auto p-2">
        {found.map((type) => (
          <li key={type}>
            <button type="button" className="flex h-[34px] w-full items-center gap-2 rounded-[3px] px-2 hover:bg-hover focus-ring-inset max-sm:h-11" onClick={() => onPick(type)}>
              <FieldIcon type={type} className="text-ink-2" /> {FIELD_TYPES[type].label}
            </button>
          </li>
        ))}
        {!found.length && <li className="px-2 py-2 text-ink-2">No type is called that.</li>}
      </ul>
    </>
  )
}

function OptionList({ options, onChange }: { options: TableOption[]; onChange: (options: TableOption[]) => void }) {
  const edit = (option: TableOption, patch: Partial<TableOption>) => onChange(options.map((o) => (o.id === option.id ? { ...o, ...patch } : o)))
  const add = () => onChange([...options, { id: newId("option"), name: "", tone: TONE_NAMES[options.length % 10] }])
  return (
    <div>
      <ul className="-mx-1 flex max-h-[220px] flex-col gap-1.5 overflow-y-auto p-1">
        {options.map((option, n) => (
          <li key={option.id} className="flex items-center gap-1.5">
            <Popover>
              <PopoverTrigger asChild>
                <button type="button" aria-label={`Color of ${option.name || `option ${n + 1}`}`} className="flex size-8 shrink-0 items-center justify-center rounded-[3px] hover:bg-hover focus-ring-inset max-sm:size-10">
                  <span className={cn("flex size-5 items-center justify-center rounded-full", TONES[option.tone])}>
                    <ChevronDownIcon play="none" size={12} />
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent aria-label="Color" align="start" data-density="compact" className={cn(pop, "w-auto p-2")}>
                <div role="radiogroup" aria-label="Color" className="grid grid-cols-10 gap-1 max-sm:grid-cols-5">
                  {TONE_NAMES.map((tone) => (
                    <button key={tone} type="button" role="radio" aria-checked={tone === option.tone} aria-label={tone.replace("-", " ")} className={cn("flex size-6 items-center justify-center rounded-full focus-ring max-sm:size-10", TONES[tone])} onClick={() => edit(option, { tone })}>
                      {tone === option.tone && <CheckIcon play="none" size={14} />}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            <input aria-label={`Name of option ${n + 1}`} value={option.name} autoFocus={!option.name} className={input} onChange={(e) => edit(option, { name: e.target.value })} onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && (e.preventDefault(), option.name && add())} />
            <button type="button" aria-label={`Move ${option.name || "the option"} up`} disabled={!n} className={iconButton} onClick={() => onChange(options.toSpliced(n - 1, 2, option, options[n - 1]))}>
              <ArrowUpIcon play="none" />
            </button>
            <button type="button" aria-label={`Remove ${option.name || "the option"}`} className={iconButton} onClick={() => onChange(options.filter((o) => o.id !== option.id))}>
              <XIcon play="none" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className={cn(addLink, "-ms-1")} onClick={add}>
        <PlusIcon play="none" /> Add an option
      </button>
    </div>
  )
}

/* One cell: how each type looks, and how it is edited */

function Thumb({ file, renderFile, className }: { file: TableFile; renderFile?: (file: TableFile) => React.ReactNode; className?: string }) {
  const drawn = renderFile?.(file)
  return (
    <span title={file.name} className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-fill text-[9px] font-medium text-ink-2 uppercase after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:after:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] [&>svg]:size-full", className)}>
      {drawn ??
        (file.url && file.type?.startsWith("image/") && safeHref(file.url) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt="" className="size-full object-cover" />
        ) : (
          <span className="truncate px-0.5">{file.name.split(".").at(-1)?.slice(0, 4) ?? "file"}</span>
        ))}
      <span className="sr-only">{file.name}</span>
    </span>
  )
}

function Stars({ value, max, acts, size = 14 }: { value: number; max: number; acts: boolean; size?: number }) {
  return Array.from({ length: max }, (_, n) => {
    const on = n < value
    const star = <StarIcon variant="solid" play="none" size={size} className={on ? "text-(--gold)" : "text-ink/15"} />
    if (acts)
      return (
        <button key={n} type="button" tabIndex={-1} data-act="star" data-detail={n + 1} aria-label={`${n + 1} of ${max}`} className="flex size-4 items-center justify-center hover:scale-110 motion-reduce:hover:scale-100">
          {star}
        </button>
      )
    return on ? (
      <span key={n} aria-hidden className="flex size-4 items-center justify-center">
        {star}
      </span>
    ) : null
  })
}

function CellView({ field, value, lookup, height, active, canEdit, renderFile }: { field: TableField; value: TableValue | undefined; lookup: Lookup; height: number; active: boolean; canEdit: boolean; renderFile?: (file: TableFile) => React.ReactNode }) {
  const lines = height <= 40 ? 1 : Math.floor((height - 10) / 18)
  const middle = height === 40
  const text = cn("px-[7px] pt-[6px]", middle && "pt-[10px]")
  const chips = cn("flex h-full content-start gap-1 overflow-hidden ps-[5px] pe-1 pt-[4px]", middle && "pt-[8px]", lines > 1 && "flex-wrap")
  switch (field.type) {
    case "number":
    case "currency":
    case "percent":
      return <div className={cn(text, "truncate pe-[5px] text-end tabular-nums")}>{cellText(value, field, lookup)}</div>
    case "checkbox":
      return (
        <div className={cn("flex justify-center pt-[7px]", middle && "pt-[11px]")}>
          <button type="button" tabIndex={-1} data-act={canEdit ? "tick" : undefined} role="checkbox" aria-checked={value === true} aria-label={field.name} disabled={!canEdit} className={cn("flex size-4 items-center justify-center rounded-[3px] border", value === true ? "border-transparent text-(--tick)" : "border-edge bg-field opacity-0 group-hover/row:opacity-100 pointer-coarse:opacity-60", active && "opacity-100")}>
            {value === true && <CheckIcon play="none" strokeWidth={1.6} />}
          </button>
        </div>
      )
    case "rating":
      return (
        <div className={cn("flex ps-[5px] pt-[7px]", middle && "pt-[11px]")}>
          {typeof value === "number" && <span className="sr-only">{`${value} of ${field.max ?? 5}`}</span>}
          <Stars value={typeof value === "number" ? value : 0} max={field.max ?? 5} acts={active && canEdit} />
        </div>
      )
    case "select":
      return <div className={chips}>{typeof value === "string" && <Token id={value} field={field} lookup={lookup} />}</div>
    case "multiSelect":
    case "person":
      return (
        <div className={chips}>
          {listOf(value).map((id) => (
            <Token key={id} id={id} field={field} lookup={lookup} />
          ))}
        </div>
      )
    case "link":
      return (
        <div className={chips}>
          {listOf(value).map((id) =>
            active && lookup.names[field.table ?? ""]?.has(id) ? (
              <button key={id} type="button" tabIndex={-1} data-act="open" data-detail={id} className="flex max-w-full shrink-0 rounded-[3px] hover:shadow-[0_0_0_1px_var(--edge)]">
                <Token id={id} field={field} lookup={lookup} />
              </button>
            ) : (
              <Token key={id} id={id} field={field} lookup={lookup} />
            )
          )}
        </div>
      )
    case "attachment": {
      const size = height - 7
      return (
        <div className={cn("flex h-full gap-1 overflow-hidden ps-1 pt-[3px]", active && canEdit && "pe-7")}>
          {filesOf(value).map((file) => (
            <span key={file.id} className="shrink-0" style={{ width: Math.round(size * 1.45), height: size }}>
              <Thumb file={file} renderFile={renderFile} className="size-full" />
            </span>
          ))}
          {active && canEdit && (
            <button type="button" tabIndex={-1} data-act="file" aria-label={`Edit ${field.name}`} className="absolute end-1 top-1 flex size-[22px] items-center justify-center rounded-[3px] bg-surface text-ink-2 shadow-(--elev-card) hover:text-ink">
              <PlusIcon play="none" size={14} />
            </button>
          )}
        </div>
      )
    }
    default: {
      const words = cellText(value, field, lookup)
      const href = field.type === "url" ? safeHref(words) : undefined
      return (
        <div className={cn(text, "overflow-hidden", lines === 1 ? "truncate" : "line-clamp-(--lines) whitespace-pre-line wrap-anywhere")} style={lines > 1 ? ({ "--lines": lines } as React.CSSProperties) : undefined}>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} className="underline decoration-ink/25 underline-offset-2 hover:decoration-current">
              {words}
            </a>
          ) : (
            words
          )}
        </div>
      )
    }
  }
}

type EditorProps = { field: TableField; value: TableValue; seed: string | null; lookup: Lookup; height: number; finish: FinishEdit; cancel: () => void }

/** The editor of a cell, in the place of the cell. */
function CellEditor(props: EditorProps) {
  const { field } = props
  return (
    <div data-editor className="absolute inset-0 select-text">
      {field.type === "select" || field.type === "multiSelect" || field.type === "person" || field.type === "link" ? <ListEditor {...props} /> : field.type === "attachment" ? <FileEditor {...props} /> : <TextEditor {...props} />}
    </div>
  )
}

/** The words a cell starts with when it is edited, or goes to another field of numbers with. A number has no symbol and no commas. */
const rawText = (value: TableValue, field: TableField, look: Lookup) => (typeof value === "number" ? writeNumber(value) : cellText(value, field, look))

function TextEditor({ field, value, seed, lookup, height, finish, cancel }: EditorProps) {
  const { today } = useKit()
  const [text, setText] = React.useState(() => seed ?? rawText(value, field, lookup))
  const [bad, setBad] = React.useState(false)
  const over = React.useRef(false)
  const long = field.type === "longText"
  const day = field.type === "date" ? readDate(text, field, today) : null
  const commit = (go: Go) => {
    if (over.current) return
    const next = readCell(text, field, lookup, today)
    if (next === undefined) {
      toast(`"${text.slice(0, 40)}" does not fit in ${field.name}.`, { id: "apricot-unread" })
      if (go) return setBad(true)
      over.current = true
      return cancel()
    }
    over.current = true
    finish(sameValue(next, value) ? undefined : next, go)
  }
  const shared = {
    value: text,
    autoFocus: true,
    "aria-label": field.name,
    "aria-invalid": bad || undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setText(e.target.value)
      setBad(false)
    },
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => e.target.setSelectionRange(e.target.value.length, e.target.value.length),
    onBlur: () => commit(null),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.nativeEvent.isComposing) return
      if (e.key === "Escape") {
        e.preventDefault()
        e.stopPropagation()
        over.current = true
        cancel()
      } else if (e.key === "Enter" && !(long && e.shiftKey)) {
        e.preventDefault()
        commit("down")
      } else if (e.key === "Tab") {
        e.preventDefault()
        commit(e.shiftKey ? "left" : "right")
      }
    },
  }
  const line = cn("absolute inset-0 w-full bg-surface px-[7px] text-[13px] focus-ring-inset shadow-[inset_0_0_0_2px_var(--focus)] max-sm:text-[16px]", bad && "shadow-[inset_0_0_0_2px_var(--danger)]")
  if (long) return <textarea {...shared} className={cn(line, "z-20 resize-none rounded-[3px] py-[6px] leading-[18px] shadow-[inset_0_0_0_2px_var(--focus),var(--elev-pop)]")} style={{ height: Math.max(124, height) }} />
  const box = <input {...shared} inputMode={isNumeric(field.type) ? "decimal" : field.type === "url" ? "url" : undefined} placeholder={field.type === "date" ? dateHint(field) : undefined} className={cn(line, "pb-px placeholder:text-ink-3", isNumeric(field.type) && "pe-[5px] text-end")} style={{ height: Math.min(height - 1, 40) }} />
  if (field.type !== "date") return box
  return (
    <Popover open>
      <PopoverAnchor asChild>{box}</PopoverAnchor>
      <PopoverContent aria-label={field.name} align="start" sideOffset={2} data-density="compact" className={cn(pop, "w-[264px] p-2")} onOpenAutoFocus={(e) => e.preventDefault()} onCloseAutoFocus={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
        <Calendar
          key={day?.slice(0, 7) ?? "now"}
          mode="single"
          selected={day ? toDate(day) : undefined}
          defaultMonth={toDate(day ?? today)}
          today={toDate(today)}
          onSelect={(date) => {
            over.current = true
            const next = date ? localDay(date) : null
            finish(next === value ? undefined : next, "stay")
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

const dateHint = (field: TableField) => ({ us: "m/d/yyyy", eu: "d/m/yyyy", iso: "yyyy-mm-dd", long: "Mar 14, 2026" })[field.dateFormat ?? "us"]

function ListEditor({ field, value, seed, lookup, height, finish }: EditorProps) {
  const { people, can } = useKit()
  const many = field.type !== "select"
  const [ids, setIds] = React.useState<string[]>(() => (typeof value === "string" ? [value] : listOf(value)))
  const [made, setMade] = React.useState<TableOption[]>([])
  const over = React.useRef(false)
  const live = made.length ? { ...field, options: [...(field.options ?? []), ...made] } : field
  const end = (next: string[], go: Go, options = made) => {
    if (over.current) return
    over.current = true
    const after: TableValue = many ? next : (next[0] ?? null)
    finish(sameValue(after, value) ? undefined : after, go, options.length ? [...(field.options ?? []), ...options] : undefined)
  }
  return (
    <Popover open onOpenChange={(on) => !on && end(ids, null)}>
      <PopoverAnchor asChild>
        <div className={cn("absolute inset-x-0 top-0 flex min-h-full flex-wrap content-start gap-1 rounded-[1px] bg-surface py-[4px] ps-[5px] pe-1 shadow-[0_0_0_2px_var(--focus)]", height === 40 && "py-[8px]")}>
          {ids.map((id) => (
            <Token key={id} id={id} field={live} lookup={lookup} onRemove={() => setIds(ids.filter((x) => x !== id))} />
          ))}
        </div>
      </PopoverAnchor>
      <PopoverContent aria-label={field.name}
        align="start"
        sideOffset={4}
        data-density="compact"
        className={cn(pop, "w-[260px]")}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => {
          e.preventDefault()
          end(ids, "stay")
        }}
      >
        <Picker
          label={field.name}
          placeholder={field.type === "person" ? "Find a person" : field.type === "link" ? "Find a record" : "Find an option"}
          start={seed ?? ""}
          choices={choicesOf(live, lookup, people)}
          value={ids}
          many={many}
          onChange={(next) => (many ? setIds(next) : end(next[0] === ids[0] ? [] : next, "down"))}
          onCreate={
            can.fields && (field.type === "select" || field.type === "multiSelect")
              ? (name) => {
                  const option: TableOption = { id: newId("option"), name, tone: TONE_NAMES[(live.options?.length ?? 0) % 10] }
                  setMade([...made, option])
                  if (many) setIds([...ids, option.id])
                  else end([option.id], "down", [option])
                }
              : undefined
          }
          onDone={() => end(ids, null)}
          onKeyDown={(e) => {
            if (e.key !== "Tab") return
            e.preventDefault()
            end(ids, e.shiftKey ? "left" : "right")
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function FileEditor({ field, value, finish }: EditorProps) {
  const { renderFile } = useKit()
  const [files, setFiles] = React.useState(() => filesOf(value))
  const over = React.useRef(false)
  const end = (go: Go) => {
    if (over.current) return
    over.current = true
    finish(sameValue(files, value) ? undefined : files, go)
  }
  return (
    <Popover open onOpenChange={(on) => !on && end(null)}>
      <PopoverAnchor asChild>
        <div className="absolute inset-0 flex gap-1 overflow-hidden bg-surface p-1 shadow-[inset_0_0_0_2px_var(--focus)]">
          {files.map((file) => (
            <Thumb key={file.id} file={file} renderFile={renderFile} className="aspect-[1.45] h-full" />
          ))}
        </div>
      </PopoverAnchor>
      <PopoverContent aria-label={field.name}
        align="start"
        sideOffset={4}
        data-density="compact"
        className={cn(pop, "w-[340px] p-3")}
        onOpenAutoFocus={(e) => {
          const adds = (e.currentTarget as HTMLElement).querySelector("input")
          if (!adds) return
          e.preventDefault()
          adds.focus()
        }}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => {
          e.preventDefault()
          end("stay")
        }}
      >
        <h2 className="mb-2 font-medium">{field.name}</h2>
        <Files files={files} onChange={setFiles} label={field.name} small />
        <div className="mt-3 flex justify-end">
          <button type="button" className={solidButton} onClick={() => end("stay")}>
            Done
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** Files as cards, with a place to drop more. */
function Files({ files, onChange, label, small }: { files: TableFile[]; onChange?: (files: TableFile[]) => void; label: string; small?: boolean }) {
  const { can, attach, renderFile } = useKit()
  const [busy, setBusy] = React.useState(false)
  const [over, setOver] = React.useState(false)
  const add = async (list: FileList | null) => {
    if (!list?.length || !onChange) return
    setBusy(true)
    const saved = await attach([...list])
    setBusy(false)
    if (saved.length) onChange([...files, ...saved])
  }
  return (
    <div className="flex flex-col gap-2">
      {files.length > 0 && (
        <ul className={cn("grid gap-3", small ? "grid-cols-3 gap-2" : "grid-cols-2")}>
          {files.map((file) => (
            <li key={file.id} className="group/file relative min-w-0">
              <Thumb file={file} renderFile={renderFile} className={cn("w-full rounded-[6px]", small ? "aspect-[1.3]" : "aspect-[1.08]")} />
              <p className="mt-1.5 truncate text-[11px] font-medium">{file.name}</p>
              {onChange && (
                <button type="button" aria-label={`Remove ${file.name}`} className="absolute end-1.5 top-1.5 flex size-6 items-center justify-center rounded-[3px] bg-surface text-ink opacity-0 shadow-(--elev-card) group-hover/file:opacity-100 focus-ring focus-visible:opacity-100 max-sm:size-10 pointer-coarse:opacity-100" onClick={() => onChange(files.filter((f) => f.id !== file.id))}>
                  <XIcon play="none" size={14} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {can.attach && onChange && (
        <label
          className={cn("flex cursor-pointer items-center justify-center gap-2 rounded-[6px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-field)] hover:bg-(--point) has-[input:focus-visible]:focus-outline", small || files.length ? "h-10" : "h-[60px]", over && "bg-(--pick) shadow-[inset_0_0_0_2px_var(--focus)]")}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setOver(false)
            void add(e.dataTransfer.files)
          }}
        >
          <UploadIcon play="none" />
          {busy ? (
            <span role="status">Uploading…</span>
          ) : (
            <span>
              Drop files here or <span className="text-brand underline dark:text-focus">browse</span>
            </span>
          )}
          <input
            type="file"
            multiple
            aria-label={`Add files to ${label}`}
            className="sr-only"
            onChange={(e) => {
              void add(e.target.files)
              e.target.value = ""
            }}
          />
        </label>
      )}
      {!files.length && !can.attach && <p className="py-1.5 text-ink-2">No files</p>}
    </div>
  )
}

/* The window of one record */

function RecordWindow({ table, id, order, onOpen, onClose }: { table: WorkbookTable; id: string; order: TableRecord[]; onOpen: (id: string) => void; onClose: () => void }) {
  const kit = useKit()
  const { store, tables, peopleById, can, linkTo, phone } = kit
  /* A phone has room for the fields or for the comments, so it starts with the fields. */
  const [picked, setSide] = React.useState<"comments" | "history" | null>()
  const side = picked === undefined ? (phone ? null : "comments") : picked
  const record = table.records.find((r) => r.id === id)
  const lookup = React.useMemo(() => lookupOf(table, tables, peopleById), [table, tables, peopleById])
  const at = order.findIndex((r) => r.id === id)
  const before = order[at - 1]
  const after = at < 0 ? undefined : order[at + 1]
  const title = (record && recordName(record, table.fields[0])) || `Unnamed ${itemWord(table)}`
  const write = (field: TableField, value: TableValue, options?: TableOption[]) => {
    if (!record || sameValue(value, record.values[field.id])) return
    const steps = cellSteps(store.state.tables, table, [{ record: id, field: field.id, before: record.values[field.id] ?? null, after: value }])
    store.run(`Edit ${field.name}`, options ? [{ kind: "fields", table: table.id, before: table.fields, after: table.fields.map((f) => (f.id === field.id ? { ...f, options } : f)) }, ...steps] : steps)
  }
  const drop = () => {
    if (!record) return
    store.run(`Delete ${title}`, [{ kind: "drop", table: table.id, records: [record], at: [table.records.indexOf(record)] }])
    if (after ?? before) onOpen((after ?? before)!.id)
    else onClose()
    offerUndo(store, `${title} deleted`)
  }
  const sideButton = (which: "comments" | "history", label: string, SideIcon: React.ComponentType) => (
    <Tip label={side === which ? `Hide the ${label}` : `Show the ${label}`}>
      <button type="button" aria-label={capital(label)} aria-pressed={side === which} className={cn(iconButton, "aria-pressed:bg-hover aria-pressed:text-ink")} onClick={() => setSide(side === which ? null : which)}>
        <SideIcon />
      </button>
    </Tip>
  )
  return (
    <Dialog open onOpenChange={(on) => !on && onClose()}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          /* A new record starts at its name. Any other starts at the window, so no tooltip opens over it. */
          const box = e.currentTarget as HTMLElement
          e.preventDefault()
          ;(record && !recordName(record, table.fields[0]) && box.querySelector<HTMLElement>("textarea,input") || box).focus()
        }}
        /* What was being typed is saved, as it is with a click outside. */
        onEscapeKeyDown={() => (document.activeElement as HTMLElement | null)?.blur()}
        data-density="compact"
        showCloseButton={false}
        className={cn(
          look,
          "flex h-[calc(100dvh-96px)] max-h-none flex-row flex-wrap content-start gap-0 overflow-hidden border-0 p-0 text-[13px] leading-[18px] data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-bottom-0 data-[state=open]:duration-200 max-sm:h-dvh max-sm:max-w-none max-sm:rounded-none sm:mb-2 sm:max-w-[min(100%-2rem,1104px)]",
          !side && "sm:max-w-[min(100%-2rem,800px)]"
        )}
        onKeyDown={(e) => {
          if (!(e.metaKey || e.ctrlKey) || !e.shiftKey) return
          const to = e.code === "Comma" ? before : e.code === "Period" ? after : undefined
          if (!to) return
          e.preventDefault()
          /* The field that is left saves what was typed, and the focus stays in the window. */
          e.currentTarget.focus()
          onOpen(to.id)
        }}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">Every field of this {itemWord(table)}, with its comments and its history.</DialogDescription>
        <div className="flex h-12 w-full shrink-0 items-center gap-1 border-b border-line ps-3.5 pe-3 max-sm:h-[52px] max-sm:gap-0 max-sm:px-1.5">
          {at >= 0 && (
            <>
              <Tip label="Previous" shortcut="⇧⌘,">
                <button type="button" aria-label="Previous record" disabled={!before} className={cn(iconButton, "text-ink")} onClick={() => before && onOpen(before.id)}>
                  <ChevronUpIcon play="none" />
                </button>
              </Tip>
              <Tip label="Next" shortcut="⇧⌘.">
                <button type="button" aria-label="Next record" disabled={!after} className={cn(iconButton, "text-ink")} onClick={() => after && onOpen(after.id)}>
                  <ChevronDownIcon play="none" />
                </button>
              </Tip>
              <span className="ps-1 text-ink-2 max-sm:hidden">
                {at + 1} of {order.length}
              </span>
            </>
          )}
          <span className="ms-auto" />
          {record && can.remove && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="More" className={iconButton}>
                  <MoreIcon />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" data-density="compact" className={menu}>
                {can.add && (
                  <DropdownMenuItem
                    onSelect={() => {
                      const copy = { id: newId("record"), values: record.values }
                      store.run(`Duplicate ${title}`, [{ kind: "add", table: table.id, records: [copy], at: [table.records.indexOf(record) + 1] }])
                      onOpen(copy.id)
                    }}
                  >
                    <CopyIcon /> Duplicate the {itemWord(table)}
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem variant="destructive" onSelect={drop}>
                  <TrashIcon /> Delete the {itemWord(table)}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {linkTo && (
            <Tip label="Copy a link">
              <button type="button" aria-label="Copy a link" className={iconButton} onClick={() => copyLink(linkTo({ table: table.id, record: id }))}>
                <LinkIcon />
              </button>
            </Tip>
          )}
          {sideButton("history", "history", HistoryIcon)}
          {sideButton("comments", "comments", MessageIcon)}
          <span aria-hidden className="mx-1.5 h-4 w-px bg-line max-sm:hidden" />
          <DialogClose asChild>
            <button type="button" aria-label="Close" className={iconButton}>
              <XIcon />
            </button>
          </DialogClose>
        </div>
        {record ? (
          <div className="flex h-[calc(100%-48px)] w-full min-h-0 max-sm:h-[calc(100%-52px)]">
            <div className={cn("min-w-0 flex-1 overflow-y-auto px-20 pt-11 pb-16 max-lg:px-8 max-sm:px-4 max-sm:pt-5", side && "max-sm:hidden")}>
              {table.fields.map((field, n) => (
                <RecordField key={`${id}${field.id}`} field={field} value={record.values[field.id] ?? null} first={!n} lookup={lookup} write={(value, options) => write(field, value, options)} />
              ))}
            </div>
            {side && (
              <aside aria-label={side === "comments" ? "Comments" : "History"} className="flex w-[304px] shrink-0 flex-col border-s border-line max-md:w-[260px] max-sm:w-full max-sm:border-s-0">
                {side === "comments" ? <Comments key={id} at={{ table: table.id, record: id }} comments={record.comments ?? []} word={itemWord(table)} /> : <History lines={[...(kit.log[id] ?? []), ...(record.history ?? [])]} word={itemWord(table)} />}
              </aside>
            )}
          </div>
        ) : (
          <p className="w-full p-10 text-center text-ink-2">This {itemWord(table)} is gone.</p>
        )}
      </DialogContent>
    </Dialog>
  )
}

function RecordField({ field, value, first, lookup, write }: { field: TableField; value: TableValue; first: boolean; lookup: Lookup; write: (value: TableValue, options?: TableOption[]) => void }) {
  const { can, today, people, tables, openRecord } = useKit()
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const lists = ["select", "multiSelect", "person", "link"].includes(field.type)
  const chosen = typeof value === "string" ? [value] : listOf(value)
  const other = field.type === "link" ? tables.find((t) => t.id === field.table) : undefined

  const picker = (trigger: React.ReactNode) => (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent aria-label={field.name} align="start" sideOffset={4} data-density="compact" className={cn(pop, "w-[300px]")}>
        <Picker
          label={field.name}
          placeholder={field.type === "person" ? "Find a person" : field.type === "link" ? "Find a record" : "Find an option"}
          choices={choicesOf(field, lookup, people)}
          value={chosen}
          many={field.type !== "select"}
          onChange={(ids) => write(field.type === "select" ? (ids[0] === value ? null : (ids[0] ?? null)) : ids)}
          onCreate={
            can.fields && (field.type === "select" || field.type === "multiSelect")
              ? (name) => {
                  const option: TableOption = { id: newId("option"), name, tone: TONE_NAMES[(field.options?.length ?? 0) % 10] }
                  write(field.type === "select" ? option.id : [...chosen, option.id], [...(field.options ?? []), option])
                }
              : undefined
          }
          onDone={() => setOpen(false)}
        />
      </PopoverContent>
    </Popover>
  )

  const control = () => {
    if (field.type === "checkbox")
      return (
        <button type="button" id={id} role="checkbox" aria-checked={value === true} aria-label={field.name} disabled={!can.edit} className="flex size-8 items-center justify-center rounded-[6px] shadow-[inset_0_0_0_1px_var(--line-field)] focus-ring max-sm:size-10" onClick={() => write(value !== true)}>
          {value === true && <CheckIcon play="mount" strokeWidth={1.6} className="text-(--tick)" />}
        </button>
      )
    if (field.type === "rating") {
      const max = field.max ?? 5
      return (
        <div role="radiogroup" aria-label={field.name} className="flex h-8 items-center max-sm:h-10">
          {Array.from({ length: max }, (_, n) => (
            <button key={n} type="button" role="radio" aria-checked={value === n + 1} aria-label={`${n + 1} of ${max}`} disabled={!can.edit} className="flex h-8 w-6 items-center justify-center rounded-[3px] focus-ring-inset max-sm:size-10" onClick={() => write(value === n + 1 ? null : n + 1)}>
              <StarIcon variant="solid" play="none" size={18} className={typeof value === "number" && n < value ? "text-(--gold)" : "text-ink/15"} />
            </button>
          ))}
        </div>
      )
    }
    if (field.type === "attachment") return <Files files={filesOf(value)} label={field.name} onChange={can.edit ? (files) => write(files) : undefined} />
    if (field.type === "link")
      return (
        <div className="flex flex-col gap-2">
          {chosen.map((to) => {
            const record = other?.records.find((r) => r.id === to)
            if (!record || !other) return null
            const look = lookupOf(other, tables, lookup.people)
            const facts = other.fields.slice(1).filter((f) => f.type !== "attachment" && f.type !== "longText" && !isEmpty(record.values[f.id])).slice(0, 3)
            return (
              <div key={to} className="group/link relative rounded-[6px] bg-surface shadow-(--elev-card)">
                <button type="button" className="block w-full rounded-[6px] px-3 py-2.5 text-start hover:bg-(--point) focus-ring-inset" onClick={() => openRecord({ table: other.id, record: to })}>
                  <span className="block truncate pe-8 text-[15px] leading-5 font-medium">{recordName(record, other.fields[0]) || "Unnamed record"}</span>
                  <span className="mt-1.5 flex gap-4">
                    {facts.map((f) => (
                      <span key={f.id} className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] leading-4 text-ink-2">{f.name}</span>
                        <span className="block truncate">{cellText(record.values[f.id], f, look)}</span>
                      </span>
                    ))}
                  </span>
                </button>
                {can.edit && (
                  <button type="button" aria-label={`Unlink ${recordName(record, other.fields[0])}`} className={cn(iconButton, "absolute end-1.5 top-1.5 opacity-0 group-hover/link:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100")} onClick={() => write(chosen.filter((x) => x !== to))}>
                    <XIcon play="none" size={14} />
                  </button>
                )}
              </div>
            )
          })}
          {can.edit
            ? picker(
                <button type="button" className={cn(outlineButton, "w-fit")}>
                  <PlusIcon /> Add {other ? `${/^[aeiou]/i.test(itemWord(other)) ? "an" : "a"} ${itemWord(other)}` : "a record"}
                </button>
              )
            : !chosen.length && <span className="py-1.5 text-ink-2">None</span>}
        </div>
      )
    if (lists) {
      const tokens = chosen.map((x) => <Token key={x} id={x} field={field} lookup={lookup} />)
      const box = "flex min-h-8 w-full flex-wrap items-center gap-1 rounded-[6px] bg-field py-1 ps-1.5 pe-7 text-start shadow-[inset_0_0_0_1px_var(--line-field)] max-sm:min-h-10"
      if (!can.edit) return <div className={box}>{tokens}</div>
      return picker(
        <button type="button" id={id} className={cn(box, "relative focus-ring")}>
          <span className="sr-only">Change {field.name}</span>
          {tokens}
          <ChevronDownIcon play="none" size={14} className="absolute end-2 top-1/2 -translate-y-1/2 text-ink-2" />
        </button>
      )
    }
    return <RecordText id={id} field={field} value={value} first={first} lookup={lookup} today={today} readOnly={!can.edit} write={write} />
  }

  if (first)
    return (
      <div className="mb-[33px] border-b border-line pb-4 max-sm:mb-6">
        <label htmlFor={id} className="flex items-center gap-1.5 text-ink-2">
          <FieldIcon type={field.type} /> {field.name}
        </label>
        <div className="mt-1">{control()}</div>
      </div>
    )
  return (
    <div className="mb-6 grid grid-cols-[176px_minmax(0,1fr)] max-md:grid-cols-1 max-md:gap-1.5">
      <label htmlFor={id} className="flex items-start gap-1.5 pe-3 pt-[7px] text-ink-2 max-md:pt-0">
        <FieldIcon type={field.type} className="mt-px" />
        <span className="min-w-0 wrap-anywhere">
          {field.name}
          {field.description && <span className="block text-[12px] text-ink-3">{field.description}</span>}
        </span>
      </label>
      <div className="min-w-0">{control()}</div>
    </div>
  )
}

/** A line, a number, a date or an address in the window. It saves when you leave it. */
function RecordText({ id, field, value, first, lookup, today, readOnly, write }: { id: string; field: TableField; value: TableValue; first: boolean; lookup: Lookup; today: string; readOnly: boolean; write: (value: TableValue) => void }) {
  const shown = rawText(value, field, lookup)
  const [text, setText] = React.useState(shown)
  const [was, setWas] = React.useState(shown)
  const [bad, setBad] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  if (was !== shown) {
    setWas(shown)
    setText(shown)
  }
  const long = field.type === "longText"
  const commit = () => {
    const next = readCell(text, field, lookup, today)
    if (next === undefined) return setBad(true)
    setBad(false)
    if (!sameValue(next, value)) write(next)
    else setText(shown)
  }
  const shared = {
    id,
    value: text,
    readOnly,
    "aria-invalid": bad || undefined,
    "aria-describedby": bad ? `${id}-bad` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setText(e.target.value)
      setBad(false)
    },
    onBlur: commit,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !(long && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault()
        commit()
      }
    },
  }
  const href = field.type === "url" ? safeHref(shown) : undefined
  return (
    <>
      {first ? (
        <textarea {...shared} rows={1} placeholder="Start typing" className="-mx-2 block field-sizing-content w-[calc(100%+1rem)] resize-none rounded-[6px] bg-transparent px-2 py-0.5 text-[23px] leading-8 font-medium focus-ring-inset placeholder:font-normal placeholder:text-ink-3" />
      ) : long ? (
        <textarea {...shared} rows={3} className={cn(input, "block field-sizing-content h-auto min-h-[76px] resize-none py-[7px] leading-[18px] max-sm:h-auto")} />
      ) : (
        <div className={cn("relative", field.type === "date" && "w-[177px]")}>
          <input {...shared} inputMode={isNumeric(field.type) ? "decimal" : undefined} placeholder={field.type === "date" ? dateHint(field) : undefined} className={cn(input, (href || field.type === "date") && "pe-9", bad && "shadow-[inset_0_0_0_2px_var(--danger)]")} />
          {href && (
            <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${shown}`} className={cn(iconButton, "absolute end-1 top-[3px] max-sm:top-0")}>
              <ArrowUpRightIcon play="none" size={14} />
            </a>
          )}
          {field.type === "date" && !readOnly && (
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button type="button" aria-label={`Pick a day for ${field.name}`} className={cn(iconButton, "absolute end-1 top-[3px] max-sm:top-0")}>
                  <ChevronDownIcon play="none" size={14} />
                </button>
              </PopoverTrigger>
              <PopoverContent aria-label={field.name} align="end" sideOffset={6} data-density="compact" className={cn(pop, "w-[264px] p-2")}>
                <Calendar
                  mode="single"
                  selected={typeof value === "string" ? toDate(value) : undefined}
                  defaultMonth={toDate(typeof value === "string" && value ? value : today)}
                  today={toDate(today)}
                  onSelect={(date) => {
                    write(date ? localDay(date) : null)
                    setOpen(false)
                  }}
                />
              </PopoverContent>
            </Popover>
          )}
        </div>
      )}
      {bad && (
        <p id={`${id}-bad`} role="alert" className="mt-1 text-danger-ink">
          {field.type === "date" ? `Write a day such as ${dateHint(field)}.` : "Write a number."}
        </p>
      )}
    </>
  )
}

function Comments({ at, comments, word }: { at: Place; comments: TableComment[]; word: string }) {
  const { people, peopleById, me, now, can, comment, uncomment, unsent } = useKit()
  /* Kept outside, so it is here again when you come back to the record. */
  const key = JSON.stringify([at.table, at.record])
  const text = React.useSyncExternalStore(unsent.subscribe, () => unsent.read(key), () => "")
  const setText = (words: string) => unsent.write(key, words)
  const [naming, setNaming] = React.useState<number | null>(null)
  const [pick, setPick] = React.useState(0)
  const box = React.useRef<HTMLTextAreaElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const word2 = naming === null ? "" : text.slice(naming + 1).toLowerCase()
  const names = naming === null ? [] : people.filter((p) => p.id !== me && p.name.toLowerCase().includes(word2)).slice(0, 5)
  const listId = React.useId()
  const send = async () => {
    const words = text.trim()
    if (!words) return
    setText("")
    setNaming(null)
    window.setTimeout(() => list.current?.lastElementChild?.scrollIntoView({ block: "nearest" }))
    if (await comment(at, words)) return
    const since = unsent.read(key)
    setText(since.trim() ? `${words}\n\n${since}` : words)
  }
  const name = (person: TablePerson) => {
    setText(`${text.slice(0, naming ?? 0)}@${person.name} `)
    setNaming(null)
    box.current?.focus()
  }
  return (
    <>
      <h3 className="flex h-[52px] shrink-0 items-center border-b border-line px-4 text-ink-2">
        All comments{comments.length > 0 && <span className="ms-1.5">{comments.length}</span>}
      </h3>
      {comments.length ? (
        <ul ref={list} className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          {comments.map((c) => (
            <li key={c.id} className="group/comment flex gap-2.5 py-2">
              <Face person={peopleById.get(c.who)} />
              <div className="min-w-0 flex-1">
                <p className="flex items-baseline gap-1.5">
                  <b className="truncate font-medium">{peopleById.get(c.who)?.name ?? "Somebody"}</b>
                  <span className="shrink-0 text-[11px] text-ink-2">{ago(c.at, now)}</span>
                  {can.uncomment && c.who === me && (
                    <button type="button" aria-label="Delete the comment" className="ms-auto flex size-5 shrink-0 items-center justify-center self-center rounded-[3px] text-ink-2 opacity-0 group-hover/comment:opacity-100 hover:bg-hover hover:text-ink focus-ring focus-visible:opacity-100 max-sm:-my-3 max-sm:size-10 pointer-coarse:opacity-100" onClick={() => uncomment(at, c)}>
                      <TrashIcon play="none" size={14} />
                    </button>
                  )}
                </p>
                <p className="wrap-anywhere whitespace-pre-wrap">{withNames(c.text, people)}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
          <svg viewBox="0 0 48 40" aria-hidden className="mb-4 h-10 w-12 text-edge" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M17 3h10a12 12 0 0 1 0 24h-9l-8 4 2-7A12 12 0 0 1 17 3Z" fill="var(--surface)" />
            <path d="M37 14a10.500 10.500 0 0 1 3 17l1.500 6-7-3h-6a10 10 0 0 1-8-5" fill="var(--fill)" />
          </svg>
          <h4 className="font-medium">Nothing said yet</h4>
          <p className="mt-1 text-pretty text-[12px] text-ink-2">Ask about this {word}, or name somebody with @ to bring them in.</p>
        </div>
      )}
      {can.comment && (
        <form
          className="relative shrink-0 border-t border-line p-4"
          onSubmit={(e) => {
            e.preventDefault()
            void send()
          }}
        >
          {names.length > 0 && (
            <ul id={listId} role="listbox" aria-label="People" className="absolute inset-x-4 bottom-full z-10 mb-1 rounded-[6px] bg-surface p-1 shadow-(--elev-pop)">
              {names.map((p, n) => (
                <li key={p.id} id={`${listId}-${n}`} role="option" aria-selected={n === pick} className={cn("flex h-8 cursor-default items-center gap-2 rounded-[3px] px-2 max-sm:h-11", n === pick && "bg-hover")} onPointerMove={() => setPick(n)} onPointerDown={(e) => e.preventDefault()} onClick={() => name(p)}>
                  <Face person={p} size={20} /> {p.name}
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-end gap-1 rounded-[6px] bg-field p-1 shadow-[inset_0_0_0_1px_var(--line-field)] focus-within:shadow-[inset_0_0_0_2px_var(--focus)]">
            <textarea
              ref={box}
              rows={1}
              value={text}
              aria-label="Leave a comment"
              aria-controls={names.length ? listId : undefined}
              aria-activedescendant={names.length ? `${listId}-${pick}` : undefined}
              placeholder="Leave a comment"
              className="field-sizing-content max-h-32 min-h-[30px] min-w-0 flex-1 resize-none bg-transparent px-1.5 py-1.5 leading-[18px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]"
              onChange={(e) => {
                const next = e.target.value
                setText(next)
                const start = next.lastIndexOf("@", e.target.selectionStart)
                setNaming(start >= 0 && (!start || /\s/.test(next[start - 1])) && !next.slice(start).includes("\n") && next.length - start < 24 ? start : null)
                setPick(0)
              }}
              onKeyDown={(e) => {
                if (names.length && ["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(e.key)) {
                  e.preventDefault()
                  e.stopPropagation()
                  e.nativeEvent.stopPropagation()
                  if (e.key === "ArrowDown") setPick((pick + 1) % names.length)
                  else if (e.key === "ArrowUp") setPick((pick - 1 + names.length) % names.length)
                  else if (e.key === "Escape") setNaming(null)
                  else name(names[pick])
                } else if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  void send()
                }
              }}
            />
            <button type="submit" aria-label="Send" disabled={!text.trim()} className={cn(iconButton, "size-[30px] bg-brand text-brand-ink hover:bg-(--press) hover:text-brand-ink disabled:bg-fill disabled:text-ink-2")}>
              <ArrowUpIcon />
            </button>
          </div>
        </form>
      )}
    </>
  )
}

/** The words of a comment, with the names in it marked. */
function withNames(text: string, people: TablePerson[]): React.ReactNode[] {
  const names = people.map((p) => p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  if (!names.length) return [text]
  return text.split(new RegExp(`(@(?:${names.join("|")}))`)).map((part, n) =>
    n % 2 ? (
      <span key={n} className="rounded-[3px] bg-(--link) px-0.5 font-medium">
        {part}
      </span>
    ) : (
      part
    )
  )
}

function History({ lines, word }: { lines: TableChange[]; word: string }) {
  const { peopleById, now } = useKit()
  return (
    <>
      <h3 className="flex h-[52px] shrink-0 items-center border-b border-line px-4 text-ink-2">Changes to this {word}</h3>
      {lines.length ? (
        <ol className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-2.5 py-2">
              <Face person={peopleById.get(line.who)} />
              <div className="min-w-0 flex-1">
                <p className="flex items-baseline gap-1.5">
                  <b className="truncate font-medium">{peopleById.get(line.who)?.name ?? "Somebody"}</b>
                  <span className="shrink-0 text-[11px] text-ink-2">{ago(line.at, now)}</span>
                </p>
                {line.field ? (
                  <>
                    <p className="text-ink-2">Changed {line.field}</p>
                    <p className="mt-1 flex flex-wrap gap-1 wrap-anywhere">
                      {line.before && <del className="rounded-[3px] bg-(--was) px-1 text-(--change-ink)">{line.before}</del>}
                      {line.after && <ins className="rounded-[3px] bg-(--now) px-1 text-(--change-ink) no-underline">{line.after}</ins>}
                    </p>
                  </>
                ) : (
                  <p className="text-ink-2">{line.after ?? `Made this ${word}`}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="px-6 py-10 text-center text-ink-2">Every change to a field is kept here, with what it was before.</p>
      )}
    </>
  )
}

/* The same records as cards */

const RecordCard = React.memo(function RecordCard({ record, fields, cover, tone, lookup, renderFile, wide, onOpen }: { record: TableRecord; fields: TableField[]; cover?: string; tone?: TableTone; lookup: Lookup; renderFile?: (file: TableFile) => React.ReactNode; wide?: boolean; onOpen: (id: string) => void }) {
  const [first, ...rest] = fields
  const picture = cover ? filesOf(record.values[cover])[0] : undefined
  const facts = rest.filter((f) => f.id !== cover && (wide || !isEmpty(record.values[f.id]))).slice(0, wide ? 5 : 4)
  return (
    <button type="button" data-card={record.id} className={cn("relative block w-full rounded-[6px] bg-surface p-2 text-start shadow-(--elev-card) select-none hover:shadow-[0_0_1px_rgb(0_0_0/0.48),0_0_2px_rgb(0_0_0/0.12),0_2px_8px_rgb(0_0_0/0.12)] focus-ring", !wide && "px-3 py-2.5")} onClick={() => onOpen(record.id)}>
      {cover && (wide || picture) && (
        <span aria-hidden className={cn("mb-2 block overflow-hidden rounded-[6px] bg-fill", wide ? "h-[182px]" : "h-[120px]")}>{picture && <Thumb file={picture} renderFile={renderFile} className="size-full rounded-[6px]" />}</span>
      )}
      <span className={cn("relative block", wide && "px-1 pb-1")}>
        {tone && <span aria-hidden className={cn("absolute inset-y-0 w-1 rounded-full", TONES[tone], wide ? "start-0" : "-start-1.5")} />}
        <span className={cn("block", tone && (wide ? "ps-3" : "ps-1.5"))}>
          <span className={cn("block truncate font-medium", wide ? "text-[16px] leading-6" : "text-[15px] leading-5")}>{recordName(record, first) || "Unnamed record"}</span>
          {facts.map((field) => (
            <span key={field.id} className={cn("block", wide ? "mt-2.5 h-[46px]" : "mt-2")}>
              <span className="block truncate text-[11px] leading-4 text-ink-2">{field.name}</span>
              <span className="mt-0.5 flex h-[22px] items-center gap-1 overflow-hidden">
                <CardValue field={field} value={record.values[field.id]} lookup={lookup} renderFile={renderFile} />
              </span>
            </span>
          ))}
        </span>
      </span>
    </button>
  )
})

function CardValue({ field, value, lookup, renderFile }: { field: TableField; value: TableValue | undefined; lookup: Lookup; renderFile?: (file: TableFile) => React.ReactNode }) {
  if (field.type === "select") return typeof value === "string" ? <Token id={value} field={field} lookup={lookup} /> : null
  if (field.type === "multiSelect" || field.type === "person" || field.type === "link") return listOf(value).map((id) => <Token key={id} id={id} field={field} lookup={lookup} />)
  if (field.type === "rating") return <Stars value={typeof value === "number" ? value : 0} max={field.max ?? 5} acts={false} />
  if (field.type === "checkbox") return value === true ? <CheckIcon play="none" strokeWidth={1.6} className="text-(--tick)" /> : null
  if (field.type === "attachment") return filesOf(value).map((file) => <Thumb key={file.id} file={file} renderFile={renderFile} className="h-[22px] w-8" />)
  return <span className="truncate">{cellText(value, field, lookup)}</span>
}

function toneOf(table: WorkbookTable, view: TableView, record: TableRecord) {
  const field = table.fields.find((f) => f.id === view.colorBy)
  return field && optionOf(field, String(record.values[field.id] ?? ""))?.tone
}

function addAndOpen({ store, openRecord }: Pick<Kit, "store" | "openRecord">, table: WorkbookTable, values: TableRecord["values"] = {}) {
  const record: TableRecord = { id: newId("record"), values }
  store.run(`Add a ${itemWord(table)}`, [{ kind: "add", table: table.id, records: [record], at: [table.records.length] }])
  openRecord({ table: table.id, record: record.id })
}

type CardsProps = { table: WorkbookTable; view: TableView; fields: TableField[]; records: TableRecord[]; lookup: Lookup }

function Gallery({ table, view, fields, records, lookup }: CardsProps) {
  const { openRecord, renderFile, can, store } = useKit()
  const open = useLatest((id: string) => openRecord({ table: table.id, record: id }))
  const { drawn, end, more } = useParts(records.length)
  return (
    <div className="absolute inset-0 overflow-y-auto bg-canvas p-4 pb-20">
      <ul aria-label={view.name} className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,268px),1fr))] gap-4">
        {records.slice(0, drawn).map((record) => (
          <li key={record.id} className="-m-2 p-2">
            <RecordCard record={record} fields={fields} cover={view.cover} tone={toneOf(table, view, record)} lookup={lookup} renderFile={renderFile} wide onOpen={open} />
          </li>
        ))}
      </ul>
      {drawn < records.length && (
        <button ref={end} type="button" className="mx-auto mt-4 flex h-9 items-center rounded-full bg-surface px-4 shadow-(--elev-card) hover:bg-hover focus-ring max-sm:h-12" onClick={more}>
          Show more
        </button>
      )}
      {can.add && (
        <button
          type="button"
          className="fixed bottom-6 z-20 ms-1 flex h-9 items-center gap-2 rounded-full bg-surface px-4 shadow-(--elev-pop) hover:bg-hover focus-ring max-sm:h-12"
          onClick={() => addAndOpen({ store, openRecord }, table)}
        >
          <PlusIcon /> Add a {itemWord(table)}
        </button>
      )}
    </div>
  )
}

/** Stacks by the options of one field. Drag a card, or hold Alt and press an arrow, to change its option or its place. */
function Kanban({ table, view, fields, records, lookup, change }: CardsProps & { change: ChangeView }) {
  const { store, can, openRecord, renderFile, phone } = useKit()
  const pane = React.useRef<HTMLDivElement>(null)
  const [drag, setDrag] = React.useState<{ id: string; x: number; y: number; width: number; dx: number; dy: number } | null>(null)
  const [over, setOver] = React.useState<{ stack: string; before: string | null } | null>(null)
  const [said, setSaid] = React.useState("")
  const [naming, setNaming] = React.useState(false)
  const [focusOn, setFocusOn] = React.useState<{ id: string } | null>(null)
  const dragged = React.useRef(false)
  const stackField = table.fields.find((f) => f.id === view.stackBy && f.type === "select")
  const open = useLatest((id: string) => {
    if (dragged.current) return
    openRecord({ table: table.id, record: id })
  })
  React.useEffect(() => {
    if (focusOn) pane.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(focusOn.id)}"]`)?.focus()
  }, [focusOn])

  if (!stackField) {
    const choices = table.fields.filter((f) => f.type === "select")
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-canvas p-8 text-center">
        <h2 className="text-[17px] font-medium">Pick a field to stack by</h2>
        <p className="max-w-[320px] text-pretty text-ink-2">{choices.length ? "Each option of a field with one choice becomes a stack." : "Stacks come from a field with one choice. Add one to this table first."}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {choices.map((f) => (
            <button key={f.id} type="button" className={outlineButton} onClick={() => change({ stackBy: f.id }, `Stack by ${f.name}`)}>
              <FieldIcon type={f.type} /> {f.name}
            </button>
          ))}
        </div>
      </div>
    )
  }

  const options = stackField.options ?? []
  const known = new Set(options.map((o) => o.id))
  const stackOf = (record: TableRecord) => {
    const value = record.values[stackField.id]
    return typeof value === "string" && known.has(value) ? value : ""
  }
  const stacks = ["", ...options.map((o) => o.id)].map((id) => ({ id, records: records.filter((r) => stackOf(r) === id) }))
  const nameOf = (id: string) => optionOf(stackField, id)?.name ?? "Not sorted yet"
  const sorted = (view.sorts ?? []).length > 0
  const shownFields = fields.filter((f) => f.id !== stackField.id)

  const put = (id: string, stack: string, before: string | null) => {
    const record = table.records.find((r) => r.id === id)
    if (!record || !can.edit) return
    const steps: Step[] = []
    if (stackOf(record) !== stack) steps.push({ kind: "cells", table: table.id, cells: [{ record: id, field: stackField.id, before: record.values[stackField.id] ?? null, after: stack || null }] })
    if (can.move && !sorted) {
      const now = table.records.map((r) => r.id)
      const rest = now.filter((x) => x !== id)
      const last = stacks.find((s) => s.id === stack)?.records.filter((r) => r.id !== id).at(-1)?.id
      const at = before ? rest.indexOf(before) : last ? rest.indexOf(last) + 1 : now.indexOf(id)
      rest.splice(at, 0, id)
      if (rest.join() !== now.join()) steps.push({ kind: "order", table: table.id, before: now, after: rest })
    }
    if (!steps.length) return
    const title = recordName(record, table.fields[0]) || "The card"
    store.run(`Move ${title}`, steps)
    setSaid(`${title} is in ${nameOf(stack)}`)
  }
  const add = (stack: string) => addAndOpen({ store, openRecord }, table, stack ? { [stackField.id]: stack } : {})

  const onPointerDown = (event: React.PointerEvent) => {
    dragged.current = false
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-card]")
    if (!card || event.button || !can.edit || !pane.current) return
    const id = card.dataset.card!
    const at = { x: event.clientX, y: event.clientY }
    const box = card.getBoundingClientRect()
    const touch = event.pointerType === "touch"
    let on = false
    let stop = () => {}
    const place = () => {
      const columns = [...pane.current!.querySelectorAll<HTMLElement>("[data-stack]")]
      const column = columns.find((c) => at.x >= c.getBoundingClientRect().left && at.x < c.getBoundingClientRect().right) ?? columns[0]
      const cards = [...column.querySelectorAll<HTMLElement>("[data-card]")].filter((c) => c.dataset.card !== id)
      const next = cards.find((c) => {
        const r = c.getBoundingClientRect()
        return at.y < r.top + r.height / 2
      })
      const spot = { stack: column.dataset.stack!, before: next?.dataset.card ?? null }
      setOver((old) => (old?.stack === spot.stack && old.before === spot.before ? old : spot))
      return spot
    }
    const lift = () => {
      on = true
      dragged.current = true
      stop = edgeScroll(pane.current!, () => at, { top: 0, bottom: 0, start: 40, end: 40 }, place)
    }
    /* A finger scrolls. Held still for a moment, it picks the card up. */
    const hold = touch ? window.setTimeout(() => (lift(), setDrag({ id, x: at.x, y: at.y, width: box.width, dx: at.x - box.left, dy: at.y - box.top })), 280) : 0
    const still = (e: TouchEvent) => on && e.preventDefault()
    if (touch) window.addEventListener("touchmove", still, { passive: false })
    dragUntilUp(
      event,
      (e) => {
        at.x = e.clientX
        at.y = e.clientY
        if (!on) {
          if (Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) < 5) return
          if (touch) return window.clearTimeout(hold)
          lift()
        }
        setDrag({ id, x: at.x, y: at.y, width: box.width, dx: event.clientX - box.left, dy: event.clientY - box.top })
        place()
      },
      (e) => {
        window.clearTimeout(hold)
        window.removeEventListener("touchmove", still)
        /* The click that ends a drag comes first, and opens nothing. */
        window.setTimeout(() => (dragged.current = false))
        stop()
        if (on && e) {
          const spot = place()
          put(id, spot.stack, spot.before)
        }
        setDrag(null)
        setOver(null)
      }
    )
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    const id = (event.target as HTMLElement).closest<HTMLElement>("[data-card]")?.dataset.card
    if (!id || !event.key.startsWith("Arrow")) return
    const s = stacks.findIndex((x) => x.records.some((r) => r.id === id))
    const n = stacks[s].records.findIndex((r) => r.id === id)
    const flip = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    const across = event.key === "ArrowRight" ? flip : event.key === "ArrowLeft" ? -flip : 0
    const down = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    event.preventDefault()
    if (event.altKey) {
      if (across && stacks[s + across]) put(id, stacks[s + across].id, stacks[s + across].records[n]?.id ?? null)
      if (down < 0 && n > 0) put(id, stacks[s].id, stacks[s].records[n - 1].id)
      if (down > 0 && n < stacks[s].records.length - 1) put(id, stacks[s].id, stacks[s].records[n + 2]?.id ?? null)
      return setFocusOn({ id })
    }
    let column = s + across
    while (across && stacks[column] && !stacks[column].records.length) column += across
    const next = stacks[column]?.records[Math.max(0, Math.min(stacks[column].records.length - 1, n + down))]
    if (next) setFocusOn({ id: next.id })
  }
  const lifted = drag && records.find((r) => r.id === drag.id)
  return (
    <div ref={pane} className={cn("absolute inset-0 flex overflow-x-auto bg-page", phone && !drag && "snap-x snap-mandatory")} onPointerDown={onPointerDown} onKeyDown={onKeyDown} onContextMenu={(e) => drag && e.preventDefault()}>
      {stacks.map((stack) => (
        <section key={stack.id} data-stack={stack.id} aria-label={`${nameOf(stack.id)}, ${stack.records.length}`} className="flex w-[290px] shrink-0 snap-start flex-col border-e border-line max-sm:w-[86vw]">
          <h2 className="flex h-[61px] shrink-0 items-center gap-2 px-4">
            {stack.id ? <span className={cn("inline-flex h-[22px] max-w-[210px] items-center rounded-full px-2.5 text-[15px]", TONES[optionOf(stackField, stack.id)!.tone])}><span className="truncate">{nameOf(stack.id)}</span></span> : <span className="inline-flex h-[22px] items-center rounded-full px-2.5 text-[15px] font-medium shadow-[0_0_0_1px_var(--edge)]">Not sorted yet</span>}
            <span className="text-ink-2">{stack.records.length}</span>
          </h2>
          <div className={cn("min-h-0 flex-1 overflow-y-auto px-[18px] pt-3 pb-6 max-sm:pb-20", over?.stack === stack.id && "bg-(--point)")}>
            {!stack.records.length && over?.stack !== stack.id && <p className="py-4 text-center text-[12px] text-ink-2">No {itemsWord(table)}</p>}
            <ul>
              {stack.records.map((record) => (
                <li key={record.id} className={cn("pb-2.5", drag?.id === record.id && "opacity-30")}>
                  {over?.stack === stack.id && over.before === record.id && drag?.id !== record.id && <span aria-hidden className="-mt-1.5 mb-1 block h-0.5 rounded-full bg-brand" />}
                  <RecordCard record={record} fields={shownFields} cover={view.cover} tone={toneOf(table, view, record)} lookup={lookup} renderFile={renderFile} onOpen={open} />
                </li>
              ))}
            </ul>
            {over?.stack === stack.id && !over.before && <span aria-hidden className="-mt-1.5 mb-2 block h-0.5 rounded-full bg-brand" />}
            {can.add && (
              <button type="button" className="flex h-8 w-full items-center gap-1.5 rounded-[3px] px-2 text-ink-2 hover:bg-hover hover:text-ink focus-ring max-sm:h-11" onClick={() => add(stack.id)}>
                <PlusIcon /> Add a {itemWord(table)}
              </button>
            )}
          </div>
        </section>
      ))}
      {can.fields && (
        <div className="w-[290px] shrink-0 snap-start p-4 max-sm:w-[86vw]">
          {naming ? (
            <NameForm
              label="Name of the stack"
              value=""
              action="Add"
              onDone={() => setNaming(false)}
              onSave={(name) => {
                const option: TableOption = { id: newId("option"), name, tone: TONE_NAMES[options.length % 10] }
                store.run(`Add the stack ${name}`, [{ kind: "fields", table: table.id, before: table.fields, after: table.fields.map((f) => (f.id === stackField.id ? { ...f, options: [...options, option] } : f)) }])
              }}
            />
          ) : (
            <button type="button" className="flex h-8 items-center gap-1.5 rounded-[3px] px-2 text-ink-2 hover:bg-hover hover:text-ink focus-ring max-sm:h-11" onClick={() => setNaming(true)}>
              <PlusIcon /> Add a stack
            </button>
          )}
        </div>
      )}
      {drag && lifted && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
          <div className="absolute rotate-2 motion-reduce:rotate-0" style={{ width: drag.width, transform: `translate(${drag.x - drag.dx}px, ${drag.y - drag.dy}px)` }}>
            <div className="rounded-[6px] shadow-(--elev-pop)">
              <RecordCard record={lifted} fields={shownFields} cover={view.cover} tone={toneOf(table, view, lifted)} lookup={lookup} renderFile={renderFile} onOpen={() => {}} />
            </div>
          </div>
        </div>
      )}
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  )
}

/* The data: one list of tables, with undo, redo and saves that go one after another. */

type CellChange = { record: string; field: string; before: TableValue; after: TableValue }
type Step =
  | { kind: "cells"; table: string; cells: CellChange[] }
  /* `before` is the record each new one sits in front of. It is found when the step is sent. */
  | { kind: "add" | "drop"; table: string; records: TableRecord[]; at: number[]; before?: (string | null)[] }
  | { kind: "order"; table: string; before: string[]; after: string[] }
  | { kind: "fields"; table: string; before: TableField[]; after: TableField[] }
  | { kind: "views"; table: string; before: TableView[]; after: TableView[] }
  | { kind: "addTable"; table: WorkbookTable; at: number }
  | { kind: "dropTable"; table: WorkbookTable; at: number }
  | { kind: "rename"; table: string; before: string; after: string }
/** What one undo takes back. Steps with the same `merge` become one, such as the letters typed in a filter. */
type Move = { id: string; label: string; steps: Step[]; merge?: string }
type WorkbookState = { tables: WorkbookTable[]; past: Move[]; future: Move[]; log: Record<string, TableChange[]>; waiting: number; saved: boolean }

class WorkbookStore {
  state: WorkbookState
  private listeners = new Set<() => void>()
  private queue: Promise<unknown> = Promise.resolve()
  /** What is saved, and the steps on their way that lie on top of it. */
  private kept: WorkbookTable[]
  private pending: { step: Step }[] = []
  private save: (step: Step) => Promise<Attempt<unknown>> = async () => ({ ok: true, value: undefined })
  private given: string
  private next: WorkbookTable[] | null = null
  /** The ids your server gave to what was made here. */
  private ids = new Map<string, string>()
  private gone = new Set<string>()
  private who = ""
  private people = new Map<string, TablePerson>()
  private stamp = () => new Date().toISOString()

  constructor(tables: WorkbookTable[]) {
    this.given = JSON.stringify(tables)
    this.kept = tables
    this.state = { tables, past: [], future: [], log: {}, waiting: 0, saved: false }
  }

  subscribe = (run: () => void) => {
    this.listeners.add(run)
    return () => void this.listeners.delete(run)
  }
  read = () => this.state

  private set(patch: Partial<WorkbookState>) {
    this.state = { ...this.state, ...patch }
    this.listeners.forEach((run) => run())
  }

  listen(save: (step: Step) => Promise<Attempt<unknown>>, who: string, people: Map<string, TablePerson>, now?: string) {
    this.save = save
    this.people = people
    this.who = who
    this.stamp = () => (now ? `${now}T12:00:00` : new Date().toISOString())
  }

  /** Fresh data from the app. It waits until what was changed here has been saved. */
  receive(tables: WorkbookTable[]) {
    const text = JSON.stringify(tables)
    if (text === this.given) return
    this.given = text
    const back = new Map([...this.ids].map(([ours, theirs]) => [theirs, ours]))
    const mine = back.size ? renameIds(tables, back) : tables
    if (this.state.waiting) this.next = mine
    else {
      this.kept = mine
      this.set({ tables: mine })
    }
  }

  serverId = (id: string) => this.ids.get(id) ?? id
  table = (id: string) => this.state.tables.find((t) => t.id === id)

  run(label: string, steps: Step[], merge?: string) {
    const real = steps.filter((step) => !("cells" in step) || step.cells.length)
    if (!real.length) return
    const last = this.state.past.at(-1)
    const [step] = real
    const [old] = last?.steps ?? []
    const joins = merge && last?.merge === merge && real.length === 1 && last.steps.length === 1 && step.kind === "views" && old.kind === "views"
    const move: Move = joins ? { ...last, steps: [{ ...step, before: old.before }] } : { id: newId("move"), label, steps: real, merge }
    this.set({
      tables: real.reduce(applyStep, this.state.tables),
      past: joins ? [...this.state.past.slice(0, -1), move] : [...this.state.past.slice(-99), move],
      future: [],
      log: this.noted(real),
    })
    real.forEach((step) => this.send(step, move.id))
  }

  undo() {
    const move = this.state.past.at(-1)
    if (!move) return
    const steps = move.steps.map(invert).reverse()
    this.set({ tables: steps.reduce(applyStep, this.state.tables), past: this.state.past.slice(0, -1), future: [...this.state.future, move], log: this.noted(steps) })
    steps.forEach((step) => this.send(step, move.id))
    return move
  }

  redo() {
    const move = this.state.future.at(-1)
    if (!move) return
    this.set({ tables: move.steps.reduce(applyStep, this.state.tables), past: [...this.state.past, move], future: this.state.future.slice(0, -1), log: this.noted(move.steps) })
    move.steps.forEach((step) => this.send(step, move.id))
    return move
  }

  /** For what is saved on its own and is not undone, such as a comment. */
  patch(tableId: string, recordId: string, change: (record: TableRecord) => TableRecord) {
    const patched = (tables: WorkbookTable[]) => tables.map((t) => (t.id === tableId ? { ...t, records: t.records.map((r) => (r.id === recordId ? change(r) : r)) } : t))
    this.kept = patched(this.kept)
    this.set({ tables: patched(this.state.tables) })
  }

  private noted(steps: Step[]) {
    const log = { ...this.state.log }
    const at = this.stamp()
    for (const step of steps) {
      if (step.kind !== "cells") continue
      const table = this.table(step.table)
      if (!table) continue
      const look = lookupOf(table, this.state.tables, this.people)
      for (const cell of step.cells) {
        const field = table.fields.find((f) => f.id === cell.field)
        if (!field) continue
        const line = { id: newId("change"), who: this.who, at, field: field.name, before: cellText(cell.before, field, look), after: cellText(cell.after, field, look) }
        log[cell.record] = [line, ...(log[cell.record] ?? [])]
      }
    }
    return log
  }

  private send(step: Step, move: string) {
    this.set({ waiting: this.state.waiting + 1 })
    const before = step.kind === "add" ? this.places(step.table, step.records) : undefined
    const mine = { step }
    this.pending.push(mine)
    this.queue = this.queue.then(async () => {
      /* An older step can have failed by now, and changed this one. */
      const step = mine.step
      const ready = this.toServer(step.kind === "add" ? { ...step, before } : step)
      const answer: Attempt<unknown> = ready ? await this.save(ready) : { ok: true, value: undefined }
      this.pending = this.pending.filter((one) => one !== mine)
      if (!answer.ok) {
        if (step.kind === "add") step.records.forEach((r) => this.gone.add(r.id))
        const drop = (list: Move[]) => list.filter((m) => m.id !== move)
        const past = this.forget(step, drop(this.state.past))
        this.set({ tables: this.replay(), past, future: drop(this.state.future) })
        toast.error(answer.message)
      } else {
        this.kept = applyStep(this.kept, step)
        if (step.kind === "add" && Array.isArray(answer.value)) {
          answer.value.forEach((saved: TableRecord | undefined, n) => {
            const ours = step.records[n]
            if (ours && saved?.id && saved.id !== ours.id) this.ids.set(ours.id, saved.id)
          })
        }
      }
      this.set({ waiting: this.state.waiting - 1, saved: true })
      if (!this.state.waiting && this.next) {
        this.kept = this.next
        this.set({ tables: this.next })
        this.next = null
      }
    })
  }

  /** What is saved with the steps on their way on top. Comments are not steps, so they stay as they show. */
  private replay() {
    const shown = new Map(this.state.tables.map((t) => [t.id, new Map(t.records.map((r) => [r.id, r]))]))
    return this.pending
      .reduce((tables, { step }) => applyStep(tables, step), this.kept)
      .map((t) => ({
        ...t,
        records: t.records.map((r) => {
          const now = shown.get(t.id)?.get(r.id)
          return now && now.comments !== r.comments ? { ...r, comments: now.comments } : r
        }),
      }))
  }

  /** Takes a step that failed out of the ones made after it, so none of them brings it back. Answers the undo list with the same steps in it. */
  private forget(failed: Step, past: Move[]) {
    const changed = new Map<Step, Step>()
    const left = failed.kind === "cells" ? new Map(failed.cells.map((c) => [`${c.record}:${c.field}`, c.before])) : null
    for (const one of this.pending) {
      const next = without(one.step, failed, left)
      if (next !== one.step) changed.set(one.step, next)
      one.step = next
    }
    return changed.size ? past.map((move) => ({ ...move, steps: move.steps.map((step) => changed.get(step) ?? step) })) : past
  }

  private places(tableId: string, records: TableRecord[]) {
    const all = this.table(tableId)?.records ?? []
    const made = new Set(records.map((r) => r.id))
    return records.map((record) => all.slice(all.findIndex((r) => r.id === record.id)).find((r) => !made.has(r.id))?.id ?? null)
  }

  /** The step in the ids the server knows, or null when there is nothing left to say. */
  private toServer(step: Step): Step | null {
    if (step.kind === "cells") {
      const cells = step.cells.filter((c) => !this.gone.has(c.record))
      return cells.length ? { ...step, cells: renameIds(cells, this.ids) } : null
    }
    if (step.kind === "drop") {
      const records = step.records.filter((r) => !this.gone.has(r.id))
      return records.length ? { ...step, records: renameIds(records, this.ids) } : null
    }
    if (step.kind === "order" || step.kind === "add") return renameIds(step, this.ids)
    return step
  }
}

/** Says what was deleted, with an undo that never takes back something newer. */
function offerUndo(store: WorkbookStore, text: string) {
  const move = store.state.past.at(-1)?.id
  const onClick = () => (store.state.past.at(-1)?.id === move ? void store.undo() : void toast("Something else has changed since. Undo that first.", { id: "apricot-undo", action: undefined }))
  toast(text, { id: "apricot-undo", action: { label: "Undo", onClick } })
}

/** Cells to write, with the other side of every link that points back. */
function cellSteps(tables: WorkbookTable[], table: WorkbookTable, cells: CellChange[]): Step[] {
  const real = cells.filter((c) => !sameValue(c.before, c.after))
  const back = new Map<string, Map<string, CellChange>>()
  for (const cell of real) {
    const field = table.fields.find((f) => f.id === cell.field)
    const other = field?.type === "link" && field.back ? tables.find((t) => t.id === field.table) : undefined
    if (!other || !field?.back) continue
    const [before, after] = [listOf(cell.before), listOf(cell.after)]
    for (const id of new Set([...before, ...after])) {
      if (before.includes(id) === after.includes(id)) continue
      const changes = back.get(other.id) ?? new Map<string, CellChange>()
      back.set(other.id, changes)
      const key = `${id}:${field.back}`
      const old = changes.get(key)
      const was = other.records.find((r) => r.id === id)?.values[field.back] ?? null
      const now = listOf(old ? old.after : was).filter((x) => x !== cell.record)
      changes.set(key, { record: id, field: field.back, before: was, after: after.includes(id) ? [...now, cell.record] : now })
    }
  }
  return [{ kind: "cells", table: table.id, cells: real }, ...[...back].map(([id, changes]): Step => ({ kind: "cells", table: id, cells: [...changes.values()] }))]
}

/** The same data with every id that is in `names` changed. */
function renameIds<T>(data: T, names: Map<string, string>): T {
  if (!names.size) return data
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") return names.get(value) ?? value
    if (Array.isArray(value)) return value.map(walk)
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, walk(inner)]))
    return value
  }
  return walk(data) as T
}

function invert(step: Step): Step {
  switch (step.kind) {
    case "cells":
      return { ...step, cells: step.cells.map((c) => ({ ...c, before: c.after, after: c.before })) }
    case "add":
      return { ...step, kind: "drop" }
    case "drop":
      return { ...step, kind: "add" }
    case "addTable":
      return { ...step, kind: "dropTable" }
    case "dropTable":
      return { ...step, kind: "addTable" }
    case "order":
      return { ...step, before: step.after, after: step.before }
    case "fields":
      return { ...step, before: step.after, after: step.before }
    case "views":
      return { ...step, before: step.after, after: step.before }
    case "rename":
      return { ...step, before: step.after, after: step.before }
  }
}

function applyStep(tables: WorkbookTable[], step: Step): WorkbookTable[] {
  if (step.kind === "addTable") return tables.some((t) => t.id === step.table.id) ? tables : [...tables.slice(0, step.at), step.table, ...tables.slice(step.at)]
  if (step.kind === "dropTable") return tables.filter((t) => t.id !== step.table.id)
  const change = (table: WorkbookTable): WorkbookTable => {
    switch (step.kind) {
      case "cells":
        return { ...table, records: writeCells(table.records, step.cells) }
      case "add":
        return { ...table, records: insertAt(table.records, step.records, step.at) }
      case "drop": {
        const ids = new Set(step.records.map((r) => r.id))
        return { ...table, records: table.records.filter((r) => !ids.has(r.id)) }
      }
      case "order": {
        const place = new Map(step.after.map((id, n) => [id, n]))
        return { ...table, records: [...table.records].sort((a, b) => (place.get(a.id) ?? 1e9) - (place.get(b.id) ?? 1e9)) }
      }
      case "fields":
        return { ...table, fields: step.after }
      case "views":
        return { ...table, views: step.after }
      case "rename":
        return { ...table, name: step.after }
    }
  }
  return tables.map((t) => (t.id === step.table ? change(t) : t))
}

/** A step as it would be if an older one had never been made. `left` holds the cells of the older one that no step has written since. */
function without(step: Step, failed: Step, left: Map<string, TableValue> | null): Step {
  if (!("table" in step) || !("table" in failed) || step.table !== failed.table) return step
  if (step.kind === "cells" && left) {
    let same = true
    const cells = step.cells.map((c) => {
      const key = `${c.record}:${c.field}`
      if (!left.has(key)) return c
      const before = left.get(key)!
      left.delete(key)
      same = false
      return { ...c, before }
    })
    return same ? step : { ...step, cells }
  }
  if (step.kind === "fields" && failed.kind === "fields") return { ...step, before: mergeBack(step.before, failed.before, failed.after), after: mergeBack(step.after, failed.before, failed.after) }
  if (step.kind === "views" && failed.kind === "views") return { ...step, before: mergeBack(step.before, failed.before, failed.after), after: mergeBack(step.after, failed.before, failed.after) }
  return step
}

function mergeBack<T extends { id: string }>(now: T[], before: T[], after: T[]): T[] {
  const same = (a?: T, b?: T) => JSON.stringify(a) === JSON.stringify(b)
  const old = new Map(before.map((x) => [x.id, x]))
  const made = new Map(after.map((x) => [x.id, x]))
  const kept = now.flatMap((x) => {
    if (!same(x, made.get(x.id))) return [x]
    const was = old.get(x.id)
    return was ? [was] : []
  })
  before.forEach((x, n) => {
    if (!made.has(x.id) && !kept.some((k) => k.id === x.id)) kept.splice(n, 0, x)
  })
  return kept
}

function writeCells(records: TableRecord[], cells: CellChange[]) {
  const changes = new Map<string, TableValues>()
  for (const cell of cells) changes.set(cell.record, { ...changes.get(cell.record), [cell.field]: cell.after })
  return records.map((r) => (changes.has(r.id) ? { ...r, values: { ...r.values, ...changes.get(r.id) } } : r))
}

function insertAt<T>(list: T[], items: T[], at: number[]) {
  const next = [...list]
  items
    .map((item, n) => ({ item, at: at[n] ?? next.length }))
    .sort((a, b) => a.at - b.at)
    .forEach(({ item, at }) => next.splice(at, 0, item))
  return next
}

/* What a value says, how it is read, and how two of them compare */

/** What cells need to know about the rest of the workbook: people, and the names of linked records. */
type Lookup = { people: Map<string, TablePerson>; names: Record<string, Map<string, string>> }
const nameLists = new WeakMap<TableRecord[], Map<string, string>>()

function namesOf(table: WorkbookTable) {
  let names = nameLists.get(table.records)
  if (!names) {
    const first = table.fields[0]
    names = new Map(table.records.map((r) => [r.id, recordName(r, first)]))
    nameLists.set(table.records, names)
  }
  return names
}

function lookupOf(table: WorkbookTable, tables: WorkbookTable[], people: Map<string, TablePerson>): Lookup {
  const names: Lookup["names"] = {}
  for (const field of table.fields) {
    const other = field.type === "link" && tables.find((t) => t.id === field.table)
    if (other) names[other.id] = namesOf(other)
  }
  return { people, names }
}

const sameLookup = (a: Lookup, b: Lookup) => a === b || (a.people === b.people && Object.keys(a.names).length === Object.keys(b.names).length && Object.keys(a.names).every((id) => a.names[id] === b.names[id]))

function recordName(record: TableRecord, first?: TableField) {
  const value = first && record.values[first.id]
  return value === null || value === undefined || value === "" ? "" : typeof value === "object" ? "" : first?.type === "date" ? showDate(String(value), first) : String(value)
}

const listOf = (value: TableValue | undefined): string[] => (Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [])
const filesOf = (value: TableValue | undefined): TableFile[] => (Array.isArray(value) ? value.filter((x): x is TableFile => typeof x === "object") : [])
const isEmpty = (value: TableValue | undefined) => value === null || value === undefined || value === "" || value === false || (Array.isArray(value) && !value.length)
const sameValue = (a: TableValue | undefined, b: TableValue | undefined) => (isEmpty(a) && isEmpty(b)) || JSON.stringify(a) === JSON.stringify(b)
const isNumeric = (type: TableFieldType) => type === "number" || type === "currency" || type === "percent" || type === "rating"
const optionOf = (field: TableField, id: string) => field.options?.find((o) => o.id === id)

/** One format for each number of decimals. Making one is slow, and a search reads every number in the table. */
const FORMATS = new Map<string, Intl.NumberFormat>()
function formatOf(least: number, most: number, useGrouping: boolean) {
  const key = `${least} ${most} ${useGrouping}`
  let format = FORMATS.get(key)
  if (!format) FORMATS.set(key, (format = new Intl.NumberFormat("en-US", { minimumFractionDigits: least, maximumFractionDigits: most, useGrouping })))
  return format
}

function showNumber(value: number, field: TableField) {
  const digits = field.decimals ?? (field.type === "currency" ? 2 : 0)
  const text = formatOf(digits, field.decimals === undefined && field.type !== "currency" ? 4 : digits, field.type === "currency").format(Math.abs(value))
  const sign = value < 0 ? "-" : ""
  return field.type === "currency" ? `${sign}${field.symbol ?? "$"}${text}` : field.type === "percent" ? `${sign}${text}%` : `${sign}${text}`
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function showDate(value: string, field?: TableField) {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return value
  switch (field?.dateFormat) {
    case "iso":
      return value
    case "eu":
      return `${day}/${month}/${year}`
    case "long":
      return `${MONTHS[month - 1]} ${day}, ${year}`
    default:
      return `${month}/${day}/${year}`
  }
}

/** Reads what people type for a date: 3/4/2026, 3/4, 2026-03-04, Mar 4, today, tomorrow. */
function readDate(text: string, field: TableField | undefined, today: string): string | null {
  const words = text.trim().toLowerCase()
  if (!words) return null
  if (words === "today") return today
  if (words === "tomorrow") return addDays(today, 1)
  if (words === "yesterday") return addDays(today, -1)
  const make = (year: number, month: number, day: number) => {
    const full = year < 100 ? 2000 + year : year
    const date = new Date(Date.UTC(full, month - 1, day))
    if (Number.isNaN(date.getTime()) || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null
    return date.toISOString().slice(0, 10)
  }
  const year = Number(today.slice(0, 4))
  const iso = words.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/)
  if (iso) return make(+iso[1], +iso[2], +iso[3])
  const short = words.match(/^(\d{1,2})[-/.](\d{1,2})(?:[-/.](\d{2,4}))?$/)
  if (short) {
    const [a, b] = [+short[1], +short[2]]
    return field?.dateFormat === "eu" ? make(+(short[3] ?? year), b, a) : make(+(short[3] ?? year), a, b)
  }
  const month = MONTHS.findIndex((m) => words.includes(m.toLowerCase()))
  const numbers = words.match(/\d+/g)
  return month >= 0 && numbers ? make(+(numbers[1] ?? year), month + 1, +numbers[0]) : null
}

const dayNumber = (day: string) => Math.round(Date.parse(`${day}T00:00:00Z`) / 864e5)
const addDays = (day: string, days: number) => new Date((dayNumber(day) + days) * 864e5).toISOString().slice(0, 10)
const toDate = (day: string) => {
  const [y, m, d] = day.split("-").map(Number)
  return new Date(y, m - 1, d)
}

/** A cell as text: what is copied, searched, filtered and read out. */
function cellText(value: TableValue | undefined, field: TableField, look: Lookup): string {
  if (value === null || value === undefined) return ""
  switch (field.type) {
    case "number":
    case "currency":
    case "percent":
      return typeof value === "number" ? showNumber(value, field) : ""
    case "rating":
      return typeof value === "number" && value ? String(value) : ""
    case "date":
      return typeof value === "string" ? showDate(value, field) : ""
    case "checkbox":
      return value === true ? "checked" : ""
    case "select":
      return typeof value === "string" ? (optionOf(field, value)?.name ?? "") : ""
    case "multiSelect":
      return listOf(value).flatMap((id) => optionOf(field, id)?.name ?? []).join(", ")
    case "person":
      return listOf(value).flatMap((id) => look.people.get(id)?.name ?? []).join(", ")
    case "link":
      return listOf(value).flatMap((id) => look.names[field.table ?? ""]?.get(id) ?? []).join(", ")
    case "attachment":
      return filesOf(value).map((f) => f.name).join(", ")
    default:
      return typeof value === "string" || typeof value === "number" ? String(value) : ""
  }
}

/**
 * Text as a value of a field, or undefined when the field cannot hold it.
 * `add` is asked for the id of an option that is not there yet.
 */
function readCell(text: string, field: TableField, look: Lookup, today: string, add?: (name: string) => string | undefined): TableValue | undefined {
  const words = text.trim()
  if (field.type === "checkbox") return /^(checked|true|yes|1|x|✓)$/i.test(words)
  if (!words) return null
  const list = () => words.split(/\s*[,;\n]\s*/).filter(Boolean)
  const named = (names: Iterable<[string, string]>, wanted: string) => {
    for (const [id, name] of names) if (name.toLowerCase() === wanted.toLowerCase()) return id
  }
  const options = (field.options ?? []).map((o): [string, string] => [o.id, o.name])
  switch (field.type) {
    case "number":
    case "currency":
    case "percent":
    case "rating": {
      const number = readNumberWithUnit(words, field.decimals)
      if (Number.isNaN(number)) return undefined
      if (field.type === "rating") return Math.max(0, Math.min(field.max ?? 5, Math.round(number))) || null
      return number
    }
    case "date":
      return readDate(words, field, today) ?? undefined
    case "select":
      return named(options, words) ?? add?.(words)
    case "multiSelect": {
      const ids = list().flatMap((name) => named(options, name) ?? add?.(name) ?? [])
      return ids.length ? [...new Set(ids)] : undefined
    }
    case "person": {
      const ids = list().flatMap((name) => named([...look.people].map(([id, p]): [string, string] => [id, p.name]), name) ?? [])
      return ids.length ? ids : undefined
    }
    case "link": {
      const names = look.names[field.table ?? ""] ?? new Map<string, string>()
      const whole = named(names, words)
      const ids = whole ? [whole] : list().flatMap((name) => named(names, name) ?? [])
      return ids.length ? ids : undefined
    }
    case "attachment":
      return undefined
    default:
      return field.type === "longText" ? text : words.replace(/\s*\n\s*/g, " ")
  }
}

/** Below zero when a comes first. Empty ones come first, as they do in a list from A to Z. */
function compareCells(a: TableValue | undefined, b: TableValue | undefined, field: TableField, look: Lookup) {
  const none = Number(isEmpty(b)) - Number(isEmpty(a))
  if (none || isEmpty(a)) return none
  if (typeof a === "number" && typeof b === "number") return a - b
  if (field.type === "select") return (field.options ?? []).findIndex((o) => o.id === a) - (field.options ?? []).findIndex((o) => o.id === b)
  if (field.type === "date") return String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0
  if (field.type === "attachment") return filesOf(a).length - filesOf(b).length
  return cellText(a, field, look).localeCompare(cellText(b, field, look), "en", { numeric: true, sensitivity: "base" })
}

const TEXT_OPERATORS: TableOperator[] = ["contains", "lacks", "is", "isNot", "empty", "filled"]
const LIST_OPERATORS: TableOperator[] = ["anyOf", "allOf", "noneOf", "empty", "filled"]
const NUMBER_OPERATORS: TableOperator[] = ["is", "isNot", "more", "less", "atLeast", "atMost", "empty", "filled"]
const OPERATORS: Record<TableFieldType, TableOperator[]> = {
  text: TEXT_OPERATORS,
  longText: TEXT_OPERATORS,
  url: TEXT_OPERATORS,
  attachment: ["filled", "empty"],
  checkbox: ["is"],
  multiSelect: LIST_OPERATORS,
  select: ["is", "isNot", "anyOf", "noneOf", "empty", "filled"],
  person: LIST_OPERATORS,
  link: ["contains", "lacks", "empty", "filled"],
  date: ["is", "before", "after", "onBefore", "onAfter", "empty", "filled"],
  number: NUMBER_OPERATORS,
  currency: NUMBER_OPERATORS,
  percent: NUMBER_OPERATORS,
  rating: NUMBER_OPERATORS,
}

function operatorName(operator: TableOperator, type: TableFieldType) {
  const number = isNumeric(type)
  const names: Record<TableOperator, string> = {
    contains: "contains",
    lacks: "does not contain",
    is: number ? "=" : "is",
    isNot: number ? "≠" : "is not",
    more: ">",
    less: "<",
    atLeast: "≥",
    atMost: "≤",
    anyOf: type === "select" ? "is any of" : "has any of",
    allOf: "has all of",
    noneOf: type === "select" ? "is none of" : "has none of",
    before: "is before",
    after: "is after",
    onBefore: "is on or before",
    onAfter: "is on or after",
    empty: "is empty",
    filled: "is not empty",
  }
  return names[operator]
}

/** The days a date filter offers. A number is so many days from today. */
const DAYS = [
  { value: "0", label: "today" },
  { value: "1", label: "tomorrow" },
  { value: "-1", label: "yesterday" },
  { value: "-7", label: "one week ago" },
  { value: "7", label: "one week from now" },
  { value: "-30", label: "30 days ago" },
  { value: "30", label: "30 days from now" },
]

/** A filter that is not finished lets everything through. */
function filterReady(filter: TableFilter) {
  if (filter.is === "empty" || filter.is === "filled") return true
  return Array.isArray(filter.value) ? filter.value.length > 0 : filter.value !== undefined && filter.value !== ""
}

function passes(filter: TableFilter, record: TableRecord, field: TableField, look: Lookup, today: string): boolean {
  const value = record.values[field.id]
  if (filter.is === "empty") return isEmpty(value)
  if (filter.is === "filled") return !isEmpty(value)
  const wanted = filter.value ?? ""
  const words = Array.isArray(wanted) ? wanted : [wanted]
  if (field.type === "checkbox") return (value === true) === (wanted === "true")
  if (isNumeric(field.type)) {
    const number = readNumberWithUnit(words[0], field.decimals)
    if (typeof value !== "number") return filter.is === "isNot"
    if (filter.is === "is") return value === number
    if (filter.is === "isNot") return value !== number
    if (filter.is === "more") return value > number
    if (filter.is === "less") return value < number
    return filter.is === "atLeast" ? value >= number : value <= number
  }
  if (field.type === "date") {
    if (typeof value !== "string" || !value) return false
    const day = /^-?\d{1,3}$/.test(words[0]) ? addDays(today, Number(words[0])) : words[0]
    if (filter.is === "is") return value === day
    if (filter.is === "before") return value < day
    if (filter.is === "after") return value > day
    return filter.is === "onBefore" ? value <= day : value >= day
  }
  if (field.type === "select" || field.type === "multiSelect" || field.type === "person") {
    const has = typeof value === "string" ? [value] : listOf(value)
    if (filter.is === "is") return has[0] === words[0]
    if (filter.is === "isNot") return has[0] !== words[0]
    if (filter.is === "allOf") return words.every((id) => has.includes(id))
    return words.some((id) => has.includes(id)) === (filter.is === "anyOf")
  }
  const text = cellText(value, field, look).toLowerCase()
  const word = words[0].toLowerCase()
  if (filter.is === "is") return text === word
  if (filter.is === "isNot") return text !== word
  return text.includes(word) === (filter.is === "contains")
}

const SUMMARIES: Record<TableSummary, { short: string; long: string }> = {
  empty: { short: "Empty", long: "Empty" },
  filled: { short: "Filled", long: "Filled" },
  unique: { short: "Unique", long: "Unique" },
  percentFilled: { short: "Filled", long: "Percent filled" },
  sum: { short: "Sum", long: "Sum" },
  average: { short: "Avg", long: "Average" },
  median: { short: "Median", long: "Median" },
  min: { short: "Min", long: "Min" },
  max: { short: "Max", long: "Max" },
  range: { short: "Range", long: "Range" },
  earliest: { short: "Earliest", long: "Earliest date" },
  latest: { short: "Latest", long: "Latest date" },
  checked: { short: "Checked", long: "Checked" },
  unchecked: { short: "Unchecked", long: "Unchecked" },
  percentChecked: { short: "Checked", long: "Percent checked" },
}

function summariesFor(type: TableFieldType): TableSummary[] {
  if (type === "checkbox") return ["checked", "unchecked", "percentChecked"]
  const all: TableSummary[] = ["empty", "filled", "unique", "percentFilled"]
  if (type === "date") return ["earliest", "latest", ...all]
  return isNumeric(type) ? ["sum", "average", "median", "min", "max", "range", ...all] : all
}

function summarize(kind: TableSummary, field: TableField, records: TableRecord[], look: Lookup): string {
  const values = records.map((r) => r.values[field.id])
  const filled = values.filter((v) => !isEmpty(v))
  const percent = (part: number) => (records.length ? `${Math.round((part / records.length) * 100)}%` : "0%")
  switch (kind) {
    case "empty":
    case "unchecked":
      return String(records.length - filled.length)
    case "filled":
    case "checked":
      return String(filled.length)
    case "percentFilled":
    case "percentChecked":
      return percent(filled.length)
    case "unique":
      return String(new Set(filled.map((v) => cellText(v, field, look))).size)
    case "earliest":
    case "latest": {
      const days = filled.map(String).sort()
      return days.length ? showDate(kind === "earliest" ? days[0] : days[days.length - 1], field) : "None"
    }
  }
  const numbers = filled.filter((v): v is number => typeof v === "number").sort((a, b) => a - b)
  if (!numbers.length) return "0"
  const total = numbers.reduce((a, b) => a + b, 0)
  const middle = (numbers[Math.floor((numbers.length - 1) / 2)] + numbers[Math.ceil((numbers.length - 1) / 2)]) / 2
  const result = { sum: total, average: total / numbers.length, median: middle, min: numbers[0], max: numbers[numbers.length - 1], range: numbers[numbers.length - 1] - numbers[0] }[kind]
  /* Without decimals of its own a field shows up to four, which is too many for an average. */
  const rounded = kind === "average" && field.decimals === undefined && field.type !== "currency" ? Math.round(result * 10) / 10 : result
  return showNumber(rounded, field.type === "rating" ? { ...field, type: "number" } : field)
}

/* What a view shows, and where each row is */

function viewFields(table: WorkbookTable, view: TableView) {
  const [first, ...rest] = table.fields
  if (!first) return []
  const place = new Map((view.order ?? []).map((id, n) => [id, n]))
  const at = (field: TableField, n: number) => place.get(field.id) ?? 1000 + n
  const all = rest.map((field, n) => ({ field, at: at(field, n) })).sort((a, b) => a.at - b.at)
  return [first, ...all.map((x) => x.field)]
}

/** Records that keep their place while you work on them: as they were before the change, or null for a new one. */
type Held = Record<string, { was: TableRecord | null; after?: string | null }>

type LayoutItem = { top: number; height: number } & (
  | { kind: "group"; key: string; depth: number; field: TableField; value: TableValue; records: TableRecord[]; open: boolean }
  | { kind: "row"; key: string; record: TableRecord; number: number }
  | { kind: "add"; key: string; preset: TableValues; last: string | null }
)
type Shown = { records: TableRecord[]; items: LayoutItem[]; height: number; groups: string[]; filtered: number }

const GROUP_ROW = 48
const ADD_ROW = 31
const GAP = 8

function arrange(table: WorkbookTable, view: TableView, look: Lookup, today: string, held: Held, closed: ReadonlySet<string>, rowHeight: number, canAdd: boolean): Shown {
  const fields = new Map(table.fields.map((f) => [f.id, f]))
  const filters = (view.filters ?? []).filter((f) => fields.has(f.field) && filterReady(f))
  const sorts = (view.sorts ?? []).filter((s) => fields.has(s.field))
  const groups = (view.groups ?? []).filter((g) => fields.has(g.field)).slice(0, 3)
  const as = (record: TableRecord) => held[record.id]?.was ?? record
  const isNew = (record: TableRecord) => held[record.id]?.was === null
  const test = (record: TableRecord) => {
    if (!filters.length) return true
    const pass = (f: TableFilter) => passes(f, as(record), fields.get(f.field)!, look, today)
    return view.join === "or" ? filters.some(pass) : filters.every(pass)
  }
  let records = table.records.filter((r) => !isNew(r) && test(r))
  const filtered = table.records.filter((r) => !isNew(r)).length - records.length
  const order = [...groups, ...sorts]
  if (order.length) {
    records = records
      .map((record, n) => ({ record, n }))
      .sort((a, b) => {
        for (const sort of order) {
          const field = fields.get(sort.field)!
          const by = compareCells(as(a.record).values[field.id], as(b.record).values[field.id], field, look)
          if (by) return sort.down ? -by : by
        }
        return a.n - b.n
      })
      .map((x) => x.record)
  }
  /* A new record stays beside the one it was made from, until you leave it. */
  for (const fresh of table.records.filter(isNew)) {
    const after = held[fresh.id].after
    if (!order.length && !filters.length) {
      const before = new Set(table.records.slice(0, table.records.indexOf(fresh)).map((r) => r.id))
      const at = records.findLastIndex((r) => before.has(r.id))
      records.splice(at + 1, 0, fresh)
    } else if (after === undefined) records.push(fresh)
    else records.splice(records.findIndex((r) => r.id === after) + 1, 0, fresh)
  }

  const items: LayoutItem[] = []
  const keys: string[] = []
  let top = 0
  let number = 0
  const put = (item: DistributiveOmit<LayoutItem, "top" | "height">, height: number) => {
    items.push({ ...item, top, height } as LayoutItem)
    top += height
  }
  const lines = (list: TableRecord[], preset: TableValues, key: string) => {
    for (const record of list) put({ kind: "row", key: record.id, record, number: ++number }, rowHeight)
    if (canAdd) put({ kind: "add", key: `add:${key}`, preset, last: list.at(-1)?.id ?? null }, ADD_ROW)
  }
  const walk = (list: TableRecord[], depth: number, preset: TableValues, path: string) => {
    const group = groups[depth]
    if (!group) return lines(list, preset, path)
    const field = fields.get(group.field)!
    const parts = new Map<string, TableRecord[]>()
    let last = ""
    for (const record of list) {
      const text = isNew(record) && parts.size ? last : JSON.stringify(isEmpty(as(record).values[field.id]) ? null : as(record).values[field.id])
      last = text
      parts.set(text, [...(parts.get(text) ?? []), record])
    }
    for (const [text, members] of parts) {
      const value: TableValue = JSON.parse(text)
      const key = `${path}/${field.id}:${text}`
      const open = !closed.has(key)
      keys.push(key)
      put({ kind: "group", key, depth, field, value, records: members, open }, GROUP_ROW)
      if (open) {
        walk(members, depth + 1, { ...preset, [field.id]: value }, key)
        if (depth < groups.length - 1) continue
      } else number += members.length
      top += GAP
    }
  }
  walk(records, 0, {}, "")
  return { records, items, height: top, groups: keys, filtered }
}
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

/** The first item that ends below `y`. */
function itemAt(items: LayoutItem[], y: number) {
  let low = 0
  let high = items.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (items[middle].top + items[middle].height <= y) low = middle + 1
    else high = middle
  }
  return low
}

/* The clipboard, as spreadsheets read and write it */

/** Tab separated text. A cell with a tab, a new line or a quote is quoted. */
const toLines = (rows: string[][]) => rows.map((row) => row.map((cell) => (/[\t\n"]/.test(cell) ? `"${cell.replaceAll('"', '""')}"` : cell)).join("\t")).join("\n")

function readLines(text: string): string[][] {
  const rows: string[][] = [[]]
  let cell = ""
  let quoted = false
  const clean = text.replace(/\r\n?/g, "\n").replace(/\n$/, "")
  for (let i = 0; i < clean.length; i++) {
    const letter = clean[i]
    if (quoted) {
      if (letter !== '"') cell += letter
      else if (clean[i + 1] === '"') cell += clean[++i]
      else quoted = false
    } else if (letter === '"' && !cell) quoted = true
    else if (letter === "\t" || letter === "\n") {
      rows[rows.length - 1].push(cell)
      cell = ""
      if (letter === "\n") rows.push([])
    } else cell += letter
  }
  rows[rows.length - 1].push(cell)
  return rows
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)
const toHtml = (rows: string[][]) => `<table>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell).replaceAll("\n", "<br>")}</td>`).join("")}</tr>`).join("")}</table>`

/** What a fill puts after `source`: two numbers, dates or numbered names go on in the same steps, anything else repeats. */
function fillSeries(source: TableValue[], count: number, back: boolean): TableValue[] {
  const list = back ? [...source].reverse() : source
  const steady = (numbers: number[]) => {
    if (numbers.length < 2) return null
    const step = numbers[1] - numbers[0]
    return numbers.every((n, i) => !i || Math.abs(n - numbers[i - 1] - step) < 1e-9) ? step : null
  }
  const go = <T extends TableValue>(numbers: number[], write: (n: number) => T) => {
    const step = steady(numbers)
    return step === null ? null : Array.from({ length: count }, (_, i) => write(Math.round((numbers[numbers.length - 1] + step * (i + 1)) * 1e6) / 1e6))
  }
  let next: TableValue[] | null = null
  if (list.every((v): v is number => typeof v === "number")) next = go(list, (n) => n)
  else if (list.every((v): v is string => typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v))) next = go(list.map(dayNumber), (n) => addDays("1970-01-01", n))
  else {
    const parts = list.map((v) => (typeof v === "string" ? v.match(/^(.*?)(\d+)$/) : null))
    if (parts.every((p) => p && p[1] === parts[0]?.[1])) next = go(parts.map((p) => Number(p![2])), (n) => `${parts[0]![1]}${n}`)
  }
  return next ?? Array.from({ length: count }, (_, i) => list[i % list.length])
}

/* Small helpers */

const FALLBACK = "That did not save, so it is back as it was. Try again."
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`
const itemWord = (table: WorkbookTable) => table.item ?? "record"
const itemsWord = (table: WorkbookTable) => table.items ?? `${itemWord(table)}s`
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
/** Follows only addresses that open a page, a mail or a call. */
const safeHref = (text: string) => (/^(https?:|mailto:|tel:|\/|#)/i.test(text) ? text : /^[\w-]+(\.[\w-]+)+/.test(text) ? `https://${text}` : undefined)
const never = () => () => {}

/** "Table 3" when there are a Table and a Table 2. */
function nextName(base: string, names: string[]) {
  let n = 1
  const name = () => (n === 1 ? base : `${base} ${n}`)
  while (names.includes(name())) n++
  return name()
}

function withToggled<T>(set: ReadonlySet<T>, item: T): ReadonlySet<T> {
  const next = new Set(set)
  if (!next.delete(item)) next.add(item)
  return next
}

/** The same object with one key set, or without it when the value is undefined. */
function withKey<T>(all: Record<string, T> | undefined, key: string, value: T | undefined): Record<string, T> {
  return Object.fromEntries([...Object.entries(all ?? {}).filter(([k]) => k !== key), ...(value === undefined ? [] : [[key, value] as [string, T]])])
}

async function copyWords(words: string, done: string) {
  try {
    await navigator.clipboard.writeText(words)
    toast(done, { id: "apricot-copy" })
  } catch {
    toast.error("Your browser did not let this page copy.", { id: "apricot-copy" })
  }
}
const copyLink = (href: string) => void copyWords(new URL(href, window.location.href).href, "Link copied")

function downloadCsv(name: string, fields: TableField[], records: TableRecord[], look: Lookup) {
  /* A quote in front keeps a spreadsheet from running a cell that starts like a formula. */
  const cell = (text: string) => `"${(/^[=+@]|^-(?![\d.])/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`
  const lines = [fields.map((f) => cell(f.name)), ...records.map((r) => fields.map((f) => cell(cellText(r.values[f.id], f, look))))].map((line) => line.join(","))
  const url = URL.createObjectURL(new Blob([`\ufeff${lines.join("\r\n")}`], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}

function useMedia(query: string) {
  return React.useSyncExternalStore(
    React.useCallback(
      (changed: () => void) => {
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

/** "2 hours ago", or the day. Empty until the browser has said what time it is. */
function ago(at: string, now: number | null) {
  const then = Date.parse(at)
  if (now === null || Number.isNaN(then)) return ""
  const minutes = Math.round((now - then) / 60000)
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${plural(minutes, "minute", "minutes")} ago`
  if (minutes < 1440) return `${plural(Math.round(minutes / 60), "hour", "hours")} ago`
  if (minutes < 10080) return `${plural(Math.round(minutes / 1440), "day", "days")} ago`
  return showDate(at.slice(0, 10), { id: "", name: "", type: "date", dateFormat: "long" })
}

export {
  ApricotTableScreen,
  type ApricotTablePanel,
  type ApricotTableScreenProps,
  type WorkbookTable,
  type TableChange,
  type TableComment,
  type TableField,
  type TableFieldType,
  type TableFile,
  type TableFilter,
  type TableNote,
  type TablePatch,
  type TablePerson,
  type TablePlace,
  type TableRecord,
  type TableRowHeight,
  type TableSort,
  type TableSummary,
  type TableTone,
  type TableValue,
  type TableValues,
  type TableView,
}
