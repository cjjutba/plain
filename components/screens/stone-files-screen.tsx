"use client"

import * as React from "react"
import "@fontsource-variable/mona-sans/wdth.css"
import "@fontsource-variable/public-sans"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BellIcon } from "@/components/icons/bell"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { CircleXIcon } from "@/components/icons/circle-x"
import { ClockIcon } from "@/components/icons/clock"
import { ColumnsIcon } from "@/components/icons/columns"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { ExpandIcon } from "@/components/icons/expand"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { FileTextIcon } from "@/components/icons/file-text"
import { FileUpIcon } from "@/components/icons/file-up"
import { FolderIcon } from "@/components/icons/folder"
import { FolderOpenIcon } from "@/components/icons/folder-open"
import { FolderPlusIcon } from "@/components/icons/folder-plus"
import { GlobeIcon } from "@/components/icons/globe"
import { GridIcon } from "@/components/icons/grid"
import { HashIcon } from "@/components/icons/hash"
import { HomeIcon } from "@/components/icons/home"
import { InfoIcon } from "@/components/icons/info"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { LoaderIcon } from "@/components/icons/loader"
import { LockIcon } from "@/components/icons/lock"
import { LogOutIcon } from "@/components/icons/log-out"
import { MenuIcon } from "@/components/icons/menu"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MinusIcon } from "@/components/icons/minus"
import { MonitorIcon } from "@/components/icons/monitor"
import { MoreIcon } from "@/components/icons/more"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { PauseIcon } from "@/components/icons/pause"
import { PencilIcon } from "@/components/icons/pencil"
import { PlayIcon } from "@/components/icons/play"
import { PlusIcon } from "@/components/icons/plus"
import { RocketIcon } from "@/components/icons/rocket"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { ShareIcon } from "@/components/icons/share"
import { StarIcon } from "@/components/icons/star"
import { TableIcon } from "@/components/icons/table"
import { TrashIcon } from "@/components/icons/trash"
import { TypeIcon } from "@/components/icons/type"
import { UploadIcon } from "@/components/icons/upload"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { attempt, followLink, formatDate, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, emptied, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"

/*
 * The place where a team keeps its files: folders and files as tiles or as a
 * list, drag and drop, uploads, sharing and a page for each file.
 * Its look is the list below, light and dark. Change the colours there.
 */

const look = [
  "[--canvas:#f7f5f2] [--page:#ffffff] [--surface:#ffffff] [--fill:#f7f5f2] [--field:#ffffff] [--hover:#efece7] [--raised:#eae7e3]",
  "[--line:#dedad4] [--line-soft:#e8e4de] [--line-strong:#cdc8c0] [--line-field:#918b82] [--edge:#8a847b]",
  "[--ink:#1e1919] [--ink-2:#6b655c] [--ink-3:#756f66]",
  "[--brand:#0061fe] [--brand-ink:#ffffff] [--focus:#1a6cff] [--link:#0057e0] [--pick:#f0f6ff] [--pick-line:#0061fe]",
  "[--cta:#1b1918] [--cta-ink:#f7f5f2] [--cta-hover:#3a3633] [--cta-off:#dcd7cf] [--cta-off-ink:#6b655c]",
  "[--dot:#0061fe] [--night-bar:#7fb0ff] [--night-bad:#ffb09c] [--night:#1b1918] [--night-2:#35312e] [--night-line:#4a4541] [--night-edge:#8d877f] [--night-ink:#f7f5f2] [--night-ink-2:#bcb6ac]",
  "[--folder:#a0c4ff] [--folder-edge:#75aaff] [--folder-mark:#4488fb] [--mark:#716b61]",
  "[--store:#deebff] [--store-ink:#0a4cbd] [--store-track:#b4d1ff] [--badge:#9b0032] [--sending:#0057ff] [--sending-2:#0143c1] [--sent:#237558] [--sent-2:#1b5f47]",
  "[--danger:#c0154c] [--danger-ink:#b0103f] [--danger-fill:#b0103f] [--veil:rgb(0_0_0/0.42)]",
  "[--elev-pop:0_10px_40px_rgb(0_0_0/0.08),0_4px_14px_rgb(0_0_0/0.06)] [--card-radius:16px] [--radius:8px] [--switch-off:var(--edge)]",
  "dark:[--canvas:#141312] dark:[--page:#1c1b1a] dark:[--surface:#282624] dark:[--fill:#2b2927] dark:[--field:#1c1b1a] dark:[--hover:#363330] dark:[--raised:#2e2b29]",
  "dark:[--line:#3a3734] dark:[--line-soft:#302d2b] dark:[--line-strong:#4b4743] dark:[--line-field:#7d776e] dark:[--edge:#8a847b]",
  "dark:[--ink:#f7f5f2] dark:[--ink-2:#b8b2a8] dark:[--ink-3:#a29c92]",
  "dark:[--brand:#5f9dff] dark:[--brand-ink:#00183e] dark:[--focus:#5f9dff] dark:[--link:#82b1ff] dark:[--pick:#142a4a] dark:[--pick-line:#5f9dff]",
  "dark:[--cta:#f7f5f2] dark:[--cta-ink:#1e1919] dark:[--cta-hover:#dcd7cf] dark:[--cta-off:#4a4642] dark:[--cta-off-ink:#c2bcb2]",
  "dark:[--night:#2a2725] dark:[--night-2:#443f3b] dark:[--night-line:#544f4a] dark:[--mark:#a29c92]",
  "dark:[--store:#122b52] dark:[--store-ink:#a9caff] dark:[--store-track:#2d5290] dark:[--badge:#d2265b]",
  "dark:[--danger:#fb9d83] dark:[--danger-ink:#fb9d83] dark:[--danger-fill:#c0154c] dark:[--elev-pop:0_12px_36px_rgb(0_0_0/0.5)]",
  "text-ink [font-family:'Public_Sans_Variable',-apple-system,system-ui,sans-serif] tracking-[0.01em]",
  "[--track:#0b2c6b]",
].join(" ")

/* The wide face of headings and buttons. */
const wide = "[font-family:'Mona_Sans_Variable',-apple-system,system-ui,sans-serif] [font-stretch:112%] font-[550] tracking-[0.01em]"

const press = "transition-[background-color,border-color,color,opacity] duration-100 ease-[cubic-bezier(0.4,0,0.6,1)]"
const quiet = cn(wide, press, "inline-flex h-8 shrink-0 items-center justify-center gap-[5px] rounded-[9px] bg-fill px-[11px] text-[14px] text-ink select-none hover:bg-hover focus-ring aria-expanded:bg-hover max-md:h-10")
const solid = cn(quiet, "bg-(--cta) text-(--cta-ink) hover:bg-(--cta-hover) aria-expanded:bg-(--cta-hover) disabled:bg-(--cta-off) disabled:text-(--cta-off-ink)")
const lined = cn(quiet, "border border-line-field bg-transparent hover:bg-fill disabled:text-ink-3 disabled:opacity-70")
const large = "h-12 rounded-[14px] px-4 text-[16px] max-md:h-12"
const icon = cn(press, "relative inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-ink hover:bg-hover focus-ring aria-expanded:bg-hover max-md:size-10")
const pill = cn(press, "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-fill px-3.5 text-[14px] text-ink select-none hover:bg-hover focus-ring aria-expanded:bg-hover aria-pressed:bg-(--cta) aria-pressed:text-(--cta-ink) max-md:h-10")
const field = "h-12 w-full rounded-[8px] border border-line-field bg-field px-3 text-[14px] text-ink focus-ring-inset placeholder:text-ink-3 focus-visible:border-ink max-md:text-[16px]"

/* Popups are drawn at the end of the page, so each one gets the look again. */
const panel = cn(look, "rounded-[14px] border-line bg-surface")
const menuRow = "min-h-[34px] gap-3 rounded-[8px] px-3 text-[14px] [&_svg]:text-ink"

/* Types */

export type StoneFilesPerson = { id: string; name: string; email?: string; image?: string }
export type StoneFilesKind = "folder" | "document" | "sheet" | "slides" | "picture" | "video" | "link" | "other"
export type StoneFilesAccess = { person: string; role: "owner" | "edit" | "view" }

export type StoneFilesLink = {
  for: "edit" | "view"
  who: "anyone" | "team" | "invited"
  downloads: boolean
  expires: "never" | "week" | "month"
  /** Only whether there is one. The words themselves go to `onUpdate` once, as `password`. */
  locked?: boolean
  password?: string
}

export type StoneFilesItem = {
  id: string
  /** With its ending, such as "Moon jar.jpg". */
  name: string
  kind: StoneFilesKind
  /** The id of the folder it is in. Leave it out on the first page. */
  parent?: string
  /** The mark on a folder: one person's own, or the team's. */
  folder?: "member" | "team"
  /** In bytes. */
  size?: number
  /** Of a video, in seconds. */
  length?: number
  /** Of a document. */
  pages?: number
  /** Width divided by height of its picture. */
  ratio?: number
  /** Where a link goes. */
  href?: string
  /** The file itself, for a picture or a video. */
  src?: string
  /** A small picture of it. */
  thumbnail?: string
  modified: string
  by?: string
  starred?: boolean | null
  /** Leave it out and it has the access of the folder it is in. */
  access?: StoneFilesAccess[] | null
  link?: StoneFilesLink | null
  tags?: string[] | null
  deleted?: { at: string; by?: string }
  /** The id of the file this one was copied from. */
  copyOf?: string
}

export type StoneFilesSection = { id: string; name: string; items: string[] }
export type StoneFilesActivity = {
  id: string
  by: string
  at: string
  /** What the person did, such as "opened" or "commented on". */
  action: string
  file?: string
  note?: string
  unread?: boolean
}
export type StoneFilesComment = {
  id: string
  file: string
  by: string
  at: string
  text: string
  /** The second of the video it is about. */
  time?: number
  /** The id of the comment it answers. */
  reply?: string
  resolved?: boolean
}
export type StoneFilesUpload = { id: string; name: string; size: number; parent?: string; file?: File }
export type StoneFilesView = "files" | "shared" | "deleted"
export type StoneFilesLayout = "tiles" | "list"
export type StoneFilesColumn = "modified" | "type" | "ending" | "size" | "access"
export type StoneFilesNavLink = { label: string; href: string; count?: number; icon?: React.ReactNode }
export type StoneFilesOpen = "new" | "activity" | "folder" | "share" | "settings" | "move" | "menu" | "info" | "comments" | "keys" | "people"

type Values = Partial<Omit<StoneFilesItem, "id">>
type Save = SaveAnswer | Promise<SaveAnswer>

export type StoneFilesScreenProps = {
  /** Every folder and file, the deleted ones too. */
  items?: StoneFilesItem[]
  people?: StoneFilesPerson[]
  /** The id of the person who is signed in. */
  me?: string
  /** The name of the team, above the sidebar. */
  workspace?: string
  /** Ids for the row of cards on the first page. */
  suggested?: string[]
  sections?: StoneFilesSection[]
  activity?: StoneFilesActivity[]
  comments?: StoneFilesComment[]
  storage?: { total: number; used?: number; href?: string }
  steps?: { label: string; done: boolean; href?: string }[]
  /** More places in the sidebar that are pages of your app. */
  links?: StoneFilesNavLink[]
  /** The same under More in the rail. */
  apps?: StoneFilesNavLink[]
  /** Uploads that start when the screen opens. */
  defaultUploads?: StoneFilesUpload[]
  /** Draws a file: small in a tile, or `page` of a document or `time` of a video on its own page. */
  renderPreview?: (item: StoneFilesItem, at: { page?: number; time?: number }) => React.ReactNode
  /** The address people get when they copy a link. */
  linkTo?: (item: StoneFilesItem) => string
  /** The list after each saved change. */
  onItemsChange?: (items: StoneFilesItem[]) => void
  onCreate?: (items: StoneFilesItem[]) => Created<StoneFilesItem> | Promise<StoneFilesItem[]> | StoneFilesItem[]
  /** A new name, a star, tags, who has access, the link. A value that was taken away is null. */
  onUpdate?: (ids: string[], values: Values) => Save
  onMove?: (ids: string[], folder: string | undefined) => Save
  onDelete?: (ids: string[]) => Save
  onRestore?: (ids: string[]) => Save
  onDeleteForever?: (ids: string[]) => Save
  /** Sends one file. Call `progress` with 0 to 1 and stop when `signal` says so. */
  onUpload?: (upload: StoneFilesUpload, by: { progress: (part: number) => void; signal: AbortSignal }) => Promise<Partial<StoneFilesItem> | { error: string } | void>
  onDownload?: (ids: string[]) => void
  onSectionsChange?: (sections: StoneFilesSection[]) => Save
  onReadActivity?: (ids: string[]) => Save
  onComment?: (comment: StoneFilesComment) => Created<StoneFilesComment>
  onUpdateComment?: (id: string, values: Partial<StoneFilesComment>) => Save
  onDeleteComment?: (ids: string[]) => Save
  /** Asks people to join the team. */
  onInvite?: (people: string[], role: "edit" | "view", message: string) => Save
  onInstallApp?: () => void
  onSignOut?: () => void
  onNavigate?: (href: string) => void
  loading?: boolean
  /** Why the files did not load. */
  error?: string
  onRetry?: () => void
  defaultView?: StoneFilesView
  /** Opens this folder. */
  defaultFolder?: string
  /** Opens the page of this file. */
  defaultFile?: string
  defaultLayout?: StoneFilesLayout
  defaultSelected?: string[]
  defaultQuery?: string
  defaultOpen?: StoneFilesOpen
  /** The time now, as an ISO text. Without it the screen reads the clock once it is in the browser. */
  now?: string
  appName?: string
  logo?: React.ReactNode
  className?: string
}

type Sort = { by: "name" | "modified" | "size" | "type" | "access"; up: boolean }
type Place = { view: StoneFilesView; folder?: string }
type Action = { label: string; icon: React.ReactNode; run?: () => void; sub?: Action[]; danger?: boolean; checked?: boolean }
type Window =
  | { name: "folder"; parent?: string }
  | { name: "link"; parent?: string }
  | { name: "share"; id: string; step?: "settings" }
  | { name: "invite" }
  | { name: "place"; mode: "move" | "copy"; ids: string[] }
  | { name: "pick"; section: string }
  | { name: "forever"; ids: string[] }
  | { name: "keys" }

/** What does not change while people point, select and drag. */
type Kit = {
  me?: string
  people: Map<string, StoneFilesPerson>
  byId: Map<string, StoneFilesItem>
  inside: (folder?: string) => StoneFilesItem[]
  path: (id?: string) => StoneFilesItem[]
  accessOf: (item: StoneFilesItem) => StoneFilesAccess[]
  now: string
  can: Record<"create" | "update" | "move" | "remove" | "restore" | "forever" | "upload" | "download" | "link" | "sections" | "comment" | "commentEdit" | "commentDelete", boolean>
  draw?: StoneFilesScreenProps["renderPreview"]
  acts: Acts
  phone: boolean
}
type Acts = {
  open: (id: string) => void
  go: (place: Place) => void
  star: (ids: string[], on: boolean) => void
  rename: (id: string | null) => void
  saveName: (id: string, name: string) => void
  move: (ids: string[], folder?: string) => void
  copyTo: (ids: string[], folder?: string) => void
  remove: (ids: string[]) => void
  restore: (ids: string[]) => void
  forever: (ids: string[]) => void
  update: (ids: string[], values: Values, said: string) => Promise<boolean>
  download: (ids: string[]) => void
  copyLink: (id: string) => void
  window: (next: Window | null) => void
  info: (tab: Tab) => void
  menu: (ids: string[], at: { x: number; y: number; from?: HTMLElement | null }) => void
  toggle: (id: string, range: boolean) => void
  say: (note: Note) => void
  leave: (event: React.MouseEvent, href: string) => void
}
type Tab = "info" | "activity" | "comments"
type Note = { text: string; undo?: () => void; bad?: boolean }

const KitContext = React.createContext<Kit | null>(null)
const useKit = () => React.useContext(KitContext) as Kit

/* The screen */

const NOTHING: never[] = []

export function StoneFilesScreen({
  items = NOTHING,
  people = NOTHING,
  me,
  workspace = "",
  suggested = NOTHING,
  sections: givenSections = NOTHING,
  activity: givenActivity = NOTHING,
  comments = NOTHING,
  storage,
  steps = NOTHING,
  links = NOTHING,
  apps = NOTHING,
  defaultUploads = NOTHING,
  renderPreview,
  linkTo,
  onItemsChange,
  onCreate,
  onUpdate,
  onMove,
  onDelete,
  onRestore,
  onDeleteForever,
  onUpload,
  onDownload,
  onSectionsChange,
  onReadActivity,
  onComment,
  onUpdateComment,
  onDeleteComment,
  onInvite,
  onInstallApp,
  onSignOut,
  onNavigate,
  loading = false,
  error,
  onRetry,
  defaultView = "files",
  defaultFolder,
  defaultFile,
  defaultLayout,
  defaultSelected = NOTHING,
  defaultQuery = "",
  defaultOpen,
  now: givenNow,
  appName = "Plain",
  logo,
  className,
}: StoneFilesScreenProps) {
  const now = useNow(givenNow)
  const phone = useMedia("(max-width: 767px)")
  const list = useSavedList<StoneFilesItem>({ defaultItems: items, onChange: onItemsChange })
  const talk = useSavedList<StoneFilesComment>({ defaultItems: comments })
  const [sections, setSections] = useKept(givenSections)
  const [activity, setActivity] = useKept(givenActivity)

  const [place, setPlace] = React.useState<Place>({ view: defaultView, folder: defaultFolder })
  const [file, setFile] = React.useState<string | null>(defaultFile ?? null)
  const [picked, setPicked] = React.useState<ReadonlySet<string>>(() => new Set(defaultSelected))
  const [cursor, setCursor] = React.useState<string | null>(defaultSelected[0] ?? null)
  const [query, setQuery] = React.useState(defaultQuery)
  const [everywhere, setEverywhere] = React.useState(false)
  const [filter, setFilter] = React.useState<"recents" | "starred" | null>(null)
  const [kinds, setKinds] = React.useState<StoneFilesKind[]>([])
  const [endings, setEndings] = React.useState<string[]>([])
  const [sort, setSort] = React.useState<Sort>({ by: "name", up: true })
  const [layout, setLayout] = React.useState<StoneFilesLayout | undefined>(defaultLayout)
  const [columns, setColumns] = React.useState<StoneFilesColumn[]>(["modified", "size", "access"])
  const [showSuggested, setShowSuggested] = React.useState(true)
  const [side, setSide] = React.useState<boolean | null>(null)
  const [more, setMore] = React.useState(false)
  const [tab, setTab] = React.useState<Tab | null>(defaultOpen === "info" || defaultOpen === "comments" ? defaultOpen : null)
  const [renaming, setRenaming] = React.useState<string | null>(null)
  const [newMenu, setNewMenu] = React.useState(defaultOpen === "new")
  const [bell, setBell] = React.useState(defaultOpen === "activity")
  const [menu, setMenu] = React.useState<{ ids: string[]; x: number; y: number; n: number } | null>(null)
  const [open, setOpen] = React.useState<Window | null>(() => {
    const save = { folder: onCreate, share: onUpdate, settings: onUpdate, move: onMove, people: onInvite }
    return defaultOpen && defaultOpen in save && !save[defaultOpen as keyof typeof save] ? null : firstWindow(defaultOpen, defaultSelected, defaultFolder)
  })
  const [note, setNote] = React.useState<(Note & { n: number }) | null>(null)
  const [drag, setDrag] = React.useState<{ ids: string[]; over: string | null } | null>(null)
  const [landing, setLanding] = React.useState<{ folder: string | null } | null>(null)

  const root = React.useRef<HTMLDivElement>(null)
  const pane = React.useRef<HTMLDivElement>(null)
  const search = React.useRef<HTMLInputElement>(null)
  const files = React.useRef<HTMLInputElement>(null)
  const folders = React.useRef<HTMLInputElement>(null)
  const tray = React.useRef<TrayHandle>(null)
  const back = React.useRef<HTMLElement | null>(null)
  const undos = React.useRef<(() => void)[]>([])
  const count = React.useRef(0)
  const wantFocus = React.useRef<string | true | null>(null)
  const pictures = React.useRef<string[]>([])

  const shape: StoneFilesLayout = layout ?? (phone ? "list" : "tiles")
  const can: Kit["can"] = {
    create: !!onCreate,
    update: !!onUpdate,
    move: !!onMove,
    remove: !!onDelete,
    restore: !!onRestore,
    forever: !!onDeleteForever,
    upload: !!onUpload,
    download: !!onDownload,
    link: !!linkTo,
    sections: !!onSectionsChange,
    comment: !!onComment,
    commentEdit: !!onUpdateComment,
    commentDelete: !!onDeleteComment,
  }

  /* What is where. A new folder can get another id from the server, so a parent is read through `idNow`. */
  const { idNow } = list
  const known = React.useMemo(() => new Map(people.map((person) => [person.id, person])), [people])
  const all = list.items
  const tree = React.useMemo(() => {
    const byId = new Map(all.map((item) => [item.id, item.parent && idNow(item.parent) !== item.parent ? { ...item, parent: idNow(item.parent) } : item]))
    const path = (id?: string) => {
      const way: StoneFilesItem[] = []
      for (let at = id ? byId.get(id) : undefined; at && !way.includes(at); at = at.parent ? byId.get(at.parent) : undefined) way.unshift(at)
      return way
    }
    const live = [...byId.values()].filter((item) => !path(item.id).some((above) => above.deleted))
    const children = new Map<string, StoneFilesItem[]>()
    for (const item of live) {
      const key = item.parent ?? ""
      children.set(key, [...(children.get(key) ?? []), item])
    }
    const inside = (folder?: string) => children.get(folder ?? "") ?? NOTHING
    const accessOf = (item: StoneFilesItem) => [...path(item.id)].reverse().find((above) => above.access)?.access ?? NOTHING
    return { byId, path, live, inside, accessOf }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- idNow only changes with the list
  }, [all])
  const { byId, live } = tree

  const folder = place.view === "files" && place.folder ? byId.get(idNow(place.folder)) : undefined
  const words = query.trim().toLowerCase()
  const scope = everywhere ? undefined : folder
  const found = React.useMemo(() => {
    if (words) {
      const hit = (item: StoneFilesItem) => item.name.toLowerCase().includes(words) || item.tags?.some((tag) => `#${tag}`.includes(words))
      return live.filter((item) => hit(item) && (!scope || (item.id !== scope.id && tree.path(item.id).some((above) => above.id === scope.id))))
    }
    if (place.view === "shared") return live.filter((item) => (item.access?.length ?? 0) > 1 || item.link)
    if (filter === "recents") return live.filter((item) => item.kind !== "folder")
    if (filter === "starred") return live.filter((item) => item.starred)
    return tree.inside(folder?.id)
  }, [words, live, scope, tree, place.view, filter, folder?.id])
  const order: Sort = filter === "recents" && !words ? { by: "modified", up: false } : sort
  const rows = React.useMemo(() => {
    const kept = found.filter((item) => (!kinds.length || kinds.includes(item.kind)) && (!endings.length || endings.includes(ending(item))))
    return sorted(kept, order, (item) => tree.accessOf(item).length).slice(0, filter === "recents" && !words ? 24 : undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- order is made of these
  }, [found, kinds, endings, order.by, order.up, tree, filter, words])
  const chosen = React.useMemo(() => rows.filter((item) => picked.has(item.id)).map((item) => item.id), [rows, picked])

  const say = (next: Note) => setNote({ ...next, n: (count.current += 1) })

  /** Changes files, says what happened with a way back, and says so when it could not be saved. */
  async function change(input: Parameters<typeof list.change>[0], failed: string, done?: Note) {
    if (done) {
      const { undo } = done
      if (undo) undos.current.push(undo)
      const back = () => {
        undos.current = undos.current.filter((one) => one !== undo)
        undo?.()
      }
      say({ ...done, undo: undo && back })
    }
    const problem = await list.change({ fallback: "Try again.", ...input })
    if (!problem) return true
    if (done?.undo) undos.current = undos.current.filter((one) => one !== done.undo)
    if (!problem.replaced) say({ text: `${failed} ${problem.error}`, bad: true })
    return false
  }

  const nameOf = (ids: string[]) => (ids.length === 1 ? `"${byId.get(idNow(ids[0]))?.name ?? "it"}"` : `${ids.length} items`)
  const placeName = (id?: string) => (id ? byId.get(idNow(id))?.name ?? "the folder" : "All files")
  const time = () => givenNow ?? localTime(new Date())

  function create(made: StoneFilesItem[], text: string) {
    const ids = made.map((item) => item.id)
    return change(
      {
        ids,
        after: made.flatMap((item) => (item.parent && !ids.includes(item.parent) ? [item.parent] : [])),
        creates: true,
        apply: (now, id) => made.reduce((next, item) => addItem<StoneFilesItem>({ ...item, parent: item.parent && id(item.parent) }, true)(next, id), now),
        save: (id) => onCreate?.(made.map((item) => ({ ...item, parent: item.parent && id(item.parent) }))),
      },
      "It could not be made.",
      { text, undo: onDelete ? () => void remove(ids, true) : undefined }
    )
  }

  function remove(ids: string[], quietly = false) {
    const gone = { at: time(), by: me }
    const undo = onRestore ? () => void restore(ids, true) : undefined
    setPicked(new Set())
    return change({ ids, apply: patchItems<StoneFilesItem>(ids, { deleted: gone }), save: (id) => onDelete?.(ids.map(id)) }, "Nothing was deleted.", { text: quietly ? "Undone" : `Deleted ${nameOf(ids)}`, undo: quietly ? undefined : undo })
  }

  function restore(asked: string[], quietly = false) {
    /* A file whose folder is deleted too comes back with that folder. */
    const above = asked.flatMap((id) => tree.path(idNow(id)).filter((item) => item.deleted).map((item) => item.id))
    const ids = [...new Set([...asked, ...above])]
    const text = quietly ? "Undone" : `Restored ${nameOf(asked)}${ids.length > asked.length ? " with its folder" : ""}`
    return change({ ids, apply: patchItems<StoneFilesItem>(ids, { deleted: undefined }), save: (id) => onRestore?.(ids.map(id)) }, "Nothing was restored.", { text, undo: quietly || !onDelete ? undefined : () => void remove(ids, true) })
  }

  function move(asked: string[], to?: string) {
    const way = tree.path(to).map((item) => item.id)
    const ids = asked.filter((id) => !way.includes(id) && byId.get(id)?.parent !== to)
    if (!ids.length) return
    const before = ids.map((id) => [id, byId.get(id)?.parent] as const)
    const send = (moved: string[], target?: string) => ({
      ids: moved,
      after: target ? [target] : [],
      apply: ((now, id) => patchItems<StoneFilesItem>(moved, { parent: target && id(target) })(now, id)) as Parameters<typeof list.change>[0]["apply"],
      save: (id: (id: string) => string) => onMove?.(moved.map(id), target && id(target)),
    })
    setPicked(new Set())
    void change(send(ids, to), `${ids.length === 1 ? "It was" : "They were"} not moved.`, {
      text: `Moved ${nameOf(ids)} to ${placeName(to)}`,
      undo: () => {
        for (const parent of new Set(before.map(([, was]) => was))) void change(send(before.filter(([, was]) => was === parent).map(([id]) => id), parent), "It could not be moved back.", { text: "Undone" })
      },
    })
  }

  function update(ids: string[], values: Values, text: string) {
    const before = ids.map((id) => [id, Object.fromEntries(Object.keys(values).map((key) => [key, byId.get(id)?.[key as keyof Values]])) as Values] as const)
    /* The words of a password go to the app and are not kept here. */
    const shown = values.link?.password ? { ...values, link: { ...values.link, password: undefined } } : values
    const undo = () => {
      for (const [id, was] of before) void change({ ids: [id], apply: patchItems<StoneFilesItem>([id], was), save: (now) => onUpdate?.([now(id)], emptied(was)) }, "It could not be changed back.", { text: "Undone" })
    }
    return change({ ids, apply: patchItems<StoneFilesItem>(ids, shown), save: (id) => onUpdate?.(ids.map(id), emptied(values)) }, "That was not saved.", { text, undo })
  }

  function copyTo(ids: string[], to?: string) {
    const made: StoneFilesItem[] = []
    const copy = (item: StoneFilesItem, parent: string | undefined, name: string) => {
      const next: StoneFilesItem = { ...item, id: newId("file"), name, parent, modified: time(), by: me, starred: false, link: undefined, copyOf: item.copyOf ?? item.id }
      made.push(next)
      for (const child of tree.inside(item.id)) copy(child, next.id, child.name)
    }
    const taken = tree.inside(to).map((item) => item.name)
    for (const id of ids) {
      const item = byId.get(id)
      if (!item) continue
      const name = freeName(item.name, taken)
      taken.push(name)
      copy(item, to, name)
    }
    void create(made, `Copied ${nameOf(ids)} to ${placeName(to)}`)
  }

  /** Makes an empty file where you are and starts on its name. */
  function make(kind: StoneFilesKind, name: string) {
    const parent = folder?.id
    const item: StoneFilesItem = { id: newId("file"), name: freeName(name, tree.inside(parent).map((one) => one.name)), kind, parent, size: 0, modified: time(), by: me }
    if (place.view !== "files" || filter || words) go({ view: "files", folder: parent })
    void create([item], `Made "${item.name}"`)
    if (onUpdate) setRenaming(item.id)
    setCursor(item.id)
    setPicked(new Set([item.id]))
  }

  function go(next: Place) {
    setPlace(next)
    setFile(null)
    setPicked(new Set())
    setCursor(null)
    setQuery("")
    setEverywhere(false)
    setFilter(null)
    setKinds([])
    setEndings([])
    setRenaming(null)
    setMore(false)
    if (window.matchMedia("(max-width: 1023px)").matches) setSide(null)
    wantFocus.current = true
  }

  function openItem(id: string) {
    const item = byId.get(idNow(id))
    if (!item) return
    setBell(false)
    setMore(false)
    if (item.kind === "folder") return go({ view: "files", folder: item.id })
    if (item.kind === "link") {
      if (!item.href || !safe(item.href)) return say({ text: "That link has no address that can be opened.", bad: true })
      return onNavigate ? onNavigate(item.href) : void window.open(item.href, "_blank", "noopener")
    }
    if (item.parent !== folder?.id && !words && !filter && place.view === "files") setPlace({ view: "files", folder: item.parent })
    setCursor(item.id)
    setFile(item.id)
  }

  async function copyLink(id: string) {
    const item = byId.get(idNow(id))
    if (!item || !linkTo) return
    const done = await attempt(() => navigator.clipboard.writeText(new URL(linkTo(item), window.location.href).href), "")
    say(done.ok ? { text: `Copied the link to "${item.name}"` } : { text: "The browser did not let us copy. Open the share window and try there.", bad: true })
  }

  /** Files from the picker or the desktop. Ones from a folder get the same folders here. */
  async function take(given: File[], parent?: string) {
    if (!onUpload || !given.length) return
    const made = new Map<string, string | undefined>([["", parent]])
    const newFolders: StoneFilesItem[] = []
    const uploads = given.map((one) => {
      const way = one.webkitRelativePath.split("/").slice(0, -1)
      way.forEach((name, n) => {
        const key = way.slice(0, n + 1).join("/")
        const above = made.get(way.slice(0, n).join("/"))
        if (made.has(key)) return
        const there = tree.inside(above).find((item) => item.kind === "folder" && item.name === name)
        const item: StoneFilesItem = there ?? { id: newId("folder"), name, kind: "folder", parent: above, modified: time(), by: me }
        if (!there) newFolders.push(item)
        made.set(key, item.id)
      })
      return { id: newId("upload"), name: one.name, size: one.size, parent: onCreate ? made.get(way.join("/")) : parent, file: one }
    })
    if (newFolders.length && onCreate && !(await create(newFolders, `Made ${newFolders.length === 1 ? "a folder" : `${newFolders.length} folders`}`))) return
    tray.current?.add(uploads.map((upload) => ({ ...upload, parent: upload.parent && list.currentId(upload.parent) })))
  }

  /** A file that is through goes into the list. The server has it already, so there is nothing left to save. */
  function arrive(upload: StoneFilesUpload, saved: Partial<StoneFilesItem> | void) {
    const now = list.current()
    const kind = kindOf(upload.name)
    let thumbnail: string | undefined
    if (upload.file && (kind === "picture" || kind === "video")) {
      thumbnail = URL.createObjectURL(upload.file)
      pictures.current.push(thumbnail)
    }
    const names = now.filter((item) => item.parent === upload.parent && !item.deleted).map((item) => item.name)
    const item: StoneFilesItem = { id: newId("file"), name: freeName(upload.name, names), kind, size: upload.size, parent: upload.parent, modified: time(), by: me, ...(kind === "picture" ? { thumbnail, src: thumbnail } : { src: thumbnail }), ...saved }
    void list.change({ ids: [item.id], apply: addItem(item, true) })
    return item.id
  }

  function keep(next: StoneFilesSection[]) {
    const before = sections
    setSections(next)
    void attempt(() => onSectionsChange?.(next), "Try again.").then((done) => {
      if (done.ok) return
      setSections(before)
      say({ text: `Your pinned files were not saved. ${done.message}`, bad: true })
    })
  }

  function drop(ids: string[], target: string) {
    if (!target.startsWith("section:")) return move(ids, target === "root" ? undefined : target)
    const id = target.slice(8)
    keep(sections.map((section) => (section.id === id ? { ...section, items: [...new Set([...section.items, ...ids])] } : section)))
    say({ text: `Added ${nameOf(ids)} to ${sections.find((section) => section.id === id)?.name ?? "the section"}` })
  }

  function read(ids: string[]) {
    const before = activity
    setActivity(activity.map((one) => (ids.includes(one.id) ? { ...one, unread: false } : one)))
    void attempt(() => onReadActivity?.(ids), "Try again.").then((done) => {
      if (done.ok) return
      setActivity(before)
      say({ text: `Those were not marked as read. ${done.message}`, bad: true })
    })
  }

  const acts = useLatest<Acts>({
    open: openItem,
    go,
    star: (ids, on) => void update(ids, { starred: on }, on ? `Added ${nameOf(ids)} to starred` : `Took ${nameOf(ids)} out of starred`),
    rename: setRenaming,
    saveName: (id, name) => {
      setRenaming(null)
      wantFocus.current = id
      const was = byId.get(id)?.name
      if (name && name !== was) void update([id], { name }, `Renamed to "${name}"`)
      else focusRow(pane.current, id)
    },
    move,
    copyTo,
    remove: (ids) => void remove(ids),
    restore: (ids) => void restore(ids),
    forever: (ids) => {
      const inside = (id: string): string[] => [id, ...all.filter((item) => item.parent === id).flatMap((item) => inside(item.id))]
      const every = [...new Set(ids.flatMap(inside))]
      void change({ ids: every, apply: dropItems(every), save: (id) => onDeleteForever?.(ids.map(id)) }, "Nothing was deleted.", { text: `Deleted ${nameOf(ids)} for good` })
    },
    update,
    download: (ids) => onDownload?.(ids),
    copyLink: (id) => void copyLink(id),
    window: (next) => {
      /* Focus goes back to what opened it. One window that opens another keeps the first one's place. */
      const from = document.activeElement as HTMLElement | null
      if (next && !from?.closest("[role=dialog]")) back.current = from
      setOpen(next)
    },
    info: (next) => setTab(next),
    menu: (ids, at) => {
      back.current = at.from ?? null
      setMenu({ ids, x: at.x, y: at.y, n: (count.current += 1) })
    },
    toggle: (id, range) => pick(id, range ? "range" : "toggle"),
    say,
    leave: (event, href) => {
      if (!safe(href)) return event.preventDefault()
      followLink(event, href, onNavigate)
    },
  })

  const kit = React.useMemo<Kit>(
    () => ({ me, people: known, byId, inside: tree.inside, path: tree.path, accessOf: tree.accessOf, now, can, draw: renderPreview, acts, phone }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- can only changes with the callbacks, which are there or not from the start
    [me, known, tree, now, renderPreview, acts, phone]
  )

  /* Picking files, as on a desktop. */
  const anchor = React.useRef<string | null>(defaultSelected[0] ?? null)
  function pick(id: string, how: "one" | "toggle" | "range") {
    const ids = rows.map((item) => item.id)
    setCursor(id)
    if (how === "range" && anchor.current && ids.includes(anchor.current)) {
      const [from, to] = [ids.indexOf(anchor.current), ids.indexOf(id)].sort((a, b) => a - b)
      return setPicked(new Set(ids.slice(from, to + 1)))
    }
    anchor.current = id
    if (how === "one") return setPicked(new Set([id]))
    const next = new Set(chosen)
    if (!next.delete(id)) next.add(id)
    setPicked(next)
  }

  const pointer = usePointer({
    pane,
    rows,
    chosen,
    pick,
    setPicked,
    canDrag: (can.move || can.sections) && !phone,
    onDrag: setDrag,
    onDrop: drop,
    onOpen: openItem,
  })

  const typed = React.useRef({ text: "", at: 0 })
  function onKey(event: KeyboardEvent) {
    const target = event.target as HTMLElement
    const mod = event.metaKey || event.ctrlKey
    if (event.defaultPrevented || file || !root.current || (target !== document.body && !root.current.contains(target))) return
    if (target.closest("input,textarea,select,[contenteditable=true],[role=dialog],[role=menu]")) return
    if (mod && event.key.toLowerCase() === "z" && !event.shiftKey) {
      const undo = undos.current.pop()
      if (undo) {
        event.preventDefault()
        undo()
      }
      return
    }
    if (!mod && !event.altKey && event.key === "/") {
      event.preventDefault()
      return search.current?.focus()
    }
    if (!mod && !event.altKey && event.key === "?") return acts.window({ name: "keys" })
    if (event.key === "Escape" && chosen.length) return setPicked(new Set())
    if (place.view === "deleted" || !(target === document.body || target === pane.current || target.matches("[data-id]"))) return

    const at = rows.findIndex((item) => item.id === cursor)
    const here = rows[at]
    const goTo = (n: number) => {
      const next = rows[Math.max(0, Math.min(rows.length - 1, n))]
      if (!next) return
      event.preventDefault()
      pick(next.id, event.shiftKey ? "range" : "one")
      focusRow(pane.current, next.id)
    }
    const across = shape === "tiles" ? perLine(pane.current) : 1
    const rtl = getComputedStyle(root.current).direction === "rtl"
    if (mod && event.key.toLowerCase() === "a") {
      event.preventDefault()
      return setPicked(new Set(rows.map((item) => item.id)))
    }
    if (event.key === "ArrowUp" && mod && folder) {
      event.preventDefault()
      return go({ view: "files", folder: folder.parent })
    }
    if (mod || event.altKey) return
    if (event.key === "ArrowDown") return goTo(at < 0 ? 0 : at + across)
    if (event.key === "ArrowUp") return goTo(at < 0 ? 0 : at - across)
    if (event.key === "ArrowRight" && shape === "tiles") return goTo(at < 0 ? 0 : at + (rtl ? -1 : 1))
    if (event.key === "ArrowLeft" && shape === "tiles") return goTo(at < 0 ? 0 : at - (rtl ? -1 : 1))
    if (event.key === "Home") return goTo(0)
    if (event.key === "End") return goTo(rows.length - 1)
    if (!here) return
    const ids = chosen.includes(here.id) ? chosen : [here.id]
    if (event.key === "Enter") {
      event.preventDefault()
      return openItem(here.id)
    }
    if (event.key === " " && Date.now() - typed.current.at > 700) {
      event.preventDefault()
      return pick(here.id, "toggle")
    }
    if (event.key === "F2" && can.update) {
      event.preventDefault()
      return setRenaming(here.id)
    }
    if ((event.key === "Delete" || event.key === "Backspace") && can.remove) {
      event.preventDefault()
      /* The keyboard goes on from the file that takes its place. */
      const next = rows.slice(at).find((item) => !ids.includes(item.id)) ?? rows.slice(0, at).findLast((item) => !ids.includes(item.id))
      setCursor(next?.id ?? null)
      if (next) focusRow(pane.current, next.id)
      else pane.current?.focus({ preventScroll: true })
      return void remove(ids)
    }
    if (event.key === "ContextMenu" || (event.key === "F10" && event.shiftKey)) {
      event.preventDefault()
      const box = target.getBoundingClientRect()
      return acts.menu(ids, { x: box.left + 24, y: box.top + 24, from: target })
    }
    /* Typing a name goes to the next file that starts with it. */
    if (event.key.length === 1) {
      const fresh = Date.now() - typed.current.at > 700
      typed.current = { text: (fresh ? "" : typed.current.text) + event.key.toLowerCase(), at: Date.now() }
      const from = fresh ? at + 1 : at
      const next = rows.map((_, n) => (from + n) % rows.length).find((n) => rows[n].name.toLowerCase().startsWith(typed.current.text))
      if (next !== undefined) goTo(next)
    }
  }
  const latestKey = React.useRef(onKey)
  React.useLayoutEffect(() => {
    latestKey.current = onKey
  })
  React.useEffect(() => {
    const down = (event: KeyboardEvent) => latestKey.current(event)
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  /* After a move to another folder the keyboard starts in it. */
  React.useEffect(() => {
    if (!wantFocus.current) return
    const id = wantFocus.current
    wantFocus.current = null
    if (id === true) pane.current?.scrollTo(0, 0)
    if (window.matchMedia("(hover: none)").matches) return
    if (id === true) pane.current?.focus({ preventScroll: true })
    else focusRow(pane.current, id)
  }, [place, file, renaming, all])

  React.useEffect(() => {
    const made = pictures.current
    return () => made.forEach((url) => URL.revokeObjectURL(url))
  }, [])

  /* The demo and a link can ask for a menu that is open from the start. */
  React.useEffect(() => {
    if (defaultOpen !== "menu" || !defaultSelected[0]) return
    const dots = pane.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(defaultSelected[0])}"] [data-dots]`)
    const box = dots?.getBoundingClientRect()
    if (box) queueMicrotask(() => acts.menu([...defaultSelected], { x: box.right, y: box.bottom + 4, from: dots }))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only once, at the start
  }, [])

  const opened = file ? byId.get(idNow(file)) : undefined
  const playlist = React.useMemo(() => (opened ? (rows.some((item) => item.id === opened.id) ? rows : sorted(tree.inside(opened.parent), { by: "name", up: true })).filter((item) => item.kind !== "folder" && item.kind !== "link") : NOTHING), [opened, rows, tree])
  const closeFile = () => {
    wantFocus.current = file
    setFile(null)
    if (tab === "comments") setTab(null)
  }

  const used = storage?.used ?? all.reduce((sum, item) => sum + (item.size ?? 0), 0)
  const unread = activity.filter((one) => one.unread).length
  const upload = can.upload ? { files: () => files.current?.click(), folder: () => folders.current?.click() } : undefined
  const here = place.view === "files" ? folder?.id : undefined

  const sidebar = (
    <Sidebar
      place={place}
      workspace={workspace}
      members={people.length}
      links={links}
      sections={sections}
      onSections={onSectionsChange ? keep : undefined}
      starred={React.useMemo(() => live.filter((item) => item.starred), [live])}
      over={drag?.over ?? null}
      storage={storage && { ...storage, used }}
      steps={steps}
      onInvite={onInvite && (() => (setMore(false), acts.window({ name: "invite" })))}
    />
  )

  return (
    <KitContext.Provider value={kit}>
      <TooltipProvider delayDuration={400}>
        <div
          ref={root}
          data-density="comfortable"
          className={cn(look, "relative flex h-svh w-full overflow-hidden bg-page text-[14px] leading-5", className)}
          onDragOver={(event) => {
            if (!can.upload || !event.dataTransfer.types.includes("Files") || place.view === "deleted" || file) return
            event.preventDefault()
            const id = (event.target as HTMLElement).closest<HTMLElement>("[data-drop]")?.dataset.drop
            const next = id === "root" || !id || id.startsWith("section:") ? here ?? null : id
            if (!landing || landing.folder !== next) setLanding({ folder: next })
          }}
          onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node | null) && setLanding(null)}
          onDrop={(event) => {
            if (!landing) return
            event.preventDefault()
            setLanding(null)
            const given = [...event.dataTransfer.items].filter((item) => item.kind === "file")
            const real = given.filter((item) => !item.webkitGetAsEntry()?.isDirectory).flatMap((item) => item.getAsFile() ?? [])
            if (real.length < given.length) say({ text: "To add a whole folder, choose Upload, then Folder.", bad: true })
            void take(real, landing.folder ?? undefined)
          }}
        >
          <Rail
            covered={!!opened}
            logo={logo}
            appName={appName}
            unread={unread}
            bell={bell}
            onBell={setBell}
            activity={activity}
            onRead={onReadActivity ? read : undefined}
            apps={apps}
            side={side}
            onSide={() => setSide((was) => !(was ?? window.matchMedia("(min-width: 1024px)").matches))}
            onInstallApp={onInstallApp}
            onSignOut={onSignOut}
          />
          <div inert={!!opened} className={cn("relative z-20 h-full shrink-0 max-md:hidden", side === null && "max-lg:hidden", side === false && "hidden", side && "max-lg:absolute max-lg:start-[72px] max-lg:shadow-(--elev-pop)")}>{sidebar}</div>

          <main inert={!!opened} className="relative flex min-w-0 flex-1 flex-col" aria-label="Files">
            <TopBar
              newMenu={place.view === "files" && can.create ? <NewMenu open={newMenu} onOpen={setNewMenu} upload={upload} onMake={make} onFolder={() => acts.window({ name: "folder", parent: here })} onLink={() => acts.window({ name: "link", parent: here })} /> : null}
              search={search}
              query={query}
              onQuery={(next) => {
                setQuery(next)
                if (next && place.view === "deleted") go({ view: "files" })
                if (next) setQuery(next)
              }}
              scope={place.view === "files" && !everywhere ? folder : undefined}
              onEverywhere={() => {
                setEverywhere(true)
                search.current?.focus()
              }}
              onInvite={onInvite && (() => acts.window({ name: "invite" }))}
              onSignOut={onSignOut}
              small={!!tab}
            />
            {place.view === "deleted" ? (
              <Deleted items={all.filter((item) => item.deleted)} loading={loading} />
            ) : (
              <div
                ref={pane}
                tabIndex={-1}
                data-pane=""
                role="region"
                aria-label={folder?.name ?? (place.view === "shared" ? "Shared" : "All files")}
                onPointerDown={pointer.down}
                onContextMenu={(event) => {
                  const row = (event.target as HTMLElement).closest<HTMLElement>("[data-id]")
                  const id = row?.dataset.id
                  if ((event.target as HTMLElement).closest("input")) return
                  if (!id) return
                  event.preventDefault()
                  if (pointer.touched()) return
                  if (!chosen.includes(id)) pick(id, "one")
                  acts.menu(chosen.includes(id) ? chosen : [id], { x: event.clientX, y: event.clientY, from: row })
                }}
                className="relative min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-10 pb-24 outline-none select-none max-lg:px-6 max-md:px-4 max-md:pb-36"
              >
                <Heading
                  place={place}
                  folder={folder}
                  over={drag?.over ?? null}
                  small={!!tab}
                  upload={upload}
                  onInstallApp={onInstallApp}
                  onInvite={onInvite && (() => acts.window({ name: "invite" }))}
                  suggested={suggested.length ? showSuggested : undefined}
                  onSuggested={setShowSuggested}
                  hidden={!!words}
                  found={rows.length}
                  query={query}
                  scope={scope}
                />
                {loading ? (
                  <Skeleton shape={shape} />
                ) : error ? (
                  <Trouble text={error} onRetry={onRetry} />
                ) : (
                  <>
                    {place.view === "files" && !folder && !words && !filter && suggested.length > 0 && live.length > 0 && <Suggested ids={suggested} show={showSuggested} onShow={setShowSuggested} />}
                    {(live.length > 0 || words) && (
                      <Tools
                        place={place}
                        filter={words ? undefined : filter}
                        onFilter={(next) => {
                          setFilter(next)
                          setPicked(new Set())
                        }}
                        found={found}
                        kinds={kinds}
                        onKinds={setKinds}
                        endings={endings}
                        onEndings={setEndings}
                        chosen={chosen}
                        onClear={() => setPicked(new Set())}
                        shape={shape}
                        onShape={setLayout}
                        sort={order}
                        onSort={setSort}
                        columns={columns}
                        onColumns={setColumns}
                        panel={!!tab}
                        onPanel={() => setTab(tab ? null : "info")}
                      />
                    )}
                    {rows.length > 0 ? (
                      <Files
                        rows={rows}
                        shape={shape}
                        columns={columns}
                        picked={picked}
                        chosen={chosen}
                        cursor={cursor}
                        renaming={renaming}
                        moving={drag?.ids ?? NOTHING}
                        over={drag?.over ?? landing?.folder ?? null}
                        sort={order}
                        onSort={setSort}
                        onAll={(on) => setPicked(new Set(on ? rows.map((item) => item.id) : []))}
                        away={!!words || !!filter || place.view === "shared"}
                        label={folder?.name ?? "Files"}
                      />
                    ) : words || filter || kinds.length || endings.length ? (
                      <NoMatch
                        text={words ? `Nothing is called "${query.trim()}"${scope ? ` in ${scope.name}` : ""}` : filter === "starred" ? "Nothing is starred yet" : filter === "recents" ? "Nothing here yet" : "Nothing fits these filters"}
                        hint={words ? "Check the spelling, or try fewer letters. You can also look for a tag, such as #harbour." : filter === "starred" ? "Star what you use every day. It shows here and in the sidebar." : "Files you add show up here."}
                        actions={
                          <>
                            {words && scope && (
                              <button type="button" className={quiet} onClick={() => setEverywhere(true)}>
                                Look in all files
                              </button>
                            )}
                            <button
                              type="button"
                              className={quiet}
                              onClick={() => {
                                setQuery("")
                                setFilter(null)
                                setKinds([])
                                setEndings([])
                              }}
                            >
                              {words ? "Clear the search" : "Show all files"}
                            </button>
                          </>
                        }
                      />
                    ) : place.view === "shared" ? (
                      <NoMatch text="Nothing is shared yet" hint="Share a file or a folder and it shows up here, with who can see it." />
                    ) : (
                      <DropHere over={!!landing} upload={upload} onFolder={can.create ? () => acts.window({ name: "folder", parent: here }) : undefined} onLink={can.create ? () => acts.window({ name: "link", parent: here }) : undefined} />
                    )}
                  </>
                )}
                <div ref={pointer.box} aria-hidden hidden className="pointer-events-none absolute z-10 border border-(--pick-line) bg-(--pick-line)/15" />
              </div>
            )}
            {landing && rows.length > 0 && place.view !== "deleted" && <Landing name={landing.folder ? placeName(landing.folder) : "All files"} />}
          </main>

          {tab && !file && place.view !== "deleted" && (
            <SidePanel title={tab === "activity" ? "Activity" : "Info"} icon={tab === "activity" ? <ClockIcon size={18} /> : <InfoIcon size={18} />} onClose={() => setTab(null)}>
              <Details ids={chosen.length ? chosen : folder ? [folder.id] : NOTHING} tab={tab === "activity" ? "activity" : "info"} onTab={setTab} activity={activity} />
            </SidePanel>
          )}

          {opened && (
            <FilePage
              key={opened.id}
              item={opened}
              list={playlist}
              tab={tab}
              onTab={setTab}
              onClose={closeFile}
              onItem={(id) => setFile(id)}
              activity={activity}
              talk={talk.items.filter((one) => one.file === opened.id)}
              onComment={onComment && ((comment) => talk.change({ ids: [comment.id], after: comment.reply ? [comment.reply] : [], creates: true, apply: addItem(comment, true), save: (id) => onComment({ ...comment, reply: comment.reply && id(comment.reply) }) }))}
              onUpdateComment={(id, values) => talk.change({ ids: [id], apply: patchItems([id], values), save: (now) => onUpdateComment?.(now(id), values) })}
              onDeleteComment={(ids) => talk.change({ ids, apply: dropItems(ids), save: (now) => onDeleteComment?.(ids.map(now)) })}
              time={time}
              renaming={renaming === opened.id}
            />
          )}

          {phone && !file && (
            <PhoneBar place={place} bell={bell} unread={unread} onBell={() => setBell(!bell)} onMore={() => setMore(true)}>
              {place.view === "files" && can.create && !chosen.length && (
                <button type="button" aria-label="New" aria-haspopup="dialog" onClick={() => setNewMenu(true)} className={cn(solid, "absolute end-4 bottom-[calc(100%+16px)] size-14 rounded-[18px] p-0 shadow-(--elev-pop) max-md:h-14")}>
                  <PlusIcon size={24} />
                </button>
              )}
            </PhoneBar>
          )}
          <Sheet open={more} onOpenChange={setMore}>
            <SheetContent side="left" data-density="comfortable" onOpenAutoFocus={focusWindow} className={cn(look, "w-[300px] gap-0 bg-canvas p-0!")}>
              <SheetTitle className="sr-only">Places</SheetTitle>
              <SheetDescription className="sr-only">Folders, pinned files and storage</SheetDescription>
              {sidebar}
            </SheetContent>
          </Sheet>

          <Sheet open={phone && bell} onOpenChange={setBell}>
            <SheetContent side="bottom" data-density="comfortable" onOpenAutoFocus={focusWindow} className={cn(look, "h-[88svh] gap-0 rounded-t-[20px] p-0!")}>
              <SheetTitle className="sr-only">Activity</SheetTitle>
              <SheetDescription className="sr-only">What others did with your files</SheetDescription>
              <ActivityList activity={activity} onRead={onReadActivity ? read : undefined} onClose={() => setBell(false)} />
            </SheetContent>
          </Sheet>

          {onUpload && (
            <Tray
              ref={tray}
              first={defaultUploads}
              onUpload={onUpload}
              onDone={arrive}
              placeName={placeName}
              onPlace={(id) => go({ view: "files", folder: id })}
              onOpen={openItem}
              onAdd={upload}
            />
          )}
          <Snack note={note} onClose={() => setNote(null)} />
          {drag && <Ghost items={drag.ids.flatMap((id) => byId.get(id) ?? [])} ghost={pointer.ghost} over={drag.over ? (drag.over.startsWith("section:") ? "Add to pinned" : `Move to ${placeName(drag.over === "root" ? undefined : drag.over)}`) : null} />}

          <FileMenu menu={menu} onClose={() => setMenu(null)} back={back} sections={sections} onSections={onSectionsChange ? keep : undefined} />
          <Windows open={open} onClose={() => setOpen(null)} back={back} workspace={workspace} sections={sections} onSections={keep} onInvite={onInvite} linkTo={linkTo} onCreate={create} time={time} place={here} />

          {can.upload && (
            <>
              <input ref={files} type="file" multiple hidden aria-label="Files to upload" onChange={(event) => (void take([...(event.target.files ?? [])], here), (event.target.value = ""))} />
              <input ref={folders} type="file" multiple hidden aria-label="Folder to upload" {...{ webkitdirectory: "" }} onChange={(event) => (void take([...(event.target.files ?? [])], here), (event.target.value = ""))} />
            </>
          )}
        </div>
      </TooltipProvider>
    </KitContext.Provider>
  )
}

function firstWindow(open: StoneFilesOpen | undefined, selected: string[], folder?: string): Window | null {
  const id = selected[0] ?? folder
  if (open === "folder") return { name: "folder", parent: folder }
  if (open === "share" && id) return { name: "share", id }
  if (open === "settings" && id) return { name: "share", id, step: "settings" }
  if (open === "move" && id) return { name: "place", mode: "move", ids: selected }
  if (open === "people") return { name: "invite" }
  return open === "keys" ? { name: "keys" } : null
}

/* Small parts used all over */

/** A name for a button that is only an icon. It stays shut when focus comes back from a menu, or it would take the next click. */
function Tip({ text, keys, side = "bottom", children }: { text: string; keys?: string; side?: "bottom" | "right" | "top"; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        onFocus={(event) => {
          const from = event.relatedTarget as HTMLElement | null
          if (!from || from.closest("[role=menu],[role=dialog]")) event.preventDefault()
        }}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side={side} shortcut={keys} data-density="comfortable" className={cn(look, "rounded-[8px] bg-(--night) px-3 py-2 text-[12px] text-(--night-ink) max-md:hidden")}>
        {text}
      </TooltipContent>
    </Tooltip>
  )
}

const FACES = [
  ["#c8aff0", "#5c2155"],
  ["#3dd3ee", "#05414d"],
  ["#fad24b", "#5c3d04"],
  ["#ffafa5", "#7a1c4b"],
  ["#b4dc19", "#144a38"],
  ["#b4c8e1", "#283750"],
  ["#f9a34b", "#562306"],
]

function Face({ id, size = 32, className }: { id?: string; size?: number; className?: string }) {
  const { people } = useKit()
  const person = id ? people.get(id) : undefined
  const [back, front] = FACES[Math.max(0, [...people.keys()].indexOf(id ?? "")) % FACES.length]
  const box = cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[38%] font-[650] tracking-normal select-none", className)
  // eslint-disable-next-line @next/next/no-img-element -- it runs in any React app
  if (person?.image) return <img src={person.image} alt="" width={size} height={size} className={cn(box, "object-cover")} />
  return (
    <span aria-hidden className={box} style={{ width: size, height: size, background: back, color: front, fontSize: Math.max(9, Math.round(size * 0.38)) }}>
      {initials(person?.name ?? id ?? "?").slice(0, size < 20 ? 1 : 2)}
    </span>
  )
}

const Faces = ({ ids, close }: { ids: string[]; close: boolean }) => (
  <span className="flex">
    {ids.slice(0, 2).map((id, n) => (
      <Face key={id} id={id} className={cn(n > 0 && "ring-2 ring-page", n > 0 && (close ? "-ms-2.5" : "-ms-0.5"))} />
    ))}
  </span>
)

/** A folder: a sheet with a tab, a darker edge at the foot and a mark for whose it is. */
function FolderShape({ kind, className }: { kind?: StoneFilesItem["folder"]; className?: string }) {
  return (
    <svg viewBox="0 0 112 91" aria-hidden className={cn("block shrink-0", className)}>
      <path d="M0 3.5A3.5 3.5 0 0 1 3.5 0H37.5a7 7 0 0 1 6.2 3.7l3.3 6A7 7 0 0 0 53.2 13H108.5a3.5 3.5 0 0 1 3.5 3.5V82a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9Z" fill="var(--folder-edge)" />
      <path d="M0 3.5A3.5 3.5 0 0 1 3.5 0H37.5a7 7 0 0 1 6.2 3.7l3.3 6A7 7 0 0 0 53.2 13H108.5a3.5 3.5 0 0 1 3.5 3.5V80.5a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9Z" fill="var(--folder)" />
      {kind === "team" && (
        <g fill="var(--folder-mark)">
          <path fillRule="evenodd" d="M41 34h21a1.5 1.5 0 0 1 1.5 1.5V68H39.5V35.5A1.5 1.5 0 0 1 41 34Zm6 7.5v2.6h9.5v-2.6Zm0 7v2.6h9.5v-2.6Zm0 7v2.6h9.5v-2.6Z" />
          <rect x="66.5" y="48" width="7" height="20" rx="1" />
        </g>
      )}
      {kind === "member" && (
        <g fill="var(--folder-mark)">
          <circle cx="56" cy="44" r="9" />
          <path d="M40.5 68v-4a10 10 0 0 1 10-10h11a10 10 0 0 1 10 10v4Z" />
        </g>
      )}
    </svg>
  )
}

/** The mark of a file that has no picture. */
function KindMark({ kind, className }: { kind: StoneFilesKind; className?: string }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 3.4, strokeLinecap: "round", strokeLinejoin: "round" } as const
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("shrink-0 text-(--mark)", className)}>
      {kind === "link" && <path {...line} strokeWidth={4} d="M13 33C10 20 16 12 28 12M20.5 6.5L29 12l-5.5 8.5" />}
      {kind === "document" && <path {...line} d="M9 11h22M9 20h22M9 29h13" />}
      {kind === "sheet" && <path {...line} strokeWidth={3} d="M8 9h24v22H8ZM8 16.5h24M8 24h24M17 9v22" />}
      {kind === "slides" && <path {...line} strokeWidth={3} d="M7 9h26v18H7ZM20 27v6M13 33h14" />}
      {kind === "picture" && <path fill="currentColor" fillRule="evenodd" d="M7 9h26v22H7Zm3 17 7-9 5 6 3-3 5 6v-14H10Zm15.5-10a2 2 0 1 0 .01 0Z" />}
      {kind === "video" && <path fill="currentColor" d="M12 7.5v25L33 20Z" />}
      {kind === "folder" && <path fill="currentColor" d="M5 9h11l4 5h15v18H5Z" />}
      {kind === "other" && <path {...line} d="M11 6h12l7 7v21H11ZM22 6v8h8" />}
    </svg>
  )
}

