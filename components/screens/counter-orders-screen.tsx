"use client"

import "@fontsource-variable/inter"

import * as React from "react"
import { createPortal } from "react-dom"

import { followLink, initials, minorUnits, money, newId } from "@/lib/block-utils"
import { addItem, dropItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArchiveIcon } from "@/components/icons/archive"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { AtSignIcon } from "@/components/icons/at-sign"
import { CalendarIcon } from "@/components/icons/calendar"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleXIcon } from "@/components/icons/circle-x"
import { ColumnsIcon } from "@/components/icons/columns"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { FilterIcon } from "@/components/icons/filter"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { HashIcon } from "@/components/icons/hash"
import { ImageIcon } from "@/components/icons/image"
import { InboxIcon } from "@/components/icons/inbox"
import { MailIcon } from "@/components/icons/mail"
import { MenuIcon } from "@/components/icons/menu"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MoreIcon } from "@/components/icons/more"
import { PackageCheckIcon } from "@/components/icons/package-check"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { PrinterIcon } from "@/components/icons/printer"
import { ReceiptIcon } from "@/components/icons/receipt"
import { SearchIcon } from "@/components/icons/search"
import { SmileIcon } from "@/components/icons/smile"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TruckIcon } from "@/components/icons/truck"
import { UndoIcon } from "@/components/icons/undo"
import { XIcon } from "@/components/icons/x"
import { Checkbox } from "@/components/ui/checkbox"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * The orders of a shop: the list with its saved views, one order with what was
 * sent, paid and said about it, refunds, edits, and a new order. Every amount
 * on the screen comes from orderSums at the end of this file, so the list, the
 * order and the numbers at the top always agree.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. --bar is
 * the black top bar, --side the sidebar, --grey the quiet buttons, and the
 * pairs --wait, --owed, --done and --new are the badges.
 */
const look = [
  "[font-family:'Inter_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#f1f1f1] [--surface:#ffffff] [--popover:#ffffff] [--fill:#f1f1f1] [--field:#fdfdfd] [--hover:#f1f1f1] [--raised:#ffffff] [--head:#f7f7f7] [--row-over:#f7f7f7] [--row-on:#ebebeb]",
  "[--ink:#303030] [--ink-2:#616161] [--ink-3:#6b6b6b] [--line:#e3e3e3] [--line-soft:#ebebeb] [--line-strong:#cccccc] [--line-field:#8a8a8a] [--edge:#8a8a8a] [--switch-off:#8a8a8a]",
  "[--brand:#303030] [--brand-ink:#ffffff] [--focus:#005bd3] [--link:#005bd3] [--link-2:#004299] [--danger:#c70a24] [--danger-ink:#8e0b21] [--danger-fill:#c70a24]",
  "[--bar:#0a0a0a] [--bar-field:#232323] [--bar-line:#444444] [--bar-over:#303030] [--bar-ink:#e3e3e3] [--side:#ebebeb] [--side-on:#fafafa] [--side-over:#f1f1f1]",
  "[--grey:#e3e3e3] [--grey-2:#d4d4d4] [--grey-3:#cccccc] [--chip:rgb(0_0_0/0.06)] [--strong:#303030] [--strong-2:#1a1a1a] [--strong-ink:#ffffff]",
  "[--wait:#ffeb78] [--wait-ink:#4f4700] [--owed:#ffd6a4] [--owed-ink:#5e4200] [--done:#affebf] [--done-ink:#014b40] [--new:#d5ebff] [--new-ink:#003a5a] [--spark:#1f8fb8]",
  "[--card-radius:12px] [--radius:8px] [--elev-card:0_0_0_1px_rgb(0_0_0/0.06),0_1px_0_0_rgb(26_26_26/0.13),0_2px_4px_-1px_rgb(26_26_26/0.07)] [--elev-pop:0_0_0_1px_rgb(0_0_0/0.06),0_8px_16px_-4px_rgb(26_26_26/0.22)]",
  "[--white-button:inset_0_-1px_0_0_#b5b5b5,inset_0_0_0_1px_rgb(0_0_0/0.1),inset_0_0.5px_0_1.5px_#fff] [--strong-button:inset_0_-1px_0_1px_rgb(0_0_0/0.8),inset_0_0_0_1px_#303030,inset_0_0.5px_0_1.5px_rgb(255_255_255/0.25)]",
  "[--motion-fast:100ms] [--motion-base:150ms] [--motion-slow:200ms] [--motion-out:cubic-bezier(0.19,0.91,0.38,1)]",
  "dark:[--page:#1f1f1f] dark:[--canvas:#141414] dark:[--surface:#1f1f1f] dark:[--popover:#262626] dark:[--fill:#2b2b2b] dark:[--field:#191919] dark:[--hover:#343434] dark:[--raised:#262626] dark:[--head:#262626] dark:[--row-over:#272727] dark:[--row-on:#313131]",
  "dark:[--ink:#ebebeb] dark:[--ink-2:#b5b5b5] dark:[--ink-3:#a0a0a0] dark:[--line:#363636] dark:[--line-soft:#2f2f2f] dark:[--line-strong:#4a4a4a] dark:[--line-field:#7d7d7d] dark:[--edge:#8a8a8a] dark:[--switch-off:#7a7a7a]",
  "dark:[--brand:#ebebeb] dark:[--brand-ink:#1a1a1a] dark:[--focus:#7ab2ff] dark:[--link:#8dbcff] dark:[--link-2:#b8d5ff] dark:[--danger:#ff7a85] dark:[--danger-ink:#ff9aa3] dark:[--danger-fill:#c70a24]",
  "dark:[--bar:#000000] dark:[--side:#1a1a1a] dark:[--side-on:#303030] dark:[--side-over:#262626]",
  "dark:[--grey:#333333] dark:[--grey-2:#404040] dark:[--grey-3:#4a4a4a] dark:[--chip:rgb(255_255_255/0.1)] dark:[--strong:#ebebeb] dark:[--strong-2:#ffffff] dark:[--strong-ink:#1a1a1a]",
  "dark:[--wait:#574d0c] dark:[--wait-ink:#ffee99] dark:[--owed:#634209] dark:[--owed-ink:#ffdcae] dark:[--done:#0f4d38] dark:[--done-ink:#b6f7cd] dark:[--new:#123f5e] dark:[--new-ink:#cbe6ff] dark:[--spark:#54bfe4]",
  "dark:[--elev-card:0_0_0_1px_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.5)] dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.1),0_12px_28px_rgb(0_0_0/0.6)]",
  "dark:[--white-button:inset_0_0_0_1px_rgb(255_255_255/0.16)] dark:[--strong-button:inset_0_-1px_0_0_#b5b5b5]",
  "[--danger-over:#a30a24] [--bar-button:#444444] [--bar-button-over:#555555] [--bar-save-ink:#303030] [--bar-save-over:#ebebeb] [--bar-save-off:#5c5c5c] [--bar-save-off-ink:#c9c9c9] [--bar-key:#353535]",
  "[--bar-key-ink:#c4c4c4] [--say-bad:#8e0b21] [--say:#1a1a1a] [--face-1:#8be3c9] [--face-1-ink:#0b4a3a] [--face-2:#ffc9a3] [--face-2-ink:#5c2c06] [--face-3:#c4d4ff]",
  "[--face-3-ink:#1f2f6b] [--face-4:#f3c4ee] [--face-4-ink:#5c1a56] [--face-5:#d7e58a] [--face-5-ink:#3c4706] [--face-6:#ffd86b] [--face-6-ink:#4f3a00]",
  "dark:[--say:#333333]",
]

const text = "text-[13px] leading-5 font-[450]"
const button =
  "inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-lg px-3 text-[12px] leading-4 font-[550] whitespace-nowrap transition-[background-color,box-shadow] duration-(--motion-fast) focus-ring disabled:pointer-events-none max-md:h-10 max-md:px-4 max-md:text-[14px]"
const grey = cn(button, "bg-(--grey) text-ink hover:bg-(--grey-2) active:bg-(--grey-3) disabled:text-ink-3 disabled:opacity-60 data-[state=open]:bg-(--grey-3)")
const white = cn(button, "bg-surface text-ink shadow-(--white-button) hover:bg-(--row-over) active:bg-fill disabled:opacity-55 data-[state=open]:bg-fill")
const strong = cn(button, "bg-(--strong) text-(--strong-ink) shadow-(--strong-button) hover:bg-(--strong-2) active:bg-(--strong-2) disabled:bg-(--grey-2) disabled:text-ink-3 disabled:shadow-none")
const danger = cn(button, "bg-danger-fill text-white hover:bg-(--danger-over) disabled:opacity-60")
const quiet =
  "relative inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-ink-2 transition-colors duration-(--motion-fast) focus-ring hover:bg-(--chip) hover:text-ink disabled:pointer-events-none disabled:opacity-40 data-[state=open]:bg-(--chip) data-[state=open]:text-ink max-md:size-10"
const link = "rounded-[4px] text-(--link) focus-ring hover:text-(--link-2) hover:underline max-md:inline-flex max-md:min-h-10 max-md:items-center"
const field =
  "h-8 w-full min-w-0 rounded-lg border border-edge bg-field px-3 text-[13px] font-[450] text-ink focus-ring-inset transition-colors duration-(--motion-fast) placeholder:text-ink-3 hover:border-ink-2 aria-invalid:border-danger aria-invalid:ring-danger max-md:h-11 max-md:text-[16px]"
const panel =
  "rounded-[12px] border-0 bg-popover p-1.5 text-[13px] text-ink data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 data-[state=open]:slide-in-from-top-1"
const option = "min-h-7 gap-2 rounded-lg px-2 text-[13px] font-[550] max-md:min-h-10 max-md:text-[15px]"
const tick = "bg-field aria-checked:border-brand aria-checked:bg-brand aria-[checked=mixed]:border-brand aria-[checked=mixed]:bg-brand max-md:after:-inset-3"
const heading = "text-[13px] leading-5 font-[600] text-ink"
const menuLook = { "data-density": "compact", className: cn(look, panel) } as const

const MOTION = `
@keyframes counter-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes counter-open{from{opacity:0;transform:translateY(-4px)}}
@keyframes counter-new{from{opacity:0;transform:translateY(-8px)}}
@keyframes counter-say{from{opacity:0;transform:translateY(28px) scale(.92)}}
@keyframes counter-bar{from{opacity:0;transform:scale(.97)}}
@keyframes counter-nudge{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes counter-pulse{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){[data-counter-motion],[data-counter-motion] *{animation:none!important;transition:none!important}}
@media print{body:has(>[data-counter-print])>*:not([data-counter-print]){display:none!important}[data-counter-print]{display:block!important}}
`

/* ---------------------------------------------------------------- types -- */

export type OrderAddress = { name?: string; company?: string; line1: string; line2?: string; city: string; region?: string; code?: string; country: string; phone?: string }
export type OrderCustomer = { id: string; name: string; email?: string; phone?: string; address?: OrderAddress }
/** Every amount is in the smallest unit of the currency, so 1850 is $18.50. */
export type OrderLine = { id: string; title: string; variant?: string; sku?: string; price: number; quantity: number; /** Of one, in weightUnit. */ weight?: number; productId?: string; variantId?: string }
export type OrderUnits = { line: string; quantity: number }
export type OrderTracking = { number: string; carrier?: string }
export type OrderFulfillment = { id: string; date: string; lines: OrderUnits[]; tracking?: OrderTracking[]; /** When it arrived. */ delivered?: string }
export type OrderPayment = { id: string; date: string; amount: number; method?: string }
export type OrderRefund = {
  id: string
  date: string
  /** What went back to the customer. 0 for items that were only taken off. */
  amount: number
  /** The items it is for. `from` is the fulfillment they were sent in, or nothing for items that had not left. */
  lines: (OrderUnits & { from?: string })[]
  shipping?: number
  /** How much more, or less, went back than the items, their tax and the shipping were worth. */
  adjust?: number
  method?: string
  reason?: string
  restock?: boolean
}
export type OrderDiscount = { kind: "percent" | "amount" | "shipping"; /** 10 is 10%. An amount is in the smallest unit. Not read for shipping. */ value: number; name?: string }
export type OrderEvent = {
  id: string
  date: string
  /** The id of who did it, from staff. Without it the text is a whole sentence. */
  who?: string
  /** What happened, after the name: "marked 3 items as fulfilled". */
  text?: string
  comment?: string
  edited?: boolean
  details?: { label: string; value: string }[]
}
export type Order = {
  id: string
  /** As people read it: #1042. */
  number: string
  /** ISO in the time of the shop, such as 2026-12-24T09:12:00. A zone at the end is not read. */
  date: string
  channel?: string
  customer?: OrderCustomer
  /** Where it goes. Without it, the address of the customer. */
  shipTo?: OrderAddress
  /** Without it the bill goes to the shipping address. */
  billTo?: OrderAddress
  lines: OrderLine[]
  discount?: OrderDiscount
  shipping?: { name: string; price: number }
  /** In percent, on the items after the discount. */
  tax?: { name: string; rate: number }
  payments?: OrderPayment[]
  refunds?: OrderRefund[]
  fulfillments?: OrderFulfillment[]
  events?: OrderEvent[]
  note?: string
  tags?: string[]
  /** When it has to be paid, in words: "Due on receipt". */
  terms?: string
  canceled?: { date: string; reason: string; note?: string }
  archived?: boolean
  /** An order that is still being made. */
  draft?: boolean
  /** The total before it was edited the first time. */
  original?: number
}
export type OrderVariant = { id: string; title: string; sku?: string; price: number; /** How many there are. Without it they are not counted. */ stock?: number; weight?: number }
export type OrderProduct = { id: string; title: string; image?: React.ReactNode; variants: OrderVariant[] }
export type OrderStaff = { id: string; name: string; email?: string }

export type PaymentStatus = "paid" | "pending" | "partially-paid" | "partially-refunded" | "refunded" | "voided"
export type FulfillmentStatus = "unfulfilled" | "partial" | "fulfilled"
export type OrderColumn = "date" | "customer" | "channel" | "total" | "payment" | "fulfillment" | "items" | "delivery" | "method" | "tags" | "destination"
export type OrderFilterField = "status" | "payment" | "fulfillment" | "delivery" | "method" | "channel" | "tag" | "date"
export type OrderFilter = { field: OrderFilterField; values: string[]; not?: boolean }
export type OrderSort = { by: "number" | "date" | "items" | "customer" | "channel" | "total" | "payment" | "fulfillment"; down?: boolean }
export type OrderView = { id: string; name: string; filters?: OrderFilter[]; query?: string; sort?: OrderSort; columns?: OrderColumn[]; /** One that comes with the app. It can be copied, but not renamed or deleted. */ fixed?: boolean }

/** What was done. Save this, and not the whole order, when more people work in it at once. */
export type OrderAction =
  | { type: "fulfill"; fulfillment: OrderFulfillment; notify?: boolean }
  | { type: "tracking"; fulfillment: string; tracking: OrderTracking[]; notify?: boolean }
  | { type: "delivered"; fulfillment: string; date: string }
  | { type: "unfulfill"; fulfillment: string }
  | { type: "pay"; payment: OrderPayment }
  | { type: "invoice"; email?: string }
  | { type: "refund"; refund: OrderRefund; notify?: boolean }
  | { type: "edit"; lines: OrderLine[]; shipping?: { name: string; price: number }; reason?: string; invoice?: boolean }
  | { type: "cancel"; reason: string; note?: string; refund: OrderRefund; restock?: boolean; notify?: boolean }
  | { type: "archive" | "unarchive" }
  | { type: "details"; note?: string; tags?: string[] }
  | { type: "tags"; add?: string[]; remove?: string[] }
  | { type: "customer"; customer?: OrderCustomer; shipTo?: OrderAddress; billTo?: OrderAddress }
  | { type: "comment" | "comment-edit"; event: OrderEvent }
  | { type: "comment-delete"; event: string }
  | { type: "draft" }

export type ShopLink = { label: string; href: string; icon?: React.ReactNode; count?: number }

export type OrdersPlace =
  | { page: "orders"; view?: string; filters?: OrderFilter[]; query?: string; selected?: string[]; panel?: "columns" | "filter" | "sort" | "view" }
  | { page: "drafts" }
  | { page: "order"; id: string; panel?: "fulfill" | "cancel" }
  | { page: "refund"; id: string }
  | { page: "edit"; id: string }
  /** `start` fills it in, and `id` is a draft to go on with. */
  | { page: "create"; id?: string; start?: Partial<Order> }

export type CounterOrdersScreenProps = {
  appName?: string
  logo?: React.ReactNode
  /** The orders and the drafts. Pass onOrdersChange too when your app keeps the list. */
  orders?: Order[]
  /** The orders to start with, when the screen keeps the list. */
  defaultOrders?: Order[]
  onOrdersChange?: (orders: Order[]) => void
  onCreate?: (order: Order) => Created<Order>
  onUpdate?: (order: Order, action: OrderAction) => Answer
  onDeleteDraft?: (id: string) => Answer
  /** Asked before leaving for the page where a label is bought. */
  onCreateLabel?: (order: Order) => void
  products?: OrderProduct[]
  customers?: OrderCustomer[]
  staff?: OrderStaff[]
  me?: OrderStaff
  views?: OrderView[]
  onViewsChange?: (views: OrderView[]) => Answer
  currency?: string
  weightUnit?: string
  tax?: { name: string; rate: number }
  shippingRates?: { name: string; price: number }[]
  /** `{number}` in the address becomes the tracking number. */
  carriers?: { name: string; href?: string }[]
  links?: ShopLink[]
  channels?: ShopLink[]
  footerLinks?: ShopLink[]
  accountLinks?: ShopLink[]
  helpHref?: string
  mapHref?: (address: OrderAddress) => string
  onNavigate?: (href: string) => void
  /** Now, in the time of the shop. The clock goes on from there. Without it, the time of the device. */
  now?: string
  pageSize?: number
  defaultPlace?: OrdersPlace
  onPlaceChange?: (place: OrdersPlace) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  className?: string
}

const COLUMNS: { id: OrderColumn; label: string }[] = [
  { id: "date", label: "Date" },
  { id: "customer", label: "Customer" },
  { id: "channel", label: "Channel" },
  { id: "total", label: "Total" },
  { id: "payment", label: "Payment status" },
  { id: "fulfillment", label: "Fulfillment status" },
  { id: "items", label: "Items" },
  { id: "delivery", label: "Delivery status" },
  { id: "method", label: "Delivery method" },
  { id: "tags", label: "Tags" },
  { id: "destination", label: "Destination" },
]
const SHOWN: OrderColumn[] = ["date", "customer", "channel", "total", "payment", "fulfillment", "items", "delivery", "method", "tags"]
const SORTS: { by: OrderSort["by"]; label: string; up: string; down: string }[] = [
  { by: "date", label: "Date", up: "Oldest first", down: "Newest first" },
  { by: "number", label: "Order number", up: "Lowest first", down: "Highest first" },
  { by: "customer", label: "Customer", up: "A to Z", down: "Z to A" },
  { by: "channel", label: "Channel", up: "A to Z", down: "Z to A" },
  { by: "items", label: "Items", up: "Fewest first", down: "Most first" },
  { by: "total", label: "Total", up: "Lowest first", down: "Highest first" },
  { by: "payment", label: "Payment status", up: "A to Z", down: "Z to A" },
  { by: "fulfillment", label: "Fulfillment status", up: "A to Z", down: "Z to A" },
]
const FIELDS: Record<OrderFilterField, string> = { payment: "Payment status", fulfillment: "Fulfillment status", status: "Status", date: "Date", delivery: "Delivery status", method: "Delivery method", channel: "Channel", tag: "Tag" }
const PAYMENT: Record<PaymentStatus, string> = { paid: "Paid", pending: "Payment pending", "partially-paid": "Partially paid", "partially-refunded": "Partially refunded", refunded: "Refunded", voided: "Voided" }
const FULFILLMENT: Record<FulfillmentStatus, string> = { unfulfilled: "Unfulfilled", partial: "Partially fulfilled", fulfilled: "Fulfilled" }
const DELIVERY: Record<string, string> = { none: "No tracking", tracking: "Tracking added", delivered: "Delivered" }
const STATUS: Record<string, string> = { open: "Open", archived: "Archived", canceled: "Canceled" }
const DATES: Record<string, string> = { today: "Today", yesterday: "Yesterday", week: "Last 7 days", month: "Last 30 days" }
const REASONS = ["The customer changed their mind", "Something is out of stock", "The payment did not go through", "The order looks like fraud", "We made a mistake", "Other"]
const TERMS = ["Due on receipt", "Due in 7 days", "Due in 30 days"]
const FACES = ["🙂", "😄", "😍", "🎉", "👍", "🙏", "👀", "🔥", "✅", "❤️", "🤔", "😅", "🚚", "📦", "⚠️", "✨"]
const CREDIT = "Store credit"

/** The views a shop starts with, when it has none of its own. */
export const ORDER_VIEWS: OrderView[] = [
  { id: "all", name: "All", fixed: true },
  { id: "unfulfilled", name: "Unfulfilled", fixed: true, filters: [{ field: "fulfillment", values: ["unfulfilled", "partial"] }, { field: "status", values: ["open"] }] },
  { id: "unpaid", name: "Unpaid", fixed: true, filters: [{ field: "payment", values: ["pending", "partially-paid"] }, { field: "status", values: ["open"] }] },
  { id: "open", name: "Open", fixed: true, filters: [{ field: "status", values: ["open"] }] },
  { id: "archived", name: "Archived", fixed: true, filters: [{ field: "status", values: ["archived"] }] },
]
const DOLLARS = "USD"
const NONE: never[] = []

/* --------------------------------------------------------------- screen -- */

type Kept = { tab: string; filters: OrderFilter[]; query: string; sort?: OrderSort; finding: boolean; page: number; columns?: OrderColumn[]; picked: string[]; scroll: number; last?: string }
type Draft = { label: string; /** It can be saved now. */ ready?: boolean; busy?: boolean; /** Shows the bar. Pages with a button of their own only guard the way out. */ bar?: boolean; save?: () => void; discard?: () => void }
type Said = { id: number; text: string; bad?: boolean }

type Shop = {
  orders: Order[]
  products: OrderProduct[]
  customers: OrderCustomer[]
  staff: OrderStaff[]
  me: OrderStaff
  currency: string
  cash: (amount: number) => string
  /** Milliseconds of the shop's own clock. */
  now: number
  /** The time to write on something that happens now. */
  stamp: () => string
  /** Changes one or more orders at once, saves behind it and takes back what fails. */
  act: (ids: string[], action: OrderAction, change: (order: Order) => Order, done?: string) => Promise<boolean>
  create: (order: Order, done: string) => Promise<string | undefined>
  say: (text: string, bad?: boolean) => void
  go: (place: OrdersPlace, force?: boolean) => void
  restock: (lines: { variantId?: string; quantity: number }[]) => void
  setDraft: (draft: Draft | null) => void
  print: (ids: string[]) => void
  canEdit: boolean
  canCreate: boolean
  p: CounterOrdersScreenProps
}

const ShopContext = React.createContext<Shop | null>(null)
const useShop = () => React.useContext(ShopContext)!

export function CounterOrdersScreen(props: CounterOrdersScreenProps) {
  const {
    appName = "Acme",
    logo,
    orders: given,
    defaultOrders,
    onOrdersChange,
    onCreate,
    onUpdate,
    onDeleteDraft,
    products: goods = NONE,
    customers = NONE,
    staff = NONE,
    me = YOU,
    views: givenViews = ORDER_VIEWS,
    onViewsChange,
    currency = DOLLARS,
    now: start,
    pageSize = 25,
    defaultPlace = { page: "orders" },
    onPlaceChange,
    loading,
    error,
    className,
  } = props

  const list = useSavedList<Order>({ items: given, defaultItems: defaultOrders, onChange: onOrdersChange })
  const all = list.items
  const orders = React.useMemo(() => all.filter((o) => !o.draft), [all])
  const drafts = React.useMemo(() => all.filter((o) => o.draft).sort((a, b) => time(b.date) - time(a.date)), [all])
  const views = useSavedList<OrderView>({ defaultItems: givenViews })
  const { now, stamp } = useClock(start, all)

  const [place, setPlace] = React.useState<OrdersPlace>(defaultPlace)
  const [before, setBefore] = React.useState<OrdersPlace | null>(null)
  const [kept, setKept] = React.useState<Kept>(() => ({
    tab: "all",
    filters: NONE,
    query: "",
    finding: false,
    page: 0,
    picked: NONE,
    scroll: 0,
    ...(defaultPlace.page === "orders" && {
      tab: defaultPlace.view ?? "all",
      filters: defaultPlace.filters ?? NONE,
      query: defaultPlace.query ?? "",
      finding: !!defaultPlace.filters || !!defaultPlace.query || defaultPlace.panel === "filter",
      picked: defaultPlace.selected ?? NONE,
    }),
  }))
  const keep = React.useCallback((patch: Partial<Kept>) => setKept((k) => ({ ...k, ...patch })), [])

  const [said, setSaid] = React.useState<Said | null>(null)
  const [draft, setDraft] = React.useState<Draft | null>(null)
  const [leaving, setLeaving] = React.useState<{ run: () => void } | null>(null)
  const [searching, setSearching] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const [slips, setSlips] = React.useState<string[]>(NONE)
  const main = React.useRef<HTMLElement>(null)
  const count = React.useRef(0)

  /* Items that came back or left since the products were loaded. */
  const [stock, setStock] = React.useState<{ of: OrderProduct[]; by: Record<string, number> }>({ of: goods, by: {} })
  if (stock.of !== goods) setStock({ of: goods, by: {} })
  const products = React.useMemo(
    () => goods.map((p) => ({ ...p, variants: p.variants.map((v) => (v.stock !== undefined && stock.by[v.id] ? { ...v, stock: Math.max(0, v.stock + stock.by[v.id]) } : v)) })),
    [goods, stock.by]
  )
  const restock = React.useCallback((lines: { variantId?: string; quantity: number }[]) => {
    setStock((s) => {
      const by = { ...s.by }
      for (const l of lines) if (l.variantId) by[l.variantId] = (by[l.variantId] ?? 0) + l.quantity
      return { ...s, by }
    })
  }, [])

  const say = React.useCallback((words: string, bad?: boolean) => setSaid({ id: (count.current += 1), text: words, bad }), [])
  React.useEffect(() => {
    if (!said) return
    const timer = setTimeout(() => setSaid((s) => (s === said ? null : s)), said.bad ? 9000 : 5000)
    return () => clearTimeout(timer)
  }, [said])

  function move(to: OrdersPlace) {
    if (place.page === "orders") keep({ scroll: main.current?.scrollTop ?? 0 })
    if (to.page === "order") keep({ last: to.id })
    if (to.page === "orders" && (to.view || to.filters || to.query))
      keep({ tab: to.view ?? kept.tab, filters: to.filters ?? NONE, query: to.query ?? "", finding: !!to.filters || !!to.query, sort: undefined, columns: undefined, page: 0, picked: NONE, scroll: 0 })
    setDraft(null)
    setMenu(false)
    setBefore("id" in place && place.id && !list.current().some((o) => o.id === list.currentId(place.id!)) ? null : place)
    setPlace(to)
    onPlaceChange?.(to)
  }
  /** Asks first when there is something that is not saved. */
  function away(run: () => void) {
    if (draft) setLeaving({ run })
    else run()
  }
  const go = (to: OrdersPlace, force?: boolean) => (force ? move(to) : away(() => move(to)))
  const visit = props.onNavigate && ((href: string) => away(() => props.onNavigate!(href)))

  /* The list comes back where it was, on the order you came from. Every other page starts at its top, on its title. */
  const shown = React.useRef(place)
  const last = kept.last
  const scroll = kept.scroll
  React.useLayoutEffect(() => {
    if (shown.current === place || !main.current) return
    const from = shown.current
    shown.current = place
    main.current.scrollTop = place.page === "orders" ? scroll : 0
    const row = place.page === "orders" && from.page !== "orders" && last ? [...main.current.querySelectorAll<HTMLElement>(`[data-order="${CSS.escape(last)}"]`)].find((el) => el.offsetParent) : undefined
    const at = row ?? main.current.querySelector<HTMLElement>("h1")
    at?.focus({ preventScroll: true })
    row?.scrollIntoView({ block: "nearest" })
  }, [place, scroll, last])

  React.useEffect(() => {
    if (!draft) return
    const stay = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", stay)
    return () => window.removeEventListener("beforeunload", stay)
  }, [draft])

  React.useEffect(() => {
    const press = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.defaultPrevented) return
      if (document.querySelector("[role=dialog],[role=alertdialog]")) return
      e.preventDefault()
      setSearching(true)
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [])

  async function act(ids: string[], action: OrderAction, change: (order: Order) => Order, done?: string) {
    const answers = await Promise.all(
      ids.map((id) =>
        list.change({
          ids: [id],
          apply: (now_, idNow) => now_.map((o) => (o.id === idNow(id) ? change(o) : o)),
          save: onUpdate && ((idNow) => onUpdate(list.current().find((o) => o.id === idNow(id))!, action)),
          fallback: "It was not saved. Try again.",
        })
      )
    )
    const failed = answers.filter((a) => a && !a.replaced)
    if (failed.length) say(ids.length > 1 ? `${failed.length} of ${ids.length} orders did not change. ${failed[0]!.error}` : failed[0]!.error, true)
    else if (done) say(done)
    return !failed.length
  }

  async function create(order: Order, done: string) {
    const failed = await list.change({ ids: [order.id], apply: addItem(order), save: onCreate && (() => onCreate(order)), fallback: "The order was not saved. Try again.", creates: true })
    if (failed) {
      say(failed.error, true)
      return
    }
    say(done)
    return list.currentId(order.id)
  }

  async function changeViews(next: (views: OrderView[]) => OrderView[], done: string) {
    const failed = await views.change({ ids: ["views"], apply: next, save: onViewsChange && (() => onViewsChange(next(views.current()))), fallback: "The view was not saved. Try again." })
    say(failed ? failed.error : done, !!failed)
  }

  const cash = React.useCallback((amount: number) => money(amount, currency), [currency])
  const shop: Shop = {
    orders,
    products,
    customers: React.useMemo(() => everyone(customers, orders), [customers, orders]),
    staff,
    me,
    currency,
    cash,
    now,
    stamp,
    act,
    create,
    say,
    go,
    restock,
    setDraft,
    print: setSlips,
    canEdit: !!onUpdate,
    canCreate: !!onCreate,
    p: { ...props, onNavigate: visit },
  }

  const open = "id" in place && place.id ? all.find((o) => o.id === list.idNow(place.id!)) : undefined
  const bare = loading || error !== undefined
  /* The order of the list you came from, for the arrows on an order. */
  const view = views.items.find((v) => v.id === kept.tab) ?? views.items[0] ?? ORDER_VIEWS[0]
  const rows = React.useMemo(() => found(orders, view, kept, now), [orders, view, kept, now])

  /* A draft that is an order by now, or is deleted, does not open again to write on. */
  const lost = before?.page === "create" && !!before.id && !all.some((o) => o.draft && o.id === list.idNow(before.id!))
  const back: OrdersPlace | null = !lost ? before : place.page === "drafts" ? null : { page: "drafts" }
  const names = (to: OrdersPlace) =>
    to.page === "orders" ? "Orders" : to.page === "drafts" ? "Drafts" : to.page === "create" ? "Create order" : (all.find((o) => o.id === list.idNow(to.id))?.number ?? "Order")
  const nav = (
    <Nav
      page={place.page === "drafts" || place.page === "create" ? "drafts" : "orders"}
      waiting={orders.filter((o) => !o.archived && !o.canceled && fulfillmentOf(o) !== "fulfilled").length}
      onOrders={() => {
        keep({ scroll: 0 })
        go({ page: "orders" })
      }}
      onDrafts={() => go({ page: "drafts" })}
    />
  )

  return (
    <ShopContext value={shop}>
      <TooltipProvider delayDuration={400}>
        <style href="counter-orders-screen" precedence="medium">
          {MOTION}
        </style>
        <div data-density="compact" data-counter-motion className={cn(look, text, "relative flex h-svh min-h-[420px] w-full flex-col overflow-hidden bg-(--bar) text-ink", className)}>
          <TopBar
            appName={appName}
            logo={logo}
            draft={draft?.bar ? draft : null}
            back={back && names(back)}
            onBack={() => back && go(back)}
            onSearch={() => setSearching(true)}
            onMenu={() => setMenu(true)}
          />
          <div className="flex min-h-0 flex-1 overflow-hidden rounded-t-[12px] bg-canvas">
            <aside aria-label="Main menu" className="flex w-60 shrink-0 flex-col bg-(--side) max-md:hidden">
              {nav}
            </aside>
            <main ref={main} className="relative min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 pb-16 outline-none [scrollbar-gutter:stable] max-md:px-0">
              {(place.page === "orders" || error !== undefined || (loading && (place.page === "drafts" || place.page === "create")) || (place.page !== "drafts" && place.page !== "create" && !open && !loading)) && (
                <OrdersPage
                  key="orders"
                  rows={rows}
                  view={view}
                  views={views.items}
                  onViews={onViewsChange ? changeViews : undefined}
                  kept={kept}
                  keep={keep}
                  pageSize={pageSize}
                  bare={loading ? "loading" : error}
                  panel={place.page === "orders" ? place.panel : undefined}
                />
              )}
              {place.page === "drafts" && !bare && <DraftsPage drafts={drafts} onDelete={onDeleteDraft && (async (order) => {
                const failed = await list.change({ ids: [order.id], apply: dropItems([order.id]), save: (idNow) => onDeleteDraft(idNow(order.id)), fallback: "The draft was not deleted. Try again." })
                say(failed ? failed.error : `Draft ${order.number} deleted`, !!failed)
              })} />}
              {place.page === "order" && open && !bare && <OrderPage key={open.id} order={open} rows={rows} panel={place.panel} />}
              {place.page === "refund" && open && !bare && <RefundPage key={open.id} order={open} />}
              {place.page === "edit" && open && !bare && <EditPage key={open.id} order={open} />}
              {place.page === "create" && !bare && (
                <CreatePage
                  key={place.id ?? "new"}
                  draft={open}
                  start={place.start}
                  numbers={all}
                  onChange={async (order) => {
                    const failed = await list.change({ ids: [order.id], apply: (now_, idNow) => now_.map((o) => (o.id === idNow(order.id) ? { ...order, id: o.id } : o)), save: onUpdate && (() => onUpdate(order, { type: "draft" })), fallback: "The draft was not saved. Try again." })
                    if (failed) say(failed.error, true)
                    return !failed
                  }}
                />
              )}
              {(place.page === "order" || place.page === "refund" || place.page === "edit") && loading && error === undefined && <OrderSkeleton />}
            </main>
          </div>
          <Message said={said} onClose={() => setSaid(null)} />
        </div>

        <Sheet open={menu} onOpenChange={setMenu}>
          <SheetContent side="left" data-density="compact" className={cn(look, "w-[280px] gap-0 border-0 bg-(--side) p-0 pt-12")}>
            <SheetTitle className="sr-only">Main menu</SheetTitle>
            <SheetDescription className="sr-only">The pages of the shop</SheetDescription>
            {nav}
          </SheetContent>
        </Sheet>

        <Search open={searching} onOpenChange={setSearching} />

        <Window
          open={!!leaving}
          onOpenChange={(open_) => !open_ && setLeaving(null)}
          title="Leave without saving?"
          note="Asks before you leave this page"
          actions={
            <>
              <button type="button" className={white} onClick={() => setLeaving(null)}>
                Stay
              </button>
              <button
                type="button"
                className={danger}
                onClick={() => {
                  const run = leaving?.run
                  setLeaving(null)
                  setDraft(null)
                  run?.()
                }}
              >
                Leave page
              </button>
            </>
          }
        >
          <p>What you changed on this page is lost.</p>
        </Window>
        {slips.length > 0 && <Slips orders={orders.filter((o) => slips.includes(o.id))} appName={appName} onDone={() => setSlips(NONE)} />}
      </TooltipProvider>
    </ShopContext>
  )
}

