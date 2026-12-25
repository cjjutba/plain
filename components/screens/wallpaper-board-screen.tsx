"use client"

import * as React from "react"

import "@fontsource-variable/inter"

import { AlignLeftIcon } from "@/components/icons/align-left"
import { ArchiveIcon } from "@/components/icons/archive"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { BellIcon } from "@/components/icons/bell"
import { CalendarIcon } from "@/components/icons/calendar"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronsLeftIcon } from "@/components/icons/chevrons-left"
import { ChevronsRightIcon } from "@/components/icons/chevrons-right"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { ExpandIcon } from "@/components/icons/expand"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { EyeIcon } from "@/components/icons/eye"
import { FilterIcon } from "@/components/icons/filter"
import { GlobeIcon } from "@/components/icons/globe"
import { GridIcon } from "@/components/icons/grid"
import { ImageIcon } from "@/components/icons/image"
import { InboxIcon } from "@/components/icons/inbox"
import { KanbanIcon } from "@/components/icons/kanban"
import { LayersIcon } from "@/components/icons/layers"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { LockIcon } from "@/components/icons/lock"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MessageIcon } from "@/components/icons/message"
import { MoreIcon } from "@/components/icons/more"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { SearchIcon } from "@/components/icons/search"
import { StarIcon } from "@/components/icons/star"
import { TableIcon } from "@/components/icons/table"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { attempt, followLink, initials, localDay, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"

/*
 * A board of cards over a wallpaper. Lists scroll by themselves, cards and
 * lists are dragged, and the card window, the table, the planner and the
 * inbox all show the same cards.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, light and dark, so nothing outside it changes. Change the colours
 * here. --frame is behind the panels when more than one is open, --tray a
 * list, --tile a card, --side the right half of the card window, --veil what
 * lies over the page while a window is open. The colours of the labels are in
 * PAINT and the drawings are in WALLPAPERS, both right below.
 */
const look = [
  "[font-family:'Inter_Variable',-apple-system,system-ui,sans-serif]",
  "[--page:#ffffff] [--surface:#ffffff] [--canvas:#f8f8f8] [--field:#ffffff] [--frame:#e4e6ea] [--tray:#f1f2f4] [--tile:#ffffff] [--side:#f8f8f8]",
  "[--fill:rgb(5_21_36/0.06)] [--hover:rgb(11_18_14/0.1)] [--ink:#292a2e] [--ink-2:#505258] [--ink-3:#63666e]",
  "[--line:rgb(11_18_14/0.14)] [--line-soft:rgb(11_18_14/0.1)] [--line-field:#8c8f97] [--card-radius:18px] [--edge:#7d8088] [--pick:#e9f2fe] [--veil:rgb(5_12_31/0.36)]",
  "[--brand:#1868db] [--brand-ink:#ffffff] [--press:#1558bc] [--focus:#357de8] [--ok:#5b7f24] [--ok-soft:#eff8dc] [--ok-ink:#4c6b1f]",
  "[--danger:#c9372c] [--danger-soft:#ffeceb] [--danger-ink:#ae2e24] [--danger-fill:#c9372c] [--late-ink:#ffffff] [--soon:#fbc828] [--soon-soft:#fff5db] [--soon-ink:#8a4200] [--now:#803fa5] [--now-ink:#ffffff]",
  "[--elev-card:0_1px_1px_rgb(30_31_33/0.25),0_0_1px_rgb(30_31_33/0.31)] [--elev-pop:0_8px_12px_rgb(30_31_33/0.15),0_0_1px_rgb(30_31_33/0.31)] [--radius:6px]",
  "dark:[--page:#1f1f21] dark:[--surface:#2b2c2f] dark:[--canvas:#18191a] dark:[--field:#242528] dark:[--frame:#1b1c1e] dark:[--tray:#101204] dark:[--tile:#242528] dark:[--side:#18191a]",
  "dark:[--fill:rgb(206_206_217/0.09)] dark:[--hover:rgb(227_228_242/0.14)] dark:[--ink:#cecfd2] dark:[--ink-2:#a9abaf] dark:[--ink-3:#96999e]",
  "dark:[--line:rgb(227_228_242/0.14)] dark:[--line-soft:rgb(227_228_242/0.1)] dark:[--line-field:#7e8188] dark:[--edge:#7e8188] dark:[--pick:#1c2b42] dark:[--veil:rgb(16_18_20/0.42)]",
  "dark:[--brand:#669df1] dark:[--brand-ink:#1f1f21] dark:[--press:#8fb8f6] dark:[--focus:#8fb8f6] dark:[--ok:#94c748] dark:[--ok-soft:#28311b] dark:[--ok-ink:#b3df72]",
  "dark:[--danger:#f87168] dark:[--danger-soft:#42221f] dark:[--danger-ink:#fd9891] dark:[--danger-fill:#f87168] dark:[--late-ink:#1f1f21] dark:[--soon-soft:#3a2c1f] dark:[--soon-ink:#fbc828] dark:[--now:#b8acf6] dark:[--now-ink:#1f1f21]",
  "dark:[--elev-card:0_1px_1px_rgb(1_4_4/0.5),0_0_1px_rgb(1_4_4/0.5)] dark:[--elev-pop:0_0_0_1px_rgb(189_189_189/0.12),0_8px_12px_rgb(1_4_4/0.36)]",
  "[--soon-on:#292a2e]",
]

/*
 * What a label, a cover, a list or a person can be painted in. --paint is the
 * strong tone with --on-paint for words on it, --tint the pale one behind a
 * whole list. The mark is drawn at the start of a label when somebody turns
 * patterns on, so no two labels differ by colour alone.
 */
const PAINT = {
  green: { name: "Green", set: "[--paint:#4bce97] [--on-paint:#164b35] [--tint:#baf3db] dark:[--paint:#216e4e] dark:[--on-paint:#baf3db] dark:[--tint:#164b35]", mark: "repeating-linear-gradient(45deg, currentColor 0 3px, transparent 3px 7px)" },
  yellow: { name: "Yellow", set: "[--paint:#eed12b] [--on-paint:#533f04] [--tint:#f5e989] dark:[--paint:#7f5f01] dark:[--on-paint:#f5e989] dark:[--tint:#533f04]", mark: "conic-gradient(from 45deg at 50% 50%, currentColor 0 25%, transparent 0 50%, currentColor 0 75%, transparent 0) 0 0 / 8px 8px" },
  orange: { name: "Orange", set: "[--paint:#fca700] [--on-paint:#693200] [--tint:#fce4a6] dark:[--paint:#9e4c00] dark:[--on-paint:#fce4a6] dark:[--tint:#693200]", mark: "repeating-linear-gradient(90deg, currentColor 0 3px, transparent 3px 8px)" },
  red: { name: "Red", set: "[--paint:#f87168] [--on-paint:#5d1f1a] [--tint:#ffd5d2] dark:[--paint:#ae2e24] dark:[--on-paint:#ffd5d2] dark:[--tint:#5d1f1a]", mark: "radial-gradient(circle, currentColor 2px, transparent 2.5px) 0 0 / 8px 8px" },
  purple: { name: "Purple", set: "[--paint:#c97cf4] [--on-paint:#48245d] [--tint:#eed7fc] dark:[--paint:#803fa5] dark:[--on-paint:#eed7fc] dark:[--tint:#48245d]", mark: "repeating-linear-gradient(45deg, currentColor 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, currentColor 0 1.5px, transparent 1.5px 6px)" },
  blue: { name: "Blue", set: "[--paint:#669df1] [--on-paint:#123263] [--tint:#cfe1fd] dark:[--paint:#1558bc] dark:[--on-paint:#cfe1fd] dark:[--tint:#123263]", mark: "repeating-linear-gradient(0deg, currentColor 0 3px, transparent 3px 8px)" },
  sky: { name: "Sky", set: "[--paint:#6cc3e0] [--on-paint:#164555] [--tint:#c6edfb] dark:[--paint:#206a83] dark:[--on-paint:#c6edfb] dark:[--tint:#164555]", mark: "repeating-linear-gradient(-45deg, currentColor 0 3px, transparent 3px 7px)" },
  lime: { name: "Lime", set: "[--paint:#94c748] [--on-paint:#37471f] [--tint:#d3f1a7] dark:[--paint:#4c6b1f] dark:[--on-paint:#d3f1a7] dark:[--tint:#37471f]", mark: "conic-gradient(currentColor 0 25%, transparent 0 50%, currentColor 0 75%, transparent 0) 0 0 / 8px 8px" },
  pink: { name: "Pink", set: "[--paint:#e774bb] [--on-paint:#50253f] [--tint:#fdd0ec] dark:[--paint:#943d73] dark:[--on-paint:#fdd0ec] dark:[--tint:#50253f]", mark: "radial-gradient(circle, transparent 1.5px, currentColor 2px 3px, transparent 3.5px) 0 0 / 8px 8px" },
  grey: { name: "Grey", set: "[--paint:#8c8f97] [--on-paint:#1e1f21] [--tint:#dddee1] dark:[--paint:#5d6065] dark:[--on-paint:#eeeff0] dark:[--tint:#4b4d51]", mark: "linear-gradient(currentColor 50%, transparent 0) 0 0 / 3px 8px" },
} as const
const PAINTS = Object.keys(PAINT) as PaintName[]

/* Timing: 150ms for what drops from a button, 250ms for a window, 180ms for cards that make room. */
const EASE_MOVE = "cubic-bezier(0.22, 1, 0.36, 1)"
const popMotion =
  "data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-top-2 data-[state=open]:duration-150 data-[state=open]:ease-[cubic-bezier(0.4,1,0.6,1)] data-[state=closed]:zoom-out-100 motion-reduce:data-[state=open]:slide-in-from-top-0"

const plainButton =
  "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] bg-(--fill) px-3 text-[14px] leading-5 font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) disabled:pointer-events-none disabled:opacity-45 max-md:h-10 [&_svg]:size-4 [&_svg]:shrink-0"
const mainButton = cn(plainButton, "bg-brand text-brand-ink hover:bg-(--press)")
const dangerButton = cn(plainButton, "bg-danger-fill text-(--late-ink) hover:bg-danger-fill hover:brightness-92")
const lineButton = cn(plainButton, "bg-transparent px-3 inset-ring inset-ring-line hover:bg-(--fill) aria-expanded:bg-ink-2 aria-expanded:text-page")
const iconButton =
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-[8px] text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) aria-expanded:bg-(--hover) disabled:pointer-events-none disabled:opacity-45 max-md:size-10 [&_svg]:size-4"
const field =
  "w-full rounded-[6px] bg-field px-3 text-[14px] leading-5 text-ink inset-ring inset-ring-line-field transition-shadow duration-100 focus-ring-inset placeholder:text-ink-3 max-md:text-[16px]"
const caption = "text-[12px] leading-4 font-semibold text-ink-2"
const quietLink = "cursor-pointer rounded-[2px] text-[12px] leading-4 text-ink-2 underline underline-offset-2 focus-ring hover:text-ink"

type PaintName = keyof typeof PAINT

export type BoardPerson = {
  id: string
  name: string
  /** What they are written as, such as "@inga". */
  handle?: string
  /** Behind their initials. Left out, it is picked from the id. */
  color?: PaintName
}
export type BoardLabel = { id: string; name: string; color: PaintName }
export type BoardList = {
  id: string
  title: string
  /** Paints the whole list. */
  color?: PaintName | null
  folded?: boolean | null
  archived?: boolean | null
}
export type CheckItem = { id: string; text: string; done?: boolean }
export type Checklist = { id: string; title: string; items: CheckItem[] }
/** A comment, or with `event` a line about what somebody did: "moved this card to Done". Times are local, as "2026-12-16T10:30". */
export type CardNote = { id: string; who: string; at: string; text: string; event?: boolean; edited?: boolean }
export type CardLink = { id: string; name: string; href: string }
/** A colour, or any CSS background: `url(/photos/vase.jpg) center / cover`. "full" puts the title on top of it. */
export type CardCover = { color?: PaintName; background?: string; size?: "top" | "full" }
/** Time set aside for a card in the planner. */
export type CardPlan = { start: string; minutes: number }

export type WallpaperCard = {
  id: string
  /** The list it is in. "inbox" is the inbox of the person who is signed in. */
  listId: string
  title: string
  /** Paragraphs, "## heading", "- point", "1. step", **bold**, *italic*, `code` and [links](https://...). */
  description?: string | null
  labelIds?: string[] | null
  memberIds?: string[] | null
  /** A day: "2026-12-14". */
  start?: string | null
  /** A day and a time: "2026-12-18T17:00". */
  due?: string | null
  done?: boolean | null
  cover?: CardCover | null
  checklists?: Checklist[] | null
  links?: CardLink[] | null
  /** Comments and what happened, the newest first. */
  notes?: CardNote[] | null
  plan?: CardPlan | null
  archived?: boolean | null
}
/** One board. The list of them is what the board window shows. */
export type WallpaperBoard = {
  id: string
  title: string
  /** The id of a wallpaper. */
  wallpaper?: string
  starred?: boolean
  visibility?: "private" | "team" | "public"
  /** The team it belongs to. The board window groups by it. */
  team?: string
  /** Shows under Recent. */
  recent?: boolean
}
export type Wallpaper = {
  id: string
  name: string
  /** Any CSS background, so a photo of your own works too: `url(/photos/coast.jpg) center / cover`. */
  background: string
  /** Say "light" when dark words read better on it. */
  tone?: "dark" | "light"
}
/** Something from a calendar. The planner shows it and changes nothing about it. Without a time in `start` it is all day. */
export type PlannerEvent = { id: string; title: string; start: string; end: string }
/** Where a card goes: the list, and the card it sits above, or null for the end. */
export type CardPlace = { listId: string; before: string | null }

export type WallpaperBoardView = "board" | "table"
export type WallpaperBoardPane = "inbox" | "planner" | "board"
/** What can stand open when the screen starts. */
export type WallpaperBoardShow = "filter" | "menu" | "wallpapers" | "boards" | "create" | "share" | "list" | "compose" | "quick" | "keys"

export type WallpaperBoardScreenProps = {
  /** The board that is open. */
  board?: WallpaperBoard
  /** New data in these four shows. The screen keeps the changes itself. */
  defaultLists?: BoardList[]
  defaultCards?: WallpaperCard[]
  defaultLabels?: BoardLabel[]
  /** Every board, for the board window and the search. */
  boards?: WallpaperBoard[]
  people?: BoardPerson[]
  /** The id of the person who is signed in. */
  me?: string
  /** What stands in their calendar, for the planner. */
  events?: PlannerEvent[]
  wallpapers?: Wallpaper[]
  /** What the cover window offers beside the colours. */
  covers?: { id: string; name: string; background: string }[]
  /** The time it is, as "2026-12-16T10:30". Without it the screen asks the browser once it runs. */
  now?: string

  /** Save a new card. Answer the saved one, and its id takes the place of the temporary one. */
  onCardCreate?: (card: WallpaperCard, before: string | null) => Created<WallpaperCard>
  /** Save new values of one card: words, labels, dates, checklists, notes, done, archived. A value that was taken away is null. If it fails they go back. */
  onCardUpdate?: (id: string, values: Partial<WallpaperCard>) => SaveAnswer
  /** Save where it is now. If it fails the card goes back. */
  onCardMove?: (id: string, place: CardPlace) => SaveAnswer
  /** Delete an archived card for good. */
  onCardDelete?: (id: string) => SaveAnswer
  /** Called with every card once a change is saved. On its own it turns every change on. */
  onCardsChange?: (cards: WallpaperCard[]) => void
  onListCreate?: (list: BoardList, before: string | null) => Created<BoardList>
  onListUpdate?: (id: string, values: Partial<BoardList>) => SaveAnswer
  onListMove?: (id: string, before: string | null) => SaveAnswer
  onListsChange?: (lists: BoardList[]) => void
  onLabelCreate?: (label: BoardLabel) => Created<BoardLabel>
  onLabelUpdate?: (id: string, values: Partial<BoardLabel>) => SaveAnswer
  onLabelDelete?: (id: string) => SaveAnswer
  onLabelsChange?: (labels: BoardLabel[]) => void
  /** Save the title, the wallpaper, the star or who can see it. */
  onBoardUpdate?: (values: Partial<WallpaperBoard>) => SaveAnswer
  /** Open another board: pass its data. */
  onBoardOpen?: (id: string) => void
  onBoardCreate?: (board: { title: string; wallpaper: string }) => SaveAnswer
  /** Send an invitation to the board. */
  onInvite?: (email: string) => SaveAnswer
  onNotifications?: () => void
  /** Puts a dot on the bell. */
  unread?: boolean
  onViewChange?: (view: WallpaperBoardView) => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  homeHref?: string
  helpHref?: string
  accountHref?: string

  loading?: boolean
  /** Why the board could not be opened. */
  error?: string
  onRetry?: () => void
  defaultView?: WallpaperBoardView
  defaultPanes?: WallpaperBoardPane[]
  /** The card to start with, from the address. */
  defaultOpenId?: string | null
  /** Start with the names of the labels in sight. */
  defaultNames?: boolean
  defaultFilter?: Partial<BoardFilter>
  /** What stands open at the start. */
  defaultShow?: WallpaperBoardShow
  appName?: string
  logo?: React.ReactNode
  className?: string
}

export type BoardFilter = {
  words: string
  /** Ids, and "none" for cards nobody is on. */
  members: string[]
  status: ("done" | "open")[]
  due: ("none" | "late" | "day" | "week" | "month")[]
  labels: string[]
}
const NO_FILTER: BoardFilter = { words: "", members: [], status: [], due: [], labels: [] }

const INBOX = "inbox"
const NONE: never[] = []
const HOUR = 70

/* ------------------------------------------------------------------ */
/* What the parts share                                                */
/* ------------------------------------------------------------------ */

type PopKind = "add" | "labels" | "members" | "dates" | "move" | "cover" | "checklist" | "link"
/** The small window about one card. It hangs from what was pressed, on the board or inside the card window. */
type CardPop = { kind: PopKind; id: string; anchor: HTMLElement; where: "board" | "card" | "quick" }
type BarMenu = "filter" | "menu" | "create" | "share"
type MenuPage = "root" | "wallpapers" | "labels" | "archive" | "activity"
type Compose = { listId: string; before: string | null }
type Step = { name: string; undo: () => void; redo: () => void }

type Can = { create: boolean; edit: boolean; move: boolean; remove: boolean; addList: boolean; editList: boolean; moveList: boolean; addLabel: boolean; editLabel: boolean; dropLabel: boolean; board: boolean }
type Acts = {
  open: (id: string) => void
  quick: (id: string) => void
  pop: (kind: PopKind, id: string, anchor: HTMLElement, where: CardPop["where"]) => void
  names: () => void
  rove: (id: string) => void
  compose: (at: Compose | null) => void
  listMenu: (id: string | null) => void
  create: (listId: string, title: string, before: string | null) => void
  patch: (id: string, values: Partial<WallpaperCard>, name: string, event?: string) => void
  note: (id: string, notes: (now: CardNote[]) => CardNote[]) => Promise<boolean>
  move: (id: string, place: CardPlace) => void
  copy: (id: string) => void
  archive: (id: string) => void
  remove: (id: string) => void
  addList: (title: string, before?: string | null, color?: PaintName | null) => string
  patchList: (id: string, values: Partial<BoardList>, name: string) => void
  moveList: (id: string, before: string | null) => void
  copyList: (id: string, title: string) => void
  moveAll: (from: string, to: string) => void
  archiveAll: (id: string) => void
  addLabel: (values: Omit<BoardLabel, "id">, cardId?: string) => void
  patchLabel: (id: string, values: Partial<BoardLabel>) => void
  dropLabel: (id: string) => void
  board: (values: Partial<WallpaperBoard>) => void
  go: (href: string) => void
}
type Kit = {
  acts: React.RefObject<Acts>
  can: Can
  people: BoardPerson[]
  labels: BoardLabel[]
  lists: BoardList[]
  me?: string
  now: string
  /** Names on the labels, and marks in them. */
  names: boolean
  marks: boolean
  covers: { id: string; name: string; background: string }[]
}
const KitContext = React.createContext<Kit | null>(null)
function useKit() {
  const kit = React.useContext(KitContext)
  if (!kit) throw new Error("This part belongs inside WallpaperBoardScreen")
  return kit
}

/* ------------------------------------------------------------------ */
/* The screen                                                          */
/* ------------------------------------------------------------------ */

export function WallpaperBoardScreen(props: WallpaperBoardScreenProps) {
  /* Another board starts again: its own filter, its own undo. */
  return <Screen key={props.board?.id} {...props} />
}

