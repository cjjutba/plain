"use client"

import * as React from "react"
import "@fontsource-variable/figtree"
import "@fontsource/poppins/300.css"
import "@fontsource/poppins/500.css"
import "@fontsource/poppins/600.css"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { BoldIcon } from "@/components/icons/bold"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { ClockIcon } from "@/components/icons/clock"
import { CloudAlertIcon } from "@/components/icons/cloud-alert"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { ExpandIcon } from "@/components/icons/expand"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { HashIcon } from "@/components/icons/hash"
import { HomeIcon } from "@/components/icons/home"
import { InfoIcon } from "@/components/icons/info"
import { ItalicIcon } from "@/components/icons/italic"
import { KanbanIcon } from "@/components/icons/kanban"
import { ListIcon } from "@/components/icons/list"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { ListOrderedIcon } from "@/components/icons/list-ordered"
import { LogOutIcon } from "@/components/icons/log-out"
import { MenuIcon } from "@/components/icons/menu"
import { MinusIcon } from "@/components/icons/minus"
import { PaletteIcon } from "@/components/icons/palette"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { ReplyIcon } from "@/components/icons/reply"
import { RowsIcon } from "@/components/icons/rows"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SlidersIcon } from "@/components/icons/sliders"
import { SmileIcon } from "@/components/icons/smile"
import { SparklesIcon } from "@/components/icons/sparkles"
import { StarIcon } from "@/components/icons/star"
import { StrikethroughIcon } from "@/components/icons/strikethrough"
import { TableIcon } from "@/components/icons/table"
import { ThumbsUpIcon } from "@/components/icons/thumbs-up"
import { TrashIcon } from "@/components/icons/trash"
import { TypeIcon } from "@/components/icons/type"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { XIcon } from "@/components/icons/x"

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Calendar } from "@/components/ui/calendar"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { toast } from "@/components/ui/toast"
import { useLatest } from "@/lib/block-hooks"
import { followLink, initials, localDay, newId } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, restoreItems, useSavedList, type Answer, type Created, type Restored } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"

/*
 * A board of work in loud flat cells: groups of rows with people, labels,
 * dates and sums, and the same rows as a timeline, a gantt, a kanban and
 * charts. Every value is changed where it stands, by mouse or by keyboard.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, so change a colour or a size here and the whole
 * screen follows.
 */
const look = cn(
  "subpixel-antialiased [font-family:'Figtree_Variable',Figtree,system-ui,'Segoe_UI',Roboto,sans-serif]",
  "[--page:#ffffff] [--canvas:#eceff8] [--surface:#ffffff] [--field:#ffffff] [--fill:#f6f7fb] [--hover:rgb(103_104_121/0.1)] [--raised:#e7e9ef]",
  "[--line:#d0d4e4] [--line-soft:#e7e9ef] [--line-strong:#c3c6d4] [--line-field:#c3c6d4] [--radius:10px] [--card-radius:18px] [--edge:#7f849a]",
  "[--ink:#323338] [--ink-2:#676879] [--ink-3:#676879] [--danger:#d83a52] [--danger-ink:#b8293f] [--danger-fill:#d83a52]",
  "[--brand:#0073ea] [--brand-ink:#ffffff] [--focus:#0073ea] [--press:#0060b9] [--accent-ink:#0068d3] [--primary:#0073ea] [--primary-foreground:#ffffff]",
  "[--picked:#cce5ff] [--point:#f4f6fc] [--tip:#323338] [--tip-ink:#ffffff] [--blank:#c4c4c4] [--blank-ink:#323338] [--ok:#00854d] [--late:#d83a52] [--rest:#4a4c58] [--star:#c79200]",
  "[--elev-card:0_4px_6px_-4px_rgb(0_0_0/0.1)] [--elev-pop:0_6px_20px_rgb(0_0_0/0.2)] [--elev-modal:0_15px_50px_rgb(0_0_0/0.3)] [--overlay:rgb(41_47_76/0.7)] [--popover:#ffffff] [--popover-foreground:#323338]",
  "dark:[--page:#181b34] dark:[--canvas:#292f4c] dark:[--surface:#30324e] dark:[--field:#181b34] dark:[--fill:#22264a] dark:[--hover:rgb(151_154_167/0.18)] dark:[--raised:#434660]",
  "dark:[--line:#4b4e69] dark:[--line-soft:#3c3f59] dark:[--line-strong:#5d617d] dark:[--line-field:#6b6f8a] dark:[--edge:#8f94aa]",
  "dark:[--ink:#d5d8df] dark:[--ink-2:#a9acb9] dark:[--ink-3:#a9acb9] dark:[--danger:#e44258] dark:[--danger-ink:#ff8d9c] dark:[--danger-fill:#d83a52]",
  "dark:[--brand:#0073ea] dark:[--focus:#69a7ef] dark:[--press:#0060b9] dark:[--accent-ink:#79b1f3]",
  "dark:[--picked:#133774] dark:[--point:#1f2342] dark:[--tip:#e7e9ef] dark:[--tip-ink:#323338] dark:[--blank:#6b6f8a] dark:[--blank-ink:#ffffff] dark:[--ok:#33d391] dark:[--late:#ff8d9c] dark:[--rest:#5d617d] dark:[--star:#ffcb00]",
  "dark:[--elev-card:0_4px_6px_-4px_rgb(9_11_25/0.5)] dark:[--elev-pop:0_6px_20px_rgb(9_11_25/0.6)] dark:[--elev-modal:0_15px_50px_rgb(9_11_25/0.7)] dark:[--overlay:rgb(9_11_25/0.7)] dark:[--popover:#30324e] dark:[--popover-foreground:#d5d8df]"
)
const heading = "[font-family:Poppins,'Figtree_Variable',sans-serif] font-medium"

/** The colours a label, a group and a person can have. A name goes in your data, not the value. */
const PALETTE = {
  "deep-green": "#037f4c",
  green: "#00c875",
  lime: "#9cd326",
  olive: "#cab641",
  yellow: "#ffcb00",
  orange: "#fdab3d",
  "deep-orange": "#ff6d3b",
  peach: "#ffadad",
  coral: "#ff7575",
  red: "#df2f4a",
  wine: "#bb3354",
  magenta: "#e50073",
  pink: "#ff5ac4",
  candy: "#faa1f1",
  purple: "#9d50dd",
  violet: "#784bd1",
  indigo: "#5559df",
  navy: "#225091",
  blue: "#579bfc",
  ocean: "#007eb5",
  aqua: "#4eccc6",
  sky: "#66ccff",
  steel: "#a9bee8",
  lavender: "#bda8f9",
  teal: "#175a63",
  brown: "#7f5347",
  sand: "#cd9282",
  slate: "#757575",
} as const

/*
 * White cannot be read on the loudest of these. The fill stays as loud as it
 * is, and its text turns into a deep shade of the same colour instead.
 */
