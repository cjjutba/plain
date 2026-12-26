"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { BellIcon } from "@/components/icons/bell"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { CopyIcon } from "@/components/icons/copy"
import { ExpandIcon } from "@/components/icons/expand"
import { FilterIcon } from "@/components/icons/filter"
import { FolderIcon } from "@/components/icons/folder"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { HomeIcon } from "@/components/icons/home"
import { LineChartIcon } from "@/components/icons/line-chart"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { LockIcon } from "@/components/icons/lock"
import { MailIcon } from "@/components/icons/mail"
import { MessageIcon } from "@/components/icons/message"
import { MinusIcon } from "@/components/icons/minus"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { SearchIcon } from "@/components/icons/search"
import { SlidersIcon } from "@/components/icons/sliders"
import { StarIcon } from "@/components/icons/star"
import { TargetIcon } from "@/components/icons/target"
import { ThumbsUpIcon } from "@/components/icons/thumbs-up"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Calendar } from "@/components/ui/calendar"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { attempt, followLink, initials, localDay, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"

/*
 * A project on a timeline. Tasks are bars that pack into rows without
 * touching, arrows show what waits for what, and a bar is dragged to move,
 * stretch or link it. The list, the overview and the task pane show the same
 * tasks, and a page above them shows the status of every project.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, light and dark, so nothing outside it changes. Change the colours
 * here. --bar is the charcoal of the top bar and the sidebar, --canvas the
 * days, --weekend the days off, --grid the line after each day, --strong the
 * line under a section, --clash an arrow that cannot work out. What a bar or a
 * person can be painted in is in PAINT, right below.
 */
const look = [
  "[font-family:-apple-system,BlinkMacSystemFont,'Segoe_UI',system-ui,Roboto,sans-serif] subpixel-antialiased",
  "[--page:#ffffff] [--surface:#ffffff] [--canvas:#f1f1f3] [--field:#ffffff] [--sheet:#f2f4f5] [--weekend:#e5e5e7] [--grid:#dcdcde] [--grid-off:#d6d5d8] [--strong:#c0c0c2]",
  "[--fill:rgb(30_31_33/0.05)] [--hover:rgb(30_31_33/0.07)] [--ink:#1e1f21] [--ink-2:#58595c] [--ink-3:#66676a]",
  "[--line:#e3e3e4] [--line-soft:#ececed] [--line-button:#c9c9cb] [--line-field:#8b8c8f] [--card-radius:18px] [--edge:#7b7c7f] [--pick:#e6f0fd] [--pick-ink:#2b57b4] [--veil:rgb(30_31_33/0.45)]",
  "[--brand:#3f6ac4] [--brand-ink:#ffffff] [--press:#3258aa] [--focus:#3f6ac4] [--today:#c3cbe0] [--mix-done:42%] [--mix-dim:22%] [--arrow:#6d6e6f] [--clash:#cf4562]",
  "[--ok:#4d9474] [--ok-ink:#17664a] [--ok-soft:#e3f8ee] [--soon:#d99a2b] [--soon-ink:#7d4e00] [--soon-soft:#fdf2dc] [--danger:#cf4562] [--danger-ink:#b0274a] [--danger-soft:#fdeaee] [--hold:#4d72c9] [--hold-ink:#2b57b4] [--hold-soft:#e8effc]",
  "[--bar:#28282a] [--bar-focus:#9dbbff] [--bar-act:#d8412f] [--bar-new:#ff6a5a] [--bar-ok:#7ccba6] [--warm:#eeb562] [--warm-hover:#f5c67f] [--warm-ink:#1e1f21] [--bar-ink:#f5f4f3] [--bar-ink-2:#b4b2b5] [--bar-line:#424244] [--bar-edge:#77767a] [--bar-pick:#454447] [--bar-field:#4c4b4e] [--bar-card:#252527]",
  "[--elev-card:0_1px_3px_rgb(30_31_33/0.1)] [--elev-pop:0_0_0_1px_rgb(30_31_33/0.08),0_6px_20px_rgb(30_31_33/0.14)] [--radius:6px]",
  "dark:[--page:#1e1f21] dark:[--surface:#2a2b2d] dark:[--canvas:#262729] dark:[--field:#1e1f21] dark:[--sheet:#252628] dark:[--weekend:#1f2022] dark:[--grid:#343538] dark:[--grid-off:#2c2d30] dark:[--strong:#4f5054]",
  "dark:[--fill:rgb(255_255_255/0.06)] dark:[--hover:rgb(255_255_255/0.09)] dark:[--ink:#f5f4f3] dark:[--ink-2:#b9b7ba] dark:[--ink-3:#a5a3a6]",
  "dark:[--line:#3b3c3f] dark:[--line-soft:#333437] dark:[--line-button:#565759] dark:[--line-field:#7f7e82] dark:[--edge:#8a898d] dark:[--pick:#2b3850] dark:[--pick-ink:#9dbbff] dark:[--veil:rgb(0_0_0/0.55)]",
  "dark:[--brand:#4870cb] dark:[--brand-ink:#ffffff] dark:[--press:#3f66bb] dark:[--focus:#7ea4f5] dark:[--today:#4c5f8f] dark:[--mix-done:18%] dark:[--mix-dim:12%] dark:[--arrow:#97969a] dark:[--clash:#f0708a]",
  "dark:[--ok:#5da283] dark:[--ok-ink:#8fdab8] dark:[--ok-soft:#1f3a2f] dark:[--soon:#f1bd6c] dark:[--soon-ink:#f3cb8b] dark:[--soon-soft:#40321c] dark:[--danger:#f0708a] dark:[--danger-ink:#ff9fb2] dark:[--danger-soft:#47242d] dark:[--hold:#7ea4f5] dark:[--hold-ink:#a9c3ff] dark:[--hold-soft:#27344f]",
  "dark:[--elev-card:0_1px_3px_rgb(0_0_0/0.35)] dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.1),0_8px_24px_rgb(0_0_0/0.45)]",
]

/* --paint fills a bar, a face or a dot, and --on-paint is for words on it. Both hold in light and dark. */
const PAINT = {
  red: { name: "Red", set: "[--paint:#f28b8b] [--on-paint:#4d1111]" },
  orange: { name: "Orange", set: "[--paint:#fa9a62] [--on-paint:#4a2004]" },
  amber: { name: "Amber", set: "[--paint:#edbf6e] [--on-paint:#442d05]" },
  yellow: { name: "Yellow", set: "[--paint:#f4dc6e] [--on-paint:#403703]" },
  lime: { name: "Lime", set: "[--paint:#b5d870] [--on-paint:#2a3a08]" },
  green: { name: "Green", set: "[--paint:#74c69f] [--on-paint:#0c3524]" },
  teal: { name: "Teal", set: "[--paint:#8adcd4] [--on-paint:#0b3a36]" },
  sky: { name: "Sky", set: "[--paint:#8fcdf0] [--on-paint:#0b3247]" },
  blue: { name: "Blue", set: "[--paint:#7ba6f7] [--on-paint:#0e2550]" },
  purple: { name: "Purple", set: "[--paint:#c69ae6] [--on-paint:#351652]" },
  pink: { name: "Pink", set: "[--paint:#f2a6dd] [--on-paint:#4a1439]" },
  grey: { name: "Grey", set: "[--paint:#c3c3c7] [--on-paint:#26272a]" },
} as const
type PaintName = keyof typeof PAINT
const PAINTS = Object.keys(PAINT) as PaintName[]

const PRIORITY = {
  high: { name: "High", color: "red" },
  medium: { name: "Medium", color: "orange" },
  low: { name: "Low", color: "amber" },
} as const satisfies Record<string, { name: string; color: PaintName }>
type Priority = keyof typeof PRIORITY

const STATUS = {
  "on-track": { name: "On track", dot: "bg-ok", text: "text-ok-ink", soft: "bg-ok-soft" },
  "at-risk": { name: "At risk", dot: "bg-(--soon)", text: "text-(--soon-ink)", soft: "bg-(--soon-soft)" },
  "off-track": { name: "Late", dot: "bg-danger", text: "text-danger-ink", soft: "bg-danger-soft" },
  "on-hold": { name: "On hold", dot: "bg-(--hold)", text: "text-(--hold-ink)", soft: "bg-(--hold-soft)" },
} as const
type StatusKind = keyof typeof STATUS

/* Timing: 120ms for what drops from a button, 200ms for the pane, 180ms for a bar that finds its row. */
const popMotion =
  "data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-[120ms] data-[state=closed]:zoom-out-100 data-[state=closed]:duration-[80ms] motion-reduce:data-[state=open]:slide-in-from-top-0"

const lineButton =
  "inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[6px] border border-(--line-button) bg-surface px-2 text-[12px] leading-4 font-medium text-ink transition-colors duration-100 focus-ring hover:bg-(--sheet) aria-expanded:bg-(--sheet) disabled:pointer-events-none disabled:opacity-45 max-md:h-10 max-md:px-3 max-md:text-[14px] [&_svg]:size-3 [&_svg]:shrink-0"
const mainButton = cn(lineButton, "border-transparent bg-brand text-brand-ink hover:bg-(--press) aria-expanded:bg-(--press)")
const bigButton = "h-9 px-3 text-[14px] [&_svg]:size-4"
const quietButton =
  "inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-[6px] px-2 text-[12px] leading-4 font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) hover:text-ink aria-expanded:bg-(--hover) disabled:pointer-events-none disabled:opacity-45 max-md:h-10 max-md:text-[14px] [&_svg]:size-3 [&_svg]:shrink-0"
const iconButton =
  "grid size-7 shrink-0 cursor-pointer place-items-center rounded-[6px] text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) hover:text-ink aria-expanded:bg-(--hover) disabled:pointer-events-none disabled:opacity-45 max-md:size-10 [&_svg]:size-4"
const field =
  "w-full rounded-[6px] border border-(--line-field) bg-field px-2.5 text-[14px] leading-5 text-ink transition-[border-color,box-shadow] duration-100 focus-ring-inset placeholder:text-ink-3 max-md:text-[16px]"
const bare = "min-w-0 rounded-[4px] bg-transparent focus-ring-inset placeholder:text-ink-3 max-md:text-[16px]"
const dashed = "grid shrink-0 place-items-center rounded-full border border-dashed border-(--edge) text-ink-2"

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type TimelinePerson = {
  id: string
  name: string
  email?: string
  /** Behind their initials. Left out, it is picked from the id. */
  color?: PaintName
}
export type TimelineSection = { id: string; title: string; color?: PaintName | null }
type DaySpan = Pick<TimelineTask, "start" | "due">

/** A comment, or with `event` a line about what somebody did: "completed this task". Times are local, as "2026-09-24T10:05". */
export type TaskNote = { id: string; who: string; at: string; text: string; event?: boolean }

export type TimelineTask = {
  id: string
  sectionId: string
  /** The task it is a part of. One level deep. */
  parentId?: string
  name: string
  /** Days, as "2026-09-25". A task with only `due` takes one day. With neither it waits in the tray for tasks with no date. */
  start?: string | null
  due?: string | null
  done?: boolean | null
  /** A point in time, drawn as a diamond on its due day. */
  milestone?: boolean | null
  assigneeId?: string | null
  priority?: Priority | null
  /** Ids of the tasks that have to be done first. */
  after?: string[] | null
  description?: string | null
  /** Comments and what happened, the oldest first. */
  notes?: TaskNote[]
  /** Who follows it. */
  memberIds?: string[] | null
  /** Who liked it. */
  likes?: string[] | null
}

export type ProjectStatus = {
  id: string
  kind: StatusKind
  title: string
  /** Paragraphs, and lines that start with "- " for points. */
  text?: string
  who: string
  at: string
}
export type TimelineProject = {
  id: string
  name: string
  color?: PaintName
  ownerId?: string
  start?: string
  due?: string
  starred?: boolean
  memberIds?: string[]
  description?: string
  /** The newest first. */
  statuses?: ProjectStatus[]
  /** For the bar on the page of all projects. The open project counts its own tasks. */
  doneCount?: number
  taskCount?: number
}

export type CharcoalTimelineView = "overview" | "list" | "timeline" | "projects"
export type TimelineZoom = "days" | "weeks" | "months" | "quarters"
export type TimelineColor = "section" | "priority" | "person" | "none"
/** What happens to the tasks that wait when a task moves: nothing, only what would clash moves, or all keep their distance. */
export type TimelineShift = "none" | "clash" | "keep"
export type TimelineSort = "none" | "due" | "name" | "person" | "priority"
export type TimelineFilter = {
  done: "all" | "open" | "done"
  mine: boolean
  due: "" | "this" | "next"
  /** An id, or "none" for nobody. */
  person: string
  priority: string
  section: string
}
/** What Save view keeps. */
export type TimelineSettings = { zoom: TimelineZoom; color: TimelineColor; shift: TimelineShift; critical: boolean; sort: TimelineSort; filter: TimelineFilter; hidden: string[] }
/** Where a task goes in the list: its section, and the task it sits above, or null for the end. */
export type TaskPlace = { sectionId: string; before: string | null }
export type CharcoalTimelineShow = "filter" | "undated" | "options" | "fields" | "create" | "status" | "keys" | "people" | "menu"
type LinkPlace = "home" | "tasks" | "inbox" | "reports" | "goals"

export type CharcoalTimelineScreenProps = {
  /** The project that is open. */
  project?: TimelineProject
  /** Every project, for the sidebar, the search and the page of all projects. */
  projects?: TimelineProject[]
  /** New data in these two shows. The screen keeps the changes itself. */
  defaultSections?: TimelineSection[]
  defaultTasks?: TimelineTask[]
  people?: TimelinePerson[]
  /** The id of the person who is signed in. */
  me?: string
  /** Today, as "2026-09-25". Without it the screen asks the browser once it runs. */
  today?: string
  /** 0 starts a week on Sunday, 1 on Monday. */
  weekStartsOn?: 0 | 1

  /** Save a new task. Answer the saved one, and its id takes the place of the temporary one. */
  onTaskCreate?: (task: TimelineTask, before: string | null) => Created<TimelineTask>
  /** Save new values of one task: dates, words, a person, what it waits for, done, comments. A value that was taken away is null. If it fails they go back. */
  onTaskUpdate?: (id: string, values: Partial<TimelineTask>) => SaveAnswer
  /** Save where it is in the list now. If it fails the task goes back. */
  onTaskMove?: (id: string, place: TaskPlace) => SaveAnswer
  onTaskDelete?: (id: string) => SaveAnswer
  /** Called with every task once a change is saved. On its own it turns every change on. */
  onTasksChange?: (tasks: TimelineTask[]) => void
  onSectionCreate?: (section: TimelineSection) => Created<TimelineSection>
  onSectionUpdate?: (id: string, values: Partial<TimelineSection>) => SaveAnswer
  /** Delete a section with no tasks in it. */
  onSectionDelete?: (id: string) => SaveAnswer
  onSectionsChange?: (sections: TimelineSection[]) => void
  /** Save the name, the star or the description of a project. */
  onProjectUpdate?: (id: string, values: Partial<TimelineProject>) => SaveAnswer
  /** Post a status update on a project. */
  onStatusPost?: (projectId: string, status: ProjectStatus) => SaveAnswer
  /** Open another project: pass its data. */
  onProjectOpen?: (id: string) => void
  /** Send an invitation to the project. */
  onInvite?: (email: string) => SaveAnswer
  /** Keep the zoom, the colours, the filter and the sorting for next time. */
  onViewSave?: (settings: TimelineSettings) => SaveAnswer
  onViewChange?: (view: CharcoalTimelineView) => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** Where the links at the top of the sidebar go. One that is left out is not drawn. */
  links?: Partial<Record<LinkPlace, string>>
  /** Puts a dot on the inbox. */
  unread?: boolean
  accountHref?: string
  /** The name of the company. */
  workspace?: string
  /** A card at the foot of the sidebar about a trial. */
  trial?: { name: string; daysLeft: number; days: number; label: string; href: string }

  loading?: boolean
  /** Why the project could not be opened. */
  error?: string
  onRetry?: () => void
  defaultView?: CharcoalTimelineView
  /** What Save view kept. */
  defaultSettings?: Partial<TimelineSettings>
  /** The task whose pane is open at the start, from the address. */
  defaultOpenId?: string | null
  /** Tasks whose subtasks are in sight at the start. */
  defaultUnfolded?: string[]
  /** What stands open at the start. */
  defaultShow?: CharcoalTimelineShow
  appName?: string
  logo?: React.ReactNode
  className?: string
}

const NO_FILTER: TimelineFilter = { done: "all", mine: false, due: "", person: "", priority: "", section: "" }
const NONE: never[] = []

/* ------------------------------------------------------------------ */
/* What the parts share                                                */
/* ------------------------------------------------------------------ */

type Step = { name: string; undo: () => void; redo: () => void }
type Values = Partial<TimelineTask>
type Can = { create: boolean; edit: boolean; move: boolean; remove: boolean; addSection: boolean; editSection: boolean; dropSection: boolean; project: boolean; status: boolean; invite: boolean }
type Side = "undated" | "options" | "fields" | null
type Acts = {
  /** With `focus` the pane takes the focus, for somebody who opened it with a key. */
  open: (id: string | null, focus?: boolean) => void
  /** "one" takes only this one, "more" adds it or takes it out. */
  pick: (id: string | null, how?: "one" | "more") => void
  patch: (id: string, values: Values, name: string, event?: string) => void
  /** Several tasks at once, undone in one go. */
  patchAll: (changes: { id: string; values: Values }[], name: string, event?: string) => Step | undefined
  /** New dates, and what waits moves too if the project says so. */
  dates: (changes: ({ id: string; sectionId?: string } & DaySpan)[]) => void
  done: (ids: string[]) => void
  create: (values: Values & { name: string }, before?: string | null) => string | undefined
  copy: (id: string) => void
  remove: (ids: string[]) => void
  move: (id: string, place: TaskPlace) => void
  link: (first: string, then: string) => void
  unlink: (first: string, then: string) => void
  note: (id: string, text: string) => Promise<boolean>
  unfold: (id: string) => void
  fold: (id: string) => void
  addSection: (title: string) => string | undefined
  patchSection: (id: string, values: Partial<TimelineSection>) => void
  removeSection: (id: string) => void
  say: (text: string) => void
}
type Kit = {
  acts: React.RefObject<Acts>
  can: Can
  people: TimelinePerson[]
  person: (id?: string | null) => TimelinePerson | undefined
  me?: string
  /** A day number, or null before the browser has said. */
  today: number | null
  sections: TimelineSection[]
  byId: Map<string, TimelineTask>
  kids: Map<string, TimelineTask[]>
  weekStart: 0 | 1
}

const KitContext = React.createContext<Kit | null>(null)
function useKit() {
  const kit = React.useContext(KitContext)
  if (!kit) throw new Error("This part belongs inside CharcoalTimelineScreen")
  return kit
}

/** The day the app gave, for the parts that say how long ago something was. */
const NowContext = React.createContext<string | undefined>(undefined)

/* ------------------------------------------------------------------ */
/* The screen                                                          */
/* ------------------------------------------------------------------ */

export function CharcoalTimelineScreen(props: CharcoalTimelineScreenProps) {
  /* Another project starts again: its own filter, its own undo. */
  return <Screen key={props.project?.id} {...props} />
}

function Screen({
  project,
  projects = NONE,
  defaultSections = NONE,
  defaultTasks = NONE,
  people = NONE,
  me,
  today: givenToday,
  weekStartsOn = 0,
  onTaskCreate,
  onTaskUpdate,
  onTaskMove,
  onTaskDelete,
  onTasksChange,
  onSectionCreate,
  onSectionUpdate,
  onSectionDelete,
  onSectionsChange,
  onProjectUpdate,
  onStatusPost,
  onProjectOpen,
  onInvite,
  onViewSave,
  onViewChange,
  onNavigate,
  links = {},
  unread = false,
  accountHref,
  workspace,
  trial,
  loading = false,
  error,
  onRetry,
  defaultView = "timeline",
  defaultSettings,
  defaultOpenId = null,
  defaultUnfolded = NONE,
  defaultShow,
  appName = "Plain",
  logo,
  className,
}: CharcoalTimelineScreenProps) {
  const sections = useSavedList<TimelineSection>({ defaultItems: defaultSections, onChange: onSectionsChange })
  const tasks = useTasks(defaultTasks, onTasksChange, sections)
  /* A move can wait for older ones, and then your newest callback gets it. */
  const sent = React.useRef({ onTaskMove, onTaskCreate })
  React.useLayoutEffect(() => {
    sent.current = { onTaskMove, onTaskCreate }
  })
  const everyProject = React.useMemo(() => (project && !projects.some((one) => one.id === project.id) ? [project, ...projects] : projects), [project, projects])
  const saved = useSavedList<TimelineProject>({ defaultItems: everyProject })
  const shownProject = saved.items.find((one) => one.id === project?.id)
  const now = useNow(givenToday)
  const today = now ? toDay(now) : null

  const [view, setView] = React.useState(defaultView)
  const [settings, setSettings] = React.useState<TimelineSettings>({ zoom: "weeks", color: "section", shift: "none", critical: false, sort: "none", hidden: NONE, ...defaultSettings, filter: { ...NO_FILTER, ...defaultSettings?.filter } })
  /* What Save view kept last, to go back to. */
  const [kept, setKept] = React.useState(settings)
  const [dw, setDw] = React.useState(ZOOM[settings.zoom].px)
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId)
  const [wide, setWide] = React.useState(false)
  const [picked, setPicked] = React.useState<string[]>(defaultOpenId ? [defaultOpenId] : NONE)
  const [opened, setUnfolded] = React.useState<string[]>(defaultUnfolded)
  const [shut, setFolded] = React.useState<string[]>(NONE)
  const unfolded = newest(opened, tasks.idNow)
  const folded = newest(shut, sections.idNow)
  const [side, setSide] = React.useState<Side>(defaultShow === "undated" || defaultShow === "options" || defaultShow === "fields" ? defaultShow : null)
  const [filterOpen, setFilterOpen] = React.useState(defaultShow === "filter")
  const [draft, setDraft] = React.useState<Values | null>(defaultShow === "create" ? {} : null)
  const [post, setPost] = React.useState<{ project: string; kind: StatusKind } | null>(defaultShow === "status" && onStatusPost && project ? { project: project.id, kind: "at-risk" } : null)
  const [keysOpen, setKeysOpen] = React.useState(defaultShow === "keys")
  const [peopleOpen, setPeopleOpen] = React.useState(defaultShow === "people")
  const [menuOpen, setMenuOpen] = React.useState(defaultShow === "menu")
  const [sideOpen, setSideOpen] = React.useState(true)
  const [linkFrom, setLinkFrom] = React.useState<string | null>(null)
  const [looked, setLooked] = React.useState<string | null>(null)
  const [status, say] = React.useState("")

  const roomy = useMedia("(min-width: 1024px)")
  const root = React.useRef<HTMLDivElement>(null)
  const timeline = React.useRef<TimelineHandle>(null)
  const search = React.useRef<HTMLInputElement>(null)
  const steps = React.useRef<{ past: Step[]; future: Step[] }>({ past: [], future: [] })
  /* A task can be made in a section that is still being saved, so it waits for the section. */
  const sectionSaves = React.useRef(new Map<string, Promise<boolean>>())

  const all = !!onTasksChange
  const allSections = !!onSectionsChange
  const addSections = allSections || !!onSectionCreate
  /* A task needs a section. The first one is made with the first task. */
  const hasSection = sections.items.length > 0 || addSections
  const can = React.useMemo<Can>(
    () => ({
      create: hasSection && (all || !!onTaskCreate),
      edit: all || !!onTaskUpdate,
      move: all || !!onTaskMove,
      remove: all || !!onTaskDelete,
      addSection: addSections,
      editSection: allSections || !!onSectionUpdate,
      dropSection: allSections || !!onSectionDelete,
      project: !!onProjectUpdate,
      status: !!onStatusPost,
      invite: !!onInvite,
    }),
    [all, allSections, addSections, hasSection, onTaskCreate, onTaskUpdate, onTaskMove, onTaskDelete, onSectionUpdate, onSectionDelete, onProjectUpdate, onStatusPost, onInvite]
  )

  /* ---- Saving ---- */

  function fail(what: string, failed: { error: string; replaced?: boolean } | undefined) {
    if (failed && !failed.replaced) {
      toast.error(what, { description: failed.error, position: "bottom-left" })
      say(`${what}. ${failed.error}`)
    }
    return !failed
  }
  function remember(step: Step) {
    steps.current = { past: [...steps.current.past.slice(-199), step], future: [] }
  }
  function forget(step: Step) {
    steps.current = { past: steps.current.past.filter((one) => one !== step), future: steps.current.future.filter((one) => one !== step) }
  }
  const toastId = React.useId()
  function travel(back: boolean) {
    const { past, future } = steps.current
    const step = (back ? past : future).at(-1)
    if (!step) return say(back ? "Nothing to undo" : "Nothing to do again")
    steps.current = back ? { past: past.slice(0, -1), future: [...future, step] } : { past: [...past, step], future: future.slice(0, -1) }
    if (back) step.undo()
    else step.redo()
    toast.dismiss(toastId)
    say(`${back ? "Undone" : "Done again"}: ${step.name}`)
  }
  /** A toast that says what happened, with a way back. A new one takes the place of the last. */
  function told(text: string, step: Step | undefined) {
    say(text)
    if (!step) return
    toast(text, {
      id: toastId,
      position: "bottom-left",
      action: {
        label: "Undo",
        onClick: () => {
          if (!steps.current.past.includes(step)) return
          forget(step)
          step.undo()
        },
      },
    })
  }

  const taskNow = (id: string) => tasks.current().find((task) => task.id === tasks.currentId(id))
  const sectionNow = async (id: string) => {
    await sectionSaves.current.get(id)
    return sections.currentId(id)
  }
  const eventNow = (text: string): TaskNote | undefined => (me ? { id: newId("event"), who: me, at: givenToday ? `${givenToday}T12:00` : minuteNow(), text, event: true } : undefined)
  const withEvent = (event: TaskNote | undefined, id: string) => (list: TimelineTask[], idNow: (id: string) => string) =>
    event ? list.map((task) => (task.id === idNow(id) && !task.notes?.some((note) => note.id === event.id) ? { ...task, notes: [...(task.notes ?? []), event] } : task)) : list

  async function saveTask(id: string, values: Values, event?: TaskNote) {
    const failed = await tasks.change({
      ids: [id],
      after: values.after ?? [],
      /* A new section takes it to another list, so it waits its turn there like a move. */
      queues: values.sectionId ? queuesOf(placeOf(id).sectionId, values.sectionId) : undefined,
      apply: (list, idNow) => withEvent(event, id)(patchItems<TimelineTask>([id], values)(list, idNow), idNow),
      save: async (idNow) =>
        onTaskUpdate?.(idNow(id), { ...emptied(values), ...(values.after && { after: values.after.map(idNow) }), ...(values.sectionId && { sectionId: await sectionNow(values.sectionId) }) }),
    })
    return fail("The change was not saved, so it went back", failed)
  }
  function patchAll(changes: { id: string; values: Values }[], name: string, event?: string) {
    const jobs = changes.flatMap(({ id, values }) => {
      const before = taskNow(id)
      return before ? [{ id: before.id, values, old: pick(before, values) }] : []
    })
    if (!jobs.length || !can.edit) return
    const step: Step = { name, undo: () => jobs.forEach((job) => void saveTask(job.id, job.old)), redo: () => jobs.forEach((job) => void saveTask(job.id, job.values)) }
    remember(step)
    say(name)
    void Promise.all(jobs.map((job) => saveTask(job.id, job.values, event ? eventNow(event) : undefined))).then((done) => done.some(Boolean) || forget(step))
    return step
  }
  const patch = (id: string, values: Values, name: string, event?: string) => void patchAll([{ id, values }], name, event)

  function dates(changes: ({ id: string; sectionId?: string } & DaySpan)[]) {
    const list = tasks.current()
    const byId = new Map(list.map((task) => [task.id, task]))
    const next = new Map<string, Values>()
    const spanNow = (id: string) => {
      const task = byId.get(id)
      return task && spanOf({ ...task, ...next.get(id) })
    }
    for (const change of changes) {
      const { id, sectionId, ...days } = change
      next.set(tasks.currentId(id), { ...tidy(days), ...(sectionId && { sectionId }) })
    }
    const first = [...next.keys()]
    if (settings.shift !== "none") {
      /* Each task comes after everything it waits for, so it is moved far enough for all of them. */
      const order: string[] = []
      const seen = new Set<string>()
      const visit = (id: string) => {
        if (seen.has(id)) return
        seen.add(id)
        for (const waits of list) if (waits.after?.includes(id)) visit(waits.id)
        order.unshift(id)
      }
      first.forEach(visit)
      const past = new Set<string>()
      for (const id of order) {
        past.add(id)
        const old = byId.get(id)
        const [before, after] = [old && spanOf(old), spanNow(id)]
        if (!before || !after || !next.has(id)) continue
        for (const waits of list) {
          if (!waits.after?.includes(id) || waits.done || first.includes(waits.id) || past.has(waits.id)) continue
          if (settings.shift === "keep" && next.has(waits.id)) continue
          const span = spanNow(waits.id)
          if (!span) continue
          const by = settings.shift === "keep" ? after.e - before.e : after.e > span.s ? after.e + 1 - span.s : 0
          if (!by) continue
          next.set(waits.id, tidy({ start: fromDay(span.s + by), due: fromDay(span.e + by) }))
        }
      }
    }
    const more = next.size - first.length
    const one = byId.get(first[0])
    const days = first.length === 1 ? next.get(first[0]) : undefined
    const when = days && (days.due ? sayRange(spanOf(days)!, today) : "no date")
    const words = (first.length === 1 && one ? `${one.name} moved to ${when}` : `${first.length} tasks moved`) + (more ? `, and ${more} that ${more === 1 ? "waits" : "wait"}` : "")
    told(words, patchAll([...next].map(([id, values]) => ({ id, values })), "Move", when ? `changed the date to ${when}` : "changed the date"))
  }
  function done(ids: string[]) {
    const list = ids.flatMap((id) => taskNow(id) ?? [])
    if (!list.length) return
    const to = list.some((task) => !task.done)
    patchAll(list.map((task) => ({ id: task.id, values: { done: to } })), to ? "Mark complete" : "Mark incomplete", to ? "completed this task" : "marked this task incomplete")
    say(list.length === 1 ? `${list[0].name} is ${to ? "complete" : "not complete"}` : `${list.length} tasks are ${to ? "complete" : "not complete"}`)
  }

  const inSection = (id: string) => (task: TimelineTask) => sections.currentId(task.sectionId) === sections.currentId(id)
  /* A move counts from the tasks around it, so your server gets the moves of a section in the order they were made. */
  const queuesOf = (...ids: string[]) => [...new Set(ids.map(sections.keyOf))]
  async function addTask(task: TimelineTask, before: string | null) {
    const spot = spotOf(tasks.current(), task.id, before && tasks.currentId(before), inSection(task.sectionId))
    const failed = await tasks.change({
      ids: [task.id],
      after: [...(before ? [before] : []), ...(task.parentId ? [task.parentId] : [])],
      creates: true,
      queues: queuesOf(task.sectionId),
      apply: insertItem(task, spot),
      save: async (idNow, made) => {
        if ((await sectionSaves.current.get(task.sectionId)) === false) return { error: "Its section was not added." }
        const sectionId = await sectionNow(task.sectionId)
        return sent.current.onTaskCreate?.({ ...task, sectionId, ...(task.parentId && { parentId: idNow(task.parentId) }) }, spot(made(), idNow))
      },
    })
    return fail("The task was not added", failed)
  }
  async function dropTasks(ids: string[]) {
    /* Each on its own, so only the ones that could not be deleted come back. */
    const answers = await Promise.all(ids.map((id) => tasks.change({ ids: [id], apply: dropItems<TimelineTask>([id]), save: (idNow) => onTaskDelete?.(idNow(id)) })))
    const failed = answers.filter((answer) => !!answer && !answer.replaced)
    if (failed.length) fail(ids.length > 1 ? `${failed.length} of ${ids.length} tasks were not deleted` : "It was not deleted", failed[0])
    return failed.length < ids.length
  }
  function create(values: Values & { name: string }, before: string | null = null) {
    const name = values.name.trim()
    if (!name || !can.create) return
    const sectionId = values.sectionId ?? sections.current()[0]?.id ?? addSection("To do")
    if (!sectionId) return
    const event = eventNow("created this task")
    const task: TimelineTask = { ...values, ...tidy(values), id: newId("task"), name, sectionId, ...(event && { notes: [event] }) }
    const step: Step = { name: "Add task", undo: () => void dropTasks([task.id]), redo: () => void addTask(task, before) }
    if (can.remove) remember(step)
    void addTask(task, before).then((ok) => ok || forget(step))
    say(`Added ${name}`)
    return task.id
  }
  function copy(id: string) {
    const task = taskNow(id)
    if (!task) return
    const made = create({ ...task, name: `${task.name} copy`, done: false, notes: undefined, likes: undefined }, null)
    if (made) setPicked([made])
  }
  function remove(ids: string[]) {
    const list = tasks.current()
    const asked = ids.map(tasks.currentId)
    const gone = list.filter((task) => asked.includes(task.id) || (task.parentId && asked.includes(task.parentId)))
    if (!gone.length || !can.remove) return
    const goneIds = gone.map((task) => task.id)
    const waited = list.filter((task) => !gone.includes(task) && task.after?.some((id) => goneIds.includes(id)))
    const bringBack = () => {
      const there = tasks.current()
      const missing = new Set(gone.filter((task) => !there.some((one) => one.id === tasks.currentId(task.id))))
      // A task before its subtasks, so they can name it. From the last one up, so the next one is there to stand in front of.
      for (const task of [...missing].sort((a, b) => Number(!!a.parentId) - Number(!!b.parentId) || list.indexOf(b) - list.indexOf(a))) {
        missing.delete(task)
        void addTask(task, list.slice(list.indexOf(task) + 1).find((one) => !missing.has(one))?.id ?? null)
      }
      // What waited for it waits for it again.
      waited.forEach((task) => void saveTask(task.id, { after: task.after }))
    }
    const step: Step = { name: "Delete", undo: bringBack, redo: () => void dropTasks(goneIds) }
    if (openId && goneIds.includes(tasks.currentId(openId))) setOpenId(null)
    setPicked(NONE)
    void dropTasks(goneIds).then((ok) => ok || forget(step))
    const words = asked.length === 1 ? `${gone[0].name} deleted` : `${asked.length} tasks deleted`
    if (!can.create) return say(words)
    remember(step)
    told(words, step)
  }
  const placeOf = (id: string): TaskPlace => {
    const list = tasks.current()
    const own = list.find((task) => task.id === tasks.currentId(id))
    const row = list.filter((task) => task.sectionId === own?.sectionId && task.parentId === own?.parentId)
    return { sectionId: own?.sectionId ?? "", before: row[row.findIndex((task) => task === own) + 1]?.id ?? null }
  }
  async function saveMove(id: string, place: TaskPlace) {
    const spot = spotOf(tasks.current(), tasks.currentId(id), place.before && tasks.currentId(place.before), inSection(place.sectionId))
    const failed = await tasks.change({
      ids: [id],
      after: place.before ? [place.before] : [],
      queues: queuesOf(placeOf(id).sectionId, place.sectionId),
      apply: placeItem<TimelineTask>(id, spot, { sectionId: place.sectionId }),
      save: async (idNow, made) => {
        const sectionId = await sectionNow(place.sectionId)
        return sent.current.onTaskMove?.(idNow(id), { sectionId, before: spot(made(), idNow) })
      },
    })
    return fail("The task went back", failed)
  }
  function move(id: string, place: TaskPlace) {
    const from = placeOf(id)
    const task = taskNow(id)
    if (!task || !can.move || place.before === task.id || (from.sectionId === place.sectionId && from.before === place.before)) return
    const step: Step = { name: "Move task", undo: () => void saveMove(id, from), redo: () => void saveMove(id, place) }
    remember(step)
    say(from.sectionId === place.sectionId ? `${task.name} moved in its section` : `${task.name} moved to ${sections.current().find((one) => one.id === sections.currentId(place.sectionId))?.title ?? "another section"}`)
    void saveMove(id, place).then((ok) => ok || forget(step))
  }
  function link(first: string, then: string) {
    const [a, b] = [taskNow(first), taskNow(then)]
    if (!a || !b || a === b || b.after?.includes(a.id)) return
    const byId = new Map(tasks.current().map((task) => [task.id, task]))
    const waitsFor = (id: string, seen = new Set<string>()): boolean => {
      if (id === b.id) return true
      if (seen.has(id)) return false
      seen.add(id)
      return !!byId.get(id)?.after?.some((one) => waitsFor(one, seen))
    }
    if (waitsFor(a.id)) {
      toast.error("These two would wait for each other", { description: `${a.name} already waits for ${b.name}.`, position: "bottom-left" })
      return say("Not linked. They would wait for each other")
    }
    told(`${b.name} waits for ${a.name}`, patchAll([{ id: b.id, values: { after: [...(b.after ?? []), a.id] } }], "Add dependency", `made this task wait for ${a.name}`))
  }
  function unlink(first: string, then: string) {
    const [a, b] = [tasks.currentId(first), taskNow(then)]
    if (!b) return
    told("Dependency removed", patchAll([{ id: b.id, values: { after: b.after?.filter((id) => id !== a) } }], "Remove dependency", `no longer waits for ${taskNow(first)?.name ?? "a task"}`))
  }
  async function note(id: string, text: string) {
    const task = taskNow(id)
    if (!task || !me || !text.trim()) return false
    return saveTask(id, { notes: [...(task.notes ?? []), { id: newId("note"), who: me, at: givenToday ? `${givenToday}T12:00` : minuteNow(), text: text.trim() }] })
  }

  function addSection(title: string) {
    if (!title.trim() || !can.addSection) return
    const section: TimelineSection = { id: newId("section"), title: title.trim(), color: PAINTS[(sections.current().length * 5 + 9) % 11] }
    const saving = sections.change({ ids: [section.id], creates: true, apply: addItem(section, true), save: () => onSectionCreate?.(section) }).then((failed) => {
      const ok = fail("The section was not added", failed)
      const real = sections.currentId(section.id)
      if (real !== section.id && tasks.current().some((task) => task.sectionId === section.id))
        void tasks.change({ ids: [], apply: (list) => list.map((task) => (task.sectionId === section.id ? { ...task, sectionId: real } : task)) })
      return ok
    })
    sectionSaves.current.set(section.id, saving)
    say(`Added the section ${section.title}`)
    return section.id
  }
  const saveSection = async (id: string, values: Partial<TimelineSection>) =>
    fail("The section was not saved", await sections.change({ ids: [id], apply: patchItems<TimelineSection>([id], values), save: (idNow) => onSectionUpdate?.(idNow(id), emptied(values)) }))
  function patchSection(id: string, values: Partial<TimelineSection>) {
    const before = sections.current().find((one) => one.id === sections.currentId(id))
    if (!before || !can.editSection) return
    const old = pick(before, values)
    const step: Step = { name: "Change section", undo: () => void saveSection(id, old), redo: () => void saveSection(id, values) }
    remember(step)
    void saveSection(id, values).then((ok) => ok || forget(step))
  }
  function removeSection(id: string) {
    void sections.change({ ids: [id], apply: dropItems<TimelineSection>([id]), save: (idNow) => onSectionDelete?.(idNow(id)) }).then((failed) => fail("The section was not deleted", failed) && say("Section deleted"))
  }

  async function patchProject(id: string, values: Partial<TimelineProject>) {
    return fail("The project was not saved", await saved.change({ ids: [id], apply: patchItems<TimelineProject>([id], values), save: () => onProjectUpdate?.(id, values) }))
  }
  async function postStatus(projectId: string, values: Pick<ProjectStatus, "kind" | "title" | "text">) {
    const update: ProjectStatus = { ...values, id: newId("status"), who: me ?? "", at: givenToday ? `${givenToday}T12:00` : minuteNow() }
    const failed = await saved.change({
      ids: [projectId],
      apply: (list) => list.map((one) => (one.id === projectId && !one.statuses?.some((old) => old.id === update.id) ? { ...one, statuses: [update, ...(one.statuses ?? [])] } : one)),
      save: () => onStatusPost?.(projectId, update),
    })
    if (!fail("The status was not posted", failed)) return false
    say("Status posted")
    return true
  }

  /* ---- What stands open ---- */

  function open(id: string | null, focus = false) {
    if (!id) {
      const back = openId
      setOpenId(null)
      setWide(false)
      requestAnimationFrame(() => back && root.current?.querySelector<HTMLElement>(`[data-open="${CSS.escape(back)}"]`)?.focus({ preventScroll: true }))
      return
    }
    const real = tasks.currentId(id)
    setOpenId(real)
    setPicked([real])
    setLooked(null)
    requestAnimationFrame(() => {
      if (view === "timeline") timeline.current?.reveal(real)
      if (focus || (openId && root.current?.querySelector("[data-pane]")?.contains(document.activeElement))) root.current?.querySelector<HTMLElement>("[data-pane] button")?.focus()
    })
  }
  function choose(id: string | null, how: "one" | "more" = "one") {
    setPicked((list) => (!id ? NONE : how === "one" ? [id] : list.includes(id) ? list.filter((one) => one !== id) : [...list, id]))
  }
  function show(next: CharcoalTimelineView) {
    setView(next)
    setOpenId(null)
    setSide(null)
    setLinkFrom(null)
    setPicked(NONE)
    onViewChange?.(next)
  }
  /* The button is in the list, so the list has to be drawn before anything looks for it. The next frame can come first. */
  function newSection(toList: boolean) {
    if (toList) flushSync(() => show("list"))
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-add-section]")?.click())
  }
  const set = (values: Partial<TimelineSettings>) => setSettings((old) => ({ ...old, ...values }))
  function scale(next: number) {
    const px = Math.min(MAX_DAY, Math.max(MIN_DAY, next))
    setDw(px)
    set({ zoom: zoomOf(px) })
  }
  const zoomBy = (by: 1 | -1) => {
    const at = ZOOMS.indexOf(zoomOf(dw))
    const to = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, at - by))]
    scale(ZOOM[to].px)
    say(`Zoom: ${ZOOM[to].name}`)
  }
  async function saveView() {
    const result = await attempt(() => onViewSave?.(settings), "Try again.")
    if (!result.ok) return void fail("The view was not saved", { error: result.message })
    setKept(settings)
    toast("View saved", { position: "bottom-left" })
  }
  function resetView() {
    setSettings(kept)
    setDw(ZOOM[kept.zoom].px)
    say("View reset")
  }

  /* ---- What is in sight ---- */

  const byId = React.useMemo(() => new Map(tasks.items.map((task) => [task.id, task])), [tasks.items])
  const kids = React.useMemo(() => {
    const map = new Map<string, TimelineTask[]>()
    for (const task of tasks.items) if (task.parentId && byId.has(task.parentId)) map.set(task.parentId, [...(map.get(task.parentId) ?? NONE), task])
    return map
  }, [tasks.items, byId])
  const groups = React.useMemo<Group[]>(() => {
    const keep = (task: TimelineTask) => matches(task, settings.filter, me, today, weekStartsOn)
    const rows = tasks.items.flatMap<Row>((task) => {
      if (task.parentId && byId.has(task.parentId)) return []
      const own = keep(task)
      const parts = (kids.get(task.id) ?? NONE).filter((kid) => (own && settings.filter.done === "all") || keep(kid))
      return own || parts.length ? [{ task, kids: parts }] : []
    })
    if (settings.sort !== "none") return [{ id: "all", title: "All tasks", rows: [...rows].sort((a, b) => compare(a.task, b.task, settings.sort, people)) }]
    const known = new Set(sections.items.map((one) => one.id))
    return sections.items.map((section, n) => ({ id: section.id, title: section.title, section, rows: rows.filter(({ task }) => task.sectionId === section.id || (n === 0 && !known.has(task.sectionId))) }))
  }, [tasks.items, sections.items, byId, kids, settings.filter, settings.sort, me, today, weekStartsOn, people])
  const undated = React.useMemo(() => tasks.items.filter((task) => !spanOf(task) && !task.done && !(task.parentId && byId.has(task.parentId))), [tasks.items, byId])
  const critical = React.useMemo(() => (settings.critical ? criticalPath(tasks.items) : null), [settings.critical, tasks.items])
  const found = groups.reduce((sum, group) => sum + group.rows.length, 0)
  const filtered = countFilter(settings.filter) > 0
  const openTask = openId ? byId.get(tasks.idNow(openId)) : undefined
  const chosen = React.useMemo(() => picked.filter((id) => byId.has(id)), [picked, byId])

  /* ---- The kit the parts read ---- */

  const actsNow: Acts = {
    open,
    pick: choose,
    patch,
    patchAll,
    dates,
    done,
    create,
    copy,
    remove,
    move,
    link,
    unlink,
    note,
    unfold: (id) => setUnfolded((list) => flip(list.map(tasks.currentId), id)),
    fold: (id) => setFolded((list) => flip(list.map(sections.currentId), id)),
    addSection,
    patchSection,
    removeSection,
    say,
  }
  const acts = React.useRef(actsNow)
  React.useLayoutEffect(() => {
    acts.current = actsNow
  })
  const kit = React.useMemo<Kit>(() => {
    const byPerson = new Map(people.map((one) => [one.id, one]))
    return { acts, can, people, person: (id) => (id ? byPerson.get(id) : undefined), me, today, sections: sections.items, byId, kids, weekStart: weekStartsOn }
  }, [can, people, me, today, sections.items, byId, kids, weekStartsOn])

  /* ---- Keys ---- */

  function startLink(id: string) {
    setLinkFrom(id)
    say(`Pick the task that waits for ${taskNow(id)?.name}. Press Escape to stop`)
  }

  const keys = React.useRef<(event: KeyboardEvent) => void>(() => {})
  React.useLayoutEffect(() => {
    keys.current = (event) => {
      if (event.defaultPrevented || !root.current) return
      const at = event.target as HTMLElement
      if (at.closest("[role=dialog], [role=menu], [role=listbox]") && !root.current.contains(at)) return
      const typing = at.matches("input, textarea, select, [contenteditable=true]")
      const command = event.metaKey || event.ctrlKey
      const act = (job: () => void) => {
        event.preventDefault()
        job()
      }
      if (command && !event.altKey && event.key.toLowerCase() === "z" && !typing) return act(() => travel(!event.shiftKey))
      /* The keys work on the task with the focus ring, or else on the picked ones. */
      const spot = at.closest<HTMLElement>("[data-bar], [data-row]")
      const ringed = spot && at.matches(":focus-visible") ? (spot.dataset.bar ?? spot.dataset.row) : undefined
      const one = ringed && byId.has(ringed) && !chosen.includes(ringed) ? [ringed] : chosen
      if (command && event.key === "Enter" && !typing && one.length && can.edit) return act(() => done(one))
      if (event.key === "Escape") {
        if (typing) return
        if (linkFrom) return act(() => setLinkFrom(null))
        if (openTask) return act(() => open(null))
        if (looked) return act(() => setLooked(null))
        if (side) return act(() => setSide(null))
        if (chosen.length) return act(() => setPicked(NONE))
        return
      }
      if (typing || command || event.altKey || loading || error || at.closest("[data-form]")) return
      if (event.key === "/") return act(() => search.current?.focus())
      if (event.key === "?") return act(() => setKeysOpen(true))
      if (event.key === "q" && can.create) return act(() => setDraft({}))
      if (event.key === "m" && one.length && me && can.edit) return act(() => patchAll(one.map((id) => ({ id, values: { assigneeId: me } })), "Assigned to you", "took this task"))
      if ((event.key === "Backspace" || event.key === "Delete") && one.length && can.remove && !at.closest("[data-pane]")) return act(() => remove(one))
      if (view === "projects" || view === "overview") return
      if (event.key === "f") return act(() => setFilterOpen(true))
      if (view !== "timeline") return
      if (event.key === "t") return act(() => timeline.current?.toToday())
      if (event.key === "+" || event.key === "=") return act(() => zoomBy(1))
      if (event.key === "-") return act(() => zoomBy(-1))
      if (event.key === "l" && one.length === 1 && can.edit) return act(() => startLink(one[0]))
    }
  })
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => keys.current(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [])

  const inProject = view !== "projects"
  const lookedAt = saved.items.find((one) => one.id === looked)
  const goTo = (id: string) => {
    if (id === project?.id) return show("timeline")
    onProjectOpen?.(id)
  }
  const pane = openTask ? (
    <TaskPane key={tasks.keyOf(openTask.id)} task={openTask} wide={wide} onWide={() => setWide((on) => !on)} onClose={() => open(null)} projectName={shownProject?.name} projectColor={shownProject?.color} />
  ) : view === "projects" && lookedAt ? (
    <ProjectPane project={lookedAt} onClose={() => setLooked(null)} onOpen={lookedAt.id === project?.id || onProjectOpen ? () => goTo(lookedAt.id) : undefined} onStatus={can.status ? (kind) => setPost({ project: lookedAt.id, kind }) : undefined} />
  ) : side === "options" || side === "fields" ? (
    <SettingsPane kind={side} settings={settings} onSet={set} onClose={() => setSide(null)} canEdit={can.edit} />
  ) : null

  return (
    <KitContext.Provider value={kit}>
     <NowContext.Provider value={givenToday && `${givenToday}T12:00`}>
      <TooltipProvider delayDuration={400}>
        <div ref={root} data-density="comfortable" className={cn(look, "flex h-svh flex-col overflow-hidden bg-page text-[14px] leading-5 text-ink", className)}>
          <TopBar
            searchRef={search}
            sideOpen={roomy ? sideOpen : false}
            onSide={() => (roomy ? setSideOpen((on) => !on) : setMenuOpen(true))}
            tasks={tasks.items}
            projects={saved.items}
            onTask={(id) => {
              if (view === "projects" || view === "overview") show("timeline")
              requestAnimationFrame(() => acts.current.open(id, true))
            }}
            onProject={goTo}
            canOpen={(id) => id === project?.id || !!onProjectOpen}
            onCreate={can.create && project ? (values) => setDraft(values) : undefined}
            onSection={can.addSection && project ? () => newSection(true) : undefined}
            onKeys={() => setKeysOpen(true)}
            accountHref={accountHref}
            onNavigate={onNavigate}
            workspace={workspace}
            appName={appName}
            logo={logo}
          />
          <div className="relative flex min-h-0 flex-1">
            <Sidebar
              open={roomy ? sideOpen : menuOpen}
              over={!roomy}
              onClose={() => setMenuOpen(false)}
              links={links}
              unread={unread}
              projects={saved.items}
              current={view === "projects" ? "projects" : project?.id}
              onProjects={() => show("projects")}
              onProject={goTo}
              canOpen={(id) => id === project?.id || !!onProjectOpen}
              onNavigate={onNavigate}
              workspace={workspace}
              onPeople={people.length ? () => setPeopleOpen(true) : undefined}
              onInvite={can.invite ? () => setPeopleOpen(true) : undefined}
              trial={trial}
            />
            <main className="relative flex min-w-0 flex-1 overflow-hidden">
              <div className={cn("flex min-w-0 flex-1 flex-col", pane && "max-md:invisible", openTask && wide && "invisible")}>
                {loading ? (
                  <Loading />
                ) : error ? (
                  <Problem text={error} onRetry={onRetry} />
                ) : inProject && !shownProject ? (
                  <Problem calm title="No project is open" text="Pick a project in the sidebar, and its timeline shows here." onRetry={saved.items.length ? () => show("projects") : undefined} retry="All projects" />
                ) : (
                  <>
                    <ProjectHeader
                      project={inProject ? shownProject : undefined}
                      view={view}
                      onView={show}
                      onPatch={can.project && shownProject ? (values) => void patchProject(shownProject.id, values) : undefined}
                      onStatus={can.status && shownProject ? (kind) => setPost({ project: shownProject.id, kind }) : undefined}
                      onPeople={() => setPeopleOpen(true)}
                      onFields={view === "list" || view === "timeline" ? () => setSide(side === "fields" ? null : "fields") : undefined}
                      fieldsOpen={side === "fields"}
                    />
                    {(view === "timeline" || view === "list") && (
                      <Toolbar
                        view={view}
                        settings={settings}
                        onSet={set}
                        dw={dw}
                        onZoom={(zoom) => scale(ZOOM[zoom].px)}
                        onZoomBy={zoomBy}
                        onToday={() => timeline.current?.toToday()}
                        onPage={(by) => timeline.current?.page(by)}
                        undated={undated.length}
                        side={side}
                        onSide={(next) => {
                          setOpenId(null)
                          setSide(side === next ? null : next)
                        }}
                        filterOpen={filterOpen}
                        onFilterOpen={setFilterOpen}
                        found={found}
                        onCreate={can.create ? (values) => setDraft(values) : undefined}
                        onSection={can.addSection ? () => newSection(view !== "list") : undefined}
                        onSave={onViewSave ? () => void saveView() : undefined}
                        changed={JSON.stringify(settings) !== JSON.stringify(kept)}
                        onReset={resetView}
                      />
                    )}
                    {view === "timeline" && (
                      <Timeline
                        ref={timeline}
                        groups={groups}
                        dw={dw}
                        onScale={scale}
                        color={settings.color}
                        critical={critical}
                        picked={chosen}
                        openId={openTask?.id ?? null}
                        unfolded={unfolded}
                        folded={folded}
                        linkFrom={linkFrom}
                        onLinkFrom={setLinkFrom}
                        keyOf={tasks.keyOf}
                        empty={tasks.items.length === 0 ? "none" : filtered && !found ? "filter" : null}
                        onClear={() => set({ filter: NO_FILTER })}
                        onCreate={can.create ? () => setDraft({}) : undefined}
                        undated={undated}
                        tray={side === "undated"}
                        onTray={() => setSide(null)}
                      />
                    )}
                    {view === "list" && (
                      <ListView
                        groups={groups}
                        sorted={settings.sort !== "none"}
                        hidden={settings.hidden}
                        picked={chosen}
                        openId={openTask?.id ?? null}
                        unfolded={unfolded}
                        folded={folded}
                        keyOf={tasks.keyOf}
                        filtered={filtered}
                        found={found}
                        onClear={() => set({ filter: NO_FILTER })}
                      />
                    )}
                    {view === "overview" && shownProject && (
                      <Overview
                        project={shownProject}
                        onPatch={can.project ? (values) => void patchProject(shownProject.id, values) : undefined}
                        onStatus={can.status ? (kind) => setPost({ project: shownProject.id, kind }) : undefined}
                        onPeople={() => setPeopleOpen(true)}
                      />
                    )}
                    {view === "projects" && <ProjectsPage projects={saved.items} currentId={project?.id} looked={looked} onLook={setLooked} narrow={!!lookedAt} />}
                    {chosen.length > 1 && <PickedBar ids={chosen} onClear={() => setPicked(NONE)} />}
                    {linkFrom && byId.get(linkFrom) && (
                      <Floating>
                        <span className="min-w-0 truncate">
                          Pick the task that waits for <b className="font-medium">{byId.get(linkFrom)?.name}</b>
                        </span>
                        <button type="button" className={cn(quietButton, "text-page hover:bg-page/15 hover:text-page")} onClick={() => setLinkFrom(null)}>
                          Cancel
                        </button>
                      </Floating>
                    )}
                  </>
                )}
              </div>
              {pane}
            </main>
          </div>
          {draft && can.create && <NewTask start={draft} onClose={() => setDraft(null)} projectName={shownProject?.name} />}
          {post && (
            <StatusWindow
              key={post.project}
              project={saved.items.find((one) => one.id === post.project)}
              kind={post.kind}
              tasks={post.project === project?.id ? tasks.items : NONE}
              onPost={(values) => postStatus(post.project, values)}
              onClose={() => setPost(null)}
            />
          )}
          <PeopleWindow open={peopleOpen} onOpenChange={setPeopleOpen} project={shownProject} onInvite={onInvite} />
          <KeysWindow open={keysOpen} onOpenChange={setKeysOpen} />
          <div role="status" className="sr-only">
            {status}
          </div>
        </div>
      </TooltipProvider>
     </NowContext.Provider>
    </KitContext.Provider>
  )
}

