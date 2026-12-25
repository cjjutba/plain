"use client"

import "@fontsource-variable/public-sans"

import * as React from "react"

import { attempt, followLink, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, useSavedList, type Created, type Failed } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { BellIcon } from "@/components/icons/bell"
import { BookmarkIcon } from "@/components/icons/bookmark"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { CloudAlertIcon } from "@/components/icons/cloud-alert"
import { ColumnsIcon } from "@/components/icons/columns"
import { ExpandIcon } from "@/components/icons/expand"
import { FileTextIcon } from "@/components/icons/file-text"
import { FolderIcon } from "@/components/icons/folder"
import { FolderPlusIcon } from "@/components/icons/folder-plus"
import { HistoryIcon } from "@/components/icons/history"
import { HomeIcon } from "@/components/icons/home"
import type { IconProps } from "@/components/icons/icon"
import { LineChartIcon } from "@/components/icons/line-chart"
import { ListIcon } from "@/components/icons/list"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { MegaphoneIcon } from "@/components/icons/megaphone"
import { MessageIcon } from "@/components/icons/message"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { SearchIcon } from "@/components/icons/search"
import { SmileIcon } from "@/components/icons/smile"
import { StarIcon } from "@/components/icons/star"
import { TrashIcon } from "@/components/icons/trash"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * The home of a small company: the projects people starred, the ones they were
 * in last, the days ahead and what is theirs to do, all in the middle of a pale
 * green page. A project opens as a sheet of paper with its tools as cards. A
 * box at the top jumps anywhere, a bar at the bottom holds your own things.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --page is the green, --canvas the panel on it, --surface the paper. --title
 * is the red of the tools, --cream the box of the curve, --chip the small
 * labels behind a to-do, --dark the chosen button, --pick the row pointed at.
 */
const look = [
  "font-['Public_Sans_Variable',system-ui,sans-serif]",
  "[--page:#f5faf6] [--canvas:#edf2ee] [--surface:#ffffff] [--popover:#ffffff] [--field:#ffffff] [--fill:#f2f5f3] [--hover:#e9eeeb] [--raised:#ffffff]",
  "[--ink:#2c373e] [--ink-2:#5b676e] [--ink-3:#626d73] [--line:#e1e6e2] [--line-soft:#edf0ee] [--line-strong:#cfd6d2] [--line-field:#8a9499] [--radius:10px] [--card-radius:18px] [--edge:#7b868c] [--switch-off:#7b868c]",
  "[--brand:#1f6dc8] [--brand-ink:#ffffff] [--focus:#1f6dc8] [--link:#1a63b8] [--title:#a3260f] [--dark:#2c373e] [--dark-ink:#ffffff]",
  "[--cream:#fbf7f1] [--chip:#f9f5f0] [--curve:#a7a49e] [--pick:#dff2fd] [--pick-line:#7cc3f2] [--today:#fdf8e3] [--tag:#f8e39a] [--pill:#fdebd0] [--hot:#c43d17] [--hot-ink:#ffffff] [--new:#a34a08] [--gold:#e9ad2e] [--star-off:#c3cac6]",
  "[--good:#17804a] [--risk:#b98600] [--worry:#cc3b28] [--ok-ink:#146c3e] [--danger:#cc3b28] [--danger-ink:#b22f1e] [--access:#cfe8fc] [--access-ink:#1c3a52]",
  "[--paper:0_0_40px_rgb(30_60_45/0.09)] [--elev-card:0_0_0_0_transparent] [--elev-pop:0_12px_40px_rgb(30_50_40/0.2),0_2px_8px_rgb(30_50_40/0.08)] [--lift:0_14px_34px_rgb(30_50_40/0.26),0_3px_8px_rgb(30_50_40/0.12)]",
  "dark:[--page:#0c1a14] dark:[--canvas:#12241b] dark:[--surface:#172b21] dark:[--popover:#1c3328] dark:[--field:#12241b] dark:[--fill:#1f372b] dark:[--hover:#294536] dark:[--raised:#294536]",
  "dark:[--ink:#eaf3ed] dark:[--ink-2:#a9bdb1] dark:[--ink-3:#9fb3a7] dark:[--line:#294235] dark:[--line-soft:#21382c] dark:[--line-strong:#3b5a49] dark:[--line-field:#6f8a7b] dark:[--edge:#829c8e] dark:[--switch-off:#829c8e]",
  "dark:[--brand:#69b1f5] dark:[--brand-ink:#0a1c2c] dark:[--focus:#69b1f5] dark:[--link:#86c1f8] dark:[--title:#ff9d82] dark:[--dark:#eaf3ed] dark:[--dark-ink:#12241b]",
  "dark:[--cream:#1d3227] dark:[--chip:#21392d] dark:[--curve:#7f9487] dark:[--pick:#1b4051] dark:[--pick-line:#3f86ab] dark:[--today:#35391d] dark:[--tag:#5e5419] dark:[--pill:#4a3818] dark:[--hot:#ff8d66] dark:[--hot-ink:#2b0f05] dark:[--new:#ffb37d] dark:[--gold:#f0bd4c] dark:[--star-off:#587062]",
  "dark:[--good:#46bd7f] dark:[--risk:#e2b13a] dark:[--worry:#f27a66] dark:[--ok-ink:#7bd9a5] dark:[--danger:#f27a66] dark:[--danger-ink:#ff9d8d] dark:[--access:#1e4560] dark:[--access-ink:#cfe8fc]",
  "dark:[--paper:0_0_40px_rgb(0_0_0/0.35)] dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.06),0_16px_44px_rgb(0_0_0/0.6)] dark:[--lift:0_0_0_1px_rgb(255_255_255/0.08),0_16px_40px_rgb(0_0_0/0.6)]",
  "[--face-1:#45606e] [--face-2:#a8347f] [--face-3:#1d7a55] [--face-4:#8c5312] [--face-5:#5f4bc4] [--face-6:#b23a2b] [--face-7:#1c6f96] [--face-8:#7b3f9e]",
  "[--face-9:#64701a] [--kind-talk:#2577c9] [--kind-done:#1f8450] [--kind-file:#9a6c00] [--kind-event:#c23f8f] [--kind-card:#b85a0c] [--kind-ask:#6b5bd6] [--kind-chat:#0f7f84]",
  "[--kind-project:#5b676e] [--notice-bad:#a82a1a]",
]

/** The papers of the page, under the drop on the first page. Green is the one it starts with. */
const TINTS: Record<HomeTint, string> = {
  green: "",
  blue: "[--page:#f5f9ff] [--canvas:#ebf0f8] dark:[--page:#0c1622] dark:[--canvas:#121f2e]",
  cream: "[--page:#fffaf5] [--canvas:#f6f0ea] dark:[--page:#1a150e] dark:[--canvas:#241d14]",
  pink: "[--page:#fff6f6] [--canvas:#f7ecec] dark:[--page:#1c1113] dark:[--canvas:#27191b]",
  purple: "[--page:#faf7ff] [--canvas:#f1ecf8] dark:[--page:#15111d] dark:[--canvas:#1f192a]",
}

/** The top of a card, its paper and its rim. --bar is also the dot of a list, so it keeps 3 to 1 on both papers. */
const HUES: Record<HomeHue, string> = {
  blue: "[--bar:#3b8ee6] [--tint:#eaf4fd] [--rim:#b5d6f3] dark:[--tint:#1a3448] dark:[--rim:#2f5876]",
  yellow: "[--bar:#c48f12] [--tint:#fbf3cf] [--rim:#ead68a] dark:[--tint:#3b371b] dark:[--rim:#6a602c]",
  purple: "[--bar:#9a6bf2] [--tint:#f2edfd] [--rim:#d2c0f7] dark:[--tint:#2f2a48] dark:[--rim:#554a80]",
  orange: "[--bar:#e07b1c] [--tint:#fdeed9] [--rim:#f1c999] dark:[--tint:#432d18] dark:[--rim:#784f28]",
  green: "[--bar:#1f9d5c] [--tint:#e8f6ee] [--rim:#acdcc1] dark:[--tint:#1a4030] dark:[--rim:#317053]",
  pink: "[--bar:#d757a5] [--tint:#fcebf5] [--rim:#f0bcdb] dark:[--tint:#432539] dark:[--rim:#793f66]",
  teal: "[--bar:#109a9f] [--tint:#e3f5f5] [--rim:#a2dadb] dark:[--tint:#143e41] dark:[--rim:#286d70]",
  red: "[--bar:#e2563d] [--tint:#fdebe7] [--rim:#f5bfb3] dark:[--tint:#45251f] dark:[--rim:#7b4035]",
}
const HUE_NAMES = Object.keys(HUES) as HomeHue[]

/** Behind white initials, 4.5 to 1. */
const FACES = ["bg-(--face-1)", "bg-(--face-2)", "bg-(--face-3)", "bg-(--face-4)", "bg-(--face-5)", "bg-(--face-6)", "bg-(--face-7)", "bg-(--face-8)", "bg-(--face-9)"]

/* A page rises like a sheet put on the desk. What you ticked off fades and the
   rows under it close up. A cheer pops. Keys show while Shift is held. */
const MOTION = `
@keyframes meadow-page{from{opacity:0;transform:translateY(14px)}}
@keyframes meadow-up{from{transform:translateY(100%)}}
@keyframes meadow-side{from{transform:translateX(100%)}}
@keyframes meadow-in{from{opacity:0;transform:translateY(5px)}}
@keyframes meadow-pop{from{opacity:0;transform:scale(.7)}}
@keyframes meadow-notice{from{opacity:0;transform:translateY(12px)}}
@keyframes meadow-gone{0%,55%{opacity:1}80%{opacity:0;grid-template-rows:1fr}to{opacity:0;grid-template-rows:0fr}}
@keyframes meadow-wait{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){[data-meadow],[data-meadow] *{animation-duration:1ms!important;transition-duration:1ms!important}}
`

export type HomeTint = "green" | "blue" | "cream" | "pink" | "purple"
export type HomeHue = "blue" | "yellow" | "purple" | "orange" | "green" | "pink" | "teal" | "red"
export type HomePerson = { id: string; name: string; /** What they do, after their name on a comment. */ role?: string }
export type HomeTool = "messages" | "todos" | "files" | "chat" | "schedule" | "cards" | "questions"
export type HomeProject = {
  id: string
  name: string
  about?: string | null
  /** Who it is for, over the name. */
  client?: string | null
  /** Colours the top of its card. Without it the card is white. */
  hue?: HomeHue | null
  people: string[]
  /** Open to the whole company. */
  everyone?: boolean
  /** Starred projects come first on the home page, in the order of the list. */
  starred?: boolean
  /** ISO. When you were last in it. */
  visitedAt?: string
  /** Days, yyyy-mm-dd. */
  starts?: string | null
  ends?: string | null
  /** Its cards, in order. */
  tools?: HomeTool[]
}
export type HomeList = { id: string; projectId: string; name: string; hue?: HomeHue; /** Shown as a dot on the curve. */ onCurve?: boolean }
export type HomeTodo = {
  id: string
  /** The list it is in. */
  listId: string
  title: string
  people?: string[]
  /** A day, yyyy-mm-dd. */
  due?: string | null
  notes?: string | null
  /** Who ticked it off, and when. */
  done?: { by: string; at: string } | null
  /** Who added it. */
  by?: string
  /** On top of your own tasks. */
  next?: boolean
}
export type HomeMessage = { id: string; projectId: string; title: string; /** Such as "Announcement". */ kind?: string | null; by: string; at: string; /** Plain text. Blank lines, **bold**, "- " lists and links are drawn. */ text: string }
/** Words somebody wrote on something: a message, a to-do, a question, a direct talk, or a project, which is its chat. */
export type HomeComment = { id: string; /** The id of what it is on. */ on: string; by: string; at: string; text: string }
/** A few words or an emoji under a message or a comment. */
export type HomeCheer = { id: string; on: string; by: string; text: string }
export type HomeEvent = { id: string; projectId: string; title: string; /** yyyy-mm-dd */ day: string; /** 14:30. Without it, all day. */ from?: string; to?: string; people?: string[] }
export type HomeFile = { id: string; projectId: string; name: string; kind: "folder" | "document" | "sheet" | "picture"; /** "3 items" or "Mei T., Jun 4". */ info?: string; hue?: HomeHue; href?: string }
/** A column of a project's cards. The one without a colour is the box they start in. */
export type HomeColumn = { id: string; projectId: string; name: string; hue?: HomeHue; count: number }
/** A question the project asks everyone. The answers are comments on its id. */
export type HomeQuestion = { id: string; projectId: string; text: string; /** "Every Friday at 16:00". */ when: string }
/** Where the lists of a project stood on the curve, 0 to 100. The newest one counts. */
export type HomeCurve = { id: string; projectId: string; by: string; at: string; spots: Record<string, number>; note?: string }
export type HomeMood = "good" | "risk" | "worry"
/** How far along a project is, 0 to 100, and how it feels. The newest one counts. */
export type HomeProgress = { id: string; projectId: string; by: string; at: string; value: number; mood: HomeMood; note?: string }
export type HomeKind = "message" | "todo" | "done" | "comment" | "file" | "event" | "card" | "question" | "chat" | "progress" | "curve" | "people" | "project"
export type HomeActivity = { id: string; by: string; at: string; projectId: string; kind: HomeKind; /** "posted a message:" */ did: string; /** The words of the link. */ what?: string; place?: HomePlace }
export type HomeNews = { id: string; kind: HomeKind; title: string; text?: string; by?: string; at: string; projectId?: string; count?: number; read?: boolean; place?: HomePlace }
/** You and one or more others. What was said is in the comments, on its id. */
export type HomeTalk = { id: string; people: string[]; unread?: number }
export type HomeBookmark = { /** The id of a message, a to-do or a project. */ id: string; at?: string }

export type HomePage = "home" | "activity" | "project" | "messages" | "message" | "write" | "todos" | "todo" | "chat" | "schedule"
/** A page, and the id of the project, the message or the to-do on it. */
export type HomePlace = { page: HomePage; id?: string }
export type HomeMine = "tasks" | "events" | "bookmarks" | "activity" | "notes"
export type HomeOpen = "jump" | "news" | "progress" | "new-project"

type Shown = HomeOpen | "edit-project"
type Sign = React.ComponentType<IconProps>
type Notice = { id: number; text: string; bad?: boolean; undo?: () => void }

const NONE: never[] = []
const TOOLS: Record<HomeTool, { name: string; what: string; icon: Sign; page?: HomePage }> = {
  messages: { name: "News", what: "Post news and talk it over in one place", icon: MegaphoneIcon, page: "messages" },
  todos: { name: "Work lists", what: "Lists of work, who does it and by when", icon: ListChecksIcon, page: "todos" },
  files: { name: "Papers", what: "Keep papers, sheets and pictures together", icon: FileTextIcon },
  chat: { name: "Chat", what: "Quick talk, all day", icon: MessageIcon, page: "chat" },
  schedule: { name: "Schedule", what: "Dates everyone has to know", icon: CalendarIcon, page: "schedule" },
  cards: { name: "Columns", what: "Follow work from column to column", icon: ColumnsIcon },
  questions: { name: "Team questions", what: "Ask the team the same thing every week", icon: CircleHelpIcon },
}
const TOOL_NAMES = Object.keys(TOOLS) as HomeTool[]
const KINDS: Record<HomeKind, { icon: Sign; tone: string }> = {
  message: { icon: MegaphoneIcon, tone: "bg-(--kind-talk)" },
  comment: { icon: MessageIcon, tone: "bg-(--kind-talk)" },
  progress: { icon: LineChartIcon, tone: "bg-(--kind-talk)" },
  curve: { icon: LineChartIcon, tone: "bg-(--kind-talk)" },
  todo: { icon: ListIcon, tone: "bg-(--kind-done)" },
  done: { icon: CheckIcon, tone: "bg-(--kind-done)" },
  people: { icon: UserIcon, tone: "bg-(--kind-done)" },
  file: { icon: FileTextIcon, tone: "bg-(--kind-file)" },
  event: { icon: CalendarIcon, tone: "bg-(--kind-event)" },
  card: { icon: ColumnsIcon, tone: "bg-(--kind-card)" },
  question: { icon: CircleHelpIcon, tone: "bg-(--kind-ask)" },
  chat: { icon: MessageIcon, tone: "bg-(--kind-chat)" },
  project: { icon: FolderIcon, tone: "bg-(--kind-project)" },
}
const MOODS: Record<HomeMood, { name: string; tone: string }> = {
  good: { name: "On track", tone: "[--mood:var(--good)]" },
  risk: { name: "Some risk", tone: "[--mood:var(--risk)]" },
  worry: { name: "Worried", tone: "[--mood:var(--worry)]" },
}
const MINE: { id: HomeMine; name: string; short: string; key: string; icon: Sign }[] = [
  { id: "tasks", name: "My tasks", short: "Tasks", key: "T", icon: ListChecksIcon },
  { id: "events", name: "My events", short: "Events", key: "E", icon: CalendarIcon },
  { id: "bookmarks", name: "My bookmarks", short: "Saved", key: "B", icon: BookmarkIcon },
  { id: "activity", name: "My activity", short: "Activity", key: "Y", icon: HistoryIcon },
  { id: "notes", name: "My notes", short: "Notes", key: "N", icon: PencilIcon },
]
const CHEERS = ["👍", "👏", "🎉", "❤️", "😂", "👀", "💯", "🙏"]
/** A cheer is short: a word or two. */
const CHEER_MAX = 16
const KEYS: [keys: string, what: string][] = [
  ["Shift J", "Search or jump. Cmd or Ctrl with J or K does it too"],
  ["Shift H", "Home"],
  ["Shift 1", "All activity"],
  ["Shift T", "My tasks"],
  ["Shift E", "My events"],
  ["Shift B", "My bookmarks"],
  ["Shift Y", "My activity"],
  ["Shift N", "My notes"],
  ["Shift S", "What is new"],
  ["Shift G", "Back to the project"],
  ["Shift M", "New: a project, a to-do, a message or an event"],
  ["Shift F", "Filter this page"],
  ["Shift C", "Write a comment"],
  ["Shift D", "Tick off the to-do that is open"],
  ["Alt and an arrow", "Move the project or the to-do that has the focus"],
  ["Escape", "Close what is on top"],
]

export type MeadowHomeScreenProps = {
  /** The person who is signed in. */
  me?: HomePerson
  /** Everyone, you too. */
  people?: HomePerson[]
  defaultProjects?: HomeProject[]
  defaultLists?: HomeList[]
  defaultTodos?: HomeTodo[]
  defaultMessages?: HomeMessage[]
  /** What people wrote on messages, to-dos, questions and direct talks, and in the chat of a project. */
  defaultComments?: HomeComment[]
  defaultCheers?: HomeCheer[]
  defaultEvents?: HomeEvent[]
  defaultCurves?: HomeCurve[]
  defaultProgress?: HomeProgress[]
  defaultNews?: HomeNews[]
  defaultTalks?: HomeTalk[]
  defaultBookmarks?: HomeBookmark[]
  defaultNotes?: string
  activity?: HomeActivity[]
  files?: HomeFile[]
  columns?: HomeColumn[]
  questions?: HomeQuestion[]
  /** The time it is, ISO. It runs on from there. Without it, the time of the newest activity. */
  now?: string
  /** Where the clock is, such as "Europe/Lisbon". */
  timeZone?: string
  loading?: boolean
  /** Why the page could not be loaded. */
  error?: string
  onRetry?: () => void
  onCreateProject?: (project: HomeProject) => Created<HomeProject>
  onUpdateProject?: (id: string, values: Partial<HomeProject>) => SaveAnswer
  /** The ids of all projects in their new order. */
  onOrderProjects?: (ids: string[]) => SaveAnswer
  onCreateList?: (list: HomeList) => Created<HomeList>
  onUpdateList?: (id: string, values: Partial<HomeList>) => SaveAnswer
  onCreateTodo?: (todo: HomeTodo) => Created<HomeTodo>
  onUpdateTodo?: (id: string, values: Partial<HomeTodo>) => SaveAnswer
  onDeleteTodo?: (id: string) => SaveAnswer
  /** The ids of one list in their new order. */
  onOrderTodos?: (listId: string, ids: string[]) => SaveAnswer
  onCreateMessage?: (message: HomeMessage) => Created<HomeMessage>
  onUpdateMessage?: (id: string, values: Partial<HomeMessage>) => SaveAnswer
  /** Words on a message, a to-do, a question, a talk or in a chat. `on` says where. */
  onComment?: (comment: HomeComment) => Created<HomeComment>
  onUpdateComment?: (id: string, text: string) => SaveAnswer
  onDeleteComment?: (id: string) => SaveAnswer
  onCheer?: (cheer: HomeCheer) => Created<HomeCheer>
  onDeleteCheer?: (id: string) => SaveAnswer
  onCreateEvent?: (event: HomeEvent) => Created<HomeEvent>
  onMoveCurve?: (curve: HomeCurve) => Created<HomeCurve>
  onProgress?: (progress: HomeProgress) => Created<HomeProgress>
  onReadNews?: (ids: string[], read: boolean) => SaveAnswer
  onReadTalk?: (id: string) => SaveAnswer
  /** Start a talk with somebody. */
  onCreateTalk?: (talk: HomeTalk) => Created<HomeTalk>
  onBookmark?: (id: string, on: boolean) => SaveAnswer
  onSaveNotes?: (text: string) => SaveAnswer
  onTintChange?: (tint: HomeTint) => void
  defaultTint?: HomeTint
  /** The page it starts on. */
  defaultPlace?: HomePlace
  /** Called with each new page, to keep the address in step. */
  onPlaceChange?: (place: HomePlace) => void
  /** One of your own things, open over the page. */
  defaultMine?: HomeMine
  /** A window to start with. */
  defaultOpen?: HomeOpen
  /** What is already typed in the box that jumps. */
  defaultSearch?: string
  /** A day to pick in the small calendar, yyyy-mm-dd. Without it, today. */
  defaultDay?: string
  /** Where a tool that has no page here goes: the files, the cards, the questions. Without it those titles are no links. */
  toolHref?: (projectId: string, tool: HomeTool) => string
  /** Links in the menu under your face. */
  links?: { label: string; href: string }[]
  /** Shows Invite people on the first page. */
  inviteHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** The name of the company, on top of the projects. */
  company?: string
  appName?: string
  logo?: React.ReactNode
  className?: string
}

const NOBODY: HomePerson = { id: "me", name: "You" }
const HOME: HomePlace = { page: "home" }

/* ------------------------------------------------------------- the screen */

export function MeadowHomeScreen(props: MeadowHomeScreenProps) {
  const { loading, error, onRetry, defaultPlace = HOME, defaultMine, defaultOpen, defaultSearch = "", defaultTint = "green", defaultDay, onPlaceChange, onTintChange, appName = "Plain", logo, className } = props
  const [tint, setTint] = React.useState(defaultTint)
  const [place, setPlace] = React.useState(defaultPlace)
  const [mine, setMine] = React.useState<HomeMine | null>(defaultMine ?? null)
  const [open, setOpen] = React.useState<Shown | null>(defaultOpen ?? null)
  const [talk, setTalk] = React.useState<string | null>(null)
  const [search, setSearch] = React.useState(defaultSearch)
  const [help, setHelp] = React.useState(false)
  const [caps, setCaps] = React.useState(false)
  const [notice, setNotice] = React.useState<Notice | null>(null)
  const [heard, setHeard] = React.useState("")
  const root = React.useRef<HTMLDivElement>(null)
  const scroller = React.useRef<HTMLDivElement>(null)
  const homeTop = React.useRef(0)
  const from = React.useRef<HTMLElement | null>(null)
  const count = React.useRef(0)

  const say = React.useCallback((text: string, more?: Omit<Notice, "id" | "text">) => {
    count.current += 1
    setNotice({ id: count.current, text, ...more })
  }, [])
  React.useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), notice.undo || notice.bad ? 7000 : 3200)
    return () => clearTimeout(timer)
  }, [notice])

  const work = useWork(props, say)

  const go = React.useCallback(
    (next: HomePlace) => {
      if (scroller.current && root.current?.dataset.page === "home") homeTop.current = scroller.current.scrollTop
      setMine(null)
      setOpen((was) => (was === "news" && window.innerWidth >= 1180 ? was : null))
      setPlace(next)
      onPlaceChange?.(next)
      requestAnimationFrame(() => {
        scroller.current?.scrollTo({ top: next.page === "home" ? homeTop.current : 0 })
        /* A page that starts with a field keeps the cursor in it. */
        if (document.activeElement?.matches("main input, main textarea")) return
        root.current?.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true })
      })
    },
    [onPlaceChange]
  )
  /** Opens one of the things of the bottom bar, or closes it. */
  const toggle = React.useCallback((id: HomeMine) => {
    const at = document.activeElement as HTMLElement | null
    if (!at?.closest("[role=dialog]")) from.current = at
    setOpen((was) => (window.innerWidth < 768 ? null : was))
    setMine((was) => (was === id ? null : id))
  }, [])
  const closeMine = React.useCallback(() => {
    setMine(null)
    /* The page under it wakes up first. */
    requestAnimationFrame(() => {
      const back = from.current?.isConnected && from.current !== document.body ? from.current : root.current?.querySelector<HTMLElement>("[data-title]")
      back?.focus({ preventScroll: true })
    })
  }, [])
  const news = React.useCallback((on?: boolean, talkId: string | null = null) => {
    setTalk(talkId)
    setMine((was) => (window.innerWidth < 768 ? null : was))
    setOpen((was) => ((on ?? was !== "news") ? "news" : null))
  }, [])

  const project = work.projectOf(place)

  /* The keys of the whole screen. A field keeps what is typed in it. */
  const keys = React.useRef<(event: KeyboardEvent) => void>(() => {})
  React.useLayoutEffect(() => {
    keys.current = (event) => {
      const at = event.target as HTMLElement
      const here = root.current?.contains(at) || at === document.body
      const command = event.metaKey || event.ctrlKey
      if (command && !event.altKey && !event.shiftKey && (event.key === "j" || event.key === "k") && !document.querySelector("[role=dialog][data-state=open]")) {
        event.preventDefault()
        setOpen("jump")
        return
      }
      if (!here || event.defaultPrevented) return
      if (event.key === "Escape") {
        if (mine) closeMine()
        else if (open === "news" && !at.closest("input,textarea")) news(false)
        return
      }
      if (!event.shiftKey || command || event.altKey || at.closest("input,textarea,select,[contenteditable]")) return
      const page = root.current
      const press = (name: string) => {
        const all = page?.querySelectorAll<HTMLElement>(`[data-key=${name}]`)
        const last = all?.[all.length - 1]
        if (last?.matches("input,textarea")) last.focus()
        else last?.click()
        return !!last
      }
      const my = MINE.find((m) => m.key === event.key.toUpperCase())
      const act: Record<string, () => unknown> = {
        J: () => setOpen("jump"),
        H: () => go(HOME),
        "1": () => go({ page: "activity" }),
        "!": () => go({ page: "activity" }),
        S: () => news(),
        G: () => project && go({ page: "project", id: project.id }),
        M: () => press("new"),
        F: () => press("filter"),
        C: () => press("comment"),
        D: () => press("done"),
      }
      const run = my ? () => toggle(my.id) : act[event.key.toUpperCase()]
      if (!run) return
      event.preventDefault()
      run()
    }
  })
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const down = (event: KeyboardEvent) => {
      clearTimeout(timer)
      const typing = (event.target as HTMLElement).closest?.("input,textarea,select,[contenteditable]")
      if (event.key === "Shift" && !event.repeat && !typing) timer = setTimeout(() => setCaps(true), 420)
      keys.current(event)
    }
    const up = () => {
      clearTimeout(timer)
      setCaps(false)
    }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    window.addEventListener("pointerdown", up)
    window.addEventListener("blur", up)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
      window.removeEventListener("pointerdown", up)
      window.removeEventListener("blur", up)
    }
  }, [])

  const home: Home = { ...work, place, go, caps, say, hear: setHeard, news, openWindow: setOpen, tint, inviteHref: props.inviteHref, links: props.links ?? NONE, onNavigate: props.onNavigate, toolHref: props.toolHref, company: props.company ?? appName }
  const nextTint = () => {
    const all = Object.keys(TINTS) as HomeTint[]
    const next = all[(all.indexOf(tint) + 1) % all.length]
    setTint(next)
    onTintChange?.(next)
    setHeard(`The page is ${next} now`)
  }

  return (
    <TooltipProvider delayDuration={500}>
      <HomeContext value={home}>
        <div
          ref={root}
          data-meadow=""
          data-density="comfortable"
          data-page={place.page}
          className={cn(look, TINTS[tint], "relative isolate flex h-svh min-h-0 flex-col overflow-hidden bg-page text-[14px] text-ink antialiased transition-colors duration-300", className)}
        >
          <style>{MOTION}</style>
          <Top appName={appName} logo={logo} onJump={() => setOpen("jump")} />
          <div className="relative flex min-h-0 flex-1">
            <main ref={scroller} data-scroller="" inert={!!mine} className="relative min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable] [scrollbar-width:thin]">
              {error ? (
                <Trouble text={error} onRetry={onRetry} />
              ) : loading ? (
                <Loading place={place} />
              ) : (
                <Page key={`${place.page}:${place.id ?? ""}`} defaultDay={defaultDay} onTint={nextTint} />
              )}
            </main>
            {open === "news" && <News key="news" talkId={talk} setTalk={setTalk} loading={loading} />}
          </div>
          {mine && <MySheet key={mine} mine={mine} onClose={closeMine} />}
          <Bar mine={mine} onMine={toggle} newsOpen={open === "news"} onHelp={() => setHelp(true)} />
          <Jump open={open === "jump"} onOpenChange={(on) => setOpen(on ? "jump" : null)} search={search} setSearch={setSearch} onMine={(id) => (setOpen(null), setMine(id))} />
          <ProgressDialog open={open === "progress"} onOpenChange={(on) => setOpen(on ? "progress" : null)} project={project} />
          <NewProject open={open === "new-project"} onOpenChange={(on) => setOpen(on ? "new-project" : null)} />
          <NewProject open={open === "edit-project" && !!project} onOpenChange={() => setOpen(null)} project={project} />
          <Shortcuts open={help} onOpenChange={setHelp} />
          <div role="status" className="pointer-events-none absolute inset-x-0 bottom-[58px] z-40 flex justify-center px-3 max-md:bottom-[70px]">
            <span className="sr-only">{heard}</span>
            {notice && (
              <p key={notice.id} className={cn("pointer-events-auto flex max-w-full items-center gap-3 rounded-[10px] px-4 py-2.5 text-[14px] font-medium shadow-(--elev-pop) [animation:meadow-notice_.22s_var(--motion-out)]", notice.bad ? "bg-(--notice-bad) text-white" : "bg-(--dark) text-(--dark-ink)")}>
                {notice.text}
                {notice.undo && (
                  <button
                    type="button"
                    onClick={() => {
                      notice.undo?.()
                      setNotice(null)
                    }}
                    className="-my-1 min-h-7 rounded-[6px] px-1.5 font-bold underline underline-offset-2 focus-ring"
                  >
                    Undo
                  </button>
                )}
              </p>
            )}
          </div>
        </div>
      </HomeContext>
    </TooltipProvider>
  )
}

