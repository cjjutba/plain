"use client"

import "@fontsource-variable/fira-code"
import "@fontsource-variable/instrument-sans"

import * as React from "react"

import { attempt, followLink, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, emptied, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { BellOffIcon } from "@/components/icons/bell-off"
import { BracesIcon } from "@/components/icons/braces"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { FilterIcon } from "@/components/icons/filter"
import { FolderIcon } from "@/components/icons/folder"
import { ForwardIcon } from "@/components/icons/forward"
import type { IconProps } from "@/components/icons/icon"
import { InboxIcon } from "@/components/icons/inbox"
import { LinkIcon } from "@/components/icons/link"
import { MailIcon } from "@/components/icons/mail"
import { MenuIcon } from "@/components/icons/menu"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { ReplyIcon } from "@/components/icons/reply"
import { ReplyAllIcon } from "@/components/icons/reply-all"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StarIcon } from "@/components/icons/star"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { UndoIcon } from "@/components/icons/undo"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { XIcon } from "@/components/icons/x"
import { ZapIcon } from "@/components/icons/zap"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * Mail for people who live in it: one line for each conversation, almost no
 * frame, and a key for everything. A conversation that is done slides away and
 * the next one is already under the cursor.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --bar marks where the keyboard is, --here the row it is on, --dot an unread
 * conversation, --gold a starred one, --key a drawn key.
 */
const look = [
  "font-['Instrument_Sans_Variable',system-ui,sans-serif] font-[440] tracking-[-0.013em]",
  "[--page:#ffffff] [--canvas:#fcfaf6] [--surface:#ffffff] [--fill:#f0efeb] [--field:#ffffff] [--hover:#f6f4fd] [--raised:#ffffff]",
  "[--ink:#0b0a0a] [--ink-2:#6a6866] [--ink-3:#716e6b] [--line:#e1e0dc] [--line-soft:#e9e8e4] [--line-strong:#d9d7d2] [--line-field:#d9d7d2] [--radius:10px] [--card-radius:18px] [--edge:#8c8a86] [--switch-off:#85827d]",
  "[--brand:#6f4bb3] [--brand-ink:#ffffff] [--focus:#6f4bb3] [--link:#2a709f] [--ok-ink:#0f7a60] [--danger:#c9372e] [--danger-ink:#b3261e]",
  "[--bar:#6f4bb3] [--here:#f6f4fd] [--dot:#3d97cf] [--gold:#c08a00] [--key:#72716d] [--notice:#3d8cc4] [--mark:#fdeec0]",
  "[--card-shadow:0_1px_5px_rgb(0_0_0/0.17)] [--card-shadow-on:0_1px_3px_rgb(0_0_0/0.1),0_10px_34px_rgb(0_0_0/0.13)]",
  "dark:[--page:#2a2827] dark:[--canvas:#1e1c1a] dark:[--surface:#343230] dark:[--fill:#141413] dark:[--field:#2a2827] dark:[--hover:#474544] dark:[--raised:#3b3937]",
  "dark:[--ink:#f8f6f4] dark:[--ink-2:#b9b6b3] dark:[--ink-3:#a3a09d] dark:[--line:#43413f] dark:[--line-soft:#4a4845] dark:[--line-strong:#5a5754] dark:[--line-field:#5a5754] dark:[--edge:#918e8a] dark:[--switch-off:#8b8884]",
  "dark:[--brand:#bba0f0] dark:[--brand-ink:#1e1926] dark:[--focus:#bba0f0] dark:[--link:#7cc0ea] dark:[--ok-ink:#62cfb0] dark:[--danger:#ff8278] dark:[--danger-ink:#ff9d94]",
  "dark:[--bar:#bba0f0] dark:[--here:#474544] dark:[--dot:#74bde9] dark:[--gold:#f0bd3a] dark:[--key:#6b6966] dark:[--notice:#74bde9] dark:[--mark:#6a5418]",
  "dark:[--card-shadow:0_0_0_1px_rgb(255_255_255/0.05),0_1px_5px_rgb(0_0_0/0.4)] dark:[--card-shadow-on:0_0_0_1px_rgb(255_255_255/0.07),0_12px_36px_rgb(0_0_0/0.5)]",
  /* The windows that open over the mail are the same carbon in both modes. */
  "[--night:#1e1d1b] [--night-row:#363433] [--night-line:#393735] [--night-ink:#ffffff] [--night-2:#a9a7a4] [--night-3:#8c8a87] [--night-bar:#bba0f0]",
  "dark:[--night:#171615] dark:[--night-row:#353331]",
  "[--tag-yellow:#ffefc6] [--tag-yellow-ink:#7a4a00] [--tag-lilac:#e6dcfb] [--tag-lilac-ink:#4d2d8c] [--tag-mint:#d2f3e6] [--tag-mint-ink:#0d5c46] [--tag-pink:#fbdceb] [--tag-pink-ink:#8a1f56]",
  "[--tag-blue:#d8ebfa] [--tag-blue-ink:#1b527d] [--tag-orange:#ffe2d1] [--tag-orange-ink:#8a3a0c] [--tag-grey:#eae8e4] [--tag-grey-ink:#55524e] [--face-1:#ecd9e6] [--face-1-ink:#5b2949]",
  "[--face-2:#d0cce1] [--face-2-ink:#38305c] [--face-3:#d3e3ee] [--face-3-ink:#224860] [--face-4:#dce8d5] [--face-4-ink:#33502a] [--face-5:#f3e2c8] [--face-5-ink:#664410]",
  "[--face-6:#f2d6cd] [--face-6-ink:#6f2f1c] [--key-dark:#5f5e5b] [--pull-done:#1f7a5c] [--pull-remind:#a35c00] [--offer-ink:#3c3a38] [--offer:#f4e5ea] [--offer-2:#e7e9fa]",
  "dark:[--tag-yellow:#5a3f07] dark:[--tag-yellow-ink:#ffdf94] dark:[--tag-lilac:#4a357a] dark:[--tag-lilac-ink:#e2d5ff] dark:[--tag-mint:#14493a] dark:[--tag-mint-ink:#a9efd6] dark:[--tag-pink:#63203f] dark:[--tag-pink-ink:#ffc6df]",
  "dark:[--tag-blue:#1c4566] dark:[--tag-blue-ink:#bfe2fb] dark:[--tag-orange:#61300f] dark:[--tag-orange-ink:#ffcfae] dark:[--tag-grey:#53504d] dark:[--tag-grey-ink:#e2dfdb] dark:[--offer-ink:#f1eeec] dark:[--offer:#46323a]",
  "dark:[--offer-2:#363a55]",
]

/** What people type into the windows, and what they answer. */
const mono = "[font-family:'Fira_Code_Variable',ui-monospace,monospace] font-[350] tracking-normal [font-feature-settings:'liga'_0,'calt'_0]"

/** The colours a label can have: the tint and the word on it, light and dark. */
const TONES = {
  yellow: "bg-(--tag-yellow) text-(--tag-yellow-ink)",
  lilac: "bg-(--tag-lilac) text-(--tag-lilac-ink)",
  mint: "bg-(--tag-mint) text-(--tag-mint-ink)",
  pink: "bg-(--tag-pink) text-(--tag-pink-ink)",
  blue: "bg-(--tag-blue) text-(--tag-blue-ink)",
  orange: "bg-(--tag-orange) text-(--tag-orange-ink)",
  grey: "bg-(--tag-grey) text-(--tag-grey-ink)",
}
const FACES = ["bg-(--face-1) text-(--face-1-ink)", "bg-(--face-2) text-(--face-2-ink)", "bg-(--face-3) text-(--face-3-ink)", "bg-(--face-4) text-(--face-4-ink)", "bg-(--face-5) text-(--face-5-ink)", "bg-(--face-6) text-(--face-6-ink)"]

/* A row that is done leaves to the end and the rows under it close up. Undo
   brings it back the same way. The zero drawing comes up in layers, once. */
const MOTION = `
@keyframes orchid-done{to{opacity:0;transform:translateX(180px)}}
@keyframes orchid-away{to{opacity:0;transform:translateX(-120px)}}
@keyframes orchid-back{from{opacity:0;transform:translateX(120px)}}
@keyframes orchid-in{from{opacity:0;transform:translateY(5px)}}
@keyframes orchid-notice{from{opacity:0;transform:translateX(-16px)}}
@keyframes orchid-tip{from{opacity:0;transform:translateY(8px)}}
@keyframes orchid-pulse{50%{opacity:.45}}
@keyframes orchid-rise{from{transform:translateY(var(--from))}}
@keyframes orchid-fade{from{opacity:0}}
@keyframes orchid-mist{from{transform:translateX(-26px)}to{transform:translateX(26px)}}
@keyframes orchid-sway{from{transform:rotate(-.7deg)}to{transform:rotate(.9deg)}}
@media (prefers-reduced-motion:reduce){[data-orchid-motion],[data-orchid-motion] *{animation:none!important;transition:none!important}}
`

type LabelTone = keyof typeof TONES

export type MailPerson = {
  name: string
  email: string
  /** What they do, such as "Site manager, Halden Council". */
  title?: string
  place?: string
  about?: string
  links?: { label: string; href: string }[]
}
export type MailLabel = { id: string; name: string; tone?: LabelTone }
export type MailFile = { id: string; name: string; size?: string; href?: string }
export type MailMessage = {
  id: string
  /** An email address. The names come from `people`. */
  from: string
  to: string[]
  cc?: string[]
  /** ISO, with its zone. */
  date: string
  body: string
  /** The older words under the message, behind the three dots. */
  quote?: string
  files?: MailFile[]
  /** Who opened a message you sent. */
  opens?: { who: string; at: string }[]
}
export type MailDraft = {
  to: string[]
  cc?: string[]
  bcc?: string[]
  subject: string
  body: string
  files?: MailFile[]
  /** It sends the last message of the conversation on. */
  forward?: boolean
  /** It goes out at this time. */
  sendAt?: string
  /** Bring the conversation back then, if nobody answered. */
  remindAt?: string
  /** When it was last written on. */
  savedAt?: string
}
export type MailThread = {
  id: string
  subject: string
  messages: MailMessage[]
  /** Where it is. Left out, it is in the inbox. */
  folder?: "inbox" | "done" | "spam" | "trash"
  /** The id of the inbox tab it belongs to. Without one it goes to the last tab. */
  split?: string | null
  unread?: boolean
  starred?: boolean
  muted?: boolean
  labels?: string[]
  /** Out of the inbox until then. An ISO time, or "someday". */
  snoozedUntil?: string | null
  /** An answer brings it back sooner. */
  snoozeIfNoReply?: boolean
  /** One line that says what it is about, and the points behind it. */
  summary?: string
  points?: string[]
  /** Answers that are ready to send. */
  replies?: { label: string; body: string }[]
  /** What was written and not sent. */
  draft?: MailDraft | null
}
export type MailSnippet = { id: string; name: string; body: string }
export type MailSettings = {
  /** After Done, open the next conversation. Off goes back to the list. */
  next: boolean
  /** Show who opened what you sent. */
  opens: boolean
  /** The bar with the keys at the bottom. */
  hints: boolean
  /** After a click, say which key does the same. */
  tips: boolean
  /** Seconds in which a message can still be taken back. */
  undoSend: number
}
export type OutgoingMail = MailDraft & {
  /** The conversation it answers, or the draft it was saved as. Missing for a new one. */
  threadId?: string
}
type Folder = "inbox" | "starred" | "drafts" | "sent" | "done" | "scheduled" | "reminders" | "muted" | "spam" | "trash" | "all"
/** A folder, or `label:` and the id of a label. */
export type MailPlace = Folder | `label:${string}`
export type OrchidMailOpen = "command" | "remind" | "label" | "move" | "menu" | "shortcuts" | "settings" | "compose" | "reply" | "send-later"

const DEFAULT_SETTINGS: MailSettings = { next: true, opens: true, hints: false, tips: true, undoSend: 5 }
const FOLDERS: { id: Folder; name: string; key: string }[] = [
  { id: "inbox", name: "Inbox", key: "i" },
  { id: "starred", name: "Starred", key: "s" },
  { id: "drafts", name: "Drafts", key: "d" },
  { id: "sent", name: "Sent", key: "t" },
  { id: "done", name: "Done", key: "e" },
  { id: "scheduled", name: "Scheduled", key: "p" },
  { id: "reminders", name: "Reminders", key: "h" },
  { id: "muted", name: "Muted", key: "m" },
  { id: "spam", name: "Spam", key: "!" },
  { id: "trash", name: "Trash", key: "#" },
  { id: "all", name: "All mail", key: "a" },
]
type Filter = "unread" | "starred" | "noreply"
const FILTERS: Record<Filter, string> = { unread: "Unread", starred: "Starred", noreply: "No reply" }
const NONE: never[] = []

export type OrchidMailScreenProps = {
  /** The person who is signed in. */
  me?: MailPerson
  defaultThreads?: MailThread[]
  people?: MailPerson[]
  labels?: MailLabel[]
  /** The tabs of the inbox. */
  splits?: { id: string; name: string }[]
  snippets?: MailSnippet[]
  /** The time it is, ISO. It runs on from there. Without it, the time of the newest message. */
  now?: string
  /** Where the clock is, such as "Asia/Manila". */
  timeZone?: string
  loading?: boolean
  /** Why the mail could not be loaded. */
  error?: string
  onRetry?: () => void
  /** Save new values of one or more conversations. If it throws or answers `{ error }`, they go back. */
  onUpdate?: (ids: string[], values: Partial<MailThread>) => SaveAnswer
  /** Send a message, or keep it until `sendAt`. It runs when the time to take it back is over. Answer the saved conversation, or its id. */
  onSend?: (mail: OutgoingMail) => Created<MailThread>
  /** Save a new conversation that is only a draft. Answer the saved one, so it gets the id of your server. */
  onCreate?: (thread: MailThread) => Created<MailThread>
  onCreateLabel?: (label: MailLabel) => Created<MailLabel>
  /** Upload a file and answer it. Without it there is no paperclip. */
  onAttach?: (file: File) => Promise<MailFile | { error: string }>
  /** Called with the whole list once a change is saved. */
  onChange?: (threads: MailThread[]) => void
  onPlaceChange?: (place: MailPlace, split?: string) => void
  onOpenChange?: (id: string | null) => void
  defaultSettings?: Partial<MailSettings>
  onSettingsChange?: (settings: MailSettings) => void
  defaultPlace?: MailPlace
  defaultSplit?: string
  defaultOpenId?: string | null
  defaultSelected?: string[]
  defaultSearch?: string
  /** A window or a panel to start with. */
  defaultOpen?: OrchidMailOpen
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** The calendar of your app. Without it the rail has no button for it. */
  calendarHref?: string
  /** Invite someone. Without it there is no link for it. */
  onInvite?: () => void
  /** The name of the workspace, at the bottom of the right column. */
  workspace?: string
  appName?: string
  logo?: React.ReactNode
  className?: string
}

/** What is being written, and where. */
type Writing = {
  key: string
  mode: "new" | "reply" | "reply-all" | "forward"
  threadId?: string
  start: MailDraft
  /** The ready answer it started from. */
  picked?: string
}
type WindowKind = "command" | "remind" | "later" | "remind-send" | "label" | "move" | "go-label" | "snippet"
type Notice = { id: number; text: string; bad?: boolean; action?: { label: string; run: () => void } }
type Command = {
  id: string
  name: string
  group: "Conversation" | "Move around" | "Write" | "Go to" | "Filter" | "Screen"
  icon: React.ComponentType<IconProps>
  keys?: string[]
  /** Not in the list of commands: a key only. */
  quiet?: boolean
}

/** What a value goes back to when there was none, so a server hears of it too. */
const EMPTY: Partial<MailThread> = { folder: "inbox", snoozedUntil: null, snoozeIfNoReply: false, draft: null, labels: [], unread: false, starred: false, muted: false }