/* ------------------------------------------------------------------ */
/* The timeline                                                        */
/* ------------------------------------------------------------------ */

type TimelineHandle = { toToday: () => void; page: (by: 1 | -1) => void; reveal: (id: string) => void }
/** `by` is in days. `s` and `e` are where the bar under the pointer would land, for the hint above it. */
type Drag = { mode: "move" | "start" | "end" | "draw" | "tray" | "link"; id: string; ids: string[]; by: number; s: number; e: number; lane?: string; over?: string }
type Gesture = { mode: Drag["mode"]; id: string; ids: string[]; x: number; y: number; px: number; py: number; atX: number; atY: number; moved: boolean; side?: "start" | "end"; lane?: string; row: number; frame: number; stop: () => void }
type Live = { dx: number; dy: number; x: number; y: number }

const SECTIONS = 241
const HOLD = 350

function Timeline({
  ref,
  groups,
  dw,
  onScale,
  color,
  critical,
  picked,
  openId,
  unfolded,
  folded,
  linkFrom,
  onLinkFrom,
  keyOf,
  empty,
  onClear,
  onCreate,
  undated,
  tray,
  onTray,
}: {
  ref: React.Ref<TimelineHandle>
  groups: Group[]
  dw: number
  onScale: (px: number) => void
  color: TimelineColor
  critical: Set<string> | null
  picked: string[]
  openId: string | null
  unfolded: string[]
  folded: string[]
  linkFrom: string | null
  onLinkFrom: (id: string | null) => void
  keyOf: (id: string) => string
  empty: "none" | "filter" | null
  onClear: () => void
  onCreate?: () => void
  undated: TimelineTask[]
  tray: boolean
  onTray: () => void
}) {
  const { acts, can, person, today, sections, byId, weekStart, kids } = useKit()
  const narrow = !useMedia("(min-width: 768px)")
  const column = narrow ? 0 : SECTIONS

  /* The first day that can be reached. It only moves in blocks of a year, so a drag near the end does not shift it. */
  const [origin, last] = React.useMemo(() => {
    let [from, to] = [today ?? Infinity, today ?? -Infinity]
    for (const task of byId.values()) {
      const span = spanOf(task)
      if (span) [from, to] = [Math.min(from, span.s), Math.max(to, span.e)]
    }
    if (from > to) from = to = toDay("2026-01-01")
    const base = weekOf(toDay("2020-01-08"), weekStart)
    return [base + Math.floor((from - 900 - base) / 364) * 364, base + Math.ceil((to + 900 - base) / 364) * 364]
  }, [byId, today, weekStart])
  const width = (last - origin) * dw

  const flat = groups.length === 1 && !groups[0].section
  const plan = React.useMemo(() => arrange(groups, { dw, origin, unfolded, folded, lead: narrow ? 30 : 0, flat }), [groups, dw, origin, unfolded, folded, narrow, flat])
  const boxes = React.useMemo(() => new Map(plan.boxes.map((box) => [box.id, box])), [plan])

  const scroller = React.useRef<HTMLDivElement>(null)
  const layer = React.useRef<HTMLDivElement>(null)
  const seen = React.useRef({ day: 0, dw, origin, placed: false })
  const anchor = React.useRef<{ day: number; at: number } | null>(null)
  const [range, setRange] = React.useState<[number, number]>([0, 0])
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [drawn, setDrawn] = React.useState<{ lane: string; s: number; e: number; y: number } | null>(null)
  const [tip, setTip] = React.useState<string | null>(null)
  const [menuFor, setMenuFor] = React.useState<string | null>(null)
  const [roving, setRoving] = React.useState<string | null>(null)
  const [live] = React.useState(makeLive)
  const gesture = React.useRef<Gesture | null>(null)
  const tipTimer = React.useRef(0)
  const skipClick = React.useRef(false)

  /* ---- Scrolling ---- */

  const backwards = () => !!scroller.current && getComputedStyle(scroller.current).direction === "rtl"
  const leftNow = () => Math.abs(scroller.current?.scrollLeft ?? 0)
  const roomNow = () => (scroller.current?.clientWidth ?? 0) - column
  const goTo = React.useCallback((left: number, top?: number, smooth = false) => {
    const el = scroller.current
    if (!el) return
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1
    el.scrollTo({ left: sign * Math.max(0, left), ...(top !== undefined && { top: Math.max(0, top) }), behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" })
  }, [])
  const measure = React.useCallback(() => {
    const el = scroller.current
    if (!el) return
    const day = Math.abs(el.scrollLeft) / dw + origin
    seen.current = { ...seen.current, day, dw, origin }
    const days = el.clientWidth / dw
    setRange((old) => {
      const [from, to] = [Math.floor(day), Math.ceil(day + days)]
      if (from >= old[0] && to <= old[1] && old[1] - old[0] < days * 4 + 90) return old
      return [Math.floor(from - days - 14), Math.ceil(to + days + 14)]
    })
  }, [dw, origin])

  /* A new zoom keeps the day under the pointer where it is. With no pointer it keeps the picked bar, or today, or the middle. */
  const pickedBox = picked.length === 1 ? boxes.get(picked[0]) : undefined
  const pickedDay = pickedBox ? (pickedBox.s + pickedBox.e + 1) / 2 : null
  const home = today === null ? null : weekOf(today, weekStart)
  const firstDay = plan.boxes.length ? Math.min(...plan.boxes.map((box) => box.s)) : null
  React.useLayoutEffect(() => {
    const el = scroller.current
    if (!el) return
    const was = seen.current
    const start = home ?? firstDay
    if (!was.placed) {
      if (start === null) return
      goTo((start - origin) * dw)
      seen.current = { day: start, dw, origin, placed: true }
      measure()
      return
    }
    if (was.dw === dw && was.origin === origin) return
    if (layer.current) delete layer.current.dataset.glide
    const room = el.clientWidth - column
    const inSight = (day: number | null) => day !== null && day > was.day && day < was.day + room / was.dw
    const keep = anchor.current ?? (inSight(pickedDay) ? { day: pickedDay!, at: (pickedDay! - was.day) * was.dw } : today !== null && inSight(today + 0.5) ? { day: today + 0.5, at: (today + 0.5 - was.day) * was.dw } : { day: was.day + room / was.dw / 2, at: room / 2 })
    anchor.current = null
    goTo((keep.day - origin) * dw - keep.at)
    measure()
  }, [dw, origin, home, firstDay, goTo, measure, column, pickedDay, today])
  /* Bars glide to a new row or a new day, but never while the scale changes. */
  React.useEffect(() => {
    const id = setTimeout(() => layer.current && (layer.current.dataset.glide = ""), 60)
    return () => clearTimeout(id)
  }, [dw, origin])
  React.useEffect(() => {
    const el = scroller.current
    if (!el) return
    const watch = new ResizeObserver(() => measure())
    watch.observe(el)
    return () => watch.disconnect()
  }, [measure])

  /* A pinch, or the wheel with Ctrl or Command. The browser would zoom the page, so this one has to be able to stop it. */
  const wheel = React.useRef({ dw, frame: 0 })
  React.useEffect(() => {
    const el = scroller.current
    if (!el) return
    const state = wheel.current
    state.dw = dw
    const turn = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      const box = el.getBoundingClientRect()
      const at = (getComputedStyle(el).direction === "rtl" ? box.right - event.clientX : event.clientX - box.left) - column
      const speed = event.deltaMode === 1 ? 0.05 : Math.abs(event.deltaY) >= 50 ? 0.002 : 0.01
      const day = Math.abs(el.scrollLeft) / dw + origin + at / dw
      state.dw = Math.min(MAX_DAY, Math.max(MIN_DAY, state.dw * Math.exp(-event.deltaY * speed)))
      if (state.frame) return
      state.frame = requestAnimationFrame(() => {
        state.frame = 0
        if (state.dw === dw) return
        anchor.current = { day, at: Math.max(0, at) }
        onScale(state.dw)
      })
    }
    el.addEventListener("wheel", turn, { passive: false })
    return () => {
      el.removeEventListener("wheel", turn)
      cancelAnimationFrame(state.frame)
      state.frame = 0
    }
  }, [dw, origin, column, onScale])

  const reveal = (id: string, smooth = true) => {
    const box = boxes.get(id)
    const el = scroller.current
    if (!box || !el) return
    const [left, room, top, tall] = [leftNow(), roomNow(), el.scrollTop, el.clientHeight - HEAD]
    const [from, to] = [box.x - 28, Math.min(box.x + box.w, box.x + room - 60) + (box.out ? box.label : 0) + 16]
    const nextLeft = from < left ? from - 40 : to > left + room ? Math.min(from - 40, to - room + 40) : left
    const nextTop = box.y - 12 < top ? box.y - 40 : box.y + ROW + 12 > top + tall ? box.y + ROW + 40 - tall : top
    if (nextLeft !== left || nextTop !== top) goTo(nextLeft, nextTop, smooth)
  }
  React.useImperativeHandle(ref, () => ({
    toToday: () => {
      if (home !== null) goTo((home - origin) * dw, undefined, true)
      acts.current.say("Today")
    },
    page: (by) => {
      const step = Math.max(1, Math.round((roomNow() * 0.6) / (7 * dw))) * 7 * dw
      goTo(leftNow() + by * step, undefined, true)
    },
    reveal,
  }))
  /* The task from the address can stand far from today. */
  const firstOpen = React.useRef(openId)
  React.useEffect(() => {
    if (!firstOpen.current || !seen.current.placed) return
    const id = firstOpen.current
    const frame = requestAnimationFrame(() => {
      firstOpen.current = null
      reveal(id, false)
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [home])

  /* ---- Dragging ---- */

  const latest = React.useRef({ dw, origin, boxes, plan, picked, can, narrow, flat, linkFrom })
  React.useLayoutEffect(() => {
    latest.current = { dw, origin, boxes, plan, picked, can, narrow, flat, linkFrom }
  })
  const pointAt = (px: number, py: number) => {
    const box = layer.current!.getBoundingClientRect()
    return { x: backwards() ? box.right - px : px - box.left, y: py - box.top }
  }
  const laneAt = (y: number) => {
    const { lanes } = latest.current.plan
    return lanes.find((lane) => y < lane.y + lane.h) ?? lanes.at(-1)
  }
  const inTrack = (px: number, py: number) => {
    const box = scroller.current!.getBoundingClientRect()
    return px > box.left + (backwards() ? 0 : column) && px < box.right - (backwards() ? column : 0) && py > box.top + HEAD && py < box.bottom
  }

  function follow(g: Gesture) {
    const { dw, origin, boxes } = latest.current
    const { x, y } = pointAt(g.px, g.py)
    const [dx, dy] = [x - g.x, y - g.y]
    const box = boxes.get(g.id)
    live.set({ dx, dy, x, y })
    const put = (next: Drag) => setDrag((old) => (old && old.by === next.by && old.s === next.s && old.e === next.e && old.lane === next.lane && old.over === next.over ? old : next))
    const day = Math.floor(x / dw) + origin
    if (g.mode === "move" && box) {
      layer.current!.style.setProperty("--dx", `${backwards() ? -dx : dx}px`)
      layer.current!.style.setProperty("--dy", `${dy}px`)
      const by = Math.round(dx / dw)
      const lane = latest.current.flat || box.parent ? undefined : laneAt(y)?.id
      put({ mode: "move", id: g.id, ids: g.ids, by, s: box.s + by, e: box.e + by, lane: lane === g.lane ? undefined : lane })
    } else if (g.mode === "start" && box) {
      const s = Math.min(box.e, box.s + Math.round(dx / dw))
      put({ mode: "start", id: g.id, ids: g.ids, by: s - box.s, s, e: box.e })
    } else if (g.mode === "end" && box) {
      const e = Math.max(box.s, box.e + Math.round(dx / dw))
      put({ mode: "end", id: g.id, ids: g.ids, by: e - box.e, s: box.s, e })
    } else if (g.mode === "draw") {
      const from = Math.floor(g.x / dw) + origin
      put({ mode: "draw", id: "", ids: NONE, by: 0, s: Math.min(from, day), e: Math.max(from, day), lane: g.lane })
    } else if (g.mode === "tray") {
      const inside = inTrack(g.px, g.py)
      put({ mode: "tray", id: g.id, ids: g.ids, by: inside ? 1 : 0, s: day, e: day, lane: inside && !latest.current.flat ? laneAt(y)?.id : undefined })
    } else if (g.mode === "link") {
      const over = document.elementFromPoint(g.px, g.py)?.closest<HTMLElement>("[data-bar]")?.dataset.bar
      put({ mode: "link", id: g.id, ids: NONE, by: 0, s: 0, e: 0, over: over && over !== g.id ? over : undefined, lane: g.side })
    }
  }
  /* The track scrolls while the pointer is held near one of its edges. */
  function creep(g: Gesture) {
    const el = scroller.current
    if (!el || !g.moved) return
    const box = el.getBoundingClientRect()
    const near = (from: number, to: number) => (from < EDGE ? (from - EDGE) / 4 : to < EDGE ? (EDGE - to) / 4 : 0)
    const rtl = backwards()
    const inside = g.px > box.left - 40 && g.px < box.right + 40
    const x = inside && g.mode !== "tray" ? near(g.px - box.left - (rtl ? 0 : column), box.right - g.px - (rtl ? column : 0)) : 0
    const y = inside ? near(g.py - box.top - HEAD, box.bottom - g.py) : 0
    if (x || y) {
      el.scrollBy({ left: Math.max(-14, Math.min(14, x)), top: Math.max(-10, Math.min(10, y)), behavior: "instant" })
      follow(g)
    }
    g.frame = requestAnimationFrame(() => creep(g))
  }
  function finish(g: Gesture, drop: boolean) {
    g.stop()
    gesture.current = null
    const at = pointAt(g.px, g.py)
    setDrag(null)
    layer.current?.style.removeProperty("--dx")
    layer.current?.style.removeProperty("--dy")
    if (g.moved) {
      skipClick.current = true
      setTimeout(() => (skipClick.current = false))
    }
    if (!drop) return g.moved ? acts.current.say("Stopped. Nothing changed") : undefined
    const { dw, origin, boxes } = latest.current
    if (!g.moved) {
      if (g.mode !== "draw") return
      if (latest.current.picked.length || openId) return acts.current.open(null), acts.current.pick(null)
      const day = Math.floor(g.x / dw) + origin
      return g.lane ? setDrawn({ lane: g.lane, s: day, e: day, y: g.row }) : undefined
    }
    const by = Math.round((at.x - g.x) / dw)
    if (g.mode === "move") {
      const lane = latest.current.flat || boxes.get(g.id)?.parent ? undefined : laneAt(at.y)?.id
      const other = lane && lane !== g.lane ? lane : undefined
      if (!by && !other) return
      acts.current.dates(g.ids.flatMap((id) => (boxes.has(id) ? { id, start: fromDay(boxes.get(id)!.s + by), due: fromDay(boxes.get(id)!.e + by), ...(other && !boxes.get(id)!.parent && { sectionId: other }) } : [])))
      acts.current.pick(g.id, g.ids.length > 1 ? undefined : "one")
      if (g.ids.length > 1) g.ids.forEach((id) => id !== g.id && acts.current.pick(id, "more"))
    } else if ((g.mode === "start" || g.mode === "end") && by) {
      const box = boxes.get(g.id)!
      const [s, e] = g.mode === "start" ? [Math.min(box.e, box.s + by), box.e] : [box.s, Math.max(box.s, box.e + by)]
      if (s !== box.s || e !== box.e) acts.current.dates([{ id: g.id, start: fromDay(s), due: fromDay(e) }])
    } else if (g.mode === "draw" && g.lane) {
      const [from, to] = [Math.floor(g.x / dw) + origin, Math.floor(at.x / dw) + origin]
      setDrawn({ lane: g.lane, s: Math.min(from, to), e: Math.max(from, to), y: g.row })
    } else if (g.mode === "tray" && inTrack(g.px, g.py)) {
      const day = fromDay(Math.floor(at.x / dw) + origin)
      const lane = latest.current.flat ? undefined : laneAt(at.y)?.id
      acts.current.dates([{ id: g.id, due: day, ...(lane && { sectionId: lane }) }])
      acts.current.pick(g.id)
    } else if (g.mode === "link") {
      const over = document.elementFromPoint(g.px, g.py)?.closest<HTMLElement>("[data-bar]")?.dataset.bar
      if (over && over !== g.id) acts.current.link(g.side === "start" ? over : g.id, g.side === "start" ? g.id : over)
    }
  }
  function press(event: React.PointerEvent) {
    if (event.button || gesture.current || !event.isPrimary || drawn) return
    const el = event.target as HTMLElement
    if (el.closest("[data-still]")) return
    const { boxes, picked, can } = latest.current
    const bar = el.closest<HTMLElement>("[data-bar]")?.dataset.bar
    const waiting = el.closest<HTMLElement>("[data-tray]")?.dataset.tray
    const grip = el.closest<HTMLElement>("[data-grip]")?.dataset.grip
    const box = bar ? boxes.get(bar) : undefined
    if ((bar || waiting) && !can.edit) return
    if (bar && !box) return
    if (!bar && !waiting && (!can.create || latest.current.flat) && !picked.length && !openId) return
    const touch = event.pointerType === "touch"
    if (touch && !bar && !waiting) return
    const { x, y } = pointAt(event.clientX, event.clientY)
    const lane = laneAt(y)
    if (!bar && !waiting && (!lane || y > lane.y + lane.h)) {
      if (picked.length || openId) return acts.current.open(null), acts.current.pick(null)
      return
    }
    const mode: Drag["mode"] = waiting ? "tray" : !bar ? "draw" : grip === "start" || grip === "end" ? grip : grip ? "link" : "move"
    const id = bar ?? waiting ?? ""
    const together = bar && mode === "move" && picked.includes(bar) ? picked.filter((one) => boxes.has(one)) : id ? [id] : NONE
    /* A parent takes the parts that are in sight along, so they stay under it. */
    const parts = mode === "move" ? together.flatMap((one) => (kids.get(one) ?? NONE).filter((kid) => boxes.has(kid.id) && !together.includes(kid.id)).map((kid) => kid.id)) : NONE
    const g: Gesture = { mode, id, ids: [...together, ...parts], x, y, px: event.clientX, py: event.clientY, atX: event.clientX, atY: event.clientY, moved: false, side: grip === "link-start" ? "start" : "end", lane: box ? box.lane : lane?.id, row: lane ? lane.y + lane.lead + Math.max(0, Math.floor((y - lane.y - lane.lead) / ROW)) * ROW : 0, frame: 0, stop: () => {} }
    let held = !touch
    const start = () => {
      g.moved = true
      window.clearTimeout(tipTimer.current)
      setTip(null)
      follow(g)
      g.frame = requestAnimationFrame(() => creep(g))
    }
    const hold = touch
      ? window.setTimeout(() => {
          held = true
          navigator.vibrate?.(10)
          start()
        }, HOLD)
      : 0
    const move = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return
      g.px = e.clientX
      g.py = e.clientY
      const far = Math.hypot(e.clientX - g.atX, e.clientY - g.atY)
      if (!held) return far > 8 ? finish(g, false) : undefined
      if (!g.moved && far < 4) return
      if (!g.moved) start()
      else follow(g)
    }
    const up = (e: PointerEvent) => e.pointerId === event.pointerId && finish(g, held || g.mode !== "draw")
    const cancel = (e: PointerEvent) => e.pointerId === event.pointerId && finish(g, false)
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      e.preventDefault()
      e.stopPropagation()
      finish(g, false)
    }
    /* Once a held bar moves, the finger must not scroll the track too. */
    const still = (e: TouchEvent) => g.moved && e.cancelable && e.preventDefault()
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", key, true)
    window.addEventListener("touchmove", still, { passive: false })
    g.stop = () => {
      window.clearTimeout(hold)
      cancelAnimationFrame(g.frame)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
      window.removeEventListener("keydown", key, true)
      window.removeEventListener("touchmove", still)
    }
    gesture.current = g
  }
  React.useEffect(() => () => gesture.current?.stop(), [])

  /* ---- Presses and keys on a bar ---- */

  function click_(event: React.MouseEvent) {
    const el = event.target as HTMLElement
    if (skipClick.current) return
    const caret = el.closest<HTMLElement>("[data-caret]")?.dataset.caret
    if (caret) return acts.current.unfold(caret)
    const id = el.closest<HTMLElement>("[data-open]")?.dataset.open
    if (!id) return
    setRoving(id)
    window.clearTimeout(tipTimer.current)
    setTip(null)
    if (linkFrom) {
      onLinkFrom(null)
      if (id !== linkFrom) acts.current.link(linkFrom, id)
      return
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey) return acts.current.pick(id, "more")
    acts.current.open(id, event.detail === 0)
  }
  function keyOn(event: React.KeyboardEvent) {
    const id = (event.target as HTMLElement).closest<HTMLElement>("[data-open]")?.dataset.open
    const box = id ? boxes.get(id) : undefined
    if (!box || event.metaKey || event.ctrlKey) return
    const flip = backwards() ? -1 : 1
    const side = event.key === "ArrowRight" ? flip : event.key === "ArrowLeft" ? -flip : 0
    if (event.altKey && side && can.edit) {
      event.preventDefault()
      const ids = picked.includes(box.id) && !event.shiftKey ? picked : [box.id]
      return acts.current.dates(ids.flatMap((one) => (boxes.has(one) ? { id: one, start: fromDay(boxes.get(one)!.s + (event.shiftKey ? 0 : side)), due: fromDay(Math.max(boxes.get(one)!.s, boxes.get(one)!.e + side)) } : [])))
    }
    if (event.key === " ") {
      event.preventDefault()
      return acts.current.pick(box.id, "more")
    }
    const order = [...plan.boxes].sort((a, b) => a.y - b.y || a.x - b.x)
    let to: Box | undefined
    if (side) to = order[order.indexOf(box) + side]
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const down = event.key === "ArrowDown"
      const rows = order.filter((one) => (down ? one.y > box.y : one.y < box.y))
      const y = rows.length ? rows[down ? 0 : rows.length - 1].y : 0
      to = rows.filter((one) => one.y === y).sort((a, b) => Math.abs(a.x - box.x) - Math.abs(b.x - box.x))[0]
    } else if (event.key === "Home") to = order[0]
    else if (event.key === "End") to = order.at(-1)
    else return
    event.preventDefault()
    if (!to) return
    setRoving(to.id)
    layer.current?.querySelector<HTMLElement>(`[data-open="${CSS.escape(to.id)}"]`)?.focus({ preventScroll: true })
    reveal(to.id)
  }
  function over(event: React.PointerEvent) {
    if (event.pointerType === "touch" || gesture.current) return
    const id = (event.target as HTMLElement).closest<HTMLElement>("[data-bar]")?.dataset.bar ?? null
    window.clearTimeout(tipTimer.current)
    if (!id) return setTip(null)
    tipTimer.current = window.setTimeout(() => !gesture.current && setTip(id), tip ? 60 : 500)
  }

  /* ---- Drawing ---- */

  const held = React.useMemo(() => new Set(drag && (drag.mode === "move" || drag.mode === "start" || drag.mode === "end") ? drag.ids : NONE), [drag])
  const links = React.useMemo(() => linksOf(plan.boxes, boxes), [plan, boxes])
  const quiet = React.useMemo(() => links.filter((link) => !held.has(link.from.id) && !held.has(link.to.id)), [links, held])
  const chosen = React.useMemo(() => new Set(picked), [picked])
  const hint = drag ? (drag.mode === "link" || (drag.mode === "tray" && !drag.by) ? null : { s: drag.s, e: drag.e }) : drawn ? { s: drawn.s, e: drawn.e } : pickedBox ? { s: pickedBox.s, e: pickedBox.e } : null
  const tabId = roving && boxes.has(roving) ? roving : (plan.boxes[0]?.id ?? null)
  const place = (s: number, e: number) => ({ x: (s - origin) * dw + 2, w: Math.max(4, (e - s + 1) * dw - 5) })
  const paintOf = (task: TimelineTask): PaintName | undefined => {
    if (color === "none") return
    if (color === "priority") return task.priority ? PRIORITY[task.priority].color : "grey"
    if (color === "person") return person(task.assigneeId) ? personPaint(person(task.assigneeId)!) : "grey"
    const n = sections.findIndex((one) => one.id === (byId.get(task.parentId ?? "")?.sectionId ?? task.sectionId))
    return sections[n]?.color ?? PAINTS[Math.max(0, n * 3) % 11]
  }
  const drawnLane = drawn && plan.lanes.find((lane) => lane.id === drawn.lane)
  const tipBox = tip && !drag && !menuFor ? boxes.get(tip) : undefined
  const menuTask = menuFor ? byId.get(menuFor) : undefined

  return (
    <section aria-label="Timeline" className="relative flex min-h-0 flex-1">
      <div
        ref={scroller}
        onScroll={measure}
        tabIndex={-1}
        className={cn("relative min-w-0 flex-1 overflow-auto overscroll-contain outline-none [scrollbar-color:var(--strong)_transparent] [scrollbar-width:thin]", drag && "select-none", (drag?.mode === "start" || drag?.mode === "end") && "cursor-ew-resize", drag?.mode === "move" && "cursor-grabbing")}
        onPointerDown={press}
      >
        <div className="relative flex min-h-full flex-col" style={{ width: column + width }}>
          <div aria-hidden className="sticky top-0 z-30 flex h-[49px] shrink-0 bg-surface">
            {!narrow && <div className="sticky start-0 z-10 shrink-0 border-e border-b border-(--strong) bg-surface" style={{ width: SECTIONS }} />}
            <Dates dw={dw} origin={origin} range={range} width={width} column={column} today={today} weekStart={weekStart} hint={hint} />
          </div>
          <div className="relative flex flex-1">
            {!narrow && <SectionColumn lanes={plan.lanes} height={plan.height} folded={folded} flat={flat} aim={drag?.lane} />}
            <ContextMenu onOpenChange={(open) => !open && setMenuFor(null)}>
              <ContextMenuTrigger asChild>
                <div
                  ref={layer}
                  role="group"
                  aria-label="Tasks by date"
                  data-busy={drag ? "" : undefined}
                  className="group/layer relative"
                  style={{ width, minHeight: plan.height + 60 }}
                  onClick={click_}
                  onKeyDown={keyOn}
                  onPointerOver={over}
                  onPointerLeave={() => {
                    window.clearTimeout(tipTimer.current)
                    setTip(null)
                  }}
                  onContextMenu={(event) => {
                    const id = (event.target as HTMLElement).closest<HTMLElement>("[data-bar]")?.dataset.bar
                    /* On an empty day the browser shows its own menu. */
                    if (!id || gesture.current?.moved) return event.stopPropagation()
                    setMenuFor(id)
                    acts.current.pick(id)
                  }}
                >
                  <Backdrop dw={dw} origin={origin} range={range} weekStart={weekStart} />
                  {plan.lanes.map((lane) => (
                    <div
                      key={lane.id}
                      className={cn("absolute inset-x-0 border-b border-(--strong)", lane === plan.lanes.at(-1) && "border-transparent", drag?.lane === lane.id && drag.mode !== "draw" && drag.mode !== "link" && "bg-brand/8")}
                      style={{ top: lane.y, height: lane.h }}
                    >
                      {narrow && (
                        <div className="sticky start-0 flex h-[30px] w-fit items-center" data-still>
                          <SectionLabel lane={lane} folded={folded.includes(lane.id)} flat={flat} />
                        </div>
                      )}
                    </div>
                  ))}
                  {today !== null && (
                    <div aria-hidden className="pointer-events-none absolute inset-y-0 w-[2px] bg-(--today)" style={{ insetInlineStart: (today - origin + 0.5) * dw - 1 }}>
                      {/* The lower half of the dot. The dates above draw the other half. */}
                      <span className="sticky top-[45px] -ms-[3px] -mt-1 block size-2 rounded-full bg-brand" />
                    </div>
                  )}
                  {plan.boxes.map((box) => box.kind === "gem" && dw > 4 && <div key={box.id} aria-hidden className="pointer-events-none absolute inset-y-0 w-[2px] bg-ok/28" style={{ insetInlineStart: (box.e - origin + 0.5) * dw - 1 }} />)}
                  {plan.trays.map((one) => (
                    <PartsTray key={one.id} tray={one} paint={paintOf(byId.get(one.id)!)} />
                  ))}
                  <Lines links={quiet} chosen={chosen} critical={critical} canEdit={can.edit && !drag} />
                  {drag && held.size > 0 && <LiveLines links={links} held={held} drag={drag} live={live} place={place} />}
                  {plan.boxes.map((box) => {
                    const mine = held.has(box.id)
                    const at = mine && drag && drag.mode !== "move" ? place(drag.s, drag.e) : box
                    return (
                      <Bar
                        key={keyOf(box.id)}
                        box={box}
                        task={box.task}
                        x={at.x}
                        w={box.kind === "bar" || (drag && mine && drag.mode !== "move" && drag.s !== drag.e) ? at.w : box.w}
                        paint={paintOf(box.task)}
                        person={person(box.task.assigneeId)}
                        parts={kids.get(box.id)?.length ?? 0}
                        unfolded={unfolded.includes(box.id)}
                        picked={chosen.has(box.id)}
                        open={openId === box.id}
                        moving={mine && drag?.mode === "move"}
                        pulling={mine && drag?.mode !== "move"}
                        aimed={drag?.over === box.id}
                        dim={!!critical && !critical.has(box.id)}
                        tabbable={tabId === box.id}
                        canEdit={can.edit}
                        today={today}
                        words={sayBox(box, today, person, byId)}
                      />
                    )
                  })}
                  {drag?.mode === "link" && boxes.get(drag.id) && <LinkLine from={boxes.get(drag.id)!} side={drag.lane as "start" | "end"} live={live} />}
                  {(drag?.mode === "draw" || (drag?.mode === "tray" && drag.by === 1)) && <Ghost drag={drag} live={live} place={place} plan={plan} />}
                  {drawn && drawnLane && (
                    <DrawnTask
                      at={{ ...place(drawn.s, drawn.e), y: drawn.y }}
                      label={sayRange(drawn, today)}
                      onClose={(name) => {
                        setDrawn(null)
                        if (!name?.trim()) return
                        const id = acts.current.create({ name, sectionId: drawn.lane, start: fromDay(drawn.s), due: fromDay(drawn.e) })
                        if (id) acts.current.pick(id)
                      }}
                    />
                  )}
                  {tipBox && <HoverCard box={tipBox} left={leftNow()} today={today} />}
                </div>
              </ContextMenuTrigger>
              {menuTask && (
                <ContextMenuContent data-density="comfortable" className={cn(look, "w-56 rounded-[6px] border-0 text-[14px]")}>
                  <TaskItems task={menuTask} Item={ContextMenuItem} Separator={ContextMenuSeparator} onLink={() => onLinkFrom(menuTask.id)} />
                </ContextMenuContent>
              )}
            </ContextMenu>
          </div>
        </div>
      </div>
      {empty && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 grid place-items-center p-6" style={{ top: HEAD, insetInlineStart: column }}>
          <div className="pointer-events-auto flex max-w-[340px] flex-col items-center gap-2 rounded-[8px] bg-surface p-6 text-center shadow-(--elev-pop)">
            <h2 className="text-[16px] leading-6 font-medium">{empty === "none" ? "Nothing planned yet" : "No task matches"}</h2>
            <p className="text-[14px] text-ink-2">{empty === "none" ? "Add a first task with a start and a due day, and it shows here as a bar." : "Take a filter away to see more of the project."}</p>
            {empty === "filter" ? (
              <button type="button" className={cn(lineButton, bigButton, "mt-2")} onClick={onClear}>
                Clear the filter
              </button>
            ) : (
              onCreate && (
                <button type="button" className={cn(mainButton, bigButton, "mt-2")} onClick={onCreate}>
                  <PlusIcon play="none" />
                  Add task
                </button>
              )
            )}
          </div>
        </div>
      )}
      {tray && <Undated tasks={undated} onPress={press} onClose={onTray} onDone={() => skipClick.current} held={drag?.mode === "tray" ? drag.id : null} canEdit={can.edit} />}
    </section>
  )
}