/** The picture of a file, in the shape it has. Null when there is none. */
function useDrawing(item: StoneFilesItem) {
  const { draw } = useKit()
  /* One frame of a video that is not the first one, which is often black. */
  const drawn = draw?.(item, { page: 1, time: item.length ? item.length * 0.2 : undefined })
  if (drawn) return drawn
  if (!item.thumbnail) return null
  if (item.kind === "video") return <video src={item.thumbnail} muted playsInline preload="metadata" className="block size-full object-cover" />
  // eslint-disable-next-line @next/next/no-img-element -- it runs in any React app
  return <img src={item.thumbnail} alt="" draggable={false} className="block size-full object-cover" />
}

function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={cn("absolute inset-0 m-auto", className)}>
      <path d="M3 1.5v13L14 8Z" fill="#141211" stroke="#fff" strokeOpacity=".75" strokeWidth="1.4" strokeLinejoin="round" paintOrder="stroke" />
    </svg>
  )
}

/** A file in the size of the box around it: 24 by 34 in a list, most of a tile, a few in the panel. */
function Thumb({ item, small = false }: { item: StoneFilesItem; small?: boolean }) {
  const drawing = useDrawing(item)
  if (item.kind === "folder") return <FolderShape kind={item.folder} className={small ? "w-7" : "w-1/2"} />
  if (!drawing)
    return (
      <span className={cn("flex items-center justify-center border border-line-strong bg-surface", small ? "size-[21px] rounded-[5px]" : "aspect-square w-[39%] rounded-[6px]")}>
        <KindMark kind={item.kind} className={small ? "size-3.5" : "size-[46%]"} />
      </span>
    )
  const ratio = item.ratio ?? 1
  const box = small ? { width: ratio < 0.7 ? 34 * ratio : 24, aspectRatio: ratio } : { aspectRatio: ratio, ...(ratio < 1 ? { height: "100%" } : { width: "100%" }) }
  return (
    <span aria-hidden className={cn("relative block overflow-hidden bg-surface", small ? "max-h-[34px]" : "shadow-[0_2px_14px_rgb(0_0_0/0.10)]")} style={box}>
      {drawing}
      {item.kind === "video" && <PlayMark className={small ? "size-2.5" : "size-4"} />}
    </span>
  )
}

/** The three newest pictures of a folder, fanned out over each other. */
function Stack({ items }: { items: StoneFilesItem[] }) {
  const spots = [
    { outer: "start-[12%] top-[10%] h-[80%] w-[60%] justify-start", z: "" },
    { outer: "end-[12%] top-[25%] h-[60%] w-[60%] justify-end", z: "" },
    { outer: "start-[32%] top-[15%] h-[55%] w-[50%] justify-center", z: "" },
  ]
  return (
    <span aria-hidden className="absolute inset-0 block">
      {[0, 2, 1].map((n, spot) => items[n] && <StackSheet key={items[n].id} item={items[n]} className={cn(spots[spot].outer, items.length === 1 && "inset-[16%] h-auto w-auto justify-center")} />)}
    </span>
  )
}

