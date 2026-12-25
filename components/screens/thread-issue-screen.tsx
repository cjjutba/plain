"use client"

import * as React from "react"

import { attempt, followLink, formatDate, initials, newId } from "@/lib/block-utils"
import { addItem, emptied, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BellIcon } from "@/components/icons/bell"
import { BellOffIcon } from "@/components/icons/bell-off"
import { BoldIcon } from "@/components/icons/bold"
import { BookOpenIcon } from "@/components/icons/book-open"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleXIcon } from "@/components/icons/circle-x"
import { ClockIcon } from "@/components/icons/clock"
import { CodeIcon } from "@/components/icons/code"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { FilterIcon } from "@/components/icons/filter"
import { GitBranchIcon } from "@/components/icons/git-branch"
import { GitCommitIcon } from "@/components/icons/git-commit"
import { GitMergeIcon } from "@/components/icons/git-merge"
import { GitPullRequestIcon } from "@/components/icons/git-pull-request"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { InfoIcon } from "@/components/icons/info"
import { ItalicIcon } from "@/components/icons/italic"
import { KeyIcon } from "@/components/icons/key"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { ListOrderedIcon } from "@/components/icons/list-ordered"
import { LockIcon } from "@/components/icons/lock"
import { MenuIcon } from "@/components/icons/menu"
import { MessageIcon } from "@/components/icons/message"
import { MoreIcon } from "@/components/icons/more"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { PencilIcon } from "@/components/icons/pencil"
import { PinIcon } from "@/components/icons/pin"
import { PlusIcon } from "@/components/icons/plus"
import { QuoteIcon } from "@/components/icons/quote"
import { ReplyIcon } from "@/components/icons/reply"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SmileIcon } from "@/components/icons/smile"
import { SparklesIcon } from "@/components/icons/sparkles"
import { TableIcon } from "@/components/icons/table"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { TypeIcon } from "@/components/icons/type"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * An issue of a code project, the way the people who look after it work on it:
 * the text at the top, comments and small events on one line down the page, and
 * a column of settings beside it. Around it are the list of issues with a
 * query people can type, and the page that makes a new one.
 *
 * The page scrolls with the window. The text is markdown. The small renderer
 * near the end of this file draws it as React elements, never as HTML.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, light and dark. Change the colours here.
 * --head is the bar at the top, --tab the line under its open tab, --go the
 * green of open things and main buttons, --done purple, --stop grey, --own and
 * --own-line the box of the person who is signed in, --syn-* the code colours.
 */
const look = [
  "[font-family:-apple-system,BlinkMacSystemFont,'Segoe_UI','Noto_Sans',Helvetica,Arial,sans-serif]",
  /* This look draws its icons to the edge of their 16px box. The line stays 1.5px. */
  "[&_svg[data-slot=icon]]:[transform:scale(1.12)] [&_svg[data-slot=icon]]:[stroke-width:0.91]",
  "[--mono:ui-monospace,SFMono-Regular,'SF_Mono',Menlo,Consolas,'Liberation_Mono',monospace]",
  "[--page:#ffffff] [--canvas:#f6f8fa] [--surface:#ffffff] [--popover:#ffffff] [--field:#ffffff] [--fill:#818b981f] [--hover:#818b981a] [--press:#818b9833] [--raised:#ffffff] [--head:#f6f8fa]",
  "[--line:#d1d9e0] [--line-soft:#d1d9e0b3] [--line-strong:#d1d9e0] [--line-field:#818b98] [--radius:10px] [--card-radius:18px] [--edge:#818b98] [--switch-off:#818b98]",
  "[--ink:#1f2328] [--ink-2:#59636e] [--ink-3:#59636e] [--danger:#cf222e] [--danger-ink:#d1242f] [--danger-fill:#cf222e]",
  "[--brand:#0969da] [--brand-ink:#ffffff] [--focus:#0969da] [--link:#0969da] [--own:#ddf4ff] [--own-line:#54aeff66]",
  "[--button:#f6f8fa] [--button-hover:#eff2f5] [--button-press:#e6eaef] [--button-ink:#25292e]",
  "[--go:#1f883d] [--go-hover:#1c8139] [--go-press:#197935] [--go-off:#95d8a6] [--go-line:#1f232826] [--go-ink:#1a7f37] [--go-key:#002d1133]",
  "[--done:#8250df] [--done-ink:#8250df] [--stop:#59636e] [--warn:#fff8c5] [--warn-ink:#9a6700] [--tab:#fd8c73] [--face-line:#1f232826] [--tip:#25292e]",
  "[--syn-word:#cf222e] [--syn-text:#0a3069] [--syn-number:#0550ae] [--syn-name:#6639ba] [--syn-note:#59636e] [--syn-add:#dafbe1] [--syn-cut:#ffebe9]",
  "[--elev-card:none] [--elev-raised:none] [--elev-pop:0_0_0_1px_#d1d9e080,0_6px_12px_-3px_#25292e0a,0_6px_18px_0_#25292e1f] [--overlay:#c8d1da66]",
  "dark:[--page:#0d1117] dark:[--canvas:#151b23] dark:[--surface:#010409] dark:[--popover:#010409] dark:[--field:#0d1117] dark:[--fill:#656c7633] dark:[--hover:#656c7633] dark:[--press:#656c7666] dark:[--raised:#010409] dark:[--head:#010409]",
  "dark:[--line:#3d444d] dark:[--line-soft:#3d444db3] dark:[--line-strong:#3d444d] dark:[--line-field:#656c76] dark:[--edge:#656c76] dark:[--switch-off:#656c76]",
  "dark:[--ink:#f0f6fc] dark:[--ink-2:#9198a1] dark:[--ink-3:#9198a1] dark:[--danger:#da3633] dark:[--danger-ink:#fa5e55] dark:[--danger-fill:#da3633]",
  "dark:[--brand:#1f6feb] dark:[--brand-ink:#ffffff] dark:[--focus:#1f6feb] dark:[--link:#4493f8] dark:[--own:#388bfd1a] dark:[--own-line:#388bfd66]",
  "dark:[--button:#212830] dark:[--button-hover:#262c36] dark:[--button-press:#2a313c] dark:[--button-ink:#f0f6fc]",
  "dark:[--go:#238636] dark:[--go-hover:#29903b] dark:[--go-press:#2e9a40] dark:[--go-off:#105823] dark:[--go-line:#ffffff26] dark:[--go-ink:#3fb950] dark:[--go-key:#04260f66]",
  "dark:[--done:#8957e5] dark:[--done-ink:#ab7df8] dark:[--stop:#656c76] dark:[--warn:#bb800926] dark:[--warn-ink:#d29922] dark:[--tab:#f78166] dark:[--face-line:#ffffff26] dark:[--tip:#3d444d]",
  "dark:[--syn-word:#ff7b72] dark:[--syn-text:#a5d6ff] dark:[--syn-number:#79c0ff] dark:[--syn-name:#d2a8ff] dark:[--syn-note:#9198a1] dark:[--syn-add:#2ea04326] dark:[--syn-cut:#f8514926]",
  "dark:[--elev-pop:0_0_0_1px_#3d444d,0_6px_12px_-3px_#01040966,0_6px_18px_0_#01040966] dark:[--overlay:#21283066]",
].join(" ")

/* A menu or a panel drops 8px while it fades in, and is gone at once when it closes. */
const drop =
  "data-[state=open]:zoom-in-100 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:duration-200 data-[state=open]:ease-[cubic-bezier(0.33,1,0.68,1)] data-[state=closed]:animate-none! motion-reduce:[--tw-enter-translate-y:0]!"
const pop = cn(look, "rounded-[12px] border-0 bg-surface p-0 text-[14px] leading-5 text-ink shadow-(--elev-pop)", drop)
const menu = cn(pop, "min-w-[192px] max-w-[320px] p-2")
const menuItem =
  "h-auto min-h-8 rounded-[6px] px-2 py-1.5 text-[14px] leading-5 max-sm:min-h-11 [&_svg]:text-ink-2 data-[variant=destructive]:focus:bg-danger/10 dark:data-[variant=destructive]:focus:bg-danger/20"
const menuLine = "-mx-2 my-2 bg-line-soft"
const dialog = cn(
  look,
  "gap-0 rounded-[12px] border-0 bg-surface p-0 text-[14px] leading-[21px] text-ink shadow-(--elev-pop) data-[state=open]:zoom-in-50 data-[state=open]:slide-in-from-bottom-0 data-[state=open]:duration-200 data-[state=open]:ease-[cubic-bezier(0.33,1,0.68,1)] data-[state=closed]:animate-none!"
)
/* On a phone the finger gets 40px, the picture stays as it is. */
const tap = "relative max-sm:after:absolute max-sm:after:inset-x-0 max-sm:after:-inset-y-1 max-sm:after:content-['']"
const tapSmall = "relative max-sm:after:absolute max-sm:after:-inset-1.5 max-sm:after:content-['']"
const link = "text-(--link) underline underline-offset-[2.8px] focus-ring rounded-[3px]"
const quiet = "text-inherit underline decoration-ink-2/60 underline-offset-[2.8px] hover:text-(--link) hover:decoration-current focus-ring rounded-[3px]"

/** The eight answers people can give with one press. */
const REACTIONS = [
  ["up", "👍", "thumbs up"],
  ["down", "👎", "thumbs down"],
  ["laugh", "😄", "a laugh"],
  ["hooray", "🎉", "a cheer"],
  ["confused", "😕", "a confused face"],
  ["heart", "❤️", "a heart"],
  ["rocket", "🚀", "a rocket"],
  ["eyes", "👀", "eyes"],
] as const

/** What turns up after a colon in the editor. */
const EMOJI: Record<string, string> = {
  "+1": "👍",
  "-1": "👎",
  smile: "😄",
  tada: "🎉",
  confused: "😕",
  heart: "❤️",
  rocket: "🚀",
  eyes: "👀",
  bug: "🐛",
  fire: "🔥",
  warning: "⚠️",
  white_check_mark: "✅",
  x: "❌",
  thinking: "🤔",
  wave: "👋",
  pray: "🙏",
  sparkles: "✨",
  coffee: "☕",
  package: "📦",
  printer: "🖨️",
  hourglass: "⌛",
  bulb: "💡",
  memo: "📝",
  link: "🔗",
}

/* The types */

export type ThreadIssueView = "issue" | "list" | "new"
export type ThreadIssuePanel = "labels" | "assignees" | "close" | "edit" | "preview" | "sub-issue" | "search" | "keys" | "selected"
export type ThreadReaction = (typeof REACTIONS)[number][0]
/** Who gave which answer, as ids of people. */
export type ThreadReactions = Partial<Record<ThreadReaction, string[]>>
export type ThreadCloseReason = "completed" | "not-planned" | "duplicate"

export type ThreadPerson = {
  id: string
  /** The short name, without the @. */
  login: string
  name: string
  /** Behind the initials. */
  color?: string
  /** A picture or a drawing. Without it the initials show. */
  avatar?: React.ReactNode
  /** Shown on their comments, such as Maintainer. */
  role?: string
}

export type ThreadLabel = { id: string; name: string; /** Six digits, such as #d73a4a. */ color: string; description?: string }
export type ThreadMilestone = { id: string; title: string; /** A day, yyyy-mm-dd. */ due?: string; /** 0 to 100. */ progress?: number }
export type ThreadType = { id: string; name: string; color: string; description?: string }
export type ThreadProject = { id: string; title: string; statuses?: { id: string; name: string; color: string }[] }
export type ThreadPull = { id: string; number: number; title: string; state: "open" | "draft" | "merged" | "closed" }

export type ThreadComment = {
  kind: "comment"
  id: string
  author: string
  body: string
  /** An ISO time, such as 2026-12-01T09:30:00Z. */
  at: string
  editedBy?: string
  editedAt?: string
  reactions?: ThreadReactions
  /** Why it is folded away, such as outdated. */
  hidden?: string | null
}

export type ThreadEventKind =
  | "labels"
  | "assignees"
  | "milestone"
  | "title"
  | "type"
  | "closed"
  | "reopened"
  | "locked"
  | "unlocked"
  | "pinned"
  | "unpinned"
  | "sub-issues"
  | "parent"
  | "blocked"
  | "project"
  | "status"
  | "pulls"
  | "branch"
  | "commit"
  | "mentioned"
  | "deleted-comment"

export type ThreadEvent = {
  kind: "event"
  id: string
  what: ThreadEventKind
  /** The id of the person who did it. */
  by: string
  at: string
  /** Ids of labels, people, milestones, issues, projects or pull requests, whichever it is about. */
  added?: string[]
  removed?: string[]
  /** The old and the new title or status, a branch, the message of a commit. */
  from?: string
  to?: string
  /** Why it was closed or locked. */
  reason?: string
}

export type ThreadIssue = {
  id: string
  number: number
  title: string
  /** Markdown. */
  body: string
  state: "open" | "closed"
  reason?: ThreadCloseReason | null
  /** The id of the issue it repeats. */
  duplicateOf?: string | null
  author: string
  at: string
  editedBy?: string
  editedAt?: string
  updatedAt?: string
  assignees?: string[]
  labels?: string[]
  type?: string | null
  milestone?: string | null
  projects?: { id: string; status?: string }[]
  /** Ids of issues, in the order they show. */
  subIssues?: string[]
  blockedBy?: string[]
  pulls?: string[]
  branch?: string
  locked?: boolean
  pinned?: boolean
  /** Which news the person signed in gets. */
  news?: "all" | "state" | "none"
  reactions?: ThreadReactions
  timeline?: (ThreadComment | ThreadEvent)[]
}

export type ThreadLink = { label: string; href: string; icon?: React.ReactNode; count?: number }
export type ThreadReply = { id: string; name: string; body: string }

/** What an issue can be changed in. */
export type ThreadIssueChanges = Partial<Omit<ThreadIssue, "id" | "number" | "author" | "at" | "timeline">>

export type ThreadIssueScreenProps = {
  /** Your list, when your app keeps it. */
  items?: ThreadIssue[]
  /** The list to start with, when the screen keeps it. */
  issues?: ThreadIssue[]
  onChange?: (issues: ThreadIssue[]) => void
  me?: ThreadPerson
  people?: ThreadPerson[]
  labels?: ThreadLabel[]
  milestones?: ThreadMilestone[]
  types?: ThreadType[]
  projects?: ThreadProject[]
  pulls?: ThreadPull[]
  savedReplies?: ThreadReply[]
  /** Fills in the text of a new issue. */
  template?: string
  owner?: string
  repo?: string
  /** Draws a lock before the name. */
  private?: boolean
  /** The other projects, behind the arrow beside the name. */
  repos?: ThreadLink[]
  /** The tabs under the name. The one with href "issues" is this screen. */
  tabs?: ThreadLink[]
  /** The square buttons at the top. */
  shortcuts?: ThreadLink[]
  /** The menu behind the first button. */
  links?: ThreadLink[]
  /** The menu behind the picture of the person signed in. */
  accountLinks?: ThreadLink[]
  appName?: string
  logo?: React.ReactNode
  homeHref?: string
  loading?: boolean
  /** Why the issues did not load. */
  error?: string
  onRetry?: () => void
  defaultView?: ThreadIssueView
  /** The id of the issue to open. */
  defaultIssue?: string
  defaultQuery?: string
  /** A comment that was typed and not sent, for the issue that opens first. */
  defaultDraft?: string
  /** Opens one of the panels at the start. */
  defaultPanel?: ThreadIssuePanel
  /** The time it is, as an ISO time. Without it the clock of the device is used once the page is there. */
  now?: string
  /** The address of an issue, for links and Copy link. */
  issueHref?: (number: number) => string
  onNavigate?: (href: string) => void
  /** Called when the screen shows another page, to keep the address in step. */
  onViewChange?: (view: ThreadIssueView, issue?: string) => void
  onCreateIssue?: (issue: ThreadIssue) => Created<ThreadIssue>
  onUpdateIssue?: (id: string, changes: ThreadIssueChanges, events: ThreadEvent[]) => Answer
  onDeleteIssue?: (id: string) => Answer
  onCreateComment?: (issue: string, comment: ThreadComment) => Answer
  onUpdateComment?: (issue: string, comment: string, changes: Partial<ThreadComment>) => Answer
  onDeleteComment?: (issue: string, comment: string) => Answer
  /** comment is null for the text at the top. */
  onReact?: (issue: string, comment: string | null, reaction: ThreadReaction, on: boolean) => Answer
  /** Saves a file and answers its address. Without it no files can be added. */
  onUpload?: (file: File) => Promise<string>
  className?: string
}

/* The screen */

type Draft = Pick<ThreadIssue, "title" | "body"> & ThreadIssueChanges
type Place = { view: ThreadIssueView; issue?: string; draft?: Partial<Draft> }

type Actions = {
  /** Changes an issue, and writes what changed on its line. Answers whether it was saved. */
  update: (id: string, changes: ThreadIssueChanges, more?: ThreadEvent[]) => Promise<boolean>
  create: (draft: Draft, parent?: string) => Promise<{ id: string } | { error: string }>
  remove: (id: string) => Promise<boolean>
  comment: (issue: string, body: string) => Promise<boolean>
  editComment: (issue: string, comment: string, changes: Partial<ThreadComment>) => Promise<boolean>
  dropComment: (issue: string, comment: string) => Promise<boolean>
  react: (issue: string, comment: string | null, reaction: ThreadReaction) => void
  setParent: (id: string, parent: string | null) => void
  open: (id: string, comment?: string) => void
  go: (view: ThreadIssueView, more?: { draft?: Partial<Draft>; query?: string }) => void
  leave: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void
  copy: (text: string, what: string) => void
  say: (text: string) => void
}

type Desk = {
  me?: ThreadPerson
  people: ThreadPerson[]
  labels: ThreadLabel[]
  milestones: ThreadMilestone[]
  types: ThreadType[]
  projects: ThreadProject[]
  pulls: ThreadPull[]
  replies: ThreadReply[]
  issues: ThreadIssue[]
  person: (id: string) => ThreadPerson
  issue: (id: string) => ThreadIssue | undefined
  numbered: (number: number) => ThreadIssue | ThreadPull | undefined
  parentOf: (id: string) => ThreadIssue | undefined
  href: (number: number) => string
  repo: string
  clock: number | null
  panel?: ThreadIssuePanel
  onUpload?: (file: File) => Promise<string>
  can: { edit: boolean; create: boolean; remove: boolean; comment: boolean; editComment: boolean; dropComment: boolean; react: boolean }
  /** What was typed and not sent, by issue. */
  drafts: Map<string, string>
  act: Actions
}

const DeskContext = React.createContext<Desk | null>(null)
const useDesk = () => React.useContext(DeskContext)!

const NONE: never[] = []
const OPEN = "state:open"

export function ThreadIssueScreen({
  items,
  issues: defaultItems = NONE,
  onChange,
  me,
  people = NONE,
  labels = NONE,
  milestones = NONE,
  types = NONE,
  projects = NONE,
  pulls = NONE,
  savedReplies = NONE,
  template = "",
  owner = "",
  repo = "Project",
  private: locked = false,
  repos = NONE,
  tabs = NONE,
  shortcuts = NONE,
  links = NONE,
  accountLinks = NONE,
  appName = "Plain",
  logo,
  homeHref = "/",
  loading = false,
  error,
  onRetry,
  defaultView = "issue",
  defaultIssue,
  defaultQuery = OPEN,
  defaultDraft,
  defaultPanel,
  now,
  issueHref,
  onNavigate,
  onViewChange,
  onCreateIssue,
  onUpdateIssue,
  onDeleteIssue,
  onCreateComment,
  onUpdateComment,
  onDeleteComment,
  onReact,
  onUpload,
  className,
}: ThreadIssueScreenProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const list = useSavedList<ThreadIssue>({ items, defaultItems, onChange })
  const issues = list.items
  const clock = useClock(now)

  const [place, setPlace] = React.useState<Place>(() => ({ view: defaultView === "new" && !onCreateIssue && !onChange ? "list" : defaultIssue || defaultView !== "issue" ? defaultView : "list", issue: defaultIssue }))
  const [query, setQuery] = React.useState(defaultQuery)
  const [aim, setAim] = React.useState<{ id: string; at: number } | null>(null)
  const [search, setSearch] = React.useState(defaultPanel === "search")
  const [keys, setKeys] = React.useState(defaultPanel === "keys")
  const [said, setSaid] = React.useState("")
  const [drafts] = React.useState(() => new Map<string, string>(defaultIssue && defaultDraft ? [[defaultIssue, defaultDraft]] : []))
  const commentIds = React.useRef(new Map<string, string>())

  const openId = place.issue && list.idNow(place.issue)
  const issue = place.view === "issue" ? issues.find((i) => i.id === openId) : undefined

  const hrefOf = useStable((number: number) => issueHref?.(number) ?? `/issues/${number}`)
  const stamp = () => now ?? new Date().toISOString()
  const write = (what: ThreadEventKind, more: Partial<ThreadEvent> = {}): ThreadEvent => ({ kind: "event", id: newId("event"), what, by: me?.id ?? "", at: stamp(), ...more })
  const say = useStable((text: string) => {
    setSaid("")
    requestAnimationFrame(() => setSaid(text))
  })
  const failed = (title: string, why: string) => {
    toast.error(title, { description: why })
    say(`${title}. ${why}`)
    return false
  }

  const update = useStable(async (id: string, changes: ThreadIssueChanges, more: ThreadEvent[] = []) => {
    const before = issues.find((i) => i.id === list.idNow(id))
    if (!before) return false
    const events = [...eventsFor(before, changes, write), ...more]
    const values = { ...changes, updatedAt: stamp() }
    const problem = await list.change({
      ids: [id],
      after: [...(changes.subIssues ?? NONE), ...(changes.blockedBy ?? NONE)].filter((other) => !before.subIssues?.includes(other) && !before.blockedBy?.includes(other)),
      apply: (all, idNow) =>
        all.map((i) => {
          if (i.id !== idNow(id)) return i
          const next = { ...i, ...values, timeline: addNew(i.timeline, events) }
          if (changes.subIssues) next.subIssues = changes.subIssues.map(idNow)
          if (changes.blockedBy) next.blockedBy = changes.blockedBy.map(idNow)
          return next
        }),
      save: onUpdateIssue && ((idNow) => onUpdateIssue(idNow(id), { ...emptied(changes), ...(changes.subIssues && { subIssues: changes.subIssues.map(idNow) }), ...(changes.blockedBy && { blockedBy: changes.blockedBy.map(idNow) }) }, events)),
    })
    if (problem && !problem.replaced) return failed(`#${before.number} was not changed`, problem.error)
    return !problem
  })

  const create = useStable(async (draft: Draft, parent?: string) => {
    const id = newId("issue")
    const number = Math.max(0, ...issues.map((i) => i.number), ...pulls.map((p) => p.number)) + 1
    const made: ThreadIssue = { state: "open", news: "all", timeline: [], ...draft, id, number, author: me?.id ?? "", at: stamp() }
    made.timeline = eventsFor({ ...made, labels: [], assignees: [], milestone: undefined, type: undefined, projects: [] }, draft, write)
    const problem = await list.change({
      ids: [id],
      apply: addItem(made),
      save: onCreateIssue && (() => onCreateIssue(made)),
      creates: true,
    })
    if (problem) return { error: problem.error }
    if (parent) {
      const above = issues.find((i) => i.id === list.idNow(parent))
      void update(parent, { subIssues: [...(above?.subIssues ?? NONE), id] })
    }
    say(`Issue ${number} was created`)
    return { id }
  })

  const remove = useStable(async (id: string) => {
    const gone = issues.find((i) => i.id === list.idNow(id))
    if (!gone) return false
    const problem = await list.change({
      ids: [id],
      apply: (all, idNow) => all.filter((i) => i.id !== idNow(id)).map((i) => (i.subIssues?.includes(idNow(id)) ? { ...i, subIssues: i.subIssues.filter((s) => s !== idNow(id)) } : i)),
      save: onDeleteIssue && ((idNow) => onDeleteIssue(idNow(id))),
    })
    if (problem) return failed(`#${gone.number} was not deleted`, problem.error)
    say(`Issue ${gone.number} was deleted`)
    return true
  })

  const cid = (id: string) => commentIds.current.get(id) ?? id
  /** Changes the comments of an issue, saves it, and says so when that fails. */
  const talk = (id: string, turn: (line: NonNullable<ThreadIssue["timeline"]>) => ThreadIssue["timeline"], save: ((issue: string) => unknown) | undefined, problemText: string) => {
    const updatedAt = stamp()
    return list
      .change({
        ids: [id],
        apply: (all, idNow) => all.map((i) => (i.id === idNow(id) ? { ...i, timeline: turn(i.timeline ?? NONE), updatedAt } : i)),
        save: save && ((idNow) => save(idNow(id))),
      })
      .then((problem) => (problem && !problem.replaced ? failed(problemText, problem.error) : !problem))
  }

  const comment = useStable((id: string, body: string) => {
    const made: ThreadComment = { kind: "comment", id: newId("comment"), author: me?.id ?? "", body, at: stamp() }
    return talk(
      id,
      (line) => (line.some((e) => e.id === made.id || e.id === cid(made.id)) ? line : [...line, { ...made, id: cid(made.id) }]),
      onCreateComment &&
        (async (issue) => {
          const answer = await onCreateComment(issue, made)
          /* The id of the server takes the place of ours. */
          if (typeof answer === "object" && answer !== null && "id" in answer && typeof answer.id === "string") commentIds.current.set(made.id, answer.id)
          return answer
        }),
      "Your comment was not posted"
    )
  })
  const editComment = useStable((id: string, about: string, changes: Partial<ThreadComment>) =>
    talk(
      id,
      (line) => line.map((e) => (e.kind === "comment" && e.id === cid(about) ? { ...e, ...changes } : e)),
      onUpdateComment && ((issue) => onUpdateComment(issue, cid(about), emptied(changes))),
      "The comment was not changed"
    )
  )
  const dropComment = useStable((id: string, about: string) => {
    const mark = write("deleted-comment")
    return talk(
      id,
      (line) => line.map((e) => (e.id === cid(about) ? { ...mark, at: e.at } : e)),
      onDeleteComment && ((issue) => onDeleteComment(issue, cid(about))),
      "The comment was not deleted"
    )
  })
  const react = useStable((id: string, about: string | null, reaction: ThreadReaction) => {
    if (!me) return
    const at = issues.find((i) => i.id === list.idNow(id))
    const target = about ? at?.timeline?.find((e) => e.kind === "comment" && e.id === cid(about)) : at
    if (!target || !("author" in target)) return
    const on = !target.reactions?.[reaction]?.includes(me.id)
    const turn = (all: ThreadReactions = {}): ThreadReactions => {
      const others = (all[reaction] ?? NONE).filter((p) => p !== me.id)
      return { ...all, [reaction]: on ? [...others, me.id] : others }
    }
    void list
      .change({
        ids: [id],
        apply: (all, idNow) =>
          all.map((i) => {
            if (i.id !== idNow(id)) return i
            if (!about) return { ...i, reactions: turn(i.reactions) }
            return { ...i, timeline: i.timeline?.map((e) => (e.kind === "comment" && e.id === cid(about) ? { ...e, reactions: turn(e.reactions) } : e)) }
          }),
        save: onReact && ((idNow) => onReact(idNow(id), about && cid(about), reaction, on)),
      })
      .then((problem) => problem && !problem.replaced && failed("Your reaction was not saved", problem.error))
  })
  const setParent = useStable((id: string, parent: string | null) => {
    const child = list.idNow(id)
    const old = issues.find((i) => i.subIssues?.includes(child))
    if (old && old.id !== parent) void update(old.id, { subIssues: old.subIssues!.filter((s) => s !== child) })
    const next = parent ? issues.find((i) => i.id === parent) : undefined
    if (next && next !== old) void update(next.id, { subIssues: [...(next.subIssues ?? NONE), child] })
    if (old !== next) void update(child, {}, [write("parent", next ? { added: [next.id] } : { removed: [old!.id] })])
  })

  const show = (next: Place) => {
    setPlace(next)
    setAim(null)
    onViewChange?.(next.view, next.issue)
    requestAnimationFrame(() => {
      const top = root.current
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView()
      top?.querySelector<HTMLElement>("[data-start]")?.focus({ preventScroll: true })
    })
  }
  const open = useStable((id: string, about?: string) => {
    if (id !== openId || place.view !== "issue") show({ view: "issue", issue: id })
    if (about) setAim({ id: about, at: (aim?.at ?? 0) + 1 })
  })
  const go = useStable((view: ThreadIssueView, more?: { draft?: Partial<Draft>; query?: string }) => {
    if (more?.query !== undefined) setQuery(more.query)
    show({ view, issue: view === "issue" ? place.issue : undefined, draft: more?.draft })
  })
  const leave = useStable((event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const at = issues.find((i) => hrefOf(i.number) === href)
    if (at || href === "issues") {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
      event.preventDefault()
      return at ? open(at.id) : go("list")
    }
    followLink(event, href, onNavigate)
  })
  const copy = useStable((text: string, what: string) => {
    navigator.clipboard?.writeText(text).then(
      () => say(`${what} copied`),
      () => failed(`${what} was not copied`, "The browser did not allow it.")
    )
  })
  const [act] = React.useState<Actions>(() => ({ update, create, remove, comment, editComment, dropComment, react, setParent, open, go, leave, copy, say }))

  const maps = React.useMemo(() => {
    const byId = new Map(issues.map((i) => [i.id, i]))
    const byNumber = new Map<number, ThreadIssue | ThreadPull>([...pulls.map((p) => [p.number, p] as const), ...issues.map((i) => [i.number, i] as const)])
    const parents = new Map(issues.flatMap((i) => (i.subIssues ?? NONE).map((s) => [s as string, i] as const)))
    return { byId, byNumber, parents }
  }, [issues, pulls])
  const who = React.useMemo(() => new Map([...people, ...(me ? [me] : [])].map((p) => [p.id, p])), [people, me])

  const desk = React.useMemo<Desk>(
    () => ({
      me,
      people: me && !people.some((p) => p.id === me.id) ? [me, ...people] : people,
      labels,
      milestones,
      types,
      projects,
      pulls,
      replies: savedReplies,
      issues,
      person: (id) => who.get(id) ?? { id, login: "ghost", name: "Somebody who left", color: "#59636e" },
      issue: (id) => maps.byId.get(id),
      numbered: (n) => maps.byNumber.get(n),
      parentOf: (id) => maps.parents.get(id),
      href: hrefOf,
      repo: owner ? `${owner}/${repo}` : repo,
      clock,
      panel: defaultPanel,
      onUpload,
      can: {
        edit: !!onUpdateIssue || !!onChange,
        create: !!onCreateIssue || !!onChange,
        remove: !!onDeleteIssue || !!onChange,
        comment: !!me && (!!onCreateComment || !!onChange),
        editComment: !!onUpdateComment || !!onChange,
        dropComment: !!onDeleteComment || !!onChange,
        react: !!me && (!!onReact || !!onChange),
      },
      drafts,
      act,
    }),
    [me, people, labels, milestones, types, projects, pulls, savedReplies, issues, who, maps, hrefOf, owner, repo, clock, defaultPanel, onUpload, onUpdateIssue, onCreateIssue, onDeleteIssue, onCreateComment, onUpdateComment, onDeleteComment, onReact, onChange, drafts, act]
  )

  const keyDown = useStable((event: KeyboardEvent) => {
    const el = event.target as HTMLElement
    if (event.defaultPrevented || event.isComposing || event.altKey) return
    if (el !== document.body && !root.current?.contains(el)) return
    if (el.closest("input,textarea,select,[contenteditable],[role=dialog],[role=menu],[role=listbox]")) return
    const press = (name: string) => {
      const target = [...(root.current?.querySelectorAll<HTMLElement>(`[data-key="${name}"]`) ?? [])].find((e) => e.getClientRects().length)
      if (!target) return
      event.preventDefault()
      if (target.matches("input,textarea")) target.focus()
      else target.click()
    }
    if (event.metaKey || event.ctrlKey) {
      if (event.key.toLowerCase() !== "k") return
      event.preventDefault()
      return setSearch(true)
    }
    if (event.key === "/") return place.view === "list" ? press("query") : (event.preventDefault(), setSearch(true))
    if (event.key === "?") return (event.preventDefault(), setKeys(true))
    const key = event.key.toLowerCase()
    if (key === "c" && desk.can.create && place.view !== "new") return (event.preventDefault(), go("new"))
    if (key === "u" && place.view === "issue") return (event.preventDefault(), go("list"))
    if ("lamrpyteb".includes(key) && key.length === 1) press(key)
  })
  React.useEffect(() => {
    window.addEventListener("keydown", keyDown)
    return () => window.removeEventListener("keydown", keyDown)
  }, [keyDown])

  const openCount = React.useMemo(() => issues.filter((i) => i.state === "open").length, [issues])
  const title = place.view === "new" ? "New issue" : place.view === "list" ? "Issues" : issue?.title ?? "Issue"

  return (
    <TooltipProvider delayDuration={300}>
      <DeskContext.Provider value={desk}>
        <div ref={root} data-density="comfortable" className={cn(look, "relative flex min-h-svh min-w-0 flex-col bg-page text-[14px] leading-[21px] text-ink subpixel-antialiased", className)}>
          <TopBar
            appName={appName}
            logo={logo}
            homeHref={homeHref}
            owner={owner}
            repo={repo}
            locked={locked}
            repos={repos}
            tabs={tabs}
            shortcuts={shortcuts}
            links={links}
            accountLinks={accountLinks}
            count={loading || error ? undefined : openCount}
            onSearch={() => setSearch(true)}
            onKeys={() => setKeys(true)}
          />
          {error ? (
            <main aria-label={title} className="flex-1 px-4 py-16 md:py-24">
              <h1 className="sr-only">{title}</h1>
              <Blank icon={<TriangleAlertIcon size={24} play="none" />} title="The issues did not load" text={error} alert>
                {onRetry && <Btn onClick={onRetry}>Try again</Btn>}
              </Blank>
            </main>
          ) : loading ? (
            place.view === "issue" ? <IssueSkeleton /> : <ListSkeleton />
          ) : place.view === "new" ? (
            <NewIssue key={JSON.stringify(place.draft ?? null)} draft={place.draft} template={template} />
          ) : place.view === "issue" && issue ? (
            <IssuePage key={issue.id} issue={issue} aim={aim} />
          ) : place.view === "issue" ? (
            <main aria-label="Issue" className="flex-1 px-4 py-16 md:py-24">
              <h1 className="sr-only">Issue</h1>
              <Blank icon={<OpenMark size={24} className="text-ink-2" />} title="This issue is not here" text="It may have been deleted, or the address is wrong.">
                <Btn onClick={() => go("list")}>See all issues</Btn>
              </Blank>
            </main>
          ) : (
            <IssueList query={query} onQuery={setQuery} />
          )}
          <SearchDialog open={search} onOpenChange={setSearch} tabs={tabs} onKeys={() => setKeys(true)} />
          <KeysDialog open={keys} onOpenChange={setKeys} />
          <p role="status" className="sr-only">
            {said}
          </p>
        </div>
      </DeskContext.Provider>
    </TooltipProvider>
  )
}