export function OrchidMailScreen({
  me,
  defaultThreads = NONE,
  people = NONE,
  labels: givenLabels = NONE,
  splits = NONE,
  snippets = NONE,
  now: givenNow,
  timeZone,
  loading = false,
  error,
  onRetry,
  onUpdate,
  onSend,
  onCreate,
  onCreateLabel,
  onAttach,
  onChange,
  onPlaceChange,
  onOpenChange,
  defaultSettings,
  onSettingsChange,
  defaultPlace = "inbox",
  defaultSplit,
  defaultOpenId = null,
  defaultSelected = NONE,
  defaultSearch,
  defaultOpen,
  onNavigate,
  calendarHref,
  onInvite,
  workspace,
  appName = "Mail",
  logo,
  className,
}: OrchidMailScreenProps) {
  const list = useSavedList<MailThread>({ defaultItems: defaultThreads, onChange })
  const labelList = useSavedList<MailLabel>({ defaultItems: givenLabels })
  const threads = list.items
  const labels = labelList.items
  const mine = me?.email ?? ""

  const newest = React.useMemo(() => defaultThreads.reduce((latest, thread) => Math.max(latest, Date.parse(lastOf(thread)?.date ?? "") || 0), 0), [defaultThreads])
  const clock = useNow(givenNow ? Date.parse(givenNow) || newest : newest, !!givenNow)
  const hereZone = React.useSyncExternalStore(never, zoneHere, () => "UTC")
  const zone = timeZone ?? hereZone
  const mac = React.useSyncExternalStore(never, onMac, () => true)
  const wide = useMedia("(min-width: 1180px)")
  const nowWall = toWall(clock, zone)

  const firstSplit = splits[0]?.id ?? ""
  const [place, setPlace] = React.useState<MailPlace>(defaultPlace)
  const [split, setSplit] = React.useState(defaultSplit ?? firstSplit)
  const [filters, setFilters] = React.useState<Filter[]>(NONE)
  const [query, setQuery] = React.useState<string | null>(defaultSearch ?? null)
  const [cursor, setCursor] = React.useState<{ id: string | null; index: number; by: "key" | "mouse" }>({ id: null, index: 0, by: "mouse" })
  const [picked, setPicked] = React.useState<string[]>(defaultSelected)
  const [openedId, setOpenedId] = React.useState<string | null>(defaultOpenId)
  const [settings, setSettings] = React.useState<MailSettings>({ ...DEFAULT_SETTINGS, ...defaultSettings })
  const [menu, setMenu] = React.useState(defaultOpen === "menu")
  const [panel, setPanel] = React.useState<"shortcuts" | "settings" | null>(defaultOpen === "shortcuts" || defaultOpen === "settings" ? defaultOpen : null)
  const [details, setDetails] = React.useState(false)
  const [win, setWin] = React.useState<{ kind: WindowKind; open: boolean }>({
    kind: defaultOpen === "remind" || defaultOpen === "label" || defaultOpen === "move" ? defaultOpen : defaultOpen === "send-later" ? "later" : "command",
    open: defaultOpen === "command" || (defaultOpen === "send-later" && !!onSend) || (["remind", "label", "move"].includes(defaultOpen ?? "") && !!onUpdate),
  })
  const [writing, setWriting] = React.useState<Writing | null>(() => {
    if (!onSend) return null
    if (defaultOpen === "compose") return { key: "start", mode: "new", start: { to: [], subject: "", body: "" } }
    const thread = defaultOpen === "reply" || defaultOpen === "send-later" ? defaultThreads.find((other) => other.id === defaultOpenId) : undefined
    return thread ? { key: "start", mode: thread.draft?.forward ? "forward" : "reply-all", threadId: thread.id, start: thread.draft ?? answerTo(thread, lastOf(thread), "reply-all", mine) } : null
  })
  const [focusedMessage, setFocusedMessage] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<Notice | null>(null)
  const [tip, setTip] = React.useState<{ id: number; text: string; keys: string[] } | null>(null)
  const [cleared, setCleared] = React.useState(0)

  const root = React.useRef<HTMLDivElement>(null)
  const desk = React.useRef<Desk>(null)
  const pen = React.useRef<{ writing: Writing; draft: MailDraft } | null>(null)
  const penTimer = React.useRef(0)
  const draftIds = React.useRef(new Map<string, string>())
  const undos = React.useRef<{ id: number; run: () => void }[]>([])
  const sending = React.useRef(new Map<string, () => void>())
  const counter = React.useRef(0)
  const chord = React.useRef(0)
  const cameFrom = React.useRef<HTMLElement | null>(null)

  const book = React.useMemo<Book>(() => ({ me: mine, byEmail: new Map([...(me ? [me] : []), ...people].map((person) => [person.email, person])) }), [mine, me, people])
  const lastSplit = splits[splits.length - 1]?.id ?? ""
  const splitOf = (thread: MailThread) => (splits.some((other) => other.id === thread.split) ? thread.split! : lastSplit)

  const search = React.useMemo(() => (query === null ? null : readSearch(query, book, clock, zone)), [query, book, clock, zone])
  const searching = query !== null
  const inView = (thread: MailThread) => {
    if (search) return !!query?.trim() && search.test(thread)
    if (!isIn(thread, place, mine, clock) || (place === "inbox" && splits.length > 0 && splitOf(thread) !== split)) return false
    return filters.every((filter) => (filter === "unread" ? thread.unread : filter === "starred" ? thread.starred : lastOf(thread)?.from === mine))
  }
  const ahead = !searching && (place === "scheduled" || place === "reminders")
  const lines = layLines(
    threads.filter(inView).map((thread) => ({ thread, time: timeOf(thread, searching ? "all" : place, mine, clock) })),
    { now: nowWall, zone, ahead, files: searching }
  )
  const at = Math.max(0, cursor.id === null ? cursor.index : lines.findIndex((line) => line.thread.id === list.idNow(cursor.id!)))
  const cursorAt = cursor.id !== null && !lines.some((line) => line.thread.id === list.idNow(cursor.id!)) ? Math.min(cursor.index, lines.length - 1) : at
  const current = lines[cursorAt]?.thread
  const open = openedId === null ? undefined : threads.find((thread) => thread.id === list.idNow(openedId))
  const composing = writing?.mode === "new"
  const openAt = open ? lines.findIndex((line) => line.thread.id === open.id) : -1
  const selected = picked.filter((id) => lines.some((line) => line.thread.id === list.idNow(id)))
  const targets = composing ? NONE : open ? [open.id] : selected.length ? selected : current ? [current.id] : NONE
  const aimed = threads.filter((thread) => targets.includes(thread.id))
  const message = open ? (open.messages.find((other) => other.id === focusedMessage) ?? lastOf(open)) : undefined
  const isZero = !loading && !error && !open && !composing && !searching && place === "inbox" && !filters.length && !lines.length && threads.length > 0
  const canEdit = !!onUpdate

  /* Words at the bottom, and the way back. */

  function say(text: string, extra: Partial<Notice> = {}) {
    counter.current += 1
    setNotice({ id: counter.current, text, ...extra })
    return counter.current
  }
  function teach(event: { detail?: number } | undefined, text: string, keys: string) {
    if (!settings.tips || !event?.detail) return
    counter.current += 1
    setTip({ id: counter.current, text, keys: keySigns(keys, mac) })
  }
  function undo() {
    const last = undos.current.pop()
    if (!last) return void say("There is nothing to undo")
    say("Undone")
    last.run()
  }
  function sayWithUndo(text: string, run: () => void) {
    counter.current += 1
    const id = counter.current
    undos.current = [...undos.current.slice(-19), { id, run }]
    const back = () => {
      undos.current = undos.current.filter((other) => other.id !== id)
      say("Undone")
      run()
    }
    setNotice({ id, text, action: { label: "Undo", run: back } })
    return id
  }
  /** It is too late to take this back, so nothing offers it any more. */
  function dropUndo(id: number) {
    undos.current = undos.current.filter((other) => other.id !== id)
    /* A button that goes takes the focus with it, so the mail gets it first. */
    const button = document.activeElement
    if (button instanceof HTMLElement && button.dataset.notice === `${id}`) {
      button.blur()
      root.current?.querySelector<HTMLElement>("[data-current], [aria-label=Messages]")?.focus({ preventScroll: true })
    }
    setNotice((old) => (old?.id === id ? { ...old, action: undefined } : old))
  }

  /* Changes. They show at once and go back when the save fails. */

  async function put(changes: { id: string; values: Partial<MailThread> }[]) {
    const groups = new Map<string, { ids: string[]; values: Partial<MailThread> }>()
    for (const { id, values } of changes) {
      const key = JSON.stringify(values)
      const group = groups.get(key) ?? { ids: [], values }
      group.ids.push(id)
      groups.set(key, group)
    }
    const answers = await Promise.all([...groups.values()].map(({ ids, values }) => list.change({ ids, apply: patchItems(ids, values), save: (now) => onUpdate?.(ids.map(now), emptied(values)) })))
    const failed = answers.find((answer) => answer && !answer.replaced)
    if (failed) say(`That was not saved, so it is back as it was. ${failed.error}`, { bad: true })
    return !failed
  }

  function act(ids: readonly string[], how: Partial<MailThread> | ((thread: MailThread) => Partial<MailThread>), said?: string, undone?: () => void) {
    const about = list.current().filter((thread) => ids.some((id) => list.currentId(id) === thread.id))
    if (!about.length || !canEdit) return
    const changes = about.map((thread) => ({ id: thread.id, values: typeof how === "function" ? how(thread) : how }))
    const before = about.map((thread, n) => ({
      id: thread.id,
      values: Object.fromEntries(Object.keys(changes[n].values).map((key) => [key, thread[key as keyof MailThread] ?? EMPTY[key as keyof MailThread]])) as Partial<MailThread>,
    }))
    const gone = about.filter((thread, n) => !inView({ ...thread, ...changes[n].values })).map((thread) => thread.id)
    if (gone.length) {
      const index = open ? Math.max(0, openAt) : lines.findIndex((line) => gone.includes(line.thread.id))
      const rest = lines.filter((line) => !gone.includes(line.thread.id))
      const next = rest[Math.min(index - lines.slice(0, index).filter((line) => gone.includes(line.thread.id)).length, rest.length - 1)]?.thread
      setCursor({ id: next?.id ?? null, index, by: "key" })
      if (open && gone.includes(open.id)) {
        if (settings.next && next) show(next)
        else setOpenedId(null)
      }
      setPicked(NONE)
    }
    if (!said) {
      void put(changes)
      return
    }
    const id = sayWithUndo(said, () => {
      setCursor((old) => ({ ...old, id: before[0].id, by: "key" }))
      undone?.()
      void put(before)
    })
    void put(changes).then((ok) => {
      if (!ok) undos.current = undos.current.filter((other) => other.id !== id)
    })
  }

  const many = (count: number, one: string, more: string) => (count === 1 ? one : `${count} ${more}`)
  function done(ids: readonly string[]) {
    setCleared((count) => count + ids.length)
    act(ids, { folder: "done", unread: false, snoozedUntil: null }, many(ids.length, "Marked as done", "marked as done"), () => setCleared((count) => count - ids.length))
  }
  const toInbox = (ids: readonly string[]) => act(ids, { folder: "inbox", snoozedUntil: null, muted: false }, many(ids.length, "Moved to the inbox", "moved to the inbox"))
  const trash = (ids: readonly string[]) => act(ids, { folder: "trash" }, many(ids.length, "Moved to trash", "moved to trash"))
  const spam = (ids: readonly string[]) => act(ids, { folder: "spam" }, many(ids.length, "Marked as spam", "marked as spam"))
  function star(ids: readonly string[]) {
    const on = !aimed.every((thread) => thread.starred)
    act(ids, { starred: on }, many(ids.length, on ? "Starred" : "Star taken off", on ? "starred" : "stars taken off"))
  }
  function unread(ids: readonly string[]) {
    const on = !aimed.every((thread) => thread.unread)
    act(ids, { unread: on }, many(ids.length, on ? "Marked as unread" : "Marked as read", on ? "marked as unread" : "marked as read"))
    if (on && open) back()
  }
  function mute(ids: readonly string[]) {
    const on = !aimed.every((thread) => thread.muted)
    act(ids, { muted: on }, many(ids.length, on ? "Muted. New answers skip the inbox" : "No longer muted", on ? "muted" : "no longer muted"))
  }
  function remind(ids: readonly string[], when: When, noReply = false) {
    const until = when.at === "someday" ? "someday" : new Date(fromWall(when.at, zone)).toISOString()
    act(ids, { folder: "inbox", snoozedUntil: until, snoozeIfNoReply: noReply }, when.at === "someday" ? "Kept with no date" : `Comes back ${aheadText(when.at, nowWall)}`)
  }
  function toggleLabel(ids: readonly string[], label: MailLabel) {
    const on = !aimed.every((thread) => thread.labels?.includes(label.id))
    act(ids, (thread) => ({ labels: [...(thread.labels ?? []).filter((id) => id !== label.id), ...(on ? [label.id] : [])] }), on ? `Labelled ${label.name}` : `${label.name} taken off`)
  }
  async function addLabel(ids: readonly string[], name: string) {
    const tones = Object.keys(TONES) as LabelTone[]
    const label: MailLabel = { id: newId("label"), name, tone: tones[labels.length % tones.length] }
    const failed = await labelList.change({ ids: [label.id], creates: true, apply: addItem(label, true), save: () => onCreateLabel?.(label) })
    if (failed) say(`The label was not made. ${failed.error}`, { bad: true })
    else act(ids, (thread) => ({ labels: [...(thread.labels ?? []), labelList.currentId(label.id)] }), `Labelled ${name}`)
  }

  /* Where you are. */

  function show(thread: MailThread) {
    leaveWriting()
    setOpenedId(thread.id)
    setFocusedMessage(null)
    onOpenChange?.(thread.id)
    if (thread.unread && canEdit) void put([{ id: thread.id, values: { unread: false } }])
    const draft = keptDraft(thread.id)
    if (draft && onSend) write(modeOf(thread, draft), thread, { start: draft })
  }
  function openLine(id: string) {
    const index = lines.findIndex((line) => line.thread.id === id)
    if (index < 0) return
    setCursor({ id, index, by: "key" })
    show(lines[index].thread)
  }
  function back() {
    leaveWriting()
    setOpenedId(null)
    setDetails(false)
    onOpenChange?.(null)
    setCursor((old) => ({ ...old, by: "key" }))
  }
  function go(next: MailPlace, nextSplit = split) {
    leaveWriting()
    setMenu(false)
    setQuery(null)
    setPicked(NONE)
    setOpenedId(null)
    setFilters(NONE)
    setPlace(next)
    setSplit(nextSplit)
    setCursor({ id: null, index: 0, by: "key" })
    onPlaceChange?.(next, next === "inbox" ? nextSplit : undefined)
  }
  function move(by: number, extend = false) {
    if (open) {
      const next = lines[(openAt < 0 ? cursorAt : openAt) + by]?.thread
      if (next) openLine(next.id)
      else say(by > 0 ? "This is the last conversation" : "This is the first conversation")
      return
    }
    const next = Math.min(Math.max(cursorAt + by, 0), lines.length - 1)
    if (!lines[next]) return
    if (extend) setPicked([...new Set([...selected, current?.id ?? "", lines[next].thread.id].filter(Boolean))])
    setCursor({ id: lines[next].thread.id, index: next, by: "key" })
  }
  function switchSplit(by: number) {
    const index = splits.findIndex((other) => other.id === split)
    const next = splits[place === "inbox" ? (index + by + splits.length) % splits.length : 0]
    if (next) go("inbox", next.id)
  }
  function pick(id: string, range = false) {
    const from = lines.findIndex((line) => line.thread.id === (current?.id ?? id))
    const to = lines.findIndex((line) => line.thread.id === id)
    const span = range ? lines.slice(Math.min(from, to), Math.max(from, to) + 1).map((line) => line.thread.id) : [id]
    setPicked(range ? [...new Set([...selected, ...span])] : selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id])
    setCursor({ id, index: to, by: "mouse" })
  }
  function openWindow(kind: WindowKind) {
    const active = document.activeElement
    if (active instanceof HTMLElement && !active.closest("[data-slot=popover-content]")) cameFrom.current = active
    setWin({ kind, open: true })
  }
  const closeWindow = () => setWin((old) => ({ ...old, open: false }))
  /* The settings take the focus, and closing a panel gives it back to the mail. */
  const hadPanel = React.useRef(false)
  React.useEffect(() => {
    if (panel === "settings") root.current?.querySelector<HTMLElement>("aside [role=switch]")?.focus({ preventScroll: true })
    else if (!panel && hadPanel.current && document.activeElement === document.body) root.current?.querySelector<HTMLElement>("[data-current], [aria-label=Messages]")?.focus({ preventScroll: true })
    hadPanel.current = !!panel
  }, [panel])
  function openSearch() {
    leaveWriting()
    setOpenedId(null)
    setPicked(NONE)
    setQuery((old) => old ?? "")
  }
  function escape() {
    if (menu) setMenu(false)
    else if (panel) setPanel(null)
    else if (writing && composing) back()
    else if (writing) leaveWriting()
    else if (open) back()
    else if (selected.length) setPicked(NONE)
    else if (searching) setQuery(null)
    else if (filters.length) setFilters(NONE)
    else if (place !== "inbox") go("inbox")
  }

  /* Writing. What is in the fields lives in the composer, and in `pen` for when you walk away. */

  function write(mode: Writing["mode"], thread?: MailThread, from: { start?: MailDraft; body?: string; about?: MailMessage } = {}) {
    if (!onSend) return
    leaveWriting()
    const fresh = thread && mode !== "new" ? answerTo(thread, from.about ?? message ?? lastOf(thread), mode, mine) : { to: [], subject: "", body: "" }
    /* A conversation keeps one draft. An answer goes on with it, and one of another kind takes its words and files along. */
    const kept = !from.start && thread ? keptDraft(thread.id) : null
    const start = from.start ?? (kept && !!kept.forward === !!fresh.forward ? kept : joined(fresh, kept))
    const body = from.body === undefined || start.body.includes(from.body) ? start.body : under(start.body, from.body)
    if (mode === "new" && !thread) setOpenedId(null)
    setWriting({ key: newId("write"), mode, threadId: thread?.id, start: { ...start, body } })
  }
  /** What was written in a conversation and not sent, as it is after the last save. */
  function keptDraft(id: string) {
    const draft = list.current().find((other) => other.id === list.currentId(id))?.draft
    return draft && !draft.sendAt ? draft : null
  }
  function keepDraft() {
    window.clearTimeout(penTimer.current)
    const held = pen.current
    pen.current = null
    if (!held) return
    const { writing, draft } = held
    const saved = { ...draft, savedAt: new Date(clock).toISOString() }
    const id = writing.threadId ?? draftIds.current.get(writing.key)
    if (id) void put([{ id: list.currentId(id), values: { draft: emptyDraft({ ...draft, to: writing.mode === "new" || writing.mode === "forward" ? draft.to : [], subject: writing.mode === "new" ? draft.subject : "" }) ? null : saved, ...(writing.mode === "new" && { subject: draft.subject }) } }])
    else if (!emptyDraft(draft)) {
      const thread: MailThread = { id: newId("mail"), subject: draft.subject, folder: "done", messages: [], draft: saved }
      draftIds.current.set(writing.key, thread.id)
      void list.change({ ids: [thread.id], creates: true, apply: addItem(thread), save: onCreate && (() => onCreate(thread)) }).then((failed) => {
        if (!failed) return
        /* It was never made, so the next save makes it, and a send does not look for it. */
        if (draftIds.current.get(writing.key) === thread.id) draftIds.current.delete(writing.key)
        say(`The draft was not saved. ${failed.error}`, { bad: true })
      })
    }
  }
  function leaveWriting() {
    keepDraft()
    setWriting(null)
  }
  const onEdit = useStable((from: Writing, draft: MailDraft) => {
    pen.current = { writing: from, draft }
    window.clearTimeout(penTimer.current)
    penTimer.current = window.setTimeout(keepDraft, 1500)
  })
  function throwAway(from: Writing, draft: MailDraft) {
    window.clearTimeout(penTimer.current)
    pen.current = null
    const id = from.threadId ?? draftIds.current.get(from.key)
    const thread = id && list.current().find((other) => other.id === list.currentId(id))
    setWriting(null)
    if (thread && thread.messages.length) act([thread.id], { draft: null })
    else if (thread) {
      act([thread.id], { folder: "trash" })
      setOpenedId(null)
    }
    if (emptyDraft(draft) || !draft.body.trim()) return
    sayWithUndo("Draft thrown away", () => {
      keepDraft()
      const start = joined(draft, from.threadId && thread && thread.messages.length ? keptDraft(from.threadId) : null)
      if (thread && !thread.messages.length) void put([{ id: thread.id, values: { folder: "done" } }])
      if (from.threadId) setOpenedId(from.threadId)
      setWriting({ ...from, start })
      onEdit(from, start)
    })
  }

  function showDraft(id?: string) {
    const thread = id && list.current().find((other) => other.id === list.currentId(id))
    if (thread) show(thread)
  }
  /** Fields that are open in a conversation follow its draft when that gets more words. */
  const showAgain = useStable((id: string) => {
    if (writing?.threadId && list.currentId(writing.threadId) === list.currentId(id)) showDraft(id)
  })

  /** Shows the message as sent, waits until the time to take it back is over, then hands it to the app. */
  async function send(from: Writing, draft: MailDraft, alsoDone = false) {
    if (!onSend) return
    window.clearTimeout(penTimer.current)
    pen.current = null
    const threadId = from.threadId ?? draftIds.current.get(from.key)
    const id = threadId ? list.currentId(threadId) : newId("mail")
    const before = keptDraft(id)
    /** What was written, back in the fields. What was written in the conversation since goes under it. */
    const whole = () => {
      keepDraft()
      const since = keptDraft(id)
      return joined({ ...draft, sendAt: undefined }, since === before ? null : since)
    }
    const about = from.mode === "forward" ? list.current().find((thread) => thread.id === id) : undefined
    const forwarded = about && lastOf(about)
    const mail: MailDraft = { ...draft, savedAt: undefined }
    const sent: MailMessage = {
      id: newId("message"),
      from: mine,
      to: mail.to,
      cc: mail.cc,
      date: new Date(clock).toISOString(),
      body: mail.body.trim(),
      files: mail.files,
      quote: forwarded && `From ${nameOf(book, forwarded.from)}\n\n${forwarded.body}`,
    }
    const change = (thread: MailThread): MailThread => {
      if (mail.sendAt) return { ...thread, subject: thread.messages.length ? thread.subject : mail.subject, draft: mail }
      return {
        ...thread,
        draft: null,
        unread: false,
        messages: thread.messages.some((other) => other.id === sent.id) ? thread.messages : [...thread.messages, sent],
        ...(from.mode === "new" && { subject: mail.subject, folder: "done" }),
        ...(alsoDone && { folder: "done" }),
        ...(mail.remindAt && { folder: "inbox", snoozedUntil: mail.remindAt, snoozeIfNoReply: true }),
      }
    }
    const fresh: MailThread = change({ id, subject: mail.subject, folder: "done", messages: [] })
    const key = newId("send")
    let takenBack = false
    const wait = new Promise<void>((pass) => {
      const timer = window.setTimeout(pass, settings.undoSend * 1000)
      sending.current.set(key, () => {
        window.clearTimeout(timer)
        pass()
      })
    })
    const again = () => {
      const start = whole()
      if (from.threadId) setOpenedId(from.threadId)
      else setOpenedId(null)
      const key = newId("write")
      const kept = draftIds.current.get(from.key)
      if (kept) draftIds.current.set(key, kept)
      const writing = { ...from, key, start }
      setWriting(writing)
      onEdit(writing, start)
    }

    if (alsoDone && open) done([open.id])
    setWriting(null)
    if (from.mode === "new") {
      setOpenedId(null)
      setCursor((old) => ({ ...old, by: "key" }))
    }
    const who = together(mail.to.map((email) => nameOf(book, email)))
    const run = () => {
      takenBack = true
      sending.current.get(key)?.()
      if (alsoDone) void put([{ id: list.currentId(id), values: { folder: "inbox" } }])
      again()
    }
    const undoId = settings.undoSend ? sayWithUndo(mail.sendAt ? `Goes out ${aheadText(toWall(Date.parse(mail.sendAt), zone), nowWall)}` : "Message sent", run) : say("Message sent")

    const failed = await list.change({
      ids: [id],
      creates: true,
      apply: threadId ? (all, now) => all.map((thread) => (thread.id === now(id) ? change(thread) : thread)) : addItem(fresh),
      save: async (now) => {
        await wait
        sending.current.delete(key)
        if (takenBack) return { error: "Taken back" }
        dropUndo(undoId)
        return onSend({ ...mail, threadId: threadId && now(id), forward: from.mode === "forward" || undefined })
      },
    })
    if (takenBack || !failed) return
    /* What was written is never lost: it goes back to being a draft. */
    const back = whole()
    if (threadId) void put([{ id: list.currentId(id), values: { draft: { ...back, savedAt: sent.date } } }])
    else pen.current = { writing: { ...from, key }, draft: back }
    keepDraft()
    showAgain(id)
    say(`Not sent to ${who}. ${failed.error}`, {
      bad: true,
      action: { label: "Open", run: () => showDraft(threadId ?? draftIds.current.get(key)) },
    })
  }
  function attached(file: File) {
    return onAttach ? onAttach(file) : Promise.resolve({ error: "Files are off here." })
  }

  /* A conversation the screen starts with has been read too. */
  const startRead = useStable(() => {
    if (open?.unread && canEdit) void put([{ id: open.id, values: { unread: false } }])
  })
  React.useEffect(startRead, [startRead])

  /* Leaving the page sends what still waits. */
  const flush = useStable(() => {
    keepDraft()
    sending.current.forEach((pass) => pass())
  })
  React.useEffect(() => {
    window.addEventListener("pagehide", flush)
    return () => {
      window.removeEventListener("pagehide", flush)
      flush()
    }
  }, [flush])

  /* Everything there is to do right now. The keys, the buttons and the command window all read this. */

  const some = targets.length > 0
  const inInbox = aimed.every((thread) => (thread.folder ?? "inbox") === "inbox" && !awayAt(thread, clock))
  const edit = some && canEdit
  /* One that is still to go out has to be taken back first. */
  const answer = !!open?.messages.length && !open.draft?.sendAt && !!onSend
  const all: (Command | false)[] = [
    edit && { id: "done", name: "Mark done", group: "Conversation", icon: CheckIcon, keys: ["e"] },
    edit && { id: "remind", name: "Remind me", group: "Conversation", icon: ClockIcon, keys: ["h"] },
    edit && !inInbox && { id: "to-inbox", name: "Move to inbox", group: "Conversation", icon: InboxIcon, keys: ["shift+e"] },
    answer && { id: "reply", name: "Reply", group: "Write", icon: ReplyIcon, keys: ["r"] },
    answer && { id: "reply-all", name: "Reply all", group: "Write", icon: ReplyAllIcon, keys: ["enter", "a"] },
    answer && { id: "forward", name: "Forward", group: "Write", icon: ForwardIcon, keys: ["f"] },
    edit && { id: "star", name: aimed.every((thread) => thread.starred) ? "Take the star off" : "Star", group: "Conversation", icon: StarIcon, keys: ["s"] },
    edit && { id: "unread", name: aimed.every((thread) => thread.unread) ? "Mark read" : "Mark unread", group: "Conversation", icon: MailIcon, keys: ["u"] },
    edit && (labels.length > 0 || !!onCreateLabel) && { id: "label", name: "Add or remove label", group: "Conversation", icon: TagIcon, keys: ["l"] },
    edit && { id: "move", name: "Move", group: "Conversation", icon: FolderIcon, keys: ["v"] },
    edit && { id: "mute", name: aimed.every((thread) => thread.muted) ? "Unmute" : "Mute", group: "Conversation", icon: BellOffIcon, keys: ["m"] },
    edit && { id: "trash", name: "Move to trash", group: "Conversation", icon: TrashIcon, keys: ["#", "backspace"] },
    edit && { id: "spam", name: "Mark as spam", group: "Conversation", icon: CircleAlertIcon, keys: ["!"] },
    canEdit && { id: "undo", name: "Undo", group: "Conversation", icon: UndoIcon, keys: ["z", "mod+z"] },
    !!onSend && { id: "compose", name: "New message", group: "Write", icon: SquarePenIcon, keys: ["c"] },
    { id: "search", name: "Search", group: "Go to", icon: SearchIcon, keys: ["/"] },
    { id: "next", name: "Next conversation", group: "Move around", icon: ChevronDownIcon, keys: open ? ["j"] : ["j", "arrowdown"], quiet: true },
    { id: "previous", name: "Previous conversation", group: "Move around", icon: ChevronUpIcon, keys: open ? ["k"] : ["k", "arrowup"], quiet: true },
    !open && some && { id: "open", name: "Open conversation", group: "Move around", icon: MailIcon, keys: ["enter", "o"], quiet: true },
    !!open && { id: "next-message", name: "Next message", group: "Move around", icon: ChevronDownIcon, keys: ["n"], quiet: true },
    !!open && { id: "previous-message", name: "Previous message", group: "Move around", icon: ChevronUpIcon, keys: ["p"], quiet: true },
    { id: "back", name: "Back", group: "Move around", icon: ArrowLeftIcon, keys: ["escape"], quiet: true },
    !open && splits.length > 1 && { id: "split-next", name: "Next tab", group: "Move around", icon: InboxIcon, keys: ["arrowright"], quiet: true },
    !open && splits.length > 1 && { id: "split-previous", name: "Previous tab", group: "Move around", icon: InboxIcon, keys: ["arrowleft"], quiet: true },
    !open && some && { id: "select", name: "Select conversation", group: "Move around", icon: CheckIcon, keys: ["x"], quiet: true },
    !open && some && { id: "select-down", name: "Select the next one too", group: "Move around", icon: CheckIcon, keys: ["shift+j", "shift+arrowdown"], quiet: true },
    !open && some && { id: "select-up", name: "Select the one above too", group: "Move around", icon: CheckIcon, keys: ["shift+k", "shift+arrowup"], quiet: true },
    !open && lines.length > 0 && { id: "select-all", name: "Select all", group: "Conversation", icon: CheckCheckIcon, keys: ["mod+a"] },
    ...FOLDERS.map((folder): Command => ({ id: `go-${folder.id}`, name: `Go to ${folder.name}`, group: "Go to", icon: folder.id === "inbox" ? InboxIcon : FolderIcon, keys: [`g ${folder.key}`] })),
    labels.length > 0 && { id: "go-label", name: "Go to a label", group: "Go to", icon: TagIcon, keys: ["g l"] },
    ...(Object.keys(FILTERS) as Filter[]).map((filter): Command => ({ id: `filter-${filter}`, name: `Show ${FILTERS[filter].toLowerCase()} only`, group: "Filter", icon: FilterIcon, keys: [{ unread: "shift+u", starred: "shift+s", noreply: "shift+r" }[filter]] })),
    { id: "command", name: "All commands", group: "Screen", icon: ZapIcon, keys: ["mod+k"], quiet: true },
    { id: "menu", name: "Folders and labels", group: "Screen", icon: MenuIcon, keys: ["g g"] },
    { id: "shortcuts", name: "Keyboard shortcuts", group: "Screen", icon: CircleHelpIcon, keys: ["?"] },
    { id: "settings", name: "Settings", group: "Screen", icon: SettingsIcon, keys: ["mod+,"] },
  ]
  const commands = all.filter((command) => !!command)
  function toggleFilter(filter: Filter) {
    setOpenedId(null)
    setCursor({ id: null, index: 0, by: "key" })
    setFilters((old) => (old.includes(filter) ? old.filter((other) => other !== filter) : [...old, filter]))
  }
  function stepMessage(by: number) {
    if (!open || !message) return
    const next = open.messages[open.messages.indexOf(message) + by]
    if (next) setFocusedMessage(next.id)
  }
  function toSettings(values: Partial<MailSettings>) {
    const next = { ...settings, ...values }
    setSettings(next)
    onSettingsChange?.(next)
  }

  const perform = useStable((id: string) => {
    const deeds: Record<string, () => void> = {
      done: () => done(targets),
      remind: () => openWindow("remind"),
      "to-inbox": () => toInbox(targets),
      reply: () => write("reply", open),
      "reply-all": () => write("reply-all", open),
      forward: () => write("forward", open),
      star: () => star(targets),
      unread: () => unread(targets),
      label: () => openWindow("label"),
      move: () => openWindow("move"),
      mute: () => mute(targets),
      trash: () => trash(targets),
      spam: () => spam(targets),
      undo,
      compose: () => write("new"),
      search: openSearch,
      next: () => move(1),
      previous: () => move(-1),
      open: () => current && openLine(current.id),
      "next-message": () => stepMessage(1),
      "previous-message": () => stepMessage(-1),
      back: escape,
      "split-next": () => switchSplit(1),
      "split-previous": () => switchSplit(-1),
      select: () => current && pick(current.id),
      "select-down": () => move(1, true),
      "select-up": () => move(-1, true),
      "select-all": () => setPicked(lines.map((line) => line.thread.id)),
      "go-label": () => openWindow("go-label"),
      command: () => openWindow("command"),
      menu: () => setMenu((old) => !old),
      shortcuts: () => setPanel((old) => (old === "shortcuts" ? null : "shortcuts")),
      settings: () => setPanel((old) => (old === "settings" ? null : "settings")),
    }
    if (deeds[id]) deeds[id]()
    else if (id.startsWith("go-")) go(id.slice(3) as Folder)
    else if (id.startsWith("filter-")) toggleFilter(id.slice(7) as Filter)
  })

  const onKey = useStable((event: KeyboardEvent) => {
    /* A tooltip that is open keeps Escape for itself. Here one press closes it and goes back. */
    const taken = event.defaultPrevented && !(event.key === "Escape" && document.querySelector("[data-slot=tooltip-content]"))
    if (taken || event.altKey || event.isComposing || win.open || loading) return
    const target = event.target as HTMLElement
    const name = keyName(event)
    const inside = target === document.body || !!root.current?.contains(target)
    if (!inside) return
    if (isTyping(target)) {
      if (name === "mod+k") {
        event.preventDefault()
        openWindow("command")
      }
      return
    }
    /* A button or a link that has the focus keeps its own keys. */
    const control = target.closest("button, a, [role=switch], [role=tab]")
    if (control && ["enter", " ", "arrowleft", "arrowright"].includes(name)) return
    if (chord.current && event.timeStamp - chord.current < 1500 && !name.startsWith("mod")) {
      chord.current = 0
      const found = commands.find((command) => command.keys?.includes(`g ${name.replace("shift+", "")}`))
      if (found) {
        event.preventDefault()
        perform(found.id)
        return
      }
    }
    if (name === "g") {
      chord.current = event.timeStamp
      event.preventDefault()
      return
    }
    if (open && /^[1-9]$/.test(name) && !writing) {
      const ready = open.replies?.[Number(name) - 1]
      if (ready && lastOf(open)?.from !== mine) {
        event.preventDefault()
        write("reply-all", open, { body: ready.body, about: lastOf(open) })
      }
      return
    }
    const found = commands.find((command) => command.keys?.includes(name))
    if (!found) return
    event.preventDefault()
    setTip(null)
    perform(found.id)
  })
  React.useEffect(() => {
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onKey])

  const openRow = useStable((id: string) => {
    if (selected.length) pick(id)
    else openLine(id)
  })
  const pickRow = useStable(pick)
  const hoverRow = useStable((id: string) => {
    if (id !== current?.id) setCursor({ id, index: lines.findIndex((line) => line.thread.id === id), by: "mouse" })
  })
  const rowAction = useStable((action: "done" | "remind" | "command", id: string, event?: React.MouseEvent) => {
    setCursor({ id, index: lines.findIndex((line) => line.thread.id === id), by: "mouse" })
    if (action === "done") {
      done([id])
      teach(event, "The key for this is", "e")
    } else openWindow(action)
  })
  const press = (id: string, event?: React.MouseEvent) => {
    const command = commands.find((other) => other.id === id)
    if (!command) return
    perform(id)
    if (command.keys && !["remind", "label", "move", "command", "search", "menu"].includes(id)) teach(event, "The key for this is", command.keys[0])
  }

  const placeName = place.startsWith("label:") ? (labels.find((label) => label.id === labelList.idNow(place.slice(6)))?.name ?? "Label") : (FOLDERS.find((folder) => folder.id === place)?.name ?? "")
  const counts = new Map(splits.map((tab) => [tab.id, 0]))
  for (const thread of threads) if (isIn(thread, "inbox", mine, clock)) counts.set(splitOf(thread), (counts.get(splitOf(thread)) ?? 0) + 1)
  const nextFull = splits.find((tab) => tab.id !== split && counts.get(tab.id))
  const person = message ? (message.from === mine ? (message.to[0] ?? mine) : message.from) : undefined

  const aside = panel === "shortcuts" ? (
    <Shortcuts mac={mac} onClose={() => setPanel(null)} />
  ) : panel === "settings" ? (
    <Settings settings={settings} canSend={!!onSend} onChange={toSettings} onClose={() => setPanel(null)} />
  ) : searching && !open ? (
    <SearchTips onPick={(word) => setQuery((old) => `${old?.trim() ? `${old.trim()} ` : ""}${word}`)} />
  ) : person ? (
    <PersonCard
      email={person}
      book={book}
      threads={threads}
      openId={open?.id}
      onOpen={(thread) => show(thread)}
      onWrite={onSend && (() => write("new", undefined, { start: { to: [person], subject: "", body: "" } }))}
      onSearch={() => {
        setOpenedId(null)
        setQuery(`from:${person}`)
      }}
      onNavigate={onNavigate}
    />
  ) : (
    <Opens threads={threads} book={book} on={settings.opens} now={clock} onOpen={(thread) => show(thread)} />
  )
  const foot = (
    <AsideFoot
      workspace={workspace}
      onInvite={onInvite}
      calendarHref={calendarHref}
      onNavigate={onNavigate}
      panel={panel}
      onPanel={(next) => setPanel((old) => (old === next ? null : next))}
    />
  )
  const view = { book, zone, now: clock, nowWall, labels, mac }

  return (
    <TooltipProvider delayDuration={500}>
      <div
        ref={root}
        data-density="compact"
        data-orchid-motion=""
        className={cn(look, "relative flex h-svh w-full overflow-hidden bg-page text-[12px] leading-4 text-ink", className)}
      >
        <style href="orchid-mail" precedence="default">
          {MOTION}
        </style>
        <h1 className="sr-only">{appName}</h1>
        {isZero && <Horizon hour={new Date(nowWall).getUTCHours()} />}
        <Rail appName={appName} logo={logo} calendarHref={calendarHref} onNavigate={onNavigate} clear={isZero} />
        <main className="relative flex min-w-0 flex-1 flex-col">
          {composing && writing ? (
            <ComposePage onBack={back}>
              <Composer
                key={writing.key}
                desk={desk}
                writing={writing}
                view={view}
                people={people}
                snippets={snippets.length > 0}
                onEdit={onEdit}
                onSend={send}
                onWindow={openWindow}
                onThrowAway={throwAway}
                onLeave={escape}
                onAttach={onAttach && attached}
              />
            </ComposePage>
          ) : open ? (
            <Conversation
              key={list.keyOf(open.id)}
              thread={open}
              view={view}
              focused={message?.id}
              onFocus={setFocusedMessage}
              hasNext={openAt < lines.length - 1 && openAt >= 0}
              hasPrevious={openAt > 0}
              has={(id) => commands.some((command) => command.id === id)}
              onPress={press}
              onBack={back}
              showOpens={settings.opens}
              onReady={(body) => write("reply-all", open, { body, about: lastOf(open) })}
              onReply={(mode, about) => write(mode, open, { about })}
              onDetails={() => setDetails(true)}
              onCancelSend={
                canEdit && onSend && open.draft?.sendAt
                  ? () => {
                      const draft = { ...open.draft!, sendAt: undefined }
                      void put([{ id: open.id, values: { draft } }])
                      write(modeOf(open, draft), open, { start: draft })
                    }
                  : undefined
              }
            >
              {writing && (
                <Composer
                  key={writing.key}
                  desk={desk}
                  writing={writing}
                  view={view}
                  people={people}
                  snippets={snippets.length > 0}
                  onEdit={onEdit}
                  onSend={send}
                  onWindow={openWindow}
                  onThrowAway={throwAway}
                  onLeave={escape}
                  onAttach={onAttach && attached}
                />
              )}
            </Conversation>
          ) : (
            <>
              <ListHeader
                query={query}
                onQuery={(next) => {
                  setQuery(next)
                  setCursor({ id: null, index: 0, by: "mouse" })
                }}
                onLeaveSearch={() => setCursor((old) => ({ ...old, id: lines[0]?.thread.id ?? null, index: 0, by: "key" }))}
                selected={selected.length}
                onClear={() => setPicked(NONE)}
                tabs={place === "inbox" ? splits.map((tab) => ({ ...tab, count: counts.get(tab.id) ?? 0 })) : NONE}
                split={split}
                onSplit={(id) => go("inbox", id)}
                name={placeName}
                filters={filters}
                onFilter={toggleFilter}
                menu={menu}
                clear={isZero}
                has={(id) => commands.some((command) => command.id === id)}
                onPress={press}
              />
              {loading ? (
                <Skeleton />
              ) : error ? (
                <Middle icon={CircleAlertIcon} title="Your mail did not load" text={error}>
                  {onRetry && (
                    <button type="button" onClick={onRetry} className={cn(plainButton, "mt-4")}>
                      Try again
                    </button>
                  )}
                </Middle>
              ) : isZero ? (
                <Zero cleared={cleared} next={nextFull && { name: nextFull.name, count: counts.get(nextFull.id) ?? 0, go: () => go("inbox", nextFull.id) }} />
              ) : lines.length ? (
                <List
                  key={`${place} ${split} ${filters.join()} ${searching}`}
                  lines={lines}
                  threads={threads}
                  keyOf={list.keyOf}
                  view={view}
                  place={searching ? "all" : place}
                  current={current?.id}
                  by={cursor.by}
                  held={!win.open && !menu}
                  typing={searching}
                  picked={selected}
                  words={search?.words ?? NONE}
                  name={searching ? "Results" : place === "inbox" ? (splits.find((tab) => tab.id === split)?.name ?? "Inbox") : placeName}
                  canEdit={canEdit}
                  onOpen={openRow}
                  onPick={pickRow}
                  onHover={hoverRow}
                  onAct={rowAction}
                />
              ) : searching ? (
                <Middle title={query.trim() ? "No conversations found" : ""} text={query.trim() ? "Try fewer words, or in:trash and in:spam for what was thrown away." : ""} />
              ) : (
                <Middle
                  title={filters.length ? "Nothing matches this filter" : threads.length ? `Nothing in ${placeName.toLowerCase()}` : "No mail yet"}
                  text={filters.length ? "Take the filter off to see the rest." : threads.length ? "" : "New messages show up here on their own."}
                />
              )}
              {onSend && !selected.length && !isZero && (
                <button
                  type="button"
                  aria-label="New message"
                  onClick={() => write("new")}
                  className="absolute end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 grid size-14 place-items-center rounded-full bg-brand text-brand-ink shadow-(--card-shadow-on) focus-ring md:hidden"
                >
                  <SquarePenIcon size={22} play="none" />
                </button>
              )}
            </>
          )}
          {settings.hints && !isZero && <Hints open={!!open} writing={!!writing} mac={mac} onClose={() => toSettings({ hints: false })} />}
        </main>
        <aside
          aria-label="Details"
          className={cn("relative hidden w-[365px] shrink-0 flex-col border-s border-line bg-canvas min-[1180px]:flex", isZero && "border-white/25 bg-black/30 text-white [--ink-2:#ffffff] [--ink:#ffffff]")}
        >
          {aside}
          {!panel && foot}
        </aside>
        {wide === false && (
          <Sheet
            open={!!panel || details}
            onOpenChange={(next) => {
              if (next) return
              setPanel(null)
              setDetails(false)
            }}
          >
            <SheetContent
              side="right"
              showCloseButton={false}
              data-density="compact"
              onOpenAutoFocus={(event) => {
                event.preventDefault()
                if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus()
              }}
              className={cn(look, "w-[min(365px,100%)] gap-0 bg-canvas p-0 text-[12px] leading-4 text-ink outline-none max-md:text-[14px] max-md:leading-5")}
            >
              <SheetTitle className="sr-only">Details</SheetTitle>
              <SheetDescription className="sr-only">More about what is on the screen.</SheetDescription>
              {!panel && (
                <IconButton label="Close" icon={XIcon} onClick={() => setDetails(false)} className="absolute end-3 top-[27px] z-10" />
              )}
              {aside}
            </SheetContent>
          </Sheet>
        )}
        <Folders
          open={menu}
          me={me}
          place={place}
          splits={splits}
          counts={counts}
          threads={threads}
          labels={labels}
          now={clock}
          onGo={go}
          onClose={() => setMenu(false)}
          onPanel={(next) => {
            setMenu(false)
            setPanel(next)
          }}
        />
        {notice && <Notices key={notice.id} notice={notice} seconds={Math.max(6, settings.undoSend)} onClose={() => setNotice(null)} />}
        {tip && !notice?.bad && <Tip key={tip.id} text={tip.text} keys={tip.keys} onClose={() => setTip(null)} />}
        <p role="status" className="sr-only">
          {notice?.text ?? (selected.length ? `${selected.length} selected` : searching && query.trim() ? `${lines.length} conversations found` : "")}
        </p>
        <Palette
          open={win.open}
          kind={win.kind}
          onClose={closeWindow}
          onClosed={() => {
            /* What was picked can have moved the focus already, to the fields of an answer for one. */
            if (document.activeElement && document.activeElement !== document.body) return
            const from = cameFrom.current
            const next = from?.isConnected && from !== document.body && !from.closest("[aria-hidden=true]") ? from : root.current?.querySelector<HTMLElement>("[data-current], [aria-label=Messages]")
            next?.focus({ preventScroll: true })
          }}
          {...paletteFor(win.kind)}
        />
      </div>
    </TooltipProvider>
  )

  /** What each window asks, and what it answers to what is typed. */
  function paletteFor(kind: WindowKind): PaletteContent {
    const about = targets.length > 1 ? ` ${targets.length} conversations` : ""
    if (kind === "remind" || kind === "later" || kind === "remind-send") {
      const sends = kind === "later"
      const answers = (text: string) => {
        const read = readWhen(text, nowWall)
        return (text.trim() ? read.filter((when) => !sends || when.at !== "someday") : someTimes(nowWall, sends)).map((when, n): Choice => ({
          id: `${n}`,
          title: when.title,
          note: when.at === "someday" ? "" : aheadText(when.at, nowWall).toUpperCase(),
          run: () => {
            const iso = when.at === "someday" ? "someday" : new Date(fromWall(when.at, zone)).toISOString()
            if (kind === "remind") remind(targets, when)
            else if (sends) desk.current?.send({ sendAt: iso })
            else desk.current?.remind(iso)
          },
        }))
      }
      return {
        title: sends ? "Send later" : `Remind me${about}`,
        icon: ClockIcon,
        placeholder: "Such as friday 9 am, or in 2 weeks",
        choices: answers,
        empty: sends ? "Say a time that is still to come, such as friday 9 am." : "Say a time, such as sat 9 am, in 2 weeks or no date.",
      }
    }
    if (kind === "snippet") {
      return {
        title: "Use a ready answer",
        icon: BracesIcon,
        placeholder: "Which one?",
        choices: (text) => matching(snippets.map((snippet) => ({ id: snippet.id, title: snippet.name, note: oneLine(snippet.body).slice(0, 34), run: () => desk.current?.insert(snippet.body) })), text),
        empty: "No ready answer has that name.",
      }
    }
    if (kind === "label" || kind === "go-label") {
      const goes = kind === "go-label"
      return {
        title: goes ? "Go to a label" : `Label${about}`,
        icon: TagIcon,
        placeholder: "Which label?",
        choices: (text) => {
          const found = matching(
            labels.map((label): Choice => ({ id: label.id, title: label.name, tone: label.tone ?? "grey", checked: goes ? undefined : aimed.every((thread) => thread.labels?.includes(label.id)), run: () => (goes ? go(`label:${label.id}`) : toggleLabel(targets, label)) })),
            text
          )
          const name = text.trim()
          if (!goes && onCreateLabel && name && !labels.some((label) => label.name.toLowerCase() === name.toLowerCase())) found.push({ id: "new", title: `Make the label "${name}"`, run: () => void addLabel(targets, name) })
          return found
        },
        empty: "No label has that name.",
      }
    }
    if (kind === "move") {
      const homes: Choice[] = [
        { id: "inbox", title: "Inbox", keys: "shift+e", run: () => toInbox(targets) },
        ...splits.map((tab): Choice => ({ id: `split-${tab.id}`, title: `Inbox, ${tab.name}`, run: () => act(targets, { folder: "inbox", split: tab.id, snoozedUntil: null }, `Moved to ${tab.name}`) })),
        { id: "done", title: "Done", keys: "e", run: () => done(targets) },
        { id: "spam", title: "Spam", keys: "!", run: () => spam(targets) },
        { id: "trash", title: "Trash", keys: "#", run: () => trash(targets) },
      ]
      return { title: `Move${about}`, icon: FolderIcon, placeholder: "Where to?", choices: (text) => matching(homes, text), empty: "There is no such place." }
    }
    return {
      title: `${appName} command`,
      waits: true,
      icon: ZapIcon,
      placeholder: "",
      choices: (text) => matching(commands.filter((command) => !command.quiet).map((command) => ({ id: command.id, title: command.name, icon: command.icon, keys: command.keys?.[0], run: () => perform(command.id) })), text),
      empty: "No command does that.",
    }
  }
}

