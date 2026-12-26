"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import "@fontsource-variable/inter"

import { useLatest } from "@/lib/block-hooks"
import { attempt, followLink, formatDate, initials, localDay, minorUnits, money, newId } from "@/lib/block-utils"
import { readNumberWithUnit, writeNumber } from "@/lib/read-number"
import { addItem, dropItems, patchItems, restoreItems, useSavedList, type Answer, type Created, type Restored } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BriefcaseIcon } from "@/components/icons/briefcase"
import { BuildingIcon } from "@/components/icons/building"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { ChevronsLeftIcon } from "@/components/icons/chevrons-left"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { CommandIcon } from "@/components/icons/command"
import { CopyIcon } from "@/components/icons/copy"
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left"
import { DollarSignIcon } from "@/components/icons/dollar-sign"
import { DownloadIcon } from "@/components/icons/download"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { FileIcon } from "@/components/icons/file"
import { FilterIcon } from "@/components/icons/filter"
import { GlobeIcon } from "@/components/icons/globe"
import { GridIcon } from "@/components/icons/grid"
import { HashIcon } from "@/components/icons/hash"
import { HistoryIcon } from "@/components/icons/history"
import { KanbanIcon } from "@/components/icons/kanban"
import { LinkIcon } from "@/components/icons/link"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { LogOutIcon } from "@/components/icons/log-out"
import { MailIcon } from "@/components/icons/mail"
import { MapPinIcon } from "@/components/icons/map-pin"
import { MessageIcon } from "@/components/icons/message"
import { MinusIcon } from "@/components/icons/minus"
import { MoreIcon } from "@/components/icons/more"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { PencilIcon } from "@/components/icons/pencil"
import { PhoneIcon } from "@/components/icons/phone"
import { PlusIcon } from "@/components/icons/plus"
import { ReplyIcon } from "@/components/icons/reply"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { SearchIcon } from "@/components/icons/search"
import { SendIcon } from "@/components/icons/send"
import { SlidersIcon } from "@/components/icons/sliders"
import { SparklesIcon } from "@/components/icons/sparkles"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StarIcon } from "@/components/icons/star"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TypeIcon } from "@/components/icons/type"
import { UploadIcon } from "@/components/icons/upload"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { ZapIcon } from "@/components/icons/zap"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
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
import { useFindInPage } from "@/components/ui/find-in-page"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A place to keep track of companies, the people in them and the deals with
 * them. One table that works like a sheet: move through it with the arrow
 * keys, type to change a cell, drag a column, filter and sort. Every row opens
 * into a page of its own, on the same data.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element and on every popup, light and dark. Change the colours here.
 * --tint is a cell the app filled in, --point a row under the pointer,
 * --point-tint the two together, --found the mark on such a column.
 */
const look = [
  "[font-family:'Inter_Variable',-apple-system,system-ui,'Segoe_UI',Roboto,sans-serif]",
  "[--page:#ffffff] [--canvas:#fbfbfb] [--surface:#ffffff] [--field:#ffffff] [--fill:#f1f2f4] [--hover:#f2f3f5] [--raised:#ffffff]",
  "[--line:#eeeff1] [--line-soft:#f4f5f6] [--line-strong:#e6e7ea] [--line-field:#e6e7ea] [--edge:#8c8e94]",
  "[--ink:#232529] [--ink-2:#5c5e63] [--ink-3:#6c6e74] [--danger:#e5484d] [--danger-ink:#c62a31] [--ok:#1a9d5f] [--ok-ink:#157a4a]",
  "[--brand:#266df0] [--brand-ink:#ffffff] [--focus:#266df0] [--press:#1d5fd8] [--link:#1f63e0] [--wash:#e8f0fe]",
  "[--radius:10px] [--card-radius:12px] [--elev-raised:0_1px_2px_rgb(0_0_0/0.04)] [--elev-card:0_1px_2px_rgb(0_0_0/0.03)]",
  "[--elev-pop:0_0_0_0.5px_rgb(16_17_18/0.05),0_4px_10px_-2px_rgb(16_17_18/0.08),0_16px_40px_-8px_rgb(16_17_18/0.18)] [--overlay:rgb(16_17_18/0.32)]",
  "[--elev-lift:0_18px_40px_-16px_rgb(16_17_18/0.28),0_5px_14px_-6px_rgb(16_17_18/0.16)]",
  "[--tint:#fafafe] [--point:#f6f6f7] [--point-tint:#f1f0f5] [--picked:#eef4ff] [--found:#8a5cf0]",
  "dark:[--page:#151618] dark:[--canvas:#101113] dark:[--surface:#1c1d20] dark:[--field:#1c1d20] dark:[--fill:#26282c] dark:[--hover:#26282c] dark:[--raised:#26282c]",
  "dark:[--line:#25272b] dark:[--line-soft:#1d1f22] dark:[--line-strong:#303237] dark:[--line-field:#303237] dark:[--edge:#74777f]",
  "dark:[--ink:#eeeff1] dark:[--ink-2:#a6a9b0] dark:[--ink-3:#92959d] dark:[--danger:#e5484d] dark:[--danger-ink:#ff8589] dark:[--ok:#2bb673] dark:[--ok-ink:#5fd39b]",
  "dark:[--brand:#2f6fec] dark:[--brand-ink:#ffffff] dark:[--focus:#6a9bff] dark:[--press:#3d7bf2] dark:[--link:#82acff] dark:[--wash:#1a2b4d]",
  "dark:[--elev-raised:0_1px_2px_rgb(0_0_0/0.3)] dark:[--elev-card:0_1px_2px_rgb(0_0_0/0.25)]",
  "dark:[--elev-pop:0_0_0_1px_#303237,0_16px_44px_-8px_rgb(0_0_0/0.7)] dark:[--overlay:rgb(0_0_0/0.55)] dark:[--elev-lift:0_18px_40px_-12px_rgb(0_0_0/0.8)]",
  "dark:[--tint:#191a21] dark:[--point:#1d1e21] dark:[--point-tint:#212229] dark:[--picked:#182238] dark:[--found:#a98bf5]",
  "[--tag-lime:#f0f7cf] [--tag-lime-ink:#4a5508] [--tag-lime-line:#dfeaab] [--tag-yellow:#f9f1c6] [--tag-yellow-ink:#5a4a00] [--tag-yellow-line:#eee2a2] [--tag-amber:#fbecc9] [--tag-amber-ink:#6b4a05]",
  "[--tag-amber-line:#f2dca8] [--tag-peach:#fae9e2] [--tag-peach-ink:#73310c] [--tag-peach-line:#f3d8cb] [--tag-red:#fbe6ea] [--tag-red-ink:#84203a] [--tag-red-line:#f4d2d9] [--tag-pink:#fae6f1]",
  "[--tag-pink-ink:#7c1f5a] [--tag-pink-line:#f2d1e4] [--tag-lilac:#f3e6fa] [--tag-lilac-ink:#60237a] [--tag-lilac-line:#e6d0f1] [--tag-violet:#efebfe] [--tag-violet-ink:#42279f] [--tag-violet-line:#dfd8fb]",
  "[--tag-blue:#e6eefe] [--tag-blue-ink:#1f428f] [--tag-blue-line:#d0ddfa] [--tag-cyan:#def4fc] [--tag-cyan-ink:#0f4d63] [--tag-cyan-line:#c1e7f4] [--tag-green:#e0f7e6] [--tag-green-ink:#125c30]",
  "[--tag-green-line:#c3ebce] [--tag-grey:#f1f1f5] [--tag-grey-ink:#4e5057] [--tag-grey-line:#e4e4ea] [--gold:#c98a06]",
  "dark:[--tag-lime:#2c3310] dark:[--tag-lime-ink:#d3e37c] dark:[--tag-lime-line:#3d4719] dark:[--tag-yellow:#352e0d] dark:[--tag-yellow-ink:#ecd97a] dark:[--tag-yellow-line:#483f15] dark:[--tag-amber:#38290d] dark:[--tag-amber-ink:#f2c876]",
  "dark:[--tag-amber-line:#4b3816] dark:[--tag-peach:#3a2117] dark:[--tag-peach-ink:#f3b096] dark:[--tag-peach-line:#4e2e21] dark:[--tag-red:#3b1a22] dark:[--tag-red-ink:#f5a3b3] dark:[--tag-red-line:#50252f] dark:[--tag-pink:#381a2d]",
  "dark:[--tag-pink-ink:#f0a2cf] dark:[--tag-pink-line:#4c253d] dark:[--tag-lilac:#2f1c3a] dark:[--tag-lilac-ink:#d9a9f0] dark:[--tag-lilac-line:#41284f] dark:[--tag-violet:#251f45] dark:[--tag-violet-ink:#b9aaf8] dark:[--tag-violet-line:#352d5c]",
  "dark:[--tag-blue:#192746] dark:[--tag-blue-ink:#a3bff9] dark:[--tag-blue-line:#25375e] dark:[--tag-cyan:#10303b] dark:[--tag-cyan-ink:#8fd8ef] dark:[--tag-cyan-line:#1a4350] dark:[--tag-green:#123220] dark:[--tag-green-ink:#8adba8]",
  "dark:[--tag-green-line:#1c452e] dark:[--tag-grey:#27282d] dark:[--tag-grey-ink:#b9bbc3] dark:[--tag-grey-line:#35373d] dark:[--gold:#f0b429]",
]

/** The colours a tag can have: behind it, its words, its edge. */
const TONES = {
  lime: "bg-(--tag-lime) text-(--tag-lime-ink) border-(--tag-lime-line)",
  yellow: "bg-(--tag-yellow) text-(--tag-yellow-ink) border-(--tag-yellow-line)",
  amber: "bg-(--tag-amber) text-(--tag-amber-ink) border-(--tag-amber-line)",
  peach: "bg-(--tag-peach) text-(--tag-peach-ink) border-(--tag-peach-line)",
  red: "bg-(--tag-red) text-(--tag-red-ink) border-(--tag-red-line)",
  pink: "bg-(--tag-pink) text-(--tag-pink-ink) border-(--tag-pink-line)",
  lilac: "bg-(--tag-lilac) text-(--tag-lilac-ink) border-(--tag-lilac-line)",
  violet: "bg-(--tag-violet) text-(--tag-violet-ink) border-(--tag-violet-line)",
  blue: "bg-(--tag-blue) text-(--tag-blue-ink) border-(--tag-blue-line)",
  cyan: "bg-(--tag-cyan) text-(--tag-cyan-ink) border-(--tag-cyan-line)",
  green: "bg-(--tag-green) text-(--tag-green-ink) border-(--tag-green-line)",
  grey: "bg-(--tag-grey) text-(--tag-grey-ink) border-(--tag-grey-line)",
}
/** Behind the initials of people. White is readable on each. */
const FACES = ["#7c4dbd", "#0f766e", "#b45309", "#2563c9", "#b03a6b", "#4d7c0f", "#5b5bd6", "#a14b34"]
/** The tile of each kind of record. */
const TILES = { companies: "#266df0", people: "#266df0", deals: "#e06a0c" }

const MOTION = `
@keyframes crm-in { from { opacity: 0; transform: translateY(6px) } }
@keyframes crm-bar { from { opacity: 0; transform: translateY(14px) } }
@keyframes crm-mail { from { opacity: 0; transform: translateY(18px) scale(0.985) } }
@keyframes crm-lift { from { rotate: 0deg; scale: 1; translate: 0 0 } 40% { translate: 0 -12px } to { translate: 0 0 } }
[data-slot="dialog-overlay"]:has(+ [data-crm-clear]) { background: transparent }
@media (prefers-reduced-motion: reduce) { [data-crm-moves], [data-crm-clear] { animation: none !important; transition: none !important } }
`

/* The colour comes at once and fades out, so running over a list feels quick. */
const glow = "transition-[background-color,color,box-shadow] duration-150 ease-out hover:duration-0 aria-expanded:duration-0"
const type = "text-[14px] leading-5 font-medium tracking-[-0.14px]"
const base = cn("inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg whitespace-nowrap focus-ring disabled:pointer-events-none disabled:opacity-50", type, glow)
/** A white button with an edge. */
const btn = cn(base, "h-[30px] border border-line-strong bg-field px-2.5 text-ink shadow-(--elev-raised) hover:bg-hover aria-expanded:bg-hover max-sm:h-10")
/** The blue one. There is one on a page. */
const main = cn(base, "h-[28px] bg-brand px-3 text-brand-ink hover:bg-(--press) max-sm:h-10")
/** Words or an icon with nothing around them. */
const ghost = cn(base, "h-7 px-2 text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink max-sm:h-10")
const tiny = cn(base, "size-7 text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink max-sm:size-10")
/** A dashed button: here something can be added. */
const dashed = cn(base, "h-7 border border-dashed border-line-strong bg-canvas px-2.5 text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover max-sm:h-10")
const field = cn("w-full min-w-0 rounded-lg border border-edge/60 bg-field px-2.5 text-ink focus-ring-inset placeholder:text-ink-3 focus:border-brand focus:shadow-[0_0_0_3px_var(--wash)] max-sm:text-[16px]", type)
/** What every popup is: the look, and one flat panel. */
const pop = cn(look, "rounded-[11px] border-line-strong bg-surface p-0 text-ink shadow-(--elev-pop)", type)
const menu = cn(pop, "min-w-[200px] p-1 [&_[role^=menuitem]]:min-h-[31px] [&_[role^=menuitem]]:rounded-lg [&_[role^=menuitem]]:text-[14px] max-sm:[&_[role^=menuitem]]:min-h-10 [&_[role^=menuitem]_svg:not([class*='size-'])]:size-3.5")
const list = "max-h-[300px] h-auto [&_[cmdk-item]]:min-h-[31px] [&_[cmdk-item]]:py-0.5 [&_[cmdk-item]]:text-[14px] max-sm:[&_[cmdk-item]]:min-h-10 [&_[cmdk-item]_svg:not([class*='size-'])]:size-3.5"

type CrmObject = "companies" | "people" | "deals"
type CrmTone = keyof typeof TONES
type CrmType = "text" | "number" | "money" | "date" | "select" | "tags" | "member" | "link" | "email" | "phone" | "company" | "team"
type CrmOption = {
  id: string
  name: string
  /** Draws it as a tag in this colour. */
  tone?: CrmTone
  /** Draws it as words behind a dot in this colour. */
  color?: string
}
/** What a cell holds: words, a number, an amount in the smallest unit, a date, the id of an option or person, or a list of ids. */
type CrmValue = string | number | string[] | null

type CrmField = {
  id: string
  name: string
  type: CrmType
  icon?: React.ReactNode
  options?: CrmOption[]
  /** The options go from small to large, so a filter can ask for more or less. */
  ordered?: boolean
  /** How wide its column starts. */
  width?: number
  /** Of a date: "ago" says how long ago it was. */
  format?: CrmFormat
  /** The app fills it in: by looking it up, or from the emails that went back and forth. */
  source?: "lookup" | "mail"
  /** Nobody can change it. */
  readOnly?: boolean
}
type CrmFormat = "day" | "ago" | "full" | "short"

type CrmRecord = {
  id: string
  name: string
  /** By the id of a field. */
  values: Record<string, CrmValue>
  /** Fields of the app's own that somebody has changed by hand. They lose their tint. */
  byHand?: string[]
  star?: boolean
  /** ISO, with its zone. */
  createdAt: string
  /** Its place in a column of the board. */
  order?: number
}
/** What changed about a record. `values` has only the fields that did. */
type CrmChange = { name?: string; star?: boolean; order?: number; values?: Record<string, CrmValue> }

type CrmMember = { id: string; name: string; email?: string; color?: string }
type CrmEmail = {
  id: string
  /** The id of the record it was written from or belongs to. It shows on the page of its people too. */
  record: string
  from: { name: string; email: string }
  to: { name?: string; email: string }[]
  cc?: { name?: string; email: string }[]
  subject: string
  text: string
  at: string
}
type CrmNote = { id: string; record: string; who: string; title: string; text: string; at: string }
type CrmTask = { id: string; record?: string | null; text: string; who: string; due?: string | null; done?: boolean }
type CrmComment = { id: string; record: string; who: string; text: string; at: string }
type CrmEvent = {
  id: string
  record: string
  /** The id of a member. */
  who: string
  /** What they did, after their name: "created the company", "changed Owner". */
  text: string
  at: string
}

type CrmTest = "is" | "not" | "has" | "less" | "more" | "last" | "older" | "empty" | "filled"
type CrmFilter = { field: string; test: CrmTest; value?: CrmValue }
type CrmSort = { field: string; down?: boolean }
type CrmSum = "count" | "filled" | "empty" | "percent" | "sum" | "average" | "min" | "max"
type CrmColumn = { field: string; width?: number; name?: string; format?: CrmFormat; sum?: CrmSum }
type CrmView = {
  id: string
  name: string
  object: CrmObject
  layout: "table" | "board"
  /** The columns that show, in their order. The name comes first by itself. */
  columns: CrmColumn[]
  /** The width of the first column. */
  width?: number
  sorts: CrmSort[]
  filters: CrmFilter[]
  /** Stages folded to a strip on the board. */
  folded?: string[]
}

type CrmPage = CrmObject | "tasks" | "notes" | "emails"
type CrmTab = "overview" | "activity" | "emails" | "team" | "deals" | "notes" | "tasks" | "details" | "comments"
/** Where somebody is, for the address of the page. */
type CrmPlace = { page: CrmPage; view?: string; record?: { object: CrmObject; id: string } | null; tab?: CrmTab }
/** A window or a menu to start with. */
type CrmPanel = "create" | "command" | "compose" | "views" | "column" | "filter" | "keys"
type CrmLink = { label: string; href: string; icon?: React.ReactNode; count?: number }
type CrmDraft = { record?: string; to: string[]; cc?: string[]; subject: string; text: string }

const STRENGTHS: CrmOption[] = [
  { id: "none", name: "Never in touch", color: "#a4a4a8" },
  { id: "very-weak", name: "Barely", color: "#f0514d" },
  { id: "weak", name: "A little", color: "#f07818" },
  { id: "good", name: "Fairly", color: "#0aa9d6" },
  { id: "strong", name: "Close", color: "#3aa76d" },
  { id: "very-strong", name: "Very close", color: "#0cb877" },
]
const SIZES: CrmOption[] = [
  { id: "1-10", name: "1-10", tone: "grey" },
  { id: "11-50", name: "11-50", tone: "peach" },
  { id: "51-250", name: "51-250", tone: "amber" },
  { id: "251-1K", name: "251-1K", tone: "red" },
  { id: "1K-5K", name: "1K-5K", tone: "lime" },
  { id: "5K-10K", name: "5K-10K", tone: "green" },
  { id: "10K+", name: "10K+", tone: "violet" },
]
const STAGES: CrmOption[] = [
  { id: "lead", name: "Lead", color: "#266df0" },
  { id: "talking", name: "In progress", color: "#e8408c" },
  { id: "offer", name: "Offer sent", color: "#e8850c" },
  { id: "won", name: "Won", color: "#0bb377" },
  { id: "lost", name: "Lost", color: "#f0514d" },
]

/** The fields each kind of record starts with. Copy them, add your own and pass them as `fields`. */
const CRM_FIELDS: Record<CrmObject, CrmField[]> = {
  companies: [
    { id: "domain", name: "Domain", type: "link", icon: <GlobeIcon size={14} />, source: "lookup", width: 180 },
    { id: "about", name: "Description", type: "text", icon: <TypeIcon size={14} />, source: "lookup", width: 280 },
    { id: "team", name: "Team", type: "team", readOnly: true, width: 240 },
    { id: "categories", name: "Categories", type: "tags", options: [], source: "lookup", width: 288 },
    { id: "city", name: "Based in", type: "text", icon: <MapPinIcon size={14} />, source: "lookup", width: 190 },
    { id: "last", name: "Last in touch", type: "date", format: "ago", source: "mail", readOnly: true, width: 180 },
    { id: "strength", name: "How close we are", type: "select", options: STRENGTHS, ordered: true, icon: <ZapIcon size={14} />, source: "mail", readOnly: true, width: 215 },
    { id: "size", name: "Team size", type: "select", options: SIZES, ordered: true, icon: <UsersIcon size={14} />, source: "lookup", width: 170 },
    { id: "shops", name: "Shops", type: "number", width: 130 },
    { id: "revenue", name: "Yearly sales", type: "money", source: "lookup", width: 180 },
    { id: "owner", name: "Owner", type: "member", width: 170 },
    { id: "founded", name: "Started", type: "date", source: "lookup", width: 170 },
  ],
  people: [
    { id: "email", name: "Email address", type: "email", width: 240 },
    { id: "company", name: "Company", type: "company", width: 190 },
    { id: "job", name: "Job title", type: "text", icon: <BriefcaseIcon size={14} />, width: 200 },
    { id: "last", name: "Last in touch", type: "date", format: "ago", source: "mail", readOnly: true, width: 180 },
    { id: "strength", name: "How close we are", type: "select", options: STRENGTHS, ordered: true, icon: <ZapIcon size={14} />, source: "mail", readOnly: true, width: 215 },
    { id: "phone", name: "Phone number", type: "phone", width: 180 },
    { id: "city", name: "Based in", type: "text", icon: <MapPinIcon size={14} />, width: 190 },
    { id: "owner", name: "Owner", type: "member", width: 170 },
  ],
  deals: [
    { id: "stage", name: "Stage", type: "select", options: STAGES, ordered: true, icon: <KanbanIcon size={14} />, width: 160 },
    { id: "company", name: "Company", type: "company", width: 190 },
    { id: "amount", name: "Value", type: "money", width: 150 },
    { id: "owner", name: "Owner", type: "member", width: 170 },
    { id: "next", name: "Next step", type: "text", icon: <ListChecksIcon size={14} />, width: 240 },
    { id: "close", name: "Close date", type: "date", width: 160 },
  ],
}
/** What people call one of them, and all of them. */
const WORDS: Record<CrmObject, [one: string, all: string]> = { companies: ["company", "Companies"], people: ["person", "People"], deals: ["deal", "Deals"] }
const NAMES: Record<CrmObject, string> = { companies: "Company", people: "Person", deals: "Deal" }
const OBJECTS: CrmObject[] = ["companies", "people", "deals"]
/** The fields on the cards at the top of a record. */
const CARDS: Record<CrmObject, string[]> = {
  companies: ["strength", "last", "size", "revenue", "owner", "city"],
  people: ["strength", "last", "company", "email", "phone", "city"],
  deals: ["stage", "amount", "close", "company", "owner", "next"],
}
const VIEWS: CrmView[] = OBJECTS.map((object) => ({
  id: `all-${object}`,
  name: object === "deals" ? "Pipeline" : `All ${object}`,
  object,
  layout: object === "deals" ? "board" : "table",
  columns: (object === "companies" ? ["categories", "domain", "last", "strength", "shops", "size", "owner"] : CRM_FIELDS[object].map((f) => f.id)).map((id) => ({ field: id })),
  sorts: [],
  filters: [],
}))
const TESTS: Record<CrmTest, string> = {
  is: "is",
  not: "is not",
  has: "contains",
  less: "less than",
  more: "more than",
  last: "in the last",
  older: "longer ago than",
  empty: "is empty",
  filled: "is not empty",
}
const SUMS: Record<CrmSum, string> = {
  count: "count",
  filled: "filled in",
  empty: "empty",
  percent: "filled in",
  sum: "sum",
  average: "average",
  min: "lowest",
  max: "highest",
}
const SUM_NAMES: [CrmSum, string][] = [
  ["count", "Count"],
  ["filled", "Count filled in"],
  ["empty", "Count empty"],
  ["percent", "Percent filled in"],
  ["sum", "Sum"],
  ["average", "Average"],
  ["min", "Lowest"],
  ["max", "Highest"],
]
const DAYS: [number, string][] = [
  [1, "day"],
  [7, "7 days"],
  [30, "30 days"],
  [90, "90 days"],
  [365, "year"],
]
const KEYS: { title: string; rows: [keys: string, does: string][] }[] = [
  {
    title: "Anywhere",
    rows: [
      ["⌘ K", "Search and quick actions"],
      ["/", "Search"],
      ["⌘ .", "Show or hide the sidebar"],
      ["N", "New note"],
      ["T", "New task"],
      ["C", "Compose email"],
      ["G then C", "Companies"],
      ["G then P", "People"],
      ["G then D", "Deals"],
      ["G then T", "Tasks"],
      ["G then N", "Notes"],
      ["G then E", "Emails"],
      ["⌘ Z", "Undo"],
      ["?", "This list"],
    ],
  },
  {
    title: "In a table",
    rows: [
      ["← ↑ → ↓", "Move from cell to cell"],
      ["Enter", "Open the record, or change the cell"],
      ["Any letter", "Start to type over the cell"],
      ["Tab", "Keep it and go to the next cell"],
      ["⌫", "Empty the cell"],
      ["⌘ C, ⌘ V", "Copy and paste a cell"],
      ["Space", "Select the row"],
      ["⇧ ↑ or ↓", "Select more rows"],
      ["⌥ ← or →", "Move a column, from its header"],
      ["⇧ ← or →", "Make a column wider or narrower"],
    ],
  },
  {
    title: "On a record or the board",
    rows: [
      ["⌥ ← or →", "Previous or next tab"],
      ["J or K", "Next or previous record"],
      ["Esc", "Back to the list"],
      ["⌥ and an arrow", "Move a deal on the board"],
    ],
  },
]

const NONE: never[] = []
const NOTHING: Record<string, never> = {}

type Save<T> = (item: T) => Answer
type Preset = { object: CrmObject | "tasks" | "notes"; record?: string | null; values?: Record<string, CrmValue>; note?: CrmNote }
type Layer = ({ kind: "create" } & Preset) | { kind: "command" } | { kind: "keys" } | null

/** Everything the screen knows, ready to look things up in. */
type Book = {
  now: number | null
  currency: string
  fields: Record<CrmObject, CrmField[]>
  members: CrmMember[]
  marks: Record<string, React.ReactNode>
  lists: Record<CrmObject, CrmRecord[]>
  of: Map<string, { object: CrmObject; record: CrmRecord }>
  team: Map<string, CrmRecord[]>
  deals: Map<string, CrmRecord[]>
  mail: Map<string, CrmEmail[]>
  talk: Map<string, number>
}
/** What the parts can do. What the app gave no callback for is missing in `can`. */
type Desk = {
  me: CrmMember
  /** The time of something that happens now. */
  stamp: () => string
  can: Record<"create" | "update" | "remove" | "mail" | "note" | "dropNote" | "task" | "dropTask" | "comment" | "view", boolean>
  open: (object: CrmObject, id: string, tab?: CrmTab) => void
  start: (preset: Preset) => void
  compose: (draft?: Partial<CrmDraft>) => void
  update: (object: CrmObject, ids: string[], change: CrmChange) => void
  remove: (object: CrmObject, ids: string[]) => void
  saveTask: (task: CrmTask, old?: CrmTask) => void
  dropTask: (task: CrmTask) => void
  saveNote: (note: CrmNote, old?: CrmNote) => void
  dropNote: (note: CrmNote) => void
  say: (words: string) => void
}
const BookContext = React.createContext<Book | null>(null)
const DeskContext = React.createContext<Desk | null>(null)
const useBook = () => React.useContext(BookContext) as Book
const useDesk = () => React.useContext(DeskContext) as Desk

type RecordCrmScreenProps = {
  /** The name of the workspace, at the top of the sidebar. */
  appName?: string
  logo?: React.ReactNode
  companies?: CrmRecord[]
  people?: CrmRecord[]
  deals?: CrmRecord[]
  /** The fields of each kind of record, with their options. Starts as CRM_FIELDS. */
  fields?: Partial<Record<CrmObject, CrmField[]>>
  /** A mark for a company, by its id. Without one it gets its first letter. */
  marks?: Record<string, React.ReactNode>
  /** The people who work here. */
  members?: CrmMember[]
  me?: CrmMember
  emails?: CrmEmail[]
  notes?: CrmNote[]
  tasks?: CrmTask[]
  comments?: CrmComment[]
  events?: CrmEvent[]
  views?: CrmView[]
  /** More pages of your app, in the sidebar. */
  links?: CrmLink[]
  /** At the bottom of the sidebar. */
  footer?: React.ReactNode
  currency?: string
  /** The time it is, ISO. Without it the screen takes the reader's own clock once it runs. */
  now?: string
  loading?: boolean
  error?: string
  onRetry?: () => void
  defaultPlace?: CrmPlace
  defaultPanel?: CrmPanel
  defaultSelected?: string[]
  onPlaceChange?: (place: CrmPlace) => void
  onCreate?: (object: CrmObject, record: CrmRecord) => Created<CrmRecord>
  onUpdate?: (object: CrmObject, ids: string[], change: CrmChange) => Answer
  onDelete?: (object: CrmObject, ids: string[]) => Answer
  onRestore?: (object: CrmObject, records: CrmRecord[]) => Restored<CrmRecord>
  onViewSave?: (view: CrmView) => Created<CrmView>
  onViewDelete?: (id: string) => Answer
  onEmailSend?: (email: CrmEmail) => Created<CrmEmail>
  onNoteSave?: (note: CrmNote) => Created<CrmNote>
  onNoteDelete?: (id: string) => Answer
  onTaskSave?: (task: CrmTask) => Created<CrmTask>
  onTaskDelete?: (id: string) => Answer
  onCommentAdd?: (comment: CrmComment) => Created<CrmComment>
  /** Opens your own import. */
  onImport?: (object: CrmObject) => void
  onNavigate?: (href: string) => void
  onSignOut?: () => void
  className?: string
}