function Screen({
  board,
  defaultLists = NONE,
  defaultCards = NONE,
  defaultLabels = NONE,
  boards = NONE,
  people = NONE,
  me,
  events = NONE,
  wallpapers = WALLPAPERS,
  covers = NONE,
  now: givenNow,
  onCardCreate,
  onCardUpdate,
  onCardMove,
  onCardDelete,
  onCardsChange,
  onListCreate,
  onListUpdate,
  onListMove,
  onListsChange,
  onLabelCreate,
  onLabelUpdate,
  onLabelDelete,
  onLabelsChange,
  onBoardUpdate,
  onBoardOpen,
  onBoardCreate,
  onInvite,
  onNotifications,
  unread = false,
  onViewChange,
  onNavigate,
  homeHref,
  helpHref,
  accountHref,
  loading = false,
  error,
  onRetry,
  defaultView = "board",
  defaultPanes = ["board"],
  defaultOpenId = null,
  defaultNames = false,
  defaultFilter,
  defaultShow,
  appName = "Plain",
  logo,
  className,
}: WallpaperBoardScreenProps) {
  const cards = useSavedList<WallpaperCard>({ defaultItems: defaultCards, onChange: onCardsChange })
  /* A move can wait for older ones, and then your newest callback gets it. */
  const sent = React.useRef({ onCardMove, onCardCreate, onListMove, onListCreate })
  React.useLayoutEffect(() => {
    sent.current = { onCardMove, onCardCreate, onListMove, onListCreate }
  })
  const lists = useSavedList<BoardList>({ defaultItems: defaultLists, onChange: onListsChange })
  const labels = useSavedList<BoardLabel>({ defaultItems: defaultLabels, onChange: onLabelsChange })
  const onlyBoard = React.useMemo(() => (board ? [board] : NONE), [board])
  const saved = useSavedList<WallpaperBoard>({ defaultItems: onlyBoard })
  const shown = saved.items[0]
  const now = useNow(givenNow)

  const [view, setView] = React.useState(defaultView)
  const [panes, setPanes] = React.useState<WallpaperBoardPane[]>(defaultPanes)
  const [names, setNames] = React.useState(defaultNames)
  const [marks, setMarks] = React.useState(false)
  const [filter, setFilter] = React.useState<BoardFilter>({ ...NO_FILTER, ...defaultFilter })
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId)
  const [quick, setQuick] = React.useState<{ id: string; box: { x: number; y: number; width: number } } | null>(null)
  const [pop, setPop] = React.useState<CardPop | null>(null)
  const [menu, setMenu] = React.useState<BarMenu | null>(defaultShow === "wallpapers" ? "menu" : defaultShow === "filter" || defaultShow === "menu" || defaultShow === "create" || defaultShow === "share" ? defaultShow : null)
  const [menuPage, setMenuPage] = React.useState<MenuPage>(defaultShow === "wallpapers" ? "wallpapers" : "root")
  const [boardsOpen, setBoardsOpen] = React.useState(defaultShow === "boards")
  const [keysOpen, setKeysOpen] = React.useState(defaultShow === "keys")
  const firstList = defaultLists.find((list) => !list.archived && !list.folded)?.id ?? null
  const [listMenu, setListMenu] = React.useState<string | null>(defaultShow === "list" ? firstList : null)
  const [compose, setCompose] = React.useState<Compose | null>(defaultShow === "compose" && firstList && (onCardCreate || onCardsChange) ? { listId: firstList, before: null } : null)
  const [roving, setRoving] = React.useState<string | null>(null)
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [status, setStatus] = React.useState("")

  const root = React.useRef<HTMLDivElement>(null)
  const aim = React.useRef<string | null>(null)
  const steps = React.useRef<{ past: Step[]; future: Step[] }>({ past: [], future: [] })
  /* A card can be made in a list that is still being saved, so it waits for the list. */
  const listSaves = React.useRef(new Map<string, Promise<unknown>>())

  const all = !!onCardsChange
  const allLists = !!onListsChange
  const allLabels = !!onLabelsChange
  const can = React.useMemo<Can>(
    () => ({
      create: all || !!onCardCreate,
      edit: all || !!onCardUpdate,
      move: all || !!onCardMove,
      remove: all || !!onCardDelete,
      addList: allLists || !!onListCreate,
      editList: allLists || !!onListUpdate,
      moveList: allLists || !!onListMove,
      addLabel: allLabels || !!onLabelCreate,
      editLabel: allLabels || !!onLabelUpdate,
      dropLabel: allLabels || !!onLabelDelete,
      board: !!onBoardUpdate,
    }),
    [all, allLists, allLabels, onCardCreate, onCardUpdate, onCardMove, onCardDelete, onListCreate, onListUpdate, onListMove, onLabelCreate, onLabelUpdate, onLabelDelete, onBoardUpdate]
  )

  /* ---- Saving ---- */

  const say = (text: string) => setStatus(text)
  const fail = (what: string, failed: { error: string; replaced?: boolean } | undefined) => {
    if (failed && !failed.replaced) {
      toast.error(what, { description: failed.error })
      say(what)
    }
    return !failed
  }
  function remember(step: Step) {
    steps.current = { past: [...steps.current.past.slice(-199), step], future: [] }
  }
  function forget(step: Step) {
    steps.current = { past: steps.current.past.filter((s) => s !== step), future: steps.current.future.filter((s) => s !== step) }
  }
  /** What a menu does to many cards is undone in one go, the last one first. */
  function asOne(name: string, job: () => void) {
    const old = new Set(steps.current.past)
    job()
    const made = steps.current.past.filter((step) => !old.has(step))
    if (made.length < 2) return
    const step: Step = { name, undo: () => [...made].reverse().forEach((one) => one.undo()), redo: () => made.forEach((one) => one.redo()) }
    steps.current = { past: [...steps.current.past.filter((one) => old.has(one)), step], future: [] }
  }
  function travel(back: boolean) {
    const { past, future } = steps.current
    const step = (back ? past : future).at(-1)
    if (!step) return say(back ? "Nothing to undo" : "Nothing to do again")
    steps.current = back ? { past: past.slice(0, -1), future: [...future, step] } : { past: [...past, step], future: future.slice(0, -1) }
    if (back) step.undo()
    else step.redo()
    say(`${back ? "Undone" : "Done again"}: ${step.name}`)
  }
  const eventNow = (text: string): CardNote | undefined => (me ? { id: newId("event"), who: me, at: now || addHours(localDay(), 0), text, event: true } : undefined)
  const withEvent = (event: CardNote | undefined, id: string) => (list: WallpaperCard[], idNow: (id: string) => string) =>
    event ? list.map((card) => (card.id === idNow(id) && !card.notes?.some((note) => note.id === event.id) ? { ...card, notes: [event, ...(card.notes ?? [])] } : card)) : list
  const cardNow = (id: string) => cards.current().find((card) => card.id === cards.currentId(id))
  const listTitle = (id: string) => (id === INBOX ? "Inbox" : (lists.current().find((list) => list.id === lists.currentId(id))?.title ?? "the list"))
  const listNow = async (id: string) => {
    await listSaves.current.get(id)
    return lists.currentId(id)
  }

  async function saveCard(id: string, values: Partial<WallpaperCard>, event?: CardNote) {
    const failed = await cards.change({
      ids: [id],
      apply: (list, idNow) => withEvent(event, id)(patchItems<WallpaperCard>([id], values)(list, idNow), idNow),
      save: (idNow) => onCardUpdate?.(idNow(id), emptied(values)),
    })
    return fail("The change was not saved", failed)
  }
  function patch(id: string, values: Partial<WallpaperCard>, name: string, event?: string) {
    const before = cardNow(id)
    if (!before || !can.edit) return
    const old = pick(before, values)
    const step: Step = { name, undo: () => void saveCard(id, old), redo: () => void saveCard(id, values) }
    remember(step)
    say(`Done: ${name}`)
    void saveCard(id, values, event ? eventNow(event) : undefined).then((ok) => ok || forget(step))
  }
  async function note(id: string, change: (notes: CardNote[]) => CardNote[]) {
    const card = cardNow(id)
    return card ? saveCard(id, { notes: change(card.notes ?? []) }) : false
  }
  const placeOf = (id: string): CardPlace => {
    const list = cards.current().filter((card) => !card.archived)
    const own = list.find((card) => card.id === cards.currentId(id))
    const row = list.filter((card) => card.listId === own?.listId)
    return { listId: own?.listId ?? "", before: row[row.findIndex((card) => card === own) + 1]?.id ?? null }
  }
  const inList = (id: string) => (card: WallpaperCard) => lists.currentId(card.listId) === lists.currentId(id)
  /* A move counts from the cards around it, so your server gets the moves of a list in the order they were made. */
  const queuesOf = (...ids: string[]) => [...new Set(ids.map(lists.keyOf))]
  async function saveMove(id: string, place: CardPlace, event?: CardNote) {
    const spot = spotOf(cards.current(), cards.currentId(id), place.before && cards.currentId(place.before), inList(place.listId))
    const failed = await cards.change({
      ids: [id],
      after: place.before ? [place.before] : [],
      queues: queuesOf(placeOf(id).listId, place.listId),
      apply: (list, idNow) => withEvent(event, id)(placeItem<WallpaperCard>(id, spot, { listId: place.listId })(list, idNow), idNow),
      save: async (idNow, made) => {
        const listId = await listNow(place.listId)
        return sent.current.onCardMove?.(idNow(id), { listId, before: spot(made(), idNow) })
      },
    })
    return fail("The card went back", failed)
  }
  function move(id: string, place: CardPlace) {
    const from = placeOf(id)
    if (!can.move || !cardNow(id) || (from.listId === place.listId && from.before === place.before) || place.before === id) return
    const step: Step = { name: "Move card", undo: () => void saveMove(id, from), redo: () => void saveMove(id, place) }
    remember(step)
    const other = from.listId !== place.listId
    say(`Moved to ${listTitle(place.listId)}`)
    void saveMove(id, place, other ? eventNow(`moved this card from ${listTitle(from.listId)} to ${listTitle(place.listId)}`) : undefined).then((ok) => ok || forget(step))
  }
  async function addCard(card: WallpaperCard, before: string | null) {
    const spot = spotOf(cards.current(), card.id, before && cards.currentId(before), inList(card.listId))
    const failed = await cards.change({
      ids: [card.id],
      after: before ? [before] : [],
      creates: true,
      queues: queuesOf(card.listId),
      apply: insertItem(card, spot),
      save: async (idNow, made) => {
        const listId = await listNow(card.listId)
        return sent.current.onCardCreate?.({ ...card, listId }, spot(made(), idNow))
      },
    })
    return fail("The card was not added", failed)
  }
  function create(listId: string, title: string, before: string | null, more?: Partial<WallpaperCard>) {
    if (!title.trim() || !can.create) return
    const card: WallpaperCard = { id: newId("card"), listId, title: title.trim(), ...more }
    const event = eventNow(`added this card to ${listTitle(listId)}`)
    void addCard(event ? { ...card, notes: [event] } : card, before)
    say(`Added ${title.trim()} to ${listTitle(listId)}`)
  }
  const archiveValues = (archived: boolean) => ({ archived })
  function archive(id: string) {
    const card = cardNow(id)
    if (!card || !can.edit) return
    setPop(null)
    setQuick(null)
    if (openId === id) setOpenId(null)
    const step: Step = { name: "Archive card", undo: () => void saveCard(id, archiveValues(false)), redo: () => void saveCard(id, archiveValues(true)) }
    remember(step)
    void saveCard(id, archiveValues(true), eventNow("archived this card")).then((ok) => ok || forget(step))
    say(`Archived ${card.title}`)
    toast("Card archived", {
      description: card.title,
      action: {
        label: "Undo",
        onClick: () => {
          forget(step)
          void saveCard(id, archiveValues(false))
        },
      },
    })
  }
  async function remove(id: string) {
    const failed = await cards.change({ ids: [id], apply: dropItems<WallpaperCard>([id]), save: (idNow) => onCardDelete?.(idNow(id)) })
    if (fail("The card was not deleted", failed)) say("Card deleted")
  }

  function addList(title: string, before: string | null = null, color?: PaintName | null) {
    const list: BoardList = { id: newId("list"), title: title.trim(), ...(color && { color }) }
    const spot = spotOf(lists.current(), list.id, before && lists.currentId(before))
    const saving = lists.change({ ids: [list.id], after: before ? [before] : [], queues: LISTS, creates: true, apply: insertItem(list, spot), save: (idNow, made) => sent.current.onListCreate?.(list, spot(made(), idNow)) }).then((failed) => {
      fail("The list was not added", failed)
      const real = lists.currentId(list.id)
      const inside = cards.current().filter((card) => card.listId === list.id)
      if (real !== list.id && inside.length) void cards.change({ ids: [], apply: (all) => all.map((card) => (card.listId === list.id ? { ...card, listId: real } : card)) })
    })
    listSaves.current.set(list.id, saving)
    say(`Added the list ${title.trim()}`)
    return list.id
  }
  async function saveList(id: string, values: Partial<BoardList>) {
    return fail("The list was not saved", await lists.change({ ids: [id], apply: patchItems<BoardList>([id], values), save: (idNow) => onListUpdate?.(idNow(id), emptied(values)) }))
  }
  function patchList(id: string, values: Partial<BoardList>, name: string) {
    const before = lists.current().find((list) => list.id === lists.currentId(id))
    if (!before || !can.editList) return
    const old = pick(before, values)
    const step: Step = { name, undo: () => void saveList(id, old), redo: () => void saveList(id, values) }
    remember(step)
    say(`Done: ${name}`)
    void saveList(id, values).then((ok) => ok || forget(step))
  }
  async function saveListMove(id: string, before: string | null) {
    const spot = spotOf(lists.current(), lists.currentId(id), before && lists.currentId(before))
    return fail("The list went back", await lists.change({ ids: [id], after: before ? [before] : [], queues: LISTS, apply: placeItem<BoardList>(id, spot), save: (idNow, made) => sent.current.onListMove?.(idNow(id), spot(made(), idNow)) }))
  }
  function moveList(id: string, before: string | null) {
    const row = lists.current().filter((list) => !list.archived)
    const at = row.findIndex((list) => list.id === lists.currentId(id))
    const from = row[at + 1]?.id ?? null
    if (!can.moveList || at < 0 || from === before || before === id) return
    const step: Step = { name: "Move list", undo: () => void saveListMove(id, from), redo: () => void saveListMove(id, before) }
    remember(step)
    say(`Moved the list ${row[at].title}`)
    void saveListMove(id, before).then((ok) => ok || forget(step))
  }
  function copyList(id: string, title: string) {
    const row = lists.current().filter((list) => !list.archived)
    const at = row.findIndex((list) => list.id === id)
    const to = addList(title, row[at + 1]?.id ?? null, row[at]?.color)
    for (const card of cards.current().filter((c) => c.listId === id && !c.archived)) void addCard({ ...card, id: newId("card"), listId: to, notes: undefined, plan: undefined }, null)
  }
  function moveAll(from: string, to: string) {
    const inside = cards.current().filter((c) => c.listId === from && !c.archived)
    asOne("Move all cards", () => inside.forEach((card) => move(card.id, { listId: to, before: null })))
    say(`Moved ${plural(inside.length, "card")} to ${listTitle(to)}`)
  }
  function archiveAll(id: string) {
    const inside = cards.current().filter((c) => c.listId === id && !c.archived)
    asOne("Archive all cards", () => inside.forEach((card) => patch(card.id, archiveValues(true), "Archive card", "archived this card")))
    toast(`${plural(inside.length, "card")} archived`, { description: listTitle(id) })
  }

  function addLabel(values: Omit<BoardLabel, "id">, cardId?: string) {
    const label: BoardLabel = { id: newId("label"), ...values }
    const saving = labels.change({ ids: [label.id], creates: true, apply: addItem(label, true), save: () => onLabelCreate?.(label) })
    void saving.then((failed) => {
      if (!fail("The label was not added", failed) || !cardId) return
      const card = cardNow(cardId)
      if (card) patch(cardId, { labelIds: [...(card.labelIds ?? []), labels.currentId(label.id)] }, "Change labels")
    })
  }
  async function patchLabel(id: string, values: Partial<BoardLabel>) {
    fail("The label was not saved", await labels.change({ ids: [id], apply: patchItems<BoardLabel>([id], values), save: (idNow) => onLabelUpdate?.(idNow(id), values) }))
  }
  async function dropLabel(id: string) {
    fail("The label was not deleted", await labels.change({ ids: [id], apply: dropItems<BoardLabel>([id]), save: (idNow) => onLabelDelete?.(idNow(id)) }))
  }
  async function patchBoard(values: Partial<WallpaperBoard>) {
    if (!shown || !can.board) return
    fail("The board was not saved", await saved.change({ ids: [shown.id], apply: patchItems<WallpaperBoard>([shown.id], values), save: () => onBoardUpdate?.(values) }))
  }
  const go = (href: string) => {
    if (!safeHref(href)) return
    if (onNavigate) onNavigate(href)
    else window.location.assign(href)
  }

  /* ---- What is on the board ---- */

  const openLists = React.useMemo(() => lists.items.filter((list) => !list.archived), [lists.items])
  const shelf = React.useMemo(() => lists.items.filter((list) => list.archived), [lists.items])
  const filtered = filterSize(filter)
  const groups = React.useMemo(() => {
    const map = new Map<string, WallpaperCard[]>()
    for (const card of cards.items) {
      if (card.archived || (card.listId !== INBOX && filtered && !matches(card, filter, now, people, labels.items))) continue
      const row = map.get(card.listId)
      if (row) row.push(card)
      else map.set(card.listId, [card])
    }
    return map
  }, [cards.items, filter, filtered, now, people, labels.items])
  const found = openLists.reduce((sum, list) => sum + (groups.get(list.id)?.length ?? 0), 0)

  const elementOf = (id: string) => root.current?.querySelector<HTMLElement>(`[data-card][data-id="${CSS.escape(id)}"]`)
  function focusCard(id: string) {
    setRoving(id)
    setTimeout(() => {
      const el = root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(cards.currentId(id))}"] [data-open]`)
      el?.focus({ preventScroll: true })
      el?.closest("[data-card],tr")?.scrollIntoView({ block: "nearest", inline: "nearest" })
    })
  }

  const latest: Acts = {
    open: (id) => {
      setQuick(null)
      setPop(null)
      setOpenId(id)
    },
    quick: (id) => {
      const box = elementOf(id)?.getBoundingClientRect()
      if (box && can.edit) setQuick({ id, box: { x: box.x, y: box.y, width: box.width } })
    },
    pop: (kind, id, anchor, where) => setPop({ kind, id, anchor, where }),
    names: () => setNames((on) => !on),
    rove: setRoving,
    compose: setCompose,
    listMenu: setListMenu,
    create,
    patch,
    note,
    move,
    copy: (id) => {
      const card = cardNow(id)
      if (card) create(card.listId, card.title, placeOf(id).before, { ...pick(card, { description: "", labelIds: [], memberIds: [], start: "", due: "", cover: {}, checklists: [], links: [] }) })
    },
    archive,
    remove: (id) => void remove(id),
    addList,
    patchList,
    moveList,
    copyList,
    moveAll,
    archiveAll,
    addLabel,
    patchLabel: (id, values) => void patchLabel(id, values),
    dropLabel: (id) => void dropLabel(id),
    board: (values) => void patchBoard(values),
    go,
  }
  const acts = React.useRef<Acts>(latest)

  function togglePane(pane: WallpaperBoardPane) {
    if (window.matchMedia("(max-width: 767px)").matches) return setPanes([pane])
    setPanes((open) => {
      const next = toggled(open, pane)
      return next.length ? next : ["board"]
    })
  }
  const setWhole = (next: WallpaperBoardView) => {
    setView(next)
    onViewChange?.(next)
  }

  const hooks = React.useRef<DragHooks>({ cards: false, lists: false, set: setDrag, drop: () => {} })

  /* ---- Keys ---- */

  function onKey(event: KeyboardEvent) {
    const target = event.target as HTMLElement
    const typing = !!target.closest("input, textarea, select, [contenteditable]")
    if (typing || event.defaultPrevented || event.altKey) return
    const inside = root.current?.contains(target) || target === document.body
    const window_ = !!target.closest("[data-card-window]")
    if (!inside && !window_) return
    if (target.closest("[role=menu], [role=listbox]")) return
    const key = event.key.toLowerCase()
    if ((event.metaKey || event.ctrlKey) && key === "z") {
      event.preventDefault()
      return travel(!event.shiftKey)
    }
    if (event.metaKey || event.ctrlKey) return
    const id = openId ?? (target.closest<HTMLElement>("[data-card]")?.dataset.id || aim.current)
    const card = id ? cardNow(id) : undefined
    const stop = () => event.preventDefault()
    const from = (kind: PopKind) => {
      if (!card || !can.edit) return
      stop()
      const anchor = openId ? (document.querySelector<HTMLElement>(`[data-card-window] [data-act="${kind}"]`) ?? document.querySelector<HTMLElement>("[data-card-window] [data-act=add]")) : elementOf(card.id)
      if (anchor) latest.pop(kind, card.id, anchor, openId ? "card" : "board")
    }
    const step = (dx: number, dy: number) => {
      const row = openLists.filter((list) => !list.folded).map((list) => groups.get(list.id) ?? NONE)
      const col = row.findIndex((list) => list.some((c) => c.id === card?.id))
      const at = col < 0 ? 0 : row[col].findIndex((c) => c.id === card?.id)
      if (col < 0) return row.find((list) => list.length)?.[0]
      if (dy) return row[col][at + dy]
      for (let next = col + dx; row[next]; next += dx) if (row[next].length) return row[next][Math.min(at, row[next].length - 1)]
    }
    const shift = (dx: number, dy: number) => {
      if (!card || !can.move) return
      stop()
      if (dy) {
        const row = groups.get(card.listId) ?? NONE
        const at = row.findIndex((c) => c.id === card.id)
        if (dy < 0 && at < 1) return
        if (dy > 0 && at === row.length - 1) return
        move(card.id, { listId: card.listId, before: dy < 0 ? row[at - 1].id : (row[at + 2]?.id ?? null) })
      } else {
        const to = openLists[openLists.findIndex((list) => list.id === card.listId) + dx]
        if (!to) return
        const row = groups.get(card.listId) ?? NONE
        const other = groups.get(to.id) ?? NONE
        move(card.id, { listId: to.id, before: other[row.findIndex((c) => c.id === card.id)]?.id ?? null })
      }
      focusCard(card.id)
    }
    const listGrip = target.closest<HTMLElement>("[data-list-title]")?.dataset.listTitle
    if (listGrip && event.shiftKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      stop()
      const at = openLists.findIndex((list) => list.id === listGrip)
      if (event.key === "ArrowLeft" && at > 0) moveList(listGrip, openLists[at - 1].id)
      if (event.key === "ArrowRight" && at < openLists.length - 1) moveList(listGrip, openLists[at + 2]?.id ?? null)
      setTimeout(() => root.current?.querySelector<HTMLElement>(`[data-list-title="${CSS.escape(listGrip)}"]`)?.focus())
      return
    }
    if (!openId && view === "board") {
      const arrows: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], k: [0, -1], j: [0, 1] }
      const way = arrows[event.key]
      if (way) {
        if (!card && target !== document.body && !target.closest("[data-lanes]")) return
        if (event.shiftKey) return shift(...way)
        const to = step(...way)
        stop()
        if (to) {
          aim.current = to.id
          focusCard(to.id)
        }
        return
      }
      if (event.key === ",") return shift(-1, 0)
      if (event.key === ".") return shift(1, 0)
      if (event.key === "n" && card && can.create) {
        stop()
        return setCompose({ listId: card.listId, before: placeOf(card.id).before })
      }
      if (event.key === "e" && card) {
        stop()
        return latest.quick(card.id)
      }
    }
    if (key === "z") {
      stop()
      return travel(!event.shiftKey)
    }
    if (event.shiftKey && key !== "?") return
    if (key === "l") return from("labels")
    if (key === "m" || key === "a") return from("members")
    if (key === "d") return from("dates")
    if (key === "c" && card) {
      stop()
      return archive(card.id)
    }
    if (key === " " && card && me && can.edit && !target.closest("button:not([data-open]), a")) {
      stop()
      const on = card.memberIds?.includes(me)
      return patch(card.id, { memberIds: toggled(card.memberIds, me) }, on ? "Leave card" : "Join card", on ? "left this card" : "joined this card")
    }
    if (openId) return
    if (key === "enter" && card && target === document.body) {
      stop()
      return setOpenId(card.id)
    }
    const plain: Record<string, () => void> = {
      f: () => setMenu("filter"),
      b: () => setBoardsOpen(true),
      w: () => {
        setMenuPage("root")
        setMenu("menu")
      },
      q: () => me && setFilter((f) => ({ ...f, members: toggled(f.members, me) })),
      x: () => setFilter(NO_FILTER),
      ";": () => setNames((on) => !on),
      "/": () => root.current?.querySelector<HTMLElement>("[data-search]")?.click(),
      "?": () => setKeysOpen(true),
    }
    if (plain[key]) {
      stop()
      plain[key]()
    }
  }
  const keyed = React.useRef(onKey)
  React.useLayoutEffect(() => {
    acts.current = latest
    keyed.current = onKey
    hooks.current = {
      cards: can.move || can.edit,
      lists: can.moveList,
      set: (next) => {
        setDrag(next)
        if (next && next.kind === "card" && "list" in next.over && next.over.list) setStatus(`Over ${listTitle(next.over.list)}`)
      },
      drop: ({ kind, id, over }) => {
        if ("slot" in over) {
          const card = cardNow(id)
          if (card) patch(id, { plan: { start: over.slot, minutes: card.plan?.minutes ?? 60 } }, "Set time aside")
        } else if (kind === "list") moveList(id, over.before)
        else move(id, { listId: over.list, before: over.before })
      },
    }
  })
  React.useEffect(() => {
    const press = (event: KeyboardEvent) => keyed.current(event)
    document.addEventListener("keydown", press)
    return () => document.removeEventListener("keydown", press)
  }, [])
  useDrag(root, hooks)

  /* Quick edit sits on top of its card, so it waits until the card is there. */
  React.useEffect(() => {
    if (defaultShow !== "quick") return
    const wait = setTimeout(() => {
      const id = root.current?.querySelector<HTMLElement>("[data-lanes] [data-card]:nth-child(2)")?.dataset.id
      if (id) acts.current.quick(id)
    }, 60)
    return () => clearTimeout(wait)
  }, [defaultShow])

  const kit = React.useMemo<Kit>(() => ({ acts, can, people, labels: labels.items, lists: openLists, me, now, names, marks, covers }), [can, people, labels.items, openLists, me, now, names, marks, covers])
  const wallpaper = wallpapers.find((w) => w.id === shown?.wallpaper) ?? wallpapers[0]
  const split = panes.length > 1 || panes[0] !== "board"
  /* On a phone there is room for one. */
  const lead = panes.find((pane) => pane !== "board") ?? "board"
  const only = (pane: WallpaperBoardPane) => cn(lead !== pane && "max-md:hidden")
  const allBoards = React.useMemo(() => (shown && !boards.some((b) => b.id === shown.id) ? [shown, ...boards] : boards.map((b) => (shown && b.id === shown.id ? { ...b, ...shown } : b))), [boards, shown])
  const openCard = openId ? cards.items.find((card) => card.id === cards.idNow(openId)) : undefined
  const popCard = pop ? cards.items.find((card) => card.id === cards.idNow(pop.id)) : undefined
  const quickCard = quick ? cards.items.find((card) => card.id === cards.idNow(quick.id)) : undefined
  const tone = wallpaper?.tone === "light" ? "light" : "dark"
  const popFor = (where: CardPop["where"]) => pop?.where === where && popCard && <CardPopover key={`${pop.kind}-${pop.id}`} pop={pop} card={popCard} row={groups} onClose={() => setPop(null)} onKind={(kind) => setPop({ ...pop, kind })} marks={marks} onMarks={setMarks} />
  const hole = drag && !("slot" in drag.over) ? drag.over : null

  return (
    <KitContext value={kit}>
      <TooltipProvider delayDuration={400}>
        <div
          ref={root}
          data-density="comfortable"
          className={cn(look, "relative isolate flex h-svh flex-col overflow-hidden bg-(--frame) text-[14px] leading-5 text-ink data-dragging:cursor-grabbing data-dragging:select-none data-dragging:[&_*]:cursor-grabbing! data-dragging:[&_[data-card]]:pointer-events-none", className)}
          onPointerOver={(event) => {
            const card = (event.target as Element).closest<HTMLElement>("[data-card]")
            aim.current = card?.dataset.id ?? null
          }}
          onPointerLeave={() => (aim.current = null)}
        >
          <style href="wallpaper-board" precedence="default">
            {motionRules}
          </style>
          <TopBar
            appName={appName}
            logo={logo}
            homeHref={homeHref}
            helpHref={helpHref}
            accountHref={accountHref}
            unread={unread}
            onNotifications={onNotifications}
            onNavigate={onNavigate}
            cards={cards.items}
            boards={allBoards}
            boardId={shown?.id}
            wallpapers={wallpapers}
            onBoards={() => setBoardsOpen(true)}
            onBoardOpen={onBoardOpen}
            onCreate={onBoardCreate}
            creating={menu === "create"}
            onCreating={(open) => setMenu(open ? "create" : null)}
          />

          <main className={cn("relative flex min-h-0 flex-1", split && "md:gap-[13px] md:px-4 md:pt-[5px] md:pb-8")}>
            {panes.includes("inbox") && !error && (
              <InboxPane className={only("inbox")} cards={groups.get(INBOX) ?? NONE} drag={drag} hole={hole} roving={roving} compose={compose?.listId === INBOX ? compose : null} />
            )}
            {panes.includes("planner") && !error && <PlannerPane className={only("planner")} events={events} cards={cards.items} slot={drag && "slot" in drag.over ? drag.over.slot : null} />}
            {panes.includes("board") && (
              <section
                aria-labelledby="wallpaper-board-title"
                aria-busy={loading || undefined}
                className={cn(
                  "relative isolate flex min-w-0 flex-1 flex-col overflow-hidden",
                  tone === "dark"
                    ? "[--bar:rgb(0_0_0/0.24)] [--on-bar-hover:rgb(255_255_255/0.2)] [--on-bar:#ffffff] [--bar-solid:#ffffff] [--on-bar-solid:#172b4d] [--glass:rgb(255_255_255/0.24)] [--glass-hover:rgb(255_255_255/0.34)]"
                    : "[--bar:rgb(255_255_255/0.6)] [--on-bar-hover:rgb(9_30_66/0.1)] [--on-bar:#172b4d] [--bar-solid:#22335c] [--on-bar-solid:#ffffff] [--glass:rgb(255_255_255/0.6)] [--glass-hover:rgb(255_255_255/0.85)]",
                  split && "md:rounded-[12px]",
                  only("board")
                )}
              >
                {!shown && loading && !error && (
                  <h1 id="wallpaper-board-title" className="sr-only">
                    Opening the board
                  </h1>
                )}
                {wallpaper && <Backdrop wallpaper={wallpaper} />}
                {shown && !error && (
                  <BoardBar
                    board={shown}
                    view={view}
                    onView={setWhole}
                    filter={filter}
                    onFilter={setFilter}
                    found={found}
                    menu={menu}
                    onMenu={setMenu}
                    page={menuPage}
                    onPage={setMenuPage}
                    onInvite={onInvite}
                    wallpapers={wallpapers}
                    cards={cards.items}
                    shelf={shelf}
                    marks={marks}
                    onMarks={setMarks}
                    onKeys={() => setKeysOpen(true)}
                  />
                )}
                {error ? (
                  <Problem text={error} onRetry={onRetry} />
                ) : loading ? (
                  <LoadingLists />
                ) : !shown ? (
                  <NoBoard onBoards={() => setBoardsOpen(true)} onCreate={onBoardCreate ? () => setMenu("create") : undefined} />
                ) : view === "table" ? (
                  <TableView cards={cards.items} groups={groups} filtered={!!filtered} onClear={() => setFilter(NO_FILTER)} />
                ) : (
                  <Lanes lists={openLists} groups={groups} drag={drag} hole={hole} roving={roving} compose={compose} listMenu={listMenu} filtered={!!filtered} keyOf={cards.keyOf} listKeyOf={lists.keyOf} />
                )}
              </section>
            )}
          </main>

          {!openCard && <Switcher panes={panes} lead={lead} onPane={togglePane} onBoards={() => setBoardsOpen(true)} />}

          {openCard && (
            <CardWindow key={openId} card={openCard} onClose={() => setOpenId(null)} onReturn={() => focusCard(openCard.id)} row={groups.get(openCard.listId) ?? NONE} onOpen={setOpenId} onNavigate={onNavigate}>
              {popFor("card")}
            </CardWindow>
          )}
          {quick && quickCard && !openCard && (
            <QuickEdit card={quickCard} box={quick.box} onClose={() => setQuick(null)} onReturn={() => focusCard(quickCard.id)}>
              {popFor("quick")}
            </QuickEdit>
          )}
          {popFor("board")}
          <BoardsWindow open={boardsOpen} onOpenChange={setBoardsOpen} boards={allBoards} current={shown?.id} wallpapers={wallpapers} onBoardOpen={onBoardOpen} />
          <KeysWindow open={keysOpen} onOpenChange={setKeysOpen} />
          <p role="status" className="sr-only">
            {status}
          </p>
        </div>
      </TooltipProvider>
    </KitContext>
  )
}

/* What CSS has to play by itself: things that come in once. */
const motionRules = `
@keyframes wb-in { from { opacity: 0 } }
@keyframes wb-pane { from { opacity: 0; transform: translateX(-24px) } }
@keyframes wb-window { from { opacity: 0; transform: scale(0.95) } }
@keyframes wb-bar { from { opacity: 0; transform: translateY(-100%) } }
@keyframes wb-pulse { 50% { opacity: 0.45 } }
[data-lifted] [data-tile], [data-lifted]:is([data-tile]) { box-shadow: var(--elev-pop) }
`

/* ------------------------------------------------------------------ */
/* Small shared parts                                                  */
/* ------------------------------------------------------------------ */

/** A name for a button that only has an icon. */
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

/** The id of the title of a popover, which names it. */
const TitleId = React.createContext<string | undefined>(undefined)

/** Every popover of the screen. It brings the look, because it is drawn outside the screen. */
function Pop({ className, children, ...props }: React.ComponentProps<typeof PopoverContent>) {
  const title = React.useId()
  return (
    <PopoverContent
      data-density="comfortable"
      aria-labelledby={props["aria-label"] ? undefined : title}
      align="start"
      sideOffset={8}
      className={cn(look, "flex w-[306px] flex-col overflow-hidden rounded-[8px] border-0 bg-surface p-0 text-[14px] leading-5 text-ink", popMotion, className)}
      {...props}
    >
      <TitleId.Provider value={title}>{children}</TitleId.Provider>
    </PopoverContent>
  )
}

/** The head of a popover: a title in the middle, a way back and a way out. */
function PopHead({ title, onBack, onClose }: { title: string; onBack?: () => void; onClose: () => void }) {
  return (
    <div className="relative flex h-12 shrink-0 items-center justify-center px-12">
      {onBack && (
        <button type="button" aria-label="Back" onClick={onBack} className={cn(iconButton, "absolute start-2 top-2 max-md:top-1")}>
          <ChevronLeftIcon play="none" />
        </button>
      )}
      <h2 id={React.useContext(TitleId)} className="truncate text-[14px] font-semibold text-ink-2">{title}</h2>
      <button type="button" aria-label="Close" onClick={onClose} className={cn(iconButton, "absolute end-2 top-2 max-md:top-1")}>
        <XIcon play="none" />
      </button>
    </div>
  )
}
const popBody = "min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3"
const popRow = "flex min-h-8 w-full cursor-pointer items-center gap-3 px-3 py-1.5 text-start text-[14px] leading-5 transition-colors duration-100 focus-ring-inset hover:bg-fill disabled:pointer-events-none disabled:opacity-45 max-md:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ink-2"
const rule = <div aria-hidden className="mx-3 my-2 h-px shrink-0 bg-line" />

/** The initials of somebody, on their own colour. */
function Face({ person, size = 24, className }: { person: BoardPerson; size?: number; className?: string }) {
  const paint = PAINT[person.color ?? PAINTS[[...person.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 9]]
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}
      className={cn("grid shrink-0 place-items-center rounded-full bg-(--paint) leading-none font-semibold text-(--on-paint)", paint.set, className)}
    >
      {initials(person.name)}
    </span>
  )
}

function LabelChip({ label, className }: { label: BoardLabel; className?: string }) {
  const { marks } = useKit()
  const paint = PAINT[label.color]
  return (
    <span className={cn("flex min-w-0 items-center overflow-hidden rounded-[4px] bg-(--paint) font-medium text-(--on-paint)", paint.set, className)}>
      {marks && <Mark color={label.color} className="-ms-1 me-2 w-4 self-stretch" />}
      <span className="truncate">{label.name || paint.name}</span>
    </span>
  )
}
function Mark({ color, className }: { color: PaintName; className?: string }) {
  return <span aria-hidden className={cn("shrink-0 opacity-75", className)} style={{ background: PAINT[color].mark }} />
}