/* ---------------------------------------------------- what is saved, and how */

type Say = (text: string, more?: Omit<Notice, "id" | "text">) => void
type Clock = ReturnType<typeof clockOf>
type Work = ReturnType<typeof useWork>
type Home = Work & {
  place: HomePlace
  go: (place: HomePlace) => void
  /** Shift is held, so the keys show. */
  caps: boolean
  say: Say
  /** Said to a screen reader only. */
  hear: (text: string) => void
  news: (on?: boolean, talk?: string | null) => void
  openWindow: (open: Shown | null) => void
  tint: HomeTint
  inviteHref?: string
  links: { label: string; href: string }[]
  onNavigate?: (href: string) => void
  toolHref?: MeadowHomeScreenProps["toolHref"]
  company: string
}
const HomeContext = React.createContext<Home | null>(null)
function useHome() {
  const home = React.useContext(HomeContext)
  if (!home) throw new Error("This part belongs inside MeadowHomeScreen")
  return home
}

/** The lists, each saved behind what people see, and everything that changes them. */
function useWork(props: MeadowHomeScreenProps, say: Say) {
  const { me = NOBODY, people = NONE, files = NONE, columns = NONE, questions = NONE, activity = NONE, timeZone = "UTC" } = props
  const projects = useSavedList({ defaultItems: props.defaultProjects })
  const lists = useSavedList({ defaultItems: props.defaultLists })
  const todos = useSavedList({ defaultItems: props.defaultTodos })
  const messages = useSavedList({ defaultItems: props.defaultMessages })
  const comments = useSavedList({ defaultItems: props.defaultComments })
  const cheers = useSavedList({ defaultItems: props.defaultCheers })
  const events = useSavedList({ defaultItems: props.defaultEvents })
  const curves = useSavedList({ defaultItems: props.defaultCurves })
  const progress = useSavedList({ defaultItems: props.defaultProgress })
  const newsList = useSavedList({ defaultItems: props.defaultNews })
  const talks = useSavedList({ defaultItems: props.defaultTalks })
  const bookmarks = useSavedList({ defaultItems: props.defaultBookmarks })
  const [notes, setNotes] = React.useState(props.defaultNotes ?? "")

  const now = props.now ?? activity.reduce((last, a) => (a.at > last ? a.at : last), "2026-01-01T09:00:00Z")
  const clock = React.useMemo(() => clockOf(now, timeZone), [now, timeZone])
  const [since] = React.useState(() => Date.now())
  const stamp = () => new Date(Date.parse(now) + Date.now() - since).toISOString()

  const everyone = React.useMemo(() => new Map([me, ...people].map((p) => [p.id, p])), [me, people])
  const person = (id?: string): HomePerson => everyone.get(id ?? "") ?? { id: id ?? "", name: "Someone" }

  /* What you did here comes on top, until fresh activity arrives. */
  const [did, setDid] = React.useState<{ of: HomeActivity[]; list: HomeActivity[] }>({ of: activity, list: NONE })
  if (did.of !== activity) setDid({ of: activity, list: NONE })
  const note = (entry: Omit<HomeActivity, "id" | "by" | "at">) => setDid((was) => ({ ...was, list: [{ id: newId("did"), by: me.id, at: stamp(), ...entry }, ...was.list] }))

  /* Something new may still be on its way to the server when the next thing is put in it. */
  const making = React.useRef(new Map<string, Promise<unknown>>())
  const made = (id: string) => making.current.get(id)

  async function tell(job: Promise<Failed | undefined>) {
    const failed = await job
    if (failed && !failed.replaced) say(failed.error, { bad: true })
    return !failed
  }
  /** Adds one to a list and saves it. Answers its id once the server has it, or nothing. */
  async function make<T extends { id: string }>(list: ReturnType<typeof useSavedList<T>>, item: T, save: ((item: T) => unknown) | undefined, fallback: string, end = true, needs?: string) {
    const job = tell(
      list.change({
        ids: [item.id],
        creates: true,
        apply: addItem(item, end),
        fallback,
        save: async () => {
          if (needs) await made(needs)
          return save?.(item)
        },
      })
    )
    making.current.set(item.id, job)
    const ok = await job
    making.current.delete(item.id)
    return ok ? list.currentId(item.id) : undefined
  }

  const listOf = (id: string) => lists.items.find((l) => l.id === lists.idNow(id))
  const projectById = (id?: string) => projects.items.find((p) => p.id === projects.idNow(id ?? ""))
  const todoById = (id?: string) => todos.items.find((t) => t.id === todos.idNow(id ?? ""))
  const messageById = (id?: string) => messages.items.find((m) => m.id === messages.idNow(id ?? ""))

  /** The name of whatever a comment, a cheer or a bookmark is on, and where it is. */
  function thing(id: string): { name: string; kind: HomeKind; project?: HomeProject; place: HomePlace } | undefined {
    const message = messageById(id)
    if (message) return { name: message.title, kind: "message", project: projectById(message.projectId), place: { page: "message", id: message.id } }
    const todo = todoById(id)
    if (todo) return { name: todo.title, kind: "todo", project: projectById(listOf(todo.listId)?.projectId), place: { page: "todo", id: todo.id } }
    const question = questions.find((q) => q.id === id)
    if (question) return { name: question.text, kind: "question", project: projectById(question.projectId), place: { page: "project", id: question.projectId } }
    const project = projectById(id)
    if (project) return { name: project.name, kind: "project", project, place: { page: "project", id: project.id } }
  }

  function projectOf(place: HomePlace) {
    if (place.page === "message") return projectById(messageById(place.id)?.projectId)
    if (place.page === "todo") return projectById(listOf(todoById(place.id)?.listId ?? "")?.projectId)
    return projectById(place.id)
  }

  const newest = <T extends { projectId: string; at: string }>(list: T[], id: string) => list.reduce<T | undefined>((last, x) => (projects.idNow(x.projectId) === id && (!last || x.at >= last.at) ? x : last), undefined)

  const updateTodo = (ids: string[], values: Partial<HomeTodo>, fallback = "The to-do was not saved. Try again.") =>
    tell(
      todos.change({
        ids,
        apply: patchItems<HomeTodo>(ids, values),
        fallback,
        save: async (idNow) => {
          for (const id of ids) {
            const result = await attempt(() => props.onUpdateTodo?.(idNow(id), emptied(values)), fallback)
            if (!result.ok) return { error: result.message }
          }
        },
      })
    )

  return {
    me,
    clock,
    stamp,
    person,
    people: [...everyone.values()],
    files,
    columns,
    questions,
    activity: [...did.list, ...activity],
    projects: projects.items,
    lists: lists.items,
    todos: todos.items,
    messages: messages.items,
    comments: comments.items,
    cheers: cheers.items,
    events: events.items,
    curves: curves.items,
    progressList: progress.items,
    newsList: newsList.items,
    talks: talks.items,
    bookmarks: bookmarks.items,
    notes,
    projectOf,
    projectById,
    todoById,
    messageById,
    listOf,
    thing,
    curveOf: (id: string) => newest(curves.items, id),
    progressOf: (id: string) => newest(progress.items, id),
    todosIn: (listId: string) => todos.items.filter((t) => lists.idNow(t.listId) === listId),
    listsIn: (projectId: string) => lists.items.filter((l) => projects.idNow(l.projectId) === projectId),
    in: <T extends { projectId: string }>(list: T[], projectId: string) => list.filter((x) => projects.idNow(x.projectId) === projectId),
    on: <T extends { on: string }>(list: T[], id: string) => list.filter((x) => x.on === id || todos.idNow(x.on) === id || messages.idNow(x.on) === id || comments.idNow(x.on) === id || projects.idNow(x.on) === id || talks.idNow(x.on) === id),

    /* A control whose callback is missing is not drawn. */
    can: {
      project: !!props.onCreateProject,
      star: !!props.onUpdateProject,
      orderProjects: !!props.onOrderProjects,
      list: !!props.onCreateList,
      editList: !!props.onUpdateList,
      todo: !!props.onCreateTodo,
      editTodo: !!props.onUpdateTodo,
      deleteTodo: !!props.onDeleteTodo,
      orderTodos: !!props.onOrderTodos,
      message: !!props.onCreateMessage,
      editMessage: !!props.onUpdateMessage,
      comment: !!props.onComment,
      editComment: !!props.onUpdateComment,
      deleteComment: !!props.onDeleteComment,
      cheer: !!props.onCheer,
      event: !!props.onCreateEvent,
      curve: !!props.onMoveCurve,
      progress: !!props.onProgress,
      bookmark: !!props.onBookmark,
      notes: !!props.onSaveNotes,
      talk: !!props.onCreateTalk,
    },

    async createProject(values: Omit<HomeProject, "id">) {
      const id = await make(projects, { id: newId("project"), ...values }, props.onCreateProject, "The project was not made. Try again.", false)
      if (id) note({ projectId: id, kind: "project", did: "started a project:", what: values.name, place: { page: "project", id } })
      return id
    },
    updateProject: (id: string, values: Partial<HomeProject>, quiet = false) => {
      const job = projects.change({ ids: [id], apply: patchItems<HomeProject>([id], values), fallback: "The project was not saved. Try again.", save: (idNow) => props.onUpdateProject?.(idNow(id), emptied(values)) })
      return quiet ? job.then((failed) => !failed) : tell(job)
    },
    orderProjects: (ids: string[]) => tell(projects.change({ ids, apply: inOrder(ids), fallback: "The new order was not saved.", save: (idNow) => props.onOrderProjects?.(ids.map(idNow)) })),

    createList: (projectId: string, name: string, hue: HomeHue) => {
      const item: HomeList = { id: newId("list"), projectId, name, hue }
      return make(lists, item, props.onCreateList, "The list was not made. Try again.")
    },
    updateList: (id: string, values: Partial<HomeList>) => tell(lists.change({ ids: [id], apply: patchItems<HomeList>([id], values), fallback: "The list was not saved. Try again.", save: (idNow) => props.onUpdateList?.(idNow(id), values) })),

    async createTodo(values: Omit<HomeTodo, "id">) {
      const { listId } = values
      const id = await make(todos, { id: newId("todo"), by: me.id, ...values }, (item) => props.onCreateTodo?.({ ...item, listId: lists.currentId(listId) }), "The to-do was not added. Try again.", true, listId)
      const list = listOf(listId)
      if (id && list) note({ projectId: list.projectId, kind: "todo", did: "added a to-do:", what: values.title, place: { page: "todo", id } })
      return id
    },
    updateTodo,
    async tick(todo: HomeTodo, on: boolean) {
      const ok = await updateTodo([todo.id], { done: on ? { by: me.id, at: stamp() } : null }, "It was not saved. Try again.")
      const list = listOf(todo.listId)
      if (ok && on && list) note({ projectId: list.projectId, kind: "done", did: "finished", what: todo.title, place: { page: "todo", id: todo.id } })
      return ok
    },
    async deleteTodo(todo: HomeTodo) {
      const ok = await tell(todos.change({ ids: [todo.id], apply: dropItems([todo.id]), fallback: "The to-do is still there. Try again.", save: (idNow) => props.onDeleteTodo?.(idNow(todo.id)) }))
      return ok
    },
    orderTodos: (listId: string, ids: string[]) => tell(todos.change({ ids, apply: inOrder(ids), fallback: "The new order was not saved.", save: (idNow) => props.onOrderTodos?.(lists.currentId(listId), ids.map(idNow)) })),

    async createMessage(values: Pick<HomeMessage, "projectId" | "title" | "kind" | "text">) {
      const id = await make(messages, { id: newId("message"), by: me.id, at: stamp(), ...values }, props.onCreateMessage, "The message was not posted. Try again.")
      if (id) note({ projectId: values.projectId, kind: "message", did: "posted a message:", what: values.title, place: { page: "message", id } })
      return id
    },
    updateMessage: (id: string, values: Partial<HomeMessage>) => tell(messages.change({ ids: [id], apply: patchItems<HomeMessage>([id], values), fallback: "The message was not saved. Try again.", save: (idNow) => props.onUpdateMessage?.(idNow(id), emptied(values)) })),

    async comment(on: string, text: string) {
      const where = thing(on)
      const id = await make(
        comments,
        { id: newId("comment"), on, by: me.id, at: stamp(), text },
        (item) => props.onComment?.({ ...item, on: talks.currentId(messages.currentId(todos.currentId(on))) }),
        "Your words were not sent. Try again.",
        true,
        on
      )
      if (id && where?.project && where.kind !== "project") note({ projectId: where.project.id, kind: where.kind === "question" ? "question" : "comment", did: where.kind === "question" ? "answered" : "commented on", what: where.name, place: where.place })
      return id
    },
    updateComment: (id: string, text: string) => tell(comments.change({ ids: [id], apply: patchItems<HomeComment>([id], { text }), fallback: "The comment was not saved. Try again.", save: (idNow) => props.onUpdateComment?.(idNow(id), text) })),
    deleteComment: (id: string) => tell(comments.change({ ids: [id], apply: dropItems([id]), fallback: "The comment is still there. Try again.", save: (idNow) => props.onDeleteComment?.(idNow(id)) })),
    cheer: (on: string, text: string) => make(cheers, { id: newId("cheer"), on, by: me.id, text }, (item) => props.onCheer?.({ ...item, on: comments.currentId(messages.currentId(on)) }), "That was not sent. Try again.", true, on),
    deleteCheer: props.onDeleteCheer && ((id: string) => tell(cheers.change({ ids: [id], apply: dropItems([id]), fallback: "It is still there. Try again.", save: (idNow) => props.onDeleteCheer?.(idNow(id)) }))),

    async createEvent(values: Omit<HomeEvent, "id">) {
      const id = await make(events, { id: newId("event"), ...values }, props.onCreateEvent, "The event was not added. Try again.")
      if (id) note({ projectId: values.projectId, kind: "event", did: "scheduled", what: values.title, place: { page: "schedule", id: values.projectId } })
      return id
    },
    async moveCurve(projectId: string, spots: Record<string, number>, words: string) {
      const id = await make(curves, { id: newId("curve"), projectId, by: me.id, at: stamp(), spots, note: words || undefined }, props.onMoveCurve, "The dots are back where they were. Try again.")
      if (id) note({ projectId, kind: "curve", did: "moved the dots of", what: "Work lists", place: { page: "todos", id: projectId } })
      return id
    },
    async setProgress(projectId: string, value: number, mood: HomeMood, words: string) {
      const id = await make(progress, { id: newId("progress"), projectId, by: me.id, at: stamp(), value, mood, note: words || undefined }, props.onProgress, "The project stays where it was. Try again.")
      const project = projectById(projectId)
      if (id) note({ projectId, kind: "progress", did: "said how far along it is:", what: `${value}%, ${MOODS[mood].name.toLowerCase()}`, place: project && { page: "project", id: project.id } })
      return id
    },

    readNews: (ids: string[], read = true) => ids.length > 0 && void tell(newsList.change({ ids, apply: patchItems<HomeNews>(ids, { read }), fallback: "It is still marked as new.", save: () => props.onReadNews?.(ids, read) })),
    readTalk: (id: string) => void tell(talks.change({ ids: [id], apply: patchItems<HomeTalk>([id], { unread: 0 }), fallback: "It is still marked as new.", save: (idNow) => props.onReadTalk?.(idNow(id)) })),
    /** The id of the talk with somebody. A new one is made when there is none yet. */
    talkWith(id: string) {
      const there = talks.items.find((t) => t.people.length === 1 && t.people[0] === id)
      if (there) return there.id
      const item: HomeTalk = { id: newId("talk"), people: [id] }
      void make(talks, item, props.onCreateTalk, "The talk was not started. Try again.")
      return item.id
    },
    talkById: (id: string | null) => talks.items.find((t) => t.id === talks.idNow(id ?? "")),

    bookmark(id: string, on: boolean) {
      const fallback = "The bookmark was not saved. Try again."
      void tell(bookmarks.change({ ids: [id], apply: on ? addItem<HomeBookmark>({ id, at: stamp() }) : dropItems<HomeBookmark>([id]), fallback, save: () => props.onBookmark?.(id, on) }))
    },
    async saveNotes(text: string) {
      setNotes(text)
      const result = await attempt(() => props.onSaveNotes?.(text), "Your notes are not saved yet. Keep this page open and try again.")
      if (!result.ok) say(result.message, { bad: true })
      return result.ok
    },
  }
}

/** Puts these ids in this order, in the places they had in the list. */
function inOrder(ids: string[]) {
  return <T extends { id: string }>(list: T[], idNow: (id: string) => string) => {
    const wanted = ids.map(idNow)
    const about = new Set(wanted)
    const found = wanted.flatMap((id) => list.find((item) => item.id === id) ?? [])
    return list.map((item) => (about.has(item.id) ? (found.shift() ?? item) : item))
  }
}

/* -------------------------------------------------- the top, and the bar below */

function Top({ appName, logo, onJump }: { appName: string; logo?: React.ReactNode; onJump: () => void }) {
  const { go, caps, place } = useHome()
  return (
    <header className="relative z-10 grid h-[72px] shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,300px)_minmax(0,1fr)] items-center gap-4 px-5 max-md:h-[60px] max-md:grid-cols-[auto_minmax(0,1fr)] max-md:gap-2.5 max-md:px-3">
      <button
        type="button"
        onClick={() => go(HOME)}
        aria-current={place.page === "home" ? "page" : undefined}
        aria-label={`${appName}, home`}
        className="-ms-1.5 flex h-11 w-fit max-w-full items-center gap-2 rounded-[8px] px-1.5 text-[19px] font-semibold tracking-[-0.02em] focus-ring max-md:ms-0 max-md:size-11 max-md:justify-center max-md:p-0"
      >
        {logo ?? <HomeIcon variant="solid" play="none" className="size-6" />}
        <span className="truncate max-md:hidden">{appName}</span>
        {caps && <Cap>H</Cap>}
      </button>
      <button
        type="button"
        onClick={onJump}
        aria-haspopup="dialog"
        className="flex h-10 w-full items-center rounded-[10px] border border-line-field bg-surface ps-3.5 pe-2.5 text-start text-[15px] text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink focus-ring max-md:h-11"
      >
        <SearchIcon play="none" className="me-2 size-4 shrink-0 md:hidden" />
        <span className="flex-1 truncate">Search or jump to…</span>
        {caps ? <Cap>J</Cap> : <JumpKeys />}
      </button>
    </header>
  )
}

function JumpKeys() {
  const mac = React.useSyncExternalStore(nothing, () => /Mac|iP/.test(navigator.platform), () => true)
  return (
    <span aria-hidden="true" className="flex gap-1 max-md:hidden">
      <kbd className={cap}>{mac ? "⌘" : "Ctrl"}</kbd>
      <kbd className={cap}>J</kbd>
    </span>
  )
}
const nothing = () => () => {}

const cap = "inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-[4px] border border-b-2 border-(--edge) bg-surface px-1 text-[11px] leading-none font-bold text-ink-2"
function Cap({ children }: { children: React.ReactNode }) {
  return (
    <kbd aria-hidden="true" className={cn(cap, "border-(--dark) bg-(--dark) text-(--dark-ink) [animation:meadow-pop_.14s_var(--motion-out)]")}>
      {children}
    </kbd>
  )
}