/** What a change looks like on the line of the issue. A new text says nothing there, the box itself says it was edited. */
function eventsFor(before: ThreadIssue, changes: ThreadIssueChanges, write: (what: ThreadEventKind, more?: Partial<ThreadEvent>) => ThreadEvent): ThreadEvent[] {
  const events: ThreadEvent[] = []
  const lists = [
    ["labels", "labels"],
    ["assignees", "assignees"],
    ["subIssues", "sub-issues"],
    ["blockedBy", "blocked"],
    ["pulls", "pulls"],
  ] as const
  for (const [field, what] of lists) {
    const next = changes[field]
    if (!next) continue
    const old = before[field] ?? NONE
    const added = next.filter((id) => !(old as string[]).includes(id))
    const removed = old.filter((id) => !next.includes(id))
    if (added.length || removed.length) events.push(write(what, { added, removed }))
  }
  const ones = [
    ["milestone", "milestone"],
    ["type", "type"],
  ] as const
  for (const [field, what] of ones) {
    if (!(field in changes) || (changes[field] ?? null) === (before[field] ?? null)) continue
    events.push(write(what, { added: changes[field] ? [changes[field]] : [], removed: before[field] ? [before[field]] : [] }))
  }
  if (changes.title !== undefined && changes.title !== before.title) events.push(write("title", { from: before.title, to: changes.title }))
  if (changes.projects) {
    const old = before.projects ?? NONE
    const added = changes.projects.filter((p) => !old.some((o) => o.id === p.id)).map((p) => p.id)
    const removed = old.filter((p) => !changes.projects!.some((o) => o.id === p.id)).map((p) => p.id)
    if (added.length || removed.length) events.push(write("project", { added, removed }))
    for (const p of changes.projects) {
      const was = old.find((o) => o.id === p.id)
      if (was && was.status !== p.status) events.push(write("status", { added: [p.id], from: was.status, to: p.status }))
    }
  }
  if (changes.locked !== undefined && changes.locked !== !!before.locked) events.push(write(changes.locked ? "locked" : "unlocked"))
  if (changes.pinned !== undefined && changes.pinned !== !!before.pinned) events.push(write(changes.pinned ? "pinned" : "unpinned"))
  if (changes.branch && changes.branch !== before.branch) events.push(write("branch", { to: changes.branch }))
  if (changes.state === "open" && before.state === "closed") events.push(write("reopened"))
  if (changes.state === "closed" && (before.state === "open" || changes.reason !== before.reason))
    events.push(write("closed", { reason: changes.reason ?? undefined, added: changes.duplicateOf ? [changes.duplicateOf] : undefined }))
  return events
}

/* The top of the page */