/** The ring you press when something is finished. */
function DoneRing({ done, className }: { done?: boolean | null; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={cn("size-4 shrink-0", className)} fill="none" strokeWidth="1.5">
      <circle cx="8" cy="8" r="7" className={cn("transition-[fill,stroke] duration-150", done ? "fill-ok stroke-ok" : "fill-transparent stroke-current")} />
      <path d="M5 8.2l2.1 2.1L11 6.4" pathLength="1" strokeDasharray="1" strokeLinecap="round" strokeLinejoin="round" className={cn("stroke-(--tile) transition-[stroke-dashoffset] duration-200", done ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]")} />
    </svg>
  )
}

/** Fades from one wallpaper to the next. */
function Backdrop({ wallpaper }: { wallpaper: Wallpaper }) {
  const [layers, setLayers] = React.useState([wallpaper])
  const top = layers[layers.length - 1]
  if (top.id !== wallpaper.id || (top !== wallpaper && top.background !== wallpaper.background)) setLayers([...layers.filter((layer) => layer.id !== wallpaper.id).slice(-1), wallpaper])
  return layers.map((layer, n) => (
    <div key={layer.id} aria-hidden style={{ background: layer.background }} onAnimationEnd={() => setLayers((now) => now.slice(-1))} className={cn("pointer-events-none absolute inset-0 -z-10", n > 0 && "animate-[wb-in_500ms_ease-out] motion-reduce:animate-none")} />
  ))
}

/* ------------------------------------------------------------------ */
/* The bar of the app                                                  */
/* ------------------------------------------------------------------ */

function TopBar({
  appName,
  logo,
  homeHref,
  helpHref,
  accountHref,
  unread,
  onNotifications,
  onNavigate,
  cards,
  boards,
  boardId,
  wallpapers,
  onBoards,
  onBoardOpen,
  onCreate,
  creating,
  onCreating,
}: {
  appName: string
  logo?: React.ReactNode
  homeHref?: string
  helpHref?: string
  accountHref?: string
  unread: boolean
  onNotifications?: () => void
  onNavigate?: (href: string) => void
  cards: WallpaperCard[]
  boards: WallpaperBoard[]
  boardId?: string
  wallpapers: Wallpaper[]
  onBoards: () => void
  onBoardOpen?: (id: string) => void
  onCreate?: WallpaperBoardScreenProps["onBoardCreate"]
  creating: boolean
  onCreating: (open: boolean) => void
}) {
  const { people, me } = useKit()
  const [seeking, setSeeking] = React.useState(false)
  const person = people.find((p) => p.id === me)
  const mark = (
    <>
      {logo && <span className="grid size-6 place-items-center">{logo}</span>}
      <span className="text-[16px] font-semibold tracking-[-0.01em] text-ink-2 max-md:hidden">{appName}</span>
    </>
  )
  return (
    <header className="relative z-20 flex h-12 shrink-0 items-center gap-1 border-b border-line bg-page px-2">
      <div className="flex min-w-0 items-center gap-1 lg:min-w-[112px]">
        <Tip label="Your boards" keys="B">
          <button type="button" aria-label="Your boards" onClick={onBoards} className={iconButton}>
            <GridIcon play="none" />
          </button>
        </Tip>
        {homeHref ? (
          <a href={homeHref} aria-label={appName} onClick={(event) => followLink(event, homeHref, onNavigate)} className="flex h-8 items-center gap-1.5 rounded-[6px] px-1 focus-ring hover:bg-fill">
            {mark}
          </a>
        ) : (
          <span className="flex h-8 items-center gap-1.5 px-1">{mark}</span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 md:justify-center md:px-4">
        <Search cards={cards} boards={boards} boardId={boardId} wallpapers={wallpapers} onBoardOpen={onBoardOpen} open={seeking} onOpen={setSeeking} />
        {onCreate && (
          <Popover open={creating} onOpenChange={onCreating}>
            <PopoverTrigger asChild>
              <button type="button" className={cn(mainButton, "h-8 shrink-0 max-md:w-10 max-md:px-0")}>
                <PlusIcon play="none" className="md:hidden" />
                <span className="max-md:sr-only">Create</span>
              </button>
            </PopoverTrigger>
            <Pop align="end" className="w-[304px]">
              <CreateBoard wallpapers={wallpapers} onCreate={onCreate} onClose={() => onCreating(false)} />
            </Pop>
          </Popover>
        )}
      </div>
      <div className="flex items-center justify-end gap-1 min-[1400px]:min-w-[262px]">
        {onNotifications && (
          <Tip label="Notifications">
            <button type="button" aria-label={unread ? "Notifications, some are new" : "Notifications"} onClick={onNotifications} className={cn(iconButton, "relative")}>
              <BellIcon play="none" />
              {unread && <span aria-hidden className="absolute end-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-page" />}
            </button>
          </Tip>
        )}
        {helpHref && (
          <Tip label="Help">
            <a href={helpHref} aria-label="Help" onClick={(event) => followLink(event, helpHref, onNavigate)} className={cn(iconButton, "max-md:hidden")}>
              <CircleHelpIcon play="none" />
            </a>
          </Tip>
        )}
        {person &&
          (accountHref ? (
            <Tip label={`Account of ${person.name}`}>
              <a href={accountHref} aria-label={`Account of ${person.name}`} onClick={(event) => followLink(event, accountHref, onNavigate)} className={cn(iconButton, "rounded-full")}>
                <Face person={person} />
              </a>
            </Tip>
          ) : (
            <span className="grid size-8 place-items-center">
              <Face person={person} />
              <span className="sr-only">{person.name}</span>
            </span>
          ))}
      </div>
    </header>
  )
}

/** Cards of this board and the names of the other boards. */
function Search({ cards, boards, boardId, wallpapers, onBoardOpen, open, onOpen }: { cards: WallpaperCard[]; boards: WallpaperBoard[]; boardId?: string; wallpapers: Wallpaper[]; onBoardOpen?: (id: string) => void; open: boolean; onOpen: (open: boolean) => void }) {
  const { acts, lists } = useKit()
  const [words, setWords] = React.useState("")
  const [at, setAt] = React.useState(0)
  const input = React.useRef<HTMLInputElement>(null)
  const list = React.useId()
  const wanted = words.trim().toLowerCase()
  const found = React.useMemo(() => {
    if (!wanted) return []
    const parts = wanted.split(/\s+/)
    const has = (text: string) => parts.every((part) => text.toLowerCase().includes(part))
    return [
      ...cards.filter((card) => !card.archived && has(`${card.title} ${card.description ?? ""}`)).slice(0, 7).map((card) => ({ kind: "card" as const, card })),
      ...boards.filter((b) => has(b.title) && (onBoardOpen || b.id === boardId)).slice(0, 4).map((board) => ({ kind: "board" as const, board })),
    ]
  }, [wanted, cards, boards, boardId, onBoardOpen])
  const show = open && !!wanted
  const close = () => {
    onOpen(false)
    setWords("")
    input.current?.blur()
  }
  function take(n: number) {
    const hit = found[n]
    if (!hit) return
    close()
    if (hit.kind === "card") acts.current.open(hit.card.id)
    else if (hit.board.id !== boardId) onBoardOpen?.(hit.board.id)
  }
  return (
    <Popover open={show} onOpenChange={(next) => !next && onOpen(false)}>
      <button
        type="button"
        aria-label="Search"
        data-search
        tabIndex={-1}
        onClick={() => {
          onOpen(true)
          setTimeout(() => input.current?.focus())
        }}
        className={cn(iconButton, "md:hidden", open && "invisible")}
      >
        <SearchIcon play="none" />
      </button>
      <PopoverAnchor asChild>
        <div role="search" className={cn("relative w-full max-w-[780px] max-md:absolute max-md:inset-x-2 max-md:top-1 max-md:z-10 max-md:w-auto max-md:max-w-none max-md:bg-page", !open && "max-md:hidden")}>
          <SearchIcon play="none" className="pointer-events-none absolute start-2.5 top-2 size-4 text-ink-2 max-md:top-3" />
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-label="Search cards and boards"
            aria-expanded={show}
            aria-controls={list}
            aria-autocomplete="list"
            aria-activedescendant={show && found.length ? `${list}-${at}` : undefined}
            placeholder="Search"
            autoComplete="off"
            value={words}
            onFocus={() => onOpen(true)}
            onBlur={() => !words && onOpen(false)}
            onChange={(event) => {
              setWords(event.target.value)
              setAt(0)
              onOpen(true)
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault()
                setAt((n) => (found.length ? (n + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length : 0))
              } else if (event.key === "Enter") take(at)
              else if (event.key === "Escape") close()
            }}
            className={cn(field, "h-8 ps-8 max-md:h-10 max-md:pe-11 [&::-webkit-search-cancel-button]:hidden")}
          />
          <button type="button" aria-label="Close the search" onClick={close} className={cn(iconButton, "absolute end-0 top-0 md:hidden")}>
            <XIcon play="none" />
          </button>
        </div>
      </PopoverAnchor>
      <Pop
        id={list}
        role="listbox"
        aria-label="Results"
        className="w-(--radix-popover-trigger-width) py-2"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => input.current?.contains(event.target as Node) && event.preventDefault()}
      >
        {found.map((hit, n) => (
          <div
            key={hit.kind === "card" ? hit.card.id : hit.board.id}
            id={`${list}-${n}`}
            role="option"
            aria-selected={n === at}
            onPointerMove={() => setAt(n)}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => take(n)}
            className={cn("flex min-h-12 cursor-pointer items-center gap-3 px-3 py-1.5", n === at && "bg-fill")}
          >
            {hit.kind === "card" ? (
              <>
                <CreditCardIcon play="none" className="mx-2 size-4 shrink-0 text-ink-2" />
                <span className="min-w-0">
                  <span className="block truncate">{hit.card.title}</span>
                  <span className="block truncate text-[12px] leading-4 text-ink-2">{hit.card.listId === INBOX ? "Inbox" : lists.find((l) => l.id === hit.card.listId)?.title}</span>
                </span>
              </>
            ) : (
              <>
                <span aria-hidden className="h-6 w-8 shrink-0 rounded-[4px]" style={{ background: (wallpapers.find((w) => w.id === hit.board.wallpaper) ?? wallpapers[0])?.background }} />
                <span className="min-w-0">
                  <span className="block truncate">{hit.board.title}</span>
                  <span className="block truncate text-[12px] leading-4 text-ink-2">{hit.board.team ?? "Board"}</span>
                </span>
              </>
            )}
          </div>
        ))}
        {!found.length && <p className="px-4 py-3 text-ink-2">Nothing here is called that.</p>}
      </Pop>
    </Popover>
  )
}

function CreateBoard({ wallpapers, onCreate, onClose }: { wallpapers: Wallpaper[]; onCreate: NonNullable<WallpaperBoardScreenProps["onBoardCreate"]>; onClose: () => void }) {
  const [title, setTitle] = React.useState("")
  const [wallpaper, setWallpaper] = React.useState(wallpapers[0])
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!title.trim()) return setProblem("Give the board a name.")
    setBusy(true)
    const result = await attempt(() => onCreate({ title: title.trim(), wallpaper: wallpaper?.id ?? "" }), "The board was not made. Try again.")
    setBusy(false)
    if (result.ok) onClose()
    else setProblem(result.message)
  }
  return (
    <>
      <PopHead title="Create a board" onClose={onClose} />
      <form onSubmit={submit} className={cn(popBody, "flex flex-col gap-3")}>
        <div aria-hidden className="mx-auto flex h-[120px] w-[200px] shrink-0 items-start gap-1.5 rounded-[6px] p-2 shadow-(--elev-card)" style={{ background: wallpaper?.background }}>
          {[62, 84, 44].map((height, n) => (
            <span key={n} style={{ height }} className="flex w-14 flex-col gap-1 rounded-[4px] bg-(--tray) p-1">
              <span className="h-1 w-6 rounded-full bg-(--line-field)" />
              {Array.from({ length: n + 1 }, (_, i) => (
                <span key={i} className="h-3 rounded-[2px] bg-(--tile) shadow-(--elev-card)" />
              ))}
            </span>
          ))}
        </div>
        <fieldset>
          <legend className={cn(caption, "mb-1.5")}>Wallpaper</legend>
          <div className="grid grid-cols-5 gap-2">
            {wallpapers.map((w) => (
              <button key={w.id} type="button" aria-label={w.name} aria-pressed={w.id === wallpaper?.id} onClick={() => setWallpaper(w)} style={{ background: w.background }} className="relative h-9 cursor-pointer rounded-[4px] focus-ring aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-brand" />
            ))}
          </div>
        </fieldset>
        <label className="flex flex-col gap-1.5">
          <span className={caption}>Name of the board</span>
          <input
            autoFocus
            value={title}
            aria-invalid={!!problem || undefined}
            onChange={(event) => {
              setTitle(event.target.value)
              setProblem("")
            }}
            className={cn(field, "h-9 max-md:h-11")}
          />
        </label>
        {problem && (
          <p role="alert" className="text-[12px] leading-4 text-danger-ink">
            {problem}
          </p>
        )}
        <button type="submit" disabled={busy} className={mainButton}>
          {busy && <Spinner className="size-4" />}
          Create
        </button>
      </form>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* The bar of the board                                                */
/* ------------------------------------------------------------------ */

const barButton = "grid size-8 shrink-0 cursor-pointer place-items-center rounded-[6px] text-(--on-bar) transition-colors duration-100 focus-ring [--focus:var(--on-bar)] hover:bg-(--on-bar-hover) aria-expanded:bg-(--bar-solid) aria-expanded:text-(--on-bar-solid) max-md:size-10 [&_svg]:size-4"
const VISIBILITY = {
  private: { name: "Private", text: "Only people on the board", Icon: LockIcon },
  team: { name: "Team", text: "Everyone in the team", Icon: UsersIcon },
  public: { name: "Public", text: "Anyone with the link", Icon: GlobeIcon },
} as const

function BoardBar({
  board,
  view,
  onView,
  filter,
  onFilter,
  found,
  menu,
  onMenu,
  page,
  onPage,
  onInvite,
  wallpapers,
  cards,
  shelf,
  marks,
  onMarks,
  onKeys,
}: {
  board: WallpaperBoard
  view: WallpaperBoardView
  onView: (view: WallpaperBoardView) => void
  filter: BoardFilter
  onFilter: (filter: BoardFilter) => void
  found: number
  menu: BarMenu | null
  onMenu: (menu: BarMenu | null) => void
  page: MenuPage
  onPage: (page: MenuPage) => void
  onInvite?: WallpaperBoardScreenProps["onInvite"]
  wallpapers: Wallpaper[]
  cards: WallpaperCard[]
  shelf: BoardList[]
  marks: boolean
  onMarks: (on: boolean) => void
  onKeys: () => void
}) {
  const { acts, can, people } = useKit()
  const [editing, setEditing] = React.useState(false)
  const size = filterSize(filter)
  const seen = VISIBILITY[board.visibility ?? "team"]
  const row = people.slice(0, 5)
  const pane = (name: BarMenu) => ({ open: menu === name, onOpenChange: (open: boolean) => onMenu(open ? name : null) })
  return (
    <div className="@container relative z-10 flex h-14 shrink-0 items-center gap-1 bg-(--bar) ps-4 pe-3 text-(--on-bar) max-md:ps-2 max-md:pe-1">
      <h1 id="wallpaper-board-title" className={cn("min-w-0 shrink", editing && "max-w-[60%] flex-1")}>
        {editing ? (
          <TitleField
            value={board.title}
            label="Name of the board"
            className="h-8 px-2 py-0 text-[16px] leading-8 font-bold text-ink"
            onSave={(title) => title !== board.title && acts.current.board({ title })}
            onClose={() => setEditing(false)}
          />
        ) : can.board ? (
          <button type="button" onClick={() => setEditing(true)} className="block h-8 max-w-full cursor-pointer truncate rounded-[4px] px-2 text-[16px] leading-8 font-bold focus-ring [--focus:var(--on-bar)] hover:bg-(--on-bar-hover)">
            {board.title}
          </button>
        ) : (
          <span className="block truncate px-2 text-[16px] leading-8 font-bold">{board.title}</span>
        )}
      </h1>
      <DropdownMenu>
        <Tip label="Views">
          <DropdownMenuTrigger asChild>
            <button type="button" aria-label={`View: ${view === "board" ? "Board" : "Table"}`} className={cn(barButton, "ms-1 flex w-[50px] items-center justify-center gap-1.5 max-md:w-[52px]")}>
              {view === "board" ? <KanbanIcon play="none" /> : <TableIcon play="none" />}
              <ChevronDownIcon play="none" className="size-3.5!" />
            </button>
          </DropdownMenuTrigger>
        </Tip>
        <DropdownMenuContent data-density="comfortable" className={cn(look, menuBox, popMotion, "w-[220px]")}>
          <DropdownMenuRadioGroup value={view} onValueChange={(next) => onView(next as WallpaperBoardView)}>
            <DropdownMenuRadioItem value="board" className={menuRow}>
              <KanbanIcon play="none" /> Board
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="table" className={menuRow}>
              <TableIcon play="none" /> Table
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="ms-auto flex shrink-0 items-center gap-1">
        {row.length > 0 && (
          <div role="group" aria-label="Only the cards of" className="me-1.5 flex max-lg:hidden @max-[640px]:hidden">
            {row.map((person, n) => {
              const on = filter.members.includes(person.id)
              return (
                <Tip key={person.id} label={on ? `Stop showing only the cards of ${person.name}` : person.name}>
                  <button
                    type="button"
                    aria-label={person.name}
                    aria-pressed={on}
                    onClick={() => onFilter({ ...filter, members: toggled(filter.members, person.id) })}
                    style={{ zIndex: row.length - n }}
                    className={cn("relative -me-0.5 cursor-pointer rounded-full transition-transform duration-100 focus-ring [--focus:var(--on-bar)] hover:z-10! hover:-translate-y-0.5", on && "z-10! outline-2 outline-offset-1 outline-(--on-bar)")}
                  >
                    <Face person={person} size={28} />
                  </button>
                </Tip>
              )
            })}
            {people.length > row.length && <span className="relative ms-1.5 grid h-7 place-items-center text-[12px] font-medium">+{people.length - row.length}</span>}
          </div>
        )}
        <Popover {...pane("filter")}>
          <div className={cn("flex items-center", size > 0 && "rounded-[6px] bg-(--bar-solid) text-(--on-bar-solid) [--on-bar:var(--on-bar-solid)]")}>
            <Tip label="Filter cards" keys="F">
              <PopoverTrigger asChild>
                <button type="button" aria-label={size ? `Filter cards, ${size} on, ${plural(found, "card")} left` : "Filter cards"} className={cn(barButton, size > 0 && "flex w-auto items-center gap-1.5 px-2 max-md:w-auto")}>
                  <FilterIcon play="none" />
                  {size > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-(--on-bar-solid) px-1.5 text-[12px] leading-none font-semibold text-(--bar-solid)">{found}</span>}
                </button>
              </PopoverTrigger>
            </Tip>
            {size > 0 && (
              <button type="button" onClick={() => onFilter(NO_FILTER)} className="h-8 cursor-pointer rounded-e-[6px] px-2 font-medium focus-ring [--focus:var(--on-bar)] hover:brightness-90 max-md:hidden">
                Clear all
              </button>
            )}
          </div>
          <Pop align="center" className="w-[384px]" onOpenAutoFocus={focusFirstField}>
            <FilterMenu filter={filter} onFilter={onFilter} found={found} onClose={() => onMenu(null)} />
          </Pop>
        </Popover>
        {can.board && (
          <Tip label={board.starred ? "Take the star off" : "Star this board"}>
            <button type="button" aria-label="Star this board" aria-pressed={!!board.starred} onClick={() => acts.current.board({ starred: !board.starred })} className={cn(barButton, "max-md:hidden @max-[440px]:hidden")}>
              <StarIcon variant={board.starred ? "solid" : undefined} />
            </button>
          </Tip>
        )}
        {can.board && (
          <DropdownMenu>
            <Tip label={`${seen.name}: ${seen.text.toLowerCase()}`}>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label={`Who can see it: ${seen.name}`} className={cn(barButton, "max-md:hidden @max-[440px]:hidden")}>
                  <seen.Icon play="none" />
                </button>
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, menuBox, popMotion, "w-[260px]")}>
              <DropdownMenuRadioGroup value={board.visibility ?? "team"} onValueChange={(next) => acts.current.board({ visibility: next as WallpaperBoard["visibility"] })}>
                {Object.entries(VISIBILITY).map(([key, { name, text, Icon }]) => (
                  <DropdownMenuRadioItem key={key} value={key} className={cn(menuRow, "h-auto min-h-12 items-start py-2")}>
                    <Icon play="none" className="mt-0.5" />
                    <span>
                      <span className="block">{name}</span>
                      <span className="block text-[12px] leading-4 text-ink-2">{text}</span>
                    </span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {onInvite && (
          <>
            <button type="button" onClick={() => onMenu("share")} className="mx-1 inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[6px] bg-(--bar-solid) px-3 font-medium text-(--on-bar-solid) transition-[filter] duration-100 focus-ring [--focus:var(--on-bar)] hover:brightness-90 max-md:hidden @max-[440px]:hidden">
              <UserPlusIcon play="none" className="size-4" />
              Share
            </button>
            <ShareWindow {...pane("share")} board={board} onInvite={onInvite} />
          </>
        )}
        <Popover
          open={menu === "menu"}
          onOpenChange={(open) => {
            onMenu(open ? "menu" : null)
            if (open) onPage("root")
          }}
        >
          <Tip label="Menu" keys="W">
            <PopoverTrigger asChild>
              <button type="button" aria-label="Board menu" className={barButton}>
                <MoreIcon play="none" />
              </button>
            </PopoverTrigger>
          </Tip>
          <Pop align="end" className="w-[354px]">
            <BoardMenu board={board} page={page} onPage={onPage} onClose={() => onMenu(null)} onShare={onInvite && (() => onMenu("share"))} wallpapers={wallpapers} cards={cards} shelf={shelf} marks={marks} onMarks={onMarks} onKeys={onKeys} />
          </Pop>
        </Popover>
      </div>
    </div>
  )
}
const menuBox = "rounded-[8px] border-0 bg-surface p-1 text-[14px] text-ink"
const menuRow = "min-h-9 rounded-[4px] text-[14px] max-md:min-h-11 [&_svg]:size-4"
const focusFirstField = (event: Event) => {
  const box = event.currentTarget as HTMLElement
  const input = box.querySelector<HTMLElement>("[data-first]") ?? box.querySelector<HTMLElement>("input:not([type=checkbox], :disabled)")
  if (!input || window.matchMedia("(hover: none)").matches) return
  event.preventDefault()
  input.focus()
}

/** A title you write over in place. Enter and a click outside save, Escape does not. */
function TitleField({ value, label, onSave, onClose, className, multi }: { value: string; label: string; onSave: (value: string) => void; onClose: () => void; className?: string; multi?: boolean }) {
  const [text, setText] = React.useState(value)
  const gone = React.useRef(false)
  const leave = (keep: boolean) => {
    if (gone.current) return
    gone.current = true
    if (keep && text.trim()) onSave(text.trim())
    onClose()
  }
  return (
    <textarea
      ref={fit}
      autoFocus
      rows={1}
      aria-label={label}
      value={text}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => {
        setText(multi ? event.target.value : event.target.value.replace(/\n/g, " "))
        fit(event.currentTarget)
      }}
      onBlur={() => leave(true)}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === "Enter") {
          event.preventDefault()
          leave(true)
        }
        if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          leave(false)
        }
      }}
      className={cn(field, "block resize-none overflow-hidden inset-ring-2 inset-ring-(--focus)", className)}
    />
  )
}
/* As tall as its words. */
function fit(el: HTMLTextAreaElement | null) {
  if (!el) return
  el.style.height = "auto"
  el.style.height = `${el.scrollHeight}px`
}

/* ------------------------------------------------------------------ */
/* The lists                                                           */
/* ------------------------------------------------------------------ */

type Hole = { list: string; before: string | null }

function Lanes({
  lists,
  groups,
  drag,
  hole,
  roving,
  compose,
  listMenu,
  filtered,
  keyOf,
  listKeyOf,
}: {
  lists: BoardList[]
  groups: Map<string, WallpaperCard[]>
  drag: Drag | null
  hole: Hole | null
  roving: string | null
  compose: Compose | null
  listMenu: string | null
  filtered: boolean
  keyOf: (id: string) => string
  listKeyOf: (id: string) => string
}) {
  const { acts, can } = useKit()
  const row = React.useRef<HTMLOListElement>(null)
  useGlide(row, "x")
  /* Drag the wallpaper to look along the board. */
  const [panning, setPanning] = React.useState(false)
  function pan(event: React.PointerEvent<HTMLOListElement>) {
    if (event.pointerType !== "mouse" || event.button || event.target !== event.currentTarget) return
    const box = event.currentTarget
    const from = event.clientX + box.scrollLeft
    box.setPointerCapture(event.pointerId)
    setPanning(true)
    const slide = (move: PointerEvent) => (box.scrollLeft = from - move.clientX)
    const stop = () => {
      setPanning(false)
      box.removeEventListener("pointermove", slide)
    }
    box.addEventListener("pointermove", slide)
    box.addEventListener("lostpointercapture", stop, { once: true })
  }
  const listDrag = drag?.kind === "list" ? drag : null
  const listHole = listDrag && (
    <li key="hole" data-id="hole" data-hole aria-hidden style={{ width: listDrag.width, height: listDrag.height }} className="shrink-0 rounded-[12px] bg-(--glass) backdrop-brightness-75" />
  )
  if (!lists.length && !can.addList) return <EmptyNote title="No lists yet" text="Whoever made this board has not added any." />
  return (
    <ol
      ref={row}
      data-lanes
      aria-label="Lists"
      onPointerDown={pan}
      className={cn("flex min-h-0 flex-1 items-start gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-3 pt-3 pb-[72px] [scrollbar-width:thin] [scrollbar-color:var(--glass-hover)_transparent] max-md:snap-x max-md:snap-mandatory max-md:scroll-px-3 max-md:pb-20", panning && "cursor-grabbing select-none", drag && "snap-none!")}
    >
      {lists.map((list) => (
        <React.Fragment key={listKeyOf(list.id)}>
          {listDrag && hole?.before === list.id && listHole}
          <ListColumn
            list={list}
            cards={groups.get(list.id) ?? NONE}
            lifted={listDrag?.id === list.id}
            dragged={drag?.kind === "card" ? drag.id : null}
            hole={drag?.kind === "card" && hole?.list === list.id ? hole.before : undefined}
            holeSize={drag?.height ?? 0}
            roving={roving}
            compose={compose?.listId === list.id ? compose : null}
            menuOpen={listMenu === list.id}
            filtered={filtered}
            keyOf={keyOf}
          />
        </React.Fragment>
      ))}
      {listDrag && hole?.before === null && listHole}
      {can.addList && (
        <li className="shrink-0 max-md:snap-start">
          <AddList first={!lists.length} onAdd={(title) => void acts.current.addList(title)} />
        </li>
      )}
    </ol>
  )
}

function AddList({ first, onAdd }: { first: boolean; onAdd: (title: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const box = React.useRef<HTMLFormElement>(null)
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="flex h-11 w-[272px] cursor-pointer items-center gap-2.5 rounded-[12px] bg-(--glass) px-3 text-start font-medium text-(--on-bar) backdrop-blur-[2px] transition-colors duration-100 focus-ring [--focus:var(--on-bar)] hover:bg-(--glass-hover) [&_svg]:size-4">
        <PlusIcon play="none" />
        {first ? "Add a list" : "One more list"}
      </button>
    )
  return (
    <form
      ref={box}
      onSubmit={(event) => {
        event.preventDefault()
        if (!title.trim()) return input.current?.focus()
        onAdd(title)
        setTitle("")
        setTimeout(() => box.current?.scrollIntoView({ inline: "nearest", behavior: calm() ? "auto" : "smooth" }))
      }}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && !title.trim() && setOpen(false)}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className="w-[272px] rounded-[12px] bg-(--tray) p-2 shadow-(--elev-card)"
    >
      <input ref={input} autoFocus aria-label="Name of the list" placeholder="What goes in it?" value={title} onChange={(event) => setTitle(event.target.value)} className={cn(field, "h-8 font-medium max-md:h-10")} />
      <div className="mt-2 flex items-center gap-1">
        <button type="submit" className={mainButton}>
          Add list
        </button>
        <button type="button" aria-label="Cancel" onClick={() => setOpen(false)} className={iconButton}>
          <XIcon play="none" />
        </button>
      </div>
    </form>
  )
}

const ListColumn = React.memo(function ListColumn({
  list,
  cards,
  lifted,
  dragged,
  hole,
  holeSize,
  roving,
  compose,
  menuOpen,
  filtered,
  keyOf,
}: {
  list: BoardList
  cards: WallpaperCard[]
  lifted: boolean
  dragged: string | null
  /** The card the hole is above, null for the end, undefined for no hole. */
  hole: string | null | undefined
  holeSize: number
  roving: string | null
  compose: Compose | null
  menuOpen: boolean
  filtered: boolean
  keyOf: (id: string) => string
}) {
  const { acts, can } = useKit()
  const [editing, setEditing] = React.useState(false)
  const title = React.useId()
  const paint = list.color ? cn(PAINT[list.color].set, "[--tray:var(--tint)] dark:[--ink-2:#c3c5c9]") : ""
  const shown = cards.filter((card) => card.id !== dragged).length
  if (list.folded)
    return (
      <li data-list data-folded data-id={list.id} hidden={lifted} className="shrink-0 max-md:snap-start">
        <section aria-labelledby={title} data-list-grip className={cn("flex w-10 cursor-pointer flex-col items-center gap-2 rounded-[12px] bg-(--tray) pt-2 pb-3 shadow-(--elev-card) transition-shadow duration-100", paint, hole !== undefined && "ring-3 ring-(--focus)")} onClick={() => acts.current.patchList(list.id, { folded: false }, "Open list")}>
          <Tip label="Open list">
            <button type="button" data-grip aria-expanded={false} aria-label={`Open the list ${list.title}`} className={cn(iconButton, "aria-expanded:bg-transparent aria-expanded:hover:bg-(--hover)", !can.editList && "hidden")}>
              <ExpandIcon play="none" />
            </button>
          </Tip>
          <h2 id={title} className="max-h-[420px] truncate py-1 text-[14px] font-semibold [writing-mode:vertical-rl]">
            {list.title}
          </h2>
          <span className="text-ink-2">
            {shown}
            <span className="sr-only"> cards</span>
          </span>
          {hole !== undefined && <span data-hole aria-hidden className="h-6 w-7 rounded-[6px] bg-(--hover)" />}
        </section>
      </li>
    )
  return (
    <li data-list data-id={list.id} hidden={lifted} className="flex max-h-full shrink-0 max-md:snap-start">
      <section aria-labelledby={title} className={cn("flex min-h-0 w-[272px] flex-col rounded-[12px] bg-(--tray) pb-2 shadow-(--elev-card)", paint)}>
        <div data-list-grip className="flex shrink-0 cursor-pointer items-start px-2 pt-2 pb-2">
          <h2 id={title} className="min-w-0 flex-1">
            {editing ? (
              <TitleField value={list.title} label="Name of the list" className="px-3 py-1.5 font-semibold" onSave={(next) => next !== list.title && acts.current.patchList(list.id, { title: next }, "Rename list")} onClose={() => setEditing(false)} />
            ) : (
              <button type="button" data-grip data-list-title={list.id} disabled={!can.editList} onClick={() => setEditing(true)} className="block w-full cursor-pointer rounded-[8px] px-3 py-1.5 text-start font-semibold wrap-anywhere focus-ring disabled:cursor-default">
                {list.title}
              </button>
            )}
          </h2>
          {can.editList && (
            <Tip label="Fold list">
              <button type="button" aria-expanded aria-label={`Fold the list ${list.title}`} onClick={() => acts.current.patchList(list.id, { folded: true }, "Fold list")} className={cn(iconButton, "aria-expanded:bg-transparent aria-expanded:hover:bg-(--hover)")}>
                <FoldIcon />
              </button>
            </Tip>
          )}
          {(can.editList || can.create || can.move || can.moveList) && (
            <Popover open={menuOpen} onOpenChange={(open) => acts.current.listMenu(open ? list.id : null)}>
              <Tip label="List actions">
                <PopoverTrigger asChild>
                  <button type="button" aria-label={`Actions for the list ${list.title}`} className={iconButton}>
                    <MoreIcon play="none" />
                  </button>
                </PopoverTrigger>
              </Tip>
              <Pop onCloseAutoFocus={(event) => compose && event.preventDefault()}>
                <ListMenu list={list} count={cards.length} onClose={() => acts.current.listMenu(null)} />
              </Pop>
            </Popover>
          )}
        </div>
        {filtered && <p className="px-5 pb-2 text-ink-2">{plural(shown, "card")} {shown === 1 ? "matches" : "match"} the filter</p>}
        <CardRows listId={list.id} label={list.title} cards={cards} dragged={dragged} hole={hole} holeSize={holeSize} roving={roving} compose={compose} keyOf={keyOf} />
        {can.create && !compose && (
          <div className="shrink-0 px-2 pt-2">
            <button type="button" onClick={() => acts.current.compose({ listId: list.id, before: null })} className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-[8px] px-2 text-start font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) max-md:h-10 [&_svg]:size-4">
              <PlusIcon play="none" />
              Add a card
            </button>
          </div>
        )}
      </section>
    </li>
  )
})

/** Two arrows that push a list flat. */
function FoldIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.25 8h4.5M3.75 5.75 6 8l-2.25 2.25M14.75 8h-4.5M12.25 5.75 10 8l2.25 2.25" />
    </svg>
  )
}

function CardRows({
  listId,
  label,
  cards,
  dragged,
  hole,
  holeSize,
  roving,
  compose,
  keyOf,
}: {
  listId: string
  label: string
  cards: WallpaperCard[]
  dragged: string | null
  hole: string | null | undefined
  holeSize: number
  roving: string | null
  compose: Compose | null
  keyOf?: (id: string) => string
}) {
  const { acts, can } = useKit()
  const box = React.useRef<HTMLOListElement>(null)
  useGlide(box, "y")
  const tab = cards.some((card) => card.id === roving) ? roving : cards[0]?.id
  const gap = (
    <li key="hole" data-id="hole" data-hole aria-hidden style={{ height: holeSize }} className="shrink-0 rounded-[8px] bg-(--hover)" />
  )
  const composer = compose && (
    <li key="compose" className="shrink-0">
      <Composer
        onAdd={(title) => acts.current.create(listId, title, compose.before)}
        onClose={(back) => {
          acts.current.compose(null)
          if (back) setTimeout(() => box.current?.closest("section")?.querySelector<HTMLElement>("[data-open]")?.focus())
        }}
      />
    </li>
  )
  return (
    <ol ref={box} data-cards aria-label={`Cards in ${label}`} className={cn("relative flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-y-contain px-2 [scrollbar-width:thin] [scrollbar-color:var(--line)_transparent]", cards.length || hole !== undefined || compose ? "-my-1 py-1" : "min-h-0")}>
      {cards.map((card) => (
        <React.Fragment key={keyOf?.(card.id) ?? card.id}>
          {hole === card.id && gap}
          {compose?.before === card.id && composer}
          <li data-card data-id={card.id} hidden={dragged === card.id} className="group/row relative shrink-0">
            {can.create && listId !== INBOX && !compose && <InsertHere onPress={() => acts.current.compose({ listId, before: card.id })} />}
            <CardTile card={card} tabbable={tab === card.id} />
          </li>
        </React.Fragment>
      ))}
      {hole === null && gap}
      {compose && (compose.before === null || !cards.some((card) => card.id === compose.before)) && composer}
    </ol>
  )
}

