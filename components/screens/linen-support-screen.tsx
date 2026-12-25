"use client"

import "@fontsource-variable/inter/opsz.css"

import * as React from "react"

import { useLatest } from "@/lib/block-hooks"
import { attempt, followLink, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { BookOpenIcon } from "@/components/icons/book-open"
import { BookmarkIcon } from "@/components/icons/bookmark"
import { BuildingIcon } from "@/components/icons/building"
import { CheckIcon } from "@/components/icons/check"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { CopyIcon } from "@/components/icons/copy"
import { ExpandIcon } from "@/components/icons/expand"
import { FileTextIcon } from "@/components/icons/file-text"
import { ForwardIcon } from "@/components/icons/forward"
import type { IconProps } from "@/components/icons/icon"
import { InboxIcon } from "@/components/icons/inbox"
import { ListIcon } from "@/components/icons/list"
import { MailIcon } from "@/components/icons/mail"
import { MenuIcon } from "@/components/icons/menu"
import { MessageIcon } from "@/components/icons/message"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MoonIcon } from "@/components/icons/moon"
import { MoreIcon } from "@/components/icons/more"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { PencilIcon } from "@/components/icons/pencil"
import { PhoneIcon } from "@/components/icons/phone"
import { PlusIcon } from "@/components/icons/plus"
import { ReplyIcon } from "@/components/icons/reply"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SmartphoneIcon } from "@/components/icons/smartphone"
import { SmileIcon } from "@/components/icons/smile"
import { SparklesIcon } from "@/components/icons/sparkles"
import { StarIcon } from "@/components/icons/star"
import { TagIcon } from "@/components/icons/tag"
import { ThumbsUpIcon } from "@/components/icons/thumbs-up"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { ZapIcon } from "@/components/icons/zap"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * The desk of a support team: the inboxes, the conversations in one of them,
 * the one you answer, and what is known about it, side by side on linen. An
 * answer can send, close and hand on in one go, and the list, the counts and
 * the details follow at once.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --page is the linen, --canvas the two softer panels, --surface the two white
 * ones. --theirs, --mine and --note are the bubbles, --orange the chosen tab.
 */
const look = [
  "font-['Inter_Variable',system-ui,sans-serif]",
  "[--page:#eeeeea] [--canvas:#fafbf8] [--surface:#ffffff] [--popover:#ffffff] [--field:#ffffff] [--fill:#f4f4f1] [--hover:#f1f1ee] [--on:#ffffff]",
  "[--ink:#1a1a1a] [--ink-2:#5f5f5c] [--ink-3:#696966] [--line:#e6e6e2] [--line-soft:#ececea] [--line-strong:#d9d9d5] [--line-field:#d9d9d5] [--radius:10px] [--card-radius:18px] [--edge:#8a8a86] [--switch-off:#85857f]",
  "[--brand:#222222] [--brand-ink:#ffffff] [--focus:#2b63d9] [--link:#1b5cc4] [--orange:#d5500f] [--orange-ink:#b0420b]",
  "[--theirs:#f7f7f6] [--mine:#d9e7fe] [--note:#fcebb0] [--note-2:#fdeeb9] [--note-line:#e8cf7c] [--note-ink:#5b5a50] [--at:#f6d873] [--gold:#b97700] [--live:#1e8a4c] [--bars:#3f97d8]",
  "[--ok-ink:#14713c] [--danger:#c9372e] [--danger-ink:#b3261e] [--late:#fde4df] [--soon:#fbeecb] [--soon-ink:#7a4d00] [--found:#fde98f]",
  "[--panel:0_0_0_1px_rgb(40_40_20/0.035),0_1px_3px_rgb(40_40_20/0.06)] [--lift:0_0_0_1px_rgb(20_20_10/0.05),0_1px_4px_rgb(20_20_10/0.09)] [--elev-pop:0_10px_30px_-4px_rgb(20_20_10/0.18),0_2px_8px_rgb(20_20_10/0.06)]",
  "dark:[--page:#0d0d0c] dark:[--canvas:#181817] dark:[--surface:#1f1f1e] dark:[--popover:#272726] dark:[--field:#272726] dark:[--fill:#2a2a28] dark:[--hover:#333331] dark:[--on:#30302e]",
  "dark:[--ink:#f4f4f1] dark:[--ink-2:#b4b4af] dark:[--ink-3:#a2a29d] dark:[--line:#333331] dark:[--line-soft:#2d2d2b] dark:[--line-strong:#454542] dark:[--line-field:#454542] dark:[--edge:#8f8f89] dark:[--switch-off:#85857f]",
  "dark:[--brand:#f4f4f1] dark:[--brand-ink:#1a1a1a] dark:[--focus:#86adff] dark:[--link:#93b8ff] dark:[--orange:#f2783a] dark:[--orange-ink:#ff9a66]",
  "dark:[--theirs:#2b2b29] dark:[--mine:#1f3a63] dark:[--note:#4b3d13] dark:[--note-2:#40350f] dark:[--note-line:#6d5a20] dark:[--note-ink:#d3cba9] dark:[--at:#75601c] dark:[--gold:#f0b93c] dark:[--live:#4fc47f] dark:[--bars:#4ba3e3]",
  "dark:[--ok-ink:#7bd79d] dark:[--danger:#ff8278] dark:[--danger-ink:#ff9d92] dark:[--late:#55261f] dark:[--soon:#4b3a10] dark:[--soon-ink:#ffd98a] dark:[--found:#6d5a16]",
  "dark:[--panel:0_0_0_1px_rgb(255_255_255/0.045)] dark:[--lift:0_0_0_1px_rgb(255_255_255/0.08),0_1px_4px_rgb(0_0_0/0.4)] dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.06),0_14px_36px_rgb(0_0_0/0.6)]",
  "[--face-1:#a9c8fb] [--face-2:#86e0d8] [--face-3:#8fdc8b] [--face-4:#f3a9c4] [--face-5:#f7c98b] [--face-6:#cdb8f5] [--face-7:#f3df7d] [--face-8:#f4aa95]",
  "[--face-9:#b7d3a2] [--face-ink:#1a1a1a]",
]

/** Behind the letter of a face. The letter is dark on all of them, in both modes. */
const FACES = ["bg-(--face-1)", "bg-(--face-2)", "bg-(--face-3)", "bg-(--face-4)", "bg-(--face-5)", "bg-(--face-6)", "bg-(--face-7)", "bg-(--face-8)", "bg-(--face-9)"]

/* A message that was sent comes up from the composer. A conversation that is
   done fades to the side and the ones under it close up. */
const MOTION = `
@keyframes linen-sent{from{opacity:0;transform:translateY(26px)}}
@keyframes linen-in{from{opacity:0;transform:translateY(4px)}}
@keyframes linen-over{from{opacity:.4;transform:translateX(48px)}}
@keyframes linen-gone{40%{opacity:0;transform:translateX(24px)}to{opacity:0;transform:translateX(24px);height:0;margin-top:0}}
@keyframes linen-notice{from{opacity:0;transform:translateY(12px)}}
@keyframes linen-dot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-2px)}}
@keyframes linen-bar{from{transform:scaleY(0)}}
[data-slot=dialog-overlay]:has(+[data-linen-motion]){background:color-mix(in oklab,var(--overlay) 24%,transparent)}
@media (prefers-reduced-motion:reduce){[data-linen-motion],[data-linen-motion] *{animation:none!important;transition:none!important}}
`

/** A teammate. */
export type SupportPerson = { id: string; name: string; email?: string; away?: boolean }
export type SupportTeam = { id: string; name: string; /** An emoji or a letter. */ sign?: string }
export type SupportCustomer = {
  id: string
  name: string
  email?: string
  phone?: string
  company?: string
  location?: string
  /** Such as "Europe/Lisbon". With it the details say what time it is there. */
  timeZone?: string
  online?: boolean
  /** Whatever your app knows, in the order to show it. */
  data?: { label: string; value: string }[]
  tags?: string[]
  notes?: { id: string; by: string; at: string; text: string }[]
}
export type SupportChannel = "chat" | "email" | "phone" | "sms"
export type SupportFile = { id: string; name: string; size?: string; href?: string }
export type SupportPart = {
  id: string
  /** What the customer said, an answer, a note only the team sees, or something that happened. */
  kind: "customer" | "reply" | "note" | "event"
  /** The id of a teammate. Left out for the customer, or for the assistant that answers first. */
  by?: string
  /** ISO, with its zone. */
  at: string
  /** Plain text. **bold**, _italic_, links, "- " and "1. " lists and @names are drawn. An event is the rest of the sentence after the name. */
  text: string
  files?: SupportFile[]
  /** When the customer read an answer. */
  seenAt?: string
  /** A note that was taken back. */
  deletedAt?: string
}
export type SupportStatus = "open" | "snoozed" | "closed"
export type SupportLink = { id: string; kind: LinkKind; title: string; status: LinkStatus }
export type SupportConversation = {
  id: string
  /** What people read out loud: "48213". */
  number: string
  /** The id of a customer. */
  customer: string
  channel: SupportChannel
  title: string
  /** Shown over the first words, as mail has it. */
  subject?: string
  status: SupportStatus
  snoozedUntil?: string | null
  assignee?: string | null
  team?: string | null
  priority?: boolean
  unread?: boolean
  spam?: boolean
  tags?: string[]
  topics?: string[]
  /** The teammate who started it. */
  createdBy?: string
  /** What the assistant that answers first did with it. */
  agent?: "resolved" | "asked" | "handed" | "pending"
  /** The promise it is under, and when the next answer is due. */
  sla?: { name: string; dueAt: string } | null
  /** Values of `attributes`, by their id. */
  values?: Record<string, string>
  links?: SupportLink[]
  parts: SupportPart[]
}
export type SupportAttribute = { id: string; label: string; options?: string[] }
/** What a macro does besides its words. */
export type SupportAction =
  | { do: "close" }
  | { do: "snooze"; words: string }
  | { do: "tag"; tag: string }
  | { do: "assign"; to: string }
  | { do: "team"; to: string }
  | { do: "priority" }
export type SupportMacro = { id: string; name: string; /** {first name} and {my name} are filled in. */ text: string; actions?: SupportAction[]; note?: boolean; often?: boolean }
export type SupportView = { id: string; name: string; sign?: string; channel?: SupportChannel; tag?: string; team?: string; priority?: boolean }
export type SupportSource = { title: string; text?: string; href?: string; kind?: "article" | "conversation" }
export type SupportAnswer = { text: string; sources?: SupportSource[]; /** An answer that is ready for the customer. */ draft?: string }
export type OutgoingPart = {
  part: SupportPart
  /** What else changes with it: the status, tags, who has it. */
  values: Partial<SupportConversation>
  macro?: string
}
/** "mine", "all", "team:" and the id of a team, and so on. */
export type SupportPlace = "mine" | "mentions" | "created" | "all" | "unassigned" | "spam" | `agent:${string}` | `team:${string}` | `person:${string}` | `view:${string}`
export type LinenSupportPage = "inbox" | "search" | "dashboard" | "new"
export type LinenSupportOpen = "commands" | "macros" | "snooze" | "assign" | "tag" | "send-menu" | "note" | "shortcuts"

type LinkKind = "problem" | "internal" | "side"
type LinkStatus = "Submitted" | "In progress" | "Resolved"
type Sort = "activity" | "started" | "waiting" | "sla" | "priority"
type Shown = SupportStatus | "any"
type Sign = React.ComponentType<IconProps>

const NONE: never[] = []
const LINKS: { id: LinkKind; one: string; many: string }[] = [
  { id: "problem", one: "Known problem", many: "Known problem" },
  { id: "internal", one: "Internal ticket", many: "Internal tickets" },
  { id: "side", one: "Side thread", many: "Side threads" },
]
const LINK_STATUS: LinkStatus[] = ["Submitted", "In progress", "Resolved"]
const SORTS: Record<Sort, string> = { activity: "Last activity", started: "Date started", waiting: "Waiting since", sla: "Next due", priority: "Priority" }
const STATUS: Record<Shown, string> = { open: "Open", snoozed: "Snoozed", closed: "Closed", any: "Any status" }
const CHANNELS: Record<SupportChannel, { name: string; icon: Sign }> = {
  chat: { name: "Chat", icon: MessageTextIcon },
  email: { name: "Email", icon: MailIcon },
  phone: { name: "Phone", icon: PhoneIcon },
  sms: { name: "Text message", icon: SmartphoneIcon },
}
const AGENT: { id: string; name: string; icon: Sign }[] = [
  { id: "all", name: "All conversations", icon: SparklesIcon },
  { id: "resolved", name: "Resolved", icon: ThumbsUpIcon },
  { id: "asked", name: "Needs your input", icon: UserPlusIcon },
  { id: "handed", name: "Handed over", icon: ForwardIcon },
  { id: "pending", name: "Pending", icon: CircleHelpIcon },
]
const EMOJI: [sign: string, words: string][] = [
  ["👋", "wave hello hi"], ["🙂", "smile"], ["😀", "grin happy"], ["😅", "sweat phew"], ["😍", "love eyes"], ["🤔", "think hmm"], ["😢", "sad cry"], ["😬", "oops grimace"],
  ["🙏", "thanks please"], ["👍", "thumbs up yes"], ["👏", "clap bravo"], ["🙌", "hooray hands"], ["💪", "strong"], ["🤝", "deal handshake"], ["👀", "eyes look"], ["🎉", "party tada"],
  ["✨", "sparkles"], ["🔥", "fire"], ["❤️", "heart love"], ["💚", "green heart"], ["🌱", "seedling plant"], ["🌿", "herb"], ["🪴", "pot plant"], ["🍅", "tomato"],
  ["💧", "drop water"], ["☀️", "sun"], ["💡", "bulb idea light"], ["🔌", "plug power"], ["🔧", "wrench fix"], ["📦", "box parcel package"], ["🚚", "truck delivery"], ["📷", "camera photo"],
  ["📎", "clip"], ["📅", "calendar date"], ["⏰", "alarm time"], ["✅", "done check"], ["❌", "no cross"], ["⚠️", "warning"], ["❓", "question"], ["💳", "card pay"],
]

export type LinenSupportScreenProps = {
  /** The teammate who is signed in. */
  me?: SupportPerson
  defaultConversations?: SupportConversation[]
  customers?: SupportCustomer[]
  /** Everyone on the team, you too. */
  people?: SupportPerson[]
  teams?: SupportTeam[]
  /** Lists people saved. */
  views?: SupportView[]
  macros?: SupportMacro[]
  /** The tags to choose from. */
  tags?: string[]
  /** The fields of a conversation, in order. */
  attributes?: SupportAttribute[]
  /** Who is writing an answer right now: the id of the conversation, and of the teammate. */
  replying?: Record<string, string>
  /** The time it is, ISO. It runs on from there. Without it, the time of the newest message until the page runs, then the clock of the device. */
  now?: string
  /** Where the clock is, such as "Europe/Lisbon". */
  timeZone?: string
  loading?: boolean
  /** Why the conversations could not be loaded. */
  error?: string
  onRetry?: () => void
  /** Save new values of one or more conversations. `event` is the line it adds to them. */
  onUpdate?: (ids: string[], values: Partial<SupportConversation>, event?: SupportPart) => SaveAnswer
  /** Send an answer or keep a note, with what else changes, in one go. */
  onSend?: (id: string, outgoing: OutgoingPart) => SaveAnswer
  /** Start a conversation. Answer the saved one, so it gets the id of your server. */
  onCreate?: (conversation: SupportConversation) => Created<SupportConversation>
  /** Take back a note you wrote. */
  onDeleteNote?: (id: string, partId: string) => SaveAnswer
  onUpdateCustomer?: (id: string, values: Partial<SupportCustomer>) => SaveAnswer
  onCreateView?: (view: SupportView) => Created<SupportView>
  /** Upload a file and answer it. Without it there is no paperclip. */
  onAttach?: (file: File) => Promise<SupportFile | { error: string }>
  /** Ask about the conversation that is open. Without it there is no Assistant tab. */
  onAsk?: (question: string, conversation: SupportConversation) => Promise<SupportAnswer | { error: string }>
  onAwayChange?: (away: boolean) => SaveAnswer
  /** Called with the whole list once a change is saved. */
  onChange?: (conversations: SupportConversation[]) => void
  onOpenChange?: (id: string | null) => void
  defaultPage?: LinenSupportPage
  defaultPlace?: SupportPlace
  defaultStatus?: SupportStatus
  defaultLayout?: "list" | "table"
  /** Null starts with none open. Without it the first one is. */
  defaultOpenId?: string | null
  defaultSelected?: string[]
  defaultSearch?: string
  defaultTab?: "details" | "assistant"
  /** A question the Assistant tab starts with. */
  defaultQuestion?: string
  /** What is already written in the open conversation. */
  defaultDraft?: string
  /** A window or a menu to start with. */
  defaultOpen?: LinenSupportOpen
  /** The other parts of your app, in the bar at the start. `here` marks the place of the inbox. */
  apps?: { label: string; href?: string; icon: React.ReactNode; here?: boolean }[]
  settingsHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** A strip over the panels, for a trial or a warning. */
  notice?: React.ReactNode
  appName?: string
  logo?: React.ReactNode
  className?: string
}

/** Everyone and everything a row has to look up. */
type Book = {
  me: string
  people: Map<string, SupportPerson>
  teams: Map<string, SupportTeam>
  customers: Map<string, SupportCustomer>
  zone: string
}
type Draft = { kind: "reply" | "note"; text: string; files: SupportFile[]; actions: SupportAction[]; macro?: string }
type Notice = { id: number; text: string; bad?: boolean; undo?: () => void }
/** The windows that can be open from the start. */
const OPENS: string[] = ["commands", "macros", "snooze", "assign", "tag", "shortcuts"]
type WindowKind = "commands" | "macros" | "snooze" | "send-snooze" | "assign" | "team" | "tag" | "go" | "shortcuts"
type Then = { close?: boolean; until?: number }
type Command = { id: string; name: string; icon: Sign; keys?: string; group: "This conversation" | "Write" | "Go" | "Screen"; run: () => void; off?: boolean; quiet?: boolean }
const EMPTY_DRAFT: Draft = { kind: "reply", text: "", files: NONE, actions: NONE }
const EMPTY: Partial<SupportConversation> = { snoozedUntil: null, assignee: null, team: null, priority: false, unread: false, spam: false, tags: [], topics: [], links: [], values: {} }