function Bar({ mine, onMine, newsOpen, onHelp }: { mine: HomeMine | null; onMine: (id: HomeMine) => void; newsOpen: boolean; onHelp: () => void }) {
  const { me, news, newsList, talks, caps, links, onNavigate, bookmarks, notes, can } = useHome()
  const fresh = newsList.filter((n) => !n.read).length
  const direct = talks.reduce((n, t) => n + (t.unread ?? 0), 0)
  const shown = MINE.filter((m) => (m.id !== "bookmarks" || can.bookmark || bookmarks.length > 0) && (m.id !== "notes" || can.notes || !!notes))
  return (
    <footer className="relative z-30 flex h-[45px] shrink-0 items-center border-t border-line bg-surface px-2.5 max-md:h-[calc(58px+env(safe-area-inset-bottom))] max-md:items-start max-md:px-1 max-md:pt-1">
      <DropdownMenu>
        <DropdownMenuTrigger aria-label={`${me.name}, your account`} className="rounded-full focus-ring max-md:flex max-md:size-12 max-md:items-center max-md:justify-center">
          <Face person={me} className="size-8 text-[12.5px]" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" side="top" sideOffset={10} data-density="comfortable" className={cn(look, "min-w-[230px]")}>
          <DropdownMenuLabel className="text-[14px] font-semibold text-ink">
            {me.name}
            {me.role && <span className="block text-[13px] font-normal text-ink-2">{me.role}</span>}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={onHelp}>Keyboard shortcuts</DropdownMenuItem>
          {links.map((link) => (
            <DropdownMenuItem key={link.href} asChild>
              <a href={link.href} onClick={(event) => followLink(event, link.href, onNavigate)}>
                {link.label}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <nav aria-label="Your own things" className="absolute inset-x-0 mx-auto flex w-fit items-center gap-px max-md:static max-md:mx-0 max-md:min-w-0 max-md:flex-1 max-md:justify-around">
        {shown.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-expanded={mine === m.id}
            onClick={() => onMine(m.id)}
            className={cn(
              "flex h-8 items-center gap-1.5 rounded-[7px] px-[11px] text-[14px] whitespace-nowrap transition-colors duration-150 focus-ring max-md:h-12 max-md:min-w-0 max-md:flex-1 max-md:flex-col max-md:justify-center max-md:gap-0.5 max-md:px-0.5 max-md:text-[11px]",
              mine === m.id ? "bg-(--dark) text-(--dark-ink)" : "hover:bg-hover"
            )}
          >
            <m.icon play="none" className="size-5 md:hidden" />
            <span className="max-md:hidden">{m.name}</span>
            <span className="md:hidden">{m.short}</span>
            {caps && <Cap>{m.key}</Cap>}
          </button>
        ))}
      </nav>
      <button
        type="button"
        aria-expanded={newsOpen}
        onClick={() => news()}
        aria-label={[fresh ? `${fresh} new to read` : "Nothing new to read", direct ? `${direct} unread in your talks` : ""].filter(Boolean).join(", ")}
        className={cn(
          "ms-auto flex h-8 items-center gap-2 rounded-full px-3.5 text-[14px] font-semibold transition-colors duration-150 focus-ring max-md:h-12 max-md:w-13 max-md:flex-col max-md:justify-center max-md:gap-0.5 max-md:rounded-[7px] max-md:px-0 max-md:text-[11px] max-md:font-normal",
          newsOpen ? "bg-(--dark) text-(--dark-ink)" : fresh || direct ? "bg-(--pill) max-md:bg-transparent" : "bg-fill max-md:bg-transparent"
        )}
      >
        <span className="max-md:hidden">Talks{direct > 0 && ` ${direct}`} +</span>
        <span className="relative flex items-center">
          <BellIcon play="none" className="size-5 md:hidden" />
          <span className={cn("size-3 rounded-full max-md:absolute max-md:-end-1 max-md:-top-0.5 max-md:size-2.5", fresh || direct ? "bg-(--hot)" : "bg-(--edge) max-md:hidden")} />
        </span>
        <span className="max-md:hidden">What is new</span>
        <span className="md:hidden">New</span>
        {caps && <Cap>S</Cap>}
      </button>
    </footer>
  )
}

/* --------------------------------------------------------------- the pages */

function Page({ defaultDay, onTint }: { defaultDay?: string; onTint: () => void }) {
  const home = useHome()
  const { place } = home
  if (place.page === "home") return <HomePage defaultDay={defaultDay} onTint={onTint} />
  if (place.page === "activity") return <ActivityPage />
  const project = home.projectOf(place)
  const message = place.page === "message" ? home.messageById(place.id) : undefined
  const todo = place.page === "todo" ? home.todoById(place.id) : undefined
  if (!project || (place.page === "message" && !message) || (place.page === "todo" && !todo)) return <Gone />
  if (message) return <MessagePage message={message} project={project} />
  if (todo) return <TodoPage todo={todo} project={project} />
  const Which = { project: ProjectPage, messages: MessagesPage, write: WritePage, todos: TodosPage, chat: ChatPage, schedule: SchedulePage }[place.page as "project"]
  return <Which project={project} />
}

function HomePage({ defaultDay, onTint }: { defaultDay?: string; onTint: () => void }) {
  const home = useHome()
  const { me, clock, projects, can, company, openWindow, activity, go, inviteHref, onNavigate, caps } = home
  const [wide, setWide] = React.useState(false)
  const starred = projects.filter((p) => p.starred)
  const recent = projects
    .filter((p) => !p.starred && p.visitedAt)
    .sort((a, b) => (b.visitedAt ?? "").localeCompare(a.visitedAt ?? ""))
    .slice(0, 10)
  const rest = projects.length - starred.length - recent.length
  const active = activeIn(activity, clock, 1)
  const greeting = clock.hour < 12 ? "Good morning" : clock.hour < 18 ? "Good afternoon" : "Good evening"

  return (
    <div className={cn("mx-auto grid min-h-full w-full max-w-[1680px] items-start gap-x-[30px] px-5 pb-5 [animation:meadow-in_.2s_var(--motion-out)] max-md:px-3", wide ? "min-[1500px]:grid-cols-[minmax(0,1fr)_944px_minmax(0,1fr)]" : "min-[1180px]:grid-cols-[minmax(0,1fr)_480px_minmax(0,1fr)]")}>
      <div className={cn("flex flex-col items-center gap-[9px] pt-1 pb-6 max-md:pb-4", wide ? "min-[1500px]:items-end min-[1500px]:pt-[82px]" : "min-[1180px]:items-end min-[1180px]:pt-[82px]")}>
        <h1 data-title="" tabIndex={-1} className="mb-[3px] text-[18px] leading-6 font-extrabold tracking-[0.005em] outline-none max-md:text-[22px]">
          {greeting}, {me.name.split(" ")[0]}
        </h1>
        <div className={cn("flex flex-wrap justify-center gap-[9px]", wide ? "min-[1500px]:flex-col min-[1500px]:items-end" : "min-[1180px]:flex-col min-[1180px]:items-end")}>
          {can.project && (
            <button type="button" data-key="new" onClick={() => openWindow("new-project")} className={homeButton}>
              <PlusIcon strokeWidth={1.4} className="size-4 text-(--link)" />
              Start a project
              {caps && <Cap>M</Cap>}
            </button>
          )}
          {inviteHref && (
            <a href={inviteHref} onClick={(event) => followLink(event, inviteHref, onNavigate)} className={homeButton}>
              <UsersIcon className="size-4 text-(--link)" />
              Invite people
            </a>
          )}
          {projects.length > 0 && (
            <button type="button" onClick={() => openWindow("jump")} className={homeButton}>
              <FolderIcon className="size-4 text-(--link)" />
              All projects
            </button>
          )}
          <Tip text="Another colour for the page">
            <button type="button" onClick={onTint} aria-label="Another colour for the page" className="flex size-10 items-center justify-center rounded-full text-ink-3 transition-colors hover:text-ink focus-ring">
              <Drop />
            </button>
          </Tip>
        </div>
      </div>

      <div className={cn("relative mx-auto w-full rounded-[14px] bg-(--canvas) p-3 pb-4 max-md:p-2.5", wide ? "max-w-[944px]" : "max-w-[480px]")}>
        <h2 className="mt-[3px] text-center text-[18px] leading-6 font-bold max-md:mb-2.5 tracking-[-0.01em]">{company}</h2>
        <p className="mt-[11px] mb-[15px] text-center text-[14px] leading-6 text-ink-2 max-md:hidden">
          Hold <kbd className={cn(cap, "mx-0.5 bg-transparent font-mono text-[10.5px] tracking-wide")}>SHIFT</kbd> to see the keys
        </p>
        <Tip text={wide ? "Two in a row" : "Four in a row"}>
          <button type="button" aria-pressed={wide} aria-label="Wide" onClick={() => setWide(!wide)} className="absolute end-3 top-3 flex size-9 items-center justify-center rounded-[8px] transition-colors hover:bg-hover focus-ring max-[1000px]:hidden">
            <ExpandIcon className="size-[15px]" />
          </button>
        </Tip>
        <h3 className="sr-only">Starred projects</h3>
        {starred.length > 0 && <StarredCards projects={starred} wide={wide} />}
        {projects.length === 0 && <FirstProject />}
        {recent.length > 0 && (
          <section aria-labelledby="meadow-recent">
            <Rule id="meadow-recent">Opened lately</Rule>
            <ul className={cardGrid(wide)}>
              {recent.map((p) => (
                <li key={p.id}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
        {rest > 0 && (
          <p className="mt-3 text-center">
            <button type="button" onClick={() => openWindow("jump")} className={cn(link, "min-h-8 text-[14px]")}>
              {rest} more {rest === 1 ? "project" : "projects"}
            </button>
          </p>
        )}
        {projects.length > 0 && (
          <div className={cn(wide && "min-[1000px]:grid min-[1000px]:grid-cols-2 min-[1000px]:gap-x-2")}>
            <HomeSchedule defaultDay={defaultDay} />
            <HomeTasks />
          </div>
        )}
      </div>

      <section aria-labelledby="meadow-activity" className={cn("w-full max-w-[368px] justify-self-center pt-8 pb-4 max-md:max-w-[480px]", wide ? "min-[1500px]:justify-self-start min-[1500px]:pt-[84px]" : "min-[1180px]:justify-self-start min-[1180px]:pt-[84px]")}>
        <h2 id="meadow-activity" className="text-[18px] leading-6 font-bold tracking-[-0.005em]">
          What happened lately
          {activity.length > 0 && (
            <button type="button" onClick={() => go({ page: "activity" })} className="ms-2.5 text-[14.5px] font-normal tracking-normal text-ink-2 underline underline-offset-2 hover:text-ink focus-ring">
              View all
            </button>
          )}
        </h2>
        {activity.length ? (
          <>
            <Timeline list={activity.slice(0, 6)} />
            <p className="mt-3 flex items-center gap-2 font-semibold">
              <Faces ids={active} max={6} size="size-6 text-[9.5px]" />
              {active.length ? `${active.length} ${active.length === 1 ? "person" : "people"} active in the last 24 hours` : "Nobody active in the last 24 hours"}
            </p>
          </>
        ) : (
          <p className="mt-2 text-ink-2">Once people post, add and finish things, you follow it here.</p>
        )}
      </section>
    </div>
  )
}

const homeButton =
  "inline-flex h-[39px] items-center gap-2 rounded-[8px] border border-line bg-surface px-3.5 text-[16px] font-semibold tracking-[-0.003em] transition-[background-color,border-color] duration-150 hover:border-(--edge) focus-ring max-md:h-11 max-md:text-[15px] max-md:first:order-first"
const link = "text-(--link) underline decoration-1 underline-offset-2 hover:decoration-2 rounded-[3px] focus-ring"
const cardGrid = (wide: boolean) => cn("grid grid-cols-2 gap-2 max-[430px]:grid-cols-1", wide && "min-[1000px]:grid-cols-4")

function Rule({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="flex items-center gap-3 pt-[17px] pb-[11px] text-[14px] leading-5 font-semibold text-ink-2 before:h-px before:flex-1 before:bg-line-strong after:h-px after:flex-1 after:bg-line-strong">
      {children}
    </h3>
  )
}

function FirstProject() {
  const { can, openWindow } = useHome()
  return (
    <div className="rounded-[9px] border border-dashed border-(--edge) px-6 py-12 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-surface text-(--link)">
        <FolderPlusIcon className="size-6" />
      </span>
      <h3 className="mt-4 text-[20px] font-extrabold tracking-[-0.01em]">Start with one project</h3>
      <p className="mx-auto mt-1 max-w-[300px] text-[15px] leading-[22px] text-ink-2">A project keeps the news, the to-dos, the dates and the files of one piece of work on one page.</p>
      {can.project && (
        <button type="button" onClick={() => openWindow("new-project")} className={cn(primary, "mt-5")}>
          Make the first one
        </button>
      )}
    </div>
  )
}

/** Starred cards. They stay in the order you drag them to. */
function StarredCards({ projects, wide }: { projects: HomeProject[]; wide: boolean }) {
  const { orderProjects, can, hear } = useHome()
  const { box, ghost, order, drag, bind } = useSort({
    ids: projects.map((p) => p.id),
    on: can.orderProjects,
    grid: true,
    onMove: (ids, id) => {
      void orderProjects(ids)
      hear(`Moved to place ${ids.indexOf(id) + 1} of ${ids.length}`)
    },
  })
  const byId = new Map(projects.map((p) => [p.id, p]))
  const held = drag && byId.get(drag)
  return (
    <>
      <ul ref={box} className={cardGrid(wide)}>
        {order.map((id) => {
          const project = byId.get(id)
          return (
            project && (
              <li key={id} {...bind(id)} className="relative select-none [-webkit-touch-callout:none]">
                <ProjectCard project={project} sortable={can.orderProjects && projects.length > 1} />
                {drag === id && <span className="absolute inset-0 z-[2] rounded-[9px] border-2 border-dashed border-(--edge) bg-(--canvas)" />}
              </li>
            )
          )
        })}
      </ul>
      {held && (
        <div ref={ghost} aria-hidden="true" className="pointer-events-none fixed z-50 cursor-grabbing rounded-[9px] shadow-(--lift)">
          <ProjectCard project={held} />
        </div>
      )}
    </>
  )
}

function ProjectCard({ project, sortable }: { project: HomeProject; sortable?: boolean }) {
  const { go, can, updateProject, say, progressOf } = useHome()
  const progress = progressOf(project.id)
  return (
    <article className={cn("group/card relative flex h-[125px] flex-col overflow-hidden rounded-[9px] border border-line bg-surface px-[13px] pt-[10px] pb-[11px] transition-[box-shadow,border-color] duration-150 hover:border-(--edge) max-[430px]:h-[112px]", project.hue && [HUES[project.hue], "border-(--rim) bg-(--tint)"])}>
      {project.hue && <span className="absolute inset-x-0 top-0 h-1 bg-(--bar)" />}
      <button
        type="button"
        data-sort-handle=""
        onClick={() => go({ page: "project", id: project.id })}
        aria-keyshortcuts={sortable ? "Alt+ArrowUp Alt+ArrowDown" : undefined}
        className="w-fit max-w-[calc(100%-26px)] rounded-[4px] text-start text-[17px] leading-[21px] font-bold tracking-[-0.012em] after:absolute after:inset-0 after:rounded-[9px] focus-visible:outline-none focus-visible:after:focus-outline focus-visible:after:-outline-offset-2"
      >
        <span className="line-clamp-2">{project.name}</span>
      </button>
      {(project.about ?? project.client) && <p className="line-clamp-2 max-w-[calc(100%-14px)] text-[13px] leading-[17px]">{project.about ?? project.client}</p>}
      <div className="mt-auto flex items-center justify-between gap-2">
        {project.everyone ? <span className="rounded-[5px] bg-(--access) px-1.5 py-[3px] text-[11.5px] leading-[15px] font-semibold text-(--access-ink)">Everyone</span> : <Faces ids={project.people} max={6} size="size-[22px] text-[8.5px]" />}
        {progress && (
          <span className={cn("flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-2", MOODS[progress.mood].tone)}>
            <span className="size-2 rounded-full bg-(--mood)" />
            <span className="sr-only">{MOODS[progress.mood].name},</span>
            {progress.value}%
          </span>
        )}
      </div>
      {can.star && (
        <Tip text={project.starred ? "Take off the star" : "Keep it at the top"}>
          <button
            type="button"
            data-no-drag=""
            aria-pressed={!!project.starred}
            aria-label={`Star ${project.name}`}
            onClick={() => {
              void updateProject(project.id, { starred: !project.starred })
              if (project.starred) say(`${project.name} is off your starred projects`, { undo: () => void updateProject(project.id, { starred: true }) })
            }}
            className="absolute end-1 top-1.5 z-[1] flex size-9 items-center justify-center rounded-full focus-ring max-md:size-10"
          >
            <StarIcon variant="solid" className={cn("size-5 transition-colors duration-150", project.starred ? "text-(--gold)" : "text-(--star-off) hover:text-(--gold)")} />
          </button>
        </Tip>
      )}
    </article>
  )
}

function HomeSchedule({ defaultDay }: { defaultDay?: string }) {
  const { events, clock, projectById, go } = useHome()
  const [day, setDay] = React.useState(defaultDay ?? clock.today)
  const days = React.useMemo(() => countBy(events, (e) => e.day), [events])
  const here = inTime(events.filter((e) => e.day === day))
  return (
    <section aria-labelledby="meadow-schedule">
      <Rule id="meadow-schedule">Coming up</Rule>
      <div className="overflow-hidden rounded-[9px] border border-line bg-surface">
        <Month day={day} onDay={setDay} count={days} />
        <div aria-live="polite" className="border-t border-line px-4 py-3">
          <h4 className="text-[13px] font-semibold text-ink-2">{day === clock.today ? `Today, ${clock.long(day)}` : clock.long(day)}</h4>
          {here.length ? (
            <ul className="mt-2 grid gap-2.5">
              {here.map((event) => (
                <li key={event.id} className="flex gap-3">
                  <span className="w-[62px] shrink-0 pt-px text-[13px] leading-5 text-ink-2 tabular-nums">{event.from ? clock.of(event.from) : "All day"}</span>
                  <span className="min-w-0 flex-1">
                    <button type="button" onClick={() => go({ page: "schedule", id: event.projectId })} className="block rounded-[4px] text-start text-[15px] leading-5 font-semibold hover:underline focus-ring">
                      {event.title}
                    </button>
                    <span className="flex items-center gap-1.5 text-[13px] leading-5 text-ink-2">
                      <Faces ids={event.people ?? NONE} max={4} size="size-[18px] text-[7.5px]" />
                      <span className="truncate">{projectById(event.projectId)?.name}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-[14px]">Nothing planned.</p>
          )}
        </div>
      </div>
    </section>
  )
}

function HomeTasks() {
  const home = useHome()
  const { todos, me, can } = home
  const leaving = useLeaving()
  const list = todos.filter((t) => t.people?.includes(me.id) && leaving.shows(t))
  return (
    <section aria-labelledby="meadow-tasks">
      <Rule id="meadow-tasks">Yours to do</Rule>
      <div className="rounded-[9px] border border-line bg-surface px-4 pt-3.5 pb-4">
        {list.length ? (
          <TaskGroups list={list} render={(todo) => <TodoRow key={todo.id} todo={todo} small leaving={leaving.has(todo.id)} onLeft={leaving.left} onTick={can.editTodo ? leaving.tick : undefined} />} />
        ) : (
          <p className="py-6 text-center text-[15px] text-ink-2">Nothing is waiting for you. Enjoy it.</p>
        )}
      </div>
    </section>
  )
}

/** To-dos under their project and their list. */
function TaskGroups({ list, render, big }: { list: HomeTodo[]; render: (todo: HomeTodo) => React.ReactNode; big?: boolean }) {
  const { projects, listsIn, todosIn, go } = useHome()
  const about = new Set(list.map((t) => t.id))
  return (
    <div className={cn("grid", big ? "gap-9" : "gap-5")}>
      {projects.map((project) => {
        const groups = listsIn(project.id).flatMap((l) => {
          const mine = todosIn(l.id).filter((t) => about.has(t.id))
          return mine.length ? [{ list: l, mine }] : []
        })
        if (!groups.length) return null
        return (
          <section key={project.id}>
            <h4>
              <button type="button" onClick={() => go({ page: "project", id: project.id })} className={cn("flex max-w-full items-center gap-1.5 rounded-full bg-(--dark) font-semibold text-(--dark-ink) focus-ring", big ? "min-h-[31px] px-3.5 text-[16px]" : "min-h-[26px] px-2.5 text-[13.5px]")}>
                {project.starred && <StarIcon variant="solid" play="none" className="size-4 text-(--gold)" />}
                <span className="truncate">{project.name}</span>
              </button>
            </h4>
            {groups.map(({ list: l, mine }) => (
              <div key={l.id} className={cn(big ? "mt-4 ps-3" : "mt-2.5 ps-0.5")}>
                <h5 className={cn("font-semibold", big ? "mb-1.5 text-[16px]" : "mb-0.5 text-[14px]")}>
                  <button type="button" onClick={() => go({ page: "todos", id: project.id })} className="rounded-[4px] text-start hover:underline focus-ring">
                    {l.name}
                  </button>
                </h5>
                <ul>{mine.map(render)}</ul>
              </div>
            ))}
          </section>
        )
      })}
    </div>
  )
}

/** Keeps a to-do on screen while it fades, after it was ticked off. */
function useLeaving() {
  const { tick, say, updateTodo } = useHome()
  const [ids, setIds] = React.useState<string[]>(NONE)
  const left = React.useCallback((id: string) => setIds((was) => was.filter((x) => x !== id)), [])
  /* Kept the same between renders, so a letter in the filter does not draw every row again. */
  const tickOff = React.useCallback(
    (todo: HomeTodo, on: boolean) => {
      if (on) setIds((was) => [...was, todo.id])
      else left(todo.id)
      void tick(todo, on).then((ok) => {
        if (!ok) left(todo.id)
        else if (on) say("Done. One less.", { undo: () => (left(todo.id), void updateTodo([todo.id], { done: null })) })
      })
    },
    [tick, say, updateTodo, left]
  )
  return {
    has: (id: string) => ids.includes(id),
    shows: (todo: HomeTodo) => !todo.done || ids.includes(todo.id),
    left,
    tick: tickOff,
  }
}

/* ---------------------------------------------------------- a month, a row */

/** A month of days. The arrow keys walk through it, and go on in the next month. */
function Month({ day, onDay, count, small, marked }: { day: string; onDay?: (day: string) => void; count: Map<string, number>; small?: boolean; marked?: boolean }) {
  const { clock } = useHome()
  const [month, setMonth] = React.useState(day.slice(0, 7))
  const [last, setLast] = React.useState(day)
  if (last !== day) {
    setLast(day)
    setMonth(day.slice(0, 7))
  }
  const grid = React.useRef<HTMLDivElement>(null)
  const first = `${month}-01`
  const start = addDays(first, -weekday(first))
  const weeks = Math.ceil((weekday(first) + daysIn(month)) / 7)
  const cells = Array.from({ length: weeks * 7 }, (_, n) => addDays(start, n))
  const stop = day.slice(0, 7) === month ? day : first
  const turn = (by: number) => setMonth(addDays(first, by > 0 ? 32 : -1).slice(0, 7))

  const move = (event: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday(stop), End: 6 - weekday(stop) }[event.key]
    if (step === undefined || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    const next = addDays(stop, step)
    onDay?.(next)
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus())
  }

  return (
    <div>
      <div className={cn("flex items-center justify-center", small ? "h-[42px]" : "h-[46px] px-2")}>
        {onDay && (
          <button type="button" aria-label="Month before" onClick={() => turn(-1)} className={iconButton}>
            <ChevronLeftIcon className="size-4 rtl:-scale-x-100" />
          </button>
        )}
        <p aria-live={onDay ? "polite" : undefined} className={cn("flex-1 text-center font-semibold", small ? "text-[14px]" : "text-[16px]")}>
          {clock.month(month)}
        </p>
        {onDay && (
          <button type="button" aria-label="Next month" onClick={() => turn(1)} className={iconButton}>
            <ChevronRightIcon className="size-4 rtl:-scale-x-100" />
          </button>
        )}
      </div>
      <div ref={grid} role={onDay ? "grid" : undefined} aria-label={onDay ? clock.month(month) : undefined} onKeyDown={onDay && move}>
        <div role={onDay ? "row" : undefined} className="grid grid-cols-7 pb-1 text-center text-[10.5px] leading-4 font-semibold tracking-wide text-ink-3">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name) => (
            <span key={name} role={onDay ? "columnheader" : undefined}>
              {name.toUpperCase()}
            </span>
          ))}
        </div>
        {Array.from({ length: weeks }, (_, w) => (
          <div key={w} role={onDay ? "row" : undefined} className="grid grid-cols-7 border-t border-line">
            {cells.slice(w * 7, w * 7 + 7).map((d, n) => {
              const out = d.slice(0, 7) !== month
              const dots = Math.min(3, count.get(d) ?? 0)
              const box = cn(
                "relative flex w-full flex-col items-center justify-start font-semibold tabular-nums",
                small ? "h-[29px] pt-1 text-[12px] leading-[15px]" : "h-[37px] pt-1.5 text-[14px] leading-[18px] max-md:h-11",
                n > 0 && "border-s border-line",
                (n === 0 || n === 6) && "bg-(--cream)",
                out && "font-normal text-ink-3",
                d === clock.today && "bg-(--today)"
              )
              const inside = (
                <>
                  {Number(d.slice(8))}
                  {dots > 0 && (
                    <span aria-hidden="true" className={cn("absolute flex gap-[3px]", small ? "bottom-[3px]" : "bottom-[5px] max-md:bottom-2")}>
                      {Array.from({ length: dots }, (_, i) => (
                        <span key={i} className={cn("rounded-full bg-(--brand)", small ? "size-1" : "size-[5px]")} />
                      ))}
                    </span>
                  )}
                </>
              )
              if (!onDay) return <span key={d} className={box}>{inside}</span>
              const on = d === day
              return (
                <span key={d} role="gridcell" aria-selected={on} className="flex">
                  <button
                    type="button"
                    data-day={d}
                    tabIndex={d === stop ? 0 : -1}
                    aria-current={d === clock.today ? "date" : undefined}
                    aria-label={`${clock.long(d)}, ${plural(count.get(d) ?? 0, marked ? "event here" : "event", marked ? "events here" : "events", "no")}`}
                    onClick={() => onDay(d)}
                    className={cn(box, "transition-colors duration-100 focus-ring-inset", on ? "bg-(--dark) text-(--dark-ink) [&_[aria-hidden]>span]:bg-(--dark-ink)" : "hover:bg-(--pick)")}
                  >
                    {inside}
                  </button>
                </span>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

/** One to-do. With `sort` it can be dragged, with `edit` it has its small buttons. */
const TodoRow = React.memo(function TodoRow({
  todo,
  small,
  edit,
  leaving,
  under,
  before,
  onLeft,
  onTick,
}: {
  todo: HomeTodo
  small?: boolean
  edit?: boolean
  leaving?: boolean
  under?: string
  before?: React.ReactNode
  onLeft?: (id: string) => void
  onTick?: (todo: HomeTodo, on: boolean) => void
}) {
  const home = useHome()
  const { go, clock, comments, on, updateTodo } = home
  const people = todo.people ?? NONE
  const talk = on(comments, todo.id).length
  const late = !todo.done && !!todo.due && todo.due < clock.today
  const chip = cn("inline-flex min-w-0 items-center gap-1 text-ink-2", small ? "text-[12.5px]" : "text-[14px]")
  /* The button to assign stays while its list is open, so you can pick more than one. */
  const [picking, setPicking] = React.useState(false)
  const setPeople = edit ? (ids: string[]) => void updateTodo([todo.id], { people: ids }) : undefined
  const setDue = edit ? (due: string | null) => void updateTodo([todo.id], { due }) : undefined
  /* On the home page all of them are yours, so your own face would say nothing. */
  const faces = people.length > 0 && (!!setPeople || !small)
  const who = people.length === 1 ? shortName(home.person(people[0]).name) : `${people.length} people`

  return (
    <li
      className={cn("grid grid-rows-[1fr]", leaving && "[animation:meadow-gone_1.5s_ease_both]")}
      onAnimationEnd={(event) => leaving && event.target === event.currentTarget && onLeft?.(todo.id)}
    >
      <div className={cn("group/row relative flex min-h-0 items-start overflow-hidden rounded-[6px]", small ? "-mx-1.5 gap-2 px-1.5 py-[3px]" : "-mx-2 gap-2 px-2 py-1", edit && "hover:bg-(--pick) has-[[data-state=open]]:bg-(--pick)")}>
        {before}
        <span className={cn("flex shrink-0 items-center", small ? "h-[22px]" : "h-[24px]")}>
          <Tick todo={todo} small={small} onTick={onTick} />
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5">
          <button
            type="button"
            data-sort-handle=""
            onClick={() => go({ page: "todo", id: todo.id })}
            aria-keyshortcuts={edit ? "Alt+ArrowUp Alt+ArrowDown" : undefined}
            className={cn("min-w-0 rounded-[4px] text-start break-words decoration-1 underline-offset-2 hover:underline focus-ring", small ? "text-[15px] leading-[22px]" : "text-[18px] leading-6 max-md:text-[17px]", todo.done && "text-ink-2 line-through")}
          >
            {todo.title}
          </button>
          {(faces || todo.due || todo.notes || talk > 0) && (
            <span className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2.5 rounded-[7px] bg-(--chip) px-1.5", small ? "min-h-5" : "min-h-[23px]", edit && "group-hover/row:bg-surface/70")}>
              {talk > 0 && (
                <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-(--brand) px-1 text-[11px] font-bold text-(--brand-ink)">
                  <span className="sr-only">Comments: </span>
                  {talk}
                </span>
              )}
              {faces &&
                (setPeople ? (
                  <PeoplePick value={people} onChange={setPeople} label={`Assigned to ${who}. Change`}>
                    <button type="button" data-no-drag="" className={cn(chip, "rounded-[4px] hover:text-ink focus-ring")}>
                      <Faces ids={people} max={3} size="size-[18px] text-[7.5px]" />
                      {who}
                    </button>
                  </PeoplePick>
                ) : (
                  <span className={chip}>
                    <Faces ids={people} max={3} size="size-[18px] text-[7.5px]" />
                    {who}
                  </span>
                ))}
              {todo.due &&
                (setDue ? (
                  <DayPick value={todo.due} onChange={setDue} label="Due on">
                    <button type="button" data-no-drag="" className={cn(chip, "rounded-[4px] hover:text-ink focus-ring", late && "font-semibold text-(--danger-ink)")}>
                      <CalendarIcon play="none" className="size-3.5" />
                      {clock.day(todo.due)}
                    </button>
                  </DayPick>
                ) : (
                  <span className={cn(chip, late && "font-semibold text-(--danger-ink)")}>
                    <CalendarIcon play="none" className="size-3.5" />
                    {clock.day(todo.due)}
                    {late && <span className="sr-only">, late</span>}
                  </span>
                ))}
              {todo.notes && (
                <span className={chip}>
                  <FileTextIcon play="none" className="size-3.5" />
                  <span className="sr-only">Has notes</span>
                </span>
              )}
            </span>
          )}
          {edit && !todo.done && (
            <span className="flex items-center opacity-0 transition-opacity duration-100 group-focus-within/row:opacity-100 group-hover/row:opacity-100 has-[[data-state=open]]:opacity-100 max-md:hidden">
              {(!people.length || picking) && setPeople && (
                <PeoplePick value={people} onChange={setPeople} onOpen={setPicking} label="Assign to">
                  <button type="button" data-no-drag="" aria-label="Assign it" className={rowButton}>
                    <UserPlusIcon className="size-4" />
                  </button>
                </PeoplePick>
              )}
              {!todo.due && setDue && (
                <DayPick value={null} onChange={setDue} label="Due on">
                  <button type="button" data-no-drag="" aria-label="Pick a day" className={rowButton}>
                    <CalendarIcon className="size-4" />
                  </button>
                </DayPick>
              )}
            </span>
          )}
          {under && <span className="basis-full text-[14px] leading-5 text-ink-2">{under}</span>}
        </div>
        {edit && <TodoMenu todo={todo} className="opacity-0 group-focus-within/row:opacity-100 group-hover/row:opacity-100 data-[state=open]:opacity-100 max-md:-my-2 max-md:size-10 max-md:opacity-100 pointer-coarse:opacity-100" />}
      </div>
    </li>
  )
})
const rowButton = "flex size-6 items-center justify-center rounded-[5px] text-ink-2 hover:bg-surface hover:text-ink focus-ring"
const iconButton = "flex size-9 shrink-0 items-center justify-center rounded-[8px] text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink focus-ring data-[state=open]:bg-hover max-md:size-10"

function Tick({ todo, small, big, onTick }: { todo: HomeTodo; small?: boolean; big?: boolean; onTick?: (todo: HomeTodo, on: boolean) => void }) {
  return (
    <Checkbox
      data-no-drag=""
      data-key={big ? "done" : undefined}
      checked={!!todo.done}
      disabled={!onTick}
      onCheckedChange={(on) => onTick?.(todo, on === true)}
      aria-label={todo.title}
      className={cn("border-2 border-(--ink) bg-surface disabled:opacity-60 aria-checked:border-(--good) aria-checked:bg-(--good) aria-checked:text-surface pointer-coarse:after:-inset-3", big ? "size-7 rounded-[7px] [&_svg]:size-5" : small ? "size-4 rounded-[4px] border-[1.5px]" : "size-5 rounded-[5px] [&_svg]:size-3.5")}
    />
  )
}

function TodoMenu({ todo, className }: { todo: HomeTodo; className?: string }) {
  const { can, orderTodos, todosIn, listOf, listsIn, updateTodo, deleteTodo, createTodo, go, place, say, hear, me } = useHome()
  const list = listOf(todo.listId)
  if (!list) return null
  const open = todosIn(list.id).filter((t) => !t.done)
  const at = open.findIndex((t) => t.id === todo.id)
  const move = (by: number) => {
    const ids = open.map((t) => t.id)
    ids.splice(at + by, 0, ...ids.splice(at, 1))
    void orderTodos(list.id, ids)
    hear(`Moved to place ${at + by + 1} of ${ids.length}`)
  }
  const others = listsIn(list.projectId).filter((l) => l.id !== list.id)
  const mine = todo.people?.includes(me.id)
  const remove = async () => {
    if (place.page === "todo") go({ page: "todos", id: list.projectId })
    const ok = await deleteTodo(todo)
    const { title, people, due, notes } = todo
    if (ok) say("The to-do is deleted", can.todo ? { undo: () => void createTodo({ listId: todo.listId, title, people, due, notes }) } : undefined)
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger data-no-drag="" aria-label={`More for ${todo.title}`} className={cn("flex size-6 shrink-0 items-center justify-center rounded-[5px] text-ink-2 hover:bg-surface hover:text-ink focus-ring", className)}>
        <MoreIcon className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, "min-w-[210px]")}>
        {place.page !== "todo" && <DropdownMenuItem onSelect={() => go({ page: "todo", id: todo.id })}>Open and edit</DropdownMenuItem>}
        {can.editTodo && <DropdownMenuItem onSelect={() => void updateTodo([todo.id], { people: mine ? todo.people?.filter((p) => p !== me.id) : [...(todo.people ?? NONE), me.id] })}>{mine ? "Take me off it" : "Assign it to me"}</DropdownMenuItem>}
        {can.orderTodos && at > 0 && <DropdownMenuItem onSelect={() => move(-1)}>Move up</DropdownMenuItem>}
        {can.orderTodos && at >= 0 && at < open.length - 1 && <DropdownMenuItem onSelect={() => move(1)}>Move down</DropdownMenuItem>}
        {can.editTodo && others.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Move to another list</DropdownMenuLabel>
            {others.map((l) => (
              <DropdownMenuItem key={l.id} onSelect={() => void updateTodo([todo.id], { listId: l.id }).then((ok) => ok && say(`Moved to ${l.name}`))}>
                <span className={cn("size-2.5 rounded-full bg-(--bar)", HUES[l.hue ?? "blue"])} />
                <span className="truncate">{l.name}</span>
              </DropdownMenuItem>
            ))}
          </>
        )}
        {can.deleteTodo && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void remove()} className="text-(--danger-ink)">
              Delete
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ------------------------------------------------------- a sheet of paper */

type Crumb = { name: string; place: HomePlace }

function Paper({ project, crumbs = NONE, bar, actions, children, className }: { project?: HomeProject; crumbs?: Crumb[]; bar?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; className?: string }) {
  const { go } = useHome()
  return (
    <div className="mx-auto min-h-full w-full max-w-[1088px] bg-surface shadow-(--paper) [animation:meadow-page_.26s_var(--motion-out)] max-md:min-h-full min-[1120px]:mb-0">
      <div className="sticky top-0 z-20 flex h-[41px] items-center gap-3 border-b border-line bg-surface px-3 max-md:h-[49px] max-md:px-2">
        {bar ?? (
          <nav aria-label="Where you are" className="min-w-0 flex-1">
            <ol className="flex min-w-0 items-center text-[14px]">
              {[...(project ? [{ name: project.name, place: { page: "project", id: project.id } as HomePlace }] : [{ name: "Home", place: HOME }]), ...crumbs].map((c, n, all) => (
                <li key={c.name + n} className={cn("flex min-w-0 items-center", n === 0 && "max-w-[60%] shrink-0", n > 0 && n < all.length - 1 && "max-md:hidden")}>
                  {n > 0 && (
                    <span aria-hidden="true" className="mx-1 text-ink-3 rtl:-scale-x-100">
                      ‹
                    </span>
                  )}
                  <button type="button" onClick={() => go(c.place)} className={cn("min-h-8 truncate rounded-[5px] px-1 hover:underline focus-ring-inset max-md:min-h-10", n === 0 && "font-semibold")}>
                    {c.name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
      </div>
      <div className={cn("px-10 pt-10 pb-16 max-md:px-4 max-md:pt-6", className)}>{children}</div>
    </div>
  )
}

function Title({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 data-title="" tabIndex={-1} className={cn("text-[35px] leading-[42px] font-black tracking-[-0.005em] text-balance break-words outline-none max-md:text-[27px] max-md:leading-[33px]", className)}>
      {children}
    </h1>
  )
}

function BookmarkButton({ id }: { id: string }) {
  const { bookmarks, bookmark, can } = useHome()
  const on = bookmarks.some((b) => b.id === id)
  if (!can.bookmark) return null
  return (
    <button type="button" aria-pressed={on} onClick={() => bookmark(id, !on)} className={quiet}>
      <BookmarkIcon variant={on ? "solid" : "outline"} className="size-4" />
      <span className="max-md:sr-only">{on ? "Bookmarked" : "Bookmark"}</span>
    </button>
  )
}
const quiet = "inline-flex min-h-8 items-center gap-1.5 rounded-[7px] px-2 text-[14px] transition-colors duration-150 hover:bg-hover focus-ring-inset max-md:min-h-10 max-md:min-w-10 max-md:justify-center"
const primary = "inline-flex h-8 items-center justify-center gap-1.5 rounded-[7px] bg-(--brand) px-3 text-[14.5px] font-semibold text-(--brand-ink) transition-[filter,scale] duration-150 hover:brightness-110 active:scale-[0.98] focus-ring aria-disabled:pointer-events-none aria-disabled:opacity-60 max-md:h-11 max-md:px-4 max-md:text-[16px]"
const secondary = "inline-flex h-8 items-center justify-center gap-1.5 rounded-[7px] border border-(--rim,var(--line-strong)) bg-surface px-3 text-[14.5px] text-(--link) transition-colors duration-150 hover:border-(--brand) focus-ring max-md:h-11 max-md:px-4 max-md:text-[16px]"
const field = "w-full rounded-[8px] border border-line-field bg-field px-3 text-[15px] text-ink placeholder:text-ink-3 focus-ring max-md:text-[16px]"

/* ---------------------------------------------------------- one project */

function ProjectPage({ project }: { project: HomeProject }) {
  const home = useHome()
  const { clock, can, updateProject, openWindow, progressOf, activity, go, bookmarks, bookmark } = home
  const progress = progressOf(project.id)
  const tools = project.tools ?? TOOL_NAMES
  const missing = TOOL_NAMES.filter((t) => !tools.includes(t))
  const happened = activity.filter((a) => a.projectId === project.id)
  const active = activeIn(happened, clock, 7)
  const saved = bookmarks.some((b) => b.id === project.id)
  const spent = project.starts && project.ends ? share(clock.today, project.starts, project.ends) : undefined

  const bar = (
    <>
      <div className="-ms-3 flex h-full min-w-0 flex-1 items-stretch max-md:-ms-2 [&>*]:border-e [&>*]:border-line [&>*:last-child]:border-e-0 min-[720px]:[&>*:last-child]:border-e">
        <div className="flex min-w-0 items-center gap-1 ps-3 pe-3 max-md:ps-2 max-md:pe-2">
          {can.star && (
            <PeoplePick value={project.people} onChange={(people) => void updateProject(project.id, { people })} label="People on this project">
              <button type="button" aria-label={`People on this project: ${project.people.length}`} className="flex size-8 shrink-0 items-center justify-center rounded-full border border-(--edge) transition-colors hover:bg-hover focus-ring max-md:size-10">
                <UsersIcon variant="solid" play="none" className="size-4" />
              </button>
            </PeoplePick>
          )}
          {project.everyone ? <span className="rounded-[6px] bg-(--access) px-2 py-1 text-[13.5px] text-(--access-ink) max-[420px]:hidden">Everyone</span> : <Faces ids={project.people} max={5} size="size-[25px] text-[10px] max-[420px]:nth-[n+3]:hidden" />}
        </div>
        {(progress || can.progress) && (
          <button type="button" onClick={() => openWindow("progress")} className="flex w-[121px] shrink-0 flex-col items-center justify-center text-[12.5px] leading-[15px] transition-colors hover:bg-(--pick) focus-ring-inset max-md:w-[132px]">
            {progress ? (
              <>
                <Gauge value={progress.value} mood={progress.mood} small />
                <span>
                  <span className="sr-only">{progress.value}% along, </span>
                  {MOODS[progress.mood].name} <span aria-hidden="true">•</span> {clock.when(progress.at)}
                </span>
              </>
            ) : (
              <span className="px-2 text-(--link)">How far along?</span>
            )}
          </button>
        )}
        {project.starts && project.ends && spent !== undefined && (
          <div className="flex w-[118px] shrink-0 flex-col items-center justify-center gap-1 text-[12.5px] leading-[15px] max-[720px]:hidden">
            <span aria-hidden="true" className="relative h-2.5 w-[82px] rounded-[2px] bg-fill bg-[repeating-linear-gradient(90deg,transparent_0_7px,var(--line-strong)_7px_8px)]">
              <span className="absolute inset-y-0 start-0 rounded-s-[2px] bg-(--brand)/25" style={{ width: `${spent}%` }} />
              <span className="absolute -inset-y-px w-[3px] rounded-full bg-(--brand)" style={{ insetInlineStart: `${spent}%` }} />
            </span>
            <span>
              {clock.short(project.starts)} to {clock.short(project.ends)}
            </span>
          </div>
        )}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More for this project" className={iconButton}>
          <MoreIcon className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, "min-w-[210px]")}>
          {can.star && <DropdownMenuItem onSelect={() => openWindow("edit-project")}>Edit name and dates</DropdownMenuItem>}
          {can.star && <DropdownMenuItem onSelect={() => void updateProject(project.id, { starred: !project.starred })}>{project.starred ? "Take off the star" : "Star it"}</DropdownMenuItem>}
          {can.bookmark && <DropdownMenuItem onSelect={() => bookmark(project.id, !saved)}>{saved ? "Remove the bookmark" : "Bookmark it"}</DropdownMenuItem>}
          <DropdownMenuItem onSelect={() => go(HOME)}>Back to home</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )

  return (
    <Paper bar={bar}>
      {project.client && <p className="text-[14px] leading-5 text-ink-2">{project.client}</p>}
      <div className="flex items-center gap-3">
        <Title>{project.name}</Title>
        {can.star && (
          <Tip text={project.starred ? "Take off the star" : "Keep it at the top of home"}>
            <button type="button" aria-pressed={!!project.starred} aria-label="Star this project" onClick={() => void updateProject(project.id, { starred: !project.starred })} className="flex size-10 shrink-0 items-center justify-center rounded-full focus-ring">
              <StarIcon variant="solid" className={cn("size-7 transition-colors", project.starred ? "text-(--gold)" : "text-(--star-off) hover:text-(--gold)")} />
            </button>
          </Tip>
        )}
      </div>
      {project.about && <p className="max-w-[760px] text-[18px] leading-6 text-pretty">{project.about}</p>}
      {happened.length > 0 && (
        <ul className="mt-2.5">
          {happened.slice(0, 3).map((a) => (
            <li key={a.id} className="relative flex items-start gap-2 py-[2.5px] text-[14px] leading-5 before:absolute before:inset-y-0 before:start-[7.5px] before:w-px before:bg-line-strong">
              <KindDot kind={a.kind} className="mt-0.5" />
              <span className="min-w-[46px] shrink-0 font-bold tabular-nums">{clock.when(a.at)}</span>
              <span className="min-w-0">
                {shortName(home.person(a.by).name)} {a.did} {a.what && (a.place && a.kind !== "project" && a.kind !== "progress" ? <button type="button" onClick={() => go(a.place!)} className={cn(link, "text-start")}>{a.what}</button> : a.what)}
              </span>
            </li>
          ))}
          <li className="flex items-center gap-2 py-1.5">
            <span className="flex w-4 justify-center">
              <span className="size-2 rounded-full bg-(--curve)" />
            </span>
            <Faces ids={active} max={5} size="size-6 text-[9.5px]" />
            {active.length} {active.length === 1 ? "person" : "people"} active in the last 7 days
          </li>
        </ul>
      )}
      <div className="mt-11 grid grid-cols-1 gap-x-[15px] gap-y-[45px] min-[660px]:grid-cols-2 min-[980px]:grid-cols-3 max-md:mt-8 max-md:gap-y-8">
        {tools.map((tool) => (
          <ToolCard key={tool} tool={tool} project={project} onRemove={can.star ? () => void updateProject(project.id, { tools: tools.filter((t) => t !== tool) }) : undefined} />
        ))}
        {can.star && missing.length > 0 && (
          <div className="pt-[31px]">
            <DropdownMenu>
              <Tip text="Add a tool">
                <DropdownMenuTrigger aria-label="Add a tool" className="flex size-12 items-center justify-center rounded-[8px] border-[1.5px] border-dashed border-(--edge) text-ink-2 transition-colors hover:border-ink hover:bg-fill hover:text-ink focus-ring">
                  <PlusIcon className="size-7" />
                </DropdownMenuTrigger>
              </Tip>
              <DropdownMenuContent align="start" data-density="comfortable" className={cn(look, "w-[326px] max-w-[calc(100vw-24px)] p-2")}>
                <DropdownMenuLabel className="px-2 text-[13px] font-bold text-(--title)">Add a tool</DropdownMenuLabel>
                {missing.map((tool) => {
                  const { name, what, icon: Icon } = TOOLS[tool]
                  return (
                    <DropdownMenuItem key={tool} onSelect={() => void updateProject(project.id, { tools: [...tools, tool] })} className="h-auto gap-3 rounded-[8px] px-2 py-2">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--dark)">
                        <Icon className="size-[18px] text-(--dark-ink)!" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14.5px] leading-5 font-semibold">{name}</span>
                        <span className="block text-[13px] leading-[17px] text-ink-2">{what}</span>
                      </span>
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </Paper>
  )
}

function ToolCard({ tool, project, onRemove }: { tool: HomeTool; project: HomeProject; onRemove?: () => void }) {
  const home = useHome()
  const { go, toolHref, onNavigate } = home
  const { name, page } = TOOLS[tool]
  const href = page ? undefined : toolHref?.(project.id, tool)
  const cover = "rounded-[4px] after:absolute after:inset-x-0 after:bottom-0 after:top-[31px] after:rounded-[8px] hover:underline decoration-1 underline-offset-2 focus-visible:outline-none focus-visible:after:focus-outline"
  const body = { messages: MessagesCard, todos: TodosCard, files: FilesCard, chat: ChatCard, schedule: ScheduleCard, cards: ColumnsCard, questions: QuestionsCard }[tool]
  const Body = body
  const empty = {
    messages: () => !home.in(home.messages, project.id).length,
    todos: () => !home.listsIn(project.id).length,
    files: () => !home.in(home.files, project.id).length,
    chat: () => !home.on(home.comments, project.id).length,
    schedule: () => !home.in(home.events, project.id).length,
    cards: () => !home.in(home.columns, project.id).length,
    questions: () => !home.in(home.questions, project.id).length,
  }[tool]()
  return (
    <section className="group/tool relative min-w-0">
      <h2 className="mb-[7px] truncate text-[18px] leading-6 font-bold tracking-[-0.005em] text-(--title)">
        {page ? (
          <button type="button" onClick={() => go({ page, id: project.id })} className={cover}>
            {name}
          </button>
        ) : href ? (
          <a href={href} onClick={(event) => followLink(event, href, onNavigate)} className={cover}>
            {name}
          </a>
        ) : (
          name
        )}
      </h2>
      <div className={cn("relative h-[326px] overflow-hidden rounded-[8px] border border-line-strong bg-surface transition-colors duration-150", (page || href) && "group-hover/tool:border-(--edge)")}>{empty ? <Sketch tool={tool} /> : <Body project={project} />}</div>
      {empty && onRemove && (
        <Tip text={`Take ${name.toLowerCase()} off this project`}>
          <button type="button" aria-label={`Take ${name.toLowerCase()} off this project`} onClick={onRemove} className={cn(iconButton, "absolute end-2 bottom-2 z-[1]")}>
            <TrashIcon className="size-4" />
          </button>
        </Tip>
      )}
    </section>
  )
}

function MessagesCard({ project }: { project: HomeProject }) {
  const { messages, in: inside, person, clock, go } = useHome()
  const [first, ...rest] = byNewest(inside(messages, project.id))
  return (
    <div className="p-4 pt-3.5">
      <div className="flex items-center gap-2 text-[13.5px] leading-[17px]">
        <Face person={person(first.by)} className="size-8 text-[12px]" />
        <span>
          {person(first.by).name}
          <span className="block text-ink-2">{clock.when(first.at)}</span>
        </span>
      </div>
      <CardLink onClick={() => go({ page: "message", id: first.id })} className="mt-2 text-[15px] leading-5 font-semibold">
        {first.title}
      </CardLink>
      <p className="mt-0.5 line-clamp-3 text-[13px] leading-[15.5px]">{plain(first.text)}</p>
      {rest.length > 0 && <hr className="mt-3 mb-2.5 border-line" />}
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-2">
        {rest.slice(0, 4).map((m) => (
          <li key={m.id} className="flex items-center gap-2">
            <Face person={person(m.by)} className="size-8 text-[12px]" />
            <span className="min-w-0 flex-1">
              <CardLink onClick={() => go({ page: "message", id: m.id })} className="max-w-full truncate text-[14.5px] leading-[18px] font-semibold">
                {m.title}
              </CardLink>
              <span className="block truncate text-[13px] leading-4 text-ink-2">{plain(m.text)}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CardLink({ onClick, className, children }: { onClick: () => void; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={cn("relative z-[1] block rounded-[4px] text-start hover:underline focus-ring", className)}>
      {children}
    </button>
  )
}

function TodosCard({ project }: { project: HomeProject }) {
  const { listsIn, todosIn, can, tick } = useHome()
  const lists = listsIn(project.id)
  const dots = useDots(project.id)
  return (
    <div className="p-4 max-[340px]:p-3">
      {dots.length > 0 && (
        <div className="mb-3 rounded-[8px] bg-(--cream)">
          <Curve dots={dots} small />
        </div>
      )}
      {lists.map((l) => {
        const all = todosIn(l.id)
        const open = all.filter((t) => !t.done)
        return (
          <div key={l.id} className="mb-2">
            <h3 className="flex items-center gap-2 text-[14.5px] leading-[22px] font-semibold">
              <Pie list={l} done={all.length - open.length} all={all.length} className="size-3.5" />
              <span className="truncate">{l.name}</span>
            </h3>
            <ul>
              {open.slice(0, 3).map((t) => (
                <li key={t.id} className="flex items-center gap-2 text-[13.5px] leading-[19px]">
                  <span className="relative z-[1] flex">
                    <Tick todo={t} small onTick={can.editTodo ? (todo, on) => void tick(todo, on) : undefined} />
                  </span>
                  <span className="truncate">{t.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function FilesCard({ project }: { project: HomeProject }) {
  const { files, in: inside } = useHome()
  return (
    <ul className="grid gap-2 p-3 pt-3.5">
      {inside(files, project.id)
        .slice(0, 6)
        .map((file) => (
          <li key={file.id} className="flex items-center gap-2.5">
            <Sheet file={file} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14.5px] leading-[19px] font-semibold">{file.name}</span>
              {file.info && <span className="block truncate text-[13px] leading-[17px] text-ink-2">{file.info}</span>}
            </span>
          </li>
        ))}
    </ul>
  )
}

function ChatCard({ project }: { project: HomeProject }) {
  const { comments, on, person, clock } = useHome()
  const lines = on(comments, project.id).slice(-6)
  return (
    <div className="flex h-full flex-col justify-end gap-2 p-4 ps-3.5">
      {lines.map((line) => (
        <div key={line.id} className="flex shrink-0 items-start gap-0.5">
          <Face person={person(line.by)} className="size-8 text-[12px]" />
          <p className="min-w-0 rounded-[8px] bg-(--chip) px-3 pt-1.5 pb-2 text-[13.5px] leading-[15.5px]">
            <span className="block truncate text-[11.5px] leading-[15px]">
              <b className="font-bold">{person(line.by).name}</b> <span className="text-ink-2">{clock.when(line.at)}</span>
            </span>
            <span className="line-clamp-2">{plain(line.text)}</span>
          </p>
        </div>
      ))}
    </div>
  )
}

function ScheduleCard({ project }: { project: HomeProject }) {
  const { events, in: inside, clock } = useHome()
  const all = inside(events, project.id)
  const next = inTime(all.filter((e) => e.day >= clock.today)).slice(0, 2)
  return (
    <>
      <Month day={clock.today} count={countBy(all, (e) => e.day)} small />
      <ul className="grid gap-2.5 border-t border-line p-3">
        {next.map((event) => (
          <li key={event.id} className="flex items-center gap-2.5">
            <DateTile day={event.day} small />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] leading-[18px] font-semibold">{event.title}</span>
              <span className="block truncate text-[13px] leading-4 text-ink-2">
                {clock.day(event.day)}
                {event.from && `, ${clock.of(event.from)}`}
              </span>
            </span>
          </li>
        ))}
        {!next.length && <li className="text-[13.5px] text-ink-2">Nothing ahead.</li>}
      </ul>
    </>
  )
}

function ColumnsCard({ project }: { project: HomeProject }) {
  const { columns, in: inside } = useHome()
  const all = inside(columns, project.id)
  const box = all.find((c) => !c.hue)
  return (
    <div className="flex h-full flex-col bg-fill">
      {box && (
        <p className="px-3.5 py-4 text-[11.5px] leading-[18px] font-bold tracking-wide">
          {box.name.toUpperCase()} <span className="font-normal text-ink-2">({box.count})</span>
        </p>
      )}
      <ul className="flex min-h-0 flex-1 gap-0.5">
        {all
          .filter((c) => c.hue)
          .map((c) => (
            <li key={c.id} className={cn("flex min-w-0 flex-1 flex-col items-center gap-1 rounded-t-[4px] border-t-4 border-(--bar) bg-(--tint) pt-1.5 text-[11.5px]", HUES[c.hue ?? "blue"])}>
              <span className="text-ink-2">({c.count})</span>
              <span className="font-bold tracking-wide [writing-mode:vertical-rl]">{c.name.toUpperCase()}</span>
            </li>
          ))}
      </ul>
    </div>
  )
}

/** The questions, and room to answer the first one right on the card. */
function QuestionsCard({ project }: { project: HomeProject }) {
  const { questions, in: inside, comments, on, person, comment, can, me, clock } = useHome()
  const [text, setText] = React.useState("")
  const [first, ...rest] = inside(questions, project.id)
  const answers = byNewest(on(comments, first.id))
  const mine = answers.some((a) => a.by === me.id && clock.dayOf(a.at) === clock.today)
  const send = (event: React.FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    const words = text.trim()
    setText("")
    void comment(first.id, words).then((id) => id || setText((now) => (now.trim() ? `${words} ${now}` : words)))
  }
  return (
    <div className="flex h-full flex-col p-4">
      <p className="text-[15px] leading-5 font-semibold">{first.text}</p>
      <p className="text-[13px] leading-[18px] text-ink-2">{first.when}</p>
      <ul className="mt-2.5 grid min-h-0 content-start gap-2 overflow-hidden">
        {answers.slice(0, 3).map((a) => (
          <li key={a.id} className="flex items-start gap-2 text-[13.5px] leading-[17px]">
            <Face person={person(a.by)} className="size-6 text-[9.5px]" />
            <span className="line-clamp-2 min-w-0 pt-0.5">
              <b className="font-semibold">{shortName(person(a.by).name)}</b> {plain(a.text)}
            </span>
          </li>
        ))}
      </ul>
      {can.comment && !mine && (
        <form onSubmit={send} className="relative z-[1] mt-auto flex gap-1.5 pt-2">
          <input value={text} onChange={(event) => setText(event.target.value)} aria-label={`Your answer: ${first.text}`} placeholder="Your answer…" className={cn(field, "h-9 min-w-0 max-md:h-11")} />
          <button type="submit" aria-disabled={!text.trim()} className={cn(primary, "h-9")}>
            Answer
          </button>
        </form>
      )}
      {rest.length > 0 && <p className="mt-2 truncate text-[13px] text-ink-2">Also asked: {rest.map((q) => q.text).join(" ")}</p>}
    </div>
  )
}

/** What an empty tool will hold, scribbled in grey. */
function Sketch({ tool }: { tool: HomeTool }) {
  const wave = (x: number, y: number, w: number) => {
    const steps = Math.round(w / 13)
    return `M${x} ${y + 5}` + Array.from({ length: steps }, (_, n) => `L${x + (n + 0.75) * 13} ${y - 5}L${x + (n + 1) * 13 - 5} ${y + 5}`).join("")
  }
  const rows: [number, number, number][] = [
    [36, 0, 120],
    [84, 1, 190],
    [132, 2, 90],
    [180, 3, 150],
    [228, 4, 110],
  ]
  return (
    <div role="img" aria-label={`${TOOLS[tool].what}. Nothing here yet.`} className="h-full">
      <svg viewBox="0 0 326 326" fill="none" stroke="var(--line-soft)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" className="size-full">
        {tool === "cards" ? (
          <>
            <path d={wave(26, 34, 90)} />
            {[0, 1, 2, 3].map((n) => (
              <path key={n} d={`M${28 + n * 72} 74h54v${200 - n * 36}h-54Z`} />
            ))}
          </>
        ) : tool === "schedule" ? (
          <>
            <path d={wave(110, 34, 100)} />
            {[0, 1, 2, 3, 4].map((n) => (
              <path key={n} d={`M28 ${70 + n * 34}q130 ${n % 2 ? 6 : -6} 268 0`} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <path key={n} d={`M${28 + n * 53.6} 70v136`} />
            ))}
            <path d={wave(70, 246, 120)} />
            <path d="M32 236h20v22h-20Z" />
          </>
        ) : (
          rows.map(([y, n, w]) => (
            <g key={y}>
              {tool === "todos" ? <path d={`M34 ${y - 10}h20v20h-20Z`} strokeWidth={7} /> : tool === "files" ? <path d={`M28 ${y - 14}h${n % 2 ? 24 : 34}v28h-${n % 2 ? 24 : 34}Z`} /> : <circle cx={44} cy={y} r={11} fill="var(--line-soft)" />}
              <path d={wave(76, y, w)} />
              {tool === "chat" && <path d={`M80 ${y + 17}h${w * 0.6}`} strokeWidth={6} />}
            </g>
          ))
        )}
      </svg>
    </div>
  )
}

/** A folder or a page, drawn small. */
function Sheet({ file }: { file: HomeFile }) {
  if (file.kind === "folder")
    return (
      <svg viewBox="0 0 32 32" className={cn("size-8 shrink-0", HUES[file.hue ?? "blue"])} aria-hidden="true">
        <path d="M1 7a2 2 0 0 1 2-2h8l3 3h15a2 2 0 0 1 2 2v4H1Z" fill="color-mix(in oklab,var(--bar) 78%,black)" />
        <path d="M3 9.500h26v4H3Z" fill="white" />
        <path d="M1 11.500h30V25a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z" fill="var(--bar)" />
      </svg>
    )
  const tone = { sheet: "green", picture: "pink", document: "blue" } as const
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8 shrink-0", HUES[file.hue ?? tone[file.kind]])} aria-hidden="true">
      <path d="M5 3a2 2 0 0 1 2-2h12l8 8v20a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill={file.kind === "document" ? "var(--fill)" : "var(--bar)"} stroke={file.kind === "document" ? "var(--edge)" : "none"} />
      <path d="M19 1l8 8h-8Z" fill="color-mix(in oklab,var(--bar) 70%,black)" />
      <path d={{ document: "M9.500 14h13M9.500 18.500h13M9.500 23h8", sheet: "M9.500 14h13v11h-13ZM9.500 19.500h13M16 14v11", picture: "M8.500 25l6-7 4 4.500 2-2 3.500 4.500ZM20 14.500h.01" }[file.kind]} stroke={file.kind === "document" ? "var(--ink-2)" : "white"} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

/* ------------------------------------- to-dos, and the curve over them */

type Dot = { id: string; name: string; hue: HomeHue; at: number }

/** The lists of a project that are on the curve, with where they stand. */
function useDots(projectId: string): Dot[] {
  const { listsIn, curveOf, lists } = useHome()
  const spots = curveOf(projectId)?.spots
  if (!lists.length) return NONE
  return listsIn(projectId)
    .filter((l) => l.onCurve)
    .map((l) => ({ id: l.id, name: l.name, hue: l.hue ?? "blue", at: spots?.[l.id] ?? 0 }))
}

/** How high the curve is at `at`, 0 to 1. */
const rise = (at: number) => Math.exp(-(((at - 50) / 100) ** 2) / 0.0518)
const CURVE = Array.from({ length: 61 }, (_, n) => `${n ? "L" : "M"}${(n / 0.06).toFixed(1)} ${(200 - 185 * rise(n / 0.6)).toFixed(1)}`).join("")

/**
 * Up the first half you find out what to do, down the second you do it. Drag a
 * dot along the line with the mouse or a finger, or move it with the arrow keys.
 */
function Curve({ dots, onMove, small }: { dots: Dot[]; onMove?: (id: string, at: number) => void; small?: boolean }) {
  const plot = React.useRef<HTMLDivElement>(null)
  const [held, setHeld] = React.useState<string | null>(null)
  const height = small ? 120 : 240
  const scale = height / 240
  const labels = apart(dots, small ? 268 : 880, small ? 11 : 20)

  const follow = (event: React.PointerEvent, id: string) => {
    const box = plot.current?.getBoundingClientRect()
    if (!box) return
    const x = ((event.clientX - box.left) / box.width) * 100
    const way = getComputedStyle(plot.current!).direction === "rtl" ? 100 - x : x
    onMove?.(id, Math.round(Math.min(100, Math.max(0, way))))
  }
  const press = (event: React.KeyboardEvent, dot: Dot) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -100, End: 100 }[event.key]
    if (step === undefined || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    onMove?.(dot.id, Math.min(100, Math.max(0, dot.at + step * (event.shiftKey ? 5 : 1))))
  }

  return (
    <div className={cn("relative", small ? "px-3" : "px-[6.35%] max-md:px-4")} style={{ height }}>
      <div ref={plot} className="relative h-full" role={small ? "img" : undefined} aria-label={small ? dots.map((d) => `${d.name}: ${d.at} of 100`).join(", ") : undefined}>
        <svg viewBox="0 0 1000 240" preserveAspectRatio="none" fill="none" stroke="var(--curve)" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={CURVE} strokeWidth={small ? 1.2 : 1.6} vectorEffect="non-scaling-stroke" />
          <path d="M0 211h1000" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <path d="M500 15v185" strokeWidth={1} strokeDasharray="2.500 2.500" vectorEffect="non-scaling-stroke" />
        </svg>
        {!small && (
          <div aria-hidden="true" className="absolute inset-x-0 top-[218px] grid grid-cols-2 text-center text-[11px] leading-4 tracking-wide text-ink-3">
            <span>FINDING THE WAY</span>
            <span>ON THE HOME STRETCH</span>
          </div>
        )}
        {dots.map((dot) => {
          const { down, back } = labels.get(dot.id)!
          const size = small ? 9 : 18
          const label = (
            <span
              aria-hidden="true"
              className={cn("pointer-events-none absolute flex items-center whitespace-nowrap", small ? "text-[8.5px]" : "text-[14px] max-md:hidden", back ? "end-1/2 flex-row-reverse" : "start-1/2")}
              style={{ top: `calc(50% + ${down}px)`, translate: "0 -50%", [back ? "paddingInlineEnd" : "paddingInlineStart"]: size / 2 + 2 }}
            >
              <span className="h-px shrink-0 bg-(--bar)" style={{ width: small ? 4 : 9 }} />
              <span className={cn("rounded-[3px] px-0.5", !small && "bg-(--cream)/80")}>{dot.name}</span>
            </span>
          )
          const spot = { insetInlineStart: `${dot.at}%`, top: (200 - 185 * rise(dot.at)) * scale }
          if (!onMove)
            return (
              <span key={dot.id} className={cn("absolute size-0", HUES[dot.hue])} style={spot}>
                <span className="absolute rounded-full bg-(--bar) shadow-[0_0_0_1.5px_var(--cream)]" style={{ width: size, height: size, insetInlineStart: -size / 2, top: -size / 2 }} />
                {label}
              </span>
            )
          return (
            <span key={dot.id} className={cn("absolute size-0", HUES[dot.hue], held === dot.id && "z-10")} style={spot}>
              {label}
              <button
                type="button"
                role="slider"
                aria-label={dot.name}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={dot.at}
                aria-valuetext={`${dot.at} of 100, ${dot.at < 50 ? "finding the way" : dot.at < 100 ? "on the home stretch" : "done"}`}
                onKeyDown={(event) => press(event, dot)}
                onPointerDown={(event) => {
                  if (event.button) return
                  event.currentTarget.setPointerCapture(event.pointerId)
                  setHeld(dot.id)
                }}
                onPointerMove={(event) => held === dot.id && follow(event, dot.id)}
                onPointerUp={() => setHeld(null)}
                onPointerCancel={() => setHeld(null)}
                className={cn(
                  "absolute -start-[9px] -top-[9px] size-[18px] touch-none rounded-full bg-(--bar) shadow-[0_0_0_2px_var(--cream)] transition-[scale] duration-150 after:absolute after:-inset-[11px] after:rounded-full focus-ring hover:scale-115",
                  held === dot.id ? "scale-125 cursor-grabbing" : "cursor-grab"
                )}
              />
            </span>
          )
        })}
      </div>
    </div>
  )
}

/** Moves the labels of dots that stand close together under each other. */
function apart(dots: Dot[], width: number, line: number) {
  const put: { x: number; end: number; y: number }[] = []
  const where = new Map<string, { back: boolean; down: number }>()
  for (const dot of [...dots].sort((a, b) => rise(b.at) - rise(a.at) || a.at - b.at)) {
    const wide = dot.name.length * line * 0.42 + line
    /* On the outside of the hill, unless the name does not fit there. */
    const back = dot.at < 50 ? dot.at > 30 && (dot.at / 100) * width > wide : dot.at > 70 || ((100 - dot.at) / 100) * width < wide
    const start = (dot.at / 100) * width - (back ? wide : 0)
    const top = (200 - 185 * rise(dot.at)) * (line < 15 ? 0.5 : 1)
    let y = top
    for (const other of put) if (start < other.end && other.x < start + wide && Math.abs(other.y - y) < line) y = other.y + line
    put.push({ x: start, end: start + wide, y })
    where.set(dot.id, { back, down: y - top })
  }
  return where
}

function Pie({ list, done, all, className }: { list: HomeList; done: number; all: number; className?: string }) {
  const part = all ? Math.round((done / all) * 100) : 0
  return <span aria-hidden="true" className={cn("shrink-0 rounded-full", HUES[list.hue ?? "blue"], className)} style={{ background: `conic-gradient(var(--bar) ${part}%, color-mix(in oklab, var(--bar) 42%, var(--surface)) 0)` }} />
}

const SHOWS = { all: "Everything", mine: "Mine", dated: "With a day", free: "Nobody has it" }
type Shows = keyof typeof SHOWS

function TodosPage({ project }: { project: HomeProject }) {
  const home = useHome()
  const { can, listsIn, curveOf, moveCurve, clock, person, me, createList, curves, in: inside, caps, say } = home
  const lists = listsIn(project.id)
  const dots = useDots(project.id)
  const last = curveOf(project.id)
  const [moved, setMoved] = React.useState<Record<string, number> | null>(null)
  const [words, setWords] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [history, setHistory] = React.useState(false)
  const [filter, setFilter] = React.useState("")
  const [show, setShow] = React.useState<Shows>("all")
  const [naming, setNaming] = React.useState(false)
  const older = byNewest(inside(curves, project.id))

  const text = filter.trim().toLowerCase()
  const fits = (todo: HomeTodo) =>
    (!text || todo.title.toLowerCase().includes(text) || (todo.people ?? NONE).some((id) => person(id).name.toLowerCase().includes(text))) &&
    (show === "all" || (show === "mine" ? !!todo.people?.includes(me.id) : show === "dated" ? !!todo.due : !todo.people?.length))
  const filtering = !!text || show !== "all"
  const shown = filtering ? lists.filter((l) => home.todosIn(l.id).some(fits)) : lists

  const save = async () => {
    if (busy) return
    setBusy(true)
    const id = await moveCurve(project.id, { ...Object.fromEntries(dots.map((d) => [d.id, d.at])), ...moved }, words.trim())
    setBusy(false)
    if (!id) return
    setMoved(null)
    setWords("")
    say("The curve is up to date")
  }

  return (
    <Paper project={project} crumbs={[{ name: "Work lists", place: { page: "todos", id: project.id } }]}>
      <Title>Work lists</Title>
      <div className="mt-[9px] flex flex-wrap items-center gap-3 max-md:gap-2">
        {can.list && (
          <button type="button" onClick={() => setNaming(true)} className={primary}>
            <PlusIcon strokeWidth={1.4} className="size-4" />
            New list
          </button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-line-field bg-surface px-2.5 text-[14.5px] transition-colors hover:border-ink-2 focus-ring max-md:h-11">
            <span className="sr-only">Show: </span>
            {SHOWS[show]}
            <ChevronDownIcon className="size-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={cn(look, "min-w-[180px]")}>
            {(Object.keys(SHOWS) as Shows[]).map((s) => (
              <DropdownMenuItem key={s} role="menuitemradio" aria-checked={s === show} onSelect={() => setShow(s)}>
                {SHOWS[s]}
                {s === show && <CheckIcon className="ms-auto" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="relative w-[190px] max-w-full max-md:flex-1">
          <input data-key="filter" value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter the to-dos" placeholder="Filter…" className={cn(field, "h-8 max-md:h-11")} />
          {caps && <span className="absolute inset-y-0 end-2 flex items-center"><Cap>F</Cap></span>}
        </span>
      </div>

      {dots.length > 0 && !filtering && (
        <section aria-label="How the lists are going" className="mt-8 rounded-[8px] bg-(--cream) max-md:-mx-1">
          <div className="relative">
            {moved && (
              <p className="absolute start-3 top-3 z-[11] w-fit rounded-[8px] bg-(--tag) px-3 py-0.5 text-[13.5px] leading-5 font-semibold [animation:meadow-pop_.18s_var(--motion-out)] max-md:hidden">Drag each dot to where it stands now</p>
            )}
            <Curve dots={dots.map((d) => ({ ...d, at: moved?.[d.id] ?? d.at }))} onMove={can.curve ? (id, at) => setMoved((was) => ({ ...was, [id]: at })) : undefined} />
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 px-4 pb-3 text-[13px] md:hidden">
            {dots.map((d) => (
              <li key={d.id} className={cn("flex items-center gap-1.5", HUES[d.hue])}>
                <span className="size-2.5 rounded-full bg-(--bar)" />
                {d.name}
              </li>
            ))}
          </ul>
          <div className="border-t border-line-strong px-2 py-2">
            {moved ? (
              <div className="grid gap-2.5 p-2 [animation:meadow-in_.18s_var(--motion-out)]">
                <textarea value={words} onChange={(event) => setWords(event.target.value)} aria-label="What changed" placeholder="Say what changed, if it helps…" rows={2} className={cn(field, "resize-y py-2")} />
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => void save()} aria-disabled={busy} className={primary}>
                    {busy ? "Saving…" : "Save this update"}
                  </button>
                  <button type="button" onClick={() => (setMoved(null), setWords(""))} className={secondary}>
                    Cancel
                  </button>
                  <span className="text-[13.5px] text-ink-2">Everyone on the project gets to see it.</span>
                </div>
              </div>
            ) : (
              <div className="grid min-h-8 grid-cols-[1fr_auto_1fr] items-center gap-2 max-md:flex max-md:flex-wrap">
                <span>
                  {can.curve && (
                    <button type="button" onClick={() => setMoved({})} className={secondary}>
                      Update
                    </button>
                  )}
                </span>
                <span className="text-[14px] text-ink-2">
                  {last ? `Updated ${clock.ago(last.at)} by ${shortName(person(last.by).name)}` : "Not updated yet"}
                  {older.length > 0 && (
                    <>
                      {" · "}
                      <button type="button" aria-expanded={history} onClick={() => setHistory(!history)} className="min-h-8 rounded-[4px] underline underline-offset-2 hover:text-ink focus-ring">
                        {history ? "Hide the history" : "See the history"}
                      </button>
                    </>
                  )}
                </span>
              </div>
            )}
          </div>
          {history && !moved && (
            <ul className="grid gap-3 px-3 pt-1 pb-3 [animation:meadow-in_.2s_var(--motion-out)] sm:grid-cols-2 lg:grid-cols-3">
              {older.map((update) => (
                <li key={update.id} className="rounded-[8px] border border-line bg-surface p-3">
                  <div className="rounded-[6px] bg-(--cream)">
                    <Curve small dots={dots.map((d) => ({ ...d, at: update.spots[d.id] ?? 0 }))} />
                  </div>
                  <p className="mt-2 flex items-center gap-2 text-[13px]">
                    <Face person={person(update.by)} className="size-6 text-[9.5px]" />
                    {shortName(person(update.by).name)}, {clock.when(update.at)}
                  </p>
                  {update.note && <p className="mt-1 text-[14px] leading-[19px]">{update.note}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <div className="mt-8 grid gap-10 max-md:gap-8">
        {naming && (
          <NewList
            onClose={() => setNaming(false)}
            onMake={(name) => {
              setNaming(false)
              void createList(project.id, name, HUE_NAMES.find((h) => !lists.some((l) => l.hue === h)) ?? "blue")
            }}
          />
        )}
        {shown.map((list, n) => (
          <TodoList key={list.id} list={list} fits={filtering ? fits : undefined} first={n === 0} />
        ))}
        {filtering && !shown.length && (
          <Nothing title="No to-do fits that" text="Try another word, or show everything again.">
            <button type="button" onClick={() => (setFilter(""), setShow("all"))} className={secondary}>
              Show everything
            </button>
          </Nothing>
        )}
        {!lists.length && !naming && (
          <Nothing title="No lists yet" text="A list is one part of the work, with its to-dos under it.">
            {can.list && (
              <button type="button" onClick={() => setNaming(true)} className={primary}>
                Make the first list
              </button>
            )}
          </Nothing>
        )}
      </div>
    </Paper>
  )
}

function NewList({ onMake, onClose }: { onMake: (name: string) => void; onClose: () => void }) {
  const [name, setName] = React.useState("")
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (name.trim()) onMake(name.trim())
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        onClose()
      }}
      className="grid max-w-[560px] gap-2.5 [animation:meadow-in_.18s_var(--motion-out)]"
    >
      <input autoFocus value={name} onChange={(event) => setName(event.target.value)} aria-label="Name of the list" placeholder="Such as Opening day…" className={cn(field, "h-11 text-[19px] font-extrabold max-md:text-[19px]")} />
      <div className="flex gap-2">
        <button type="submit" aria-disabled={!name.trim()} className={primary}>
          Make this list
        </button>
        <button type="button" onClick={onClose} className={secondary}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function TodoList({ list, fits, first }: { list: HomeList; fits?: (todo: HomeTodo) => boolean; first: boolean }) {
  const { todosIn, can, orderTodos, updateList, hear, caps } = useHome()
  const leaving = useLeaving()
  const [showDone, setShowDone] = React.useState(false)
  const [adding, setAdding] = React.useState(false)
  const addButton = React.useRef<HTMLButtonElement>(null)
  const all = todosIn(list.id)
  const open = all.filter((t) => leaving.shows(t) && (!fits || fits(t)))
  const done = all.filter((t) => !leaving.shows(t) && (!fits || fits(t)))
  const byId = new Map(open.map((t) => [t.id, t]))
  const { box, ghost, order, drag, bind } = useSort({
    ids: open.map((t) => t.id),
    on: can.orderTodos && !fits,
    onMove: (ids, id) => {
      void orderTodos(list.id, ids)
      hear(`Moved to place ${ids.indexOf(id) + 1} of ${ids.length}`)
    },
  })
  const held = drag && byId.get(drag)
  const finished = all.filter((t) => t.done).length
  const tick = can.editTodo ? leaving.tick : undefined

  return (
    <section aria-label={list.name}>
      <div className="mb-1 flex min-h-8 items-center gap-2">
        <Pie list={list} done={finished} all={all.length} className="size-5" />
        <h2 className="min-w-0 text-[20px] leading-7 font-extrabold tracking-[-0.01em] break-words">{list.name}</h2>
        <span className="shrink-0 pt-0.5 text-[13.5px] text-ink-2">
          {finished} of {all.length}
          <span className="sr-only"> done</span>
        </span>
        {can.editList && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`More for ${list.name}`} className={cn(iconButton, "size-8 max-md:ms-auto")}>
              <MoreIcon className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent data-density="comfortable" className={cn(look, "min-w-[210px]")}>
              <DropdownMenuItem onSelect={() => void updateList(list.id, { onCurve: !list.onCurve })}>{list.onCurve ? "Take it off the curve" : "Follow it on the curve"}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Colour</DropdownMenuLabel>
              <div className="grid grid-cols-4 gap-1 px-1 pb-1">
                {HUE_NAMES.map((hue) => (
                  <DropdownMenuItem key={hue} aria-label={hue} onSelect={() => void updateList(list.id, { hue })} className="flex h-9 justify-center px-0">
                    <span className={cn("flex size-5 items-center justify-center rounded-full bg-(--bar)", HUES[hue])}>{(list.hue ?? "blue") === hue && <CheckIcon play="none" className="size-3 text-white!" strokeWidth={1.6} />}</span>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <ul ref={box}>
        {order.map((id) => {
          const todo = byId.get(id)
          return (
            todo && (
              <div key={id} role="presentation" {...bind(id)} className={cn("relative select-none [-webkit-touch-callout:none]", drag === id && "[&>*]:invisible before:absolute before:inset-0 before:rounded-[6px] before:border-2 before:border-dashed before:border-(--edge)")}>
                <TodoRow todo={todo} edit={can.editTodo} leaving={leaving.has(id)} onLeft={leaving.left} onTick={tick} />
              </div>
            )
          )
        })}
      </ul>
      {held && (
        <ul ref={ghost} aria-hidden="true" className="pointer-events-none fixed z-50 rounded-[8px] bg-surface px-2 shadow-(--lift)">
          <TodoRow todo={held} />
        </ul>
      )}
      {done.length > 0 && (
        <button type="button" aria-expanded={showDone} onClick={() => setShowDone(!showDone)} className="flex min-h-8 items-center gap-2 rounded-[5px] text-[18px] text-ink-2 hover:text-ink focus-ring max-md:min-h-10 max-md:text-[17px]">
          <span className="flex size-5 items-center justify-center rounded-[5px] border border-(--good) bg-(--good)/12 text-(--good)">
            <ChevronDownIcon play="none" className={cn("size-3 transition-transform duration-150", showDone && "rotate-180")} />
          </span>
          {done.length} completed
        </button>
      )}
      {showDone && (
        <ul className="[animation:meadow-in_.18s_var(--motion-out)]">
          {done.map((todo) => (
            <TodoRow key={todo.id} todo={todo} edit={can.editTodo} onTick={tick} />
          ))}
        </ul>
      )}
      {can.todo &&
        !fits &&
        (adding ? (
          <AddTodo
            listId={list.id}
            onClose={() => {
              setAdding(false)
              requestAnimationFrame(() => addButton.current?.focus())
            }}
          />
        ) : (
          <button ref={addButton} type="button" data-key={first ? "new" : undefined} onClick={() => setAdding(true)} className={cn(link, "ms-7 mt-1 flex min-h-7 items-center gap-2 text-[18px] max-md:min-h-10 max-md:text-[17px]")}>
            Add a to-do
            {caps && first && <Cap>M</Cap>}
          </button>
        ))}
    </section>
  )
}

function AddTodo({ listId, onClose }: { listId: string; onClose: () => void }) {
  const { createTodo, clock, person } = useHome()
  const [title, setTitle] = React.useState("")
  const [people, setPeople] = React.useState<string[]>(NONE)
  const [due, setDue] = React.useState<string | null>(null)
  const [notes, setNotes] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const form = React.useRef<HTMLFormElement>(null)
  React.useEffect(() => {
    form.current?.scrollIntoView({ block: "nearest" })
  }, [])
  const row = "grid grid-cols-[116px_minmax(0,1fr)] items-start gap-3 py-[3px] text-[16px] max-md:grid-cols-[92px_minmax(0,1fr)]"
  const name = "pt-1 text-end font-semibold max-md:pt-2"
  const pick = "min-h-8 w-full rounded-[6px] px-1.5 text-start hover:bg-hover focus-ring max-md:min-h-10"
  return (
    <form
      ref={form}
      onSubmit={(event) => {
        event.preventDefault()
        if (!title.trim()) return input.current?.focus()
        void createTodo({ listId, title: title.trim(), people, due, notes: notes.trim() || undefined })
        setTitle("")
        setNotes("")
        setDue(null)
        input.current?.focus()
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return
        event.preventDefault()
        onClose()
      }}
      className="mt-1 max-w-[760px] scroll-mb-6 [animation:meadow-in_.18s_var(--motion-out)]"
    >
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="size-5 shrink-0 rounded-[5px] border-2 border-(--edge)" />
        <input ref={input} autoFocus value={title} onChange={(event) => setTitle(event.target.value)} aria-label="What has to happen" placeholder="What has to happen?" className="h-9 min-w-0 flex-1 border-b border-(--edge) bg-transparent text-[18px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 focus:border-(--brand) focus:shadow-[0_1px_0_var(--brand)]" />
      </div>
      <div className="mt-2 mb-2.5">
        <div className={row}>
          <span className={name}>Assigned to</span>
          <PeoplePick value={people} onChange={setPeople} label="Assign to">
            <button type="button" className={cn(pick, !people.length && "text-ink-2")}>
              {people.length ? people.map((id) => shortName(person(id).name)).join(", ") : "Pick people…"}
            </button>
          </PeoplePick>
        </div>
        <div className={row}>
          <span className={name}>Due on</span>
          <DayPick value={due} onChange={setDue} label="Due on">
            <button type="button" className={cn(pick, !due && "text-ink-2")}>
              {due ? clock.day(due) : "Pick a day…"}
            </button>
          </DayPick>
        </div>
        <label className={row}>
          <span className={name}>Notes</span>
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={1} placeholder="Notes that help…" className="field-sizing-content min-h-8 w-full resize-none rounded-[6px] bg-transparent px-1.5 py-1 placeholder:text-ink-2 hover:bg-hover focus-ring" />
        </label>
      </div>
      <div className="ms-7 flex gap-2">
        <button type="submit" className={primary}>
          Add it
        </button>
        <button type="button" onClick={onClose} className={secondary}>
          Done adding
        </button>
      </div>
    </form>
  )
}

function TodoPage({ todo, project }: { todo: HomeTodo; project: HomeProject }) {
  const { can, listOf, updateTodo, tick, person, clock, people, caps } = useHome()
  const list = listOf(todo.listId)
  const [title, setTitle] = React.useState<string | null>(null)
  const who = todo.people ?? NONE
  const row = "grid grid-cols-[150px_minmax(0,1fr)] items-start gap-5 text-[18px] leading-7 max-md:grid-cols-[96px_minmax(0,1fr)] max-md:gap-3 max-md:text-[16px]"
  const name = "text-end font-semibold"
  const pick = "-mx-2 -my-0.5 flex min-h-8 w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-[6px] px-2 text-start transition-colors hover:bg-hover focus-ring max-md:min-h-10"
  const [changed, setChanged] = React.useState(false)
  const saveTitle = () => {
    const next = title?.trim()
    setChanged(true)
    setTitle(null)
    if (next && next !== todo.title) void updateTodo([todo.id], { title: next })
  }
  return (
    <Paper
      project={project}
      crumbs={[
        { name: "Work lists", place: { page: "todos", id: project.id } },
        { name: list?.name ?? "List", place: { page: "todos", id: project.id } },
      ]}
      actions={
        <>
          <BookmarkButton id={todo.id} />
          <TodoMenu todo={todo} className="size-9 max-md:size-10 [&_svg]:size-5" />
        </>
      }
      className="pb-0"
    >
      <div className="flex items-start gap-4 max-md:gap-3">
        <span className="flex h-[42px] items-center max-md:h-[33px]">
          <Tick todo={todo} big onTick={can.editTodo ? (t, on) => void tick(t, on) : undefined} />
          {caps && <span className="ms-1"><Cap>D</Cap></span>}
        </span>
        {title === null ? (
          <div className="group/title flex min-w-0 items-start gap-1">
            <Title className={cn(todo.done && "text-ink-2 line-through decoration-2")}>{todo.title}</Title>
            {can.editTodo && (
              <button type="button" autoFocus={changed} aria-label="Change the words" onClick={() => setTitle(todo.title)} className={cn(iconButton, "mt-1")}>
                <PencilIcon className="size-4" />
              </button>
            )}
          </div>
        ) : (
          <input
            autoFocus
            value={title}
            aria-label="The to-do"
            onChange={(event) => setTitle(event.target.value)}
            onBlur={saveTitle}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                saveTitle()
              }
              if (event.key !== "Escape") return
              event.preventDefault()
              setTitle(null)
            }}
            className={cn(field, "h-12 text-[30px] font-extrabold tracking-[-0.012em] max-md:text-[23px]")}
          />
        )}
      </div>
      <p className="mt-1 ps-11 text-[16px] text-ink-2 max-md:ps-10 max-md:text-[14px]">
        {todo.done ? `Done by ${shortName(person(todo.done.by).name)}, ${clock.when(todo.done.at)}` : `${todo.by ? `Added by ${shortName(person(todo.by).name)} to` : "In"} ${list?.name ?? "a list"}`}
      </p>
      <div className="mt-8 mb-12 grid gap-4 max-md:mt-6">
        <div className={row}>
          <span className={cn(name, "max-md:pt-1")}>Assigned to</span>
          {can.editTodo ? (
            <PeoplePick value={who} onChange={(ids) => void updateTodo([todo.id], { people: ids })} label="Assigned to">
              <button type="button" className={cn(pick, !who.length && "text-ink-2")}>
                {who.length ? who.map((id) => <Named key={id} person={person(id)} />) : "Pick people…"}
              </button>
            </PeoplePick>
          ) : (
            <span className="flex flex-wrap gap-x-3">{who.length ? who.map((id) => <Named key={id} person={person(id)} />) : "Nobody yet"}</span>
          )}
        </div>
        <div className={row}>
          <span className={cn(name, "max-md:pt-1")}>Due on</span>
          {can.editTodo ? (
            <DayPick value={todo.due ?? null} onChange={(due) => void updateTodo([todo.id], { due })} label="Due on">
              <button type="button" className={cn(pick, !todo.due && "text-ink-2", !todo.done && todo.due && todo.due < clock.today && "font-semibold text-(--danger-ink)")}>
                {todo.due ? `${clock.long(todo.due)}${!todo.done && todo.due < clock.today ? ", late" : ""}` : "Pick a day…"}
              </button>
            </DayPick>
          ) : (
            <span>{todo.due ? clock.long(todo.due) : "No day"}</span>
          )}
        </div>
        <div className={row}>
          <span className={name}>Notes</span>
          <SoftText value={todo.notes ?? ""} label="Notes" placeholder="Add more about it…" onSave={can.editTodo ? (notes) => void updateTodo([todo.id], { notes: notes || undefined }) : undefined} />
        </div>
      </div>
      <Thread on={todo.id} about="this to-do" people={who.length ? who : people.slice(0, 1).map((p) => p.id)} />
    </Paper>
  )
}

/** Text that turns into a field when you press it, and saves when you leave it. */
function SoftText({ value, label, placeholder, onSave }: { value: string; label: string; placeholder: string; onSave?: (text: string) => void }) {
  const [text, setText] = React.useState<string | null>(null)
  if (!onSave) return value ? <Words text={value} className="text-[17px] leading-7" /> : <span className="text-ink-2">None</span>
  if (text === null)
    return (
      <div className="group/soft relative -mx-2 -my-0.5 rounded-[6px] px-2 transition-colors hover:bg-hover">
        {value ? <Words text={value} className="text-[17px] leading-7 [&_a]:relative [&_a]:z-[1] max-md:text-[16px]" /> : <span className="block min-h-8 text-ink-2">{placeholder}</span>}
        <button type="button" aria-label={value ? `Change: ${label}` : label} onClick={() => setText(value)} className="absolute inset-0 rounded-[6px] focus-ring" />
      </div>
    )
  const save = () => {
    setText(null)
    if (text.trim() !== value) onSave(text.trim())
  }
  return (
    <textarea
      autoFocus
      value={text}
      aria-label={label}
      placeholder={placeholder}
      onChange={(event) => setText(event.target.value)}
      onBlur={save}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save()
        if (event.key !== "Escape") return
        event.preventDefault()
        setText(null)
      }}
      className={cn(field, "field-sizing-content -mx-2 min-h-24 resize-none px-2 py-1 text-[17px] leading-7")}
    />
  )
}

/* --------------------------------- messages, and what people say under them */

function MessagesPage({ project }: { project: HomeProject }) {
  const { messages, in: inside, can, go, person, clock, comments, on, caps } = useHome()
  const [filter, setFilter] = React.useState("")
  const all = byNewest(inside(messages, project.id))
  const text = filter.trim().toLowerCase()
  const shown = text ? all.filter((m) => [m.title, m.text, m.kind, person(m.by).name].join(" ").toLowerCase().includes(text)) : all
  return (
    <Paper project={project} crumbs={[{ name: TOOLS.messages.name, place: { page: "messages", id: project.id } }]}>
      <Title>{TOOLS.messages.name}</Title>
      <div className="mt-[9px] flex flex-wrap items-center gap-3">
        {can.message && (
          <button type="button" data-key="new" onClick={() => go({ page: "write", id: project.id })} className={primary}>
            <PlusIcon strokeWidth={1.4} className="size-4" />
            New message
            {caps && <Cap>M</Cap>}
          </button>
        )}
        <input data-key="filter" value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter the messages" placeholder="Filter…" className={cn(field, "h-8 w-[190px] max-md:h-11 max-md:flex-1")} />
      </div>
      {shown.length ? (
        <ul className="mt-6 border-t border-line">
          {shown.map((m) => {
            const talk = on(comments, m.id).length
            return (
              <li key={m.id} className="relative flex gap-4 border-b border-line py-4 transition-colors hover:bg-(--pick)/60 max-md:gap-3">
                <Face person={person(m.by)} className="size-12 text-[17px] max-md:size-10 max-md:text-[14px]" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-[19px] leading-6 font-semibold tracking-[-0.005em] max-md:text-[17px]">
                    <button type="button" onClick={() => go({ page: "message", id: m.id })} className="text-start after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:focus-outline focus-visible:after:-outline-offset-2">
                      {m.title}
                    </button>
                  </h2>
                  <p className="line-clamp-1 text-[16px] leading-6 max-md:line-clamp-2 max-md:text-[15px]">{plain(m.text)}</p>
                  <p className="text-[14px] text-ink-2">
                    {person(m.by).name}, {clock.when(m.at)}
                    {m.kind && ` · ${m.kind}`}
                  </p>
                </div>
                {talk > 0 && (
                  <span className="mt-1 flex h-6 min-w-6 shrink-0 items-center justify-center self-start rounded-full bg-(--brand) px-1.5 text-[13px] font-bold text-(--brand-ink)">
                    <span className="sr-only">Comments: </span>
                    {talk}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      ) : all.length ? (
        <Nothing title="No message has that in it" text="Try another word.">
          <button type="button" onClick={() => setFilter("")} className={secondary}>
            Clear the filter
          </button>
        </Nothing>
      ) : (
        <Nothing title="No messages yet" text="Post the news here once, and talk it over right under it." />
      )}
    </Paper>
  )
}

const MESSAGE_KINDS = ["Announcement", "Question", "Update", "Idea"]

function WritePage({ project }: { project: HomeProject }) {
  const { createMessage, go } = useHome()
  return (
    <Paper
      project={project}
      crumbs={[
        { name: TOOLS.messages.name, place: { page: "messages", id: project.id } },
        { name: "New message", place: { page: "write", id: project.id } },
      ]}
    >
      <h1 data-title="" tabIndex={-1} className="sr-only">
        New message
      </h1>
      <MessageForm
        people={project.people}
        onCancel={() => go({ page: "messages", id: project.id })}
        onSave={async (values) => {
          const id = await createMessage({ projectId: project.id, ...values })
          if (id) go({ page: "message", id })
          return !!id
        }}
      />
    </Paper>
  )
}

function MessageForm({ message, people, onSave, onCancel }: { message?: HomeMessage; people?: string[]; onSave: (values: Pick<HomeMessage, "title" | "text" | "kind">) => Promise<boolean>; onCancel: () => void }) {
  const { me } = useHome()
  const [title, setTitle] = React.useState(message?.title ?? "")
  const [text, setText] = React.useState(message?.text ?? "")
  const [kind, setKind] = React.useState(message?.kind)
  const [busy, setBusy] = React.useState(false)
  const others = people?.filter((id) => id !== me.id) ?? NONE
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()
        if (busy || !title.trim()) return
        setBusy(true)
        const ok = await onSave({ title: title.trim(), text: text.trim(), kind })
        if (!ok) setBusy(false)
      }}
    >
      <div role="group" aria-label="What kind of message" className="mb-4 flex flex-wrap gap-1.5">
        {MESSAGE_KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(kind === k ? undefined : k)} className={cn("min-h-8 rounded-full border px-3 text-[14px] transition-colors focus-ring max-md:min-h-10", kind === k ? "border-(--dark) bg-(--dark) text-(--dark-ink)" : "border-line-field hover:bg-hover")}>
            {k}
          </button>
        ))}
      </div>
      <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Title" placeholder="Give it a title…" className="w-full border-b border-line-field bg-transparent pb-2 text-[35px] leading-[42px] font-black tracking-[-0.005em] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 focus:border-(--brand) focus:shadow-[0_1px_0_var(--brand)] max-md:text-[27px]" />
      <textarea value={text} onChange={(event) => setText(event.target.value)} aria-label="Message" placeholder="Say it in your own words…" className="field-sizing-content mt-4 min-h-[280px] w-full resize-none rounded-[6px] bg-transparent py-1 text-[20px] leading-[30px] placeholder:text-ink-3 focus-visible:outline-hidden forced-colors:-outline-offset-2 max-md:min-h-[200px] max-md:text-[17px] max-md:leading-[27px]" />
      <p className="mb-4 border-t border-line pt-3 text-[13.5px] text-ink-2">Two stars around words make them **bold**. A line that starts with a dash is a list.</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" aria-disabled={busy || !title.trim()} className={cn(primary, "h-10 px-4 text-[16px]")}>
          {busy ? "Posting…" : message ? "Save the changes" : "Share it"}
        </button>
        <button type="button" onClick={onCancel} className={cn(secondary, "h-10 px-4 text-[16px]")}>
          Cancel
        </button>
        {!message && others.length > 0 && (
          <span className="flex items-center gap-2 text-[14px] text-ink-2 max-md:mt-1">
            <Faces ids={others} max={6} size="size-6 text-[9.5px]" />
            {plural(others.length, "person gets", "people get")} word of it
          </span>
        )}
      </div>
    </form>
  )
}

function MessagePage({ message, project }: { message: HomeMessage; project: HomeProject }) {
  const { person, clock, me, can, updateMessage } = useHome()
  const [editing, setEditing] = React.useState(false)
  const by = person(message.by)
  return (
    <Paper
      project={project}
      crumbs={[{ name: TOOLS.messages.name, place: { page: "messages", id: project.id } }]}
      actions={
        <>
          <BookmarkButton id={message.id} />
          {can.editMessage && message.by === me.id && !editing && (
            <button type="button" onClick={() => setEditing(true)} className={quiet}>
              Edit
            </button>
          )}
        </>
      }
      className="pb-0"
    >
      {editing ? (
        <div className="pb-10">
          <h1 data-title="" tabIndex={-1} className="sr-only">
            Edit {message.title}
          </h1>
          <MessageForm
            message={message}
            onCancel={() => setEditing(false)}
            onSave={async (values) => {
              setEditing(false)
              return updateMessage(message.id, values)
            }}
          />
        </div>
      ) : (
        <article>
          <Title>{message.title}</Title>
          <p className="text-[18px] leading-7 max-md:text-[15px] max-md:leading-6">
            {by.name}, {clock.when(message.at)}
            {message.kind && (
              <>
                {" "}
                <span aria-hidden="true">•</span> {message.kind}
              </>
            )}{" "}
            <span aria-hidden="true">•</span> {plural(project.people.length - 1, "person", "people")} got word of it
          </p>
          <div className="mt-9 mb-14 flex gap-4 max-md:mt-5 max-md:mb-8 max-md:block">
            <Face person={by} className="size-14 text-[20px] max-md:mb-3 max-md:size-10 max-md:text-[14px]" />
            <div className="min-w-0 max-w-[800px] flex-1">
              <Words text={message.text} className="text-[20px] leading-[30px] max-md:text-[17px] max-md:leading-[27px]" />
              <Cheers on={message.id} className="mt-6" />
            </div>
          </div>
        </article>
      )}
      <Thread on={message.id} about="this message" people={project.people} />
    </Paper>
  )
}

/** A few words or an emoji from the people who read it, and room to add yours. */
function Cheers({ on, className }: { on: string; className?: string }) {
  const { cheers, on: about, person, can, cheer, deleteCheer, me } = useHome()
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  const button = React.useRef<HTMLButtonElement>(null)
  const list = about(cheers, on)
  const close = () => {
    setOpen(false)
    setText("")
    requestAnimationFrame(() => button.current?.focus())
  }
  const send = (words: string) => {
    if (!words.trim()) return
    void cheer(on, words.trim())
    close()
  }
  if (!list.length && !can.cheer) return null
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {list.map((c) => {
        const mine = c.by === me.id && deleteCheer
        const inside = (
          <>
            <Face person={person(c.by)} className="size-7 text-[11px]" />
            <span className="sr-only">{person(c.by).name}: </span>
            {c.text}
          </>
        )
        const box = "inline-flex h-[34px] items-center gap-1.5 rounded-full bg-(--chip) ps-[3px] pe-3 text-[16px] [animation:meadow-pop_.22s_var(--motion-spring)]"
        return mine ? (
          <button key={c.id} type="button" onClick={() => void deleteCheer?.(c.id)} aria-label={`Take back your ${c.text}`} className={cn(box, "group/cheer transition-colors hover:bg-hover focus-ring")}>
            {inside}
            <XIcon play="none" className="-me-1.5 hidden size-3.5 text-ink-2 group-hover/cheer:block group-focus-visible/cheer:block" />
          </button>
        ) : (
          <span key={c.id} className={box}>
            {inside}
          </span>
        )
      })}
      {can.cheer &&
        (open ? (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              send(text)
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return
              event.preventDefault()
              close()
            }}
            className="flex max-w-full flex-wrap items-center gap-1 rounded-[18px] bg-(--chip) p-1 [animation:meadow-pop_.16s_var(--motion-out)]"
          >
            <Face person={me} className="size-7 text-[11px]" />
            <input autoFocus value={text} maxLength={CHEER_MAX} onChange={(event) => setText(event.target.value)} aria-label={`Cheer, up to ${CHEER_MAX} letters`} placeholder="A word or two…" className="h-8 w-[136px] rounded-full bg-transparent px-1.5 text-[16px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2" />
            <button type="submit" aria-label="Send" aria-disabled={!text.trim()} className="flex size-8 items-center justify-center rounded-full bg-(--good) text-surface focus-ring aria-disabled:opacity-45 max-md:size-10">
              <CheckIcon strokeWidth={1.5} className="size-4" />
            </button>
            {CHEERS.map((sign) => (
              <button key={sign} type="button" aria-label={`Send ${sign}`} onClick={() => send(text + sign)} className="flex size-8 items-center justify-center rounded-full text-[18px] transition-[background-color,scale] duration-150 hover:scale-115 hover:bg-surface focus-ring max-md:size-10">
                {sign}
              </button>
            ))}
            <button type="button" aria-label="Close" onClick={close} className="flex size-8 items-center justify-center rounded-full text-ink-2 hover:bg-surface focus-ring max-md:size-10">
              <XIcon className="size-4" />
            </button>
          </form>
        ) : (
          <Tip text="Cheer">
            <button ref={button} type="button" aria-label="Cheer" onClick={() => setOpen(true)} className="flex size-[34px] items-center justify-center rounded-full bg-(--chip) text-ink-2 transition-colors hover:bg-hover hover:text-ink focus-ring max-md:size-10">
              <SmileIcon className="size-[18px]" />
            </button>
          </Tip>
        ))}
    </div>
  )
}

function Thread({ on, about, people }: { on: string; about: string; people: string[] }) {
  const { comments, on: of, can, comment, me } = useHome()
  const list = of(comments, on)
  const told = [...new Set([...people, ...list.map((c) => c.by)])].filter((id) => id !== me.id)
  return (
    <section aria-label={`Comments on ${about}`} className="-mx-10 border-t border-line max-md:-mx-4">
      <ul>
        {list.map((c) => (
          <Comment key={c.id} comment={c} />
        ))}
      </ul>
      {can.comment && (
        <div className="px-10 pt-7 pb-10 max-md:px-4 max-md:pt-5">
          <Composer onSend={(text) => comment(on, text)} />
          {told.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-[14px] text-ink-2">
              <Faces ids={told} max={8} size="size-6 text-[9.5px]" />
              {plural(told.length, "person hears", "people hear")} about it when you comment.
            </div>
          )}
        </div>
      )}
    </section>
  )
}

function Comment({ comment }: { comment: HomeComment }) {
  const { person, clock, me, can, updateComment, deleteComment, comment: send, say } = useHome()
  const [text, setText] = React.useState<string | null>(null)
  const by = person(comment.by)
  const mine = comment.by === me.id
  const save = () => {
    const next = text?.trim()
    setText(null)
    if (next && next !== comment.text) void updateComment(comment.id, next)
  }
  return (
    <li className="flex gap-4 border-b border-line px-10 py-6 max-md:gap-3 max-md:px-4 max-md:py-4">
      <Face person={by} className="size-14 text-[20px] max-md:size-9 max-md:text-[13px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 text-[18px] leading-7 max-md:text-[15px] max-md:leading-6">
            <b className="font-bold">{by.name}</b>
            <span className="text-ink-2">
              {by.role && `, ${by.role}`} <span aria-hidden="true">•</span> {clock.when(comment.at)}
            </span>
          </p>
          {mine && (can.editComment || can.deleteComment) && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="More for your comment" className={cn(iconButton, "-my-1")}>
                <MoreIcon className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" data-density="comfortable" className={look.join(" ")} onCloseAutoFocus={(event) => text !== null && event.preventDefault()}>
                {can.editComment && <DropdownMenuItem onSelect={() => setText(comment.text)}>Edit</DropdownMenuItem>}
                {can.deleteComment && (
                  <DropdownMenuItem className="text-(--danger-ink)" onSelect={() => void deleteComment(comment.id).then((ok) => ok && say("The comment is deleted", { undo: () => void send(comment.on, comment.text) }))}>
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        {text === null ? (
          <Words text={comment.text} className="max-w-[800px] text-[18px] leading-7 max-md:text-[16px] max-md:leading-[25px]" />
        ) : (
          <div className="mt-1 grid gap-2">
            <textarea
              autoFocus
              value={text}
              aria-label="Your comment"
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save()
                if (event.key !== "Escape") return
                event.preventDefault()
                setText(null)
              }}
              className={cn(field, "field-sizing-content min-h-24 resize-none py-2 text-[17px] leading-7")}
            />
            <div className="flex gap-2">
              <button type="button" onClick={save} className={primary}>
                Save
              </button>
              <button type="button" onClick={() => setText(null)} className={secondary}>
                Cancel
              </button>
            </div>
          </div>
        )}
        <Cheers on={comment.id} className="mt-3" />
      </div>
    </li>
  )
}

/** Where you write a comment. A send that fails gives the words back. */
function Composer({ onSend }: { onSend: (text: string) => Promise<unknown> }) {
  const { me, caps } = useHome()
  const [text, setText] = React.useState("")
  const send = () => {
    const words = text.trim()
    if (!words) return
    setText("")
    void onSend(words).then((ok) => ok || setText((now) => (now.trim() ? `${words}\n\n${now}` : words)))
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className="flex gap-4 max-md:gap-3"
    >
      <Face person={me} className="size-14 text-[20px] max-md:size-9 max-md:text-[13px]" />
      <div className="min-w-0 flex-1">
        <span className="flex items-start gap-2">
          <textarea
            data-key="comment"
            value={text}
            rows={2}
            aria-label="Add your comment"
            placeholder="Add your comment…"
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return
              event.preventDefault()
              send()
            }}
            className="field-sizing-content min-h-[84px] w-full resize-none rounded-[8px] border border-transparent bg-transparent px-3 py-3 text-[18px] leading-7 transition-colors placeholder:text-ink-2 hover:border-line-strong focus:border-(--edge) focus-visible:outline-hidden forced-colors:-outline-offset-2 max-md:border-line-strong max-md:text-[16px]"
          />
          {caps && <Cap>C</Cap>}
        </span>
        {text.trim() && (
          <button type="submit" className={cn(primary, "mt-2 [animation:meadow-in_.16s_var(--motion-out)]")}>
            Add this comment
          </button>
        )}
      </div>
    </form>
  )
}

/* ------------------------------------------- the chat and the schedule */

function ChatPage({ project }: { project: HomeProject }) {
  return (
    <Paper project={project} crumbs={[{ name: "Chat", place: { page: "chat", id: project.id } }]} className="flex min-h-[calc(100svh-160px)] flex-col pt-6 pb-0 max-md:min-h-[calc(100svh-168px)]">
      <h1 data-title="" tabIndex={-1} className="sr-only">
        Chat of {project.name}
      </h1>
      <Lines on={project.id} empty="Nobody has said anything yet. Say hello." />
    </Paper>
  )
}

/** Lines of a talk, the newest at the bottom, with a place to write under them. */
function Lines({ on, empty, narrow }: { on: string; empty: string; narrow?: boolean }) {
  const { comments, on: of, person, clock, me, can, comment } = useHome()
  const [text, setText] = React.useState("")
  const list = of(comments, on)
  const end = React.useRef<HTMLDivElement>(null)
  const count = list.length
  React.useEffect(() => {
    end.current?.scrollIntoView({ block: "end" })
  }, [count])
  const send = () => {
    const words = text.trim()
    if (!words) return
    setText("")
    void comment(on, words).then((id) => id || setText((now) => (now.trim() ? `${words}\n\n${now}` : words)))
  }
  return (
    <>
      <div role="log" aria-label="What was said" className="flex flex-1 flex-col justify-end gap-2.5 pb-4">
        {!count && <p className="my-auto py-10 text-center text-[15px] text-ink-2">{empty}</p>}
        {list.map((line, n) => {
          const mine = line.by === me.id
          const today = clock.dayOf(line.at)
          const head = !n || today !== clock.dayOf(list[n - 1].at)
          return (
            <React.Fragment key={line.id}>
              {head && <p className="py-2 text-center text-[13px] font-semibold text-ink-2">{today === clock.today ? "Today" : clock.long(today)}</p>}
              <div className={cn("flex items-start gap-1.5", mine && "flex-row-reverse")}>
                <Face person={person(line.by)} className={narrow ? "size-8 text-[12px]" : "size-10 text-[14px]"} />
                <div className={cn("min-w-0 max-w-[78%] rounded-[10px] px-3.5 pt-1.5 pb-2", mine ? "bg-(--pick)" : narrow ? "bg-surface" : "bg-(--chip)")}>
                  <p className="text-[12.5px] leading-[18px]">
                    <b className="font-bold">{person(line.by).name}</b> <span className="text-ink-2">{clock.time(line.at)}</span>
                  </p>
                  <Words text={line.text} className={narrow ? "text-[14.5px] leading-5" : "text-[16px] leading-[23px]"} />
                </div>
              </div>
            </React.Fragment>
          )
        })}
      </div>
      {can.comment && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            send()
          }}
          className={cn("sticky bottom-0 flex items-end gap-2 pt-1", narrow ? "bg-page pb-3" : "bg-surface pb-5 max-md:pb-3")}
        >
          <textarea
            data-key="comment"
            value={text}
            rows={1}
            aria-label="Say something"
            placeholder="Say something…"
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
              event.preventDefault()
              send()
            }}
            className={cn(field, "field-sizing-content max-h-40 min-h-11 resize-none py-2.5 text-[16px] leading-[22px]")}
          />
          <button type="submit" aria-label="Send" aria-disabled={!text.trim()} className={cn(primary, "size-11 shrink-0 px-0 max-md:px-0")}>
            <ArrowUpIcon strokeWidth={1.4} className="size-5" />
          </button>
        </form>
      )}
      <div ref={end} />
    </>
  )
}

function SchedulePage({ project }: { project: HomeProject }) {
  const { events, in: inside, clock, can, person, caps } = useHome()
  const all = inside(events, project.id)
  const [day, setDay] = React.useState(clock.today)
  const [adding, setAdding] = React.useState(false)
  const add = React.useRef<HTMLButtonElement>(null)
  const days = countBy(all, (e) => e.day)
  const from = inTime(all.filter((e) => e.day >= day))
  const groups = [...new Set(from.map((e) => e.day))]
  return (
    <Paper project={project} crumbs={[{ name: "Schedule", place: { page: "schedule", id: project.id } }]}>
      <Title>Schedule</Title>
      {can.event && !adding && (
        <button ref={add} type="button" data-key="new" onClick={() => setAdding(true)} className={cn(primary, "mt-[9px]")}>
          <PlusIcon strokeWidth={1.4} className="size-4" />
          New event
          {caps && <Cap>M</Cap>}
        </button>
      )}
      <div className="mt-7 grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-[8px] border border-line-strong">
          <Month day={day} onDay={setDay} count={days} marked />
        </div>
        <div className="min-w-0">
          {adding && (
            <NewEvent
              project={project}
              day={day}
              onDay={setDay}
              onClose={() => {
                setAdding(false)
                requestAnimationFrame(() => add.current?.focus())
              }}
            />
          )}
          <h2 className="mb-1 text-[20px] font-extrabold tracking-[-0.01em]">From {day === clock.today ? "today" : clock.long(day)}</h2>
          {groups.length ? (
            <ul>
              {groups.map((d) => (
                <li key={d} className="flex gap-4 border-b border-line py-4">
                  <DateTile day={d} today={d === clock.today} />
                  <ul className="grid min-w-0 flex-1 gap-3">
                    {from
                      .filter((e) => e.day === d)
                      .map((e) => (
                        <li key={e.id}>
                          <p className="text-[17px] leading-6 font-semibold break-words">{e.title}</p>
                          <p className="flex flex-wrap items-center gap-2 text-[15px] leading-6 text-ink-2">
                            {timeOf(e, clock)}
                            <Faces ids={e.people ?? NONE} max={5} size="size-5 text-[8px]" />
                            <span className="sr-only">{(e.people ?? NONE).map((id) => person(id).name).join(", ")}</span>
                          </p>
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[16px] text-ink-2">Nothing planned from this day on.</p>
          )}
        </div>
      </div>
    </Paper>
  )
}

function NewEvent({ project, day, onDay, onClose }: { project: HomeProject; day: string; onDay: (day: string) => void; onClose: () => void }) {
  const { createEvent, clock, me } = useHome()
  const [title, setTitle] = React.useState("")
  const [from, setFrom] = React.useState("")
  const [to, setTo] = React.useState("")
  const [people, setPeople] = React.useState<string[]>([me.id])
  const bad = !!from && !!to && to <= from
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (!title.trim() || bad) return
        void createEvent({ projectId: project.id, title: title.trim(), day, from: from || undefined, to: (from && to) || undefined, people })
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return
        event.preventDefault()
        onClose()
      }}
      className="mb-7 grid gap-3 rounded-[8px] bg-(--cream) p-4 [animation:meadow-in_.18s_var(--motion-out)]"
    >
      <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} aria-label="What is it" placeholder="What is it?" className={cn(field, "h-10 text-[17px] font-semibold max-md:h-11")} />
      <div className="flex flex-wrap items-center gap-2 text-[15px]">
        <DayPick value={day} onChange={(next) => next && onDay(next)} label="Day" needed>
          <button type="button" className={cn(field, "h-9 w-auto max-md:h-11")}>
            {clock.day(day)}
          </button>
        </DayPick>
        <input type="time" value={from} onChange={(event) => setFrom(event.target.value)} aria-label="Starts at" className={cn(field, "h-9 w-auto max-md:h-11")} />
        to
        <input type="time" value={to} onChange={(event) => setTo(event.target.value)} aria-label="Ends at" aria-invalid={bad} className={cn(field, "h-9 w-auto aria-invalid:border-(--danger) max-md:h-11")} />
        <PeoplePick value={people} onChange={setPeople} label="Who is in">
          <button type="button" aria-label={`Who is in: ${people.length}`} className={cn(field, "flex h-9 w-auto items-center gap-2 max-md:h-11")}>
            {people.length ? <Faces ids={people} max={4} size="size-6 text-[9.5px]" /> : "Who is in?"}
          </button>
        </PeoplePick>
      </div>
      {bad && (
        <p role="alert" className="text-[14px] text-(--danger-ink)">
          It ends before it starts.
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" aria-disabled={!title.trim() || bad} className={primary}>
          Add this event
        </button>
        <button type="button" onClick={onClose} className={secondary}>
          Cancel
        </button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------- what happened */

function Timeline({ list, plainPlace }: { list: HomeActivity[]; plainPlace?: boolean }) {
  const { person, clock, projectById, go } = useHome()
  return (
    <ul className="mt-2.5">
      {list.map((a) => {
        const project = projectById(a.projectId)
        return (
          <li key={a.id} className="relative pb-[9px] ps-[25px] text-[14px] leading-[19.5px] before:absolute before:inset-y-0 before:start-[7.5px] before:w-px before:bg-line-strong last:before:bottom-2">
            <KindDot kind={a.kind} className="absolute start-0 top-0.5" />
            <p className="text-[13px] leading-[18px] text-ink-2">{clock.when(a.at)}</p>
            <p className="break-words">
              <Face person={person(a.by)} className="-my-1 me-1 inline-flex size-[17px] align-[2px] text-[7.5px]" />
              <b className="font-bold">{shortName(person(a.by).name)}</b> {a.did}{" "}
              {a.what &&
                (a.place ? (
                  <button type="button" onClick={() => go(a.place!)} className={cn(link, "inline text-start font-semibold")}>
                    {a.what}
                  </button>
                ) : (
                  <b className="font-semibold">{a.what}</b>
                ))}
              {project && project.name !== a.what && !plainPlace && (
                <>
                  {" "}
                  <span aria-hidden="true">·{"\u00a0"}</span>
                  <button type="button" onClick={() => go({ page: "project", id: project.id })} className="inline rounded-[3px] text-start hover:underline focus-ring">
                    {project.name}
                  </button>
                </>
              )}
            </p>
          </li>
        )
      })}
    </ul>
  )
}

function KindDot({ kind, className }: { kind: HomeKind; className?: string }) {
  const { icon: Icon, tone } = KINDS[kind]
  return (
    <span aria-hidden="true" className={cn("relative z-[1] flex size-4 shrink-0 items-center justify-center rounded-full text-white", tone, className)}>
      <Icon play="none" strokeWidth={1.5} className="size-[62%]" />
    </span>
  )
}

function DaysOf({ list }: { list: HomeActivity[] }) {
  const { clock } = useHome()
  const days = [...new Set(list.map((a) => clock.dayOf(a.at)))]
  return days.map((d) => (
    <section key={d} className="mt-7 first:mt-5">
      <h2 className="text-[19px] font-extrabold tracking-[-0.01em]">{d === clock.today ? "Today" : clock.long(d)}</h2>
      <Timeline list={list.filter((a) => clock.dayOf(a.at) === d)} />
    </section>
  ))
}

function ActivityPage() {
  const { activity, person, projectById } = useHome()
  const [filter, setFilter] = React.useState("")
  const text = filter.trim().toLowerCase()
  const shown = text ? activity.filter((a) => [person(a.by).name, a.did, a.what, projectById(a.projectId)?.name].join(" ").toLowerCase().includes(text)) : activity
  return (
    <Paper crumbs={[{ name: "All activity", place: { page: "activity" } }]}>
      <div className="mx-auto max-w-[640px]">
        <Title>All activity</Title>
        <input data-key="filter" value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter by person, project or words" placeholder="Filter by person, project or words…" className={cn(field, "mt-2 h-9 max-w-[320px] max-md:h-11 max-md:max-w-none")} />
        {shown.length ? <DaysOf list={shown} /> : <Nothing title={activity.length ? "Nothing like that happened" : "Nothing has happened yet"} text={activity.length ? "Try a name or another word." : "Once people post, add and finish things, you follow it here."} />}
      </div>
    </Paper>
  )
}

/* ---------------------------------------- windows: progress, a new project */

const GAUGE = { x: 230, y: 712, out: 698, in: 658, half: 18.3 }
const angleOf = (value: number) => -GAUGE.half + (GAUGE.half * 2 * value) / 100
const spotOf = (r: number, angle: number) => `${(GAUGE.x + r * Math.sin((angle * Math.PI) / 180)).toFixed(1)} ${(GAUGE.y - r * Math.cos((angle * Math.PI) / 180)).toFixed(1)}`
const band = (outer: number, inner: number, from: number, to: number) => `M${spotOf(outer, from)}A${outer} ${outer} 0 0 1 ${spotOf(outer, to)}L${spotOf(inner, to)}A${inner} ${inner} 0 0 0 ${spotOf(inner, from)}Z`

/** A shallow arc that fills up to the hand. With `onChange` the hand can be dragged. */
function Gauge({ value, mood, small, onChange }: { value: number; mood: HomeMood; small?: boolean; onChange?: (value: number) => void }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [held, setHeld] = React.useState(false)
  const follow = (event: React.PointerEvent) => {
    const at = box.current?.getBoundingClientRect()
    if (!at) return
    const unit = at.width / 460
    const angle = (Math.atan2((event.clientX - at.left) / unit - GAUGE.x, GAUGE.y - (event.clientY - at.top) / unit) * 180) / Math.PI
    onChange?.(Math.round(Math.min(100, Math.max(0, ((angle + GAUGE.half) / (GAUGE.half * 2)) * 100))))
  }
  const press = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -100, End: 100 }[event.key]
    if (step === undefined) return
    event.preventDefault()
    onChange?.(Math.min(100, Math.max(0, value + step)))
  }
  const line = small ? 5 : 1.6
  const drawing = (
    <svg viewBox="0 0 460 92" fill="none" className={cn("block overflow-visible", small ? "h-[17px] w-[86px]" : "w-full")} aria-hidden="true">
      <path d={band(GAUGE.out, GAUGE.in, -GAUGE.half, GAUGE.half)} stroke="var(--edge)" strokeWidth={small ? 4 : line} strokeLinejoin="round" fill="var(--surface)" />
      {Array.from({ length: 9 }, (_, n) => (
        <path key={n} d={`M${spotOf(GAUGE.in, angleOf((n + 1) * 10))}L${spotOf(n === 4 ? 684 : n % 2 ? 680 : 674, angleOf((n + 1) * 10))}`} stroke="var(--line-strong)" strokeWidth={small ? 4 : line} />
      ))}
      {value > 0 && <path d={band(684, 666, angleOf(0) + 0.3, angleOf(value))} fill="var(--mood)" />}
      <g transform={`rotate(${angleOf(value).toFixed(2)} ${GAUGE.x} ${GAUGE.y})`}>
        <path d={small ? "M218 0h24l-6 66h-12Z" : "M217 7a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3l-7 52a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3Z"} fill="var(--mood)" stroke="var(--surface)" strokeWidth={small ? 6 : 2} />
        {!small && <path d="M225 9v11M230 9v11M235 9v11" stroke="var(--surface)" strokeWidth={1.6} strokeLinecap="round" />}
      </g>
    </svg>
  )
  if (!onChange) return <span className={cn("block", MOODS[mood].tone)}>{drawing}</span>
  return (
    <div
      ref={box}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label="How far along"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={`${value} percent`}
      onKeyDown={press}
      onPointerDown={(event) => {
        if (event.button) return
        event.currentTarget.setPointerCapture(event.pointerId)
        setHeld(true)
        follow(event)
      }}
      onPointerMove={(event) => held && follow(event)}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      className={cn("mx-auto w-full max-w-[460px] touch-none rounded-[10px] focus-ring", held ? "cursor-grabbing" : "cursor-grab", MOODS[mood].tone)}
    >
      {drawing}
    </div>
  )
}

const windowBox = "gap-0 rounded-[14px] p-0"

function ProgressDialog({ open, onOpenChange, project }: { open: boolean; onOpenChange: (open: boolean) => void; project?: HomeProject }) {
  return (
    <Dialog open={open && !!project} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" className={cn(look, windowBox, "sm:max-w-[640px]")}>
        {project && <ProgressForm project={project} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function ProgressForm({ project, onDone }: { project: HomeProject; onDone: () => void }) {
  const { progressOf, progressList, in: inside, setProgress, can, person, clock, say } = useHome()
  const last = progressOf(project.id)
  const [value, setValue] = React.useState(last?.value ?? 0)
  const [mood, setMood] = React.useState<HomeMood>(last?.mood ?? "good")
  const [words, setWords] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const older = byNewest(inside(progressList, project.id))
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    const id = await setProgress(project.id, value, mood, words.trim())
    setBusy(false)
    if (!id) return
    say(`${project.name} is ${value}% along`)
    onDone()
  }
  return (
    <>
      <form onSubmit={save} className="px-8 pt-9 pb-7 max-md:px-4 max-md:pt-8">
        <DialogTitle className="text-center text-[30px] leading-9 font-extrabold tracking-[-0.012em] max-md:text-[25px]">How far along is it?</DialogTitle>
        <DialogDescription className="text-center text-[16px] text-ink-2">{project.name}</DialogDescription>
        <div className="mt-6">
          <Gauge value={value} mood={mood} onChange={can.progress ? setValue : undefined} />
        </div>
        <p className="mt-1 text-center text-[18px] font-extrabold tabular-nums">{value}%</p>
        {can.progress && (
          <>
            <fieldset className="mt-4 text-center">
              <legend className="w-full text-[16px] font-semibold">How does it feel?</legend>
              <div className="mt-1.5 flex flex-wrap justify-center gap-x-5">
                {(Object.keys(MOODS) as HomeMood[]).map((m) => (
                  <label key={m} className={cn("flex min-h-10 cursor-pointer items-center gap-2 text-[16px]", MOODS[m].tone)}>
                    <input type="radio" name="mood" checked={mood === m} onChange={() => setMood(m)} className="peer sr-only" />
                    <span className="flex size-[26px] items-center justify-center rounded-full border-2 border-transparent transition-colors duration-150 peer-checked:border-(--mood) peer-focus-visible:focus-outline">
                      <span className="size-[18px] rounded-full bg-(--mood)" />
                    </span>
                    {MOODS[m].name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-[16px] font-semibold">Say why it moved</span>
              <textarea value={words} onChange={(event) => setWords(event.target.value)} rows={3} placeholder="What went well, what is in the way…" className={cn(field, "resize-y py-2 text-[16px] leading-6")} />
            </label>
            <div className="mt-4 flex gap-2">
              <button type="submit" aria-disabled={busy} className={cn(primary, "h-10 px-4 text-[16px]")}>
                {busy ? "Saving…" : "Save"}
              </button>
              <button type="button" onClick={onDone} className={cn(secondary, "h-10 px-4 text-[16px]")}>
                Cancel
              </button>
            </div>
          </>
        )}
      </form>
      {older.length > 0 && (
        <section aria-label="Before this" className="border-t border-line bg-(--cream) px-8 py-5 max-md:px-4">
          <h3 className="mb-3 text-[16px] font-semibold">Before this</h3>
          <ul className="grid gap-3">
            {older.map((update) => (
              <li key={update.id} className="flex gap-4 rounded-[8px] border border-line bg-surface p-3.5 max-md:gap-3">
                <span className="w-[86px] shrink-0 text-center text-[13px] font-semibold">
                  <Gauge value={update.value} mood={update.mood} small />
                  {update.value}%
                </span>
                <span className="min-w-0 text-[14px] leading-5">
                  <b className="font-semibold">{person(update.by).name}</b>{" "}
                  <span className="text-ink-2">
                    {clock.when(update.at)}, {MOODS[update.mood].name.toLowerCase()}
                  </span>
                  {update.note && <span className="mt-0.5 block text-[15px] leading-[22px]">{update.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

/** Makes a project, or changes the one you pass. */
function NewProject({ open, onOpenChange, project }: { open: boolean; onOpenChange: (open: boolean) => void; project?: HomeProject }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" className={cn(look, windowBox, "sm:max-w-[640px]")}>
        <ProjectForm project={project} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function ProjectForm({ project, onDone }: { project?: HomeProject; onDone: () => void }) {
  const { createProject, updateProject, go, me, clock, person } = useHome()
  const [name, setName] = React.useState(project?.name ?? "")
  const [about, setAbout] = React.useState(project?.about ?? "")
  const [client, setClient] = React.useState(project?.client ?? "")
  const [hue, setHue] = React.useState(project ? project.hue : ("green" as HomeHue | undefined))
  const [people, setPeople] = React.useState(project?.people ?? [me.id])
  const [starts, setStarts] = React.useState<string | null>(project?.starts ?? null)
  const [ends, setEnds] = React.useState<string | null>(project?.ends ?? null)
  const [tools, setTools] = React.useState<HomeTool[]>(project?.tools ?? ["messages", "todos", "files", "chat", "schedule"])
  const [busy, setBusy] = React.useState(false)
  const [tried, setTried] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const nameless = tried && !name.trim()
  const wrong = !!starts && !!ends && ends < starts
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (!name.trim()) return input.current?.focus()
    if (busy || wrong) return
    setBusy(true)
    const values = { name: name.trim(), about: about.trim() || undefined, client: client.trim() || undefined, hue, people, starts: starts ?? undefined, ends: ends ?? undefined, tools: TOOL_NAMES.filter((t) => tools.includes(t)) }
    const id = project ? (await updateProject(project.id, values)) && project.id : await createProject({ ...values, starred: true, visitedAt: undefined })
    setBusy(false)
    if (!id) return
    onDone()
    if (!project) go({ page: "project", id })
  }
  const head = "mb-1.5 block text-[15px] font-semibold"
  return (
    <form onSubmit={save} noValidate className="grid gap-5 px-8 pt-8 pb-7 max-md:px-4">
      <div>
        <DialogTitle className="text-[30px] leading-9 font-extrabold tracking-[-0.012em] max-md:text-[25px]">{project ? "Edit the project" : "Start a project"}</DialogTitle>
        <DialogDescription className="text-[15px] text-ink-2">{project ? "Everyone on it sees the change." : "Give it a name. The rest can wait."}</DialogDescription>
      </div>
      <label>
        <span className={head}>Name</span>
        <input ref={input} autoFocus value={name} onChange={(event) => setName(event.target.value)} aria-invalid={nameless} aria-describedby={nameless ? "meadow-nameless" : undefined} placeholder="Such as Summer fair" className={cn(field, "h-11 text-[17px] font-semibold aria-invalid:border-(--danger)")} />
        {nameless && (
          <span id="meadow-nameless" className="mt-1 block text-[14px] text-(--danger-ink)">
            A project needs a name.
          </span>
        )}
      </label>
      <label>
        <span className={head}>
          What is it about? <span className="font-normal text-ink-2">Optional</span>
        </span>
        <input value={about} onChange={(event) => setAbout(event.target.value)} className={cn(field, "h-10 max-md:h-11")} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          <span className={head}>
            Who is it for? <span className="font-normal text-ink-2">Optional</span>
          </span>
          <input value={client} onChange={(event) => setClient(event.target.value)} className={cn(field, "h-10 max-md:h-11")} />
        </label>
        <div>
          <span className={head}>People</span>
          <PeoplePick value={people} onChange={setPeople} label="People on this project">
            <button type="button" aria-label={`People: ${people.map((id) => person(id).name).join(", ")}`} className={cn(field, "flex h-10 items-center gap-2 max-md:h-11")}>
              <Faces ids={people} max={6} size="size-6 text-[9.5px]" />
              <ChevronDownIcon className="ms-auto size-4 text-ink-2" />
            </button>
          </PeoplePick>
        </div>
      </div>
      <div>
        <span className={head}>Dates</span>
        <div className="flex flex-wrap items-center gap-2 text-[15px]">
          <DayPick value={starts} onChange={setStarts} label="Starts on">
            <button type="button" className={cn(field, "h-10 w-auto max-md:h-11", !starts && "text-ink-2")}>
              {starts ? clock.day(starts) : "Starts on…"}
            </button>
          </DayPick>
          to
          <DayPick value={ends} onChange={setEnds} label="Ends on">
            <button type="button" className={cn(field, "h-10 w-auto max-md:h-11", !ends && "text-ink-2")}>
              {ends ? clock.day(ends) : "Ends on…"}
            </button>
          </DayPick>
        </div>
        {wrong && (
          <p role="alert" className="mt-1 text-[14px] text-(--danger-ink)">
            It ends before it starts.
          </p>
        )}
      </div>
      <fieldset>
        <legend className={head}>Colour of its card</legend>
        <div className="flex flex-wrap gap-1">
          {[undefined, ...HUE_NAMES].map((h) => (
            <label key={h ?? "none"} className={cn("cursor-pointer", h && HUES[h])}>
              <input type="radio" name="hue" aria-label={h ?? "white"} checked={hue === h} onChange={() => setHue(h)} className="peer sr-only" />
              <span className="flex size-10 items-center justify-center rounded-full border-2 border-transparent peer-checked:border-(--ink) peer-focus-visible:focus-outline">
                <span className={cn("size-7 rounded-full", h ? "bg-(--bar)" : "border border-(--edge) bg-surface")} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={head}>Tools</legend>
        <div className="flex flex-wrap gap-1.5">
          {TOOL_NAMES.map((t) => {
            const { icon: Icon, name: tool } = TOOLS[t]
            const on = tools.includes(t)
            return (
              <button key={t} type="button" aria-pressed={on} onClick={() => setTools(on ? tools.filter((x) => x !== t) : [...tools, t])} className={cn("flex h-9 items-center gap-1.5 rounded-full border px-3 text-[14.5px] transition-colors focus-ring max-md:h-10", on ? "border-(--dark) bg-(--dark) text-(--dark-ink)" : "border-line-field hover:bg-hover")}>
                {on ? <CheckIcon play="none" strokeWidth={1.5} className="size-4" /> : <Icon play="none" className="size-4" />}
                {tool}
              </button>
            )
          })}
        </div>
      </fieldset>
      <div className="flex gap-2 pt-1">
        <button type="submit" aria-disabled={busy} className={cn(primary, "h-10 px-4 text-[16px]")}>
          {busy ? "Saving…" : project ? "Save the changes" : "Make this project"}
        </button>
        <button type="button" onClick={onDone} className={cn(secondary, "h-10 px-4 text-[16px]")}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function Shortcuts({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" className={cn(look, windowBox, "sm:max-w-[520px]")}>
        <div className="px-7 pt-7 pb-6 max-md:px-4">
          <DialogTitle className="text-[26px] leading-8 font-extrabold tracking-[-0.012em]">Keyboard shortcuts</DialogTitle>
          <DialogDescription className="text-[15px] text-ink-2">Hold Shift anywhere to see them in place.</DialogDescription>
          <dl className="mt-4">
            {KEYS.map(([keys, what]) => (
              <div key={keys} className="grid grid-cols-[132px_1fr] items-center gap-3 border-t border-line py-2">
                <dt className="flex flex-wrap gap-1">
                  {(keys.startsWith("Shift ") ? keys.split(" ") : [keys]).map((k) => (
                    <kbd key={k} className={cn(cap, "h-[22px] px-1.5 text-[12px]")}>
                      {k}
                    </kbd>
                  ))}
                </dt>
                <dd className="text-[15px]">{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ------------------------------------------------- the box that jumps */

type Hit = { id: string; group: string; name: string; more?: string; sign: React.ReactNode; run: () => void }

function Jump({ open, onOpenChange, search, setSearch, onMine }: { open: boolean; onOpenChange: (open: boolean) => void; search: string; setSearch: (text: string) => void; onMine: (id: HomeMine) => void }) {
  return (
    <Dialog
      open={open}
      onOpenChange={(on) => {
        onOpenChange(on)
        if (!on) setSearch("")
      }}
    >
      <DialogContent showCloseButton={false} data-density="comfortable" className={cn(look, windowBox, "m-0 mx-auto mt-[14px] max-h-[calc(100dvh-28px)] overflow-hidden sm:max-w-[486px]")}>
        <DialogTitle className="sr-only">Search or jump</DialogTitle>
        <DialogDescription className="sr-only">Type a project, a person, a to-do or a message. The arrow keys choose, Enter goes there.</DialogDescription>
        {open && <JumpList search={search} setSearch={setSearch} close={() => (onOpenChange(false), setSearch(""))} onMine={onMine} />}
      </DialogContent>
    </Dialog>
  )
}

function JumpList({ search, setSearch, close, onMine }: { search: string; setSearch: (text: string) => void; close: () => void; onMine: (id: HomeMine) => void }) {
  const home = useHome()
  const { projects, people, todos, messages, events, go, projectById, listOf, talkWith, news, me, can, openWindow, clock } = home
  const [at, setAt] = React.useState(0)
  const list = React.useRef<HTMLDivElement>(null)
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean)

  const dot = (kind: HomeKind) => <KindDot kind={kind} className="size-6" />
  const ofProject = (p: HomeProject, group: string): Hit => ({
    id: `p-${group}-${p.id}`,
    group,
    name: p.name,
    more: p.about ?? p.client ?? undefined,
    sign: <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-fill">{p.starred ? <StarIcon variant="solid" play="none" className="size-4 text-(--gold)" /> : <FolderIcon variant="solid" play="none" className={cn("size-4", p.hue ? ["text-(--bar)", HUES[p.hue]] : "text-ink-3")} />}</span>,
    run: () => go({ page: "project", id: p.id }),
  })
  const fits = (...texts: (string | null | undefined)[]) => {
    const all = texts.join(" ").toLowerCase()
    return words.every((word) => all.includes(word))
  }
  const recent = [...projects].filter((p) => p.visitedAt).sort((a, b) => (b.visitedAt ?? "").localeCompare(a.visitedAt ?? ""))
  const hits: Hit[] = words.length
    ? [
        ...projects.filter((p) => fits(p.name, p.about, p.client)).map((p) => ofProject(p, "Projects")),
        ...people
          .filter((p) => p.id !== me.id && fits(p.name, p.role))
          .slice(0, 5)
          .map((p): Hit => ({ id: `h-${p.id}`, group: "People", name: p.name, more: p.role, sign: <Face person={p} className="size-6 text-[9.5px]" />, run: () => (close(), news(true, talkWith(p.id))) }))
          .filter(() => can.talk || home.talks.length > 0),
        ...todos
          .filter((t) => fits(t.title, t.notes))
          .slice(0, 6)
          .map((t): Hit => ({ id: `t-${t.id}`, group: "Work lists", name: t.title, more: projectById(listOf(t.listId)?.projectId)?.name, sign: dot(t.done ? "done" : "todo"), run: () => go({ page: "todo", id: t.id }) })),
        ...messages
          .filter((m) => fits(m.title, m.text))
          .slice(0, 6)
          .map((m): Hit => ({ id: `m-${m.id}`, group: "Messages", name: m.title, more: projectById(m.projectId)?.name, sign: dot("message"), run: () => go({ page: "message", id: m.id }) })),
        ...events
          .filter((e) => fits(e.title))
          .slice(0, 4)
          .map((e): Hit => ({ id: `e-${e.id}`, group: "Events", name: e.title, more: clock.day(e.day), sign: dot("event"), run: () => go({ page: "schedule", id: e.projectId }) })),
      ]
    : [...recent.slice(0, 4).map((p) => ofProject(p, "Opened lately")), ...projects.map((p) => ofProject(p, "All projects"))]
  const chosen = Math.min(at, hits.length - 1)
  const pick = (hit: Hit) => {
    close()
    hit.run()
  }
  React.useEffect(() => {
    list.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" })
  }, [chosen])

  const tiles: { name: string; icon: Sign; run: () => void }[] = [
    { name: "Activity", icon: LineChartIcon, run: () => go({ page: "activity" }) },
    { name: "Tasks", icon: ListChecksIcon, run: () => onMine("tasks") },
    { name: "Events", icon: CalendarIcon, run: () => onMine("events") },
    { name: "New", icon: BellIcon, run: () => (close(), news(true)) },
  ]
  return (
    <>
      <div className="border-b border-line bg-fill p-[11px]">
        <input
          autoFocus
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="meadow-hits"
          aria-activedescendant={hits[chosen]?.id}
          aria-label="Search or jump"
          autoComplete="off"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setAt(0)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
            if (step && hits.length) {
              event.preventDefault()
              setAt((chosen + step + hits.length) % hits.length)
            }
            if (event.key === "Enter" && hits[chosen]) {
              event.preventDefault()
              pick(hits[chosen])
            }
          }}
          placeholder="A project, a person, a to-do, a message…"
          className={cn(field, "h-10 rounded-[9px] text-[16px] max-md:h-11")}
        />
        <div className="mt-[11px] grid grid-cols-4 gap-2">
          {tiles.map((tile) => (
            <button key={tile.name} type="button" onClick={tile.run} className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-line bg-surface text-[14.5px] transition-colors hover:border-(--edge) focus-ring max-md:h-14 max-md:flex-col max-md:gap-0.5 max-md:text-[13px]">
              <tile.icon className="size-[18px]" />
              {tile.name}
            </button>
          ))}
        </div>
      </div>
      <div ref={list} id="meadow-hits" role={hits.length ? "listbox" : undefined} aria-label={hits.length ? "Places to go" : undefined} className="max-h-[min(560px,calc(100dvh-170px))] overflow-y-auto overscroll-contain p-2.5 [scrollbar-width:thin]">
        {hits.map((hit, n) => (
          <React.Fragment key={hit.id}>
            {hit.group !== hits[n - 1]?.group && (
              <p role="presentation" className="px-2 pt-2 pb-1 text-[15px] font-semibold first:pt-0.5">
                {hit.group}
              </p>
            )}
            <div id={hit.id} role="option" aria-selected={n === chosen} onPointerMove={() => n !== chosen && setAt(n)} onClick={() => pick(hit)} className={cn("flex min-h-8 cursor-pointer items-center gap-2 rounded-full px-1.5 text-[15.5px] max-md:min-h-11", n === chosen && "bg-hover")}>
              {hit.sign}
              <span className="min-w-0 truncate">
                <span className="font-semibold">{hit.name}</span>
                {hit.more && <span className="text-[14px] text-ink-2"> · {hit.more}</span>}
              </span>
            </div>
          </React.Fragment>
        ))}
        {!hits.length && (
          <div role="status" className="px-6 py-10 text-center">
            <p className="text-[18px] font-extrabold tracking-[-0.01em]">Nothing is called that</p>
            <p className="mt-1 text-[15px] text-ink-2">{words.length ? "Fewer letters often find more." : "Your projects show up here."}</p>
            {can.project && (
              <button type="button" onClick={() => (close(), openWindow("new-project"))} className={cn(secondary, "mt-4")}>
                Start a project
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}

/* ------------------------------------------ new to read, beside the page */

function News({ talkId, setTalk, loading }: { talkId: string | null; setTalk: (id: string | null) => void; loading?: boolean }) {
  const { newsList, readNews, talks, readTalk, news, person, talkById, talkWith, can, comments, on, clock } = useHome()
  const [filter, setFilter] = React.useState("")
  const panel = React.useRef<HTMLElement>(null)
  const talk = talkById(talkId)
  React.useEffect(() => {
    panel.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true })
  }, [talkId])
  /* What is on the screen has been read, however it was opened. Asked once, so a save that fails is not tried for ever. */
  const seen = React.useRef<string | null>(null)
  const unread = talk?.unread ? talk.id : null
  React.useEffect(() => {
    if (!unread || seen.current === unread) return
    seen.current = unread
    readTalk(unread)
  }, [unread, readTalk])
  React.useEffect(() => {
    if (!talkId) seen.current = null
  }, [talkId])
  const text = filter.trim().toLowerCase()
  const fits = (n: HomeNews) => !text || [n.title, n.text, person(n.by).name].join(" ").toLowerCase().includes(text)
  const fresh = newsList.filter((n) => !n.read && fits(n))
  const old = newsList.filter((n) => n.read && fits(n))
  const waiting = talks.filter((t) => t.unread)
  const nameOf = (t: HomeTalk) => t.people.map((id) => person(id).name.split(" ")[0]).join(", ")

  return (
    <aside ref={panel} aria-label="What is new" className="flex w-[376px] shrink-0 flex-col bg-page [animation:meadow-side_.24s_var(--motion-out)] max-[1179px]:absolute max-[1179px]:inset-y-0 max-[1179px]:end-0 max-[1179px]:z-20 max-[1179px]:border-s max-[1179px]:border-line max-[1179px]:shadow-(--elev-pop) max-md:w-full max-md:border-s-0">
      {talk ? (
        <>
          <div className="flex h-12 shrink-0 items-center gap-1 px-2">
            <button type="button" aria-label="Back" onClick={() => setTalk(null)} className={iconButton}>
              <ArrowLeftIcon className="size-4 rtl:-scale-x-100" />
            </button>
            <h2 tabIndex={-1} className="min-w-0 flex-1 truncate text-[16px] font-semibold outline-none">
              {talk.people.map((id) => person(id).name).join(", ")}
            </h2>
            <button type="button" aria-label="Close" onClick={() => news(false)} className={iconButton}>
              <XIcon className="size-4" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 [scrollbar-width:thin]">
            <Lines on={talk.id} narrow empty="Say hello. Only the people in this talk see it." />
          </div>
        </>
      ) : (
        <>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-3 [scrollbar-width:thin]">
            <div className="flex items-center">
              <h2 tabIndex={-1} className="flex-1 text-[15px] font-semibold outline-none">
                Talks
              </h2>
              <button type="button" aria-label="Close" onClick={() => news(false)} className={cn(iconButton, "-me-2")}>
                <XIcon className="size-4" />
              </button>
            </div>
            <ul className="mt-1 flex shrink-0 gap-1 overflow-x-auto pb-1 [scrollbar-width:none]">
              {talks.slice(0, 5).map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => setTalk(t.id)} className="flex w-[58px] flex-col items-center gap-0.5 rounded-[8px] pt-1 text-[12px] text-ink-2 transition-colors hover:bg-hover hover:text-ink focus-ring-inset">
                    {t.people.length > 1 ? (
                      <span className="grid size-10 grid-cols-2 place-items-center gap-px">
                        {t.people.slice(0, 4).map((id) => (
                          <Face key={id} person={person(id)} className="size-[19px] text-[7.5px]" />
                        ))}
                      </span>
                    ) : (
                      <Face person={person(t.people[0])} className="size-10 text-[14px]" />
                    )}
                    <span className="w-full truncate text-center leading-[17px]">{nameOf(t)}</span>
                  </button>
                </li>
              ))}
              {can.talk && (
                <li>
                  <PeoplePick single value={NONE} onChange={(ids) => ids[0] && setTalk(talkWith(ids[0]))} label="Talk with">
                    <button type="button" aria-label="Start a talk" className="flex w-[58px] flex-col items-center gap-0.5 rounded-[8px] pt-1 text-[12px] text-ink-2 hover:text-ink focus-ring-inset">
                      <span className="flex size-10 items-center justify-center rounded-full border border-dashed border-(--edge)">
                        <PlusIcon className="size-4" />
                      </span>
                      <span className="leading-[17px]">New</span>
                    </button>
                  </PeoplePick>
                </li>
              )}
            </ul>
            {waiting.map((t) => {
              const last = on(comments, t.id).at(-1)
              return (
                last && (
                  <button key={t.id} type="button" onClick={() => setTalk(t.id)} className="mt-3 flex items-start gap-2.5 rounded-[8px] text-start focus-ring">
                    <Face person={person(last.by)} className="size-10 text-[14px]" />
                    <span className="min-w-0 flex-1">
                      <span className="block rounded-[8px] bg-(--canvas) px-2.5 py-1.5 text-[14px] leading-[18.5px]">
                        <span className="line-clamp-3">{plain(last.text)}</span>
                      </span>
                      <span className="mt-0.5 block text-[13px] text-ink-2">
                        {clock.when(last.at)} · {person(last.by).name}
                      </span>
                    </span>
                    <Count n={t.unread ?? 1} />
                  </button>
                )
              )
            })}
            <div className="mt-5 flex items-center justify-between">
              <h2 className="text-[15.5px] font-semibold text-(--new)">What is new</h2>
              {fresh.length > 0 && (
                <button type="button" onClick={() => readNews(fresh.map((n) => n.id))} className="min-h-8 rounded-[5px] px-1 text-[13px] text-ink-2 hover:text-ink hover:underline focus-ring">
                  Mark all read
                </button>
              )}
            </div>
            {fresh.length ? (
              <ul className="mt-1">
                {fresh.map((n) => (
                  <NewsRow key={n.id} news={n} />
                ))}
              </ul>
            ) : (
              <p className="py-3 text-[14.5px] text-ink-2">{loading ? "One moment…" : text ? "Nothing new fits that." : "You have seen everything."}</p>
            )}
            {old.length > 0 && (
              <>
                <h2 className="mt-4 text-[14px] font-semibold text-ink-2">Seen before</h2>
                <ul className="mt-1 pb-3">
                  {old.map((n) => (
                    <NewsRow key={n.id} news={n} />
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="shrink-0 px-4 py-2.5">
            <input value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter what is new" placeholder="Filter…" className={cn(field, "h-9 max-md:h-11")} />
          </div>
        </>
      )}
    </aside>
  )
}

function Count({ n }: { n: number }) {
  return (
    <span className="mt-0.5 flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-(--hot) px-1 text-[11.5px] font-bold text-(--hot-ink)">
      {n}
      <span className="sr-only"> new</span>
    </span>
  )
}

function NewsRow({ news }: { news: HomeNews }) {
  const { person, clock, projectById, go, readNews } = useHome()
  const by = news.by ? person(news.by) : undefined
  const project = projectById(news.projectId)
  return (
    <li className="group/news relative -mx-2 flex items-start gap-3 rounded-[8px] px-2 py-2 transition-colors hover:bg-hover/70">
      <span className="relative">
        {by ? <Face person={by} className="size-10 text-[14px]" /> : <KindDot kind={news.kind} className="size-10" />}
        {by && <KindDot kind={news.kind} className="absolute -end-1.5 -top-1 size-[19px] shadow-[0_0_0_1.5px_var(--page)]" />}
      </span>
      <span className="min-w-0 flex-1">
        <button
          type="button"
          onClick={() => {
            if (!news.read) readNews([news.id])
            if (news.place) go(news.place)
          }}
          className="block text-start text-[14.5px] leading-[19px] font-semibold after:absolute after:inset-0 after:rounded-[8px] focus-visible:outline-none focus-visible:after:focus-outline focus-visible:after:-outline-offset-2"
        >
          {news.title}
        </button>
        {news.text && <span className="line-clamp-2 text-[14px] leading-[18.5px]">{plain(news.text)}</span>}
        <span className="block truncate text-[13px] leading-[19px] text-ink-2">{[clock.when(news.at), by?.name, project?.name].filter(Boolean).join(" · ")}</span>
      </span>
      <button
        type="button"
        onClick={() => readNews([news.id], !news.read)}
        aria-label={`${news.read ? "Mark as new" : "Mark as read"}: ${news.title}`}
        className="relative z-[1] -m-2 flex min-w-9 justify-center rounded-full p-2 focus-ring-inset"
      >
        {news.read ? <span className="mt-1.5 size-2.5 rounded-full border-[1.5px] border-(--edge) opacity-0 group-hover/news:opacity-100 pointer-coarse:opacity-100" /> : <Count n={news.count ?? 1} />}
      </button>
    </li>
  )
}

/* ------------------------------------------- your own things, over the page */

function MySheet({ mine, onClose }: { mine: HomeMine; onClose: () => void }) {
  const { caps } = useHome()
  const box = React.useRef<HTMLDivElement>(null)
  const name = MINE.find((m) => m.id === mine)!.name
  React.useEffect(() => {
    box.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true })
  }, [])
  const Inside = { tasks: MyTasks, events: MyEvents, bookmarks: MyBookmarks, activity: MyActivity, notes: MyNotes }[mine]
  return (
    <div className="absolute inset-x-0 top-0 bottom-[45px] z-20 overflow-hidden bg-page px-[10px] pt-[10px] max-md:bottom-[calc(58px+env(safe-area-inset-bottom))] max-md:p-0">
      <div ref={box} role="dialog" aria-label={name} data-scroller="" className="relative mx-auto h-full w-full max-w-[1088px] overflow-y-auto overscroll-contain bg-surface shadow-(--paper) [animation:meadow-up_.28s_var(--motion-out)] [scrollbar-width:thin]">
        <button type="button" aria-label={`Close ${name.toLowerCase()}`} onClick={onClose} className={cn(iconButton, "sticky top-2 z-20 float-end me-2 mt-2 size-11 text-ink max-md:size-11")}>
          <XIcon strokeWidth={1.2} className="size-6" />
        </button>
        <div className="px-10 pt-9 pb-14 max-md:px-4 max-md:pt-5">
          <h1 tabIndex={-1} className="text-[35px] leading-[42px] font-black tracking-[-0.005em] outline-none max-md:text-[27px] max-md:leading-[33px]">
            {name}
          </h1>
          <Inside />
          {caps && <span className="sr-only">Escape closes this</span>}
        </div>
      </div>
    </div>
  )
}

function MyTasks() {
  const { todos, me, can, updateTodo, listOf, projectById, person, orderTodos } = useHome()
  const leaving = useLeaving()
  const [tab, setTab] = React.useState<"mine" | "dated" | "given">("mine")
  const [filter, setFilter] = React.useState("")
  const text = filter.trim().toLowerCase()
  const under = (t: HomeTodo) => {
    const list = listOf(t.listId)
    return [list?.name, projectById(list?.projectId)?.name].filter(Boolean).join(" in ")
  }
  const shown = todos.filter((t) => leaving.shows(t) && (!text || `${t.title} ${under(t)} ${(t.people ?? NONE).map((p) => person(p).name).join(" ")}`.toLowerCase().includes(text)))
  const own = shown.filter((t) => t.people?.includes(me.id))
  const next = own.filter((t) => t.next)
  const rest = own.filter((t) => !t.next)
  const dated = own.filter((t) => t.due).sort((a, b) => (a.due ?? "").localeCompare(b.due ?? ""))
  const given = shown.filter((t) => t.by === me.id && t.people?.length && !t.people.includes(me.id))
  const tabs = [
    { id: "mine", name: "My tasks", count: own.length },
    { id: "dated", name: "With a day", count: dated.length },
    { id: "given", name: "With other people", count: given.length },
  ] as const
  const row = (t: HomeTodo, where?: boolean) => (
    <TodoRow
      key={t.id}
      todo={t}
      under={where ? under(t) : undefined}
      leaving={leaving.has(t.id)}
      onLeft={leaving.left}
      onTick={can.editTodo ? leaving.tick : undefined}
      before={
        can.editTodo &&
        tab === "mine" && (
          <button type="button" aria-label={`${t.next ? "Take off the short list" : "Put on the short list"}: ${t.title}`} onClick={() => void updateTodo([t.id], { next: !t.next })} className="flex size-6 shrink-0 items-center justify-center rounded-[5px] text-ink-2 opacity-0 transition-opacity group-hover/row:opacity-100 hover:bg-hover hover:text-ink focus-visible:opacity-100 focus-ring max-md:opacity-100 pointer-coarse:opacity-100">
            {t.next ? <ArrowDownIcon className="size-4" /> : <ArrowUpIcon className="size-4" />}
          </button>
        )
      }
    />
  )
  const list = tab === "dated" ? dated : given
  const moveNext = (n: number, by: number) => {
    const ids = next.map((t) => t.id)
    ids.splice(n + by, 0, ...ids.splice(n, 1))
    void orderTodos(next[0].listId, ids)
  }
  return (
    <>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label="Which tasks" onKeyDown={tabKeys} className="flex max-w-full overflow-x-auto rounded-[9px] border border-line-strong bg-fill [scrollbar-width:none]">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} tabIndex={tab === t.id ? 0 : -1} aria-controls="meadow-my-tasks" onClick={() => setTab(t.id)} className={cn("h-8 shrink-0 rounded-[8px] px-3 text-[14.5px] transition-colors focus-ring-inset max-md:h-10", tab === t.id ? "bg-surface font-semibold shadow-[0_0_0_1px_var(--edge)]" : "hover:text-(--link)")}>
              {t.name} <span className="text-ink-2">{t.count}</span>
            </button>
          ))}
        </div>
        <input data-key="filter" value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter the tasks" placeholder="Filter…" className={cn(field, "h-[34px] w-[166px] max-md:h-11 max-md:w-full")} />
      </div>
      <div id="meadow-my-tasks" role="tabpanel" aria-label={tabs.find((t) => t.id === tab)?.name} className="mt-8 max-md:mt-6">
        {tab === "mine" ? (
          <>
            {own.length > 0 && can.editTodo && (
              <section aria-label="Short list" className="mb-9">
                <h2 className="flex items-center gap-3 text-[15px] after:h-px after:flex-1 after:bg-line-strong max-md:after:hidden">
                  <span className="shrink-0 rounded-[4px] bg-(--dark) px-3 py-1.5 text-[14.5px] leading-[18px] font-extrabold text-(--dark-ink)">SHORT LIST</span>
                  <span className="text-ink-2">
                    Press the arrow <ArrowUpIcon play="none" className="inline size-4 align-[-3px]" /> beside a task to keep it here
                  </span>
                </h2>
                <ul className="mt-3 max-md:-ms-1">
                  {next.map((t, n) => (
                    <React.Fragment key={t.id}>
                      {row(t, true)}
                      {can.orderTodos && next.length > 1 && !leaving.has(t.id) && (
                        <li className="sr-only focus-within:not-sr-only">
                          {n > 0 && (
                            <button type="button" onClick={() => moveNext(n, -1)} className={quiet}>
                              Move {t.title} up
                            </button>
                          )}
                        </li>
                      )}
                    </React.Fragment>
                  ))}
                  {!next.length && <li className="py-1 text-[15px] text-ink-2">Nothing picked yet.</li>}
                </ul>
              </section>
            )}
            <TaskGroups big list={rest} render={(t) => row(t)} />
            {!own.length && <Nothing title={text ? "No task fits that" : "Nothing is yours to do"} text={text ? "Try another word." : "What people assign to you shows up here."} />}
          </>
        ) : list.length ? (
          <ul>{list.map((t) => row(t, true))}</ul>
        ) : (
          <Nothing title={text ? "No task fits that" : "Nothing here"} text={tab === "dated" ? "None of your tasks has a day." : "What you give to others shows up here until it is done."} />
        )}
      </div>
    </>
  )
}

/** Left and right walk through tabs. */
function tabKeys(event: React.KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const all = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")]
  const next = all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length]
  next?.focus()
  next?.click()
}

function MyEvents() {
  const { events, me, clock, projectById, go } = useHome()
  const [filter, setFilter] = React.useState("")
  const text = filter.trim().toLowerCase()
  const mine = inTime(events.filter((e) => e.day >= clock.today && (!e.people?.length || e.people.includes(me.id)) && (!text || `${e.title} ${projectById(e.projectId)?.name}`.toLowerCase().includes(text))))
  const days = [...new Set(text ? mine.map((e) => e.day) : [clock.today, ...mine.map((e) => e.day)])]
  const months = [...new Set(days.map((d) => d.slice(0, 7)))]
  return (
    <>
      <input data-key="filter" value={filter} onChange={(event) => setFilter(event.target.value)} onKeyDown={clearOn(setFilter)} aria-label="Filter the events" placeholder="Filter…" className={cn(field, "mt-2 h-9 max-w-[266px] max-md:h-11 max-md:max-w-none")} />
      {months.map((m) => (
        <section key={m} className="mt-8">
          <h2 className="border-b border-line-strong pb-1 text-[24px] leading-8 font-extrabold tracking-[-0.01em]">{clock.month(m)}</h2>
          <ul className="-mx-10 mt-4 max-md:-mx-4">
            {days
              .filter((d) => d.startsWith(m))
              .map((d) => {
                const here = mine.filter((e) => e.day === d)
                return (
                  <li key={d} className={cn("flex gap-8 border-b border-line px-10 py-[18px] max-md:gap-4 max-md:px-4", d === clock.today && "bg-(--today)")}>
                    <DateTile day={d} today={d === clock.today} />
                    {here.length ? (
                      <ul className="grid min-w-0 flex-1 gap-4">
                        {here.map((e) => (
                          <li key={e.id}>
                            <div className="flex flex-wrap items-center gap-x-2.5">
                              <button type="button" onClick={() => go({ page: "schedule", id: e.projectId })} className="rounded-[4px] text-start text-[19px] leading-7 font-semibold hover:underline focus-ring max-md:text-[17px]">
                                {e.title}
                              </button>
                              <Faces ids={e.people ?? NONE} max={5} size="size-6 text-[9.5px]" />
                            </div>
                            <p className="text-[16px] leading-6 text-ink-2 max-md:text-[15px]">
                              {timeOf(e, clock)} <span aria-hidden="true">•</span> {projectById(e.projectId)?.name}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="self-center text-[17px]">Nothing planned today</p>
                    )}
                  </li>
                )
              })}
          </ul>
        </section>
      ))}
      {!months.length && <Nothing title="No event fits that" text="Try another word." />}
    </>
  )
}

function MyBookmarks() {
  const { bookmarks, thing, go, bookmark, can, say } = useHome()
  const list = bookmarks.flatMap((b) => {
    const about = thing(b.id)
    return about ? [{ id: b.id, ...about }] : []
  })
  if (!list.length) return <Nothing title="No bookmarks yet" text="Press Bookmark on a message, a to-do or a project, and find it here." />
  return (
    <ul className="mt-5 border-t border-line">
      {list.map((b) => (
        <li key={b.id} className="relative flex items-center gap-4 border-b border-line py-3 transition-colors hover:bg-(--pick)/60">
          <KindDot kind={b.kind} className="size-9" />
          <span className="min-w-0 flex-1">
            <button type="button" onClick={() => go(b.place)} className="block text-start text-[18px] leading-6 font-semibold after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:focus-outline focus-visible:after:-outline-offset-2 max-md:text-[16px]">
              {b.name}
            </button>
            <span className="text-[14px] text-ink-2">{b.kind === "project" ? "Project" : `${b.kind === "todo" ? "To-do" : "Message"} in ${b.project?.name ?? "a project"}`}</span>
          </span>
          {can.bookmark && (
            <button
              type="button"
              aria-label={`Remove the bookmark: ${b.name}`}
              onClick={() => {
                bookmark(b.id, false)
                say("The bookmark is gone", { undo: () => bookmark(b.id, true) })
              }}
              className={cn(iconButton, "relative z-[1]")}
            >
              <XIcon className="size-4" />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

function MyActivity() {
  const { activity, me } = useHome()
  const mine = activity.filter((a) => a.by === me.id)
  return <div className="max-w-[640px]">{mine.length ? <DaysOf list={mine} /> : <Nothing title="Nothing from you yet" text="What you post, add and finish is kept here, day by day." />}</div>
}

/** Saves by itself, a moment after you stop typing and when you leave. */
function MyNotes() {
  const { notes, saveNotes, can } = useHome()
  const [text, setText] = React.useState(notes)
  const [state, setState] = React.useState<"" | "Saving…" | "Saved" | "Not saved yet">("")
  const latest = React.useRef({ text, saved: notes, save: saveNotes })
  React.useLayoutEffect(() => {
    latest.current.text = text
    latest.current.save = saveNotes
  })
  const write = React.useCallback(async () => {
    const { text, saved, save } = latest.current
    if (text === saved) return
    latest.current.saved = text
    setState("Saving…")
    const ok = await save(text)
    if (!ok) latest.current.saved = saved
    setState(ok ? "Saved" : "Not saved yet")
  }, [])
  React.useEffect(() => {
    const timer = setTimeout(() => void write(), 900)
    return () => clearTimeout(timer)
  }, [text, write])
  React.useEffect(() => () => void write(), [write])
  return (
    <>
      <p role="status" className="min-h-5 text-[14px] text-ink-2">
        {state || "Only you can see these."}
      </p>
      <textarea
        value={text}
        readOnly={!can.notes}
        aria-label="My notes"
        placeholder="Write down anything…"
        onChange={(event) => setText(event.target.value)}
        className="field-sizing-content mt-4 min-h-[420px] w-full max-w-[800px] resize-none border-t border-line bg-transparent pt-4 text-[19px] leading-[30px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 focus:border-(--brand) max-md:text-[17px] max-md:leading-7"
      />
    </>
  )
}

/* ------------------------------------------- nothing, waiting, an error */

function Nothing({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div role="status" className="mx-auto max-w-[400px] py-14 text-center">
      <p className="text-[22px] leading-7 font-extrabold tracking-[-0.01em]">{title}</p>
      <p className="mt-1 mb-4 text-[16px] leading-6 text-ink-2">{text}</p>
      {children}
    </div>
  )
}

function Gone() {
  const { go } = useHome()
  return (
    <Paper>
      <Nothing title="This is not here any more" text="It was moved or deleted, or you are not on that project.">
        <h1 data-title="" tabIndex={-1} className="sr-only">
          Not here any more
        </h1>
        <button type="button" onClick={() => go(HOME)} className={primary}>
          Back to home
        </button>
      </Nothing>
    </Paper>
  )
}

function Trouble({ text, onRetry }: { text: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="mx-auto flex min-h-full max-w-[480px] flex-col items-center justify-center px-5 py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-(--pill) text-(--hot)">
        <CloudAlertIcon className="size-7" />
      </span>
      <h1 data-title="" tabIndex={-1} className="mt-5 text-[30px] leading-9 font-extrabold tracking-[-0.012em] outline-none">
        Your projects did not load
      </h1>
      <p className="mt-2 text-[17px] leading-[26px] text-balance text-ink-2">{text}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={cn(primary, "mt-6 h-10 px-4 text-[16px]")}>
          Try again
        </button>
      )}
    </div>
  )
}

function Loading({ place }: { place: HomePlace }) {
  const block = "rounded-[6px] bg-line [animation:meadow-wait_1.6s_ease-in-out_infinite]"
  return (
    <div role="status" className="h-full overflow-hidden">
      <h1 className="sr-only">One moment, your projects are loading</h1>
      {place.page === "home" ? (
        <div aria-hidden="true" className="mx-auto grid min-h-full max-w-[1680px] items-start gap-x-[30px] px-5 pb-5 min-[1180px]:grid-cols-[minmax(0,1fr)_480px_minmax(0,1fr)] max-md:px-3">
          <div className="flex flex-col items-end gap-3 pt-[88px] max-[1179px]:hidden">
            {[170, 192, 148, 132].map((w, n) => (
              <span key={w} className={cn(block, n ? "h-[39px]" : "h-5")} style={{ width: w }} />
            ))}
          </div>
          <div className="mx-auto w-full max-w-[480px] rounded-[14px] bg-(--canvas) p-3 pb-6">
            <span className={cn(block, "mx-auto mt-2 block h-5 w-36")} />
            <div className="mt-[52px] grid grid-cols-2 gap-2">
              {Array.from({ length: 6 }, (_, n) => (
                <span key={n} className="flex h-[125px] flex-col rounded-[9px] border border-line bg-surface p-3.5">
                  <span className={cn(block, "h-4 w-3/5")} />
                  <span className={cn(block, "mt-2 h-3 w-4/5")} />
                  <span className={cn(block, "mt-auto h-5 w-20 rounded-full")} />
                </span>
              ))}
            </div>
            <span className={cn(block, "mt-6 block h-[290px] rounded-[9px]")} />
          </div>
          <div className="w-full max-w-[368px] pt-[88px] max-[1179px]:hidden">
            <span className={cn(block, "block h-5 w-48")} />
            {Array.from({ length: 5 }, (_, n) => (
              <span key={n} className="mt-4 flex gap-2.5">
                <span className={cn(block, "size-4 shrink-0 rounded-full")} />
                <span className="grid flex-1 gap-1.5">
                  <span className={cn(block, "h-3 w-16")} />
                  <span className={cn(block, "h-3.5 w-full")} />
                  <span className={cn(block, "h-3.5 w-3/5")} />
                </span>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div aria-hidden="true" className="mx-auto min-h-full max-w-[1088px] bg-surface px-10 pt-24 shadow-(--paper) max-md:px-4">
          <span className={cn(block, "block h-10 w-2/5")} />
          <span className={cn(block, "mt-4 block h-5 w-3/5")} />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <span key={n} className={cn(block, "h-[326px] rounded-[8px]")} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ small parts */

function Face({ person, className }: { person: HomePerson; className?: string }) {
  let sum = 0
  for (const letter of person.id) sum = (sum * 31 + letter.charCodeAt(0)) % 997
  return (
    <span aria-hidden="true" className={cn("flex size-8 shrink-0 items-center justify-center rounded-full leading-none font-semibold text-white", FACES[sum % FACES.length], className)}>
      {initials(person.name)}
    </span>
  )
}

function Faces({ ids, max, size }: { ids: string[]; max: number; size: string }) {
  const { person } = useHome()
  if (!ids.length) return null
  const shown = ids.length > max ? ids.slice(0, max - 1) : ids
  return (
    <span className="flex shrink-0 items-center">
      <span className="sr-only">{ids.map((id) => person(id).name).join(", ")}</span>
      {shown.map((id, n) => (
        <Face key={id} person={person(id)} className={cn(size, "shadow-[0_0_0_1px_var(--surface)]", n > 0 && "-ms-[5px]")} />
      ))}
      {ids.length > shown.length && (
        <span aria-hidden="true" className={cn("flex items-center justify-center rounded-full bg-fill font-semibold text-ink-2 shadow-[0_0_0_1px_var(--surface)]", size, "-ms-[5px]")}>
          +{ids.length - shown.length}
        </span>
      )}
    </span>
  )
}

function Named({ person }: { person: HomePerson }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Face person={person} className="size-6 text-[9.5px]" />
      {shortName(person.name)}
    </span>
  )
}

/** Quiet when the focus comes back from a menu, or it would swallow the next click. */
function Tip({ text, children }: { text: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild onFocus={(event) => !(event.target as HTMLElement).matches(":focus-visible") && event.preventDefault()}>
        {children}
      </TooltipTrigger>
      <TooltipContent data-density="comfortable" className={cn(look, "bg-(--dark) text-(--dark-ink)")}>
        {text}
      </TooltipContent>
    </Tooltip>
  )
}

function DateTile({ day, today, small }: { day: string; today?: boolean; small?: boolean }) {
  const { clock } = useHome()
  const [month, date, week] = clock.tile(day)
  return (
    <span className="shrink-0 text-center">
      <span className={cn("block overflow-hidden rounded-[5px] border-2 bg-surface", small ? "w-9" : "w-12", today ? "border-(--dark)" : "border-(--brand)")}>
        <span className={cn("block font-medium", small ? "text-[10.5px] leading-[13px]" : "text-[13px] leading-[17px]", today ? "bg-(--dark) text-(--dark-ink)" : "bg-(--brand) text-(--brand-ink)")}>{month}</span>
        <span className={cn("block font-bold", small ? "text-[14px] leading-[18px]" : "pt-0.5 text-[20px] leading-[21px]")}>{date}</span>
        {!small && <span className="block pb-0.5 text-[10.5px] leading-[13px] font-semibold">{week}</span>}
      </span>
      {today && !small && <span className="mt-0.5 block text-[10.5px] font-semibold">TODAY</span>}
    </span>
  )
}

/** The drop under the buttons of the first page. */
function Drop() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="size-[17px]" aria-hidden="true">
      <path d="M8 1.200c.3 0 .5.1.7.4 1.700 2.400 4.100 5.100 4.100 8.100a4.800 4.800 0 0 1-9.600 0c0-3 2.400-5.700 4.100-8.100.2-.3.4-.4.7-.4Z" />
    </svg>
  )
}

/** A button that is gone once its window closes hands the focus to the row it was in. */
function useBack() {
  const row = React.useRef<HTMLElement | null>(null)
  return (on: boolean) => {
    if (on) row.current = document.activeElement?.closest<HTMLElement>("li") ?? null
    else
      setTimeout(() => {
        if (document.activeElement === document.body) row.current?.querySelector<HTMLElement>("[data-sort-handle]")?.focus()
      }, 200)
  }
}

/** People to choose from, with a box to search in. */
function PeoplePick({ value, onChange, onOpen, label, single, children }: { value: string[]; onChange: (ids: string[]) => void; onOpen?: (open: boolean) => void; label: string; single?: boolean; children: React.ReactElement }) {
  const { people, me } = useHome()
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const id = React.useId()
  const list = people.filter((p) => (!single || p.id !== me.id) && p.name.toLowerCase().includes(text.trim().toLowerCase()))
  const chosen = Math.min(at, list.length - 1)
  const back = useBack()
  const show = (on: boolean) => {
    back(on)
    setOpen(on)
    setText("")
    setAt(0)
    onOpen?.(on)
  }
  const toggle = (person: HomePerson) => {
    if (single) {
      show(false)
      onChange([person.id])
    } else onChange(value.includes(person.id) ? value.filter((x) => x !== person.id) : [...value, person.id])
  }
  return (
    <Popover open={open} onOpenChange={show}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="start" aria-label={label} data-density="comfortable" className={cn(look, "w-[270px] p-1.5")} onKeyDown={(event) => event.stopPropagation()}>
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={id}
          aria-activedescendant={list[chosen] && `${id}-${list[chosen].id}`}
          aria-label={label}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
          }}
          onKeyDown={(event) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
            if (step && list.length) {
              event.preventDefault()
              setAt((chosen + step + list.length) % list.length)
            }
            if (event.key === "Enter") {
              event.preventDefault()
              if (list[chosen]) toggle(list[chosen])
            }
          }}
          placeholder="Type a name…"
          className={cn(field, "h-9 max-md:h-11")}
        />
        <div id={id} role="listbox" aria-label={label} aria-multiselectable={!single} className="mt-1 max-h-[260px] overflow-y-auto [scrollbar-width:thin]">
          {list.map((person, n) => (
            <div key={person.id} id={`${id}-${person.id}`} role="option" aria-selected={single ? n === chosen : value.includes(person.id)} onPointerMove={() => n !== chosen && setAt(n)} onClick={() => toggle(person)} className={cn("flex min-h-9 cursor-pointer items-center gap-2 rounded-[7px] px-2 text-[14.5px] max-md:min-h-11", n === chosen && "bg-hover")}>
              <Face person={person} className="size-6 text-[9.5px]" />
              <span className="min-w-0 flex-1 truncate">
                {person.name}
                {person.id === me.id && <span className="text-ink-2"> (you)</span>}
              </span>
              {value.includes(person.id) && <CheckIcon play="none" strokeWidth={1.5} className="size-4 text-(--good)" />}
            </div>
          ))}
          {!list.length && <p className="px-2 py-3 text-[14px] text-ink-2">Nobody has that name.</p>}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function DayPick({ value, onChange, label, needed, children }: { value: string | null; onChange: (day: string | null) => void; label: string; needed?: boolean; children: React.ReactElement }) {
  const { clock } = useHome()
  const [open, setOpen] = React.useState(false)
  const back = useBack()
  const show = (on: boolean) => {
    back(on)
    setOpen(on)
  }
  const choose = (day: string | null) => {
    show(false)
    onChange(day)
  }
  const chip = "min-h-8 rounded-[7px] border border-line-strong px-2.5 text-[13.5px] transition-colors hover:border-(--edge) hover:bg-hover focus-ring max-md:min-h-10"
  return (
    <Popover open={open} onOpenChange={show}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="start" aria-label={label} data-density="comfortable" className={cn(look, "w-auto p-3")} onKeyDown={(event) => event.stopPropagation()}>
        <div className="mb-2 flex gap-1.5">
          <button type="button" onClick={() => choose(clock.today)} className={chip}>
            Today
          </button>
          <button type="button" onClick={() => choose(addDays(clock.today, 1))} className={chip}>
            Tomorrow
          </button>
          {value && !needed && (
            <button type="button" onClick={() => choose(null)} className={chip}>
              No day
            </button>
          )}
        </div>
        <Calendar mode="single" autoFocus today={asDate(clock.today)} defaultMonth={asDate(value ?? clock.today)} selected={value ? asDate(value) : undefined} onSelect={(date) => date && choose(`${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`)} />
      </PopoverContent>
    </Popover>
  )
}

const SAFE = /^(https?:\/\/|mailto:|tel:)/i

/** Plain text with paragraphs, "- " lists, **bold** and links. Never HTML. */
function Words({ text, className }: { text: string; className?: string }) {
  const line = (words: string) =>
    words.split(/(\*\*[^*\n]+\*\*|https?:\/\/[^\s)]+[^\s).,;:!?])/g).map((part, n) =>
      part.startsWith("**") && part.length > 4 ? (
        <b key={n} className="font-bold">
          {part.slice(2, -2)}
        </b>
      ) : SAFE.test(part) ? (
        <a key={n} href={part} target="_blank" rel="noreferrer" className={cn(link, "break-all")}>
          {part.replace(/^https?:\/\//, "")}
        </a>
      ) : (
        part
      )
    )
  return (
    <div className={cn("grid grid-cols-[minmax(0,1fr)] gap-[0.7em] break-words", className)}>
      {text
        .trim()
        .split(/\n{2,}/)
        .map((block, n) => {
          const lines = block.split("\n")
          const items = lines.filter((l) => l.startsWith("- "))
          const before = lines.filter((l) => !l.startsWith("- "))
          return (
            <React.Fragment key={n}>
              {before.length > 0 && <p className="whitespace-pre-line">{line(before.join("\n"))}</p>}
              {items.length > 0 && (
                <ul className="list-disc ps-6">
                  {items.map((item, i) => (
                    <li key={i}>{line(item.slice(2))}</li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          )
        })}
    </div>
  )
}

/* ----------------------------------------------------------- dragging */

/**
 * Puts things in another order by dragging: with the mouse from anywhere on
 * them, with a finger after holding it for a moment, or with Alt and an arrow
 * key. The one you hold follows the pointer and the others make room. Near the
 * top or the bottom of the page it scrolls along.
 */
function useSort({ ids, onMove, on, grid }: { ids: string[]; onMove: (ids: string[], id: string) => void; on: boolean; grid?: boolean }) {
  type Spot = { id: string; x: number; y: number; w: number; h: number }
  const box = React.useRef<HTMLUListElement>(null)
  const ghost = React.useRef<HTMLDivElement & HTMLUListElement>(null)
  const [drag, setDrag] = React.useState<{ id: string; order: string[] } | null>(null)
  const spots = React.useRef<Spot[]>(NONE)
  const hold = React.useRef<{ id: string; order: string[]; x: number; y: number; dx: number; dy: number; w: number; h: number; from: string[] } | null>(null)
  const stop = React.useRef<(() => void) | null>(null)
  const order = drag ? drag.order : ids
  const key = order.join("\n")

  const measure = () => {
    const at = box.current?.getBoundingClientRect()
    if (!at) return NONE
    return [...box.current!.querySelectorAll<HTMLElement>(":scope > [data-sort]")].map((el) => {
      const r = el.getBoundingClientRect()
      return { id: el.dataset.sort!, x: r.left - at.left, y: r.top - at.top, w: r.width, h: r.height }
    })
  }
  const paint = () => {
    const el = ghost.current
    const h = hold.current
    if (!el || !h) return
    el.style.width = `${h.w}px`
    el.style.left = `${h.x - h.dx}px`
    el.style.top = `${h.y - h.dy}px`
    el.style.rotate = grid ? "1.5deg" : "0deg"
  }

  /* The others slide to their new places. */
  React.useLayoutEffect(() => {
    if (!hold.current) return
    const before = spots.current
    const now = measure()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!still)
      for (const spot of now) {
        const old = before.find((s) => s.id === spot.id)
        if (!old || spot.id === hold.current.id || (old.x === spot.x && old.y === spot.y)) continue
        const el = box.current?.querySelector<HTMLElement>(`:scope > [data-sort="${CSS.escape(spot.id)}"]`)
        el?.animate([{ transform: `translate(${old.x - spot.x}px,${old.y - spot.y}px)` }, { transform: "none" }], { duration: 180, easing: "cubic-bezier(0.22,1,0.36,1)" })
      }
    spots.current = now
    paint()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, drag?.id])
  React.useEffect(() => () => stop.current?.(), [])

  const latest = React.useRef(onMove)
  React.useLayoutEffect(() => {
    latest.current = onMove
  })

  function settle() {
    const h = hold.current
    const at = box.current?.getBoundingClientRect()
    if (!h || !at) return
    const x = h.x - at.left
    const y = h.y - at.top
    const over = spots.current.find((s) => (grid ? x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h : y >= s.y && y <= s.y + s.h))
    if (!over || over.id === h.id) return
    const next = h.order.filter((id) => id !== h.id)
    next.splice(h.order.indexOf(over.id), 0, h.id)
    /* A tall row takes the place of a short one only once it is past its middle, or they would swap back and forth. */
    if (!grid) {
      const down = h.order.indexOf(over.id) > h.order.indexOf(h.id)
      if (down ? y < over.y + over.h / 2 : y > over.y + over.h / 2) return
    }
    h.order = next
    setDrag({ id: h.id, order: next })
  }

  function begin(event: React.PointerEvent<HTMLElement>, id: string) {
    if (!on || ids.length < 2 || event.button || !event.isPrimary || (event.target as HTMLElement).closest("[data-no-drag],input,textarea,select,a[href]")) return
    const item = event.currentTarget
    const touch = event.pointerType !== "mouse"
    const start = { x: event.clientX, y: event.clientY }
    const last = { ...start }
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const scroller = item.closest<HTMLElement>("[data-scroller]")

    const lift = () => {
      const r = item.getBoundingClientRect()
      hold.current = { id, order: ids, from: ids, x: last.x, y: last.y, dx: start.x - r.left, dy: start.y - r.top, w: r.width, h: r.height }
      spots.current = measure()
      setDrag({ id, order: ids })
      window.getSelection()?.removeAllRanges()
      if (touch) navigator.vibrate?.(10)
      const roll = () => {
        const h = hold.current
        if (!h) return
        if (scroller) {
          const s = scroller.getBoundingClientRect()
          const by = h.y < s.top + 56 ? -(s.top + 56 - h.y) / 5 : h.y > s.bottom - 56 ? (h.y - s.bottom + 56) / 5 : 0
          if (by) {
            scroller.scrollTop += Math.max(-14, Math.min(14, by))
            settle()
          }
        }
        frame = requestAnimationFrame(roll)
      }
      frame = requestAnimationFrame(roll)
    }
    const move = (e: PointerEvent) => {
      last.x = e.clientX
      last.y = e.clientY
      const far = Math.hypot(last.x - start.x, last.y - start.y)
      if (!hold.current) {
        if (touch) {
          if (far > 8) end(false)
        } else if (far > 5) lift()
        return
      }
      hold.current.x = last.x
      hold.current.y = last.y
      paint()
      settle()
    }
    const end = (keep: boolean) => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
      window.removeEventListener("keydown", escape, true)
      window.removeEventListener("touchmove", still)
      stop.current = null
      const h = hold.current
      hold.current = null
      if (!h) return
      setDrag(null)
      /* The click that ends a drag opens nothing. */
      const swallow = (e: MouseEvent) => {
        e.stopPropagation()
        e.preventDefault()
      }
      window.addEventListener("click", swallow, { capture: true, once: true })
      setTimeout(() => window.removeEventListener("click", swallow, true), 50)
      if (keep && h.order.join("\n") !== h.from.join("\n")) latest.current(h.order, id)
    }
    const up = () => end(true)
    const cancel = () => end(false)
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !hold.current) return
      e.preventDefault()
      e.stopPropagation()
      end(false)
    }
    const still = (e: TouchEvent) => hold.current && e.cancelable && e.preventDefault()
    if (touch) timer = setTimeout(lift, 320)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", escape, true)
    window.addEventListener("touchmove", still, { passive: false })
    stop.current?.()
    stop.current = () => end(false)
  }

  function press(event: React.KeyboardEvent<HTMLElement>, id: string) {
    if (!on || !event.altKey || event.metaKey || event.ctrlKey || !(event.target as HTMLElement).closest("[data-sort-handle]")) return
    const columns = grid ? Math.max(1, new Set(measure().map((s) => Math.round(s.x))).size) : 1
    const step = { ArrowUp: -columns, ArrowDown: columns, ...(grid && { ArrowLeft: -1, ArrowRight: 1 }) }[event.key]
    if (!step) return
    event.preventDefault()
    const at = ids.indexOf(id)
    const to = Math.min(ids.length - 1, Math.max(0, at + step))
    if (to === at) return
    const next = ids.filter((x) => x !== id)
    next.splice(to, 0, id)
    onMove(next, id)
    const again = () => box.current?.querySelector<HTMLElement>(`:scope > [data-sort="${CSS.escape(id)}"] [data-sort-handle]`)?.focus()
    requestAnimationFrame(again)
  }

  return {
    box,
    ghost,
    order,
    drag: drag?.id ?? null,
    bind: (id: string) => ({
      "data-sort": id,
      onPointerDown: (event: React.PointerEvent<HTMLElement>) => begin(event, id),
      onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => press(event, id),
    }),
  }
}

/* ------------------------------------------------------- dates and words */

const two = (n: number) => String(n).padStart(2, "0")
const noon = (day: string) => new Date(`${day}T12:00:00Z`)
/** A day as the calendar of the browser has it. */
const asDate = (day: string) => new Date(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8)))
const addDays = (day: string, n: number) => new Date(noon(day).getTime() + n * 86400000).toISOString().slice(0, 10)
const weekday = (day: string) => noon(day).getUTCDay()
const daysIn = (month: string) => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).getUTCDate()
/** How much of the time between two days is over, 0 to 100. */
function share(today: string, from: string, to: string) {
  const all = noon(to).getTime() - noon(from).getTime()
  return all > 0 ? Math.round(Math.min(100, Math.max(0, ((noon(today).getTime() - noon(from).getTime()) / all) * 100))) : 100
}

/** Says days and times the way people do, in one time zone, so the server and the browser say the same. */
function clockOf(now: string, timeZone: string) {
  const make = (options: Intl.DateTimeFormatOptions, zone = "UTC") => {
    const format = new Intl.DateTimeFormat("en-US", { timeZone: zone, ...options })
    return (date: Date) => format.format(date)
  }
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" })
  const dayOf = (iso: string) => parts.format(new Date(iso))
  const today = dayOf(now)
  const time = make({ hour: "numeric", minute: "2-digit" }, timeZone)
  const hours = make({ hour: "numeric", minute: "2-digit" })
  const small = (text: string) => text.replace(/\s/g, "").toLowerCase()
  const short = make({ month: "short", day: "numeric" })
  const shortYear = make({ month: "short", day: "numeric", year: "numeric" })
  const long = make({ weekday: "long", month: "long", day: "numeric" })
  const medium = make({ weekday: "short", month: "short", day: "numeric" })
  const month = make({ month: "long", year: "numeric" })
  const tile = [make({ month: "short" }), make({ day: "numeric" }), make({ weekday: "short" })]
  const ofDay = (day: string) => (day.slice(0, 4) === today.slice(0, 4) ? short : shortYear)(noon(day))
  return {
    today,
    dayOf,
    hour: Number(new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(new Date(now))),
    time: (iso: string) => small(time(new Date(iso))),
    /** The time today, else the day. */
    when: (iso: string) => (dayOf(iso) === today ? small(time(new Date(iso))) : ofDay(dayOf(iso))),
    /** 14:30 as 2:30pm. */
    of: (hour: string) => small(hours(new Date(`2026-01-01T${hour.padStart(5, "0")}:00Z`))),
    short: ofDay,
    long: (day: string) => long(noon(day)),
    day: (day: string) => (day === today ? "Today" : day === addDays(today, 1) ? "Tomorrow" : medium(noon(day))),
    month: (m: string) => month(noon(`${m}-01`)),
    tile: (day: string) => tile.map((format, n) => (n === 2 ? format(noon(day)).toUpperCase() : format(noon(day)))),
    ago(iso: string) {
      const minutes = Math.round((Date.parse(now) - Date.parse(iso)) / 60000)
      if (minutes < 2) return "just now"
      if (minutes < 60) return `${minutes} minutes ago`
      if (minutes < 1440) return `${plural(Math.round(minutes / 60), "hour", "hours")} ago`
      return `${plural(Math.round(minutes / 1440), "day", "days")} ago`
    },
  }
}

function timeOf(event: HomeEvent, clock: Clock) {
  if (!event.from) return "All day"
  return event.to ? `${clock.of(event.from)} to ${clock.of(event.to)}` : clock.of(event.from)
}
/** The people who did something in the last days, the latest first. */
function activeIn(list: HomeActivity[], clock: Clock, days: number) {
  const from = addDays(clock.today, -days)
  return [...new Set(list.filter((a) => clock.dayOf(a.at) >= from).map((a) => a.by))]
}
const plural = (n: number, one: string, many: string, none = "0") => `${n || none} ${n === 1 ? one : many}`
const byNewest = <T extends { at: string }>(list: T[]) => [...list].sort((a, b) => b.at.localeCompare(a.at))
const inTime = (list: HomeEvent[]) => [...list].sort((a, b) => (a.day + (a.from ?? "")).localeCompare(b.day + (b.from ?? "")))
function countBy<T>(list: T[], key: (item: T) => string) {
  const count = new Map<string, number>()
  for (const item of list) count.set(key(item), (count.get(key(item)) ?? 0) + 1)
  return count
}
/** "Amara Okafor" to "Amara O." */
function shortName(name: string) {
  const words = name.split(" ")
  return words.length > 1 ? `${words[0]} ${words[words.length - 1][0]}.` : name
}
const plain = (text: string) => text.replace(/\*\*/g, "").replace(/^- /gm, "").replace(/\s+/g, " ")
/** Escape empties a filter first, and only then goes on to what is around it. */
const clearOn = (set: (text: string) => void) => (event: React.KeyboardEvent<HTMLInputElement>) => {
  if (event.key !== "Escape" || !event.currentTarget.value) return
  event.preventDefault()
  event.stopPropagation()
  set("")
}