/* ---- The dates above ---- */

const Dates = React.memo(function Dates({ dw, origin, range, width, column, today, weekStart, hint }: { dw: number; origin: number; range: [number, number]; width: number; column: number; today: number | null; weekStart: 0 | 1; hint: { s: number; e: number } | null }) {
  const zoom = zoomOf(dw)
  const x = (day: number) => (day - origin) * dw
  const year = today === null ? null : partsOf(today).y
  const cell = "absolute top-0 flex h-full items-center border-s border-line whitespace-nowrap"
  const above: React.ReactNode[] = []
  const below: React.ReactNode[] = []
  /* Above are the months, or the quarters, or the years. Each name stays in sight while its part of the track is. */
  const unit = zoom === "days" || zoom === "weeks" ? 1 : zoom === "months" ? 3 : 12
  for (let from = unitStart(range[0], unit); from < range[1]; from = addMonths(from, unit)) {
    const { y, m } = partsOf(from)
    const name = unit === 1 ? (y === year ? MONTHS[m] : `${MONTHS[m]} ${y}`) : unit === 3 ? `Q${m / 3 + 1} ${y}` : `${y}`
    above.push(
      <div key={from} className={cell} style={{ insetInlineStart: x(from), width: x(addMonths(from, unit)) - x(from) }}>
        <span className="sticky px-2" style={{ insetInlineStart: column }}>
          {name}
        </span>
      </div>
    )
  }
  if (zoom === "days")
    for (let day = range[0]; day < range[1]; day += 1)
      below.push(
        <div key={day} className={cn(cell, "justify-center border-line", isOff(day) && "text-ink-2", day === today && "font-semibold text-(--pick-ink)")} style={{ insetInlineStart: x(day), width: dw }}>
          {partsOf(day).d}
        </div>
      )
  else if (zoom === "weeks")
    for (let day = weekOf(range[0], weekStart); day < range[1]; day += 7)
      below.push(
        <div key={day} className={cn(cell, "justify-center")} style={{ insetInlineStart: x(day), width: 7 * dw }}>
          {dw >= 19 && <span className="absolute start-0 ps-1 text-ink-2">W{weekNumber(day, weekStart)}</span>}
          {sayWeek(day)}
        </div>
      )
  else {
    const part = zoom === "months" ? 1 : 3
    for (let from = unitStart(range[0], part); from < range[1]; from = addMonths(from, part)) {
      const { m } = partsOf(from)
      const wide = x(addMonths(from, part)) - x(from)
      below.push(
        <div key={from} className={cn(cell, "justify-center")} style={{ insetInlineStart: x(from), width: wide }}>
          {part === 1 ? (wide > 76 ? MONTHS[m] : MONTHS[m].slice(0, 3)) : `Q${m / 3 + 1}`}
        </div>
      )
    }
  }
  const [from, to] = hint ? [x(hint.s), x(hint.e + 1)] : [0, 0]
  const one = !!hint && (hint.s === hint.e || to - from < 104)
  const least = one && hint ? (hint.s === hint.e ? 54 : 100) : 0
  const wide = Math.max(least, to - from)
  return (
    <div className="relative shrink-0 overflow-clip text-[12px]" style={{ width }}>
      <div className="relative h-[25px] border-b border-line">{above}</div>
      <div className="relative h-6 border-b border-(--strong)">
        {below}
        {hint && (
          <div className="absolute top-0 z-1 flex h-full items-center justify-between rounded-t-[4px] bg-brand px-2 font-medium whitespace-nowrap text-brand-ink tabular-nums" style={{ insetInlineStart: (from + to) / 2 - wide / 2, width: wide }}>
            {hint.s === hint.e ? <span className="mx-auto">{sayDay(hint.e)}</span> : one ? <span className="mx-auto">{sayRange(hint, null)}</span> : <><span>{sayDay(hint.s)}</span><span>{sayDay(hint.e)}</span></>}
          </div>
        )}
        {today !== null && <span className="absolute -bottom-[5px] z-2 size-2 rounded-full bg-brand" style={{ insetInlineStart: (today - origin + 0.5) * dw - 4 }} />}
      </div>
    </div>
  )
})

/** The days behind the bars: a line after each, and grey for a day off. One picture that repeats every week. */
const Backdrop = React.memo(function Backdrop({ dw, origin, range, weekStart }: { dw: number; origin: number; range: [number, number]; weekStart: 0 | 1 }) {
  const zoom = zoomOf(dw)
  const off = weekStart === 0 ? `linear-gradient(to right, var(--weekend) ${dw}px, transparent ${dw}px ${6 * dw}px, var(--weekend) ${6 * dw}px)` : `linear-gradient(to right, transparent ${5 * dw}px, var(--weekend) ${5 * dw}px)`
  const line = `linear-gradient(to right, transparent ${dw - 1}px, var(--grid) ${dw - 1}px)`
  const lines: number[] = []
  if (zoom === "months" || zoom === "quarters") for (let day = unitStart(range[0], 1); day < range[1]; day = addMonths(day, zoom === "months" ? 1 : 3)) lines.push(day)
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-canvas rtl:-scale-x-100">
      {zoom !== "quarters" && <div className="absolute inset-0" style={{ backgroundImage: dw >= 12 ? `${line}, ${off}` : off, backgroundSize: dw >= 12 ? `${dw}px 100%, ${7 * dw}px 100%` : `${7 * dw}px 100%` }} />}
      {lines.map((day) => (
        <div key={day} className="absolute inset-y-0 w-px bg-(--grid)" style={{ insetInlineStart: (day - origin) * dw }} />
      ))}
    </div>
  )
})

/* ---- The sections beside it ---- */