export function LinenSupportScreen({
  me,
  defaultConversations = NONE,
  customers = NONE,
  people = NONE,
  teams = NONE,
  views = NONE,
  macros = NONE,
  tags = NONE,
  attributes = NONE,
  replying,
  now: givenNow,
  timeZone,
  loading = false,
  error,
  onRetry,
  onUpdate,
  onSend,
  onCreate,
  onDeleteNote,
  onUpdateCustomer,
  onCreateView,
  onAttach,
  onAsk,
  onAwayChange,
  onChange,
  onOpenChange,
  defaultPage = "inbox",
  defaultPlace = "all",
  defaultStatus,
  defaultLayout = "list",
  defaultOpenId,
  defaultSelected = NONE,
  defaultSearch = "",
  defaultTab = "details",
  defaultQuestion,
  defaultDraft,
  defaultOpen,
  apps = NONE,
  settingsHref,
  onNavigate,
  notice: strip,
  appName = "Support",
  logo,
  className,
}: LinenSupportScreenProps) {
  const list = useSavedList<SupportConversation>({ defaultItems: defaultConversations, onChange })
  const customerList = useSavedList<SupportCustomer>({ defaultItems: customers })
  const viewList = useSavedList<SupportView>({ defaultItems: views })
  const conversations = list.items
  const mine = me?.id ?? ""

  const newest = React.useMemo(() => defaultConversations.reduce((latest, one) => Math.max(latest, activityOf(one)), 0), [defaultConversations])
  const now = useNow(givenNow ? Date.parse(givenNow) || newest : newest, !!givenNow)
  const hereZone = React.useSyncExternalStore(never, zoneHere, () => "UTC")
  const zone = timeZone ?? hereZone
  const mac = React.useSyncExternalStore(never, onMac, () => true)
  const wide = useMedia("(min-width: 1280px)")
  const nowWall = toWall(now, zone)

  const [page, setPage] = React.useState<LinenSupportPage>(defaultPage === "new" && !onCreate ? "inbox" : defaultPage)
  const [place, setPlace] = React.useState<SupportPlace>(defaultPlace)
  const [status, setStatus] = React.useState<Shown>(defaultStatus ?? firstStatus(defaultPlace))
  const [sort, setSort] = React.useState<Sort>("activity")
  const [down, setDown] = React.useState(true)
  const [layout, setLayout] = React.useState(defaultLayout)
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId ?? null)
  /* The first conversation opens by itself next to the list. A phone starts on the list. */
  const [auto, setAuto] = React.useState(defaultOpenId === undefined && defaultLayout === "list" && defaultPage === "inbox")
  const [picked, setPicked] = React.useState<string[]>(defaultSelected)
  const [query, setQuery] = React.useState(defaultSearch)
  const [filters, setFilters] = React.useState<Filters>({})
  const [navShown, setNavShown] = React.useState(true)
  const [listShown, setListShown] = React.useState(true)
  const [detailsShown, setDetailsShown] = React.useState(true)
  const [detailsOver, setDetailsOver] = React.useState(defaultTab === "assistant")
  const [navOver, setNavOver] = React.useState(false)
  const [events, setEvents] = React.useState(true)
  const [tab, setTab] = React.useState(defaultTab)
  const [away, setAway] = React.useState(!!me?.away)
  const [folded, setFolded] = React.useState<Record<string, boolean>>({ "nav:teams": true, "nav:people": true, data: true, recent: true, notes: true, "user-tags": true, tags: true })
  const [win, setWin] = React.useState<{ kind: WindowKind; open: boolean; from?: WindowKind }>({ kind: startWindow(defaultOpen), open: OPENS.includes(defaultOpen ?? "") })
  /* These two are kept under the first id a conversation had, so a new one keeps them when the server gives it its id. */
  const [drafts, setDrafts] = React.useState<Record<string, Draft>>(() =>
    defaultOpenId && (defaultDraft || defaultOpen === "note") ? { [defaultOpenId]: { ...EMPTY_DRAFT, kind: defaultOpen === "note" ? "note" : "reply", text: defaultDraft ?? "" } } : {}
  )
  const [asked, setAsked] = React.useState<Record<string, Question[]>>({})
  /* New conversations that did not start. Each waits to fill the form again. */
  const [unstarted, setUnstarted] = React.useState<SupportConversation[]>(NONE)
  const [leaving, setLeaving] = React.useState<{ conversation: SupportConversation; index: number }[]>(NONE)
  const [notice, setNotice] = React.useState<Notice | null>(null)
  const [said, setSaid] = React.useState("")

  const root = React.useRef<HTMLDivElement>(null)
  const pen = React.useRef<Pen>(null)
  const cameFrom = React.useRef<HTMLElement | null>(null)
  const undos = React.useRef<{ id: number; run: () => void }[]>([])
  const counter = React.useRef(0)

  const book = React.useMemo<Book>(
    () => ({
      me: mine,
      people: new Map([...people, ...(me ? [me] : [])].map((one) => [one.id, one])),
      teams: new Map(teams.map((one) => [one.id, one])),
      customers: new Map(customerList.items.map((one) => [one.id, one])),
      zone,
    }),
    [mine, me, people, teams, customerList.items, zone]
  )
  const team = [...book.people.values()]
  const savedViews = viewList.items

  /* What is in the list. */

  const inPlace = (one: SupportConversation) => isIn(one, place, book, savedViews)
  const inView = (one: SupportConversation) => inPlace(one) && (status === "any" || one.status === status)
  const shown = conversations.filter(inView).sort((a, b) => compare(a, b, sort) * (down ? 1 : -1))
  const known = !loading && !error
  const counts = React.useMemo(() => (known ? countPlaces(conversations, book, savedViews) : {}), [known, conversations, book, savedViews])
  const statuses = known ? statusCounts(conversations.filter(inPlace)) : undefined
  const found = page === "search" ? findIn(conversations, query, filters, book) : NONE
  const rows = page === "search" ? found : shown
  const over = page === "search" || layout === "table"
  if (auto && openId === null && shown.length > 0 && !loading) setOpenId(shown[0].id)
  const open = openId === null || page === "dashboard" || page === "new" ? undefined : conversations.find((one) => one.id === list.idNow(openId))
  const customer = open ? book.customers.get(open.customer) : undefined
  const selected = picked.map(list.idNow).filter((id) => rows.some((one) => one.id === id))
  const targets = selected.length ? selected : open ? [open.id] : NONE
  const aimed = conversations.filter((one) => targets.includes(one.id))
  const placeTitle = placeName(place, book, savedViews)
  const title = page === "search" ? "Search" : page === "dashboard" ? "Dashboard" : page === "new" ? "New conversation" : placeTitle
  const canEdit = !!onUpdate

  /* Words at the bottom, and the way back. */

  function say(text: string, extra: Partial<Notice> = {}) {
    counter.current += 1
    setNotice({ id: counter.current, text, ...extra })
    return counter.current
  }
  function sayWithUndo(text: string, run: () => void) {
    counter.current += 1
    const id = counter.current
    undos.current = [...undos.current.slice(-19), { id, run }]
    setNotice({ id, text, undo: () => undoOne(id) })
    return id
  }
  function undoOne(id?: number) {
    const last = id === undefined ? undos.current[undos.current.length - 1] : undos.current.find((other) => other.id === id)
    if (!last) return void say("There is nothing to undo")
    undos.current = undos.current.filter((other) => other !== last)
    say("Undone")
    last.run()
  }

  /* Changes. They show at once and go back when the save fails. */

  async function put(changes: Change[]) {
    const groups = new Map<string, { ids: string[]; change: Change }>()
    for (const change of changes) {
      const key = JSON.stringify([change.values, change.event?.text])
      const group = groups.get(key) ?? { ids: [], change }
      group.ids.push(change.id)
      groups.set(key, group)
    }
    const answers = await Promise.all(
      [...groups.values()].map(({ ids, change: { values, event, drop } }) =>
        list.change({ ids, apply: withPart(ids, values, event, drop), save: (idNow) => onUpdate?.(ids.map(idNow), values, event), fallback: "The server did not answer." })
      )
    )
    const failed = answers.find((answer) => answer && !answer.replaced)
    if (failed) say(`That was not saved, so it is back as it was. ${failed.error}`, { bad: true })
    return !failed
  }

  /** Shows the rows that go for as long as they need to leave, and opens the next one. */
  function leave(gone: string[]) {
    if (!gone.length) return
    setPicked((old) => old.filter((id) => !gone.includes(list.currentId(id))))
    if (layout === "list" && page === "inbox") {
      const going = rows.map((conversation, index) => ({ conversation, index })).filter(({ conversation }) => gone.includes(conversation.id))
      setLeaving(going)
      window.setTimeout(() => setLeaving((now) => (now === going ? NONE : now)), 280)
    }
    if (!open || !gone.includes(open.id)) return
    const at = rows.findIndex((one) => one.id === open.id)
    const next = [...rows.slice(at + 1), ...rows.slice(0, at).reverse()].find((one) => !gone.includes(one.id))
    setOpenId(next && !over ? next.id : null)
    if (!next || over) setAuto(false)
  }

  /** Changes conversations, says so, and can take it back. `how` may answer nothing for one that stays as it is. */
  function act(ids: readonly string[], how: Partial<SupportConversation> | ((one: SupportConversation) => Partial<SupportConversation> | undefined), text?: string) {
    if (!canEdit) return
    const about = list.current().filter((one) => ids.some((id) => list.currentId(id) === one.id))
    const eventId = newId("event")
    const at = new Date(now).toISOString()
    const changes = about.flatMap<Change>((one) => {
      const values = typeof how === "function" ? how(one) : how
      if (!values) return []
      const line = eventText(values, one, book, now)
      return [{ id: one.id, values, event: line ? { id: eventId, kind: "event", by: mine, at, text: line } : undefined }]
    })
    if (!changes.length) return
    const before = changes.map<Change>((change) => {
      const one = about.find((other) => other.id === change.id)!
      return { id: change.id, drop: eventId, values: Object.fromEntries(Object.keys(change.values).map((key) => [key, one[key as keyof SupportConversation] ?? EMPTY[key as keyof SupportConversation]])) as Partial<SupportConversation> }
    })
    if (page === "inbox") leave(changes.filter((change) => !inView({ ...about.find((one) => one.id === change.id)!, ...change.values })).map((change) => change.id))
    if (!text) return void put(changes)
    const wasOpen = openId
    const id = sayWithUndo(text, () => {
      if (wasOpen && changes.some((change) => change.id === list.currentId(wasOpen))) setOpenId(wasOpen)
      void put(before)
    })
    void put(changes).then((ok) => {
      if (!ok) undos.current = undos.current.filter((other) => other.id !== id)
    })
  }

  const many = (count: number, one: string, more: string) => (count === 1 ? one : `${count} conversations ${more}`)
  const close = (ids: readonly string[]) => act(ids, (one) => (one.status === "closed" ? undefined : { status: "closed", snoozedUntil: null }), many(ids.length, "Conversation closed", "closed"))
  const reopen = (ids: readonly string[]) => act(ids, (one) => (one.status === "open" ? undefined : { status: "open", snoozedUntil: null }), many(ids.length, "Conversation open again", "open again"))
  const snooze = (ids: readonly string[], wall: number) =>
    act(ids, { status: "snoozed", snoozedUntil: new Date(fromWall(wall, zone)).toISOString() }, `${many(ids.length, "Conversation snoozed", "snoozed")} until ${aheadText(wall, nowWall)}`)
  const assign = (ids: readonly string[], to: string | null) => act(ids, { assignee: to }, to ? `Given to ${to === mine ? "you" : (book.people.get(to)?.name ?? "")}` : "Nobody has it now")
  const moveTo = (ids: readonly string[], to: string | null) => act(ids, { team: to }, to ? `Moved to ${book.teams.get(to)?.name ?? ""}` : "Out of its team inbox")
  const spam = (ids: readonly string[], on: boolean) => act(ids, { spam: on }, on ? many(ids.length, "Moved to spam", "moved to spam") : "Not spam")
  function star(ids: readonly string[]) {
    const on = !list.current().filter((one) => ids.includes(one.id)).every((one) => one.priority)
    act(ids, { priority: on }, on ? "Marked as a priority" : "No longer a priority")
  }
  function toggleTag(ids: readonly string[], tag: string) {
    const on = !list.current().filter((one) => ids.includes(one.id)).every((one) => one.tags?.includes(tag))
    act(ids, (one) => ({ tags: [...(one.tags ?? []).filter((other) => other !== tag), ...(on ? [tag] : [])] }), on ? `Tagged ${tag}` : `${tag} taken off`)
  }
  async function changeCustomer(id: string, values: Partial<SupportCustomer>) {
    const failed = await customerList.change({ ids: [id], apply: patchItems([id], values), save: () => onUpdateCustomer?.(id, values), fallback: "The server did not answer." })
    if (failed && !failed.replaced) say(`That was not saved. ${failed.error}`, { bad: true })
  }

  /** Sends an answer or keeps a note, and does the rest with it: a macro's steps, closing, snoozing. */
  async function send(id: string, draft: Draft, then: Then) {
    const one = list.current().find((other) => other.id === list.currentId(id))
    if (!one || !onSend) return
    const values: Partial<SupportConversation> = { unread: false, ...(draft.kind === "reply" && one.sla && { sla: null }), ...valuesOf(draft.actions, one, nowWall, zone) }
    if (then.close) Object.assign(values, { status: "closed", snoozedUntil: null })
    if (then.until) Object.assign(values, { status: "snoozed", snoozedUntil: new Date(fromWall(then.until, zone)).toISOString() })
    if (draft.kind === "reply" && one.status !== "open" && !values.status) Object.assign(values, { status: "open", snoozedUntil: null })
    const at = new Date(now).toISOString()
    const part: SupportPart = { id: newId("part"), kind: draft.kind, by: mine, at, text: draft.text.trim(), ...(draft.files.length && { files: draft.files }) }
    const line = eventText(values, one, book, now)
    const event: SupportPart | undefined = line ? { id: newId("event"), kind: "event", by: mine, at, text: line } : undefined
    const gone = page === "inbox" && !inView({ ...one, ...values })
    if (gone) leave([one.id])
    const what = draft.kind === "note" ? "Note added" : "Sent"
    if (values.status && values.status !== one.status) {
      const undone = { status: one.status, snoozedUntil: one.snoozedUntil ?? null }
      sayWithUndo(values.status === "closed" ? `${what} and closed` : values.status === "snoozed" ? `${what}, back ${aheadText(toWall(Date.parse(values.snoozedUntil!), zone), nowWall)}` : `${what} and open again`, () => {
        setOpenId(one.id)
        /* What was sent is with the customer. */
        say(`${draft.kind === "note" ? "The note stays" : "The answer stays sent"}. Only the status is back as it was`)
        void put([{ id: list.currentId(one.id), values: undone, drop: event?.id }])
      })
    } else setSaid(what)
    let ran = false
    const failed = await list.change({
      ids: [one.id],
      apply: (items, idNow) => withPart([one.id], values, event)(withPart([one.id], {}, part)(items, idNow), idNow),
      save: (idNow) => {
        ran = true
        return onSend(idNow(one.id), { part, values, macro: draft.macro })
      },
      fallback: "The server did not answer.",
    })
    /* The conversation was never started, so this did not go out either. It waits with the first message. */
    if (!ran) {
      setSaid("")
      return restore(one.id, draft)
    }
    if (!failed) return
    setSaid("")
    restore(one.id, draft)
    if (gone) setOpenId(one.id)
    undos.current = NONE
    say(`${draft.kind === "note" ? "The note was not kept" : `Your answer to ${book.customers.get(one.customer)?.name ?? "the customer"} was not sent`}. ${failed.error}`, { bad: true })
  }
  /** Nothing that was written is lost: it is back in the composer, above what was written since. */
  const restore = useLatest((id: string, draft: Draft) => {
    if (open?.id === list.currentId(id) && pen.current) pen.current.restore(draft)
    else setDrafts((old) => ({ ...old, [list.keyOf(id)]: joined(draft, old[list.keyOf(id)]) }))
  })
  async function start(conversation: SupportConversation) {
    setPage("inbox")
    setPlace("created")
    setStatus("open")
    setOpenId(conversation.id)
    setAuto(false)
    const failed = await list.change({ ids: [conversation.id], creates: true, apply: addItem(conversation), save: () => onCreate?.(conversation), fallback: "The server did not answer." })
    if (failed) notStarted(conversation, failed.error)
  }
  /** The form comes back if you are still there. It does not pull you away from anything else. */
  const notStarted = useLatest((conversation: SupportConversation, why: string) => {
    setUnstarted((old) => [...old, conversation])
    const there = page === "inbox" && openId === conversation.id
    if (there) goPage("new")
    say(`The conversation was not started. ${why}${there ? "" : " Your words are kept for a new conversation."}`, { bad: true })
  })
  async function deleteNote(id: string, partId: string) {
    const deletedAt = new Date(now).toISOString()
    const failed = await list.change({
      ids: [id],
      apply: (items, idNow) => items.map((one) => (one.id === idNow(id) ? { ...one, parts: one.parts.map((part) => (part.id === partId ? { ...part, deletedAt } : part)) } : one)),
      save: (idNow) => onDeleteNote?.(idNow(id), partId),
      fallback: "The server did not answer.",
    })
    if (failed && !failed.replaced) say(`The note is still there. ${failed.error}`, { bad: true })
  }
  async function addView(view: SupportView) {
    const failed = await viewList.change({ ids: [view.id], creates: true, apply: addItem(view, true), save: () => onCreateView?.(view), fallback: "The server did not answer." })
    if (failed) say(`The view was not saved. ${failed.error}`, { bad: true })
    else go(`view:${viewList.currentId(view.id)}`)
  }
  async function changeAway(next: boolean) {
    setAway(next)
    const answer = await attempt(() => onAwayChange?.(next), "The server did not answer.")
    if (!answer.ok) {
      setAway(!next)
      say(`That was not saved. ${answer.message}`, { bad: true })
    }
  }
  const addLate = useLatest((id: string, file: Draft["files"][number]) => {
    if (open?.id === list.currentId(id) && pen.current) return pen.current.add(file)
    const key = list.keyOf(id)
    setDrafts((old) => ({ ...old, [key]: { ...(old[key] ?? EMPTY_DRAFT), files: [...(old[key]?.files ?? NONE), file] } }))
  })
  function keepDraft(id: string, draft: Draft | undefined) {
    const key = list.keyOf(id)
    setDrafts((old) => {
      const { [key]: before, ...rest } = old
      const empty = !draft || (!draft.text.trim() && !draft.files.length && !draft.actions.length)
      return empty ? (before ? rest : old) : { ...rest, [key]: draft }
    })
  }
  async function ask(id: string, question: string) {
    const about = conversations.find((one) => one.id === id)
    if (!about || !onAsk) return
    const key = newId("question")
    const kept = list.keyOf(id)
    const write = (answer: Partial<Question>) => setAsked((old) => ({ ...old, [kept]: (old[kept] ?? NONE).map((one) => (one.id === key ? { ...one, ...answer } : one)) }))
    setAsked((old) => ({ ...old, [kept]: [...(old[kept] ?? NONE), { id: key, question }] }))
    const answer = await attempt(() => onAsk(question, about), "The assistant did not answer.")
    write(answer.ok ? { answer: answer.value } : { error: answer.message })
  }
  /* The question a view starts with. */
  const askFirst = useLatest(() => {
    if (defaultQuestion && open && !asked[list.keyOf(open.id)]) void ask(open.id, defaultQuestion)
  })
  React.useEffect(() => {
    const wait = window.setTimeout(askFirst)
    return () => window.clearTimeout(wait)
  }, [askFirst])

  /* Where you are. */

  function show(id: string | null) {
    setOpenId(id)
    setAuto(false)
    if (id === null) setDetailsOver(false)
    onOpenChange?.(id)
    const one = id && conversations.find((other) => other.id === id)
    if (one && one.unread && canEdit) void put([{ id: one.id, values: { unread: false } }])
  }
  function go(next: SupportPlace, nextStatus: Shown = firstStatus(next)) {
    setPage("inbox")
    setPlace(next)
    setStatus(nextStatus)
    setPicked(NONE)
    setOpenId(null)
    setAuto(layout === "list")
    setNavOver(false)
  }
  function goPage(next: LinenSupportPage) {
    setPage(next)
    setPicked(NONE)
    setNavOver(false)
    if (next !== "inbox") {
      setOpenId(null)
      setAuto(false)
    }
  }
  function step(by: number, extend = false) {
    if (!rows.length) return
    const at = open ? rows.findIndex((one) => one.id === open.id) : by > 0 ? -1 : rows.length
    const next = rows[Math.min(Math.max(at + by, 0), rows.length - 1)]
    if (extend) setPicked([...new Set([...selected, ...(open ? [open.id] : []), next.id])])
    show(next.id)
  }
  function pick(id: string, range = false) {
    const last = selected[selected.length - 1]
    const from = rows.findIndex((one) => one.id === (last ?? id))
    const to = rows.findIndex((one) => one.id === id)
    if (range) setPicked([...new Set([...selected, ...rows.slice(Math.min(from, to), Math.max(from, to) + 1).map((one) => one.id)])])
    else setPicked(selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id])
  }
  function openWindow(kind: WindowKind, from?: WindowKind) {
    const active = document.activeElement
    if (!from && active instanceof HTMLElement && root.current?.contains(active)) cameFrom.current = active
    setWin({ kind, open: true, from })
  }
  const closeWindow = () => setWin((old) => ({ ...old, open: false }))
  function toggleDetails() {
    if (wide && !over) setDetailsShown((on) => !on)
    else setDetailsOver((on) => !on)
  }
  function writeKind(kind: Draft["kind"]) {
    setTimeout(() => pen.current?.write(kind))
  }
  function takeMacro(macro: SupportMacro) {
    if (!open) return
    const text = fill(macro.text, customer, me)
    closeWindow()
    setTimeout(() => pen.current?.insert({ text, kind: macro.note ? "note" : "reply", actions: macro.actions ?? NONE, macro: macro.id }))
  }

  /* Everything that has a key. The command window, the shortcuts window and the keyboard read this one list. */

  const has = targets.length > 0
  const isClosed = aimed.length > 0 && aimed.every((one) => one.status === "closed")
  const isOpen = aimed.length > 0 && aimed.every((one) => one.status === "open")
  const commands: Command[] = [
    { id: "reply", name: "Write an answer", icon: ReplyIcon, keys: "r", group: "Write", run: () => writeKind("reply"), off: !open || !onSend },
    { id: "note", name: "Write a note", icon: PencilIcon, keys: "n", group: "Write", run: () => writeKind("note"), off: !open || !onSend },
    { id: "macro", name: "Use a ready answer", icon: BookmarkIcon, keys: "\\", group: "Write", run: () => openWindow("macros", win.open ? "commands" : undefined), off: !open || !onSend || !macros.length },
    { id: "ask", name: "Ask the assistant", icon: SparklesIcon, keys: "mod+/", group: "Write", run: () => { setTab("assistant"); if (wide && !over) setDetailsShown(true); else setDetailsOver(true) }, off: !open || !onAsk },
    { id: "assign", name: "Assign to a teammate", icon: UserPlusIcon, keys: "a", group: "This conversation", run: () => openWindow("assign", win.open ? "commands" : undefined), off: !has || !canEdit },
    { id: "team", name: "Move to a team inbox", icon: UsersIcon, keys: "shift+a", group: "This conversation", run: () => openWindow("team", win.open ? "commands" : undefined), off: !has || !canEdit || !teams.length },
    { id: "snooze", name: "Snooze", icon: MoonIcon, keys: "z", group: "This conversation", run: () => openWindow("snooze", win.open ? "commands" : undefined), off: !has || !canEdit },
    { id: "close", name: "Close", icon: CloseSign, keys: "mod+shift+y", group: "This conversation", run: () => close(targets), off: !has || isClosed || !canEdit },
    { id: "reopen", name: "Open again", icon: InboxIcon, keys: "mod+shift+o", group: "This conversation", run: () => reopen(targets), off: !has || isOpen || !canEdit },
    { id: "priority", name: aimed.length > 0 && aimed.every((one) => one.priority) ? "Take the priority off" : "Mark as a priority", icon: StarIcon, keys: "p", group: "This conversation", run: () => star(targets), off: !has || !canEdit },
    { id: "tag", name: "Add a tag", icon: TagIcon, keys: "shift+t", group: "This conversation", run: () => openWindow("tag", win.open ? "commands" : undefined), off: !has || !canEdit },
    { id: "unread", name: "Mark as unread", icon: MailIcon, keys: "u", group: "This conversation", run: () => act(targets, { unread: true }, "Marked as unread"), off: !has || !canEdit },
    { id: "spam", name: aimed.some((one) => one.spam) ? "Not spam" : "Move to spam", icon: TriangleAlertIcon, group: "This conversation", run: () => spam(targets, !aimed.some((one) => one.spam)), off: !has || !canEdit },
    { id: "tick", name: "Tick this conversation", icon: CheckIcon, keys: "x", group: "This conversation", run: () => open && pick(open.id), off: !open },
    { id: "new", name: "New conversation", icon: PlusIcon, keys: "c", group: "Go", run: () => goPage("new"), off: !onCreate },
    { id: "search", name: "Search conversations", icon: SearchIcon, keys: "/", group: "Go", run: () => goPage("search") },
    { id: "go", name: "Go to an inbox", icon: InboxIcon, keys: "g", group: "Go", run: () => openWindow("go", win.open ? "commands" : undefined) },
    { id: "dashboard", name: "Open the dashboard", icon: BarChartIcon, group: "Go", run: () => goPage("dashboard") },
    { id: "next", name: "Next conversation", icon: ArrowDownIcon, keys: "j", group: "Go", run: () => step(1), off: !rows.length },
    { id: "previous", name: "Previous conversation", icon: ArrowUpIcon, keys: "k", group: "Go", run: () => step(-1), off: !rows.length },
    { id: "layout", name: layout === "list" ? "Show as a table" : "Show as a list", icon: layout === "list" ? TableSign : ListSign, keys: "l", group: "Screen", run: () => changeLayout(layout === "list" ? "table" : "list"), off: page !== "inbox" },
    { id: "nav", name: "Show or hide the inboxes", icon: PanelSign, keys: "[", group: "Screen", run: () => (window.innerWidth < 1024 ? setNavOver((on) => !on) : setNavShown((on) => !on)) },
    { id: "details", name: "Show or hide the details", icon: PanelEndSign, keys: "]", group: "Screen", run: toggleDetails, off: !open },
    { id: "events", name: events ? "Hide what happened" : "Show what happened", icon: ClockIcon, keys: "mod+e", group: "Screen", run: () => setEvents((on) => !on) },
    { id: "undo", name: "Undo", icon: ReplyIcon, keys: "mod+z", group: "Screen", run: () => undoOne(), off: !canEdit, quiet: true },
    { id: "shortcuts", name: "Keyboard shortcuts", icon: CircleHelpIcon, keys: "?", group: "Screen", run: () => openWindow("shortcuts", win.open ? "commands" : undefined) },
  ]
  const run = (id: string) => {
    const command = commands.find((one) => one.id === id)
    if (command && !command.off) command.run()
  }
  const keyOf = (id: string) => keySigns(commands.find((one) => one.id === id)?.keys ?? "", mac).join(" ")
  function changeLayout(next: "list" | "table") {
    setLayout(next)
    setPage("inbox")
    if (next === "table") setOpenId(null)
    setAuto(next === "list")
    setDetailsOver(false)
  }
  function escape() {
    if (selected.length) setPicked(NONE)
    else if (detailsOver) setDetailsOver(false)
    else if (over && open) show(null)
    else if (page === "search" && query) setQuery("")
    else if (page !== "inbox") goPage("inbox")
  }

  const onKey = useLatest((event: KeyboardEvent) => {
    const at = event.target
    const inside = at === document.body || (at instanceof Node && !!root.current?.contains(at))
    if (!inside || event.defaultPrevented || event.isComposing) return
    const key = keyName(event)
    if (key === "mod+k") {
      event.preventDefault()
      return openWindow("commands")
    }
    if (isTyping(at) && !["mod+/", "mod+shift+y", "mod+shift+o", "mod+e"].includes(key)) return
    if (key === "escape") return escape()
    if (event.altKey) return
    /* Enter and the arrows on a button belong to the button. */
    if (key === "arrowdown" || key === "arrowup" || key === "shift+j" || key === "shift+k") {
      if (at instanceof HTMLElement && at.closest("[role=tablist],[role=dialog],[role=menu]")) return
      event.preventDefault()
      return step(key === "arrowdown" || key === "shift+j" ? 1 : -1, key.startsWith("shift"))
    }
    const command = commands.find((one) => one.keys === key && !one.off)
    if (!command) return
    event.preventDefault()
    command.run()
  })
  React.useEffect(() => {
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onKey])
  /* The row that opened by key comes into sight. */
  React.useEffect(() => {
    if (openId) root.current?.querySelector(`[data-row="${CSS.escape(openId)}"]`)?.scrollIntoView({ block: "nearest" })
  }, [openId])

  const openRow = useLatest((id: string) => show(id))
  const pickRow = useLatest((id: string, range: boolean) => pick(id, range))
  const closeRow = useLatest((id: string) => (list.current().find((one) => one.id === id)?.status === "closed" ? reopen([id]) : close([id])))
  const menuRow = useLatest((id: string, what: string) => {
    if (what === "priority") star([id])
    else if (what === "unread") act([id], (one) => ({ unread: !one.unread }))
    else if (what === "mine") assign([id], mine)
    else if (what === "spam") spam([id], !list.current().find((one) => one.id === id)?.spam)
    else {
      show(id)
      setPicked(NONE)
      openWindow(what as WindowKind)
    }
  })

  const nav = (
    <Inboxes
      me={me}
      people={team}
      teams={teams}
      views={savedViews}
      counts={counts}
      page={page}
      place={place}
      folded={folded}
      tags={tags}
      searchKey={keyOf("search")}
      newKey={keyOf("new")}
      onFold={(id) => setFolded((old) => ({ ...old, [id]: !old[id] }))}
      onGo={go}
      onPage={goPage}
      onNew={onCreate ? () => goPage("new") : undefined}
      onAddView={onCreateView ? addView : undefined}
    />
  )
  const bulk = selected.length > 0 && canEdit && (
    <BulkBar
      count={selected.length}
      total={rows.length}
      closed={isClosed}
      onAll={() => setPicked(selected.length === rows.length ? NONE : rows.map((one) => one.id))}
      onClear={() => setPicked(NONE)}
      onWindow={openWindow}
      onClose={() => (isClosed ? reopen(selected) : close(selected))}
      onStar={() => star(selected)}
      onRead={(unread) => act(selected, { unread }, `Marked as ${unread ? "unread" : "read"}`)}
      onSpam={() => spam(selected, true)}
    />
  )
  const detailsAt = open && (
    <Details
      key={list.keyOf(open.id)}
      conversation={open}
      customer={customer}
      others={conversations.filter((one) => one.customer === open.customer && one.id !== open.id)}
      book={book}
      people={team}
      teams={teams}
      tags={tags}
      attributes={attributes}
      now={now}
      tab={onAsk ? tab : "details"}
      hasAssistant={!!onAsk}
      questions={asked[list.keyOf(open.id)] ?? NONE}
      folded={folded}
      onFold={(id) => setFolded((old) => ({ ...old, [id]: !old[id] }))}
      onTab={setTab}
      onHide={toggleDetails}
      onAssign={canEdit ? (to) => assign([open.id], to) : undefined}
      onTeam={canEdit ? (to) => moveTo([open.id], to) : undefined}
      onValues={canEdit ? (values, text) => act([open.id], values, text) : undefined}
      onCustomer={onUpdateCustomer && customer ? (values) => void changeCustomer(customer.id, values) : undefined}
      onOpen={(id) => show(id)}
      onAsk={(question) => void ask(open.id, question)}
      onUse={onSend ? (text) => pen.current?.insert({ text, kind: "reply", actions: NONE }) : undefined}
      onSendDraft={onSend ? (text) => void send(open.id, { ...EMPTY_DRAFT, text }, {}) : undefined}
      onNavigate={onNavigate}
    />
  )
  const waitsFor = open && replying?.[open.id] ? book.people.get(replying[open.id]) : undefined
  const conversation = open && (
    <section aria-label={`Conversation with ${customer?.name ?? "a customer"}`} className="flex h-full flex-col">
      <ConversationHeader
        conversation={open}
        name={customer?.name ?? "Unknown"}
        over={over}
        keys={keyOf}
        canEdit={canEdit}
        events={events}
        onBack={() => show(null)}
        onList={() => setListShown((on) => !on)}
        onDetails={toggleDetails}
        onRun={run}
        onLink={(kind, words) => act([open.id], { links: [...(open.links ?? []), { id: newId("link"), kind, title: words, status: "Submitted" }] }, "Ticket added")}
      />
      <Timeline key={list.keyOf(open.id)} conversation={open} customer={customer} book={book} now={now} events={events} onDeleteNote={onDeleteNote ? (partId) => void deleteNote(open.id, partId) : undefined} onNavigate={onNavigate} onSay={setSaid} />
      {waitsFor && <Replying name={waitsFor.name} id={waitsFor.id} />}
      {onSend ? (
        <Composer
          key={`pen:${list.keyOf(open.id)}`}
          ref={pen}
          channel={open.channel}
          name={customer?.name ?? "the customer"}
          people={team}
          macros={macros}
          book={book}
          nowWall={nowWall}
          mac={mac}
          startOpen={defaultOpen === "send-menu"}
          draft={drafts[list.keyOf(open.id)] ?? EMPTY_DRAFT}
          onDraft={(draft) => keepDraft(open.id, draft)}
          onAttach={onAttach}
          onLate={(file) => addLate(open.id, file)}
          onSend={(draft, then) => {
            keepDraft(open.id, undefined)
            void send(open.id, draft, then)
          }}
          onWindow={openWindow}
          onSay={(text) => say(text, { bad: true })}
        />
      ) : (
        <p className="border-t border-line px-6 py-4 text-ink-2">You can read this conversation, not answer it.</p>
      )}
    </section>
  )

  return (
    <TooltipProvider>
      <div
        ref={root}
        data-density="comfortable"
        data-linen-motion=""
        className={cn(look, "flex h-svh min-w-0 flex-col overflow-hidden bg-page text-[14px] leading-[18px] text-ink antialiased", className)}
      >
        <style>{MOTION}</style>
        {strip && <div className="flex h-12 shrink-0 items-center gap-4 overflow-hidden px-3 max-md:h-11">{strip}</div>}
        <div className={cn("flex min-h-0 flex-1 md:pe-2 md:pb-2", !strip && "md:pt-2")}>
          <Rail apps={apps} logo={logo} appName={appName} me={me} away={away} unread={counts.unread ?? 0} searching={page === "search"} settingsHref={settingsHref} onSearch={() => goPage("search")} onInbox={() => goPage("inbox")} onAway={onAwayChange ? (next) => void changeAway(next) : undefined} onShortcuts={() => openWindow("shortcuts")} onNavigate={onNavigate} />
          <div className="relative flex min-w-0 flex-1 gap-2">
            {navShown && <aside className={cn(panel, "w-[236px] shrink-0 bg-canvas max-lg:hidden")}>{nav}</aside>}
            <main className="relative flex min-w-0 flex-1 gap-2">
              <h1 className="sr-only">{title}</h1>
              {page === "dashboard" ? (
                <div className={cn(panel, "min-w-0 flex-1 bg-surface")}>
                  <Dashboard conversations={conversations} book={book} people={team} teams={teams} now={now} loading={loading} error={error} onRetry={onRetry} onGo={go} onOpen={(id) => { go("all", "any"); show(id) }} onMenu={() => setNavOver(true)} />
                </div>
              ) : over ? (
                <div className={cn(panel, "min-w-0 flex-1 bg-canvas", open && "max-md:hidden")}>
                  <TableView
                    title={title}
                    searching={page === "search"}
                    rows={rows}
                    book={book}
                    now={now}
                    openId={open?.id}
                    selected={selected}
                    bulk={bulk}
                    canPick={canEdit}
                    status={status}
                    counts={statuses}
                    sort={sort}
                    down={down}
                    query={query}
                    filters={filters}
                    tags={tags}
                    people={team}
                    teams={teams}
                    loading={loading}
                    error={error}
                    onRetry={onRetry}
                    onQuery={setQuery}
                    onFilters={setFilters}
                    onStatus={setStatus}
                    onSort={(next) => (next === sort ? setDown((on) => !on) : (setSort(next), setDown(true)))}
                    onOpen={openRow}
                    onPick={pickRow}
                    onMenu={() => setNavOver(true)}
                    onNav={() => run("nav")}
                    navKey={keyOf("nav")}
                    toggle={page === "inbox" && <LayoutToggle layout={layout} keys={keyOf("layout")} onChange={changeLayout} />}
                  />
                </div>
              ) : (
                <div className={cn(panel, "relative w-full shrink-0 bg-canvas md:w-[clamp(280px,24.4vw,400px)]", open && !auto && "max-md:hidden", page === "new" && "max-md:hidden", !listShown && "md:hidden")}>
                  <Queue
                    title={placeTitle}
                    rows={shown}
                    leaving={leaving}
                    book={book}
                    now={now}
                    openId={open?.id}
                    /* On a phone the first one is not open yet, so its row is not marked. */
                    auto={auto}
                    selected={selected}
                    bulk={bulk}
                    canEdit={canEdit}
                    status={status}
                    counts={statuses}
                    sort={sort}
                    down={down}
                    draftOf={(id) => drafts[list.keyOf(id)]}
                    replying={replying}
                    loading={loading}
                    error={error}
                    none={!conversations.length}
                    searchKey={keyOf("search")}
                    navKey={keyOf("nav")}
                    onRetry={onRetry}
                    onNav={() => run("nav")}
                    onSearch={() => goPage("search")}
                    onStatus={(next) => { setStatus(next); setOpenId(null); setAuto(true); setPicked(NONE) }}
                    onSort={setSort}
                    onDown={() => setDown((on) => !on)}
                    onOpen={openRow}
                    onPick={pickRow}
                    onClose={closeRow}
                    onMenu={menuRow}
                    toggle={<LayoutToggle layout={layout} keys={keyOf("layout")} onChange={changeLayout} />}
                  />
                </div>
              )}
              {page !== "dashboard" && !over && (
                <div className={cn(panel, "min-w-0 flex-1 bg-surface", (!open || auto) && page !== "new" && "max-md:hidden")}>
                  {page === "new" ? (
                    <NewConversation
                      me={mine}
                      customers={customerList.items}
                      now={now}
                      kept={unstarted[0]}
                      drafts={drafts}
                      onDone={(kept, conversation) => {
                        setUnstarted((old) => old.filter((one) => one !== kept))
                        if (conversation) void start(conversation)
                        else goPage("inbox")
                      }}
                    />
                  ) : loading ? (
                    <WaitingConversation />
                  ) : (
                    (conversation ?? <Nothing icon={<TwoBubbles />} title={error ? "Nothing to show" : conversations.length ? "No conversation open" : "Your answers go here"} text={conversations.length ? "Pick one from the list." : undefined} />)
                  )}
                </div>
              )}
              {over && open && page !== "dashboard" && (
                <div className={cn(panel, "z-10 min-w-0 bg-surface max-md:flex-1 md:absolute md:inset-y-0 md:end-0 md:w-[min(755px,100%)] md:animate-[linen-over_260ms_cubic-bezier(0.165,0.84,0.44,1)] md:shadow-(--elev-pop)")}>
                  {conversation}
                </div>
              )}
            </main>
            {wide !== false && !over && detailsShown && page === "inbox" && (open || loading) && (
              <aside aria-label="Details" className={cn(panel, "w-[clamp(300px,22.2vw,375px)] shrink-0 bg-surface max-xl:hidden")}>
                {loading ? <WaitingDetails /> : detailsAt}
              </aside>
            )}
            {detailsOver && detailsAt && (wide === false || over) && (
              <>
                <button type="button" aria-label="Hide the details" tabIndex={-1} onClick={() => setDetailsOver(false)} className="absolute inset-0 z-20 cursor-default rounded-2xl bg-overlay/40 max-md:hidden" />
                <aside aria-label="Details" className={cn(panel, "absolute inset-y-0 end-0 z-20 w-[min(360px,100%)] animate-[linen-over_260ms_cubic-bezier(0.165,0.84,0.44,1)] bg-surface shadow-(--elev-pop) max-md:w-full")}>
                  {detailsAt}
                </aside>
              </>
            )}
          </div>
        </div>
        <Sheet open={navOver} onOpenChange={setNavOver}>
          <SheetContent side="left" showCloseButton={false} data-density="comfortable" data-linen-motion="" className={cn(look, "w-[min(300px,calc(100%-3rem))] gap-0 border-0 bg-canvas p-0! text-[14px] leading-[18px] text-ink")}>
            <SheetTitle className="sr-only">Inboxes</SheetTitle>
            <SheetDescription className="sr-only">Pick an inbox, a team or a view.</SheetDescription>
            {nav}
            {apps.length > 0 && (
              <div className="flex gap-1 border-t border-line p-2 md:hidden">
                {apps.map((app) => (
                  <RailLink key={app.label} label={app.label} href={app.href} here={app.here} onNavigate={onNavigate}>
                    {app.icon}
                  </RailLink>
                ))}
              </div>
            )}
          </SheetContent>
        </Sheet>
        <Windows
          win={win}
          commands={commands}
          conversations={aimed}
          macros={macros}
          people={team}
          teams={teams}
          tags={[...new Set([...tags, ...conversations.flatMap((one) => one.tags ?? NONE)])]}
          views={savedViews}
          counts={counts}
          customer={customer}
          me={me}
          mac={mac}
          nowWall={nowWall}
          onOpen={openWindow}
          onClose={closeWindow}
          onClosed={() => {
            if (document.activeElement === document.body || !document.activeElement) cameFrom.current?.focus({ preventScroll: true })
          }}
          onMacro={takeMacro}
          onSnooze={(wall) => (win.kind === "send-snooze" ? pen.current?.send({ until: wall }) : snooze(targets, wall))}
          onAssign={(to) => assign(targets, to)}
          onTeam={(to) => moveTo(targets, to)}
          onTag={(tag) => toggleTag(targets, tag)}
          onGo={go}
          onPage={goPage}
        />
        {notice && <NoticeBar key={notice.id} notice={notice} keys={keySigns("mod+z", mac)} onClose={() => setNotice((old) => (old?.id === notice.id ? null : old))} />}
        <p role="status" className="sr-only">
          {said}
        </p>
      </div>
    </TooltipProvider>
  )
}