/* Small pieces. */

type View = { book: Book; zone: string; now: number; nowWall: number; labels: MailLabel[]; mac: boolean }

/** Keeps one function for good that always runs the newest code, so rows that did not change are not drawn again. */
function useStable<Args extends unknown[], Answer>(newest: (...args: Args) => Answer) {
  const latest = React.useRef(newest)
  React.useLayoutEffect(() => {
    latest.current = newest
  })
  return React.useCallback((...args: Args) => latest.current(...args), [])
}

const plainButton =
  "inline-flex h-8 items-center justify-center rounded-lg border border-(--edge) px-3.5 text-[13px] font-medium text-ink transition-colors duration-200 hover:bg-hover focus-ring max-md:h-10 max-md:px-5 max-md:text-[15px]"

function IconButton({
  label,
  icon: Icon,
  keys,
  size = 16,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { label: string; icon: React.ComponentType<IconProps>; keys?: string[]; size?: number }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          {...props}
          className={cn("relative grid size-6 shrink-0 place-items-center rounded-md text-ink-2 transition-colors duration-200 hover:text-ink focus-ring max-md:size-10", className)}
        >
          <Icon size={size} play="none" />
        </button>
      </TooltipTrigger>
      <TooltipContent data-density="compact" className={cn(look, "gap-1.5 rounded-[5px] bg-(--night) px-2 py-1.5 text-[11.5px] font-medium text-(--night-ink)")}>
        {label}
        {keys && <Keys signs={keys} />}
      </TooltipContent>
    </Tooltip>
  )
}

function Keys({ signs, dark = true }: { signs: string[]; dark?: boolean }) {
  return (
    <span className="inline-flex gap-1">
      {signs.map((sign, n) => (
        <kbd
          key={n}
          className={cn(
            "grid h-[18px] min-w-[19px] place-items-center rounded-[3px] px-1 font-sans text-[10.5px] leading-none font-bold tracking-normal",
            dark ? "bg-(--key-dark) text-white" : "bg-(--key) text-white"
          )}
        >
          {sign}
        </kbd>
      ))}
    </span>
  )
}

function LabelChip({ label }: { label: MailLabel }) {
  return <span className={cn("inline-flex h-4 shrink-0 items-center rounded-[2px] px-1 text-[10.5px] leading-none font-bold tracking-normal", TONES[label.tone ?? "grey"])}>{label.name}</span>
}

function Face({ email, name, className }: { email: string; name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid shrink-0 place-items-center", faceOf(email), className)}>
      {initials(name)}
    </span>
  )
}

