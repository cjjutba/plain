"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import "@fontsource/lato/400.css"
import "@fontsource/lato/400-italic.css"
import "@fontsource/lato/700.css"
import "@fontsource/lato/700-italic.css"
import "@fontsource/lato/900.css"
import "@fontsource/lato/900-italic.css"

import { attempt, followLink, formatDate, initials, newId } from "@/lib/block-utils"
import { addItem, dropItems, patchItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BellIcon } from "@/components/icons/bell"
import { BellOffIcon } from "@/components/icons/bell-off"
import { BoldIcon } from "@/components/icons/bold"
import { BookmarkIcon } from "@/components/icons/bookmark"
import { BracesIcon } from "@/components/icons/braces"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleHelpIcon } from "@/components/icons/circle-help"
import { ClockIcon } from "@/components/icons/clock"
import { CodeIcon } from "@/components/icons/code"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { FileTextIcon } from "@/components/icons/file-text"
import { FileUpIcon } from "@/components/icons/file-up"
import { ForwardIcon } from "@/components/icons/forward"
import { HashIcon } from "@/components/icons/hash"
import { HeadphonesIcon } from "@/components/icons/headphones"
import { HomeIcon } from "@/components/icons/home"
import { ImageIcon } from "@/components/icons/image"
import { ItalicIcon } from "@/components/icons/italic"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { ListOrderedIcon } from "@/components/icons/list-ordered"
import { LockIcon } from "@/components/icons/lock"
import { MailIcon } from "@/components/icons/mail"
import { MegaphoneIcon } from "@/components/icons/megaphone"
import { MessageIcon } from "@/components/icons/message"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MicIcon } from "@/components/icons/mic"
import { MoonIcon } from "@/components/icons/moon"
import { MoreIcon } from "@/components/icons/more"
import { PaletteIcon } from "@/components/icons/palette"
import { PencilIcon } from "@/components/icons/pencil"
import { PhoneIcon } from "@/components/icons/phone"
import { PinIcon } from "@/components/icons/pin"
import { PlusIcon } from "@/components/icons/plus"
import { QuoteIcon } from "@/components/icons/quote"
import { ReplyIcon } from "@/components/icons/reply"
import { SearchIcon } from "@/components/icons/search"
import { SendIcon } from "@/components/icons/send"
import { SettingsIcon } from "@/components/icons/settings"
import { SmileIcon } from "@/components/icons/smile"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StarIcon } from "@/components/icons/star"
import { StrikethroughIcon } from "@/components/icons/strikethrough"
import { TableIcon } from "@/components/icons/table"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { UnderlineIcon } from "@/components/icons/underline"
import { UndoIcon } from "@/components/icons/undo"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { VideoIcon } from "@/components/icons/video"
import { XIcon } from "@/components/icons/x"
import { type IconProps } from "@/components/icons/icon"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/*
 * A team chat: a deep frame with a rail and the list of conversations, and the
 * conversation on a page of its own. Messages, threads, a composer that
 * formats while you type, direct messages, activity, saved messages, files,
 * search and calls.
 *
 * The look is this screen's own. `look` sets Plain's tokens again on its outer
 * element, light and dark, so nothing outside it changes. Change the colours
 * here. THEMES has the colours of the frame only: --frame-1 to --frame-2 run
 * from corner to corner, --side lies over them behind the list, --side-ink is
 * its text, --side-on the row that is open. --pick is the row pointed at in a
 * menu, --send the main button, --mark the red of new and of a mention.
 */
const look = [
  "[font-family:Lato,ui-sans-serif,system-ui,'Apple_Color_Emoji','Segoe_UI_Emoji',sans-serif] [font-variant-ligatures:common-ligatures]",
  "[--page:#ffffff] [--canvas:#f8f8f8] [--surface:#ffffff] [--field:#ffffff] [--fill:#f0f0f0] [--hover:#f4f4f4] [--raised:#ffffff]",
  "[--ink:#1d1c1d] [--ink-2:#616061] [--ink-3:#6f6e6f] [--strong:#1d1c1d] [--line:#dddddd] [--line-soft:#ebebeb] [--line-strong:#bbbabb] [--line-field:#8d8c8d] [--radius:10px] [--card-radius:18px] [--edge:#868686] [--dim:#8a898a]",
  "[--link:#1264a3] [--pick:#1264a3] [--send:#007a5a] [--send-2:#148567] [--mark:#e01e5a] [--here:#2bac76] [--danger:#e01e5a] [--danger-ink:#c01343] [--danger-fill:#c81350] [--ok:#007a5a] [--ok-ink:#007a5a]",
  "[--chip:#e8f5fa] [--chip-me:#fdf0cc] [--mine:#e3f8ff] [--react:#efefef] [--react-2:#f6f6f6] [--kept:#e8f6fc] [--edit:#fef2dc] [--live:#e2fbf1] [--code-ink:#c01343] [--menu:#f8f8f8]",
  "dark:[--page:#1a1d21] dark:[--canvas:#212428] dark:[--surface:#222529] dark:[--field:#222529] dark:[--fill:#313438] dark:[--hover:#222529] dark:[--raised:#35383c]",
  "dark:[--ink:#d1d2d3] dark:[--ink-2:#ababad] dark:[--ink-3:#9a9b9e] dark:[--strong:#ffffff] dark:[--line:#35373b] dark:[--line-soft:#2b2d31] dark:[--line-strong:#565856] dark:[--line-field:#7d7e81] dark:[--edge:#7d7e81] dark:[--dim:#7f8083]",
  "dark:[--link:#4ab1e8] dark:[--pick:#1264a3] dark:[--mark:#f2557f] dark:[--danger:#f2557f] dark:[--danger-ink:#ff7a9d] dark:[--ok:#2bac76] dark:[--ok-ink:#4fd39c]",
  "dark:[--chip:#1c3a4b] dark:[--chip-me:#433713] dark:[--mine:#0b4c75] dark:[--react:#2c2f33] dark:[--react-2:#26292d] dark:[--kept:#15303f] dark:[--edit:#3a3220] dark:[--live:#12382b] dark:[--code-ink:#ff8fac] dark:[--menu:#222529]",
  "[--brand:var(--link)] [--brand-ink:#ffffff] dark:[--brand-ink:#0b2230] [--focus:var(--link)] [--elev-card:none] [--elev-pop:0_0_0_1px_rgb(29_28_29/0.13),0_5px_20px_rgb(0_0_0/0.12)] dark:[--elev-pop:0_0_0_1px_rgb(255_255_255/0.13),0_8px_24px_rgb(0_0_0/0.5)] [--motion-press:1]",
  "[--gold:#b87d0e] [--night:#1d1c1d] [--mark-ink-dark:#1a1d21] [--leave:#d0184f] [--leave-over:#b51443]",
  "dark:[--gold:#ecb22e]",
]

/** What the frame has when a theme does not say. */
const FRAME =
  "[--side:rgb(255_255_255/0.12)] [--side-ink:rgb(255_255_255/0.82)] [--side-strong:#ffffff] [--side-line:rgb(255_255_255/0.2)] [--side-hover:rgb(255_255_255/0.12)] [--tile:rgb(255_255_255/0.24)] [--count:#eabdfc] [--count-ink:#39063a]"

type PlumChatTheme = "plum" | "pine" | "ocean" | "rust" | "graphite" | "cloud"

/** `from` and `to` draw the round sample in the settings. */
const THEMES: { id: PlumChatTheme; name: string; from: string; to: string; look: string }[] = [
  {
    id: "plum",
    name: "Plum",
    from: "#7c3085",
    to: "#41023d",
    look: "[--frame-1:#4d0c4b] [--frame-2:#41023d] [--side-on:#f9edff] [--side-on-ink:#39063a] [--tab:#611f69] dark:[--frame-1:#3e1144] dark:[--frame-2:#250626] dark:[--side:rgb(8_10_14/0.42)] dark:[--side-on:#7d3986] dark:[--side-on-ink:#ffffff] dark:[--tab:#b76bc2]",
  },
  {
    id: "pine",
    name: "Pine",
    from: "#2f8562",
    to: "#06382c",
    look: "[--frame-1:#0a4a39] [--frame-2:#06342a] [--side-on:#e3f7ee] [--side-on-ink:#06342a] [--tab:#0a6b4f] [--count:#b9efd6] dark:[--frame-1:#0c3a2e] dark:[--frame-2:#05201a] dark:[--side:rgb(8_10_14/0.42)] dark:[--side-on:#1d6a51] dark:[--side-on-ink:#ffffff] dark:[--tab:#4dbb93]",
  },
  {
    id: "ocean",
    name: "Ocean",
    from: "#3a7bc8",
    to: "#0b2c55",
    look: "[--frame-1:#143f73] [--frame-2:#0b2a50] [--side-on:#e6f1fd] [--side-on-ink:#0b2a50] [--tab:#1a5296] [--count:#bfdcfb] dark:[--frame-1:#112f55] dark:[--frame-2:#081a30] dark:[--side:rgb(8_10_14/0.42)] dark:[--side-on:#2b5f9c] dark:[--side-on-ink:#ffffff] dark:[--tab:#6ba6e8]",
  },
  {
    id: "rust",
    name: "Rust",
    from: "#c05a38",
    to: "#531a0c",
    look: "[--frame-1:#6d2712] [--frame-2:#4c180b] [--side-on:#ffede6] [--side-on-ink:#4c180b] [--tab:#96361a] [--count:#ffcdb9] dark:[--frame-1:#4c1d10] dark:[--frame-2:#280d06] dark:[--side:rgb(8_10_14/0.42)] dark:[--side-on:#97462c] dark:[--side-on-ink:#ffffff] dark:[--tab:#e58c6d]",
  },
  {
    id: "graphite",
    name: "Graphite",
    from: "#6b6f76",
    to: "#1b1d20",
    look: "[--frame-1:#33363a] [--frame-2:#212326] [--side-on:#f1f2f3] [--side-on-ink:#212326] [--tab:#33363a] [--count:#dfe1e4] dark:[--frame-1:#202225] dark:[--frame-2:#101113] dark:[--side:rgb(255_255_255/0.04)] dark:[--side-on:#4a4e54] dark:[--side-on-ink:#ffffff] dark:[--tab:#a7abb1]",
  },
  {
    id: "cloud",
    name: "Cloud",
    from: "#ffffff",
    to: "#d4cfd8",
    look: "[--frame-1:#e6e1e9] [--frame-2:#ddd7e1] [--side:rgb(255_255_255/0.6)] [--side-ink:#4b464d] [--side-strong:#1d1c1d] [--side-line:rgb(29_28_29/0.16)] [--side-hover:rgb(29_28_29/0.07)] [--tile:#ffffff] [--side-on:#611f69] [--side-on-ink:#ffffff] [--count:#611f69] [--count-ink:#ffffff] [--tab:#611f69] dark:[--frame-1:#2a2a2e] dark:[--frame-2:#222226] dark:[--side:rgb(255_255_255/0.05)] dark:[--side-ink:#c5c4c8] dark:[--side-strong:#ffffff] dark:[--side-line:rgb(255_255_255/0.14)] dark:[--side-hover:rgb(255_255_255/0.08)] dark:[--tile:rgb(255_255_255/0.16)] dark:[--side-on:#7d3986] dark:[--count:#eabdfc] dark:[--count-ink:#39063a] dark:[--tab:#b76bc2]",
  },
]

/** The square with initials, for someone with no colour of their own. White on each is 4.5 to 1. */
const FACES = ["#7a4a8c", "#2f6f8f", "#8a5a12", "#3b7a4b", "#a1443a", "#4a5aa8", "#8c4668", "#4f6b2a"]
const FILE_COLORS: Record<ChatFile["kind"], string> = { image: "#7a4a8c", pdf: "#d0184f", sheet: "#007a5a", doc: "#1264a3", code: "#454447", other: "#616061" }

const button = "inline-flex shrink-0 cursor-pointer items-center justify-center focus-ring disabled:cursor-default"
/** A square button with an icon, on the page. */
const tool = cn(button, "size-7 rounded-[6px] text-ink-2 hover:bg-fill hover:text-ink aria-expanded:bg-fill max-md:size-10")
const boxed = cn(button, "h-7 gap-1.5 rounded-[8px] border border-line px-2 text-[13px] font-bold text-ink hover:bg-canvas aria-expanded:bg-canvas max-md:h-10")
const outline = "h-9 rounded-[8px] border-line-strong bg-page px-3 text-[15px] font-bold text-ink hover:bg-canvas max-md:h-11"
const green = "h-9 rounded-[8px] bg-(--send) px-3 text-[15px] font-bold text-white hover:bg-(--send-2) disabled:bg-fill disabled:text-ink-3 disabled:opacity-100 max-md:h-11"
const linkText = "cursor-pointer rounded-[3px] text-(--link) underline-offset-2 hover:underline focus-ring"
const textField = "h-11 rounded-[8px] border-line-field bg-field px-3 text-[16px] md:text-[17px]"
/** On the frame, where the ring has to stand out from the colour. */
const onFrame = cn(button, "text-(--side-ink) hover:bg-(--side-hover) hover:text-(--side-strong) aria-expanded:bg-(--side-hover) focus-visible:outline-(--side-strong)!")

const menuBox = "min-w-[240px] rounded-[8px] border-0 bg-(--menu) p-0 py-2"
const menuRow =
  "min-h-7 rounded-none px-6 py-0.5 text-[15px] focus:bg-(--pick) focus:text-white focus:[&_*]:text-white data-[state=open]:bg-(--pick) data-[state=open]:text-white data-[state=open]:[&_*]:text-white data-[variant=destructive]:focus:bg-(--danger-fill) data-[variant=destructive]:focus:text-white max-md:min-h-11"
const menuLine = "mx-0 my-2"
const menuKey = "font-[inherit] text-[14px] text-ink-2"
const box = "gap-0 rounded-[8px] text-[15px] leading-[22px] border-0 bg-page p-0 text-ink shadow-(--elev-pop)"

/** Messages by the same person this close together, in minutes, stand under one name. */
const TOGETHER = 5
/** The files one message takes. */
const MOST_FILES = 10
/** The three a hover offers, and the ones shown first until there is a history. */
const QUICK = ["✅", "👀", "🙌"]
const OFTEN = ["👍", "🙌", "👀", "✅", "❤️", "😂", "🎉", "🙏", "🔥"]

/** An emoji and the words that find it. The first word is the one for :this:. */
const EMOJI: { name: string; list: string }[] = [
  {
    name: "Getting work done",
    list: "✅ check done yes tick|👀 eyes look seen|🙌 hands praise hooray|🙏 pray thanks please|➕ plus add one|👏 clap applause|💡 bulb idea light|🎯 target goal|👋 wave hello bye|👍 thumbsup yes ok good|👎 thumbsdown no bad|🎉 tada party celebrate|📣 megaphone news|🚀 rocket ship launch|🐛 bug|🔥 fire hot|⏳ hourglass wait|📌 pin|🚧 construction progress|❓ question|❗ exclamation|💯 hundred full|🔴 red|🟡 yellow|🟢 green|1️⃣ one|2️⃣ two|3️⃣ three",
  },
  {
    name: "Smileys and people",
    list: "😀 grinning happy|😃 smiley happy|😄 smile happy|😁 grin|😆 laughing|😅 sweat phew|🤣 rofl|😂 joy laugh tears|🙂 slight fine|🙃 upside|😉 wink|😊 blush|😇 angel|🥰 love hearts|😍 heart eyes|🤩 starstruck wow|😘 kiss|😋 yum tasty|😜 tongue|🤪 zany|🤗 hug|🤔 thinking hmm|🤨 eyebrow doubt|😐 neutral|😶 silent|🙄 eyeroll|😬 grimace oops|😌 relieved|😴 sleeping tired|🤒 sick|🤯 mindblown|🥳 partying birthday|😎 cool sunglasses|🤓 nerd|😕 confused|😮 surprised wow|😢 sad cry|😭 sob cry|😱 scream|😤 huff|😡 angry|💀 skull dead|👻 ghost|🤖 robot|👌 ok perfect|🤌 pinched|✌️ peace|🤞 crossed luck|🤘 rock|🤙 call|💪 muscle strong|🤝 handshake deal|✍️ writing|🫡 salute|🤷 shrug|🤦 facepalm|🧠 brain|👣 steps",
  },
  {
    name: "Hearts and signs",
    list: "❤️ heart love|🧡 orange|💛 yellowheart|💚 greenheart|💙 blueheart|💜 purpleheart|🖤 blackheart|🤍 whiteheart|💔 broken|⭐ star|✨ sparkles new|⚡ zap fast|💥 boom|💬 speech|💤 zzz|✔️ tick|❌ x no wrong|⚠️ warning|🔒 lock|🔑 key|🔗 link|🔔 bell|🔕 mute|➡️ right next|⬆️ up|⬇️ down|🔁 repeat again",
  },
  {
    name: "Nature and food",
    list: "🐶 dog|🐱 cat|🦊 fox|🐻 bear|🐸 frog|🐧 penguin|🦉 owl|🐝 bee|🐢 turtle|🐙 octopus|🐳 whale|🌱 seedling grow|🌳 tree|🌸 blossom|🌻 sunflower|🍀 clover luck|☀️ sun|🌧️ rain|❄️ snow|🌈 rainbow|🍎 apple|🍋 lemon|🍓 strawberry|🥑 avocado|🥐 croissant|🍞 bread|🧀 cheese|🍕 pizza|🌮 taco|🍜 ramen noodles|🍪 cookie|🎂 cake birthday|☕ coffee|🍵 tea|🍺 beer|🥂 cheers",
  },
  {
    name: "Places and things",
    list: "🏠 house home|🏢 office|🏭 factory|🏖️ beach holiday|⛰️ mountain|🚗 car|🚌 bus|🚲 bike|✈️ plane travel|🚚 truck delivery|📦 package box|📅 calendar date|📈 chart growth up|📉 chartdown|📊 bars chart|📝 memo note|📎 paperclip|📄 page|📁 folder|📷 camera|🎧 headphones|🎵 music|💻 laptop|📱 phone|🖨️ printer|🔧 wrench fix|🔨 hammer|🧪 test tube|🧵 thread|🪑 chair|🪴 plant|🎨 art design|🎁 gift|🏆 trophy win|🏁 finish flag|⏰ alarm clock|💰 money",
  },
]
const EMOJI_LIST = EMOJI.flatMap((group) =>
  group.list.split("|").map((entry) => {
    const [emoji, ...words] = entry.split(" ")
    return { emoji, words }
  })
)
const FACES_TYPED: Record<string, string> = { ":)": "🙂", ":-)": "🙂", ":(": "😕", ":D": "😄", ";)": "😉", ":P": "😜", "<3": "❤️", ":O": "😮" }

/* ---------------------------------------------------------------- Types */

type ChatPerson = {
  id: string
  name: string
  /** What they do, on their profile and beside their name in a list. */
  title?: string
  email?: string
  phone?: string
  /** Any colour that white text can be read on. */
  color?: string
  /** A picture instead of the initials. It fills a square. */
  picture?: React.ReactNode
  presence?: "active" | "away"
  status?: { emoji: string; text: string }
  /** Such as "Europe/Lisbon". Their profile tells the time there. */
  timeZone?: string
}

type ChatChannel = {
  id: string
  /** Without the #. A direct message needs none, it has the name of who is in it. */
  name?: string
  kind: "channel" | "private" | "dm"
  /** Who is in it, by id. In a direct message, the others. Empty is a note to yourself. */
  people: string[]
  topic?: string
  about?: string
  createdBy?: string
  createdAt?: string
  starred?: boolean
  /** "all" by default. A muted one never turns bold. */
  notify?: "all" | "mentions" | "none"
}

type ChatFile = {
  id: string
  name: string
  kind: "image" | "pdf" | "sheet" | "doc" | "code" | "other"
  /** In bytes. */
  size?: number
  /** Where it opens and downloads from. Only http, https and paths are followed. */
  href?: string
  /** The address of a picture. */
  src?: string
  /** A picture of what is in it, drawn by you, when there is no `src`. */
  preview?: React.ReactNode
  /** The text of a code file. */
  code?: string
}

type ChatMessage = {
  id: string
  channel: string
  from: string
  /** ISO, such as 2026-12-22T09:30. With a Z at its end, set `timeZone` too. */
  at: string
  /**
   * Plain text with marks: **bold**, _italic_, __underline__, ~~struck~~,
   * `code`, ``` on lines of their own around a block, "> " a quote, "- " and
   * "1. " a list, [words](address), <@person>, <#channel>, <!here>. It is
   * never read as HTML.
   */
  text: string
  files?: ChatFile[]
  reactions?: { emoji: string; by: string[] }[]
  /** The id of the message it answers. It stands in that thread. */
  replyTo?: string
  /** An answer that shows in the conversation too. */
  alsoInChannel?: boolean
  edited?: boolean
  /** Who pinned it. */
  pinnedBy?: string
  /** "event" is something that happened, such as joining. "call" is a call. */
  kind?: "event" | "call"
  /** The id this screen gave it when it was sent. Keep it, and a message that also comes in over a socket never shows twice. */
  sentAs?: string
}

type ChatDraft = { text: string; files: File[] }
type ChatSaved = { id: string; /** When to remind them, ISO. */ remindAt?: string; done?: boolean }
type ChatScheduled = { id: string; channel: string; text: string; at: string }
type ChatCall = { channel: string; people: string[]; startedAt: string }
type ChatStatus = { emoji: string; text: string } | null

type PlumChatView = "home" | "dms" | "activity" | "files" | "later" | "threads" | "drafts" | "search" | "new"
type PlumChatDialog = "details" | "create" | "settings" | "shortcuts" | "search" | "status"
type PlumChatSettings = { theme: PlumChatTheme; /** Messages in one line, without faces. */ compact: boolean; /** Enter sends. Off, it starts a new line and Command or Control with Enter sends. */ enterSends: boolean }

type SendInfo = { id: string; channel: string; text: string; files: File[]; replyTo?: string; alsoInChannel?: boolean }

type PlumChatActions = {
  /** Send a message. It shows at once. When this fails it stays, says so and can be tried again. Answer the saved message, and its id and time are used. */
  onSend?: (message: SendInfo) => Created<ChatMessage>
  onEdit?: (id: string, text: string) => Answer
  onDelete?: (id: string) => Answer
  onReact?: (id: string, emoji: string, on: boolean) => Answer
  onPin?: (id: string, on: boolean) => Answer
  /** Keep a message for later, or change when to be reminded of it. Null takes it off the list. */
  onSave?: (id: string, saved: Omit<ChatSaved, "id"> | null) => Answer
  /** They have read a conversation up to this message. In a thread, `conversation` is the id of its first message. Null: nothing in it. */
  onRead?: (conversation: string, message: string | null) => Answer
  /** What is typed and not sent, a moment after the last key. */
  onDraft?: (conversation: string, text: string) => Answer
  /** They are typing. At most every three seconds. */
  onTyping?: (conversation: string) => void
  /** Send it later. */
  onSchedule?: (message: Omit<ChatScheduled, "id">) => Created<ChatScheduled>
  /** Take one off the list of what is sent later. */
  onUnschedule?: (id: string) => Answer
  /** A new channel, or a direct message with someone for the first time. */
  onCreateChannel?: (channel: ChatChannel) => Created<ChatChannel>
  /** Its name, topic, description, star, notifications or who is in it. */
  onUpdateChannel?: (id: string, values: Partial<ChatChannel>) => Answer
  onLeaveChannel?: (id: string) => Answer
  onStatus?: (status: ChatStatus) => Answer
  onPresence?: (presence: "active" | "away") => Answer
  /** No notifications until then, ISO. Null turns them on again. */
  onPause?: (until: string | null) => Answer
  /** Start a call or join the one that is on. The sound and the picture are yours. */
  onJoinCall?: (channel: string) => Answer
  onLeaveCall?: (channel: string) => Answer
  /** The microphone or the camera of the call they are in. A new call starts with the microphone on and the camera off. */
  onCallDevice?: (device: "microphone" | "camera", on: boolean) => void
  onSettings?: (settings: PlumChatSettings) => Answer
  onSignOut?: () => void
}

type PlumChatScreenProps = PlumChatActions & {
  /** The id of who is signed in. */
  me: string
  people?: ChatPerson[]
  channels?: ChatChannel[]
  /** All of them, oldest first. New ones can come in at any time. */
  messages?: ChatMessage[]
  /** The last message they have read in each conversation, by id. With none, all of it is new. A thread goes by the id of its first message, and with none nothing in it is new. */
  read?: Record<string, string>
  saved?: ChatSaved[]
  drafts?: Record<string, string>
  scheduled?: ChatScheduled[]
  /** Who is typing where, by the id of the channel or of the first message of a thread. */
  typing?: Record<string, string[]>
  calls?: ChatCall[]
  /** Where it opens. The first conversation when you leave it out. */
  defaultChannel?: string
  defaultView?: PlumChatView
  /** The first message of the thread that starts open. */
  defaultThread?: string
  defaultQuery?: string
  /** A window that starts open. */
  defaultOpen?: PlumChatDialog
  defaultSettings?: Partial<PlumChatSettings>
  /** ISO. The time it is, for "Today" and "2 hours ago". Leave it out for the real time. */
  now?: string
  /** Such as "Europe/Lisbon". Needed when your times end in Z and the page is made on a server. */
  timeZone?: string
  /** The company, over the list. */
  workspace?: string
  appName?: string
  logo?: React.ReactNode
  /** The address of a message, for Copy link. Leave it out to hide that. */
  messageHref?: (message: ChatMessage) => string
  /** Gets the address of a link to your own pages. */
  onNavigate?: (href: string) => void
  loading?: boolean
  /** Why the messages could not load. */
  error?: string
  onRetry?: () => void
  className?: string
}

/* --------------------------------------------------------------- Screen */

const NONE: never[] = []
const NOTHING = {}
/** How a call starts. */
const DEVICES = { microphone: true, camera: false }

/** A place they were, for back and forward. */
type Place = { view: PlumChatView; channel?: string; query?: string }
type Pane = { type: "thread" | "person"; id: string } | null
type Outgoing = { info: SendInfo; at: string; files: ChatFile[]; failed?: string }
type Unread = { count: number; mentions: number }
/** A message to go to. `n` makes the same one count again. */
type Jump = { id: string; n: number } | null
type Open = { name: PlumChatDialog; tab?: string } | null

function useValue({ me, people, channels, now, timeZone, settings, recent, pop, can }: Omit<Chat, "people" | "channels" | "times"> & { people: ChatPerson[]; channels: ChatChannel[]; timeZone?: string }): Chat {
  return React.useMemo(
    () => ({
      me,
      now,
      settings,
      recent,
      pop,
      can,
      people: new Map(people.map((person) => [person.id, person])),
      channels: new Map(channels.map((channel) => [channel.id, channel])),
      times: timesIn(timeZone),
    }),
    [me, people, channels, now, timeZone, settings, recent, pop, can]
  )
}

/** What every part reads: who and what there is, and how to write a time. */
type Chat = {
  me: string
  people: Map<string, ChatPerson>
  channels: Map<string, ChatChannel>
  times: ReturnType<typeof timesIn>
  now: number
  settings: PlumChatSettings
  /** The emoji used last. */
  recent: string[]
  /** The look, for what opens in the body of the page. */
  pop: string
  /** What there is a callback for. */
  can: Record<"send" | "edit" | "remove" | "react" | "pin" | "save" | "draft" | "schedule" | "create" | "update" | "leave" | "status" | "presence" | "pause" | "call" | "device" | "link" | "signOut", boolean>
}
const ChatContext = React.createContext<Chat>(null!)
const useChat = () => React.useContext(ChatContext)

/** The messages, sorted into conversations and threads. Only the parts that count or list them read this. */
type Data = {
  all: ChatMessage[]
  byId: Map<string, ChatMessage>
  inChannel: Map<string, ChatMessage[]>
  inThread: Map<string, ChatMessage[]>
  unread: Map<string, Unread>
  read: (conversation: string) => string | null | undefined
  saved: Map<string, ChatSaved>
  waiting: Map<string, Outgoing>
  drafts: Record<string, string>
  scheduled: ChatScheduled[]
  typing: Record<string, string[]>
  calls: ChatCall[]
  /** The channel of the call they are in. */
  inCall: string | null
  /** What is on in that call. */
  devices: typeof DEVICES
  paused: string | null
  /** What they marked as not read, for the line over it. */
  line: { conversation: string; message: string } | null
}
const DataContext = React.createContext<Data>(null!)
const useData = () => React.useContext(DataContext)

type Act = {
  go: (view: PlumChatView, query?: string) => void
  open: (channel: string, message?: string) => void
  openPerson: (person: string, draft?: ChatDraft) => void
  step: (by: -1 | 1) => void
  thread: (message: string | null) => void
  person: (person: string | null) => void
  list: () => void
  dialog: (name: PlumChatDialog | null, tab?: string) => void
  send: (info: Omit<SendInfo, "id">) => void
  retry: (id: string) => void
  drop: (id: string) => void
  edit: (id: string | null) => void
  editLast: (channel: string, thread?: string) => void
  saveEdit: (id: string, text: string) => void
  remove: (message: ChatMessage) => void
  react: (message: ChatMessage, emoji: string) => void
  pin: (message: ChatMessage) => void
  save: (message: ChatMessage, remindAt?: string | null, done?: boolean) => void
  read: (conversation: string, message: string | null) => void
  unread: (message: ChatMessage) => void
  forward: (message: ChatMessage) => void
  sheet: (message: ChatMessage) => void
  copy: (text: string, said: string) => void
  copyLink: (message: ChatMessage) => void
  draft: (conversation: string, draft: ChatDraft) => void
  /** Puts more under what is already there. */
  addDraft: (conversation: string, draft: ChatDraft) => void
  draftFiles: (conversation: string) => File[]
  typing: (conversation: string) => void
  schedule: (channel: string, text: string, at: string) => void
  unschedule: (id: string) => void
  sendNow: (id: string) => void
  create: (channel: Omit<ChatChannel, "id">) => void
  update: (channel: string, values: Partial<ChatChannel>, said?: string) => void
  leave: (channel: string) => void
  call: (channel: string) => void
  hang: () => void
  device: (device: "microphone" | "camera", on: boolean) => void
  status: (status: ChatStatus) => void
  presence: (presence: "active" | "away") => void
  pause: (until: string | null) => void
  settings: (settings: Partial<PlumChatSettings>) => void
  used: (emoji: string) => void
  follow: (event: React.MouseEvent, href: string) => void
  signOut: () => void
}
const ActContext = React.createContext<Act>(null!)
const useAct = () => React.useContext(ActContext)