/* Small pieces. */

const panel = "overflow-hidden rounded-2xl shadow-(--panel) max-md:rounded-none max-md:shadow-none"
const popup = "border-line text-[14px] leading-[18px] text-ink [--fs-ui:14px]"
const menuBox = "rounded-xl p-1.5"
const field = "h-9 w-full rounded-lg border border-(--edge) bg-field px-2.5 text-[14px] text-ink focus-ring-inset placeholder:text-ink-3 max-md:h-11 max-md:text-[16px]"
const darkButton = "inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-brand px-3.5 font-semibold text-brand-ink transition-opacity duration-150 hover:opacity-85 focus-ring disabled:opacity-40 max-md:h-10 max-md:px-4"
const softButton = "inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-fill px-3.5 font-semibold text-ink transition-colors duration-150 hover:bg-hover focus-ring max-md:h-10 max-md:px-4"

function IconButton({
  label,
  icon: Icon,
  keys,
  size = 16,
  solid = false,
  tip = "bottom",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { label: string; icon: Sign; keys?: string; size?: number; solid?: boolean; tip?: "top" | "bottom" | "right" }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          {...props}
          className={cn("relative grid size-8 shrink-0 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-hover focus-ring disabled:opacity-40 aria-expanded:bg-hover max-md:size-10", className)}
        >
          <Icon size={size} variant={solid ? "solid" : "outline"} />
        </button>
      </TooltipTrigger>
      <TooltipContent side={tip} data-density="comfortable" className={cn(look, "max-md:hidden bg-brand text-brand-ink")}>
        {label}
        {keys && <Keys signs={keys.split(" ")} dark />}
      </TooltipContent>
    </Tooltip>
  )
}

/** The keys of something. A phone has none, so they show there only in the list of all keys. */
function Keys({ signs, dark = false, always = false }: { signs: string[]; dark?: boolean; always?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex shrink-0 gap-1", !always && "max-md:hidden")}>
      {signs.map((sign, n) => (
        <kbd key={n} className={cn("grid h-5 min-w-5 place-items-center rounded-[5px] border px-1 [font-family:inherit] text-[11.5px] leading-none font-medium", dark ? "border-current/30" : "border-line-strong bg-fill text-ink-2")}>
          {sign}
        </kbd>
      ))}
    </span>
  )
}

function Face({ id, name, sign, className }: { id: string; name: string; sign?: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[13px] leading-none font-semibold text-(--face-ink)", faceOf(id), className)}>
      {sign ?? initials(name).slice(0, 1)}
    </span>
  )
}

/** A word on a small rounded tile, with a cross when it can go. */
function Chip({ children, onRemove, label }: { children: React.ReactNode; onRemove?: () => void; label?: string }) {
  return (
    <span className="inline-flex h-6 max-w-full items-center gap-1 rounded-full bg-fill ps-2.5 pe-2.5 text-[13px] has-[button]:pe-0.5">
      <span className="truncate">{children}</span>
      {onRemove && (
        <button type="button" aria-label={`Remove ${label}`} onClick={onRemove} className="relative grid size-5 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-hover hover:text-ink focus-ring max-md:after:absolute max-md:after:-inset-2.5">
          <XIcon size={12} play="none" />
        </button>
      )}
    </span>
  )
}

/** Text for a pattern, where no sign means anything but itself. */
const plainly = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
/** The names of the people for a pattern, the longest first. */
const namesOf = (book: Book) => [...book.people.values()].map((one) => plainly(one.name)).sort((a, b) => b.length - a.length)

