"use client"

import * as React from "react"
import "@fontsource-variable/inter"

import { attempt, followLink, formatDate, initials, localDay, newId } from "@/lib/block-utils"
import { addItem, dropItems, patchItems, restoreItems, useSavedList, type Answer, type Created, type Restored } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArchiveIcon } from "@/components/icons/archive"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BellIcon } from "@/components/icons/bell"
import { BellOffIcon } from "@/components/icons/bell-off"
import { BoxIcon } from "@/components/icons/box"
import { CheckIcon } from "@/components/icons/check"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { FilterIcon } from "@/components/icons/filter"
import { GitBranchIcon } from "@/components/icons/git-branch"
import { GridIcon } from "@/components/icons/grid"
import { InboxIcon } from "@/components/icons/inbox"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { LocateIcon } from "@/components/icons/locate"
import { LogOutIcon } from "@/components/icons/log-out"
import { MenuIcon } from "@/components/icons/menu"
import { MessageIcon } from "@/components/icons/message"
import { MoreIcon } from "@/components/icons/more"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { SearchIcon } from "@/components/icons/search"
import { SlidersIcon } from "@/components/icons/sliders"
import { SmileIcon } from "@/components/icons/smile"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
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
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A place to work through issues: a dense list grouped by status, a board of
 * the same issues, the page of one issue and an inbox. Every property changes
 * right in the list, with the mouse or with one key.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, light and dark. Change the colours here.
 * --head is the bar above a group, --point a row under the pointer, --picked a
 * selected row. --todo to --stopped are the marks of a status, --hot is urgent
 * and due soon, --late is overdue.
 */
const look = [
  "[font-family:'Inter_Variable',-apple-system,system-ui,'Segoe_UI',Roboto,sans-serif]",
  "[--page:#fdfdfd] [--canvas:#f3f3f3] [--surface:#ffffff] [--field:#ffffff] [--fill:#efefef] [--hover:#f0f0f0] [--raised:#e5e5e5]",
  "[--line:#ececec] [--line-soft:#f0f0f0] [--line-strong:#dfdfdf] [--line-field:#dfdfdf] [--radius:10px] [--card-radius:18px] [--edge:#8c8c90] [--switch-off:#8e8e93]",
  "[--ink:#1b1b1c] [--ink-2:#5b5b5d] [--ink-3:#6a6a6d] [--danger:#eb5757] [--danger-ink:#c4262c] [--danger-fill:#c9343a]",
  "[--brand:#5e6ad2] [--brand-ink:#ffffff] [--focus:#5e6ad2] [--press:#525dc4]",
  "[--elev-raised:0_0_0_1px_rgb(0_0_0/0.07),0_1px_2px_rgb(0_0_0/0.07)] [--elev-card:0_0_0_1px_rgb(0_0_0/0.055),0_1px_2px_rgb(0_0_0/0.05)]",
  "[--elev-pop:0_0_0_1px_rgb(0_0_0/0.06),0_4px_10px_rgb(0_0_0/0.05),0_12px_32px_rgb(0_0_0/0.12)] [--overlay:rgb(0_0_0/0.24)]",
  "[--head:#f5f5f5] [--point:#f5f5f6] [--picked:#eceefa] [--column:#f8f8fa] [--chip:#ececec]",
  "[--todo:#929296] [--started:#eab308] [--review:#26a544] [--done:#5e6ad2] [--stopped:#83868f] [--hot:#e8590c] [--late:#dc3d43] [--mark-ink:#ffffff]",
  "dark:[--page:#0f0f0f] dark:[--canvas:#070707] dark:[--surface:#171718] dark:[--field:#1c1c1d] dark:[--fill:#222124] dark:[--hover:#262628] dark:[--raised:#1a1a1a]",
  "dark:[--line:#1f1f20] dark:[--line-soft:#171717] dark:[--line-strong:#2c2c2e] dark:[--line-field:#2c2c2e] dark:[--edge:#717176] dark:[--switch-off:#6b6b70]",
  "dark:[--ink:#f7f8f8] dark:[--ink-2:#a0a0a3] dark:[--ink-3:#8d8d92] dark:[--danger:#eb5757] dark:[--danger-ink:#ff8080] dark:[--danger-fill:#c9343a]",
  "dark:[--brand:#5e6ad2] dark:[--brand-ink:#ffffff] dark:[--focus:#8089ea] dark:[--press:#6d78dc]",
  "dark:[--elev-raised:0_0_0_1px_rgb(255_255_255/0.07)] dark:[--elev-card:0_0_0_1px_#242426]",
  "dark:[--elev-pop:0_0_0_1px_#2c2c2e,0_12px_40px_rgb(0_0_0/0.6)] dark:[--overlay:rgb(0_0_0/0.5)]",
  "dark:[--head:#181818] dark:[--point:#151516] dark:[--picked:#1b1c2e] dark:[--column:#0c0c0e] dark:[--chip:#262629]",
  "dark:[--todo:#e2e2e4] dark:[--started:#f2c200] dark:[--review:#3fbf5f] dark:[--done:#6b77e0] dark:[--stopped:#8a8d96] dark:[--hot:#f0692f] dark:[--late:#f2555a]",
]

/* A highlight comes at once and fades out. That is what makes a long list feel quick. */
const glow = "transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:duration-0 aria-expanded:duration-0"
const round = cn("relative inline-flex shrink-0 items-center justify-center rounded-full focus-ring disabled:pointer-events-none disabled:opacity-45", glow)
/** A round button on the page. */
const disc = cn(round, "size-7 bg-field text-ink-2 shadow-(--elev-raised) hover:bg-hover hover:text-ink aria-expanded:bg-fill aria-expanded:text-ink")
/** A round button with nothing around it. */
const quiet = cn(round, "size-7 text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink")
const pill = cn(round, "h-7 gap-1.5 px-[10.5px] text-[12px] font-medium whitespace-nowrap shadow-(--elev-raised)")
const chip = cn(
  "relative inline-flex h-6 max-w-[290px] shrink-0 items-center gap-1.5 rounded-full border border-(--chip) bg-(--pill,var(--page)) px-2 text-[12px] font-[450] whitespace-nowrap text-ink-2 focus-ring",
  glow
)
/** What every popup is: the look, and one flat panel. */
const pop = cn(look, "rounded-[10px] border-0 bg-surface p-0 text-[13px] font-[450] shadow-(--elev-pop)")
const MENU = 206
const menu = cn(look, "min-w-[206px] rounded-[10px] border-0 bg-surface p-1.5 font-medium shadow-(--elev-pop) [&_[role^=menuitem]]:rounded-[6px] max-sm:[&_[role^=menuitem]]:min-h-10")

type FocusStatusKind = "triage" | "backlog" | "unstarted" | "started" | "completed" | "canceled"
type FocusStatus = {
  id: string
  name: string
  kind: FocusStatusKind
  /** How full the circle of a started status is, 0 to 1. Above a half it is green. */
  progress?: number
}
/** 0 none, 1 urgent, 2 high, 3 medium, 4 low. */
type FocusPriority = 0 | 1 | 2 | 3 | 4
type FocusPerson = {
  id: string
  name: string
  /** Behind the initials. White has to be readable on it. */
  color?: string
}
type FocusLabel = { id: string; name: string; color: string }
type FocusProject = { id: string; name: string; color?: string }
type FocusReaction = { emoji: string; by: string[] }

/** One line of the activity. The screen writes them when something changes. */
type FocusActivity = {
  id: string
  kind: "created" | "comment" | FocusField | "title" | "text" | "parent"
  /** The id of a person. */
  who: string
  /** ISO, with its zone. */
  at: string
  /** The value before and after: an id, a date or a number as text. */
  from?: string | null
  to?: string | null
  /** The words of a comment. */
  text?: string
  edited?: boolean
}

type FocusIssue = {
  id: string
  /** What people call it: "AC-12". */
  key: string
  title: string
  /** Plain text. It shows **bold**, `code`, links, "- " lists and "- [ ] " tasks. */
  text?: string
  status: string
  priority: FocusPriority
  assignee?: string | null
  creator?: string
  labels?: string[]
  project?: string | null
  estimate?: number | null
  /** ISO date. */
  due?: string | null
  /** ISO, with its zone. */
  createdAt: string
  updatedAt?: string
  /** The issue it is a part of. */
  parent?: string | null
  /** Its place when people order the list by hand. */
  order?: number
  subscribers?: string[]
  reactions?: FocusReaction[]
  activity?: FocusActivity[]
}

type FocusNotification = {
  id: string
  /** The id of the issue it is about. */
  issue: string
  kind: "assigned" | "comment" | "mention" | "status" | "due"
  /** The id of the person who did it. */
  who?: string
  /** What it says under the title. */
  text: string
  at: string
  read?: boolean
  /** ISO. Hidden until then. */
  snoozedUntil?: string | null
}

type FocusField = "status" | "assignee" | "priority" | "label" | "project" | "due" | "estimate"
type FilterField = FocusField | "creator"
type FocusFilter = { field: FilterField; not?: boolean; values: string[] }

type FocusProperty = "key" | "status" | "assignee" | "priority" | "due" | "labels" | "project" | "estimate" | "created" | "updated"
type FocusDisplay = {
  layout: "list" | "board"
  grouping: "status" | "assignee" | "project" | "priority" | "label" | "none"
  ordering: "manual" | "priority" | "status" | "created" | "updated" | "due"
  reverse: boolean
  /** The last thing finished comes first. */
  recentDone: boolean
  completed: "all" | "month" | "week" | "none"
  subIssues: boolean
  emptyGroups: boolean
  properties: FocusProperty[]
}

type FocusTab = "all" | "active" | "backlog" | "assigned" | "created" | "subscribed"
type FocusPage = "issues" | "mine" | "inbox"
/** Where somebody is, for the address of the page. */
type FocusPlace = { page: FocusPage; tab: FocusTab; issue: string | null }
/** A window or a menu to start with. */
type FocusPanel = "create" | "command" | "display" | "filter" | "menu" | "keys"
type FocusTeam = { name: string; key: string; icon?: React.ReactNode }
type FocusLinks = { title?: string; links: { label: string; href: string; icon?: React.ReactNode }[] }
type FocusDraft = Omit<FocusIssue, "id" | "key" | "createdAt">

const STATUSES: FocusStatus[] = [
  { id: "backlog", name: "Backlog", kind: "backlog" },
  { id: "todo", name: "Todo", kind: "unstarted" },
  { id: "progress", name: "In Progress", kind: "started", progress: 0.5 },
  { id: "review", name: "In Review", kind: "started", progress: 0.75 },
  { id: "done", name: "Done", kind: "completed" },
  { id: "canceled", name: "Canceled", kind: "canceled" },
]
const PRIORITIES = ["No priority", "Urgent", "High", "Medium", "Low"]
const EMOJI = ["👍", "🎉", "❤️", "👀", "✅", "🚀"]
const FACES = ["#7b45a6", "#0f766e", "#b45309", "#1d5fb8", "#a83262", "#4d7c0f", "#5b5bd6", "#9a3d2a"]
const DISPLAY: FocusDisplay = {
  layout: "list",
  grouping: "status",
  ordering: "priority",
  reverse: false,
  recentDone: false,
  completed: "all",
  subIssues: true,
  emptyGroups: false,
  properties: ["key", "status", "assignee", "priority", "due", "labels", "project", "created"],
}
const PROPERTIES: [FocusProperty, string][] = [
  ["key", "ID"],
  ["status", "Status"],
  ["assignee", "Assignee"],
  ["priority", "Priority"],
  ["due", "Due date"],
  ["labels", "Labels"],
  ["project", "Project"],
  ["estimate", "Estimate"],
  ["created", "Created"],
  ["updated", "Updated"],
]
/** What a picker asks, the key that opens it, and how a filter names it. */
const FIELDS: Record<FilterField, { name: string; ask: string; keys: string }> = {
  status: { name: "Status", ask: "Change status...", keys: "S" },
  assignee: { name: "Assignee", ask: "Assign to...", keys: "A" },
  creator: { name: "Creator", ask: "Created by...", keys: "" },
  priority: { name: "Priority", ask: "Change priority...", keys: "P" },
  label: { name: "Labels", ask: "Change labels...", keys: "L" },
  project: { name: "Project", ask: "Move to project...", keys: "⇧ P" },
  due: { name: "Due date", ask: "Set due date...", keys: "⇧ D" },
  estimate: { name: "Estimate", ask: "Set estimate...", keys: "⇧ E" },
}
const PICKS: FocusField[] = ["status", "assignee", "priority", "label", "project", "due", "estimate"]
const FILTERS: FilterField[] = ["status", "assignee", "creator", "priority", "label", "project", "due", "estimate"]
const KEYS: { title: string; rows: [string, string][] }[] = [
  {
    title: "Move",
    rows: [
      ["J or ↓", "Next issue"],
      ["K or ↑", "Previous issue"],
      ["→", "Into the properties of a row"],
      ["Enter", "Open"],
      ["Esc", "Back, or clear the selection"],
      ["G then I", "Inbox"],
      ["G then M", "My issues"],
      ["G then E", "All issues"],
    ],
  },
  {
    title: "Change",
    rows: [
      ["C", "New issue"],
      ["S", "Status"],
      ["P", "Priority"],
      ["A", "Assignee"],
      ["I", "Assign to me"],
      ["L", "Labels"],
      ["⇧ P", "Project"],
      ["⇧ D", "Due date"],
      ["⇧ E", "Estimate"],
      ["⇧ S", "Subscribe"],
      ["⌥ ⇧ ↑ or ↓", "Move up or down"],
      ["⌘ ⌫", "Delete"],
      ["⌘ Z", "Undo"],
    ],
  },
  {
    title: "View",
    rows: [
      ["X", "Select"],
      ["⇧ ↑ or ↓", "Select more"],
      ["⌘ A", "Select all"],
      ["F", "Filter"],
      ["/", "Search in the list"],
      ["⇧ V", "Display options"],
      ["⌘ B", "List or board"],
      ["⌘ K", "Command menu"],
      ["?", "This list"],
    ],
  },
  {
    title: "Inbox",
    rows: [
      ["U", "Read or unread"],
      ["H", "Snooze"],
      ["⌫", "Delete"],
    ],
  },
]

const NONE: never[] = []
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const dayYear = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/** What every part needs to know about the workspace. */
type Desk = {
  statuses: FocusStatus[]
  people: FocusPerson[]
  labels: FocusLabel[]
  projects: FocusProject[]
  me: FocusPerson
  /** Now, in milliseconds. Null until the browser knows it. */
  clock: number | null
  /** Today, yyyy-mm-dd, where the days begin. */
  today: string | null
  canEdit: boolean
  status: (id: string) => FocusStatus
  person: (id?: string | null) => FocusPerson | undefined
  label: (id: string) => FocusLabel | undefined
  project: (id?: string | null) => FocusProject | undefined
  /** "Mar 31", for a moment. */
  when: (iso: string) => string
}
type Edit = { id: string; values: Partial<FocusIssue>; entry?: FocusActivity; without?: string }
type Group = { id: string; name: string; icon: React.ReactNode; tint?: string; issues: FocusIssue[] }
type Picking = { field: FocusField; ids: string[]; anchor: Element; row: string | null }