function StackSheet({ item, className }: { item: StoneFilesItem; className?: string }) {
  const drawing = useDrawing(item)
  const ratio = item.ratio ?? 1
  return (
    <span className={cn("@container-[size] absolute flex items-center", className)}>
      <span className="relative block overflow-hidden bg-surface shadow-[0_2px_16px_rgb(0_0_0/0.14)]" style={{ aspectRatio: ratio, width: `min(100cqw, ${100 * ratio}cqh)` }}>
        {drawing}
      </span>
    </span>
  )
}

/** What the tiles and the panel can draw as a stack. */
function shown(items: StoneFilesItem[], kit: Pick<Kit, "draw">) {
  return [...items]
    .filter((item) => item.kind !== "folder" && (item.thumbnail || kit.draw?.(item, {})))
    .sort((a, b) => b.modified.localeCompare(a.modified))
    .slice(0, 3)
}

/* The rail */

function Rail({
  covered,
  logo,
  appName,
  unread,
  bell,
  onBell,
  activity,
  onRead,
  apps,
  side,
  onSide,
  onInstallApp,
  onSignOut,
}: {
  covered: boolean
  logo?: React.ReactNode
  appName: string
  unread: number
  bell: boolean
  onBell: (open: boolean) => void
  activity: StoneFilesActivity[]
  onRead?: (ids: string[]) => void
  apps: StoneFilesNavLink[]
  side: boolean | null
  onSide: () => void
  onInstallApp?: () => void
  onSignOut?: () => void
}) {
  const { acts, phone } = useKit()
  const [tree, setTree] = React.useState(false)
  const item = "group/rail flex w-full flex-col items-center gap-1.5 rounded-[10px] outline-none"
  const tile = cn(press, "relative flex size-10 items-center justify-center rounded-[11px] group-hover/rail:bg-hover group-focus-visible/rail:focus-outline")
  const label = "text-[12px] leading-4"
  return (
    <nav inert={covered} aria-label="App" className="relative z-30 flex h-full w-[72px] shrink-0 flex-col items-center border-e border-line-strong bg-canvas pt-[22px] pb-[25px] max-md:hidden">
      <button type="button" aria-label={appName} onClick={() => acts.go({ view: "files" })} className="flex h-[26px] items-center justify-center rounded-[6px] text-ink focus-ring">
        {logo ?? <span className={cn(wide, "text-[15px]")}>{appName.slice(0, 2)}</span>}
      </button>
      <div className="mt-[31px] flex w-full flex-col gap-[15px]">
        <button type="button" className={item} aria-current="page" onClick={() => acts.go({ view: "files" })}>
          <span className={cn(tile, "bg-raised")}>
            <HomeIcon variant="solid" size={18} />
          </span>
          <span className={label}>Home</span>
        </button>
        <Popover open={tree} onOpenChange={setTree}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(item, "text-ink-2 hover:text-ink aria-expanded:text-ink")}>
              <span className={cn(tile, tree && "bg-raised")}>
                <FolderOpenIcon size={18} />
              </span>
              <span className={label}>Folders</span>
            </button>
          </PopoverTrigger>
          <PopoverContent side="right" align="start" sideOffset={-10} data-density="comfortable" aria-label="Folders" className={cn(panel, "w-[320px] p-2")}>
            <p className={cn(wide, "px-3 pt-2 pb-3 text-[16px]")}>Folders</p>
            <FolderTree onPick={(id) => (setTree(false), acts.go({ view: "files", folder: id }))} />
          </PopoverContent>
        </Popover>
        <Popover open={bell && !phone} onOpenChange={onBell}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(item, "text-ink-2 hover:text-ink aria-expanded:text-ink")}>
              <span className={cn(tile, bell && "bg-raised")}>
                <BellIcon size={18} variant={bell ? "solid" : "outline"} />
                {unread > 0 && <Badge>{unread}</Badge>}
              </span>
              <span className={label}>
                Activity{unread > 0 && <span className="sr-only">, {unread} unread</span>}
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent side="right" align="start" sideOffset={-12} data-density="comfortable" aria-label="Activity" className={cn(panel, "flex h-[min(706px,calc(100svh-245px))] min-h-[420px] w-[400px] flex-col overflow-hidden p-0")}>
            <ActivityList activity={activity} onRead={onRead} onClose={() => onBell(false)} />
          </PopoverContent>
        </Popover>
        {apps.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className={cn(item, "text-ink-2 hover:text-ink aria-expanded:text-ink")}>
                <span className={tile}>
                  <NineDots />
                </span>
                <span className={label}>More</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" sideOffset={-10} data-density="comfortable" className={cn(panel, "w-56 p-2")}>
              {apps.map((app) => (
                <DropdownMenuItem key={app.label} asChild className={menuRow}>
                  <a href={safe(app.href) ? app.href : "#"} onClick={(event) => acts.leave(event, app.href)}>
                    {app.icon}
                    {app.label}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <div className="mt-auto flex flex-col items-center text-ink-2 [&_button]:size-10 [&_button]:text-ink-2 [&_button]:hover:text-ink">
        {onInstallApp && (
          <Tip text="Put it on your computer" side="right">
            <button type="button" aria-label="Put it on your computer" className={icon} onClick={onInstallApp}>
              <MonitorIcon size={18} />
            </button>
          </Tip>
        )}
        <Tip text="Keyboard shortcuts" keys="?" side="right">
          <button type="button" aria-label="Keyboard shortcuts" className={cn(icon, "mt-[3px]")} onClick={() => acts.window({ name: "keys" })}>
            <CircleHelpIcon size={18} />
          </button>
        </Tip>
        <Tip text={side === false ? "Show the sidebar" : "Show or hide the sidebar"} side="right">
          <button type="button" aria-label="Sidebar" aria-pressed={side ?? undefined} className={cn(icon, "mt-1.5")} onClick={onSide}>
            <PanelLeftIcon size={18} />
          </button>
        </Tip>
        <Account side="right" onSignOut={onSignOut} />
      </div>
    </nav>
  )
}

/** Who is signed in, and the way out. In the rail, and at the top of a phone. */
function Account({ side, onSignOut }: { side: "right" | "bottom"; onSignOut?: () => void }) {
  const { me, people, acts } = useKit()
  const person = me ? people.get(me) : undefined
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={`Account of ${person?.name ?? "you"}`} className={cn("flex shrink-0 items-center justify-center rounded-[14px] focus-ring", side === "right" ? "mt-1" : "size-10 md:hidden")}>
          <Face id={me} size={side === "right" ? 32 : 36} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align="end" sideOffset={6} data-density="comfortable" className={cn(panel, "w-60 p-2")}>
        <div className="flex items-center gap-3 px-3 py-2">
          <Face id={me} size={36} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{person?.name ?? "You"}</span>
            <span className="block truncate text-[12px] text-ink-2">{person?.email}</span>
          </span>
        </div>
        <DropdownMenuSeparator className="-mx-2 my-2" />
        <DropdownMenuItem className={cn(menuRow, "max-md:min-h-11")} onSelect={() => acts.window({ name: "keys" })}>
          <CircleHelpIcon />
          Keyboard shortcuts
        </DropdownMenuItem>
        {onSignOut && (
          <DropdownMenuItem className={cn(menuRow, "max-md:min-h-11")} onSelect={onSignOut}>
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span aria-hidden className="absolute -end-[5px] -top-[5px] flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-(--badge) px-1 text-[10.5px] leading-none font-semibold text-white">
    {children}
  </span>
)

const NineDots = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden fill="currentColor">
    {[2, 8, 14].flatMap((y) => [2, 8, 14].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" />))}
  </svg>
)

/** Every folder, each level one step in. Goes to one, and takes what is dropped on it. */
function FolderTree({ onPick }: { onPick: (id?: string) => void }) {
  const { inside } = useKit()
  const [shut, setShut] = React.useState<string[]>([])
  const level = (parent: string | undefined, depth: number): React.ReactNode =>
    sorted(inside(parent), { by: "name", up: true })
      .filter((item) => item.kind === "folder")
      .map((item) => {
        const has = inside(item.id).some((child) => child.kind === "folder")
        const open = !shut.includes(item.id)
        return (
          <li key={item.id}>
            <div className={cn(press, "flex items-center rounded-[8px] hover:bg-hover")} style={{ paddingInlineStart: depth * 18 }}>
              {has ? (
                <button type="button" aria-label={`${open ? "Close" : "Open"} ${item.name}`} aria-expanded={open} onClick={() => setShut(open ? [...shut, item.id] : shut.filter((id) => id !== item.id))} className="flex size-8 shrink-0 items-center justify-center rounded-[8px] text-ink-2 focus-ring-inset">
                  <ChevronDownIcon play="none" size={14} className={cn("transition-transform duration-200", !open && "-rotate-90 rtl:rotate-90")} />
                </button>
              ) : (
                <span className="w-8 shrink-0" />
              )}
              <button type="button" onClick={() => onPick(item.id)} className="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-[8px] pe-3 text-start focus-ring-inset">
                <FolderShape kind={item.folder} className="w-5" />
                <span className="truncate">{item.name}</span>
              </button>
            </div>
            {has && open && <ul>{level(item.id, depth + 1)}</ul>}
          </li>
        )
      })
  return <ul className="max-h-[420px] overflow-y-auto">{level(undefined, 0)}</ul>
}

/** One line of what happened, with a button to the file. */
function ActivityList({ activity, onRead, onClose }: { activity: StoneFilesActivity[]; onRead?: (ids: string[]) => void; onClose: () => void }) {
  const { me, people, byId, now, acts } = useKit()
  const others = [...activity].filter((one) => one.by !== me).sort((a, b) => b.at.localeCompare(a.at))
  const groups = [
    { label: "Unread", list: others.filter((one) => one.unread) },
    { label: "Read", list: others.filter((one) => !one.unread) },
  ].filter((group) => group.list.length)
  return (
    <>
      <h2 className={cn(wide, "flex h-[57px] shrink-0 items-center border-b border-line px-4 text-[16px]")}>Activity</h2>
      <div tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none">
        {!groups.length && <p className="px-4 py-12 text-center text-ink-2">When someone opens, changes or comments on your files, it shows here.</p>}
        {groups.map((group) => (
          <section key={group.label} aria-label={group.label} className="border-b border-line px-4 pt-3 pb-5 last:border-b-0">
            <div className="flex h-8 items-center justify-between">
              <h3 className="font-semibold">{group.label}</h3>
              {group.label === "Unread" && onRead && (
                <button type="button" className={quiet} onClick={() => onRead(group.list.map((one) => one.id))}>
                  <CircleCheckIcon />
                  Mark all as read
                </button>
              )}
            </div>
            <ul className="flex flex-col gap-8 pt-7 ps-4">
              {group.list.map((one) => {
                const item = one.file ? byId.get(one.file) : undefined
                return (
                  <li key={one.id} className="flex gap-4">
                    <Face id={one.by} />
                    <div className="min-w-0 flex-1 leading-[22px]">
                      <p>
                        <b className="font-semibold">{people.get(one.by)?.name ?? "Someone"}</b> {one.action} <b className="font-semibold break-words">{item?.name}</b>
                      </p>
                      {one.note && <p className="mt-3 rounded-[12px] border border-line-strong px-3 py-3 text-ink-2">{one.note}</p>}
                      {item && !item.deleted && (
                        <button
                          type="button"
                          className={cn(lined, "mt-2.5 bg-transparent")}
                          onClick={() => {
                            if (one.unread) onRead?.([one.id])
                            onClose()
                            acts.open(item.id)
                            if (one.note) acts.info("comments")
                          }}
                        >
                          Open
                        </button>
                      )}
                      <p className="mt-3 text-[12px] leading-4 text-ink-2">{ago(one.at, now)}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

/* The sidebar */

function Sidebar({
  place,
  workspace,
  members,
  links,
  sections,
  onSections,
  starred,
  over,
  storage,
  steps,
  onInvite,
}: {
  place: Place
  workspace: string
  members: number
  links: StoneFilesNavLink[]
  sections: StoneFilesSection[]
  onSections?: (sections: StoneFilesSection[]) => void
  starred: StoneFilesItem[]
  over: string | null
  storage?: { total: number; used: number; href?: string }
  steps: { label: string; done: boolean; href?: string }[]
  onInvite?: () => void
}) {
  const { byId, acts, can } = useKit()
  const [shut, setShut] = React.useState<string[]>([])
  const [naming, setNaming] = React.useState<string | null>(null)
  const [setup, setSetup] = React.useState(false)
  const after = useAfter()
  const row = cn(press, "flex h-9 w-full items-center gap-2.5 rounded-[10px] px-[18px] text-start text-ink-2 select-none hover:bg-hover hover:text-ink focus-ring aria-[current=page]:bg-raised aria-[current=page]:text-ink max-md:h-11")
  const at = place.view
  const done = steps.filter((step) => step.done).length
  const next = steps.find((step) => !step.done)
  const groups = [{ id: "", name: "Starred", items: starred.map((item) => item.id) }, ...sections]
  const change = (id: string, values: Partial<StoneFilesSection>) => onSections?.(sections.map((section) => (section.id === id ? { ...section, ...values } : section)))
  return (
    <div className="flex h-full w-[228px] flex-col border-e border-line-strong bg-canvas max-md:w-full max-md:border-e-0">
      <div className="flex h-[71px] shrink-0 items-start pt-[23px] ps-9 pe-2 max-md:pe-14">
        <p className={cn(wide, "min-w-0 flex-1 truncate text-[16px] leading-8")}>{workspace}</p>
        {onInvite && (
          <Tip text="Invite people">
            <button type="button" aria-label={`${members} people. Invite more`} onClick={onInvite} className={cn(press, "flex h-8 shrink-0 items-center gap-2 rounded-full border border-line-field px-3 text-[12px] font-medium text-ink-2 hover:bg-hover hover:text-ink focus-ring max-md:h-10")}>
              {members}
              <UserPlusIcon size={15} />
            </button>
          </Tip>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-4">
        <nav aria-label="Places">
          <button type="button" className={row} aria-current={at === "files" ? "page" : undefined} data-drop="root" data-over={over === "root" || undefined} onClick={() => acts.go({ view: "files" })}>
            <BlocksMark solid={at === "files"} />
            <span className="ps-px">All files</span>
          </button>
          <button type="button" className={row} aria-current={at === "shared" ? "page" : undefined} onClick={() => acts.go({ view: "shared" })}>
            <UsersIcon variant={at === "shared" ? "solid" : "outline"} />
            Shared
          </button>
          <button type="button" className={row} aria-current={at === "deleted" ? "page" : undefined} onClick={() => acts.go({ view: "deleted" })}>
            <TrashIcon variant={at === "deleted" ? "solid" : "outline"} />
            Deleted files
          </button>
          {links.map((link) => (
            <a key={link.label} href={safe(link.href) ? link.href : "#"} onClick={(event) => acts.leave(event, link.href)} className={row}>
              {link.icon}
              {link.label}
              {!!link.count && <span className="-ms-0.5 flex size-4 items-center justify-center rounded-full bg-(--dot) text-[10px] leading-none font-semibold text-white">{link.count}</span>}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex h-9 items-center justify-between ps-[18px] pe-3">
          <h2 className="text-[12px] font-semibold">Pinned</h2>
          {onSections && (
            <Tip text="Add a section">
              <button
                type="button"
                aria-label="Add a section"
                className={cn(icon, "size-7 max-md:size-10")}
                onClick={() => {
                  const id = newId("section")
                  onSections([...sections, { id, name: "Untitled", items: [] }])
                  setNaming(id)
                }}
              >
                <PlusIcon size={14} />
              </button>
            </Tip>
          )}
        </div>
        {groups.map((group) => {
          const open = !shut.includes(group.id)
          const list = group.items.flatMap((id) => {
            const item = byId.get(id)
            return item && !item.deleted ? item : []
          })
          return (
            <section key={group.id} aria-label={group.name} data-drop={group.id ? `section:${group.id}` : undefined} data-over={over === `section:${group.id}` || undefined} className="mt-[5px] rounded-[10px] data-over:bg-pick data-over:shadow-[inset_0_0_0_2px_var(--pick-line)]">
              <div className={cn(press, "group/section -mx-px flex h-9 items-center rounded-[10px] pe-3 text-ink-2 hover:bg-raised hover:text-ink focus-within:text-ink max-md:h-11")}>
                {naming === group.id && group.id ? (
                  <NameField
                    name={group.name}
                    label="Name of the section"
                    className="ms-3 h-7 text-[12px] font-semibold"
                    onDone={(name) => {
                      setNaming(null)
                      if (name && name !== group.name) change(group.id, { name })
                    }}
                  />
                ) : (
                  <button type="button" aria-expanded={open} onClick={() => setShut(open ? [...shut, group.id] : shut.filter((id) => id !== group.id))} className="flex h-full min-w-0 flex-1 items-center gap-1.5 rounded-[10px] ps-1.5 text-start focus-ring">
                    <ChevronDownIcon play="none" size={13} className={cn("shrink-0 transition-transform duration-200", !open && "-rotate-90 rtl:rotate-90")} />
                    <span className="truncate text-[12px] font-semibold">{group.name}</span>
                  </button>
                )}
                {group.id && onSections && naming !== group.id && (
                  <span className="flex opacity-0 group-focus-within/section:opacity-100 group-hover/section:opacity-100 has-aria-expanded:opacity-100 max-md:opacity-100">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button type="button" aria-label={`More for ${group.name}`} className={cn(icon, "size-6 max-md:size-10")}>
                          <MoreIcon size={14} className="rotate-90" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" data-density="comfortable" className={cn(panel, "min-w-40 p-2")} onCloseAutoFocus={after.closed}>
                        <DropdownMenuItem className={menuRow} onSelect={() => after.run(() => setNaming(group.id))}>
                          <PencilIcon />
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem className={menuRow} onSelect={() => onSections(sections.filter((section) => section.id !== group.id))}>
                          <TrashIcon />
                          Remove section
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <button type="button" aria-label={`Add to ${group.name}`} className={cn(icon, "size-6 max-md:size-10")} onClick={() => acts.window({ name: "pick", section: group.id })}>
                      <PlusIcon size={14} />
                    </button>
                  </span>
                )}
              </div>
              <Fold open={open}>
                {list.map((item) => (
                  <div key={item.id} className="group/pin relative">
                    <button type="button" data-drop={item.kind === "folder" && can.move ? item.id : undefined} data-over={over === item.id || undefined} onClick={() => acts.open(item.id)} className={cn(row, "h-[34px] gap-3 data-over:bg-pick data-over:text-ink data-over:shadow-[inset_0_0_0_2px_var(--pick-line)]", group.id && onSections && "pe-8")}>
                      {item.kind === "folder" ? <FolderShape kind={item.folder} className="-ms-0.5 w-5" /> : <KindMark kind={item.kind} className="-ms-0.5 size-5" />}
                      <span className="truncate">{base(item)}</span>
                    </button>
                    {group.id && onSections && (
                      <button type="button" aria-label={`Take ${item.name} out of ${group.name}`} onClick={() => change(group.id, { items: group.items.filter((id) => id !== item.id) })} className={cn(icon, "absolute end-1 top-[5px] size-6 opacity-0 group-hover/pin:opacity-100 focus-visible:opacity-100 max-md:top-0.5 max-md:size-10 max-md:opacity-100")}>
                        <XIcon size={13} />
                      </button>
                    )}
                  </div>
                ))}
                {!list.length && <p className="px-[18px] pt-0.5 pb-3 text-ink-2">{group.id ? "Nothing here yet. Drop a file on it." : "Star a file to keep it here."}</p>}
              </Fold>
            </section>
          )
        })}
      </div>
      <div className="flex shrink-0 flex-col gap-2 px-3 pb-1.5 max-md:pb-6">
        {storage && <Storage {...storage} />}
        {steps.length > 0 && (
          <div className="rounded-[12px] bg-(--night) text-(--night-ink)">
            <Fold open={setup}>
              <ul className="px-4 pt-3">
                {steps.map((step) => (
                  <li key={step.label}>
                    <a href={step.href && safe(step.href) ? step.href : undefined} onClick={(event) => step.href && acts.leave(event, step.href)} className={cn("flex min-h-8 items-center gap-2.5 rounded-[6px] text-[13px] focus-ring", step.href && "hover:underline", step.done && "text-(--night-ink-2)")}>
                      {step.done ? <CircleCheckIcon variant="solid" play="none" /> : <span className="mx-px size-3.5 rounded-full border-[1.5px] border-(--night-edge)" />}
                      {step.label}
                      <span className="sr-only">{step.done ? ", done" : ", not done"}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Fold>
            <button type="button" aria-expanded={setup} onClick={() => setSetup(!setup)} className="flex h-[57px] w-full items-center gap-3 rounded-[12px] ps-4 pe-[18px] text-start focus-ring">
              <RocketIcon size={17} className="shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[13px] leading-4 font-semibold whitespace-nowrap">
                  Get started
                  <span className="rounded-full bg-(--night-2) px-1.5 text-[12px] leading-[18px]">{Math.round((done / steps.length) * 100)}%</span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] leading-4 text-(--night-ink)">{next?.label ?? "All done"}</span>
              </span>
              <ChevronUpIcon play="none" size={14} className={cn("transition-transform duration-200", setup && "rotate-180")} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Storage({ used, total, href }: { used: number; total: number; href?: string }) {
  const { acts } = useKit()
  const part = Math.min(1, total ? used / total : 0)
  const full = part > 0.9
  const inside = (
    <>
      <span className="relative flex size-7 shrink-0 items-center justify-center">
        <svg viewBox="0 0 28 28" aria-hidden className="absolute inset-0 -rotate-90">
          <circle cx="14" cy="14" r="12.5" fill="none" stroke="var(--store-track)" strokeWidth="2.5" />
          <circle cx="14" cy="14" r="12.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray={`${Math.max(1, part * 100)} 100`} className="transition-[stroke-dasharray] duration-400" />
        </svg>
        <ClockIcon play="none" size={13} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] leading-4 font-semibold">{full ? "Almost full" : "Team storage"}</span>
        <span className="mt-0.5 block truncate text-[11px] leading-4">
          {sizeOf(used)} of {sizeOf(total)}
        </span>
      </span>
      {href && <ArrowUpRightIcon size={15} className="shrink-0" />}
    </>
  )
  const card = cn("flex h-[61px] items-center gap-2.5 rounded-[12px] ps-3.5 pe-[18px]", full ? "bg-danger/12 text-danger-ink" : "bg-(--store) text-(--store-ink)")
  if (!href || !safe(href)) return <div className={card}>{inside}</div>
  return (
    <a href={href} onClick={(event) => acts.leave(event, href)} className={cn(card, press, "hover:opacity-90 focus-ring")}>
      {inside}
    </a>
  )
}

/** Opens and closes by height, and takes what is shut out of reach. */
const Fold = ({ open, children }: { open: boolean; children: React.ReactNode }) => (
  <div inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.8,0,0.2,1)] motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
    <div className="min-h-0 overflow-hidden">{children}</div>
  </div>
)

const BlocksMark = ({ solid: filled }: { solid: boolean }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={filled ? 0 : 1} className="shrink-0">
    <path d="M2.5 3H7.5V8.5H2.5ZM2.5 11H7.5V13.5H2.5ZM10 3H13.5V5H10ZM10 7.5H13.5V13.5H10Z" />
  </svg>
)

/* The bar at the top, and what makes new things */

type Upload = { files: () => void; folder: () => void }

function TopBar({
  newMenu,
  search,
  query,
  onQuery,
  scope,
  onEverywhere,
  onInvite,
  onSignOut,
  small,
}: {
  newMenu: React.ReactNode
  search: React.RefObject<HTMLInputElement | null>
  query: string
  onQuery: (query: string) => void
  scope?: StoneFilesItem
  onEverywhere: () => void
  onInvite?: () => void
  onSignOut?: () => void
  small: boolean
}) {
  const id = React.useId()
  return (
    <div className="relative z-10 flex h-[71px] shrink-0 items-start gap-4 px-10 pt-[15px] max-lg:px-6 max-md:h-16 max-md:items-center max-md:gap-3 max-md:px-4 max-md:pt-0">
      {newMenu}
      <div role="search" className={cn(press, "flex h-10 min-w-0 flex-1 items-center rounded-[12px] border border-line-field bg-field ps-4 pe-2 hover:border-ink-2 has-[input:focus-visible]:border-ink has-[input:focus-visible]:shadow-[0_0_0_3px_var(--focus)] max-md:h-11")}>
        <SearchIcon size={16} className="shrink-0 text-ink-2" />
        {scope && (
          <span className="ms-2 inline-flex h-6 shrink-0 items-center gap-2 rounded-full bg-fill ps-2.5 pe-1.5">
            <FolderIcon size={13} />
            <span className="sr-only">Only in {scope.name}</span>
            <Tip text="Look in all files">
              <button type="button" aria-label="Look in all files" onClick={onEverywhere} className="relative inline-flex size-4 items-center justify-center rounded-full after:absolute after:-inset-2 hover:bg-hover focus-ring">
                <XIcon size={12} />
              </button>
            </Tip>
          </span>
        )}
        <label htmlFor={id} className="sr-only">
          Search files
        </label>
        <input
          ref={search}
          id={id}
          value={query}
          placeholder="Search"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          onChange={(event) => onQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault()
              if (query) onQuery("")
              else event.currentTarget.blur()
            }
            if (event.key === "ArrowDown" || event.key === "Enter") {
              const first = event.currentTarget.closest("main")?.querySelector<HTMLElement>("[data-id]")
              if (first) event.preventDefault()
              first?.focus()
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent ps-1.5 text-[15px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"
        />
        {query && (
          <button type="button" aria-label="Clear the search" onClick={() => (onQuery(""), search.current?.focus())} className={cn(icon, "size-7 rounded-full max-md:size-9")}>
            <XIcon size={14} />
          </button>
        )}
      </div>
      {onInvite &&
        (small ? (
          <Tip text="Invite members">
            <button type="button" aria-label="Invite members" onClick={onInvite} className={cn(icon, "size-10 max-md:hidden")}>
              <UserPlusIcon size={18} />
            </button>
          </Tip>
        ) : (
          <button type="button" onClick={onInvite} className={cn(quiet, "h-10 gap-1 rounded-[12px] px-3 text-[16px] max-lg:hidden")}>
            <UserPlusIcon size={18} />
            Invite members
          </button>
        ))}
      <Account side="bottom" onSignOut={onSignOut} />
    </div>
  )
}

const nightRow = cn(wide, "mx-2 min-h-[36.5px] gap-3 rounded-[8px] px-3 text-[14px] text-(--night-ink) focus:bg-(--night-2) data-[state=open]:bg-(--night-2) [&_svg]:text-(--night-ink)")

function NewMenu({ open, onOpen, upload, onMake, onFolder, onLink }: { open: boolean; onOpen: (open: boolean) => void; upload?: Upload; onMake: (kind: StoneFilesKind, name: string) => void; onFolder: () => void; onLink: () => void }) {
  const { phone } = useKit()
  const after = useAfter()
  const makes: { label: string; icon: React.ReactNode; run: () => void }[] = [
    { label: "Folder", icon: <FolderIcon />, run: onFolder },
    { label: "Document", icon: <FileTextIcon />, run: () => onMake("document", "Untitled.docx") },
    { label: "Presentation", icon: <MonitorIcon />, run: () => onMake("slides", "Untitled.pptx") },
    { label: "Spreadsheet", icon: <TableIcon />, run: () => onMake("sheet", "Untitled.xlsx") },
    { label: "Web shortcut", icon: <GlobeIcon />, run: onLink },
  ]
  if (phone)
    return (
      <Sheet open={open} onOpenChange={onOpen}>
        <SheetContent side="bottom" data-density="comfortable" onCloseAutoFocus={after.closed} className={cn(look, "gap-0 rounded-t-[20px] bg-(--night) p-0 pb-6! text-(--night-ink)")} showCloseButton={false}>
          <SheetTitle className={cn(wide, "px-5 pt-5 pb-3 text-[16px]")}>New</SheetTitle>
          <SheetDescription className="sr-only">Make something here, or add files from this phone</SheetDescription>
          {[...makes, ...(upload ? [{ label: "Upload files", icon: <UploadIcon />, run: upload.files }] : [])].map((one) => (
            <button key={one.label} type="button" onClick={() => (after.run(one.run), onOpen(false))} className={cn(wide, "flex h-12 items-center gap-4 px-5 text-[15px] active:bg-(--night-2) focus-ring-inset")}>
              {one.icon}
              {one.label}
            </button>
          ))}
        </SheetContent>
      </Sheet>
    )
  return (
    <DropdownMenu open={open} onOpenChange={onOpen}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={cn(solid, "w-[89px] gap-[13px] px-0 pe-0.5")}>
          <PlusIcon size={16} />
          New
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={-32}
        data-density="comfortable"
        onCloseAutoFocus={after.closed}
        className={cn(look, "w-[300px] rounded-[12px] border-0 bg-(--night) p-0 pb-2 text-(--night-ink)")}
      >
        <DropdownMenuItem aria-label="Close" className="ms-2 mt-2 size-8 justify-center rounded-[8px] p-0 focus:bg-(--night-2) [&_svg]:text-(--night-ink)">
          <XIcon />
        </DropdownMenuItem>
        <DropdownMenuLabel className="px-5 pt-3 pb-1.5 font-normal text-(--night-ink-2)">Create</DropdownMenuLabel>
        {makes.map((one) => (
          <DropdownMenuItem key={one.label} className={nightRow} onSelect={() => after.run(one.run)}>
            {one.icon}
            {one.label}
          </DropdownMenuItem>
        ))}
        {upload && (
          <>
            <DropdownMenuSeparator className="mx-0 my-2 bg-(--night-line)" />
            <DropdownMenuLabel className="px-5 pt-1.5 pb-1.5 font-normal text-(--night-ink-2)">Add</DropdownMenuLabel>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className={nightRow}>
                <UploadIcon />
                Upload
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent sideOffset={8} alignOffset={-8} data-density="comfortable" className={cn(look, "w-[260px] rounded-[12px] border-0 bg-(--night) p-0 py-2 text-(--night-ink)")}>
                <DropdownMenuItem className={nightRow} onSelect={() => after.run(upload.files)}>
                  <FileUpIcon />
                  Files
                </DropdownMenuItem>
                <DropdownMenuItem className={nightRow} onSelect={() => after.run(upload.folder)}>
                  <FolderIcon />
                  Folder
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function UploadMenu({ upload, children }: { upload: Upload; children: React.ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="start" data-density="comfortable" className={cn(panel, "min-w-40 p-2")}>
        <DropdownMenuItem className={menuRow} onSelect={upload.files}>
          <FileUpIcon />
          Files
        </DropdownMenuItem>
        <DropdownMenuItem className={menuRow} onSelect={upload.folder}>
          <FolderIcon />
          Folder
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Where you are, and what you can do there. */
function Heading({
  place,
  folder,
  over,
  small,
  upload,
  onInstallApp,
  onInvite,
  suggested,
  onSuggested,
  hidden,
  found,
  query,
  scope,
}: {
  place: Place
  folder?: StoneFilesItem
  over: string | null
  small: boolean
  upload?: Upload
  onInstallApp?: () => void
  onInvite?: () => void
  suggested?: boolean
  onSuggested: (show: boolean) => void
  hidden: boolean
  found: number
  query: string
  scope?: StoneFilesItem
}) {
  const { acts, can, path, accessOf, people } = useKit()
  const h1 = cn(wide, "min-w-0 truncate text-[22px] leading-8 tracking-[0.005em]")
  if (hidden)
    return (
      <header className="pt-2 pb-7">
        <p className="leading-5 text-ink-2" role="status">
          {found} {found === 1 ? "result" : "results"} in {scope?.name ?? "all files"}
        </p>
        <h1 className={h1}>Results for &quot;{query.trim()}&quot;</h1>
      </header>
    )
  if (place.view === "shared")
    return (
      <header className="pt-3.5 pb-6">
        <h1 className={cn(h1, "text-[24px]")}>Shared</h1>
        <p className="mt-3 text-ink-2">Everything someone else can open, and who that is.</p>
      </header>
    )
  const crumbs = path(folder?.id).slice(0, -1)
  const access = folder ? accessOf(folder).map((one) => one.person) : [...people.keys()]
  const crumb = "-mx-1.5 max-w-[220px] truncate rounded-[6px] px-1.5 text-ink-2 hover:text-ink hover:underline focus-ring data-over:bg-pick data-over:text-ink data-over:shadow-[inset_0_0_0_2px_var(--pick-line)] max-md:py-2.5"
  return (
    <header className={cn("@container", folder ? "pt-2 pb-11 max-md:pb-6" : "pt-3.5 pb-[26px]")}>
      {folder && (
        <nav aria-label="Path">
          <ol className="flex h-5 items-center gap-2 text-ink-2 max-md:h-10">
            <li className="contents">
              <button type="button" data-drop="root" data-over={over === "root" || undefined} className={crumb} onClick={() => acts.go({ view: "files" })}>
                All files
              </button>
            </li>
            {crumbs.map((one) => (
              <li key={one.id} className="flex min-w-0 items-center gap-2">
                <span aria-hidden>/</span>
                <button type="button" data-drop={one.id} data-over={over === one.id || undefined} className={crumb} onClick={() => acts.go({ view: "files", folder: one.id })}>
                  {one.name}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className={cn("flex items-center gap-2", folder && "mt-1.5")}>
        <h1 className={h1}>{folder?.name ?? "All files"}</h1>
        {folder ? (
          <Tip text="More for this folder">
            <button
              type="button"
              aria-label={`More for ${folder.name}`}
              aria-haspopup="menu"
              className={cn(icon, "-ms-0.5")}
              onClick={(event) => {
                const box = event.currentTarget.getBoundingClientRect()
                acts.menu([folder.id], { x: box.left, y: box.bottom + 4, from: event.currentTarget })
              }}
            >
              <SettingsIcon size={17} />
            </button>
          </Tip>
        ) : (
          suggested !== undefined && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="What this page shows" className={cn(icon, "-ms-0.5")}>
                  <SettingsIcon size={17} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" data-density="comfortable" className={cn(panel, "p-2")}>
                <DropdownMenuCheckboxItem checked={suggested} onCheckedChange={onSuggested} className={menuRow}>
                  Show suggested files
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        )}
        <div className="ms-auto flex shrink-0 items-center gap-2 max-md:hidden">
          {upload && (
            <UploadMenu upload={upload}>
              <button type="button" className={quiet}>
                <UploadIcon size={17} />
                <span className="max-[1023px]:@max-[560px]:sr-only">Upload</span>
                <ChevronDownIcon size={14} className="-me-1" />
              </button>
            </UploadMenu>
          )}
          {can.create && (
            <button type="button" className={quiet} onClick={() => acts.window({ name: "folder", parent: folder?.id })}>
              <FolderPlusIcon size={17} />
              <span className="@max-[600px]:sr-only">{folder ? "New folder" : "New team folder"}</span>
            </button>
          )}
          {onInstallApp && !small && (
            <button type="button" className={cn(quiet, "@max-[840px]:hidden")} onClick={onInstallApp}>
              <MonitorIcon size={17} />
              Install app
            </button>
          )}
          {folder && can.link && (
            <Tip text="Copy the link">
              <button type="button" aria-label={`Copy the link to ${folder.name}`} className={cn(quiet, "w-8 px-0")} onClick={() => acts.copyLink(folder.id)}>
                <LinkIcon size={17} />
              </button>
            </Tip>
          )}
          {folder && can.update && (
            <button type="button" className={solid} onClick={() => acts.window({ name: "share", id: folder.id })}>
              {!small && <ShareIcon size={17} />}
              Share folder
            </button>
          )}
          {!small && (
            <span className={cn("flex items-center @max-[760px]:hidden", folder ? "ms-px" : "-ms-[3px]")}>
              <Faces ids={access} close={!folder} />
              {folder
                ? can.update && (
                    <Tip text="Who can open it">
                      <button type="button" aria-label={`Who can open ${folder.name}, ${access.length} people`} className={cn(icon, "-ms-0.5 rounded-[38%] bg-fill")} onClick={() => acts.window({ name: "share", id: folder.id })}>
                        <UsersIcon size={17} />
                      </button>
                    </Tip>
                  )
                : onInvite && (
                    <Tip text="Invite people">
                      <button type="button" aria-label="Invite people" className={cn(icon, "ms-[11px] rounded-full border border-line-field")} onClick={onInvite}>
                        <PlusIcon size={18} />
                      </button>
                    </Tip>
                  )}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

/** A row of cards that scrolls sideways, with a soft edge where there is more. */
function Suggested({ ids, show, onShow }: { ids: string[]; show: boolean; onShow: (show: boolean) => void }) {
  const { byId, acts, path } = useKit()
  const strip = React.useRef<HTMLUListElement>(null)
  const [ends, setEnds] = React.useState({ start: true, end: false })
  const items = ids.flatMap((id) => {
    const item = byId.get(id)
    return item && !path(id).some((one) => one.deleted) ? item : []
  })
  const look = React.useCallback(() => {
    const box = strip.current
    if (!box) return
    const at = Math.abs(box.scrollLeft)
    const next = { start: at < 4, end: at + box.clientWidth > box.scrollWidth - 4 }
    setEnds((was) => (was.start === next.start && was.end === next.end ? was : next))
  }, [])
  React.useEffect(() => {
    look()
    const size = new ResizeObserver(look)
    if (strip.current) size.observe(strip.current)
    return () => size.disconnect()
  }, [look, show])
  const step = (way: 1 | -1) => {
    const rtl = strip.current && getComputedStyle(strip.current).direction === "rtl" ? -1 : 1
    strip.current?.scrollBy({ left: way * rtl * 648, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  if (!items.length) return null
  return (
    <section aria-label="You may need these" className={show ? "pb-[42px] max-md:pb-6" : "pb-5"}>
      <div className="flex h-6 items-center gap-2">
        <h2 className="font-semibold text-ink-2">You may need these</h2>
        <Tip text={show ? "Hide these" : "Show these"}>
          <button type="button" aria-label="Suggested files" aria-pressed={show} onClick={() => onShow(!show)} className={cn(icon, "size-7 text-ink-2")}>
            {show ? <EyeIcon size={17} /> : <EyeOffIcon size={17} />}
          </button>
        </Tip>
        {show && !(ends.start && ends.end) && (
          <span className="ms-auto flex pe-0.5 max-md:hidden">
            <button type="button" aria-label="Back" disabled={ends.start} onClick={() => step(-1)} className={cn(icon, "size-7 disabled:text-ink-3 disabled:opacity-60")}>
              <ChevronLeftIcon size={14} className="rtl:-scale-x-100" />
            </button>
            <button type="button" aria-label="More" disabled={ends.end} onClick={() => step(1)} className={cn(icon, "size-7 disabled:text-ink-3 disabled:opacity-60")}>
              <ChevronRightIcon size={14} className="rtl:-scale-x-100" />
            </button>
          </span>
        )}
      </div>
      <Fold open={show}>
        <ul
          ref={strip}
          onScroll={look}
          className={cn(
            "flex snap-x scroll-px-1 gap-6 overflow-x-auto px-[3px] pt-5 pb-1 [scrollbar-width:none] max-md:-mx-4 max-md:scroll-px-4 max-md:gap-3 max-md:px-4 max-md:pt-3",
            !ends.end && "[mask-image:linear-gradient(to_right,#000_calc(100%-64px),transparent)] rtl:[mask-image:linear-gradient(to_left,#000_calc(100%-64px),transparent)] max-md:[mask-image:none]"
          )}
        >
          {items.map((item) => (
            <li key={item.id} className="shrink-0 snap-start">
              <button type="button" onClick={() => acts.open(item.id)} className={cn(press, "flex h-[72px] w-[300px] items-center gap-[17px] rounded-[12px] bg-fill ps-[21px] pe-4 text-start hover:bg-hover focus-ring-inset max-md:w-[248px] max-md:ps-4")}>
                <span className="flex w-[30px] shrink-0 justify-center">{item.kind === "folder" ? <FolderShape kind={item.folder} className="w-[30px]" /> : <Thumb item={item} small />}</span>
                <span className="min-w-0">
                  <span className="block truncate">{base(item)}</span>
                  <span className="block truncate text-[12px] leading-[22px] text-ink-2">
                    {item.kind === "folder" ? "Folder" : typeOf(item)} • {path(item.id).at(-2)?.name ?? "All files"}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Fold>
    </section>
  )
}

/** The pills and the view, or what you can do with the files that are picked. */
function Tools({
  place,
  filter,
  onFilter,
  found,
  kinds,
  onKinds,
  endings,
  onEndings,
  chosen,
  onClear,
  shape,
  onShape,
  sort,
  onSort,
  columns,
  onColumns,
  panel: panelOpen,
  onPanel,
}: {
  place: Place
  filter?: "recents" | "starred" | null
  onFilter: (filter: "recents" | "starred" | null) => void
  found: StoneFilesItem[]
  kinds: StoneFilesKind[]
  onKinds: (kinds: StoneFilesKind[]) => void
  endings: string[]
  onEndings: (endings: string[]) => void
  chosen: string[]
  onClear: () => void
  shape: StoneFilesLayout
  onShape: (shape: StoneFilesLayout) => void
  sort: Sort
  onSort: (sort: Sort) => void
  columns: StoneFilesColumn[]
  onColumns: (columns: StoneFilesColumn[]) => void
  panel: boolean
  onPanel: () => void
}) {
  const { acts, can } = useKit()
  const types = [...new Set(found.map((item) => item.kind))]
  const names = [...new Set(found.filter((item) => item.kind !== "folder").map(ending).filter(Boolean))].sort()
  const top = place.view === "files" && !place.folder && !filter
  return (
    <div className={cn("flex min-h-8 items-start justify-between gap-3", top && "mb-1")}>
      <div className={cn("-m-1 flex min-w-0 gap-2 overflow-x-auto p-1 [scrollbar-width:none] max-md:-mx-4 max-md:px-4", chosen.length > 0 && !top && "md:-translate-y-1.5")}>
        {chosen.length ? (
          <div role="group" aria-label="With the picked files" className="flex gap-2 duration-200 animate-in fade-in-0">
            <button type="button" aria-label="Pick nothing" className={cn(quiet, "w-10 px-0 md:hidden")} onClick={onClear}>
              <XIcon />
            </button>
            {can.download && (
              <button type="button" className={quiet} onClick={() => acts.download(chosen)}>
                <DownloadIcon size={17} />
                Download
              </button>
            )}
            {can.remove && (
              <button type="button" className={quiet} onClick={() => acts.remove(chosen)}>
                <TrashIcon size={17} />
                Delete
              </button>
            )}
            <Tip text="More">
              <button
                type="button"
                aria-label={`More for ${chosen.length} picked`}
                aria-haspopup="menu"
                className={cn(quiet, "w-8 px-0 max-md:w-10")}
                onClick={(event) => {
                  const box = event.currentTarget.getBoundingClientRect()
                  acts.menu(chosen, { x: box.left, y: box.bottom + 4, from: event.currentTarget })
                }}
              >
                <MoreIcon size={17} />
              </button>
            </Tip>
          </div>
        ) : (
          <>
            {filter !== undefined && place.view === "files" && (
              <>
                <button type="button" aria-pressed={filter === "recents"} className={pill} onClick={() => onFilter(filter === "recents" ? null : "recents")}>
                  <ClockIcon size={17} />
                  Recents
                </button>
                <button type="button" aria-pressed={filter === "starred"} className={pill} onClick={() => onFilter(filter === "starred" ? null : "starred")}>
                  <StarIcon size={17} />
                  Starred
                </button>
              </>
            )}
            {!top && types.length > 1 && <Choices label="Type" all={types.map((kind) => [kind, KINDS[kind]])} on={kinds} onChange={(next) => onKinds(next as StoneFilesKind[])} />}
            {!top && names.length > 1 && <Choices label="Extension" all={names.map((name) => [name, name])} on={endings} onChange={onEndings} />}
          </>
        )}
      </div>
      <div className={cn("flex shrink-0 items-center", !top && "md:-translate-y-[5px]")}>
        {chosen.length > 0 && <p className="pe-2 font-semibold whitespace-nowrap max-md:ps-3 max-md:pe-0">{chosen.length} selected</p>}
        <span role="status" className="sr-only">
          {chosen.length ? `${chosen.length} selected` : ""}
        </span>
        {shape === "list" && (
          <DropdownMenu>
            <Tip text="Columns">
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="Columns" className={cn(icon, "max-md:hidden")}>
                  <ColumnsIcon size={17} />
                </button>
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent align="end" data-density="comfortable" className={cn(panel, "w-[172px] p-2")}>
              <DropdownMenuLabel className="px-3 font-normal">Details</DropdownMenuLabel>
              {COLUMNS.map(([key, label]) => (
                <DropdownMenuCheckboxItem key={key} className={menuRow} checked={columns.includes(key)} onSelect={(event) => event.preventDefault()} onCheckedChange={(on) => onColumns(on ? COLUMNS.map(([one]) => one).filter((one) => one === key || columns.includes(one)) : columns.filter((one) => one !== key))}>
                  {label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <DropdownMenu>
          <Tip text="View and order">
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="View and order" className={icon}>
                {shape === "tiles" ? <GridIcon variant="solid" size={17} /> : <ListIcon size={17} />}
              </button>
            </DropdownMenuTrigger>
          </Tip>
          <DropdownMenuContent align="end" data-density="comfortable" className={cn(panel, "w-52 p-2")}>
            <DropdownMenuLabel className="px-3 font-normal">View</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={shape} onValueChange={(next) => onShape(next as StoneFilesLayout)}>
              <DropdownMenuRadioItem value="tiles" className={menuRow}>
                <GridIcon />
                Tiles
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="list" className={menuRow}>
                <ListIcon />
                List
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator className="-mx-2 my-2" />
            <DropdownMenuLabel className="px-3 font-normal">Order</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort.by} onValueChange={(by) => onSort({ by: by as Sort["by"], up: by === "name" || by === "type" })}>
              {(
                [
                  ["name", "Name"],
                  ["modified", "Last modified"],
                  ["size", "Size"],
                  ["type", "Type"],
                ] as const
              ).map(([by, label]) => (
                <DropdownMenuRadioItem key={by} value={by} className={menuRow}>
                  {label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tip text={panelOpen ? "Close the panel" : "File info"}>
          <button type="button" aria-label="File info" aria-pressed={panelOpen} className={cn(icon, "max-md:hidden")} onClick={onPanel}>
            <SideMark open={panelOpen} />
          </button>
        </Tip>
      </div>
    </div>
  )
}

const SideMark = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden className="rtl:-scale-x-100">
    <path d="M1.8 2.5H14.2V13.5H1.8Z" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d={open ? "M9.5 2.5H14.2V13.5H9.5Z" : "M8 2.5H14.2V13.5H8Z"} fill="currentColor" />
  </svg>
)

function Choices({ label, all, on, onChange }: { label: string; all: [value: string, label: string][]; on: string[]; onChange: (on: string[]) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={on.length ? `${label}, ${on.length} on` : label} className={cn(pill, on.length > 0 && "bg-(--cta) text-(--cta-ink) hover:bg-(--cta-hover) aria-expanded:bg-(--cta-hover)")}>
          {on.length === 1 ? all.find(([value]) => value === on[0])?.[1] : label}
          {on.length > 1 && ` (${on.length})`}
          <ChevronDownIcon size={13} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" data-density="comfortable" className={cn(panel, "min-w-44 p-2")}>
        {all.map(([value, text]) => (
          <DropdownMenuCheckboxItem key={value} className={menuRow} checked={on.includes(value)} onSelect={(event) => event.preventDefault()} onCheckedChange={(add) => onChange(add ? [...on, value] : on.filter((one) => one !== value))}>
            {text}
          </DropdownMenuCheckboxItem>
        ))}
        {on.length > 0 && (
          <>
            <DropdownMenuSeparator className="-mx-2 my-2" />
            <DropdownMenuItem className={menuRow} onSelect={() => onChange([])}>
              Clear
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* The files */

const COLUMNS: [StoneFilesColumn, string][] = [
  ["modified", "Last modified"],
  ["type", "Type"],
  ["ending", "Extension"],
  ["size", "Size"],
  ["access", "Who can open it"],
]
const WIDTHS: Record<StoneFilesColumn, string> = { modified: "176fr", type: "136fr", ending: "126fr", size: "146fr", access: "166fr" }

function Files({
  rows,
  shape,
  columns,
  picked,
  chosen,
  cursor,
  renaming,
  moving,
  over,
  sort,
  onSort,
  onAll,
  away,
  label,
}: {
  rows: StoneFilesItem[]
  shape: StoneFilesLayout
  columns: StoneFilesColumn[]
  picked: ReadonlySet<string>
  chosen: string[]
  cursor: string | null
  renaming: string | null
  moving: string[]
  over: string | null
  sort: Sort
  onSort: (sort: Sort) => void
  onAll: (on: boolean) => void
  /** These come from more than one folder, so each says which. */
  away: boolean
  label: string
}) {
  const { phone } = useKit()
  const list = shape === "list"
  const template = `minmax(0,366fr) ${columns.map((column) => WIDTHS[column]).join(" ")}`
  const stop = rows.some((item) => item.id === cursor) ? cursor : rows[0].id
  const Arrow = sort.up ? ArrowUpIcon : ArrowDownIcon
  const names = { name: "Name", modified: "Last modified", size: "Size", type: "Type", access: "Access" }
  const flip = (by: Sort["by"]) => onSort({ by, up: sort.by === by ? !sort.up : by === "name" || by === "type" })
  const head = "flex h-full min-w-0 items-center gap-1 rounded-[6px] text-start hover:text-ink focus-ring"
  const all = chosen.length === rows.length ? true : chosen.length ? "indeterminate" : false
  return (
    <div role="grid" aria-label={label} aria-multiselectable aria-rowcount={rows.length + 1} className="@container">
      <div role="row" className={cn("group/head relative border-b border-line-strong", list && !phone ? "h-[60px]" : "h-[50px]")}>
        <span role="gridcell" className={cn("absolute -start-7 bottom-[9px] max-lg:-start-[22px] max-md:hidden", !list && !chosen.length && "opacity-0 focus-within:opacity-100")}>
          <Checkbox aria-label="Pick all" checked={all} onCheckedChange={(on) => onAll(on === true)} className="size-5 rounded-[4px] bg-page" />
        </span>
        {list && !phone ? (
          <div className="grid h-full items-end pb-3 ps-2.5 text-ink-2" style={{ gridTemplateColumns: template }}>
            {(["name", ...columns] as const).map((column) => {
              const by = column === "ending" ? "type" : column
              const on = sort.by === by && column !== "ending"
              return (
                <span key={column} role="columnheader" aria-sort={on ? (sort.up ? "ascending" : "descending") : undefined} className="h-6 min-w-0">
                  {column === "ending" ? (
                    <span className="flex h-full items-center">Extension</span>
                  ) : (
                    <button type="button" onClick={() => flip(by)} className={cn(head, on && "font-semibold text-ink")}>
                      <span className="truncate">{names[by]}</span>
                      {on && <Arrow play="none" size={14} strokeWidth={2} className="shrink-0" />}
                    </button>
                  )}
                </span>
              )
            })}
          </div>
        ) : (
          <span role="columnheader" aria-sort={sort.up ? "ascending" : "descending"} className="flex h-full items-end pb-1.5 max-md:pb-0">
            <button type="button" onClick={() => flip(sort.by)} className={cn(head, "h-7 gap-1.5 font-semibold text-ink max-md:h-10")}>
              {names[sort.by]}
              <Arrow play="none" size={15} strokeWidth={2} />
            </button>
          </span>
        )}
      </div>
      <div role="rowgroup" className={list ? "" : "grid grid-cols-[repeat(2,minmax(0,1fr))] gap-4 pt-5 @min-[560px]:grid-cols-[repeat(3,31.9%)] @min-[900px]:grid-cols-[repeat(4,22.5%)] @min-[1300px]:grid-cols-[repeat(5,18.4%)] @min-[1700px]:grid-cols-[repeat(7,13%)] max-md:gap-3"}>
        {rows.map((item) => {
          const Row = list ? ListRow : Tile
          return (
            <Row
              key={item.id}
              item={item}
              on={picked.has(item.id)}
              /* Only a phone draws a row in another way once something is picked, so elsewhere the first pick draws one row. */
              some={phone && chosen.length > 0}
              stop={stop === item.id}
              naming={renaming === item.id}
              lifted={moving.includes(item.id)}
              over={over === item.id}
              template={template}
              columns={columns}
              away={away}
            />
          )
        })}
      </div>
    </div>
  )
}

type RowProps = {
  item: StoneFilesItem
  on: boolean
  some: boolean
  stop: boolean
  naming: boolean
  lifted: boolean
  over: boolean
  template: string
  columns: StoneFilesColumn[]
  away: boolean
}

/** What a row and a tile say to a screen reader and to the pointer. */
function rowProps({ item, on, stop, over }: RowProps, { can }: Kit) {
  return {
    role: "row",
    "aria-selected": on,
    "aria-label": item.name,
    tabIndex: stop ? 0 : -1,
    "data-id": item.id,
    "data-drop": item.kind === "folder" && can.move ? item.id : undefined,
    "data-over": over || undefined,
  }
}

function Pick({ item, on, className }: { item: StoneFilesItem; on: boolean; className?: string }) {
  const { acts } = useKit()
  const range = React.useRef(false)
  return <Checkbox tabIndex={-1} aria-label={`Pick ${item.name}`} checked={on} onClickCapture={(event) => (range.current = event.shiftKey)} onCheckedChange={() => acts.toggle(item.id, range.current)} className={cn("size-5 rounded-[4px] bg-page", className)} />
}

/** The bar on the file under the pointer. */
function Hover({ item, className, tiles }: { item: StoneFilesItem; className?: string; tiles?: boolean }) {
  const { acts, can } = useKit()
  const part = cn(press, "inline-flex h-8 w-8 items-center justify-center border-s border-line-soft first:border-s-0 hover:bg-hover focus-ring-inset aria-expanded:bg-hover")
  return (
    <span className={cn("flex h-8 overflow-hidden rounded-[8px] bg-surface text-ink shadow-[0_0_0_1px_var(--line),0_1px_4px_rgb(0_0_0/0.10)]", className)}>
      {can.update && (
        <button type="button" tabIndex={-1} onClick={() => acts.window({ name: "share", id: item.id })} className={cn(wide, press, "h-8 bg-(--cta) px-3 text-[14px] text-(--cta-ink) hover:bg-(--cta-hover) focus-ring-inset @max-[190px]/tile:hidden")}>
          Share
        </button>
      )}
      {can.link && tiles && (
        <button type="button" tabIndex={-1} aria-label={`Copy the link to ${item.name}`} onClick={() => acts.copyLink(item.id)} className={part}>
          <LinkIcon size={16} />
        </button>
      )}
      {can.update && tiles && (
        <button type="button" tabIndex={-1} aria-label={`Rename ${item.name}`} onClick={() => acts.rename(item.id)} className={part}>
          <PencilIcon size={16} />
        </button>
      )}
      <Dots item={item} className={part} />
    </span>
  )
}

function Dots({ item, className }: { item: StoneFilesItem; className?: string }) {
  const { acts } = useKit()
  return (
    <button
      type="button"
      tabIndex={-1}
      data-dots=""
      aria-label={`More for ${item.name}`}
      aria-haspopup="menu"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        acts.menu([item.id], { x: box.left - 32, y: box.bottom + 4, from: event.currentTarget.closest<HTMLElement>("[data-id]") })
      }}
      className={className}
    >
      <MoreIcon size={16} className="rotate-90" />
    </button>
  )
}

const Tile = React.memo(function Tile(props: RowProps) {
  const { item, on, some, naming, lifted, away } = props
  const kit = useKit()
  const { acts, inside, path } = kit
  const folder = item.kind === "folder"
  const stack = folder ? shown(inside(item.id), kit) : NOTHING
  const count = folder ? inside(item.id).length : 0
  const about = folder ? `${item.folder === "member" ? "Own folder" : item.folder === "team" ? "Team folder" : "Folder"} • ${count} ${count === 1 ? "item" : "items"}` : `${ending(item).toUpperCase()} • ${item.kind === "link" ? item.href : item.length ? clock(item.length) : sizeOf(item.size ?? 0)}`
  return (
    <div {...rowProps(props, kit)} className={cn("group/tile relative min-w-0 rounded-[2px] focus-ring", lifted && "opacity-45")}>
      <div role="gridcell" className={cn(press, "@container/tile relative flex aspect-square items-center justify-center bg-fill p-4 group-hover/tile:bg-hover", on && "bg-pick shadow-[-3px_0_0_var(--pick-line)] group-hover/tile:bg-pick rtl:shadow-[3px_0_0_var(--pick-line)]", "group-data-over/tile:bg-pick group-data-over/tile:shadow-[inset_0_0_0_3px_var(--pick-line)]")}>
        {folder && stack.length ? <Stack items={stack} /> : <Thumb item={item} />}
        <span className={cn("absolute start-4 top-4 flex rounded-[4px] opacity-0 group-hover/tile:opacity-100 focus-within:opacity-100 group-focus-visible/tile:opacity-100 [@media(hover:none)]:hidden", on && "opacity-100 [@media(hover:none)]:flex")}>
          <Pick item={item} on={on} />
        </span>
        <span className="absolute end-4 top-4 opacity-0 group-hover/tile:opacity-100 focus-within:opacity-100 has-aria-expanded:opacity-100 max-md:hidden in-data-busy:hidden [@media(hover:none)]:hidden">
          <Hover item={item} tiles />
        </span>
        {!some && (
          <span className="absolute end-1 top-1 hidden rounded-[10px] bg-surface/85 max-md:[@media(hover:none)]:block">
            <Dots item={item} className="flex size-10 items-center justify-center rounded-[10px] focus-ring-inset" />
          </span>
        )}
      </div>
      <div role="gridcell" className={cn("flex h-[72px] items-start gap-3 pt-[17px]", folder ? "ps-0.5" : "ps-2")}>
        {folder && <FolderShape kind={item.folder} className="mt-2.5 w-[25px]" />}
        <div className="min-w-0 flex-1">
          {naming ? (
            <NameField name={item.name} label={`Name of ${item.name}`} taken={siblings(item, kit)} ending={!folder} onDone={(name) => acts.saveName(item.id, name ?? "")} className="-ms-1.5 -mt-1 h-7" />
          ) : (
            <Named item={item} text={base(item)} />
          )}
          <p className="truncate text-[12px] leading-[21px] text-ink-2">{away ? `In ${path(item.id).at(-2)?.name ?? "All files"}` : about}</p>
        </div>
        {item.starred && <Star item={item} className="me-3 mt-1.5" />}
      </div>
    </div>
  )
})

const siblings = (item: StoneFilesItem, { inside }: Kit) => inside(item.parent).filter((one) => one.id !== item.id).map((one) => one.name)

/** The name opens the file. F2, the pencil and the menu change it. */
const Named = ({ item, text }: { item: StoneFilesItem; text: string }) => (
  <p className="truncate">
    <span data-open="" title={item.name} className="cursor-pointer decoration-ink-3 underline-offset-2 hover:underline">
      {text}
    </span>
  </p>
)

function Star({ item, className }: { item: StoneFilesItem; className?: string }) {
  const { acts, can } = useKit()
  if (!can.update) return <StarIcon variant="solid" play="none" className={className} aria-label="Starred" />
  return (
    <Tip text="Take out of starred">
      <button type="button" tabIndex={-1} aria-label={`Take ${item.name} out of starred`} onClick={() => acts.star([item.id], false)} className={cn("relative rounded-[4px] after:absolute after:-inset-2 focus-ring", className)}>
        <StarIcon variant="solid" size={17} />
      </button>
    </Tip>
  )
}

const ListRow = React.memo(function ListRow(props: RowProps) {
  const { item, on, some, naming, lifted, template, columns, away } = props
  const kit = useKit()
  const { acts, now, me, accessOf, path, inside, phone } = kit
  const access = accessOf(item)
  const cells: Record<StoneFilesColumn, string> = {
    modified: when(item.modified),
    type: KINDS[item.kind],
    ending: ending(item),
    size: item.kind === "folder" ? `${inside(item.id).length} items` : sizeOf(item.size ?? 0),
    access: access.length > 1 ? `${access.length} members` : access[0] && access[0].person !== me ? "1 member" : "Only you",
  }
  const name = naming ? (
    <NameField name={item.name} label={`Name of ${item.name}`} taken={siblings(item, kit)} ending={item.kind !== "folder"} onDone={(next) => acts.saveName(item.id, next ?? "")} className="-ms-1.5 h-8" />
  ) : (
    <Named item={item} text={item.name} />
  )
  if (phone)
    return (
      <div {...rowProps(props, kit)} className={cn("relative -mx-4 flex h-16 items-center gap-3 ps-4 pe-1.5 focus-ring-inset active:bg-fill", on && "bg-pick")}>
        <span role="gridcell" className="flex w-9 shrink-0 justify-center">
          {some ? <Pick item={item} on={on} /> : <Thumb item={item} small />}
        </span>
        <span role="gridcell" className="min-w-0 flex-1">
          {name}
          <span className="block truncate text-[12px] leading-[18px] text-ink-2">{away ? `In ${path(item.id).at(-2)?.name ?? "All files"}` : item.kind === "folder" ? cells.size : `${cells.size} • ${ago(item.modified, now)}`}</span>
        </span>
        {item.starred && <StarIcon variant="solid" play="none" size={14} aria-label="Starred" className="shrink-0" />}
        <span role="gridcell">
          <Dots item={item} className="flex size-11 items-center justify-center rounded-[10px] text-ink-2 focus-ring-inset" />
        </span>
      </div>
    )
  return (
    <div {...rowProps(props, kit)} className={cn(press, "group/row relative grid h-12 items-center border-b border-line-strong ps-2.5 hover:bg-fill focus-ring-inset", on && "border-transparent bg-pick shadow-[-3px_0_0_var(--pick-line)] hover:bg-pick rtl:shadow-[3px_0_0_var(--pick-line)]", lifted && "opacity-45", "data-over:bg-pick data-over:shadow-[inset_0_0_0_2px_var(--pick-line)]", (away || naming) && "h-[57px]")} style={{ gridTemplateColumns: template }}>
      <span role="gridcell" className={cn("absolute -start-7 flex opacity-0 group-hover/row:opacity-100 group-focus-visible/row:opacity-100 focus-within:opacity-100 max-lg:-start-[22px]", on && "opacity-100")}>
        <Pick item={item} on={on} />
      </span>
      <span role="gridcell" className="flex min-w-0 items-center gap-4 pe-4">
        <span className="flex w-7 shrink-0 justify-center">
          <Thumb item={item} small />
        </span>
        <span className="min-w-0 flex-1">
          {name}
          {away && !naming && <span className="block truncate text-[12px] leading-4 text-ink-2">{path(item.id).at(-2)?.name ?? "All files"}</span>}
        </span>
        {item.starred && <Star item={item} />}
      </span>
      {columns.map((column) => (
        <span key={column} role="gridcell" className="truncate pe-3 text-ink-2">
          {cells[column]}
        </span>
      ))}
      <span role="gridcell" className="absolute end-1 opacity-0 group-hover/row:opacity-100 focus-within:opacity-100 has-aria-expanded:opacity-100 in-data-busy:hidden [@media(hover:none)]:opacity-100">
        <Hover item={item} />
      </span>
    </div>
  )
})

/** Change a name where it stands. The ending is not picked, so typing keeps it. */
function NameField({ name, label, taken = NOTHING, ending: hasEnding = false, onDone, className }: { name: string; label: string; taken?: string[]; ending?: boolean; onDone: (name: string | null) => void; className?: string }) {
  const [value, setValue] = React.useState(name)
  const done = React.useRef(false)
  const id = React.useId()
  const input = React.useRef<HTMLInputElement>(null)
  const dot = hasEnding ? name.lastIndexOf(".") : -1
  const tail = dot > 0 ? name.slice(dot) : ""
  const typed = value.trim()
  const next = typed && tail && !typed.includes(".") ? typed + tail : typed
  const problem = /[\\/]/.test(next) ? "A name can't have a slash in it." : taken.some((one) => one.toLowerCase() === next.toLowerCase()) ? "Something here has that name already." : null
  React.useEffect(() => {
    input.current?.focus()
    input.current?.setSelectionRange(0, dot > 0 ? dot : name.length)
    input.current?.scrollIntoView({ block: "nearest" })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only as it opens
  }, [])
  const finish = (save: boolean) => {
    if (done.current) return
    if (save && problem) return
    done.current = true
    onDone(save && next ? next : null)
  }
  return (
    <span className="relative block min-w-0 flex-1">
      <input
        ref={input}
        aria-label={label}
        aria-invalid={!!problem}
        aria-describedby={problem ? id : undefined}
        value={value}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          event.stopPropagation()
          if (event.key === "Enter" && !event.nativeEvent.isComposing) finish(true)
          if (event.key === "Escape") {
            event.preventDefault()
            event.nativeEvent.stopImmediatePropagation()
            finish(false)
          }
        }}
        onBlur={() => (problem ? finish(false) : finish(true))}
        className={cn("w-full rounded-[6px] border border-(--focus) bg-field px-1.5 text-[14px] text-ink focus-ring-inset select-text shadow-[0_0_0_2px_var(--focus)] aria-invalid:border-danger aria-invalid:shadow-[0_0_0_2px_var(--danger)] max-md:h-9 max-md:text-[16px]", className)}
      />
      {problem && (
        <span id={id} role="alert" className="absolute start-0 top-full z-20 mt-1.5 w-max max-w-60 rounded-[8px] bg-(--night) px-2.5 py-1.5 text-[12px] leading-4 text-(--night-ink)">
          {problem}
        </span>
      )}
    </span>
  )
}

/* Nothing here, not there yet, and what went wrong */

function NoMatch({ text, hint, actions }: { text: string; hint: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1.5 border-t border-line-strong px-6 pt-24 text-center max-md:pt-14 mt-4">
      <SearchIcon size={28} play="mount" className="mb-3 text-ink-2" />
      <h2 className={cn(wide, "text-[18px] leading-6 break-words [overflow-wrap:anywhere]")}>{text}</h2>
      <p className="max-w-[420px] text-ink-2">{hint}</p>
      {actions && <div className="mt-4 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  )
}

/** The box of an empty folder. Files can be dropped on it. */
function DropHere({ over, upload, onFolder, onLink }: { over: boolean; upload?: Upload; onFolder?: () => void; onLink?: () => void }) {
  return (
    <section aria-label="Empty folder" className={cn(press, "mt-[13px] flex min-h-[min(631px,calc(100svh-320px))] flex-col items-center justify-center rounded-[4px] border border-dashed border-line-field px-6 py-10 text-center max-md:min-h-[380px]", over && "border-solid border-(--pick-line) bg-pick shadow-[inset_0_0_0_1px_var(--pick-line)]")}>
      <svg viewBox="0 0 132 112" width="132" height="112" aria-hidden className="mb-8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M14 18 66 12l8 84-52 6Z" fill="var(--fill)" />
        <path d="m62 14 50 10-16 82-50-10Z" fill="var(--fill)" />
        <path d="M34 8h58v88H34Z" />
        <path d="m50 26 10 17H40Z" fill="var(--folder)" />
        <circle cx="68" cy="54" r="10" fill="var(--folder-mark)" />
        <path d="M52 68h15v15H52Z" fill="var(--folder)" />
        <path d="M34 8h58v88H34Z" fill="none" />
      </svg>
      {upload ? (
        <p>
          Drop anything here to{" "}
          <UploadMenu upload={upload}>
            <button type="button" className="inline-flex items-center gap-1 rounded-[4px] border-b border-ink font-semibold hover:text-ink-2 focus-ring">
              upload
              <ChevronDownIcon size={13} />
            </button>
          </UploadMenu>
        </p>
      ) : (
        <p className="font-semibold">Nothing in here yet</p>
      )}
      {(onFolder || onLink) && (
        <div className="mt-16 max-md:mt-9">
          <p className="mb-3 text-ink-2">Or start with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {onFolder && (
              <button type="button" className={cn(quiet, "h-12 rounded-[12px] font-normal")} onClick={onFolder}>
                <FolderPlusIcon size={17} />
                Create a folder
              </button>
            )}
            {onLink && (
              <button type="button" className={cn(quiet, "h-12 rounded-[12px] font-normal")} onClick={onLink}>
                <GlobeIcon size={17} />
                Add a web shortcut
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

const Landing = ({ name }: { name: string }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 z-20 border-2 border-(--pick-line) bg-(--pick-line)/8 duration-200 animate-in fade-in-0">
    <p className={cn(wide, "absolute inset-x-0 bottom-10 mx-auto flex h-12 w-fit max-w-[80%] items-center gap-2.5 rounded-full bg-(--night) px-5 text-[15px] text-(--night-ink) shadow-(--elev-pop)")}>
      <UploadIcon size={18} />
      <span className="truncate">Let go to add to {name}</span>
    </p>
  </div>
)

function Skeleton({ shape }: { shape: StoneFilesLayout }) {
  const bar = "rounded-[6px] bg-hover"
  return (
    <div role="status" aria-label="Loading your files" className="motion-safe:animate-pulse">
      <div className="flex gap-2">
        <div className={cn(bar, "h-8 w-[105px] rounded-full")} />
        <div className={cn(bar, "h-8 w-[103px] rounded-full")} />
      </div>
      <div className="flex h-[50px] items-center border-b border-line-strong">
        <div className={cn(bar, "h-3.5 w-14")} />
      </div>
      {shape === "list" ? (
        Array.from({ length: 9 }, (_, n) => (
          <div key={n} className="flex h-12 items-center gap-4 border-b border-line-soft ps-2.5">
            <div className={cn(bar, "h-7 w-7")} />
            <div className={cn(bar, "h-3.5")} style={{ width: 120 + ((n * 47) % 140) }} />
          </div>
        ))
      ) : (
        <div className="@container">
          <div className="grid grid-cols-2 gap-4 pt-5 @min-[560px]:grid-cols-[repeat(3,31.9%)] @min-[900px]:grid-cols-[repeat(4,22.5%)] @min-[1300px]:grid-cols-[repeat(5,18.4%)]">
            {Array.from({ length: 8 }, (_, n) => (
              <div key={n}>
                <div className="aspect-square bg-hover" />
                <div className="h-[72px] space-y-2 pt-5">
                  <div className={cn(bar, "h-3.5")} style={{ width: `${46 + ((n * 17) % 36)}%` }} />
                  <div className={cn(bar, "h-3 w-1/3")} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

const Trouble = ({ text, onRetry }: { text: string; onRetry?: () => void }) => (
  <div role="alert" className="flex flex-col items-center gap-1.5 px-6 pt-24 text-center">
    <CircleAlertIcon size={28} play="mount" className="mb-3 text-danger-ink" />
    <h2 className={cn(wide, "text-[18px] leading-6")}>Your files did not load</h2>
    <p className="max-w-[420px] text-ink-2">{text}</p>
    {onRetry && (
      <button type="button" className={cn(solid, "mt-4 px-4")} onClick={onRetry}>
        <RotateCcwIcon size={16} />
        Try again
      </button>
    )}
  </div>
)

/** The bar at the foot of a phone. */
function PhoneBar({ place, bell, unread, onBell, onMore, children }: { place: Place; bell: boolean; unread: number; onBell: () => void; onMore: () => void; children?: React.ReactNode }) {
  const { acts } = useKit()
  const item = "flex h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[10px] text-[11px] leading-4 text-ink-2 focus-ring-inset aria-[current=page]:text-ink aria-[current=page]:font-semibold"
  return (
    <nav aria-label="App" className="absolute inset-x-0 bottom-0 z-20 flex border-t border-line bg-page px-2 pb-[env(safe-area-inset-bottom)]">
      {children}
      <button type="button" className={item} aria-current={place.view === "files" ? "page" : undefined} onClick={() => acts.go({ view: "files" })}>
        <HomeIcon size={20} variant={place.view === "files" ? "solid" : "outline"} />
        Home
      </button>
      <button type="button" className={item} aria-current={place.view === "shared" ? "page" : undefined} onClick={() => acts.go({ view: "shared" })}>
        <UsersIcon size={20} variant={place.view === "shared" ? "solid" : "outline"} />
        Shared
      </button>
      <button type="button" className={item} aria-expanded={bell} onClick={onBell}>
        <span className="relative">
          <BellIcon size={20} />
          {unread > 0 && <span aria-hidden className="absolute -end-0.5 -top-0.5 size-2.5 rounded-full border-2 border-page bg-(--badge)" />}
        </span>
        Activity
        {unread > 0 && <span className="sr-only">{unread} unread</span>}
      </button>
      <button type="button" className={item} onClick={onMore}>
        <MenuIcon size={20} />
        More
      </button>
    </nav>
  )
}

/* Deleted files */

function Deleted({ items, loading }: { items: StoneFilesItem[]; loading: boolean }) {
  const { acts, can, people, me, path, now } = useKit()
  const [on, setOn] = React.useState<string[]>([])
  const [mine, setMine] = React.useState(false)
  const last = React.useRef<string | null>(null)
  /* What went with its folder is not listed on its own. */
  const rows = items
    .filter((item) => !path(item.id).slice(0, -1).some((above) => above.deleted && above.deleted.at === item.deleted?.at))
    .filter((item) => !mine || item.deleted?.by === me)
    .sort((a, b) => (b.deleted?.at ?? "").localeCompare(a.deleted?.at ?? ""))
  const chosen = rows.filter((item) => on.includes(item.id)).map((item) => item.id)
  const toggle = (id: string, range: boolean) => {
    const ids = rows.map((item) => item.id)
    if (range && last.current && ids.includes(last.current)) {
      const [from, to] = [ids.indexOf(last.current), ids.indexOf(id)].sort((a, b) => a - b)
      return setOn([...new Set([...on, ...ids.slice(from, to + 1)])])
    }
    last.current = id
    setOn(on.includes(id) ? on.filter((one) => one !== id) : [...on, id])
  }
  const cols = "grid grid-cols-[54px_minmax(0,508fr)_minmax(0,222fr)_minmax(0,332fr)] items-center max-md:grid-cols-[48px_minmax(0,1fr)_auto]"
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-10 pb-24 max-lg:px-6 max-md:px-4 max-md:pb-32">
      <h1 className={cn(wide, "pt-[18px] text-[24px] leading-8 font-[450]")}>Deleted files</h1>
      <p className="mt-6 text-ink-2">
        Bring back what you or your team deleted. After a year it is gone for good.
      </p>
      <div className="mt-9 flex h-10 items-center gap-2 max-md:mt-6">
        {chosen.length > 0 ? (
          <>
            <p role="status" className="pe-2 font-semibold whitespace-nowrap">
              {chosen.length} selected
            </p>
            {can.restore && (
              <button type="button" className={lined} onClick={() => (setOn([]), acts.restore(chosen))}>
                <RotateCcwIcon size={16} />
                Restore
              </button>
            )}
            {can.forever && (
              <button type="button" className={lined} onClick={() => acts.window({ name: "forever", ids: chosen })}>
                <TrashIcon size={16} />
                <span className="max-md:sr-only">Delete for good</span>
              </button>
            )}
          </>
        ) : (
          <>
            <span className="pe-2 text-ink-2 max-md:sr-only">Show</span>
            <button type="button" aria-pressed={!mine} className={pill} onClick={() => setMine(false)}>
              By anyone
            </button>
            <button type="button" aria-pressed={mine} className={pill} onClick={() => setMine(true)}>
              By me
            </button>
          </>
        )}
      </div>
      {loading ? (
        <Skeleton shape="list" />
      ) : !rows.length ? (
        <NoMatch text="Nothing deleted" hint={mine ? "You have not deleted anything this year." : "What someone deletes waits here for a year."} />
      ) : (
        <div role="table" aria-label="Deleted files" className="mt-3">
          <div role="row" className={cn(cols, "h-[43px] border-b border-line-strong text-ink-2")}>
            <span role="columnheader" className="ps-4">
              <Checkbox aria-label="Pick all" checked={chosen.length === rows.length ? true : chosen.length ? "indeterminate" : false} onCheckedChange={(all) => setOn(all === true ? rows.map((item) => item.id) : [])} className="size-5 rounded-[4px] bg-page" />
            </span>
            <span role="columnheader">Name</span>
            <span role="columnheader" className="max-md:hidden">
              Deleted by
            </span>
            <span role="columnheader" className="max-md:sr-only">
              Date deleted
            </span>
          </div>
          {rows.map((item) => {
            const picked = on.includes(item.id)
            const range = { on: false }
            return (
              <div key={item.id} role="row" className={cn(cols, press, "group/row relative h-[57px] border-b border-line-strong hover:bg-fill", picked && "bg-pick hover:bg-pick")}>
                <span role="cell" className="ps-4">
                  <Checkbox aria-label={`Pick ${item.name}`} checked={picked} onClickCapture={(event) => (range.on = event.shiftKey)} onCheckedChange={() => toggle(item.id, range.on)} className="size-5 rounded-[4px] bg-page" />
                </span>
                <span role="cell" className="flex min-w-0 items-center gap-4">
                  <span className="flex w-[30px] shrink-0 justify-center">{item.kind === "folder" ? <FolderShape kind={item.folder} className="w-[30px]" /> : <Thumb item={item} small />}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{item.name}</span>
                    <span className="block truncate text-[12px] leading-4 text-ink-2">{path(item.id).at(-2)?.name ?? "All files"}</span>
                  </span>
                </span>
                <span role="cell" className="truncate max-md:hidden">
                  {item.deleted?.by === me ? "You" : people.get(item.deleted?.by ?? "")?.name ?? "Someone"}
                </span>
                <span role="cell" className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 max-md:hidden">
                    <span className="block truncate">{when(item.deleted?.at)}</span>
                    <span className="block truncate text-[12px] leading-4 text-ink-2">{ago(item.deleted?.at, now)}</span>
                  </span>
                  {can.restore && !chosen.length && (
                    <button type="button" aria-label={`Restore ${item.name}`} onClick={() => acts.restore([item.id])} className={cn(lined, "me-2 bg-page opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 max-md:opacity-100 [@media(hover:none)]:opacity-100")}>
                      Restore
                    </button>
                  )}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* The panel at the end: details, activity and comments */

function SidePanel({ title, icon: mark, onClose, children, extra, className }: { title: string; icon: React.ReactNode; onClose: () => void; children: React.ReactNode; extra?: React.ReactNode; className?: string }) {
  return (
    <aside aria-label={title} className={cn("z-20 flex h-full w-[329px] shrink-0 flex-col border-s border-line-strong bg-page duration-300 ease-[cubic-bezier(0,0,0.4,1)] animate-in fade-in-0 motion-safe:slide-in-from-right-6 rtl:motion-safe:slide-in-from-left-6 max-lg:absolute max-lg:end-0 max-lg:top-0 max-lg:shadow-(--elev-pop) max-md:w-full max-md:border-s-0", className)}>
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line ps-[18px] pe-3">
        {mark}
        <h2 className="flex-1 font-semibold">{title}</h2>
        {extra}
        <Tip text="Close">
          <button type="button" aria-label={`Close ${title.toLowerCase()}`} className={icon} onClick={onClose}>
            <XIcon size={17} />
          </button>
        </Tip>
      </div>
      {children}
    </aside>
  )
}

/** Tags and facts of what is picked, and what happened to it. */
function Details({ ids, tab, onTab, activity }: { ids: string[]; tab: "info" | "activity"; onTab: (tab: Tab) => void; activity: StoneFilesActivity[] }) {
  const kit = useKit()
  const { byId, people, me, accessOf, path, inside, now, acts, can } = kit
  const items = ids.flatMap((id) => byId.get(id) ?? [])
  const one = items.length === 1 ? items[0] : undefined
  const events = activity.filter((event) => event.file && ids.includes(event.file)).sort((a, b) => b.at.localeCompare(a.at))
  const who = (id?: string) => (id === me ? "You" : people.get(id ?? "")?.name ?? id ?? "Someone")
  const size = (item: StoneFilesItem): number => (item.kind === "folder" ? inside(item.id).reduce((sum, child) => sum + size(child), 0) : item.size ?? 0)
  const fan = one?.kind === "folder" ? shown(inside(one.id), kit) : items.slice(0, 3)
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-10">
      <div role="group" aria-label="Show" className="flex gap-2">
        {(["info", "activity"] as const).map((key) => (
          <button key={key} type="button" aria-pressed={tab === key} className={pill} onClick={() => onTab(key)}>
            {key === "info" ? "Info" : "Activity"}
          </button>
        ))}
      </div>
      {!items.length ? (
        <p className="px-4 pt-16 text-center text-ink-2">Pick a file or a folder to see more about it.</p>
      ) : tab === "activity" ? (
        <ol className="flex flex-col gap-5 pt-6">
          {!events.length && <li className="text-ink-2">Nothing has happened here lately.</li>}
          {events.map((event) => (
            <li key={event.id} className="flex gap-3">
              <Face id={event.by} size={24} />
              <p className="min-w-0 text-[13px] leading-5">
                <b className="font-semibold">{who(event.by)}</b> {event.action} {one ? (one.kind === "folder" ? "this folder" : "this file") : byId.get(event.file ?? "")?.name}
                {event.note && <span className="mt-1.5 block rounded-[10px] border border-line-strong px-3 py-2 text-ink-2">{event.note}</span>}
                <span className="block text-[12px] text-ink-2">{ago(event.at, now)}</span>
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <div aria-hidden className="relative mx-auto mt-6 h-[120px] w-40">
            {one && (one.kind === "folder" || fan.length < 2) ? (
              <span className="flex h-full items-center justify-center">{one.kind === "folder" ? <FolderShape kind={one.folder} className="w-28" /> : <Thumb item={one} />}</span>
            ) : (
              fan.map((item, n) => (
                <span key={item.id} className="absolute inset-0 flex items-center justify-center p-2" style={{ rotate: `${[0, -14, 14][n]}deg`, zIndex: 3 - n }}>
                  <Thumb item={item} />
                </span>
              ))
            )}
          </div>
          <h3 className="mt-5 text-center font-semibold break-words">{one ? one.name : `${items.length} items`}</h3>
          {can.update && <Tags key={ids.join()} items={items} />}
          <dl className="mt-7 grid grid-cols-[110px_minmax(0,1fr)] gap-y-3 text-[13px] [&_dt]:text-ink-2">
            {one && (
              <>
                <dt>Type</dt>
                <dd>{one.kind === "folder" ? KINDS.folder : `${KINDS[one.kind]}${ending(one) ? `, ${ending(one)}` : ""}`}</dd>
                <dt>Saved in</dt>
                <dd className="truncate">{path(one.id).at(-2)?.name ?? "All files"}</dd>
              </>
            )}
            <dt>Size</dt>
            <dd>{sizeOf(items.reduce((sum, item) => sum + size(item), 0))}</dd>
            {one?.kind === "folder" && (
              <>
                <dt>Holds</dt>
                <dd>{inside(one.id).length} items</dd>
              </>
            )}
            {!!one?.length && (
              <>
                <dt>Length</dt>
                <dd>{clock(one.length)}</dd>
              </>
            )}
            {!!one?.pages && (
              <>
                <dt>Pages</dt>
                <dd>{one.pages}</dd>
              </>
            )}
            {one && (
              <>
                <dt>Modified</dt>
                <dd>
                  {when(one.modified)}
                  <span className="block text-ink-2">by {who(one.by).replace("You", "you")}</span>
                </dd>
                <dt>Who can open it</dt>
                <dd>{accessOf(one).length > 1 ? accessOf(one).map((access) => who(access.person)).join(", ") : "Only you"}</dd>
              </>
            )}
          </dl>
          {one && can.update && (
            <button type="button" className={cn(lined, "mt-6 w-full")} onClick={() => acts.window({ name: "share", id: one.id })}>
              Manage access
            </button>
          )}
        </>
      )}
    </div>
  )
}

/** Words to find files by. The ones all picked files share are shown. */
function Tags({ items }: { items: StoneFilesItem[] }) {
  const { acts, byId } = useKit()
  const [value, setValue] = React.useState("")
  const id = React.useId()
  const shared = (items[0].tags ?? []).filter((tag) => items.every((item) => item.tags?.includes(tag)))
  const word = value.trim().replace(/^#/, "").replace(/\s+/g, "-").toLowerCase()
  const known = [...new Set([...byId.values()].flatMap((item) => item.tags ?? []))].filter((tag) => !shared.includes(tag) && word && tag.startsWith(word) && tag !== word).slice(0, 4)
  const add = (tag: string) => {
    setValue("")
    if (!tag || shared.includes(tag)) return
    /* Files that had other tags keep them, so each group of files gets its own list. */
    const groups = new Map<string, typeof items>()
    for (const item of items) {
      const tags = (item.tags ?? []).join()
      groups.set(tags, [...(groups.get(tags) ?? []), item])
    }
    for (const group of groups.values()) void acts.update(group.map((item) => item.id), { tags: [...(group[0].tags ?? []).filter((one) => one !== tag), tag] }, `Added #${tag}`)
  }
  return (
    <div className="mt-6">
      <label htmlFor={id} className="font-semibold">
        Tags
      </label>
      {shared.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {shared.map((tag) => (
            <li key={tag} className="flex h-7 items-center gap-1 rounded-full bg-fill ps-3 pe-1 text-[13px]">
              #{tag}
              <button type="button" aria-label={`Take off the tag ${tag}`} onClick={() => items.forEach((item) => void acts.update([item.id], { tags: item.tags?.filter((one) => one !== tag) }, `Took off #${tag}`))} className="relative flex size-5 items-center justify-center rounded-full after:absolute after:-inset-1.5 hover:bg-hover focus-ring">
                <XIcon size={11} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="relative mt-2">
        <HashIcon size={14} className="absolute start-3 top-[11px] text-ink-2" />
        <input
          id={id}
          value={value}
          autoComplete="off"
          placeholder="Add a tag"
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) add(word)
            if (event.key === "Escape" && value) {
              event.stopPropagation()
              setValue("")
            }
          }}
          className={cn(field, "h-9 ps-8 max-md:h-11")}
        />
        {word && (
          <div className="absolute inset-x-0 top-full z-10 mt-1 rounded-[8px] border border-line bg-surface p-1.5 shadow-(--elev-pop)">
            {known.map((tag) => (
              <button key={tag} type="button" onClick={() => add(tag)} className="flex h-9 w-full items-center rounded-[6px] px-2.5 text-start hover:bg-hover focus-ring-inset">
                #{tag}
              </button>
            ))}
            <button type="button" onClick={() => add(word)} className="flex h-9 w-full items-center gap-1 rounded-[6px] px-2.5 text-start hover:bg-hover focus-ring-inset">
              <span className="text-ink-2">Create tag:</span> <b className="truncate font-semibold">#{word}</b>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* The page of one file */

type Talk = {
  talk: StoneFilesComment[]
  onComment?: (comment: StoneFilesComment) => Promise<{ error: string } | undefined>
  onUpdateComment: (id: string, values: Partial<StoneFilesComment>) => Promise<{ error: string } | undefined>
  onDeleteComment: (ids: string[]) => Promise<{ error: string } | undefined>
  time: () => string
}
type Film = { at: () => number; seek: (to: number) => void }

function FilePage({
  item,
  list,
  tab,
  onTab,
  onClose,
  onItem,
  activity,
  renaming,
  ...talk
}: {
  item: StoneFilesItem
  list: StoneFilesItem[]
  tab: Tab | null
  onTab: (tab: Tab | null) => void
  onClose: () => void
  onItem: (id: string) => void
  activity: StoneFilesActivity[]
  renaming: boolean
} & Talk) {
  const kit = useKit()
  const { acts, can, path, accessOf, phone } = kit
  const [zoom, setZoom] = React.useState(1)
  const page = React.useRef<HTMLDivElement>(null)
  const film = React.useRef<Film>(null)
  const place = path(item.id).at(-2)
  const at = list.findIndex((one) => one.id === item.id)
  const access = accessOf(item).map((one) => one.person)
  const open = talk.talk.filter((one) => !one.resolved && !one.reply).length
  const sized = item.kind !== "video"
  const go = (way: 1 | -1) => list[at + way] && onItem(list[at + way].id)
  const bigger = (way: 1 | -1) => setZoom((was) => STEPS[Math.max(0, Math.min(STEPS.length - 1, STEPS.indexOf(was) + way))])

  const key = React.useRef<(event: KeyboardEvent) => void>(() => {})
  React.useLayoutEffect(() => {
    key.current = (event) => {
      const target = event.target as HTMLElement
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || target.closest("input,textarea,[role=dialog],[role=menu]")) return
      if (event.key === "Escape") return onClose()
      if (event.key === "?") return acts.window({ name: "keys" })
      const rtl = page.current && getComputedStyle(page.current).direction === "rtl" ? -1 : 1
      if (event.key === "ArrowRight") return go(rtl as 1 | -1)
      if (event.key === "ArrowLeft") return go(-rtl as 1 | -1)
      if (sized && (event.key === "+" || event.key === "=")) return bigger(1)
      if (sized && event.key === "-") return bigger(-1)
      if (event.key === "c" && can.comment) {
        event.preventDefault()
        onTab(tab === "comments" ? null : "comments")
      }
    }
  })
  React.useEffect(() => {
    const down = (event: KeyboardEvent) => key.current(event)
    document.addEventListener("keydown", down)
    page.current?.focus({ preventScroll: true })
    return () => document.removeEventListener("keydown", down)
  }, [])

  const tool = cn(press, "inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2 hover:bg-hover focus-ring aria-expanded:bg-hover disabled:pointer-events-none disabled:text-ink-3 disabled:opacity-60")
  const shut = (
    <Tip text="Close" keys="Esc">
      <button type="button" aria-label="Close the file" className={icon} onClick={onClose}>
        {phone ? <ChevronLeftIcon size={20} className="rtl:-scale-x-100" /> : <XIcon size={18} />}
      </button>
    </Tip>
  )
  const more = (
    <button
      type="button"
      aria-label={`More for ${item.name}`}
      aria-haspopup="menu"
      className={icon}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        acts.menu([item.id], { x: box.left - 32, y: box.bottom + 4, from: event.currentTarget })
      }}
    >
      <MoreIcon size={18} />
    </button>
  )
  const talkButton = (
    <Tip text="Comments" keys="C">
      <button type="button" aria-label={`Comments, ${open} open`} aria-pressed={tab === "comments"} className={cn(icon, "aria-pressed:bg-fill")} onClick={() => onTab(tab === "comments" ? null : "comments")}>
        <MessageTextIcon size={18} />
        {open > 0 && <span aria-hidden className="absolute end-1 top-1 size-2 rounded-full bg-(--dot) ring-2 ring-page" />}
      </button>
    </Tip>
  )
  return (
    <div ref={page} tabIndex={-1} role="region" aria-label={item.name} className="absolute inset-0 z-40 flex flex-col bg-page outline-none duration-200 animate-in fade-in-0">
      {phone ? (
        <header className="flex h-14 shrink-0 items-center gap-1 border-b border-line px-2">
          {shut}
          <div className="min-w-0 flex-1">
            {renaming ? <NameField name={item.name} label={`Name of ${item.name}`} taken={siblings(item, kit)} ending onDone={(name) => acts.saveName(item.id, name ?? "")} /> : <h1 className="truncate font-semibold">{item.name}</h1>}
          </div>
          {talkButton}
          {more}
        </header>
      ) : (
        <header className="flex h-[132px] shrink-0 border-b border-line-strong">
          <div className="w-[84px] shrink-0 pt-[31px] ps-6">{shut}</div>
          <div className="flex min-w-0 flex-1 flex-col pt-[19px]">
            <div className="flex h-6 min-w-0 items-center gap-2.5 text-[12px] text-ink-2">
              <button type="button" className="max-w-[180px] shrink-0 truncate rounded-[4px] hover:text-ink hover:underline focus-ring" onClick={() => acts.go({ view: "files", folder: place?.id })}>
                {place?.name ?? "All files"}
              </button>
              <span aria-hidden className="text-[14px]">
                /
              </span>
              {renaming ? (
                <span className="w-[300px]">
                  <NameField name={item.name} label={`Name of ${item.name}`} taken={siblings(item, kit)} ending onDone={(name) => acts.saveName(item.id, name ?? "")} className="h-7" />
                </span>
              ) : (
                <h1 className={cn(wide, "truncate text-[16px] text-ink")}>{base(item)}</h1>
              )}
              <span className="shrink-0">{ending(item).toUpperCase()}</span>
            </div>
            <div className="mt-0.5 -ms-1.5 flex text-ink-2">
              <button
                type="button"
                aria-haspopup="menu"
                className={cn(tool, "h-7 px-2.5")}
                onClick={(event) => {
                  const box = event.currentTarget.getBoundingClientRect()
                  acts.menu([item.id], { x: box.left, y: box.bottom + 4, from: event.currentTarget })
                }}
              >
                File
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" className={cn(tool, "h-7 px-2.5")}>
                    View
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" data-density="comfortable" className={cn(panel, "w-52 p-2")}>
                  {(["comments", "info", "activity"] as const).map((one) => (
                    <DropdownMenuCheckboxItem key={one} className={menuRow} checked={tab === one} onCheckedChange={(on) => onTab(on ? one : null)}>
                      {{ comments: "Comments", info: "Info", activity: "Activity" }[one]}
                    </DropdownMenuCheckboxItem>
                  ))}
                  {sized && (
                    <>
                      <DropdownMenuSeparator className="-mx-2 my-2" />
                      <DropdownMenuItem className={menuRow} onSelect={() => bigger(1)}>
                        Larger
                      </DropdownMenuItem>
                      <DropdownMenuItem className={menuRow} onSelect={() => bigger(-1)}>
                        Smaller
                      </DropdownMenuItem>
                      <DropdownMenuItem className={menuRow} onSelect={() => setZoom(1)}>
                        Fit
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              <button type="button" className={cn(tool, "h-7 px-2.5")} onClick={() => acts.window({ name: "keys" })}>
                Help
              </button>
            </div>
            <div className="mt-[15px] -ms-1 flex items-center gap-2">
              <button type="button" className={tool} disabled={at <= 0} onClick={() => go(-1)}>
                <ChevronLeftIcon size={15} className="rtl:-scale-x-100" />
                Back one
              </button>
              <button type="button" className={tool} disabled={at < 0 || at >= list.length - 1} onClick={() => go(1)}>
                Next
                <ChevronRightIcon size={15} className="rtl:-scale-x-100" />
              </button>
              <span className="px-1 text-ink-2 max-lg:hidden">
                {at + 1} of {list.length}
              </span>
              {sized && (
                <span className="ms-2 flex items-center border-s border-line ps-3">
                  <button type="button" aria-label="Smaller" className={cn(tool, "w-8 justify-center px-0")} disabled={zoom === STEPS[0]} onClick={() => bigger(-1)}>
                    <MinusIcon size={15} />
                  </button>
                  <button type="button" aria-label="Fit" className={cn(tool, "min-w-14 justify-center tabular-nums")} onClick={() => setZoom(1)}>
                    {Math.round(zoom * 100)}%
                  </button>
                  <button type="button" aria-label="Larger" className={cn(tool, "w-8 justify-center px-0")} disabled={zoom === STEPS.at(-1)} onClick={() => bigger(1)}>
                    <PlusIcon size={15} />
                  </button>
                </span>
              )}
            </div>
          </div>
          <div className="flex h-10 shrink-0 items-center gap-2 pe-5 mt-[27px]">
            <span className="flex items-center max-lg:hidden">
              <Faces ids={access} close={false} />
              {can.update && (
                <Tip text="Who can open it">
                  <button type="button" aria-label="Who can open it" className={cn(icon, "-ms-1 rounded-[38%] bg-fill")} onClick={() => acts.window({ name: "share", id: item.id })}>
                    <UsersIcon size={17} />
                  </button>
                </Tip>
              )}
              <span aria-hidden className="mx-3 h-8 w-px bg-line-strong" />
            </span>
            {talkButton}
            {can.download && (
              <Tip text="Download">
                <button type="button" aria-label="Download" className={icon} onClick={() => acts.download([item.id])}>
                  <DownloadIcon size={18} />
                </button>
              </Tip>
            )}
            {can.link && (
              <Tip text="Copy the link">
                <button type="button" aria-label="Copy the link" className={icon} onClick={() => acts.copyLink(item.id)}>
                  <LinkIcon size={18} />
                </button>
              </Tip>
            )}
            {can.update && (
              <button type="button" className={cn(solid, "ms-2 h-10 rounded-[12px] px-3 text-[16px]")} onClick={() => acts.window({ name: "share", id: item.id })}>
                Share
              </button>
            )}
          </div>
        </header>
      )}
      <div className="relative flex min-h-0 flex-1">
        {item.kind === "video" ? <VideoStage item={item} film={film} /> : <Stage item={item} zoom={zoom} onZoom={setZoom} />}
        {tab && (
          <SidePanel
            title={{ comments: "Comments", info: "Info", activity: "Activity" }[tab]}
            icon={tab === "comments" ? <MessageTextIcon size={18} /> : tab === "info" ? <InfoIcon size={18} /> : <ClockIcon size={18} />}
            onClose={() => onTab(null)}
            className="max-md:inset-x-0 max-md:top-auto max-md:bottom-0 max-md:h-[72%] max-md:rounded-t-[18px] max-md:border-t max-md:border-line max-md:slide-in-from-right-0! max-md:slide-in-from-bottom-10!"
          >
            {tab === "comments" ? <Comments file={item} film={film} {...talk} /> : <Details ids={[item.id]} tab={tab} onTab={onTab} activity={activity} />}
          </SidePanel>
        )}
      </div>
    </div>
  )
}

const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3]

/** A document as its pages, one under the other, or a picture that fits. */
function Stage({ item, zoom, onZoom }: { item: StoneFilesItem; zoom: number; onZoom: (zoom: number) => void }) {
  const { draw } = useKit()
  const paged = item.kind === "document" || item.kind === "slides"
  const ratio = item.ratio ?? (paged ? 0.773 : 1.4)
  const pages = Array.from({ length: paged ? item.pages ?? 1 : 1 }, (_, n) => draw?.(item, { page: n + 1 }))
  const picture = item.src ?? item.thumbnail
  if (!pages[0] && !picture)
    return (
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 bg-canvas px-6 text-center">
        <span className="mb-4 flex size-24 items-center justify-center rounded-[8px] border border-line-strong bg-surface">
          <KindMark kind={item.kind} className="size-11" />
        </span>
        <h2 className={cn(wide, "text-[18px]")}>{item.size ? "There is no preview of this file" : "This file is still empty"}</h2>
        <p className="text-ink-2">{item.size ? "Download it to open it on your computer." : "Open it in your editor to start writing."}</p>
      </div>
    )
  return (
    <div tabIndex={0} role="group" aria-label={paged ? `${pages.length} ${pages.length === 1 ? "page" : "pages"}` : "Picture"} className="@container-[size] min-w-0 flex-1 overflow-auto overscroll-contain bg-canvas focus-ring-inset" onDoubleClick={() => onZoom(zoom === 1 ? 2 : 1)}>
      <div className={cn("flex min-h-full w-max min-w-full flex-col items-center gap-6", paged ? "py-8 max-md:py-4" : "justify-center p-8 max-md:p-4")}>
        {pages.map((drawn, n) => (
          <div
            key={n}
            className="relative shrink-0 overflow-hidden bg-surface shadow-[0_2px_24px_rgb(0_0_0/0.10)] transition-[width] duration-200 ease-[cubic-bezier(0.8,0,0.2,1)] motion-reduce:transition-none"
            style={{ aspectRatio: ratio, width: paged ? `calc(min(100cqw - 32px, 816px) * ${zoom})` : `calc(min(100cqw - 32px, (100cqh - 64px) * ${ratio}) * ${zoom})` }}
          >
            {drawn ?? (
              // eslint-disable-next-line @next/next/no-img-element -- it runs in any React app
              <img src={picture} alt={item.name} className="block size-full object-contain" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Plays a video file, or a drawing that moves with the time it is given. */
function VideoStage({ item, film }: { item: StoneFilesItem; film: React.RefObject<Film | null> }) {
  const { draw, phone } = useKit()
  const [at, setAt] = React.useState(item.length ? Math.round(item.length * 0.2) : 0)
  const [length, setLength] = React.useState(item.length ?? 0)
  const [playing, setPlaying] = React.useState(false)
  const [speed, setSpeed] = React.useState(1)
  const [again, setAgain] = React.useState(false)
  const video = React.useRef<HTMLVideoElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const now = React.useRef(at)
  const drawn = draw?.(item, { time: at })
  const real = !drawn && !!item.src

  const seek = React.useCallback(
    (to: number) => {
      now.current = Math.max(0, Math.min(length, to))
      setAt(now.current)
      if (video.current) video.current.currentTime = now.current
    },
    [length]
  )
  React.useImperativeHandle(film, () => ({ at: () => now.current, seek }), [seek])

  /* The drawing has no clock of its own. About 30 times a second is enough for it. */
  React.useEffect(() => {
    if (!playing || real) return
    let last = performance.now()
    let frame = 0
    const tick = (stamp: number) => {
      frame = requestAnimationFrame(tick)
      if (stamp - last < 32) return
      const next = now.current + ((stamp - last) / 1000) * speed
      last = stamp
      if (next >= length && !again) {
        now.current = length
        setAt(length)
        return setPlaying(false)
      }
      now.current = next % length
      setAt(now.current)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, real, speed, again, length])
  React.useEffect(() => {
    if (video.current) video.current.playbackRate = speed
  }, [speed])

  const toggle = React.useCallback(() => {
    if (now.current >= length - 0.05) seek(0)
    if (real) void (playing ? video.current?.pause() : video.current?.play().catch(() => setPlaying(false)))
    else setPlaying(!playing)
  }, [length, seek, real, playing])
  React.useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key !== " " || event.defaultPrevented || (event.target as HTMLElement).closest("input:not([type=range]),textarea,button,a,[role=dialog],[role=menu]")) return
      event.preventDefault()
      toggle()
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [toggle])

  const part = length ? (at / length) * 100 : 0
  return (
    <div ref={stage} className="flex min-w-0 flex-1 flex-col bg-canvas">
      <div className="relative @container-[size] flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <button type="button" tabIndex={-1} aria-hidden onClick={toggle} className="absolute inset-0 z-10 cursor-pointer" />
        <div className="relative overflow-hidden bg-(--night)" style={{ aspectRatio: item.ratio ?? 1.778, width: `min(100cqw, 100cqh * ${item.ratio ?? 1.778})` }}>
          {drawn ?? (
            <video
              ref={video}
              src={item.src}
              loop={again}
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onLoadedMetadata={(event) => setLength(event.currentTarget.duration || length)}
              onTimeUpdate={(event) => {
                now.current = event.currentTarget.currentTime
                setAt(now.current)
              }}
              className="block size-full object-contain"
            />
          )}
        </div>
        {!playing && (
          <span aria-hidden className="pointer-events-none absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-(--night)/85 text-(--night-ink) md:hidden">
            <PlayIcon variant="solid" play="none" size={26} />
          </span>
        )}
      </div>
      <div className="relative h-[3px] shrink-0 bg-line-strong has-[input:focus-visible]:focus-outline">
        <div className="h-full bg-ink" style={{ width: `${part}%` }} />
        <input type="range" aria-label="Time" aria-valuetext={`${clock(at)} of ${clock(length)}`} min={0} max={length} step={0.1} value={at} onChange={(event) => seek(Number(event.target.value))} className="absolute inset-x-0 -top-2 m-0 h-5 w-full cursor-pointer appearance-none bg-transparent opacity-0" />
      </div>
      <div className="relative flex h-16 shrink-0 items-center gap-1 bg-page px-4">
        <Tip text={playing ? "Pause" : "Play"} keys="Space" side="top">
          <button type="button" aria-label={playing ? "Pause" : "Play"} className={icon} onClick={toggle}>
            {playing ? <PauseIcon variant="solid" play="none" size={18} /> : <PlayIcon variant="solid" play="none" size={18} />}
          </button>
        </Tip>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" aria-label={`Speed, ${speed.toFixed(1)}x`} className={cn(icon, "w-auto px-2 text-[13px] font-semibold tabular-nums max-md:w-auto")}>
              {speed.toFixed(speed % 0.5 ? 2 : 1)}x
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" data-density="comfortable" className={cn(panel, "min-w-28 p-2")}>
            <DropdownMenuRadioGroup value={`${speed}`} onValueChange={(next) => setSpeed(Number(next))}>
              {[0.5, 1, 1.25, 1.5, 2].map((one) => (
                <DropdownMenuRadioItem key={one} value={`${one}`} className={menuRow}>
                  {one}x
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tip text={again ? "Play once" : "Play again and again"} side="top">
          <button type="button" aria-label="Repeat" aria-pressed={again} className={cn(icon, "aria-pressed:bg-raised aria-pressed:text-(--link)")} onClick={() => setAgain(!again)}>
            <LoaderMark />
          </button>
        </Tip>
        {[-10, 10].map((step) => (
          <Tip key={step} text={step < 0 ? "Back 10 seconds" : "On 10 seconds"} side="top">
            <button type="button" aria-label={step < 0 ? "Back 10 seconds" : "On 10 seconds"} className={cn(icon, "max-[380px]:hidden")} onClick={() => seek(now.current + step)}>
              <SkipMark back={step < 0} />
            </button>
          </Tip>
        ))}
        <p className="absolute inset-x-0 mx-auto w-fit tabular-nums max-md:static max-md:mx-0 max-md:ms-auto max-md:pe-1">
          {clock(at)} / {clock(length)}
        </p>
        {!phone && (
          <Tip text="Full screen" side="top">
            <button type="button" aria-label="Full screen" className={cn(icon, "ms-auto")} onClick={() => void (document.fullscreenElement ? document.exitFullscreen() : stage.current?.requestFullscreen?.().catch(() => {}))}>
              <ExpandIcon size={18} />
            </button>
          </Tip>
        )}
      </div>
    </div>
  )
}

const LoaderMark = () => (
  <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.12" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 8V6.5a2 2 0 0 1 2-2H14m-2.5-2.5L14 4.5 11.5 7M15.5 10v1.5a2 2 0 0 1-2 2H4m2.5 2.5L4 13.5 6.5 11" />
  </svg>
)

const SkipMark = ({ back }: { back: boolean }) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <g transform={back ? undefined : "matrix(-1 0 0 1 20 0)"}>
      <path d="M3.5 10.5a6.5 6.5 0 0 1 11.8-3.8M3.5 10.5a6.5 6.5 0 0 0 1.3 3.9M7.8 7H3.6V2.8" />
    </g>
    <text x="10.5" y="16.5" textAnchor="middle" fontSize="8" fontWeight="700" stroke="none" fill="currentColor">
      10
    </text>
  </svg>
)

/* Comments */

function Comments({ file, film, talk, onComment, onUpdateComment, onDeleteComment, time }: { file: StoneFilesItem; film: React.RefObject<Film | null> } & Talk) {
  const { me, can, acts } = useKit()
  const [order, setOrder] = React.useState<"new" | "old" | "time">("new")
  const [done, setDone] = React.useState(false)
  const [reply, setReply] = React.useState<string | null>(null)
  const [focus, setFocus] = React.useState(0)
  const threads = talk
    .filter((one) => !one.reply && !!one.resolved === done)
    .sort((a, b) => (order === "new" ? b.at.localeCompare(a.at) : order === "old" ? a.at.localeCompare(b.at) : (a.time ?? 1e9) - (b.time ?? 1e9)))
  const finished = talk.filter((one) => !one.reply && one.resolved).length
  const complain = (failed?: { error: string }, what = "That was not saved.") => failed && acts.say({ text: `${what} ${failed.error}`, bad: true })
  const send = (text: string, stamp?: number) => {
    if (!me || !onComment) return
    void onComment({ id: newId("comment"), file: file.id, by: me, at: time(), text, time: stamp, reply: reply ?? undefined }).then((failed) => complain(failed, "Your comment was not sent."))
    setReply(null)
    setDone(false)
  }
  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-6">
        {(talk.length > 1 || finished > 0) && (
          <div className="flex gap-2 pb-9">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" className={cn(pill, "text-[12px]")}>
                  Sort by
                  <ChevronDownIcon size={12} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" data-density="comfortable" className={cn(panel, "min-w-44 p-2")}>
                <DropdownMenuRadioGroup value={order} onValueChange={(next) => setOrder(next as typeof order)}>
                  <DropdownMenuRadioItem value="new" className={menuRow}>
                    Newest first
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="old" className={menuRow}>
                    Oldest first
                  </DropdownMenuRadioItem>
                  {file.kind === "video" && (
                    <DropdownMenuRadioItem value="time" className={menuRow}>
                      Time in the video
                    </DropdownMenuRadioItem>
                  )}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {(finished > 0 || done) && (
              <button type="button" aria-pressed={done} className={cn(pill, "text-[12px]")} onClick={() => setDone(!done)}>
                Resolved ({finished})
              </button>
            )}
          </div>
        )}
        {!threads.length && <p className="text-[13px] text-ink-2">{done ? "Nothing is resolved yet." : "Comments on this file will show up here."}</p>}
        <ul className="flex flex-col gap-8">
          {threads.map((one) => {
            const answers = talk.filter((other) => other.reply === one.id).sort((a, b) => a.at.localeCompare(b.at))
            return (
              <li key={one.id} className="duration-200 animate-in fade-in-0">
                <Said
                  one={one}
                  line={answers.length > 0}
                  onTime={film.current || file.kind === "video" ? (to) => film.current?.seek(to) : undefined}
                  onResolve={can.commentEdit ? () => void onUpdateComment(one.id, { resolved: !one.resolved }).then((failed) => complain(failed)) : undefined}
                  onReply={onComment ? () => (setReply(one.id), setFocus((n) => n + 1)) : undefined}
                  onEdit={(text) => void onUpdateComment(one.id, { text }).then((failed) => complain(failed))}
                  onDelete={() => void onDeleteComment([one.id, ...answers.map((answer) => answer.id)]).then((failed) => complain(failed, "The comment was not deleted."))}
                />
                {answers.map((answer, n) => (
                  <Said
                    key={answer.id}
                    one={answer}
                    line={n < answers.length - 1}
                    onEdit={(text) => void onUpdateComment(answer.id, { text }).then((failed) => complain(failed))}
                    onDelete={() => void onDeleteComment([answer.id]).then((failed) => complain(failed, "The comment was not deleted."))}
                  />
                ))}
              </li>
            )
          })}
        </ul>
      </div>
      {onComment && me && <Composer key={file.id} film={file.kind === "video" ? film : undefined} reply={talk.find((one) => one.id === reply)} onNoReply={() => setReply(null)} focus={focus} onSend={send} />}
    </>
  )
}

function Said({ one, line, onTime, onResolve, onReply, onEdit, onDelete }: { one: StoneFilesComment; line: boolean; onTime?: (to: number) => void; onResolve?: () => void; onReply?: () => void; onEdit: (text: string) => void; onDelete: () => void }) {
  const { people, me, now, can } = useKit()
  const [editing, setEditing] = React.useState(false)
  const [text, setText] = React.useState(one.text)
  const after = useAfter()
  const mine = one.by === me && (can.commentEdit || can.commentDelete)
  const names = [...people.values()].map((person) => `@${person.name}`)
  const parts = names.length ? one.text.split(new RegExp(`(${names.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`)) : [one.text]
  const save = () => {
    setEditing(false)
    if (text.trim() && text.trim() !== one.text) onEdit(text.trim())
    else setText(one.text)
  }
  return (
    <article className="group/said flex gap-2" aria-label={`${people.get(one.by)?.name ?? "Someone"}`}>
      <span className="flex shrink-0 flex-col items-center">
        <Face id={one.by} size={24} />
        {line && <span aria-hidden className="w-px flex-1 bg-ink-2" />}
      </span>
      <div className="min-w-0 flex-1 pb-5 text-[13px]">
        <div className="flex h-9 items-start">
          <p className="min-w-0 flex-1 leading-[18px]">
            <b className="block truncate font-semibold">{people.get(one.by)?.name ?? "Someone"}</b>
            <span className="text-[12px] text-ink-2">{ago(one.at, now)}</span>
          </p>
          <span className="-mt-1 flex opacity-0 group-focus-within/said:opacity-100 group-hover/said:opacity-100 has-aria-expanded:opacity-100 [@media(hover:none)]:opacity-100">
            {mine && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" aria-label="More for this comment" className={cn(icon, "text-ink-2")}>
                    <MoreIcon size={16} className="rotate-90" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" data-density="comfortable" className={cn(panel, "min-w-36 p-2")} onCloseAutoFocus={after.closed}>
                  {can.commentEdit && (
                    <DropdownMenuItem className={menuRow} onSelect={() => after.run(() => setEditing(true))}>
                      Edit
                    </DropdownMenuItem>
                  )}
                  {can.commentDelete && (
                    <DropdownMenuItem className={menuRow} onSelect={onDelete}>
                      Delete
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {onResolve && (
              <Tip text={one.resolved ? "Open again" : "Resolve"}>
                <button type="button" aria-label={one.resolved ? "Open again" : "Resolve"} className={cn(icon, "text-ink-2")} onClick={onResolve}>
                  <CircleCheckIcon size={17} variant={one.resolved ? "solid" : "outline"} />
                </button>
              </Tip>
            )}
          </span>
        </div>
        {editing ? (
          <div className="pt-1.5">
            <textarea
              autoFocus
              aria-label="Edit your comment"
              onFocus={(event) => event.target.setSelectionRange(one.text.length, one.text.length)}
              value={text}
              rows={3}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  save()
                }
                if (event.key === "Escape") {
                  event.stopPropagation()
                  event.nativeEvent.stopImmediatePropagation()
                  setText(one.text)
                  setEditing(false)
                }
              }}
              className={cn(field, "h-auto resize-none py-2 text-[13px]")}
            />
            <div className="mt-2 flex gap-2">
              <button type="button" className={solid} onClick={save}>
                Save
              </button>
              <button type="button" className={quiet} onClick={() => (setText(one.text), setEditing(false))}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="pt-1.5 leading-5 break-words whitespace-pre-wrap">
            {one.time !== undefined && (
              <button type="button" disabled={!onTime} onClick={() => onTime?.(one.time ?? 0)} className="me-1.5 rounded-[4px] text-(--link) tabular-nums enabled:hover:underline focus-ring">
                {clock(one.time).padStart(5, "0")}
              </button>
            )}
            {parts.map((part, n) => (names.includes(part) ? <span key={n} className="text-(--link)">{part}</span> : part))}
          </p>
        )}
        {onReply && !editing && (
          <button type="button" onClick={onReply} className="mt-1.5 rounded-[4px] py-1 text-[12px] font-semibold text-ink-2 hover:text-ink hover:underline focus-ring">
            Reply
          </button>
        )}
      </div>
    </article>
  )
}

function Composer({ film, reply, onNoReply, focus, onSend }: { film?: React.RefObject<Film | null>; reply?: StoneFilesComment; onNoReply: () => void; focus: number; onSend: (text: string, time?: number) => void }) {
  const { me, people } = useKit()
  const [text, setText] = React.useState("")
  const [stamp, setStamp] = React.useState<number | undefined>()
  const input = React.useRef<HTMLTextAreaElement>(null)
  React.useEffect(() => {
    if (focus) input.current?.focus()
  }, [focus])
  const send = () => {
    if (!text.trim()) return
    onSend(text.trim(), stamp)
    setText("")
    setStamp(undefined)
  }
  return (
    <div className="shrink-0 border-t border-line bg-fill max-md:pb-[env(safe-area-inset-bottom)]">
      {(reply || stamp !== undefined) && (
        <div className="flex flex-wrap items-center gap-2 px-4 pt-3 text-[12px]">
          {reply && (
            <span className="flex h-7 items-center gap-1 rounded-full bg-hover ps-3 pe-1">
              Reply to {people.get(reply.by)?.name}
              <button type="button" aria-label="Do not reply" onClick={onNoReply} className="flex size-5 items-center justify-center rounded-full hover:bg-line focus-ring">
                <XIcon size={11} />
              </button>
            </span>
          )}
          {stamp !== undefined && (
            <span className="flex h-7 items-center gap-1 rounded-full bg-hover ps-3 pe-1 text-(--link) tabular-nums">
              At {clock(stamp)}
              <button type="button" aria-label="Take the time off" onClick={() => setStamp(undefined)} className="flex size-5 items-center justify-center rounded-full text-ink hover:bg-line focus-ring">
                <XIcon size={11} />
              </button>
            </span>
          )}
        </div>
      )}
      <div className="flex min-h-[63px] items-center gap-2 ps-4 pe-3">
        <Face id={me} size={24} />
        <textarea
          ref={input}
          rows={1}
          value={text}
          aria-label="Write a comment"
          placeholder="Write a comment"
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              send()
            }
            if (event.key === "Escape") {
              event.stopPropagation()
              event.nativeEvent.stopImmediatePropagation()
              if (reply) onNoReply()
              else event.currentTarget.blur()
            }
          }}
          className="field-sizing-content max-h-32 min-w-0 flex-1 resize-none bg-transparent py-2 text-[13px] leading-5 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-md:text-[16px]"
        />
        {film && stamp === undefined && (
          <Tip text="Add the time in the video" side="top">
            <button type="button" aria-label="Add the time in the video" className={icon} onClick={() => (setStamp(Math.floor(film.current?.at() ?? 0)), input.current?.focus())}>
              <ClockIcon size={15} />
            </button>
          </Tip>
        )}
        <DropdownMenu>
          <Tip text="Name someone" side="top">
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="Name someone" className={icon}>
                <AtSignIcon size={15} />
              </button>
            </DropdownMenuTrigger>
          </Tip>
          <DropdownMenuContent side="top" align="end" data-density="comfortable" className={cn(panel, "w-56 p-2")} onCloseAutoFocus={(event) => (event.preventDefault(), input.current?.focus())}>
            {[...people.values()]
              .filter((person) => person.id !== me)
              .map((person) => (
                <DropdownMenuItem key={person.id} className={menuRow} onSelect={() => setText((was) => `${was}${was && !was.endsWith(" ") ? " " : ""}@${person.name} `)}>
                  <Face id={person.id} size={20} />
                  {person.name}
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {text.trim() && (
          <button type="button" className={cn(solid, "max-md:h-9")} onClick={send}>
            Send
          </button>
        )}
      </div>
    </div>
  )
}

/* Uploads */

type TrayHandle = { add: (uploads: StoneFilesUpload[]) => void }
type Sending = StoneFilesUpload & { state: "waiting" | "sending" | "done" | "skipped" | "failed"; part: number; why?: string; made?: string }

const AT_ONCE = 3

/** Sends files three at a time and shows how far they are. What failed can be tried again. */
function Tray({
  ref,
  first,
  onUpload,
  onDone,
  placeName,
  onPlace,
  onOpen,
  onAdd,
}: {
  ref: React.Ref<TrayHandle>
  first: StoneFilesUpload[]
  onUpload: NonNullable<StoneFilesScreenProps["onUpload"]>
  onDone: (upload: StoneFilesUpload, saved: Partial<StoneFilesItem> | void) => string
  placeName: (id?: string) => string
  onPlace: (id?: string) => void
  onOpen: (id: string) => void
  onAdd?: Upload
}) {
  const [rows, setRows] = React.useState<Sending[]>([])
  const [open, setOpen] = React.useState(true)
  const [show, setShow] = React.useState<"all" | "done" | "skipped" | "failed">("all")
  const live = React.useRef<Sending[]>([])
  const jobs = React.useRef(new Map<string, AbortController>())
  const started = React.useRef(0)
  const [left, setLeft] = React.useState<number | null>(null)
  const latest = useLatest({ send: onUpload, done: onDone })

  /* These only use what stays the same between two drawings, so an upload can call an older one. */
  function write(next: Sending[]) {
    live.current = next
    setRows(next)
  }
  function patch(id: string, values: Partial<Sending>) {
    write(live.current.map((row) => (row.id === id ? { ...row, ...values } : row)))
  }
  function pump() {
    const room = AT_ONCE - live.current.filter((row) => row.state === "sending").length
    for (const row of live.current.filter((one) => one.state === "waiting").slice(0, Math.max(0, room))) {
      const stop = new AbortController()
      jobs.current.set(row.id, stop)
      patch(row.id, { state: "sending", part: 0, why: undefined })
      const progress = (part: number) => {
        if (stop.signal.aborted) return
        patch(row.id, { part: Math.max(0, Math.min(1, part)) })
        const going = live.current.filter((one) => one.state === "sending" || one.state === "waiting")
        const sent = live.current.reduce((sum, one) => sum + (one.state === "done" || one.state === "sending" ? one.size * (one.state === "done" ? 1 : one.part) : 0), 0)
        const speed = sent / Math.max(1, Date.now() - started.current)
        setLeft(speed ? Math.ceil(going.reduce((sum, one) => sum + one.size * (1 - one.part), 0) / speed / 1000) : null)
      }
      void attempt(() => latest.send(row, { progress, signal: stop.signal }), "Try again.").then((done) => {
        if (jobs.current.get(row.id) !== stop) return
        jobs.current.delete(row.id)
        if (stop.signal.aborted) patch(row.id, { state: "skipped" })
        else if (done.ok) patch(row.id, { state: "done", part: 1, made: latest.done(row, done.value as Partial<StoneFilesItem> | void) })
        else patch(row.id, { state: "failed", why: done.message })
        pump()
      })
    }
  }
  function add(uploads: StoneFilesUpload[]) {
    const busy = live.current.some((row) => row.state === "sending" || row.state === "waiting")
    if (!busy) started.current = Date.now()
    /* A new batch starts a new list, but what failed stays until someone has seen it. */
    write([...(busy ? live.current : live.current.filter((row) => row.state === "failed")), ...uploads.map((upload) => ({ ...upload, state: "waiting" as const, part: 0 }))])
    setOpen(true)
    setShow("all")
    pump()
  }
  React.useImperativeHandle(ref, () => ({ add }))

  React.useEffect(() => {
    const running = jobs.current
    if (first.length && !live.current.length) queueMicrotask(() => !live.current.length && add(first))
    return () => {
      running.forEach((job) => job.abort())
      running.clear()
      live.current = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the first uploads start once
  }, [])

  const cancel = (id: string) => {
    jobs.current.get(id)?.abort()
    jobs.current.delete(id)
    patch(id, { state: "skipped" })
    pump()
  }
  if (!rows.length) return null

  const count = (state: Sending["state"]) => rows.filter((row) => row.state === state).length
  const going = count("sending") + count("waiting")
  const failed = count("failed")
  const total = rows.length - count("skipped")
  const kept = rows.filter((row) => show === "all" || row.state === show)
  const parents = [...new Set(kept.map((row) => row.parent))]
  const chip = cn(press, "h-6 shrink-0 rounded-full border border-transparent bg-(--night-2) px-2.5 text-[12px] text-(--night-ink) hover:border-(--night-edge) focus-ring aria-pressed:border-(--night-ink) aria-pressed:bg-(--night-line) max-md:h-9 max-md:px-3.5")
  const plain = cn(press, "inline-flex size-8 items-center justify-center rounded-[8px] text-(--night-ink) hover:bg-(--night-2) focus-ring max-md:size-10")
  const button = cn(wide, press, "h-8 rounded-[8px] border border-(--night-edge) px-3 text-[14px] text-(--night-ink) hover:bg-(--night-2) focus-ring disabled:opacity-50 max-md:h-9")
  return (
    <section aria-label="Uploads" className="absolute end-[25px] bottom-[5.5px] z-30 flex w-[442px] max-w-[calc(100%-16px)] flex-col overflow-hidden rounded-[16px] bg-(--night) text-(--night-ink) shadow-[0_10px_40px_rgb(0_0_0/0.28)] duration-300 ease-[cubic-bezier(0,0,0.4,1)] animate-in fade-in-0 motion-safe:slide-in-from-bottom-6 max-md:end-2 max-md:bottom-16 [--focus:var(--night-bar)]">
      <div inert={!open} className={cn("grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.8,0,0.2,1)] motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="flex min-h-0 flex-col overflow-hidden">
          <div className="flex h-[57px] shrink-0 items-center gap-1.5 ps-4 pe-4">
            <h2 className={cn(wide, "flex-1 text-[16px]")}>Uploads</h2>
            {going > 0 && (
              <button type="button" className={button} onClick={() => rows.filter((row) => row.state === "sending" || row.state === "waiting").forEach((row) => cancel(row.id))}>
                Cancel all
              </button>
            )}
            <button type="button" aria-label="Make smaller" className={plain} onClick={() => setOpen(false)}>
              <ChevronDownIcon size={17} />
            </button>
            {!going && (
              <button type="button" aria-label="Close uploads" className={plain} onClick={() => write([])}>
                <XIcon size={17} />
              </button>
            )}
          </div>
          <div role="group" aria-label="Show" className="flex shrink-0 gap-2 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-width:none]">
            {(
              [
                ["all", "All uploads"],
                ["done", "Completed"],
                ["skipped", "Skipped"],
                ["failed", "Failed"],
              ] as const
            ).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={show === key} className={chip} onClick={() => setShow(key)}>
                {label}
              </button>
            ))}
          </div>
          {failed > 0 && show !== "failed" && (
            <p role="alert" className="flex h-[42px] shrink-0 items-center gap-2.5 bg-(--night-2) px-4 text-[13px]">
              <CircleXIcon size={16} className="shrink-0" />
              {failed === 1 ? "A file was not uploaded" : `${failed} files were not uploaded`}
              <button type="button" className={cn(wide, "rounded-[4px] border-b border-current text-[13px] leading-5 focus-ring")} onClick={() => setShow("failed")}>
                Review {failed === 1 ? "file" : "files"}
              </button>
            </p>
          )}
          <div className="h-[min(298px,calc(100svh-330px))] overflow-y-auto overscroll-contain px-4 pt-4 pb-2 [scrollbar-color:var(--night-edge)_transparent]">
            {!kept.length && <p className="pt-8 text-center text-[13px] text-(--night-ink-2)">Nothing in this list.</p>}
            {parents.map((parent) => (
              <div key={parent ?? ""} className="pb-3">
                <p className="pb-3 text-[13px] font-semibold">
                  Uploading to{" "}
                  <button type="button" className="rounded-[3px] underline underline-offset-2 focus-ring" onClick={() => onPlace(parent)}>
                    {placeName(parent)}
                  </button>
                </p>
                <ul>
                  {kept
                    .filter((row) => row.parent === parent)
                    .map((row) => {
                      const name = splitName(row.name)
                      const busy = row.state === "sending" || row.state === "waiting"
                      return (
                        <li key={row.id} className="relative flex h-[59px] items-center gap-2.5 ps-1">
                          <span aria-hidden className="mb-4 w-4 shrink-0 text-(--night-ink-2)">
                            {row.state === "done" ? <CheckIcon play="mount" size={15} /> : row.state === "failed" ? <CircleXIcon play="none" size={14} /> : row.state === "skipped" ? <MinusIcon play="none" size={14} /> : <LoaderIcon play="none" size={14} className={cn(row.state === "sending" && "motion-safe:animate-spin")} />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={cn("block truncate text-[13px] leading-[18px] font-semibold", !busy && row.state !== "done" && "text-(--night-ink-2)")}>{name.base}</span>
                            <span className="flex items-center gap-2.5 text-[11px] leading-[18px] text-(--night-ink-2)">
                              {name.ending && <span className="rounded-full bg-(--night-2) px-1.5 leading-[15px] font-semibold text-(--night-ink)">{name.ending.toUpperCase()}</span>}
                              <span className="truncate">
                                {row.state === "waiting" ? "Waiting" : row.state === "done" ? sizeOf(row.size) : row.state === "skipped" ? "Cancelled" : row.state === "failed" ? `Upload failed. ${row.why}` : row.part >= 1 ? "Finishing" : `${sizeOf(row.size * row.part)} of ${sizeOf(row.size)}`}
                              </span>
                            </span>
                          </span>
                          {busy && (
                            <button type="button" aria-label={`Cancel ${row.name}`} className={cn(button, "h-7 border-transparent bg-(--night-2) text-[13px]")} onClick={() => cancel(row.id)}>
                              Cancel
                            </button>
                          )}
                          {(row.state === "failed" || row.state === "skipped") && (
                            <button
                              type="button"
                              aria-label={`Try ${row.name} again`}
                              className={cn(button, "h-7 text-[13px]")}
                              onClick={() => {
                                if (!going) started.current = Date.now()
                                patch(row.id, { state: "waiting", part: 0 })
                                pump()
                              }}
                            >
                              Retry
                            </button>
                          )}
                          {row.state === "done" && row.made && (
                            <button type="button" aria-label={`Open ${row.name}`} className={cn(button, "h-7 text-[13px]")} onClick={() => onOpen(row.made ?? "")}>
                              Open
                            </button>
                          )}
                          {busy && (
                            <span role="progressbar" aria-label={row.name} aria-valuenow={Math.round(row.part * 100)} className="absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden rounded-full bg-(--track)">
                              <span className="block h-full rounded-full bg-(--night-bar) transition-[width] duration-300 ease-linear motion-reduce:transition-none" style={{ width: `${row.part * 100}%` }} />
                            </span>
                          )}
                        </li>
                      )
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={cn("m-2 flex h-14 shrink-0 items-center overflow-hidden rounded-[10px] text-white transition-colors duration-200", going ? "bg-(--sending)" : failed ? "bg-(--danger-fill)" : "bg-(--sent)")}>
        <span className={cn("flex h-full w-14 shrink-0 items-center justify-center transition-colors duration-200", going ? "bg-(--sending-2)" : failed ? "bg-black/20" : "bg-(--sent-2)")}>{going ? <UploadIcon play="none" size={22} /> : failed ? <CircleAlertIcon play="mount" size={22} /> : <CheckIcon play="mount" size={24} strokeWidth={1.4} />}</span>
        <p role="status" className="min-w-0 flex-1 ps-3">
          <span className="block truncate font-semibold">{going ? `Uploading ${going} of ${total} ${total === 1 ? "item" : "items"}` : failed ? `${failed} of ${total} failed` : total ? "Upload successful" : "Uploads cancelled"}</span>
          <span className="block truncate text-[12px] leading-4">
            {going ? (left === null ? "Starting" : left < 60 ? `${left} ${left === 1 ? "second" : "seconds"} left` : `${Math.ceil(left / 60)} minutes left`) : `${count("done")} of ${total} uploads complete`}
          </span>
        </p>
        {open && onAdd && (
          <UploadMenu upload={onAdd}>
            <button type="button" className={cn(wide, press, "me-3 inline-flex h-8 items-center gap-1.5 rounded-[8px] px-3 text-[14px] text-white hover:bg-black/15 [--focus:#ffffff] focus-ring")}>
              Add
              <ChevronDownIcon size={13} />
            </button>
          </UploadMenu>
        )}
        {!open && (
          <span className="flex pe-2 [--focus:#ffffff]">
            <button type="button" aria-label="Show uploads" className={cn(plain, "text-white hover:bg-black/15")} onClick={() => setOpen(true)}>
              <ChevronUpIcon size={17} />
            </button>
            {!going && (
              <button type="button" aria-label="Close uploads" className={cn(plain, "text-white hover:bg-black/15")} onClick={() => write([])}>
                <XIcon size={17} />
              </button>
            )}
          </span>
        )}
      </div>
    </section>
  )
}

/* What just happened, and what is under the pointer */

function Snack({ note, onClose }: { note: (Note & { n: number }) | null; onClose: () => void }) {
  const [held, setHeld] = React.useState(false)
  const close = useLatest({ now: onClose })
  React.useEffect(() => {
    if (!note || held) return
    const timer = setTimeout(close.now, note.undo || note.bad ? 8000 : 4000)
    return () => clearTimeout(timer)
  }, [note, held, close])
  return (
    <div role={note?.bad ? "alert" : "status"} className="pointer-events-none absolute inset-x-0 bottom-6 z-[45] mx-auto flex w-full justify-center px-3 max-md:bottom-[calc(140px+env(safe-area-inset-bottom))]">
      {note && (
        <div
          key={note.n}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          className="pointer-events-auto flex min-h-12 max-w-[min(560px,100%)] items-center gap-3 rounded-[12px] bg-(--night) py-1.5 ps-4 pe-2 text-(--night-ink) shadow-[0_8px_30px_rgb(0_0_0/0.25)] duration-200 ease-[cubic-bezier(0,0,0.4,1)] animate-in fade-in-0 motion-safe:slide-in-from-bottom-3 [--focus:var(--night-bar)]"
        >
          {note.bad ? <CircleAlertIcon play="mount" size={17} className="shrink-0 text-(--night-bad)" /> : <CheckIcon play="mount" size={17} className="shrink-0" />}
          <p className="min-w-0 break-words [overflow-wrap:anywhere]">{note.text}</p>
          {note.undo && (
            <button
              type="button"
              className={cn(wide, press, "h-8 shrink-0 rounded-[8px] px-3 text-[14px] underline underline-offset-4 hover:bg-(--night-2) focus-ring max-md:h-10")}
              onClick={() => {
                note.undo?.()
              }}
            >
              Undo
            </button>
          )}
          <button type="button" aria-label="Close" className={cn(press, "flex size-8 shrink-0 items-center justify-center rounded-[8px] hover:bg-(--night-2) focus-ring max-md:size-10")} onClick={onClose}>
            <XIcon size={15} />
          </button>
        </div>
      )}
    </div>
  )
}

function Ghost({ items, ghost, over }: { items: StoneFilesItem[]; ghost: React.RefCallback<HTMLElement>; over: string | null }) {
  const first = items[0]
  if (!first) return null
  return (
    <div
      ref={ghost}
      aria-hidden
      className="pointer-events-none fixed top-0 z-50"
      style={{ left: 0 }}
    >
      <div className="relative duration-150 animate-in fade-in-0 motion-safe:zoom-in-95">
        {items.length > 1 && <span className="absolute inset-0 translate-x-1 translate-y-1 rounded-[10px] border border-line-strong bg-surface" />}
        <span className="relative flex h-11 max-w-[260px] min-w-[160px] items-center gap-3 rounded-[10px] border border-line-strong bg-surface ps-3 pe-4 shadow-(--elev-pop)">
          <Thumb item={first} small />
          <span className="truncate">{first.name}</span>
          {items.length > 1 && <span className="absolute -end-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-(--dot) px-1.5 text-[12px] font-semibold text-white">{items.length}</span>}
        </span>
        {over && <span className="mt-1.5 block w-max max-w-[260px] truncate rounded-[8px] bg-(--night) px-2.5 py-1 text-[12px] text-(--night-ink)">{over}</span>}
      </div>
    </div>
  )
}

/* The menu of a file. One for all of them, put where the click was. */

function useActions(ids: string[], sections: StoneFilesSection[], onSections?: (sections: StoneFilesSection[]) => void): Action[][] {
  const { byId, acts, can } = useKit()
  const items = ids.flatMap((id) => byId.get(id) ?? [])
  if (!items.length) return []
  const one = items.length === 1 ? items[0] : undefined
  const starred = items.every((item) => item.starred)
  const list = (...actions: (Action | false | undefined)[]) => actions.filter((action): action is Action => !!action)
  return [
    list(
      one && { label: one.kind === "folder" ? "Open folder" : one.kind === "link" ? "Open link" : "Open", icon: one.kind === "folder" ? <FolderOpenIcon /> : <ExpandIcon />, run: () => acts.open(one.id) },
      can.download && { label: "Download", icon: <DownloadIcon />, run: () => acts.download(ids) }
    ),
    list(
      can.link && one && { label: "Copy link", icon: <LinkIcon />, run: () => acts.copyLink(one.id) },
      can.update && one && { label: "Share", icon: <ShareIcon />, run: () => acts.window({ name: "share", id: one.id }) },
      can.update && one && { label: "Link settings", icon: <SettingsIcon />, run: () => acts.window({ name: "share", id: one.id, step: "settings" }) }
    ),
    list(
      can.update && one && { label: "Rename", icon: <TypeIcon />, run: () => acts.rename(one.id) },
      can.move && { label: "Move", icon: <MoveMark />, run: () => acts.window({ name: "place", mode: "move", ids }) },
      can.create && { label: "Copy", icon: <CopyIcon />, run: () => acts.window({ name: "place", mode: "copy", ids }) },
      can.update && { label: starred ? "Take out of starred" : "Add to starred", icon: <StarIcon variant={starred ? "solid" : "outline"} />, run: () => acts.star(ids, !starred) },
      !!onSections &&
        sections.length > 0 && {
          label: "Add to",
          icon: <PlusIcon />,
          sub: sections.map((section) => ({
            label: section.name,
            icon: <FolderIcon />,
            checked: ids.every((id) => section.items.includes(id)),
            run: () => onSections(sections.map((other) => (other.id === section.id ? { ...other, items: ids.every((id) => other.items.includes(id)) ? other.items.filter((id) => !ids.includes(id)) : [...new Set([...other.items, ...ids])] } : other))),
          })),
        },
      can.remove && { label: "Delete", icon: <TrashIcon />, run: () => acts.remove(ids) }
    ),
    list(
      { label: one?.kind === "folder" ? "Folder info" : "File info", icon: <InfoIcon />, run: () => acts.info("info") }
    ),
  ].filter((group) => group.length)
}

const MoveMark = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 1.5v13M1.5 8h13M6 3.3 8 1.5l2 1.8M6 12.7l2 1.8 2-1.8M3.3 6 1.5 8l1.8 2M12.7 6l1.8 2-1.8 2" />
  </svg>
)

function FileMenu({ menu, onClose, back, sections, onSections }: { menu: { ids: string[]; x: number; y: number; n: number } | null; onClose: () => void; back: React.RefObject<HTMLElement | null>; sections: StoneFilesSection[]; onSections?: (sections: StoneFilesSection[]) => void }) {
  const { byId, people, me, phone } = useKit()
  /* The menu keeps its content while it closes. */
  const [last, setLast] = React.useState(menu)
  if (menu && menu !== last) setLast(menu)
  const now = menu ?? last
  const after = useAfter()
  const groups = useActions(now?.ids ?? NOTHING, sections, onSections)
  const one = now?.ids.length === 1 ? byId.get(now.ids[0]) : undefined
  const title = one?.name ?? `${now?.ids.length ?? 0} items`
  if (!now) return null
  const settle = (event: Event) => {
    event.preventDefault()
    back.current?.focus({ preventScroll: true })
    after.closed()
  }
  if (phone)
    return (
      <Sheet open={!!menu} onOpenChange={(open) => !open && onClose()}>
        <SheetContent side="bottom" showCloseButton={false} data-density="comfortable" onCloseAutoFocus={settle} className={cn(look, "gap-0 rounded-t-[20px] p-0 pb-6!")}>
          <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-5">
            {one && <Thumb item={one} small />}
            <SheetTitle className="min-w-0 truncate text-[15px]">{title}</SheetTitle>
            <SheetDescription className="sr-only">What you can do with it</SheetDescription>
          </div>
          {groups.map((group, n) => (
            <div key={n} className="border-b border-line-soft py-1.5 last:border-b-0">
              {group.flatMap((action) =>
                action.sub
                  ? action.sub.map((sub) => (
                      <button key={sub.label} type="button" onClick={() => (after.run(sub.run), onClose())} className="flex h-12 w-full items-center gap-4 px-5 text-start text-[15px] active:bg-hover focus-ring-inset">
                        {sub.checked ? <MinusIcon size={18} /> : <PlusIcon size={18} />}
                        {sub.checked ? `Take out of ${sub.label}` : `Add to ${sub.label}`}
                      </button>
                    ))
                  : [
                      <button key={action.label} type="button" onClick={() => (after.run(action.run), onClose())} className="flex h-12 w-full items-center gap-4 px-5 text-start text-[15px] active:bg-hover focus-ring-inset">
                        {action.icon}
                        {action.label}
                      </button>,
                    ]
              )}
            </div>
          ))}
        </SheetContent>
      </Sheet>
    )
  return (
    <DropdownMenu key={now.n} open={!!menu} onOpenChange={(open) => !open && onClose()}>
      <DropdownMenuTrigger asChild>
        <span aria-hidden className="pointer-events-none fixed size-0" style={{ inset: `${now.y}px auto auto ${now.x}px` }} />
      </DropdownMenuTrigger>
      <DropdownMenuContent aria-label={title} side="right" align="start" sideOffset={0} collisionPadding={12} data-density="comfortable" onCloseAutoFocus={settle} className={cn(panel, "w-[246px] p-0")}>
        <p className="truncate border-b border-line px-4 py-3.5 font-semibold">{title}</p>
        {groups.map((group, n) => (
          <div key={n} className="border-b border-line p-2 last:border-b-0">
            {group.map((action) =>
              action.sub ? (
                <DropdownMenuSub key={action.label}>
                  <DropdownMenuSubTrigger className={menuRow}>
                    {action.icon}
                    {action.label}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent data-density="comfortable" className={cn(panel, "min-w-44 p-2")}>
                    {action.sub.map((sub) => (
                      <DropdownMenuCheckboxItem key={sub.label} checked={!!sub.checked} className={menuRow} onCheckedChange={() => after.run(sub.run)}>
                        {sub.label}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              ) : (
                <DropdownMenuItem key={action.label} className={menuRow} onSelect={() => after.run(action.run)}>
                  {action.icon}
                  {action.label}
                </DropdownMenuItem>
              )
            )}
          </div>
        ))}
        {one && (
          <p className="border-t border-line px-4 py-3 text-[12px] leading-5 text-ink-2">
            Last edited by {one.by === me ? "you" : people.get(one.by ?? "")?.name ?? "someone"}
            <br />
            {when(one.modified)}
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* The windows */

function Windows({
  open,
  onClose,
  back,
  workspace,
  sections,
  onSections,
  onInvite,
  linkTo,
  onCreate,
  time,
  place,
}: {
  open: Window | null
  onClose: () => void
  back: React.RefObject<HTMLElement | null>
  workspace: string
  sections: StoneFilesSection[]
  onSections: (sections: StoneFilesSection[]) => void
  onInvite?: StoneFilesScreenProps["onInvite"]
  linkTo?: StoneFilesScreenProps["linkTo"]
  onCreate: (made: StoneFilesItem[], text: string) => Promise<boolean>
  time: () => string
  place?: string
}) {
  const { byId } = useKit()
  /* A window keeps what is in it while it fades out. */
  const [last, setLast] = React.useState(open)
  if (open && open !== last) setLast(open)
  const now = open ?? last
  const width = { folder: "sm:max-w-[500px]", link: "sm:max-w-[500px]", share: "sm:max-w-[500px]", invite: "sm:max-w-[500px]", place: "sm:max-w-[600px]", pick: "sm:max-w-[600px]", forever: "sm:max-w-[440px]", keys: "sm:max-w-[720px]" }
  const high = now && ["share", "invite", "place", "pick"].includes(now.name)
  return (
    <>
      <div aria-hidden className={cn("pointer-events-none fixed inset-0 z-[48] bg-(--veil) transition-opacity", open ? "opacity-100 duration-300" : "opacity-0 duration-200")} />
      <Dialog open={!!open} onOpenChange={(next) => !next && onClose()}>
        {now && (
          <DialogContent
            showCloseButton={now.name === "keys"}
            data-density="comfortable"
            onOpenAutoFocus={focusWindow}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              if (back.current?.isConnected) back.current.focus({ preventScroll: true })
            }}
            className={cn(look, "gap-0 border-0 p-8 text-[14px] leading-5 max-sm:p-5", width[now.name], high && "sm:mt-[min(102px,10.8svh)] sm:mb-auto sm:max-h-[calc(100dvh-min(102px,10.8svh)-24px)]")}
          >
            {now.name === "folder" && <FolderWindow parent={now.parent ?? undefined} workspace={workspace} onClose={onClose} onCreate={onCreate} time={time} />}
            {now.name === "link" && <LinkWindow parent={now.parent ?? undefined} onClose={onClose} onCreate={onCreate} time={time} />}
            {now.name === "share" && (byId.get(now.id) ? <ShareWindow key={now.id} item={byId.get(now.id) as StoneFilesItem} first={now.step} onClose={onClose} workspace={workspace} linkTo={linkTo} /> : <DialogTitle>That file is gone</DialogTitle>)}
            {now.name === "invite" && <InviteWindow onInvite={onInvite} onClose={onClose} workspace={workspace} />}
            {now.name === "place" && <PlaceWindow mode={now.mode} ids={now.ids} start={byId.get(now.ids[0])?.parent ?? place} onClose={onClose} onCreate={onCreate} time={time} />}
            {now.name === "pick" && (
              <PlaceWindow
                mode="pick"
                ids={sections.find((section) => section.id === now.section)?.items ?? NOTHING}
                title={`Add to ${sections.find((section) => section.id === now.section)?.name ?? "pinned"}`}
                onPick={(id) => onSections(sections.map((section) => (section.id === now.section ? { ...section, items: [...new Set([...section.items, id])] } : section)))}
                onClose={onClose}
                onCreate={onCreate}
                time={time}
              />
            )}
            {now.name === "forever" && <ForeverWindow ids={now.ids} onClose={onClose} />}
            {now.name === "keys" && <KeysWindow />}
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}

const windowTitle = cn(wide, "text-[16px] leading-6 tracking-[0.01em]")

function FolderWindow({ parent, workspace, onClose, onCreate, time }: { parent?: string; workspace: string; onClose: () => void; onCreate: (made: StoneFilesItem[], text: string) => Promise<boolean>; time: () => string }) {
  const { inside, me, people, acts, accessOf, byId } = useKit()
  const above = parent ? byId.get(parent) : undefined
  const [name, setName] = React.useState("")
  const [open, setOpen] = React.useState<"team" | "some">("team")
  const id = React.useId()
  const taken = inside(parent).some((item) => item.name.toLowerCase() === name.trim().toLowerCase())
  const problem = taken ? "There is a folder or file with that name here already." : /[\\/]/.test(name) ? "A name can't have a slash in it." : null
  const everyone = above ? `Everyone in ${above.name}` : `Everyone at ${workspace || "the team"}`
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (!name.trim() || problem) return
        const all = above ? undefined : [...people.keys()].map((person) => ({ person, role: "edit" as const }))
        const item: StoneFilesItem = { id: newId("folder"), name: name.trim(), kind: "folder", parent, folder: parent ? undefined : open === "team" ? "team" : "member", modified: time(), by: me, access: open === "team" ? all : me ? [{ person: me, role: "owner" }] : [] }
        onClose()
        void onCreate([item], `Made the folder "${item.name}"`)
        if (open === "some") acts.window({ name: "share", id: item.id })
      }}
    >
      <DialogTitle className="sr-only">New folder</DialogTitle>
      <DialogDescription className="sr-only">Give it a name and choose who can open it</DialogDescription>
      <label htmlFor={id} className="font-semibold">
        Folder name
      </label>
      <input id={id} autoFocus value={name} autoComplete="off" placeholder="New folder" aria-invalid={!!problem} aria-describedby={problem ? `${id}-problem` : undefined} onChange={(event) => setName(event.target.value)} className={cn(field, "mt-3 aria-invalid:border-danger")} />
      {problem && (
        <p id={`${id}-problem`} role="alert" className="mt-2 text-[13px] text-danger-ink">
          {problem}
        </p>
      )}
      <fieldset className="mt-5">
        <legend className="font-semibold">Who will have access</legend>
        <p className="mb-3 text-[12px] text-ink-2">Choose who can open this folder.</p>
        {(
          [
            ["team", everyone, above ? `${accessOf(above).length} people` : `${people.size} people`],
            ["some", "Only the people I choose", "You pick them next"],
          ] as const
        ).map(([value, label, hint]) => (
          <label key={value} className="relative mb-2 flex h-[73px] cursor-pointer items-center gap-3 rounded-[8px] border border-line-field px-3.5 transition-colors duration-100 has-checked:border-ink has-checked:bg-fill has-checked:shadow-[inset_0_0_0_0.5px_var(--ink)] has-focus-visible:focus-outline">
            <input type="radio" name={`${id}-who`} value={value} checked={open === value} onChange={() => setOpen(value)} className="peer sr-only" />
            <span aria-hidden className={cn("flex size-[17px] items-center justify-center rounded-full", open === value ? "bg-ink text-page" : "border border-edge")}>
              {open === value && <CheckIcon play="mount" size={11} strokeWidth={1.6} />}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-semibold">{label}</span>
              <span className="block text-[12px] text-ink-2">{hint}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="mt-8 flex justify-end gap-2">
        <button type="button" className={cn(quiet, large)} onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className={cn(solid, large)} disabled={!name.trim() || !!problem}>
          {open === "team" ? "Create" : "Continue"}
        </button>
      </div>
    </form>
  )
}

function LinkWindow({ parent, onClose, onCreate, time }: { parent?: string; onClose: () => void; onCreate: (made: StoneFilesItem[], text: string) => Promise<boolean>; time: () => string }) {
  const { inside, me } = useKit()
  const [href, setHref] = React.useState("")
  const [name, setName] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const id = React.useId()
  const full = /^[a-z][a-z\d+.-]*:/i.test(href.trim()) ? href.trim() : `https://${href.trim()}`
  const good = /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(full)
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (!good) return
        const text = name.trim() || new URL(full).hostname.replace(/^www\./, "")
        const item: StoneFilesItem = { id: newId("link"), name: freeName(`${text}.web`, inside(parent).map((one) => one.name)), kind: "link", href: full, size: full.length, parent, modified: time(), by: me }
        onClose()
        void onCreate([item], `Made "${item.name}"`)
      }}
    >
      <DialogTitle className={windowTitle}>New web shortcut</DialogTitle>
      <DialogDescription className="mt-1 text-[13px]">A file that opens a page on the web.</DialogDescription>
      <label htmlFor={id} className="mt-6 block font-semibold">
        Address
      </label>
      <input id={id} autoFocus type="url" inputMode="url" value={href} autoComplete="off" placeholder="example.com/page" aria-invalid={tried && !good} aria-describedby={tried && !good ? `${id}-problem` : undefined} onChange={(event) => setHref(event.target.value)} className={cn(field, "mt-3 aria-invalid:border-danger")} />
      {tried && !good && (
        <p id={`${id}-problem`} role="alert" className="mt-2 text-[13px] text-danger-ink">
          Type a web address, such as example.com.
        </p>
      )}
      <label htmlFor={`${id}-name`} className="mt-5 block font-semibold">
        Name
      </label>
      <input id={`${id}-name`} value={name} autoComplete="off" placeholder="Leave empty to use the address" onChange={(event) => setName(event.target.value)} className={cn(field, "mt-3")} />
      <div className="mt-8 flex justify-end gap-2">
        <button type="button" className={cn(quiet, large)} onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className={cn(solid, large)} disabled={!href.trim()}>
          Create
        </button>
      </div>
    </form>
  )
}

/** People by name or email, as chips, with the ones that fit in a list below. */
function PeopleField({ value, onChange, skip = NOTHING, placeholder, autoFocus, onFocus }: { value: string[]; onChange: (value: string[]) => void; skip?: string[]; placeholder: string; autoFocus?: boolean; onFocus?: () => void }) {
  const { people } = useKit()
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const [bad, setBad] = React.useState(false)
  const id = React.useId()
  const word = text.trim().toLowerCase()
  const fits = word ? [...people.values()].filter((person) => !value.includes(person.id) && !skip.includes(person.id) && (person.name.toLowerCase().includes(word) || person.email?.toLowerCase().includes(word))).slice(0, 5) : []
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim())
  const add = (person?: string) => {
    const next = person ?? (email ? [...people.values()].find((one) => one.email?.toLowerCase() === word)?.id ?? text.trim() : undefined)
    if (!next) return setBad(!!word)
    if (!value.includes(next)) onChange([...value, next])
    setText("")
    setAt(0)
    setBad(false)
  }
  return (
    <div className="relative min-w-0 flex-1">
      <div className={cn(field, "flex h-auto min-h-12 cursor-text flex-wrap items-center gap-1.5 py-1.5 has-[input:focus-visible]:border-ink has-[input:focus-visible]:shadow-[0_0_0_3px_var(--focus)]")} onClick={(event) => event.currentTarget.querySelector("input")?.focus()}>
        {value.map((one) => (
          <span key={one} className="flex h-7 max-w-full items-center gap-1.5 rounded-full bg-hover ps-1 pe-1 text-[13px]">
            <Face id={one} size={20} />
            <span className="truncate">{people.get(one)?.name ?? one}</span>
            <button type="button" aria-label={`Take off ${people.get(one)?.name ?? one}`} onClick={() => onChange(value.filter((other) => other !== one))} className="flex size-5 shrink-0 items-center justify-center rounded-full hover:bg-line focus-ring">
              <XIcon size={11} />
            </button>
          </span>
        ))}
        <input
          role="combobox"
          aria-label={placeholder}
          aria-expanded={fits.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={fits[at] ? `${id}-${at}` : undefined}
          aria-invalid={bad}
          aria-describedby={bad ? `${id}-problem` : undefined}
          autoFocus={autoFocus}
          autoComplete="off"
          value={text}
          placeholder={value.length ? "" : placeholder}
          onFocus={onFocus}
          onChange={(event) => {
            setText(event.target.value)
            setAt(0)
            setBad(false)
          }}
          onBlur={() => email && add()}
          onKeyDown={(event) => {
            if ((event.key === "ArrowDown" || event.key === "ArrowUp") && fits.length) {
              event.preventDefault()
              setAt((at + (event.key === "ArrowDown" ? 1 : -1) + fits.length) % fits.length)
            }
            if ((event.key === "Enter" || event.key === "," || (event.key === "Tab" && word)) && word) {
              event.preventDefault()
              add(fits[at]?.id)
            }
            if (event.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1))
            if (event.key === "Escape" && text) {
              event.stopPropagation()
              event.nativeEvent.stopImmediatePropagation()
              setText("")
            }
          }}
          className="h-8 min-w-[60px] flex-1 bg-transparent outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-md:text-[16px]"
        />
      </div>
      {bad && (
        <p id={`${id}-problem`} role="alert" className="mt-2 text-[13px] text-danger-ink">
          Nobody here has that name. Type a whole email address to add someone new.
        </p>
      )}
      {fits.length > 0 && (
        <ul id={`${id}-list`} role="listbox" aria-label="People" className="absolute inset-x-0 top-full z-10 mt-1 rounded-[8px] border border-line bg-surface p-1.5 shadow-(--elev-pop)">
          {fits.map((person, n) => (
            <li key={person.id} id={`${id}-${n}`} role="option" aria-selected={n === at} onPointerMove={() => setAt(n)} onPointerDown={(event) => (event.preventDefault(), add(person.id))} className="flex h-[52px] cursor-pointer items-center gap-3 rounded-[6px] px-2.5 aria-selected:bg-hover">
              <Face id={person.id} />
              <span className="min-w-0">
                <span className="block truncate">{person.name}</span>
                <span className="block truncate text-[12px] leading-4 text-ink-2">{person.email}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** A list to choose from, written as words with a chevron. */
function Choose<T extends string>({ label, value, options, onChange, extra, className }: { label: string; value: T; options: [T, string, string?][]; onChange: (value: T) => void; extra?: { label: string; run: () => void }; className?: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={`${label}, ${options.find(([one]) => one === value)?.[1]}`} className={cn(press, "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[8px] px-2 text-ink-2 hover:bg-fill hover:text-ink focus-ring aria-expanded:bg-fill max-md:h-10", className)}>
          {options.find(([one]) => one === value)?.[1]}
          <ChevronDownIcon size={13} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-density="comfortable" className={cn(panel, "w-[260px] p-2")}>
        <DropdownMenuRadioGroup value={value} onValueChange={(next) => onChange(next as T)}>
          {options.map(([one, text, hint]) => (
            <DropdownMenuRadioItem key={one} value={one} className={cn(menuRow, "h-auto min-h-[34px] py-1.5")}>
              <span>
                <span className="block first-letter:uppercase">{text}</span>
                {hint && <span className="block text-[12px] leading-4 text-ink-2">{hint}</span>}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        {extra && (
          <>
            <DropdownMenuSeparator className="-mx-2 my-2" />
            <DropdownMenuItem className={menuRow} onSelect={extra.run}>
              {extra.label}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const ROLES: ["edit" | "view", string, string][] = [
  ["edit", "can edit", "Change, delete, comment and share"],
  ["view", "can view", "Look, download and comment"],
]
const FRESH: StoneFilesLink = { for: "view", who: "anyone", downloads: true, expires: "never" }

function ShareWindow({ item, first, onClose, workspace, linkTo }: { item: StoneFilesItem; first?: "settings"; onClose: () => void; workspace: string; linkTo?: StoneFilesScreenProps["linkTo"] }) {
  const { people, me, accessOf, inside, acts } = useKit()
  const [step, setStep] = React.useState<"people" | "add" | "settings">(first ?? "people")
  const [chips, setChips] = React.useState<string[]>([])
  const [role, setRole] = React.useState<"edit" | "view">("edit")
  const [draft, setDraft] = React.useState<StoneFilesLink>(item.link ?? FRESH)
  const [copied, setCopied] = React.useState(false)
  const access = accessOf(item)
  const count = item.kind === "folder" ? inside(item.id).length : 0
  const what = item.kind === "folder" ? "folder" : "file"
  const id = React.useId()
  const name = (person: string) => people.get(person)?.name ?? person
  const save = (next: StoneFilesAccess[], said: string) => void acts.update([item.id], { access: next }, said)
  const about = (
    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] leading-4 text-ink-2">
      {item.kind === "folder" ? <FolderIcon play="none" size={14} /> : <FileTextIcon play="none" size={14} />}
      <span className="truncate">{item.name}</span>
      <span aria-hidden>•</span>
      <span className="shrink-0">{item.kind === "folder" ? `${count} ${count === 1 ? "item" : "items"}` : sizeOf(item.size ?? 0)}</span>
    </p>
  )
  const copy = linkTo && (
    <button
      type="button"
      className={cn(lined, large)}
      onClick={() => {
        acts.copyLink(item.id)
        setCopied(true)
      }}
      onBlur={() => setCopied(false)}
    >
      {copied ? <CheckIcon play="mount" size={18} /> : <LinkIcon size={18} />}
      {copied ? "Copied" : "Copy link"}
    </button>
  )

  if (step === "settings") {
    const same = JSON.stringify(draft) === JSON.stringify(item.link ?? FRESH) && !!item.link
    const noWord = draft.locked && !draft.password && !item.link?.locked
    const row = "flex min-h-[53px] items-center gap-3"
    return (
      <div>
        <div className="flex items-start gap-3">
          <button type="button" aria-label="Back to sharing" className={cn(icon, "-ms-2 mt-1.5")} onClick={() => setStep("people")}>
            <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
          </button>
          <div className="min-w-0 flex-1">
            <DialogTitle className={windowTitle}>Settings</DialogTitle>
            <DialogDescription asChild>{about}</DialogDescription>
          </div>
        </div>
        <div role="group" aria-label="What the link is for" className="mt-7 flex border-b border-line-strong">
          {(["edit", "view"] as const).map((one) => (
            <button key={one} type="button" aria-pressed={draft.for === one} onClick={() => setDraft({ ...draft, for: one, downloads: one === "edit" ? true : draft.downloads })} className={cn(press, "relative h-12 flex-1 text-ink-2 hover:text-ink focus-ring-inset aria-pressed:text-ink aria-pressed:after:absolute aria-pressed:after:inset-x-0 aria-pressed:after:-bottom-px aria-pressed:after:h-0.5 aria-pressed:after:bg-ink")}>
              Link for {one === "edit" ? "editing" : "viewing"}
            </button>
          ))}
        </div>
        <div className="mt-5 px-1">
          <div className={row}>
            <UsersIcon play="none" size={18} />
            <span className="flex-1">Who can {draft.for}</span>
            <Choose
              label={`Who can ${draft.for}`}
              value={draft.who}
              options={[
                ["anyone", "anyone with the link"],
                ["team", workspace ? `people at ${workspace}` : "people in the team"],
                ["invited", "only people invited"],
              ]}
              onChange={(who) => setDraft({ ...draft, who })}
            />
          </div>
          <div className={row}>
            <CalendarIcon play="none" size={18} />
            <span className="flex-1">Link stops working</span>
            <Choose
              label="Link stops working"
              value={draft.expires}
              options={[
                ["never", "never"],
                ["week", "after a week"],
                ["month", "after a month"],
              ]}
              onChange={(expires) => setDraft({ ...draft, expires })}
            />
          </div>
          <div className={row}>
            <LockIcon play="none" size={18} />
            <label htmlFor={`${id}-lock`} className="flex-1">
              Ask for a password
            </label>
            <Switch id={`${id}-lock`} checked={!!draft.locked} onCheckedChange={(locked) => setDraft({ ...draft, locked, password: undefined })} />
          </div>
          <Fold open={!!draft.locked}>
            <div className="p-1 pb-3 ps-[30px]">
              <input type="password" aria-label="Password for the link" autoComplete="new-password" value={draft.password ?? ""} placeholder={item.link?.locked ? "Type a new one to change it" : "Password"} onChange={(event) => setDraft({ ...draft, password: event.target.value || undefined })} className={cn(field, "h-10 max-md:h-11")} />
            </div>
          </Fold>
          {draft.for === "view" && (
            <div className={row}>
              <DownloadIcon play="none" size={18} />
              <label htmlFor={`${id}-down`} className="flex-1">
                Allow downloads
              </label>
              <Switch id={`${id}-down`} checked={draft.downloads} onCheckedChange={(downloads) => setDraft({ ...draft, downloads })} />
            </div>
          )}
          {item.link && (
            <div className={cn(row, "mt-2 border-t border-line")}>
              <span className="flex-1">Turn the link off</span>
              <button
                type="button"
                className={cn(wide, "rounded-[4px] border-b border-current text-[13px] focus-ring")}
                onClick={() => {
                  void acts.update([item.id], { link: undefined }, "Turned the link off")
                  setDraft(FRESH)
                  setStep("people")
                }}
              >
                Delete link
              </button>
            </div>
          )}
        </div>
        <div className="mt-9 flex justify-between gap-2">
          {copy ?? <span />}
          <button
            type="button"
            className={cn(solid, large)}
            disabled={same || noWord}
            onClick={() => {
              void acts.update([item.id], { link: { ...draft, locked: draft.locked || undefined } }, "Saved the link settings")
              setStep("people")
            }}
          >
            {item.link ? "Save settings" : "Create link"}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      className="flex min-h-[415px] flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        if (step !== "add" || !chips.length) return
        save([...access, ...chips.map((person) => ({ person, role }))], `Shared "${item.name}" with ${chips.length === 1 ? name(chips[0]) : `${chips.length} people`}`)
        setChips([])
        setStep("people")
      }}
    >
      <div className="flex items-start">
        <div className="min-w-0 flex-1">
          <DialogTitle className={windowTitle}>Share {what}</DialogTitle>
          <DialogDescription asChild>{about}</DialogDescription>
        </div>
        <Tip text="Link settings">
          <button type="button" aria-label="Link settings" className={cn(icon, "-me-2")} onClick={() => setStep("settings")}>
            <SettingsIcon size={18} />
          </button>
        </Tip>
      </div>
      <div className="mt-[22px] flex items-start gap-2">
        <PeopleField value={chips} onChange={setChips} skip={access.map((one) => one.person)} placeholder="Add people by name or email" onFocus={() => setStep("add")} />
        {step === "add" && <Choose label="They" value={role} options={ROLES} onChange={setRole} className="h-12 bg-fill px-3 text-ink max-md:h-12" />}
      </div>
      {step === "people" || !chips.length ? (
        <>
          <p className="mt-9 text-[12px] leading-4 text-ink-2">Who can open it</p>
          <ul className="mt-2 -mx-1 max-h-[228px] flex-1 overflow-y-auto px-1">
            {!access.length && <li className="py-4 text-ink-2">Only you.</li>}
            {access.map((one) => {
              const self = one.person === me
              return (
                <li key={one.person} className="flex h-[52px] items-center gap-3.5">
                  <Face id={one.person} size={24} />
                  <span className="min-w-0 flex-1 truncate">
                    {name(one.person)}
                    {self && <span className="text-ink-2"> (you)</span>}
                  </span>
                  {one.role === "owner" ? (
                    <span className="px-2 text-ink-2">owner</span>
                  ) : (
                    <Choose
                      label={name(one.person)}
                      value={one.role}
                      options={ROLES}
                      onChange={(next) => save(access.map((other) => (other === one ? { ...other, role: next } : other)), `${name(one.person)} ${next === "edit" ? "can edit" : "can view"} "${item.name}"`)}
                      extra={self ? undefined : { label: "Take away access", run: () => save(access.filter((other) => other !== one), `${name(one.person)} can no longer open "${item.name}"`) }}
                      className="-me-2"
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <p className="mt-4 flex-1 text-ink-2">
          {chips.length === 1 ? name(chips[0]) : `These ${chips.length} people`} will see this {what} under Shared and get a message about it.
        </p>
      )}
      <div className="mt-6 flex justify-between gap-2">
        {chips.length ? (
          <>
            <button type="button" className={cn(lined, large)} onClick={() => (setChips([]), setStep("people"))}>
              Cancel
            </button>
            <button type="submit" className={cn(solid, large)}>
              Share
            </button>
          </>
        ) : (
          <>
            {copy ?? <span />}
            <button type="button" className={cn(solid, large)} onClick={onClose}>
              Done
            </button>
          </>
        )}
      </div>
    </form>
  )
}

function InviteWindow({ onInvite, onClose, workspace }: { onInvite?: StoneFilesScreenProps["onInvite"]; onClose: () => void; workspace: string }) {
  const { people, acts } = useKit()
  const [chips, setChips] = React.useState<string[]>([])
  const [role, setRole] = React.useState<"edit" | "view">("edit")
  const [message, setMessage] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()
        if (!chips.length || busy) return
        setBusy(true)
        setProblem("")
        const done = await attempt(() => onInvite?.(chips, role, message.trim()), "Try again.")
        setBusy(false)
        if (!done.ok) return setProblem(`The invites were not sent. ${done.message}`)
        onClose()
        acts.say({ text: chips.length === 1 ? `Sent an invite to ${chips[0]}` : `Sent ${chips.length} invites` })
      }}
    >
      <DialogTitle className={windowTitle}>Invite people</DialogTitle>
      <DialogDescription className="mt-1 text-[13px]">They join {workspace || "your team"} and see its team folders.</DialogDescription>
      <div className="mt-6 flex items-start gap-2">
        <PeopleField value={chips} onChange={setChips} skip={[...people.keys()]} placeholder="Add email addresses" autoFocus />
        <Choose label="They" value={role} options={ROLES} onChange={setRole} className="h-12 bg-fill px-3 text-ink max-md:h-12" />
      </div>
      <textarea aria-label="Message" value={message} rows={5} placeholder="Add a message if you like" onChange={(event) => setMessage(event.target.value)} className={cn(field, "mt-3 h-auto resize-none py-3")} />
      {problem && (
        <p role="alert" className="mt-3 text-[13px] text-danger-ink">
          {problem}
        </p>
      )}
      <div className="mt-6 flex justify-between gap-2">
        <button type="button" className={cn(lined, large)} onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className={cn(solid, large)} disabled={!chips.length || busy}>
          {busy && <LoaderIcon play="none" size={17} className="motion-safe:animate-spin" />}
          Send
        </button>
      </div>
    </form>
  )
}

/** Goes through the folders to choose one, or a file to pin. The keyboard way to do what dragging does. */
function PlaceWindow({ mode, ids, title, start, onPick, onClose, onCreate, time }: { mode: "move" | "copy" | "pick"; ids: string[]; title?: string; start?: string; onPick?: (id: string) => void; onClose: () => void; onCreate: (made: StoneFilesItem[], text: string) => Promise<boolean>; time: () => string }) {
  const { inside, path, byId, accessOf, me, people, acts, can } = useKit()
  const [at, setAt] = React.useState<string | undefined>(() => {
    /* Opens at the nearest folder that has another one to go to. */
    const way = path(start)
    return way.findLast((folder) => inside(folder.id).some((item) => item.kind === "folder" && !ids.includes(item.id)))?.id
  })
  const [picked, setPicked] = React.useState<string | null>(null)
  const [naming, setNaming] = React.useState(false)
  const list = React.useRef<HTMLUListElement>(null)
  const rows = sorted(inside(at), { by: "name", up: true }).filter((item) => mode === "pick" || item.kind === "folder")
  const crumbs = path(at)
  const name = ids.length === 1 ? `"${byId.get(ids[0])?.name}"` : `${ids.length} items`
  const target = picked ?? at
  const same = mode === "move" && ids.every((id) => byId.get(id)?.parent === target)
  const into = (id?: string) => {
    setAt(id)
    setPicked(null)
    setNaming(false)
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>("button")?.focus())
  }
  const who = (item: StoneFilesItem) => {
    const access = accessOf(item)
    return access.length > 1 ? (access.length === people.size ? "Everyone" : `${access.length} people`) : access[0] && access[0].person !== me ? "1 person" : "Only you"
  }
  return (
    <div className="flex h-[min(511px,calc(100svh-180px))] flex-col">
      <DialogTitle className={windowTitle}>{title ?? `${mode === "move" ? "Move" : "Copy"} ${name} to`}</DialogTitle>
      <DialogDescription className="sr-only">Choose a folder. The arrow at its end opens it.</DialogDescription>
      <nav aria-label="Path" className="mt-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-ink-2">
          <li>
            <button type="button" aria-current={at ? undefined : "location"} className="rounded-[4px] hover:text-ink hover:underline focus-ring aria-[current]:font-semibold aria-[current]:text-ink max-md:py-2" onClick={() => into()}>
              All files
            </button>
          </li>
          {crumbs.map((one, n) => (
            <li key={one.id} className="flex items-center gap-1.5">
              <span aria-hidden>/</span>
              <button type="button" aria-current={n === crumbs.length - 1 ? "location" : undefined} className="rounded-[4px] hover:text-ink hover:underline focus-ring aria-[current]:font-semibold aria-[current]:text-ink max-md:py-2" onClick={() => into(one.id)}>
                {one.name}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <ul ref={list} aria-label="Folders" className="mt-3 min-h-0 flex-1 overflow-y-auto border-t border-line">
        {naming && (
          <li className="flex h-[57px] items-center gap-4 border-b border-line px-5">
            <FolderShape className="w-[30px]" />
            <NameField
              name="New folder"
              label="Name of the new folder"
              taken={inside(at).map((item) => item.name)}
              className="h-9"
              onDone={(text) => {
                setNaming(false)
                if (!text) return
                const item: StoneFilesItem = { id: newId("folder"), name: text, kind: "folder", parent: at, modified: time(), by: me, access: at ? undefined : me ? [{ person: me, role: "owner" }] : undefined }
                void onCreate([item], `Made the folder "${text}"`)
                setPicked(item.id)
              }}
            />
          </li>
        )}
        {!rows.length && !naming && <li className="py-14 text-center text-ink-2">No folders in here.</li>}
        {rows.map((item) => {
          const own = mode !== "pick" && ids.includes(item.id)
          const there = mode === "pick" && ids.includes(item.id)
          const opens = item.kind === "folder" && !own && inside(item.id).some((child) => mode === "pick" || child.kind === "folder")
          return (
            <li key={item.id} className={cn("flex h-[57px] items-center border-b border-line", (picked === item.id || there) && "bg-pick")}>
              <button
                type="button"
                disabled={own}
                aria-pressed={picked === item.id || there}
                onClick={() => setPicked(picked === item.id ? null : item.id)}
                onDoubleClick={() => opens && into(item.id)}
                onKeyDown={(event) => {
                  const step = event.key === "ArrowDown" ? "nextElementSibling" : event.key === "ArrowUp" ? "previousElementSibling" : null
                  if (step) {
                    event.preventDefault()
                    event.currentTarget.closest("li")?.[step]?.querySelector("button")?.focus()
                  }
                  if (event.key === "ArrowRight" && opens) into(item.id)
                  if (event.key === "ArrowLeft" && at) into(byId.get(at)?.parent)
                }}
                className="grid h-full min-w-0 flex-1 grid-cols-[30px_minmax(0,1fr)_minmax(0,200px)] items-center gap-4 ps-5 text-start focus-ring-inset disabled:opacity-45 max-sm:grid-cols-[30px_minmax(0,1fr)]"
              >
                <span className="flex justify-center">{item.kind === "folder" ? <FolderShape kind={item.folder} className="w-[30px]" /> : <Thumb item={item} small />}</span>
                <span className="truncate">{item.name}</span>
                <span className="truncate text-ink-2 max-sm:hidden">{there ? "There already" : who(item)}</span>
              </button>
              {opens ? (
                <button type="button" aria-label={`Open ${item.name}`} className={cn(icon, "mx-3")} onClick={() => into(item.id)}>
                  <ChevronRightIcon size={17} className="rtl:-scale-x-100" />
                </button>
              ) : (
                <span className="w-14 shrink-0 max-md:w-16" />
              )}
            </li>
          )
        })}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {can.create && mode !== "pick" && (
          <button type="button" className={cn(wide, "me-auto rounded-[4px] border-b border-current text-[14px] leading-5 focus-ring max-sm:my-2 max-sm:me-[40%]")} onClick={() => setNaming(true)}>
            Create new folder
          </button>
        )}
        <button type="button" className={cn(quiet, "ms-auto")} onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className={solid}
          disabled={mode === "pick" ? !picked || ids.includes(picked) : same}
          onClick={() => {
            onClose()
            if (mode === "pick") onPick?.(picked ?? "")
            else if (mode === "move") acts.move(ids, target)
            else acts.copyTo(ids, target)
          }}
        >
          <span className="max-w-[180px] truncate">{mode === "pick" ? "Add" : `${mode === "move" ? "Move" : "Copy"} to ${target ? byId.get(target)?.name ?? "it" : "All files"}`}</span>
        </button>
      </div>
    </div>
  )
}

function ForeverWindow({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const { byId, acts } = useKit()
  return (
    <div>
      <DialogTitle className={cn(windowTitle, "break-words")}>Delete {ids.length === 1 ? `"${byId.get(ids[0])?.name ?? "it"}"` : `${ids.length} items`} for good?</DialogTitle>
      <DialogDescription className="mt-2">Nobody will be able to bring {ids.length === 1 ? "it" : "them"} back, not even you.</DialogDescription>
      <div className="mt-8 flex justify-end gap-2">
        <button type="button" autoFocus className={cn(quiet, large)} onClick={onClose}>
          Cancel
        </button>
        <button type="button" className={cn(solid, large, "bg-(--danger-fill) text-white hover:opacity-90 hover:bg-(--danger-fill)")} onClick={() => (onClose(), acts.forever(ids))}>
          Delete
        </button>
      </div>
    </div>
  )
}

const KEYS: [string, [keys: string[], what: string][]][] = [
  ["Get around", [[["/"], "Search"], [["?"], "This list"], [["↑", "↓", "←", "→"], "Next file"], [["Enter"], "Open"], [["⌘ ↑"], "One folder up"], [["A to Z"], "Type a name to go to it"]]],
  ["Pick files", [[["Space"], "Pick or leave out"], [["Shift", "click"], "A whole range"], [["⌘", "click"], "One more"], [["⌘ A"], "All"], [["Esc"], "None"]]],
  ["Change them", [[["F2"], "Rename"], [["Delete"], "Delete"], [["Shift F10"], "Menu"], [["⌘ Z"], "Undo"]]],
  ["On the page of a file", [[["←", "→"], "File before or after"], [["+", "−"], "Larger or smaller"], [["Space"], "Play or pause"], [["C"], "Comments"], [["Esc"], "Close"]]],
]

const KeysWindow = () => (
  <div>
    <DialogTitle className={windowTitle}>Keyboard shortcuts</DialogTitle>
    <DialogDescription className="sr-only">Every key this screen knows. On Windows and Linux, use Ctrl for ⌘.</DialogDescription>
    <div className="mt-5 grid gap-x-12 gap-y-7 sm:grid-cols-2">
      {KEYS.map(([title, keys]) => (
        <section key={title}>
          <h3 className="pb-1 text-[12px] font-semibold text-ink-2">{title}</h3>
          <dl>
            {keys.map(([names, what]) => (
              <div key={what} className="flex min-h-9 items-center justify-between gap-4 border-b border-line-soft">
                <dt>{what}</dt>
                <dd className="flex shrink-0 gap-1">
                  {names.map((key) => (
                    <kbd key={key} className="inline-flex h-6 min-w-6 items-center justify-center rounded-[6px] border border-line-strong bg-fill px-1.5 font-[inherit] text-[12px]">
                      {key}
                    </kbd>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  </div>
)

/* Hooks */

/** One object whose functions always run the newest version, so what gets it need not draw again. */
function useLatest<T extends object>(value: T): T {
  const [box] = React.useState(() => latestOf(value))
  React.useLayoutEffect(() => box.set(value))
  return box.stable
}

function latestOf<T extends object>(first: T) {
  let now = first as Record<string, (...args: unknown[]) => unknown>
  const stable = Object.fromEntries(Object.keys(first).map((key) => [key, (...args: unknown[]) => now[key](...args)])) as T
  return { stable, set: (next: T) => void (now = next as typeof now) }
}

/** Puts the focus on a window itself. Its first button would open a tooltip, and Escape would then close only that. */
function focusWindow(event: Event) {
  event.preventDefault()
  ;(event.currentTarget as HTMLElement).focus()
}

/** What a menu starts waits until the menu is gone, or the menu would take the focus from it. */
function useAfter() {
  const next = React.useRef<(() => void) | undefined>(undefined)
  return {
    run: (action?: () => void) => {
      next.current = action
    },
    closed: () => {
      if (next.current) queueMicrotask(next.current)
      next.current = undefined
    },
  }
}

/** Keeps what the app gave until the app gives something else. */
function useKept<T>(given: T) {
  const [state, setState] = React.useState({ given, value: given })
  if (state.given !== given) setState({ given, value: JSON.stringify(state.given) === JSON.stringify(given) ? state.value : given })
  return [state.value, React.useCallback((value: T) => setState((was) => ({ ...was, value })), [])] as const
}

function useMedia(query: string) {
  return React.useSyncExternalStore(
    React.useCallback(
      (change: () => void) => {
        const media = window.matchMedia(query)
        media.addEventListener("change", change)
        return () => media.removeEventListener("change", change)
      },
      [query]
    ),
    () => window.matchMedia(query).matches,
    () => false
  )
}

/** The time the app gave, or the clock once this runs in the browser. Empty until then. */
function useNow(given?: string) {
  const [clockNow, setClockNow] = React.useState("")
  React.useEffect(() => {
    if (given) return
    const read = () => setClockNow(localTime(new Date()))
    queueMicrotask(read)
    const timer = setInterval(read, 60_000)
    return () => clearInterval(timer)
  }, [given])
  return given ?? clockNow
}

/**
 * The mouse in the files: a click picks, a second one opens, a drag on a file
 * moves it and a drag beside it draws a box. A finger opens, and picks when it
 * is held.
 */
function usePointer(input: {
  pane: React.RefObject<HTMLDivElement | null>
  rows: StoneFilesItem[]
  chosen: string[]
  pick: (id: string, how: "one" | "toggle" | "range") => void
  setPicked: (ids: ReadonlySet<string>) => void
  canDrag: boolean
  onDrag: (drag: { ids: string[]; over: string | null } | null) => void
  onDrop: (ids: string[], target: string) => void
  onOpen: (id: string) => void
}) {
  const latest = React.useRef(input)
  React.useLayoutEffect(() => {
    latest.current = input
  })
  const box = React.useRef<HTMLDivElement>(null)
  const at = React.useRef<{ x: number; y: number; el: HTMLElement | null }>({ x: 0, y: 0, el: null })
  const finger = React.useRef(false)
  const before = React.useRef({ id: "", at: 0 })
  const stop = React.useRef<(() => void) | null>(null)
  React.useEffect(() => () => stop.current?.(), [])

  /** Runs `move` as the pointer goes, scrolls the pane near its edges, and ends once. */
  function follow(move: () => void, end: (event: PointerEvent | null) => void, active: () => boolean) {
    let frame = 0
    const scroll = () => {
      frame = requestAnimationFrame(scroll)
      const pane = latest.current.pane.current
      if (!pane || !active()) return
      const edge = pane.getBoundingClientRect()
      const { x, y } = at.current
      if (x < edge.left || x > edge.right) return
      const by = y < edge.top + 48 ? y - edge.top - 48 : y > edge.bottom - 48 ? y - edge.bottom + 48 : 0
      if (!by) return
      const was = pane.scrollTop
      pane.scrollTop += Math.max(-18, Math.min(18, by / 3))
      if (pane.scrollTop !== was) move()
    }
    const onMove = (event: PointerEvent) => {
      at.current.x = event.clientX
      at.current.y = event.clientY
      if (at.current.el) at.current.el.style.transform = `translate(${event.clientX + 14}px, ${event.clientY + 12}px)`
      move()
    }
    const finish = (event: PointerEvent | null) => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", finish)
      window.removeEventListener("pointercancel", cancel)
      window.removeEventListener("keydown", key, true)
      latest.current.pane.current?.removeAttribute("data-busy")
      stop.current = null
      end(event)
    }
    const cancel = () => finish(null)
    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !active()) return
      event.preventDefault()
      event.stopPropagation()
      cancel()
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", finish)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", key, true)
    frame = requestAnimationFrame(scroll)
    stop.current = cancel
  }

  function hold(id: string, event: React.PointerEvent) {
    const from = { x: event.clientX, y: event.clientY }
    let held = false
    const timer = setTimeout(() => {
      held = true
      latest.current.pick(id, "toggle")
    }, 450)
    const clean = () => {
      clearTimeout(timer)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", clean)
    }
    const move = (next: PointerEvent) => Math.hypot(next.clientX - from.x, next.clientY - from.y) > 10 && clean()
    const up = () => {
      clean()
      /* The click that follows would land on what opens, so it is used up here. */
      const tap = (click: MouseEvent) => {
        click.preventDefault()
        click.stopPropagation()
        if (held) return
        if (latest.current.chosen.length) latest.current.pick(id, "toggle")
        else latest.current.onOpen(id)
      }
      window.addEventListener("click", tap, { capture: true, once: true })
      setTimeout(() => window.removeEventListener("click", tap, true), 350)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", clean)
  }

  function carry(id: string, event: React.PointerEvent, name: boolean) {
    const how = event.shiftKey ? ("range" as const) : event.metaKey || event.ctrlKey ? ("toggle" as const) : null
    const was = latest.current.chosen.includes(id)
    const start = { x: event.clientX, y: event.clientY }
    if (how) latest.current.pick(id, how)
    else if (!was) latest.current.pick(id, "one")
    let ids: string[] | null = null
    let over: string | null = null
    follow(
      () => {
        if (!ids) {
          if (!latest.current.canDrag || Math.hypot(at.current.x - start.x, at.current.y - start.y) < 5) return
          ids = latest.current.chosen.includes(id) ? latest.current.chosen : [id]
          latest.current.onDrag({ ids, over })
          latest.current.pane.current?.setAttribute("data-busy", "")
        }
        const target = document.elementFromPoint(at.current.x, at.current.y)?.closest<HTMLElement>("[data-drop]")?.dataset.drop ?? null
        const next = target && !ids.includes(target) ? target : null
        if (next === over) return
        over = next
        latest.current.onDrag({ ids, over })
      },
      (up) => {
        if (ids) {
          latest.current.onDrag(null)
          if (up && over) latest.current.onDrop(ids, over)
          return
        }
        if (!up || how) return
        const twice = before.current.id === id && Date.now() - before.current.at < 420
        before.current = { id, at: Date.now() }
        if (name || twice) return latest.current.onOpen(id)
        if (was) latest.current.pick(id, "one")
      },
      () => !!ids
    )
  }

  function frame(event: React.PointerEvent) {
    const pane = latest.current.pane.current
    const mark = box.current
    if (!pane || !mark) return
    const add = event.shiftKey || event.metaKey || event.ctrlKey
    const kept = add ? latest.current.chosen : []
    const edge = pane.getBoundingClientRect()
    const from = { x: event.clientX - edge.left, y: event.clientY - edge.top + pane.scrollTop }
    /* A click on the bar of the pane scrolls it. */
    if (event.clientX - edge.left > pane.clientWidth) return
    const places = [...pane.querySelectorAll<HTMLElement>("[data-id]")].map((el) => {
      const one = el.getBoundingClientRect()
      return { id: el.dataset.id ?? "", left: one.left - edge.left, right: one.right - edge.left, top: one.top - edge.top + pane.scrollTop, bottom: one.bottom - edge.top + pane.scrollTop }
    })
    let drawn = false
    let said = ""
    follow(
      () => {
        const x = Math.max(0, Math.min(pane.clientWidth, at.current.x - edge.left))
        const y = Math.max(0, Math.min(pane.scrollHeight, at.current.y - edge.top + pane.scrollTop))
        if (!drawn && Math.hypot(x - from.x, y - from.y) < 5) return
        drawn = true
        pane.setAttribute("data-busy", "")
        const [left, right, top, bottom] = [Math.min(x, from.x), Math.max(x, from.x), Math.min(y, from.y), Math.max(y, from.y)]
        mark.hidden = false
        mark.style.inset = `${top}px auto auto ${left}px`
        mark.style.width = `${right - left}px`
        mark.style.height = `${bottom - top}px`
        const hit = places.filter((one) => one.left < right && one.right > left && one.top < bottom && one.bottom > top).map((one) => one.id)
        const next = [...new Set([...kept, ...hit])]
        if (next.join() === said) return
        said = next.join()
        latest.current.setPicked(new Set(next))
      },
      (up) => {
        mark.hidden = true
        if (up && !drawn && !add) latest.current.setPicked(new Set())
      },
      () => drawn
    )
  }

  function down(event: React.PointerEvent) {
    finger.current = event.pointerType === "touch"
    const target = event.target as HTMLElement
    if (event.button || event.defaultPrevented || !event.isPrimary || target.closest("input,button,a,label,[role=checkbox]")) return
    const id = target.closest<HTMLElement>("[data-id]")?.dataset.id
    at.current.x = event.clientX
    at.current.y = event.clientY
    if (finger.current) return id ? hold(id, event) : undefined
    if (id) carry(id, event, !!target.closest("[data-open]"))
    else frame(event)
  }
  const ghost = React.useCallback((el: HTMLElement | null) => {
    at.current.el = el
    if (el) el.style.transform = `translate(${at.current.x + 14}px, ${at.current.y + 12}px)`
  }, [])
  return { down, box, ghost, touched: () => finger.current }
}

/* Helpers */

const KINDS: Record<StoneFilesKind, string> = { folder: "Folder", document: "Document", sheet: "Spreadsheet", slides: "Presentation", picture: "Image", video: "Video", link: "Shortcut", other: "File" }
const ENDINGS: [StoneFilesKind, RegExp][] = [
  ["picture", /^(jpe?g|png|gif|webp|avif|heic|svg|tiff?)$/],
  ["video", /^(mp4|mov|m4v|webm|avi|mkv)$/],
  ["document", /^(pdf|docx?|txt|md|rtf|pages|odt)$/],
  ["sheet", /^(xlsx?|csv|numbers|ods)$/],
  ["slides", /^(pptx?|key|odp)$/],
  ["link", /^(web|url|webloc)$/],
]

function splitName(name: string) {
  const dot = name.lastIndexOf(".")
  return dot > 0 && name.length - dot < 7 ? { base: name.slice(0, dot), ending: name.slice(dot + 1).toLowerCase() } : { base: name, ending: "" }
}
const ending = (item: StoneFilesItem) => (item.kind === "folder" ? "" : splitName(item.name).ending)
const base = (item: StoneFilesItem) => (item.kind === "folder" ? item.name : splitName(item.name).base)
const typeOf = (item: StoneFilesItem) => ending(item).toUpperCase() || KINDS[item.kind]
const kindOf = (name: string): StoneFilesKind => ENDINGS.find(([, test]) => test.test(splitName(name).ending))?.[0] ?? "other"

/** "Plan.png" is "Plan (1).png" where there is a "Plan.png" already. */
function freeName(name: string, taken: string[]) {
  const used = new Set(taken.map((one) => one.toLowerCase()))
  if (!used.has(name.toLowerCase())) return name
  const { base: stem, ending: tail } = splitName(name)
  for (let n = 1; ; n += 1) {
    const next = `${stem} (${n})${tail ? `.${tail}` : ""}`
    if (!used.has(next.toLowerCase())) return next
  }
}

const order = new Intl.Collator("en", { numeric: true, sensitivity: "base" })

/** Folders first, then by what was asked, then by name. */
function sorted(items: StoneFilesItem[], { by, up }: Sort, reach: (item: StoneFilesItem) => number = () => 0) {
  const way = up ? 1 : -1
  const compare = (a: StoneFilesItem, b: StoneFilesItem) => {
    if (by === "modified") return a.modified.localeCompare(b.modified)
    if (by === "size") return (a.size ?? 0) - (b.size ?? 0)
    if (by === "access") return reach(a) - reach(b)
    if (by === "type") return order.compare(KINDS[a.kind], KINDS[b.kind]) || order.compare(ending(a), ending(b))
    return order.compare(a.name, b.name)
  }
  return [...items].sort((a, b) => Number(b.kind === "folder") - Number(a.kind === "folder") || way * compare(a, b) || order.compare(a.name, b.name))
}

function sizeOf(bytes: number) {
  if (bytes < 1024) return `${Math.round(bytes)} bytes`
  const units = ["KB", "MB", "GB", "TB"]
  let value = bytes
  let unit = -1
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${Number(value.toFixed(value < 10 ? 2 : 1))} ${units[unit]}`
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

const DAY = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })
const HOUR = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" })
const when = (at?: string) => (at ? `${formatDate(at, DAY)}, ${formatDate(at, HOUR).toLowerCase()}` : "")

function ago(at: string | undefined, now: string) {
  if (!at) return ""
  const minutes = now ? Math.floor((Date.parse(now) - Date.parse(at)) / 60_000) : Infinity
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`
  if (minutes < 1440) return `${Math.floor(minutes / 60)} ${minutes < 120 ? "hour" : "hours"} ago`
  if (minutes < 1440 * 7) return `${Math.floor(minutes / 1440)} ${minutes < 2880 ? "day" : "days"} ago`
  return formatDate(at, DAY)
}

function localTime(date: Date) {
  const two = (n: number) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}T${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`
}

const safe = (href: string) => /^(https?:|mailto:|tel:|\/|#)/i.test(href)
const focusRow = (pane: HTMLElement | null, id: string) => requestAnimationFrame(() => pane?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus())

/** How many tiles are next to each other, for the arrows up and down. */
function perLine(pane: HTMLElement | null) {
  const tiles = [...(pane?.querySelectorAll<HTMLElement>("[data-id]") ?? [])]
  const next = tiles.findIndex((tile) => tile.offsetTop > tiles[0].offsetTop)
  return next < 0 ? Math.max(1, tiles.length) : next
}