function RecordCrmScreen({
  appName = "Plain",
  logo,
  companies,
  people,
  deals,
  fields,
  marks = NOTHING,
  members = NONE,
  me = members[0] ?? { id: "me", name: "Me" },
  emails,
  notes,
  tasks,
  comments,
  events = NONE,
  views = VIEWS,
  links = NONE,
  footer,
  currency = "USD",
  now: given,
  loading = false,
  error,
  onRetry,
  defaultPlace = { page: "companies" },
  defaultPanel,
  defaultSelected = NONE,
  onPlaceChange,
  onCreate,
  onUpdate,
  onDelete,
  onRestore,
  onViewSave,
  onViewDelete,
  onEmailSend,
  onNoteSave,
  onNoteDelete,
  onTaskSave,
  onTaskDelete,
  onCommentAdd,
  onImport,
  onNavigate,
  onSignOut,
  className,
}: RecordCrmScreenProps) {
  const size = useSize()
  const now = useClock(given)
  const root = React.useRef<HTMLDivElement>(null)

  const records = {
    companies: useSavedList({ defaultItems: companies }),
    people: useSavedList({ defaultItems: people }),
    deals: useSavedList({ defaultItems: deals }),
  }
  const mails = useSavedList({ defaultItems: emails })
  const pages = useSavedList({ defaultItems: notes })
  const todos = useSavedList({ defaultItems: tasks })
  const talk = useSavedList({ defaultItems: comments })
  const saved = useSavedList({ defaultItems: views })
  const [done, setDone] = React.useState<CrmEvent[]>(NONE)

  const [place, setPlace] = React.useState<CrmPlace>(defaultPlace)
  const [layer, setLayer] = React.useState<Layer>(() => (defaultPanel === "create" && onCreate ? { kind: "create", object: "companies" } : defaultPanel === "command" || defaultPanel === "keys" ? { kind: defaultPanel } : null))
  const [draft, setDraft] = React.useState<CrmDraft | null>(() => (defaultPanel === "compose" && onEmailSend ? { record: defaultPlace.record?.id, to: mailTo(defaultPlace.record?.id, people, deals), subject: "", text: "" } : null))
  const [small, setSmall] = React.useState(false)
  const [closed, setClosed] = React.useState(false)
  const [drawer, setDrawer] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>(defaultSelected)
  const [chosen, setChosen] = React.useState<Partial<Record<CrmObject, string>>>(() => (defaultPlace.view && isObject(defaultPlace.page) ? { [defaultPlace.page]: defaultPlace.view } : {}))
  /* A view somebody changed and has not saved. */
  const [drafts, setDrafts] = React.useState<Record<string, CrmView>>({})
  const [told, setTold] = React.useState("")
  /* Where a table was when a record opened, so it is there again after it. */
  const [kept] = React.useState(() => new Map<string, Kept>())

  const all = React.useMemo(() => Object.fromEntries(OBJECTS.map((object) => [object, fields?.[object] ?? CRM_FIELDS[object]])) as Record<CrmObject, CrmField[]>, [fields])
  const book = React.useMemo(
    () => makeBook({ now, currency, fields: all, members, marks, companies: records.companies.items, people: records.people.items, deals: records.deals.items, emails: mails.items, comments: talk.items }),
    [now, currency, all, members, marks, records.companies.items, records.people.items, records.deals.items, mails.items, talk.items]
  )

  const page = place.page
  const object = isObject(page) ? page : "companies"
  const mine = saved.items.filter((view) => view.object === object)
  const plain = mine.find((view) => view.id === chosen[object]) ?? mine[0] ?? VIEWS.find((view) => view.object === object)!
  const view = drafts[plain.id] ?? plain
  const changed = !!drafts[plain.id] && JSON.stringify(drafts[plain.id]) !== JSON.stringify(plain)
  const items = records[object].items
  const rows = React.useMemo(() => arrange(items, view, all[object], book), [items, view, all, object, book])
  const here = place.record ? book.of.get(records[place.record.object].idNow(place.record.id)) : undefined

  function go(next: CrmPlace) {
    setPlace(next)
    setDrawer(false)
    if (next.page !== place.page) setSelected(NONE)
    onPlaceChange?.(next)
  }

  /* The last thing first. Each one knows how to take itself back. */
  const undos = React.useRef<(() => void)[]>([])
  function remember(undo: () => void) {
    undos.current = [...undos.current.slice(-49), undo]
    return () => {
      undos.current = undos.current.filter((other) => other !== undo)
    }
  }
  function undo() {
    const last = undos.current.at(-1)
    if (!last) return setTold("There is nothing to undo.")
    undos.current = undos.current.slice(0, -1)
    last()
    setTold("Undone.")
  }
  /* With a clock of its own the screen keeps to that one, each time a little later. */
  const ticks = React.useRef(0)
  const stamp = () => new Date(given ? Date.parse(given) + (ticks.current += 1) : Date.now()).toISOString()
  const complain = (title: string, failed: { error: string; replaced?: boolean }) => void (failed.replaced || toast.error(title, { description: failed.error }))
  const write = (ids: string[], text: string) => {
    const at = stamp()
    setDone((list) => [...ids.map((record) => ({ id: newId("event"), record, who: me.id, text, at })), ...list])
  }

  async function update(kind: CrmObject, ids: string[], change: CrmChange, back?: string[]) {
    const book = records[kind]
    const before = book
      .current()
      .filter((record) => ids.includes(record.id))
      .map((record) => ({ id: record.id, change: turned(record, change), byHand: record.byHand ?? NONE }))
      .filter((old) => JSON.stringify(old.change) !== JSON.stringify(change))
    if (!before.length || !onUpdate) return
    const about = before.map((old) => old.id)
    const forget = back ? undefined : remember(() => before.forEach((old) => void update(kind, [old.id], old.change, old.byHand)))
    const names = [...(change.name === undefined ? [] : ["the name"]), ...Object.keys(change.values ?? {}).map((id) => all[kind].find((f) => f.id === id)?.name ?? id)]
    const failed = await book.change({ ids: about, apply: merge(about, change, back), save: (idNow) => onUpdate(kind, about.map(idNow), change), fallback: "Check the connection and try again." })
    if (failed) {
      forget?.()
      complain(names.length ? `${names.join(" and ")} did not change`.replace(/^t/, "T") : "That was not saved", failed)
    } else if (names.length) write(about.map(book.currentId), `changed ${names.join(" and ")}`)
  }

  async function remove(kind: CrmObject, ids: string[]) {
    const book = records[kind]
    const before = book.current()
    const gone = before.filter((record) => ids.includes(record.id))
    if (!gone.length || !onDelete) return
    setSelected((list) => list.filter((id) => !ids.includes(id)))
    if (place.record && ids.includes(place.record.id)) go({ page: place.page })
    const restore = async () => {
      forget?.()
      const failed = await book.change({ ids, apply: restoreItems(ids, before), save: () => onRestore?.(kind, gone), creates: true, fallback: "Try again." })
      if (failed) complain("They did not come back", failed)
    }
    const forget = onRestore && remember(restore)
    const what = gone.length > 1 ? `${gone.length} ${WORDS[kind][1].toLowerCase()}` : gone[0].name
    toast(`${what} deleted`, { id: "crm-gone", action: onRestore && { label: "Undo", onClick: () => void restore() } })
    const failed = await book.change({ ids, apply: dropItems(ids), save: (idNow) => onDelete(kind, ids.map(idNow)), fallback: "Check the connection and try again." })
    if (failed) {
      forget?.()
      toast.dismiss("crm-gone")
      complain(`${what} could not be deleted`, failed)
    }
  }

  async function create(kind: CrmObject, record: CrmRecord) {
    const book = records[kind]
    const failed = await book.change({ ids: [record.id], apply: addItem(record), save: () => onCreate?.(kind, record), creates: true, fallback: "Check the connection and try again." })
    if (failed) return complain(`${record.name} was not saved`, failed)
    write([book.currentId(record.id)], `created the ${WORDS[kind][0]}`)
    toast(`${record.name} created`, { id: "crm-made", action: { label: "Open", onClick: () => go({ page: kind, record: { object: kind, id: book.currentId(record.id) } }) } })
  }

  /** Notes, tasks and comments: one that is new is added, one that is known is changed. */
  async function put<T extends { id: string }>(list: ReturnType<typeof useSavedList<T>>, item: T, old: T | undefined, save: Save<T> | undefined, title: string) {
    const failed = await list.change({
      ids: [item.id],
      apply: old ? patchItems<T>([item.id], item) : addItem<T>(item),
      save: (idNow) => save?.({ ...item, id: idNow(item.id) }),
      creates: !old,
      fallback: "Check the connection and try again.",
    })
    if (failed) complain(title, failed)
    return !failed
  }
  async function drop<T extends { id: string }>(list: ReturnType<typeof useSavedList<T>>, item: T, remove: ((id: string) => Answer) | undefined, save: Save<T> | undefined, what: string) {
    const before = list.current()
    const restore = async () => {
      forget?.()
      const failed = await list.change({ ids: [item.id], apply: restoreItems([item.id], before), save: () => save?.(item), creates: true })
      if (failed) complain(`The ${what} did not come back`, failed)
    }
    const forget = save && remember(restore)
    toast(`The ${what} is gone`, { id: "crm-gone", action: { label: "Undo", onClick: () => void restore() } })
    const failed = await list.change({ ids: [item.id], apply: dropItems([item.id]), save: (idNow) => remove?.(idNow(item.id)) })
    if (failed) complain(`The ${what} could not be deleted`, failed)
  }

  async function send(email: CrmEmail) {
    setDraft(null)
    const failed = await mails.change({ ids: [email.id], apply: addItem(email), save: () => onEmailSend?.(email), creates: true, fallback: "Check the connection and try again." })
    if (!failed) return void toast("Email sent", { id: "crm-mail" })
    complain("The email was not sent", failed)
    /* It opens again with every word still in it. */
    setDraft({ record: email.record, to: email.to.map((one) => one.email), cc: email.cc?.map((one) => one.email), subject: email.subject, text: email.text })
  }

  function change(next: Partial<CrmView>) {
    setDrafts((list) => ({ ...list, [plain.id]: { ...(list[plain.id] ?? plain), ...next } }))
  }
  const forgetDraft = (id: string) => setDrafts((list) => Object.fromEntries(Object.entries(list).filter(([key]) => key !== id)))
  async function saveView(next: CrmView, old?: CrmView) {
    if (old) forgetDraft(old.id)
    else {
      forgetDraft(plain.id)
      setChosen((list) => ({ ...list, [next.object]: next.id }))
    }
    if (await put(saved, next, old, onViewSave, "The view was not saved")) return
    /* What they did to the view stays, unsaved. */
    if (old) setDrafts((list) => ({ ...list, [old.id]: next }))
  }

  const desk: Desk = {
    me,
    stamp,
    can: { create: !!onCreate, update: !!onUpdate, remove: !!onDelete, mail: !!onEmailSend, note: !!onNoteSave, dropNote: !!onNoteDelete, task: !!onTaskSave, dropTask: !!onTaskDelete, comment: !!onCommentAdd, view: !!onViewSave },
    open: (kind, id, tab) => {
      setLayer(null)
      go({ page: isObject(page) ? kind : page, record: { object: kind, id }, tab })
    },
    start: (preset) => setLayer({ kind: "create", ...preset }),
    compose: (next = {}) => {
      setSmall(false)
      setDraft((old) => (old && !next.to?.length ? old : { to: [], subject: "", text: "", ...next }))
    },
    update: (kind, ids, next) => void update(kind, ids, next),
    remove: (kind, ids) => void remove(kind, ids),
    saveTask: (task, old) => {
      if (old && old.done !== task.done) remember(() => void put(todos, { ...old, done: !!old.done }, task, onTaskSave, "The task did not change"))
      void put(todos, task, old, onTaskSave, old ? "The task did not change" : "The task was not saved")
    },
    dropTask: (task) => void drop(todos, task, onTaskDelete, onTaskSave, "task"),
    saveNote: (note, old) => void put(pages, note, old, onNoteSave, "The note was not saved"),
    dropNote: (note) => void drop(pages, note, onNoteDelete, onNoteSave, "note"),
    say: setTold,
  }

  const around = here ? rows.findIndex((row) => row.id === here.record.id) : -1
  const step = (by: number) => {
    const next = rows[around + by]
    if (around >= 0 && next && here) go({ ...place, record: { object: here.object, id: next.id } })
  }
  const back = () => go({ page })
  const about = here && { record: here.record.id }

  /* One key each, and only when nobody is typing and no window is open. */
  const goKey = React.useRef(0)
  const onKey = useLatest((event: KeyboardEvent) => {
    const command = event.metaKey || event.ctrlKey
    const active = document.activeElement
    if (event.defaultPrevented || !root.current || (active && active !== document.body && !root.current.contains(active))) return
    if (command && !event.shiftKey && !event.altKey && ["k", ".", "z"].includes(event.key) && !loading && error === undefined) {
      if (event.key === "z" && isTyping(event.target)) return
      event.preventDefault()
      if (event.key === "k") setLayer({ kind: "command" })
      else if (event.key === ".") (size === "wide" ? setClosed : setDrawer)((is) => !is)
      else undo()
      return
    }
    if (command || event.altKey || isTyping(event.target) || layer || loading || error !== undefined) return
    if (event.timeStamp - goKey.current < 1200) {
      goKey.current = 0
      const next = ({ c: "companies", p: "people", d: "deals", t: "tasks", n: "notes", e: "emails" } as Record<string, CrmPage>)[event.key]
      if (next) {
        event.preventDefault()
        return go({ page: next })
      }
    }
    const does: Record<string, (() => void) | false | undefined> = {
      g: () => (goKey.current = event.timeStamp) && undefined,
      "/": () => setLayer({ kind: "command" }),
      "?": () => setLayer({ kind: "keys" }),
      n: desk.can.note && (() => desk.start({ object: "notes", ...about })),
      t: desk.can.task && (() => desk.start({ object: "tasks", ...about })),
      c: desk.can.mail && (() => desk.compose(here ? { ...about, to: mailTo(here.record.id, book.lists.people, book.lists.deals) } : {})),
      j: here && (() => step(1)),
      k: here && (() => step(-1)),
      Escape: here && back,
    }
    const run = does[event.key]
    if (!run) return
    event.preventDefault()
    run()
  })
  React.useEffect(() => {
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onKey])

  const due = todos.items.filter((task) => !task.done && task.who === me.id && task.due && now !== null && task.due <= localDay(new Date(now))).length
  const side = (
    <Sidebar
      appName={appName}
      logo={logo}
      place={place}
      stars={OBJECTS.flatMap((kind) => records[kind].items.filter((record) => record.star).map((record) => ({ object: kind, record })))}
      due={due}
      links={links}
      footer={footer}
      onGo={(next) => go({ page: next })}
      onSearch={() => setLayer({ kind: "command" })}
      onClose={size === "wide" ? () => setClosed(true) : undefined}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      onKeys={() => setLayer({ kind: "keys" })}
    />
  )
  const opener = (size !== "wide" || closed) && (
    <Tip label="Show the sidebar" keys="⌘ .">
      <button type="button" aria-label="Show the sidebar" onClick={() => (size === "wide" ? setClosed(false) : setDrawer(true))} className={cn(tiny, "-ms-1.5")}>
        <PanelLeftIcon />
      </button>
    </Tip>
  )

  let body: React.ReactNode
  if (error !== undefined)
    body = (
      <>
        <TopBar end={<ShareButton />}>
          {opener}
          {isObject(page) && <Tile object={page} className={cn(opener && "ms-1")} />}
          <h1 className="truncate">{isObject(page) ? WORDS[page][1] : { tasks: "Tasks", notes: "Notes", emails: "Emails" }[page]}</h1>
        </TopBar>
        <Blank title="Your records did not load" text={error || "Check the connection and try again."} role="alert">
          {onRetry && (
            <button type="button" onClick={onRetry} className={main}>
              <RotateCcwIcon size={14} />
              Try again
            </button>
          )}
        </Blank>
      </>
    )
  else if (here)
    body = (
      <RecordPage
        key={here.record.id}
        object={here.object}
        record={here.record}
        tab={place.tab}
        opener={opener}
        size={size}
        spot={around < 0 ? undefined : [around + 1, rows.length]}
        notes={pages.items}
        tasks={todos.items}
        comments={talk.items}
        events={[...done, ...events]}
        onTab={(tab) => go({ ...place, tab })}
        onStep={step}
        onBack={back}
        onComment={(text) => put(talk, { id: newId("comment"), record: here.record.id, who: me.id, text, at: stamp() }, undefined, onCommentAdd, "The comment was not saved")}
      />
    )
  else if (isObject(page))
    body = (
      <ListPage
        key={page}
        object={page}
        view={view}
        views={mine}
        changed={changed}
        rows={rows}
        total={items.length}
        loading={loading}
        size={size}
        opener={opener}
        kept={kept}
        selected={selected}
        panel={defaultPlace.page === page ? defaultPanel : undefined}
        onSelected={setSelected}
        onView={(id) => {
          setChosen((list) => ({ ...list, [page]: id }))
          setSelected(NONE)
        }}
        onChange={change}
        onDiscard={() => forgetDraft(plain.id)}
        onSave={onViewSave && (() => void saveView(view, plain))}
        onSaveAs={onViewSave && ((name, from) => void saveView({ ...(from ?? view), id: newId("view"), name }))}
        onRename={onViewSave && ((of, name) => void put(saved, { ...of, name }, of, onViewSave, "The name did not change"))}
        onDeleteView={
          onViewDelete &&
          ((of) => {
            forgetDraft(of.id)
            void drop(saved, of, onViewDelete, onViewSave, "view")
          })
        }
        onImport={onImport}
        onKeys={() => setLayer({ kind: "keys" })}
      />
    )
  else
    body = (
      <FeedPage page={page} opener={opener} loading={loading} notes={pages.items} tasks={todos.items} emails={mails.items} onKeys={() => setLayer({ kind: "keys" })} />
    )

  return (
    <BookContext value={book}>
      <DeskContext value={desk}>
        <TooltipProvider delayDuration={400}>
          <div ref={root} data-density="comfortable" className={cn(look, "relative flex h-svh min-h-0 w-full overflow-hidden bg-page text-ink antialiased", type, className)}>
            <style href="record-crm" precedence="default">
              {MOTION}
            </style>
            {size === "wide" && !closed && <div className="w-[275px] shrink-0 border-e border-line bg-canvas">{side}</div>}
            {size !== "wide" && (
              <Sheet open={drawer} onOpenChange={setDrawer}>
                <SheetContent side="left" showCloseButton={false} data-density="comfortable" className={cn(pop, "w-[290px] rounded-none border-0 bg-canvas p-0 pt-0! pb-0! ps-0!")}>
                  <SheetTitle className="sr-only">Pages</SheetTitle>
                  <SheetDescription className="sr-only">Go to another part of {appName}.</SheetDescription>
                  {side}
                </SheetContent>
              </Sheet>
            )}
            <main className="relative flex min-w-0 flex-1 flex-col bg-page">{body}</main>

            {layer?.kind === "create" && <CreateWindow key={layer.object} preset={layer} onClose={() => setLayer(null)} onCreate={(kind, record) => void create(kind, record)} />}
            <CommandWindow
              open={layer?.kind === "command"}
              here={here}
              page={page}
              links={links}
              onClose={() => setLayer(null)}
              onGo={(next) => go({ page: next })}
              onKeys={() => setLayer({ kind: "keys" })}
              onNavigate={onNavigate}
            />
            <KeysWindow open={layer?.kind === "keys"} onClose={() => setLayer(null)} />
            {draft && <Compose draft={draft} small={small} onDraft={setDraft} onSmall={setSmall} onClose={() => setDraft(null)} onSend={(email) => void send(email)} />}
            <p role="status" className="sr-only">
              {told}
            </p>
          </div>
        </TooltipProvider>
      </DeskContext>
    </BookContext>
  )
}

/* ------------------------------------------------------------- the frame -- */

function Sidebar({
  appName,
  logo,
  place,
  stars,
  due,
  links,
  footer,
  onGo,
  onSearch,
  onClose,
  onNavigate,
  onSignOut,
  onKeys,
}: {
  appName: string
  logo?: React.ReactNode
  place: CrmPlace
  stars: { object: CrmObject; record: CrmRecord }[]
  due: number
  links: CrmLink[]
  footer?: React.ReactNode
  onGo: (page: CrmPage) => void
  onSearch: () => void
  onClose?: () => void
  onNavigate?: (href: string) => void
  onSignOut?: () => void
  onKeys: () => void
}) {
  const { me, can, open, compose } = useDesk()
  const row = cn(
    "flex h-7 w-full items-center gap-[7px] rounded-[9px] ps-[10px] pe-2 text-start text-ink focus-ring-inset hover:bg-hover aria-[current]:bg-fill max-lg:h-10 [&>svg]:size-3.5 [&>svg]:text-ink-2",
    type,
    glow
  )
  const pages: [CrmPage, string, React.ReactNode][] = [
    ["tasks", "Tasks", <ListChecksIcon key="t" play="none" />],
    ["notes", "Notes", <FileIcon key="n" play="none" />],
    ["emails", "Emails", <MailIcon key="e" play="none" />],
  ]
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-[49px] shrink-0 items-center justify-between border-b border-line ps-[11px] pe-3">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(base, "h-8 min-w-0 shrink gap-3 pe-1.5 max-sm:h-10 text-[16px] font-semibold tracking-[-0.28px]")}>
            {logo ?? <span className="grid size-6 shrink-0 place-items-center rounded-[7px] bg-ink text-[12px] text-page">{initials(appName).slice(0, 1)}</span>}
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="truncate">{appName}</span>
              <ChevronDownIcon play="none" size={12} className="shrink-0" />
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="comfortable" className={cn(menu, "w-[240px]")}>
            <DropdownMenuLabel className="flex items-center gap-2 py-2">
              <Face person={me} size={24} />
              <span className="min-w-0">
                <span className="block truncate text-[14px] text-ink">{me.name}</span>
                <span className="block truncate">{me.email}</span>
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onKeys}>
              <CommandIcon />
              Keyboard shortcuts
              <Keys keys="?" className="ms-auto" />
            </DropdownMenuItem>
            {onSignOut && (
              <DropdownMenuItem onSelect={onSignOut}>
                <LogOutIcon />
                Sign out
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {onClose && (
          <Tip label="Hide the sidebar" keys="⌘ .">
            <button type="button" aria-label="Hide the sidebar" onClick={onClose} className={cn(tiny, "-me-1")}>
              <PanelLeftIcon />
            </button>
          </Tip>
        )}
      </div>
      <nav aria-label="Pages" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-2 pb-4 [scrollbar-width:none]">
        <div className="mx-[3px] mb-[11px] flex gap-1.5">
          <button type="button" onClick={onSearch} className={cn(btn, "min-w-0 flex-1 justify-start gap-1.5 px-[7px]")}>
            <SearchIcon play="none" size={14} className="text-ink-2" />
            Search
            <Keys keys="⌘ K" className="ms-auto max-lg:hidden" />
          </button>
          {can.mail && (
            <Tip label="Compose email" keys="C">
              <button type="button" aria-label="Compose email" onClick={() => compose()} className={cn(btn, "w-[30px] px-0 max-sm:w-10")}>
                <SquarePenIcon size={14} />
              </button>
            </Tip>
          )}
        </div>
        <ul className="grid gap-px">
          {pages.map(([id, name, icon]) => (
            <li key={id}>
              <button type="button" aria-current={place.page === id ? "page" : undefined} onClick={() => onGo(id)} className={row}>
                {icon}
                {name}
                {id === "tasks" && due > 0 && (
                  <span className="ms-auto grid h-4 min-w-4 place-items-center rounded-[5px] bg-brand px-1 text-[12px] leading-4 text-brand-ink">
                    {due}
                    <span className="sr-only"> due</span>
                  </span>
                )}
              </button>
            </li>
          ))}
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={(event) => followLink(event, link.href, onNavigate)} className={row}>
                {link.icon}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {stars.length > 0 && (
          <Fold name="Favorites">
            {stars.map(({ object, record }) => (
              <li key={record.id}>
                <button type="button" aria-current={place.record?.id === record.id ? "page" : undefined} onClick={() => open(object, record.id)} className={row}>
                  <span className="-mx-px">
                    <Mark object={object} record={record} />
                  </span>
                  <span className="truncate">{record.name}</span>
                </button>
              </li>
            ))}
          </Fold>
        )}
        <Fold name="Records">
          {OBJECTS.map((object) => (
            <li key={object}>
              <button type="button" aria-current={place.page === object && !stars.some((star) => star.record.id === place.record?.id) ? "page" : undefined} onClick={() => onGo(object)} className={row}>
                <Tile object={object} className="-mx-px" />
                {WORDS[object][1]}
              </button>
            </li>
          ))}
        </Fold>
      </nav>
      {footer && <div className="shrink-0 border-t border-line">{footer}</div>}
    </div>
  )
}

function Fold({ name, children }: { name: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <section aria-label={name} className="mt-[18px]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-6 items-center gap-2 rounded-md ps-[10px] pe-2 text-[12px] font-medium tracking-[-0.12px] text-ink-2 focus-ring hover:text-ink max-lg:h-10">
        <ChevronDownIcon play="none" size={12} className={cn("mx-px transition-[rotate] duration-150 motion-reduce:transition-none", !open && "-rotate-90")} />
        {name}
      </button>
      {open && <ul className="mt-[7px] grid gap-0.5">{children}</ul>}
    </section>
  )
}

/** The bar at the top of a page. */
function TopBar({ children, end }: { children: React.ReactNode; end?: React.ReactNode }) {
  return (
    <header className="flex h-[49px] shrink-0 items-center gap-2 border-b border-line ps-4 pe-3 max-sm:h-14">
      <div className="flex min-w-0 flex-1 items-center gap-1.5">{children}</div>
      <div className="flex shrink-0 items-center gap-1">{end}</div>
    </header>
  )
}

function ShareButton() {
  const { me } = useDesk()
  return (
    <>
      <Face person={me} size={20} />
      <button
        type="button"
        onClick={() =>
          void attempt(() => navigator.clipboard.writeText(window.location.href), "").then(({ ok }) => (ok ? toast("Link copied", { id: "crm-link" }) : toast.error("The link was not copied", { description: "Copy the address of the page instead." })))
        }
        className={cn(ghost, "max-sm:hidden")}
      >
        Share
      </button>
      <span aria-hidden className="me-1 h-4 w-px bg-line-strong max-sm:hidden" />
    </>
  )
}

function KeysButton({ onKeys }: { onKeys: () => void }) {
  return (
    <Tip label="Keyboard shortcuts" keys="?">
      <button type="button" aria-label="Keyboard shortcuts" onClick={onKeys} className={cn(tiny, "max-sm:hidden")}>
        <CircleHelpIcon />
      </button>
    </Tip>
  )
}

/* ------------------------------------------------- a list of one kind ----- */

/** Where a table was: the cell and how far it was scrolled. */
type Kept = { active: Spot; top: number; start: number }
type Spot = { row: string; col: number }
const HEAD = "head"