function TopBar({
  appName,
  logo,
  homeHref,
  owner,
  repo,
  locked,
  repos,
  tabs,
  shortcuts,
  links,
  accountLinks,
  count,
  onSearch,
  onKeys,
}: {
  appName: string
  logo?: React.ReactNode
  homeHref: string
  owner: string
  repo: string
  locked: boolean
  repos: ThreadLink[]
  tabs: ThreadLink[]
  shortcuts: ThreadLink[]
  links: ThreadLink[]
  accountLinks: ThreadLink[]
  count?: number
  onSearch: () => void
  onKeys: () => void
}) {
  const { after, onCloseAutoFocus } = useAfterMenu()
  const { act, me, can } = useDesk()
  const [drawer, setDrawer] = React.useState(false)
  const box = "border border-line bg-(--head) text-ink-2 hover:bg-(--button-hover)"

  return (
    <header className="shrink-0 bg-(--head) shadow-[inset_0_-1px_0_var(--line)]">
      <div className="flex h-[60px] items-center ps-4 pe-4 pt-1">
        {links.length > 0 && (
          <Sheet open={drawer} onOpenChange={setDrawer}>
            <button type="button" aria-label="Open the menu" aria-haspopup="dialog" onClick={() => setDrawer(true)} className={cn("grid size-8 shrink-0 place-items-center rounded-[6px] focus-ring", tap, box)}>
              <MenuIcon play="none" />
            </button>
            <SheetContent side="left" data-density="comfortable" aria-describedby={undefined} className={cn(look, "w-[320px] gap-0 rounded-e-[12px] border-0 bg-surface p-0 text-[14px] leading-5 shadow-(--elev-pop)")}>
              <div className="flex h-14 items-center gap-2 px-4">
                {logo}
                <SheetTitle className="text-[14px]">{appName}</SheetTitle>
              </div>
              <nav aria-label={appName} className="overflow-y-auto px-2 pb-4">
                <ul>
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={(e) => {
                          act.leave(e, l.href)
                          setDrawer(false)
                        }}
                        className="flex min-h-8 items-center gap-2 rounded-[6px] px-2 text-ink hover:bg-hover focus-ring-inset max-sm:min-h-11 [&_svg]:text-ink-2"
                      >
                        {l.icon}
                        {l.label}
                        {l.count !== undefined && <Count className="ms-auto">{l.count}</Count>}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        )}
        <a href={homeHref} aria-label={appName} onClick={(e) => act.leave(e, homeHref)} className="ms-3 grid size-8 shrink-0 place-items-center rounded-full focus-ring">
          {logo ?? <span className="grid size-8 place-items-center rounded-full bg-ink text-[15px] font-semibold text-page">{initials(appName).slice(0, 1)}</span>}
        </a>
        <nav aria-label="Project" className="ms-2 flex min-w-0 items-center">
          {owner && (
            <>
              <a href={`/${owner}`} onClick={(e) => act.leave(e, `/${owner}`)} className="rounded-[6px] px-1.5 py-1 hover:bg-hover focus-ring max-sm:hidden">
                {owner}
              </a>
              <span aria-hidden className="px-1 text-ink-2 max-sm:hidden">
                /
              </span>
            </>
          )}
          <a href={`/${owner ? `${owner}/` : ""}${repo}`} onClick={(e) => act.leave(e, `/${owner ? `${owner}/` : ""}${repo}`)} className="flex min-w-0 items-center gap-1.5 rounded-[6px] px-1.5 py-1 font-semibold hover:bg-hover focus-ring">
            {locked && <LockIcon size={12} play="none" className="shrink-0 text-ink-2" aria-label="Private" />}
            <span className="truncate">{repo}</span>
          </a>
          {repos.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Go to another project" className={cn("grid size-6 shrink-0 place-items-center rounded-[6px] hover:bg-hover focus-ring", tapSmall)}>
                <Caret />
              </DropdownMenuTrigger>
              <DropdownMenuContent collisionPadding={8} align="start" sideOffset={4} data-density="comfortable" className={menu}>
                <DropdownMenuLabel className="text-ink-2">Projects</DropdownMenuLabel>
                {repos.map((r) => (
                  <DropdownMenuItem key={r.href} asChild className={menuItem}>
                    <a href={r.href} onClick={(e) => act.leave(e, r.href)}>
                      {r.icon ?? <BookOpenIcon play="none" />}
                      {r.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-2 ps-3">
          <button
            type="button"
            onClick={onSearch}
            aria-label="Search issues"
            aria-keyshortcuts="/"
            className="flex h-8 w-[261px] items-center gap-2 rounded-[6px] border border-edge bg-(--head) px-[11px] text-ink-2 hover:bg-(--button-hover) focus-ring max-lg:w-8 max-lg:justify-center max-lg:border-line max-lg:px-0"
          >
            <SearchIcon play="none" />
            <span aria-hidden className="flex items-center gap-1 max-lg:hidden">
              Type <kbd className="grid h-[18px] min-w-4 place-items-center rounded-[4px] border border-ink-2 px-1 [font-family:inherit] text-[12px] leading-none">/</kbd> to search
            </span>
          </button>
          <span aria-hidden className="mx-[3px] h-5 w-px bg-line max-lg:hidden" />
          {can.create && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Make something new" className={cn("flex h-8 items-center gap-2 rounded-[6px] ps-2 pe-[11px] focus-ring max-md:hidden", box)}>
                <PlusIcon play="none" />
                <Caret />
              </DropdownMenuTrigger>
              <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu}>
                <DropdownMenuItem className={menuItem} onSelect={() => act.go("new")}>
                  <OpenMark />
                  New issue
                  <DropdownMenuShortcut className="[font-family:inherit] text-[12px]">C</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {shortcuts.map((s) => (
            <Tip key={s.href} label={s.label}>
              <a href={s.href} aria-label={s.label} onClick={(e) => act.leave(e, s.href)} className={cn("grid size-8 place-items-center rounded-[6px] focus-ring max-md:hidden", box)}>
                {s.icon}
              </a>
            </Tip>
          ))}
          {me && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label={`Your menu, ${me.name}`} className={cn("rounded-full focus-ring", tap)}>
                <Face person={me} size={32} />
              </DropdownMenuTrigger>
              <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" onCloseAutoFocus={onCloseAutoFocus} className={menu}>
                <div className="flex items-center gap-2 px-2 pt-1 pb-2">
                  <Face person={me} size={32} />
                  <div className="min-w-0 leading-[18px]">
                    <div className="truncate font-semibold">{me.login}</div>
                    <div className="truncate text-[12px] text-ink-2">{me.name}</div>
                  </div>
                </div>
                <DropdownMenuSeparator className={menuLine} />
                {accountLinks.map((l) => (
                  <DropdownMenuItem key={l.href} asChild className={menuItem}>
                    <a href={l.href} onClick={(e) => act.leave(e, l.href)}>
                      {l.icon}
                      {l.label}
                    </a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem className={menuItem} onSelect={() => after(onKeys)}>
                  <CommandIcon play="none" />
                  Keyboard shortcuts
                  <DropdownMenuShortcut className="[font-family:inherit] text-[12px]">?</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
      {tabs.length > 0 ? <Tabs tabs={tabs} count={count} /> : <div className="h-10" />}
    </header>
  )
}

/** The tabs under the name. The ones with no room go behind More, and on a phone they lose their pictures. */
function Tabs({ tabs, count }: { tabs: ThreadLink[]; count?: number }) {
  const { act } = useDesk()
  const row = React.useRef<HTMLElement>(null)
  const ruler = React.useRef<HTMLDivElement>(null)
  const [fit, setFit] = React.useState(tabs.length)

  React.useEffect(() => {
    const measure = () => {
      if (!row.current || !ruler.current) return
      const small = window.innerWidth < 768
      const widths = [...ruler.current.children].map((c) => c.getBoundingClientRect().width + 16 + (small ? 0 : 24))
      const room = row.current.clientWidth - (small ? 24 : 32)
      const total = widths.reduce((sum, w) => sum + w + 8, -8)
      if (total <= room) return setFit(widths.length)
      let used = 92
      let n = 0
      while (n < widths.length && used + widths[n] <= room) used += widths[n++] + 8
      setFit(Math.max(1, n))
    }
    measure()
    const watch = new ResizeObserver(measure)
    if (row.current) watch.observe(row.current)
    return () => watch.disconnect()
  }, [tabs, count])

  /* The open tab never hides behind More. */
  const at = tabs.findIndex((t) => t.href === "issues")
  const shown = at >= fit ? [...tabs.slice(0, Math.max(0, fit - 1)), tabs[at]] : tabs.slice(0, fit)
  const more = tabs.filter((t) => !shown.includes(t))
  const inside = (t: ThreadLink) => {
    const n = t.href === "issues" ? count : t.count
    return (
      <>
        <span>{t.label}</span>
        {n !== undefined && <Count className="ms-2">{short(n)}</Count>}
      </>
    )
  }

  return (
    <nav ref={row} aria-label="Project pages" className="relative flex h-10 items-start gap-2 overflow-hidden px-3 md:px-4">
      <div ref={ruler} aria-hidden inert className="invisible absolute start-0 top-0 flex w-max font-semibold">
        {tabs.map((t) => (
          <span key={t.href} className="inline-flex shrink-0 items-center whitespace-nowrap">
            {inside(t)}
          </span>
        ))}
      </div>
      {shown.map((t) => {
        const on = t.href === "issues"
        return (
          <a
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            onClick={(e) => act.leave(e, t.href)}
            className={cn(
              "group relative flex h-10 shrink-0 items-start whitespace-nowrap focus-ring-inset rounded-[6px]",
              on && "font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-(--tab)"
            )}
          >
            <span className="flex h-8 items-center rounded-[6px] px-2 transition-colors duration-80 group-hover:bg-hover">
              <span className="me-2 flex text-ink-2 max-md:hidden">{t.icon}</span>
              {inside(t)}
            </span>
          </a>
        )
      })}
      {more.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger className="ms-auto flex h-8 shrink-0 items-center gap-2 rounded-[6px] border-s border-line ps-4 pe-2 hover:bg-hover focus-ring-inset">
            More <Caret className="text-ink-2" />
          </DropdownMenuTrigger>
          <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu}>
            {more.map((t) => (
              <DropdownMenuItem key={t.href} asChild className={menuItem}>
                <a href={t.href} onClick={(e) => act.leave(e, t.href)}>
                  {t.icon}
                  {t.label}
                  {t.count !== undefined && <Count className="ms-auto">{short(t.count)}</Count>}
                </a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </nav>
  )
}

function SearchDialog({ open, onOpenChange, tabs, onKeys }: { open: boolean; onOpenChange: (open: boolean) => void; tabs: ThreadLink[]; onKeys: () => void }) {
  const { issues, act, can } = useDesk()
  const [text, setText] = React.useState("")
  const run = (what: () => void) => {
    onOpenChange(false)
    setText("")
    /* After the dialog gave the focus back. */
    setTimeout(what)
  }
  const row = "h-auto min-h-8 rounded-[6px] px-2 py-1.5 max-sm:min-h-11"
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Find an issue or a page"
      data-density="comfortable"
      className={cn(dialog, "top-2 sm:max-w-[720px] data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-top-2")}
    >
      <CommandInput value={text} onValueChange={setText} placeholder="Search issues and pages" className="text-[14px] max-sm:text-[16px]" />
      <CommandList className="max-h-[min(480px,60dvh)] p-2">
        <CommandEmpty>Nothing matches that. Try fewer words.</CommandEmpty>
        {text.trim() && (
          <CommandGroup heading="In the list">
            <CommandItem value={`all ${text}`} forceMount className={row} onSelect={() => run(() => act.go("list", { query: text.trim() }))}>
              <SearchIcon play="none" />
              <span className="min-w-0 truncate">See every issue with “{text.trim()}”</span>
            </CommandItem>
          </CommandGroup>
        )}
        <CommandGroup heading="Issues">
          {issues.map((i) => (
            <CommandItem key={i.id} value={`${i.title} #${i.number}`} className={row} onSelect={() => run(() => act.open(i.id))}>
              <StateMark issue={i} />
              <span className="min-w-0 truncate">{i.title}</span>
              <span className="shrink-0 text-ink-2">#{i.number}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Do">
          {can.create && (
            <CommandItem className={row} onSelect={() => run(() => act.go("new"))}>
              <PlusIcon play="none" />
              Create a new issue
            </CommandItem>
          )}
          <CommandItem className={row} onSelect={() => run(() => act.go("list", { query: OPEN }))}>
            <ListIcon play="none" />
            See the open issues
          </CommandItem>
          <CommandItem className={row} onSelect={() => run(onKeys)}>
            <CommandIcon play="none" />
            Keyboard shortcuts
          </CommandItem>
        </CommandGroup>
        {tabs.length > 1 && (
          <CommandGroup heading="Go to">
            {tabs
              .filter((t) => t.href !== "issues")
              .map((t) => (
                <CommandItem key={t.href} value={`go ${t.label}`} className={row} asChild>
                  <a href={t.href} onClick={(e) => (act.leave(e, t.href), onOpenChange(false))}>
                    {t.icon}
                    {t.label}
                  </a>
                </CommandItem>
              ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  )
}

const KEYS: [title: string, rows: [keys: string, what: string][]][] = [
  ["Everywhere", [["/", "Search"], ["C", "Create a new issue"], ["?", "Show these keys"]]],
  ["On an issue", [["A", "Assign people"], ["L", "Pick labels"], ["M", "Pick a milestone"], ["P", "Pick a project"], ["T", "Pick a type"], ["E", "Edit the text"], ["R", "Reply, with the words you selected as a quote"], ["U", "Back to the list"]]],
  ["In the list", [["J", "Next issue"], ["K", "Issue before"], ["Enter", "Open it"], ["X", "Select it"], ["Esc", "Select none"]]],
  ["While you write", [["⌘ Enter", "Send"], ["⌘ ⇧ Enter", "Close with your comment"], ["⌘ ⇧ P", "Write or preview"], ["⌘ B", "Bold"], ["⌘ I", "Italic"], ["⌘ E", "Code"], ["⌘ K", "Link"], ["⌘ ⇧ .", "Quote"], ["⌘ ⇧ 8", "List"], ["⌘ ⇧ 7", "Numbered list"], ["⌘ ⇧ L", "Task list"]]],
]

function KeysDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" aria-describedby={undefined} showCloseButton={false} className={cn(dialog, "sm:max-w-[720px]")}>
        <DialogTop title="Keyboard shortcuts" />
        <div className="grid gap-x-8 gap-y-5 overflow-y-auto p-4 sm:grid-cols-2">
          {KEYS.map(([title, rows]) => (
            <section key={title} aria-label={title}>
              <h3 className="mb-1 text-[14px] font-semibold">{title}</h3>
              <dl>
                {rows.map(([keys, what]) => (
                  <div key={keys} className="flex min-h-8 items-center justify-between gap-4 border-b border-line-soft py-1">
                    <dt className="text-ink">{what}</dt>
                    <dd className="flex shrink-0 gap-1">
                      {keys.split(" ").map((k) => (
                        <kbd key={k} className="grid h-5 min-w-5 place-items-center rounded-[4px] border border-line bg-canvas px-1 [font-family:inherit] text-[12px] leading-none text-ink-2">
                          {k}
                        </kbd>
                      ))}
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

/* One issue */

function IssuePage({ issue, aim }: { issue: ThreadIssue; aim: { id: string; at: number } | null }) {
  const desk = useDesk()
  const { act, can, me } = desk
  const pills = React.useRef<HTMLDivElement>(null)
  const writer = React.useRef<EditorHandle>(null)
  const [stuck, setStuck] = React.useState(false)
  const [target, setTarget] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!pills.current) return
    const watch = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.bottom < 1))
    watch.observe(pills.current)
    return () => watch.disconnect()
  }, [])

  /* A link to a comment scrolls there and marks it until the next press somewhere else. */
  const jump = useStable((id: string) => {
    const box = document.getElementById(id)
    if (!box) return
    setTarget(id)
    box.scrollIntoView({ block: "start" })
    box.focus({ preventScroll: true })
  })
  React.useEffect(() => {
    if (!aim) return
    const frame = requestAnimationFrame(() => jump(aim.id))
    return () => cancelAnimationFrame(frame)
  }, [aim, jump])

  /* A panel that opens at the start is further down the page. */
  React.useEffect(() => {
    if (desk.panel === "labels" || desk.panel === "assignees") document.querySelector(`[data-key="${desk.panel[0]}"]`)?.scrollIntoView({ block: "nearest" })
    if (desk.panel === "edit") pills.current?.parentElement?.querySelector("textarea")?.scrollIntoView({ block: "center" })
    if (desk.panel === "close" || desk.panel === "preview") document.getElementById("reply")?.scrollIntoView({ block: "center" })
  }, [desk.panel])

  const quote = useStable((text: string) => {
    const words = text.trim()
    writer.current?.add(words ? `${words.split("\n").map((l) => `> ${l}`).join("\n")}\n\n` : "")
  })
  const refer = useStable((text: string, id: string) => {
    act.go("new", { draft: { title: text.split("\n")[0].replace(/^[#>*\-\s]+/, "").slice(0, 80), body: `${text}\n\n_From ${desk.href(issue.number)}${id ? `#${id}` : ""}_` } })
  })

  const subs = issue.subIssues ?? NONE
  const doneSubs = subs.filter((id) => desk.issue(id)?.state === "closed").length
  const pull = issue.pulls?.length ? desk.pulls.find((p) => p.id === issue.pulls![0]) : undefined
  const top = () => window.scrollBy({ top: (pills.current?.getBoundingClientRect().top ?? 0) - 100 })
  const address = () => new URL(desk.href(issue.number), window.location.href).href

  return (
    <div className="relative flex-1">
      <div className="sticky top-0 z-20 h-0">
        {stuck && (
          <div className="border-b border-line bg-page">
            <div className="mx-auto flex h-[55px] max-w-[1280px] items-center gap-2 px-4 md:px-6">
              <StatePill issue={issue} />
              <div className="min-w-0 flex-1 leading-5">
                <button type="button" title="Back to the top" onClick={top} className="flex max-w-full items-baseline gap-1 rounded-[3px] text-start font-semibold hover:text-(--link) focus-ring">
                  <span className="truncate">
                    <Inline text={issue.title} plain />
                  </span>
                  <span className="shrink-0 font-normal text-ink-2">#{issue.number}</span>
                </button>
                {subs.length > 0 && (
                  <div className="flex items-center gap-1 text-[12px] text-ink-2">
                    <Ring value={doneSubs / subs.length} size={16} /> {doneSubs} / {subs.length}
                  </div>
                )}
              </div>
              <CopyButton label="Copy link" text={address} what="Link" />
            </div>
          </div>
        )}
      </div>
      <main aria-label={`Issue ${issue.number}`} className="mx-auto w-full max-w-[1280px] px-4 pt-4 pb-16 md:px-6 lg:pt-6">
        <TitleRow issue={issue} address={address} />
        <div ref={pills} className="mt-3 flex flex-wrap items-center gap-2">
          <StatePill issue={issue} />
          {subs.length > 0 && (
            <a href="#sub-issues" className="flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-[12px] text-ink-2 hover:bg-hover focus-ring" aria-label={`${doneSubs} of ${subs.length} sub-issues are closed`}>
              <Ring value={doneSubs / subs.length} size={16} /> {doneSubs} / {subs.length}
            </a>
          )}
          {pull && (
            <a href={`/pulls/${pull.number}`} onClick={(e) => act.leave(e, `/pulls/${pull.number}`)} className="flex h-8 items-center gap-1 rounded-full border border-line px-3 text-[12px] text-ink-2 hover:bg-hover focus-ring" aria-label={`Pull request ${pull.number}, ${pull.state}`}>
              <PullMark pull={pull} />#{pull.number}
            </a>
          )}
          {issue.locked && (
            <span className="flex h-8 items-center gap-1 rounded-full border border-line px-3 text-[12px] text-ink-2">
              <LockIcon size={14} play="none" /> Locked
            </span>
          )}
        </div>
        <Meta issue={issue} />
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:gap-2 lg:gap-6">
          <div className="min-w-0 flex-1">
            <CommentBox issue={issue} target={target === `issue-${issue.id}`} onQuote={quote} onRefer={refer} onAim={jump} />
            {subs.length > 0 && <SubIssues issue={issue} />}
            <Timeline issue={issue} target={target} onQuote={quote} onRefer={refer} onAim={jump} />
            {can.comment ? (
              <Reply issue={issue} writer={writer} />
            ) : (
              <p className="mt-4 rounded-[6px] border border-line bg-canvas px-4 py-3 text-ink-2">{me ? "You can read this, but not comment on it." : "Sign in to comment."}</p>
            )}
          </div>
          <Side issue={issue} />
        </div>
        <button type="button" tabIndex={-1} aria-hidden data-key="r" className="sr-only" onClick={() => quote(window.getSelection()?.toString() ?? "")} />
      </main>
    </div>
  )
}

function TitleRow({ issue, address }: { issue: ThreadIssue; address: () => string }) {
  const { act, can } = useDesk()
  const [edit, setEdit] = React.useState<string | null>(null)
  const pen = React.useRef<HTMLButtonElement>(null)
  const stop = () => {
    setEdit(null)
    requestAnimationFrame(() => pen.current?.focus())
  }

  if (edit !== null)
    return (
      <form
        className="flex flex-wrap items-center gap-2 md:min-h-10"
        onSubmit={(e) => {
          e.preventDefault()
          const title = edit.trim()
          if (!title) return
          if (title !== issue.title) void act.update(issue.id, { title })
          stop()
        }}
      >
        <h1 className="sr-only">{issue.title}</h1>
        <input
          autoFocus
          aria-label="Title"
          value={edit}
          maxLength={256}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setEdit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return
            e.preventDefault()
            stop()
          }}
          className={cn(field, "min-w-0 flex-1 basis-60")}
        />
        <Btn type="submit" disabled={!edit.trim()}>
          Save
        </Btn>
        <Btn look="quiet" className="text-(--link)" onClick={stop}>
          Cancel
        </Btn>
      </form>
    )

  return (
    <div className="flex justify-between gap-x-4 gap-y-3 max-md:flex-col-reverse">
      <h1 data-start tabIndex={-1} className="max-w-[912px] min-w-0 text-[26px] leading-[32.5px] font-normal [overflow-wrap:anywhere] outline-none md:text-[32px] md:leading-10">
        <Inline text={issue.title} plain />{" "}
        <span className="whitespace-nowrap">
          <span className="font-light text-ink-2">#{issue.number}</span>
          {can.edit && (
            <Tip label="Edit the title">
              <button ref={pen} type="button" aria-label="Edit the title" onClick={() => setEdit(issue.title)} className={cn("ms-2 inline-grid size-8 place-items-center rounded-[6px] align-[3px] text-ink-2 hover:bg-hover focus-ring max-md:align-[1px]", tap)}>
                <PencilIcon play="none" />
              </button>
            </Tip>
          )}
        </span>
      </h1>
      <div className="flex shrink-0 items-start gap-1 max-md:justify-between">
        {can.create && (
          <Btn look="go" onClick={() => act.go("new")}>
            New issue
          </Btn>
        )}
        <CopyButton label="Copy link" text={address} what="Link" />
      </div>
    </div>
  )
}

/** On a phone the column of settings is at the end, so the main ones show here too. */
function Meta({ issue }: { issue: ThreadIssue }) {
  const { person, labels, milestones } = useDesk()
  const own = labels.filter((l) => issue.labels?.includes(l.id))
  const milestone = milestones.find((m) => m.id === issue.milestone)
  if (!issue.assignees?.length && !own.length && !milestone) return null
  const row = "flex items-start gap-3"
  const name = "w-[62px] shrink-0 text-[12px] leading-5 text-ink-2"
  return (
    <dl className="mt-5 flex flex-col gap-3 md:hidden">
      {!!issue.assignees?.length && (
        <div className={row}>
          <dt className={name}>Assignees</dt>
          <dd className="flex gap-1">
            {issue.assignees.map((id) => (
              <Face key={id} person={person(id)} size={20} named />
            ))}
          </dd>
        </div>
      )}
      {own.length > 0 && (
        <div className={row}>
          <dt className={name}>Labels</dt>
          <dd className="flex min-w-0 flex-wrap gap-1">
            {own.map((l) => (
              <LabelPill key={l.id} label={l} />
            ))}
          </dd>
        </div>
      )}
      {milestone && (
        <div className={row}>
          <dt className={name}>Milestone</dt>
          <dd className="flex items-center gap-1 text-[12px] leading-5 font-semibold">
            <SignMark className="text-ink-2" /> {milestone.title}
          </dd>
        </div>
      )}
    </dl>
  )
}

type BoxProps = {
  issue: ThreadIssue
  /** The comment. Without one it is the text of the issue. */
  comment?: ThreadComment
  target: boolean
  onQuote: (text: string) => void
  onRefer: (text: string, id: string) => void
  onAim: (id: string) => void
}

const HIDE = [
  ["outdated", "Outdated"],
  ["resolved", "Resolved"],
  ["off-topic", "Off topic"],
  ["spam", "Spam"],
] as const

const CommentBox = React.memo(function CommentBox({ issue, comment, target, onQuote, onRefer, onAim }: BoxProps) {
  const { after, onCloseAutoFocus } = useAfterMenu()
  const desk = useDesk()
  const { act, can, me, panel } = desk
  const [edit, setEdit] = React.useState(panel === "edit" && can.editComment && !!comment && comment.author === me?.id && issue.timeline?.findLast((e) => e.kind === "comment" && e.author === me.id) === comment)
  const [ask, setAsk] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const more = React.useRef<HTMLButtonElement>(null)
  const said = comment ?? issue
  const id = comment ? comment.id : `issue-${issue.id}`
  const author = desk.person(said.author)
  const mine = !!me && said.author === me.id
  const canEdit = comment ? can.editComment : can.edit
  const address = `${desk.href(issue.number)}${comment ? `#${id}` : ""}`
  const line = mine ? "border-(--own-line)" : "border-line"
  const save = (body: string, extra = true) => {
    const changes = { body, ...(extra && me && { editedBy: me.id, editedAt: new Date().toISOString() }) }
    return comment ? act.editComment(issue.id, comment.id, changes) : act.update(issue.id, changes)
  }
  const stop = () => {
    setEdit(false)
    requestAnimationFrame(() => more.current?.focus())
  }

  if (edit)
    return (
      <div id={id} className={cn("relative scroll-mt-20", comment && "my-4 bg-page")}>
        <Editor
          label={comment ? "Edit the comment" : "Edit the text"}
          start={said.body}
          autoFocus
          minHeight={comment ? 100 : 240}
          onCancel={stop}
          onSend={(body) => {
            if (body !== said.body) void save(body)
            stop()
          }}
          footer={(text, send) => (
            <>
              <Btn onClick={stop}>Cancel</Btn>
              <Btn look="go" disabled={comment ? !text.trim() : false} onClick={send}>
                {comment ? "Update comment" : "Save"}
              </Btn>
            </>
          )}
        />
      </div>
    )

  const folded = !!comment?.hidden && !open
  return (
    <article
      id={id}
      tabIndex={-1}
      aria-label={comment ? `Comment by ${author.login}` : `Opened by ${author.login}`}
      className={cn("relative scroll-mt-20 rounded-[6px] border bg-page outline-none", line, comment && "my-4", target && "outline-2 outline-(--focus)")}
    >
      <header className={cn("flex items-start gap-2 rounded-t-[5px] ps-[7px] pe-1 pt-2 pb-[7.5px]", mine ? "bg-(--own)" : "bg-canvas", folded ? "rounded-b-[5px]" : cn("border-b", line))}>
        <Face person={author} size={24} className="my-[-1.5px] max-sm:self-center" />
        <div className="flex min-w-0 flex-1 items-baseline gap-x-1 max-sm:flex-col sm:flex-wrap">
          <Who person={author} className="font-medium" />
          <span className="text-ink-2 max-sm:text-[12px] max-sm:leading-[18px]">
            {comment ? (
              <a href={address} onClick={(e) => (e.preventDefault(), onAim(id))} className={cn(quiet, "text-ink-2")}>
                <When at={said.at} />
              </a>
            ) : (
              <>
                opened <When at={said.at} />
              </>
            )}
          </span>
        </div>
        {said.editedBy && !folded && (
          <span className="mt-0.5 shrink-0 text-[12px] leading-[18px] font-semibold text-ink-2 max-sm:hidden">
            Last edited by <span className="text-ink">{desk.person(said.editedBy).login}</span>
          </span>
        )}
        {folded || comment?.hidden ? (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="shrink-0 rounded-[3px] text-[12px] text-ink-2 hover:text-(--link) focus-ring">
            Hidden as {comment!.hidden}. <span className="underline underline-offset-2">{open ? "Hide" : "Show"}</span>
          </button>
        ) : (
          author.role && <span className={cn("-mt-px flex h-[22px] shrink-0 items-center rounded-full border px-[7px] text-[12px] font-medium text-ink-2", mine ? "border-(--own-line)" : "border-line-soft")}>{author.role}</span>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger ref={more} aria-label={`More for ${comment ? "this comment" : "this issue"}`} className={cn("-my-[4px] grid size-7 shrink-0 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", tapSmall)}>
            <MoreIcon play="none" />
          </DropdownMenuTrigger>
          <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" onCloseAutoFocus={onCloseAutoFocus} className={menu}>
            <DropdownMenuItem className={menuItem} onSelect={() => act.copy(new URL(address, window.location.href).href, "Link")}>
              <LinkIcon play="none" /> Copy link
            </DropdownMenuItem>
            <DropdownMenuItem className={menuItem} onSelect={() => act.copy(said.body, "Markdown")}>
              <CopyIcon play="none" /> Copy markdown
            </DropdownMenuItem>
            {can.comment && (
              <DropdownMenuItem className={menuItem} onSelect={() => after(() => onQuote(said.body))}>
                <QuoteIcon play="none" /> Quote reply
              </DropdownMenuItem>
            )}
            {can.create && (
              <DropdownMenuItem className={menuItem} onSelect={() => onRefer(said.body, comment ? id : "")}>
                <OpenMark /> Start an issue from this
              </DropdownMenuItem>
            )}
            {canEdit && (
              <>
                <DropdownMenuSeparator className={menuLine} />
                <DropdownMenuItem className={menuItem} onSelect={() => after(() => setEdit(true))}>
                  <PencilIcon play="none" /> Edit
                </DropdownMenuItem>
              </>
            )}
            {comment && canEdit && comment.hidden && (
              <DropdownMenuItem className={menuItem} onSelect={() => void act.editComment(issue.id, comment.id, { hidden: undefined })}>
                <EyeIcon play="none" /> Unhide
              </DropdownMenuItem>
            )}
            {comment && canEdit && !comment.hidden && (
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className={menuItem}>
                  <EyeOffIcon play="none" /> Hide
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent data-density="comfortable" className={cn(menu, "min-w-40")}>
                  {HIDE.map(([value, name]) => (
                    <DropdownMenuItem key={value} className={menuItem} onSelect={() => (setOpen(false), void act.editComment(issue.id, comment.id, { hidden: name.toLowerCase() }))}>
                      {name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            )}
            {comment && can.dropComment && (
              <>
                <DropdownMenuSeparator className={menuLine} />
                <DropdownMenuItem variant="destructive" className={menuItem} onSelect={() => after(() => setAsk(true))}>
                  <TrashIcon play="none" /> Delete
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {!comment && canEdit && <button type="button" tabIndex={-1} aria-hidden data-key="e" className="sr-only" onClick={() => setEdit(true)} />}
      </header>
      {!folded && (
        <div className="p-4">
          {said.body.trim() ? <Markdown text={said.body} onChange={canEdit ? (body) => void save(body, false) : undefined} /> : <p className="text-ink-2 italic">There is no description.</p>}
          <div className={cn("flex flex-wrap items-center gap-2", comment ? "mt-3" : "mt-6", !said.reactions && !can.react && !(can.edit && !comment) && "hidden")}>
            <Reactions reactions={said.reactions} onReact={can.react ? (r) => act.react(issue.id, comment?.id ?? null, r) : undefined} />
            {!comment && !issue.subIssues?.length && (can.create || can.edit) && <AddSub issue={issue} className="ms-auto" />}
          </div>
        </div>
      )}
      {comment && (
        <Confirm
          open={ask}
          onOpenChange={setAsk}
          title="Delete this comment?"
          text="It is gone for everybody. The line will say that a comment was deleted."
          action="Delete"
          onYes={() => void act.dropComment(issue.id, comment.id)}
        />
      )}
    </article>
  )
})

function Reactions({ reactions = {}, onReact }: { reactions?: ThreadReactions; onReact?: (reaction: ThreadReaction) => void }) {
  const { me, person } = useDesk()
  const [open, setOpen] = React.useState(false)
  const given = REACTIONS.filter(([key]) => reactions[key]?.length)
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {onReact && (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger aria-label="Add a reaction" className={cn("grid size-7 place-items-center rounded-full border border-line bg-(--button) text-ink-2 hover:bg-(--button-hover) focus-ring", tapSmall)}>
            <SmileIcon play="none" />
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={4} aria-label="Reactions" data-density="comfortable" className={cn(pop, "flex w-auto flex-wrap p-1")} onKeyDown={rove}>
            {REACTIONS.map(([key, mark, name]) => (
              <button
                key={key}
                type="button"
                aria-label={`React with ${name}`}
                aria-pressed={!!me && !!reactions[key]?.includes(me.id)}
                onClick={() => {
                  onReact(key)
                  setOpen(false)
                }}
                className="grid size-8 place-items-center rounded-[6px] text-[16px] hover:bg-hover focus-ring-inset aria-pressed:bg-(--own) max-sm:size-10"
              >
                {mark}
              </button>
            ))}
          </PopoverContent>
        </Popover>
      )}
      {given.map(([key, mark, name]) => {
        const who = reactions[key]!
        const mine = !!me && who.includes(me.id)
        const names = who.map((id) => (id === me?.id ? "You" : person(id).login)).sort((a, b) => +(b === "You") - +(a === "You"))
        const text = `${names.length > 4 ? `${names.slice(0, 3).join(", ")} and ${names.length - 3} more` : words(names)} reacted with ${name}`
        return (
          <Tip key={key} label={text}>
            <button
              type="button"
              aria-pressed={mine}
              aria-label={text}
              aria-disabled={!onReact}
              onClick={() => onReact?.(key)}
              className={cn("flex h-7 items-center gap-1 rounded-full border px-2 text-[12px] font-medium focus-ring", mine ? "border-(--link) bg-(--own) text-(--link)" : "border-line bg-(--button-hover) text-ink-2", onReact && !mine && "hover:bg-(--button-press)", tapSmall)}
            >
              <span aria-hidden className="leading-none">
                {mark}
              </span>
              {who.length}
            </button>
          </Tip>
        )
      })}
    </div>
  )
}

/* The line of comments and events */

const LONG = 80

function Timeline({ issue, target, ...rest }: Omit<BoxProps, "comment" | "target"> & { target: string | null }) {
  const [all, setAll] = React.useState(false)
  const line = issue.timeline ?? NONE
  if (!line.length) return null
  const cut = !all && line.length > LONG
  const row = (e: ThreadComment | ThreadEvent, n: number, list: (ThreadComment | ThreadEvent)[]) => (
    <li key={e.id}>
      {e.kind === "comment" ? <CommentBox issue={issue} comment={e} target={target === e.id} {...rest} /> : <EventRow event={e} spaced={e.what === "closed" && list[n - 1]?.kind === "event"} />}
    </li>
  )
  return (
    <ol aria-label="Comments and events" className={cn("relative flow-root before:absolute before:inset-y-0 before:start-5 before:w-0.5 before:bg-line-soft", line[0].kind === "event" && "pt-4")}>

      {cut ? (
        <>
          {line.slice(0, LONG / 2).map(row)}
          <li className="relative my-4 grid place-items-center border-y border-line bg-page py-5">
            <button type="button" onClick={() => setAll(true)} className="rounded-[6px] bg-page px-4 py-1 text-center text-ink-2 hover:text-(--link) focus-ring">
              {line.length - LONG} more
              <span className="block font-semibold text-(--link)">Load all of them</span>
            </button>
          </li>
          {line.slice(-LONG / 2).map(row)}
        </>
      ) : (
        line.map(row)
      )}
    </ol>
  )
}

const EventRow = React.memo(function EventRow({ event, spaced }: { event: ThreadEvent; spaced: boolean }) {
  const desk = useDesk()
  const by = desk.person(event.by)
  const closed = event.what === "closed"
  const good = closed && event.reason !== "not-planned" && event.reason !== "duplicate"
  const { icon, text, below } = eventText(event, desk)
  return (
    <div className={cn("relative flex py-2 ps-[5px]", spaced && "mt-4")}>
      <span
        aria-hidden
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full border-2 border-page [&_svg]:size-4",
          closed ? (good ? "bg-(--done) text-white" : "bg-(--stop) text-white") : event.what === "reopened" ? "bg-(--go) text-white" : "bg-canvas text-ink-2"
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1 ps-2 pt-[5.5px] text-ink-2 [overflow-wrap:anywhere]">
        <Face person={by} size={16} className="me-1 inline-grid align-[-3px]" />
        <Who person={by} className="font-semibold" /> {text}{" "}
        <span className="whitespace-nowrap underline decoration-ink-2/60 underline-offset-[2.8px]">
          <When at={event.at} />
        </span>
        {below}
      </div>
    </div>
  )
})

function eventText(event: ThreadEvent, desk: Desk): { icon: React.ReactNode; text: React.ReactNode; below?: React.ReactNode } {
  const { added = NONE, removed = NONE } = event
  const strong = (text: React.ReactNode) => <span className="font-semibold text-ink">{text}</span>
  const both = (one: string, two: string, draw: (ids: string[]) => React.ReactNode, end = "") => (
    <>
      {added.length > 0 && (
        <>
          {one} {draw(added)}
        </>
      )}
      {added.length > 0 && removed.length > 0 && " and "}
      {removed.length > 0 && (
        <>
          {two} {draw(removed)}
        </>
      )}
      {end}
    </>
  )
  const tags = (ids: string[]) =>
    ids.map((id) => {
      const label = desk.labels.find((l) => l.id === id)
      return label && <LabelPill key={id} label={label} className="me-1" />
    })
  const names = (ids: string[]) => ids.map((id, n) => [n > 0 && (n === ids.length - 1 ? " and " : ", "), <Who key={id} person={desk.person(id)} className="font-semibold" />])
  const others = (ids: string[]) => (
    <ul className="mt-1">
      {ids.map((id) => {
        const other = desk.issue(id)
        return (
          other && (
            <li key={id} className="flex min-w-0 items-center gap-1 py-1">
              <StateMark issue={other} />
              <IssueLink issue={other} number className="min-w-0 truncate text-ink underline decoration-ink-2 underline-offset-[2.8px] hover:text-(--link)" />
            </li>
          )
        )
      })}
    </ul>
  )
  const one = (ids: string[]) => ids.map((id) => desk.issue(id)).map((i) => i && <IssueLink key={i.id} issue={i} number className="font-semibold text-ink hover:text-(--link)" />)

  switch (event.what) {
    case "labels":
      return { icon: <TagIcon play="none" />, text: both("added", "removed", tags) }
    case "assignees": {
      const self = (ids: string[]) => ids.length === 1 && ids[0] === event.by
      if (self(added) && !removed.length) return { icon: <UserIcon play="none" />, text: "self-assigned this" }
      if (self(removed) && !added.length) return { icon: <UserIcon play="none" />, text: "removed their assignment" }
      return { icon: <UserIcon play="none" />, text: both("assigned", "unassigned", names) }
    }
    case "milestone": {
      const name = (id: string) => strong(desk.milestones.find((m) => m.id === id)?.title ?? "a milestone")
      if (added.length && removed.length)
        return {
          icon: <SignMark />,
          text: (
            <>
              moved this from the {name(removed[0])} milestone to {name(added[0])}
            </>
          ),
        }
      return { icon: <SignMark />, text: added.length ? <>added this to the {name(added[0])} milestone</> : <>removed this from the {name(removed[0])} milestone</> }
    }
    case "title":
      return {
        icon: <PencilIcon play="none" />,
        text: (
          <>
            changed the title <del>{event.from}</del> <ins className="text-ink no-underline">{event.to}</ins>
          </>
        ),
      }
    case "type": {
      const name = (id: string) => {
        const type = desk.types.find((t) => t.id === id)
        return type && <TypePill type={type} className="mx-0.5" />
      }
      return { icon: <TypeIcon play="none" />, text: added.length ? <>set the type to {name(added[0])}</> : <>removed the type {name(removed[0])}</> }
    }
    case "closed": {
      const by = added[0]
      const pull = desk.pulls.find((p) => p.id === by)
      if (event.reason === "duplicate") return { icon: <StopMark />, text: <>closed this as a duplicate of {one(added)}</> }
      if (event.reason === "not-planned") return { icon: <StopMark />, text: <>closed this as {strong("not planned")}</> }
      return { icon: <DoneMark />, text: pull ? <>closed this as {strong("completed")} in {strong(`#${pull.number}`)}</> : <>closed this as {strong("completed")}</> }
    }
    case "reopened":
      return { icon: <OpenMark />, text: "reopened this" }
    case "locked":
      return { icon: <LockIcon play="none" />, text: event.reason ? <>locked this as {strong(event.reason)} and limited it to the people who look after it</> : "locked this and limited it to the people who look after it" }
    case "unlocked":
      return { icon: <KeyIcon play="none" />, text: "unlocked this" }
    case "pinned":
    case "unpinned":
      return { icon: <PinIcon play="none" />, text: `${event.what} this issue` }
    case "sub-issues":
      return added.length
        ? { icon: <SubMark />, text: `added ${added.length === 1 ? "a sub-issue" : `${added.length} sub-issues`}${removed.length ? ` and removed ${removed.length}` : ""}`, below: others(added) }
        : { icon: <SubMark />, text: `removed ${removed.length === 1 ? "a sub-issue" : `${removed.length} sub-issues`}`, below: others(removed) }
    case "parent":
      return { icon: <SubMark />, text: added.length ? <>made this a sub-issue of {one(added)}</> : <>took this out of {one(removed)}</> }
    case "blocked":
      return { icon: <StopMark />, text: both("marked this as blocked by", "no longer needs", one) }
    case "project": {
      const name = (ids: string[]) => words(ids.map((id) => desk.projects.find((p) => p.id === id)?.title ?? "a project"))
      return { icon: <TableIcon play="none" />, text: both("added this to", "took this out of", (ids) => strong(name(ids))) }
    }
    case "status": {
      const project = desk.projects.find((p) => p.id === added[0])
      const name = (id?: string) => project?.statuses?.find((s) => s.id === id)?.name ?? "No status"
      return {
        icon: <TableIcon play="none" />,
        text: (
          <>
            moved this from {name(event.from)} to {strong(name(event.to))} in {strong(project?.title ?? "a project")}
          </>
        ),
      }
    }
    case "pulls": {
      const list = (ids: string[]) =>
        strong(
          words(
            ids.map((id) => {
              const pull = desk.pulls.find((p) => p.id === id)
              return pull ? `${pull.title} #${pull.number}` : "a pull request"
            })
          )
        )
      return { icon: <GitPullRequestIcon play="none" />, text: added.length ? <>linked {list(added)}, which closes this issue when it is merged</> : <>unlinked {list(removed)}</> }
    }
    case "branch":
      return { icon: <GitBranchIcon play="none" />, text: <>made the branch <code className={code}>{event.to}</code> for this</> }
    case "commit":
      return {
        icon: <GitCommitIcon play="none" />,
        text: "added a commit that mentions this",
        below: (
          <div className="mt-1.5 flex min-w-0 items-center gap-3 font-(family-name:--mono) text-[12px]">
            <span className="min-w-0 flex-1 truncate">{event.to}</span>
            <span className="shrink-0">{event.from}</span>
          </div>
        ),
      }
    case "mentioned":
      return { icon: <LinkIcon play="none" />, text: "mentioned this", below: others(added) }
    case "deleted-comment":
      return { icon: <CircleXIcon play="none" />, text: "deleted a comment" }
  }
}

/* Sub-issues */

function SubIssues({ issue }: { issue: ThreadIssue }) {
  const { act, can, issue: find } = useDesk()
  const [open, setOpen] = React.useState(true)
  const [hideDone, setHideDone] = React.useState(false)
  const [drag, setDrag] = React.useState<{ id: string; from: number; to: number; y: number; height: number } | null>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const subs = (issue.subIssues ?? NONE).flatMap((id) => find(id) ?? [])
  const done = subs.filter((s) => s.state === "closed").length
  const shown = hideDone ? subs.filter((s) => s.state === "open") : subs
  const order = shown.map((s) => s.id)

  const move = (id: string, to: number) => {
    const at = order.indexOf(id)
    if (to < 0 || to >= order.length || to === at) return
    const next = order.filter((o) => o !== id)
    next.splice(to, 0, id)
    /* The ones that are not shown keep their place. */
    let n = 0
    const full = (issue.subIssues ?? NONE).map((s) => (order.includes(s) ? next[n++] : s))
    void act.update(issue.id, { subIssues: full })
    act.say(`${find(id)?.title} is now number ${to + 1} of ${order.length}`)
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(`[data-grip="${CSS.escape(id)}"]`)?.focus())
  }

  return (
    <section id="sub-issues" aria-label="Sub-issues" className="mt-2 scroll-mt-16">
      <div className="rounded-[6px] border border-line">
        <div className={cn("sticky top-[55px] z-10 flex h-[41px] items-center gap-1 rounded-t-[5px] bg-page ps-2 pe-2 pt-[3px]", !open && "rounded-b-[5px] pb-[3px]")}>
          <button type="button" aria-expanded={open} aria-label="Show the sub-issues" onClick={() => setOpen(!open)} className={cn("grid size-7 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", tapSmall)}>
            <ChevronDownIcon play="none" className={cn("transition-transform duration-80", !open && "-rotate-90 rtl:rotate-90")} />
          </button>
          <h2 className="font-semibold">Sub-issues</h2>
          <span className="ms-1 flex h-[22px] items-center gap-1.5 rounded-full border border-line px-2 text-[12px] font-semibold text-ink-2">
            <Ring value={subs.length ? done / subs.length : 0} size={14} /> {done} of {subs.length}
          </span>
          {done > 0 && open && (
            <Tip label={hideDone ? "Show the closed ones" : "Hide the closed ones"}>
              <button
                type="button"
                aria-label="Hide the closed ones"
                aria-pressed={hideDone}
                onClick={() => setHideDone(!hideDone)}
                className={cn("ms-auto grid size-7 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring aria-pressed:bg-hover aria-pressed:text-(--link)", tapSmall)}
              >
                <FilterIcon play="none" />
              </button>
            </Tip>
          )}
        </div>
        {open && (
          <ul ref={list}>
            {shown.map((s, n) => {
              const off = drag && (drag.id === s.id ? drag.y : drag.from < n && n <= drag.to ? -drag.height : drag.to <= n && n < drag.from ? drag.height : 0)
              return (
                <SubRow
                  key={s.id}
                  issue={s}
                  style={off ? { transform: `translateY(${off}px)` } : undefined}
                  className={cn(drag && "transition-transform duration-150", drag?.id === s.id && "z-10 rounded-[6px] bg-page shadow-(--elev-pop) transition-none")}
                  grip={
                    can.edit && shown.length > 1 ? (
                      <button
                        type="button"
                        data-grip={s.id}
                        aria-label={`Move ${s.title}. Use the up and down arrow keys.`}
                        onKeyDown={(e) => {
                          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
                          e.preventDefault()
                          move(s.id, n + (e.key === "ArrowUp" ? -1 : 1))
                        }}
                        onPointerDown={(e) => {
                          if (e.button) return
                          e.currentTarget.setPointerCapture(e.pointerId)
                          const row = e.currentTarget.closest("li")!.getBoundingClientRect()
                          const start = e.clientY
                          setDrag({ id: s.id, from: n, to: n, y: 0, height: row.height })
                          e.currentTarget.onpointermove = (m) => {
                            const y = m.clientY - start
                            const to = Math.min(order.length - 1, Math.max(0, n + Math.round(y / row.height)))
                            setDrag({ id: s.id, from: n, to, y, height: row.height })
                          }
                        }}
                        onPointerUp={(e) => {
                          e.currentTarget.onpointermove = null
                          if (drag) move(drag.id, drag.to)
                          setDrag(null)
                        }}
                        onPointerCancel={(e) => {
                          e.currentTarget.onpointermove = null
                          setDrag(null)
                        }}
                        className="absolute inset-y-0 start-0 grid w-4 cursor-grab touch-none place-items-center rounded-[4px] text-ink-2 opacity-0 group-hover:opacity-100 focus-ring-inset focus-visible:opacity-100 active:cursor-grabbing pointer-coarse:opacity-100"
                      >
                        <GripVerticalIcon size={14} play="none" />
                      </button>
                    ) : undefined
                  }
                  menu={
                    can.edit && (
                      <DropdownMenu>
                        <DropdownMenuTrigger aria-label={`More for ${s.title}`} className={cn("grid size-7 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", tapSmall)}>
                          <MoreIcon play="none" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu}>
                          <DropdownMenuItem className={menuItem} onSelect={() => void act.update(s.id, s.state === "open" ? { state: "closed", reason: "completed" } : { state: "open", reason: undefined, duplicateOf: undefined })}>
                            {s.state === "open" ? <DoneMark /> : <OpenMark />} {s.state === "open" ? "Close, it is done" : "Reopen"}
                          </DropdownMenuItem>
                          <DropdownMenuItem className={menuItem} disabled={n === 0} onSelect={() => move(s.id, n - 1)}>
                            <ArrowUpIcon play="none" /> Move up
                          </DropdownMenuItem>
                          <DropdownMenuItem className={menuItem} disabled={n === shown.length - 1} onSelect={() => move(s.id, n + 1)}>
                            <ArrowDownIcon play="none" /> Move down
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className={menuLine} />
                          <DropdownMenuItem variant="destructive" className={menuItem} onSelect={() => act.setParent(s.id, null)}>
                            <CircleXIcon play="none" /> Remove sub-issue
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )
                  }
                />
              )
            })}
            {!shown.length && <li className="px-4 py-2 text-ink-2">Every sub-issue is closed.</li>}
          </ul>
        )}
      </div>
      {(can.create || can.edit) && <AddSub issue={issue} className="mt-2" />}
    </section>
  )
}

function SubRow({ issue, grip, menu, depth = 0, className, style }: { issue: ThreadIssue; grip?: React.ReactNode; menu?: React.ReactNode; depth?: number; className?: string; style?: React.CSSProperties }) {
  const { issue: find, person } = useDesk()
  const [open, setOpen] = React.useState(false)
  const subs = (issue.subIssues ?? NONE).flatMap((id) => find(id) ?? [])
  return (
    <li
      className={cn("group relative not-first:before:absolute not-first:before:end-0 not-first:before:start-[29px] not-first:before:top-0 not-first:before:h-px not-first:before:bg-line-soft", className)}
      style={style}
    >
      <div className="relative flex min-h-[33px] items-center gap-2 pe-2 hover:bg-hover max-sm:min-h-11" style={{ paddingInlineStart: 41 + depth * 24 }}>
        {grip}
        {subs.length > 0 && depth < 4 && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`Show the sub-issues of ${issue.title}`}
            onClick={() => setOpen(!open)}
            className={cn("absolute grid size-6 place-items-center rounded-[6px] text-ink-2 hover:bg-press focus-ring", tapSmall)}
            style={{ insetInlineStart: 15 + depth * 24 }}
          >
            <ChevronRightIcon play="none" className={cn("transition-transform duration-80 rtl:-scale-x-100", open && "rotate-90")} />
          </button>
        )}
        <StateMark issue={issue} />
        <IssueLink issue={issue} className="min-w-0 truncate text-ink hover:text-(--link) hover:underline" />
        <span className="-ms-1 shrink-0 text-ink-2">#{issue.number}</span>
        {subs.length > 0 && (
          <span className="flex h-5 shrink-0 items-center gap-1 rounded-full border border-line px-1.5 text-[12px] font-semibold text-ink-2">
            <Ring value={subs.filter((s) => s.state === "closed").length / subs.length} size={12} /> {subs.filter((s) => s.state === "closed").length} of {subs.length}
          </span>
        )}
        <span className="ms-auto flex shrink-0 items-center gap-3">
          {!!issue.pulls?.length && (
            <span className="flex items-center gap-1 text-[12px] text-ink-2 max-sm:hidden">
              <GitPullRequestIcon play="none" aria-label="Linked pull requests" /> {issue.pulls.length}
            </span>
          )}
          <Faces ids={issue.assignees ?? NONE} person={person} />
          {menu}
        </span>
      </div>
      {open && (
        <ul>
          {subs.map((s) => (
            <SubRow key={s.id} issue={s} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

/** The id and every one it leads to. Saved issues can hold a loop, so each is followed once. */
function reach(id: string, next: (id: string) => string[], seen = new Set<string>()) {
  if (!seen.has(id)) {
    seen.add(id)
    next(id).forEach((other) => reach(other, next, seen))
  }
  return seen
}

/** The button that makes a sub-issue, with the one for an issue that exists behind its arrow. */
function AddSub({ issue, className }: { issue: ThreadIssue; className?: string }) {
  const { after, onCloseAutoFocus } = useAfterMenu()
  const desk = useDesk()
  const { act, can } = desk
  const [making, setMaking] = React.useState(desk.panel === "sub-issue")
  const [picking, setPicking] = React.useState(false)
  /* Not what it is in already, however far up. That would make a loop. */
  const taken = new Set(picking ? [...(issue.subIssues ?? NONE), ...reach(issue.id, (id) => desk.issues.filter((i) => i.subIssues?.includes(id)).map((i) => i.id))] : NONE)
  return (
    <>
      <Picker
        anchor
        open={picking}
        onOpenChange={setPicking}
        title="Add a sub-issue"
        label="Find an issue"
        options={picking ? issueOptions(desk.issues.filter((i) => !taken.has(i.id) && i.state === "open")) : NONE}
        picked={NONE}
        multi
        onDone={(ids) => void act.update(issue.id, { subIssues: [...(issue.subIssues ?? NONE), ...ids] })}
      >
        <span className={cn("inline-flex w-fit", className)}>
          {can.create && (
            <Btn className={cn(can.edit && "rounded-e-none")} onClick={() => setMaking(true)}>
              Create sub-issue
            </Btn>
          )}
          {can.edit && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="More ways to add a sub-issue" className={cn(button, "bg-(--button) px-2 text-(--button-ink) hover:bg-(--button-hover) active:bg-(--button-press)", can.create && "rounded-s-none border-s-0")}>
                <Caret />
              </DropdownMenuTrigger>
              <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} onCloseAutoFocus={onCloseAutoFocus} data-density="comfortable" className={menu}>
                {can.create && (
                  <DropdownMenuItem className={menuItem} onSelect={() => after(() => setMaking(true))}>
                    <PlusIcon play="none" /> Create sub-issue
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className={menuItem} onSelect={() => after(() => setPicking(true))}>
                  <SearchIcon play="none" /> Add existing issue
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </span>
      </Picker>
      <Dialog open={making} onOpenChange={setMaking}>
        <DialogContent data-density="comfortable" aria-describedby={undefined} showCloseButton={false} onInteractOutside={(e) => e.preventDefault()} className={cn(dialog, "max-sm:h-dvh max-sm:max-h-none max-sm:max-w-none max-sm:rounded-none sm:max-w-[760px]")}>
          <DialogTop title={`Create a sub-issue of #${issue.number}`} />
          <div className="overflow-y-auto p-4">
            <IssueForm parent={issue.id} onCancel={() => setMaking(false)} onMade={() => setMaking(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

/* The comment at the end, and the buttons that close the issue */

const REASONS: { id: ThreadCloseReason; name: string; text: string; button: string }[] = [
  { id: "completed", name: "Close, it is done", text: "The work is finished", button: "Close issue" },
  { id: "not-planned", name: "Close, we will not do it", text: "It does not fit, or we can’t make it happen", button: "Close, we will not do it" },
  { id: "duplicate", name: "Close as a double", text: "Duplicate of another issue", button: "Close as a double" },
]

function Reply({ issue, writer }: { issue: ThreadIssue; writer: React.Ref<EditorHandle> }) {
  const { after, onCloseAutoFocus } = useAfterMenu()
  const desk = useDesk()
  const { act, can, me, drafts, panel } = desk
  const [how, setHow] = React.useState<ThreadCloseReason | null>(null)
  const [twin, setTwin] = React.useState<string | null>(null)
  const [finding, setFinding] = React.useState(false)
  const [round, setRound] = React.useState(0)
  const [menuOpen, setMenuOpen] = React.useState(panel === "close")
  const closed = issue.state === "closed"
  const reason = REASONS.find((r) => r.id === (how ?? "completed"))!
  const reopen = closed && !how

  const post = async (text: string) => {
    const body = text.trim()
    if (!body) return true
    drafts.delete(issue.id)
    setRound((n) => n + 1)
    if (await act.comment(issue.id, body)) return true
    /* It did not get through, so the words come back, above what was written since. */
    const since = drafts.get(issue.id)
    drafts.set(issue.id, since?.trim() ? `${body}\n\n${since}` : text)
    setRound((n) => n + 1)
    return false
  }
  const turn = async (text: string) => {
    if (reason.id === "duplicate" && !reopen && !twin) return setFinding(true)
    if (!(await post(text))) return
    setHow(null)
    setTwin(null)
    void act.update(issue.id, reopen ? { state: "open", reason: undefined, duplicateOf: undefined } : { state: "closed", reason: reason.id, duplicateOf: reason.id === "duplicate" ? twin! : undefined })
  }

  return (
    <section aria-labelledby="reply" className="relative mt-4 border-t-2 border-line-soft pt-4">
      <div className="mb-2 flex items-center gap-2">
        {me && <Face person={me} size={24} />}
        <h2 id="reply" className="font-semibold">
          Add a comment
        </h2>
        {issue.locked && (
          <span className="ms-auto flex items-center gap-1 text-[12px] text-ink-2">
            <LockIcon size={14} play="none" /> Locked. Only the people who look after the project can comment.
          </span>
        )}
      </div>
      <Editor
        key={round}
        ref={writer}
        label="Comment"
        start={drafts.get(issue.id) ?? ""}
        placeholder="Say what you think. Markdown works here"
        preview={panel === "preview" && !round}
        autoFocus={round > 0}
        onText={(text) => (text ? drafts.set(issue.id, text) : drafts.delete(issue.id))}
        onSend={(text) => void post(text)}
        onSendAlt={can.edit ? (text) => void turn(text) : undefined}
        footer={(text, send) => (
          <>
            {can.edit && (
              <Picker
                anchor
                open={finding}
                onOpenChange={setFinding}
                title="Duplicate of"
                label="Find the first issue"
                options={finding ? issueOptions(desk.issues.filter((i) => i.id !== issue.id)) : NONE}
                picked={twin ? [twin] : NONE}
                onDone={([id]) => {
                  if (!id) return
                  setHow("duplicate")
                  setTwin(id)
                }}
              >
                <span className="flex min-w-0">
                  <Btn className="min-w-0 rounded-e-none" onClick={() => void turn(text)}>
                    <span className="flex max-sm:hidden">{reopen ? <OpenMark className="text-(--go-ink)" /> : reason.id === "completed" ? <DoneMark className="text-(--done-ink)" /> : <StopMark className="text-ink-2" />}</span>
                    <span className="truncate">
                      {reopen ? (text.trim() ? "Reopen with comment" : "Reopen issue") : reason.id === "duplicate" && twin ? `Close as a double of #${desk.issue(twin)?.number}` : reason.id === "completed" && text.trim() ? "Close with comment" : reason.button}
                    </span>
                  </Btn>
                  <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                    <DropdownMenuTrigger aria-label="How to close it" className={cn(button, "rounded-s-none border-s-0 bg-(--button) px-2 text-(--button-ink) hover:bg-(--button-hover) active:bg-(--button-press)")}>
                      <Caret />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" onCloseAutoFocus={onCloseAutoFocus} className={cn(menu, "w-[290px]")}>
                      {REASONS.filter((r) => !closed || r.id !== (issue.reason ?? "completed") || r.id === "duplicate").map((r) => (
                        <DropdownMenuItem
                          key={r.id}
                          className={cn(menuItem, "items-start")}
                          onSelect={() => {
                            if (r.id === "duplicate") return after(() => setFinding(true))
                            setHow(r.id === "completed" && !closed ? null : r.id)
                            setTwin(null)
                          }}
                        >
                          <CheckIcon play="none" className={cn("mt-0.5", (reopen || r.id !== reason.id) && "invisible")} />
                          <span className="mt-0.5 flex">{r.id === "completed" ? <DoneMark className="text-(--done-ink)!" /> : <StopMark />}</span>
                          <span>
                            {r.name}
                            <span className="block text-[12px] leading-[18px] text-ink-2">{r.text}</span>
                          </span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </span>
              </Picker>
            )}
            <Btn look="go" disabled={!text.trim()} onClick={send}>
              Comment
            </Btn>
          </>
        )}
      />
    </section>
  )
}

/* The column of settings */

function Side({ issue }: { issue: ThreadIssue }) {
  const desk = useDesk()
  const { act, can, me } = desk
  const [ask, setAsk] = React.useState<"delete" | "lock" | "news" | null>(null)
  const news = issue.news ?? "none"
  const people = [...new Set([issue.author, ...(issue.assignees ?? NONE), ...(issue.timeline ?? NONE).flatMap((e) => (e.kind === "comment" ? e.author : NONE))])]
  const again = () => act.go("new", { draft: { title: issue.title, body: issue.body, labels: issue.labels, assignees: issue.assignees, type: issue.type, milestone: issue.milestone, projects: issue.projects } })
  const rows: [icon: React.ReactNode, text: string, run: () => void, danger?: boolean][] = [
    ...(can.create ? [[<CopyIcon key="i" play="none" />, "Duplicate issue", again] as [React.ReactNode, string, () => void]] : []),
    ...(can.edit
      ? ([
          [issue.locked ? <KeyIcon key="i" play="none" /> : <LockIcon key="i" play="none" />, issue.locked ? "Unlock conversation" : "Lock conversation", () => setAsk("lock")],
          [<PinIcon key="i" play="none" />, issue.pinned ? "Unpin issue" : "Pin issue", () => void act.update(issue.id, { pinned: !issue.pinned })],
        ] as [React.ReactNode, string, () => void][])
      : []),
    ...(can.remove ? [[<TrashIcon key="i" play="none" />, "Delete issue", () => setAsk("delete"), true] as [React.ReactNode, string, () => void, boolean]] : []),
  ]

  return (
    <aside aria-label="Settings of the issue" className="w-full shrink-0 text-[12px] leading-[18px] md:w-[256px] md:px-2 lg:w-[296px]">
      <Fields values={issue} exclude={issue.id} onChange={can.edit ? (changes) => void act.update(issue.id, changes) : undefined} />
      <Relations issue={issue} />
      <Development issue={issue} />
      {me && can.edit && (
        <Section
          title="Notifications"
          end={
            <button type="button" onClick={() => setAsk("news")} className={cn("rounded-[3px] text-ink-2 hover:text-(--link) focus-ring", tapSmall)}>
              Customize
            </button>
          }
        >
          <Btn className="h-7 w-full max-sm:h-10" onClick={() => void act.update(issue.id, { news: news === "none" ? "all" : "none" })}>
            {news === "none" ? <BellIcon play="none" className="text-ink-2" /> : <BellOffIcon play="none" className="text-ink-2" />}
            {news === "none" ? "Subscribe" : "Unsubscribe"}
          </Btn>
          <p className="mt-2 text-ink-2">
            {news === "all" ? "You hear about everything that happens here." : news === "state" ? "You only hear when this is closed or opened again." : "You only hear when somebody mentions you."}
          </p>
        </Section>
      )}
      <Section title="Participants">
        <ul className="flex flex-wrap gap-1 pt-1">
          {people.map((id) => (
            <li key={id} className="flex">
              <Face person={desk.person(id)} size={20} named />
            </li>
          ))}
        </ul>
      </Section>
      {rows.length > 0 && (
        <ul className="py-2">
          {rows.map(([icon, text, run, danger], n) => (
            <li key={n}>
              <button type="button" onClick={run} className={cn("flex h-7 w-full items-center gap-2 rounded-[6px] text-start font-normal hover:text-(--link) focus-ring max-sm:h-10 [&_svg]:mx-0.5", danger ? "text-(--danger-ink) hover:text-(--danger-ink) hover:underline" : "[&_svg]:text-ink-2")}>
                {icon}
                {text}
              </button>
            </li>
          ))}
        </ul>
      )}
      <Confirm
        open={ask === "delete"}
        onOpenChange={(o) => !o && setAsk(null)}
        title="Delete this issue?"
        text={`#${issue.number} and its comments are gone for everybody. This cannot be undone.`}
        action="Delete this issue"
        onYes={() => void act.remove(issue.id).then((ok) => ok && act.go("list"))}
      />
      <Confirm
        open={ask === "lock"}
        onOpenChange={(o) => !o && setAsk(null)}
        title={issue.locked ? "Unlock this conversation?" : "Lock this conversation?"}
        text={issue.locked ? "Everybody can comment here again." : "Other people cannot add comments until you unlock it. The ones who look after the project still can."}
        action={issue.locked ? "Unlock" : "Lock"}
        calm
        onYes={() => void act.update(issue.id, { locked: !issue.locked })}
      />
      <NewsDialog open={ask === "news"} onOpenChange={(o) => !o && setAsk(null)} value={news} onSave={(value) => void act.update(issue.id, { news: value })} />
    </aside>
  )
}

const NEWS = [
  ["none", "Not subscribed", "Only hear when you take part or somebody mentions you."],
  ["all", "Subscribed", "Hear about everything that happens here."],
  ["state", "Closed and reopened", "Only hear when this is closed or opened again."],
] as const

function NewsDialog({ open, onOpenChange, value, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; value: "all" | "state" | "none"; onSave: (value: "all" | "state" | "none") => void }) {
  const [pick, setPick] = React.useState(value)
  const [was, setWas] = React.useState(open)
  if (was !== open) {
    setWas(open)
    setPick(value)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-density="comfortable" aria-describedby={undefined} showCloseButton={false} className={cn(dialog, "sm:max-w-[440px]")}>
        <DialogTop title="Notifications" />
        <RadioGroup value={pick} onValueChange={(v) => setPick(v as typeof pick)} aria-label="Notifications" className="gap-0 p-2">
          {NEWS.map(([id, name, text]) => (
            <label key={id} className="flex cursor-pointer gap-2 rounded-[6px] p-2 hover:bg-hover">
              <RadioGroupItem value={id} className="mt-0.5" />
              <span>
                <span className="font-semibold">{name}</span>
                <span className="block text-[12px] leading-[18px] text-ink-2">{text}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
        <div className="flex justify-end gap-2 p-4 pt-2">
          <Btn onClick={() => onOpenChange(false)}>Cancel</Btn>
          <Btn
            look="go"
            onClick={() => {
              if (pick !== value) onSave(pick)
              onOpenChange(false)
            }}
          >
            Save
          </Btn>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** One part of the column: a name, what is set, and a line under it. */
function Section({ title, end, children }: { title: React.ReactNode; end?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border-b border-line-soft pt-[7px] pb-[14px] first:-mt-2">
      <div className="flex h-8 items-center justify-between gap-2 font-semibold text-ink-2">
        {typeof title === "string" ? <h3>{title}</h3> : title}
        {end && <span className="font-normal">{end}</span>}
      </div>
      <div className="mt-0.5 text-ink-2">{children}</div>
    </section>
  )
}

/** The name with its gear. The whole line opens the panel. */
const gear = "group -mx-2 flex h-8 w-[calc(100%+16px)] items-center justify-between rounded-[6px] px-2 text-start font-semibold text-ink-2 hover:bg-hover hover:text-(--link) focus-ring-inset data-[state=open]:text-(--link) max-sm:h-10"
const Gear = ({ children }: { children: string }) => (
  <>
    {children}
    <SettingsIcon play="none" />
  </>
)

/** Assignees, labels, type, projects and milestone. The page of an issue and the one that makes a new one both have it. */
function Fields({ values, exclude, onChange }: { values: ThreadIssueChanges; exclude?: string; onChange?: (changes: ThreadIssueChanges) => void }) {
  const desk = useDesk()
  const { me, people, labels, types, projects, milestones, person, panel } = desk
  const first = !!exclude
  const [labelsOpen, setLabelsOpen] = React.useState(first && panel === "labels")
  const [peopleOpen, setPeopleOpen] = React.useState(first && panel === "assignees")
  const assignees = values.assignees ?? NONE
  const own = labels.filter((l) => values.labels?.includes(l.id))
  const type = types.find((t) => t.id === values.type)
  const milestone = milestones.find((m) => m.id === values.milestone)
  const mine = values.projects ?? NONE

  return (
    <>
      <Section
        title={
          onChange ? (
            <Picker
              open={peopleOpen}
              onOpenChange={setPeopleOpen}
              title="Who works on this? Up to 10 people"
              label="Filter assignees"
              multi
              max={10}
              options={people.map((p) => ({ id: p.id, words: `${p.login} ${p.name}`, lead: <Face person={p} size={20} />, text: p.login, note: p.name }))}
              picked={assignees}
              onDone={(ids) => onChange({ assignees: ids })}
            >
              <button type="button" data-key="a" className={gear}>
                <Gear>Assignees</Gear>
              </button>
            </Picker>
          ) : (
            "Assignees"
          )
        }
      >
        {assignees.length ? (
          <ul className="flex flex-col gap-1">
            {assignees.map((id) => (
              <li key={id} className="flex items-center gap-1.5">
                <Face person={person(id)} size={20} />
                <Who person={person(id)} className="font-semibold" />
              </li>
            ))}
          </ul>
        ) : (
          <>
            No one
            {onChange && me && (
              <>
                {" - "}
                <button type="button" className={cn(link, tap)} onClick={() => onChange({ assignees: [me.id] })}>
                  Assign yourself
                </button>
              </>
            )}
          </>
        )}
      </Section>
      <Section
        title={
          onChange ? (
            <Picker
              open={labelsOpen}
              onOpenChange={setLabelsOpen}
              title="Labels for this issue"
              label="Filter labels"
              multi
              options={labels.map((l) => ({ id: l.id, words: `${l.name} ${l.description ?? ""}`, lead: <span className="mt-[3px] size-3.5 shrink-0 self-start rounded-full" style={{ background: l.color }} />, text: l.name, below: l.description }))}
              picked={values.labels ?? NONE}
              onDone={(ids) => onChange({ labels: ids })}
            >
              <button type="button" data-key="l" className={gear}>
                <Gear>Labels</Gear>
              </button>
            </Picker>
          ) : (
            "Labels"
          )
        }
      >
        {own.length ? (
          <ul className="flex flex-wrap gap-1 pt-0.5">
            {own.map((l) => (
              <li key={l.id} className="flex max-w-full">
                <LabelPill label={l} />
              </li>
            ))}
          </ul>
        ) : (
          "No labels"
        )}
      </Section>
      {types.length > 0 && (
        <Section
          title={
            onChange ? (
              <Picker
                title="Select a type"
                label="Filter types"
                options={types.map((t) => ({ id: t.id, words: t.name, lead: <span className="mt-[3px] size-3.5 shrink-0 self-start rounded-full" style={{ background: t.color }} />, text: t.name, below: t.description }))}
                picked={values.type ? [values.type] : NONE}
                onDone={([id]) => onChange({ type: id })}
              >
                <button type="button" data-key="t" className={gear}>
                  <Gear>Type</Gear>
                </button>
              </Picker>
            ) : (
              "Type"
            )
          }
        >
          {type ? <TypePill type={type} /> : "No type"}
        </Section>
      )}
      {projects.length > 0 && (
        <Section
          title={
            onChange ? (
              <Picker
                title="Select projects"
                label="Filter projects"
                multi
                options={projects.map((p) => ({ id: p.id, words: p.title, lead: <TableIcon play="none" className="text-ink-2" />, text: p.title }))}
                picked={mine.map((p) => p.id)}
                onDone={(ids) => onChange({ projects: ids.map((id) => mine.find((p) => p.id === id) ?? { id }) })}
              >
                <button type="button" data-key="p" className={gear}>
                  <Gear>Projects</Gear>
                </button>
              </Picker>
            ) : (
              "Projects"
            )
          }
        >
          {mine.length ? (
            <ul className="flex flex-col gap-2">
              {mine.map((p) => {
                const project = projects.find((o) => o.id === p.id)
                if (!project) return null
                const status = project.statuses?.find((s) => s.id === p.status)
                return (
                  <li key={p.id} className="rounded-[6px] border border-line p-2">
                    <div className="flex items-center gap-1.5 font-semibold text-ink">
                      <TableIcon play="none" className="shrink-0 text-ink-2" />
                      <span className="truncate">{project.title}</span>
                    </div>
                    {project.statuses && (
                      <div className="mt-1 flex items-center gap-2">
                        Status
                        <DropdownMenu>
                          <DropdownMenuTrigger disabled={!onChange} aria-label={`Status in ${project.title}, ${status?.name ?? "not set"}`} className={cn("flex h-6 items-center gap-1.5 rounded-[6px] px-1.5 text-ink enabled:hover:bg-hover focus-ring", tapSmall)}>
                            <span className="size-2 rounded-full" style={{ background: status?.color ?? "var(--edge)" }} />
                            {status?.name ?? "Choose one"}
                            {onChange && <Caret className="text-ink-2" />}
                          </DropdownMenuTrigger>
                          <DropdownMenuContent collisionPadding={8} align="start" sideOffset={4} data-density="comfortable" className={menu}>
                            <DropdownMenuRadioGroup value={p.status ?? ""} onValueChange={(value) => onChange?.({ projects: mine.map((o) => (o.id === p.id ? { ...o, status: value } : o)) })}>
                              {project.statuses.map((s) => (
                                <DropdownMenuRadioItem key={s.id} value={s.id} className={cn(menuItem, "pe-8")}>
                                  <span className="size-2 rounded-full" style={{ background: s.color }} />
                                  {s.name}
                                </DropdownMenuRadioItem>
                              ))}
                            </DropdownMenuRadioGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            "No projects"
          )}
        </Section>
      )}
      <Section
        title={
          onChange ? (
            <Picker
              title="Set the milestone"
              label="Filter milestones"
              options={milestones.map((m) => ({ id: m.id, words: m.title, lead: <SignMark className="mt-0.5 self-start text-ink-2" />, text: m.title, below: dueWords(m, desk.clock) }))}
              picked={values.milestone ? [values.milestone] : NONE}
              onDone={([id]) => onChange({ milestone: id })}
            >
              <button type="button" data-key="m" className={gear}>
                <Gear>Milestone</Gear>
              </button>
            </Picker>
          ) : (
            "Milestone"
          )
        }
      >
        {milestone ? (
          <div className="flex gap-2">
            <Ring value={(milestone.progress ?? 0) / 100} size={16} className="mt-0.5 shrink-0" />
            <div className="min-w-0">
              <div className="text-[14px] leading-5 font-semibold text-ink">{milestone.title}</div>
              <div className={cn(isLate(milestone, desk.clock) && "text-(--danger-ink)")}>{dueWords(milestone, desk.clock)}</div>
            </div>
          </div>
        ) : (
          "No milestone"
        )}
      </Section>
    </>
  )
}

function Relations({ issue }: { issue: ThreadIssue }) {
  const { after, onCloseAutoFocus } = useAfterMenu()
  const desk = useDesk()
  const { act, can, issues } = desk
  const [picking, setPicking] = React.useState<"parent" | "by" | "blocks" | null>(null)
  const [last, setLast] = React.useState<"parent" | "by" | "blocks">("parent")
  const parent = desk.parentOf(issue.id)
  const by = issue.blockedBy ?? NONE
  const blocks = issues.filter((i) => i.blockedBy?.includes(issue.id)).map((i) => i.id)
  const ask = (what: "parent" | "by" | "blocks") => {
    setLast(what)
    after(() => setPicking(what))
  }
  const barred = new Set(last === "parent" ? reach(issue.id, (id) => desk.issue(id)?.subIssues ?? NONE) : [issue.id])
  const groups: [string, string[]][] = [
    ["Parent", parent ? [parent.id] : []],
    ["Blocked by", by],
    ["Blocking", blocks],
  ]
  const set = groups.filter(([, ids]) => ids.length)

  return (
    <Section
      title={
        can.edit ? (
          <Picker
            key={last}
            anchor
            open={picking !== null}
            onOpenChange={(o) => !o && setPicking(null)}
            title={last === "parent" ? "Select a parent issue" : last === "by" ? "This issue is blocked by" : "This issue is blocking"}
            label="Find an issue"
            multi={last !== "parent"}
            options={picking ? issueOptions(issues.filter((i) => !barred.has(i.id) && (i.state === "open" || by.includes(i.id) || i.id === parent?.id))) : NONE}
            picked={last === "parent" ? (parent ? [parent.id] : NONE) : last === "by" ? by : blocks}
            onDone={(ids) => {
              if (last === "parent") return act.setParent(issue.id, ids[0] ?? null)
              if (last === "by") return void act.update(issue.id, { blockedBy: ids })
              for (const id of ids) if (!blocks.includes(id)) void act.update(id, { blockedBy: [...(desk.issue(id)?.blockedBy ?? NONE), issue.id] })
              for (const id of blocks) if (!ids.includes(id)) void act.update(id, { blockedBy: desk.issue(id)?.blockedBy?.filter((b) => b !== issue.id) })
            }}
          >
            <div className="w-full">
              <DropdownMenu>
                <DropdownMenuTrigger className={gear}>
                  <Gear>Relationships</Gear>
                </DropdownMenuTrigger>
                <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" onCloseAutoFocus={onCloseAutoFocus} className={menu}>
                  <DropdownMenuItem className={menuItem} onSelect={() => ask("parent")}>
                    <SubMark /> {parent ? "Change or remove the parent" : "Add a parent"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className={menuItem} onSelect={() => ask("by")}>
                    <StopMark /> {by.length ? "Change what blocks it" : "Mark as blocked by"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className={menuItem} onSelect={() => ask("blocks")}>
                    <TriangleAlertIcon play="none" /> {blocks.length ? "Change what it blocks" : "Mark as blocking"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Picker>
        ) : (
          "Relationships"
        )
      }
    >
      {set.length
        ? set.map(([name, ids]) => (
            <div key={name} className="not-first:mt-2">
              <div className="mb-0.5">{name}</div>
              <ul>
                {ids.map((id) => {
                  const other = desk.issue(id)
                  return (
                    other && (
                      <li key={id} className="flex items-start gap-1.5 py-0.5">
                        <StateMark issue={other} className="mt-px shrink-0" />
                        <span className="min-w-0">
                          <IssueLink issue={other} className="font-semibold text-ink hover:text-(--link)" /> <span>#{other.number}</span>
                        </span>
                      </li>
                    )
                  )
                })}
              </ul>
            </div>
          ))
        : "None yet"}
    </Section>
  )
}

function Development({ issue }: { issue: ThreadIssue }) {
  const { act, can, pulls, repo } = useDesk()
  const [branch, setBranch] = React.useState(false)
  const top = React.useRef<HTMLButtonElement>(null)
  const own = (issue.pulls ?? NONE).flatMap((id) => pulls.find((p) => p.id === id) ?? [])
  return (
    <Section
      title={
        can.edit && pulls.length > 0 ? (
          <Picker
            title="Link a pull request"
            hint="Merging it closes this issue."
            label="Find a pull request"
            multi
            options={pulls.map((p) => ({ id: p.id, words: `${p.title} #${p.number}`, lead: <PullMark pull={p} className="mt-0.5 self-start" />, text: p.title, below: `#${p.number}` }))}
            picked={issue.pulls ?? NONE}
            onDone={(ids) => void act.update(issue.id, { pulls: ids })}
          >
            <button ref={top} type="button" className={gear}>
              <Gear>Development</Gear>
            </button>
          </Picker>
        ) : (
          "Development"
        )
      }
    >
      {(own.length > 0 || issue.branch) && (
        <ul className="flex flex-col gap-1.5">
          {own.map((p) => (
            <li key={p.id} className="flex items-start gap-1.5">
              <PullMark pull={p} className="mt-px shrink-0" />
              <span className="min-w-0">
                <a href={`/pulls/${p.number}`} onClick={(e) => act.leave(e, `/pulls/${p.number}`)} className="rounded-[3px] font-semibold text-ink hover:text-(--link) hover:underline focus-ring">
                  {p.title}
                </a>
                <span className="block">
                  {repo}#{p.number}
                </span>
              </span>
            </li>
          ))}
          {issue.branch && (
            <li className="flex items-center gap-1.5">
              <GitBranchIcon play="none" className="shrink-0" />
              <code className={cn(code, "min-w-0 truncate text-[12px] text-ink")}>{issue.branch}</code>
              <CopyButton label="Copy the name" text={() => issue.branch!} what="Branch name" small />
            </li>
          )}
        </ul>
      )}
      {can.edit && !issue.branch && !own.length && (
        <>
          <button type="button" onClick={() => setBranch(true)} className={cn(link, tap)}>
            Create a branch
          </button>{" "}
          for this issue{pulls.length > 0 && " or link a pull request"}.
        </>
      )}
      {can.edit && !issue.branch && own.length > 0 && (
        <button type="button" onClick={() => setBranch(true)} className={cn(link, "mt-2", tap)}>
          Create a branch
        </button>
      )}
      {!can.edit && !own.length && !issue.branch && "No code for this yet"}
      {branch && (
        <BranchDialog
          issue={issue}
          onClose={() => {
            setBranch(false)
            /* The button that opened it is gone once there is a branch. */
            if (issue.branch) requestAnimationFrame(() => top.current?.focus())
          }}
        />
      )}
    </Section>
  )
}

function BranchDialog({ issue, onClose }: { issue: ThreadIssue; onClose: () => void }) {
  const { act } = useDesk()
  const [name, setName] = React.useState(() => `${issue.number}-${issue.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48).replace(/-[^-]*$/, (end) => (issue.title.length > 48 ? "" : end)).replace(/^-|-$/g, "")}`)
  const [busy, setBusy] = React.useState(false)
  const [made, setMade] = React.useState(false)
  const bad = !/^[\w./-]+$/.test(name) || /\.\.|\/$|^[/.-]/.test(name)
  const lines = `git fetch origin\ngit checkout ${name}`
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent data-density="comfortable" aria-describedby={undefined} showCloseButton={false} className={cn(dialog, "sm:max-w-[480px]")}>
        <DialogTop title={made ? "Get the branch" : "Start a branch"} />
        {made ? (
          <div className="p-4">
            <p>Run this in the folder of the project.</p>
            <div className="relative mt-2 rounded-[6px] bg-canvas p-4 pe-12 font-(family-name:--mono) text-[11.9px] leading-[17.25px] break-all whitespace-pre-wrap">
              {lines}
              <CopyButton label="Copy" text={() => lines} what="Commands" className="absolute end-2 top-2" />
            </div>
            <div className="mt-4 flex justify-end">
              <Btn onClick={onClose}>Done</Btn>
            </div>
          </div>
        ) : (
          <form
            className="p-4"
            onSubmit={async (e) => {
              e.preventDefault()
              if (bad || busy) return
              setBusy(true)
              const ok = await act.update(issue.id, { branch: name })
              setBusy(false)
              if (ok) setMade(true)
            }}
          >
            <label htmlFor="branch" className="mb-1 block font-semibold">
              Branch name
            </label>
            <input id="branch" autoFocus value={name} onChange={(e) => setName(e.target.value)} aria-invalid={bad} aria-describedby="branch-help" className={field} autoComplete="off" spellCheck={false} />
            <p id="branch-help" className={cn("mt-1 text-[12px]", bad ? "text-(--danger-ink)" : "text-ink-2")}>
              {bad ? "Use letters, numbers, dashes, dots and slashes, with no spaces." : "It starts from the main branch."}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Btn onClick={onClose}>Cancel</Btn>
              <Btn look="go" type="submit" disabled={bad} busy={busy}>
                Create branch
              </Btn>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

/* The panel people pick from */

type Option = { id: string; /** What typing finds it by. */ words: string; lead?: React.ReactNode; text: React.ReactNode; note?: React.ReactNode; below?: React.ReactNode }

const issueOptions = (issues: ThreadIssue[]): Option[] =>
  issues.map((i) => ({ id: i.id, words: `${i.title} #${i.number}`, lead: <StateMark issue={i} className="mt-0.5 self-start" />, text: i.title, note: `#${i.number}` }))

/**
 * A list with a filter. Several can be ticked, and they are saved together when
 * it closes. With one to choose it closes at once, and choosing it again clears it.
 */
function Picker({
  title,
  hint,
  label,
  options,
  picked,
  multi = false,
  max,
  onDone,
  children,
  anchor = false,
  open: given,
  onOpenChange,
}: {
  title: string
  hint?: string
  label: string
  options: Option[]
  picked: string[]
  multi?: boolean
  max?: number
  onDone: (ids: string[]) => void
  children: React.ReactElement
  /** The child only says where the panel goes. Something else opens it. */
  anchor?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [own, setOwn] = React.useState(false)
  const open = given ?? own
  const draft = React.useRef<string[]>(picked)
  const place = React.useRef<HTMLDivElement>(null)
  const change = (next: boolean) => {
    setOwn(next)
    onOpenChange?.(next)
    if (!next && multi && !sameIds(draft.current, picked)) onDone(draft.current)
  }
  return (
    <Popover open={open} onOpenChange={change}>
      {anchor ? (
        <PopoverAnchor ref={place} asChild>
          {children}
        </PopoverAnchor>
      ) : (
        <PopoverTrigger asChild>{children}</PopoverTrigger>
      )}
      <PopoverContent
        align="end"
        sideOffset={4}
        aria-label={title}
        data-density="comfortable"
        className={cn(pop, "flex w-80 flex-col overflow-hidden")}
        onCloseAutoFocus={(e) => {
          if (!anchor) return
          e.preventDefault()
          place.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus()
        }}
      >
        <PickerList
          title={title}
          hint={hint}
          label={label}
          options={options}
          picked={picked}
          multi={multi}
          max={max}
          onDraft={(ids) => (draft.current = ids)}
          onPick={(id) => {
            change(false)
            onDone(picked.includes(id) ? [] : [id])
          }}
          onClose={() => change(false)}
        />
      </PopoverContent>
    </Popover>
  )
}

const SHOWN = 60

function PickerList({
  title,
  hint,
  label,
  options,
  picked,
  multi,
  max = Infinity,
  onDraft,
  onPick,
  onClose,
}: {
  title: string
  hint?: string
  label: string
  options: Option[]
  picked: string[]
  multi: boolean
  max?: number
  onDraft: (ids: string[]) => void
  onPick: (id: string) => void
  onClose: () => void
}) {
  const [text, setText] = React.useState("")
  const [on, setOn] = React.useState(picked)
  const [at, setAt] = React.useState(0)
  const list = React.useRef<HTMLUListElement>(null)
  const id = React.useId()
  /* The ones that are set come first, and stay there while the panel is open. */
  const [first] = React.useState(() => new Set(picked))
  React.useEffect(() => {
    onDraft(picked)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const typed = text.trim().toLowerCase()
  const found = options.filter((o) => !typed || o.words.toLowerCase().includes(typed))
  const shown = [...found.filter((o) => first.has(o.id)), ...found.filter((o) => !first.has(o.id))].slice(0, SHOWN)
  const now = Math.min(at, shown.length - 1)

  const choose = (option: Option) => {
    if (!multi) return onPick(option.id)
    const has = on.includes(option.id)
    if (!has && on.length >= max) return
    const next = has ? on.filter((o) => o !== option.id) : [...on, option.id]
    setOn(next)
    onDraft(next)
  }
  const go = (to: number) => {
    const next = Math.max(0, Math.min(shown.length - 1, to))
    setAt(next)
    list.current?.children[next]?.scrollIntoView({ block: "nearest" })
  }

  return (
    <>
      <div className="flex items-start gap-2 px-4 pt-3 pb-2">
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">{title}</h2>
          {hint && <p className="text-[12px] leading-[18px] text-ink-2">{hint}</p>}
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className={cn("-me-2 -mt-1 grid size-7 shrink-0 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", tapSmall)}>
          <XIcon play="none" />
        </button>
      </div>
      <div className="px-2 pb-2">
        <div className="relative">
          <SearchIcon play="none" className="pointer-events-none absolute inset-y-0 start-2 my-auto text-ink-2" />
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-activedescendant={now >= 0 ? `${id}-${now}` : undefined}
            aria-label={label}
            placeholder={label}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setAt(0)
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return
              const step = { ArrowDown: now + 1, ArrowUp: now - 1, PageDown: now + 6, PageUp: now - 6 }[e.key]
              if (step !== undefined) {
                e.preventDefault()
                return go(step)
              }
              if (e.key === "Enter" && !(e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                if (shown[now]) choose(shown[now])
              } else if (e.key === "Enter") onClose()
            }}
            className={cn(field, "ps-8")}
          />
        </div>
      </div>
      {shown.length ? (
        <ul ref={list} id={`${id}-list`} role="listbox" aria-label={title} aria-multiselectable={multi || undefined} className="max-h-[min(300px,50dvh)] min-h-0 overflow-y-auto overscroll-contain border-t border-line-soft p-2">
          {shown.map((o, n) => {
            const has = on.includes(o.id)
            return (
              <li
                key={o.id}
                id={`${id}-${n}`}
                role="option"
                aria-selected={has}
                onPointerMove={() => n !== now && setAt(n)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(o)}
                className={cn("flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-2 py-1.5 select-none max-sm:min-h-11", n === now && "bg-hover")}
              >
                {multi ? <Tick on={has} className={cn(o.below && "mt-0.5 self-start")} /> : <CheckIcon play="none" className={cn("shrink-0", !has && "invisible", o.below && "mt-0.5 self-start")} />}
                {o.lead}
                <span className="min-w-0 flex-1 leading-5 [overflow-wrap:anywhere]">
                  {o.text} {o.note && <span className="text-ink-2">{o.note}</span>}
                  {o.below && <span className="block text-[12px] leading-[18px] text-ink-2">{o.below}</span>}
                </span>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="border-t border-line-soft px-4 py-8 text-center">
          <p className="font-semibold">Nothing matches</p>
          <p className="text-[12px] text-ink-2">Try other words.</p>
        </div>
      )}
      <p role="status" className="sr-only">
        {shown.length} found{multi && `, ${on.length} picked`}
      </p>
    </>
  )
}

/** The picture of a tick box, for a row that is the control itself. The tick is wiped in from the start. */
function Tick({ on, className }: { on: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-4 shrink-0 place-items-center rounded-[3px] border transition-colors duration-80", on ? "border-(--brand) bg-(--brand) text-white" : "border-edge bg-field", className)}>
      <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" className={cn("transition-[clip-path] duration-80 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none", on ? "[clip-path:inset(0)]" : "[clip-path:inset(12px_0_0_0)]")}>
        <path d="M2.2 6.4 4.8 9l5-5.6" />
      </svg>
    </span>
  )
}

/* The editor */

type EditorHandle = { /** Puts text at the end and goes there. */ add: (text: string) => void }
type Suggest = { kind: string; from: number; word: string; top: number; start: number; above: boolean }
type Choice = { id: string; row: React.ReactNode; put: string; /** Where the cursor goes, counted from the end of what is put. */ back?: number }

const SNIPPETS: { id: string; name: string; text: string; put: string; back?: number }[] = [
  { id: "code", name: "Code block", text: "Keeps every space", put: "```\n\n```\n", back: 5 },
  { id: "tasks", name: "Task list", text: "Lines people can tick", put: "- [ ] " },
  { id: "table", name: "Table", text: "Two columns and two rows", put: "| Name | Value |\n| --- | --- |\n|  |  |\n|  |  |\n", back: 20 },
  { id: "note", name: "Note", text: "A box that stands out", put: "> [!NOTE]\n> " },
  { id: "warning", name: "Warning", text: "A box for what can go wrong", put: "> [!WARNING]\n> " },
  { id: "line", name: "Line", text: "Parts one thing from the next", put: "---\n\n" },
]

const TOOLS = ["heading", "bold", "italic", "quote", "code", "link", "bullet", "number", "task", "mention", "refer"] as const

function Editor({
  ref,
  label,
  start = "",
  placeholder = "Leave a comment",
  autoFocus = false,
  minHeight = 100,
  preview: startPreview = false,
  className,
  onText,
  onSend,
  onSendAlt,
  onCancel,
  footer,
}: {
  ref?: React.Ref<EditorHandle>
  label: string
  start?: string
  placeholder?: string
  autoFocus?: boolean
  minHeight?: number
  preview?: boolean
  className?: string
  onText?: (text: string) => void
  onSend: (text: string) => void
  /** What ⌘ ⇧ Enter does. */
  onSendAlt?: (text: string) => void
  onCancel?: () => void
  /** The buttons at the end. Without it the row for files is under the box. */
  footer?: (text: string, send: () => void) => React.ReactNode
}) {
  const { onUpload, people, issues, pulls, replies } = useDesk()
  const [text, setText] = React.useState(start)
  const [preview, setPreview] = React.useState(startPreview)
  const [suggest, setSuggest] = React.useState<Suggest | null>(null)
  const [at, setAt] = React.useState(0)
  const [over, setOver] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const [busy, setBusy] = React.useState(0)
  const [spot, setSpot] = React.useState(0)
  const area = React.useRef<HTMLTextAreaElement>(null)
  const files = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const write = (next: string) => {
    setText(next)
    onText?.(next)
  }
  const send = () => text.trim() && onSend(text)

  /* The browser does the typing, so its own undo takes every step back. */
  const put = (from: number, to: number, words: string, select?: [from: number, to: number]) => {
    const el = area.current
    if (!el) return
    el.focus()
    el.setSelectionRange(from, to)
    if (!(words ? document.execCommand("insertText", false, words) : document.execCommand("delete"))) {
      el.setRangeText(words, from, to, "end")
      el.dispatchEvent(new Event("input", { bubbles: true }))
    }
    if (select) el.setSelectionRange(...select)
  }
  React.useImperativeHandle(ref, () => ({
    add: (words) => {
      setPreview(false)
      requestAnimationFrame(() => {
        const el = area.current
        if (!el) return
        const end = el.value.length
        if (words) put(end, end, end && !el.value.endsWith("\n") ? `\n\n${words}` : words)
        el.focus()
        el.scrollIntoView({ block: "center" })
      })
    },
  }))
  React.useEffect(() => {
    if (!autoFocus) return
    const el = area.current
    el?.focus()
    el?.setSelectionRange(el.value.length, el.value.length)
  }, [autoFocus])

  const wrap = (mark: string, end = mark) => {
    const el = area.current
    if (!el) return
    const { selectionStart: a, selectionEnd: b, value } = el
    const picked = value.slice(a, b)
    if (value.slice(a - mark.length, a) === mark && value.slice(b, b + end.length) === end && picked) return put(a - mark.length, b + end.length, picked, [a - mark.length, b - mark.length])
    put(a, b, mark + picked + end, [a + mark.length, b + mark.length])
  }
  const prefix = (mark: string | ((n: number) => string), is: RegExp) => {
    const el = area.current
    if (!el) return
    const { selectionStart: a, selectionEnd: b, value } = el
    const from = value.lastIndexOf("\n", a - 1) + 1
    const to = value.indexOf("\n", b) < 0 ? value.length : value.indexOf("\n", b)
    const lines = value.slice(from, to).split("\n")
    const off = lines.every((l) => is.test(l))
    const next = lines.map((l, n) => (off ? l.replace(is, "") : (typeof mark === "string" ? mark : mark(n)) + l)).join("\n")
    put(from, to, next, a === b ? [from + next.length, from + next.length] : [from, from + next.length])
  }
  const addLink = () => {
    const el = area.current
    if (!el) return
    const { selectionStart: a, selectionEnd: b, value } = el
    const picked = value.slice(a, b)
    if (/^https?:\/\/\S+$/.test(picked)) return put(a, b, `[](${picked})`, [a + 1, a + 1])
    put(a, b, `[${picked}](url)`, picked ? [b + 3, b + 6] : [a + 1, a + 1])
  }
  const type = (mark: string) => {
    const el = area.current
    if (!el) return
    const a = el.selectionStart
    const space = a > 0 && !/\s$/.test(el.value.slice(0, a)) ? " " : ""
    put(a, el.selectionEnd, space + mark)
    glance(el)
  }

  /** Looks at the word before the cursor, for a list of names, issues, faces or commands. */
  const glance = (el: HTMLTextAreaElement) => {
    const before = el.value.slice(0, el.selectionStart)
    const hit = el.selectionStart === el.selectionEnd && (/(?:^|[\s(])([@#:])([\w+-]{0,30})$/.exec(before) ?? /(?:^|\n)(\/)([a-z]{0,20})$/.exec(before))
    if (!hit || (hit[1] === ":" && hit[2].length < 1)) return setSuggest(null)
    const from = before.length - hit[2].length - 1
    if (!suggest || suggest.from !== from || suggest.word !== hit[2]) setAt(0)
    setSuggest({ kind: hit[1], from, word: hit[2].toLowerCase(), ...caretIn(el, from) })
  }

  const choices = React.useMemo<Choice[]>(() => {
    if (!suggest) return []
    const { kind, word } = suggest
    const name = (one: React.ReactNode, two?: React.ReactNode, lead?: React.ReactNode) => (
      <>
        {lead}
        <span className="shrink-0 font-semibold">{one}</span>
        {two && <span className="min-w-0 truncate text-ink-2">{two}</span>}
      </>
    )
    if (kind === "@")
      return people
        .filter((p) => p.login.toLowerCase().startsWith(word) || p.name.toLowerCase().split(" ").some((w) => w.startsWith(word)))
        .slice(0, 6)
        .map((p) => ({ id: p.id, put: `@${p.login} `, row: name(p.login, p.name, <Face person={p} size={20} />) }))
    if (kind === "#")
      return [...issues, ...pulls]
        .filter((i) => String(i.number).startsWith(word) || i.title.toLowerCase().includes(word))
        .slice(0, 6)
        .map((i) => ({
          id: i.id,
          put: `#${i.number} `,
          row: (
            <>
              {"author" in i ? <StateMark issue={i as ThreadIssue} className="shrink-0" /> : <PullMark pull={i as ThreadPull} className="shrink-0" />}
              <span className="shrink-0 text-ink-2">#{i.number}</span>
              <span className="min-w-0 truncate">{i.title}</span>
            </>
          ),
        }))
    if (kind === ":")
      return Object.entries(EMOJI)
        .filter(([key]) => key.includes(word))
        .slice(0, 6)
        .map(([key, mark]) => ({ id: key, put: `${mark} `, row: name(mark, key) }))
    return [
      ...SNIPPETS.filter((s) => s.name.toLowerCase().includes(word) || s.id.startsWith(word)).map((s) => ({ id: s.id, put: s.put, back: s.back, row: name(s.name, s.text) })),
      ...replies.filter((r) => r.name.toLowerCase().includes(word)).map((r) => ({ id: r.id, put: r.body, row: name(r.name, "Saved reply") })),
    ]
  }, [suggest, people, issues, pulls, replies])
  const picked = Math.min(at, choices.length - 1)
  const listed = !!suggest && choices.length > 0 && !preview

  const choose = (choice: Choice) => {
    if (!suggest) return
    const end = suggest.from + choice.put.length - (choice.back ?? 0)
    put(suggest.from, suggest.from + suggest.word.length + 1, choice.put, [end, end])
    setSuggest(null)
  }

  const addFiles = async (list: FileList | File[]) => {
    if (!onUpload) return
    setProblem("")
    for (const file of Array.from(list)) {
      const el = area.current
      if (!el) return
      const name = file.name.replace(/[[\]()]/g, " ")
      const mark = `![Uploading ${name}…]()`
      put(el.selectionStart, el.selectionEnd, `${mark}\n`)
      setBusy((n) => n + 1)
      const result = await attempt(() => onUpload(file), "It did not upload. Try again.")
      setBusy((n) => n - 1)
      const from = el.value.indexOf(mark)
      if (from >= 0) {
        el.setRangeText(result.ok ? `${file.type.startsWith("image/") ? "!" : ""}[${name}](${result.value})` : "", from, from + mark.length + (result.ok ? 0 : 1), "preserve")
        el.dispatchEvent(new Event("input", { bubbles: true }))
      }
      if (!result.ok) setProblem(`${file.name}: ${result.message}`)
    }
  }

  const keys = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return
    const command = e.metaKey || e.ctrlKey
    const done = (run: () => void) => {
      e.preventDefault()
      run()
    }
    if (listed) {
      if (e.key === "ArrowDown") return done(() => setAt((picked + 1) % choices.length))
      if (e.key === "ArrowUp") return done(() => setAt((picked + choices.length - 1) % choices.length))
      if ((e.key === "Enter" && !command) || e.key === "Tab") return done(() => choose(choices[picked]))
      if (e.key === "Escape") return done(() => setSuggest(null))
    }
    if (e.key === "Escape" && onCancel && text === start) return done(onCancel)
    if (e.key === "Enter" && command) return done(e.shiftKey && onSendAlt ? () => onSendAlt(text) : send)
    if (command && !e.altKey) {
      const key = e.code.startsWith("Digit") ? e.code.slice(5) : e.key.toLowerCase()
      const run = e.shiftKey
        ? { p: () => setPreview(true), "7": () => tools.number.run(), "8": () => tools.bullet.run(), l: () => tools.task.run(), ".": () => tools.quote.run(), ">": () => tools.quote.run() }[key]
        : { b: () => wrap("**"), i: () => wrap("_"), e: () => wrap("`"), k: addLink }[key]
      if (run) return done(run)
    }
    if (e.key !== "Enter" || e.shiftKey) return
    /* Enter goes on with the list, and on an empty line it ends it. */
    const el = e.currentTarget
    const from = el.value.lastIndexOf("\n", el.selectionStart - 1) + 1
    const line = el.value.slice(from, el.selectionStart)
    const item = /^(\s*)([-*+]|(\d+)([.)])|>)( \[[ xX]\])? /.exec(line)
    if (!item || el.selectionStart !== el.selectionEnd) return
    if (line === item[0]) return done(() => put(from, el.selectionStart, ""))
    done(() => put(el.selectionStart, el.selectionEnd, `\n${item[1]}${item[3] ? `${+item[3] + 1}${item[4]}` : item[2]}${item[5] ? " [ ]" : ""} `))
  }

  const tools = {
    heading: { name: "Heading", keys: "", icon: <HeadMark />, run: () => prefix("### ", /^#{1,6} /) },
    bold: { name: "Bold", keys: "⌘ B", icon: <BoldIcon play="none" />, run: () => wrap("**") },
    italic: { name: "Italic", keys: "⌘ I", icon: <ItalicIcon play="none" />, run: () => wrap("_") },
    quote: { name: "Quote", keys: "⌘ ⇧ .", icon: <QuoteMark />, run: () => prefix("> ", /^> /) },
    code: {
      name: "Code",
      keys: "⌘ E",
      icon: <CodeIcon play="none" />,
      run: () => {
        const el = area.current
        if (el?.value.slice(el.selectionStart, el.selectionEnd).includes("\n")) return wrap("```\n", "\n```")
        wrap("`")
      },
    },
    link: { name: "Link", keys: "⌘ K", icon: <LinkIcon play="none" />, run: addLink },
    bullet: { name: "List", keys: "⌘ ⇧ 8", icon: <ListIcon play="none" />, run: () => prefix("- ", /^[-*+] (?!\[)/) },
    number: { name: "Numbered list", keys: "⌘ ⇧ 7", icon: <ListOrderedIcon play="none" />, run: () => prefix((n) => `${n + 1}. `, /^\d+[.)] /) },
    task: { name: "Task list", keys: "⌘ ⇧ L", icon: <ListChecksIcon play="none" />, run: () => prefix("- [ ] ", /^[-*+] \[[ xX]\] /) },
    mention: { name: "Mention somebody", keys: "", icon: <AtSignIcon play="none" />, run: () => type("@") },
    refer: { name: "Mention an issue", keys: "", icon: <ReferMark />, run: () => type("#") },
  }
  const tool = "grid size-8 shrink-0 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring-inset max-sm:size-10"
  const roving = (n: number) => ({ tabIndex: n === spot ? 0 : -1, onFocus: (e: React.FocusEvent) => (setSpot(n), !e.currentTarget.matches(":focus-visible") && e.preventDefault()) })
  const hint = onUpload && (
    <button type="button" onClick={() => files.current?.click()} className={cn("flex min-w-0 items-center gap-1 rounded-[6px] px-2 py-1 text-[12px] text-ink-2 hover:bg-hover focus-ring", tap)}>
      {busy ? <Spinner className="size-4" /> : <PaperclipIcon play="none" className="shrink-0" />}
      <span className="truncate">{busy ? `Uploading ${busy === 1 ? "a file" : `${busy} files`}…` : "Add files, or drop them here"}</span>
    </button>
  )

  return (
    <div className={className}>
      <div
        className={cn("rounded-[6px] border border-line bg-page", over && "outline-2 outline-(--focus)")}
        onDragOver={(e) => {
          if (!onUpload || !e.dataTransfer.types.includes("Files")) return
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOver(false)}
        onDrop={(e) => {
          setOver(false)
          if (!onUpload || !e.dataTransfer.files.length) return
          e.preventDefault()
          void addFiles(e.dataTransfer.files)
        }}
      >
        <div className="flex rounded-t-[5px] border-b border-line bg-canvas max-sm:flex-wrap">
          <div role="tablist" aria-label={label} className="flex h-[37px] shrink-0 max-sm:h-10 max-sm:w-full max-sm:border-b max-sm:border-line" onKeyDown={rove}>
            {(["Write", "Preview"] as const).map((name) => {
              const on = preview === (name === "Preview")
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  id={`${id}-${name}`}
                  aria-selected={on}
                  aria-controls={`${id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => {
                    setPreview(name === "Preview")
                    setSuggest(null)
                    if (name === "Write") requestAnimationFrame(() => area.current?.focus())
                  }}
                  className={cn("-mb-px h-[38px] border-line px-4 focus-ring-inset max-sm:h-10", on ? "border-e bg-page text-ink first:rounded-ss-[5px] not-first:border-s" : "text-ink-2 hover:text-ink")}
                >
                  {name}
                </button>
              )
            })}
          </div>
          {!preview && (
            <div role="toolbar" aria-label="Formatting" onKeyDown={rove} className="flex items-center overflow-x-auto [scrollbar-width:none] sm:ms-auto sm:pe-[4px]">
              {TOOLS.map((key, n) => (
                <React.Fragment key={key}>
                  {(key === "bullet" || key === "mention") && <span aria-hidden className="mx-2 h-5 w-px shrink-0 bg-line" />}
                  <Tip label={tools[key].name} keys={tools[key].keys}>
                    <button type="button" aria-label={tools[key].name} onMouseDown={(e) => e.preventDefault()} onClick={tools[key].run} className={tool} {...roving(n)}>
                      {tools[key].icon}
                    </button>
                  </Tip>
                </React.Fragment>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Add something" className={tool} {...roving(TOOLS.length)}>
                  <SlashMark />
                </DropdownMenuTrigger>
                <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu} onCloseAutoFocus={(e) => (e.preventDefault(), area.current?.focus())}>
                  {SNIPPETS.map((s) => (
                    <DropdownMenuItem key={s.id} className={menuItem} onSelect={() => setTimeout(() => insertBlock(area.current, put, s.put, s.back))}>
                      {s.name}
                      <span className="ms-auto ps-4 text-[12px] text-ink-2">{s.text}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              {replies.length > 0 && (
                <DropdownMenu>
                  <DropdownMenuTrigger aria-label="Saved replies" className={tool} {...roving(TOOLS.length + 1)}>
                    <ReplyIcon play="none" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={cn(menu, "w-80")} onCloseAutoFocus={(e) => (e.preventDefault(), area.current?.focus())}>
                    <DropdownMenuLabel className="text-ink-2">Saved replies</DropdownMenuLabel>
                    {replies.map((r) => (
                      <DropdownMenuItem key={r.id} className={menuItem} onSelect={() => setTimeout(() => insertBlock(area.current, put, r.body))}>
                        <span className="min-w-0">
                          <span className="font-semibold">{r.name}</span>
                          <span className="block truncate text-[12px] leading-[18px] text-ink-2">{r.body.split("\n")[0]}</span>
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          )}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${preview ? "Preview" : "Write"}`}>
          {preview && (
            <div
              tabIndex={-1}
              className="p-4 outline-none"
              style={{ minHeight: minHeight + 16 }}
              onKeyDown={(e) => {
                if (!(e.metaKey || e.ctrlKey) || !e.shiftKey || e.key.toLowerCase() !== "p") return
                e.preventDefault()
                setPreview(false)
                requestAnimationFrame(() => area.current?.focus())
              }}
              ref={(el) => void (el && !startPreview && el.focus({ preventScroll: true }))}
            >
              {text.trim() ? <Markdown text={text} onChange={write} /> : <p className="text-ink-2">Nothing to preview</p>}
            </div>
          )}
          <div className={cn("relative p-2", preview && "hidden")}>
            <textarea
              ref={area}
              aria-label={label}
              aria-describedby={problem ? `${id}-problem` : undefined}
              aria-autocomplete="list"
              aria-controls={listed ? `${id}-list` : undefined}
              aria-activedescendant={listed ? `${id}-c${picked}` : undefined}
              placeholder={placeholder}
              value={text}
              onChange={(e) => {
                write(e.target.value)
                glance(e.target)
              }}
              onSelect={(e) => suggest && glance(e.currentTarget)}
              onBlur={() => setSuggest(null)}
              onKeyDown={keys}
              onPaste={(e) => {
                const el = e.currentTarget
                if (onUpload && e.clipboardData.files.length) {
                  e.preventDefault()
                  return void addFiles(e.clipboardData.files)
                }
                /* An address pasted on words turns them into a link. */
                const words = e.clipboardData.getData("text/plain").trim()
                const { selectionStart: a, selectionEnd: b, value } = el
                if (a === b || !/^https?:\/\/\S+$/.test(words) || /^https?:/.test(value.slice(a, b))) return
                e.preventDefault()
                put(a, b, `[${value.slice(a, b)}](${words})`)
              }}
              className="block field-sizing-content max-h-[70dvh] w-full resize-y rounded-[6px] border border-edge bg-field px-2 py-2 text-[14px] leading-[21px] text-ink focus-ring-inset placeholder:text-ink-2 max-sm:text-[16px]"
              style={{ minHeight }}
            />
            {listed && (
              <ul
                id={`${id}-list`}
                role="listbox"
                aria-label={{ "@": "People", "#": "Issues", ":": "Faces", "/": "Commands" }[suggest!.kind]}
                className="absolute z-30 max-h-64 w-[min(340px,calc(100%-16px))] overflow-y-auto rounded-[12px] bg-surface p-2 shadow-(--elev-pop) animate-in fade-in-0 slide-in-from-top-2 duration-200 motion-reduce:animate-none"
                style={{ top: suggest!.top, translate: suggest!.above ? "0 calc(-100% - 29px)" : undefined, insetInlineStart: `min(${suggest!.start}px, max(8px, 100% - 348px))` }}
              >
                {choices.map((c, n) => (
                  <li
                    key={c.id}
                    id={`${id}-c${n}`}
                    role="option"
                    aria-selected={n === picked}
                    onPointerDown={(e) => {
                      e.preventDefault()
                      choose(c)
                    }}
                    onPointerMove={() => n !== picked && setAt(n)}
                    className={cn("flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-2 py-1 max-sm:min-h-11", n === picked && "bg-hover")}
                  >
                    {c.row}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-2 px-2 pb-2 max-sm:flex-wrap">
            <span className="me-auto flex min-w-0">{hint}</span>
            {footer(text, send)}
          </div>
        )}
      </div>
      {!footer && hint && <div className="mt-2 flex">{hint}</div>}
      {problem && (
        <p id={`${id}-problem`} role="alert" className="mt-2 text-[12px] text-(--danger-ink)">
          {problem}
        </p>
      )}
      {onUpload && (
        <input
          ref={files}
          type="file"
          multiple
          hidden
          aria-label="Add files"
          onChange={(e) => {
            void addFiles(e.target.files ?? [])
            e.target.value = ""
          }}
        />
      )}
    </div>
  )
}

/** Puts a block on a line of its own. */
function insertBlock(el: HTMLTextAreaElement | null, put: (from: number, to: number, words: string, select?: [number, number]) => void, words: string, back = 0) {
  if (!el) return
  const a = el.selectionStart
  const text = `${a > 0 && el.value[a - 1] !== "\n" ? "\n" : ""}${words}`
  const end = a + text.length - back
  put(a, el.selectionEnd, text, [end, end])
}

/** Where a letter of a textarea is on the screen, measured with a copy of its text. */
function caretIn(el: HTMLTextAreaElement, index: number) {
  const copy = document.createElement("div")
  const style = getComputedStyle(el)
  for (const name of ["font", "letterSpacing", "lineHeight", "padding", "border", "boxSizing", "wordBreak", "direction"] as const) copy.style[name] = style[name]
  Object.assign(copy.style, { position: "absolute", visibility: "hidden", whiteSpace: "pre-wrap", overflowWrap: "break-word", width: `${el.offsetWidth}px`, top: "0", insetInlineStart: "0" })
  copy.textContent = el.value.slice(0, index)
  const mark = document.createElement("span")
  mark.textContent = el.value.slice(index) || "."
  copy.append(mark)
  el.parentElement!.append(copy)
  const start = style.direction === "rtl" ? copy.offsetWidth - mark.offsetLeft : mark.offsetLeft
  const top = el.offsetTop + mark.offsetTop - el.scrollTop + parseFloat(style.lineHeight) + 4
  copy.remove()
  /* With no room under the line the list goes over it. */
  const line = el.getBoundingClientRect().top + top - el.offsetTop
  return { top, start: el.offsetLeft + start, above: window.innerHeight - line < 264 && line > 330 }
}

/*
 * Markdown, drawn as elements. It knows headings, lists, tasks, quotes, notes,
 * code, tables, lines, links, pictures, names, issue numbers and faces. Anything
 * else stays the text it is, also HTML, so nothing people type can run.
 */

type Line = { text: string; at: number }
type Block =
  | { kind: "heading"; level: number; text: string }
  | { kind: "text"; text: string }
  | { kind: "code"; lang: string; text: string }
  | { kind: "quote"; note?: string; blocks: Block[] }
  | { kind: "list"; ordered: boolean; start: number; tight: boolean; items: { task?: { on: boolean; at: number }; blocks: Block[] }[] }
  | { kind: "table"; head: string[]; sides: string[]; rows: string[][] }
  | { kind: "line" }

const ITEM = /^( {0,3})([-*+]|\d{1,9}[.)])( +|$)(.*)$/
const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([\w+-]*)/
const RULE = /^ {0,3}([-*_])( *\1){2,} *$/
const HEAD = /^ {0,3}(#{1,6}) +(.+?)(?: +#+)? *$/
const TABLE = /^ *\|? *:?-+:? *(\| *:?-+:? *)*\|? *$/

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"))

function parse(lines: Line[], depth = 0): Block[] {
  const blocks: Block[] = []
  let n = 0
  while (n < lines.length) {
    const { text } = lines[n]
    if (!text.trim()) {
      n += 1
      continue
    }
    const fence = FENCE.exec(text)
    if (fence) {
      const body: string[] = []
      n += 1
      while (n < lines.length && !lines[n].text.trim().startsWith(fence[1])) body.push(lines[n++].text)
      n += 1
      blocks.push({ kind: "code", lang: fence[2].toLowerCase(), text: body.join("\n") })
      continue
    }
    const head = HEAD.exec(text)
    if (head) {
      blocks.push({ kind: "heading", level: head[1].length, text: head[2] })
      n += 1
      continue
    }
    if (RULE.test(text)) {
      blocks.push({ kind: "line" })
      n += 1
      continue
    }
    if (/^ {0,3}>/.test(text) && depth < 8) {
      const inner: Line[] = []
      while (n < lines.length && lines[n].text.trim() && (/^ {0,3}>/.test(lines[n].text) || inner.at(-1)?.text.trim())) {
        inner.push({ at: lines[n].at, text: lines[n].text.replace(/^ {0,3}> ?/, "") })
        n += 1
      }
      const note = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i.exec(inner[0]?.text ?? "")
      blocks.push({ kind: "quote", note: note?.[1].toLowerCase(), blocks: parse(note ? inner.slice(1) : inner, depth + 1) })
      continue
    }
    const item = ITEM.exec(text)
    if (item && depth < 8) {
      const ordered = /\d/.test(item[2])
      const list: Extract<Block, { kind: "list" }> = { kind: "list", ordered, start: ordered ? parseInt(item[2], 10) : 1, tight: true, items: [] }
      while (n < lines.length) {
        const next = ITEM.exec(lines[n].text)
        if (!next || /\d/.test(next[2]) !== ordered || RULE.test(lines[n].text)) break
        const width = next[1].length + next[2].length + Math.min(next[3].length || 1, 4)
        const task = /^\[([ xX])\] +(.*)$/.exec(next[4])
        const inner: Line[] = [{ at: lines[n].at, text: task ? task[2] : next[4] }]
        const at = lines[n].at
        n += 1
        while (n < lines.length) {
          const line = lines[n].text
          const indent = line.length - line.trimStart().length
          if (!line.trim()) {
            const after = lines.slice(n).find((l) => l.text.trim())
            if (!after || after.text.length - after.text.trimStart().length < 2) break
            inner.push({ at: lines[n].at, text: "" })
          } else if (indent >= Math.min(width, 2)) inner.push({ at: lines[n].at, text: line.slice(Math.min(indent, width)) })
          else if (inner.at(-1)?.text.trim() && !ITEM.test(line) && !HEAD.test(line) && !FENCE.test(line) && !/^ {0,3}>/.test(line) && !RULE.test(line)) inner.push(lines[n])
          else break
          n += 1
        }
        if (inner.some((l, i) => !l.text.trim() && i > 0 && i < inner.length - 1)) list.tight = false
        list.items.push({ task: task ? { on: task[1] !== " ", at } : undefined, blocks: parse(inner, depth + 1) })
        /* A space between two items, and then one more item. */
        const gap = n
        while (n < lines.length && !lines[n].text.trim()) n += 1
        if (n > gap && !ITEM.test(lines[n]?.text ?? "")) n = gap
        else if (n > gap) list.tight = false
        if (n === gap && !ITEM.test(lines[n]?.text ?? "")) break
      }
      blocks.push(list)
      continue
    }
    if (text.includes("|") && TABLE.test(lines[n + 1]?.text ?? "") && lines[n + 1].text.includes("-")) {
      const head = cells(text)
      const sides = cells(lines[n + 1].text).map((c) => (/^:.*:$/.test(c) ? "center" : c.endsWith(":") ? "end" : c.startsWith(":") ? "start" : ""))
      if (sides.length === head.length) {
        const rows: string[][] = []
        n += 2
        while (n < lines.length && lines[n].text.includes("|")) rows.push(cells(lines[n++].text))
        blocks.push({ kind: "table", head, sides, rows })
        continue
      }
    }
    const words = [text.trimStart()]
    n += 1
    while (n < lines.length) {
      const line = lines[n].text
      const next = ITEM.exec(line)
      if (!line.trim() || FENCE.test(line) || HEAD.test(line) || RULE.test(line) || /^ {0,3}>/.test(line) || (next && next[4])) break
      words.push(line.trimStart())
      n += 1
    }
    blocks.push({ kind: "text", text: words.join("\n").trimEnd() })
  }
  return blocks
}

const code = "rounded-[6px] bg-(--fill) px-[0.4em] py-[0.2em] font-(family-name:--mono) text-[85%] break-words"

const Markdown = React.memo(function Markdown({ text, onChange }: { text: string; /** Gets the text with a task ticked or not. */ onChange?: (text: string) => void }) {
  const blocks = React.useMemo(() => parse(text.replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n").map((line, at) => ({ text: line, at }))), [text])
  const flip = (at: number) => {
    const lines = text.split("\n")
    lines[at] = lines[at].replace(/\[([ xX])\]/, (_, mark: string) => (mark === " " ? "[x]" : "[ ]"))
    onChange?.(lines.join("\n"))
  }
  return (
    <div className="[overflow-wrap:break-word] [&>*:first-child]:mt-0! [&>*:last-child]:mb-0!">
      <Blocks blocks={blocks} flip={onChange && flip} />
    </div>
  )
})

const NOTES: Record<string, [name: string, tone: string, icon: React.ReactNode]> = {
  note: ["Note", "border-(--link) text-(--link)", <InfoIcon key="i" play="none" />],
  tip: ["Tip", "border-(--go-ink) text-(--go-ink)", <SparklesIcon key="i" play="none" />],
  important: ["Important", "border-(--done-ink) text-(--done-ink)", <MessageIcon key="i" play="none" />],
  warning: ["Warning", "border-(--warn-ink) text-(--warn-ink)", <TriangleAlertIcon key="i" play="none" />],
  caution: ["Caution", "border-(--danger-ink) text-(--danger-ink)", <CircleAlertIcon key="i" play="none" />],
}

function Blocks({ blocks, flip, tight }: { blocks: Block[]; flip?: (at: number) => void; tight?: boolean }) {
  return blocks.map((b, n) => {
    if (b.kind === "text")
      return tight ? (
        <React.Fragment key={n}>
          <Inline text={b.text} list />
        </React.Fragment>
      ) : (
        <p key={n} className="mb-4">
          <Inline text={b.text} />
        </p>
      )
    if (b.kind === "heading") {
      /* The page has its own h1 and h2, so these start at the third level. */
      const Tag = `h${Math.min(6, b.level + 2)}` as "h3"
      return (
        <Tag
          key={n}
          className={cn("mt-6 mb-4 font-semibold", b.level < 3 ? "border-b border-line-soft pb-[6.3px] text-[21px] leading-[26.25px]" : b.level === 3 ? "text-[17.5px] leading-[21.875px]" : b.level === 6 ? "text-ink-2" : "leading-[17.5px]")}
        >
          <Inline text={b.text} />
        </Tag>
      )
    }
    if (b.kind === "line") return <hr key={n} className="my-6 h-1 border-0 bg-line" />
    if (b.kind === "code") return <CodeBlock key={n} lang={b.lang} text={b.text} />
    if (b.kind === "quote") {
      const note = b.note && NOTES[b.note]
      if (!note)
        return (
          <blockquote key={n} className="mb-4 border-s-[3.5px] border-line px-[14px] text-ink-2 [&>*:last-child]:mb-0">
            <Blocks blocks={b.blocks} />
          </blockquote>
        )
      return (
        <div key={n} className={cn("mb-4 border-s-[3.5px] px-[14px] py-2", note[1])}>
          <p className="mb-2 flex items-center gap-2 leading-none font-medium">
            {note[2]}
            {note[0]}
          </p>
          <div className="text-ink [&>*:last-child]:mb-0">
            <Blocks blocks={b.blocks} />
          </div>
        </div>
      )
    }
    if (b.kind === "table")
      return (
        <div key={n} role="group" aria-label="Table" tabIndex={0} className="mb-4 w-full overflow-x-auto focus-ring">
          <table className="border-collapse">
            <thead>
              <tr>
                {b.head.map((c, i) => (
                  <th key={i} scope="col" className="border border-line px-[13px] py-1.5 text-center font-semibold">
                    <Inline text={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r} className="border-t border-line even:bg-canvas">
                  {b.head.map((_, i) => (
                    <td key={i} className="border border-line px-[13px] py-1.5" style={{ textAlign: (b.sides[i] || undefined) as "start" }}>
                      <Inline text={row[i] ?? ""} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    const Tag = b.ordered ? "ol" : "ul"
    const tasks = b.items.some((i) => i.task)
    return (
      <Tag key={n} start={b.ordered && b.start !== 1 ? b.start : undefined} className={cn("ps-7", tight ? "mt-0" : "mb-4", b.ordered ? "list-decimal" : "list-disc")}>
        {b.items.map((item, i) => (
          <li key={i} className={cn("[&:not(:first-child)]:mt-[3.5px]", !b.tight && "[&>p]:mt-4 [&>p]:mb-0 first:[&>p]:mt-0", tasks && item.task && "relative list-none")}>
            {item.task && (
              <Checkbox
                checked={item.task.on}
                disabled={!flip}
                aria-label={plainWords(item.blocks[0]?.kind === "text" ? item.blocks[0].text : "Task")}
                onCheckedChange={() => flip?.(item.task!.at)}
                className={cn(check, "absolute start-[-21px] top-[2.5px] disabled:opacity-100")}
              />
            )}
            <Blocks blocks={item.blocks} flip={flip} tight={b.tight} />
          </li>
        ))}
      </Tag>
    )
  })
}

function CodeBlock({ lang, text }: { lang: string; text: string }) {
  const parts = React.useMemo(() => paint(text, lang), [text, lang])
  return (
    <div className="group/code relative mb-4">
      <pre tabIndex={0} aria-label={lang ? `Code, ${lang}` : "Code"} className="overflow-x-auto rounded-[6px] bg-canvas p-4 font-(family-name:--mono) text-[11.9px] leading-[17.25px] focus-ring">
        <code>{parts}</code>
      </pre>
      <CopyButton label="Copy the code" text={() => text} what="Code" className="absolute end-2 top-2 h-[34px] w-9 border border-line bg-canvas" />
    </div>
  )
}

const WORDS = new Set(
  "as async await break case catch class const continue def default delete do elif else enum export extends false finally fn for from func function go if implements import in interface let match mut new nil None not null of or and package pass private pub public raise return self static struct super switch this throw true True False try type typeof undefined use var void while with yield fi then done esac echo".split(" ")
)
const HASHED = /^(sh|bash|zsh|shell|console|py|python|rb|ruby|yaml|yml|toml|ini|conf|dockerfile|make)$/

/** Colours code well enough to read it: words of the language, texts, numbers, names of functions and notes. */
function paint(text: string, lang: string): React.ReactNode {
  if (!lang || lang === "text" || lang === "txt") return text
  if (lang === "diff")
    return text.split("\n").map((line, n) => (
      <span key={n} className={cn("-mx-4 block px-4", /^\+(?!\+\+)/.test(line) && "bg-(--syn-add)", /^-(?!--)/.test(line) && "bg-(--syn-cut)", line.startsWith("@@") && "text-(--syn-name)")}>
        {line || " "}
      </span>
    ))
  const note = HASHED.test(lang) ? "#[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|<!--[\\s\\S]*?-->"
  const rule = new RegExp(`(${note})|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)|\\b(\\d[\\w.]*)\\b|([A-Za-z_$][\\w$]*)(?=(\\s*\\()?)`, "g")
  const out: React.ReactNode[] = []
  let last = 0
  for (const hit of text.matchAll(rule)) {
    const tone = hit[1] ? "text-(--syn-note)" : hit[2] ? "text-(--syn-text)" : hit[3] ? "text-(--syn-number)" : WORDS.has(hit[4]) ? "text-(--syn-word)" : hit[5] ? "text-(--syn-name)" : ""
    if (!tone) continue
    out.push(
      text.slice(last, hit.index),
      <span key={hit.index} className={tone}>
        {hit[0]}
      </span>
    )
    last = hit.index + hit[0].length
  }
  out.push(text.slice(last))
  return out
}

const INLINE = new RegExp(
  [
    "\\\\([\\\\`*_{}\\[\\]()#+\\-.!~|<>:@])", // 1 a mark that means itself
    "(`+)(.+?)\\2(?!`)", // 2 3 code
    "!\\[([^\\]]*)\\]\\(\\s*<?([^\\s)>]*)>?[^)]*\\)", // 4 5 a picture
    "\\[((?:[^\\[\\]]|\\[[^\\]]*\\])*)\\]\\(\\s*<?([^\\s)>]*)>?[^)]*\\)", // 6 7 a link
    "<?(https?:\\/\\/[^\\s<>]*[^\\s<>.,:;\"')\\]!?])>?", // 8 an address
    "(\\*\\*|__)(?=\\S)(.+?)(?<=\\S)\\9", // 9 10 bold
    "~~(?=\\S)(.+?)(?<=\\S)~~", // 11 struck out
    "\\*(?=\\S)(.+?)(?<=\\S)\\*(?!\\*)", // 12 slanted
    "(?<![\\w])_(?=\\S)(.+?)(?<=\\S)_(?!\\w)", // 13 slanted
    "(?<![\\w/])@([\\w-]+)", // 14 a person
    "(?<![\\w&/])#(\\d+)\\b", // 15 an issue
    ":([a-z0-9_+-]+):", // 16 a face
    "(\\n)", // 17 a new line
  ].join("|"),
  "gs"
)

/** The marks inside a line. `plain` is for titles, which only know code. `list` spells out an issue number that is in a list. */
function Inline({ text, plain = false, list = false }: { text: string; plain?: boolean; list?: boolean }) {
  const { people, numbered, me, act, href } = useDesk()
  if (plain)
    return text.split(/(`[^`]+`)/).map((part, n) =>
      n % 2 ? (
        <code key={n} className="rounded-[6px] bg-(--fill) px-1 py-[0.1em] font-(family-name:--mono) text-[0.9em]">
          {part.slice(1, -1)}
        </code>
      ) : (
        part
      )
    )
  const draw = (words: string, inLink = false): React.ReactNode[] => {
    const out: React.ReactNode[] = []
    let last = 0
    for (const hit of words.matchAll(INLINE)) {
      const key = hit.index
      let node: React.ReactNode
      if (hit[1]) node = hit[1]
      else if (hit[3] !== undefined) node = <code className={code}>{hit[3].replace(/^ (.+) $/, "$1")}</code>
      else if (hit[5] !== undefined) {
        if (!isPicture(hit[5])) continue
        // eslint-disable-next-line @next/next/no-img-element
        node = <img src={hit[5]} alt={hit[4]} loading="lazy" className="inline-block max-w-full rounded-[3px] align-bottom" />
      } else if (hit[7] !== undefined || hit[8]) {
        const to = hit[7] ?? hit[8]
        if (inLink || !isSafe(to)) continue
        const away = /^https?:/i.test(to)
        node = (
          <a href={to} onClick={(e) => act.leave(e, to)} {...(away && { rel: "noreferrer" })} className={cn(link, "break-words")}>
            {hit[8] ?? draw(hit[6], true)}
          </a>
        )
      } else if (hit[10]) node = <strong className="font-semibold">{draw(hit[10], inLink)}</strong>
      else if (hit[11]) node = <del>{draw(hit[11], inLink)}</del>
      else if (hit[12] || hit[13]) node = <em>{draw(hit[12] ?? hit[13], inLink)}</em>
      else if (hit[14]) {
        const person = people.find((p) => p.login.toLowerCase() === hit[14].toLowerCase())
        if (!person) continue
        node = (
          <span title={person.name} className={cn("font-semibold underline underline-offset-[2.8px]", person.id === me?.id && "rounded-[3px] bg-(--warn)")}>
            @{person.login}
          </span>
        )
      } else if (hit[15]) {
        const other = numbered(+hit[15])
        if (!other || inLink) continue
        const issue = "author" in other ? (other as ThreadIssue) : undefined
        const to = issue ? href(issue.number) : `/pulls/${other.number}`
        node = (
          <a href={to} title={other.title} onClick={(e) => act.leave(e, to)} className={link}>
            {list && <span className="me-1 inline-flex align-[-3px]">{issue ? <StateMark issue={issue} /> : <PullMark pull={other as ThreadPull} />}</span>}
            {list && `${other.title} `}#{other.number}
          </a>
        )
      } else if (hit[16]) {
        if (!Object.hasOwn(EMOJI, hit[16])) continue
        node = <span title={hit[16]}>{EMOJI[hit[16]]}</span>
      } else if (hit[17]) node = <br />
      else continue
      out.push(words.slice(last, hit.index), <React.Fragment key={key}>{node}</React.Fragment>)
      last = hit.index + hit[0].length
    }
    out.push(words.slice(last))
    return out
  }
  return draw(text)
}

/* A new issue */

function NewIssue({ draft, template }: { draft?: Partial<Draft>; template: string }) {
  const { act, me } = useDesk()
  return (
    <main aria-labelledby="new-issue" className="mx-auto w-full max-w-[1357px] flex-1 px-4 pt-6 pb-16">
      <div className="flex gap-[11px]">
        {me && <Face person={me} size={34} className="mt-[3px] max-lg:hidden" />}
        <div className="min-w-0 flex-1">
          <h1 id="new-issue" className="flex h-10 items-center text-[16px] font-semibold">
            Create new issue
          </h1>
          <IssueForm page start={{ body: template, ...draft }} onCancel={() => act.go("list")} onMade={(id) => act.open(id)} />
        </div>
      </div>
    </main>
  )
}

function IssueForm({ page = false, start, parent, onCancel, onMade }: { page?: boolean; start?: Partial<Draft>; parent?: string; onCancel: () => void; onMade: (id: string) => void }) {
  const { act } = useDesk()
  const [title, setTitle] = React.useState(start?.title ?? "")
  const [body, setBody] = React.useState(start?.body ?? "")
  const [set, setSet] = React.useState<ThreadIssueChanges>(() => ({ assignees: start?.assignees, labels: start?.labels, type: start?.type, milestone: start?.milestone }))
  const [more, setMore] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const [missing, setMissing] = React.useState(false)
  const [round, setRound] = React.useState(0)
  const [ask, setAsk] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)

  const send = async () => {
    if (busy) return
    if (!title.trim()) {
      setMissing(true)
      return input.current?.focus()
    }
    setBusy(true)
    setProblem("")
    const made = await act.create({ ...set, title: title.trim(), body }, parent)
    setBusy(false)
    if ("error" in made) return setProblem(made.error)
    if (!more) return onMade(made.id)
    setTitle("")
    setBody(start?.body ?? "")
    setRound((n) => n + 1)
    input.current?.focus()
  }
  const leave = () => (title.trim() || body.trim() !== (start?.body ?? "").trim() ? setAsk(true) : onCancel())

  const form = (
    <form
      noValidate
      className="min-w-0"
      onKeyDown={(e) => {
        if (e.key !== "Enter" || !(e.metaKey || e.ctrlKey) || e.defaultPrevented) return
        e.preventDefault()
        void send()
      }}
      onSubmit={(e) => {
        e.preventDefault()
        void send()
      }}
    >
      {problem && (
        <p role="alert" className="mb-3 flex items-center gap-2 rounded-[6px] border border-(--danger-ink)/40 bg-danger/10 px-4 py-3">
          <TriangleAlertIcon play="none" className="shrink-0 text-(--danger-ink)" />
          <span>The issue was not created. {problem}</span>
        </p>
      )}
      <label htmlFor={`title-${parent ?? "new"}`} className="mt-1 mb-1 block font-semibold">
        Add a title{" "}
        <span aria-hidden className="text-(--danger-ink)">
          *
        </span>
      </label>
      <input
        ref={input}
        id={`title-${parent ?? "new"}`}
        data-start={page || undefined}
        autoFocus
        required
        maxLength={256}
        placeholder="Title"
        value={title}
        aria-invalid={missing || undefined}
        aria-describedby={missing ? "title-missing" : undefined}
        onChange={(e) => {
          setTitle(e.target.value)
          setMissing(false)
        }}
        className={cn(field, "px-3")}
      />
      {missing && (
        <p id="title-missing" role="alert" className="mt-1 text-[12px] font-semibold text-(--danger-ink)">
          An issue needs a title.
        </p>
      )}
      <div className="mt-4 mb-1 font-semibold">Add a description</div>
      <Editor key={round} label="Description" start={body} placeholder="What happens, and what should happen?" minHeight={page ? 438 : 180} onText={setBody} onSend={() => void send()} />
      {!page && (
        <div className="mt-4 text-[12px] leading-[18px]">
          <Fields values={set} onChange={(c) => setSet((s) => ({ ...s, ...c }))} />
        </div>
      )}
      <div className={cn("mt-2 flex flex-wrap items-center justify-end gap-2", !page && "mt-4")}>
        <label className="me-4 flex cursor-pointer items-center gap-2">
          <Checkbox checked={more} onCheckedChange={(v) => setMore(v === true)} className={check} />
          Create more
        </label>
        <Btn onClick={leave}>Cancel</Btn>
        <Btn look="go" type="submit" busy={busy}>
          Create
          <span aria-hidden className="-me-1 ms-1 flex h-5 items-center gap-1 rounded-[4px] bg-(--go-key) px-1.5 text-[12px] leading-none max-sm:hidden">
            ⌘ <CornerDownLeftIcon size={12} play="none" />
          </span>
        </Btn>
      </div>
      <Confirm open={ask} onOpenChange={setAsk} title="Throw this away?" text="What you wrote is not saved." action="Throw away" onYes={onCancel} />
    </form>
  )
  if (!page) return form
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_256px] md:gap-2 lg:grid-cols-[minmax(0,1fr)_296px] lg:gap-6">
      {form}
      <aside aria-label="Settings of the new issue" className="text-[12px] leading-[18px] md:px-2 md:pt-[3px]">
        <Fields values={set} exclude="new" onChange={(c) => setSet((s) => ({ ...s, ...c }))} />
      </aside>
    </div>
  )
}

/* The list */

type Token = { key: string; value: string; not: boolean; from: number; to: number }

/** Takes a query apart: words with a colon are filters, the rest is searched for. */
function readQuery(query: string) {
  const tokens: Token[] = []
  const text: string[] = []
  for (const hit of query.matchAll(/(-?)([a-z]+):("[^"]*"?|\S*)|"[^"]*"?|\S+/gi)) {
    if (hit[2]) tokens.push({ key: hit[2].toLowerCase(), value: hit[3].replace(/"/g, ""), not: !!hit[1], from: hit.index, to: hit.index + hit[0].length })
    else text.push(hit[0].replace(/"/g, "").toLowerCase())
  }
  return { tokens, text }
}

/** The query with other values for one filter. The rest stays as it was typed. */
function setFilter(query: string, keys: string[], values: string[]) {
  let rest = query
  for (const t of readQuery(query).tokens.filter((t) => keys.includes(t.key)).reverse()) rest = rest.slice(0, t.from) + rest.slice(t.to)
  return [rest.replace(/\s+/g, " ").trim(), ...values.map((v) => (/^[a-z]+:/.test(v) ? v : `${keys[0]}:${/\s/.test(v) ? `"${v}"` : v}`))].filter(Boolean).join(" ")
}

const SORTS = [
  ["created-desc", "Newest"],
  ["created-asc", "Oldest"],
  ["updated-desc", "Recently updated"],
  ["comments-desc", "Most comments"],
] as const

const comments = (issue: ThreadIssue) => (issue.timeline ?? NONE).reduce((n, e) => n + (e.kind === "comment" ? 1 : 0), 0)
const touched = (issue: ThreadIssue) => issue.updatedAt ?? issue.timeline?.at(-1)?.at ?? issue.at

function search(query: string, desk: Desk, ignoreState = false) {
  const { tokens, text } = readQuery(query)
  const lower = (s?: string) => s?.toLowerCase() ?? ""
  const personIs = (id: string, value: string) => {
    if (value === "@me") return id === desk.me?.id
    return lower(desk.person(id).login) === value
  }
  const fits = (issue: ThreadIssue, { key, value: raw }: Token): boolean => {
    const value = raw.toLowerCase()
    if (!value) return true
    switch (key) {
      case "is":
      case "state":
        if (value === "issue") return true
        if (value === "pinned") return !!issue.pinned
        if (value === "locked") return !!issue.locked
        return ignoreState || issue.state === value
      case "reason":
        return issue.reason === value.replace(" ", "-")
      case "author":
        return personIs(issue.author, value)
      case "assignee":
        return !!issue.assignees?.some((id) => personIs(id, value))
      case "mentions": {
        const login = value === "@me" ? lower(desk.me?.login) : value.replace("@", "")
        return [issue.body, ...(issue.timeline ?? NONE).map((e) => (e.kind === "comment" ? e.body : ""))].some((t) => lower(t).includes(`@${login}`))
      }
      case "label":
        return !!issue.labels?.some((id) => lower(desk.labels.find((l) => l.id === id)?.name) === value)
      case "milestone":
        return lower(desk.milestones.find((m) => m.id === issue.milestone)?.title) === value
      case "project":
        return !!issue.projects?.some((p) => lower(desk.projects.find((o) => o.id === p.id)?.title) === value)
      case "type":
        return lower(desk.types.find((t) => t.id === issue.type)?.name) === value
      case "no":
        return !{ label: issue.labels?.length, assignee: issue.assignees?.length, milestone: issue.milestone, project: issue.projects?.length, type: issue.type }[value]
      default:
        return true
    }
  }
  const found = desk.issues.filter((issue) => {
    if (!tokens.every((t) => t.key === "sort" || fits(issue, t) !== t.not)) return false
    const all = `${issue.title} #${issue.number} ${issue.body}`.toLowerCase()
    return text.every((word) => all.includes(word))
  })
  const [field, way] = (tokens.find((t) => t.key === "sort")?.value ?? "created-desc").split("-")
  const worth = (i: ThreadIssue) => (field === "comments" ? comments(i) : Date.parse(field === "updated" ? touched(i) : i.at))
  return found.sort((a, b) => (way === "asc" ? worth(a) - worth(b) : worth(b) - worth(a)) || b.number - a.number)
}

const PER_PAGE = 25

function IssueList({ query, onQuery }: { query: string; onQuery: (query: string) => void }) {
  const desk = useDesk()
  const { act, can, me, people, labels, projects, milestones, types, issues, panel } = desk
  const [page, setPage] = React.useState(0)
  const [chosen, setChosen] = React.useState<Set<string>>(() => new Set(panel === "selected" && can.edit ? search(query, desk).slice(1, 4).map((i) => i.id) : []))
  const [spot, setSpot] = React.useState(-1)
  const last = React.useRef<string | null>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const heading = React.useRef<HTMLHeadingElement>(null)

  const every = React.useMemo(() => search(query, desk, true), [query, desk])
  const { tokens } = React.useMemo(() => readQuery(query), [query])
  const state = tokens.find((t) => (t.key === "state" || t.key === "is") && (t.value === "open" || t.value === "closed"))?.value
  const found = state ? every.filter((i) => i.state === state) : every
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE))
  const now = Math.min(page, pages - 1)
  const rows = found.slice(now * PER_PAGE, (now + 1) * PER_PAGE)
  const picked = rows.filter((i) => chosen.has(i.id))
  const open = every.filter((i) => i.state === "open").length
  const one = (key: string) => tokens.find((t) => t.key === key)?.value

  const ask = (next: string) => {
    onQuery(next)
    setPage(0)
    setChosen(new Set())
    setSpot(-1)
  }
  const goTo = (next: number) => {
    setPage(next)
    setSpot(-1)
    heading.current?.scrollIntoView({ block: "center" })
    heading.current?.focus({ preventScroll: true })
  }
  const byAuthor = useStable((login: string) => ask(setFilter(query, ["author"], [login])))
  const setState = (value: "open" | "closed") => ask(`state:${value} ${setFilter(query, ["state", "is"], [])}`.trim())

  const choose = useStable((id: string, range: boolean) => {
    const next = new Set(chosen)
    const on = !next.has(id)
    const ids = rows.map((i) => i.id)
    const a = last.current ? ids.indexOf(last.current) : -1
    const b = ids.indexOf(id)
    for (const each of range && a >= 0 ? ids.slice(Math.min(a, b), Math.max(a, b) + 1) : [id]) {
      if (on) next.add(each)
      else next.delete(each)
    }
    last.current = id
    setChosen(next)
  })
  /** Changes all that are ticked, and offers to put them back. */
  const all = async (what: string, turn: (issue: ThreadIssue) => ThreadIssueChanges) => {
    const before = picked
    setChosen(new Set())
    const done = await Promise.all(before.map((i) => act.update(i.id, turn(i))))
    const right = before.filter((_, n) => done[n])
    if (!right.length) return
    act.say(`${what} ${right.length}`)
    toast(`${what} ${right.length === 1 ? "one issue" : `${right.length} issues`}`, {
      action: {
        label: "Undo",
        onClick: () => {
          for (const i of right) void act.update(i.id, { state: i.state, reason: i.reason, duplicateOf: i.duplicateOf, labels: i.labels ?? [], assignees: i.assignees ?? [], milestone: i.milestone })
        },
      },
    })
  }

  const keyDown = useStable((e: KeyboardEvent) => {
    const el = e.target as HTMLElement
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || el.closest("input,textarea,[role=dialog],[role=menu],[role=listbox]")) return
    const move = { j: 1, ArrowDown: 1, k: -1, ArrowUp: -1 }[e.key]
    if (move && (e.key.length === 1 || list.current?.contains(el))) {
      e.preventDefault()
      const next = Math.max(0, Math.min(rows.length - 1, spot + move))
      setSpot(next)
      list.current?.querySelectorAll<HTMLElement>("[data-title]")[next]?.focus()
      return
    }
    const at = rows[spot]
    if (at && e.key === "x" && can.edit) choose(at.id, false)
    if (at && e.key === "o") act.open(at.id)
    if (e.key === "Escape" && chosen.size) setChosen(new Set())
  })
  React.useEffect(() => {
    window.addEventListener("keydown", keyDown)
    return () => window.removeEventListener("keydown", keyDown)
  }, [keyDown])

  const views = [
    ["Issues", OPEN, <OpenMark key="i" />],
    ...(me
      ? [
          ["Assigned to me", "state:open assignee:@me", <UsersIcon key="i" play="none" />],
          ["Created by me", "state:open author:@me", <SmileIcon key="i" play="none" />],
          ["Mentioned", "state:open mentions:@me", <AtSignIcon key="i" play="none" />],
        ]
      : []),
    ["Recent activity", "sort:updated-desc", <ClockIcon key="i" play="none" />],
  ] as [name: string, query: string, icon: React.ReactNode][]
  const view = views.find((v) => v[1] === query)
  const plain = query.trim() === OPEN

  const filterButton = "flex h-8 shrink-0 items-center gap-2 rounded-[6px] px-2 text-ink-2 hover:bg-hover hover:text-ink focus-ring-inset data-[state=open]:bg-hover max-sm:h-10"
  const filter = (name: string, keys: string[], options: Option[], values: string[], put: (ids: string[]) => string[], className?: string, multi = false) =>
    options.length > 0 && (
      <Picker title={`Filter by ${name.toLowerCase()}`} label={`Filter ${name.toLowerCase()}`} options={options} picked={values} multi={multi} onDone={(ids) => ask(setFilter(query, keys, put(ids)))}>
        <button type="button" className={cn(filterButton, className)}>
          {name} <Caret />
        </button>
      </Picker>
    )
  const byLogin = (key: string) => people.filter((p) => tokens.some((t) => t.key === key && !t.not && (t.value.toLowerCase() === p.login.toLowerCase() || (t.value === "@me" && p.id === me?.id)))).map((p) => p.id)
  const personOptions = people.map((p) => ({ id: p.id, words: `${p.login} ${p.name}`, lead: <Face person={p} size={20} />, text: p.login, note: p.name }))
  const none = (name: string): Option => ({ id: "none", words: `no ${name}`, text: `No ${name}` })
  const isNone = (name: string) => tokens.some((t) => t.key === "no" && t.value === name)
  const sort = one("sort") ?? "created-desc"
  const dot = (color: string) => <span className="mt-[3px] size-3.5 shrink-0 self-start rounded-full" style={{ background: color }} />

  const bulkLabels = labels.filter((l) => picked.length && picked.every((i) => i.labels?.includes(l.id))).map((l) => l.id)
  const bulkPeople = people.filter((p) => picked.length && picked.every((i) => i.assignees?.includes(p.id))).map((p) => p.id)
  const mix = (old: string[] = [], had: string[], now: string[]) => [...old.filter((id) => !had.includes(id) || now.includes(id)), ...now.filter((id) => !old.includes(id))]

  return (
    <div className="flex min-h-0 flex-1">
      <nav aria-label="Views" className="hidden w-64 shrink-0 border-e border-line pt-4 lg:block">
        <ul className="ps-4 pe-4">
          {views.map(([name, q, icon]) => {
            const on = view?.[0] === name
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-current={on ? "page" : undefined}
                  onClick={() => ask(q)}
                  className={cn("relative flex h-8 w-full items-center gap-2 rounded-[6px] px-2 text-start hover:bg-hover focus-ring", on && "bg-(--press) font-semibold before:absolute before:inset-y-1 before:-start-2 before:w-1 before:rounded-full before:bg-(--brand)")}
                >
                  <span className="flex text-ink-2">{icon}</span>
                  {name}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
      <main aria-labelledby="list-title" className="min-w-0 flex-1 px-4 pt-4 pb-16 md:px-6 lg:pt-6">
        <div className="flex min-h-8 items-center justify-between gap-3">
          <h1 ref={heading} id="list-title" data-start tabIndex={-1} className="text-[20px] leading-[30px] font-semibold outline-none max-lg:sr-only">
            {view?.[0] === "Issues" ? "All issues" : view?.[0] ?? "Issues"}
          </h1>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex h-8 items-center gap-2 rounded-[6px] text-[20px] font-semibold focus-ring max-sm:h-10 lg:hidden">
              {view?.[0] ?? "Issues"} <Caret className="text-ink-2" />
            </DropdownMenuTrigger>
            <DropdownMenuContent collisionPadding={8} align="start" sideOffset={4} data-density="comfortable" className={menu}>
              {views.map(([name, q, icon]) => (
                <DropdownMenuItem key={name} className={menuItem} onSelect={() => ask(q)}>
                  {icon} {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {can.create && (
            <Btn look="go" onClick={() => act.go("new")}>
              New issue
            </Btn>
          )}
        </div>
        <QueryBox key={query} query={query} onQuery={ask} />

        <section aria-label="Issues" className="mt-4 rounded-[6px] border border-line">
          <div className="flex min-h-12 items-center gap-3 rounded-t-[5px] border-b border-line bg-canvas ps-4 pe-2 max-md:flex-wrap max-md:gap-y-0 max-md:pe-0">
            {can.edit && (
              <Checkbox
                aria-label={picked.length ? "Select none" : "Select every issue on this page"}
                checked={picked.length === 0 || !rows.length ? false : picked.length === rows.length ? true : "indeterminate"}
                disabled={!rows.length}
                onCheckedChange={() => setChosen(picked.length ? new Set() : new Set(rows.map((i) => i.id)))}
                className={check}
              />
            )}
            {picked.length ? (
              <>
                <span className="font-semibold max-md:py-3">{picked.length} selected</span>
                <div className="ms-auto flex items-center max-md:ms-0 max-md:w-full max-md:overflow-x-auto max-md:border-t max-md:border-line max-md:[scrollbar-width:none]">
                  <DropdownMenu>
                    <DropdownMenuTrigger className={filterButton}>
                      Mark as <Caret />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu}>
                      <DropdownMenuItem className={menuItem} onSelect={() => void all("Reopened", () => ({ state: "open", reason: undefined, duplicateOf: undefined }))}>
                        <OpenMark /> Open
                      </DropdownMenuItem>
                      <DropdownMenuItem className={menuItem} onSelect={() => void all("Closed", () => ({ state: "closed", reason: "completed" }))}>
                        <DoneMark /> Completed
                      </DropdownMenuItem>
                      <DropdownMenuItem className={menuItem} onSelect={() => void all("Closed", () => ({ state: "closed", reason: "not-planned" }))}>
                        <StopMark /> Not planned
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Picker title="Label them" label="Filter labels" multi options={labels.map((l) => ({ id: l.id, words: l.name, lead: dot(l.color), text: l.name, below: l.description }))} picked={bulkLabels} onDone={(ids) => void all("Labelled", (i) => ({ labels: mix(i.labels, bulkLabels, ids) }))}>
                    <button type="button" className={filterButton}>
                      Label <Caret />
                    </button>
                  </Picker>
                  <Picker title="Assign them" label="Filter people" multi options={personOptions} picked={bulkPeople} onDone={(ids) => void all("Assigned", (i) => ({ assignees: mix(i.assignees, bulkPeople, ids) }))}>
                    <button type="button" className={filterButton}>
                      Assign <Caret />
                    </button>
                  </Picker>
                  <Picker title="Set the milestone" label="Filter milestones" options={milestones.map((m) => ({ id: m.id, words: m.title, text: m.title, below: dueWords(m, desk.clock) }))} picked={NONE} onDone={([id]) => id && void all("Moved", () => ({ milestone: id }))}>
                    <button type="button" className={filterButton}>
                      Milestone <Caret />
                    </button>
                  </Picker>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1 max-md:py-2">
                  {(["open", "closed"] as const).map((s) => (
                    <button key={s} type="button" aria-pressed={state === s} onClick={() => setState(s)} className={cn("flex h-8 items-center gap-2 rounded-[6px] px-1 focus-ring", tap, state === s ? "font-semibold" : "text-ink-2 hover:text-ink")}>
                      {s === "open" ? "Open" : "Closed"} <Count>{short(s === "open" ? open : every.length - open)}</Count>
                    </button>
                  ))}
                </div>
                <div className="flex items-center md:ms-auto md:gap-2 max-md:w-full max-md:overflow-x-auto max-md:border-t max-md:border-line max-md:[scrollbar-width:none]">
                  {filter("Author", ["author"], personOptions, byLogin("author"), (ids) => ids.map((id) => desk.person(id).login))}
                  {filter(
                    "Labels",
                    ["label"],
                    labels.map((l) => ({ id: l.id, words: l.name, lead: dot(l.color), text: l.name, below: l.description })),
                    labels.filter((l) => tokens.some((t) => t.key === "label" && !t.not && t.value.toLowerCase() === l.name.toLowerCase())).map((l) => l.id),
                    (ids) => ids.map((id) => labels.find((l) => l.id === id)!.name),
                    undefined,
                    true
                  )}
                  {filter(
                    "Projects",
                    ["project"],
                    projects.map((p) => ({ id: p.id, words: p.title, text: p.title })),
                    projects.filter((p) => one("project")?.toLowerCase() === p.title.toLowerCase()).map((p) => p.id),
                    (ids) => ids.map((id) => projects.find((p) => p.id === id)!.title),
                    "md:max-xl:hidden"
                  )}
                  {filter(
                    "Milestones",
                    ["milestone", "no"],
                    [none("milestone"), ...milestones.map((m) => ({ id: m.id, words: m.title, text: m.title }))],
                    isNone("milestone") ? ["none"] : milestones.filter((m) => one("milestone")?.toLowerCase() === m.title.toLowerCase()).map((m) => m.id),
                    (ids) => ids.map((id) => (id === "none" ? "no:milestone" : milestones.find((m) => m.id === id)!.title)),
                    "md:max-xl:hidden"
                  )}
                  {filter("Assignees", ["assignee", "no"], [none("assignee"), ...personOptions], isNone("assignee") ? ["none"] : byLogin("assignee"), (ids) => ids.map((id) => (id === "none" ? "no:assignee" : desk.person(id).login)))}
                  {filter(
                    "Types",
                    ["type"],
                    types.map((t) => ({ id: t.id, words: t.name, lead: dot(t.color), text: t.name })),
                    types.filter((t) => one("type")?.toLowerCase() === t.name.toLowerCase()).map((t) => t.id),
                    (ids) => ids.map((id) => types.find((t) => t.id === id)!.name),
                    "md:max-xl:hidden"
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger aria-label={`Sorted by ${SORTS.find((s) => s[0] === sort)?.[1] ?? "newest"}`} className={filterButton}>
                      <SortMark /> {SORTS.find((s) => s[0] === sort)?.[1] ?? "Newest"} <Caret />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent collisionPadding={8} align="end" sideOffset={4} data-density="comfortable" className={menu}>
                      <DropdownMenuRadioGroup value={sort} onValueChange={(v) => ask(setFilter(query, ["sort"], v === "created-desc" ? [] : [v]))}>
                        {SORTS.map(([value, name]) => (
                          <DropdownMenuRadioItem key={value} value={value} className={cn(menuItem, "pe-8")}>
                            {name}
                          </DropdownMenuRadioItem>
                        ))}
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </>
            )}
          </div>
          {rows.length ? (
            <ul ref={list}>
              {rows.map((i) => (
                <IssueRow key={i.id} issue={i} on={chosen.has(i.id)} onChoose={can.edit ? choose : undefined} onAuthor={byAuthor} />
              ))}
            </ul>
          ) : (
            <div className="px-4 py-16">
              {issues.length === 0 ? (
                <Blank icon={<OpenMark size={24} />} title="No issues yet" text="An issue is a place to write down a bug, an idea or a job, and to talk about it.">
                  {can.create && (
                    <Btn look="go" onClick={() => act.go("new")}>
                      Create the first one
                    </Btn>
                  )}
                </Blank>
              ) : (
                <Blank icon={<SearchIcon size={24} play="none" />} title="No results" text="Try other filters or fewer words.">
                  {!plain && <Btn onClick={() => ask(OPEN)}>Clear the filters</Btn>}
                </Blank>
              )}
            </div>
          )}
        </section>
        <p role="status" className="sr-only">
          {found.length} issues
        </p>
        {pages > 1 && (
          <nav aria-label="Pages" className="mt-4 flex items-center justify-center gap-1">
            <Btn look="quiet" disabled={now === 0} onClick={() => goTo(now - 1)} className="text-(--link)">
              <ChevronLeftIcon play="none" className="rtl:-scale-x-100" /> Previous
            </Btn>
            {Array.from({ length: pages }, (_, n) => (
              <button key={n} type="button" aria-current={n === now ? "page" : undefined} aria-label={`Page ${n + 1}`} onClick={() => goTo(n)} className={cn("h-8 min-w-8 rounded-[6px] px-2 focus-ring", tap, n === now ? "bg-(--brand) text-white" : "hover:bg-hover")}>
                {n + 1}
              </button>
            ))}
            <Btn look="quiet" disabled={now === pages - 1} onClick={() => goTo(now + 1)} className="text-(--link)">
              Next <ChevronRightIcon play="none" className="rtl:-scale-x-100" />
            </Btn>
          </nav>
        )}
      </main>
    </div>
  )
}

const IssueRow = React.memo(function IssueRow({ issue, on, onChoose, onAuthor }: { issue: ThreadIssue; on: boolean; onChoose?: (id: string, range: boolean) => void; onAuthor: (login: string) => void }) {
  const { labels, types, person, repo } = useDesk()
  const type = types.find((t) => t.id === issue.type)
  const own = labels.filter((l) => issue.labels?.includes(l.id))
  const said = comments(issue)
  const subs = issue.subIssues?.length
  return (
    <li className={cn("flex border-b border-line-soft last:rounded-b-[5px] last:border-b-0 has-[[data-title]:focus-visible]:bg-hover", on ? "bg-(--own)" : "hover:bg-(--hover)/40")}>
      {onChoose && (
        <Checkbox aria-label={`Select ${issue.title}`} checked={on} onClick={(e) => (e.preventDefault(), onChoose(issue.id, e.shiftKey))} className={cn(check, "ms-4 mt-[13px]")} />
      )}
      <StateMark issue={issue} className={cn("mt-[13px] shrink-0", onChoose ? "ms-3" : "ms-4")} />
      <div className="min-w-0 flex-1 ps-2.5 pt-[9px] pb-[10px] pe-3">
        <div className="text-[16px] leading-6 [overflow-wrap:anywhere]">
          <IssueLink issue={issue} title className="font-medium text-ink hover:text-(--link) hover:underline" />
          {own.length > 0 && (
            <span className="ms-1">
              {own.map((l) => (
                <LabelPill key={l.id} label={l} className="me-1 align-[1px]" />
              ))}
            </span>
          )}
        </div>
        <div className="mt-[3px] text-[12px] leading-[18px] text-ink-2">
          {type && <TypePill type={type} className="me-1" />}
          <span className="max-sm:hidden">{repo}</span>#{issue.number} ·{" "}
          <button
            type="button"
            title={`Issues of ${person(issue.author).login}`}
            onClick={() => onAuthor(person(issue.author).login)}
            className={cn("rounded-[3px] underline decoration-dotted underline-offset-[2.8px] hover:text-(--link) focus-ring", tapSmall)}
          >
            {person(issue.author).login}
          </button>{" "}
          opened <When at={issue.at} />
          {subs ? ` · ${subs} sub-issue${subs === 1 ? "" : "s"}` : ""}
        </div>
      </div>
      <div className="flex shrink-0 items-center text-[12px] text-ink-2 max-md:hidden">
        <span className="flex w-[52px] items-center gap-1">
          {!!issue.pulls?.length && (
            <>
              <GitPullRequestIcon play="none" className="text-(--go-ink)" aria-label="Linked pull requests" /> {issue.pulls.length}
            </>
          )}
        </span>
        <span className="flex w-[52px] items-center gap-1">
          {said > 0 && (
            <>
              <TalkMark label="Comments" /> {said}
            </>
          )}
        </span>
        <span className="flex w-[92px] justify-end pe-4">
          <Faces ids={issue.assignees ?? NONE} person={person} />
        </span>
      </div>
    </li>
  )
})

const FILTERS: [key: string, text: string][] = [
  ["state", "Open or closed"],
  ["author", "Who opened it"],
  ["assignee", "Who works on it"],
  ["label", "A label"],
  ["milestone", "A milestone"],
  ["type", "A type"],
  ["project", "A project"],
  ["mentions", "Who is named in it"],
  ["reason", "Why it was closed"],
  ["no", "Something that is not set"],
  ["sort", "The order"],
]

/** The query, with what it understands in colour. The letters are drawn under a field that only shows its cursor. */
function QueryBox({ query, onQuery }: { query: string; onQuery: (query: string) => void }) {
  const { people, labels, milestones, types, projects } = useDesk()
  const [text, setText] = React.useState(query)
  const [caret, setCaret] = React.useState(-1)
  const [at, setAt] = React.useState(-1)
  const input = React.useRef<HTMLInputElement>(null)
  const under = React.useRef<HTMLDivElement>(null)
  const id = React.useId()

  const before = caret < 0 ? "" : text.slice(0, caret)
  const word = /(?:^|\s)(-?(?:[a-z]+:)?(?:"[^"]*|[^\s"]*))$/i.exec(before)?.[1] ?? ""
  const [, not = "", key, part] = /^(-?)([a-z]+):"?(.*)$/i.exec(word) ?? []
  const known = key && FILTERS.some(([k]) => k === key.toLowerCase())
  const values: Record<string, string[]> = {
    state: ["open", "closed"],
    author: ["@me", ...people.map((p) => p.login)],
    assignee: ["@me", ...people.map((p) => p.login)],
    mentions: ["@me", ...people.map((p) => p.login)],
    label: labels.map((l) => l.name),
    milestone: milestones.map((m) => m.title),
    type: types.map((t) => t.name),
    project: projects.map((p) => p.title),
    reason: ["completed", "not planned", "duplicate"],
    no: ["label", "assignee", "milestone", "project", "type"],
    sort: SORTS.map((s) => s[0]),
  }
  const options =
    caret < 0
      ? []
      : known
        ? values[key.toLowerCase()].filter((v) => v.toLowerCase().includes(part.toLowerCase()) && v.toLowerCase() !== part.toLowerCase()).slice(0, 8).map((v) => ({ id: v, text: v, note: "", put: `${not}${key}:${/\s/.test(v) ? `"${v}"` : v} ` }))
        : FILTERS.filter(([k]) => k.startsWith(word.replace(/^-/, "").toLowerCase())).map(([k, note]) => ({ id: k, text: `${k}:`, note, put: `${word.startsWith("-") ? "-" : ""}${k}:` }))
  const open = options.length > 0 && (word !== "" || before === "" || /\s$/.test(before))

  const choose = (put: string) => {
    const from = caret - word.length
    const next = text.slice(0, from) + put + text.slice(caret)
    setText(next)
    setAt(-1)
    requestAnimationFrame(() => {
      input.current?.setSelectionRange(from + put.length, from + put.length)
      setCaret(from + put.length)
    })
  }
  const send = () => {
    setCaret(-1)
    if (text.trim() !== query.trim()) onQuery(text.trim())
  }
  const parts: React.ReactNode[] = []
  let done = 0
  for (const t of readQuery(text).tokens) {
    if (!FILTERS.some(([k]) => k === t.key) && t.key !== "is") continue
    const colon = text.indexOf(":", t.from) + 1
    parts.push(
      text.slice(done, colon),
      <span key={t.from} className="rounded-[3px] bg-(--own) text-(--link)">
        {text.slice(colon, t.to)}
      </span>
    )
    done = t.to
  }
  parts.push(text.slice(done))
  const letters = "px-3 text-[14px] leading-[30px] whitespace-pre max-sm:text-[16px]"

  return (
    <search className="relative mt-4 block">
      <form
        className="flex h-8 max-sm:h-10"
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <div className="relative min-w-0 flex-1 rounded-s-[6px] border border-edge bg-field focus-within:border-(--focus) focus-within:shadow-[inset_0_0_0_1px_var(--focus)]">
          <div ref={under} aria-hidden className={cn(letters, "pointer-events-none absolute inset-y-0 start-0 end-8 overflow-hidden max-sm:leading-[38px]")}>
            {parts}
          </div>
          <input
            ref={input}
            data-key="query"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-activedescendant={open && at >= 0 ? `${id}-${at}` : undefined}
            aria-label="Search and filter the issues"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setCaret(e.target.selectionStart ?? -1)
              setAt(-1)
            }}
            onSelect={(e) => document.activeElement === e.currentTarget && setCaret(e.currentTarget.selectionStart ?? -1)}
            onScroll={(e) => under.current && (under.current.scrollLeft = e.currentTarget.scrollLeft)}
            onBlur={() => setCaret(-1)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return
              if (e.key === "Escape") {
                e.preventDefault()
                if (open) return setCaret(-1)
                setText(query)
                return e.currentTarget.blur()
              }
              if (!open) return
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                setAt((at + (e.key === "ArrowDown" ? 1 : at < 0 ? 0 : -1) + options.length) % options.length)
              } else if ((e.key === "Enter" && at >= 0) || (e.key === "Tab" && at >= 0)) {
                e.preventDefault()
                choose(options[at].put)
              }
            }}
            className={cn(letters, "absolute inset-y-0 start-0 h-full w-full bg-transparent pe-9 text-transparent caret-(--ink) outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 selection:bg-(--link)/25 selection:text-transparent")}
          />
          {text && text.trim() !== OPEN && (
            <button
              type="button"
              aria-label="Clear the filters"
              onClick={() => onQuery(OPEN)}
              className={cn("absolute inset-y-0 end-1 my-auto grid size-6 place-items-center rounded-[6px] text-ink-2 hover:text-ink focus-ring", tapSmall, "absolute")}
            >
              <CircleXIcon variant="solid" play="none" />
            </button>
          )}
        </div>
        <button type="submit" aria-label="Search" className="grid w-8 shrink-0 place-items-center rounded-e-[6px] border border-s-0 border-edge bg-(--button) text-ink-2 hover:bg-(--button-hover) focus-ring max-sm:w-10">
          <SearchIcon play="none" />
        </button>
      </form>
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-label="Filters" className="absolute inset-x-0 top-[calc(100%+4px)] z-30 max-h-80 overflow-y-auto rounded-[12px] bg-surface p-2 shadow-(--elev-pop) animate-in fade-in-0 slide-in-from-top-2 duration-200 motion-reduce:animate-none">
          {options.map((o, n) => (
            <li
              key={o.id}
              id={`${id}-${n}`}
              role="option"
              aria-selected={n === at}
              onPointerDown={(e) => {
                e.preventDefault()
                choose(o.put)
              }}
              onPointerMove={() => n !== at && setAt(n)}
              className={cn("flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-[6px] px-2 max-sm:min-h-11", n === at && "bg-hover")}
            >
              <span className="truncate">{o.text}</span>
              <span className="shrink-0 text-[12px] text-ink-2">{o.note}</span>
            </li>
          ))}
        </ul>
      )}
    </search>
  )
}

/* While it loads, and when there is nothing */

function Blank({ icon, title, text, alert = false, children }: { icon: React.ReactNode; title: string; text: string; alert?: boolean; children?: React.ReactNode }) {
  return (
    <div role={alert ? "alert" : undefined} className="mx-auto flex max-w-[440px] flex-col items-center text-center">
      <span aria-hidden className="mb-3 text-ink-2">
        {icon}
      </span>
      <h2 className="text-[20px] leading-7 font-semibold">{title}</h2>
      <p className="mt-1 text-ink-2">{text}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

const Bone = ({ className, style }: { className?: string; style?: React.CSSProperties }) => <span style={style} className={cn("block rounded-[6px] bg-(--fill) animate-pulse motion-reduce:animate-none", className)} />

function IssueSkeleton() {
  return (
    <main aria-label="Issue" aria-busy className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-4 md:px-6 lg:pt-6">
      <h1 className="sr-only">Loading the issue</h1>
      <Bone className="my-1 h-8 w-[62%]" />
      <Bone className="mt-4 h-8 w-20 rounded-full" />
      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <div className="min-w-0 flex-1">
          {[232, 104, 146].map((height, n) => (
            <div key={n} className="mb-4 rounded-[6px] border border-line" style={{ height }}>
              <div className="flex h-[38px] items-center gap-2 border-b border-line bg-canvas ps-[7px]">
                <Bone className="size-6 rounded-full" />
                <Bone className="h-3.5 w-40" />
              </div>
              <div className="flex flex-col gap-2.5 p-4">
                <Bone className="h-3.5 w-[92%]" />
                <Bone className="h-3.5 w-[64%]" />
                {n === 0 && <Bone className="mt-3 h-3.5 w-[86%]" />}
                {n === 0 && <Bone className="h-3.5 w-[48%]" />}
              </div>
            </div>
          ))}
        </div>
        <div className="w-full shrink-0 md:w-[256px] md:px-2 lg:w-[296px]">
          {[0, 1, 2, 3, 4].map((n) => (
            <div key={n} className="h-[74px] border-b border-line-soft pt-3 first:-mt-1">
              <Bone className="h-3 w-20" />
              <Bone className="mt-3 h-3 w-32" />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

function ListSkeleton() {
  return (
    <div className="flex flex-1">
      <div className="hidden w-64 shrink-0 border-e border-line px-4 pt-4 lg:block">
        {[0, 1, 2, 3, 4].map((n) => (
          <Bone key={n} className="mb-3 h-5 w-[70%]" />
        ))}
      </div>
      <main aria-label="Issues" aria-busy className="min-w-0 flex-1 px-4 pt-4 md:px-6 lg:pt-6">
        <h1 className="sr-only">Loading the issues</h1>
        <Bone className="h-8 w-36" />
        <Bone className="mt-4 h-8 w-full" />
        <div className="mt-4 rounded-[6px] border border-line">
          <div className="h-12 rounded-t-[5px] border-b border-line bg-canvas" />
          {[62, 48, 71, 40, 55, 66, 44].map((w, n) => (
            <div key={n} className="h-[65px] border-b border-line-soft ps-[52px] pt-4 last:border-b-0">
              <Bone className="h-4" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

/* Small parts */

const button =
  "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-line px-3 text-[14px] leading-5 font-medium whitespace-nowrap select-none transition-colors duration-80 focus-ring max-sm:after:absolute max-sm:after:inset-x-0 max-sm:after:-inset-y-1 disabled:cursor-not-allowed"

function Btn({ look: kind = "plain", busy = false, disabled, className, children, ...props }: React.ComponentProps<"button"> & { look?: "plain" | "go" | "quiet" | "danger"; busy?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      disabled={disabled}
      aria-disabled={busy || undefined}
      aria-busy={busy || undefined}
      onClick={(e) => (busy ? e.preventDefault() : props.onClick?.(e))}
      className={cn(
        button,
        kind === "plain" && "bg-(--button) text-(--button-ink) hover:bg-(--button-hover) active:bg-(--button-press) disabled:text-ink-2 disabled:opacity-60",
        kind === "go" && "border-(--go-line) bg-(--go) text-white hover:bg-(--go-hover) active:bg-(--go-press) disabled:bg-(--go-off) disabled:text-white/80",
        kind === "danger" && "bg-(--button) text-(--danger-ink) hover:border-(--danger-fill) hover:bg-(--danger-fill) hover:text-white",
        kind === "quiet" && "border-transparent hover:bg-hover disabled:text-ink-2 disabled:opacity-60 disabled:hover:bg-transparent",
        className
      )}
    >
      {busy && <Spinner className="size-4" />}
      {children}
    </button>
  )
}

const field =
  "h-8 w-full rounded-[6px] border border-edge bg-field px-2 text-[14px] text-ink focus-ring-inset placeholder:text-ink-2 aria-invalid:border-(--danger-ink) max-sm:h-10 max-sm:text-[16px]"
const check = "rounded-[3px] ease-linear duration-80 enabled:active:scale-100"

function Tip({ label, keys, children }: { label: string; keys?: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      {/* The focus a menu gives back does not open it again, only the keyboard does. */}
      <TooltipTrigger asChild onFocus={(e) => !e.currentTarget.matches(":focus-visible") && e.preventDefault()}>
        {children}
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={4} data-density="comfortable" className={cn(look, "max-w-[250px] rounded-[6px] bg-(--tip) px-2 py-1 text-[12px] leading-[18px] font-normal text-white shadow-none data-[state=delayed-open]:zoom-in-100")}>
        {label}
        {keys && <span className="text-white/80">{keys}</span>}
      </TooltipContent>
    </Tooltip>
  )
}

function CopyButton({ label, text, what, small = false, className }: { label: string; text: () => string; what: string; small?: boolean; className?: string }) {
  const { act } = useDesk()
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setDone(false), 2000)
    return () => clearTimeout(timer)
  }, [done])
  return (
    <Tip label={done ? "Copied" : label}>
      <button
        type="button"
        aria-label={label}
        onClick={() => {
          act.copy(text(), what)
          setDone(true)
        }}
        className={cn("grid shrink-0 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", small ? "size-7" : "size-8", tapSmall, className)}
      >
        {done ? <CheckIcon play="none" className="text-(--go-ink)" /> : <CopyIcon play="none" />}
      </button>
    </Tip>
  )
}

function DialogTop({ title }: { title: string }) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-line-soft ps-4 pe-2">
      <DialogTitle className="min-w-0 truncate text-[14px] leading-[21px] font-semibold tracking-normal">{title}</DialogTitle>
      <DialogClose aria-label="Close" className={cn("grid size-8 shrink-0 place-items-center rounded-[6px] text-ink-2 hover:bg-hover focus-ring", tapSmall)}>
        <XIcon play="none" />
      </DialogClose>
    </div>
  )
}

function Confirm({ open, onOpenChange, title, text, action, calm = false, onYes }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; text: string; action: string; calm?: boolean; onYes: () => void }) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent data-density="comfortable" className={cn(dialog, "sm:max-w-[400px]")}>
        <AlertDialogTitle className="flex min-h-12 items-center border-b border-line-soft px-4 text-[14px] leading-[21px] font-semibold tracking-normal">{title}</AlertDialogTitle>
        <AlertDialogDescription className="p-4 text-[14px] leading-[21px] text-ink">{text}</AlertDialogDescription>
        <div className="flex justify-end gap-2 px-4 pb-4">
          <AlertDialogCancel className={cn(button, "min-w-0 gap-2 bg-(--button) text-(--button-ink) shadow-none hover:bg-(--button-hover) active:scale-100 active:bg-(--button-press)")}>Cancel</AlertDialogCancel>
          <Btn
            look={calm ? "go" : "danger"}
            onClick={() => {
              onOpenChange(false)
              onYes()
            }}
          >
            {action}
          </Btn>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** The picture of a person: their own, or their initials. */
function Face({ person, size, named = false, className }: { person: ThreadPerson; size: number; named?: boolean; className?: string }) {
  return (
    <span
      role={named ? "img" : undefined}
      aria-label={named ? `${person.login}, ${person.name}` : undefined}
      aria-hidden={named ? undefined : true}
      title={named ? person.login : undefined}
      className={cn("grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold text-white shadow-[0_0_0_1px_var(--face-line)] [&>svg]:size-full", className)}
      style={{ width: size, height: size, background: person.color ?? "#57606a", fontSize: Math.round(size * 0.42), lineHeight: 1 }}
    >
      {person.avatar ?? initials(person.name).slice(0, size < 20 ? 1 : 2)}
    </span>
  )
}

function Faces({ ids, person }: { ids: string[]; person: (id: string) => ThreadPerson }) {
  if (!ids.length) return null
  return (
    <span className="flex">
      {ids.slice(0, 3).map((id, n) => (
        <Face key={id} person={person(id)} size={20} named className={cn(n > 0 && "-ms-2 outline-2 outline-page")} />
      ))}
      {ids.length > 3 && <span className="ms-1 text-[12px]">+{ids.length - 3}</span>}
    </span>
  )
}

const Who = ({ person, className }: { person: ThreadPerson; className?: string }) => (
  <span title={person.name} className={cn("text-ink", className)}>
    {person.login}
  </span>
)

function IssueLink({ issue, number = false, title = false, className }: { issue: ThreadIssue; number?: boolean; title?: boolean; className?: string }) {
  const { href, act } = useDesk()
  const to = href(issue.number)
  return (
    <a href={to} {...(title && { "data-title": "" })} onClick={(e) => act.leave(e, to)} className={cn("rounded-[3px] focus-ring", className)}>
      <Inline text={issue.title} plain />
      {number && ` #${issue.number}`}
    </a>
  )
}

/** A label in its own colour. On light the text turns black or white, on dark the text is a lighter shade on a tint. */
function LabelPill({ label, className }: { label: ThreadLabel; className?: string }) {
  const tones = React.useMemo(() => labelTones(label.color), [label.color])
  return (
    <span
      title={label.description}
      className={cn(
        "inline-flex h-5 max-w-full items-center rounded-full border border-transparent bg-(--tag) px-[7px] text-[12px] leading-[18px] font-semibold whitespace-nowrap text-(--tag-ink) dark:border-(--tag-line-dark) dark:bg-(--tag-dark) dark:text-(--tag-ink-dark)",
        className
      )}
      style={tones}
    >
      <span className="truncate">{label.name}</span>
    </span>
  )
}

function TypePill({ type, className }: { type: ThreadType; className?: string }) {
  const tones = React.useMemo(() => labelTones(type.color), [type.color])
  return (
    <span
      title={type.description}
      className={cn(
        "inline-flex h-5 items-center rounded-full border border-(--type-line) bg-(--type) px-1.5 text-[12px] leading-[18px] font-semibold text-(--type-ink) dark:border-(--tag-line-dark) dark:bg-(--tag-dark) dark:text-(--tag-ink-dark)",
        className
      )}
      style={tones}
    >
      {type.name}
    </span>
  )
}

const cache = new Map<string, React.CSSProperties>()
function labelTones(color: string) {
  const old = cache.get(color)
  if (old) return old
  const hex = /^#?([0-9a-f]{6})$/i.exec(color)?.[1] ?? "818b98"
  const [r, g, b] = [0, 2, 4].map((n) => parseInt(hex.slice(n, n + 2), 16))
  const seen = (r * 0.2126 + g * 0.7152 + b * 0.0722) / 255
  const [high, low] = [Math.max(r, g, b) / 255, Math.min(r, g, b) / 255]
  const light = (high + low) / 2
  const span = high - low
  const strong = span ? span / (1 - Math.abs(2 * light - 1)) : 0
  const [R, G, B] = [r / 255, g / 255, b / 255]
  const turn = !span ? 0 : high === R ? ((G - B) / span + 6) % 6 : high === G ? (B - R) / span + 2 : (R - G) / span + 4
  const lift = light * 100 + Math.max(0, 0.6 - seen) * 100
  const shade = `hsl(${Math.round(turn * 60)} ${Math.round(strong * 100)}% ${Math.min(100, Math.round(lift))}%`
  /* White or black, whichever reads better on the colour. */
  const f = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  const bright = (k: number, white = 0) => {
    const [x, y, z] = [R, G, B].map((v) => f(v * k * (1 - white) + white))
    return 0.2126 * x + 0.7152 * y + 0.0722 * z + 0.05
  }
  const ink = 1.05 / bright(1) >= 4.5 ? "#ffffff" : "#000000"
  /* A type is written in its own colour on a tint of it, as dark as it has to be. */
  let deep = 1
  while (deep > 0 && bright(1, 0.88) / bright(deep) < 5.7) deep -= 0.05
  const tones = {
    "--tag": `#${hex}`,
    "--tag-ink": ink,
    "--tag-dark": `rgb(${r} ${g} ${b} / 0.18)`,
    "--tag-ink-dark": `${shade})`,
    "--tag-line-dark": `${shade} / 0.3)`,
    "--type": `rgb(${r} ${g} ${b} / 0.12)`,
    "--type-line": `rgb(${r} ${g} ${b} / 0.4)`,
    "--type-ink": `rgb(${[r, g, b].map((v) => Math.round(v * deep)).join(" ")})`,
  } as React.CSSProperties
  cache.set(color, tones)
  return tones
}

const Count = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("inline-grid h-5 min-w-5 place-items-center rounded-full bg-(--fill) px-1.5 text-[12px] leading-[18px] font-semibold text-ink", className)}>{children}</span>
)

function StatePill({ issue }: { issue: ThreadIssue }) {
  const { issue: find } = useDesk()
  const open = issue.state === "open"
  const done = !open && issue.reason !== "not-planned" && issue.reason !== "duplicate"
  const twin = issue.duplicateOf ? find(issue.duplicateOf) : undefined
  const Mark = open ? OpenMark : done ? DoneMark : StopMark
  return (
    <span className={cn("inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 font-semibold text-white", open ? "bg-(--go)" : done ? "bg-(--done)" : "bg-(--stop)")}>
      <Mark /> {open ? "Open" : done ? "Closed" : twin ? `Duplicate of #${twin.number}` : "Not planned"}
    </span>
  )
}

/* Marks of this screen, on a 16 grid like the icons */

type MarkProps = { size?: number; className?: string }
const Mark = ({ size = 16, className, label, children }: MarkProps & { label?: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("shrink-0", className)}>
    {children}
  </svg>
)
const Circle = () => <circle cx="8" cy="8" r="7.1" />
const OpenMark = ({ label, ...props }: MarkProps & { label?: string }) => (
  <Mark label={label} {...props}>
    <Circle />
    <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
  </Mark>
)
const DoneMark = ({ label, ...props }: MarkProps & { label?: string }) => (
  <Mark label={label} {...props}>
    <Circle />
    <path d="m5.2 8.3 1.9 1.9 3.7-4.1" />
  </Mark>
)
const StopMark = ({ label, ...props }: MarkProps & { label?: string }) => (
  <Mark label={label} {...props}>
    <Circle />
    <path d="m5.6 10.4 4.8-4.8" />
  </Mark>
)
/** How an issue is doing. */
function StateMark({ issue, className }: { issue: ThreadIssue; className?: string }) {
  if (issue.state === "open") return <OpenMark label="Open" className={cn("text-(--go-ink)", className)} />
  if (issue.reason === "not-planned" || issue.reason === "duplicate") return <StopMark label={issue.reason === "duplicate" ? "Closed as a duplicate" : "Closed as not planned"} className={cn("text-ink-2", className)} />
  return <DoneMark label="Closed" className={cn("text-(--done-ink)", className)} />
}
function PullMark({ pull, className }: { pull: ThreadPull; className?: string }) {
  const Glyph = pull.state === "merged" ? GitMergeIcon : GitPullRequestIcon
  return <Glyph play="none" aria-label={`Pull request, ${pull.state}`} className={cn("shrink-0", { open: "text-(--go-ink)", draft: "text-ink-2", merged: "text-(--done-ink)", closed: "text-(--danger-ink)" }[pull.state], className)} />
}
const SubMark = (props: MarkProps) => (
  <Mark {...props}>
    <circle cx="4" cy="4" r="2.6" />
    <circle cx="12" cy="11.8" r="2.6" />
    <path d="M4 6.8v2.4a2.6 2.6 0 0 0 2.6 2.6h2.6" />
  </Mark>
)
const SignMark = (props: MarkProps) => (
  <Mark {...props}>
    <path d="M8 1v2.6M8 9.2V15M2.4 3.7h8.9l2.9 2.7-2.9 2.7H2.4Z" />
  </Mark>
)
const HeadMark = () => (
  <Mark>
    <path d="M4 2.6v10.8M12 2.6v10.8M4 8h8" />
  </Mark>
)
const QuoteMark = () => (
  <Mark>
    <path d="M1.8 7v6.2M5.4 3.2H15M5.4 8.2H15M5.4 13.2H15" />
  </Mark>
)
const ReferMark = () => (
  <Mark>
    <path d="M8 3H3.4A1.4 1.4 0 0 0 2 4.4v6.2A1.4 1.4 0 0 0 3.4 12h1.4v2.4L7.6 12h5A1.4 1.4 0 0 0 14 10.6V9.2M10.6 1.8H14v3.4M13.8 2 8.8 7" />
  </Mark>
)
const SlashMark = () => (
  <Mark>
    <rect x="1.6" y="1.6" width="12.8" height="12.8" rx="1.8" />
    <path d="m5.6 11 4.8-6" />
  </Mark>
)
const SortMark = () => (
  <Mark>
    <path d="M1.4 3.4h7M1.4 7.6h5M1.4 11.8h3M12 3v10M9.6 10.8 12 13.2l2.4-2.4" />
  </Mark>
)
const TalkMark = ({ label }: { label: string }) => (
  <Mark label={label}>
    <path d="M2.4 1.9h11.2a1 1 0 0 1 1 1v7.6a1 1 0 0 1-1 1H8.4l-3 2.8v-2.8h-3a1 1 0 0 1-1-1V2.9a1 1 0 0 1 1-1Z" />
  </Mark>
)
const Caret = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden className={cn("-mx-1 shrink-0", className)}>
    <path d="M4.4 6.4h7.2a.35.35 0 0 1 .25.6l-3.6 3.6a.35.35 0 0 1-.5 0L4.15 7a.35.35 0 0 1 .25-.6Z" />
  </svg>
)
/** How far a set is, as a ring. */
const Ring = ({ value, size, className }: { value: number; size: number; className?: string }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" strokeWidth="2" aria-hidden className={cn("shrink-0 -rotate-90", className)}>
    <circle cx="8" cy="8" r="6.5" className="stroke-line" />
    <circle cx="8" cy="8" r="6.5" pathLength="100" strokeDasharray={`${Math.min(1, value) * 100} 100`} className="stroke-(--done) transition-[stroke-dasharray] duration-200 motion-reduce:transition-none" />
  </svg>
)

/* Helpers */

/** Arrow keys between the buttons of a row. */
function rove(e: React.KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  if (!step && e.key !== "Home" && e.key !== "End") return
  const all = [...e.currentTarget.querySelectorAll<HTMLElement>("button")].filter((b) => b.getClientRects().length)
  const at = all.indexOf(document.activeElement as HTMLElement)
  if (at < 0) return
  e.preventDefault()
  const way = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
  const next = all[step ? (at + step * way + all.length) % all.length : e.key === "Home" ? 0 : all.length - 1]
  next.focus()
  if (next.getAttribute("role") === "tab") next.click()
}

function useStable<A extends unknown[], R>(run: (...args: A) => R) {
  const latest = React.useRef(run)
  React.useLayoutEffect(() => {
    latest.current = run
  })
  return React.useCallback((...args: A) => latest.current(...args), [])
}

/** Runs something once a menu is gone and its button has the focus again, so what opens then gives it back there. */
function useAfterMenu() {
  const waiting = React.useRef<(() => void) | null>(null)
  return {
    after: (run: () => void) => {
      waiting.current = run
    },
    onCloseAutoFocus: () => {
      if (waiting.current) setTimeout(waiting.current)
      waiting.current = null
    },
  }
}

/** The time it is. Null on the server and in the first picture, so both draw the same. */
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

const shortDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const longDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
const moment = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })

/** "3h ago", and after a month "on Oct 20". */
function When({ at }: { at: string }) {
  const { clock } = useDesk()
  const time = Date.parse(at)
  const minutes = clock === null ? Infinity : Math.max(0, (clock - time) / 60000)
  const same = clock !== null && new Date(clock).getUTCFullYear() === new Date(time).getUTCFullYear()
  const text =
    minutes < 1
      ? "now"
      : minutes < 60
        ? `${Math.floor(minutes)}m ago`
        : minutes < 1440
          ? `${Math.floor(minutes / 60)}h ago`
          : minutes < 10080
            ? `${Math.floor(minutes / 1440)}d ago`
            : minutes < 43200
              ? `${Math.floor(minutes / 10080)}w ago`
              : `on ${formatDate(at, same ? shortDay : longDay)}`
  return (
    <time dateTime={at} title={`${formatDate(at, moment)} UTC`}>
      {text}
    </time>
  )
}

const isLate = (m: ThreadMilestone, clock: number | null) => !!m.due && clock !== null && Date.parse(`${m.due}T23:59:59Z`) < clock && (m.progress ?? 0) < 100
function dueWords(m: ThreadMilestone, clock: number | null) {
  const done = m.progress === undefined ? "" : `${Math.round(m.progress)}% complete`
  if (!m.due) return ["No due date", done].filter(Boolean).join(", ")
  const days = clock === null ? 0 : Math.floor((clock - Date.parse(`${m.due}T00:00:00Z`)) / 864e5)
  return [isLate(m, clock) ? `Past due by ${days === 1 ? "a day" : `${days} days`}` : `Due by ${formatDate(`${m.due}T00:00:00Z`, longDay)}`, done].filter(Boolean).join(", ")
}

const short = (n: number) => (n >= 5000 ? `${Math.floor(n / 1000)}k+` : n.toLocaleString("en-US"))
const words = (list: string[]) => (list.length < 2 ? (list[0] ?? "") : `${list.slice(0, -1).join(", ")} and ${list.at(-1)}`)
const sameIds = (a: string[], b: string[]) => a.length === b.length && a.every((id) => b.includes(id))
const addNew = (line: ThreadIssue["timeline"] = [], events: ThreadEvent[]) => [...line, ...events.filter((e) => !line.some((l) => l.id === e.id))]
const plainWords = (text: string) => text.replace(/[*_`~]|\[([^\]]*)\]\([^)]*\)/g, "$1").slice(0, 120)
const isSafe = (href: string) => /^(https?:|mailto:|tel:|\/|#)/i.test(href)
const isPicture = (src: string) => /^(https?:\/\/|\/|blob:|data:image\/(png|jpe?g|gif|webp);)/i.test(src)