const YOU: OrderStaff = { id: "me", name: "You" }

/** The clock of the shop. It draws the time it was given first, so the server and the browser draw the same. */
function useClock(start: string | undefined, orders: Order[]) {
  const first = start ? time(start) : orders.reduce((max, o) => Math.max(max, time(o.date) || 0), 0)
  const [now, setNow] = React.useState<number | null>(null)
  const read = React.useRef(() => first)
  React.useEffect(() => {
    const began = Date.now()
    read.current = () => {
      if (start) return time(start) + Date.now() - began
      const d = new Date()
      return d.getTime() - d.getTimezoneOffset() * 60_000
    }
    const tickTock = () => setNow(read.current())
    queueMicrotask(tickTock)
    const timer = setInterval(() => !document.hidden && tickTock(), 20_000)
    return () => clearInterval(timer)
  }, [start])
  const stamp = React.useCallback(() => new Date(read.current()).toISOString().slice(0, 19), [])
  return { now: now ?? first, stamp }
}

/** Says what is not saved to the screen, which draws the bar and asks before you leave. */
function useDraft(draft: Draft | null) {
  const { setDraft } = useShop()
  const live = React.useRef(draft)
  React.useLayoutEffect(() => {
    live.current = draft
  })
  const { label, ready, busy, bar } = draft ?? {}
  React.useLayoutEffect(() => {
    setDraft(label ? { label, ready, busy, bar, save: () => live.current?.save?.(), discard: () => live.current?.discard?.() } : null)
  }, [setDraft, label, ready, busy, bar])
  React.useEffect(() => () => setDraft(null), [setDraft])
}

/* ---------------------------------------------------------------- shell -- */