function SectionColumn({ lanes, height, folded, flat, aim }: { lanes: Lane[]; height: number; folded: string[]; flat: boolean; aim?: string }) {
  const { acts, can } = useKit()
  const [adding, setAdding] = React.useState(false)
  return (
    <div data-still className="sticky start-0 z-20 shrink-0 border-e border-(--strong) bg-surface" style={{ width: SECTIONS }}>
      {lanes.map((lane) => (
        <div key={lane.id} className={cn("absolute inset-x-0 border-b border-(--strong) transition-colors duration-100", lane === lanes.at(-1) && "border-transparent", aim === lane.id && "bg-(--pick)")} style={{ top: lane.y, height: lane.h }}>
          <div className="flex h-6" style={{ marginTop: lane.lead ? 19 : 11 }}>
            <SectionLabel lane={lane} folded={folded.includes(lane.id)} flat={flat} />
          </div>
        </div>
      ))}
      {can.addSection && !flat && (
        <div className="absolute inset-x-0 px-9" style={{ top: height + 1 }}>
          {adding ? (
            <NameInput
              label="Name of the section"
              className={cn(field, "-mx-2.5 h-8 w-[calc(100%+20px)]")}
              onClose={(title) => {
                setAdding(false)
                if (title) acts.current.addSection(title)
              }}
            />
          ) : (
            <button type="button" className="-ms-2 inline-flex h-8 cursor-pointer items-center gap-2 rounded-[6px] ps-[7px] pe-3 font-medium text-ink-2 focus-ring hover:bg-(--hover) hover:text-ink" onClick={() => setAdding(true)}>
              <PlusIcon play="none" className="size-4" />
              Add section
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function SectionLabel({ lane, folded, flat }: { lane: Lane; folded: boolean; flat: boolean }) {
  const { acts, can } = useKit()
  const [naming, setNaming] = React.useState(false)
  if (naming)
    return (
      <div className="w-full ps-[46px] pe-3 max-md:w-60 max-md:ps-2">
        <NameInput
          label="Name of the section"
          value={lane.title}
          className={cn(field, "h-7")}
          onClose={(title) => {
            setNaming(false)
            if (title && title !== lane.title) acts.current.patchSection(lane.id, { title })
          }}
        />
      </div>
    )
  return (
    <div className="group/section flex min-w-0 flex-1 items-center pe-2 md:ps-[26px]">
      <button type="button" aria-expanded={!folded} disabled={flat} onClick={() => acts.current.fold(lane.id)} className="flex h-6 min-w-0 cursor-pointer items-center gap-3 rounded-[6px] ps-1.5 pe-1.5 font-medium focus-ring disabled:cursor-default">
        {!flat && <Caret className={cn("size-3 shrink-0 text-ink-2 transition-transform duration-150 motion-reduce:transition-none", folded && "-rotate-90 rtl:rotate-90")} />}
        <h2 className="truncate max-md:text-[13px]">{lane.title}</h2>
        {folded && <span className="text-[12px] font-normal text-ink-2 tabular-nums">{lane.count}</span>}
      </button>
      {!flat && (can.editSection || can.dropSection) && (
        <SectionMenu lane={lane} onRename={() => setNaming(true)} className="opacity-0 group-hover/section:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 max-md:hidden" />
      )}
    </div>
  )
}

function SectionMenu({ lane, onRename, className }: { lane: { id: string; title: string; count: number; section?: TimelineSection }; onRename: () => void; className?: string }) {
  const { acts, can, byId } = useKit()
  const naming = React.useRef(false)
  const used = [...byId.values()].some((task) => task.sectionId === lane.id && !task.parentId)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={`Actions for ${lane.title}`} className={cn(iconButton, "size-6 max-md:size-10", className)}>
          <MoreIcon play="none" />
        </button>
      </DropdownMenuTrigger>
      <Menu
        className="w-52"
        onCloseAutoFocus={(event) => {
          if (!naming.current) return
          naming.current = false
          event.preventDefault()
          onRename()
        }}
      >
        {can.editSection && (
          <>
            <MenuItem onSelect={() => (naming.current = true)}>
              <PencilIcon play="none" />
              Rename
            </MenuItem>
            <Swatches label="Colour of its bars" value={lane.section?.color ?? undefined} onPick={(color) => acts.current.patchSection(lane.id, { color })} />
          </>
        )}
        {can.dropSection && (
          <>
            {can.editSection && <DropdownMenuSeparator />}
            <MenuItem variant="danger" disabled={used} onSelect={() => acts.current.removeSection(lane.id)}>
              <TrashIcon play="none" />
              {used ? "Move its tasks to delete it" : "Delete section"}
            </MenuItem>
          </>
        )}
      </Menu>
    </DropdownMenu>
  )
}

function Swatches({ label, value, onPick }: { label: string; value?: PaintName; onPick: (name: PaintName) => void }) {
  return (
    <>
      <DropdownMenuSeparator />
      <DropdownMenuLabel className="text-[12px] font-normal text-ink-2">{label}</DropdownMenuLabel>
      <div className="grid grid-cols-6 gap-1.5 px-2 pt-0.5 pb-2">
        {PAINTS.map((name) => (
          <DropdownMenuItem key={name} aria-label={PAINT[name].name} onSelect={() => onPick(name)} className={cn("grid size-6 min-h-0 place-items-center rounded-[5px] bg-(--paint) p-0 text-(--on-paint) focus:bg-(--paint) focus:focus-outline max-md:size-8", PAINT[name].set)}>
            {value === name && <CheckIcon play="none" className="size-3.5 text-(--on-paint)!" />}
          </DropdownMenuItem>
        ))}
      </div>
    </>
  )
}

/* ---- A task ---- */

const Bar = React.memo(
  function Bar({
    box,
    task,
    x,
    w,
    paint,
    person,
    parts,
    unfolded,
    picked,
    open,
    moving,
    pulling,
    aimed,
    dim,
    tabbable,
    canEdit,
    today,
    words,
  }: {
    box: Box
    task: TimelineTask
    x: number
    w: number
    paint?: PaintName
    person?: TimelinePerson
    parts: number
    unfolded: boolean
    picked: boolean
    open: boolean
    moving: boolean
    pulling: boolean
    aimed: boolean
    dim: boolean
    tabbable: boolean
    canEdit: boolean
    today: number | null
    words: string
  }) {
    const gem = box.kind === "gem"
    const out = box.out && !(pulling && w > 88)
    const inside = w >= 40
    const name = (
      <>
        {task.done && <CheckIcon play="none" className="me-1 inline size-3 shrink-0 align-[-2px]" />}
        {task.name}
      </>
    )
    return (
      <div
        data-bar={task.id}
        className={cn(
          "group/bar absolute z-3 h-[34px] motion-reduce:transition-none! group-data-[glide]/layer:transition-[inset-inline-start,top,width,translate] group-data-[glide]/layer:duration-[180ms] group-data-[glide]/layer:ease-[cubic-bezier(0.2,0.8,0.3,1)] hover:z-4 focus-within:z-4",
          paint ? PAINT[paint].set : "[--on-paint:var(--ink)] [--paint:var(--surface)]",
          picked && "z-5 hover:z-5",
          moving && "z-10 cursor-grabbing [transition-duration:0s]! hover:z-10",
          pulling && "z-10 hover:z-10 group-data-[glide]/layer:duration-[90ms]"
        )}
        style={{ insetInlineStart: x, top: box.y, width: w, ...(moving && { translate: "var(--dx, 0px) var(--dy, 0px)" }) }}
      >
        {parts > 0 && (
          <button type="button" data-caret={task.id} data-still tabIndex={-1} aria-label={unfolded ? `Fold ${task.name}` : `Unfold ${task.name}`} className="absolute -start-[18px] top-[5px] grid h-6 w-[18px] cursor-pointer place-items-center rounded-[4px] text-ink-2 hover:text-ink">
            <Caret className={cn("size-3 transition-transform duration-150 motion-reduce:transition-none", !unfolded && "-rotate-90 rtl:rotate-90")} />
          </button>
        )}
        <button
          type="button"
          data-open={task.id}
          tabIndex={tabbable ? 0 : -1}
          aria-label={words}
          aria-pressed={picked}
          aria-expanded={parts ? unfolded : undefined}
          className={cn(
            "absolute inset-0 cursor-pointer rounded-[4px] text-start text-[12px] leading-[14px] text-(--on-paint) focus-ring",
            !gem && "bg-(--paint)",
            !gem && !paint && "shadow-(--elev-card) inset-ring inset-ring-line",
            !gem && task.done && "bg-[color-mix(in_srgb,var(--paint)_var(--mix-done),var(--canvas))] text-ink-2",
            // Off the critical path only the paint goes pale. The words stay easy to read.
            !gem && dim && "bg-[color-mix(in_srgb,var(--paint)_var(--mix-dim),var(--canvas))] text-ink-2",
            !gem && picked && "inset-ring-2 inset-ring-(--focus)",
            !gem && aimed && "bg-(--pick) text-ink inset-ring-2 inset-ring-(--focus)",
            moving && "cursor-grabbing shadow-(--elev-pop)"
          )}
        >
          {gem && (
            <span className="absolute inset-x-0 top-[9px] grid size-4 place-items-center">
              <Gem done={task.done} className={cn("size-[17px]", dim && "text-(--strong)", (picked || aimed) && "text-(--focus)")} />
            </span>
          )}
          {out ? (
            <span className={cn("absolute top-0 flex h-full items-center gap-1 rounded-[4px] text-ink", gem ? "start-[20px]" : "start-[calc(100%+4px)]", moving && "bg-surface/85", aimed && "bg-(--pick)")} style={{ width: box.label }}>
              {person && !gem && <Face person={person} faded={task.done || dim} />}
              <span className={cn("min-w-0", (task.done || dim) && "text-ink-2")}>
                <span className={cn("block truncate text-[12px] leading-[14px]", gem && !dim && "font-semibold")}>{name}</span>
                <span className={cn("block truncate text-[10px] leading-[11px]", isLate(task, today) ? "text-danger-ink" : "text-ink-2", box.s === box.e && "text-center")}>{box.s === box.e ? sayDue(box.e, today) : sayRange(box, today)}</span>
              </span>
              {parts > 0 && <Count n={parts} className="ms-1 self-start pt-[3px]" />}
            </span>
          ) : (
            <span className="flex h-full items-center gap-1 overflow-hidden ps-3.5 pe-3">
              {person && <Face person={person} faded={task.done || dim} />}
              <span className="line-clamp-2 min-w-0 text-wrap [overflow-wrap:anywhere]">{name}</span>
              {parts > 0 && w > 160 && <Count n={parts} className={cn("ms-1", task.done || dim ? "text-ink-2" : "text-(--on-paint)")} />}
            </span>
          )}
        </button>
        {canEdit && !gem && (
          <>
            {(["start", "end"] as const).map((edge) => (
              <span
                key={edge}
                aria-hidden
                data-grip={edge}
                className={cn(
                  "absolute inset-y-0 w-[10px] cursor-ew-resize touch-none opacity-0 transition-opacity duration-100 group-hover/bar:opacity-100 group-data-[busy]/layer:opacity-0",
                  (picked || pulling) && "opacity-100 group-data-[busy]/layer:opacity-100",
                  inside ? "grid place-items-center after:h-[10px] after:w-[4px] after:border-x after:border-white" : "opacity-0!",
                  inside && (picked || pulling ? "bg-(--focus)" : "bg-[color-mix(in_srgb,var(--paint)_72%,var(--on-paint))]"),
                  edge === "start" ? cn("rounded-s-[4px]", inside ? "start-0" : "-start-1 w-1.5") : cn("rounded-e-[4px]", inside ? "end-0" : "-end-1 w-1.5")
                )}
              />
            ))}
          </>
        )}
        {canEdit && (
          <span aria-hidden className={cn("pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-100 group-hover/bar:opacity-100 group-data-[busy]/layer:opacity-0! max-md:hidden", (picked || open) && "opacity-100")}>
            <span className="absolute -top-2 start-[5px] h-2 w-2.5 rounded-se-[3px] border-e border-t border-(--focus)" />
            <span data-grip="link-start" className="pointer-events-auto absolute -top-[17px] -start-[5px] grid h-[17px] w-5 cursor-crosshair touch-none place-items-center before:size-2 before:rounded-full before:bg-(--focus) before:transition-transform before:duration-100 hover:before:scale-140" />
            <span className="absolute end-[5px] -bottom-2 h-2 w-2.5 rounded-es-[3px] border-s border-b border-(--focus)" />
            <span data-grip="link-end" className="pointer-events-auto absolute -end-[5px] -bottom-[17px] grid h-[17px] w-5 cursor-crosshair touch-none place-items-center before:size-2 before:rounded-full before:bg-(--focus) before:transition-transform before:duration-100 hover:before:scale-140" />
          </span>
        )}
      </div>
    )
  },
  (a, b) => (Object.keys(a) as (keyof typeof a)[]).every((key) => key === "box" || a[key] === b[key]) && a.box.y === b.box.y && a.box.out === b.box.out && a.box.label === b.box.label && a.box.s === b.box.s && a.box.e === b.box.e && a.box.kind === b.box.kind
)

/** The white sheet under an unfolded task, with its parts on it. */
function PartsTray({ tray, paint }: { tray: Tray; paint?: PaintName }) {
  const { acts } = useKit()
  return (
    <div data-still className={cn("absolute z-1 animate-in rounded-[6px] border-t-4 border-(--paint) bg-surface shadow-(--elev-card) duration-150 fade-in-0 motion-reduce:animate-none", paint ? PAINT[paint].set : "[--paint:var(--strong)]")} style={{ insetInlineStart: tray.x, top: tray.y, width: tray.w, height: tray.h }}>
      {tray.missing > 0 && (
        <button type="button" onClick={() => acts.current.open(tray.id)} className="absolute start-2 bottom-1 cursor-pointer rounded-[3px] text-[12px] leading-4 whitespace-nowrap text-(--pick-ink) focus-ring hover:underline">
          {tray.missing} more without a date
        </button>
      )}
    </div>
  )
}

function HoverCard({ box, left, today }: { box: Box; left: number; today: number | null }) {
  const { person, byId } = useKit()
  const waits = (box.task.after ?? []).flatMap((id) => byId.get(id) ?? [])
  return (
    <div role="presentation" className="pointer-events-none absolute z-20 max-w-[280px] animate-in rounded-[6px] bg-(--bar) px-3 py-2 text-[12px] leading-4 text-(--bar-ink) shadow-(--elev-pop) duration-100 fade-in-0 max-md:hidden" style={{ insetInlineStart: Math.max(box.x, left + 8), top: box.y + 50 }}>
      <p className="font-medium">{box.task.name}</p>
      <p className="text-(--bar-ink-2)">
        {box.s === box.e ? sayDue(box.e, today) : sayRange(box, today)}
        {person(box.task.assigneeId) && `, ${person(box.task.assigneeId)?.name}`}
      </p>
      {waits.length > 0 && <p className="mt-1 text-(--bar-ink-2)">Waits for {waits.map((task) => task.name).join(", ")}</p>}
    </div>
  )
}

/** What a drag over empty days or out of the tray would make. */
function Ghost({ drag, place, plan, live }: { drag: Drag; place: (s: number, e: number) => { x: number; w: number }; plan: Plan; live: LiveStore }) {
  const { y } = React.useSyncExternalStore(live.subscribe, live.get, live.get)
  const lane = plan.lanes.find((one) => y < one.y + one.h) ?? plan.lanes.at(-1)
  if (!lane) return null
  const row = Math.max(0, Math.min(Math.floor((y - lane.y - lane.lead) / ROW), Math.ceil((lane.h - lane.lead) / ROW) - 1))
  const at = place(drag.s, drag.e)
  return <div aria-hidden className="pointer-events-none absolute z-6 h-[34px] rounded-[4px] bg-brand/22 inset-ring-2 inset-ring-(--focus)" style={{ insetInlineStart: at.x, width: at.w, top: lane.y + lane.lead + row * ROW + 2 }} />
}

function DrawnTask({ at, label, onClose }: { at: { x: number; w: number; y: number }; label: string; onClose: (name?: string) => void }) {
  return (
    <div data-still className="absolute z-20 flex h-[34px] rounded-[4px] bg-surface shadow-(--elev-pop) inset-ring-2 inset-ring-(--focus)" style={{ insetInlineStart: at.x, top: at.y + 2, width: Math.max(220, at.w) }}>
      <NameInput label={`Name of the new task, ${label}`} placeholder="Name the task" className="h-full w-full rounded-[4px] bg-transparent px-3 text-[12px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]" onClose={onClose} />
    </div>
  )
}

/* ---- What waits for what ---- */

const Lines = React.memo(function Lines({ links, chosen, critical, canEdit }: { links: Link[]; chosen: Set<string>; critical: Set<string> | null; canEdit: boolean }) {
  const { acts } = useKit()
  const [over, setOver] = React.useState<string | null>(null)
  const timer = React.useRef(0)
  const enter = (key: string) => {
    window.clearTimeout(timer.current)
    setOver(key)
  }
  const leave = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOver(null), 160)
  }
  const at = links.find((link) => link.key === over)
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute start-0 top-0 z-2 size-px overflow-visible rtl:-scale-x-100">
        {links.map((link) => {
          const lit = chosen.has(link.from.id) || chosen.has(link.to.id) || over === link.key
          const quiet = !!critical && !(critical.has(link.from.id) && critical.has(link.to.id))
          return (
            <g key={link.key + link.path} className={cn("animate-in duration-200 fade-in-0 motion-reduce:animate-none", link.clash ? "text-(--clash)" : lit ? "text-(--focus)" : "text-(--arrow)")} opacity={quiet ? 0.3 : 1}>
              <Route link={link} strong={lit || link.clash} />
              {canEdit && <path d={link.path} fill="none" stroke="transparent" strokeWidth={11} className="pointer-events-[stroke]" onPointerEnter={() => enter(link.key)} onPointerLeave={leave} />}
            </g>
          )
        })}
      </svg>
      {at && canEdit && (
        <button
          type="button"
          data-still
          tabIndex={-1}
          aria-label={`Remove the dependency from ${at.from.task.name} to ${at.to.task.name}`}
          onPointerEnter={() => enter(at.key)}
          onPointerLeave={leave}
          onClick={() => {
            setOver(null)
            acts.current.unlink(at.from.id, at.to.id)
          }}
          className="absolute z-12 grid size-5 animate-in cursor-pointer place-items-center rounded-full bg-ink text-page duration-100 fade-in-0 focus-ring motion-reduce:animate-none"
          style={{ insetInlineStart: at.mid.x - 10, top: at.mid.y - 10 }}
        >
          <XIcon play="none" className="size-3" />
        </button>
      )}
    </>
  )
})

function Route({ link, strong }: { link: Pick<Link, "path" | "tip">; strong?: boolean }) {
  return (
    <>
      <path d={link.path} fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth={strong ? 1.5 : 1} />
      <path d={`M${link.tip.x} ${link.tip.y}l-7 -3.5v7z`} fill="currentColor" />
    </>
  )
}

/** The lines of the bars that are being dragged. Only these are worked out while the pointer moves. */
function LiveLines({ links, held, drag, live, place }: { links: Link[]; held: Set<string>; drag: Drag; live: LiveStore; place: (s: number, e: number) => { x: number; w: number } }) {
  const { dx, dy } = React.useSyncExternalStore(live.subscribe, live.get, live.get)
  const shift = (box: Box): Box => {
    if (!held.has(box.id)) return box
    if (drag.mode === "move") return { ...box, x: box.x + dx, y: box.y + dy, s: box.s + drag.by, e: box.e + drag.by }
    return { ...box, ...place(drag.s, drag.e), s: drag.s, e: drag.e }
  }
  return (
    <svg aria-hidden className="pointer-events-none absolute start-0 top-0 z-2 size-px overflow-visible rtl:-scale-x-100">
      {links
        .filter((link) => held.has(link.from.id) || held.has(link.to.id))
        .map((link) => {
          const next = connect(shift(link.from), shift(link.to), NONE)
          return (
            <g key={link.key} className={next.clash ? "text-(--clash)" : "text-(--focus)"}>
              <Route link={next} strong />
            </g>
          )
        })}
    </svg>
  )
}

/** The straight line from a bar to the pointer while a new link is pulled. */
function LinkLine({ from, side, live }: { from: Box; side: "start" | "end"; live: LiveStore }) {
  const { x, y } = React.useSyncExternalStore(live.subscribe, live.get, live.get)
  const at = { x: side === "start" ? from.x : from.x + from.w, y: from.y + BAR / 2 }
  return (
    <svg aria-hidden className="pointer-events-none absolute start-0 top-0 z-12 size-px overflow-visible text-(--focus) rtl:-scale-x-100">
      <path d={`M${at.x} ${at.y}L${x} ${y}`} stroke="currentColor" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={4} fill="currentColor" />
    </svg>
  )
}

/* ---- Tasks with no date ---- */

function Undated({ tasks, onPress, onClose, onDone, held, canEdit }: { tasks: TimelineTask[]; onPress: (event: React.PointerEvent) => void; onClose: () => void; onDone: () => boolean; held: string | null; canEdit: boolean }) {
  const { acts, person } = useKit()
  const one = held ? tasks.find((task) => task.id === held) : undefined
  return (
    <aside aria-label="Tasks with no date" className="z-30 flex w-[230px] shrink-0 animate-in flex-col border-s border-line bg-surface duration-200 slide-in-from-end-8 motion-reduce:animate-none max-md:absolute max-md:inset-y-0 max-md:end-0 max-md:shadow-(--elev-pop)" onPointerDown={onPress}>
      <div className="flex items-center gap-2 ps-4 pe-2 pt-3">
        <h2 className="flex-1 font-medium">No date</h2>
        <button type="button" data-still aria-label="Close" className={iconButton} onClick={onClose}>
          <CollapseIcon />
        </button>
      </div>
      <p className="px-4 pt-1 pb-3 text-[12px] leading-4 text-ink-2">{canEdit ? "Drag a task to a day to plan it, or open it and pick a date." : "These tasks are not planned yet."}</p>
      <ul className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto overscroll-contain px-4 pb-4">
        {tasks.map((task) => (
          <li key={task.id} data-tray={task.id}>
            <button type="button" onClick={() => !onDone() && acts.current.open(task.id)} className={cn("flex min-h-[34px] w-full items-center gap-2 rounded-[4px] bg-surface px-2 py-1 text-start text-[12px] leading-[14px] shadow-(--elev-card) inset-ring inset-ring-line focus-ring hover:inset-ring-(--strong)", canEdit ? "cursor-grab" : "cursor-pointer", held === task.id && "opacity-40")}>
              {person(task.assigneeId) ? <Face person={person(task.assigneeId)!} /> : <span className={cn(dashed, "size-6")}><UserIcon play="none" className="size-3" /></span>}
              <span className="line-clamp-2 min-w-0">{task.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {!tasks.length && <p className="px-4 pb-4 text-ink-2">Every task has a date.</p>}
      {one && <TrayGhost task={one} />}
    </aside>
  )
}

/** The card under the pointer on its way from the tray to a day. */
function TrayGhost({ task }: { task: TimelineTask }) {
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const move = (event: PointerEvent) => {
      if (box.current) box.current.style.translate = `${event.clientX + 10}px ${event.clientY + 12}px`
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [])
  return (
    <div ref={box} aria-hidden className="pointer-events-none fixed inset-0 z-50 h-fit w-fit max-w-52 truncate rounded-[4px] bg-surface px-2.5 py-2 text-[12px] leading-[14px] shadow-(--elev-pop)" style={{ translate: "-999px -999px" }}>
      {task.name}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The frame around it                                                 */
/* ------------------------------------------------------------------ */

const barButton = "grid size-8 shrink-0 cursor-pointer place-items-center rounded-[8px] text-(--bar-ink) transition-colors duration-100 focus-ring [--focus:var(--bar-focus)] hover:bg-white/10 aria-expanded:bg-white/10 max-md:size-10 [&_svg]:size-4"

function TopBar({
  searchRef,
  sideOpen,
  onSide,
  tasks,
  projects,
  onTask,
  onProject,
  canOpen,
  onCreate,
  onSection,
  onKeys,
  accountHref,
  onNavigate,
  workspace,
  appName,
  logo,
}: {
  searchRef: React.RefObject<HTMLInputElement | null>
  sideOpen: boolean
  onSide: () => void
  tasks: TimelineTask[]
  projects: TimelineProject[]
  onTask: (id: string) => void
  onProject: (id: string) => void
  canOpen: (id: string) => boolean
  onCreate?: (values: Values) => void
  onSection?: () => void
  onKeys: () => void
  accountHref?: string
  onNavigate?: (href: string) => void
  workspace?: string
  appName: string
  logo?: React.ReactNode
}) {
  /* Add section runs when its menu has closed, or the menu takes the focus back from the new field. */
  const adding = React.useRef(false)
  const { me, person } = useKit()
  const self = person(me)
  return (
    <header className="relative z-40 flex h-[49px] shrink-0 items-center border-b border-(--bar-line) bg-(--bar) ps-[18px] pe-3 text-(--bar-ink) [--focus:var(--bar-focus)] max-md:gap-1 max-md:ps-1.5 max-md:pe-1.5">
      <button type="button" aria-label={sideOpen ? "Hide the sidebar" : "Show the sidebar"} aria-expanded={sideOpen} onClick={onSide} className={cn(barButton, "aria-expanded:bg-transparent aria-expanded:hover:bg-white/10")}>
        <svg {...glyph} strokeWidth={1.5} className="size-[18px]">
          <path d="M1.5 3h13M1.5 8h13M1.5 13h13" />
        </svg>
      </button>
      {onCreate && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="ms-[10px] flex h-8 w-[89px] cursor-pointer items-center gap-[6px] rounded-full border border-(--bar-edge) bg-white/5 ps-[6px] pe-3 text-[14px] transition-colors duration-100 focus-ring hover:bg-white/10 aria-expanded:bg-white/10 max-md:ms-0 max-md:h-10">
              <span className="grid size-5 place-items-center rounded-full bg-(--bar-act) text-white">
                <PlusIcon play="none" className="size-3" />
              </span>
              Create
            </button>
          </DropdownMenuTrigger>
          <Menu
            className="w-52"
            onCloseAutoFocus={(event) => {
              if (!adding.current) return
              adding.current = false
              event.preventDefault()
              onSection?.()
            }}
          >
            <MenuItem onSelect={() => onCreate({})}>
              <CircleCheckIcon play="none" />
              Task
              <Hint>Q</Hint>
            </MenuItem>
            <MenuItem onSelect={() => onCreate({ milestone: true })}>
              <Gem className="size-4 text-ink-2" />
              Milestone
            </MenuItem>
            {onSection && (
              <MenuItem onSelect={() => (adding.current = true)}>
                <ListIcon play="none" />
                Section
              </MenuItem>
            )}
          </Menu>
        </DropdownMenu>
      )}
      <Search inputRef={searchRef} tasks={tasks} projects={projects} onTask={onTask} onProject={onProject} canOpen={canOpen} />
      <div className="ms-auto flex items-center max-md:ms-0">
        <Tip label="Keyboard shortcuts" keys="?">
          <button type="button" aria-label="Keyboard shortcuts" onClick={onKeys} className="grid size-7 cursor-pointer place-items-center rounded-full border border-(--bar-edge) text-[13px] font-medium transition-colors duration-100 focus-ring hover:bg-white/10 max-md:hidden">
            ?
          </button>
        </Tip>
        {self && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label={`Account of ${self.name}`} className="ms-[45px] flex cursor-pointer items-center gap-[5px] rounded-full pe-1 focus-ring max-md:ms-0 max-md:h-10 max-md:px-1.5">
                <Face person={self} size={28} />
                <ChevronDownIcon play="none" className="size-3.5 max-md:hidden" />
              </button>
            </DropdownMenuTrigger>
            <Menu align="end" className="w-60">
              <div className="flex items-center gap-2.5 px-2 pt-1.5 pb-2">
                <Face person={self} size={32} />
                <div className="min-w-0">
                  <p className="truncate font-medium">{self.name}</p>
                  <p className="truncate text-[12px] leading-4 text-ink-2">{self.email}</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              {accountHref && (
                <MenuItem asChild>
                  <a href={safe(accountHref)} onClick={(event) => followLink(event, accountHref, onNavigate)}>
                    <UserIcon play="none" />
                    Account
                  </a>
                </MenuItem>
              )}
              <MenuItem onSelect={onKeys}>
                <SlidersIcon play="none" />
                Keyboard shortcuts
              </MenuItem>
              <DropdownMenuSeparator />
              <div className="flex items-center gap-1.5 px-2 py-1.5 text-[12px] text-ink-2">
                {logo}
                {appName}
                {workspace && `, ${workspace}`}
              </div>
            </Menu>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}

/** Finds tasks and projects by name. Arrow keys walk the list, Enter opens. */
function Search({ inputRef, tasks, projects, onTask, onProject, canOpen }: { inputRef: React.RefObject<HTMLInputElement | null>; tasks: TimelineTask[]; projects: TimelineProject[]; onTask: (id: string) => void; onProject: (id: string) => void; canOpen: (id: string) => boolean }) {
  const { sections, today, person } = useKit()
  const [words, setWords] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const listId = React.useId()
  const asked = words.trim().toLowerCase()
  const hits = React.useMemo(() => {
    const has = (text: string) => asked.split(/\s+/).every((word) => text.toLowerCase().includes(word))
    const found = asked ? tasks.filter((task) => has(task.name)).slice(0, 8) : tasks.filter((task) => !task.done && !task.parentId && spanOf(task)).slice(0, 5)
    return [...found.map((task) => ({ id: task.id, task, project: undefined })), ...projects.filter((one) => canOpen(one.id) && (!asked || has(one.name))).slice(0, 4).map((project) => ({ id: project.id, task: undefined, project }))]
  }, [asked, tasks, projects, canOpen])
  const choose = (n: number) => {
    const hit = hits[n]
    if (!hit) return
    setOpen(false)
    setWords("")
    inputRef.current?.blur()
    if (hit.task) onTask(hit.id)
    else onProject(hit.id)
  }
  return (
    <div role="search" className="absolute inset-x-0 mx-auto w-[min(540px,calc(100%-560px))] max-lg:w-[min(540px,calc(100%-420px))] max-md:static max-md:mx-1 max-md:w-auto max-md:min-w-0 max-md:flex-1">
      <div className="flex h-8 items-center gap-1.5 rounded-full bg-(--bar-field) ps-3 pe-3 has-[input:focus-visible]:focus-outline max-md:h-10">
        <SearchIcon play="none" className="size-[18px] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search tasks and projects"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && hits.length ? `${listId}-${at}` : undefined}
          placeholder="Search"
          value={words}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onChange={(event) => {
            setWords(event.target.value)
            setAt(0)
            setOpen(true)
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              setOpen(true)
              setAt((n) => (hits.length ? (n + (event.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length : 0))
            } else if (event.key === "Enter") choose(at)
            else if (event.key === "Escape") {
              event.stopPropagation()
              if (words) setWords("")
              else event.currentTarget.blur()
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-(--bar-ink) outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-(--bar-ink) max-md:text-[16px]"
        />
      </div>
      {open && (
        <div className="absolute inset-x-0 top-[calc(100%+6px)] z-50 animate-in overflow-hidden rounded-[8px] bg-surface text-ink shadow-(--elev-pop) duration-100 fade-in-0 motion-reduce:animate-none max-md:inset-x-2 max-md:top-[50px]">
          <ul id={listId} role="listbox" aria-label="Results" className="max-h-[min(420px,70svh)] overflow-y-auto p-1.5">
            {hits.map((hit, n) => (
              <li
                key={hit.id}
                id={`${listId}-${n}`}
                role="option"
                aria-selected={n === at}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(n)}
                onPointerMove={() => n !== at && setAt(n)}
                className={cn("flex min-h-9 cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 max-md:min-h-11", n === at && "bg-(--hover)")}
              >
                {hit.task ? (
                  <>
                    {hit.task.milestone ? <Gem done={hit.task.done} className="size-4 shrink-0" /> : <Tick done={hit.task.done} className="shrink-0" />}
                    <span className="min-w-0 flex-1 truncate">{hit.task.name}</span>
                    <span className="shrink-0 text-[12px] text-ink-2">
                      {sections.find((one) => one.id === hit.task.sectionId)?.title}
                      {spanOf(hit.task) && `, ${sayDay(spanOf(hit.task)!.e, today)}`}
                    </span>
                    {person(hit.task.assigneeId) && <Face person={person(hit.task.assigneeId)!} size={20} />}
                  </>
                ) : (
                  <>
                    <Swatch color={hit.project?.color} />
                    <span className="min-w-0 flex-1 truncate">{hit.project?.name}</span>
                    <span className="shrink-0 text-[12px] text-ink-2">Project</span>
                  </>
                )}
              </li>
            ))}
          </ul>
          {!hits.length && <p className="px-4 pt-1 pb-4 text-ink-2">Nothing is called that.</p>}
        </div>
      )}
    </div>
  )
}

function Sidebar({
  open,
  over,
  onClose,
  links,
  unread,
  projects,
  current,
  onProjects,
  onProject,
  canOpen,
  onNavigate,
  workspace,
  onPeople,
  onInvite,
  trial,
}: {
  open: boolean
  over: boolean
  onClose: () => void
  links: Partial<Record<LinkPlace, string>>
  unread: boolean
  projects: TimelineProject[]
  current?: string
  onProjects: () => void
  onProject: (id: string) => void
  canOpen: (id: string) => boolean
  onNavigate?: (href: string) => void
  workspace?: string
  onPeople?: () => void
  onInvite?: () => void
  trial?: CharcoalTimelineScreenProps["trial"]
}) {
  const nav = React.useRef<HTMLDivElement>(null)
  /* On a small window it lies over the page, so it takes the focus and gives it back. */
  React.useEffect(() => {
    if (!open || !over) return
    const before = document.activeElement as HTMLElement | null
    nav.current?.querySelector<HTMLElement>("a, button")?.focus()
    return () => before?.focus()
  }, [open, over])
  if (!open) return null
  const row = "flex h-8 w-full cursor-pointer items-center gap-[9px] rounded-[8px] ps-[13px] pe-2 text-start text-[14px] text-(--bar-ink) transition-colors duration-100 focus-ring-inset hover:bg-white/8 aria-[current=page]:bg-(--bar-pick) max-lg:h-10 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:text-(--bar-ink-2)"
  const place = (name: string, Icon: React.ElementType, href?: string, dot?: boolean) =>
    href && (
      <a href={safe(href)} onClick={(event) => followLink(event, href, onNavigate)} className={row}>
        <span className="relative">
          <Icon play="none" />
          {dot && <span className="absolute -end-0.5 -top-0.5 size-2 rounded-full bg-(--bar-new) ring-2 ring-(--bar)" />}
        </span>
        {name}
        {dot && <span className="sr-only">, something new</span>}
      </a>
    )
  const pick = (job: () => void) => () => {
    if (over) onClose()
    job()
  }
  const head = (title: string, action?: React.ReactNode) => (
    <div className="flex h-8 items-center ps-3 pe-0.5">
      <h2 className="flex-1 font-medium">{title}</h2>
      {action}
    </div>
  )
  const starred = projects.filter((one) => one.starred)
  const link = (one: TimelineProject) => (
    <button key={one.id} type="button" disabled={!canOpen(one.id)} aria-current={current === one.id ? "page" : undefined} onClick={pick(() => onProject(one.id))} className={cn(row, "disabled:cursor-default")}>
      <Swatch color={one.color} className="ms-px" />
      <span className="min-w-0 truncate">{one.name}</span>
    </button>
  )
  return (
    <>
      {over && <div className="fixed inset-0 z-40 animate-in bg-(--veil) duration-200 fade-in-0 motion-reduce:animate-none" onClick={onClose} />}
      <nav
        ref={nav}
        aria-label="Workspace"
        onKeyDown={(event) => {
          if (!over || event.key !== "Escape") return
          event.stopPropagation()
          onClose()
        }}
        className={cn("flex w-[241px] shrink-0 flex-col border-e border-(--bar-line) bg-(--bar) text-(--bar-ink) [--focus:var(--bar-focus)]", over && "fixed inset-y-0 start-0 z-50 w-[272px] animate-in duration-200 slide-in-from-start-full motion-reduce:animate-none")}
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 pt-3 pb-4 [scrollbar-width:none]">
          {place("Home", HomeIcon, links.home)}
          {place("My tasks", CircleCheckIcon, links.tasks)}
          {place("Inbox", BellIcon, links.inbox, unread)}
          {(links.home || links.tasks || links.inbox) && <div className="-mx-3 mt-3 mb-[14px] h-px shrink-0 bg-(--bar-line)" />}
          {head("Numbers")}
          <div className="mt-[2px] mb-1.5 flex flex-col">
            {place("Reports", LineChartIcon, links.reports)}
            <button type="button" aria-current={current === "projects" ? "page" : undefined} onClick={pick(onProjects)} className={row}>
              <FolderIcon play="none" />
              All projects
            </button>
            {place("Goals", TargetIcon, links.goals)}
          </div>
          {starred.length > 0 && (
            <>
              {head("Starred")}
              <div className="mt-[2px] mb-1.5 flex flex-col">{starred.map(link)}</div>
            </>
          )}
          {projects.length > 0 && (
            <>
              {head("Projects")}
              <div className="mt-[2px] mb-1.5 flex flex-col">{projects.map(link)}</div>
            </>
          )}
          {workspace && onPeople && (
            <>
              {head("Team")}
              <button type="button" onClick={pick(onPeople)} className={cn(row, "mt-[2px]")}>
                <UsersIcon play="none" />
                <span className="min-w-0 flex-1 truncate">{workspace}</span>
                <ChevronRightIcon play="none" className="size-3.5 text-(--bar-ink-2) rtl:-scale-x-100" />
              </button>
            </>
          )}
        </div>
        {(trial || onInvite) && (
          <div className="flex shrink-0 flex-col gap-2 border-t border-(--bar-line) p-4">
            {trial && (
              <div className="rounded-[6px] border border-(--bar-line) bg-(--bar-card) px-2 pt-[7px] pb-2">
                <div className="flex items-center gap-2">
                  <Ring left={trial.daysLeft} of={trial.days} />
                  <div className="min-w-0">
                    <p className="truncate text-[12px] leading-[18px]">{trial.name}</p>
                    <p className="text-[12px] leading-[18px] text-(--bar-ok)">
                      {trial.daysLeft} {trial.daysLeft === 1 ? "day" : "days"} left
                    </p>
                  </div>
                </div>
                <a href={safe(trial.href)} onClick={(event) => followLink(event, trial.href, onNavigate)} className="mt-3 grid h-9 place-items-center rounded-[6px] bg-(--warm) text-[14px] text-(--warm-ink) transition-colors duration-100 focus-ring hover:bg-(--warm-hover)">
                  {trial.label}
                </a>
              </div>
            )}
            {onInvite && (
              <button type="button" onClick={pick(onInvite)} className="flex h-9 cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-(--bar-edge) bg-(--bar-card) transition-colors duration-100 focus-ring hover:bg-white/8 [&_svg]:size-[18px] [&_svg]:text-(--bar-ink-2)">
                <MailIcon play="none" />
                Invite people
              </button>
            )}
          </div>
        )}
      </nav>
    </>
  )
}

function ProjectHeader({
  project,
  view,
  onView,
  onPatch,
  onStatus,
  onPeople,
  onFields,
  fieldsOpen,
}: {
  project?: TimelineProject
  view: CharcoalTimelineView
  onView: (view: CharcoalTimelineView) => void
  onPatch?: (values: Partial<TimelineProject>) => void
  onStatus?: (kind: StatusKind) => void
  onPeople: () => void
  onFields?: () => void
  fieldsOpen: boolean
}) {
  const { person, can } = useKit()
  const [naming, setNaming] = React.useState(false)
  const rename = React.useRef(false)
  const latest = project?.statuses?.[0]
  const members = (project?.memberIds ?? NONE).flatMap((id) => person(id) ?? [])
  if (!project)
    return (
      <header className="flex h-[61px] shrink-0 items-center gap-4 border-b border-line px-6 max-md:px-4">
        <span className={cn("grid size-7 place-items-center rounded-[6px] bg-(--paint) text-(--on-paint)", PAINT.purple.set)}>
          <FolderIcon play="none" className="size-4" />
        </span>
        <h1 className="text-[20px] leading-7 font-medium">All projects</h1>
      </header>
    )
  const tabs: { value: CharcoalTimelineView; name: string }[] = [
    { value: "overview", name: "Overview" },
    { value: "list", name: "List" },
    { value: "timeline", name: "Timeline" },
  ]
  return (
    <header className="@container shrink-0 border-b border-line">
      <div className="flex h-[53px] items-center ps-6 pe-6 pb-px max-md:h-[50px] max-md:ps-4 max-md:pe-2">
        <span className={cn("grid size-7 shrink-0 place-items-center rounded-[6px] bg-(--paint) text-(--on-paint)", PAINT[project.color ?? "blue"].set)}>
          <ListIcon play="none" className="size-4" />
        </span>
        {naming ? (
          <NameInput
            label="Name of the project"
            value={project.name}
            className={cn(field, "ms-3 h-8 w-64 text-[20px] font-medium")}
            onClose={(name) => {
              setNaming(false)
              if (name && name !== project.name) onPatch?.({ name })
            }}
          />
        ) : (
          <h1 className="ms-[17px] min-w-0 truncate text-[20px] leading-7 font-medium max-md:ms-2.5 max-md:text-[17px]">{project.name}</h1>
        )}
        {(onPatch || onStatus) && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="Project actions" className={cn(iconButton, "ms-1 size-6 [&_svg]:size-3.5")}>
                <ChevronDownIcon play="none" />
              </button>
            </DropdownMenuTrigger>
            <Menu
              className="w-56"
              onCloseAutoFocus={(event) => {
                if (!rename.current) return
                rename.current = false
                event.preventDefault()
                setNaming(true)
              }}
            >
              {onPatch && (
                <MenuItem onSelect={() => (rename.current = true)}>
                  <PencilIcon play="none" />
                  Rename
                </MenuItem>
              )}
              {onPatch && (
                <MenuItem onSelect={() => onPatch({ starred: !project.starred })}>
                  <StarIcon play="none" />
                  {project.starred ? "Take out of starred" : "Add to starred"}
                </MenuItem>
              )}
              <MenuItem onSelect={onPeople}>
                <UsersIcon play="none" />
                People
              </MenuItem>
              {onPatch && <Swatches label="Colour" value={project.color} onPick={(color) => onPatch({ color })} />}
            </Menu>
          </DropdownMenu>
        )}
        {onPatch && (
          <button type="button" aria-label={project.starred ? "Take out of starred" : "Add to starred"} aria-pressed={!!project.starred} onClick={() => onPatch({ starred: !project.starred })} className={cn(iconButton, "-ms-0.5 size-6 max-md:hidden", project.starred && "text-(--soon) hover:text-(--soon) [&_path]:fill-current")}>
            <StarIcon play="none" />
          </button>
        )}
        <StatusButton latest={latest} onStatus={onStatus} onRead={() => onView("overview")} />
        <div className="ms-auto flex items-center ps-3 md:@max-[680px]:hidden">
          <button type="button" aria-label={`People, ${members.length}`} onClick={onPeople} className="me-2.5 flex cursor-pointer items-center rounded-full focus-ring max-lg:hidden">
            {members.slice(0, 3).map((one) => (
              <Face key={one.id} person={one} className="-ms-1 ring-2 ring-surface first:ms-0" />
            ))}
            {members.length > 3 && <span className="-ms-1 grid size-6 place-items-center rounded-full bg-(--sheet) text-[10px] font-medium text-ink-2 ring-2 ring-surface">+{members.length - 3}</span>}
          </button>
          <button type="button" onClick={onPeople} className={cn(mainButton, "w-[67px] max-md:w-auto")}>
            <LockIcon play="none" />
            <span className="max-[359px]:sr-only">{can.invite ? "Share" : "People"}</span>
          </button>
          {onFields && (
            <>
              <span className="mx-[9px] h-4 w-px bg-line max-md:hidden" />
              <button type="button" aria-expanded={fieldsOpen} onClick={onFields} className={cn(lineButton, "max-md:hidden")}>
                <TilesIcon />
                Customize
              </button>
            </>
          )}
        </div>
      </div>
      <div role="tablist" aria-label="Views of the project" className="flex h-[29px] gap-5 overflow-x-auto px-6 [scrollbar-width:none] max-md:h-8 max-md:px-4" onKeyDown={walkTabs}>
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={view === tab.value}
            tabIndex={view === tab.value ? 0 : -1}
            onClick={() => onView(tab.value)}
            className="relative flex h-full cursor-pointer items-start rounded-t-[4px] font-medium text-ink-2 transition-colors duration-100 focus-ring-inset after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-transparent hover:text-ink hover:after:bg-(--strong) aria-selected:text-ink aria-selected:after:bg-ink-2"
          >
            {tab.name}
          </button>
        ))}
      </div>
    </header>
  )
}

function StatusTag({ kind, className }: { kind: StatusKind; className?: string }) {
  const one = STATUS[kind]
  return (
    <span className={cn("inline-flex h-5 shrink-0 items-center gap-1.5 rounded-[5px] px-2 text-[13px] whitespace-nowrap", one.soft, one.text, className)}>
      <span aria-hidden className={cn("size-2 rounded-full", one.dot)} />
      {one.name}
    </span>
  )
}

function StatusItems({ onStatus }: { onStatus: (kind: StatusKind) => void }) {
  return (Object.keys(STATUS) as StatusKind[]).map((kind) => (
    <MenuItem key={kind} onSelect={() => onStatus(kind)}>
      <span className="grid size-4 place-items-center">
        <span className={cn("size-2.5 rounded-full", STATUS[kind].dot)} />
      </span>
      {STATUS[kind].name}
    </MenuItem>
  ))
}

function StatusButton({ latest, onStatus, onRead }: { latest?: ProjectStatus; onStatus?: (kind: StatusKind) => void; onRead: () => void }) {
  if (!latest && !onStatus) return null
  const face = latest ? (
    <StatusTag kind={latest.kind} />
  ) : (
    <span className="flex items-center gap-1.5 text-ink-2">
      <span aria-hidden className="size-3 rounded-full border-[1.5px] border-current" />
      Set status
    </span>
  )
  const look = "ms-1.5 flex h-7 shrink-0 cursor-pointer items-center rounded-[6px] px-1 focus-ring hover:bg-(--hover) aria-expanded:bg-(--hover) max-md:h-10"
  if (!onStatus)
    return (
      <button type="button" className={look} onClick={onRead}>
        {face}
      </button>
    )
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={look} aria-label={latest ? `Status: ${STATUS[latest.kind].name}. Change it` : undefined}>
        {face}
      </DropdownMenuTrigger>
      <Menu className="w-56">
        {latest && (
          <>
            <MenuItem onSelect={onRead}>
              <MessageIcon play="none" />
              Read the latest update
            </MenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuLabel className="text-[12px] font-normal text-ink-2">New update</DropdownMenuLabel>
        <StatusItems onStatus={onStatus} />
      </Menu>
    </DropdownMenu>
  )
}

/* ---- The row of tools ---- */

const SORTS: Record<TimelineSort, string> = { none: "None", due: "Due date", name: "Name", person: "Assignee", priority: "Priority" }
const divider = <span aria-hidden className="mx-[9px] h-4 w-px shrink-0 bg-line max-md:mx-1.5" />

function Toolbar({
  view,
  settings,
  onSet,
  dw,
  onZoom,
  onZoomBy,
  onToday,
  onPage,
  undated,
  side,
  onSide,
  filterOpen,
  onFilterOpen,
  found,
  onCreate,
  onSection,
  onSave,
  changed,
  onReset,
}: {
  view: CharcoalTimelineView
  settings: TimelineSettings
  onSet: (values: Partial<TimelineSettings>) => void
  dw: number
  onZoom: (zoom: TimelineZoom) => void
  onZoomBy: (by: 1 | -1) => void
  onToday: () => void
  onPage: (by: 1 | -1) => void
  undated: number
  side: Side
  onSide: (side: Side) => void
  filterOpen: boolean
  onFilterOpen: (open: boolean) => void
  found: number
  onCreate?: (values: Values) => void
  onSection?: () => void
  onSave?: () => void
  changed: boolean
  onReset: () => void
}) {
  /* Add section runs when its menu has closed, or the menu takes the focus back from the new field. */
  const adding = React.useRef(false)
  const count = countFilter(settings.filter)
  const zoom = zoomOf(dw)
  const track = view === "timeline"
  const on = "bg-(--pick) text-(--pick-ink) hover:bg-(--pick) hover:text-(--pick-ink)"
  return (
    <div role="toolbar" aria-label="View" className="flex h-14 shrink-0 items-center overflow-x-auto border-b border-line pb-0.5 ps-6 pe-6 [scrollbar-width:none] max-md:ps-4 max-md:pe-4">
      {onCreate && (
        <div className="flex shrink-0">
          <button type="button" className={cn(lineButton, "w-[83px] rounded-e-none px-0 max-md:w-auto max-md:px-3")} onClick={() => onCreate({})}>
            <PlusIcon play="none" />
            Add task
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="Add something else" className={cn(lineButton, "-ms-px w-[22px] rounded-s-none px-0 max-md:w-9 max-md:px-0")}>
                <ChevronDownIcon play="none" />
              </button>
            </DropdownMenuTrigger>
            <Menu
              className="w-48"
              onCloseAutoFocus={(event) => {
                if (!adding.current) return
                adding.current = false
                event.preventDefault()
                onSection?.()
              }}
            >
              <MenuItem onSelect={() => onCreate({ milestone: true })}>
                <Gem className="size-4 text-ink-2" />
                Add milestone
              </MenuItem>
              {onSection && (
                <MenuItem onSelect={() => (adding.current = true)}>
                  <ListIcon play="none" />
                  Add section
                </MenuItem>
              )}
            </Menu>
          </DropdownMenu>
        </div>
      )}
      {track && (
        <div className="ms-4 flex shrink-0 items-center gap-0.5 max-md:ms-2">
          <button type="button" aria-label="Earlier" className={iconButton} onClick={() => onPage(-1)}>
            <ChevronLeftIcon play="none" className="rtl:-scale-x-100" />
          </button>
          <Tip label="Go to today" keys="T">
            <button type="button" className={quietButton} onClick={onToday}>
              Today
            </button>
          </Tip>
          <button type="button" aria-label="Later" className={iconButton} onClick={() => onPage(1)}>
            <ChevronRightIcon play="none" className="rtl:-scale-x-100" />
          </button>
        </div>
      )}
      <div className="ms-auto flex shrink-0 items-center ps-3">
        {track && (
          <>
            <button type="button" aria-expanded={side === "undated"} className={cn(quietButton, side === "undated" && on)} onClick={() => onSide("undated")}>
              No date ({undated})
            </button>
            {divider}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label={`Zoom: ${ZOOM[zoom].name}`} className={quietButton}>
                  {ZOOM[zoom].name}
                </button>
              </DropdownMenuTrigger>
              <Menu className="w-40">
                <DropdownMenuRadioGroup value={zoom} onValueChange={(value) => onZoom(value as TimelineZoom)}>
                  {[...ZOOMS].reverse().map((name) => (
                    <RadioItem key={name} value={name}>
                      {ZOOM[name].name}
                    </RadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </Menu>
            </DropdownMenu>
            <Tip label="Zoom out" keys="-">
              <button type="button" aria-label="Zoom out" aria-disabled={zoom === "quarters"} className={cn(iconButton, "aria-disabled:opacity-45")} onClick={() => onZoomBy(-1)}>
                <MinusIcon play="none" />
              </button>
            </Tip>
            <Tip label="Zoom in" keys="+">
              <button type="button" aria-label="Zoom in" aria-disabled={zoom === "days"} className={cn(iconButton, "aria-disabled:opacity-45")} onClick={() => onZoomBy(1)}>
                <PlusIcon play="none" />
              </button>
            </Tip>
            {divider}
          </>
        )}
        <Popover open={filterOpen} onOpenChange={onFilterOpen}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(quietButton, count > 0 && on)}>
              <FilterIcon play="none" />
              {count ? `Filters: ${count}` : "Filter"}
            </button>
          </PopoverTrigger>
          <FilterPanel filter={settings.filter} onFilter={(filter) => onSet({ filter })} found={found} onClose={() => onFilterOpen(false)} />
        </Popover>
        {count > 0 && (
          <button type="button" aria-label="Clear the filters" className={cn(iconButton, "ms-0.5 [&_svg]:size-3")} onClick={() => onSet({ filter: NO_FILTER })}>
            <XIcon play="none" />
          </button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className={cn(quietButton, "ms-3 max-md:ms-1", settings.sort !== "none" && on)}>
              <ArrowUpDownIcon play="none" />
              {settings.sort === "none" ? "Sort" : `Sort: ${SORTS[settings.sort]}`}
            </button>
          </DropdownMenuTrigger>
          <Menu align="end" className="w-52">
            <DropdownMenuRadioGroup value={settings.sort} onValueChange={(value) => onSet({ sort: value as TimelineSort })}>
              {(Object.keys(SORTS) as TimelineSort[]).map((name) => (
                <RadioItem key={name} value={name}>
                  {SORTS[name]}
                </RadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <p className="px-2 pt-1 pb-1.5 text-[12px] leading-4 text-ink-2">Sorted tasks stand in one list, without their sections.</p>
          </Menu>
        </DropdownMenu>
        {track && (
          <>
            {divider}
            <button type="button" aria-expanded={side === "options"} className={cn(quietButton, side === "options" && on)} onClick={() => onSide("options")}>
              <SlidersIcon play="none" />
              Options
            </button>
          </>
        )}
        {onSave && (
          <div className="ms-[10px] flex shrink-0">
            <button type="button" className={cn(lineButton, "w-[74px] rounded-e-none px-0 max-md:w-auto max-md:px-3")} onClick={onSave}>
              Save view
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="More for this view" className={cn(lineButton, "-ms-px w-[19px] rounded-s-none px-0 max-md:w-9 max-md:px-0")}>
                  <ChevronDownIcon play="none" />
                </button>
              </DropdownMenuTrigger>
              <Menu align="end" className="w-56">
                <MenuItem onSelect={onSave}>Save view</MenuItem>
                <MenuItem disabled={!changed} onSelect={onReset}>
                  Go back to the saved view
                </MenuItem>
              </Menu>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  )
}

function Chip({ on, onPress, children }: { on: boolean; onPress: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onPress} className={cn("inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-(--line-button) px-3 text-[12px] font-medium transition-colors duration-100 focus-ring hover:bg-(--sheet) max-md:h-10 max-md:text-[14px]", on && "border-(--focus) bg-(--pick) text-(--pick-ink) hover:bg-(--pick)")}>
      {on && <CheckIcon play="none" className="size-3" />}
      {children}
    </button>
  )
}

function Choice({ label, value, onValue, options }: { label: string; value: string; onValue: (value: string) => void; options: { value: string; name: string }[] }) {
  return (
    <div className="flex items-center gap-3 max-md:flex-col max-md:items-stretch max-md:gap-1">
      <span className="w-28 shrink-0 text-ink-2">{label}</span>
      <Select value={value || "any"} onValueChange={(next) => onValue(next === "any" ? "" : next)}>
        <SelectTrigger aria-label={label} className="h-9 flex-1 rounded-[6px] border-(--line-field) bg-field text-[14px] max-md:h-11 max-md:w-full max-md:flex-none">
          <SelectValue />
        </SelectTrigger>
        <SelectContent data-density="comfortable" className={cn(look, "border-0 text-[14px]")}>
          {options.map((one) => (
            <SelectItem key={one.value || "any"} value={one.value || "any"} className="text-[14px]">
              {one.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function FilterPanel({ filter, onFilter, found, onClose }: { filter: TimelineFilter; onFilter: (filter: TimelineFilter) => void; found: number; onClose: () => void }) {
  const { people, sections, me } = useKit()
  const set = (values: Partial<TimelineFilter>) => onFilter({ ...filter, ...values })
  return (
    <Pop align="end" className="w-[min(560px,calc(100vw-24px))] p-6 max-md:p-4" aria-label="Filters">
      <div className="flex h-7 items-center">
        <h2 className="flex-1 font-medium">Filters</h2>
        <button type="button" className={quietButton} disabled={!countFilter(filter)} onClick={() => onFilter(NO_FILTER)}>
          Clear
        </button>
      </div>
      <h3 className="mt-3 mb-2 text-[12px] text-ink-2">Quick filters</h3>
      <div className="flex flex-wrap gap-2">
        <Chip on={filter.done === "open"} onPress={() => set({ done: filter.done === "open" ? "all" : "open" })}>
          Not done
        </Chip>
        <Chip on={filter.done === "done"} onPress={() => set({ done: filter.done === "done" ? "all" : "done" })}>
          Done
        </Chip>
        {me && (
          <Chip on={filter.mine} onPress={() => set({ mine: !filter.mine })}>
            Only mine
          </Chip>
        )}
        <Chip on={filter.due === "this"} onPress={() => set({ due: filter.due === "this" ? "" : "this" })}>
          Due this week
        </Chip>
        <Chip on={filter.due === "next"} onPress={() => set({ due: filter.due === "next" ? "" : "next" })}>
          Due next week
        </Chip>
      </div>
      <h3 className="mt-5 mb-2 text-[12px] text-ink-2">Fields</h3>
      <div className="flex flex-col gap-2">
        <Choice label="Assignee" value={filter.person} onValue={(person) => set({ person })} options={[{ value: "", name: "Anyone" }, { value: "none", name: "Nobody" }, ...people.map((one) => ({ value: one.id, name: one.name }))]} />
        <Choice label="Priority" value={filter.priority} onValue={(priority) => set({ priority })} options={[{ value: "", name: "Any" }, ...(Object.keys(PRIORITY) as Priority[]).map((one) => ({ value: one, name: PRIORITY[one].name })), { value: "none", name: "Not set" }]} />
        <Choice label="Section" value={filter.section} onValue={(section) => set({ section })} options={[{ value: "", name: "Any" }, ...sections.map((one) => ({ value: one.id, name: one.title }))]} />
      </div>
      <div className="mt-5 flex items-center justify-between">
        <p role="status" className="text-[12px] text-ink-2">
          {found === 1 ? "1 task shows" : `${found} tasks show`}
        </p>
        <button type="button" className={mainButton} onClick={onClose}>
          Done
        </button>
      </div>
    </Pop>
  )
}

/** The pane for how the timeline is drawn, or for the columns of the list. */
function SettingsPane({ kind, settings, onSet, onClose, canEdit }: { kind: "options" | "fields"; settings: TimelineSettings; onSet: (values: Partial<TimelineSettings>) => void; onClose: () => void; canEdit: boolean }) {
  const row = "flex min-h-11 items-center gap-3"
  const radio = (label: string, note: string, on: boolean, pick: () => void) => (
    <label key={label} className="flex cursor-pointer items-start gap-2.5 rounded-[6px] px-2 py-2 hover:bg-(--hover)">
      <input type="radio" name="shift" checked={on} onChange={pick} className="mt-0.5 size-4 shrink-0 accent-(--brand) focus-ring" />
      <span className="min-w-0">
        {label}
        <span className="block text-[12px] leading-4 text-ink-2">{note}</span>
      </span>
    </label>
  )
  return (
    <Pane label={kind === "options" ? "Options" : "Customize"} className="w-[380px]">
      <div className="flex h-14 shrink-0 items-center border-b border-line ps-6 pe-3 max-md:ps-4">
        <h2 className="flex-1 text-[16px] font-medium">{kind === "options" ? "Options" : "Customize"}</h2>
        <button type="button" aria-label="Close" className={iconButton} onClick={onClose}>
          <CollapseIcon />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4 max-md:px-4">
        {kind === "options" ? (
          <>
            <Choice
              label="Colour bars by"
              value={settings.color}
              onValue={(color) => onSet({ color: color as TimelineColor })}
              options={[
                { value: "section", name: "Section" },
                { value: "priority", name: "Priority" },
                { value: "person", name: "Assignee" },
                { value: "none", name: "No colour" },
              ]}
            />
            <Legend color={settings.color} />
            <label className={cn(row, "mt-3 cursor-pointer")}>
              <span className="min-w-0 flex-1">
                Show the critical path
                <span className="block text-[12px] leading-4 text-ink-2">The chain of tasks that sets the last date</span>
              </span>
              <Switch checked={settings.critical} onCheckedChange={(critical) => onSet({ critical })} />
            </label>
          </>
        ) : (
          <>
            <fieldset>
              <legend className="mb-1 font-medium">Columns of the list</legend>
              {COLUMNS.map((column) => (
                <label key={column.id} className={cn(row, "min-h-10 cursor-pointer border-b border-(--line-soft) last:border-b-0")}>
                  <span className="flex-1">{column.name}</span>
                  <Switch checked={!settings.hidden.includes(column.id)} onCheckedChange={(on) => onSet({ hidden: on ? settings.hidden.filter((id) => id !== column.id) : [...settings.hidden, column.id] })} />
                </label>
              ))}
            </fieldset>
            {canEdit && (
              <fieldset className="mt-6">
                <legend className="mb-1 font-medium">When a task moves</legend>
                <div className="-mx-2">
                  {radio("Leave the others", "An arrow that cannot work out turns red", settings.shift === "none", () => onSet({ shift: "none" }))}
                  {radio("Move what would clash", "Tasks that wait for it move only as far as they must", settings.shift === "clash", () => onSet({ shift: "clash" }))}
                  {radio("Keep every gap", "Tasks that wait for it move by the same days", settings.shift === "keep", () => onSet({ shift: "keep" }))}
                </div>
              </fieldset>
            )}
          </>
        )}
      </div>
    </Pane>
  )
}

function Legend({ color }: { color: TimelineColor }) {
  const { people, sections } = useKit()
  const items: { name: string; paint: PaintName }[] =
    color === "priority" ? (Object.keys(PRIORITY) as Priority[]).map((one) => ({ name: PRIORITY[one].name, paint: PRIORITY[one].color })) : color === "person" ? people.map((one) => ({ name: one.name, paint: personPaint(one) })) : color === "section" ? sections.map((one, n) => ({ name: one.title, paint: one.color ?? PAINTS[(n * 3) % 11] })) : NONE
  if (!items.length) return null
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-ink-2">
      {items.map((one) => (
        <li key={one.name} className="flex items-center gap-1.5">
          <span aria-hidden className={cn("size-3 rounded-[3px] bg-(--paint)", PAINT[one.paint].set)} />
          {one.name}
        </li>
      ))}
    </ul>
  )
}

/** Every pane that slides in at the end side. */
function Pane({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <aside data-pane aria-label={label} className={cn("z-30 flex shrink-0 animate-in flex-col border-s border-line bg-surface duration-200 ease-[cubic-bezier(0.2,0.8,0.3,1)] slide-in-from-end-24 fade-in-0 motion-reduce:animate-none max-md:absolute max-md:inset-0 max-md:w-full max-md:border-s-0", className)}>
      {children}
    </aside>
  )
}

/* ------------------------------------------------------------------ */
/* The list                                                            */
/* ------------------------------------------------------------------ */

const COLUMNS = [
  { id: "person", name: "Assignee", width: 119 },
  { id: "due", name: "Due date", width: 119 },
  { id: "priority", name: "Priority", width: 119 },
  { id: "length", name: "Duration", width: 119 },
  { id: "after", name: "Waits for", width: 119 },
  { id: "members", name: "Followers", width: 105 },
]

type Spot = { y: number; sectionId: string; before: string | null }

function ListView({
  groups,
  sorted,
  hidden,
  picked,
  openId,
  unfolded,
  folded,
  keyOf,
  filtered,
  found,
  onClear,
}: {
  groups: Group[]
  sorted: boolean
  hidden: string[]
  picked: string[]
  openId: string | null
  unfolded: string[]
  folded: string[]
  keyOf: (id: string) => string
  filtered: boolean
  found: number
  onClear: () => void
}) {
  const { acts, can, person, byId, today } = useKit()
  /* The same list until a column is hidden, so opening a task draws two rows and not all of them. */
  const columns = React.useMemo(() => COLUMNS.filter((column) => !hidden.includes(column.id)), [hidden])
  const box = React.useRef<HTMLDivElement>(null)
  const [held, setHeld] = React.useState<{ id: string; spot: Spot | null } | null>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const stop = React.useRef<() => void>(() => {})
  const [roving, setRoving] = React.useState<string | null>(null)
  const chosen = React.useMemo(() => new Set(picked), [picked])
  const rows = groups.flatMap((group) => (folded.includes(group.id) ? [] : group.rows.flatMap((row) => [row.task.id, ...(unfolded.includes(row.task.id) ? row.kids.map((kid) => kid.id) : [])])))
  const tabId = roving && rows.includes(roving) ? roving : rows[0]
  React.useEffect(() => () => stop.current(), [])

  function grab(event: React.PointerEvent) {
    const id = (event.target as HTMLElement).closest<HTMLElement>("[data-hold]")?.dataset.hold
    const el = box.current
    if (!id || !el || event.button) return
    event.preventDefault()
    const top = () => el.getBoundingClientRect().top - el.scrollTop
    /* Every place it can go, worked out once. */
    const spots: Spot[] = []
    el.querySelectorAll<HTMLElement>("[data-group]").forEach((group) => {
      const own = [...group.querySelectorAll<HTMLElement>("[data-row][data-top]")]
      own.forEach((row) => spots.push({ y: row.getBoundingClientRect().top - top(), sectionId: group.dataset.group!, before: row.dataset.row! }))
      const end = [...group.querySelectorAll<HTMLElement>("[data-row], [data-head]")].at(-1)
      if (end) spots.push({ y: end.getBoundingClientRect().bottom - top(), sectionId: group.dataset.group!, before: null })
    })
    let spot: Spot | null = null
    let [px, py, frame, moved] = [event.clientX, event.clientY, 0, false]
    const follow = () => {
      if (ghost.current) ghost.current.style.translate = `${px + 12}px ${py + 10}px`
      const y = py - top()
      const next = spots.reduce((best, one) => (Math.abs(one.y - y) < Math.abs(best.y - y) ? one : best), spots[0])
      if (next === spot) return
      spot = next
      setHeld({ id, spot })
    }
    const creep = () => {
      const rect = el.getBoundingClientRect()
      const by = py < rect.top + 60 ? (py - rect.top - 60) / 5 : py > rect.bottom - 60 ? (py - rect.bottom + 60) / 5 : 0
      if (by) {
        el.scrollTop += by
        follow()
      }
      frame = requestAnimationFrame(creep)
    }
    const move = (e: PointerEvent) => {
      ;[px, py] = [e.clientX, e.clientY]
      if (!moved) {
        moved = true
        setHeld({ id, spot: null })
        frame = requestAnimationFrame(creep)
      }
      follow()
    }
    const end = (drop: boolean) => {
      stop.current()
      setHeld(null)
      if (drop && moved && spot && spot.before !== id) acts.current.move(id, { sectionId: spot.sectionId, before: spot.before })
    }
    const up = () => end(true)
    const cancel = () => end(false)
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      e.preventDefault()
      e.stopPropagation()
      end(false)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", key, true)
    stop.current = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
      window.removeEventListener("keydown", key, true)
    }
  }
  /** One place up or down, over the end of a section too. */
  function nudge(id: string, down: boolean) {
    const at = groups.findIndex((group) => group.rows.some((row) => row.task.id === id))
    if (at < 0 || sorted) return
    const own = groups[at].rows
    const n = own.findIndex((row) => row.task.id === id)
    if (down && n < own.length - 1) return acts.current.move(id, { sectionId: groups[at].id, before: own[n + 2]?.task.id ?? null })
    if (!down && n > 0) return acts.current.move(id, { sectionId: groups[at].id, before: own[n - 1].task.id })
    const next = groups[at + (down ? 1 : -1)]
    if (next) acts.current.move(id, { sectionId: next.id, before: down ? (next.rows[0]?.task.id ?? null) : null })
  }
  function keyOn(event: React.KeyboardEvent) {
    const el = event.target as HTMLElement
    const id = el.dataset.open
    if (!id || event.metaKey || event.ctrlKey) return
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    const parts = (event.key === "ArrowRight") !== unfolded.includes(id)
    if (event.altKey && step && can.move) {
      event.preventDefault()
      nudge(id, step > 0)
      return
    }
    if (step || event.key === "Home" || event.key === "End") {
      event.preventDefault()
      const to = event.key === "Home" ? rows[0] : event.key === "End" ? rows.at(-1) : rows[rows.indexOf(id) + step]
      if (!to) return
      setRoving(to)
      const next = box.current?.querySelector<HTMLElement>(`[data-open="${CSS.escape(to)}"]`)
      next?.focus()
      next?.closest("[data-row]")?.scrollIntoView({ block: "nearest" })
    } else if (event.key === " ") {
      event.preventDefault()
      acts.current.pick(id, "more")
    } else if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && parts) {
      event.preventDefault()
      acts.current.unfold(id)
    }
  }

  return (
    <div
      ref={box}
      onPointerDown={grab}
      onKeyDown={keyOn}
      onFocus={(event) => {
        const id = (event.target as HTMLElement).dataset.open
        if (id) setRoving(id)
      }}
      className={cn("@container relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pb-24 [scrollbar-color:var(--strong)_transparent] [scrollbar-width:thin]", held && "cursor-grabbing select-none")}
    >
      <div role="table" aria-label="Tasks" className="ps-6 max-md:ps-4">
        <div role="rowgroup" className="sticky top-0 z-10 bg-surface">
          <div role="row" className="flex h-[37px] items-stretch border-b border-line text-[12px] text-ink-2">
            <div role="columnheader" className="flex min-w-0 flex-1 items-center ps-1">
              Name
            </div>
            {columns.map((column) => (
              <div key={column.id} role="columnheader" style={{ width: column.width }} className="flex shrink-0 items-center border-s border-line ps-2 @max-[840px]:hidden">
                {column.name}
              </div>
            ))}
          </div>
        </div>
        {groups.map((group) => {
          const shut = folded.includes(group.id) && !sorted
          const days = group.rows.reduce((sum, { task }) => sum + (spanOf(task) && !task.milestone ? spanOf(task)!.e - spanOf(task)!.s + 1 : 0), 0)
          return (
            <div key={group.id} role="rowgroup" aria-label={group.title} data-group={group.id}>
              <div data-head role="row" className="flex h-14 items-center border-b border-line pt-1">
                <div role="cell" className="flex min-w-0 items-center">
                  {sorted ? <h2 className="ps-3 text-[16px] leading-6 font-medium">{group.title}</h2> : <ListHead group={group} folded={shut} />}
                </div>
              </div>
              {!shut &&
                group.rows.map(({ task, kids }) => (
                  <React.Fragment key={keyOf(task.id)}>
                    <TaskRow task={task} columns={columns} parts={kids.length} unfolded={unfolded.includes(task.id)} picked={chosen.has(task.id)} open={openId === task.id} held={held?.id === task.id} canHold={can.move && !sorted} tabbable={tabId === task.id} person={person(task.assigneeId)} clash={!!clashOf(task, byId)} today={today} />
                    {unfolded.includes(task.id) && kids.map((kid) => <TaskRow key={keyOf(kid.id)} task={kid} columns={columns} parts={0} unfolded={false} picked={chosen.has(kid.id)} open={openId === kid.id} held={false} canHold={false} tabbable={tabId === kid.id} person={person(kid.assigneeId)} clash={!!clashOf(kid, byId)} today={today} child />)}
                  </React.Fragment>
                ))}
              {!shut && !sorted && !filtered && can.create && <AddRow sectionId={group.id} days={columns.some((column) => column.id === "length") ? days : 0} columns={columns} />}
            </div>
          )
        })}
      </div>
      {filtered && !found && (
        <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
          <h2 className="text-[16px] font-medium">No task matches</h2>
          <p className="text-ink-2">Take a filter away to see more of the project.</p>
          <button type="button" className={cn(lineButton, bigButton, "mt-2")} onClick={onClear}>
            Clear the filter
          </button>
        </div>
      )}
      {!sorted && !filtered && can.addSection && <AddSection first={!groups.length} />}
      {held?.spot && <div aria-hidden className="pointer-events-none absolute start-6 end-0 z-10 h-0.5 -translate-y-px bg-(--focus) before:absolute before:-start-1 before:-top-[3px] before:size-2 before:rounded-full before:bg-(--focus)" style={{ top: held.spot.y }} />}
      {held && (
        <div ref={ghost} aria-hidden className="pointer-events-none fixed inset-0 z-50 h-fit w-fit max-w-72 truncate rounded-[4px] bg-surface px-3 py-2 shadow-(--elev-pop)" style={{ translate: "-999px -999px" }}>
          {byId.get(held.id)?.name}
        </div>
      )}
    </div>
  )
}

function ListHead({ group, folded }: { group: Group; folded: boolean }) {
  const { acts, can } = useKit()
  const [naming, setNaming] = React.useState(false)
  if (naming)
    return (
      <NameInput
        label="Name of the section"
        value={group.title}
        className={cn(field, "ms-6 h-8 w-64 text-[16px] font-medium")}
        onClose={(title) => {
          setNaming(false)
          if (title && title !== group.title) acts.current.patchSection(group.id, { title })
        }}
      />
    )
  return (
    <div className="group/section flex min-w-0 items-center ps-1.5">
      <button type="button" aria-expanded={!folded} onClick={() => acts.current.fold(group.id)} className="flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-[6px] ps-1 pe-1.5 focus-ring">
        <Caret className={cn("size-3 shrink-0 text-ink-2 transition-transform duration-150 motion-reduce:transition-none", folded && "-rotate-90 rtl:rotate-90")} />
        <h2 className="truncate ps-0.5 text-[16px] leading-6 font-medium">{group.title}</h2>
        {folded && <span className="text-[12px] text-ink-2 tabular-nums">{group.rows.length}</span>}
      </button>
      {(can.editSection || can.dropSection) && <SectionMenu lane={{ id: group.id, title: group.title, count: group.rows.length, section: group.section }} onRename={() => setNaming(true)} className="opacity-0 group-hover/section:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100" />}
    </div>
  )
}

type RowProps = { task: TimelineTask; columns: typeof COLUMNS; parts: number; unfolded: boolean; picked: boolean; open: boolean; held: boolean; canHold: boolean; tabbable: boolean; child?: boolean; person?: TimelinePerson; clash: boolean; today: number | null }

const TaskRow = React.memo(function TaskRow({ task, columns, parts, unfolded, picked, open, held, canHold, tabbable, child, person, clash, today }: RowProps) {
  const { acts, can, byId, person: personOf } = useKit()
  const [naming, setNaming] = React.useState(false)
  const span = spanOf(task)
  const talk = task.notes?.filter((note) => !note.event).length ?? 0
  const late = isLate(task, today)
  const soon = !!span && !task.done && today !== null && (span.e === today || span.e === today + 1)
  const due = <span className={cn("truncate text-[12px]", late ? "text-danger-ink" : soon ? "text-ok-ink" : "text-ink-2")}>{span && (span.s === span.e ? sayDay(span.e, today, true) : sayRange(span, today))}</span>
  const cell: Record<string, React.ReactNode> = {
    person: (
      <PersonPicker value={task.assigneeId} onPick={(id) => acts.current.patch(task.id, { assigneeId: id }, "Change assignee", id ? `gave this task to ${personOf(id)?.name}` : "took the assignee off")}>
        <button type="button" disabled={!can.edit} aria-label={person ? `Assignee: ${person.name}` : "Pick an assignee"} className="flex h-full w-full cursor-pointer items-center gap-1 truncate ps-2 pe-1 text-start text-[12px] focus-ring-inset hover:bg-(--hover) disabled:pointer-events-none">
          {person ? (
            <>
              <Face person={person} faded={task.done} />
              <span className={cn("truncate", task.done && "text-ink-2")}>{person.name}</span>
            </>
          ) : (
            <span className={cn(dashed, "size-6 opacity-0 group-focus-within/row:opacity-100 group-hover/row:opacity-100")}>
              <UserIcon play="none" className="size-3" />
            </span>
          )}
        </button>
      </PersonPicker>
    ),
    due: (
      <DatePicker start={task.start} due={task.due} single={task.milestone} onPick={(days) => acts.current.dates([{ id: task.id, ...days }])}>
        <button type="button" disabled={!can.edit} aria-label={span ? `Dates: ${sayRange(span, today)}` : "Pick a date"} className="flex h-full w-full cursor-pointer items-center ps-2 pe-1 text-start focus-ring-inset hover:bg-(--hover) disabled:pointer-events-none">
          {span ? (
            due
          ) : (
            <span className={cn(dashed, "size-6")}>
              <CalendarIcon play="none" className="size-3" />
            </span>
          )}
        </button>
      </DatePicker>
    ),
    priority: (
      <PriorityPicker value={task.priority} onPick={(priority) => acts.current.patch(task.id, { priority }, "Change priority", priority ? `set the priority to ${PRIORITY[priority].name}` : "took the priority off")}>
        <button type="button" disabled={!can.edit} aria-label={task.priority ? `Priority: ${PRIORITY[task.priority].name}` : "Pick a priority"} className="flex h-full w-full cursor-pointer items-center ps-3 pe-1 focus-ring-inset hover:bg-(--hover) disabled:pointer-events-none">
          {task.priority && <PriorityTag value={task.priority} />}
        </button>
      </PriorityPicker>
    ),
    length: <span className="flex h-full items-center justify-end pe-2 text-[12px] text-ink-2 tabular-nums">{span && !task.milestone && sayLength(span)}</span>,
    after: (
      <span className={cn("flex h-full items-center gap-1 px-2 text-[12px] text-ink-2", clash && "text-danger-ink")}>
        {clash && <TriangleAlertIcon play="none" className="size-3 shrink-0" />}
        <span className="truncate">{(task.after ?? []).flatMap((id) => byId.get(id)?.name ?? []).join(", ")}</span>
      </span>
    ),
    members: (
      <span className="flex h-full items-center ps-3">
        {(task.memberIds ?? []).slice(0, 3).flatMap((id) => {
          const one = personOf(id)
          return one ? <Face key={id} person={one} className="-ms-1 ring-2 ring-surface first:ms-0" faded={task.done} /> : []
        })}
        {(task.memberIds?.length ?? 0) > 3 && <span className="ps-1 text-[12px] text-ink-2">+{task.memberIds!.length - 3}</span>}
      </span>
    ),
  }
  return (
    <div
      role="row"
      data-row={task.id}
      data-top={child ? undefined : ""}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button, a, input, [role=dialog], [role=menu]")) return
        if (event.metaKey || event.ctrlKey || event.shiftKey) acts.current.pick(task.id, "more")
        else acts.current.open(task.id)
      }}
      className={cn("group/row relative isolate flex h-9 cursor-pointer items-stretch border-b border-line max-md:h-12", "before:absolute before:-start-6 before:end-0 before:inset-y-0 before:-z-1", picked || open ? "before:bg-(--pick)" : "hover:before:bg-(--fill)", held && "opacity-40")}
    >
      <div role="cell" className={cn("relative flex min-w-0 flex-1 items-center", child && "ps-[30px]")}>
        {canHold && (
          <span data-hold={task.id} aria-hidden className="absolute -start-[18px] inset-y-0 grid w-4 cursor-grab place-items-center text-ink-3 opacity-0 group-hover/row:opacity-100 pointer-coarse:hidden">
            <GripVerticalIcon play="none" className="size-3.5" />
          </span>
        )}
        <span className="grid h-full w-[26px] shrink-0 place-items-center ps-1.5 max-md:w-6 max-md:ps-0">
          {parts > 0 && (
            <button type="button" tabIndex={-1} aria-label={unfolded ? `Fold ${task.name}` : `Unfold ${task.name}`} onClick={() => acts.current.unfold(task.id)} className="grid size-6 cursor-pointer place-items-center rounded-[4px] text-ink-2 hover:text-ink">
              <Caret className={cn("size-3 transition-transform duration-150 motion-reduce:transition-none", !unfolded && "-rotate-90 rtl:rotate-90")} />
            </button>
          )}
        </span>
        <button type="button" tabIndex={-1} disabled={!can.edit} aria-label={task.done ? `Mark ${task.name} as not done` : `Mark ${task.name} as done`} onClick={() => acts.current.done([task.id])} className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full disabled:cursor-default max-md:size-10">
          {task.milestone ? <Gem done={task.done} className="size-[17px]" /> : <Tick done={task.done} />}
        </button>
        {naming ? (
          <NameInput
            label="Name of the task"
            value={task.name}
            className={cn(bare, "ms-0 h-7 flex-1 px-[5px]")}
            onClose={(name) => {
              setNaming(false)
              if (name && name !== task.name) acts.current.patch(task.id, { name }, "Rename task", "changed the name")
            }}
          />
        ) : (
          <button
            type="button"
            data-open={task.id}
            tabIndex={tabbable ? 0 : -1}
            onClick={(event) => (event.metaKey || event.ctrlKey || event.shiftKey ? acts.current.pick(task.id, "more") : acts.current.open(task.id, event.detail === 0))}
            aria-pressed={picked}
            onDoubleClick={() => can.edit && setNaming(true)}
            onKeyDown={(event) => {
              if (event.key !== "F2" || !can.edit) return
              event.preventDefault()
              setNaming(true)
            }}
            className={cn("ms-[5px] min-w-0 cursor-pointer truncate rounded-[2px] text-start focus-ring max-md:line-clamp-2 max-md:leading-[18px] max-md:whitespace-normal", task.milestone && "font-semibold", task.done && "text-ink-2")}
          >
            {task.name}
          </button>
        )}
        {!naming && (
          <span className="flex shrink-0 items-center gap-2.5 ps-3 text-[12px] text-ink-2">
            {!!task.likes?.length && (
              <span className="flex items-center gap-1 text-(--pick-ink) max-md:hidden">
                {task.likes.length}
                <ThumbsUpIcon play="none" className="size-3.5" />
                <span className="sr-only">likes</span>
              </span>
            )}
            {talk > 0 && (
              <span className="flex items-center gap-1 max-md:hidden">
                {talk}
                <MessageIcon play="none" className="size-3.5" />
                <span className="sr-only">comments</span>
              </span>
            )}
            {parts > 0 && <Count n={parts} />}
          </span>
        )}
        {!naming && can.edit && (
          <button type="button" tabIndex={-1} aria-label={`Rename ${task.name}`} onClick={() => setNaming(true)} className="ms-1.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-[4px] text-ink-2 opacity-0 group-hover/row:opacity-100 hover:bg-(--hover) hover:text-ink pointer-coarse:hidden">
            <PencilIcon play="none" className="size-3.5" />
          </button>
        )}
      </div>
      {columns.map((column) => (
        <div key={column.id} role="cell" style={{ width: column.width }} className="shrink-0 border-s border-line @max-[840px]:hidden">
          {cell[column.id]}
        </div>
      ))}
      <div className="hidden shrink-0 items-center gap-2 ps-3 pe-3 @max-[840px]:flex">
        {clash && <TriangleAlertIcon play="none" className="size-3.5 text-danger-ink" aria-label="Starts too early" />}
        {due}
        {person ? <Face person={person} faded={task.done} /> : <span className={cn(dashed, "size-6")}><UserIcon play="none" className="size-3" /></span>}
      </div>
    </div>
  )
})

function AddRow({ sectionId, days, columns }: { sectionId: string; days: number; columns: typeof COLUMNS }) {
  const { acts } = useKit()
  const [open, setOpen] = React.useState(false)
  const at = columns.findIndex((column) => column.id === "length")
  return (
    <div role="row" className="flex h-9 items-center max-md:h-12">
      <div role="cell" className="flex min-w-0 flex-1 items-center">
        {open ? (
          <NameInput
            label="Name of the new task"
            placeholder="Write a name and press Enter"
            more
            className={cn(bare, "ms-[51px] h-7 flex-1 px-[5px] max-md:ms-[59px]")}
            onClose={(name, again) => {
              if (name) acts.current.create({ name, sectionId })
              if (!again) setOpen(false)
            }}
          />
        ) : (
          <button type="button" onClick={() => setOpen(true)} className="ms-[51px] h-7 cursor-pointer rounded-[4px] px-[5px] text-ink-2 focus-ring hover:text-ink max-md:ms-[59px] max-md:h-10">
            Add task...
          </button>
        )}
      </div>
      {days > 0 && !open && (
        <div role="cell" className="flex shrink-0 items-center text-[12px] @max-[840px]:hidden" style={{ width: columns.slice(at).reduce((sum, column) => sum + column.width, 0) }}>
          <span className="flex justify-between ps-4 pe-2" style={{ width: columns[at].width }}>
            <span className="text-ink-2">Sum</span>
            <span className="font-medium tabular-nums">{days === 1 ? "1 day" : `${days} days`}</span>
          </span>
        </div>
      )}
    </div>
  )
}

function AddSection({ first }: { first: boolean }) {
  const { acts } = useKit()
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex h-14 items-center ps-[30px] max-md:ps-5">
      {open ? (
        <NameInput
          label="Name of the section"
          placeholder={first ? "The first section, such as To do" : "Name the section"}
          className={cn(field, "h-9 w-72 text-[16px]")}
          onClose={(title) => {
            setOpen(false)
            if (title) acts.current.addSection(title)
          }}
        />
      ) : (
        <button type="button" data-add-section onClick={() => setOpen(true)} className="flex h-9 cursor-pointer items-center gap-2 rounded-[6px] ps-1.5 pe-3 text-[16px] font-medium text-ink-2 focus-ring hover:bg-(--hover) hover:text-ink">
          <PlusIcon play="none" className="size-4" />
          Add section
        </button>
      )}
    </div>
  )
}

/** What stands over the foot of the page while something is going on. */
function Floating({ children }: { children: React.ReactNode }) {
  return <div className="absolute inset-x-0 bottom-14 z-30 mx-auto flex h-11 w-fit max-w-[calc(100%-32px)] animate-in items-center gap-2 rounded-[8px] bg-ink ps-4 pe-2 text-[13px] text-page shadow-(--elev-pop) duration-150 slide-in-from-bottom-3 fade-in-0 motion-reduce:animate-none">{children}</div>
}

function PickedBar({ ids, onClear }: { ids: string[]; onClear: () => void }) {
  const { acts, can, byId } = useKit()
  const done = ids.every((id) => byId.get(id)?.done)
  const press = cn(quietButton, "text-page hover:bg-page/15 hover:text-page focus-visible:outline-page aria-expanded:bg-page/15")
  return (
    <Floating>
      <span className="pe-2 font-medium whitespace-nowrap">{ids.length} tasks picked</span>
      {can.edit && (
        <>
          <button type="button" className={press} onClick={() => acts.current.done(ids)}>
            <CheckIcon play="none" />
            <span className="max-md:sr-only">{done ? "Mark not done" : "Mark done"}</span>
          </button>
          <PersonPicker onPick={(id) => acts.current.patchAll(ids.map((one) => ({ id: one, values: { assigneeId: id } })), "Change assignee", "changed the assignee")}>
            <button type="button" className={press}>
              <UserIcon play="none" />
              <span className="max-md:sr-only">Assign</span>
            </button>
          </PersonPicker>
        </>
      )}
      {can.remove && (
        <button type="button" className={press} onClick={() => acts.current.remove(ids)}>
          <TrashIcon play="none" />
          <span className="max-md:sr-only">Delete</span>
        </button>
      )}
      <button type="button" aria-label="Clear the selection" className={cn(iconButton, "text-page hover:bg-page/15 hover:text-page focus-visible:outline-page")} onClick={onClear}>
        <XIcon play="none" />
      </button>
    </Floating>
  )
}

/* ------------------------------------------------------------------ */
/* The task pane                                                       */
/* ------------------------------------------------------------------ */

function TaskPane({ task, wide, onWide, onClose, projectName, projectColor }: { task: TimelineTask; wide: boolean; onWide: () => void; onClose: () => void; projectName?: string; projectColor?: PaintName }) {
  const { acts, can, person, me, today, byId, kids, sections } = useKit()
  const [scrolled, setScrolled] = React.useState(false)
  const [adding, setAdding] = React.useState(false)
  const parent = task.parentId ? byId.get(task.parentId) : undefined
  const parts = kids.get(task.id) ?? NONE
  const span = spanOf(task)
  const self = person(task.assigneeId)
  const waits = (task.after ?? []).flatMap((id) => byId.get(id) ?? [])
  const blocks = [...byId.values()].filter((one) => one.after?.includes(task.id))
  const liked = !!me && !!task.likes?.includes(me)
  const patch = (values: Values, name: string, event?: string) => acts.current.patch(task.id, values, name, event)
  const label = "w-[137px] shrink-0 text-[12px] text-ink-2 max-md:w-28"
  const line = "flex min-h-10 items-center"
  const value = "-ms-1 flex min-h-8 min-w-0 cursor-pointer items-center gap-2 rounded-[6px] px-1 text-start focus-ring hover:bg-(--hover) disabled:pointer-events-none max-md:min-h-10"

  async function copyLink() {
    const result = await attempt(() => navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?task=${encodeURIComponent(task.id)}`), "The browser did not allow it.")
    if (result.ok) toast("Link copied", { position: "bottom-left" })
    else toast.error("The link was not copied", { description: result.message, position: "bottom-left" })
  }

  return (
    <Pane label={`Task: ${task.name}`} className={cn("w-[min(701px,56%)]", wide && "absolute inset-0 w-auto border-s-0")}>
      <div className="flex h-[57px] shrink-0 items-center gap-2 border-b border-line ps-6 pe-[23px] max-md:ps-3 max-md:pe-2 max-[359px]:gap-0 max-[359px]:pe-0.5">
        {scrolled ? (
          <div className="flex min-w-0 animate-in items-center gap-2 duration-100 fade-in-0">
            <button type="button" disabled={!can.edit} aria-label={task.done ? "Mark as not done" : "Mark as done"} onClick={() => acts.current.done([task.id])} className="cursor-pointer rounded-full focus-ring">
              {task.milestone ? <Gem done={task.done} className="size-[18px]" /> : <Tick done={task.done} />}
            </button>
            <p className="truncate text-[16px] leading-6 font-medium">{task.name}</p>
          </div>
        ) : (
          can.edit && (
            <button type="button" aria-pressed={!!task.done} onClick={() => acts.current.done([task.id])} className={cn(lineButton, "gap-1.5 ps-2.5 pe-2.5", task.done && "border-ok bg-ok-soft text-ok-ink hover:bg-ok-soft", !task.done && "hover:border-ok hover:bg-ok-soft hover:text-ok-ink")}>
              <CheckIcon play="none" />
              {task.done ? "Completed" : "Mark complete"}
            </button>
          )
        )}
        <div className="ms-auto flex shrink-0 items-center gap-2 max-md:gap-0">
          {me && can.edit && (
            <Tip label={liked ? "Take your like back" : "Like"}>
              <button type="button" aria-pressed={liked} aria-label={`Like, ${task.likes?.length ?? 0} so far`} onClick={() => patch({ likes: liked ? task.likes?.filter((id) => id !== me) : [...(task.likes ?? []), me] }, liked ? "Take a like back" : "Like")} className={cn(iconButton, "flex w-auto min-w-7 items-center justify-center gap-1 px-1 text-[12px] max-md:min-w-10", liked && "text-(--pick-ink) hover:text-(--pick-ink)")}>
                {!!task.likes?.length && task.likes.length}
                <ThumbsUpIcon play="none" />
              </button>
            </Tip>
          )}
          {!parent && can.create && (
            <Tip label="Add a subtask">
              <button type="button" aria-label="Add a subtask" className={cn(iconButton, "max-md:hidden")} onClick={() => setAdding(true)}>
                <PartsIcon />
              </button>
            </Tip>
          )}
          <Tip label="Copy the link">
            <button type="button" aria-label="Copy the link" className={iconButton} onClick={() => void copyLink()}>
              <LinkIcon play="none" />
            </button>
          </Tip>
          <Tip label={wide ? "Make it smaller" : "Full width"}>
            <button type="button" aria-pressed={wide} aria-label="Full width" className={cn(iconButton, "max-md:hidden")} onClick={onWide}>
              <ExpandIcon play="none" />
            </button>
          </Tip>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="More for this task" className={iconButton}>
                <MoreIcon play="none" />
              </button>
            </DropdownMenuTrigger>
            <Menu align="end" className="w-56">
              <TaskItems task={task} Item={DropdownMenuItem} Separator={DropdownMenuSeparator} inPane />
            </Menu>
          </DropdownMenu>
          <Tip label="Close" keys="Esc">
            <button type="button" aria-label="Close the task" className={iconButton} onClick={onClose}>
              <CollapseIcon className="max-md:hidden" />
              <XIcon play="none" className="md:hidden" />
            </button>
          </Tip>
        </div>
      </div>
      <div onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 60)} className="@container flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain [scrollbar-color:var(--strong)_transparent] [scrollbar-width:thin]">
        <div className={cn("flex flex-col px-6 pt-4 pb-8 max-md:px-4", wide && "mx-auto w-full max-w-[900px]")}>
          {parent && (
            <button type="button" onClick={() => acts.current.open(parent.id)} className="mb-1 flex w-fit max-w-full cursor-pointer items-center gap-1 rounded-[4px] text-[12px] text-(--pick-ink) focus-ring hover:underline">
              <span className="truncate">{parent.name}</span>
              <ChevronRightIcon play="none" className="size-3 shrink-0 rtl:-scale-x-100" />
            </button>
          )}
          <Growing
            label="Name of the task"
            value={task.name}
            readOnly={!can.edit}
            single
            onSave={(name) => name && patch({ name }, "Rename task", "changed the name")}
            className={cn("-mx-2 mb-2 w-[calc(100%+16px)] px-2 py-1 text-[24px] leading-8 font-medium max-md:text-[22px]", task.done && "text-ink-2")}
          />
          <div className={line}>
            <span className={label}>Assignee</span>
            <PersonPicker value={task.assigneeId} onPick={(id) => patch({ assigneeId: id }, "Change assignee", id ? `gave this task to ${person(id)?.name}` : "took the assignee off")}>
              <button type="button" disabled={!can.edit} className={value} aria-label={self ? `Assignee: ${self.name}` : "Pick an assignee"}>
                {self ? <Face person={self} size={28} /> : <span className={cn(dashed, "size-7")}><UserIcon play="none" className="size-3.5" /></span>}
                <span className={cn("truncate", !self && "text-ink-2")}>{self?.name ?? "Nobody"}</span>
              </button>
            </PersonPicker>
          </div>
          <div className={line}>
            <span className={label}>Due date</span>
            <DatePicker start={task.start} due={task.due} single={task.milestone} onPick={(days) => acts.current.dates([{ id: task.id, ...days }])}>
              <button type="button" disabled={!can.edit} className={value}>
                <span className={cn(dashed, "size-7", span && "border-solid", isLate(task, today) && "border-danger text-danger-ink")}>
                  <CalendarIcon play="none" className="size-3.5" />
                </span>
                <span className={cn(!span && "text-ink-2", isLate(task, today) && "text-danger-ink")}>{span ? sayRange(span, today) : "No date"}</span>
                {span && !task.milestone && <span className="text-[12px] text-ink-2">{sayLength(span)}</span>}
              </button>
            </DatePicker>
          </div>
          {!parent && (
            <div className={line}>
              <span className={label}>Section</span>
              <div className="-ms-1 flex min-w-0 items-center gap-2 px-1">
                <Swatch color={projectColor} />
                <span className="truncate max-md:hidden">{projectName}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button type="button" disabled={!can.move} className={cn(quietButton, "text-[14px] font-normal")}>
                      {sections.find((one) => one.id === task.sectionId)?.title ?? "No section"}
                      <ChevronDownIcon play="none" />
                    </button>
                  </DropdownMenuTrigger>
                  <Menu className="w-52">
                    <DropdownMenuRadioGroup value={task.sectionId} onValueChange={(sectionId) => acts.current.move(task.id, { sectionId, before: null })}>
                      {sections.map((one) => (
                        <RadioItem key={one.id} value={one.id}>
                          {one.title}
                        </RadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </Menu>
                </DropdownMenu>
              </div>
            </div>
          )}
          <div className="flex min-h-10 items-start py-1 @max-[520px]:flex-col">
            <span className={cn(label, "leading-8")}>Dependencies</span>
            <div className="-ms-1 flex min-w-0 flex-1 flex-col @max-[520px]:w-[calc(100%+4px)] @max-[520px]:flex-none">
              {waits.map((one) => (
                <LinkRow key={one.id} word="Waits for" task={one} clash={clashOf(task, byId, one.id)} onOpen={() => acts.current.open(one.id)} onRemove={can.edit ? () => acts.current.unlink(one.id, task.id) : undefined} />
              ))}
              {blocks.map((one) => (
                <LinkRow key={one.id} word="Holds up" task={one} clash={clashOf(one, byId, task.id)} onOpen={() => acts.current.open(one.id)} onRemove={can.edit ? () => acts.current.unlink(task.id, one.id) : undefined} />
              ))}
              {can.edit ? (
                <TaskPicker without={[task.id, ...waits.map((one) => one.id), ...blocks.map((one) => one.id), ...parts.map((one) => one.id)]} onPick={(id, kind) => (kind === "waits" ? acts.current.link(id, task.id) : acts.current.link(task.id, id))}>
                  <button type="button" className={cn(value, "ms-0 w-fit text-ink-2 hover:text-ink")}>
                    Add dependencies
                  </button>
                </TaskPicker>
              ) : (
                !waits.length && !blocks.length && <span className="px-1 leading-8 text-ink-2">None</span>
              )}
            </div>
          </div>
          <div className="flex items-start pt-2">
            <span className={cn(label, "leading-[38px]")}>Fields</span>
            <div className="min-w-0 max-w-[500px] flex-1 overflow-hidden rounded-[6px] border border-line md:-ms-[9px]">
              <div className="flex h-[38px] items-stretch border-b border-line max-md:h-11">
                <span className="flex w-[200px] items-center border-e border-line ps-3 text-ink-2 max-md:w-28">Priority</span>
                <PriorityPicker value={task.priority} onPick={(priority) => patch({ priority }, "Change priority", priority ? `set the priority to ${PRIORITY[priority].name}` : "took the priority off")}>
                  <button type="button" disabled={!can.edit} aria-label={task.priority ? `Priority: ${PRIORITY[task.priority].name}` : "Pick a priority"} className="flex flex-1 cursor-pointer items-center px-3 focus-ring-inset hover:bg-(--hover) disabled:pointer-events-none">
                    {task.priority ? <PriorityTag value={task.priority} /> : <span className="text-ink-2">Not set</span>}
                  </button>
                </PriorityPicker>
              </div>
              <label className={cn("flex h-[38px] items-stretch max-md:h-11", can.edit && !parent && "cursor-pointer")}>
                <span className="flex w-[200px] items-center border-e border-line ps-3 text-ink-2 max-md:w-28">Milestone</span>
                <span className="flex flex-1 items-center px-3">
                  <Switch checked={!!task.milestone} disabled={!can.edit || !!parent} aria-label="Milestone" onCheckedChange={(milestone) => patch({ milestone, ...(milestone && task.start && { start: undefined }) }, milestone ? "Make it a milestone" : "Make it a task", milestone ? "made this a milestone" : "made this a task again")} />
                </span>
              </label>
            </div>
          </div>
          <h3 className="mt-6 mb-1 text-[12px]">Description</h3>
          <Growing label="Description" value={task.description ?? ""} readOnly={!can.edit} placeholder={can.edit ? "What does done look like?" : "Nothing written yet"} onSave={(description) => patch({ description }, "Change description", "changed the description")} className="-mx-2 min-h-[66px] w-[calc(100%+16px)] px-2 py-1.5 leading-[22px]" />
          {!parent && (
            <>
              <h3 className="mt-6 mb-2 flex items-center gap-2 text-[12px]">
                Subtasks
                {parts.length > 0 && (
                  <span className="text-ink-2 tabular-nums">
                    {parts.filter((one) => one.done).length} of {parts.length}
                  </span>
                )}
              </h3>
              {parts.length > 0 && (
                <ul className="-mx-1 border-t border-line">
                  {parts.map((one) => (
                    <li key={one.id} className="flex h-9 items-center gap-1.5 border-b border-line ps-1 pe-2 hover:bg-(--fill) max-md:h-12">
                      <button type="button" disabled={!can.edit} aria-label={one.done ? `Mark ${one.name} as not done` : `Mark ${one.name} as done`} onClick={() => acts.current.done([one.id])} className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full focus-ring max-md:size-10">
                        <Tick done={one.done} />
                      </button>
                      <button type="button" onClick={() => acts.current.open(one.id)} className={cn("min-w-0 flex-1 cursor-pointer truncate rounded-[2px] text-start focus-ring", one.done && "text-ink-2")}>
                        {one.name}
                      </button>
                      <DatePicker start={one.start} due={one.due} onPick={(days) => acts.current.dates([{ id: one.id, ...days }])}>
                        <button type="button" disabled={!can.edit} aria-label={spanOf(one) ? `Dates: ${sayRange(spanOf(one)!, today)}` : `Pick a date for ${one.name}`} className={cn(quietButton, "font-normal", isLate(one, today) && "text-danger-ink")}>
                          {spanOf(one) ? sayRange(spanOf(one)!, today) : <CalendarIcon play="none" className="size-3.5!" />}
                        </button>
                      </DatePicker>
                      <PersonPicker value={one.assigneeId} onPick={(id) => acts.current.patch(one.id, { assigneeId: id }, "Change assignee", id ? `gave this task to ${person(id)?.name}` : "took the assignee off")}>
                        <button type="button" disabled={!can.edit} aria-label={person(one.assigneeId) ? `Assignee: ${person(one.assigneeId)?.name}` : `Pick an assignee for ${one.name}`} className="cursor-pointer rounded-full focus-ring">
                          {person(one.assigneeId) ? <Face person={person(one.assigneeId)!} /> : <span className={cn(dashed, "size-6")}><UserIcon play="none" className="size-3" /></span>}
                        </button>
                      </PersonPicker>
                    </li>
                  ))}
                </ul>
              )}
              {can.create &&
                (adding ? (
                  <NameInput
                    label="Name of the subtask"
                    placeholder="Write a name and press Enter"
                    more
                    className={cn(field, "mt-2 h-9")}
                    onClose={(name, again) => {
                      if (name) acts.current.create({ name, parentId: task.id, sectionId: task.sectionId })
                      if (!again) setAdding(false)
                    }}
                  />
                ) : (
                  <button type="button" className={cn(lineButton, "mt-2 w-fit px-2.5")} onClick={() => setAdding(true)}>
                    <PlusIcon play="none" />
                    Add subtask
                  </button>
                ))}
            </>
          )}
        </div>
        <Talk task={task} wide={wide} />
      </div>
      {me && can.edit && <Reply task={task} wide={wide} />}
    </Pane>
  )
}

function LinkRow({ word, task, clash, onOpen, onRemove }: { word: string; task: TimelineTask; clash: boolean; onOpen: () => void; onRemove?: () => void }) {
  const { today } = useKit()
  const span = spanOf(task)
  return (
    <div className="group/link relative flex min-h-8 items-center gap-2 rounded-[6px] ps-1 hover:bg-(--fill) @max-[520px]:flex-wrap @max-[520px]:gap-x-2 @max-[520px]:gap-y-0 @max-[520px]:py-1.5 @max-[520px]:pe-11">
      <span className={cn("w-[62px] shrink-0 text-[12px]", clash ? "text-danger-ink" : "text-ink-2")}>{word}</span>
      <button type="button" onClick={onOpen} className={cn("min-w-0 cursor-pointer truncate rounded-[2px] text-start focus-ring hover:underline @max-[520px]:min-h-7 @max-[520px]:flex-1", task.done && "text-ink-2 line-through")}>
        {task.name}
      </button>
      <span className={cn("shrink-0 text-[12px] text-ink-2 @max-[520px]:w-full @max-[520px]:ps-[70px] @max-[520px]:leading-4", clash && "text-danger-ink")}>
        {span && sayRange(span, today)}
        {clash && ", dates clash"}
      </span>
      {onRemove && (
        <button type="button" aria-label={`Remove the dependency on ${task.name}`} onClick={onRemove} className={cn(iconButton, "ms-auto opacity-0 group-hover/link:opacity-100 focus-visible:opacity-100 @max-[520px]:absolute @max-[520px]:end-0 @max-[520px]:top-1.5 pointer-coarse:opacity-100 [&_svg]:size-3")}>
          <XIcon play="none" />
        </button>
      )}
    </div>
  )
}

function Talk({ task, wide }: { task: TimelineTask; wide: boolean }) {
  const { person, can, me, acts } = useKit()
  const now = useNow()
  const [tab, setTab] = React.useState<"comments" | "all">("comments")
  const [newest, setNewest] = React.useState(false)
  const notes = (task.notes ?? NONE).filter((note) => tab === "all" || !note.event)
  const shown = newest ? [...notes].reverse() : notes
  const followers = (task.memberIds ?? NONE).flatMap((id) => person(id) ?? [])
  const follows = !!me && !!task.memberIds?.includes(me)
  return (
    <div className="flex-1 bg-(--sheet)">
      <div className={cn("px-6 pt-4 pb-6 max-md:px-4", wide && "mx-auto w-full max-w-[900px]")}>
        <div className="flex items-center border-b border-line">
          <div role="tablist" aria-label="What is shown" className="flex flex-1 gap-6" onKeyDown={walkTabs}>
            {(["comments", "all"] as const).map((one) => (
              <button key={one} type="button" role="tab" aria-selected={tab === one} tabIndex={tab === one ? 0 : -1} onClick={() => setTab(one)} className="relative h-9 cursor-pointer font-medium text-ink-2 focus-ring-inset after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 hover:text-ink aria-selected:text-ink aria-selected:after:bg-ink-2 max-md:h-11">
                {one === "comments" ? "Comments" : "All activity"}
              </button>
            ))}
          </div>
          <button type="button" className={quietButton} onClick={() => setNewest((on) => !on)}>
            <ArrowUpDownIcon play="none" />
            {newest ? "Newest" : "Oldest"}
            <span className="sr-only"> first</span>
          </button>
        </div>
        <ul className="pt-3">
          {shown.map((note) => {
            const who = person(note.who)
            return (
              <li key={note.id} className={cn("flex gap-2 py-1.5", note.event && "text-[12px] leading-5 text-ink-2")}>
                <span className="w-7 shrink-0 pt-0.5">{who && !note.event && <Face person={who} size={28} />}</span>
                <div className="min-w-0 flex-1">
                  <p>
                    <b className="font-semibold">{who?.name ?? "Somebody"}</b>
                    {note.event && ` ${note.text}`}
                    <span className="ps-2 text-[12px] text-ink-2">{sayAgo(note.at, now)}</span>
                  </p>
                  {!note.event && <p className="leading-[22px] [overflow-wrap:anywhere] whitespace-pre-line">{note.text}</p>}
                </div>
              </li>
            )
          })}
          {!shown.length && <li className="py-3 text-ink-2">{tab === "comments" ? "No comments yet." : "Nothing happened yet."}</li>}
        </ul>
        <div className="mt-3 flex items-center gap-2 text-[12px] text-ink-2">
          Followers
          <div className="flex">
            {followers.map((one) => (
              <Face key={one.id} person={one} className="-ms-1 ring-2 ring-(--sheet) first:ms-0" />
            ))}
            {!followers.length && "Nobody yet"}
          </div>
          {me && can.edit && (
            <button type="button" className={cn(quietButton, "ms-auto")} onClick={() => acts.current.patch(task.id, { memberIds: follows ? task.memberIds?.filter((id) => id !== me) : [...(task.memberIds ?? []), me] }, follows ? "Leave task" : "Follow task")}>
              <BellIcon play="none" />
              {follows ? "Leave task" : "Follow task"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Reply({ task, wide }: { task: TimelineTask; wide: boolean }) {
  const { acts, person, me } = useKit()
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const box = React.useRef<HTMLTextAreaElement>(null)
  const form = React.useRef<HTMLFormElement>(null)
  // It folds after the click that left it, not on blur. Folding on blur would move
  // the pane between the press and the release, and the click would miss.
  React.useEffect(() => {
    if (!open) return
    const left = () => {
      if (!form.current?.contains(document.activeElement)) setOpen(false)
    }
    window.addEventListener("click", left)
    window.addEventListener("keyup", left)
    return () => {
      window.removeEventListener("click", left)
      window.removeEventListener("keyup", left)
    }
  }, [open])
  async function send() {
    if (!text.trim() || busy) return
    setBusy(true)
    setText("")
    box.current?.focus()
    const ok = await acts.current.note(task.id, text)
    setBusy(false)
    // A comment that was not saved comes back, above what was written since.
    if (!ok) setText((now) => (now.trim() ? `${text}\n\n${now}` : text))
  }
  const big = open || !!text
  return (
    <div className="shrink-0 border-t border-line bg-(--sheet)">
      <form
        ref={form}
        className={cn("flex gap-2 px-6 pt-2.5 pb-3 max-md:px-4", wide && "mx-auto w-full max-w-[900px]")}
        onSubmit={(event) => {
          event.preventDefault()
          void send()
        }}
      >
        {person(me) && <Face person={person(me)!} size={28} className="mt-0.5" />}
        <div className="flex min-w-0 flex-1 flex-col rounded-[6px] border border-(--line-field) bg-field has-[textarea:focus-visible]:border-(--focus) has-[textarea:focus-visible]:shadow-[0_0_0_1px_var(--focus)]">
          <textarea
            ref={box}
            aria-label="Add a comment"
            placeholder="Add a comment"
            value={text}
            rows={1}
            onFocus={() => setOpen(true)}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault()
                void send()
              } else if (event.key === "Escape") {
                event.stopPropagation()
                event.currentTarget.blur()
              }
            }}
            className={cn("max-h-40 resize-none bg-transparent px-2.5 py-1.5 leading-5 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:py-2 max-md:text-[16px]", big ? "min-h-[84px]" : "h-8 max-md:h-10")}
          />
          {big && (
            <div className="flex items-center justify-end gap-3 px-1.5 pb-1.5">
              <span className="text-[12px] text-ink-2">{(task.memberIds?.length ?? 0) > 0 && `${task.memberIds!.length === 1 ? "1 follower hears" : `${task.memberIds!.length} followers hear`} about it`}</span>
              <button type="submit" disabled={!text.trim() || busy} className={cn(mainButton, bigButton)}>
                {busy && <Spinner className="size-4" />}
                Comment
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}

/** What can be done with a task, for the menu of the pane and for a right click on a bar. */
function TaskItems({ task, Item, Separator, onLink, inPane }: { task: TimelineTask; Item: React.ElementType; Separator: React.ElementType; onLink?: () => void; inPane?: boolean }) {
  const { acts, can } = useKit()
  const item = "min-h-9 gap-2.5 text-[14px] max-md:min-h-11 [&_svg]:size-4"
  return (
    <>
      {!inPane && (
        <Item className={item} onSelect={() => acts.current.open(task.id)}>
          <ExpandIcon play="none" />
          Open
        </Item>
      )}
      {can.edit && (
        <Item className={item} onSelect={() => acts.current.done([task.id])}>
          <CircleCheckIcon play="none" />
          {task.done ? "Mark not done" : "Mark done"}
        </Item>
      )}
      {can.edit && onLink && (
        <Item className={item} onSelect={onLink}>
          <LinkIcon play="none" />
          Pick what waits for it
          <Hint>L</Hint>
        </Item>
      )}
      {can.edit && !task.parentId && (
        <Item className={item} onSelect={() => acts.current.patch(task.id, { milestone: !task.milestone, ...(!task.milestone && { start: undefined }) }, task.milestone ? "Make it a task" : "Make it a milestone", task.milestone ? "made this a task again" : "made this a milestone")}>
          <Gem className="size-4" />
          {task.milestone ? "Make it a task" : "Make it a milestone"}
        </Item>
      )}
      {can.edit && spanOf(task) && (
        <Item className={item} onSelect={() => acts.current.dates([{ id: task.id }])}>
          <CalendarIcon play="none" />
          Take the date off
        </Item>
      )}
      {can.create && (
        <Item className={item} onSelect={() => acts.current.copy(task.id)}>
          <CopyIcon play="none" />
          Make a copy
        </Item>
      )}
      {can.remove && (
        <>
          <Separator />
          <Item variant="danger" className={item} onSelect={() => acts.current.remove([task.id])}>
            <TrashIcon play="none" />
            Delete
            <Hint>Del</Hint>
          </Item>
        </>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Overview, all projects and status                                   */
/* ------------------------------------------------------------------ */

function Overview({ project, onPatch, onStatus, onPeople }: { project: TimelineProject; onPatch?: (values: Partial<TimelineProject>) => void; onStatus?: (kind: StatusKind) => void; onPeople: () => void }) {
  const { acts, person, today, byId, can } = useKit()
  const gems = [...byId.values()].filter((task) => task.milestone).sort((a, b) => compare(a, b, "due", NONE))
  const own = [...byId.values()].filter((task) => !task.parentId)
  const done = own.filter((task) => task.done).length
  const clashes = [...byId.values()].filter((task) => clashOf(task, byId))
  const latest = project.statuses?.[0]
  const members = (project.memberIds ?? NONE).flatMap((id) => person(id) ?? [])
  const heading = "text-[20px] leading-7 font-medium max-md:text-[18px]"
  return (
    <div className="flex min-h-0 flex-1 overflow-y-auto overscroll-contain max-lg:flex-col max-lg:[&>*]:shrink-0">
      <div className="min-w-0 flex-1 lg:overflow-y-auto">
        <div className="mx-auto flex max-w-[828px] flex-col gap-8 px-10 pt-7 pb-16 max-md:px-4 max-md:pt-5">
          <section>
            <h2 className={heading}>About this project</h2>
            <Growing label="About this project" value={project.description ?? ""} readOnly={!onPatch} placeholder="What is this project for?" onSave={(description) => onPatch?.({ description })} className="-mx-2 mt-1 min-h-[52px] w-[calc(100%+16px)] px-2 py-1 leading-[22px]" />
          </section>
          <section>
            <h2 className={heading}>Where it stands</h2>
            <div className="mt-3 rounded-[8px] border border-line p-4">
              <div className="flex items-baseline gap-2">
                <span className="text-[24px] leading-8 font-medium tabular-nums">
                  {done} of {own.length}
                </span>
                <span className="text-ink-2">tasks done</span>
              </div>
              <Progress done={done} of={own.length} className="mt-2 h-2" />
              {clashes.length > 0 && (
                <ul className="mt-4 flex flex-col gap-1">
                  {clashes.map((task) => (
                    <li key={task.id} className="flex items-center gap-2 text-danger-ink">
                      <TriangleAlertIcon play="none" className="size-4 shrink-0" />
                      <span className="min-w-0">
                        <button type="button" onClick={() => acts.current.open(task.id)} className="cursor-pointer rounded-[2px] text-start underline underline-offset-2 focus-ring">
                          {task.name}
                        </button>{" "}
                        starts before {byId.get(clashOf(task, byId, undefined, true) || "")?.name ?? "the task it waits for"} is done
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          <section>
            <h2 className={heading}>Milestones</h2>
            {gems.length ? (
              <ul className="mt-2 border-t border-line">
                {gems.map((task) => (
                  <li key={task.id} className="flex h-11 items-center gap-2 border-b border-line">
                    <button type="button" disabled={!can.edit} aria-label={task.done ? `Mark ${task.name} as not reached` : `Mark ${task.name} as reached`} onClick={() => acts.current.done([task.id])} className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full focus-ring max-md:size-10">
                      <Gem done={task.done} className="size-[17px]" />
                    </button>
                    <button type="button" data-open={task.id} onClick={() => acts.current.open(task.id)} className={cn("min-w-0 flex-1 cursor-pointer truncate rounded-[2px] text-start font-medium focus-ring", task.done && "text-ink-2")}>
                      {task.name}
                    </button>
                    <span className={cn("shrink-0 text-[12px] text-ink-2", isLate(task, today) && "text-danger-ink")}>{spanOf(task) ? sayDay(spanOf(task)!.e, today, true) : "No date"}</span>
                    {person(task.assigneeId) && <Face person={person(task.assigneeId)!} />}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-ink-2">No milestones yet. Turn a task into one from its menu.</p>
            )}
          </section>
          <section>
            <h2 className={heading}>People</h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              {members.map((one) => (
                <span key={one.id} className="flex items-center gap-2">
                  <Face person={one} size={28} />
                  <span>
                    <span className="block leading-4">{one.name}</span>
                    {one.id === project.ownerId && <span className="block text-[12px] leading-4 text-ink-2">Owner</span>}
                  </span>
                </span>
              ))}
              {can.invite && (
                <button type="button" className={lineButton} onClick={onPeople}>
                  <PlusIcon play="none" />
                  Invite
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
      <aside aria-label="Status" className="w-[399px] shrink-0 bg-(--sheet) px-6 py-6 max-lg:w-full max-md:px-4 lg:overflow-y-auto">
        <div className="mb-4 flex min-h-9 items-center justify-between gap-3">
          <h2 className={cn(heading, latest ? STATUS[latest.kind].text : "text-ink-2")}>{latest ? STATUS[latest.kind].name : "How is it going?"}</h2>
          {onStatus && <StatusMenu onStatus={onStatus} />}
        </div>
        {latest ? <StatusCard status={latest} /> : <p className="text-ink-2">Nobody has posted a status yet. {onStatus && "The first one shows here and next to the name of the project."}</p>}
        {(project.statuses?.length ?? 0) > 1 && (
          <>
            <h3 className="mt-7 mb-2 font-medium">Earlier</h3>
            <ul className="flex flex-col gap-3">
              {project.statuses?.slice(1).map((one) => (
                <li key={one.id}>
                  <StatusCard status={one} small />
                </li>
              ))}
            </ul>
          </>
        )}
        <ProjectDates project={project} today={today} className="mt-6 text-ink-2" />
      </aside>
    </div>
  )
}

function StatusMenu({ onStatus }: { onStatus: (kind: StatusKind) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className={cn(lineButton, "h-9 px-3 text-[13px]")}>
          Update status
          <ChevronDownIcon play="none" />
        </button>
      </DropdownMenuTrigger>
      <Menu align="end" className="w-48">
        <StatusItems onStatus={onStatus} />
      </Menu>
    </DropdownMenu>
  )
}

/** One status update: a strip in the colour of the status, what was said and by whom. */
function StatusCard({ status, project, small }: { status: ProjectStatus; project?: TimelineProject; small?: boolean }) {
  const { person } = useKit()
  const now = useNow()
  const who = person(status.who)
  return (
    <article className="overflow-hidden rounded-[6px] border border-line bg-surface">
      <div aria-hidden className={cn("-mx-px -mt-px h-2", STATUS[status.kind].dot, small && "h-1")} />
      <div className={cn("px-[17px] pt-4 pb-5", project && "px-6 pt-6 pb-8")}>
        <h3 className={cn("font-medium", project ? "text-[20px] leading-7" : "text-[16px] leading-[22px]")}>{status.title}</h3>
        {project && <Author who={who} at={sayAgo(status.at, now)} className="mt-3" />}
        {project && (
          <dl className="mt-4 flex flex-col gap-3">
            <div className="flex items-center">
              <dt className="w-[148px] text-[12px] text-ink-2 max-md:w-24">Status</dt>
              <dd>
                <StatusTag kind={status.kind} />
              </dd>
            </div>
            <div className="flex items-center">
              <dt className="w-[148px] text-[12px] text-ink-2 max-md:w-24">Project</dt>
              <dd className="flex min-w-0 items-center gap-2 px-2">
                <span aria-hidden className={cn("size-2 rounded-[2px] bg-(--paint)", PAINT[project.color ?? "blue"].set)} />
                <span className="truncate">{project.name}</span>
              </dd>
            </div>
          </dl>
        )}
        {status.text && !small && (
          <div className="mt-4">
            <h4 className={cn("mb-1 font-medium", project ? "text-[18px] leading-7" : "text-[14px] font-semibold")}>Summary</h4>
            <Words text={status.text} />
          </div>
        )}
        {!project && <Author who={who} at={sayAgo(status.at, now)} className={small ? "mt-2" : "mt-4"} tag={small ? status.kind : undefined} />}
      </div>
    </article>
  )
}

function Author({ who, at, className, tag }: { who?: TimelinePerson; at: string; className?: string; tag?: StatusKind }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {who && <Face person={who} size={28} />}
      <span className="min-w-0 flex-1 truncate">
        {who?.name ?? "Somebody"}
        <span className="ps-2 text-[12px] text-ink-2">{at}</span>
      </span>
      {tag && <StatusTag kind={tag} />}
    </div>
  )
}

/** Paragraphs, and lines that start with "- " as points. */
function Words({ text }: { text: string }) {
  return text.split(/\n\s*\n/).map((block, n) => {
    const parts: React.ReactNode[] = []
    let points: string[] = []
    const flush = () => {
      if (points.length) parts.push(<ul key={parts.length} className="my-1 list-disc ps-5">{points.map((point) => <li key={point}>{point}</li>)}</ul>)
      points = []
    }
    for (const line of block.split("\n")) {
      if (line.startsWith("- ")) points.push(line.slice(2))
      else {
        flush()
        parts.push(<p key={parts.length}>{line}</p>)
      }
    }
    flush()
    return (
      <div key={n} className="mb-3 leading-[22px] last:mb-0">
        {parts}
      </div>
    )
  })
}

function Progress({ done, of, className }: { done: number; of: number; className?: string }) {
  return (
    <span role="img" aria-label={`${done} of ${of} tasks done`} className={cn("block overflow-hidden rounded-full bg-(--weekend) dark:bg-(--strong)", className)}>
      <span className="block h-full rounded-full bg-ok transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${of ? (done / of) * 100 : 0}%` }} />
    </span>
  )
}

function ProjectsPage({ projects, currentId, looked, onLook, narrow }: { projects: TimelineProject[]; currentId?: string; looked: string | null; onLook: (id: string) => void; narrow: boolean }) {
  const { person, today, byId } = useKit()
  const own = [...byId.values()].filter((task) => !task.parentId)
  const [kind, setKind] = React.useState<StatusKind | "none" | null>(null)
  const kinds = ([...Object.keys(STATUS), "none"] as (StatusKind | "none")[]).filter((one) => projects.some((project) => (project.statuses?.[0]?.kind ?? "none") === one))
  const shown = projects.filter((project) => !kind || (project.statuses?.[0]?.kind ?? "none") === kind)
  const cell = cn("shrink-0 items-center border-s border-line ps-3 pe-2 max-lg:hidden", narrow ? "hidden" : "flex")
  if (!projects.length) return <Problem calm title="No projects yet" text="Your projects show here with their latest status." />
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="flex min-h-14 flex-wrap items-center gap-2 px-6 py-2 max-md:px-4">
        {kinds.map((one) => {
          const count = projects.filter((project) => (project.statuses?.[0]?.kind ?? "none") === one).length
          return (
            <button key={one} type="button" aria-pressed={kind === one} onClick={() => setKind(kind === one ? null : one)} className={cn("flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-(--line-button) px-3 text-[12px] font-medium focus-ring hover:bg-(--sheet) max-md:h-10", kind === one && "border-(--focus) bg-(--pick) hover:bg-(--pick)")}>
              <span aria-hidden className={cn("size-2 rounded-full", one === "none" ? "border-[1.5px] border-(--edge)" : STATUS[one].dot)} />
              {one === "none" ? "No status" : STATUS[one].name}
              <span className="text-ink-2 tabular-nums">{count}</span>
            </button>
          )
        })}
      </div>
      <div role="table" aria-label="All projects" className="ps-6 max-md:ps-4">
        <div role="row" className="flex h-[37px] items-stretch border-y border-line text-[12px] text-ink-2">
          <div role="columnheader" className="flex flex-1 items-center ps-1">
            Name
          </div>
          <div role="columnheader" className={cn(cell, "w-[130px]")}>
            Status
          </div>
          <div role="columnheader" className={cn(cell, "w-[170px]")}>
            Tasks done
          </div>
          <div role="columnheader" className={cn(cell, "w-[190px]")}>
            Dates
          </div>
          <div role="columnheader" className={cn(cell, "w-[150px]")}>
            Owner
          </div>
        </div>
        {shown.map((project) => {
          const [done, of] = project.id === currentId ? [own.filter((task) => task.done).length, own.length] : [project.doneCount ?? 0, project.taskCount ?? 0]
          const kind = project.statuses?.[0]?.kind
          const owner = person(project.ownerId)
          return (
            <div key={project.id} role="row" onClick={() => onLook(project.id)} className={cn("relative isolate flex h-11 cursor-pointer items-stretch border-b border-line before:absolute before:-start-6 before:end-0 before:inset-y-0 before:-z-1 max-md:h-14", looked === project.id ? "before:bg-(--pick)" : "hover:before:bg-(--fill)")}>
              <div role="cell" className="flex min-w-0 flex-1 items-center gap-2.5 ps-2 pe-3">
                <Swatch color={project.color} />
                <button type="button" aria-expanded={looked === project.id} onClick={(event) => (event.stopPropagation(), onLook(project.id))} className="min-w-0 cursor-pointer truncate rounded-[2px] text-start focus-ring">
                  {project.name}
                </button>
                <span className={cn("ms-auto lg:hidden", narrow && "lg:inline-flex")}>{kind && <StatusTag kind={kind} />}</span>
              </div>
              <div role="cell" className={cn(cell, "w-[130px]")}>
                {kind ? <StatusTag kind={kind} className="-ms-1" /> : <span className="text-[12px] text-ink-2">No status</span>}
              </div>
              <div role="cell" className={cn(cell, "w-[170px] gap-2.5")}>
                <Progress done={done} of={of} className="h-1.5 w-20" />
                <span className="text-[12px] text-ink-2 tabular-nums">
                  {done} of {of}
                </span>
              </div>
              <div role="cell" className={cn(cell, "w-[190px] text-[12px] text-ink-2")}>
                {sayProject(project, today)}
              </div>
              <div role="cell" className={cn(cell, "w-[150px] gap-1.5 text-[12px]")}>
                {owner && (
                  <>
                    <Face person={owner} />
                    <span className="truncate">{owner.name}</span>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ProjectDates({ project, today, className }: { project: TimelineProject; today: number | null; className: string }) {
  if (!project.start && !project.due) return null
  return (
    <p className={cn("flex items-center gap-2.5", className)}>
      <span className={cn(dashed, "size-7 border-solid")}>
        <CalendarIcon play="none" className="size-3.5" />
      </span>
      {sayProject(project, today)}
    </p>
  )
}

function ProjectPane({ project, onClose, onOpen, onStatus }: { project: TimelineProject; onClose: () => void; onOpen?: () => void; onStatus?: (kind: StatusKind) => void }) {
  const { person, today } = useKit()
  const latest = project.statuses?.[0]
  const members = (project.memberIds ?? NONE).flatMap((id) => person(id) ?? [])
  return (
    <Pane label={`Project: ${project.name}`} className="w-[min(701px,56%)]">
      <div className="flex h-[57px] shrink-0 items-center gap-2 border-b border-line ps-6 pe-[23px] max-md:ps-4 max-md:pe-2">
        {onOpen && (
          <button type="button" className={cn(lineButton, "px-2.5")} onClick={onOpen}>
            View project
          </button>
        )}
        <button type="button" aria-label="Close the project" className={cn(iconButton, "ms-auto")} onClick={onClose}>
          <CollapseIcon className="max-md:hidden" />
          <XIcon play="none" className="md:hidden" />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-10 max-md:px-4">
        <div className="flex items-center gap-3">
          <span className={cn("grid size-12 shrink-0 place-items-center rounded-[10px] bg-(--paint) text-(--on-paint)", PAINT[project.color ?? "blue"].set)}>
            <ListIcon play="none" className="size-6" />
          </span>
          <h2 className="min-w-0 text-[24px] leading-8 font-medium">{project.name}</h2>
        </div>
        <ProjectDates project={project} today={today} className="mt-5" />
        <div className="mt-7 mb-3 flex min-h-9 items-center justify-between">
          <h3 className="text-[16px] font-medium">Latest status</h3>
          {onStatus && <StatusMenu onStatus={onStatus} />}
        </div>
        {latest ? <StatusCard status={latest} project={project} /> : <p className="rounded-[6px] border border-line p-6 text-ink-2">Nobody has posted a status yet.</p>}
        {project.description && (
          <>
            <h3 className="mt-8 mb-2 text-[16px] font-medium">About</h3>
            <p className="leading-[22px]">{project.description}</p>
          </>
        )}
        {members.length > 0 && (
          <>
            <h3 className="mt-8 mb-3 text-[16px] font-medium">People</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {members.map((one) => (
                <li key={one.id} className="flex items-center gap-2">
                  <Face person={one} size={28} />
                  {one.name}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Pane>
  )
}

/* ------------------------------------------------------------------ */
/* Windows                                                             */
/* ------------------------------------------------------------------ */

function Win({ className, ...props }: React.ComponentProps<typeof DialogContent>) {
  return <DialogContent data-density="comfortable" className={cn(look, "flex max-h-[min(720px,calc(100svh-32px))] w-[min(560px,calc(100vw-24px))] max-w-none flex-col sm:max-w-none gap-0 overflow-hidden rounded-[8px] border-0 bg-surface p-0 text-[14px] leading-5 text-ink", className)} {...props} />
}

function StatusWindow({ project, kind: first, tasks, onPost, onClose }: { project?: TimelineProject; kind: StatusKind; tasks: TimelineTask[]; onPost: (values: Pick<ProjectStatus, "kind" | "title" | "text">) => Promise<boolean>; onClose: () => void }) {
  const { today, byId } = useKit()
  const [kind, setKind] = React.useState(first)
  const [title, setTitle] = React.useState("")
  const [text, setText] = React.useState(() => {
    const own = tasks.filter((task) => !task.parentId)
    if (!own.length) return ""
    const next = own.filter((task) => task.milestone && !task.done && spanOf(task)).sort((a, b) => compare(a, b, "due", NONE))[0]
    const clash = tasks.filter((task) => clashOf(task, byId))
    return [`- ${own.filter((task) => task.done).length} of ${own.length} tasks are done`, ...(clash.length ? [`- ${clash.length === 1 ? "1 task starts" : `${clash.length} tasks start`} too early: ${clash.map((task) => task.name).join(", ")}`] : []), ...(next ? [`- Next milestone: ${next.name}, ${sayDay(spanOf(next)!.e, today)}`] : [])].join("\n")
  })
  const [busy, setBusy] = React.useState(false)
  const [wrong, setWrong] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const hint = React.useId()
  if (!project) return null
  async function send(event: React.FormEvent) {
    event.preventDefault()
    if (!title.trim()) {
      setWrong(true)
      return input.current?.focus()
    }
    setBusy(true)
    const ok = await onPost({ kind, title: title.trim(), ...(text.trim() && { text: text.trim() }) })
    setBusy(false)
    if (ok) onClose()
  }
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <Win
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          input.current?.focus()
        }}
      >
        <form onSubmit={(event) => void send(event)} className="flex min-h-0 flex-col">
          <div className="px-6 pt-5 pb-1">
            <DialogTitle className="text-[20px] leading-7 font-medium">New status update</DialogTitle>
            <DialogDescription className="flex items-center gap-2 text-[14px] text-ink-2">
              <span aria-hidden className={cn("size-2 rounded-[2px] bg-(--paint)", PAINT[project.color ?? "blue"].set)} />
              {project.name}
            </DialogDescription>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-3">
            <fieldset>
              <legend className="mb-2 text-[12px] text-ink-2">Status</legend>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(STATUS) as StatusKind[]).map((one) => (
                  <label key={one} className={cn("flex h-8 cursor-pointer items-center gap-2 rounded-[6px] border border-(--line-field) px-3 has-[input:focus-visible]:focus-outline max-md:h-10", kind === one && cn("border-current", STATUS[one].soft, STATUS[one].text))}>
                    <input type="radio" name="status" className="sr-only" checked={kind === one} onChange={() => setKind(one)} />
                    <span aria-hidden className={cn("size-2.5 rounded-full", STATUS[one].dot)} />
                    {STATUS[one].name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-[12px] text-ink-2">Title</span>
              <input
                ref={input}
                value={title}
                aria-invalid={wrong || undefined}
                aria-describedby={wrong ? hint : undefined}
                placeholder="The one thing people should know"
                onChange={(event) => {
                  setTitle(event.target.value)
                  setWrong(false)
                }}
                className={cn(field, "h-10 text-[16px]", wrong && "border-danger")}
              />
              {wrong && (
                <span id={hint} role="alert" className="mt-1 block text-[12px] text-danger-ink">
                  Write a title first.
                </span>
              )}
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[12px] text-ink-2">Summary</span>
              <textarea value={text} rows={7} onChange={(event) => setText(event.target.value)} className={cn(field, "block min-h-36 resize-none py-2 leading-[22px]")} />
            </label>
          </div>
          <div className="flex justify-end gap-2 px-6 pt-2 pb-5">
            <button type="button" className={cn(lineButton, bigButton)} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={busy} className={cn(mainButton, bigButton)}>
              {busy && <Spinner className="size-4" />}
              Post
            </button>
          </div>
        </form>
      </Win>
    </Dialog>
  )
}

function PeopleWindow({ open, onOpenChange, project, onInvite }: { open: boolean; onOpenChange: (open: boolean) => void; project?: TimelineProject; onInvite?: CharcoalTimelineScreenProps["onInvite"] }) {
  const { people, person, me } = useKit()
  const [email, setEmail] = React.useState("")
  const [wrong, setWrong] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const hint = React.useId()
  const members = project?.memberIds ? project.memberIds.flatMap((id) => person(id) ?? []) : people
  async function send(event: React.FormEvent) {
    event.preventDefault()
    const to = email.trim()
    if (!/^\S+@\S+\.\S+$/.test(to)) return setWrong("Write an email address, such as mira@example.com.")
    if (members.some((one) => one.email?.toLowerCase() === to.toLowerCase())) return setWrong("They are already here.")
    setBusy(true)
    const result = await attempt(() => onInvite?.(to), "Try again.")
    setBusy(false)
    if (!result.ok) return setWrong(result.message)
    setEmail("")
    toast(`Invitation sent to ${to}`, { position: "bottom-left" })
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Win className="w-[min(480px,calc(100vw-24px))]">
        <div className="px-6 pt-5">
          <DialogTitle className="text-[20px] leading-7 font-medium">{onInvite ? "Share" : "People"}</DialogTitle>
          <DialogDescription className="text-[14px] text-ink-2">{project ? `Everybody here can see ${project.name}.` : "Everybody who works here."}</DialogDescription>
        </div>
        {onInvite && (
          <form onSubmit={(event) => void send(event)} noValidate className="px-6 pt-4">
            <div className="flex gap-2">
              <input
                type="email"
                aria-label="Email address"
                placeholder="Email address"
                value={email}
                aria-invalid={!!wrong || undefined}
                aria-describedby={wrong ? hint : undefined}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setWrong("")
                }}
                className={cn(field, "h-9 max-md:h-11", wrong && "border-danger")}
              />
              <button type="submit" disabled={busy} className={cn(mainButton, bigButton, "max-md:h-11")}>
                {busy && <Spinner className="size-4" />}
                Invite
              </button>
            </div>
            {wrong && (
              <p id={hint} role="alert" className="mt-1.5 text-[12px] text-danger-ink">
                {wrong}
              </p>
            )}
          </form>
        )}
        <ul className="mt-3 min-h-0 flex-1 overflow-y-auto px-6 pb-5">
          {members.map((one) => (
            <li key={one.id} className="flex h-12 items-center gap-3">
              <Face person={one} size={32} />
              <span className="min-w-0 flex-1">
                <span className="block truncate leading-[18px]">
                  {one.name}
                  {one.id === me && " (you)"}
                </span>
                <span className="block truncate text-[12px] leading-4 text-ink-2">{one.email}</span>
              </span>
              {one.id === project?.ownerId && <span className="text-[12px] text-ink-2">Owner</span>}
            </li>
          ))}
        </ul>
      </Win>
    </Dialog>
  )
}

const KEYS: { name: string; rows: [string, string][] }[] = [
  {
    name: "Anywhere",
    rows: [
      ["Q", "New task"],
      ["/", "Search"],
      ["F", "Filter the list or the timeline"],
      ["M", "Take the picked tasks yourself"],
      ["Cmd Enter", "Mark the picked tasks done"],
      ["Delete", "Delete the picked tasks"],
      ["Cmd Z", "Undo, and Shift Cmd Z to do it again"],
      ["Esc", "Close, one step at a time"],
    ],
  },
  {
    name: "Timeline",
    rows: [
      ["Arrows", "Walk from bar to bar"],
      ["Alt Left or Right", "Move the bar by a day"],
      ["Shift Alt Left or Right", "Make it a day shorter or longer"],
      ["Space", "Pick more than one"],
      ["L", "Pick what waits for this task"],
      ["+ and -", "Zoom"],
      ["T", "Go to today"],
    ],
  },
  {
    name: "List",
    rows: [
      ["Up and Down", "Walk from task to task"],
      ["Left and Right", "Fold and unfold the subtasks"],
      ["Alt Up or Down", "Move the task"],
      ["Space", "Pick more than one"],
      ["F2", "Rename it"],
    ],
  },
]

function KeysWindow({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Win className="w-[min(720px,calc(100vw-24px))]">
        <div className="px-6 pt-5 pb-3">
          <DialogTitle className="text-[20px] leading-7 font-medium">Keyboard shortcuts</DialogTitle>
          <DialogDescription className="sr-only">Every key this screen listens to.</DialogDescription>
        </div>
        <div tabIndex={0} role="region" aria-label="Keys" className="grid min-h-0 gap-x-10 gap-y-5 overflow-y-auto px-6 pb-6 focus-ring-inset md:grid-cols-2">
          {KEYS.map((group) => (
            <section key={group.name}>
              <h3 className="mb-1 font-medium">{group.name}</h3>
              <dl>
                {group.rows.map(([key, what]) => (
                  <div key={key} className="flex min-h-9 items-center gap-3 border-b border-(--line-soft) py-1">
                    <dt className="flex-1 text-ink-2">{what}</dt>
                    <dd className="flex shrink-0 gap-1">
                      {key.split(" ").map((one) => (one === "or" || one === "and" ? <span key={one} className="text-[12px] leading-5 text-ink-2">{one}</span> : <kbd key={one} className="rounded-[4px] border border-(--line-button) bg-(--sheet) px-1.5 font-[inherit] text-[12px] leading-[18px]">{one}</kbd>))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Win>
    </Dialog>
  )
}

/** The card for a new task. The page behind it stays in use, as in a mail window. */
function NewTask({ start, onClose, projectName }: { start: Values; onClose: () => void; projectName?: string }) {
  const { acts, person, me, sections, today } = useKit()
  const [task, setTask] = React.useState<Values>({ assigneeId: me, sectionId: sections[0]?.id, ...start })
  const [name, setName] = React.useState("")
  const [text, setText] = React.useState("")
  const [small, setSmall] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const set = (values: Values) => setTask((old) => ({ ...old, ...values }))
  const span = spanOf(task)
  React.useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    input.current?.focus()
    return () => before?.isConnected ? before.focus({ preventScroll: true }) : undefined
  }, [])
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim()) return input.current?.focus()
    const id = acts.current.create({ ...task, name, ...(text.trim() && { description: text.trim() }), ...(task.milestone && !task.due && today !== null && { due: fromDay(today) }) })
    onClose()
    if (id) toast("Task added", { position: "bottom-left", description: name.trim(), action: { label: "Open", onClick: () => acts.current.open(id) } })
  }
  const pill = cn(lineButton, "h-8 gap-1.5 px-2 text-[13px] font-normal")
  return (
    <div
      role="dialog"
      aria-label={task.milestone ? "New milestone" : "New task"}
      data-form
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) {
          event.preventDefault()
          event.stopPropagation()
          onClose()
        } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save(event)
      }}
      className={cn("fixed end-10 bottom-0 z-40 flex w-[500px] animate-in flex-col rounded-t-[8px] bg-surface shadow-(--elev-pop) duration-200 slide-in-from-bottom-10 fade-in-0 motion-reduce:animate-none max-md:inset-0 max-md:w-auto max-md:rounded-none", small ? "h-11 max-md:top-auto" : "h-[min(440px,calc(100svh-72px))] max-md:h-auto")}
    >
      <div className="flex h-11 shrink-0 items-center gap-1 border-b border-line ps-4 pe-2">
        <h2 className="flex-1 text-ink-2">{task.milestone ? "New milestone" : "New task"}</h2>
        <button type="button" aria-label={small ? "Show the form" : "Put it aside"} aria-expanded={!small} className={cn(iconButton, "aria-expanded:bg-transparent max-md:hidden")} onClick={() => setSmall((on) => !on)}>
          <MinusIcon play="none" />
        </button>
        <button type="button" aria-label="Close" className={iconButton} onClick={onClose}>
          <XIcon play="none" />
        </button>
      </div>
      {!small && (
        <form onSubmit={save} className="flex min-h-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-3">
            <input ref={input} aria-label="Name" placeholder="Task name" value={name} onChange={(event) => setName(event.target.value)} className={cn(bare, "-mx-2 h-10 shrink-0 px-2 text-[20px]! font-medium")} />
            <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-line pb-4 text-ink-2">
              For
              <PersonPicker value={task.assigneeId} onPick={(assigneeId) => set({ assigneeId })}>
                <button type="button" className={pill}>
                  {person(task.assigneeId) ? <Face person={person(task.assigneeId)!} size={20} /> : <UserIcon play="none" />}
                  {person(task.assigneeId)?.name ?? "Nobody"}
                </button>
              </PersonPicker>
              {sections.length > 0 && (
                <>
                  in
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button type="button" className={cn(pill, "max-w-56")}>
                        <span className="truncate">
                          {projectName && <span className="max-md:hidden">{projectName}, </span>}
                          {sections.find((one) => one.id === task.sectionId)?.title}
                        </span>
                        <ChevronDownIcon play="none" />
                      </button>
                    </DropdownMenuTrigger>
                    <Menu className="w-52">
                      <DropdownMenuRadioGroup value={task.sectionId} onValueChange={(sectionId) => set({ sectionId })}>
                        {sections.map((one) => (
                          <RadioItem key={one.id} value={one.id}>
                            {one.title}
                          </RadioItem>
                        ))}
                      </DropdownMenuRadioGroup>
                    </Menu>
                  </DropdownMenu>
                </>
              )}
            </div>
            <div className="flex min-h-12 items-center">
              <span className="w-20 text-ink-2">Dates</span>
              <DatePicker start={task.start} due={task.due} single={task.milestone} onPick={set}>
                <button type="button" className={cn(quietButton, "text-[14px] font-normal", span && "text-ink")}>
                  <CalendarIcon play="none" className="size-4!" />
                  {span ? sayRange(span, today) : "Pick dates"}
                </button>
              </DatePicker>
            </div>
            <div className="flex min-h-10 items-center border-b border-line pb-2">
              <span className="w-20 text-ink-2">Priority</span>
              <PriorityPicker value={task.priority} onPick={(priority) => set({ priority })}>
                <button type="button" className={cn(quietButton, "text-[14px] font-normal")}>
                  {task.priority ? <PriorityTag value={task.priority} /> : "Not set"}
                </button>
              </PriorityPicker>
            </div>
            <textarea aria-label="Description" placeholder="Description" value={text} onChange={(event) => setText(event.target.value)} className={cn(bare, "-mx-2 my-2 min-h-16 flex-1 resize-none px-2 py-1.5 leading-[22px]")} />
          </div>
          <div className="flex shrink-0 justify-end px-4 pt-1 pb-4">
            <button type="submit" className={cn(mainButton, bigButton)}>
              {task.milestone ? "Create milestone" : "Create task"}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Pickers                                                             */
/* ------------------------------------------------------------------ */

function PersonPicker({ value, onPick, children }: { value?: string | null; onPick: (id: string | undefined) => void; children: React.ReactElement }) {
  const { people, me } = useKit()
  const [open, setOpen] = React.useState(false)
  const [words, setWords] = React.useState("")
  const sorted = [...people].sort((a, b) => Number(b.id === me) - Number(a.id === me))
  const hits = sorted.filter((one) => `${one.name} ${one.email ?? ""}`.toLowerCase().includes(words.trim().toLowerCase()))
  const choose = (id: string | undefined) => {
    setOpen(false)
    if (id !== value) onPick(id)
  }
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setWords("")
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <Pop className="w-[280px] p-2" aria-label="Assignee">
        <Pickable label="People" placeholder="Name or email" words={words} onWords={setWords} count={hits.length + (value ? 1 : 0)} onEnter={(n) => choose(n < hits.length ? hits[n].id : undefined)}>
          {(at, bind) => (
            <>
              {hits.map((one, n) => (
                <Option key={one.id} on={at === n} picked={one.id === value} {...bind(n)}>
                  <Face person={one} />
                  <span className="min-w-0 flex-1 truncate">
                    {one.name}
                    {one.id === me && <span className="text-ink-2"> (you)</span>}
                  </span>
                </Option>
              ))}
              {!hits.length && <li className="px-2 py-2 text-ink-2">Nobody is called that.</li>}
              {value && (
                <Option on={at === hits.length} {...bind(hits.length)}>
                  <span className={cn(dashed, "size-6")}>
                    <XIcon play="none" className="size-3" />
                  </span>
                  Nobody
                </Option>
              )}
            </>
          )}
        </Pickable>
      </Pop>
    </Popover>
  )
}

function TaskPicker({ without, onPick, children }: { without: string[]; onPick: (id: string, kind: "waits" | "holds") => void; children: React.ReactElement }) {
  const { byId, today } = useKit()
  const [open, setOpen] = React.useState(false)
  const [kind, setKind] = React.useState<"waits" | "holds">("waits")
  const [words, setWords] = React.useState("")
  const hits = open ? [...byId.values()].filter((task) => !without.includes(task.id) && task.name.toLowerCase().includes(words.trim().toLowerCase())).slice(0, 30) : NONE
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setWords("")
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <Pop
        className="w-[340px] p-2"
        aria-label="Add a dependency"
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).querySelector("input")?.focus({ preventScroll: true })
        }}
      >
        <div className="mb-2 grid grid-cols-2 gap-1 rounded-[6px] bg-(--sheet) p-0.5">
          {(["waits", "holds"] as const).map((one) => (
            <button key={one} type="button" aria-pressed={kind === one} onClick={() => setKind(one)} className="h-7 cursor-pointer rounded-[5px] text-[12px] font-medium text-ink-2 focus-ring aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-(--elev-card) max-md:h-10">
              {one === "waits" ? "Waits for" : "Holds up"}
            </button>
          ))}
        </div>
        <Pickable
          label="Tasks"
          placeholder="Find a task"
          words={words}
          onWords={setWords}
          count={hits.length}
          onEnter={(n) => {
            if (!hits[n]) return
            setOpen(false)
            onPick(hits[n].id, kind)
          }}
        >
          {(at, bind) => (
            <>
              {hits.map((task, n) => (
                <Option key={task.id} on={at === n} {...bind(n)}>
                  {task.milestone ? <Gem done={task.done} className="size-4 shrink-0" /> : <Tick done={task.done} className="shrink-0" />}
                  <span className="min-w-0 flex-1 truncate">{task.name}</span>
                  <span className="shrink-0 text-[12px] text-ink-2">{spanOf(task) && sayDay(spanOf(task)!.e, today)}</span>
                </Option>
              ))}
              {!hits.length && <li className="px-2 py-2 text-ink-2">No task is called that.</li>}
            </>
          )}
        </Pickable>
      </Pop>
    </Popover>
  )
}

/** A field with a list under it. The focus stays in the field, and the arrow keys walk the list. */
function Pickable({ label, placeholder, words, onWords, count, onEnter, children }: { label: string; placeholder: string; words: string; onWords: (words: string) => void; count: number; onEnter: (n: number) => void; children: (at: number, bind: (n: number) => { id: string; onPointerMove: () => void; onClick: () => void }) => React.ReactNode }) {
  const [at, setAt] = React.useState(0)
  const list = React.useId()
  const now = Math.min(at, Math.max(0, count - 1))
  return (
    <>
      <input
        role="combobox"
        aria-expanded
        aria-controls={list}
        aria-activedescendant={count ? `${list}-${now}` : undefined}
        aria-label={placeholder}
        placeholder={placeholder}
        value={words}
        onChange={(event) => {
          onWords(event.target.value)
          setAt(0)
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            const next = count ? (now + (event.key === "ArrowDown" ? 1 : -1) + count) % count : 0
            setAt(next)
            document.getElementById(`${list}-${next}`)?.scrollIntoView({ block: "nearest" })
          } else if (event.key === "Enter") {
            event.preventDefault()
            onEnter(now)
          }
        }}
        className={cn(field, "h-9 shrink-0 max-md:h-11")}
      />
      <ul id={list} role="listbox" aria-label={label} className="mt-1.5 max-h-64 overflow-y-auto overscroll-contain">
        {children(now, (n) => ({ id: `${list}-${n}`, onPointerMove: () => n !== at && setAt(n), onClick: () => onEnter(n) }))}
      </ul>
    </>
  )
}

function Option({ on, picked, children, ...props }: { on: boolean; picked?: boolean } & React.ComponentProps<"li">) {
  return (
    <li role="option" aria-selected={on} className={cn("flex min-h-9 cursor-pointer items-center gap-2 rounded-[4px] px-2 max-md:min-h-11", on && "bg-(--hover)")} {...props}>
      {children}
      {picked && <CheckIcon play="none" className="size-4 shrink-0" />}
    </li>
  )
}

function PriorityPicker({ value, onPick, children }: { value?: Priority | null; onPick: (value: Priority | undefined) => void; children: React.ReactElement }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <Menu className="w-40">
        <DropdownMenuRadioGroup value={value ?? "none"} onValueChange={(next) => onPick(next === "none" ? undefined : (next as Priority))}>
          {(Object.keys(PRIORITY) as Priority[]).map((one) => (
            <RadioItem key={one} value={one}>
              <PriorityTag value={one} />
            </RadioItem>
          ))}
          <RadioItem value="none">Not set</RadioItem>
        </DropdownMenuRadioGroup>
      </Menu>
    </DropdownMenu>
  )
}

/** Two days, typed or picked. It saves once, when it closes. */
function DatePicker({ start, due, single, onPick, children }: { start?: string | null; due?: string | null; single?: boolean | null; onPick: (days: DaySpan) => void; children: React.ReactElement }) {
  const [open, setOpen] = React.useState(false)
  const now = React.useRef<DaySpan>({})
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) now.current = { start, due }
        else if (now.current.start !== start || now.current.due !== due) onPick(now.current)
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <Pop className="w-[278px] p-[13px]" aria-label="Dates">
        <Days
          start={start}
          due={due}
          single={single}
          onDays={(days) => (now.current = days)}
          onDone={() => {
            setOpen(false)
            if (now.current.start !== start || now.current.due !== due) onPick(now.current)
          }}
        />
      </Pop>
    </Popover>
  )
}

const dayClasses = {
  weekday: "w-9 pb-1 text-[12px] font-normal text-ink-2",
  week: "mt-0 flex",
  day: "grid h-7 w-9 place-items-center p-0 text-center max-md:h-10",
  day_button: "inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-[12px] tabular-nums transition-colors duration-100 hover:bg-(--hover) focus-ring max-md:size-9 max-md:text-[14px]",
  range_start: "rounded-s-full bg-brand/12",
  range_end: "rounded-e-full bg-brand/12",
}

function Days({ start, due, single, onDays, onDone }: { start?: string | null; due?: string | null; single?: boolean | null; onDays: (days: DaySpan) => void; onDone: () => void }) {
  const { today, weekStart } = useKit()
  const [days, setDays] = React.useState<DaySpan>({ start: single ? undefined : start, due })
  const [at, setAt] = React.useState<"start" | "due">("due")
  const [month, setMonth] = React.useState(() => toDate(due ? toDay(due) : (today ?? 0)))
  const [typed, setTyped] = React.useState<{ start?: string; due?: string }>({})
  function put(next: DaySpan) {
    if (next.start && next.due && next.start > next.due) next = at === "start" ? { ...next, due: next.start } : { ...next, start: undefined }
    setDays(next)
    onDays(next)
    setTyped({})
  }
  function read(which: "start" | "due") {
    const text = typed[which]
    if (text === undefined) return
    const day = text.trim() ? parseDay(text, today) : undefined
    setTyped((old) => ({ ...old, [which]: undefined }))
    if (text.trim() && day === undefined) return
    put({ ...days, [which]: day === undefined ? undefined : fromDay(day) })
    if (day !== undefined) setMonth(toDate(day))
  }
  const input = (which: "start" | "due", label: string) => (
    <div className={cn("relative min-w-0 flex-1 rounded-[6px]", at === which && !single && "shadow-[0_0_0_2px_var(--focus)]")}>
      <input
        aria-label={label}
        placeholder={label}
        value={typed[which] ?? (days[which] ? sayDay(toDay(days[which]!)) : "")}
        onFocus={() => setAt(which)}
        onChange={(event) => setTyped((old) => ({ ...old, [which]: event.target.value }))}
        onBlur={() => read(which)}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return
          event.preventDefault()
          if (typed[which] === undefined) onDone()
          else read(which)
        }}
        className={cn(field, "h-9 px-2 pe-7 text-[13px] focus-visible:shadow-none max-md:h-11")}
      />
      {days[which] && (
        <button type="button" aria-label={`Clear the ${label.toLowerCase()}`} onClick={() => put({ ...days, [which]: undefined })} className="absolute end-1 top-1/2 grid size-6 -translate-y-1/2 cursor-pointer place-items-center rounded-[4px] text-ink-2 focus-ring hover:bg-(--hover) hover:text-ink">
          <XIcon play="none" className="size-3" />
        </button>
      )}
    </div>
  )
  return (
    <>
      <div className="mb-3 flex gap-2">
        {!single && input("start", "Start date")}
        {input("due", "Due date")}
      </div>
      <Calendar
        mode="range"
        weekStartsOn={weekStart}
        today={today === null ? undefined : toDate(today)}
        month={month}
        onMonthChange={setMonth}
        selected={days.due ? { from: toDate(toDay(days.start ?? days.due)), to: toDate(toDay(days.due)) } : days.start ? { from: toDate(toDay(days.start)), to: undefined } : undefined}
        onSelect={() => {}}
        onDayClick={(date) => {
          put({ ...days, [at]: localDay(date) })
          if (at === "start") setAt("due")
        }}
        className="p-0"
        classNames={dayClasses}
      />
      <div className="mt-2 flex items-center justify-between">
        <button type="button" className={quietButton} disabled={!days.start && !days.due} onClick={() => put({})}>
          Clear
        </button>
        <button type="button" className={mainButton} onClick={onDone}>
          Done
        </button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

function Tip({ label, keys, children }: { label: string; keys?: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent shortcut={keys} className="max-md:hidden">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

/** Every popover of the screen. It brings the look, because it is drawn outside the screen. */
function Pop({ className, ...props }: React.ComponentProps<typeof PopoverContent>) {
  return <PopoverContent data-density="comfortable" align="start" sideOffset={6} collisionPadding={8} sticky="always" className={cn(look, "flex max-h-(--radix-popover-content-available-height) flex-col overflow-y-auto rounded-[6px] border-0 bg-surface text-[14px] leading-5 text-ink", popMotion, className)} {...props} />
}

function Menu({ className, ...props }: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-density="comfortable" align="start" sideOffset={6} collisionPadding={8} className={cn(look, "rounded-[6px] border-0 bg-surface text-[14px] text-ink", popMotion, className)} {...props} />
}
function MenuItem({ className, ...props }: React.ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem className={cn("min-h-9 gap-2.5 text-[14px] max-md:min-h-11 [&_svg]:size-4", className)} {...props} />
}
function RadioItem({ className, ...props }: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem className={cn("min-h-9 text-[14px] max-md:min-h-11", className)} {...props} />
}
function Hint({ children }: { children: string }) {
  return <kbd className="ms-auto font-[inherit] text-[12px] text-ink-2 max-md:hidden">{children}</kbd>
}

/** The initials of somebody, on their own colour. */
function Face({ person, size = 24, faded, className }: { person: TimelinePerson; size?: number; faded?: boolean | null; className?: string }) {
  return (
    <span aria-hidden style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }} className={cn("grid shrink-0 place-items-center rounded-full bg-(--paint) leading-none font-medium text-(--on-paint) select-none", PAINT[personPaint(person)].set, faded && "opacity-85", className)}>
      {initials(person.name)}
    </span>
  )
}
function Swatch({ color = "blue", className }: { color?: PaintName; className?: string }) {
  return <span aria-hidden className={cn("size-4 shrink-0 rounded-[5px] bg-(--paint)", PAINT[color].set, className)} />
}
function PriorityTag({ value }: { value: Priority }) {
  return <span className={cn("inline-flex h-6 items-center rounded-[4px] bg-(--paint) px-1 text-[14px] text-(--on-paint)", PAINT[PRIORITY[value].color].set)}>{PRIORITY[value].name}</span>
}
function Count({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center gap-1 text-[12px] leading-[14px] text-ink-2", className)}>
      {n}
      <PartsIcon className="size-3" />
      <span className="sr-only">{n === 1 ? "subtask" : "subtasks"}</span>
    </span>
  )
}

const glyph = { "aria-hidden": true, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const

function Caret({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className={className}>
      <path d="M1.9 3.6h8.2c.5 0 .8.6.4 1L6.5 8.8a.7.7 0 0 1-1 0L1.5 4.6c-.4-.4-.1-1 .4-1z" fill="currentColor" />
    </svg>
  )
}
/** A ring with a tick in it: grey for a task, green and full once it is done. */
function Tick({ done, className }: { done?: boolean | null; className?: string }) {
  return (
    <svg {...glyph} strokeWidth={done ? 1.6 : 1.1} className={cn("size-4 transition-colors duration-150", done ? "text-ok" : "text-(--edge)", className)}>
      <circle cx={8} cy={8} r={7.2} fill={done ? "currentColor" : "none"} />
      <path d="M5.1 8.3l2 2 3.8-4.2" className={done ? "stroke-surface" : undefined} />
    </svg>
  )
}
/** A milestone. */
function Gem({ done, className }: { done?: boolean | null; className?: string }) {
  return (
    <svg {...glyph} strokeWidth={1.3} className={cn("text-ok", className)}>
      <rect x={3.1} y={3.1} width={9.8} height={9.8} rx={1.6} transform="rotate(45 8 8)" fill={done ? "currentColor" : "var(--surface)"} />
      {done && <path d="M5.6 8.2l1.7 1.7 3.1-3.5" className="stroke-surface" />}
    </svg>
  )
}
function PartsIcon({ className }: { className?: string }) {
  return (
    <svg {...glyph} strokeWidth={1.4} className={className}>
      <path d="M2 2.5v6.2c0 1.3.9 2.3 2.2 2.3H7M2 4.7h5" />
      <rect x={9} y={2.8} width={5} height={3.8} rx={1.3} />
      <rect x={9} y={9.1} width={5} height={3.8} rx={1.3} />
    </svg>
  )
}
function CollapseIcon({ className }: { className?: string }) {
  return (
    <svg {...glyph} strokeWidth={1.5} className={cn("rtl:-scale-x-100", className)}>
      <path d="M1.5 8h9M7 4.2L10.8 8 7 11.8M14 2.5v11" />
    </svg>
  )
}
function TilesIcon() {
  return (
    <svg aria-hidden viewBox="0 0 12 12">
      <rect x={0.5} y={0.5} width={4.6} height={4.6} rx={1.2} className="fill-danger" />
      <rect x={6.9} y={0.5} width={4.6} height={4.6} rx={1.2} className="fill-(--soon)" />
      <rect x={0.5} y={6.9} width={4.6} height={4.6} rx={1.2} className="fill-ok" />
      <rect x={6.9} y={6.9} width={4.6} height={4.6} rx={1.2} className="fill-(--hold)" />
    </svg>
  )
}
function Ring({ left, of }: { left: number; of: number }) {
  const round = 2 * Math.PI * 11
  return (
    <svg aria-hidden viewBox="0 0 26 26" className="ms-0.5 size-[26px] shrink-0 -rotate-90">
      <circle cx={13} cy={13} r={11} fill="none" stroke="currentColor" strokeWidth={3.6} className="text-(--bar-line)" />
      <circle cx={13} cy={13} r={11} fill="none" stroke="currentColor" strokeWidth={3.6} className="text-ok" strokeDasharray={`${of ? (left / of) * round : 0} ${round}`} />
    </svg>
  )
}

/** A field for one name. Enter saves, Escape stops, and leaving it saves what is there. With `more` it stays open after Enter. */
function NameInput({ label, value = "", placeholder, className, more, onClose }: { label: string; value?: string; placeholder?: string; className?: string; more?: boolean; onClose: (name?: string, again?: boolean) => void }) {
  const [text, setText] = React.useState(value)
  const box = React.useRef<HTMLInputElement>(null)
  const over = React.useRef(false)
  React.useEffect(() => {
    /* A menu that is closing gives the focus back first. */
    const frame = requestAnimationFrame(() => {
      box.current?.focus({ preventScroll: true })
      box.current?.select()
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  const close = (name?: string) => {
    if (over.current) return
    over.current = true
    onClose(name)
  }
  return (
    <input
      ref={box}
      aria-label={label}
      placeholder={placeholder}
      value={text}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => document.hasFocus() && close(text.trim() || undefined)}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === "Enter") {
          event.preventDefault()
          event.stopPropagation()
          if (more && text.trim()) {
            onClose(text.trim(), true)
            setText("")
          } else close(text.trim() || undefined)
        } else if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          close()
        }
      }}
      className={className}
    />
  )
}

/** Words that are changed where they stand. The box grows with them and saves when you leave it. */
function Growing({ label, value, readOnly, single, placeholder, onSave, className }: { label: string; value: string; readOnly?: boolean; single?: boolean; placeholder?: string; onSave: (value: string) => void; className?: string }) {
  const [text, setText] = React.useState<string | null>(null)
  const stop = React.useRef(false)
  const save = () => {
    const next = text?.trim()
    setText(null)
    if (stop.current) stop.current = false
    else if (next !== undefined && next !== value) onSave(next)
  }
  return (
    <textarea
      aria-label={label}
      rows={1}
      readOnly={readOnly}
      placeholder={placeholder}
      value={text ?? value}
      onChange={(event) => setText(single ? event.target.value.replace(/\n/g, " ") : event.target.value)}
      onBlur={save}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (single || event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          event.currentTarget.blur()
        } else if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          stop.current = true
          event.currentTarget.blur()
        }
      }}
      className={cn("block resize-none field-sizing-content rounded-[6px] bg-transparent text-ink focus-ring-inset placeholder:text-ink-3 max-md:text-[16px]", !readOnly && "hover:shadow-[0_0_0_1px_var(--line-button)]", className)}
    />
  )
}

function Problem({ title = "This project did not open", text, onRetry, retry = "Try again", calm }: { title?: string; text: string; onRetry?: () => void; retry?: string; calm?: boolean }) {
  return (
    <div role={calm ? undefined : "alert"} className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
      {!calm && <TriangleAlertIcon play="none" className="mb-1 size-6 text-danger-ink" />}
      <h1 className="text-[20px] leading-7 font-medium">{title}</h1>
      <p className="max-w-sm text-ink-2">{text}</p>
      {onRetry && (
        <button type="button" className={cn(calm ? lineButton : mainButton, bigButton, "mt-3")} onClick={onRetry}>
          {retry}
        </button>
      )}
    </div>
  )
}

/** The shape of the page while it loads. */
function Loading() {
  const bone = "animate-pulse rounded-[4px] bg-(--weekend) motion-reduce:animate-none dark:bg-(--strong)"
  return (
    <div role="status" className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <h1 className="sr-only">Loading the project</h1>
      <div aria-hidden className="flex h-[83px] shrink-0 flex-col justify-between border-b border-line px-6 pt-3">
        <div className="flex items-center gap-4">
          <span className={cn(bone, "size-7 rounded-[6px]")} />
          <span className={cn(bone, "h-5 w-44")} />
        </div>
        <div className="flex gap-5 pb-3">
          <span className={cn(bone, "h-3 w-14")} />
          <span className={cn(bone, "h-3 w-8")} />
          <span className={cn(bone, "h-3 w-14")} />
        </div>
      </div>
      <div aria-hidden className="flex h-14 shrink-0 items-center justify-between border-b border-line px-6">
        <span className={cn(bone, "h-7 w-[104px] rounded-[6px]")} />
        <span className={cn(bone, "h-7 w-56 rounded-[6px]")} />
      </div>
      <div aria-hidden className="flex min-h-0 flex-1">
        <div className="w-[241px] shrink-0 border-e border-(--strong) pt-[49px] max-md:hidden">
          {[132, 212, 172, 132].map((height, n) => (
            <div key={n} className="border-b border-(--strong) ps-14 pt-5" style={{ height }}>
              <span className={cn(bone, "block h-3 w-20")} />
            </div>
          ))}
        </div>
        <div className="relative flex-1 overflow-hidden bg-canvas">
          <div className="h-[49px] border-b border-(--strong) bg-surface" />
          {[[3, 20, 0], [9, 26, 1], [32, 14, 2], [36, 22, 3], [20, 18, 5], [44, 24, 6], [60, 16, 7], [12, 30, 8], [34, 12, 9], [52, 26, 11]].map(([x, w, row]) => (
            <span key={row} className={cn(bone, "absolute h-[34px]")} style={{ insetInlineStart: `${x}%`, width: `${w}%`, top: 64 + row * 40 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Where everything goes                                               */
/* ------------------------------------------------------------------ */

type Row = { task: TimelineTask; kids: TimelineTask[] }
type Group = { id: string; title: string; section?: TimelineSection; rows: Row[] }
/** Where a task is drawn. `out` puts its name beside it, `label` is how wide that name is, and `caret` is the arrow that unfolds its parts. */
type Box = { id: string; task: TimelineTask; s: number; e: number; x: number; y: number; w: number; kind: "bar" | "dot" | "gem"; out: boolean; label: number; caret: boolean; lane: string; parent?: string }
/** `lead` is the room above the first row. */
type Lane = { id: string; title: string; section?: TimelineSection; y: number; h: number; lead: number; count: number }
type Tray = { id: string; x: number; y: number; w: number; h: number; missing: number }
type Plan = { lanes: Lane[]; boxes: Box[]; trays: Tray[]; height: number }
type Link = { key: string; from: Box; to: Box; path: string; tip: { x: number; y: number }; mid: { x: number; y: number }; clash: boolean }

const ROW = 40
const BAR = 34
/** The dates above the bars. */
const HEAD = 49
const EDGE = 48
const ZOOMS = ["quarters", "months", "weeks", "days"] as const satisfies TimelineZoom[]
const ZOOM: Record<TimelineZoom, { name: string; px: number }> = { days: { name: "Days", px: 40 }, weeks: { name: "Weeks", px: 24 }, months: { name: "Months", px: 6 }, quarters: { name: "Quarters", px: 2 } }
const [MIN_DAY, MAX_DAY] = [1.8, 48]
const zoomOf = (px: number): TimelineZoom => (px >= 32 ? "days" : px >= 12 ? "weeks" : px >= 3.4 ? "months" : "quarters")

/**
 * Packs the tasks of each section into rows. A task takes the first row where
 * it touches nothing, and the name beside a short bar counts as part of it. An
 * unfolded task keeps the rows under it for its parts.
 */
function arrange(groups: Group[], { dw, origin, unfolded, folded, lead, flat }: { dw: number; origin: number; unfolded: string[]; folded: string[]; lead: number; flat: boolean }): Plan {
  const plan: Plan = { lanes: [], boxes: [], trays: [], height: 0 }
  const make = (task: TimelineTask, lane: string, parts: number, parent?: string): Omit<Box, "y"> & { from: number; to: number } => {
    const { s, e } = spanOf(task)!
    const kind = task.milestone ? "gem" : s === e ? "dot" : "bar"
    const middle = (e - origin + 0.5) * dw
    const x = kind === "bar" ? (s - origin) * dw + 2 : middle - (kind === "gem" ? 8 : 4)
    const w = kind === "bar" ? Math.max(4, (e - s + 1) * dw - 5) : kind === "gem" ? 16 : 8
    const out = kind !== "bar" || w < 88
    const words = Math.min(134, Math.ceil(task.name.length * (kind === "gem" ? 6.9 : 6.35)) + 3 + (task.done ? 14 : 0))
    const label = out ? Math.max(kind === "bar" ? 92 : 76, words + (task.assigneeId && kind !== "gem" ? 28 : 0) + (parts ? 32 : 0)) : 0
    return { id: task.id, task, s, e, x, w, kind, out, label, caret: parts > 0, lane, parent, from: x - (parts ? 24 : 2), to: x + w + (out ? label + 14 : 4) }
  }
  let y = 0
  groups.forEach((group, n) => {
    const head = lead || (n === 0 ? 12 : 0)
    const rows: [number, number][][] = []
    const fits = (row: number, from: number, to: number) => !rows[row]?.some(([a, b]) => from < b && to > a)
    const take = (row: number, from: number, to: number) => (rows[row] ??= []).push([from, to])
    const shown = folded.includes(group.id) && !flat ? NONE : group.rows.flatMap<Row>((row) => (spanOf(row.task) ? row : row.kids.filter(spanOf).map((kid) => ({ task: kid, kids: NONE }))))
    const inOrder = flat ? shown : [...shown].sort((a, b) => spanOf(a.task)!.s - spanOf(b.task)!.s)
    let least = 0
    for (const { task, kids } of inOrder) {
      const box = make(task, group.id, kids.length)
      const open = unfolded.includes(task.id) && kids.length > 0
      if (!open) {
        let row = least
        while (!fits(row, box.from, box.to)) row += 1
        take(row, box.from, box.to)
        if (flat) least = row + 1
        plan.boxes.push({ ...box, y: y + head + row * ROW + 2 })
        continue
      }
      const parts = kids.filter(spanOf).map((kid) => make(kid, group.id, 0, task.id))
      const inside: [number, number][][] = []
      const at = parts.map((part) => {
        let row = 0
        while (inside[row]?.some(([a, b]) => part.from < b && part.to > a)) row += 1
        ;(inside[row] ??= []).push([part.from, part.to])
        return row
      })
      const missing = kids.length - parts.length
      const from = Math.min(box.x, ...parts.map((part) => part.from)) - 8
      const to = Math.max(box.x + Math.min(box.w, 240), ...parts.map((part) => part.to), missing ? box.x + 190 : 0) + 8
      const tall = inside.length + 1
      let row = least
      while (!fits(row, box.from, box.to) || Array.from({ length: tall }, (_, down) => row + 1 + down).some((below) => !fits(below, from, to))) row += 1
      take(row, box.from, box.to)
      for (let down = 1; down <= tall; down += 1) take(row + down, from, to)
      if (flat) least = row + tall + 1
      const top = y + head + row * ROW + 2
      plan.boxes.push({ ...box, y: top }, ...parts.map((part, k) => ({ ...part, y: top + 55 + at[k] * ROW })))
      plan.trays.push({ id: task.id, x: from, y: top + 42, w: to - from, h: inside.length * ROW + 30, missing })
    }
    const h = head + Math.max(1, rows.length) * ROW
    plan.lanes.push({ id: group.id, title: group.title, section: group.section, y, h, lead: head, count: group.rows.length })
    y += h
  })
  plan.height = y
  return plan
}

function linksOf(all: Box[], boxes: Map<string, Box>): Link[] {
  return all.flatMap((to) => (to.task.after ?? []).flatMap((id) => (boxes.has(id) ? connect(boxes.get(id)!, to, all) : [])))
}

/**
 * The way of an arrow from the end of one task to the start of the next. When
 * there is room it takes one bend, at the place where it crosses the fewest
 * bars. When the next one starts too early it goes back through the gap
 * between two rows. A short bar has its name beside it, so its arrow leaves
 * from below, or from above.
 */
function connect(from: Box, to: Box, bars: Box[]): Link {
  const clash = !from.task.done && !to.task.done && to.s < from.e
  const tip = { x: Math.round(to.x - (to.caret ? 17 : to.kind === "gem" ? 3 : 1)), y: to.y + BAR / 2 }
  const end = { x: tip.x - 6, y: tip.y }
  const back = tip.x - 14
  const down = tip.y > from.y + BAR / 2 + 1
  const up = tip.y < from.y + BAR / 2 - 1
  /* The gap between two rows, on the side the arrow comes from. */
  const gap = down ? to.y - 3 : up ? to.y + BAR + 3 : from.y + BAR + 3
  let points: { x: number; y: number }[]
  if (from.out) {
    const x = from.x + from.w / 2
    const start = { x, y: up ? from.y + (from.kind === "gem" ? 7 : 0) : from.y + (from.kind === "gem" ? 27 : BAR) }
    points = (down || up) && tip.x - x >= 10 ? [start, { x, y: end.y }, end] : [start, { x, y: gap }, { x: back, y: gap }, { x: back, y: end.y }, end]
  } else {
    const start = { x: from.x + from.w, y: from.y + BAR / 2 }
    const first = start.x + 12
    if (!down && !up && tip.x - start.x >= 8) points = [start, end]
    else if ((down || up) && back >= first - 2) {
      const cost = (x: number) =>
        bars.reduce((sum, bar) => {
          if (bar.id === from.id || bar.id === to.id) return sum
          const wide = bar.x + bar.w + (bar.out ? bar.label : 0)
          const middle = bar.y + BAR / 2
          const over = x > bar.x - 2 && x < wide + 2 && middle > Math.min(start.y, end.y) + 4 && middle < Math.max(start.y, end.y) - 4
          const along = (Math.abs(middle - start.y) < 4 && bar.x < x && wide > start.x) || (Math.abs(middle - end.y) < 4 && bar.x < end.x && wide > x)
          return sum + (over ? 1 : 0) + (along ? 1 : 0)
        }, 0)
      let [best, least] = [Math.min(first, back), Infinity]
      const step = Math.max(12, (back - first) / 10)
      for (let x = Math.min(first, back); x <= back + 1; x += step) {
        const now = bars.length ? cost(x) : 0
        if (now < least) [best, least] = [x, now]
        if (!now) break
      }
      points = [start, { x: best, y: start.y }, { x: best, y: end.y }, end]
    } else points = [start, { x: first, y: start.y }, { x: first, y: gap }, { x: back, y: gap }, { x: back, y: end.y }, end]
  }
  let mid = points[0]
  let most = -1
  for (let n = 1; n < points.length; n += 1) {
    const long = Math.abs(points[n].x - points[n - 1].x) + Math.abs(points[n].y - points[n - 1].y)
    if (long > most) [most, mid] = [long, { x: (points[n].x + points[n - 1].x) / 2, y: (points[n].y + points[n - 1].y) / 2 }]
  }
  return { key: `${from.id}>${to.id}`, from, to, path: rounded(points), tip, mid, clash }
}

/** A path through some points, with a round corner at each bend. */
function rounded(points: { x: number; y: number }[]) {
  let path = `M${points[0].x} ${points[0].y}`
  for (let n = 1; n < points.length - 1; n += 1) {
    const [a, b, c] = [points[n - 1], points[n], points[n + 1]]
    const one = Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
    const two = Math.abs(c.x - b.x) + Math.abs(c.y - b.y)
    const r = Math.min(10, one / (n === 1 ? 1 : 2), two / (n === points.length - 2 ? 1 : 2))
    const toward = (p: typeof a, long: number) => (long ? `${Math.round((b.x + ((p.x - b.x) / long) * r) * 10) / 10} ${Math.round((b.y + ((p.y - b.y) / long) * r) * 10) / 10}` : `${b.x} ${b.y}`)
    path += `L${toward(a, one)}Q${b.x} ${b.y} ${toward(c, two)}`
  }
  const last = points[points.length - 1]
  return `${path}L${last.x} ${last.y}`
}

/** True when a task starts before a task it waits for is done. With `which` it gives the id of that task. */
function clashOf(task: TimelineTask, byId: Map<string, TimelineTask>, only?: string): boolean
function clashOf(task: TimelineTask, byId: Map<string, TimelineTask>, only: string | undefined, which: true): string | false
function clashOf(task: TimelineTask, byId: Map<string, TimelineTask>, only?: string, which?: boolean) {
  const span = spanOf(task)
  if (!span || task.done) return false
  const id = task.after?.find((id) => {
    const first = byId.get(id)
    const before = first && !first.done && (!only || only === id) ? spanOf(first) : null
    return !!before && span.s < before.e
  })
  return which ? (id ?? false) : !!id
}

/** The chain of tasks that sets the last date: from the one that ends last, back through what it waits for longest. */
function criticalPath(tasks: TimelineTask[]) {
  const byId = new Map(tasks.map((task) => [task.id, task]))
  const end = (task: TimelineTask) => spanOf(task)?.e ?? -Infinity
  const path = new Set<string>()
  let at = tasks.filter((task) => task.after?.some((id) => byId.has(id)) && spanOf(task)).reduce<TimelineTask | undefined>((best, task) => (!best || end(task) > end(best) ? task : best), undefined)
  while (at && !path.has(at.id)) {
    path.add(at.id)
    at = (at.after ?? []).flatMap((id) => byId.get(id) ?? []).reduce<TimelineTask | undefined>((best, task) => (!best || end(task) > end(best) ? task : best), undefined)
  }
  return path
}

type LiveStore = ReturnType<typeof makeLive>
/** Where the pointer is during a drag. Only the few parts that follow it read this, so the rest is not drawn again. */
function makeLive() {
  let now: Live = { dx: 0, dy: 0, x: 0, y: 0 }
  const heard = new Set<() => void>()
  return {
    get: () => now,
    set: (next: Live) => {
      now = next
      heard.forEach((tell) => tell())
    },
    subscribe: (tell: () => void) => {
      heard.add(tell)
      return () => void heard.delete(tell)
    },
  }
}

/* ------------------------------------------------------------------ */
/* Days                                                                */
/* ------------------------------------------------------------------ */

/* A day is a whole number: the days since the start of 1970. So no clock and no time zone gets in between. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const DAY = 86_400_000

const dayOf = (y: number, m: number, d: number) => Math.round(Date.UTC(y, m, d) / DAY)
function toDay(text: string) {
  const [y, m, d] = text.slice(0, 10).split("-").map(Number)
  return dayOf(y, m - 1, d)
}
function partsOf(day: number) {
  const date = new Date(day * DAY)
  return { y: date.getUTCFullYear(), m: date.getUTCMonth(), d: date.getUTCDate() }
}
const fromDay = (day: number) => new Date(day * DAY).toISOString().slice(0, 10)
function toDate(day: number) {
  const { y, m, d } = partsOf(day)
  return new Date(y, m, d)
}
const weekday = (day: number) => (((day + 4) % 7) + 7) % 7
const isOff = (day: number) => weekday(day) === 0 || weekday(day) === 6
const weekOf = (day: number, weekStart: 0 | 1) => day - ((weekday(day) - weekStart + 7) % 7)
/** The first day of the month, the quarter or the year a day is in: 1, 3 or 12 months. */
function unitStart(day: number, months: number) {
  const { y, m } = partsOf(day)
  return dayOf(y, m - (m % months), 1)
}
function addMonths(day: number, by: number) {
  const { y, m } = partsOf(day)
  return dayOf(y, m + by, 1)
}
/** Week 1 has January 1 in it when a week starts on Sunday, and the first Thursday when it starts on Monday. */
function weekNumber(start: number, weekStart: 0 | 1) {
  const at = start + (weekStart ? 3 : 6)
  return Math.floor((at - dayOf(partsOf(at).y, 0, 1)) / 7) + 1
}

/** The first and the last day of a task, or null when it has no date. */
function spanOf(task: Pick<TimelineTask, "start" | "due" | "milestone">) {
  const last = task.due ?? task.start
  if (!last) return null
  const e = toDay(last)
  return { s: task.milestone || !task.start ? e : Math.min(toDay(task.start), e), e }
}
/** A task of one day keeps only its due day. */
function tidy({ start, due }: DaySpan): DaySpan {
  if (!due) return { start: undefined, due: start }
  return { start: start && start < due ? start : undefined, due }
}

const short = (day: number) => `${MONTHS[partsOf(day).m].slice(0, 3)} ${partsOf(day).d}`
/** "Today", "Tomorrow", a weekday for the next days when `near` asks for it, or "Oct 8", with the year when it is another one. */
function sayDay(day: number, today?: number | null, near = false) {
  if (today !== null && today !== undefined) {
    if (day === today) return "Today"
    if (day === today + 1) return "Tomorrow"
    if (day === today - 1) return "Yesterday"
    if (near && day > today && day < today + 7) return WEEKDAYS[weekday(day)]
    if (partsOf(day).y !== partsOf(today).y) return `${short(day)}, ${partsOf(day).y}`
  }
  return short(day)
}
function sayRange({ s, e }: { s: number; e: number }, today: number | null) {
  if (s === e) return sayDay(e, today)
  const [a, b] = [partsOf(s), partsOf(e)]
  const year = today !== null && b.y !== partsOf(today).y ? `, ${b.y}` : ""
  return a.m === b.m && a.y === b.y ? `${short(s)} - ${b.d}${year}` : `${short(s)} - ${short(e)}${year}`
}
/** The days of a week above the track: "20 - 26", or "Sep 27 - 3" when a month ends in it. */
function sayWeek(day: number) {
  const [a, b] = [partsOf(day), partsOf(day + 6)]
  return a.m === b.m ? `${a.d} - ${b.d}` : `${short(day)} - ${b.d}`
}
function sayDue(day: number, today: number | null) {
  const text = sayDay(day, today)
  return `Due ${/^(Today|Tomorrow|Yesterday)$/.test(text) ? text.toLowerCase() : text}`
}
const sayLength = ({ s, e }: { s: number; e: number }) => (e === s ? "1 day" : `${e - s + 1} days`)
function sayProject({ start, due }: TimelineProject, today: number | null) {
  if (!due) return start ? `From ${sayDay(toDay(start), today)}` : ""
  return start ? sayRange({ s: toDay(start), e: toDay(due) }, today) : `Until ${sayDay(toDay(due), today)}`
}
function sayBox(box: Box, today: number | null, person: (id?: string | null) => TimelinePerson | undefined, byId: Map<string, TimelineTask>) {
  const waits = (box.task.after ?? []).flatMap((id) => byId.get(id)?.name ?? [])
  return [box.task.name, box.kind === "gem" && "milestone", sayRange(box, today), person(box.task.assigneeId)?.name, box.task.done && "done", waits.length > 0 && `waits for ${waits.join(" and ")}`, clashOf(box.task, byId) && "starts too early"].filter(Boolean).join(", ")
}
function sayAgo(at: string, now: string) {
  if (!now) return ""
  const minutes = Math.round((new Date(now).getTime() - new Date(at).getTime()) / 60_000)
  if (Number.isNaN(minutes)) return ""
  const day = sayDay(toDay(at), toDay(now))
  if (minutes < 1 || day === "Tomorrow") return "Just now"
  if (minutes < 60) return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`
  if (day === "Today") return `${Math.floor(minutes / 60)} ${minutes < 120 ? "hour" : "hours"} ago`
  return `${day}${at.length > 10 && day === "Yesterday" ? ` at ${at.slice(11, 16)}` : ""}`
}
/** Reads "today", "tomorrow", "Oct 8", "8 Oct", "10/8" and "2026-10-08". */
function parseDay(text: string, today: number | null) {
  const words = text.trim().toLowerCase()
  if (today !== null && (words === "today" || words === "tomorrow" || words === "yesterday")) return today + (words === "today" ? 0 : words === "tomorrow" ? 1 : -1)
  const near = WEEKDAYS.findIndex((name) => words.length > 2 && name.toLowerCase().startsWith(words))
  if (today !== null && near >= 0) return today + ((near - weekday(today) + 7) % 7 || 7)
  const year = today === null ? 2026 : partsOf(today).y
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(words)
  const slash = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/.exec(words)
  const named = /^([a-z]{3,9})\.? (\d{1,2})(?:,? (\d{4}))?$/.exec(words) ?? /^(\d{1,2}) ([a-z]{3,9})\.?(?:,? (\d{4}))?$/.exec(words)
  let [y, m, d] = [year, -1, 0]
  if (iso) [y, m, d] = [Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])]
  else if (slash) [y, m, d] = [Number(slash[3] ?? year), Number(slash[1]) - 1, Number(slash[2])]
  else if (named) {
    const [name, number] = /^\d/.test(named[1]) ? [named[2], named[1]] : [named[1], named[2]]
    ;[y, m, d] = [Number(named[3] ?? year), MONTHS.findIndex((month) => month.toLowerCase().startsWith(name)), Number(number)]
  }
  if (m < 0 || m > 11 || d < 1) return
  const day = dayOf(y, m, d)
  return partsOf(day).m === m ? day : undefined
}

const two = (n: number) => String(n).padStart(2, "0")
function minuteNow() {
  const date = new Date()
  return `${localDay(date)}T${two(date.getHours())}:${two(date.getMinutes())}`
}
/** The day the app gave, or the time of the browser once it runs. */
function useNow(given?: string) {
  const inherited = React.useContext(NowContext)
  const fixed = given ?? inherited
  const [clock, setClock] = React.useState("")
  React.useEffect(() => {
    if (fixed) return
    const read = () => setClock(minuteNow())
    const first = setTimeout(read)
    const each = setInterval(read, 30_000)
    return () => {
      clearTimeout(first)
      clearInterval(each)
    }
  }, [fixed])
  return fixed ?? clock
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const personPaint = (person: TimelinePerson): PaintName => person.color ?? PAINTS[[...person.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 11]
const isLate = (task: TimelineTask, today: number | null) => !task.done && today !== null && (spanOf(task)?.e ?? Infinity) < today
const safe = (href: string) => (/^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : undefined)
const pick = <T extends object>(from: T, like: Partial<T>) => Object.fromEntries(Object.keys(like).map((key) => [key, from[key as keyof T]])) as Partial<T>
const countFilter = (filter: TimelineFilter) => [filter.done !== "all", filter.mine, filter.due, filter.person, filter.priority, filter.section].filter(Boolean).length

function matches(task: TimelineTask, filter: TimelineFilter, me: string | undefined, today: number | null, weekStart: 0 | 1) {
  if (filter.done !== "all" && !!task.done !== (filter.done === "done")) return false
  if (filter.mine && task.assigneeId !== me) return false
  if (filter.person && (task.assigneeId ?? "none") !== filter.person) return false
  if (filter.priority && (task.priority ?? "none") !== filter.priority) return false
  if (filter.section && task.sectionId !== filter.section) return false
  if (filter.due && today !== null) {
    const from = weekOf(today, weekStart) + (filter.due === "next" ? 7 : 0)
    const span = spanOf(task)
    if (!span || span.e < from || span.e > from + 6) return false
  }
  return true
}
function compare(a: TimelineTask, b: TimelineTask, by: TimelineSort, people: TimelinePerson[]) {
  const due = (task: TimelineTask) => spanOf(task)?.e ?? Infinity
  const first = due(a) === due(b) ? 0 : due(a) - due(b)
  if (by === "name") return a.name.localeCompare(b.name)
  if (by === "person") {
    const name = (task: TimelineTask) => people.find((one) => one.id === task.assigneeId)?.name ?? "￿"
    return name(a).localeCompare(name(b)) || first
  }
  if (by === "priority") {
    const rank = (task: TimelineTask) => (task.priority ? Object.keys(PRIORITY).indexOf(task.priority) : 9)
    return rank(a) - rank(b) || first
  }
  return first
}

/**
 * The one another goes above, or null for the end, on the list as it is when
 * the move is shown or saved. `all` is the list it is moved in, and `near` says
 * which of the others share its group. It is the first one that was under it
 * and is still there, as an older move can have failed by then.
 */
function spotOf<T extends { id: string }>(all: T[], id: string, before: string | null, near: (other: T) => boolean = () => true) {
  const others = all.filter((item) => item.id !== id)
  const from = before === null ? -1 : others.findIndex((item) => item.id === before)
  const below = from < 0 ? [] : others.slice(from).filter(near).map((item) => item.id)
  return (list: T[], now: (id: string) => string) => below.map(now).find((other) => list.some((item) => item.id === other && near(item))) ?? null
}
type SpotOf<T> = ReturnType<typeof spotOf<T & { id: string }>>
/** Puts one in its spot. */
function placeItem<T extends { id: string }>(id: string, spot: SpotOf<T>, values?: Partial<T>) {
  return (list: T[], now: (id: string) => string) => {
    const own = list.find((item) => item.id === now(id))
    if (!own) return list
    const rest = list.filter((item) => item !== own)
    const under = spot(rest, now)
    rest.splice(under === null ? rest.length : rest.findIndex((item) => item.id === under), 0, { ...own, ...values })
    return rest
  }
}
/** The saved list of tasks. The links between tasks follow when the server gives one of them its id. */
function useTasks(defaultItems: TimelineTask[], onChange: ((tasks: TimelineTask[]) => void) | undefined, sections: { idNow: (id: string) => string; currentId: (id: string) => string }) {
  const list = useSavedList<TimelineTask>({ defaultItems, onChange: (tasks) => onChange?.(withIds(tasks, list.currentId, sections.currentId)) })
  return {
    ...list,
    items: withIds(list.items, list.idNow, sections.idNow),
    current: () => withIds(list.current(), list.currentId, sections.currentId),
  }
}

/** The same tasks, with the newest id in everything that points to a task or a section. */
function withIds(list: TimelineTask[], task: (id: string) => string, section: (id: string) => string) {
  let changed = false
  const next = list.map((one) => {
    const same = section(one.sectionId) === one.sectionId && (!one.parentId || task(one.parentId) === one.parentId) && (one.after ?? NONE).every((id) => task(id) === id)
    if (same) return one
    changed = true
    return { ...one, sectionId: section(one.sectionId), ...(one.parentId && { parentId: task(one.parentId) }), ...(one.after && { after: one.after.map(task) }) }
  })
  return changed ? next : list
}

/** The list itself when no id changed, so what is worked out from it can be kept. */
const newest = (ids: string[], now: (id: string) => string) => (ids.some((id) => now(id) !== id) ? ids.map(now) : ids)
const flip = (ids: string[], id: string) => (ids.includes(id) ? ids.filter((one) => one !== id) : [...ids, id])

/** Adds one in the same way. One that is there already stays where it is. */
function insertItem<T extends { id: string }>(item: T, spot: SpotOf<T>) {
  return (list: T[], now: (id: string) => string) => {
    const id = now(item.id)
    return list.some((other) => other.id === id) ? list : placeItem<T>(item.id, spot)([...list, { ...item, id }], now)
  }
}

/** Arrow keys walk a row of tabs. */
function walkTabs(event: React.KeyboardEvent<HTMLElement>) {
  const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
  if (!step) return
  event.preventDefault()
  const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")]
  const next = tabs[(tabs.indexOf(event.target as HTMLElement) + step * (getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1) + tabs.length) % tabs.length]
  next?.focus()
  next?.click()
}

/** Whether a media query holds. On the server it says yes, so the wide page is what comes first. */
function useMedia(query: string) {
  const subscribe = React.useCallback(
    (tell: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener("change", tell)
      return () => list.removeEventListener("change", tell)
    },
    [query]
  )
  return React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true)
}