function ListPage({
  object,
  view,
  views,
  changed,
  rows,
  total,
  loading,
  size,
  opener,
  kept,
  selected,
  panel,
  onSelected,
  onView,
  onChange,
  onDiscard,
  onSave,
  onSaveAs,
  onRename,
  onDeleteView,
  onImport,
  onKeys,
}: {
  object: CrmObject
  view: CrmView
  views: CrmView[]
  changed: boolean
  rows: CrmRecord[]
  total: number
  loading: boolean
  size: Size
  opener: React.ReactNode
  kept: Map<string, Kept>
  selected: string[]
  panel?: CrmPanel
  onSelected: (ids: string[]) => void
  onView: (id: string) => void
  onChange: (next: Partial<CrmView>) => void
  onDiscard: () => void
  onSave?: () => void
  onSaveAs?: (name: string, from?: CrmView) => void
  onRename?: (view: CrmView, name: string) => void
  onDeleteView?: (view: CrmView) => void
  onImport?: (object: CrmObject) => void
  onKeys: () => void
}) {
  const book = useBook()
  const { can, start } = useDesk()
  const [one, title] = WORDS[object]
  const columns = React.useMemo(() => columnsOf(view, book.fields[object]), [view, book.fields, object])
  const bar = React.useRef<HTMLDivElement>(null)
  const phone = size === "phone"
  const exportAll = (list = rows) => download(`${view.name}.csv`, asCsv(list, columns, book))

  return (
    <>
      <TopBar
        end={
          <>
            <ShareButton />
            <KeysButton onKeys={onKeys} />
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="More" className={tiny}>
                <MoreIcon className="rotate-90" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
                <DropdownMenuItem onSelect={() => exportAll()} disabled={!rows.length}>
                  <DownloadIcon />
                  Export as CSV
                </DropdownMenuItem>
                {onImport && (
                  <DropdownMenuItem onSelect={() => onImport(object)}>
                    <UploadIcon />
                    Import {title.toLowerCase()}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      >
        {opener}
        <Tile object={object} className={cn(opener && "ms-1")} />
        <h1 className="truncate">{title}</h1>
      </TopBar>

      <div ref={bar} className="flex h-[49px] shrink-0 items-center gap-[11px] border-b border-line px-3 max-sm:h-14 max-sm:gap-2">
        <ViewMenu view={view} views={views} panel={panel} onView={onView} onSaveAs={onSaveAs} onRename={onRename} onDelete={onDeleteView} />
        {view.layout === "table" && !phone && <ViewSettings object={object} view={view} onChange={onChange} />}
        <div className="ms-auto flex shrink-0 items-center gap-2">
          {!phone && (
            <button type="button" onClick={() => exportAll()} disabled={!rows.length} className={cn(btn, "max-lg:hidden")}>
              <DownloadIcon size={14} className="text-ink-2" />
              Export
            </button>
          )}
          {can.create && (
            <button type="button" aria-label={`New ${one}`} onClick={() => start({ object })} disabled={loading} className={cn(main, "max-sm:size-10 max-sm:px-0")}>
              <PlusIcon size={14} />
              <span className="max-sm:hidden">New {one}</span>
            </button>
          )}
        </div>
      </div>

      <FilterBar key={`bar-${view.id}`} object={object} view={view} changed={changed} panel={panel} onChange={onChange} onDiscard={onDiscard} onSave={onSave} onSaveAs={onSaveAs} onStay={() => bar.current?.querySelector("button")?.focus()} />

      {loading ? (
        <Bones columns={columns} width={view.width ?? 250} layout={phone ? "list" : view.layout} />
      ) : !total ? (
        <Blank
          title={`No ${title.toLowerCase()} yet`}
          text={!can.create ? `Every ${one} shows up here, with the emails, notes and tasks about it.` : object === "deals" ? "A deal is one sale you are working on. Add the first and move it along as it goes." : `Add the first ${one} and it shows up here, with every email, note and task about it.`}
          art
        >
          {onImport && (
            <button type="button" onClick={() => onImport(object)} className={btn}>
              Import a file
            </button>
          )}
          {can.create && (
            <button type="button" onClick={() => start({ object })} className={main}>
              <PlusIcon size={14} />
              New {one}
            </button>
          )}
        </Blank>
      ) : !rows.length && view.layout === "table" ? (
        <Blank title="Nothing matches" text={`None of the ${total} ${title.toLowerCase()} fit these filters.`}>
          <button type="button" onClick={() => onChange({ filters: [] })} className={btn}>
            Clear filters
          </button>
        </Blank>
      ) : view.layout === "board" ? (
        <Board key={view.id} rows={rows} view={view} phone={phone} onChange={onChange} />
      ) : phone ? (
        <Cards object={object} rows={rows} columns={columns} />
      ) : (
        <Grid key={view.id} object={object} rows={rows} columns={columns} view={view} kept={kept} narrow={size !== "wide"} menuOpen={panel === "column"} selected={selected} onSelected={onSelected} onChange={onChange} />
      )}
      {selected.length > 0 && !phone && view.layout === "table" && (
        <SelectionBar object={object} ids={selected} onClear={() => onSelected(NONE)} onExport={() => exportAll(rows.filter((row) => selected.includes(row.id)))} />
      )}
    </>
  )
}

function ViewMenu({
  view,
  views,
  panel,
  onView,
  onSaveAs,
  onRename,
  onDelete,
}: {
  view: CrmView
  views: CrmView[]
  panel?: CrmPanel
  onView: (id: string) => void
  onSaveAs?: (name: string, from?: CrmView) => void
  onRename?: (view: CrmView, name: string) => void
  onDelete?: (view: CrmView) => void
}) {
  const [open, setOpen] = React.useState(panel === "views")
  /* The view that gets a name, or a new one. */
  const [naming, setNaming] = React.useState<{ view?: CrmView; name: string } | null>(null)
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setNaming(null)
      }}
    >
      <PopoverTrigger className={cn(btn, "min-w-0 shrink gap-2 px-2")}>
        <ViewGlyph layout={view.layout} />
        <span className="truncate">{view.name}</span>
        <ChevronDownIcon play="none" size={12} className="ms-0.5 shrink-0 text-ink-2" />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} data-density="comfortable" className={cn(pop, "w-[264px] overflow-hidden")} aria-label="Views">
        {naming ? (
          <form
            className="grid gap-2 p-2"
            onSubmit={(event) => {
              event.preventDefault()
              const name = naming.name.trim()
              if (!name) return
              if (naming.view) onRename?.(naming.view, name)
              else onSaveAs?.(name)
              setOpen(false)
              setNaming(null)
            }}
          >
            <label className="grid gap-1.5 text-[12px] text-ink-2">
              {naming.view ? "New name" : "Name of the new view"}
              <input autoFocus value={naming.name} onChange={(event) => setNaming({ ...naming, name: event.target.value })} className={cn(field, "h-8")} />
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setNaming(null)} className={ghost}>
                Back
              </button>
              <button type="submit" disabled={!naming.name.trim()} className={main}>
                {naming.view ? "Rename" : "Create"}
              </button>
            </div>
          </form>
        ) : (
          <>
            <Command label="Views" filter={byName} className={plainFind}>
              <CommandInput placeholder="Search views..." />
              <CommandList className={list}>
                <CommandEmpty>No view with that name</CommandEmpty>
                {views.map((of) => (
                  <div key={of.id} className="group/view relative">
                    <CommandItem
                      value={of.id}
                      keywords={[of.name]}
                      onSelect={() => {
                        onView(of.id)
                        setOpen(false)
                      }}
                      className={cn("pe-9", of.id === view.id && "text-(--link)")}
                    >
                      <ViewGlyph layout={of.layout} />
                      <span className="truncate">{of.name}</span>
                      {of.id === view.id && <span className="sr-only">, open now</span>}
                    </CommandItem>
                    {(onRename || onDelete) && (
                      <DropdownMenu>
                        <DropdownMenuTrigger aria-label={`More for ${of.name}`} className={cn(tiny, "absolute end-0.5 top-0.5 size-[27px] max-sm:size-10")}>
                          <MoreIcon size={14} className="rotate-90" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" data-density="comfortable" className={cn(menu, "min-w-[160px]")}>
                          {onRename && (
                            <DropdownMenuItem onSelect={() => setNaming({ view: of, name: of.name })}>
                              <PencilIcon />
                              Rename
                            </DropdownMenuItem>
                          )}
                          {onSaveAs && (
                            <DropdownMenuItem
                              onSelect={() => {
                                onSaveAs(`${of.name} copy`, of)
                                setOpen(false)
                              }}
                            >
                              <CopyIcon />
                              Duplicate
                            </DropdownMenuItem>
                          )}
                          {onDelete && views.length > 1 && (
                            <DropdownMenuItem
                              variant="destructive"
                              onSelect={() => {
                                if (of.id === view.id) onView(views.find((other) => other.id !== of.id)?.id ?? "")
                                onDelete(of)
                                setOpen(false)
                              }}
                            >
                              <TrashIcon />
                              Delete
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                ))}
              </CommandList>
            </Command>
            {onSaveAs && (
              <div className="border-t border-line p-1">
                <button type="button" onClick={() => setNaming({ name: "" })} className={cn(ghost, "h-[31px] w-full justify-start text-ink")}>
                  <PlusIcon size={14} />
                  Create new view
                </button>
              </div>
            )}
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** Which columns show, and in what order. */
function ViewSettings({ object, view, onChange }: { object: CrmObject; view: CrmView; onChange: (next: Partial<CrmView>) => void }) {
  const { fields } = useBook()
  const shown = view.columns.map((column) => fields[object].find((f) => f.id === column.field)).filter((f) => !!f)
  const hidden = fields[object].filter((f) => !shown.includes(f))
  const line = "flex h-[31px] items-center gap-2 rounded-lg ps-2 hover:bg-hover max-sm:h-10 [&_svg]:size-3.5 [&_svg]:text-ink-2"
  return (
    <Popover>
      <PopoverTrigger className={btn}>
        <SlidersIcon size={14} className="text-ink-2" />
        View settings
        <ChevronDownIcon play="none" size={12} className="ms-0.5 text-ink-2" />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} data-density="comfortable" className={cn(pop, "w-[280px] p-1")} aria-label="View settings">
        <h2 className="px-2 pt-1.5 pb-1 text-[12px] text-ink-2">Shown</h2>
        <ul>
          {shown.map((f, n) => (
            <li key={f.id} className={line}>
              {iconOf(f)}
              <span className="min-w-0 flex-1 truncate">{view.columns[n].name ?? f.name}</span>
              <button type="button" aria-label={`Move ${f.name} up`} disabled={!n} onClick={() => onChange({ columns: moved(view.columns, n, n - 1) })} className={cn(tiny, "size-6 max-sm:size-10")}>
                <ArrowUpIcon play="none" />
              </button>
              <button type="button" aria-label={`Move ${f.name} down`} disabled={n === shown.length - 1} onClick={() => onChange({ columns: moved(view.columns, n, n + 1) })} className={cn(tiny, "size-6 max-sm:size-10")}>
                <ArrowDownIcon play="none" />
              </button>
              <button type="button" aria-label={`Hide ${f.name}`} onClick={() => onChange({ columns: view.columns.filter((column) => column.field !== f.id) })} className={cn(tiny, "size-6 max-sm:size-10")}>
                <EyeIcon play="none" />
              </button>
            </li>
          ))}
        </ul>
        {hidden.length > 0 && (
          <>
            <h2 className="mt-1 border-t border-line px-2 pt-2.5 pb-1 text-[12px] text-ink-2">Hidden</h2>
            <ul>
              {hidden.map((f) => (
                <li key={f.id} className={cn(line, "text-ink-2")}>
                  {iconOf(f)}
                  <span className="min-w-0 flex-1 truncate">{f.name}</span>
                  <button type="button" aria-label={`Show ${f.name}`} onClick={() => onChange({ columns: [...view.columns, { field: f.id }] })} className={cn(tiny, "size-6 max-sm:size-10")}>
                    <EyeOffIcon play="none" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}

function FilterBar({
  object,
  view,
  changed,
  panel,
  onChange,
  onDiscard,
  onSave,
  onSaveAs,
  onStay,
}: {
  object: CrmObject
  view: CrmView
  changed: boolean
  panel?: CrmPanel
  onChange: (next: Partial<CrmView>) => void
  onDiscard: () => void
  onSave?: () => void
  onSaveAs?: (name: string) => void
  /** What was pressed goes away with the press, so the focus moves up to the view. */
  onStay: () => void
}) {
  const { fields } = useBook()
  const gone = (then: () => void) => () => {
    then()
    requestAnimationFrame(onStay)
  }
  const every = [NAME, ...fields[object], MADE]
  const [adding, setAdding] = React.useState(panel === "filter")
  /* The one just added asks for its value at once. */
  const [fresh, setFresh] = React.useState(-1)
  const { filters, sorts } = view
  const first = sorts[0] && every.find((f) => f.id === sorts[0].field)
  return (
    <div role="toolbar" aria-label="Sort and filter" className="flex h-[49px] shrink-0 items-center gap-2.5 border-b border-line px-3 max-sm:h-14">
      <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto py-2 [scrollbar-width:none]">
        <SortMenu fields={every} sorts={sorts} onChange={(next) => onChange({ sorts: next })}>
          {first ? (
            <button type="button" className={cn(btn, "h-7 gap-1.5 px-2.5 text-ink-2 shadow-none")}>
              <SortGlyph />
              Sorted by <span className="text-ink">{first.name}</span>
              {sorts.length > 1 && <span className="rounded-md bg-fill px-1 text-[12px]">+{sorts.length - 1}</span>}
            </button>
          ) : (
            <button type="button" className={dashed}>
              <SortGlyph />
              Sort
            </button>
          )}
        </SortMenu>
        <span aria-hidden className="h-4 w-px shrink-0 bg-line-strong" />
        {filters.map((filter, n) => (
          <FilterChip
            key={`${filter.field}-${n}`}
            field={every.find((f) => f.id === filter.field) ?? MADE}
            filter={filter}
            fresh={fresh === n}
            onSeen={() => setFresh(-1)}
            onChange={(next) => onChange({ filters: filters.map((other, i) => (i === n ? next : other)) })}
            onRemove={() => {
              onStay()
              onChange({ filters: filters.filter((_, i) => i !== n) })
            }}
          />
        ))}
        <Popover open={adding} onOpenChange={setAdding}>
          <PopoverTrigger aria-label={filters.length ? "Add a filter" : undefined} className={cn(dashed, filters.length > 0 && "w-[29px] px-0 max-sm:w-10")}>
            {filters.length ? (
              <PlusIcon size={14} />
            ) : (
              <>
                <FilterIcon size={14} />
                Filter
              </>
            )}
          </PopoverTrigger>
          <PopoverContent
            align="start"
            sideOffset={8}
            sticky="always"
            data-density="comfortable"
            className={cn(pop, "w-[250px] overflow-hidden")}
            aria-label="Filter by"
            onCloseAutoFocus={(event) => fresh >= 0 && event.preventDefault()}
          >
            <Pick
              label="Filter by..."
              options={every.map((f) => ({ id: f.id, name: f.name, show: <FieldName field={f} /> }))}
              value={NONE}
              onPick={([id]) => {
                const f = every.find((other) => other.id === id) ?? MADE
                setFresh(filters.length)
                onChange({ filters: [...filters, { field: id, test: testsOf(f)[0] }] })
                setAdding(false)
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      {changed && (
        <div className="flex shrink-0 animate-[crm-in_160ms_ease-out] items-center gap-1.5" data-crm-moves="">
          <button type="button" onClick={gone(onDiscard)} className={cn(ghost, "max-sm:hidden")}>
            Discard changes
          </button>
          {onSave && onSaveAs && <SaveButton onSave={gone(onSave)} onSaveAs={gone(() => onSaveAs(`${view.name} 2`))} onDiscard={gone(onDiscard)} />}
        </div>
      )}
    </div>
  )
}

function SaveButton({ onSave, onSaveAs, onDiscard }: { onSave: () => void; onSaveAs: () => void; onDiscard: () => void }) {
  return (
    <div className="flex">
      <button type="button" onClick={onSave} className={cn(main, "rounded-e-none pe-2")}>
        Save
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More ways to save" className={cn(main, "rounded-s-none border-s border-brand-ink/25 px-1.5")}>
          <ChevronDownIcon play="none" size={12} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
          <DropdownMenuItem onSelect={onSave}>Save for everyone</DropdownMenuItem>
          <DropdownMenuItem onSelect={onSaveAs}>Save as a new view</DropdownMenuItem>
          <DropdownMenuItem onSelect={onDiscard}>Discard changes</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function SortMenu({ fields, sorts, onChange, children }: { fields: CrmField[]; sorts: CrmSort[]; onChange: (sorts: CrmSort[]) => void; children: React.ReactElement }) {
  const [picking, setPicking] = React.useState(false)
  const picks = fields.filter((f) => !sorts.some((sort) => sort.field === f.id))
  return (
    <Popover onOpenChange={() => setPicking(false)}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} data-density="comfortable" className={cn(pop, "w-[320px] overflow-hidden")} aria-label="Sort">
        {!sorts.length || picking ? (
          <Pick
            label="Sort by..."
            options={picks.map((f) => ({ id: f.id, name: f.name, show: <FieldName field={f} /> }))}
            value={NONE}
            onPick={([id]) => {
              onChange([...sorts, { field: id }])
              setPicking(false)
            }}
          />
        ) : (
          <div className="p-2">
            <ol className="grid gap-1.5">
              {sorts.map((sort, n) => {
                const f = fields.find((other) => other.id === sort.field) ?? MADE
                return (
                  <li key={sort.field} className="flex items-center gap-1.5">
                    <span className="flex h-[30px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-line-strong px-2 [&_svg]:size-3.5 [&_svg]:text-ink-2">
                      {iconOf(f)}
                      <span className="truncate">{f.name}</span>
                    </span>
                    <button type="button" onClick={() => onChange(sorts.map((other, i) => (i === n ? { ...other, down: !other.down } : other)))} className={btn}>
                      {sort.down ? <ArrowDownIcon size={14} /> : <ArrowUpIcon size={14} />}
                      {sort.down ? "Descending" : "Ascending"}
                    </button>
                    <button type="button" aria-label={`Do not sort by ${f.name}`} onClick={() => onChange(sorts.filter((_, i) => i !== n))} className={tiny}>
                      <XIcon size={14} />
                    </button>
                  </li>
                )
              })}
            </ol>
            <button type="button" onClick={() => setPicking(true)} className={cn(ghost, "mt-1.5")}>
              <PlusIcon size={14} />
              Add sort
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

function FilterChip({ field: f, filter, fresh, onSeen, onChange, onRemove }: { field: CrmField; filter: CrmFilter; fresh: boolean; onSeen: () => void; onChange: (filter: CrmFilter) => void; onRemove: () => void }) {
  const [open, setOpen] = React.useState(false)
  const part = cn("inline-flex h-full items-center gap-1.5 px-2 focus-ring-inset hover:bg-hover aria-expanded:bg-hover", glow)
  const asks = filter.test !== "empty" && filter.test !== "filled"
  const has = isSet(filter.value)
  /* On a small screen a new filter can start past the edge, and its picker with it. */
  const chip = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (fresh) chip.current?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [fresh])
  return (
    <div ref={chip} role="group" aria-label={`Filter: ${f.name}`} className="flex h-7 shrink-0 items-center overflow-hidden rounded-lg border border-line-strong bg-field whitespace-nowrap max-sm:h-10">
      <span className="flex items-center gap-1.5 px-2 [&_svg]:size-3.5 [&_svg]:text-ink-2">
        {iconOf(f)}
        {f.name}
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger className={cn(part, "border-s border-line-strong")}>{TESTS[filter.test]}</DropdownMenuTrigger>
        <DropdownMenuContent data-density="comfortable" className={cn(menu, "min-w-[160px]")}>
          <DropdownMenuRadioGroup value={filter.test} onValueChange={(test) => onChange({ ...filter, test: test as CrmTest, value: isDays(test) === isDays(filter.test) ? filter.value : undefined })}>
            {testsOf(f).map((test) => (
              <DropdownMenuRadioItem key={test} value={test}>
                {TESTS[test]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {asks && (
        <Popover
          open={open || fresh}
          onOpenChange={(next) => {
            setOpen(next)
            if (!next) onSeen()
          }}
        >
          <PopoverTrigger className={cn(part, "max-w-[260px] gap-1 border-s border-line-strong", !has && "text-ink-2")}>
            {has ? isDays(filter.test) ? (DAYS.find(([days]) => days === filter.value)?.[1] ?? `${filter.value} days`) : <Value field={f} value={filter.value ?? null} most={3} /> : "Choose..."}
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={8} sticky="always" data-density="comfortable" className={cn(pop, "w-[264px] overflow-hidden")} aria-label={`${f.name} ${TESTS[filter.test]}`}>
            {isDays(filter.test) ? (
              <Pick
                label="How long..."
                options={DAYS.map(([days, name]) => ({ id: `${days}`, name }))}
                value={[`${filter.value ?? ""}`]}
                onPick={([days]) => {
                  onChange({ ...filter, value: Number(days) })
                  setOpen(false)
                  onSeen()
                }}
              />
            ) : (
              <ValueForm
                field={f}
                value={filter.value ?? null}
                many={filter.test === "is" || filter.test === "not"}
                button="Apply"
                onValue={(value) => onChange({ ...filter, value })}
                onDone={() => {
                  setOpen(false)
                  onSeen()
                }}
              />
            )}
          </PopoverContent>
        </Popover>
      )}
      <button type="button" aria-label={`Remove the filter on ${f.name}`} onClick={onRemove} className={cn(part, "border-s border-line-strong px-1.5 text-ink-2 hover:text-ink max-sm:px-3")}>
        <XIcon size={14} />
      </button>
    </div>
  )
}

/** What can be done with the rows that are selected. */
function SelectionBar({ object, ids, onClear, onExport }: { object: CrmObject; ids: string[]; onClear: () => void; onExport: () => void }) {
  const { fields, of, team } = useBook()
  const { can, update, remove, compose } = useDesk()
  const [picked, setPicked] = React.useState<CrmField | null>(null)
  const [open, setOpen] = React.useState(false)
  const to = [...new Set(ids.flatMap((id) => (object === "people" ? [of.get(id)?.record.values.email] : object === "companies" ? [team.get(id)?.[0]?.values.email] : [])).filter((email) => typeof email === "string"))]
  return (
    <div role="toolbar" aria-label="Selected rows" data-crm-moves="" className="absolute inset-x-0 bottom-12 z-30 mx-auto flex w-fit animate-[crm-bar_200ms_cubic-bezier(0.22,1,0.36,1)] items-center gap-1 rounded-[13px] border border-line-strong bg-surface p-1.5 shadow-(--elev-pop)">
      <span role="status" className="px-2 text-ink">
        {ids.length} selected
      </span>
      {can.update && (
        <Popover
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            setPicked(null)
          }}
        >
          <PopoverTrigger className={btn}>
            <PencilIcon size={14} className="text-ink-2" />
            Change a value
          </PopoverTrigger>
          <PopoverContent side="top" sideOffset={10} data-density="comfortable" className={cn(pop, "w-[264px] overflow-hidden")} aria-label={picked ? picked.name : "Change a value"}>
            {picked ? (
              <ValueForm
                key={picked.id}
                field={picked}
                value={null}
                button={`Set for ${ids.length}`}
                onValue={(value) => update(object, ids, { values: { [picked.id]: value } })}
                onDone={() => {
                  setOpen(false)
                  setPicked(null)
                }}
              />
            ) : (
              <Pick
                label="Which value..."
                options={fields[object].filter((f) => !f.readOnly).map((f) => ({ id: f.id, name: f.name, show: <FieldName field={f} /> }))}
                value={NONE}
                onPick={([id]) => setPicked(fields[object].find((f) => f.id === id) ?? null)}
              />
            )}
          </PopoverContent>
        </Popover>
      )}
      {can.mail && to.length > 0 && (
        <button type="button" onClick={() => compose({ record: ids[0], to: to as string[] })} className={btn}>
          <MailIcon size={14} className="text-ink-2" />
          Compose email
        </button>
      )}
      <button type="button" onClick={onExport} className={btn}>
        <DownloadIcon size={14} className="text-ink-2" />
        Export
      </button>
      {can.remove && (
        <button type="button" onClick={() => remove(object, ids)} className={cn(btn, "text-danger-ink")}>
          <TrashIcon size={14} />
          Delete
        </button>
      )}
      <Tip label="Clear the selection" keys="Esc">
        <button type="button" aria-label="Clear the selection" onClick={onClear} className={tiny}>
          <XIcon size={14} />
        </button>
      </Tip>
    </div>
  )
}

/* ------------------------------------------------------------- the table -- */

type Column = { field: CrmField; name: string; width: number; format?: CrmFormat; sum?: CrmSum }
/** What an editor hands back, and where to go after it. Without a value nothing changes. */
type Done = (value?: CrmValue, move?: "down" | "next" | "before") => void

const LAST = 48

function Grid({
  object,
  rows,
  columns,
  view,
  kept,
  narrow,
  menuOpen,
  selected,
  onSelected,
  onChange,
}: {
  object: CrmObject
  rows: CrmRecord[]
  /** Without the name, which is always the first. */
  columns: Column[]
  view: CrmView
  kept: Map<string, Kept>
  narrow: boolean
  menuOpen: boolean
  selected: string[]
  onSelected: (ids: string[]) => void
  onChange: (next: Partial<CrmView>) => void
}) {
  const book = useBook()
  const { can, open, update, start, say: tell } = useDesk()
  const box = React.useRef<HTMLDivElement>(null)
  const before = kept.get(view.id)
  const [active, setActive] = React.useState<Spot | null>(before?.active ?? null)
  const [edit, setEdit] = React.useState<{ seed?: string } | null>(null)
  const [drag, setDrag] = React.useState<{ col: number; to: number } | null>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  /* The row a selection with Shift starts from. */
  const anchor = React.useRef<string | null>(null)
  const wants = React.useRef(!!before)

  const every = React.useMemo<Column[]>(() => [{ field: NAME, name: NAMES[object], width: narrow ? Math.min(view.width ?? 210, 210) : (view.width ?? 250) }, ...columns], [columns, object, narrow, view.width])
  const track = every.map((column) => `${column.width}px`).join(" ") + ` minmax(${LAST}px,1fr)`
  const chosen = React.useMemo(() => new Set(selected), [selected])
  const spot = active && (active.row === HEAD || rows.some((row) => row.id === active.row)) ? { row: active.row, col: Math.min(active.col, every.length - 1) } : null
  const rest = spot ?? { row: rows[0]?.id ?? HEAD, col: 0 }

  /* Back from a record: the same rows, and the focus on the one it was. */
  React.useLayoutEffect(() => {
    if (before && box.current) {
      box.current.scrollTop = before.top
      box.current.scrollLeft = before.start
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  React.useLayoutEffect(() => {
    if (!wants.current || edit || !spot) return
    wants.current = false
    const cell = cellAt(box.current, spot)
    cell?.focus({ preventScroll: true })
    cell?.scrollIntoView({ block: "nearest", inline: "nearest" })
  })

  function focus(next: Spot) {
    wants.current = true
    setActive(next)
    setEdit(null)
  }
  function move(down: number, over: number, from = rest) {
    const at = from.row === HEAD ? -1 : rows.findIndex((row) => row.id === from.row)
    const to = Math.max(-1, Math.min(rows.length - 1, at + down))
    focus({ row: to < 0 ? HEAD : rows[to].id, col: Math.max(0, Math.min(every.length - 1, from.col + over)) })
  }
  function leave(id: string, tab?: CrmTab) {
    kept.set(view.id, { active: { row: id, col: 0 }, top: box.current?.scrollTop ?? 0, start: box.current?.scrollLeft ?? 0 })
    open(object, id, tab)
  }
  function put(id: string, f: CrmField, value: CrmValue) {
    if (f.id === "name") {
      const name = String(value ?? "").trim()
      if (name) update(object, [id], { name })
    } else update(object, [id], { values: { [f.id]: value } })
  }
  const done = useLatest((id: string, col: number, value?: CrmValue, go?: "down" | "next" | "before") => {
    if (value !== undefined) put(id, every[col].field, value)
    if (go) move(go === "down" ? 1 : 0, go === "next" ? 1 : go === "before" ? -1 : 0, { row: id, col })
    else focus({ row: id, col })
  })
  const editable = (f: CrmField) => can.update && !f.readOnly

  function pick(id: string, more: boolean) {
    if (more && anchor.current) {
      const a = rows.findIndex((row) => row.id === anchor.current)
      const b = rows.findIndex((row) => row.id === id)
      const between = rows.slice(Math.min(a, b), Math.max(a, b) + 1).map((row) => row.id)
      return onSelected([...new Set([...selected, ...between])])
    }
    anchor.current = id
    onSelected(chosen.has(id) ? selected.filter((other) => other !== id) : [...selected, id])
  }

  function onClick(event: React.MouseEvent) {
    const at = event.target as HTMLElement
    if (!box.current?.contains(at)) return
    const cell = at.closest<HTMLElement>("[role=gridcell]")
    const id = cell?.parentElement?.dataset.row
    if (!cell || !id) return
    if (at.closest("[data-check]")) return pick(id, event.shiftKey)
    if (at.closest("[data-open]")) return leave(id)
    if (at.closest("[data-talk]")) return leave(id, "comments")
    if (at.closest("a, input")) return
    const col = Number(cell.dataset.col)
    const again = spot?.row === id && spot.col === col
    if (again && !edit && editable(every[col].field)) return setEdit({})
    if (!again || !edit) focus({ row: id, col })
  }

  function onKeyDown(event: React.KeyboardEvent) {
    /* Keys in a menu or picker opened from here come by too. They are not for the table. */
    if (!box.current?.contains(event.target as Node) || edit || (event.target as HTMLElement).tagName === "INPUT") return
    const { key, shiftKey, altKey } = event
    const command = event.metaKey || event.ctrlKey
    const f = every[rest.col].field
    const id = rest.row
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[key]
    const stop = () => {
      event.preventDefault()
      event.stopPropagation()
    }
    if (id === HEAD) {
      if (step && step[1] && altKey) {
        stop()
        const to = rest.col + step[1]
        if (rest.col < 1 || to < 1 || to >= every.length) return
        shift(rest.col, to)
        return focus({ row: HEAD, col: to })
      }
      if (step && step[1] && shiftKey) {
        stop()
        return widen(rest.col, every[rest.col].width + step[1] * 16)
      }
      /* Enter and Space are the button's own: they open its menu. */
      if (!step || (key === "ArrowDown" && altKey)) return
      stop()
      return move(step[0], step[1])
    }
    if (step) {
      stop()
      const [down, over] = step
      if (command) return move(down * rows.length || 0, over * every.length || 0)
      if (shiftKey && down) {
        const at = rows.findIndex((row) => row.id === id)
        const next = rows[at + down]
        if (!next) return
        onSelected([...new Set([...selected, id, next.id])])
      }
      return move(down, over)
    }
    if (key === "Home" || key === "End") {
      stop()
      return focus({ row: id, col: key === "Home" ? 0 : every.length - 1 })
    }
    if (key === "PageDown" || key === "PageUp") {
      stop()
      return move(key === "PageDown" ? 12 : -Math.min(12, Math.max(0, rows.findIndex((row) => row.id === id))), 0)
    }
    if (key === " " && !command) {
      stop()
      return pick(id, shiftKey)
    }
    if (key === "a" && command) {
      stop()
      return onSelected(rows.map((row) => row.id))
    }
    if (key === "Escape" && selected.length) {
      stop()
      return onSelected(NONE)
    }
    if (key === "Enter" && !command) {
      stop()
      if (!rest.col) return leave(id)
      return editable(f) ? setEdit({}) : tell(`${f.name} is filled in for you and cannot be changed.`)
    }
    if (command || altKey || !editable(f)) return
    if (key === "F2") {
      stop()
      return setEdit({})
    }
    if ((key === "Backspace" || key === "Delete") && rest.col) {
      stop()
      return put(id, f, null)
    }
    if (key.length === 1 && rest.col) {
      stop()
      setEdit({ seed: key })
    }
  }
  function onCopy(event: React.ClipboardEvent) {
    if (!spot || spot.row === HEAD || edit || !box.current?.contains(event.target as Node)) return
    const record = rows.find((row) => row.id === spot.row)
    if (!record) return
    event.preventDefault()
    const f = every[spot.col].field
    event.clipboardData.setData("text/plain", say(read(record, f, book), f, book, "full"))
    tell("Copied.")
  }
  function onPaste(event: React.ClipboardEvent) {
    if (!spot || spot.row === HEAD || edit || !box.current?.contains(event.target as Node)) return
    const f = every[spot.col].field
    if (!editable(f)) return
    event.preventDefault()
    const value = parse(event.clipboardData.getData("text/plain"), f, book)
    if (value === undefined) return tell(`That does not fit in ${f.name}.`)
    put(spot.row, f, value)
  }

  /** Columns count from 1 here, because the name keeps its place. */
  function shift(from: number, to: number) {
    onChange({ columns: moved(view.columns, from - 1, to - 1) })
    tell(`${every[from].name} is column ${to + 1} now.`)
  }
  function widen(col: number, width: number) {
    const next = Math.round(Math.max(90, Math.min(640, width)))
    if (!col) return onChange({ width: next })
    onChange({ columns: view.columns.map((column, n) => (n === col - 1 ? { ...column, width: next } : column)) })
  }

  /* A drag sets the columns on each row by hand, so no row is drawn again until it ends. On the
     table they would style every cell again for each move. */
  function onResize(event: React.PointerEvent, col: number) {
    if (event.button) return
    event.preventDefault()
    event.stopPropagation()
    const handle = event.currentTarget as HTMLElement
    const from = event.clientX
    const area = box.current as HTMLDivElement
    let width = every[col].width
    let now = track
    const show = (cols: string) => area.querySelectorAll<HTMLElement>("[role=row]").forEach((row) => (row.style.gridTemplateColumns = cols))
    /* Rows that scroll in meanwhile. If the column itself goes, nothing tells that the pointer let go. */
    const added = new MutationObserver(() => {
      if (handle.isConnected) return show(now)
      added.disconnect()
      show("")
    })
    added.observe(area, { childList: true, subtree: true })
    handle.setPointerCapture(event.pointerId)
    const go = (next: PointerEvent) => {
      width = Math.max(90, Math.min(640, every[col].width + next.clientX - from))
      now = every.map((column, n) => `${n === col ? width : column.width}px`).join(" ") + ` minmax(${LAST}px,1fr)`
      show(now)
    }
    const end = () => {
      added.disconnect()
      area.style.setProperty("--cols", now)
      show("")
      handle.removeEventListener("pointermove", go)
      if (width !== every[col].width) widen(col, width)
    }
    handle.addEventListener("pointermove", go)
    handle.addEventListener("lostpointercapture", end, { once: true })
  }

  /* A header follows the pointer, and a line shows where it lands. */
  const slide = React.useRef(0)
  React.useEffect(() => () => cancelAnimationFrame(slide.current), [])
  function onGrab(event: React.PointerEvent, col: number) {
    if (event.button || event.pointerType === "touch" || !col) return
    const handle = event.currentTarget as HTMLElement
    const area = box.current as HTMLDivElement
    const from = event.clientX
    const began = area.scrollLeft
    let x = from
    let held = false
    let to = col
    const place = () => {
      const edge = area.getBoundingClientRect()
      const inside = x - edge.left + area.scrollLeft
      let sum = every[0].width
      to = every.length - 1
      for (let n = 1; n < every.length; n += 1) {
        if (inside < sum + every[n].width / 2) {
          to = n
          break
        }
        sum += every[n].width
        if (n === every.length - 1) to = every.length
      }
      if (ghost.current) ghost.current.style.translate = `${x - from + area.scrollLeft - began}px ${area.scrollTop}px`
      setDrag((old) => (old?.to === to && old.col === col ? old : { col, to }))
    }
    const run = () => {
      const edge = area.getBoundingClientRect()
      const by = x > edge.right - 60 ? 12 : x < edge.left + every[0].width + 40 ? -12 : 0
      if (by) area.scrollLeft += by
      place()
      slide.current = requestAnimationFrame(run)
    }
    const go = (next: PointerEvent) => {
      x = next.clientX
      if (!held) {
        if (Math.abs(x - from) < 5) return
        held = true
        handle.setPointerCapture(event.pointerId)
        slide.current = requestAnimationFrame(run)
      }
      place()
    }
    const stop = (keep: boolean) => {
      window.removeEventListener("pointermove", go)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
      window.removeEventListener("keydown", key, true)
      cancelAnimationFrame(slide.current)
      if (!held) return
      setDrag(null)
      /* The click that ends a drag must not open the menu. */
      handle.addEventListener("click", (click) => click.stopPropagation(), { once: true, capture: true })
      const land = to > col ? to - 1 : to
      if (keep && land !== col) shift(col, land)
    }
    const up = () => stop(true)
    const cancel = () => stop(false)
    const key = (press: KeyboardEvent) => {
      if (press.key !== "Escape") return
      press.preventDefault()
      press.stopPropagation()
      stop(false)
    }
    window.addEventListener("pointermove", go)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", key, true)
  }

  const offset = (col: number) => every.slice(0, col).reduce((sum, column) => sum + column.width, 0)
  const missing = book.fields[object].filter((f) => !view.columns.some((column) => column.field === f.id))
  const picked = rows.length > 0 && rows.every((row) => chosen.has(row.id))
  const head = "relative flex h-[39px] min-w-0 items-center border-e border-b border-line bg-page"

  return (
    <div
      ref={box}
      role="grid"
      aria-label={view.name}
      aria-rowcount={rows.length + 2}
      aria-colcount={every.length}
      aria-multiselectable
      onClick={onClick}
      onDoubleClick={(event) => {
        const cell = (event.target as HTMLElement).closest<HTMLElement>("[role=gridcell]")
        if (cell && spot && !edit && editable(every[spot.col].field) && !(event.target as HTMLElement).closest("[data-check], [data-open]")) setEdit({})
      }}
      onKeyDown={onKeyDown}
      onCopy={onCopy}
      onPaste={onPaste}
      onScroll={(event) => event.currentTarget.toggleAttribute("data-scrolled", event.currentTarget.scrollLeft > 0)}
      style={{ "--cols": track, scrollPaddingInlineStart: every[0].width } as React.CSSProperties}
      className="group/grid min-h-0 flex-1 scroll-pt-[39px] scroll-pb-9 overflow-auto overscroll-contain [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin]"
    >
      <div className="relative w-max min-w-full">
        <div role="row" aria-rowindex={1} data-row={HEAD} className="sticky top-0 z-20 grid grid-cols-(--cols)">
          {every.map((column, col) => (
            <div
              key={column.field.id}
              role="columnheader"
              aria-colindex={col + 1}
              aria-sort={view.sorts[0]?.field === column.field.id ? (view.sorts[0].down ? "descending" : "ascending") : undefined}
              data-col={col}
              className={cn(head, !col && cn("sticky start-0 z-10 ps-6", shade))}
            >
              {!col && (
                <Checkbox
                  aria-label="Select all"
                  tabIndex={-1}
                  checked={picked ? true : selected.length ? "indeterminate" : false}
                  onCheckedChange={() => onSelected(picked ? NONE : rows.map((row) => row.id))}
                />
              )}
              <HeadMenu
                column={column}
                col={col}
                last={every.length - 1}
                view={view}
                startOpen={menuOpen && col === 2}
                focusable={rest.row === HEAD && rest.col === col}
                dim={drag?.col === col}
                onGrab={(event) => onGrab(event, col)}
                onFocus={() => (spot?.row === HEAD && spot.col === col ? undefined : setActive({ row: HEAD, col }))}
                onMove={(to) => shift(col, to)}
                onChange={onChange}
              />
              {!col && can.create && (
                <Tip label={`New ${WORDS[object][0]}`}>
                  <button type="button" tabIndex={-1} aria-label={`New ${WORDS[object][0]}`} onClick={() => start({ object })} className={cn(tiny, "me-2.5 size-6")}>
                    <PlusIcon size={14} />
                  </button>
                </Tip>
              )}
              <div
                role="separator"
                aria-hidden
                onPointerDown={(event) => onResize(event, col)}
                onDoubleClick={() => widen(col, column.field.width ?? 250)}
                className="absolute inset-y-0 -end-1 z-10 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:start-[3px] after:w-0.5 after:bg-brand after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-100 active:after:opacity-100"
              />
            </div>
          ))}
          <div role="columnheader" aria-label="Add a column" className={cn(head, "border-e-0 ps-3")}>
            {missing.length > 0 && (
              <Popover>
                <PopoverTrigger aria-label="Add a column" className={cn(tiny, "size-6")}>
                  <PlusIcon size={14} />
                </PopoverTrigger>
                <PopoverContent align="end" sideOffset={8} data-density="comfortable" className={cn(pop, "w-[250px] overflow-hidden")} aria-label="Add a column">
                  <Pick
                    label="Find a field..."
                    options={missing.map((f) => ({ id: f.id, name: f.name, show: <FieldName field={f} /> }))}
                    value={NONE}
                    onPick={([id]) => onChange({ columns: [...view.columns, { field: id }] })}
                  />
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>

        <Rows object={object} rows={rows} columns={every} spot={spot} rest={rest} edit={edit} chosen={chosen} top={before?.top ?? 0} onDone={done} />

        <div role="row" aria-rowindex={rows.length + 2} className="sticky bottom-0 z-20 grid h-9 grid-cols-(--cols)">
          {every.map((column, col) => (
            <div key={column.field.id} role="gridcell" className={cn("min-w-0 border-e border-b border-line bg-page", !col && cn("sticky start-0 z-10", shade))}>
              <SumMenu
                column={column}
                sum={col ? column.sum : "count"}
                values={rows}
                onSum={col ? (sum) => onChange({ columns: view.columns.map((other, i) => (i === col - 1 ? { ...other, sum } : other)) }) : undefined}
              />
            </div>
          ))}
          <div className="border-b border-line bg-page" />
        </div>

        {drag && (
          <>
            <div aria-hidden style={{ insetInlineStart: offset(drag.to) - 1 }} className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-brand" />
            <div
              ref={ghost}
              aria-hidden
              style={{ insetInlineStart: offset(drag.col), width: every[drag.col].width }}
              className="pointer-events-none absolute top-0 z-30 flex h-[39px] items-center gap-2 border-x border-line-strong bg-surface/90 px-3 shadow-(--elev-pop) [&_svg]:size-3.5"
            >
              {iconOf(every[drag.col].field)}
              <span className="truncate">{every[drag.col].name}</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/* The soft edge beside the first column once the others run under it. */
const shade =
  "after:pointer-events-none after:absolute after:inset-y-0 after:-end-[13px] after:w-3 after:bg-linear-to-r after:from-black/6 after:to-transparent after:opacity-0 after:transition-opacity after:duration-150 group-data-[scrolled]/grid:after:opacity-100 rtl:after:bg-linear-to-l dark:after:from-black/40"

/** A header is a button: it opens the menu of its column, and it can be dragged. */
function HeadMenu({
  column,
  col,
  last,
  view,
  startOpen,
  focusable,
  dim,
  onGrab,
  onFocus,
  onMove,
  onChange,
}: {
  column: Column
  col: number
  last: number
  view: CrmView
  startOpen: boolean
  focusable: boolean
  dim: boolean
  onGrab: (event: React.PointerEvent) => void
  onFocus: () => void
  onMove: (to: number) => void
  onChange: (next: Partial<CrmView>) => void
}) {
  const [open, setOpen] = React.useState(startOpen)
  const [naming, setNaming] = React.useState(false)
  /* The focus goes back to the header once it has its name. */
  const back = React.useRef(false)
  const f = column.field
  const patch = (next: Partial<CrmColumn>) => onChange({ columns: view.columns.map((other, n) => (n === col - 1 ? { ...other, ...next } : other)) })
  const formats: [CrmFormat, string][] = f.type === "date" ? [["day", "Dec 3, 2026"], ["ago", "3 weeks ago"]] : f.type === "money" ? [["full", "$48,500"], ["short", "$48.5K"]] : NONE

  if (naming)
    return (
      <input
        autoFocus
        aria-label="Name of the column"
        defaultValue={column.name}
        onBlur={(event) => {
          patch({ name: event.currentTarget.value.trim() || undefined })
          setNaming(false)
        }}
        onKeyDown={(event) => {
          event.stopPropagation()
          if (event.key === "Escape") event.currentTarget.value = column.name
          if (event.key !== "Enter" && event.key !== "Escape") return
          event.preventDefault()
          back.current = true
          event.currentTarget.blur()
        }}
        className={cn(field, "mx-1 h-[29px]")}
      />
    )
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        ref={(node) => {
          if (!node || !back.current) return
          back.current = false
          node.focus()
        }}
        tabIndex={focusable ? 0 : -1}
        onFocus={onFocus}
        /* A press may be the start of a drag, so the menu waits for the click. */
        onPointerDown={(event) => {
          event.preventDefault()
          onGrab(event)
        }}
        onClick={() => setOpen(!open)}
        className={cn(
          "flex h-full min-w-0 flex-1 items-center gap-2 text-start focus-ring-inset aria-expanded:bg-(--point) [&>svg]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-ink-2",
          col ? "px-3 hover:bg-(--point)" : "ps-3 pe-2",
          glow,
          dim && "opacity-40"
        )}
      >
        {col > 0 && iconOf(f)}
        <span className="min-w-0 flex-1 truncate">{column.name}</span>
        {f.readOnly && <LockGlyph />}
        {f.source && <SourceGlyph source={f.source} />}
      </DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={4} data-density="comfortable" className={cn(menu, "w-[224px]")} onCloseAutoFocus={(event) => naming && event.preventDefault()}>
        <DropdownMenuItem onSelect={() => onChange({ sorts: [{ field: f.id }] })}>
          <ArrowUpIcon />
          Sort ascending
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onChange({ sorts: [{ field: f.id, down: true }] })}>
          <ArrowDownIcon />
          Sort descending
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onChange({ filters: [...view.filters, { field: f.id, test: testsOf(f)[0] }] })}>
          <FilterIcon />
          Filter by this
        </DropdownMenuItem>
        {col > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled={col < 2} onSelect={() => onMove(col - 1)}>
              <ArrowLeftIcon />
              Move left
            </DropdownMenuItem>
            <DropdownMenuItem disabled={col === last} onSelect={() => onMove(col + 1)}>
              <ArrowRightIcon />
              Move right
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {formats.length > 0 && (
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <TypeIcon />
                  Format
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent data-density="comfortable" className={cn(menu, "min-w-[160px]")}>
                  <DropdownMenuRadioGroup value={column.format ?? f.format ?? formats[0][0]} onValueChange={(format) => patch({ format: format as CrmFormat })}>
                    {formats.map(([id, name]) => (
                      <DropdownMenuRadioItem key={id} value={id}>
                        {name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            )}
            <DropdownMenuItem onSelect={() => setNaming(true)}>
              <PencilIcon />
              Edit column label
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onChange({ columns: view.columns.filter((_, n) => n !== col - 1) })}>
              <EyeOffIcon />
              Hide from view
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A list this short is in the page whole, so the browser can find any word in it. */
const FEW = 60
/** How many rows are ready above and below the ones that show. */
const SPARE = 10
/** The height of this many rows. Each is `h-9`. */
const tall = (count: number) => `calc(var(--spacing) * ${count * 9})`

/**
 * The rows of a long table: the ones that show and a few around them. The space of the others stays empty.
 * How far the table is scrolled is kept here, so a scroll draws the rows and not the header and the sums.
 */
function Rows({
  object,
  rows,
  columns,
  spot,
  rest,
  edit,
  chosen,
  top,
  onDone,
}: {
  object: CrmObject
  rows: CrmRecord[]
  columns: Column[]
  spot: Spot | null
  rest: Spot
  edit: { seed?: string } | null
  chosen: Set<string>
  /** How far the table is scrolled when it opens. */
  top: number
  onDone: React.ComponentProps<typeof Row>["onDone"]
}) {
  const end = React.useRef<HTMLDivElement>(null)
  const [near, setNear] = React.useState({ from: Math.floor(top / 36) - SPARE, count: 50 })
  /* A press on a checkbox puts the focus in a row that is not the active one. */
  const [held, setHeld] = React.useState<string>()
  /* The browser's own find only sees the rows that are in the page. */
  const [finding, setFinding] = React.useState(false)
  useFindInPage(
    () => rows.length > FEW && flushSync(() => setFinding(true)),
    () => setFinding(false)
  )

  React.useLayoutEffect(() => {
    const area = end.current!.closest<HTMLElement>("[role=grid]")!
    const look = () => {
      const row = area.querySelector(`[role=row][data-row]:not([data-row="${HEAD}"])`)
      /* A larger font in the browser makes the rows taller than 36. */
      const height = (row && parseFloat(getComputedStyle(row).height)) || 36
      /* In steps of five, so most of a scroll draws nothing. */
      const from = Math.floor(area.scrollTop / height / 5) * 5 - SPARE
      const count = Math.ceil(area.clientHeight / height / 5) * 5 + 5 + SPARE * 2
      setNear((old) => (old.from === from && old.count === count ? old : { from, count }))
      setHeld(area.contains(document.activeElement) ? document.activeElement?.closest<HTMLElement>("[data-row]")?.dataset.row : undefined)
    }
    /* Drawn at once, or a jump to the last row shows an empty table for a moment. */
    const onScroll = () => flushSync(look)
    const watch = new ResizeObserver(look)
    watch.observe(area)
    watch.observe(end.current!)
    area.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      watch.disconnect()
      area.removeEventListener("scroll", onScroll)
    }
  }, [])

  const all = rows.length <= FEW || finding
  const from = all ? 0 : Math.max(0, Math.min(near.from, rows.length - near.count))
  const to = all ? rows.length : Math.min(rows.length, Math.max(0, near.from) + near.count)
  /* The row that Tab goes to and the one with the focus stay, wherever the table is scrolled. */
  const drawn = rows.flatMap((record, n) => ((n >= from && n < to) || record.id === rest.row || record.id === held ? [n] : []))

  return (
    <>
      {drawn.map((n, i) => {
        const record = rows[n]
        return (
          <Row
            key={record.id}
            object={object}
            record={record}
            index={n + 2}
            gap={n - (i ? drawn[i - 1] + 1 : 0)}
            columns={columns}
            active={spot?.row === record.id ? spot.col : -1}
            rest={rest.row === record.id ? rest.col : -1}
            edit={spot?.row === record.id ? edit : null}
            selected={chosen.has(record.id)}
            onDone={onDone}
          />
        )
      })}
      <div ref={end} aria-hidden style={{ height: tall(rows.length - 1 - (drawn.at(-1) ?? -1)) }} />
    </>
  )
}

/** One record. It is drawn again only when something about it changes. */
const Row = React.memo(function Row({
  object,
  record,
  index,
  gap,
  columns,
  active,
  rest,
  edit,
  selected,
  onDone,
}: {
  object: CrmObject
  record: CrmRecord
  index: number
  /** How many rows before it are not drawn. */
  gap: number
  columns: Column[]
  active: number
  /** The cell that Tab goes to. */
  rest: number
  edit: { seed?: string } | null
  selected: boolean
  onDone: (id: string, col: number, value?: CrmValue, move?: "down" | "next" | "before") => void
}) {
  return (
    <div
      role="row"
      aria-rowindex={index}
      aria-selected={selected}
      data-row={record.id}
      style={gap ? { marginTop: tall(gap) } : undefined}
      className={cn(
        "grid h-9 grid-cols-(--cols) [--cell:var(--page)] [--cell-tint:var(--tint)]",
        selected ? "[--cell:var(--picked)] [--cell-tint:var(--picked)]" : "hover:[--cell-tint:var(--point-tint)] hover:[--cell:var(--point)]"
      )}
    >
      {columns.map((column, col) => {
        const f = column.field
        const on = active === col
        return (
          <div
            key={f.id}
            role="gridcell"
            aria-colindex={col + 1}
            data-col={col}
            tabIndex={rest === col ? 0 : -1}
            className={cn(
              "relative flex min-w-0 cursor-default items-center border-e border-b border-line bg-(--cell) select-none",
              /* Tab lands here before a cell is active, and an active cell draws its own frame. */
              on ? "outline-none" : "focus-ring-inset",
              col ? (f.type === "tags" ? "ps-2" : "px-3") : cn("sticky start-0 z-10 ps-6 pe-2.5", shade),
              on && !edit && "before:pointer-events-none before:absolute before:-inset-px before:z-10 before:rounded-[3px] before:border-2 before:border-brand"
            )}
          >
            {col ? (
              <Cell record={record} column={column} />
            ) : (
              <>
                <span data-check="" className="flex shrink-0 items-center self-stretch pe-3">
                  <Checkbox tabIndex={-1} aria-label={`Select ${record.name}`} checked={selected} className="after:-inset-1" />
                </span>
                <Mark object={object} record={record} />
                <span className="ms-1.5 flex min-w-0 flex-1 overflow-hidden">
                  <button type="button" tabIndex={-1} data-open="" className="cursor-pointer truncate underline decoration-edge/45 decoration-1 underline-offset-4 hover:decoration-ink-3">
                    {record.name}
                  </button>
                </span>
                <Talk id={record.id} />
              </>
            )}
            {on && edit && <CellEditor record={record} field={f} seed={edit.seed} onDone={(value, move) => onDone(record.id, col, value, move)} />}
          </div>
        )
      })}
      <div role="gridcell" className="border-b border-line bg-(--cell)" />
    </div>
  )
})

/** How many comments a row has. */
function Talk({ id }: { id: string }) {
  const count = useBook().talk.get(id)
  if (!count) return null
  return (
    <button type="button" tabIndex={-1} data-talk="" aria-label={`${count} comments`} className="ms-1 flex shrink-0 items-center gap-1 text-ink-2 hover:text-ink">
      <MessageIcon play="none" size={14} />
      {count}
    </button>
  )
}

function Cell({ record, column }: { record: CrmRecord; column: Column }) {
  const book = useBook()
  const f = column.field
  const value = read(record, f, book)
  const tinted = f.source === "mail" || (f.source === "lookup" && isSet(value) && !record.byHand?.includes(f.id))
  const right = f.type === "number" || f.type === "money"
  return (
    <>
      {tinted && <span aria-hidden className="absolute inset-0 bg-(--cell-tint)" />}
      <span className={cn("relative flex min-w-0 flex-1 items-center overflow-hidden", right && "justify-end tabular-nums")}>
        <Value field={f} value={value} format={column.format} inTable />
      </span>
    </>
  )
}

/** The cell with an editor in it: a field in its place, or a list under it. */
function CellEditor({ record, field: f, seed, onDone }: { record: CrmRecord; field: CrmField; seed?: string; onDone: Done }) {
  const book = useBook()
  return <Editor field={f} value={read(record, f, book)} seed={seed} onDone={onDone} className="absolute -inset-px z-20" />
}

function SumMenu({ column, sum, values, onSum }: { column: Column; sum?: CrmSum; values: CrmRecord[]; onSum?: (sum?: CrmSum) => void }) {
  const book = useBook()
  const f = column.field
  const picks = SUM_NAMES.filter(([id]) => ["count", "filled", "empty", "percent"].includes(id) || f.type === "number" || f.type === "money" || (f.type === "date" && (id === "min" || id === "max")))
  const shown = sum && (
    <span className="truncate text-ink-2">
      <span className="text-ink tabular-nums">{total(sum, values, f, book)}</span> {SUMS[sum]}
    </span>
  )
  const box = "flex size-full items-center justify-end px-3.5 text-ink-2"
  if (!onSum) return <div className={box}>{shown}</div>
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={sum ? undefined : `Add a calculation for ${column.name}`} className={cn(box, "gap-1 focus-ring-inset hover:bg-(--point) hover:text-ink aria-expanded:bg-(--point)", glow)}>
        {shown ?? (
          <>
            <PlusIcon play="none" size={12} />
            <span className="truncate">Count or sum</span>
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="top" data-density="comfortable" className={menu}>
        <DropdownMenuRadioGroup value={sum ?? "none"} onValueChange={(next) => onSum(next === "none" ? undefined : (next as CrmSum))}>
          <DropdownMenuRadioItem value="none">None</DropdownMenuRadioItem>
          {picks.map(([id, name]) => (
            <DropdownMenuRadioItem key={id} value={id}>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The same rows on a phone: the name, and the two things that say most about it. */
function Cards({ object, rows, columns }: { object: CrmObject; rows: CrmRecord[]; columns: Column[] }) {
  const book = useBook()
  const { open } = useDesk()
  const strength = book.fields[object].find((f) => f.id === "strength")
  const under = columns.find((column) => column.field.type === "tags") ?? columns.find((column) => ["company", "link", "email"].includes(column.field.type))
  const side = columns.find((column) => column.field.format === "ago") ?? columns.find((column) => column.field.type === "money")
  return (
    <ul aria-label={WORDS[object][1]} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6">
      {rows.map((record) => {
        const level = strength?.options?.find((one) => one.id === read(record, strength, book))
        return (
          <li key={record.id}>
            <button type="button" onClick={() => open(object, record.id)} className={cn("flex min-h-[68px] w-full items-center gap-3 border-b border-line px-4 py-2.5 text-start focus-ring-inset active:bg-(--point)", glow)}>
              <Mark object={object} record={record} size={32} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{record.name}</span>
                  {side && <span className="shrink-0 text-[13px] text-ink-2">{say(read(record, side.field, book), side.field, book, side.format)}</span>}
                </span>
                <span className="mt-1 flex h-[22px] items-center gap-2 overflow-hidden">
                  {level && <i style={{ background: level.color }} aria-hidden className="size-2 shrink-0 rounded-[3px]" />}
                  {under && <Value field={under.field} value={read(record, under.field, book)} still />}
                </span>
              </span>
              <ChevronRightIcon play="none" size={14} className="shrink-0 text-ink-3 rtl:-scale-x-100" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/* ----------------------------------------------- values and their editors -- */

/** A value as it shows: a tag, a dot with words, a face, a link or plain text. */
function Value({ field: f, value, format, most, inTable = false, still = false }: { field: CrmField; value: CrmValue; format?: CrmFormat; most?: number; inTable?: boolean; still?: boolean }) {
  const book = useBook()
  if (!isSet(value)) {
    if (!inTable) return <span className="truncate text-ink-3">{f.source === "mail" ? "No contact" : still ? "" : f.readOnly ? "None" : `Set ${f.name.toLowerCase()}...`}</span>
    return f.source === "mail" ? <span className="truncate text-ink-3">No contact</span> : null
  }
  const ids = Array.isArray(value) ? value : [String(value)]
  if (f.type === "tags" || f.type === "select") {
    const options = ids.map((id) => f.options?.find((option) => option.id === id)).filter((option) => !!option)
    return (
      <span className="flex min-w-0 items-center gap-1">
        {options.slice(0, most).map((option) => (
          <Tag key={option.id} option={option} />
        ))}
        {most !== undefined && options.length > most && <span className="text-ink-2">+{options.length - most}</span>}
      </span>
    )
  }
  if (f.type === "member")
    return (
      <span className="flex min-w-0 items-center gap-1">
        {ids.map((id) => {
          const person = book.members.find((one) => one.id === id)
          return (
            person && (
              <span key={id} data-chip="" className={cn(chip, "ps-[3px]")}>
                <Face person={person} size={16} />
                <span className="truncate">{person.name}</span>
              </span>
            )
          )
        })}
      </span>
    )
  if (f.type === "company" || f.type === "team")
    return (
      <span className="flex min-w-0 items-center gap-1">
        {ids.map((id) => {
          const found = book.of.get(id)
          return found && <RecordChip key={id} object={found.object} record={found.record} still={still || inTable} />
        })}
      </span>
    )
  const words = say(value, f, book, format)
  const href = hrefOf(f, value)
  if (href && !still)
    return (
      <a
        href={href}
        tabIndex={inTable ? -1 : undefined}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={cn("truncate rounded-sm underline decoration-1 underline-offset-[3px] focus-ring", inTable ? "text-ink-2 hover:text-ink" : "text-(--link) decoration-(--link)/35 hover:decoration-(--link) max-sm:-my-2.5 max-sm:py-2.5")}
      >
        {words}
      </a>
    )
  return <span className="truncate">{words}</span>
}

const chip = "inline-flex h-[22px] max-w-full min-w-0 shrink-0 items-center gap-1 rounded-[7px] border border-line-strong bg-field px-1.5"

function Tag({ option }: { option: CrmOption }) {
  if (option.color)
    return (
      <span className="flex min-w-0 items-center gap-2">
        <i aria-hidden style={{ background: option.color }} className="size-2 shrink-0 rounded-[3px]" />
        <span className="truncate">{option.name}</span>
      </span>
    )
  return <span className={cn("inline-block max-w-[180px] shrink-0 truncate rounded-[7px] border px-1.5 leading-5", TONES[option.tone ?? "grey"])}>{option.name}</span>
}

function RecordChip({ object, record, still = false }: { object: CrmObject; record: CrmRecord; still?: boolean }) {
  const { open } = useDesk()
  const inside = (
    <>
      <Mark object={object} record={record} size={14} />
      <span className="truncate">{record.name}</span>
    </>
  )
  if (still) return <span className={cn(chip, "ps-1")}>{inside}</span>
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation()
        open(object, record.id)
      }}
      className={cn(chip, "relative ps-1 focus-ring hover:bg-hover max-sm:after:absolute max-sm:after:-inset-2", glow)}
    >
      {inside}
    </button>
  )
}

/** Changes one value where it is. Words get a field over it, everything else a list or a calendar under it. */
function Editor({ field: f, value, seed, onDone, className }: { field: CrmField; value: CrmValue; seed?: string; onDone: Done; className?: string }) {
  const book = useBook()
  const typed = isTyped(f)
  const [first] = React.useState(() => (typed ? say(value, f, book, "full") : ""))
  const [text, setText] = React.useState(seed ?? first)
  const [bad, setBad] = React.useState(false)
  /* A picker keeps what was ticked until it closes. */
  const [ticked, setTicked] = React.useState(value)
  const over = React.useRef(false)
  const input = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (seed === undefined) input.current?.select()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function finish(next: CrmValue | undefined, move?: "down" | "next" | "before") {
    if (over.current) return
    over.current = true
    onDone(next, move)
  }
  if (typed) {
    const keep = (move?: "down" | "next" | "before") => {
      if (over.current) return
      if (text === first) return finish(undefined, move)
      const next = parse(text, f, book)
      if (next === undefined) {
        toast(`"${text.slice(0, 40)}" does not fit in ${f.name}.`, { id: "crm-unread" })
        return move ? setBad(true) : finish(undefined)
      }
      finish(JSON.stringify(next) === JSON.stringify(value) ? undefined : next, move)
    }
    return (
      <span className={className}>
        <input
          ref={input}
          autoFocus
          aria-label={f.name}
          aria-invalid={bad || undefined}
          inputMode={f.type === "number" || f.type === "money" ? "decimal" : undefined}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setBad(false)
          }}
          onBlur={() => keep()}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== "Tab" && event.key !== "Escape") return
            event.preventDefault()
            event.stopPropagation()
            if (event.key === "Escape") finish(undefined)
            else keep(event.key === "Enter" ? "down" : event.shiftKey ? "before" : "next")
          }}
          className={cn(
            "size-full rounded-[3px] border-2 border-brand bg-field px-[9px] text-ink shadow-[0_4px_14px_rgb(0_0_0/0.12)] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 max-sm:text-[16px]",
            type,
            (f.type === "number" || f.type === "money") && "text-end tabular-nums",
            bad && "border-danger"
          )}
        />
        {bad && (
          <span role="alert" className="absolute start-0 top-full z-30 mt-1 rounded-lg bg-ink px-2 py-1 text-[12px] whitespace-nowrap text-page">
            Type {f.type === "money" || f.type === "number" ? "a number" : f.type === "email" ? "an email address" : "a value that fits"}
          </span>
        )}
      </span>
    )
  }
  return (
    <Popover open onOpenChange={(open) => !open && finish(JSON.stringify(ticked) === JSON.stringify(value) ? undefined : ticked)}>
      <PopoverAnchor asChild>
        <span className={cn(className, "pointer-events-none rounded-[3px] border-2 border-brand")} />
      </PopoverAnchor>
      <PopoverContent align="start" sideOffset={4} data-density="comfortable" className={cn(pop, "w-[290px] overflow-hidden", f.type === "date" && "w-auto")} aria-label={f.name} onCloseAutoFocus={(event) => event.preventDefault()}>
        <ValueForm field={f} value={ticked} seed={seed} onValue={setTicked} onDone={(next) => finish(next === undefined || JSON.stringify(next) === JSON.stringify(value) ? undefined : next)} />
      </PopoverContent>
    </Popover>
  )
}

/**
 * The inside of a picker: a list, a calendar, or a field with a button.
 * `many` lets every list tick more than one, for a filter.
 */
function ValueForm({
  field: f,
  value,
  seed,
  many = f.type === "tags",
  button = "Set",
  onValue,
  onDone,
}: {
  field: CrmField
  value: CrmValue
  seed?: string
  many?: boolean
  button?: string
  onValue: (value: CrmValue) => void
  /** Called when there is nothing more to choose, with the value that was. */
  onDone: (value?: CrmValue) => void
}) {
  const book = useBook()
  const [text, setText] = React.useState(() => (isTyped(f) ? say(value, f, book, "full") : ""))
  if (f.type === "date")
    return (
      <div className="p-2.5">
        <Calendar
          autoFocus
          mode="single"
          defaultMonth={typeof value === "string" ? fromDay(value) : book.now === null ? undefined : new Date(book.now)}
          selected={typeof value === "string" ? fromDay(value) : undefined}
          onSelect={(day) => {
            const next = day ? localDay(day) : null
            onValue(next)
            onDone(next)
          }}
        />
        {isSet(value) && (
          <button
            type="button"
            onClick={() => {
              onValue(null)
              onDone(null)
            }}
            className={cn(ghost, "mt-1 w-full")}
          >
            Clear the date
          </button>
        )}
      </div>
    )
  if (isTyped(f)) {
    const next = parse(text, f, book)
    return (
      <form
        className="flex gap-2 p-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (next === undefined) return
          onValue(next)
          onDone(next)
        }}
      >
        <input autoFocus aria-label={f.name} aria-invalid={next === undefined || undefined} placeholder={f.name} value={text} onChange={(event) => setText(event.target.value)} className={cn(field, "h-[30px] max-sm:h-10")} />
        <button type="submit" disabled={next === undefined} className={cn(main, "h-[30px]")}>
          {button}
        </button>
      </form>
    )
  }
  return (
    <Pick
      label={`Find ${f.type === "company" ? "a company" : f.type === "member" ? "a person" : "an option"}...`}
      seed={seed}
      options={picksOf(f, book)}
      value={Array.isArray(value) ? value : value === null ? NONE : [String(value)]}
      many={many}
      onPick={(ids) => {
        const next = many ? (ids.length ? ids : null) : (ids[0] ?? null)
        onValue(next)
        if (!many) onDone(next)
      }}
    />
  )
}

type PickOption = { id: string; name: string; show?: React.ReactNode }

/** A list to choose from, with a field that searches it. */
function Pick({ label, options, value, many = false, seed = "", onPick }: { label: string; options: PickOption[]; value: string[]; many?: boolean; seed?: string; onPick: (ids: string[]) => void }) {
  const [text, setText] = React.useState(seed)
  return (
    <Command label={label.replace("...", "")} filter={byName} className={plainFind}>
      <CommandInput autoFocus placeholder={label} value={text} onValueChange={setText} />
      <CommandList className={list}>
        <CommandEmpty>Nothing with that name</CommandEmpty>
        {options.map((option) => {
          const on = value.includes(option.id)
          return (
            <CommandItem key={option.id} value={option.id} keywords={[option.name]} onSelect={() => onPick(on ? value.filter((id) => id !== option.id) : many ? [...value, option.id] : [option.id])}>
              <span className="flex min-w-0 flex-1 items-center gap-2">{option.show ?? <span className="truncate">{option.name}</span>}</span>
              {on && <CheckIcon play="none" className="text-ink!" aria-label="Chosen" />}
            </CommandItem>
          )
        })}
      </CommandList>
    </Command>
  )
}

/** A value on a page. A click on it changes it there. */
function EditSpot({ object, record, field: f, className }: { object: CrmObject; record: CrmRecord; field: CrmField; className?: string }) {
  const book = useBook()
  const { can, update } = useDesk()
  const [editing, setEditing] = React.useState(false)
  const button = React.useRef<HTMLButtonElement>(null)
  const value = f.id === "name" ? record.name : read(record, f, book)
  const free = can.update && !f.readOnly
  /* A link or a chip goes somewhere by itself, so the place to press is beside it. */
  const goes = isSet(value) && (!!hrefOf(f, value) || f.type === "company" || f.type === "team")
  return (
    <span className={cn("group/spot relative flex min-h-7 min-w-0 flex-1 items-center rounded-lg", free && "hover:bg-hover", glow, className)}>
      {free && !editing && <button ref={button} type="button" aria-label={`Change ${f.name.toLowerCase()}`} onClick={() => setEditing(true)} className="absolute inset-0 rounded-lg focus-ring-inset max-sm:-inset-y-1.5" />}
      <span className={cn("pointer-events-none relative flex min-w-0 max-w-full items-center px-2", (f.type === "tags" || f.type === "team") && "py-[3px] [&>span]:flex-wrap", goes && "*:pointer-events-auto")}>
        <Value field={f} value={value} />
      </span>
      {editing && (
        <Editor
          field={f}
          value={value}
          className="absolute inset-0 z-20 [&>input]:rounded-lg [&>input]:text-start"
          onDone={(next) => {
            setEditing(false)
            if (next !== undefined) {
              if (f.id !== "name") update(object, [record.id], { values: { [f.id]: next } })
              else if (typeof next === "string" && next) update(object, [record.id], { name: next })
            }
            requestAnimationFrame(() => button.current?.focus())
          }}
        />
      )}
    </span>
  )
}

/* ------------------------------------------------------------- the board -- */

type Held = { id: string; stage: string; index: number; box: { x: number; y: number; width: number; height: number }; landing: boolean }

function Board({ rows, view, phone, onChange }: { rows: CrmRecord[]; view: CrmView; phone: boolean; onChange: (next: Partial<CrmView>) => void }) {
  const book = useBook()
  const { can, update, start, say: tell } = useDesk()
  const stages = book.fields.deals.find((f) => f.id === "stage")?.options ?? STAGES
  const board = React.useRef<HTMLDivElement>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const frame = React.useRef(0)
  const wants = React.useRef<string | null>(null)
  const [held, setHeld] = React.useState<Held | null>(null)
  const folded = view.folded ?? NONE
  const amount = book.fields.deals.find((f) => f.id === "amount")
  const inStage = (id: string) => rows.filter((row) => row.values.stage === id)

  React.useEffect(() => () => cancelAnimationFrame(frame.current), [])
  React.useLayoutEffect(() => {
    if (!wants.current) return
    const card = board.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(wants.current)}"] [data-title]`)
    wants.current = null
    card?.focus()
    card?.closest("[data-card]")?.scrollIntoView({ block: "nearest", inline: "nearest" })
  })

  function move(id: string, stage: string, index: number) {
    const others = inStage(stage).filter((row) => row.id !== id)
    const deal = rows.find((row) => row.id === id)
    if (!deal) return
    const at = (n: number) => others[n]?.order ?? n
    const order = !others.length ? 0 : index <= 0 ? at(0) - 1 : index >= others.length ? at(others.length - 1) + 1 : (at(index - 1) + at(index)) / 2
    const same = deal.values.stage === stage
    if (same && inStage(stage).findIndex((row) => row.id === id) === index) return
    update("deals", [id], { order, ...(!same && { values: { stage } }) })
    tell(`${deal.name} is ${index + 1} of ${others.length + 1} in ${stages.find((one) => one.id === stage)?.name}.`)
  }

  function onKeyDown(event: React.KeyboardEvent, record: CrmRecord) {
    const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key]
    if (!step || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    event.stopPropagation()
    const open = stages.filter((stage) => !folded.includes(stage.id))
    const col = open.findIndex((stage) => stage.id === record.values.stage)
    const index = inStage(open[col].id).findIndex((row) => row.id === record.id)
    if (event.altKey) {
      if (!can.update) return
      const to = open[col + step[0]]
      if (!to) return
      wants.current = record.id
      const most = inStage(to.id).length - (step[0] ? 0 : 1)
      return move(record.id, to.id, Math.max(0, Math.min(most, index + step[1])))
    }
    let next = open[col + step[0]]
    /* Over an empty column to the next one that has something. */
    while (step[0] && next && !inStage(next.id).length) next = open[open.indexOf(next) + step[0]]
    const list = next ? inStage(next.id) : NONE
    const target = list[Math.max(0, Math.min(list.length - 1, index + step[1]))]
    board.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(target?.id ?? record.id)}"] [data-title]`)?.focus()
  }

  /* The list must not scroll under a card that is held. A browser only listens to this if it was asked before the touch. */
  const holding = React.useRef(false)
  React.useEffect(() => {
    const area = board.current
    const still = (event: TouchEvent) => holding.current && event.preventDefault()
    area?.addEventListener("touchmove", still, { passive: false })
    return () => area?.removeEventListener("touchmove", still)
  }, [])

  /* A mouse lifts a card after 4px, a finger after a short press, so a list still scrolls. */
  function onGrab(event: React.PointerEvent, record: CrmRecord) {
    if (event.button || !can.update || (event.target as HTMLElement).closest("a, input, [data-still]")) return
    const card = event.currentTarget as HTMLElement
    const touch = event.pointerType === "touch"
    const from = { x: event.clientX, y: event.clientY }
    const now = { ...from }
    let place: Held | null = null
    let timer = 0

    const target = () => {
      const columns = [...(board.current?.querySelectorAll<HTMLElement>("[data-stage]") ?? [])]
      const near = columns
        .map((column) => ({ column, box: column.getBoundingClientRect() }))
        .sort((a, b) => Math.abs(a.box.x + a.box.width / 2 - now.x) - Math.abs(b.box.x + b.box.width / 2 - now.x))[0]
      if (!near || !place) return
      const cards = [...near.column.querySelectorAll<HTMLElement>("[data-card]:not([hidden])")]
      const index = cards.filter((other) => {
        const box = other.getBoundingClientRect()
        return box.y + box.height / 2 < now.y
      }).length
      const stage = near.column.dataset.stage as string
      if (stage !== place.stage || index !== place.index) {
        place = { ...place, stage, index }
        setHeld(place)
      }
    }
    const follow = () => {
      if (ghost.current) ghost.current.style.translate = `${now.x - from.x}px ${now.y - from.y}px`
    }
    const run = () => {
      const area = board.current
      if (area && place) {
        const edge = area.getBoundingClientRect()
        const side = now.x > edge.right - 70 ? 14 : now.x < edge.left + 70 ? -14 : 0
        const column = area.querySelector<HTMLElement>(`[data-stage="${CSS.escape(place.stage)}"] ul`)
        const box = column?.getBoundingClientRect()
        const down = box && (now.y > box.bottom - 50 ? 10 : now.y < box.top + 30 ? -10 : 0)
        area.scrollLeft += side
        if (column && down) column.scrollTop += down
        if (side || down) target()
      }
      frame.current = requestAnimationFrame(run)
    }
    const lift = () => {
      const box = card.getBoundingClientRect()
      holding.current = true
      place = { id: record.id, stage: String(record.values.stage), index: inStage(String(record.values.stage)).findIndex((row) => row.id === record.id), box: { x: box.x, y: box.y, width: box.width, height: box.height }, landing: false }
      setHeld(place)
      frame.current = requestAnimationFrame(run)
    }
    const go = (next: PointerEvent) => {
      now.x = next.clientX
      now.y = next.clientY
      const far = Math.hypot(now.x - from.x, now.y - from.y)
      if (!place) {
        if (touch && far > 8) return stop()
        if (touch || far < 4) return
        lift()
      }
      follow()
      target()
    }
    const stop = () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame.current)
      window.removeEventListener("pointermove", go)
      window.removeEventListener("pointerup", drop)
      window.removeEventListener("pointercancel", cancel)
      holding.current = false
      window.removeEventListener("keydown", key, true)
    }
    const land = (keep: boolean) => {
      stop()
      if (!place) return
      const last = place
      /* The click that ends a drag opens nothing. */
      const quiet = (click: MouseEvent) => {
        click.stopPropagation()
        click.preventDefault()
      }
      window.addEventListener("click", quiet, { once: true, capture: true })
      window.setTimeout(() => window.removeEventListener("click", quiet, true), 60)
      const settle = () => {
        setHeld(null)
        if (keep) move(last.id, last.stage, last.index)
      }
      const slot = board.current?.querySelector("[data-slot-for]")?.getBoundingClientRect()
      const box = ghost.current
      if (!keep || !slot || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return settle()
      setHeld({ ...last, landing: true })
      box.style.transition = "translate 220ms cubic-bezier(0.22,1,0.36,1)"
      box.style.translate = `${slot.x - last.box.x}px ${slot.y - last.box.y}px`
      window.setTimeout(settle, 220)
    }
    const drop = () => land(true)
    const cancel = () => land(false)
    const key = (press: KeyboardEvent) => {
      if (press.key !== "Escape" || !place) return
      press.preventDefault()
      press.stopPropagation()
      land(false)
    }
    if (touch) timer = window.setTimeout(lift, 240)
    window.addEventListener("pointermove", go)
    window.addEventListener("pointerup", drop)
    window.addEventListener("pointercancel", cancel)
    window.addEventListener("keydown", key, true)
  }

  const lifted = held && rows.find((row) => row.id === held.id)
  return (
    <div ref={board} className={cn("flex min-h-0 flex-1 gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain px-3 pt-3 pb-2 [scrollbar-width:thin]", phone && !held && "snap-x snap-mandatory scroll-px-3")}>
      {stages.map((stage) => {
        const deals = inStage(stage.id)
        const list = held ? deals.filter((deal) => deal.id !== held.id) : deals
        const fold = () => {
          onChange({ folded: folded.includes(stage.id) ? folded.filter((id) => id !== stage.id) : [...folded, stage.id] })
          requestAnimationFrame(() => board.current?.querySelector<HTMLElement>(`[data-fold="${stage.id}"]`)?.focus())
        }
        if (folded.includes(stage.id))
          return (
            <button key={stage.id} data-fold={stage.id} type="button" aria-label={`Unfold ${stage.name}, ${deals.length} deals`} onClick={fold} className={cn("flex h-fit w-[51px] shrink-0 flex-col items-center gap-2.5 rounded-xl bg-canvas py-3.5 focus-ring-inset hover:bg-hover", glow)}>
              <i aria-hidden style={{ background: stage.color }} className="size-3 rounded-full" />
              <span className="[writing-mode:vertical-rl]">{stage.name}</span>
              <Count>{deals.length}</Count>
            </button>
          )
        const slot = held?.stage === stage.id && <li key="slot" data-slot-for={held.id} aria-hidden style={{ height: held.box.height }} className="shrink-0 rounded-xl border border-dashed border-line-strong bg-fill/50" />
        return (
          <section key={stage.id} aria-label={stage.name} className={cn("flex w-[267px] shrink-0 flex-col", phone && "w-[84vw] snap-start")}>
            <div data-stage={stage.id} className="flex min-h-0 flex-1 flex-col rounded-xl bg-canvas">
              <header className="flex h-[51px] shrink-0 items-center gap-2 ps-[19px] pe-2.5">
                <i aria-hidden style={{ background: stage.color }} className="size-3 shrink-0 rounded-full" />
                <h2 className="ms-0.5 truncate font-semibold tracking-[-0.28px]">{stage.name}</h2>
                <Count>{deals.length}</Count>
                <span className="ms-auto flex">
                  {can.create && (
                    <button type="button" aria-label={`New deal in ${stage.name}`} onClick={() => start({ object: "deals", values: { stage: stage.id } })} className={cn(tiny, "size-6")}>
                      <PlusIcon size={14} />
                    </button>
                  )}
                  <Tip label="Fold">
                    <button data-fold={stage.id} type="button" aria-label={`Fold ${stage.name}`} onClick={fold} className={cn(tiny, "size-6")}>
                      <ChevronsLeftIcon size={14} className="rtl:-scale-x-100" />
                    </button>
                  </Tip>
                </span>
              </header>
              <ul aria-label={`${stage.name}, ${deals.length} deals`} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-y-contain px-2.5 pb-3 [scrollbar-width:none]">
                {deals.map((deal) => (
                  <React.Fragment key={deal.id}>
                    {held && held.index === list.indexOf(deal) && slot}
                    {/* The held card stays, out of sight, or a finger on it would lose its touch. */}
                    <li
                      hidden={held?.id === deal.id}
                      data-card={deal.id}
                      onPointerDown={(event) => onGrab(event, deal)}
                      onKeyDown={(event) => (event.target as HTMLElement).matches("[data-title]") && onKeyDown(event, deal)}
                      className="shrink-0 touch-pan-x touch-pan-y select-none [-webkit-touch-callout:none]"
                    >
                      <DealCard deal={deal} stages={stages} onMove={(id) => move(deal.id, id, 0)} />
                    </li>
                  </React.Fragment>
                ))}
                {held && held.index >= list.length && slot}
                {!deals.length && !slot && can.create && (
                  <li>
                    <button type="button" onClick={() => start({ object: "deals", values: { stage: stage.id } })} className={cn(dashed, "h-8 w-full")}>
                      <PlusIcon size={14} />
                      New deal
                    </button>
                  </li>
                )}
              </ul>
            </div>
            {amount && (
              <p className="flex h-[33px] shrink-0 items-center justify-end gap-1 px-2.5 text-ink-2">
                <span className="text-ink tabular-nums">{total("sum", deals, amount, book)}</span> sum
              </p>
            )}
          </section>
        )
      })}
      {held && lifted && (
        <div ref={ghost} aria-hidden style={{ insetInlineStart: held.box.x, top: held.box.y, width: held.box.width }} className="pointer-events-none fixed z-40">
          <div className={cn("rounded-xl motion-reduce:transform-none", held.landing ? "transition-[rotate,scale,box-shadow] duration-200 ease-out" : "scale-105 -rotate-4 animate-[crm-lift_260ms_cubic-bezier(0.22,1,0.36,1)] shadow-(--elev-lift) motion-reduce:scale-100 motion-reduce:rotate-0 motion-reduce:animate-none")}>
            <DealCard deal={lifted} stages={NONE} />
          </div>
        </div>
      )}
    </div>
  )
}

function DealCard({ deal, stages, onMove }: { deal: CrmRecord; stages: CrmOption[]; onMove?: (stage: string) => void }) {
  const book = useBook()
  const { can, open } = useDesk()
  const get = (id: string) => book.fields.deals.find((f) => f.id === id)
  const lines = ["company", "owner", "amount", "next"].map(get).filter((f) => !!f)
  const talk = book.talk.get(deal.id)
  const days = book.now === null ? null : Math.max(0, Math.floor((book.now - Date.parse(deal.createdAt)) / 86400000))
  return (
    <article aria-label={deal.name} className="group/card relative rounded-xl border border-line-strong bg-surface px-[7px] pt-[3px] pb-1 shadow-(--elev-card)">
      <div className="flex h-9 items-center gap-2 ps-1.5">
        <DealGlyph />
        <h3 className="min-w-0 flex-1 truncate">
          <button type="button" data-title="" onClick={() => open("deals", deal.id)} className="max-w-full truncate rounded-sm max-sm:-my-2.5 max-sm:py-2.5 underline decoration-edge/45 decoration-1 underline-offset-4 focus-ring hover:decoration-ink-3">
            {deal.name}
          </button>
        </h3>
        {onMove && can.update && (
          <DropdownMenu>
            <DropdownMenuTrigger data-still="" aria-label={`Move ${deal.name}`} className={cn(tiny, "size-6 opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 max-lg:opacity-100")}>
              <MoreIcon play="none" size={14} className="rotate-90" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" data-density="comfortable" className={cn(menu, "min-w-[170px]")}>
              <DropdownMenuLabel>Move to</DropdownMenuLabel>
              {stages.map((stage) => (
                <DropdownMenuItem key={stage.id} disabled={stage.id === deal.values.stage} onSelect={() => onMove(stage.id)}>
                  <i aria-hidden style={{ background: stage.color }} className="size-2.5 rounded-full" />
                  {stage.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      {lines.map((f) => (
        <div key={f.id} className="flex h-[34px] items-center gap-0.5 ps-1.5 [&>svg]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-ink-3">
          {iconOf(f)}
          <EditSpot object="deals" record={deal} field={f} className={cn("max-w-[calc(100%-18px)]", f.type === "member" && "[&_[data-chip]]:border-0 [&_[data-chip]]:bg-transparent [&_[data-chip]]:px-0")} />
        </div>
      ))}
      <div className="flex h-[30px] items-center gap-3 px-1.5 text-[13px] text-ink-2">
        {!!talk && (
          <span className="flex items-center gap-1">
            <MessageIcon play="none" size={14} />
            <span className="sr-only">Comments: </span>
            {talk}
          </span>
        )}
        {isSet(deal.values.close) && (
          <span className="flex items-center gap-1">
            <CalendarIcon play="none" size={14} />
            <span className="sr-only">Closes </span>
            {SHORT.format(fromDay(String(deal.values.close)))}
          </span>
        )}
        {days !== null && (
          <span className="ms-auto flex items-center gap-1">
            <ClockIcon play="none" size={14} />
            <span className="sr-only">Open for </span>
            {days}d
          </span>
        )}
      </div>
    </article>
  )
}

/* ----------------------------------------------------- one record, open --- */

type TabItem = { id: CrmTab; name: string; icon: React.ReactNode; count?: number }

function RecordPage({
  object,
  record,
  tab: asked,
  opener,
  size,
  spot,
  notes,
  tasks,
  comments,
  events,
  onTab,
  onStep,
  onBack,
  onComment,
}: {
  object: CrmObject
  record: CrmRecord
  tab?: CrmTab
  opener: React.ReactNode
  size: Size
  /** Which one it is in the list it came from. */
  spot?: [at: number, of: number]
  notes: CrmNote[]
  tasks: CrmTask[]
  comments: CrmComment[]
  events: CrmEvent[]
  onTab: (tab: CrmTab) => void
  onStep: (by: number) => void
  onBack: () => void
  onComment: (text: string) => Promise<boolean>
}) {
  const book = useBook()
  const { can, compose, start, update, remove } = useDesk()
  const title = React.useRef<HTMLHeadingElement>(null)
  const id = record.id
  const split = size !== "phone"
  const mail = book.mail.get(id) ?? NONE
  const mine = notes.filter((note) => note.record === id)
  const todo = tasks.filter((task) => task.record === id)
  const said = comments.filter((comment) => comment.record === id)
  const team = book.team.get(id) ?? NONE
  const deals = book.deals.get(id) ?? NONE

  const main: TabItem[] = [
    { id: "overview", name: "Overview", icon: <GridIcon play="none" /> },
    { id: "activity", name: "Activity", icon: <HistoryIcon play="none" /> },
    { id: "emails", name: "Emails", icon: <MailIcon play="none" />, count: mail.length },
    ...(object === "companies" ? [{ id: "team" as const, name: "Team", icon: <UsersIcon play="none" />, count: team.length }] : []),
    ...(object === "companies" ? [{ id: "deals" as const, name: "Deals", icon: <DollarSignIcon play="none" />, count: deals.length }] : []),
    { id: "notes", name: "Notes", icon: <FileIcon play="none" />, count: mine.length },
    { id: "tasks", name: "Tasks", icon: <ListChecksIcon play="none" />, count: todo.filter((task) => !task.done).length },
  ]
  const aside: TabItem[] = [
    { id: "details", name: "Details", icon: <PanelLeftIcon play="none" /> },
    { id: "comments", name: "Comments", icon: <MessageIcon play="none" />, count: said.length },
  ]
  const [beside, setBeside] = React.useState<CrmTab>(asked === "comments" ? "comments" : "details")
  const tabs = split ? main : [...main, ...aside]
  const tab = tabs.some((one) => one.id === asked) ? (asked as CrmTab) : "overview"

  /* The page has the focus when it opens, so its keys work and a screen reader says its name. */
  React.useEffect(() => title.current?.focus({ preventScroll: true }), [])

  const to = mailTo(id, book.lists.people, book.lists.deals)
  const write = () => compose({ record: id, to })
  const panels: Partial<Record<CrmTab, React.ReactNode>> = {
    overview: (
      <Overview object={object} record={record} events={events} notes={mine} tasks={todo} mail={mail} onTab={onTab} onCompose={write} />
    ),
    activity: <Timeline object={object} record={record} events={events} notes={mine} mail={mail} comments={said} />,
    emails: (
      <Section title="Emails" action={can.mail && "Compose email"} onAction={write}>
        <Mails emails={mail} empty={`No emails with ${record.name} yet.`} />
      </Section>
    ),
    team: (
      <Section title="Team" action={can.create && "Add person"} onAction={() => start({ object: "people", values: { company: id } })}>
        <Related object="people" records={team} empty="Nobody from here yet." />
      </Section>
    ),
    deals: (
      <Section title="Deals" action={can.create && "New deal"} onAction={() => start({ object: "deals", values: { company: id } })}>
        <Related object="deals" records={deals} empty="No deals with them yet." />
      </Section>
    ),
    notes: (
      <Section title="Notes" action={can.note && "New note"} onAction={() => start({ object: "notes", record: id })}>
        <Notes notes={mine} empty={`Nothing written about ${record.name} yet.`} />
      </Section>
    ),
    tasks: (
      <Section title="Tasks">
        <Tasks tasks={todo} record={id} empty={`Nothing to do for ${record.name}.`} />
      </Section>
    ),
    details: <Details object={object} record={record} />,
    comments: <Comments comments={said} name={record.name} onAdd={onComment} />,
  }

  return (
    <div
      className="flex min-h-0 flex-1 flex-col"
      onKeyDown={(event) => {
        if (!event.altKey || event.metaKey || event.ctrlKey || isTyping(event.target)) return
        const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
        if (!by) return
        event.preventDefault()
        onTab(tabs[(tabs.findIndex((one) => one.id === tab) + by + tabs.length) % tabs.length].id)
      }}
    >
      <TopBar
        end={
          <>
            {spot && (
              <span className="flex items-center max-sm:hidden">
                <span className="px-1.5 text-[13px] text-ink-2 tabular-nums">
                  {spot[0]} of {spot[1]}
                </span>
                <Tip label="Previous record" keys="K">
                  <button type="button" aria-label="Previous record" disabled={spot[0] === 1} onClick={() => onStep(-1)} className={tiny}>
                    <ChevronUpIcon />
                  </button>
                </Tip>
                <Tip label="Next record" keys="J">
                  <button type="button" aria-label="Next record" disabled={spot[0] === spot[1]} onClick={() => onStep(1)} className={tiny}>
                    <ChevronDownIcon />
                  </button>
                </Tip>
                <span aria-hidden className="mx-1.5 h-4 w-px bg-line-strong" />
              </span>
            )}
            <ShareButton />
            {can.remove && (
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="More" className={tiny}>
                  <MoreIcon className="rotate-90" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" data-density="comfortable" className={menu}>
                  <DropdownMenuItem variant="destructive" onSelect={() => remove(object, [id])}>
                    <TrashIcon />
                    Delete {WORDS[object][0]}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </>
        }
      >
        {opener}
        <Tip label="Back to the list" keys="Esc">
          <button type="button" aria-label="Back to the list" onClick={onBack} className={cn(tiny, !opener && "-ms-1.5")}>
            <XIcon />
          </button>
        </Tip>
        <nav aria-label="Where this is" className="ms-1 flex min-w-0 items-center gap-1.5 max-sm:hidden">
          <button type="button" onClick={onBack} className="flex shrink-0 items-center gap-1.5 rounded-md text-ink-2 focus-ring hover:text-ink">
            <Tile object={object} />
            {WORDS[object][1]}
          </button>
          <span aria-hidden className="text-ink-3">
            /
          </span>
          <span aria-current="page" className="truncate">
            {record.name}
          </span>
        </nav>
        {can.update && (
          <Tip label={record.star ? "Remove from favorites" : "Add to favorites"}>
            <button type="button" aria-label="Favorite" aria-pressed={!!record.star} onClick={() => update(object, [id], { star: !record.star })} className={tiny}>
              <StarIcon size={14} variant={record.star ? "solid" : "outline"} className={record.star ? "text-(--gold)" : undefined} />
            </button>
          </Tip>
        )}
      </TopBar>

      <div className="flex min-h-[57px] shrink-0 items-center gap-3 border-b border-line px-6 max-sm:flex-wrap max-sm:px-4 max-sm:py-3">
        <Mark object={object} record={record} size={28} />
        <h1 ref={title} tabIndex={-1} className="min-w-0 flex-1 truncate text-[17px] leading-6 font-semibold tracking-[-0.3px] outline-none">
          {record.name}
        </h1>
        <div className="flex shrink-0 gap-2 max-sm:w-full max-sm:*:flex-1">
          {can.note && (
            <button type="button" onClick={() => start({ object: "notes", record: id })} className={btn}>
              <FileIcon size={14} className="text-ink-2 max-sm:hidden" />
              New note
            </button>
          )}
          {can.task && (
            <button type="button" onClick={() => start({ object: "tasks", record: id })} className={cn(btn, "max-lg:hidden")}>
              <ListChecksIcon size={14} className="text-ink-2" />
              New task
            </button>
          )}
          {can.mail && (
            <button type="button" onClick={write} className={btn}>
              <MailIcon size={14} className="text-ink-2 max-sm:hidden" />
              Compose email
            </button>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <Tabs label={`About ${record.name}`} tabs={tabs} tab={tab} onTab={onTab} />
          <div key={tab} role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} data-crm-moves="" className="min-h-0 flex-1 animate-[crm-in_180ms_ease-out] overflow-y-auto overscroll-contain px-6 pt-5 pb-10 max-sm:px-4">
            {panels[tab]}
          </div>
        </div>
        {split && (
          <aside aria-label="Details" className="flex w-[368px] shrink-0 flex-col border-s border-line max-lg:w-[320px] max-md:w-[290px]">
            <Tabs label="Beside the record" tabs={aside} tab={beside} onTab={setBeside} />
            <div key={beside} role="tabpanel" id={`panel-${beside}`} aria-labelledby={`tab-${beside}`} data-crm-moves="" className="min-h-0 flex-1 animate-[crm-in_180ms_ease-out] overflow-y-auto overscroll-contain px-4 pt-4 pb-10">
              {panels[beside]}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}

function Tabs({ label, tabs, tab, onTab }: { label: string; tabs: TabItem[]; tab: CrmTab; onTab: (tab: CrmTab) => void }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={(event) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!by || event.altKey) return
        event.preventDefault()
        const next = tabs[(tabs.findIndex((one) => one.id === tab) + by + tabs.length) % tabs.length].id
        onTab(next)
        event.currentTarget.querySelector<HTMLElement>(`#tab-${next}`)?.focus()
      }}
      className="flex h-[45px] shrink-0 items-center gap-1 overflow-x-auto border-b border-line px-3 [scrollbar-width:none] max-sm:h-14"
    >
      {tabs.map((one) => {
        const on = one.id === tab
        return (
          <button
            key={one.id}
            type="button"
            role="tab"
            id={`tab-${one.id}`}
            aria-selected={on}
            aria-controls={`panel-${one.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onTab(one.id)}
            className={cn(
              "relative flex h-[29px] shrink-0 items-center gap-1.5 rounded-lg border px-2 focus-ring-inset max-sm:h-10 [&>svg]:size-3.5",
              glow,
              on ? "border-line-strong bg-field text-ink shadow-(--elev-raised) after:absolute after:inset-x-0 after:-bottom-[8.5px] after:h-px after:bg-ink" : "border-transparent text-ink-2 hover:bg-hover hover:text-ink"
            )}
          >
            {one.icon}
            {one.name}
            {one.count !== undefined && <Count>{one.count}</Count>}
          </button>
        )
      })}
    </div>
  )
}

function Section({ title, action, onAction, children }: { title: string; action?: string | false; onAction?: () => void; children: React.ReactNode }) {
  return (
    <section aria-label={title}>
      <header className="mb-4 flex h-[30px] items-center justify-between max-sm:h-10">
        <h2 className="text-[17px] font-semibold tracking-[-0.3px]">{title}</h2>
        {action && (
          <button type="button" onClick={onAction} className={btn}>
            <PlusIcon size={14} />
            {action}
          </button>
        )}
      </header>
      {children}
    </section>
  )
}

function Overview({ object, record, events, notes, tasks, mail, onTab, onCompose }: { object: CrmObject; record: CrmRecord; events: CrmEvent[]; notes: CrmNote[]; tasks: CrmTask[]; mail: CrmEmail[]; onTab: (tab: CrmTab) => void; onCompose: () => void }) {
  const book = useBook()
  const { can, start } = useDesk()
  const cards = CARDS[object].map((id) => book.fields[object].find((f) => f.id === id)).filter((f) => !!f)
  const mine = events.filter((event) => event.record === record.id).slice(0, 3)
  const open = tasks.filter((task) => !task.done)
  const rest: [CrmTab, string, number, (() => void) | false, React.ReactNode][] = [
    ["emails", "Emails", mail.length, can.mail && onCompose, <Mails key="m" emails={mail.slice(0, 2)} small />],
    ["notes", "Notes", notes.length, can.note && (() => start({ object: "notes", record: record.id })), <div key="n" className="-mx-3 max-sm:mx-0">
          <Notes notes={notes.slice(0, 2)} />
        </div>],
    ["tasks", "Tasks", open.length, can.task && (() => start({ object: "tasks", record: record.id })), <Tasks key="t" tasks={open.slice(0, 3)} record={record.id} still />],
  ]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-9">
      <section aria-label="At a glance">
        <h2 className="mb-3 text-ink-2">At a glance</h2>
        <dl className="-mx-3 grid grid-cols-3 gap-[9px] max-xl:grid-cols-2 max-sm:mx-0">
          {cards.map((f) => (
            <div key={f.id} className={cn("flex h-[85px] min-w-0 flex-col rounded-xl border border-line-strong p-[11px]", glow)}>
              <dt className="flex items-center justify-between gap-2 text-[12px] leading-4 tracking-[-0.12px] text-ink-2 [&_svg]:size-3.5">
                <span className="truncate">{f.name}</span>
                {iconOf(f)}
              </dt>
              <dd className="mt-auto flex min-w-0">
                <EditSpot object={object} record={record} field={f} className="-mx-2 -mb-1" />
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-label="Activity">
        <header className="mb-2 flex h-7 items-center justify-between">
          <h2 className="text-ink-2">Activity</h2>
          <button type="button" onClick={() => onTab("activity")} className={cn(ghost, "-me-2 text-[13px]")}>
            View all
          </button>
        </header>
        {mine.length ? (
          <ul className="-mx-3 rounded-xl border border-line-strong px-[11px] py-1.5 max-sm:mx-0">
            {mine.map((event) => (
              <li key={event.id} className="flex min-h-[31px] items-center gap-2">
                <Say event={event} />
                <Ago at={event.at} className="ms-auto shrink-0 text-[13px]" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-2">Nothing has happened yet.</p>
        )}
      </section>
      {rest.map(([id, name, count, add, content]) => (
        <section key={id} aria-label={name}>
          <header className="mb-2 flex h-7 items-center gap-1.5">
            <h2 className="text-ink-2">{name}</h2>
            <Count>{count}</Count>
            <button type="button" onClick={() => onTab(id)} className={cn(ghost, "ms-auto text-[13px]")}>
              View all<span className="sr-only"> {name.toLowerCase()}</span>
            </button>
            {add && (
              <button type="button" aria-label={id === "emails" ? "Compose email" : `New ${name.toLowerCase().slice(0, -1)}`} onClick={add} className={cn(tiny, "-me-1.5")}>
                <PlusIcon size={14} />
              </button>
            )}
          </header>
          {count > 0 && content}
        </section>
      ))}
    </div>
  )
}

/** Every value a record has, each one changed where it stands. */
function Details({ object, record }: { object: CrmObject; record: CrmRecord }) {
  const book = useBook()
  const [all, setAll] = React.useState(false)
  const fields = [NAME, ...book.fields[object]]
  const shown = all ? [...fields, MADE] : fields.slice(0, 9)
  return (
    <section aria-label="Record details">
      <h2 className="mb-2 px-1 text-[12px] tracking-[-0.12px] text-ink-2">Record details</h2>
      <dl>
        {shown.map((f) => (
          <div key={f.id} className="flex min-h-[34px] items-start gap-1 py-[3px] max-sm:min-h-11">
            <dt className="flex h-7 w-[128px] shrink-0 items-center gap-2 px-1 text-[13px] text-ink-2 max-lg:w-[112px] [&_svg]:size-3.5 [&_svg]:shrink-0">
              {iconOf(f)}
              <span className="truncate">{f.name}</span>
            </dt>
            <dd className="flex min-w-0 flex-1">{f === MADE ? <span className="flex h-7 items-center px-2">{say(record.createdAt.slice(0, 10), MADE, book)}</span> : <EditSpot object={object} record={record} field={f} />}</dd>
          </div>
        ))}
      </dl>
      <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className={cn(ghost, "mt-1 -ms-1 text-[13px]")}>
        {all ? "Show fewer values" : "Show all values"}
        <ChevronDownIcon play="none" size={12} className={cn("transition-[rotate] duration-150 motion-reduce:transition-none", all && "rotate-180")} />
      </button>
    </section>
  )
}

function Comments({ comments, name, onAdd }: { comments: CrmComment[]; name: string; onAdd: (text: string) => Promise<boolean> }) {
  const book = useBook()
  const { me, can } = useDesk()
  const [text, setText] = React.useState("")
  async function send() {
    const words = text.trim()
    if (!words) return
    setText("")
    /* What did not go through is there to send again. */
    if (!(await onAdd(words))) setText((now) => (now.trim() ? `${words}\n\n${now}` : words))
  }
  return (
    <section aria-label="Comments" className="grid gap-4">
      {comments.length ? (
        <ul className="grid gap-4">
          {[...comments].sort((a, b) => a.at.localeCompare(b.at)).map((comment) => {
            const who = book.members.find((one) => one.id === comment.who) ?? me
            return (
              <li key={comment.id} className="flex gap-2.5">
                <Face person={who} size={22} />
                <div className="min-w-0 flex-1">
                  <p>
                    <span className="font-semibold">{who.name}</span> <Ago at={comment.at} className="text-[13px]" />
                  </p>
                  <p className="mt-0.5 font-normal wrap-anywhere whitespace-pre-wrap">{comment.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="px-1 text-ink-2">Nobody has said anything about {name} yet.</p>
      )}
      {can.comment && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void send()
          }}
          className="flex gap-2.5 border-t border-line pt-4"
        >
          <Face person={me} size={22} />
          <div className="min-w-0 flex-1">
            <textarea
              aria-label="Write a comment"
              placeholder="Write a comment..."
              rows={2}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return
                event.preventDefault()
                void send()
              }}
              className={cn(field, "block resize-none py-1.5 font-normal")}
            />
            <div className="mt-2 flex items-center justify-between">
              <Keys keys="⌘ ↵" className="max-lg:hidden" />
              <button type="submit" disabled={!text.trim()} className={cn(main, "ms-auto")}>
                Comment
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  )
}

/** Everything that happened, the newest first, in groups of time. */
function Timeline({ object, record, events, notes, mail, comments }: { object: CrmObject; record: CrmRecord; events: CrmEvent[]; notes: CrmNote[]; mail: CrmEmail[]; comments: CrmComment[] }) {
  const book = useBook()
  type Item = { id: string; at: string; icon: React.ReactNode; says: React.ReactNode }
  const said = (id: string, at: string, who: string, text: string) => ({ id, record: record.id, at, who, text })
  const items: Item[] = [
    ...events.filter((event) => event.record === record.id).map((event) => ({ id: event.id, at: event.at, icon: event.text.startsWith("created") ? <PlusIcon play="none" /> : <PencilIcon play="none" />, says: <Say event={event} /> })),
    ...notes.map((note) => ({ id: note.id, at: note.at, icon: <FileIcon play="none" />, says: <Say event={said(note.id, note.at, note.who, `wrote the note ${note.title}`)} /> })),
    ...comments.map((comment) => ({ id: comment.id, at: comment.at, icon: <MessageIcon play="none" />, says: <Say event={said(comment.id, comment.at, comment.who, "commented")} /> })),
    ...mail.map((email) => ({
      id: email.id,
      at: email.at,
      icon: <MailIcon play="none" />,
      says: (
        <span className="flex min-w-0 items-center gap-1.5">
          <Face person={personOf(book, email.from.email, email.from.name)} size={18} />
          <span className="truncate">
            {email.from.name} <span className="text-ink-2">sent</span> {email.subject}
          </span>
        </span>
      ),
    })),
  ].sort((a, b) => b.at.localeCompare(a.at))
  const groups: [string, Item[]][] = []
  for (const item of items) {
    const name = spanOf(item.at, book.now)
    const last = groups.at(-1)
    if (last?.[0] === name) last[1].push(item)
    else groups.push([name, [item]])
  }
  return (
    <Section title="Activity">
      {!items.length && <p className="text-ink-2">Nothing has happened with this {WORDS[object][0]} yet.</p>}
      {groups.map(([name, list]) => (
        <section key={name} aria-label={name} className="mb-6">
          <h3 className="mb-2 flex items-center gap-3 text-[13px] text-ink-2 after:h-px after:flex-1 after:bg-line">
            <span className="rounded-md border border-line-strong bg-canvas px-1.5 leading-5">{name}</span>
          </h3>
          <ol>
            {list.map((item) => (
              <li key={item.id} className="group/item relative flex min-h-[37px] items-center gap-3">
                <span aria-hidden className="absolute start-[10px] -top-2 h-4 w-px bg-line-strong group-first/item:hidden" />
                <span aria-hidden className="relative grid size-[21px] shrink-0 place-items-center rounded-[6px] bg-(--wash) text-(--link) [&_svg]:size-3">
                  {item.icon}
                </span>
                <span className="min-w-0">{item.says}</span>
                <Ago at={item.at} className="shrink-0 text-[13px]" />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </Section>
  )
}

function Say({ event }: { event: CrmEvent }) {
  const { me } = useDesk()
  const who = useBook().members.find((one) => one.id === event.who) ?? me
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <Face person={who} size={18} />
      <span className="truncate">
        {who.name} <span className="text-ink-2">{event.text}</span>
      </span>
    </span>
  )
}

/** The people or the deals of a company. */
function Related({ object, records, empty }: { object: CrmObject; records: CrmRecord[]; empty: string }) {
  const book = useBook()
  const { open } = useDesk()
  const [first, second] = (object === "people" ? ["job", "email"] : ["stage", "amount"]).map((id) => book.fields[object].find((f) => f.id === id))
  if (!records.length) return <p className="text-ink-2">{empty}</p>
  return (
    <ul className="border-t border-line">
      {records.map((record) => (
        <li key={record.id} className={cn("relative flex min-h-11 items-center gap-2.5 border-b border-line px-1 hover:bg-(--point)", glow)}>
          <Mark object={object} record={record} size={20} />
          <button type="button" onClick={() => open(object, record.id)} className="min-w-0 flex-1 truncate text-start underline decoration-edge/45 decoration-1 underline-offset-4 focus-ring-inset after:absolute after:inset-0 hover:decoration-ink-3">
            {record.name}
          </button>
          {first && (
            <span className="min-w-0 max-w-[36%] truncate text-ink-2">
              <Value field={first} value={record.values[first.id] ?? null} still />
            </span>
          )}
          {second && (
            <span className="relative z-10 flex w-[30%] min-w-0 justify-end tabular-nums max-sm:hidden">
              <Value field={second} value={record.values[second.id] ?? null} />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------- emails, notes and tasks, anywhere they are -- */

function FeedPage({ page, opener, loading, notes, tasks, emails, onKeys }: { page: "tasks" | "notes" | "emails"; opener: React.ReactNode; loading: boolean; notes: CrmNote[]; tasks: CrmTask[]; emails: CrmEmail[]; onKeys: () => void }) {
  const { me, can, start, compose } = useDesk()
  const [who, setWho] = React.useState<"all" | "mine">("all")
  const name = { tasks: "Tasks", notes: "Notes", emails: "Emails" }[page]
  const mine = page === "tasks" ? tasks.filter((task) => who === "all" || task.who === me.id) : tasks
  return (
    <>
      <TopBar
        end={
          <>
            <ShareButton />
            <KeysButton onKeys={onKeys} />
          </>
        }
      >
        {opener}
        <h1>{name}</h1>
      </TopBar>
      <div className="flex h-[49px] shrink-0 items-center gap-2 border-b border-line px-3 max-sm:h-14">
        {page === "tasks" && (
          <div role="group" aria-label="Whose tasks" className="flex gap-1">
            {(["all", "mine"] as const).map((one) => (
              <button key={one} type="button" aria-pressed={who === one} onClick={() => setWho(one)} className={cn(ghost, "aria-pressed:bg-fill aria-pressed:text-ink")}>
                {one === "all" ? "Everyone" : "Mine"}
              </button>
            ))}
          </div>
        )}
        {(page === "tasks" ? can.task : page === "notes" ? can.note : can.mail) && (
          <button type="button" disabled={loading} onClick={() => (page === "emails" ? compose() : start({ object: page }))} className={cn(main, "ms-auto")}>
            <PlusIcon size={14} />
            {page === "emails" ? "Compose email" : `New ${page.slice(0, -1)}`}
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5 max-sm:px-4">
        <div className="mx-auto max-w-[960px]">
          {loading ? (
            <div aria-label="Loading" role="status" className="grid gap-5">
              {Array.from({ length: 8 }, (_, n) => (
                <div key={n} style={{ width: `${92 - ((n * 17) % 40)}%` }} className={cn(bone, "h-4")} />
              ))}
            </div>
          ) : page === "tasks" ? (
            <Tasks tasks={mine} empty="Nothing to do. Add a task and it shows up here and on its record." links />
          ) : page === "notes" ? (
            <Notes notes={[...notes].sort((a, b) => b.at.localeCompare(a.at))} empty="No notes yet." links />
          ) : (
            <Mails emails={[...emails].sort((a, b) => b.at.localeCompare(a.at))} empty="No emails yet." links />
          )}
        </div>
      </div>
    </>
  )
}

function Mails({ emails, empty, small = false, links = false }: { emails: CrmEmail[]; empty?: string; small?: boolean; links?: boolean }) {
  const book = useBook()
  const { can, compose } = useDesk()
  const [open, setOpen] = React.useState<string | null>(null)
  if (!emails.length) return <p className="text-ink-2">{empty}</p>
  return (
    <ul className={cn(small ? "-mx-3 rounded-xl border border-line-strong max-sm:mx-0" : "border-t border-line")}>
      {emails.map((email) => {
        const from = personOf(book, email.from.email, email.from.name)
        const about = links ? book.of.get(email.record) : undefined
        const is = open === email.id
        return (
          <li key={email.id} className="relative border-b border-line last:border-b-0">
            <div className={cn("flex gap-3 px-3 py-3", !is && "hover:bg-(--point)", glow, !small && "py-4")}>
              <Face person={from} size={small ? 24 : 34} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-3">
                  <h3 className="min-w-0 flex-1 font-semibold">
                    <button type="button" aria-expanded={is} onClick={() => setOpen(is ? null : email.id)} className={cn("max-w-full rounded-sm text-start focus-ring", !is && "truncate after:absolute after:inset-0")}>
                      {email.subject || "No subject"}
                    </button>
                  </h3>
                  <Ago at={email.at} className="shrink-0 text-[13px]" />
                </div>
                <p className="truncate text-[13px] text-ink-2">
                  {email.from.name} to {email.to.map((one) => one.name ?? one.email).join(", ")}
                </p>
                <p className={cn("mt-1.5 font-normal", is ? "leading-[22px] wrap-anywhere whitespace-pre-wrap" : small ? "truncate text-ink-2" : "line-clamp-2 text-ink-2")}>{email.text}</p>
                {is && can.mail && (
                  <button
                    type="button"
                    onClick={() => compose({ record: email.record, to: [book.members.some((one) => one.email === email.from.email) ? email.to[0].email : email.from.email], subject: /^re:/i.test(email.subject) ? email.subject : `Re: ${email.subject}` })}
                    className={cn(btn, "mt-3")}
                  >
                    <ReplyIcon size={14} className="text-ink-2" />
                    Reply
                  </button>
                )}
                {about && (
                  <p className="relative z-10 mt-2 w-fit max-w-full">
                    <RecordChip object={about.object} record={about.record} />
                  </p>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Notes({ notes, empty, links = false }: { notes: CrmNote[]; empty?: string; links?: boolean }) {
  const book = useBook()
  const { me, start, can } = useDesk()
  if (!notes.length) return <p className="text-ink-2">{empty}</p>
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-3">
      {notes.map((note) => {
        const who = book.members.find((one) => one.id === note.who) ?? me
        const about = links ? book.of.get(note.record) : undefined
        return (
          <li key={note.id} className={cn("relative flex min-h-[150px] flex-col rounded-xl border border-line-strong p-4 hover:bg-(--point)", glow)}>
            {about && (
              <p className="relative z-10 mb-2.5 w-fit max-w-full">
                <RecordChip object={about.object} record={about.record} />
              </p>
            )}
            <h3 className="font-semibold">
              {can.note ? (
                <button type="button" onClick={() => start({ object: "notes", record: note.record, note })} className="max-w-full rounded-sm text-start focus-ring after:absolute after:inset-0 after:rounded-xl">
                  {note.title}
                </button>
              ) : (
                note.title
              )}
            </h3>
            <p className="mt-1 mb-4 line-clamp-4 font-normal wrap-anywhere whitespace-pre-line text-ink-2">{note.text}</p>
            <p className="mt-auto flex items-center gap-1.5 text-[13px] text-ink-2">
              <Face person={who} size={16} />
              <span className="truncate">{who.name}</span>
              <Ago at={note.at} className="ms-auto shrink-0" />
            </p>
          </li>
        )
      })}
    </ul>
  )
}

const DUE: CrmField = { id: "due", name: "Due date", type: "date", icon: <CalendarIcon size={14} /> }
const WHO: CrmField = { id: "who", name: "Who does it", type: "member" }

function Tasks({ tasks, record = null, empty, links = false, still = false }: { tasks: CrmTask[]; record?: string | null; empty?: string; links?: boolean; still?: boolean }) {
  const book = useBook()
  const { me, can, saveTask } = useDesk()
  const [text, setText] = React.useState("")
  const today = book.now === null ? null : localDay(new Date(book.now))
  const open = tasks.filter((task) => !task.done).sort((a, b) => (a.due ?? "9").localeCompare(b.due ?? "9"))
  const done = tasks.filter((task) => task.done)
  const late = today === null ? NONE : open.filter((task) => task.due && task.due < today)
  const groups: [string, CrmTask[]][] = links
    ? [
        ["Overdue", late],
        ["Today", open.filter((task) => task.due === today)],
        ["Later", open.filter((task) => !late.includes(task) && task.due !== today)],
        ["Done", done],
      ]
    : [
        ["", open],
        ["Done", done],
      ]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      {!still && can.task && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!text.trim()) return
            saveTask({ id: newId("task"), record, text: text.trim(), who: me.id, due: today })
            setText("")
          }}
          className="flex gap-2"
        >
          <input aria-label="New task" placeholder="Add a task for today..." value={text} onChange={(event) => setText(event.target.value)} className={cn(field, "h-9 max-sm:h-10")} />
          <button type="submit" disabled={!text.trim()} className={cn(main, "h-9")}>
            Add
          </button>
        </form>
      )}
      {!tasks.length && empty && <p className="text-ink-2">{empty}</p>}
      {groups.map(
        ([name, list]) =>
          list.length > 0 && (
            <section key={name} aria-label={name || "To do"}>
              {name && (
                <h3 className="mb-1 flex items-center gap-1.5 text-[13px] text-ink-2">
                  {name} <Count>{list.length}</Count>
                </h3>
              )}
              <ul className="border-t border-line">
                {list.map((task) => (
                  <TaskRow key={task.id} task={task} today={today} link={links} />
                ))}
              </ul>
            </section>
          )
      )}
    </div>
  )
}

function TaskRow({ task, today, link }: { task: CrmTask; today: string | null; link: boolean }) {
  const book = useBook()
  const { can, saveTask, dropTask } = useDesk()
  const [text, setText] = React.useState<string | null>(null)
  const [picking, setPicking] = React.useState<CrmField | null>(null)
  const about = link && task.record ? book.of.get(task.record) : undefined
  const who = book.members.find((one) => one.id === task.who)
  const late = !task.done && !!task.due && today !== null && task.due < today
  const small = cn(ghost, "h-7 px-1.5 text-[13px]")
  const keep = () => {
    const words = text?.trim()
    if (words && words !== task.text) saveTask({ ...task, text: words }, task)
    setText(null)
  }
  const choose = (f: CrmField, value: CrmValue, trigger: React.ReactNode) => (
    <Popover open={picking === f} onOpenChange={(open) => setPicking(open ? f : null)}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align="end" data-density="comfortable" className={cn(pop, "w-[264px] overflow-hidden", f === DUE && "w-auto")} aria-label={f.name}>
        <ValueForm
          field={f}
          value={value}
          onValue={() => undefined}
          onDone={(next) => {
            setPicking(null)
            if (next !== undefined && next !== value) saveTask(f === DUE ? { ...task, due: next as string | null } : { ...task, who: (next as string | null) ?? task.who }, task)
          }}
        />
      </PopoverContent>
    </Popover>
  )
  return (
    <li className={cn("group/task flex min-h-11 items-center gap-2.5 border-b border-line ps-1", glow)}>
      <Checkbox aria-label={`Done: ${task.text}`} checked={!!task.done} disabled={!can.task} onCheckedChange={(done) => saveTask({ ...task, done: done === true }, task)} className="rounded-full" />
      <div className="flex min-w-0 flex-1 items-center gap-2 max-sm:flex-wrap max-sm:gap-y-0.5 max-sm:py-1.5">
        {text === null ? (
          <button type="button" disabled={!can.task} onClick={() => setText(task.text)} className={cn("min-w-0 cursor-text truncate rounded-md py-1 text-start focus-ring max-sm:w-full max-sm:whitespace-normal", task.done && "text-ink-2 line-through")}>
            {task.text}
          </button>
        ) : (
          <input
            autoFocus
            aria-label="Task"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onBlur={keep}
            onKeyDown={(event) => {
              if (event.key === "Enter") keep()
              if (event.key !== "Escape") return
              event.preventDefault()
              event.stopPropagation()
              setText(null)
            }}
            className={cn(field, "h-8 flex-1")}
          />
        )}
        {about && <RecordChip object={about.object} record={about.record} />}
      </div>
      {can.task && (
        <>
          {choose(
            DUE,
            task.due ?? null,
            <button type="button" aria-label={task.due ? `Due ${say(task.due, DUE, book)}` : "Set a due date"} className={cn(small, late && "text-danger-ink hover:text-danger-ink")}>
              <CalendarIcon play="none" size={14} />
              {task.due && (task.due === today ? "Today" : SHORT.format(fromDay(task.due)))}
            </button>
          )}
          {choose(
            WHO,
            task.who,
            <button type="button" aria-label={`${who?.name ?? "Nobody"} does it`} className={small}>
              {who ? <Face person={who} size={20} /> : <UserIcon play="none" size={14} />}
            </button>
          )}
        </>
      )}
      {can.dropTask && (
        <button type="button" aria-label={`Delete ${task.text}`} onClick={() => dropTask(task)} className={cn(tiny, "opacity-0 group-hover/task:opacity-100 focus-visible:opacity-100 max-lg:opacity-100")}>
          <TrashIcon play="none" size={14} />
        </button>
      )}
    </li>
  )
}

/* ----------------------------------------------------------- the windows -- */

const FORM: Record<CrmObject, string[]> = { companies: ["domain", "categories", "owner"], people: ["email", "company", "job"], deals: ["company", "stage", "amount", "owner"] }
const sheet = cn(
  look,
  "mt-[134px] flex max-h-[calc(100dvh-160px)] gap-0 overflow-hidden rounded-[13px] border-line-strong bg-surface p-0 text-ink shadow-(--elev-pop) max-sm:mt-3 max-sm:max-h-[calc(100dvh-1.5rem)] max-sm:max-w-[calc(100%-1.5rem)]",
  type
)

function WindowBar({ icon, title, onClose, children }: { icon: React.ReactNode; title: React.ReactNode; onClose: () => void; children?: React.ReactNode }) {
  return (
    <div className="flex h-[41px] shrink-0 items-center gap-2 border-b border-line ps-3.5 pe-2 text-[13px] max-sm:h-12 [&>svg]:size-4">
      {icon}
      <span className="min-w-0 flex-1 truncate">{title}</span>
      {children}
      <button type="button" aria-label="Close" onClick={onClose} className={tiny}>
        <XIcon size={14} />
      </button>
    </div>
  )
}

/** Makes a record, a task or a note, and changes a note. */
function CreateWindow({ preset, onClose, onCreate }: { preset: Preset; onClose: () => void; onCreate: (object: CrmObject, record: CrmRecord) => void }) {
  const book = useBook()
  const { me, can, stamp, saveTask, saveNote, dropNote } = useDesk()
  const { object, note } = preset
  const isRecord = isObject(object)
  const fields = isRecord ? FORM[object].map((id) => book.fields[object].find((f) => f.id === id)).filter((f) => !!f) : object === "tasks" ? [DUE, WHO] : NONE
  const word = isRecord ? WORDS[object][0] : object.slice(0, -1)
  const today = book.now === null ? null : localDay(new Date(book.now))
  const blank = (): Record<string, CrmValue> => ({ ...(object === "deals" && { stage: "lead" }), ...(object === "companies" || object === "deals" ? { owner: me.id } : {}), ...(object === "tasks" && { due: today, who: me.id }), ...preset.values })
  const [name, setName] = React.useState(note?.title ?? "")
  const [text, setText] = React.useState(note?.text ?? "")
  const [about, setAbout] = React.useState(preset.record ?? null)
  const [values, setValues] = React.useState(blank)
  const [more, setMore] = React.useState(false)
  const [tried, setTried] = React.useState(false)
  const title = React.useRef<HTMLInputElement>(null)
  const twin = isRecord && name.trim() ? book.lists[object].find((record) => record.name.toLowerCase() === name.trim().toLowerCase()) : undefined
  const aboutRecord = about ? book.of.get(about) : undefined

  function submit(event: React.FormEvent) {
    event.preventDefault()
    /* A form in a picker of this one sends its own event through here. */
    if (event.target !== event.currentTarget) return
    setTried(true)
    const words = name.trim()
    if (!words || (object === "notes" && !about)) return void title.current?.focus()
    if (isRecord) onCreate(object, { id: newId(object), name: words, values, createdAt: stamp(), byHand: Object.keys(values) })
    else if (object === "tasks") saveTask({ id: newId("task"), record: about, text: words, who: String(values.who ?? me.id), due: (values.due as string | null) ?? null })
    else saveNote(note ? { ...note, title: words, text } : { id: newId("note"), record: about as string, who: me.id, title: words, text, at: stamp() }, note)
    if (!more) return onClose()
    setName("")
    setText("")
    setTried(false)
    setValues(blank)
    title.current?.focus()
  }
  const label = "text-[12px] leading-4 tracking-[-0.12px] text-ink-2"

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent data-crm-clear="" data-density="comfortable" showCloseButton={false} className={cn(sheet, "sm:max-w-[640px]", isRecord && "sm:max-w-[806px]")} aria-describedby={undefined}>
        <DialogTitle className="sr-only">{note ? "Note" : `New ${word}`}</DialogTitle>
        <WindowBar icon={isRecord ? <Tile object={object} /> : object === "tasks" ? <ListChecksIcon play="none" /> : <FileIcon play="none" />} title={note ? `Note by ${book.members.find((one) => one.id === note.who)?.name ?? me.name}` : `New ${word}`} onClose={onClose} />
        <form
          onSubmit={submit}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey) && event.currentTarget.contains(event.target as Node)) event.currentTarget.requestSubmit()
          }}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto p-5 max-sm:p-4">
            <label className="grid gap-2">
              <span className={label}>{isRecord ? "Name" : object === "tasks" ? "What has to be done" : "Title"}</span>
              <input
                ref={title}
                autoFocus
                value={name}
                aria-invalid={(tried && !name.trim()) || undefined}
                aria-describedby={tried && !name.trim() ? "crm-name" : undefined}
                onChange={(event) => setName(event.target.value)}
                placeholder={isRecord ? `Name of the ${word}` : object === "tasks" ? "Send them the price list" : "What it is about"}
                className={cn(field, "h-[34px] max-sm:h-11")}
              />
              {tried && !name.trim() && (
                <span id="crm-name" role="alert" className="text-[13px] text-danger-ink">
                  Write {isRecord ? "a name" : object === "tasks" ? "what has to be done" : "a title"} first.
                </span>
              )}
              {twin && (
                <span role="status" className="text-[13px] text-ink-2">
                  There is already a {word} called {twin.name}.
                </span>
              )}
            </label>
            {object === "notes" && (
              <label className="grid gap-2">
                <span className={label}>Note</span>
                <textarea rows={9} value={text} onChange={(event) => setText(event.target.value)} placeholder="Write it down while you remember it" className={cn(field, "resize-none py-2 leading-[22px] font-normal")} />
              </label>
            )}
            {fields.length > 0 && (
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                {fields.map((f) => (
                  <div key={f.id} className="grid min-w-0 content-start gap-2">
                    <span id={`crm-${f.id}`} className={label}>
                      {f.name}
                    </span>
                    <FormField field={f} value={values[f.id] ?? null} onValue={(value) => setValues((old) => ({ ...old, [f.id]: value }))} />
                  </div>
                ))}
              </div>
            )}
            {!isRecord && !note && (
              <div className="grid gap-2">
                <span className={label}>About</span>
                <Popover>
                  <PopoverTrigger className={cn(field, "flex h-[34px] items-center gap-2 text-start max-sm:h-11", focusLine, tried && object === "notes" && !about && "border-danger")}>
                    {aboutRecord ? (
                      <>
                        <Mark object={aboutRecord.object} record={aboutRecord.record} />
                        <span className="truncate">{aboutRecord.record.name}</span>
                      </>
                    ) : (
                      <span className="text-ink-3">{object === "notes" ? "Choose a record" : "No record"}</span>
                    )}
                    <ChevronDownIcon play="none" size={12} className="ms-auto text-ink-2" />
                  </PopoverTrigger>
                  <PopoverContent align="start" data-density="comfortable" className={cn(pop, "w-[300px] overflow-hidden")} aria-label="About">
                    <Pick
                      label="Find a record..."
                      options={OBJECTS.flatMap((kind) => book.lists[kind].map((record) => ({ id: record.id, name: record.name, show: <Named object={kind} record={record} /> })))}
                      value={about ? [about] : NONE}
                      onPick={([id]) => setAbout(id ?? null)}
                    />
                  </PopoverContent>
                </Popover>
                {tried && object === "notes" && !about && (
                  <span role="alert" className="text-[13px] text-danger-ink">
                    Choose the record it is about.
                  </span>
                )}
              </div>
            )}
          </div>
          <footer className="flex min-h-[46px] shrink-0 items-center gap-2 border-t border-line bg-canvas px-3 max-sm:py-2.5">
            {!note && (
              <label className="flex items-center gap-2 text-[13px] text-ink-2 max-sm:min-h-10">
                <Checkbox checked={more} onCheckedChange={(on) => setMore(on === true)} />
                Create more
              </label>
            )}
            {note && can.dropNote && (
              <button
                type="button"
                onClick={() => {
                  dropNote(note)
                  onClose()
                }}
                className={cn(ghost, "text-danger-ink hover:text-danger-ink")}
              >
                Delete
              </button>
            )}
            <span className="ms-auto flex gap-2">
              <button type="button" onClick={onClose} className={cn(ghost, "gap-2")}>
                Cancel
                <Keys keys="Esc" className="max-sm:hidden" />
              </button>
              <button type="submit" className={cn(main, "gap-2")}>
                {note ? "Save" : `Create ${word}`}
                <CornerDownLeftIcon play="none" size={12} className="max-sm:hidden" />
              </button>
            </span>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  )
}

const focusLine = "focus-visible:border-brand focus-visible:shadow-[0_0_0_3px_var(--wash)] aria-expanded:border-brand"

/** One field of a form: a text field, or a button that opens its picker. */
function FormField({ field: f, value, onValue }: { field: CrmField; value: CrmValue; onValue: (value: CrmValue) => void }) {
  const book = useBook()
  const [text, setText] = React.useState(() => (isTyped(f) ? say(value, f, book, "full") : ""))
  const [open, setOpen] = React.useState(false)
  const next = isTyped(f) ? parse(text, f, book) : value
  const [left, setLeft] = React.useState(false)
  if (isTyped(f))
    return (
      <>
        <input
          aria-labelledby={`crm-${f.id}`}
          aria-invalid={(left && next === undefined) || undefined}
          value={text}
          placeholder={f.type === "link" ? "example.com" : f.type === "email" ? "name@example.com" : f.type === "money" ? "0" : ""}
          onChange={(event) => {
            setText(event.target.value)
            setLeft(false)
            onValue(parse(event.target.value, f, book) ?? null)
          }}
          onBlur={() => setLeft(true)}
          className={cn(field, "h-[34px] max-sm:h-11")}
        />
        {left && next === undefined && (
          <span role="alert" className="text-[13px] text-danger-ink">
            That is not {f.type === "email" ? "an email address" : f.type === "link" ? "an address of a site" : "a number"}, so it is left out.
          </span>
        )}
      </>
    )
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-labelledby={`crm-${f.id}`} className={cn(field, "flex h-[34px] items-center gap-2 overflow-hidden text-start max-sm:h-11", focusLine)}>
        {isSet(value) ? <Value field={f} value={value} most={3} still /> : <span className="truncate text-ink-3">Choose...</span>}
        <ChevronDownIcon play="none" size={12} className="ms-auto shrink-0 text-ink-2" />
      </PopoverTrigger>
      <PopoverContent align="start" data-density="comfortable" className={cn(pop, "w-[290px] overflow-hidden", f.type === "date" && "w-auto")} aria-label={f.name}>
        <ValueForm field={f} value={value} onValue={onValue} onDone={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  )
}

/** Finds a record or does something, from anywhere. */
function CommandWindow({
  open,
  here,
  page,
  links,
  onClose,
  onGo,
  onKeys,
  onNavigate,
}: {
  open: boolean
  here?: { object: CrmObject; record: CrmRecord }
  page: CrmPage
  links: CrmLink[]
  onClose: () => void
  onGo: (page: CrmPage) => void
  onKeys: () => void
  onNavigate?: (href: string) => void
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent data-crm-clear="" data-density="comfortable" showCloseButton={false} className={cn(sheet, "sm:max-w-[640px]")} aria-describedby={undefined} onCloseAutoFocus={(event) => document.querySelector("[data-crm-mail], [data-crm-title]:focus") && event.preventDefault()}>
        <DialogTitle className="sr-only">Search and quick actions</DialogTitle>
        <CommandInside here={here} page={page} links={links} onClose={onClose} onGo={onGo} onKeys={onKeys} onNavigate={onNavigate} />
      </DialogContent>
    </Dialog>
  )
}

type Action = { id: string; name: string; icon: React.ReactNode; keys?: string; run: () => void }

function CommandInside({ here, page, links, onClose, onGo, onKeys, onNavigate }: Omit<React.ComponentProps<typeof CommandWindow>, "open">) {
  const book = useBook()
  const { can, open, start, compose, remove, update } = useDesk()
  const [text, setText] = React.useState("")
  const find = text.trim().toLowerCase()
  const fits = (name: string) => name.toLowerCase().includes(find)
  const about = here?.record
  const context: Action[] = !here || !about ? [] : [
    ...(can.mail ? [{ id: "mail", name: `Compose an email to ${about.name}`, icon: <MailIcon />, keys: "C", run: () => compose({ record: about.id, to: mailTo(about.id, book.lists.people, book.lists.deals) }) }] : []),
    ...(can.note ? [{ id: "note", name: `Write a note about ${about.name}`, icon: <FileIcon />, keys: "N", run: () => start({ object: "notes", record: about.id }) }] : []),
    ...(can.task ? [{ id: "task", name: `Add a task for ${about.name}`, icon: <ListChecksIcon />, keys: "T", run: () => start({ object: "tasks", record: about.id }) }] : []),
    ...(can.update ? [{ id: "star", name: about.star ? "Remove from favorites" : "Add to favorites", icon: <StarIcon />, run: () => update(here.object, [about.id], { star: !about.star }) }] : []),
    ...(can.remove ? [{ id: "remove", name: `Delete ${about.name}`, icon: <TrashIcon />, run: () => remove(here.object, [about.id]) }] : []),
  ]
  const make: Action[] = [
    ...(can.create ? OBJECTS.map((object) => ({ id: `new-${object}`, name: `Create ${WORDS[object][0]}`, icon: <Tile object={object} />, run: () => start({ object }) })) : []),
    ...(can.mail && !here ? [{ id: "write", name: "Compose email", icon: <MailIcon />, keys: "C", run: () => compose() }] : []),
    ...(can.task && !here ? [{ id: "todo", name: "Create task", icon: <ListChecksIcon />, keys: "T", run: () => start({ object: "tasks" }) }] : []),
    ...(can.note && !here ? [{ id: "jot", name: "Create note", icon: <FileIcon />, keys: "N", run: () => start({ object: "notes" }) }] : []),
  ]
  const jump: Action[] = [
    ...OBJECTS.filter((object) => object !== page || here).map((object) => ({ id: object, name: `Go to ${WORDS[object][1].toLowerCase()}`, icon: <Tile object={object} />, keys: `G then ${object[0].toUpperCase()}`, run: () => onGo(object) })),
    { id: "tasks", name: "Go to tasks", icon: <ListChecksIcon />, keys: "G then T", run: () => onGo("tasks") },
    { id: "notes", name: "Go to notes", icon: <FileIcon />, keys: "G then N", run: () => onGo("notes") },
    { id: "emails", name: "Go to emails", icon: <MailIcon />, keys: "G then E", run: () => onGo("emails") },
    ...links.map((link) => ({ id: link.href, name: `Go to ${link.label.toLowerCase()}`, icon: link.icon, run: () => (onNavigate ? onNavigate(link.href) : window.location.assign(link.href)) })),
    { id: "keys", name: "Keyboard shortcuts", icon: <CommandIcon />, keys: "?", run: onKeys },
  ]
  /* Records first by a name that starts with it, then by any other word in them. */
  const found = find
    ? OBJECTS.map((object) => {
        const list = book.lists[object].filter((record) => fits(record.name) || fits(String(record.values.domain ?? record.values.email ?? "")))
        return [object, list.sort((a, b) => Number(b.name.toLowerCase().startsWith(find)) - Number(a.name.toLowerCase().startsWith(find))).slice(0, 5)] as const
      }).filter(([, list]) => list.length)
    : []
  const groups = ([[about?.name ?? "", context], ["Create", make], ["Go to", jump]] as [string, Action[]][]).map(([name, actions]) => [name, actions.filter((action) => fits(action.name))] as const).filter(([, actions]) => actions.length)

  return (
    <Command label="Search and quick actions" shouldFilter={false} className="bg-surface">
      <CommandInput value={text} onValueChange={setText} placeholder="Search records, or type what you want to do..." />
      <CommandList className="h-auto max-h-[380px] p-1.5 [&_[cmdk-item]]:min-h-[34px] max-sm:[&_[cmdk-item]]:min-h-11">
        <CommandEmpty>Nothing matches {text}</CommandEmpty>
        {found.map(([object, list]) => (
          <CommandGroup key={object} heading={WORDS[object][1]}>
            {list.map((record) => (
              <CommandItem key={record.id} value={record.id} onSelect={() => open(object, record.id)}>
                <Named object={object} record={record} />
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
        {groups.map(([name, actions]) => (
          <CommandGroup key={name} heading={name}>
            {actions.map((action) => (
              <CommandItem
                key={action.id}
                value={`do-${action.id}`}
                onSelect={() => {
                  onClose()
                  action.run()
                }}
              >
                {action.icon}
                <span className="truncate">{action.name}</span>
                {action.keys && <Keys keys={action.keys} className="ms-auto max-sm:hidden" />}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  )
}

function KeysWindow({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent data-density="comfortable" showCloseButton={false} className={cn(sheet, "mt-auto sm:max-w-[760px]")} aria-describedby={undefined}>
        <DialogTitle className="sr-only">Keyboard shortcuts</DialogTitle>
        <WindowBar icon={<CommandIcon play="none" />} title="Keyboard shortcuts" onClose={onClose} />
        <div className="grid grid-cols-2 gap-x-10 gap-y-6 overflow-y-auto p-5 max-sm:grid-cols-1">
          {KEYS.map((group) => (
            <section key={group.title} className="last:row-start-2 max-sm:last:row-start-auto">
              <h3 className="mb-1.5 text-[12px] text-ink-2">{group.title}</h3>
              <dl>
                {group.rows.map(([keys, does]) => (
                  <div key={keys} className="flex min-h-8 items-center justify-between gap-4 border-b border-line">
                    <dt>{does}</dt>
                    <dd>
                      <Keys keys={keys} />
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

/** The email window. It lies over the page, which stays usable under it. */
function Compose({ draft, small, onDraft, onSmall, onClose, onSend }: { draft: CrmDraft; small: boolean; onDraft: (draft: CrmDraft) => void; onSmall: (small: boolean) => void; onClose: () => void; onSend: (email: CrmEmail) => void }) {
  const book = useBook()
  const { me, stamp } = useDesk()
  const [copies, setCopies] = React.useState(!!draft.cc?.length)
  const [tried, setTried] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)
  const about = draft.record ? book.of.get(draft.record) : undefined
  const patch = (next: Partial<CrmDraft>) => onDraft({ ...draft, ...next })
  const person = (email: string) => ({ email, name: book.lists.people.find((one) => one.values.email === email)?.name })

  /* First the field that is still empty. */
  React.useEffect(() => {
    if (!small) box.current?.querySelector<HTMLElement>(draft.to.length ? "[data-subject]" : "input")?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [small])

  function send() {
    setTried(true)
    if (!draft.to.length) return void box.current?.querySelector("input")?.focus()
    if (!draft.text.trim()) return void box.current?.querySelector("textarea")?.focus()
    const first = book.lists.people.find((one) => one.values.email === draft.to[0])
    onSend({ id: newId("email"), record: draft.record ?? String(first?.values.company ?? first?.id ?? ""), from: { name: me.name, email: me.email ?? "" }, to: draft.to.map(person), cc: draft.cc?.map(person), subject: draft.subject.trim(), text: draft.text.trim(), at: stamp() })
  }
  if (small)
    return (
      <div data-crm-mail="" className="absolute end-4 bottom-0 z-40 flex h-11 w-[300px] max-w-[calc(100%-2rem)] items-center rounded-t-[13px] border border-b-0 border-line-strong bg-surface ps-3 pe-2 shadow-(--elev-pop)">
        <button type="button" onClick={() => onSmall(false)} className="flex h-full min-w-0 flex-1 items-center gap-2 text-start focus-ring-inset">
          <MailIcon play="none" size={14} className="shrink-0 text-ink-2" />
          <span className="truncate">{draft.subject || "New email"}</span>
        </button>
        <button type="button" aria-label="Throw the email away" onClick={onClose} className={tiny}>
          <XIcon size={14} />
        </button>
      </div>
    )
  return (
    <div
      ref={box}
      role="dialog"
      aria-label="New email"
      data-crm-mail=""
      data-crm-moves=""
      onKeyDown={(event) => {
        if (event.defaultPrevented) return
        if (event.key === "Escape") {
          event.preventDefault()
          onSmall(true)
        }
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          send()
        }
      }}
      className="absolute inset-x-0 top-[134px] z-40 mx-auto flex h-[629px] max-h-[calc(100%-150px)] w-[806px] max-w-[calc(100%-2rem)] animate-[crm-mail_200ms_cubic-bezier(0.22,1,0.36,1)] flex-col overflow-hidden rounded-[13px] border border-line-strong bg-surface shadow-(--elev-pop) max-sm:inset-0 max-sm:h-full max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none max-sm:border-0"
    >
      <WindowBar icon={<MailIcon play="none" />} title={about ? <>New email about {about.record.name}</> : "New email"} onClose={onClose}>
        <Tip label="Make it small" keys="Esc">
          <button type="button" aria-label="Make it small" onClick={() => onSmall(true)} className={tiny}>
            <MinusIcon size={14} />
          </button>
        </Tip>
      </WindowBar>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 max-sm:px-4">
        <div className="flex h-[41px] shrink-0 items-center gap-2 border-b border-line text-ink-2">
          From
          <span className={cn(chip, "ps-[3px] text-ink")}>
            <Face person={me} size={16} />
            <span className="truncate">{me.email ?? me.name}</span>
          </span>
        </div>
        <div className="flex min-h-[41px] shrink-0 items-start gap-2 border-b border-line">
          <Recipients label="To" value={draft.to} onValue={(to) => patch({ to })} />
          {!copies && (
            <button type="button" onClick={() => setCopies(true)} className={cn(ghost, "mt-1.5 text-[13px]")}>
              Add Cc
            </button>
          )}
        </div>
        {tried && !draft.to.length && (
          <p role="alert" className="pt-1.5 text-[13px] text-danger-ink">
            Add somebody to send it to.
          </p>
        )}
        {copies && (
          <div className="flex min-h-[41px] shrink-0 items-start border-b border-line">
            <Recipients label="Cc" value={draft.cc ?? NONE} onValue={(cc) => patch({ cc })} />
          </div>
        )}
        <input data-subject="" aria-label="Subject" placeholder="Subject" value={draft.subject} onChange={(event) => patch({ subject: event.target.value })} className={cn("h-[41px] shrink-0 border-b border-line bg-transparent text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]", type)} />
        <textarea
          aria-label="Message"
          placeholder="Write your email..."
          value={draft.text}
          onChange={(event) => patch({ text: event.target.value })}
          className="min-h-[160px] flex-1 resize-none bg-transparent py-4 text-[14px] leading-6 font-normal outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]"
        />
        {tried && !draft.text.trim() && draft.to.length > 0 && (
          <p role="alert" className="pb-2 text-[13px] text-danger-ink">
            Write something first.
          </p>
        )}
      </div>
      <footer className="flex h-[46px] shrink-0 items-center gap-2 border-t border-line bg-canvas px-3 max-sm:h-16">
        <Tip label="Throw it away">
          <button type="button" aria-label="Throw the email away" onClick={onClose} className={tiny}>
            <TrashIcon size={14} />
          </button>
        </Tip>
        <Keys keys="⌘ ↵" className="ms-auto max-sm:hidden" />
        <button type="button" onClick={send} className={cn(main, "max-sm:ms-auto")}>
          Send
          <SendIcon size={14} />
        </button>
      </footer>
    </div>
  )
}

/** Addresses as chips, with the people it knows under the field. */
function Recipients({ label, value, onValue }: { label: string; value: string[]; onValue: (emails: string[]) => void }) {
  const book = useBook()
  const [text, setText] = React.useState("")
  const [at, setAt] = React.useState(0)
  const [shut, setShut] = React.useState(false)
  const id = React.useId()
  const find = text.trim().toLowerCase()
  const people = find && !shut ? book.lists.people.filter((one) => isSet(one.values.email) && !value.includes(String(one.values.email)) && `${one.name} ${one.values.email}`.toLowerCase().includes(find)).slice(0, 5) : NONE
  const add = (email: string) => {
    onValue([...value, email])
    setText("")
    setAt(0)
  }
  return (
    <div className="relative flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-[9px]">
      <span className="pe-1 text-ink-2">{label}</span>
      {value.map((email) => {
        const person = book.lists.people.find((one) => one.values.email === email)
        return (
          <span key={email} className={cn(chip, "ps-[3px] pe-0.5")}>
            <Face person={personOf(book, email)} size={16} />
            <span className="truncate">{person?.name ?? email}</span>
            <button type="button" aria-label={`Remove ${person?.name ?? email}`} onClick={() => onValue(value.filter((one) => one !== email))} className="relative grid size-4 place-items-center rounded text-ink-2 focus-ring hover:text-ink max-sm:after:absolute max-sm:after:-inset-2.5">
              <XIcon play="none" size={12} />
            </button>
          </span>
        )
      })}
      <input
        role="combobox"
        aria-label={label}
        aria-expanded={people.length > 0}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={people.length ? `${id}-${at}` : undefined}
        value={text}
        placeholder={value.length ? "" : "Name or email address"}
        onChange={(event) => {
          setText(event.target.value)
          setAt(0)
          setShut(false)
        }}
        onBlur={() => EMAIL.test(text.trim()) && add(text.trim())}
        onKeyDown={(event) => {
          const typed = text.trim().replace(/,$/, "")
          if (event.key === "Backspace" && !text) return onValue(value.slice(0, -1))
          if (event.key === "Escape" && people.length) {
            event.preventDefault()
            return setShut(true)
          }
          if (people.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault()
            return setAt((at + (event.key === "ArrowDown" ? 1 : people.length - 1)) % people.length)
          }
          if (!["Enter", ",", "Tab"].includes(event.key) || !typed || event.metaKey || event.ctrlKey) return
          const picked = people[at]?.values.email
          if (!picked && !EMAIL.test(typed)) return void (event.key === "Enter" && event.preventDefault())
          event.preventDefault()
          add(picked ? String(picked) : typed)
        }}
        className={cn("h-[22px] min-w-[140px] flex-1 bg-transparent text-ink outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 max-sm:text-[16px]", type)}
      />
      {people.length > 0 && (
        <ul id={id} role="listbox" aria-label="People" className="absolute start-6 top-full z-10 mt-1 w-[294px] max-w-full rounded-[11px] border border-line-strong bg-surface p-1 shadow-(--elev-pop)">
          {people.map((one, n) => (
            <li
              key={one.id}
              id={`${id}-${n}`}
              role="option"
              aria-selected={n === at}
              /* Before the field loses the focus, or the list would be gone. */
              onPointerDown={(event) => {
                event.preventDefault()
                add(String(one.values.email))
              }}
              onPointerMove={() => setAt(n)}
              className={cn("flex h-[45px] cursor-default items-center gap-2.5 rounded-lg px-2", n === at && "bg-hover")}
            >
              <Face person={one} size={24} />
              <span className="min-w-0 leading-[18px]">
                <span className="block truncate">{one.name}</span>
                <span className="block truncate text-[13px] text-ink-2">{one.values.email}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ small parts -- */

function Blank({ title, text, art = false, role, children }: { title: string; text: string; art?: boolean; role?: "alert"; children?: React.ReactNode }) {
  return (
    <div role={role} data-crm-moves="" className="flex min-h-0 flex-1 animate-[crm-in_200ms_ease-out] flex-col items-center justify-center gap-2 overflow-y-auto p-6 text-center">
      {art && (
        <svg aria-hidden width="168" height="134" viewBox="0 0 168 134" fill="none" className="mb-3 text-line-strong">
          <path d="M34 0v134M134 0v134M0 17h168M0 117h168" stroke="currentColor" strokeDasharray="3 4" />
          <rect x="48" y="33" width="72" height="68" rx="10" className="fill-surface" stroke="currentColor" strokeWidth="1.5" />
          <rect x="58" y="44" width="14" height="14" rx="4" className="fill-brand" />
          <path d="M80 51h28M58 70h50M58 80h36M58 90h22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}
      <h2 className="text-[20px] leading-7 font-semibold tracking-[-0.4px]">{title}</h2>
      <p className="max-w-[380px] font-normal text-balance text-ink-2">{text}</p>
      {children && <div className="mt-3 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  )
}

const bone = "animate-pulse rounded-md bg-fill motion-reduce:animate-none"

/** The page while it loads, in the shape it will have. */
function Bones({ columns, width, layout }: { columns: Column[]; width: number; layout: "table" | "board" | "list" }) {
  const wide = (n: number, col: number) => `${38 + ((n * 23 + col * 31) % 45)}%`
  return (
    <div role="status" aria-label="Loading" className="min-h-0 flex-1 overflow-hidden">
      {layout === "board" ? (
        <div className="flex h-full gap-2 px-3 pt-3 pb-10">
          {[3, 2, 2, 1, 1].map((cards, n) => (
            <div key={n} className="flex w-[267px] shrink-0 flex-col gap-2 rounded-xl bg-canvas p-2.5">
              <div className={cn(bone, "my-3 ms-2 h-3.5 w-24")} />
              {Array.from({ length: cards }, (_, i) => (
                <div key={i} className="grid h-[178px] content-start gap-4 rounded-xl border border-line bg-surface p-4">
                  {[70, 50, 40, 60].map((part) => (
                    <div key={part} style={{ width: `${part}%` }} className={cn(bone, "h-3.5")} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        Array.from({ length: layout === "list" ? 10 : 20 }, (_, n) => (
          <div key={n} className={cn("flex w-max min-w-full border-b border-line", layout === "list" ? "h-[68px] items-center gap-3 px-4" : n ? "h-9" : "h-[39px]")}>
            {layout === "list" ? (
              <>
                <div className={cn(bone, "size-8 rounded-lg")} />
                <div className="grid flex-1 gap-2.5">
                  <div style={{ width: wide(n, 0) }} className={cn(bone, "h-3.5")} />
                  <div style={{ width: wide(n, 1) }} className={cn(bone, "h-3")} />
                </div>
              </>
            ) : (
              [width, ...columns.map((column) => column.width)].map((size, col) => (
                <div key={col} style={{ width: size }} className={cn("flex shrink-0 items-center gap-2.5 border-e border-line", col ? "px-3" : "px-5")}>
                  {!col && <div className={cn(bone, "size-4 rounded-[5px]")} />}
                  <div style={{ width: wide(n, col) }} className={cn(bone, "h-3")} />
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  )
}

function Tip({ label, keys, children }: { label: string; keys?: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      {/* A menu that closes gives the focus back to its button. That must not bring the words up again. */}
      <TooltipTrigger asChild onFocus={(event) => !event.currentTarget.matches(":focus-visible") && event.preventDefault()}>
        {children}
      </TooltipTrigger>
      <TooltipContent data-density="comfortable" className={cn(look, "text-[12px] max-sm:hidden")}>
        {label}
        {keys && <Keys keys={keys} className="[&_kbd]:border-page/25 [&_kbd]:bg-transparent [&_kbd]:text-page" />}
      </TooltipContent>
    </Tooltip>
  )
}

/** "⌘ K" as keys. Words between them, such as "then", stay words. */
function Keys({ keys, className }: { keys: string; className?: string }) {
  const mac = React.useSyncExternalStore(never, onMac, () => true)
  return (
    <span className={cn("flex items-center gap-1 text-[12px] text-ink-2", className)}>
      {keys.split(" ").map((key, n) =>
        /^(then|or|and|an?|arrow|Any|letter)$/.test(key) ? (
          <span key={n}>{key}</span>
        ) : (
          <kbd key={n} className="grid h-[18px] min-w-[18px] place-items-center rounded-[5px] border border-line-strong bg-canvas px-1 font-[inherit] text-[11px] leading-none">
            {mac ? key : (OTHER_KEYS[key.replace(",", "")] ?? key)}
          </kbd>
        )
      )}
    </span>
  )
}
const OTHER_KEYS: Record<string, string> = { "⌘": "Ctrl", "⌥": "Alt", "⇧": "Shift", "↵": "Enter", "⌫": "Del" }

function Count({ children }: { children: React.ReactNode }) {
  return <span className="grid h-4 min-w-4 place-items-center rounded-[5px] border border-line-strong bg-fill px-1 text-[11px] leading-none text-ink-2 tabular-nums">{children}</span>
}

/** How long ago, with the date when the pointer rests on it. */
function Ago({ at, className }: { at: string; className?: string }) {
  const { now } = useBook()
  return (
    <time dateTime={at} title={formatDate(at, LONG)} className={cn("font-medium text-ink-2", className)}>
      {ago(at, now)}
    </time>
  )
}

function Face({ person, size }: { person: { id: string; name: string; color?: string }; size: number }) {
  const letters = initials(person.name)
  return (
    <span aria-hidden style={{ width: size, height: size, fontSize: Math.max(8, Math.round(size * 0.42)), background: person.color ?? pickOf(FACES, person.id) }} className="grid shrink-0 place-items-center rounded-full leading-none font-semibold tracking-normal text-white">
      {size < 20 ? letters.slice(0, 1) : letters}
    </span>
  )
}

/** Who has this address: a member, somebody in People, or only the address. */
function personOf(book: Book, email: string, name = email): { id: string; name: string; color?: string } {
  return book.members.find((one) => one.email === email) ?? book.lists.people.find((one) => one.values.email === email) ?? { id: email, name }
}

/** The mark of a record: the one the app gave, a face, or its first letter. */
function Mark({ object, record, size = 16 }: { object: CrmObject; record: CrmRecord; size?: number }) {
  const given = useBook().marks[record.id]
  if (object === "people" && !given) return <Face person={record} size={size} />
  if (object === "deals" && !given) return size > 16 ? <Tile object="deals" size={size} /> : <DealGlyph />
  return (
    <span aria-hidden style={{ width: size, height: size, ...(!given && { background: pickOf(FACES, record.id), fontSize: size * 0.6 }) }} className="grid shrink-0 place-items-center overflow-hidden rounded-[30%] leading-none font-semibold text-white [&>svg]:size-full">
      {given ?? initials(record.name).slice(0, 1)}
    </span>
  )
}

function Named({ object, record }: { object: CrmObject; record: CrmRecord }) {
  const under = String(record.values.domain ?? record.values.email ?? "")
  return (
    <>
      <Mark object={object} record={record} />
      <span className="truncate">{record.name}</span>
      {under && <span className="truncate text-ink-3">{under}</span>}
    </>
  )
}

/** The coloured tile of a kind of record. */
function Tile({ object, size = 16, className }: { object: CrmObject; size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 16 16" fill="none" className={cn("shrink-0", className)}>
      <rect width="16" height="16" rx="4.8" fill={TILES[object]} />
      {object === "companies" && (
        <g fill="#fff">
          <path d="M5.4 4h5.2c.5 0 .9.4.9.9V12h-2.6v-1.6H7.1V12H4.5V4.9c0-.5.4-.9.9-.9Z" />
          <path d="M6.4 5.9h1v1h-1zM8.6 5.9h1v1h-1zM6.4 7.9h1v1h-1zM8.6 7.9h1v1h-1z" fill={TILES.companies} />
        </g>
      )}
      {object === "people" && (
        <g fill="#fff">
          <circle cx="8" cy="5.9" r="2" />
          <path d="M4.2 12c0-2 1.7-3.1 3.8-3.1s3.8 1.1 3.8 3.1Z" />
        </g>
      )}
      {object === "deals" && (
        <>
          <rect x="4" y="4" width="8" height="8" rx="2.2" fill="#fff" />
          <path d="M9.3 6.7c-.3-.4-.7-.6-1.3-.6-.7 0-1.2.3-1.2.9 0 1.3 2.5.6 2.5 2 0 .6-.5.9-1.3.9-.6 0-1.1-.2-1.4-.6M8 5.4v5.2" stroke={TILES.deals} strokeWidth=".9" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

function DealGlyph() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-ink-2">
      <rect x="2" y="2" width="12" height="12" rx="3.6" fill="currentColor" />
      <path d="M9.6 6.4C9.3 5.9 8.8 5.6 8 5.6c-.9 0-1.6.4-1.6 1.2 0 1.6 3.3.8 3.3 2.5 0 .8-.7 1.2-1.7 1.2-.8 0-1.4-.3-1.8-.8M8 4.6v6.8" className="stroke-surface" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function ViewGlyph({ layout }: { layout: CrmView["layout"] }) {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="size-3.5 shrink-0">
      <rect width="14" height="14" rx="3.6" fill={layout === "board" ? "#ee7a1c" : "#17a968"} />
      {layout === "board" ? <path d="M3.4 3.2h2.9v7.4H3.4zM7.7 3.2h2.9v4.6H7.7z" fill="#fff" /> : <path d="M3.2 3.2h3.2v3.2H3.2zM7.6 3.2h3.2v3.2H7.6zM3.2 7.6h3.2v3.2H3.2zM7.6 7.6h3.2v3.2H7.6z" fill="#fff" />}
    </svg>
  )
}

function SortGlyph() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M1.5 3.5h9M1.5 7h5.5M1.5 10.5h3.5M10.5 6.5v5M8.6 9.8l1.9 1.9 1.9-1.9" />
    </svg>
  )
}

/** Nobody can type in this column. */
function LockGlyph() {
  return (
    <svg role="img" aria-label="Cannot be changed" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 2l10 10M7.6 4.3l1.9-1.9a1.4 1.4 0 0 1 2 2L9.6 6.3M6.2 5.7 2.9 9 2 12l3-.9 3.3-3.3" />
    </svg>
  )
}

function SourceGlyph({ source }: { source: "lookup" | "mail" }) {
  return source === "lookup" ? <SparklesIcon play="none" variant="solid" aria-label="Looked up for you" className="text-(--found)!" /> : <ZapIcon play="none" aria-label="Kept up to date from emails" />
}

function FieldName({ field: f }: { field: CrmField }) {
  return (
    <>
      {iconOf(f)}
      <span className="truncate">{f.name}</span>
    </>
  )
}

/* --------------------------------------------------------------- helpers -- */

const TYPE_ICONS: Record<CrmType, React.ReactNode> = {
  text: <TypeIcon size={14} />,
  number: <HashIcon size={14} />,
  money: <DollarSignIcon size={14} />,
  date: <CalendarIcon size={14} />,
  select: <TagIcon size={14} />,
  tags: <TagIcon size={14} />,
  member: <UserIcon size={14} />,
  link: <LinkIcon size={14} />,
  email: <AtSignIcon size={14} />,
  phone: <PhoneIcon size={14} />,
  company: <BuildingIcon size={14} />,
  team: <UsersIcon size={14} />,
}
const iconOf = (f: CrmField) => f.icon ?? TYPE_ICONS[f.type]
const MADE: CrmField = { id: "createdAt", name: "Created", type: "date", icon: <ClockIcon size={14} />, readOnly: true, width: 160 }
const NAME: CrmField = { id: "name", name: "Name", type: "text", icon: <TypeIcon size={14} />, width: 250 }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DAY = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" })
const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" })
const LONG = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" })
const COUNT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })
const EXACT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 })

/** A field somebody types in. The others are chosen from a list or a calendar. */
const isTyped = (f: CrmField) => ["text", "number", "money", "link", "email", "phone"].includes(f.type)
const isObject = (page: string): page is CrmObject => page in WORDS
const isSet = (value: CrmValue | undefined): value is string | number | string[] => value !== null && value !== undefined && value !== "" && !(Array.isArray(value) && !value.length)
const isDays = (test: string) => test === "last" || test === "older"
const isTyping = (at: EventTarget | null) => at instanceof HTMLElement && !!at.closest("input, textarea, select, [contenteditable=true]")
/** The day as the reader's own midnight, so no time zone moves it. */
const fromDay = (day: string) => (day.length > 10 ? new Date(day) : new Date(`${day}T00:00:00`))
const byName = (_: string, search: string, keywords?: string[]) => (keywords?.join(" ").toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0)
/** The search field of a small list: no icon, and as high as a row. */
const plainFind = "bg-surface [&_[data-slot=command-input-wrapper]]:h-[38px] [&_[data-slot=command-input-wrapper]]:px-3 [&_[data-slot=command-input-wrapper]>svg]:hidden [&_input]:text-[14px] max-sm:[&_[data-slot=command-input-wrapper]]:h-11 max-sm:[&_input]:text-[16px]"

/** The same one for the same id, on the server too. */
const pickOf = (list: string[], id: string) => list[[...id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) >>> 0, 7) % list.length]
const moved = <T,>(list: T[], from: number, to: number) => {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}
const cellAt = (box: HTMLElement | null, { row, col }: Spot) => box?.querySelector<HTMLElement>(row === HEAD ? `[data-row="${HEAD}"] > [data-col="${col}"] button[aria-haspopup]` : `[data-row="${CSS.escape(row)}"] > [data-col="${col}"]`)

/** Who to write to about a record: a person, or the first one of the company. */
function mailTo(id: string | undefined, people: CrmRecord[] = NONE, deals: CrmRecord[] = NONE): string[] {
  const company = deals.find((deal) => deal.id === id)?.values.company ?? id
  const person = people.find((one) => one.id === id) ?? people.find((one) => company && one.values.company === company && isSet(one.values.email))
  return isSet(person?.values.email) ? [String(person?.values.email)] : []
}

function makeBook({
  now,
  currency,
  fields,
  members,
  marks,
  companies,
  people,
  deals,
  emails,
  comments,
}: Pick<Book, "now" | "currency" | "fields" | "members" | "marks"> & Record<CrmObject, CrmRecord[]> & { emails: CrmEmail[]; comments: CrmComment[] }): Book {
  const lists = { companies, people, deals }
  const of = new Map(OBJECTS.flatMap((object) => lists[object].map((record) => [record.id, { object, record }] as const)))
  const group = <T,>(items: T[], ids: (item: T) => (string | undefined)[]) => {
    const map = new Map<string, T[]>()
    for (const item of items) for (const id of new Set(ids(item))) if (id) map.set(id, [...(map.get(id) ?? []), item])
    return map
  }
  const company = (record: CrmRecord) => [record.values.company ? String(record.values.company) : undefined]
  const byEmail = new Map(people.map((person) => [person.values.email, person]))
  const talk = new Map<string, number>()
  for (const { record } of comments) talk.set(record, (talk.get(record) ?? 0) + 1)
  const mail = group([...emails].sort((a, b) => b.at.localeCompare(a.at)), (email) => {
    const with_ = [email.from, ...email.to, ...(email.cc ?? NONE)].map((one) => byEmail.get(one.email)).filter((one) => !!one)
    return [email.record, ...with_.flatMap((one) => [one.id, ...company(one)])]
  })
  return { now, currency, fields, members, marks, lists, of, team: group(people, company), deals: group(deals, company), mail, talk }
}

/** What a record has in a field. Some are worked out from the rest. */
function read(record: CrmRecord, f: CrmField, book: Book): CrmValue {
  if (f.id === "name") return record.name
  if (f.id === "createdAt") return record.createdAt
  if (f.type === "team") return (book.team.get(record.id) ?? NONE).map((person) => person.id)
  const value = record.values[f.id] ?? null
  if (f.id !== "last") return value
  const email = book.mail.get(record.id)?.[0]?.at
  return email && (!value || email > String(value)) ? email : value
}

/** A value in words. A cell can round it or shorten it, and "full" leaves nothing out, for a field, a copy or a file. */
function say(value: CrmValue, f: CrmField, book: Book, format: CrmFormat | undefined = f.format): string {
  if (!isSet(value)) return ""
  const ids = Array.isArray(value) ? value : [String(value)]
  switch (f.type) {
    case "tags":
    case "select":
      return ids.map((id) => f.options?.find((option) => option.id === id)?.name ?? "").filter(Boolean).join(", ")
    case "member":
      return ids.map((id) => book.members.find((one) => one.id === id)?.name ?? "").filter(Boolean).join(", ")
    case "company":
    case "team":
      return ids.map((id) => book.of.get(id)?.record.name ?? "").filter(Boolean).join(", ")
    case "money":
      return money(Number(value), book.currency, format === "short" ? { notation: "compact", maximumFractionDigits: 1 } : { minimumFractionDigits: 0 })
    case "number":
      return format === "full" ? writeNumber(EXACT.format(Number(value))) : COUNT.format(Number(value))
    case "date":
      return format === "ago" ? ago(String(value), book.now) : formatDate(fromDay(String(value)), DAY)
    case "link":
      return format === "full" ? String(value) : String(value).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    default:
      return String(value)
  }
}

/** Words back into a value. Null empties the field, undefined means they do not fit. */
function parse(text: string, f: CrmField, book: Book): CrmValue | undefined {
  const words = text.trim()
  if (!words) return null
  const byWord = (list: { id: string; name: string }[], word: string) => list.find((one) => one.name.toLowerCase() === word.trim().toLowerCase())?.id
  switch (f.type) {
    case "number":
    case "money": {
      const [, digits = words, size = "", rest = ""] = /^(.*\d[.,]?)\s*([km])(?!\p{L})(\D*)$/iu.exec(words) ?? []
      const unit = f.type === "money" ? minorUnits(book.currency) : 1
      /* "1.250m" is a bit more than a million. */
      const number = readNumberWithUnit(digits + rest, size ? 3 : Math.round(Math.log10(unit))) * ({ k: 1e3, m: 1e6 }[size.toLowerCase()] ?? 1)
      return Number.isNaN(number) ? undefined : f.type === "money" ? Math.round(number * unit) : number
    }
    case "date": {
      const day = new Date(/^\d{4}-\d\d-\d\d$/.test(words) ? `${words}T00:00:00` : words)
      return Number.isNaN(day.getTime()) ? undefined : localDay(day)
    }
    case "tags": {
      const ids = words.split(",").map((word) => byWord(f.options ?? NONE, word)).filter((id) => id !== undefined)
      return ids.length ? ids : undefined
    }
    case "select":
      return byWord(f.options ?? NONE, words)
    case "member":
      return byWord(book.members, words)
    case "company":
      return byWord(book.lists.companies, words)
    case "email":
      return EMAIL.test(words) ? words : undefined
    case "link":
      return /^(https?:\/\/)?[^\s/:]+\.[^\s:]+$/i.test(words) ? words : undefined
    case "phone":
      return words.replace(/\D/g, "").length > 4 ? words : undefined
    default:
      return words
  }
}

function hrefOf(f: CrmField, value: CrmValue) {
  if (f.type === "email") return `mailto:${value}`
  if (f.type === "phone") return `tel:${String(value).replace(/[^\d+]/g, "")}`
  if (f.type !== "link") return undefined
  return /^https?:\/\//i.test(String(value)) ? String(value) : `https://${value}`
}

function picksOf(f: CrmField, book: Book): PickOption[] {
  if (f.type === "member") return book.members.map((one) => ({ id: one.id, name: one.name, show: <><Face person={one} size={18} /><span className="truncate">{one.name}</span></> }))
  if (f.type === "company") return book.lists.companies.map((record) => ({ id: record.id, name: record.name, show: <Named object="companies" record={record} /> }))
  return (f.options ?? NONE).map((option) => ({ id: option.id, name: option.name, show: <Tag option={option} /> }))
}

function testsOf(f: CrmField): CrmTest[] {
  if (f.type === "date") return ["last", "older", "filled", "empty"]
  if (f.type === "number" || f.type === "money") return ["more", "less", "is", "filled", "empty"]
  if (isTyped(f)) return ["has", "is", "not", "filled", "empty"]
  if (f.type === "team") return ["filled", "empty"]
  return ["is", "not", ...(f.ordered ? (["less", "more"] as const) : NONE), "filled", "empty"]
}

function passes(value: CrmValue, filter: CrmFilter, f: CrmField, now: number | null): boolean {
  const { test, value: want } = filter
  if (test === "empty" || test === "filled") return isSet(value) === (test === "filled")
  /* A filter that is still being made lets everything through. */
  if (!isSet(want)) return true
  if (!isSet(value)) return test === "not"
  if (isDays(test)) {
    if (now === null) return true
    const days = (now - fromDay(String(value)).getTime()) / 86400000
    return test === "last" ? days <= Number(want) && days >= 0 : days > Number(want)
  }
  if (typeof value === "number") return test === "more" ? value > Number(want) : test === "less" ? value < Number(want) : value === Number(want)
  if (isTyped(f)) {
    const [has, asks] = [String(value).toLowerCase(), String(want).toLowerCase()]
    return test === "has" ? has.includes(asks) : (has === asks) === (test === "is")
  }
  const wants = [want].flat().map(String)
  const has = [value].flat()
  if (test === "less" || test === "more") {
    const at = (id: string) => f.options?.findIndex((option) => option.id === id) ?? -1
    return test === "less" ? at(has[0]) < at(wants[0]) : at(has[0]) > at(wants[0])
  }
  return has.some((id) => wants.includes(id)) === (test === "is")
}

/** What a list is put in order by. */
function rank(record: CrmRecord, f: CrmField, book: Book): string | number | null {
  const value = read(record, f, book)
  if (!isSet(value)) return null
  if (typeof value === "number") return value
  if (f.type === "date") return fromDay(String(value)).getTime()
  if (f.ordered) return f.options?.findIndex((option) => option.id === value) ?? null
  return say(value, f, book).toLowerCase()
}

/** The rows of a view: what passes its filters, in its order. What has no value comes last, both ways. */
function arrange(items: CrmRecord[], view: CrmView, fields: CrmField[], book: Book) {
  const every = new Map([NAME, ...fields, MADE].map((f) => [f.id, f]))
  const kept = items.filter((record) =>
    view.filters.every((filter) => {
      const f = every.get(filter.field)
      return !f || passes(read(record, f, book), filter, f, book.now)
    })
  )
  const sorts = view.sorts.flatMap(({ field: id, down }) => {
    const f = every.get(id)
    return f ? [{ keys: new Map(kept.map((record) => [record.id, rank(record, f, book)])), down }] : []
  })
  if (!sorts.length) return view.layout === "board" ? kept.map((record, n) => ({ record, at: record.order ?? n })).sort((a, b) => a.at - b.at).map(({ record }) => record) : kept
  return kept.sort((a, b) => {
    for (const { keys, down } of sorts) {
      const [x, y] = [keys.get(a.id) ?? null, keys.get(b.id) ?? null]
      if (x === y) continue
      if (x === null || y === null) return x === null ? 1 : -1
      const by = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))
      if (by) return down ? -by : by
    }
    return 0
  })
}

function columnsOf(view: CrmView, fields: CrmField[]): Column[] {
  return view.columns.flatMap((column) => {
    const f = fields.find((one) => one.id === column.field)
    return f ? [{ field: f, name: column.name ?? f.name, width: column.width ?? f.width ?? 180, format: column.format, sum: column.sum }] : []
  })
}

function total(sum: CrmSum, rows: CrmRecord[], f: CrmField, book: Book) {
  const values = rows.map((row) => read(row, f, book)).filter(isSet)
  if (sum === "count") return COUNT.format(rows.length)
  if (sum === "filled") return COUNT.format(values.length)
  if (sum === "empty") return COUNT.format(rows.length - values.length)
  if (sum === "percent") return `${rows.length ? Math.round((values.length / rows.length) * 100) : 0}%`
  if (f.type === "date") {
    const days = values.map(String).sort()
    return say(days.at(sum === "min" ? 0 : -1) ?? null, f, book) || "None"
  }
  const numbers = values.map(Number)
  const all = numbers.reduce((a, b) => a + b, 0)
  const result = sum === "sum" ? all : !numbers.length ? 0 : sum === "average" ? all / numbers.length : sum === "min" ? Math.min(...numbers) : Math.max(...numbers)
  return say(f.type === "money" ? Math.round(result) : result, f, book)
}

/** The change that would take this one back. */
function turned(record: CrmRecord, change: CrmChange): CrmChange {
  return {
    ...(change.name !== undefined && { name: record.name }),
    ...(change.star !== undefined && { star: !!record.star }),
    ...(change.order !== undefined && { order: record.order }),
    ...(change.values && { values: Object.fromEntries(Object.keys(change.values).map((id) => [id, record.values[id] ?? null])) }),
  }
}

/** Puts a change into the list. A value that was typed is not the app's own any more, unless `byHand` says how it was. */
function merge(ids: string[], change: CrmChange, byHand?: string[]) {
  return (list: CrmRecord[], idNow: (id: string) => string) => {
    const about = new Set(ids.map(idNow))
    return list.map((record) => {
      if (!about.has(record.id)) return record
      return { ...record, ...change, values: { ...record.values, ...change.values }, byHand: byHand ?? [...new Set([...(record.byHand ?? NONE), ...Object.keys(change.values ?? {})])] }
    })
  }
}

function asCsv(rows: CrmRecord[], columns: Column[], book: Book) {
  /* A value that starts like a formula would run in a sheet, so it gets a quote in front. */
  const cell = (text: string) => `"${(/^[=+@-]/.test(text) && !/^[+-]?[\d\s().-]+$/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`
  const lines = [["Name", ...columns.map((column) => column.name)], ...rows.map((row) => [row.name, ...columns.map((column) => say(read(row, column.field, book), column.field, book, "full"))])]
  return lines.map((line) => line.map(cell).join(",")).join("\n")
}

function download(name: string, text: string) {
  const link = document.createElement("a")
  link.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }))
  link.download = name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

function ago(at: string, now: number | null) {
  const time = fromDay(at)
  if (now === null || Number.isNaN(time.getTime())) return formatDate(time, DAY)
  const minutes = Math.round((now - time.getTime()) / 60000)
  if (minutes < -1440) return formatDate(time, DAY)
  if (minutes < 1) return "just now"
  const [count, unit] = minutes < 60 ? [minutes, "minute"] : minutes < 1440 ? [Math.round(minutes / 60), "hour"] : minutes < 43200 ? [Math.round(minutes / 1440), "day"] : minutes < 525600 ? [Math.max(1, Math.round(minutes / 43800)), "month"] : [Math.round(minutes / 525600), "year"]
  return `${count} ${unit}${count === 1 ? "" : "s"} ago`
}

/** The group of a moment in the activity. */
function spanOf(at: string, now: number | null) {
  const time = new Date(at)
  const days = now === null ? Infinity : (now - time.getTime()) / 86400000
  return days < 1 ? "Today" : days < 7 ? "This week" : days < 14 ? "Last week" : new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(time)
}

type Size = "phone" | "middle" | "wide"
const never = () => () => {}
const onMac = () => /Mac|iPhone|iPad/.test(navigator.platform)
const queries = ["(min-width: 1024px)", "(min-width: 640px)"]
function watchSize(onChange: () => void) {
  const all = queries.map((query) => window.matchMedia(query))
  all.forEach((one) => one.addEventListener("change", onChange))
  return () => all.forEach((one) => one.removeEventListener("change", onChange))
}
const sizeNow = (): Size => (window.matchMedia(queries[0]).matches ? "wide" : window.matchMedia(queries[1]).matches ? "middle" : "phone")
const useSize = () => React.useSyncExternalStore(watchSize, sizeNow, () => "wide" as Size)

function everyMinute(onChange: () => void) {
  const timer = window.setInterval(onChange, 60000)
  return () => window.clearInterval(timer)
}
const minuteNow = () => Math.floor(Date.now() / 60000) * 60000
/** The time in milliseconds, or null until the page runs: the server has another clock. */
function useClock(given?: string) {
  return React.useSyncExternalStore(given ? never : everyMinute, given ? () => Date.parse(given) : minuteNow, given ? () => Date.parse(given) : () => null)
}

export {
  CRM_FIELDS,
  RecordCrmScreen,
  type CrmChange,
  type CrmColumn,
  type CrmComment,
  type CrmDraft,
  type CrmEmail,
  type CrmEvent,
  type CrmField,
  type CrmFilter,
  type CrmFormat,
  type CrmLink,
  type CrmMember,
  type CrmNote,
  type CrmObject,
  type CrmOption,
  type CrmPage,
  type CrmPanel,
  type CrmPlace,
  type CrmRecord,
  type CrmSort,
  type CrmSum,
  type CrmTab,
  type CrmTask,
  type CrmTone,
  type CrmType,
  type CrmValue,
  type CrmView,
  type RecordCrmScreenProps,
}