/* The small plus between two cards. The keyboard has N for it. */
function InsertHere({ onPress }: { onPress: () => void }) {
  return (
    <div data-still aria-hidden className="group/gap absolute inset-x-0 -top-2 z-10 flex h-2 justify-center group-first/row:hidden [@media(hover:none)]:hidden">
      <button type="button" tabIndex={-1} onClick={onPress} className="mt-[-5px] grid h-[18px] w-[22px] translate-y-1 cursor-pointer place-items-center rounded-[4px] bg-(--tile) text-ink-2 opacity-0 shadow-(--elev-card) transition-[opacity,transform] delay-0 duration-[175ms] group-hover/gap:translate-y-0 group-hover/gap:opacity-100 group-hover/gap:delay-100 group-hover/gap:duration-[350ms] group-hover/gap:ease-[cubic-bezier(0.15,1,0.3,1)] hover:bg-brand hover:text-brand-ink [&_svg]:size-3">
        <PlusIcon play="none" />
      </button>
    </div>
  )
}

/** Write a title, press Enter, write the next one. */
function Composer({ onAdd, onClose, placeholder = "Name it, or paste a link" }: { onAdd: (title: string) => void; onClose: (back?: boolean) => void; placeholder?: string }) {
  const [title, setTitle] = React.useState("")
  const input = React.useRef<HTMLTextAreaElement>(null)
  const box = React.useRef<HTMLFormElement>(null)
  React.useEffect(() => {
    box.current?.scrollIntoView({ block: "nearest", inline: "nearest" })
    input.current?.focus({ preventScroll: true })
  }, [])
  const add = () => {
    if (title.trim()) onAdd(title)
    setTitle("")
    input.current?.focus()
    setTimeout(() => {
      fit(input.current)
      box.current?.scrollIntoView({ block: "nearest" })
    }, 30)
  }
  return (
    <form
      ref={box}
      onSubmit={(event) => {
        event.preventDefault()
        add()
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        if (title.trim()) onAdd(title)
        onClose()
      }}
    >
      <textarea
        ref={input}
        aria-label="Title of the card"
        placeholder={placeholder}
        value={title}
        onChange={(event) => {
          setTitle(event.target.value)
          fit(event.currentTarget)
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            add()
          }
          if (event.key === "Escape") {
            event.stopPropagation()
            setTitle("")
            onClose(true)
          }
        }}
        className="block min-h-14 w-full resize-none overflow-hidden rounded-[8px] bg-(--tile) px-3 py-2 text-[14px] leading-5 text-ink shadow-(--elev-card) focus-ring-inset placeholder:text-ink-3 max-md:text-[16px]"
      />
      <div className="mt-2 flex items-center gap-1">
        <button type="submit" className={mainButton}>
          Add card
        </button>
        <button type="button" aria-label="Cancel" onClick={() => onClose(true)} className={iconButton}>
          <XIcon play="none" />
        </button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* One card                                                            */
/* ------------------------------------------------------------------ */

const CardTile = React.memo(function CardTile({ card, tabbable, still }: { card: WallpaperCard; tabbable: boolean; still?: boolean }) {
  const { acts, can, people, labels, now, names, marks, me } = useKit()
  const { cover } = card
  const full = cover?.size === "full" && (cover.color || cover.background)
  const picture = !!cover?.background
  const mine = labels.filter((label) => card.labelIds?.includes(label.id))
  const on = people.filter((person) => card.memberIds?.includes(person.id))
  const words = tally(card)
  const due = dueState(card, now)
  const comments = card.notes?.filter((note) => !note.event).length ?? 0
  const dates = sayDates(card, now)
  const badge = "flex h-6 items-center gap-1 rounded-[3px] px-[5px] text-[12px] leading-5 [&_svg]:size-3.5"
  const press = (event: React.MouseEvent) => {
    if (event.target !== event.currentTarget && (event.target as Element).closest("button, a")) return
    acts.current.open(card.id)
  }
  return (
    <article
      data-tile
      onClick={still ? undefined : press}
      onContextMenu={(event) => {
        if (still || !can.edit || window.matchMedia("(hover: none)").matches) return
        event.preventDefault()
        acts.current.quick(card.id)
      }}
      className={cn(
        "group/card relative flex flex-col overflow-clip rounded-[8px] bg-(--tile) shadow-(--elev-card)",
        !still && "cursor-pointer select-none hover:outline-2 hover:outline-(--focus) has-[[data-open]:focus-visible]:outline-2 has-[[data-open]:focus-visible]:outline-(--focus)",
        cover?.color && cn(PAINT[cover.color].set, full && "bg-(--paint) text-(--on-paint) [--ink-2:var(--on-paint)] [--ink-3:var(--on-paint)]")
      )}
    >
      {cover && !full && <div aria-hidden style={picture ? { background: cover.background } : undefined} className={cn("shrink-0", picture ? "h-[144px]" : "h-8 bg-(--paint)")} />}
      {full && picture && <div aria-hidden style={{ background: cover?.background }} className="absolute inset-0" />}
      <div className={cn("relative flex flex-col px-3 pt-2 pb-2", full && picture && "mt-[66px] min-h-[56px] justify-end bg-linear-to-b from-transparent via-black/55 via-40% to-black/80 text-white")}>
        {!full && mine.length > 0 && (
          <div className="mb-1 flex flex-wrap gap-1">
            {mine.map((label) => (
              <button
                key={label.id}
                type="button"
                tabIndex={tabbable && !still ? 0 : -1}
                aria-label={`Label ${label.name || PAINT[label.color].name}. ${names ? "Hide" : "Show"} the names of labels`}
                onClick={() => acts.current.names()}
                className={cn(
                  "flex max-w-full min-w-10 cursor-pointer items-center overflow-hidden rounded-[4px] bg-(--paint) text-[12px] leading-4 font-medium text-(--on-paint) transition-[height,padding,filter] duration-[450ms] focus-ring hover:brightness-92 motion-reduce:transition-none",
                  PAINT[label.color].set,
                  names ? "h-4 px-2 ease-out" : "h-2 px-0 ease-in"
                )}
              >
                {marks && <Mark color={label.color} className={cn("h-full transition-[width,margin] duration-[450ms]", names ? "-ms-2 me-1.5 w-4" : "w-10")} />}
                <span className={cn("grid min-w-0 transition-[grid-template-columns,opacity] duration-[450ms] motion-reduce:transition-none", names ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0")}>
                  <span className="min-w-0 truncate">{label.name}</span>
                </span>
              </button>
            ))}
          </div>
        )}
        <div className="relative">
          {can.edit && !still && (
            <button
              type="button"
              role="checkbox"
              aria-checked={!!card.done}
              aria-label={`Done: ${card.title}`}
              tabIndex={tabbable ? 0 : -1}
              onClick={() => acts.current.patch(card.id, { done: !card.done }, card.done ? "Mark as not done" : "Mark as done", card.done ? "marked this card as not done" : "marked this card as done")}
              className={cn(
                "absolute start-0 top-0.5 z-10 cursor-pointer rounded-full text-ink-3 transition-opacity duration-150 focus-ring after:absolute after:-inset-1.5 hover:text-ok",
                full && "top-0 text-current",
                !card.done && "opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:hidden"
              )}
            >
              <DoneRing done={card.done} />
            </button>
          )}
          {still && card.done && <DoneRing done className="absolute start-0 top-0.5" />}
          <h3
            className={cn(
              "transition-[translate] duration-150 ease-out wrap-anywhere motion-reduce:transition-none",
              full && "text-[16px] leading-5 font-medium",
              card.done ? "ps-[22px]" : can.edit && !still && "group-hover/card:translate-x-[22px] group-has-[[role=checkbox]:focus-visible]/card:translate-x-[22px] rtl:group-hover/card:-translate-x-[22px] [@media(hover:none)]:translate-x-0!",
              card.done && !full && "text-ink-3"
            )}
          >
            {still ? (
              card.title
            ) : (
              <button type="button" data-grip data-open tabIndex={tabbable ? 0 : -1} onFocus={() => acts.current.rove(card.id)} onClick={() => acts.current.open(card.id)} className="cursor-pointer text-start outline-none">
                {card.title}
              </button>
            )}
          </h3>
        </div>
        {!full && (dates || card.description || comments > 0 || card.links?.length || words.all > 0 || on.length > 0) && (
          <div className="mt-1 flex flex-wrap items-center gap-x-1 text-ink-2">
            {dates && (
              <span className={cn(badge, due === "done" && "bg-ok text-(--late-ink)", due === "late" && "bg-danger-fill text-(--late-ink)", due === "soon" && "bg-(--soon) text-(--soon-on)")}>
                <ClockIcon play="none" />
                {dates}
                {due !== "later" && <span className="sr-only">{{ done: ", done", late: ", late", soon: ", due soon" }[due]}</span>}
              </span>
            )}
            {card.description && (
              <span className={badge}>
                <AlignLeftIcon play="none" />
                <span className="sr-only">Has a description</span>
              </span>
            )}
            {comments > 0 && (
              <span className={badge}>
                <MessageIcon play="none" />
                {comments}
                <span className="sr-only"> comments</span>
              </span>
            )}
            {!!card.links?.length && (
              <span className={badge}>
                <PaperclipIcon play="none" />
                {card.links.length}
                <span className="sr-only"> links</span>
              </span>
            )}
            {words.all > 0 && (
              <span className={cn(badge, words.done === words.all && "bg-ok text-(--late-ink)")}>
                <CheckBoxIcon />
                {words.done}/{words.all}
                <span className="sr-only"> steps done</span>
              </span>
            )}
            {on.length > 0 && (
              <span className="ms-auto flex gap-0.5 py-0.5">
                {on.map((person) => (
                  <span key={person.id}>
                    <Face person={person} className={person.id === me ? "ring-1 ring-brand" : undefined} />
                    <span className="sr-only">{person.name}</span>
                  </span>
                ))}
              </span>
            )}
          </div>
        )}
      </div>
      {can.edit && !still && (
        <Tip label="Edit card" keys="E">
          <button
            type="button"
            aria-label={`Edit ${card.title}`}
            tabIndex={tabbable ? 0 : -1}
            onClick={() => acts.current.quick(card.id)}
            className="absolute end-1 top-1 z-10 grid size-7 cursor-pointer place-items-center rounded-full bg-(--tile) text-ink-2 opacity-0 transition-[opacity,background-color] duration-100 focus-ring group-hover/card:opacity-100 hover:bg-(--tray) focus-visible:opacity-100 [@media(hover:none)]:hidden [&_svg]:size-3.5"
          >
            <PencilIcon play="none" />
          </button>
        </Tip>
      )}
    </article>
  )
})

/** A ticked box, for checklists. */
function CheckBoxIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.25 7.75v4a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5v-7.5a1.5 1.5 0 0 1 1.5-1.5h5.5M5.75 7.75 8 10l5.5-6" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* The bar at the bottom                                               */
/* ------------------------------------------------------------------ */

function Switcher({ panes, lead, onPane, onBoards }: { panes: WallpaperBoardPane[]; lead: WallpaperBoardPane; onPane: (pane: WallpaperBoardPane) => void; onBoards: () => void }) {
  const item = "relative flex h-8 cursor-pointer items-center gap-2 rounded-[8px] px-3 text-[14px] font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-fill max-md:h-11 max-md:flex-1 max-md:flex-col max-md:justify-center max-md:gap-0.5 max-md:px-1 max-md:text-[11px] max-md:leading-4 [&_svg]:size-4"
  const places = [
    { id: "inbox", name: "Inbox", Icon: InboxIcon },
    { id: "planner", name: "My day", Icon: CalendarIcon },
    { id: "board", name: "Board", Icon: KanbanIcon },
  ] as const
  return (
    <nav aria-label="What to show" className="absolute inset-x-0 bottom-[15px] z-20 mx-auto flex h-12 w-fit items-center gap-[7px] rounded-[12px] bg-surface px-2 shadow-(--elev-pop) max-md:inset-x-3 max-md:bottom-3 max-md:h-14 max-md:w-auto max-md:gap-1 max-md:px-1.5">
      {places.map(({ id, name, Icon }) => {
        const on = panes.includes(id)
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            onClick={() => onPane(id)}
            className={cn(item, on && "bg-(--pick) text-brand hover:bg-(--pick)", on && lead !== id && "max-md:bg-transparent max-md:text-ink-2")}
          >
            <Icon play="none" />
            {name}
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 mx-auto h-0.5 w-3 rounded-full bg-brand transition-transform duration-200", on ? "scale-x-100" : "scale-x-0", on && lead !== id && "max-md:scale-x-0")} />
          </button>
        )
      })}
      <span aria-hidden className="h-6 w-px bg-line" />
      <button type="button" onClick={onBoards} className={item}>
        <LayersIcon play="none" />
        <span className="max-md:hidden">Go to a board</span>
        <span className="md:hidden">Boards</span>
      </button>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* What drops from a card                                              */
/* ------------------------------------------------------------------ */

const POP_TITLE: Record<PopKind, string> = { add: "Add to card", labels: "Labels", members: "Members", dates: "Dates", move: "Move card", cover: "Cover", checklist: "Add a checklist", link: "Attach a link" }

function CardPopover({ pop, card, row, onClose, onKind, marks, onMarks }: { pop: CardPop; card: WallpaperCard; row: Map<string, WallpaperCard[]>; onClose: () => void; onKind: (kind: PopKind) => void; marks: boolean; onMarks: (on: boolean) => void }) {
  const [anchor] = React.useState(() => ({ current: pop.anchor }))
  const [first] = React.useState(pop.kind)
  const { kind } = pop
  const back = first === "add" && kind !== "add" ? () => onKind("add") : undefined
  const head = kind !== "labels" && <PopHead title={POP_TITLE[kind]} onBack={back} onClose={onClose} />
  return (
    <Popover open onOpenChange={(open) => !open && onClose()}>
      <PopoverAnchor virtualRef={anchor} />
      <Pop
        aria-label={POP_TITLE[kind]}
        side={pop.where === "board" ? "right" : "bottom"}
        onOpenAutoFocus={focusFirstField}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (first === "add" && kind !== "add") return
          const spot = pop.anchor.matches("button, a") ? pop.anchor : pop.anchor.querySelector<HTMLElement>("[data-open]")
          spot?.focus({ preventScroll: true })
        }}
      >
        {head}
        {kind === "add" && <AddMenu onKind={onKind} />}
        {kind === "labels" && <LabelsPane card={card} onClose={onClose} onBack={back} marks={marks} onMarks={onMarks} />}
        {kind === "members" && <MembersPane card={card} />}
        {kind === "dates" && <DatesPane card={card} onClose={onClose} />}
        {kind === "move" && <MovePane card={card} row={row} onClose={onClose} />}
        {kind === "cover" && <CoverPane card={card} />}
        {kind === "checklist" && <ChecklistPane card={card} onClose={onClose} />}
        {kind === "link" && <LinkPane card={card} onClose={onClose} />}
      </Pop>
    </Popover>
  )
}

function AddMenu({ onKind }: { onKind: (kind: PopKind) => void }) {
  const items = [
    { kind: "labels", name: "Labels", text: "Sort, group and find", Icon: TagIcon },
    { kind: "dates", name: "Dates", text: "When it starts and when it is due", Icon: ClockIcon },
    { kind: "checklist", name: "Checklist", text: "Smaller steps", Icon: CheckBoxIcon },
    { kind: "members", name: "Members", text: "Who is on it", Icon: UserPlusIcon },
    { kind: "link", name: "Link", text: "A page or a file", Icon: PaperclipIcon },
    { kind: "cover", name: "Cover", text: "A colour or a picture", Icon: ImageIcon },
  ] as const
  return (
    <div className="pb-2">
      {items.map(({ kind, name, text, Icon }) => (
        <button key={kind} type="button" onClick={() => onKind(kind)} className={cn(popRow, "py-2")}>
          <span className="grid size-8 shrink-0 place-items-center rounded-[6px] inset-ring inset-ring-line">
            <Icon play="none" />
          </span>
          <span>
            <span className="block font-medium">{name}</span>
            <span className="block text-[12px] leading-4 text-ink-2">{text}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

function LabelsPane({ card, onClose, onBack, marks, onMarks }: { card?: WallpaperCard; onClose: () => void; onBack?: () => void; marks: boolean; onMarks: (on: boolean) => void }) {
  const { acts, can, labels } = useKit()
  const [words, setWords] = React.useState("")
  const [editing, setEditing] = React.useState<BoardLabel | "new" | null>(null)
  if (editing)
    return (
      <LabelForm
        label={editing === "new" ? undefined : editing}
        name={editing === "new" ? words : undefined}
        onBack={() => setEditing(null)}
        onClose={onClose}
        onSave={(values) => {
          if (editing === "new") acts.current.addLabel(values, card?.id)
          else acts.current.patchLabel(editing.id, values)
          setEditing(null)
          setWords("")
        }}
        onDelete={
          editing !== "new" && can.dropLabel
            ? () => {
                acts.current.dropLabel(editing.id)
                setEditing(null)
              }
            : undefined
        }
      />
    )
  const found = labels.filter((label) => `${label.name} ${PAINT[label.color].name}`.toLowerCase().includes(words.trim().toLowerCase()))
  return (
    <>
      <PopHead title="Labels" onBack={onBack} onClose={onClose} />
      <div className={popBody}>
        <input aria-label="Search labels" placeholder="Search labels" value={words} onChange={(event) => setWords(event.target.value)} className={cn(field, "mb-3 h-9 max-md:h-11")} />
        <h3 className={cn(caption, "mb-1.5")}>Labels</h3>
        <ul className="flex flex-col gap-1">
          {found.map((label) => {
            const on = !!card?.labelIds?.includes(label.id)
            return (
              <li key={label.id} className="flex items-center gap-1">
                {card ? (
                  <label className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2 max-md:min-h-10">
                    <Checkbox checked={on} aria-label={label.name || PAINT[label.color].name} onCheckedChange={() => acts.current.patch(card.id, { labelIds: toggled(card.labelIds, label.id) }, "Change labels")} className={box} />
                    <LabelChip label={label} className="h-8 flex-1 px-3 transition-[filter] duration-100 group-hover:brightness-92" />
                  </label>
                ) : (
                  <LabelChip label={label} className="h-8 flex-1 px-3" />
                )}
                {can.editLabel && (
                  <button type="button" aria-label={`Edit the label ${label.name || PAINT[label.color].name}`} onClick={() => setEditing(label)} className={iconButton}>
                    <PencilIcon play="none" />
                  </button>
                )}
              </li>
            )
          })}
        </ul>
        {!found.length && <p className="py-2 text-ink-2">{labels.length ? "No label is called that." : "No labels yet."}</p>}
        {can.addLabel && (
          <button type="button" onClick={() => setEditing("new")} className={cn(plainButton, "mt-3 w-full")}>
            Create a new label
          </button>
        )}
        <button type="button" aria-pressed={marks} onClick={() => onMarks(!marks)} className={cn(plainButton, "mt-2 w-full")}>
          {marks ? "Take the patterns off" : "Tell colours apart with patterns"}
        </button>
      </div>
    </>
  )
}
const box = "rounded-[3px] shrink-0"

function LabelForm({ label, name = "", onBack, onClose, onSave, onDelete }: { label?: BoardLabel; name?: string; onBack: () => void; onClose: () => void; onSave: (values: Omit<BoardLabel, "id">) => void; onDelete?: () => void }) {
  const [title, setTitle] = React.useState(label?.name ?? name)
  const [color, setColor] = React.useState<PaintName>(label?.color ?? "green")
  const [sure, setSure] = React.useState(false)
  return (
    <>
      <PopHead title={label ? "Edit label" : "Create label"} onBack={onBack} onClose={onClose} />
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSave({ name: title.trim(), color })
        }}
        className={popBody}
      >
        <div className="-mx-3 mb-3 bg-canvas p-8">
          <LabelChip label={{ id: "", name: title, color }} className="h-8 px-3" />
        </div>
        <label className={caption}>
          Title
          <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} className={cn(field, "mt-1 mb-3 h-9 font-normal max-md:h-11")} />
        </label>
        <h3 className={cn(caption, "mb-1.5")}>Colour</h3>
        <PaintPicker value={color} onPick={setColor} />
        <div className="mt-4 flex justify-between border-t border-line pt-3">
          <button type="submit" className={mainButton}>
            {label ? "Save" : "Create"}
          </button>
          {onDelete && (
            <button type="button" onClick={() => (sure ? onDelete() : setSure(true))} className={dangerButton}>
              {sure ? "Delete it everywhere?" : "Delete"}
            </button>
          )}
        </div>
      </form>
    </>
  )
}

function PaintPicker({ value, onPick, className }: { value?: PaintName | null; onPick: (color: PaintName) => void; className?: string }) {
  return (
    <div role="group" aria-label="Colour" className={cn("grid grid-cols-5 gap-2", className)}>
      {PAINTS.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={PAINT[color].name}
          aria-pressed={value === color}
          onClick={() => onPick(color)}
          className={cn("h-8 cursor-pointer rounded-[4px] bg-(--paint) transition-[filter] duration-100 focus-ring hover:brightness-92 aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-brand max-md:h-10", PAINT[color].set)}
        />
      ))}
    </div>
  )
}

function MembersPane({ card }: { card: WallpaperCard }) {
  const { acts, people, me } = useKit()
  const [words, setWords] = React.useState("")
  const found = people.filter((person) => `${person.name} ${person.handle ?? ""}`.toLowerCase().includes(words.trim().toLowerCase()))
  const groups = [
    { name: "On this card", row: found.filter((person) => card.memberIds?.includes(person.id)) },
    { name: "On this board", row: found.filter((person) => !card.memberIds?.includes(person.id)) },
  ]
  const change = (person: BoardPerson, on: boolean) =>
    acts.current.patch(card.id, { memberIds: toggled(card.memberIds, person.id) }, on ? "Take off card" : "Put on card", person.id === me ? (on ? "left this card" : "joined this card") : `${on ? "took" : "put"} ${person.name} ${on ? "off" : "on"} this card`)
  return (
    <div className={cn(popBody, "px-0")}>
      <div className="px-3 pb-2">
        <input aria-label="Search people" placeholder="Search people" value={words} onChange={(event) => setWords(event.target.value)} className={cn(field, "h-9 max-md:h-11")} />
      </div>
      {groups.map(
        ({ name, row }, off) =>
          row.length > 0 && (
            <section key={name} aria-label={name}>
              <h3 className={cn(caption, "px-3 py-1.5")}>{name}</h3>
              {row.map((person) => (
                <button key={person.id} type="button" aria-pressed={!off} onClick={() => change(person, !off)} className={cn(popRow, "h-11 py-0")}>
                  <Face person={person} size={32} />
                  <span className="min-w-0 flex-1 truncate">{person.name}</span>
                  {!off && <XIcon play="none" />}
                </button>
              ))}
            </section>
          )
      )}
      {!found.length && <p className="px-3 py-2 text-ink-2">Nobody here is called that.</p>}
    </div>
  )
}

/** A month to pick days from. The arrows move a day or a week, and Page up and Page down a month. */
function MonthGrid({ value, from, to, today, onPick }: { value: string; from?: string; to?: string; today: string; onPick: (day: string) => void }) {
  const [at, setAt] = React.useState(value)
  const grid = React.useRef<HTMLDivElement>(null)
  const month = monthOf(at)
  const start = addDays(month, -weekday(month))
  const moveTo = (day: string, focus = false) => {
    setAt(day)
    if (focus) setTimeout(() => grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus())
  }
  const steps: Record<string, () => string> = { ArrowLeft: () => addDays(at, -1), ArrowRight: () => addDays(at, 1), ArrowUp: () => addDays(at, -7), ArrowDown: () => addDays(at, 7), PageUp: () => monthOf(at, -1), PageDown: () => monthOf(at, 1) }
  const turn = (n: number, name: string, Icon: typeof ChevronLeftIcon) => (
    <button type="button" aria-label={name} onClick={() => moveTo(monthOf(at, n))} className={iconButton}>
      <Icon play="none" />
    </button>
  )
  return (
    <div>
      <div className="flex items-center">
        {turn(-12, "A year back", ChevronsLeftIcon)}
        {turn(-1, "A month back", ChevronLeftIcon)}
        <span aria-live="polite" className="flex-1 text-center font-semibold">
          {MONTHS[Number(month.slice(5, 7)) - 1]} {month.slice(0, 4)}
        </span>
        {turn(1, "A month on", ChevronRightIcon)}
        {turn(12, "A year on", ChevronsRightIcon)}
      </div>
      <div aria-hidden className="mt-1 grid grid-cols-7 text-center text-[12px] leading-6 font-semibold text-ink-2">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div
        ref={grid}
        role="group"
        aria-label="Days"
        onKeyDown={(event) => {
          const next = steps[event.key]?.()
          if (!next) return
          event.preventDefault()
          moveTo(next, true)
        }}
        className="grid grid-cols-7"
      >
        {Array.from({ length: 42 }, (_, n) => addDays(start, n)).map((day) => {
          const on = day === from || day === to
          const between = !!from && !!to && day > from && day < to
          return (
            <button
              key={day}
              type="button"
              tabIndex={day === at ? 0 : -1}
              data-first={day === at || undefined}
              aria-pressed={on}
              aria-current={day === today ? "date" : undefined}
              aria-label={`${Number(day.slice(8))} ${MONTHS[Number(day.slice(5, 7)) - 1]} ${day.slice(0, 4)}`}
              onClick={() => {
                setAt(day)
                onPick(day)
              }}
              className={cn(
                "relative h-8 cursor-pointer rounded-[4px] text-[14px] transition-colors duration-100 focus-ring-inset hover:bg-fill max-md:h-10",
                day.slice(0, 7) !== month.slice(0, 7) && "text-ink-3",
                day === today && "font-bold text-brand after:absolute after:inset-x-1 after:bottom-0.5 after:h-0.5 after:bg-brand",
                between && "rounded-none bg-(--pick) hover:bg-(--pick)",
                on && "bg-ink-2 font-semibold text-page after:bg-page hover:bg-ink"
              )}
            >
              {Number(day.slice(8))}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function DatesPane({ card, onClose }: { card: WallpaperCard; onClose: () => void }) {
  const { acts, now } = useKit()
  const today = now.slice(0, 10)
  const [start, setStart] = React.useState(card.start ?? "")
  const [due, setDue] = React.useState(card.due?.slice(0, 10) ?? addDays(today, 1))
  const [time, setTime] = React.useState(card.due?.slice(11, 16) ?? "17:00")
  const [hasDue, setHasDue] = React.useState(!!card.due || !card.start)
  /* Which of the two the next day goes to. */
  const [turn, setTurn] = React.useState<"start" | "due">("due")
  const wrong = !!start && hasDue && start > due
  function choose(day: string) {
    if (turn === "start" && start) {
      setStart(day)
      if (hasDue && day > due) setDue(day)
      setTurn("due")
    } else {
      setHasDue(true)
      setDue(day)
      if (start && day < start) setStart(day)
      if (start) setTurn("start")
    }
  }
  const save = (values: Partial<WallpaperCard>, event: string) => {
    acts.current.patch(card.id, values, "Change dates", event)
    onClose()
  }
  const dayField = (name: string, on: boolean, value: string, onOn: (on: boolean) => void, onValue: (day: string) => void) => (
    <div>
      <h3 className={cn(caption, "mb-1")}>{name}</h3>
      <div className="flex items-center gap-2">
        <Checkbox checked={on} aria-label={`Use a ${name.toLowerCase()}`} onCheckedChange={(next) => onOn(next === true)} className={box} />
        <input type="date" aria-label={name} disabled={!on} value={on ? value : ""} onChange={(event) => event.target.value && onValue(event.target.value)} className={cn(field, "h-9 w-[130px] px-2 disabled:bg-fill disabled:text-ink-3 disabled:inset-ring-0 max-md:h-11")} />
        {name === "Due date" && <input type="time" aria-label="Time it is due" disabled={!on} value={on ? time : ""} onChange={(event) => event.target.value && setTime(event.target.value)} className={cn(field, "h-9 w-[112px] px-2 [&::-webkit-calendar-picker-indicator]:hidden disabled:bg-fill disabled:inset-ring-0 max-md:h-11")} />}
      </div>
    </div>
  )
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (wrong) return
        const next = hasDue ? `${due}T${time}` : undefined
        save({ start: start || undefined, due: next }, next ? `set this card to be due ${sayDay(next, now)}, ${sayTime(next)}` : start ? `set this card to start ${sayDay(start, now)}` : "took the dates off this card")
      }}
      className={cn(popBody, "flex flex-col gap-3")}
    >
      <MonthGrid value={hasDue ? due : start || today} from={start || undefined} to={hasDue ? due : undefined} today={today} onPick={choose} />
      {dayField(
        "Start date",
        !!start,
        start,
        (on) => {
          setStart(on ? (hasDue ? addDays(due, -1) : today) : "")
          setTurn(on ? "start" : "due")
        },
        setStart
      )}
      {dayField("Due date", hasDue, due, setHasDue, setDue)}
      {wrong && (
        <p role="alert" className="text-[12px] leading-4 text-danger-ink">
          It is due before it starts.
        </p>
      )}
      <div className="flex flex-col gap-2">
        <button type="submit" className={mainButton}>
          Save
        </button>
        <button type="button" disabled={!card.due && !card.start} onClick={() => save({ start: undefined, due: undefined }, "took the dates off this card")} className={plainButton}>
          Remove
        </button>
      </div>
    </form>
  )
}

/** A select in the look of the screen. */
function Choice({ label, value, onValue, options }: { label: string; value: string; onValue: (value: string) => void; options: { value: string; name: string }[] }) {
  const id = React.useId()
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <span id={id} className={caption}>
        {label}
      </span>
      <Select value={value} onValueChange={onValue}>
        <SelectTrigger aria-labelledby={id} className={cn(field, "flex h-9 cursor-pointer border-0 px-3 shadow-none max-md:h-11")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent data-density="comfortable" className={cn(look, "rounded-[8px] border-0 bg-surface text-ink")}>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="rounded-[4px] text-[14px]">
              {option.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function MovePane({ card, row, onClose }: { card: WallpaperCard; row: Map<string, WallpaperCard[]>; onClose: () => void }) {
  const { acts, lists } = useKit()
  const own = (row.get(card.listId) ?? NONE).findIndex((c) => c.id === card.id)
  const [list, setList] = React.useState(card.listId)
  const [at, setAt] = React.useState(Math.max(0, own))
  const others = (row.get(list) ?? NONE).filter((c) => c.id !== card.id)
  const spot = Math.min(at, others.length)
  return (
    <div className={popBody}>
      <div className="flex gap-2">
        <Choice
          label="List"
          value={list}
          onValue={(next) => {
            setList(next)
            setAt(next === card.listId ? Math.max(0, own) : 0)
          }}
          options={[{ value: INBOX, name: "Inbox" }, ...lists.map((l) => ({ value: l.id, name: l.title }))]}
        />
        <div className="w-[112px]">
          <Choice label="Position" value={`${spot}`} onValue={(next) => setAt(Number(next))} options={Array.from({ length: others.length + 1 }, (_, n) => ({ value: `${n}`, name: n === own && list === card.listId ? `${n + 1} (now)` : `${n + 1}` }))} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          acts.current.move(card.id, { listId: list, before: others[spot]?.id ?? null })
          onClose()
        }}
        className={cn(mainButton, "mt-3")}
      >
        Move
      </button>
    </div>
  )
}

function CoverPane({ card }: { card: WallpaperCard }) {
  const { acts, covers } = useKit()
  const { cover } = card
  const set = (values: CardCover | undefined, name = "Change cover") => acts.current.patch(card.id, { cover: values }, name)
  const paint = cover?.color ? PAINT[cover.color].set : ""
  const fill = cover?.background ? { background: cover.background } : undefined
  return (
    <div className={popBody}>
      <h3 className={cn(caption, "mb-1.5")}>Size</h3>
      <div className="grid grid-cols-2 gap-2">
        {(["top", "full"] as const).map((size) => (
          <button
            key={size}
            type="button"
            disabled={!cover}
            aria-label={size === "top" ? "On top of the title" : "Behind the title"}
            aria-pressed={!!cover && (cover.size ?? "top") === size}
            onClick={() => cover && set({ ...cover, size })}
            className={cn("relative h-[72px] cursor-pointer overflow-hidden rounded-[6px] bg-(--tile) p-0 shadow-(--elev-card) focus-ring disabled:cursor-default disabled:opacity-50 aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-brand", paint)}
          >
            <span aria-hidden style={fill} className={cn("absolute inset-x-0 top-0", size === "top" ? "h-8" : "h-full", !fill && (cover ? "bg-(--paint)" : "bg-(--line-field)"))} />
            <span aria-hidden className={cn("absolute start-2.5 bottom-5 h-1 w-3/4 rounded-full", size === "top" ? "bg-(--line-field)" : fill ? "bg-white" : "bg-(--on-paint)")} />
            <span aria-hidden className={cn("absolute start-2.5 bottom-3 h-1 w-1/2 rounded-full", size === "top" ? "bg-(--line-field)" : fill ? "bg-white" : "bg-(--on-paint)")} />
          </button>
        ))}
      </div>
      {cover && (
        <button type="button" onClick={() => set(undefined, "Remove cover")} className={cn(plainButton, "mt-3 w-full")}>
          Remove cover
        </button>
      )}
      <h3 className={cn(caption, "mt-3 mb-1.5")}>Colours</h3>
      <PaintPicker value={cover?.color} onPick={(color) => set({ color, size: cover?.size })} />
      {covers.length > 0 && (
        <>
          <h3 className={cn(caption, "mt-3 mb-1.5")}>Pictures</h3>
          <div className="grid grid-cols-3 gap-2 pb-1">
            {covers.map((choice) => (
              <button key={choice.id} type="button" aria-label={choice.name} aria-pressed={cover?.background === choice.background} onClick={() => set({ background: choice.background, size: cover?.size })} style={{ background: choice.background }} className="h-[54px] cursor-pointer rounded-[4px] focus-ring aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-brand" />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ChecklistPane({ card, onClose }: { card: WallpaperCard; onClose: () => void }) {
  const { acts } = useKit()
  const [title, setTitle] = React.useState("Checklist")
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        acts.current.patch(card.id, { checklists: [...(card.checklists ?? []), { id: newId("checklist"), title: title.trim() || "Checklist", items: [] }] }, "Add checklist", `added ${title.trim() || "Checklist"} to this card`)
        onClose()
      }}
      className={popBody}
    >
      <label className={caption}>
        Title
        <input value={title} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setTitle(event.target.value)} className={cn(field, "mt-1 mb-3 h-9 font-normal max-md:h-11")} />
      </label>
      <button type="submit" className={mainButton}>
        Add
      </button>
    </form>
  )
}

function LinkPane({ card, onClose }: { card: WallpaperCard; onClose: () => void }) {
  const { acts } = useKit()
  const [href, setHref] = React.useState("")
  const [name, setName] = React.useState("")
  const [problem, setProblem] = React.useState("")
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const to = asHref(href)
        if (!to) return setProblem("Enter an address, such as https://example.com.")
        acts.current.patch(card.id, { links: [...(card.links ?? []), { id: newId("link"), href: to, name: name.trim() || to.replace(/^https?:\/\//, "") }] }, "Attach link", `attached ${name.trim() || to} to this card`)
        onClose()
      }}
      className={cn(popBody, "flex flex-col gap-3")}
    >
      <label className={caption}>
        Address
        <input type="url" inputMode="url" placeholder="Paste a link" value={href} aria-invalid={!!problem || undefined} onChange={(event) => setHref(event.target.value)} className={cn(field, "mt-1 h-9 font-normal max-md:h-11")} />
      </label>
      {problem && (
        <p role="alert" className="-mt-1.5 text-[12px] leading-4 text-danger-ink">
          {problem}
        </p>
      )}
      <label className={caption}>
        Words to show, if you like
        <input value={name} onChange={(event) => setName(event.target.value)} className={cn(field, "mt-1 h-9 font-normal max-md:h-11")} />
      </label>
      <button type="submit" className={cn(mainButton, "self-start")}>
        Attach
      </button>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* What drops from a list                                              */
/* ------------------------------------------------------------------ */

function ListMenu({ list, count, onClose }: { list: BoardList; count: number; onClose: () => void }) {
  const { acts, can, lists } = useKit()
  const [page, setPage] = React.useState<"root" | "copy" | "move" | "all">("root")
  const own = lists.findIndex((l) => l.id === list.id)
  const [title, setTitle] = React.useState(list.title)
  const [spot, setSpot] = React.useState(own)
  const run = (job: () => void) => () => {
    onClose()
    job()
  }
  const back = () => setPage("root")
  if (page === "copy")
    return (
      <>
        <PopHead title="Copy list" onBack={back} onClose={onClose} />
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (title.trim()) run(() => acts.current.copyList(list.id, title))()
          }}
          className={popBody}
        >
          <label className={caption}>
            Name
            <input autoFocus value={title} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setTitle(event.target.value)} className={cn(field, "mt-1 mb-3 h-9 font-normal max-md:h-11")} />
          </label>
          <button type="submit" className={mainButton}>
            Copy list
          </button>
        </form>
      </>
    )
  if (page === "move") {
    const others = lists.filter((l) => l.id !== list.id)
    return (
      <>
        <PopHead title="Move list" onBack={back} onClose={onClose} />
        <div className={popBody}>
          <Choice label="Position" value={`${spot}`} onValue={(next) => setSpot(Number(next))} options={lists.map((_, n) => ({ value: `${n}`, name: n === own ? `${n + 1} (now)` : `${n + 1}` }))} />
          <button type="button" onClick={run(() => acts.current.moveList(list.id, others[spot]?.id ?? null))} className={cn(mainButton, "mt-3")}>
            Move
          </button>
        </div>
      </>
    )
  }
  if (page === "all")
    return (
      <>
        <PopHead title="Move all cards" onBack={back} onClose={onClose} />
        <div className="overflow-y-auto pb-2">
          {lists.map((l) => (
            <button key={l.id} type="button" disabled={l.id === list.id} onClick={run(() => acts.current.moveAll(list.id, l.id))} className={popRow}>
              {l.title}
              {l.id === list.id && " (now)"}
            </button>
          ))}
        </div>
      </>
    )
  const rowOf = (name: string, job: () => void, off = false) => (
    <button type="button" disabled={off} onClick={job} className={cn(popRow, "py-0 h-8")}>
      {name}
    </button>
  )
  return (
    <>
      <PopHead title="List actions" onClose={onClose} />
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        {can.create && rowOf("Add card", run(() => acts.current.compose({ listId: list.id, before: null })))}
        {can.addList && rowOf("Copy list", () => setPage("copy"))}
        {can.moveList && rowOf("Move list", () => setPage("move"), lists.length < 2)}
        {can.move && rowOf("Move all cards in this list", () => setPage("all"), !count || lists.length < 2)}
        {can.editList && (
          <>
            {rule}
            <h3 className={cn(caption, "px-3 pt-1 pb-2")}>Colour of the list</h3>
            <PaintPicker value={list.color} onPick={(color) => acts.current.patchList(list.id, { color }, "Colour list")} className="px-3" />
            {list.color && (
              <div className="px-3 pt-2">
                <button type="button" onClick={() => acts.current.patchList(list.id, { color: undefined }, "Colour list")} className={cn(plainButton, "w-full")}>
                  <XIcon play="none" />
                  Remove colour
                </button>
              </div>
            )}
            {rule}
            {rowOf("Archive this list", run(() => acts.current.patchList(list.id, { archived: true }, "Archive list")))}
          </>
        )}
        {can.edit && rowOf("Archive all cards in this list", run(() => acts.current.archiveAll(list.id)), !count)}
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* What drops from the bar of the board                                */
/* ------------------------------------------------------------------ */

function FilterMenu({ filter, onFilter, found, onClose }: { filter: BoardFilter; onFilter: (filter: BoardFilter) => void; found: number; onClose: () => void }) {
  const { people, labels, me } = useKit()
  const set = <K extends "members" | "status" | "due" | "labels">(key: K, value: BoardFilter[K][number]) => onFilter({ ...filter, [key]: toggled(filter[key] as string[], value) })
  const row = (key: "members" | "status" | "due" | "labels", value: string, name: string, icon?: React.ReactNode) => (
    <label key={value} className="flex min-h-9 cursor-pointer items-center gap-2 rounded-[4px] ps-2 hover:bg-fill max-md:min-h-11">
      <Checkbox checked={(filter[key] as string[]).includes(value)} aria-label={name} onCheckedChange={() => set(key, value as never)} className={cn(box, "me-2")} />
      {icon}
      {key !== "labels" || value === "none" ? <span className="min-w-0 truncate">{name}</span> : null}
    </label>
  )
  const disc = (Icon: typeof ClockIcon, className = "bg-fill text-ink-2") => (
    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full [&_svg]:size-3.5", className)}>
      <Icon play="none" />
    </span>
  )
  const part = "flex flex-col pt-4"
  const self = people.find((person) => person.id === me)
  return (
    <>
      <PopHead title="Filter" onClose={onClose} />
      <div className={popBody}>
        <label className={caption}>
          Words
          <input value={filter.words} placeholder="Enter a word" onChange={(event) => onFilter({ ...filter, words: event.target.value })} className={cn(field, "mt-1 h-9 font-normal max-md:h-11")} />
        </label>
        <p className="mt-1.5 text-[12px] leading-4 text-ink-2">Looks in titles, descriptions, people and labels.</p>
        <fieldset className={part}>
          <legend className={cn(caption, "contents")}>Members</legend>
          {row("members", "none", "No members", disc(UserIcon))}
          {self && row("members", self.id, "My cards", <Face person={self} />)}
          {people.filter((person) => person !== self).map((person) => row("members", person.id, person.name, <Face person={person} />))}
        </fieldset>
        <fieldset className={part}>
          <legend className={cn(caption, "contents")}>Status</legend>
          {row("status", "done", "Marked as done")}
          {row("status", "open", "Not marked as done")}
        </fieldset>
        <fieldset className={part}>
          <legend className={cn(caption, "contents")}>Due date</legend>
          {row("due", "none", "No dates", disc(CalendarIcon))}
          {row("due", "late", "Late", disc(ClockIcon, "bg-danger-fill text-(--late-ink)"))}
          {row("due", "day", "Due in the next day", disc(ClockIcon, "bg-(--soon) text-(--soon-on)"))}
          {row("due", "week", "Due in the next week", disc(ClockIcon))}
          {row("due", "month", "Due in the next month", disc(ClockIcon))}
        </fieldset>
        <fieldset className={part}>
          <legend className={cn(caption, "contents")}>Labels</legend>
          {row("labels", "none", "No labels", disc(TagIcon))}
          {labels.map((label) => row("labels", label.id, label.name || PAINT[label.color].name, <LabelChip label={label} className="h-8 flex-1 px-3" />))}
        </fieldset>
      </div>
      <div className="flex shrink-0 items-center justify-between border-t border-line px-3 py-2">
        <span role="status" className="text-ink-2">
          {plural(found, "card")} on the board
        </span>
        <button type="button" disabled={!filterSize(filter)} onClick={() => onFilter(NO_FILTER)} className={plainButton}>
          Clear all
        </button>
      </div>
    </>
  )
}

function BoardMenu({
  board,
  page,
  onPage,
  onClose,
  onShare,
  wallpapers,
  cards,
  shelf,
  marks,
  onMarks,
  onKeys,
}: {
  board: WallpaperBoard
  page: MenuPage
  onPage: (page: MenuPage) => void
  onClose: () => void
  onShare?: () => void
  wallpapers: Wallpaper[]
  cards: WallpaperCard[]
  shelf: BoardList[]
  marks: boolean
  onMarks: (on: boolean) => void
  onKeys: () => void
}) {
  const { acts, can, names, people, now, lists } = useKit()
  const [words, setWords] = React.useState("")
  const [sure, setSure] = React.useState<string | null>(null)
  const back = () => onPage("root")
  if (page === "labels") return <LabelsPane onBack={back} onClose={onClose} marks={marks} onMarks={onMarks} />
  if (page === "wallpapers")
    return (
      <>
        <PopHead title="Wallpaper" onBack={back} onClose={onClose} />
        <div className={cn(popBody, "grid grid-cols-2 gap-2 pt-1")}>
          {wallpapers.map((wallpaper) => (
            <button
              key={wallpaper.id}
              type="button"
              aria-label={wallpaper.name}
              aria-pressed={wallpaper.id === board.wallpaper}
              onClick={() => acts.current.board({ wallpaper: wallpaper.id })}
              style={{ background: wallpaper.background }}
              className="group relative h-[96px] cursor-pointer overflow-hidden rounded-[8px] text-start focus-ring aria-pressed:outline-2 aria-pressed:-outline-offset-2 aria-pressed:outline-brand"
            >
              <span aria-hidden className="absolute start-2 bottom-2 rounded-[4px] bg-surface px-1.5 py-0.5 text-[12px] leading-4 font-medium text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-pressed:opacity-100 [@media(hover:none)]:opacity-100">
                {wallpaper.name}
              </span>
            </button>
          ))}
        </div>
      </>
    )
  if (page === "archive") {
    const fits = (item: { title: string; archived?: boolean | null }) => item.archived && item.title.toLowerCase().includes(words.trim().toLowerCase())
    const gone = cards.filter(fits)
    const rows = shelf.filter(fits)
    return (
      <>
        <PopHead title="Archive" onBack={back} onClose={onClose} />
        <div className={popBody}>
          <input aria-label="Search the archive" placeholder="Search the archive" value={words} onChange={(event) => setWords(event.target.value)} className={cn(field, "mb-3 h-9 max-md:h-11")} />
          {rows.length > 0 && (
            <ul aria-label="Lists" className="mb-3 flex flex-col gap-2 border-b border-line pb-3">
              {rows.map((list) => (
                <li key={list.id} className="flex min-h-8 items-center gap-2 px-1">
                  <ArchiveIcon play="none" className="size-4 shrink-0 text-ink-2" />
                  <span className="min-w-0 flex-1 truncate">{list.title}</span>
                  <button type="button" onClick={() => acts.current.patchList(list.id, { archived: false }, "Bring back list")} className={quietLink}>
                    Bring back
                  </button>
                </li>
              ))}
            </ul>
          )}
          <ul aria-label="Cards" className="flex flex-col gap-3">
            {gone.map((card) => (
              <li key={card.id}>
                <CardTile card={card} tabbable={false} still />
                <div className="mt-1 flex gap-3 px-1">
                  <button type="button" onClick={() => acts.current.patch(card.id, { archived: false }, "Bring back card", "brought this card back")} className={quietLink}>
                    Bring back
                  </button>
                  {can.remove && (
                    <button type="button" onClick={() => (sure === card.id ? acts.current.remove(card.id) : setSure(card.id))} className={cn(quietLink, sure === card.id && "text-danger-ink")}>
                      {sure === card.id ? "Delete it for good?" : "Delete"}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {!gone.length && !rows.length && <p className="py-6 text-center text-ink-2">{words ? "Nothing in the archive is called that." : "The archive is empty."}</p>}
        </div>
      </>
    )
  }
  if (page === "activity") {
    const notes = cards
      .filter((card) => card.listId !== INBOX)
      .flatMap((card) => (card.notes ?? []).map((note) => ({ card, note })))
      .sort((a, b) => (a.note.at < b.note.at ? 1 : -1))
      .slice(0, 60)
    return (
      <>
        <PopHead title="Activity" onBack={back} onClose={onClose} />
        <ol className={cn(popBody, "flex flex-col gap-4 pt-1")}>
          {notes.map(({ card, note }) => {
            const person = people.find((p) => p.id === note.who)
            return (
              <li key={note.id} className="flex gap-2">
                {person && <Face person={person} size={32} />}
                <div className="min-w-0 flex-1 wrap-anywhere">
                  <strong className="font-semibold">{person?.name ?? "Somebody"}</strong> {note.event ? note.text.replace("this card", `“${card.title}”`) : `commented on “${card.title}”: ${note.text}`}
                  <button type="button" onClick={() => (onClose(), acts.current.open(card.id))} className={cn(quietLink, "block")}>
                    {sayAgo(note.at, now)}
                  </button>
                </div>
              </li>
            )
          })}
          {!notes.length && <li className="py-6 text-center text-ink-2">Nothing has happened yet.</li>}
        </ol>
      </>
    )
  }
  const seen = VISIBILITY[board.visibility ?? "team"]
  const away = shelf.length + (lists.length ? cards.filter((card) => card.archived).length : 0)
  const row = "h-9 py-0 font-medium"
  return (
    <>
      <PopHead title="Menu" onClose={onClose} />
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        {onShare && (
          <button type="button" onClick={onShare} className={cn(popRow, row)}>
            <UserPlusIcon play="none" />
            Share
          </button>
        )}
        <p className={cn(popRow, row, "pointer-events-none")}>
          <seen.Icon play="none" />
          <span className="flex-1">{seen.name}</span>
          <span className="text-[12px] text-ink-2">{seen.text}</span>
        </p>
        {can.board && (
          <button type="button" aria-pressed={!!board.starred} onClick={() => acts.current.board({ starred: !board.starred })} className={cn(popRow, row)}>
            <StarIcon play="none" variant={board.starred ? "solid" : undefined} />
            {board.starred ? "Starred" : "Star"}
          </button>
        )}
        {rule}
        {can.board && wallpapers.length > 1 && (
          <button type="button" onClick={() => onPage("wallpapers")} className={cn(popRow, row)}>
            <span aria-hidden style={{ background: (wallpapers.find((w) => w.id === board.wallpaper) ?? wallpapers[0]).background }} className="h-4 w-4 rounded-[3px]" />
            Change wallpaper
          </button>
        )}
        <button type="button" onClick={() => onPage("labels")} className={cn(popRow, row)}>
          <TagIcon play="none" />
          Labels
        </button>
        <button type="button" aria-pressed={names} onClick={() => acts.current.names()} className={cn(popRow, row)}>
          {names ? <EyeOffIcon play="none" /> : <EyeIcon play="none" />}
          <span className="flex-1">{names ? "Hide the names of labels" : "Show the names of labels"}</span>
          <kbd className="text-[12px] text-ink-3">;</kbd>
        </button>
        {rule}
        <button type="button" onClick={() => onPage("activity")} className={cn(popRow, row)}>
          <ListIcon play="none" />
          Activity
        </button>
        <button type="button" onClick={() => onPage("archive")} className={cn(popRow, row)}>
          <ArchiveIcon play="none" />
          <span className="flex-1">Archive</span>
          {away > 0 && <span className="text-ink-2">{away}</span>}
        </button>
        <button
          type="button"
          onClick={() => {
            onClose()
            onKeys()
          }}
          className={cn(popRow, row, "max-md:hidden")}
        >
          <CommandIcon play="none" />
          <span className="flex-1">Keyboard shortcuts</span>
          <kbd className="text-[12px] text-ink-3">?</kbd>
        </button>
      </div>
    </>
  )
}

/** Every window that stands in the middle. */
function Win({ className, ...props }: React.ComponentProps<typeof DialogContent>) {
  return <DialogContent data-density="comfortable" className={cn(look, "gap-0 rounded-[12px] border-0 bg-surface p-6 text-[14px] leading-5 text-ink", windowMotion, className)} {...props} />
}
const windowMotion = "data-[state=open]:slide-in-from-bottom-0 data-[state=open]:duration-[250ms] data-[state=open]:ease-[cubic-bezier(0.4,0,0,1)]"

function ShareWindow({ open, onOpenChange, board, onInvite }: { open: boolean; onOpenChange: (open: boolean) => void; board: WallpaperBoard; onInvite: NonNullable<WallpaperBoardScreenProps["onInvite"]> }) {
  const { people, me } = useKit()
  const [email, setEmail] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const to = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return setProblem("Enter an email address, such as name@example.com.")
    setBusy(true)
    const result = await attempt(() => onInvite(to), "The invitation was not sent. Try again.")
    setBusy(false)
    if (!result.ok) return setProblem(result.message)
    setSent((list) => [to, ...list])
    setEmail("")
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Win className="sm:max-w-[584px]">
        <DialogTitle className="text-[20px] leading-6 font-semibold">Share board</DialogTitle>
        <DialogDescription className="mt-1 text-[14px] leading-5">Everyone you invite can change the cards on {board.title}.</DialogDescription>
        <form noValidate onSubmit={submit} className="mt-5 flex gap-2">
          <input
            type="email"
            aria-label="Email address"
            placeholder="Email address"
            autoComplete="off"
            value={email}
            aria-invalid={!!problem || undefined}
            onChange={(event) => {
              setEmail(event.target.value)
              setProblem("")
            }}
            className={cn(field, "h-9 max-md:h-11")}
          />
          <button type="submit" disabled={busy} className={cn(mainButton, "h-9 max-md:h-11")}>
            {busy && <Spinner className="size-4" />}
            Invite
          </button>
        </form>
        {problem && (
          <p role="alert" className="mt-2 text-[12px] leading-4 text-danger-ink">
            {problem}
          </p>
        )}
        <h3 className={cn(caption, "mt-6 mb-1")}>On this board</h3>
        <ul className="flex max-h-[320px] flex-col overflow-y-auto">
          {sent.map((address) => (
            <li key={address} className="flex min-h-12 items-center gap-3">
              <span aria-hidden className="grid size-8 place-items-center rounded-full bg-fill text-ink-2 [&_svg]:size-4">
                <UserIcon play="none" />
              </span>
              <span className="min-w-0 flex-1 truncate">{address}</span>
              <span className="text-[12px] text-ink-2">Invited</span>
            </li>
          ))}
          {people.map((person) => (
            <li key={person.id} className="flex min-h-12 items-center gap-3">
              <Face person={person} size={32} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">
                  {person.name}
                  {person.id === me && " (you)"}
                </span>
                {person.handle && <span className="block truncate text-[12px] leading-4 text-ink-2">{person.handle}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Win>
    </Dialog>
  )
}

/* ------------------------------------------------------------------ */
/* The card window                                                     */
/* ------------------------------------------------------------------ */

/* The whole page is the dialog, so what lies over the board and the window itself can move apart. */
const overAll = "inset-0 m-0 flex h-dvh max-h-none w-full max-w-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-(--veil) p-0 text-[14px] leading-5 shadow-none sm:max-w-none data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-bottom-0 data-[state=open]:duration-[250ms]"
const keepOpen = (event: KeyboardEvent) => {
  if ((event.target as Element).closest?.("[data-own-escape]")) event.preventDefault()
}

function CardWindow({ card, onClose, onReturn, row, onOpen, onNavigate, children }: { card: WallpaperCard; onClose: () => void; onReturn: () => void; row: WallpaperCard[]; onOpen: (id: string) => void; onNavigate?: (href: string) => void; children?: React.ReactNode }) {
  const { acts, can, people, labels, lists, me, now } = useKit()
  const [editing, setEditing] = React.useState(false)
  const [side, setSide] = React.useState(true)
  const { cover } = card
  const mine = labels.filter((label) => card.labelIds?.includes(label.id))
  const on = people.filter((person) => card.memberIds?.includes(person.id))
  const due = dueState(card, now)
  const at = row.findIndex((c) => c.id === card.id)
  const list = card.listId === INBOX ? "Inbox" : (lists.find((l) => l.id === card.listId)?.title ?? "Archived list")
  const pop = (kind: PopKind) => (event: React.MouseEvent<HTMLElement>) => acts.current.pop(kind, card.id, event.currentTarget, "card")
  const round = cn(iconButton, "rounded-full", cover && "bg-surface shadow-(--elev-card) hover:bg-(--tray)")
  const head = "mb-1.5 text-[12px] leading-4 font-semibold text-ink-2"
  const joined = !!me && !!card.memberIds?.includes(me)
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-density="comfortable"
        data-card-window
        showCloseButton={false}
        aria-describedby={undefined}
        onEscapeKeyDown={keepOpen}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).focus()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onReturn()
        }}
        onPointerDown={(event) => event.target === event.currentTarget && onClose()}
        className={cn(look, "items-center md:px-4 md:pt-12", overAll)}
      >
        <div className="relative z-10 flex min-h-0 w-full max-w-[1080px] animate-[wb-window_250ms_cubic-bezier(0.4,0,0,1)] flex-col overflow-hidden bg-surface text-ink shadow-(--elev-pop) motion-reduce:animate-none max-md:flex-1 md:mb-20 md:rounded-[12px]">
          <div
            style={cover?.background ? { background: cover.background } : undefined}
            className={cn("flex shrink-0 items-start justify-between gap-2 px-6 pt-3 max-md:px-3", cover ? "h-[121px]" : "h-14 border-b border-line", cover?.color && cn("bg-(--paint)", PAINT[cover.color].set))}
          >
            <button type="button" data-act="move" aria-label={`In ${list}. Move this card`} disabled={!can.move} onClick={pop("move")} className={cn(plainButton, "mt-1 h-6 min-w-0 gap-1 rounded-[4px] bg-(--tray) px-1.5 text-ink inset-ring-0 disabled:opacity-100 max-md:mt-0 max-md:h-10 max-md:px-3")}>
              <span className="truncate">{list}</span>
              {can.move && <ChevronDownIcon play="none" />}
            </button>
            <div className="flex gap-2">
              {can.edit && (
                <Tip label="Cover">
                  <button type="button" data-act="cover" aria-label="Cover" onClick={pop("cover")} className={round}>
                    <ImageIcon play="none" />
                  </button>
                </Tip>
              )}
              {(can.edit || can.create || can.move) && (
                <DropdownMenu>
                  <Tip label="Actions">
                    <DropdownMenuTrigger asChild>
                      <button type="button" aria-label="Actions" className={round}>
                        <MoreIcon play="none" />
                      </button>
                    </DropdownMenuTrigger>
                  </Tip>
                  <DropdownMenuContent align="end" data-density="comfortable" className={cn(look, menuBox, popMotion, "w-[220px]")}>
                    {me && can.edit && (
                      <DropdownMenuItem className={menuRow} onSelect={() => acts.current.patch(card.id, { memberIds: toggled(card.memberIds, me) }, joined ? "Leave card" : "Join card", joined ? "left this card" : "joined this card")}>
                        <UserIcon play="none" /> {joined ? "Leave" : "Join"}
                      </DropdownMenuItem>
                    )}
                    {can.move && (
                      <DropdownMenuItem className={menuRow} disabled={at < 1} onSelect={() => acts.current.move(card.id, { listId: card.listId, before: row[0]?.id ?? null })}>
                        <ArrowUpDownIcon play="none" /> Move to the top
                      </DropdownMenuItem>
                    )}
                    {can.create && (
                      <DropdownMenuItem className={menuRow} onSelect={() => acts.current.copy(card.id)}>
                        <CopyIcon play="none" /> Copy
                      </DropdownMenuItem>
                    )}
                    {can.edit && !card.archived && (
                      <DropdownMenuItem className={menuRow} onSelect={() => acts.current.archive(card.id)}>
                        <ArchiveIcon play="none" /> Archive
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              <Tip label="Close">
                <button type="button" aria-label="Close" onClick={onClose} className={round}>
                  <XIcon play="none" />
                </button>
              </Tip>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 max-md:flex-col max-md:overflow-y-auto">
            <div className="flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-6 pt-6 pb-8 [scrollbar-width:thin] max-md:shrink-0 max-md:flex-none max-md:overflow-visible max-md:px-4 max-md:pt-4">
              {card.archived && (
                <div className="flex items-center gap-3 rounded-[6px] bg-(--soon-soft) px-3 py-2 text-(--soon-ink)">
                  <ArchiveIcon play="none" className="size-4 shrink-0" />
                  <span className="flex-1">This card is archived.</span>
                  {can.edit && (
                    <button type="button" onClick={() => acts.current.patch(card.id, { archived: false }, "Bring back card", "brought this card back")} className={cn(quietLink, "text-current")}>
                      Bring back
                    </button>
                  )}
                </div>
              )}
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={!!card.done}
                  aria-label="Done"
                  disabled={!can.edit}
                  onClick={() => acts.current.patch(card.id, { done: !card.done }, card.done ? "Mark as not done" : "Mark as done", card.done ? "marked this card as not done" : "marked this card as done")}
                  className="relative mt-2 cursor-pointer rounded-full text-ink-3 focus-ring after:absolute after:-inset-3 hover:text-ok"
                >
                  <DoneRing done={card.done} />
                </button>
                <div className="min-w-0 flex-1">
                  {editing ? (
                    <>
                      <DialogTitle className="sr-only">{card.title}</DialogTitle>
                      <TitleField value={card.title} label="Title" className="-mx-2 -my-1 w-[calc(100%+16px)] px-2 py-1 text-[24px]! leading-8 font-bold" onSave={(title) => title !== card.title && acts.current.patch(card.id, { title }, "Rename card")} onClose={() => setEditing(false)} />
                    </>
                  ) : (
                    <DialogTitle className={cn("text-[24px] leading-8 font-bold tracking-[-0.01em] wrap-anywhere", card.done && "text-ink-2")}>
                      {can.edit ? (
                        <button type="button" onClick={() => setEditing(true)} className="w-full cursor-pointer rounded-[4px] text-start focus-ring">
                          {card.title}
                        </button>
                      ) : (
                        card.title
                      )}
                    </DialogTitle>
                  )}
                  {can.edit && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" data-act="add" onClick={pop("add")} className={lineButton}>
                        <PlusIcon play="none" /> Add
                      </button>
                      {!mine.length && (
                        <button type="button" data-act="labels" onClick={pop("labels")} className={lineButton}>
                          <TagIcon play="none" /> Labels
                        </button>
                      )}
                      {!card.due && !card.start && (
                        <button type="button" data-act="dates" onClick={pop("dates")} className={lineButton}>
                          <ClockIcon play="none" /> Dates
                        </button>
                      )}
                      <button type="button" data-act="checklist" onClick={pop("checklist")} className={cn(lineButton, "[&_svg]:size-4")}>
                        <CheckBoxIcon /> Checklist
                      </button>
                      {!on.length && (
                        <button type="button" data-act="members" onClick={pop("members")} className={lineButton}>
                          <UserPlusIcon play="none" /> Members
                        </button>
                      )}
                      <button type="button" data-act="link" onClick={pop("link")} className={lineButton}>
                        <PaperclipIcon play="none" /> Link
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {(on.length > 0 || mine.length > 0 || card.start || card.due || card.plan) && (
                <div className="flex flex-wrap gap-x-4 gap-y-4 ps-8 max-md:ps-0">
                  {on.length > 0 && (
                    <section aria-label="Members">
                      <h3 className={head}>Members</h3>
                      <div className="flex flex-wrap gap-1">
                        {on.map((person) => (
                          <Tip key={person.id} label={person.name}>
                            <button type="button" aria-label={`${person.name}. Change members`} disabled={!can.edit} onClick={pop("members")} className="cursor-pointer rounded-full focus-ring">
                              <Face person={person} size={32} />
                            </button>
                          </Tip>
                        ))}
                        {can.edit && (
                          <button type="button" data-act="members" aria-label="Change members" onClick={pop("members")} className={cn(iconButton, "rounded-full bg-fill max-md:size-8")}>
                            <PlusIcon play="none" />
                          </button>
                        )}
                      </div>
                    </section>
                  )}
                  {mine.length > 0 && (
                    <section aria-label="Labels">
                      <h3 className={head}>Labels</h3>
                      <div className="flex flex-wrap gap-1">
                        {mine.map((label) => (
                          <button key={label.id} type="button" disabled={!can.edit} onClick={pop("labels")} className="cursor-pointer rounded-[4px] transition-[filter] duration-100 focus-ring hover:brightness-92">
                            <LabelChip label={label} className="h-8 px-3" />
                          </button>
                        ))}
                        {can.edit && (
                          <button type="button" data-act="labels" aria-label="Change labels" onClick={pop("labels")} className={cn(iconButton, "rounded-[4px] bg-fill max-md:size-8")}>
                            <PlusIcon play="none" />
                          </button>
                        )}
                      </div>
                    </section>
                  )}
                  {(card.start || card.due) && (
                    <section aria-label="Dates">
                      <h3 className={head}>{card.start && card.due ? "Dates" : card.due ? "Due date" : "Start date"}</h3>
                      <button type="button" data-act="dates" disabled={!can.edit} onClick={pop("dates")} className={cn(plainButton, "text-ink disabled:opacity-100")}>
                        {sayDates(card, now)}
                        {card.due && `, ${sayTime(card.due)}`}
                        {due !== "later" && (
                          <span className={cn("rounded-[3px] px-1 text-[12px] leading-4", due === "done" && "bg-ok text-(--late-ink)", due === "late" && "bg-danger-fill text-(--late-ink)", due === "soon" && "bg-(--soon) text-(--soon-on)")}>
                            {{ done: "Done", late: "Late", soon: "Due soon" }[due]}
                          </span>
                        )}
                        {can.edit && <ChevronDownIcon play="none" />}
                      </button>
                    </section>
                  )}
                  {card.plan && (
                    <section aria-label="Time set aside">
                      <h3 className={head}>Time set aside</h3>
                      <span className="inline-flex h-8 items-center gap-2 rounded-[6px] bg-fill ps-3 pe-1">
                        {sayDay(card.plan.start, now)}, {sayTime(card.plan.start)}
                        {can.edit && (
                          <button type="button" aria-label="Take it out of my day" onClick={() => acts.current.patch(card.id, { plan: undefined }, "Free the time")} className={cn(iconButton, "size-6 max-md:size-8")}>
                            <XIcon play="none" />
                          </button>
                        )}
                      </span>
                    </section>
                  )}
                </div>
              )}

              <Description card={card} onNavigate={onNavigate} />

              {!!card.links?.length && (
                <section aria-label="Links">
                  <SectionHead Icon={PaperclipIcon} title="Links" />
                  <ul className="mt-2 flex flex-col gap-1 ps-8 max-md:ps-0">
                    {card.links.map((link) => (
                      <li key={link.id} className="group flex items-center gap-2 rounded-[6px] inset-ring inset-ring-line">
                        <a href={safeHref(link.href) ? link.href : undefined} onClick={(event) => followLink(event, link.href, onNavigate)} className="flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-[6px] px-3 text-brand focus-ring-inset hover:underline">
                          <LinkIcon play="none" className="size-4 shrink-0" />
                          <span className="truncate">{link.name}</span>
                        </a>
                        {can.edit && (
                          <button type="button" aria-label={`Remove ${link.name}`} onClick={() => acts.current.patch(card.id, { links: card.links?.filter((l) => l.id !== link.id) }, "Remove link")} className={cn(iconButton, "me-1")}>
                            <XIcon play="none" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {card.checklists?.map((checklist) => (
                <ChecklistPart key={checklist.id} card={card} list={checklist} />
              ))}
            </div>
            {side && (
              <Talk card={card} onNavigate={onNavigate} />
            )}
          </div>
        </div>

        <nav aria-label="This card" className="absolute inset-x-0 bottom-4 mx-auto flex h-12 w-fit animate-[wb-bar_250ms_cubic-bezier(0.4,1,0.6,1)] items-center gap-1.5 rounded-[12px] bg-surface px-2 text-ink shadow-(--elev-pop) motion-reduce:animate-none max-md:hidden">
          <Tip label="The card above">
            <button type="button" aria-label="The card above" disabled={at < 1} onClick={() => onOpen(row[at - 1].id)} className={cn(iconButton, "[&_svg]:rotate-90")}>
              <ChevronLeftIcon play="none" />
            </button>
          </Tip>
          <span className="min-w-12 text-center text-ink-2">{at < 0 ? "-" : `${at + 1} of ${row.length}`}</span>
          <Tip label="The card below">
            <button type="button" aria-label="The card below" disabled={at < 0 || at === row.length - 1} onClick={() => onOpen(row[at + 1].id)} className={cn(iconButton, "[&_svg]:rotate-90")}>
              <ChevronRightIcon play="none" />
            </button>
          </Tip>
          <span aria-hidden className="mx-1 h-6 w-px bg-line" />
          <button type="button" aria-pressed={side} onClick={() => setSide((open) => !open)} className={cn("relative flex h-8 cursor-pointer items-center gap-2 rounded-[8px] px-3 font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-fill [&_svg]:size-4", side && "bg-(--pick) text-brand hover:bg-(--pick)")}>
            <MessageTextIcon play="none" />
            Comments
            {side && <span aria-hidden className="absolute inset-x-0 bottom-0 mx-auto h-0.5 w-3 rounded-full bg-brand" />}
          </button>
        </nav>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function SectionHead({ Icon, title, children }: { Icon: React.ElementType; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-8 items-center gap-3">
      <Icon className="size-5 shrink-0 text-ink-2" />
      <h3 className="min-w-0 flex-1 truncate font-bold">{title}</h3>
      {children}
    </div>
  )
}

function Description({ card, onNavigate }: { card: WallpaperCard; onNavigate?: (href: string) => void }) {
  const { acts, can } = useKit()
  const [draft, setDraft] = React.useState<string | null>(null)
  const save = () => {
    if (draft !== null && draft !== (card.description ?? "")) acts.current.patch(card.id, { description: draft.trim() || undefined }, "Change description")
    setDraft(null)
  }
  if (!can.edit && !card.description) return null
  return (
    <section aria-label="Description">
      <SectionHead Icon={AlignLeftIcon} title="Description">
        {can.edit && card.description && draft === null && (
          <button type="button" onClick={() => setDraft(card.description ?? "")} className={plainButton}>
            Edit
          </button>
        )}
      </SectionHead>
      <div className="mt-2 ps-8 max-md:ps-0">
        {draft !== null ? (
          <div data-own-escape>
            <textarea
              ref={fit}
              autoFocus
              aria-label="Description"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value)
                fit(event.currentTarget)
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setDraft(null)
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save()
              }}
              className={cn(field, "block min-h-28 resize-none overflow-hidden py-2 leading-6")}
            />
            <div className="mt-2 flex items-center gap-2">
              <button type="button" onClick={save} className={mainButton}>
                Save
              </button>
              <button type="button" onClick={() => setDraft(null)} className={cn(plainButton, "bg-transparent")}>
                Cancel
              </button>
              <span className="ms-auto text-[12px] text-ink-2 max-md:hidden">**bold**, *italic*, ## heading, - list</span>
            </div>
          </div>
        ) : card.description ? (
          <Words text={card.description} onNavigate={onNavigate} />
        ) : (
          <button type="button" onClick={() => setDraft("")} className="block h-[62px] w-full cursor-pointer rounded-[6px] px-3 py-2 text-start font-medium text-ink-2 inset-ring inset-ring-line-field transition-colors duration-100 focus-ring hover:bg-fill">
            <span className="block h-full">Add a longer description</span>
          </button>
        )}
      </div>
    </section>
  )
}

function ChecklistPart({ card, list }: { card: WallpaperCard; list: Checklist }) {
  const { acts, can } = useKit()
  const [adding, setAdding] = React.useState(false)
  const [text, setText] = React.useState("")
  const [editing, setEditing] = React.useState<string | null>(null)
  const [sure, setSure] = React.useState(false)
  const [hide, setHide] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const done = list.items.filter((item) => item.done).length
  const percent = list.items.length ? Math.round((done / list.items.length) * 100) : 0
  const change = (items: CheckItem[], name: string, event?: string) => acts.current.patch(card.id, { checklists: card.checklists?.map((other) => (other.id === list.id ? { ...other, items } : other)) }, name, event)
  const drop = () => acts.current.patch(card.id, { checklists: card.checklists?.filter((other) => other.id !== list.id) }, "Delete checklist", `took ${list.title} off this card`)
  return (
    <section aria-label={list.title}>
      <SectionHead Icon={CheckBoxIcon} title={list.title}>
        {done > 0 && (
          <button type="button" onClick={() => setHide((on) => !on)} className={plainButton}>
            {hide ? `Show done (${done})` : "Hide done"}
          </button>
        )}
        {can.edit && (
          <button type="button" onClick={() => (sure || !list.items.length ? drop() : setSure(true))} onBlur={() => setSure(false)} className={sure ? dangerButton : plainButton}>
            {sure ? "Delete it?" : "Delete"}
          </button>
        )}
      </SectionHead>
      <div className="my-2 flex items-center gap-2">
        <span className="w-8 text-center text-[12px] leading-4 text-ink-2">{percent}%</span>
        <div role="progressbar" aria-label={`${list.title}, done`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-1.5 flex-1 overflow-hidden rounded-full bg-(--hover)">
          <div style={{ width: `${percent}%` }} className={cn("h-full rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none", percent === 100 ? "bg-ok" : "bg-brand")} />
        </div>
      </div>
      <ul>
        {list.items
          .filter((item) => !hide || !item.done)
          .map((item) => (
            <li key={item.id} data-own-escape={editing === item.id || undefined} className="group flex min-h-9 items-start gap-3 rounded-[8px] ps-2 transition-colors duration-100 hover:bg-fill max-md:min-h-11">
              <Checkbox
                checked={!!item.done}
                disabled={!can.edit}
                aria-label={item.text}
                onCheckedChange={(next) =>
                  change(
                    list.items.map((other) => (other.id === item.id ? { ...other, done: next === true } : other)),
                    next === true ? "Tick step" : "Untick step",
                    `marked “${item.text}” as ${next === true ? "done" : "not done"} on this card`
                  )
                }
                className={cn(box, "mt-2.5 max-md:mt-3.5")}
              />
              {editing === item.id ? (
                <div className="flex-1 py-0.5">
                  <TitleField value={item.text} label="Step" className="px-2 py-1.5" onSave={(next) => next !== item.text && change(list.items.map((other) => (other.id === item.id ? { ...other, text: next } : other)), "Change step")} onClose={() => setEditing(null)} />
                </div>
              ) : (
                <button type="button" disabled={!can.edit} onClick={() => setEditing(item.id)} className={cn("min-w-0 flex-1 cursor-pointer rounded-[4px] px-1 py-2 text-start wrap-anywhere focus-ring-inset max-md:py-3", item.done && "text-ink-2 line-through")}>
                  {item.text}
                </button>
              )}
              {can.edit && (
                <button type="button" aria-label={`Delete ${item.text}`} onClick={() => change(list.items.filter((other) => other.id !== item.id), "Delete step")} className={cn(iconButton, "my-0.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100")}>
                  <TrashIcon play="none" />
                </button>
              )}
            </li>
          ))}
      </ul>
      {can.edit && (
        <div className="mt-1 ps-10 max-md:ps-0">
          {adding ? (
            <form
              data-own-escape
              onSubmit={(event) => {
                event.preventDefault()
                if (text.trim()) change([...list.items, { id: newId("step"), text: text.trim() }], "Add step")
                setText("")
                input.current?.focus()
              }}
              onKeyDown={(event) => event.key === "Escape" && setAdding(false)}
              onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && !text.trim() && setAdding(false)}
            >
              <input ref={input} autoFocus aria-label="New step" placeholder="Add a step" value={text} onChange={(event) => setText(event.target.value)} className={cn(field, "h-9 max-md:h-11")} />
              <div className="mt-2 flex gap-2">
                <button type="submit" className={mainButton}>
                  Add
                </button>
                <button type="button" onClick={() => setAdding(false)} className={cn(plainButton, "bg-transparent")}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button type="button" onClick={() => setAdding(true)} className={plainButton}>
              Add a step
            </button>
          )}
        </div>
      )}
    </section>
  )
}

/** Comments, and between them what happened to the card. */
function Talk({ card, onNavigate }: { card: WallpaperCard; onNavigate?: (href: string) => void }) {
  const { acts, can, people, me, now } = useKit()
  const [events, setEvents] = React.useState(true)
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  const [editing, setEditing] = React.useState<{ id: string; text: string } | null>(null)
  const notes = (card.notes ?? NONE).filter((note: CardNote) => events || !note.event)
  const self = people.find((person) => person.id === me)
  const send = async () => {
    const words = text.trim()
    if (!words || !me) return
    setText("")
    setOpen(false)
    const ok = await acts.current.note(card.id, (list) => [{ id: newId("comment"), who: me, at: now || addHours(localDay(), 0), text: words }, ...list])
    /* The words are not lost when it could not be sent. */
    if (!ok) {
      setText((now) => (now.trim() ? `${words}\n\n${now}` : words))
      setOpen(true)
    }
  }
  const saveEdit = () => {
    if (editing?.text.trim()) void acts.current.note(card.id, (list) => list.map((note) => (note.id === editing.id ? { ...note, text: editing.text.trim(), edited: true } : note)))
    setEditing(null)
  }
  const area = cn(field, "block min-h-20 resize-none overflow-hidden py-2")
  return (
    <section aria-label="Comments and activity" className="flex w-[460px] shrink-0 animate-[wb-in_200ms_ease-out] flex-col overflow-y-auto overscroll-contain border-s border-line bg-(--side) px-4 pt-4 pb-6 [scrollbar-width:thin] max-lg:w-[340px] max-md:w-full max-md:overflow-visible max-md:border-s-0 max-md:border-t max-md:pb-10">
      <div className="flex min-h-8 items-center gap-3 ps-1.5">
        <MessageTextIcon play="none" className="size-4 text-ink-2" />
        <h3 className="flex-1 font-bold">Comments and activity</h3>
        <button type="button" aria-pressed={events} onClick={() => setEvents((on) => !on)} className={plainButton}>
          {events ? "Hide activity" : "Show activity"}
        </button>
      </div>
      {can.edit && me && (
        <div className="mt-3">
          {open ? (
            <div data-own-escape>
              <textarea
                ref={fit}
                autoFocus
                aria-label="Write a comment"
                placeholder="Write a comment"
                value={text}
                onChange={(event) => {
                  setText(event.target.value)
                  fit(event.currentTarget)
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setOpen(false)
                  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) void send()
                }}
                className={area}
              />
              <div className="mt-2 flex gap-2">
                <button type="button" disabled={!text.trim()} onClick={() => void send()} className={mainButton}>
                  Save
                </button>
                <button type="button" onClick={() => setOpen(false)} className={cn(plainButton, "bg-transparent")}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setOpen(true)} className="flex h-9 w-full cursor-pointer items-center rounded-[8px] bg-(--tile) px-3 text-start text-ink-2 shadow-(--elev-card) transition-colors duration-100 focus-ring hover:bg-fill max-md:h-11">
              {text || "Write a comment"}
            </button>
          )}
        </div>
      )}
      <ol className="mt-4 flex flex-col gap-4">
        {notes.map((note) => {
          const person = people.find((p) => p.id === note.who)
          const own = note.who === self?.id
          return (
            <li key={note.id} className="flex gap-1">
              {person ? <Face person={person} size={32} className="me-0.5" /> : <span className="w-8" />}
              <div className="min-w-0 flex-1 ps-0.5 wrap-anywhere">
                <strong className="font-bold">{person?.name ?? "Somebody"}</strong> {note.event ? note.text : null}
                <span className={cn("text-[12px] leading-4 text-ink-2", note.event ? "block" : "ms-1.5")}>
                  {sayAgo(note.at, now)}
                  {note.edited && " (edited)"}
                </span>
                {!note.event &&
                  (editing?.id === note.id ? (
                    <div data-own-escape className="mt-1.5">
                      <textarea ref={fit} autoFocus aria-label="Edit the comment" value={editing.text} onChange={(event) => setEditing({ id: note.id, text: event.target.value })} onKeyDown={(event) => (event.key === "Escape" ? setEditing(null) : event.key === "Enter" && (event.metaKey || event.ctrlKey) && saveEdit())} className={area} />
                      <div className="mt-2 flex gap-2">
                        <button type="button" onClick={saveEdit} className={mainButton}>
                          Save
                        </button>
                        <button type="button" onClick={() => setEditing(null)} className={cn(plainButton, "bg-transparent")}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Words text={note.text} onNavigate={onNavigate} className="mt-1 rounded-[8px] bg-(--tile) px-3 py-2 shadow-(--elev-card)" />
                      {own && can.edit && (
                        <div className="mt-1.5 flex gap-3">
                          <button type="button" onClick={() => setEditing({ id: note.id, text: note.text })} className={quietLink}>
                            Edit
                          </button>
                          <button type="button" onClick={() => void acts.current.note(card.id, (list) => list.filter((other) => other.id !== note.id))} className={quietLink}>
                            Delete
                          </button>
                        </div>
                      )}
                    </>
                  ))}
              </div>
            </li>
          )
        })}
        {!notes.length && <li className="text-ink-2">Nobody has said anything yet.</li>}
      </ol>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Quick edit: the card stays where it is and the rest goes dark       */
/* ------------------------------------------------------------------ */

function QuickEdit({ card, box: from, onClose, onReturn, children }: { card: WallpaperCard; box: { x: number; y: number; width: number }; onClose: () => void; onReturn: () => void; children?: React.ReactNode }) {
  const { acts, can, labels, people } = useKit()
  const [title, setTitle] = React.useState(card.title)
  const mine = labels.filter((label) => card.labelIds?.includes(label.id))
  const on = people.filter((person) => card.memberIds?.includes(person.id))
  const save = () => {
    if (title.trim() && title.trim() !== card.title) acts.current.patch(card.id, { title: title.trim() }, "Rename card")
    onClose()
  }
  const pop = (kind: PopKind) => (event: React.MouseEvent<HTMLElement>) => acts.current.pop(kind, card.id, event.currentTarget, "quick")
  const items = [
    { name: "Open card", Icon: CreditCardIcon, run: () => acts.current.open(card.id), show: true },
    { name: "Edit labels", Icon: TagIcon, run: pop("labels"), show: true },
    { name: "Change members", Icon: UserIcon, run: pop("members"), show: true },
    { name: "Change cover", Icon: ImageIcon, run: pop("cover"), show: true },
    { name: "Edit dates", Icon: ClockIcon, run: pop("dates"), show: true },
    { name: "Move", Icon: ArrowRightIcon, run: pop("move"), show: can.move },
    { name: "Copy card", Icon: CopyIcon, run: () => (acts.current.copy(card.id), onClose()), show: can.create },
    { name: "Archive", Icon: ArchiveIcon, run: () => acts.current.archive(card.id), show: true },
  ].filter((item) => item.show)
  const wide = typeof window === "undefined" ? 1512 : window.innerWidth
  const tall = typeof window === "undefined" ? 945 : window.innerHeight
  const flip = from.x + from.width + 190 > wide
  const phone = wide < 768
  const y = Math.max(12, Math.min(from.y, tall - items.length * 36 - 16))
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          const input = (event.currentTarget as HTMLElement).querySelector("textarea")
          input?.focus()
          input?.select()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onReturn()
        }}
        onPointerDown={(event) => event.target === event.currentTarget && onClose()}
        className={cn(look, overAll)}
      >
        <DialogTitle className="sr-only">Quick edit: {card.title}</DialogTitle>
        {/* On a phone the actions are under the card. The space above gives way first, so all of it ends above the bar, and then it scrolls. */}
        <div style={{ left: Math.max(12, Math.min(from.x, wide - from.width - 12)), top: phone ? 12 : y, width: from.width }} className="pointer-events-none absolute text-ink max-md:bottom-20 max-md:flex max-md:flex-col">
          {phone && <span aria-hidden style={{ flexBasis: Math.max(0, from.y - 12) }} className="min-h-0 shrink-[9999]" />}
          <div className="pointer-events-auto relative max-md:min-h-0 max-md:overflow-y-auto">
            <div className={cn("overflow-hidden rounded-[8px] bg-(--tile) shadow-(--elev-pop)", card.cover?.color && PAINT[card.cover.color].set)}>
              {card.cover && <div aria-hidden style={card.cover.background ? { background: card.cover.background } : undefined} className={cn(card.cover.background ? "h-[100px]" : "h-8 bg-(--paint)")} />}
              <div className="flex flex-col gap-1 px-3 pt-2 pb-2">
                {mine.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {mine.map((label) => (
                      <LabelChip key={label.id} label={label} className="h-4 px-2 text-[12px] leading-4" />
                    ))}
                  </div>
                )}
                <textarea
                  ref={fit}
                  aria-label="Title of the card"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value.replace(/\n/g, " "))
                    fit(event.currentTarget)
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" || event.nativeEvent.isComposing) return
                    event.preventDefault()
                    save()
                  }}
                  className="block min-h-14 w-full resize-none overflow-hidden bg-transparent text-[14px] leading-5 text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 selection:bg-brand/25 selection:text-ink max-md:text-[16px]"
                />
                {on.length > 0 && (
                  <div className="flex justify-end gap-0.5">
                    {on.map((person) => (
                      <Face key={person.id} person={person} />
                    ))}
                  </div>
                )}
              </div>
            </div>
            <button type="button" onClick={save} className={cn(mainButton, "mt-2")}>
              Save
            </button>
            <div className={cn("absolute top-0 flex flex-col items-start gap-1 max-md:static max-md:mt-2", flip ? "end-[calc(100%+8px)] items-end" : "start-[calc(100%+8px)]")}>
              {items.map(({ name, Icon, run }, n) => (
                <button
                  key={name}
                  type="button"
                  onClick={run}
                  style={{ animationDelay: `${n * 15}ms` }}
                  className="flex h-8 animate-[wb-pane_160ms_ease-out_both] cursor-pointer items-center gap-2 rounded-[4px] bg-surface px-3 font-medium whitespace-nowrap text-ink transition-colors duration-100 focus-ring hover:bg-(--tray) motion-reduce:animate-none max-md:h-10 [&_svg]:size-4"
                >
                  <Icon play="none" />
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
        {children}
      </DialogContent>
    </Dialog>
  )
}

/* ------------------------------------------------------------------ */
/* The table                                                           */
/* ------------------------------------------------------------------ */

function TableView({ cards, groups, filtered, onClear }: { cards: WallpaperCard[]; groups: Map<string, WallpaperCard[]>; filtered: boolean; onClear: () => void }) {
  const { acts, can, lists } = useKit()
  const [sort, setSort] = React.useState<"" | "soonest" | "latest">("")
  const [adding, setAdding] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [to, setTo] = React.useState(lists[0]?.id ?? "")
  const rows = lists.flatMap((list) => (groups.get(list.id) ?? NONE).map((card) => ({ card, list: list.title })))
  if (sort) rows.sort((a, b) => (!a.card.due || !b.card.due ? (a.card.due ? -1 : b.card.due ? 1 : 0) : (a.card.due < b.card.due ? -1 : 1) * (sort === "soonest" ? 1 : -1)))
  const next = { "": "soonest", soonest: "latest", latest: "" } as const
  const head = "sticky top-0 z-10 bg-(--sheet) px-3 text-start text-[12px] font-semibold text-ink-2 shadow-[inset_0_-1px_0_var(--line)]"
  return (
    <div className="mx-3 mt-3 mb-[73px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-[8px] bg-(--sheet) text-ink [--sheet:var(--surface)] dark:[--sheet:var(--page)] max-md:mb-20">
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 [scrollbar-width:thin]">
        <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-0">
          <caption className="sr-only">Every card on the board</caption>
          <colgroup>
            <col className="w-[31%]" />
            <col className="w-[17%]" />
            <col className="w-[17%]" />
            <col className="w-[17%]" />
            <col />
          </colgroup>
          <thead>
            <tr className="h-[33px]">
              {["Card", "List", "Labels", "Members"].map((name) => (
                <th key={name} scope="col" className={head}>
                  {name}
                </th>
              ))}
              <th scope="col" aria-sort={sort ? (sort === "soonest" ? "ascending" : "descending") : "none"} className={head}>
                <button type="button" onClick={() => setSort(next[sort])} className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-[4px] focus-ring-inset hover:text-ink">
                  Due date
                  <ChevronDownIcon play="none" className={cn("size-4 transition-transform duration-150", sort === "latest" && "rotate-180", !sort && "opacity-60")} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ card, list }) => (
              <TableRow key={card.id} card={card} list={list} />
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <p className="text-ink-2">{filtered && cards.length ? "No card matches the filter." : "No cards yet."}</p>
            {filtered && (
              <button type="button" onClick={onClear} className={plainButton}>
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
      {can.create && lists.length > 0 && (
        <div className="shrink-0 p-4">
          {adding ? (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                acts.current.create(to, title, null)
                setTitle("")
              }}
              onKeyDown={(event) => event.key === "Escape" && setAdding(false)}
              className="flex flex-wrap items-end gap-2"
            >
              <label className={cn(caption, "min-w-[180px] flex-1 md:max-w-[420px]")}>
                Title
                <input autoFocus value={title} placeholder="Enter a title" onChange={(event) => setTitle(event.target.value)} className={cn(field, "mt-1 h-9 font-normal max-md:h-11")} />
              </label>
              <div className="w-[180px]">
                <Choice label="List" value={to} onValue={setTo} options={lists.map((l) => ({ value: l.id, name: l.title }))} />
              </div>
              <button type="submit" disabled={!title.trim()} className={cn(mainButton, "h-9 max-md:h-11")}>
                Add card
              </button>
              <button type="button" aria-label="Cancel" onClick={() => setAdding(false)} className={cn(iconButton, "size-9")}>
                <XIcon play="none" />
              </button>
            </form>
          ) : (
            <button type="button" onClick={() => setAdding(true)} className={cn(lineButton, "bg-(--tile) shadow-(--elev-card) inset-ring-0")}>
              <PlusIcon play="none" /> Add
            </button>
          )}
        </div>
      )}
    </div>
  )
}

const TableRow = React.memo(function TableRow({ card, list }: { card: WallpaperCard; list: string }) {
  const { acts, can, labels, people, now } = useKit()
  const due = dueState(card, now)
  const mine = labels.filter((label) => card.labelIds?.includes(label.id))
  const on = people.filter((person) => card.memberIds?.includes(person.id))
  const pop = (kind: PopKind) => (event: React.MouseEvent<HTMLElement>) => acts.current.pop(kind, card.id, event.currentTarget, "board")
  const cell = "h-10 p-0 shadow-[inset_0_-1px_0_var(--line-soft)]"
  const inner = "flex h-10 w-full min-w-0 cursor-pointer items-center gap-1 px-3 text-start focus-ring-inset disabled:cursor-default"
  const none = <span className="text-ink-3">-</span>
  return (
    <tr data-id={card.id} className="group h-[41px] hover:bg-fill">
      <td className={cell}>
        <div className="flex items-center">
          <button type="button" role="checkbox" aria-checked={!!card.done} aria-label={`Done: ${card.title}`} disabled={!can.edit} onClick={() => acts.current.patch(card.id, { done: !card.done }, "Mark as done")} className={cn("relative ms-3 shrink-0 cursor-pointer rounded-full text-ink-3 focus-ring after:absolute after:-inset-2 hover:text-ok", !card.done && "opacity-60 group-hover:opacity-100")}>
            <DoneRing done={card.done} />
          </button>
          <button type="button" data-open onClick={() => acts.current.open(card.id)} className={cn(inner, "ps-2", card.done && "text-ink-3")}>
            <span className="truncate">{card.title}</span>
          </button>
        </div>
      </td>
      <td className={cell}>
        <button type="button" aria-label={`List: ${list}. Move ${card.title}`} disabled={!can.move} onClick={pop("move")} className={inner}>
          <span className="truncate">{list}</span>
        </button>
      </td>
      <td className={cell}>
        <button type="button" aria-label={`Labels: ${mine.map((l) => l.name || PAINT[l.color].name).join(", ") || "none"}. Change them for ${card.title}`} disabled={!can.edit} onClick={pop("labels")} className={cn(inner, "overflow-hidden")}>
          {mine.length ? mine.map((label) => <LabelChip key={label.id} label={label} className="h-5 max-w-[110px] shrink-0 px-2 text-[12px] leading-5" />) : none}
        </button>
      </td>
      <td className={cell}>
        <button type="button" aria-label={`Members: ${on.map((p) => p.name).join(", ") || "none"}. Change them for ${card.title}`} disabled={!can.edit} onClick={pop("members")} className={inner}>
          {on.length ? on.map((person) => <Face key={person.id} person={person} />) : none}
        </button>
      </td>
      <td className={cell}>
        <button type="button" aria-label={`Due: ${card.due ? sayDay(card.due, now) : "no date"}. Change it for ${card.title}`} disabled={!can.edit} onClick={pop("dates")} className={inner}>
          {card.due ? (
            <span
              className={cn(
                "flex h-6 items-center gap-1 rounded-[3px] px-1.5 text-[12px] text-ink-2 [&_svg]:size-3.5",
                due === "done" && "bg-(--ok-soft) text-ok-ink",
                due === "soon" && "bg-(--soon-soft) text-(--soon-ink)",
                due === "late" && "bg-danger-fill text-(--late-ink)"
              )}
            >
              <ClockIcon play="none" />
              {sayDay(card.due, now)}
            </span>
          ) : (
            none
          )}
        </button>
      </td>
    </tr>
  )
})

/* ------------------------------------------------------------------ */
/* Beside the board: the inbox and the planner                         */
/* ------------------------------------------------------------------ */

const pane = "flex min-h-0 w-full shrink-0 animate-[wb-pane_200ms_cubic-bezier(0.22,1,0.36,1)] flex-col overflow-hidden motion-reduce:animate-none max-md:pb-20 md:rounded-[12px]"

function InboxPane({ cards, drag, hole, roving, compose, className }: { cards: WallpaperCard[]; drag: Drag | null; hole: Hole | null; roving: string | null; compose: Compose | null; className?: string }) {
  const { acts, can } = useKit()
  const [open, setOpen] = React.useState(false)
  return (
    <section aria-label="Inbox" data-list data-alone data-id={INBOX} className={cn(pane, "bg-(--pick) shadow-(--elev-card) md:w-[324px]", className)}>
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        <InboxIcon play="none" className="size-4 text-ink-2" />
        <h2 className="font-semibold">Inbox</h2>
      </div>
      {can.create && (
        <div className="shrink-0 px-2 pb-2">
          {open ? (
            <Composer placeholder="Something to remember" onAdd={(title) => acts.current.create(INBOX, title, cards[0]?.id ?? null)} onClose={() => setOpen(false)} />
          ) : (
            <button type="button" onClick={() => setOpen(true)} className="h-9 w-full cursor-pointer rounded-[8px] bg-(--tile) px-3 text-start text-ink-2 shadow-(--elev-card) focus-ring hover:outline-2 hover:outline-(--focus) max-md:h-11">
              Add a card
            </button>
          )}
        </div>
      )}
      <CardRows listId={INBOX} label="the inbox" cards={cards} dragged={drag?.kind === "card" ? drag.id : null} hole={drag?.kind === "card" && hole?.list === INBOX ? hole.before : undefined} holeSize={drag?.height ?? 0} roving={roving} compose={compose} />
      {!cards.length && !drag && <p className="mx-auto max-w-[220px] flex-1 px-4 pt-8 text-center text-ink-2">Catch a thought here. Drag it to a list when it has a place.</p>}
    </section>
  )
}

function PlannerPane({ events, cards, slot, className }: { events: PlannerEvent[]; cards: WallpaperCard[]; slot: string | null; className?: string }) {
  const { acts, can, now } = useKit()
  const today = now.slice(0, 10)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [form, setForm] = React.useState<string | null>(null)
  const scroller = React.useRef<HTMLDivElement>(null)
  const day = picked ?? today
  React.useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = HOUR * 8 - 12
  }, [today])
  if (!day) return <section aria-label="My day" className={cn(pane, "bg-page md:w-[402px]", className)} />
  const first = addDays(day, -weekday(day))
  const days = Array.from({ length: 7 }, (_, n) => addDays(first, n))
  const planned = cards.filter((card) => card.plan && !card.archived)
  const spot = (start: string, minutes: number) => ({ top: (minutesOf(start) / 60) * HOUR + 1, height: Math.max(18, (minutes / 60) * HOUR - 2) })
  const columns = "grid grid-cols-[52px_repeat(7,minmax(0,1fr))]"
  return (
    <section aria-label="My day" className={cn(pane, "bg-page shadow-(--elev-card) md:w-[402px]", className)}>
      <div className="flex h-14 shrink-0 items-center gap-1 ps-4 pe-2">
        <h2 className="flex min-w-0 flex-1 items-center gap-2 truncate font-semibold">
          <CalendarIcon play="none" className="size-4 shrink-0 text-ink-2" />
          {MONTHS[Number(days[3].slice(5, 7)) - 1]} {days[3].slice(0, 4)}
        </h2>
        <button type="button" aria-label="The week before" onClick={() => setPicked(addDays(day, -7))} className={iconButton}>
          <ChevronLeftIcon play="none" />
        </button>
        <button type="button" onClick={() => setPicked(null)} className={plainButton}>
          Today
        </button>
        <button type="button" aria-label="The week after" onClick={() => setPicked(addDays(day, 7))} className={iconButton}>
          <ChevronRightIcon play="none" />
        </button>
        {can.edit && (
          <Popover open={form === "new"} onOpenChange={(open) => setForm(open ? "new" : null)}>
            <Tip label="Set time aside">
              <PopoverTrigger asChild>
                <button type="button" aria-label="Set time aside for a card" className={iconButton}>
                  <PlusIcon play="none" />
                </button>
              </PopoverTrigger>
            </Tip>
            <Pop>
              <PlanForm cards={cards.filter((card) => !card.archived && !card.done && !card.plan)} day={day < today ? today : day} onClose={() => setForm(null)} />
            </Pop>
          </Popover>
        )}
      </div>
      <div className={cn(columns, "shrink-0 pe-2 text-center")}>
        <span />
        {days.map((d) => (
          <div key={d} className={cn("text-[12px] leading-4 text-ink-2", d === today && "font-semibold text-(--now)")}>
            {WEEKDAYS[weekday(d)]}
            <span className={cn("mx-auto mt-1 grid size-[38px] place-items-center rounded-full text-[16px] font-semibold text-ink", d === today && "bg-(--now) text-(--now-ink)")}>{Number(d.slice(8))}</span>
          </div>
        ))}
      </div>
      <div className={cn(columns, "min-h-7 shrink-0 border-b border-line pe-2 pt-1")}>
        <span className="pe-2 text-end text-[11px] leading-5 text-ink-2">All day</span>
        {days.map((d) => (
          <div key={d} className="flex min-w-0 flex-col gap-0.5 border-s border-line-soft px-px pb-1">
            {events
              .filter((event) => event.start.length === 10 && event.start <= d && event.end >= d)
              .map((event) => (
                <Tip key={event.id} label={event.title}>
                  <span tabIndex={0} className="block truncate rounded-[3px] bg-(--pick) px-1 text-[11px] leading-5 text-ink focus-ring">
                    {event.title}
                  </span>
                </Tip>
              ))}
          </div>
        ))}
      </div>
      <div ref={scroller} data-hours className="min-h-0 flex-1 overflow-y-auto overscroll-contain pe-2 [scrollbar-width:none]">
        <div className={cn(columns, "relative")} style={{ height: HOUR * 24 }}>
          <div aria-hidden className="relative">
            {Array.from({ length: 23 }, (_, n) => n + 1).map((hour) => (
              <span key={hour} style={{ top: hour * HOUR - 8 }} className="absolute end-2 text-[11px] leading-4 text-ink-2">
                {sayHour(hour)}
              </span>
            ))}
          </div>
          {days.map((d) => (
            <div key={d} data-day={d} className="relative border-s border-line-soft bg-[linear-gradient(var(--line-soft)_1px,transparent_1px)]" style={{ backgroundSize: `100% ${HOUR}px` }}>
              {events
                .filter((event) => event.start.length > 10 && event.start.slice(0, 10) === d)
                .map((event) => (
                  <Tip key={event.id} label={`${event.title}, ${sayTime(event.start)} to ${sayTime(event.end)}`}>
                    <span tabIndex={0} style={spot(event.start, (count(event.end) - count(event.start)) / 6e4)} className="absolute inset-x-px overflow-hidden rounded-[4px] bg-(--pick) p-1 text-[11px] leading-[14px] text-ink inset-ring inset-ring-brand/40 wrap-anywhere focus-ring">
                      {event.title}
                    </span>
                  </Tip>
                ))}
              {planned
                .filter((card) => card.plan?.start.slice(0, 10) === d)
                .map(
                  (card) =>
                    card.plan && (
                      <Popover key={card.id} open={form === card.id} onOpenChange={(open) => (open && !can.edit ? acts.current.open(card.id) : setForm(open ? card.id : null))}>
                        <PopoverTrigger asChild>
                          <button type="button" aria-label={`${card.title}, ${sayTime(card.plan.start)}, ${card.plan.minutes} minutes`} style={spot(card.plan.start, card.plan.minutes)} className={cn("absolute inset-x-px flex cursor-pointer flex-col overflow-hidden rounded-[4px] bg-brand p-1 text-start text-[11px] leading-[14px] font-medium text-brand-ink wrap-anywhere focus-ring hover:bg-(--press)", card.done && "opacity-70 line-through")}>
                            {card.title}
                          </button>
                        </PopoverTrigger>
                        <Pop side="right">
                          <PlanForm card={card} cards={NONE} day={d} onClose={() => setForm(null)} />
                        </Pop>
                      </Popover>
                    )
                )}
              {slot?.slice(0, 10) === d && <span data-hole aria-hidden style={spot(slot, 60)} className="absolute inset-x-px rounded-[4px] bg-(--pick) p-1 text-[11px] leading-[14px] text-brand outline-2 -outline-offset-2 outline-(--focus)">{sayTime(slot)}</span>}
              {d === today && (
                <span aria-hidden style={{ top: (minutesOf(now) / 60) * HOUR }} className="pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-(--now) before:absolute before:-start-1 before:-top-[3px] before:size-2 before:rounded-full before:bg-(--now)" />
              )}
            </div>
          ))}
        </div>
      </div>
      {can.edit && <p className="sr-only">Drag a card here to set time aside for it, or use the plus.</p>}
    </section>
  )
}

/** The time a card gets in the planner: for a card that has it, or for one you pick. */
function PlanForm({ card, cards, day, onClose }: { card?: WallpaperCard; cards: WallpaperCard[]; day: string; onClose: () => void }) {
  const { acts } = useKit()
  const [id, setId] = React.useState(card?.id ?? cards[0]?.id ?? "")
  const [date, setDate] = React.useState(card?.plan?.start.slice(0, 10) ?? day)
  const [time, setTime] = React.useState(card?.plan?.start.slice(11, 16) ?? "09:00")
  const [minutes, setMinutes] = React.useState(`${card?.plan?.minutes ?? 60}`)
  const lengths = [...new Set([30, 60, 90, 120, 180, 240, Number(minutes)])].sort((a, b) => a - b)
  return (
    <>
      <PopHead title={card ? "Time set aside" : "Set time aside"} onClose={onClose} />
      {!card && !cards.length ? (
        <p className="px-4 pb-6 text-center text-ink-2">Every open card has its time.</p>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (date && time) acts.current.patch(id, { plan: { start: `${date}T${time}`, minutes: Number(minutes) } }, "Set time aside")
            onClose()
          }}
          className={cn(popBody, "flex flex-col gap-3")}
        >
          {card ? <p className="font-semibold wrap-anywhere">{card.title}</p> : <Choice label="Card" value={id} onValue={setId} options={cards.map((c) => ({ value: c.id, name: c.title }))} />}
          <div className="flex gap-2">
            <label className={cn(caption, "flex-1")}>
              Day
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={cn(field, "mt-1 h-9 px-2 font-normal max-md:h-11")} />
            </label>
            <label className={cn(caption, "w-[112px]")}>
              From
              <input type="time" step={900} value={time} onChange={(event) => setTime(event.target.value)} className={cn(field, "mt-1 h-9 px-2 font-normal max-md:h-11")} />
            </label>
          </div>
          <Choice label="How long" value={minutes} onValue={setMinutes} options={lengths.map((n) => ({ value: `${n}`, name: n < 60 ? `${n} minutes` : n === 60 ? "1 hour" : `${n / 60} hours` }))} />
          <button type="submit" className={mainButton}>
            Save
          </button>
          {card && (
            <div className="flex gap-2">
              <button type="button" onClick={() => (onClose(), acts.current.open(card.id))} className={cn(plainButton, "flex-1")}>
                Open card
              </button>
              <button type="button" onClick={() => (onClose(), acts.current.patch(card.id, { plan: undefined }, "Free the time"))} className={cn(plainButton, "flex-1")}>
                Remove
              </button>
            </div>
          )}
        </form>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Windows                                                             */
/* ------------------------------------------------------------------ */

function BoardsWindow({ open, onOpenChange, boards, current, wallpapers, onBoardOpen }: { open: boolean; onOpenChange: (open: boolean) => void; boards: WallpaperBoard[]; current?: string; wallpapers: Wallpaper[]; onBoardOpen?: (id: string) => void }) {
  const [words, setWords] = React.useState("")
  const [team, setTeam] = React.useState<string | null>(null)
  const [rows, setRows] = React.useState(false)
  const teams = [...new Set(boards.map((board) => board.team ?? "Your boards"))]
  const found = boards.filter((board) => board.title.toLowerCase().includes(words.trim().toLowerCase()) && (!team || (board.team ?? "Your boards") === team))
  const parts = [
    { name: "Starred", Icon: StarIcon, list: found.filter((board) => board.starred) },
    { name: "Recent", Icon: ClockIcon, list: found.filter((board) => board.recent) },
    ...teams.map((name) => ({ name, Icon: UsersIcon, list: found.filter((board) => (board.team ?? "Your boards") === name) })),
  ].filter((part) => part.list.length)
  const go = (id: string) => {
    onOpenChange(false)
    if (id !== current) onBoardOpen?.(id)
  }
  const chip = "h-7 cursor-pointer rounded-[4px] bg-fill px-2.5 font-medium text-ink-2 transition-colors duration-100 focus-ring hover:bg-(--hover) aria-pressed:bg-(--pick) aria-pressed:text-brand aria-pressed:inset-ring aria-pressed:inset-ring-brand max-md:h-10"
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Win showCloseButton={false} aria-describedby={undefined} className="h-[681px] overflow-hidden p-0 sm:max-w-[610px] md:mb-12">
        <DialogTitle className="sr-only">Go to a board</DialogTitle>
        <div className="flex shrink-0 items-center gap-1 px-6 pt-6 max-md:px-4 max-md:pt-4">
          <div className="relative flex-1">
            <SearchIcon play="none" className="pointer-events-none absolute start-2.5 top-2.5 size-4 text-ink-2 max-md:top-3.5" />
            <input aria-label="Search your boards" placeholder="Search your boards" value={words} onChange={(event) => setWords(event.target.value)} onKeyDown={(event) => event.key === "Enter" && found[0] && go(found[0].id)} className={cn(field, "h-9 ps-8 max-md:h-11")} />
          </div>
          <Tip label={rows ? "Show pictures" : "Show a list"}>
            <button type="button" aria-label="Show a list" aria-pressed={rows} onClick={() => setRows((on) => !on)} className={cn(iconButton, "ms-1 size-9")}>
              {rows ? <GridIcon play="none" /> : <ListIcon play="none" />}
            </button>
          </Tip>
          <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className={cn(iconButton, "size-9")}>
            <XIcon play="none" />
          </button>
        </div>
        {teams.length > 1 && (
          <div role="group" aria-label="Team" className="flex shrink-0 flex-wrap gap-2 px-6 pt-4 max-md:px-4">
            <button type="button" aria-pressed={!team} onClick={() => setTeam(null)} className={chip}>
              All
            </button>
            {teams.map((name) => (
              <button key={name} type="button" aria-pressed={team === name} onClick={() => setTeam(name)} className={chip}>
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-[30px] pt-2 pb-6 max-md:px-4">
          {parts.map(({ name, Icon, list }) => (
            <section key={name} aria-label={name}>
              <h3 className="flex h-12 items-center gap-2 font-semibold text-ink-2">
                <Icon play="none" className="size-4" />
                {name}
              </h3>
              <ul className={rows ? "flex flex-col" : "grid grid-cols-4 gap-x-2 gap-y-3 max-md:grid-cols-2"}>
                {list.map((board) => {
                  const art = { background: (wallpapers.find((w) => w.id === board.wallpaper) ?? wallpapers[0])?.background }
                  return (
                    <li key={board.id}>
                      <button
                        type="button"
                        disabled={!onBoardOpen && board.id !== current}
                        aria-current={board.id === current || undefined}
                        onClick={() => go(board.id)}
                        className={cn("w-full cursor-pointer overflow-hidden rounded-[8px] text-start transition-[box-shadow,background-color] duration-100 focus-ring disabled:cursor-default", rows ? "flex h-11 items-center gap-3 px-2 hover:bg-fill" : "group bg-(--tile) shadow-(--elev-card) hover:shadow-(--elev-pop)")}
                      >
                        <span aria-hidden style={art} className={cn("block shrink-0 transition-[filter] duration-100", rows ? "h-6 w-9 rounded-[4px]" : "h-[72px] group-hover:brightness-92")} />
                        <span className={cn("min-w-0", rows ? "flex-1 truncate" : "line-clamp-2 min-h-14 px-2 py-2")}>{board.title}</span>
                        {rows && board.id === current && <span className="text-[12px] text-ink-2">Open now</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
          {!parts.length && <p className="py-16 text-center text-ink-2">{boards.length ? "No board is called that." : "No boards yet."}</p>}
        </div>
      </Win>
    </Dialog>
  )
}

const KEYS: { name: string; rows: [string, string][] }[] = [
  {
    name: "A card",
    rows: [
      ["Up, down, left, right", "Go to another card"],
      ["Shift + an arrow", "Move the card there"],
      [", and .", "Move it to the list before or after"],
      ["Enter", "Open the card"],
      ["N", "Add a card below it"],
      ["E", "Quick edit"],
      ["L", "Labels"],
      ["M or A", "Members"],
      ["D", "Dates"],
      ["Space", "Join or leave"],
      ["C", "Archive"],
    ],
  },
  {
    name: "The board",
    rows: [
      ["F", "Filter"],
      ["Q", "Only my cards"],
      ["X", "Clear all filters"],
      [";", "Names on the labels"],
      ["/", "Search"],
      ["B", "Go to a board"],
      ["W", "Menu of the board"],
      ["Z", "Undo"],
      ["Shift + Z", "Do it again"],
      ["Shift + left or right on a list", "Move the list"],
      ["Esc while dragging", "Put it back"],
    ],
  },
]

function KeysWindow({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Win className="sm:max-w-[760px]">
        <DialogTitle className="text-[20px] leading-6 font-semibold">Keyboard shortcuts</DialogTitle>
        <DialogDescription className="mt-1 text-[14px] leading-5">They work on the card under the pointer, or the one that has the focus.</DialogDescription>
        <div className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {KEYS.map(({ name, rows }) => (
            <section key={name}>
              <h3 className={cn(caption, "mb-1")}>{name}</h3>
              <dl>
                {rows.map(([keys, text]) => (
                  <div key={keys} className="flex min-h-8 items-center justify-between gap-4 border-b border-line-soft py-1">
                    <dt className="order-2 shrink-0 rounded-[4px] bg-fill px-1.5 py-0.5 text-[12px] leading-4 font-medium">{keys}</dt>
                    <dd className="text-ink">{text}</dd>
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

/* ------------------------------------------------------------------ */
/* Nothing here, not yet, not today                                    */
/* ------------------------------------------------------------------ */

function EmptyNote({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="grid flex-1 place-items-center p-6 pb-24">
      <div className="flex w-full max-w-[360px] flex-col items-center gap-2 rounded-[12px] bg-surface px-6 py-8 text-center text-ink shadow-(--elev-pop)">
        {children}
        <h2 className="order-first text-[16px] font-semibold">{title}</h2>
        <p className="order-first text-ink-2">{text}</p>
      </div>
    </div>
  )
}

function Problem({ text, onRetry }: { text: string; onRetry?: () => void }) {
  return (
    <>
      <h1 id="wallpaper-board-title" className="sr-only">
        Board
      </h1>
      <EmptyNote title="The board did not open" text={text}>
        <TriangleAlertIcon play="none" className="order-first mb-1 size-6 text-danger" />
        {onRetry && (
          <button type="button" onClick={onRetry} className={cn(mainButton, "mt-3")}>
            Try again
          </button>
        )}
      </EmptyNote>
    </>
  )
}

function NoBoard({ onBoards, onCreate }: { onBoards: () => void; onCreate?: () => void }) {
  return (
    <>
      <h1 id="wallpaper-board-title" className="sr-only">
        No board
      </h1>
      <EmptyNote title="No board is open" text={onCreate ? "Pick one of your boards, or start a new one." : "Pick one of your boards."}>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={onBoards} className={plainButton}>
            Your boards
          </button>
          {onCreate && (
            <button type="button" onClick={onCreate} className={mainButton}>
              Create a board
            </button>
          )}
        </div>
      </EmptyNote>
    </>
  )
}

function LoadingLists() {
  const bone = "rounded-[4px] bg-(--hover)"
  return (
    <div role="status" aria-label="Opening the board" className="flex min-h-0 flex-1 items-start gap-3 overflow-hidden px-3 pt-3">
      {[
        [56, 92, 36, 76],
        [92, 56, 56],
        [180, 56, 92, 36],
        [56, 92],
        [36, 56, 92],
      ].map((cards, n) => (
        <div key={n} aria-hidden className="w-[272px] shrink-0 rounded-[12px] bg-(--tray) p-2 shadow-(--elev-card)">
          <div className={cn(bone, "mx-3 mt-2 mb-4 h-4 w-24 animate-[wb-pulse_1.6s_ease-in-out_infinite] motion-reduce:animate-none")} />
          <div className="flex flex-col gap-2">
            {cards.map((height, i) => (
              <div key={i} style={{ height }} className="flex flex-col gap-2 rounded-[8px] bg-(--tile) p-3 shadow-(--elev-card)">
                <div style={{ animationDelay: `${(n + i) * 90}ms`, width: `${88 - ((n + i) % 3) * 18}%` }} className={cn(bone, "h-3 shrink-0 animate-[wb-pulse_1.6s_ease-in-out_infinite] motion-reduce:animate-none")} />
                {height > 60 && <div style={{ animationDelay: `${(n + i) * 90}ms` }} className={cn(bone, "h-3 w-1/2 shrink-0 animate-[wb-pulse_1.6s_ease-in-out_infinite] motion-reduce:animate-none")} />}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Dragging                                                            */
/* ------------------------------------------------------------------ */

/** Where the thing in the hand would land. `slot` is a time in the planner. */
type Over = { list: string; before: string | null } | { slot: string }
type Drag = { kind: "card" | "list"; id: string; width: number; height: number; over: Over }
type DragHooks = { cards: boolean; lists: boolean; set: (drag: Drag | null) => void; drop: (drag: Drag) => void }

const GAP = { card: 8, list: 12 }
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const sameOver = (a: Over, b: Over) => ("slot" in a ? "slot" in b && a.slot === b.slot : !("slot" in b) && a.list === b.list && a.before === b.before)

/*
 * One engine for cards and lists. The thing itself stays in the page, hidden,
 * and a copy of it follows the pointer, tilted. React only hears about it when
 * the hole moves, so a long board stays quick. A mouse lifts after 5px, a
 * finger after a quarter of a second, so a swipe still scrolls. Escape puts it
 * back.
 */
function useDrag(root: React.RefObject<HTMLElement | null>, hooks: React.RefObject<DragHooks>) {
  React.useEffect(() => {
    const host = root.current
    if (!host) return
    let end: (() => void) | undefined
    let land: (() => void) | undefined

    function lift(source: HTMLElement, kind: Drag["kind"], down: PointerEvent) {
      const view = host as HTMLElement
      const id = source.dataset.id ?? ""
      const touch = down.pointerType !== "mouse"
      const start = { x: down.clientX, y: down.clientY }
      const at = { ...start }
      let ghost: HTMLElement | undefined
      let drag: Drag | undefined
      let from: Over
      let frame = 0
      const hold = touch ? window.setTimeout(begin, 250) : 0

      /* What it is measured against, read once at the start. */
      const lanes = view.querySelector<HTMLElement>("[data-lanes]")
      const lanesBox = lanes?.getBoundingClientRect()
      const lanesFrom = lanes?.scrollLeft ?? 0
      type Row = { id: string; size: number }
      type Column = { id: string; folded: boolean; free: boolean; left: number; right: number; top: number; bottom: number; scroller: HTMLElement | null; pad: number; rows: () => Row[] }
      let columns: Column[] = []
      let listRows: Row[] = []

      function measure() {
        const all = [...view.querySelectorAll<HTMLElement>("[data-list]")]
        columns = all.map((el) => {
          const box = el.getBoundingClientRect()
          const scroller = el.querySelector<HTMLElement>("[data-cards]")
          const inner = scroller?.getBoundingClientRect() ?? box
          let rows: Row[] | undefined
          return {
            id: el.dataset.id ?? "",
            folded: el.hasAttribute("data-folded"),
            free: el.hasAttribute("data-alone"),
            left: box.left,
            right: box.right,
            top: inner.top,
            bottom: inner.bottom,
            scroller,
            pad: scroller ? parseFloat(getComputedStyle(scroller).paddingTop) : 0,
            rows: () => (rows ??= [...(scroller?.querySelectorAll<HTMLElement>("[data-card]") ?? [])].filter((row) => row !== source).map((row) => ({ id: row.dataset.id ?? "", size: row.offsetHeight }))),
          }
        })
        listRows = all.filter((el) => el !== source && !el.hasAttribute("data-alone")).map((el) => ({ id: el.dataset.id ?? "", size: el.offsetWidth }))
      }

      const slid = () => (lanes?.scrollLeft ?? 0) - lanesFrom

      /* The row the pointer is in the first half of, with the hole counted where it is now. */
      function rowAt(rows: Row[], along: number, hole: string | null | undefined, size: number, gap: number) {
        let pos = 0
        for (const row of rows) {
          if (hole === row.id) pos += size + gap
          if (along < pos + row.size / 2) return row.id
          pos += row.size + gap
        }
        return null
      }

      function look(): Over {
        const now = (drag as Drag).over
        if (kind === "list") {
          const first = columns.find((column) => !column.free)
          const along = at.x - (first?.left ?? 0) + slid()
          return { list: "", before: rowAt(listRows, along, "slot" in now ? undefined : now.before, source.offsetWidth || (drag as Drag).width, GAP.list) }
        }
        const day = [...view.querySelectorAll<HTMLElement>("[data-day]")].find((el) => {
          const box = el.getBoundingClientRect()
          return at.x >= box.left && at.x < box.right
        })
        if (day) {
          const minutes = Math.max(0, Math.min(1410, Math.round((((at.y - day.getBoundingClientRect().top) / HOUR) * 60 - 15) / 30) * 30))
          return { slot: `${day.dataset.day}T${clockOf(minutes)}` }
        }
        const alone = columns.find((column) => column.free && at.x >= column.left && at.x <= column.right)
        let best = alone
        let far = Infinity
        if (!best)
          for (const column of columns) {
            if (column.free) continue
            const left = column.left - slid()
            const right = column.right - slid()
            const off = at.x < left ? left - at.x : at.x > right ? at.x - right : 0
            if (off < far) {
              far = off
              best = column
            }
          }
        if (!best) return now
        if (best.folded) return { list: best.id, before: null }
        const along = at.y - best.top + (best.scroller?.scrollTop ?? 0) - best.pad
        const hole = !("slot" in now) && now.list === best.id ? now.before : undefined
        return { list: best.id, before: rowAt(best.rows(), along, hole, (drag as Drag).height, GAP.card) }
      }

      function place() {
        if (ghost) ghost.style.transform = `translate(${at.x - start.x}px, ${at.y - start.y}px)`
      }

      /* The nearer to the edge, the faster, and slow for the first moment. */
      function roll(box: { from: number; to: number }, spot: number, zone: number) {
        const near = spot < box.from + zone ? spot - box.from - zone : spot > box.to - zone ? spot - box.to + zone : 0
        return Math.sign(near) * Math.min(1, Math.abs(near) / zone) ** 2
      }
      let last = 0
      let warm = 0
      let seen = ""
      function tick(time: number) {
        if (!drag) return
        const passed = last ? Math.min(40, time - last) : 16
        last = time
        const side = lanesBox && at.x > lanesBox.left - 40 ? roll({ from: lanesBox.left, to: lanesBox.right }, at.x, Math.min(90, lanesBox.width / 5)) : 0
        const hours = view.querySelector<HTMLElement>("[data-hours]")
        const over = drag.over
        const column = kind === "card" && !("slot" in over) ? columns.find((c) => c.id === over.list) : undefined
        const tall = "slot" in over ? hours : column?.scroller
        const box = tall?.getBoundingClientRect()
        const up = box ? roll({ from: box.top, to: box.bottom }, at.y, 60) : 0
        warm = side || up ? Math.min(1, warm + passed / 350) : 0
        if (side && lanes) lanes.scrollLeft += side * warm * passed * 1.3
        if (up && tall) tall.scrollTop += up * warm * passed * 1.1
        const key = `${at.x} ${at.y} ${lanes?.scrollLeft} ${tall?.scrollTop}`
        if (key !== seen) {
          seen = key
          place()
          const next = look()
          if (!sameOver(next, drag.over)) {
            drag = { ...drag, over: next }
            hooks.current.set(drag)
          }
        }
        frame = requestAnimationFrame(tick)
      }

      function begin() {
        clearTimeout(hold)
        const box = source.getBoundingClientRect()
        measure()
        const list = source.closest<HTMLElement>("[data-list]")
        const after = (rows: HTMLElement[]) => rows[rows.indexOf(source) + 1]?.dataset.id ?? null
        from =
          kind === "list"
            ? { list: "", before: after([...view.querySelectorAll<HTMLElement>("[data-list]:not([data-alone])")]) }
            : { list: list?.dataset.id ?? "", before: after([...(list?.querySelectorAll<HTMLElement>("[data-card]") ?? [])]) }
        drag = { kind, id, width: box.width, height: box.height, over: from }

        ghost = document.createElement("div")
        ghost.setAttribute("aria-hidden", "true")
        ghost.dataset.ghost = ""
        ghost.style.cssText = `position:fixed;top:${box.top}px;left:${box.left}px;width:${box.width}px;height:${box.height}px;z-index:60;pointer-events:none;will-change:transform`
        const copy = source.cloneNode(true) as HTMLElement
        for (const el of [copy, ...copy.querySelectorAll<HTMLElement>("*")]) for (const name of ["id", "data-id", "data-card", "data-list", "data-cards", "tabindex"]) el.removeAttribute(name)
        copy.dataset.lifted = ""
        copy.style.cssText = `width:100%;height:100%;margin:0;list-style:none;transition:transform 140ms ${EASE_MOVE}`
        ghost.append(copy)
        view.append(ghost)
        const scrolled = source.querySelector<HTMLElement>("[data-cards]")?.scrollTop
        if (scrolled) copy.querySelector("ol")?.scrollTo(0, scrolled)
        if (touch) navigator.vibrate?.(8)
        requestAnimationFrame(() => (copy.style.transform = "rotate(4deg)"))
        window.getSelection()?.removeAllRanges()
        view.dataset.dragging = ""
        hooks.current.set(drag)
        frame = requestAnimationFrame(tick)
      }

      /* It flies into the hole, stands up straight again, and then the real one takes its place. */
      function finish(keep: boolean) {
        stop()
        if (!drag || !ghost) return
        const fly = ghost
        const done = keep ? drag : { ...drag, over: from }
        if (!keep) hooks.current.set(done)
        delete view.dataset.dragging
        let over = false
        const settle = () => {
          if (over) return
          over = true
          land = undefined
          if (keep && !sameOver(done.over, from)) hooks.current.drop(done)
          hooks.current.set(null)
          requestAnimationFrame(() => fly.remove())
        }
        land = settle
        if (calm()) return settle()
        requestAnimationFrame(() => {
          const hole = view.querySelector<HTMLElement>("[data-hole]")
          const box = hole?.getBoundingClientRect()
          const copy = fly.firstElementChild as HTMLElement
          const time = { duration: 200, easing: EASE_MOVE, fill: "forwards" as const }
          copy.style.transition = "none"
          copy.animate([{ transform: "rotate(4deg)" }, { transform: "none" }], time)
          const to = box ? `translate(${box.left - parseFloat(fly.style.left)}px, ${box.top - parseFloat(fly.style.top)}px)` : fly.style.transform
          const move = fly.animate([{ transform: fly.style.transform, opacity: 1 }, { transform: to, opacity: "slot" in done.over ? 0 : 1 }], time)
          move.onfinish = settle
          move.oncancel = settle
        })
      }

      function move(event: PointerEvent) {
        if (event.pointerId !== down.pointerId) return
        at.x = event.clientX
        at.y = event.clientY
        if (drag) return
        const far = Math.hypot(at.x - start.x, at.y - start.y)
        if (touch ? far > 8 : false) stop()
        else if (!touch && far > 5) begin()
      }
      function up(event: PointerEvent) {
        if (event.pointerId !== down.pointerId) return
        if (drag) {
          const block = (click: Event) => {
            click.stopPropagation()
            click.preventDefault()
          }
          window.addEventListener("click", block, { capture: true, once: true })
          setTimeout(() => window.removeEventListener("click", block, true), 60)
        }
        finish(true)
      }
      const cancel = () => finish(false)
      function key(event: KeyboardEvent) {
        if (event.key !== "Escape" || !drag) return
        event.preventDefault()
        event.stopPropagation()
        finish(false)
      }
      const hush = (event: Event) => {
        if (drag) event.preventDefault()
      }
      function stop() {
        clearTimeout(hold)
        cancelAnimationFrame(frame)
        window.removeEventListener("pointermove", move)
        window.removeEventListener("pointerup", up)
        window.removeEventListener("pointercancel", cancel)
        window.removeEventListener("blur", cancel)
        window.removeEventListener("keydown", key, true)
        window.removeEventListener("contextmenu", hush, true)
        end = undefined
      }
      window.addEventListener("pointermove", move)
      window.addEventListener("pointerup", up)
      window.addEventListener("pointercancel", cancel)
      window.addEventListener("blur", cancel)
      window.addEventListener("keydown", key, true)
      window.addEventListener("contextmenu", hush, true)
      end = () => {
        stop()
        ghost?.remove()
      }
    }

    function press(event: PointerEvent) {
      if (event.button || !event.isPrimary) return
      land?.()
      end?.()
      const target = event.target as Element
      const button = target.closest("button, a")
      if (target.closest("input, textarea, [data-still]") || (button && !button.hasAttribute("data-grip"))) return
      const card = target.closest<HTMLElement>("[data-card]")
      if (card) {
        if (hooks.current.cards) lift(card, "card", event)
        return
      }
      const list = target.closest("[data-list-grip]")?.closest<HTMLElement>("[data-list]")
      if (list && hooks.current.lists) lift(list, "list", event)
    }
    /* The browser would start its own drag of a link or a picture. */
    const own = (event: Event) => event.preventDefault()
    /* A finger that holds a card must not scroll the page. A browser only asks a listener that was there before the touch. */
    const still = (event: TouchEvent) => {
      if ("dragging" in host.dataset && event.cancelable) event.preventDefault()
    }
    host.addEventListener("pointerdown", press)
    host.addEventListener("dragstart", own)
    host.addEventListener("touchmove", still, { passive: false })
    return () => {
      host.removeEventListener("pointerdown", press)
      host.removeEventListener("dragstart", own)
      host.removeEventListener("touchmove", still)
      end?.()
      land?.()
    }
  }, [root, hooks])
}

/*
 * Rows that change places slide there. It works from the order and the sizes,
 * not from where things were, so a card that grew in between does not jump.
 * A row carries its id in data-id, and the hole has "hole".
 */
function useGlide(box: React.RefObject<HTMLElement | null>, side: "x" | "y") {
  const before = React.useRef<{ id: string; size: number }[]>([])
  const playing = React.useRef(new Map<string, Animation>())
  React.useLayoutEffect(() => {
    if (!box.current) return
    const gap = side === "y" ? GAP.card : GAP.list
    const rows = ([...box.current.children] as HTMLElement[]).filter((el) => el.dataset.id && !el.hidden).map((el) => ({ el, id: el.dataset.id ?? "", size: side === "y" ? el.offsetHeight : el.offsetWidth }))
    const old = before.current
    before.current = rows.map(({ id, size }) => ({ id, size }))
    if (!old.length || calm() || (old.length === rows.length && old.every((row, n) => row.id === rows[n].id))) return
    const size = new Map(rows.map((row) => [row.id, row.size]))
    const was = new Map<string, number>()
    let pos = 0
    for (const row of old) {
      was.set(row.id, pos)
      pos += (size.get(row.id) ?? row.size) + gap
    }
    const first = side === "y" ? box.current.scrollTop - 300 : -Infinity
    const last = side === "y" ? box.current.scrollTop + box.current.clientHeight + 300 : Infinity
    pos = 0
    for (const row of rows) {
      const from = was.get(row.id)
      const to = pos
      pos += row.size + gap
      if (from === undefined || row.id === "hole" || (from < first && to < first) || (from > last && to > last)) continue
      const running = playing.current.get(row.id)
      const left = running?.playState === "running" ? parseFloat(getComputedStyle(row.el).translate.split(" ")[side === "y" ? 1 : 0] ?? "0") || 0 : 0
      const off = from - to + left
      running?.cancel()
      if (Math.abs(off) < 1) continue
      const move = row.el.animate([{ translate: side === "y" ? `0 ${off}px` : `${off}px 0` }, { translate: "0 0" }], { duration: 180, easing: EASE_MOVE })
      playing.current.set(row.id, move)
      move.onfinish = () => playing.current.delete(row.id)
    }
  })
}

/* ------------------------------------------------------------------ */
/* Days, times and lists                                               */
/* ------------------------------------------------------------------ */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const two = (n: number) => String(n).padStart(2, "0")
const clockOf = (minutes: number) => `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`
const minutesOf = (at: string) => Number(at.slice(11, 13)) * 60 + Number(at.slice(14, 16))
/* Times are local and carry no zone, so they are counted as if they were UTC. Both sides then agree. */
const count = (at: string) => Date.UTC(Number(at.slice(0, 4)), Number(at.slice(5, 7)) - 1, Number(at.slice(8, 10)), Number(at.slice(11, 13) || 0), Number(at.slice(14, 16) || 0))
const uncount = (time: number) => new Date(time).toISOString().slice(0, 16)
const addDays = (day: string, n: number) => uncount(count(day) + n * 864e5).slice(0, 10)
const addHours = (at: string, n: number) => uncount(count(at) + n * 36e5)
const weekday = (day: string) => new Date(count(day)).getUTCDay()
const monthOf = (day: string, n = 0) => {
  const month = Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7)) - 1 + n
  return `${Math.floor(month / 12)}-${two((month % 12) + 1)}-01`
}
/** "Dec 18", and the year when it is another one. */
function sayDay(at: string, now: string) {
  const day = `${MONTHS[Number(at.slice(5, 7)) - 1]?.slice(0, 3)} ${Number(at.slice(8, 10))}`
  return now && at.slice(0, 4) !== now.slice(0, 4) ? `${day}, ${at.slice(0, 4)}` : day
}
function sayTime(at: string) {
  const hour = Number(at.slice(11, 13))
  return `${hour % 12 || 12}:${at.slice(14, 16)} ${hour < 12 ? "AM" : "PM"}`
}
const sayHour = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`
function sayAgo(at: string, now: string) {
  if (!now) return sayDay(at, now)
  const minutes = Math.round((count(now) - count(at)) / 6e4)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`
  if (minutes < 1440) return `${Math.floor(minutes / 60)} ${minutes < 120 ? "hour" : "hours"} ago`
  return `${sayDay(at, now)}, ${sayTime(at)}`
}
const plural = (n: number, one: string, more = `${one}s`) => `${n} ${n === 1 ? one : more}`

function dueState(card: WallpaperCard, now: string): "done" | "late" | "soon" | "later" {
  if (card.done) return "done"
  if (!now || !card.due) return "later"
  if (card.due < now) return "late"
  return card.due <= addHours(now, 24) ? "soon" : "later"
}
function sayDates(card: WallpaperCard, now: string) {
  const due = card.due && sayDay(card.due, now)
  const start = card.start && sayDay(card.start, now)
  return start && due ? `${start} - ${due}` : due || (start ? `Started ${start}` : "")
}

/** The next minute, on its own. Until the page runs there is no time to show, so nothing differs from the server. */
function useNow(given?: string) {
  const [clock, setClock] = React.useState("")
  React.useEffect(() => {
    if (given) return
    const read = () => {
      const date = new Date()
      setClock(`${localDay(date)}T${two(date.getHours())}:${two(date.getMinutes())}`)
    }
    const first = setTimeout(read)
    const each = setInterval(read, 30_000)
    return () => {
      clearTimeout(first)
      clearInterval(each)
    }
  }, [given])
  return given ?? clock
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
/** The lists of a board stand in one row, so their moves wait for each other. */
const LISTS = ["lists"]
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
/* Adds one in the same way. */
function insertItem<T extends { id: string }>(item: T, spot: SpotOf<T>) {
  return (list: T[], now: (id: string) => string) => placeItem<T>(item.id, spot)(addItem(item, true)(list, now), now)
}
const pick = <T extends object>(from: T, like: Partial<T>) => Object.fromEntries((Object.keys(like) as (keyof T)[]).map((key) => [key, from[key]])) as Partial<T>
const without = <T,>(list: T[] | null | undefined, item: T) => (list ?? []).filter((other) => other !== item)
const toggled = <T,>(list: T[] | null | undefined, item: T) => (list?.includes(item) ? without(list, item) : [...(list ?? []), item])
const tally = (card: WallpaperCard) => {
  const items = (card.checklists ?? []).flatMap((list) => list.items)
  return { all: items.length, done: items.filter((item) => item.done).length }
}

function matches(card: WallpaperCard, filter: BoardFilter, now: string, people: BoardPerson[], labels: BoardLabel[]) {
  const words = filter.words.trim().toLowerCase()
  if (words) {
    const said = [card.title, card.description ?? "", ...labels.filter((label) => card.labelIds?.includes(label.id)).map((label) => label.name), ...people.filter((person) => card.memberIds?.includes(person.id)).map((person) => person.name)].join(" ").toLowerCase()
    if (!words.split(/\s+/).every((word) => said.includes(word))) return false
  }
  const some = (wanted: string[], has: string[] | null | undefined) => !wanted.length || wanted.some((id) => (id === "none" ? !has?.length : has?.includes(id)))
  if (!some(filter.members, card.memberIds) || !some(filter.labels, card.labelIds)) return false
  if (filter.status.length && !filter.status.includes(card.done ? "done" : "open")) return false
  if (!filter.due.length) return true
  const { due } = card
  const within = (days: number) => !!due && !card.done && due >= now && due <= addHours(now, days * 24)
  const fits = { none: () => !due, late: () => dueState(card, now) === "late", day: () => within(1), week: () => within(7), month: () => within(30) }
  return filter.due.some((key) => fits[key]())
}
const filterSize = (filter: BoardFilter) => filter.members.length + filter.status.length + filter.due.length + filter.labels.length + (filter.words.trim() ? 1 : 0)

const safeHref = (href: string) => /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(href.trim())
const asHref = (text: string) => (safeHref(text) ? text.trim() : /^[^\s/]+\.[^\s]+$/.test(text.trim()) ? `https://${text.trim()}` : "")

/* ------------------------------------------------------------------ */
/* Words with a little shape                                           */
/* ------------------------------------------------------------------ */

function inline(text: string, onNavigate?: (href: string) => void): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+)/g).map((part, n) => {
    if (part.startsWith("**") && part.length > 4) return <strong key={n}>{part.slice(2, -2)}</strong>
    if (part.startsWith("`") && part.length > 2) return <code key={n} className="rounded-[4px] bg-fill px-1 py-0.5 font-mono text-[12px]">{part.slice(1, -1)}</code>
    if (part.startsWith("*") && part.length > 2) return <em key={n}>{part.slice(1, -1)}</em>
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
    const href = link?.[2] ?? (/^https?:/.test(part) ? part : "")
    if (href && safeHref(href))
      return (
        <a key={n} href={href} onClick={(event) => followLink(event, href, onNavigate)} className="rounded-[2px] text-brand underline underline-offset-2 focus-ring">
          {link?.[1] ?? part}
        </a>
      )
    return part
  })
}

/** Headings, lists and paragraphs from plain text. It makes elements, never HTML. */
function Words({ text, onNavigate, className }: { text: string; onNavigate?: (href: string) => void; className?: string }) {
  const blocks: { kind: "h" | "ul" | "ol" | "p"; lines: string[] }[] = []
  for (const line of text.split("\n")) {
    const kind = /^#{1,3} /.test(line) ? "h" : /^[-*] /.test(line) ? "ul" : /^\d+\. /.test(line) ? "ol" : "p"
    const last = blocks.at(-1)
    if (!line.trim()) blocks.push({ kind: "p", lines: [] })
    else if (last && last.kind === kind && kind !== "h" && last.lines.length) last.lines.push(line)
    else blocks.push({ kind, lines: [line] })
  }
  return (
    <div className={cn("flex flex-col gap-2 text-[14px] leading-6 wrap-anywhere", className)}>
      {blocks.map(({ kind, lines }, n) => {
        if (!lines.length) return null
        if (kind === "h")
          return (
            <h4 key={n} className="mt-1 text-[16px] font-semibold">
              {inline(lines[0].replace(/^#+ /, ""), onNavigate)}
            </h4>
          )
        if (kind === "p")
          return (
            <p key={n} className="whitespace-pre-line">
              {inline(lines.join("\n"), onNavigate)}
            </p>
          )
        const Tag = kind
        return (
          <Tag key={n} className={cn("ps-6", kind === "ul" ? "list-disc" : "list-decimal")}>
            {lines.map((line, i) => (
              <li key={i}>{inline(line.replace(/^([-*]|\d+\.) /, ""), onNavigate)}</li>
            ))}
          </Tag>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The wallpapers: drawn in code, once, the first time one is shown.  */
/* ------------------------------------------------------------------ */

const WIDE = 1600
const TALL = 1000
const n0 = Math.round
/* A number from 0 to 1 that looks picked by chance and is the same every time. */
const chance = (n: number, seed: number) => {
  const v = Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453
  return n0((v - Math.floor(v)) * 1000) / 1000
}
/* Sharp tops for mountains, and soft ones for hills. */
const peaks = (x: number, seed: number) => {
  let sum = 0
  for (let i = 0, high = 1, rate = 0.0021; i < 5; i += 1, high *= 0.46, rate *= 2.13) sum += high * (1 - Math.abs(Math.sin(x * rate + seed * (i + 1.7))))
  return sum / 1.85
}
const hills = (x: number, seed: number) => (Math.sin(x * 0.0031 + seed) + 0.5 * Math.sin(x * 0.0067 + seed * 2.3) + 0.25 * Math.sin(x * 0.0133 + seed * 4.1)) / 1.75
type Height = (x: number) => number
function edge(at: Height, step = 10) {
  let path = ""
  for (let x = 0; x <= WIDE; x += step) path += `${x ? "L" : "M"}${x} ${n0(at(x))}`
  return path
}
const land = (at: Height, step = 10) => `${edge(at, step)}V${TALL}H0Z`
/* A row of pines along a line, each with its own height. */
function pines(at: Height, seed: number, gap: number, size: number) {
  let path = ""
  for (let i = 0; i * gap < WIDE + gap; i += 1) {
    const x = i * gap + chance(i, seed) * gap * 0.9
    const h = size * (0.4 + 0.85 * chance(i, seed + 5))
    const w = h * 0.2
    const step = (dx: number, dy: number) => `l${n0(w * dx)} ${n0(h * dy)}`
    path += `M${n0(x)} ${n0(at(x) + size * 0.18 - h)}${step(0.45, 0.34)}${step(-0.15, 0)}${step(0.4, 0.3)}${step(-0.15, 0)}${step(0.45, 0.36)}${step(-2, 0)}${step(0.45, -0.36)}${step(-0.15, 0)}${step(0.4, -0.3)}${step(-0.15, 0)}z`
  }
  return path
}
type Stop = [at: number, color: string, alpha?: number]
const stops = (list: Stop[]) => list.map(([at, color, alpha = 1]) => `<stop offset='${at}' stop-color='${color}' stop-opacity='${alpha}'/>`).join("")
const fade = (id: string, list: Stop[], from = 0, to = TALL) => `<linearGradient id='${id}' gradientUnits='userSpaceOnUse' x1='0' x2='0' y1='${from}' y2='${to}'>${stops(list)}</linearGradient>`
const glow = (id: string, list: Stop[]) => `<radialGradient id='${id}'>${stops(list)}</radialGradient>`
const shape = (d: string, fill: string, more = "") => `<path d='${d}' fill='${fill}' ${more}/>`
const round = (x: number, y: number, r: number, fill: string, more = "") => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}' ${more}/>`
const sheet = (fill: string) => `<path d='M0 0H${WIDE}V${TALL}H0Z' fill='${fill}'/>`

function drawing(defs: string, body: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${WIDE} ${TALL}'><defs>${defs}</defs>${body}</svg>`
  return `url("data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E")}") center bottom / cover no-repeat`
}

/* Mist between mountains as the sun comes up. */
function dawn() {
  const ridges: [number, number, number, string, string][] = [
    [520, 150, 1.3, "#d99aa6", "#f3c5ac"],
    [575, 170, 4.2, "#b87c9c", "#e2a5a4"],
    [640, 175, 7.7, "#8a5f92", "#bd829b"],
    [715, 165, 2.9, "#5f477f", "#8d6390"],
    [800, 150, 9.6, "#3f3468", "#614a7c"],
  ]
  let defs = fade("sky", [[0, "#2f3a78"], [0.22, "#6b5a9e"], [0.4, "#c4789f"], [0.52, "#f39c8f"], [0.62, "#fcc891"], [0.75, "#ffe9c4"]])
  defs += glow("sun", [[0, "#fff6dc", 0.95], [0.12, "#ffe9b8", 0.7], [0.4, "#ffc98f", 0.28], [1, "#ffb27a", 0]])
  defs += `<linearGradient id='haze'>${stops([[0, "#ffd9c2", 0], [0.5, "#ffe3cf", 0.55], [1, "#ffd9c2", 0]])}</linearGradient>`
  let body = sheet("url(#sky)") + round(1120, 430, 420, "url(#sun)") + round(1120, 430, 46, "#fffaf0")
  const clouds = [[180, 250, 620, 7], [420, 275, 520, 5], [880, 205, 560, 6], [1040, 232, 420, 4], [60, 360, 460, 5], [1180, 340, 460, 5], [640, 330, 380, 4]]
  for (const [x, y, w, h] of clouds) body += `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='${h / 2}' fill='url(#haze)' opacity='.55'/>`
  ridges.forEach(([y, high, seed, top, foot], n) => {
    defs += fade(`m${n}`, [[0, top], [1, foot]], y - high, y + 130)
    body += shape(land((x) => y - high * peaks(x, seed) * (0.75 + 0.35 * Math.sin(x * 0.0016 + seed)), 8), `url(#m${n})`)
  })
  const near: Height = (x) => 925 + 40 * hills(x, 6.4)
  const far: Height = (x) => 850 + 34 * hills(x, 3.1)
  return drawing(defs, body + shape(land(far) + pines(far, 1.2, 15, 54), "#2a2450") + shape(land(near) + pines(near, 2.6, 24, 104), "#17143a"))
}

/* Green light in the sky over a lake. */
function aurora() {
  let defs = fade("sky", [[0, "#050b1f"], [0.35, "#0a2140"], [0.62, "#125064"], [0.7, "#1c6f78"]])
  let body = sheet("url(#sky)")
  for (let i = 0; i < 170; i += 1) {
    const size = chance(i, 3)
    body += round(n0(chance(i, 1) * WIDE), n0(chance(i, 2) ** 1.4 * 560), n0((0.5 + size ** 3 * 1.6) * 10) / 10, "#fff", `opacity='${n0((0.35 + size * 0.6) * 100) / 100}'`)
  }
  let light = ""
  const curtains: [number, string, string, number, number, number][] = [
    [430, "#4ef0b0", "#2dd6c0", 330, 0.8, 0.75],
    [340, "#7af7a6", "#35c9d8", 290, 2.4, 0.6],
    [520, "#a98bff", "#4bd6e0", 380, 4.4, 0.5],
  ]
  curtains.forEach(([y, low, top, high, seed, strong], n) => {
    defs += `<linearGradient id='c${n}' x2='0' y2='1'>${stops([[0, top, 0], [0.45, top, 0.28], [0.86, low, 0.85], [1, low, 0]])}</linearGradient>`
    for (let k = 0; k < 46; k += 1) {
      const x = (k * WIDE) / 46
      const h = high * (0.7 + 0.45 * Math.sin(x * 0.009 + seed * 3) + 0.18 * Math.sin(x * 0.05 + seed))
      const foot = y + 90 * Math.sin(x * 0.0042 + seed) + 40 * Math.sin(x * 0.011 + seed * 2)
      light += `<rect x='${n0(x) - 3}' y='${n0(foot - h)}' width='42' height='${n0(h)}' fill='url(#c${n})' opacity='${n0(strong * (0.55 + 0.45 * Math.sin(k * 1.7 + seed)) * 100) / 100}'/>`
    }
  })
  defs += "<filter id='soft' x='-5%' y='-10%' width='110%' height='120%'><feGaussianBlur stdDeviation='13 5'/></filter>"
  body += `<g filter='url(#soft)' style='mix-blend-mode:screen'>${light}</g>`
  defs += fade("m0", [[0, "#5fa3ad"], [0.45, "#1f5468"], [1, "#123a50"]], 430, 700) + fade("m1", [[0, "#1a4a5c"], [1, "#0c2a3c"]], 560, 715)
  body += shape(`${edge((x) => 660 - 190 * peaks(x, 5.2), 8)}V716H0Z`, "url(#m0)") + shape(`${edge((x) => 700 - 120 * peaks(x, 8.8), 8)}V716H0Z`, "url(#m1)")
  defs += fade("lake", [[0, "#2f9c93"], [0.18, "#15596b"], [0.55, "#0a2c42"], [1, "#061325"]], 714, TALL)
  body += shape(`M0 714H${WIDE}V${TALL}H0Z`, "url(#lake)")
  for (let i = 0; i < 26; i += 1) body += `<rect x='${(i * 397) % 1500}' y='${n0(722 + i * i * 0.42 + i * 2)}' width='${120 + ((i * 83) % 260)}' height='${n0((1 + i * 0.09) * 10) / 10}' fill='#8ff5d0' opacity='${n0((0.34 - i * 0.009) * 100) / 100}'/>`
  const shore: Height = (x) => 722 - ((x - 840) / 840) ** 2 * 30
  const bank: Height = (x) => 1010 - ((x - 820) / 820) ** 2 * 170
  return drawing(defs, body + shape(pines(shore, 3.3, 11, 34), "#07202f") + shape(land(bank) + pines(bank, 2.1, 27, 150), "#030d1a"))
}

/* Sand under a low sun. */
function dunes() {
  let defs = fade("sky", [[0, "#0f5c78"], [0.3, "#3f8f98"], [0.5, "#a9c3a4"], [0.62, "#f5d9a3"]]) + glow("sun", [[0, "#fff3cf", 0.9], [0.3, "#ffdf9e", 0.4], [1, "#ffd38a", 0]])
  let body = sheet("url(#sky)") + round(470, 400, 360, "url(#sun)") + round(470, 400, 72, "#fff4d8")
  const rows: [number, number, number, string, string, string][] = [
    [560, 60, 0.6, "#e8ae78", "#d18f63", "#c07a5a"],
    [640, 80, 2.2, "#e59a62", "#c97648", "#a95a42"],
    [740, 95, 4, "#dc8148", "#b65f38", "#8e4636"],
    [860, 105, 5.6, "#c9683a", "#97462f", "#6f302c"],
  ]
  rows.forEach(([y, high, seed, lit, low, dark], n) => {
    const crest: Height = (x) => y - high * (0.6 * Math.sin(x * 0.0036 + seed) + 0.4 * Math.sin(x * 0.0017 + seed * 1.9))
    defs += fade(`l${n}`, [[0, lit], [1, low]], y - high, y + 220) + fade(`d${n}`, [[0, dark], [1, low]], y - high, y + 190)
    /* The side the sun does not reach starts at a top and runs out into the light again. */
    let back = ""
    for (let x = WIDE; x >= 0; x -= 10) {
      const lee = Math.min(1, Math.max(0, 0.5 - Math.cos(x * 0.0036 + seed) * 0.9))
      back += `L${x} ${n0(crest(x) + lee * lee * (3 - 2 * lee) * 160)}`
    }
    body += shape(land(crest), `url(#l${n})`) + shape(`${edge(crest)}${back}Z`, `url(#d${n})`, "opacity='.85'")
    for (let k = 1; k < 5; k += 1) body += `<path d='${edge((x) => crest(x) + k * 26 + 8 * Math.sin(x * 0.012 + k), 20)}' fill='none' stroke='${lit}' stroke-width='2' opacity='${n0((0.22 - 0.03 * k) * 100) / 100}'/>`
  })
  return drawing(defs, body)
}

/* A beach from the air. */
function tide() {
  const line = (k: number): Height => (x) => 250 + k * 78 + 0.11 * x + 64 * Math.sin(x * 0.0042 + k * 0.34) + 24 * Math.sin(x * 0.011 + k * 0.9)
  let body = sheet("#04304a")
  const water = ["#063f5c", "#075a75", "#0a7890", "#1397a6", "#3bb8ba", "#7fd6cc", "#c4eee0"]
  water.forEach((color, k) => {
    body += shape(land(line(k - 1.6), 12), color) + `<path d='${edge((x) => line(k - 1.6)(x) - 7, 12)}' fill='none' stroke='#fff' stroke-width='3' opacity='${n0((0.05 + 0.03 * k) * 100) / 100}'/>`
  })
  body += shape(land(line(5.6), 12), "#fff", "opacity='.95'") + shape(land((x) => line(6)(x) + 6 * Math.sin(x * 0.05), 12), "#cfa274")
  return drawing(fade("sand", [[0, "#e2b98a"], [0.25, "#efcf9f"], [1, "#f7e3bd"]], 640, TALL), body + shape(land((x) => line(6.35)(x) + 5 * Math.sin(x * 0.04), 12), "url(#sand)"))
}

/* Petals as large as the window. */
function bloom() {
  let defs = `<linearGradient id='back' x2='1' y2='1'>${stops([[0, "#f0805f"], [0.5, "#e04a75"], [1, "#6d2a9c"]])}</linearGradient>`
  let body = sheet("url(#back)")
  const flowers: [number, number, string, string, number][] = [
    [240, 980, "#ffd08a", "#ff7a6b", 0.5],
    [1330, 60, "#b04be0", "#5a2bb8", 0.5],
    [1500, 900, "#ff6f91", "#8a2fb0", 0.47],
    [760, 520, "#ffb38a", "#e8427c", 0.41],
  ]
  flowers.forEach(([x, y, near, tip, alpha], n) => {
    defs += `<linearGradient id='p${n}' x2='0' y2='1'>${stops([[0, near, 0.95], [1, tip, 0.25]])}</linearGradient>`
    for (let k = 0; k < 11; k += 1) body += shape("M0 0C-150 -170 -120 -420 0 -540C120 -420 150 -170 0 0Z", `url(#p${n})`, `transform='translate(${x} ${y}) rotate(${n0((k * 360) / 11 + n * 13)})' opacity='${alpha}'`)
  })
  return drawing(defs, body)
}

/* Snow and pale sky. The one that dark words go on. */
function frost() {
  let defs = fade("sky", [[0, "#d6e4ef"], [0.45, "#f1f5f8"], [1, "#ffffff"]]) + glow("sun", [[0, "#ffffff", 0.95], [0.25, "#ffffff", 0.6], [1, "#ffffff", 0]])
  let body = sheet("url(#sky)") + round(1190, 300, 260, "url(#sun)") + round(1190, 300, 58, "#fff")
  const ridges: [number, number, number, string, string][] = [
    [560, 190, 2.1, "#cfdde8", "#edf3f7"],
    [670, 190, 6.3, "#b3c8d8", "#e3ecf2"],
    [790, 170, 3.7, "#93afc4", "#d5e2ea"],
  ]
  ridges.forEach(([y, high, seed, top, foot], n) => {
    defs += fade(`m${n}`, [[0, top], [1, foot]], y - high, y + 110)
    body += shape(land((x) => y - high * peaks(x, seed), 8), `url(#m${n})`)
  })
  const field: Height = (x) => 930 + 30 * hills(x, 1.4)
  return drawing(defs, body + shape(land(field), "#eef4f8") + shape(pines(field, 4.4, 21, 86), "#5f7f97"))
}

/** Draws it when it is first asked for and keeps it. */
function drawn(id: string, name: string, draw: () => string, tone: Wallpaper["tone"] = "dark"): Wallpaper {
  let made: string | undefined
  return {
    id,
    name,
    tone,
    get background() {
      return (made ??= draw())
    },
  }
}

const WALLPAPERS: Wallpaper[] = [
  drawn("dawn", "Dawn", dawn),
  drawn("aurora", "Aurora", aurora),
  drawn("dunes", "Dunes", dunes),
  drawn("tide", "Tide", tide),
  drawn("bloom", "Bloom", bloom),
  drawn("frost", "Frost", frost, "light"),
  { id: "plum", name: "Plum", tone: "dark", background: "radial-gradient(120% 120% at 100% 0%, #e0689a 0%, transparent 60%), linear-gradient(160deg, #4b2a8c, #8a3a96)" },
  { id: "ocean", name: "Ocean", tone: "dark", background: "radial-gradient(110% 120% at 0% 100%, #1fa3a8 0%, transparent 60%), linear-gradient(200deg, #12305f, #1768a0)" },
  { id: "moss", name: "Moss", tone: "dark", background: "radial-gradient(120% 110% at 100% 100%, #a3b545 0%, transparent 58%), linear-gradient(150deg, #12423c, #2f7452)" },
  { id: "ember", name: "Ember", tone: "dark", background: "radial-gradient(120% 120% at 0% 0%, #f0934a 0%, transparent 60%), linear-gradient(150deg, #a83445, #6a1f4c)" },
]