function FocusIssuesScreen({
  issues: given = NONE,
  notifications: sent = NONE,
  statuses = STATUSES,
  people = NONE,
  labels = NONE,
  projects = NONE,
  me,
  team = { name: "Issues", key: "ISS" },
  appName = "Plain",
  logo,
  links = NONE,
  teamLinks = NONE,
  now,
  timeZone = "UTC",
  defaultPage = "issues",
  defaultTab,
  defaultOpenId = null,
  defaultFilters = NONE,
  defaultDisplay,
  defaultSelected = NONE,
  defaultPanel,
  defaultNotificationId = null,
  loading = false,
  error,
  onRetry,
  issueHref = (issue) => `/issues/${issue.key}`,
  onPlaceChange,
  onDisplayChange,
  onChange,
  onCreate,
  onUpdate,
  onDelete,
  onRestore,
  onNotificationUpdate,
  onNotificationDelete,
  onNotificationRestore,
  onNavigate,
  onSignOut,
  className,
}: {
  /** New data in it shows. */
  issues?: FocusIssue[]
  notifications?: FocusNotification[]
  /** In the order work goes through them. */
  statuses?: FocusStatus[]
  people?: FocusPerson[]
  labels?: FocusLabel[]
  projects?: FocusProject[]
  /** The person who is signed in. */
  me: FocusPerson
  /** Its name, the letters before a number, and its mark. */
  team?: FocusTeam
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** More links in the sidebar, in sections. */
  links?: FocusLinks[]
  /** More links under the team. */
  teamLinks?: FocusLinks["links"]
  /** The moment to count from, ISO. Without it the clock of the browser. */
  now?: string
  /** Where the days begin, such as "Asia/Manila". */
  timeZone?: string
  defaultPage?: FocusPage
  defaultTab?: FocusTab
  /** The issue to start with. */
  defaultOpenId?: string | null
  defaultFilters?: FocusFilter[]
  /** What you saved in onDisplayChange. */
  defaultDisplay?: Partial<FocusDisplay>
  defaultSelected?: string[]
  /** A window or a menu that is open at the start. */
  defaultPanel?: FocusPanel
  defaultNotificationId?: string | null
  loading?: boolean
  /** Why the issues did not load. */
  error?: string
  onRetry?: () => void
  /** The address of an issue, for the links people copy. */
  issueHref?: (issue: FocusIssue) => string
  /** Put it in the address of the page. */
  onPlaceChange?: (place: FocusPlace) => void
  /** Save it, to start with the same view next time. */
  onDisplayChange?: (display: FocusDisplay) => void
  /** Called with every issue once a change is saved. On its own it turns every change on. */
  onChange?: (issues: FocusIssue[]) => void
  /** Save a new issue. Answer the saved one, so it gets the id and the key of your server. */
  onCreate?: (issue: FocusDraft) => Created<FocusIssue>
  /** Save new values of one issue. `entry` is the line the screen wrote in its activity: a change or a comment. */
  onUpdate?: (id: string, values: Partial<FocusIssue>, entry?: FocusActivity) => Answer
  onDelete?: (ids: string[]) => Answer
  /** Bring back what was deleted. Without it Delete asks first, because there is no Undo. */
  onRestore?: (issues: FocusIssue[]) => Restored<FocusIssue>
  onNotificationUpdate?: (ids: string[], values: Partial<FocusNotification>) => Answer
  onNotificationDelete?: (ids: string[]) => Answer
  onNotificationRestore?: (notifications: FocusNotification[]) => Restored<FocusNotification>
  /** Go to a page of your app. */
  onNavigate?: (href: string) => void
  onSignOut?: () => void
  className?: string
}) {
  const { items: issues, change, current, currentId, idNow } = useSavedList<FocusIssue>({ defaultItems: given, onChange })
  const letters = useSavedList<FocusNotification>({ defaultItems: sent })
  const clock = useClock(now)
  const [place, setPlace] = React.useState<FocusPlace>({
    page: defaultPage,
    tab: defaultTab ?? (defaultPage === "mine" ? "assigned" : "all"),
    issue: defaultPage === "inbox" ? null : defaultOpenId,
  })
  const [letterId, setLetterId] = React.useState(defaultNotificationId)
  const [filters, setFilters] = React.useState(defaultFilters)
  const [query, setQuery] = React.useState<string | null>(null)
  const [display, setDisplay] = React.useState<FocusDisplay>({ ...DISPLAY, ...defaultDisplay })
  const [folded, setFolded] = React.useState<string[]>(NONE)
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(() => new Set(defaultSelected))
  const [picking, setPicking] = React.useState<Picking | null>(null)
  const [panel, setPanel] = React.useState<FocusPanel | null>(null)
  /* The issues the command menu is about. */
  const [aim, setAim] = React.useState<string[]>(NONE)
  const [draft, setDraft] = React.useState<Partial<FocusDraft>>({})
  const [draftKey, setDraftKey] = React.useState(0)
  const [insight, setInsight] = React.useState(false)
  const [drawer, setDrawer] = React.useState(false)
  const [narrow, setNarrow] = React.useState(false)
  const [asking, setAsking] = React.useState<{ open: boolean; ids: string[] }>({ open: false, ids: NONE })
  const [said, setSaid] = React.useState("")
  /* Comments that were begun and not sent, by issue. */
  const [begun, setBegun] = React.useState<Record<string, string>>({})

  const root = React.useRef<HTMLDivElement>(null)
  const anchor = React.useRef<Element | null>(null)
  /* The row under the pointer, and whether the keys moved last. Not state, so moving the pointer renders nothing. */
  const pointed = React.useRef<string | null>(null)
  const byKeys = React.useRef(false)
  const lastRow = React.useRef<string | null>(null)
  const rangeFrom = React.useRef<string | null>(null)
  const lastPick = React.useRef<Picking | null>(null)
  /* How far the list was scrolled, to come back to. */
  const listTop = React.useRef(0)
  const undo = React.useRef<{ label: string; run: () => void }[]>([])
  const chord = React.useRef(0)
  const card = React.useRef<string | number | null>(null)

  const [canCreate, canEdit, canDelete] = [onCreate, onUpdate, onDelete].map((save) => !!(save || onChange))
  const canRestore = !!onRestore || !onDelete

  const desk = React.useMemo<Desk>(() => {
    const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((item) => [item.id, item]))
    const everyone = people.some((p) => p.id === me.id) ? people : [me, ...people]
    const [status, person, label, project] = [byId(statuses), byId(everyone), byId(labels), byId(projects)]
    const moment = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone })
    return {
      statuses,
      people: everyone,
      labels,
      projects,
      me,
      clock,
      today: clock === null ? null : dayIn(clock, timeZone),
      canEdit,
      status: (id) => status.get(id) ?? { id, name: id, kind: "unstarted" },
      person: (id) => person.get(id ?? ""),
      label: (id) => label.get(id),
      project: (id) => project.get(id ?? ""),
      when: (iso) => formatDate(iso, moment),
    }
  }, [statuses, people, labels, projects, me, clock, canEdit, timeZone])

  const { page, tab } = place
  const letter = letters.items.find((n) => n.id === letters.idNow(letterId ?? ""))
  const openId = page === "inbox" ? letter?.issue : place.issue
  const open = issues.find((i) => i.id === idNow(openId ?? ""))

  const inTab = React.useMemo(() => issues.filter((issue) => belongs(issue, tab, desk)), [issues, tab, desk])
  /* The field goes first, the list follows. */
  const words = React.useDeferredValue(query)?.trim().toLowerCase()
  const shown = React.useMemo(
    () =>
      inTab.filter(
        (issue) =>
          filters.every((f) => fits(issue, f, desk.today)) &&
          (display.subIssues || !issue.parent) &&
          keepsDone(issue, display.completed, desk) &&
          (!words || `${issue.key} ${issue.title}`.toLowerCase().includes(words))
      ),
    [inTab, filters, display.subIssues, display.completed, desk, words]
  )
  const groups = React.useMemo(() => groupIssues(shown, display, tab, desk), [shown, display, tab, desk])
  const order = React.useMemo(() => [...new Set(groups.filter((g) => !folded.includes(g.id)).flatMap((g) => g.issues.map((i) => i.id)))], [groups, folded])
  const chosen = React.useMemo(() => issues.filter((i) => selected.has(i.id)).map((i) => i.id), [issues, selected])
  const unread = letters.items.filter((n) => !n.read && !isSnoozed(n, clock)).length

  React.useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)")
    const read = () => setNarrow(phone.matches)
    queueMicrotask(read)
    phone.addEventListener("change", read)
    return () => phone.removeEventListener("change", read)
  }, [])

  const start = useStable(() => {
    if (!defaultPanel || (defaultPanel === "create" && !canCreate)) return
    if (defaultPanel !== "menu") {
      setAim(chosen)
      return setPanel(defaultPanel)
    }
    const row = root.current?.querySelectorAll<HTMLElement>("[data-issue]")[2]
    const box = row?.getBoundingClientRect()
    if (box) row!.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: box.left + Math.min(box.width / 2, 420), clientY: box.top + 24 }))
  })
  React.useEffect(() => {
    const id = setTimeout(start, 60)
    return () => clearTimeout(id)
  }, [start])

  const stamp = () => new Date(clock ?? Date.now()).toISOString()
  const line = (kind: FocusActivity["kind"], more?: Partial<FocusActivity>): FocusActivity => ({ id: newId("line"), kind, who: me.id, at: stamp(), ...more })
  const names = (ids: string[]) => {
    const one = ids.length === 1 && current().find((i) => i.id === ids[0])
    return one ? one.key : `${ids.length} issues`
  }

  function go(next: Partial<FocusPlace>) {
    const to = { ...place, ...next }
    setPlace(to)
    setDrawer(false)
    onPlaceChange?.(to)
  }
  function goPage(next: FocusPage, nextTab: FocusTab = next === "mine" ? "assigned" : "all") {
    if (next !== page || nextTab !== tab) {
      setSelected(new Set())
      setQuery(null)
      listTop.current = 0
    }
    go({ page: next, tab: next === "inbox" ? tab : nextTab, issue: null })
  }
  function openIssue(id: string) {
    lastRow.current = id
    go({ issue: id, page: page === "inbox" ? "issues" : page })
  }
  function closeIssue() {
    if (page === "inbox") return setLetterId(null)
    const id = place.issue
    go({ issue: null })
    if (id) requestAnimationFrame(() => focusRow(id))
  }
  function changeDisplay(next: Partial<FocusDisplay>) {
    const all = { ...display, ...next }
    setDisplay(all)
    onDisplayChange?.(all)
  }

  function focusRow(id: string | null | undefined, scroll = true) {
    const row = id ? root.current?.querySelector<HTMLElement>(`[data-issue="${CSS.escape(id)}"]`) : null
    row?.focus({ preventScroll: true })
    if (scroll) row?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  /** Writes changes, one save for each issue, so one that fails takes back only itself. */
  async function write(edits: Edit[], label?: string) {
    const before = new Map(current().map((i) => [i.id, i]))
    if (label) {
      const back = edits.flatMap(({ id, values, entry }) => {
        const old = before.get(id) as Record<string, unknown> | undefined
        return old ? [{ id, values: Object.fromEntries(Object.keys(values).map((key) => [key, old[key] ?? null])) as Partial<FocusIssue>, without: entry?.id }] : []
      })
      undo.current = [...undo.current.slice(-30), { label, run: () => void write(back.map((e) => ({ ...e, id: currentId(e.id) }))) }]
    }
    const results = await Promise.all(
      edits.map(async ({ id, values, entry, without }) => {
        const updatedAt = stamp()
        const failed = await change({
          ids: [id],
          apply: (list, idIs) =>
            list.map((issue) => {
              if (issue.id !== idIs(id)) return issue
              let activity = issue.activity
              if (values.activity) activity = values.activity
              if (without) activity = activity?.filter((line) => line.id !== without)
              if (entry && !activity?.some((line) => line.id === entry.id)) activity = [...(activity ?? []), entry]
              return { ...issue, ...values, updatedAt, activity }
            }),
          save: onUpdate && ((idIs) => onUpdate(idIs(id), values, entry)),
          fallback: "Check your connection and try again.",
        })
        return failed && !failed.replaced ? { id, error: failed.error } : null
      })
    )
    const lost = results.filter((r) => r !== null)
    if (!lost.length) return true
    setSaid("")
    fail(`${names(lost.map((r) => r.id))} ${lost.length > 1 ? "were" : "was"} not changed`, lost[0].error)
    return false
  }

  /** One property of some issues. A label is turned on or off, for all of them alike. */
  function edit(ids: string[], field: FocusField, value: string) {
    if (!canEdit) return
    const list = current().filter((i) => ids.includes(i.id))
    const add = !list.every((i) => i.labels?.includes(value))
    const edits = list.flatMap((issue) => {
      const next = valuesFor(issue, field, value, add)
      return next ? [{ id: issue.id, values: next.values, entry: line(field, { from: next.from, to: next.to }) }] : []
    })
    if (!edits.length) return
    const word = field === "label" ? `Label ${add ? "added to" : "removed from"} ${names(ids)}` : `${FIELDS[field].name} of ${names(ids)} is ${nameOf(field, value, desk)}`
    setSaid(word)
    write(edits, word)
  }

  function move(ids: string[], to: string, from: string, before: string | null) {
    const group = groups.find((g) => g.id === to)
    if (!group) return
    const rest = group.issues.filter((i) => !ids.includes(i.id))
    /* Dropped on one that moves too: the first one after it that stays. */
    const next = before === null ? undefined : group.issues.slice(group.issues.findIndex((i) => i.id === before)).find((i) => !ids.includes(i.id))
    const at = next ? rest.indexOf(next) : rest.length
    const [above, below] = [rest[at - 1], rest[at]].map((i) => (i ? orderOf(i) : undefined))
    const low = above ?? (below ?? 0) - 1000
    const high = Math.max(below ?? low + 1000, low + 0.001)
    const edits = ids.flatMap((id, n) => {
      const issue = current().find((i) => i.id === id)
      if (!issue) return []
      const values: Partial<FocusIssue> = {}
      let entry: FocusActivity | undefined
      if (to !== from || !group.issues.includes(issue)) {
        const field = display.grouping === "none" ? null : display.grouping
        const next = field && valuesFor(field === "label" ? { ...issue, labels: issue.labels?.filter((l) => l !== from) } : issue, field, to, true)
        if (next && field) {
          Object.assign(values, next.values)
          entry = line(field, { from: next.from, to: next.to })
        }
      }
      if (display.ordering === "manual") values.order = low + ((high - low) * (n + 1)) / (ids.length + 1)
      return Object.keys(values).length ? [{ id, values, entry }] : []
    })
    if (!edits.length) return
    const word = `${names(ids)} moved to ${group.name}`
    setSaid(word)
    write(edits, word)
  }

  /** One place up or down with the keys, over the edge of a group into the next one. */
  function nudge(id: string, way: -1 | 1, across: boolean) {
    const g = groups.findIndex((group) => group.issues.some((i) => i.id === id))
    if (g < 0) return
    const list = groups[g].issues
    const at = list.findIndex((i) => i.id === id)
    const next = groups[g + way]
    if (across || display.ordering !== "manual" || (way < 0 ? at === 0 : at === list.length - 1)) {
      if (next) move([id], next.id, groups[g].id, across ? (next.issues[at]?.id ?? null) : way < 0 ? null : (next.issues[0]?.id ?? null))
    } else move([id], groups[g].id, groups[g].id, way < 0 ? list[at - 1].id : (list[at + 2]?.id ?? null))
    requestAnimationFrame(() => focusRow(id))
  }

  async function create(values: FocusDraft) {
    const id = newId("issue")
    const at = stamp()
    const number = current().reduce((top, i) => Math.max(top, Number(i.key.split("-").pop()) || 0), 0) + 1
    const issue: FocusIssue = {
      ...values,
      id,
      key: `${team.key}-${number}`,
      createdAt: at,
      updatedAt: at,
      creator: me.id,
      subscribers: [me.id],
      activity: [line("created")],
    }
    setSaid(`${issue.key} is created`)
    const saving = change({ ids: [id], creates: true, apply: addItem(issue), save: onCreate && (() => onCreate(values)), fallback: "Check your connection and try again." })
    if (!values.parent)
      tell("Issue created", `${issue.key} ${issue.title}`, { label: "Open", onClick: () => openIssue(currentId(id)) })
    const failed = await saving
    if (failed) {
      if (!values.parent) setDraft(values)
      fail("The issue was not created", failed.error, values.parent ? undefined : { label: "Open the draft", onClick: () => startDraft(values) })
    }
    return !failed
  }
  function startDraft(values: Partial<FocusDraft>) {
    setDraft(values)
    setDraftKey((n) => n + 1)
    setPanel("create")
  }

  async function remove(ids: string[], sure = canRestore) {
    if (!canDelete || !ids.length) return
    if (!sure) return setAsking({ open: true, ids })
    const before = current()
    const gone = before.filter((i) => ids.includes(i.id))
    const what = names(ids)
    const next = order[order.indexOf(ids[ids.length - 1]) + 1] ?? order[order.indexOf(ids[0]) - 1]
    let deleted = true
    const restore = async () => {
      const failed = await change({ ids, creates: true, apply: restoreItems(ids, before), save: onRestore && (() => (deleted ? onRestore(gone) : undefined)) })
      if (failed) fail(`${what} was not brought back`, failed.error)
    }
    setSelected(new Set())
    if (place.issue && ids.includes(idNow(place.issue))) go({ issue: null })
    offerUndo(`${what} deleted`, canRestore ? restore : undefined)
    const running = change({ ids, apply: dropItems<FocusIssue>(ids), save: onDelete && ((idIs) => onDelete(ids.map(idIs))) })
    lastRow.current = next ?? null
    requestAnimationFrame(() => focusRow(next))
    const failed = await running
    if (!failed) return
    deleted = false
    fail(`${what} ${ids.length > 1 ? "were" : "was"} not deleted`, failed.error)
  }

  function subscribe(ids: string[]) {
    const list = current().filter((i) => ids.includes(i.id))
    if (!canEdit || !list.length) return
    const on = !list.every((i) => i.subscribers?.includes(me.id))
    const edits = list.map((i) => ({ id: i.id, values: { subscribers: [...(i.subscribers ?? []).filter((p) => p !== me.id), ...(on ? [me.id] : [])] } }))
    setSaid(on ? `You follow ${names(ids)}` : `You no longer follow ${names(ids)}`)
    write(edits, `Subscription to ${names(ids)}`)
  }

  async function copy(text: string, what: string) {
    const done = await attempt(() => navigator.clipboard.writeText(text), "Your browser did not allow it.")
    if (done.ok) tell(`${what} copied`, text)
    else fail(`${what} was not copied`, done.message)
  }
  function copyOf(ids: string[], what: "link" | "key" | "branch" | "title") {
    const list = current().filter((i) => ids.includes(i.id))
    const text = {
      link: (i: FocusIssue) => new URL(issueHref(i), window.location.origin).href,
      key: (i: FocusIssue) => i.key,
      branch: (i: FocusIssue) => branchName(i, me),
      title: (i: FocusIssue) => i.title,
    }[what]
    copy(list.map(text).join("\n"), { link: "Link", key: "ID", branch: "Branch name", title: "Title" }[what])
  }

  async function changeLetters(ids: string[], values: Partial<FocusNotification>) {
    if (!ids.length) return
    const failed = await letters.change({ ids, apply: patchItems(ids, values), save: onNotificationUpdate && ((idIs) => onNotificationUpdate(ids.map(idIs), values)) })
    if (failed && !failed.replaced) fail("The inbox was not changed", failed.error)
  }
  async function dropLetters(ids: string[]) {
    if (!ids.length) return
    const before = letters.current()
    const gone = before.filter((n) => ids.includes(n.id))
    const restore = async () => {
      const failed = await letters.change({ ids, creates: true, apply: restoreItems(ids, before), save: onNotificationRestore && (() => onNotificationRestore(gone)) })
      if (failed) fail("They were not brought back", failed.error)
    }
    offerUndo(ids.length > 1 ? `${ids.length} notifications deleted` : "Notification deleted", onNotificationRestore || !onNotificationDelete ? restore : undefined)
    const failed = await letters.change({ ids, apply: dropItems<FocusNotification>(ids), save: onNotificationDelete && ((idIs) => onNotificationDelete(ids.map(idIs))) })
    if (failed) fail("The notification was not deleted", failed.error)
  }
  function openLetter(id: string | null) {
    setLetterId(id)
    if (id && !letters.current().find((n) => n.id === id)?.read) changeLetters([id], { read: true })
  }

  function select(id: string, range = false) {
    const next = new Set(selected)
    const from = rangeFrom.current
    if (range && from && order.includes(from)) {
      const [a, b] = [order.indexOf(from), order.indexOf(id)].sort((x, y) => x - y)
      for (const each of order.slice(a, b + 1)) next.add(each)
    } else if (next.has(id)) next.delete(id)
    else next.add(id)
    if (!range) rangeFrom.current = id
    setSelected(next)
    setSaid(next.size ? `${next.size} selected` : "Nothing selected")
  }

  function pick(field: FocusField, ids: string[], at: Element, row: string | null) {
    if (!canEdit || !ids.length) return
    anchor.current = at
    lastPick.current = { field, ids, anchor: at, row }
    setPicking(lastPick.current)
  }

  /** The row that has the focus, or the one under the pointer when that moved last. */
  function rowNow() {
    const focused = document.activeElement?.closest<HTMLElement>("[data-issue]")?.dataset.issue ?? null
    const id = byKeys.current ? (focused ?? pointed.current) : (pointed.current ?? focused)
    return id && order.includes(id) ? id : null
  }
  /** What a key is about: the selection, the open issue, or that row. */
  function target(): string[] {
    if (open) return [open.id]
    if (chosen.length) return chosen
    const row = rowNow()
    return row ? [row] : []
  }

  /** Clicks in the list and the board. The rows have no handlers of their own, so there can be hundreds. */
  const press = useStable((event: React.MouseEvent) => {
    const el = event.target as Element
    const id = el.closest<HTMLElement>("[data-issue]")?.dataset.issue
    const hit = el.closest<HTMLElement>("[data-act]")
    const act = hit?.dataset.act
    if (act === "fold") {
      const group = hit!.dataset.id!
      setFolded(folded.includes(group) ? folded.filter((g) => g !== group) : [...folded, group])
    } else if (act === "add") startDraft({ ...draft, ...valuesForGroup(hit!.dataset.id!, display.grouping, desk) })
    else if (!id) return
    else if (act === "select") select(id, event.shiftKey)
    else if (narrow && selected.size) select(id)
    else if (act === "parent") openIssue(hit!.dataset.id!)
    else if (act) pick(act as FocusField, chosen.includes(id) ? chosen : [id], hit!, id)
    else if (event.shiftKey) select(id, true)
    else if (event.metaKey || event.ctrlKey) select(id)
    else openIssue(id)
  })
  const point = useStable((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return
    pointed.current = (event.target as Element).closest<HTMLElement>("[data-issue]")?.dataset.issue ?? null
    if (byKeys.current) {
      byKeys.current = false
      root.current?.removeAttribute("data-keys")
    }
  })
  const leave = useStable(() => {
    pointed.current = null
  })

  function walk(way: 1 | -1, extend: boolean) {
    if (page === "inbox" && !place.issue) {
      const ids = root.current ? [...root.current.querySelectorAll<HTMLElement>("[data-letter]")].map((el) => el.dataset.letter!) : []
      const next = ids[Math.max(0, Math.min(ids.length - 1, ids.indexOf(letter?.id ?? "") + (letter ? way : way > 0 ? 1 : 0)))]
      if (next) {
        openLetter(next)
        root.current?.querySelector(`[data-letter="${CSS.escape(next)}"]`)?.scrollIntoView({ block: "nearest" })
      }
      return
    }
    if (open) {
      const next = order[order.indexOf(open.id) + way]
      if (next) openIssue(next)
      return
    }
    const from = rowNow() ?? lastRow.current
    const at = from ? order.indexOf(from) : -1
    const next = order[at < 0 ? 0 : Math.max(0, Math.min(order.length - 1, at + way))]
    if (!next) return
    byKeys.current = true
    root.current?.setAttribute("data-keys", "")
    if (extend && from) {
      const ids = new Set(selected)
      /* Going back over what is selected takes the row you leave out again. */
      if (ids.has(from) && ids.has(next)) ids.delete(from)
      else ids.add(from).add(next)
      setSelected(ids)
    }
    lastRow.current = next
    focusRow(next)
  }

  const keyDown = useStable((event: KeyboardEvent) => {
    const el = event.target as HTMLElement
    if ((event.defaultPrevented && !tipKeys.has(event)) || event.isComposing) return
    const command = event.metaKey || event.ctrlKey
    const key = event.key.toLowerCase()
    const outside = el !== document.body && !root.current?.contains(el)
    if (command && key === "k" && !event.shiftKey && (!outside || panel === "command")) {
      event.preventDefault()
      setAim(target())
      return setPanel(panel === "command" ? null : "command")
    }
    if (outside || panel || picking || drawer) return
    if (el.closest("[role=dialog],[role=menu],[role=listbox]:not([data-letters]),input,textarea,select,[contenteditable]")) return
    if (loading || error) return
    const done = (run: () => void) => {
      event.preventDefault()
      run()
    }
    const ids = target()
    const picker = (field: FocusField) => {
      const row = open ? null : rowNow()
      const place = open ? "[data-detail]" : chosen.length ? "[data-bar]" : `[data-issue="${CSS.escape(row ?? "")}"]`
      const at =
        [...(root.current?.querySelectorAll(`${place} [data-act="${field}"]`) ?? [])].find((e) => e.getClientRects().length) ?? root.current?.querySelector(place)
      if (ids.length && at) pick(field, ids, at, row)
    }
    if (command) {
      if (key === "z" && !event.shiftKey) return done(undoLast)
      if (key === "b" && !open && page !== "inbox") return done(() => changeDisplay({ layout: display.layout === "list" ? "board" : "list" }))
      if (key === "a" && !open && page !== "inbox") return done(() => setSelected(new Set(order)))
      if (key === "backspace" && ids.length) return done(() => remove(ids))
      return
    }
    if (event.altKey) {
      if (!event.shiftKey || open || !canEdit) return
      const row = rowNow()
      if (!row) return
      if (key === "arrowup" || key === "arrowdown") return done(() => nudge(row, key === "arrowup" ? -1 : 1, false))
      if (display.layout === "board" && (key === "arrowleft" || key === "arrowright")) return done(() => nudge(row, key === "arrowleft" ? -1 : 1, true))
      return
    }
    if (event.timeStamp - chord.current < 900) {
      chord.current = 0
      if (key === "i") return done(() => goPage("inbox"))
      if (key === "m") return done(() => goPage("mine"))
      if (key === "e") return done(() => goPage("issues"))
    }
    if (page === "inbox" && letter) {
      if (key === "u" && onNotificationUpdate) return done(() => changeLetters([letter.id], { read: !letter.read }))
      if (key === "h") return done(() => root.current?.querySelector<HTMLElement>("[data-snooze]")?.click())
      if ((key === "backspace" || key === "delete") && onNotificationDelete) return done(() => dropLetter(letter.id))
    }
    if (event.shiftKey) {
      if (key === "p") return done(() => picker("project"))
      if (key === "d") return done(() => picker("due"))
      if (key === "e") return done(() => picker("estimate"))
      if (key === "s") return done(() => subscribe(ids))
      if (key === "v" && !open && page !== "inbox") return done(() => setPanel("display"))
      if (key === "?") return done(() => setPanel("keys"))
      if (key === "arrowdown" || key === "arrowup") return done(() => walk(key === "arrowdown" ? 1 : -1, true))
      if (key !== "x") return
    }
    /* A button does its own thing with these. */
    const onRow = el.matches("[data-issue]")
    if (key === "arrowright" || key === "arrowleft") {
      const row = el.closest("[data-issue]")
      if (!row) return
      const parts = [row, ...row.querySelectorAll<HTMLElement>("[data-act]")].filter((e) => e.getClientRects().length) as HTMLElement[]
      return done(() => parts[Math.max(0, Math.min(parts.length - 1, parts.indexOf(el) + (key === "arrowright" ? 1 : -1)))]?.focus())
    }
    if (key === "j" || key === "arrowdown") return done(() => walk(1, false))
    if (key === "k" || key === "arrowup") return done(() => walk(-1, false))
    if (key === "enter" || key === "o") {
      const row = onRow || el === document.body ? rowNow() : null
      if (!open && row) done(() => openIssue(row))
      return
    }
    if (key === "escape") {
      if (selected.size) return done(() => setSelected(new Set()))
      if (query !== null) return done(() => setQuery(null))
      if (open || letterId) return done(closeIssue)
      return
    }
    if (key === "g") chord.current = event.timeStamp
    if (key === "c" && canCreate) return done(() => startDraft(draft))
    if (key === "x" && !open) {
      const row = rowNow()
      if (row) done(() => select(row, event.shiftKey))
    }
    if (key === "s") return done(() => picker("status"))
    if (key === "p") return done(() => picker("priority"))
    if (key === "a") return done(() => picker("assignee"))
    if (key === "l") return done(() => picker("label"))
    if (key === "i" && ids.length) return done(() => edit(ids, "assignee", me.id))
    if (page === "inbox" || open) return
    if (key === "f") return done(() => setPanel("filter"))
    if (key === "/") return done(() => setQuery((q) => q ?? ""))
  })
  React.useEffect(() => {
    document.addEventListener("keydown", keyDown)
    return () => document.removeEventListener("keydown", keyDown)
  }, [keyDown])

  /** One card at a time. */
  function tell(title: string, description?: string, action?: { label: string; onClick: () => void }, show: typeof toast | typeof toast.error = toast) {
    if (card.current !== null) toast.dismiss(card.current)
    card.current = show(title, { description, action })
  }
  function fail(title: string, description: string, action?: { label: string; onClick: () => void }) {
    tell(title, description, action, toast.error)
  }
  function offerUndo(label: string, run?: () => void) {
    if (!run) return tell(label)
    const entry = { label, run }
    undo.current = [...undo.current, entry]
    tell(label, undefined, {
      label: "Undo",
      onClick: () => {
        undo.current = undo.current.filter((e) => e !== entry)
        run()
      },
    })
  }
  function undoLast() {
    const last = undo.current.at(-1)
    if (!last) return setSaid("Nothing to undo")
    undo.current = undo.current.slice(0, -1)
    last.run()
    setSaid("Undone")
    tell("Undone", last.label)
  }
  function dropLetter(id: string) {
    const ids = [...(root.current?.querySelectorAll<HTMLElement>("[data-letter]") ?? [])].map((e) => e.dataset.letter!)
    const next = ids[ids.indexOf(id) + 1] ?? ids[ids.indexOf(id) - 1] ?? null
    openLetter(narrow ? null : next)
    dropLetters([id])
  }

  const actions: Actions = {
    edit,
    write,
    line,
    create: canCreate ? create : undefined,
    remove: canDelete ? (ids) => void remove(ids) : undefined,
    subscribe,
    copy: copyOf,
    pick,
    open: openIssue,
    startDraft: canCreate ? startDraft : undefined,
    select,
    land: (id) => focusRow(id && issues.some((i) => i.id === currentId(id)) ? currentId(id) : lastRow.current, false),
  }
  const side = (
    <Side
      appName={appName}
      logo={logo}
      team={team}
      links={links}
      teamLinks={teamLinks}
      page={page}
      unread={unread}
      onPage={goPage}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      onSearch={() => {
        setDrawer(false)
        setAim(NONE)
        setPanel("command")
      }}
      onKeys={() => {
        setDrawer(false)
        setPanel("keys")
      }}
      onCreate={canCreate ? () => startDraft(draft) : undefined}
    />
  )
  const at = open ? order.indexOf(open.id) : -1
  const detail = (id: string, crumbs: React.ReactNode, tools?: React.ReactNode) => {
    const issue = issues.find((i) => i.id === id)
    return (
      issue && (
        <IssuePage
          key={issue.id}
          issue={issue}
          issues={issues}
          desk={desk}
          actions={actions}
          crumbs={crumbs}
          tools={tools}
          draft={begun[issue.id] ?? ""}
          onDraft={(text) => setBegun((all) => ({ ...all, [issue.id]: text }))}
          onBack={closeIssue}
          compact={page === "inbox"}
        />
      )
    )
  }

  return (
    <TooltipProvider delayDuration={450}>
      <div
        ref={root}
        data-density="compact"
        className={cn(look, "relative flex h-svh min-w-0 overflow-hidden bg-page text-[13px] font-medium text-ink antialiased sm:bg-canvas", className)}
      >
        <h1 className="sr-only">{open ? `${open.key} ${open.title}` : page === "inbox" ? "Inbox" : page === "mine" ? "My issues" : `${team.name} issues`}</h1>
        <div className="hidden w-[244px] shrink-0 lg:flex">{side}</div>

        <main className="relative flex min-w-0 flex-1 overflow-hidden bg-page sm:mx-2 sm:mt-2 sm:mb-9 sm:rounded-[12px] sm:border sm:border-line lg:ms-0">
          {page === "inbox" ? (
            <Inbox
              letters={letters.items}
              issues={issues}
              desk={desk}
              openId={letter?.id ?? null}
              loading={loading}
              error={error}
              onRetry={onRetry}
              onMenu={() => setDrawer(true)}
              onOpen={openLetter}
              onChange={onNotificationUpdate && changeLetters}
              onDrop={onNotificationDelete && dropLetters}
            >
              {letter &&
                (open ? (
                  detail(
                    open.id,
                    <Crumbs team={team} issue={open} desk={desk} onOpen={() => openIssue(open.id)} project />,
                    <>
                      {canEdit && (
                        <Tip label={open.subscribers?.includes(me.id) ? "Unsubscribe" : "Subscribe"} keys="⇧ S">
                          <button type="button" className={quiet} aria-label={open.subscribers?.includes(me.id) ? "Unsubscribe" : "Subscribe"} onClick={() => subscribe([open.id])}>
                            {open.subscribers?.includes(me.id) ? <BellIcon size={14} /> : <BellOffIcon size={14} />}
                          </button>
                        </Tip>
                      )}
                      {onNotificationUpdate && <Snooze clock={clock} onSnooze={(until) => changeLetters([letter.id], { snoozedUntil: until }).then(() => setLetterId(null))} />}
                      {onNotificationDelete && (
                        <Tip label="Delete notification" keys="⌫">
                          <button type="button" className={quiet} aria-label="Delete notification" onClick={() => dropLetter(letter.id)}>
                            <ArchiveIcon size={14} />
                          </button>
                        </Tip>
                      )}
                    </>
                  )
                ) : (
                  <Blank title="This issue is gone" text="Somebody deleted it after you were told about it." action={onNotificationDelete && { label: "Delete notification", run: () => dropLetter(letter.id) }} />
                ))}
            </Inbox>
          ) : open ? (
            detail(
              open.id,
              <Crumbs team={team} issue={open} desk={desk} onTeam={closeIssue} mine={page === "mine"} />,
              at >= 0 && (
                <>
                  <span className="me-1 text-ink-3 tabular-nums max-sm:hidden">
                    <span className="text-ink">{at + 1}</span> / {order.length}
                  </span>
                  <Tip label="Next issue" keys="J">
                    <button type="button" className={cn(quiet, "max-sm:size-10")} aria-label="Next issue" disabled={at === order.length - 1} onClick={() => openIssue(order[at + 1])}>
                      <ArrowDownIcon size={14} />
                    </button>
                  </Tip>
                  <Tip label="Previous issue" keys="K">
                    <button type="button" className={cn(quiet, "max-sm:size-10")} aria-label="Previous issue" disabled={at === 0} onClick={() => openIssue(order[at - 1])}>
                      <ArrowUpIcon size={14} />
                    </button>
                  </Tip>
                </>
              )
            )
          ) : (
            <ListPage
              page={page}
              tab={tab}
              team={team}
              desk={desk}
              issues={issues}
              inTab={inTab}
              shown={shown}
              groups={groups}
              folded={folded}
              selected={selected}
              chosen={chosen}
              filters={filters}
              query={query}
              display={display}
              panel={panel}
              insight={insight}
              loading={loading}
              error={error}
              top={listTop}
              actions={actions}
              canEdit={canEdit}
              onRetry={onRetry}
              onTab={(next) => {
                setSelected(new Set())
                listTop.current = 0
                go({ tab: next })
              }}
              onMenu={() => setDrawer(true)}
              onFilters={setFilters}
              onQuery={(next) => {
                setQuery(next)
                if (next === null && query !== null) requestAnimationFrame(() => focusRow(order[0] ?? lastRow.current, false))
              }}
              onDisplay={changeDisplay}
              onPanel={setPanel}
              onInsight={() => setInsight(!insight)}
              onSelect={(ids) => setSelected(new Set(ids))}
              onCommand={() => {
                setAim(chosen)
                setPanel("command")
              }}
              onPress={press}
              onPoint={point}
              onLeave={leave}
              onMove={move}
              onTop={(top) => (listTop.current = top)}
            />
          )}
        </main>

        <Tip label="Keyboard shortcuts" keys="?">
          <button type="button" className={cn(disc, "absolute start-2 bottom-1 hidden size-[26px] sm:inline-flex")} aria-label="Keyboard shortcuts" onClick={() => setPanel("keys")}>
            <CircleHelpIcon size={14} />
          </button>
        </Tip>

        {!open && (
          <PhoneBar
            page={page}
            unread={unread}
            onPage={goPage}
            onSearch={() => {
              setAim(NONE)
              setPanel("command")
            }}
            onCreate={canCreate ? () => startDraft(draft) : undefined}
          />
        )}

        <Sheet open={drawer} onOpenChange={setDrawer}>
          <SheetContent side="left" showCloseButton={false} data-density="compact" className={cn(look, "w-[260px] gap-0 border-0 bg-canvas p-0! font-medium")}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Your pages and your team</SheetDescription>
            {side}
          </SheetContent>
        </Sheet>

        {/* One picker for every property, on the mark that was pressed. */}
        <Popover open={!!picking} onOpenChange={(next) => !next && setPicking(null)}>
          <PopoverAnchor virtualRef={anchor as React.RefObject<Element>} />
          <PopoverContent
            align="start"
            sideOffset={4}
            data-density="compact"
            aria-label={picking ? FIELDS[picking.field].name : undefined}
            className={cn(pop, "w-[230px] overflow-hidden")}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              const back = lastPick.current
              if (back?.row) focusRow(currentId(back.row), false)
              else if (back?.anchor.isConnected) (back.anchor as HTMLElement).focus({ preventScroll: true })
            }}
          >
            {picking && (
              <Options
                field={picking.field}
                desk={desk}
                chosen={valuesOf(issues.filter((i) => picking.ids.includes(i.id)), picking.field)}
                onPick={(value) => {
                  edit(picking.ids, picking.field, value)
                  if (picking.field !== "label") setPicking(null)
                }}
              />
            )}
          </PopoverContent>
        </Popover>

        <CommandMenu
          open={panel === "command"}
          onOpenChange={(next) => setPanel(next ? "command" : null)}
          ids={aim}
          issues={issues}
          desk={desk}
          actions={actions}
          layout={display.layout}
          onLayout={page !== "inbox" && !open ? (layout) => changeDisplay({ layout }) : undefined}
          onPage={goPage}
          onUndo={undoLast}
          onKeys={() => setPanel("keys")}
        />
        <NewIssue
          key={draftKey}
          open={panel === "create"}
          onOpenChange={(next) => setPanel(next ? "create" : null)}
          team={team}
          desk={desk}
          draft={draft}
          onDraft={setDraft}
          onCreate={create}
        />
        <KeysDialog open={panel === "keys"} onOpenChange={(next) => setPanel(next ? "keys" : null)} />

        <AlertDialog open={asking.open} onOpenChange={(next) => setAsking((now) => ({ ...now, open: next }))}>
          <AlertDialogContent data-density="compact" className={cn(look, "border-0 bg-surface")}>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {asking.ids.length === 1 ? "this issue" : `${asking.ids.length} issues`}?</AlertDialogTitle>
              <AlertDialogDescription>It goes for everyone. You can&apos;t undo this.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => remove(asking.ids, true)}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <p role="status" className="sr-only">
          {said}
        </p>
      </div>
    </TooltipProvider>
  )
}