function TopBar({ appName, logo, draft, back, onBack, onSearch, onMenu }: { appName: string; logo?: React.ReactNode; draft: Draft | null; back: string | null; onBack: () => void; onSearch: () => void; onMenu: () => void }) {
  const { me, p } = useShop()
  const [sure, setSure] = React.useState(false)
  const box = "flex h-9 items-center rounded-[10px] border border-(--bar-line) bg-(--bar-field) text-(--bar-ink)"
  const dark = "transition-colors duration-(--motion-fast) focus-ring outline-white! hover:bg-(--bar-over)"
  return (
    <header className="relative z-10 grid h-14 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,640px)_minmax(0,1fr)] items-center gap-3 px-4 text-(--bar-ink) max-md:grid-cols-[auto_minmax(0,1fr)_auto] max-md:gap-1 max-md:px-2">
      <div className="flex min-w-0 items-center gap-2 ps-1 max-md:ps-0">
        <button type="button" aria-label="Open the main menu" onClick={onMenu} className={cn("hidden size-10 shrink-0 items-center justify-center rounded-lg max-md:flex", dark)}>
          <MenuIcon size={20} />
        </button>
        <span aria-hidden className="shrink-0">{logo}</span>
        <span className="truncate text-[17px] font-[650] tracking-[-0.02em] text-white max-md:hidden">{appName}</span>
      </div>
      <div className="min-w-0 max-md:justify-self-end">
        {draft ? (
          <div role="region" aria-label={draft.label} className={cn(box, "animate-[counter-bar_200ms_var(--motion-out)] gap-2 ps-[11px] pe-[3px] max-md:absolute max-md:inset-x-2 max-md:top-1.5 max-md:z-10 max-md:h-11")}>
            <CircleAlertIcon play="mount" className="shrink-0" />
            <span className="min-w-0 flex-1 truncate font-[500]">{draft.label}</span>
            <button type="button" disabled={draft.busy} onClick={() => setSure(true)} className="h-7 rounded-lg bg-(--bar-button) px-2 text-[12px] font-[550] text-white transition-colors focus-ring outline-white! hover:bg-(--bar-button-over) disabled:opacity-60 max-md:h-10 max-md:px-3">
              Discard
            </button>
            {draft.save && (
              <button type="button" aria-busy={draft.busy} disabled={!draft.ready || draft.busy} onClick={draft.save} className="relative h-7 rounded-lg bg-white px-2.5 text-[12px] font-[550] text-(--bar-save-ink) transition-colors focus-ring outline-white! hover:bg-(--bar-save-over) disabled:bg-(--bar-save-off) disabled:text-(--bar-save-off-ink) max-md:h-10 max-md:px-3">
                <span className={cn(draft.busy && "invisible")}>Save</span>
                {draft.busy && <Spinner className="absolute inset-0 m-auto size-4" />}
              </button>
            )}
          </div>
        ) : (
          <div className="flex gap-1.5 max-md:hidden">
            {back && (
              <button type="button" onClick={onBack} aria-label={`Back to ${back}`} className={cn(box, dark, "max-w-[138px] shrink-0 gap-1.5 px-[11px] text-[12px] font-[600]")}>
                <ArrowLeftIcon className="shrink-0 opacity-75 rtl:-scale-x-100" />
                <span className="truncate">{back}</span>
              </button>
            )}
            <button type="button" onClick={onSearch} aria-label="Search" aria-keyshortcuts="Meta+K Control+K" className={cn(box, dark, "w-full min-w-0 gap-1.5 px-[11px] font-[500]")}>
              <SearchIcon className="shrink-0" />
              <span className="flex-1 truncate text-start">Search</span>
              {["⌘", "K"].map((k) => (
                <kbd key={k} aria-hidden className="hidden size-5 items-center justify-center rounded-[6px] bg-(--bar-key) font-[inherit] text-[11px] text-(--bar-key-ink) lg:flex">
                  {k}
                </kbd>
              ))}
            </button>
          </div>
        )}
      </div>
      <div className="flex min-w-0 items-center justify-end gap-1">
        <button type="button" aria-label="Search" onClick={onSearch} className={cn("hidden size-10 items-center justify-center rounded-lg max-md:flex", dark)}>
          <SearchIcon size={18} />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger className={cn("flex h-9 min-w-0 items-center gap-1 rounded-[10px] px-1 max-md:size-10 max-md:justify-center", dark)}>
            <Face name={me.name} seed={me.id} className="size-7 rounded-lg text-[12px]" />
            <span className="truncate font-[550] max-lg:sr-only">{me.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" {...menuLook} className={cn(menuLook.className, "w-56")}>
            <div className="px-2 pt-1 pb-2">
              <p className="truncate font-[600]">{me.name}</p>
              {me.email && <p className="truncate text-[12px] text-ink-2">{me.email}</p>}
            </div>
            {p.onNavigate &&
              p.accountLinks?.map((l) => (
                <DropdownMenuItem key={l.href} className={option} onSelect={() => p.onNavigate!(l.href)}>
                  {l.icon}
                  {l.label}
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Window
        open={sure}
        onOpenChange={setSure}
        title="Throw these changes away?"
        note="Asks before the changes are thrown away"
        actions={
          <>
            <button type="button" className={white} onClick={() => setSure(false)}>
              Keep editing
            </button>
            <button
              type="button"
              className={danger}
              onClick={() => {
                setSure(false)
                draft?.discard?.()
              }}
            >
              Discard changes
            </button>
          </>
        }
      >
        <p>The order goes back to how it was when you last saved.</p>
      </Window>
    </header>
  )
}

const navRow = "flex h-7 w-full items-center gap-2.5 rounded-lg ps-2.5 pe-1.5 text-start text-ink transition-colors duration-(--motion-base) focus-ring-inset hover:bg-(--side-over) max-md:h-11 max-md:text-[15px] [&_svg]:shrink-0"

function Nav({ page, waiting, onOrders, onDrafts }: { page: "orders" | "drafts"; waiting: number; onOrders: () => void; onDrafts: () => void }) {
  const { p } = useShop()
  const item = (l: ShopLink) => (
    <li key={l.href + l.label}>
      <a href={l.href} onClick={(e) => followLink(e, l.href, p.onNavigate)} className={cn(navRow, "font-[550]")}>
        <span aria-hidden className="flex w-4 justify-center">{l.icon}</span>
        <span className="flex-1 truncate">{l.label}</span>
        {!!l.count && <span className="rounded-lg bg-(--chip) px-1.5 text-[12px] text-ink-2">{l.count}</span>}
      </a>
    </li>
  )
  const [home, rest] = [p.links?.slice(0, 1) ?? [], p.links?.slice(1) ?? []]
  return (
    <nav aria-label="Shop" className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2.5 pt-3 pb-2.5">
      <ul>
        {home.map(item)}
        <li>
          <button type="button" aria-current={page === "orders" ? "page" : undefined} onClick={onOrders} className={cn(navRow, "font-[550] aria-[current]:bg-(--side-on)")}>
            <InboxIcon />
            <span className="flex-1">Orders</span>
            {waiting > 0 && (
              <span className="flex h-5 items-center rounded-lg bg-(--chip) px-2 text-[12px] text-ink-2">
                {waiting}
                <span className="sr-only"> to fulfill</span>
              </span>
            )}
          </button>
          <button type="button" aria-current={page === "drafts" ? "page" : undefined} onClick={onDrafts} className={cn(navRow, "relative ps-9 font-[450] text-ink-2 hover:text-ink aria-[current]:bg-(--side-on) aria-[current]:font-[550] aria-[current]:text-ink")}>
            {page === "drafts" && (
              <svg aria-hidden viewBox="0 0 14 24" className="absolute start-[17px] -top-2 h-6 w-3.5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity=".5">
                <path d="M1 0v18a4 4 0 0 0 4 4h6m-3-3 3 3-3 3" />
              </svg>
            )}
            Drafts
          </button>
        </li>
        <li aria-hidden className="h-2" />
        {rest.map(item)}
      </ul>
      {!!p.channels?.length && (
        <>
          <h2 className="mt-2.5 flex h-7 items-center ps-2.5 text-[12px] font-[550] text-ink">Where you sell</h2>
          <ul>{p.channels.map(item)}</ul>
        </>
      )}
      {!!p.footerLinks?.length && <ul className="mt-auto pt-4">{p.footerLinks.map(item)}</ul>}
    </nav>
  )
}

function Message({ said, onClose }: { said: Said | null; onClose: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <div role="status">
        {said && (
          <div key={said.id} className={cn("pointer-events-auto flex min-h-10 max-w-[560px] animate-[counter-say_400ms_var(--motion-out)] items-center gap-1.5 rounded-lg py-1 ps-3 pe-1 font-[550] text-white shadow-[0_8px_16px_-4px_rgb(26_26_26/0.35)]", said.bad ? "bg-(--say-bad)" : "bg-(--say)")}>
            {said.bad && <CircleAlertIcon play="mount" className="shrink-0" />}
            <span className="py-1">{said.text}</span>
            <button type="button" aria-label="Close the message" onClick={onClose} className="inline-flex size-8 shrink-0 items-center justify-center rounded-md focus-ring outline-white! hover:bg-white/15 max-md:size-10">
              <XIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Search({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const shop = useShop()
  const [query, setQuery] = React.useState("")
  const words = query.trim().toLowerCase()
  const hits = React.useMemo(() => (open ? shop.orders.filter((o) => !words || haystack(o).includes(words)).slice(0, 8) : NONE), [open, words, shop.orders])
  const close = (run: () => void) => {
    onOpenChange(false)
    setQuery("")
    run()
  }
  const todo = [
    ...(shop.canCreate ? [{ label: "Create order", icon: <PlusIcon />, run: () => shop.go({ page: "create" }) }] : []),
    { label: "Go to orders", icon: <InboxIcon />, run: () => shop.go({ page: "orders" }) },
    { label: "Go to drafts", icon: <SquarePenIcon />, run: () => shop.go({ page: "drafts" }) },
  ].filter((t) => !words || t.label.toLowerCase().includes(words))
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} shouldFilter={false} title="Search" description="Find an order by its number, customer, email, item or tag." className={cn(look, "[--fs-ui:13px]")}>
      <CommandInput value={query} onValueChange={setQuery} placeholder="Search orders" className="max-md:text-[16px]" />
      <CommandList>
        <CommandEmpty>No orders match “{query}”</CommandEmpty>
        {hits.length > 0 && (
          <CommandGroup heading={words ? "Orders" : "Newest orders"}>
            {hits.map((o) => (
              <CommandItem key={o.id} value={o.id} onSelect={() => close(() => shop.go({ page: "order", id: o.id }))} className="max-md:h-11">
                <span className={cn("w-14 font-[600]", o.canceled && "line-through")}>{o.number}</span>
                <span className="min-w-0 flex-1 truncate">{o.customer?.name ?? "No customer"}</span>
                <span className="text-ink-2 max-sm:hidden">{when(o.date, shop.now)}</span>
                <span className="w-20 text-end tabular-nums">{shop.cash(orderSums(o).total)}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {todo.length > 0 && (
          <CommandGroup heading="Actions">
            {todo.map((t) => (
              <CommandItem key={t.label} value={t.label} onSelect={() => close(t.run)} className="max-md:h-11">
                {t.icon}
                {t.label}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  )
}

/* ---------------------------------------------------------- orders list -- */

function PageTitle({ children, actions, icon, trail, badges, sub }: { children: React.ReactNode; actions?: React.ReactNode; icon?: React.ReactNode; trail?: React.ReactNode; badges?: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 pt-4 max-md:relative max-md:px-4 max-md:pt-3">
      <div className="min-w-0 max-md:w-full">
        <div className="flex min-h-7 flex-wrap items-center gap-x-1 gap-y-1 max-md:min-h-10 max-md:gap-y-0">
          {icon}
          {trail}
          <h1 tabIndex={-1} className="text-[18px] leading-7 max-md:leading-10 font-[620] tracking-[-0.01em] text-ink outline-none">
            {children}
          </h1>
          {badges}
        </div>
        {sub && <p className="ps-1 max-md:ps-0 text-[11px] leading-4 text-ink-2 max-md:text-[13px]">{sub}</p>}
      </div>
      {actions && <div className="flex items-center gap-1.5 max-md:absolute max-md:end-4 max-md:top-3 max-md:h-10">{actions}</div>}
    </div>
  )
}

function OrdersPage({
  rows,
  view,
  views,
  onViews,
  kept,
  keep,
  pageSize,
  bare,
  panel: firstPanel,
}: {
  rows: Order[]
  view: OrderView
  views: OrderView[]
  onViews?: (next: (views: OrderView[]) => OrderView[], done: string) => void
  kept: Kept
  keep: (patch: Partial<Kept>) => void
  pageSize: number
  bare?: string
  panel?: "columns" | "filter" | "sort" | "view"
}) {
  const shop = useShop()
  const { orders, p } = shop
  const [numbers, setNumbers] = React.useState(true)
  const [exporting, setExporting] = React.useState(false)
  const [naming, setNaming] = React.useState<{ kind: "new" | "rename" | "copy"; name: string } | null>(firstPanel === "view" ? { kind: "new", name: "" } : null)
  const [canceling, setCanceling] = React.useState(false)
  const [tagging, setTagging] = React.useState<"add" | "remove" | null>(null)
  const lastPicked = React.useRef<string | null>(null)

  const columns = kept.columns ?? view.columns ?? SHOWN
  const sort = kept.sort ?? view.sort ?? SORT
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const page = Math.min(kept.page, pages - 1)
  const here = React.useMemo(() => rows.slice(page * pageSize, (page + 1) * pageSize), [rows, page, pageSize])
  const picked = React.useMemo(() => new Set(kept.picked.filter((id) => rows.some((o) => o.id === id))), [kept.picked, rows])
  const pickedHere = here.filter((o) => picked.has(o.id)).length
  const changed = kept.filters.length > 0 || !!kept.query.trim() || !!kept.sort || !!kept.columns

  const onPick = useStable((id: string, shift: boolean) => {
    const on = !picked.has(id)
    const a = here.findIndex((o) => o.id === id)
    const b = shift && lastPicked.current ? here.findIndex((o) => o.id === lastPicked.current) : -1
    const ids = b < 0 ? [id] : here.slice(Math.min(a, b), Math.max(a, b) + 1).map((o) => o.id)
    const next = new Set(picked)
    for (const one of ids) if (on) next.add(one)
      else next.delete(one)
    lastPicked.current = id
    keep({ picked: [...next] })
  })
  const onOpen = useStable((id: string) => shop.go({ page: "order", id }))
  const pickPage = () => keep({ picked: pickedHere === here.length ? NONE : [...new Set([...picked, ...here.map((o) => o.id)])] })
  useKeys({ "/": () => !bare && orders.length > 0 && keep({ finding: true }), Escape: () => picked.size > 0 && keep({ picked: NONE }) })
  const openView = (id: string) => keep({ tab: id, filters: NONE, query: "", sort: undefined, columns: undefined, finding: false, page: 0, picked: NONE })

  /* What the view would be with what is on the screen now. */
  const merged = (): Partial<OrderView> => ({
    filters: [...(view.filters ?? NONE), ...kept.filters],
    query: [view.query, kept.query.trim()].filter(Boolean).join(" ") || undefined,
    sort,
    columns,
  })
  function saveName(name: string) {
    if (!naming || !onViews) return
    if (naming.kind === "rename") onViews((all) => all.map((v) => (v.id === view.id ? { ...v, name } : v)), "View renamed")
    else {
      const made: OrderView = { id: newId("view"), name, ...(naming.kind === "copy" || changed ? merged() : { filters: NONE }) }
      onViews((all) => (all.some((v) => v.id === made.id) ? all : [...all, made]), "View created")
      openView(made.id)
    }
    setNaming(null)
  }

  const chosen = rows.filter((o) => picked.has(o.id))
  const can = {
    fulfill: chosen.filter((o) => !o.canceled && fulfillmentOf(o) !== "fulfilled" && openLines(o).length > 0),
    pay: chosen.filter((o) => !o.canceled && orderSums(o).balance > 0),
    archive: chosen.filter((o) => !o.archived),
    unarchive: chosen.filter((o) => o.archived),
    cancel: chosen.filter((o) => !o.canceled && !o.fulfillments?.length),
  }
  const ids = (some: Order[]) => some.map((o) => o.id)
  const some = (n: number, words: string) => `${n} ${n === 1 ? "order" : "orders"} ${words}`
  async function bulk(todo: Order[], run: (order: Order) => Promise<boolean>, words: string) {
    const answers = await Promise.all(todo.map(run))
    const done = answers.filter(Boolean).length
    if (done) shop.say(done === todo.length ? some(done, words) : `${some(done, words)}, ${todo.length - done} not saved`, done !== todo.length)
  }
  const fulfillAll = () => bulk(can.fulfill, (o) => fulfill(shop, o, openLines(o), [], true, false), "marked as fulfilled")
  const payAll = () => bulk(can.pay, (o) => pay(shop, o, false), "marked as paid")
  const archive = (on: boolean) => {
    const todo = on ? can.archive : can.unarchive
    void shop.act(ids(todo), { type: on ? "archive" : "unarchive" }, archived(shop, on), some(todo.length, on ? "archived" : "unarchived"))
  }

  const bulkBar = picked.size > 0 && (
    <BulkBar
      count={picked.size}
      all={rows.length}
      state={pickedHere === here.length ? true : "mixed"}
      onPage={pickPage}
      onAll={() => keep({ picked: rows.map((o) => o.id) })}
      onClear={() => keep({ picked: NONE })}
      actions={[
        ...(shop.canEdit
          ? [
              { label: "Mark as fulfilled", run: fulfillAll, off: !can.fulfill.length },
              { label: "Mark as paid", run: payAll, off: !can.pay.length },
              can.archive.length || !can.unarchive.length ? { label: "Archive", run: () => archive(true), off: !can.archive.length } : { label: "Unarchive", run: () => archive(false) },
            ]
          : []),
        { label: "Print packing slips", icon: <PrinterIcon />, run: () => shop.print(ids(chosen)), more: true },
        { label: "Export", icon: <DownloadIcon />, run: () => setExporting(true), more: true },
        ...(shop.canEdit
          ? [
              { label: "Add tags", icon: <TagIcon />, run: () => setTagging("add"), more: true },
              { label: "Remove tags", icon: <TagIcon />, run: () => setTagging("remove"), off: !chosen.some((o) => o.tags?.length), more: true },
              { label: "Cancel orders", icon: <CircleXIcon />, run: () => setCanceling(true), off: !can.cancel.length, more: true, bad: true },
            ]
          : []),
      ]}
    />
  )

  const first = !bare && !orders.length
  return (
    <>
      <PageTitle
        icon={<InboxIcon play="none" className="ms-[3px] text-ink max-md:hidden" />}
        actions={
          bare ? undefined : (
            <>
              {!first && (
                <button type="button" className={cn(grey, "max-md:hidden")} onClick={() => setExporting(true)}>
                  Export
                </button>
              )}
              {!first && (
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(grey, "max-md:size-10 max-md:px-0")}>
                    <span className="max-md:sr-only">More actions</span>
                    <ChevronDownIcon className="-me-1 max-md:hidden" />
                    <MoreIcon className="md:hidden" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" {...menuLook}>
                    <DropdownMenuItem className={cn(option, "md:hidden")} onSelect={() => setExporting(true)}>
                      <DownloadIcon />
                      Export
                    </DropdownMenuItem>
                    <DropdownMenuItem className={option} onSelect={() => setNumbers(!numbers)}>
                      {numbers ? <EyeOffIcon /> : <EyeIcon />}
                      {numbers ? "Hide the numbers" : "Show the numbers"}
                    </DropdownMenuItem>
                    <DropdownMenuItem className={option} disabled={!kept.columns} onSelect={() => keep({ columns: undefined })}>
                      <ColumnsIcon />
                      Reset columns
                    </DropdownMenuItem>
                    <DropdownMenuItem className={option} onSelect={() => shop.go({ page: "drafts" })}>
                      <SquarePenIcon />
                      View drafts
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              {shop.canCreate && !first && (
                <button type="button" className={strong} onClick={() => shop.go({ page: "create" })}>
                  Create order
                </button>
              )}
            </>
          )
        }
      >
        Orders
      </PageTitle>

      {bare === "loading" ? (
        <ListSkeleton />
      ) : bare !== undefined ? (
        <Blank
          art={<BrokenArt />}
          title="Orders could not be loaded"
          note={bare || "The server had a problem."}
          action={
            p.onRetry && (
              <button type="button" className={strong} onClick={p.onRetry}>
                Try again
              </button>
            )
          }
        />
      ) : first ? (
        <Blank
          art={<ParcelArt />}
          title="No orders yet"
          note="Fulfill what people buy, collect what they owe, and follow every parcel until it arrives."
          action={
            shop.canCreate && (
              <button type="button" className={strong} onClick={() => shop.go({ page: "create" })}>
                Create order
              </button>
            )
          }
        />
      ) : (
        <>
          {numbers && <Numbers orders={orders} />}
          <section aria-label="Orders" className="mt-4 rounded-[12px] bg-surface shadow-(--elev-card) max-md:mt-3 max-md:rounded-none">
            {kept.finding ? (
              <FilterRow
                key={view.id}
                view={view}
                views={views}
                kept={kept}
                keep={keep}
                openView={openView}
                autoOpen={firstPanel === "filter"}
                sort={sort}
                columns={columns}
                onSaveNew={onViews && (() => setNaming({ kind: "new", name: "" }))}
                onSave={onViews && !view.fixed ? () => {
                  const next = merged()
                  onViews((all) => all.map((v) => (v.id === view.id ? { ...v, ...next } : v)), "View saved")
                  openView(view.id)
                } : undefined}
              />
            ) : (
              <div className="flex h-11 items-center gap-2 ps-3 pe-2 max-md:h-14 max-md:ps-2">
                <ViewTabs
                  views={views}
                  view={view}
                  onOpen={openView}
                  onNew={onViews && (() => setNaming({ kind: "new", name: "" }))}
                  onRename={() => setNaming({ kind: "rename", name: view.name })}
                  onCopy={() => setNaming({ kind: "copy", name: `Copy of ${view.name}` })}
                  onDelete={() => {
                    onViews?.((all) => all.filter((v) => v.id !== view.id), `View ${view.name} deleted`)
                    openView("all")
                  }}
                />
                <Tip label="Find and filter" keys="/">
                  <button type="button" aria-label="Find and filter" aria-keyshortcuts="/" onClick={() => keep({ finding: true })} className={cn(white, "gap-1 px-1.5 max-md:px-3")}>
                    <SearchIcon />
                    <FilterIcon className="max-md:hidden" />
                  </button>
                </Tip>
                <Columns columns={columns} onChange={(next) => keep({ columns: next })} open={firstPanel === "columns"} />
                <SortMenu sort={sort} onChange={(next) => keep({ sort: next, page: 0 })} />
              </div>
            )}
            {here.length ? (
              <>
                <OrderTable here={here} columns={columns} sort={sort} onSort={(next) => keep({ sort: next, page: 0 })} picked={picked} pickedHere={pickedHere} onPickPage={pickPage} onPick={onPick} onOpen={onOpen} bulkBar={bulkBar} />
                <OrderCards here={here} picked={picked} onPick={onPick} onOpen={onOpen} bulkBar={bulkBar} />
              </>
            ) : (
              <div className="border-t border-line px-4 py-16 text-center">
                <SearchIcon size={40} strokeWidth={0.7} play="none" className="mx-auto text-ink-3" />
                <h2 className="mt-4 text-[14px] font-[650]">No order fits that</h2>
                <p className="mt-1 text-ink-2">{changed ? "Try other filters or another search word" : "Nothing is in this view right now"}</p>
                {changed && (
                  <button type="button" className={cn(white, "mt-4")} onClick={() => keep({ filters: NONE, query: "", sort: undefined, page: 0 })}>
                    Clear all filters
                  </button>
                )}
              </div>
            )}
            {rows.length > 0 && (
              <div className="flex h-11 items-center justify-between gap-3 rounded-b-[12px] border-t border-line bg-(--head) px-3 text-[12px] text-ink-2 max-md:h-14 max-md:rounded-none">
                <p role="status">
                  {rows.length === orders.length ? "" : "Showing "}
                  {page * pageSize + 1} to {Math.min(rows.length, (page + 1) * pageSize)} of {rows.length} {rows.length === 1 ? "order" : "orders"}
                </p>
                <div className="flex gap-0.5">
                  <button type="button" aria-label="Previous page" disabled={!page} onClick={() => keep({ page: page - 1 })} className={cn(grey, "size-7 rounded-e-[3px] px-0 max-md:size-10")}>
                    <ChevronLeftIcon className="rtl:-scale-x-100" />
                  </button>
                  <button type="button" aria-label="Next page" disabled={page >= pages - 1} onClick={() => keep({ page: page + 1 })} className={cn(grey, "size-7 rounded-s-[3px] px-0 max-md:size-10")}>
                    <ChevronRightIcon className="rtl:-scale-x-100" />
                  </button>
                </div>
              </div>
            )}
          </section>
        </>
      )}
      {p.helpHref && !bare && (
        <p className="mt-6 text-center text-[12px] font-[550]">
          <a href={p.helpHref} onClick={(e) => followLink(e, p.helpHref!, p.onNavigate)} className="rounded-[4px] text-ink focus-ring hover:underline max-md:inline-flex max-md:h-10 max-md:items-center">
            How orders work
          </a>
        </p>
      )}

      <NameWindow
        key={naming ? naming.kind + naming.name : "none"}
        open={!!naming}
        title={naming?.kind === "rename" ? "Rename view" : naming?.kind === "copy" ? "Duplicate view" : "Create new view"}
        note="A view keeps its filters, its order and its columns."
        label="Name"
        first={naming?.name ?? ""}
        taken={views.filter((v) => naming?.kind !== "rename" || v.id !== view.id).map((v) => v.name)}
        action={naming?.kind === "rename" ? "Rename" : "Create"}
        onClose={() => setNaming(null)}
        onSave={saveName}
      />
      <ExportWindow open={exporting} onClose={() => setExporting(false)} page={here} chosen={chosen} found={changed || !!view.filters?.length ? rows : undefined} />
      <TagsWindow
        key={tagging ?? "tags"}
        open={!!tagging}
        kind={tagging ?? "add"}
        count={picked.size}
        known={[...new Set((tagging === "remove" ? chosen : orders).flatMap((o) => o.tags ?? NONE))].sort()}
        onClose={() => setTagging(null)}
        onSave={(tags) => {
          const add = tagging === "add"
          setTagging(null)
          const stampNow = event(shop, `${add ? "added" : "removed"} the ${tags.length === 1 ? "tag" : "tags"} ${tags.join(", ")}`)
          void shop.act(
            ids(chosen),
            add ? { type: "tags", add: tags } : { type: "tags", remove: tags },
            (o) => log({ ...o, tags: add ? [...new Set([...(o.tags ?? NONE), ...tags])] : (o.tags ?? NONE).filter((t) => !tags.includes(t)) }, stampNow),
            `Tags ${add ? "added to" : "removed from"} ${some(chosen.length, "").trim()}`
          )
        }}
      />
      <CancelWindow key={canceling ? "cancel" : "no-cancel"} open={canceling} orders={can.cancel} onClose={() => setCanceling(false)} />
    </>
  )
}

function ViewTabs({ views, view, onOpen, onNew, onRename, onCopy, onDelete }: { views: OrderView[]; view: OrderView; onOpen: (id: string) => void; onNew?: () => void; onRename: () => void; onCopy: () => void; onDelete: () => void }) {
  const [sure, setSure] = React.useState(false)
  const row = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    /* Only sideways: the page keeps its own place. */
    const box = row.current?.getBoundingClientRect()
    const tab = row.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.getBoundingClientRect()
    if (box && tab) row.current!.scrollLeft += Math.min(0, tab.left - box.left) + Math.max(0, tab.right - box.right)
  }, [view.id])
  const tab = "inline-flex h-7 shrink-0 items-center gap-1 rounded-lg px-3 text-[12px] font-[550] whitespace-nowrap text-ink-2 transition-colors duration-(--motion-base) focus-ring-inset hover:bg-(--row-over) hover:text-ink aria-pressed:bg-(--row-on) aria-pressed:text-ink data-[state=open]:bg-(--grey) max-md:h-10 max-md:text-[14px]"
  return (
    <div ref={row} role="group" aria-label="Saved views" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
      {views.map((v) =>
        v.id === view.id && !v.fixed && onNew ? (
          <DropdownMenu key={v.id}>
            <DropdownMenuTrigger aria-pressed className={cn(tab, "pe-1.5")}>
              {v.name}
              <ChevronDownIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent {...menuLook}>
              <DropdownMenuItem className={option} onSelect={onRename}>
                <PencilIcon />
                Rename view
              </DropdownMenuItem>
              <DropdownMenuItem className={option} onSelect={onCopy}>
                <CopyIcon />
                Duplicate view
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" className={option} onSelect={() => setSure(true)}>
                <TrashIcon />
                Delete view
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <button key={v.id} type="button" aria-pressed={v.id === view.id} onClick={() => onOpen(v.id)} className={tab}>
            {v.name}
          </button>
        )
      )}
      {onNew && (
        <Tip label="Create new view">
          <button type="button" aria-label="Create new view" onClick={onNew} className={cn(quiet, "focus-ring-inset")}>
            <PlusIcon />
          </button>
        </Tip>
      )}
      <Window
        open={sure}
        onOpenChange={setSure}
        title="Delete view?"
        note="Asks before the view is deleted"
        actions={
          <>
            <button type="button" className={white} onClick={() => setSure(false)}>
              Cancel
            </button>
            <button
              type="button"
              className={danger}
              onClick={() => {
                setSure(false)
                onDelete()
              }}
            >
              Delete view
            </button>
          </>
        }
      >
        <p>This deletes the {view.name} view. The orders in it stay where they are.</p>
      </Window>
    </div>
  )
}

/* The tabs turn into one field: the view, the filters as chips, and words to look for. */
function FilterRow({
  view,
  views,
  kept,
  keep,
  openView,
  autoOpen,
  sort,
  columns,
  onSave,
  onSaveNew,
}: {
  view: OrderView
  views: OrderView[]
  kept: Kept
  keep: (patch: Partial<Kept>) => void
  openView: (id: string) => void
  autoOpen: boolean
  sort: OrderSort
  columns: OrderColumn[]
  onSave?: () => void
  onSaveNew?: () => void
}) {
  const { orders } = useShop()
  const [list, setList] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const [open, setOpen] = React.useState<OrderFilterField | null>(autoOpen ? (kept.filters.at(-1)?.field ?? null) : null)
  const input = React.useRef<HTMLInputElement>(null)
  const wanted = React.useRef(!autoOpen)
  const id = React.useId()
  React.useEffect(() => {
    if (wanted.current) input.current?.focus()
    wanted.current = false
  }, [])

  const words = kept.query.trim().toLowerCase()
  const hints = (Object.keys(FIELDS) as OrderFilterField[]).filter((f) => !kept.filters.some((x) => x.field === f) && FIELDS[f].toLowerCase().includes(words))
  const dirty = kept.filters.length > 0 || !!words || !!kept.sort || !!kept.columns
  const set = (filters: OrderFilter[]) => keep({ filters, page: 0, picked: NONE })
  function add(f: OrderFilterField) {
    set([...kept.filters, { field: f, values: NONE }])
    if (words) keep({ query: "" })
    setList(false)
    setOpen(f)
  }
  function press(e: React.KeyboardEvent) {
    if (e.nativeEvent.isComposing) return
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      setList(true)
      setAt((n) => (hints.length ? (n + (e.key === "ArrowDown" ? 1 : hints.length - 1) + (list ? 0 : -1 + hints.length)) % hints.length : 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (list && hints[at]) add(hints[at])
      else setList(false)
    } else if (e.key === "Escape") {
      e.stopPropagation()
      if (list) setList(false)
      else if (kept.query) keep({ query: "", page: 0 })
      else openView(view.id)
    } else if (e.key === "Backspace" && !kept.query && kept.filters.length) set(kept.filters.slice(0, -1))
  }

  return (
    <div className="relative flex min-h-11 items-center gap-1.5 px-[7px] max-md:min-h-14 max-md:flex-wrap max-md:py-2">
      <div
        onPointerDown={(e) => {
          if (e.target !== e.currentTarget) return
          e.preventDefault()
          input.current?.focus()
          setList(true)
        }}
        className="flex min-h-[30px] min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1 rounded-lg ps-1 pe-1 has-[input:focus,[data-state=open]]:shadow-[inset_0_0_0_2px_var(--focus)] max-md:min-h-11 max-md:basis-full max-md:border max-md:border-edge"
      >
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`View: ${view.name}`} className="inline-flex h-6 shrink-0 items-center gap-1 rounded-md px-1.5 text-[12px] font-[550] focus-ring-inset hover:bg-(--chip) max-md:h-10 max-md:text-[14px]">
            {view.name}
            <ChevronsUpDownIcon size={14} />
          </DropdownMenuTrigger>
          <DropdownMenuContent {...menuLook}>
            <DropdownMenuRadioGroup value={view.id} onValueChange={(v) => keep({ tab: v, page: 0, picked: NONE })}>
              {views.map((v) => (
                <DropdownMenuRadioItem key={v.id} value={v.id} className={option}>
                  {v.name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        {kept.filters.map((f) => (
          <FilterChip
            key={f.field}
            filter={f}
            open={open === f.field}
            onOpen={(on) => {
              setOpen(on ? f.field : null)
              if (!on && !f.values.length) set(kept.filters.filter((x) => x.field !== f.field))
            }}
            onChange={(next) => set(kept.filters.map((x) => (x.field === f.field ? next : x)))}
            onRemove={() => {
              setOpen(null)
              set(kept.filters.filter((x) => x.field !== f.field))
              input.current?.focus()
            }}
            options={choices(f.field, orders)}
          />
        ))}
        <span className="flex h-6 min-w-24 flex-1 items-center gap-1.5 max-md:h-10">
          {!kept.filters.length && !kept.query && <SearchIcon play="none" size={14} className="shrink-0 text-ink-2" />}
          <input
            ref={input}
            role="combobox"
            aria-label="Find orders"
            aria-expanded={list && hints.length > 0}
            aria-controls={id}
            aria-autocomplete="list"
            aria-activedescendant={list && hints[at] ? `${id}-${hints[at]}` : undefined}
            value={kept.query}
            placeholder={kept.filters.length ? "" : "Find and filter"}
            onChange={(e) => {
              keep({ query: e.target.value, page: 0, picked: NONE })
              setList(true)
              setAt(-1)
            }}
            onClick={() => setList(true)}
            onBlur={() => setList(false)}
            onKeyDown={press}
            className="h-full w-full min-w-0 bg-transparent text-[12px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-md:text-[16px]"
          />
        </span>
        <Tip label="Clear and close">
          <button type="button" aria-label="Clear and close the filters" onClick={() => openView(view.id)} className={cn(quiet, "size-6 focus-ring-inset")}>
            <CircleXIcon />
          </button>
        </Tip>
        {list && hints.length > 0 && (
          <ul id={id} role="listbox" aria-label="Filters" className="absolute start-2 top-[calc(100%-2px)] z-20 w-56 animate-[counter-open_100ms_ease-out] rounded-[12px] bg-popover p-1.5 shadow-(--elev-pop) max-md:top-14">
            <li role="presentation" className="px-2 pt-1 pb-1.5 text-[12px] font-[550] text-ink-2">
              Filter by
            </li>
            {hints.map((f, n) => (
              <li
                key={f}
                id={`${id}-${f}`}
                role="option"
                aria-selected={n === at}
                onPointerDown={(e) => e.preventDefault()}
                onPointerMove={() => setAt(n)}
                onClick={() => add(f)}
                className="flex h-7 cursor-default items-center rounded-lg px-2 font-[550] aria-selected:bg-hover max-md:h-10 max-md:text-[15px]"
              >
                {FIELDS[f]}
              </li>
            ))}
          </ul>
        )}
      </div>
      <span aria-hidden className="h-5 w-px bg-line max-md:hidden" />
      <Columns columns={columns} onChange={(next) => keep({ columns: next })} plain />
      <SortMenu sort={sort} onChange={(next) => keep({ sort: next, page: 0 })} plain />
      {onSaveNew && (
        <DropdownMenu>
          <DropdownMenuTrigger disabled={!dirty} className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[12px] font-[550] focus-ring hover:bg-(--chip) disabled:opacity-45 data-[state=open]:bg-(--chip) max-md:ms-auto max-md:h-10 max-md:text-[14px]">
            Save
            <ChevronsUpDownIcon size={14} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" {...menuLook}>
            <DropdownMenuItem className={option} disabled={!onSave} onSelect={onSave}>
              Save to {view.name}
            </DropdownMenuItem>
            <DropdownMenuItem className={option} onSelect={onSaveNew}>
              Save as new view
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}

function FilterChip({ filter, open, onOpen, onChange, onRemove, options }: { filter: OrderFilter; open: boolean; onOpen: (open: boolean) => void; onChange: (filter: OrderFilter) => void; onRemove: () => void; options: { value: string; label: string }[] }) {
  const box = React.useRef<HTMLDivElement>(null)
  const id = React.useId()
  const single = filter.field === "date"
  const names = filter.values.map((v) => options.find((o) => o.value === v)?.label ?? v)
  function step(e: React.KeyboardEvent) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return
    const all = [...(box.current?.querySelectorAll<HTMLElement>("[role=checkbox],[role=radio]") ?? [])]
    const n = all.indexOf(document.activeElement as HTMLElement)
    if (n < 0) return
    e.preventDefault()
    all[(n + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus()
  }
  const line = "flex min-h-7 items-center gap-2 rounded-lg px-2 font-[450] hover:bg-hover has-[:focus-visible]:bg-hover max-md:min-h-10 max-md:text-[15px]"
  return (
    <Popover open={open} onOpenChange={onOpen}>
      <span className="inline-flex max-w-full animate-[counter-open_150ms_ease-out] items-center gap-0.5 text-[12px] font-[450]">
        <PopoverTrigger className="inline-flex h-6 min-w-0 items-center gap-0.5 rounded-md focus-ring max-md:h-10 max-md:text-[14px]">
          <span className={cn("bg-fill px-1.5 leading-5 whitespace-nowrap", names.length ? "rounded-s-md" : "rounded-md")}>
            {FIELDS[filter.field]} {filter.not ? "is not" : "is"}
          </span>
          {names.length > 0 && <span className="truncate rounded-e-md bg-(--new) px-1.5 leading-5 text-(--new-ink)">{names.length > 2 ? `${names[0]} and ${names.length - 1} more` : names.join(filter.not ? " or " : " or ")}</span>}
        </PopoverTrigger>
      </span>
      <PopoverContent aria-label={FIELDS[filter.field]} ref={box} align="start" data-density="compact" onKeyDown={step} className={cn(look, panel, "w-[218px] p-0")}>
        <div role="group" aria-label={FIELDS[filter.field]} className="p-1.5">
          {options.length === 0 && <p className="px-2 py-1 text-ink-2">Nothing to choose yet</p>}
          {options.map((o) => {
            const on = filter.values.includes(o.value)
            return (
              <label key={o.value} className={line}>
                <Checkbox
                  className={tick}
                  checked={on}
                  onCheckedChange={() => onChange({ ...filter, values: on ? filter.values.filter((v) => v !== o.value) : single ? [o.value] : [...filter.values, o.value] })}
                />
                <span className="min-w-0 truncate">{o.label}</span>
              </label>
            )
          })}
        </div>
        <RadioGroup value={filter.not ? "not" : "is"} onValueChange={(v) => onChange({ ...filter, not: v === "not" })} aria-label="Match" className="gap-0 border-t border-line p-1.5">
          {[
            ["is", "Is"],
            ["not", "Is not"],
          ].map(([value, label]) => (
            <label key={value} htmlFor={`${id}-${value}`} className={line}>
              <RadioGroupItem id={`${id}-${value}`} value={value} />
              {label}
            </label>
          ))}
        </RadioGroup>
        <div className="border-t border-line p-1.5">
          <button type="button" onClick={onRemove} className="flex h-7 w-full items-center rounded-lg px-2 font-[550] focus-ring-inset hover:bg-hover max-md:h-10 max-md:text-[15px]">
            Remove filter
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function SortMenu({ sort, onChange, plain }: { sort: OrderSort; onChange: (sort: OrderSort) => void; plain?: boolean }) {
  const now = SORTS.find((s) => s.by === sort.by)!
  return (
    <DropdownMenu>
      <Tip label="Sort">
        <DropdownMenuTrigger aria-label={`Sort, now by ${now.label.toLowerCase()}`} className={plain ? quiet : cn(white, "size-7 px-0 max-md:hidden")}>
          <ArrowUpDownIcon />
        </DropdownMenuTrigger>
      </Tip>
      <DropdownMenuContent align="end" {...menuLook} className={cn(menuLook.className, "w-52")}>
        <p className="px-2 pt-1 pb-1.5 text-[12px] font-[550] text-ink-2">Sort by</p>
        <DropdownMenuRadioGroup value={sort.by} onValueChange={(by) => onChange({ by: by as OrderSort["by"], down: sort.down })}>
          {SORTS.map((s) => (
            <DropdownMenuRadioItem key={s.by} value={s.by} className={option} onSelect={(e) => e.preventDefault()}>
              {s.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={sort.down ? "down" : "up"} onValueChange={(d) => onChange({ by: sort.by, down: d === "down" })}>
          <DropdownMenuRadioItem value="up" className={option}>
            <ArrowUpIcon />
            {now.up}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="down" className={option}>
            <ArrowDownIcon />
            {now.down}
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* Which columns show, and in what order. Drag a row by its handle, or use the arrow keys on it. */
function Columns({ columns, onChange, open: first = false, plain }: { columns: OrderColumn[]; onChange: (columns: OrderColumn[]) => void; open?: boolean; plain?: boolean }) {
  const [open, setOpen] = React.useState(first)
  const [drag, setDrag] = React.useState<{ id: OrderColumn; from: number; y: number; dy: number } | null>(null)
  const rest = COLUMNS.filter((c) => !columns.includes(c.id))
  const all = [...columns.map((id) => COLUMNS.find((c) => c.id === id)!), ...rest]
  const to = drag ? Math.max(0, Math.min(columns.length - 1, drag.from + Math.round(drag.dy / 26))) : 0
  const put = (id: OrderColumn, n: number) => {
    const next = columns.filter((c) => c !== id)
    next.splice(Math.max(0, Math.min(next.length, n)), 0, id)
    onChange(next)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tip label="Columns">
        <PopoverTrigger aria-label="Columns" className={cn(plain ? quiet : cn(white, "size-7 px-0"), "max-md:hidden")}>
          <ColumnsIcon />
        </PopoverTrigger>
      </Tip>
      <PopoverContent aria-label="Columns" align="end" data-density="compact" className={cn(look, panel, "w-[276px] p-1.5 max-md:hidden")}>
        <h2 className="px-2 pt-1 pb-1.5 text-[13px] font-[550] text-ink-2">Columns</h2>
        <ul aria-label="Columns">
          {all.map((c, n) => {
            const on = n < columns.length
            const held = drag?.id === c.id
            const shift = drag && on && !held ? (n > drag.from && n <= to ? -1 : n < drag.from && n >= to ? 1 : 0) : 0
            return (
              <li
                key={c.id}
                style={drag && on ? { transform: `translateY(${held ? drag.dy : shift * 26}px)` } : undefined}
                className={cn("flex h-[26px] items-center rounded-lg ps-0.5 pe-1", drag && !held && "transition-transform duration-(--motion-base)", held && "relative z-10 bg-popover shadow-(--elev-pop)")}
              >
                {on ? (
                  <button
                    type="button"
                    aria-label={`Move ${c.label}, ${n + 1} of ${columns.length}. Use the arrow keys.`}
                    onKeyDown={(e) => {
                      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
                      e.preventDefault()
                      put(c.id, n + (e.key === "ArrowUp" ? -1 : 1))
                    }}
                    onPointerDown={(e) => {
                      if (e.button) return
                      e.currentTarget.setPointerCapture(e.pointerId)
                      setDrag({ id: c.id, from: n, y: e.clientY, dy: 0 })
                    }}
                    onPointerMove={(e) => held && setDrag({ ...drag, dy: Math.max(-drag.from * 26, Math.min((columns.length - 1 - drag.from) * 26, e.clientY - drag.y)) })}
                    onPointerUp={() => {
                      if (held && to !== drag.from) put(c.id, to)
                      setDrag(null)
                    }}
                    onPointerCancel={() => setDrag(null)}
                    className={cn("flex size-[26px] cursor-grab touch-none items-center justify-center rounded-md text-ink-2 focus-ring-inset hover:text-ink active:cursor-grabbing")}
                  >
                    <GripVerticalIcon size={14} />
                  </button>
                ) : (
                  <span className="size-[26px]" />
                )}
                <span className={cn("flex-1 truncate font-[500]", !on && "text-ink-2")}>{c.label}</span>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`Show ${c.label}`}
                  disabled={on && columns.length === 1}
                  onClick={() => onChange(on ? columns.filter((x) => x !== c.id) : [...columns, c.id])}
                  className="flex size-[26px] items-center justify-center rounded-md text-ink-2 focus-ring-inset hover:bg-hover hover:text-ink disabled:opacity-40"
                >
                  {on ? <EyeIcon className="text-ink" /> : <EyeOffIcon />}
                </button>
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

type Bulk = { label: string; run: () => void; off?: boolean; more?: boolean; bad?: boolean; icon?: React.ReactNode }

function BulkBar({ count, all, state, onPage, onAll, onClear, actions }: { count: number; all: number; state: boolean | "mixed"; onPage: () => void; onAll: () => void; onClear: () => void; actions: Bulk[] }) {
  const small = cn(white, "h-6 rounded-[7px] px-2 max-md:h-10")
  const more = actions.filter((a) => a.more)
  return (
    <div role="toolbar" aria-label="Selected orders" className="absolute inset-x-0 top-0 z-20 flex h-9 animate-[counter-open_100ms_ease-out] items-center gap-1.5 bg-(--head) ps-[13px] pe-1.5 text-[12px] font-[550] max-md:static max-md:h-14 max-md:ps-4">
      <Checkbox className={tick} aria-label="Select all orders on this page" checked={state === true ? true : "indeterminate"} onCheckedChange={onPage} />
      <span role="status" className="ps-1.5 whitespace-nowrap max-md:text-[14px]">
        {count} selected
      </span>
      {state === true && count < all && (
        <button type="button" onClick={onAll} className={cn(link, "px-1 whitespace-nowrap max-md:h-10")}>
          Select all {all}
        </button>
      )}
      <button type="button" onClick={onClear} className={cn(link, "px-1 max-lg:hidden")}>
        Clear
      </button>
      <span className="flex-1" />
      {actions
        .filter((a) => !a.more)
        .map((a) => (
          <button key={a.label} type="button" disabled={a.off} onClick={a.run} className={cn(small, "max-lg:hidden")}>
            {a.label}
          </button>
        ))}
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More for the selected orders" className={cn(small, "size-6 px-0 max-md:size-10")}>
          <MoreIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" {...menuLook}>
          {actions
            .filter((a) => !a.more)
            .map((a) => (
              <DropdownMenuItem key={a.label} disabled={a.off} onSelect={a.run} className={cn(option, "lg:hidden")}>
                {a.label}
              </DropdownMenuItem>
            ))}
          {more.map((a) => (
            <DropdownMenuItem key={a.label} disabled={a.off} variant={a.bad ? "destructive" : "default"} onSelect={a.run} className={option}>
              {a.icon}
              {a.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function OrderTable({
  here,
  columns,
  sort,
  onSort,
  picked,
  pickedHere,
  onPickPage,
  onPick,
  onOpen,
  bulkBar,
}: {
  here: Order[]
  columns: OrderColumn[]
  sort: OrderSort
  onSort: (sort: OrderSort) => void
  picked: Set<string>
  pickedHere: number
  onPickPage: () => void
  onPick: (id: string, shift: boolean) => void
  onOpen: (id: string) => void
  bulkBar: React.ReactNode
}) {
  const { now, cash } = useShop()
  const today = Math.floor(now / DAY)
  const by: Partial<Record<OrderColumn | "number", OrderSort["by"]>> = { number: "number", date: "date", customer: "customer", channel: "channel", total: "total", payment: "payment", fulfillment: "fulfillment", items: "items" }
  const head = (id: OrderColumn | "number", label: string, extra?: string) => {
    const key = by[id]
    const on = key === sort.by
    return (
      <th key={id} scope="col" aria-sort={on ? (sort.down ? "descending" : "ascending") : undefined} className={cn("h-9 bg-(--head) px-1.5 text-start text-[12px] font-[550] whitespace-nowrap text-ink-2", id === "total" && "pe-3 text-end", extra)}>
        {key ? (
          <button type="button" onClick={() => onSort({ by: key, down: on ? !sort.down : true })} className={cn("group/sort relative inline-flex items-center gap-0.5 rounded-[4px] focus-ring hover:text-ink", id === "total" && "flex-row-reverse")}>
            {label}
            <ArrowDownIcon play="none" size={14} className={cn("transition-[rotate,opacity] duration-(--motion-base)", on ? !sort.down && "rotate-180" : cn("opacity-0 group-hover/sort:opacity-60", "absolute", id === "total" ? "end-full" : "start-full"))} />
          </button>
        ) : (
          label
        )}
      </th>
    )
  }
  function step(e: React.KeyboardEvent<HTMLTableSectionElement>) {
    const el = e.target as HTMLElement
    if (e.metaKey || e.ctrlKey || e.altKey || (e.key !== "ArrowDown" && e.key !== "ArrowUp") || !el.dataset.stop) return
    const row = el.closest("tr")
    const next = e.key === "ArrowDown" ? row?.nextElementSibling : row?.previousElementSibling
    const target = next?.querySelector<HTMLElement>(`[data-stop="${el.dataset.stop}"]`)
    if (!target) return
    e.preventDefault()
    target.focus()
    if (e.shiftKey && el.dataset.stop === "pick") onPick(next!.getAttribute("data-row")!, false)
  }
  return (
    <div className="relative max-md:hidden">
      <div className="overflow-x-auto overscroll-x-contain">
        <table className="w-full border-separate border-spacing-0 text-[12px] leading-4">
          <caption className="sr-only">Orders. Use the up and down keys to go from row to row.</caption>
          <thead className="[&_th]:border-y [&_th]:border-line">
            <tr>
              <th scope="col" className="sticky start-0 z-10 w-9 bg-(--head) ps-[13px] pe-[7px]">
                <Checkbox className={tick} aria-label="Select all orders on this page" checked={pickedHere === here.length ? true : pickedHere ? "indeterminate" : false} onCheckedChange={onPickPage} />
              </th>
              {head("number", "Order", "sticky start-9 z-10 w-[108px]")}
              {columns.map((id) => head(id, COLUMNS.find((c) => c.id === id)!.label))}
            </tr>
          </thead>
          <tbody onKeyDown={step} className="[&_tr:last-child>td]:border-b-0">
            {here.map((o) => (
              <OrderRow key={o.id} order={o} columns={columns} picked={picked.has(o.id)} today={today} cash={cash} onPick={onPick} onOpen={onOpen} />
            ))}
          </tbody>
        </table>
      </div>
      {bulkBar}
    </div>
  )
}

const OrderRow = React.memo(function OrderRow({ order: o, columns, picked, today, cash, onPick, onOpen }: { order: Order; columns: OrderColumn[]; picked: boolean; today: number; cash: (n: number) => string; onPick: (id: string, shift: boolean) => void; onOpen: (id: string) => void }) {
  const sums = orderSums(o)
  const off = !!o.canceled
  const shift = React.useRef(false)
  const comments = o.events?.filter((e) => e.comment !== undefined).length ?? 0
  const cell = "h-[33px] border-b border-line bg-inherit px-1.5 whitespace-nowrap"
  const content: Record<OrderColumn, () => React.ReactNode> = {
    date: () => <time dateTime={o.date}>{when(o.date, today * DAY)}</time>,
    customer: () =>
      o.customer ? (
        <Peek label={o.customer.name} name={`About ${o.customer.name}`}>
          <CustomerPeek order={o} />
        </Peek>
      ) : (
        <span className="text-ink-2">No customer</span>
      ),
    channel: () => o.channel,
    total: () => cash(sums.total),
    payment: () => <PaymentBadge order={o} />,
    fulfillment: () => <FulfillmentBadge order={o} />,
    items: () =>
      sums.units ? (
        <Peek label={plural(sums.units, "item")} name={`Items of ${o.number}`}>
          <ItemsPeek order={o} />
        </Peek>
      ) : (
        "0 items"
      ),
    delivery: () => {
      const d = deliveryOf(o)
      return d === "none" ? null : DELIVERY[d]
    },
    method: () => o.shipping?.name ?? "None",
    tags: () => !!o.tags?.length && <Tags tags={o.tags} />,
    destination: () => {
      const to = o.shipTo ?? o.customer?.address
      return to && [to.city, to.region, to.country].filter(Boolean).join(", ")
    },
  }
  return (
    <tr
      data-row={o.id}
      aria-selected={picked}
      onClick={(e) => !(e.target as HTMLElement).closest("button,a,input,label,[role=dialog]") && !String(window.getSelection()) && onOpen(o.id)}
      className={cn("cursor-pointer", picked ? "bg-(--row-on)" : o.archived ? "bg-(--head) text-ink-2 hover:bg-fill" : "bg-surface hover:bg-(--row-over)", off && "[&_[data-cut]]:line-through")}
    >
      <td
        onClick={(e) => {
          e.stopPropagation()
          if (!(e.target as HTMLElement).closest("button")) onPick(o.id, e.shiftKey)
        }}
        className={cn(cell, "sticky start-0 z-[1] cursor-default ps-[13px] pe-[7px]")}
      >
        <Checkbox
          data-stop="pick"
          className={tick}
          aria-label={`Select ${o.number}`}
          checked={picked}
          onPointerDown={(e) => (shift.current = e.shiftKey)}
          onKeyDown={(e) => (shift.current = e.shiftKey)}
          onCheckedChange={() => onPick(o.id, shift.current)}
        />
      </td>
      <td className={cn(cell, "sticky start-9 z-[1]")}>
        <span className="flex items-center gap-2">
          <button type="button" data-stop="open" data-order={o.id} data-cut onClick={() => onOpen(o.id)} className={cn("rounded-[4px] tabular-nums focus-ring hover:underline", !o.archived && "font-[650]")}>
            {o.number}
          </button>
          {o.note && <Mark label={o.note} icon={<ReceiptIcon play="none" size={14} />} />}
          {comments > 0 && <Mark label={plural(comments, "comment")} icon={<MessageTextIcon play="none" size={14} />} />}
        </span>
      </td>
      {columns.map((id) => (
        <td key={id} data-cut={id === "payment" || id === "fulfillment" || id === "tags" ? undefined : ""} className={cn(cell, id === "total" && "pe-3 text-end tabular-nums")}>
          {content[id]()}
        </td>
      ))}
    </tr>
  )
})

/** The same orders on a phone. */
function OrderCards({ here, picked, onPick, onOpen, bulkBar }: { here: Order[]; picked: Set<string>; onPick: (id: string, shift: boolean) => void; onOpen: (id: string) => void; bulkBar: React.ReactNode }) {
  const { now, cash } = useShop()
  return (
    <div className="border-t border-line md:hidden">
      {bulkBar && <div className="sticky top-0 z-20 border-b border-line">{bulkBar}</div>}
      <ul>
        {here.map((o) => {
          const sums = orderSums(o)
          return (
            <li key={o.id} className={cn("relative flex border-b border-line last:border-b-0", picked.has(o.id) ? "bg-(--row-on)" : o.archived && "bg-(--head)")}>
              <label className="flex w-12 shrink-0 justify-center pt-[17px]">
                <Checkbox className={cn(tick, "size-[18px]")} aria-label={`Select ${o.number}`} checked={picked.has(o.id)} onCheckedChange={() => onPick(o.id, false)} />
              </label>
              <button type="button" data-order={o.id} onClick={() => onOpen(o.id)} className="min-w-0 flex-1 py-3 pe-4 text-start text-[14px] leading-5 focus-ring-inset active:bg-(--row-over)">
                <span className="flex items-baseline justify-between gap-3">
                  <span className={cn("font-[650]", o.canceled && "line-through")}>{o.number}</span>
                  <span className="truncate text-[13px] text-ink-2">{when(o.date, now)}</span>
                </span>
                <span className={cn("mt-0.5 flex items-baseline justify-between gap-3", o.canceled && "line-through")}>
                  <span className="truncate">{o.customer?.name ?? "No customer"}</span>
                  <span className="tabular-nums">{cash(sums.total)}</span>
                </span>
                <span className="mt-0.5 block truncate text-[13px] text-ink-2">{[plural(sums.units, "item"), o.shipping?.name, o.channel].filter(Boolean).join(" • ")}</span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  <PaymentBadge order={o} />
                  <FulfillmentBadge order={o} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Mark({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <span className="relative flex text-ink-2" title={label}>
      <span aria-hidden>{icon}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

/** A cell that opens to show more, without leaving the list. */
function Peek({ label, name, children }: { label: string; name: string; children: React.ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger className="group/peek relative inline-flex items-center rounded-[4px] focus-ring hover:underline data-[state=open]:underline">
        {label}
        <ChevronDownIcon size={14} className="absolute start-full ms-0.5 opacity-0 group-hover/peek:opacity-100 group-data-[state=open]/peek:opacity-100" />
      </PopoverTrigger>
      <PopoverContent align="start" aria-label={name} data-density="compact" className={cn(look, panel, "w-80 p-0")}>
        {children}
      </PopoverContent>
    </Popover>
  )
}

function ItemsPeek({ order }: { order: Order }) {
  const sent = order.fulfillments?.length
  return (
    <div className="p-3">
      <FulfillmentBadge order={order} />
      <ul className="mt-2.5 grid gap-2.5">
        {order.lines
          .map((l) => ({ l, n: l.quantity - refundedUnits(order, l.id) }))
          .filter(({ n }) => n > 0)
          .map(({ l, n }) => (
            <li key={l.id} className="flex items-start gap-2.5">
              <Picture line={l} />
              <span className="min-w-0 flex-1">
                <span className="block font-[550]">{l.title}</span>
                {l.variant && <span className="block text-[12px] text-ink-2">{l.variant}</span>}
              </span>
              <span className="tabular-nums">× {n}</span>
            </li>
          ))}
      </ul>
      {!!sent && <p className="mt-2.5 text-[12px] text-ink-2">Sent in {plural(sent, "parcel")}</p>}
    </div>
  )
}

function CustomerPeek({ order }: { order: Order }) {
  const { orders, p } = useShop()
  const c = order.customer!
  const to = order.shipTo ?? c.address
  const n = orders.filter((o) => o.customer?.id === c.id).length
  return (
    <div className="grid gap-1 p-3">
      <p className="font-[600]">{c.name}</p>
      {to && <p className="text-ink-2">{[to.city, to.region, to.country].filter(Boolean).join(", ")}</p>}
      <p className="text-ink-2">{plural(n, "order")}</p>
      {c.email && (
        <a href={`mailto:${c.email}`} onClick={(e) => followLink(e, `mailto:${c.email}`, p.onNavigate)} className={cn(link, "w-fit break-all")}>
          {c.email}
        </a>
      )}
      {c.phone && <p>{c.phone}</p>}
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <span className="inline-flex items-center gap-1">
      {tags.slice(0, 2).map((t) => (
        <span key={t} className="inline-block h-5 max-w-28 truncate rounded-lg bg-(--chip) px-2 leading-5 font-[550] text-ink-2">
          {t}
        </span>
      ))}
      {tags.length > 2 && <span className="text-ink-2">+{tags.length - 2}</span>}
    </span>
  )
}

/* --------------------------------------------- the numbers above the list -- */

const SPANS = { today: { label: "Today", days: 1 }, week: { label: "Last 7 days", days: 7 }, month: { label: "Last 30 days", days: 30 } }
type Span = keyof typeof SPANS

function Numbers({ orders }: { orders: Order[] }) {
  const { now, cash } = useShop()
  const [span, setSpan] = React.useState<Span>("today")
  const minute = Math.floor(now / 60_000) * 60_000
  const cells = React.useMemo(() => measure(orders, SPANS[span].days, minute + 59_999), [orders, span, minute])
  return (
    <section aria-label="Numbers" className="mt-[11px] flex h-[69px] rounded-[12px] bg-surface shadow-(--elev-card) max-md:mt-2 max-md:h-auto max-md:overflow-x-auto max-md:rounded-none max-md:[scrollbar-width:none]">
      <DropdownMenu>
        <DropdownMenuTrigger className="flex w-[127px] shrink-0 items-center justify-center gap-1.5 rounded-s-[12px] font-[500] focus-ring-inset transition-colors hover:bg-(--row-over) data-[state=open]:bg-(--row-over) max-md:min-h-[72px] max-md:rounded-none">
          <CalendarIcon />
          {SPANS[span].label}
        </DropdownMenuTrigger>
        <DropdownMenuContent {...menuLook}>
          <DropdownMenuRadioGroup value={span} onValueChange={(v) => setSpan(v as Span)}>
            {(Object.keys(SPANS) as Span[]).map((s) => (
              <DropdownMenuRadioItem key={s} value={s} className={option}>
                {SPANS[s].label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <dl className="grid min-w-0 flex-1 grid-cols-[repeat(4,minmax(0,225fr))_minmax(0,212fr)] max-md:min-w-[960px]">
        {cells.map((c) => {
          const change = c.before ? Math.round(((c.value - c.before) / Math.abs(c.before)) * 100) : 0
          const shown = c.money ? cash(c.value).replace(/\.00$/, "") : c.value.toLocaleString("en-US")
          return (
            <div key={c.label} className="relative min-w-0 border-s border-line px-5 pt-3">
              <dt className="h-5">
                <Tip label={c.note}>
                  <span tabIndex={0} className="inline-block max-w-full truncate border-b-2 border-dotted border-line-strong leading-[18px] font-[600] focus-ring">
                    {c.label}
                  </span>
                </Tip>
              </dt>
              <dd className="mt-[3px] flex items-center gap-1.5 font-[600] tabular-nums">
                {shown}
                {change ? (
                  <span className="flex items-center text-[12px] font-[500] text-ink-2">
                    <ArrowUpIcon size={12} play="none" className={cn(change < 0 && "rotate-180")} />
                    {Math.abs(change)}%<span className="sr-only">{change < 0 ? " less" : " more"} than the time before</span>
                  </span>
                ) : (
                  <span className="text-ink-2" aria-label="No change to compare">
                    &ndash;
                  </span>
                )}
              </dd>
              <Spark key={span} now={c.line} before={c.lineBefore} className="absolute end-5 bottom-3 max-xl:hidden max-md:block" />
            </div>
          )
        })}
      </dl>
    </section>
  )
}

/** This time as a line up to now, and the time before it as dots. */
function Spark({ now, before, className }: { now: number[]; before: number[]; className?: string }) {
  const top = Math.max(0, ...now, ...before)
  const low = Math.min(0, ...now, ...before)
  const path = (line: number[]) => line.map((v, n) => `${n ? "L" : "M"}${(1 + (n / Math.max(1, before.length - 1)) * 73).toFixed(1)} ${top === low ? 18 : (1.5 + ((top - v) / (top - low)) * 17).toFixed(1)}`).join("")
  return (
    <svg aria-hidden viewBox="0 0 75 20" fill="none" stroke="var(--spark)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className={cn("h-5 w-[75px]", className)}>
      <path d={path(before)} strokeDasharray="0.1 3" opacity="0.75" />
      <path d={path(now)} pathLength={1} strokeDasharray="1 1" className="animate-[counter-draw_500ms_ease-out]" />
    </svg>
  )
}

function measure(orders: Order[], days: number, now: number) {
  const step = days === 1 ? DAY / 24 : DAY
  const steps = days === 1 ? 24 : days
  const start = Math.floor(now / DAY) * DAY - (days - 1) * DAY
  const first = start - days * DAY
  const make = (label: string, note: string, facts: [string | undefined, number][], cash?: boolean) => {
    const line = Array<number>(Math.floor((now - start) / step) + 1).fill(0)
    const lineBefore = Array<number>(steps).fill(0)
    let value = 0
    let before = 0
    for (const [date, n] of facts) {
      const at = date ? time(date) : NaN
      if (at >= start && at <= now) {
        value += n
        line[Math.floor((at - start) / step)] += n
      } else if (at >= first && at < start) {
        lineBefore[Math.floor((at - first) / step)] += n
        if (at - first <= now - start) before += n
      }
    }
    return { label, note, value, before, line, lineBefore, money: cash }
  }
  const last = (dates: (string | undefined)[]) => dates.reduce((a, b) => (a && b && a > b ? a : b), undefined)
  return [
    make("Orders", "Orders that came in, also the ones canceled later", orders.map((o) => [o.date, 1])),
    make("Items ordered", "Items in those orders, before refunds", orders.map((o) => [o.date, o.lines.reduce((n, l) => n + l.quantity, 0)])),
    make("Returns", "Money that went back to customers", orders.flatMap((o) => (o.refunds ?? NONE).map((r): [string, number] => [r.date, -r.amount])), true),
    make("Orders fulfilled", "Orders of which the last item was sent", orders.filter((o) => o.fulfillments?.length && fulfillmentOf(o) === "fulfilled").map((o) => [last(o.fulfillments!.map((f) => f.date)), 1])),
    make("Orders delivered", "Orders of which the last parcel arrived", orders.filter((o) => deliveryOf(o) === "delivered" && fulfillmentOf(o) === "fulfilled").map((o) => [last(o.fulfillments!.map((f) => f.delivered)), 1])),
  ]
}

/* ------------------------------------------------- empty, loading, windows -- */

function Blank({ art, title, note, action }: { art: React.ReactNode; title: string; note: string; action?: React.ReactNode }) {
  return (
    <section className="mt-[11px] flex flex-col items-center rounded-[12px] bg-surface px-4 py-16 text-center shadow-(--elev-card) max-md:mt-2 max-md:rounded-none">
      {art}
      <h2 className="mt-4 text-[14px] font-[650]">{title}</h2>
      <p className="mt-1 max-w-[400px] text-ink-2">{note}</p>
      {action && <div className="mt-4">{action}</div>}
    </section>
  )
}

const art = { "aria-hidden": true, viewBox: "0 0 160 120", fill: "none", className: "h-[120px] w-40", strokeLinejoin: "round", strokeLinecap: "round" } as const

function ParcelArt() {
  return (
    <svg {...art}>
      <ellipse cx="80" cy="106" rx="62" ry="6" className="fill-(--grey)" />
      <path d="M38 52 80 38l42 14v42l-42 12-42-12z" className="fill-(--owed)" />
      <path d="M80 66v40l42-12V52z" className="fill-(--owed-ink)" opacity=".16" />
      <path d="M38 52 80 38l42 14-42 14z" className="fill-surface" />
      <path d="m56 46 42 14v14l8-2V58L64 43.5z" className="fill-(--spark)" />
      <path d="M38 52 80 38l42 14v42l-42 12-42-12zm0 0 42 14 42-14M80 66v40" className="stroke-ink" strokeWidth="1.5" />
      <path d="M48 84v7l12 3.5v-7z" className="fill-surface stroke-ink" strokeWidth="1.2" />
      <path d="M80 26V12m-18 16-7-11m43 11 7-11" className="stroke-ink-3" strokeWidth="1.5" />
    </svg>
  )
}

function BrokenArt() {
  return (
    <svg {...art}>
      <ellipse cx="80" cy="106" rx="54" ry="6" className="fill-(--grey)" />
      <path d="M50 20h44l18 18v64H50z" className="fill-surface stroke-ink" strokeWidth="1.5" />
      <path d="M94 20v18h18" className="fill-(--grey) stroke-ink" strokeWidth="1.5" />
      <path d="M50 64 64 56l12 12 14-13 10 11 12-8v44H50z" className="fill-(--new) stroke-ink" strokeWidth="1.5" />
      <path d="M62 32h20M62 42h32" className="stroke-ink-3" strokeWidth="2" />
    </svg>
  )
}

function Bone({ className }: { className?: string }) {
  return <span className={cn("block h-2.5 rounded-full bg-(--grey)", className)} />
}

function ListSkeleton() {
  return (
    <div role="status" className="animate-[counter-pulse_1.4s_ease-in-out_infinite]">
      <span className="sr-only">Loading orders</span>
      <div className="mt-[11px] flex h-[69px] rounded-[12px] bg-surface shadow-(--elev-card) max-md:mt-2 max-md:overflow-hidden max-md:rounded-none">
        <div className="flex w-[127px] shrink-0 items-center justify-center">
          <Bone className="w-16" />
        </div>
        {[0, 1, 2, 3, 4].map((n) => (
          <div key={n} className="flex min-w-[120px] flex-1 flex-col gap-3.5 border-s border-line px-5 pt-[17px]">
            <Bone className="w-20" />
            <Bone className="w-10" />
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-[12px] bg-surface shadow-(--elev-card) max-md:mt-3 max-md:rounded-none">
        <div className="flex h-11 items-center gap-6 px-6 max-md:h-14">
          {["w-6", "w-16", "w-12", "w-10"].map((w) => (
            <Bone key={w} className={w} />
          ))}
        </div>
        <div className="h-9 border-y border-line bg-(--head) max-md:hidden" />
        {Array.from({ length: 18 }, (_, n) => (
          <div key={n} className="flex h-[33px] items-center gap-6 border-b border-line ps-[13px] pe-6 last:border-b-0 max-md:h-[104px]">
            <span className="size-4 shrink-0 rounded-[5px] bg-(--grey)" />
            <Bone className="w-12 max-md:w-3/5" />
            <Bone className="w-28 max-md:hidden" />
            <Bone className={cn("max-md:hidden", n % 3 ? "w-24" : "w-32")} />
            <Bone className="w-16 max-md:hidden" />
            <Bone className="ms-auto h-4 w-20 max-md:w-14" />
            <Bone className="h-4 w-24 max-lg:hidden" />
            <Bone className="w-12 max-lg:hidden" />
          </div>
        ))}
      </div>
    </div>
  )
}

function OrderSkeleton() {
  const block = (h: string) => <div className={cn("rounded-[12px] bg-surface shadow-(--elev-card) max-md:rounded-none", h)} />
  return (
    <div role="status" className={wide}>
      <h1 tabIndex={-1} className="sr-only">
        Loading the order
      </h1>
      <div className="flex h-[89px] animate-[counter-pulse_1.4s_ease-in-out_infinite] flex-col justify-center gap-3 px-1">
        <Bone className="h-4 w-52" />
        <Bone className="w-64" />
      </div>
      <div className="animate-[counter-pulse_1.4s_ease-in-out_infinite]">
        <Columns2 side={<>{block("h-20")}{block("h-[120px]")}{block("h-[420px]")}</>}>
          {block("h-[310px]")}
          {block("h-[240px]")}
        </Columns2>
      </div>
    </div>
  )
}

/** A dialog as this screen draws it. With `onSubmit` the Enter key does what the last button does. */
function Window({
  open,
  onOpenChange,
  title,
  note,
  actions,
  children,
  onSubmit,
  flush,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  /** What a screen reader hears when it opens. */
  note: string
  actions?: React.ReactNode
  children: React.ReactNode
  onSubmit?: () => void
  /** Leaves out the padding, for a list that goes to the edge. */
  flush?: boolean
}) {
  const inner = (
    <>
      <div data-window className={cn("relative min-h-0 flex-1 overflow-y-auto overscroll-contain", !flush && "p-4")}>{children}</div>
      {actions && <div data-window className="flex min-h-[60px] shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-4 py-3">{actions}</div>}
    </>
  )
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-density="compact"
        showCloseButton={false}
        onOpenAutoFocus={(e) => {
          /* Starts on the first field, or on the button that changes nothing. */
          const first = (e.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-window] :is(input,textarea,select,button):not(:disabled,[tabindex='-1'])")
          if (!first) return
          e.preventDefault()
          first.focus()
        }}
        onCloseAutoFocus={() => {
          /* What opened it may be gone by now. Then the page's title takes the focus. */
          setTimeout(() => document.activeElement === document.body && document.querySelector<HTMLElement>("[data-counter-motion] main h1")?.focus({ preventScroll: true }), 20)
        }}
        className={cn(look, text, "gap-0 overflow-hidden rounded-[16px] border-0 bg-surface p-0 shadow-[0_0_0_200vmax_rgb(0_0_0/0.3),0_20px_40px_-8px_rgb(0_0_0/0.35)] sm:max-w-[620px]")}
      >
        <div className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-line bg-(--head) ps-4 pe-3">
          <DialogTitle className="truncate text-[14px] leading-5 font-[650] tracking-normal">{title}</DialogTitle>
          <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className={quiet}>
            <XIcon />
          </button>
        </div>
        <DialogDescription className="sr-only">{note}</DialogDescription>
        {onSubmit ? (
          <form
            noValidate
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onSubmit()
            }}
          >
            {inner}
          </form>
        ) : (
          inner
        )}
      </DialogContent>
    </Dialog>
  )
}

function Tip({ label, keys, children }: { label: string; keys?: string; children: React.ReactElement }) {
  return (
    <Tooltip>
      {/* Focus that comes back from a menu does not open it again. */}
      <TooltipTrigger asChild onFocus={(e) => !e.currentTarget.matches(":focus-visible") && e.preventDefault()}>
        {children}
      </TooltipTrigger>
      <TooltipContent shortcut={keys} className={cn(look, "rounded-lg bg-popover px-2.5 text-[12px] font-[500] text-ink [&_kbd]:text-ink-2")}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

/** A field with its label above it, and what is wrong or what to know below. */
function Labeled({ label, error, hint, hidden, className, children }: { label: string; error?: string; hint?: React.ReactNode; hidden?: boolean; className?: string; children: (ids: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode }) {
  const id = React.useId()
  const more = !!(error || hint)
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className={cn(hidden ? "sr-only" : "mb-1 block max-md:text-[14px]")}>
        {label}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": more ? `${id}-more` : undefined })}
      {more && (
        <p id={`${id}-more`} role={error ? "alert" : undefined} className={cn("mt-1", error ? "flex items-center gap-1 text-(--danger-ink)" : "text-ink-2")}>
          {error && <CircleAlertIcon play="mount" size={14} className="shrink-0" />}
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

function Pick({ value, onChange, options, placeholder, ...rest }: { value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; placeholder?: string; id?: string; "aria-label"?: string; "aria-invalid"?: true; "aria-describedby"?: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger {...rest} className={cn(field, "flex pe-2 [&>svg:last-child]:hidden")}>
        <SelectValue placeholder={placeholder} />
        <ChevronsUpDownIcon className="text-ink-2" />
      </SelectTrigger>
      <SelectContent data-density="compact" className={cn(look, panel, "p-0.5")}>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className={cn(option, "h-auto min-h-7 max-md:min-h-10")}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Check({ checked, onChange, children, disabled }: { checked: boolean; onChange: (checked: boolean) => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <label className={cn("flex w-fit items-center gap-2 max-md:min-h-10", disabled && "text-ink-3")}>
      <Checkbox className={tick} checked={checked} disabled={disabled} onCheckedChange={(v) => onChange(v === true)} />
      <span>{children}</span>
    </label>
  )
}

function Choice({ value, onChange, options, label }: { value: string; onChange: (value: string) => void; options: { value: string; label: React.ReactNode; off?: boolean }[]; label: string }) {
  return (
    <RadioGroup value={value} onValueChange={onChange} aria-label={label} className="gap-1.5">
      {options.map((o) => (
        <label key={o.value} className={cn("flex w-fit items-center gap-2 max-md:min-h-10", o.off && "text-ink-3")}>
          <RadioGroupItem value={o.value} disabled={o.off} />
          <span>{o.label}</span>
        </label>
      ))}
    </RadioGroup>
  )
}

function NameWindow({ open, title, note, label, first, taken, action, onClose, onSave }: { open: boolean; title: string; note: string; label: string; first: string; taken: string[]; action: string; onClose: () => void; onSave: (name: string) => void }) {
  const [name, setName] = React.useState(first)
  const [tried, setTried] = React.useState(false)
  const clean = name.trim()
  const error = !clean ? "Give it a name" : taken.some((t) => t.toLowerCase() === clean.toLowerCase()) ? "There is already a view with this name" : undefined
  return (
    <Window
      open={open}
      onOpenChange={(on) => !on && onClose()}
      title={title}
      note={note}
      onSubmit={() => (error ? setTried(true) : onSave(clean))}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong} disabled={!clean}>
            {action}
          </button>
        </>
      }
    >
      <Labeled label={label} error={tried || clean ? (clean ? error : undefined) : undefined} hint={note}>
        {(ids) => (
          <span className="relative block">
            <input {...ids} value={name} maxLength={40} autoComplete="off" onFocus={(e) => e.target.select()} onChange={(e) => setName(e.target.value)} className={cn(field, "pe-14")} />
            <span aria-hidden className="absolute end-3 top-1/2 -translate-y-1/2 text-ink-2 tabular-nums">
              {name.length}/40
            </span>
          </span>
        )}
      </Labeled>
    </Window>
  )
}

function ExportWindow({ open, onClose, page, chosen, found: hits }: { open: boolean; onClose: () => void; page: Order[]; chosen: Order[]; found?: Order[] }) {
  const { orders, currency, say, now } = useShop()
  const [which, setWhich] = React.useState("")
  const [rows, setRows] = React.useState("orders")
  const sets: { value: string; label: string; orders: Order[]; off?: boolean }[] = [
    { value: "page", label: "This page", orders: page, off: !page.length },
    { value: "all", label: "All orders", orders },
    { value: "chosen", label: `Selected: ${plural(chosen.length, "order")}`, orders: chosen, off: !chosen.length },
    { value: "found", label: hits ? `${plural(hits.length, "order")} in this view` : "Orders in this view", orders: hits ?? NONE, off: !hits?.length },
  ]
  const now_ = which || (chosen.length ? "chosen" : hits?.length ? "found" : "page")
  const picked = sets.find((s) => s.value === now_)!
  function save() {
    const url = URL.createObjectURL(new Blob(["\ufeff", csv(picked.orders, currency, rows === "items")], { type: "text/csv;charset=utf-8" }))
    const a = document.createElement("a")
    a.href = url
    a.download = `orders-${new Date(now).toISOString().slice(0, 10)}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    say(`${plural(picked.orders.length, "order")} exported`)
    onClose()
  }
  return (
    <Window
      open={open}
      onOpenChange={(on) => {
        if (on) return
        setWhich("")
        onClose()
      }}
      title="Export orders"
      note="Choose the orders for the file"
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={strong} disabled={picked.off} onClick={save}>
            Export orders
          </button>
        </>
      }
    >
      <p className="text-ink-2">You get a CSV file that opens in any spreadsheet, with the amounts in {currency}.</p>
      <h3 className={cn(heading, "mt-4 mb-2")}>Orders</h3>
      <Choice label="Orders" value={now_} onChange={setWhich} options={sets} />
      <h3 className={cn(heading, "mt-4 mb-2")}>One row for each</h3>
      <Choice
        label="One row for each"
        value={rows}
        onChange={setRows}
        options={[
          { value: "orders", label: "Order" },
          { value: "items", label: "Item in an order" },
        ]}
      />
    </Window>
  )
}

/** A field for tags. Enter or a comma adds one, the list below it holds the tags the shop knows. */
function TagField({ tags, onChange, known, label, only }: { tags: string[]; onChange: (tags: string[]) => void; known: string[]; label: string; only?: boolean }) {
  const id = React.useId()
  const [words, setWords] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const clean = words.replace(/\s+/g, " ").trim().slice(0, 40)
  const has = (t: string) => tags.some((x) => x.toLowerCase() === t.toLowerCase())
  const hits = known.filter((t) => !has(t) && t.toLowerCase().includes(clean.toLowerCase())).slice(0, 7)
  const fresh = !only && clean && !has(clean) && !known.some((t) => t.toLowerCase() === clean.toLowerCase())
  const list = fresh ? [clean, ...hits] : hits
  const add = (t: string | undefined) => {
    if (t && !has(t)) onChange([...tags, t])
    setWords("")
    setAt(0)
  }
  return (
    <div className="relative">
      <input
        role="combobox"
        aria-label={label}
        aria-expanded={open && list.length > 0}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={open && list[at] ? `${id}-${at}` : undefined}
        value={words}
        autoComplete="off"
        placeholder={only ? "Find a tag" : "Find or create a tag"}
        className={field}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          setWords(e.target.value)
          setOpen(true)
          setAt(0)
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if ((e.key === "ArrowDown" || e.key === "ArrowUp") && list.length) {
            e.preventDefault()
            if (open) setAt((at + (e.key === "ArrowDown" ? 1 : list.length - 1)) % list.length)
            setOpen(true)
          } else if (e.key === "Enter" && (clean || open)) {
            e.preventDefault()
            if (open || clean) add(list[at])
          } else if (e.key === "," && clean) {
            e.preventDefault()
            add(fresh ? clean : known.find((t) => t.toLowerCase() === clean.toLowerCase()))
          } else if (e.key === "Escape" && open && list.length) {
            e.stopPropagation()
            setOpen(false)
          } else if (e.key === "Backspace" && !words && tags.length) onChange(tags.slice(0, -1))
        }}
      />
      {open && list.length > 0 && (
        <ul id={id} role="listbox" aria-label={label} className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 animate-[counter-open_100ms_ease-out] overflow-y-auto rounded-[12px] bg-popover p-1.5 shadow-(--elev-pop)">
          {list.map((t, n) => (
            <li
              key={t}
              id={`${id}-${n}`}
              role="option"
              aria-selected={n === at}
              onPointerDown={(e) => e.preventDefault()}
              onPointerMove={() => setAt(n)}
              onClick={() => add(t)}
              className="flex min-h-7 cursor-default items-center gap-1.5 rounded-lg px-2 font-[500] wrap-anywhere aria-selected:bg-hover max-md:min-h-10 max-md:text-[15px]"
            >
              {fresh && n === 0 && <PlusIcon play="none" className="shrink-0 text-ink-2" />}
              {fresh && n === 0 ? `Add ${t}` : t}
            </li>
          ))}
        </ul>
      )}
      {tags.length > 0 && (
        <ul aria-label="Tags" className="mt-2 flex flex-wrap gap-1">
          {tags.map((t) => (
            <li key={t} className="flex h-5 max-w-full items-center rounded-lg bg-(--chip) ps-2 text-[12px] font-[550] text-ink-2 max-md:h-8 max-md:text-[14px]">
              <span className="truncate">{t}</span>
              <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(tags.filter((x) => x !== t))} className="relative ms-0.5 flex size-5 shrink-0 items-center justify-center rounded-lg focus-ring-inset hover:bg-(--chip) hover:text-ink max-md:size-8 max-md:after:absolute max-md:after:-inset-1">
                <XIcon size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function TagsWindow({ open, kind, count, known, onClose, onSave }: { open: boolean; kind: "add" | "remove"; count: number; known: string[]; onClose: () => void; onSave: (tags: string[]) => void }) {
  const [tags, setTags] = React.useState<string[]>(NONE)
  const add = kind === "add"
  return (
    <Window
      open={open}
      onOpenChange={(on) => !on && onClose()}
      title={add ? "Add tags" : "Remove tags"}
      note={`Tags for ${plural(count, "order")}`}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={strong} disabled={!tags.length} onClick={() => onSave(tags)}>
            {add ? "Add to" : "Remove from"} {plural(count, "order")}
          </button>
        </>
      }
    >
      <div className="min-h-[230px]">
        <TagField label={add ? "Tags to add" : "Tags to remove"} tags={tags} onChange={setTags} known={known} only={!add} />
      </div>
    </Window>
  )
}

function CancelWindow({ open, orders, onClose }: { open: boolean; orders: Order[]; onClose: () => void }) {
  const shop = useShop()
  const [reason, setReason] = React.useState(REASONS[0])
  const [note, setNote] = React.useState("")
  const [back, setBack] = React.useState("now")
  const [restock, setRestock] = React.useState(true)
  const [notify, setNotify] = React.useState(true)
  const one = orders.length === 1 ? orders[0] : undefined
  const net = orders.reduce((n, o) => n + orderSums(o).net, 0)
  async function confirm() {
    onClose()
    const answers = await Promise.all(orders.map((o) => cancelOrder(shop, o, { reason, note: note.trim(), refund: back === "now", restock, notify })))
    const done = answers.filter(Boolean).length
    /* With none done, what went wrong is said already. */
    if (done) shop.say(one ? "Order canceled" : `${plural(done, "order")} canceled${done < orders.length ? `, ${orders.length - done} not saved` : ""}`, done < orders.length)
  }
  return (
    <Window
      open={open && orders.length > 0}
      onOpenChange={(on) => !on && onClose()}
      title={one ? `Cancel order ${one.number}?` : `Cancel ${plural(orders.length, "order")}?`}
      note="Choose why, and what happens with the payment and the items"
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Keep {one ? "order" : "orders"}
          </button>
          <button type="button" className={danger} onClick={confirm}>
            Cancel {one ? "order" : "orders"}
          </button>
        </>
      }
    >
      <div className="grid gap-4">
        <p>A canceled order stays in the list, but nothing can be changed in it anymore.</p>
        {net > 0 ? (
          <div>
            <h3 className={cn(heading, "mb-2")}>Refund {shop.cash(net)}</h3>
            <Choice
              label="Refund"
              value={back}
              onChange={setBack}
              options={[
                { value: "now", label: `To the original payment, now` },
                { value: "later", label: "Later" },
              ]}
            />
          </div>
        ) : (
          <p className="rounded-lg bg-(--new) px-3 py-2 text-(--new-ink)">Nothing was paid yet, so there is nothing to refund.</p>
        )}
        <Labeled label="Reason">{(ids) => <Pick {...ids} value={reason} onChange={setReason} options={REASONS.map((r) => ({ value: r, label: r }))} />}</Labeled>
        <Labeled label="Staff note" hint="Your customer never sees this">
          {(ids) => <input {...ids} value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} className={field} />}
        </Labeled>
        <div className="grid gap-2">
          <Check checked={restock} onChange={setRestock}>
            Put the items back in stock
          </Check>
          <Check checked={notify} onChange={setNotify}>
            Send a notification to the {one || orders.length < 2 ? "customer" : "customers"}
          </Check>
        </div>
      </div>
    </Window>
  )
}

/* --------------------------------------------------------------- drafts -- */

function DraftsPage({ drafts, onDelete }: { drafts: Order[]; onDelete?: (order: Order) => void }) {
  const shop = useShop()
  const [gone, setGone] = React.useState<Order | null>(null)
  const open = (id: string) => shop.go({ page: "create", id })
  const add = shop.canCreate && (
    <button type="button" className={strong} onClick={() => shop.go({ page: "create" })}>
      Create order
    </button>
  )
  const head = "h-9 bg-(--head) px-1.5 text-start text-[12px] font-[550] text-ink-2 border-y border-line first:ps-4"
  const cell = "h-[33px] border-b border-line px-1.5 whitespace-nowrap first:ps-4 group-last:border-b-0"
  return (
    <>
      <PageTitle icon={<SquarePenIcon play="none" className="ms-[3px] max-md:hidden" />} actions={drafts.length > 0 && add}>
        Drafts
      </PageTitle>
      {!drafts.length ? (
        <Blank art={<ParcelArt />} title="Orders you make yourself start here" note="Save an order as a draft and finish it later, or send an invoice for something you sold by phone or mail." action={add} />
      ) : (
        <section aria-label="Drafts" className="mt-[11px] overflow-hidden rounded-[12px] bg-surface shadow-(--elev-card) max-md:mt-2 max-md:rounded-none">
          <h2 className="flex h-11 items-center px-4 font-[550]">{plural(drafts.length, "draft")}</h2>
          <table className="w-full border-separate border-spacing-0 text-[12px] max-md:hidden">
            <thead>
              <tr>
                <th className={head}>Draft</th>
                <th className={head}>Date</th>
                <th className={head}>Customer</th>
                <th className={head}>Items</th>
                <th className={cn(head, "text-end")}>Total</th>
                <th className={cn(head, "w-14")}>
                  <span className="sr-only">Delete</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {drafts.map((o) => (
                <tr key={o.id} onClick={(e) => !(e.target as HTMLElement).closest("button") && open(o.id)} className="group cursor-pointer hover:bg-(--row-over)">
                  <td className={cell}>
                    <button type="button" onClick={() => open(o.id)} className="rounded-[4px] font-[650] focus-ring hover:underline">
                      {o.number}
                    </button>
                  </td>
                  <td className={cell}>{when(o.date, shop.now)}</td>
                  <td className={cell}>{o.customer?.name ?? <span className="text-ink-2">No customer</span>}</td>
                  <td className={cell}>{plural(orderSums(o).units, "item")}</td>
                  <td className={cn(cell, "text-end tabular-nums")}>{shop.cash(orderSums(o).total)}</td>
                  <td className={cn(cell, "pe-3 text-end")}>
                    {onDelete && (
                      <button type="button" aria-label={`Delete ${o.number}`} onClick={() => setGone(o)} className={cn(quiet, "focus-ring-inset")}>
                        <TrashIcon />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="border-t border-line md:hidden">
            {drafts.map((o) => (
              <li key={o.id} className="flex items-center border-b border-line last:border-b-0">
                <button type="button" onClick={() => open(o.id)} className="min-w-0 flex-1 px-4 py-3 text-start text-[14px] focus-ring-inset active:bg-(--row-over)">
                  <span className="flex justify-between gap-3">
                    <span className="font-[650]">{o.number}</span>
                    <span className="tabular-nums">{shop.cash(orderSums(o).total)}</span>
                  </span>
                  <span className="block truncate">{o.customer?.name ?? "No customer"}</span>
                  <span className="block truncate text-[13px] text-ink-2">
                    {when(o.date, shop.now)} • {plural(orderSums(o).units, "item")}
                  </span>
                </button>
                {onDelete && (
                  <button type="button" aria-label={`Delete ${o.number}`} onClick={() => setGone(o)} className={cn(quiet, "me-2")}>
                    <TrashIcon />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <Window
        open={!!gone}
        onOpenChange={(on) => !on && setGone(null)}
        title="Delete draft?"
        note="Asks before the draft is deleted"
        actions={
          <>
            <button type="button" className={white} onClick={() => setGone(null)}>
              Cancel
            </button>
            <button
              type="button"
              className={danger}
              onClick={() => {
                if (gone) onDelete?.(gone)
                setGone(null)
              }}
            >
              Delete draft
            </button>
          </>
        }
      >
        <p>Draft {gone?.number} is deleted for good. This can&rsquo;t be undone.</p>
      </Window>
    </>
  )
}

/* ------------------------------------------------------------ one order -- */

function OrderPage({ order: o, rows, panel: first }: { order: Order; rows: Order[]; panel?: "fulfill" | "cancel" }) {
  const shop = useShop()
  const { cash, go, canEdit } = shop
  const sums = orderSums(o)
  const open = openLines(o)
  const live = canEdit && !o.canceled
  const [sending, setSending] = React.useState(first === "fulfill" && live && open.length > 0)
  const [canceling, setCanceling] = React.useState(first === "cancel")
  const [invoicing, setInvoicing] = React.useState(false)
  const [paying, setPaying] = React.useState(false)

  /* The notes and the tags wait for Save in the bar at the top. */
  const [note, setNote] = React.useState<string | null>(null)
  const [tags, setTags] = React.useState<string[] | null>(null)
  const [saving, setSaving] = React.useState(false)
  const oldTags = o.tags ?? NONE
  const newNote = note !== null && note.trim() !== (o.note ?? "")
  const newTags = tags !== null && tags.join("\n") !== oldTags.join("\n")
  const clear = () => {
    setNote(null)
    setTags(null)
  }
  async function save() {
    const patch: Partial<Order> = { ...(newNote && { note: note!.trim() || undefined }), ...(newTags && { tags: tags! }) }
    const added = newTags ? tags!.filter((t) => !oldTags.includes(t)) : NONE
    const gone = newTags ? oldTags.filter((t) => !tags!.includes(t)) : NONE
    const events = [
      ...(newNote ? [event(shop, patch.note ? "changed the note on this order" : "removed the note from this order")] : []),
      ...(added.length ? [event(shop, `added the ${added.length === 1 ? "tag" : "tags"} ${added.join(", ")}`)] : []),
      ...(gone.length ? [event(shop, `removed the ${gone.length === 1 ? "tag" : "tags"} ${gone.join(", ")}`)] : []),
    ]
    setSaving(true)
    const ok = await shop.act([o.id], { type: "details", note: newNote ? (patch.note ?? "") : undefined, tags: patch.tags }, (x) => log({ ...x, ...patch }, ...events), "Order saved")
    setSaving(false)
    /* When it failed the words stay, to try again. */
    if (ok) clear()
  }
  useDraft(newNote || newTags ? { label: "Unsaved changes", bar: true, ready: true, busy: saving, save, discard: clear } : null)

  const at = rows.findIndex((r) => r.id === o.id)
  const before = at > 0 ? rows[at - 1] : undefined
  const after = at >= 0 ? rows[at + 1] : undefined
  const step = (to?: Order) => to && go({ page: "order", id: to.id })
  useKeys({ k: () => step(before), j: () => step(after) })

  /* What opens or closes here takes the focus with it, so the keyboard never starts over. */
  const root = React.useRef<HTMLDivElement>(null)
  const sent = o.fulfillments?.length ?? 0
  const seen = React.useRef({ sending, sent })
  React.useEffect(() => {
    const was = seen.current
    seen.current = { sending, sent }
    if (was.sending === sending && was.sent === sent) return
    const at = document.activeElement
    if (at && at !== document.body && root.current?.contains(at)) return
    const to = sent > was.sent ? "[data-sent]" : sending ? "[data-fulfill] button[role=checkbox]" : "[data-fulfill]"
    const all = root.current?.querySelectorAll<HTMLElement>(to)
    all?.[sent > was.sent ? all.length - 1 : 0]?.focus({ preventScroll: true })
  }, [sending, sent])

  const refundable = live && (sums.units > 0 || sums.net > 0)
  const cancelNo = o.fulfillments?.length ? "Cancel what was sent first" : undefined
  const archive = () => void shop.act([o.id], { type: o.archived ? "unarchive" : "archive" }, archived(shop, !o.archived), o.archived ? "Order unarchived" : "Order archived")
  const copy = () => {
    const customer = o.customer && { customer: o.customer, shipTo: o.shipTo, billTo: o.billTo }
    go({ page: "create", start: { ...customer, lines: o.lines.map((l) => ({ ...l, id: newId("line") })), discount: o.discount, shipping: o.shipping, tax: o.tax, tags: o.tags } })
  }
  const canPay = live && sums.balance > 0

  return (
    <div ref={root} className={wide}>
      <PageTitle
        trail={<Crumbs home="orders" icon={<InboxIcon play="none" />} />}
        badges={
          <span className="ms-1.5 flex flex-wrap gap-1 max-md:ms-0 max-md:mb-1 max-md:basis-full">
            <PaymentBadge order={o} />
            {o.canceled ? <Badge tone="grey">Canceled</Badge> : <FulfillmentBadge order={o} />}
            {o.archived && <Badge tone="grey">Archived</Badge>}
          </span>
        }
        sub={`${fullDate(o.date)}${o.channel ? ` from ${o.channel}` : ""}`}
        actions={
          <>
            {refundable && (
              <button type="button" className={cn(grey, "max-md:hidden")} onClick={() => go({ page: "refund", id: o.id })}>
                {sums.net > 0 ? "Refund" : "Restock"}
              </button>
            )}
            {live && (
              <button type="button" className={cn(grey, "max-md:hidden")} onClick={() => go({ page: "edit", id: o.id })}>
                Edit
              </button>
            )}
            <button type="button" className={cn(grey, "max-md:hidden")} onClick={() => shop.print([o.id])}>
              Print
            </button>
            {(canEdit || shop.canCreate) && (
              <DropdownMenu>
                <DropdownMenuTrigger className={cn(grey, "max-md:size-10 max-md:px-0")}>
                  <span className="max-md:sr-only">More actions</span>
                  <ChevronDownIcon className="-me-1 max-md:hidden" />
                  <MoreIcon className="md:hidden" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" {...menuLook}>
                  {refundable && (
                    <DropdownMenuItem className={cn(option, "md:hidden")} onSelect={() => go({ page: "refund", id: o.id })}>
                      <UndoIcon />
                      {sums.net > 0 ? "Refund" : "Restock"}
                    </DropdownMenuItem>
                  )}
                  {live && (
                    <DropdownMenuItem className={cn(option, "md:hidden")} onSelect={() => go({ page: "edit", id: o.id })}>
                      <PencilIcon />
                      Edit
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem className={cn(option, "md:hidden")} onSelect={() => shop.print([o.id])}>
                    <PrinterIcon />
                    Print
                  </DropdownMenuItem>
                  {shop.canCreate && (
                    <DropdownMenuItem className={option} onSelect={copy}>
                      <CopyIcon />
                      Duplicate
                    </DropdownMenuItem>
                  )}
                  {canEdit && (
                    <DropdownMenuItem className={option} onSelect={archive}>
                      <ArchiveIcon />
                      {o.archived ? "Unarchive" : "Archive"}
                    </DropdownMenuItem>
                  )}
                  {live && (
                    <DropdownMenuItem variant="destructive" className={cn(option, cancelNo && "h-auto py-1")} disabled={!!cancelNo} onSelect={() => setCanceling(true)}>
                      <CircleXIcon />
                      <span>
                        Cancel order
                        {cancelNo && <span className="block text-[12px] font-[450]">{cancelNo}</span>}
                      </span>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <span className="ms-1 flex gap-0.5">
              <Tip label="Previous order" keys="K">
                <button type="button" aria-label="Previous order" aria-keyshortcuts="k" disabled={!before} onClick={() => step(before)} className={cn(grey, "w-7 rounded-e-[3px] px-0 max-md:w-10 max-md:px-0")}>
                  <ChevronUpIcon />
                </button>
              </Tip>
              <Tip label="Next order" keys="J">
                <button type="button" aria-label="Next order" aria-keyshortcuts="j" disabled={!after} onClick={() => step(after)} className={cn(grey, "w-7 rounded-s-[3px] px-0 max-md:w-10 max-md:px-0")}>
                  <ChevronDownIcon />
                </button>
              </Tip>
            </span>
          </>
        }
      >
        {o.number}
      </PageTitle>

      <div className="mt-[29px] max-md:mt-3">
        {o.canceled && (
          <div className="mb-4 flex items-start gap-2 rounded-[12px] bg-(--owed) px-4 py-3 text-(--owed-ink) max-md:rounded-none">
            <CircleAlertIcon play="none" className="mt-0.5 shrink-0" />
            <p>
              <b className="font-[600]">Canceled {inText(when(o.canceled.date, shop.now))}.</b> {o.canceled.reason}
              {o.canceled.note && `. ${o.canceled.note}`}
              {sums.net > 0 && `. ${cash(sums.net)} was not refunded yet.`}
            </p>
          </div>
        )}
        <Columns2
          side={
            <>
              <NotesCard note={note} saved={o.note} onChange={setNote} canEdit={canEdit} />
              {o.channel && (
                <section className={cn(card, "p-4")}>
                  <h2 className={heading}>Channel information</h2>
                  <p className="mt-2 text-ink-2">Channel</p>
                  <p className="mt-1">{o.channel}</p>
                </section>
              )}
              <CustomerCard order={o} />
              <section className={cn(card, "p-4")}>
                <h2 className={cn(heading, "mb-2")}>Tags</h2>
                {canEdit ? (
                  <TagField label="Tags" tags={tags ?? oldTags} onChange={setTags} known={[...new Set(shop.orders.flatMap((x) => x.tags ?? NONE))].sort()} />
                ) : oldTags.length ? (
                  <Tags tags={oldTags} />
                ) : (
                  <p className="text-ink-2">No tags</p>
                )}
              </section>
            </>
          }
        >
          {open.length > 0 &&
            (sending ? (
              <FulfillCard order={o} open={open} onClose={() => setSending(false)} />
            ) : (
              <section className={cn(card, "p-4")}>
                <div className="flex items-center justify-between">
                  <Stamp tone="wait" icon={<InboxIcon play="none" />}>
                    Unfulfilled ({count(open)})
                  </Stamp>
                  <button type="button" onClick={() => shop.print([o.id])} className={cn(button, "px-2 hover:bg-(--chip)")}>
                    Print packing slip
                  </button>
                </div>
                <ShippingBox order={o} />
                <Items order={o} units={open} />
                {live && (
                  <div className="mt-2 flex flex-wrap justify-end gap-2 max-md:grid max-md:grid-cols-1">
                    <span className="flex">
                      <button type="button" data-fulfill className={cn(white, "rounded-e-none max-md:flex-1")} onClick={() => setSending(true)}>
                        Mark as fulfilled
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger aria-label="More ways to fulfill" className={cn(white, "-ms-px w-7 rounded-s-none px-0 max-md:w-11 max-md:px-0")}>
                          <ChevronDownIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" {...menuLook}>
                          <DropdownMenuItem className={option} onSelect={() => fulfill(shop, o, open, NONE, true)}>
                            <PackageCheckIcon />
                            Fulfill everything now
                          </DropdownMenuItem>
                          <DropdownMenuItem className={option} onSelect={() => setSending(true)}>
                            <TruckIcon />
                            Add tracking
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </span>
                    {shop.p.onCreateLabel && (
                      <button type="button" className={strong} onClick={() => shop.p.onCreateLabel!(o)}>
                        Create shipping label
                      </button>
                    )}
                  </div>
                )}
              </section>
            ))}
          {o.fulfillments?.map((f, n) => (
            <SentCard key={f.id} order={o} sent={f} name={`${o.number}-F${n + 1}`} canEdit={live} />
          ))}
          <RemovedCard order={o} />

          <section className={cn(card, "p-4")}>
            <Stamp tone={sums.balance > 0 && !o.canceled ? "owed" : "grey"} icon={<ReceiptIcon play="none" />}>
              {PAYMENT[paymentOf(o)]}
            </Stamp>
            <Bill order={o} />
            {(canPay || (live && sums.balance < 0) || (canEdit && o.canceled && sums.net > 0)) && (
              <div className="mt-2 flex justify-end gap-2">
                {canPay ? (
                  <>
                    {o.customer?.email && (
                      <button type="button" className={white} onClick={() => setInvoicing(true)}>
                        Send invoice
                      </button>
                    )}
                    <button type="button" className={strong} onClick={() => setPaying(true)}>
                      Mark as paid
                    </button>
                  </>
                ) : (
                  <button type="button" className={strong} onClick={() => go({ page: "refund", id: o.id })}>
                    Refund {cash(o.canceled ? sums.net : -sums.balance)}
                  </button>
                )}
              </div>
            )}
          </section>
          <Timeline order={o} />
        </Columns2>
      </div>

      {live && <CancelWindow open={canceling && !cancelNo} orders={[o]} onClose={() => setCanceling(false)} />}
      <Window
        open={paying}
        onOpenChange={setPaying}
        title="Mark as paid"
        note="Asks before the order is marked as paid"
        actions={
          <>
            <button type="button" className={white} onClick={() => setPaying(false)}>
              Cancel
            </button>
            <button
              type="button"
              className={strong}
              onClick={() => {
                setPaying(false)
                void pay(shop, o)
              }}
            >
              Mark as paid
            </button>
          </>
        }
      >
        <p>If you received {cash(sums.balance)} outside of {shop.p.appName ?? "this shop"}, mark this order as paid.</p>
      </Window>
      <InvoiceWindow
        open={invoicing}
        onClose={() => setInvoicing(false)}
        email={o.customer?.email ?? ""}
        amount={sums.balance}
        action="Send invoice"
        onSend={(email) => {
          setInvoicing(false)
          const made = event(shop, `sent an invoice for ${cash(sums.balance)} to ${email}`)
          void shop.act([o.id], { type: "invoice", email }, (x) => log(x, made), "Invoice sent")
        }}
      />
    </div>
  )
}

const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function InvoiceWindow({ open, onClose, email: first, amount, action, onSend }: { open: boolean; onClose: () => void; email: string; amount: number; action: string; onSend: (email: string) => void }) {
  const { cash } = useShop()
  const [to, setTo] = React.useState<string | null>(null)
  const [tried, setTried] = React.useState(false)
  const value = (to ?? first).trim()
  const ok = email.test(value)
  return (
    <Window
      open={open}
      onOpenChange={(on) => !on && onClose()}
      title="Send invoice"
      note={`An invoice for ${cash(amount)}`}
      onSubmit={() => (ok ? onSend(value) : setTried(true))}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            {action}
          </button>
        </>
      }
    >
      <p className="mb-4">
        The customer gets an email with the items and a link to pay <b className="font-[600]">{cash(amount)}</b>.
      </p>
      <Labeled label="To" error={tried && !ok ? "Enter an email address" : undefined}>
        {(ids) => <input {...ids} type="email" autoComplete="off" value={to ?? first} onChange={(e) => setTo(e.target.value)} className={field} />}
      </Labeled>
    </Window>
  )
}

function ShippingBox({ order: o, children }: { order: Order; children?: React.ReactNode }) {
  return (
    <div className={cn(box, "mt-2 flex min-h-[49px] items-start gap-1.5 px-[15px] py-3.5")}>
      <TruckIcon play="none" className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p>{o.shipping?.name ?? "No shipping needed"}</p>
        {children}
      </div>
    </div>
  )
}

function Items({ order: o, units, gone }: { order: Order; units: OrderUnits[]; gone?: boolean }) {
  const { cash } = useShop()
  return (
    <ul className={cn(box, "mt-2")}>
      {units.map((u, n) => {
        const l = o.lines.find((x) => x.id === u.line)
        return l && <ItemRow key={u.line + n} line={l} gone={gone} end={<Times price={cash(l.price)} quantity={u.quantity} total={cash(l.price * u.quantity)} />} />
      })}
    </ul>
  )
}

/** Tracking numbers with their carriers. */
function TrackingFields({ tracking, onChange }: { tracking: OrderTracking[]; onChange: (tracking: OrderTracking[]) => void }) {
  const { p } = useShop()
  const set = (n: number, patch: Partial<OrderTracking>) => onChange(tracking.map((t, i) => (i === n ? { ...t, ...patch } : t)))
  return (
    <div className="grid gap-3">
      {tracking.map((t, n) => (
        <div key={n} className="flex items-end gap-3 max-sm:flex-wrap">
          <Labeled label="Tracking number" className="flex-1 max-sm:basis-full">
            {(ids) => <input {...ids} value={t.number} autoComplete="off" maxLength={60} onChange={(e) => set(n, { number: e.target.value })} className={field} />}
          </Labeled>
          <Labeled label="Shipping carrier" className="flex-1">
            {(ids) => <Pick {...ids} value={t.carrier ?? ""} onChange={(carrier) => set(n, { carrier })} options={[...(p.carriers ?? NONE).map((c) => c.name), "Other"].map((c) => ({ value: c, label: c }))} />}
          </Labeled>
          {tracking.length > 1 && (
            <button type="button" aria-label={`Remove tracking number ${n + 1}`} onClick={() => onChange(tracking.filter((_, i) => i !== n))} className={cn(quiet, "mb-0.5")}>
              <XIcon />
            </button>
          )}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...tracking, { number: "" }])} className="flex h-6 w-fit items-center gap-1 rounded-md pe-1.5 font-[450] focus-ring hover:underline max-md:h-10">
        <PlusIcon size={14} className="mx-px rounded-full border border-current" />
        Add another tracking number
      </button>
    </div>
  )
}
const cleanTracking = (all: OrderTracking[]) => all.map((t) => ({ number: t.number.trim(), ...(t.carrier && { carrier: t.carrier }) })).filter((t) => t.number)

function FulfillCard({ order: o, open, onClose }: { order: Order; open: OrderUnits[]; onClose: () => void }) {
  const shop = useShop()
  const [amounts, setAmounts] = React.useState<Record<string, number>>({})
  const [tracking, setTracking] = React.useState<OrderTracking[]>([{ number: "" }])
  const [notify, setNotify] = React.useState(!!mail(o))
  const [busy, setBusy] = React.useState(false)
  const of = (u: OrderUnits) => Math.min(u.quantity, amounts[u.line] ?? u.quantity)
  const units = open.map((u) => ({ line: u.line, quantity: of(u) })).filter((u) => u.quantity > 0)
  const total = count(units)
  const ship = async () => {
    setBusy(true)
    const ok = await fulfill(shop, o, units, cleanTracking(tracking), notify)
    setBusy(false)
    if (ok) onClose()
  }
  return (
    <section data-fulfill className={cn(card, "p-4")}>
      <div className="flex items-center justify-between">
        <Stamp tone="wait" icon={<InboxIcon play="none" />}>
          Unfulfilled ({count(open)})
        </Stamp>
        <button type="button" onClick={() => shop.print([o.id])} className={cn(button, "px-2 hover:bg-(--chip)")}>
          Print packing slip
        </button>
      </div>
      <ShippingBox order={o} />
      <div className={cn(box, "mt-2 overflow-hidden")}>
        <label className="flex h-14 items-center gap-2 px-3">
          <Checkbox className={tick} aria-label="Select all items" checked={total === count(open) ? true : total ? "indeterminate" : false} onCheckedChange={() => setAmounts(Object.fromEntries(open.map((u) => [u.line, total === count(open) ? 0 : u.quantity])))} />
          <span role="status">{plural(total, "item")} selected</span>
        </label>
        <ul className="border-t border-line">
          {open.map((u) => {
            const l = o.lines.find((x) => x.id === u.line)
            const n = of(u)
            return (
              l && (
                <ItemRow
                  key={u.line}
                  line={l}
                  className={n ? "bg-(--fill)" : undefined}
                  lead={
                    <span className="flex h-10 w-5 shrink-0 items-center">
                      <Checkbox className={tick} aria-label={`Fulfill ${l.title}`} checked={n === 0 ? false : n < u.quantity ? "indeterminate" : true} onCheckedChange={() => setAmounts({ ...amounts, [u.line]: n === u.quantity ? 0 : u.quantity })} />
                    </span>
                  }
                  end={
                    <>
                      {!!l.weight && (
                        <span>
                          {l.weight} {shop.p.weightUnit ?? "lb"}
                        </span>
                      )}
                      <span aria-hidden className="mx-2.5 text-ink-2">
                        ×
                      </span>
                      <Quantity label={`How many of ${l.title}`} value={n} max={u.quantity} of={`of ${u.quantity}`} onChange={(v) => setAmounts({ ...amounts, [u.line]: v })} className="w-[98px]" />
                    </>
                  }
                />
              )
            )
          })}
        </ul>
      </div>
      <div className="mt-2">
        <TrackingFields tracking={tracking} onChange={setTracking} />
      </div>
      {mail(o) && (
        <div className="mt-2">
          <Check checked={notify} onChange={setNotify}>
            Send a notification to the customer
          </Check>
        </div>
      )}
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" className={white} disabled={busy} onClick={onClose}>
          Cancel
        </button>
        <button type="button" className={strong} disabled={!total || busy} onClick={ship}>
          Mark as fulfilled
        </button>
      </div>
    </section>
  )
}

function SentCard({ order: o, sent: f, name, canEdit }: { order: Order; sent: OrderFulfillment; name: string; canEdit: boolean }) {
  const shop = useShop()
  const units = sentLines(o, f)
  const [open, setOpen] = React.useState(false)
  const [tracking, setTracking] = React.useState<OrderTracking[]>(NONE)
  const [notify, setNotify] = React.useState(true)
  const [undo, setUndo] = React.useState(false)
  const returned = o.refunds?.some((r) => r.lines.some((l) => l.from === f.id))
  const change = (patch: Partial<OrderFulfillment>, words: string, details?: OrderEvent["details"]) => {
    const made = event(shop, words, details)
    return (x: Order) => log({ ...x, fulfillments: x.fulfillments?.map((y) => (y.id === f.id ? { ...y, ...patch } : y)) }, made)
  }
  const edit = () => {
    setTracking(f.tracking?.length ? f.tracking : [{ number: "" }])
    setOpen(true)
  }
  function save() {
    const next = cleanTracking(tracking)
    setOpen(false)
    void shop.act([o.id], { type: "tracking", fulfillment: f.id, tracking: next, notify }, change({ tracking: next }, next.length ? `changed the tracking of ${name}` : `removed the tracking of ${name}`, next.map((t) => ({ label: t.carrier || "Tracking number", value: t.number }))), "Tracking saved")
  }
  function arrive() {
    const date = shop.stamp()
    void shop.act([o.id], { type: "delivered", fulfillment: f.id, date }, change({ delivered: date }, `marked ${name} as delivered`), "Marked as delivered")
  }
  function takeBack() {
    setUndo(false)
    const made = event(shop, `canceled the fulfillment of ${plural(count(f.lines), "item")}`, itemList(o, f.lines))
    void shop.act([o.id], { type: "unfulfill", fulfillment: f.id }, (x) => log({ ...x, fulfillments: x.fulfillments?.filter((y) => y.id !== f.id) }, made), "Fulfillment canceled")
  }
  return (
    <section data-sent tabIndex={-1} aria-label={name} className={cn(card, "p-4 outline-none")}>
      <div className="flex items-center gap-2">
        <Stamp tone="grey" icon={<PackageCheckIcon play="none" />}>
          {f.delivered ? "Delivered" : "Fulfilled"} ({count(units)})
        </Stamp>
        <span className="text-ink-2">{name}</span>
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`More for ${name}`} className={cn(quiet, "ms-auto")}>
            <MoreIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" {...menuLook}>
            <DropdownMenuItem className={option} onSelect={() => shop.print([o.id])}>
              <PrinterIcon />
              Print packing slip
            </DropdownMenuItem>
            {canEdit && (
              <>
                <DropdownMenuItem className={option} onSelect={edit}>
                  <TruckIcon />
                  {f.tracking?.length ? "Edit tracking" : "Add tracking"}
                </DropdownMenuItem>
                {!f.delivered && (
                  <DropdownMenuItem className={option} onSelect={arrive}>
                    <PackageCheckIcon />
                    Mark as delivered
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem variant="destructive" className={cn(option, returned && "h-auto py-1")} disabled={returned} onSelect={() => setUndo(true)}>
                  <CircleXIcon />
                  <span>
                    Cancel fulfillment
                    {returned && <span className="block text-[12px] font-[450]">Items of it were returned</span>}
                  </span>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <ShippingBox order={o}>
        <p className="text-ink-2">
          Sent {inText(when(f.date, shop.now))}
          {f.delivered && `, delivered ${inText(when(f.delivered, shop.now))}`}
        </p>
        {f.tracking?.map((t) => {
          const href = shop.p.carriers?.find((c) => c.name === t.carrier)?.href?.replace("{number}", encodeURIComponent(t.number))
          return (
            <p key={t.number} className="wrap-anywhere">
              {t.carrier && `${t.carrier}: `}
              {href ? (
                <a href={href} onClick={(e) => followLink(e, href, shop.p.onNavigate)} className={link}>
                  {t.number}
                </a>
              ) : (
                t.number
              )}
            </p>
          )
        })}
      </ShippingBox>
      {units.length > 0 && <Items order={o} units={units} />}
      {canEdit && !f.tracking?.length && !f.delivered && (
        <div className="mt-2 flex justify-end">
          <button type="button" className={white} onClick={edit}>
            Add tracking
          </button>
        </div>
      )}
      <Window
        open={open}
        onOpenChange={setOpen}
        title={f.tracking?.length ? "Edit tracking" : "Add tracking"}
        note={`Tracking numbers of ${name}`}
        onSubmit={save}
        actions={
          <>
            <button type="button" className={white} onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={strong}>
              Save
            </button>
          </>
        }
      >
        <TrackingFields tracking={tracking} onChange={setTracking} />
        {mail(o) && (
          <div className="mt-3">
            <Check checked={notify} onChange={setNotify}>
              Send a notification to the customer
            </Check>
          </div>
        )}
      </Window>
      <Window
        open={undo}
        onOpenChange={setUndo}
        title="Cancel fulfillment?"
        note="Asks before the fulfillment is canceled"
        actions={
          <>
            <button type="button" className={white} onClick={() => setUndo(false)}>
              Keep it
            </button>
            <button type="button" className={danger} onClick={takeBack}>
              Cancel fulfillment
            </button>
          </>
        }
      >
        <p>The {plural(count(f.lines), "item")} of {name} go back to unfulfilled, and the tracking is removed.</p>
      </Window>
    </section>
  )
}

/** What was taken off before it left, and what came back after. */
function RemovedCard({ order: o }: { order: Order }) {
  const add = (from: boolean) => {
    const all = new Map<string, number>()
    for (const r of o.refunds ?? NONE) for (const l of r.lines) if (!!l.from === from) all.set(l.line, (all.get(l.line) ?? 0) + l.quantity)
    return [...all].map(([line, quantity]) => ({ line, quantity }))
  }
  return [
    { name: "Removed", units: add(false) },
    { name: "Returned", units: add(true) },
  ].map(
    ({ name, units }) =>
      units.length > 0 && (
        <section key={name} className={cn(card, "p-4")}>
          <Stamp tone="grey">
            {name} ({count(units)})
          </Stamp>
          <Items order={o} units={units} gone />
        </section>
      )
  )
}

/** What the order costs, line by line, and what was paid. The edit page passes the order as it will be. */
function Bill({ order: o, shippingLabel, taxNote }: { order: Order; shippingLabel?: React.ReactNode; taxNote?: string }) {
  const { cash, p } = useShop()
  const s = orderSums(o)
  const d = o.discount
  const reasons = [...new Set((o.refunds ?? NONE).filter((r) => r.amount && r.reason).map((r) => r.reason))].join(", ")
  return (
    <div className={cn(box, "mt-2")}>
      <dl className="px-3 py-2">
        {o.original !== undefined && o.original !== s.total && <Sum label="Original order" amount={cash(o.original)} faint />}
        <Sum label="Subtotal" note={plural(s.units, "item")} amount={cash(s.subtotal)} />
        {d && <Sum label="Discount" note={[d.name, d.kind === "percent" && `${d.value}%`].filter(Boolean).join(", ") || (d.kind === "shipping" ? "Free shipping" : "Custom")} amount={s.off ? `-${cash(s.off)}` : cash(0)} />}
        {(o.shipping || shippingLabel) && <Sum label={shippingLabel ?? "Shipping"} note={[o.shipping?.name ?? "None", s.weight > 0 && `(${s.weight} ${p.weightUnit ?? "lb"})`].filter(Boolean).join(" ")} amount={cash(s.shipping)} />}
        {o.tax && <Sum label="Tax" note={taxNote ?? `${o.tax.name} ${o.tax.rate}%`} amount={cash(s.tax)} />}
        {s.adjust !== 0 && <Sum label="Adjustment" note={s.adjust > 0 ? "Refunded on top of the items" : "Kept from a refund"} amount={cash(-s.adjust)} />}
        <Sum label="Total" amount={cash(s.total)} bold />
      </dl>
      <dl className="border-t border-line px-3 py-2">
        <Sum label="Paid" note={s.paid ? undefined : o.terms} amount={cash(s.paid)} />
        {s.refunded > 0 && (
          <>
            <Sum label="Refunded" note={reasons ? `Reason: ${reasons}` : undefined} amount={`-${cash(s.refunded)}`} />
            <Sum label="Net payment" amount={cash(s.net)} bold />
          </>
        )}
        {s.balance !== 0 && s.paid + s.refunded + (o.original ?? 0) > 0 && <Sum label={s.balance > 0 ? "Balance" : "Owed to customer"} amount={cash(Math.abs(s.balance))} bold />}
      </dl>
    </div>
  )
}

/* ------------------------------------------------------------- timeline -- */

function Timeline({ order: o }: { order: Order }) {
  const shop = useShop()
  const [posting, setPosting] = React.useState(false)
  const events = [...(o.events ?? NONE)].map((e, n) => ({ e, n, at: time(e.date) })).sort((a, b) => b.at - a.at || b.n - a.n)
  const days: { name: string; events: OrderEvent[] }[] = []
  for (const { e, at } of events) {
    const gone = Math.floor(shop.now / DAY) - Math.floor(at / DAY)
    const name = gone < 2 ? dayName(at, shop.now) : DATE.long.format(at)
    if (days.at(-1)?.name === name) days.at(-1)!.events.push(e)
    else days.push({ name, events: [e] })
  }
  const [seen] = React.useState(() => new Set(o.events?.map((e) => e.id)))
  async function post(words: string) {
    const made: OrderEvent = { id: newId("comment"), date: shop.stamp(), who: shop.me.id, comment: words }
    setPosting(true)
    const ok = await shop.act([o.id], { type: "comment", event: made }, (x) => log(x, made))
    setPosting(false)
    return ok
  }
  return (
    <section aria-label="Timeline" className="max-md:px-4">
      <h2 className={cn(heading, "ps-4 max-md:ps-0")}>Timeline</h2>
      <div className="relative mt-2">
        <span aria-hidden className="absolute start-[35px] top-10 bottom-3 w-0.5 bg-line max-md:start-[7px]" />
        {shop.canEdit && (
          <>
            <Composer face={<Face name={shop.me.name} seed={shop.me.id} className="size-10 rounded-lg text-[15px]" />} busy={posting} onPost={post} />
            <p className="mt-1 text-end text-[12px] text-ink-2">Your customer never sees these comments</p>
          </>
        )}
        {days.map((d) => (
          <div key={d.name}>
            <h3 className="mt-7 mb-2 ps-[67px] text-[12px] font-[500] text-ink-2 first:mt-0 max-md:ps-7">{d.name}</h3>
            <ol>
              {d.events.map((e) => (
                <li key={e.id} className={cn("relative", !seen.has(e.id) && "animate-[counter-new_250ms_var(--motion-out)]")}>
                  {e.comment !== undefined ? <Comment order={o} event={e} /> : <Happened event={e} />}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}

function nameOf(shop: Shop, who?: string) {
  return !who ? undefined : who === shop.me.id ? "You" : (shop.staff.find((s) => s.id === who)?.name ?? "Someone")
}

function Happened({ event: e }: { event: OrderEvent }) {
  const shop = useShop()
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const who = nameOf(shop, e.who)
  const line = `${who ? `${who} ` : ""}${e.text ?? ""}${/[.?!)]$/.test(e.text ?? "") ? "" : "."}`
  return (
    <div className="flex items-start gap-3 py-2 ps-[67px] max-md:ps-7">
      <span aria-hidden className="absolute start-[28px] top-2.5 flex size-4 items-center justify-center rounded-[5px] bg-(--grey) max-md:start-0">
        <span className="size-2 rounded-[3px] bg-ink-2" />
      </span>
      <div className="min-w-0 flex-1">
        {e.details?.length ? (
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="rounded-[4px] text-start wrap-anywhere focus-ring hover:underline max-md:min-h-10">
            {line}
            <ChevronDownIcon size={14} className={cn("ms-1 inline-block align-[-2px] transition-[rotate] duration-(--motion-base)", open && "rotate-180")} />
          </button>
        ) : (
          <p className="wrap-anywhere">{line}</p>
        )}
        {e.details && (
          <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-(--motion-base)", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
            <dl className="min-h-0 overflow-hidden">
              {e.details.map((d, n) => (
                <div key={n} className="flex gap-3 pt-1 text-[12px]">
                  <dt className="min-w-0 text-ink-2">{d.label}</dt>
                  <dd className="ms-auto text-end wrap-anywhere">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
      <time dateTime={e.date} title={fullDate(e.date)} className="shrink-0 text-[12px] leading-5 text-ink-2">
        {ago(e.date, shop.now)}
      </time>
    </div>
  )
}

/** Order numbers become links, and names of staff stand out. */
function Linked({ words: all }: { words: string }) {
  const { orders, staff, go } = useShop()
  const parts = all.split(/(#D?\d+|@[\p{L}]+(?: [\p{Lu}][\p{L}]+)?)/u)
  return (
    <p className="wrap-anywhere whitespace-pre-wrap">
      {parts.map((part, n) => {
        const to = part.startsWith("#") && orders.find((o) => o.number === part)
        if (to)
          return (
            <button key={n} type="button" onClick={() => go({ page: "order", id: to.id })} className={link}>
              {part}
            </button>
          )
        return part.startsWith("@") && staff.some((s) => part === `@${s.name}`) ? (
          <span key={n} className="rounded-[4px] bg-(--new) px-1 font-[550] text-(--new-ink)">
            {part}
          </span>
        ) : (
          part
        )
      })}
    </p>
  )
}

function Comment({ order: o, event: e }: { order: Order; event: OrderEvent }) {
  const shop = useShop()
  const [editing, setEditing] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [sure, setSure] = React.useState(false)
  const mine = shop.canEdit && e.who === shop.me.id
  const name = mine ? shop.me.name : (nameOf(shop, e.who) ?? "Someone")
  async function save(words: string) {
    const next = { ...e, comment: words, edited: true }
    if (words === e.comment) {
      setEditing(false)
      return true
    }
    /* The words stay in the box until they are saved. */
    setSaving(true)
    const saved = await shop.act([o.id], { type: "comment-edit", event: next }, (x) => ({ ...x, events: x.events?.map((y) => (y.id === e.id ? next : y)) }))
    setSaving(false)
    if (saved) setEditing(false)
    return saved
  }
  return (
    <article className={cn(card, "my-2 flex gap-3 p-4 max-md:rounded-[12px]")}>
      <Face name={name} seed={e.who ?? name} className="size-10 rounded-lg text-[15px] max-md:size-8 max-md:text-[12px]" />
      <div className="min-w-0 flex-1">
        <div className="flex min-h-5 items-center gap-2">
          <h4 className="truncate font-[600]">{name}</h4>
          <span className="shrink-0 text-[12px] text-ink-2">
            {ago(e.date, shop.now)}
            {e.edited && ", edited"}
          </span>
          {mine && !editing && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="More for this comment" className={cn(quiet, "-my-1 ms-auto")}>
                <MoreIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" {...menuLook}>
                <DropdownMenuItem className={option} onSelect={() => setEditing(true)}>
                  <PencilIcon />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" className={option} onSelect={() => setSure(true)}>
                  <TrashIcon />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        {editing ? <Composer first={e.comment} busy={saving} onPost={save} onCancel={() => setEditing(false)} /> : <Linked words={e.comment ?? ""} />}
      </div>
      <Window
        open={sure}
        onOpenChange={setSure}
        title="Delete comment?"
        note="Asks before the comment is deleted"
        actions={
          <>
            <button type="button" className={white} onClick={() => setSure(false)}>
              Cancel
            </button>
            <button
              type="button"
              className={danger}
              onClick={() => {
                setSure(false)
                void shop.act([o.id], { type: "comment-delete", event: e.id }, (x) => ({ ...x, events: x.events?.filter((y) => y.id !== e.id) }), "Comment deleted")
              }}
            >
              Delete comment
            </button>
          </>
        }
      >
        <p>The comment is deleted for everyone. This can&rsquo;t be undone.</p>
      </Window>
    </article>
  )
}

function Composer({ face, first = "", busy, onPost, onCancel }: { face?: React.ReactNode; first?: string; busy?: boolean; onPost: (words: string) => Promise<boolean>; onCancel?: () => void }) {
  const { staff, orders } = useShop()
  const [value, setValue] = React.useState(first)
  const input = React.useRef<HTMLTextAreaElement>(null)
  const caret = React.useRef(first.length)
  const clean = value.trim()
  React.useEffect(() => {
    if (onCancel) input.current?.focus()
  }, [onCancel])
  function put(what: string) {
    const at = Math.min(caret.current, value.length)
    const gap = at && !/\s/.test(value[at - 1]) ? " " : ""
    setValue(`${value.slice(0, at)}${gap}${what} ${value.slice(at)}`)
    caret.current = at + gap.length + what.length + 1
  }
  /* A menu that closes gives the focus back to the words, after what it put in. */
  const back = (e: Event) => {
    e.preventDefault()
    const at = caret.current
    input.current?.focus()
    input.current?.setSelectionRange(at, at)
  }
  async function post() {
    if (!clean || busy) return
    if (onCancel) return void onPost(clean)
    setValue("")
    caret.current = 0
    /* The words come back when they could not be saved. */
    if (!(await onPost(clean))) setValue((now) => (now.trim() ? `${clean}\n\n${now}` : clean))
  }
  const list = (name: string, icon: React.ReactNode, items: { value: string; label: string }[], grid?: boolean) =>
    items.length > 0 && (
      <DropdownMenu>
        <Tip label={name}>
          <DropdownMenuTrigger aria-label={name} className={quiet}>
            {icon}
          </DropdownMenuTrigger>
        </Tip>
        <DropdownMenuContent {...menuLook} onCloseAutoFocus={back} className={cn(menuLook.className, "max-h-64", grid && "grid grid-cols-8")}>
          {items.map((i) => (
            <DropdownMenuItem key={i.value} className={cn(option, grid && "size-8 justify-center p-0 text-[16px] max-md:size-10")} onSelect={() => put(i.value)}>
              {i.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  return (
    <div className={cn("relative overflow-hidden rounded-[12px] bg-surface shadow-(--elev-card) focus-within:outline-2 focus-within:outline-(--focus)", onCancel && "mt-1")}>
      <div className="flex gap-3 px-3 pt-3 pb-3.5">
        {face}
        <textarea
          ref={input}
          rows={1}
          aria-label={onCancel ? "Edit comment" : "Write to your team"}
          placeholder="Write to your team..."
          value={value}
          maxLength={2000}
          onChange={(e) => {
            setValue(e.target.value)
            caret.current = e.target.selectionStart
          }}
          onSelect={(e) => (caret.current = e.currentTarget.selectionStart)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault()
              void post()
            } else if (e.key === "Escape" && onCancel) {
              e.stopPropagation()
              onCancel()
            }
          }}
          className="field-sizing-content max-h-60 min-h-10 min-w-0 flex-1 resize-none bg-transparent py-2.5 outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-2 max-md:text-[16px]"
        />
      </div>
      <div className="flex h-[53px] items-center gap-0.5 bg-(--head) px-3">
        {list(
          "Add an emoji",
          <SmileIcon />,
          FACES.map((f) => ({ value: f, label: f })),
          true
        )}
        {list(
          "Mention someone",
          <AtSignIcon />,
          staff.map((s) => ({ value: `@${s.name}`, label: s.name }))
        )}
        {list(
          "Link an order",
          <HashIcon />,
          orders.slice(0, 30).map((o) => ({ value: o.number, label: o.number }))
        )}
        <span className="flex-1" />
        {onCancel && (
          <button type="button" className={cn(white, "me-1.5")} onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="button" className={clean ? strong : grey} disabled={!clean || busy} onClick={() => void post()}>
          {onCancel ? "Save" : "Post"}
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------- beside the order -- */

function NotesCard({ note, saved, onChange, canEdit }: { note: string | null; saved?: string; onChange: (note: string | null) => void; canEdit: boolean }) {
  return (
    <section className={cn(card, "p-4")}>
      <div className="flex items-center justify-between">
        <h2 className={heading}>Notes</h2>
        {canEdit && note === null && (
          <Tip label="Edit note">
            <button type="button" aria-label="Edit note" onClick={() => onChange(saved ?? "")} className={cn(quiet, "-my-1 -me-1.5")}>
              <PencilIcon />
            </button>
          </Tip>
        )}
      </div>
      {note === null ? (
        <p className={cn("mt-2 wrap-anywhere whitespace-pre-wrap", !saved && "text-ink-2")}>{saved || "No notes"}</p>
      ) : (
        <textarea
          autoFocus
          aria-label="Notes"
          value={note}
          maxLength={2000}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => note.trim() === (saved ?? "") && onChange(null)}
          onFocus={(e) => e.target.setSelectionRange(note.length, note.length)}
          className={cn(field, "mt-2 field-sizing-content h-auto max-h-60 min-h-20 resize-none py-1.5 max-md:h-auto")}
        />
      )}
    </section>
  )
}

function CustomerCard({ order: o }: { order: Order }) {
  const shop = useShop()
  const [edit, setEdit] = React.useState<"contact" | "ship" | "bill" | null>(null)
  const c = o.customer
  const to = o.shipTo ?? c?.address
  const n = shop.orders.filter((x) => c && x.customer?.id === c.id).length
  const map = to && shop.p.mapHref?.(to)
  const close = () => setEdit(null)
  function save(patch: Pick<Partial<Order>, "customer" | "shipTo" | "billTo">, words: string, said: string, details?: OrderEvent["details"]) {
    close()
    const made = event(shop, words, details)
    void shop.act([o.id], { type: "customer", ...patch }, (x) => log({ ...x, ...patch }, made), said)
  }
  const line = (a: OrderAddress) => [a.name, a.line1, a.line2, a.city, a.region, a.code, a.country].filter(Boolean).join(", ")
  const part = "mt-4 text-[13px] font-[600]"
  return (
    <section className={cn(card, "p-4")}>
      <div className="flex items-center justify-between">
        <h2 className={heading}>Customer</h2>
        {shop.canEdit && c && (
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="More for the customer" className={cn(quiet, "-my-1 -me-1.5")}>
              <MoreIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" {...menuLook}>
              <DropdownMenuItem className={option} onSelect={() => setEdit("contact")}>
                <MailIcon />
                Edit contact information
              </DropdownMenuItem>
              <DropdownMenuItem className={option} onSelect={() => setEdit("ship")}>
                <TruckIcon />
                Edit shipping address
              </DropdownMenuItem>
              <DropdownMenuItem className={option} onSelect={() => setEdit("bill")}>
                <ReceiptIcon />
                Edit billing address
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      {!c ? (
        <p className="mt-2 text-ink-2">No customer</p>
      ) : (
        <>
          <p className="mt-2 font-[550] wrap-anywhere">{c.name}</p>
          <button type="button" onClick={() => shop.go({ page: "orders", view: "all", query: c.email ?? c.name })} className={cn(link, "mt-1 max-md:h-10")}>
            {plural(n, "order")}
          </button>
          <h3 className={part}>Contact information</h3>
          <div className="mt-2 grid justify-items-start">
            {c.email ? (
              <a href={`mailto:${c.email}`} onClick={(e) => followLink(e, `mailto:${c.email}`, shop.p.onNavigate)} className={cn(link, "wrap-anywhere")}>
                {c.email}
              </a>
            ) : (
              <p className="text-ink-2">No email</p>
            )}
            <p className={c.phone ? undefined : "text-ink-2"}>{c.phone ?? "No phone number"}</p>
          </div>
          <h3 className={part}>Shipping address</h3>
          <div className="mt-2">
            <AddressText address={to} />
            {map && (
              <a href={map} onClick={(e) => followLink(e, map, shop.p.onNavigate)} className={link}>
                Show on a map
              </a>
            )}
          </div>
          <h3 className={part}>Billing address</h3>
          <div className="mt-2">{o.billTo ? <AddressText address={o.billTo} /> : <p className="text-ink-2">The same address</p>}</div>
        </>
      )}
      {c && edit === "contact" && (
        <CustomerWindow
          title="Edit contact information"
          note="It changes on this order only."
          first={c}
          onClose={close}
          onSave={(next) =>
            save({ customer: { ...c, ...next } }, "changed the contact information on this order", "Contact information saved", [
              { label: "Name", value: next.name },
              ...(next.email ? [{ label: "Email", value: next.email }] : []),
              ...(next.phone ? [{ label: "Phone", value: next.phone }] : []),
            ])
          }
        />
      )}
      {c && edit === "ship" && <AddressWindow title="Edit shipping address" first={to ?? { name: c.name, line1: "", city: "", country: "" }} onClose={close} onSave={(a) => save({ shipTo: a }, "changed the shipping address on this order", "Shipping address saved", [{ label: "Now", value: line(a) }])} />}
      {c && edit === "bill" && (
        <AddressWindow
          title="Edit billing address"
          first={o.billTo ?? to ?? { name: c.name, line1: "", city: "", country: "" }}
          same={!o.billTo}
          onClose={close}
          onSave={(a) => save({ billTo: a }, "changed the billing address on this order", "Billing address saved", [{ label: "Now", value: line(a) }])}
          onSame={() => (o.billTo ? save({ billTo: undefined }, "set the billing address to the shipping address", "Billing address saved") : close())}
        />
      )}
    </section>
  )
}

function CustomerWindow({ title, note, first, withAddress, onClose, onSave }: { title: string; note: string; first: Omit<OrderCustomer, "id">; withAddress?: boolean; onClose: () => void; onSave: (customer: Omit<OrderCustomer, "id">) => void }) {
  const [name, setName] = React.useState(first.name)
  const [mailTo, setMailTo] = React.useState(first.email ?? "")
  const [phone, setPhone] = React.useState(first.phone ?? "")
  const [address, setAddress] = React.useState<OrderAddress>(first.address ?? { line1: "", city: "", country: "" })
  const [tried, setTried] = React.useState(false)
  const badMail = !!mailTo.trim() && !email.test(mailTo.trim())
  const some = withAddress && !!(address.line1.trim() || address.city.trim())
  const badPlace = some && !(address.line1.trim() && address.city.trim() && address.country.trim())
  return (
    <Window
      open
      onOpenChange={(on) => !on && onClose()}
      title={title}
      note={note}
      onSubmit={() => {
        if (!name.trim() || badMail || badPlace) return setTried(true)
        onSave({ name: name.trim(), email: mailTo.trim() || undefined, phone: phone.trim() || undefined, address: some ? trimmed({ name: name.trim(), ...address }) : first.address })
      }}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            Save
          </button>
        </>
      }
    >
      <div className="grid gap-4">
        <Labeled label="Name" error={tried && !name.trim() ? "Enter a name" : undefined}>
          {(ids) => <input {...ids} value={name} autoComplete="off" maxLength={80} onChange={(e) => setName(e.target.value)} className={field} />}
        </Labeled>
        <Labeled label="Email" error={tried && badMail ? "Enter an email address, or leave it empty" : undefined} hint="Notifications about the order go here">
          {(ids) => <input {...ids} type="email" value={mailTo} autoComplete="off" onChange={(e) => setMailTo(e.target.value)} className={field} />}
        </Labeled>
        <Labeled label="Phone number">{(ids) => <input {...ids} type="tel" value={phone} autoComplete="off" maxLength={30} onChange={(e) => setPhone(e.target.value)} className={field} />}</Labeled>
        {withAddress && (
          <>
            <h3 className={heading}>Shipping address</h3>
            <AddressFields address={address} onChange={setAddress} tried={tried && badPlace} short />
          </>
        )}
      </div>
    </Window>
  )
}

function trimmed(a: OrderAddress): OrderAddress {
  return Object.fromEntries(Object.entries(a).flatMap(([k, v]) => (v?.trim() ? [[k, v.trim()]] : []))) as OrderAddress
}

function AddressFields({ address: a, onChange, tried, short }: { address: OrderAddress; onChange: (address: OrderAddress) => void; tried?: boolean; short?: boolean }) {
  const input = (key: keyof OrderAddress, label: string, need?: boolean, type = "text") => (
    <Labeled key={key} label={label} error={tried && need && !a[key]?.trim() ? `Enter ${label === "Address" ? "an address" : `a ${label.toLowerCase()}`}` : undefined}>
      {(ids) => <input {...ids} type={type} value={a[key] ?? ""} autoComplete="off" maxLength={100} onChange={(e) => onChange({ ...a, [key]: e.target.value })} className={field} />}
    </Labeled>
  )
  return (
    <div className="grid gap-4">
      {input("country", "Country", true)}
      {!short && (
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          {input("name", "Name")}
          {input("company", "Company")}
        </div>
      )}
      {input("line1", "Address", true)}
      {input("line2", "Apartment, suite, floor")}
      <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
        {input("city", "City", true)}
        {input("region", "State or province")}
        {input("code", "Postal code")}
      </div>
      {!short && input("phone", "Phone number", false, "tel")}
    </div>
  )
}

function AddressWindow({ title, first, same: startSame, onClose, onSave, onSame }: { title: string; first: OrderAddress; same?: boolean; onClose: () => void; onSave: (address: OrderAddress) => void; onSame?: () => void }) {
  const [a, setA] = React.useState(first)
  const [same, setSame] = React.useState(!!startSame)
  const [tried, setTried] = React.useState(false)
  return (
    <Window
      open
      onOpenChange={(on) => !on && onClose()}
      title={title}
      note="It changes on this order only"
      onSubmit={() => {
        if (same && onSame) onSame()
        else if (!a.line1.trim() || !a.city.trim() || !a.country.trim()) setTried(true)
        else onSave(trimmed(a))
      }}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            Save
          </button>
        </>
      }
    >
      <div className="grid gap-4">
        {onSame && (
          <Check checked={same} onChange={setSame}>
            The same address
          </Check>
        )}
        {!same && <AddressFields address={a} onChange={setA} tried={tried} />}
      </div>
    </Window>
  )
}

/* --------------------------------------------------------------- refund -- */

function RefundPage({ order }: { order: Order }) {
  const shop = useShop()
  const { cash, currency, go } = shop
  /* The order as it was, while the refund is being saved. */
  const [busy, setBusy] = React.useState<Order | null>(null)
  const o = busy ?? order
  const [amounts, setAmounts] = React.useState<Record<string, number>>({})
  const [back, setBack] = React.useState("")
  const [restock, setRestock] = React.useState(true)
  const [reason, setReason] = React.useState("")
  const [method, setMethod] = React.useState("original")
  const [typed, setTyped] = React.useState<string | null>(null)
  const [notify, setNotify] = React.useState(!!mail(o))

  const before = orderSums(o)
  const groups = [
    { id: "", name: "Unfulfilled", units: openLines(o) },
    ...(o.fulfillments ?? NONE).map((f, n) => ({ id: f.id, name: `Fulfilled, ${o.number}-F${n + 1}`, units: sentLines(o, f) })),
  ].filter((g) => g.units.length > 0)
  const lines = groups.flatMap((g) => g.units.map((u) => ({ line: u.line, quantity: Math.min(u.quantity, amounts[`${g.id}:${u.line}`] ?? 0), ...(g.id && { from: g.id }) }))).filter((l) => l.quantity > 0)
  const canShip = before.shipping > 0 && o.discount?.kind !== "shipping"
  const shipping = back.trim() ? amountOf(back, currency) : 0
  const badShip = Number.isNaN(shipping) || shipping > before.shipping
  const less = (some: OrderRefund["lines"], ship = 0) => orderSums({ ...o, refunds: [...(o.refunds ?? NONE), { id: "", date: "", amount: 0, lines: some, shipping: ship }] })
  const after = less(lines, badShip ? 0 : shipping)
  /* What the customer should get: the worth of the items, less what they still had to pay, or with what they were owed. */
  const due = Math.max(0, Math.min(before.net, before.total - after.total - before.balance))
  const amount = typed === null ? due : amountOf(typed, currency)
  const badAmount = Number.isNaN(amount) || amount > before.net
  const n = count(lines)
  const can = !badShip && !badAmount && (amount > 0 || n > 0)
  const dirty = n > 0 || !!back || !!reason || typed !== null
  useDraft(dirty ? { label: "Unsaved refund", busy: !!busy } : null)

  async function send() {
    const refund: OrderRefund = {
      id: newId("refund"),
      date: shop.stamp(),
      amount,
      lines,
      ...(shipping && { shipping }),
      ...(amount !== due && { adjust: amount - due }),
      method: method === "credit" ? CREDIT : "Original payment",
      ...(reason.trim() && { reason: reason.trim() }),
      restock: restock && n > 0,
    }
    setBusy(o)
    const ok = await refundOrder(shop, o, refund, notify)
    if (!ok) return setBusy(null)
    if (refund.restock) shop.restock(lines.map((l) => ({ variantId: o.lines.find((x) => x.id === l.line)?.variantId, quantity: l.quantity })))
    go({ page: "order", id: o.id }, true)
  }

  return (
    <div className={wide}>
      <PageTitle trail={<Crumbs home="orders" icon={<InboxIcon play="none" />} order={o} />}>Refund</PageTitle>
      <div className="mt-[12px]">
        <Columns2
          narrow
          side={
            <section className={cn(card, "p-4")}>
              <h2 className={heading}>Summary</h2>
              {n || (shipping > 0 && !badShip) ? (
                <dl className="mt-2">
                  <Row label={`Items (${n})`} amount={cash(before.subtotal - after.subtotal)} />
                  {before.off !== after.off && <Row label="Discount" amount={cash(after.off - before.off)} />}
                  {before.tax !== after.tax && <Row label="Tax" amount={cash(before.tax - after.tax)} />}
                  {before.shipping !== after.shipping && <Row label="Shipping" amount={cash(before.shipping - after.shipping)} />}
                  {before.balance > 0 && <Row label="Not paid yet" amount={cash(-Math.min(before.balance, before.total - after.total))} />}
                  <Row label="Refund total" amount={cash(due)} bold />
                </dl>
              ) : (
                <p className="mt-3 text-ink-2">No items selected</p>
              )}
              {before.net > 0 ? (
                <>
                  <div className="-mx-4 my-3 border-t border-line" />
                  <Labeled label="Refund method" className="[&>label]:mb-2 [&>label]:font-[600]">
                    {(ids) => (
                      <Pick
                        {...ids}
                        value={method}
                        onChange={setMethod}
                        options={[
                          { value: "original", label: "Original payment" },
                          { value: "credit", label: CREDIT },
                        ]}
                      />
                    )}
                  </Labeled>
                  <h3 className={cn(heading, "mt-3 mb-3")}>Refund amount</h3>
                  <Labeled label="Manual" error={badAmount ? (Number.isNaN(amount) ? "Enter an amount, such as 12.50" : `You can refund ${cash(before.net)} at most`) : undefined} hint={`${cash(before.net)} available for refund`}>
                    {(ids) => <Amount {...ids} value={typed ?? amountText(due, currency)} onChange={setTyped} />}
                  </Labeled>
                </>
              ) : (
                <p className="mt-3 text-ink-2">Nothing was paid yet, so the items are only taken off the order.</p>
              )}
              {mail(o) && (
                <div className="mt-4">
                  <Check checked={notify} onChange={setNotify}>
                    Send a notification to the customer
                  </Check>
                </div>
              )}
              <button type="button" className={cn(strong, "mt-4 w-full")} disabled={!can || !!busy} onClick={send}>
                {busy && <Spinner className="size-3.5" />}
                {!badAmount && !amount && n ? `Remove ${plural(n, "item")}` : `Refund ${cash(badAmount ? 0 : amount)}`}
              </button>
            </section>
          }
        >
          {groups.map((g) => (
            <section key={g.id} className={cn(card, "p-4")}>
              <Stamp tone={g.id ? "grey" : "wait"} icon={g.id ? <PackageCheckIcon play="none" /> : <InboxIcon play="none" />}>
                {g.name}
              </Stamp>
              <ul className={cn(box, "mt-2")}>
                {g.units.map((u) => {
                  const l = o.lines.find((x) => x.id === u.line)
                  const key = `${g.id}:${u.line}`
                  const now = Math.min(u.quantity, amounts[key] ?? 0)
                  if (!l) return null
                  const one = less([{ line: l.id, quantity: 1, ...(g.id && { from: g.id }) }])
                  return (
                    <ItemRow
                      key={key}
                      line={l}
                      end={
                        <>
                          <Popover>
                            <PopoverTrigger className={cn(link, "underline decoration-dotted underline-offset-4 max-md:h-10")}>
                              <span className="sr-only">What one is worth: </span>
                              {cash(l.price)}
                            </PopoverTrigger>
                            <PopoverContent aria-label="Price" data-density="compact" className={cn(look, panel, "w-60 p-3")}>
                              <dl>
                                <Row label="Price" amount={cash(l.price)} />
                                {before.off !== one.off && <Row label="Discount" amount={cash(one.off - before.off)} />}
                                {before.tax !== one.tax && <Row label="Tax" amount={cash(before.tax - one.tax)} />}
                                <Row label="Refund for one" amount={cash(before.total - one.total)} bold />
                              </dl>
                            </PopoverContent>
                          </Popover>
                          <Quantity label={`How many of ${l.title} to refund`} value={now} max={u.quantity} of={`/ ${u.quantity}`} onChange={(v) => setAmounts({ ...amounts, [key]: v })} className="ms-3 w-[120px]" />
                          <span className="w-[84px] text-end max-md:ms-auto">{cash(l.price * now)}</span>
                        </>
                      }
                    />
                  )
                })}
              </ul>
              {g === groups.at(-1) && (
                <div className="mt-3">
                  <Check checked={restock && n > 0} disabled={!n} onChange={setRestock}>
                    Put {n ? plural(n, "item") : "the items"} back in stock
                  </Check>
                </div>
              )}
            </section>
          ))}
          {canShip && (
            <section className={cn(card, "p-4")}>
              <h2 className={cn(heading, "mb-2")}>Refund shipping</h2>
              <Labeled label={`Amount for ${o.shipping?.name}`} hidden error={badShip ? `Enter an amount up to ${cash(before.shipping)}` : undefined} hint={`${cash(before.shipping)} was charged for ${o.shipping?.name}`}>
                {(ids) => <Amount {...ids} value={back} placeholder={amountText(0, currency)} onChange={setBack} />}
              </Labeled>
            </section>
          )}
          <section className={cn(card, "p-4")}>
            <h2 className={cn(heading, "mb-2")}>Reason for refund</h2>
            <Labeled label="Reason for refund" hidden hint="Your customer never sees this reason">
              {(ids) => <input {...ids} value={reason} maxLength={200} onChange={(e) => setReason(e.target.value)} className={field} />}
            </Labeled>
          </section>
        </Columns2>
      </div>
    </div>
  )
}

function Row({ label, amount, bold }: { label: string; amount: string; bold?: boolean }) {
  return (
    <div className={cn("flex min-h-8 items-center justify-between gap-3", bold && "font-[600]")}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{amount}</dd>
    </div>
  )
}

/* ----------------------------------------------------------------- edit -- */

function EditPage({ order }: { order: Order }) {
  const shop = useShop()
  const { cash, go } = shop
  const [busy, setBusy] = React.useState<Order | null>(null)
  const o = busy ?? order
  /* How many of each line there will be, and the lines that are new. */
  const [amounts, setAmounts] = React.useState<Record<string, number>>({})
  const [added, setAdded] = React.useState<OrderLine[]>(NONE)
  const [shipping, setShipping] = React.useState<Order["shipping"] | null>(null)
  const [reason, setReason] = React.useState("")
  const [invoice, setInvoice] = React.useState(true)
  const [picking, setPicking] = React.useState(false)
  const [custom, setCustom] = React.useState(false)
  const [fees, setFees] = React.useState(false)

  const before = orderSums(o)
  const sent = (line: string) => (o.fulfillments ?? NONE).reduce((n, f) => n + count(sentLines(o, f).filter((l) => l.line === line)), 0)
  const rows = o.lines.map((l) => ({ line: l, was: l.quantity - refundedUnits(o, l.id), min: sent(l.id) })).filter((r) => r.was > 0)
  const nowOf = (r: (typeof rows)[number]) => Math.max(r.min, amounts[r.line.id] ?? r.was)
  const next: Order = {
    ...o,
    lines: [
      ...o.lines.flatMap((l) => {
        const r = rows.find((x) => x.line.id === l.id)
        const quantity = l.quantity + (r ? nowOf(r) - r.was : 0)
        return quantity > 0 ? [{ ...l, quantity }] : []
      }),
      ...added,
    ],
    ...(shipping !== null && { shipping }),
  }
  const after = orderSums(next)
  const changes = [
    ...added.map((l) => ({ label: `Added ${[l.title, l.variant].filter(Boolean).join(", ")}`, value: `× ${l.quantity}` })),
    ...rows.filter((r) => nowOf(r) !== r.was).map((r) => ({ label: nowOf(r) ? r.line.title : `Removed ${r.line.title}`, value: nowOf(r) ? `${r.was} to ${nowOf(r)}` : `× ${r.was}` })),
    ...(shipping !== null && (shipping?.price !== o.shipping?.price || shipping?.name !== o.shipping?.name) ? [{ label: "Shipping", value: shipping ? `${shipping.name}, ${cash(shipping.price)}` : "None" }] : []),
  ]
  const dirty = changes.length > 0
  const ask = invoice && after.balance > 0 && !!mail(o)
  useDraft(dirty || reason ? { label: "Unsaved changes", busy: !!busy } : null)

  async function save() {
    const events = [event(shop, "edited this order", [...changes, ...(reason.trim() ? [{ label: "Reason", value: reason.trim() }] : [])])]
    if (ask) events.push(event(shop, `sent an invoice for ${cash(after.balance)} to ${mail(o)}`))
    setBusy(o)
    const ok = await shop.act(
      [o.id],
      { type: "edit", lines: next.lines, shipping: next.shipping, reason: reason.trim() || undefined, invoice: ask },
      (x) => log({ ...x, lines: next.lines, shipping: next.shipping, original: x.original ?? before.total }, ...events),
      "Order updated"
    )
    if (!ok) return setBusy(null)
    shop.restock([...rows.map((r) => ({ variantId: r.line.variantId, quantity: r.was - nowOf(r) })), ...added.map((l) => ({ variantId: l.variantId, quantity: -l.quantity }))])
    go({ page: "order", id: o.id }, true)
  }

  return (
    <div className={wide}>
      <PageTitle trail={<Crumbs home="orders" icon={<InboxIcon play="none" />} order={o} />} sub={`${fullDate(o.date)}${o.channel ? ` from ${o.channel}` : ""}`}>
        Edit order
      </PageTitle>
      <div className="mt-[12px]">
        <Columns2
          narrow
          side={
            <section className={cn(card, "p-4")}>
              <h2 className={heading}>Summary</h2>
              {dirty ? (
                <dl className="mt-1.5">
                  <Row label="Updated total" amount={cash(after.total)} />
                  <Row label="Net payment" amount={cash(after.net)} />
                  <div className="my-1.5 border-t border-line" />
                  <Row label={after.balance < 0 ? "Amount to refund" : "Amount to collect"} amount={cash(Math.abs(after.balance))} bold />
                </dl>
              ) : (
                <p className="mt-3 text-ink-2">No changes yet</p>
              )}
              {after.balance > 0 && dirty && mail(o) && (
                <div className="mt-2">
                  <Check checked={invoice} onChange={setInvoice}>
                    Send invoice to customer
                  </Check>
                </div>
              )}
              {after.balance < 0 && dirty && <p className="mt-1 text-ink-2">You can refund it from the order after you update it.</p>}
              <button type="button" className={cn(strong, "mt-3 w-full")} disabled={!dirty || !next.lines.length || !!busy} onClick={save}>
                {busy && <Spinner className="size-3.5" />}
                Update order
              </button>
            </section>
          }
        >
          <section className={cn(card, "p-4")}>
            <div className="flex flex-wrap items-center gap-2">
              <Stamp tone={fulfillmentOf(o) === "fulfilled" ? "grey" : "wait"} icon={<InboxIcon play="none" />}>
                {FULFILLMENT[fulfillmentOf(o)]}
              </Stamp>
              <AddButtons onProduct={() => setPicking(true)} onCustom={() => setCustom(true)} />
            </div>
            <ul className={cn(box, "mt-2")}>
              {added.map((l) => (
                <EditRow
                  key={l.id}
                  line={l}
                  quantity={l.quantity}
                  badge={<Badge tone="new">Added</Badge>}
                  onQuantity={(quantity) => setAdded(added.map((x) => (x.id === l.id ? { ...x, quantity } : x)))}
                  onPrice={(price) => setAdded(added.map((x) => (x.id === l.id ? { ...x, price } : x)))}
                  onRemove={() => setAdded(added.filter((x) => x.id !== l.id))}
                />
              ))}
              {rows.map((r) => (
                <EditRow
                  key={r.line.id}
                  line={r.line}
                  quantity={nowOf(r)}
                  min={r.min}
                  badge={!nowOf(r) ? <Badge tone="grey">Removed</Badge> : nowOf(r) !== r.was ? <Badge tone="new">Changed</Badge> : undefined}
                  onQuantity={(n) => setAmounts({ ...amounts, [r.line.id]: n })}
                  onRemove={() => setAmounts({ ...amounts, [r.line.id]: r.min })}
                  onUndo={() => setAmounts({ ...amounts, [r.line.id]: r.was })}
                />
              ))}
            </ul>
          </section>
          <section className={cn(card, "overflow-hidden")}>
            <div className="p-4 pb-3">
              <h2 className={heading}>Payment</h2>
              <Bill
                order={next}
                shippingLabel={
                  <button type="button" onClick={() => setFees(true)} className={cn(link, "max-md:h-10")}>
                    {next.shipping ? "Edit shipping fees" : "Add shipping"}
                  </button>
                }
              />
            </div>
            <p className="bg-(--head) px-4 py-3 text-ink-2">Taxes are an estimate until you update the order</p>
          </section>
          <section className={cn(card, "p-4")}>
            <h2 className={cn(heading, "mb-2")}>Reason for edit</h2>
            <Labeled label="Reason for edit" hidden hint="Your customer never sees this">
              {(ids) => <input {...ids} value={reason} maxLength={200} onChange={(e) => setReason(e.target.value)} className={field} />}
            </Labeled>
          </section>
        </Columns2>
      </div>
      {picking && <ProductWindow onClose={() => setPicking(false)} onAdd={(lines) => setAdded(joined(added, lines))} />}
      {custom && <CustomWindow onClose={() => setCustom(false)} onAdd={(line) => setAdded([...added, line])} />}
      {fees && <ShippingWindow first={next.shipping} onClose={() => setFees(false)} onSave={(s) => setShipping(s ?? undefined)} />}
    </div>
  )
}

function AddButtons({ onProduct, onCustom }: { onProduct: () => void; onCustom: () => void }) {
  const { products } = useShop()
  return (
    <span className="ms-auto flex flex-wrap gap-2">
      {products.length > 0 && (
        <button type="button" className={cn(white, "px-2.5")} onClick={onProduct}>
          <PlusIcon />
          Add product
        </button>
      )}
      <button type="button" className={cn(white, "px-2.5")} onClick={onCustom}>
        <PlusIcon />
        Add custom item
      </button>
    </span>
  )
}

/** New lines beside the ones there are. The same product twice becomes one line. */
function joined(all: OrderLine[], more: OrderLine[]) {
  const next = [...all]
  for (const l of more) {
    const n = l.variantId ? next.findIndex((x) => x.variantId === l.variantId && x.price === l.price) : -1
    if (n < 0) next.push(l)
    else next[n] = { ...next[n], quantity: next[n].quantity + l.quantity }
  }
  return next
}

function EditRow({ line: l, quantity, min = 0, badge, onQuantity, onPrice, onRemove, onUndo }: { line: OrderLine; quantity: number; min?: number; badge?: React.ReactNode; onQuantity: (n: number) => void; onPrice?: (price: number) => void; onRemove: () => void; onUndo?: () => void }) {
  const { cash } = useShop()
  const gone = quantity === 0
  return (
    <ItemRow
      line={l}
      badge={badge}
      gone={gone}
      end={
        <>
          {onPrice ? <Price line={l} onChange={onPrice} /> : <span className={cn(gone && "text-ink-2")}>{cash(l.price)}</span>}
          {gone && onUndo ? (
            <button type="button" onClick={onUndo} className={cn(white, "ms-3")}>
              <UndoIcon />
              Undo
            </button>
          ) : (
            <>
              <Quantity label={`How many of ${l.title}`} value={quantity} min={Math.max(min, onUndo ? 0 : 1)} onChange={onQuantity} className="ms-3" />
              <span className="w-[62px] text-end max-md:ms-auto max-md:w-auto">{cash(l.price * quantity)}</span>
              <button type="button" aria-label={`Remove ${l.title}`} title={min && quantity === min ? "These were already sent" : undefined} disabled={min > 0 && quantity === min} onClick={onRemove} className={cn(quiet, "ms-2.5 -me-1.5 focus-ring-inset")}>
                <XIcon />
              </button>
            </>
          )}
        </>
      }
    />
  )
}

function Price({ line, onChange }: { line: OrderLine; onChange: (price: number) => void }) {
  const { cash, currency } = useShop()
  const [open, setOpen] = React.useState(false)
  const [words, setWords] = React.useState("")
  const price = amountOf(words, currency)
  const bad = Number.isNaN(price)
  return (
    <Popover
      open={open}
      onOpenChange={(on) => {
        setOpen(on)
        if (on) setWords(amountText(line.price, currency))
      }}
    >
      <PopoverTrigger className={cn(link, "max-md:h-10")}>
        <span className="sr-only">Change the price, now </span>
        {cash(line.price)}
      </PopoverTrigger>
      <PopoverContent aria-label="Change the price" data-density="compact" className={cn(look, panel, "w-64 p-3")}>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (bad) return
            onChange(price)
            setOpen(false)
          }}
        >
          <Labeled label={`Price of ${line.title}`} error={bad ? "Enter an amount, such as 12.50" : undefined}>
            {(ids) => <Amount {...ids} value={words} onChange={setWords} />}
          </Labeled>
          <button type="submit" disabled={bad} className={cn(strong, "mt-3 w-full")}>
            Done
          </button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

function ProductWindow({ onClose, onAdd }: { onClose: () => void; onAdd: (lines: OrderLine[]) => void }) {
  const { products, cash } = useShop()
  const [query, setQuery] = React.useState("")
  const [picked, setPicked] = React.useState<string[]>(NONE)
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const hits = products
    .map((p) => ({ ...p, variants: p.variants.filter((v) => terms.every((t) => `${p.title} ${v.title} ${v.sku ?? ""}`.toLowerCase().includes(t))) }))
    .filter((p) => p.variants.length)
  const flip = (ids: string[], on: boolean) => setPicked(on ? [...new Set([...picked, ...ids])] : picked.filter((id) => !ids.includes(id)))
  const add = () => {
    onAdd(
      products.flatMap((p) =>
        p.variants
          .filter((v) => picked.includes(v.id))
          .map((v) => ({ id: newId("line"), title: p.title, variant: p.variants.length > 1 ? v.title : undefined, sku: v.sku, price: v.price, weight: v.weight, quantity: 1, productId: p.id, variantId: v.id }))
      )
    )
    onClose()
  }
  const row = "flex min-h-11 items-center gap-3 border-b border-line px-4 py-1.5 hover:bg-(--row-over) has-[:disabled]:text-ink-3"
  const end = (v: OrderVariant) => (
    <>
      <span className={cn("w-24 text-end max-sm:w-auto", v.stock === 0 ? "text-(--danger-ink)" : "text-ink-2")}>{v.stock === undefined ? "" : v.stock ? `${v.stock} left` : "Sold out"}</span>
      <span className="w-20 text-end tabular-nums">{cash(v.price)}</span>
    </>
  )
  return (
    <Window
      open
      flush
      onOpenChange={(on) => !on && onClose()}
      title="Select products"
      note="Tick the products to add"
      actions={
        <>
          <span role="status" className="me-auto">
            {plural(picked.length, "product")} selected
          </span>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={strong} disabled={!picked.length} onClick={add}>
            Add
          </button>
        </>
      }
    >
      <div className="sticky top-0 z-10 border-b border-line bg-surface p-4">
        <SearchIcon play="none" className="absolute start-7 top-1/2 -translate-y-1/2 text-ink-2" />
        <input aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" autoComplete="off" className={cn(field, "ps-9")} />
      </div>
      <ul aria-label="Products" className="h-[min(430px,50dvh)]">
        {hits.map((p) => {
          const single = products.find((x) => x.id === p.id)!.variants.length === 1
          const ids = p.variants.map((v) => v.id)
          const on = ids.filter((id) => picked.includes(id)).length
          return (
            <li key={p.id}>
              <label className={cn(row, "min-h-14")}>
                <Checkbox className={tick} aria-label={p.title} checked={on === ids.length ? true : on ? "indeterminate" : false} onCheckedChange={() => flip(ids, on < ids.length)} />
                <Picture line={{ productId: p.id }} />
                <span className="min-w-0 flex-1 font-[550]">{p.title}</span>
                {single && end(p.variants[0])}
              </label>
              {!single &&
                p.variants.map((v) => (
                  <label key={v.id} className={cn(row, "ps-12")}>
                    <Checkbox className={tick} checked={picked.includes(v.id)} onCheckedChange={() => flip([v.id], !picked.includes(v.id))} />
                    <span className="min-w-0 flex-1">
                      {v.title}
                      {v.sku && <span className="ms-2 text-[12px] text-ink-2">{v.sku}</span>}
                    </span>
                    {end(v)}
                  </label>
                ))}
            </li>
          )
        })}
        {!hits.length && <li className="px-4 py-14 text-center text-ink-2">No products match &ldquo;{query}&rdquo;</li>}
      </ul>
    </Window>
  )
}

function CustomWindow({ onClose, onAdd }: { onClose: () => void; onAdd: (line: OrderLine) => void }) {
  const { currency, p } = useShop()
  const [name, setName] = React.useState("")
  const [price, setPrice] = React.useState("")
  const [quantity, setQuantity] = React.useState(1)
  const [weight, setWeight] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const amount = amountOf(price, currency)
  const heavy = weight.trim() ? Number(weight) : 0
  const badWeight = !(heavy >= 0 && heavy < 100_000)
  return (
    <Window
      open
      onOpenChange={(on) => !on && onClose()}
      title="Add custom item"
      note="An item that is not one of the products"
      onSubmit={() => {
        if (!name.trim() || Number.isNaN(amount) || badWeight) return setTried(true)
        onAdd({ id: newId("line"), title: name.trim(), price: amount, quantity, ...(heavy && { weight: heavy }) })
        onClose()
      }}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            Add item
          </button>
        </>
      }
    >
      <div className="grid grid-cols-[minmax(0,1fr)_140px_90px] gap-3 max-sm:grid-cols-2">
        <Labeled label="Item name" error={tried && !name.trim() ? "Enter a name" : undefined} className="max-sm:col-span-2">
          {(ids) => <input {...ids} value={name} maxLength={100} autoComplete="off" onChange={(e) => setName(e.target.value)} className={field} />}
        </Labeled>
        <Labeled label="Price" error={(tried || price) && Number.isNaN(amount) ? "Enter an amount" : undefined}>
          {(ids) => <Amount {...ids} value={price} placeholder={amountText(0, currency)} onChange={setPrice} />}
        </Labeled>
        <div>
          <p aria-hidden className="mb-1 max-md:text-[14px]">
            Quantity
          </p>
          <Quantity label="Quantity" value={quantity} min={1} onChange={setQuantity} className="w-full" />
        </div>
        <Labeled label={`Weight in ${p.weightUnit ?? "lb"}`} error={badWeight ? "Enter a number" : undefined} hint="Leave it empty for something that is not shipped" className="col-span-full">
          {(ids) => <input {...ids} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} className={cn(field, "sm:w-40 sm:block")} />}
        </Labeled>
      </div>
    </Window>
  )
}

function ShippingWindow({ first, onClose, onSave }: { first?: { name: string; price: number }; onClose: () => void; onSave: (shipping: { name: string; price: number } | null) => void }) {
  const { p, cash, currency } = useShop()
  const rates = p.shippingRates ?? NONE
  const at = first ? rates.findIndex((r) => r.name === first.name && r.price === first.price) : -1
  const [which, setWhich] = React.useState(at >= 0 ? String(at) : first || !rates.length ? "custom" : "0")
  const [name, setName] = React.useState(at < 0 ? (first?.name ?? "") : "")
  const [price, setPrice] = React.useState(at < 0 && first ? amountText(first.price, currency) : "")
  const [tried, setTried] = React.useState(false)
  const amount = amountOf(price, currency)
  return (
    <Window
      open
      onOpenChange={(on) => !on && onClose()}
      title={first ? "Edit shipping" : "Add shipping or delivery"}
      note="Choose how it is sent and what that costs"
      onSubmit={() => {
        if (which === "custom" && (!name.trim() || Number.isNaN(amount))) return setTried(true)
        onSave(which === "none" ? null : which === "custom" ? { name: name.trim(), price: amount } : rates[Number(which)])
        onClose()
      }}
      actions={
        <>
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            Done
          </button>
        </>
      }
    >
      <Choice
        label="Shipping"
        value={which}
        onChange={setWhich}
        options={[
          ...rates.map((r, n) => ({
            value: String(n),
            label: (
              <>
                {r.name} <span className="text-ink-2">{r.price ? cash(r.price) : "Free"}</span>
              </>
            ),
          })),
          { value: "custom", label: "Custom" },
          { value: "none", label: "No shipping" },
        ]}
      />
      {which === "custom" && (
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_140px] gap-3">
          <Labeled label="Name" error={tried && !name.trim() ? "Enter a name" : undefined}>
            {(ids) => <input {...ids} value={name} maxLength={60} autoComplete="off" onChange={(e) => setName(e.target.value)} className={field} />}
          </Labeled>
          <Labeled label="Price" error={tried && Number.isNaN(amount) ? "Enter an amount" : undefined}>
            {(ids) => <Amount {...ids} value={price} placeholder={amountText(0, currency)} onChange={setPrice} />}
          </Labeled>
        </div>
      )}
    </Window>
  )
}

function DiscountWindow({ first, onClose, onSave }: { first?: OrderDiscount; onClose: () => void; onSave: (discount: OrderDiscount | undefined) => void }) {
  const { currency } = useShop()
  const [kind, setKind] = React.useState<OrderDiscount["kind"]>(first?.kind ?? "amount")
  const [words, setWords] = React.useState(!first || first.kind === "shipping" ? "" : first.kind === "percent" ? String(first.value) : amountText(first.value, currency))
  const [name, setName] = React.useState(first?.name ?? "")
  const [tried, setTried] = React.useState(false)
  const value = kind === "shipping" ? 0 : kind === "percent" ? (/^\d+(\.\d+)?$/.test(words.trim()) ? Number(words) : NaN) : amountOf(words, currency)
  const error = Number.isNaN(value) || (kind !== "shipping" && !value) ? "Enter a number" : kind === "percent" && value > 100 ? "At most 100%" : undefined
  return (
    <Window
      open
      onOpenChange={(on) => !on && onClose()}
      title={first ? "Edit discount" : "Add discount"}
      note="Choose what comes off the price"
      onSubmit={() => {
        if (error) return setTried(true)
        onSave({ kind, value, name: name.trim() || undefined })
        onClose()
      }}
      actions={
        <>
          {first && (
            <button
              type="button"
              className={cn(button, "me-auto px-2 text-(--danger-ink) hover:bg-(--chip)")}
              onClick={() => {
                onSave(undefined)
                onClose()
              }}
            >
              Remove discount
            </button>
          )}
          <button type="button" className={white} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={strong}>
            Done
          </button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <Labeled label="Discount type">
          {(ids) => (
            <Pick
              {...ids}
              value={kind}
              onChange={(k) => {
                setKind(k as OrderDiscount["kind"])
                setWords("")
                setTried(false)
              }}
              options={[
                { value: "amount", label: "Amount" },
                { value: "percent", label: "Percentage" },
                { value: "shipping", label: "Free shipping" },
              ]}
            />
          )}
        </Labeled>
        {kind !== "shipping" && (
          <Labeled label="Value" error={tried ? error : undefined}>
            {(ids) =>
              kind === "amount" ? (
                <Amount {...ids} value={words} placeholder={amountText(0, currency)} onChange={setWords} />
              ) : (
                <span className="relative block">
                  <input {...ids} inputMode="decimal" value={words} onChange={(e) => setWords(e.target.value)} className={cn(field, "pe-8")} />
                  <span aria-hidden className="absolute end-3 top-1/2 -translate-y-1/2 text-ink-2">
                    %
                  </span>
                </span>
              )
            }
          </Labeled>
        )}
        <Labeled label="Reason or code" hint="Your customer can see this" className="col-span-full">
          {(ids) => <input {...ids} value={name} maxLength={60} autoComplete="off" onChange={(e) => setName(e.target.value)} className={field} />}
        </Labeled>
      </div>
    </Window>
  )
}

/* --------------------------------------------------------------- create -- */

type Form = Pick<Order, "lines" | "discount" | "shipping" | "tax" | "customer" | "shipTo" | "billTo" | "note" | "tags" | "terms">

function CreatePage({ draft, start, numbers, onChange }: { draft?: Order; start?: Partial<Order>; numbers: Order[]; onChange: (order: Order) => Promise<boolean> }) {
  const shop = useShop()
  const { cash, go, p } = shop
  const pick = (o: Partial<Order>): Form => ({ lines: o.lines ?? NONE, discount: o.discount, shipping: o.shipping, tax: "tax" in o || draft ? o.tax : p.tax, customer: o.customer, shipTo: o.shipTo, billTo: o.billTo, note: o.note, tags: o.tags, terms: o.terms })
  const [saved, setSaved] = React.useState<Form>(() => pick(draft ?? {}))
  const [form, setForm] = React.useState<Form>(() => (draft ? pick(draft) : pick(start ?? {})))
  const [note, setNote] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [open, setOpen] = React.useState<"product" | "custom" | "discount" | "shipping" | "paid" | "invoice" | "contact" | "ship" | "customer" | null>(null)
  const [named, setNamed] = React.useState("")
  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }))
  const close = () => setOpen(null)
  const clean = (f: Form) => ({ ...f, note: f.note?.trim() || undefined, tags: f.tags?.length ? f.tags : undefined })
  const now = note === null ? form : { ...form, note }
  const dirty = JSON.stringify(clean(now)) !== JSON.stringify(clean(saved))
  const sums = orderSums(form)
  const has = form.lines.length > 0

  const make = (patch: Partial<Order>): Order => ({ id: draft?.id ?? newId("order"), number: "", date: shop.stamp(), channel: "Draft orders", ...clean(now), ...patch })

  async function save() {
    const order = make({ number: draft?.number ?? nextNumber(numbers, true), date: draft?.date ?? shop.stamp(), draft: true })
    setBusy(true)
    const kept = now
    const id = draft ? (await onChange(order)) && draft.id : await shop.create(order, "Draft order saved")
    setBusy(false)
    if (!id) return
    if (draft) shop.say("Draft order saved")
    setSaved(kept)
    if (!draft) go({ page: "create", id }, true)
  }
  useDraft(dirty || busy ? { label: "Unsaved draft order", bar: true, ready: dirty && (has || !!form.customer || !!note), busy, save: shop.canCreate ? save : undefined, discard: () => (setForm(saved), setNote(null)) } : null)

  async function finish(how: "paid" | "later" | "invoice", to?: string) {
    close()
    const date = shop.stamp()
    const events = [event(shop, "created this order"), ...(how === "paid" ? [event(shop, `marked ${cash(sums.total)} as paid`)] : []), ...(how === "invoice" ? [event(shop, `sent an invoice for ${cash(sums.total)} to ${to}`)] : [])]
    const order = make({
      number: nextNumber(numbers),
      date,
      draft: undefined,
      terms: how === "paid" ? undefined : (form.terms ?? (how === "invoice" ? TERMS[0] : undefined)),
      payments: how === "paid" && sums.total > 0 ? [{ id: newId("payment"), date, amount: sums.total, method: "Marked as paid" }] : NONE,
      events,
    })
    setBusy(true)
    const id = draft ? (await onChange(order)) && draft.id : await shop.create(order, "Order created")
    setBusy(false)
    if (!id) return
    if (draft) shop.say("Order created")
    shop.restock(form.lines.map((l) => ({ variantId: l.variantId, quantity: -l.quantity })))
    go({ page: "order", id }, true)
  }

  const c = form.customer
  const line = (id: string, patch: Partial<OrderLine>) => set({ lines: form.lines.map((l) => (l.id === id ? { ...l, ...patch } : l)) })
  /* Only a draft is written on here. An old address can still ask for one that is an order by now. */
  const first = useStable(() => {
    if (draft && !draft.draft) go({ page: "order", id: draft.id }, true)
  })
  React.useLayoutEffect(first, [first])

  const act = cn(link, "text-start max-md:min-h-10")
  return (
    <div className={wide}>
      <PageTitle trail={<Crumbs home="drafts" icon={<SquarePenIcon play="none" />} />} badges={draft && <Badge tone="new">Draft</Badge>}>
        {draft ? draft.number : "Create order"}
      </PageTitle>
      <div className="mt-[29px] max-md:mt-3">
        <Columns2
          narrow
          side={
            <>
              <NotesCard note={note} saved={form.note} canEdit onChange={(n) => (n === null && note !== null && set({ note: note.trim() || undefined }), setNote(n))} />
              <section className={cn(card, "p-4")}>
                <div className="flex items-center justify-between">
                  <h2 className={heading}>Customer</h2>
                  {c && (
                    <button type="button" aria-label={`Remove ${c.name}`} onClick={() => set({ customer: undefined, shipTo: undefined, billTo: undefined })} className={cn(quiet, "-my-1 -me-1.5")}>
                      <XIcon />
                    </button>
                  )}
                </div>
                {c ? (
                  <>
                    <p className="mt-2 font-[550] wrap-anywhere">{c.name}</p>
                    <p className="text-ink-2">{plural(shop.orders.filter((o) => o.customer?.id === c.id).length, "order")}</p>
                    {(
                      [
                        ["contact", "Contact information", <p key="c" className="wrap-anywhere">{[c.email, c.phone].filter(Boolean).join(", ") || <span className="text-ink-2">No email or phone number</span>}</p>],
                        ["ship", "Shipping address", <AddressText key="s" address={form.shipTo ?? c.address} />],
                      ] as const
                    ).map(([what, title, body]) => (
                      <div key={what} className="mt-4">
                        <div className="flex items-center justify-between">
                          <h3 className={heading}>{title}</h3>
                          <button type="button" aria-label={`Edit ${title.toLowerCase()}`} onClick={() => setOpen(what)} className={cn(quiet, "-my-1 -me-1.5")}>
                            <PencilIcon />
                          </button>
                        </div>
                        <div className="mt-1.5">{body}</div>
                      </div>
                    ))}
                  </>
                ) : (
                  <CustomerSearch
                    onPick={(customer) => set({ customer })}
                    onNew={(name) => {
                      setNamed(name)
                      setOpen("customer")
                    }}
                  />
                )}
              </section>
              <section className={cn(card, "p-4")}>
                <h2 className={cn(heading, "mb-2")}>Tags</h2>
                <TagField label="Tags" tags={form.tags ?? NONE} onChange={(tags) => set({ tags })} known={[...new Set(shop.orders.flatMap((o) => o.tags ?? NONE))].sort()} />
              </section>
            </>
          }
        >
          <section className={cn(card, "p-4")}>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className={cn(heading, "leading-7")}>Products</h2>
              <AddButtons onProduct={() => setOpen("product")} onCustom={() => setOpen("custom")} />
            </div>
            {has && (
              <ul className={cn(box, "mt-2")}>
                {form.lines.map((l) => (
                  <EditRow key={l.id} line={l} quantity={l.quantity} onQuantity={(quantity) => line(l.id, { quantity })} onPrice={(price) => line(l.id, { price })} onRemove={() => set({ lines: form.lines.filter((x) => x.id !== l.id) })} />
                ))}
              </ul>
            )}
          </section>
          <section className={cn(card, "p-4")}>
            <h2 className={heading}>Payment</h2>
            <dl className={cn(box, "mt-2 px-4 py-2 [--label:178px]")}>
              <Sum label="Subtotal" note={has ? plural(sums.units, "item") : undefined} amount={cash(sums.subtotal)} />
              <Sum
                label={
                  <button type="button" disabled={!has} onClick={() => setOpen("discount")} className={cn(act, "disabled:text-ink-3 disabled:no-underline")}>
                    {form.discount ? "Edit discount" : "Add discount"}
                  </button>
                }
                note={form.discount ? [form.discount.name, form.discount.kind === "percent" ? `${form.discount.value}%` : form.discount.kind === "shipping" && !form.discount.name && "Free shipping"].filter(Boolean).join(", ") : <None />}
                amount={sums.off ? `-${cash(sums.off)}` : cash(0)}
                faint={!sums.off}
              />
              <Sum
                label={
                  <button type="button" disabled={!has} onClick={() => setOpen("shipping")} className={cn(act, "disabled:text-ink-3 disabled:no-underline")}>
                    {form.shipping ? "Edit shipping" : "Add shipping or delivery"}
                  </button>
                }
                note={form.shipping?.name ?? <None />}
                amount={cash(sums.shipping)}
                faint={!sums.shipping}
              />
              {p.tax && (
                <Sum
                  label={
                    <Popover>
                      <PopoverTrigger className={act}>Estimated tax</PopoverTrigger>
                      <PopoverContent aria-label="Estimated tax" align="start" data-density="compact" className={cn(look, panel, "w-64 p-3")}>
                        <Check checked={!!form.tax} onChange={(on) => set({ tax: on ? p.tax : undefined })}>
                          Charge taxes
                        </Check>
                        <p className="mt-2 text-ink-2">
                          {p.tax.name}, {p.tax.rate}% of the items after the discount.
                        </p>
                      </PopoverContent>
                    </Popover>
                  }
                  note={form.tax ? `${form.tax.name} ${form.tax.rate}%` : "Not charged"}
                  amount={cash(sums.tax)}
                  faint={!sums.tax}
                />
              )}
              <Sum label="Total" amount={cash(sums.total)} bold />
              <div className="-mx-4 mt-2 border-t border-line px-4 pt-3 pb-1.5">
                <dt className="sr-only">Payment terms</dt>
                <dd>
                  <Check checked={!!form.terms} disabled={!has} onChange={(on) => set({ terms: on ? TERMS[0] : undefined })}>
                    Payment due later
                  </Check>
                  {form.terms && (
                    <div className="mt-2 max-w-60">
                      <Pick aria-label="Payment terms" value={form.terms} onChange={(terms) => set({ terms })} options={TERMS.map((t) => ({ value: t, label: t }))} />
                    </div>
                  )}
                </dd>
              </div>
            </dl>
            {!has && <p className="mt-3 text-ink-2">Add a product to calculate the total and see how to get paid.</p>}
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" className={white} disabled={!has || busy} onClick={() => setOpen("invoice")}>
                Send invoice
              </button>
              {form.terms ? (
                <button type="button" className={strong} disabled={!has || busy} onClick={() => finish("later")}>
                  Create order
                </button>
              ) : (
                <button type="button" className={strong} disabled={!has || busy} onClick={() => setOpen("paid")}>
                  Mark as paid
                </button>
              )}
            </div>
          </section>
        </Columns2>
      </div>

      {open === "product" && <ProductWindow onClose={close} onAdd={(lines) => set({ lines: joined(form.lines, lines) })} />}
      {open === "custom" && <CustomWindow onClose={close} onAdd={(l) => set({ lines: [...form.lines, l] })} />}
      {open === "discount" && <DiscountWindow first={form.discount} onClose={close} onSave={(discount) => set({ discount })} />}
      {open === "shipping" && <ShippingWindow first={form.shipping} onClose={close} onSave={(s) => set({ shipping: s ?? undefined })} />}
      {c && open === "contact" && <CustomerWindow title="Edit contact information" note="It changes on this order only." first={c} onClose={close} onSave={(next) => (set({ customer: { ...c, ...next } }), close())} />}
      {c && open === "ship" && <AddressWindow title="Edit shipping address" first={form.shipTo ?? c.address ?? { name: c.name, line1: "", city: "", country: "" }} onClose={close} onSave={(shipTo) => (set({ shipTo }), close())} />}
      {open === "customer" && (
        <CustomerWindow
          title="Create a new customer"
          note="Someone who has not ordered before"
          first={email.test(named) ? { name: "", email: named } : { name: named }}
          withAddress
          onClose={close}
          onSave={(next) => (set({ customer: { ...next, id: newId("customer") } }), close())}
        />
      )}
      <InvoiceWindow open={open === "invoice"} onClose={close} email={c?.email ?? ""} amount={sums.total} action="Create order and send" onSend={(to) => void finish("invoice", to)} />
      <Window
        open={open === "paid"}
        onOpenChange={(on) => !on && close()}
        title="Mark as paid"
        note="Asks before the order is created"
        actions={
          <>
            <button type="button" className={white} onClick={close}>
              Cancel
            </button>
            <button type="button" className={strong} onClick={() => finish("paid")}>
              Create order
            </button>
          </>
        }
      >
        <p>
          This creates an order. Do it when you have received <b className="font-[600]">{cash(sums.total)}</b> outside of {p.appName ?? "this shop"}.
        </p>
      </Window>
    </div>
  )
}

const None = () => (
  <span data-none className="text-ink-2">
    <span aria-hidden>&ndash;</span>
    <span className="sr-only">None</span>
  </span>
)

function CustomerSearch({ onPick, onNew }: { onPick: (customer: OrderCustomer) => void; onNew: (name: string) => void }) {
  const { customers } = useShop()
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const hits = customers.filter((c) => terms.every((t) => `${c.name} ${c.email ?? ""}`.toLowerCase().includes(t))).slice(0, 30)
  const choose = (n: number) => (n === 0 ? onNew(query.trim()) : hits[n - 1] && onPick(hits[n - 1]))
  React.useEffect(() => {
    if (open) document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" })
  }, [open, at, id])
  const row = "flex min-h-7 cursor-default flex-col justify-center rounded-lg px-2 py-1 aria-selected:bg-hover max-md:min-h-11 max-md:text-[15px]"
  return (
    <div className="relative mt-2">
      <SearchIcon play="none" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-2" />
      <input
        role="combobox"
        aria-label="Search or create a customer"
        aria-expanded={open}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={open ? `${id}-${at}` : undefined}
        autoComplete="off"
        placeholder="Search or create a customer"
        value={query}
        className={cn(field, "ps-9")}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setAt(e.target.value.trim() ? 1 : 0)
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            if (open) setAt((at + (e.key === "ArrowDown" ? 1 : hits.length)) % (hits.length + 1))
            setOpen(true)
          } else if (e.key === "Enter" && open) {
            e.preventDefault()
            choose(Math.min(at, hits.length))
          } else if (e.key === "Escape" && open) {
            e.stopPropagation()
            setOpen(false)
          }
        }}
      />
      {open && (
        <ul id={id} role="listbox" aria-label="Customers" className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 animate-[counter-open_100ms_ease-out] overflow-y-auto rounded-[12px] bg-popover p-2 shadow-(--elev-pop)">
          <li id={`${id}-0`} role="option" aria-selected={at === 0} onPointerDown={(e) => e.preventDefault()} onPointerMove={() => setAt(0)} onClick={() => choose(0)} className={cn(row, "flex-row items-center justify-start gap-2.5")}>
            <PlusIcon play="none" />
            <span className="min-w-0 flex-1 truncate">{query.trim() ? `Create "${query.trim()}"` : "Create a new customer"}</span>
          </li>
          {hits.map((c, n) => (
            <li key={c.id} id={`${id}-${n + 1}`} role="option" aria-selected={at === n + 1} onPointerDown={(e) => e.preventDefault()} onPointerMove={() => setAt(n + 1)} onClick={() => choose(n + 1)} className={cn(row, n === 0 && "mt-1")}>
              <span className="truncate">{c.name}</span>
              {c.email && <span className="truncate text-ink-2">{c.email}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* --------------------------------------------------------------- pieces -- */

const wide = "mx-auto w-full max-w-[966px]"
const card = "rounded-[12px] bg-surface shadow-(--elev-card) max-md:rounded-none"
const box = "rounded-lg border border-line"

/** The two columns of an order: what was bought, and who bought it. */
function Columns2({ children, side, narrow }: { children: React.ReactNode; side: React.ReactNode; narrow?: boolean }) {
  return (
    <div className="@container">
      <div className={cn("grid items-start gap-4", narrow ? "@[720px]:grid-cols-[minmax(0,634fr)_minmax(0,316fr)]" : "max-w-[961px] @[720px]:grid-cols-[minmax(0,651fr)_minmax(0,291fr)] @[720px]:gap-x-[19px]")}>
        <div className="grid min-w-0 gap-4">{children}</div>
        <div className="grid min-w-0 gap-4">{side}</div>
      </div>
    </div>
  )
}

/* My own faces: a light colour and a dark one that reads on it. */
const FACE_COLORS = ["bg-(--face-1) text-(--face-1-ink)", "bg-(--face-2) text-(--face-2-ink)", "bg-(--face-3) text-(--face-3-ink)", "bg-(--face-4) text-(--face-4-ink)", "bg-(--face-5) text-(--face-5-ink)", "bg-(--face-6) text-(--face-6-ink)"]

function Face({ name, seed, className }: { name: string; seed: string; className?: string }) {
  let n = 0
  for (const c of seed) n = (n * 31 + c.charCodeAt(0)) % 997
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center justify-center font-[600] select-none", FACE_COLORS[n % FACE_COLORS.length], className)}>
      {initials(name)}
    </span>
  )
}

/** The picture of a product, or a blank tile for an item that is not one. */
function Picture({ line, className }: { line: { productId?: string }; className?: string }) {
  const image = useShop().products.find((p) => p.id === line.productId)?.image
  return (
    <span aria-hidden className={cn("flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface text-ink-3 *:size-full [&>[data-slot=blank]]:size-4", className)}>
      {image ?? <ImageIcon data-slot="blank" play="none" />}
    </span>
  )
}

const TONES = { grey: "bg-(--chip) text-ink-2", wait: "bg-(--wait) text-(--wait-ink)", owed: "bg-(--owed) text-(--owed-ink)", new: "bg-(--new) text-(--new-ink)" }
type Tone = keyof typeof TONES

function Badge({ tone, fill, children }: { tone: Tone; /** How much of the ring is full. */ fill?: "none" | "half" | "full"; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-5 items-center gap-1 rounded-lg px-2 text-[12px] leading-5 font-[550] whitespace-nowrap", TONES[tone])}>
      {fill && (
        <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="5" cy="5" r="3.5" fill={fill === "full" ? "currentColor" : "none"} />
          {fill === "half" && <path d="M1.5 5a3.5 3.5 0 0 0 7 0z" fill="currentColor" stroke="none" />}
        </svg>
      )}
      {children}
    </span>
  )
}

function PaymentBadge({ order }: { order: Order }) {
  const is = paymentOf(order)
  return (
    <Badge tone={is === "pending" || is === "partially-paid" ? "owed" : "grey"} fill={is === "pending" || is === "voided" ? "none" : is.startsWith("partially") ? "half" : "full"}>
      {PAYMENT[is]}
    </Badge>
  )
}

function FulfillmentBadge({ order }: { order: Order }) {
  const is = fulfillmentOf(order)
  return (
    <Badge tone={is === "fulfilled" || order.canceled ? "grey" : "wait"} fill={is === "fulfilled" ? "full" : is === "partial" ? "half" : "none"}>
      {FULFILLMENT[is]}
    </Badge>
  )
}

/** The large label at the top of a card. */
function Stamp({ tone, icon, children }: { tone: Tone; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className={cn("inline-flex h-7 items-center gap-1.5 rounded-lg px-2 font-[550] whitespace-nowrap", TONES[tone])}>
      {icon}
      {children}
    </h2>
  )
}

function Crumbs({ home, order, icon }: { home: "orders" | "drafts"; order?: Order; icon: React.ReactNode }) {
  const { go } = useShop()
  const crumb = "relative rounded-lg text-ink-2 focus-ring hover:bg-(--chip) hover:text-ink max-md:h-10"
  const next = <ChevronRightIcon play="none" size={12} className="-ms-[3px] -me-px text-ink-3 rtl:-scale-x-100" />
  return (
    <>
      <button type="button" aria-label={home === "orders" ? "Orders" : "Drafts"} onClick={() => go({ page: home })} className={cn(crumb, "flex h-7 w-[26px] items-center justify-center text-ink max-md:w-10")}>
        {icon}
      </button>
      {next}
      {order && (
        <>
          <button type="button" onClick={() => go({ page: "order", id: order.id })} className={cn(crumb, "-ms-1 h-7 px-1 text-[14px] font-[500]")}>
            {order.number}
          </button>
          {next}
        </>
      )}
    </>
  )
}

/** Name, kind and code of an item. `end` stands at the right, and goes below on a phone. */
function ItemRow({ line, badge, gone, lead, end, className }: { line: OrderLine; badge?: React.ReactNode; gone?: boolean; lead?: React.ReactNode; end: React.ReactNode; className?: string }) {
  return (
    <li className={cn("flex min-h-[65px] items-start gap-2 border-b border-line px-3 py-3 last:border-b-0", className)}>
      {lead}
      <Picture line={line} className={cn(gone && "opacity-50")} />
      <div className="flex min-w-0 flex-1 items-start gap-x-3 gap-y-2 max-md:flex-col">
        <div className="min-w-0 flex-1">
          <p className={cn("font-[600] wrap-anywhere", gone && "text-ink-2 line-through")}>
            {line.title} {badge}
          </p>
          {(line.variant || line.sku) && (
            <p className="flex flex-wrap items-center gap-x-1 text-[12px] text-ink-2">
              {line.variant && <span className="rounded-lg bg-(--chip) px-1.5 leading-[18px]">{line.variant}</span>}
              {line.sku}
            </p>
          )}
        </div>
        <div className="flex min-h-10 shrink-0 items-center tabular-nums max-md:min-h-0 max-md:w-full max-md:flex-wrap">{end}</div>
      </div>
    </li>
  )
}

function Times({ price, quantity, total }: { price: string; quantity: number; total: string }) {
  return (
    <>
      <span>{price}</span>
      <span aria-hidden className="mx-1.5 text-ink-2">
        ×
      </span>
      <span className="min-w-[22px] rounded-lg bg-(--chip) px-1.5 text-center">
        <span className="sr-only">times </span>
        {quantity}
      </span>
      <span className="w-[84px] text-end max-md:ms-auto">{total}</span>
    </>
  )
}

/** One line of a sum. */
function Sum({ label, note, amount, bold, faint }: { label: React.ReactNode; note?: React.ReactNode; amount: string; bold?: boolean; faint?: boolean }) {
  return (
    <div className={cn("grid min-h-7 grid-cols-[var(--label,148px)_minmax(0,1fr)_auto] items-center gap-x-2 max-sm:grid-cols-[minmax(0,1fr)_auto]", bold && "font-[600]")}>
      <dt className="min-w-0">{label}</dt>
      <dd className="min-w-0 py-1 text-ink-2 max-sm:order-1 max-sm:col-span-2 max-sm:pt-0 empty:max-sm:hidden has-[[data-none]]:max-sm:hidden sm:text-ink">{note}</dd>
      <dd className={cn("text-end tabular-nums", faint && "text-ink-2")}>{amount}</dd>
    </div>
  )
}

/** Counts up and down with the arrow keys, and stays between min and max. */
function Quantity({ value, onChange, min = 0, max = 9999, of, label, className }: { value: number; onChange: (value: number) => void; min?: number; max?: number; /** Written after it: "of 10" or "/ 10". */ of?: string; label: string; className?: string }) {
  const [words, setWords] = React.useState<string | null>(null)
  const fit = (n: number) => Math.max(min, Math.min(max, n))
  return (
    <span className={cn("relative block w-[79px]", className)}>
      <input
        role="spinbutton"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        inputMode="numeric"
        autoComplete="off"
        value={words ?? value}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "").slice(0, 5)
          const n = fit(Number(digits || min))
          /* What is typed stays while it is on its way to a number that fits. */
          setWords(digits && Number(digits) <= max ? digits : digits ? String(max) : "")
          if (digits || !min) onChange(n)
        }}
        onBlur={() => setWords(null)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
          e.preventDefault()
          setWords(null)
          onChange(fit(value + (e.key === "ArrowUp" ? 1 : -1)))
        }}
        className={cn(field, of && "pe-12")}
      />
      {of && (
        <span aria-hidden className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-ink-2">
          {of}
        </span>
      )}
    </span>
  )
}

/** An amount of money. Keeps the words while you type and tells the amount, or NaN. */
function Amount({ value, onChange, ...rest }: { value: string; onChange: (words: string) => void } & Omit<React.ComponentProps<"input">, "value" | "onChange">) {
  const { currency } = useShop()
  const sign = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")?.value
  return (
    <span className="relative block">
      <span aria-hidden className="absolute start-3 top-1/2 -translate-y-1/2 text-ink-2">
        {sign}
      </span>
      <input inputMode="decimal" autoComplete="off" value={value} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value)} {...rest} className={cn(field, "ps-7 tabular-nums")} />
    </span>
  )
}

function Slips({ orders, appName, onDone }: { orders: Order[]; appName: string; onDone: () => void }) {
  const done = React.useRef(onDone)
  React.useEffect(() => {
    done.current = onDone
  })
  React.useEffect(() => {
    const end = () => done.current()
    window.addEventListener("afterprint", end)
    /* After the menu that asked for it has closed. */
    const timer = setTimeout(() => window.print(), 150)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("afterprint", end)
    }
  }, [])
  return createPortal(
    <div data-counter-print className="hidden bg-white [font-family:'Inter_Variable',system-ui,sans-serif] text-[13px] leading-5 text-black">
      {orders.map((o) => (
        <article key={o.id} className="break-after-page p-6 last:break-after-auto">
          <header className="flex justify-between border-b border-black pb-3">
            <b className="text-[18px]">{appName}</b>
            <span className="text-end">
              Order {o.number}
              <br />
              {fullDate(o.date)}
            </span>
          </header>
          <div className="grid grid-cols-2 gap-6 py-4">
            <div>
              <b>Ship to</b>
              <AddressText address={o.shipTo ?? o.customer?.address} />
            </div>
            <div>
              <b>Delivery</b>
              <p>{o.shipping?.name ?? "No shipping needed"}</p>
            </div>
          </div>
          <table className="w-full border-t border-black">
            <tbody>
              {o.lines
                .map((l) => ({ l, n: l.quantity - refundedUnits(o, l.id) }))
                .filter(({ n }) => n > 0)
                .map(({ l, n }) => (
                  <tr key={l.id} className="border-b">
                    <td className="py-2">
                      <b>{l.title}</b>
                      <br />
                      {[l.variant, l.sku].filter(Boolean).join(" • ")}
                    </td>
                    <td className="w-20 py-2 text-end">{n}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          {o.note && <p className="pt-3">Note: {o.note}</p>}
        </article>
      ))}
    </div>,
    document.body
  )
}

function AddressText({ address: a }: { address?: OrderAddress }) {
  if (!a) return <p className="text-ink-2">No address</p>
  return (
    <address className="not-italic wrap-anywhere">
      {[a.name, a.company, a.line1, a.line2, [a.city, a.region, a.code].filter(Boolean).join(" "), a.country, a.phone].filter(Boolean).map((line, n) => (
        <span key={n} className="block">
          {line}
        </span>
      ))}
    </address>
  )
}

/* ---------------------------------------------------------------- hooks -- */

/** The same function on every render, that always runs the newest code. */
function useStable<A extends unknown[]>(run: (...args: A) => void) {
  const live = React.useRef(run)
  React.useLayoutEffect(() => {
    live.current = run
  })
  return React.useCallback((...args: A) => live.current(...args), [])
}

/** Single keys, while nothing is typed and no window or menu is open. */
function useKeys(keys: Record<string, () => unknown>) {
  const press = useStable((e: KeyboardEvent) => {
    const run = Object.hasOwn(keys, e.key) ? keys[e.key] : undefined
    const at = document.activeElement
    if (!run || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return
    if (at instanceof HTMLElement && at !== document.body && (at.matches("input:not([type=checkbox]),textarea,select,[contenteditable]") || !at.closest("[data-counter-motion]"))) return
    if (document.querySelector("[role=dialog],[role=menu],[role=listbox]")) return
    e.preventDefault()
    run()
  })
  React.useEffect(() => {
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [press])
}

/* -------------------------------------------------------------- actions -- */

const count = (units: OrderUnits[]) => units.reduce((n, l) => n + l.quantity, 0)
const event = (shop: Shop, words: string, details?: OrderEvent["details"]): OrderEvent => ({ id: newId("event"), date: shop.stamp(), who: shop.me.id, text: words, ...(details?.length && { details }) })
/** Writes on the timeline. A change can run more than once, so each event goes in once. */
const log = (order: Order, ...events: OrderEvent[]): Order => ({ ...order, events: [...(order.events ?? NONE), ...events.filter((e) => !order.events?.some((x) => x.id === e.id))] })
const mail = (o: Order) => (o.customer?.email ? `${o.customer.name} (${o.customer.email})` : undefined)
const itemList = (o: Order, units: OrderUnits[]) =>
  units.map((u) => {
    const l = o.lines.find((x) => x.id === u.line)
    return { label: l ? [l.title, l.variant].filter(Boolean).join(", ") : "Item", value: `× ${u.quantity}` }
  })

function fulfill(shop: Shop, o: Order, units: OrderUnits[], tracking: OrderTracking[], notify: boolean, tell = true) {
  const fulfillment: OrderFulfillment = { id: newId("sent"), date: shop.stamp(), lines: units, ...(tracking.length && { tracking }) }
  const n = plural(count(units), "item")
  const events = [event(shop, `marked ${n} as fulfilled`, [...itemList(o, units), ...tracking.map((t) => ({ label: t.carrier || "Tracking number", value: t.number }))])]
  if (notify && mail(o)) events.push(event(shop, `sent a shipping confirmation to ${mail(o)}`))
  return shop.act(
    [o.id],
    { type: "fulfill", fulfillment, notify: notify && !!mail(o) },
    (x) => log({ ...x, fulfillments: [...(x.fulfillments ?? NONE).filter((f) => f.id !== fulfillment.id), fulfillment] }, ...events),
    tell ? `${n} marked as fulfilled` : undefined
  )
}

function pay(shop: Shop, o: Order, tell = true) {
  const payment: OrderPayment = { id: newId("payment"), date: shop.stamp(), amount: orderSums(o).balance, method: "Marked as paid" }
  const made = event(shop, `marked ${shop.cash(payment.amount)} as paid`)
  return shop.act([o.id], { type: "pay", payment }, (x) => log({ ...x, payments: [...(x.payments ?? NONE).filter((y) => y.id !== payment.id), payment] }, made), tell ? "Order marked as paid" : undefined)
}

const archived = (shop: Shop, on: boolean) => {
  const made = event(shop, `${on ? "archived" : "unarchived"} this order`)
  return (o: Order) => log({ ...o, archived: on }, made)
}

function refundOrder(shop: Shop, o: Order, refund: OrderRefund, notify: boolean) {
  const details = [...itemList(o, refund.lines), ...(refund.shipping ? [{ label: "Shipping", value: shop.cash(refund.shipping) }] : []), ...(refund.reason ? [{ label: "Reason", value: refund.reason }] : [])]
  const n = count(refund.lines)
  const events = [event(shop, refund.amount ? `refunded ${shop.cash(refund.amount)}${refund.method === CREDIT ? " as store credit" : ""}` : `removed ${plural(n, "item")}`, details)]
  if (notify && mail(o)) events.push(event(shop, `sent a refund notification to ${mail(o)}`))
  return shop.act(
    [o.id],
    { type: "refund", refund, notify: notify && !!mail(o) },
    (x) => log({ ...x, original: x.original ?? orderSums(o).total, refunds: [...(x.refunds ?? NONE).filter((r) => r.id !== refund.id), refund] }, ...events),
    refund.amount ? `${shop.cash(refund.amount)} refunded` : `${plural(n, "item")} removed`
  )
}

async function cancelOrder(shop: Shop, o: Order, how: { reason: string; note: string; refund: boolean; restock: boolean; notify: boolean }) {
  const sums = orderSums(o)
  const date = shop.stamp()
  const lines = openLines(o)
  const refund: OrderRefund = { id: newId("refund"), date, amount: how.refund ? Math.max(0, sums.net) : 0, lines, ...(sums.shipping && { shipping: sums.shipping }), reason: how.reason, restock: how.restock }
  const events = [event(shop, "canceled this order", [{ label: "Reason", value: how.reason }, ...(how.note ? [{ label: "Staff note", value: how.note }] : [])])]
  if (refund.amount) events.push(event(shop, `refunded ${shop.cash(refund.amount)}`))
  if (how.restock) events.push(event(shop, `put ${plural(count(lines), "item")} back in stock`))
  if (how.notify && mail(o)) events.push(event(shop, `sent a cancellation notice to ${mail(o)}`))
  const ok = await shop.act(
    [o.id],
    { type: "cancel", reason: how.reason, note: how.note || undefined, refund, restock: how.restock, notify: how.notify && !!mail(o) },
    (x) => log({ ...x, original: x.original ?? sums.total, canceled: { date, reason: how.reason, ...(how.note && { note: how.note }) }, refunds: [...(x.refunds ?? NONE).filter((r) => r.id !== refund.id), refund] }, ...events)
  )
  if (ok && how.restock) shop.restock(lines.map((l) => ({ variantId: o.lines.find((x) => x.id === l.line)?.variantId, quantity: l.quantity })))
  return ok
}

/* -------------------------------------------------------------- numbers -- */

export type OrderSums = { units: number; subtotal: number; off: number; shipping: number; tax: number; adjust: number; total: number; paid: number; refunded: number; net: number; /** What the customer still has to pay, or is still owed when it is below 0. */ balance: number; weight: number }

/** How many of a line were refunded or taken off. */
function refundedUnits(o: Order, line: string) {
  let n = 0
  for (const r of o.refunds ?? NONE) for (const l of r.lines) if (l.line === line) n += l.quantity
  return n
}

/** Every amount of an order. Use it on your server too, so both say the same. */
export function orderSums(o: Pick<Order, "lines" | "discount" | "shipping" | "tax" | "payments" | "refunds">): OrderSums {
  const refunds = o.refunds ?? NONE
  let units = 0
  let subtotal = 0
  let weight = 0
  for (const l of o.lines) {
    const n = l.quantity - refundedUnits(o as Order, l.id)
    units += n
    subtotal += n * l.price
    weight += n * (l.weight ?? 0)
  }
  const shipping = Math.max(0, (o.shipping?.price ?? 0) - refunds.reduce((n, r) => n + (r.shipping ?? 0), 0))
  const d = o.discount
  const offItems = d?.kind === "percent" ? Math.round((subtotal * Math.min(100, d.value)) / 100) : d?.kind === "amount" ? Math.min(d.value, subtotal) : 0
  const off = d?.kind === "shipping" ? shipping : offItems
  const tax = o.tax ? Math.round(((subtotal - offItems) * o.tax.rate) / 100) : 0
  const adjust = refunds.reduce((n, r) => n + (r.adjust ?? 0), 0)
  const total = subtotal - off + shipping + tax - adjust
  const paid = (o.payments ?? NONE).reduce((n, p) => n + p.amount, 0)
  const refunded = refunds.reduce((n, r) => n + r.amount, 0)
  return { units, subtotal, off, shipping, tax, adjust, total, paid, refunded, net: paid - refunded, balance: total - paid + refunded, weight: Math.round(weight * 100) / 100 }
}

/** What still has to be sent. */
function openLines(o: Order): OrderUnits[] {
  return o.lines
    .map((l) => {
      let n = l.quantity
      for (const r of o.refunds ?? NONE) for (const x of r.lines) if (x.line === l.id && !x.from) n -= x.quantity
      for (const f of o.fulfillments ?? NONE) for (const x of f.lines) if (x.line === l.id) n -= x.quantity
      return { line: l.id, quantity: n }
    })
    .filter((l) => l.quantity > 0)
}

/** What was sent in one parcel and has not come back. */
function sentLines(o: Order, f: OrderFulfillment): OrderUnits[] {
  return f.lines
    .map((l) => ({ line: l.line, quantity: l.quantity - (o.refunds ?? NONE).reduce((n, r) => n + r.lines.reduce((m, x) => m + (x.from === f.id && x.line === l.line ? x.quantity : 0), 0), 0) }))
    .filter((l) => l.quantity > 0)
}

function paymentOf(o: Order): PaymentStatus {
  const s = orderSums(o)
  if (!s.paid) return o.canceled ? "voided" : s.total > 0 ? "pending" : "paid"
  if (s.refunded >= s.paid) return "refunded"
  if (s.balance > 0) return "partially-paid"
  return s.refunded > 0 ? "partially-refunded" : "paid"
}

function fulfillmentOf(o: Order): FulfillmentStatus {
  if (o.canceled) return "unfulfilled"
  if (!openLines(o).length) return "fulfilled"
  return o.fulfillments?.length ? "partial" : "unfulfilled"
}

function deliveryOf(o: Order) {
  if (!o.fulfillments?.length) return "none"
  if (o.fulfillments.every((f) => f.delivered)) return "delivered"
  return o.fulfillments.some((f) => f.tracking?.length) ? "tracking" : "none"
}

/* ------------------------------------------------- finding and sorting -- */

const SORT: OrderSort = { by: "number", down: true }
const numberOf = (o: Order) => Number(o.number.replace(/\D/g, "")) || 0
const nextNumber = (all: Order[], draft?: boolean) => `#${draft ? "D" : ""}${all.filter((o) => !!o.draft === !!draft).reduce((max, o) => Math.max(max, numberOf(o)), draft ? 0 : 1000) + 1}`

/* An order is never changed in place, so its words are made once. */
const words = new WeakMap<Order, string>()
function haystack(o: Order) {
  let all = words.get(o)
  if (all === undefined) {
    all = [o.number, o.customer?.name, o.customer?.email, o.channel, o.note, ...(o.tags ?? NONE), ...o.lines.flatMap((l) => [l.title, l.variant, l.sku]), ...(o.fulfillments ?? NONE).flatMap((f) => f.tracking?.map((t) => t.number) ?? NONE)].filter(Boolean).join("\n").toLowerCase()
    words.set(o, all)
  }
  return all
}

function matches(o: Order, f: OrderFilter, today: number) {
  if (!f.values.length) return true
  const has = (v: string) => {
    if (f.field === "payment") return paymentOf(o) === v
    if (f.field === "fulfillment") return fulfillmentOf(o) === v && !(o.canceled && v === "unfulfilled")
    if (f.field === "delivery") return deliveryOf(o) === v
    if (f.field === "method") return o.shipping?.name === v
    if (f.field === "channel") return o.channel === v
    if (f.field === "tag") return !!o.tags?.includes(v)
    if (f.field === "status") return v === "canceled" ? !!o.canceled : v === "archived" ? !!o.archived : !o.canceled && !o.archived
    const days = today - Math.floor(time(o.date) / DAY)
    return v === "today" ? days === 0 : v === "yesterday" ? days === 1 : days >= 0 && days < (v === "week" ? 7 : 30)
  }
  return f.values.some(has) !== !!f.not
}

function found(orders: Order[], view: OrderView, kept: Kept, now: number) {
  const today = Math.floor(now / DAY)
  const filters = [...(view.filters ?? NONE), ...kept.filters]
  const terms = `${view.query ?? ""} ${kept.query}`.toLowerCase().split(/\s+/).filter(Boolean)
  const { by, down } = kept.sort ?? view.sort ?? SORT
  const key: Record<OrderSort["by"], (o: Order) => string | number> = {
    number: numberOf,
    date: (o) => time(o.date),
    items: (o) => orderSums(o).units,
    total: (o) => orderSums(o).total,
    customer: (o) => o.customer?.name ?? "",
    channel: (o) => o.channel ?? "",
    payment: (o) => PAYMENT[paymentOf(o)],
    fulfillment: (o) => FULFILLMENT[fulfillmentOf(o)],
  }
  return orders
    .filter((o) => filters.every((f) => matches(o, f, today)) && terms.every((t) => haystack(o).includes(t)))
    .map((o) => ({ o, k: key[by](o) }))
    .sort((a, b) => {
      const d = typeof a.k === "string" ? a.k.localeCompare(b.k as string, "en") : a.k - (b.k as number)
      return (down ? -d : d) || numberOf(b.o) - numberOf(a.o)
    })
    .map(({ o }) => o)
}

function choices(f: OrderFilterField, orders: Order[]): { value: string; label: string }[] {
  const fixed = { payment: PAYMENT, fulfillment: FULFILLMENT, delivery: DELIVERY, status: STATUS, date: DATES }
  if (f in fixed) return Object.entries(fixed[f as keyof typeof fixed]).map(([value, label]) => ({ value, label }))
  const all = orders.flatMap((o) => (f === "tag" ? (o.tags ?? NONE) : [f === "method" ? o.shipping?.name : o.channel]))
  return [...new Set(all.filter((v): v is string => !!v))].sort().map((v) => ({ value: v, label: v }))
}

/** The customers of the shop, and the ones who are only on an order. */
function everyone(customers: OrderCustomer[], orders: Order[]) {
  const all = new Map(customers.map((c) => [c.id, c]))
  for (const o of orders) if (o.customer && !all.has(o.customer.id)) all.set(o.customer.id, o.customer)
  return [...all.values()].sort((a, b) => a.name.localeCompare(b.name, "en"))
}

/** One row for each order, or for each item. A text that starts like a formula gets a quote, so a spreadsheet does not run it. */
function csv(orders: Order[], currency: string, items: boolean) {
  const unit = minorUnits(currency)
  const digits = Math.round(Math.log10(unit))
  const cash = (n: number) => (n / unit).toFixed(digits)
  const cell = (v: string | number | undefined) => {
    const s = typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v ?? "")
    return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
  }
  const head = ["Order", "Date", "Customer", "Email", "Channel", "Payment status", "Fulfillment status"]
  const start = (o: Order) => [o.number, o.date, o.customer?.name, o.customer?.email, o.channel, PAYMENT[paymentOf(o)], FULFILLMENT[fulfillmentOf(o)]]
  const rows = items
    ? [[...head, "Item", "Kind", "Code", "Price", "Quantity", "Refunded"], ...orders.flatMap((o) => o.lines.map((l) => [...start(o), l.title, l.variant, l.sku, Number(cash(l.price)), l.quantity, refundedUnits(o, l.id)]))]
    : [
        [...head, "Items", "Subtotal", "Discount", "Shipping", "Tax", "Total", "Paid", "Refunded", "Tags", "Note"],
        ...orders.map((o) => {
          const s = orderSums(o)
          return [...start(o), s.units, ...[s.subtotal, s.off, s.shipping, s.tax, s.total, s.paid, s.refunded].map((n) => Number(cash(n))), o.tags?.join(", "), o.note]
        }),
      ]
  return rows.map((r) => r.map(cell).join(",")).join("\r\n")
}

/* ------------------------------------------------------ words and dates -- */

const DAY = 86_400_000
const plural = (n: number, word: string) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`

/** "18.50" to 1850. NaN when it is not an amount. */
function amountOf(value: string, currency: string) {
  const clean = value.replace(/[\s,]/g, "")
  return /^\d{1,9}(\.\d*)?$|^\.\d+$/.test(clean) ? Math.round(Number(clean) * minorUnits(currency)) : NaN
}
const amountText = (n: number, currency: string) => (n / minorUnits(currency)).toFixed(Math.round(Math.log10(minorUnits(currency))))

/** The numbers of a date as they stand, read as if they were UTC. So it says the same everywhere. */
function time(iso: string) {
  const m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d)(?::(\d\d))?)?/.exec(iso)
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0), +(m[6] ?? 0)) : NaN
}
const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" })
const DATE = { short: format({ month: "short", day: "numeric" }), year: format({ month: "short", day: "numeric", year: "numeric" }), long: format({ month: "long", day: "numeric" }), full: format({ month: "long", day: "numeric", year: "numeric" }), week: format({ weekday: "long" }) }

function clock(at: number) {
  const d = new Date(at)
  return `${d.getUTCHours() % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, "0")} ${d.getUTCHours() < 12 ? "am" : "pm"}`
}
function dayName(at: number, now: number) {
  const days = Math.floor(now / DAY) - Math.floor(at / DAY)
  if (days === 0) return "Today"
  if (days === 1) return "Yesterday"
  if (days > 1 && days < 7) return DATE.week.format(at)
  return (new Date(at).getUTCFullYear() === new Date(now).getUTCFullYear() ? DATE.short : DATE.year).format(at)
}
/** "Today at 5:48 am", as in the list. */
function when(iso: string, now: number) {
  const at = time(iso)
  return Number.isNaN(at) ? iso : `${dayName(at, now)} at ${clock(at)}`
}
/** The same in the middle of a sentence. */
const inText = (date: string) => date.replace(/^(Today|Yesterday)/, (d) => d.toLowerCase())
function fullDate(iso: string) {
  const at = time(iso)
  return Number.isNaN(at) ? iso : `${DATE.full.format(at)} at ${clock(at)}`
}
function ago(iso: string, now: number) {
  const minutes = Math.floor((now - time(iso)) / 60_000)
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${plural(minutes, "minute")} ago`
  return clock(time(iso))
}