const rgbOf = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))
const lightOf = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: number[], b: number[]) => {
  const [high, low] = [lightOf(a), lightOf(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}
/** The first mix of `from` and `to` that can be read against `behind`. */
function toward(from: number[], to: number[], behind: number[], least: number) {
  for (let part = 0; part < 1; part += 0.04) {
    const mix = from.map((v, n) => Math.round(v + (to[n] - v) * part))
    if (contrast(mix, behind) >= least) return `rgb(${mix.join(" ")})`
  }
  return `rgb(${to.join(" ")})`
}
const [WHITE, BLACK, NIGHT] = [
  [255, 255, 255],
  [0, 0, 0],
  [48, 50, 78],
]
const TONES = Object.fromEntries(
  Object.entries(PALETTE).map(([name, hex]) => {
    const fill = rgbOf(hex)
    return [
      name,
      {
        fill: hex as string,
        /** Text on the fill. */
        ink: contrast(fill, WHITE) >= 4.5 ? "#ffffff" : toward(fill, BLACK, fill, 5.2),
        /** Text in this colour on white, and a fill that takes white text. */
        deep: toward(fill, BLACK, WHITE, 4.6),
        /** Text in this colour on the dark pages. */
        pale: toward(fill, WHITE, NIGHT, 4.6),
      },
    ]
  })
) as Record<RainbowColor, { fill: string; ink: string; deep: string; pale: string }>
const COLORS = Object.keys(PALETTE) as RainbowColor[]
const toneOf = (color?: RainbowColor) => TONES[color ?? "slate"] ?? TONES.slate
/** A cell or an avatar in a colour. */
const filled = (color?: RainbowColor) => ({ background: toneOf(color).fill, color: toneOf(color).ink })
/** Custom properties for the parts of a group. `toned` is its text. */
const toneVars = (color?: RainbowColor) =>
  ({ "--tone": toneOf(color).fill, "--tone-deep": toneOf(color).deep, "--tone-pale": toneOf(color).pale }) as React.CSSProperties
const toned = "text-(--tone-deep) dark:text-(--tone-pale)"

const ease = "ease-[cubic-bezier(0.4,0,0.2,1)]"
const press = cn("transition-[background-color,color,border-color,scale] duration-[70ms] active:scale-95 motion-reduce:active:scale-100", ease)
const base = "relative inline-flex shrink-0 items-center justify-center rounded-[4px] whitespace-nowrap focus-ring select-none disabled:pointer-events-none disabled:opacity-45"
/** A button with words and nothing around it. */
const plain = cn(base, press, "h-8 gap-2 px-2 text-[14px] hover:bg-hover aria-expanded:bg-(--picked) aria-pressed:bg-(--picked) data-[on]:bg-(--picked) max-md:h-10")
const square = cn(base, press, "size-8 hover:bg-hover aria-expanded:bg-(--picked) aria-pressed:bg-(--picked) max-md:size-10")
const outlined = cn(base, press, "h-8 gap-2 border border-(--line-strong) px-2 text-[14px] hover:bg-hover max-md:h-10")
const filledButton = cn(base, press, "h-8 gap-2 bg-(--brand) px-4 text-[14px] text-(--brand-ink) hover:bg-(--press) max-md:h-10")
const field =
  "h-10 w-full min-w-0 rounded-[4px] border border-(--edge) bg-field px-3 text-[14px] text-ink focus-ring-inset placeholder:text-ink-2 hover:border-ink max-md:text-[16px]"
/** What every popup is: the look, and one flat panel. */
const pop = cn(
  look,
  "rounded-[8px] border-0 bg-surface p-0 text-[14px] leading-5 text-ink shadow-(--elev-pop) data-[state=open]:duration-100 data-[state=closed]:duration-75 dark:border dark:border-line"
)
const menu = cn(
  pop,
  "min-w-[200px] p-2 [&_[role=separator]]:mx-0 [&_[role^=menuitem]]:min-h-8 [&_[role^=menuitem]]:rounded-[4px] [&_[role^=menuitem]]:text-[14px] max-md:[&_[role^=menuitem]]:min-h-10"
)

type RainbowColor = keyof typeof PALETTE
type RainbowKind = "people" | "status" | "date" | "timeline" | "number" | "text" | "check"
/** `done` marks the label that means finished. It strikes the date through and fills the progress. */
type RainbowLabel = { id: string; name: string; color: RainbowColor; done?: boolean }
type RainbowPerson = { id: string; name: string; color?: RainbowColor; role?: string }
type RainbowSummary = "sum" | "average" | "min" | "max" | "count" | "none"
type RainbowColumn = {
  id: string
  name: string
  kind: RainbowKind
  /** Columns, groups and items are sorted by this. Any numbers do, fractions too. */
  order: number
  /** Only for a status. */
  labels?: RainbowLabel[] | null
  width?: number | null
  /** Before or after a number. */
  unit?: { text: string; after?: boolean }
  /** Under a number, for each group. */
  summary?: RainbowSummary | null
  /** Words behind a small i in the head of the column. */
  help?: string
}
type RainbowGroup = { id: string; name: string; color: RainbowColor; order: number }
/**
 * What a cell holds: ids of people, the id of a label, a day as 2026-12-23,
 * two days, a number, a text or a yes. Null is empty.
 */
type RainbowValue = string | number | boolean | string[] | { from: string; to: string } | null
/** A reply is the same without replies of its own. */
type RainbowReply = { id: string; who: string; at: string; text: string; likes?: string[]; edited?: boolean }
type RainbowUpdate = RainbowReply & { replies?: RainbowReply[] }
/** A line of the activity log. `column` is the id of a column, or "name" or "group". */
type RainbowLog = { id: string; who?: string; at: string; column?: string; from?: string; to?: string }
type RainbowItem = {
  id: string
  name: string
  /** The id of its group. */
  group: string
  order: number
  /** By the id of the column. */
  values: Record<string, RainbowValue | undefined>
  updates?: RainbowUpdate[]
  log?: RainbowLog[]
}
/** What changed in an item. `values` has only the cells that did. */
type RainbowChanges = { name?: string; group?: string; order?: number; values?: Record<string, RainbowValue> }
type RainbowSort = { column: string; down?: boolean }
type RainbowViewKind = "table" | "timeline" | "gantt" | "kanban" | "chart"
type RainbowView = {
  id: string
  name: string
  kind: RainbowViewKind
  /** The chosen chips of the filter, by column. */
  filters?: Record<string, string[]>
  people?: string[]
  sort?: RainbowSort[]
  /** Ids of the columns that are hidden. */
  hidden?: string[]
}
type RainbowLink = { id: string; label: string; href: string; icon?: React.ReactNode; /** A red number on it. */ count?: number; current?: boolean }
/** Where the screen opens. Everything in it can be reached by hand too. */
type RainbowStart = {
  /** The id of a view. */
  view?: string
  /** The id of an item to open at the side. */
  item?: string
  selected?: string[]
  /** An open cell: the id of an item and of a column. */
  cell?: [item: string, column: string]
  menu?: "filter" | "sort" | "hide" | "person"
  search?: string
  /** The id of a group to type a new item in, with or without the start of its name. */
  adding?: string | [group: string, name: string]
}

type RainbowProjectsScreenProps = {
  /** The name of the board, its description, and whether it has a star. */
  board?: { name: string; about?: string; starred?: boolean }
  items?: RainbowItem[]
  groups?: RainbowGroup[]
  columns?: RainbowColumn[]
  people?: RainbowPerson[]
  /** The tabs. The first one is open. */
  views?: RainbowView[]
  /** The id of the person who is signed in. */
  me?: string
  /** What one row is called. */
  noun?: string
  start?: RainbowStart
  /** The time now as ISO. Without it the clock of the browser is used. */
  now?: string
  loading?: boolean
  /** Why the board could not be loaded. */
  error?: string
  onRetry?: () => void
  onCreate?: (item: RainbowItem) => Created<RainbowItem>
  onUpdate?: (id: string, changes: RainbowChanges) => Answer
  onDelete?: (ids: string[]) => Answer
  onRestore?: (items: RainbowItem[]) => Restored<RainbowItem>
  onGroupCreate?: (group: RainbowGroup) => Created<RainbowGroup>
  onGroupUpdate?: (id: string, changes: Partial<RainbowGroup>) => Answer
  onGroupDelete?: (id: string) => Answer
  onColumnCreate?: (column: RainbowColumn) => Created<RainbowColumn>
  onColumnUpdate?: (id: string, changes: Partial<RainbowColumn>) => Answer
  onColumnDelete?: (id: string) => Answer
  onViewsChange?: (views: RainbowView[]) => Answer
  onBoardChange?: (changes: { name?: string; about?: string; starred?: boolean }) => Answer
  /** An update or, with `to`, a reply to one. */
  onPost?: (item: string, update: RainbowUpdate, to?: string) => Answer
  onPostChange?: (item: string, update: string, changes: { text?: string; likes?: string[] }) => Answer
  onPostDelete?: (item: string, update: string) => Answer
  onInvite?: () => void
  onNavigate?: (href: string) => void
  onSignOut?: () => void
  /** What the app is called, next to the mark. */
  appName?: string
  appKind?: string
  logo?: React.ReactNode
  /** The outlined button after the name. */
  offer?: { label: string; href: string }
  /** Icons at the end of the top bar. */
  tools?: RainbowLink[]
  /** The first links of the sidebar. */
  links?: RainbowLink[]
  workspace?: { name: string; color?: RainbowColor }
  boards?: RainbowLink[]
  onBoardCreate?: () => void
  /** Links at the end of the tabs. */
  actions?: RainbowLink[]
  className?: string
}

const NONE: never[] = []
const EMPTY = {}
const NAME = "name"
const NAMES: Record<RainbowKind, string> = { people: "Person", status: "Status", date: "Date", timeline: "Timeline", number: "Numbers", text: "Text", check: "Checkbox" }
const VIEW_NAMES: Record<RainbowViewKind, string> = { table: "Table", timeline: "Timeline", gantt: "Gantt", kanban: "Kanban", chart: "Chart" }
const WIDTHS: Record<RainbowKind, number> = { people: 98, status: 140, date: 140, timeline: 160, number: 140, text: 160, check: 96 }
const FIRST_LABELS: RainbowLabel[] = [
  { id: "working", name: "Under way", color: "orange" },
  { id: "done", name: "Done", color: "green", done: true },
  { id: "stuck", name: "Blocked", color: "red" },
]
const SUMMARIES: Record<RainbowSummary, string> = { sum: "sum", average: "avg", min: "min", max: "max", count: "count", none: "none" }
/** Pixels for a day, from years to days. */
const ZOOMS = [1.6, 3, 6, 10, 20, 32, 48, 80]
const UNITS = [
  { name: "Days", zoom: 7 },
  { name: "Weeks", zoom: 6 },
  { name: "Months", zoom: 4 },
  { name: "Quarters", zoom: 2 },
  { name: "Years", zoom: 0 },
]

/** A column with what the cells need: its place and the first id it had. */
type Col = RainbowColumn & { key: string; style: React.CSSProperties; label: Map<string, RainbowLabel> }
type Block = RainbowGroup & { items: RainbowItem[]; all: number }
type Edit = { id: string; changes: RainbowChanges }
type Step = { label: string; undo: () => void; redo: () => void }
type Settings = Required<Pick<RainbowView, "filters" | "people" | "sort" | "hidden">>
/** An open picker: for which items and which cell. */
type OpenPick = { ids: string[]; column: string; letter?: string }
type Editing = { id: string; column: string; text?: string }
type Fresh = { name?: string; group?: string; values?: Record<string, RainbowValue>; first?: boolean; then?: "name" | "open" }

type Act = {
  open: (id: string, tab?: PanelTab) => void
  write: (edits: Edit[], label: string) => void
  /** Sets a cell. With the row selected, it sets the cell of every selected row. */
  set: (id: string, column: string, value: RainbowValue) => void
  rename: (id: string, name: string) => void
  /** Opens the picker of a cell, or turns a cell without one into a field. */
  edit: (id: string, column: string, from: HTMLElement | null, text?: string) => void
  stopEdit: (id: string, column: string, back?: boolean) => void
  select: (id: string, on: boolean, range?: boolean) => void
  selectAll: (ids: string[], on: boolean) => void
  create: (fresh: Fresh) => void
  copy: (ids: string[]) => void
  remove: (ids: string[]) => void
  move: (ids: string[], group: string, before?: string | null) => void
  createGroup: (after?: string) => void
  changeGroup: (id: string, changes: Partial<RainbowGroup>, label: string) => void
  moveGroup: (id: string, before: string | null) => void
  askGroup: (id: string) => void
  fold: (ids: string[], closed: boolean) => void
  createColumn: (kind: RainbowKind) => void
  changeColumn: (id: string, changes: Partial<RainbowColumn>, label: string) => void
  moveColumn: (id: string, before: string | null) => void
  askColumn: (id: string) => void
  settings: (changes: Partial<Settings>) => void
  exportRows: (ids?: string[]) => void
}
type Desk = {
  cols: Col[]
  shown: Col[]
  groups: RainbowGroup[]
  people: RainbowPerson[]
  person: (id?: string) => RainbowPerson | undefined
  me?: RainbowPerson
  today: number | null
  noun: string
  phone: boolean
  sort: RainbowSort[]
  can: { create: boolean; update: boolean; remove: boolean; groupCreate: boolean; groupUpdate: boolean; groupDelete: boolean; columnCreate: boolean; columnUpdate: boolean; columnDelete: boolean; post: boolean; invite?: () => void }
  act: Act
}
const DeskContext = React.createContext<Desk | null>(null)
function useDesk() {
  const desk = React.use(DeskContext)
  if (!desk) throw new Error("This part needs RainbowProjectsScreen around it.")
  return desk
}

const FIRST_VIEWS: RainbowView[] = [{ id: "main", name: "All tasks", kind: "table" }]

function RainbowProjectsScreen({
  board,
  items = NONE,
  groups = NONE,
  columns = NONE,
  people = NONE,
  views = FIRST_VIEWS,
  me,
  noun = "item",
  start = EMPTY as RainbowStart,
  now,
  loading = false,
  error,
  onRetry,
  onCreate,
  onUpdate,
  onDelete,
  onRestore,
  onGroupCreate,
  onGroupUpdate,
  onGroupDelete,
  onColumnCreate,
  onColumnUpdate,
  onColumnDelete,
  onViewsChange,
  onBoardChange,
  onPost,
  onPostChange,
  onPostDelete,
  onInvite,
  onNavigate,
  onSignOut,
  appName = "Plain",
  appKind,
  logo,
  offer,
  tools = NONE,
  links = NONE,
  workspace,
  boards = NONE,
  onBoardCreate,
  actions = NONE,
  className,
}: RainbowProjectsScreenProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const phone = useMedia("(max-width: 767px)")
  const clock = useClock(now)
  const today = clock === null ? null : dayOf(localDay(new Date(clock)))

  const itemList = useSavedList<RainbowItem>({ defaultItems: items })
  const groupList = useSavedList<RainbowGroup>({ defaultItems: groups })
  const columnList = useSavedList<RainbowColumn>({ defaultItems: columns })
  const viewList = useSavedList<RainbowView>({ defaultItems: views })
  const about = React.useMemo(() => [{ id: "board", name: board?.name ?? "New board", about: board?.about, starred: board?.starred }], [board?.name, board?.about, board?.starred])
  const boardList = useSavedList<{ id: string; name: string; about?: string; starred?: boolean }>({ defaultItems: about })

  const tabs = viewList.items
  const [tabId, setTabId] = React.useState(start.view)
  const tab = tabs.find((t) => t.id === viewList.idNow(tabId ?? "")) ?? tabs[0] ?? FIRST_VIEWS[0]
  /* What you filter, sort and hide stays with the tab, and is only saved into it when you say so. */
  const [work, setWork] = React.useState<Record<string, Settings>>({})
  const settings = React.useMemo(() => work[tab.id] ?? settingsOf(tab), [work, tab])
  const [search, setSearch] = React.useState(start.search ?? "")
  const asked = React.useDeferredValue(search.trim().toLowerCase())

  const [selected, setSelected] = React.useState<ReadonlySet<string>>(() => new Set(start.selected))
  const [closed, setClosed] = React.useState<ReadonlySet<string>>(() => new Set())
  const [panel, setPanel] = React.useState<{ id: string; tab: PanelTab; leaving?: boolean } | null>(start.item ? { id: start.item, tab: "updates" } : null)
  const [pick, setPick] = React.useState<(OpenPick & { open: boolean }) | null>(null)
  const [editing, setEditing] = React.useState<Editing | null>(null)
  /* Rows you just made stay in view when the filter would hide them. */
  const [made, setMade] = React.useState<string[]>(NONE)
  const [asking, setAsking] = React.useState<{ kind: "group" | "column"; id: string; open: boolean } | null>(null)
  const [keysOpen, setKeysOpen] = React.useState(false)
  const [side, setSide] = React.useState(true)
  const [sheet, setSheet] = React.useState(false)
  const [height, setHeight] = React.useState<RowHeight>("single")
  const [zoom, setZoom] = React.useState(6)
  const [fit, setFit] = React.useState(0)
  const [options, setOptions] = React.useState<ViewOptions>({ by: "group", color: "group", kanban: undefined, card: undefined })
  const [gear, setGear] = React.useState(false)
  const [compact, setCompact] = React.useState(false)
  const [said, say] = React.useState("")
  const anchor = React.useRef<HTMLElement | null>(null)
  /* What had the focus when an item was opened, so it can go back there. */
  const opener = React.useRef<HTMLElement | null>(null)
  const lastPicked = React.useRef<string | null>(null)
  const [past, future] = [React.useRef<Step[]>([]), React.useRef<Step[]>([])]
  /* A new group or column has to be saved before an item is saved in it. */
  const onWay = React.useRef(new Map<string, Promise<unknown>>())

  const sortedGroups = React.useMemo(() => [...groupList.items].sort(byOrder), [groupList.items])
  const { idNow: groupNow } = groupList
  const { keyOf } = columnList
  const cols = React.useMemo<Col[]>(
    () =>
      [...columnList.items].sort(byOrder).map((column) => ({
        ...column,
        key: keyOf(column.id),
        style: { width: `var(--w-${cssName(column.id)}, ${column.width ?? WIDTHS[column.kind]}px)` },
        label: new Map((column.labels ?? NONE).map((label) => [label.id, label])),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- keyOf changes with the list
    [columnList.items]
  )
  const shown = React.useMemo(() => cols.filter((col) => !settings.hidden.includes(col.id)), [cols, settings.hidden])
  const names = React.useMemo(() => new Map(people.map((person) => [person.id, person])), [people])

  /** Every item in a group that is there, in order. */
  const live = React.useMemo(() => {
    const there = new Set(sortedGroups.map((group) => group.id))
    return itemList.items
      .map((item) => (there.has(item.group) ? item : { ...item, group: groupNow(item.group) }))
      .filter((item) => there.has(item.group))
      .sort(byOrder)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- groupNow changes with the groups
  }, [itemList.items, sortedGroups])

  const blocks = React.useMemo<Block[]>(() => {
    const context = { cols, today }
    const wanted = Object.entries(settings.filters).filter(([, keys]) => keys.length)
    const peopleCols = cols.filter((col) => col.kind === "people")
    const passes = (item: RainbowItem) =>
      made.includes(item.id) ||
      ((!asked || textOf(item, cols, names).includes(asked)) &&
        (!settings.people.length || peopleCols.some((col) => (cell(item, col) as string[] | null)?.some((id) => settings.people.includes(id)))) &&
        wanted.every(([column, keys]) => {
          const own = keysIn(item, column, context)
          return keys.some((key) => own.includes(key))
        }))
    const order = sorter(settings.sort, cols, names)
    return sortedGroups.map((group) => {
      const all = live.filter((item) => item.group === group.id)
      const some = all.filter(passes)
      return { ...group, all: all.length, items: order ? some.sort(order) : some }
    })
  }, [live, sortedGroups, cols, settings, asked, names, today, made])
  const filtered = !!asked || !!settings.people.length || Object.values(settings.filters).some((keys) => keys.length)
  const visible = blocks.flatMap((block) => block.items)

  const panelItem = panel && live.find((item) => item.id === itemList.idNow(panel.id))
  const shownPick = pick && live.find((item) => item.id === itemList.idNow(pick.ids[0]))

  /* Saving. Each change shows at once, goes out on its own, and is put back when the app says no. */

  const fail = (title: string, why: string) => {
    say(`${title} ${why}`)
    toast.error(title, { description: why })
  }
  function remember(step: Step) {
    past.current = [...past.current.slice(-49), step]
    future.current = []
  }
  /** One step back or forward. With `only`, that step and no newer one. */
  function travel(back: boolean, only?: Step) {
    const [from, to] = back ? [past, future] : [future, past]
    const step = only ? from.current.find((one) => one === only) : from.current.at(-1)
    if (!step) return say(back ? "Nothing to undo." : "Nothing to redo.")
    from.current = from.current.filter((one) => one !== step)
    to.current = [...to.current, step]
    if (back) step.undo()
    else step.redo()
    const text = `${back ? "Undone" : "Done again"}: ${step.label}`
    say(text)
    toast(text)
  }
  async function real(changes: RainbowChanges): Promise<RainbowChanges> {
    await Promise.all([changes.group ?? "", ...Object.keys(changes.values ?? EMPTY)].map((id) => onWay.current.get(id)))
    return {
      ...changes,
      ...(changes.group && { group: groupList.currentId(changes.group) }),
      ...(changes.values && { values: Object.fromEntries(Object.entries(changes.values).map(([id, value]) => [columnList.currentId(id), value])) }),
    }
  }
  function send(edits: Edit[]) {
    let told = false
    const at = new Date().toISOString()
    for (const { id, changes } of edits) {
      const log = linesFor(changes, itemList.current().find((item) => item.id === itemList.currentId(id)), { cols, names, groups: sortedGroups, me, at })
      void itemList
        .change({
          ids: [id],
          apply: (list, idNow) => list.map((item) => (item.id === idNow(id) ? merged(item, changes, log) : item)),
          save: onUpdate && (async (idNow) => onUpdate(idNow(id), await real(changes))),
        })
        .then((failed) => {
          if (!failed || failed.replaced || told) return
          told = true
          fail("That change was not saved, so it is back as it was.", failed.error)
        })
    }
  }
  function write(edits: Edit[], label: string) {
    const list = itemList.current()
    const known = edits.flatMap(({ id, changes }) => {
      const item = list.find((i) => i.id === itemList.currentId(id))
      return item ? [{ id, changes, back: inverse(item, changes) }] : []
    })
    if (!known.length) return
    send(known)
    remember({ label, undo: () => send(known.map(({ id, back }) => ({ id, changes: back }))), redo: () => send(known) })
    say(label)
  }
  function push(item: RainbowItem) {
    void itemList
      .change({
        ids: [item.id],
        creates: true,
        apply: (list, idNow) => (list.some((i) => i.id === idNow(item.id)) ? list : [...list, { ...item, id: idNow(item.id) }]),
        save: async () => {
          const { group = "", values = {} } = await real({ group: item.group, values: item.values as Record<string, RainbowValue> })
          return onCreate?.({ ...item, group, values })
        },
      })
      .then((failed) => failed && fail(`"${item.name}" was not saved.`, failed.error))
  }
  function drop(ids: string[]) {
    return itemList.change({ ids, apply: dropItems(ids), save: onDelete && ((idNow) => onDelete(ids.map(idNow))) }).then((failed) => {
      if (failed) fail(`${count(ids.length, noun)} could not be deleted.`, failed.error)
      return !failed
    })
  }
  function bringBack(before: RainbowItem[]) {
    if (!onRestore && onCreate) return before.forEach(push)
    const ids = before.map((item) => item.id)
    void itemList
      .change({ ids, creates: true, apply: restoreItems(ids, before), save: onRestore && ((idNow) => onRestore(before.map((item) => ({ ...item, id: idNow(item.id) })))) })
      .then((failed) => failed && fail(`${count(ids.length, noun)} could not be brought back.`, failed.error))
  }
  function patchGroup(id: string, changes: Partial<RainbowGroup>) {
    void groupList
      .change({ ids: [id], apply: patchItems([id], changes), save: onGroupUpdate && ((idNow) => onGroupUpdate(idNow(id), changes)) })
      .then((failed) => failed && !failed.replaced && fail("The group was not saved, so it is back as it was.", failed.error))
  }
  function patchColumn(id: string, changes: Partial<RainbowColumn>) {
    void columnList
      .change({ ids: [id], apply: patchItems([id], changes), save: onColumnUpdate && ((idNow) => onColumnUpdate(idNow(id), emptied(changes))) })
      .then((failed) => failed && !failed.replaced && fail("The column was not saved, so it is back as it was.", failed.error))
  }
  function changeViews(apply: (list: RainbowView[]) => RainbowView[], id: string) {
    void viewList
      .change({ ids: [id], apply, save: onViewsChange && (() => onViewsChange(viewList.current())) })
      .then((failed) => failed && !failed.replaced && fail("The tabs were not saved.", failed.error))
  }
  function changeBoard(changes: { name?: string; about?: string; starred?: boolean }) {
    void boardList
      .change({ ids: ["board"], apply: (list) => list.map((one) => ({ ...one, ...changes })), save: onBoardChange && (() => onBoardChange(changes)) })
      .then((failed) => failed && fail("The board was not saved.", failed.error))
  }
  /** Changes the updates of an item without a place in the history. */
  function talk(id: string, apply: (updates: RainbowUpdate[]) => RainbowUpdate[], save: (id: string) => Answer, sorry: string) {
    return itemList
      .change({
        ids: [id],
        apply: (list, idNow) => list.map((item) => (item.id === idNow(id) ? { ...item, updates: apply(item.updates ?? NONE) } : item)),
        save: (idNow) => save(idNow(id)),
      })
      .then((failed) => {
        if (failed) fail(sorry, failed.error)
        return !failed
      })
  }

  /** The cell again, once the screen is drawn. */
  function focusCell(id: string, column: string) {
    requestAnimationFrame(() => {
      const where =
        column === "group"
          ? `[data-title="${CSS.escape(groupList.currentId(id))}"] [aria-expanded]`
          : column === "head"
            ? `[data-head="${CSS.escape(columnList.currentId(id))}"]`
            : `[data-row="${CSS.escape(itemList.currentId(id))}"] [data-cell="${CSS.escape(column)}"]`
      /* What was deleted cannot take the focus, so the first group does. */
      ;(root.current?.querySelector<HTMLElement>(where) ?? root.current?.querySelector<HTMLElement>("[data-title] [aria-expanded]"))?.focus()
    })
  }

  const act = useStable<Act>({
    write,
    open: (id, tab = "updates") => {
      opener.current = document.activeElement as HTMLElement | null
      setPanel({ id, tab })
    },
    set: (id, column, value) => {
      const col = cols.find((c) => c.id === column)!
      const ids = selected.has(id) ? [...selected] : [id]
      write(
        ids.map((id) => ({ id, changes: { values: { [col.id]: value } } })),
        ids.length > 1 ? `${col.name} of ${count(ids.length, noun)}` : `${col.name} changed`
      )
    },
    rename: (id, name) => {
      const item = itemList.current().find((i) => i.id === itemList.currentId(id))
      if (name.trim() && item && item.name !== name.trim()) write([{ id, changes: { name: name.trim() } }], "Name changed")
    },
    edit: (id, column, from, text) => {
      const col = cols.find((c) => c.id === column)
      if (!col || col.kind === "number" || col.kind === "text") return setEditing({ id, column, text })
      if (col.kind === "check") return act.set(id, column, !cell(itemList.current().find((i) => i.id === itemList.currentId(id))!, col))
      anchor.current = from
      setPick({ ids: [id], column, letter: text, open: true })
    },
    stopEdit: (id, column, back) => {
      setEditing((e) => (e?.id === id && e.column === column ? null : e))
      if (back) focusCell(id, column)
    },
    select: (id, on, range) => {
      const ids = visible.map((item) => item.id)
      const [a, b] = [ids.indexOf(lastPicked.current ?? id), ids.indexOf(id)]
      const about = range && a >= 0 ? ids.slice(Math.min(a, b), Math.max(a, b) + 1) : [id]
      lastPicked.current = id
      act.selectAll(about, on)
    },
    selectAll: (ids, on) =>
      setSelected((s) => {
        const next = new Set(s)
        for (const id of ids) if (on) next.add(id)
          else next.delete(id)
        say(next.size ? `${next.size} selected` : "Nothing selected")
        return next
      }),
    create: ({ name = `New ${noun}`, group = sortedGroups[0]?.id ?? addGroup("New group"), values = {}, first, then }) => {
      const orders = live.filter((item) => item.group === group).map((item) => item.order)
      const at = new Date().toISOString()
      const item: RainbowItem = {
        id: newId(noun),
        name,
        group,
        values,
        order: first ? Math.min(1, ...orders) - 1 : Math.max(0, ...orders) + 1,
        updates: [],
        log: [{ id: newId("log"), who: me, at, to: name }],
      }
      push(item)
      if (onDelete) remember({ label: `Added "${name}"`, undo: () => void drop([item.id]), redo: () => bringBack([item]) })
      if (filtered) setMade((m) => [...m, item.id])
      say(`${name} added`)
      if (then === "name") setEditing({ id: item.id, column: NAME })
      if (then === "open") setPanel({ id: item.id, tab: "card" })
    },
    copy: (ids) => {
      const list = live.filter((item) => ids.includes(item.id))
      const fresh = list.map((item) => {
        const next = live.filter((i) => i.group === item.group && i.order > item.order)[0]
        return { ...item, id: newId(noun), name: `${item.name} (copy)`, order: next ? (item.order + next.order) / 2 : item.order + 1, updates: [], log: [] }
      })
      fresh.forEach(push)
      if (onDelete) remember({ label: `Copied ${count(fresh.length, noun)}`, undo: () => void drop(fresh.map((i) => i.id)), redo: () => bringBack(fresh) })
      setSelected(new Set())
      toast(`${count(fresh.length, noun)} copied`)
    },
    remove: (ids) => {
      const before = itemList.current().filter((item) => ids.includes(item.id))
      const back = () => bringBack(before)
      setSelected(new Set())
      if (panel && ids.includes(itemList.idNow(panel.id))) setPanel(null)
      void drop(ids).then((ok) => {
        if (!ok) return
        const step = { label: `Deleted ${count(ids.length, noun)}`, undo: back, redo: () => void drop(ids) }
        if (onRestore || onCreate) remember(step)
        toast(`${count(ids.length, noun)} deleted`, (onRestore || onCreate) && { action: { label: "Undo", onClick: () => travel(true, step) } })
      })
    },
    move: (ids, group, before) => {
      const others = live.filter((item) => item.group === group && !ids.includes(item.id))
      const at = before ? others.findIndex((item) => item.id === before) : -1
      const [above, below] = at < 0 ? [others.at(-1)?.order, undefined] : [others[at - 1]?.order, others[at].order]
      const low = above ?? (below ?? 1) - ids.length - 1
      const gap = ((below ?? low + ids.length + 1) - low) / (ids.length + 1)
      const list = live.filter((item) => ids.includes(item.id))
      const same = list.every((item) => item.group === group)
      if (same && settings.sort.length)
        return void toast("Rows are sorted, so they cannot be moved by hand.", { action: { label: "Clear the sort", onClick: () => act.settings({ sort: [] }) } })
      write(
        list.map((item, n) => ({ id: item.id, changes: { ...(item.group !== group && { group }), order: low + gap * (n + 1) } })),
        same ? `Moved ${count(ids.length, noun)}` : `Moved ${count(ids.length, noun)} to ${sortedGroups.find((g) => g.id === group)?.name}`
      )
    },
    createGroup: (after) => {
      const id = addGroup("New group", after)
      setEditing({ id, column: "group" })
    },
    changeGroup: (id, changes, label) => {
      const group = groupList.current().find((g) => g.id === groupList.currentId(id))
      if (!group) return
      const back = Object.fromEntries(Object.keys(changes).map((key) => [key, group[key as keyof RainbowGroup]]))
      patchGroup(id, changes)
      remember({ label, undo: () => patchGroup(id, back), redo: () => patchGroup(id, changes) })
      say(label)
    },
    moveGroup: (id, before) => act.changeGroup(id, { order: orderAt(sortedGroups, id, before) }, "Group moved"),
    askGroup: (id) => setAsking({ kind: "group", id, open: true }),
    fold: (ids, shut) => {
      const from = document.activeElement?.closest<HTMLElement>("[data-title]")?.dataset.title
      if (from) focusCell(from, "group")
      setClosed((s) => {
        const next = new Set(s)
        for (const id of ids) if (shut) next.add(id)
          else next.delete(id)
        return next
      })
    },
    createColumn: (kind) => {
      const column: RainbowColumn = {
        id: newId("column"),
        name: NAMES[kind],
        kind,
        order: Math.max(0, ...cols.map((col) => col.order)) + 1,
        ...(kind === "status" && { labels: FIRST_LABELS }),
      }
      const saving = columnList.change({ ids: [column.id], creates: true, apply: addItem(column, true), save: () => onColumnCreate?.(column) }).then((failed) => failed && fail("The column was not saved.", failed.error))
      onWay.current.set(column.id, saving)
      setEditing({ id: column.id, column: "head" })
      say(`${column.name} column added`)
    },
    changeColumn: (id, changes, label) => {
      const column = columnList.current().find((c) => c.id === columnList.currentId(id))
      if (!column) return
      const back = Object.fromEntries(Object.keys(changes).map((key) => [key, column[key as keyof RainbowColumn]]))
      patchColumn(id, changes)
      remember({ label, undo: () => patchColumn(id, back), redo: () => patchColumn(id, changes) })
      say(label)
    },
    moveColumn: (id, before) => act.changeColumn(id, { order: orderAt(cols, id, before) }, "Column moved"),
    askColumn: (id) => setAsking({ kind: "column", id, open: true }),
    settings: (changes) => {
      setMade(NONE)
      setWork((w) => ({ ...w, [tab.id]: { ...settings, ...changes } }))
    },
    exportRows: (ids) => {
      const rows = (ids ? live.filter((item) => ids.includes(item.id)) : visible).map((item) => [item.name, sortedGroups.find((g) => g.id === item.group)?.name ?? "", ...shown.map((col) => wordsOf(cell(item, col), col, names, "file"))])
      saveFile(`${boardList.items[0].name}.csv`, [["Name", "Group", ...shown.map((col) => col.name)], ...rows])
      toast(`${count(rows.length, noun)} exported`)
    },
  })

  function addGroup(name: string, after?: string) {
    const next = after ? sortedGroups[sortedGroups.findIndex((g) => g.id === after) + 1] : sortedGroups[0]
    const id = newId("group")
    const color = COLORS.find((c) => ["blue", "purple", "pink", "green", "orange", "aqua", "wine"].includes(c) && !sortedGroups.some((g) => g.color === c)) ?? "blue"
    const group: RainbowGroup = { id, name, color, order: orderAt(sortedGroups, id, next?.id ?? null) }
    const saving = groupList.change({ ids: [id], creates: true, apply: addItem(group, true), save: () => onGroupCreate?.(group) }).then((failed) => failed && fail("The group was not saved.", failed.error))
    onWay.current.set(id, saving)
    say("Group added")
    return id
  }
  function confirmDelete() {
    if (!asking) return
    const { kind, id } = asking
    setAsking({ ...asking, open: false })
    const [list, save] = kind === "group" ? [groupList, onGroupDelete] : [columnList, onColumnDelete]
    void (list.change as typeof groupList.change)({ ids: [id], apply: dropItems([id]), save: save && ((idNow) => save(idNow(id))) }).then((failed) => {
      if (failed) fail(`The ${kind} could not be deleted.`, failed.error)
      else say(`The ${kind} is deleted`)
    })
  }
  function closePanel() {
    if (!panel || panel.leaving) return
    setPanel({ ...panel, leaving: true })
    setTimeout(() => setPanel((p) => (p?.leaving ? null : p)), 150)
    if (opener.current?.isConnected && opener.current !== document.body) opener.current.focus()
    else if (tab.kind === "table") focusCell(panel.id, NAME)
  }
  function goTo(id: string) {
    setTabId(id)
    setSelected(new Set())
    setEditing(null)
    setPick(null)
    setGear(false)
    setMade(NONE)
    setCompact(false)
  }

  const desk = React.useMemo<Desk>(
    () => ({
      cols,
      shown,
      groups: sortedGroups,
      people,
      person: (id) => names.get(id ?? ""),
      me: names.get(me ?? ""),
      today,
      noun,
      phone,
      sort: settings.sort,
      can: {
        create: !!onCreate,
        update: !!onUpdate,
        remove: !!onDelete,
        groupCreate: !!onGroupCreate,
        groupUpdate: !!onGroupUpdate,
        groupDelete: !!onGroupDelete,
        columnCreate: !!onColumnCreate,
        columnUpdate: !!onColumnUpdate,
        columnDelete: !!onColumnDelete,
        post: !!onPost,
        invite: onInvite,
      },
      act,
    }),
    [cols, shown, sortedGroups, people, names, me, today, noun, phone, settings.sort, onCreate, onUpdate, onDelete, onGroupCreate, onGroupUpdate, onGroupDelete, onColumnCreate, onColumnUpdate, onColumnDelete, onPost, onInvite, act]
  )

  const onKey = useLatest((event: KeyboardEvent) => {
    const el = event.target as HTMLElement
    if (event.defaultPrevented || (el !== document.body && !root.current?.contains(el))) return
    if (el.closest("input,textarea,select,[contenteditable=true]")) return
    const mod = event.metaKey || event.ctrlKey
    if (mod && event.key.toLowerCase() === "z") travel(!event.shiftKey)
    else if (mod || event.altKey) return
    else if (event.key === "/") root.current?.querySelector<HTMLElement>("[data-search]")?.click()
    else if (event.key === "?") setKeysOpen(true)
    else if (event.key === "Escape" && panel) closePanel()
    else if (event.key === "Escape" && selected.size) {
      setSelected(new Set())
      say("Nothing selected")
    }
    else return
    event.preventDefault()
  })
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [onKey])

  /* The demo and a link can open a cell. It needs the cell to hang on, so it waits for the first draw. */
  const [startCell] = React.useState(start.cell)
  React.useEffect(() => {
    if (!startCell || loading) return
    const wait = setTimeout(() => {
      const el = root.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(startCell[0])}"] [data-cell="${CSS.escape(startCell[1])}"]`)
      if (el) act.edit(startCell[0], startCell[1], el)
    }, 60)
    return () => clearTimeout(wait)
  }, [startCell, loading, act])

  const boardNow = boardList.items[0]
  const nav = (
    <Side
      links={links}
      workspace={workspace}
      boards={boards}
      onBoardCreate={onBoardCreate}
      onNavigate={(href) => {
        setSheet(false)
        onNavigate?.(href)
      }}
    />
  )
  const views2 = { blocks, options, setOptions, gear, setGear }

  return (
    <DeskContext value={desk}>
      <TooltipProvider delayDuration={300} skipDelayDuration={100}>
        <div
          ref={root}
          data-density="comfortable"
          className={cn(look, "relative isolate flex h-svh min-w-0 flex-col overflow-hidden bg-canvas text-[14px] leading-5 text-ink", className)}
        >
          <TopBar {...{ appName, appKind, logo, offer, tools, onNavigate, onSignOut }} onMenu={() => setSheet(true)} />
          <div className="flex min-h-0 flex-1">
            {side ? (
              <nav aria-label="Main" className="relative w-[255px] shrink-0 bg-page max-lg:hidden">
                {nav}
                <button type="button" aria-label="Hide the sidebar" onClick={() => setSide(false)} className={cn(square, "absolute end-0 top-0 h-[35px] w-7 rounded-none rounded-es-[8px] bg-canvas")}>
                  <ChevronLeftIcon size={14} className="rtl:-scale-x-100" />
                </button>
              </nav>
            ) : (
              <div className="w-8 shrink-0 bg-page max-lg:hidden">
                <button type="button" aria-label="Show the sidebar" onClick={() => setSide(true)} className={cn(square, "mt-1 h-8 w-8")}>
                  <ChevronRightIcon size={14} className="rtl:-scale-x-100" />
                </button>
              </div>
            )}
            <main aria-label={boardNow.name} className="relative flex min-w-0 flex-1 flex-col bg-page md:ms-3 md:rounded-ss-[16px]">
              {loading ? (
                <Loading name={boardNow.name} />
              ) : error ? (
                <Problem name={boardNow.name} text={error} onRetry={onRetry} />
              ) : (
                <>
                  <BoardHead
                    board={boardNow}
                    tabs={tabs}
                    tab={tab}
                    compact={compact}
                    setCompact={setCompact}
                    onTab={goTo}
                    onTabs={
                      onViewsChange &&
                      ((apply, id) => {
                        changeViews(apply, id)
                      })
                    }
                    onBoard={onBoardChange && changeBoard}
                    settings={settings}
                    {...{ actions, onNavigate }}
                  />
                  <Toolbar
                    kind={tab.kind}
                    {...{ settings, search, setSearch, live, height, setHeight, zoom, setZoom, gear, setGear }}
                    start={start.menu}
                    shownCount={visible.length}
                    changed={!!work[tab.id] && JSON.stringify(work[tab.id]) !== JSON.stringify(settingsOf(tab))}
                    onFit={() => setFit((n) => n + 1)}
                    onKeys={() => setKeysOpen(true)}
                    closed={closed}
                    onSaveView={
                      onViewsChange &&
                      ((fresh) => {
                        if (!fresh) return changeViews((list) => list.map((v) => (v.id === tab.id ? { ...v, ...settings } : v)), tab.id)
                        const id = newId("view")
                        changeViews((list) => [...list, { id, name: `${tab.name} 2`, kind: tab.kind, ...settings }], id)
                        goTo(id)
                      })
                    }
                  />
                  {!live.length && !sortedGroups.length ? (
                    <Nothing title="Nothing here yet" text={onCreate ? `Add the first ${noun}, and the board grows from there.` : `Every ${noun} on this board shows up here.`} action={onCreate && { label: `Add ${an(noun)}`, run: () => act.create({ then: tab.kind === "table" ? "name" : "open" }) }} />
                  ) : filtered && !visible.length ? (
                    <Nothing
                      look
                      title="No results found"
                      text="Try another word, or clear what you filter by."
                      action={{
                        label: "Clear the filters",
                        run: () => {
                          setSearch("")
                          act.settings({ filters: {}, people: [] })
                        },
                      }}
                    />
                  ) : tab.kind === "table" ? (
                    <TableView {...{ blocks, filtered, selected, closed, editing, height }} idNow={itemList.idNow} keyOf={itemList.keyOf} hot={pick?.open ? pick : null} adding={start.adding} onCompact={setCompact} />
                  ) : tab.kind === "kanban" ? (
                    <KanbanView {...views2} />
                  ) : tab.kind === "chart" ? (
                    <ChartView blocks={blocks} />
                  ) : (
                    <TimeView key={tab.id} {...views2} lanes={tab.kind === "timeline"} zoom={zoom} setZoom={setZoom} fit={fit} />
                  )}
                </>
              )}
              {onCreate && !loading && !error && !selected.size && !!live.length && (
                <button type="button" aria-label={`Add ${an(noun)}`} onClick={() => act.create({ first: true, then: tab.kind === "table" ? "name" : "open" })} className={cn(filledButton, "absolute end-4 bottom-4 z-30 size-14 rounded-full px-0 shadow-(--elev-pop) max-md:h-14 md:hidden")}>
                  <PlusIcon size={24} play="none" />
                </button>
              )}
              {!!selected.size && <BatchBar ids={[...selected]} onClose={() => setSelected(new Set())} />}
            </main>
          </div>

          {panel && panelItem && (
            <ItemPanel
              key={itemList.keyOf(panelItem.id)}
              item={panelItem}
              tab={panel.tab}
              leaving={panel.leaving}
              clock={clock}
              onTab={(tab) => setPanel({ ...panel, tab })}
              onClose={closePanel}
              onNavigate={onNavigate}
              onPost={
                onPost &&
                ((text, to) => {
                  const update: RainbowUpdate = { id: newId("update"), who: me ?? "", at: new Date().toISOString(), text }
                  return talk(
                    panelItem.id,
                    (list) => (to ? list.map((u) => (u.id === to ? { ...u, replies: [...(u.replies ?? NONE).filter((r) => r.id !== update.id), update] } : u)) : [update, ...list.filter((u) => u.id !== update.id)]),
                    (id) => onPost(id, update, to),
                    "Your update was not posted."
                  )
                })
              }
              onPostChange={
                onPostChange &&
                ((id, changes) => {
                  const patch = <T extends RainbowReply>(reply: T): T => (reply.id === id ? { ...reply, ...changes, ...("text" in changes && { edited: true }) } : reply)
                  void talk(
                    panelItem.id,
                    (list) => list.map((u) => ({ ...patch(u), replies: u.replies?.map(patch) })),
                    (item) => onPostChange(item, id, changes),
                    "That was not saved."
                  )
                })
              }
              onPostDelete={
                onPostDelete &&
                ((id) =>
                  void talk(
                    panelItem.id,
                    (list) => list.filter((u) => u.id !== id).map((u) => ({ ...u, replies: u.replies?.filter((r) => r.id !== id) })),
                    (item) => onPostDelete(item, id),
                    "The update could not be deleted."
                  ))
              }
            />
          )}

          <Picker
            pick={pick}
            item={shownPick ?? undefined}
            anchor={anchor}
            onClose={() => setPick((p) => p && { ...p, open: false })}
            onBack={() => (anchor.current?.isConnected ? anchor.current : root.current?.querySelector<HTMLElement>("aside h2[tabindex]"))?.focus()}
          />

          <Sheet open={sheet} onOpenChange={setSheet}>
            <SheetContent
              side="left"
              data-density="comfortable"
              onOpenAutoFocus={(event) => {
                /* Not the search field: that would bring up the keyboard of a phone. */
                event.preventDefault()
                ;(event.currentTarget as HTMLElement).querySelector("a")?.focus()
              }}
              className={cn(look, "w-[288px] max-w-[85vw] gap-0 rounded-none border-0 bg-page p-0 pt-10 text-[14px]")}
            >
              <SheetTitle className="sr-only">Main menu</SheetTitle>
              <SheetDescription className="sr-only">Your boards and pages</SheetDescription>
              {nav}
            </SheetContent>
          </Sheet>
          <AlertDialog open={!!asking?.open} onOpenChange={(open) => setAsking((a) => a && { ...a, open })}>
            <AlertDialogContent
              data-density="comfortable"
              onCloseAutoFocus={(event) => {
                event.preventDefault()
                if (asking) focusCell(asking.id, asking.kind === "group" ? "group" : "head")
              }}
              className={cn(look, "rounded-[8px] border-0 shadow-(--elev-modal)")}
            >
              <AlertDialogHeader>
                <AlertDialogTitle className={cn(heading, "text-[20px]")}>Delete this {asking?.kind}?</AlertDialogTitle>
                <AlertDialogDescription>
                  {asking?.kind === "group"
                    ? `${sortedGroups.find((g) => g.id === asking.id)?.name ?? "It"} and the ${count(live.filter((i) => i.group === asking.id).length, noun)} in it go for good.`
                    : `${cols.find((c) => c.id === asking?.id)?.name ?? "It"} and what it holds in every ${noun} go for good.`}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-[4px]">Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" className="rounded-[4px]" onClick={confirmDelete}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <KeysDialog open={keysOpen} onOpenChange={setKeysOpen} />
          <p role="status" className="sr-only">
            {said}
          </p>
        </div>
      </TooltipProvider>
    </DeskContext>
  )
}

/* The bars around the board */

function TopBar({
  appName,
  appKind,
  logo,
  offer,
  tools = NONE,
  onNavigate,
  onSignOut,
  onMenu,
}: Props<"appName" | "appKind" | "logo" | "offer" | "tools" | "onNavigate" | "onSignOut"> & { onMenu: () => void }) {
  const { me } = useDesk()
  return (
    <header className="flex h-[52px] shrink-0 items-center ps-3 pe-6 max-md:h-12 max-md:ps-1 max-md:pe-3">
      <button type="button" aria-label="Open the menu" onClick={onMenu} className={cn(square, "me-1 lg:hidden")}>
        <MenuIcon size={20} />
      </button>
      <svg aria-hidden viewBox="0 0 20 20" className="ms-[6px] me-[15px] size-5 fill-(--accent-ink) max-lg:hidden">
        {[2, 10, 18].flatMap((x) => [2, 10, 18].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" />))}
      </svg>
      {logo && <span className="me-[9px] flex size-6 shrink-0 items-center justify-center max-md:me-2">{logo}</span>}
      <p className="truncate text-[20px] leading-6 [font-family:Poppins,'Figtree_Variable',sans-serif]">
        <span className="font-semibold">{appName}</span>
        {appKind && <span className="font-light max-md:hidden"> {appKind}</span>}
      </p>
      {offer && (
        <Follow href={offer.href} onNavigate={onNavigate} className={cn(outlined, "ms-3 h-[30px] border-2 border-(--accent-ink) px-2 text-(--accent-ink) max-lg:hidden")}>
          <SparklesIcon />
          {offer.label}
        </Follow>
      )}
      <div className="ms-auto flex items-center gap-3 max-md:gap-0">
        {tools.map((tool, n) => (
          <React.Fragment key={tool.id}>
            {n === tools.length - 2 && tools.length > 3 && <span aria-hidden className="-mx-[5px] h-6 w-px bg-line max-md:hidden" />}
            <Tip label={tool.label}>
              <Follow href={tool.href} onNavigate={onNavigate} aria-label={tool.count ? `${tool.label}, ${tool.count} new` : tool.label} className={cn(square, "[&_svg]:size-5", n > 1 && "max-md:hidden")}>
                {tool.icon}
                {!!tool.count && (
                  <span aria-hidden className="absolute -end-0.5 -top-1 min-w-[18px] rounded-full bg-(--danger-fill) px-1 text-center text-[11px] leading-[18px] text-white">
                    {tool.count}
                  </span>
                )}
              </Follow>
            </Tip>
          </React.Fragment>
        ))}
        {me && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`Your account, ${me.name}`} className={cn(base, "ms-1 rounded-full max-md:p-1")}>
              <Face person={me} size={32} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
              <DropdownMenuLabel className="pb-2">
                <span className="block text-[14px] text-ink">{me.name}</span>
                {me.role}
              </DropdownMenuLabel>
              {onSignOut && (
                <DropdownMenuItem onSelect={onSignOut}>
                  <LogOutIcon play="none" />
                  Log out
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}

function Side({ links, workspace, boards, onBoardCreate, onNavigate }: Props<"links" | "workspace" | "boards" | "onBoardCreate" | "onNavigate">) {
  const [search, setSearch] = React.useState("")
  const found = (boards ?? NONE).filter((board) => board.label.toLowerCase().includes(search.trim().toLowerCase()))
  return (
    <div className="flex h-full flex-col pt-[11px]">
      {(links ?? NONE).map((link) => (
        <Follow
          key={link.id}
          href={link.href}
          onNavigate={onNavigate}
          aria-current={link.current ? "page" : undefined}
          className={cn(base, press, "mx-3 h-[35px] justify-start gap-[9px] px-2 hover:bg-hover aria-[current]:bg-(--picked) max-lg:h-11 [&_svg]:size-[17px]")}
        >
          {link.icon}
          {link.label}
        </Follow>
      ))}
      <span aria-hidden className="mt-[10px] h-px shrink-0 bg-line" />
      {workspace && (
        <p className="flex h-[56px] shrink-0 items-center gap-[7px] ps-[19px] pe-4 text-[15px] font-bold">
          <span aria-hidden style={filled(workspace.color)} className="flex size-5 items-center justify-center rounded-[4px] text-[12px]">
            {initials(workspace.name)[0]}
          </span>
          <span className="truncate">{workspace.name}</span>
        </p>
      )}
      <div className="flex gap-3 ps-[14px] pe-4">
        <label className="relative flex-1">
          <span className="sr-only">Search the boards</span>
          <SearchIcon aria-hidden className="absolute start-2 top-2 max-lg:top-3" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Search" className={cn(field, "h-8 ps-[30px] pe-2 max-lg:h-10 [&::-webkit-search-cancel-button]:hidden")} />
        </label>
        {onBoardCreate && (
          <Tip label="New board">
            <button type="button" aria-label="New board" onClick={onBoardCreate} className={cn(filledButton, "w-8 px-0 max-lg:size-10")}>
              <PlusIcon />
            </button>
          </Tip>
        )}
      </div>
      <ul className="mt-[13px] min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {found.map((board) => (
          <li key={board.id}>
            <Follow
              href={board.href}
              onNavigate={onNavigate}
              aria-current={board.current ? "page" : undefined}
              className={cn(base, press, "flex h-[34px] justify-start gap-2 px-[11px] hover:bg-hover active:scale-100 aria-[current]:bg-(--picked) max-lg:h-11")}
            >
              {board.icon ?? <PanelLeftIcon play="none" className="shrink-0" />}
              <span className="truncate">{board.label}</span>
            </Follow>
          </li>
        ))}
        {!found.length && <li className="px-3 py-2 text-ink-2">{search ? "No board has that name." : "No boards yet."}</li>}
      </ul>
    </div>
  )
}

const VIEW_ICONS: Record<RainbowViewKind, React.ReactNode> = {
  table: <TableIcon play="none" />,
  timeline: <RowsIcon play="none" />,
  gantt: <SlidersIcon play="none" />,
  kanban: <KanbanIcon play="none" />,
  chart: <BarChartIcon play="none" />,
}

function BoardHead({
  board,
  tabs,
  tab,
  compact,
  setCompact,
  settings,
  actions,
  onTab,
  onTabs,
  onBoard,
  onNavigate,
}: {
  board: { name: string; about?: string; starred?: boolean }
  tabs: RainbowView[]
  tab: RainbowView
  compact: boolean
  setCompact: (on: boolean) => void
  settings: Settings
  actions: RainbowLink[]
  onTab: (id: string) => void
  onTabs?: (apply: (list: RainbowView[]) => RainbowView[], id: string) => void
  onBoard?: (changes: { name?: string; about?: string; starred?: boolean }) => void
  onNavigate?: (href: string) => void
}) {
  const { people, can, act, person } = useDesk()
  const [renaming, setRenaming] = React.useState<string | null>(null)
  const [aboutOpen, setAboutOpen] = React.useState(false)
  const ids = React.useId()
  const list = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    list.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [tab.id])
  const title = (
    <h1 className={cn(heading, "min-w-0 truncate", compact ? "text-[24px] leading-8 max-md:hidden" : "text-[32px] leading-10 max-md:text-[22px] max-md:leading-8")}>
      <Rename value={board.name} label="Name of the board" onSave={onBoard && ((name) => onBoard({ name }))} className="-mx-1 max-w-[calc(100%+8px)] px-1" />
    </h1>
  )
  /** The chosen tab, once a field or a menu is gone. */
  const focusTab = () => setTimeout(() => list.current?.querySelector<HTMLElement>("[aria-selected=true]")?.focus(), 50)
  function addView(kind: RainbowViewKind) {
    const id = newId("view")
    onTabs?.((list) => [...list, { id, name: VIEW_NAMES[kind], kind }], id)
    onTab(id)
  }
  function onKeyDown(event: React.KeyboardEvent) {
    const all = [...(list.current?.querySelectorAll<HTMLElement>("[role=tab]") ?? NONE)]
    const at = all.indexOf(event.target as HTMLElement)
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[event.key]
    if (at < 0 || next === undefined) return
    event.preventDefault()
    const to = all[(next + all.length) % all.length]
    to.focus()
    to.click()
  }
  return (
    <div className={cn("shrink-0 ps-[41px] pe-[31px] max-md:ps-4 max-md:pe-4", compact ? "pt-[13px] max-md:pt-0" : "pt-[19px] max-md:pt-2")}>
      {!compact && (
        <>
          <div className="flex items-center">
            {title}
            {onBoard && (
              <Tip label={board.starred ? "Remove from favourites" : "Add to favourites"}>
                <button type="button" aria-label="Favourite" aria-pressed={!!board.starred} onClick={() => onBoard({ starred: !board.starred })} className={cn(square, "ms-4 aria-pressed:bg-transparent aria-pressed:hover:bg-hover max-md:ms-1")}>
                  <StarIcon size={18} variant={board.starred ? "solid" : "outline"} className={board.starred ? "text-(--star)" : undefined} />
                </button>
              </Tip>
            )}
            <div className="ms-auto flex shrink-0 items-center gap-1 ps-3 max-md:hidden">
              {!!people.length && (
                <span role="img" aria-label={`${people.length} people on this board`} className="me-[14px] flex ps-2">
                  {people.slice(0, 3).map((one) => (
                    <Face key={one.id} person={one} size={24} className="-ms-2 ring-2 ring-page" />
                  ))}
                </span>
              )}
              {can.invite && (
                <button type="button" onClick={can.invite} className={cn(outlined, "gap-[9px] px-[10px]")}>
                  <UserPlusIcon size={18} />
                  Invite / {people.length}
                </button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Board options" className={square}>
                  <Dots />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
                  {actions.map((action) => (
                    <DropdownMenuItem key={action.id} onSelect={() => onNavigate?.(action.href)}>
                      {action.icon}
                      {action.label}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuItem onSelect={() => act.exportRows()}>
                    <DownloadIcon play="none" />
                    Export as a spreadsheet
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          {(board.about || onBoard) && (
            <div className="mt-1 flex h-5 items-center gap-4 text-ink-2 max-md:hidden">
              <p className="max-w-[594px] truncate">{board.about || "Add a description, so people know what this board is for."}</p>
              <Popover open={aboutOpen} onOpenChange={setAboutOpen}>
                <PopoverTrigger className={cn(base, "text-(--accent-ink) hover:underline")}>See more</PopoverTrigger>
                <PopoverContent aria-label="About this board" align="start" data-density="comfortable" className={cn(pop, "w-[440px] p-5")}>
                  <h2 className={cn(heading, "text-[18px] leading-6")}>About this board</h2>
                  <About
                    text={board.about ?? ""}
                    onSave={
                      onBoard &&
                      ((about) => {
                        setAboutOpen(false)
                        onBoard({ about })
                      })
                    }
                  />
                  <p className="mt-4 text-ink-2">On this board</p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    {people.map((one) => (
                      <li key={one.id} className="flex items-center gap-2">
                        <Face person={person(one.id)} size={24} />
                        {one.name}
                      </li>
                    ))}
                  </ul>
                </PopoverContent>
              </Popover>
            </div>
          )}
        </>
      )}
      <div className={cn("flex h-10 items-end border-b border-line", !compact && "mt-[6px] max-md:mt-0")}>
        {compact && <div className="me-5 mb-1 max-w-[38%] shrink-0 max-md:hidden">{title}</div>}
        {/* Its menus sit between the tabs, and a tab list can only hold tabs. So it names its tabs, and they are drawn beside it. */}
        <div role="tablist" aria-label="Views" aria-owns={tabs.filter((one) => !(onTabs && renaming === one.id)).map((one) => `${ids}-${one.id}`).join(" ")} className="sr-only" />
        <div ref={list} onKeyDown={onKeyDown} className="-mb-px flex min-w-0 flex-1 items-center overflow-x-auto [scrollbar-width:none] max-md:-mx-1">
          <div className="-ms-0.5 flex items-center">
            {tabs.map((one, n) => {
              const on = one.id === tab.id
              return (
                <React.Fragment key={one.id}>
                  {n > 0 && <span aria-hidden className="h-[18px] w-px shrink-0 bg-line" />}
                  <span className={cn("group/tab relative flex h-10 shrink-0 items-center", on && "border-b-2 border-(--accent-ink) pt-0.5")}>
                    {renaming === one.id && onTabs ? (
                      <Field
                        autoFocus
                        label="Name of the tab"
                        value={one.name}
                        onDone={(name, key) => {
                          setRenaming(null)
                          if (key) focusTab()
                          if (name && name !== one.name) onTabs((list) => list.map((v) => (v.id === one.id ? { ...v, name } : v)), one.id)
                        }}
                        className="mx-2 h-7 w-[120px]"
                      />
                    ) : (
                      <button
                        type="button"
                        role="tab"
                        id={`${ids}-${one.id}`}
                        aria-selected={on}
                        tabIndex={on ? 0 : -1}
                        onClick={() => onTab(one.id)}
                        onDoubleClick={() => onTabs && setRenaming(one.id)}
                        className={cn(base, press, "h-8 gap-[9px] px-[15px] hover:bg-hover active:scale-100", n === 0 && "ps-2", on && onTabs && "pointer-coarse:pe-7")}
                      >
                        {n === 0 && <HomeIcon play="none" size={14} />}
                        {one.name}
                      </button>
                    )}
                    {on && onTabs && renaming !== one.id && (
                      <DropdownMenu>
                        <DropdownMenuTrigger aria-label={`Options for ${one.name}`} className={cn(base, "absolute end-px size-5 bg-page opacity-0 pointer-coarse:size-6 group-hover/tab:opacity-100 hover:bg-hover focus-visible:opacity-100 aria-expanded:bg-(--picked) aria-expanded:opacity-100 pointer-coarse:opacity-100")}>
                          <Dots small />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent data-density="comfortable" className={menu} onCloseAutoFocus={(event) => renaming && event.preventDefault()}>
                          <DropdownMenuItem onSelect={() => setTimeout(() => setRenaming(one.id))}>
                            <PencilIcon play="none" />
                            Rename
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => {
                              const id = newId("view")
                              onTabs((list) => [...list, { ...one, ...settings, id, name: `${one.name} 2` }], id)
                              onTab(id)
                            }}
                          >
                            <CopyIcon play="none" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={n === 0} onSelect={() => onTabs((list) => swap(list, n, n - 1), one.id)}>
                            <ArrowLeftIcon play="none" className="rtl:-scale-x-100" />
                            Move left
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={n === tabs.length - 1} onSelect={() => onTabs((list) => swap(list, n, n + 1), one.id)}>
                            <ArrowRightIcon play="none" className="rtl:-scale-x-100" />
                            Move right
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            disabled={tabs.length === 1}
                            onSelect={() => {
                              onTab(tabs[n ? n - 1 : 1].id)
                              onTabs((list) => list.filter((v) => v.id !== one.id), one.id)
                              focusTab()
                            }}
                          >
                            <TrashIcon play="none" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </span>
                </React.Fragment>
              )
            })}
            {onTabs && (
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Add a view" className={cn(square, "ms-1")}>
                  <PlusIcon size={14} />
                </DropdownMenuTrigger>
                <DropdownMenuContent data-density="comfortable" className={cn(menu, "min-w-[220px]")}>
                  <DropdownMenuLabel>Board views</DropdownMenuLabel>
                  {(Object.keys(VIEW_NAMES) as RainbowViewKind[]).map((kind) => (
                    <DropdownMenuItem key={kind} onSelect={() => addView(kind)}>
                      {VIEW_ICONS[kind]}
                      {VIEW_NAMES[kind]}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
        <div className="flex h-10 shrink-0 items-center gap-3 max-md:hidden">
          {actions.map((action) => (
            <Follow key={action.id} href={action.href} onNavigate={onNavigate} className={cn(plain, "max-xl:hidden")}>
              {action.icon}
              {action.label}
            </Follow>
          ))}
          <Tip label={compact ? "Show the header" : "Collapse the header"}>
            <button type="button" aria-expanded={!compact} aria-label="Header of the board" onClick={() => setCompact(!compact)} className={cn(base, press, "ms-2 size-[25px] rounded-full border border-(--line-strong) hover:bg-hover")}>
              {compact ? <ChevronDownIcon size={14} /> : <ChevronUpIcon size={14} />}
            </button>
          </Tip>
        </div>
      </div>
    </div>
  )
}

/** The description of the board. With nobody to save it, it is only read. */
function About({ text, onSave }: { text: string; onSave?: (text: string) => void }) {
  const [value, setValue] = React.useState(text)
  if (!onSave) return <p className="mt-2 whitespace-pre-line">{text}</p>
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSave(value.trim())
      }}
    >
      <textarea aria-label="Description" value={value} onChange={(event) => setValue(event.target.value)} rows={4} className={cn(field, "mt-3 h-auto resize-none py-2 leading-5")} />
      <button type="submit" className={cn(filledButton, "mt-2")}>
        Save
      </button>
    </form>
  )
}

function Toolbar({
  kind,
  settings,
  search,
  setSearch,
  live,
  height,
  setHeight,
  zoom,
  setZoom,
  gear,
  setGear,
  start,
  shownCount,
  changed,
  closed,
  onFit,
  onKeys,
  onSaveView,
}: {
  kind: RainbowViewKind
  settings: Settings
  search: string
  setSearch: (text: string) => void
  live: RainbowItem[]
  height: RowHeight
  setHeight: (height: RowHeight) => void
  zoom: number
  setZoom: (zoom: number) => void
  gear: boolean
  setGear: (on: boolean) => void
  start?: "filter" | "sort" | "hide" | "person"
  shownCount: number
  changed: boolean
  closed: ReadonlySet<string>
  onFit: () => void
  onKeys: () => void
  /** Saves the filter, the sort and the hidden columns: in a new tab, or in this one. */
  onSaveView?: (fresh: boolean) => void
}) {
  const { groups, people, noun, can, act, person } = useDesk()
  const [searching, setSearching] = React.useState(!!search)
  const [open, setOpen] = React.useState(start)
  const opens = (name: typeof start) => ({ open: open === name, onOpenChange: (on: boolean) => setOpen(on ? name : undefined) })
  const chosen = Object.values(settings.filters).filter((keys) => keys.length).length
  const [time, table] = [kind === "gantt" || kind === "timeline", kind === "table"]
  const cap = noun[0].toUpperCase() + noun.slice(1)
  const popup = { align: "start" as const, sideOffset: 7, "data-density": "comfortable" }
  const all = groups.map((group) => group.id)
  return (
    <div role="toolbar" aria-label="Board tools" className="mt-[17px] flex shrink-0 items-center gap-[11px] overflow-x-auto ps-[39px] pe-[31px] pb-3 [scrollbar-width:none] max-md:mt-3 max-md:gap-1 max-md:ps-4 max-md:pe-4">
      {can.create && (
        <div className="me-[6px] flex shrink-0 max-md:hidden">
          <button type="button" onClick={() => act.create({ first: true, then: table ? "name" : "open" })} className={cn(filledButton, "rounded-e-none px-2 active:scale-100")}>
            New {cap}
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="More to add" className={cn(filledButton, "w-7 rounded-s-none border-s border-(--press) px-0 active:scale-100")}>
              <ChevronDownIcon size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent data-density="comfortable" className={menu} onCloseAutoFocus={backIfLost}>
              <DropdownMenuItem onSelect={() => setTimeout(() => act.create({ first: true, then: table ? "name" : "open" }))}>
                <PlusIcon play="none" />
                New {noun}
              </DropdownMenuItem>
              {can.groupCreate && table && (
                <DropdownMenuItem onSelect={() => setTimeout(() => act.createGroup())}>
                  <RowsIcon play="none" />
                  New group of {noun}s
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {searching ? (
        <label className="relative w-[220px] shrink-0">
          <SearchIcon aria-hidden className="absolute start-2 top-2 max-md:top-3" />
          <input
            data-search
            autoFocus={!search}
            aria-label="Search this board"
            placeholder="Search this board"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onBlur={() => !search && setSearching(false)}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return
              event.preventDefault()
              const bar = event.currentTarget.closest("[role=toolbar]")
              requestAnimationFrame(() => bar?.querySelector<HTMLElement>("[data-search]")?.focus())
              setSearch("")
              setSearching(false)
            }}
            className={cn(field, "h-8 ps-8 pe-8 max-md:h-10")}
          />
          {search && (
            <button type="button" aria-label="Clear the search" onClick={() => setSearch("")} className={cn(base, "absolute end-1 top-1 size-6 hover:bg-hover max-md:top-2")}>
              <XIcon size={14} />
            </button>
          )}
        </label>
      ) : (
        <button type="button" data-search onClick={() => setSearching(true)} className={plain}>
          <SearchIcon />
          Search
        </button>
      )}
      <Popover {...opens("person")}>
        <PopoverTrigger data-on={settings.people.length ? "" : undefined} className={plain}>
          {settings.people.length ? <Faces people={settings.people.map(person)} size={20} /> : <UserRing />}
          Person
        </PopoverTrigger>
        <PopoverContent aria-label="Filter by person" {...popup} className={cn(pop, "w-[320px] p-5")}>
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold">Filter by person</h2>
            {!!settings.people.length && (
              <button type="button" onClick={() => act.settings({ people: [] })} className={cn(plain, "-me-2")}>
                Clear
              </button>
            )}
          </div>
          <div role="group" aria-label="People" className="mt-3 flex flex-wrap gap-2">
            {people.map((one) => {
              const on = settings.people.includes(one.id)
              return (
                <Tip key={one.id} label={one.name}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={one.name}
                    onClick={() => act.settings({ people: on ? settings.people.filter((id) => id !== one.id) : [...settings.people, one.id] })}
                    className={cn(base, press, "rounded-full p-0.5 ring-2 ring-transparent aria-pressed:ring-(--accent-ink)")}
                  >
                    <Face person={one} size={34} />
                  </button>
                </Tip>
              )
            })}
          </div>
        </PopoverContent>
      </Popover>
      <Popover {...opens("filter")}>
        <PopoverTrigger data-on={chosen ? "" : undefined} className={plain}>
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 fill-none stroke-current stroke-[1] [stroke-linejoin:round]">
            <path d="M2 2.8h12L9.5 8.4v3.9l-3 1.5V8.4L2 2.8Z" />
          </svg>
          Filter{chosen ? ` / ${chosen}` : ""}
          <ChevronDownIcon size={14} className="ms-1" />
        </PopoverTrigger>
        <PopoverContent aria-label="Filters" {...popup} className={cn(pop, "flex max-h-[min(435px,var(--radix-popover-content-available-height))] w-[800px] flex-col overflow-hidden")}>
          <FilterPanel {...{ settings, live, shownCount }} onSaveView={onSaveView} />
        </PopoverContent>
      </Popover>
      {!time && kind !== "chart" && (
        <Popover {...opens("sort")}>
          <PopoverTrigger data-on={settings.sort.length ? "" : undefined} className={plain}>
            <ChevronsUpDownIcon />
            Sort{settings.sort.length ? ` / ${settings.sort.length}` : ""}
          </PopoverTrigger>
          <PopoverContent aria-label="Sort" {...popup} className={cn(pop, "w-[432px] p-4")}>
            <SortPanel sort={settings.sort} onSaveView={onSaveView} />
          </PopoverContent>
        </Popover>
      )}
      {table && (
        <Popover {...opens("hide")}>
          <PopoverTrigger data-on={settings.hidden.length ? "" : undefined} className={plain}>
            <EyeOffIcon />
            Hide{settings.hidden.length ? ` / ${settings.hidden.length}` : ""}
          </PopoverTrigger>
          <PopoverContent aria-label="Hide columns" {...popup} className={cn(pop, "w-[320px] p-4")}>
            <HidePanel hidden={settings.hidden} />
          </PopoverContent>
        </Popover>
      )}
      {changed && onSaveView && (
        <button type="button" onClick={() => onSaveView(false)} className={cn(plain, "text-(--accent-ink)")}>
          Save to this view
        </button>
      )}
      {table && (
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="More tools" className={square}>
            <Dots />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={menu}>
            <DropdownMenuLabel>Row height</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={height} onValueChange={(value) => setHeight(value as RowHeight)}>
              {(["single", "double", "triple"] as const).map((one) => (
                <DropdownMenuRadioItem key={one} value={one}>
                  {one[0].toUpperCase() + one.slice(1)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => act.fold(all, closed.size < all.length)}>
              <ChevronsUpDownIcon play="none" />
              {closed.size < all.length ? "Collapse all groups" : "Expand all groups"}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => act.exportRows()}>
              <DownloadIcon play="none" />
              Export as a spreadsheet
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onKeys}>
              <CommandIcon play="none" />
              Keyboard shortcuts
              <DropdownMenuShortcut>?</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <div className="ms-auto flex shrink-0 items-center gap-2">
        {time && (
          <>
            <button type="button" onClick={onFit} className={outlined}>
              Fit to screen
            </button>
            <div className="flex">
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Size of a day" className={cn(outlined, "w-[100px] justify-between rounded-e-none active:scale-100")}>
                  {unitOf(zoom).name}
                  <ChevronDownIcon size={14} />
                </DropdownMenuTrigger>
                <DropdownMenuContent data-density="comfortable" className={cn(menu, "min-w-[140px]")}>
                  <DropdownMenuRadioGroup value={unitOf(zoom).name} onValueChange={(name) => setZoom(UNITS.find((unit) => unit.name === name)!.zoom)}>
                    {UNITS.map((unit) => (
                      <DropdownMenuRadioItem key={unit.name} value={unit.name}>
                        {unit.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <button type="button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)} className={cn(outlined, "-ms-px w-8 rounded-none px-0")}>
                <MinusIcon size={14} />
              </button>
              <button type="button" aria-label="Zoom in" disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom(zoom + 1)} className={cn(outlined, "-ms-px w-8 rounded-s-none px-0")}>
                <PlusIcon size={14} />
              </button>
            </div>
          </>
        )}
        {(time || kind === "kanban") && (
          <Tip label="Settings of this view">
            <button type="button" aria-label="Settings of this view" aria-pressed={gear} onClick={() => setGear(!gear)} className={square}>
              <SettingsIcon />
            </button>
          </Tip>
        )}
      </div>
    </div>
  )
}

function FilterPanel({ settings, live, shownCount, onSaveView }: { settings: Settings; live: RainbowItem[]; shownCount: number; onSaveView?: (fresh: boolean) => void }) {
  const { cols, groups, today, noun, act, person } = useDesk()
  const chosen = Object.values(settings.filters).some((keys) => keys.length)
  const lists = React.useMemo(() => chipsFor(live, cols, groups, today), [live, cols, groups, today])
  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 px-6 pt-4 max-md:px-4">
        <h2 className="text-[16px] font-semibold">Quick filters</h2>
        <p aria-live="polite">
          Showing {shownCount} of {count(live.length, noun)}
        </p>
        <div className="ms-auto flex items-center gap-2">
          <button type="button" disabled={!chosen} onClick={() => act.settings({ filters: {} })} className={plain}>
            Clear all
          </button>
          {onSaveView && (
            <button type="button" onClick={() => onSaveView(true)} className={cn(outlined, "max-md:hidden")}>
              Save as new view
            </button>
          )}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 gap-5 overflow-auto px-6 pt-8 pb-8 max-md:px-4 max-md:pt-4">
        {lists.map(({ id, name, chips }) => (
          <div key={id} role="group" aria-label={name} className="w-[146px] shrink-0">
            <p className="text-ink-2">{name}</p>
            <div className="mt-[15px] flex flex-col gap-[7px]">
              {chips.map((chip) => {
                const mine = settings.filters[id] ?? NONE
                const on = mine.includes(chip.key)
                return (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => act.settings({ filters: { ...settings.filters, [id]: on ? mine.filter((key) => key !== chip.key) : [...mine, chip.key] } })}
                    className={cn(base, press, "h-[31px] w-full justify-start gap-2 bg-fill px-3 hover:bg-hover aria-pressed:bg-(--picked) aria-pressed:[--ink-2:var(--ink)] max-md:h-10")}
                  >
                    {chip.person !== undefined && <Face person={person(chip.person)} size={24} />}
                    {chip.color && <span aria-hidden className="size-[10px] shrink-0 rounded-full" style={{ background: toneOf(chip.color).fill }} />}
                    <span className="truncate">{chip.label || person(chip.person)?.name}</span>
                    <span className="ms-auto text-[12px] text-ink-2">{chip.count || "-"}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function SortPanel({ sort, onSaveView }: { sort: RainbowSort[]; onSaveView?: (fresh: boolean) => void }) {
  const { cols, act, noun } = useDesk()
  const choices = [{ id: NAME, name: noun[0].toUpperCase() + noun.slice(1), kind: "text" as RainbowKind }, ...cols]
  const free = choices.filter((col) => !sort.some((s) => s.column === col.id))
  const rows = sort.length ? sort : [undefined]
  const put = (at: number, next: RainbowSort) => act.settings({ sort: sort.length ? sort.map((s, n) => (n === at ? next : s)) : [next] })
  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-[16px]">Sort by</h2>
        {onSaveView && !!sort.length && (
          <button type="button" onClick={() => onSaveView(true)} className={outlined}>
            Save as new view
          </button>
        )}
      </div>
      <div className="mt-5 flex flex-col gap-2">
        {rows.map((one, n) => {
          const col = choices.find((c) => c.id === one?.column)
          return (
            <div key={one?.column ?? "none"} className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Column to sort by" className={cn(outlined, "h-10 min-w-0 flex-[3] justify-start active:scale-100")}>
                  {col ? <KindTile kind={col.kind} name={col.id === NAME} /> : null}
                  <span className={cn("truncate", !col && "text-ink-2")}>{col?.name ?? "Choose column"}</span>
                  <ChevronDownIcon size={14} className="ms-auto shrink-0" />
                </DropdownMenuTrigger>
                <DropdownMenuContent data-density="comfortable" className={cn(menu, "min-w-[214px] [&_[role^=menuitem]]:min-h-10")}>
                  {[...(col ? [col] : NONE), ...free].map((c) => (
                    <DropdownMenuItem key={c.id} onSelect={() => put(n, { ...one, column: c.id })}>
                      <KindTile kind={c.kind} name={c.id === NAME} />
                      {c.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <button type="button" disabled={!one} onClick={() => one && put(n, { ...one, down: !one.down })} className={cn(outlined, "h-10 flex-[2] active:scale-100")}>
                {one?.down ? <ArrowDownIcon size={14} /> : <ArrowUpIcon size={14} />}
                {one?.down ? "Descending" : "Ascending"}
              </button>
              <button type="button" aria-label="Remove this sort" disabled={!one} onClick={() => act.settings({ sort: sort.filter((s) => s !== one) })} className={square}>
                <XIcon size={14} />
              </button>
            </div>
          )
        })}
      </div>
      {!!sort.length && !!free.length && (
        <button type="button" onClick={() => act.settings({ sort: [...sort, { column: free[0].id }] })} className={cn(plain, "mt-3 -ms-2")}>
          <PlusIcon size={14} />
          New sort
        </button>
      )}
    </>
  )
}

function HidePanel({ hidden }: { hidden: string[] }) {
  const { cols, act } = useDesk()
  const [search, setSearch] = React.useState("")
  const list = cols.filter((col) => col.name.toLowerCase().includes(search.trim().toLowerCase()))
  const all = cols.every((col) => !hidden.includes(col.id))
  return (
    <>
      <h2 className="text-[16px]">Show and hide columns</h2>
      <input type="search" aria-label="Find a column" placeholder="Find a column" value={search} onChange={(event) => setSearch(event.target.value)} className={cn(field, "mt-3")} />
      <div className="mt-3 flex flex-col">
        <Choice on={all} mixed={!all && hidden.length < cols.length} onChange={() => act.settings({ hidden: all ? cols.map((col) => col.id) : [] })}>
          All columns
        </Choice>
        <span aria-hidden className="my-1 h-px bg-line" />
        {list.map((col) => {
          const on = !hidden.includes(col.id)
          return (
            <Choice key={col.id} on={on} onChange={() => act.settings({ hidden: on ? [...hidden, col.id] : hidden.filter((id) => id !== col.id) })}>
              <KindTile kind={col.kind} />
              <span className="truncate">{col.name}</span>
            </Choice>
          )
        })}
        {!list.length && <p className="py-3 text-ink-2">No column has that name.</p>}
      </div>
    </>
  )
}

/* The table */

type RowHeight = "single" | "double" | "triple"
type Dragged = { kind: "row" | "group" | "column"; ids: string[]; text: string; color?: RainbowColor }
/** `before` null is the end. */
type Over = { group?: string; before: string | null }
type Target = { kind: "row" | "group" | "column"; id: string; at: string }

function TableView({
  blocks: every,
  filtered,
  selected,
  closed,
  editing,
  height,
  hot,
  adding,
  idNow,
  keyOf,
  onCompact,
}: {
  blocks: Block[]
  filtered: boolean
  selected: ReadonlySet<string>
  closed: ReadonlySet<string>
  editing: Editing | null
  height: RowHeight
  hot: OpenPick | null
  adding?: RainbowStart["adding"]
  idNow: (id: string) => string
  keyOf: (id: string) => string
  onCompact: (on: boolean) => void
}) {
  const { shown, cols, people, can, act, noun, sort, phone } = useDesk()
  const box = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState<{ row: string; column: string } | null>(null)
  const [target, setTarget] = React.useState<Target | null>(null)
  const [addingTo, addingName] = typeof adding === "string" ? [adding] : (adding ?? NONE)
  const copied = React.useRef<{ text: string; value: RainbowValue; kind: RainbowKind } | null>(null)

  /* A group with nothing that matches is left out until the filter is gone. */
  const blocks = filtered ? every.filter((block) => block.items.length) : every
  const rowIds = blocks.flatMap((block) => (closed.has(block.id) ? NONE : block.items.map((item) => item.id)))
  const activeRow = active && (active.row.includes(":") || rowIds.includes(idNow(active.row))) ? idNow(active.row) : rowIds[0]
  const activeColumn = active && activeRow === idNow(active.row) ? active.column : NAME
  const edited = editing && { ...editing, id: idNow(editing.id) }

  const drag = useDrag<Dragged, Over>({
    box,
    pick: (el) => {
      if (el.closest("input,textarea,[data-still]")) return null
      const head = el.closest<HTMLElement>("[data-head]")
      if (head && can.columnUpdate) return { kind: "column", ids: [head.dataset.head!], text: head.textContent ?? "" }
      const title = el.closest<HTMLElement>("[data-title]")
      if (title && can.groupUpdate) {
        const block = blocks.find((b) => b.id === title.dataset.title)!
        return { kind: "group", ids: [block.id], text: block.name, color: block.color }
      }
      const row = el.closest("[data-grab]")?.closest<HTMLElement>("[data-row]")
      if (!row || !can.update) return null
      const id = row.dataset.row!
      const ids = selected.has(id) ? rowIds.filter((one) => selected.has(one)) : [id]
      const block = blocks.find((b) => b.items.some((item) => item.id === id))
      return { kind: "row", ids, text: ids.length > 1 ? count(ids.length, noun) : (block?.items.find((item) => item.id === id)?.name ?? ""), color: block?.color }
    },
    over: (what, el, x, y) => {
      if (what.kind === "column") {
        const heads = [...(el?.closest("[data-group]") ?? box.current!).querySelectorAll<HTMLElement>("[data-head]")]
        if (!heads.length) return null
        const next = heads.slice(0, shown.length).find((head) => x < head.getBoundingClientRect().left + head.offsetWidth / 2)
        return { before: next?.dataset.head ?? null }
      }
      if (what.kind === "group") {
        const next = [...box.current!.querySelectorAll<HTMLElement>("[data-group]")].find((one) => {
          const r = one.getBoundingClientRect()
          return y < r.top + r.height / 2
        })
        return { before: next?.dataset.group ?? null }
      }
      const section = el?.closest<HTMLElement>("[data-group]")
      if (!section) return null
      const group = section.dataset.group!
      const row = el?.closest<HTMLElement>("[data-item]")
      const items = blocks.find((block) => block.id === group)!.items
      if (!row) return { group, before: el?.closest("[data-top]") ? (items[0]?.id ?? null) : null }
      const r = row.getBoundingClientRect()
      const at = items.findIndex((item) => item.id === row.dataset.item)
      return { group, before: (y < r.top + r.height / 2 ? items[at] : items[at + 1])?.id ?? null }
    },
    drop: (what, over) => {
      if (what.kind === "row") {
        if (over.before && what.ids.includes(over.before)) return
        act.move(what.ids, over.group!, over.before)
        if (closed.has(over.group!)) act.fold([over.group!], false)
      } else if (over.before === what.ids[0]) return
      else if (what.kind === "group") act.moveGroup(what.ids[0], over.before)
      else act.moveColumn(what.ids[0], over.before)
    },
    ghost: (what) => (
      <div style={toneVars(what.color)} className="flex h-9 max-w-[360px] items-center rounded-[4px] bg-surface pe-4 shadow-(--elev-modal)">
        <span className="h-full w-1.5 rounded-s-[4px] bg-(--tone)" />
        <span className={cn("truncate ps-4", what.kind === "group" && cn(heading, "text-[18px]", toned))}>{what.text}</span>
      </div>
    ),
  })
  const lifted = drag.what?.kind === "row" ? drag.what.ids : NONE

  function placeOf(from: EventTarget) {
    const el = (from as Element).closest?.<HTMLElement>("[data-cell]")
    const row = el?.closest<HTMLElement>("[data-row]")
    return el && row ? { el, row: row.dataset.row!, column: el.dataset.cell! } : null
  }
  const focusOn = (el?: Element | null) => (el?.matches("input,button") ? el : (el?.querySelector("input") ?? el)) as HTMLElement | null | undefined
  /** Moves to the same column in the next row, or to the next cell. */
  function step(from: HTMLElement, down: number, across: number, end = false) {
    const rows = [...box.current!.querySelectorAll<HTMLElement>("[data-row]")]
    const row = from.closest<HTMLElement>("[data-row]")!
    const at = rows.indexOf(row)
    const to = rows[end && down ? (down < 0 ? 0 : rows.length - 1) : Math.min(Math.max(at + down, 0), rows.length - 1)]
    const cells = [...to.querySelectorAll<HTMLElement>("[data-cell]")]
    const same = cells.findIndex((cell) => cell.dataset.cell === from.dataset.cell)
    const flip = getComputedStyle(from).direction === "rtl" ? -1 : 1
    const next = end && across ? (across < 0 ? 0 : cells.length - 1) : Math.min(Math.max((same < 0 ? 0 : same) + across * flip, 0), cells.length - 1)
    focusOn(cells[next])?.focus()
  }
  /** What a cell takes from a text that was pasted. */
  function paste(col: Col, text: string) {
    const words = text.trim().toLowerCase()
    if (copied.current?.text === text && copied.current.kind === col.kind) return copied.current.value
    if (col.kind === "text") return text.trim().slice(0, 500)
    if (col.kind === "number") return Number.isFinite(numberIn(text)) ? numberIn(text) : undefined
    if (col.kind === "status") return col.labels?.find((label) => label.name.toLowerCase() === words)?.id
    if (col.kind === "people") return people.filter((one) => words.includes(one.name.toLowerCase())).map((one) => one.id)
    if (col.kind === "date" && /^\d{4}-\d\d-\d\d$/.test(words)) return words
    return undefined
  }
  const itemOf = (id: string) => blocks.flatMap((block) => block.items).find((item) => item.id === id)

  function onKeyDown(event: React.KeyboardEvent) {
    const at = placeOf(event.target)
    if (!at) {
      const title = (event.target as Element).closest<HTMLElement>("[data-title]")
      if (title && event.key === "F10" && event.shiftKey) {
        event.preventDefault()
        openMenu(title)
      }
      return
    }
    const { el, row, column } = at
    const typing = (event.target as Element).matches("input,textarea")
    const [mod, item, col] = [event.metaKey || event.ctrlKey, itemOf(row), cols.find((c) => c.id === column)]
    const arrow = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (typing) {
      if (!row.startsWith("add:") || !arrow?.[0]) return
      event.preventDefault()
      return step(el, arrow[0], 0)
    }
    const done = () => event.preventDefault()
    if (arrow && event.altKey && event.shiftKey && item && can.update) {
      done()
      if (!arrow[0]) return
      const block = blocks.findIndex((b) => b.items.includes(item))
      const n = blocks[block].items.indexOf(item)
      const beside = blocks[block].items[n + arrow[0]]
      const next = blocks[block + arrow[0]]
      if (beside) act.move([row], item.group, arrow[0] < 0 ? beside.id : (blocks[block].items[n + 2]?.id ?? null))
      else if (next) act.move([row], next.id, arrow[0] < 0 ? null : (next.items[0]?.id ?? null))
      return requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(row)}"] [data-cell="${CSS.escape(column)}"]`)?.focus())
    }
    if (event.altKey) return
    if (arrow) {
      done()
      if (event.shiftKey && arrow[0] && item) act.select(row, true, true)
      return step(el, arrow[0], arrow[1], mod)
    }
    if (event.key === "Home" || event.key === "End") {
      done()
      const way = event.key === "Home" ? -1 : 1
      return step(el, mod ? way : 0, mod ? 0 : way, true)
    }
    if (mod) return
    if (event.key === "ContextMenu" || (event.key === "F10" && event.shiftKey)) {
      done()
      return openMenu(el)
    }
    if (row.startsWith("head:")) {
      if (column !== "check" && (event.key === "Enter" || event.key === " ")) {
        done()
        if (cols.some((c) => c.id === column)) openMenu(el)
      }
      return
    }
    if (!item) return
    if (event.key === " ") {
      done()
      if (event.shiftKey || column === "check") return act.select(row, !selected.has(row))
      if (col?.kind === "check" && can.update) return act.edit(row, column, el)
      return act.open(row)
    }
    if (event.key === "Enter" || event.key === "F2") {
      done()
      if (column === "check") return act.select(row, !selected.has(row))
      if (column === "talk" || !can.update) return act.open(row)
      return act.edit(row, column, el)
    }
    if ((event.key === "Backspace" || event.key === "Delete") && col && can.update) {
      done()
      return act.set(row, column, null)
    }
    if (event.key.length === 1 && !["/", "?"].includes(event.key) && can.update && (column === NAME || (col && col.kind !== "check"))) {
      done()
      act.edit(row, column, el, event.key)
    }
  }
  function onClick(event: React.MouseEvent) {
    const el = event.target as Element
    const at = placeOf(el)
    if (!at || at.row.includes(":") || el.closest("input,textarea,button")) return
    if (at.column === "check") act.select(at.row, !selected.has(at.row), event.shiftKey)
    else if (at.column === "talk") act.open(at.row)
    else if (at.column !== NAME) {
      if (can.update) act.edit(at.row, at.column, at.el)
    }
    else if (el.closest("[data-name]") && can.update && !phone) act.edit(at.row, NAME, at.el)
    else act.open(at.row)
  }
  function onScroll(event: React.UIEvent<HTMLDivElement>) {
    const el = event.currentTarget
    if (el.scrollTop > 12 && el.scrollHeight - el.clientHeight > 200) onCompact(true)
    else if (el.scrollTop === 0) onCompact(false)
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger
        asChild
        onContextMenu={(event) => {
          const el = event.target as Element
          const [head, title, row] = [el.closest<HTMLElement>("[data-head]"), el.closest<HTMLElement>("[data-title]"), el.closest<HTMLElement>("[data-item]")]
          if (head) setTarget({ kind: "column", id: head.dataset.head!, at: head.closest<HTMLElement>("[data-row]")!.dataset.row! })
          else if (title) setTarget({ kind: "group", id: title.dataset.title!, at: "" })
          else if (row) setTarget({ kind: "row", id: row.dataset.item!, at: row.dataset.item! })
          else event.preventDefault()
        }}
      >
        <div
          ref={box}
          onKeyDown={onKeyDown}
          onClick={onClick}
          onScroll={onScroll}
          onPointerDown={drag.onPointerDown}
          onClickCapture={drag.onClickCapture}
          onFocus={(event) => {
            const at = placeOf(event.target)
            if (at && (active?.row !== at.row || active.column !== at.column)) setActive({ row: at.row, column: at.column })
          }}
          onCopy={(event) => {
            const at = placeOf(event.target)
            const [item, col] = [at && itemOf(at.row), at && cols.find((c) => c.id === at.column)]
            if (!item || (event.target as Element).matches("input")) return
            const text = col ? (col.kind === "date" ? String(cell(item, col) ?? "") : wordsOf(cell(item, col), col, new Map(people.map((one) => [one.id, one])))) : item.name
            copied.current = col ? { text, value: cell(item, col), kind: col.kind } : null
            event.clipboardData.setData("text/plain", text)
            event.preventDefault()
          }}
          onPaste={(event) => {
            const at = placeOf(event.target)
            const col = at && cols.find((c) => c.id === at.column)
            if (!at || !can.update || (event.target as Element).matches("input")) return
            event.preventDefault()
            const text = event.clipboardData.getData("text/plain")
            if (!col) return at.column === NAME ? act.rename(at.row, text) : undefined
            const value = paste(col, text)
            if (value === undefined) toast(`"${text.slice(0, 40)}" does not fit in ${col.name}.`)
            else act.set(at.row, col.id, value)
          }}
          style={{ "--row": `${{ single: phone ? 44 : 36, double: 64, triple: 92 }[height]}px` } as React.CSSProperties}
          className={cn(
            "relative min-h-0 flex-1 overflow-auto overscroll-contain pb-28 [--gutter:41px] [--name:360px] [--talk:65px] [--tick:33px] max-md:[--gutter:4px] max-md:[--name:172px] max-md:[--talk:0px] max-md:[--tick:0px]",
            "[--start:calc(var(--gutter)+6px+var(--tick)+var(--name))] [scroll-padding-block:98px_40px] [scroll-padding-inline:var(--start)_16px]"
          )}
        >
          {blocks.map((block, n) => {
            const shut = closed.has(block.id) || drag.what?.kind === "group"
            const own = edited && block.items.some((item) => item.id === edited.id) ? edited : null
            return (
              <section
                key={block.id}
                aria-label={block.name}
                data-group={block.id}
                style={toneVars(block.color)}
                className={cn(
                  "relative w-max min-w-full pb-[7px] transition-opacity",
                  drag.what?.kind === "group" && drag.what.ids[0] === block.id && "opacity-40",
                  drag.what?.kind === "group" && drag.over?.before === block.id && "before:absolute before:inset-x-10 before:-top-0.5 before:h-0.5 before:bg-(--accent-ink)",
                  drag.what?.kind === "group" && drag.over && !drag.over.before && n === blocks.length - 1 && "after:absolute after:inset-x-10 after:bottom-0 after:h-0.5 after:bg-(--accent-ink)"
                )}
              >
                {shut ? (
                  <FoldedGroup block={block} />
                ) : (
                  <>
                    <GroupTitle block={block} filtered={filtered} renaming={edited?.id === block.id && edited.column === "group"} />
                    <div role="grid" aria-label={block.name} aria-multiselectable aria-colcount={shown.length + 3}>
                      <HeadRow
                        block={block}
                        checked={block.items.length > 0 && block.items.every((item) => selected.has(item.id))}
                        some={block.items.some((item) => selected.has(item.id))}
                        active={activeRow === `head:${block.id}` ? activeColumn : null}
                        renaming={n === 0 && edited?.column === "head" ? edited.id : null}
                        line={drag.what?.kind === "column" && drag.over ? (drag.over.before ?? "end") : null}
                      />
                      {block.items.map((item, at) => (
                        <Row
                          key={keyOf(item.id)}
                          item={item}
                          cols={shown}
                          active={activeRow === item.id ? activeColumn : null}
                          selected={selected.has(item.id)}
                          editing={own?.id === item.id ? own : null}
                          hot={hot && idNow(hot.ids[0]) === item.id ? hot.column : null}
                          lifted={lifted.includes(item.id)}
                          line={drag.what?.kind === "row" && drag.over?.group === block.id ? (drag.over.before === item.id ? "top" : !drag.over.before && at === block.items.length - 1 ? "bottom" : null) : null}
                        />
                      ))}
                      {can.create && <AddRow group={block.id} active={activeRow === `add:${block.id}`} focus={addingTo === block.id} name={addingTo === block.id ? addingName : undefined} line={drag.what?.kind === "row" && drag.over?.group === block.id && !block.items.length} />}
                      <SummaryRow block={block} active={activeRow === `sum:${block.id}` ? activeColumn : null} />
                    </div>
                  </>
                )}
              </section>
            )
          })}
          {can.groupCreate && (
            <button type="button" onClick={() => act.createGroup(blocks.at(-1)?.id)} className={cn(outlined, "sticky start-[41px] mt-[30px] gap-[9px] px-[10px] max-md:start-4 max-md:ms-4 md:ms-[41px]")}>
              <PlusIcon />
              Add new group
            </button>
          )}
          {drag.ghost}
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent
        data-density="comfortable"
        collisionPadding={8}
        className={menu}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (!target || editing) return
          if (target.kind === "group") return box.current?.querySelector<HTMLElement>(`[data-title="${CSS.escape(target.id)}"] [aria-expanded]`)?.focus()
          const back = (column: string) => box.current?.querySelector(`[data-row="${CSS.escape(target.at)}"] [data-cell="${CSS.escape(column)}"]`)
          focusOn(back(target.kind === "row" ? activeColumn : target.id) ?? back(NAME))?.focus()
        }}
      >
        {target?.kind === "row" && <RowMenu id={target.id} selected={selected} blocks={blocks} />}
        {target?.kind === "group" && <GroupMenu id={target.id} blocks={blocks} closed={closed} />}
        {target?.kind === "column" && <ColumnMenu id={target.id} sorted={sort} />}
      </ContextMenuContent>
    </ContextMenu>
  )
}

/** The focus goes back to the button of a menu, unless what was picked has taken it. */
const backIfLost = (event: Event) => {
  if (document.activeElement !== document.body) event.preventDefault()
}

/** Opens the one menu of the table under a button, as a right click on the row would. */
function openMenu(el: HTMLElement) {
  const r = el.getBoundingClientRect()
  el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.left, clientY: r.bottom + 2 }))
}

function RowMenu({ id, selected, blocks }: { id: string; selected: ReadonlySet<string>; blocks: Block[] }) {
  const { act, can, noun, groups } = useDesk()
  const ids = selected.has(id) ? [...selected] : [id]
  const block = blocks.find((b) => b.items.some((item) => item.id === id))
  if (!block) return null
  const at = block.items.findIndex((item) => item.id === id)
  const many = ids.length > 1
  return (
    <>
      <ContextMenuItem onSelect={() => act.open(id)}>
        <ExpandIcon play="none" />
        Open {noun}
      </ContextMenuItem>
      {can.update && (
        <>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <ArrowRightIcon play="none" className="rtl:-scale-x-100" />
              Move to
            </ContextMenuSubTrigger>
            <ContextMenuSubContent data-density="comfortable" className={menu}>
              {groups.map((group) => (
                <ContextMenuItem key={group.id} disabled={!many && group.id === block.id} onSelect={() => act.move(ids, group.id)}>
                  <span aria-hidden className="size-3 rounded-full" style={{ background: toneOf(group.color).fill }} />
                  {group.name}
                </ContextMenuItem>
              ))}
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuItem disabled={many || at === 0} onSelect={() => act.move([id], block.id, block.items[at - 1].id)}>
            <ArrowUpIcon play="none" />
            Move up
          </ContextMenuItem>
          <ContextMenuItem disabled={many || at === block.items.length - 1} onSelect={() => act.move([id], block.id, block.items[at + 2]?.id ?? null)}>
            <ArrowDownIcon play="none" />
            Move down
          </ContextMenuItem>
        </>
      )}
      <ContextMenuItem onSelect={() => act.select(id, !selected.has(id))}>
        <ListChecksIcon play="none" />
        {selected.has(id) ? "Take out of the selection" : "Select"}
      </ContextMenuItem>
      {can.create && (
        <ContextMenuItem onSelect={() => act.copy(ids)}>
          <CopyIcon play="none" />
          Duplicate{many ? ` ${count(ids.length, noun)}` : ""}
        </ContextMenuItem>
      )}
      {can.remove && (
        <>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={() => act.remove(ids)}>
            <TrashIcon play="none" />
            Delete{many ? ` ${count(ids.length, noun)}` : ""}
          </ContextMenuItem>
        </>
      )}
    </>
  )
}

function GroupMenu({ id, blocks, closed }: { id: string; blocks: Block[]; closed: ReadonlySet<string> }) {
  const { act, can, noun } = useDesk()
  const at = blocks.findIndex((block) => block.id === id)
  const block = blocks[at]
  if (!block) return null
  const all = blocks.map((b) => b.id)
  return (
    <>
      <ContextMenuItem onSelect={() => act.fold([id], !closed.has(id))}>
        <ChevronsUpDownIcon play="none" />
        {closed.has(id) ? "Expand this group" : "Collapse this group"}
      </ContextMenuItem>
      <ContextMenuItem onSelect={() => act.fold(all, closed.size < all.length)}>
        <RowsIcon play="none" />
        {closed.size < all.length ? "Collapse all groups" : "Expand all groups"}
      </ContextMenuItem>
      {!!block.items.length && (
        <ContextMenuItem
          onSelect={() =>
            act.selectAll(
              block.items.map((item) => item.id),
              true
            )
          }
        >
          <ListChecksIcon play="none" />
          Select all {noun}s
        </ContextMenuItem>
      )}
      {can.groupUpdate && (
        <>
          <ContextMenuSeparator />
          <ContextMenuItem onSelect={() => setTimeout(() => act.edit(id, "group", null))}>
            <PencilIcon play="none" />
            Rename group
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <span aria-hidden className="size-4 rounded-[4px]" style={{ background: toneOf(block.color).fill }} />
              Change group colour
            </ContextMenuSubTrigger>
            <ContextMenuSubContent data-density="comfortable" className={cn(pop, "grid w-[216px] grid-cols-6 gap-0 p-3")}>
              {COLORS.map((color) => (
                <ContextMenuItem
                  key={color}
                  aria-label={spaced(color)}
                  onSelect={() => act.changeGroup(id, { color }, `Colour of ${block.name}`)}
                  className="h-8 justify-center rounded-[4px] p-1"
                >
                  <span className="flex size-6 items-center justify-center rounded-[4px]" style={filled(color)}>
                    {color === block.color && <CheckIcon play="none" className="size-3.5 text-current!" />}
                  </span>
                </ContextMenuItem>
              ))}
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuItem disabled={at === 0} onSelect={() => act.moveGroup(id, blocks[at - 1].id)}>
            <ArrowUpIcon play="none" />
            Move up
          </ContextMenuItem>
          <ContextMenuItem disabled={at === blocks.length - 1} onSelect={() => act.moveGroup(id, blocks[at + 2]?.id ?? null)}>
            <ArrowDownIcon play="none" />
            Move down
          </ContextMenuItem>
        </>
      )}
      {can.groupCreate && (
        <ContextMenuItem onSelect={() => setTimeout(() => act.createGroup(id))}>
          <PlusIcon play="none" />
          Add group below
        </ContextMenuItem>
      )}
      {can.groupDelete && (
        <>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={() => act.askGroup(id)}>
            <TrashIcon play="none" />
            Delete group
          </ContextMenuItem>
        </>
      )}
    </>
  )
}

function ColumnMenu({ id, sorted }: { id: string; sorted: RainbowSort[] }) {
  const { act, can, shown, cols } = useDesk()
  const at = shown.findIndex((col) => col.id === id)
  const col = shown[at]
  if (!col) return null
  const mine = sorted.find((s) => s.column === id)
  const width = col.width ?? WIDTHS[col.kind]
  return (
    <>
      <ContextMenuItem onSelect={() => act.settings({ sort: [{ column: id }] })}>
        <ArrowUpIcon play="none" />
        Sort ascending
      </ContextMenuItem>
      <ContextMenuItem onSelect={() => act.settings({ sort: [{ column: id, down: true }] })}>
        <ArrowDownIcon play="none" />
        Sort descending
      </ContextMenuItem>
      {mine && (
        <ContextMenuItem onSelect={() => act.settings({ sort: sorted.filter((s) => s !== mine) })}>
          <XIcon play="none" />
          Clear the sort
        </ContextMenuItem>
      )}
      <ContextMenuItem onSelect={() => act.settings({ hidden: cols.filter((c) => c.id === id || !shown.includes(c)).map((c) => c.id) })}>
        <EyeOffIcon play="none" />
        Hide
      </ContextMenuItem>
      {can.columnUpdate && (
        <>
          {col.kind === "number" && (
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <HashIcon play="none" />
                Under each group
              </ContextMenuSubTrigger>
              <ContextMenuSubContent data-density="comfortable" className={menu}>
                <ContextMenuRadioGroup value={col.summary ?? "sum"} onValueChange={(summary) => act.changeColumn(id, { summary: summary as RainbowSummary }, `Summary of ${col.name}`)}>
                  {(Object.keys(SUMMARIES) as RainbowSummary[]).map((one) => (
                    <ContextMenuRadioItem key={one} value={one}>
                      {one[0].toUpperCase() + one.slice(1)}
                    </ContextMenuRadioItem>
                  ))}
                </ContextMenuRadioGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          )}
          <ContextMenuSeparator />
          <ContextMenuItem onSelect={() => setTimeout(() => act.edit(id, "head", null))}>
            <PencilIcon play="none" />
            Rename
          </ContextMenuItem>
          <ContextMenuItem disabled={at === 0} onSelect={() => act.moveColumn(id, shown[at - 1].id)}>
            <ArrowLeftIcon play="none" className="rtl:-scale-x-100" />
            Move left
          </ContextMenuItem>
          <ContextMenuItem disabled={at === shown.length - 1} onSelect={() => act.moveColumn(id, shown[at + 2]?.id ?? null)}>
            <ArrowRightIcon play="none" className="rtl:-scale-x-100" />
            Move right
          </ContextMenuItem>
          <ContextMenuItem onSelect={() => act.changeColumn(id, { width: Math.min(480, width + 40) }, "Column width")}>
            <PlusIcon play="none" />
            Wider
          </ContextMenuItem>
          <ContextMenuItem disabled={width <= 80} onSelect={() => act.changeColumn(id, { width: Math.max(80, width - 40) }, "Column width")}>
            <MinusIcon play="none" />
            Narrower
          </ContextMenuItem>
        </>
      )}
      {can.columnDelete && (
        <>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={() => act.askColumn(id)}>
            <TrashIcon play="none" />
            Delete
          </ContextMenuItem>
        </>
      )}
    </>
  )
}

/** The button that comes in the empty space before a row, a title or a head. */
function MoreButton({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={label}
      aria-haspopup="menu"
      data-still
      onClick={(event) => openMenu(event.currentTarget)}
      className={cn(base, "size-6 text-ink-2 opacity-0 hover:bg-hover focus-visible:opacity-100", className)}
    >
      <Dots small />
    </button>
  )
}

function GroupTitle({ block, filtered, renaming }: { block: Block; filtered: boolean; renaming: boolean }) {
  const { act, can, noun } = useDesk()
  return (
    <div data-top className="group/title sticky top-0 z-30 h-[62px] w-full bg-page">
      <div data-title={block.id} className="sticky start-0 flex h-full w-fit max-w-[min(100vw,700px)] items-center pt-5">
        <span className="flex w-(--gutter) shrink-0 justify-end pe-[9px] max-md:hidden">
          <MoreButton label={`Options for ${block.name}`} className="group-hover/title:opacity-100" />
        </span>
        <button type="button" aria-expanded aria-label={`Collapse ${block.name}`} onClick={() => act.fold([block.id], true)} className={cn(base, press, toned, "ms-2 size-6 hover:bg-hover max-md:ms-1 max-md:size-10")}>
          <ChevronDownIcon size={16} strokeWidth={1.4} />
        </button>
        <h2 className={cn(heading, toned, "min-w-0 text-[18px] leading-6")}>
          {renaming ? (
            <Field
              autoFocus
              label="Name of the group"
              value={block.name}
              onDone={(name, key) => {
                act.stopEdit(block.id, "group", !!key)
                if (name && name !== block.name) act.changeGroup(block.id, { name }, `Group renamed to ${name}`)
              }}
              className="ms-1 h-8 w-[280px] text-[18px] max-md:text-[18px]"
            />
          ) : can.groupUpdate ? (
            <button type="button" onClick={() => act.edit(block.id, "group", null)} className={cn(base, "ms-[3px] block max-w-[480px] truncate border border-transparent px-1 hover:border-(--line-strong) max-md:max-w-[220px]")}>
              {block.name}
            </button>
          ) : (
            <span className="ms-[7px]">{block.name}</span>
          )}
        </h2>
        <span className="ms-2 whitespace-nowrap text-ink-2 opacity-0 transition-opacity duration-100 group-focus-within/title:opacity-100 group-hover/title:opacity-100 max-md:opacity-100">
          {filtered ? `${block.items.length} of ${count(block.all, noun)}` : count(block.all, noun)}
        </span>
        <MoreButton label={`Options for ${block.name}`} className="opacity-100 md:hidden" />
      </div>
    </div>
  )
}

function FoldedGroup({ block }: { block: Block }) {
  const { act, shown, noun } = useDesk()
  return (
    <div className="group/title flex h-[90px] pt-5">
      <div data-title={block.id} className="sticky start-0 z-10 flex w-(--start) shrink-0 bg-page">
        <span className="flex w-(--gutter) shrink-0 items-center justify-end pe-[9px] max-md:opacity-0">
          <MoreButton label={`Options for ${block.name}`} className="group-hover/title:opacity-100" />
        </span>
        <span aria-hidden className="w-1.5 shrink-0 rounded-s-[8px] bg-(--tone)" />
        <div className="flex min-w-0 flex-1 items-center border-y border-line">
          <button type="button" aria-expanded={false} aria-label={`Expand ${block.name}`} onClick={() => act.fold([block.id], false)} className={cn(base, press, toned, "ms-[2px] size-6 hover:bg-hover max-md:size-10")}>
            <ChevronRightIcon size={16} strokeWidth={1.4} className="rtl:-scale-x-100" />
          </button>
          <div className="min-w-0 ps-[7px]">
            <h2 className={cn(heading, toned, "truncate text-[18px] leading-6")}>{block.name}</h2>
            <p className="text-[13px] text-ink-2">{count(block.items.length, noun)}</p>
          </div>
        </div>
      </div>
      {shown.map((col) => (
        <div key={col.id} style={col.style} className="flex shrink-0 flex-col items-center border-y border-line pt-2">
          <span className="max-w-full truncate px-2 text-[12px] leading-4 text-ink-2">{col.name}</span>
          <div className="flex h-9 w-full items-center justify-center">
            <Summary col={col} items={block.items} />
          </div>
        </div>
      ))}
      <span className="min-w-14 flex-1 border-y border-line" />
    </div>
  )
}

function HeadRow({ block, checked, some, active, renaming, line }: { block: Block; checked: boolean; some: boolean; active: string | null; renaming: string | null; line: string | null }) {
  const { shown, act, can, noun, sort } = useDesk()
  const ids = block.items.map((item) => item.id)
  const cap = noun[0].toUpperCase() + noun.slice(1)
  const tab = (column: string) => (active === column ? 0 : -1)
  return (
    <div role="row" data-row={`head:${block.id}`} data-top className="sticky top-[62px] z-30 flex h-9 bg-page">
      <div className="sticky start-0 z-10 flex w-(--start) shrink-0 bg-page">
        <span className="w-(--gutter) shrink-0" />
        <span aria-hidden className="w-1.5 shrink-0 rounded-ss-[8px] bg-(--tone)" />
        <div role="columnheader" aria-label="Select" className="flex w-(--tick) shrink-0 items-center justify-center border-e border-y border-line max-md:hidden">
          <Tick data-cell="check" tabIndex={tab("check")} label={`Select every ${noun} in ${block.name}`} on={checked} mixed={some && !checked} onChange={() => act.selectAll(ids, !checked)} />
        </div>
        <div role="columnheader" tabIndex={tab(NAME)} data-cell={NAME} aria-sort={sortOf(sort, NAME)} className="relative flex flex-1 items-center justify-center border-e border-y border-line focus-ring-inset">
          <SortMark sort={sort} column={NAME} />
          {cap}
        </div>
      </div>
      {shown.map((col) => (
        <div
          key={col.id}
          role="columnheader"
          tabIndex={tab(col.id)}
          data-cell={col.id}
          data-head={col.id}
          aria-sort={sortOf(sort, col.id)}
          onDoubleClick={() => can.columnUpdate && act.edit(col.id, "head", null)}
          style={col.style}
          className={cn(
            "group/head relative flex shrink-0 items-center justify-center border-e border-y border-line px-5 focus-ring-inset",
            line === col.id && "before:absolute before:-start-px before:inset-y-0 before:w-0.5 before:bg-(--accent-ink)"
          )}
        >
          <SortMark sort={sort} column={col.id} />
          {renaming === col.id ? (
            <Field
              autoFocus
              label="Name of the column"
              value={col.name}
              onDone={(name, key) => {
                act.stopEdit(col.id, "head", !!key)
                if (name && name !== col.name) act.changeColumn(col.id, { name }, `Column renamed to ${name}`)
              }}
              className="absolute inset-x-1 inset-y-1 h-auto w-auto px-1 text-center"
            />
          ) : (
            <span className="truncate">{col.name}</span>
          )}
          {renaming !== col.id && (
            <span className="absolute inset-y-0 end-[3px] flex items-center">
              {col.help && (
                <Tip label={col.help}>
                  <span role="img" aria-label={col.help} className="flex size-5 items-center justify-center text-ink-2 group-hover/head:hidden">
                    <InfoIcon size={13} play="none" />
                  </span>
                </Tip>
              )}
              <MoreButton label={`Options for ${col.name}`} className="hidden size-5 bg-page opacity-100 group-hover/head:flex group-focus-visible/head:flex" />
            </span>
          )}
          {can.columnUpdate && <Resizer col={col} />}
        </div>
      ))}
      <div role="columnheader" aria-label="Add a column" className={cn("relative flex min-w-14 flex-1 items-center border-y border-line ps-1", line === "end" && "before:absolute before:-start-px before:inset-y-0 before:w-0.5 before:bg-(--accent-ink)")}>
        {can.columnCreate && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Add a column" tabIndex={tab("add")} data-cell="add" className={cn(square, "size-7 max-md:size-9")}>
              <PlusIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-density="comfortable" className={cn(menu, "grid min-w-[320px] grid-cols-2 gap-x-1 p-3 [&_[role^=menuitem]]:min-h-10")} onCloseAutoFocus={backIfLost}>
              <DropdownMenuLabel className="col-span-2">Add a column</DropdownMenuLabel>
              {(Object.keys(NAMES) as RainbowKind[]).map((kind) => (
                <DropdownMenuItem key={kind} onSelect={() => setTimeout(() => act.createColumn(kind))}>
                  <KindTile kind={kind} />
                  {NAMES[kind]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  )
}

const sortOf = (sort: RainbowSort[], column: string) => {
  const mine = sort.find((s) => s.column === column)
  return mine ? (mine.down ? "descending" : "ascending") : undefined
}
/** The small blue mark on a column the rows are sorted by. */
function SortMark({ sort, column }: { sort: RainbowSort[]; column: string }) {
  const { act } = useDesk()
  const mine = sort.find((s) => s.column === column)
  if (!mine) return null
  return (
    <button
      type="button"
      tabIndex={-1}
      data-still
      aria-label={`Sorted, ${mine.down ? "descending" : "ascending"}. Turn it around`}
      onClick={() => act.settings({ sort: sort.map((s) => (s === mine ? { ...s, down: !s.down } : s)) })}
      className={cn(base, "absolute inset-x-0 -top-[9px] z-10 mx-auto size-[18px] rounded-full bg-(--brand) text-(--brand-ink)")}
    >
      {mine.down ? <ArrowDownIcon size={12} strokeWidth={1.4} /> : <ArrowUpIcon size={12} strokeWidth={1.4} />}
    </button>
  )
}

/** The edge of a head that sets the width. It writes one custom property, so no row draws again until you let go. */
function Resizer({ col }: { col: Col }) {
  const { act } = useDesk()
  return (
    <span
      aria-hidden
      data-still
      onDoubleClick={(event) => {
        event.stopPropagation()
        act.changeColumn(col.id, { width: WIDTHS[col.kind] }, "Column width")
      }}
      onPointerDown={(event) => {
        if (event.button) return
        event.preventDefault()
        event.stopPropagation()
        const el = event.currentTarget
        const table = el.closest<HTMLElement>("[data-group]")!.parentElement!
        const name = `--w-${cssName(col.id)}`
        const [from, was, flip] = [event.clientX, el.parentElement!.offsetWidth, getComputedStyle(el).direction === "rtl" ? -1 : 1]
        let now = was
        const quit = new AbortController()
        const { signal } = quit
        const end = (keep: boolean) => {
          quit.abort()
          table.style.removeProperty(name)
          if (keep && now !== was) act.changeColumn(col.id, { width: now }, "Column width")
        }
        el.setPointerCapture(event.pointerId)
        el.addEventListener(
          "pointermove",
          (move: PointerEvent) => {
            now = Math.round(Math.min(480, Math.max(64, was + (move.clientX - from) * flip)))
            table.style.setProperty(name, `${now}px`)
          },
          { signal }
        )
        el.addEventListener("pointerup", () => end(true), { signal })
        el.addEventListener("pointercancel", () => end(false), { signal })
      }}
      className="absolute inset-y-0 -end-[5px] z-10 w-[9px] cursor-col-resize touch-none after:absolute after:inset-y-0 after:start-[3px] after:w-[3px] after:bg-(--accent-ink) after:opacity-0 hover:after:opacity-100 active:after:opacity-100 max-md:hidden"
    />
  )
}

type RowProps = {
  item: RainbowItem
  cols: Col[]
  active: string | null
  selected: boolean
  editing: Editing | null
  hot: string | null
  lifted: boolean
  line: "top" | "bottom" | null
}
const Row = React.memo(function Row({ item, cols, active, selected, editing, hot, lifted, line }: RowProps) {
  const { act, can, noun } = useDesk()
  const lit = selected || !!editing || !!hot
  const tab = (column: string) => (active === column ? 0 : -1)
  const talks = (item.updates ?? NONE).reduce((n, update) => n + 1 + (update.replies?.length ?? 0), 0)
  const line2 = "absolute start-(--gutter) end-0 z-20 h-0.5 bg-(--accent-ink)"
  const done = (column: string, save: (text: string) => void) => (text: string | null, key?: string) => {
    act.stopEdit(item.id, column, key === "Enter" || key === "Escape")
    if (text !== null) save(text)
  }
  return (
    <div
      role="row"
      data-row={item.id}
      data-item={item.id}
      aria-selected={selected}
      className={cn("group/row relative flex h-(--row) [--at:var(--page)] hover:[--at:var(--point)]", lit && "[--at:var(--picked)] hover:[--at:var(--picked)]", lifted && "opacity-40")}
    >
      {line && <span aria-hidden className={cn(line2, line === "top" ? "-top-0.5" : "-bottom-px")} />}
      <div role="presentation" className="sticky start-0 z-10 flex w-(--start) shrink-0 bg-page">
        <span aria-hidden className="w-(--gutter) shrink-0" />
        <span aria-hidden className="w-1.5 shrink-0 bg-(--tone)" />
        <div role="gridcell" className="relative flex w-(--tick) shrink-0 items-center justify-center border-e border-b border-line bg-(--at) max-md:hidden">
          {/* In this cell and drawn in the gutter, since a row can only hold cells. */}
          <span className="absolute end-full top-0 me-[15px] flex h-(--row) items-center">
            <MoreButton label={`Options for ${item.name}`} className="group-hover/row:opacity-100" />
          </span>
          <Tick data-cell="check" tabIndex={tab("check")} label={`Select ${item.name}`} on={selected} onChange={(event) => act.select(item.id, !selected, event.shiftKey)} />
        </div>
        <div
          role="rowheader"
          tabIndex={tab(NAME)}
          data-cell={NAME}
          data-grab
          className="flex min-w-0 flex-1 cursor-pointer items-center border-b border-line bg-(--at) ps-[33px] pe-2 focus-ring-inset max-md:border-e max-md:ps-3"
        >
          {editing?.column === NAME ? (
            <>
              <Field autoFocus label={`Name of ${item.name}`} value={editing.text ?? item.name} fresh={editing.text !== undefined} onDone={done(NAME, (text) => act.rename(item.id, text))} className="-ms-[9px] h-[26px] min-w-0 flex-1 px-2" />
              <button type="button" data-still onPointerDown={(event) => event.preventDefault()} onClick={() => act.open(item.id)} className={cn(outlined, "ms-2 h-6 gap-1 bg-page px-2 max-md:hidden")}>
                <ExpandIcon size={12} play="none" />
                Open
              </button>
            </>
          ) : (
            <>
              <span className="min-w-0 flex-1">
                <span data-name className={cn("inline-block max-w-full align-middle rounded-[4px] border border-transparent truncate", can.update && "-mx-[5px] px-1 md:cursor-text md:group-hover/row:border-(--line-strong)")}>
                  {item.name}
                </span>
              </span>
              <button type="button" tabIndex={-1} data-still aria-label={`Open ${item.name}`} onClick={() => act.open(item.id)} className={cn(outlined, "ms-2 hidden h-6 gap-1 bg-page px-2 md:group-hover/row:inline-flex")}>
                <ExpandIcon size={12} play="none" />
                Open
              </button>
            </>
          )}
        </div>
        <div
          role="gridcell"
          tabIndex={tab("talk")}
          data-cell="talk"
          aria-label={talks ? `${count(talks, "update")} on this ${noun}` : "No updates yet"}
          className="flex w-(--talk) shrink-0 cursor-pointer items-center justify-center border-x border-b border-line bg-(--at) text-ink-2 focus-ring-inset hover:text-(--accent-ink) max-md:hidden"
        >
          <Bubble count={talks} />
        </div>
      </div>
      {cols.map((col) => {
        const value = cell(item, col)
        const field = editing?.column === col.id
        return (
          <div
            key={col.id}
            role="gridcell"
            tabIndex={tab(col.id)}
            data-cell={col.id}
            data-kind={col.kind}
            style={col.style}
            aria-label={wordsOf(value, col, null) ? undefined : `${col.name}, empty`}
            className={cn(
              "group/cell relative flex shrink-0 items-center justify-center overflow-hidden border-e border-b border-line bg-(--at) focus-ring-inset",
              can.update && "cursor-pointer",
              hot === col.id && "after:pointer-events-none after:absolute after:inset-0 after:border after:border-(--accent-ink)"
            )}
          >
            {field ? (
              <Field
                autoFocus
                label={`${col.name} of ${item.name}`}
                value={editing.text ?? String(value ?? "")}
                fresh={editing.text !== undefined}
                inputMode={col.kind === "number" ? "decimal" : undefined}
                onDone={done(col.id, (text) => {
                  const next = col.kind === "number" ? (text.trim() ? numberIn(text) : null) : text.trim() || null
                  if (typeof next === "number" && !Number.isFinite(next)) toast(`"${text}" is not a number.`)
                  else if (next !== value) act.set(item.id, col.id, next)
                })}
                className="absolute inset-[3px] h-auto w-auto px-1 text-center"
              />
            ) : (
              <Value item={item} col={col} />
            )}
          </div>
        )
      })}
      <span role="presentation" className="min-w-14 flex-1 border-b border-line bg-(--at)" />
    </div>
  )
})

/** What a cell shows. The table, the cards, the side panel and the lists behind a chart all use it. */
function Value({ item, col, bare }: { item: RainbowItem; col: Col; /** Without the hints that need the mouse. */ bare?: boolean }) {
  const { cols, today, person, can } = useDesk()
  const value = cell(item, col)
  if (col.kind === "status") {
    const label = typeof value === "string" ? col.label.get(value) : undefined
    return (
      <span
        style={label && filled(label.color)}
        className={cn(
          "relative flex size-full items-center justify-center bg-(--blank) px-2 transition-[background-color,filter] duration-100",
          can.update &&
            "before:absolute before:end-0 before:top-0 before:size-[10px] before:origin-top-right before:scale-0 before:bg-[linear-gradient(225deg,var(--page)_50%,rgb(0_0_0/0.22)_50%)] before:transition-transform before:duration-100 group-hover/cell:before:scale-100 rtl:before:origin-top-left rtl:before:bg-[linear-gradient(135deg,var(--page)_50%,rgb(0_0_0/0.22)_50%)] motion-reduce:before:transition-none"
        )}
      >
        <span className="truncate">{label?.name}</span>
      </span>
    )
  }
  if (col.kind === "people") {
    const ids = (value as string[] | null) ?? NONE
    if (ids.length) return <Faces people={ids.map(person)} size={26} />
    return (
      <span className="text-ink-2/70">
        <UserRing size={26} />
      </span>
    )
  }
  if (col.kind === "date") {
    if (typeof value !== "string") return bare || !can.update ? null : <Hint icon={<CalendarIcon play="none" />} />
    const state = deadlineOf(item, value, cols, today)
    return (
      <span className="flex w-full items-center">
        <span className="ms-[7px] flex w-4 shrink-0">{state && <Deadline state={state} />}</span>
        <span className={cn("flex-1 truncate pe-4 text-center", state === "done" && "line-through")}>{dayText(dayOf(value), today)}</span>
        {state && <span className="sr-only">{{ done: ", done", late: ", overdue", now: ", due today", later: "" }[state]}</span>}
      </span>
    )
  }
  if (col.kind === "timeline") {
    const span = spanOf(value)
    if (!span) return bare || !can.update ? null : <Hint icon={<CalendarIcon play="none" />} />
    return <Span from={span[0]} to={span[1]} />
  }
  if (col.kind === "check")
    return value ? (
      <span role="img" aria-label="Yes" className="text-(--ok)">
        <CheckIcon size={20} strokeWidth={1.4} play="none" />
      </span>
    ) : null
  const text = wordsOf(value, col, null)
  return <span className="truncate px-2">{text}</span>
}

function Hint({ icon }: { icon: React.ReactNode }) {
  return (
    <span aria-hidden className="absolute inset-1 flex items-center justify-center gap-1 rounded-[4px] border border-(--line-strong) text-ink-2 opacity-0 group-hover/cell:opacity-100">
      <PlusIcon size={12} play="none" />
      {icon}
    </span>
  )
}

/** Two days as a pill, filled as far as today. */
function Span({ from, to, className }: { from: number; to: number; className?: string }) {
  const { today } = useDesk()
  const part = today === null ? 0 : Math.min(1, Math.max(0, (today - from + 1) / (to - from + 1)))
  return (
    <span className={cn("group/span relative mx-2 flex h-6 min-w-0 flex-1 items-center justify-center overflow-hidden rounded-full bg-(--rest) px-2 text-white", className)}>
      <span aria-hidden className="absolute inset-y-0 start-0 bg-(--tone-deep)" style={{ width: `${part * 100}%` }} />
      <span className="relative truncate group-hover/cell:hidden">{rangeText(from, to, today)}</span>
      <span aria-hidden className="relative hidden group-hover/cell:block">
        {to - from + 1}d
      </span>
    </span>
  )
}

function AddRow({ group, active, focus, name = "", line }: { group: string; active: boolean; focus: boolean; name?: string; line: boolean }) {
  const { act, noun } = useDesk()
  const [text, setText] = React.useState(name)
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    if (focus) input.current?.focus()
  }, [focus])
  const add = (names: string[]) => {
    for (const name of names) act.create({ group, name })
    setText("")
  }
  return (
    <div role="row" data-row={`add:${group}`} className="group/add flex h-(--row)">
      <div className="sticky start-0 z-10 flex w-(--start) shrink-0 bg-page">
        <span className="w-(--gutter) shrink-0" />
        <span aria-hidden className="w-1.5 shrink-0 rounded-es-[8px] bg-(--tone) opacity-50" />
        <span aria-hidden className="flex w-(--tick) shrink-0 items-center justify-center border-e border-b border-line max-md:hidden">
          <span className="size-4 rounded-[2px] border border-line" />
        </span>
        <div role="gridcell" data-cell={NAME} className={cn("relative flex-1 border-b border-line", line && "before:absolute before:inset-x-0 before:-top-px before:h-0.5 before:bg-(--accent-ink)")}>
          <input
            ref={input}
            tabIndex={active ? 0 : -1}
            aria-label={`Add ${an(noun)}`}
            placeholder={`+ Add ${noun}`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onContextMenu={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === "Enter" && text.trim()) add([text.trim()])
              if (event.key === "Escape") {
                setText("")
                event.currentTarget.blur()
              }
            }}
            onBlur={() => text.trim() && add([text.trim()])}
            onPaste={(event) => {
              /* A list from somewhere else makes a row of every line. */
              const lines = event.clipboardData.getData("text/plain").split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
              if (lines.length < 2) return
              event.preventDefault()
              add(lines.slice(0, 200))
            }}
            className="absolute inset-y-[3px] start-[17px] end-1 rounded-[4px] border border-transparent bg-transparent px-2 text-ink focus-ring-inset placeholder:text-ink-2 hover:border-(--line-strong) focus:bg-field not-placeholder-shown:border-(--focus) not-placeholder-shown:bg-field max-md:start-1 max-md:text-[16px]"
          />
        </div>
      </div>
      <span className="flex-1 border-b border-line" />
    </div>
  )
}

function SummaryRow({ block, active }: { block: Block; active: string | null }) {
  const { shown, act, can } = useDesk()
  return (
    <div role="row" data-row={`sum:${block.id}`} className="flex h-9">
      <span role="presentation" className="sticky start-0 z-10 w-[calc(var(--start)-1px)] shrink-0 bg-page" />
      {shown.map((col, n) => {
        const place = cn("flex shrink-0 items-center justify-center border-e border-b border-line shadow-(--elev-card)", n === 0 && "rounded-es-[8px] border-s")
        const inner = <Summary col={col} items={block.items} />
        return (
          <div key={col.id} role="gridcell" style={n ? col.style : { width: `calc(${col.style.width} + 1px)` }} className={place} tabIndex={col.kind === "number" && can.columnUpdate ? undefined : active === col.id ? 0 : -1} data-cell={col.kind === "number" && can.columnUpdate ? undefined : col.id}>
            {col.kind === "number" && can.columnUpdate ? (
              <DropdownMenu>
                <DropdownMenuTrigger tabIndex={active === col.id ? 0 : -1} data-cell={col.id} className="flex size-full items-center justify-center rounded-[4px] outline-none focus-ring-inset hover:bg-hover">
                  <span className="sr-only">{col.name}: </span>
                  {inner}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" data-density="comfortable" className={cn(menu, "min-w-[140px]")}>
                  <DropdownMenuRadioGroup value={col.summary ?? "sum"} onValueChange={(summary) => act.changeColumn(col.id, { summary: summary as RainbowSummary }, `Summary of ${col.name}`)}>
                    {(Object.keys(SUMMARIES) as RainbowSummary[]).map((one) => (
                      <DropdownMenuRadioItem key={one} value={one}>
                        {one[0].toUpperCase() + one.slice(1)}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              inner
            )}
          </div>
        )
      })}
      <span className="min-w-14 flex-1 border-b border-line" />
    </div>
  )
}

/** What the cells of a group come to. */
function Summary({ col, items }: { col: Col; items: RainbowItem[] }) {
  const values = items.map((item) => cell(item, col))
  if (col.kind === "status") return <Stack parts={partsOf(items, col)} className="mx-[9px] h-6 flex-1" />
  if (col.kind === "number") {
    const kind = col.summary ?? "sum"
    if (kind === "none") return null
    const total = totalOf(values, kind)
    return (
      <span className="flex min-w-0 flex-col items-center px-1 leading-[15px]">
        <span className="max-w-full truncate">{kind === "count" ? total : numberText(total, col)}</span>
        <span className="text-[12px] leading-3 text-ink-2">{SUMMARIES[kind]}</span>
      </span>
    )
  }
  if (col.kind === "check" && items.length) return <span>{`${values.filter(Boolean).length} / ${items.length}`}</span>
  if (col.kind === "timeline") {
    const spans = values.map(spanOf).filter((span) => span !== null)
    if (spans.length) return <Span from={Math.min(...spans.map((s) => s[0]))} to={Math.max(...spans.map((s) => s[1]))} />
  }
  return null
}

/** How many of each label, as one bar. */
function Stack({ parts, className }: { parts: Part[]; className?: string }) {
  const all = parts.reduce((n, part) => n + part.count, 0)
  const text = parts.map((part) => `${part.name} ${part.count}`).join(", ")
  return (
    <span role="img" aria-label={text || "Nothing here"} title={text} className={cn("flex min-w-0 overflow-hidden bg-(--blank)", className)}>
      {parts.map((part) => (
        <span key={part.key} className="h-full transition-[width] duration-250 motion-reduce:transition-none" style={{ width: `${(part.count / all) * 100}%`, background: part.color ? toneOf(part.color).fill : "var(--blank)" }} />
      ))}
    </span>
  )
}

/** What you can do with the rows you ticked. */
function BatchBar({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const { act, can, noun, groups, cols } = useDesk()
  const status = cols.find((col) => col.kind === "status")
  const action = cn(base, press, "h-14 min-w-16 flex-col gap-1.5 px-3 text-[13px] leading-4 hover:text-(--accent-ink) max-md:min-w-12 max-md:px-2 max-md:text-[12px] [&_svg]:size-[18px]")
  return (
    <div
      role="region"
      aria-label={`${count(ids.length, noun)} selected`}
      className="absolute inset-x-0 bottom-10 z-40 mx-auto flex h-16 w-fit max-w-[calc(100%-16px)] animate-in items-center rounded-[8px] bg-surface shadow-(--elev-modal) duration-200 ease-[cubic-bezier(0,0,0.35,1)] fade-in-0 slide-in-from-bottom-10 max-md:bottom-3 motion-reduce:[--tw-enter-translate-y:0]!"
    >
      <span className="flex size-16 shrink-0 items-center justify-center rounded-s-[8px] bg-(--brand) text-[28px] text-(--brand-ink) max-md:w-11 max-md:text-[20px]">{ids.length}</span>
      <span className="ps-5 pe-8 text-[20px] whitespace-nowrap max-xl:pe-3 max-lg:hidden">{ids.length === 1 ? `${noun} selected` : `${noun}s selected`}</span>
      <div role="group" aria-label="Actions" className="flex min-w-0 items-center overflow-x-auto [scrollbar-width:none]">
        {can.create && (
          <button type="button" onClick={() => act.copy(ids)} className={action}>
            <CopyIcon />
            Duplicate
          </button>
        )}
        <button type="button" onClick={() => act.exportRows(ids)} className={action}>
          <DownloadIcon />
          Export
        </button>
        {can.update && status && (
          <button type="button" onClick={(event) => act.edit(ids[0], status.id, event.currentTarget)} className={action}>
            <span aria-hidden className="flex size-[18px] flex-col overflow-hidden rounded-[4px]">
              {(["green", "orange", "red"] as const).map((color) => (
                <span key={color} className="flex-1" style={{ background: toneOf(color).fill }} />
              ))}
            </span>
            {status.name}
          </button>
        )}
        {can.update && (
          <DropdownMenu>
            <DropdownMenuTrigger className={action}>
              <ArrowRightIcon className="rtl:-scale-x-100" />
              Move to
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" side="top" data-density="comfortable" className={menu}>
              {groups.map((group) => (
                <DropdownMenuItem key={group.id} onSelect={() => act.move(ids, group.id)}>
                  <span aria-hidden className="size-3 rounded-full" style={{ background: toneOf(group.color).fill }} />
                  {group.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {can.remove && (
          <button type="button" onClick={() => act.remove(ids)} className={action}>
            <TrashIcon />
            Delete
          </button>
        )}
      </div>
      <button type="button" aria-label="Clear the selection" onClick={onClose} className={cn(base, press, "ms-2 h-16 w-14 rounded-none rounded-e-[8px] border-s border-line hover:bg-hover max-md:ms-0 max-md:w-11")}>
        <XIcon size={18} />
      </button>
    </div>
  )
}

/* What a cell opens */

/** One popup for every cell, hung on the cell that asked for it. */
function Picker({ pick, item, anchor, onClose, onBack }: { pick: (OpenPick & { open: boolean }) | null; item?: RainbowItem; anchor: React.RefObject<HTMLElement | null>; onClose: () => void; onBack: () => void }) {
  const { cols, act } = useDesk()
  const col = cols.find((c) => c.id === pick?.column)
  const value = item && col ? cell(item, col) : null
  const set = (next: RainbowValue) => pick && col && act.set(pick.ids[0], col.id, next)
  const finish = (next: RainbowValue) => {
    if (next !== value) set(next)
    onClose()
  }
  return (
    <Popover open={!!pick?.open && !!item && !!col} onOpenChange={(open) => !open && onClose()}>
      <PopoverAnchor virtualRef={anchor as React.RefObject<HTMLElement>} />
      <PopoverContent
        data-density="comfortable"
        aria-label={col?.name}
        sideOffset={8}
        onInteractOutside={(event) => anchor.current?.contains(event.target as Node) && event.preventDefault()}
        onEscapeKeyDown={(event) => (event.target as HTMLElement).closest?.("[data-editor]") && event.preventDefault()}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (document.activeElement === document.body) onBack()
        }}
        className={cn(pop, "group/pick w-auto overflow-visible")}
      >
        <Notch anchor={anchor} />
        {col?.kind === "status" && <LabelPicker key={col.id} col={col} value={value as string | null} letter={pick?.letter} onPick={finish} />}
        {col?.kind === "people" && <PeoplePicker value={(value as string[] | null) ?? NONE} text={pick?.letter} onChange={set} />}
        {(col?.kind === "date" || col?.kind === "timeline") && <DaysPicker kind={col.kind} value={value} onDate={finish} onSpan={set} onClear={() => finish(null)} />}
      </PopoverContent>
    </Popover>
  )
}

/** The small corner that points at the cell. */
function Notch({ anchor }: { anchor: React.RefObject<HTMLElement | null> }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const [el, from] = [ref.current, anchor.current?.getBoundingClientRect()]
      const panel = el?.parentElement?.getBoundingClientRect()
      if (!el || !from || !panel) return
      const rtl = getComputedStyle(el).direction === "rtl"
      const at = from.left + from.width / 2 - panel.left
      el.style.insetInlineStart = `${Math.min(panel.width - 22, Math.max(10, (rtl ? panel.width - at : at) - 6))}px`
      el.style.opacity = "1"
    })
    return () => cancelAnimationFrame(frame)
  }, [anchor])
  return <span ref={ref} aria-hidden className="absolute size-3 rotate-45 bg-surface opacity-0 group-data-[side=bottom]/pick:-top-1.5 group-data-[side=top]/pick:-bottom-1.5" />
}

function LabelPicker({ col, value, letter, onPick }: { col: Col; value: string | null; letter?: string; onPick: (id: string | null) => void }) {
  const { act, can } = useDesk()
  const [drafts, setDrafts] = React.useState<RainbowLabel[] | null>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const labels = col.labels ?? NONE
  const all: (RainbowLabel | null)[] = [...labels, null]
  const wide = all.length > 7
  const typed = labels.find((label) => letter && label.name.toLowerCase().startsWith(letter.toLowerCase()))
  const first = typed ? labels.indexOf(typed) : Math.max(0, all.findIndex((label) => (label?.id ?? null) === value))
  React.useEffect(() => {
    if (!drafts) list.current?.querySelectorAll("button")[first]?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when it opens, and when you come back from the labels
  }, [!drafts])
  function onKeyDown(event: React.KeyboardEvent) {
    const buttons = [...list.current!.querySelectorAll("button")]
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const by = { ArrowDown: wide ? 2 : 1, ArrowUp: wide ? -2 : -1, ArrowRight: 1, ArrowLeft: -1 }[event.key]
    const to = by ? (at + by + buttons.length) % buttons.length : event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : event.key.length === 1 && event.key !== " " ? all.findIndex((label, n) => n !== at && label?.name.toLowerCase().startsWith(event.key.toLowerCase())) : -1
    if (to < 0) return
    event.preventDefault()
    buttons[to]?.focus()
  }
  if (drafts) return <LabelEditor drafts={drafts} setDrafts={setDrafts} onBack={() => setDrafts(null)} onDone={(next) => {
    setDrafts(null)
    if (JSON.stringify(next) !== JSON.stringify(labels)) act.changeColumn(col.id, { labels: next }, `Labels of ${col.name}`)
  }} />
  return (
    <div className={wide ? "w-[360px] max-md:w-[320px]" : "w-[200px]"}>
      <div ref={list} role="listbox" aria-label={col.name} onKeyDown={onKeyDown} className={cn("grid max-h-[calc(var(--radix-popover-content-available-height)-62px)] gap-2 overflow-y-auto p-6", wide && "grid-cols-2")}>
        {all.map((label, n) => {
          const on = (label?.id ?? null) === value
          return (
            <button
              key={label?.id ?? "blank"}
              type="button"
              role="option"
              aria-selected={on}
              aria-label={label?.name ?? "No label"}
              tabIndex={n === first ? 0 : -1}
              onClick={() => onPick(label?.id ?? null)}
              style={label ? filled(label.color) : undefined}
              className={cn(
                "flex h-8 min-w-0 items-center justify-center rounded-[2px] bg-(--blank) px-2 outline-offset-2 transition-[filter] duration-[70ms] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-(--focus) aria-selected:outline-2 aria-selected:outline-(--accent-ink) max-md:h-11"
              )}
            >
              <span className="truncate">{label?.name}</span>
            </button>
          )
        })}
      </div>
      {can.columnUpdate && (
        <div className="border-t border-line p-2">
          <button type="button" onClick={() => setDrafts(labels)} className={cn(plain, "w-full")}>
            <PencilIcon size={14} play="none" />
            Edit labels
          </button>
        </div>
      )}
    </div>
  )
}

function LabelEditor({ drafts, setDrafts, onBack, onDone }: { drafts: RainbowLabel[]; setDrafts: (labels: RainbowLabel[]) => void; onBack: () => void; onDone: (labels: RainbowLabel[]) => void }) {
  const [painting, setPainting] = React.useState<string | null>(null)
  const patch = (id: string, changes: Partial<RainbowLabel>) => setDrafts(drafts.map((label) => (label.id === id ? { ...label, ...changes } : label)))
  const save = () => onDone(drafts.map((label) => ({ ...label, name: label.name.trim() })).filter((label) => label.name))
  function painted(from: HTMLElement) {
    from.closest("[data-editor]")?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus()
    setPainting(null)
  }
  return (
    <div
      data-editor
      role="group"
      aria-label="Edit labels"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        event.stopPropagation()
        if (painting) painted(event.currentTarget)
        else onBack()
      }}
      className="w-[248px]"
    >
      <div className="flex max-h-[calc(var(--radix-popover-content-available-height)-62px)] flex-col gap-2 overflow-y-auto p-6 pb-4">
        {drafts.map((label, n) => (
          <React.Fragment key={label.id}>
            <div className="group/label flex items-center gap-1">
              <div className="flex h-8 min-w-0 flex-1 items-center rounded-[4px] border border-(--line-strong) focus-within:border-(--focus) hover:border-(--edge) max-md:h-11">
                <button type="button" aria-label={`Colour of ${label.name || "this label"}`} aria-expanded={painting === label.id} onClick={() => setPainting(painting === label.id ? null : label.id)} style={filled(label.color)} className={cn(base, "ms-1 size-6")}>
                  <PaletteIcon size={13} play="none" />
                </button>
                <input
                  autoFocus={n === 0 || (n === drafts.length - 1 && !label.name)}
                  aria-label={`Label ${n + 1}`}
                  value={label.name}
                  onChange={(event) => patch(label.id, { name: event.target.value })}
                  onKeyDown={(event) => event.key === "Enter" && !event.nativeEvent.isComposing && save()}
                  className="h-full min-w-0 flex-1 bg-transparent px-2 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 max-md:text-[16px]"
                />
              </div>
              <button
                type="button"
                aria-label={`Delete ${label.name || "this label"}`}
                onClick={(event) => {
                  const next = event.currentTarget.parentElement!.nextElementSibling as HTMLElement
                  ;(next.querySelector("input") ?? next).focus()
                  setDrafts(drafts.filter((l) => l !== label))
                }}
                className={cn(base, "size-7 text-ink-2 hover:bg-hover hover:text-ink max-md:size-10")}>
                <XIcon size={13} />
              </button>
            </div>
            {painting === label.id && (
              <div role="group" aria-label="Colours" className="grid grid-cols-7 gap-1">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={spaced(color)}
                    aria-pressed={label.color === color}
                    onClick={(event) => {
                      patch(label.id, { color })
                      painted(event.currentTarget)
                    }}
                    style={{ background: toneOf(color).fill }}
                    className="size-6 rounded-[4px] outline-offset-1 focus-visible:outline-2 focus-visible:outline-(--focus) aria-pressed:outline-2 aria-pressed:outline-(--accent-ink)"
                  />
                ))}
              </div>
            )}
          </React.Fragment>
        ))}
        <button
          type="button"
          onClick={() => setDrafts([...drafts, { id: newId("label"), name: "", color: COLORS.find((color) => !drafts.some((label) => label.color === color)) ?? "blue" }])}
          className={cn(outlined, "w-full active:scale-100")}
        >
          + New label
        </button>
      </div>
      <div className="border-t border-line p-2">
        <button type="button" onClick={save} className={cn(plain, "w-full")}>
          Apply
        </button>
      </div>
    </div>
  )
}

function PeoplePicker({ value, text = "", onChange }: { value: string[]; text?: string; onChange: (ids: string[] | null) => void }) {
  const { people, person, can } = useDesk()
  const [search, setSearch] = React.useState(text)
  const [at, setAt] = React.useState(0)
  const id = React.useId()
  const words = search.trim().toLowerCase()
  const found = people.filter((one) => `${one.name} ${one.role ?? ""}`.toLowerCase().includes(words))
  const now = Math.min(at, found.length - 1)
  const toggle = (one: RainbowPerson) => {
    const next = value.includes(one.id) ? value.filter((v) => v !== one.id) : [...value, one.id]
    onChange(next.length ? next : null)
  }
  return (
    <div className="w-[320px] max-w-[calc(100vw-24px)] p-4">
      {!!value.length && (
        <ul aria-label="Chosen" className="mb-3 flex flex-wrap gap-1.5">
          {value.map((who) => (
            <li key={who} className="flex h-7 items-center gap-1.5 rounded-full bg-(--picked) ps-0.5 pe-1">
              <Face person={person(who)} size={24} />
              {person(who)?.name ?? "Somebody"}
              <button type="button" aria-label={`Remove ${person(who)?.name ?? "this person"}`} onClick={() => onChange(value.length > 1 ? value.filter((v) => v !== who) : null)} className={cn(base, "size-5 rounded-full hover:bg-hover max-md:size-7")}>
                <XIcon size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        autoFocus
        role="combobox"
        aria-expanded
        aria-controls={id}
        aria-activedescendant={found[now] ? `${id}-${now}` : undefined}
        aria-label="Search people"
        placeholder="Search names or roles"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value)
          setAt(0)
        }}
        onKeyDown={(event) => {
          const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]
          if (by && found.length) setAt((now + by + found.length) % found.length)
          else if (event.key === "Enter" && found[now] && !event.nativeEvent.isComposing) toggle(found[now])
          else return
          event.preventDefault()
        }}
        className={field}
      />
      <p className="mt-3 mb-1 text-ink-2">{words ? "Found" : "Suggested people"}</p>
      <div id={id} role="listbox" aria-label="People" aria-multiselectable className="-mx-2 max-h-[300px] overflow-y-auto">
        {found.map((one, n) => (
          <div
            key={one.id}
            id={`${id}-${n}`}
            role="option"
            aria-selected={value.includes(one.id)}
            onPointerMove={() => n !== now && setAt(n)}
            onClick={() => toggle(one)}
            className={cn("flex h-10 cursor-pointer items-center gap-2 rounded-[4px] px-2 max-md:h-11", n === now && "bg-hover")}
          >
            <Face person={one} size={28} />
            <span className="truncate">{one.name}</span>
            {one.role && <span className="truncate text-ink-2">{one.role}</span>}
            {value.includes(one.id) && <CheckIcon play="none" className="ms-auto shrink-0" />}
          </div>
        ))}
        {!found.length && <p className="px-2 py-3 text-ink-2">Nobody by that name.</p>}
      </div>
      {can.invite && (
        <button type="button" onClick={can.invite} className={cn(plain, "-mx-2 mt-1 w-[calc(100%+16px)] justify-start")}>
          <UserPlusIcon play="none" />
          Invite a new member
        </button>
      )}
    </div>
  )
}

const calendarLook = "p-0 [&_[data-day]>button]:rounded-[4px]"

function DaysPicker({ kind, value, onDate, onSpan, onClear }: { kind: "date" | "timeline"; value: RainbowValue; onDate: (day: string) => void; onSpan: (span: { from: string; to: string }) => void; onClear: () => void }) {
  const { today } = useDesk()
  const span = spanOf(kind === "date" && typeof value === "string" ? { from: value, to: value } : value)
  const [from, setFrom] = React.useState<number | null>(null)
  const days = span ? span[1] - span[0] + 1 : 0
  return (
    <div className="p-4">
      <div className="mb-3 flex h-8 items-center justify-between gap-3">
        {kind === "date" ? (
          <button type="button" disabled={today === null} onClick={() => today !== null && onDate(isoOf(today))} className={cn(outlined, "px-3")}>
            Today
          </button>
        ) : (
          <p className="whitespace-nowrap">{span ? `${rangeText(span[0], span[1], today)}, ${count(days, "day")}` : "Pick the first day"}</p>
        )}
        {span && (
          <button type="button" onClick={onClear} className={cn(plain, "-me-2")}>
            Clear
          </button>
        )}
      </div>
      {kind === "date" ? (
        <Calendar autoFocus mode="single" required={false} defaultMonth={dateOf(span?.[0] ?? today ?? undefined)} selected={dateOf(span?.[0])} today={dateOf(today ?? undefined)} onSelect={(day) => day && onDate(localDay(day))} className={calendarLook} />
      ) : (
        <Calendar
          autoFocus
          mode="range"
          defaultMonth={dateOf(span?.[0] ?? today ?? undefined)}
          selected={from === null ? span && { from: dateOf(span[0]), to: dateOf(span[1]) } || undefined : { from: dateOf(from), to: dateOf(from) }}
          today={dateOf(today ?? undefined)}
          onDayClick={(date) => {
            const day = dayOf(localDay(date))
            if (from === null) return setFrom(day)
            setFrom(null)
            onSpan({ from: isoOf(Math.min(from, day)), to: isoOf(Math.max(from, day)) })
          }}
          className={calendarLook}
        />
      )}
      {kind === "timeline" && <p className="mt-2 text-[12px] text-ink-2">{from === null ? "Click a first day, then a last day." : "Now the last day."}</p>}
    </div>
  )
}

/* The same rows along a line of days */

type ViewOptions = {
  /** What a row of the timeline is: one group, one person or one label. */
  by: "group" | "person" | "status"
  color: "group" | "person" | "status"
  /** The status column the kanban is made of, and the columns on a card. */
  kanban?: string
  card?: string[]
}
type ViewProps = {
  blocks: Block[]
  options: ViewOptions
  setOptions: (options: ViewOptions) => void
  gear: boolean
  setGear: (on: boolean) => void
}
type Bar = { item: RainbowItem; from: number; to: number; color?: RainbowColor }

function TimeView({ blocks, options, setOptions, gear, setGear, lanes, zoom, setZoom, fit }: ViewProps & { lanes: boolean; zoom: number; setZoom: (zoom: number) => void; fit: number }) {
  const { cols, today, act, can, people, person, noun, phone } = useDesk()
  const box = React.useRef<HTMLDivElement>(null)
  const [listShut, setListShut] = React.useState(false)
  const [shut, setShut] = React.useState<string[]>(NONE)
  const source = cols.find((col) => col.kind === "timeline") ?? cols.find((col) => col.kind === "date")
  const status = cols.find((col) => col.kind === "status")
  const owner = cols.find((col) => col.kind === "people")
  const px = ZOOMS[zoom]
  const list = listShut ? 48 : phone ? 148 : lanes ? 231 : 416

  const colorOf = (item: RainbowItem, block: Block) => {
    if (options.color === "status") return status?.label.get(String(status && cell(item, status)))?.color
    if (options.color === "person") return owner && person((cell(item, owner) as string[] | null)?.[0])?.color
    return block.color
  }
  const barOf = (item: RainbowItem, block: Block): Bar | null => {
    const value = source && cell(item, source)
    const span = spanOf(typeof value === "string" ? { from: value, to: value } : (value ?? null))
    return span && { item, from: span[0], to: span[1], color: colorOf(item, block) }
  }
  const bars = blocks.flatMap((block) => block.items.flatMap((item) => barOf(item, block) ?? NONE))
  const low = Math.min(...bars.map((bar) => bar.from), today ?? Infinity)
  const high = Math.max(...bars.map((bar) => bar.to), today ?? -Infinity)
  const pad = Math.ceil(1500 / px)
  const unit = unitOf(zoom)
  const known = Number.isFinite(low)
  const first = known ? low - pad : 0
  const last = known ? high + pad : 0
  const width = (last - first + 1) * px
  const at = (day: number) => (day - first) * px

  /* The day in the middle stays in the middle when the size of a day changes. */
  const middle = React.useRef<number | null>(null)
  React.useLayoutEffect(() => {
    const el = box.current
    if (!el || !known) return
    middle.current ??= today ?? low
    const flip = getComputedStyle(el).direction === "rtl" ? -1 : 1
    el.scrollLeft = flip * ((middle.current - first + 0.5) * px - (el.clientWidth - list) / 2)
  }, [px, first, known, today, low, list])
  const onFit = useLatest(() => {
    const el = box.current
    if (!el || !bars.length) return
    const [a, b] = [Math.min(...bars.map((bar) => bar.from)), Math.max(...bars.map((bar) => bar.to))]
    const room = el.clientWidth - list - 160
    const best = ZOOMS.findLastIndex((size) => (b - a + 1) * size <= room)
    middle.current = (a + b) / 2
    if (Math.max(0, best) === zoom) el.scrollLeft = (middle.current - first + 0.5) * px - (el.clientWidth - list) / 2
    else setZoom(Math.max(0, best))
  })
  React.useEffect(() => {
    if (fit) onFit()
  }, [fit, onFit])

  if (!source) return <Nothing title="No dates to show" text="Add a date or a timeline column to the table, and its days show here." />
  const put = (item: RainbowItem, from: number, to: number) => act.set(item.id, source.id, source.kind === "date" ? isoOf(from) : { from: isoOf(from), to: isoOf(to) })
  const move = can.update ? put : undefined
  const units = periods(unit.name, first, last)
  const heads = unit.name === "Years" ? NONE : periods(unit.name === "Days" || unit.name === "Weeks" ? "MonthYear" : "Years", first, last)
  const fold = (id: string) => setShut((s) => (s.includes(id) ? s.filter((one) => one !== id) : [...s, id]))

  /* A timeline has a row for each person, group or label, and packs the bars of it into lanes. */
  const rows = !lanes
    ? NONE
    : options.by === "group"
      ? blocks.map((block) => ({ id: block.id, name: block.name, face: undefined as RainbowPerson | undefined, color: block.color as RainbowColor | undefined, bars: block.items.flatMap((item) => barOf(item, block) ?? NONE) }))
      : [...(options.by === "person" ? people : (status?.labels ?? NONE)), null].map((one) => ({
          id: one?.id ?? "none",
          name: one?.name ?? (options.by === "person" ? "Unassigned" : "No label"),
          face: options.by === "person" ? (one as RainbowPerson | null) ?? undefined : undefined,
          color: one?.color,
          bars: blocks.flatMap((block) =>
            block.items
              .filter((item) => {
                const value = options.by === "person" ? owner && cell(item, owner) : status && cell(item, status)
                return one ? (Array.isArray(value) ? value.includes(one.id) : value === one.id) : !value || !(value as string).length
              })
              .flatMap((item) => barOf(item, block) ?? NONE)
          ),
        }))
  const key = [...new Map(bars.map((bar) => [bar.color, bar])).keys()]
  const legend =
    options.color === "group"
      ? blocks.filter((block) => key.includes(block.color)).map((block) => ({ name: block.name, color: block.color as RainbowColor | undefined }))
      : ((options.color === "person" ? people : (status?.labels ?? NONE)) as { name: string; color?: RainbowColor }[]).filter((one) => key.includes(one.color))

  return (
    <div className="mt-[7px] flex min-h-0 flex-1 border-t border-line">
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div
          ref={box}
          data-scroll
          onScroll={(event) => {
            const el = event.currentTarget
            middle.current = first + (Math.abs(el.scrollLeft) + (el.clientWidth - list) / 2) / px - 0.5
          }}
          style={{ "--list": `${list}px`, scrollPaddingInlineStart: list } as React.CSSProperties}
          className="min-h-0 flex-1 overflow-auto overscroll-contain"
        >
          <div className="relative flex min-h-full w-max flex-col">
            <div className="sticky top-0 z-30 flex h-[65px] bg-page">
              <div className="sticky start-0 z-10 flex w-(--list) shrink-0 items-center justify-end border-e border-b border-line bg-page pe-[9px]">
                {!lanes && !listShut && (
                  <button
                    type="button"
                    aria-label={shut.length ? "Expand every group" : "Collapse every group"}
                    onClick={() => setShut(shut.length ? [] : blocks.map((block) => block.id))}
                    className={cn(base, "me-auto ms-4 size-6 text-ink-2 hover:bg-hover max-md:ms-1 max-md:size-9")}
                  >
                    <ChevronsUpDownIcon size={14} />
                  </button>
                )}
                <button type="button" aria-expanded={!listShut} aria-label="List of names" onClick={() => setListShut(!listShut)} className={cn(base, press, "size-7 rounded-full border border-(--line-strong) bg-page hover:bg-hover max-md:size-9")}>
                  {listShut ? <ChevronRightIcon size={14} className="rtl:-scale-x-100" /> : <ChevronLeftIcon size={14} className="rtl:-scale-x-100" />}
                </button>
              </div>
              <div className="relative overflow-clip border-b border-line text-[12px]" style={{ width }}>
                {heads.map((head) => (
                  <span key={head.from} className="absolute top-0 flex h-[33px] items-center border-e border-b border-line" style={{ insetInlineStart: at(head.from), width: (head.to - head.from + 1) * px }}>
                    <span className="sticky start-[calc(var(--list)+12px)] px-3 whitespace-nowrap">{head.name}</span>
                  </span>
                ))}
                {units.map((one) => {
                  const now = today !== null && one.from <= today && one.to >= today
                  return (
                    <span key={one.from} className="absolute top-[33px] flex h-8 items-center justify-center px-1" style={{ insetInlineStart: at(one.from), width: (one.to - one.from + 1) * px }}>
                      <span className={cn("flex max-w-full justify-center overflow-clip rounded-full leading-[18px] whitespace-nowrap", now && "flex-1 bg-(--brand) text-(--brand-ink)")}>
                        <span className="sticky start-[calc(var(--list)+4px)] end-1 px-1">{one.name}</span>
                      </span>
                    </span>
                  )
                })}
              </div>
            </div>
            {/* The lines of the days, and today, behind the bars. */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 start-(--list) z-0" style={{ width }}>
              {units.map((one) => (
                <span key={one.from} className={cn("absolute top-[33px] bottom-0 border-e border-line", unit.name === "Days" && [0, 6].includes(weekday(one.from)) && "bg-fill/70")} style={{ insetInlineStart: at(one.from), width: (one.to - one.from + 1) * px }} />
              ))}
            </div>
            {today !== null && (
              <span aria-hidden className="pointer-events-none absolute top-[65px] bottom-0 z-[6] w-0.5 bg-(--accent-ink) before:absolute before:-start-[3px] before:-top-1 before:size-2 before:rounded-full before:bg-(--accent-ink)" style={{ insetInlineStart: list + at(today) + px / 2 - 1 }} />
            )}
            {!lanes
              ? blocks.map((block) => {
                  const own = block.items.map((item) => barOf(item, block)).filter((bar) => bar !== null)
                  const [a, b] = [Math.min(...own.map((bar) => bar.from)), Math.max(...own.map((bar) => bar.to))]
                  const closed = shut.includes(block.id)
                  return (
                    <section key={block.id} aria-label={block.name} style={toneVars(block.color)} className="flex border-b border-line">
                      <div className="sticky start-0 z-10 w-(--list) shrink-0 border-e border-line bg-page pb-[2px]">
                        <h2 className="flex h-12 items-center">
                          <button type="button" aria-expanded={!closed} onClick={() => fold(block.id)} className={cn(base, "h-8 min-w-0 justify-start gap-3 px-1 font-medium hover:bg-hover max-md:ms-1 max-md:h-10 max-md:gap-2", listShut ? "ms-3" : "ms-9")}>
                            <span aria-hidden className="size-4 shrink-0 rounded-full bg-(--tone)" />
                            {!listShut && <span className="truncate">{block.name}</span>}
                          </button>
                        </h2>
                        {!closed &&
                          block.items.map((item) => {
                            const bar = barOf(item, block)
                            return (
                              <div key={item.id} className="flex h-8 items-center ps-[47px] max-md:h-10 max-md:ps-3">
                                {!listShut && (
                                  <>
                                    <button type="button" onClick={() => act.open(item.id)} className={cn(base, "me-2 min-w-0 flex-1 justify-start rounded-[2px] px-1 hover:underline max-md:h-10")}>
                                      <span className="truncate">{item.name}</span>
                                    </button>
                                    <span className="w-[158px] shrink-0 truncate max-md:hidden">{bar ? rangeText(bar.from, bar.to, today) : <span className="text-ink-2">No date yet</span>}</span>
                                  </>
                                )}
                              </div>
                            )
                          })}
                      </div>
                      <div className="relative" style={{ width }}>
                        {!!own.length && (
                          <div className="absolute top-[19px] flex w-max flex-col" style={{ insetInlineStart: at(a), minWidth: (b - a + 1) * px }}>
                            <span className="flex items-center gap-1.5 px-1 text-[13px] leading-5 whitespace-nowrap">
                              <b>{block.name}</b>
                              <span aria-hidden className="size-2.5 rounded-full bg-ink" />
                              {rangeText(a, b, today)}
                              <span aria-hidden className="size-2.5 rounded-full bg-ink" />
                              {count(b - a + 1, "day")}
                            </span>
                            <span className="h-[3px] rounded-full bg-(--tone) opacity-60" style={{ width: (b - a + 1) * px }} />
                          </div>
                        )}
                        {!closed &&
                          block.items.map((item, n) => {
                            const bar = barOf(item, block)
                            const top = 48 + n * (phone ? 40 : 32)
                            if (bar) return <TimeBar key={item.id} bar={bar} top={top + (phone ? 12 : 8)} height={16} px={px} start={first} onMove={move} fixed={source.kind === "date"} />
                            return (
                              move && (
                                <button
                                  key={item.id}
                                  type="button"
                                  aria-label={`Set the date of ${item.name}`}
                                  onClick={(event) => {
                                    const r = event.currentTarget.getBoundingClientRect()
                                    const day = event.detail ? first + Math.floor(Math.abs(event.clientX - (getComputedStyle(event.currentTarget).direction === "rtl" ? r.right : r.left)) / px) : (today ?? first)
                                    move(item, day, day + (source.kind === "date" ? 0 : 2))
                                  }}
                                  className="group/set absolute inset-x-0 h-8 cursor-copy focus-ring-inset hover:bg-hover max-md:h-10"
                                  style={{ top }}
                                >
                                  <span className="sticky start-[calc(var(--list)+12px)] float-start text-ink-2 opacity-0 group-hover/set:opacity-100 group-focus-visible/set:opacity-100">Click a day to plan it</span>
                                </button>
                              )
                            )
                          })}
                      </div>
                    </section>
                  )
                })
              : rows.map((row) => {
                  const packed = pack(row.bars, px)
                  const tall = Math.max(89, 25 + packed.count * 32)
                  return (
                    <section key={row.id} aria-label={row.name} className="flex border-b border-line" style={{ height: tall }}>
                      <h2 className={cn("sticky start-0 z-10 flex w-(--list) shrink-0 items-start gap-2 border-e border-line bg-page ps-[41px] pt-2 font-medium max-md:ps-2", listShut && "ps-[7px]")}>
                        {options.by === "person" ? <Face person={row.face} size={33} /> : <span aria-hidden className="mt-2 size-4 shrink-0 rounded-full" style={{ background: row.color ? toneOf(row.color).fill : "var(--blank)" }} />}
                        {!listShut && <span className="min-w-0 truncate pt-1.5">{row.name}</span>}
                      </h2>
                      <div className="relative" style={{ width }}>
                        {row.bars.map((bar) => (
                          <TimeBar key={bar.item.id} bar={bar} top={tall - 9 - (packed.count - packed.lane.get(bar.item.id)!) * 32 + 8} height={24} px={px} start={first} onMove={move} fixed={source.kind === "date"} inside />
                        ))}
                      </div>
                    </section>
                  )
                })}
          </div>
        </div>
        <ul aria-label="Colours" className="flex shrink-0 flex-wrap justify-center gap-x-6 gap-y-1 px-4 py-3">
          {legend.map((one) => (
            <li key={one.name} className="flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-full" style={{ background: toneOf(one.color).fill }} />
              {one.name}
            </li>
          ))}
          {!bars.length && <li className="text-ink-2">No {noun} here has a date yet.</li>}
        </ul>
      </div>
      {gear && (
        <SettingsPanel onClose={() => setGear(false)}>
          {lanes && (
            <Setting label="Group by">
              <Choose value={options.by} choices={{ group: "Group", person: "Person", status: "Status" }} onChange={(by) => setOptions({ ...options, by })} label="Group by" />
            </Setting>
          )}
          <Setting label="Colour by">
            <Choose value={options.color} choices={{ group: "Group", person: "Person", status: "Status" }} onChange={(color) => setOptions({ ...options, color })} label="Colour by" />
          </Setting>
          <Setting label="Dates from">
            <p className="flex items-center gap-2">
              <KindTile kind={source.kind} />
              {source.name}
            </p>
          </Setting>
        </SettingsPanel>
      )}
    </div>
  )
}

/** One item on the line of days. Drag it to move it, drag an end to make it longer. */
function TimeBar({ bar, top, height, px, start, inside, fixed, onMove }: { bar: Bar; top: number; height: number; px: number; start: number; inside?: boolean; /** A single date has no ends to drag. */ fixed: boolean; onMove?: (item: RainbowItem, from: number, to: number) => void }) {
  const { act, today, noun } = useDesk()
  const [shift, setShift] = React.useState<[number, number] | null>(null)
  const dragged = React.useRef(false)
  const stop = React.useRef<(() => void) | null>(null)
  React.useEffect(() => () => stop.current?.(), [])
  const [from, to] = [bar.from + (shift?.[0] ?? 0), bar.to + (shift?.[1] ?? 0)]
  const wide = Math.max(10, (to - from + 1) * px - 2)
  const fits = inside && wide > 48
  const place = (event: React.PointerEvent<HTMLButtonElement>) => {
    dragged.current = false
    if (!onMove || event.button) return
    const el = event.currentTarget
    const scroller = el.closest<HTMLElement>("[data-scroll]")!
    const edge = (event.target as HTMLElement).dataset.edge
    const flip = getComputedStyle(el).direction === "rtl" ? -1 : 1
    const [x, scrolled] = [event.clientX, scroller.scrollLeft]
    const span = bar.to - bar.from
    let [now, days, frame] = [x, 0, 0]
    const quit = new AbortController()
    const { signal } = quit
    const read = () => {
      const raw = Math.round(((now - x + scroller.scrollLeft - scrolled) * flip) / px)
      const next = edge === "from" ? Math.min(raw, span) : edge === "to" ? Math.max(raw, -span) : raw
      if (next === days) return
      days = next
      setShift([edge === "to" ? 0 : days, edge === "from" ? 0 : days])
    }
    const roll = () => {
      frame = requestAnimationFrame(roll)
      const r = scroller.getBoundingClientRect()
      const pull = now < r.left + 40 ? now - r.left - 40 : now > r.right - 40 ? now - r.right + 40 : 0
      if (!pull) return
      scroller.scrollLeft += pull / 4
      read()
    }
    const end = (keep: boolean) => {
      quit.abort()
      cancelAnimationFrame(frame)
      stop.current = null
      setShift(null)
      if (keep && days) onMove(bar.item, bar.from + (edge === "to" ? 0 : days), bar.to + (edge === "from" ? 0 : days))
    }
    el.setPointerCapture(event.pointerId)
    el.addEventListener(
      "pointermove",
      (move: PointerEvent) => {
        now = move.clientX
        if (!dragged.current && Math.abs(now - x) < 4) return
        if (!dragged.current) roll()
        dragged.current = true
        read()
      },
      { signal }
    )
    el.addEventListener("pointerup", () => end(true), { signal })
    el.addEventListener("pointercancel", () => end(false), { signal })
    window.addEventListener("keydown", (key) => key.key === "Escape" && dragged.current && (key.preventDefault(), end(false)), { signal, capture: true })
    stop.current = () => end(false)
  }
  return (
    <button
      type="button"
      aria-label={`${bar.item.name}, ${rangeText(bar.from, bar.to, today)}`}
      aria-roledescription={onMove ? `${noun} you can move with the arrow keys` : undefined}
      onPointerDown={place}
      onClick={(event) => (event.detail && dragged.current) || act.open(bar.item.id)}
      onKeyDown={(event) => {
        const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
        if (!by || !onMove || event.metaKey || event.ctrlKey || event.altKey) return
        event.preventDefault()
        const days = by * (getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1)
        if (!event.shiftKey || fixed) onMove(bar.item, bar.from + days, bar.to + days)
        else if (bar.to + days >= bar.from) onMove(bar.item, bar.from, bar.to + days)
      }}
      style={{ insetInlineStart: (from - start) * px + 1, top, width: wide, height }}
      className={cn("group/bar absolute z-[5] rounded-[4px] text-start focus-ring", onMove && "cursor-grab touch-none active:cursor-grabbing", shift && "z-[7]")}
    >
      <span style={bar.color ? filled(bar.color) : undefined} className="absolute inset-0 flex items-center overflow-hidden rounded-[4px] bg-(--blank) px-2 group-hover/bar:brightness-95">
        {fits && <span className="truncate">{bar.item.name}</span>}
      </span>
      {onMove && !fixed && (
        <>
          <span data-edge="from" className="absolute inset-y-0 -start-1 w-2.5 cursor-ew-resize rounded-s-[4px] group-hover/bar:bg-black/25 max-md:hidden" />
          <span data-edge="to" className="absolute inset-y-0 -end-1 w-2.5 cursor-ew-resize rounded-e-[4px] group-hover/bar:bg-black/25 max-md:hidden" />
        </>
      )}
      {!fits && (
        <span className={cn("pointer-events-none absolute inset-y-0 flex items-center whitespace-nowrap text-ink")} style={{ insetInlineStart: wide + 8 }}>
          {bar.item.name}
        </span>
      )}
      {shift && <span className="absolute -top-8 start-0 z-10 rounded-[4px] bg-(--tip) px-2 py-1 whitespace-nowrap text-(--tip-ink)">{rangeText(from, to, today)}</span>}
    </button>
  )
}

/** Puts bars that would lie on each other, or on each other's names, in lanes. */
function pack(bars: Bar[], px: number) {
  const ends: number[] = []
  const lane = new Map<string, number>()
  for (const bar of [...bars].sort((a, b) => a.from - b.from || b.to - a.to)) {
    const wide = (bar.to - bar.from + 1) * px
    const end = bar.from + (wide > 50 ? wide + 4 : wide + 16 + bar.item.name.length * 7.2) / px
    const free = ends.findIndex((taken) => taken <= bar.from)
    lane.set(bar.item.id, free < 0 ? ends.length : free)
    ends[free < 0 ? ends.length : free] = end
  }
  return { lane, count: Math.max(1, ends.length) }
}

function SettingsPanel({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <aside
      aria-label="Settings of this view"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.stopPropagation()
        onClose()
      }}
      className="w-[270px] shrink-0 overflow-y-auto border-s border-line bg-page px-4 py-4 max-md:absolute max-md:inset-y-0 max-md:end-0 max-md:z-40 max-md:shadow-(--elev-modal)"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-ink-2">Set up this view</h2>
        <button type="button" aria-label="Close the settings" onClick={onClose} className={cn(square, "-me-2")}>
          <XIcon size={14} />
        </button>
      </div>
      {children}
    </aside>
  )
}

function Setting({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <h3 className="mb-2">{label}</h3>
      {children}
    </div>
  )
}

function Choose<T extends string>({ value, choices, label, onChange }: { value: T; choices: Record<T, string>; label: string; onChange: (value: T) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={label} className={cn(outlined, "h-10 w-full justify-between px-3 active:scale-100")}>
        <span className="truncate">{choices[value]}</span>
        <ChevronDownIcon size={14} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="comfortable" className={cn(menu, "min-w-[180px]")}>
        <DropdownMenuRadioGroup value={value} onValueChange={(next) => onChange(next as T)}>
          {(Object.entries(choices) as [T, string][]).map(([id, name]) => (
            <DropdownMenuRadioItem key={id} value={id}>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* The same rows as cards */

function KanbanView({ blocks, options, setOptions, gear, setGear }: ViewProps) {
  const { cols, act, can, noun, sort, phone } = useDesk()
  const box = React.useRef<HTMLDivElement>(null)
  const statuses = cols.filter((col) => col.kind === "status")
  const by = statuses.find((col) => col.id === options.kanban) ?? statuses[0]
  const items = blocks.flatMap((block) => block.items)
  const tones = new Map(blocks.map((block) => [block.id, block]))
  const first = [cols.find((col) => col.kind === "people"), cols.find((col) => col.kind === "date" || col.kind === "timeline")].flatMap((col) => col?.id ?? NONE)
  const shown = options.card ?? first
  const fields = cols.filter((col) => shown.includes(col.id))
  const lanes = by ? [...(by.labels ?? NONE), null].map((label) => ({ label, id: label?.id ?? "", items: items.filter((item) => (cell(item, by) ?? "") === (label?.id ?? "")) })) : NONE

  const drag = useDrag<Dragged, Over>({
    box,
    touch: true,
    pick: (el) => {
      const card = el.closest<HTMLElement>("[data-card]")
      if (!card || !can.update || el.closest("[data-still],input")) return null
      return { kind: "row", ids: [card.dataset.card!], text: card.dataset.title! }
    },
    over: (_, el) => {
      const lane = el?.closest<HTMLElement>("[data-lane]")
      return lane ? { group: lane.dataset.lane!, before: null } : null
    },
    drop: (what, over) => {
      const item = items.find((one) => one.id === what.ids[0])
      if (item && by && (cell(item, by) ?? "") !== over.group) act.set(item.id, by.id, over.group || null)
    },
    ghost: (what) => <div className="w-[240px] rotate-2 rounded-[4px] bg-surface px-4 py-3 shadow-(--elev-modal)">{what.text}</div>,
  })

  if (!by) return <Nothing title="No status to sort by" text="Add a status column to the table, and each of its labels becomes a column here." />
  function onKeyDown(event: React.KeyboardEvent, lane: number, n: number) {
    const way = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key]
    if (!way) return
    event.preventDefault()
    const across = way[0] * (getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1)
    const item = lanes[lane].items[n]
    if (event.altKey && event.shiftKey) {
      const to = lanes[lane + across]
      if (!across || !to || !can.update) return
      act.set(item.id, by.id, to.id || null)
      return requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(`[data-open="${CSS.escape(item.id)}"]`)?.focus())
    }
    let next = lane + across
    while (across && lanes[next] && !lanes[next].items.length) next += across
    const list = lanes[next]?.items
    const to = list?.[Math.min(Math.max(n + way[1], 0), list.length - 1)]
    if (to) box.current?.querySelector<HTMLElement>(`[data-open="${CSS.escape(to.id)}"]`)?.focus()
  }
  return (
    <div className="mt-[5px] flex min-h-0 flex-1 border-t border-line">
      <div ref={box} data-scroll onPointerDown={drag.onPointerDown} onClickCapture={drag.onClickCapture} className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden px-[13px] pt-2 pb-4">
        <div className="flex h-full w-max gap-4">
          {lanes.map((lane, at) => (
            <section
              key={lane.id}
              data-lane={lane.id}
              aria-label={lane.label?.name ?? "Blank"}
              className={cn("flex h-full w-[260px] shrink-0 flex-col rounded-[8px] bg-fill", drag.over?.group === lane.id && "outline-2 -outline-offset-2 outline-(--accent-ink)")}
            >
              <h2 style={lane.label ? filled(lane.label.color) : undefined} className="flex h-10 shrink-0 items-center rounded-t-[8px] bg-(--blank) px-2 text-[16px] text-(--blank-ink)">
                <span className="truncate">{lane.label?.name ?? "Blank"}</span>
                <span className="shrink-0 whitespace-pre"> / {lane.items.length}</span>
              </h2>
              <ul data-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-[10px] pt-3 pb-2">
                {lane.items.map((item, n) => (
                  <li
                    key={item.id}
                    data-card={item.id}
                    data-title={item.name}
                    style={toneVars(tones.get(item.group)?.color)}
                    className={cn("group/card relative mb-[7px] rounded-[4px] bg-surface pt-[5px] pb-1 shadow-[0_2px_6px_rgb(0_0_0/0.18)] dark:shadow-(--elev-card)", drag.what?.ids[0] === item.id && "opacity-40")}
                  >
                    <div className="flex items-start ps-3 pe-1">
                      <button type="button" data-open={item.id} onClick={() => act.open(item.id)} onKeyDown={(event) => onKeyDown(event, at, n)} className={cn(base, "min-h-7 min-w-0 flex-1 justify-start py-1 text-start whitespace-normal after:absolute after:inset-0 max-md:min-h-10")}>
                        {item.name}
                      </button>
                      <span className="relative flex h-7 shrink-0 items-center px-1 text-ink-2">
                        <Bubble count={(item.updates ?? NONE).reduce((sum, update) => sum + 1 + (update.replies?.length ?? 0), 0)} />
                      </span>
                      {(can.create || can.remove) && (
                        <DropdownMenu>
                          <DropdownMenuTrigger data-still aria-label={`Options for ${item.name}`} className={cn(base, "relative size-7 hover:bg-hover max-md:size-10")}>
                            <Dots small />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
                            {can.create && (
                              <DropdownMenuItem onSelect={() => act.copy([item.id])}>
                                <CopyIcon play="none" />
                                Duplicate
                              </DropdownMenuItem>
                            )}
                            {can.remove && (
                              <DropdownMenuItem variant="destructive" onSelect={() => act.remove([item.id])}>
                                <TrashIcon play="none" />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    {fields.map((col) => (
                      <FieldRow key={col.id} item={item} col={col} />
                    ))}
                  </li>
                ))}
                {can.create && <NewCard onAdd={(name) => act.create({ name, values: lane.id ? { [by.id]: lane.id } : {} })} noun={noun} />}
              </ul>
            </section>
          ))}
        </div>
        {drag.ghost}
      </div>
      {gear && (
        <SettingsPanel onClose={() => setGear(false)}>
          <Setting label="Kanban column">
            <Choose label="Kanban column" value={by.id} choices={Object.fromEntries(statuses.map((col) => [col.id, col.name]))} onChange={(kanban) => setOptions({ ...options, kanban })} />
          </Setting>
          <Setting label="Card columns">
            <div className="flex flex-col">
              {cols.map((col) => (
                <Choice key={col.id} on={shown.includes(col.id)} onChange={() => setOptions({ ...options, card: shown.includes(col.id) ? shown.filter((id) => id !== col.id) : [...shown, col.id] })}>
                  <span className="flex-1 truncate">{col.name}</span>
                  <KindTile kind={col.kind} />
                </Choice>
              ))}
            </div>
          </Setting>
          {!!sort.length && !phone && <p className="mt-4 text-ink-2">Cards follow the sort of this view.</p>}
        </SettingsPanel>
      )}
    </div>
  )
}

function NewCard({ onAdd, noun }: { onAdd: (name: string) => void; noun: string }) {
  const [text, setText] = React.useState("")
  const add = () => {
    if (text.trim()) onAdd(text.trim())
    setText("")
  }
  return (
    <li>
      <input
        aria-label={`Add ${an(noun)}`}
        placeholder={`+ Add ${noun}`}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onBlur={add}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) add()
          if (event.key === "Escape") setText("")
        }}
        className="h-8 w-full rounded-[4px] border border-transparent bg-transparent px-3 focus-ring-inset placeholder:text-ink-2 hover:border-(--line-strong) focus:bg-field max-md:h-11 max-md:text-[16px]"
      />
    </li>
  )
}

/** A name and a box with the value, on a card and in the side panel. */
function FieldRow({ item, col, wide }: { item: RainbowItem; col: Col; wide?: boolean }) {
  const { act, can } = useDesk()
  const [typing, setTyping] = React.useState(false)
  const [back, setBack] = React.useState(false)
  const value = cell(item, col)
  const typed = col.kind === "number" || col.kind === "text"
  const words = wordsOf(value, col, null)
  const frame = cn("group/cell relative flex h-[34px] min-w-0 items-center justify-center overflow-hidden rounded-[2px] bg-fill max-md:h-10", wide ? "h-10 flex-1" : "w-[140px]")
  return (
    <div className={cn("flex items-center", wide ? "py-1" : "relative py-1 ps-2 pe-2")}>
      <span className={cn("flex min-w-0 items-center gap-1.5 pe-2", wide ? "w-[160px] shrink-0 max-md:w-[112px]" : "flex-1 text-ink-2")}>
        {KIND_ICONS[col.kind]}
        <span className="truncate">{col.name}</span>
      </span>
      {typing ? (
        <span className={frame}>
          <Field
            autoFocus
            label={`${col.name} of ${item.name}`}
            value={String(value ?? "")}
            inputMode={col.kind === "number" ? "decimal" : undefined}
            onDone={(text, key) => {
              setTyping(false)
              setBack(!!key)
              if (text === null) return
              const next = col.kind === "number" ? (text.trim() ? numberIn(text) : null) : text.trim() || null
              if (typeof next === "number" && !Number.isFinite(next)) toast(`"${text}" is not a number.`)
              else if (next !== value) act.set(item.id, col.id, next)
            }}
            className="absolute inset-0 h-auto text-center"
          />
        </span>
      ) : can.update ? (
        <button type="button" autoFocus={back} data-still aria-label={`${col.name} of ${item.name}: ${words || (value ? "set" : "empty")}`} onClick={(event) => (typed ? setTyping(true) : act.edit(item.id, col.id, event.currentTarget))} className={cn(frame, "focus-ring-inset hover:brightness-97")}>
          <Value item={item} col={col} bare />
        </button>
      ) : (
        <span className={frame}>
          <Value item={item} col={col} bare />
        </span>
      )}
    </div>
  )
}

/* The same rows, counted */

type Part = { key: string; name: string; count: number; color?: RainbowColor; ids: string[] }
type CountBy = "status" | "people" | "group"

function ChartView({ blocks }: { blocks: Block[] }) {
  const { cols, groups, people, today, noun } = useDesk()
  const [by, setBy] = React.useState<[CountBy, CountBy]>(["status", "people"])
  const [open, setOpen] = React.useState<{ chart: number; key: string; name: string } | null>(null)
  const items = blocks.flatMap((block) => block.items)
  const status = cols.find((col) => col.kind === "status")
  const owner = cols.find((col) => col.kind === "people")
  const date = cols.find((col) => col.kind === "date")
  const numbers = cols.filter((col) => col.kind === "number")
  const partsBy = (kind: CountBy): Part[] => {
    if (kind === "status") return status ? partsOf(items, status) : NONE
    if (kind === "group") return groups.map((group) => ({ key: group.id, name: group.name, color: group.color, ids: items.filter((item) => item.group === group.id).map((item) => item.id) })).flatMap((part) => (part.ids.length ? { ...part, count: part.ids.length } : NONE))
    if (!owner) return NONE
    return [...people, null].flatMap((one) => {
      const ids = items.filter((item) => {
        const who = (cell(item, owner) as string[] | null) ?? NONE
        return one ? who.includes(one.id) : !who.length
      })
      return ids.length ? { key: one?.id ?? "none", name: one?.name ?? "Unassigned", color: one?.color, count: ids.length, ids: ids.map((item) => item.id) } : NONE
    })
  }
  const charts = by.map(partsBy)
  const late = date ? items.filter((item) => typeof cell(item, date) === "string" && deadlineOf(item, cell(item, date) as string, cols, today) === "late") : NONE
  const done = status ? items.filter((item) => status.label.get(String(cell(item, status)))?.done) : NONE
  const listed = open && (open.chart === 2 ? late.map((item) => item.id) : (charts[open.chart].find((part) => part.key === open.key)?.ids ?? NONE))
  const from = React.useRef<HTMLElement | null>(null)
  const show = (next: typeof open) => {
    from.current = document.activeElement as HTMLElement | null
    setOpen(next)
  }
  const hide = () => {
    setOpen(null)
    from.current?.focus()
  }
  const pickBy = (n: 0 | 1) => (kind: CountBy) => {
    setOpen(null)
    setBy(n ? [by[0], kind] : [kind, by[1]])
  }
  return (
    <div className="flex min-h-0 flex-1 border-t border-line bg-fill">
      <div className="@container min-w-0 flex-1 overflow-y-auto px-8 py-5 max-md:px-3">
        <div className="mx-auto grid max-w-[1240px] grid-cols-4 gap-4">
          <Widget title="Share of each" className="col-span-2 @max-[860px]:col-span-4" by={by[0]} setBy={pickBy(0)}>
            <Pie parts={charts[0]} noun={noun} onOpen={(part) => show({ chart: 0, key: part.key, name: part.name })} />
          </Widget>
          <Widget title="How many" className="col-span-2 @max-[860px]:col-span-4" by={by[1]} setBy={pickBy(1)}>
            <Bars parts={charts[1]} noun={noun} onOpen={(part) => show({ chart: 1, key: part.key, name: part.name })} />
          </Widget>
          {numbers.slice(0, 2).map((col) => (
            <Widget key={col.id} title={col.name}>
              <Big text={numberText(totalOf(items.map((item) => cell(item, col)), "sum"), col)} under="in total" />
            </Widget>
          ))}
          {status && (
            <Widget title="Progress">
              <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
                <p className={cn(heading, "text-[40px] leading-10 max-md:text-[28px]")}>{items.length ? Math.round((done.length / items.length) * 100) : 0}%</p>
                <Stack parts={partsOf(items, status)} className="h-6 w-full rounded-[4px]" />
              </div>
            </Widget>
          )}
          {date && (
            <Widget title="Overdue">
              <button type="button" disabled={!late.length} onClick={() => show({ chart: 2, key: "late", name: "Overdue" })} className="size-full focus-ring-inset enabled:hover:bg-hover">
                <Big text={String(late.length)} under={late.length === 1 ? noun : `${noun}s`} />
              </button>
            </Widget>
          )}
        </div>
      </div>
      {open && listed && (
        <Behind key={`${open.chart}${open.key}`} name={open.name} items={items.filter((item) => listed.includes(item.id))} onClose={hide} />
      )}
    </div>
  )
}

function Widget({ title, by, setBy, className, children }: { title: string; by?: CountBy; setBy?: (by: CountBy) => void; className?: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className={cn("flex min-w-0 flex-col rounded-[8px] border border-line bg-page dark:bg-surface", by ? "h-[424px] max-md:h-auto" : "h-[199px] @max-[860px]:col-span-2 max-md:h-[168px]", className)}>
      <div className="flex h-[50px] shrink-0 items-center border-b border-line ps-5 pe-3">
        <h2 className={cn(heading, "truncate text-[18px] leading-6 max-md:text-[16px]")}>{title}</h2>
        {by && setBy && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`What "${title}" counts`} className={cn(plain, "ms-auto")}>
              By {{ status: "status", people: "person", group: "group" }[by]}
              <ChevronDownIcon size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-density="comfortable" className={cn(menu, "min-w-[140px]")}>
              <DropdownMenuRadioGroup value={by} onValueChange={(next) => setBy(next as CountBy)}>
                <DropdownMenuRadioItem value="status">Status</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="people">Person</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="group">Group</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}

function Big({ text, under }: { text: string; under: string }) {
  return (
    <span className="flex size-full flex-col items-center justify-center gap-1">
      <span className={cn(heading, "max-w-full truncate px-2 text-[40px] leading-[48px] max-md:text-[28px] max-md:leading-9")}>{text}</span>
      <span className="text-ink-2">{under}</span>
    </span>
  )
}

const paint = (part: Part) => (part.color ? toneOf(part.color).fill : "var(--blank)")

function Pie({ parts, noun, onOpen }: { parts: Part[]; noun: string; onOpen: (part: Part) => void }) {
  const all = parts.reduce((n, part) => n + part.count, 0)
  if (!all) return <p className="flex h-full items-center justify-center text-ink-2">Nothing to count yet.</p>
  const point = (share: number) => `${100 + 96 * Math.sin(share * 2 * Math.PI)} ${100 - 96 * Math.cos(share * 2 * Math.PI)}`
  const slices = parts.map((part, n) => {
    const before = parts.slice(0, n).reduce((sum, one) => sum + one.count, 0) / all
    return { part, before, after: before + part.count / all }
  })
  return (
    <div className="flex h-full items-center justify-center gap-8 px-6 py-4 max-md:flex-col max-md:gap-4">
      {/* The list beside it has the same parts as buttons, so the slices are for the mouse. */}
      <svg aria-hidden viewBox="0 0 200 200" className="size-[288px] shrink-0 max-md:size-[200px]">
        {slices.map(({ part, before, after }) =>
          part.count === all ? (
            <circle key={part.key} cx="100" cy="100" r="96" style={{ fill: paint(part) }} onClick={() => onOpen(part)} className="cursor-pointer" />
          ) : (
            <path key={part.key} d={`M100 100 L${point(before)} A96 96 0 ${after - before > 0.5 ? 1 : 0} 1 ${point(after)} Z`} style={{ fill: paint(part) }} onClick={() => onOpen(part)} className="cursor-pointer stroke-page stroke-1 transition-opacity duration-100 hover:opacity-85 dark:stroke-surface" />
          )
        )}
      </svg>
      <ul className="min-w-0">
        {parts.map((part) => (
          <li key={part.key}>
            <button type="button" aria-label={`${part.name}, ${count(part.count, noun)}`} onClick={() => onOpen(part)} className={cn(plain, "max-w-full justify-start")}>
              <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: paint(part) }} />
              <span className="truncate">{part.name}</span>
              <span className="shrink-0">{((part.count / all) * 100).toFixed(1)}%</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Bars({ parts, noun, onOpen }: { parts: Part[]; noun: string; onOpen: (part: Part) => void }) {
  const most = Math.max(1, ...parts.map((part) => part.count))
  const by = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((n) => most / n <= 5) ?? most
  const top = Math.ceil(most / by) * by
  if (!parts.length) return <p className="flex h-full items-center justify-center text-ink-2">Nothing to count yet.</p>
  return (
    <div className="flex h-full px-5 pt-8 pb-3 max-md:h-[300px] max-md:px-3">
      <div aria-hidden className="relative mb-9 w-6 shrink-0 text-[12px]">
        {Array.from({ length: top / by + 1 }, (_, n) => (
          <span key={n} className="absolute end-2 translate-y-1/2 leading-4" style={{ bottom: `${((n * by) / top) * 100}%` }}>
            {n * by}
          </span>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <div aria-hidden className="absolute inset-x-0 top-0 bottom-9">
          {Array.from({ length: top / by + 1 }, (_, n) => (
            <span key={n} className="absolute inset-x-0 h-px bg-(--line-soft)" style={{ bottom: `${((n * by) / top) * 100}%` }} />
          ))}
        </div>
        <ul className="relative flex h-full gap-2">
          {parts.map((part) => (
            <li key={part.key} className="min-w-0 flex-1">
              <button type="button" aria-label={`${part.name}, ${count(part.count, noun)}`} onClick={() => onOpen(part)} className="group/one flex size-full flex-col items-center rounded-[4px] focus-ring">
                <span className="flex w-full max-w-[78px] flex-1 flex-col justify-end">
                  <span className="relative w-full transition-[height] duration-250 motion-reduce:transition-none" style={{ height: `${(part.count / top) * 100}%` }}>
                    <span aria-hidden className="absolute inset-0 rounded-t-[4px] transition-[filter] group-hover/one:brightness-95" style={{ background: paint(part) }} />
                    <span className="absolute inset-x-0 bottom-full pb-1 text-center text-[12px] leading-4 font-bold">{part.count}</span>
                  </span>
                </span>
                <span className="h-9 w-full truncate pt-2 text-center text-[12px]">{part.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** The rows behind a part of a chart. Their label can be changed right there, and the chart follows. */
function Behind({ name, items, onClose }: { name: string; items: RainbowItem[]; onClose: () => void }) {
  const { cols, act, can, noun } = useDesk()
  const status = cols.find((col) => col.kind === "status")
  const head = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => head.current?.focus(), [])
  return (
    <aside
      aria-label={name}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.stopPropagation()
        onClose()
      }}
      className="flex w-[380px] shrink-0 animate-in flex-col border-s border-line bg-page duration-150 fade-in-0 slide-in-from-end-4 max-lg:absolute max-lg:inset-y-0 max-lg:end-0 max-lg:z-40 max-lg:shadow-(--elev-modal) max-md:w-full motion-reduce:[--tw-enter-translate-x:0]!"
    >
      <div className="flex items-start justify-between px-5 pt-4 pb-3">
        <div>
          <h2 ref={head} tabIndex={-1} className={cn(heading, "text-[18px] leading-6 outline-none")}>
            {name}
          </h2>
          <p className="text-ink-2">{count(items.length, noun)}</p>
        </div>
        <button type="button" aria-label="Close the list" onClick={onClose} className={cn(square, "-me-2")}>
          <XIcon size={16} />
        </button>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto border-t border-line">
        {items.map((item) => (
          <li key={item.id} className="flex h-10 items-center border-b border-line max-md:h-12">
            <button type="button" onClick={() => act.open(item.id)} className="h-full min-w-0 flex-1 truncate ps-5 pe-3 text-start focus-ring-inset hover:bg-hover">
              {item.name}
            </button>
            {status && (
              <button
                type="button"
                disabled={!can.update}
                aria-label={`${status.name} of ${item.name}: ${wordsOf(cell(item, status), status, null) || "empty"}`}
                onClick={(event) => act.edit(item.id, status.id, event.currentTarget)}
                className="group/cell h-full w-[132px] shrink-0 focus-ring-inset"
              >
                <Value item={item} col={status} />
              </button>
            )}
          </li>
        ))}
        {!items.length && <li className="px-5 py-6 text-ink-2">Nothing left here.</li>}
      </ul>
    </aside>
  )
}

/* One item, at the side */

type PanelTab = "updates" | "card" | "log"
type Talk = {
  onPost?: (text: string, to?: string) => Promise<boolean>
  onPostChange?: (id: string, changes: { text?: string; likes?: string[] }) => void
  onPostDelete?: (id: string) => void
  onNavigate?: (href: string) => void
  clock: number | null
}

function ItemPanel({ item, tab, leaving, onTab, onClose, ...talk }: Talk & { item: RainbowItem; tab: PanelTab; leaving?: boolean; onTab: (tab: PanelTab) => void; onClose: () => void }) {
  const { act, can, cols, groups, noun, me } = useDesk()
  const panel = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus({ preventScroll: true })
  }, [])
  const tabs: [PanelTab, string][] = [
    ["updates", item.updates?.length ? `Updates / ${item.updates.length}` : "Updates"],
    ["card", `${noun[0].toUpperCase()}${noun.slice(1)} card`],
    ["log", "Activity log"],
  ]
  return (
    <aside
      ref={panel}
      tabIndex={-1}
      aria-label={item.name}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return
        event.preventDefault()
        event.stopPropagation()
        onClose()
      }}
      className={cn(
        "absolute end-0 top-[51px] bottom-0 z-30 flex w-[700px] max-w-full flex-col bg-page shadow-(--elev-modal) outline-none max-md:inset-0 max-md:w-full",
        leaving
          ? "animate-out fill-mode-forwards duration-150 ease-[cubic-bezier(0.4,0,1,1)] slide-out-to-end motion-reduce:[--tw-exit-translate-x:0]!"
          : "animate-in duration-250 ease-[cubic-bezier(0,0,0.35,1)] slide-in-from-end motion-reduce:[--tw-enter-translate-x:0]!"
      )}
    >
      <div className="flex h-[45px] shrink-0 items-end ps-[14px]">
        <button type="button" aria-label="Close" onClick={onClose} className={cn(square, "text-ink-2")}>
          <XIcon size={18} />
        </button>
      </div>
      <div className="flex shrink-0 items-center ps-[22px] pe-[18px] max-md:ps-4 max-md:pe-2">
        <h2 className={cn(heading, "min-w-0 flex-1 text-[24px] leading-9 max-md:text-[20px]")}>
          <Rename value={item.name} label={`Name of the ${noun}`} onSave={can.update ? (name) => act.rename(item.id, name) : undefined} className="-mx-1 max-w-[calc(100%+8px)] px-1" />
        </h2>
        {(can.create || can.remove) && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`Options for this ${noun}`} className={cn(square, "ms-2")}>
              <Dots />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
              {can.create && (
                <DropdownMenuItem onSelect={() => act.copy([item.id])}>
                  <CopyIcon play="none" />
                  Duplicate
                </DropdownMenuItem>
              )}
              {can.remove && (
                <DropdownMenuItem variant="destructive" onSelect={() => act.remove([item.id])}>
                  <TrashIcon play="none" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <div
        role="tablist"
        aria-label={item.name}
        onKeyDown={(event) => {
          const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
          if (!by) return
          event.preventDefault()
          const next = (tabs.findIndex(([id]) => id === tab) + by + tabs.length) % tabs.length
          onTab(tabs[next][0])
          event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next].focus()
        }}
        className="mt-1 flex h-10 shrink-0 items-center border-b border-line ps-6 max-md:ps-3"
      >
        {tabs.map(([id, name], n) => (
          <React.Fragment key={id}>
            {n > 0 && <span aria-hidden className="h-[18px] w-px bg-line" />}
            <button type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="item-panel" tabIndex={tab === id ? 0 : -1} onClick={() => onTab(id)} className={cn(base, "h-10 gap-2 rounded-none border-b-2 border-transparent px-[15px] hover:bg-hover aria-selected:border-(--accent-ink) max-md:px-3")}>
              {n === 0 && <HomeIcon size={14} play="none" />}
              {name}
            </button>
          </React.Fragment>
        ))}
      </div>
      <div role="tabpanel" id="item-panel" aria-labelledby={`tab-${tab}`} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 max-md:px-3">
        {tab === "updates" && <Updates item={item} {...talk} />}
        {tab === "card" && (
          <>
            <div className="flex items-center py-1">
              <span className="flex w-[160px] shrink-0 items-center gap-1.5 max-md:w-[112px]">
                <RowsIcon play="none" />
                Group
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger disabled={!can.update} aria-label={`Group: ${groups.find((g) => g.id === item.group)?.name}`} className="flex h-10 min-w-0 flex-1 items-center justify-center gap-2 rounded-[2px] bg-fill focus-ring-inset hover:brightness-97">
                  <span aria-hidden className="size-3 rounded-full" style={{ background: toneOf(groups.find((g) => g.id === item.group)?.color).fill }} />
                  <span className="truncate">{groups.find((g) => g.id === item.group)?.name}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" data-density="comfortable" className={menu}>
                  <DropdownMenuRadioGroup value={item.group} onValueChange={(group) => act.move([item.id], group)}>
                    {groups.map((group) => (
                      <DropdownMenuRadioItem key={group.id} value={group.id}>
                        <span aria-hidden className="size-3 rounded-full" style={{ background: toneOf(group.color).fill }} />
                        {group.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div style={toneVars(groups.find((g) => g.id === item.group)?.color)}>
              {cols.map((col) => (
                <FieldRow key={col.id} item={item} col={col} wide />
              ))}
            </div>
          </>
        )}
        {tab === "log" && <Log lines={item.log ?? NONE} clock={talk.clock} />}
      </div>
      {!me && tab === "updates" && talk.onPost && <p className="px-5 pb-4 text-ink-2">Sign in to write an update.</p>}
    </aside>
  )
}

function Log({ lines, clock }: { lines: RainbowLog[]; clock: number | null }) {
  const { person, cols } = useDesk()
  if (!lines.length) return <p className="py-10 text-center text-ink-2">Nothing has changed here yet.</p>
  return (
    <ol>
      {[...lines].sort((a, b) => b.at.localeCompare(a.at)).map((line) => {
        const what = line.column === NAME ? "Name" : line.column === "group" ? "Group" : line.column ? (cols.find((col) => col.id === line.column)?.name ?? "A column") : "Created"
        return (
          <li key={line.id} className="flex min-h-11 items-center gap-3 border-b border-line py-1.5">
            <Tip label={whenText(line.at)}>
              <span className="flex w-12 shrink-0 items-center gap-1 text-ink-2">
                <ClockIcon size={13} play="none" />
                {agoText(line.at, clock)}
              </span>
            </Tip>
            <Face person={person(line.who)} size={26} />
            <span className="w-[104px] shrink-0 truncate font-medium max-md:w-[76px]">{what}</span>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              {line.column && (
                <>
                  <span className="max-w-[45%] truncate text-ink-2">{line.from || "empty"}</span>
                  <ArrowRightIcon size={12} play="none" className="shrink-0 text-ink-2 rtl:-scale-x-100" />
                </>
              )}
              <span className="min-w-0 truncate">{line.to || "empty"}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Updates({ item, ...talk }: Talk & { item: RainbowItem }) {
  const { me, noun } = useDesk()
  const [writing, setWriting] = React.useState(false)
  const updates = [...(item.updates ?? NONE)].sort((a, b) => b.at.localeCompare(a.at))
  return (
    <>
      {talk.onPost && me && (
        <Composer
          open={writing}
          setOpen={setWriting}
          label="Write an update"
          send="Update"
          onSend={(text) => talk.onPost!(text)}
        />
      )}
      {!updates.length && !writing && (
        <div className="flex flex-col items-center py-10 text-center">
          <svg aria-hidden viewBox="0 0 180 120" className="h-[120px] w-[180px]">
            <rect x="18" y="16" width="112" height="70" rx="12" className="fill-(--picked)" />
            <path d="M44 84v20l22-20Z" className="fill-(--picked)" />
            <rect x="34" y="34" width="64" height="8" rx="4" fill={TONES.blue.fill} />
            <rect x="34" y="52" width="44" height="8" rx="4" fill={TONES.orange.fill} />
            <circle cx="140" cy="76" r="26" fill={TONES.green.fill} />
            <path d="m129 76 8 8 15-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3 className={cn(heading, "mt-5 text-[24px] leading-[30px]")}>No updates yet</h3>
          <p className="mt-2 max-w-[360px] text-[16px] leading-6 text-ink-2">Say how this {noun} is going, ask a question, or mention somebody who should know.</p>
        </div>
      )}
      <ul className="mt-5 flex flex-col gap-5">
        {updates.map((update) => (
          <Update key={update.id} update={update} {...talk} />
        ))}
      </ul>
    </>
  )
}

function Update({ update, ...talk }: Talk & { update: RainbowUpdate }) {
  const { person, me } = useDesk()
  const [replying, setReplying] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const reply = React.useRef<HTMLTextAreaElement>(null)
  const likes = update.likes ?? NONE
  const liked = !!me && likes.includes(me.id)
  const like = (one: RainbowReply) => {
    const now = one.likes ?? NONE
    if (me) talk.onPostChange?.(one.id, { likes: now.includes(me.id) ? now.filter((id) => id !== me.id) : [...now, me.id] })
  }
  return (
    <li className="rounded-[8px] border border-line">
      <div className="flex items-center gap-3 px-4 pt-4">
        <Face person={person(update.who)} size={36} />
        <p className="min-w-0 flex-1 truncate text-[16px]">{person(update.who)?.name ?? "Somebody"}</p>
        <span className="flex shrink-0 items-center gap-1 text-ink-2">
          {update.edited && <span>Edited,</span>}
          <ClockIcon size={14} play="none" />
          {agoText(update.at, talk.clock)}
        </span>
        <OwnMenu one={update} {...talk} onEdit={() => setEditing(true)} />
      </div>
      <div className="px-4 pt-3 pb-4 text-[16px] leading-6">
        {editing ? (
          <Composer
            open
            setOpen={setEditing}
            text={update.text}
            label="Change the update"
            send="Save"
            onSend={async (text) => {
              talk.onPostChange?.(update.id, { text })
              return true
            }}
          />
        ) : (
          <Rich text={update.text} onNavigate={talk.onNavigate} />
        )}
      </div>
      {!!likes.length && (
        <p className="flex items-center gap-2 px-4 pb-3 text-ink-2">
          <Faces people={likes.map(person)} size={22} />
          {likes.length === 1 ? "Liked" : `${likes.length} likes`}
        </p>
      )}
      {(talk.onPostChange || talk.onPost) && me && (
        <div className="flex h-[42px] border-y border-line text-[16px] [&>*+*]:border-s [&>*+*]:border-line">
          {talk.onPostChange && (
            <button type="button" aria-pressed={liked} onClick={() => like(update)} className="flex flex-1 items-center justify-center gap-2 focus-ring-inset hover:bg-hover aria-pressed:text-(--accent-ink)">
              <ThumbsUpIcon variant={liked ? "solid" : "outline"} play="click" />
              Like
            </button>
          )}
          {talk.onPost && (
            <button
              type="button"
              onClick={() => {
                setReplying(true)
                reply.current?.focus()
              }}
              className="flex flex-1 items-center justify-center gap-2 focus-ring-inset hover:bg-hover"
            >
              <ReplyIcon />
              Reply
            </button>
          )}
        </div>
      )}
      {!!update.replies?.length && (
        <ul className="flex flex-col gap-4 px-4 pt-4">
          {update.replies.map((one) => (
            <li key={one.id} className="flex gap-2">
              <Face person={person(one.who)} size={36} />
              <div className="min-w-0">
                <div className="w-fit max-w-full rounded-[16px] bg-fill px-4 py-2.5">
                  <p className="text-(--accent-ink)">{person(one.who)?.name ?? "Somebody"}</p>
                  <Rich text={one.text} onNavigate={talk.onNavigate} />
                </div>
                <p className="mt-1 flex items-center gap-2.5 ps-1 text-ink-2">
                  <span className="flex items-center gap-1">
                    <ClockIcon size={13} play="none" />
                    {agoText(one.at, talk.clock)}
                  </span>
                  {talk.onPostChange && me && (
                    <button type="button" aria-label="Like this reply" aria-pressed={one.likes?.includes(me.id) ?? false} onClick={() => like(one)} className={cn(base, "h-6 gap-1 border-s border-line ps-2.5 hover:text-ink aria-pressed:text-(--accent-ink) max-md:h-10")}>
                      {one.likes?.length || null}
                      <ThumbsUpIcon size={14} variant={one.likes?.includes(me.id) ? "solid" : "outline"} play="click" />
                    </button>
                  )}
                  {talk.onPostDelete && one.who === me?.id && (
                    <button type="button" onClick={() => talk.onPostDelete!(one.id)} className={cn(base, "h-6 border-s border-line ps-2.5 hover:text-ink max-md:h-10")}>
                      Delete
                    </button>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {talk.onPost && me && (
        <div className="flex items-end gap-2 p-4">
          <Face person={me} size={36} />
          <ReplyField ref={reply} open={replying} setOpen={setReplying} onSend={(text) => talk.onPost!(text, update.id)} />
        </div>
      )}
    </li>
  )
}

function ReplyField({ ref, open, setOpen, onSend }: { ref: React.Ref<HTMLTextAreaElement>; open: boolean; setOpen: (open: boolean) => void; onSend: (text: string) => Promise<boolean> }) {
  const [text, setText] = React.useState("")
  async function send() {
    const words = text.trim()
    if (!words) return
    setText("")
    setOpen(false)
    if (!(await onSend(words))) setText((now) => (now.trim() ? `${words}\n\n${now}` : words))
  }
  return (
    <div className="flex min-w-0 flex-1 items-end gap-2">
      <textarea
        ref={ref}
        rows={1}
        aria-label="Write a reply"
        placeholder="Write a reply..."
        value={text}
        onFocus={() => setOpen(true)}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) void send()
        }}
        className="max-h-40 min-h-9 min-w-0 flex-1 resize-none rounded-[18px] border border-(--edge) bg-field px-4 py-[7px] focus-ring-inset [field-sizing:content] placeholder:text-ink-2 max-md:text-[16px]"
      />
      {(open || text) && (
        <button type="button" disabled={!text.trim()} onClick={() => void send()} className={cn(filledButton, "h-9")}>
          Reply
        </button>
      )}
    </div>
  )
}

function OwnMenu({ one, onPostChange, onPostDelete, onEdit }: Talk & { one: RainbowReply; onEdit: () => void }) {
  const { me } = useDesk()
  if (one.who !== me?.id || (!onPostChange && !onPostDelete)) return null
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Options for this update" className={square}>
        <Dots small />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="comfortable" className={menu} onCloseAutoFocus={backIfLost}>
        {onPostChange && (
          <DropdownMenuItem onSelect={() => setTimeout(onEdit)}>
            <PencilIcon play="none" />
            Edit
          </DropdownMenuItem>
        )}
        {onPostDelete && (
          <DropdownMenuItem variant="destructive" onSelect={() => onPostDelete(one.id)}>
            <TrashIcon play="none" />
            Delete
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const EMOJI = ["👍", "🎉", "🙌", "❤️", "😀", "😂", "🤔", "👀", "✅", "🔥", "🙏", "🚀"]

const STYLES = [
  { name: "Bold", icon: <BoldIcon play="none" />, mark: "**" },
  { name: "Italic", icon: <ItalicIcon play="none" />, mark: "*" },
  { name: "Strikethrough", icon: <StrikethroughIcon play="none" />, mark: "~~" },
  { name: "Bulleted list", icon: <ListIcon play="none" />, mark: "- " },
  { name: "Numbered list", icon: <ListOrderedIcon play="none" />, mark: "1. " },
]

/** The field for an update. Its text is a little markdown, which the buttons write for you. */
function Composer({ open, setOpen, text: before = "", label, send, onSend }: { open: boolean; setOpen: (open: boolean) => void; text?: string; label: string; send: string; onSend: (text: string) => Promise<boolean> }) {
  const { people } = useDesk()
  const [text, setText] = React.useState(before)
  /* Once it was open, the button in its place takes the focus back. */
  const [used, setUsed] = React.useState(false)
  const area = React.useRef<HTMLTextAreaElement>(null)
  const put = (next: string, from: number, to = from) => {
    setText(next)
    requestAnimationFrame(() => {
      area.current?.focus()
      area.current?.setSelectionRange(from, to)
    })
  }
  const wrap = (mark: string) => {
    const [a, b] = [area.current!.selectionStart, area.current!.selectionEnd]
    put(text.slice(0, a) + mark + text.slice(a, b) + mark + text.slice(b), a + mark.length, b + mark.length)
  }
  const lead = (mark: string) => {
    const [a, b] = [area.current!.selectionStart, area.current!.selectionEnd]
    const from = text.lastIndexOf("\n", a - 1) + 1
    const lines = text.slice(from, b).split("\n").map((line, n) => (mark === "- " ? mark : `${n + 1}. `) + line).join("\n")
    put(text.slice(0, from) + lines + text.slice(b), from + lines.length)
  }
  const insert = (words: string) => {
    const [a, b] = [area.current?.selectionStart ?? text.length, area.current?.selectionEnd ?? text.length]
    put(text.slice(0, a) + words + text.slice(b), a + words.length)
  }
  async function submit() {
    const words = text.trim()
    if (!words) return
    setText("")
    setOpen(false)
    if (await onSend(words)) return
    setText((now) => (now.trim() ? `${words}\n\n${now}` : words))
    setOpen(true)
  }
  if (!open)
    return (
      <button
        type="button"
        autoFocus={used}
        onClick={() => {
          setUsed(true)
          setOpen(true)
        }}
        className="flex h-10 w-full items-center rounded-[4px] border border-(--accent-ink) px-3 text-start text-ink-2 focus-ring"
      >
        Write an update...
      </button>
    )
  const tool = cn(square, "size-7 max-md:size-9")
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
        }
        if (!(event.metaKey || event.ctrlKey)) return
        if (event.key === "Enter") void submit()
        else if (event.key === "b") wrap("**")
        else if (event.key === "i") wrap("*")
        else return
        event.preventDefault()
      }}
    >
      <div className="overflow-hidden rounded-[8px] border border-(--edge) focus-within:border-(--focus)">
        <div role="toolbar" aria-label="Text style" className="flex h-10 items-center gap-1 border-b border-line px-2">
          {STYLES.map(({ name, icon, mark }) => (
            <button key={name} type="button" aria-label={name} title={name} onClick={() => (mark === "- " || mark === "1. " ? lead(mark) : wrap(mark))} className={tool}>
              {icon}
            </button>
          ))}
        </div>
        <textarea
          ref={area}
          autoFocus
          aria-label={label}
          placeholder={`${label}...`}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="block max-h-[320px] min-h-[104px] w-full resize-none bg-field px-4 py-3 text-[16px] leading-6 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 [field-sizing:content] placeholder:text-ink-2"
        />
      </div>
      <div className="mt-2 flex items-center gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger className={plain}>
            <SmileIcon />
            Emoji
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={cn(pop, "grid w-[216px] min-w-0 grid-cols-6 p-2")} onCloseAutoFocus={backIfLost}>
            {EMOJI.map((emoji) => (
              <DropdownMenuItem key={emoji} onSelect={() => insert(emoji)} className="justify-center rounded-[4px] px-0 text-[18px] max-md:h-10">
                {emoji}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger className={plain}>
            <AtSignIcon />
            Mention
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={cn(menu, "max-h-[280px] [&_[role^=menuitem]]:min-h-10")} onCloseAutoFocus={backIfLost}>
            {people.map((one) => (
              <DropdownMenuItem key={one.id} onSelect={() => insert(`@${one.name} `)}>
                <Face person={one} size={26} />
                {one.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <button type="button" onClick={() => setOpen(false)} className={cn(plain, "ms-auto")}>
          Cancel
        </button>
        <button type="submit" disabled={!text.trim()} className={filledButton}>
          {send}
        </button>
      </div>
    </form>
  )
}

/** Bold, italic, strikethrough, links and names. Nothing in it can become markup. */
function Rich({ text, onNavigate }: { text: string; onNavigate?: (href: string) => void }) {
  const { people } = useDesk()
  const names = people.map((one) => one.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
  const inline = (line: string): React.ReactNode[] => {
    const marks = new RegExp(`(\\*\\*[^*]+\\*\\*|\\*[^*\\s][^*]*\\*|~~[^~]+~~|\\[[^\\]]+\\]\\([^)\\s]+\\)|https?://[^\\s)]+${names && `|@(?:${names})`})`, "g")
    return line.split(marks).map((part, n) => {
      if (n % 2 === 0) return part
      if (part.startsWith("**")) return <b key={n}>{inline(part.slice(2, -2))}</b>
      if (part.startsWith("~~")) return <s key={n}>{inline(part.slice(2, -2))}</s>
      if (part.startsWith("*")) return <i key={n}>{inline(part.slice(1, -1))}</i>
      if (part.startsWith("@"))
        return (
          <span key={n} className="rounded-[4px] bg-(--picked) px-0.5 text-(--press) dark:text-(--accent-ink)">
            {part}
          </span>
        )
      const [, words, href] = part.match(/^\[([^\]]+)\]\((.+)\)$/) ?? [part, part, part]
      if (!/^(https?:|mailto:|tel:|\/|#)/i.test(href)) return words
      return (
        <a key={n} href={href} onClick={(event) => !/^https?:/i.test(href) && followLink(event, href, onNavigate)} {...(/^https?:/i.test(href) && { target: "_blank", rel: "noreferrer" })} className="rounded-[2px] text-(--accent-ink) underline underline-offset-2 focus-ring">
          {words}
        </a>
      )
    })
  }
  /* Lines of a list that stand together are one list. */
  const parts: { list?: "ul" | "ol"; lines: string[] }[] = []
  for (const line of text.split("\n")) {
    const list = /^[-*] /.test(line) ? "ul" : /^\d+\. /.test(line) ? "ol" : undefined
    const last = parts.at(-1)
    const words = list ? line.replace(/^([-*]|\d+\.) /, "") : line
    if (list && last?.list === list) last.lines.push(words)
    else parts.push({ list, lines: [words] })
  }
  return (
    <div className="break-words">
      {parts.map(({ list: List, lines }, n) =>
        List ? (
          <List key={n} className={cn("ps-5", List === "ul" ? "list-disc" : "list-decimal")}>
            {lines.map((line, at) => (
              <li key={at}>{inline(line)}</li>
            ))}
          </List>
        ) : (
          <p key={n} className="min-h-[1em]">
            {inline(lines[0])}
          </p>
        )
      )}
    </div>
  )
}

/* Before there is anything to show */

function Loading({ name }: { name: string }) {
  const bone = "animate-pulse rounded-[4px] bg-(--raised) motion-reduce:animate-none"
  return (
    <div role="status" aria-label="Loading the board" className="overflow-hidden ps-[41px] pt-6 max-md:ps-4">
      <h1 className="sr-only">{name}</h1>
      <div className={cn(bone, "h-8 w-[340px] max-w-full")} />
      <div className={cn(bone, "mt-2.5 h-4 w-[480px] max-w-full")} />
      <div className="mt-[15px] flex gap-3">
        {[96, 84, 84, 84].map((width, n) => (
          <div key={n} style={{ width }} className={cn(bone, "h-6")} />
        ))}
      </div>
      <div className="mt-2 me-8 h-px bg-line max-md:me-4" />
      <div className="mt-4 flex gap-4">
        {[104, 72, 72, 72, 56].map((width, n) => (
          <div key={n} style={{ width }} className={cn(bone, "h-8")} />
        ))}
      </div>
      {[5, 4].map((rows, n) => (
        <div key={n} className="mt-10">
          <div className={cn(bone, "ms-10 h-6 w-[160px] max-md:ms-0")} />
          <div className="mt-[9px] w-max min-w-full border-t border-line">
            {Array.from({ length: rows }, (_, row) => (
              <div key={row} className="flex h-9 border-b border-line">
                <span className="flex w-[399px] shrink-0 items-center gap-3 max-md:w-[178px]">
                <span className="h-full w-1.5 shrink-0 bg-(--raised)" />
                <span className={cn(bone, "ms-1 size-4 max-md:hidden")} />
                <span style={{ width: `${180 + ((row * 53) % 120)}px` }} className={cn(bone, "ms-1 h-4 max-md:max-w-[120px]")} />
                </span>
                <span className="flex h-full">
                  {[98, 140, 140, 140, 140].map((width, at) => (
                    <span key={at} style={{ width }} className="flex shrink-0 items-center justify-center">
                      <span className={cn(bone, at === 1 ? "size-full rounded-none" : at ? "h-4 w-20" : "size-[26px] rounded-full")} />
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Problem({ name, text, onRetry }: { name: string; text: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
      <h1 className="sr-only">{name}</h1>
      <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-(--picked) text-(--danger-ink)">
        <CloudAlertIcon size={30} play="mount" />
      </span>
      <h2 className={cn(heading, "mt-5 text-[24px] leading-[30px]")}>The board did not load</h2>
      <p className="mt-2 max-w-[400px] text-[16px] leading-6 text-ink-2">{text}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={cn(filledButton, "mt-5 h-10")}>
          Try again
        </button>
      )}
    </div>
  )
}

function Nothing({ title, text, look: looking, action }: { title: string; text: string; look?: boolean; action?: { label: string; run: () => void } }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 pb-16 text-center">
      <svg aria-hidden viewBox="0 0 220 130" className="h-[130px] w-[220px] shrink-0">
        {[TONES.blue.fill, TONES.purple.fill, TONES.pink.fill].map((color, n) => (
          <g key={color} transform={`translate(${n * 10} ${n * 40})`}>
            <rect x="10" y="8" width="180" height="28" rx="6" className="fill-fill stroke-line" />
            <rect x="10" y="8" width="8" height="28" rx="4" fill={color} />
            <rect x="28" y="18" width={62 - n * 10} height="8" rx="4" className="fill-(--raised)" />
            <rect x="120" y="8" width="42" height="28" fill={looking ? "var(--blank)" : [TONES.green.fill, TONES.orange.fill, TONES.red.fill][n]} />
          </g>
        ))}
        {looking && (
          <g fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-(--accent-ink)">
            <circle cx="150" cy="66" r="27" className="fill-page/60" />
            <path d="m170 86 20 20" />
          </g>
        )}
      </svg>
      <h2 className={cn(heading, "mt-6 text-[24px] leading-[30px]")}>{title}</h2>
      <p className="mt-2 max-w-[400px] text-[16px] leading-6 text-ink-2">{text}</p>
      {action && (
        <button type="button" onClick={action.run} className={cn(filledButton, "mt-5 h-10")}>
          {action.label}
        </button>
      )}
    </div>
  )
}

const KEYS: [string, string][] = [
  ["Arrow keys", "Move from cell to cell"],
  ["Enter", "Change the cell"],
  ["A letter or a number", "Type over the cell"],
  ["Space", "Open the row at the side"],
  ["Shift + Space", "Select the row"],
  ["Delete", "Empty the cell"],
  ["Ctrl or Cmd + C, V", "Copy a cell and paste it"],
  ["Alt + Shift + arrows", "Move the row, or the card"],
  ["Shift + F10", "Open the menu of the row or the column"],
  ["Ctrl or Cmd + Z", "Undo, with Shift to do it again"],
  ["/", "Search the board"],
  ["?", "This list"],
]
function KeysDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" className={cn(look, "gap-4 rounded-[8px] border-0 shadow-(--elev-modal) sm:max-w-[480px]")}>
        <DialogHeader>
          <DialogTitle className={cn(heading, "text-[24px] leading-[30px]")}>Keyboard shortcuts</DialogTitle>
          <DialogDescription className="sr-only">What the keys do on this board</DialogDescription>
        </DialogHeader>
        <dl className="text-[14px]">
          {KEYS.map(([keys, what]) => (
            <div key={keys} className="flex min-h-9 items-center justify-between gap-4 border-b border-line py-1 last:border-0">
              <dt className="order-2 text-end text-ink-2">{keys}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  )
}

/* Small parts */

type Props<K extends keyof RainbowProjectsScreenProps> = Pick<RainbowProjectsScreenProps, K>

function Tip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent className={cn(look, "rounded-[4px] bg-(--tip) px-3 py-2 text-[14px] leading-5 font-normal text-(--tip-ink) shadow-(--elev-pop)")}>{label}</TooltipContent>
    </Tooltip>
  )
}

function Follow({ href, onNavigate, children, ...props }: React.ComponentProps<"a"> & { href: string; onNavigate?: (href: string) => void }) {
  return (
    <a
      {...props}
      href={/^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : undefined}
      onClick={(event) => {
        props.onClick?.(event)
        followLink(event, href, onNavigate)
      }}
    >
      {children}
    </a>
  )
}

/** A field in the place of a text. Enter and leaving it keep what you typed, Escape does not. */
function Field({ value, label, fresh, onDone, className, ...props }: { value: string; label: string; /** Starts with a letter that was typed on the cell, so nothing is selected. */ fresh?: boolean; onDone: (text: string | null, key?: string) => void } & Omit<React.ComponentProps<"input">, "value">) {
  const [text, setText] = React.useState(value)
  const over = React.useRef(false)
  const end = (next: string | null, key?: string) => {
    if (over.current) return
    over.current = true
    onDone(next, key)
  }
  return (
    <input
      {...props}
      aria-label={label}
      value={text}
      onChange={(event) => setText(event.target.value)}
      onFocus={(event) => !fresh && event.target.select()}
      onBlur={() => end(text)}
      onContextMenu={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === "Enter" || event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          end(event.key === "Enter" ? text : null, event.key)
        }
      }}
      className={cn("rounded-[4px] border border-(--focus) bg-field px-2 text-[14px] text-ink focus-ring-inset max-md:text-[16px]", className)}
    />
  )
}

/** A text that turns into a field when you click it. */
function Rename({ value, label, onSave, className }: { value: string; label: string; onSave?: (text: string) => void; className?: string }) {
  const [on, setOn] = React.useState(false)
  /* Ended with a key, so the text takes the focus back. */
  const [back, setBack] = React.useState(false)
  if (!onSave) return <span className="block truncate">{value}</span>
  if (on)
    return (
      <Field
        autoFocus
        label={label}
        value={value}
        size={Math.max(4, value.length)}
        onDone={(text, key) => {
          setOn(false)
          setBack(!!key)
          if (text?.trim() && text.trim() !== value) onSave(text.trim())
        }}
        className={cn("-my-px block w-full text-[length:inherit] leading-[inherit] [font:inherit] max-md:text-[length:inherit]", className)}
      />
    )
  return (
    <button type="button" autoFocus={back} onClick={() => setOn(true)} className={cn("-my-px block truncate rounded-[4px] border border-transparent text-start focus-ring hover:border-(--line-strong)", className)}>
      {value}
    </button>
  )
}

function Tick({ on, mixed, label, onChange, ...props }: { on: boolean; mixed?: boolean; label: string; onChange: (event: React.MouseEvent) => void } & Omit<React.ComponentProps<"button">, "onChange">) {
  return (
    <button
      {...props}
      type="button"
      role="checkbox"
      aria-checked={mixed ? "mixed" : on}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "relative flex size-4 shrink-0 items-center justify-center rounded-[2px] border border-(--edge) bg-page focus-ring after:absolute after:-inset-2 hover:border-ink",
        (on || mixed) && "border-(--brand) bg-(--brand) text-(--brand-ink) hover:border-(--press) hover:bg-(--press)"
      )}
    >
      {mixed ? <MinusIcon size={12} strokeWidth={1.4} play="none" /> : on && <CheckIcon size={12} strokeWidth={1.4} play="none" className="animate-in zoom-in-50 duration-[70ms] motion-reduce:animate-none" />}
    </button>
  )
}

/** A row with a checkbox, in the popups and the settings. */
function Choice({ on, mixed, onChange, children }: { on: boolean; mixed?: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <button type="button" role="checkbox" aria-checked={mixed ? "mixed" : on} onClick={onChange} className={cn(base, "-mx-2 h-10 justify-start gap-2 px-2 text-start hover:bg-hover max-md:h-11")}>
      <span aria-hidden className={cn("flex size-4 shrink-0 items-center justify-center rounded-[2px] border border-(--edge)", (on || mixed) && "border-(--brand) bg-(--brand) text-(--brand-ink)")}>
        {mixed ? <MinusIcon size={12} strokeWidth={1.4} play="none" /> : on && <CheckIcon size={12} strokeWidth={1.4} play="none" />}
      </span>
      {children}
    </button>
  )
}

function Face({ person, size, className }: { person?: RainbowPerson; size: number; className?: string }) {
  if (!person) return <UserRing size={size} />
  return (
    <span role="img" aria-label={person.name} title={person.name} style={{ ...filled(person.color), width: size, height: size, fontSize: Math.round(size * 0.42) }} className={cn("inline-flex shrink-0 items-center justify-center rounded-full leading-none font-semibold", className)}>
      {initials(person.name)}
    </span>
  )
}

function Faces({ people, size }: { people: (RainbowPerson | undefined)[]; size: number }) {
  const some = people.length > 3 ? people.slice(0, 2) : people
  return (
    <span className="flex">
      {some.map((person, n) => (
        <Face key={person?.id ?? n} person={person} size={size} className={cn("ring-1 ring-page", n > 0 && "-ms-2")} />
      ))}
      {people.length > some.length && (
        <span title={people.slice(2).map((person) => person?.name).join(", ")} style={{ width: size, height: size }} className="-ms-2 inline-flex items-center justify-center rounded-full bg-(--raised) text-[12px] ring-1 ring-page">
          +{people.length - some.length}
        </span>
      )}
    </span>
  )
}

function UserRing({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 26 26" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={size > 20 ? 1.2 : 2.2} className="shrink-0">
      <circle cx="13" cy="13" r="11.6" />
      <circle cx="13" cy="10.4" r="4" />
      <path d="M5.4 21.4c1.2-3.3 4-5 7.6-5s6.4 1.7 7.6 5" />
    </svg>
  )
}

/** The updates of a row: a plus when there are none yet, a number when there are. */
function Bubble({ count: n }: { count: number }) {
  return (
    <span aria-hidden={n ? undefined : true} className={cn("relative flex", n > 0 && "text-(--accent-ink)")}>
      <svg aria-hidden viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 2.600a8.4 8.4 0 1 1-3.9 15.840L2.9 19.400l.95-4.130A8.4 8.4 0 0 1 11 2.600Z" />
        {!n && <path d="M11 7.800v6.400M7.8 11h6.4" />}
      </svg>
      {n > 0 && <span className="absolute -end-1 -bottom-0.5 min-w-[14px] rounded-full bg-(--brand) px-[3px] text-center text-[10px] leading-[14px] font-semibold text-(--brand-ink)">{n}</span>}
    </span>
  )
}

type Due = "done" | "late" | "now" | "later"
/** Where a date stands: done, too late, today, or still to come. */
function Deadline({ state }: { state: Due }) {
  if (state === "later")
    return (
      <svg aria-hidden viewBox="0 0 16 16" className="size-4 text-ink-2/60">
        <circle cx="8" cy="8" r="7.2" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={cn("size-4", { done: "text-(--ok)", late: "text-(--late)", now: "text-ink" }[state])}>
      <circle cx="8" cy="8" r={state === "now" ? 7.2 : 8} fill={state === "now" ? "none" : "currentColor"} stroke={state === "now" ? "currentColor" : "none"} strokeWidth="1" />
      {state === "now" && <path d="M8 2.500a5.5 5.5 0 1 1-5.5 5.500H8Z" fill="currentColor" />}
      {state === "done" && <path d="m4.8 8.3 2.2 2.2 4.3-4.7" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-page" />}
      {state === "late" && <path d="M8 4.200v4.600M8 11.500v.1" fill="none" strokeWidth="1.7" strokeLinecap="round" className="stroke-page" />}
    </svg>
  )
}

function Dots({ small }: { small?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn("fill-current", small ? "size-4" : "size-5")}>
      {[4, 10, 16].map((x) => (
        <circle key={x} cx={x} cy="10" r="1.6" />
      ))}
    </svg>
  )
}

const KIND_ICONS: Record<RainbowKind, React.ReactNode> = {
  people: <UserIcon play="none" className="shrink-0" />,
  status: <RowsIcon play="none" className="shrink-0" />,
  date: <CalendarIcon play="none" className="shrink-0" />,
  timeline: <SlidersIcon play="none" className="shrink-0" />,
  number: <HashIcon play="none" className="shrink-0" />,
  text: <TypeIcon play="none" className="shrink-0" />,
  check: <CheckIcon play="none" className="shrink-0" />,
}
const KIND_COLORS: Record<RainbowKind, RainbowColor> = { people: "sky", status: "green", date: "green", timeline: "purple", number: "yellow", text: "yellow", check: "orange" }
function KindTile({ kind, name }: { kind: RainbowKind; /** The name column looks like a text. */ name?: boolean }) {
  return (
    <span aria-hidden style={filled(KIND_COLORS[kind])} className="flex size-6 shrink-0 items-center justify-center rounded-[4px] [&_svg]:size-3.5! [&_svg]:text-current!">
      {KIND_ICONS[name ? "text" : kind]}
    </span>
  )
}

/* Dragging */

const SELECT = ["user-select", "-webkit-user-select"]

/**
 * Drags anything in `box`: it asks what was picked, where it is over, and
 * what to do when it is let go. A touch waits a moment first, so a finger can
 * still scroll. Near an edge the box scrolls by itself.
 */
function useDrag<What, Where>({
  box,
  touch: withTouch = false,
  ...own
}: {
  box: React.RefObject<HTMLElement | null>
  touch?: boolean
  pick: (el: Element) => What | null
  over: (what: What, el: Element | null, x: number, y: number) => Where | null
  drop: (what: What, over: Where) => void
  ghost: (what: What) => React.ReactNode
}) {
  const [state, setState] = React.useState<{ what: What; over: Where | null } | null>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const at = React.useRef({ x: 0, y: 0 })
  const moved = React.useRef(false)
  const stop = React.useRef<(() => void) | null>(null)
  const latest = React.useRef(own)
  const place = () => ghost.current?.style.setProperty("translate", `${at.current.x + 10}px ${at.current.y - 16}px`)
  React.useLayoutEffect(() => {
    latest.current = own
    place()
  })
  React.useEffect(() => () => stop.current?.(), [])

  function onPointerDown(event: React.PointerEvent) {
    moved.current = false
    const touch = event.pointerType !== "mouse"
    if (event.button || event.ctrlKey || (touch && !withTouch)) return
    const what = own.pick(event.target as Element)
    if (!what) return
    const { clientX: x, clientY: y, pointerId } = event
    let [armed, live, frame] = [!touch, false, 0]
    let over: Where | null = null
    const hold = touch ? setTimeout(() => (armed = true), 280) : undefined
    const quit = new AbortController()
    const options = { signal: quit.signal }
    const end = (drop: boolean) => {
      clearTimeout(hold)
      cancelAnimationFrame(frame)
      quit.abort()
      stop.current = null
      document.documentElement.style.removeProperty("cursor")
      for (const name of SELECT) document.documentElement.style.removeProperty(name)
      if (!live) return
      setState(null)
      if (drop && over) latest.current.drop(what, over)
    }
    const read = () => {
      const next = latest.current.over(what, document.elementFromPoint(at.current.x, at.current.y), at.current.x, at.current.y)
      if (JSON.stringify(next) === JSON.stringify(over)) return
      over = next
      setState({ what, over })
    }
    const roll = () => {
      frame = requestAnimationFrame(roll)
      const under = document.elementFromPoint(at.current.x, at.current.y)
      for (const el of new Set([box.current, under?.closest("[data-scroll]")])) {
        if (!el) continue
        const r = el.getBoundingClientRect()
        const pull = (p: number, low: number, high: number) => (p < low + 48 ? p - low - 48 : p > high - 48 ? p - high + 48 : 0) / 5
        const [left, top] = [el.scrollLeft, el.scrollTop]
        el.scrollBy(pull(at.current.x, r.left, r.right), pull(at.current.y, r.top, r.bottom))
        if (left !== el.scrollLeft || top !== el.scrollTop) read()
      }
    }
    window.addEventListener(
      "pointermove",
      (move) => {
        if (move.pointerId !== pointerId) return
        at.current = { x: move.clientX, y: move.clientY }
        if (!live) {
          if (Math.hypot(move.clientX - x, move.clientY - y) < 5) return
          if (!armed) return end(false)
          live = moved.current = true
          document.documentElement.style.cursor = "grabbing"
          for (const name of SELECT) document.documentElement.style.setProperty(name, "none")
          getSelection()?.removeAllRanges()
          setState({ what, over: null })
          frame = requestAnimationFrame(roll)
        }
        place()
        read()
      },
      options
    )
    window.addEventListener("pointerup", (up) => up.pointerId === pointerId && end(true), options)
    window.addEventListener("pointercancel", (off) => off.pointerId === pointerId && end(false), options)
    window.addEventListener("blur", () => end(false), options)
    window.addEventListener("touchmove", (move) => armed && move.cancelable && move.preventDefault(), { ...options, passive: false })
    window.addEventListener(
      "keydown",
      (key) => {
        if (key.key !== "Escape" || !live) return
        key.preventDefault()
        key.stopPropagation()
        end(false)
      },
      { ...options, capture: true }
    )
    stop.current = () => end(false)
  }
  return {
    what: state?.what ?? null,
    over: state?.over ?? null,
    onPointerDown,
    /* The click that ends a drag opens nothing. */
    onClickCapture: (event: React.MouseEvent) => {
      if (!moved.current) return
      moved.current = false
      event.stopPropagation()
      event.preventDefault()
    },
    ghost: state && (
      <div ref={ghost} aria-hidden dir="ltr" className="pointer-events-none fixed start-0 top-0 z-50">
        {own.ghost(state.what)}
      </div>
    ),
  }
}

/* Helpers */

/** The same functions on every render, that run the newest ones. The rows keep them, so a change draws one row and not all. */
function useStable<T extends object>(handlers: T): T {
  const latest = React.useRef(handlers)
  React.useLayoutEffect(() => {
    latest.current = handlers
  })
  const names = Object.keys(handlers).join()
  return React.useMemo(() => {
    const call =
      (name: string) =>
      (...args: never[]) =>
        (latest.current as Record<string, (...args: never[]) => unknown>)[name](...args)
    return Object.fromEntries(names.split(",").map((name) => [name, call(name)])) as T
  }, [names])
}

function useMedia(query: string) {
  const watch = React.useCallback(
    (tell: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", tell)
      return () => media.removeEventListener("change", tell)
    },
    [query]
  )
  return React.useSyncExternalStore(
    watch,
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** The clock of the browser, once a minute. The server has none, so nothing depends on it there. */
function useClock(now?: string) {
  const [clock, setClock] = React.useState<number | null>(null)
  React.useEffect(() => {
    if (now) return
    const tick = () => setClock(Date.now())
    const first = setTimeout(tick)
    const each = setInterval(tick, 60000)
    return () => {
      clearTimeout(first)
      clearInterval(each)
    }
  }, [now])
  return now ? Date.parse(now) : clock
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`
const an = (word: string) => `${/^[aeiou]/i.test(word) ? "an" : "a"} ${word}`
const spaced = (color: string) => color.replace("-", " ")
const cssName = (id: string) => id.replace(/[^\w-]/g, "_")
const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order
const cell = (item: RainbowItem, col: Col): RainbowValue => item.values[col.id] ?? item.values[col.key] ?? null
const settingsOf = ({ filters = EMPTY, people = NONE, sort = NONE, hidden = NONE }: RainbowView): Settings => ({ filters, people, sort, hidden })
const unitOf = (zoom: number) => UNITS.find((unit) => unit.zoom <= zoom)!

function swap<T>(list: T[], a: number, b: number) {
  const next = [...list]
  ;[next[a], next[b]] = [next[b], next[a]]
  return next
}
/** An order between the one before `before` and `before` itself. Null is the end. */
function orderAt(list: { id: string; order: number }[], id: string, before: string | null) {
  const others = list.filter((one) => one.id !== id)
  const at = before ? others.findIndex((one) => one.id === before) : -1
  if (at < 0) return (others.at(-1)?.order ?? 0) + 1
  return at ? (others[at - 1].order + others[at].order) / 2 : others[0].order - 1
}

const merged = (item: RainbowItem, { values, ...rest }: RainbowChanges, log: RainbowLog[]): RainbowItem => ({
  ...item,
  ...rest,
  ...(values && { values: { ...item.values, ...values } }),
  log: [...(item.log ?? NONE), ...log],
})
const inverse = (item: RainbowItem, changes: RainbowChanges): RainbowChanges => ({
  ...(changes.name !== undefined && { name: item.name }),
  ...(changes.group !== undefined && { group: item.group }),
  ...(changes.order !== undefined && { order: item.order }),
  ...(changes.values && { values: Object.fromEntries(Object.keys(changes.values).map((id) => [id, item.values[id] ?? null])) }),
})
/** What a change writes in the activity log. */
function linesFor(changes: RainbowChanges, item: RainbowItem | undefined, { cols, names, groups, me, at }: { cols: Col[]; names: Map<string, RainbowPerson>; groups: RainbowGroup[]; me?: string; at: string }): RainbowLog[] {
  if (!item) return []
  const line = (column: string, from?: string, to?: string) => ({ id: newId("log"), who: me, at, column, from, to })
  const group = (id?: string) => groups.find((one) => one.id === id)?.name
  return [
    ...(changes.name !== undefined ? [line(NAME, item.name, changes.name)] : NONE),
    ...(changes.group !== undefined ? [line("group", group(item.group), group(changes.group))] : NONE),
    ...Object.entries(changes.values ?? EMPTY).flatMap(([id, value]) => {
      const col = cols.find((one) => one.id === id)
      return col ? [line(id, wordsOf(cell(item, col), col, names, dayOf(at.slice(0, 10))), wordsOf(value as RainbowValue, col, names, dayOf(at.slice(0, 10))))] : NONE
    }),
  ]
}

/* Days are whole numbers, so nothing here depends on a time zone. */
const DAY = 864e5
const dayOf = (iso: string) => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / DAY)
const isoOf = (day: number) => new Date(day * DAY).toISOString().slice(0, 10)
const weekday = (day: number) => new Date(day * DAY).getUTCDay()
/** The same day on the calendar of the browser. */
const dateOf = (day?: number) => {
  if (day === undefined) return undefined
  const date = new Date(day * DAY)
  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}
const inUtc = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options })
  return (day: number) => format.format(day * DAY)
}
const [shortDay, longDay, monthOf, monthYear, dayName] = [
  inUtc({ month: "short", day: "numeric" }),
  inUtc({ month: "short", day: "numeric", year: "numeric" }),
  inUtc({ month: "long" }),
  inUtc({ month: "long", year: "numeric" }),
  inUtc({ weekday: "short" }),
]
const yearOf = (day: number) => new Date(day * DAY).getUTCFullYear()
/** With its year only when it is far from now. */
const dayText = (day: number, today: number | null) => (today === null || Math.abs(day - today) < 200 ? shortDay(day) : longDay(day))
function rangeText(from: number, to: number, today: number | null) {
  if (from === to) return dayText(from, today)
  const same = isoOf(from).slice(0, 7) === isoOf(to).slice(0, 7)
  return `${shortDay(from)} - ${same ? new Date(to * DAY).getUTCDate() : dayText(to, today)}`
}
const whenText = (at: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(at))
function agoText(at: string, clock: number | null) {
  if (clock === null) return ""
  const minutes = Math.floor((clock - Date.parse(at)) / 60000)
  if (minutes < 1) return "now"
  if (minutes < 60) return `${minutes}m`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h`
  return `${Math.floor(minutes / 1440)}d`
}
const spanOf = (value: RainbowValue): [number, number] | null => (value && typeof value === "object" && !Array.isArray(value) ? [dayOf(value.from), dayOf(value.to)] : null)

/** The weeks, months or years between two days, with the words for their heads. */
function periods(unit: string, first: number, last: number) {
  const list: { from: number; to: number; name: string }[] = []
  let day = first
  while (day <= last) {
    const date = new Date(day * DAY)
    const [year, month] = [date.getUTCFullYear(), date.getUTCMonth()]
    let [end, name] = [day, `${dayName(day)} ${date.getUTCDate()}`]
    if (unit === "Weeks") {
      end = day + ((7 - date.getUTCDay()) % 7)
      const thursday = end - 3
      const week = 1 + Math.floor((thursday - Math.round(Date.UTC(yearOf(thursday), 0, 1) / DAY)) / 7)
      name = `W${week} ${rangeText(end - 6, end, end)}`
    }
    if (unit === "Months" || unit === "MonthYear") {
      end = Math.round(Date.UTC(year, month + 1, 0) / DAY)
      name = unit === "Months" ? monthOf(day) : monthYear(day)
    }
    if (unit === "Quarters") {
      end = Math.round(Date.UTC(year, (Math.floor(month / 3) + 1) * 3, 0) / DAY)
      name = `Q${Math.floor(month / 3) + 1}`
    }
    if (unit === "Years") {
      end = Math.round(Date.UTC(year, 12, 0) / DAY)
      name = String(year)
    }
    list.push({ from: day, to: Math.min(end, last), name })
    day = end + 1
  }
  return list
}

const numberIn = (text: string) => (/\d/.test(text) ? Number(text.replace(/[^\d.-]/g, "")) : NaN)
const plainNumber = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })
const numberText = (n: number, col: Col) => (col.unit ? (col.unit.after ? `${plainNumber.format(n)}${col.unit.text}` : `${col.unit.text}${plainNumber.format(n)}`) : plainNumber.format(n))
function totalOf(values: RainbowValue[], kind: RainbowSummary) {
  const numbers = values.filter((value) => typeof value === "number")
  const sum = numbers.reduce((a, b) => a + b, 0)
  if (kind === "count") return numbers.length
  if (kind === "average") return numbers.length ? sum / numbers.length : 0
  if (kind === "min") return numbers.length ? Math.min(...numbers) : 0
  if (kind === "max") return numbers.length ? Math.max(...numbers) : 0
  return sum
}

/** A value in words, for the log, a copy, a search and a spreadsheet. A day far from `today` has its year, and in a file every day is written in full. */
function wordsOf(value: RainbowValue, col: Col, names: Map<string, RainbowPerson> | null, today: number | null | "file" = null): string {
  if (value === null || value === undefined) return ""
  if (typeof value === "boolean") return value ? "Yes" : ""
  if (typeof value === "number") return numberText(value, col)
  if (Array.isArray(value)) return value.map((id) => names?.get(id)?.name ?? (names ? "" : id)).join(", ")
  if (typeof value === "object") return today === "file" ? `${isoOf(dayOf(value.from))} to ${isoOf(dayOf(value.to))}` : rangeText(dayOf(value.from), dayOf(value.to), today)
  if (col.kind === "status") return col.label.get(value)?.name ?? ""
  return col.kind !== "date" ? value : today === "file" ? isoOf(dayOf(value)) : dayText(dayOf(value), today)
}
const textOf = (item: RainbowItem, cols: Col[], names: Map<string, RainbowPerson>) => [item.name, ...cols.map((col) => wordsOf(cell(item, col), col, names))].join("\n").toLowerCase()

/** A date is done when the first status of the row is a label that means done. */
function deadlineOf(item: RainbowItem, day: string, cols: Col[], today: number | null): Due | null {
  const status = cols.find((col) => col.kind === "status" && col.labels?.some((label) => label.done))
  if (!status) return null
  if (status.label.get(String(cell(item, status)))?.done) return "done"
  if (today === null) return "later"
  const left = dayOf(day) - today
  return left < 0 ? "late" : left ? "later" : "now"
}

/** The parts of the bar under a status column, in the order of its labels. */
function partsOf(items: RainbowItem[], col: Col): Part[] {
  return [...(col.labels ?? NONE), null].flatMap((label) => {
    const ids = items.filter((item) => (label ? cell(item, col) === label.id : !col.label.has(String(cell(item, col))))).map((item) => item.id)
    return ids.length ? { key: label?.id ?? "blank", name: label?.name ?? "Blank", color: label?.color, count: ids.length, ids } : NONE
  })
}

const DATE_KEYS: Record<string, string> = { late: "Overdue", done: "Done", now: "Today", tomorrow: "Tomorrow", week: "This week", next: "Next week", later: "Later", blank: "Blank" }
const SPAN_KEYS: Record<string, string> = { past: "Over", now: "Going on now", ahead: "Still to come", blank: "Blank" }
/** The chips of the filter that an item falls under, for one column. */
function keysIn(item: RainbowItem, column: string, { cols, today }: { cols: Col[]; today: number | null }): string[] {
  if (column === "group") return [item.group]
  const col = cols.find((one) => one.id === column)
  if (!col) return []
  const value = cell(item, col)
  if (col.kind === "check") return [value ? "on" : "off"]
  if (value === null || (Array.isArray(value) && !value.length)) return ["blank"]
  if (Array.isArray(value)) return value
  const span = spanOf(value)
  if (span) return today === null ? [] : [span[1] < today ? "past" : span[0] > today ? "ahead" : "now"]
  if (col.kind === "text") return ["filled"]
  if (col.kind !== "date") return [col.kind === "status" && !col.label.has(String(value)) ? "blank" : String(value)]
  if (today === null) return []
  const [day, first] = [dayOf(String(value)), today - ((weekday(today) + 6) % 7)]
  const week = Math.floor((day - first) / 7)
  const state = deadlineOf(item, String(value), cols, today)
  return [...(state === "late" || state === "done" ? [state] : NONE), ...(day === today ? ["now"] : NONE), ...(day === today + 1 ? ["tomorrow"] : NONE), ...(week === 0 ? ["week"] : week === 1 ? ["next"] : week > 1 ? ["later"] : NONE)]
}
type Chip = { key: string; label: string; count: number; color?: RainbowColor; /** The id of a person. Empty for nobody. */ person?: string }
function chipsFor(items: RainbowItem[], cols: Col[], groups: RainbowGroup[], today: number | null) {
  const chips = (column: string, list: Omit<Chip, "count">[], always = true) => {
    const all = items.flatMap((item) => keysIn(item, column, { cols, today }))
    return list.map((chip) => ({ ...chip, count: all.filter((key) => key === chip.key).length })).filter((chip) => always || chip.count)
  }
  const named = (keys: Record<string, string>) => Object.entries(keys).map(([key, label]) => ({ key, label }))
  const blank = { key: "blank", label: "Blank" }
  return [
    { id: "group", name: "Group", chips: chips("group", groups.map((group) => ({ key: group.id, label: group.name, color: group.color }))) },
    ...cols.map((col) => {
      const used = [...new Set(items.flatMap((item) => keysIn(item, col.id, { cols, today })))].filter((key) => key !== "blank")
      const lists: Record<RainbowKind, () => Chip[]> = {
        status: () => chips(col.id, [...(col.labels ?? NONE).map((label) => ({ key: label.id, label: label.name, color: label.color })), blank]),
        people: () => chips(col.id, [...used.map((id) => ({ key: id, label: "", person: id })), { key: "blank", label: "Unassigned", person: "" }]),
        date: () => chips(col.id, named(DATE_KEYS)),
        timeline: () => chips(col.id, named(SPAN_KEYS)),
        number: () => chips(col.id, [...used.sort((a, b) => +a - +b).slice(0, 12).map((key) => ({ key, label: numberText(+key, col) })), blank], false),
        text: () => chips(col.id, named({ filled: "Filled in", blank: "Blank" })),
        check: () => chips(col.id, named({ on: "Checked", off: "Not checked" })),
      }
      return { id: col.id, name: col.name, chips: lists[col.kind]() }
    }),
  ]
}

/** Sorts rows by one or more columns. Empty cells come last, whichever way it goes. */
function sorter(sort: RainbowSort[], cols: Col[], names: Map<string, RainbowPerson>) {
  if (!sort.length) return null
  const keyOf = (item: RainbowItem, column: string): string | number | null => {
    if (column === NAME) return item.name.toLowerCase()
    const col = cols.find((one) => one.id === column)
    const value = col ? cell(item, col) : null
    if (!col || value === null) return null
    if (col.kind === "status") return col.labels?.findIndex((label) => label.id === value) ?? null
    if (typeof value === "number") return value
    if (col.kind === "check") return value ? 0 : 1
    return spanOf(value)?.[0] ?? (col.kind === "date" ? String(value) : wordsOf(value, col, names).toLowerCase() || null)
  }
  return (a: RainbowItem, b: RainbowItem) => {
    for (const { column, down } of sort) {
      const [x, y] = [keyOf(a, column), keyOf(b, column)]
      if (x === y) continue
      if (x === null) return 1
      if (y === null) return -1
      const by = typeof x === "string" ? x.localeCompare(String(y), "en", { numeric: true }) : x - Number(y)
      if (by) return down ? -by : by
    }
    return a.order - b.order
  }
}

/** Hands a list of rows to the browser as a file a spreadsheet opens. */
function saveFile(name: string, rows: string[][]) {
  /* A cell that starts like a formula gets a quote in front, so opening the file runs nothing. */
  const safe = (text: string) => `"${(/^[=+\-@\t]/.test(text) && !/^-?[\d.,]+$/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`
  const url = URL.createObjectURL(new Blob([`\ufeff${rows.map((row) => row.map(safe).join(",")).join("\r\n")}`], { type: "text/csv" }))
  const link = Object.assign(document.createElement("a"), { href: url, download: name })
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export {
  RainbowProjectsScreen,
  type RainbowChanges,
  type RainbowColor,
  type RainbowColumn,
  type RainbowGroup,
  type RainbowItem,
  type RainbowKind,
  type RainbowLabel,
  type RainbowLink,
  type RainbowLog,
  type RainbowPerson,
  type RainbowProjectsScreenProps,
  type RainbowReply,
  type RainbowSort,
  type RainbowStart,
  type RainbowSummary,
  type RainbowUpdate,
  type RainbowValue,
  type RainbowView,
}