/** The words of a search, marked where they stand. */
function Marked({ text, words }: { text: string; words: readonly string[] }) {
  if (!words.length) return text
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"))
  return parts.map((part, n) =>
    n % 2 ? (
      <mark key={n} className="rounded-[2px] bg-(--mark) text-inherit dark:text-ink">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

/** A file: what kind it is, then its name. */
function FileTile({ file, onRemove, words = NONE }: { file: MailFile; onRemove?: () => void; words?: readonly string[] }) {
  const dot = file.name.lastIndexOf(".")
  const kind = dot > 0 ? file.name.slice(dot + 1, dot + 5).toUpperCase() : "FILE"
  const inside = (
    <>
      <span aria-hidden="true" className="grid h-[18px] min-w-[30px] place-items-center rounded-[3px] bg-surface px-1 text-[9.5px] leading-none font-bold tracking-normal text-(--danger-ink)">
        {kind}
      </span>
      <span className="truncate">
        <Marked text={file.name} words={words} />
      </span>
      {file.size && <span className="shrink-0 text-ink-2">{file.size}</span>}
    </>
  )
  const box = "flex h-7 max-w-[240px] min-w-0 items-center gap-2 rounded-[4px] bg-fill ps-[5px] pe-2.5 text-[12px] text-ink max-md:h-10 max-md:text-[14px]"
  if (onRemove) {
    return (
      <span className={cn(box, "pe-1")}>
        {inside}
        <button type="button" aria-label={`Take ${file.name} off`} onClick={onRemove} className="grid size-5 shrink-0 place-items-center rounded-[3px] text-ink-2 hover:text-ink focus-ring max-md:size-9">
          <XIcon size={12} play="none" />
        </button>
      </span>
    )
  }
  if (file.href && isLink(file.href)) {
    return (
      <a href={file.href} download={file.name} className={cn(box, "transition-colors duration-200 hover:bg-hover focus-ring")}>
        {inside}
      </a>
    )
  }
  return <span className={box}>{inside}</span>
}

/** The narrow strip at the start of the window: the mark, then mail and calendar. */
function Rail({ appName, logo, calendarHref, onNavigate, clear }: { appName: string; logo?: React.ReactNode; calendarHref?: string; onNavigate?: (href: string) => void; clear: boolean }) {
  const spot = "grid size-6 place-items-center rounded-full"
  return (
    <div className={cn("relative z-20 flex w-10 shrink-0 flex-col border-e border-line bg-page max-md:hidden", clear && "border-white/25 bg-black/30")}>
      {logo && <div className="absolute start-[5.5px] top-[28px] grid size-7 place-items-center rounded-full bg-raised text-ink shadow-[0_1px_5px_rgb(0_0_0/0.16)]">{logo}</div>}
      <nav aria-label="Apps" className="absolute start-[4.5px] top-[81.5px] flex w-[30px] flex-col items-center gap-[4.5px] rounded-full bg-fill p-[3px]">
        <span aria-current="page" className={cn(spot, "bg-raised text-ink shadow-[0_1px_2px_rgb(0_0_0/0.12)]")}>
          <MailIcon size={15} play="none" />
          <span className="sr-only">{appName}</span>
        </span>
        {calendarHref && isLink(calendarHref) && (
          <Tooltip>
            <TooltipTrigger asChild>
              <a href={calendarHref} aria-label="Calendar" onClick={(event) => followLink(event, calendarHref, onNavigate)} className={cn(spot, "text-ink-2 transition-colors duration-200 hover:text-ink focus-ring")}>
                <CalendarIcon size={15} play="none" />
              </a>
            </TooltipTrigger>
            <TooltipContent side="right" data-density="compact" className={cn(look, "rounded-[5px] bg-(--night) px-2 py-1.5 text-[11.5px] text-(--night-ink)")}>
              Calendar
            </TooltipContent>
          </Tooltip>
        )}
      </nav>
    </div>
  )
}

/* The list. */

type Line = {
  thread: MailThread
  time: number
  date: string
  /** The heading above it. */
  group?: string
  /** How many rows, headings and lines of files stand above it. */
  rows: number
  heads: number
  files: number
  /** Whether its files are drawn on a line of their own. */
  tiles: boolean
}

function layLines(found: { thread: MailThread; time: number }[], { now, zone, ahead, files }: { now: number; zone: string; ahead: boolean; files: boolean }): Line[] {
  found.sort((a, b) => (a.time === b.time ? 0 : a.time < b.time === ahead ? -1 : 1))
  let last = "Today"
  let heads = 0
  let above = 0
  return found.map(({ thread, time }, rows) => {
    const wall = Number.isFinite(time) ? toWall(time, zone) : time
    const group = groupOf(wall, now, ahead)
    const fresh = group !== last
    if (fresh) heads += 1
    last = group
    const tiles = files && !!lastOf(thread)?.files?.length
    const line: Line = { thread, time, date: ahead && Number.isFinite(wall) ? aheadText(wall, now) : shortDate(wall, now), group: fresh ? group : undefined, rows, heads, files: above, tiles }
    if (tiles) above += 1
    return line
  })
}
const topOf = (line: Pick<Line, "rows" | "heads" | "files">) => `calc(var(--rh) * ${line.rows} + var(--gh) * ${line.heads} + var(--fh) * ${line.files})`

type Ghost = { line: Line; away: "done" | "away" }

function List({
  lines,
  threads,
  keyOf,
  view,
  place,
  current,
  by,
  held,
  typing,
  picked,
  words,
  name,
  canEdit,
  onOpen,
  onPick,
  onHover,
  onAct,
}: {
  lines: Line[]
  threads: MailThread[]
  keyOf: (id: string) => string
  view: View
  place: MailPlace
  current?: string
  by: "key" | "mouse"
  /** Whether the keys go to the list. Without it the bar at the current row is not drawn. */
  held: boolean
  typing: boolean
  picked: string[]
  words: readonly string[]
  name: string
  canEdit: boolean
  onOpen: (id: string) => void
  onPick: (id: string, range?: boolean) => void
  onHover: (id: string) => void
  onAct: (action: "done" | "remind" | "command", id: string, event?: React.MouseEvent) => void
}) {
  const grid = React.useRef<HTMLDivElement>(null)
  /* Rows that left are kept for a moment, so they can be seen leaving. Rows that came back slide in. */
  const [seen, setSeen] = React.useState<{ ids: string; lines: Line[]; ghosts: Ghost[]; back: string[] }>({ ids: lines.map((line) => keyOf(line.thread.id)).join(" "), lines, ghosts: NONE, back: NONE })
  const ids = lines.map((line) => keyOf(line.thread.id)).join(" ")
  if (ids !== seen.ids) {
    const had = new Set(seen.ids.split(" "))
    const has = new Set(ids.split(" "))
    const left = seen.lines.filter((line) => !has.has(keyOf(line.thread.id)))
    setSeen({
      ids,
      lines,
      back: typing ? NONE : [...has].filter((id) => !had.has(id)),
      ghosts: typing ? NONE : left.slice(0, 40).map((line) => ({ line, away: awayAt(threads.find((thread) => thread.id === line.thread.id) ?? line.thread, view.now) ? "away" : "done" })),
    })
  } else if (seen.lines !== lines && seen.lines.some((line, n) => line.thread !== lines[n].thread || line.heads !== lines[n].heads)) setSeen({ ...seen, lines })

  React.useEffect(() => {
    if (!held || by !== "key") return
    const row = grid.current?.querySelector<HTMLElement>("[data-current]")
    if (!row) return
    const active = document.activeElement
    if (!active || active === document.body || grid.current?.contains(active) || !isTyping(active)) row.focus({ preventScroll: true })
    row.scrollIntoView({ block: "nearest" })
  }, [current, by, held])

  const last = lines[lines.length - 1]
  const line = (item: Line, ghost?: Ghost) => (
    <Row
      key={`${ghost ? "gone " : ""}${keyOf(item.thread.id)}`}
      thread={item.thread}
      top={topOf(item)}
      date={item.date}
      tiles={item.tiles}
      index={item.rows + 1}
      view={view}
      place={place}
      isCurrent={!ghost && item.thread.id === current}
      held={held}
      isPicked={picked.includes(item.thread.id)}
      picking={picked.length > 0}
      words={words}
      canEdit={canEdit}
      leaving={ghost?.away}
      isBack={!ghost && seen.back.includes(keyOf(item.thread.id))}
      onGone={ghost && (() => setSeen((old) => ({ ...old, ghosts: old.ghosts.filter((other) => other !== ghost) })))}
      onOpen={onOpen}
      onPick={onPick}
      onHover={onHover}
      onAct={onAct}
    />
  )

  return (
    <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain max-md:pb-24 [scrollbar-width:thin] [scrollbar-color:var(--line-strong)_transparent]">
      <div
        ref={grid}
        role="grid"
        aria-label={name}
        aria-rowcount={lines.length}
        aria-multiselectable="true"
        className="relative mx-1.5 [--fh:48px] [--gh:44px] [--rh:78px] max-md:mx-0 md:[--fh:32px] md:[--gh:48px] md:[--rh:36px]"
        style={{ height: last ? `calc(${topOf(last)} + var(--rh) + 32px)` : undefined }}
      >
        {lines.map(
          (item) =>
            item.group && (
              <div
                key={`${item.group} head`}
                role="row"
                className="absolute inset-x-0 top-0 flex h-(--gh) items-center pt-3 text-[12px] leading-4 font-medium text-ink-2 transition-[translate] duration-[320ms] ease-[cubic-bezier(.2,.8,.2,1)] max-md:ps-9 max-md:text-[13px] md:ps-[60px]"
                style={{ translate: `0 calc(${topOf(item)} - var(--gh))` }}
              >
                <span role="rowheader">{item.group}</span>
              </div>
            )
        )}
        {lines.map((item) => line(item))}
        {seen.ghosts.map((ghost) => line(ghost.line, ghost))}
      </div>
    </div>
  )
}

type RowProps = {
  thread: MailThread
  top: string
  date: string
  tiles: boolean
  index: number
  view: View
  place: MailPlace
  isCurrent: boolean
  held: boolean
  isPicked: boolean
  picking: boolean
  words: readonly string[]
  canEdit: boolean
  leaving?: "done" | "away"
  isBack: boolean
  onGone?: () => void
  onOpen: (id: string) => void
  onPick: (id: string, range?: boolean) => void
  onHover: (id: string) => void
  onAct: (action: "done" | "remind" | "command", id: string, event?: React.MouseEvent) => void
}

const Row = React.memo(function Row({
  thread,
  top,
  date,
  tiles,
  index,
  view,
  place,
  isCurrent,
  held,
  isPicked,
  picking,
  words,
  canEdit,
  leaving,
  isBack,
  onGone,
  onOpen,
  onPick,
  onHover,
  onAct,
}: RowProps) {
  const { book, labels } = view
  const last = lastOf(thread)
  const draft = thread.draft
  const mine = place === "sent" || (!!last && !received(thread, book.me))
  const froms = [...new Set(thread.messages.map((message) => message.from))]
  const showsDraft = !!draft && !draft.sendAt && (place === "drafts" || !last)
  const who = !last || mine ? `${showsDraft ? "to" : "To"} ${together([...new Set((last ?? draft)?.to ?? [])].map((email) => firstName(book, email))) || "nobody yet"}` : froms.length > 1 ? froms.map((email) => firstName(book, email)).join(", ") : senderName(book, froms[0])
  const preview = oneLine(showsDraft || !last ? (draft?.body ?? "") : last.body)
  const named = (thread.labels ?? []).flatMap((id) => labels.find((label) => label.id === id) ?? [])
  const files = thread.messages.some((message) => message.files?.length)

  /* A finger that goes sideways takes the row along: to the end it is done, to the start it comes back later. */
  const card = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ x: number; y: number; by: number; on: boolean } | null>(null)
  const dragTo = (by: number, on: boolean) => {
    const box = card.current
    if (!box) return
    box.style.transition = on ? "none" : ""
    box.style.transform = by ? `translateX(${by}px)` : ""
    if (box.parentElement) box.parentElement.dataset.pull = by > 0 ? "done" : by < 0 ? "remind" : ""
  }

  return (
    <div
      role="row"
      aria-rowindex={index}
      aria-selected={isPicked}
      aria-hidden={leaving ? true : undefined}
      data-current={isCurrent ? "" : undefined}
      tabIndex={isCurrent && !leaving ? 0 : -1}
      onClick={(event) => {
        if (leaving || (drag.current && drag.current.on)) return
        if (event.shiftKey) onPick(thread.id, true)
        else if (event.metaKey || event.ctrlKey) onPick(thread.id)
        else onOpen(thread.id)
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") {
          if (!isCurrent && !leaving) onHover(thread.id)
          return
        }
        const from = drag.current
        if (!from || !canEdit) return
        const by = event.clientX - from.x
        if (!from.on) {
          if (Math.abs(by) < 10 || Math.abs(by) < Math.abs(event.clientY - from.y)) return
          from.on = true
          event.currentTarget.setPointerCapture(event.pointerId)
        }
        from.by = by
        dragTo(by, true)
      }}
      onPointerDown={(event) => {
        drag.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY, by: 0, on: false }
      }}
      onPointerUp={() => {
        const by = drag.current?.on ? drag.current.by : 0
        dragTo(0, false)
        if (Math.abs(by) > 88) onAct(by > 0 ? "done" : "remind", thread.id)
      }}
      onPointerCancel={() => {
        drag.current = null
        dragTo(0, false)
      }}
      onAnimationEnd={(event) => {
        if (leaving && event.target === event.currentTarget.firstElementChild) onGone?.()
      }}
      className={cn(
        "group/row absolute inset-x-0 top-0 h-(--rh) cursor-default [contain:strict] [content-visibility:auto] scroll-my-12 outline-none select-none touch-pan-y transition-[translate] delay-[70ms] duration-[320ms] ease-[cubic-bezier(.2,.8,.2,1)] data-[pull=done]:bg-(--pull-done) data-[pull=remind]:bg-(--pull-remind)",
        tiles && "h-[calc(var(--rh)+var(--fh))]",
        leaving && "pointer-events-none z-10"
      )}
      style={{ translate: `0 ${top}` }}
    >
      <CheckIcon size={22} play="none" className="absolute start-6 top-7 hidden text-white group-data-[pull=done]/row:block" />
      <ClockIcon size={22} play="none" className="absolute end-6 top-7 hidden text-white group-data-[pull=remind]/row:block" />
      <div
        ref={card}
        className={cn(
          "relative h-full overflow-hidden rounded-[4px] transition-transform duration-200 max-md:rounded-none max-md:border-b max-md:border-(--line-soft) max-md:bg-page",
          isCurrent && !picking && "md:bg-(--here)",
          isPicked && "bg-(--here) max-md:bg-(--here)",
          leaving === "done" && "animate-[orchid-done_260ms_cubic-bezier(.4,0,.8,.6)_both]",
          leaving === "away" && "animate-[orchid-away_260ms_cubic-bezier(.4,0,.8,.6)_both]",
          isBack && "animate-[orchid-back_300ms_cubic-bezier(.2,.8,.2,1)_both]"
        )}
      >
        {isCurrent && held && <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-(--bar) max-md:hidden [main:has([role=search]_input:focus)_&]:hidden" />}
        <div className="grid h-(--rh) grid-cols-[minmax(0,1fr)_auto] content-center gap-y-0.5 ps-9 pe-4 md:grid-cols-[150px_minmax(0,1fr)_auto] md:items-center md:ps-[60px] md:pe-[28px] lg:grid-cols-[226px_minmax(0,1fr)_auto]">
          <div role="gridcell" className="flex min-w-0 items-center gap-1.5 font-semibold max-md:text-[15px] max-md:leading-5 md:pe-4">
            <span
              className={cn(
                "absolute start-[13.5px] flex size-5 items-center justify-center max-md:top-1/2 max-md:start-1.5 max-md:-mt-2.5",
                !isPicked && !picking && (isCurrent ? "opacity-0 group-hover/row:opacity-100 max-md:hidden" : "opacity-0 max-md:hidden")
              )}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={isPicked}
                aria-label={`Select ${thread.subject || "the draft"}`}
                tabIndex={-1}
                onClick={(event) => {
                  event.stopPropagation()
                  onPick(thread.id, event.shiftKey)
                }}
                className={cn("grid size-[14px] place-items-center rounded-[3px] border border-(--edge) bg-page text-brand-ink after:absolute after:-inset-1.5 focus-ring max-md:size-[18px]", isPicked && "border-(--bar) bg-(--bar)")}
              >
                {isPicked && <CheckIcon size={11} play="none" />}
              </button>
            </span>
            {(thread.unread || thread.starred) && (
              <span className={cn("absolute start-[36px] flex w-[19px] justify-end gap-[3px] max-md:start-3 max-md:w-[15px] max-md:flex-col max-md:items-end", (isPicked || picking) && "max-md:hidden")}>
                {thread.starred && <span className="size-[7.5px] rounded-full bg-(--gold)" />}
                {thread.unread && <span className="size-[7.5px] rounded-full bg-(--dot)" />}
                <span className="sr-only">{`${thread.unread ? "Unread. " : ""}${thread.starred ? "Starred. " : ""}`}</span>
              </span>
            )}
            <span className="truncate">
              {showsDraft && <span className="text-(--ok-ink)">Draft </span>}
              {who}
            </span>
          </div>
          <div role="gridcell" className="flex min-w-0 items-center max-md:col-span-2 max-md:row-start-2 max-md:block">
            <span className="flex max-w-full min-w-0 shrink-0 items-center gap-[7px] md:max-w-[75%]">
              {named.map((label) => (
                <LabelChip key={label.id} label={label} />
              ))}
              <span className="min-w-0 truncate font-[520] max-md:text-[14px] max-md:leading-5">{thread.subject ? <Marked text={thread.subject} words={words} /> : "(No subject)"}</span>
            </span>
            <span className="min-w-0 truncate text-ink-2 max-md:block max-md:text-[13.5px] max-md:leading-[18px] md:ms-[18px]">
              <Marked text={preview.slice(0, 220)} words={words} />
            </span>
          </div>
          <div role="gridcell" className={cn("flex items-center justify-end text-ink-2 max-md:col-start-2 max-md:row-start-1 max-md:gap-1.5 max-md:ps-3 md:min-w-[66px] md:ps-2", isCurrent && canEdit && !picking && "md:min-w-[84px]")}>
            <span className={cn("flex items-center gap-1.5 whitespace-nowrap uppercase max-md:text-[12.5px] max-md:normal-case", isCurrent && canEdit && !picking && "md:hidden")}>
              {files && !tiles && (
                <>
                  <PaperclipIcon size={13} play="none" />
                  <span className="sr-only">Has a file.</span>
                </>
              )}
              {thread.folder === "done" && place !== "done" && place !== "sent" && !!last && !mine && (
                <>
                  <CheckIcon size={13} play="none" className="text-(--bar)" />
                  <span className="sr-only normal-case">Done.</span>
                </>
              )}
              {date}
            </span>
            {isCurrent && canEdit && !picking && (
              <span className="-me-[5px] flex gap-2 max-md:hidden">
                <IconButton label="Mark done" icon={CheckIcon} keys={["E"]} tabIndex={-1} onClick={(event) => stop(event, () => onAct("done", thread.id, event))} />
                <IconButton label="Remind me" icon={ClockIcon} keys={["H"]} tabIndex={-1} onClick={(event) => stop(event, () => onAct("remind", thread.id))} />
                <IconButton label="All commands" icon={ZapIcon} keys={keySigns("mod+k", view.mac)} tabIndex={-1} onClick={(event) => stop(event, () => onAct("command", thread.id))} />
              </span>
            )}
          </div>
        </div>
        {tiles && last && (
          <div role="gridcell" className="flex gap-1.5 overflow-hidden ps-9 md:ps-[150px] lg:ms-[60px] lg:ps-[226px]">
            {last.files!.slice(0, 3).map((file) => (
              <FileTile key={file.id} file={{ ...file, href: undefined }} words={words} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}, sameRow)

/* The clock moves every half minute, and a row only cares once its own date reads differently. */
function sameRow(before: RowProps, after: RowProps) {
  return (Object.keys(after) as (keyof typeof after)[]).every((key) => (key === "view" ? before.view.book === after.view.book && before.view.labels === after.view.labels && before.view.mac === after.view.mac : key === "onGone" || before[key] === after[key]))
}
function stop(event: React.MouseEvent, then: () => void) {
  event.stopPropagation()
  then()
}

/** The top of the list: the tabs, or what is searched for, or what is selected. */
function ListHeader({
  query,
  onQuery,
  onLeaveSearch,
  selected,
  onClear,
  tabs,
  split,
  onSplit,
  name,
  filters,
  onFilter,
  menu,
  clear,
  has,
  onPress,
}: {
  query: string | null
  onQuery: (query: string | null) => void
  onLeaveSearch: () => void
  selected: number
  onClear: () => void
  tabs: { id: string; name: string; count: number }[]
  split: string
  onSplit: (id: string) => void
  name: string
  filters: Filter[]
  onFilter: (filter: Filter) => void
  menu: boolean
  clear: boolean
  has: (id: string) => boolean
  onPress: (id: string, event?: React.MouseEvent) => void
}) {
  const bar = "relative flex h-[78px] shrink-0 items-center gap-[11px] ps-5 pe-[31px] pt-2 max-md:h-14 max-md:gap-1 max-md:ps-1 max-md:pe-1 max-md:pt-0"
  const light = clear && "text-white hover:text-white"
  if (selected) {
    const tools: [string, string, React.ComponentType<IconProps>, string][] = [
      ["done", "Mark done", CheckIcon, "E"],
      ["remind", "Remind me", ClockIcon, "H"],
      ["label", "Label", TagIcon, "L"],
      ["move", "Move", FolderIcon, "V"],
      ["star", "Star", StarIcon, "S"],
      ["unread", "Mark read or unread", MailIcon, "U"],
      ["trash", "Move to trash", TrashIcon, "#"],
    ]
    return (
      <div role="toolbar" aria-label="Selected conversations" className={bar}>
        <IconButton label="Clear the selection" icon={XIcon} keys={["Esc"]} onClick={onClear} />
        <p className="ms-[9px] flex-1 text-[16px] leading-6 max-md:ms-0 max-md:text-[17px]">{selected} selected</p>
        <div className="flex gap-2 max-md:gap-0 max-md:[&>*]:min-w-0 max-md:[&>*]:flex-1 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:justify-around max-md:border-t max-md:border-line max-md:bg-page max-md:pt-1.5 max-md:pb-[max(6px,env(safe-area-inset-bottom))]">
          {tools
            .filter(([id]) => has(id))
            .map(([id, label, icon, sign]) => (
              <IconButton key={id} label={label} icon={icon} keys={[sign]} onClick={(event) => onPress(id, event)} />
            ))}
        </div>
      </div>
    )
  }
  if (query !== null) {
    return (
      <div role="search" className={cn(bar, "group/search")}>
        <span aria-hidden="true" className="absolute start-1.5 top-[27px] hidden h-8 w-1 rounded-[1px] bg-(--bar) md:group-focus-within/search:block" />
        <SearchIcon size={18} play="none" className="ms-3 shrink-0 text-ink-2 md:hidden" />
        <input
          autoFocus
          aria-label="Search all mail"
          placeholder="Search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === "Escape") onQuery(null)
            else if (event.key === "Enter" || event.key === "ArrowDown") {
              event.currentTarget.blur()
              onLeaveSearch()
            } else return
            event.preventDefault()
          }}
          className="h-8 min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-(--ink-3) max-md:ms-2 max-md:h-10 md:ms-[46px]"
        />
        <IconButton label="Leave the search" icon={XIcon} keys={["Esc"]} onClick={() => onQuery(null)} />
      </div>
    )
  }
  return (
    <header className={bar}>
      <IconButton label="Folders and labels" icon={MenuIcon} keys={["G", "G"]} aria-expanded={menu} onClick={(event) => onPress("menu", event)} className={cn("-ms-[1px]", light)} size={16} />
      <div className="flex min-w-0 flex-1 items-center gap-3 md:ms-[11.5px]">
        {tabs.length > 1 ? (
          <div role="tablist" aria-label="Inbox" className="flex min-w-0 gap-[30px] overflow-x-auto px-px py-1 [scrollbar-width:none] max-md:gap-5 max-md:px-2">
            {tabs.map((tab) => {
              const on = tab.id === split
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => onSplit(tab.id)}
                  onKeyDown={(event) => {
                    const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
                    const next = by && tabs[(tabs.indexOf(tab) + by + tabs.length) % tabs.length]
                    if (!next) return
                    event.preventDefault()
                    onSplit(next.id)
                    const buttons = event.currentTarget.parentElement?.children
                    ;(buttons?.[tabs.indexOf(next)] as HTMLElement | undefined)?.focus()
                  }}
                  className={cn(
                    "flex shrink-0 items-baseline gap-[5.5px] rounded-[3px] text-[16px] leading-6 whitespace-nowrap transition-colors duration-200 focus-ring max-md:min-h-10 max-md:items-center max-md:text-[17px]",
                    on ? "text-ink" : "text-ink-2 hover:text-ink",
                    clear && (on ? "text-white" : "text-white/85 hover:text-white")
                  )}
                >
                  {tab.name}
                  <span className={cn("text-[13px] text-ink-2 tabular-nums", clear && "text-white/85")}>{tab.count || ""}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <h2 className="truncate text-[16px] leading-6 max-md:px-2 max-md:text-[17px]">{name}</h2>
        )}
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-label={`Take the filter ${FILTERS[filter]} off`}
            onClick={() => onFilter(filter)}
            className="ms-2 flex h-[22px] shrink-0 items-center gap-1.5 rounded-[4px] border border-line ps-2 pe-1.5 text-[12px] text-(--link) hover:bg-hover focus-ring max-md:h-9"
          >
            {FILTERS[filter]}
            <XIcon size={11} play="none" />
          </button>
        ))}
      </div>
      <div className="flex gap-2 max-md:gap-0">
        {has("compose") && <IconButton label="New message" icon={SquarePenIcon} keys={["C"]} onClick={(event) => onPress("compose", event)} className={cn("max-md:hidden", light)} />}
        <IconButton label="Search" icon={SearchIcon} keys={["/"]} onClick={(event) => onPress("search", event)} className={cn(light)} />
      </div>
    </header>
  )
}

function Middle({ icon: Icon, title, text, children }: { icon?: React.ComponentType<IconProps>; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div role={Icon ? "alert" : undefined} className="flex min-h-0 flex-1 flex-col items-center justify-center px-8 pb-24 text-center">
      {Icon && <Icon size={22} play="none" className="mb-3 text-(--danger-ink)" />}
      <p className="text-[16px] leading-6">{title}</p>
      {text && <p className="mt-1 max-w-[340px] text-[13px] leading-5 text-balance text-ink-2 max-md:text-[15px]">{text}</p>}
      {children}
    </div>
  )
}

/** The list before it is there: the same rows, in grey. */
function Skeleton() {
  const widths = [38, 61, 74, 52, 88, 44, 67, 58, 79, 41, 63, 72, 49, 84, 55, 69, 46, 77, 59, 65, 43]
  return (
    <div aria-busy="true" className="min-h-0 flex-1 overflow-hidden">
      <span className="sr-only">
        <Spinner label="Loading your mail" />
      </span>
      {widths.map((width, n) => (
        <div key={n} aria-hidden="true" className="flex h-[78px] animate-[orchid-pulse_1.6s_ease-in-out_infinite] flex-col justify-center gap-2.5 ps-9 pe-4 md:h-9 md:flex-row md:items-center md:justify-start md:gap-0 md:ps-[66px] md:pe-[34px]" style={{ animationDelay: `${n * 45}ms` }}>
          <span className="flex shrink-0 md:w-[150px] lg:w-[226px]">
            <span className="h-[9px] rounded-full bg-(--line-strong)" style={{ width: 60 + (width % 5) * 14 }} />
          </span>
          <span className="flex flex-1 gap-[18px]">
            <span className="h-[9px] shrink-0 rounded-full bg-(--line-strong)" style={{ width: `${14 + (width % 7) * 3}%` }} />
            <span className="h-[9px] rounded-full bg-line" style={{ width: `${width * 0.6}%` }} />
          </span>
          <span className="h-[9px] w-10 rounded-full bg-line max-md:hidden" />
        </div>
      ))}
    </div>
  )
}

/* One conversation. */

/** The column the messages stand in: towards the end of the window beside the details, in the middle without them. */
const column = "mx-auto w-full max-w-[776px] md:px-[34px] min-[1180px]:me-[26.5px]"
const cardBox = "relative rounded-[4px] bg-surface shadow-(--card-shadow) max-md:rounded-none"

/** The first fields of an answer: who it goes to and what it is called. */
function answerTo(thread: MailThread, about: MailMessage | undefined, mode: Writing["mode"], me: string): MailDraft {
  const subject = thread.subject.replace(/^((re|fwd):\s*)+/i, "")
  if (!about) return { to: [], subject, body: "" }
  if (mode === "forward") return { to: [], subject: `Fwd: ${subject}`, body: "", files: about.files, forward: true }
  const to = about.from === me ? about.to : [about.from]
  const rest = [...(about.from === me ? [] : about.to), ...(about.cc ?? [])].filter((email) => email !== me && !to.includes(email))
  return { to, cc: mode === "reply-all" && rest.length ? [...new Set(rest)] : undefined, subject: `Re: ${subject}`, body: "" }
}

function Conversation({
  thread,
  view,
  focused,
  onFocus,
  hasNext,
  hasPrevious,
  has,
  onPress,
  onBack,
  showOpens,
  onReady,
  onReply,
  onDetails,
  onCancelSend,
  children,
}: {
  thread: MailThread
  view: View
  focused?: string
  onFocus: (id: string) => void
  hasNext: boolean
  hasPrevious: boolean
  has: (id: string) => boolean
  onPress: (id: string, event?: React.MouseEvent) => void
  onBack: () => void
  showOpens: boolean
  onReady: (body: string) => void
  onReply: (mode: "reply-all" | "forward", about: MailMessage) => void
  onDetails: () => void
  /** Takes a message that is still to go out back into the fields. */
  onCancelSend?: () => void
  /** What is being written. */
  children?: React.ReactNode
}) {
  const { book, zone, nowWall, now, labels } = view
  const { messages } = thread
  const last = messages[messages.length - 1]
  const [scrolled, setScrolled] = React.useState(false)
  const [points, setPoints] = React.useState(false)
  const [unfolded, setUnfolded] = React.useState<Record<string, boolean>>({})
  const [allShown, setAllShown] = React.useState(messages.length < 6)
  const scroller = React.useRef<HTMLDivElement>(null)
  const writes = !!children
  React.useEffect(() => {
    if (!writes) scroller.current?.focus({ preventScroll: true })
  }, [writes])
  React.useEffect(() => {
    if (focused) scroller.current?.querySelector(`[data-message="${CSS.escape(focused)}"]`)?.scrollIntoView({ block: "nearest" })
  }, [focused])

  const shown = allShown ? messages : messages.filter((message, n) => n === 0 || n >= messages.length - 2 || message.id === focused)
  const named = (thread.labels ?? []).flatMap((id) => labels.find((label) => label.id === id) ?? [])
  const with_ = [...new Set(messages.flatMap((message) => [message.from, ...message.to]))].filter((email) => email !== book.me).slice(0, 3)
  const opened = showOpens && last?.from === book.me ? last.opens?.[last.opens.length - 1] : undefined
  const canReply = has("reply-all") && !!last && !writes
  const other = last && (last.from === book.me ? last.to[0] : last.from)
  const ready = last && last.from !== book.me ? (thread.replies ?? NONE) : NONE
  const sendAt = thread.draft?.sendAt

  return (
    <article aria-label={thread.subject || "Draft"} className="relative flex min-h-0 flex-1 flex-col">
      <IconButton label="Back to the list" icon={ArrowLeftIcon} keys={["Esc"]} size={17} onClick={onBack} className="absolute start-[38px] top-[29px] z-10 max-lg:start-[36px] max-md:start-1 max-md:top-2" />
      <header className={cn(column, "relative shrink-0")}>
        <div className={cn("flex h-[97px] flex-col px-[34.5px] pt-[25px] max-md:h-auto max-md:px-4 max-md:pt-14 max-md:pb-3", scrolled && "border-b border-line")}>
          <div className="flex min-w-0 items-center">
            <h2 className="min-w-0 truncate text-[20.5px] leading-8 tracking-[-0.018em] max-md:text-[21px] max-md:leading-7 max-md:whitespace-normal">{thread.subject || "(No subject)"}</h2>
            <span className="ms-3 flex min-w-0 flex-1 gap-1.5 max-md:hidden">
              {named.map((label) => (
                <LabelChip key={label.id} label={label} />
              ))}
            </span>
            <div className="flex shrink-0 items-center max-md:absolute max-md:end-1 max-md:top-2">
              {with_.length > 0 && (
                <span className="me-[7px] flex gap-px max-md:hidden">
                  {with_.map((email) => (
                    <Tooltip key={email}>
                      <TooltipTrigger asChild>
                        <span>
                          <Face email={email} name={nameOf(book, email).split(" ")[0]} className="size-5 rounded-[3px] text-[12.5px]" />
                          <span className="sr-only">{nameOf(book, email)}</span>
                        </span>
                      </TooltipTrigger>
                      <TooltipContent data-density="compact" className={cn(look, "rounded-[5px] bg-(--night) px-2 py-1.5 text-[11.5px] text-(--night-ink)")}>
                        {nameOf(book, email)}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </span>
              )}
              {has("done") && <IconButton label="Mark done" icon={CheckIcon} keys={["E"]} onClick={(event) => onPress("done", event)} className="max-md:hidden" />}
              {has("remind") && <IconButton label="Remind me" icon={ClockIcon} keys={["H"]} onClick={(event) => onPress("remind", event)} className="max-md:hidden" />}
              <IconButton label="Who this is" icon={UserIcon} onClick={onDetails} className="min-[1180px]:hidden" />
              <IconButton label="All commands" icon={ZapIcon} keys={keySigns("mod+k", view.mac)} onClick={(event) => onPress("command", event)} />
              <IconButton label="Previous conversation" icon={ChevronUpIcon} keys={["K"]} aria-disabled={!hasPrevious} onClick={(event) => hasPrevious && onPress("previous", event)} className={cn(!hasPrevious && "opacity-40 hover:text-ink-2")} />
              <IconButton label="Next conversation" icon={ChevronDownIcon} keys={["J"]} aria-disabled={!hasNext} onClick={(event) => hasNext && onPress("next", event)} className={cn("md:-me-1", !hasNext && "opacity-40 hover:text-ink-2")} />
            </div>
          </div>
          {thread.summary &&
            (thread.points?.length ? (
              <button type="button" aria-expanded={points} onClick={() => setPoints((old) => !old)} className="mt-1.5 flex max-w-full min-w-0 items-center gap-1 self-start rounded-[3px] text-start text-[12px] leading-4 font-medium text-ink-2 transition-colors duration-200 hover:text-ink focus-ring max-md:text-[13.5px] max-md:leading-5">
                <span className="truncate max-md:whitespace-normal">{thread.summary}</span>
                <ChevronDownIcon size={12} play="none" className={cn("shrink-0 transition-transform duration-200", points && "rotate-180")} />
              </button>
            ) : (
              <p className="mt-1.5 truncate text-[12px] leading-4 font-medium text-ink-2 max-md:text-[13.5px] max-md:leading-5 max-md:whitespace-normal">{thread.summary}</p>
            ))}
        </div>
      </header>
      <div
        ref={scroller}
        tabIndex={-1}
        role="region"
        aria-label="Messages"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 2)}
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pt-0.5 pb-24 outline-none [scrollbar-width:thin] [scrollbar-color:var(--line-strong)_transparent]"
      >
        <div className={cn(column, "space-y-2.5 max-md:space-y-2")}>
          {points && thread.points && (
            <ul className="mb-4 list-disc space-y-1 ps-[50px] pe-[34.5px] pt-1 text-[14px] leading-[22px] text-ink marker:text-ink-2 max-md:ps-8 max-md:pe-4">
              {thread.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          {shown.map((message, n) => {
            const isLast = message === last
            const skipped = n === 0 && !allShown ? messages.length - shown.length : 0
            return (
              <React.Fragment key={message.id}>
                <MessageCard
                  message={message}
                  view={view}
                  isOpen={unfolded[message.id] ?? isLast}
                  isFocused={message.id === focused}
                  onFold={() => {
                    setUnfolded((old) => ({ ...old, [message.id]: !(old[message.id] ?? isLast) }))
                    onFocus(message.id)
                  }}
                  onReply={has("reply-all") && !writes ? onReply : undefined}
                  raised={isLast && writes}
                >
                  {isLast && canReply && ready.length > 0 && (
                    <div className="mx-[34.5px] flex flex-wrap items-center gap-1.5 border-t border-(--line-soft) py-[13px] max-md:mx-4 max-md:gap-2">
                      {ready.map((answer, at) => (
                        <button
                          key={answer.label}
                          type="button"
                          onClick={() => onReady(answer.body)}
                          className="flex h-[26px] items-center gap-2 rounded-[5px] border border-(--line-strong) px-[9px] text-[12px] text-ink transition-colors duration-200 hover:border-(--bar) hover:bg-hover focus-ring max-md:h-10 max-md:rounded-lg max-md:px-3.5 max-md:text-[14px]"
                        >
                          {answer.label}
                          <kbd aria-hidden="true" className="font-sans text-[10.5px] font-semibold text-ink-2 max-md:hidden">
                            {at + 1}
                          </kbd>
                        </button>
                      ))}
                    </div>
                  )}
                  {isLast && writes && <div className="mx-[34.5px] border-t border-line max-md:mx-4">{children}</div>}
                </MessageCard>
                {skipped > 0 && (
                  <button type="button" onClick={() => setAllShown(true)} className="mx-auto flex h-8 items-center rounded-full px-3 text-[12px] font-medium text-ink-2 hover:text-ink focus-ring max-md:h-10 max-md:text-[14px]">
                    {skipped} more {skipped === 1 ? "message" : "messages"}
                  </button>
                )}
              </React.Fragment>
            )
          })}
          {opened && !writes && (
            <p className="px-[34.5px] pt-1.5 text-end text-[12px] leading-4 font-medium text-ink-2 max-md:px-4 max-md:text-[13px]">
              Opened by {senderName(book, opened.who).split(" ")[0]} {agoText(Date.parse(opened.at), now)}
            </p>
          )}
          {sendAt && thread.draft && !writes && (
            <section aria-label="Waiting to go out" className={cn(cardBox, "px-[34.5px] pt-[11px] pb-6 max-md:px-4")}>
              <div className="flex items-center gap-2 text-[14px] leading-4">
                <ClockIcon size={15} play="none" className="text-(--ok-ink)" />
                <span className="flex-1 font-medium text-(--ok-ink)">Goes out {aheadText(toWall(Date.parse(sendAt), zone), nowWall)}</span>
                {onCancelSend && (
                  <button type="button" onClick={onCancelSend} className="-my-2 h-8 rounded-[3px] px-1 text-[12px] font-semibold text-(--link) focus-ring max-md:h-10 max-md:text-[14px]">
                    Cancel and edit
                  </button>
                )}
              </div>
              <p className="mt-3 text-[12px] text-ink-2 max-md:text-[13px]">To {together([...thread.draft.to, ...(thread.draft.cc ?? [])].map((email) => nameOf(book, email)))}</p>
              <p className="mt-1 text-[14px] leading-6 break-words whitespace-pre-wrap max-md:text-[16px]">{thread.draft.body}</p>
            </section>
          )}
          {!messages.length && writes && <div className={cn(cardBox, "px-[34.5px] shadow-(--card-shadow-on) max-md:px-4")}>{children}</div>}
        </div>
      </div>
      {canReply && other && (
        <div className={cn(column, "shrink-0 max-md:hidden")}>
          <button
            type="button"
            onClick={(event) => onPress("reply-all", event)}
            className="flex h-[38px] w-full items-center rounded-t-[4px] border border-b-0 border-(--line-strong) bg-surface px-[33.5px] pt-0.5 text-start text-[14px] text-ink-2 transition-colors duration-200 hover:text-ink focus-ring-inset"
          >
            Reply to {nameOf(book, other)}, or press R
          </button>
        </div>
      )}
      {!writes && (
        <div className="fixed inset-x-0 bottom-0 z-10 flex items-center gap-1 border-t border-line bg-page px-3 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] md:hidden">
          {canReply && other ? (
            <button type="button" onClick={() => onPress("reply-all")} className="me-auto h-10 min-w-0 flex-1 truncate rounded-full bg-fill px-4 text-start text-[15px] text-ink-2 focus-ring">
              Reply to {nameOf(book, other).split(" ")[0]}
            </button>
          ) : (
            <span className="flex-1" />
          )}
          {has("forward") && <IconButton label="Forward" icon={ForwardIcon} size={20} onClick={() => onPress("forward")} />}
          {has("trash") && <IconButton label="Move to trash" icon={TrashIcon} size={20} onClick={() => onPress("trash")} />}
          {has("remind") && <IconButton label="Remind me" icon={ClockIcon} size={20} onClick={() => onPress("remind")} />}
          {has("done") && <IconButton label="Mark done" icon={CheckIcon} size={20} onClick={() => onPress("done")} className="text-ink" />}
        </div>
      )}
    </article>
  )
}

function MessageCard({
  message,
  view,
  isOpen,
  isFocused,
  onFold,
  onReply,
  raised,
  children,
}: {
  message: MailMessage
  view: View
  isOpen: boolean
  isFocused: boolean
  onFold: () => void
  onReply?: (mode: "reply-all" | "forward", about: MailMessage) => void
  raised: boolean
  children?: React.ReactNode
}) {
  const { book, zone, nowWall } = view
  const [quoted, setQuoted] = React.useState(false)
  const [more, setMore] = React.useState(false)
  const wall = toWall(Date.parse(message.date), zone)
  const mine = message.from === book.me
  const names = (emails: string[] = []) => emails.map((email) => (email === book.me ? "me" : nameOf(book, email))).join(", ")
  return (
    <section
      data-message={message.id}
      aria-label={`${senderName(book, message.from)}, ${fullDate(wall)}`}
      aria-current={isFocused || undefined}
      className={cn(cardBox, "group/message scroll-my-3 transition-shadow duration-300", raised && "shadow-(--card-shadow-on)")}
    >
      {isFocused && <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 rounded-s-[4px] bg-(--bar) max-md:hidden" />}
      <div className="relative flex h-[38px] items-center px-[34.5px] text-[14px] leading-4 max-md:h-12 max-md:px-4 max-md:text-[15px]">
        <button type="button" aria-expanded={isOpen} aria-label={isOpen ? "Fold this message" : "Open this message"} onClick={onFold} className="absolute inset-0 rounded-[4px] focus-ring-inset" />
        <span className="relative shrink-0 font-semibold">
          {isOpen ? (
            <button type="button" aria-expanded={more} aria-label="Who it went to" onClick={() => setMore((old) => !old)} className="rounded-[3px] transition-colors duration-200 hover:text-(--bar) focus-ring">
              {senderName(book, message.from)}
            </button>
          ) : (
            <span className="pointer-events-none">{firstName(book, message.from)}</span>
          )}
        </span>
        {mine && !!message.opens?.length && <CheckCheckIcon size={14} play="none" className="ms-2 shrink-0 text-ink-2" />}
        <span className="pointer-events-none ms-3 min-w-0 flex-1 truncate text-[12px] text-ink-2 max-md:text-[13.5px]">{!isOpen && oneLine(message.body).slice(0, 180)}</span>
        {isOpen && onReply && (
          <span className={cn("relative me-[7px] flex gap-[7px] max-md:hidden", !isFocused && "opacity-0 group-hover/message:opacity-100 focus-within:opacity-100")}>
            <IconButton label="Reply all" icon={ReplyIcon} keys={["R"]} onClick={() => onReply("reply-all", message)} />
            <IconButton label="Forward" icon={ForwardIcon} keys={["F"]} onClick={() => onReply("forward", message)} />
          </span>
        )}
        <time dateTime={message.date} title={fullDate(wall)} className="pointer-events-none shrink-0 ps-2 text-[12px] text-ink-2 uppercase max-md:text-[13px] max-md:normal-case">
          {shortDate(wall, nowWall)}
        </time>
      </div>
      {isOpen && (
        <>
          {more && (
            <dl className="mx-[34.5px] mt-1 grid grid-cols-[44px_1fr] gap-y-1 text-[12px] leading-4 text-ink-2 max-md:mx-4 max-md:text-[13.5px] max-md:leading-5">
              <dt>From</dt>
              <dd className="break-all">{message.from}</dd>
              <dt>To</dt>
              <dd>{names(message.to)}</dd>
              {!!message.cc?.length && (
                <>
                  <dt>Cc</dt>
                  <dd>{names(message.cc)}</dd>
                </>
              )}
              <dt>Date</dt>
              <dd>{fullDate(wall)}</dd>
            </dl>
          )}
          <div className={cn("px-[34.5px] pt-[9px] max-md:px-4 max-md:pt-1", !message.quote && !message.files?.length && "pb-[37px] max-md:pb-6")}>
            <p className="text-[14px] leading-6 break-words whitespace-pre-wrap max-md:text-[16px]">
              <Linked text={message.body} />
            </p>
          </div>
          {!!message.files?.length && (
            <div className={cn("flex flex-wrap gap-1.5 px-[34.5px] pt-4 max-md:px-4", message.quote ? "pb-1" : "pb-6")}>
              {message.files.map((file) => (
                <FileTile key={file.id} file={file} />
              ))}
            </div>
          )}
          {message.quote && (
            <div className="px-[34.5px] pb-[14px] max-md:px-4">
              <button type="button" aria-expanded={quoted} aria-label="Older words" onClick={() => setQuoted((old) => !old)} className="-ms-1 flex h-6 items-center gap-[3px] rounded-[3px] px-1 focus-ring max-md:h-10">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="size-[2.5px] rounded-full bg-ink-2" />
                ))}
              </button>
              {quoted && <blockquote className="mt-1 mb-3 border-s-2 border-line ps-3 text-[14px] leading-6 break-words whitespace-pre-wrap text-ink-2 max-md:text-[15px]">{message.quote}</blockquote>}
            </div>
          )}
          {children}
        </>
      )}
    </section>
  )
}

/** Text with its web addresses as links. */
function Linked({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s)]+[^\s).,])/g).map((part, n) =>
    n % 2 ? (
      <a key={n} href={part} target="_blank" rel="noreferrer" className="rounded-[2px] text-(--link) underline decoration-(--link)/40 underline-offset-2 hover:decoration-(--link) focus-ring">
        {part.replace(/^https?:\/\//, "")}
      </a>
    ) : (
      part
    )
  )
}

/* Writing. */

/** What a window can ask the composer to do. */
type Desk = { insert: (text: string) => void; send: (values: Partial<MailDraft>) => void; remind: (at: string) => void }

function ComposePage({ onBack, children }: { onBack: () => void; children: React.ReactNode }) {
  return (
    <section aria-label="New message" className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto pt-[76px] pb-10 max-md:pt-14 max-md:pb-0">
      <IconButton label="Back to the list" icon={ArrowLeftIcon} keys={["Esc"]} size={17} onClick={onBack} className="absolute start-[38px] top-[29px] z-10 max-lg:start-[36px] max-md:start-1 max-md:top-2" />
      <div className={column}>
        <h2 className="absolute top-[25px] text-[20.5px] leading-8 tracking-[-0.018em] max-md:start-14 max-md:top-4 max-md:text-[17px] max-md:leading-6 md:ms-[34.5px]">New message</h2>
        <div className={cn(cardBox, "px-[34.5px] shadow-(--card-shadow-on) max-md:px-4 max-md:shadow-none")}>
          {children}
        </div>
      </div>
    </section>
  )
}

function Composer({
  desk,
  writing,
  view,
  people,
  snippets,
  onEdit,
  onSend,
  onWindow,
  onThrowAway,
  onLeave,
  onAttach,
}: {
  desk: React.RefObject<Desk | null>
  writing: Writing
  view: View
  people: MailPerson[]
  snippets: boolean
  onEdit: (from: Writing, draft: MailDraft) => void
  onSend: (from: Writing, draft: MailDraft, alsoDone?: boolean) => void
  onWindow: (kind: WindowKind) => void
  onThrowAway: (from: Writing, draft: MailDraft) => void
  onLeave: () => void
  onAttach?: (file: File) => Promise<MailFile | { error: string }>
}) {
  const { book, zone, nowWall, mac } = view
  const isNew = writing.mode === "new"
  const [draft, setDraft] = React.useState<MailDraft>(writing.start)
  const [fields, setFields] = React.useState(isNew || writing.mode === "forward")
  const [problem, setProblem] = React.useState<{ text: string; field?: "to"; kind: "stop" | "ask" } | null>(null)
  const [coming, setComing] = React.useState<string[]>(NONE)
  const box = React.useRef<HTMLDivElement>(null)
  const body = React.useRef<HTMLTextAreaElement>(null)
  const picker = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  /* The same as `draft`, ahead of what is drawn: a name can be added and the message sent by one key. */
  const held = React.useRef(writing.start)
  const edit = useStable((values: Partial<MailDraft> | ((draft: MailDraft) => Partial<MailDraft>)) => {
    const next = { ...held.current, ...(typeof values === "function" ? values(held.current) : values) }
    held.current = next
    setDraft(next)
    setProblem(null)
    onEdit(writing, next)
  })
  const send = useStable((values: Partial<MailDraft> = {}, alsoDone: boolean = false) => {
    const draft = held.current
    const everyone = [...draft.to, ...(draft.cc ?? []), ...(draft.bcc ?? [])]
    const wrong = everyone.find((email) => !isEmail(email))
    const stop = (text: string) => {
      setFields(true)
      setProblem({ text, field: "to", kind: "stop" })
      requestAnimationFrame(() => box.current?.querySelector<HTMLInputElement>("[data-to]")?.focus())
    }
    if (!everyone.length) return stop("Say who it goes to.")
    if (wrong) return stop(`${wrong} is not an email address.`)
    if (coming.length) return setProblem({ text: "A file is still on its way up.", kind: "stop" })
    if (problem?.kind !== "ask" && !draft.files?.length && /\battach(ed|ment|ing)?\b/i.test(draft.body)) {
      setProblem({ text: "You wrote about a file, and there is none. Send once more to send it without.", kind: "ask" })
      return
    }
    onSend(writing, { ...draft, ...values }, alsoDone)
  })
  const insert = useStable((text: string) => {
    const area = body.current
    const name = draft.to[0] ? nameOf(book, draft.to[0]).split(" ")[0] : "there"
    const words = text.replace(/\{name\}/g, name)
    const from = area?.selectionStart ?? draft.body.length
    const to = area?.selectionEnd ?? from
    edit({ body: draft.body.slice(0, from) + words + draft.body.slice(to) })
    requestAnimationFrame(() => {
      area?.focus()
      area?.setSelectionRange(from + words.length, from + words.length)
    })
  })
  React.useImperativeHandle(desk, () => ({ insert, send, remind: (at) => edit({ remindAt: at }) }), [insert, send, edit])

  React.useEffect(() => {
    if (isNew && !writing.start.to.length) box.current?.querySelector<HTMLInputElement>("[data-to]")?.focus({ preventScroll: true })
    else if (writing.mode === "forward") box.current?.querySelector<HTMLInputElement>("[data-to]")?.focus({ preventScroll: true })
    else {
      body.current?.focus({ preventScroll: true })
      body.current?.setSelectionRange(writing.start.body.length, writing.start.body.length)
    }
    if (!isNew) box.current?.scrollIntoView({ block: "nearest" })
  }, [isNew, writing])

  async function upload(files: File[]) {
    if (!onAttach) return
    for (const file of files) {
      setComing((old) => [...old, file.name])
      const answer = await attempt(() => onAttach(file), "Try again.")
      setComing((old) => old.filter((_, n) => n !== old.indexOf(file.name)))
      if (answer.ok) edit((now) => ({ files: [...(now.files ?? []), answer.value as MailFile] }))
      else setProblem({ text: `${file.name} did not go up. ${answer.message}`, kind: "stop" })
    }
  }

  const word = "h-8 rounded-[3px] text-[12px] transition-colors duration-200 focus-ring max-md:h-11 max-md:text-[15px]"
  const line = "flex min-h-8 items-start gap-0 text-[14px] leading-8 max-md:min-h-11 max-md:text-[16px] max-md:leading-[44px]"
  return (
    <div
      ref={box}
      className="scroll-my-3"
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing || event.defaultPrevented) return
        const name = keyName(event.nativeEvent)
        if (name === "mod+enter") send()
        else if (name === "mod+shift+enter" && !isNew) send({}, true)
        else if (name === "mod+shift+l") onWindow("later")
        else if (name === "mod+shift+h") onWindow("remind-send")
        else if (name === "mod+;" && snippets) onWindow("snippet")
        else if (name === "escape") onLeave()
        else return
        event.preventDefault()
      }}
      onPaste={(event) => {
        const files = [...event.clipboardData.files]
        if (files.length && onAttach) {
          event.preventDefault()
          void upload(files)
        }
      }}
    >
      {fields ? (
        <div className={isNew ? "pt-[3px]" : "pt-3"}>
          <People label="To" main emails={draft.to} book={book} people={people} onChange={(to) => edit({ to })} wrong={problem?.field === "to" ? `${id}-problem` : undefined} className={line} />
          <People label="Cc" emails={draft.cc ?? NONE} book={book} people={people} onChange={(cc) => edit({ cc })} className={line} />
          <People label="Bcc" emails={draft.bcc ?? NONE} book={book} people={people} onChange={(bcc) => edit({ bcc })} className={line} />
          {isNew && (
            <input
              aria-label="Subject"
              placeholder="Subject"
              value={draft.subject}
              onChange={(event) => edit({ subject: event.target.value })}
              className="mt-3 block h-8 w-full bg-transparent text-[14px] font-medium outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:font-normal placeholder:text-(--ink-3) max-md:h-11 max-md:text-[16px]"
            />
          )}
        </div>
      ) : (
        <button type="button" aria-label={`Draft to ${together(draft.to.map((email) => nameOf(book, email)))}. Change who it goes to`} onClick={() => setFields(true)} className="mt-[7px] flex h-8 w-full items-center gap-1 rounded-[3px] text-[14px] focus-ring max-md:h-11 max-md:text-[15px]">
          <span className="font-semibold text-(--ok-ink)">Draft</span>
          <span className="min-w-0 truncate">to {together([...draft.to, ...(draft.cc ?? [])].map((email) => nameOf(book, email)))}</span>
          <ChevronDownIcon size={15} play="none" className="ms-auto text-ink-2" />
        </button>
      )}
      {/* The words lie under the field too, so it grows with them. */}
      <div className={cn("mt-3 grid text-[14px] leading-6 max-md:text-[16px]", isNew ? "min-h-[max(180px,calc(100svh-489px))] max-md:min-h-[calc(100svh-400px)]" : "min-h-24")}>
        <span aria-hidden="true" className="pointer-events-none invisible col-start-1 row-start-1 break-words whitespace-pre-wrap">
          {`${draft.body} `}
        </span>
        <textarea
          ref={body}
          aria-label="Message"
          value={draft.body}
          onChange={(event) => edit({ body: event.target.value })}
          className="col-start-1 row-start-1 block size-full resize-none overflow-hidden bg-transparent break-words outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2"
        />
      </div>
      {writing.mode === "forward" && <p className="mt-2 text-[12px] text-ink-2 max-md:text-[13px]">The last message goes along under your words.</p>}
      {(!!draft.files?.length || coming.length > 0) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {draft.files?.map((file) => (
            <FileTile key={file.id} file={file} onRemove={() => edit({ files: draft.files?.filter((other) => other.id !== file.id) })} />
          ))}
          {coming.map((name, n) => (
            <span key={`${name} ${n}`} className="flex h-7 items-center gap-2 rounded-[4px] bg-fill px-2.5 text-ink-2 max-md:h-10">
              <Spinner className="size-3" label="Uploading" />
              {name}
            </span>
          ))}
        </div>
      )}
      {draft.remindAt && (
        <p className="mt-3 flex items-center gap-1.5 text-[12px] font-medium text-(--ok-ink) max-md:text-[14px]">
          <ClockIcon size={13} play="none" />
          {draft.remindAt === "someday" ? "Kept with no date if nobody answers" : `Comes back ${aheadText(toWall(Date.parse(draft.remindAt), zone), nowWall)} if nobody answers`}
          <button type="button" aria-label="Take the reminder off" onClick={() => edit({ remindAt: undefined })} className="grid size-5 place-items-center rounded-[3px] text-ink-2 hover:text-ink focus-ring max-md:size-9">
            <XIcon size={12} play="none" />
          </button>
        </p>
      )}
      {problem && (
        <p id={`${id}-problem`} role="alert" className="mt-3 flex items-center gap-1.5 text-[12px] font-medium text-(--danger-ink) max-md:text-[14px]">
          <CircleAlertIcon size={13} play="none" className="shrink-0" />
          {problem.text}
        </p>
      )}
      <div className={cn("mt-3 flex items-center border-(--line-soft) pt-[11px] pb-[13px]", isNew && "border-t")}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button" onClick={() => send()} className={cn(word, "me-[23px] font-semibold text-ink hover:text-(--bar) max-md:me-3 max-md:h-10 max-md:rounded-full max-md:bg-brand max-md:px-5 max-md:text-brand-ink")}>
              Send
            </button>
          </TooltipTrigger>
          <TooltipContent data-density="compact" className={cn(look, "gap-1.5 rounded-[5px] bg-(--night) px-2 py-1.5 text-[11.5px] text-(--night-ink)")}>
            Send <Keys signs={keySigns("mod+enter", mac)} />
          </TooltipContent>
        </Tooltip>
        <button type="button" onClick={() => onWindow("later")} className={cn(word, "me-[18px] text-ink-2 hover:text-ink max-md:me-4")}>
          Send later
        </button>
        <button type="button" onClick={() => onWindow("remind-send")} className={cn(word, "text-ink-2 hover:text-ink max-md:hidden")}>
          Remind me
        </button>
        <span className="-me-1 ms-auto flex gap-4 max-md:-me-2 max-md:gap-0">
          <IconButton label="Remind me" icon={ClockIcon} onClick={() => onWindow("remind-send")} className="md:hidden" />
          {snippets && <IconButton label="Use a ready answer" icon={BracesIcon} keys={keySigns("mod+;", mac)} onClick={() => onWindow("snippet")} />}
          {onAttach && <IconButton label="Attach files" icon={PaperclipIcon} onClick={() => picker.current?.click()} />}
          <IconButton label="Throw the draft away" icon={TrashIcon} onClick={() => onThrowAway(writing, draft)} />
        </span>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          aria-label="Files to attach"
          onChange={(event) => {
            void upload([...(event.target.files ?? [])])
            event.target.value = ""
          }}
        />
      </div>
    </div>
  )
}