type Actions = {
  edit: (ids: string[], field: FocusField, value: string) => void
  write: (edits: Edit[], label?: string) => Promise<boolean>
  /** A line for the activity, by you and now. */
  line: (kind: FocusActivity["kind"], more?: Partial<FocusActivity>) => FocusActivity
  create?: (values: FocusDraft) => Promise<boolean>
  remove?: (ids: string[]) => void
  subscribe: (ids: string[]) => void
  copy: (ids: string[], what: "link" | "key" | "branch" | "title") => void
  pick: (field: FocusField, ids: string[], at: Element, row: string | null) => void
  open: (id: string) => void
  startDraft?: (values: Partial<FocusDraft>) => void
  select: (id: string) => void
  /** Puts the focus back in the list. */
  land: (id: string | null) => void
}

/* The parts */

function Side({
  appName,
  logo,
  team,
  links,
  teamLinks,
  page,
  unread,
  onPage,
  onNavigate,
  onSignOut,
  onSearch,
  onKeys,
  onCreate,
}: {
  appName: string
  logo?: React.ReactNode
  team: FocusTeam
  links: FocusLinks[]
  teamLinks: FocusLinks["links"]
  page: FocusPage
  unread: number
  onPage: (page: FocusPage) => void
  onNavigate?: (href: string) => void
  onSignOut?: () => void
  onSearch: () => void
  onKeys: () => void
  onCreate?: () => void
}) {
  const [open, setOpen] = React.useState(true)
  const section = (part: FocusLinks, n: number) => (
    <SideSection key={part.title ?? n} title={part.title}>
      {part.links.map((link) => (
        <SideLink key={link.href + link.label} {...link} onNavigate={onNavigate} />
      ))}
    </SideSection>
  )

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <div className="flex h-[60px] shrink-0 items-center ps-[13px] pe-3">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn("flex h-7 min-w-0 items-center gap-1.5 rounded-[7px] px-1.5 focus-ring hover:bg-raised data-[state=open]:bg-raised", glow)}>
            {logo}
            <span className="truncate font-semibold">{appName}</span>
            <ChevronDownIcon size={12} play="none" className="shrink-0 text-ink-2" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" sideOffset={4} data-density="compact" className={menu}>
            <DropdownMenuItem onSelect={onKeys}>
              <CircleHelpIcon size={14} />
              Keyboard shortcuts
            </DropdownMenuItem>
            {onSignOut && (
              <>
                <DropdownMenuSeparator className="-mx-1.5 my-1.5" />
                <DropdownMenuItem onSelect={onSignOut}>
                  <LogOutIcon size={14} />
                  Log out
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="flex-1" />
        <Tip label="Search" keys="⌘ K">
          <button type="button" className={cn(quiet, "me-1 hover:bg-raised max-sm:size-10")} aria-label="Search and commands" onClick={onSearch}>
            <SearchIcon size={14} />
          </button>
        </Tip>
        {onCreate && (
          <Tip label="New issue" keys="C">
            <button type="button" className={cn(disc, "text-ink max-sm:size-10")} aria-label="New issue" onClick={onCreate}>
              <SquarePenIcon size={14} />
            </button>
          </Tip>
        )}
      </div>

      <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-px pb-4 [scrollbar-width:none]">
        <ul className="grid gap-px">
          <SideItem icon={<InboxIcon size={14} />} label="Inbox" active={page === "inbox"} count={unread} onClick={() => onPage("inbox")} />
          <SideItem icon={<LocateIcon size={14} />} label="My issues" active={page === "mine"} onClick={() => onPage("mine")} />
        </ul>
        {links.slice(0, 1).map(section)}
        <SideSection title="Your team">
          <li>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className={cn("flex h-7 w-full items-center gap-[7px] rounded-[7px] px-2.5 text-ink-2 focus-ring-inset hover:bg-raised hover:text-ink max-lg:h-10", glow)}
            >
              <TeamMark team={team} />
              <span className="truncate">{team.name}</span>
              <Caret open={open} />
            </button>
          </li>
          {open && (
            <>
              <SideItem icon={<CopyIcon size={14} />} label="Issues" nested active={page === "issues"} onClick={() => onPage("issues")} />
              {teamLinks.map((link) => (
                <SideLink key={link.href + link.label} {...link} nested onNavigate={onNavigate} />
              ))}
            </>
          )}
        </SideSection>
        {links.slice(1).map((part, n) => section(part, n + 1))}
      </nav>
      <div className="h-9 shrink-0 max-sm:hidden" />
    </div>
  )
}

function SideSection({ title, children }: { title?: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="mt-[17px]">
      {title && (
        <h2 className="mb-0.5">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={cn("flex h-7 items-center gap-1.5 rounded-[7px] px-[9px] text-[12px] text-ink-2 focus-ring-inset hover:bg-raised hover:text-ink max-lg:h-9", glow)}
          >
            {title}
            <Caret open={open} />
          </button>
        </h2>
      )}
      {open && <ul className="grid gap-px">{children}</ul>}
    </div>
  )
}

const sideRow = (nested?: boolean, active?: boolean) =>
  cn(
    "flex h-7 items-center gap-2 rounded-[7px] ps-2.5 pe-2 text-start focus-ring-inset max-lg:h-10",
    glow,
    nested ? "ms-[19px] w-[calc(100%-19px)] ps-[6px]" : "w-full",
    active ? "bg-raised text-ink" : "text-ink-2 hover:bg-raised hover:text-ink"
  )

function SideItem({ icon, label, active, nested, count, onClick }: { icon: React.ReactNode; label: string; active?: boolean; nested?: boolean; count?: number; onClick: () => void }) {
  return (
    <li>
      <button type="button" aria-current={active ? "page" : undefined} className={sideRow(nested, active)} onClick={onClick}>
        {icon}
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {!!count && (
          <span className="text-[12px] tabular-nums">
            {count}
            <span className="sr-only"> unread</span>
          </span>
        )}
      </button>
    </li>
  )
}

function SideLink({ label, href, icon, nested, onNavigate }: FocusLinks["links"][number] & { nested?: boolean; onNavigate?: (href: string) => void }) {
  if (!isSafe(href)) return null
  return (
    <li>
      <a href={href} onClick={(event) => followLink(event, href, onNavigate)} className={sideRow(nested)}>
        {icon}
        <span className="truncate">{label}</span>
      </a>
    </li>
  )
}

function PhoneBar({ page, unread, onPage, onSearch, onCreate }: { page: FocusPage; unread: number; onPage: (page: FocusPage) => void; onSearch: () => void; onCreate?: () => void }) {
  const item = (to: FocusPage, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      aria-label={label}
      aria-current={page === to ? "page" : undefined}
      onClick={() => onPage(to)}
      className={cn(round, "h-11 w-14", page === to ? "bg-fill text-ink" : "text-ink-2")}
    >
      {icon}
      {to === "inbox" && unread > 0 && <span className="absolute end-3.5 top-2.5 size-2 rounded-full bg-brand ring-2 ring-surface" />}
    </button>
  )
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 px-4 pb-[max(16px,env(safe-area-inset-bottom))] *:pointer-events-auto sm:hidden">
      <nav aria-label="Pages" className="flex items-center rounded-full bg-surface p-1 shadow-(--elev-pop)">
        {item("inbox", "Inbox", <InboxIcon size={20} />)}
        {item("mine", "My issues", <LocateIcon size={20} />)}
        {item("issues", "Issues", <CopyIcon size={20} />)}
        <button type="button" aria-label="Search and commands" onClick={onSearch} className={cn(round, "h-11 w-14 text-ink-2")}>
          <SearchIcon size={20} />
        </button>
      </nav>
      {onCreate && (
        <button type="button" aria-label="New issue" onClick={onCreate} className={cn(round, "size-[52px] bg-surface text-ink shadow-(--elev-pop)")}>
          <SquarePenIcon size={20} />
        </button>
      )}
    </div>
  )
}

const TABS: Record<Exclude<FocusPage, "inbox">, [FocusTab, string][]> = {
  issues: [
    ["all", "All issues"],
    ["active", "Active"],
    ["backlog", "Backlog"],
  ],
  mine: [
    ["assigned", "Assigned"],
    ["created", "Created"],
    ["subscribed", "Subscribed"],
  ],
}

function ListPage({
  page,
  tab,
  team,
  desk,
  issues,
  inTab,
  shown,
  groups,
  folded,
  selected,
  chosen,
  filters,
  query,
  display,
  panel,
  insight,
  loading,
  error,
  top,
  actions,
  canEdit,
  onRetry,
  onTab,
  onMenu,
  onFilters,
  onQuery,
  onDisplay,
  onPanel,
  onInsight,
  onSelect,
  onCommand,
  onPress,
  onPoint,
  onLeave,
  onMove,
  onTop,
}: {
  page: Exclude<FocusPage, "inbox">
  tab: FocusTab
  team: FocusTeam
  desk: Desk
  issues: FocusIssue[]
  inTab: FocusIssue[]
  shown: FocusIssue[]
  groups: Group[]
  folded: string[]
  selected: ReadonlySet<string>
  chosen: string[]
  filters: FocusFilter[]
  query: string | null
  display: FocusDisplay
  panel: FocusPanel | null
  insight: boolean
  loading: boolean
  error?: string
  /** How far the list was scrolled the last time. */
  top: React.RefObject<number>
  actions: Actions
  canEdit: boolean
  onRetry?: () => void
  onTab: (tab: FocusTab) => void
  onMenu: () => void
  onFilters: (filters: FocusFilter[]) => void
  onQuery: (query: string | null) => void
  onDisplay: (display: Partial<FocusDisplay>) => void
  onPanel: (panel: FocusPanel | null) => void
  onInsight: () => void
  onSelect: (ids: string[]) => void
  onCommand: () => void
  onPress: (event: React.MouseEvent) => void
  onPoint: (event: React.PointerEvent) => void
  onLeave: () => void
  onMove: (ids: string[], to: string, from: string, before: string | null) => void
  onTop: (top: number) => void
}) {
  const scroller = React.useRef<HTMLDivElement>(null)
  const [about, setAbout] = React.useState<{ ids: string[]; row: string | null; shift: number }>({ ids: NONE, row: null, shift: 0 })
  const drag = useDrag({
    on: canEdit,
    scroller,
    idsOf: (id) => (selected.has(id) ? chosen : [id]),
    nextOf: (group, id) => {
      const list = groups.find((g) => g.id === group)?.issues ?? []
      return list[list.findIndex((i) => i.id === id) + 1]?.id ?? null
    },
    onDrop: onMove,
  })
  const board = display.layout === "board"
  const ready = !loading && !error
  const changed = (Object.keys(DISPLAY) as (keyof FocusDisplay)[]).some((key) => String(display[key]) !== String(DISPLAY[key]))
  const hidden = inTab.length - shown.length

  React.useLayoutEffect(() => {
    if (ready && scroller.current) scroller.current.scrollTop = top.current
  }, [ready, top, tab, board])

  /** Who a right click is about. Anywhere else the browser keeps its own menu. */
  const aimAt = (event: React.MouseEvent, clear = true) => {
    const id = (event.target as Element).closest<HTMLElement>("[data-issue]")?.dataset.issue
    if (!id || !(event.target instanceof Element)) return event.stopPropagation()
    if (clear && !selected.has(id) && chosen.length) onSelect(NONE)
    /* On a phone neither side has room, so it moves over as far as it has to. */
    const over = event.clientX - MENU < 8 ? window.innerWidth - 8 - MENU - event.clientX : 0
    setAbout({ ids: selected.has(id) ? chosen : [id], row: id, shift: Math.min(0, over) })
  }
  const parts = { issues, groups, folded, selected, display, desk, tab, drag, canAdd: !!actions.startDraft }

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex h-11 shrink-0 items-center gap-2.5 border-b border-line-soft ps-[19px] pe-2 max-sm:h-14 max-sm:border-0 max-sm:ps-4 max-sm:pe-3">
        <button type="button" className={cn(disc, "-ms-2 size-7 max-sm:ms-0 max-sm:size-10 lg:hidden")} aria-label="Open the menu" onClick={onMenu}>
          <MenuIcon size={16} />
        </button>
        <span className="flex min-w-0 items-center gap-2.5 max-sm:text-[20px] max-sm:font-semibold max-sm:tracking-[-0.01em]">
          {page === "issues" ? <TeamMark team={team} /> : <LocateIcon size={14} play="none" className="shrink-0 text-ink-2" />}
          <span className="truncate">{page === "issues" ? team.name : "My issues"}</span>
        </span>
      </header>

      <div className="flex h-[43px] shrink-0 items-center gap-1.5 ps-[7px] pe-2 max-sm:h-13 max-sm:ps-4 max-sm:pe-3">
        <div role="tablist" aria-label="Which issues" className="-m-1 flex min-w-0 gap-[6.4px] overflow-x-auto p-1 [scrollbar-width:none]">
          {TABS[page].map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              tabIndex={tab === value ? 0 : -1}
              onClick={() => onTab(value)}
              onKeyDown={(event) => {
                const list = [...event.currentTarget.parentElement!.children] as HTMLElement[]
                const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
                const next = step && list[(list.indexOf(event.currentTarget) + step + list.length) % list.length]
                if (!next) return
                event.preventDefault()
                event.stopPropagation()
                next.focus()
                next.click()
              }}
              className={cn(pill, "max-sm:h-9 max-sm:px-3.5 max-sm:text-[14px]", tab === value ? "bg-fill text-ink" : "bg-field text-ink-2 hover:bg-hover hover:text-ink")}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="min-w-0 flex-1" />
        {ready && (
          <>
            {query !== null && <Search value={query} onChange={onQuery} />}
            <FilterMenu
              open={panel === "filter"}
              onOpenChange={(next) => onPanel(next ? "filter" : null)}
              desk={desk}
              issues={inTab}
              filters={filters}
              onFilters={onFilters}
            />
            <DisplayMenu
              open={panel === "display"}
              onOpenChange={(next) => onPanel(next ? "display" : null)}
              display={display}
              changed={changed}
              onDisplay={(next) => {
                onDisplay(next)
                if (next.grouping || next.ordering) scroller.current?.scrollTo(0, 0)
              }}
            />
            <Tip label={insight ? "Close the side panel" : "Open the side panel"}>
              <button type="button" className={cn(disc, "max-md:hidden", insight && "bg-fill text-ink")} aria-label="Side panel" aria-pressed={insight} onClick={onInsight}>
                <PanelLeftIcon size={14} className="-scale-x-100 rtl:scale-x-100" />
              </button>
            </Tip>
          </>
        )}
      </div>

      {ready && filters.length > 0 && (
        <div className="flex min-h-[54px] shrink-0 flex-wrap items-start gap-x-1.5 gap-y-2 px-2.5 pt-2.5 pb-5 max-sm:flex-nowrap max-sm:items-center max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-3 max-sm:[scrollbar-width:none]">
          {filters.map((filter) => (
            <FilterChip
              key={filter.field}
              filter={filter}
              desk={desk}
              issues={inTab}
              onChange={(next) => onFilters(filters.flatMap((f) => (f.field !== filter.field ? f : (next ?? []))))}
            />
          ))}
          <button type="button" className={cn(quiet, "size-6 max-sm:size-10")} aria-label="Add a filter" onClick={() => onPanel("filter")}>
            <PlusIcon size={14} />
          </button>
          <span className="flex-1" />
          <button type="button" className={cn(chip, "border-transparent bg-transparent hover:bg-hover hover:text-ink max-sm:h-10")} onClick={() => onFilters(NONE)}>
            Clear
          </button>
        </div>
      )}

      {loading ? (
        <Bones />
      ) : error ? (
        <Blank
          title="The issues did not load"
          text={error}
          mark={<TriangleAlertIcon size={20} play="mount" />}
          action={onRetry && { label: "Try again", icon: <RotateCcwIcon size={14} />, run: onRetry }}
        />
      ) : (
        <div className="flex min-h-0 flex-1">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div
                className="flex min-h-0 min-w-0 flex-1"
                onClickCapture={drag.onClickCapture}
                onClick={onPress}
                onPointerDown={(event) => {
                  drag.onPointerDown(event)
                  /* A long touch opens the menu too. */
                  if (event.pointerType !== "mouse") aimAt(event, false)
                }}
                onPointerMove={onPoint}
                onPointerLeave={onLeave}
                onContextMenuCapture={(event) => aimAt(event)}
              >
                {!shown.length && !(board || display.emptyGroups) ? (
                  filters.length || query || (hidden > 0 && inTab.length) ? (
                    <Blank
                      title="No issues match"
                      text={`${count(inTab.length, "issue")} hidden by what you filter or show.`}
                      action={{
                        label: "Show them",
                        run: () => {
                          onFilters(NONE)
                          onQuery(null)
                          onDisplay({ completed: "all", subIssues: true })
                        },
                      }}
                    />
                  ) : (
                    <Blank
                      title={EMPTY[tab][0]}
                      text={tab === "all" && !actions.startDraft ? "They show here once there are any." : EMPTY[tab][1]}
                      action={actions.startDraft && page === "issues" ? { label: "New issue", icon: <PlusIcon size={14} />, keys: "C", run: () => actions.startDraft?.({}) } : undefined}
                    />
                  )
                ) : board ? (
                  <Board {...parts} ref={scroller} />
                ) : (
                  <Table {...parts} ref={scroller} onScroll={(event) => onTop(event.currentTarget.scrollTop)}>
                    {hidden > 0 && (filters.length > 0 || !!query) && (
                      <div role="row">
                        <div role="gridcell" className="flex h-14 items-center justify-center gap-2 text-[12px] text-ink-2">
                          {count(hidden, "issue")} hidden
                          <button
                            type="button"
                            className={cn(chip, "gap-1 hover:bg-hover hover:text-ink")}
                            onClick={() => {
                              onFilters(NONE)
                              onQuery(null)
                            }}
                          >
                            Clear filters
                            <XIcon size={12} />
                          </button>
                        </div>
                      </div>
                    )}
                  </Table>
                )}
              </div>
            </ContextMenuTrigger>
            <IssueMenu about={about} issues={issues} desk={desk} actions={actions} canEdit={canEdit} />
          </ContextMenu>
          {insight && <Insight issues={shown} all={inTab} desk={desk} filters={filters} onFilters={onFilters} />}
        </div>
      )}

      {ready && chosen.length > 0 && (
        <div
          role="toolbar"
          aria-label="Selected issues"
          data-bar
          className="absolute inset-x-0 bottom-[14px] z-20 mx-auto flex h-[45px] w-fit max-sm:h-14 animate-in items-center gap-1.5 rounded-full bg-surface p-2 shadow-(--elev-pop) duration-150 ease-out fade-in-0 slide-in-from-bottom-3 motion-reduce:[--tw-enter-translate-y:0]! max-sm:bottom-24"
        >
          <span className={cn(pill, "gap-1.5 bg-field max-sm:shadow-none")}>
            {chosen.length} <span className="max-sm:sr-only">selected</span>
          </span>
          <Tip label="Clear the selection" keys="Esc">
            <button type="button" className={cn(disc, "text-ink max-sm:size-10")} aria-label="Clear the selection" onClick={() => onSelect(NONE)}>
              <XIcon size={14} />
            </button>
          </Tip>
          <span className="mx-1 h-5 w-px bg-line-strong" />
          {canEdit &&
            (["status", "assignee", "priority"] as const).map((field) => (
              <Tip key={field} label={FIELDS[field].name} keys={FIELDS[field].keys}>
                <button
                  type="button"
                  data-act={field}
                  className={cn(disc, "size-10 text-ink sm:hidden")}
                  aria-label={FIELDS[field].name}
                  onClick={(event) => actions.pick(field, chosen, event.currentTarget, null)}
                >
                  {fieldIcon(field)}
                </button>
              </Tip>
            ))}
          <button type="button" className={cn(pill, "bg-field hover:bg-hover max-sm:h-10")} onClick={onCommand}>
            <CommandIcon size={14} />
            <span className="max-[359px]:sr-only">Actions</span>
          </button>
        </div>
      )}
      {drag.ghost}
    </div>
  )
}

const EMPTY: Record<FocusTab, [string, string]> = {
  all: ["No issues yet", "Write down the first thing that has to be done. Everything else starts from there."],
  active: ["Nothing is going on", "Issues that are planned or started show here."],
  backlog: ["The backlog is empty", "Ideas and bugs nobody planned yet wait here."],
  assigned: ["Nothing is assigned to you", "Press I on an issue to take it."],
  created: ["You have not made an issue yet", "The ones you write show here."],
  subscribed: ["You follow nothing yet", "Press Shift and S on an issue to hear about it."],
}

type Parts = {
  issues: FocusIssue[]
  groups: Group[]
  folded: string[]
  selected: ReadonlySet<string>
  display: FocusDisplay
  desk: Desk
  tab: FocusTab
  drag: Drag
  canAdd: boolean
}

/** What a row says about other issues: its parent, and how many parts are done. */
function useFamily(issues: FocusIssue[], desk: Desk) {
  return React.useMemo(() => {
    const byId = new Map(issues.map((i) => [i.id, i]))
    const parts = new Map<string, [done: number, all: number]>()
    for (const issue of issues) {
      if (!issue.parent) continue
      const [done, all] = parts.get(issue.parent) ?? [0, 0]
      parts.set(issue.parent, [done + Number(isDone(issue, desk)), all + 1])
    }
    return { byId, parts }
  }, [issues, desk])
}

/** One stop for Tab. Coming in lands on the row somebody was at, going out leaves the whole list. */
const roving = {
  tabIndex: 0,
  onFocus: (event: React.FocusEvent<HTMLElement>) => {
    const grid = event.currentTarget
    if (event.target === grid) grid.querySelector<HTMLElement>("[data-issue]")?.focus()
    grid.tabIndex = -1
  },
  onBlur: (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.tabIndex = 0
  },
}