/** Words with the ones that were searched for marked. */
function Marked({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return text
  const parts = text.split(new RegExp(`(${words.map(plainly).join("|")})`, "gi"))
  return parts.map((part, n) =>
    n % 2 ? (
      <mark key={n} className="rounded-[3px] bg-(--found) text-ink">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

function Nothing({ icon, title, text, children }: { icon?: React.ReactNode; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1 px-8 pb-12 text-center">
      {icon && <span className="mb-3 text-ink-3">{icon}</span>}
      <p className="text-[16px] leading-6 font-medium text-ink-2">{title}</p>
      {text && <p className="max-w-[36ch] leading-5 text-ink-3">{text}</p>}
      {children && <div className="mt-4 flex gap-2">{children}</div>}
    </div>
  )
}

function Bone({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block h-3 animate-pulse rounded-full bg-ink/8 motion-reduce:animate-none", className)} />
}

/* The bar at the start: the other parts of the app, and you. */

function RailLink({ label, href, here, onNavigate, onClick, children, count }: { label: string; href?: string; here?: boolean; onNavigate?: (href: string) => void; onClick?: () => void; children: React.ReactNode; count?: number }) {
  const shape = cn(
    "relative grid size-8 place-items-center rounded-lg text-ink transition-colors duration-150 focus-ring max-md:size-10 [&_svg]:size-4",
    here ? "bg-(--on) shadow-(--lift)" : "hover:bg-ink/6"
  )
  const inside = (
    <>
      {children}
      {!!count && (
        <span aria-hidden="true" className="absolute -end-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-(--orange-ink) px-1 text-[10.5px] leading-none font-semibold text-page tabular-nums">
          {count}
        </span>
      )}
    </>
  )
  const said = count ? `${label}, ${count} unread` : label
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {href && isLink(href) ? (
          <a href={href} aria-label={said} aria-current={here ? "page" : undefined} onClick={(event) => followLink(event, href, onNavigate)} className={shape}>
            {inside}
          </a>
        ) : (
          <button type="button" aria-label={said} aria-current={here ? "page" : undefined} onClick={onClick} className={shape}>
            {inside}
          </button>
        )}
      </TooltipTrigger>
      <TooltipContent side="right" data-density="comfortable" className={cn(look, "max-md:hidden bg-brand text-brand-ink")}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function Rail({
  apps,
  logo,
  appName,
  me,
  away,
  unread,
  searching,
  settingsHref,
  onSearch,
  onInbox,
  onAway,
  onShortcuts,
  onNavigate,
}: {
  apps: NonNullable<LinenSupportScreenProps["apps"]>
  logo?: React.ReactNode
  appName: string
  me?: SupportPerson
  away: boolean
  unread: number
  searching: boolean
  settingsHref?: string
  onSearch: () => void
  onInbox: () => void
  onAway?: (away: boolean) => void
  onShortcuts: () => void
  onNavigate?: (href: string) => void
}) {
  return (
    <nav aria-label={appName} className="flex w-11 shrink-0 flex-col items-center pt-0 pb-[1px] max-md:hidden">
      <span role="img" aria-label={appName} className="mb-1 grid size-8 place-items-center [&_svg]:size-5">
        {logo ?? <InboxIcon variant="solid" play="none" />}
      </span>
      <div className="flex flex-col gap-1">
        {apps.some((app) => app.here) ? null : (
          <RailLink label="Inbox" here count={unread} onClick={onInbox}>
            <InboxIcon variant="solid" />
          </RailLink>
        )}
        {apps.map((app) => (
          <RailLink key={app.label} label={app.label} href={app.here ? undefined : app.href} here={app.here} count={app.here ? unread : 0} onClick={app.here ? onInbox : undefined} onNavigate={onNavigate}>
            {app.icon}
          </RailLink>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <RailLink label="Search" here={searching} onClick={onSearch}>
          <SearchIcon />
        </RailLink>
        {settingsHref && (
          <RailLink label="Settings" href={settingsHref} onNavigate={onNavigate}>
            <SettingsIcon variant="solid" />
          </RailLink>
        )}
        {me && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`${me.name}, ${away ? "away" : "here"}`} className="relative grid size-8 place-items-center rounded-full focus-ring">
              <Face id={me.id} name={me.name} className="size-[22px] text-[12px]" />
              <Presence away={away} className="absolute end-1 bottom-1" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-64")}>
              <DropdownMenuLabel className="flex items-center gap-2.5 px-2 py-2 text-ink">
                <Face id={me.id} name={me.name} className="size-8 text-[15px]" />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] leading-5 font-semibold">{me.name}</span>
                  {me.email && <span className="block truncate text-[13px] font-normal text-ink-2">{me.email}</span>}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {onAway && (
                <DropdownMenuCheckboxItem checked={away} onCheckedChange={(next) => onAway(next === true)}>
                  <MoonIcon play="none" /> Away
                </DropdownMenuCheckboxItem>
              )}
              <DropdownMenuItem onSelect={onShortcuts}>
                <CircleHelpIcon play="none" /> Keyboard shortcuts
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </nav>
  )
}

const Presence = ({ away, className }: { away?: boolean; className?: string }) => (
  <span aria-hidden="true" className={cn("size-2 rounded-full border-[1.5px] border-page box-content", away ? "bg-(--gold)" : "bg-(--live)", className)} />
)

/* The inboxes. */

function NavRow({ icon, name, count, on, child, onClick }: { icon: React.ReactNode; name: string; count?: number; on: boolean; child?: boolean; onClick: () => void }) {
  return (
    <li className="py-0.5">
      <button
        type="button"
        aria-current={on ? "page" : undefined}
        onClick={onClick}
        className={cn(
          "flex h-8 items-center gap-2 rounded-lg text-start transition-[background-color,box-shadow] duration-150 focus-ring max-md:h-10 [&_svg]:shrink-0",
          child ? "mx-[17px] w-[calc(100%-34px)] ps-3 pe-2.5" : "mx-3 w-[calc(100%-24px)] ps-[13px] pe-[13px]",
          on ? "bg-(--on) shadow-(--lift)" : "hover:bg-ink/5"
        )}
      >
        <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
          {icon}
        </span>
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">{name}</span>
        {count !== undefined && <span className="text-[13.5px] text-ink-2 tabular-nums">{count}</span>}
      </button>
    </li>
  )
}

function NavGroup({ id, name, folded, onFold, add, children }: { id: string; name: string; folded: boolean; onFold: (id: string) => void; add?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-label={name} className={cn(!folded && "pb-2")}>
      <div className="flex h-11 items-center ps-6 pe-[18px]">
        <h2 className="flex min-w-0 flex-1">
          <button type="button" aria-expanded={!folded} onClick={() => onFold(id)} className="flex h-8 flex-1 items-center rounded-lg text-start text-[13px] font-semibold focus-ring">
            <span className="min-w-0 flex-1 truncate">{name}</span>
          </button>
        </h2>
        {add}
        <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => onFold(id)} className="ms-1 grid size-8 place-items-center rounded-full">
          <ChevronRightIcon size={14} play="none" className={cn("transition-transform duration-200 rtl:-scale-x-100", !folded && "rotate-90 rtl:rotate-90")} />
        </button>
      </div>
      {!folded && <ul className="animate-[linen-in_180ms_ease-out]">{children}</ul>}
    </section>
  )
}

const plusCircle = "grid size-6 place-items-center rounded-full bg-(--on) shadow-(--lift) transition-colors duration-150 hover:bg-hover focus-ring max-md:size-10"

function Inboxes({
  me,
  people,
  teams,
  views,
  counts,
  page,
  place,
  folded,
  tags,
  searchKey,
  newKey,
  onFold,
  onGo,
  onPage,
  onNew,
  onAddView,
}: {
  me?: SupportPerson
  people: SupportPerson[]
  teams: SupportTeam[]
  views: SupportView[]
  counts: Record<string, number>
  page: LinenSupportPage
  place: SupportPlace
  folded: Record<string, boolean>
  tags: string[]
  searchKey: string
  newKey: string
  onFold: (id: string) => void
  onGo: (place: SupportPlace) => void
  onPage: (page: LinenSupportPage) => void
  onNew?: () => void
  onAddView?: (view: SupportView) => void
}) {
  const [hidden, setHidden] = React.useState<string[]>(NONE)
  const at = (id: string) => (page === "inbox" || page === "new") && place === id
  const row = (id: SupportPlace, name: string, icon: React.ReactNode, child = false) => <NavRow key={id} icon={icon} name={name} count={counts[id]} on={at(id)} child={child} onClick={() => onGo(id)} />
  const groups = [
    { id: "nav:agent", name: "First answers" },
    { id: "nav:teams", name: "Team inboxes" },
    { id: "nav:people", name: "Teammates" },
    { id: "nav:views", name: "Views" },
  ]
  const isHidden = (id: string) => hidden.includes(id)
  return (
    <nav aria-label="Inboxes" className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex h-[66px] shrink-0 items-center justify-between ps-6 pe-3 pb-0.5">
        <p className="text-[20px] leading-7 font-semibold tracking-[-0.022em]">Inbox</p>
        {onNew && <IconButton label="New conversation" keys={newKey} icon={PlusIcon} onClick={onNew} />}
      </div>
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pb-3 [scrollbar-width:none]">
        <ul className="mb-2">
          <li className="py-0.5">
            <button type="button" aria-current={page === "search" ? "page" : undefined} aria-keyshortcuts={searchKey} onClick={() => onPage("search")} className={cn("mx-3 flex h-8 w-[calc(100%-24px)] items-center gap-2 rounded-lg px-[13px] text-start text-[13px] font-semibold focus-ring max-md:h-10", page === "search" ? "bg-(--on) shadow-(--lift)" : "hover:bg-ink/5")}>
              <SearchIcon /> Search
            </button>
          </li>
        </ul>
        <ul className="pb-2">
          {me && row("mine", "Your inbox", <Face id={me.id} name={me.name} className="size-4 text-[10px]" />)}
          {row("mentions", "Mentions", <AtSignIcon />)}
          {row("created", "Started by you", <PencilIcon variant="solid" />)}
          {row("all", "All", <UsersIcon variant="solid" />)}
          {row("unassigned", "Unassigned", <NobodySign />)}
          {row("spam", "Spam", <CircleAlertIcon variant="solid" />)}
          <NavRow icon={<BarChartIcon variant="solid" />} name="Dashboard" on={page === "dashboard"} onClick={() => onPage("dashboard")} />
        </ul>
        {!isHidden("nav:agent") && (
          <NavGroup id="nav:agent" name="First answers" folded={!!folded["nav:agent"]} onFold={onFold}>
            {AGENT.map(({ id, name, icon: Icon }) => (
              <NavRow key={id} icon={<Icon variant="solid" />} name={name} on={at(`agent:${id}`)} child onClick={() => onGo(`agent:${id}`)} />
            ))}
          </NavGroup>
        )}
        {teams.length > 0 && !isHidden("nav:teams") && (
          <NavGroup id="nav:teams" name="Team inboxes" folded={!!folded["nav:teams"]} onFold={onFold}>
            {teams.map((team) => row(`team:${team.id}`, team.name, <span className="text-[14px] leading-none">{team.sign ?? initials(team.name).slice(0, 1)}</span>, true))}
          </NavGroup>
        )}
        {people.length > 0 && !isHidden("nav:people") && (
          <NavGroup id="nav:people" name="Teammates" folded={!!folded["nav:people"]} onFold={onFold}>
            {people.map((one) => row(`person:${one.id}`, one.name, <Face id={one.id} name={one.name} className="size-4 text-[10px]" />, true))}
          </NavGroup>
        )}
        {(views.length > 0 || onAddView) && !isHidden("nav:views") && (
          <NavGroup id="nav:views" name="Views" folded={!!folded["nav:views"]} onFold={onFold} add={onAddView && <AddView teams={teams} tags={tags} onAdd={onAddView} />}>
            {views.map((view) => row(`view:${view.id}`, view.name, <span className="text-[14px] leading-none">{view.sign ?? initials(view.name).slice(0, 1)}</span>, true))}
          </NavGroup>
        )}
      </div>
      <div className="flex h-10 shrink-0 items-center border-t border-line px-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-7 items-center gap-1.5 rounded-lg px-2 text-[13px] font-semibold hover:bg-ink/5 focus-ring aria-expanded:bg-ink/5">
            <ListIcon play="none" /> Manage
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" data-density="comfortable" className={cn(look, popup, menuBox, "w-56")}>
            <DropdownMenuLabel>Show in this list</DropdownMenuLabel>
            {groups.map((group) => (
              <DropdownMenuCheckboxItem
                key={group.id}
                checked={!isHidden(group.id)}
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={(on) => setHidden((old) => (on ? old.filter((id) => id !== group.id) : [...old, group.id]))}
              >
                {group.name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}

/** A view is a name and what a conversation has to have. */
function AddView({ teams, tags, onAdd }: { teams: SupportTeam[]; tags: string[]; onAdd: (view: SupportView) => void }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.stopPropagation()
    const data = new FormData(event.currentTarget)
    const text = (name: string) => String(data.get(name) ?? "").trim()
    if (!text("name")) return
    setOpen(false)
    onAdd({
      id: newId("view"),
      name: text("name"),
      ...(text("channel") && { channel: text("channel") as SupportChannel }),
      ...(text("team") && { team: text("team") }),
      ...(text("tag") && { tag: text("tag") }),
      ...(data.get("priority") && { priority: true }),
    })
  }
  const choice = (name: string, label: string, any: string, options: { value: string; label: string }[]) => (
    <label className="grid gap-1.5" htmlFor={`${id}-${name}`}>
      <span className="text-[13px] font-medium text-ink-2">{label}</span>
      <select id={`${id}-${name}`} name={name} className={cn(field, "appearance-auto")} defaultValue="">
        <option value="">{any}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label="New view" className={plusCircle}>
        <PlusIcon size={14} />
      </PopoverTrigger>
      <PopoverContent aria-label="New view" align="start" side="right" data-density="comfortable" className={cn(look, popup, "w-[300px]")}>
        <form onSubmit={submit} className="grid gap-3.5">
          <p className="text-[16px] leading-5 font-semibold">New view</p>
          <label className="grid gap-1.5" htmlFor={`${id}-name`}>
            <span className="text-[13px] font-medium text-ink-2">Name</span>
            <input id={`${id}-name`} name="name" required autoComplete="off" className={field} />
          </label>
          {choice("channel", "Came in by", "Any way", Object.entries(CHANNELS).map(([value, { name }]) => ({ value, label: name })))}
          {choice("team", "Team inbox", "Any team", teams.map((team) => ({ value: team.id, label: team.name })))}
          {choice("tag", "Tag", "Any tag", tags.map((tag) => ({ value: tag, label: tag })))}
          <label className="flex items-center gap-2">
            <input type="checkbox" name="priority" className="size-4 accent-(--brand)" /> Only priorities
          </label>
          <button type="submit" className={cn(darkButton, "justify-self-end")}>
            Add view
          </button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

/* The list of conversations. */

const pill = "inline-flex h-6 items-center gap-1.5 rounded-full border border-line bg-(--on) px-2 text-[13.5px] whitespace-nowrap transition-colors duration-150 hover:bg-hover focus-ring aria-expanded:bg-hover max-md:h-10 max-md:px-3.5"
const Caret = () => (
  <svg viewBox="0 0 10 6" className="h-[5.5px] w-[10px] shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M1.1.2h7.8c.7 0 1 .8.5 1.3L5.6 5.6a.9.9 0 0 1-1.2 0L.6 1.5C.1 1 .4.2 1.1.2Z" />
  </svg>
)

function StatusMenu({ status, counts, onStatus }: { status: Shown; counts?: Record<Shown, number>; onStatus: (status: Shown) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={pill}>
        {counts ? `${counts[status]} ${STATUS[status]}` : STATUS[status]} <Caret />
      </DropdownMenuTrigger>
      <DropdownMenuContent data-density="comfortable" className={cn(look, popup, menuBox, "w-52")}>
        {(Object.keys(STATUS) as Shown[]).map((id) => (
          <DropdownMenuCheckboxItem key={id} checked={id === status} onSelect={() => onStatus(id)} className={cn("h-9", id === status && "font-medium text-(--orange-ink)")}>
            <span className="flex-1">{STATUS[id]}</span>
            <span className="text-ink-2 tabular-nums">{counts?.[id]}</span>
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function SortMenu({ sort, down, onSort, onDown }: { sort: Sort; down: boolean; onSort: (sort: Sort) => void; onDown: () => void }) {
  return (
    <span className="ms-auto flex items-center gap-[3px]">
      <DropdownMenu>
        <DropdownMenuTrigger aria-label={`Sort by ${SORTS[sort].toLowerCase()}`} className={pill}>
          {SORTS[sort]} <Caret />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-52")}>
          {(Object.keys(SORTS) as Sort[]).map((id) => (
            <DropdownMenuCheckboxItem key={id} checked={id === sort} onSelect={() => onSort(id)} className={cn("h-9", id === sort && "font-medium text-(--orange-ink)")}>
              {SORTS[id]}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <IconButton label={down ? "First at the top. Turn around" : "Last at the top. Turn around"} icon={down ? SortDownSign : SortUpSign} size={14} onClick={onDown} className="size-6 border border-line bg-(--on) max-md:size-10" />
    </span>
  )
}

function LayoutToggle({ layout, keys, onChange }: { layout: "list" | "table"; keys: string; onChange: (layout: "list" | "table") => void }) {
  const one = (id: "list" | "table", label: string, icon: Sign) => (
    <IconButton label={label} keys={keys} tip="top" icon={icon} aria-pressed={layout === id} onClick={() => onChange(id)} className={cn("h-8 w-[42px] max-md:h-8 max-md:w-11", layout === id && "bg-fill hover:bg-fill")} />
  )
  return (
    <div role="group" aria-label="Layout" className="flex rounded-full bg-(--on) p-1 shadow-[0_0_0_1px_rgb(20_20_10/0.05),0_4px_14px_rgb(20_20_10/0.14)]">
      {one("list", "List", ListSign)}
      {one("table", "Table", TableSign)}
    </div>
  )
}

function Queue({
  title,
  rows,
  leaving,
  book,
  now,
  openId,
  auto,
  selected,
  bulk,
  canEdit,
  status,
  counts,
  sort,
  down,
  draftOf,
  replying,
  loading,
  error,
  none,
  searchKey,
  navKey,
  onRetry,
  onNav,
  onSearch,
  onStatus,
  onSort,
  onDown,
  onOpen,
  onPick,
  onClose,
  onMenu,
  toggle,
}: {
  title: string
  rows: SupportConversation[]
  leaving: { conversation: SupportConversation; index: number }[]
  book: Book
  now: number
  openId?: string
  auto: boolean
  selected: string[]
  bulk: React.ReactNode
  canEdit: boolean
  status: Shown
  counts?: Record<Shown, number>
  sort: Sort
  down: boolean
  draftOf: (id: string) => Draft | undefined
  replying?: Record<string, string>
  loading: boolean
  error?: string
  none: boolean
  searchKey: string
  navKey: string
  onRetry?: () => void
  onNav: () => void
  onSearch: () => void
  onStatus: (status: Shown) => void
  onSort: (sort: Sort) => void
  onDown: () => void
  onOpen: (id: string) => void
  onPick: (id: string, range: boolean) => void
  onClose: (id: string) => void
  onMenu: (id: string, what: string) => void
  toggle: React.ReactNode
}) {
  /* A conversation that is done stays where it was until it has left. */
  const drawn = rows.map((conversation) => ({ conversation, gone: false }))
  for (const { conversation, index } of leaving) if (!rows.some((one) => one.id === conversation.id)) drawn.splice(Math.min(index, drawn.length), 0, { conversation, gone: true })
  return (
    <section aria-label={title} className="flex h-full flex-col">
      {bulk || (
        <header className="flex h-16 shrink-0 items-center gap-1 border-b border-line-soft ps-4 pe-4 max-md:h-14">
          <IconButton label="Inboxes" keys={navKey} icon={PanelSign} onClick={onNav} className="max-md:hidden" />
          <IconButton label="Inboxes" icon={MenuIcon} onClick={onNav} className="-ms-1 md:hidden" />
          <h2 className="ms-1 min-w-0 flex-1 truncate text-[20px] leading-7 font-semibold tracking-[-0.022em]">{title}</h2>
          <IconButton label="Search" keys={searchKey} icon={SearchIcon} onClick={onSearch} />
        </header>
      )}
      <div className="flex h-[41px] shrink-0 items-start ps-4 pe-4 pt-2 max-md:h-14 max-md:items-center max-md:pt-0">
        <StatusMenu status={status} counts={counts} onStatus={onStatus} />
        <SortMenu sort={sort} down={down} onSort={onSort} onDown={onDown} />
      </div>
      {loading ? (
        <ul aria-busy="true" aria-label="Loading" className="px-[11px]">
          {Array.from({ length: 9 }, (_, n) => (
            <li key={n} className="flex h-[65px] gap-2 ps-[13px] pt-4 pe-3">
              <Bone className="size-6 shrink-0" />
              <span className="grid flex-1 content-start gap-2.5 pt-1">
                <Bone className={["w-2/5", "w-1/3", "w-1/2"][n % 3]} />
                <Bone className={["w-4/5", "w-11/12", "w-3/5"][n % 3]} />
              </span>
            </li>
          ))}
        </ul>
      ) : error ? (
        <Failed error={error} onRetry={onRetry} />
      ) : !drawn.length ? (
        none ? (
          <Nothing icon={<InboxIcon size={36} strokeWidth={0.7} play="none" />} title="Nobody has written yet" text="A conversation shows up here as soon as somebody writes to you." />
        ) : (
          <Nothing icon={<CheckCheckIcon size={36} strokeWidth={0.7} play="none" />} title="Nothing here" text={status === "open" ? "Every conversation in this inbox has an answer." : `No conversation in this inbox is ${status}.`}>
            {status !== "any" && !!counts?.any && (
              <button type="button" className={softButton} onClick={() => onStatus("any")}>
                Show any status
              </button>
            )}
          </Nothing>
        )
      ) : (
        /* The list says that something is ticked, and the rows follow with CSS, so the first tick does not draw them all. */
        <ul data-picking={selected.length > 0 || undefined} className="group/list min-h-0 flex-1 overflow-y-auto px-[11px] pb-20 [scrollbar-width:none]">
          {drawn.map(({ conversation, gone }) => (
            <Row
              key={conversation.id}
              conversation={conversation}
              book={book}
              now={now}
              /* Only the row itself knows if it is on, so a move draws two rows and not all of them. */
              on={!gone && conversation.id === openId}
              auto={auto && conversation.id === openId}
              gone={gone}
              picked={selected.includes(conversation.id)}
              canEdit={canEdit}
              draft={draftOf(conversation.id)}
              replying={replying?.[conversation.id]}
              onOpen={onOpen}
              onPick={onPick}
              onClose={onClose}
              onMenu={onMenu}
            />
          ))}
        </ul>
      )}
      <div className="absolute start-[13px] bottom-[13px] max-md:hidden">{toggle}</div>
    </section>
  )
}

function Failed({ error, onRetry }: { error: string; onRetry?: () => void }) {
  return (
    <Nothing icon={<TriangleAlertIcon size={34} strokeWidth={0.7} play="none" />} title="The conversations did not load" text={error}>
      {onRetry && (
        <button type="button" className={softButton} onClick={onRetry}>
          Try again
        </button>
      )}
    </Nothing>
  )
}

type RowProps = {
  conversation: SupportConversation
  book: Book
  now: number
  on: boolean
  auto: boolean
  gone: boolean
  picked: boolean
  canEdit: boolean
  draft?: Draft
  replying?: string
  onOpen: (id: string) => void
  onPick: (id: string, range: boolean) => void
  onClose: (id: string) => void
  onMenu: (id: string, what: string) => void
}

const Row = React.memo(function Row({ conversation, book, now, on, auto, gone, picked, canEdit, draft, replying, onOpen, onPick, onClose, onMenu }: RowProps) {
  const { id, unread, subject } = conversation
  const customer = book.customers.get(conversation.customer)
  const name = customer?.name ?? "Unknown"
  const last = lastWords(conversation)
  const typing = replying ? book.people.get(replying)?.name : undefined
  const words = typing ? `${typing.split(" ")[0]} is writing an answer` : draft ? draft.text || "A file" : plain(last?.text ?? "")
  const time = conversation.status === "snoozed" && conversation.snoozedUntil ? aheadText(toWall(Date.parse(conversation.snoozedUntil), book.zone), toWall(now, book.zone)) : shortAgo(activityOf(conversation), now)
  const due = dueOf(conversation, now)
  const lead = typing ? <Dots /> : draft ? <span className="font-medium text-danger-ink">Draft</span> : last?.kind === "note" ? <span className="h-3.5 w-[3px] shrink-0 rounded-full bg-(--note-line)" /> : last?.kind === "reply" ? <ReplyIcon size={13} play="none" className="shrink-0 text-ink-3" /> : null
  return (
    <li
      data-row={id}
      aria-hidden={gone || undefined}
      className={cn("group/row relative mt-px [contain-intrinsic-size:auto_64px] first:mt-0", subject ? "h-[86px]" : "h-16", gone && "pointer-events-none animate-[linen-gone_260ms_ease-in_forwards] overflow-hidden")}
    >
      <button
        type="button"
        aria-current={on && !auto ? "true" : undefined}
        aria-label={`${name}${unread ? ", unread" : ""}${conversation.priority ? ", priority" : ""}, ${time}${due ? `, ${due.late ? "late by" : "due in"} ${due.text}` : ""}. ${subject ? `${subject}. ` : ""}${words}`}
        onClick={(event) => (event.metaKey || event.ctrlKey || event.shiftKey ? canEdit && onPick(id, event.shiftKey) : onOpen(id))}
        className={cn(
          "absolute inset-0 rounded-xl transition-[background-color,box-shadow] duration-150 focus-ring-inset",
          picked ? "bg-ink/7" : on ? cn("bg-(--on) shadow-(--lift)", auto && "max-md:bg-transparent max-md:shadow-none") : "hover:bg-ink/4"
        )}
      />
      <span aria-hidden="true" className="pointer-events-none relative flex h-full gap-2 ps-[13px] pe-[13px] pt-3">
        <span className={cn("transition-opacity duration-100 group-data-picking/list:opacity-0", canEdit && "md:group-hover/row:opacity-0")}>
          <Face id={conversation.customer} name={name} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex h-4 items-center gap-2">
            <span className={cn("min-w-0 truncate", unread ? "font-semibold text-ink" : "text-ink-2")}>
              {name}
              {customer?.company && <span className={cn(unread && "font-normal text-ink-2")}> · {customer.company}</span>}
            </span>
            <span className={cn("ms-auto flex shrink-0 items-center gap-1.5 text-[13px] text-ink-2 tabular-nums", canEdit && "md:group-hover/row:ps-[58px]")}>
              {conversation.priority && <StarIcon size={13} variant="solid" play="none" className={cn("text-(--gold)", canEdit && "md:group-hover/row:hidden")} />}
              {conversation.status === "snoozed" && <MoonIcon size={12} variant="solid" play="none" />}
              {time}
            </span>
          </span>
          {subject && <span className={cn("mt-1.5 block truncate text-[13px]", unread ? "text-ink" : "text-ink-2")}>{subject}</span>}
          <span className={cn("mt-[7px] flex items-center gap-1.5 text-[13px]", subject && "mt-1", unread ? "text-ink" : "text-ink-2")}>
            {lead}
            <span className={cn("min-w-0 flex-1 truncate", subject && "text-ink-2", typing && "text-ink-2")}>{words}</span>
            {due && <Due due={due} />}
          </span>
        </span>
      </span>
      {canEdit && (
        <>
          <Tick picked={picked} label={`Tick ${name}`} onPick={(range) => onPick(id, range)} className="absolute start-[13px] top-3 opacity-0 group-hover/row:opacity-100 group-data-picking/list:opacity-100 focus-visible:opacity-100 max-md:hidden max-md:group-data-picking/list:grid" />
          <span className="absolute end-[44px] top-[5px] flex opacity-0 group-hover/row:opacity-100 focus-within:opacity-100 has-[[aria-expanded=true]]:opacity-100 max-md:hidden">
            <IconButton label={conversation.status === "closed" ? "Open again" : "Close"} icon={conversation.status === "closed" ? InboxIcon : CloseSign} size={15} onClick={() => onClose(id)} className="size-7" />
            <DropdownMenu>
              <DropdownMenuTrigger aria-label={`More for ${name}`} className="grid size-7 place-items-center rounded-full hover:bg-hover focus-ring aria-expanded:bg-hover">
                <MoreIcon size={15} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-52")}>
                <DropdownMenuItem onSelect={() => onMenu(id, "mine")}>
                  <UserIcon play="none" /> Give it to me
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onMenu(id, "assign")}>
                  <UserPlusIcon play="none" /> Assign
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onMenu(id, "snooze")}>
                  <MoonIcon play="none" /> Snooze
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onMenu(id, "tag")}>
                  <TagIcon play="none" /> Tag
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onMenu(id, "priority")}>
                  <StarIcon play="none" /> {conversation.priority ? "Take the priority off" : "Priority"}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onMenu(id, "unread")}>
                  <MailIcon play="none" /> Mark as {unread ? "read" : "unread"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => onMenu(id, "spam")}>
                  <TriangleAlertIcon play="none" /> {conversation.spam ? "Not spam" : "Move to spam"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </span>
        </>
      )}
    </li>
  )
})

/** A round box where the face was. */
function Tick({ picked, label, onPick, className }: { picked: boolean; label: string; onPick: (range: boolean) => void; className?: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={picked}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onPick(event.shiftKey)
      }}
      className={cn("grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-150 focus-ring max-md:after:absolute max-md:after:-inset-2.5", picked ? "border-brand bg-brand text-brand-ink" : "border-(--edge) bg-surface text-transparent hover:bg-hover", className)}
    >
      <CheckIcon size={14} play="none" strokeWidth={1.4} />
    </button>
  )
}

const Dots = () => (
  <span aria-hidden="true" className="flex shrink-0 gap-[3px]">
    {[0, 1, 2].map((n) => (
      <span key={n} className="size-1 animate-[linen-dot_1.2s_ease-in-out_infinite] rounded-full bg-ink-2" style={{ animationDelay: `${n * 160}ms` }} />
    ))}
  </span>
)

/** How long there is until the next answer is due. */
function Due({ due }: { due: { text: string; late: boolean; soon: boolean } }) {
  return (
    <span className={cn("inline-flex h-[18px] shrink-0 items-center gap-1 rounded-full px-1.5 text-[12px] leading-none font-medium tabular-nums", due.late ? "bg-(--late) text-danger-ink" : due.soon ? "bg-(--soon) text-(--soon-ink)" : "bg-fill text-ink-2")}>
      <ClockIcon size={11} play="none" />
      {due.late ? `-${due.text}` : due.text}
    </span>
  )
}

function BulkBar({
  count,
  total,
  closed,
  onAll,
  onClear,
  onWindow,
  onClose,
  onStar,
  onRead,
  onSpam,
}: {
  count: number
  total: number
  closed: boolean
  onAll: () => void
  onClear: () => void
  onWindow: (kind: WindowKind) => void
  onClose: () => void
  onStar: () => void
  onRead: (unread: boolean) => void
  onSpam: () => void
}) {
  return (
    <div role="toolbar" aria-label="For the ticked conversations" className="flex h-16 shrink-0 animate-[linen-in_160ms_ease-out] items-center gap-1 border-b border-line-soft ps-4 pe-4 max-md:h-14">
      <IconButton label="Untick all" icon={XIcon} onClick={onClear} />
      <p className="min-w-0 flex-1 truncate font-semibold tabular-nums">
        {count} of {total}
        <button type="button" onClick={onAll} className="ms-2 rounded-sm font-normal text-link underline-offset-2 hover:underline focus-ring">
          {count === total ? "None" : "All"}
        </button>
      </p>
      <IconButton label="Assign" icon={UserPlusIcon} onClick={() => onWindow("assign")} />
      <IconButton label="Snooze" icon={MoonIcon} onClick={() => onWindow("snooze")} />
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More" className="grid size-8 place-items-center rounded-full hover:bg-hover focus-ring aria-expanded:bg-hover max-md:size-10">
          <MoreIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-52")}>
          <DropdownMenuItem onSelect={() => onWindow("team")}>
            <UsersIcon play="none" /> Move to a team
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onWindow("tag")}>
            <TagIcon play="none" /> Tag
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onStar}>
            <StarIcon play="none" /> Priority
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onRead(false)}>
            <CheckCheckIcon play="none" /> Mark as read
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onRead(true)}>
            <MailIcon play="none" /> Mark as unread
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={onSpam}>
            <TriangleAlertIcon play="none" /> Move to spam
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <button type="button" onClick={onClose} className={cn(darkButton, "ms-1")}>
        {closed ? "Open again" : "Close"}
      </button>
    </div>
  )
}

/* The table, which the search uses too. */

type Filters = { status?: string; assignee?: string; team?: string; tag?: string; company?: string; channel?: string }

const GRID = "grid items-center gap-x-3 max-md:grid-cols-[24px_minmax(0,1fr)_auto]"
const COLUMNS = "md:grid-cols-[24px_170px_128px_minmax(220px,1.1fr)_minmax(180px,1fr)_120px_72px_96px_104px_84px]"
/** While searching, the words that match get the most room. */
const FOUND = "md:grid-cols-[24px_170px_minmax(320px,1.6fr)_128px_minmax(190px,1fr)_120px_72px_96px_104px_84px]"

function TableView({
  title,
  searching,
  rows,
  book,
  now,
  openId,
  selected,
  bulk,
  canPick,
  status,
  counts,
  sort,
  down,
  query,
  filters,
  tags,
  people,
  teams,
  loading,
  error,
  onRetry,
  onQuery,
  onFilters,
  onStatus,
  onSort,
  onOpen,
  onPick,
  onMenu,
  onNav,
  navKey,
  toggle,
}: {
  title: string
  searching: boolean
  rows: SupportConversation[]
  book: Book
  now: number
  openId?: string
  selected: string[]
  bulk: React.ReactNode
  canPick: boolean
  status: Shown
  counts?: Record<Shown, number>
  sort: Sort
  down: boolean
  query: string
  filters: Filters
  tags: string[]
  people: SupportPerson[]
  teams: SupportTeam[]
  loading: boolean
  error?: string
  onRetry?: () => void
  onQuery: (query: string) => void
  onFilters: (filters: Filters) => void
  onStatus: (status: Shown) => void
  onSort: (sort: Sort) => void
  onOpen: (id: string) => void
  onPick: (id: string, range: boolean) => void
  onMenu: () => void
  onNav: () => void
  navKey: string
  toggle: React.ReactNode
}) {
  const words = React.useMemo(() => (searching ? wordsOf(query) : NONE), [searching, query])
  const any = Object.values(filters).some(Boolean)
  const companies = React.useMemo(() => [...new Set([...book.customers.values()].flatMap((one) => one.company ?? NONE))].sort(), [book])
  const head = (label: string, by?: Sort) => (
    <span role="columnheader" aria-sort={by && by === sort && !searching ? (down ? "descending" : "ascending") : undefined} className="truncate max-md:hidden">
      {by && !searching ? (
        <button type="button" onClick={() => onSort(by)} className={cn("inline-flex items-center gap-1 rounded-sm focus-ring hover:text-ink", by === sort && "font-medium text-(--orange-ink)")}>
          {label}
          {by === sort && (down ? <ArrowDownIcon size={12} play="none" /> : <ArrowUpIcon size={12} play="none" />)}
        </button>
      ) : (
        label
      )}
    </span>
  )
  const columns = cn(GRID, searching ? FOUND : COLUMNS)
  const chip = (key: keyof Filters, label: string, Icon: Sign, options: { value: string; label: string }[]) =>
    options.length > 0 && (
      <DropdownMenu key={key}>
        <DropdownMenuTrigger className={cn(pill, "h-8 border-transparent bg-transparent px-2.5 text-[14px] font-semibold", filters[key] && "bg-brand text-brand-ink hover:bg-brand aria-expanded:bg-brand")}>
          <Icon size={15} variant="solid" play="none" />
          {filters[key] ? (options.find((option) => option.value === filters[key])?.label ?? label) : label}
        </DropdownMenuTrigger>
        <DropdownMenuContent data-density="comfortable" className={cn(look, popup, menuBox, "max-h-80 w-56")}>
          <DropdownMenuCheckboxItem checked={!filters[key]} onSelect={() => onFilters({ ...filters, [key]: undefined })}>
            Any
          </DropdownMenuCheckboxItem>
          {options.map((option) => (
            <DropdownMenuCheckboxItem key={option.value} checked={filters[key] === option.value} onSelect={() => onFilters({ ...filters, [key]: option.value })}>
              {option.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  return (
    <section aria-label={title} className="flex h-full min-w-0 flex-col">
      {bulk || (
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line-soft ps-6 pe-4 max-md:h-14 max-md:ps-2">
          <IconButton label="Inboxes" icon={MenuIcon} onClick={onMenu} className="lg:hidden" />
          <IconButton label="Show or hide the inboxes" keys={navKey} icon={PanelSign} onClick={onNav} className="-ms-2 max-lg:hidden" />
          {searching ? (
            <div className="flex h-10 min-w-0 flex-1 items-center gap-2.5 md:border-s md:border-line md:ps-3">
              <SearchIcon play="none" className="shrink-0" />
              <input
                autoFocus
                aria-label="Search conversations"
                placeholder="Search names, words, tags or a number"
                value={query}
                onChange={(event) => onQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && query) {
                    event.stopPropagation()
                    onQuery("")
                  }
                }}
                className="h-full min-w-0 flex-1 bg-transparent text-[18px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"
              />
              {query && (
                <button type="button" onClick={() => onQuery("")} className="h-8 rounded-md px-2 font-semibold hover:bg-fill focus-ring max-md:h-10">
                  Clear
                </button>
              )}
            </div>
          ) : (
            <h2 className="min-w-0 flex-1 truncate text-[20px] leading-7 font-semibold tracking-[-0.022em]">{title}</h2>
          )}
        </header>
      )}
      {searching ? (
        <div className="shrink-0 px-6 pt-3 max-md:px-4">
          <div className="-ms-2.5 flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none]">
            {chip("status", "Status", InboxIcon, (["open", "snoozed", "closed"] as const).map((id) => ({ value: id, label: STATUS[id] })))}
            {chip("assignee", "Assigned to", UserIcon, people.map((one) => ({ value: one.id, label: one.name })))}
            {chip("team", "Team", UsersIcon, teams.map((one) => ({ value: one.id, label: one.name })))}
            {chip("tag", "Tag", TagIcon, tags.map((tag) => ({ value: tag, label: tag })))}
            {chip("company", "Company", BuildingIcon, companies.map((company) => ({ value: company, label: company })))}
            {chip("channel", "Came in by", MailIcon, Object.entries(CHANNELS).map(([value, { name }]) => ({ value, label: name })))}
            {any && (
              <button type="button" onClick={() => onFilters({})} className="h-7 shrink-0 rounded-full px-2 text-[13px] font-medium text-link hover:underline focus-ring max-md:h-10">
                Clear all
              </button>
            )}
          </div>
          <p role="status" className="pt-5 pb-1 font-semibold max-md:pt-2">
            {rows.length === 1 ? "1 conversation" : `${rows.length} conversations`}
          </p>
        </div>
      ) : (
        <div className="flex h-[41px] shrink-0 items-center px-6 max-md:h-14 max-md:px-3">
          <StatusMenu status={status} counts={counts} onStatus={onStatus} />
          <span className="ms-auto md:hidden">
            <SortMenu sort={sort} down={down} onSort={onSort} onDown={() => onSort(sort)} />
          </span>
        </div>
      )}
      {error && !loading ? (
        <Failed error={error} onRetry={onRetry} />
      ) : !rows.length && !loading ? (
        <Nothing icon={<SearchIcon size={36} strokeWidth={0.7} play="none" />} title={searching ? "Nothing matches" : "Nothing here"} text={searching ? "Try fewer words, or take a filter off." : "No conversation in this inbox has that status."}>
          {searching && (query || any) && (
            <button type="button" className={softButton} onClick={() => { onQuery(""); onFilters({}) }}>
              Start over
            </button>
          )}
        </Nothing>
      ) : (
        <div role="table" aria-label={title} aria-rowcount={rows.length + 1} className="min-h-0 flex-1 overflow-auto pb-20">
          <div className="md:min-w-[1180px]">
            <div role="row" className={cn(columns, "sticky top-0 z-[1] h-9 border-b border-line-soft bg-canvas px-6 text-[13px] text-ink-2 max-md:sr-only")}>
              <span role="columnheader">
                <span className="sr-only">Tick</span>
              </span>
              {head("Customer")}
              {searching && head("Match")}
              {head("Company")}
              {head("Conversation")}
              {!searching && head("Last words")}
              {head("Assigned to")}
              {head("Priority", "priority")}
              {head("Waiting", "waiting")}
              {head("Last activity", "activity")}
              {head("Next due", "sla")}
            </div>
            {loading
              ? Array.from({ length: 9 }, (_, n) => (
                  <div key={n} role="row" className={cn(columns, "h-[66px] px-6")}>
                    <Bone className="size-6" />
                    <Bone className="w-3/5" />
                    <Bone className="w-10" />
                    <Bone className="w-4/5 max-md:hidden" />
                    <Bone className="w-3/5 max-md:hidden" />
                    <Bone className="w-3/5 max-md:hidden" />
                  </div>
                ))
              : rows.map((one) => <TableRow key={one.id} conversation={one} book={book} now={now} on={one.id === openId} picked={selected.includes(one.id)} canPick={canPick} searching={searching} words={words} onOpen={onOpen} onPick={onPick} />)}
          </div>
        </div>
      )}
      {toggle && <div className="absolute start-[13px] bottom-[13px] max-md:hidden">{toggle}</div>}
    </section>
  )
}

const TableRow = React.memo(function TableRow({ conversation, book, now, on, picked, canPick, searching, words, onOpen, onPick }: { conversation: SupportConversation; book: Book; now: number; on: boolean; picked: boolean; canPick: boolean; searching: boolean; words: string[]; onOpen: (id: string) => void; onPick: (id: string, range: boolean) => void }) {
  const { id, unread } = conversation
  const customer = book.customers.get(conversation.customer)
  const name = customer?.name ?? "Unknown"
  const last = lastWords(conversation)
  const found = words.length ? snippet(conversation, words) : last && { part: last, text: plain(last.text) }
  const text = found?.text ?? ""
  const tagged = words.length ? conversation.tags?.find((tag) => words.some((word) => tag.toLowerCase().includes(word.toLowerCase()))) : undefined
  const waits = conversation.status === "closed" ? 0 : waitingSince(conversation)
  const due = dueOf(conversation, now)
  const who = conversation.assignee ? book.people.get(conversation.assignee) : undefined
  const cell = "min-w-0 truncate max-md:hidden"
  return (
    <div
      role="row"
      data-row={id}
      onClick={(event) => (event.metaKey || event.shiftKey ? canPick && onPick(id, event.shiftKey) : onOpen(id))}
      className={cn(GRID, searching ? cn(FOUND, "min-h-[66px] py-3") : cn(COLUMNS, "h-[66px]"), "group/row relative cursor-default border-b border-line-soft px-6 transition-colors duration-150 max-md:px-4", picked ? "bg-ink/7" : on ? "bg-(--on)" : "hover:bg-ink/3", unread ? "text-ink" : "text-ink-2")}
    >
      <span role="cell" className="relative grid size-6">
        <Face id={conversation.customer} name={name} className={cn(canPick && "group-hover/row:opacity-0", picked && "opacity-0")} />
        {canPick && <Tick picked={picked} label={`Tick ${name}`} onPick={(range) => onPick(id, range)} className={cn("absolute inset-0", !picked && "opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100")} />}
      </span>
      <span role="cell" className="min-w-0">
        <button type="button" aria-current={on ? "true" : undefined} onClick={(event) => { event.stopPropagation(); onOpen(id) }} className={cn("block max-w-full truncate rounded-sm focus-ring", unread && "font-semibold")}>
          <Marked text={name} words={words} />
        </button>
        <span className="mt-1 block truncate md:hidden">
          <Marked text={text} words={words} />
        </span>
      </span>
      {searching && (
        <span role="cell" className="min-w-0 max-md:hidden">
          <span className="block text-[13px] font-semibold text-ink">
            {found?.part.kind === "note" ? "Note" : found?.part.kind === "reply" ? "Reply" : "Message"} • {shortAgo(Date.parse(found?.part.at ?? ""), now)}
          </span>
          <span className="mt-1 line-clamp-3 text-[13px] leading-4">
            <Marked text={text} words={words} />
          </span>
          {tagged && <span className="mt-1.5 inline-block rounded bg-(--found) px-1.5 text-[12px] leading-[18px] font-medium text-ink">Tag: {tagged}</span>}
        </span>
      )}
      <span role="cell" className={cell}>{customer?.company ? <Marked text={customer.company} words={words} /> : "None"}</span>
      <span role="cell" className={cn(cell, unread && "font-medium")}>
        <Marked text={conversation.subject ?? conversation.title} words={words} />
      </span>
      {!searching && <span role="cell" className={cn("line-clamp-2 min-w-0 max-md:hidden", last?.kind === "note" && "border-s-[3px] border-(--note-line) ps-2")}>{text}</span>}
      <span role="cell" className={cell}>{who ? who.name : "Nobody"}</span>
      <span role="cell" className={cell}>{conversation.priority ? <StarIcon size={15} variant="solid" play="none" aria-label="Priority" className="text-(--gold)" /> : <span className="sr-only">No</span>}</span>
      <span role="cell" className={cn(cell, "tabular-nums")}>{waits ? shortAgo(waits, now) : <span className="sr-only">Not waiting</span>}</span>
      <span role="cell" className="text-[13px] tabular-nums md:min-w-0 md:text-[14px]">{shortAgo(activityOf(conversation), now)}</span>
      <span role="cell" className={cell}>{due ? <Due due={due} /> : <span className="sr-only">None</span>}</span>
    </div>
  )
})

/* The conversation. */

function ConversationHeader({
  conversation,
  name,
  over,
  keys,
  canEdit,
  events,
  onBack,
  onList,
  onDetails,
  onRun,
  onLink,
}: {
  conversation: SupportConversation
  name: string
  over: boolean
  keys: (id: string) => string
  canEdit: boolean
  events: boolean
  onBack: () => void
  onList: () => void
  onDetails: () => void
  onRun: (id: string) => void
  onLink: (kind: LinkKind, title: string) => void
}) {
  const closed = conversation.status === "closed"
  const round = "bg-fill hover:bg-hover"
  return (
    <header className="@container shrink-0 border-b border-line-soft">
      <div className="flex h-[63px] items-center gap-1 ps-6 pe-6 max-md:h-[55px] max-md:ps-1.5 max-md:pe-3 max-md:gap-0.5">
        <IconButton label={over ? "Close this panel" : "Back to the list"} icon={over ? XIcon : ArrowLeftIcon} onClick={onBack} className={cn("-ms-1", !over && "md:hidden")} />
        {!over && <IconButton label="Show or hide the list" icon={PanelSign} onClick={onList} className="max-md:hidden" />}
        <h2 className="ms-1 min-w-0 flex-1 truncate text-[20px] leading-7 font-semibold tracking-[-0.022em] max-md:ms-0.5 max-md:text-[17px]">{name}</h2>
        {canEdit && (
          <>
            <IconButton label={conversation.priority ? "Take the priority off" : "Priority"} keys={keys("priority")} icon={StarIcon} solid={conversation.priority} aria-pressed={!!conversation.priority} onClick={() => onRun("priority")} className={cn(round, "@max-[440px]:hidden", conversation.priority && "text-(--gold)")} />
            <IconButton label="Tag" keys={keys("tag")} icon={TagIcon} solid onClick={() => onRun("tag")} className={cn(round, "@max-[440px]:hidden")} />
          </>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="More" className={cn("grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-150 focus-ring aria-expanded:bg-hover max-md:size-10", round)}>
            <MoreIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-60 [&_[data-slot=dropdown-menu-item]]:min-h-9")}>
            {canEdit && (
              <>
                <DropdownMenuItem onSelect={() => onRun("priority")}>
                  <StarIcon play="none" /> {conversation.priority ? "Take the priority off" : "Priority"} <End>{keys("priority")}</End>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onRun("tag")}>
                  <TagIcon play="none" /> Tag <End>{keys("tag")}</End>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onRun("assign")}>
                  <UserPlusIcon play="none" /> Assign <End>{keys("assign")}</End>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onRun("unread")}>
                  <MailIcon play="none" /> Mark as unread <End>{keys("unread")}</End>
                </DropdownMenuItem>
              </>
            )}
            <DropdownMenuItem onSelect={() => onRun("events")}>
              <ClockIcon play="none" /> {events ? "Hide what happened" : "Show what happened"} <End>{keys("events")}</End>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onDetails}>
              <PanelEndSign /> Details <End>{keys("details")}</End>
            </DropdownMenuItem>
            {canEdit && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => onRun("spam")}>
                  <TriangleAlertIcon play="none" /> {conversation.spam ? "Not spam" : "Move to spam"}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {canEdit && (
          <>
            <AddLink kind="internal" label="Make an internal ticket" onAdd={onLink} className={cn("size-8 max-md:hidden", round)}>
              <TicketSign size={16} />
            </AddLink>
            <IconButton label="Snooze" keys={keys("snooze")} icon={MoonIcon} solid onClick={() => onRun("snooze")} className={round} />
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" aria-label={closed ? "Open again" : "Close"} onClick={() => onRun(closed ? "reopen" : "close")} className="flex h-8 min-w-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand font-semibold text-brand-ink transition-opacity duration-150 hover:opacity-85 focus-ring @min-[600px]:px-3.5 max-md:h-10 max-md:min-w-10">
                  {closed ? <InboxIcon variant="solid" /> : <CloseSign />}
                  <span className="hidden @min-[600px]:inline">{closed ? "Open again" : "Close"}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" data-density="comfortable" className={cn(look, "max-md:hidden bg-brand text-brand-ink")}>
                {closed ? "Open again" : "Close"}
                <Keys signs={keys(closed ? "reopen" : "close").split(" ")} dark />
              </TooltipContent>
            </Tooltip>
          </>
        )}
      </div>
    </header>
  )
}

const End = ({ children }: { children: string }) => (
  <span aria-hidden="true" className="ms-auto ps-3 text-[12.5px] text-ink-3 max-md:hidden">
    {children}
  </span>
)

/** One line to say what the ticket is about. */
function AddLink({ kind, label, onAdd, className, children }: { kind: LinkKind; label: string; onAdd: (kind: LinkKind, title: string) => void; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label={label} title={label} className={cn("grid shrink-0 place-items-center rounded-full transition-colors duration-150 focus-ring aria-expanded:bg-hover", className)}>
        {children}
      </PopoverTrigger>
      <PopoverContent aria-label={label} align="end" data-density="comfortable" className={cn(look, popup, "w-[320px]")}>
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            const title = String(new FormData(event.currentTarget).get("title") ?? "").trim()
            if (!title) return
            setOpen(false)
            onAdd(kind, title)
          }}
        >
          <label htmlFor={id} className="text-[16px] leading-5 font-semibold">
            {LINKS.find((one) => one.id === kind)?.one}
          </label>
          <input id={id} name="title" required autoComplete="off" placeholder="What is it about?" className={field} />
          <p className="text-[13px] text-ink-2">Only your team sees it. The customer does not.</p>
          <button type="submit" className={cn(darkButton, "justify-self-end")}>
            Add
          </button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

type Group = { id: string; kind: SupportPart["kind"]; by?: string; parts: SupportPart[] }

function Timeline({
  conversation,
  customer,
  book,
  now,
  events,
  onDeleteNote,
  onNavigate,
  onSay,
}: {
  conversation: SupportConversation
  customer?: SupportCustomer
  book: Book
  now: number
  events: boolean
  onDeleteNote?: (partId: string) => void
  onNavigate?: (href: string) => void
  onSay: (text: string) => void
}) {
  const box = React.useRef<HTMLDivElement>(null)
  /* What was here when it opened does not move. What comes after it does. */
  const [known] = React.useState(() => new Set(conversation.parts.map((part) => part.id)))
  const count = conversation.parts.length
  const seen = React.useRef(0)
  React.useLayoutEffect(() => {
    const at = box.current
    if (!at) return
    const last = conversation.parts[count - 1]
    if (!seen.current || last?.by === book.me || at.scrollHeight - at.scrollTop - at.clientHeight < 240) at.scrollTo({ top: at.scrollHeight })
    seen.current = count
  }, [count, conversation.parts, book.me])
  /* While the write box grows, the last message stays in view. */
  const atEnd = React.useRef(true)
  React.useEffect(() => {
    const at = box.current
    if (!at) return
    const watch = new ResizeObserver(() => atEnd.current && at.scrollTo({ top: at.scrollHeight }))
    watch.observe(at)
    return () => watch.disconnect()
  }, [])

  const groups: Group[] = []
  for (const part of conversation.parts) {
    if (part.kind === "event" && !events) continue
    const last = groups[groups.length - 1]
    const before = last?.parts[last.parts.length - 1]
    if (last && before && part.kind !== "event" && !part.deletedAt && !before.deletedAt && last.kind === part.kind && last.by === part.by && Date.parse(part.at) - Date.parse(before.at) < 15 * MINUTE) last.parts.push(part)
    else groups.push({ id: part.id, kind: part.kind, by: part.by, parts: [part] })
  }
  return (
    <div ref={box} onScroll={({ currentTarget: at }) => (atEnd.current = at.scrollHeight - at.scrollTop - at.clientHeight < 24)} role="log" aria-label="Messages" tabIndex={0} className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 pt-[29px] pb-5 outline-none focus-ring-inset [scrollbar-width:thin] [scrollbar-color:var(--line-strong)_transparent] max-md:pt-5">
      <ol className="grid gap-4">
        {groups.map((group) => {
          const isNew = !known.has(group.id)
          if (group.kind === "event")
            return (
              <li key={group.id} className={cn("ms-auto max-w-5/6 pe-8 text-end text-[13px] text-ink-3", isNew && "animate-[linen-in_260ms_ease-out]")}>
                <span className="font-medium text-ink-2">{group.by ? (book.people.get(group.by)?.name ?? "A teammate") : "The assistant"}</span> {group.parts[0].text}
                <span className="whitespace-nowrap"> • {ago(group.parts[0].at, now)}</span>
              </li>
            )
          const theirs = group.kind === "customer"
          const name = theirs ? (customer?.name ?? "The customer") : group.by ? (book.people.get(group.by)?.name ?? "A teammate") : "The assistant"
          return (
            <li key={group.id} className={cn("flex items-end gap-2", !theirs && "flex-row-reverse", isNew && "animate-[linen-sent_270ms_cubic-bezier(0.22,1,0.36,1)]")}>
              <span title={name} className="shrink-0 pb-2">
                {theirs ? (
                  <Face id={conversation.customer} name={name} />
                ) : group.by ? (
                  <Face id={group.by} name={name} />
                ) : (
                  <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-brand text-brand-ink">
                    <SparklesIcon size={13} variant="solid" play="none" />
                  </span>
                )}
              </span>
              <div className={cn("grid min-w-0 max-w-5/6 gap-1 max-md:max-w-[min(83.33%,calc(100%-66px))]", !theirs && "justify-items-end")}>
                <span className="sr-only">
                  {name} {group.kind === "note" ? "noted" : "wrote"}, {ago(group.parts[group.parts.length - 1].at, now)}:
                </span>
                {group.parts.map((part, n) => (
                  <Bubble key={part.id} part={part} first={n === 0} last={n === group.parts.length - 1} isNew={!known.has(part.id) && n > 0} conversation={conversation} customer={customer} book={book} now={now} onDeleteNote={onDeleteNote} onNavigate={onNavigate} onSay={onSay} />
                ))}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Bubble({
  part,
  first,
  last,
  isNew,
  conversation,
  customer,
  book,
  now,
  onDeleteNote,
  onNavigate,
  onSay,
}: {
  part: SupportPart
  first: boolean
  last: boolean
  isNew: boolean
  conversation: SupportConversation
  customer?: SupportCustomer
  book: Book
  now: number
  onDeleteNote?: (partId: string) => void
  onNavigate?: (href: string) => void
  onSay: (text: string) => void
}) {
  const theirs = part.kind === "customer"
  const Channel = CHANNELS[conversation.channel].icon
  if (part.deletedAt)
    return (
      <p className="py-1 text-end text-[13px] text-ink-3">
        This note was taken back • {ago(part.deletedAt, now)}
      </p>
    )
  const canDelete = part.kind === "note" && part.by === book.me && !!onDeleteNote
  return (
    <div
      className={cn(
        "group/part relative w-fit max-w-full min-w-0 rounded-xl px-4 pt-3 pb-3 [overflow-wrap:anywhere]",
        theirs ? "bg-(--theirs)" : part.kind === "note" ? "bg-(--note)" : "bg-(--mine)",
        !first && "rounded-t-[3px]",
        !last && "rounded-b-[3px]",
        isNew && "animate-[linen-sent_270ms_cubic-bezier(0.22,1,0.36,1)]"
      )}
    >
      {theirs && first && conversation.channel === "email" && customer?.email && (
        <p className="mb-2.5 border-b border-line pb-2 text-[13px] text-ink-2">
          <span className="font-medium text-ink">{customer.name}</span> {customer.email}
          {conversation.subject && <span className="mt-0.5 block">{conversation.subject}</span>}
        </p>
      )}
      {part.text && <Rich text={part.text} book={book} onNavigate={onNavigate} />}
      {part.files && (
        <ul className={cn("flex flex-wrap gap-1.5", part.text && "mt-2.5")}>
          {part.files.map((file) => (
            <li key={file.id} className="max-w-full">
              <FileTile file={file} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      )}
      {last && (
        <p className={cn("mt-[5px] flex items-center gap-1.5 text-[13.5px]", theirs ? "text-ink-2" : "justify-end", part.kind === "note" ? "text-(--note-ink)" : "text-ink-2")}>
          {theirs && <Channel size={13} variant="solid" play="none" />}
          {!theirs && !part.by && "Assistant •"}
          {part.kind === "reply" && part.by && (part.seenAt ? "Seen •" : "Sent •")} {ago(part.at, now)}
        </p>
      )}
      <div className={cn("absolute inset-y-0 flex items-center opacity-0 transition-opacity duration-100 group-hover/part:opacity-100 focus-within:opacity-100 has-[[aria-expanded=true]]:opacity-100", theirs ? "-end-9" : "-start-9")}>
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`More for this ${part.kind === "note" ? "note" : "message"}`} className="grid size-7 place-items-center rounded-full bg-surface text-ink-2 hover:bg-hover hover:text-ink focus-ring">
            <MoreIcon size={15} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align={theirs ? "start" : "end"} data-density="comfortable" className={cn(look, popup, menuBox)}>
            <DropdownMenuItem
              onSelect={() => {
                void attempt(() => navigator.clipboard.writeText(plain(part.text, true)), "").then((answer) => onSay(answer.ok ? "Copied" : "Your browser did not allow it"))
              }}
            >
              <CopyIcon play="none" /> Copy the words
            </DropdownMenuItem>
            {canDelete && (
              <DropdownMenuItem variant="destructive" onSelect={() => onDeleteNote?.(part.id)}>
                <TrashIcon play="none" /> Take back the note
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function FileTile({ file, onRemove, onNavigate }: { file: SupportFile; onRemove?: () => void; onNavigate?: (href: string) => void }) {
  const inside = (
    <>
      <FileTextIcon size={15} play="none" className="shrink-0 text-ink-2" />
      <span className="min-w-0 truncate">{file.name}</span>
      {file.size && <span className="shrink-0 text-[12.5px] text-ink-2">{file.size}</span>}
    </>
  )
  const shape = "flex h-9 max-w-full min-w-0 items-center gap-2 rounded-lg border border-line bg-surface ps-2.5 pe-3 text-[13px] font-medium"
  if (file.href && isLink(file.href) && !onRemove)
    return (
      <a href={file.href} onClick={(event) => followLink(event, file.href!, onNavigate)} className={cn(shape, "hover:bg-hover focus-ring")}>
        {inside}
      </a>
    )
  return (
    <span className={cn(shape, onRemove && "pe-1")}>
      {inside}
      {onRemove && (
        <button type="button" aria-label={`Remove ${file.name}`} onClick={onRemove} className="grid size-7 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-hover hover:text-ink focus-ring">
          <XIcon size={13} play="none" />
        </button>
      )}
    </span>
  )
}

/** Draws the few signs people type: **bold**, _italic_, links, lists and names. Never HTML. */
function Rich({ text, book, onNavigate }: { text: string; book: Book; onNavigate?: (href: string) => void }) {
  const names = React.useMemo(() => namesOf(book), [book])
  const blocks: { kind: "p" | "ol" | "ul"; lines: string[] }[] = []
  for (const line of text.split("\n")) {
    const kind = /^\d+[.)] /.test(line) ? "ol" : /^[-*•] /.test(line) ? "ul" : "p"
    const last = blocks[blocks.length - 1]
    const words = kind === "p" ? line : line.replace(/^\S+ /, "")
    if (last?.kind === kind) last.lines.push(words)
    else blocks.push({ kind, lines: [words] })
  }
  const link = (href: string, words: string, key: number) =>
    isLink(href) ? (
      <a key={key} href={href} onClick={(event) => followLink(event, href, onNavigate)} className="rounded-[2px] text-link underline underline-offset-2 focus-ring">
        {words}
      </a>
    ) : (
      words
    )
  const test = new RegExp(`(\\*\\*[^*\\n]+\\*\\*|\\b_[^_\\n]+_\\b|\\[[^\\]\\n]+\\]\\([^)\\s]+\\)|https?:\\/\\/[^\\s<]*[^\\s<.,;:!?)\\]]${names.length ? `|@(?:${names.join("|")})` : ""})`)
  const inline = (line: string) =>
    line.split(test).map((bit, n) => {
      if (n % 2 === 0) return bit
      if (bit.startsWith("**")) return <strong key={n} className="font-semibold">{bit.slice(2, -2)}</strong>
      if (bit.startsWith("@")) return <span key={n} className="rounded-[4px] bg-(--at) px-1 py-px font-medium">{bit}</span>
      if (bit.startsWith("[")) {
        const [, words, href] = /^\[(.+)\]\((.+)\)$/.exec(bit)!
        return link(href, words, n)
      }
      if (bit.startsWith("_")) return <em key={n}>{bit.slice(1, -1)}</em>
      return link(bit, bit.replace(/^https?:\/\//, ""), n)
    })
  return blocks.map(({ kind, lines }, n) => {
    if (kind === "p")
      return (
        <p key={n} className="whitespace-pre-wrap">
          {lines.map((line, at) => (
            <React.Fragment key={at}>
              {at > 0 && "\n"}
              {inline(line)}
            </React.Fragment>
          ))}
        </p>
      )
    const List = kind
    return (
      <List key={n} className={cn("my-0.5 ps-6", kind === "ol" ? "list-decimal" : "list-disc")}>
        {lines.map((line, at) => (
          <li key={at}>{inline(line)}</li>
        ))}
      </List>
    )
  })
}

function Replying({ name, id }: { name: string; id: string }) {
  return (
    <p role="status" className="flex shrink-0 animate-[linen-in_200ms_ease-out] items-center gap-2 px-6 pb-2.5 text-[13px] text-ink-2">
      <Face id={id} name={name} className="size-5 text-[11px]" />
      <span>
        <span className="font-medium text-ink">{name}</span> is writing an answer
      </span>
      <Dots />
    </p>
  )
}

/* Writing. */

/** Two drafts in one. With a note in it, it stays a note, so nothing private goes to the customer. */
const joined = (before: Draft, since?: Draft): Draft => ({ ...before, kind: since?.kind === "note" && (since.text.trim() || since.files.length) ? "note" : before.kind, text: [before.text, since?.text].filter((text) => text?.trim()).join("\n\n"), files: [...before.files, ...(since?.files ?? NONE)], actions: [...before.actions, ...(since?.actions ?? NONE)] })

type Pen = { write: (kind: Draft["kind"]) => void; insert: (what: { text: string; kind: Draft["kind"]; actions: SupportAction[]; macro?: string }) => void; send: (then: Then) => void; /** A draft that was not sent comes back. */ restore: (draft: Draft) => void; add: (file: Draft["files"][number]) => void }
type Suggest = { sign: "@" | ":"; words: string; from: number }

/** The focus goes back to the button of a menu, unless what was picked has taken it. */
const backIfLost = (event: Event) => {
  if (document.activeElement !== document.body) event.preventDefault()
}

function Composer({
  ref,
  channel,
  name,
  people,
  macros,
  book,
  nowWall,
  mac,
  startOpen,
  draft: start,
  onDraft,
  onAttach,
  onLate,
  onSend,
  onWindow,
  onSay,
}: {
  ref: React.Ref<Pen>
  channel: SupportChannel
  name: string
  people: SupportPerson[]
  macros: SupportMacro[]
  book: Book
  nowWall: number
  mac: boolean
  startOpen: boolean
  draft: Draft
  onDraft: (draft: Draft) => void
  onAttach?: LinenSupportScreenProps["onAttach"]
  /** A file that was up only after you walked away. */
  onLate: (file: Draft["files"][number]) => void
  onSend: (draft: Draft, then: Then) => void
  onWindow: (kind: WindowKind) => void
  onSay: (text: string) => void
}) {
  const desk = useMedia("(min-width: 768px)")
  const [draft, setDraft] = React.useState(start)
  const [big, setBig] = React.useState(false)
  const [coming, setComing] = React.useState<string[]>(NONE)
  const [suggest, setSuggest] = React.useState<Suggest | null>(null)
  const [at, setAt] = React.useState(0)
  const [emoji, setEmoji] = React.useState(false)
  const [more, setMore] = React.useState(startOpen)
  const [dropping, setDropping] = React.useState(false)
  const area = React.useRef<HTMLTextAreaElement>(null)
  const files = React.useRef<HTMLInputElement>(null)
  const caret = React.useRef<number | null>(null)
  const listId = React.useId()
  const isNote = draft.kind === "note"
  const ready = (!!draft.text.trim() || draft.files.length > 0) && !coming.length

  /* The draft is kept a moment after the last key, and when you walk away. */
  const dirty = React.useRef<Draft | null>(null)
  const keep = useLatest(() => {
    if (dirty.current) onDraft(dirty.current)
    dirty.current = null
  })
  React.useEffect(() => {
    const wait = window.setTimeout(keep, 500)
    return () => window.clearTimeout(wait)
  }, [draft, keep])
  React.useEffect(() => () => keep(), [keep])
  function change(values: Partial<Draft>) {
    const next = { ...draft, ...values }
    dirty.current = next
    setDraft(next)
  }
  React.useLayoutEffect(() => {
    if (caret.current === null) return
    area.current?.setSelectionRange(caret.current, caret.current)
    caret.current = null
  })

  const choices =
    suggest?.sign === "@"
      ? people.filter((one) => one.id !== book.me && one.name.toLowerCase().includes(suggest.words.toLowerCase())).slice(0, 6).map((one) => ({ id: one.id, name: one.name, text: `@${one.name} `, sign: <Face id={one.id} name={one.name} className="size-5 text-[11px]" /> }))
      : suggest
        ? EMOJI.filter(([, words]) => words.split(" ").some((word) => word.startsWith(suggest.words))).slice(0, 6).map(([sign, words]) => ({ id: sign, name: words.split(" ")[0], text: `${sign} `, sign: <span className="text-[17px] leading-none">{sign}</span> }))
        : NONE

  function sense(text: string, to: number) {
    const before = text.slice(0, to)
    const mention = isNote ? /(?:^|\s)@([\p{L}\p{M}' -]{0,24})$/u.exec(before) : null
    const face = /(?:^|\s):([a-z]{2,12})$/.exec(before)
    setAt(0)
    setSuggest(mention ? { sign: "@", words: mention[1], from: to - mention[1].length - 1 } : face ? { sign: ":", words: face[1], from: to - face[1].length - 1 } : null)
  }
  function put(text: string, from = area.current?.selectionStart ?? draft.text.length, to = area.current?.selectionEnd ?? from) {
    caret.current = from + text.length
    change({ text: draft.text.slice(0, from) + text + draft.text.slice(to) })
    setSuggest(null)
    area.current?.focus()
  }
  function choose(index: number) {
    const choice = choices[index]
    if (choice && suggest) put(choice.text, suggest.from, area.current?.selectionStart ?? undefined)
  }
  function wrap(sign: string) {
    const box = area.current
    if (!box) return
    const { selectionStart: from, selectionEnd: to } = box
    change({ text: `${draft.text.slice(0, from)}${sign}${draft.text.slice(from, to)}${sign}${draft.text.slice(to)}` })
    caret.current = to + (from === to ? sign.length : sign.length * 2)
  }
  function setKind(kind: Draft["kind"]) {
    change({ kind })
    setSuggest(null)
    setTimeout(() => area.current?.focus())
  }
  const add = (file: Draft["files"][number]) =>
    setDraft((old) => {
      const next = { ...old, files: [...old.files, file] }
      dirty.current = next
      return next
    })
  const left = React.useRef(false)
  React.useEffect(() => {
    left.current = false
    return () => void (left.current = true)
  }, [])
  async function attach(list: FileList | File[]) {
    if (!onAttach) return
    for (const file of Array.from(list)) {
      setComing((old) => [...old, file.name])
      const answer = await attempt(() => onAttach(file), "The file did not go up.")
      setComing((old) => old.filter((_, n) => n !== old.indexOf(file.name)))
      /* You can be in another conversation by now. The file goes to the one it was added in. */
      if (answer.ok) (left.current ? onLate : add)(answer.value)
      else onSay(`${file.name} was not added. ${answer.message}`)
    }
  }
  function send(then: Then = {}) {
    if (!ready) {
      area.current?.focus()
      return
    }
    dirty.current = null
    onSend(draft, then)
    setDraft({ ...EMPTY_DRAFT, kind: "reply" })
    setBig(false)
    setSuggest(null)
  }
  React.useImperativeHandle(ref, () => ({
    write: (kind) => setKind(kind),
    insert: ({ text, kind, actions, macro }) => {
      const from = area.current?.selectionStart ?? draft.text.length
      const whole = draft.text.trim() ? draft.text.slice(0, from) + text + draft.text.slice(from) : text
      caret.current = (draft.text.trim() ? from : 0) + text.length
      change({ text: whole, kind: draft.text.trim() ? draft.kind : kind, actions: [...draft.actions, ...actions], macro })
      setTimeout(() => area.current?.focus())
    },
    send,
    restore: (before) => change(joined(before, draft)),
    add,
  }))

  const words = isNote ? "Add note" : "Send"
  const tomorrow = snoozeTimes(nowWall).find((one) => one.name === "Tomorrow")?.at
  const mod = mac ? "⌘" : "Ctrl"
  return (
    <div
      className={cn("group/pen relative mx-4 mb-4 shrink-0 rounded-2xl border shadow-[0_1px_5px_rgb(20_20_10/0.07)] transition-[background-color,border-color] duration-200 focus-within:border-(--edge) max-md:mx-2 max-md:mb-2", isNote ? "border-(--note-line) bg-(--note-2)" : "border-line-strong bg-surface", dropping && "border-(--focus)")}
      onDragOver={(event) => {
        if (!onAttach || !event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setDropping(true)
      }}
      onDragLeave={() => setDropping(false)}
      onDrop={(event) => {
        if (!onAttach || !event.dataTransfer.files.length) return
        event.preventDefault()
        setDropping(false)
        void attach(event.dataTransfer.files)
      }}
    >
      {suggest && choices.length > 0 && (
        <ul id={listId} role="listbox" aria-label={suggest.sign === "@" ? "Teammates" : "Emoji"} className="absolute start-3 bottom-[calc(100%-36px)] z-10 w-60 animate-[linen-in_120ms_ease-out] rounded-xl border border-line bg-popover p-1.5 shadow-(--elev-pop)">
          {choices.map((choice, n) => (
            <li
              key={choice.id}
              id={`${listId}-${n}`}
              role="option"
              aria-selected={n === at}
              onPointerMove={() => setAt(n)}
              onPointerDown={(event) => {
                event.preventDefault()
                choose(n)
              }}
              className={cn("flex h-9 cursor-default items-center gap-2.5 rounded-lg px-2 font-medium", n === at && "bg-hover")}
            >
              {choice.sign}
              <span className="truncate">{choice.name}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center pt-2 ps-3 pe-2">
        <DropdownMenu>
          <DropdownMenuTrigger className="-ms-0.5 flex h-[30px] items-center gap-1.5 rounded-lg px-1.5 text-[13px] font-semibold hover:bg-ink/5 focus-ring aria-expanded:bg-ink/5 max-md:h-10">
            {isNote ? <PencilIcon size={14} variant="solid" play="none" /> : <MessageTextIcon size={14} variant="solid" play="none" />}
            {isNote ? "Note" : "Reply"}
            <Caret />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={cn(look, popup, menuBox, "w-60 [&_[data-slot=dropdown-menu-checkbox-item]]:min-h-9")} onCloseAutoFocus={(event) => { event.preventDefault(); area.current?.focus() }}>
            <DropdownMenuCheckboxItem checked={!isNote} onSelect={() => setKind("reply")}>
              <MessageTextIcon play="none" /> Reply by {CHANNELS[channel].name.toLowerCase()}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={isNote} onSelect={() => setKind("note")}>
              <PencilIcon play="none" /> Note for the team
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <IconButton label={big ? "Make it smaller" : "Make it bigger"} icon={ExpandIcon} size={14} tip="top" onClick={() => { setBig((on) => !on); area.current?.focus() }} className={cn("ms-auto size-7", quietUntilUsed)} />
      </div>
      <div className={cn("overflow-y-auto overscroll-contain px-[14px] transition-[min-height] duration-200 [scrollbar-width:thin]", big ? "max-h-[60vh] min-h-[44vh]" : "max-h-[34vh] min-h-[75px]")} onClick={() => area.current?.focus()}>
        <div className="relative mt-[11px] mb-1 px-0.5 max-md:text-[16px] max-md:leading-[22px]">
          {/* The same words under the field make it as tall as they are, and mark the names. */}
          <div aria-hidden="true" className="pointer-events-none min-h-[18px] [overflow-wrap:anywhere] whitespace-pre-wrap text-transparent">
            <Names text={draft.text} book={book} on={isNote} />{" "}
          </div>
          <textarea
            ref={area}
            aria-label={isNote ? "Note for the team" : `Answer to ${name}`}
            aria-autocomplete="list"
            aria-controls={suggest && choices.length ? listId : undefined}
            aria-activedescendant={suggest && choices.length ? `${listId}-${at}` : undefined}
            placeholder={isNote ? "Only your team sees this. Type @ to call someone" : desk === false ? "Write an answer" : `Press ${mac ? "⌘K" : "Ctrl K"} for shortcuts`}
            value={draft.text}
            onChange={(event) => {
              const { value, selectionStart } = event.target
              if (/^[\\#]$/.test(value) && !draft.text && macros.length) return onWindow("macros")
              change({ text: value })
              sense(value, selectionStart)
            }}
            onSelect={(event) => suggest && sense(draft.text, event.currentTarget.selectionStart)}
            onBlur={() => setSuggest(null)}
            onPaste={(event) => {
              if (!onAttach || !event.clipboardData.files.length) return
              event.preventDefault()
              void attach(event.clipboardData.files)
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (suggest && choices.length) {
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault()
                  return setAt((old) => (old + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length)
                }
                if (event.key === "Enter" || event.key === "Tab") {
                  event.preventDefault()
                  return choose(at)
                }
              }
              const held = event.metaKey || event.ctrlKey
              if (event.key === "Escape") {
                event.preventDefault()
                if (suggest) setSuggest(null)
                else area.current?.blur()
              } else if (held && event.key === "Enter") {
                event.preventDefault()
                send(event.shiftKey ? { close: true } : event.altKey ? { until: tomorrow } : {})
              } else if (held && !event.shiftKey && (event.key === "b" || event.key === "i")) {
                event.preventDefault()
                wrap(event.key === "b" ? "**" : "_")
              } else if (held && event.shiftKey && event.key.toLowerCase() === "a" && onAttach) {
                event.preventDefault()
                files.current?.click()
              }
            }}
            className="absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent px-0.5 [overflow-wrap:anywhere] text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3"
          />
        </div>
      </div>
      {(draft.files.length > 0 || coming.length > 0) && (
        <ul aria-label="Files" className="flex flex-wrap gap-1.5 px-3 pb-1">
          {draft.files.map((file) => (
            <li key={file.id} className="max-w-full">
              <FileTile file={file} onRemove={() => change({ files: draft.files.filter((other) => other.id !== file.id) })} />
            </li>
          ))}
          {coming.map((file, n) => (
            <li key={`${file}-${n}`} className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-[13px] text-ink-2">
              {file} <Dots />
            </li>
          ))}
        </ul>
      )}
      {draft.actions.length > 0 && (
        <ul aria-label="Also done when you send it" className="flex flex-wrap gap-1.5 px-3 pt-1 pb-0.5">
          {draft.actions.map((action, n) => {
            const { icon: Icon, text } = actionWords(action, book)
            return (
              <li key={n} className="flex h-7 animate-[linen-in_180ms_ease-out] items-center gap-1.5 rounded-full border border-line-strong bg-surface ps-2.5 pe-0.5 text-[13px] font-medium">
                <Icon size={13} play="none" />
                {text}
                <button type="button" aria-label={`Leave out: ${text}`} onClick={() => change({ actions: draft.actions.filter((_, other) => other !== n) })} className="grid size-6 place-items-center rounded-full text-ink-2 hover:bg-hover hover:text-ink focus-ring">
                  <XIcon size={12} play="none" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <div className="flex h-[43px] items-start gap-0.5 ps-1.5 pe-[7px] pt-[3px] max-md:h-12">
        <IconButton label="Shortcuts" keys={`${mod} K`} icon={ZapIcon} solid tip="top" onClick={() => onWindow("commands")} className="hover:bg-ink/6" />
        {macros.length > 0 && <IconButton label="Ready answers" keys="\" icon={BookmarkIcon} solid tip="top" onClick={() => onWindow("macros")} className={cn("hover:bg-ink/6", quietUntilUsed)} />}
        <Popover open={emoji} onOpenChange={setEmoji}>
          <PopoverTrigger aria-label="Emoji" className={cn("grid size-8 place-items-center rounded-full hover:bg-ink/6 focus-ring aria-expanded:bg-ink/6 max-md:size-10", quietUntilUsed)}>
            <SmileIcon />
          </PopoverTrigger>
          <PopoverContent aria-label="Emoji" side="top" align="start" data-density="comfortable" className={cn(look, popup, "w-[292px] p-2")} onCloseAutoFocus={backIfLost}>
            <EmojiGrid onPick={(sign) => { setEmoji(false); put(sign) }} />
          </PopoverContent>
        </Popover>
        {onAttach && (
          <>
            <IconButton label="Add a file" keys={`${mod} ⇧ A`} icon={PaperclipIcon} tip="top" onClick={() => files.current?.click()} className={cn("hover:bg-ink/6", quietUntilUsed)} />
            <input ref={files} type="file" multiple hidden onChange={(event) => { if (event.target.files) void attach(event.target.files); event.target.value = "" }} />
          </>
        )}
        <span className="flex-1" />
        {ready && !isNote && <IconButton label="Send and close" keys={`${mod} ⇧ Enter`} icon={SendCloseSign} tip="top" onClick={() => send({ close: true })} className="me-2.5 hover:bg-ink/6 max-md:me-1" />}
        <div className={cn("flex h-8 items-stretch rounded-full font-semibold transition-colors duration-150 max-md:h-10", ready ? "bg-brand text-brand-ink" : "text-ink-3")}>
          <button type="button" aria-disabled={!ready} onClick={() => send()} className={cn("rounded-s-full ps-3 pe-2.5 focus-ring", ready && "hover:opacity-85")}>
            {words}
          </button>
          <span aria-hidden="true" className={cn("my-2 w-px", ready && "bg-current/45")} />
          <DropdownMenu open={more} onOpenChange={setMore}>
            <DropdownMenuTrigger aria-label={`More ways to ${isNote ? "add it" : "send"}`} className="grid w-9 place-items-center rounded-e-full focus-ring max-md:w-10">
              <ChevronDownIcon size={14} play="none" strokeWidth={1.4} />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" data-density="comfortable" className={cn(look, popup, menuBox, "w-[285px] [&_[data-slot=dropdown-menu-item]]:min-h-8")} onCloseAutoFocus={backIfLost}>
              <DropdownMenuItem disabled={!ready} onSelect={() => send({ close: true })}>
                <SendCloseSign /> {words} and close <Keys signs={[mod, "⇧", "Enter"]} />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="pt-2 text-[13.5px] font-semibold">{words} and snooze</DropdownMenuLabel>
              {snoozeTimes(nowWall).map((time) => (
                <DropdownMenuItem key={time.name} disabled={!ready} onSelect={() => send({ until: time.at })} className="justify-between">
                  {time.name}
                  {time.name === "Tomorrow" ? <Keys signs={[mod, mac ? "⌥" : "Alt", "Enter"]} /> : <span className="text-[13px] text-ink-2">{aheadText(time.at, nowWall)}</span>}
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem disabled={!ready} onSelect={() => onWindow("send-snooze")}>
                Another time
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}

/* The tools show once the composer is in use. A finger has no hover, so there they are always on. */
const quietUntilUsed = "transition-opacity duration-150 md:opacity-0 md:group-focus-within/pen:opacity-100 md:group-hover/pen:opacity-100 aria-expanded:opacity-100"

function Names({ text, book, on }: { text: string; book: Book; on: boolean }) {
  if (!on || !text.includes("@")) return text
  const names = namesOf(book)
  return text.split(new RegExp(`(@(?:${names.join("|")}))`)).map((bit, n) =>
    n % 2 ? (
      <mark key={n} className="rounded-[4px] bg-(--at) text-transparent">
        {bit}
      </mark>
    ) : (
      bit
    )
  )
}

function EmojiGrid({ onPick }: { onPick: (sign: string) => void }) {
  const [words, setWords] = React.useState("")
  const shown = EMOJI.filter(([, text]) => text.includes(words.trim().toLowerCase()))
  return (
    <>
      <input aria-label="Find an emoji" placeholder="Find an emoji" value={words} onChange={(event) => setWords(event.target.value)} onKeyDown={(event) => event.key === "Enter" && shown[0] && onPick(shown[0][0])} className={cn(field, "mb-2")} />
      <div className="grid grid-cols-8">
        {shown.map(([sign, text]) => (
          <button key={sign} type="button" aria-label={text} onClick={() => onPick(sign)} className="grid h-[34px] place-items-center rounded-lg text-[19px] leading-none hover:bg-hover focus-ring">
            {sign}
          </button>
        ))}
      </div>
      {!shown.length && <p className="py-4 text-center text-ink-2">No emoji has that name.</p>}
    </>
  )
}

/* Starting a conversation. */

type NewConversationProps = {
  me: string
  customers: SupportCustomer[]
  now: number
  /** One that did not start. The form opens with what it had. */
  kept?: SupportConversation
  drafts: Record<string, Draft>
  /** Left or started. It gets the kept one the form opened with. */
  onDone: (kept?: SupportConversation, conversation?: SupportConversation) => void
}

function NewConversation({ me, customers, now, kept, drafts, onDone }: NewConversationProps) {
  const [was] = React.useState(kept)
  const [to, setTo] = React.useState<SupportCustomer | null>(() => customers.find((one) => one.id === was?.customer) ?? null)
  const [words, setWords] = React.useState("")
  const [at, setAt] = React.useState(0)
  const [channel, setChannel] = React.useState<SupportChannel>(was?.channel ?? "chat")
  const [subject, setSubject] = React.useState(was?.subject ?? "")
  const [typed, setText] = React.useState<string>()
  /* An answer written while it was starting goes under the first message. A note does not: this goes to the customer. */
  const later = was && drafts[was.id]?.kind === "reply" ? drafts[was.id].text : ""
  const text = typed ?? [was?.parts[0]?.text, later].filter(Boolean).join("\n\n")
  const leave = () => onDone(was)
  const id = React.useId()
  const body = React.useRef<HTMLTextAreaElement>(null)
  const search = words.trim().toLowerCase()
  const found = search ? customers.filter((one) => `${one.name} ${one.email ?? ""} ${one.company ?? ""}`.toLowerCase().includes(search)).slice(0, 7) : NONE
  const can = !!to && !!text.trim() && !(channel === "email" && !subject.trim())
  function choose(one?: SupportCustomer) {
    if (!one) return
    setTo(one)
    setWords("")
    setTimeout(() => body.current?.focus())
  }
  function start() {
    if (!to || !can) return
    const words = text.trim()
    onDone(was, {
      id: newId("conversation"),
      number: "New",
      customer: to.id,
      channel,
      title: subject.trim() || words.split(/[.!?\n]/)[0].slice(0, 60),
      ...(channel === "email" && { subject: subject.trim() }),
      status: "open",
      assignee: me,
      createdBy: me,
      parts: [{ id: newId("part"), kind: "reply", by: me, at: new Date(now).toISOString(), text: words }],
    })
  }
  const line = "flex min-h-12 items-center gap-3 border-b border-line-soft px-6 max-md:px-4"
  const bare = "min-w-0 flex-1 bg-transparent py-2 text-[14px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"
  return (
    <section aria-label="New conversation" className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center gap-1 border-b border-line-soft ps-6 pe-5 max-md:h-14 max-md:px-2">
        <h2 className="min-w-0 flex-1 truncate text-[20px] leading-7 font-semibold tracking-[-0.022em] max-md:ps-2 max-md:text-[17px]">New conversation</h2>
        <IconButton label="Leave it" icon={XIcon} onClick={leave} />
      </header>
      <div className={cn(line, "relative")}>
        <label htmlFor={`${id}-to`} className="w-16 text-ink-2">
          To
        </label>
        {to ? (
          <Chip label={to.name} onRemove={() => setTo(null)}>
            {to.name}
          </Chip>
        ) : (
          <input
            id={`${id}-to`}
            autoFocus
            role="combobox"
            aria-expanded={found.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={found.length ? `${id}-${at}` : undefined}
            autoComplete="off"
            placeholder="A name, a company or an email address"
            value={words}
            onChange={(event) => {
              setWords(event.target.value)
              setAt(0)
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault()
                setAt((old) => Math.min(Math.max(old + (event.key === "ArrowDown" ? 1 : -1), 0), Math.max(found.length - 1, 0)))
              } else if (event.key === "Enter") {
                event.preventDefault()
                choose(found[at])
              }
            }}
            className={bare}
          />
        )}
        {!to && !!search && (
          <ul id={`${id}-list`} role="listbox" aria-label="Customers" className="absolute start-[88px] end-6 top-[calc(100%-4px)] z-10 max-w-[420px] rounded-xl border border-line bg-popover p-1.5 shadow-(--elev-pop) max-md:start-4 max-md:end-4">
            {found.map((one, n) => (
              <li key={one.id} id={`${id}-${n}`} role="option" aria-selected={n === at} onPointerMove={() => setAt(n)} onPointerDown={(event) => { event.preventDefault(); choose(one) }} className={cn("flex h-11 cursor-default items-center gap-2.5 rounded-lg px-2", n === at && "bg-hover")}>
                <Face id={one.id} name={one.name} />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{one.name}</span>
                  <span className="block truncate text-[13px] text-ink-2">{[one.email, one.company].filter(Boolean).join(" · ")}</span>
                </span>
              </li>
            ))}
            {!found.length && <li className="px-2 py-2.5 text-ink-2">No customer has that name.</li>}
          </ul>
        )}
      </div>
      <div className={line}>
        <span id={`${id}-by`} className="w-16 text-ink-2">
          By
        </span>
        <div role="radiogroup" aria-labelledby={`${id}-by`} className="flex gap-1">
          {(["chat", "email", "sms"] as const).map((one) => (
            <button key={one} type="button" role="radio" aria-checked={channel === one} onClick={() => setChannel(one)} className={cn("h-7 rounded-full px-3 text-[13px] font-medium focus-ring max-md:h-10", channel === one ? "bg-brand text-brand-ink" : "hover:bg-hover")}>
              {CHANNELS[one].name}
            </button>
          ))}
        </div>
      </div>
      {channel === "email" && (
        <div className={line}>
          <label htmlFor={`${id}-subject`} className="w-16 text-ink-2">
            Subject
          </label>
          <input id={`${id}-subject`} value={subject} autoComplete="off" onChange={(event) => setSubject(event.target.value)} className={bare} />
        </div>
      )}
      <textarea
        ref={body}
        autoFocus={!!was}
        aria-label="Message"
        placeholder="What do you want to say?"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if ((event.metaKey || event.ctrlKey) && event.key === "Enter") start()
          else if (event.key === "Escape") leave()
        }}
        className="min-h-0 flex-1 resize-none bg-transparent px-6 py-4 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:px-4 max-md:text-[16px] max-md:leading-6"
      />
      <footer className="flex items-center gap-2 border-t border-line-soft px-6 py-3 max-md:px-4">
        <button type="button" disabled={!can} onClick={start} className={darkButton}>
          Start it
        </button>
        <button type="button" onClick={leave} className={softButton}>
          Leave it
        </button>
      </footer>
    </section>
  )
}

/* What stands in while the first load runs. */

function WaitingConversation() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-line-soft px-8">
        <Bone className="h-4 w-36" />
        <span className="ms-auto flex gap-1">
          {[0, 1, 2, 3].map((n) => (
            <Bone key={n} className="size-8" />
          ))}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-4 pt-[29px]">
        <Bone className="ms-8 h-24 w-3/4 rounded-xl" />
        <Bone className="ms-8 h-12 w-2/5 rounded-xl" />
        <Bone className="me-8 h-20 w-3/5 self-end rounded-xl" />
        <Bone className="ms-8 h-16 w-1/2 rounded-xl" />
      </div>
      <div className="mx-4 mb-4 h-[156px] rounded-2xl border border-line" />
    </div>
  )
}
function WaitingDetails() {
  return (
    <div aria-hidden="true" className="grid gap-5 px-6 pt-9">
      {["w-1/2", "w-4/5", "w-3/4", "w-1/3", "w-4/5", "w-2/3", "w-3/4", "w-2/5", "w-3/5"].map((width, n) => (
        <Bone key={n} className={width} />
      ))}
    </div>
  )
}
const TwoBubbles = () => (
  <svg viewBox="0 0 72 52" className="h-[52px] w-[72px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3h30a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H18l-8 7v-7a7 7 0 0 1-7-7V10a7 7 0 0 1 7-7Z" />
    <path d="M54 15h8a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7v7l-8-7H33a7 7 0 0 1-7-6" />
    <path d="M14 13h22M14 20h13" />
  </svg>
)

/* What is known about it. */

type Question = { id: string; question: string; answer?: SupportAnswer; error?: string }

function Details({
  conversation,
  customer,
  others,
  book,
  people,
  teams,
  tags,
  attributes,
  now,
  tab,
  hasAssistant,
  questions,
  folded,
  onFold,
  onTab,
  onHide,
  onAssign,
  onTeam,
  onValues,
  onCustomer,
  onOpen,
  onAsk,
  onUse,
  onSendDraft,
  onNavigate,
}: {
  conversation: SupportConversation
  customer?: SupportCustomer
  others: SupportConversation[]
  book: Book
  people: SupportPerson[]
  teams: SupportTeam[]
  tags: string[]
  attributes: SupportAttribute[]
  now: number
  tab: "details" | "assistant"
  hasAssistant: boolean
  questions: Question[]
  folded: Record<string, boolean>
  onFold: (id: string) => void
  onTab: (tab: "details" | "assistant") => void
  onHide: () => void
  onAssign?: (to: string | null) => void
  onTeam?: (to: string | null) => void
  onValues?: (values: Partial<SupportConversation>, text?: string) => void
  onCustomer?: (values: Partial<SupportCustomer>) => void
  onOpen: (id: string) => void
  onAsk: (question: string) => void
  onUse?: (text: string) => void
  onSendDraft?: (text: string) => void
  onNavigate?: (href: string) => void
}) {
  const [all, setAll] = React.useState(false)
  const id = React.useId()
  const who = conversation.assignee ? book.people.get(conversation.assignee) : undefined
  const team = conversation.team ? book.teams.get(conversation.team) : undefined
  const due = dueOf(conversation, now)
  const values = conversation.values ?? {}
  const setValue = onValues && ((key: string, value: string) => onValues({ values: { ...values, [key]: value } }, "Saved"))
  const rows = [
    <Line key="number" label="Number" value={conversation.number} />,
    <Line key="company" label="Company" value={customer?.company} icon={<BuildingIcon size={15} variant="solid" play="none" />} />,
    <Line key="channel" label="Came in by" value={CHANNELS[conversation.channel].name} />,
    ...attributes.map((one) => <Attribute key={one.id} attribute={one} value={values[one.id]} onChange={setValue && ((value) => setValue(one.id, value))} />),
  ]
  const section = (key: string, name: string, Icon: Sign, children: React.ReactNode) => (
    <Section key={key} id={key} name={name} icon={Icon} folded={!!folded[key]} onFold={onFold}>
      {children}
    </Section>
  )
  const tabOf = (one: "details" | "assistant", name: string) => (
    <button
      key={one}
      type="button"
      role="tab"
      id={`${id}-${one}`}
      aria-selected={tab === one}
      aria-controls={`${id}-panel`}
      tabIndex={tab === one ? 0 : -1}
      onClick={() => onTab(one)}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
        const next = one === "details" ? "assistant" : "details"
        onTab(next)
        document.getElementById(`${id}-${next}`)?.focus()
      }}
      className={cn("relative h-full pt-5 font-medium transition-colors duration-150 focus-ring-inset", tab === one ? "font-semibold text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-(--orange)" : "text-ink-2 hover:text-ink")}
    >
      {name}
    </button>
  )
  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-stretch border-b border-line-soft ps-6 pe-6">
        {hasAssistant ? (
          <div role="tablist" aria-label="About this conversation" className="flex gap-6">
            {tabOf("details", "Details")}
            {tabOf("assistant", "Assistant")}
          </div>
        ) : (
          <h2 className="self-center text-[16px] font-semibold">Details</h2>
        )}
        <IconButton label="Hide the details" keys="]" icon={PanelEndSign} onClick={onHide} className="ms-auto mt-6 -me-2 max-md:mt-3" />
      </header>
      {tab === "assistant" && hasAssistant ? (
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-assistant`} className="flex min-h-0 flex-1 flex-col">
          <Assistant name={customer?.name ?? "the customer"} questions={questions} book={book} onAsk={onAsk} onUse={onUse} onSend={onSendDraft} onNavigate={onNavigate} />
        </div>
      ) : (
        <div role={hasAssistant ? "tabpanel" : undefined} id={`${id}-panel`} aria-labelledby={hasAssistant ? `${id}-details` : undefined} tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto pb-4 outline-none [scrollbar-width:none]">
          <dl className="border-b border-line-soft px-6 pt-2 pb-[9px]">
            <Choice label="Assignee" name={who?.name ?? "Nobody"} sign={who ? <Face id={who.id} name={who.name} className="size-[18px] text-[10.5px]" /> : <NobodySign />} options={people.map((one) => ({ id: one.id, name: one.id === book.me ? `${one.name} (you)` : one.name, sign: <Face id={one.id} name={one.name} className="size-5 text-[11px]" /> }))} none="Nobody" value={conversation.assignee ?? undefined} onChange={onAssign} />
            {teams.length > 0 && (
              <Choice label="Team inbox" name={team?.name ?? "No team"} sign={team?.sign ? <span className="text-[14px] leading-none">{team.sign}</span> : <UsersIcon variant="solid" play="none" />} options={teams.map((one) => ({ id: one.id, name: one.name, sign: <span className="w-5 text-center text-[15px]">{one.sign ?? initials(one.name).slice(0, 1)}</span> }))} none="No team" value={conversation.team ?? undefined} onChange={onTeam} />
            )}
            {conversation.sla && due && (
              <div className="flex h-[31px] items-center">
                <dt className="w-[123px] shrink-0 text-ink-2">{conversation.sla.name}</dt>
                <dd className="flex items-center gap-2">
                  <Due due={due} />
                  <span className="text-[13px] text-ink-2">{due.late ? "late" : "left"}</span>
                </dd>
              </div>
            )}
            {conversation.status === "snoozed" && conversation.snoozedUntil && (
              <div className="flex h-[31px] items-center">
                <dt className="w-[123px] shrink-0 text-ink-2">Snoozed until</dt>
                <dd>{aheadText(toWall(Date.parse(conversation.snoozedUntil), book.zone), toWall(now, book.zone))}</dd>
              </div>
            )}
          </dl>
          {section(
            "links",
            "Tickets",
            TicketSign,
            <ul className="-mt-1.5 pb-[11px]">
              {LINKS.map(({ id: kind, one, many }) => (
                <li key={kind}>
                  <div className="flex h-[36.5px] items-center justify-between ps-6 pe-6 text-ink-2">
                    {many}
                    {onValues && (
                      <AddLink kind={kind} label={`Add: ${one.toLowerCase()}`} onAdd={(_, title) => onValues({ links: [...(conversation.links ?? []), { id: newId("link"), kind, title, status: "Submitted" }] }, "Ticket added")} className="size-6 bg-fill text-ink hover:bg-hover max-md:size-10">
                        <PlusIcon size={14} />
                      </AddLink>
                    )}
                  </div>
                  <ul className="grid grid-cols-1 gap-1.5 px-6 empty:hidden [&:not(:empty)]:pb-2">
                    {(conversation.links ?? NONE).filter((link) => link.kind === kind).map((link) => (
                      <LinkedRow key={link.id} link={link} onChange={onValues && ((status) => onValues({ links: conversation.links!.map((other) => (other.id === link.id ? { ...other, status } : other)) }, `${link.title}: ${status.toLowerCase()}`))} onRemove={onValues && (() => onValues({ links: conversation.links!.filter((other) => other.id !== link.id) }, "Ticket taken off"))} />
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
          {section(
            "attributes",
            "Conversation",
            MessageTextIcon,
            <>
              <dl className="px-6">{all ? rows : rows.slice(0, 7)}</dl>
              {rows.length > 7 && (
                <button type="button" aria-expanded={all} onClick={() => setAll((on) => !on)} className="mx-4 flex h-8 items-center rounded-md px-4 text-[13px] font-semibold hover:underline focus-ring max-md:h-10">
                  {all ? "See less" : "See all"}
                </button>
              )}
              <div className="mx-6 mt-1 border-t border-line-soft pt-3 pb-4">
                <p className="mb-1.5 text-ink-2">Topics</p>
                <Chips label="topic" values={conversation.topics ?? NONE} onChange={onValues && ((topics) => onValues({ topics }))} />
              </div>
            </>
          )}
          {section(
            "data",
            "Customer",
            UserIcon,
            <dl className="px-6 pb-3">
              <Line label="Name" value={customer?.name} />
              <Line label="Email" value={customer?.email} href={customer?.email && `mailto:${customer.email}`} />
              <Line label="Phone" value={customer?.phone} href={customer?.phone && `tel:${customer.phone.replace(/[^+\d]/g, "")}`} />
              <Line label="Place" value={customer?.location} />
              {customer?.timeZone && <Line label="Time there" value={clockText(toWall(now, customer.timeZone))} />}
              {customer?.data?.map((one) => <Line key={one.label} label={one.label} value={one.value} />)}
            </dl>
          )}
          {section(
            "recent",
            "Recent conversations",
            MessageIcon,
            others.length ? (
              <ul className="px-4 pb-3">
                {others
                  .sort((a, b) => activityOf(b) - activityOf(a))
                  .slice(0, 5)
                  .map((one) => (
                    <li key={one.id}>
                      <button type="button" onClick={() => onOpen(one.id)} className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-start hover:bg-fill focus-ring">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{one.title}</span>
                          <span className="mt-0.5 block truncate text-[13px] text-ink-2">{plain(lastWords(one)?.text ?? "")}</span>
                        </span>
                        <span className="shrink-0 text-end text-[13px] text-ink-2">
                          {STATUS[one.status]}
                          <span className="mt-0.5 block">{shortAgo(activityOf(one), now)}</span>
                        </span>
                      </button>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="px-6 pb-4 text-ink-2">This is the first one.</p>
            )
          )}
          {section("notes", "Notes on the customer", PencilIcon, <CustomerNotes customer={customer} book={book} now={now} onChange={onCustomer && ((notes) => onCustomer({ notes }))} />)}
          {section("user-tags", "Customer tags", TagIcon, <div className="px-6 pb-4"><Chips label="customer tag" values={customer?.tags ?? NONE} options={tags} onChange={onCustomer && ((next) => onCustomer({ tags: next }))} /></div>)}
          {section("tags", "Conversation tags", TagIcon, <div className="px-6 pb-4"><Chips label="tag" values={conversation.tags ?? NONE} options={tags} onChange={onValues && ((next) => onValues({ tags: next }))} /></div>)}
        </div>
      )}
    </div>
  )
}

function Section({ id, name, icon: Icon, folded, onFold, children }: { id: string; name: string; icon: Sign; folded: boolean; onFold: (id: string) => void; children: React.ReactNode }) {
  return (
    <section aria-label={name} className="border-b border-line-soft">
      <h3>
        <button type="button" aria-expanded={!folded} onClick={() => onFold(id)} className="flex h-[44px] w-full items-center gap-2 ps-6 pe-6 text-start font-semibold focus-ring-inset">
          <Icon variant="solid" play="none" />
          <span className="flex-1">{name}</span>
          <ChevronUpIcon size={14} play="none" strokeWidth={1.4} className={cn("me-px transition-transform duration-200", !folded && "rotate-180")} />
        </button>
      </h3>
      {!folded && <div className="animate-[linen-in_180ms_ease-out]">{children}</div>}
    </section>
  )
}

function Line({ label, value, href, icon }: { label: string; value?: string; href?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex min-h-8 items-center py-1 max-md:min-h-10">
      <dt className="w-[128px] shrink-0 truncate pe-2 text-ink-2">{label}</dt>
      <dd className="flex min-w-0 items-center gap-1.5">
        {value && icon}
        {value ? (
          href && isLink(href) ? (
            <a href={href} className="truncate rounded-sm text-link hover:underline focus-ring">
              {value}
            </a>
          ) : (
            <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>
          )
        ) : (
          <span className="text-ink-3">None</span>
        )}
      </dd>
    </div>
  )
}

/** The assignee or the team: a row that opens the list to pick from. */
function Choice({ label, name, sign, options, none, value, onChange }: { label: string; name: string; sign: React.ReactNode; options: { id: string; name: string; sign: React.ReactNode }[]; none: string; value?: string; onChange?: (id: string | null) => void }) {
  const inside = (
    <>
      <span className="grid size-[18px] shrink-0 place-items-center">{sign}</span>
      <span className="truncate">{name}</span>
    </>
  )
  return (
    <div className="flex h-[31px] items-center max-md:h-10">
      <dt className="w-[115px] shrink-0 text-ink-2">{label}</dt>
      <dd className="min-w-0">
        {onChange ? (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`${label}: ${name}`} className="flex h-7 max-w-full items-center gap-1.5 rounded-md px-1.5 hover:bg-fill focus-ring aria-expanded:bg-fill max-md:h-10">
              {inside}
            </DropdownMenuTrigger>
            <DropdownMenuContent data-density="comfortable" className={cn(look, popup, menuBox, "max-h-80 w-60 [&_[data-slot=dropdown-menu-checkbox-item]]:min-h-9")}>
              {options.map((option) => (
                <DropdownMenuCheckboxItem key={option.id} checked={option.id === value} onSelect={() => option.id !== value && onChange(option.id)}>
                  {option.sign} <span className="truncate">{option.name}</span>
                </DropdownMenuCheckboxItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={!value} onSelect={() => value && onChange(null)}>
                {none}
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <span className="flex items-center gap-1.5 px-1.5">{inside}</span>
        )}
      </dd>
    </div>
  )
}

/** A field of the conversation. One with options opens a menu, any other one is written in place. */
function Attribute({ attribute: { label, options }, value, onChange }: { attribute: SupportAttribute; value?: string; onChange?: (value: string) => void }) {
  /* After Enter or Escape the focus goes back to the value. */
  const [writing, setWriting] = React.useState<"no" | "yes" | "left">("no")
  const byKey = React.useRef(false)
  const shape = cn("-ms-1.5 flex h-7 min-w-0 max-w-full items-center rounded-md px-1.5 text-start hover:bg-fill focus-ring aria-expanded:bg-fill max-md:h-10", !value && "text-ink-2")
  const shown = <span className="truncate">{value || "+ Add"}</span>
  return (
    <div className="flex h-8 items-center max-md:h-10">
      <dt className="w-[128px] shrink-0 truncate pe-2 text-ink-2">{label}</dt>
      <dd className="min-w-0 flex-1">
        {!onChange ? (
          <span className="block truncate">{value || "None"}</span>
        ) : options ? (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label={`${label}: ${value || "empty"}`} className={shape}>
              {shown}
            </DropdownMenuTrigger>
            <DropdownMenuContent data-density="comfortable" className={cn(look, popup, menuBox, "max-h-80 w-52")}>
              {options.map((option) => (
                <DropdownMenuCheckboxItem key={option} checked={option === value} onSelect={() => onChange(option === value ? "" : option)}>
                  {option}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : writing === "yes" ? (
          <input
            autoFocus
            aria-label={label}
            defaultValue={value}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={(event) => {
              setWriting(byKey.current ? "left" : "no")
              if (event.target.value.trim() !== (value ?? "")) onChange(event.target.value.trim())
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== "Escape") return
              event.stopPropagation()
              event.preventDefault()
              byKey.current = true
              if (event.key === "Escape") event.currentTarget.value = value ?? ""
              event.currentTarget.blur()
            }}
            className="-ms-1.5 h-7 w-full rounded-md border border-(--focus) bg-field px-[5px] focus-ring-inset max-md:h-10 max-md:text-[16px]"
          />
        ) : (
          <button type="button" autoFocus={writing === "left"} aria-label={`${label}: ${value || "empty"}. Change it`} onClick={() => { byKey.current = false; setWriting("yes") }} className={shape}>
            {shown}
          </button>
        )}
      </dd>
    </div>
  )
}

function LinkedRow({ link, onChange, onRemove }: { link: SupportLink; onChange?: (status: LinkStatus) => void; onRemove?: () => void }) {
  const tone = link.status === "Resolved" ? "bg-(--live)" : link.status === "In progress" ? "bg-(--gold)" : "bg-(--edge)"
  return (
    <li className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-line ps-3 pe-1">
      <span className="min-w-0 flex-1 truncate font-medium">{link.title}</span>
      {onChange ? (
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`${link.title}: ${link.status}`} className="flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2 text-[13px] hover:bg-fill focus-ring aria-expanded:bg-fill max-md:h-9">
            <span aria-hidden="true" className={cn("size-2 rounded-full", tone)} />
            {link.status}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, popup, menuBox)}>
            {LINK_STATUS.map((status) => (
              <DropdownMenuCheckboxItem key={status} checked={status === link.status} onSelect={() => status !== link.status && onChange(status)}>
                {status}
              </DropdownMenuCheckboxItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={onRemove}>
              <TrashIcon play="none" /> Take it off
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <span className="pe-2 text-[13px] text-ink-2">{link.status}</span>
      )}
    </li>
  )
}

/** Words on tiles, and a plus that takes one from the list or a new one. */
function Chips({ label, values, options = NONE, onChange }: { label: string; values: string[]; options?: string[]; onChange?: (values: string[]) => void }) {
  const [open, setOpen] = React.useState(false)
  const [words, setWords] = React.useState("")
  const search = words.trim()
  const shown = options.filter((option) => !values.includes(option) && option.toLowerCase().includes(search.toLowerCase())).slice(0, 8)
  const isNew = !!search && ![...options, ...values].some((option) => option.toLowerCase() === search.toLowerCase())
  function add(value: string) {
    if (value && !values.includes(value)) onChange?.([...values, value])
    setWords("")
    setOpen(false)
  }
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {values.map((value) => (
        <Chip key={value} label={value} onRemove={onChange && (() => onChange(values.filter((other) => other !== value)))}>
          {value}
        </Chip>
      ))}
      {onChange ? (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger aria-label={`Add a ${label}`} className="grid size-6 place-items-center rounded-full bg-fill hover:bg-hover focus-ring aria-expanded:bg-hover max-md:size-10">
            <PlusIcon size={14} />
          </PopoverTrigger>
          <PopoverContent aria-label={`Add a ${label}`} align="start" data-density="comfortable" className={cn(look, popup, "w-60 p-1.5")}>
            <input
              aria-label={`Find or write a ${label}`}
              placeholder={`Find or write a ${label}`}
              value={words}
              onChange={(event) => setWords(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return
                event.preventDefault()
                add(shown.find((option) => option.toLowerCase() === search.toLowerCase()) ?? (isNew ? search : shown[0]))
              }}
              className={field}
            />
            <ul className="mt-1 empty:hidden">
              {shown.map((option) => (
                <li key={option}>
                  <button type="button" onClick={() => add(option)} className="flex h-8 w-full items-center rounded-lg px-2 text-start hover:bg-hover focus-ring-inset max-md:h-10">
                    {option}
                  </button>
                </li>
              ))}
              {isNew && (
                <li>
                  <button type="button" onClick={() => add(search)} className="flex h-8 w-full items-center gap-1.5 rounded-lg px-2 text-start hover:bg-hover focus-ring-inset max-md:h-10">
                    <PlusIcon size={13} play="none" /> Add &quot;{search}&quot;
                  </button>
                </li>
              )}
            </ul>
          </PopoverContent>
        </Popover>
      ) : (
        !values.length && <span className="text-ink-2">None</span>
      )}
    </div>
  )
}

function CustomerNotes({ customer, book, now, onChange }: { customer?: SupportCustomer; book: Book; now: number; onChange?: (notes: NonNullable<SupportCustomer["notes"]>) => void }) {
  const [text, setText] = React.useState("")
  const notes = customer?.notes ?? NONE
  function add() {
    if (!text.trim()) return
    onChange?.([{ id: newId("note"), by: book.me, at: new Date(now).toISOString(), text: text.trim() }, ...notes])
    setText("")
  }
  return (
    <div className="px-6 pb-4">
      {onChange && (
        <div className="mb-3 rounded-lg border border-(--edge) bg-field focus-within:border-(--focus)">
          <textarea aria-label="A note on the customer" rows={2} placeholder="Good to know next time" value={text} onChange={(event) => setText(event.target.value)} onKeyDown={(event) => (event.metaKey || event.ctrlKey) && event.key === "Enter" && add()} className="block w-full resize-none bg-transparent px-2.5 pt-2 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]" />
          {text.trim() && (
            <div className="flex justify-end p-1.5">
              <button type="button" onClick={add} className={cn(darkButton, "h-7 text-[13px]")}>
                Keep it
              </button>
            </div>
          )}
        </div>
      )}
      <ul className="grid gap-2">
        {notes.map((note) => (
          <li key={note.id} className="rounded-lg bg-(--note) px-3 py-2.5">
            <p className="[overflow-wrap:anywhere]">{note.text}</p>
            <p className="mt-1 text-[13px] text-(--note-ink)">
              {book.people.get(note.by)?.name ?? "A teammate"} • {ago(note.at, now)}
            </p>
          </li>
        ))}
      </ul>
      {!notes.length && !onChange && <p className="text-ink-2">None</p>}
    </div>
  )
}

/* The assistant. */

const ASKS = ["What happened so far?", "Write an answer for me", "Which article explains this?", "Did we solve this before?"]

function Assistant({ name, questions, book, onAsk, onUse, onSend, onNavigate }: { name: string; questions: Question[]; book: Book; onAsk: (question: string) => void; onUse?: (text: string) => void; onSend?: (text: string) => void; onNavigate?: (href: string) => void }) {
  const [text, setText] = React.useState("")
  const box = React.useRef<HTMLDivElement>(null)
  const last = questions[questions.length - 1]
  const waits = !!last && !last.answer && !last.error
  React.useEffect(() => {
    const at = box.current
    const newest = at?.lastElementChild
    if (at && newest) at.scrollTop += newest.getBoundingClientRect().top - at.getBoundingClientRect().top - 20
  }, [questions.length])
  function ask(question: string) {
    if (!question.trim() || waits) return
    onAsk(question.trim())
    setText("")
  }
  return (
    <>
      <div ref={box} aria-live="polite" className="min-h-0 flex-1 overflow-y-auto px-6 py-5 [scrollbar-width:thin]">
        {!questions.length && (
          <div className="flex h-full flex-col justify-center pb-6">
            <SparklesIcon size={26} variant="solid" play="none" className="mx-auto mb-3" />
            <p className="text-center text-[16px] leading-5 font-semibold">Ask about this conversation</p>
            <p className="mx-auto mt-1.5 mb-5 max-w-[30ch] text-center text-ink-2">It reads what was said, your articles and older conversations, and says where it found it.</p>
            <ul className="grid gap-1.5">
              {ASKS.map((question) => (
                <li key={question}>
                  <button type="button" onClick={() => ask(question)} className="flex min-h-10 w-full items-center gap-2 rounded-xl border border-line px-3.5 text-start font-medium transition-colors duration-150 hover:bg-fill focus-ring">
                    {question}
                    <ArrowUpIcon size={13} play="none" className="ms-auto shrink-0 rotate-45 text-ink-2" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {questions.map((one) => (
          <article key={one.id} className="mb-7 animate-[linen-in_220ms_ease-out] last:mb-0">
            <h3 className="mb-3 text-[16px] leading-[22px] font-semibold">{one.question}</h3>
            {one.answer ? <Answered answer={one.answer} name={name} book={book} onUse={onUse} onSend={onSend} onNavigate={onNavigate} /> : one.error ? (
              <p className="text-danger-ink">
                {one.error}{" "}
                <button type="button" onClick={() => ask(one.question)} className="rounded-sm font-medium underline underline-offset-2 focus-ring">
                  Ask again
                </button>
              </p>
            ) : (
              <div role="status">
                <p className="mb-3.5 flex items-center gap-2 text-[13px] text-ink-2">
                  Reading the conversation and your articles <Dots />
                </p>
                <Bone className="mb-3 w-full" />
                <Bone className="mb-3 w-11/12" />
                <Bone className="w-3/5" />
              </div>
            )}
          </article>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          ask(text)
        }}
        className="mx-4 mb-4 flex shrink-0 items-end gap-1.5 rounded-2xl border border-(--edge) bg-field p-1.5 ps-3.5 focus-within:border-(--focus) focus-within:shadow-[0_0_0_1px_var(--focus)]"
      >
        <textarea
          rows={1}
          aria-label="Ask the assistant"
          placeholder={questions.length ? "Ask something else" : "Ask a question"}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            ask(text)
          }}
          className="max-h-32 min-h-8 flex-1 resize-none bg-transparent py-[7px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 [field-sizing:content] placeholder:text-ink-3 max-md:min-h-10 max-md:text-[16px] max-md:leading-6"
        />
        <button type="submit" aria-label="Ask" disabled={!text.trim() || waits} className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-brand-ink transition-opacity duration-150 focus-ring disabled:opacity-35 max-md:size-10">
          <ArrowUpIcon />
        </button>
      </form>
    </>
  )
}

function Answered({ answer, name, book, onUse, onSend, onNavigate }: { answer: SupportAnswer; name: string; book: Book; onUse?: (text: string) => void; onSend?: (text: string) => void; onNavigate?: (href: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const sources = answer.sources ?? NONE
  return (
    <div className="grid animate-[linen-in_260ms_ease-out] gap-3.5">
      <div className="grid gap-2 leading-5">
        <Rich text={answer.text} book={book} onNavigate={onNavigate} />
      </div>
      {sources.length > 0 && (
        <div>
          <button type="button" aria-expanded={open} onClick={() => setOpen((on) => !on)} className="-ms-2 flex h-8 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium text-ink-2 hover:bg-fill hover:text-ink focus-ring max-md:h-10">
            <BookOpenIcon size={14} play="none" />
            {sources.length === 1 ? "1 source" : `${sources.length} sources`}
            <ChevronRightIcon size={13} play="none" className={cn("transition-transform duration-200", open ? "rotate-90" : "rtl:-scale-x-100")} />
          </button>
          {open && (
            <ol className="mt-1 grid animate-[linen-in_180ms_ease-out] gap-1.5">
              {sources.map((source, n) => {
                const inside = (
                  <>
                    {source.kind === "conversation" ? <MessageTextIcon size={15} play="none" className="mt-0.5 shrink-0" /> : <FileTextIcon size={15} play="none" className="mt-0.5 shrink-0" />}
                    <span className="min-w-0">
                      <span className="block font-medium">{source.title}</span>
                      {source.text && <span className="mt-0.5 block text-[13px] text-ink-2">{source.text}</span>}
                    </span>
                  </>
                )
                const shape = "flex gap-2.5 rounded-lg border border-line px-3 py-2.5"
                return (
                  <li key={n}>
                    {source.href && isLink(source.href) ? (
                      <a href={source.href} onClick={(event) => followLink(event, source.href!, onNavigate)} className={cn(shape, "hover:bg-fill focus-ring")}>
                        {inside}
                      </a>
                    ) : (
                      <span className={shape}>{inside}</span>
                    )}
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      )}
      {answer.draft && (
        <div className="rounded-xl border border-line-strong">
          <p className="flex items-center gap-1.5 px-3.5 pt-3 text-[13px] font-medium text-ink-2">
            <ReplyIcon size={13} play="none" /> An answer you can send
          </p>
          <div className="px-3.5 pt-2 pb-3 leading-5">
            <Rich text={answer.draft} book={book} onNavigate={onNavigate} />
          </div>
          {(onUse || onSend) && (
            <div className="flex justify-end gap-1.5 border-t border-line-soft p-2">
              {onUse && (
                <button type="button" onClick={() => onUse(answer.draft!)} className={softButton}>
                  <PencilIcon size={13} play="none" /> Edit
                </button>
              )}
              {onSend && (
                <button type="button" disabled={sent} onClick={() => { setSent(true); onSend(answer.draft!) }} className={darkButton}>
                  {sent ? "Sent" : `Send to ${name.split(" ")[0]}`}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* The dashboard. Every number comes from the conversations. */

function Dashboard({ conversations, book, people, teams, now, loading, error, onRetry, onGo, onOpen, onMenu }: { conversations: SupportConversation[]; book: Book; people: SupportPerson[]; teams: SupportTeam[]; now: number; loading: boolean; error?: string; onRetry?: () => void; onGo: (place: SupportPlace, status?: Shown) => void; onOpen: (id: string) => void; onMenu: () => void }) {
  const [days, setDays] = React.useState<1 | 7>(1)
  const real = conversations.filter((one) => !one.spam)
  const open = real.filter((one) => one.status === "open")
  const waits = open.map((one) => ({ one, since: waitingSince(one) })).filter(({ since }) => since > 0)
  const nowWall = toWall(now, book.zone)
  const today = (at: string) => dayOf(toWall(Date.parse(at), book.zone)) === dayOf(nowWall)
  const closedToday = real.filter((one) => one.status === "closed" && one.parts.some((part) => today(part.at)))
  const firsts = real.flatMap((one) => {
    const from = one.parts.find((part) => part.kind === "customer")
    const to = from && one.parts.find((part) => part.kind === "reply" && part.by && Date.parse(part.at) > Date.parse(from.at))
    return from && to ? [(Date.parse(to.at) - Date.parse(from.at)) / MINUTE] : []
  }).sort((a, b) => a - b)
  const middle = firsts[Math.floor(firsts.length / 2)]
  const due = open.map((one) => ({ one, due: dueOf(one, now) })).filter(({ due }) => !!due).sort((a, b) => Date.parse(a.one.sla!.dueAt) - Date.parse(b.one.sla!.dueAt)).slice(0, 5)
  const started = real.map((one) => toWall(Date.parse(one.parts[0]?.at ?? ""), book.zone))
  const bars = days === 1
    ? Array.from({ length: 12 }, (_, n) => {
        const from = (Math.floor(nowWall / HOUR) - 11 + n) * HOUR
        return { label: hourText(from), name: `${hourText(from)} to ${hourText(from + HOUR)}`, count: started.filter((at) => at >= from && at < from + HOUR).length }
      })
    : Array.from({ length: 7 }, (_, n) => {
        const day = dayOf(nowWall) - 6 + n
        return { label: dayText(day), name: dayText(day), count: started.filter((at) => dayOf(at) === day).length }
      })
  const most = Math.max(4, Math.ceil(Math.max(...bars.map((bar) => bar.count)) / 4) * 4)
  const tiles: { name: string; value: string; text: string; go?: () => void }[] = [
    { name: "Open", value: String(open.length), text: `${open.filter((one) => one.unread).length} not read`, go: () => onGo("all", "open") },
    { name: "Waiting for us", value: String(waits.length), text: waits.length ? `Longest ${shortAgo(Math.min(...waits.map(({ since }) => since)), now)}` : "Nobody waits", go: () => onGo("all", "open") },
    { name: "Nobody has it", value: String(open.filter((one) => !one.assignee).length), text: "Open and not assigned", go: () => onGo("unassigned", "open") },
    { name: "Snoozed", value: String(real.filter((one) => one.status === "snoozed").length), text: "Back on their own", go: () => onGo("all", "snoozed") },
    { name: "Closed today", value: String(closedToday.length), text: "By the whole team", go: () => onGo("all", "closed") },
    { name: "First answer", value: middle === undefined ? "None" : middle < 60 ? `${Math.max(1, Math.round(middle))}m` : `${Math.round(middle / 6) / 10}h`, text: "Half of them are faster" },
  ]
  const card = "rounded-lg border border-line bg-surface"
  const th = "h-9 px-3 text-start text-[13px] font-medium text-ink-2 first:ps-5 last:pe-5"
  const td = "h-11 border-t border-line-soft px-3 first:ps-5 last:pe-5 tabular-nums"
  return (
    <section aria-label="Dashboard" className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center gap-2 border-b border-line-soft ps-6 pe-5 max-md:h-14 max-md:px-2">
        <IconButton label="Inboxes" icon={MenuIcon} onClick={onMenu} className="lg:hidden" />
        <h2 className="flex-1 truncate text-[20px] leading-7 font-semibold tracking-[-0.022em]">Dashboard</h2>
        <p className="flex items-center gap-1.5 text-[13px] text-ink-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-(--live)" /> Live, {clockText(nowWall)}
        </p>
      </header>
      {error ? (
        <Failed error={error} onRetry={onRetry} />
      ) : loading ? (
        <div aria-hidden="true" className="grid grid-cols-3 gap-3 p-6 max-md:grid-cols-2 max-md:p-3">
          {Array.from({ length: 6 }, (_, n) => (
            <Bone key={n} className="h-[118px] rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto p-6 [scrollbar-width:thin] max-md:p-3">
          <div className="mx-auto grid max-w-[1140px] gap-3">
            <ul className="grid grid-cols-6 gap-3 max-xl:grid-cols-3 max-md:grid-cols-2">
              {tiles.map((tile) => {
                const inside = (
                  <>
                    <span className="block text-[14px] font-semibold">{tile.name}</span>
                    <span className="mt-4 block text-[30px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{tile.value}</span>
                    <span className="mt-1.5 block truncate text-[13px] text-ink-2">{tile.text}</span>
                  </>
                )
                return (
                  <li key={tile.name} className="min-w-0">
                    {tile.go ? (
                      <button type="button" onClick={tile.go} className={cn(card, "w-full px-4 pt-3.5 pb-4 text-start transition-colors duration-150 hover:bg-fill focus-ring")}>
                        {inside}
                      </button>
                    ) : (
                      <div className={cn(card, "px-4 pt-3.5 pb-4")}>{inside}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-3 max-lg:grid-cols-1">
              <figure className={cn(card, "px-5 pt-4 pb-4")}>
                <figcaption className="flex items-center justify-between font-semibold">
                  New conversations
                  <span role="group" aria-label="Time" className="flex rounded-full bg-fill p-0.5">
                    {([1, 7] as const).map((one) => (
                      <button key={one} type="button" aria-pressed={days === one} onClick={() => setDays(one)} className={cn("h-6 rounded-full px-2.5 text-[13px] focus-ring max-md:h-9 max-md:px-3.5", days === one ? "bg-(--on) shadow-(--lift)" : "font-medium text-ink-2 hover:text-ink")}>
                        {one === 1 ? "12 hours" : "7 days"}
                      </button>
                    ))}
                  </span>
                </figcaption>
                <div className="relative mt-5 flex h-[184px] items-end gap-[3%] ps-8 pb-6">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <span key={n} aria-hidden="true" className="absolute start-0 end-0 flex items-center gap-2 text-[12px] leading-none text-ink-2 tabular-nums" style={{ bottom: `calc(24px + (100% - 24px) * ${(n / 4) * 0.94} - 6px)` }}>
                      <span className="w-6 text-end">{(most / 4) * n}</span>
                      <span className="h-px flex-1 bg-line-soft" />
                    </span>
                  ))}
                  <ul key={days} className="relative flex h-full flex-1 items-end gap-[3%]">
                    {bars.map((bar, n) => (
                      <li key={n} title={`${bar.name}: ${bar.count}`} className="group/bar relative flex h-full flex-1 items-end">
                        <span className="sr-only">
                          {bar.name}: {bar.count}
                        </span>
                        <span aria-hidden="true" className="w-full origin-bottom animate-[linen-bar_420ms_cubic-bezier(0.22,1,0.36,1)_backwards] rounded-t-[4px] bg-(--bars) transition-opacity duration-150 group-hover/bar:opacity-80" style={{ height: `${(bar.count / most) * 94}%`, animationDelay: `${n * 18}ms` }} />
                        <span aria-hidden="true" className={cn("absolute inset-x-[-40%] top-full pt-2 text-center text-[12px] leading-none whitespace-nowrap text-ink-2", days === 1 && n % 2 === 0 && "max-md:hidden", days === 1 && n % 2 === 1 && "md:max-xl:hidden")}>
                          {bar.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </figure>
              <section aria-label="Due next" className={cn(card, "pt-4 pb-2")}>
                <h3 className="flex h-7 items-center px-5 font-semibold">Due next</h3>
                {due.length ? (
                  <ul className="px-3">
                    {due.map(({ one, due }) => (
                      <li key={one.id}>
                        <button type="button" onClick={() => onOpen(one.id)} className="flex h-[38px] w-full items-center gap-2 rounded-lg px-2 text-start hover:bg-fill focus-ring max-md:h-11">
                          <Face id={one.customer} name={book.customers.get(one.customer)?.name ?? "?"} className="size-5 text-[11px]" />
                          <span className="min-w-0 flex-1 truncate">{one.title}</span>
                          <Due due={due!} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-5 pt-2 pb-4 text-ink-2">Nothing is due. Every promise is kept.</p>
                )}
              </section>
            </div>
            <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-3 max-lg:grid-cols-1">
              <div className={cn(card, "overflow-x-auto pt-3 pb-1")}>
                <table className="w-full">
                  <caption className="px-5 pt-1 pb-1 text-start font-semibold">Teammates</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={th}>Name</th>
                      <th scope="col" className={th}>Open</th>
                      <th scope="col" className={th}>Waiting</th>
                      <th scope="col" className={cn(th, "whitespace-nowrap")}>Closed today</th>
                    </tr>
                  </thead>
                  <tbody>
                    {people.map((one) => (
                      <tr key={one.id}>
                        <th scope="row" className={cn(td, "text-start font-medium")}>
                          <button type="button" onClick={() => onGo(`person:${one.id}`)} className="flex max-w-full items-center gap-2 rounded-md focus-ring hover:underline">
                            <span className="relative">
                              <Face id={one.id} name={one.name} />
                              <Presence away={one.away} className="absolute -end-0.5 -bottom-0.5 border-surface" />
                            </span>
                            <span className="truncate">{one.name}</span>
                            {one.away && <span className="font-normal text-ink-2">Away</span>}
                          </button>
                        </th>
                        <td className={td}>{open.filter((other) => other.assignee === one.id).length}</td>
                        <td className={td}>{waits.filter(({ one: other }) => other.assignee === one.id).length}</td>
                        <td className={td}>{closedToday.filter((other) => other.assignee === one.id).length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={cn(card, "self-start pt-3 pb-1")}>
                <table className="w-full">
                  <caption className="px-5 pt-1 pb-1 text-start font-semibold">Team inboxes</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={th}>Team</th>
                      <th scope="col" className={th}>Open</th>
                      <th scope="col" className={cn(th, "whitespace-nowrap")}>Longest wait</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teams.map((team) => {
                      const theirs = waits.filter(({ one }) => one.team === team.id)
                      return (
                        <tr key={team.id}>
                          <th scope="row" className={cn(td, "text-start font-medium")}>
                            <button type="button" onClick={() => onGo(`team:${team.id}`)} className="rounded-md focus-ring hover:underline">
                              <span aria-hidden="true" className="me-2">{team.sign}</span>
                              {team.name}
                            </button>
                          </th>
                          <td className={td}>{open.filter((one) => one.team === team.id).length}</td>
                          <td className={td}>{theirs.length ? shortAgo(Math.min(...theirs.map(({ since }) => since)), now) : "None"}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* The windows: one field, one list, and a key for every line. */

type Entry = { id: string; name: string; group?: string; sign?: React.ReactNode; hint?: string; keys?: string[]; on?: boolean; run: () => void }

function Windows({
  win,
  commands,
  conversations,
  macros,
  people,
  teams,
  tags,
  views,
  counts,
  customer,
  me,
  mac,
  nowWall,
  onOpen,
  onClose,
  onClosed,
  onMacro,
  onSnooze,
  onAssign,
  onTeam,
  onTag,
  onGo,
  onPage,
}: {
  win: { kind: WindowKind; open: boolean; from?: WindowKind }
  commands: Command[]
  conversations: SupportConversation[]
  macros: SupportMacro[]
  people: SupportPerson[]
  teams: SupportTeam[]
  tags: string[]
  views: SupportView[]
  counts: Record<string, number>
  customer?: SupportCustomer
  me?: SupportPerson
  mac: boolean
  nowWall: number
  onOpen: (kind: WindowKind, from?: WindowKind) => void
  onClose: () => void
  onClosed: () => void
  onMacro: (macro: SupportMacro) => void
  onSnooze: (wall: number) => void
  onAssign: (to: string | null) => void
  onTeam: (to: string | null) => void
  onTag: (tag: string) => void
  onGo: (place: SupportPlace) => void
  onPage: (page: LinenSupportPage) => void
}) {
  const [calendar, setCalendar] = React.useState(false)
  const { kind } = win
  const title = { commands: "Commands", macros: "Ready answers", snooze: "Snooze until", "send-snooze": "Send, and come back", assign: "Assign to", team: "Move to a team", tag: "Tag", go: "Go to", shortcuts: "Keyboard shortcuts" }[kind]
  const about = conversations.length > 1 ? `${conversations.length} conversations` : undefined
  const done = (then: () => void) => () => {
    onClose()
    then()
  }
  const isSnooze = kind === "snooze" || kind === "send-snooze"
  function leave(open: boolean) {
    if (open) return
    /* Escape goes back one page first. */
    if (calendar) return setCalendar(false)
    if (win.from) return onOpen(win.from)
    onClose()
  }
  const every = (test: (one: SupportConversation) => boolean) => conversations.length > 0 && conversations.every(test)
  const lines: Entry[] =
    kind === "commands"
      ? commands.filter((one) => !one.off && !one.quiet).map((one) => ({
          id: one.id,
          name: one.name,
          group: one.group,
          sign: <one.icon play="none" />,
          keys: one.keys ? keySigns(one.keys, mac) : undefined,
          /* The ones that open a window of their own stay in this one. */
          run: ["macro", "assign", "team", "snooze", "tag", "go", "shortcuts"].includes(one.id) ? one.run : done(one.run),
        }))
      : isSnooze
        ? [...snoozeTimes(nowWall).map((one) => ({ id: one.name, name: one.name, hint: aheadText(one.at, nowWall), sign: <ClockIcon play="none" />, run: done(() => onSnooze(one.at)) })), { id: "custom", name: "Pick a day and a time", sign: <MoonIcon play="none" />, run: () => setCalendar(true) }]
        : kind === "assign"
          ? [
              ...people.map((one) => ({ id: one.id, name: one.id === me?.id ? `${one.name} (you)` : one.name, hint: one.away ? "Away" : undefined, sign: <Face id={one.id} name={one.name} />, on: every((other) => other.assignee === one.id), run: done(() => onAssign(one.id)) })),
              { id: "nobody", name: "Nobody", sign: <NobodySign />, on: every((other) => !other.assignee), run: done(() => onAssign(null)) },
            ]
          : kind === "team"
            ? [
                ...teams.map((one) => ({ id: one.id, name: one.name, sign: <span className="text-[16px] leading-none">{one.sign ?? initials(one.name).slice(0, 1)}</span>, on: every((other) => other.team === one.id), run: done(() => onTeam(one.id)) })),
                { id: "none", name: "No team", sign: <UsersIcon play="none" />, on: every((other) => !other.team), run: done(() => onTeam(null)) },
              ]
            : kind === "tag"
              ? tags.map((tag) => ({ id: tag, name: tag, sign: <TagIcon play="none" />, on: every((one) => !!one.tags?.includes(tag)), run: done(() => onTag(tag)) }))
              : kind === "go"
                ? [
                    ...([["mine", "Your inbox", InboxIcon], ["mentions", "Mentions", AtSignIcon], ["created", "Started by you", PencilIcon], ["all", "All", UsersIcon], ["unassigned", "Unassigned", NobodySign], ["spam", "Spam", CircleAlertIcon]] as [SupportPlace, string, Sign][]).map(([id, name, Icon]) => ({ id, name, group: "Inboxes", hint: String(counts[id] ?? 0), sign: <Icon play="none" />, run: done(() => onGo(id)) })),
                    { id: "dashboard", name: "Dashboard", group: "Inboxes", sign: <BarChartIcon play="none" />, run: done(() => onPage("dashboard")) },
                    ...teams.map((one) => ({ id: `team:${one.id}`, name: one.name, group: "Team inboxes", hint: String(counts[`team:${one.id}`] ?? 0), sign: <span className="text-[15px] leading-none">{one.sign}</span>, run: done(() => onGo(`team:${one.id}`)) })),
                    ...people.map((one) => ({ id: `person:${one.id}`, name: one.name, group: "Teammates", hint: String(counts[`person:${one.id}`] ?? 0), sign: <Face id={one.id} name={one.name} className="size-5 text-[11px]" />, run: done(() => onGo(`person:${one.id}`)) })),
                    ...views.map((one) => ({ id: `view:${one.id}`, name: one.name, group: "Views", hint: String(counts[`view:${one.id}`] ?? 0), sign: <span className="text-[15px] leading-none">{one.sign ?? "•"}</span>, run: done(() => onGo(`view:${one.id}`)) })),
                  ]
                : []
  const typed = isSnooze
    ? (words: string): Entry[] => {
        const at = readWhen(words, nowWall)
        return at ? [{ id: "typed", name: capital(words.trim()), hint: aheadText(at, nowWall), sign: <ClockIcon play="none" />, run: done(() => onSnooze(at)) }] : NONE
      }
    : kind === "tag"
      ? (words: string): Entry[] => (tags.some((tag) => tag.toLowerCase() === words.trim().toLowerCase()) ? NONE : [{ id: "new", name: `New tag "${words.trim()}"`, sign: <PlusIcon play="none" />, run: done(() => onTag(words.trim())) }])
      : undefined
  const holds = { commands: "What do you want to do?", macros: "Find a ready answer", snooze: "Until when? Try fri 2pm or in 3 days", "send-snooze": "Until when? Try fri 2pm or in 3 days", assign: "Find a teammate", team: "Find a team", tag: "Find or write a tag", go: "Find an inbox", shortcuts: "" }[kind]
  return (
    <Dialog open={win.open} onOpenChange={leave}>
      <DialogContent
        showCloseButton={false}
        data-density="comfortable"
        data-linen-motion=""
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          setCalendar(false)
          onClosed()
        }}
        className={cn(look, popup, "top-5 gap-0 overflow-hidden bg-popover p-0", isSnooze && calendar ? "sm:max-w-[430px]" : kind === "shortcuts" ? "max-h-[min(640px,calc(100dvh-2rem))] sm:max-w-[700px]" : "h-[400px] sm:max-w-[640px]", "max-sm:mt-3")}
      >
        <DialogTitle className={cn("sr-only", kind === "shortcuts" && "not-sr-only border-b border-line-soft px-6 py-4 text-[18px]")}>{title}</DialogTitle>
        <DialogDescription className="sr-only">Type to find a line. The arrows move, Enter picks, Escape goes back.</DialogDescription>
        {kind === "shortcuts" ? (
          <Shortcuts commands={commands} mac={mac} />
        ) : isSnooze && calendar ? (
          <PickTime nowWall={nowWall} onBack={() => setCalendar(false)} onPick={(wall) => { onClose(); onSnooze(wall) }} />
        ) : kind === "macros" ? (
          <Macros key="macros" macros={macros} customer={customer} me={me} placeholder={holds} onPick={onMacro} />
        ) : (
          <Palette key={kind} title={title} about={about} lines={lines} typed={typed} placeholder={holds} />
        )}
      </DialogContent>
    </Dialog>
  )
}

const has = (text: string, words: string) => words.toLowerCase().split(/\s+/).every((word) => text.toLowerCase().includes(word))

/** The field and what goes with it: the arrows move through the lines while the field keeps the focus. */
function useLines(count: number, run: (index: number) => void) {
  const [at, setAt] = React.useState(0)
  const id = React.useId()
  const box = React.useRef<HTMLUListElement>(null)
  const now = Math.min(at, Math.max(count - 1, 0))
  function move(to: number) {
    setAt(to)
    box.current?.querySelector(`[data-line="${to}"]`)?.scrollIntoView({ block: "nearest" })
  }
  return {
    at: now,
    setAt,
    box,
    lineId: (n: number) => `${id}-${n}`,
    input: {
      role: "combobox" as const,
      autoFocus: true,
      autoComplete: "off",
      "aria-expanded": true,
      "aria-controls": id,
      "aria-activedescendant": count ? `${id}-${now}` : undefined,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === "ArrowDown") move((now + 1) % Math.max(count, 1))
        else if (event.key === "ArrowUp") move((now - 1 + count) % Math.max(count, 1))
        else if (event.key === "Enter") run(now)
        else return
        event.preventDefault()
      },
    },
    list: { id, role: "listbox" as const },
  }
}

const windowField = "h-[52px] w-full shrink-0 border-b border-line-soft bg-transparent px-6 text-[17px] text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3"

function Foot({ about }: { about?: string }) {
  return (
    <p aria-hidden="true" className="flex h-10 shrink-0 items-center gap-4 border-t border-line-soft px-6 text-[12.5px] text-ink-2 max-sm:hidden">
      <span className="flex items-center gap-1.5">
        <Keys signs={["↑", "↓"]} /> to move
      </span>
      <span className="flex items-center gap-1.5">
        <Keys signs={["Enter"]} /> to pick
      </span>
      <span className="flex items-center gap-1.5">
        <Keys signs={["Esc"]} /> to go back
      </span>
      {about && <span className="ms-auto font-medium text-ink">{about}</span>}
    </p>
  )
}

function Palette({ title, about, lines, typed, placeholder }: { title: string; about?: string; lines: Entry[]; typed?: (words: string) => Entry[]; placeholder: string }) {
  const [words, setWords] = React.useState("")
  const search = words.trim()
  const shown = search ? [...(typed?.(words) ?? NONE), ...lines.filter((line) => has(`${line.name} ${line.group ?? ""}`, search))] : lines
  const { at, setAt, box, lineId, input, list } = useLines(shown.length, (n) => shown[n]?.run())
  return (
    <>
      <input aria-label={title} placeholder={placeholder} value={words} onChange={(event) => { setWords(event.target.value); setAt(0) }} {...input} className={windowField} />
      <ul ref={box} {...list} aria-label={title} className="min-h-0 flex-1 overflow-y-auto py-2 [scrollbar-width:thin]">
        {shown.map((line, n) => (
          <React.Fragment key={line.id}>
            {line.group && line.group !== shown[n - 1]?.group && (
              <li role="presentation" className={cn("px-6 pt-2 pb-1 text-[13px] text-ink-2", n > 0 && "mt-1")}>
                {line.group}
              </li>
            )}
            <li id={lineId(n)} data-line={n} role="option" aria-selected={n === at} onPointerMove={() => n !== at && setAt(n)} onClick={line.run} className={cn("mx-2 flex h-11 cursor-default items-center gap-3 rounded-lg px-4", n === at && "bg-hover")}>
              <span aria-hidden="true" className="grid w-6 shrink-0 place-items-center">
                {line.sign}
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{line.name}</span>
              {line.hint && <span className="text-[13px] text-ink-2 tabular-nums">{line.hint}</span>}
              {line.on && <CheckIcon size={15} play="none" className="text-(--orange-ink)" />}
              {line.keys && <Keys signs={line.keys} />}
            </li>
          </React.Fragment>
        ))}
        {!shown.length && (
          <li role="presentation" className="px-6 py-8 text-center text-ink-2">
            Nothing has those words.
          </li>
        )}
      </ul>
      <Foot about={about} />
    </>
  )
}

function Macros({ macros, customer, me, placeholder, onPick }: { macros: SupportMacro[]; customer?: SupportCustomer; me?: SupportPerson; placeholder: string; onPick: (macro: SupportMacro) => void }) {
  const [words, setWords] = React.useState("")
  const search = words.trim()
  const shown = (search ? macros.filter((macro) => has(`${macro.name} ${macro.text}`, search)) : [...macros].sort((a, b) => Number(!!b.often) - Number(!!a.often))).slice(0, 40)
  const { at, setAt, box, lineId, input, list } = useLines(shown.length, (n) => shown[n] && onPick(shown[n]))
  const macro = shown[at]
  return (
    <>
      <input aria-label="Ready answers" placeholder={placeholder} value={words} onChange={(event) => { setWords(event.target.value); setAt(0) }} {...input} className={windowField} />
      <div className="flex min-h-0 flex-1">
        <ul ref={box} {...list} aria-label="Ready answers" className="w-[320px] shrink-0 overflow-y-auto border-e border-line-soft py-2 [scrollbar-width:thin] max-sm:w-full max-sm:border-e-0">
          {!search && shown.some((one) => one.often) && (
            <li role="presentation" className="px-6 pt-2 pb-1 text-[13px] text-ink-2">
              Used often
            </li>
          )}
          {shown.map((one, n) => (
            <React.Fragment key={one.id}>
              {!search && !one.often && shown[n - 1]?.often && (
                <li role="presentation" className="mt-1 px-6 pt-2 pb-1 text-[13px] text-ink-2">
                  All
                </li>
              )}
              <li id={lineId(n)} data-line={n} role="option" aria-selected={n === at} onPointerMove={() => n !== at && setAt(n)} onClick={() => onPick(one)} className={cn("mx-2 grid h-[52px] cursor-default content-center gap-0.5 rounded-lg px-4", n === at && "bg-hover")}>
                <span className="truncate font-medium">{one.name}</span>
                <span className="truncate text-[13px] text-ink-2">{plain(one.text)}</span>
              </li>
            </React.Fragment>
          ))}
          {!shown.length && (
            <li role="presentation" className="px-6 py-8 text-center text-ink-2">
              No ready answer has those words.
            </li>
          )}
        </ul>
        {macro && (
          <div className="min-w-0 flex-1 overflow-y-auto px-4 py-4 [scrollbar-width:thin] max-sm:hidden">
            <h3 className="text-[18px] leading-6 font-semibold tracking-[-0.012em]">{macro.name}</h3>
            {macro.note && <p className="mt-2 inline-flex h-6 items-center gap-1.5 rounded-full bg-(--note) px-2.5 text-[13px] font-medium"><PencilIcon size={12} play="none" /> Note for the team</p>}
            <p className="mt-3 leading-5 whitespace-pre-wrap text-ink-2">
              {macro.text.split(/(\{[^}]+\})/).map((bit, n) =>
                n % 2 ? (
                  <span key={n} className="rounded-[5px] bg-fill px-1.5 py-px font-medium text-ink">
                    {fill(bit, customer, me)}
                  </span>
                ) : (
                  bit.replace(/\*\*/g, "")
                )
              )}
            </p>
            {!!macro.actions?.length && (
              <>
                <hr className="my-3 border-t border-dashed border-line-strong" />
                <ul aria-label="It also does this" className="flex flex-wrap gap-1.5">
                  {macro.actions.map((action, n) => {
                    const { icon: Icon, name } = ACTIONS[action.do]
                    return (
                      <li key={n} className="flex h-7 items-center gap-1.5 rounded-full border border-line-strong px-2.5 text-[13px] font-medium">
                        <Icon size={13} play="none" />
                        {action.do === "snooze" ? capital(action.words) : action.do === "tag" ? action.tag : name}
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
      <Foot />
    </>
  )
}

/** A month on one side, the half hours of the day on the other. */
function PickTime({ nowWall, onBack, onPick }: { nowWall: number; onBack: () => void; onPick: (wall: number) => void }) {
  const today = asLocal(dayOf(nowWall))
  const [day, setDay] = React.useState(() => dayOf(nowWall) + 1)
  const times = Array.from({ length: 48 }, (_, n) => day * DAY + n * 30 * MINUTE).filter((at) => at > nowWall)
  const list = React.useRef<HTMLUListElement>(null)
  React.useEffect(() => {
    const nine = list.current?.querySelector<HTMLElement>("[data-nine]")
    if (nine && list.current) list.current.scrollTop = nine.offsetTop - 8
  }, [day])
  return (
    <div>
      <header className="flex h-[52px] items-center gap-1 border-b border-line-soft ps-3 pe-6">
        <IconButton label="Back" icon={ArrowLeftIcon} onClick={onBack} />
        <p className="text-[16px] font-semibold">Pick a day and a time</p>
      </header>
      <div className="flex h-[312px]">
        <Calendar
          mode="single"
          autoFocus
          required
          today={today}
          defaultMonth={asLocal(day)}
          selected={asLocal(day)}
          onSelect={(date) => date && setDay(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY)}
          disabled={{ before: today }}
          className="mx-auto self-center p-4"
        />
        <ul ref={list} aria-label={`Times on ${dayText(day)}`} className="relative w-[128px] shrink-0 overflow-y-auto border-s border-line-soft p-2 [scrollbar-width:thin]">
          {times.map((at) => (
            <li key={at} data-nine={at === day * DAY + 9 * HOUR ? "" : undefined}>
              <button type="button" onClick={() => onPick(at)} className="flex h-9 w-full items-center rounded-lg px-3 tabular-nums hover:bg-hover focus-ring-inset">
                {clockText(at)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Shortcuts({ commands, mac }: { commands: Command[]; mac: boolean }) {
  const extra: Record<Command["group"], [string, string][]> = {
    "This conversation": [],
    Write: [["Send", "mod+enter"], ["Send and close", "mod+shift+enter"], ["Send, back tomorrow", "mod+alt+enter"], ["Add a file", "mod+shift+a"], ["Bold, italic", "mod+b mod+i"], ["Call a teammate in a note", "@"], ["Emoji", ":"]],
    Go: [],
    Screen: [["All commands", "mod+k"]],
  }
  return (
    <div tabIndex={0} aria-label="All shortcuts" role="region" className="min-h-0 flex-1 columns-2 gap-10 overflow-y-auto px-6 py-5 focus-ring-inset max-sm:columns-1">
      {(Object.keys(extra) as Command["group"][]).map((group) => (
        <section key={group} className="mb-6 break-inside-avoid">
          <h3 className="mb-1.5 text-[13px] text-ink-2">{group}</h3>
          <dl>
            {[...commands.filter((one) => one.group === group && one.keys).map((one) => [one.name, one.keys!] as [string, string]), ...extra[group]].map(([name, keys]) => (
              <div key={name} className="flex h-8 items-center justify-between gap-3">
                <dt className="truncate">{name}</dt>
                <dd>
                  <Keys always signs={keySigns(keys, mac)} />
                  <span className="sr-only">{keys}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

/** One line at the bottom that goes by itself, unless the pointer or the focus is on it. */
function NoticeBar({ notice, keys, onClose }: { notice: Notice; keys: string[]; onClose: () => void }) {
  const [held, setHeld] = React.useState(false)
  const close = useLatest(onClose)
  React.useEffect(() => {
    if (held) return
    const wait = window.setTimeout(close, notice.bad ? 9000 : notice.undo ? 6500 : 2600)
    return () => window.clearTimeout(wait)
  }, [held, close, notice])
  return (
    <div
      role={notice.bad ? "alert" : "status"}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="fixed start-[52px] bottom-4 z-50 flex max-w-[min(520px,calc(100vw-1rem))] animate-[linen-notice_220ms_cubic-bezier(0.22,1,0.36,1)] items-center gap-3 rounded-xl bg-brand py-1.5 ps-4 pe-1.5 text-brand-ink shadow-(--elev-pop) max-md:inset-x-2 max-md:top-[62px] max-md:bottom-auto max-md:mx-auto max-md:w-fit"
    >
      {notice.bad && <CircleAlertIcon play="mount" className="shrink-0" />}
      <span className="min-w-0 py-1.5 leading-5">{notice.text}</span>
      {notice.undo && (
        <button type="button" onClick={notice.undo} className="flex h-8 items-center gap-2 rounded-lg px-2 font-semibold underline-offset-2 hover:underline focus-ring max-md:h-10">
          Undo <Keys signs={keys} dark />
        </button>
      )}
      <button type="button" aria-label="Close this message" onClick={onClose} className="grid size-8 shrink-0 place-items-center rounded-lg opacity-75 hover:opacity-100 focus-ring max-md:size-10">
        <XIcon size={14} play="none" />
      </button>
    </div>
  )
}

/* Signs that belong to this screen. They take the same props as the icons. */

function drawn(children: React.ReactNode): Sign {
  return function DrawnSign({ size = 16, className }: IconProps) {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("shrink-0", className)}>
        {children}
      </svg>
    )
  }
}
const solid = { fill: "currentColor", stroke: "none" } as const
const PanelSign = drawn(<><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.75" /><path d="M2 3h4v10H2z" {...solid} /></>)
const PanelEndSign = drawn(<><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.75" /><path d="M10 3h4v10h-4z" {...solid} /></>)
const ListSign = drawn(<g {...solid}><rect x="1.5" y="2.5" width="4" height="11" rx="1" /><rect x="7" y="2.5" width="7.5" height="11" rx="1" /></g>)
const TableSign = drawn(<g {...solid}><rect x="1.5" y="2.5" width="3.2" height="11" rx="0.9" /><rect x="6.4" y="2.5" width="3.2" height="11" rx="0.9" /><rect x="11.3" y="2.5" width="3.2" height="11" rx="0.9" /></g>)
const TicketSign = drawn(<path d="M2.5 3.25h11a1 1 0 0 1 1 1v1.9a1.9 1.9 0 0 0 0 3.7v1.9a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-1.9a1.9 1.9 0 0 0 0-3.7v-1.9a1 1 0 0 1 1-1Z" {...solid} />)
/** A tray with a tick over it: done, and put away. */
const CloseSign = drawn(<><path d="M5.6 4.1 7.4 5.9 10.8 2.3" strokeWidth="1.75" /><path d="M2.9 7.6h2.3c.5 0 .8.3 1 .7.3.7.9 1.2 1.8 1.2s1.5-.5 1.8-1.2c.2-.4.5-.7 1-.7h2.3a1 1 0 0 1 1 1v3.6a1.5 1.5 0 0 1-1.5 1.5H3.4a1.5 1.5 0 0 1-1.5-1.5V8.6a1 1 0 0 1 1-1Z" {...solid} /></>)
const SendCloseSign = drawn(<><path d="M2.3 6.1c-.5-1 .4-2 1.4-1.6l8.6 3.7c1 .4 1 1.7 0 2.1l-8.6 3.6c-1 .4-1.9-.6-1.4-1.6l1.2-2.2 3.6-.9-3.6-.9Z" {...solid} /><path d="M12.6 1.4v4.2M10.9 4.1l1.7 1.7 1.7-1.7" strokeWidth="1.4" /></>)
const NobodySign = drawn(<><circle cx="8" cy="8" r="6.4" strokeDasharray="2.6 2.4" /><circle cx="8" cy="6.6" r="1.7" {...solid} /><path d="M5 11.1c.4-1.4 1.5-2.1 3-2.1s2.6.7 3 2.1Z" {...solid} /></>)
const SortDownSign = drawn(<><path d="M4 2.5v11M1.8 11.3 4 13.5l2.2-2.2" /><path d="M8.5 3.5h6M8.5 7h4.5M8.5 10.5h3" /></>)
const SortUpSign = drawn(<><path d="M4 13.5v-11M1.8 4.7 4 2.5l2.2 2.2" /><path d="M8.5 5.5h3M8.5 9h4.5M8.5 12.5h6" /></>)

/* Reading conversations. */

const isLink = (href: string) => /^(https?:|mailto:|tel:|\/|#)/i.test(href)
const faceOf = (id: string) => FACES[Array.from(id).reduce((sum, letter) => (sum * 7 + letter.charCodeAt(0)) % 997, 0) % FACES.length]
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
/** The words without the signs that style them. */
const plain = (text: string, lines = false) => {
  const bare = text.replace(/\*\*([^*\n]+)\*\*/g, "$1").replace(/\b_([^_\n]+)_\b/g, "$1").replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1")
  return lines ? bare : bare.replace(/\s+/g, " ").trim()
}

function lastWords(one: SupportConversation) {
  for (let n = one.parts.length - 1; n >= 0; n -= 1) if (one.parts[n].kind !== "event" && !one.parts[n].deletedAt) return one.parts[n]
}
const activityOf = (one: SupportConversation) => Date.parse(lastWords(one)?.at ?? one.parts[0]?.at ?? "") || 0
/** Since when the customer waits for an answer. Zero when nobody has to answer. */
function waitingSince(one: SupportConversation) {
  let since = 0
  for (let n = one.parts.length - 1; n >= 0; n -= 1) {
    const part = one.parts[n]
    if (part.kind === "reply") break
    if (part.kind === "customer") since = Date.parse(part.at)
  }
  return since
}
function dueOf(one: SupportConversation, now: number) {
  if (!one.sla || one.status !== "open") return null
  const left = Date.parse(one.sla.dueAt) - now
  return Number.isFinite(left) ? { text: spanText(Math.abs(left)), late: left < 0, soon: left < HOUR } : null
}

function compare(a: SupportConversation, b: SupportConversation, sort: Sort) {
  const recent = activityOf(b) - activityOf(a)
  if (sort === "started") return Date.parse(b.parts[0]?.at ?? "") - Date.parse(a.parts[0]?.at ?? "")
  /* The one that waits longest, and the one that is due first, come first. Those without go last. */
  if (sort === "waiting") return (waitingSince(a) || Infinity) === (waitingSince(b) || Infinity) ? recent : (waitingSince(a) || Infinity) - (waitingSince(b) || Infinity)
  if (sort === "sla") return a.sla && b.sla ? Date.parse(a.sla.dueAt) - Date.parse(b.sla.dueAt) : Number(!!b.sla) - Number(!!a.sla) || recent
  if (sort === "priority") return Number(!!b.priority) - Number(!!a.priority) || recent
  return recent
}

function isIn(one: SupportConversation, place: SupportPlace, book: Book, views: SupportView[]) {
  if (place === "spam") return !!one.spam
  if (one.spam) return false
  const [kind, id] = place.split(/:(.*)/)
  if (kind === "mine") return one.assignee === book.me
  if (kind === "mentions") return one.parts.some((part) => part.kind === "note" && !part.deletedAt && part.text.includes(`@${book.people.get(book.me)?.name ?? "\n"}`))
  if (kind === "created") return one.createdBy === book.me
  if (kind === "unassigned") return !one.assignee
  if (kind === "agent") return !!one.agent && (id === "all" || one.agent === id)
  if (kind === "team") return one.team === id
  if (kind === "person") return one.assignee === id
  if (kind === "view") {
    const view = views.find((other) => other.id === id)
    return !!view && (!view.channel || one.channel === view.channel) && (!view.tag || !!one.tags?.includes(view.tag)) && (!view.team || one.team === view.team) && (!view.priority || !!one.priority)
  }
  return true
}
function countPlaces(all: SupportConversation[], book: Book, views: SupportView[]) {
  const places: SupportPlace[] = ["mine", "mentions", "created", "all", "unassigned", "spam", ...[...book.teams.keys()].map((id) => `team:${id}` as const), ...[...book.people.keys()].map((id) => `person:${id}` as const), ...views.map((view) => `view:${view.id}` as const)]
  const open = all.filter((one) => one.status === "open")
  const counts: Record<string, number> = { unread: open.filter((one) => one.unread && !one.spam && one.assignee === book.me).length }
  for (const place of places) counts[place] = open.filter((one) => isIn(one, place, book, views)).length
  return counts
}
const statusCounts = (all: SupportConversation[]): Record<Shown, number> => ({
  open: all.filter((one) => one.status === "open").length,
  snoozed: all.filter((one) => one.status === "snoozed").length,
  closed: all.filter((one) => one.status === "closed").length,
  any: all.length,
})
function placeName(place: SupportPlace, book: Book, views: SupportView[]) {
  const [kind, id] = place.split(/:(.*)/)
  const names: Record<string, string | undefined> = { mine: "Your inbox", mentions: "Mentions", created: "Started by you", all: "All", unassigned: "Unassigned", spam: "Spam", agent: AGENT.find((one) => one.id === id)?.name, team: book.teams.get(id)?.name, person: book.people.get(id)?.name, view: views.find((one) => one.id === id)?.name }
  return names[kind] ?? "Inbox"
}
const firstStatus = (place: SupportPlace): Shown => (place.startsWith("agent:") || place === "spam" ? "any" : "open")
const startWindow = (open?: LinenSupportOpen): WindowKind => (open && OPENS.includes(open) ? (open as WindowKind) : "commands")

/* Finding them. */

const wordsOf = (query: string) => query.trim().split(/\s+/).filter((word) => word.length > 1)
const texts = new WeakMap<SupportConversation, string>()
function textOf(one: SupportConversation, book: Book) {
  let text = texts.get(one)
  if (text === undefined) {
    const customer = book.customers.get(one.customer)
    text = [one.number, one.title, one.subject, customer?.name, customer?.email, customer?.company, ...(one.tags ?? []), ...one.parts.filter((part) => part.kind !== "event").map((part) => part.text)].join(" ").toLowerCase()
    texts.set(one, text)
  }
  return text
}
function findIn(all: SupportConversation[], query: string, filters: Filters, book: Book) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return all
    .filter(
      (one) =>
        words.every((word) => textOf(one, book).includes(word)) &&
        (!filters.status || one.status === filters.status) &&
        (!filters.assignee || one.assignee === filters.assignee) &&
        (!filters.team || one.team === filters.team) &&
        (!filters.tag || !!one.tags?.includes(filters.tag)) &&
        (!filters.channel || one.channel === filters.channel) &&
        (!filters.company || book.customers.get(one.customer)?.company === filters.company)
    )
    .sort((a, b) => activityOf(b) - activityOf(a))
}
/** The last message with the first word in it, cut to where it is. */
function snippet(one: SupportConversation, words: string[]) {
  for (let n = one.parts.length - 1; n >= 0; n -= 1) {
    const part = one.parts[n]
    if (part.kind === "event" || part.deletedAt) continue
    const text = plain(part.text)
    const at = text.toLowerCase().indexOf(words[0].toLowerCase())
    if (at >= 0) return { part, text: `${at > 30 ? "… " : ""}${text.slice(at > 30 ? text.indexOf(" ", at - 24) + 1 : 0)}` }
  }
  const part = lastWords(one)
  return part && { part, text: plain(part.text) }
}

/* Changing them. */

type Change = { id: string; values: Partial<SupportConversation>; event?: SupportPart; /** The event to take out again. */ drop?: string }

/** New values, with the line about them at the end. Doing it twice gives the same. */
const withPart = (ids: string[], values: Partial<SupportConversation>, part?: SupportPart, drop?: string) => (items: SupportConversation[], idNow: (id: string) => string) => {
  const about = new Set(ids.map(idNow))
  return items.map((one) => {
    if (!about.has(one.id)) return one
    const kept = part || drop ? one.parts.filter((other) => other.id !== part?.id && other.id !== drop) : one.parts
    return { ...one, ...values, parts: part ? [...kept, part] : kept }
  })
}

/** What a change says in the conversation: "took this conversation, added the tag Refund and closed it". */
function eventText(values: Partial<SupportConversation>, before: SupportConversation, book: Book, now: number) {
  const said: string[] = []
  if ("assignee" in values && (values.assignee ?? null) !== (before.assignee ?? null)) said.push(!values.assignee ? "took the assignee off" : values.assignee === book.me ? "took this conversation" : `gave this to ${book.people.get(values.assignee)?.name ?? "a teammate"}`)
  if ("team" in values && (values.team ?? null) !== (before.team ?? null)) said.push(values.team ? `moved this to ${book.teams.get(values.team)?.name ?? "a team"}` : "took this out of its team")
  if ("priority" in values && !!values.priority !== !!before.priority) said.push(values.priority ? "made this a priority" : "took the priority off")
  if ("spam" in values && !!values.spam !== !!before.spam) said.push(values.spam ? "moved this to spam" : "said this is not spam")
  const added = values.tags?.filter((tag) => !before.tags?.includes(tag)) ?? NONE
  const gone = values.tags ? (before.tags ?? NONE).filter((tag) => !values.tags!.includes(tag)) : NONE
  if (added.length) said.push(`added the tag ${added.join(", ")}`)
  if (gone.length) said.push(`took off the tag ${gone.join(", ")}`)
  const link = values.links?.find((one) => !before.links?.some((other) => other.id === one.id))
  if (link) said.push(`added a ticket: ${link.title}`)
  if (values.status === "closed" && before.status !== "closed") said.push("closed this")
  if (values.status === "open" && before.status !== "open") said.push("opened this again")
  if (values.status === "snoozed" && values.snoozedUntil) said.push(`snoozed this until ${aheadText(toWall(Date.parse(values.snoozedUntil), book.zone), toWall(now, book.zone))}`)
  return said.length > 1 ? `${said.slice(0, -1).join(", ")} and ${said[said.length - 1]}` : (said[0] ?? "")
}

const ACTIONS: Record<SupportAction["do"], { name: string; icon: Sign }> = {
  close: { name: "Close", icon: CloseSign },
  snooze: { name: "Snooze", icon: ClockIcon },
  tag: { name: "Tag", icon: TagIcon },
  assign: { name: "Assign", icon: UserPlusIcon },
  team: { name: "Move to a team", icon: UsersIcon },
  priority: { name: "Priority", icon: StarIcon },
}
function actionWords(action: SupportAction, book: Book) {
  const { name, icon } = ACTIONS[action.do]
  const text =
    action.do === "snooze" ? `Snooze: ${action.words}` : action.do === "tag" ? action.tag : action.do === "assign" ? `Assign to ${book.people.get(action.to)?.name.split(" ")[0] ?? "a teammate"}` : action.do === "team" ? `Move to ${book.teams.get(action.to)?.name ?? "a team"}` : name
  return { icon, text }
}
/** What the steps of a macro change. */
function valuesOf(actions: SupportAction[], one: SupportConversation, nowWall: number, zone: string) {
  const values: Partial<SupportConversation> = {}
  for (const action of actions) {
    if (action.do === "close") Object.assign(values, { status: "closed", snoozedUntil: null })
    else if (action.do === "snooze") Object.assign(values, { status: "snoozed", snoozedUntil: new Date(fromWall(readWhen(action.words, nowWall) ?? nowWall + DAY, zone)).toISOString() })
    else if (action.do === "tag") values.tags = [...new Set([...(values.tags ?? one.tags ?? NONE), action.tag])]
    else if (action.do === "assign") values.assignee = action.to
    else if (action.do === "team") values.team = action.to
    else values.priority = true
  }
  return values
}
const fill = (text: string, customer?: SupportCustomer, me?: SupportPerson) =>
  text
    .replace(/\{first name\}/gi, customer?.name.split(" ")[0] ?? "there")
    .replace(/\{my name\}/gi, me?.name.split(" ")[0] ?? "")
    .replace(/\{company\}/gi, customer?.company ?? "your company")

/* Time. A wall time is what the clock says there, written as if it were UTC. */

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
const clocks = new Map<string, Intl.DateTimeFormat>()
function offsetAt(at: number, zone: string) {
  if (!Number.isFinite(at)) return 0
  let clock = clocks.get(zone)
  if (!clock) {
    clock = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
    clocks.set(zone, clock)
  }
  const part: Record<string, number> = {}
  for (const { type, value } of clock.formatToParts(at)) part[type] = Number(value)
  return Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute) - Math.floor(at / MINUTE) * MINUTE
}
const toWall = (at: number, zone: string) => at + offsetAt(at, zone)
const fromWall = (wall: number, zone: string) => wall - offsetAt(wall - offsetAt(wall, zone), zone)
const dayOf = (wall: number) => Math.floor(wall / DAY)
/** The same day on the clock of the browser, which is what the calendar draws. */
const asLocal = (day: number) => {
  const date = new Date(day * DAY)
  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}
function clockText(wall: number) {
  const date = new Date(wall)
  const hour = date.getUTCHours()
  return `${hour % 12 || 12}:${String(date.getUTCMinutes()).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`
}
const hourText = (wall: number) => clockText(wall).replace(":00", "")
const dayText = (day: number) => {
  const date = new Date(day * DAY)
  return `${capital(WEEKDAYS[date.getUTCDay()].slice(0, 3))} ${date.getUTCDate()} ${capital(MONTHS[date.getUTCMonth()].slice(0, 3))}`
}
/** A time ahead: "3:00 PM" today, "Thu, 9:00 AM" this week, "5 Jan, 9:00 AM" after it. */
function aheadText(wall: number, now: number) {
  const days = dayOf(wall) - dayOf(now)
  if (!days) return clockText(wall)
  const date = new Date(wall)
  const day = days > 0 && days < 7 ? capital(WEEKDAYS[date.getUTCDay()].slice(0, 3)) : `${date.getUTCDate()} ${capital(MONTHS[date.getUTCMonth()].slice(0, 3))}`
  return `${day}, ${clockText(wall)}`
}
function spanText(ms: number) {
  const minutes = Math.floor(ms / MINUTE)
  if (minutes < 60) return `${Math.max(1, minutes)}m`
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}h`
  return minutes < 14 * 24 * 60 ? `${Math.floor(minutes / 60 / 24)}d` : `${Math.floor(minutes / 60 / 24 / 7)}w`
}
const shortAgo = (at: number, now: number) => (now - at < MINUTE ? "now" : spanText(now - at))
const ago = (at: string, now: number) => {
  const text = shortAgo(Date.parse(at), now)
  return text === "now" ? "Just now" : text
}

const snoozeTimes = (now: number) => {
  const today = dayOf(now)
  const date = new Date(now)
  const month = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()) / DAY
  return [
    { name: "Later today", at: Math.ceil((now + 3 * HOUR) / HOUR) * HOUR },
    { name: "Tomorrow", at: (today + 1) * DAY + 9 * HOUR },
    { name: "Monday", at: (today + ((8 - date.getUTCDay()) % 7 || 7)) * DAY + 9 * HOUR },
    { name: "One week", at: (today + 7) * DAY + 9 * HOUR },
    { name: "One month", at: month * DAY + 9 * HOUR },
  ].filter((one) => one.name !== "Later today" || dayOf(one.at) === today)
}

const UNITS: [RegExp, number][] = [
  [/^m(in(ute)?s?)?$/, MINUTE],
  [/^h((ou)?rs?)?$/, HOUR],
  [/^d(ays?)?$/, DAY],
  [/^w((ee)?ks?)?$/, 7 * DAY],
]
const COUNTS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]
const PARTS: Record<string, number> = { morning: 9, noon: 12, afternoon: 14, evening: 18, tonight: 19 }
/** Reads a time from words: "fri 2pm", "in 3 days", "tomorrow at noon", "5 jan", "later today". Null when it is not one, or it is over. */
function readWhen(text: string, now: number): number | null {
  const words = text.toLowerCase().replace(/[,@]/g, " ").replace(/(\d)([a-z]+)/g, "$1 $2").split(/\s+/).filter((word) => word && !/^(in|on|at|the|until|this|next|st|nd|rd|th)$/.test(word))
  if (!words.length) return null
  const today = dayOf(now)
  const date = new Date(now)
  let day: number | null = null
  let hour: number | null = null
  for (let n = 0; n < words.length; n += 1) {
    const word = words[n]
    const after = words[n + 1] ?? ""
    const time = /^(\d{1,2})(?::(\d{2}))?$/.exec(word)
    const count = word === "a" || word === "an" ? 1 : COUNTS.includes(word) ? COUNTS.indexOf(word) : time && !time[2] ? Number(word) : null
    const unit = UNITS.find(([test]) => test.test(after))?.[1]
    const month = (name: string) => (name.length > 2 ? MONTHS.findIndex((one) => one.startsWith(name)) : -1)
    const weekday = word.length > 2 ? WEEKDAYS.findIndex((one) => one.startsWith(word)) : -1
    const setMonth = (monthAt: number, dayAt: number) => {
      const at = Date.UTC(date.getUTCFullYear(), monthAt, dayAt) / DAY
      day = at < today ? Date.UTC(date.getUTCFullYear() + 1, monthAt, dayAt) / DAY : at
      n += 1
    }
    if (time && /^[ap]m?$/.test(after)) {
      if (Number(time[1]) < 1 || Number(time[1]) > 12) return null
      hour = (Number(time[1]) % 12) + (after[0] === "p" ? 12 : 0) + Number(time[2] ?? 0) / 60
      n += 1
    } else if (count !== null && unit) {
      if (unit < DAY) return Math.ceil((now + count * unit) / MINUTE) * MINUTE
      day = today + (count * unit) / DAY
      n += 1
    } else if (count !== null && month(after) >= 0) setMonth(month(after), count)
    else if (month(word) >= 0 && /^\d{1,2}$/.test(after)) setMonth(month(word), Number(after))
    else if (time?.[2] || (time && day !== null)) hour = Number(time[1]) + (Number(time[1]) < 7 && !time[2] ? 12 : 0) + Number(time[2] ?? 0) / 60
    else if (word === "later") return Math.ceil((now + 3 * HOUR) / HOUR) * HOUR
    else if (/^tom(or?r?ow?)?$|^tmrw?$/.test(word)) day = today + 1
    else if (word === "today") day = today
    else if (word === "week") day = today + 7
    else if (word === "month") day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()) / DAY
    else if (weekday >= 0) day = today + ((weekday - date.getUTCDay() + 7) % 7 || 7)
    else {
      const part = word.length > 2 ? Object.keys(PARTS).find((one) => one.startsWith(word)) : undefined
      if (!part) return null
      hour = PARTS[part]
    }
  }
  if (day === null && hour === null) return null
  let at = (day ?? today) * DAY + Math.round((hour ?? 9) * 60) * MINUTE
  if (day === null && at <= now) at += DAY
  return at > now ? at : null
}

/* The keyboard and the clock. */

const isTyping = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
/** "shift+a", "mod+e", "?": how a key is written in the list of commands. */
function keyName(event: KeyboardEvent) {
  const key = event.key.toLowerCase()
  const shift = event.shiftKey && (key.length > 1 || /[a-z]/.test(key))
  return `${event.metaKey || event.ctrlKey ? "mod+" : ""}${shift ? "shift+" : ""}${key}`
}
const keySigns = (key: string, mac: boolean) => (key ? key.split(/[+ ]/).map((part) => ({ mod: mac ? "⌘" : "Ctrl", shift: "⇧", alt: mac ? "⌥" : "Alt", enter: "Enter" })[part] ?? part.toUpperCase()) : [])

const never = () => () => {}
const onMac = () => /mac|iphone|ipad/i.test(navigator.platform)
const zoneHere = () => new Intl.DateTimeFormat().resolvedOptions().timeZone
function useMedia(query: string) {
  return React.useSyncExternalStore(
    (changed) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", changed)
      return () => media.removeEventListener("change", changed)
    },
    () => window.matchMedia(query).matches,
    () => null
  )
}
/** The time it is, to the half minute. It starts at `start`, so the server and the browser draw the same. */
function useNow(start: number, fixed: boolean) {
  const [now, setNow] = React.useState(start)
  React.useEffect(() => {
    const from = performance.now()
    const tick = () => setNow(fixed ? start + performance.now() - from : Date.now())
    const first = fixed ? undefined : window.setTimeout(tick)
    const every = window.setInterval(tick, 30_000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(every)
    }
  }, [start, fixed])
  return now
}