/** Who it goes to: names in a row, and a field that finds the next one. */
function People({
  label,
  main = false,
  emails,
  book,
  people,
  onChange,
  wrong,
  className,
}: {
  label: string
  main?: boolean
  emails: string[]
  book: Book
  people: MailPerson[]
  onChange: (emails: string[]) => void
  wrong?: string
  className: string
}) {
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const [on, setOn] = React.useState(false)
  const id = React.useId()
  const asked = text.trim().toLowerCase()
  const found = asked
    ? people.filter((person) => person.email !== book.me && !emails.includes(person.email) && `${person.name} ${person.email}`.toLowerCase().split(/[\s@.]+/).concat(person.name.toLowerCase(), person.email.toLowerCase()).some((part) => part.startsWith(asked))).slice(0, 5)
    : NONE
  const isOpen = on && found.length > 0
  function add(email?: string) {
    if (!email) return false
    if (!emails.includes(email)) onChange([...emails, email])
    setText("")
    setAt(0)
    return true
  }
  const best = () => found[at]?.email ?? (isEmail(asked) ? asked : undefined)
  return (
    <div className={cn(className, "relative")}>
      <span aria-hidden="true" className="w-14 shrink-0 font-medium text-ink max-md:w-11 max-md:text-ink-2">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5">
        {emails.map((email) => (
          <span key={email} title={email} className={cn("group/name flex items-center gap-0.5 font-medium", !isEmail(email) && "text-(--danger-ink) underline decoration-wavy")}>
            {nameOf(book, email)}
            <button type="button" aria-label={`Take ${nameOf(book, email)} off`} onClick={() => onChange(emails.filter((other) => other !== email))} className="grid size-4 place-items-center rounded-[3px] text-ink-2 opacity-0 group-hover/name:opacity-100 hover:text-ink focus-visible:opacity-100 focus-ring max-md:size-8 max-md:opacity-100">
              <XIcon size={11} play="none" />
            </button>
          </span>
        ))}
        <input
          role="combobox"
          aria-label={label}
          aria-expanded={isOpen}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={isOpen ? `${id}-${at}` : undefined}
          aria-invalid={!!wrong || undefined}
          aria-describedby={wrong}
          data-to={main ? "" : undefined}
          autoComplete="off"
          spellCheck={false}
          value={text}
          onFocus={() => setOn(true)}
          onBlur={() => {
            setOn(false)
            if (asked) add(best() ?? asked)
          }}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
            setOn(true)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            const mod = event.metaKey || event.ctrlKey
            if (event.key === "ArrowDown" && isOpen) setAt((at + 1) % found.length)
            else if (event.key === "ArrowUp" && isOpen) setAt((at + found.length - 1) % found.length)
            else if (event.key === "Escape" && isOpen) setOn(false)
            else if (event.key === "Backspace" && !text && emails.length) onChange(emails.slice(0, -1))
            else if ((event.key === "Enter" || event.key === "," || (event.key === "Tab" && !event.shiftKey)) && !mod && asked) add(best() ?? asked)
            else if (event.key === "Enter" && !mod) event.preventDefault()
            else {
              if (event.key === "Enter" && asked) add(best() ?? asked)
              return
            }
            event.preventDefault()
          }}
          className="h-8 min-w-24 flex-1 bg-transparent text-[14px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 max-md:h-11 max-md:text-[16px]"
        />
      </div>
      {isOpen && (
        <ul id={`${id}-list`} role="listbox" aria-label="People" className="absolute start-14 top-8 z-20 w-[min(320px,calc(100%-3.5rem))] overflow-hidden rounded-[6px] border border-line bg-raised py-1 text-[13px] leading-4 shadow-(--card-shadow-on) max-md:start-11 max-md:top-11 max-md:text-[15px]">
          {found.map((person, n) => (
            <li
              key={person.email}
              id={`${id}-${n}`}
              role="option"
              aria-selected={n === at}
              onPointerMove={() => n !== at && setAt(n)}
              onPointerDown={(event) => {
                event.preventDefault()
                add(person.email)
              }}
              className={cn("relative flex h-10 flex-col justify-center px-3 max-md:h-13", n === at && "bg-(--here)")}
            >
              {n === at && <span aria-hidden="true" className="absolute inset-y-0 start-0 w-[3px] bg-(--bar)" />}
              <span className="font-medium">{person.name}</span>
              <span className="truncate text-[11.5px] text-ink-2 max-md:text-[13px]">{person.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* The windows that open over the mail. */

type Choice = { id: string; title: string; note?: string; icon?: React.ComponentType<IconProps>; tone?: LabelTone; checked?: boolean; keys?: string; run: () => void }
type PaletteContent = {
  title: string
  /** Nothing is chosen until something is typed or an arrow is pressed. */
  waits?: boolean
   icon: React.ComponentType<IconProps>
  placeholder: string
  choices: (text: string) => Choice[]
  empty: string
}

/** Every typed word has to start a word of the title. The ones that begin the title come first. */
function matching(choices: Choice[], text: string) {
  const asked = text.toLowerCase().split(/\s+/).filter(Boolean)
  if (!asked.length) return choices
  const found = choices.filter((choice) => {
    const words = choice.title.toLowerCase().split(/[\s,]+/)
    return asked.every((word) => words.some((other) => other.startsWith(word)))
  })
  return found.sort((a, b) => Number(b.title.toLowerCase().startsWith(asked[0])) - Number(a.title.toLowerCase().startsWith(asked[0])))
}

function Palette({ open, kind, onClose, onClosed, ...content }: PaletteContent & { open: boolean; kind: WindowKind; onClose: () => void; onClosed: () => void }) {
  return (
    <Popover open={open} onOpenChange={(next) => !next && onClose()}>
      <PopoverAnchor className="pointer-events-none fixed inset-x-0 top-[29.2%] mx-auto size-0 max-md:top-3" />
      <PopoverContent
        aria-label={content.title}
        data-density="compact"
        data-orchid-motion=""
        sideOffset={0}
        avoidCollisions={false}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onClosed()
        }}
        className={cn(
          look,
          "flex max-h-[min(520px,68svh)] w-[min(679px,calc(100vw-16px))] max-w-none flex-col overflow-hidden rounded-[10px] border-0 bg-(--night) p-0 text-[14px] text-(--night-ink) shadow-[0_0_0_1px_rgb(255_255_255/0.07),0_24px_80px_rgb(0_0_0/0.42)] [--focus:var(--night-bar)] data-[state=open]:duration-120 data-[state=closed]:duration-80 max-md:max-h-[calc(100svh-24px)]",
          content.waits && "md:max-h-[376px]"
        )}
      >
        <PaletteBody key={kind} {...content} onClose={onClose} />
      </PopoverContent>
    </Popover>
  )
}

function PaletteBody({ title, waits = false, icon: Icon, placeholder, choices, empty, onClose }: PaletteContent & { onClose: () => void }) {
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(waits ? -1 : 0)
  const id = React.useId()
  const scroller = React.useRef<HTMLUListElement>(null)
  const found = choices(text)
  const current = Math.min(at, found.length - 1)
  const mac = React.useSyncExternalStore(never, onMac, () => true)
  const choose = (choice?: Choice) => {
    if (!choice) return
    onClose()
    choice.run()
  }
  const step = (to: number) => {
    setAt(to)
    scroller.current?.children[to]?.scrollIntoView({ block: "nearest" })
  }
  return (
    <>
      <div className="mx-9 flex h-[51px] shrink-0 items-center gap-[17px] border-b border-(--night-line) pt-0.5 text-[13.5px] text-(--night-2) max-md:mx-4">
        <Icon size={16} play="none" />
        <h2>{title}</h2>
      </div>
      <div className="relative mt-[27px] shrink-0 max-md:mt-3">
        <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-(--night-bar)" />
        <input
          role="combobox"
          aria-label={title}
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={current >= 0 ? `${id}-${current}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
            scroller.current?.scrollTo({ top: 0 })
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing || !found.length) return
            const next = event.key === "ArrowDown" || (event.key === "Tab" && !event.shiftKey) || (event.ctrlKey && event.key === "n")
            const previous = event.key === "ArrowUp" || (event.key === "Tab" && event.shiftKey) || (event.ctrlKey && event.key === "p")
            if (next) step((current + 1) % found.length)
            else if (previous) step((Math.max(current, 0) + found.length - 1) % found.length)
            else if (event.key === "Enter") choose(found[current])
            else return
            event.preventDefault()
          }}
          className={cn(mono, "h-8 w-full bg-transparent ps-9 pe-9 text-[18.4px] caret-(--night-bar) outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-(--night-3) max-md:h-11 max-md:px-4 max-md:text-[17px]")}
        />
      </div>
      <ul ref={scroller} id={`${id}-list`} role="listbox" aria-label={title} className={cn("mt-[27px] min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6 max-md:mt-3 max-md:pb-3 [scrollbar-width:none]", waits && "mt-[5px]")}>
        {found.map((choice, n) => {
          const on = n === current
          return (
            <li
              key={choice.id}
              id={`${id}-${n}`}
              role="option"
              aria-selected={on}
              onPointerMove={() => n !== at && setAt(n)}
              onClick={() => choose(choice)}
              className={cn("flex h-13 cursor-default items-center gap-[17px] px-9 text-(--night-2) max-md:px-4", mono, on && "bg-(--night-row) text-(--night-ink)")}
            >
              {choice.icon && <choice.icon size={16} play="none" className="shrink-0" />}
              {choice.tone && <span aria-hidden="true" className={cn("size-4 shrink-0 rounded-[3px]", TONES[choice.tone])} />}
              <span className="min-w-0 flex-1 truncate text-[14px]">{choice.title}</span>
              {choice.checked && (
                <>
                  <CheckIcon size={16} play="none" className="shrink-0 text-(--night-bar)" />
                  <span className="sr-only">On</span>
                </>
              )}
              {choice.note && <span className="max-w-[55%] shrink-0 truncate text-[12.2px]">{choice.note}</span>}
              {choice.keys && (
                <span className="max-md:hidden">
                  <Keys signs={keySigns(choice.keys, mac)} />
                </span>
              )}
            </li>
          )
        })}
        {!found.length && <li role="option" aria-selected="false" aria-disabled="true" className="px-9 py-3 text-[14px] text-(--night-2) max-md:px-4">{empty}</li>}
      </ul>
    </>
  )
}

/** Folders and labels, over the start of the list. */
function Folders({
  open,
  me,
  place,
  splits,
  counts,
  threads,
  labels,
  now,
  onGo,
  onClose,
  onPanel,
}: {
  open: boolean
  me?: MailPerson
  place: MailPlace
  splits: { id: string; name: string }[]
  counts: Map<string, number>
  threads: MailThread[]
  labels: MailLabel[]
  now: number
  onGo: (place: MailPlace, split?: string) => void
  onClose: () => void
  onPanel: (panel: "shortcuts" | "settings") => void
}) {
  const nav = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    if (open) nav.current?.querySelector<HTMLElement>("[aria-current]")?.focus({ preventScroll: true })
  }, [open])
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0)
  const count = (folder: Folder) => (["drafts", "scheduled", "reminders"].includes(folder) ? threads.filter((thread) => isIn(thread, folder, me?.email ?? "", now)).length : 0)
  const row = "flex h-9 w-full items-center rounded-[4px] text-start text-[12px] leading-4 font-[540] transition-colors duration-150 hover:bg-hover focus-ring-inset max-md:h-11 max-md:text-[16px]"
  const on = "bg-(--here) font-semibold"
  return (
    <>
      {open && <div aria-hidden="true" onClick={onClose} className="absolute inset-0 z-20 animate-[orchid-fade_200ms_ease-out] max-md:bg-black/35" />}
      <nav
        ref={nav}
        aria-label="Folders and labels"
        inert={!open}
        className={cn(
          "absolute inset-y-0 start-10 z-30 flex w-[453px] flex-col bg-page shadow-[12px_0_44px_rgb(0_0_0/0.13)] transition-[translate,opacity,visibility] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] max-md:start-0 max-md:w-[min(340px,calc(100%-3rem))] dark:shadow-[12px_0_44px_rgb(0_0_0/0.5)]",
          !open && "invisible -translate-x-6 opacity-0 rtl:translate-x-6"
        )}
      >
        <div className="flex h-[78px] shrink-0 items-center gap-3 ps-[59px] pe-6 pt-1 max-md:ps-5">
          {me && (
            <>
              <Face email={me.email} name={me.name} className="size-8 rounded-full text-[12px] font-semibold" />
              <span className="min-w-0 flex-1 truncate font-semibold max-md:text-[14px]">{me.email}</span>
            </>
          )}
          <IconButton label="Close" icon={XIcon} keys={["Esc"]} onClick={onClose} className="ms-auto" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-4 [scrollbar-width:none]">
          <ul className="px-1.5">
            {FOLDERS.map((folder) => {
              const number = count(folder.id)
              return (
                <li key={folder.id} className={cn("group/folder relative flex items-center overflow-hidden rounded-[4px]", place === folder.id && "bg-(--here)")}>
                  {place === folder.id && <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-(--bar)" />}
                  <button type="button" aria-current={place === folder.id ? "page" : undefined} onClick={() => onGo(folder.id)} className={cn(row, "min-w-0 ps-[54px] pe-3 max-md:ps-4", place === folder.id && on, folder.id === "inbox" && splits.length > 1 && "w-auto")}>
                    {folder.name}
                  </button>
                  {folder.id === "inbox" &&
                    splits.length > 1 &&
                    splits.slice(-2).map((tab) => (
                      <button key={tab.id} type="button" onClick={() => onGo("inbox", tab.id)} className="h-7 rounded-[4px] px-1.5 text-[12px] text-ink-2 transition-colors duration-150 hover:text-ink focus-ring max-md:h-10 max-md:text-[14px]">
                        {tab.name}
                      </button>
                    ))}
                  <span className="pointer-events-none absolute end-7 text-[12px] text-ink-2 tabular-nums group-hover/folder:md:hidden">{folder.id === "inbox" ? total : number || ""}</span>
                  <span className="pointer-events-none absolute end-7 hidden group-hover/folder:md:block">
                    <Keys signs={["G", folder.key.toUpperCase()]} dark={false} />
                  </span>
                </li>
              )
            })}
          </ul>
          {labels.length > 0 && (
            <>
              <h3 className="ms-[60px] me-[34px] mt-3 border-t border-line pt-[23px] pb-2 text-[12px] font-medium text-ink-2 max-md:ms-5 max-md:text-[13px]">Labels</h3>
              <ul className="px-1.5">
                {labels.map((label) => {
                  const here = place === `label:${label.id}`
                  return (
                    <li key={label.id}>
                      <button type="button" aria-current={here ? "page" : undefined} onClick={() => onGo(`label:${label.id}`)} className={cn(row, "gap-3 ps-[54px] pe-7 max-md:ps-4", here && on)}>
                        <span aria-hidden="true" className={cn("size-3.5 rounded-[3px]", TONES[label.tone ?? "grey"])} />
                        <span className="min-w-0 flex-1 truncate">{label.name}</span>
                        <span className="text-[12px] font-normal text-ink-2 tabular-nums">{threads.filter((thread) => isIn(thread, `label:${label.id}`, me?.email ?? "", now)).length || ""}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </div>
        <div className="flex shrink-0 gap-1 border-t border-line px-1.5 py-2 pb-[max(8px,env(safe-area-inset-bottom))] ps-[54px] max-md:ps-3 min-[1180px]:hidden">
          <button type="button" onClick={() => onPanel("settings")} className="flex h-9 items-center gap-2 rounded-[4px] px-1.5 text-[13px] text-ink-2 hover:text-ink focus-ring max-md:h-11 max-md:text-[15px]">
            <SettingsIcon size={16} play="none" /> Settings
          </button>
          <button type="button" onClick={() => onPanel("shortcuts")} className="flex h-9 items-center gap-2 rounded-[4px] px-1.5 text-[13px] text-ink-2 hover:text-ink focus-ring max-md:hidden">
            <CircleHelpIcon size={16} play="none" /> Shortcuts
          </button>
        </div>
      </nav>
    </>
  )
}

/* What it says at the bottom. */

function Notices({ notice, seconds, onClose }: { notice: Notice; seconds: number; onClose: () => void }) {
  const [paused, setPaused] = React.useState(false)
  const close = useStable(onClose)
  React.useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(close, (notice.bad ? seconds + 6 : seconds) * 1000)
    return () => window.clearTimeout(timer)
  }, [paused, close, seconds, notice.bad])
  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "absolute start-[76.5px] bottom-7 z-40 flex min-h-12 w-[350px] animate-[orchid-notice_220ms_cubic-bezier(.2,.8,.2,1)] items-center overflow-hidden rounded-[4px] bg-raised py-2 ps-[33px] pe-2.5 text-[12px] leading-4 text-ink shadow-(--card-shadow-on) max-md:start-3 max-md:end-3 max-md:bottom-[calc(76px+env(safe-area-inset-bottom))] max-md:w-auto max-md:ps-5 max-md:text-[14px] max-md:leading-5"
      )}
    >
      <span aria-hidden="true" className={cn("absolute inset-y-0 start-0 w-1", notice.bad ? "bg-(--danger-ink)" : "bg-(--notice)")} />
      <span role={notice.bad ? "alert" : undefined} className="min-w-0 flex-1">
        {notice.text}
      </span>
      {notice.action && (
        <button
          type="button"
          data-notice={notice.id}
          onClick={() => {
            onClose()
            notice.action?.run()
          }}
          className="mx-1 h-8 shrink-0 rounded-[3px] px-1.5 font-semibold text-(--link) focus-ring max-md:h-10"
        >
          {notice.action.label}
        </button>
      )}
      <IconButton label="Close" icon={XIcon} size={14} onClick={onClose} />
    </div>
  )
}

function Tip({ text, keys, onClose }: { text: string; keys: string[]; onClose: () => void }) {
  const close = useStable(onClose)
  React.useEffect(() => {
    const timer = window.setTimeout(close, 3200)
    return () => window.clearTimeout(timer)
  }, [close])
  return (
    <p className="pointer-events-none absolute inset-x-0 bottom-[46px] z-30 mx-auto flex h-[29px] w-fit animate-[orchid-tip_200ms_ease-out] items-center gap-1.5 rounded-[4px] bg-(--night) px-2.5 text-[12px] text-(--night-ink) shadow-[0_0_0_1px_rgb(255_255_255/0.08)] max-md:hidden">
      {text} <Keys signs={keys} />
    </p>
  )
}

/** The bar with the keys that matter right now. */
function Hints({ open, writing, mac, onClose }: { open: boolean; writing: boolean; mac: boolean; onClose: () => void }) {
  const hints: [string, string][] = writing
    ? [["mod+enter", "Send"], ["mod+shift+l", "Send later"], ["mod+;", "Ready answer"], ["escape", "Keep as draft"]]
    : open
      ? [["e", "Mark done"], ["h", "Remind me"], ["r", "Reply"], ["f", "Forward"], ["j", "Next"], ["mod+k", "All commands"]]
      : [["j", "Down"], ["k", "Up"], ["e", "Mark done"], ["h", "Remind me"], ["c", "New message"], ["mod+k", "All commands"]]
  return (
    <div className="flex h-8 shrink-0 items-center justify-center gap-5 bg-[linear-gradient(90deg,var(--offer),var(--offer-2))] px-3 text-[12px] text-(--offer-ink) max-md:hidden">
      {hints.map(([key, name], n) => (
        <span key={key} className={cn("flex items-center gap-1.5 whitespace-nowrap", n > 3 && "max-lg:hidden")}>
          <Keys signs={keySigns(key, mac)} dark={false} />
          {name}
        </span>
      ))}
      <IconButton label="Hide this bar" icon={XIcon} size={13} onClick={onClose} className="absolute end-2 text-current hover:text-current" />
    </div>
  )
}

/* The column at the end of the window. */

const asideTitle = "flex h-[86px] shrink-0 items-center ps-[34px] pe-14 text-[16px] leading-6"
const asideBody = "min-h-0 flex-1 overflow-y-auto ps-[34px] pe-6 pb-6 pt-0.5 [scrollbar-width:none]"

function Opens({ threads, book, on, now, onOpen }: { threads: MailThread[]; book: Book; on: boolean; now: number; onOpen: (thread: MailThread) => void }) {
  const opens = on
    ? threads
        .flatMap((thread) => thread.messages.flatMap((message) => (message.from === book.me ? (message.opens ?? []).map((open) => ({ ...open, thread, key: `${message.id} ${open.who} ${open.at}` })) : [])))
        .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
        .slice(0, 6)
    : NONE
  return (
    <>
      <h2 className={asideTitle}>Who read it</h2>
      <div className={asideBody}>
        {opens.length ? (
          <ul className="-mt-1 space-y-1">
            {opens.map((open) => (
              <li key={open.key}>
                <button type="button" onClick={() => onOpen(open.thread)} className="group/open -mx-1.5 block w-[calc(100%+12px)] rounded-[4px] px-1.5 py-1 text-start focus-ring">
                  <span className="flex gap-2 text-ink-2">
                    <span className="min-w-0 truncate font-[580]">{nameOf(book, open.who)}</span>
                    <span className="shrink-0">{agoText(Date.parse(open.at), now)}</span>
                  </span>
                  <span className="block truncate text-ink-2 transition-colors duration-200 group-hover/open:text-ink">{open.thread.subject}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-[295px] text-ink-2">{on ? "When somebody opens a message you sent, it shows here." : "Opens are switched off in the settings."}</p>
        )}
      </div>
    </>
  )
}

function PersonCard({
  email,
  book,
  threads,
  openId,
  onOpen,
  onWrite,
  onSearch,
  onNavigate,
}: {
  email: string
  book: Book
  threads: MailThread[]
  openId?: string
  onOpen: (thread: MailThread) => void
  onWrite?: () => void
  onSearch: () => void
  onNavigate?: (href: string) => void
}) {
  const person = book.byEmail.get(email)
  const name = nameOf(book, email)
  const others = threads.filter((thread) => thread.id !== openId && thread.folder !== "trash" && thread.folder !== "spam" && thread.messages.some((message) => message.from === email || message.to.includes(email)))
  const link = "block max-w-full truncate max-md:w-full max-md:leading-10 rounded-[3px] text-start text-ink-2 transition-colors duration-200 hover:text-ink focus-ring"
  return (
    <>
      <h2 className={asideTitle}>
        <span className="truncate">{name}</span>
      </h2>
      <div className={asideBody}>
        <div className="flex items-start gap-[13px]">
          <Face email={email} name={name} className="size-14 rounded-full text-[18px]" />
          <div className="min-w-0 flex-1 pt-1">
            <p className="font-semibold break-words select-text">{email}</p>
            {person?.title && <p className="mt-1.5 text-ink-2">{person.title}</p>}
            {person?.place && <p className="mt-1 text-ink-2">{person.place}</p>}
          </div>
        </div>
        {person?.about && <p className="mt-4 leading-[18px] text-ink-2 max-md:leading-5">{person.about}</p>}
        <h3 className="mt-6 flex items-center gap-[11px] font-semibold">
          <MailIcon size={15} play="none" className="text-ink-2" /> Mail
        </h3>
        {others.length > 0 && (
          <ul className="mt-2">
            {others.slice(0, 5).map((thread) => (
              <li key={thread.id} className="flex h-6 items-center max-md:h-10">
                <button type="button" onClick={() => onOpen(thread)} className={link}>
                  {thread.subject || "(No subject)"}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 flex h-6 items-center gap-4 font-medium text-(--link) max-md:h-10 max-md:[&_button]:h-full">
          <button type="button" onClick={onSearch} className="rounded-[3px] hover:underline focus-ring">
            Everything from {name.split(" ")[0]}
          </button>
          {onWrite && (
            <button type="button" onClick={onWrite} className="rounded-[3px] hover:underline focus-ring">
              Write to them
            </button>
          )}
        </div>
        {!!person?.links?.length && (
          <ul className="mt-6">
            {person.links
              .filter((other) => isLink(other.href))
              .map((other) => (
                <li key={other.href} className="flex h-6 items-center gap-[11px] max-md:h-10">
                  <LinkIcon size={14} play="none" className="shrink-0 text-ink-2" />
                  <a href={other.href} onClick={(event) => followLink(event, other.href, onNavigate)} className={link}>
                    {other.label}
                  </a>
                </li>
              ))}
          </ul>
        )}
      </div>
    </>
  )
}

const OPERATORS: [string, string][] = [
  ["from:", "Who sent it"],
  ["to:", "Who got it"],
  ["subject:", "Words in the subject"],
  ["has:attachment", "With a file"],
  ["is:unread", "Not read yet"],
  ["is:starred", "With a star"],
  ["in:sent", "In a folder"],
  ["-in:done", "Not in a folder"],
  ['"garden gate"', "These words together"],
  ["newer_than:7d", "From the last days"],
  ["older_than:1m", "Older than a month"],
  ["before:2026-12-01", "Before a day"],
]
function SearchTips({ onPick }: { onPick: (word: string) => void }) {
  return (
    <>
      <h2 className={asideTitle}>Tips</h2>
      <div className={asideBody}>
        <ul className="-mt-2">
          {OPERATORS.map(([word, name]) => (
            <li key={word} className="flex h-8 items-center max-md:h-10 max-md:[&_button]:h-full">
              <button
                type="button"
                onClick={() => {
                  onPick(word)
                  document.querySelector<HTMLInputElement>("[role=search] input")?.focus()
                }}
                className="w-[161px] shrink-0 rounded-[3px] text-start font-semibold transition-colors duration-200 hover:text-(--bar) focus-ring"
              >
                {word}
              </button>
              <span className="truncate text-ink-2">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

const SHORTCUTS: [string, [string, ...string[]][]][] = [
  ["Conversation", [["Mark done", "e"], ["Back to the inbox", "shift+e"], ["Remind me", "h"], ["Star", "s"], ["Read or unread", "u"], ["Label", "l"], ["Move", "v"], ["Mute", "m"], ["Move to trash", "#"], ["Mark as spam", "!"], ["Undo", "z"]]],
  ["Writing", [["New message", "c"], ["Reply", "r"], ["Reply all", "enter"], ["Forward", "f"], ["Use a ready answer", "1"], ["Send", "mod+enter"], ["Send and mark done", "mod+shift+enter"], ["Send later", "mod+shift+l"], ["Remind me if no reply", "mod+shift+h"], ["Use a ready answer", "mod+;"]]],
  ["Moving around", [["Next, previous", "j", "k"], ["Open", "enter"], ["Back", "escape"], ["Next, previous message", "n", "p"], ["Next, previous tab", "arrowright", "arrowleft"], ["Search", "/"], ["All commands", "mod+k"]]],
  ["Selecting", [["Select", "x"], ["Select more", "shift+j", "shift+k"], ["Select all", "mod+a"]]],
  ["Go to", [...FOLDERS.map((folder): [string, string] => [folder.name, `g ${folder.key}`]), ["A label", "g l"], ["All folders", "g g"]]],
  ["Show only", [["Unread", "shift+u"], ["Starred", "shift+s"], ["No reply", "shift+r"]]],
  ["Screen", [["This list", "?"], ["Settings", "mod+,"]]],
]
function Shortcuts({ mac, onClose }: { mac: boolean; onClose: () => void }) {
  const [text, setText] = React.useState("")
  const groups = SHORTCUTS.map(([group, rows]) => [group, rows.filter(([name]) => name.toLowerCase().includes(text.trim().toLowerCase()))] as const).filter(([, rows]) => rows.length)
  return (
    <>
      <div className="relative">
        <h2 className={asideTitle}>Shortcuts</h2>
        <IconButton label="Close" icon={XIcon} keys={["Esc"]} onClick={onClose} className="absolute end-6 top-[31px] max-md:top-[23px]" />
      </div>
      <div className="mx-[34px] mb-4 flex h-8 shrink-0 items-center gap-2 rounded-[5px] border border-(--edge) bg-page px-2.5 focus-within:border-(--bar)">
        <SearchIcon size={14} play="none" className="text-ink-2" />
        <input
          autoFocus
          aria-label="Find a shortcut"
          placeholder="Find a shortcut"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return
            event.preventDefault()
            if (text) setText("")
            else onClose()
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-(--ink-3) max-md:text-[16px]"
        />
      </div>
      <div className={asideBody}>
        {groups.map(([group, rows]) => (
          <section key={group} className="mb-5">
            <h3 className="mb-1 font-semibold">{group}</h3>
            <dl>
              {rows.map(([name, ...keys]) => (
                <div key={name} className="flex h-6 items-center text-ink-2">
                  <dt className="flex-1">{name}</dt>
                  <dd className="flex gap-1.5">
                    {keys.map((key) => (
                      <Keys key={key} signs={keySigns(key, mac)} dark={false} />
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {!groups.length && <p className="text-ink-2">No shortcut has that name.</p>}
      </div>
    </>
  )
}

function Settings({ settings, canSend, onChange, onClose }: { settings: MailSettings; canSend: boolean; onChange: (values: Partial<MailSettings>) => void; onClose: () => void }) {
  const id = React.useId()
  const switches: [keyof MailSettings, string, string][] = [
    ["next", "Open the next one", "After you mark a conversation done, the next one opens. Off goes back to the list."],
    ["opens", "Who read it", "Show who opened what you sent, and when."],
    ["hints", "Bar with keys", "The keys that matter right now, at the bottom of the window."],
    ["tips", "Show me the keys", "After a click, say which key does the same."],
  ]
  return (
    <>
      <div className="relative">
        <h2 className={asideTitle}>Settings</h2>
        <IconButton label="Close" icon={XIcon} keys={["Esc"]} onClick={onClose} className="absolute end-6 top-[31px] max-md:top-[23px]" />
      </div>
      <div className={cn(asideBody, "space-y-5")}>
        {switches.map(([key, name, text]) => (
          <div key={key} className={cn("flex items-start gap-4", (key === "hints" || key === "tips") && "max-md:hidden")}>
            <label htmlFor={`${id}-${key}`} className="flex-1 max-md:text-[14px] max-md:leading-5">
              <span className="block font-semibold">{name}</span>
              <span className="mt-0.5 block text-ink-2">{text}</span>
            </label>
            <Switch id={`${id}-${key}`} size="sm" checked={!!settings[key]} onCheckedChange={(on) => onChange({ [key]: on })} className="mt-0.5" />
          </div>
        ))}
        {canSend && (
          <fieldset>
            <legend className="font-semibold max-md:text-[14px]">Time to take a message back</legend>
            <div className="mt-2 flex gap-1.5">
              {[0, 5, 10, 30].map((seconds) => (
                <label key={seconds} className={cn("grid h-8 flex-1 cursor-default place-items-center rounded-[5px] border border-(--edge) text-ink-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-(--focus) max-md:h-11 max-md:text-[15px]", settings.undoSend === seconds && "border-(--bar) bg-(--here) font-semibold text-ink")}>
                  <input type="radio" name={`${id}-undo`} checked={settings.undoSend === seconds} onChange={() => onChange({ undoSend: seconds })} className="sr-only" />
                  {seconds ? `${seconds} sec` : "None"}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </>
  )
}

function AsideFoot({
  workspace,
  onInvite,
  calendarHref,
  onNavigate,
  panel,
  onPanel,
}: {
  workspace?: string
  onInvite?: () => void
  calendarHref?: string
  onNavigate?: (href: string) => void
  panel: "shortcuts" | "settings" | null
  onPanel: (panel: "shortcuts" | "settings") => void
}) {
  return (
    <footer className="flex h-[44px] shrink-0 items-center gap-1 ps-[34px] pe-[30px]">
      <span className="min-w-0 truncate font-semibold">{workspace}</span>
      {onInvite && <IconButton label="Invite someone" icon={UserPlusIcon} onClick={onInvite} />}
      <span className="flex-1" />
      <IconButton label="Shortcuts" icon={CircleHelpIcon} keys={["?"]} aria-pressed={panel === "shortcuts"} onClick={() => onPanel("shortcuts")} />
      {calendarHref && isLink(calendarHref) && (
        <Tooltip>
          <TooltipTrigger asChild>
            <a href={calendarHref} aria-label="Calendar" onClick={(event) => followLink(event, calendarHref, onNavigate)} className="grid size-6 place-items-center rounded-md text-ink-2 transition-colors duration-200 hover:text-ink focus-ring">
              <CalendarIcon size={16} play="none" />
            </a>
          </TooltipTrigger>
          <TooltipContent data-density="compact" className={cn(look, "rounded-[5px] bg-(--night) px-2 py-1.5 text-[11.5px] text-(--night-ink)")}>
            Calendar
          </TooltipContent>
        </Tooltip>
      )}
      <IconButton label="Settings" icon={SettingsIcon} aria-pressed={panel === "settings"} onClick={() => onPanel("settings")} />
    </footer>
  )
}

/* Nothing left to do. */

function Zero({ cleared, next }: { cleared: number; next?: { name: string; count: number; go: () => void } }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-start ps-[66px] pe-6 pt-10 text-white max-md:ps-6 max-md:pt-14 [&>*]:animate-[orchid-in_700ms_cubic-bezier(.2,.8,.2,1)_both]">
      <h2 className="text-[44px] leading-[1.1] tracking-[-0.035em] text-balance max-md:text-[40px]" style={{ animationDelay: "250ms" }}>
        That was the last one
      </h2>
      <p className="mt-3 max-w-[380px] text-[16px] leading-6 max-md:text-[17px]" style={{ animationDelay: "380ms" }}>
        {cleared > 0 ? `You cleared ${cleared} ${cleared === 1 ? "conversation" : "conversations"}. Nothing is waiting for you here.` : "Nothing is waiting for you here."}
      </p>
      {next && (
        <button
          type="button"
          onClick={next.go}
          className="mt-6 flex h-9 items-center gap-2 rounded-full bg-black/35 px-4 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-black/50 focus-ring [--focus:#ffffff] max-md:h-11 max-md:px-5 max-md:text-[15px]"
          style={{ animationDelay: "510ms" }}
        >
          {next.name}, {next.count} waiting
        </button>
      )}
    </div>
  )
}

/** The hills at the hour it is: the sky from top to horizon, the sun, five ranges from far to near, the water, the flower, its throat and its stem. */
const HORIZONS = {
  dawn: { sky: ["#2c4a78", "#665b92", "#e79f9c", "#ffd9ae"], sun: "#fff0cf", at: [846, 462], hills: ["#a88bb0", "#7f6f9f", "#565684", "#363f66", "#1d2745"], water: ["#c98f9f", "#4a5a86"], flower: ["#f7dcec", "#e59cc7"], throat: "#8c2f6b", stem: "#23402f" },
  day: { sky: ["#1f5a8c", "#316f9b", "#8fbdd3", "#e2ece0"], sun: "#fffbe8", at: [1060, 330], hills: ["#8fb1c0", "#6493a0", "#3f7580", "#275660", "#143a42"], water: ["#a9cbd2", "#3c7788"], flower: ["#ffffff", "#ead2f0"], throat: "#8a3f9c", stem: "#1d4a30" },
  dusk: { sky: ["#241c4d", "#5b3374", "#c4577c", "#ffb070"], sun: "#ffe3a8", at: [846, 470], hills: ["#a0547f", "#74407a", "#4a2f66", "#2d2249", "#17142c"], water: ["#d9786f", "#3a2a5c"], flower: ["#f3c6e6", "#c97fc6"], throat: "#6a1d62", stem: "#1a2a26" },
  night: { sky: ["#080d22", "#141d42", "#2a3766", "#50608f"], sun: "#f4f1e2", at: [1000, 210], hills: ["#3a4a78", "#2b3860", "#1f294a", "#141c35", "#0a1022"], water: ["#46568a", "#141c38"], flower: ["#d9d3f2", "#a596d6"], throat: "#4a2f83", stem: "#0e1f1d" },
}
const RANGES = [
  "M0 566C90 540 150 500 236 492c70-6 104 38 172 30 82-10 118-92 214-104 84-10 128 60 206 70 74 10 120-44 198-52 92-10 140 62 228 66 98 4 160-52 258-38V945H0Z",
  "M0 610c70-14 128-54 206-52 88 2 128 54 214 52 96-2 142-76 246-78 96-2 138 62 226 72 82 10 138-34 220-34 104 0 170 58 262 50 52-4 96-24 138-26V945H0Z",
  "M0 640c84-8 142 22 224 18 102-4 158-60 262-54 92 6 134 54 226 56 98 2 154-40 252-36 96 4 146 42 238 40 122-2 200-46 310-32V945H0Z",
]
const NEAR = ["M0 742c96-32 190-30 268-4 74 24 128 62 214 78-120 34-316 40-482 36Z", "M1512 716c-126-30-250-8-342 34-70 32-128 72-220 86 160 40 380 44 562 34Z"]
/** Where the flowers sit on the stem: across, down, how big, how turned. */
const FLOWERS = [
  [806, 548, 0.72, -24],
  [868, 516, 0.92, -10],
  [944, 508, 1.08, 4],
  [1022, 532, 1.16, 16],
  [1084, 590, 1.1, 30],
]

function Horizon({ hour }: { hour: number }) {
  const id = React.useId()
  const paint = HORIZONS[hour < 5 || hour > 20 ? "night" : hour < 9 ? "dawn" : hour < 16 ? "day" : "dusk"]
  const [x, y] = paint.at
  const rise = "animate-[orchid-rise_1500ms_cubic-bezier(.16,1,.3,1)_both]"
  const from = (by: number, wait = 0) => ({ "--from": `${by}px`, animationDelay: `${wait}ms` }) as React.CSSProperties
  return (
    <svg aria-hidden="true" viewBox="0 0 1512 945" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full animate-[orchid-fade_600ms_ease-out_both]">
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          {paint.sky.map((color, n) => (
            <stop key={color} offset={[0, 0.3, 0.52, 0.68][n]} stopColor={color} />
          ))}
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor={paint.sun} stopOpacity="0.75" />
          <stop offset="0.35" stopColor={paint.sun} stopOpacity="0.24" />
          <stop offset="1" stopColor={paint.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paint.water[0]} />
          <stop offset="1" stopColor={paint.water[1]} />
        </linearGradient>
        <linearGradient id={`${id}mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paint.sky[3]} stopOpacity="0" />
          <stop offset="0.6" stopColor={paint.sky[3]} stopOpacity="0.42" />
          <stop offset="1" stopColor={paint.sky[3]} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}petal`} cx="0.5" cy="0.9" r="0.95">
          <stop offset="0" stopColor={paint.flower[1]} />
          <stop offset="0.75" stopColor={paint.flower[0]} />
        </radialGradient>
      </defs>
      <rect width="1512" height="945" fill={`url(#${id}sky)`} />
      <g className={rise} style={from(90, 80)}>
        <circle cx={x} cy={y} r="330" fill={`url(#${id}glow)`} />
        <circle cx={x} cy={y} r="42" fill={paint.sun} />
      </g>
      {RANGES.map((range, n) => (
        <React.Fragment key={range}>
          <path d={range} fill={paint.hills[n]} className={rise} style={from(50 + n * 26, n * 70)} />
          <rect x="-40" y={560 + n * 34} width="1592" height="110" fill={`url(#${id}mist)`} opacity={0.8 - n * 0.2} className="animate-[orchid-mist_16s_ease-in-out_infinite_alternate]" style={{ animationDelay: `${-n * 5}s` }} />
        </React.Fragment>
      ))}
      <rect y="690" width="1512" height="255" fill={`url(#${id}water)`} />
      <g fill={paint.sun}>
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <ellipse key={n} cx={x + ((n * 37) % 30) - 15} cy={699 + n * 15 + n * n * 1.6} rx={66 - n * 5 + ((n * 23) % 26)} ry={1.4 + n * 0.35} opacity={0.75 - n * 0.08} />
        ))}
      </g>
      {NEAR.map((bank, n) => (
        <path key={bank} d={bank} fill={paint.hills[3]} className={rise} style={from(70, 260 + n * 60)} />
      ))}
      <path d="M0 846c150-34 292-20 430 14 170 42 330 34 498 8 206-32 390-40 584 2v75H0Z" fill={paint.hills[4]} className={rise} style={from(90, 360)} />
      <g className={rise} style={from(220, 420)}>
        <g transform="translate(-70 0)">
        <g className="origin-[1130px_945px] animate-[orchid-sway_7s_ease-in-out_infinite_alternate]">
          <g fill={paint.stem}>
            <path d="M1128 960c-60-70-170-104-262-88 66 52 164 92 262 88Z" />
            <path d="M1126 960c34-88 126-150 226-146-34 78-126 138-226 146Z" />
            <path d="M1122 960c-8-60-58-122-116-146 4 62 52 124 116 146Z" />
          </g>
          <path d="M1128 960C1136 800 1130 640 1050 560 984 494 870 484 762 560" fill="none" stroke={paint.stem} strokeWidth="6" strokeLinecap="round" />
          {[
            [764, 560, 11],
            [738, 580, 8.5],
            [718, 600, 6.5],
          ].map(([bx, by, r]) => (
            <ellipse key={bx} cx={bx} cy={by} rx={r} ry={r * 1.35} fill={paint.flower[1]} transform={`rotate(38 ${bx} ${by})`} />
          ))}
          <path d="M764 558c-14 8-30 22-46 42" fill="none" stroke={paint.stem} strokeWidth="3" strokeLinecap="round" />
          {FLOWERS.map(([fx, fy, size, turn]) => (
            <g key={fx} transform={`translate(${fx} ${fy + 34}) rotate(${turn}) scale(${size})`}>
              <g fill={paint.flower[1]}>
                <path d="M0-4C-15-22-13-50 0-60c13 10 15 38 0 56Z" />
                <path d="M-2 0c-22-1-42 17-44 38 21 2 42-14 44-38Z" />
                <path d="M2 0c22-1 42 17 44 38-21 2-42-14-44-38Z" />
              </g>
              <g fill={`url(#${id}petal)`}>
                <path d="M-2 0c-14-28-42-42-60-28-14 14 4 42 34 40 13-1 23-6 26-12Z" />
                <path d="M2 0c14-28 42-42 60-28 14 14-4 42-34 40-13-1-23-6-26-12Z" />
              </g>
              <path d="M0-3c-9 3-13 11-9 18 3 6 4 12 9 18 5-6 6-12 9-18 4-7 0-15-9-18Z" fill={paint.throat} />
              <circle cy="3" r="4" fill={paint.sun} />
            </g>
          ))}
        </g>
        </g>
      </g>
    </svg>
  )
}

/* The mail: what it says and where it belongs. */

type Book = { me: string; byEmail: Map<string, MailPerson> }
const nameOf = (book: Book, email: string) => book.byEmail.get(email)?.name ?? email.split("@")[0]
const firstName = (book: Book, email: string) => (email === book.me ? "Me" : nameOf(book, email).split(" ")[0])
const senderName = (book: Book, email: string) => (email === book.me ? "Me" : nameOf(book, email))
const together = (names: string[]) => (names.length < 3 ? names.join(" and ") : `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`)
const lastOf = (thread: MailThread) => thread.messages[thread.messages.length - 1]
const received = (thread: MailThread, me: string) => thread.messages.some((message) => message.from !== me)
const faceOf = (email: string) => FACES[Array.from(email).reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % FACES.length]
const isEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
const isLink = (href: string) => /^(https?:|mailto:|tel:|\/|#)/i.test(href)
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim()
const under = (words: string, more: string) => [words.trimEnd(), more].filter(Boolean).join("\n\n")
/** Two drafts in one: who the first goes to, with the words and the files of both. */
function joined(draft: MailDraft, more: MailDraft | null): MailDraft {
  if (!more) return draft
  const files = [...(draft.files ?? NONE), ...(more.files ?? NONE)]
  return { ...draft, body: under(draft.body, more.body), files: files.length ? files.filter((file, n) => files.findIndex((other) => other.id === file.id) === n) : undefined }
}
/** How a draft opens again. */
const modeOf = (thread: MailThread, draft: MailDraft): Writing["mode"] => (!thread.messages.length ? "new" : draft.forward ? "forward" : "reply-all")
const emptyDraft = (draft: MailDraft) => !draft.to.length && !draft.subject.trim() && !draft.body.trim() && !draft.files?.length

const awayAt = (thread: MailThread, now: number) =>
  !thread.snoozedUntil ? false : thread.snoozedUntil === "someday" || Date.parse(thread.snoozedUntil) > now

/** Whether a conversation is shown in a place. */
function isIn(thread: MailThread, place: MailPlace, me: string, now: number) {
  const folder = thread.folder ?? "inbox"
  if (place === "spam" || place === "trash") return folder === place
  if (folder === "spam" || folder === "trash") return false
  if (place.startsWith("label:")) return !!thread.labels?.includes(place.slice(6))
  if (place === "drafts") return !!thread.draft && !thread.draft.sendAt
  if (place === "scheduled") return !!thread.draft?.sendAt
  if (place === "all") return true
  if (!thread.messages.length) return false
  if (place === "inbox") return folder === "inbox" && !thread.muted && !awayAt(thread, now)
  if (place === "starred") return !!thread.starred
  if (place === "sent") return thread.messages.some((message) => message.from === me)
  if (place === "done") return folder === "done" && !awayAt(thread, now) && received(thread, me)
  if (place === "reminders") return awayAt(thread, now)
  return !!thread.muted
}

/** The time a conversation is sorted and dated by, which differs per place. */
function timeOf(thread: MailThread, place: MailPlace, me: string, now: number) {
  if (place === "scheduled" && thread.draft?.sendAt) return Date.parse(thread.draft.sendAt)
  if (place === "reminders") return thread.snoozedUntil === "someday" ? Infinity : Date.parse(thread.snoozedUntil ?? "")
  if (place === "drafts" && thread.draft?.savedAt) return Date.parse(thread.draft.savedAt)
  const from = place === "sent" ? thread.messages.filter((message) => message.from === me) : thread.messages
  const last = Date.parse(from[from.length - 1]?.date ?? thread.draft?.savedAt ?? "") || 0
  /* A reminder brings it back to the top. */
  const back = thread.snoozedUntil && !awayAt(thread, now) ? Date.parse(thread.snoozedUntil) : 0
  return Math.max(last, back)
}

/** What a search asks for: words, "a phrase", -without, and from:, to:, has: and the like. */
function readSearch(text: string, book: Book, now: number, zone: string) {
  const parts = text.toLowerCase().match(/-?(?:[a-z_]+:)?(?:"[^"]*"?|\S+)/g) ?? []
  const words: string[] = []
  let anywhere = false
  const tests = parts.map((part) => {
    const not = part.startsWith("-") && part.length > 1
    const [, key, raw] = /^(?:(from|to|subject|has|in|is|before|after|older_than|newer_than):)?(.*)$/.exec(not ? part.slice(1) : part) ?? []
    const value = (raw ?? "").replace(/"/g, "")
    const who = (emails: string[]) => emails.some((email) => `${email} ${senderName(book, email)} ${nameOf(book, email)}`.toLowerCase().includes(value))
    const day = /^\d{4}-\d{1,2}-\d{1,2}$/.test(value) ? value.split("-").map(Number) : null
    const edge = day ? fromWall(Date.UTC(day[0], day[1] - 1, day[2]), zone) : NaN
    const age = /^(\d+)([dwmy])$/.exec(value)
    const span = age ? Number(age[1]) * { d: 1, w: 7, m: 30, y: 365 }[age[2] as "d"] * DAY : NaN
    if (key === "in") anywhere = true
    if (!key && !not && value) words.push(value)
    const test = (thread: MailThread) => {
      if (!value) return true
      const last = Date.parse(lastOf(thread)?.date ?? thread.draft?.savedAt ?? "")
      if (key === "from") return who(thread.messages.map((message) => message.from))
      if (key === "to") return who(thread.messages.flatMap((message) => [...message.to, ...(message.cc ?? [])]).concat(thread.draft?.to ?? []))
      if (key === "subject") return thread.subject.toLowerCase().includes(value)
      if (key === "has") return "attachment".startsWith(value) || "file".startsWith(value) ? thread.messages.some((message) => message.files?.length) : false
      if (key === "in") return FOLDERS.some((folder) => folder.id === value) ? isIn(thread, value as Folder, book.me, now) : false
      if (key === "is") return value === "unread" ? !!thread.unread : value === "read" ? !thread.unread : value === "starred" ? !!thread.starred : value === "muted" && !!thread.muted
      if (key === "before") return Number.isNaN(edge) || last < edge
      if (key === "after") return Number.isNaN(edge) || last >= edge
      if (key === "older_than") return Number.isNaN(span) || last < now - span
      if (key === "newer_than") return Number.isNaN(span) || last >= now - span
      return textOf(thread, book).includes(value)
    }
    return (thread: MailThread) => test(thread) !== not
  })
  return { words, test: (thread: MailThread) => (anywhere || !["spam", "trash"].includes(thread.folder ?? "")) && tests.every((ok) => ok(thread)) }
}
const texts = new WeakMap<MailThread, string>()
function textOf(thread: MailThread, book: Book) {
  const known = texts.get(thread)
  if (known) return known
  const text = [
    thread.subject,
    thread.draft?.body,
    ...thread.messages.flatMap((message) => [message.body, message.from, nameOf(book, message.from), ...message.to.map((email) => nameOf(book, email)), ...(message.files ?? []).map((file) => file.name)]),
  ]
    .join("\n")
    .toLowerCase()
  texts.set(thread, text)
  return text
}

/*
 * Time. A "wall" time is what the clock on the wall shows in the reader's
 * zone, kept as if it were UTC. That way a day is always 24 hours of numbers
 * and the server and the browser write the same thing.
 */

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
const clocks = new Map<string, Intl.DateTimeFormat>()
function offsetAt(at: number, zone: string) {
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
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

function clockText(wall: number) {
  const date = new Date(wall)
  const hour = date.getUTCHours()
  return `${hour % 12 || 12}:${String(date.getUTCMinutes()).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`
}
/** "3:12 PM" today, then "Dec 7", then "8/4/2025". */
function shortDate(wall: number, now: number) {
  if (!Number.isFinite(wall)) return "No date"
  const date = new Date(wall)
  if (dayOf(wall) === dayOf(now)) return clockText(wall)
  if (date.getUTCFullYear() === new Date(now).getUTCFullYear()) return `${capital(MONTHS[date.getUTCMonth()].slice(0, 3))} ${date.getUTCDate()}`
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}/${date.getUTCFullYear()}`
}
/** A time ahead: "Sat, 8:00 AM" this week, "Jan 5, 8:00 AM" after it. */
function aheadText(wall: number | "someday", now: number) {
  if (wall === "someday") return "No date"
  const days = dayOf(wall) - dayOf(now)
  const date = new Date(wall)
  if (!days) return clockText(wall)
  const day = days < 7 && days > 0 ? capital(WEEKDAYS[date.getUTCDay()].slice(0, 3)) : `${capital(MONTHS[date.getUTCMonth()].slice(0, 3))} ${date.getUTCDate()}`
  return `${day}, ${clockText(wall)}`
}
function fullDate(wall: number) {
  const date = new Date(wall)
  return `${capital(WEEKDAYS[date.getUTCDay()].slice(0, 3))}, ${capital(MONTHS[date.getUTCMonth()].slice(0, 3))} ${date.getUTCDate()}, ${date.getUTCFullYear()} at ${clockText(wall)}`
}
function agoText(at: number, now: number) {
  const minutes = Math.round((now - at) / MINUTE)
  if (minutes < 2) return "just now"
  if (minutes < 60) return `${minutes} mins ago`
  if (minutes < 120) return "an hour ago"
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)} hours ago`
  const days = Math.floor(minutes / 60 / 24)
  return days < 2 ? "yesterday" : `${days} days ago`
}
/** The heading a conversation comes under. */
function groupOf(wall: number, now: number, ahead: boolean) {
  if (!Number.isFinite(wall)) return "No date"
  const days = dayOf(now) - dayOf(wall)
  if (!days) return "Today"
  if (ahead) return days === -1 ? "Tomorrow" : days > -8 ? "Next 7 days" : "Later"
  const date = new Date(wall)
  const today = new Date(now)
  if (days === 1) return "Yesterday"
  if (days < 8) return "Last 7 days"
  if (date.getUTCFullYear() !== today.getUTCFullYear()) return `${capital(MONTHS[date.getUTCMonth()])} ${date.getUTCFullYear()}`
  return date.getUTCMonth() === today.getUTCMonth() ? "Earlier this month" : capital(MONTHS[date.getUTCMonth()])
}

type When = { title: string; at: number | "someday" }
const HOURS: Record<string, number> = { morning: 8, noon: 12, midday: 12, lunch: 12, afternoon: 13, evening: 18, tonight: 19, night: 19 }
const NUMBERS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, couple: 2, few: 3 }
const UNITS: [RegExp, "minute" | "hour" | "day" | "week" | "month" | "year"][] = [
  [/^(m|mins?|minutes?)$/, "minute"],
  [/^(h|hrs?|hours?)$/, "hour"],
  [/^(d|days?)$/, "day"],
  [/^(w|wks?|weeks?)$/, "week"],
  [/^(mo|months?)$/, "month"],
  [/^(y|yrs?|years?)$/, "year"],
]
/** The entry of a list a typed word is the start of. Three letters are enough. */
const startOf = (list: string[], word: string) => (word.length > 2 ? list.findIndex((entry) => entry.startsWith(word)) : -1)

/**
 * Reads a time from words: "tomorrow", "sat 9am", "in 3 days", "2h", "next
 * week", "jan 5 at noon", "8/7", "end of month", "no date". Nothing when it is
 * not a time, or one that is over.
 */
function readWhen(text: string, now: number): When[] {
  const said = text.toLowerCase().replace(/[,@]/g, " ").replace(/end of (the )?(day|week|month)/g, (_, _the, unit) => `eo${unit[0]}`)
  const words = said.replace(/(\d)(am|pm|[a-z]+)/g, (_, digit, rest) => (/^(st|nd|rd|th)$/.test(rest) ? digit : `${digit} ${rest}`)).split(/\s+/).filter((word) => word && !/^(on|the|of|this|in|and)$/.test(word))
  if (!words.length) return []
  const today = dayOf(now)
  const date = new Date(now)
  const weekday = date.getUTCDay()
  let day: number | null = null
  let hour: number | null = null
  let exact: number | null = null
  let someday = false
  let dated = false
  for (let n = 0; n < words.length; n += 1) {
    const word = words[n]
    const next = words[n + 1] ?? ""
    const time = /^(\d{1,2})(?::(\d{2}))?$/.exec(word)
    const count = NUMBERS[word] ?? (time && !time[2] ? Number(word) : null)
    const unit = UNITS.find(([test]) => test.test(next))?.[1]
    const month = startOf(MONTHS, word)
    const weekdayAt = startOf(WEEKDAYS, word)
    const slash = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(word)
    const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(word)
    const setDate = (year: number | null, monthAt: number, dayAt: number) => {
      if (monthAt < 0 || monthAt > 11 || dayAt < 1 || dayAt > 31) return false
      const at = Date.UTC(year ?? date.getUTCFullYear(), monthAt, dayAt) / DAY
      day = year === null && at < today ? Date.UTC(date.getUTCFullYear() + 1, monthAt, dayAt) / DAY : at
      dated = true
      return true
    }
    if (word === "at") continue
    if (time && /^(am?|pm?)$/.test(next)) {
      const twelve = Number(time[1])
      if (twelve < 1 || twelve > 12) return []
      hour = (twelve % 12) + (next.startsWith("p") ? 12 : 0) + Number(time[2] ?? 0) / 60
      n += 1
    } else if (count !== null && unit) {
      if (unit === "minute") exact = now + count * MINUTE
      else if (unit === "hour") exact = now + count * HOUR
      else if (unit === "month" || unit === "year") day = Date.UTC(date.getUTCFullYear() + (unit === "year" ? count : 0), date.getUTCMonth() + (unit === "month" ? count : 0), date.getUTCDate()) / DAY
      else day = today + count * (unit === "week" ? 7 : 1)
      n += 1
    } else if (time && startOf(MONTHS, next) >= 0) {
      if (!setDate(null, startOf(MONTHS, next), Number(word))) return []
      n += 1
    } else if (time && (time[2] || day !== null || words[n - 1] === "at")) {
      const value = Number(time[1])
      if (value > 23) return []
      const late: boolean = value > 0 && value < 12 && ((hour !== null && hour > 11) || (!time[2] && value < 7))
      hour = value + (late ? 12 : 0) + Number(time[2] ?? 0) / 60
    } else if (iso) {
      if (!setDate(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))) return []
    } else if (slash) {
      const year = slash[3] ? Number(slash[3].length === 2 ? `20${slash[3]}` : slash[3]) : null
      if (!setDate(year, Number(slash[1]) - 1, Number(slash[2]))) return []
    } else if (word === "next" && /^(week|month|year)$/.test(next)) {
      if (next === "week") day = today + ((8 - weekday) % 7 || 7)
      else day = Date.UTC(date.getUTCFullYear() + (next === "year" ? 1 : 0), next === "year" ? 0 : date.getUTCMonth() + 1, 1) / DAY
      n += 1
    } else if (word === "next" && startOf(WEEKDAYS, next) >= 0) {
      const monday = today + ((8 - weekday) % 7 || 7)
      day = monday + ((startOf(WEEKDAYS, next) + 6) % 7)
      n += 1
    } else if (word === "next" && !next) {
      return []
    } else if (/^some(d(ay?)?)?$/.test(word) || word === "later") {
      someday = true
    } else if (word === "no" && next && "date".startsWith(next)) {
      someday = true
      n += 1
    } else if (/^tom(o(r(r(ow?)?)?)?)?$/.test(word) || word === "tmr" || word === "tmrw") {
      day = today + 1
    } else if (word === "today" || word === "eod") {
      day = today
      if (word === "eod") hour = 17
    } else if (word === "eow") {
      day = today + ((5 - weekday + 7) % 7)
      hour = 17
    } else if (word === "eom") {
      day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0) / DAY
      hour = 17
    } else if (/^week(e(nd?)?)?$/.test(word)) {
      day = today + ((6 - weekday + 7) % 7 || 7)
    } else if (month >= 0 && /^\d{1,2}$/.test(next)) {
      if (!setDate(null, month, Number(next))) return []
      n += 1
    } else if (month >= 0) {
      if (!setDate(null, month, 1)) return []
    } else if (weekdayAt >= 0) {
      day = today + ((weekdayAt - weekday + 7) % 7 || 7)
    } else {
      const part = startOf(Object.keys(HOURS), word)
      if (part < 0) return []
      hour = Object.values(HOURS)[part]
      if (word.startsWith("ton")) day = today
    }
  }
  const title = capital(oneLine(text))
  if (someday) return [{ title: "No date", at: "someday" }]
  if (exact !== null) return [{ title, at: Math.ceil(exact / MINUTE) * MINUTE }]
  if (day === null && hour === null) return []
  const at = (dayAt: number, hourAt: number) => dayAt * DAY + Math.round(hourAt * 60) * MINUTE
  if (day === null) {
    const first = at(today, hour ?? 8)
    return [{ title, at: first > now ? first : first + DAY }]
  }
  if (hour !== null) {
    const only = at(day, hour)
    return only > now ? [{ title, at: only }] : []
  }
  if (day === today) return [{ title: "Later today", at: Math.ceil((now + 3 * HOUR) / HOUR) * HOUR }]
  const name = dated || day - today > 6 ? shortDate(at(day, 8), now) : capital(day - today === 1 ? "tomorrow" : WEEKDAYS[new Date(day * DAY).getUTCDay()])
  return [
    { title, at: at(day, 8) },
    { title: `${name} afternoon`, at: at(day, 13) },
    { title: `${name} evening`, at: at(day, 18) },
  ].filter((when) => when.at > now) as When[]
}
/** What is offered before anything is typed. */
const someTimes = (now: number, sending: boolean): When[] =>
  (sending ? ["an hour", "tomorrow morning", "tomorrow afternoon", "monday morning"] : ["tomorrow", "next week", "this weekend", "someday"]).flatMap((words) => {
    const when = readWhen(words, now)[0]
    return when ? [{ ...when, title: words === "an hour" ? "In an hour" : when.title }] : []
  })

/* The keyboard. */

const isTyping = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
/** "shift+e", "mod+enter", "#": how a key is written in the list of commands. */
function keyName(event: KeyboardEvent) {
  const key = event.key.toLowerCase()
  const shift = event.shiftKey && (key.length > 1 || /[a-z]/.test(key))
  return `${event.metaKey || event.ctrlKey ? "mod+" : ""}${shift ? "shift+" : ""}${key}`
}
const KEY_SIGNS: Record<string, string> = { arrowup: "↑", arrowdown: "↓", arrowleft: "←", arrowright: "→", enter: "Enter", escape: "Esc", shift: "⇧", backspace: "⌫" }
const keySigns = (key: string, mac: boolean) => key.split(/[+ ]/).map((part) => (part === "mod" ? (mac ? "⌘" : "Ctrl") : (KEY_SIGNS[part] ?? part.toUpperCase())))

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