function PlumChatScreen(props: PlumChatScreenProps) {
  const {
    me,
    people: everyone = NONE,
    channels = NONE,
    messages = NONE,
    read = NOTHING as Record<string, string>,
    saved = NONE,
    drafts: savedDrafts = NOTHING as Record<string, string>,
    scheduled = NONE,
    typing = NOTHING as Record<string, string[]>,
    calls = NONE,
    defaultChannel,
    defaultView = "home",
    defaultThread,
    defaultQuery = "",
    defaultOpen,
    defaultSettings,
    now: nowProp,
    timeZone,
    workspace = "Acme",
    appName = "Plain",
    logo,
    messageHref,
    onNavigate,
    loading = false,
    error,
    onRetry,
    className,
  } = props

  /* What is saved behind them. */
  const rooms = useSavedList<ChatChannel>({ defaultItems: channels })
  const list = useSavedList<ChatMessage>({ defaultItems: messages })
  const keeps = useSavedList<ChatSaved>({ defaultItems: saved })
  const timers = useSavedList<ChatScheduled>({ defaultItems: scheduled })
  const [outbox, setOutbox] = React.useState<Outgoing[]>([])
  const [marks, setMarks] = React.useState<Record<string, string | null>>({})
  const [myStatus, setMyStatus] = React.useState<{ status?: ChatStatus; presence?: "active" | "away" }>({})
  const [paused, setPaused] = React.useState<string | null>(null)
  const [inCall, setInCall] = React.useState<string | null>(() => calls.find((call) => call.people.includes(me))?.channel ?? null)
  const [devices, setDevices] = React.useState(DEVICES)
  const [drafts, setDrafts] = React.useState(savedDrafts)
  const [settings, setSettings] = React.useState<PlumChatSettings>({ theme: "plum", compact: false, enterSends: true, ...defaultSettings })
  const [recent, setRecent] = React.useState(OFTEN)

  /* Where they are. */
  const first = channels.find((channel) => channel.id === defaultChannel) ?? channels[0]
  const [trail, setTrail] = React.useState<{ places: Place[]; at: number }>({ places: [{ view: defaultView, channel: first?.id, query: defaultQuery }], at: 0 })
  const [pane, setPane] = React.useState<Pane>(defaultThread ? { type: "thread", id: defaultThread } : null)
  /* On a phone the list is a page, and what they open goes over it. */
  const [pushed, setPushed] = React.useState(!["dms", "activity", "later"].includes(defaultView) && (!!defaultChannel || !!defaultThread || defaultView === "search"))
  const [jump, setJump] = React.useState<Jump>(null)
  const [editing, setEditing] = React.useState<string | null>(null)
  const [line, setLine] = React.useState<Data["line"]>(null)
  const [open, setOpen] = React.useState<Open>(defaultOpen ? { name: defaultOpen } : null)
  const [asked, setAsked] = React.useState<{ do: "remove" | "forward" | "sheet"; message: ChatMessage } | null>(null)
  const place = trail.places[trail.at]
  const channel = rooms.items.find((item) => item.id === rooms.idNow(place.channel ?? "")) ?? rooms.items.find((item) => item.id === first?.id) ?? rooms.items[0]

  const now = useNow(nowProp, messages)
  const root = React.useRef<HTMLDivElement>(null)
  const files = React.useRef(new Map<string, File[]>())
  const addresses = React.useRef<string[]>([])
  const lastTyped = React.useRef(0)
  const lines = React.useRef(new Map<string, Promise<void>>())
  /* The conversations that are being made, and if that worked. */
  const making = React.useRef(new Map<string, Promise<boolean>>())
  React.useEffect(() => {
    const made = addresses.current
    return () => made.forEach((address) => URL.revokeObjectURL(address))
  }, [])

  const people = React.useMemo(
    () => everyone.map((person) => (person.id === me ? { ...person, ...(myStatus.presence && { presence: myStatus.presence }), ...(myStatus.status !== undefined && { status: myStatus.status ?? undefined }) } : person)),
    [everyone, me, myStatus]
  )

  const channelNow = rooms.idNow
  /* The messages with what is on its way, sorted into conversations. */
  const all = React.useMemo(() => {
    const there = new Set(list.items.flatMap((message) => (message.sentAs ? [message.id, message.sentAs] : [message.id])))
    const waiting = outbox.filter((item) => !there.has(item.info.id)).map(({ info, at, files }): ChatMessage => ({ ...info, channel: channelNow(info.channel), at, from: me, files, sentAs: info.id }))
    return [...list.items, ...waiting].sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- channelNow only gives other answers when the rooms change
  }, [list.items, outbox, me, rooms.items])
  const sorted = React.useMemo(() => sortMessages(all), [all])
  const waiting = React.useMemo(() => new Map(outbox.map((item) => [item.info.id, item])), [outbox])
  const readTo = React.useCallback((conversation: string) => (conversation in marks ? marks[conversation] : read[conversation]), [marks, read])
  const unread = React.useMemo(() => {
    const counts = new Map<string, Unread>()
    for (const room of rooms.items) {
      const mark = readTo(room.id)
      const fresh = after(sorted.inChannel.get(room.id) ?? NONE, mark).filter((message) => message.from !== me)
      const mentions = room.kind === "dm" ? fresh.length : fresh.filter((message) => isForMe(message, me)).length
      if (fresh.length) counts.set(room.id, { count: fresh.length, mentions: room.notify === "none" ? 0 : mentions })
    }
    return counts
  }, [rooms.items, sorted, readTo, me])
  const keptItems = keeps.items
  const data = React.useMemo<Data>(
    () => ({ all, ...sorted, unread, read: readTo, saved: new Map(keptItems.map((item) => [item.id, item])), waiting, drafts, scheduled: timers.items.map((item) => ({ ...item, channel: channelNow(item.channel) })), typing, calls, inCall, devices, paused, line }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- channelNow only gives other answers when the rooms change
    [all, sorted, unread, readTo, keptItems, waiting, drafts, timers.items, rooms.items, typing, calls, inCall, devices, paused, line]
  )

  const theme = THEMES.find((item) => item.id === settings.theme) ?? THEMES[0]
  const pop = cn(look, FRAME, theme.look, "text-ink")
  const { onSend, onEdit, onDelete, onReact, onPin, onSave, onDraft, onSchedule, onCreateChannel, onUpdateChannel, onLeaveChannel, onStatus, onPresence, onPause, onJoinCall, onCallDevice, onSignOut } = props
  const can = React.useMemo<Chat["can"]>(
    () => ({
      send: !!onSend,
      edit: !!onEdit,
      remove: !!onDelete,
      react: !!onReact,
      pin: !!onPin,
      save: !!onSave,
      draft: !!onDraft,
      schedule: !!onSchedule,
      create: !!onCreateChannel,
      update: !!onUpdateChannel,
      leave: !!onLeaveChannel,
      status: !!onStatus,
      presence: !!onPresence,
      pause: !!onPause,
      call: !!onJoinCall,
      device: !!onCallDevice,
      link: !!messageHref,
      signOut: !!onSignOut,
    }),
    [onSend, onEdit, onDelete, onReact, onPin, onSave, onDraft, onSchedule, onCreateChannel, onUpdateChannel, onLeaveChannel, onStatus, onPresence, onPause, onJoinCall, onCallDevice, messageHref, onSignOut]
  )
  const chat = useValue({ me, people, channels: rooms.items, now, timeZone, settings, recent, pop, can })

  /* ------------------------------------------------------ What they do */

  const stamp = () => nowProp ?? new Date().toISOString()
  const say = (title: string, why?: string, again?: () => void) =>
    toast.error(title, { description: why, ...(again && { action: { label: "Try again", onClick: again } }) })

  function visit(next: Place) {
    setTrail(({ places, at }) => (same(places[at], next) ? { places, at } : { places: [...places.slice(0, at + 1), next].slice(-30), at: Math.min(at + 1, 29) }))
    setEditing(null)
    setLine(null)
    setPushed(true)
  }
  function openChannel(id: string, message?: string) {
    const target = message ? sorted.byId.get(message) : undefined
    const inPane = target?.replyTo && !target.alsoInChannel
    /* DMs and Activity keep their own list beside the conversation. */
    visit({ view: place.view === "dms" || (place.view === "activity" && message) || (place.view === "later" && message) ? place.view : "home", channel: id })
    setPane((pane) => (inPane ? { type: "thread", id: target.replyTo! } : pane?.type === "thread" && sorted.byId.get(pane.id)?.channel !== id ? null : pane))
    if (message) setJump((jump) => ({ id: message, n: (jump?.n ?? 0) + 1 }))
  }
  async function deliver(typed: SendInfo, at: string, shown: ChatFile[]) {
    /* A conversation that was just made has to be saved first, and it can get another id from your server. */
    const made = await making.current.get(typed.channel)
    const info = { ...typed, channel: rooms.currentId(typed.channel) }
    const result = made === false ? { ok: false as const, message: "The conversation was not made." } : await attempt(() => onSend?.(info), "Check your connection.")
    if (!result.ok) return setOutbox((items) => items.map((item) => (item.info.id === info.id ? { ...item, failed: result.message } : item)))
    const answer = result.value as Partial<ChatMessage> | undefined
    const message: ChatMessage = { ...info, from: me, at, files: shown, sentAs: info.id, ...(answer?.id && answer) }
    void list.change({ ids: [message.id], apply: addItem(message, true) })
    setOutbox((items) => items.filter((item) => item.info.id !== info.id))
  }
  /* One after the other in each conversation, so they arrive in the order they were sent. */
  function queue(info: SendInfo, at: string, shown: ChatFile[]) {
    const line = rooms.keyOf(info.channel)
    const before = lines.current.get(line)
    lines.current.set(line, (before ?? Promise.resolve()).then(() => deliver(info, at, shown)))
  }
  function send(info: Omit<SendInfo, "id">) {
    const full = { ...info, id: newId("message") }
    const shown = info.files.map((file) => fileOf(file, addresses.current))
    const at = stamp()
    setOutbox((items) => [...items, { info: full, at, files: shown }])
    /* What they wrote themselves is read. */
    setMarks((marks) => ({ ...marks, [info.replyTo ?? info.channel]: full.id }))
    queue(full, at, shown)
  }
  async function patch(id: string, values: Partial<ChatMessage>, save: () => unknown, failed: string) {
    const answer = await list.change({ ids: [id], apply: patchItems([id], values), save })
    if (answer && !answer.replaced) say(failed, answer.error, () => void patch(id, values, save, failed))
  }
  function openPerson(id: string, draft?: ChatDraft) {
    const dm = rooms.items.find((room) => room.kind === "dm" && (id === me ? !room.people.length : room.people.length === 1 && room.people[0] === id))
    if (draft && dm) addDraft(dm.id, draft)
    if (dm) return openChannel(dm.id)
    if (!onCreateChannel) return
    const made = create({ kind: "dm", people: id === me ? [] : [id], createdAt: stamp() })
    if (draft) addDraft(made, draft)
  }
  /** What was kept under the first id of a conversation goes on under the one from the server. */
  function moveIn(from: string, to: string) {
    if (from === to) return
    const kept = files.current.get(from)
    if (kept) files.current.set(to, kept)
    files.current.delete(from)
    const moved = <T,>(all: Record<string, T>) => (from in all ? Object.fromEntries(Object.entries(all).map(([id, value]) => [id === from ? to : id, value])) : all)
    setDrafts(moved)
    setMarks(moved)
  }
  function create(values: Omit<ChatChannel, "id">) {
    const room: ChatChannel = { ...values, id: newId("channel") }
    const save = () => {
      const saving = rooms.change({ ids: [room.id], apply: addItem(room, true), save: () => onCreateChannel?.(room), creates: true }).then((answer) => {
        if (answer) say("The conversation was not made", answer.error, save)
        else moveIn(room.id, rooms.currentId(room.id))
        return !answer
      })
      making.current.set(room.id, saving)
    }
    save()
    setMarks((marks) => ({ ...marks, [room.id]: null }))
    visit({ view: "home", channel: room.id })
    setPane(null)
    return room.id
  }
  async function update(id: string, values: Partial<ChatChannel>, said?: string) {
    const answer = await rooms.change({ ids: [id], apply: patchItems([id], values), save: (now) => onUpdateChannel?.(now(id), values) })
    if (answer && !answer.replaced) say("That was not saved", answer.error, () => void update(id, values, said))
    else if (!answer && said) toast.success(said)
  }
  async function leave(id: string) {
    const before = rooms.current()
    const away = before.find((room) => room.id === id)
    setOpen(null)
    if (channel?.id === id) {
      const next = before.find((room) => room.id !== id)
      setTrail({ places: [{ view: "home", channel: next?.id }], at: 0 })
      setPane(null)
    }
    const answer = await rooms.change({ ids: [id], apply: dropItems([id]), save: (now) => onLeaveChannel?.(now(id)) })
    if (answer) say(`You are still in ${away?.name ?? "it"}`, answer.error, () => void leave(id))
  }
  async function keep(id: string, value: Omit<ChatSaved, "id"> | null) {
    const answer = await keeps.change({
      ids: [id],
      apply: (items) => (value ? [{ id, ...value }, ...items.filter((item) => item.id !== id)] : items.filter((item) => item.id !== id)),
      save: () => onSave?.(id, value),
    })
    if (answer && !answer.replaced) say(value ? "The message was not saved" : "It is still on your list", answer.error, () => void keep(id, value))
  }
  function keepDraft(conversation: string, draft: ChatDraft) {
    if (draft.files.length) files.current.set(conversation, draft.files)
    else files.current.delete(conversation)
    const text = draft.text || (draft.files.length ? " " : "")
    if ((drafts[conversation] ?? "") === text) return
    setDrafts((all) => {
      const next = { ...all }
      if (text) next[conversation] = text
      else delete next[conversation]
      return next
    })
    void attempt(() => onDraft?.(rooms.currentId(conversation), draft.text), "")
  }
  function addDraft(conversation: string, { text, files: more }: ChatDraft) {
    if (!text && !more.length) return
    const before = (drafts[conversation] ?? "").trimEnd()
    keepDraft(conversation, { text: before && text ? `${before}\n${text}` : before || text, files: [...(files.current.get(conversation) ?? NONE), ...more] })
  }
  async function schedule(to: string, text: string, at: string) {
    const item: ChatScheduled = { id: newId("later"), channel: to, text, at }
    const answer = await timers.change({ ids: [item.id], apply: addItem(item, true), save: async () => ((await making.current.get(to)) === false ? { error: "The conversation was not made." } : onSchedule?.({ channel: rooms.currentId(to), text, at })), creates: true })
    if (answer) {
      say("It will not be sent later", answer.error, () => void schedule(to, text, at))
      return
    }
    toast.success(`It will be sent ${chat.times.soon(at, now)}`, { action: { label: "See it", onClick: () => visit({ view: "drafts" }) } })
  }
  async function unschedule(id: string) {
    const answer = await timers.change({ ids: [id], apply: dropItems([id]), save: (now) => props.onUnschedule?.(now(id)) })
    if (answer) say("It is still on the list", answer.error, () => void unschedule(id))
    return !answer
  }
  /** Shows it, saves it and puts the old one back when that fails. */
  async function swap(apply: () => void, undo: () => void, save: () => unknown, failed: string) {
    apply()
    const answer = await attempt(save, "Try again.")
    if (answer.ok) return
    undo()
    say(failed, answer.message)
  }

  const act = useStable<Act>({
    go: (view, query) => {
      visit({ view, channel: channel?.id, query })
      setPane(null)
      if (view === "home" || view === "dms" || view === "activity" || view === "later") setPushed(false)
    },
    open: openChannel,
    openPerson,
    step: (by) => {
      setTrail(({ places, at }) => ({ places, at: Math.max(0, Math.min(places.length - 1, at + by)) }))
      setPane(null)
      setEditing(null)
    },
    thread: (id) => {
      setPane(id ? { type: "thread", id } : null)
      if (id) setPushed(true)
    },
    person: (id) => setPane(id ? { type: "person", id } : null),
    list: () => {
      setPushed(false)
      setPane(null)
    },
    dialog: (name, tab) => setOpen(name && { name, tab }),
    send,
    retry: (id) => {
      const item = outbox.find((item) => item.info.id === id)
      if (!item) return
      setOutbox((items) => items.map((item) => (item.info.id === id ? { ...item, failed: undefined } : item)))
      queue(item.info, item.at, item.files)
    },
    drop: (id) => setOutbox((items) => items.filter((item) => item.info.id !== id)),
    edit: setEditing,
    editLast: (id, thread) => {
      const from = thread ? sorted.inThread.get(thread) : sorted.inChannel.get(id)
      const mine = onEdit && from?.findLast((message) => message.from === me && !message.kind && !waiting.has(message.id))
      if (mine) setEditing(mine.id)
    },
    saveEdit: (id, text) => {
      setEditing(null)
      if (text !== sorted.byId.get(id)?.text) void patch(id, { text, edited: true }, () => onEdit?.(id, text), "Your change was not saved")
    },
    remove: (message) => setAsked({ do: "remove", message }),
    react: (message, emoji) => {
      const on = !message.reactions?.some((reaction) => reaction.emoji === emoji && reaction.by.includes(me))
      const change = async () => {
        const answer = await list.change({
          ids: [message.id],
          apply: (items) => items.map((item) => (item.id === message.id ? { ...item, reactions: toggled(item.reactions, emoji, me, on) } : item)),
          save: () => onReact?.(message.id, emoji, on),
        })
        if (answer && !answer.replaced) say("Your reaction was not saved", answer.error, () => void change())
      }
      void change()
      if (on) act.used(emoji)
    },
    pin: (message) => {
      const on = !message.pinnedBy
      void patch(message.id, { pinnedBy: on ? me : undefined }, () => onPin?.(message.id, on), on ? "It was not pinned" : "It is still pinned")
    },
    save: (message, remindAt, done) => {
      if (remindAt === null) return void keep(message.id, null)
      void keep(message.id, { ...(remindAt && { remindAt }), ...(done && { done }) })
      if (remindAt) toast.success(`You will be reminded ${chat.times.soon(remindAt, now)}`)
    },
    read: (conversation, message) => {
      if (readTo(conversation) === message) return
      setMarks((marks) => ({ ...marks, [conversation]: message }))
      /* One that is still on its way has no id your server knows. */
      if (!message || !waiting.has(message)) void attempt(() => props.onRead?.(conversation, message), "")
    },
    unread: (message) => {
      const inThread = message.replyTo && !message.alsoInChannel
      const conversation = inThread ? message.replyTo! : message.channel
      const around = (inThread ? sorted.inThread : sorted.inChannel).get(conversation) ?? NONE
      const before = around[around.findIndex((item) => item.id === message.id) - 1]?.id ?? null
      setMarks((marks) => ({ ...marks, [conversation]: before }))
      setLine({ conversation, message: message.id })
      void attempt(() => props.onRead?.(conversation, before), "")
    },
    forward: (message) => setAsked({ do: "forward", message }),
    sheet: (message) => setAsked({ do: "sheet", message }),
    copy: (text, said) => void navigator.clipboard?.writeText(text).then(() => toast.success(said), () => toast.error("Your browser did not let us copy")),
    copyLink: (message) => {
      if (messageHref) act.copy(new URL(messageHref(message), window.location.href).href, "Link copied")
    },
    draft: keepDraft,
    addDraft,
    draftFiles: (conversation) => files.current.get(conversation) ?? NONE,
    typing: (conversation) => {
      const at = Date.now()
      if (at - lastTyped.current < 3000) return
      lastTyped.current = at
      props.onTyping?.(conversation)
    },
    schedule: (to, text, at) => void schedule(to, text, at),
    unschedule: (id) => void unschedule(id),
    sendNow: (id) => {
      const item = timers.items.find((item) => item.id === id)
      if (!item) return
      /* Only once it is off the list, or it would go out a second time. */
      void unschedule(id).then((ok) => {
        if (!ok) return
        send({ channel: item.channel, text: item.text, files: [] })
        openChannel(item.channel)
      })
    },
    create: (values) => void create(values),
    update: (id, values, said) => void update(id, values, said),
    leave: (id) => void leave(id),
    call: (id) => {
      if (inCall === id) return
      const before = inCall
      const show = (call: string | null, on: typeof DEVICES) => {
        setInCall(call)
        setDevices(on)
      }
      void swap(() => show(id, DEVICES), () => show(before, devices), () => onJoinCall?.(id), "The call did not start")
    },
    hang: () => {
      const before = inCall
      if (before) void swap(() => setInCall(null), () => setInCall(before), () => props.onLeaveCall?.(before), "You are still in the call")
    },
    device: (device, on) => {
      setDevices((all) => ({ ...all, [device]: on }))
      onCallDevice?.(device, on)
    },
    status: (status) => {
      const before = myStatus
      void swap(() => setMyStatus({ ...before, status }), () => setMyStatus(before), () => onStatus?.(status), "Your status was not saved")
    },
    presence: (presence) => {
      const before = myStatus
      void swap(() => setMyStatus({ ...before, presence }), () => setMyStatus(before), () => onPresence?.(presence), "That was not saved")
    },
    pause: (until) => {
      const before = paused
      void swap(() => setPaused(until), () => setPaused(before), () => onPause?.(until), "That was not saved")
    },
    settings: (values) => {
      const before = settings
      const next = { ...before, ...values }
      void swap(() => setSettings(next), () => setSettings(before), () => props.onSettings?.(next), "Your settings were not saved")
    },
    used: (emoji) => setRecent((all) => [emoji, ...all.filter((item) => item !== emoji)].slice(0, 18)),
    follow: (event, href) => followLink(event, href, href.startsWith("/") ? onNavigate : undefined),
    signOut: () => onSignOut?.(),
  })

  /* -------------------------------------------------------------- Keys */

  function onKeys(event: KeyboardEvent) {
    const at = document.activeElement
    if (event.defaultPrevented || !root.current || (at !== document.body && !root.current.contains(at))) return
    const command = event.metaKey || event.ctrlKey
    const typing = at instanceof HTMLElement && (at.isContentEditable || at.matches("input,textarea,select"))
    const key = event.key.toLowerCase()
    const did = () => event.preventDefault()
    if (command && !event.altKey) {
      if (key === "k" && !event.shiftKey) return did(), act.dialog("search")
      if (key === "/" && !event.shiftKey) return did(), act.dialog("shortcuts")
      if (key === "." && !event.shiftKey) return did(), setPane(null)
      if (key === "y" && event.shiftKey && can.status) return did(), act.dialog("status")
      if (key === "h" && event.shiftKey && can.call && channel) return did(), inCall ? act.hang() : act.call(channel.id)
      return
    }
    if (event.altKey && !command && (key === "arrowup" || key === "arrowdown")) {
      const rows = sectionsOf(rooms.items, chat.people, me).flatMap((section) => section.rooms)
      const from = rows.findIndex((room) => room.id === channel?.id)
      const by = key === "arrowup" ? -1 : 1
      for (let n = from + by; n >= 0 && n < rows.length; n += by) {
        if (event.shiftKey && !unread.has(rows[n].id)) continue
        return did(), openChannel(rows[n].id)
      }
      return did()
    }
    if (event.key === "F6") {
      const areas = [...root.current.querySelectorAll<HTMLElement>("[data-area]")].filter((area) => area.offsetParent)
      const from = areas.findLastIndex((area) => area.contains(at))
      const next = areas[(from + (event.shiftKey ? -1 : 1) + areas.length) % areas.length]
      did()
      const start = ["[data-area-start]", "[aria-current]", "[data-side]"].map((part) => next?.querySelector<HTMLElement>(part)).find((part) => part?.offsetParent)
      start?.focus()
      return
    }
    if (event.key === "Escape" && !typing && event.shiftKey) {
      did()
      for (const room of rooms.items) if (unread.has(room.id)) act.read(room.id, sorted.inChannel.get(room.id)?.at(-1)?.id ?? null)
    }
  }
  const keys = useStable({ onKeys })
  React.useEffect(() => {
    window.addEventListener("keydown", keys.onKeys)
    return () => window.removeEventListener("keydown", keys.onKeys)
  }, [keys])

  /* ------------------------------------------------------------ Layout */

  const wide = place.view === "files" || place.view === "search"
  const threads = pane?.type === "thread" ? sorted.byId.get(pane.id) : undefined
  const blank = loading || !!error
  const editor = { editing, jump }

  return (
    <ActContext value={act}>
      <ChatContext value={chat}>
        <DataContext value={data}>
          <TooltipProvider delayDuration={400}>
            <div
              ref={root}
              data-density="compact"
              className={cn(
                pop,
                "relative isolate flex h-svh flex-col overflow-hidden bg-[linear-gradient(170deg,var(--frame-1),var(--frame-2)_60%)] text-[15px] leading-[22px] antialiased select-none",
                className
              )}
            >
              <TopBar trail={trail} place={place} appName={appName} />
              <div className="flex min-h-0 flex-1">
                <Rail view={place.view} workspace={workspace} logo={logo} />
                <div className="flex min-w-0 flex-1 overflow-hidden md:me-1 md:mb-1 md:rounded-[6px]">
                  {!wide && (
                    <div data-area className={cn("flex shrink-0 max-md:w-full", pushed && "max-md:hidden")}>
                      {place.view === "dms" ? (
                        <DirectMessages channel={channel?.id} blank={blank} />
                      ) : place.view === "activity" ? (
                        <Activity channel={channel?.id} blank={blank} />
                      ) : place.view === "later" ? (
                        <Later blank={blank} />
                      ) : (
                        <Sidebar workspace={workspace} place={place} channel={channel} loading={loading} />
                      )}
                    </div>
                  )}
                  <main data-area className={cn("relative flex min-w-0 flex-1 bg-page text-ink max-md:rounded-t-[14px]", !pushed && !wide && "max-md:hidden")}>
                    {(blank || (!channel && !wide && !["threads", "drafts", "new"].includes(place.view))) && <h1 className="sr-only">{appName}</h1>}
                    {error ? (
                      <Notice icon={<TriangleAlertIcon play="none" />} title="The messages did not load" text={error}>
                        {onRetry && (
                          <Button className={green} onClick={onRetry}>
                            Try again
                          </Button>
                        )}
                      </Notice>
                    ) : loading ? (
                      <Loading />
                    ) : place.view === "threads" ? (
                      <Threads {...editor} />
                    ) : place.view === "drafts" ? (
                      <Drafts />
                    ) : place.view === "files" ? (
                      <Files />
                    ) : place.view === "search" ? (
                      <Results key={place.query} query={place.query ?? ""} />
                    ) : place.view === "new" ? (
                      <NewMessage />
                    ) : channel ? (
                      <Conversation key={rooms.keyOf(channel.id)} channel={channel} narrowed={!!pane} came={trail.places.length > 1} {...editor} />
                    ) : (
                      <Notice icon={<HashIcon play="none" />} title="Nothing here yet" text={`A channel is a place for one thing: a project, a team or a topic.${can.create ? " Make the first one and ask people in." : ""}`}>
                        {can.create && (
                          <Button className={green} onClick={() => act.dialog("create")}>
                            Create a channel
                          </Button>
                        )}
                      </Notice>
                    )}
                    {/* These two have no list for it to stand under. */}
                    {wide && (
                      <div className="absolute start-1 bottom-1 w-[260px]">
                        <CallCard />
                      </div>
                    )}
                    {!blank && threads && <Thread key={threads.sentAs ?? threads.id} parent={threads} {...editor} />}
                    {!blank && pane?.type === "person" && chat.people.has(pane.id) && <Profile person={chat.people.get(pane.id)!} />}
                  </main>
                </div>
              </div>
              <PhoneBar view={place.view} hidden={pushed} />
            </div>

            <SearchWindow open={open?.name === "search"} query={place.view === "search" ? (place.query ?? "") : ""} />
            <CreateWindow open={open?.name === "create"} />
            <SettingsWindow open={open?.name === "settings"} tab={open?.tab} />
            <ShortcutsWindow open={open?.name === "shortcuts"} />
            <StatusWindow open={open?.name === "status"} />
            {channel && <DetailsWindow key={channel.id} open={open?.name === "details"} tab={open?.tab} channel={channel} />}
            <ForwardWindow message={asked?.do === "forward" ? asked.message : null} onClose={() => setAsked(null)} />
            <MessageSheet message={asked?.do === "sheet" ? (sorted.byId.get(asked.message.id) ?? null) : null} onClose={() => setAsked((now) => (now?.do === "sheet" ? null : now))} />
            <RemoveWindow
              message={asked?.do === "remove" ? asked.message : null}
              onClose={() => setAsked(null)}
              onRemove={(message) => {
                setAsked(null)
                if (pane?.id === message.id) setPane(null)
                const drop = async () => {
                  const answer = await list.change({ ids: [message.id], apply: dropItems([message.id]), save: () => onDelete?.(message.id) })
                  if (answer) say("The message is still there", answer.error, () => void drop())
                }
                void drop()
              }}
            />
          </TooltipProvider>
        </DataContext>
      </ChatContext>
    </ActContext>
  )
}

/* ----------------------------------------------- The text of a message */

type Inline =
  | { t: "text" | "code"; s: string }
  | { t: "b" | "i" | "u" | "s"; c: Inline[] }
  | { t: "link"; href: string; c: Inline[] }
  | { t: "person" | "channel" | "all"; id: string }
type Block =
  | { t: "line"; c: Inline[] }
  | { t: "quote"; c: Inline[][] }
  | { t: "pre"; s: string }
  | { t: "ul" | "ol"; c: { c: Inline[]; deep: number }[] }

const MARKS = { "**": "b", __: "u", "~~": "s", _: "i" } as const
const TOKEN = /\\([\\*_~`[<>.-])|`([^`\n]+)`|<([@#!])([\w:.-]+)>|\[((?:\\.|[^\]\\])+)\]\(([^\s)]+)\)|(https?:\/\/[^\s<>]*[^\s<>.,;:!?'")\]*_~])|(\*\*|__|~~|_)/g
/** Only these are followed. Anything else in a message stays text. */
const safe = (href: string) => /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href)

function inlineOf(text: string): Inline[] {
  const out: Inline[] = []
  let plain = ""
  const push = (item: Inline) => {
    if (plain) out.push({ t: "text", s: plain })
    plain = ""
    out.push(item)
  }
  const token = new RegExp(TOKEN)
  let at = 0
  for (let found = token.exec(text); found; found = token.exec(text)) {
    plain += text.slice(at, found.index)
    at = found.index + found[0].length
    const [whole, escaped, code, sign, id, words, href, address, mark] = found
    if (escaped) plain += escaped
    else if (code) push({ t: "code", s: code })
    else if (sign) push({ t: sign === "@" ? "person" : sign === "#" ? "channel" : "all", id })
    else if (words) {
      if (safe(href)) push({ t: "link", href, c: inlineOf(words) })
      else plain += whole
    } else if (address) push({ t: "link", href: address, c: [{ t: "text", s: address }] })
    else {
      const end = closes(text, at, mark, text[found.index - 1])
      if (end < 0) plain += whole
      else {
        push({ t: MARKS[mark as keyof typeof MARKS], c: inlineOf(text.slice(at, end)) })
        at = end + mark.length
      }
    }
    token.lastIndex = at
  }
  plain += text.slice(at)
  if (plain) out.push({ t: "text", s: plain })
  return out
}

/** Where a mark that opens at `from` ends, or -1. A lone _ inside a word is not a mark. */
function closes(text: string, from: number, mark: string, before = " ") {
  if (!text[from] || /\s/.test(text[from]) || (mark === "_" && /\w/.test(before))) return -1
  for (let n = from; n < text.length; n += 1) {
    if (text[n] === "\\") n += 1
    else if (text[n] === "`") {
      const end = text.indexOf("`", n + 1)
      if (end > 0) n = end
    } else if (n > from && text.startsWith(mark, n) && !/\s/.test(text[n - 1])) {
      if (mark !== "_") return n
      if (text[n + 1] === "_") n += 1
      else if (!/\w/.test(text[n + 1] ?? " ")) return n
    }
  }
  return -1
}

function parse(text: string): Block[] {
  const blocks: Block[] = []
  const lines = text.replace(/\r/g, "").split("\n")
  for (let n = 0; n < lines.length; n += 1) {
    const line = lines[n]
    const last = blocks.at(-1)
    const end = line === "```" ? lines.indexOf("```", n + 1) : -1
    const item = /^( *)(-|\d+\.) (.*)$/.exec(line)
    if (end > 0) {
      blocks.push({ t: "pre", s: lines.slice(n + 1, end).join("\n") })
      n = end
    } else if (/^>( |$)/.test(line)) {
      const quoted = inlineOf(line.slice(2))
      if (last?.t === "quote") last.c.push(quoted)
      else blocks.push({ t: "quote", c: [quoted] })
    } else if (item) {
      const t = item[2] === "-" ? "ul" : "ol"
      const row = { c: inlineOf(item[3]), deep: Math.min(4, item[1].length >> 1) }
      if (last?.t === t) last.c.push(row)
      else blocks.push({ t, c: [row] })
    } else blocks.push({ t: "line", c: inlineOf(line) })
  }
  return blocks
}

type Names = Pick<Chat, "people" | "channels" | "me">
const personName = (names: Names, id: string) => names.people.get(id)?.name ?? "someone"
function channelName({ people, me }: Names, channel: ChatChannel) {
  if (channel.name) return channel.name
  return channel.people.map((id) => people.get(id)?.name ?? "someone").join(", ") || (people.get(me)?.name ?? "You")
}
const chipName = (names: Names, item: Extract<Inline, { id: string }>) => {
  if (item.t === "all") return `@${item.id}`
  if (item.t === "person") return `@${personName(names, item.id)}`
  const channel = names.channels.get(item.id)
  return channel ? `#${channelName(names, channel)}` : "#a private channel"
}

/** A message as one line, for a list, a search and what is read out. */
function plainOf(text: string, names: Names): string {
  const flat = (items: Inline[]): string => items.map((item) => ("s" in item ? item.s : "c" in item ? flat(item.c) : chipName(names, item))).join("")
  return parse(text)
    .map((block) => (block.t === "pre" ? block.s : block.t === "line" ? flat(block.c) : block.t === "quote" ? block.c.map(flat).join(" ") : block.c.map((row) => flat(row.c)).join(", ")))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
}
const previewOf = (message: ChatMessage, names: Names) =>
  plainOf(message.text, names) || (message.files?.length ? (message.files.length === 1 ? message.files[0].name : `${message.files.length} files`) : message.kind === "call" ? "A call" : "")

const isForMe = (message: ChatMessage, me: string) => message.text.includes(`<@${me}>`) || /<!(here|channel)>/.test(message.text)

const EMOJI_MARK = /((?:\p{Extended_Pictographic}|[0-9#*]\u20e3|[0-9#*]\ufe0f\u20e3)(?:[\ufe0f\u{1f3fb}-\u{1f3ff}])*(?:\u200d\p{Extended_Pictographic}\ufe0f?)*|\p{Regional_Indicator}{2})/gu
const ONLY_EMOJI = /^(?:(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[\ufe0f\u200d\u{1f3fb}-\u{1f3ff}])\s?){1,16}$/u

/** Draws a message. It never makes HTML out of the text. */
const MessageText = React.memo(function MessageText({ text, find, edited }: { text: string; /** Words to mark. */ find?: string; edited?: boolean }) {
  const chat = useChat()
  const act = useAct()
  const blocks = React.useMemo(() => parse(text), [text])
  const big = ONLY_EMOJI.test(text) && !find
  const words = (find ?? "").split(/\s+/).filter((word) => word.length > 1)

  function letters(s: string) {
    return s.split(EMOJI_MARK).map((part, n) => {
      if (n % 2)
        return (
          <span key={n} className={cn("align-[-0.12em] leading-none", big ? "text-[30px]" : "text-[20px]")}>
            {part}
          </span>
        )
      if (!words.length) return part
      return part.split(new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi")).map((bit, m) =>
        m % 2 ? (
          <mark key={m} className="rounded-[2px] bg-(--chip-me) text-inherit">
            {bit}
          </mark>
        ) : (
          bit
        )
      )
    })
  }
  function draw(items: Inline[]): React.ReactNode {
    return items.map((item, n) => {
      if ("s" in item)
        return item.t === "text" ? (
          <React.Fragment key={n}>{letters(item.s)}</React.Fragment>
        ) : (
          <code key={n} className="rounded-[3px] border border-line bg-canvas px-[3px] py-px font-mono text-[12px] text-(--code-ink)">
            {item.s}
          </code>
        )
      if ("href" in item)
        return (
          <a key={n} href={item.href} {...(/^https?:/i.test(item.href) && { target: "_blank", rel: "noreferrer" })} onClick={(event) => act.follow(event, item.href)} className={cn(linkText, "break-words")}>
            {draw(item.c)}
          </a>
        )
      if ("c" in item) return item.t === "b" ? <b key={n} className="font-black">{draw(item.c)}</b> : <item.t key={n}>{draw(item.c)}</item.t>
      const mine = item.t === "all" || item.id === chat.me
      const known = item.t === "person" ? chat.people.has(item.id) : item.t === "channel" && chat.channels.has(item.id)
      const look = cn("rounded-[3px] px-[2px] pb-px", mine ? "bg-(--chip-me)" : "bg-(--chip)", known ? "text-(--link)" : "text-ink")
      return known ? (
        <button key={n} type="button" onClick={() => (item.t === "person" ? act.person(item.id) : act.open(item.id))} className={cn(look, "cursor-pointer text-start hover:brightness-95 focus-ring dark:hover:brightness-125")}>
          {chipName(chat, item)}
        </button>
      ) : (
        <span key={n} className={look}>
          {chipName(chat, item)}
        </span>
      )
    })
  }

  const after = edited && <span className="text-[13px] text-ink-2"> (edited)</span>
  return (
    <div className="min-w-0 [overflow-wrap:anywhere] select-text">
      {blocks.map((block, n) => {
        const end = n === blocks.length - 1 && after
        if (block.t === "line")
          return (
            <p key={n} className={block.c.length ? undefined : "h-2"}>
              {draw(block.c)}
              {end}
            </p>
          )
        if (block.t === "quote")
          return (
            <blockquote key={n} className="my-1 border-s-4 border-line ps-3">
              {block.c.map((line, m) => (
                <p key={m} className="min-h-[22px]">
                  {draw(line)}
                </p>
              ))}
              {end}
            </blockquote>
          )
        if (block.t === "pre")
          return (
            <React.Fragment key={n}>
              <pre tabIndex={0} aria-label="Code" className="my-1 max-w-full overflow-x-auto rounded-[4px] border border-line bg-canvas p-2 font-mono text-[12px] leading-[18px] text-ink focus-ring-inset">{block.s}</pre>
              {end}
            </React.Fragment>
          )
        const List = block.t
        return (
          <React.Fragment key={n}>
            <List className="ps-7">
              {block.c.map((row, m) => {
                const same = block.c.slice(0, m).filter((other, k) => other.deep === row.deep && !block.c.slice(k + 1, m).some((between) => between.deep < row.deep)).length
                return (
                  <li key={m} className="relative" style={{ marginInlineStart: row.deep * 28 }}>
                    <span aria-hidden className={cn("absolute top-0 -start-[17px] w-4 text-center tabular-nums", block.t === "ol" && "-start-[26px] w-6 text-end")}>
                      {block.t === "ol" ? `${same + 1}.` : row.deep % 2 ? "◦" : "•"}
                    </span>
                    {draw(row.c)}
                  </li>
                )
              })}
            </List>
            {end}
          </React.Fragment>
        )
      })}
    </div>
  )
})

/* ------------------------------------ The same text inside the composer */

const TAGS = { b: "b", i: "i", u: "u", s: "strike" } as const

/** Fills the composer with a message or a draft. It makes elements, never HTML from a string. */
function fill(root: HTMLElement, text: string, names: Names) {
  const nodes = (items: Inline[]): Node[] =>
    items.map((item) => {
      if ("s" in item) {
        if (item.t === "text") return document.createTextNode(item.s)
        const el = document.createElement("font")
        el.setAttribute("face", "code")
        el.textContent = item.s
        return el
      }
      if ("id" in item) return chip(item, chipName(names, item))
      const el = document.createElement(item.t === "link" ? "a" : TAGS[item.t])
      if (item.t === "link") el.setAttribute("href", item.href)
      el.append(...nodes(item.c))
      return el
    })
  const block = (tag: string, items: Inline[]) => {
    const el = document.createElement(tag)
    el.append(...(items.length ? nodes(items) : [document.createElement("br")]))
    return el
  }
  root.replaceChildren()
  if (!text.trim()) return
  for (const item of parse(text)) {
    if (item.t === "line") root.append(block("div", item.c))
    else if (item.t === "quote") root.append(...item.c.map((line) => block("blockquote", line)))
    else if (item.t === "pre") {
      const el = document.createElement("pre")
      el.textContent = item.s
      root.append(el)
    } else {
      const lists = [document.createElement(item.t)]
      root.append(lists[0])
      for (const row of item.c) {
        while (lists.length > row.deep + 1) lists.pop()
        while (lists.length < row.deep + 1) {
          const inner = document.createElement(item.t)
          lists.at(-1)!.append(inner)
          lists.push(inner)
        }
        lists.at(-1)!.append(block("li", row.c))
      }
    }
  }
}

function chip(item: { t: string; id: string }, words: string) {
  const el = document.createElement("a")
  el.setAttribute("href", `#${item.t}:${item.id}`)
  el.contentEditable = "false"
  el.textContent = words
  return el
}

/** Reads the composer back into the text a message is saved as. */
function readText(root: HTMLElement): string {
  const escape = (text: string) =>
    text
      .replace(/\u00a0/g, " ")
      .replace(/\u200b/g, "")
      .replace(/\\(?=[\\*_~`[<>.-])/g, "\\\\")
      .replace(/`|\*(?=\*)|~(?=~)|_(?=_)|(?<!\w)_(?=\S)|\[(?=[^\]]*\]\()|<(?=[@#!][\w:.-]+>)/g, "\\$&")
  /* A mark goes around words, not around the spaces beside them, and never over the end of a line. */
  const wrap = (mark: string, inner: string) => inner.replace(/^(\s*)(.*?)(\s*)$/gm, (all, before, words, after) => (words ? before + mark + words + mark + after : all))
  function inline(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return escape(node.textContent ?? "")
    if (!(node instanceof HTMLElement)) return ""
    const inner = () => [...node.childNodes].map(inline).join("")
    const name = node.tagName
    if (name === "BR") return "\n"
    if (name === "A") {
      const href = node.getAttribute("href") ?? ""
      const [, kind, id] = /^#(person|channel|all):(.+)$/.exec(href) ?? []
      if (kind) return `<${kind === "person" ? "@" : kind === "channel" ? "#" : "!"}${id}>`
      return node.textContent === href ? href : `[${inner().replace(/[[\]]/g, "\\$&").replace(/\\\\(?=[[\]])/g, "\\")}](${href.replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/\s/g, "%20")})`
    }
    if (name === "B" || name === "STRONG") return wrap("**", inner())
    if (name === "I" || name === "EM") return wrap("_", inner())
    if (name === "U") return wrap("__", inner())
    if (name === "S" || name === "STRIKE" || name === "DEL") return wrap("~~", inner())
    if (name === "FONT" && node.getAttribute("face") === "code") return (node.textContent ?? "").trim() ? `\`${(node.textContent ?? "").replace(/`/g, "'").replace(/\u00a0/g, " ")}\`` : inner()
    return inner()
  }
  const isBlock = (node: Node): node is HTMLElement => node instanceof HTMLElement && /^(DIV|P|UL|OL|LI|PRE|BLOCKQUOTE)$/.test(node.tagName)
  function lines(parent: Node, deep = 0): string[] {
    const out: string[] = []
    let run = ""
    let any = false
    /* A line that only looks like a list or a quote stays what was typed. */
    const typed = parent === root || parent.nodeName === "DIV"
    const guard = (line: string) => (typed ? line.replace(/^( *)([->])(?=\s|$)/, "$1\\$2").replace(/^( *\d+)\.(?=\s)/, "$1\\.") : line)
    const flush = () => {
      if (any) out.push(...run.replace(/\n$/, "").split("\n").map(guard))
      run = ""
      any = false
    }
    for (const node of parent.childNodes) {
      if (!isBlock(node)) {
        run += inline(node)
        any = true
        continue
      }
      flush()
      const name = node.tagName
      if (name === "PRE") {
        const code = [...node.childNodes].map((part) => (part.nodeName === "BR" ? "\n" : (part.textContent ?? ""))).join("").replace(/\u00a0/g, " ").replace(/\n$/, "")
        /* A new line in a block makes a second one under it. They are one. */
        if (out.at(-1) === "```" && node.previousElementSibling?.tagName === "PRE") out.splice(-1, 1, ...code.split("\n"), "```")
        else out.push("```", ...code.split("\n"), "```")
      } else if (name === "BLOCKQUOTE") out.push(...lines(node, deep).map((line) => `> ${line}`))
      else if (name === "UL" || name === "OL") {
        let n = 0
        for (const row of node.children) {
          if (row.tagName !== "LI") {
            out.push(...lines({ childNodes: [row] } as unknown as Node, deep + 1))
            continue
          }
          n += 1
          const [first = "", ...rest] = lines(row, deep + 1)
          out.push(`${"  ".repeat(deep)}${name === "UL" ? "-" : `${n}.`} ${first}`, ...rest)
        }
      } else {
        const inner = lines(node, deep)
        out.push(...(inner.length ? inner : [""]))
      }
    }
    flush()
    return out
  }
  return lines(root)
    .join("\n")
    .replace(/(\n *(-|\d+\.|>) *)+$/, "")
    .replace(/^\s*\n+|\s+$/g, "")
}

/* ------------------------------------------------------------- Composer */

type Suggest = { sign: "@" | "#" | ":"; words: string; from: number; at: number }
type Choice = { id: string; insert: () => void; view: React.ReactNode }

/** Runs one of the browser's own editing commands, so undo works as in any other field. */
const run = (command: string, value?: string) => document.execCommand(command, false, value)
const isOn = (command: string) => document.queryCommandState(command)
const holder = (tags: string) => {
  const node = document.getSelection()?.anchorNode
  return (node instanceof Element ? node : node?.parentElement)?.closest(`[data-editor] :is(${tags})`) ?? null
}

/** For the page around a composer: hand it files, and read what is in it. */
type ComposerHandle = { add: (files: File[]) => void; draft: () => ChatDraft }

/*
 * One composer for a conversation, a thread and a message that is changed.
 * The browser keeps the text while they type and React stays out of it, so
 * the caret never jumps. It is read back as plain text with marks.
 */
function Composer({
  conversation,
  label,
  placeholder,
  start,
  mode = "main",
  channel,
  autoFocus = false,
  onSend,
  ref,
  onCancel,
  onUp,
}: {
  /** What the draft is kept under. */
  conversation: string
  label: string
  placeholder: string
  /** The text it starts with. */
  start: string
  mode?: "main" | "thread" | "edit" | "new"
  channel?: ChatChannel
  autoFocus?: boolean
  onSend?: (draft: ChatDraft, alsoInChannel: boolean) => void
  ref?: React.Ref<ComposerHandle>
  onCancel?: () => void
  /** Up in an empty composer. */
  onUp?: () => void
}) {
  const chat = useChat()
  const act = useAct()
  const id = React.useId()
  const editor = React.useRef<HTMLDivElement>(null)
  const frame = React.useRef<HTMLDivElement>(null)
  const picker = React.useRef<HTMLInputElement>(null)
  const range = React.useRef<Range | null>(null)
  const words = React.useRef(start)
  const kept = mode === "main" || mode === "thread"
  const [files, setFiles] = React.useState<File[]>(() => (kept ? act.draftFiles(conversation) : NONE))
  const [empty, setEmpty] = React.useState(!start.trim())
  const [marks, setMarks] = React.useState("")
  /* Null is not picked yet: on a wide window the buttons show, on a phone they wait for Aa. */
  const [bar, setBar] = React.useState<boolean | null>(null)
  const [also, setAlso] = React.useState(false)
  const [suggest, setSuggest] = React.useState<Suggest | null>(null)
  const [room, setRoom] = React.useState(320)
  const [link, setLink] = React.useState<{ text: string; href: string } | null>(null)
  const latest = React.useRef(files)
  const ready = !empty || files.length > 0
  useReturn(mode === "edit")

  const names = React.useRef(chat)
  React.useLayoutEffect(() => {
    names.current = chat
    latest.current = files
  })
  React.useLayoutEffect(() => {
    const root = editor.current!
    run("defaultParagraphSeparator", "div")
    fill(root, words.current, names.current)
    /* On a phone the keyboard would cover what they came to read. */
    if (autoFocus && (!kept || matchMedia("(hover: hover)").matches)) toEnd(root)
    /* What is not sent yet is kept when they leave. */
    return () => {
      if (kept) act.draft(conversation, { text: words.current, files: latest.current })
    }
  }, [act, autoFocus, conversation, kept])

  const saving = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(saving.current), [])
  function changed() {
    const text = readText(editor.current!)
    words.current = text
    setEmpty(!text && !editor.current!.querySelector("li,blockquote,pre"))
    if (!kept) return
    if (text) act.typing(conversation)
    clearTimeout(saving.current)
    saving.current = setTimeout(() => act.draft(conversation, { text: words.current, files: latest.current }), 500)
  }

  /* What the buttons over the text show as on, and where the caret was. */
  React.useEffect(() => {
    const look = () => {
      const picked = document.getSelection()
      if (!picked?.rangeCount || !editor.current?.contains(picked.anchorNode)) return
      range.current = picked.getRangeAt(0).cloneRange()
      const on = [
        isOn("bold") && "b",
        isOn("italic") && "i",
        isOn("underline") && "u",
        isOn("strikeThrough") && "s",
        holder("ul,ol")?.tagName.toLowerCase(),
        holder("blockquote") && "quote",
        holder("pre") && "pre",
        holder("font[face=code]") && "code",
        holder("a") && "link",
      ]
      setMarks(on.filter(Boolean).join(" "))
    }
    document.addEventListener("selectionchange", look)
    return () => document.removeEventListener("selectionchange", look)
  }, [])

  /** Back to where the caret was, for a button that took the focus. */
  function back() {
    const root = editor.current!
    const picked = document.getSelection()!
    if (root.contains(picked.anchorNode) && document.activeElement === root) return
    root.focus()
    if (range.current && root.contains(range.current.startContainer)) {
      picked.removeAllRanges()
      picked.addRange(range.current)
    } else toEnd(root)
  }
  function format(kind: string) {
    back()
    const on = marks.split(" ").includes(kind)
    if (kind === "b") run("bold")
    else if (kind === "i") run("italic")
    else if (kind === "u") run("underline")
    else if (kind === "s") run("strikeThrough")
    else if (kind === "ul") run("insertUnorderedList")
    else if (kind === "ol") run("insertOrderedList")
    else if (kind === "quote") run("formatBlock", on ? "div" : "blockquote")
    else if (kind === "pre") run("formatBlock", on ? "div" : "pre")
    else if (kind === "code") run("fontName", on ? "text" : "code")
    else if (kind === "link") {
      const at = holder("a")
      const picked = document.getSelection()!
      if (at) picked.selectAllChildren(at)
      range.current = picked.getRangeAt(0).cloneRange()
      setLink({ text: picked.toString(), href: at?.getAttribute("href") ?? "" })
      return
    }
    changed()
  }

  /** Selects the last `count` letters before the caret. */
  function take(count: number) {
    const picked = document.getSelection()!
    const { anchorNode, anchorOffset } = picked
    if (anchorNode) picked.setBaseAndExtent(anchorNode, anchorOffset - count, anchorNode, anchorOffset)
  }
  function insertChip(item: { t: "person" | "channel" | "all"; id: string }) {
    if (suggest) take(suggest.words.length + 1)
    const name = chipName(chat, item)
    run("insertText", `${name} `)
    const picked = document.getSelection()!
    const at = picked.anchorOffset
    const node = picked.anchorNode!
    picked.setBaseAndExtent(node, at - name.length - 1, node, at - 1)
    run("createLink", `#${item.t}:${item.id}`)
    const link = holder("a") as HTMLElement | null
    if (link) {
      link.contentEditable = "false"
      const next = link.nextSibling ?? link.parentNode!.appendChild(document.createTextNode("\u00a0"))
      picked.collapse(next, 1)
    }
    setSuggest(null)
    changed()
  }
  function insertEmoji(emoji: string) {
    if (suggest) take(suggest.words.length + 1)
    else back()
    run("insertText", suggest ? `${emoji} ` : emoji)
    act.used(emoji)
    setSuggest(null)
    changed()
  }

  /* What they type as a mark turns into the look at once: *bold*, _italic_, ~struck~, `code`, "- ", "1. ", "> " and ```. */
  function typed() {
    const picked = document.getSelection()
    const node = picked?.anchorNode
    if (!picked?.isCollapsed || !node || node.nodeType !== Node.TEXT_NODE || !editor.current!.contains(node)) return setSuggest(null)
    const before = node.textContent!.slice(0, picked.anchorOffset).replace(/\u00a0/g, " ")
    if (holder("pre,font[face=code]")) return setSuggest(null)
    const alone = !node.previousSibling && !holder("li,blockquote")
    const block = alone && { "* ": "insertUnorderedList", "- ": "insertUnorderedList", "1. ": "insertOrderedList", "> ": "blockquote", "```": "pre" }[before]
    if (block) {
      take(before.length)
      run("delete")
      if (block === "pre" || block === "blockquote") run("formatBlock", block)
      else run(block)
      return
    }
    const pair = /(?:^|[\s(])([*_~`])([^\s*_~`](?:[^*_~`]*[^\s*_~`])?)\1$/.exec(before)
    if (pair) {
      const [, mark, inner] = pair
      take(inner.length + 2)
      run("insertText", inner)
      take(inner.length)
      run({ "*": "bold", _: "italic", "~": "strikeThrough", "`": "fontName" }[mark]!, "code")
      picked.collapseToEnd()
      if (mark === "`") run("fontName", "text")
      else run({ "*": "bold", _: "italic", "~": "strikeThrough" }[mark]!)
      return
    }
    const named = /(?:^|\s):([a-z]{2,}):$/.exec(before)
    const found = named && EMOJI_LIST.find((item) => item.words.includes(named[1]))
    if (found) {
      take(named[1].length + 2)
      run("insertText", found.emoji)
      return setSuggest(null)
    }
    const face = /(?:^|\s)(\S{2,3}) $/.exec(before)
    if (face && FACES_TYPED[face[1]]) {
      take(face[1].length + 1)
      run("insertText", `${FACES_TYPED[face[1]]} `)
      return
    }
    const open = /(?:^|[\s(])([@#])([^\s@#]*(?: [^\s@#]+)?)$|(?:^|\s)(:)([a-z]{2,})$/i.exec(before)
    if (!open) return setSuggest(null)
    setRoom(Math.min(320, frame.current!.getBoundingClientRect().top - 56))
    setSuggest({ sign: (open[1] ?? open[3]) as Suggest["sign"], words: open[2] ?? open[4], from: picked.anchorOffset, at: 0 })
  }

  const picks = useSuggestions(suggest, channel, insertChip, insertEmoji)
  const at = suggest ? Math.min(suggest.at, picks.length - 1) : 0

  function send() {
    /* The keys of the last half second are in the field, not in the state. */
    const text = readText(editor.current!)
    if ((!text && !files.length) || !onSend) return
    clearTimeout(saving.current)
    onSend({ text, files }, also)
    if (mode === "edit" || mode === "new") return
    clear()
  }
  function clear() {
    editor.current!.replaceChildren()
    words.current = ""
    latest.current = NONE
    setFiles(NONE)
    setEmpty(true)
    setAlso(false)
    setSuggest(null)
    if (kept) act.draft(conversation, { text: "", files: NONE })
  }
  const add = (more: File[]) => {
    if (!more.length) return
    const room = Math.max(0, MOST_FILES - files.length)
    if (more.length > room) toast.error(`A message takes ${MOST_FILES} files`, { description: "The others were not added." })
    setFiles([...files, ...more.slice(0, room)])
    back()
  }
  React.useImperativeHandle(ref, () => ({ add, draft: () => ({ text: readText(editor.current!), files }) }))

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.nativeEvent.isComposing) return
    const command = event.metaKey || event.ctrlKey
    const key = event.key.toLowerCase()
    if (suggest && picks.length) {
      if (key === "arrowdown" || key === "arrowup") {
        event.preventDefault()
        return setSuggest({ ...suggest, at: (at + (key === "arrowup" ? -1 : 1) + picks.length) % picks.length })
      }
      if (key === "enter" || key === "tab") {
        event.preventDefault()
        return picks[at].insert()
      }
    }
    if (key === "escape") {
      if (suggest) {
        event.preventDefault()
        event.stopPropagation()
        return setSuggest(null)
      }
      if (onCancel) {
        event.preventDefault()
        event.stopPropagation()
        return onCancel()
      }
      return
    }
    if (key === "enter") {
      event.preventDefault()
      /* The keyboard of a phone has no Shift and Enter, so there Enter is a new line. */
      const sends = chat.settings.enterSends && !holder("pre") && !matchMedia("(hover: none)").matches
      if (command || (sends && !event.shiftKey && !event.altKey)) return send()
      if (holder("pre")) run("insertLineBreak")
      else if (holder("blockquote") && !holder("blockquote")!.textContent) run("formatBlock", "div")
      else run("insertParagraph")
      return changed()
    }
    if (key === "arrowup" && !command && !event.shiftKey && !event.altKey && !readText(editor.current!) && onUp) {
      event.preventDefault()
      return onUp()
    }
    if (key === "tab" && holder("li")) {
      event.preventDefault()
      run(event.shiftKey ? "outdent" : "indent")
      return changed()
    }
    if (!command) return
    const kind = event.shiftKey ? (event.altKey && event.code === "KeyC" ? "pre" : { KeyX: "s", KeyU: "link", KeyC: "code", Digit9: "quote", Digit8: "ul", Digit7: "ol" }[event.code]) : { b: "b", i: "i", u: "u" }[key]
    if (kind) {
      event.preventDefault()
      event.stopPropagation()
      format(kind)
    }
  }

  function onPaste(event: React.ClipboardEvent) {
    event.preventDefault()
    const pasted = [...event.clipboardData.files]
    if (pasted.length && mode !== "edit") return add(pasted)
    const text = event.clipboardData.getData("text/plain")
    const picked = document.getSelection()!
    if (/^https?:\/\/\S+$/.test(text.trim()) && !picked.isCollapsed) run("createLink", text.trim())
    else run("insertText", text)
    changed()
  }

  const onNow = marks.split(" ")
  const tools: ([string, React.ComponentType<IconProps>, string, string] | null)[] = [
    ["b", BoldIcon, "Bold", "⌘B"],
    ["i", ItalicIcon, "Italic", "⌘I"],
    ["u", UnderlineIcon, "Underline", "⌘U"],
    ["s", StrikethroughIcon, "Strikethrough", "⌘⇧X"],
    null,
    ["link", LinkIcon, "Link", "⌘⇧U"],
    ["ol", ListOrderedIcon, "Numbered list", "⌘⇧7"],
    ["ul", ListIcon, "Bulleted list", "⌘⇧8"],
    null,
    ["quote", QuoteIcon, "Quote", "⌘⇧9"],
    ["code", CodeIcon, "Code", "⌘⇧C"],
    ["pre", BracesIcon, "Code block", "⌘⌥⇧C"],
  ]
  /* A press must not take the caret out of the text. */
  const hold = (event: React.MouseEvent) => event.preventDefault()
  const small = cn(button, "h-7 w-7 rounded-[4px] text-ink-2 hover:bg-fill hover:text-ink aria-expanded:bg-fill max-md:size-10")

  return (
    <div ref={frame} className="group/composer relative">
      {suggest && picks.length > 0 && (
        <div
          id={`${id}list`}
          role="listbox"
          aria-label={suggest.sign === "@" ? "People" : suggest.sign === "#" ? "Channels" : "Emoji"}
          style={{ maxHeight: Math.max(120, room) }}
          className="absolute inset-x-0 bottom-full z-30 mb-1 overflow-y-auto rounded-[8px] bg-(--menu) py-2 shadow-(--elev-pop) animate-in duration-100 fade-in-0 motion-reduce:animate-none"
        >
          {picks.map((item, n) => (
            <div
              key={item.id}
              id={`${id}${n}`}
              ref={n === at ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}
              role="option"
              aria-selected={n === at}
              onMouseDown={hold}
              onClick={item.insert}
              onPointerMove={() => n !== at && setSuggest({ ...suggest, at: n })}
              className={cn("flex h-8 cursor-pointer items-center gap-2 px-4 text-[15px] max-md:h-11", n === at && "bg-(--pick) text-white [&_*]:text-white")}
            >
              {item.view}
            </div>
          ))}
        </div>
      )}
      <div
        className={cn(
          "relative flex flex-col rounded-[8px] border border-line bg-(--surface) transition-[border-color,box-shadow] duration-150 focus-within:border-line-field focus-within:shadow-[0_1px_3px_rgb(0_0_0/0.08)] motion-reduce:transition-none",
          mode === "edit" && "border-line-field"
        )}
      >
        {bar !== false && (
          <div role="toolbar" aria-label="Formatting" className={cn(bar === null && "max-md:hidden", "flex h-[38px] items-center gap-1 rounded-t-[7px] bg-canvas px-1 text-(--dim) group-focus-within/composer:text-ink-2 max-md:h-12 max-md:gap-0 max-md:overflow-x-auto dark:bg-transparent")}>
            {tools.map((item, n) => {
              if (!item) return <span key={n} aria-hidden className="mx-[3px] h-5 w-px shrink-0 bg-line" />
              const [kind, ToolIcon, name, keys] = item
              return (
                <Tip key={kind} text={name} keys={keys}>
                  <button
                    type="button"
                    aria-label={name}
                    aria-pressed={onNow.includes(kind)}
                    onMouseDown={hold}
                    onClick={() => format(kind)}
                    className={cn(small, "text-current hover:text-ink aria-pressed:bg-fill aria-pressed:text-ink")}
                  >
                    <ToolIcon play="none" size={17} />
                  </button>
                </Tip>
              )
            })}
          </div>
        )}
        <div className="relative">
          {empty && (
            <span aria-hidden className="pointer-events-none absolute inset-x-3 top-2 truncate text-(--ink-3)">
              {placeholder}
            </span>
          )}
          <div
            ref={editor}
            data-editor
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline
            aria-label={label}
            aria-placeholder={placeholder}
            aria-autocomplete="list"
            aria-controls={suggest && picks.length ? `${id}list` : undefined}
            aria-activedescendant={suggest && picks.length ? `${id}${at}` : undefined}
            spellCheck
            onInput={() => {
              typed()
              changed()
            }}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
            onBlur={() => setSuggest(null)}
            onDrop={(event) => event.preventDefault()}
            onClick={(event) => event.target instanceof Element && event.target.closest("a") && event.preventDefault()}
            className={cn(
              "max-h-[45svh] min-h-[38px] overflow-y-auto px-3 py-2 leading-[22px] break-words whitespace-pre-wrap outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 select-text max-md:text-[16px]",
              "[&_a]:text-(--link) [&_a[href^='#all:']]:bg-(--chip-me) [&_a[href^='#channel:']]:bg-(--chip) [&_a[href^='#person:']]:bg-(--chip) [&_a[href^='#']]:rounded-[3px] [&_a[href^='#']]:px-[2px] [&_a[href^='#']]:pb-px",
              "[&_b]:font-black [&_blockquote]:border-s-4 [&_blockquote]:border-line [&_blockquote]:ps-3 [&_ol]:list-decimal [&_ol]:ps-7 [&_ul]:list-disc [&_ul]:ps-7 [&_ul_ul]:list-[circle]",
              "[&_font[face=code]]:rounded-[3px] [&_font[face=code]]:border [&_font[face=code]]:border-line [&_font[face=code]]:bg-canvas [&_font[face=code]]:px-[3px] [&_font[face=code]]:font-mono [&_font[face=code]]:text-[12px] [&_font[face=code]]:text-(--code-ink) [&_font[face=text]]:[font-family:inherit]",
              "[&_pre]:border-x [&_pre]:border-line [&_pre]:bg-canvas [&_pre]:px-2 [&_pre]:font-mono [&_pre]:text-[12px] [&_pre]:leading-[18px] [&_pre]:whitespace-pre-wrap [&_pre:first-child]:rounded-t-[4px] [&_pre:first-child]:border-t [&_pre:first-child]:pt-1 [&_pre:last-child]:rounded-b-[4px] [&_pre:last-child]:border-b [&_pre:last-child]:pb-1"
            )}
          />
        </div>
        {files.length > 0 && (
          <ul aria-label="Files to send" className="flex flex-wrap gap-2 px-3 pb-2">
            {files.map((file, n) => (
              <li key={`${file.name}${n}`} className="relative flex h-14 w-[220px] max-w-full items-center gap-2 rounded-[8px] border border-line px-2">
                <FileTile kind={kindOf(file.name)} />
                <span className="min-w-0 flex-1 text-[13px] leading-[18px]">
                  <b className="block truncate font-bold">{file.name}</b>
                  <span className="text-ink-2">{sizeOf(file.size)}</span>
                </span>
                <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, m) => m !== n))} className={cn(tool, "size-6 max-md:size-10")}>
                  <XIcon play="none" size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
        {mode === "thread" && channel && (
          <label className="flex w-fit cursor-pointer items-center gap-[10px] px-3 pb-1 text-[13px] text-ink-2 max-md:h-10">
            <Checkbox checked={also} onCheckedChange={(on) => setAlso(on === true)} className="size-[14px] rounded-[2px]" />
            <span>
              Also send to <b className="font-bold">{channel.kind === "dm" ? "the conversation" : `# ${channel.name}`}</b>
            </span>
          </label>
        )}
        <div className="flex h-10 items-center gap-1 px-[7px] pb-0.5 max-md:h-12">
          {mode !== "edit" && (
            <>
              <input ref={picker} type="file" multiple hidden onChange={(event) => (add([...(event.target.files ?? [])]), (event.target.value = ""))} />
              <Tip text="Attach files">
                <button type="button" aria-label="Attach files" onClick={() => picker.current?.click()} className={cn(small, "me-px rounded-full bg-fill")}>
                  <PlusIcon play="none" size={17} />
                </button>
              </Tip>
            </>
          )}
          <Tip text={bar === false ? "Show formatting" : "Hide formatting"}>
            <button type="button" aria-label="Formatting" aria-pressed={bar ?? undefined} onMouseDown={hold} onClick={() => setBar(bar ?? !matchMedia("(max-width: 767.98px)").matches ? false : true)} className={cn(small, "text-[17px] leading-none tracking-[-0.03em]", bar !== false && "underline decoration-[1.5px] underline-offset-[4px]", bar === null && "max-md:no-underline")}>
              Aa
            </button>
          </Tip>
          <EmojiButton label="Emoji" inText onPick={insertEmoji} className={small} side="top">
            <SmileIcon play="none" size={18} />
          </EmojiButton>
          <Tip text="Mention someone">
            <button
              type="button"
              aria-label="Mention someone"
              onMouseDown={hold}
              onClick={() => {
                back()
                run("insertText", /\S$/.test(range.current?.startContainer.textContent?.slice(0, range.current.startOffset) ?? "") ? " @" : "@")
              }}
              className={small}
            >
              <AtSignIcon play="none" size={18} />
            </button>
          </Tip>
          <span className="flex-1" />
          {mode === "edit" ? (
            <span className="flex gap-2 pe-1">
              <Button variant="outline" className={cn(outline, "h-7 text-[13px]")} onClick={onCancel}>
                Cancel
              </Button>
              <Button className={cn(green, "h-7 text-[13px]")} disabled={!ready} onClick={send}>
                Save
              </Button>
            </span>
          ) : (
            <SendButton ready={ready} mode={mode} channel={channel} hasFiles={files.length > 0} onSend={send} onLater={(at) => (act.schedule(channel!.id, readText(editor.current!), at), clear())} />
          )}
        </div>
      </div>
      {kept && (
        <p aria-hidden className={cn("pointer-events-none absolute end-2 -bottom-[19px] text-[11px] leading-4 text-ink-2 transition-opacity max-md:hidden", empty ? "opacity-0" : "opacity-0 group-focus-within/composer:opacity-100")}>
          <b className="font-bold">{chat.settings.enterSends ? "Shift + Enter" : "Enter"}</b> to add a new line
        </p>
      )}
      <LinkWindow
        link={link}
        onClose={() => {
          setLink(null)
          back()
        }}
        onSave={({ text, href }) => {
          setLink(null)
          /* The window has to give the focus back first. */
          setTimeout(() => {
            back()
            if (document.getSelection()?.toString() !== text) {
              run("insertText", text)
              take(text.length)
            }
            run("createLink", href)
            document.getSelection()?.collapseToEnd()
            changed()
          }, 50)
        }}
      />
    </div>
  )
}

function toEnd(root: HTMLElement) {
  root.focus({ preventScroll: true })
  const picked = document.getSelection()
  picked?.selectAllChildren(root)
  picked?.collapseToEnd()
}

/** What fits the words after an @, a # or a colon. */
function useSuggestions(
  suggest: Suggest | null,
  channel: ChatChannel | undefined,
  insertChip: (item: { t: "person" | "channel" | "all"; id: string }) => void,
  insertEmoji: (emoji: string) => void
): Choice[] {
  const chat = useChat()
  if (!suggest) return NONE
  const words = suggest.words.toLowerCase()
  if (suggest.sign === ":")
    return EMOJI_LIST.filter((item) => item.words.some((word) => word.startsWith(words)))
      .slice(0, 8)
      .map((item) => ({ id: item.emoji, insert: () => insertEmoji(item.emoji), view: (<><span className="text-[18px]">{item.emoji}</span>:{item.words.find((word) => word.startsWith(words))}:</>) }))
  if (suggest.sign === "#")
    return [...chat.channels.values()]
      .filter((item) => item.kind !== "dm" && item.name?.includes(words))
      .sort((a, b) => Number(b.name!.startsWith(words)) - Number(a.name!.startsWith(words)))
      .slice(0, 8)
      .map((item) => ({ id: item.id, insert: () => insertChip({ t: "channel", id: item.id }), view: (<><ChannelMark channel={item} /><b className="truncate font-bold">{item.name}</b></>) }))
  const here = (id: string) => !channel || id === chat.me || channel.people.includes(id)
  const found = [...chat.people.values()]
    .filter((person) => person.name.toLowerCase().split(" ").some((_, n, all) => all.slice(n).join(" ").startsWith(words)))
    .sort((a, b) => Number(here(b.id)) - Number(here(a.id)))
    .slice(0, 8)
    .map((person) => ({
      id: person.id,
      insert: () => insertChip({ t: "person", id: person.id }),
      view: (
        <>
          <Face person={person} size={20} />
          <b className="shrink-0 font-bold">{person.name}</b>
          <Presence person={person} />
          <span className="truncate text-ink-2">{person.id === chat.me ? "you" : person.title}</span>
          {!here(person.id) && <span className="ms-auto shrink-0 text-[13px] text-ink-2">Not in this conversation</span>}
        </>
      ),
    }))
  const everyone = channel && channel.kind !== "dm" ? [["here", "Everyone here who is online now"], ["channel", "Everyone in this channel"]] : []
  return [
    ...found,
    ...everyone
      .filter(([id]) => id.startsWith(words))
      .map(([id, text]) => ({ id, insert: () => insertChip({ t: "all" as const, id }), view: (<><MegaphoneIcon play="none" size={18} className="mx-px text-ink-2" /><b className="font-bold">@{id}</b><span className="truncate text-ink-2">{text}</span></>) })),
  ]
}

function SendButton({ ready, mode, channel, hasFiles, onSend, onLater }: { ready: boolean; mode: string; channel?: ChatChannel; hasFiles: boolean; onSend: () => void; onLater: (at: string) => void }) {
  const chat = useChat()
  const part = cn(button, "h-7 text-(--dim) max-md:h-10", ready && "bg-(--send) text-white hover:bg-(--send-2)")
  const split = mode === "main" && chat.can.schedule && channel
  return (
    <span className="flex items-center">
      <Tip text="Send now" keys={chat.settings.enterSends ? "Enter" : "⌘Enter"}>
        <button type="button" aria-label="Send" aria-disabled={!ready} onClick={onSend} className={cn(part, "w-8 rounded-s-[4px]", !split && "rounded-[4px]", "max-md:w-11")}>
          <SendIcon variant={ready ? "solid" : "outline"} play="click" size={16} />
        </button>
      </Tip>
      {split && (
        <DropdownMenu>
          <DropdownMenuTrigger disabled={!ready || hasFiles} aria-label="Send later" className={cn(part, "relative w-[22px] rounded-e-[4px] before:absolute before:inset-y-1.5 before:start-0 before:w-px before:bg-line max-md:w-10", ready && "before:bg-white/40")}>
            <ChevronDownIcon play="none" size={12} />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="compact" align="end" side="top" className={cn(chat.pop, menuBox)}>
            <DropdownMenuLabel className="px-6 pb-1 text-[13px] text-ink-2">Send it later</DropdownMenuLabel>
            {chat.times.later(chat.now).map((time) => (
              <DropdownMenuItem key={time.at} className={menuRow} onSelect={() => onLater(time.at)}>
                {time.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </span>
  )
}

function LinkWindow({ link, onClose, onSave }: { link: { text: string; href: string } | null; onClose: () => void; onSave: (link: { text: string; href: string }) => void }) {
  const { pop } = useChat()
  const id = React.useId()
  return (
    <Dialog open={!!link} onOpenChange={(open) => !open && onClose()}>
      <DialogContent data-density="compact" className={cn(pop, box, "sm:max-w-[520px]")} onCloseAutoFocus={(event) => event.preventDefault()} aria-describedby={undefined}>
        <form
          className="flex flex-col gap-4 p-7"
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            const form = new FormData(event.currentTarget)
            const typed = String(form.get("href")).trim()
            const href = safe(typed) ? typed : `https://${typed}`
            onSave({ text: String(form.get("text")).trim() || typed, href })
          }}
        >
          <DialogTitle className="text-[22px] font-black">{link?.href ? "Edit link" : "Add link"}</DialogTitle>
          <label className="flex flex-col gap-2 text-[15px] font-bold">
            Text
            <Input name="text" defaultValue={link?.text} className={cn(textField, "font-normal")} />
          </label>
          <label htmlFor={id} className="flex flex-col gap-2 text-[15px] font-bold">
            Link
            <Input id={id} name="href" required autoFocus={!!link?.text} defaultValue={link?.href} inputMode="url" placeholder="example.com/guide" className={cn(textField, "font-normal")} />
          </label>
          <div className="mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" className={outline} onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className={green}>
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function EmojiButton({ label, onPick, className, side = "bottom", reacts, inText, children, onOpen }: { label: string; onPick: (emoji: string) => void; className?: string; side?: "top" | "bottom"; /** The one that R opens. */ reacts?: boolean; /** It writes in a composer and does not react to a message. */ inText?: boolean; children: React.ReactNode; onOpen?: (open: boolean) => void }) {
  const { pop } = useChat()
  const [open, setOpen] = React.useState(false)
  const set = (open: boolean) => {
    setOpen(open)
    onOpen?.(open)
  }
  const picked = React.useRef(false)
  const row = React.useRef<HTMLElement | null>(null)
  return (
    <Popover open={open} onOpenChange={set}>
      <Tip text={label}>
        <PopoverTrigger ref={(trigger) => void (trigger && !inText && (row.current = trigger.closest<HTMLElement>("[data-id]")))} aria-label={label} data-react={reacts} className={className}>
          {children}
        </PopoverTrigger>
      </Tip>
      <PopoverContent aria-label="Emoji"
        data-density="compact"
        side={side}
        align="start"
        className={cn(pop, "w-[362px] max-w-[calc(100vw-16px)] gap-0 rounded-[8px] border-0 bg-page p-0")}
        onCloseAutoFocus={(event) => {
          /* Back to the message. In a composer the emoji went in, and the caret is there. */
          if (row.current || picked.current) event.preventDefault()
          row.current?.focus({ preventScroll: true })
          picked.current = false
        }}
      >
        <EmojiPicker
          onPick={(emoji) => {
            picked.current = true
            set(false)
            onPick(emoji)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function EmojiPicker({ onPick }: { onPick: (emoji: string) => void }) {
  const { recent } = useChat()
  const [find, setFind] = React.useState("")
  const [over, setOver] = React.useState<string | null>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const words = find.trim().toLowerCase()
  const found = EMOJI_LIST.filter((item) => item.words.some((word) => word.includes(words)))
  const kinds = [{ name: "Used most", items: recent.map((emoji) => ({ emoji, words: EMOJI_LIST.find((item) => item.emoji === emoji)?.words ?? [] })) }, ...EMOJI.map((group) => ({ name: group.name, items: EMOJI_LIST.filter((item) => group.list.split("|").some((entry) => entry.startsWith(`${item.emoji} `))) }))]
  const groups = words ? [{ name: "Results", items: found }] : kinds
  const label = EMOJI_LIST.find((item) => item.emoji === over)?.words[0]

  function onKeyDown(event: React.KeyboardEvent) {
    const all = [...list.current!.querySelectorAll<HTMLElement>("button")]
    const at = all.indexOf(document.activeElement as HTMLElement)
    if (at < 0) {
      if (event.key === "ArrowDown") {
        event.preventDefault()
        all[0]?.focus()
      }
      if (event.key === "Enter" && found[0]) {
        event.preventDefault()
        onPick(found[0].emoji)
      }
      return
    }
    const here = all[at].getBoundingClientRect()
    /* The nearest one in the row above or below, since groups end in the middle of a row. */
    const line = (down: boolean) => {
      const rows = all.filter((el) => (down ? el.getBoundingClientRect().top > here.top + 4 : el.getBoundingClientRect().top < here.top - 4))
      const top = down ? rows[0]?.getBoundingClientRect().top : rows.at(-1)?.getBoundingClientRect().top
      return rows.filter((el) => el.getBoundingClientRect().top === top).sort((a, b) => Math.abs(a.getBoundingClientRect().left - here.left) - Math.abs(b.getBoundingClientRect().left - here.left))[0]
    }
    const next = { ArrowRight: () => all[at + 1], ArrowLeft: () => all[at - 1], ArrowDown: () => line(true), ArrowUp: () => line(false) }[event.key]
    if (!next) return
    event.preventDefault()
    ;(next() ?? (event.key === "ArrowUp" ? event.currentTarget.querySelector("input") : null))?.focus()
  }

  return (
    <div onKeyDown={onKeyDown} className="flex h-[500px] max-h-[70svh] flex-col text-[13px]">
      <div role="group" aria-label="Kinds of emoji" className="flex h-[42px] shrink-0 border-b border-line px-[14px]">
        {kinds.map((group, n) => (
          <Tip key={group.name} text={group.name}>
            <button type="button" aria-label={group.name} disabled={!!words} onClick={() => list.current!.scrollTo({ top: (list.current!.children[n] as HTMLElement).offsetTop - list.current!.offsetTop })} className="flex h-full flex-1 cursor-pointer items-center justify-center text-[17px] leading-none opacity-75 grayscale hover:bg-fill hover:opacity-100 hover:grayscale-0 focus-ring-inset disabled:pointer-events-none disabled:opacity-35">
              {n ? group.items[0]?.emoji : <ClockIcon play="none" size={17} />}
            </button>
          </Tip>
        ))}
      </div>
      <div className="p-[17px] pb-2">
        <Input autoFocus aria-label="Search emoji" placeholder="Search all emoji" value={find} onChange={(event) => setFind(event.target.value)} className="h-9 rounded-[8px] border-line-field text-[16px] md:text-[15px]" />
      </div>
      <div ref={list} className="min-h-0 flex-1 overflow-y-auto px-[14px] pb-2">
        {words && !found.length && <p className="px-2 py-6 text-center text-ink-2">No emoji is called that. Try another word.</p>}
        {groups.map((group) => (
          <section key={group.name} aria-label={group.name}>
            <h3 className="px-1.5 py-1.5 font-bold">{group.name}</h3>
            <div className="grid grid-cols-9 max-[380px]:grid-cols-7">
              {group.items.map(({ emoji, words }) => (
                <button key={emoji} type="button" aria-label={words[0] ?? emoji} onClick={() => onPick(emoji)} onPointerEnter={() => setOver(emoji)} onFocus={() => setOver(emoji)} className="flex h-[33px] cursor-pointer items-center justify-center rounded-[6px] text-[22px] leading-none hover:bg-fill focus-ring-inset max-md:h-10">
                  {emoji}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div aria-hidden className="flex h-11 items-center gap-2 border-t border-line bg-canvas px-4 text-ink-2">
        {over && label ? (
          <>
            <span className="text-[24px]">{over}</span>:{label}:
          </>
        ) : (
          "Pick an emoji"
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- Messages */

type Editor = { editing: string | null; jump: Jump }
type Summary = { count: number; last: string; people: string[]; fresh: boolean }

/** Keeps a list at its end while it grows, unless they scrolled up to read. */
function useStick() {
  const scroller = React.useRef<HTMLDivElement>(null)
  const content = React.useRef<HTMLDivElement>(null)
  const stuck = React.useRef(true)
  const before = React.useRef({ top: 0, range: 0 })
  const [away, setAway] = React.useState(false)
  React.useLayoutEffect(() => {
    const el = scroller.current!
    const follow = () => {
      if (stuck.current) el.scrollTop = el.scrollHeight
    }
    follow()
    const watch = new ResizeObserver(follow)
    watch.observe(el)
    watch.observe(content.current!)
    return () => watch.disconnect()
  }, [])
  const onScroll = React.useCallback(() => {
    const el = scroller.current!
    const top = el.scrollTop
    const range = el.scrollHeight - el.clientHeight
    /* Only a step up by them lets go. When the list or the composer changed its height, the end moved and they did not. */
    if (range - top < 2) stuck.current = true
    else if (range === before.current.range && top !== before.current.top) stuck.current = range - top < 30 && top > before.current.top
    before.current = { top, range }
    setAway(!stuck.current)
    return stuck.current
  }, [])
  /** Puts a row where they can read it, a part of the way down, and stays there. */
  const show = React.useCallback((row: HTMLElement, part: number) => {
    const el = scroller.current!
    stuck.current = false
    el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight * part
  }, [])
  const toEnd = React.useCallback(() => {
    stuck.current = true
    scroller.current!.scrollTo({ top: scroller.current!.scrollHeight })
  }, [])
  return { scroller, content, away, onScroll, show, toEnd }
}

/** Goes to a message, lights it up and gives it the focus. */
function useJump(scroller: React.RefObject<HTMLDivElement | null>, jump: Jump, show: (row: HTMLElement, part: number) => void) {
  const done = React.useRef(0)
  React.useEffect(() => {
    if (!jump || done.current === jump.n) return
    const row = scroller.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(jump.id)}"]`)
    if (!row) return
    done.current = jump.n
    show(row, 0.4)
    row.focus({ preventScroll: true })
    const lit = row.animate([{ backgroundColor: "var(--chip-me)" }, { backgroundColor: "var(--chip-me)", offset: 0.5 }, {}], { duration: 2000 })
    return () => lit.cancel()
  }, [jump, scroller, show])
}

/** Up and down between the messages of a list, from the one that has the focus. `drawAll` runs before Home looks for the first one. */
function moveInList(event: React.KeyboardEvent<HTMLElement>, drawAll?: () => void) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const target = event.target as HTMLElement
  if (target.isContentEditable || target.closest("input,[role=menu],[role=dialog]")) return
  if (event.key === "Home") drawAll?.()
  const rows = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-id]")]
  const at = rows.indexOf(target.closest<HTMLElement>("[data-id]")!)
  const next = { ArrowUp: at < 0 ? rows.length - 1 : at - 1, ArrowDown: at < 0 ? -1 : at + 1, Home: 0, End: rows.length - 1 }[event.key]
  if (next === undefined) return
  event.preventDefault()
  if (at >= 0 && next >= rows.length) event.currentTarget.closest("[data-pane]")?.querySelector<HTMLElement>("[data-editor]")?.focus()
  else rows[next]?.focus()
}

function MessageRow({
  message,
  joined = false,
  thread,
  inThread = false,
  editing,
  saved,
  waiting,
  live = false,
  fresh = false,
}: {
  message: ChatMessage
  /** Under the one before, by the same person. */
  joined?: boolean
  thread?: Summary
  inThread?: boolean
  editing: boolean
  saved?: ChatSaved
  waiting?: Outgoing
  /** A call that is still on. */
  live?: boolean
  /** It came in while they were looking. */
  fresh?: boolean
}) {
  const chat = useChat()
  const act = useAct()
  const row = React.useRef<HTMLDivElement>(null)
  const press = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const [near, setNear] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const person = chat.people.get(message.from) ?? { id: message.from, name: "Someone" }
  const mine = message.from === chat.me
  const compact = chat.settings.compact
  const still = !waiting && !editing

  React.useLayoutEffect(() => {
    const el = row.current
    if (!fresh || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const grown = el.animate([{ height: 0, opacity: 0, overflow: "clip" }, { height: `${el.offsetHeight}px`, opacity: 1, overflow: "clip" }], { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
    return () => grown.cancel()
  }, [fresh])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.target !== event.currentTarget || event.metaKey || event.ctrlKey || event.altKey) return
    const key = event.key.toLowerCase()
    const run = {
      ...(chat.can.send && !inThread && { t: () => act.thread(message.id), arrowright: () => act.thread(message.id), enter: () => act.thread(message.id) }),
      ...(chat.can.edit && mine && !message.kind && { e: () => act.edit(message.id) }),
      ...(chat.can.remove && mine && { delete: () => act.remove(message), backspace: () => act.remove(message) }),
      ...(chat.can.react && { r: () => row.current?.querySelector<HTMLElement>("[data-react]")?.click() }),
      ...(chat.can.send && { f: () => act.forward(message) }),
      ...(chat.can.pin && { p: () => act.pin(message) }),
      ...(chat.can.save && { a: () => act.save(message, saved ? null : undefined) }),
      ...(chat.can.link && { l: () => act.copyLink(message) }),
      u: () => act.unread(message),
    }[key]
    if (!run || !still || event.shiftKey) return
    event.preventDefault()
    run()
  }
  /* On a touch screen a long press opens the actions. */
  function onPointerDown(event: React.PointerEvent) {
    if (event.pointerType === "mouse" || !still) return
    press.current = setTimeout(() => act.sheet(message), 420)
  }
  const release = () => clearTimeout(press.current)
  React.useEffect(() => () => clearTimeout(press.current), [])

  const time = chat.times.clock(message.at)
  const shown = (near || held) && still
  const stamp = (
    <time dateTime={message.at} title={chat.times.full(message.at)} className="shrink-0 text-[12px] leading-[22px] text-ink-2">
      {inThread ? chat.times.ago(message.at, chat.now) : time}
    </time>
  )
  const name = (
    <button type="button" onClick={() => act.person(person.id)} className="cursor-pointer truncate rounded-[3px] font-black text-(--strong) hover:underline focus-ring">
      {person.name}
    </button>
  )
  const call = message.kind === "call"

  return (
    <div
      ref={row}
      role="listitem"
      data-id={message.id}
      tabIndex={-1}
      aria-label={`${person.name}, ${time}. ${previewOf(message, chat)}`}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setNear(true)}
      onPointerLeave={() => (setNear(false), release())}
      onPointerDown={onPointerDown}
      onPointerUp={release}
      onPointerCancel={release}
      onFocus={() => setNear(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setNear(false)}
      className={cn(
        "relative px-5 py-1 focus-ring-inset max-md:px-4 max-md:[-webkit-touch-callout:none]",
        shown && "bg-(--hover)",
        saved && !saved.done && "bg-(--kept)",
        message.pinnedBy && "bg-[color-mix(in_srgb,var(--chip-me)_35%,var(--page))]",
        editing && "bg-(--edit) py-2",
        live && "bg-(--live)"
      )}
    >
      {saved && !saved.done && (
        <Above icon={<BookmarkIcon variant="solid" play="none" size={12} />} className="text-(--link)">
          Saved for later{saved.remindAt && `, reminder ${chat.times.soon(saved.remindAt, chat.now)}`}
        </Above>
      )}
      {message.pinnedBy && <Above icon={<PinIcon variant="solid" play="none" size={12} />}>Pinned by {message.pinnedBy === chat.me ? "you" : personName(chat, message.pinnedBy)}</Above>}
      {message.replyTo && !inThread && (
        <Above icon={<ReplyIcon play="none" size={12} />}>
          answered in{" "}
          <button type="button" className={linkText} onClick={() => act.thread(message.replyTo!)}>
            a thread
          </button>
        </Above>
      )}
      <div className="flex gap-2">
        {compact ? (
          <span className="w-[58px] shrink-0 text-end">{stamp}</span>
        ) : joined && !editing ? (
          <span aria-hidden className="w-9 shrink-0 text-end text-[11px] leading-[22px] whitespace-nowrap text-ink-2">
            {shown && time.replace(/ [AP]M$/, "")}
          </span>
        ) : call ? (
          <span className={cn("mt-[3px] flex size-9 shrink-0 items-center justify-center rounded-[8px]", live ? "bg-(--send) text-white" : "bg-fill text-ink-2")}>
            <HeadphonesIcon play="none" size={18} />
          </span>
        ) : (
          <button type="button" tabIndex={-1} aria-label={`Profile of ${person.name}`} onClick={() => act.person(person.id)} className="mt-[3px] size-9 shrink-0 cursor-pointer rounded-[8px] focus-ring">
            <Face person={person} size={36} />
          </button>
        )}
        <div className="min-w-0 flex-1">
          {!joined && !compact && !editing && (
            <div className="flex items-baseline gap-2">
              {call ? <b className="font-black text-(--strong)">{live ? "A call is on" : "A call was here"}</b> : name}
              {live && <span className="rounded-[3px] bg-(--send) px-1 text-[11px] leading-4 font-bold text-white">LIVE</span>}
              {person.status && !call && <span title={person.status.text}>{person.status.emoji}</span>}
              {stamp}
            </div>
          )}
          {editing ? (
            <Composer conversation={message.id} label="Edit the message" placeholder="Write something" start={message.text} mode="edit" autoFocus onCancel={() => act.edit(null)} onSend={({ text }) => (text ? act.saveEdit(message.id, text) : act.remove(message))} />
          ) : (
            <div className={cn("transition-opacity duration-150", waiting && "opacity-60", waiting?.failed && "opacity-100", (message.kind === "event" || call) && "text-ink-2")}>
              {compact && <span className="float-start me-2 flex">{call ? <b className="font-black text-(--strong)">Call</b> : name}</span>}
              {message.text && <MessageText text={message.text} edited={message.edited} />}
              {live && (
                <div className="mt-1.5 mb-1 flex gap-2">
                  <JoinButton channel={message.channel} />
                </div>
              )}
            </div>
          )}
          {!!message.files?.length && (
            <div className="flex flex-wrap gap-3 pt-0.5 pb-1">
              {message.files.map((file) => (
                <FileCard key={file.id} file={file} />
              ))}
            </div>
          )}
          {waiting?.failed && (
            <p role="alert" className="flex flex-wrap items-center gap-x-2 text-[13px] text-(--danger-ink)">
              <CircleAlertIcon play="mount" size={14} />
              Not sent. {waiting.failed}
              <button type="button" className={cn(linkText, "font-bold max-md:h-10")} onClick={() => act.retry(message.id)}>
                Try again
              </button>
              <button type="button" className={cn(linkText, "max-md:h-10")} onClick={() => act.drop(message.id)}>
                Delete
              </button>
            </p>
          )}
          {!!message.reactions?.length && <Reactions message={message} />}
          {thread && !inThread && <ThreadBar summary={thread} onOpen={() => act.thread(message.id)} />}
        </div>
      </div>
      {shown && <RowTools message={message} saved={saved} inThread={inThread} onHeld={setHeld} />}
    </div>
  )
}
const Row = React.memo(MessageRow)

function Above({ icon, children, className }: { icon: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-[13px] leading-5 text-ink-2", className)}>
      <span className="flex w-9 shrink-0 justify-end">{icon}</span>
      <span>{children}</span>
    </p>
  )
}

function Reactions({ message }: { message: ChatMessage }) {
  const chat = useChat()
  const act = useAct()
  return (
    <div className="flex flex-wrap gap-1 py-1">
      {message.reactions!.map(({ emoji, by }) => {
        const mine = by.includes(chat.me)
        const who = joinNames(by.map((id) => (id === chat.me ? "You" : personName(chat, id))))
        return (
          <Tip key={emoji} text={`${who} reacted with ${EMOJI_LIST.find((item) => item.emoji === emoji)?.words[0] ?? emoji}`}>
            <button
              type="button"
              aria-pressed={mine}
              aria-label={`${emoji} ${by.length}`}
              disabled={!chat.can.react}
              onClick={() => act.react(message, emoji)}
              className={cn(
                button,
                "h-[25px] gap-1 rounded-full px-2 text-[12px] animate-in duration-150 zoom-in-75 motion-reduce:animate-none max-md:h-9 max-md:px-3",
                mine ? "bg-(--mine) font-bold text-(--link) shadow-[inset_0_0_0_1px_var(--link)] dark:text-white" : "bg-(--react) text-ink hover:bg-(--page) hover:shadow-[inset_0_0_0_1px_var(--line-field)]"
              )}
            >
              <span className="text-[16px] leading-none">{emoji}</span>
              <span className="tabular-nums">{by.length}</span>
            </button>
          </Tip>
        )
      })}
      {chat.can.react && (
        <EmojiButton label="Add a reaction" onPick={(emoji) => act.react(message, emoji)} className={cn(button, "h-[25px] w-[34px] rounded-full bg-(--react-2) text-ink-2 hover:bg-(--page) hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--line-field)] max-md:h-9 max-md:w-11")}>
          <AddFace />
        </EmojiButton>
      )}
    </div>
  )
}

function ThreadBar({ summary, onOpen }: { summary: Summary; onOpen: () => void }) {
  const chat = useChat()
  return (
    <button type="button" onClick={onOpen} className="group/bar my-0.5 -ms-1 flex h-8 w-full max-w-[600px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-transparent px-[3px] text-start text-[13px] hover:border-line hover:bg-page focus-ring max-md:h-10">
      {summary.people.slice(0, 5).map((id) => (
        <Face key={id} person={chat.people.get(id) ?? { id, name: "?" }} size={24} />
      ))}
      <b className="ms-1 shrink-0 font-bold text-(--link)">{summary.count === 1 ? "1 reply" : `${summary.count} replies`}</b>
      {summary.fresh && <span className="size-2 shrink-0 rounded-full bg-(--mark)" aria-label="New replies" role="img" />}
      <span className="truncate text-ink-2 group-hover/bar:hidden">{chat.times.near(summary.last, chat.now)}</span>
      <span aria-hidden className="hidden flex-1 items-center text-ink-2 group-hover/bar:flex">
        View thread
        <ChevronRightIcon play="none" size={14} className="ms-auto me-1" />
      </span>
    </button>
  )
}

/** What shows over a message that is pointed at. */
function RowTools({ message, saved, inThread, onHeld }: { message: ChatMessage; saved?: ChatSaved; inThread: boolean; onHeld: (held: boolean) => void }) {
  const chat = useChat()
  const act = useAct()
  const { can } = chat
  const each = cn(button, "size-8 rounded-[6px] text-ink-2 hover:bg-fill hover:text-ink aria-expanded:bg-fill")
  const kept = saved && !saved.done
  return (
    <div role="toolbar" aria-label="Message actions" className="absolute end-[17px] -top-4 z-10 flex rounded-[8px] bg-(--surface) p-0.5 shadow-[0_0_0_1px_var(--line),0_1px_3px_rgb(0_0_0/0.08)] max-md:hidden">
      {can.react && !inThread &&
        QUICK.map((emoji) => (
          <Tip key={emoji} text={EMOJI_LIST.find((item) => item.emoji === emoji)?.words[0] ?? emoji}>
            <button type="button" aria-label={`React with ${emoji}`} onClick={() => act.react(message, emoji)} className={cn(each, "text-[18px] leading-none")}>
              {emoji}
            </button>
          </Tip>
        ))}
      {can.react && (
        <EmojiButton label="Find another reaction" reacts onOpen={onHeld} onPick={(emoji) => act.react(message, emoji)} className={each}>
          <AddFace />
        </EmojiButton>
      )}
      {can.send && !inThread && (
        <Tip text="Reply in thread" keys="T">
          <button type="button" aria-label="Reply in thread" onClick={() => act.thread(message.id)} className={each}>
            <MessageTextIcon play="none" size={18} />
          </button>
        </Tip>
      )}
      {can.send && (
        <Tip text="Forward message" keys="F">
          <button type="button" aria-label="Forward message" onClick={() => act.forward(message)} className={each}>
            <ForwardIcon play="none" size={18} />
          </button>
        </Tip>
      )}
      {can.save && (
        <Tip text={kept ? "Take off your list" : "Save for later"} keys="A">
          <button type="button" aria-label="Save for later" aria-pressed={!!kept} onClick={() => act.save(message, kept ? null : undefined)} className={cn(each, kept && "text-(--link)")}>
            <BookmarkIcon variant={kept ? "solid" : "outline"} play="click" size={17} />
          </button>
        </Tip>
      )}
      <DropdownMenu onOpenChange={onHeld}>
        <Tip text="More actions">
          <DropdownMenuTrigger aria-label="More actions" className={each}>
            <MoreIcon play="none" size={18} className="rotate-90" />
          </DropdownMenuTrigger>
        </Tip>
        <DropdownMenuContent data-density="compact" align="end" className={cn(chat.pop, menuBox, "w-[301px]")}>
          {can.send && (
            <DropdownMenuItem className={menuRow} onSelect={() => act.forward(message)}>
              Forward message<DropdownMenuShortcut className={menuKey}>F</DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {can.save && (
            <DropdownMenuItem className={menuRow} onSelect={() => act.save(message, kept ? null : undefined)}>
              {kept ? "Take off your list" : "Save for later"}
              <DropdownMenuShortcut className={menuKey}>A</DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {(can.send || can.save) && <DropdownMenuSeparator className={menuLine} />}
          <DropdownMenuItem className={menuRow} onSelect={() => act.unread(message)}>
            Mark unread<DropdownMenuShortcut className={menuKey}>U</DropdownMenuShortcut>
          </DropdownMenuItem>
          {can.save && (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className={menuRow}>Remind me about this</DropdownMenuSubTrigger>
              <DropdownMenuSubContent data-density="compact" className={cn(chat.pop, menuBox)}>
                {chat.times.remind(chat.now).map((time) => (
                  <DropdownMenuItem key={time.name} className={menuRow} onSelect={() => act.save(message, time.at)}>
                    {time.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          )}
          <DropdownMenuSeparator className={menuLine} />
          <DropdownMenuItem className={menuRow} onSelect={() => act.copy(plainOf(message.text, chat), "Text copied")}>
            Copy text
          </DropdownMenuItem>
          {can.link && (
            <DropdownMenuItem className={menuRow} onSelect={() => act.copyLink(message)}>
              Copy link<DropdownMenuShortcut className={menuKey}>L</DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {can.pin && (
            <>
              <DropdownMenuSeparator className={menuLine} />
              <DropdownMenuItem className={menuRow} onSelect={() => act.pin(message)}>
                {message.pinnedBy ? "Unpin it" : "Pin to this conversation"}
                <DropdownMenuShortcut className={menuKey}>P</DropdownMenuShortcut>
              </DropdownMenuItem>
            </>
          )}
          {message.from === chat.me && (can.edit || can.remove) && <DropdownMenuSeparator className={menuLine} />}
          {message.from === chat.me && can.edit && !message.kind && (
            /* The menu gives the focus back when it closes, so the editor opens after that. */
            <DropdownMenuItem className={menuRow} onSelect={() => setTimeout(() => act.edit(message.id), 0)}>
              Edit message<DropdownMenuShortcut className={menuKey}>E</DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {message.from === chat.me && can.remove && (
            <DropdownMenuItem variant="destructive" className={menuRow} onSelect={() => act.remove(message)}>
              Delete message<DropdownMenuShortcut className={cn(menuKey, "text-danger-ink")}>Delete</DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/** The same actions on a phone, from a long press. */
function MessageSheet({ message, onClose }: { message: ChatMessage | null; onClose: () => void }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const { can } = chat
  if (!message) return null
  const saved = data.saved.get(message.id)
  const kept = saved && !saved.done
  const mine = message.from === chat.me
  const rows: (false | [string, React.ReactNode, () => void])[] = [
    can.send && !message.replyTo && ["Reply in thread", <MessageTextIcon key="i" play="none" />, () => act.thread(message.id)],
    can.send && ["Forward message", <ForwardIcon key="i" play="none" />, () => act.forward(message)],
    can.save && [kept ? "Take off your list" : "Save for later", <BookmarkIcon key="i" play="none" />, () => act.save(message, kept ? null : undefined)],
    ["Mark unread", <MessageIcon key="i" play="none" />, () => act.unread(message)],
    ["Copy text", <CopyIcon key="i" play="none" />, () => act.copy(plainOf(message.text, chat), "Text copied")],
    can.pin && [message.pinnedBy ? "Unpin it" : "Pin to this conversation", <PinIcon key="i" play="none" />, () => act.pin(message)],
    mine && can.edit && !message.kind && ["Edit message", <PencilIcon key="i" play="none" />, () => act.edit(message.id)],
    mine && can.remove && ["Delete message", <TrashIcon key="i" play="none" />, () => act.remove(message)],
  ]
  const done = (run: () => void) => () => (onClose(), run())
  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" showCloseButton={false} data-density="compact" className={cn(chat.pop, "gap-0 rounded-t-[16px] border-0 bg-page px-0 pt-4")} aria-describedby={undefined}>
        <SheetTitle className="sr-only">Actions for this message</SheetTitle>
        {can.react && (
          <div className="flex justify-between border-b border-line px-4 pb-4">
            {chat.recent.slice(0, 5).map((emoji) => (
              <button key={emoji} type="button" aria-label={`React with ${emoji}`} onClick={done(() => act.react(message, emoji))} className={cn(button, "size-11 rounded-full bg-fill text-[22px]")}>
                {emoji}
              </button>
            ))}
            <EmojiButton label="Another reaction" side="top" onPick={(emoji) => done(() => act.react(message, emoji))()} className={cn(button, "size-11 rounded-full bg-fill text-ink-2")}>
              <AddFace />
            </EmojiButton>
          </div>
        )}
        {rows.map((row) => {
          if (!row) return null
          const [name, icon, run] = row
          return (
            <button key={name} type="button" onClick={done(run)} className={cn("flex h-12 cursor-pointer items-center gap-4 px-5 text-start text-[16px] focus-ring-inset [&_svg]:size-5", name === "Delete message" ? "text-danger-ink" : "[&_svg]:text-ink-2")}>
              {icon}
              {name}
            </button>
          )
        })}
      </SheetContent>
    </Sheet>
  )
}

function JoinButton({ channel }: { channel: string }) {
  const { can } = useChat()
  const act = useAct()
  const { inCall } = useData()
  if (inCall === channel) return <span className="text-[13px]">You are in it.</span>
  if (!can.call) return null
  return (
    <Button className={cn(green, "h-8")} onClick={() => act.call(channel)}>
      Join
    </Button>
  )
}

/* --------------------------------------------------------- Conversation */

type Day = { key: string; /** Where its first message is in the list. */ at: number; rows: { message: ChatMessage; joined: boolean }[] }

function daysOf(messages: ChatMessage[], times: Chat["times"], line?: string): Day[] {
  const days: Day[] = []
  let before: ChatMessage | undefined
  for (const [at, message] of messages.entries()) {
    const key = times.day(message.at)
    let day = days.at(-1)
    if (day?.key !== key) days.push((day = { key, at, rows: [] }))
    const joined = !!before && day.rows.length > 0 && message.id !== line && before.from === message.from && !before.kind && !message.kind && !message.replyTo && !message.pinnedBy && Date.parse(message.at) - Date.parse(before.at) < TOGETHER * 60000
    day.rows.push({ message, joined })
    before = message
  }
  return days
}

function Conversation({ channel, narrowed, came, editing, jump }: Editor & { channel: ChatChannel; narrowed: boolean; /** They opened it, so they can write at once. */ came: boolean }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const [moved] = React.useState(came)
  const [tab, setTab] = React.useState("messages")
  const messages = data.inChannel.get(channel.id) ?? NONE
  const pins = messages.filter((message) => message.pinnedBy)
  const files = messages.filter((message) => message.files?.length)
  const [over, setOver] = React.useState(false)
  const composer = React.useRef<ComposerHandle>(null)
  const name = channelName(chat, channel)
  const draft = data.drafts[channel.id] ?? ""

  return (
    <section
      data-pane
      aria-label={name}
      className="@container/pane relative flex min-w-0 flex-1 flex-col"
      onDragOver={(event) => {
        if (!chat.can.send || !event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setOver(true)
      }}
      onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node) && setOver(false)}
      onDrop={(event) => {
        if (!over) return
        event.preventDefault()
        setOver(false)
        const files = [...event.dataTransfer.files]
        /* On Files and Pins there is no composer, so they wait in the draft. */
        if (composer.current) composer.current.add(files)
        else act.addDraft(channel.id, { text: "", files })
      }}
    >
      <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0">
        <Header channel={channel} narrowed={narrowed} pins={pins.length} files={files.length} />
        <TabsContent value="messages" className="flex min-h-0 flex-col outline-none">
          <MessageList channel={channel} messages={messages} editing={editing} jump={jump} />
          {chat.can.send && (
            <div className="relative px-5 pb-6 max-md:px-2 max-md:pb-2">
              <Composer
                ref={composer}
                conversation={channel.id}
                channel={channel}
                label={channel.kind === "dm" ? `Message to ${name}` : `Message to #${name}`}
                placeholder={channel.kind !== "dm" ? `Message #${name}` : channel.people.length ? `Message ${name}` : "A note to yourself"}
                start={draft}
                autoFocus={moved}
                onUp={() => act.editLast(channel.id)}
                onSend={({ text, files }) => act.send({ channel: channel.id, text, files })}
              />
              <Typing ids={data.typing[channel.id]} />
            </div>
          )}
        </TabsContent>
        <TabsContent value="files" className="min-h-0 overflow-y-auto px-5 py-4 max-md:px-4">
          <FileList messages={files} empty={`Files that are shared in ${name} collect here.`} />
        </TabsContent>
        <TabsContent value="pins" className="min-h-0 overflow-y-auto px-5 py-4 max-md:px-4">
          {pins.length ? (
            <div className="flex max-w-[640px] flex-col gap-3">
              {pins.map((message) => (
                <Quoted key={message.id} message={message} onOpen={() => (setTab("messages"), act.open(channel.id, message.id))}>
                  {chat.can.pin && (
                    <button type="button" aria-label="Unpin" className={tool} onClick={() => act.pin(message)}>
                      <XIcon play="none" size={16} />
                    </button>
                  )}
                </Quoted>
              ))}
            </div>
          ) : (
            <Notice icon={<PinIcon play="none" />} title="Nothing is pinned" text="Pin a message to keep it here, where everyone in the conversation finds it." />
          )}
        </TabsContent>
      </Tabs>
      {over && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[color-mix(in_srgb,var(--page)_88%,transparent)] text-[22px] font-black animate-in duration-150 fade-in-0">
          <FileUpIcon play="mount" size={40} />
          Drop it to add it to {channel.kind === "dm" ? name : `#${name}`}
        </div>
      )}
    </section>
  )
}

function Header({ channel, narrowed, pins, files }: { channel: ChatChannel; narrowed: boolean; pins: number; files: number }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const { can } = chat
  const name = channelName(chat, channel)
  const dm = channel.kind === "dm"
  const other = dm ? chat.people.get(channel.people[0] ?? chat.me) : undefined
  const live = data.calls.some((call) => call.channel === channel.id)
  const inIt = data.inCall === channel.id
  const everyone = [...new Set([...channel.people, chat.me])]
  const square = cn(button, "size-7 rounded-[8px] border border-line text-ink hover:bg-canvas aria-expanded:bg-canvas max-md:hidden")
  const tab = "h-[37px] gap-1.5 px-2 text-[13px] font-bold max-md:h-11"
  const notify = channel.notify ?? "all"
  return (
    <header className="shrink-0 border-b border-line">
      <div className="flex h-[50px] items-center gap-2 ps-[18px] pe-3 max-md:h-[52px] max-md:ps-1">
        <button type="button" aria-label="Back to the list" onClick={act.list} className={cn(tool, "md:hidden")}>
          <ArrowLeftIcon play="none" size={20} />
        </button>
        {can.update && (
          <Tip text={channel.starred ? "Take it out of Starred" : "Star it"}>
            <button type="button" aria-label="Star" aria-pressed={!!channel.starred} onClick={() => act.update(channel.id, { starred: !channel.starred })} className={cn(square, channel.starred && "text-(--gold)")}>
              <StarIcon variant={channel.starred ? "solid" : "outline"} play="click" size={17} />
            </button>
          </Tip>
        )}
        <h1 className="min-w-0">
          <button type="button" onClick={() => (other && channel.people.length < 2 ? act.person(other.id) : act.dialog("details"))} className="flex max-w-full cursor-pointer items-center gap-1.5 rounded-[6px] px-0.5 text-[18px] font-black text-(--strong) hover:bg-canvas focus-ring max-md:h-10">
            {other ? <Face person={other} size={24} presence /> : <ChannelMark channel={channel} size={17} strong />}
            <span className="truncate">{name}</span>
          </button>
        </h1>
        {channel.topic && <p className="min-w-0 flex-[0_100_auto] truncate text-[13px] text-ink-2 max-lg:hidden">{channel.topic}</p>}
        <span className="flex-1" />
        {!dm && (
          <Tip text="Who is here">
            <button type="button" aria-label={`${everyone.length} people`} onClick={() => act.dialog("details", "people")} className={cn(boxed, "gap-2 px-1.5 pe-2 max-md:hidden", narrowed && "@max-[560px]/pane:hidden")}>
              <span className="flex">
                {everyone.slice(0, 3).map((id, n) => (
                  <span key={id} className={cn("rounded-[5px] ring-2 ring-page", n && "-ms-1")}>
                    <Face person={chat.people.get(id) ?? { id, name: "?" }} size={20} />
                  </span>
                ))}
              </span>
              {everyone.length}
            </button>
          </Tip>
        )}
        {can.call && (
          <Tip text={inIt ? "Leave the call" : live ? "Join the call" : "Start a call"} keys="⌘⇧H">
            <button type="button" data-call onClick={() => (inIt ? act.hang() : act.call(channel.id))} className={cn(boxed, (live || inIt) && "border-transparent bg-(--send) text-white hover:bg-(--send-2)", "max-md:w-10 max-md:border-0 max-md:px-0")}>
              <HeadphonesIcon play="none" size={17} />
              <span className="max-md:sr-only">{inIt ? "Leave" : live ? "Join" : "Call"}</span>
            </button>
          </Tip>
        )}
        {can.update && (
          <DropdownMenu>
            <Tip text="Notifications">
              <DropdownMenuTrigger aria-label="Notifications" className={square}>
                {notify === "none" ? <BellOffIcon play="none" size={17} /> : <BellIcon play="none" size={17} />}
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent data-density="compact" align="end" className={cn(chat.pop, menuBox)}>
              <DropdownMenuRadioGroup value={notify} onValueChange={(value) => act.update(channel.id, { notify: value as ChatChannel["notify"] })}>
                {NOTIFY.map(([value, text]) => (
                  <DropdownMenuRadioItem key={value} value={value} className={menuRow}>
                    {text}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <Tip text="Search">
          <button type="button" aria-label="Search" onClick={() => act.dialog("search")} className={square}>
            <SearchIcon play="none" size={17} />
          </button>
        </Tip>
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="More" className={cn(tool, "w-5 text-ink max-md:w-10")}>
            <MoreIcon play="none" size={18} className="rotate-90" />
          </DropdownMenuTrigger>
          <DropdownMenuContent data-density="compact" align="end" className={cn(chat.pop, menuBox)}>
            <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("details")}>
              {dm ? "Conversation details" : "Channel details"}
            </DropdownMenuItem>
            {can.update && (
              <DropdownMenuItem className={menuRow} onSelect={() => act.update(channel.id, { starred: !channel.starred })}>
                {channel.starred ? "Take it out of Starred" : "Star it"}
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className={menuRow} onSelect={() => act.copy(dm ? name : `#${name}`, "Name copied")}>
              Copy name
            </DropdownMenuItem>
            {can.leave && (
              <>
                <DropdownMenuSeparator className={menuLine} />
                <DropdownMenuItem variant="destructive" className={menuRow} onSelect={() => act.leave(channel.id)}>
                  {dm ? "Close conversation" : "Leave channel"}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <TabsList variant="line" className="gap-2 border-b-0 ps-3 [&_[data-slot=tabs-indicator]]:bg-(--tab)! max-md:ps-2">
        <TabsTrigger value="messages" className={cn(tab, "group/tab")}>
          <MessageIcon play="none" className="group-aria-selected/tab:hidden" />
          <MessageIcon variant="solid" play="none" className="hidden group-aria-selected/tab:block" />
          Messages
        </TabsTrigger>
        <TabsTrigger value="files" className={tab}>
          <FileTextIcon play="none" />
          Files{files > 0 && <span className="font-normal text-ink-2 tabular-nums">{files}</span>}
        </TabsTrigger>
        <TabsTrigger value="pins" className={tab}>
          <PinIcon play="none" />
          Pins{pins > 0 && <span className="font-normal text-ink-2 tabular-nums">{pins}</span>}
        </TabsTrigger>
      </TabsList>
    </header>
  )
}

const NOTIFY = [["all", "All new messages"], ["mentions", "Mentions only"], ["none", "Nothing, mute it"]] as const

function Typing({ ids }: { ids?: string[] }) {
  const chat = useChat()
  const names = (ids ?? NONE).filter((id) => id !== chat.me).map((id) => personName(chat, id))
  const text = names.length === 0 ? "" : names.length > 3 ? "Several people are typing" : `${joinNames(names)} ${names.length === 1 ? "is" : "are"} typing`
  return (
    <p role="status" className="absolute start-[22px] bottom-[5px] flex items-center gap-1.5 text-[11px] leading-4 text-ink-2 max-md:static max-md:min-h-4 max-md:ps-2">
      {text}
      {text && (
        <span aria-hidden className="flex gap-[3px]">
          {[0, 1, 2].map((n) => (
            <span key={n} style={{ animationDelay: `${n * 160}ms` }} className="size-1 animate-pulse rounded-full bg-ink-2 motion-reduce:animate-none" />
          ))}
        </span>
      )}
    </p>
  )
}

/** Where a row ends inside its list, wherever the list is scrolled to. */
const placeOf = (row: HTMLElement, list: HTMLElement) => row.getBoundingClientRect().bottom - list.getBoundingClientRect().top + list.scrollTop

/** How many messages a conversation starts with, and how many come with each step up. */
const STEP = 60
/** How close to the top they get, in pixels, before the next ones are drawn. */
const NEAR = 1000

/**
 * Draws a long conversation from its end, so it opens as fast as a short one. Earlier messages come
 * as they scroll up and then stay. The messages in `reach` are always drawn, with a few before them.
 */
function useEarlier(messages: ChatMessage[], reach: (string | null | undefined)[], scroller: React.RefObject<HTMLDivElement | null>) {
  /* The first one drawn. It is kept by its key, so messages that come in at either end don't move it. */
  const [first, setFirst] = React.useState<{ key?: string; at: number }>({ at: Infinity })
  let start = messages.findIndex((message) => keyOf(message) === first.key)
  if (start < 0) start = Math.max(0, Math.min(first.at, messages.length - STEP))
  for (const id of reach) {
    const at = id ? messages.findIndex((message) => message.id === id) : -1
    if (at >= 0 && at < start) start = Math.max(0, at - 20)
  }
  const drawFrom = (at: number) => setFirst({ key: keyOf(messages[at]), at })
  if (messages.length && (first.at !== start || first.key !== keyOf(messages[start]))) drawFrom(start)

  const held = React.useRef<{ row: HTMLElement; at: number; focus: boolean } | null>(null)
  function earlier() {
    const row = scroller.current!.querySelector<HTMLElement>("[data-id]")
    if (!start || held.current || !row) return
    held.current = { row, at: placeOf(row, scroller.current!), focus: !!document.activeElement?.matches("[data-earlier]") }
    /* Some browsers hold the place themselves, but not at the very top, and not all do. So only we do it here. */
    scroller.current!.style.setProperty("overflow-anchor", "none")
    drawFrom(Math.max(0, start - STEP))
  }
  /* What they were reading stays where it was. */
  React.useLayoutEffect(() => {
    const was = held.current
    if (!was) return
    held.current = null
    const list = scroller.current!
    if (was.row.isConnected) list.scrollBy({ top: placeOf(was.row, list) - was.at, behavior: "instant" })
    list.style.removeProperty("overflow-anchor")
    /* The button is far above now, or gone, so its focus goes on from the message that was under it. */
    if (was.focus) was.row.focus({ preventScroll: true })
  }, [start, scroller])
  const near = () => {
    if (start && scroller.current!.clientHeight && scroller.current!.scrollTop < NEAR) earlier()
  }
  /* When what is drawn doesn't fill a tall window, nothing scrolls, so look here too. */
  React.useLayoutEffect(near)
  return { start, drawFrom, earlier, near }
}

function MessageList({ channel, messages, editing, jump }: Editor & { channel: ChatChannel; messages: ChatMessage[] }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const { scroller, content, away, onScroll, show, toEnd } = useStick()
  useJump(scroller, jump, show)

  /* Where new began when they came in. It stays there while they read. */
  const [opened] = React.useState(() => ({ line: after(messages, data.read(channel.id)).find((message) => message.from !== chat.me)?.id, known: new Set(messages.map(keyOf)) }))
  const [cleared, setCleared] = React.useState<string | null>(null)
  const marked = data.line?.conversation === channel.id ? data.line.message : opened.line
  const line = marked === cleared ? undefined : marked
  const [seen, setSeen] = React.useState<string | undefined>()
  const [above, setAbove] = React.useState(false)
  const last = messages.at(-1)
  const days = React.useMemo(() => daysOf(messages, chat.times, line), [messages, chat.times, line])
  const { start, drawFrom, earlier, near } = useEarlier(messages, [line, jump?.id, editing], scroller)
  const threads = useSummaries(messages)
  const late = away && seen ? after(messages, seen).filter((message) => message.from !== chat.me).length : 0
  const newer = line ? messages.slice(messages.findIndex((message) => message.id === line)).filter((message) => message.from !== chat.me).length : 0
  const live = data.calls.some((call) => call.channel === channel.id) ? messages.findLast((message) => message.kind === "call")?.id : undefined

  React.useLayoutEffect(() => {
    const mark = scroller.current!.querySelector<HTMLElement>("[data-line]")
    if (!mark) return
    /* Start at what is new, with a little of what came before over it. */
    show(mark, 0.33)
    onScroll()
  }, [scroller, show, onScroll])

  /* Their own message always brings them to the end. */
  const mine = last?.from === chat.me ? keyOf(last) : undefined
  const firstMine = React.useRef(mine)
  React.useLayoutEffect(() => {
    if (mine && mine !== firstMine.current) toEnd()
    firstMine.current = mine
  }, [mine, toEnd])

  const lastId = last?.id
  React.useEffect(() => {
    if (!lastId) return
    const read = () => {
      if (!away && document.visibilityState === "visible") act.read(channel.id, lastId)
    }
    read()
    document.addEventListener("visibilitychange", read)
    return () => document.removeEventListener("visibilitychange", read)
  }, [act, away, channel.id, lastId])

  function scrolled() {
    near()
    if (onScroll()) setSeen(undefined)
    else if (!away) setSeen(last?.id)
    const mark = scroller.current!.querySelector("[data-line]")
    setAbove(!!mark && mark.getBoundingClientRect().top < scroller.current!.getBoundingClientRect().top)
  }
  const goTo = (day: string) => {
    const at = days.find((item) => item.key === day)?.at ?? 0
    if (at < start) flushSync(() => drawFrom(at))
    const section = scroller.current!.querySelector<HTMLElement>(`[data-day="${day}"]`)
    if (!section) return
    show(section, 0)
    onScroll()
    section.querySelector("button")?.focus({ preventScroll: true })
  }
  const drawAll = () => {
    if (!start) return
    flushSync(() => drawFrom(0))
    show(content.current!, 0)
  }
  const readAll = () => {
    if (lastId) act.read(channel.id, lastId)
    setCleared(line ?? null)
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={scroller}
        data-area-start
        tabIndex={0}
        role="region"
        aria-label={`Messages in ${channelName(chat, channel)}`}
        onScroll={scrolled}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !event.shiftKey && line && !(event.target as HTMLElement).isContentEditable) readAll()
          moveInList(event, drawAll)
        }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus-ring-inset"
      >
        <div ref={content} className="flex min-h-full flex-col justify-end pb-[17px] max-md:pb-2">
          {start ? (
            <button type="button" data-earlier onClick={earlier} className={cn(linkText, "mx-auto my-3 text-[13px] max-md:h-10")}>
              Show earlier messages
            </button>
          ) : (
            <Intro channel={channel} />
          )}
          {days.filter((day) => day.at + day.rows.length > start).map((day) => (
            <section key={day.key} data-day={day.key} className="relative">
              <div className="relative z-10 pt-3" />
              <DayLine day={day.key} days={days} onGo={goTo} onEnd={() => (toEnd(), scroller.current!.focus({ preventScroll: true }))} fresh={!!line && day.rows[0].message.id === line} />
              {day.rows[0].message.id === line && <span data-line className="absolute top-0" />}
              <div role="list" aria-label={chat.times.dayName(day.key, chat.now)}>
                {day.rows.slice(Math.max(0, start - day.at)).map(({ message, joined }) => (
                  <React.Fragment key={keyOf(message)}>
                    {message.id === line && message !== day.rows[0].message && <NewLine />}
                    <Row
                      message={message}
                      joined={joined}
                      thread={threads.get(message.id)}
                      editing={editing === message.id}
                      saved={data.saved.get(message.id)}
                      waiting={data.waiting.get(message.id)}
                      live={live === message.id}
                      fresh={!opened.known.has(keyOf(message))}
                    />
                  </React.Fragment>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      {line && above && (
        <div className="absolute inset-x-0 top-2 z-20 mx-auto flex h-8 w-fit items-center rounded-full bg-(--pick) text-[13px] font-bold text-white shadow-(--elev-pop) animate-in duration-200 fade-in-0 slide-in-from-top-2 motion-reduce:animate-none">
          <button type="button" onClick={() => scroller.current!.querySelector("[data-line]")?.scrollIntoView({ block: "center" })} className="flex h-full cursor-pointer items-center gap-1.5 rounded-s-full ps-4 pe-2 focus-ring max-md:h-10">
            <ArrowUpIcon play="none" size={14} />
            {newer === 1 ? "1 new message" : `${newer} new messages`}
          </button>
          <button type="button" onClick={readAll} className="h-full cursor-pointer rounded-e-full border-s border-white/30 ps-2 pe-4 focus-ring max-md:h-10">
            Mark as read
          </button>
        </div>
      )}
      {away && (
        <button type="button" onClick={toEnd} className={cn("absolute inset-x-0 bottom-3 z-10 mx-auto flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-bold shadow-(--elev-pop) focus-ring animate-in duration-200 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none max-md:h-10", late ? "bg-(--pick) text-white" : "bg-(--surface) text-ink")}>
          <ArrowDownIcon play="none" size={14} />
          {late ? (late === 1 ? "1 new message" : `${late} new messages`) : "Latest messages"}
        </button>
      )}
      <Spoken messages={messages} known={opened.known} />
    </div>
  )
}

/** Reads a message out when it comes in. */
function Spoken({ messages, known }: { messages: ChatMessage[]; known: Set<string> }) {
  const chat = useChat()
  const last = messages.at(-1)
  return (
    <p role="status" className="sr-only">
      {last && last.from !== chat.me && !known.has(keyOf(last)) && `${personName(chat, last.from)}: ${previewOf(last, chat)}`}
    </p>
  )
}

function useSummaries(messages: ChatMessage[]) {
  const data = useData()
  const { me } = useChat()
  const { inThread, read } = data
  return React.useMemo(() => {
    const all = new Map<string, Summary>()
    for (const { id } of messages) {
      const replies = inThread.get(id)
      if (replies?.length) all.set(id, { count: replies.length, last: replies.at(-1)!.at, people: [...new Set(replies.map((reply) => reply.from))], fresh: newReplies(replies, read(id), me).length > 0 })
    }
    return all
  }, [messages, inThread, read, me])
}

function DayLine({ day, days, fresh, onGo, onEnd }: { day: string; days: Day[]; fresh: boolean; onGo: (day: string) => void; onEnd: () => void }) {
  const chat = useChat()
  /* The menu gives the focus back when it closes, which scrolls to where it was opened. So go after that. */
  const go = React.useRef<(() => void) | null>(null)
  return (
    <>
      <span aria-hidden className={cn("absolute inset-x-0 top-[26px] border-t", fresh ? "border-(--mark)" : "border-line")}>
        {fresh && <span className="absolute end-2 -top-[11px] bg-page px-1.5 text-[13px] leading-5 font-bold text-(--danger-ink)">New</span>}
      </span>
      <div className="pointer-events-none sticky top-[5px] z-10 mb-1.5 flex h-[29px] justify-center">
        <DropdownMenu>
          <DropdownMenuTrigger className="pointer-events-auto flex cursor-pointer items-center gap-1.5 rounded-full bg-page ps-4 pe-3 text-[13px] font-bold shadow-[0_0_0_1px_var(--line),0_1px_3px_rgb(0_0_0/0.06)] hover:bg-canvas focus-ring">
            {chat.times.dayName(day, chat.now)}
            <ChevronDownIcon play="none" size={12} />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            data-density="compact"
            align="center"
            className={cn(chat.pop, menuBox)}
            onCloseAutoFocus={(event) => {
              if (!go.current) return
              event.preventDefault()
              go.current()
              go.current = null
            }}
          >
            <DropdownMenuLabel className="px-6 pb-1 text-[13px] text-ink-2">Jump to</DropdownMenuLabel>
            <DropdownMenuItem className={menuRow} onSelect={() => void (go.current = onEnd)}>
              The latest message
            </DropdownMenuItem>
            {days
              .slice(-8)
              .reverse()
              .map((item) => (
                <DropdownMenuItem key={item.key} className={menuRow} onSelect={() => void (go.current = () => onGo(item.key))}>
                  {chat.times.dayName(item.key, chat.now)}
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  )
}

function NewLine() {
  return (
    <div data-line role="listitem" className="relative h-0">
      <span className="absolute inset-x-0 top-0 border-t border-(--mark)" />
      <span className="absolute end-2 -top-[11px] z-[1] bg-page px-1.5 text-[13px] leading-5 font-bold text-(--danger-ink)">
        New<span className="sr-only"> messages</span>
      </span>
    </div>
  )
}

/** The top of a conversation, over its first message. */
function Intro({ channel }: { channel: ChatChannel }) {
  const chat = useChat()
  const act = useAct()
  if (channel.kind === "dm") {
    const other = chat.people.get(channel.people[0] ?? chat.me)
    if (!other) return null
    const alone = !channel.people.length
    return (
      <div className="px-5 pt-10 pb-4 max-md:px-4">
        <div className="flex items-center gap-3">
          <Face person={other} size={102} />
          <p className="flex items-center gap-2.5 text-[18px] font-bold">
            {channelName(chat, channel)}
            <Presence person={other} />
          </p>
        </div>
        <p className="mt-4 text-ink-2">
          {alone ? "This space is only yours. Keep notes, links and drafts here." : <>This conversation is between {channel.people.map((id, n) => (<React.Fragment key={id}>{n > 0 && " and "}<button type="button" onClick={() => act.person(id)} className="cursor-pointer rounded-[3px] bg-(--chip) px-[2px] text-(--link) focus-ring">@{personName(chat, id)}</button></React.Fragment>))} and you.</>}
        </p>
        {!alone && (
          <Button variant="outline" className={cn(outline, "mt-3")} onClick={() => act.person(other.id)}>
            View profile
          </Button>
        )}
      </div>
    )
  }
  return (
    <div className="px-5 pt-10 pb-3 max-md:px-4">
      <h2 className="flex items-center gap-1.5 text-[26px] leading-8 font-black text-(--strong)">
        <ChannelMark channel={channel} size={24} strong />
        {channel.name}
      </h2>
      <p className="mt-2 max-w-[640px] text-ink-2">
        {channel.createdBy && `${channel.createdBy === chat.me ? "You" : personName(chat, channel.createdBy)} made this channel${channel.createdAt ? ` on ${chat.times.date(channel.createdAt)}` : ""}. `}
        This is where #{channel.name} starts. {channel.about}
      </p>
      {chat.can.update && (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="outline" className={outline} onClick={() => act.dialog("details", "people")}>
            <UserPlusIcon play="none" size={17} />
            Add people
          </Button>
          {!channel.about && (
            <Button variant="outline" className={outline} onClick={() => act.dialog("details")}>
              <PencilIcon play="none" size={17} />
              Say what it is for
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

/* --------------------------------------------------- Thread and profile */

/** The pane on the right. It stands beside the conversation, or over it when there is no room. */
function Side({ label, title, about, children }: { label: string; title: string; about?: React.ReactNode; children: React.ReactNode }) {
  const act = useAct()
  useReturn(true)
  return (
    <aside
      data-area
      data-pane
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented && !(event.target as HTMLElement).closest("[role=dialog]")) act.thread(null)
      }}
      className="z-20 flex w-[430px] shrink-0 flex-col bg-page shadow-[-4px_0_10px_rgb(0_0_0/0.06),-1px_0_0_var(--line-soft)] animate-in duration-200 fade-in-0 slide-in-from-right-4 motion-reduce:animate-none max-[1180px]:absolute max-[1180px]:inset-y-0 max-[1180px]:end-0 max-[1180px]:max-w-full max-[1180px]:shadow-[-8px_0_24px_rgb(0_0_0/0.16)] max-md:inset-0 max-md:w-full max-md:rounded-t-[14px] rtl:slide-in-from-left-4"
    >
      <div className="flex h-[50px] shrink-0 items-center gap-2 ps-4 pe-[14px] max-md:h-[52px] max-md:ps-1">
        <button type="button" aria-label="Back" onClick={() => act.thread(null)} className={cn(tool, "md:hidden")}>
          <ArrowLeftIcon play="none" size={20} />
        </button>
        <h2 className="text-[18px] font-black text-(--strong)">{title}</h2>
        {about}
        <span className="flex-1" />
        <Tip text="Close" keys="Esc">
          <button type="button" aria-label="Close" onClick={() => act.thread(null)} className={cn(tool, "max-md:hidden")}>
            <XIcon play="none" size={18} />
          </button>
        </Tip>
      </div>
      {children}
    </aside>
  )
}

function Thread({ parent, editing, jump }: Editor & { parent: ChatMessage }) {
  const chat = useChat()
  const act = useAct()
  const channel = chat.channels.get(parent.channel)
  if (!channel) return null
  return (
    <Side
      label="Thread"
      title="Thread"
      about={
        <button type="button" onClick={() => act.open(channel.id, parent.id)} className="cursor-pointer truncate rounded-[3px] pt-0.5 text-[13px] text-ink-2 hover:underline focus-ring">
          {channel.kind === "dm" ? channelName(chat, channel) : `#${channel.name}`}
        </button>
      }
    >
      <ThreadBody parent={parent} channel={channel} editing={editing} jump={jump} autoFocus />
    </Side>
  )
}

function ThreadBody({ parent, channel, editing, jump, autoFocus = false, inCard = false }: Editor & { parent: ChatMessage; channel: ChatChannel; autoFocus?: boolean; inCard?: boolean }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const replies = data.inThread.get(parent.id) ?? NONE
  const { scroller, content, onScroll, show } = useStick()
  useJump(scroller, jump, show)
  const [opened] = React.useState(() => ({ line: newReplies(replies, data.read(parent.id), chat.me)[0]?.id, known: new Set(replies.map(keyOf)) }))
  const [all, setAll] = React.useState(!inCard || replies.length < 4)
  const lastId = replies.at(-1)?.id
  React.useEffect(() => {
    if (lastId) act.read(parent.id, lastId)
  }, [act, lastId, parent.id])
  const row = (message: ChatMessage, joined = false) => (
    <Row
      key={keyOf(message)}
      message={message}
      joined={joined}
      inThread
      editing={editing === message.id}
      saved={data.saved.get(message.id)}
      waiting={data.waiting.get(message.id)}
      fresh={message !== parent && !opened.known.has(keyOf(message))}
    />
  )
  const shown = all ? replies : replies.slice(-2)
  return (
    <>
      <div ref={scroller} {...(!inCard && { "data-area-start": true, tabIndex: 0, role: "region", "aria-label": "Replies" })} onScroll={onScroll} onKeyDown={(event) => moveInList(event)} className={cn(!inCard && "min-h-0 overflow-y-auto overscroll-contain focus-ring-inset")}>
        <div ref={content} className="pt-3 pb-1">
          <div role="list" aria-label="First message" className="[&>[data-id]]:px-4">
            {row(parent)}
          </div>
          {replies.length > 0 && (
            <p className="my-1.5 flex items-center gap-3 px-4 text-[13px] text-ink-2">
              {!all ? (
                <button type="button" className={cn(linkText, "max-md:h-10")} onClick={() => setAll(true)}>
                  Show {replies.length - 2} more {replies.length === 3 ? "reply" : "replies"}
                </button>
              ) : replies.length === 1 ? (
                "1 reply"
              ) : (
                `${replies.length} replies`
              )}
              <span aria-hidden className="h-px flex-1 bg-line" />
            </p>
          )}
          {shown.length > 0 && (
            <div role="list" aria-label="Replies" className="[&>[data-id]]:px-4">
              {shown.map((reply, n) => {
                const before = shown[n - 1]
                return (
                  <React.Fragment key={keyOf(reply)}>
                    {reply.id === opened.line && <NewLine />}
                    {row(reply, !!before && reply.id !== opened.line && before.from === reply.from && Date.parse(reply.at) - Date.parse(before.at) < TOGETHER * 60000)}
                  </React.Fragment>
                )
              })}
            </div>
          )}
        </div>
      </div>
      {chat.can.send && (
        <div className="relative px-4 pt-1 pb-6 max-md:px-2 max-md:pb-2">
          <Composer
            conversation={parent.id}
            channel={channel}
            label="Reply in the thread"
            placeholder="Reply"
            start={data.drafts[parent.id] ?? ""}
            mode="thread"
            autoFocus={autoFocus}
            onUp={() => act.editLast(channel.id, parent.id)}
            onSend={({ text, files }, alsoInChannel) => act.send({ channel: channel.id, text, files, replyTo: parent.id, ...(alsoInChannel && { alsoInChannel }) })}
          />
          <Typing ids={data.typing[parent.id]} />
        </div>
      )}
      {!inCard && <Spoken messages={replies} known={opened.known} />}
    </>
  )
}

function Profile({ person }: { person: ChatPerson }) {
  const chat = useChat()
  const act = useAct()
  const mine = person.id === chat.me
  const dm = [...chat.channels.values()].find((channel) => channel.kind === "dm" && (mine ? !channel.people.length : channel.people.length === 1 && channel.people[0] === person.id))
  const row = "flex items-center gap-3 px-4 py-1.5"
  const round = "flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-fill text-ink-2"
  return (
    <Side label={`Profile of ${person.name}`} title="Profile">
      <div tabIndex={0} data-area-start role="region" aria-label="About them" className="min-h-0 flex-1 overflow-y-auto pb-6 focus-ring-inset">
        <div className="flex justify-center px-4 pt-3 pb-4">
          <Face person={person} size={256} />
        </div>
        <div className="px-4">
          <h3 className="flex items-center gap-2 text-[22px] leading-[30px] font-black text-(--strong)">
            {person.name}
            <Presence person={person} />
          </h3>
          {person.title && <p className="text-[18px] leading-[26px]">{person.title}</p>}
        </div>
        <div className="mt-3 flex flex-col text-[15px]">
          {person.status && (
            <p className={row}>
              <span className="w-[18px] text-center text-[17px]">{person.status.emoji}</span>
              {person.status.text}
            </p>
          )}
          {person.timeZone && (
            <p className={row}>
              <ClockIcon play="none" size={18} className="text-ink-2" />
              {chat.times.there(chat.now, person.timeZone)} local time
            </p>
          )}
        </div>
        <div className="mt-3 flex gap-2 px-4">
          {(dm || chat.can.create) && (
            <Button variant="outline" className={cn(outline, "flex-1")} onClick={() => act.openPerson(person.id)}>
              <MessageIcon play="none" size={17} />
              Message
            </Button>
          )}
          {!mine && dm && chat.can.call && (
            <Button variant="outline" className={cn(outline, "flex-1")} onClick={() => (act.open(dm.id), act.call(dm.id))}>
              <HeadphonesIcon play="none" size={17} />
              Call
            </Button>
          )}
          {mine && chat.can.status && (
            <Button variant="outline" className={cn(outline, "flex-1")} onClick={() => act.dialog("status")}>
              <SmileIcon play="none" size={17} />
              Set a status
            </Button>
          )}
        </div>
        {(person.email || person.phone) && (
          <section className="mt-5 border-t border-line pt-4">
            <h4 className="px-4 pb-1 font-black">Contact</h4>
            {person.email && (
              <div className={row}>
                <span className={round}>
                  <MailIcon play="none" size={18} />
                </span>
                <span className="min-w-0 text-[13px] leading-[18px]">
                  <b className="block font-bold text-ink-2">Email</b>
                  <a className={cn(linkText, "text-[15px] select-text")} href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                </span>
              </div>
            )}
            {person.phone && (
              <div className={row}>
                <span className={round}>
                  <PhoneIcon play="none" size={18} />
                </span>
                <span className="min-w-0 text-[13px] leading-[18px]">
                  <b className="block font-bold text-ink-2">Phone</b>
                  <a className={cn(linkText, "text-[15px] select-text")} href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}>
                    {person.phone}
                  </a>
                </span>
              </div>
            )}
          </section>
        )}
      </div>
    </Side>
  )
}

/* --------------------------------------------------------- The frame */

function TopBar({ trail, place, appName }: { trail: { places: Place[]; at: number }; place: Place; appName: string }) {
  const chat = useChat()
  const act = useAct()
  const each = cn(onFrame, "size-[28px] rounded-[6px] text-(--side-strong) disabled:pointer-events-none disabled:opacity-40")
  const recent = [...new Set(trail.places.slice(0, trail.at).reverse().flatMap((item) => (item.view === "home" && item.channel) || NONE))].slice(0, 8)
  return (
    <header className="relative flex h-10 shrink-0 items-center text-[15px] max-md:hidden">
      <span className="sr-only">{appName}</span>
      <div className="flex w-[332px] shrink-0 justify-end gap-[5px] max-xl:w-[268px] max-lg:w-[228px] xl:ms-[74px] max-xl:ms-[74px]">
        <Tip text="Back">
          <button type="button" aria-label="Back" disabled={!trail.at} onClick={() => act.step(-1)} className={each}>
            <ArrowLeftIcon play="none" size={18} className="rtl:-scale-x-100" />
          </button>
        </Tip>
        <Tip text="Forward">
          <button type="button" aria-label="Forward" disabled={trail.at === trail.places.length - 1} onClick={() => act.step(1)} className={each}>
            <ArrowRightIcon play="none" size={18} className="rtl:-scale-x-100" />
          </button>
        </Tip>
        <DropdownMenu>
          <Tip text="Recent">
            <DropdownMenuTrigger aria-label="Recent" className={each}>
              <ClockIcon play="none" size={19} />
            </DropdownMenuTrigger>
          </Tip>
          <DropdownMenuContent data-density="compact" className={cn(chat.pop, menuBox)}>
            <DropdownMenuLabel className="px-6 pb-1 text-[13px] text-ink-2">Recent</DropdownMenuLabel>
            {!recent.length && <p className="px-6 py-1 text-[15px] text-ink-2">What you open shows here.</p>}
            {recent.map((id) => {
              const channel = chat.channels.get(id)
              return (
                channel && (
                  <DropdownMenuItem key={id} className={menuRow} onSelect={() => act.open(id)}>
                    <ChannelMark channel={channel} />
                    {channelName(chat, channel)}
                  </DropdownMenuItem>
                )
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <button
        type="button"
        onClick={() => act.dialog("search")}
        className="ms-2 flex h-7 min-w-0 max-w-[679px] flex-1 cursor-pointer items-center gap-2.5 rounded-[8px] bg-[color-mix(in_srgb,var(--side-strong)_25%,transparent)] px-3 text-start text-[13px] text-(--side-strong) hover:bg-[color-mix(in_srgb,var(--side-strong)_32%,transparent)] focus-ring focus-visible:outline-(--side-strong)!"
      >
        <SearchIcon play="none" size={15} className="shrink-0" />
        <span className="truncate">{place.view === "search" && place.query ? `Search: ${place.query}` : "Search messages, files and people"}</span>
      </button>
      {place.view === "search" && (
        <Tip text="Leave the search">
          <button type="button" aria-label="Leave the search" onClick={() => act.go("home")} className={cn(each, "-ms-7")}>
            <XIcon play="none" size={16} />
          </button>
        </Tip>
      )}
      <Tip text="Keyboard shortcuts" keys="⌘/">
        <button type="button" aria-label="Keyboard shortcuts" onClick={() => act.dialog("shortcuts")} className={cn(each, "ms-auto me-2")}>
          <CircleHelpIcon play="none" size={19} />
        </button>
      </Tip>
    </header>
  )
}

const PLACES = [
  ["home", "Home", HomeIcon],
  ["dms", "DMs", MessageIcon],
  ["activity", "Activity", BellIcon],
  ["files", "Files", FileTextIcon],
  ["later", "Later", BookmarkIcon],
] as const

/** How many need them, for the badges. */
function useCounts() {
  const chat = useChat()
  const { unread, inThread, byId, read } = useData()
  return React.useMemo(() => {
    let dms = 0
    let mentions = 0
    for (const [id, count] of unread) {
      if (chat.channels.get(id)?.kind === "dm") dms += count.mentions
      else mentions += count.mentions
    }
    let threads = 0
    for (const [id, replies] of inThread) if (isMyThread(byId.get(id), replies, chat.me) && newReplies(replies, read(id), chat.me).length) threads += 1
    return { dms, activity: mentions + threads, threads }
  }, [chat.channels, chat.me, unread, inThread, byId, read])
}

function Rail({ view, workspace, logo }: { view: PlumChatView; workspace: string; logo?: React.ReactNode }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const counts = useCounts()
  const me = chat.people.get(chat.me)
  const at = view === "dms" || view === "activity" || view === "files" || view === "later" ? view : "home"
  const round = cn(onFrame, "size-9 rounded-full bg-(--tile) text-(--side-strong) hover:bg-(--tile) hover:brightness-125")
  return (
    <nav data-area aria-label={workspace} className="flex w-[70px] shrink-0 flex-col items-center pt-2 pb-[23px] max-md:hidden">
      <WorkspaceMenu workspace={workspace} className={cn(button, "size-9 rounded-[8px] bg-(--night) text-[18px] font-black text-white focus-visible:outline-(--side-strong)!")}>
        {logo ?? initials(workspace).slice(0, 1)}
      </WorkspaceMenu>
      <div className="mt-[25px] flex min-h-0 flex-col items-center gap-[10px] overflow-y-auto [scrollbar-width:none]">
        {PLACES.map(([value, name, PlaceIcon]) => {
          const on = at === value
          const count = value === "dms" ? counts.dms : value === "activity" ? counts.activity : 0
          return (
            <button key={value} type="button" data-area-start={on || undefined} aria-current={on ? "page" : undefined} onClick={() => act.go(value)} className="group/place relative flex h-[58px] w-[62px] shrink-0 cursor-pointer flex-col items-center rounded-[8px] text-[11px] font-bold text-(--side-strong) focus-ring-inset focus-visible:outline-(--side-strong)!">
              <span className={cn("flex size-9 items-center justify-center rounded-[8px] group-hover/place:bg-(--tile)", on && "bg-(--tile)")}>
                <PlaceIcon variant={on ? "solid" : "outline"} play="none" size={19} className="transition-transform duration-150 group-hover/place:scale-110 motion-reduce:transition-none" />
              </span>
              <span className="mt-[2px] leading-4">{name}</span>
              {count > 0 && <Badge className="absolute -top-px end-1.5">{count}</Badge>}
            </button>
          )
        })}
      </div>
      <span className="flex-1" />
      <div className="flex flex-col items-center gap-[15px]">
        {chat.can.send && (
          <DropdownMenu>
            <Tip text="Create" side="right">
              <DropdownMenuTrigger aria-label="Create" className={round}>
                <PlusIcon play="none" size={18} />
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent data-density="compact" side="right" align="end" className={cn(chat.pop, menuBox)}>
              <DropdownMenuItem className={menuRow} onSelect={() => act.go("new")}>
                <SquarePenIcon play="none" />
                New message
              </DropdownMenuItem>
              {chat.can.create && (
                <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("create")}>
                  <HashIcon play="none" />
                  New channel
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {chat.can.pause && (
          <DropdownMenu>
            <Tip text={data.paused ? "Notifications are off" : "Pause notifications"} side="right">
              <DropdownMenuTrigger aria-label="Pause notifications" className={round}>
                <MoonIcon variant={data.paused ? "solid" : "outline"} play="none" size={18} />
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent data-density="compact" side="right" align="end" className={cn(chat.pop, menuBox)}>
              <PauseRows />
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {me && (
          <MeMenu side="right" className={cn(button, "mt-px size-9 rounded-[8px] focus-visible:outline-(--side-strong)!")}>
            <Face person={me} size={36} presence="frame" />
          </MeMenu>
        )}
      </div>
    </nav>
  )
}

function PauseRows() {
  const chat = useChat()
  const act = useAct()
  const { paused } = useData()
  return (
    <>
      <DropdownMenuLabel className="px-6 pb-1 text-[13px] text-ink-2">{paused ? `Off until ${chat.times.soon(paused, chat.now)}` : "Pause notifications"}</DropdownMenuLabel>
      {paused && (
        <DropdownMenuItem className={menuRow} onSelect={() => act.pause(null)}>
          Turn them on again
        </DropdownMenuItem>
      )}
      {chat.times.pause(chat.now).map((time) => (
        <DropdownMenuItem key={time.name} className={menuRow} onSelect={() => act.pause(time.at)}>
          {time.name}
        </DropdownMenuItem>
      ))}
    </>
  )
}

function MeMenu({ side, align = "end", className, children }: { side: "right" | "bottom" | "top"; align?: "start" | "end"; className: string; children: React.ReactNode }) {
  const chat = useChat()
  const act = useAct()
  const { can } = chat
  const me = chat.people.get(chat.me)!
  const away = me.presence === "away"
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`You, ${me.name}`} className={className}>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent data-density="compact" side={side} align={align} className={cn(chat.pop, menuBox, "w-[300px]")}>
        <div className="flex items-center gap-2 px-6 pt-2 pb-3">
          <Face person={me} size={36} />
          <span className="min-w-0 leading-[18px]">
            <b className="block truncate font-black">{me.name}</b>
            <span className="flex items-center gap-1.5 text-[13px] text-ink-2">
              <Presence person={me} />
              {away ? "Away" : "Active"}
            </span>
          </span>
        </div>
        {can.status && (
          <DropdownMenuItem onSelect={() => act.dialog("status")} className="mx-6 mb-2 min-h-9 gap-2 rounded-[8px] border border-line bg-page px-3 text-[15px] text-ink-2 focus:bg-fill max-md:h-11">
            {me.status ? (
              <>
                <span className="text-[17px]">{me.status.emoji}</span>
                <span className="truncate text-ink">{me.status.text}</span>
              </>
            ) : (
              <>
                <SmileIcon play="none" />
                Update your status
              </>
            )}
          </DropdownMenuItem>
        )}
        {can.presence && (
          <DropdownMenuItem className={menuRow} onSelect={() => act.presence(away ? "active" : "away")}>
            Set yourself as {away ? "active" : "away"}
          </DropdownMenuItem>
        )}
        {can.pause && (
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className={menuRow}>Pause notifications</DropdownMenuSubTrigger>
            <DropdownMenuSubContent data-density="compact" className={cn(chat.pop, menuBox)}>
              <PauseRows />
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        )}
        <DropdownMenuSeparator className={menuLine} />
        <DropdownMenuItem className={menuRow} onSelect={() => act.person(me.id)}>
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("settings")}>
          Preferences
        </DropdownMenuItem>
        {can.signOut && (
          <>
            <DropdownMenuSeparator className={menuLine} />
            <DropdownMenuItem className={menuRow} onSelect={act.signOut}>
              Sign out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function WorkspaceMenu({ workspace, className, children }: { workspace: string; className: string; children: React.ReactNode }) {
  const chat = useChat()
  const act = useAct()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`${workspace} menu`} className={className}>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent data-density="compact" className={cn(chat.pop, menuBox, "w-[280px]")}>
        <DropdownMenuLabel className="px-6 pb-2 text-[15px] leading-5 font-black text-ink">
          {workspace}
          <span className="block text-[13px] font-normal text-ink-2">{chat.people.size === 1 ? "1 person" : `${chat.people.size} people`}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className={cn(menuLine, "mt-0")} />
        {chat.can.create && (
          <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("create")}>
            Create a channel
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("settings")}>
          Preferences
        </DropdownMenuItem>
        <DropdownMenuItem className={menuRow} onSelect={() => act.dialog("shortcuts")}>
          Keyboard shortcuts<DropdownMenuShortcut className={menuKey}>⌘/</DropdownMenuShortcut>
        </DropdownMenuItem>
        {chat.can.signOut && (
          <>
            <DropdownMenuSeparator className={menuLine} />
            <DropdownMenuItem className={menuRow} onSelect={act.signOut}>
              Sign out of {workspace}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function PhoneBar({ view, hidden }: { view: PlumChatView; hidden: boolean }) {
  const act = useAct()
  const counts = useCounts()
  return (
    <nav aria-label="Main" className={cn("flex shrink-0 justify-around border-t border-line bg-page pb-[env(safe-area-inset-bottom)] text-[11px] md:hidden", hidden && "hidden")}>
      {PLACES.map(([value, name, PlaceIcon]) => {
        const on = view === value
        const count = value === "dms" ? counts.dms : value === "activity" ? counts.activity : 0
        return (
          <button key={value} type="button" aria-current={on ? "page" : undefined} onClick={() => act.go(value)} className={cn("relative flex h-[54px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 focus-ring-inset", on ? "font-bold text-(--strong)" : "text-ink-2")}>
            <PlaceIcon variant={on ? "solid" : "outline"} play="none" size={21} />
            {name}
            {count > 0 && <Badge className="absolute top-1 start-1/2 ms-1 bg-(--mark) text-white dark:text-(--mark-ink-dark)">{count}</Badge>}
          </button>
        )
      })}
    </nav>
  )
}

function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-(--count) px-[5px] text-[12px] leading-none font-bold text-(--count-ink) tabular-nums", className)}>{children}</span>
}

/* ----------------------------------------------- The list beside it all */

/** The box a list on the frame stands in. On a phone it is a white page under a coloured top. */
const panel = "flex min-h-0 w-full flex-col bg-(--side) text-(--side-ink) max-md:bg-transparent"
/** On a phone the rows stand on the page and not on the frame, so they take its colours. */
const onPhone =
  "max-md:rounded-t-[14px] max-md:bg-page max-md:text-(--side-ink) max-md:[--count-ink:#ffffff] max-md:dark:[--count-ink:#1a1d21] max-md:[--count:var(--mark)] max-md:[--side-hover:var(--fill)] max-md:[--side-ink:var(--ink-2)] max-md:[--side-line:var(--line)] max-md:[--side-on-ink:var(--ink)] max-md:[--side-on:var(--fill)] max-md:[--side-strong:var(--strong)] max-md:[--side:var(--page)] max-md:[--tile:var(--fill)]"
const sideField = "h-7 rounded-[6px] border border-[color-mix(in_srgb,var(--side-strong)_30%,transparent)] bg-[color-mix(in_srgb,var(--side-strong)_10%,transparent)] text-[16px] text-(--side-strong) placeholder:text-(--side-ink) hover:border-[color-mix(in_srgb,var(--side-strong)_45%,transparent)] focus-visible:outline-(--side-strong) max-md:h-10 md:text-[15px]"
const sideRow =
  "group/row relative mx-2 flex h-7 w-[calc(100%-16px)] cursor-pointer items-center gap-2 rounded-[6px] text-start text-[15px] leading-7 hover:bg-(--side-hover) focus-ring-inset focus-visible:outline-(--side-strong)! aria-[current=true]:bg-(--side-on) aria-[current=true]:text-(--side-on-ink) max-md:h-11"

type Section = { id: string; name: string; rooms: ChatChannel[] }
function sectionsOf(channels: ChatChannel[], people: Map<string, ChatPerson>, me: string): Section[] {
  const names = { people, me, channels: new Map() }
  const byName = (rooms: ChatChannel[]) => rooms.map((room) => ({ room, name: channelName(names, room).toLowerCase() })).sort((a, b) => a.name.localeCompare(b.name)).map((item) => item.room)
  const rest = channels.filter((room) => !room.starred)
  return [
    { id: "starred", name: "Starred", rooms: byName(channels.filter((room) => room.starred)) },
    { id: "channels", name: "Channels", rooms: byName(rest.filter((room) => room.kind !== "dm")) },
    { id: "dms", name: "Direct messages", rooms: rest.filter((room) => room.kind === "dm") },
  ]
}

function PanelTop({ title, children, field }: { title: React.ReactNode; children?: React.ReactNode; field?: React.ReactNode }) {
  return (
    <div className="shrink-0">
      <div className="flex h-[50px] items-center gap-1 ps-3 pe-[13px]">
        {title}
        <span className="flex-1" />
        {children}
      </div>
      {field && <div className="px-2 pb-3 max-md:px-3">{field}</div>}
    </div>
  )
}

function Sidebar({ workspace, place, channel, loading }: { workspace: string; place: Place; channel?: ChatChannel; loading: boolean }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const counts = useCounts()
  const { can } = chat
  const me = chat.people.get(chat.me)
  const [find, setFind] = React.useState("")
  const [folded, setFolded] = React.useState<string[]>(NONE)
  const words = find.trim().toLowerCase()
  const sections = React.useMemo(() => sectionsOf([...chat.channels.values()], chat.people, chat.me), [chat.channels, chat.people, chat.me])
  const found = sections.flatMap((section) => section.rooms).filter((room) => channelName(chat, room).toLowerCase().includes(words))
  /* People who are not in a conversation yet can be found too. */
  const strangers = words && can.create ? [...chat.people.values()].filter((person) => person.name.toLowerCase().includes(words) && !found.some((room) => room.kind === "dm" && channelName(chat, room) === person.name)) : NONE
  const at = place.view === "home" ? channel?.id : undefined
  const waiting = Object.keys(data.drafts).length + data.scheduled.length
  const row = (room: ChatChannel, inSection = true) => <RoomRow key={room.id} room={room} on={room.id === at} unread={data.unread.get(room.id)} draft={!!data.drafts[room.id]} live={data.calls.some((call) => call.channel === room.id)} inSection={inSection} />

  return (
    <nav aria-label="Conversations" className={cn(panel, "w-[344px] max-xl:w-[280px] max-lg:w-[240px] max-md:w-full")}>
      <PanelTop
        title={
          <WorkspaceMenu workspace={workspace} className={cn(onFrame, "h-8 min-w-0 gap-1.5 rounded-[6px] px-1 text-[18px] font-black text-(--side-strong) max-md:h-10")}>
            <span className="truncate">{workspace}</span>
            <ChevronDownIcon play="none" size={13} className="shrink-0" />
          </WorkspaceMenu>
        }
        field={
          <Input
            aria-label="Find a conversation"
            placeholder="Find a conversation"
            value={find}
            onChange={(event) => setFind(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setFind("")
              if (event.key === "Enter" && found[0]) {
                act.open(found[0].id)
                setFind("")
              }
              if (event.key === "ArrowDown") {
                event.preventDefault()
                event.currentTarget.closest("nav")?.querySelector<HTMLElement>("[data-side]")?.focus()
              }
            }}
            className={cn(sideField, "px-[10px]")}
          />
        }
      >
        <Tip text="Preferences">
          <button type="button" aria-label="Preferences" onClick={() => act.dialog("settings")} className={cn(onFrame, "size-8 rounded-[6px] text-(--side-strong) max-md:size-10")}>
            <SettingsIcon play="none" size={18} />
          </button>
        </Tip>
        {can.send && (
          <Tip text="New message">
            <button type="button" aria-label="New message" onClick={() => act.go("new")} className={cn(onFrame, "ms-[3px] size-8 rounded-[6px] text-(--side-strong) max-md:size-10")}>
              <SquarePenIcon play="none" size={18} />
            </button>
          </Tip>
        )}
        {me && (
          <MeMenu side="bottom" className={cn(button, "ms-1 size-10 md:hidden")}>
            <Face person={me} size={30} presence="frame" />
          </MeMenu>
        )}
      </PanelTop>
      <div className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pb-5 [scrollbar-color:color-mix(in_srgb,var(--side-strong)_30%,transparent)_transparent] max-md:pt-2", onPhone)} onKeyDown={moveInSide}>
        {loading ? (
          <div role="status" aria-label="Loading" className="flex flex-col gap-3 px-4 pt-1">
            {[62, 48, 0, 70, 55, 80, 44, 0, 66, 58, 74].map((width, n) => (width ? <Skeleton key={n} style={{ width: `${width}%` }} className="h-4 rounded-[4px] bg-(--side-hover)" /> : <span key={n} className="h-2" />))}
          </div>
        ) : words ? (
          <>
            {found.map((room) => row(room, false))}
            {strangers.map((person) => (
              <button key={person.id} type="button" data-side onClick={() => act.openPerson(person.id)} className={cn(sideRow, "ps-2.5 pe-2")}>
                <Face person={person} size={20} presence="side" />
                <span className="truncate">{person.name}</span>
              </button>
            ))}
            {!found.length && !strangers.length && <p className="px-4 py-2">Nobody and nothing here is called “{find.trim()}”.</p>}
          </>
        ) : (
          <>
            <button type="button" data-side aria-current={place.view === "threads" || undefined} onClick={() => act.go("threads")} className={cn(sideRow, "shrink-0 ps-2 pe-2", counts.threads > 0 && "font-black text-(--side-strong)")}>
              <MessageTextIcon play="none" size={17} className="mx-px shrink-0" />
              <span className="ms-[3px] flex-1">Threads</span>
            </button>
            <button type="button" data-side aria-current={place.view === "drafts" || undefined} onClick={() => act.go("drafts")} className={cn(sideRow, "shrink-0 ps-2 pe-3")}>
              <SendIcon play="none" size={17} className="mx-px shrink-0" />
              <span className="ms-[3px] flex-1">Outgoing</span>
              {waiting > 0 && (
                <span className="flex items-center gap-1 text-[13px]">
                  <PencilIcon play="none" size={12} />
                  {waiting}
                </span>
              )}
            </button>
            <hr className="mx-3 mt-3 mb-[3px] shrink-0 border-(--side-line)" />
            {sections.map((section) => {
              const shut = folded.includes(section.id)
              /* A folded section still shows what is open and what is new. */
              const rooms = shut ? section.rooms.filter((room) => room.id === at || data.unread.has(room.id)) : section.rooms
              if (section.id === "starred" && !section.rooms.length) return null
              const SectionIcon = section.id === "starred" ? StarIcon : section.id === "channels" ? HashIcon : MessageIcon
              return (
                <section key={section.id} aria-label={section.name} className="mt-[10px] shrink-0">
                  <div className="relative">
                    <button type="button" data-side aria-expanded={!shut} onClick={() => setFolded(shut ? folded.filter((id) => id !== section.id) : [...folded, section.id])} className={cn(sideRow, "ps-2 pe-2")}>
                      <span className="mx-px flex size-[17px] shrink-0 items-center justify-center">
                        <SectionIcon play="none" size={17} className={cn("group-hover/row:hidden group-focus-visible/row:hidden", shut && "hidden")} />
                        <ChevronDownIcon play="none" size={13} className={cn("hidden transition-transform duration-150 group-hover/row:block group-focus-visible/row:block motion-reduce:transition-none", shut && "block -rotate-90 rtl:rotate-90")} />
                      </span>
                      <span className="ms-[3px] truncate">{section.name}</span>
                    </button>
                  </div>
                  {rooms.map((room) => row(room))}
                  {!shut && can.create && section.id === "channels" && <AddRow onClick={() => act.dialog("create")}>Add channels</AddRow>}
                  {!shut && can.create && section.id === "dms" && <AddRow onClick={() => act.go("new")}>Message someone new</AddRow>}
                </section>
              )
            })}
          </>
        )}
      </div>
      <CallCard />
    </nav>
  )
}

/** Up and down in the list, like in a menu. */
function moveInSide(event: React.KeyboardEvent<HTMLElement>) {
  if (event.altKey || event.metaKey || event.ctrlKey || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return
  const rows = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-side]")]
  const at = rows.indexOf(document.activeElement as HTMLElement)
  if (at < 0) return
  event.preventDefault()
  rows[at + (event.key === "ArrowDown" ? 1 : -1)]?.focus()
}

/** A row is about to go: the one beside it takes the focus, or the tab over the list. */
function stepOff(event: React.MouseEvent<HTMLElement>) {
  const row = event.currentTarget.closest("[data-row]")
  const near = row?.nextElementSibling ?? row?.previousElementSibling
  const to = near?.querySelector("button") ?? row?.closest("[data-slot=tabs]")?.querySelector<HTMLElement>("[role=tab][aria-selected=true]")
  to?.focus()
}

function AddRow({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" data-side onClick={onClick} className={cn(sideRow, "ps-6 pe-2")}>
      <span className="flex size-[18px] shrink-0 items-center justify-center rounded-[4px] bg-(--side-hover)">
        <PlusIcon play="none" size={12} />
      </span>
      <span className="ms-0.5 truncate">{children}</span>
    </button>
  )
}

const RoomRow = React.memo(function RoomRow({ room, on, unread, draft, live, inSection }: { room: ChatChannel; on: boolean; unread?: Unread; draft: boolean; live: boolean; inSection: boolean }) {
  const chat = useChat()
  const act = useAct()
  const other = room.kind === "dm" ? chat.people.get(room.people[0] ?? chat.me) : undefined
  const muted = room.notify === "none"
  const fresh = !!unread && !on && !muted
  const data = useData()
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <button
          type="button"
          data-side
          aria-current={on || undefined}
          onClick={() => act.open(room.id)}
          className={cn(sideRow, inSection ? "ps-6 pe-2" : "ps-2.5 pe-2", fresh && "font-black text-(--side-strong)", muted && !on && "md:opacity-80")}
        >
          {other ? <Face person={other} size={20} presence={on ? "on" : "side"} className="-ms-px" /> : <ChannelMark channel={room} size={16} className="mx-px text-current" />}
          <span className={cn("min-w-0 truncate", other ? "" : "ms-0.5")}>{channelName(chat, room)}</span>
          {room.kind === "dm" && !room.people.length && <span className="opacity-75">you</span>}
          {other?.status && <span className="text-[14px]">{other.status.emoji}</span>}
          <span className="flex-1" />
          {live && <HeadphonesIcon variant="solid" play="none" size={15} aria-label="A call is on" className="shrink-0" />}
          {muted && <BellOffIcon play="none" size={13} aria-label="Muted" className="shrink-0" />}
          {draft && !on && <PencilIcon play="none" size={13} aria-label="Draft" className="shrink-0" />}
          {!!unread?.mentions && !on && <Badge className="-me-px">{unread.mentions}</Badge>}
          {fresh && !unread?.mentions && <span className="sr-only">new messages</span>}
        </button>
      </ContextMenuTrigger>
      <ContextMenuContent data-density="compact" className={cn(chat.pop, menuBox)}>
        <ContextMenuItem className={menuRow} disabled={!unread} onSelect={() => act.read(room.id, data.inChannel.get(room.id)?.at(-1)?.id ?? null)}>
          Mark as read
        </ContextMenuItem>
        <ContextMenuItem className={menuRow} onSelect={() => (act.open(room.id), act.dialog("details"))}>
          Details
        </ContextMenuItem>
        {chat.can.update && (
          <>
            <ContextMenuSeparator className={menuLine} />
            <ContextMenuItem className={menuRow} onSelect={() => act.update(room.id, { starred: !room.starred })}>
              {room.starred ? "Take it out of Starred" : "Star it"}
            </ContextMenuItem>
            <ContextMenuItem className={menuRow} onSelect={() => act.update(room.id, { notify: muted ? "all" : "none" })}>
              {muted ? "Unmute" : "Mute"}
            </ContextMenuItem>
          </>
        )}
        {chat.can.leave && (
          <>
            <ContextMenuSeparator className={menuLine} />
            <ContextMenuItem variant="destructive" className={menuRow} onSelect={() => act.leave(room.id)}>
              {room.kind === "dm" ? "Close conversation" : "Leave channel"}
            </ContextMenuItem>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  )
})

/** The call they are in, at the foot of the list, or of a page that has none. */
function CallCard() {
  const chat = useChat()
  const act = useAct()
  const { inCall, calls, devices: on } = useData()
  const channel = inCall ? chat.channels.get(inCall) : undefined
  if (!channel) return null
  const people = [...new Set([...(calls.find((call) => call.channel === inCall)?.people ?? NONE), chat.me])]
  const flip = (device: "microphone" | "camera") => act.device(device, !on[device])
  const round = cn(button, "size-9 rounded-full bg-white/20 text-white hover:bg-white/30 aria-pressed:bg-white aria-pressed:text-(--night) focus-visible:outline-white! max-md:size-11")
  return (
    <section aria-label="Your call" className="m-2 mt-0 shrink-0 rounded-[8px] bg-[color-mix(in_srgb,var(--frame-2)_82%,black)] p-3 pt-0 text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)] animate-in duration-200 fade-in-0 slide-in-from-bottom-4 motion-reduce:animate-none">
      <button type="button" onClick={() => act.open(channel.id)} className="flex h-[45px] w-full cursor-pointer items-center gap-1.5 text-start text-[15px] font-black focus-ring-inset focus-visible:outline-white!">
        <HeadphonesIcon play="none" size={16} />
        <span className="truncate">{channel.kind === "dm" ? channelName(chat, channel) : `#${channel.name}`}</span>
      </button>
      <ul aria-label="In the call" className="flex h-[82px] items-center justify-center gap-2 rounded-[6px] bg-white/12">
        {people.slice(0, 4).map((id) => (
          <li key={id} title={personName(chat, id)} className="relative">
            <Face person={chat.people.get(id) ?? { id, name: "?" }} size={48} />
            {id === chat.me && !on.microphone && (
              <span className="absolute -end-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-(--night)">
                <MicIcon play="none" size={12} aria-label="Muted" />
              </span>
            )}
          </li>
        ))}
        {people.length > 4 && <li className="text-[13px] font-bold">+{people.length - 4}</li>}
      </ul>
      <div className="mt-3 flex items-center gap-1.5">
        {chat.can.device && (
          <>
            <Tip text={on.microphone ? "Mute" : "Unmute"}>
              <button type="button" aria-label="Microphone" aria-pressed={on.microphone} onClick={() => flip("microphone")} className={round}>
                <MicIcon play="none" size={17} className={cn(!on.microphone && "opacity-60")} />
              </button>
            </Tip>
            <Tip text={on.camera ? "Turn the camera off" : "Turn the camera on"}>
              <button type="button" aria-label="Camera" aria-pressed={on.camera} onClick={() => flip("camera")} className={round}>
                <VideoIcon play="none" size={17} />
              </button>
            </Tip>
          </>
        )}
        <span className="flex-1" />
        <button type="button" onClick={() => ((document.querySelector<HTMLElement>("[data-call]") ?? document.querySelector<HTMLElement>("[data-area-start]"))?.focus(), act.hang())} className={cn(button, "h-9 rounded-[6px] bg-(--leave) px-3 text-[15px] font-bold text-white hover:bg-(--leave-over) focus-visible:outline-white! max-md:h-11")}>
          Leave
        </button>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- Other lists */

const listBox = cn(panel, "w-[545px] max-[1400px]:w-[400px] max-xl:w-[340px] max-lg:w-[280px] max-md:w-full")
const listRow = "relative flex w-full cursor-pointer gap-3 border-b border-(--side-line) px-3 py-[13px] text-start hover:bg-(--side-hover) focus-ring-inset focus-visible:outline-(--side-strong)! aria-[current=true]:bg-(--tile)"
const listTitle = "px-1 text-[18px] font-black text-(--side-strong)"

function OnlyNew({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px] max-md:h-10">
      Unread
      <Switch checked={on} onCheckedChange={onChange} className="bg-[color-mix(in_srgb,var(--side-strong)_45%,transparent)] aria-checked:bg-(--ok) focus-visible:outline-(--side-strong)" />
    </label>
  )
}

function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col">
      {[0, 1, 2, 3, 4].map((n) => (
        <div key={n} className="flex gap-3 border-b border-(--side-line) px-3 py-3">
          <Skeleton className="size-9 rounded-[8px] bg-(--side-hover)" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Skeleton className="h-3.5 w-1/3 rounded-[4px] bg-(--side-hover)" />
            <Skeleton className="h-3.5 w-4/5 rounded-[4px] bg-(--side-hover)" />
          </div>
        </div>
      ))}
    </div>
  )
}

function ListEmpty({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-8 py-14 text-center">
      <p className="font-black text-(--side-strong)">{title}</p>
      <p className="mt-1">{text}</p>
    </div>
  )
}

function DirectMessages({ channel, blank }: { channel?: string; blank: boolean }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const [find, setFind] = React.useState("")
  const [only, setOnly] = React.useState(false)
  const words = find.trim().toLowerCase()
  const rooms = [...chat.channels.values()]
    .filter((room) => room.kind === "dm")
    .map((room) => ({ room, last: data.inChannel.get(room.id)?.at(-1), name: channelName(chat, room) }))
    .sort((a, b) => Date.parse(b.last?.at ?? b.room.createdAt ?? "0") - Date.parse(a.last?.at ?? a.room.createdAt ?? "0"))
  const shown = rooms.filter((item) => (!only || data.unread.has(item.room.id)) && item.name.toLowerCase().includes(words))
  return (
    <nav aria-label="Direct messages" className={listBox}>
      <PanelTop
        title={<h2 className={listTitle}>Direct messages</h2>}
        field={<Input aria-label="Find a direct message" placeholder="Find a DM" value={find} onChange={(event) => setFind(event.target.value)} className={cn(sideField, "px-[10px]")} />}
      >
        <OnlyNew on={only} onChange={setOnly} />
        {chat.can.send && (
          <Tip text="New message">
            <button type="button" aria-label="New message" onClick={() => act.go("new")} className={cn(onFrame, "ms-2 size-8 rounded-[6px] text-(--side-strong) max-md:size-10")}>
              <SquarePenIcon play="none" size={18} />
            </button>
          </Tip>
        )}
      </PanelTop>
      <div className={cn("min-h-0 flex-1 overflow-y-auto border-t border-(--side-line) max-md:border-0", onPhone)} onKeyDown={moveInSide}>
        {blank ? (
          <ListSkeleton />
        ) : (
          shown.map(({ room, last, name }) => {
            const other = chat.people.get(room.people[0] ?? chat.me)
            const unread = data.unread.get(room.id)
            const draft = data.drafts[room.id]
            return (
              <button key={room.id} type="button" data-side aria-current={room.id === channel || undefined} onClick={() => act.open(room.id)} className={listRow}>
                {other && <Face person={other} size={36} presence="side" />}
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className={cn("min-w-0 flex-1 truncate text-(--side-strong)", unread ? "font-black" : "font-bold")}>
                      {name}
                      {!room.people.length && <span className="font-normal"> (you)</span>}
                    </span>
                    {last && <span className="shrink-0 text-[13px]">{chat.times.short(last.at, chat.now)}</span>}
                  </span>
                  <span className="flex gap-2">
                    <span className={cn("line-clamp-2 min-w-0 flex-1", unread && "text-(--side-strong)")}>
                      {draft && room.id !== channel ? `Draft: ${plainOf(draft, chat)}` : last ? `${last.from === chat.me ? "You: " : ""}${previewOf(last, chat)}` : room.people.length ? "Say hello." : "This is your space. Keep notes and links here."}
                    </span>
                    {unread && <Badge className="mt-0.5 shrink-0">{unread.count}</Badge>}
                  </span>
                </span>
              </button>
            )
          })
        )}
        {!blank && !shown.length && (words ? <ListEmpty title="Nobody by that name" text="Try another name, or start a new message." /> : only ? <ListEmpty title="You are up to date" text="New messages show here." /> : <ListEmpty title="No messages yet" text="Write to someone, and the conversation stays here." />)}
      </div>
      <CallCard />
    </nav>
  )
}

type Happened = { id: string; kind: "mention" | "thread" | "reaction"; message: ChatMessage; at: string; from: string; emoji?: string; fresh: boolean }

/** What others did that is about them, newest first. It comes out of the messages. */
function useActivity(): Happened[] {
  const { me, channels } = useChat()
  const { all, inThread, inChannel, byId, read } = useData()
  return React.useMemo(() => {
    const items: Happened[] = []
    const unread = new Set([...channels.values()].flatMap((room) => after(inChannel.get(room.id) ?? NONE, read(room.id)).map((message) => message.id)))
    for (const [id, replies] of inThread) for (const message of newReplies(replies, read(id), me)) unread.add(message.id)
    for (const message of all) {
      if (message.from === me) {
        for (const { emoji, by } of message.reactions ?? NONE) {
          const others = by.filter((id) => id !== me)
          if (others.length) items.push({ id: `${message.id}${emoji}`, kind: "reaction", message, at: message.at, from: others.at(-1)!, emoji, fresh: false })
        }
      } else if (message.replyTo && isMyThread(byId.get(message.replyTo), inThread.get(message.replyTo) ?? NONE, me)) items.push({ id: message.id, kind: "thread", message, at: message.at, from: message.from, fresh: unread.has(message.id) })
      else if (isForMe(message, me)) items.push({ id: message.id, kind: "mention", message, at: message.at, from: message.from, fresh: unread.has(message.id) })
    }
    return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).slice(0, 80)
  }, [all, inThread, inChannel, byId, read, me, channels])
}

function Activity({ channel, blank }: { channel?: string; blank: boolean }) {
  const chat = useChat()
  const act = useAct()
  const items = useActivity()
  const [tab, setTab] = React.useState("all")
  const [only, setOnly] = React.useState(false)
  const [open, setOpen] = React.useState<string | null>(null)
  const shown = items.filter((item) => (tab === "all" || item.kind === tab) && (!only || item.fresh))
  const now = open ?? shown.find((item) => item.message.channel === channel)?.id
  const trigger = "h-10 px-2 text-[13px] font-bold text-(--side-ink)! hover:text-(--side-strong)! aria-selected:text-(--side-strong)! focus-visible:outline-(--side-strong) max-md:h-11"
  return (
    <nav aria-label="Activity" className={cn(listBox, "max-[360px]:[&_[role=tab]_svg]:hidden md:max-lg:[&_[role=tab]_svg]:hidden")}>
      <PanelTop title={<h2 className={listTitle}>Activity</h2>}>
        <OnlyNew on={only} onChange={setOnly} />
      </PanelTop>
      <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0">
        <TabsList variant="line" className="w-full shrink-0 gap-2 border-(--side-line) px-2 [&_[data-slot=tabs-indicator]]:bg-(--side-strong)!">
          <TabsTrigger value="all" className={trigger}>
            All
          </TabsTrigger>
          <TabsTrigger value="mention" className={trigger}>
            <AtSignIcon play="none" />
            Mentions
          </TabsTrigger>
          <TabsTrigger value="thread" className={trigger}>
            <MessageTextIcon play="none" />
            Threads
          </TabsTrigger>
          <TabsTrigger value="reaction" className={trigger}>
            <SmileIcon play="none" />
            Reactions
          </TabsTrigger>
        </TabsList>
        <div role="tabpanel" aria-label="What happened" className={cn("min-h-0 flex-1 overflow-y-auto", onPhone)} onKeyDown={moveInSide}>
          {blank ? (
            <ListSkeleton />
          ) : (
            shown.map((item) => {
              const { message } = item
              const room = chat.channels.get(message.channel)
              const person = chat.people.get(item.from) ?? { id: item.from, name: "Someone" }
              const where = !room ? "" : room.kind === "dm" ? "a direct message" : `#${room.name}`
              return (
                <button
                  key={item.id}
                  type="button"
                  data-side
                  aria-current={(now === item.id && message.channel === channel) || undefined}
                  onClick={() => {
                    setOpen(item.id)
                    act.open(message.channel, message.id)
                  }}
                  className={cn(listRow, "flex-col gap-1 py-[10px]")}
                >
                  <span className="flex w-full items-center gap-1.5 text-[13px] leading-5">
                    {item.kind === "mention" ? <AtSignIcon play="none" size={14} /> : item.kind === "thread" ? <MessageTextIcon play="none" size={14} /> : <SmileIcon play="none" size={14} />}
                    <span className="min-w-0 flex-1 truncate">{item.kind === "mention" ? `Mention in ${where}` : item.kind === "thread" ? `Thread in ${where}` : `Reaction in ${where}`}</span>
                    {item.fresh && <span role="img" aria-label="New" className="size-2 rounded-full bg-(--count)" />}
                    {chat.times.short(item.at, chat.now)}
                  </span>
                  <span className="flex w-full gap-2">
                    <Face person={person} size={36} className="mt-0.5" />
                    <span className="min-w-0 flex-1">
                      <span className={cn("block truncate text-(--side-strong)", item.fresh ? "font-black" : "font-bold")}>{person.name}</span>
                      <span className={cn("line-clamp-2", item.fresh && "text-(--side-strong)")}>
                        {item.kind === "reaction" ? `reacted with ${item.emoji} to: ${previewOf(message, chat)}` : previewOf(message, chat)}
                      </span>
                    </span>
                  </span>
                </button>
              )
            })
          )}
          {!blank && !shown.length && (only ? <ListEmpty title="You are up to date" text="What is new for you shows here." /> : <ListEmpty title="Nothing yet" text="Mentions, replies in your threads and reactions collect here." />)}
        </div>
      </Tabs>
      <CallCard />
    </nav>
  )
}

function Later({ blank }: { blank: boolean }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const [tab, setTab] = React.useState("open")
  const all = [...data.saved.values()].flatMap((saved) => {
    const message = data.byId.get(saved.id)
    return message ? [{ saved, message }] : []
  })
  const shown = all.filter(({ saved }) => (tab === "done") === !!saved.done).sort((a, b) => (a.saved.remindAt ?? "9").localeCompare(b.saved.remindAt ?? "9"))
  const trigger = "h-10 px-2 text-[13px] font-bold text-(--side-ink)! hover:text-(--side-strong)! aria-selected:text-(--side-strong)! focus-visible:outline-(--side-strong) max-md:h-11"
  const action = cn(onFrame, "size-8 rounded-[6px] max-md:size-10")
  return (
    <nav aria-label="Saved for later" className={listBox}>
      <PanelTop title={<h2 className={listTitle}>Later</h2>} />
      <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0">
        <TabsList variant="line" className="w-full shrink-0 gap-2 border-(--side-line) px-2 [&_[data-slot=tabs-indicator]]:bg-(--side-strong)!">
          <TabsTrigger value="open" className={trigger}>
            In progress <span className="font-normal tabular-nums">{all.filter(({ saved }) => !saved.done).length || ""}</span>
          </TabsTrigger>
          <TabsTrigger value="done" className={trigger}>
            Completed
          </TabsTrigger>
        </TabsList>
        <div role="tabpanel" aria-label="Saved messages" className={cn("min-h-0 flex-1 overflow-y-auto", onPhone)} onKeyDown={moveInSide}>
          {blank ? (
            <ListSkeleton />
          ) : (
            shown.map(({ saved, message }) => {
              const room = chat.channels.get(message.channel)
              const person = chat.people.get(message.from) ?? { id: message.from, name: "Someone" }
              const late = saved.remindAt && Date.parse(saved.remindAt) < chat.now
              return (
                <div key={saved.id} data-row className="relative">
                  <button type="button" data-side onClick={() => act.open(message.channel, message.id)} className={cn(listRow, "flex-col gap-1 pe-24")}>
                    <span className="text-[13px] leading-5">
                      {room ? (room.kind === "dm" ? "Direct message" : `#${room.name}`) : ""}
                      {saved.remindAt && !saved.done && <span className={cn(late ? "font-bold text-(--side-strong)" : "")}>, {late ? `was due ${chat.times.near(saved.remindAt, chat.now)}` : `due ${chat.times.soon(saved.remindAt, chat.now)}`}</span>}
                    </span>
                    <span className="flex w-full gap-2">
                      <Face person={person} size={36} className="mt-0.5" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold text-(--side-strong)">{person.name}</span>
                        <span className="line-clamp-2">{previewOf(message, chat)}</span>
                      </span>
                    </span>
                  </button>
                  {chat.can.save && (
                    <span className="absolute end-3 top-2 flex">
                      <Tip text={saved.done ? "Move back" : "Mark as done"}>
                        <button type="button" aria-label={saved.done ? "Move back to in progress" : "Mark as done"} onClick={(event) => (stepOff(event), act.save(message, undefined, !saved.done))} className={action}>
                          {saved.done ? <UndoIcon play="none" size={17} /> : <CheckIcon play="click" size={18} />}
                        </button>
                      </Tip>
                      <Tip text="Take off your list">
                        <button type="button" aria-label="Take off your list" onClick={(event) => (stepOff(event), act.save(message, null))} className={action}>
                          <XIcon play="none" size={17} />
                        </button>
                      </Tip>
                    </span>
                  )}
                </div>
              )
            })
          )}
          {!blank && !shown.length && (tab === "done" ? <ListEmpty title="Nothing is done yet" text="What you tick off moves here." /> : <ListEmpty title="Your list is empty" text="Save a message with the bookmark on it, and it waits for you here." />)}
        </div>
      </Tabs>
      <CallCard />
    </nav>
  )
}

/* ---------------------------------------------------------------- Pages */

/** The top of a page that is not a conversation. */
function PageTop({ title, children }: { title: string; children?: React.ReactNode }) {
  const act = useAct()
  return (
    <header className="flex h-[50px] shrink-0 items-center gap-3 border-b border-line px-5 max-md:h-[52px] max-md:ps-1">
      <button type="button" aria-label="Back to the list" onClick={() => act.go("home")} className={cn(tool, "md:hidden")}>
        <ArrowLeftIcon play="none" size={20} />
      </button>
      <h1 className="text-[18px] font-black text-(--strong)">{title}</h1>
      {children}
    </header>
  )
}

function Threads({ editing, jump }: Editor) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  /* The order they had when the page opened, so an answer does not move the one they are in. */
  const [order] = React.useState(() =>
    [...data.inThread]
      .filter(([id, replies]) => isMyThread(data.byId.get(id), replies, chat.me))
      .sort((a, b) => Date.parse(b[1].at(-1)!.at) - Date.parse(a[1].at(-1)!.at))
      .map(([id]) => id)
  )
  const shown = order.flatMap((id) => data.byId.get(id) ?? NONE).slice(0, 20)
  return (
    <section aria-label="Threads" className="flex min-w-0 flex-1 flex-col">
      <PageTop title="Threads" />
      <div data-area-start tabIndex={0} role="region" aria-label="Your threads" className="min-h-0 flex-1 overflow-y-auto bg-canvas px-4 pb-10 focus-ring-inset max-md:px-2">
        {shown.map((parent) => {
          const channel = chat.channels.get(parent.channel)
          if (!channel) return null
          const who = [...new Set([parent.from, ...(data.inThread.get(parent.id) ?? NONE).map((reply) => reply.from)])].map((id) => (id === chat.me ? "you" : personName(chat, id)))
          return (
            <article key={parent.id} aria-label={`Thread by ${personName(chat, parent.from)}`} className="max-w-[1100px]">
              <h2 className="px-1 pt-5 pb-2 text-[15px] leading-5">
                <button type="button" onClick={() => act.open(channel.id, parent.id)} className="flex cursor-pointer items-center gap-1 rounded-[3px] font-black text-(--strong) hover:underline focus-ring">
                  <ChannelMark channel={channel} size={15} strong />
                  {channelName(chat, channel)}
                </button>
                <span className="text-[13px] text-ink-2">{joinNames(who)}</span>
              </h2>
              <div className="relative rounded-[12px] border border-line bg-page">
                <ThreadBody parent={parent} channel={channel} editing={editing} jump={jump} inCard />
              </div>
            </article>
          )
        })}
        {!shown.length && <Notice icon={<MessageTextIcon play="none" />} title="No threads yet" text="Threads you start or answer in collect here, with a place to write back." />}
      </div>
    </section>
  )
}

function Drafts() {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const [tab, setTab] = React.useState("drafts")
  const drafts = Object.entries(data.drafts).flatMap(([id, text]) => {
    const parent = data.byId.get(id)
    const channel = chat.channels.get(parent?.channel ?? id)
    return channel ? [{ id, text, parent, channel }] : []
  })
  const sent = data.all.filter((message) => message.from === chat.me && !message.kind).slice(-30).reverse()
  const row = "group/item flex items-start gap-3 border-b border-line-soft px-5 py-3 hover:bg-canvas max-md:px-4"
  const mark = (channel: ChatChannel) => {
    const other = channel.kind === "dm" ? chat.people.get(channel.people[0] ?? chat.me) : undefined
    return other ? <Face person={other} size={36} /> : <span className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-fill text-ink-2"><ChannelMark channel={channel} size={18} /></span>
  }
  const open = "min-w-0 flex-1 cursor-pointer rounded-[4px] text-start focus-ring"
  const trigger = "h-[37px] gap-1.5 px-2 text-[13px] font-bold max-md:h-11"
  return (
    <section aria-label="Outgoing" className="flex min-w-0 flex-1 flex-col">
      <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0">
        <div className="shrink-0 border-b border-line [&_header]:border-0">
          <PageTop title="Outgoing" />
          <TabsList variant="line" className="gap-2 border-b-0 ps-3 [&_[data-slot=tabs-indicator]]:bg-(--tab)!">
            <TabsTrigger value="drafts" className={trigger}>
              Drafts <span className="font-normal text-ink-2">{drafts.length || ""}</span>
            </TabsTrigger>
            <TabsTrigger value="scheduled" className={trigger}>
              Scheduled <span className="font-normal text-ink-2">{data.scheduled.length || ""}</span>
            </TabsTrigger>
            <TabsTrigger value="sent" className={trigger}>
              Sent
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="drafts" className="min-h-0 overflow-y-auto">
          {drafts.map(({ id, text, parent, channel }) => (
            <div key={id} data-row className={row}>
              {mark(channel)}
              <button type="button" className={open} onClick={() => (parent ? (act.open(channel.id, parent.id), act.thread(parent.id)) : act.open(channel.id))}>
                <b className="block truncate font-black">
                  {channelName(chat, channel)}
                  {parent && <span className="font-normal text-ink-2"> in a thread</span>}
                </b>
                <span className="line-clamp-2 text-ink-2">{plainOf(text, chat) || "A file to send"}</span>
              </button>
              <Tip text="Delete the draft">
                <button type="button" aria-label="Delete the draft" className={tool} onClick={(event) => (stepOff(event), act.draft(id, { text: "", files: NONE }))}>
                  <TrashIcon play="none" size={17} />
                </button>
              </Tip>
            </div>
          ))}
          {!drafts.length && <Notice icon={<PencilIcon play="none" />} title="No drafts" text="What you start and do not send is kept in its conversation, and listed here." />}
        </TabsContent>
        <TabsContent value="scheduled" className="min-h-0 overflow-y-auto">
          {data.scheduled.map((item) => {
            const channel = chat.channels.get(item.channel)
            return (
              channel && (
                <div key={item.id} data-row className={cn(row, "max-md:flex-wrap")}>
                  {mark(channel)}
                  <button type="button" className={open} onClick={() => act.open(channel.id)}>
                    <b className="block truncate font-black">{channelName(chat, channel)}</b>
                    <span className="line-clamp-2 text-ink-2">{plainOf(item.text, chat)}</span>
                    <span className="text-[13px] text-ink-2">Goes out {chat.times.soon(item.at, chat.now)}</span>
                  </button>
                  <Button variant="outline" className={cn(outline, "h-7 text-[13px]")} onClick={(event) => (stepOff(event), act.sendNow(item.id))}>
                    Send now
                  </Button>
                  <Tip text="Do not send it">
                    <button type="button" aria-label="Do not send it" className={tool} onClick={(event) => (stepOff(event), act.unschedule(item.id))}>
                      <TrashIcon play="none" size={17} />
                    </button>
                  </Tip>
                </div>
              )
            )
          })}
          {!data.scheduled.length && <Notice icon={<ClockIcon play="none" />} title="Nothing is scheduled" text="Use the arrow beside Send to pick when a message goes out." />}
        </TabsContent>
        <TabsContent value="sent" className="min-h-0 overflow-y-auto">
          {sent.map((message) => {
            const channel = chat.channels.get(message.channel)
            return (
              channel && (
                <div key={message.id} className={row}>
                  {mark(channel)}
                  <button type="button" className={open} onClick={() => act.open(channel.id, message.id)}>
                    <span className="flex gap-2">
                      <b className="min-w-0 flex-1 truncate font-black">{channelName(chat, channel)}</b>
                      <span className="text-[13px] text-ink-2">{chat.times.short(message.at, chat.now)}</span>
                    </span>
                    <span className="line-clamp-2 text-ink-2">{previewOf(message, chat)}</span>
                  </button>
                </div>
              )
            )
          })}
          {!sent.length && <Notice icon={<SendIcon play="none" />} title="Nothing sent yet" text="Your last messages are listed here." />}
        </TabsContent>
      </Tabs>
    </section>
  )
}

function Files() {
  const data = useData()
  const chat = useChat()
  const [find, setFind] = React.useState("")
  const [kind, setKind] = React.useState("all")
  const words = find.trim().toLowerCase()
  const messages = data.all.filter((message) => message.files?.length && chat.channels.has(message.channel))
  const kinds = ["all", ...new Set(messages.flatMap((message) => message.files!.map((file) => file.kind)))]
  return (
    <section aria-label="Files" className="flex min-w-0 flex-1 flex-col">
      <PageTop title="Files" />
      <div className="mx-auto flex min-h-0 w-full max-w-[1040px] flex-1 flex-col px-5 pt-5 max-md:px-4">
        <div className="flex flex-wrap items-center gap-2 pb-4">
          <Input aria-label="Find a file" placeholder="Find a file" value={find} onChange={(event) => setFind(event.target.value)} className="h-9 w-[320px] max-w-full rounded-[8px] text-[16px] max-md:h-11 max-md:w-full md:text-[15px]" />
          {kinds.map((item) => (
            <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)} className={cn(boxed, "border-line-field aria-pressed:border-transparent aria-pressed:bg-(--pick) aria-pressed:text-white")}>
              {item === "all" ? "Everything" : KINDS[item as ChatFile["kind"]]}
            </button>
          ))}
        </div>
        <div className={cn("min-h-0 flex-1 overflow-y-auto pb-10", data.inCall && "pb-[220px]")}>
          <FileList messages={messages} find={words} kind={kind} empty="Files people share show up here, from every conversation you are in." />
        </div>
      </div>
    </section>
  )
}

function FileList({ messages, find = "", kind = "all", empty }: { messages: ChatMessage[]; find?: string; kind?: string; empty: string }) {
  const chat = useChat()
  const act = useAct()
  const items = messages
    .flatMap((message) => (message.files ?? NONE).map((file) => ({ file, message })))
    .filter(({ file }) => file.name.toLowerCase().includes(find) && (kind === "all" || file.kind === kind))
    .reverse()
  if (!items.length) return <Notice icon={<FileTextIcon play="none" />} title={find || kind !== "all" ? "No file matches" : "No files yet"} text={find || kind !== "all" ? "Try another word or another type." : empty} />
  return (
    <ul className="overflow-hidden rounded-[12px] border border-line">
      {items.map(({ file, message }) => (
        <li key={file.id} className="flex items-center gap-3 border-b border-line-soft px-3 py-3 last:border-b-0 hover:bg-canvas">
          <FileTile kind={file.kind} />
          <button type="button" onClick={() => act.open(message.channel, message.id)} className="min-w-0 flex-1 cursor-pointer rounded-[4px] text-start focus-ring">
            <b className="block truncate font-bold">
              <Marked text={file.name} find={find} />
            </b>
            <span className="block truncate text-[13px] leading-[18px] text-ink-2">
              Shared by {message.from === chat.me ? "you" : personName(chat, message.from)} {chat.times.near(message.at, chat.now)}
              {chat.channels.get(message.channel) && ` in ${chat.channels.get(message.channel)!.kind === "dm" ? "a direct message" : `#${chat.channels.get(message.channel)!.name}`}`}
            </span>
          </button>
          {file.size !== undefined && <span className="text-[13px] text-ink-2 max-md:hidden">{sizeOf(file.size)}</span>}
          <DownloadLink file={file} />
        </li>
      ))}
    </ul>
  )
}

function Marked({ text, find }: { text: string; find: string }) {
  const at = find ? text.toLowerCase().indexOf(find) : -1
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[2px] bg-(--chip-me) text-inherit">{text.slice(at, at + find.length)}</mark>
      {text.slice(at + find.length)}
    </>
  )
}

/** A search, and what it found. */
function Results({ query }: { query: string }) {
  const chat = useChat()
  const act = useAct()
  const data = useData()
  const [tab, setTab] = React.useState("messages")
  const [from, setFrom] = React.useState<string | null>(null)
  const [inside, setInside] = React.useState<string | null>(null)
  const [withFile, setWithFile] = React.useState(false)
  const [oldest, setOldest] = React.useState(false)
  const title = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => title.current?.focus(), [])
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const hits = React.useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return NONE
    return data.all.filter((message) => {
      if (message.kind) return false
      const text = `${plainOf(message.text, chat)} ${message.files?.map((file) => file.name).join(" ") ?? ""}`.toLowerCase()
      return words.every((word) => text.includes(word))
    })
  }, [data.all, query, chat])
  const shown = hits.filter((message) => (!from || message.from === from) && (!inside || message.channel === inside) && (!withFile || message.files?.length))
  if (!oldest) shown.reverse()
  const fits = (text: string) => words.length > 0 && words.every((word) => text.toLowerCase().includes(word))
  const files = data.all.filter((message) => message.files?.some((file) => fits(file.name)) && (!from || message.from === from) && (!inside || message.channel === inside))
  const people = [...chat.people.values()].filter((person) => fits(`${person.name} ${person.title ?? ""}`))
  const channels = [...chat.channels.values()].filter((room) => room.kind !== "dm" && fits(`${room.name} ${room.topic ?? ""} ${room.about ?? ""}`))
  const trigger = "h-[49px] gap-1.5 px-2 text-[13px] font-bold max-md:h-11"
  const count = (n: number) => <span className="font-normal text-ink-2 tabular-nums">{n}</span>
  const chip = (on: boolean) => cn(boxed, "border-line-field bg-page", on && "border-transparent bg-(--pick) text-white hover:bg-(--pick) aria-expanded:bg-(--pick)")
  const nothing = (what: string) => <Notice icon={<SearchIcon play="none" />} title={`No ${what} for “${query}”`} text="Check the spelling, or try one word less." />
  const authors = [...new Set(hits.map((message) => message.from))]
  const rooms = [...new Set(hits.map((message) => message.channel))]
  return (
    <section aria-label="Search" className="flex min-w-0 flex-1 flex-col">
      <h1 ref={title} tabIndex={-1} className="sr-only">
        Results for {query}
      </h1>
      <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line pe-4 ps-1 md:hidden">
        <button type="button" aria-label="Back" onClick={() => act.go("home")} className={tool}>
          <ArrowLeftIcon play="none" size={20} />
        </button>
        <button type="button" onClick={() => act.dialog("search")} className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[8px] bg-fill px-3 text-start text-[16px]">
          <SearchIcon play="none" size={16} />
          <span className="truncate">{query}</span>
        </button>
      </div>
      <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0 bg-canvas">
        <div className="shrink-0 border-b border-line max-md:overflow-x-auto max-md:bg-page">
          <TabsList variant="line" className="mx-auto flex w-full max-w-[1040px] gap-2 border-b-0 px-5 [&_[data-slot=tabs-indicator]]:bg-(--tab)! max-md:px-2">
            <TabsTrigger value="messages" className={trigger}>
              Messages {count(shown.length)}
            </TabsTrigger>
            <TabsTrigger value="files" className={trigger}>
              Files {count(files.length)}
            </TabsTrigger>
            <TabsTrigger value="people" className={trigger}>
              People {count(people.length)}
            </TabsTrigger>
            <TabsTrigger value="channels" className={trigger}>
              Channels {count(channels.length)}
            </TabsTrigger>
          </TabsList>
        </div>
        <div data-area-start tabIndex={0} role="region" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto focus-ring-inset">
          <div className={cn("mx-auto w-full max-w-[1040px] px-5 pt-4 pb-12 max-md:px-3", data.inCall && "pb-[220px]")}>
            {(tab === "messages" || tab === "files") && (
              <div className="flex flex-wrap items-center gap-2 pb-4">
                <DropdownMenu>
                  <DropdownMenuTrigger className={chip(!!from)}>
                    {from ? `From ${from === chat.me ? "you" : personName(chat, from)}` : "From"}
                    <ChevronDownIcon play="none" size={12} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent data-density="compact" className={cn(chat.pop, menuBox)}>
                    <DropdownMenuItem className={menuRow} onSelect={() => setFrom(null)}>
                      Anyone
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className={menuLine} />
                    {authors.map((id) => (
                      <DropdownMenuItem key={id} className={menuRow} onSelect={() => setFrom(id)}>
                        <Face person={chat.people.get(id) ?? { id, name: "?" }} size={20} />
                        {personName(chat, id)}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className={chip(!!inside)}>
                    {inside && chat.channels.has(inside) ? `In ${channelName(chat, chat.channels.get(inside)!)}` : "In"}
                    <ChevronDownIcon play="none" size={12} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent data-density="compact" className={cn(chat.pop, menuBox)}>
                    <DropdownMenuItem className={menuRow} onSelect={() => setInside(null)}>
                      Everywhere
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className={menuLine} />
                    {rooms.map((id) => {
                      const room = chat.channels.get(id)
                      return (
                        room && (
                          <DropdownMenuItem key={id} className={menuRow} onSelect={() => setInside(id)}>
                            <ChannelMark channel={room} />
                            {channelName(chat, room)}
                          </DropdownMenuItem>
                        )
                      )
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
                {tab === "messages" && (
                  <button type="button" aria-pressed={withFile} onClick={() => setWithFile(!withFile)} className={chip(withFile)}>
                    Has a file
                  </button>
                )}
                {(from || inside || withFile) && (
                  <button type="button" onClick={() => (setFrom(null), setInside(null), setWithFile(false))} className={cn(linkText, "text-[13px] max-md:h-10")}>
                    Clear
                  </button>
                )}
                <span className="flex-1" />
                {tab === "messages" && (
                  <button type="button" onClick={() => setOldest(!oldest)} className={chip(false)}>
                    <ArrowUpDownIcon play="none" size={14} />
                    {oldest ? "Oldest first" : "Newest first"}
                  </button>
                )}
              </div>
            )}
            {tab === "messages" && (shown.length ? <div className="flex flex-col gap-3">{shown.slice(0, 100).map((message) => <Quoted key={message.id} message={message} find={query} onOpen={() => act.open(message.channel, message.id)} />)}</div> : nothing("messages"))}
            {tab === "files" && (files.length ? <div className="rounded-[12px] bg-page"><FileList messages={files} find={words.length === 1 ? words[0] : ""} empty="" /></div> : nothing("files"))}
            {tab === "people" &&
              (people.length ? (
                <ul className="overflow-hidden rounded-[12px] border border-line bg-page">
                  {people.map((person) => (
                    <li key={person.id} className="border-b border-line-soft last:border-b-0">
                      <button type="button" onClick={() => act.openPerson(person.id)} className="flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-start hover:bg-canvas focus-ring-inset">
                        <Face person={person} size={36} presence />
                        <span className="min-w-0 leading-5">
                          <b className="block font-bold">{person.name}</b>
                          <span className="text-[13px] text-ink-2">{person.title}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                nothing("people")
              ))}
            {tab === "channels" &&
              (channels.length ? (
                <ul className="overflow-hidden rounded-[12px] border border-line bg-page">
                  {channels.map((room) => (
                    <li key={room.id} className="border-b border-line-soft last:border-b-0">
                      <button type="button" onClick={() => act.open(room.id)} className="flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-start hover:bg-canvas focus-ring-inset">
                        <ChannelMark channel={room} size={18} />
                        <span className="min-w-0 leading-5">
                          <b className="block font-bold">{room.name}</b>
                          <span className="line-clamp-1 text-[13px] text-ink-2">{room.about ?? room.topic ?? `${room.people.length} people`}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                nothing("channels")
              ))}
          </div>
        </div>
      </Tabs>
    </section>
  )
}

/** A message on its own, outside its conversation. */
function Quoted({ message, find, onOpen, children }: { message: ChatMessage; find?: string; onOpen: () => void; children?: React.ReactNode }) {
  const chat = useChat()
  const channel = chat.channels.get(message.channel)
  const person = chat.people.get(message.from) ?? { id: message.from, name: "Someone" }
  return (
    <article className="relative rounded-[12px] border border-line bg-page px-4 py-3 hover:border-line-strong">
      <div className="flex items-center gap-2 pb-2 text-[13px] leading-5">
        {channel && (
          <span className="flex min-w-0 items-center gap-1 font-bold">
            <ChannelMark channel={channel} size={13} />
            <span className="truncate">{channelName(chat, channel)}</span>
          </span>
        )}
        <span className="text-ink-2">{chat.times.near(message.at, chat.now)}</span>
        <span className="flex-1" />
        <button type="button" onClick={onOpen} className={cn(linkText, "max-md:h-10")}>
          {message.replyTo ? "Open the thread" : "Go to it"}
        </button>
        {children}
      </div>
      <div className="flex gap-2">
        <Face person={person} size={36} className="mt-[3px]" />
        <div className="min-w-0 flex-1">
          <b className="font-black text-(--strong)">{person.name}</b>
          {message.text && <MessageText text={message.text} find={find} edited={message.edited} />}
          {message.files?.map((file) => (
            <span key={file.id} className="mt-1 flex items-center gap-2">
              <FileTile kind={file.kind} size={24} />
              <Marked text={file.name} find={find?.toLowerCase() ?? ""} />
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

/** A message that has no conversation yet: pick who it is for, and write. */
function NewMessage() {
  const act = useAct()
  const [find, setFind] = React.useState("")
  const [at, setAt] = React.useState(0)
  const [shut, setShut] = React.useState(false)
  const id = React.useId()
  const composer = React.useRef<ComposerHandle>(null)
  const field = React.useRef<HTMLInputElement>(null)
  const targets = useTargets(find, true)
  const n = Math.min(at, targets.length - 1)
  React.useEffect(() => field.current?.focus(), [])
  const choose = (target?: Target) => {
    if (!target) return
    const draft = composer.current!.draft()
    if (target.channel) {
      act.addDraft(target.channel.id, draft)
      act.open(target.channel.id)
    } else act.openPerson(target.person!.id, draft)
    /* On to the words. */
    setTimeout(() => document.querySelector<HTMLElement>("[data-editor]")?.focus(), 60)
  }
  return (
    <section aria-label="New message" className="flex min-w-0 flex-1 flex-col">
      <header className="shrink-0">
        <div className="[&_header]:border-0">
          <PageTop title="New message" />
        </div>
        <div className="relative flex h-[37px] items-center gap-2 border-b border-line px-5 max-md:h-12 max-md:px-4">
          <label htmlFor={id} className="text-ink-2">
            To:
          </label>
          <input
            ref={field}
            id={id}
            role="combobox"
            aria-expanded={!shut && targets.length > 0}
            aria-controls={`${id}list`}
            aria-activedescendant={targets.length ? `${id}${n}` : undefined}
            autoComplete="off"
            placeholder="A channel or a person"
            value={find}
            onChange={(event) => (setFind(event.target.value), setAt(0), setShut(false))}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault()
                setShut(false)
                setAt((n + (event.key === "ArrowUp" ? -1 : 1) + targets.length) % Math.max(1, targets.length))
              }
              if (event.key === "Enter") {
                event.preventDefault()
                choose(targets[n])
              }
              if (event.key === "Escape") setShut(true)
            }}
            className="h-full min-w-0 flex-1 bg-transparent text-[16px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 md:text-[15px]"
          />
          {!shut && (
            <div id={`${id}list`} role="listbox" aria-label="Who to write to" className="absolute inset-x-5 top-full z-10 mt-1 max-h-[272px] overflow-y-auto rounded-[8px] bg-(--menu) py-2 shadow-(--elev-pop) max-md:inset-x-2">
              {targets.map((target, m) => (
                <div key={target.id} id={`${id}${m}`} role="option" aria-selected={m === n} ref={m === n ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined} onPointerMove={() => m !== n && setAt(m)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(target)} className={cn("flex h-8 cursor-pointer items-center gap-2 px-6 max-md:h-11", m === n && "bg-(--pick) text-white [&_*]:text-white")}>
                  {target.view}
                </div>
              ))}
              {!targets.length && <p className="px-6 py-1 text-ink-2">Nobody and nothing by that name.</p>}
            </div>
          )}
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col justify-end bg-canvas">
        <div className="px-6 pb-10 text-center text-[15px]">
          <p className="font-black">Write first, pick who later</p>
          <p className="mx-auto max-w-[380px] text-ink-2">What you type here moves into the conversation you choose, and is kept there until you send it.</p>
        </div>
        <div className="px-5 pb-6 max-md:px-2 max-md:pb-2">
          <Composer conversation="new" label="New message" placeholder="Start a new message" start="" mode="new" ref={composer} onSend={() => field.current?.focus()} />
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- Windows */

type Target = { id: string; channel?: ChatChannel; person?: ChatPerson; view: React.ReactNode }

/** The conversations and people that fit what is typed. */
function useTargets(find: string, strangers: boolean): Target[] {
  const chat = useChat()
  const words = find.trim().replace(/^[@#]/, "").toLowerCase()
  const score = (name: string) => (name.toLowerCase().startsWith(words) ? 0 : 1)
  const rooms = [...chat.channels.values()].filter((room) => channelName(chat, room).toLowerCase().includes(words)).sort((a, b) => score(channelName(chat, a)) - score(channelName(chat, b)))
  const known = new Set(rooms.flatMap((room) => (room.kind === "dm" && room.people.length < 2 ? (room.people[0] ?? chat.me) : NONE)))
  const people = strangers && chat.can.create ? [...chat.people.values()].filter((person) => !known.has(person.id) && person.name.toLowerCase().includes(words)) : NONE
  return [
    ...rooms.map((channel) => {
      const other = channel.kind === "dm" ? chat.people.get(channel.people[0] ?? chat.me) : undefined
      return {
        id: channel.id,
        channel,
        view: (
          <>
            {other ? <Face person={other} size={20} /> : <ChannelMark channel={channel} />}
            <b className="truncate font-bold">{channelName(chat, channel)}</b>
            {other && <Presence person={other} />}
            {other?.title && <span className="truncate text-ink-2">{other.title}</span>}
          </>
        ),
      }
    }),
    ...people.map((person) => ({
      id: person.id,
      person,
      view: (
        <>
          <Face person={person} size={20} />
          <b className="truncate font-bold">{person.name}</b>
          <Presence person={person} />
          <span className="truncate text-ink-2">{person.title}</span>
        </>
      ),
    })),
  ].slice(0, 40)
}

function SearchWindow({ open, query }: { open: boolean; query: string }) {
  const { pop } = useChat()
  const act = useAct()
  return (
    <Dialog open={open} onOpenChange={(open) => !open && act.dialog(null)}>
      <DialogContent
        data-density="compact"
        showCloseButton={false}
        aria-describedby={undefined}
        className={cn(pop, box, "top-1 mt-0 max-h-[calc(100svh-24px)] overflow-hidden sm:max-w-[726px] max-md:inset-0 max-md:m-0 max-md:h-svh max-md:max-h-none max-md:max-w-none max-md:rounded-none data-[state=open]:slide-in-from-bottom-0 data-[state=open]:zoom-in-100")}
      >
        <DialogTitle className="sr-only">Search</DialogTitle>
        <SearchBody query={query} />
      </DialogContent>
    </Dialog>
  )
}

function SearchBody({ query }: { query: string }) {
  const act = useAct()
  const data = useData()
  const id = React.useId()
  const [find, setFind] = React.useState(query)
  const [at, setAt] = React.useState(0)
  const words = find.trim()
  const targets = useTargets(find, true)
  const recent = [...data.unread.keys()]
  const rows: Target[] = words
    ? [{ id: "search", view: (<><SearchIcon play="none" size={17} className="text-ink-2" /><span className="truncate">{words}</span><span className="ms-auto shrink-0 text-[13px] text-ink-2">Search messages and files</span></>) }, ...targets.slice(0, 8)]
    : [...targets].sort((a, b) => Number(recent.includes(b.id)) - Number(recent.includes(a.id))).slice(0, 9)
  const n = Math.min(at, rows.length - 1)
  const choose = (row?: Target) => {
    if (!row) return
    act.dialog(null)
    if (row.id === "search") act.go("search", words)
    else if (row.channel) act.open(row.channel.id)
    else act.openPerson(row.person!.id)
  }
  return (
    <>
      <div className="flex h-11 items-center gap-3 border-b border-line ps-4 pe-2 max-md:h-14">
        <SearchIcon play="none" size={17} className="shrink-0 text-ink-2" />
        <input
          autoFocus
          role="combobox"
          aria-label="Search"
          aria-expanded
          aria-controls={`${id}list`}
          aria-activedescendant={`${id}${n}`}
          autoComplete="off"
          placeholder="Search messages, files and people"
          value={find}
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => (setFind(event.target.value), setAt(0))}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault()
              setAt((n + (event.key === "ArrowUp" ? -1 : 1) + rows.length) % rows.length)
            }
            if (event.key === "Enter") {
              event.preventDefault()
              choose(rows[n])
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[16px] outline-none focus-visible:outline-hidden forced-colors:-outline-offset-2 placeholder:text-ink-3 md:text-[15px]"
        />
        <button type="button" aria-label="Close" onClick={() => act.dialog(null)} className={tool}>
          <XIcon play="none" size={18} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pt-2 pb-2">
        {!words && <p className="px-5 pt-1 pb-1.5 text-[13px] text-ink-2">Go to</p>}
        <div id={`${id}list`} role="listbox" aria-label="Suggestions">
          {rows.map((row, m) => (
            <div key={row.id} id={`${id}${m}`} role="option" aria-selected={m === n} onPointerMove={() => m !== n && setAt(m)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(row)} className={cn("flex h-9 cursor-pointer items-center gap-2.5 px-5 text-[15px] max-md:h-12", m === n && "bg-(--pick) text-white [&_*]:text-white")}>
              {row.view}
              {row.channel && data.unread.has(row.channel.id) && <span className="ms-auto shrink-0 text-[13px] font-bold">{data.unread.get(row.channel.id)!.count} new</span>}
            </div>
          ))}
        </div>
      </div>
      <p aria-hidden className="border-t border-line bg-canvas px-5 py-2 text-[13px] text-ink-2 max-md:hidden">
        <b className="font-bold">↑ ↓</b> to move, <b className="font-bold">Enter</b> to open, <b className="font-bold">Esc</b> to close
      </p>
    </>
  )
}

/** The frame of the windows with a title. */
function Window({ open, onClose, title, wide, children, className }: { open: boolean; onClose: () => void; title: React.ReactNode; wide?: boolean; children: React.ReactNode; className?: string }) {
  const { pop } = useChat()
  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent data-density="compact" showCloseButton={false} aria-describedby={undefined} className={cn(pop, box, "overflow-hidden", wide ? "sm:max-w-[800px]" : "sm:max-w-[520px]", className)}>
        <div className={cn("flex shrink-0 items-start justify-between gap-3 px-7 pt-5 pb-1 max-md:px-5", wide && "border-b border-line pt-[22px] pb-6 max-md:pb-3")}>
          <DialogTitle className="min-w-0 text-[22px] leading-[30px] font-black text-(--strong)">{title}</DialogTitle>
          <DialogClose aria-label="Close" className={cn(tool, "size-9 -me-2")}>
            <XIcon play="none" size={20} />
          </DialogClose>
        </div>
        {children}
      </DialogContent>
    </Dialog>
  )
}

const cleanName = (name: string) => name.toLowerCase().replace(/\s+/g, "-").replace(/[^\p{L}\p{N}_-]/gu, "").slice(0, 80)

function CreateWindow({ open }: { open: boolean }) {
  const act = useAct()
  return (
    <Window open={open} onClose={() => act.dialog(null)} title="Create a channel">
      <CreateBody />
    </Window>
  )
}

function CreateBody() {
  const chat = useChat()
  const act = useAct()
  const [step, setStep] = React.useState<"name" | "who">("name")
  const [name, setName] = React.useState("")
  const [hidden, setHidden] = React.useState("no")
  const [people, setPeople] = React.useState<string[]>(NONE)
  const id = React.useId()
  const taken = [...chat.channels.values()].some((channel) => channel.name === name.replace(/-+$/, ""))
  const field = React.useRef<HTMLInputElement>(null)
  return (
    <form
      className="flex min-h-0 flex-col px-7 pt-3 pb-7 max-md:px-5"
      onSubmit={(event) => {
        event.preventDefault()
        if (!name || taken) return field.current?.focus()
        if (step === "name") return setStep("who")
        act.dialog(null)
        act.create({ name: name.replace(/-+$/, ""), kind: hidden === "yes" ? "private" : "channel", people: [chat.me, ...people], createdBy: chat.me, createdAt: new Date(chat.now).toISOString() })
      }}
    >
      {step === "name" ? (
        <>
          <label htmlFor={id} className="pb-2 font-bold">
            Name
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-ink-2">
              <HashIcon play="none" size={17} />
            </span>
            <Input ref={field} id={id} autoFocus autoComplete="off" value={name} onChange={(event) => setName(cleanName(event.target.value))} aria-invalid={taken || undefined} aria-describedby={`${id}more`} placeholder="spring-catalogue" className={cn(textField, "ps-9 pe-12")} />
            <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-[13px] text-ink-2 tabular-nums">{80 - name.length}</span>
          </div>
          <p id={`${id}more`} aria-live="polite" className={cn("pt-2 text-[13px] leading-[18px] text-ink-2", taken && "text-danger-ink")}>
            {taken ? "There is a channel with this name. Pick another one." : "Channels are where people talk about one thing. Use a name that is easy to find."}
          </p>
          <fieldset className="mt-5">
            <legend className="pb-1 font-bold">Who can see it</legend>
            <RadioGroup value={hidden} onValueChange={setHidden} className="gap-0">
              {[["no", "Everyone in the company"], ["yes", "Only the people you add"]].map(([value, text]) => (
                <label key={value} className="flex h-9 cursor-pointer items-center gap-2.5 max-md:h-11">
                  <RadioGroupItem value={value} />
                  {text}
                </label>
              ))}
            </RadioGroup>
          </fieldset>
        </>
      ) : (
        <PeoplePicker label={`Add people to #${name}`} picked={people} onPicked={setPeople} />
      )}
      <div className="mt-7 flex items-center gap-3">
        <span className="flex-1 text-[13px] text-ink-2">Step {step === "name" ? 1 : 2} of 2</span>
        {step === "who" && (
          <Button type="button" variant="outline" className={outline} onClick={() => setStep("name")}>
            Back
          </Button>
        )}
        <Button type="submit" className={green} disabled={step === "name" && (!name || taken)}>
          {step === "name" ? "Next" : people.length ? "Create" : "Create without people"}
        </Button>
      </div>
    </form>
  )
}

/** A field for names with the people under it. */
function PeoplePicker({ label, picked, onPicked, without = NONE }: { label: string; picked: string[]; onPicked: (people: string[]) => void; without?: string[] }) {
  const chat = useChat()
  const id = React.useId()
  const [find, setFind] = React.useState("")
  const words = find.trim().toLowerCase()
  const shown = [...chat.people.values()].filter((person) => person.id !== chat.me && !without.includes(person.id) && person.name.toLowerCase().includes(words))
  const flip = (person: string) => {
    onPicked(picked.includes(person) ? picked.filter((item) => item !== person) : [...picked, person])
    setFind("")
  }
  return (
    <div className="flex min-h-0 flex-col">
      <label htmlFor={id} className="pb-2 font-bold">
        {label}
      </label>
      <Input
        id={id}
        autoFocus
        autoComplete="off"
        placeholder="Type a name"
        value={find}
        onChange={(event) => setFind(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && words && shown[0]) {
            event.preventDefault()
            flip(shown[0].id)
          }
          if (event.key === "Backspace" && !find) onPicked(picked.slice(0, -1))
        }}
        className={textField}
      />
      {picked.length > 0 && (
        <ul aria-label="Picked" className="flex flex-wrap gap-1.5 pt-2">
          {picked.map((person) => (
            <li key={person} className="flex h-7 items-center gap-1.5 rounded-[6px] bg-(--chip) ps-1 pe-0.5 text-[13px] font-bold max-md:h-10">
              <Face person={chat.people.get(person) ?? { id: person, name: "?" }} size={20} />
              {personName(chat, person)}
              <button type="button" aria-label={`Take ${personName(chat, person)} off`} onClick={() => flip(person)} className={cn(button, "size-6 rounded-[4px] max-md:size-9")}>
                <XIcon play="none" size={13} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <ul aria-label="People" className="-mx-2 mt-2 h-[240px] overflow-y-auto">
        {shown.map((person) => (
          <li key={person.id}>
            <button type="button" aria-pressed={picked.includes(person.id)} onClick={() => flip(person.id)} className="flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-[6px] px-2 text-start hover:bg-canvas focus-ring-inset">
              <Face person={person} size={28} />
              <b className="shrink-0 font-bold">{person.name}</b>
              <Presence person={person} />
              <span className="min-w-0 flex-1 truncate text-ink-2">{person.title}</span>
              {picked.includes(person.id) && <CheckIcon play="mount" size={18} className="text-(--link)" />}
            </button>
          </li>
        ))}
        {!shown.length && <li className="px-2 py-6 text-center text-ink-2">{words ? "Nobody by that name." : "Everyone is in."}</li>}
      </ul>
    </div>
  )
}

function DetailsWindow({ open, tab = "about", channel }: { open: boolean; tab?: string; channel: ChatChannel }) {
  const chat = useChat()
  const act = useAct()
  const dm = channel.kind === "dm"
  const name = channelName(chat, channel)
  return (
    <Window
      open={open}
      onClose={() => act.dialog(null)}
      className="h-[803px] max-h-[calc(100svh-40px)] sm:max-w-[580px]"
      title={
        <span className="flex min-w-0 items-center gap-1.5">
          <ChannelMark channel={channel} size={20} strong />
          <span className="truncate">{name}</span>
        </span>
      }
    >
      <DetailsBody key={tab} start={tab} channel={channel} dm={dm} />
    </Window>
  )
}

function DetailsBody({ start, channel, dm }: { start: string; channel: ChatChannel; dm: boolean }) {
  const chat = useChat()
  const act = useAct()
  const { can } = chat
  const [tab, setTab] = React.useState(start)
  const [find, setFind] = React.useState("")
  const [adding, setAdding] = React.useState(false)
  const [picked, setPicked] = React.useState<string[]>(NONE)
  const members = [...new Set([...channel.people, chat.me])]
  const shown = members.map((id) => chat.people.get(id) ?? { id, name: "Someone" }).filter((person) => person.name.toLowerCase().includes(find.trim().toLowerCase()))
  const trigger = "h-[37px] px-1.5 text-[13px] font-bold max-md:h-11"
  const card = "rounded-[12px] border border-line bg-page"
  return (
    <Tabs value={tab} onValueChange={setTab} className="min-h-0 flex-1 gap-0">
      <div className="shrink-0 border-b border-line px-7 pt-0.5 max-md:px-5">
        {can.update && (
          <div className="flex flex-wrap gap-2 pb-2">
            <button type="button" aria-pressed={!!channel.starred} onClick={() => act.update(channel.id, { starred: !channel.starred })} className={boxed}>
              <StarIcon variant={channel.starred ? "solid" : "outline"} play="click" size={15} />
              {channel.starred ? "Starred" : "Star"}
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger className={boxed}>
                {channel.notify === "none" ? <BellOffIcon play="none" size={15} /> : <BellIcon play="none" size={15} />}
                {NOTIFY.find(([value]) => value === (channel.notify ?? "all"))![1]}
                <ChevronDownIcon play="none" size={12} />
              </DropdownMenuTrigger>
              <DropdownMenuContent data-density="compact" className={cn(chat.pop, menuBox)}>
                <DropdownMenuRadioGroup value={channel.notify ?? "all"} onValueChange={(value) => act.update(channel.id, { notify: value as ChatChannel["notify"] })}>
                  {NOTIFY.map(([value, text]) => (
                    <DropdownMenuRadioItem key={value} value={value} className={menuRow}>
                      {text}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {can.call && (
              <button type="button" onClick={() => (act.dialog(null), act.call(channel.id))} className={boxed}>
                <HeadphonesIcon play="none" size={15} />
                Start a call
              </button>
            )}
          </div>
        )}
        <TabsList variant="line" className="gap-3 border-b-0 [&_[data-slot=tabs-indicator]]:bg-(--tab)!">
          <TabsTrigger value="about" className={trigger}>
            About
          </TabsTrigger>
          <TabsTrigger value="people" className={trigger}>
            People <span className="font-normal text-ink-2">{members.length}</span>
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="about" className="min-h-0 overflow-y-auto bg-canvas px-7 py-4 max-md:p-4">
        {!dm && (
          <div className={cn(card, "mb-4")}>
            <EditRow label="Channel name" value={channel.name ?? ""} clean={cleanName} required onSave={can.update && channel.createdBy === chat.me ? (value) => act.update(channel.id, { name: value }) : undefined} />
          </div>
        )}
        <div className={cn(card, "[&>:last-child]:border-b-0")}>
          <EditRow label="Topic" value={channel.topic ?? ""} empty="Add a topic" onSave={can.update ? (value) => act.update(channel.id, { topic: value }) : undefined} />
          {!dm && <EditRow label="Description" value={channel.about ?? ""} empty="Say what this channel is for" long onSave={can.update ? (value) => act.update(channel.id, { about: value }) : undefined} />}
          {channel.createdBy && (
            <div className="border-b border-line px-5 py-4">
              <b className="font-black">Made by</b>
              <p>
                {channel.createdBy === chat.me ? "You" : personName(chat, channel.createdBy)}
                {channel.createdAt && ` on ${chat.times.date(channel.createdAt)}`}
              </p>
            </div>
          )}
          {can.leave && (
            <button type="button" onClick={() => act.leave(channel.id)} className="flex h-[54px] w-full cursor-pointer items-center rounded-b-[11px] px-5 text-start font-bold text-danger-ink hover:bg-canvas focus-ring-inset">
              {dm ? "Close conversation" : "Leave channel"}
            </button>
          )}
        </div>
      </TabsContent>
      <TabsContent value="people" className="flex min-h-0 flex-col px-7 pt-5 pb-5 max-md:px-4">
        {adding ? (
          <>
            <PeoplePicker label={`Add people to ${dm ? "this conversation" : `#${channel.name}`}`} picked={picked} onPicked={setPicked} without={members} />
            <div className="mt-4 flex justify-end gap-3">
              <Button variant="outline" className={outline} onClick={() => (setAdding(false), setPicked(NONE))}>
                Cancel
              </Button>
              <Button
                className={green}
                disabled={!picked.length}
                onClick={() => {
                  act.update(channel.id, { people: [...channel.people, ...picked] }, picked.length === 1 ? `${personName(chat, picked[0])} is in` : `${picked.length} people are in`)
                  setAdding(false)
                  setPicked(NONE)
                }}
              >
                Add
              </Button>
            </div>
          </>
        ) : (
          <>
            <Input aria-label="Find people" placeholder="Find people" value={find} onChange={(event) => setFind(event.target.value)} className="h-9 rounded-[8px] text-[16px] max-md:h-11 md:text-[15px]" />
            <ul className="-mx-3 mt-3 min-h-0 flex-1 overflow-y-auto">
              {can.update && !dm && !find && (
                <li>
                  <button type="button" onClick={() => setAdding(true)} className="flex h-[52px] w-full cursor-pointer items-center gap-3 rounded-[8px] px-3 text-start font-bold hover:bg-canvas focus-ring-inset">
                    <span className="flex size-9 items-center justify-center rounded-[8px] bg-(--chip) text-(--link)">
                      <UserPlusIcon play="none" size={18} />
                    </span>
                    Add people
                  </button>
                </li>
              )}
              {shown.map((person) => (
                <li key={person.id} className="group/person flex items-center rounded-[8px] hover:bg-canvas">
                  <button type="button" onClick={() => (act.dialog(null), act.person(person.id))} className="flex h-[52px] min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-[8px] px-3 text-start focus-ring-inset">
                    <Face person={person} size={36} />
                    <b className="shrink-0 font-bold">
                      {person.name}
                      {person.id === chat.me && <span className="font-normal"> (you)</span>}
                    </b>
                    <Presence person={person} />
                    <span className="truncate text-ink-2">{person.title}</span>
                  </button>
                  {can.update && !dm && channel.createdBy === chat.me && person.id !== chat.me && (
                    <button
                      type="button"
                      onClick={() => act.update(channel.id, { people: channel.people.filter((id) => id !== person.id) })}
                      className={cn(linkText, "me-3 px-1 text-[13px] opacity-0 group-hover/person:opacity-100 focus-visible:opacity-100 max-md:h-10 max-md:opacity-100")}
                    >
                      Remove
                    </button>
                  )}
                </li>
              ))}
              {!shown.length && <li className="px-3 py-8 text-center text-ink-2">Nobody here by that name.</li>}
            </ul>
          </>
        )}
      </TabsContent>
    </Tabs>
  )
}

/** A line with a value that is changed in place. */
function EditRow({ label, value, empty, long, required, clean, onSave }: { label: string; value: string; empty?: string; long?: boolean; required?: boolean; clean?: (value: string) => string; onSave?: (value: string) => void }) {
  const [text, setText] = React.useState<string | null>(null)
  const id = React.useId()
  const opener = React.useRef<HTMLButtonElement>(null)
  const done = () => {
    setText(null)
    setTimeout(() => opener.current?.focus(), 0)
  }
  const save = () => {
    const next = (text ?? "").trim()
    if (required && !next) return
    if (next !== value) onSave?.(next)
    done()
  }
  const shared = {
    id,
    autoFocus: true,
    value: text ?? "",
    maxLength: long ? 500 : 250,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setText(clean ? clean(event.target.value) : event.target.value),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopPropagation()
        done()
      }
      if (event.key === "Enter" && (!long || event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        save()
      }
    },
  }
  return (
    <div className="border-b border-line px-5 py-4 last:border-b-0">
      <div className="flex justify-between gap-3">
        {text === null ? <b className="font-black">{label}</b> : <label htmlFor={id} className="pb-1.5 font-black">{label}</label>}
        {onSave && text === null && (
          <button ref={opener} type="button" aria-label={`Edit ${label.toLowerCase()}`} onClick={() => setText(value)} className={cn(linkText, "text-[13px] font-bold max-md:-my-2 max-md:h-10 max-md:px-2")}>
            Edit
          </button>
        )}
      </div>
      {text === null ? (
        <p className={cn("[overflow-wrap:anywhere]", !value && "text-ink-2")}>{value || empty || "None"}</p>
      ) : (
        <>
          {long ? <Textarea {...shared} rows={3} className="rounded-[8px] border-line-field text-[16px] md:text-[15px]" /> : <Input {...shared} className="h-9 rounded-[8px] text-[16px] max-md:h-11 md:text-[15px]" />}
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="outline" className={cn(outline, "h-8 text-[13px]")} onClick={done}>
              Cancel
            </Button>
            <Button className={cn(green, "h-8 text-[13px]")} disabled={required && !text.trim()} onClick={save}>
              Save
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

function ForwardWindow({ message, onClose }: { message: ChatMessage | null; onClose: () => void }) {
  return (
    <Window open={!!message} onClose={onClose} title="Forward this message">
      {message && <ForwardBody message={message} onClose={onClose} />}
    </Window>
  )
}

function ForwardBody({ message, onClose }: { message: ChatMessage; onClose: () => void }) {
  const chat = useChat()
  const act = useAct()
  const [find, setFind] = React.useState("")
  const [to, setTo] = React.useState<ChatChannel | null>(null)
  const [note, setNote] = React.useState("")
  const targets = useTargets(find, false).slice(0, 6)
  const id = React.useId()
  const send = () => {
    if (!to) return
    const channel = chat.channels.get(message.channel)
    const where = channel?.kind === "dm" ? "a direct message" : `<#${message.channel}>`
    const quoted = (message.text || message.files?.map((file) => file.name).join(", ") || "").split("\n").filter((line) => line !== "```").map((line) => `> ${line}`)
    act.send({ channel: to.id, text: [note.trim(), `> **${personName(chat, message.from)}** in ${where}`, ...quoted].filter(Boolean).join("\n"), files: NONE })
    onClose()
    toast.success(`Forwarded to ${channelName(chat, to)}`, { action: { label: "See it", onClick: () => act.open(to.id) } })
  }
  return (
    <form className="flex min-h-0 flex-col overflow-y-auto px-7 pt-3 pb-7 max-md:px-5" onSubmit={(event) => (event.preventDefault(), send())}>
      {to ? (
        <p className="flex h-11 items-center gap-2 rounded-[8px] border border-line-field px-3">
          <ChannelMark channel={to} />
          <b className="min-w-0 flex-1 truncate font-bold">{channelName(chat, to)}</b>
          <button type="button" className={cn(linkText, "text-[13px]")} onClick={() => setTo(null)}>
            Change
          </button>
        </p>
      ) : (
        <>
          <Input
            aria-label="Who to forward it to"
            autoFocus
            autoComplete="off"
            placeholder="A channel or a person"
            value={find}
            onChange={(event) => setFind(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && targets[0] && (event.preventDefault(), setTo(targets[0].channel!))}
            className={textField}
          />
          <ul aria-label="Conversations" className="-mx-2 mt-2">
            {targets.map((target) => (
              <li key={target.id}>
                <button type="button" onClick={() => setTo(target.channel!)} className="flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-[6px] px-2 text-start hover:bg-canvas focus-ring-inset max-md:h-11">
                  {target.view}
                </button>
              </li>
            ))}
            {!targets.length && <li className="px-2 py-3 text-ink-2">Nothing by that name.</li>}
          </ul>
        </>
      )}
      <label htmlFor={id} className="sr-only">
        Add a message
      </label>
      <Textarea id={id} rows={3} autoFocus={!!to} key={to ? "note" : "wait"} value={note} onChange={(event) => setNote(event.target.value)} onKeyDown={(event) => event.key === "Enter" && (event.metaKey || event.ctrlKey) && (event.preventDefault(), send())} placeholder="Add a message, if you like" className="mt-3 rounded-[8px] border-line-field text-[16px] md:text-[15px]" />
      <div className="mt-4 border-s-4 border-line ps-3">
        <p className="flex items-center gap-2">
          <Face person={chat.people.get(message.from) ?? { id: message.from, name: "?" }} size={20} />
          <b className="font-black">{personName(chat, message.from)}</b>
        </p>
        <p className="line-clamp-3 text-ink-2">{previewOf(message, chat)}</p>
      </div>
      <div className="mt-6 flex gap-3">
        {chat.can.link && (
          <Button type="button" variant="outline" className={outline} onClick={() => act.copyLink(message)}>
            <LinkIcon play="none" size={16} />
            Copy link
          </Button>
        )}
        <span className="flex-1" />
        <Button type="submit" className={green} disabled={!to}>
          Forward
        </Button>
      </div>
    </form>
  )
}

function RemoveWindow({ message, onClose, onRemove }: { message: ChatMessage | null; onClose: () => void; onRemove: (message: ChatMessage) => void }) {
  const chat = useChat()
  return (
    <AlertDialog open={!!message} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent data-density="compact" className={cn(chat.pop, box, "gap-0 p-7 sm:max-w-[520px]")}>
        <AlertDialogTitle className="text-[22px] leading-[30px] font-black">Delete this message?</AlertDialogTitle>
        <AlertDialogDescription className="pt-2 text-[15px] text-ink-2">It goes away for everyone. You cannot get it back.</AlertDialogDescription>
        {message && (
          <div className="mt-4 rounded-[8px] border border-line p-3">
            <p className="flex items-baseline gap-2">
              <b className="font-black">{personName(chat, message.from)}</b>
              <span className="text-[12px] text-ink-2">{chat.times.near(message.at, chat.now)}</span>
            </p>
            <p className="line-clamp-4">{previewOf(message, chat)}</p>
          </div>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <AlertDialogCancel className={outline}>Cancel</AlertDialogCancel>
          <AlertDialogAction className={cn(green, "bg-(--danger-fill) hover:bg-(--danger-fill) hover:brightness-90")} onClick={() => message && onRemove(message)}>
            Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

const STATUSES = [["📅", "In a meeting"], ["🚌", "On the way"], ["🎧", "Busy for a while"], ["🤒", "Not well"], ["🌴", "On holiday"], ["🏠", "Working from home"]]

function StatusWindow({ open }: { open: boolean }) {
  const act = useAct()
  return (
    <Window open={open} onClose={() => act.dialog(null)} title="Set a status">
      <StatusBody />
    </Window>
  )
}

function StatusBody() {
  const chat = useChat()
  const act = useAct()
  const now = chat.people.get(chat.me)?.status
  const [emoji, setEmoji] = React.useState(now?.emoji ?? "💬")
  const [text, setText] = React.useState(now?.text ?? "")
  return (
    <form
      className="flex flex-col px-7 pt-3 pb-7 max-md:px-5"
      onSubmit={(event) => {
        event.preventDefault()
        act.dialog(null)
        act.status(text.trim() ? { emoji, text: text.trim() } : null)
      }}
    >
      <div className="relative">
        <EmojiButton label="Emoji of your status" onPick={setEmoji} className={cn(button, "absolute start-1.5 top-1.5 z-10 size-8 rounded-[6px] text-[20px] hover:bg-fill")}>
          {emoji}
        </EmojiButton>
        <Input aria-label="Your status" autoFocus autoComplete="off" maxLength={80} placeholder="What should people know?" value={text} onChange={(event) => setText(event.target.value)} className={cn(textField, "ps-12")} />
      </div>
      <ul aria-label="Suggestions" className="-mx-2 mt-3">
        {STATUSES.map(([icon, words]) => (
          <li key={words}>
            <button type="button" onClick={() => (setEmoji(icon), setText(words))} className="flex h-9 w-full cursor-pointer items-center gap-3 rounded-[6px] px-3 text-start hover:bg-canvas focus-ring-inset max-md:h-11">
              <span className="w-6 text-[19px]">{icon}</span>
              {words}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end gap-3">
        {now && (
          <Button type="button" variant="outline" className={outline} onClick={() => (act.dialog(null), act.status(null))}>
            Clear status
          </Button>
        )}
        <Button type="submit" className={green} disabled={!text.trim()}>
          Save
        </Button>
      </div>
    </form>
  )
}

function SettingsWindow({ open, tab = "look" }: { open: boolean; tab?: string }) {
  const chat = useChat()
  const act = useAct()
  const { settings } = chat
  const [at, setAt] = React.useState(tab)
  const tabs = [["look", "Appearance", PaletteIcon], ["messages", "Messages", MessageIcon]] as const
  const name = React.useId()
  return (
    <Window open={open} onClose={() => act.dialog(null)} title="Preferences" wide className="h-[700px] max-h-[calc(100svh-40px)]">
      <Tabs value={at} onValueChange={setAt} orientation="vertical" className="min-h-0 flex-1 gap-0 px-3 pt-3 pb-3 max-md:flex-col">
        <TabsList className="w-[196px] shrink-0 flex-col items-stretch gap-0.5 px-2 max-md:w-full max-md:flex-row [&_[data-slot=tabs-indicator]]:rounded-[6px] [&_[data-slot=tabs-indicator]]:bg-(--pick)!">
          {tabs.map(([value, text, TabIcon]) => (
            <TabsTrigger key={value} value={value} className="h-8 justify-start gap-2.5 rounded-[6px] px-3 text-[15px] font-normal text-ink before:hidden hover:bg-canvas aria-selected:text-white! max-md:h-10">
              <TabIcon play="none" />
              {text}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="look" className="min-h-0 overflow-y-auto px-5 pb-4 max-md:px-2 max-md:pt-4">
          <h3 className="font-black">Colour of the frame</h3>
          <p className="pb-3 text-[13px] text-ink-2">Only you see it. Light and dark follow the app.</p>
          <div role="radiogroup" aria-label="Colour of the frame" className="grid grid-cols-3 gap-3 max-md:grid-cols-2">
            {THEMES.map((theme) => (
              <label key={theme.id} className="flex h-14 cursor-pointer items-center gap-3 rounded-[8px] border border-line px-2 hover:bg-canvas max-[360px]:gap-2 max-[360px]:px-1.5 has-checked:border-(--link) has-checked:shadow-[inset_0_0_0_1px_var(--link)] has-focus-visible:focus-outline">
                <input type="radio" name={name} value={theme.id} checked={settings.theme === theme.id} onChange={() => act.settings({ theme: theme.id })} className="sr-only" />
                <span aria-hidden className="size-10 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.15)]" style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }} />
                <b className="truncate text-[13px]">{theme.name}</b>
              </label>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="messages" className="min-h-0 overflow-y-auto px-5 pb-4 max-md:px-2 max-md:pt-4">
          <h3 className="pb-1 font-black">How messages look</h3>
          <RadioGroup value={settings.compact ? "compact" : "clean"} onValueChange={(value) => act.settings({ compact: value === "compact" })} className="gap-0">
            {[["clean", "With faces", "Each one has a picture and a name over it."], ["compact", "Compact", "Time, name and words on one line."]].map(([value, title, text]) => (
              <label key={value} className="flex cursor-pointer gap-2.5 py-2">
                <RadioGroupItem value={value} className="mt-1" />
                <span>
                  {title}
                  <span className="block text-[13px] leading-[18px] text-ink-2">{text}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
          <h3 className="pt-5 pb-1 font-black">When you press Enter</h3>
          <RadioGroup value={settings.enterSends ? "send" : "line"} onValueChange={(value) => act.settings({ enterSends: value === "send" })} className="gap-0">
            {[["send", "Send the message", "Shift and Enter makes a new line."], ["line", "Start a new line", "Command or Control with Enter sends."]].map(([value, title, text]) => (
              <label key={value} className="flex cursor-pointer gap-2.5 py-2">
                <RadioGroupItem value={value} className="mt-1" />
                <span>
                  {title}
                  <span className="block text-[13px] leading-[18px] text-ink-2">{text}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </TabsContent>
      </Tabs>
    </Window>
  )
}

const SHORTCUTS: [string, [string, string][]][] = [
  ["Around", [["Search or go to a conversation", "⌘K"], ["Conversation before or after", "⌥↑ ⌥↓"], ["The next one with something new", "⌥⇧↑ ⌥⇧↓"], ["Next part of the window", "F6"], ["Close the pane on the right", "⌘."], ["Set a status", "⌘⇧Y"], ["Start or leave a call", "⌘⇧H"]]],
  ["On a message, reached with ↑ and ↓", [["Reply in thread", "T"], ["React", "R"], ["Save for later", "A"], ["Edit", "E"], ["Forward", "F"], ["Pin", "P"], ["Mark unread", "U"], ["Copy link", "L"], ["Delete", "Delete"], ["Mark the conversation as read", "Esc"], ["Mark everything as read", "⇧Esc"]]],
  ["While you write", [["Change your last message", "↑"], ["New line", "⇧Enter"], ["Bold, italic, underline", "⌘B ⌘I ⌘U"], ["Strikethrough", "⌘⇧X"], ["Link", "⌘⇧U"], ["Quote", "⌘⇧9"], ["Code", "⌘⇧C"], ["Code block", "⌘⌥⇧C"], ["Numbered list", "⌘⇧7"], ["Bulleted list", "⌘⇧8"], ["A person, a channel, an emoji", "@ # :"]]],
]

function ShortcutsWindow({ open }: { open: boolean }) {
  const act = useAct()
  const mac = useMac()
  return (
    <Window open={open} onClose={() => act.dialog(null)} title="Keyboard shortcuts" className="max-h-[calc(100svh-40px)]">
      <div tabIndex={0} role="region" aria-label="Shortcuts" className="min-h-0 overflow-y-auto px-7 pb-7 focus-ring-inset max-md:px-5">
        {SHORTCUTS.map(([name, rows]) => (
          <section key={name}>
            <h3 className="pt-4 pb-1 font-black">{name}</h3>
            <dl>
              {rows.map(([what, keys]) => (
                <div key={what} className="flex min-h-9 items-center justify-between gap-4 border-b border-line-soft">
                  <dt>{what}</dt>
                  <dd className="flex shrink-0 gap-1">
                    {keysFor(keys, mac).split(" ").map((key) => (
                      <kbd key={key} className="rounded-[4px] border border-line bg-canvas px-1.5 text-[13px] leading-5 [font-family:inherit]">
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
    </Window>
  )
}

/* ---------------------------------------------------------- Small parts */

/** A square with a picture or the initials, and whether they are there. */
function Face({ person, size, presence, className }: { person: ChatPerson; size: number; /** What the dot stands on. */ presence?: true | "side" | "on" | "frame"; className?: string }) {
  const color = person.color ?? FACES[[...person.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % FACES.length]
  const radius = size > 60 ? 12 : size > 30 ? 8 : size > 22 ? 6 : 5
  return (
    <span className={cn("relative flex shrink-0", className)} style={{ width: size, height: size }}>
      <span aria-hidden className="flex size-full items-center justify-center overflow-hidden font-bold text-white" style={{ borderRadius: radius, background: color, fontSize: size * (size < 30 ? 0.44 : 0.38), lineHeight: 1 }}>
        {person.picture ?? initials(person.name)}
      </span>
      {presence && (
        <span
          className={cn(
            "absolute -end-[3px] -bottom-[3px] flex items-center justify-center rounded-full",
            size > 30 ? "size-[14px]" : "size-[11px]",
            presence === true ? "bg-page" : presence === "on" ? "bg-(--side-on)" : presence === "frame" ? "bg-(--frame-2)" : "bg-[color-mix(in_srgb,var(--frame-1),white_12%)] max-md:bg-page"
          )}
        >
          <Presence person={person} size={size > 30 ? 9 : 7} />
        </span>
      )}
    </span>
  )
}

function Presence({ person, size = 9 }: { person: ChatPerson; size?: number }) {
  const active = person.presence === "active"
  return (
    <span
      role="img"
      aria-label={active ? "Active" : "Away"}
      style={{ width: size, height: size }}
      className={cn("shrink-0 rounded-full", active ? "bg-(--here)" : "shadow-[inset_0_0_0_1.5px_currentColor] opacity-80")}
    />
  )
}

function ChannelMark({ channel, size = 16, strong, className }: { channel: ChatChannel; size?: number; strong?: boolean; className?: string }) {
  const chat = useChat()
  if (channel.kind === "dm") {
    const other = chat.people.get(channel.people[0] ?? chat.me)
    return other ? <Face person={other} size={size < 20 ? 20 : size} className={className} /> : null
  }
  const Mark = channel.kind === "private" ? LockIcon : HashIcon
  return <Mark play="none" size={size} strokeWidth={strong ? 2 : undefined} className={cn("shrink-0", !strong && "text-ink-2", className)} />
}

/** The face with a plus: add a reaction. */
function AddFace() {
  return (
    <svg aria-hidden viewBox="0 0 18 18" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.12} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.2 2.9a6.4 6.4 0 1 0 4.9 4.9M5.9 10.4a3.2 3.2 0 0 0 5.6 0M14.3 1.6v4.2M12.2 3.7h4.2" />
      <path d="M6.6 7.2v.2M10.8 7.2v.2" strokeWidth={1.9} />
    </svg>
  )
}

function Tip({ text, keys, side = "top", children }: { text: string; keys?: string; side?: "top" | "right" | "bottom"; children: React.ReactNode }) {
  const mac = useMac()
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} shortcut={keys && keysFor(keys, mac)} className={cn(look, "rounded-[8px] bg-(--night) font-bold text-white [&_kbd]:text-white/70 dark:shadow-[0_0_0_1px_rgb(255_255_255/0.2)]")}>
        {text}
      </TooltipContent>
    </Tooltip>
  )
}

function Notice({ icon, title, text, children }: { icon: React.ReactNode; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="m-auto flex max-w-[420px] flex-col items-center px-6 py-14 text-center">
      <span className="mb-4 flex size-14 items-center justify-center rounded-[14px] bg-fill text-ink-2 [&_svg]:size-7">{icon}</span>
      <h2 className="text-[18px] font-black text-(--strong)">{title}</h2>
      <p className="mt-1 text-ink-2">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}

function Loading() {
  const act = useAct()
  return (
    <div role="status" aria-label="Loading the messages" className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-[87px] shrink-0 items-start gap-3 border-b border-line px-5 pt-3 max-md:ps-1">
        <button type="button" aria-label="Back to the list" onClick={act.list} className={cn(tool, "-mt-1 md:hidden")}>
          <ArrowLeftIcon play="none" size={20} />
        </button>
        <Skeleton className="mt-1 h-5 w-40 rounded-[4px]" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-5 overflow-hidden px-5 pb-5">
        {[[30, 82], [22, 54, 70], [34, 90], [26, 40], [30, 76, 62]].map((lines, n) => (
          <div key={n} className="flex gap-2">
            <Skeleton className="size-9 shrink-0 rounded-[8px]" />
            <div className="flex flex-1 flex-col gap-2 pt-0.5">
              {lines.map((width, m) => (
                <Skeleton key={m} style={{ width: m ? `${width}%` : width * 4 }} className="h-3.5 max-w-full rounded-[4px]" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 pb-6">
        <Skeleton className="h-[118px] rounded-[8px]" />
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- Files */

const KINDS: Record<ChatFile["kind"], string> = { image: "Images", pdf: "PDFs", sheet: "Sheets", doc: "Documents", code: "Code", other: "Other" }
const KIND: Record<ChatFile["kind"], string> = { image: "Image", pdf: "PDF", sheet: "Spreadsheet", doc: "Document", code: "Code", other: "File" }

function kindOf(name: string): ChatFile["kind"] {
  const end = name.split(".").pop()?.toLowerCase() ?? ""
  if (/^(png|jpe?g|gif|webp|avif|svg|heic)$/.test(end)) return "image"
  if (end === "pdf") return "pdf"
  if (/^(csv|xlsx?|numbers|ods)$/.test(end)) return "sheet"
  if (/^(docx?|pages|txt|md|rtf|odt)$/.test(end)) return "doc"
  if (/^(js|ts|tsx|jsx|json|css|html|py|rb|go|rs|sh|sql|yml|yaml)$/.test(end)) return "code"
  return "other"
}

/** A file from their computer, as it shows until your server answers with its own. */
function fileOf(file: File, addresses: string[]): ChatFile {
  const kind = kindOf(file.name)
  const href = URL.createObjectURL(file)
  addresses.push(href)
  return { id: newId("file"), name: file.name, kind, size: file.size, href, ...(kind === "image" && { src: href }) }
}

const sizeOf = (bytes: number) => (bytes < 1000 ? `${bytes} bytes` : bytes < 1e6 ? `${Math.round(bytes / 1000)} KB` : `${(bytes / 1e6).toFixed(1)} MB`)

function FileTile({ kind, size = 36 }: { kind: ChatFile["kind"]; size?: number }) {
  const TileIcon = kind === "image" ? ImageIcon : kind === "code" ? CodeIcon : kind === "sheet" ? TableIcon : FileTextIcon
  return (
    <span aria-hidden className="flex shrink-0 items-center justify-center text-white" style={{ width: size, height: size, borderRadius: size > 30 ? 8 : 5, background: FILE_COLORS[kind] }}>
      <TileIcon play="none" size={Math.round(size / 2)} />
    </span>
  )
}

function DownloadLink({ file, className }: { file: ChatFile; className?: string }) {
  if (!file.href || !(safe(file.href) || file.href.startsWith("blob:"))) return null
  return (
    <a href={file.href} download={file.name} aria-label={`Download ${file.name}`} className={cn(tool, className)}>
      <DownloadIcon play="none" size={18} />
    </a>
  )
}

/** A file in a message. The line over it folds it. */
function FileCard({ file }: { file: ChatFile }) {
  const [open, setOpen] = React.useState(true)
  const picture = file.kind === "image" && (file.src || file.preview)
  return (
    <figure className={cn("w-[425px] max-w-full", picture && "w-[360px]", file.kind === "code" && "w-full max-w-[640px]")}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-6 max-w-full cursor-pointer items-center gap-1.5 rounded-[3px] text-[13px] text-ink-2 hover:text-ink focus-ring max-md:h-9">
        <span className="truncate">{picture || file.kind === "code" ? file.name : KIND[file.kind]}</span>
        <ChevronDownIcon play="none" size={12} className={cn("shrink-0 transition-transform duration-150 motion-reduce:transition-none", !open && "-rotate-90 rtl:rotate-90")} />
      </button>
      {open &&
        (picture ? (
          <div className="group/file relative overflow-hidden rounded-[8px] border border-line">
            {file.src ? (
              /* eslint-disable-next-line @next/next/no-img-element -- it runs in any React app */
              <img src={file.src} alt={file.name} className="max-h-[360px] w-full object-cover" />
            ) : (
              <div role="img" aria-label={file.name} className="aspect-[8/5] [&>svg]:size-full">
                {file.preview}
              </div>
            )}
            <DownloadLink file={file} className="absolute end-2 top-2 bg-(--surface) opacity-0 shadow-(--elev-pop) group-hover/file:opacity-100 focus-visible:opacity-100 max-md:opacity-100" />
          </div>
        ) : file.kind === "code" && file.code ? (
          <div className="overflow-hidden rounded-[8px] border border-line">
            <pre tabIndex={0} aria-label={file.name} className="max-h-[220px] overflow-auto bg-canvas py-2 font-mono text-[12px] leading-[18px] focus-ring-inset select-text">
              {file.code.split("\n").map((line, n) => (
                <code key={n} className="flex">
                  <span aria-hidden className="w-10 shrink-0 pe-3 text-end text-ink-2 select-none">
                    {n + 1}
                  </span>
                  <span className="pe-4 whitespace-pre">{line || " "}</span>
                </code>
              ))}
            </pre>
            <CodeFoot file={file} />
          </div>
        ) : (
          <div className="overflow-hidden rounded-[12px] border border-line bg-page">
            <div className="flex h-[61px] items-center gap-3 px-3">
              <FileTile kind={file.kind} />
              <span className="min-w-0 flex-1 leading-[19px]">
                <b className="block truncate font-bold">{file.name}</b>
                <span className="text-[13px] text-ink-2">
                  {KIND[file.kind]}
                  {file.size !== undefined && `, ${sizeOf(file.size)}`}
                </span>
              </span>
              <DownloadLink file={file} />
            </div>
            {file.preview && (
              <div aria-hidden className="h-[200px] overflow-hidden border-t border-line bg-white text-(--night)">
                {file.preview}
              </div>
            )}
          </div>
        ))}
    </figure>
  )
}

function CodeFoot({ file }: { file: ChatFile }) {
  const act = useAct()
  return (
    <div className="flex h-9 items-center justify-between border-t border-line ps-3 pe-1 text-[13px] text-ink-2 max-md:h-11">
      {file.code!.split("\n").length} lines
      <button type="button" onClick={() => act.copy(file.code!, "Code copied")} className={cn(tool, "w-auto gap-1.5 px-2 text-[13px] max-md:w-auto")}>
        <CopyIcon play="click" size={14} />
        Copy
      </button>
    </div>
  )
}

/* -------------------------------------------------------------- Helpers */

/** When it goes away, the focus goes back to what had it before. */
function useReturn(on: boolean) {
  const [before] = React.useState(() => (typeof document === "undefined" ? null : document.activeElement))
  React.useEffect(
    () => () => {
      if (on && before instanceof HTMLElement && before.isConnected && document.activeElement === document.body) before.focus({ preventScroll: true })
    },
    [on, before]
  )
}

/** Functions that never change, over ones that do, so a row that did not change is not drawn again. */
function useStable<T extends object>(handlers: T): T {
  const latest = React.useRef(handlers)
  React.useLayoutEffect(() => {
    latest.current = handlers
  })
  const names = Object.keys(handlers).join()
  return React.useMemo(() => {
    const call = (name: string) => (...args: never[]) => (latest.current as unknown as Record<string, (...args: never[]) => unknown>)[name](...args)
    return Object.fromEntries(names.split(",").map((name) => [name, call(name)])) as T
  }, [names])
}

/** The time it is. The one of the last message until the page runs in a browser, so both draw the same. */
function useNow(now: string | undefined, messages: ChatMessage[]) {
  const [real, setReal] = React.useState<number | null>(null)
  React.useEffect(() => {
    if (now) return
    const tick = () => setReal(Date.now())
    const first = setTimeout(tick, 0)
    const timer = setInterval(tick, 30000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [now])
  return now ? Date.parse(now) : (real ?? Date.parse(messages.at(-1)?.at ?? "2026-01-01T09:00"))
}

const noChange = () => () => {}
const useMac = () => React.useSyncExternalStore(noChange, () => /mac|iphone|ipad/i.test(navigator.platform), () => true)
const keysFor = (keys: string, mac: boolean) => (mac ? keys : keys.replace(/⌘/g, "Ctrl+").replace(/⌥/g, "Alt+").replace(/⇧/g, "Shift+"))

const same = (a: Place, b: Place) => a.view === b.view && a.channel === b.channel && a.query === b.query
/** What a message goes by from the moment it is sent. */
const keyOf = (message: ChatMessage) => message.sentAs ?? message.id
const joinNames = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`)

/** The messages after one. All of them when it is not there. */
function after(messages: ChatMessage[], id: string | null | undefined) {
  const at = id ? messages.findLastIndex((message) => message.id === id || message.sentAs === id) : -1
  return messages.slice(at + 1)
}
/** New answers in a thread. One they never opened has none. */
const newReplies = (replies: ChatMessage[], mark: string | null | undefined, me: string) => (mark === undefined ? NONE : after(replies, mark).filter((reply) => reply.from !== me))
const isMyThread = (parent: ChatMessage | undefined, replies: ChatMessage[], me: string) => !!parent && (parent.from === me || replies.some((reply) => reply.from === me) || isForMe(parent, me))

function sortMessages(all: ChatMessage[]) {
  const byId = new Map<string, ChatMessage>()
  const inChannel = new Map<string, ChatMessage[]>()
  const inThread = new Map<string, ChatMessage[]>()
  const add = (map: Map<string, ChatMessage[]>, key: string, message: ChatMessage) => {
    const list = map.get(key)
    if (list) list.push(message)
    else map.set(key, [message])
  }
  for (const message of all) {
    byId.set(message.id, message)
    if (message.replyTo) add(inThread, message.replyTo, message)
    if (!message.replyTo || message.alsoInChannel) add(inChannel, message.channel, message)
  }
  return { byId, inChannel, inThread }
}

function toggled(reactions: ChatMessage["reactions"], emoji: string, me: string, on: boolean) {
  const list = reactions ?? NONE
  if (!list.some((reaction) => reaction.emoji === emoji)) return on ? [...list, { emoji, by: [me] }] : list
  return list
    .map((reaction) => (reaction.emoji === emoji ? { emoji, by: [...reaction.by.filter((id) => id !== me), ...(on ? [me] : [])] } : reaction))
    .filter((reaction) => reaction.by.length)
}

/** Every way a time is written here. */
function timesIn(timeZone?: string) {
  const make = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat("en-US", { timeZone, ...options })
    return (at: string | number) => formatDate(at, format)
  }
  const clock = make({ hour: "numeric", minute: "2-digit" })
  const day = (at: string | number) => {
    const [month, date, year] = numbers(at).split("/")
    return `${year}-${month}-${date}`
  }
  const numbers = make({ year: "numeric", month: "2-digit", day: "2-digit" })
  const weekday = make({ weekday: "long" })
  const month = make({ month: "long" })
  const short = make({ month: "short", day: "numeric" })
  const full = make({ dateStyle: "full", timeStyle: "short" })
  /* A day such as 2026-12-22 at noon, so no time zone moves it to the next one. */
  const noon = (key: string) => `${key}T12:00:00`
  const inWords = (key: string) => {
    const at = new Date(noon(key))
    const date = at.getDate()
    const end = date > 3 && date < 21 ? "th" : (["th", "st", "nd", "rd"][date % 10] ?? "th")
    return { weekday: at.toLocaleDateString("en-US", { weekday: "long" }), date: `${at.toLocaleDateString("en-US", { month: "long" })} ${date}${end}`, year: at.getFullYear() }
  }
  const DAY = 86400000
  const apart = (a: string, b: string) => Math.round((Date.parse(noon(a)) - Date.parse(noon(b))) / DAY)
  function dayName(key: string, now: number) {
    const today = day(now)
    const from = apart(today, key)
    if (from === 0) return "Today"
    if (from === 1) return "Yesterday"
    const words = inWords(key)
    return `${words.weekday}, ${words.date}${key.slice(0, 4) === today.slice(0, 4) ? "" : `, ${words.year}`}`
  }
  /* In their own zone when there is one. Otherwise on the clock of the computer. */
  const wall = new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
  const ahead = (ms: number) => {
    const part = Object.fromEntries(wall.formatToParts(ms).map(({ type, value }) => [type, Number(value)]))
    return Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute) - Math.floor(ms / 60000) * 60000
  }
  const at = (now: number, days: number, hour: number) => {
    const [year, month, date] = day(now).split("-").map(Number)
    const wanted = Date.UTC(year, month - 1, date + days, hour)
    return new Date(wanted - ahead(wanted - ahead(wanted))).toISOString()
  }
  const monday = (now: number) => ((8 - new Date(`${day(now)}T12:00:00Z`).getUTCDay()) % 7 || 7)
  return {
    clock,
    day,
    full,
    dayName,
    date: (value: string) => inWords(day(value)).date,
    /** "2 hours ago". */
    ago(value: string, now: number) {
      const minutes = Math.round((now - Date.parse(value)) / 60000)
      if (minutes < 1) return "just now"
      if (minutes < 60) return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`
      if (minutes < 1440) return minutes < 120 ? "1 hour ago" : `${Math.floor(minutes / 60)} hours ago`
      return `${short(value)} at ${clock(value)}`
    },
    /** "Today at 2:54 PM". */
    near(value: string, now: number) {
      const from = apart(day(now), day(value))
      return `${from === 0 ? "today" : from === 1 ? "yesterday" : from > 0 && from < 7 ? `on ${weekday(value)}` : `on ${short(value)}`} at ${clock(value)}`
    },
    /** For the end of a row. */
    short(value: string, now: number) {
      const from = apart(day(now), day(value))
      const minutes = Math.round((now - Date.parse(value)) / 60000)
      if (minutes >= 0 && minutes < 60) return minutes < 1 ? "Just now" : `${minutes} min`
      return from === 0 ? clock(value) : from === 1 ? "Yesterday" : from > 0 && from < 7 ? weekday(value) : short(value)
    },
    /** "tomorrow at 9:00 AM". */
    soon(value: string, now: number) {
      const to = apart(day(value), day(now))
      return `${to === 0 ? "today" : to === 1 ? "tomorrow" : to > 0 && to < 7 ? `on ${weekday(value)}` : `on ${month(value)} ${Number(day(value).slice(8))}`} at ${clock(value)}`
    },
    there: (now: number, zone: string) => {
      try {
        return new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(now)
      } catch {
        return clock(now)
      }
    },
    remind: (now: number) => [
      { name: "In 20 minutes", at: new Date(now + 20 * 60000).toISOString() },
      { name: "In 1 hour", at: new Date(now + 60 * 60000).toISOString() },
      { name: "In 3 hours", at: new Date(now + 180 * 60000).toISOString() },
      { name: "Tomorrow at 9:00 AM", at: at(now, 1, 9) },
      { name: "Next Monday at 9:00 AM", at: at(now, monday(now), 9) },
    ],
    later: (now: number) => [
      { name: "Tomorrow at 9:00 AM", at: at(now, 1, 9) },
      { name: "Tomorrow at 1:00 PM", at: at(now, 1, 13) },
      { name: "Monday at 9:00 AM", at: at(now, monday(now), 9) },
    ],
    pause: (now: number) => [
      { name: "For 30 minutes", at: new Date(now + 30 * 60000).toISOString() },
      { name: "For 1 hour", at: new Date(now + 60 * 60000).toISOString() },
      { name: "For 2 hours", at: new Date(now + 120 * 60000).toISOString() },
      { name: "Until tomorrow", at: at(now, 1, 9) },
    ],
  }
}

export { PlumChatScreen }
export type {
  ChatCall,
  ChatChannel,
  ChatDraft,
  ChatFile,
  ChatMessage,
  ChatPerson,
  ChatSaved,
  ChatScheduled,
  ChatStatus,
  PlumChatActions,
  PlumChatDialog,
  PlumChatScreenProps,
  PlumChatSettings,
  PlumChatTheme,
  PlumChatView,
  SendInfo,
}