function Table({
  issues,
  groups,
  folded,
  selected,
  display,
  desk,
  drag,
  canAdd,
  children,
  ref,
  onScroll,
}: Parts & { children?: React.ReactNode; ref: React.Ref<HTMLDivElement>; onScroll: (event: React.UIEvent<HTMLDivElement>) => void }) {
  const { byId, parts } = useFamily(issues, desk)
  const show = React.useMemo(() => new Set(display.properties), [display.properties])
  const wide = issues.reduce((most, i) => Math.max(most, i.key.length), 4)
  const manual = display.ordering === "manual"

  return (
    <div
      ref={ref}
      role="grid"
      aria-label="Issues"
      aria-multiselectable
      onScroll={onScroll}
      style={{ "--key": `${wide}ch` } as React.CSSProperties}
      className="@container/list relative min-w-0 flex-1 overflow-y-auto overscroll-contain px-[7px] pb-24 outline-none [scrollbar-width:thin] [[data-keys]_&]:[--at:transparent] max-sm:px-0 max-sm:pb-28"
      {...roving}
    >
      {groups.map((group) => {
        const closed = folded.includes(group.id)
        const over = drag.over?.group === group.id
        return (
          <div key={group.id} role="rowgroup" aria-label={group.name} data-drop={group.id} className="relative">
            {display.grouping !== "none" && (
              <div role="row" className="sticky top-0 z-10 bg-page pb-0.5">
                <div
                  role="gridcell"
                  className="flex h-9 items-center rounded-[8px] bg-(--head) bg-linear-to-r from-[color-mix(in_srgb,var(--tint),var(--head)_98%)] to-(--head) to-60% ps-[7px] pe-2 max-sm:h-11 max-sm:rounded-none max-sm:bg-page max-sm:bg-none max-sm:ps-2"
                  style={{ "--tint": group.tint ?? "var(--todo)" } as React.CSSProperties}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    data-act="fold"
                    data-id={group.id}
                    aria-expanded={!closed}
                    className="flex h-7 min-w-0 items-center rounded-[6px] focus-ring-inset max-sm:h-11"
                  >
                    <span className="grid w-[22px] place-items-center text-ink-3">
                      <Caret open={!closed} still />
                    </span>
                    <span className="grid w-[30px] place-items-center">{group.icon}</span>
                    <span className="ms-[2px] truncate">{group.name}</span>
                    <span className="ms-2 text-ink-2 tabular-nums">{group.issues.length}</span>
                  </button>
                  <span className="flex-1" />
                  {canAdd && (
                    <button type="button" tabIndex={-1} data-act="add" data-id={group.id} aria-label={`New issue in ${group.name}`} className={cn(quiet, "max-sm:size-10")}>
                      <PlusIcon size={14} />
                    </button>
                  )}
                </div>
                {over && !manual && <span className="pointer-events-none absolute inset-x-0 top-0 h-9 rounded-[8px] ring-2 ring-brand ring-inset" />}
              </div>
            )}
            {!closed && (
              <div role="presentation" className="pb-0.5 max-sm:border-b max-sm:border-line-soft">
                {group.issues.map((issue) => (
                  <Row
                    key={issue.id}
                    issue={issue}
                    parent={byId.get(issue.parent ?? "")}
                    done={parts.get(issue.id)?.[0]}
                    all={parts.get(issue.id)?.[1]}
                    selected={selected.has(issue.id)}
                    show={show}
                    desk={desk}
                    line={manual && over && drag.over?.before === issue.id}
                    away={drag.ids.includes(issue.id)}
                  />
                ))}
                {manual && over && drag.over?.before === null && <span className="pointer-events-none absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-brand" />}
              </div>
            )}
          </div>
        )
      })}
      {children}
    </div>
  )
}

const cell = cn("grid shrink-0 place-items-center rounded-[6px] text-ink-2 focus-ring-inset hover:bg-hover", glow)

const Row = React.memo(function Row({
  issue,
  parent,
  done = 0,
  all = 0,
  selected,
  show,
  desk,
  line,
  away,
}: {
  issue: FocusIssue
  parent?: FocusIssue
  done?: number
  all?: number
  selected: boolean
  show: ReadonlySet<FocusProperty>
  desk: Desk
  line: boolean
  away: boolean
}) {
  const project = desk.project(issue.project)
  const status = desk.status(issue.status)
  return (
    <div
      role="row"
      data-issue={issue.id}
      data-title={issue.title}
      tabIndex={-1}
      aria-selected={selected}
      className={cn(
        "group/row relative flex h-11 items-center rounded-[8px] ps-1.5 pe-[19px] select-none focus-ring-inset [contain-intrinsic-size:auto_44px] [content-visibility:auto] max-sm:h-12 max-sm:rounded-none max-sm:ps-3 max-sm:pe-4",
        glow,
        selected ? "bg-(--picked)" : "focus-within:bg-(--point)! hover:bg-(--at,var(--point))",
        away && "opacity-40"
      )}
    >
      {line && <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 rounded-full bg-brand" />}
      <span role="gridcell" className="max-sm:hidden">
        <button
          type="button"
          role="checkbox"
          aria-checked={selected}
          tabIndex={-1}
          data-act="select"
          aria-label={`Select ${issue.key}`}
          className={cn("grid size-6 place-items-center rounded-[6px] opacity-0 group-focus-within/row:opacity-100 group-hover/row:opacity-100 focus-ring-inset", selected && "opacity-100")}
        >
          <Box on={selected} />
        </button>
      </span>
      {show.has("priority") && (
        <span role="gridcell" className="max-sm:hidden">
          <Prop field="priority" value={PRIORITIES[issue.priority]} on={desk.canEdit} className={cn(cell, "h-7 w-[26px]")}>
            <PriorityMark level={issue.priority} />
          </Prop>
        </span>
      )}
      {show.has("key") && (
        <span role="gridcell" className="ms-[3px] w-(--key) shrink-0 font-[450] whitespace-nowrap text-ink-2 tabular-nums max-sm:order-2 max-sm:ms-0.5 max-sm:me-2 max-sm:w-auto max-sm:text-[14px]">
          {issue.key}
        </span>
      )}
      {show.has("status") && (
        <span role="gridcell" className="ms-1 max-sm:order-1 max-sm:-ms-1">
          <Prop field="status" value={status.name} on={desk.canEdit} className={cn(cell, "h-7 w-[26px] max-sm:h-11 max-sm:w-10")}>
            <StatusMark status={status} />
          </Prop>
        </span>
      )}
      <span role="gridcell" className="ms-[2px] flex min-w-0 flex-1 items-center max-sm:order-3 max-sm:ms-0">
        <span className="min-w-0 truncate max-sm:text-[15px]">{issue.title}</span>
        {all > 0 && (
          <span className={cn(chip, "ms-2 gap-1 max-sm:hidden")}>
            <Ring done={done} all={all} />
            {done}/{all}
          </span>
        )}
        {parent && (
          <span className="flex min-w-0 shrink-[4] items-center text-ink-2 @max-[640px]/list:hidden">
            <ChevronRightIcon size={12} play="none" className="mx-1.5 shrink-0 rtl:-scale-x-100" />
            <button type="button" tabIndex={-1} data-act="parent" data-id={parent.id} className="min-w-0 truncate rounded-[4px] focus-ring-inset hover:text-ink">
              {parent.title}
            </button>
          </span>
        )}
      </span>
      <span role="gridcell" className="ms-3 flex shrink-0 items-center gap-1 max-sm:hidden">
        {show.has("labels") && !!issue.labels?.length && <LabelPills issue={issue} desk={desk} className="@max-[760px]/list:hidden" />}
        {show.has("project") && project && (
          <Prop field="project" value={project.name} on={desk.canEdit} className={cn(chip, "hover:bg-hover hover:text-ink @max-[1000px]/list:max-w-[170px] @max-[620px]/list:hidden")}>
            <ProjectMark project={project} />
            <span className="truncate">{project.name}</span>
          </Prop>
        )}
        {show.has("due") && issue.due && <DuePill issue={issue} desk={desk} />}
        {show.has("estimate") && !!issue.estimate && (
          <Prop field="estimate" value={count(issue.estimate, "point")} on={desk.canEdit} className={cn(cell, "flex h-6 items-center gap-1 rounded-full px-1.5 text-[12px] font-[450] tabular-nums hover:text-ink")}>
            <Mountain />
            {issue.estimate}
          </Prop>
        )}
      </span>
      {show.has("assignee") && (
        <span role="gridcell" className="ms-1 max-sm:order-4 max-sm:ms-2">
          <Prop field="assignee" value={desk.person(issue.assignee)?.name ?? "Nobody"} on={desk.canEdit} className={cn(cell, "size-[26px] rounded-full max-sm:h-11 max-sm:w-9")}>
            <Face person={desk.person(issue.assignee)} />
          </Prop>
        </span>
      )}
      {(["created", "updated"] as const).map(
        (field) =>
          show.has(field) && (
            <span key={field} role="gridcell" className="min-w-[44px] shrink-0 text-end text-[12px] font-[450] whitespace-nowrap text-ink-2 tabular-nums max-sm:hidden">
              <span className="sr-only">{field === "created" ? "Created " : "Updated "}</span>
              {desk.when(field === "created" ? issue.createdAt : (issue.updatedAt ?? issue.createdAt))}
            </span>
          )
      )}
    </div>
  )
})

/** The mark of a property in a row. It opens the picker, through the one handler on the list. */
function Prop({ field, value, on, className, children }: { field: FocusField; value: string; on: boolean; className?: string; children: React.ReactNode }) {
  const label = `${FIELDS[field].name}: ${value}`
  return on ? (
    <button type="button" tabIndex={-1} data-act={field} aria-label={label} aria-haspopup="dialog" title={label} className={className}>
      {children}
    </button>
  ) : (
    <span role="img" aria-label={label} className={cn(className, "pointer-events-none")}>
      {children}
    </span>
  )
}

function LabelPills({ issue, desk, className }: { issue: FocusIssue; desk: Desk; className?: string }) {
  const all = (issue.labels ?? NONE).flatMap((id) => desk.label(id) ?? [])
  if (!all.length) return null
  return (
    <span className={cn("flex items-center gap-1", className)}>
      {all.length > 3 ? (
        <Prop field="label" value={all.map((l) => l.name).join(", ")} on={desk.canEdit} className={cn(chip, "hover:bg-hover hover:text-ink")}>
          <span className="flex">
            {all.slice(0, 3).map((l) => (
              <Dot key={l.id} color={l.color} className="-ms-1 ring-2 ring-page first:ms-0" />
            ))}
          </span>
          {all.length} labels
        </Prop>
      ) : (
        all.map((l) => (
          <Prop key={l.id} field="label" value={l.name} on={desk.canEdit} className={cn(chip, "gap-[9px] px-[10px] hover:bg-hover hover:text-ink")}>
            <Dot color={l.color} />
            {l.name}
          </Prop>
        ))
      )}
    </span>
  )
}

function DuePill({ issue, desk, className }: { issue: FocusIssue; desk: Desk; className?: string }) {
  const state = dueState(issue, desk)
  return (
    <Prop
      field="due"
      value={`${dueName(issue.due!)}${state === "late" ? ", overdue" : state === "soon" ? ", soon" : ""}`}
      on={desk.canEdit}
      className={cn(chip, "hover:bg-hover hover:text-ink", className)}
    >
      <DueMark state={state} />
      {dueName(issue.due!)}
    </Prop>
  )
}

function Board({ issues, groups, folded, selected, display, desk, tab, drag, canAdd, ref }: Parts & { ref: React.Ref<HTMLDivElement> }) {
  const { byId, parts } = useFamily(issues, desk)
  const show = React.useMemo(() => new Set(display.properties), [display.properties])
  const manual = display.ordering === "manual"
  /* An empty column is a line at the end, so the full ones stay close. You can still drop on it. */
  const isHidden = (g: Group) => folded.includes(g.id) || (!g.issues.length && !display.emptyGroups && display.grouping !== "none")
  const hidden = groups.filter(isHidden)

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`Board, ${tab}`}
      className="flex min-w-0 flex-1 gap-2 overflow-x-auto overflow-y-hidden overscroll-contain px-2 pt-[5px] outline-none [scrollbar-width:thin] [[data-keys]_&]:[--at:var(--surface)]"
      {...roving}
    >
      {groups.map((group) => {
        if (isHidden(group)) return null
        const over = drag.over?.group === group.id
        return (
          <section
            key={group.id}
            aria-label={`${group.name}, ${count(group.issues.length, "issue")}`}
            data-drop={group.id}
            className={cn("relative flex w-[340px] shrink-0 flex-col rounded-t-[8px] bg-linear-to-b from-(--column) to-page max-sm:w-[84vw]", glow, over && !manual && "from-(--picked)")}
          >
            <header className="flex h-11 shrink-0 items-center ps-[15px] pe-2">
              {group.icon}
              <h2 className="ms-2.5 truncate">{group.name}</h2>
              <span className="ms-2 text-ink-2 tabular-nums">{group.issues.length}</span>
              <span className="flex-1" />
              <button type="button" data-act="fold" data-id={group.id} aria-label={`Hide ${group.name}`} title="Hide this column" className={cn(quiet, "max-sm:size-10")}>
                <PanelLeftIcon size={14} />
              </button>
              {canAdd && (
                <button type="button" data-act="add" data-id={group.id} aria-label={`New issue in ${group.name}`} className={cn(quiet, "max-sm:size-10")}>
                  <PlusIcon size={14} />
                </button>
              )}
            </header>
            <ul data-scroll className="grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start gap-2 overflow-y-auto overscroll-contain px-[9px] pt-[9px] pb-24 [scrollbar-width:none]">
              {group.issues.map((issue) => (
                <li key={issue.id} className="relative [contain-intrinsic-size:auto_120px] [content-visibility:auto]">
                  {manual && over && drag.over?.before === issue.id && <span className="absolute inset-x-0 -top-px z-10 h-0.5 rounded-full bg-brand" />}
                  <Card
                    issue={issue}
                    parent={byId.get(issue.parent ?? "")}
                    done={parts.get(issue.id)?.[0]}
                    all={parts.get(issue.id)?.[1]}
                    selected={selected.has(issue.id)}
                    show={show}
                    desk={desk}
                    away={drag.ids.includes(issue.id)}
                  />
                </li>
              ))}
              {manual && over && drag.over?.before === null && <li aria-hidden className="h-0.5 rounded-full bg-brand" />}
            </ul>
          </section>
        )
      })}
      {hidden.length > 0 && (
        <section aria-label="Hidden columns" className="w-[260px] shrink-0">
          <h2 className="flex h-11 items-center px-2 text-ink-2">Hidden columns</h2>
          <ul className="grid gap-1.5 pt-[9px]">
            {hidden.map((group) => (
              <li key={group.id} data-drop={group.id}>
                <button
                  type="button"
                  data-act={group.issues.length ? "fold" : canAdd ? "add" : undefined}
                  data-id={group.id}
                  disabled={!group.issues.length && !canAdd}
                  aria-label={group.issues.length ? `Show ${group.name}` : `New issue in ${group.name}`}
                  className={cn(
                    "flex h-9 w-full items-center gap-2.5 rounded-[8px] bg-surface px-3 shadow-(--elev-card) focus-ring hover:bg-hover max-sm:h-11",
                    glow,
                    drag.over?.group === group.id && "bg-(--picked)"
                  )}
                >
                  {group.icon}
                  <span className="min-w-0 flex-1 truncate text-start">{group.name}</span>
                  <span className="text-ink-2 tabular-nums">{group.issues.length}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

const Card = React.memo(function Card({
  issue,
  parent,
  done = 0,
  all = 0,
  selected,
  show,
  desk,
  away,
}: {
  issue: FocusIssue
  parent?: FocusIssue
  done?: number
  all?: number
  selected: boolean
  show: ReadonlySet<FocusProperty>
  desk: Desk
  away?: boolean
}) {
  const project = desk.project(issue.project)
  const status = desk.status(issue.status)
  const chips = (show.has("priority") || (show.has("labels") && issue.labels?.length) || (show.has("project") && project) || (show.has("due") && issue.due) || all > 0) as boolean
  return (
    <div
      role="group"
      data-issue={issue.id}
      data-title={issue.title}
      tabIndex={-1}
      aria-label={`${issue.key} ${issue.title}, ${status.name}${selected ? ", selected" : ""}`}
      className={cn(
        "rounded-[8px] px-[11px] pt-2 pb-[11px] max-sm:[&_[data-act]]:pointer-events-none [--pill:transparent] shadow-(--elev-card) select-none focus-ring",
        glow,
        selected ? "bg-(--picked)" : "bg-surface hover:bg-(--at,var(--hover))",
        away && "opacity-40"
      )}
    >
      <div className="flex h-4 items-center gap-1 text-[12px] font-[450] text-ink-2">
        {show.has("key") && <span className="shrink-0 whitespace-nowrap tabular-nums">{issue.key}</span>}
        {parent && (
          <>
            <ChevronRightIcon size={12} play="none" className="shrink-0 rtl:-scale-x-100" />
            <button type="button" tabIndex={-1} data-act="parent" data-id={parent.id} className="min-w-0 truncate rounded-[4px] focus-ring-inset hover:text-ink">
              {parent.title}
            </button>
          </>
        )}
        <span className="flex-1" />
        {show.has("assignee") && (
          <Prop field="assignee" value={desk.person(issue.assignee)?.name ?? "Nobody"} on={desk.canEdit} className={cn(cell, "-me-1 size-[26px] rounded-full")}>
            <Face person={desk.person(issue.assignee)} />
          </Prop>
        )}
      </div>
      <div className="flex items-start">
        {show.has("status") && (
          <Prop field="status" value={status.name} on={desk.canEdit} className={cn(cell, "-ms-[7px] size-[26px]")}>
            <StatusMark status={status} />
          </Prop>
        )}
        <span className="line-clamp-2 py-[3px] leading-5 wrap-anywhere">{issue.title}</span>
      </div>
      {chips && (
        <div className="-ms-1 mt-[5px] flex flex-wrap items-center gap-1">
          {show.has("priority") && (
            <Prop field="priority" value={PRIORITIES[issue.priority]} on={desk.canEdit} className={cn(chip, "px-[5px] hover:bg-hover")}>
              <PriorityMark level={issue.priority} />
            </Prop>
          )}
          {all > 0 && (
            <span className={cn(chip, "gap-1")}>
              <Ring done={done} all={all} />
              {done}/{all}
            </span>
          )}
          {show.has("labels") && <LabelPills issue={issue} desk={desk} />}
          {show.has("project") && project && (
            <Prop field="project" value={project.name} on={desk.canEdit} className={cn(chip, "max-w-full hover:bg-hover hover:text-ink")}>
              <ProjectMark project={project} />
              <span className="truncate">{project.name}</span>
            </Prop>
          )}
          {show.has("due") && issue.due && <DuePill issue={issue} desk={desk} />}
          {show.has("estimate") && !!issue.estimate && (
            <Prop field="estimate" value={count(issue.estimate, "point")} on={desk.canEdit} className={cn(chip, "gap-1 hover:bg-hover hover:text-ink")}>
              <Mountain />
              {issue.estimate}
            </Prop>
          )}
        </div>
      )}
      {show.has("created") && <p className="mt-[9px] text-[12px] font-[450] text-ink-2">Created {desk.when(issue.createdAt)}</p>}
      {show.has("updated") && <p className="mt-1 text-[12px] font-[450] text-ink-2">Updated {desk.when(issue.updatedAt ?? issue.createdAt)}</p>}
    </div>
  )
})

type Drag = { ids: string[]; over: { group: string; before: string | null } | null }

/**
 * Carries rows and cards with the pointer. With a finger it starts after a
 * short hold, so a swipe still scrolls. Esc puts everything back. The one that
 * follows the pointer is moved by hand, so nothing renders for a move that
 * stays over the same place.
 */
function useDrag({
  on,
  scroller,
  idsOf,
  nextOf,
  onDrop,
}: {
  on: boolean
  scroller: React.RefObject<HTMLDivElement | null>
  idsOf: (id: string) => string[]
  nextOf: (group: string, id: string) => string | null
  onDrop: (ids: string[], to: string, from: string, before: string | null) => void
}) {
  const [state, setState] = React.useState<(Drag & { width: number; text: string }) | null>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const stop = React.useRef<(() => void) | null>(null)
  const moved = React.useRef(false)
  const at = React.useRef({ x: 0, y: 0 })
  React.useEffect(() => () => stop.current?.(), [])
  const place = () => ghost.current?.style.setProperty("translate", `${at.current.x}px ${at.current.y}px`)
  React.useLayoutEffect(place, [state])

  const latest = React.useRef({ idsOf, nextOf, onDrop })
  React.useLayoutEffect(() => {
    latest.current = { idsOf, nextOf, onDrop }
  })

  function onPointerDown(event: React.PointerEvent) {
    moved.current = false
    const el = event.target as Element
    const row = el.closest<HTMLElement>("[data-issue]")
    if (!on || !row || event.button || event.ctrlKey || el.closest("[data-act=select],input,textarea")) return
    const [id, from] = [row.dataset.issue!, row.closest<HTMLElement>("[data-drop]")!.dataset.drop!]
    const [startX, startY, pointer, touch] = [event.clientX, event.clientY, event.pointerId, event.pointerType !== "mouse"]
    let armed = !touch
    let live = false
    let over: Drag["over"] = null
    let ids: string[] = []
    let frame = 0
    const hold = touch ? setTimeout(() => (armed = true), 280) : undefined
    const quit = new AbortController()
    const end = (drop: boolean) => {
      clearTimeout(hold)
      cancelAnimationFrame(frame)
      quit.abort()
      stop.current = null
      document.documentElement.style.removeProperty("cursor")
      if (!live) return
      setState(null)
      if (drop && over) latest.current.onDrop(ids, over.group, from, over.before)
    }
    const look = () => {
      const under = document.elementFromPoint(at.current.x, at.current.y)
      const group = under?.closest<HTMLElement>("[data-drop]")?.dataset.drop
      const on = under?.closest<HTMLElement>("[data-issue]")
      let next: Drag["over"] = null
      if (group !== undefined) {
        const box = on?.getBoundingClientRect()
        const above = box && at.current.y < box.top + box.height / 2
        next = { group, before: on ? (above ? on.dataset.issue! : latest.current.nextOf(group, on.dataset.issue!)) : null }
      }
      if (next?.group === over?.group && next?.before === over?.before) return
      over = next
      setState((s) => s && { ...s, over })
    }
    /* Near an edge it scrolls, faster the closer you are. */
    const scroll = () => {
      frame = requestAnimationFrame(scroll)
      const under = document.elementFromPoint(at.current.x, at.current.y)
      for (const box of new Set([scroller.current, under?.closest("[data-scroll]")])) {
        if (!box) continue
        const r = box.getBoundingClientRect()
        const pull = (p: number, low: number, high: number) => (p < low + 48 ? p - low - 48 : p > high - 48 ? p - high + 48 : 0) / 4
        const [x, y] = [box.scrollLeft, box.scrollTop]
        box.scrollBy(box.scrollWidth > box.clientWidth ? pull(at.current.x, r.left, r.right) : 0, pull(at.current.y, r.top, r.bottom))
        if (x !== box.scrollLeft || y !== box.scrollTop) look()
      }
    }
    const options = { signal: quit.signal }
    window.addEventListener(
      "pointermove",
      (move) => {
        if (move.pointerId !== pointer) return
        at.current = { x: move.clientX, y: move.clientY }
        if (!live) {
          if (Math.hypot(move.clientX - startX, move.clientY - startY) < 5) return
          if (!armed) return end(false)
          live = true
          moved.current = true
          ids = latest.current.idsOf(id)
          document.documentElement.style.cursor = "grabbing"
          setState({ ids, over: null, width: Math.min(row.offsetWidth, 322), text: ids.length > 1 ? `${ids.length} issues` : row.dataset.title! })
          frame = requestAnimationFrame(scroll)
        }
        place()
        look()
      },
      options
    )
    window.addEventListener("pointerup", (up) => up.pointerId === pointer && end(true), options)
    window.addEventListener("pointercancel", (off) => off.pointerId === pointer && end(false), options)
    window.addEventListener("blur", () => end(false), options)
    window.addEventListener("touchmove", (touchmove) => armed && touchmove.cancelable && touchmove.preventDefault(), { ...options, passive: false })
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
    ids: state?.ids ?? NONE,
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
      <div ref={ghost} aria-hidden dir="ltr" className="pointer-events-none fixed start-0 top-0 z-50" style={{ width: state.width }}>
        <div className="absolute -top-5 start-3 flex h-10 max-w-full animate-in items-center rounded-[8px] bg-surface px-3 shadow-(--elev-pop) duration-100 zoom-in-[0.97] motion-reduce:animate-none">
          <span className="truncate">{state.text}</span>
        </div>
      </div>
    ),
  }
}

/** The list inside a picker: a field to search it, and rows. */
const picks = cn(
  "bg-transparent text-[13px] font-medium",
  "[&_[data-slot=command-input-wrapper]]:h-9 [&_[data-slot=command-input-wrapper]]:gap-2 [&_[data-slot=command-input-wrapper]]:px-3.5 [&_[data-slot=command-input-wrapper]>svg]:hidden",
  "[&_[data-slot=command-input]]:text-[13px] [&_[data-slot=command-input]]:font-[450] max-sm:[&_[data-slot=command-input]]:text-[16px] max-sm:[&_[data-slot=command-input-wrapper]]:h-11",
  "[&_[data-slot=command-list]]:h-auto [&_[data-slot=command-list]]:max-h-[min(340px,50svh)] [&_[data-slot=command-list]]:p-1.5",
  "[&_[data-slot=command-item]]:min-h-8 [&_[data-slot=command-item]]:gap-2.5 [&_[data-slot=command-item]]:rounded-[6px] [&_[data-slot=command-item]]:px-2.5 max-sm:[&_[data-slot=command-item]]:min-h-11"
)
const matches = (_: string, search: string, words?: string[]) => ((words ?? NONE).join(" ").toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0)

/** The values of one property. A number key takes the one beside it, as long as nothing is typed. */
function Options({ field, desk, chosen, onPick }: { field: FocusField; desk: Desk; chosen: string[]; onPick: (value: string) => void }) {
  const [query, setQuery] = React.useState("")
  const [custom, setCustom] = React.useState(false)
  const options = optionsFor(field, desk)
  const date = field === "due" ? chosen[0] : ""

  if (custom)
    return (
      <Calendar
        mode="single"
        autoFocus
        required
        selected={date ? fromDay(date) : undefined}
        defaultMonth={fromDay(date || desk.today || "2026-01-01")}
        today={desk.today ? fromDay(desk.today) : undefined}
        onSelect={(picked) => onPick(localDay(picked))}
        className="mx-auto"
      />
    )
  return (
    <Command
      label={FIELDS[field].name}
      filter={matches}
      defaultValue={`pick ${chosen[0] ?? options[0]?.value}`}
      className={picks}
      onKeyDown={(event) => {
        const option = !query && /^[1-9]$/.test(event.key) ? options[Number(event.key) - 1] : undefined
        if (!option) return
        event.preventDefault()
        onPick(option.value)
      }}
    >
      <CommandInput autoFocus value={query} onValueChange={setQuery} placeholder={FIELDS[field].ask} />
      <CommandList>
        <CommandEmpty className="py-5 text-[12px]">Nothing is called that</CommandEmpty>
        {options.map((option, n) => (
          <CommandItem key={option.value} value={`pick ${option.value}`} keywords={[option.name]} onSelect={() => onPick(option.value)}>
            <span className="grid w-[18px] shrink-0 place-items-center">{option.icon}</span>
            <span className="min-w-0 flex-1 truncate">{option.name}</span>
            {option.hint && <span className="text-[12px] font-[450] text-ink-2">{option.hint}</span>}
            {chosen.includes(option.value) && (
              <>
                <CheckIcon size={14} play="none" />
                <span className="sr-only">, chosen</span>
              </>
            )}
            {!query && n < 9 && <span className="w-2 text-end text-[12px] font-[450] text-ink-3 tabular-nums max-sm:hidden">{n + 1}</span>}
          </CommandItem>
        ))}
        {field === "due" && (
          <CommandItem value="pick another day" keywords={["another day custom calendar"]} onSelect={() => setCustom(true)}>
            <span className="grid w-[18px] shrink-0 place-items-center">
              <DueMark />
            </span>
            Another day...
          </CommandItem>
        )}
      </CommandList>
    </Command>
  )
}

function Search({ value, onChange }: { value: string; onChange: (value: string | null) => void }) {
  return (
    <label className={cn(pill, "w-[190px] min-w-0 shrink bg-field font-[450] text-ink-2 focus-within:focus-outline max-sm:h-10 max-sm:w-[150px]")}>
      <SearchIcon size={12} className="shrink-0" />
      <input
        autoFocus
        aria-label="Search these issues"
        placeholder="Search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => !value && onChange(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation()
            onChange(null)
          }
          if (event.key === "Enter" || event.key === "ArrowDown") {
            event.preventDefault()
            document.querySelector<HTMLElement>("[data-issue]")?.focus()
          }
        }}
        className="w-full min-w-0 bg-transparent text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]"
      />
      {value && (
        <button type="button" aria-label="Clear the search" onClick={() => onChange(null)} className="-me-1 grid size-5 shrink-0 place-items-center rounded-full focus-ring hover:text-ink">
          <XIcon size={12} />
        </button>
      )}
    </label>
  )
}

function FilterMenu({
  open,
  onOpenChange,
  desk,
  issues,
  filters,
  onFilters,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  desk: Desk
  issues: FocusIssue[]
  filters: FocusFilter[]
  onFilters: (filters: FocusFilter[]) => void
}) {
  const [field, setField] = React.useState<{ name: FilterField; top: number; focus: boolean } | null>(null)
  const [query, setQuery] = React.useState("")
  const box = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const show = (name: FilterField, focus: boolean) => {
    if (field?.name === name && field.focus === focus) return
    const row = box.current?.querySelector<HTMLElement>(`[data-field="${name}"]`)
    const top = row && box.current ? row.getBoundingClientRect().top - box.current.getBoundingClientRect().top - 42 : 0
    setField({ name, top, focus })
  }
  const back = () => {
    setField(null)
    /* On a phone the first page is hidden until this one is gone. */
    requestAnimationFrame(() => input.current?.focus())
  }
  const close = (next: boolean) => {
    onOpenChange(next)
    setField(null)
    setQuery("")
  }
  const toggle = (name: FilterField, value: string) => onFilters(toggleFilter(filters, name, value))
  /* Typing looks through every value at once, so "high" finds the priority. A property comes before what is in it. */
  const fields = FILTERS.filter((name) => FIELDS[name].name.toLowerCase().includes(query.trim().toLowerCase()))
  const found = query.trim()
    ? FILTERS.flatMap((name) => optionsFor(name, desk, true).filter((o) => `${FIELDS[name].name} ${o.name}`.toLowerCase().includes(query.trim().toLowerCase())).map((o) => ({ ...o, field: name }))).slice(0, 9)
    : NONE

  return (
    <Popover open={open} onOpenChange={close}>
      <Tip label="Filter" keys="F">
        <PopoverTrigger className={cn(disc, "max-sm:size-10")} aria-label="Filter">
          <FilterIcon size={14} />
          {filters.length > 0 && <Mark />}
        </PopoverTrigger>
      </Tip>
      <PopoverContent
        ref={box}
        align="end"
        alignOffset={-5}
        sideOffset={4}
        data-density="compact"
        aria-label="Filter"
        className={cn(pop, "w-[206px] overflow-visible max-sm:w-[240px]")}
        onEscapeKeyDown={(event) => {
          if (!field || document.activeElement === input.current) return
          event.preventDefault()
          back()
        }}
      >
        <Command
          label="Filter"
          shouldFilter={false}
          className={cn(picks, "h-auto [&_[data-slot=command-list]]:max-h-[min(420px,70svh)]", field && "max-sm:hidden")}
          onKeyDown={(event) => {
            const row = event.currentTarget.querySelector<HTMLElement>("[data-field][data-selected=true]")
            if (event.key !== "ArrowRight" || query || !row) return
            event.preventDefault()
            show(row.dataset.field as FilterField, true)
          }}
        >
          <CommandInput
            ref={input}
            autoFocus
            value={query}
            onValueChange={(next) => {
              setQuery(next)
              setField(null)
            }}
            placeholder="Add a filter..."
          />
          <Keys keys="F" boxed className="pointer-events-none absolute end-3 top-[9px] max-sm:hidden" />
          <CommandList>
            <CommandEmpty className="py-5 text-[12px]">Nothing is called that</CommandEmpty>
            {fields.map((name) => (
              <CommandItem
                key={name}
                value={name}
                data-field={name}
                data-open={field?.name === name || undefined}
                className="data-open:bg-hover"
                onMouseMove={() => show(name, field?.name === name && field.focus)}
                onSelect={() => show(name, true)}
              >
                <span className="grid w-[18px] shrink-0 place-items-center">{fieldIcon(name)}</span>
                <span className="flex-1">{FIELDS[name].name}</span>
                <Caret open={false} />
              </CommandItem>
            ))}
            {found.map((o) => (
              <CommandItem
                key={o.field + o.value}
                value={`${o.field} ${o.value}`}
                onSelect={() => {
                  toggle(o.field, o.value)
                  close(false)
                }}
              >
                <span className="grid w-[18px] shrink-0 place-items-center">{o.icon}</span>
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
        {field && (
          <div
            role="group"
            aria-label={FIELDS[field.name].name}
            style={{ "--top": `${field.top}px` } as React.CSSProperties}
            className="w-[216px] overflow-hidden rounded-[10px] bg-surface shadow-(--elev-pop) max-sm:w-full max-sm:shadow-none sm:absolute sm:end-full sm:top-(--top)"
          >
            <FilterValues
              key={field.name + field.focus}
              field={field.name}
              desk={desk}
              issues={issues}
              filters={filters}
              focus={field.focus}
              onBack={back}
              onToggle={(value, stay) => {
                toggle(field.name, value)
                if (!stay) close(false)
              }}
            />
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** The values of one filter, each with how many issues have it. The box adds one and stays, the row adds it and closes. */
function FilterValues({
  field,
  desk,
  issues,
  filters,
  focus,
  onBack,
  onToggle,
}: {
  field: FilterField
  desk: Desk
  issues: FocusIssue[]
  filters: FocusFilter[]
  focus: boolean
  onBack?: () => void
  onToggle: (value: string, stay: boolean) => void
}) {
  const on = filters.find((f) => f.field === field)?.values ?? NONE
  const [query, setQuery] = React.useState("")
  return (
    <Command
      label={FIELDS[field].name}
      filter={matches}
      className={cn(picks, "h-auto")}
      onKeyDown={(event) => {
        if (onBack && !query && (event.key === "ArrowLeft" || event.key === "Backspace")) {
          event.preventDefault()
          onBack()
        }
      }}
    >
      <CommandInput autoFocus={focus} value={query} onValueChange={setQuery} placeholder={`${FIELDS[field].name}...`} />
      <CommandList>
        <CommandEmpty className="py-5 text-[12px]">Nothing is called that</CommandEmpty>
        {optionsFor(field, desk, true).map((option) => {
          const n = issues.filter((issue) => fits(issue, { field, values: [option.value] }, desk.today)).length
          const checked = on.includes(option.value)
          return (
            <CommandItem key={option.value} value={`pick ${option.value}`} keywords={[option.label]} onSelect={() => onToggle(option.value, false)} className="group/pick ps-1.5!">
              <span
                aria-hidden
                onClick={(event) => {
                  event.stopPropagation()
                  onToggle(option.value, true)
                }}
                className={cn("grid size-5 shrink-0 place-items-center opacity-0 group-hover/pick:opacity-100 group-data-[selected=true]/pick:opacity-100 max-sm:opacity-100", checked && "opacity-100")}
              >
                <Box on={checked} />
              </span>
              <span className="-ms-1.5 grid w-[18px] shrink-0 place-items-center">{option.icon}</span>
              <span className="min-w-0 flex-1 truncate">
                {option.label}
                {checked && <span className="sr-only">, chosen</span>}
              </span>
              {n > 0 && <span className="text-[12px] font-[450] text-ink-2">{count(n, "issue")}</span>}
            </CommandItem>
          )
        })}
      </CommandList>
    </Command>
  )
}

function FilterChip({
  filter,
  desk,
  issues,
  onChange,
}: {
  filter: FocusFilter
  desk: Desk
  issues: FocusIssue[]
  onChange: (filter: FocusFilter | null) => void
}) {
  const options = optionsFor(filter.field, desk, true).filter((o) => filter.values.includes(o.value))
  const part = cn("flex h-6 min-w-0 items-center gap-1.5 px-2 focus-ring-inset hover:bg-hover hover:text-ink max-sm:h-10 max-sm:px-2.5", glow)
  const one = options.length === 1 ? options[0] : null
  return (
    <div
      role="group"
      aria-label={`Filter: ${FIELDS[filter.field].name}`}
      className="flex max-w-full shrink-0 items-center divide-x divide-line overflow-hidden rounded-[8px] bg-field text-[12px] font-[450] text-ink-2 shadow-(--elev-raised) rtl:divide-x-reverse"
    >
      <span className="flex h-6 items-center gap-1.5 px-2 max-sm:h-10">
        {fieldIcon(filter.field)}
        {FIELDS[filter.field].name}
      </span>
      <button type="button" className={part} title="Turn it around" onClick={() => onChange({ ...filter, not: !filter.not })}>
        {filter.not ? "is not" : options.length > 1 ? "is any of" : "is"}
      </button>
      <Popover>
        <PopoverTrigger className={cn(part, "text-ink data-[state=open]:bg-hover")}>
          <span className="flex shrink-0">
            {options.slice(0, 3).map((o) => (
              <React.Fragment key={o.value}>{o.icon}</React.Fragment>
            ))}
          </span>
          <span className="max-w-[180px] truncate">{one ? one.label : `${options.length} chosen`}</span>
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={4} data-density="compact" aria-label={FIELDS[filter.field].name} className={cn(pop, "w-[230px] overflow-hidden")}>
          <FilterValues
            field={filter.field}
            desk={desk}
            issues={issues}
            filters={[filter]}
            focus
            onToggle={(value) => onChange(toggleFilter([filter], filter.field, value)[0] ?? null)}
          />
        </PopoverContent>
      </Popover>
      <button type="button" className={cn(part, "px-1.5 max-sm:px-3")} aria-label={`Remove the filter on ${FIELDS[filter.field].name}`} onClick={() => onChange(null)}>
        <XIcon size={12} />
      </button>
    </div>
  )
}

const GROUPINGS: Record<FocusDisplay["grouping"], string> = { status: "Status", assignee: "Assignee", project: "Project", priority: "Priority", label: "Label", none: "No grouping" }
const ORDERINGS: Record<FocusDisplay["ordering"], string> = { manual: "Manual", priority: "Priority", status: "Status", created: "Created", updated: "Updated", due: "Due date" }
const COMPLETED: Record<FocusDisplay["completed"], string> = { all: "All", month: "Past month", week: "Past week", none: "None" }

function DisplayMenu({
  open,
  onOpenChange,
  display,
  changed,
  onDisplay,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  display: FocusDisplay
  changed: boolean
  onDisplay: (display: Partial<FocusDisplay>) => void
}) {
  const line = "flex min-h-8 items-center justify-between gap-3 text-ink-2 max-sm:min-h-10"
  const toggle = (label: string, key: "recentDone" | "subIssues" | "emptyGroups") => (
    <label className={line}>
      {label}
      <Switch size="sm" checked={display[key]} onCheckedChange={(on) => onDisplay({ [key]: on })} className="h-[14px] w-[22px] [--thumb:10px] [--travel:8px]" />
    </label>
  )
  const pick = <K extends "grouping" | "ordering" | "completed">(label: string, key: K, names: Record<FocusDisplay[K], string>, before?: React.ReactNode) => (
    <div className={line}>
      {label}
      <span className="flex items-center gap-1.5">
        {before}
        <Select value={display[key]} onValueChange={(value) => onDisplay({ [key]: value })}>
          <SelectTrigger
            aria-label={label}
            className={cn("h-6 gap-1 rounded-[8px] border-0 bg-field ps-2.5 pe-1.5 text-[12px] font-medium text-ink shadow-(--elev-raised) hover:bg-hover md:text-[12px] max-sm:h-10 [&>svg]:size-3.5", glow)}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" sideOffset={4} data-density="compact" className={cn(look, "rounded-[10px] border-0 bg-surface font-medium shadow-(--elev-pop)")}>
            {(Object.keys(names) as FocusDisplay[K][]).map((value) => (
              <SelectItem key={value} value={value} className="rounded-[6px]">
                {names[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </span>
    </div>
  )

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <Tip label="Display options" keys="⇧ V">
        <PopoverTrigger className={cn(disc, "max-sm:size-10")} aria-label="Display options">
          <SlidersIcon size={14} />
          {changed && <Mark />}
        </PopoverTrigger>
      </Tip>
      <PopoverContent
        align="end"
        alignOffset={-1}
        sideOffset={4}
        data-density="compact"
        aria-label="Display options"
        className={cn(pop, "w-[300px] pt-4 pb-3 font-medium")}
        onCloseAutoFocus={(event) => display.layout === "board" && event.preventDefault()}
      >
        <div role="group" aria-label="Layout" className="grid grid-cols-2 gap-1.5 px-[17px]">
          {(["list", "board"] as const).map((layout) => (
            <button
              key={layout}
              type="button"
              aria-pressed={display.layout === layout}
              onClick={() => onDisplay({ layout })}
              className={cn(pill, "justify-center max-sm:h-10", display.layout === layout ? "bg-fill text-ink" : "bg-surface text-ink-2 hover:bg-hover hover:text-ink")}
            >
              {layout === "list" ? <ListIcon size={14} /> : <GridIcon size={14} />}
              {layout === "list" ? "List" : "Board"}
            </button>
          ))}
        </div>
        <div className="mt-[18px] border-b border-line px-4 pb-2">
          {pick("Grouping", "grouping", GROUPINGS)}
          {pick(
            "Ordering",
            "ordering",
            ORDERINGS,
            display.ordering !== "manual" && (
              <Tip label={display.reverse ? "Turn it back" : "Turn it around"}>
                <button type="button" aria-label="Turn the order around" aria-pressed={display.reverse} className={cn(quiet, "size-6 max-sm:size-10")} onClick={() => onDisplay({ reverse: !display.reverse })}>
                  <ArrowDownIcon size={14} className={cn("transition-[rotate] duration-150 motion-reduce:transition-none", display.reverse && "rotate-180")} />
                </button>
              </Tip>
            )
          )}
          {toggle("Last finished first", "recentDone")}
        </div>
        <div className="border-b border-line px-4 py-2">
          {pick("Completed issues", "completed", COMPLETED)}
          {toggle("Show sub-issues", "subIssues")}
          {toggle(display.layout === "board" ? "Show empty columns" : "Show empty groups", "emptyGroups")}
        </div>
        <div className="px-4 pt-3.5">
          <h3 className="text-ink-2">Shown on an issue</h3>
          <div className="-mx-px mt-2.5 flex flex-wrap gap-[5px]">
            {PROPERTIES.map(([property, name]) => {
              const on = display.properties.includes(property)
              return (
                <button
                  key={property}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onDisplay({ properties: on ? display.properties.filter((p) => p !== property) : [...display.properties, property] })}
                  className={cn(round, "h-6 px-[9px] text-[12px] shadow-(--elev-raised) max-sm:h-10 max-sm:px-3", on ? "bg-fill text-ink" : "bg-surface text-ink-2 hover:bg-hover hover:text-ink")}
                >
                  {name}
                </button>
              )
            })}
          </div>
        </div>
        {changed && (
          <div className="mt-3 flex justify-end border-t border-line px-4 pt-2.5">
            <button type="button" className={cn(pill, "h-6 border-0 bg-surface text-ink-2 hover:bg-hover hover:text-ink max-sm:h-10")} onClick={() => onDisplay(DISPLAY)}>
              Reset
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** Who has what, beside the list. A press filters by it. */
function Insight({ issues, all, desk, filters, onFilters }: { issues: FocusIssue[]; all: FocusIssue[]; desk: Desk; filters: FocusFilter[]; onFilters: (filters: FocusFilter[]) => void }) {
  const [field, setField] = React.useState<"assignee" | "label" | "project">("assignee")
  const on = filters.find((f) => f.field === field)?.values ?? NONE
  const rows = optionsFor(field, desk, true)
    .map((o) => {
      const has = (list: FocusIssue[]) => list.filter((i) => fits(i, { field, values: [o.value] }, desk.today))
      const now = has(issues)
      return { ...o, n: now.length, done: now.filter((i) => isDone(i, desk)).length, any: has(all).length }
    })
    .filter((o) => o.any)
    .sort((a, b) => b.n - a.n)
  return (
    <aside aria-label="Numbers" className="w-[396px] shrink-0 animate-in overflow-y-auto pe-2 pb-3 ps-1 duration-200 ease-out fade-in-0 slide-in-from-end-4 motion-reduce:animate-none max-md:hidden max-xl:w-[300px]">
      <div className="min-h-full rounded-[10px] bg-surface p-3.5 shadow-(--elev-card)">
        <div role="group" aria-label="Count by" className="flex gap-1.5">
          {(["assignee", "label", "project"] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={field === name}
              onClick={() => setField(name)}
              className={cn(pill, "flex-1 justify-center", field === name ? "bg-fill text-ink" : "bg-surface text-ink-2 hover:bg-hover hover:text-ink")}
            >
              {{ assignee: "Assignees", label: "Labels", project: "Projects" }[name]}
            </button>
          ))}
        </div>
        <ul className="mt-2.5 grid">
          {rows.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                aria-pressed={on.includes(o.value)}
                title={`${o.done} of ${o.n} done`}
                onClick={() => onFilters(toggleFilter(filters, field, o.value))}
                className={cn("group/count flex h-[42px] w-full items-center gap-2 rounded-[8px] px-2 text-start focus-ring-inset", glow, on.includes(o.value) ? "bg-(--picked)" : "hover:bg-hover")}
              >
                <span className="grid w-[18px] shrink-0 place-items-center">{o.icon}</span>
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                <Ring done={o.done} all={o.n} />
                <span className="min-w-5 text-end text-ink-2 tabular-nums">{o.n}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

/** The menu of a right click, or of a long press. */
function IssueMenu({ about, issues, desk, actions, canEdit }: { about: { ids: string[]; row: string | null; shift: number }; issues: FocusIssue[]; desk: Desk; actions: Actions; canEdit: boolean }) {
  const { ids } = about
  const list = issues.filter((i) => ids.includes(i.id))
  const mine = list.length > 0 && list.every((i) => i.subscribers?.includes(desk.me.id))
  return (
    <ContextMenuContent
      data-density="compact"
      className={menu}
      sideOffset={about.shift}
      onCloseAutoFocus={(event) => {
        event.preventDefault()
        actions.land(about.row)
      }}
    >
      {canEdit && (
        <>
          {PICKS.map((field) => {
            const chosen = valuesOf(list, field)
            return (
              <ContextMenuSub key={field}>
                <ContextMenuSubTrigger>
                  <span className="grid w-4 shrink-0 place-items-center">{fieldIcon(field)}</span>
                  {FIELDS[field].name}
                  <Keys keys={FIELDS[field].keys} className="ms-auto" />
                </ContextMenuSubTrigger>
                <ContextMenuSubContent data-density="compact" className={cn(menu, "max-h-[min(400px,var(--radix-context-menu-content-available-height))]")}>
                  {optionsFor(field, desk).map((option) => (
                    <ContextMenuCheckboxItem
                      key={option.value}
                      checked={chosen.includes(option.value)}
                      onSelect={(event) => {
                        if (field === "label") event.preventDefault()
                        actions.edit(ids, field, option.value)
                      }}
                    >
                      <span className="grid w-[18px] shrink-0 place-items-center">{option.icon}</span>
                      {option.name}
                    </ContextMenuCheckboxItem>
                  ))}
                </ContextMenuSubContent>
              </ContextMenuSub>
            )
          })}
          <ContextMenuSeparator className="-mx-1.5 my-1.5" />
          <ContextMenuItem onSelect={() => actions.subscribe(ids)}>
            {mine ? <BellOffIcon size={14} /> : <BellIcon size={14} />}
            {mine ? "Unsubscribe" : "Subscribe"}
            <Keys keys="⇧ S" className="ms-auto" />
          </ContextMenuItem>
        </>
      )}
      <ContextMenuSub>
        <ContextMenuSubTrigger>
          <CopyIcon size={14} />
          Copy
        </ContextMenuSubTrigger>
        <ContextMenuSubContent data-density="compact" className={menu}>
          {COPIES.map(([what, name]) => (
            <ContextMenuItem key={what} onSelect={() => actions.copy(ids, what)}>
              Copy {name}
            </ContextMenuItem>
          ))}
        </ContextMenuSubContent>
      </ContextMenuSub>
      {about.row && (
        <ContextMenuItem onSelect={() => actions.select(about.row!)}>
          <CheckIcon size={14} play="none" />
          {ids.length > 1 ? "Leave it out" : "Select"}
          <Keys keys="X" className="ms-auto" />
        </ContextMenuItem>
      )}
      {ids.length === 1 && (
        <ContextMenuItem onSelect={() => actions.open(ids[0])}>
          <ArrowLeftIcon size={14} className="rotate-135 rtl:rotate-45" />
          Open
          <Keys keys="Enter" className="ms-auto" />
        </ContextMenuItem>
      )}
      {actions.remove && (
        <>
          <ContextMenuSeparator className="-mx-1.5 my-1.5" />
          <ContextMenuItem variant="destructive" onSelect={() => actions.remove?.(ids)}>
            <TrashIcon size={14} />
            Delete
            <Keys keys="⌘ ⌫" className="ms-auto" />
          </ContextMenuItem>
        </>
      )}
    </ContextMenuContent>
  )
}
const COPIES = [
  ["link", "link"],
  ["key", "ID"],
  ["title", "title"],
  ["branch", "branch name"],
] as const

/** Everything by typing: change what is selected, go somewhere, find an issue. */
function CommandMenu({
  open,
  onOpenChange,
  ids,
  issues,
  desk,
  actions,
  layout,
  onLayout,
  onPage,
  onUndo,
  onKeys,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  ids: string[]
  issues: FocusIssue[]
  desk: Desk
  actions: Actions
  layout: FocusDisplay["layout"]
  onLayout?: (layout: FocusDisplay["layout"]) => void
  onPage: (page: FocusPage) => void
  onUndo: () => void
  onKeys: () => void
}) {
  const [query, setQuery] = React.useState("")
  const [field, setField] = React.useState<FocusField | null>(null)
  const list = issues.filter((i) => ids.includes(i.id))
  const words = query.trim().toLowerCase()
  const found = words && !field ? issues.filter((i) => `${i.key} ${i.title}`.toLowerCase().includes(words)).slice(0, 8) : NONE
  const mine = list.length > 0 && list.every((i) => i.subscribers?.includes(desk.me.id))
  const change = (next: boolean) => {
    onOpenChange(next)
    if (next) return
    setQuery("")
    setField(null)
  }
  /* Escape goes back to the first page. The dialog listens on the document, so this comes before it. */
  React.useEffect(() => {
    if (!open || !field) return
    const back = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return
      event.preventDefault()
      setQuery("")
      setField(null)
    }
    window.addEventListener("keydown", back, true)
    return () => window.removeEventListener("keydown", back, true)
  }, [open, field])
  const item = (name: string, icon: React.ReactNode, run: () => void, keys = "", stay = false) => (
    <CommandItem
      key={name}
      value={name}
      keywords={[name]}
      onSelect={() => {
        if (!stay) change(false)
        run()
      }}
    >
      <span className="grid w-[18px] shrink-0 place-items-center">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <Keys keys={keys} />
    </CommandItem>
  )

  return (
    <CommandDialog
      open={open}
      onOpenChange={change}
      title="Commands"
      description="Type to find an action or an issue."
      filter={matches}
      data-density="compact"
      className={cn(
        look,
        "top-[13%] rounded-[14px] border-0 bg-surface text-[13px] font-medium shadow-(--elev-pop) sm:max-w-[640px]",
        "[&_[data-slot=command]]:bg-transparent [&_[data-slot=command-input-wrapper]]:h-[52px] [&_[data-slot=command-input-wrapper]>svg]:hidden [&_[data-slot=command-input]]:text-[16px] [&_[data-slot=command-input]]:font-normal",
        "[&_[data-slot=command-list]]:max-h-[min(400px,56svh)] [&_[data-slot=command-list]]:p-1.5 [&_[data-slot=command-item]]:min-h-10 [&_[data-slot=command-item]]:gap-3 [&_[data-slot=command-item]]:px-3"
      )}
      onKeyDown={(event) => {
        if (event.key === "Backspace" && !query && field) {
          event.preventDefault()
          setField(null)
        }
      }}
    >
      {list.length > 0 && (
        <p className="flex min-w-0 px-4 pt-3.5">
          <span className="inline-flex h-6 min-w-0 items-center rounded-[6px] bg-fill px-2 text-[12px] text-ink-2">
            <span className="truncate">{list.length === 1 ? `${list[0].key} ${list[0].title}` : count(list.length, "issue")}</span>
          </span>
        </p>
      )}
      <CommandInput value={query} onValueChange={setQuery} placeholder={field ? FIELDS[field].ask : "Type a command or search..."} />
      <CommandList>
        <CommandEmpty>Nothing is called that</CommandEmpty>
        {field ? (
          optionsFor(field, desk).map((o) => (
            <CommandItem
              key={o.value}
              value={`pick ${o.value}`}
              keywords={[o.name]}
              onSelect={() => {
                actions.edit(ids, field, o.value)
                if (field !== "label") change(false)
              }}
            >
              <span className="grid w-[18px] shrink-0 place-items-center">{o.icon}</span>
              <span className="min-w-0 flex-1 truncate">{o.name}</span>
              {valuesOf(list, field).includes(o.value) && <CheckIcon size={14} play="none" />}
            </CommandItem>
          ))
        ) : (
          <>
            {list.length > 0 && (
              <CommandGroup heading={list.length === 1 ? "Issue" : "Issues"}>
                {desk.canEdit && (
                  <>
                    {PICKS.map((name) =>
                      item(
                        FIELDS[name].ask,
                        fieldIcon(name),
                        () => {
                          setField(name)
                          setQuery("")
                        },
                        FIELDS[name].keys,
                        true
                      )
                    )}
                    {item("Assign to me", <Face person={desk.me} />, () => actions.edit(ids, "assignee", desk.me.id), "I")}
                    {item(mine ? "Unsubscribe" : "Subscribe", mine ? <BellOffIcon size={14} /> : <BellIcon size={14} />, () => actions.subscribe(ids), "⇧ S")}
                  </>
                )}
                {COPIES.map(([what, name]) => item(`Copy ${name}`, what === "link" ? <LinkIcon size={14} /> : what === "branch" ? <GitBranchIcon size={14} /> : <CopyIcon size={14} />, () => actions.copy(ids, what)))}
                {actions.remove && item(list.length === 1 ? "Delete issue" : "Delete issues", <TrashIcon size={14} />, () => actions.remove?.(ids), "⌘ ⌫")}
              </CommandGroup>
            )}
            {found.length > 0 && (
              <CommandGroup heading="Found">
                {found.map((issue) => (
                  <CommandItem
                    key={issue.id}
                    value={`issue ${issue.id}`}
                    keywords={[issue.key, issue.title]}
                    onSelect={() => {
                      change(false)
                      actions.open(issue.id)
                    }}
                  >
                    <StatusMark status={desk.status(issue.status)} />
                    <span className="shrink-0 font-[450] text-ink-2 tabular-nums">{issue.key}</span>
                    <span className="min-w-0 flex-1 truncate">{issue.title}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {actions.startDraft && <CommandGroup heading="Create">{item("New issue", <PlusIcon size={14} />, () => actions.startDraft?.({}), "C")}</CommandGroup>}
            <CommandGroup heading="Go to">
              {item("Go to inbox", <InboxIcon size={14} />, () => onPage("inbox"), "G I")}
              {item("Go to my issues", <LocateIcon size={14} />, () => onPage("mine"), "G M")}
              {item("Go to all issues", <CopyIcon size={14} />, () => onPage("issues"), "G E")}
            </CommandGroup>
            <CommandGroup heading="View">
              {onLayout && item(layout === "list" ? "Show as a board" : "Show as a list", layout === "list" ? <GridIcon size={14} /> : <ListIcon size={14} />, () => onLayout(layout === "list" ? "board" : "list"), "⌘ B")}
              {item("Undo the last change", <RotateCcwIcon size={14} />, onUndo, "⌘ Z")}
              {item("Keyboard shortcuts", <CircleHelpIcon size={14} />, onKeys, "?")}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  )
}

function NewIssue({
  open,
  onOpenChange,
  team,
  desk,
  draft,
  onDraft,
  onCreate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  team: FocusTeam
  desk: Desk
  draft: Partial<FocusDraft>
  onDraft: (draft: Partial<FocusDraft>) => void
  onCreate: (values: FocusDraft) => Promise<boolean>
}) {
  const first = { status: desk.statuses.find((s) => s.kind === "unstarted")?.id ?? desk.statuses[0]?.id ?? "", priority: 0 as FocusPriority }
  const [values, setValues] = React.useState<Partial<FocusDraft>>({ ...first, ...draft })
  const [more, setMore] = React.useState(false)
  const [large, setLarge] = React.useState(false)
  const title = React.useRef<HTMLTextAreaElement>(null)
  const issue = { ...values, id: "draft" } as FocusIssue
  const ready = !!values.title?.trim()
  const set = (next: Partial<FocusDraft>) => setValues((now) => ({ ...now, ...next }))

  function send() {
    if (!ready) return title.current?.focus()
    onCreate({ ...values, title: values.title!.trim(), text: values.text?.trim(), status: values.status!, priority: values.priority! })
    if (more) {
      set({ title: "", text: "" })
      title.current?.focus()
    } else onOpenChange(false)
    onDraft({})
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onDraft(values.title?.trim() || values.text?.trim() ? values : {})
        onOpenChange(next)
      }}
    >
      <DialogContent
        showCloseButton={false}
        data-density="compact"
        className={cn(
          look,
          "top-[123px] mt-0 gap-0 overflow-visible rounded-[20px] border-0 bg-surface p-0 font-medium transition-[max-width] duration-200 ease-out motion-reduce:transition-none max-sm:top-3 max-sm:max-w-[calc(100%-1.5rem)]",
          large ? "sm:max-w-[960px]" : "sm:max-w-[750px]"
        )}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          title.current?.focus()
        }}
      >
        <DialogDescription className="sr-only">Give it a title. Everything else can wait.</DialogDescription>
        <form
          className="flex min-h-[260px] flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            send()
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault()
              send()
            }
          }}
        >
          <header className="flex h-[50px] shrink-0 items-center gap-1.5 ps-3 pe-3">
            <span className="inline-flex h-6 items-center gap-1.5 rounded-full px-2 text-[12px] text-ink-2 shadow-(--elev-raised)">
              <TeamMark team={team} />
              {team.key}
            </span>
            <ChevronRightIcon size={12} play="none" className="text-ink-2 rtl:-scale-x-100" />
            <DialogTitle className="text-[13px] font-medium tracking-normal">New issue</DialogTitle>
            <span className="flex-1" />
            <Tip label={large ? "Smaller" : "Larger"}>
              <button type="button" className={cn(quiet, "max-sm:hidden")} aria-label="Larger window" aria-pressed={large} onClick={() => setLarge(!large)}>
                <Corners small={large} />
              </button>
            </Tip>
            <DialogClose className={cn(quiet, "max-sm:size-10")} aria-label="Close. Your words are kept.">
              <XIcon size={14} />
            </DialogClose>
          </header>
          <div className={cn("grid max-h-[calc(100svh-330px)] min-h-[107px] flex-1 content-start gap-2 overflow-y-auto px-[19px] pt-1 pb-3", large && "min-h-[300px]")}>
            <Grow
              ref={title}
              value={values.title ?? ""}
              onValue={(next) => set({ title: next.replace(/\n/g, " ") })}
              aria-label="Title"
              placeholder="Issue title"
              className="text-[18px] leading-7 font-semibold tracking-[-0.018em]"
              onKeyDown={(event) => {
                if (event.key !== "Enter" || event.metaKey || event.ctrlKey) return
                event.preventDefault()
                event.currentTarget.closest("form")?.querySelectorAll("textarea")[1]?.focus()
              }}
            />
            <Grow value={values.text ?? ""} onValue={(text) => set({ text })} aria-label="Description" placeholder="Add a description..." className="text-[15px] leading-6 font-normal tracking-[-0.006em] max-sm:text-[16px]" />
          </div>
          <div className="flex shrink-0 flex-wrap gap-1.5 px-3 pb-3.5">
            {PICKS.map((field) => (
              <DraftPick
                key={field}
                field={field}
                desk={desk}
                issue={issue}
                onPick={(value) => {
                  const next = valuesFor(issue, field, value, !issue.labels?.includes(value))
                  if (next) set(next.values)
                }}
              />
            ))}
          </div>
          <footer className="flex h-[52px] shrink-0 items-center justify-end gap-3 px-3 pb-2">
            <label className="flex items-center gap-2 text-[12px] text-ink-2 max-sm:min-h-10">
              <Switch size="sm" checked={more} onCheckedChange={setMore} className="h-[14px] w-[22px] [--thumb:10px] [--travel:8px]" />
              Create more
            </label>
            <Tip label="Create issue" keys="⌘ Enter">
              <button type="submit" aria-disabled={!ready} className={cn(round, "h-7 bg-brand px-3 text-[12px] font-medium text-brand-ink hover:bg-(--press) aria-disabled:opacity-55 max-sm:h-10 max-sm:px-4 max-sm:text-[14px]")}>
                Create issue
              </button>
            </Tip>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** One property of an issue that does not exist yet. */
function DraftPick({ field, desk, issue, onPick }: { field: FocusField; desk: Desk; issue: FocusIssue; onPick: (value: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const chosen = valuesOf([issue], field).filter(Boolean)
  const set = field === "status" || (chosen.length > 0 && chosen[0] !== "0")
  const many = field === "label" && chosen.length > 1
  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger
        className={cn(chip, "max-w-[180px] border-0 bg-surface font-medium shadow-(--elev-raised) hover:bg-hover hover:text-ink data-[state=open]:bg-hover max-sm:h-10 max-sm:px-3", set && "text-ink")}
        aria-label={`${FIELDS[field].name}: ${set ? chosen.map((v) => nameOf(field, v, desk)).join(", ") : "not set"}`}
      >
        {set && !many ? iconOf(field, chosen[0], desk) : fieldIcon(field)}
        <span className="truncate">{many ? `${chosen.length} labels` : set ? nameOf(field, chosen[0], desk) : FIELDS[field].name}</span>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={4} data-density="compact" aria-label={FIELDS[field].name} className={cn(pop, "w-[230px] overflow-hidden")}>
        <Options
          field={field}
          desk={desk}
          chosen={valuesOf([issue], field)}
          onPick={(value) => {
            onPick(value)
            if (field !== "label") setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function KeysDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} data-density="compact" className={cn(look, "gap-0 rounded-[14px] border-0 bg-surface p-0 text-[13px] font-medium sm:max-w-[720px]")}>
        <header className="sticky top-0 z-10 flex h-[52px] shrink-0 items-center border-b border-line bg-surface ps-5 pe-3">
          <DialogTitle className="text-[14px] font-semibold tracking-normal">Keyboard shortcuts</DialogTitle>
          <DialogDescription className="sr-only">They work whenever you are not typing.</DialogDescription>
          <span className="flex-1" />
          <DialogClose className={cn(quiet, "max-sm:size-10")} aria-label="Close">
            <XIcon size={14} />
          </DialogClose>
        </header>
        <div className="gap-10 p-5 sm:columns-2">
          {KEYS.map((group) => (
            <section key={group.title} className="mb-5 break-inside-avoid">
              <h3 className="mb-1.5 text-[12px] text-ink-2">{group.title}</h3>
              <dl>
                {group.rows.map(([keys, what]) => (
                  <div key={keys} className="flex h-[30px] items-center justify-between gap-4">
                    <dt className="font-[450]">{what}</dt>
                    <dd>
                      <Keys keys={keys} boxed />
                    </dd>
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

function Crumbs({ team, issue, desk, mine, project: byProject, onTeam, onOpen }: { team: FocusTeam; issue: FocusIssue; desk: Desk; mine?: boolean; project?: boolean; onTeam?: () => void; onOpen?: () => void }) {
  const project = byProject ? desk.project(issue.project) : undefined
  const link = "flex min-w-0 items-center gap-2.5 rounded-[6px] focus-ring hover:text-ink"
  const mark = mine ? <LocateIcon size={14} play="none" className="shrink-0 text-ink-2" /> : project ? <ProjectMark project={project} /> : <TeamMark team={team} />
  const name = mine ? "My issues" : (project?.name ?? team.name)
  return (
    <nav aria-label="Where you are" className="flex min-w-0 items-center">
      {onTeam ? (
        <button type="button" onClick={onTeam} className={cn(link, "shrink-0")}>
          {mark}
          {name}
        </button>
      ) : (
        <span className={cn(link, "max-xl:hidden")}>
          {mark}
          <span className="truncate">{name}</span>
        </span>
      )}
      <ChevronRightIcon size={12} play="none" className={cn("mx-1.5 shrink-0 text-ink-2 rtl:-scale-x-100", !onTeam && "max-xl:hidden")} />
      {onOpen ? (
        <button type="button" onClick={onOpen} className={cn(link, "gap-1.5")} title="Open the issue">
          <span className="shrink-0 tabular-nums">{issue.key}</span>
          <span className="truncate">{issue.title}</span>
        </button>
      ) : (
        <span aria-current="page" className="flex min-w-0 gap-1.5">
          <span className="shrink-0 tabular-nums">{issue.key}</span>
          <span className="truncate max-sm:hidden">{issue.title}</span>
        </span>
      )}
    </nav>
  )
}

function IssuePage({
  issue,
  issues,
  desk,
  actions,
  crumbs,
  tools,
  draft,
  compact,
  onDraft,
  onBack,
}: {
  issue: FocusIssue
  issues: FocusIssue[]
  desk: Desk
  actions: Actions
  crumbs: React.ReactNode
  tools?: React.ReactNode
  /** A comment that was begun before. */
  draft: string
  /** Beside the inbox. */
  compact: boolean
  onDraft: (text: string) => void
  onBack: () => void
}) {
  const { canEdit, me } = desk
  const box = React.useRef<HTMLElement>(null)
  const follows = !!issue.subscribers?.includes(me.id)
  const parent = issues.find((i) => i.id === issue.parent)
  const subs = issues.filter((i) => i.parent === issue.id)
  const save = (values: Partial<FocusIssue>, kind: FocusActivity["kind"] | undefined, label: string) =>
    actions.write([{ id: issue.id, values, entry: kind && actions.line(kind) }], `${label} ${issue.key}`)
  const react = (emoji: string) => {
    const now = issue.reactions ?? NONE
    const by = now.find((r) => r.emoji === emoji)?.by ?? NONE
    const next = by.includes(me.id) ? by.filter((p) => p !== me.id) : [...by, me.id]
    const list = now.some((r) => r.emoji === emoji) ? now.map((r) => (r.emoji === emoji ? { emoji, by: next } : r)) : [...now, { emoji, by: next }]
    save({ reactions: list.filter((r) => r.by.length) }, undefined, "Reaction to")
  }
  const pick = (field: FocusField) => (event: React.MouseEvent) => actions.pick(field, [issue.id], event.currentTarget, null)

  return (
    <article ref={box} aria-label={`${issue.key} ${issue.title}`} className="@container/issue flex min-w-0 flex-1 flex-col">
      <header className="flex h-11 shrink-0 items-center gap-1 border-b border-line-soft ps-[19px] pe-2 max-sm:h-14 max-sm:border-0 max-sm:ps-3 max-sm:pe-3">
        <button type="button" className={cn(disc, "me-2 size-10 text-ink", compact ? "md:hidden" : "sm:hidden")} aria-label="Back" onClick={onBack}>
          <ArrowLeftIcon size={18} className="rtl:-scale-x-100" />
        </button>
        {crumbs}
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(quiet, "ms-1 max-sm:size-10")} aria-label="More about this issue">
            <MoreIcon size={14} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" sideOffset={4} data-density="compact" className={menu}>
            {canEdit && (
              <DropdownMenuItem onSelect={() => actions.subscribe([issue.id])}>
                {follows ? <BellOffIcon size={14} /> : <BellIcon size={14} />}
                {follows ? "Unsubscribe" : "Subscribe"}
                <Keys keys="⇧ S" className="ms-auto" />
              </DropdownMenuItem>
            )}
            {COPIES.map(([what, name]) => (
              <DropdownMenuItem key={what} onSelect={() => actions.copy([issue.id], what)}>
                {what === "link" ? <LinkIcon size={14} /> : what === "branch" ? <GitBranchIcon size={14} /> : <CopyIcon size={14} />}
                Copy {name}
              </DropdownMenuItem>
            ))}
            {actions.remove && (
              <>
                <DropdownMenuSeparator className="-mx-1.5 my-1.5" />
                <DropdownMenuItem variant="destructive" onSelect={() => actions.remove?.([issue.id])}>
                  <TrashIcon size={14} />
                  Delete
                  <Keys keys="⌘ ⌫" className="ms-auto" />
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="min-w-2 flex-1" />
        {tools}
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          <div className="mx-auto max-w-[853px] px-4 pt-[38px] pb-24 max-sm:pt-3 max-sm:pb-32">
            {parent && (
              <button
                type="button"
                onClick={() => actions.open(parent.id)}
                className={cn("-mt-2 mb-2 ms-[3px] flex h-7 max-w-full items-center gap-2 rounded-[6px] px-1 text-[12px] text-ink-2 focus-ring hover:bg-hover hover:text-ink", glow)}
              >
                <span className="shrink-0">Part of</span>
                <StatusMark status={desk.status(parent.status)} />
                <span className="truncate">
                  {parent.key} {parent.title}
                </span>
              </button>
            )}
            <div className="px-2">
              <TitleField key={issue.title} title={issue.title} on={canEdit} onSave={(title) => save({ title }, "title", "Title of")} />
            </div>
            <div data-detail className="mt-3 flex flex-wrap gap-1.5 px-1.5 @[820px]/issue:hidden">
              {PICKS.map((field) => (
                <PropChip key={field} field={field} issue={issue} desk={desk} onPick={pick(field)} />
              ))}
            </div>
            <TextField key={issue.text ?? ""} text={issue.text ?? ""} on={canEdit} onSave={(text) => save({ text }, "text", "Description of")} onTick={(text) => save({ text }, undefined, "Task in")} />

            <div className="mt-[25px] flex flex-wrap items-center gap-1.5">
              {issue.reactions?.map((r) => (
                <button
                  key={r.emoji}
                  type="button"
                  aria-pressed={r.by.includes(me.id)}
                  disabled={!canEdit}
                  aria-label={`${r.emoji} ${r.by.length}`}
                  title={r.by.map((id) => desk.person(id)?.name ?? "Somebody").join(", ")}
                  onClick={() => react(r.emoji)}
                  className={cn(round, "h-7 gap-1.5 px-2.5 text-[12px] font-[450] tabular-nums disabled:opacity-100 max-sm:h-10 max-sm:px-3", r.by.includes(me.id) ? "bg-(--picked) ring-1 ring-brand/45" : "bg-field shadow-(--elev-raised) hover:bg-hover")}
                >
                  <span className="text-[14px] leading-none">{r.emoji}</span>
                  {r.by.length}
                </button>
              ))}
              {canEdit && (
                <Popover>
                  <PopoverTrigger className={cn(quiet, "max-sm:size-10")} aria-label="Add a reaction">
                    <SmileIcon size={14} />
                  </PopoverTrigger>
                  <PopoverContent align="start" data-density="compact" aria-label="Reactions" className={cn(pop, "flex w-auto gap-0.5 rounded-full p-1")}>
                    {EMOJI.map((emoji) => (
                      <PopoverPick key={emoji} label={emoji} onPick={() => react(emoji)} />
                    ))}
                  </PopoverContent>
                </Popover>
              )}
            </div>

            <SubIssues issue={issue} subs={subs} desk={desk} actions={actions} />

            <section aria-label="Activity" className="mx-2 mt-6 border-t border-line pt-5">
              <div className="flex h-7 items-center">
                <h2 className="text-[15px] font-semibold tracking-[-0.01em]">Activity</h2>
                <span className="flex-1" />
                {canEdit && (
                  <button type="button" onClick={() => actions.subscribe([issue.id])} className={cn(pill, "px-2 text-ink-2 shadow-none hover:bg-hover hover:text-ink max-sm:h-10")}>
                    {follows ? "Unsubscribe" : "Subscribe"}
                  </button>
                )}
                <span className="ms-2 flex">
                  {issue.subscribers?.slice(0, 4).map((id) => (
                    <span key={id} title={desk.person(id)?.name} className="ms-1">
                      <Face person={desk.person(id)} />
                      <span className="sr-only">{desk.person(id)?.name}</span>
                    </span>
                  ))}
                </span>
              </div>
            </section>
            <Activity issue={issue} desk={desk} onSave={(activity, label) => save({ activity }, undefined, label)} onGone={() => box.current?.querySelector<HTMLElement>("[data-composer]")?.focus()} />
            {canEdit && <Composer draft={draft} onDraft={onDraft} onSend={(text) => actions.write([{ id: issue.id, values: {}, entry: actions.line("comment", { text }) }], `Comment on ${issue.key}`)} />}
          </div>
        </div>

        <aside data-detail aria-label="Properties" className="hidden w-[330px] shrink-0 overflow-y-auto pe-2 pb-3 ps-1 [scrollbar-width:none] @[820px]/issue:block">
          <div className="flex h-[43px] items-center justify-end gap-1.5">
            {(
              [
                ["link", "Copy link", <LinkIcon key="link" size={14} />],
                ["key", "Copy ID", <CopyIcon key="key" size={14} />],
                ["branch", "Copy branch name", <GitBranchIcon key="branch" size={14} />],
              ] as const
            ).map(([what, label, icon]) => (
              <Tip key={what} label={label}>
                <button type="button" className={cn(disc, "text-ink")} aria-label={label} onClick={() => actions.copy([issue.id], what)}>
                  {icon}
                </button>
              </Tip>
            ))}
          </div>
          <div className="grid gap-2">
            <PropBox title="Properties">
              {(["status", "priority", "assignee", "estimate", "due"] as const).map((field) => (
                <PropLine key={field} field={field} issue={issue} desk={desk} onPick={pick(field)} />
              ))}
            </PropBox>
            <PropBox title="Labels">
              <div className="flex flex-wrap items-center gap-1 py-1.5">
                {issue.labels?.map((id) => {
                  const label = desk.label(id)
                  return (
                    label && (
                      <button key={id} type="button" data-act="label" disabled={!canEdit} onClick={pick("label")} className={cn(chip, "-ms-0.5 bg-surface font-medium text-ink hover:bg-hover")}>
                        <Dot color={label.color} />
                        {label.name}
                      </button>
                    )
                  )
                })}
                {canEdit &&
                  (issue.labels?.length ? (
                    <button type="button" className={cn(quiet, "size-6")} aria-label="Change the labels" onClick={pick("label")}>
                      <PlusIcon size={14} />
                    </button>
                  ) : (
                    <PropLine field="label" issue={issue} desk={desk} onPick={pick("label")} />
                  ))}
              </div>
            </PropBox>
            <PropBox title="Project">
              <PropLine field="project" issue={issue} desk={desk} onPick={pick("project")} />
            </PropBox>
          </div>
        </aside>
      </div>
    </article>
  )
}

const ASKS: Record<FocusField, string> = { status: "Set status", priority: "Set priority", assignee: "Assign", estimate: "Set estimate", due: "Set due date", label: "Add label", project: "Add to project" }

function PropBox({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <section aria-label={title} className="rounded-[10px] bg-surface px-4 py-[7px] shadow-(--elev-card)">
      <h2>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-[27px] items-center gap-2 rounded-[6px] font-[450] text-ink-2 focus-ring hover:text-ink">
          {title}
          <Caret open={open} />
        </button>
      </h2>
      {open && <div className="pt-px pb-1">{children}</div>}
    </section>
  )
}

type PropView = { field: FocusField; issue: FocusIssue; desk: Desk; onPick: (event: React.MouseEvent) => void }

/** What a property is set to, or null. */
function setting(field: FocusField, issue: FocusIssue, desk: Desk) {
  const values = valuesOf([issue], field).filter((v) => v && !(field === "priority" && v === "0"))
  if (!values.length) return null
  if (field === "label" && values.length > 1) return { icon: fieldIcon(field), name: `${values.length} labels` }
  return { icon: field === "due" ? <DueMark state={dueState(issue, desk)} /> : iconOf(field, values[0], desk), name: nameOf(field, values[0], desk) }
}

function PropLine({ field, issue, desk, onPick }: PropView) {
  const now = setting(field, issue, desk)
  return (
    <Tip label={FIELDS[field].name} keys={FIELDS[field].keys} side="left">
      <button
        type="button"
        data-act={field}
        disabled={!desk.canEdit}
        aria-label={`${FIELDS[field].name}: ${now?.name ?? "not set"}`}
        onClick={onPick}
        className={cn("-mx-2 flex h-9 max-w-[calc(100%+16px)] items-center gap-[7px] rounded-[7px] ps-2 pe-3 text-start focus-ring-inset hover:bg-hover", glow, now ? "text-ink" : "text-ink-2 hover:text-ink")}
      >
        <span className="grid w-[18px] shrink-0 place-items-center">{now?.icon ?? fieldIcon(field)}</span>
        <span className="truncate">{now?.name ?? ASKS[field]}</span>
      </button>
    </Tip>
  )
}

function PropChip({ field, issue, desk, onPick }: PropView) {
  const now = setting(field, issue, desk)
  return (
    <button
      type="button"
      data-act={field}
      disabled={!desk.canEdit}
      aria-label={`${FIELDS[field].name}: ${now?.name ?? "not set"}`}
      onClick={onPick}
      className={cn(chip, "max-w-[220px] bg-field hover:bg-hover hover:text-ink max-sm:h-10 max-sm:px-3 max-sm:text-[14px]", now && "text-ink")}
    >
      {now?.icon ?? fieldIcon(field)}
      <span className="truncate">{now?.name ?? FIELDS[field].name}</span>
    </button>
  )
}

function PopoverPick({ label, onPick }: { label: string; onPick: () => void }) {
  return (
    <PopoverClose className={cn(round, "size-8 text-[16px] hover:bg-hover max-sm:size-11")} aria-label={`React with ${label}`} onClick={onPick}>
      {label}
    </PopoverClose>
  )
}

/** A field that is as tall as its text. The copy behind it has the same words, so it needs no measuring. */
function Grow({ value, onValue, className, ref, ...props }: Omit<React.ComponentProps<"textarea">, "value" | "onChange"> & { value: string; onValue: (value: string) => void }) {
  return (
    <span className={cn("grid min-w-0 *:[grid-area:1/1]", className)}>
      <span aria-hidden className="invisible whitespace-pre-wrap wrap-anywhere">
        {value}{" "}
      </span>
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        className="size-full resize-none overflow-hidden bg-transparent p-0 wrap-anywhere text-inherit outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 [font:inherit] [letter-spacing:inherit] placeholder:text-ink-3"
        {...props}
      />
    </span>
  )
}

const titleType = "text-[24px] leading-8 font-semibold tracking-[-0.022em] wrap-anywhere"

function TitleField({ title, on, onSave }: { title: string; on: boolean; onSave: (title: string) => void }) {
  const [text, setText] = React.useState(title)
  if (!on) return <h2 className={titleType}>{title}</h2>
  return (
    <Grow
      aria-label="Title"
      value={text}
      onValue={(next) => setText(next.replace(/\n/g, " "))}
      className={titleType}
      onBlur={() => {
        const next = text.trim()
        if (next && next !== title) onSave(next)
        else setText(title)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation()
          event.currentTarget.value = title
          setText(title)
          requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur())
        }
        if (event.key === "Enter") {
          event.preventDefault()
          event.currentTarget.blur()
        }
      }}
    />
  )
}

const proseType = "text-[15px] leading-6 font-normal tracking-[-0.006em]"

/** Reads as text, and turns into a field where you press it. It saves when you leave it, Esc drops what you typed. */
function TextField({ text, on, onSave, onTick }: { text: string; on: boolean; onSave: (text: string) => void; onTick: (text: string) => void }) {
  const [draft, setDraft] = React.useState<string | null>(null)
  if (draft !== null)
    return (
      <div className="mt-6 px-2">
        <Grow
          autoFocus
          aria-label="Description"
          value={draft}
          onValue={setDraft}
          placeholder="Add a description..."
          className={cn(proseType, "min-h-12 max-sm:text-[16px]")}
          onFocus={(event) => event.currentTarget.setSelectionRange(draft.length, draft.length)}
          onBlur={() => {
            if (draft.trim() !== text) onSave(draft.trim())
            setDraft(null)
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation()
              setDraft(null)
            }
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) event.currentTarget.blur()
          }}
        />
      </div>
    )
  return (
    <div
      className={cn("group/text relative mt-6 px-2", on && "cursor-text")}
      onClick={(event) => {
        if (on && !(event.target as Element).closest("a,button") && !window.getSelection()?.toString()) setDraft(text)
      }}
    >
      {text ? <Prose text={text} onTick={on ? onTick : undefined} /> : on && <p className={cn(proseType, "text-ink-3")}>Add a description...</p>}
      {on && (
        <button
          type="button"
          onClick={() => setDraft(text)}
          className={cn(quiet, "absolute end-0 top-0 bg-page opacity-0 group-hover/text:opacity-100 focus-visible:opacity-100 max-sm:hidden")}
          aria-label="Edit the description"
        >
          <PencilIcon size={14} />
        </button>
      )}
    </div>
  )
}

/** Plain text with **bold**, `code`, links, lists and tasks you can tick. It never turns into HTML by itself. */
function Prose({ text, onTick, className }: { text: string; onTick?: (text: string) => void; className?: string }) {
  const lines = text.split("\n")
  return (
    <div className={cn(proseType, "wrap-anywhere", className)}>
      {lines.map((line, n) => {
        const task = /^- \[( |x)\] (.*)$/i.exec(line)
        if (task) {
          const on = task[1] !== " "
          return (
            <div key={n} className="flex items-start gap-2.5 py-0.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                aria-label={task[2]}
                disabled={!onTick}
                onClick={() => onTick?.(lines.map((l, m) => (m === n ? `- [${on ? " " : "x"}] ${task[2]}` : l)).join("\n"))}
                className="relative mt-1 rounded-[4px] focus-ring after:absolute after:-inset-2 max-sm:after:-inset-3"
              >
                <Box on={on} />
              </button>
              <span className={cn(on && "text-ink-2 line-through")}>{inline(task[2])}</span>
            </div>
          )
        }
        if (line.startsWith("- "))
          return (
            <div key={n} className="flex items-start gap-2.5 py-0.5">
              <span aria-hidden className="mx-[5px] mt-[9.5px] size-[5px] shrink-0 rounded-full bg-ink-2" />
              <span>{inline(line.slice(2))}</span>
            </div>
          )
        return line.trim() ? <p key={n}>{inline(line)}</p> : <div key={n} className="h-3" />
      })}
    </div>
  )
}
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g).map((part, n) => {
    if (/^\*\*[^*]+\*\*$/.test(part))
      return (
        <strong key={n} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    if (/^`[^`]+`$/.test(part))
      return (
        <code key={n} className="rounded-[4px] border border-line bg-fill px-1 py-px font-mono text-[0.86em]">
          {part.slice(1, -1)}
        </code>
      )
    if (/^https?:\/\//.test(part))
      return (
        <a key={n} href={part} target="_blank" rel="noreferrer" className="rounded-[3px] underline decoration-ink-3 underline-offset-2 focus-ring hover:decoration-ink">
          {part.replace(/^https?:\/\//, "")}
        </a>
      )
    return part
  })
}

function SubIssues({ issue, subs, desk, actions }: { issue: FocusIssue; subs: FocusIssue[]; desk: Desk; actions: Actions }) {
  const [open, setOpen] = React.useState(true)
  const [title, setTitle] = React.useState<string | null>(null)
  const { create } = actions
  const done = subs.filter((i) => isDone(i, desk)).length
  function add() {
    if (!title?.trim() || !create) return
    create({ title: title.trim(), status: desk.statuses.find((s) => s.kind === "unstarted")?.id ?? issue.status, priority: issue.priority, project: issue.project, parent: issue.id })
    setTitle("")
  }
  return (
    <section aria-label="Sub-issues" className="mt-[14px] px-2">
      {subs.length > 0 ? (
        <div className="flex h-7 items-center gap-2">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cn("flex h-7 items-center gap-2 rounded-[6px] pe-1.5 text-[12px] text-ink-2 focus-ring hover:text-ink", glow)}>
            <span className="grid w-[10px] place-items-center">
              <Caret open={open} still />
            </span>
            Sub-issues
          </button>
          <span className="flex items-center gap-1.5 text-[12px] font-[450] text-ink-2 tabular-nums">
            <Ring done={done} all={subs.length} />
            {done}/{subs.length}
          </span>
          <span className="flex-1" />
          {create && (
            <Tip label="Add a sub-issue">
              <button type="button" data-more="" className={cn(disc, "me-1.5 text-ink max-sm:size-10")} aria-label="Add a sub-issue" onClick={() => setTitle("")}>
                <PlusIcon size={14} />
              </button>
            </Tip>
          )}
        </div>
      ) : (
        create &&
        title === null && (
          <button type="button" data-more="" onClick={() => setTitle("")} className={cn("flex h-7 items-center gap-1.5 rounded-[6px] pe-2 text-[12px] text-ink-2 focus-ring hover:text-ink max-sm:h-10", glow)}>
            <PlusIcon size={14} />
            Add sub-issues
          </button>
        )
      )}
      {open && subs.length > 0 && (
        <ul
          className="mt-2 ms-[26px]"
          onClick={(event) => {
            const el = event.target as Element
            const id = el.closest<HTMLElement>("[data-sub]")?.dataset.sub
            const act = el.closest<HTMLElement>("[data-act]")
            if (id && act) actions.pick(act.dataset.act as FocusField, [id], act, null)
          }}
        >
          {subs.map((sub) => {
            const status = desk.status(sub.status)
            return (
              <li key={sub.id} data-sub={sub.id} className={cn("flex h-9 items-center rounded-[8px] pe-1 hover:bg-(--point) max-sm:h-11", glow)}>
                <Prop field="status" value={status.name} on={desk.canEdit} className={cn(cell, "h-7 w-[26px] max-sm:size-10")}>
                  <StatusMark status={status} />
                </Prop>
                <button type="button" onClick={() => actions.open(sub.id)} className="ms-[3px] h-full min-w-0 flex-1 truncate rounded-[6px] text-start focus-ring-inset">
                  {sub.title}
                </button>
                <span className="ms-3 flex shrink-0 items-center gap-1 @max-[560px]/issue:hidden">
                  <LabelPills issue={sub} desk={desk} />
                  {sub.due && <DuePill issue={sub} desk={desk} />}
                </span>
                <Prop field="assignee" value={desk.person(sub.assignee)?.name ?? "Nobody"} on={desk.canEdit} className={cn(cell, "ms-1 size-[26px] rounded-full max-sm:size-10")}>
                  <Face person={desk.person(sub.assignee)} />
                </Prop>
              </li>
            )
          })}
        </ul>
      )}
      {title !== null && (
        <form
          className="mt-2 flex h-11 items-center gap-2.5 rounded-[8px] bg-surface ps-3 pe-2 shadow-(--elev-card)"
          onSubmit={(event) => {
            event.preventDefault()
            add()
          }}
        >
          <StatusMark status={desk.statuses.find((s) => s.kind === "unstarted") ?? desk.statuses[0]} />
          <input
            autoFocus
            aria-label="Title of the sub-issue"
            placeholder="Title, then Enter"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onBlur={() => !title.trim() && setTitle(null)}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return
              event.stopPropagation()
              const box = event.currentTarget.closest("section")
              setTitle(null)
              requestAnimationFrame(() => box?.querySelector<HTMLElement>("[data-more]")?.focus())
            }}
            className="h-full min-w-0 flex-1 bg-transparent font-medium outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]"
          />
          <button type="submit" disabled={!title.trim()} className={cn(pill, "bg-field hover:bg-hover")}>
            Add
          </button>
        </form>
      )}
    </section>
  )
}

function Activity({ issue, desk, onSave, onGone }: { issue: FocusIssue; desk: Desk; onSave: (activity: FocusActivity[], label: string) => void; onGone: () => void }) {
  const [editing, setEditing] = React.useState<{ id: string; text: string } | null>(null)
  const all = issue.activity ?? NONE
  const save = () => {
    const text = editing?.text.trim()
    if (editing && text) onSave(all.map((l) => (l.id === editing.id ? { ...l, text, edited: true } : l)), "Comment on")
    setEditing(null)
  }
  return (
    <ol className="mt-3">
      {all.map((line, n) => {
        const who = desk.person(line.who)
        const name = who?.name ?? "Somebody"
        const time = (
          <time dateTime={line.at} title={desk.when(line.at)} suppressHydrationWarning>
            {ago(line.at, desk)}
          </time>
        )
        if (line.kind !== "comment") {
          const next = all[n + 1]
          return (
            <li key={line.id} className="relative flex min-h-[29px] items-start gap-3 ps-[19px] pe-3 text-[12px] leading-[18px] text-ink-2">
              {next && next.kind !== "comment" && <span aria-hidden className="absolute start-[25.5px] top-[21px] h-[13px] w-px bg-line-strong" />}
              <span className="mt-0.5 grid size-[14px] shrink-0 place-items-center">{lineIcon(line, desk)}</span>
              <span className="min-w-0 wrap-anywhere">
                <span className="text-ink">{name}</span> {sentence(line, desk)}
                <span aria-hidden> · </span>
                <span className="font-[450]">{time}</span>
              </span>
            </li>
          )
        }
        const mine = desk.canEdit && line.who === desk.me.id
        return (
          <li key={line.id} className="group/comment relative my-2 rounded-[10px] bg-surface px-4 pt-3 pb-3.5 shadow-(--elev-card)">
            <div className="flex h-6 items-center gap-2">
              <Face person={who} />
              <span className="truncate">{name}</span>
              <span className="shrink-0 font-[450] text-ink-2">
                {time}
                {line.edited && ", edited"}
              </span>
              <span className="flex-1" />
              {mine && editing?.id !== line.id && (
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(quiet, "-me-2 max-sm:size-10")} aria-label="About your comment">
                    <MoreIcon size={14} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" sideOffset={4} data-density="compact" className={cn(menu, "min-w-[140px]")} onCloseAutoFocus={(event) => editing && event.preventDefault()}>
                    <DropdownMenuItem onSelect={() => setEditing({ id: line.id, text: line.text ?? "" })}>
                      <PencilIcon size={14} />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onSelect={() => {
                        onSave(all.filter((l) => l.id !== line.id), "Comment on")
                        requestAnimationFrame(onGone)
                      }}
                    >
                      <TrashIcon size={14} />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            {editing?.id === line.id ? (
              <>
                <Grow
                  autoFocus
                  aria-label="Your comment"
                  value={editing.text}
                  onFocus={(event) => event.currentTarget.setSelectionRange(editing.text.length, editing.text.length)}
                  onValue={(text) => setEditing({ id: line.id, text })}
                  className={cn(proseType, "mt-1 max-sm:text-[16px]")}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.stopPropagation()
                      setEditing(null)
                    }
                    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save()
                  }}
                />
                <div className="mt-2 flex justify-end gap-1.5">
                  <button type="button" className={cn(pill, "bg-surface text-ink-2 hover:bg-hover max-sm:h-10")} onClick={() => setEditing(null)}>
                    Cancel
                  </button>
                  <button type="button" className={cn(pill, "bg-brand text-brand-ink hover:bg-(--press) max-sm:h-10")} onClick={save}>
                    Save
                  </button>
                </div>
              </>
            ) : (
              <Prose text={line.text ?? ""} className="mt-1" />
            )}
          </li>
        )
      })}
    </ol>
  )
}

function Composer({ draft, onDraft, onSend }: { draft: string; onDraft: (text: string) => void; onSend: (text: string) => Promise<boolean> }) {
  const [text, setText] = React.useState(draft)
  async function send() {
    const words = text.trim()
    if (!words) return
    setText("")
    onDraft("")
    /* It did not get through: your words come back, above what you wrote since. */
    if (!(await onSend(words))) setText((now) => (now.trim() ? `${words}\n\n${now}` : words))
  }
  return (
    <form
      className="mt-3 rounded-[10px] bg-surface px-4 pt-3 pb-2.5 shadow-(--elev-card) focus-within:ring-1 focus-within:ring-edge/60"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <Grow
        data-composer=""
        aria-label="Leave a comment"
        placeholder="Leave a comment..."
        value={text}
        onValue={setText}
        onBlur={() => onDraft(text)}
        className={cn(proseType, "max-sm:text-[16px]")}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault()
            send()
          }
          if (event.key === "Escape") {
            event.stopPropagation()
            event.currentTarget.blur()
          }
        }}
      />
      <div className="mt-2 flex justify-end">
        <Tip label="Send" keys="⌘ Enter">
          <button
            type="submit"
            aria-label="Send the comment"
            disabled={!text.trim()}
            className={cn(round, "size-6 max-sm:size-10", text.trim() ? "bg-brand text-brand-ink hover:bg-(--press)" : "text-ink-2 disabled:opacity-100")}
          >
            <ArrowUpIcon size={14} />
          </button>
        </Tip>
      </div>
    </form>
  )
}

/** Until when a notification can wait. */
function Snooze({ clock, onSnooze }: { clock: number | null; onSnooze: (until: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const at = (hours: number) => new Date((clock ?? 0) + hours * 3600000)
  /* Nine in the morning, on this device. */
  const morning = (days: number) => {
    const date = at(days * 24)
    date.setHours(9, 0, 0, 0)
    return date
  }
  const choices: [string, () => Date][] = [
    ["In one hour", () => at(1)],
    ["Tomorrow", () => morning(1)],
    ["Next week", () => morning(7)],
    ["In a month", () => morning(30)],
  ]
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <Tip label="Snooze" keys="H">
        {/* A press opens it by itself. The click is for the H key. */}
        <DropdownMenuTrigger data-snooze onClick={() => setOpen(true)} className={cn(quiet, "max-sm:size-10")} aria-label="Snooze">
          <ClockIcon size={14} />
        </DropdownMenuTrigger>
      </Tip>
      <DropdownMenuContent align="end" sideOffset={4} data-density="compact" className={cn(menu, "min-w-[160px]")}>
        {choices.map(([name, until]) => (
          <DropdownMenuItem key={name} onSelect={() => onSnooze(until().toISOString())}>
            {name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Inbox({
  letters,
  issues,
  desk,
  openId,
  loading,
  error,
  children,
  onRetry,
  onMenu,
  onOpen,
  onChange,
  onDrop,
}: {
  letters: FocusNotification[]
  issues: FocusIssue[]
  desk: Desk
  openId: string | null
  loading: boolean
  error?: string
  children?: React.ReactNode
  onRetry?: () => void
  onMenu: () => void
  onOpen: (id: string) => void
  onChange?: (ids: string[], values: Partial<FocusNotification>) => void
  onDrop?: (ids: string[]) => void
}) {
  const [show, setShow] = React.useState({ read: true, snoozed: false, unreadFirst: false })
  const byId = new Map(issues.map((i) => [i.id, i]))
  const here = letters.filter((n) => show.snoozed || !isSnoozed(n, desk.clock))
  const list = here
    .filter((n) => show.read || !n.read || n.id === openId)
    .sort((a, b) => (show.unreadFirst ? Number(!!a.read) - Number(!!b.read) : 0) || b.at.localeCompare(a.at))
  const read = here.filter((n) => n.read).map((n) => n.id)
  const unread = here.filter((n) => !n.read).map((n) => n.id)
  const toggle = (label: string, key: keyof typeof show) => (
    <label className="flex min-h-8 items-center justify-between gap-3 text-ink-2 max-sm:min-h-10">
      {label}
      <Switch size="sm" checked={show[key]} onCheckedChange={(on) => setShow({ ...show, [key]: on })} className="h-[14px] w-[22px] [--thumb:10px] [--travel:8px]" />
    </label>
  )

  return (
    <>
      <section aria-label="Notifications" className={cn("flex w-[400px] shrink-0 flex-col border-e border-line-soft max-lg:w-[300px] max-md:w-full max-md:border-0", openId && "max-md:hidden")}>
        <header className="flex h-11 shrink-0 items-center gap-1.5 border-b border-line-soft ps-[18px] pe-2 max-sm:h-14 max-sm:border-0 max-sm:ps-4 max-sm:pe-3">
          <button type="button" className={cn(disc, "-ms-2 me-1 max-sm:ms-0 max-sm:size-10 lg:hidden")} aria-label="Open the menu" onClick={onMenu}>
            <MenuIcon size={16} />
          </button>
          <span className="max-sm:text-[20px] max-sm:font-semibold">Inbox</span>
          {!loading && !error && letters.length > 0 && (
            <>
              {(onChange || onDrop) && (
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(quiet, "max-sm:size-10")} aria-label="All notifications">
                    <MoreIcon size={14} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" sideOffset={4} data-density="compact" className={menu}>
                    {onChange && (
                      <DropdownMenuItem disabled={!unread.length} onSelect={() => onChange(unread, { read: true })}>
                        <CheckCheckIcon size={14} />
                        Mark all as read
                      </DropdownMenuItem>
                    )}
                    {onDrop && (
                      <DropdownMenuItem disabled={!read.length} onSelect={() => onDrop(read)}>
                        <ArchiveIcon size={14} />
                        Delete the read ones
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              <span className="flex-1" />
              <Popover>
                <Tip label="Display options">
                  <PopoverTrigger className={cn(quiet, "max-sm:size-10")} aria-label="Display options">
                    <SlidersIcon size={14} />
                    {(!show.read || show.snoozed || show.unreadFirst) && <Mark />}
                  </PopoverTrigger>
                </Tip>
                <PopoverContent align="end" sideOffset={4} data-density="compact" aria-label="Display options" className={cn(pop, "w-[250px] px-4 py-2 font-medium")}>
                  {toggle("Unread first", "unreadFirst")}
                  {toggle("Show read", "read")}
                  {toggle("Show snoozed", "snoozed")}
                </PopoverContent>
              </Popover>
            </>
          )}
        </header>
        {loading ? (
          <Bones inbox />
        ) : error ? (
          <Blank title="The inbox did not load" text={error} mark={<TriangleAlertIcon size={20} play="mount" />} action={onRetry && { label: "Try again", icon: <RotateCcwIcon size={14} />, run: onRetry }} />
        ) : !list.length ? (
          <Blank title="You are up to date" text={here.length ? "What you read is hidden." : "You hear here when somebody assigns, mentions or answers you."} mark={<InboxIcon size={20} play="mount" />} />
        ) : (
          <div
            role="listbox"
            data-letters
            tabIndex={0}
            aria-label="Notifications"
            aria-activedescendant={openId ? `letter-${openId}` : undefined}
            className="grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start gap-px overflow-y-auto overscroll-contain px-2 pt-[7px] pb-4 focus-ring-inset [scrollbar-width:none] max-sm:px-1.5 max-sm:pb-28"
          >
            {list.map((letter) => {
              const issue = byId.get(letter.issue)
              const who = desk.person(letter.who)
              return (
                <div
                  key={letter.id}
                  id={`letter-${letter.id}`}
                  role="option"
                  aria-selected={letter.id === openId}
                  data-letter={letter.id}
                  onClick={() => onOpen(letter.id)}
                  className={cn("flex h-14 cursor-default items-center gap-3 rounded-[8px] px-2.5 max-sm:h-16", glow, letter.id === openId ? "bg-hover" : "hover:bg-(--point)")}
                >
                  <span className="relative shrink-0">
                    {who ? (
                      <Face person={who} size="size-8 text-[12px]" />
                    ) : (
                      <span className="grid size-8 place-items-center rounded-full bg-(--late)/14">
                        <DueMark state="late" />
                      </span>
                    )}
                    {who && <span className="absolute -end-1 -bottom-0.5 grid size-[15px] place-items-center rounded-full bg-page text-ink-2 ring-1 ring-line">{LETTER_ICONS[letter.kind]}</span>}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex h-[19px] items-center gap-1.5">
                      {!letter.read && (
                        <span className="size-2 shrink-0 rounded-full bg-brand">
                          <span className="sr-only">Unread</span>
                        </span>
                      )}
                      <span className={cn("min-w-0 flex-1 truncate", letter.read && letter.id !== openId && "text-ink-2")}>{issue ? `${issue.key} ${issue.title}` : "A deleted issue"}</span>
                      {issue && <StatusMark status={desk.status(issue.status)} />}
                    </span>
                    <span className="flex h-[19px] items-center gap-2 text-[12px] font-[450] text-ink-2">
                      <span className="min-w-0 flex-1 truncate">{letter.text}</span>
                      {isSnoozed(letter, desk.clock) && <ClockIcon size={12} play="none" />}
                      <time dateTime={letter.at} suppressHydrationWarning className="shrink-0">
                        {ago(letter.at, desk, true)}
                      </time>
                    </span>
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>
      {children || (
        <div className="flex min-w-0 flex-1 max-md:hidden">
          {!loading && !error && (
            <Blank title={unread.length ? count(unread.length, "unread notification") : "Nothing left to read"} text="Pick one to see its issue here. J and K go through them." mark={<InboxIcon size={20} play="none" />} />
          )}
        </div>
      )}
    </>
  )
}

function Blank({ title, text, mark, action }: { title: string; text: string; mark?: React.ReactNode; action?: { label: string; icon?: React.ReactNode; keys?: string; run: () => void } }) {
  return (
    <div className="m-auto flex w-full max-w-[380px] flex-col items-start px-6 pb-20">
      {mark ? <span className="grid size-11 place-items-center rounded-full text-ink-2 ring-1 ring-line-strong">{mark}</span> : <Papers />}
      <h2 className="mt-5 text-[15px] font-semibold tracking-[-0.01em]">{title}</h2>
      <p className="mt-2 leading-5 font-[450] text-ink-2">{text}</p>
      {action && (
        <button type="button" onClick={action.run} className={cn(round, "mt-5 h-7 gap-1.5 bg-brand px-3 text-[12px] font-medium text-brand-ink hover:bg-(--press) max-sm:h-10 max-sm:px-4 max-sm:text-[14px]")}>
          {action.icon}
          {action.label}
          {action.keys && <kbd className="-me-1 grid size-[17px] place-items-center rounded-[4px] border border-brand-ink/35 text-[10.5px] font-medium max-sm:hidden">{action.keys}</kbd>}
        </button>
      )}
    </div>
  )
}

/** Three cards behind each other, for a list with nothing in it. */
function Papers() {
  return (
    <svg width="88" height="66" viewBox="0 0 88 66" fill="none" aria-hidden className="text-ink-3">
      <rect x="16.5" y="1.5" width="55" height="26" rx="6" className="stroke-line-strong" />
      <rect x="8.5" y="11.5" width="71" height="28" rx="7" className="fill-page stroke-line-strong" />
      <rect x="1.5" y="23.5" width="85" height="34" rx="8" className="fill-surface" stroke="currentColor" />
      <circle cx="16" cy="40.5" r="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.6 1.55" />
      <path d="M28 40.5h32M68 40.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const BONES = [46, 33, 58, 27, 40, 52, 30, 44, 36, 61, 29, 49, 38, 55]

/** The list before it is there. */
function Bones({ inbox }: { inbox?: boolean }) {
  const bone = "rounded-full bg-fill animate-pulse motion-reduce:animate-none"
  return (
    <div role="status" className="min-h-0 flex-1 overflow-hidden px-[7px]">
      <span className="sr-only">Loading</span>
      {inbox
        ? BONES.slice(0, 7).map((wide, n) => (
            <div key={n} className="flex h-[57px] items-center gap-3 px-2.5">
              <span className={cn(bone, "size-8")} />
              <span className="grid flex-1 gap-2.5">
                <span className={cn(bone, "h-2.5")} style={{ width: `${wide + 30}%` }} />
                <span className={cn(bone, "h-2")} style={{ width: `${wide}%` }} />
              </span>
            </div>
          ))
        : BONES.map((wide, n) => (
            <React.Fragment key={n}>
              {n % 5 === 0 && (
                <div className="mb-0.5 flex h-9 items-center gap-3 rounded-[8px] bg-(--head) ps-[37px]">
                  <span className={cn(bone, "size-3.5 bg-raised")} />
                  <span className={cn(bone, "h-2.5 w-20 bg-raised")} />
                </div>
              )}
              <div className="flex h-11 items-center gap-4 ps-9 pe-5 max-sm:ps-4">
                <span className={cn(bone, "h-2.5 w-3.5 max-sm:hidden")} />
                <span className={cn(bone, "h-2.5 w-10 max-sm:hidden")} />
                <span className={cn(bone, "size-3.5")} />
                <span className={cn(bone, "h-2.5")} style={{ width: `${wide}%` }} />
                <span className="flex-1" />
                <span className={cn(bone, "h-[18px] w-24 max-md:hidden")} />
                <span className={cn(bone, "size-[18px]")} />
              </div>
            </React.Fragment>
          ))}
    </div>
  )
}

/* Small marks */

/* The Escape presses that only closed a tooltip. They still count for the page. */
const tipKeys = new WeakSet<Event>()

function Tip({ label, keys, side, children }: { label: string; keys?: string; side?: "left" | "top" | "bottom"; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side ?? "bottom"}
        data-density="compact"
        className={cn(look, "rounded-[8px] bg-surface px-2 text-[12px] text-ink max-sm:hidden")}
        onEscapeKeyDown={(event) => void tipKeys.add(event)}
      >
        {label}
        {keys && <Keys keys={keys} boxed />}
      </TooltipContent>
    </Tooltip>
  )
}

/** "⇧ P" as keys. Between two of them a word such as "then" stays a word. */
function Keys({ keys, boxed, className }: { keys: string; boxed?: boolean; className?: string }) {
  if (!keys) return null
  return (
    <span className={cn("flex items-center gap-1 ps-3 text-[12px] font-[450] text-ink-2", boxed ? "ps-0" : "max-sm:hidden", className)}>
      {keys.split(" ").map((key, n) =>
        boxed && key !== "or" && key !== "then" ? (
          <kbd key={n} className="grid h-[18px] min-w-[18px] place-items-center rounded-[5px] border border-line-strong px-1 font-[inherit] text-[11px]">
            {key}
          </kbd>
        ) : (
          <kbd key={n} className="font-[inherit]">
            {key}
          </kbd>
        )
      )}
    </span>
  )
}

/** The dot on a button that something is set. */
function Mark() {
  return <span className="absolute end-px top-px size-[7px] max-sm:end-1 max-sm:top-1 rounded-full bg-brand ring-2 ring-page" />
}

function Caret({ open, still }: { open: boolean; still?: boolean }) {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      aria-hidden
      className={cn("size-2 shrink-0 fill-current transition-[rotate] duration-150 motion-reduce:transition-none", !open && "-rotate-90 rtl:rotate-90", still && "opacity-80")}
    >
      <path d="M1.3 2.2h5.4c.5 0 .8.5.5.9L4.5 6.6a.6.6 0 0 1-1 0L.8 3.1c-.3-.4 0-.9.5-.9Z" />
    </svg>
  )
}

function Corners({ small }: { small: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {small ? <path d="M13.5 2.5 9.75 6.25M9.75 3v3.25H13M2.5 13.5l3.75-3.75M6.25 13V9.75H3" /> : <path d="M9.5 6.5l4-4M10 2.25h3.75V6M6.5 9.5l-4 4M6 13.75H2.25V10" />}
    </svg>
  )
}

function Box({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={cn("grid size-4 place-items-center rounded-[4px] border", on ? "border-brand bg-brand text-brand-ink" : "border-edge bg-field")}>
      {on && <CheckIcon size={12} strokeWidth={2} play="none" className="text-brand-ink!" />}
    </span>
  )
}

function Dot({ color, className }: { color: string; className?: string }) {
  return <span aria-hidden className={cn("size-[9px] shrink-0 rounded-full", className)} style={{ background: color }} />
}

function TeamMark({ team }: { team: FocusTeam }) {
  return (
    <span aria-hidden className="grid size-3.5 shrink-0 place-items-center">
      {team.icon ?? <span className="grid size-3.5 place-items-center rounded-[4px] bg-brand text-[9px] font-semibold text-brand-ink">{initials(team.name).slice(0, 1)}</span>}
    </span>
  )
}

function ProjectMark({ project }: { project?: FocusProject }) {
  return <BoxIcon size={14} play="none" className="shrink-0" style={{ color: project?.color }} />
}

/** Initials on a colour, or a dashed head when there is nobody. */
function Face({ person, size = "size-[18px] text-[8px]" }: { person?: FocusPerson; size?: string }) {
  if (!person)
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="size-[18px] shrink-0 text-ink-3">
        <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.6 1.96" />
        <circle cx="9" cy="7.4" r="2" fill="currentColor" />
        <path d="M5.4 12.6c.5-1.6 1.9-2.4 3.6-2.4s3.1.8 3.6 2.4a5.2 5.2 0 0 1-7.2 0Z" fill="currentColor" />
      </svg>
    )
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center rounded-full leading-none font-medium tracking-[-0.02em] text-white select-none", size)}
      style={{ background: person.color ?? FACES[[...person.id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % FACES.length] }}
    >
      {initials(person.name)}
    </span>
  )
}

/** How far an issue is: a dashed ring, a ring, a ring that fills, a full circle. */
function StatusMark({ status }: { status: FocusStatus }) {
  const { kind, progress = 0.5 } = status
  const full = kind === "completed" || kind === "canceled" || kind === "triage"
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="size-3.5 shrink-0" style={{ color: `var(${STATUS_COLORS[kind === "started" && progress > 0.5 ? "review" : kind]})` }}>
      {full ? (
        <circle cx="7" cy="7" r="7" fill="currentColor" />
      ) : (
        <circle cx="7" cy="7" r="6.1" stroke="currentColor" strokeWidth={kind === "backlog" ? 1.4 : 1.6} strokeDasharray={kind === "backlog" ? "1.4 1.794" : undefined} />
      )}
      {kind === "started" && <path d={wedge(progress)} fill="currentColor" />}
      {kind === "completed" && <path d="m4.1 7.3 2 2 3.9-4.4" className="stroke-(--mark-ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "canceled" && <path d="m4.9 4.9 4.2 4.2m0-4.2L4.9 9.1" className="stroke-(--mark-ink)" strokeWidth="1.5" strokeLinecap="round" />}
      {kind === "triage" && <path d="M4 7h6M8.2 5.2 10 7 8.2 8.8" className="stroke-(--mark-ink)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
/** A slice of a circle around 7,7, from the top and with the clock. */
function wedge(part: number) {
  const turn = Math.min(part, 0.999) * 2 * Math.PI
  return `M7 7V3.5A3.5 3.5 0 ${part > 0.5 ? 1 : 0} 1 ${(7 + 3.5 * Math.sin(turn)).toFixed(2)} ${(7 - 3.5 * Math.cos(turn)).toFixed(2)}Z`
}
const STATUS_COLORS: Record<FocusStatusKind | "review", string> = {
  triage: "--hot",
  backlog: "--todo",
  unstarted: "--todo",
  started: "--started",
  review: "--review",
  completed: "--done",
  canceled: "--stopped",
}

/** Three bars that fill up. Urgent is the only one that shouts. */
function PriorityMark({ level, plain }: { level: FocusPriority; plain?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden className="size-4 shrink-0 text-ink-2">
      {level === 0 ? (
        [1.5, 6.5, 11.5].map((x) => <rect key={x} x={x} y="7.25" width="3" height="1.5" rx="0.5" />)
      ) : level === 1 ? (
        <>
          <rect x="1.25" y="1.25" width="13.5" height="13.5" rx="3.5" style={{ fill: plain ? undefined : "var(--hot)" }} />
          <path d="M7.15 4.3h1.7l-.2 4.6h-1.3Z" className="fill-(--mark-ink)" />
          <circle cx="8" cy="11" r="0.95" className="fill-(--mark-ink)" />
        </>
      ) : (
        [6, 9, 12].map((tall, n) => <rect key={tall} x={1.5 + n * 5} y={14 - tall} width="3" height={tall} rx="1" opacity={n < 5 - level ? 1 : 0.38} />)
      )}
    </svg>
  )
}

function DueMark({ state }: { state?: "late" | "soon" | null }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="size-3.5 shrink-0 text-ink-2" style={state ? { color: state === "late" ? "var(--late)" : "var(--hot)" } : undefined}>
      <rect x="1.25" y="1.25" width="11.5" height="11.5" rx="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1.4 3.9A2.6 2.6 0 0 1 4 1.3h6a2.6 2.6 0 0 1 2.6 2.6v.9H1.4Z" fill="currentColor" />
      {state === "late" && <path d="m5.4 7.2 3.2 3.2m0-3.2-3.2 3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  )
}

/** How big it is. */
function Mountain() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="size-3.5 shrink-0 fill-current text-ink-2">
      <path d="M6.4 2.1 1.5 11a.8.8 0 0 0 .7 1.2h4.2Z" opacity="0.5" />
      <path d="M7.6 2.1 12.5 11a.8.8 0 0 1-.7 1.2H7.6Z" />
    </svg>
  )
}

function Ring({ done, all }: { done: number; all: number }) {
  const part = all ? done / all : 0
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="size-3.5 shrink-0">
      <circle cx="7" cy="7" r="5.5" className="stroke-line-strong" strokeWidth="1.6" />
      {part > 0 && <circle cx="7" cy="7" r="5.5" className="stroke-brand" strokeWidth="1.6" strokeLinecap={part < 1 ? "round" : undefined} strokeDasharray={`${34.56 * part} 34.56`} transform="rotate(-90 7 7)" />}
    </svg>
  )
}

const LETTER_ICONS: Record<FocusNotification["kind"], React.ReactNode> = {
  assigned: <UserIcon size={10} play="none" />,
  comment: <MessageIcon size={10} play="none" />,
  mention: <AtSignIcon size={10} play="none" />,
  status: <RotateCcwIcon size={10} play="none" />,
  due: <ClockIcon size={10} play="none" />,
}

function fieldIcon(field: FilterField) {
  switch (field) {
    case "status":
      return <StatusMark status={{ id: "", name: "", kind: "backlog" }} />
    case "priority":
      return <PriorityMark level={2} plain />
    case "assignee":
      return <UserIcon size={14} play="none" className="shrink-0 text-ink-2" />
    case "creator":
      return <PencilIcon size={14} play="none" className="shrink-0 text-ink-2" />
    case "label":
      return <TagIcon size={14} play="none" className="shrink-0 text-ink-2" />
    case "project":
      return <BoxIcon size={14} play="none" className="shrink-0 text-ink-2" />
    case "due":
      return <DueMark />
    case "estimate":
      return <Mountain />
  }
}

function iconOf(field: FilterField, value: string, desk: Desk): React.ReactNode {
  switch (field) {
    case "status":
      return <StatusMark status={desk.status(value)} />
    case "priority":
      return <PriorityMark level={Number(value) as FocusPriority} />
    case "assignee":
    case "creator":
      return <Face person={desk.person(value)} />
    case "label": {
      const label = desk.label(value)
      return label ? <Dot color={label.color} /> : fieldIcon(field)
    }
    case "project":
      return <ProjectMark project={desk.project(value)} />
    default:
      return fieldIcon(field)
  }
}

/* The helpers */

/** The same function for as long as a part lives, which always does what the last render said. */
function useStable<A extends unknown[]>(run: (...args: A) => void) {
  const latest = React.useRef(run)
  React.useLayoutEffect(() => {
    latest.current = run
  })
  return React.useCallback((...args: A) => latest.current(...args), [])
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
const isSafe = (href: string) => /^(https?:|mailto:|tel:|\/|#)/i.test(href)
const isDone = (issue: FocusIssue, desk: Desk) => ["completed", "canceled"].includes(desk.status(issue.status).kind)
const isSnoozed = (letter: FocusNotification, clock: number | null) => !!letter.snoozedUntil && (clock === null || Date.parse(letter.snoozedUntil) > clock)
/** A day as a date at noon on this device, so no zone moves it. */
const fromDay = (iso: string) => new Date(`${iso}T12:00:00`)
const addDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 864e5).toISOString().slice(0, 10)
/** The day a moment falls on in a zone, as yyyy-mm-dd. */
const dayIn = (clock: number, timeZone: string) => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone }).format(clock)
const dueName = (iso: string) => formatDate(iso, day, iso)
/** Where it stands when people order by hand. One that was never moved goes by its age, the newest first. */
const orderOf = (issue: FocusIssue) => issue.order ?? -Date.parse(issue.createdAt) / 1000
const branchName = (issue: FocusIssue, me: FocusPerson) =>
  `${me.name.split(" ")[0]}/${issue.key}-${issue.title}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9/]+/g, "-")
    .slice(0, 60)
    .replace(/-+$/, "")

function dueState(issue: FocusIssue, desk: Desk) {
  if (!issue.due || !desk.today || isDone(issue, desk)) return null
  return issue.due < desk.today ? "late" : issue.due <= addDays(desk.today, 7) ? "soon" : null
}

/** "13min ago". `short` leaves out the last word. */
function ago(iso: string, desk: Desk, short = false) {
  if (desk.clock === null) return desk.when(iso)
  const minutes = Math.floor((desk.clock - Date.parse(iso)) / 60000)
  if (minutes < 1) return short ? "now" : "just now"
  const text = minutes < 60 ? `${minutes}min` : minutes < 1440 ? `${Math.floor(minutes / 60)}h` : minutes < 10080 ? `${Math.floor(minutes / 1440)}d` : minutes < 80640 ? `${Math.floor(minutes / 10080)}w` : null
  return text ? (short ? text : `${text} ago`) : desk.when(iso)
}

function belongs(issue: FocusIssue, tab: FocusTab, { me, status }: Desk) {
  const { kind } = status(issue.status)
  switch (tab) {
    case "all":
      return true
    case "active":
      return kind === "started" || kind === "unstarted"
    case "backlog":
      return kind === "backlog" || kind === "triage"
    case "assigned":
      return issue.assignee === me.id
    case "created":
      return issue.creator === me.id
    case "subscribed":
      return !!issue.subscribers?.includes(me.id)
  }
}

function keepsDone(issue: FocusIssue, completed: FocusDisplay["completed"], desk: Desk) {
  if (completed === "all" || !isDone(issue, desk)) return true
  if (completed === "none" || desk.clock === null) return false
  return desk.clock - Date.parse(issue.updatedAt ?? issue.createdAt) < (completed === "week" ? 7 : 31) * 864e5
}

function fits(issue: FocusIssue, filter: Pick<FocusFilter, "field" | "values" | "not">, today: string | null) {
  const has = filter.values.some((value) => {
    if (filter.field === "label") return value ? !!issue.labels?.includes(value) : !issue.labels?.length
    if (filter.field === "creator") return issue.creator === value
    if (filter.field !== "due") return valuesOf([issue], filter.field).includes(value)
    if (!issue.due || !today) return !issue.due && value === "none"
    return value === "late" ? issue.due < today : value === "week" ? issue.due >= today && issue.due <= addDays(today, 7) : value === "later" && issue.due > addDays(today, 7)
  })
  return has !== !!filter.not
}

function toggleFilter(filters: FocusFilter[], field: FilterField, value: string): FocusFilter[] {
  if (!filters.some((f) => f.field === field)) return [...filters, { field, values: [value] }]
  return filters
    .map((f) => (f.field === field ? { ...f, values: f.values.includes(value) ? f.values.filter((v) => v !== value) : [...f.values, value] } : f))
    .filter((f) => f.values.length)
}

/** What all of these issues have in common, as the values of a picker. */
function valuesOf(issues: FocusIssue[], field: FocusField): string[] {
  const of = (issue: FocusIssue) => {
    if (field === "label") return issue.labels ?? NONE
    if (field === "priority") return [String(issue.priority)]
    return [String(issue[field] ?? "")]
  }
  return issues.length ? of(issues[0]).filter((value) => issues.every((i) => of(i).includes(value))) : NONE
}

/** What changes when a value is picked. Null when it is that already. */
function valuesFor(issue: FocusIssue, field: FocusField, value: string, add: boolean): { values: Partial<FocusIssue>; from: string | null; to: string | null } | null {
  if (field === "label") {
    const now = issue.labels ?? []
    if (!value) return now.length ? { values: { labels: [] }, from: now[0], to: null } : null
    if (now.includes(value) === add) return null
    return { values: { labels: add ? [...now, value] : now.filter((l) => l !== value) }, from: add ? null : value, to: add ? value : null }
  }
  const [from] = valuesOf([issue], field)
  if (from === value) return null
  const next = field === "priority" ? (Number(value) as FocusPriority) : field === "estimate" ? Number(value) || null : value || null
  return { values: { [field]: next }, from: from || null, to: value || null }
}

/** What a new issue starts with when it is made inside a group. */
function valuesForGroup(id: string, grouping: FocusDisplay["grouping"], desk: Desk): Partial<FocusDraft> {
  if (grouping === "none") return {}
  const empty = { id: "", status: "", priority: 0 } as unknown as FocusIssue
  return grouping === "status" ? { status: desk.status(id).id } : (valuesFor(empty, grouping, id, true)?.values ?? {})
}

type Option = { value: string; name: string; icon: React.ReactNode; hint?: string }

/** The values to pick from. A filter has other days, and "no labels". */
function optionsFor(field: FilterField, desk: Desk, filter?: false): Option[]
function optionsFor(field: FilterField, desk: Desk, filter: true): (Option & { label: string })[]
function optionsFor(field: FilterField, desk: Desk, filter?: boolean): (Option & { label: string })[] {
  const make = (value: string, name = nameOf(field, value, desk), hint?: string) => ({ value, name, label: name, hint, icon: iconOf(field, value, desk) })
  const { me, today } = desk
  switch (field) {
    case "status":
      return desk.statuses.map((s) => make(s.id))
    case "priority":
      return ["0", "1", "2", "3", "4"].map((v) => make(v))
    case "assignee":
      return [make(""), make(me.id, `${me.name} (you)`), ...desk.people.filter((p) => p.id !== me.id).map((p) => make(p.id))]
    case "creator":
      return desk.people.map((p) => make(p.id))
    case "label":
      return [...(filter ? [make("")] : []), ...desk.labels.map((l) => make(l.id))]
    case "project":
      return [make(""), ...desk.projects.map((p) => make(p.id))]
    case "estimate":
      return ["", "1", "2", "3", "5", "8"].map((v) => make(v))
    case "due": {
      const icon = <DueMark />
      if (filter)
        return [
          { ...make("late", "Overdue"), icon: <DueMark state="late" /> },
          { ...make("week", "In the next week"), icon: <DueMark state="soon" /> },
          { ...make("later", "Later"), icon },
          { ...make("none", "No due date"), icon },
        ]
      if (!today) return [make("")]
      const friday = addDays(today, (5 - new Date(`${today}T00:00:00Z`).getUTCDay() + 7) % 7 || 7)
      return [
        make(today, "Today", dueName(today)),
        make(addDays(today, 1), "Tomorrow", dueName(addDays(today, 1))),
        ...(friday === addDays(today, 1) ? [] : [make(friday, "Friday", dueName(friday))]),
        ...(friday === addDays(today, 7) ? [] : [make(addDays(today, 7), "In a week", dueName(addDays(today, 7)))]),
        make(addDays(today, 14), "In two weeks", dueName(addDays(today, 14))),
        make(""),
      ]
    }
  }
}

/** A value in words. */
function nameOf(field: FilterField, value: string, desk: Desk): string {
  switch (field) {
    case "status":
      return desk.status(value).name
    case "priority":
      return PRIORITIES[Number(value)] ?? PRIORITIES[0]
    case "assignee":
    case "creator":
      return value ? (desk.person(value)?.name ?? "Somebody") : "No assignee"
    case "label":
      return value ? (desk.label(value)?.name ?? "A deleted label") : "No labels"
    case "project":
      return value ? (desk.project(value)?.name ?? "A deleted project") : "No project"
    case "estimate":
      return value ? count(Number(value), "point") : "No estimate"
    case "due":
      return value ? formatDate(value, desk.today && value.slice(0, 4) !== desk.today.slice(0, 4) ? dayYear : day, value) : "No due date"
  }
}

const KIND_ORDER: FocusStatusKind[] = ["triage", "started", "unstarted", "backlog", "completed", "canceled"]

/** The list in its groups, each in its order. The list begins with what is going on, the board keeps the order of the work. */
function groupIssues(shown: FocusIssue[], display: FocusDisplay, tab: FocusTab, desk: Desk): Group[] {
  const place = new Map(desk.statuses.map((s, n) => [s.id, n]))
  const turn = display.reverse && display.ordering !== "manual" ? -1 : 1
  const text = (a = "", b = "") => (a < b ? -1 : a > b ? 1 : 0)
  const first = (a: FocusIssue, b: FocusIssue) => {
    switch (display.ordering) {
      case "manual":
        return 0
      case "priority":
        return (a.priority || 5) - (b.priority || 5)
      case "status":
        return (place.get(a.status) ?? 0) - (place.get(b.status) ?? 0)
      case "created":
        return text(b.createdAt, a.createdAt)
      case "updated":
        return text(b.updatedAt ?? b.createdAt, a.updatedAt ?? a.createdAt)
      case "due":
        return text(a.due ?? "9999", b.due ?? "9999")
    }
  }
  const sorted = shown
    .map((issue) => ({ issue, order: orderOf(issue) }))
    .sort((a, b) => first(a.issue, b.issue) * turn || a.order - b.order)
    .map((x) => x.issue)
  const { grouping } = display
  if (grouping === "none") return shown.length ? [{ id: "all", name: "Issues", icon: <CopyIcon size={14} play="none" />, issues: sorted }] : []

  let options = optionsFor(grouping, desk, true)
  if (grouping === "status") {
    if (tab === "active" || tab === "backlog") options = options.filter((o) => belongs({ status: o.value } as FocusIssue, tab, desk))
    if (display.layout === "list")
      options.sort((a, b) => {
        const [x, y] = [desk.status(a.value).kind, desk.status(b.value).kind]
        return KIND_ORDER.indexOf(x) - KIND_ORDER.indexOf(y) || (x === "started" ? -1 : 1) * ((place.get(a.value) ?? 0) - (place.get(b.value) ?? 0))
      })
  } else if (grouping === "priority") options.push(options.shift()!)
  else if (grouping !== "label") options.push(options.shift()!)
  const groups = options.map(({ value, label, icon }) => {
    const issues = sorted.filter((issue) => fits(issue, { field: grouping, values: [value] }, desk.today))
    const kind = grouping === "status" ? desk.status(value).kind : null
    if (display.recentDone && kind && (kind === "completed" || kind === "canceled")) issues.sort((a, b) => text(b.updatedAt ?? b.createdAt, a.updatedAt ?? a.createdAt))
    const tint = grouping === "label" ? desk.label(value)?.color : kind ? `var(${STATUS_COLORS[kind === "started" && (desk.status(value).progress ?? 0) > 0.5 ? "review" : kind]})` : undefined
    return { id: value, name: label, icon, tint, issues }
  })
  return display.layout === "board" || display.emptyGroups ? groups : groups.filter((g) => g.issues.length)
}

function lineIcon(line: FocusActivity, desk: Desk): React.ReactNode {
  const small = "shrink-0 text-ink-2"
  switch (line.kind) {
    case "status":
      return <StatusMark status={desk.status(line.to ?? "")} />
    case "priority":
      return <PriorityMark level={Number(line.to ?? 0) as FocusPriority} />
    case "label":
      return <TagIcon size={14} play="none" className={small} />
    case "project":
      return <BoxIcon size={14} play="none" className={small} />
    case "due":
      return <DueMark />
    case "estimate":
      return <Mountain />
    case "title":
    case "text":
      return <PencilIcon size={14} play="none" className={small} />
    default:
      return <Face person={desk.person(line.who)} size="size-3.5 text-[6.5px]" />
  }
}

/** What somebody did, after their name. */
function sentence(line: FocusActivity, desk: Desk): React.ReactNode {
  const name = (value: string) => <span className="text-ink">{nameOf(line.kind as FocusField, value, desk)}</span>
  const { from, to } = line
  switch (line.kind) {
    case "created":
      return "created the issue"
    case "title":
      return "changed the title"
    case "text":
      return "updated the description"
    case "parent":
      return "moved it under another issue"
    case "assignee":
      if (!to) return "removed the assignee"
      return to === line.who ? "took the issue" : <>assigned it to {name(to)}</>
    case "status":
      return from ? (
        <>
          moved it from {name(from)} to {name(to ?? "")}
        </>
      ) : (
        <>moved it to {name(to ?? "")}</>
      )
    case "label":
      return to ? <>added the label {name(to)}</> : from ? <>removed the label {name(from)}</> : "removed the labels"
    case "priority":
      return to && to !== "0" ? <>set the priority to {name(to)}</> : "removed the priority"
    case "project":
      return to ? <>added it to {name(to)}</> : "took it out of its project"
    case "due":
      return to ? <>set the due date to {name(to)}</> : "removed the due date"
    case "estimate":
      return to ? <>set the estimate to {name(to)}</> : "removed the estimate"
    default:
      return ""
  }
}

export {
  FocusIssuesScreen,
  type FocusActivity,
  type FocusDisplay,
  type FocusDraft,
  type FocusField,
  type FocusFilter,
  type FocusIssue,
  type FocusLabel,
  type FocusLinks,
  type FocusNotification,
  type FocusPage,
  type FocusPanel,
  type FocusPerson,
  type FocusPlace,
  type FocusPriority,
  type FocusProject,
  type FocusReaction,
  type FocusStatus,
  type FocusTab,
  type FocusTeam,
}
