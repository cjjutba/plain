"use client"

import * as React from "react"
import "@fontsource-variable/inter"

import { useFlow, useFrom, useHandOver, useLatest, useOnce, useStepShown, useVisit } from "@/lib/block-hooks"
import { attempt, formatDate, initials, localDay, minorUnits, money, newId, type ActionError, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ClockIcon } from "@/components/icons/clock"
import { FileTextIcon } from "@/components/icons/file-text"
import { GlobeIcon } from "@/components/icons/globe"
import { HomeIcon } from "@/components/icons/home"
import { MapPinIcon } from "@/components/icons/map-pin"
import { PlusIcon } from "@/components/icons/plus"
import { ReceiptIcon } from "@/components/icons/receipt"
import { SearchIcon } from "@/components/icons/search"
import { ShieldIcon } from "@/components/icons/shield"
import { StoreIcon } from "@/components/icons/store"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"

/*
 * The application a company fills in to open a business account: where it is
 * registered, what it is, who owns it, the papers that prove it, and a page to
 * check it all. Every step asks one thing in a narrow column. The button
 * floats at the bottom in the same place each time, and rows that are an
 * answer go on when they are pressed. Any answer on the review opens its
 * step and comes back to the review.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow, and
 * the dialogs and the list that open over the page carry the same tokens.
 * --popup is a dialog, --menu the list under a field, --tile the circle behind
 * an icon, --over a row under the pointer, --off a button that waits for an answer and --glow the light that
 * drifts behind it all.
 */
const look = [
  "[font-family:'Inter_Variable',Inter,system-ui,sans-serif] [--elev-card:none] [--motion-press:0.98]",
  "[--page:#f2f6fb] [--canvas:#f2f6fb] [--surface:rgb(255_255_255/0.8)] [--popup:#ffffff] [--menu:#ffffff] [--group:#f2f5f9]",
  "[--ink:#141c26] [--ink-2:#4f5966] [--ink-3:#4b5561] [--field:rgb(255_255_255/0.85)] [--field-over:#ffffff] [--over:rgb(20_50_90/0.07)] [--fill:rgb(20_50_90/0.09)] [--hover:rgb(20_50_90/0.12)] [--tile:rgb(20_50_90/0.09)] [--tag:#dfe6ef]",
  "[--line:#dbe2ea] [--line-field:#6f7b89] [--edge:#6f7b89] [--brand:#2459c4] [--brand-ink:#ffffff] [--focus:#2459c4] [--tint:#dde7fb]",
  "[--danger:#c62f3d] [--danger-ink:#b3202f] [--wrong:#fbe4e4] [--warn-ink:#8a5000] [--ok-ink:#0b6b50] [--off:#d3dae2] [--off-ink:#56606c]",
  "[--glow:#c9dffa] [--blend:darken] [--under:0_3px_10px_rgb(20_40_70/0.3)] [--elev-pop:0_16px_48px_rgb(20_40_70/0.24)]",
  "dark:[--page:#000d1a] dark:[--canvas:#000d1a] dark:[--surface:rgb(255_255_255/0.1)] dark:[--popup:#212c37] dark:[--menu:#3c4650] dark:[--group:#303a42]",
  "dark:[--ink:#ffffff] dark:[--ink-2:rgb(255_255_255/0.74)] dark:[--ink-3:rgb(255_255_255/0.62)] dark:[--field:rgb(255_255_255/0.14)] dark:[--field-over:rgb(255_255_255/0.24)] dark:[--over:rgb(255_255_255/0.14)] dark:[--fill:rgb(255_255_255/0.2)] dark:[--hover:rgb(255_255_255/0.24)] dark:[--tile:rgb(255_255_255/0.1)] dark:[--tag:rgb(255_255_255/0.14)]",
  "dark:[--line:rgb(255_255_255/0.14)] dark:[--line-field:rgb(255_255_255/0.3)] dark:[--edge:rgb(255_255_255/0.6)] dark:[--brand:#7ba7ff] dark:[--brand-ink:#000d1a] dark:[--focus:#7ba7ff] dark:[--tint:rgb(111_160_255/0.2)]",
  "dark:[--danger:#ff7480] dark:[--danger-ink:#ff8d97] dark:[--wrong:#46141a] dark:[--warn-ink:#ff9f0a] dark:[--ok-ink:#35d0ad] dark:[--off:#4d4d4d] dark:[--off-ink:#c9c9c9]",
  "dark:[--glow:rgb(0_47_93)] dark:[--blend:lighten] dark:[--under:0_3px_8px_rgb(255_255_255/0.45)] dark:[--elev-pop:0_12px_40px_rgb(0_0_0/0.5)]",
]

/* A new step slides in from the side it lies on. The light drifts: three soft
   circles on one slow round, a third of the way apart. On the last page the
   sheet is ticked line by line, and then the seal comes down on it. */
const MOTION = `
@keyframes midnight-in{from{opacity:0;translate:var(--from) 0}}
@keyframes midnight-rise{from{opacity:0;translate:0 8px}}
@keyframes midnight-seal{from{opacity:0;scale:1.5}}
@keyframes midnight-wait{50%{opacity:0.45}}
@keyframes midnight-a{50%{translate:13% 13%}}
@keyframes midnight-b{50%{translate:-11% 38%}}
@keyframes midnight-c{50%{translate:16% -14%}}
@media (prefers-reduced-motion:reduce){@keyframes midnight-in{from{opacity:0}}@keyframes midnight-rise{from{opacity:0}}@keyframes midnight-seal{from{opacity:0}}}
`

const EASE = "ease-[cubic-bezier(0.15,0.5,0.5,1)]"
const small = "text-[12px] leading-[18px]"
const quiet = "text-[14px] leading-5 text-ink-2"
const link = "cursor-pointer rounded-[4px] text-brand underline-offset-4 hover:underline focus-ring"
const box = cn(
  "relative block min-h-14 w-full rounded-2xl bg-field text-start text-[16px] leading-[22px] text-ink shadow-[inset_0_0_0_1px_var(--line-field)] transition-[background-color,box-shadow] duration-300",
  EASE
)
const pill = cn(
  "h-[52px] w-full rounded-full px-6 text-[16px] leading-6 font-medium transition-[background-color,color,box-shadow,scale] duration-300",
  EASE,
  "aria-disabled:opacity-100"
)
const main = cn(
  pill,
  "bg-ink text-page shadow-(--under) hover:bg-[color-mix(in_srgb,var(--ink),var(--page)_10%)]",
  "aria-disabled:bg-(--off) aria-disabled:text-(--off-ink) aria-disabled:shadow-none aria-disabled:hover:bg-(--off)"
)
const second = cn(pill, "bg-fill text-ink hover:bg-hover")
const panel = "overflow-hidden rounded-2xl bg-surface"
const row = cn("flex w-full cursor-pointer items-center gap-4 px-4 text-start transition-colors duration-300 scroll-mb-32 focus-ring-inset hover:bg-(--over)", EASE)
const popup = cn(look, "gap-0 overflow-hidden rounded-[24px] border-0 bg-(--popup) p-0 text-[16px] leading-[22px] text-ink [--surface:var(--group)] dark:[--surface:var(--group)] sm:max-w-[400px]")
/* The tick boxes are ink, like the main button. */
const tick = "size-5 scroll-mb-40 rounded-[6px] [--brand-ink:var(--page)] [--brand:var(--ink)] bg-transparent"

const STOPPED = "The upload stopped."
const UPLOADING = "A document is still uploading. Wait until it is done."
const WRONG = "Something went wrong and nothing was saved. Try again."
/** The files a document can be. */
const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"]

type MidnightOnboardingStep =
  | "country"
  | "type"
  | "company"
  | "address"
  | "role"
  | "activity"
  | "industry"
  | "customers"
  | "volume"
  | "owners"
  | "documents"
  | "upload"
  | "review"
  | "submitted"

/** `founded` is yyyy-mm-dd. */
type MidnightCompany = { name: string; tradeName: string; number: string; founded: string }
type MidnightAddress = { line1: string; line2: string; city: string; postcode: string }
/** Money a month in whole units of the currency. Without `to` it is more than `from`. */
type MidnightVolume = { currency: string; from: number; to?: number }
/** `share` is the percentage they own, 0 for someone who owns nothing. */
type MidnightOwner = { id: string; firstName: string; lastName: string; alias: string; director: boolean; shareholder: boolean; share: number }
type MidnightFile = { id: string; name: string; size: number }
type MidnightPaper = { id: string; files: MidnightFile[]; note: string }
type MidnightRole = "only" | "one-of" | "representative"

/** Everything they answered. */
type MidnightApplication = {
  /** The code of the country, such as "SG". */
  country: string
  /** The legal form, as it is written in the list or as they typed it. */
  type: string
  /** They want to hear about new things. */
  updates: boolean
  company: MidnightCompany
  address: MidnightAddress
  role: MidnightRole | ""
  activity: string
  industry: string
  customers: string[]
  volume: MidnightVolume | null
  owners: MidnightOwner[]
  documents: MidnightPaper[]
}

type MidnightCountry = { code: string; name: string; currency: string; /** It has no postcodes. */ noPostcode?: boolean; /** Yours, on a square of 24 that is cut to a circle. Without one it is ours, or the code when we have none. */ flag?: React.ReactNode }
type MidnightChoice = { value: string; label: string; text?: string }
/** `words` are the starts of words that make it a suggestion when they are in the description. */
type MidnightIndustry = MidnightChoice & { words?: string[] }
/** `when` leaves it out for applications that don't need it. */
type MidnightDocument = { id: string; title: string; text: string; exampleHref?: string; when?: (application: MidnightApplication) => boolean }
/** A company your search found. What it knows is filled in. */
type MidnightCompanyResult = Partial<MidnightCompany> & { name: string; address?: Partial<MidnightAddress> }
type MidnightUpload = { document: string; file: File; /** From 0 to 1. */ onProgress: (part: number) => void; signal: AbortSignal }

const COUNTRIES: MidnightCountry[] = [
  { code: "AU", name: "Australia", currency: "AUD" },
  { code: "AT", name: "Austria", currency: "EUR" },
  { code: "BE", name: "Belgium", currency: "EUR" },
  { code: "BR", name: "Brazil", currency: "BRL" },
  { code: "BG", name: "Bulgaria", currency: "EUR" },
  { code: "CA", name: "Canada", currency: "CAD" },
  { code: "HR", name: "Croatia", currency: "EUR" },
  { code: "CY", name: "Cyprus", currency: "EUR" },
  { code: "CZ", name: "Czechia", currency: "CZK" },
  { code: "DK", name: "Denmark", currency: "DKK" },
  { code: "EE", name: "Estonia", currency: "EUR" },
  { code: "FI", name: "Finland", currency: "EUR" },
  { code: "FR", name: "France", currency: "EUR" },
  { code: "DE", name: "Germany", currency: "EUR" },
  { code: "GR", name: "Greece", currency: "EUR" },
  { code: "HK", name: "Hong Kong", currency: "HKD", noPostcode: true },
  { code: "HU", name: "Hungary", currency: "HUF" },
  { code: "IS", name: "Iceland", currency: "ISK" },
  { code: "IN", name: "India", currency: "INR" },
  { code: "IE", name: "Ireland", currency: "EUR" },
  { code: "IT", name: "Italy", currency: "EUR" },
  { code: "JP", name: "Japan", currency: "JPY" },
  { code: "LV", name: "Latvia", currency: "EUR" },
  { code: "LT", name: "Lithuania", currency: "EUR" },
  { code: "LU", name: "Luxembourg", currency: "EUR" },
  { code: "MT", name: "Malta", currency: "EUR" },
  { code: "MX", name: "Mexico", currency: "MXN" },
  { code: "NL", name: "Netherlands", currency: "EUR" },
  { code: "NZ", name: "New Zealand", currency: "NZD" },
  { code: "NO", name: "Norway", currency: "NOK" },
  { code: "PH", name: "Philippines", currency: "PHP" },
  { code: "PL", name: "Poland", currency: "PLN" },
  { code: "PT", name: "Portugal", currency: "EUR" },
  { code: "RO", name: "Romania", currency: "RON" },
  { code: "SG", name: "Singapore", currency: "SGD" },
  { code: "SK", name: "Slovakia", currency: "EUR" },
  { code: "SI", name: "Slovenia", currency: "EUR" },
  { code: "ES", name: "Spain", currency: "EUR" },
  { code: "SE", name: "Sweden", currency: "SEK" },
  { code: "CH", name: "Switzerland", currency: "CHF" },
  { code: "AE", name: "United Arab Emirates", currency: "AED", noPostcode: true },
  { code: "GB", name: "United Kingdom", currency: "GBP" },
  { code: "US", name: "United States", currency: "USD" },
]

const TYPES = [
  "Private limited company",
  "Public limited company",
  "Limited liability company (LLC)",
  "Corporation",
  "Limited liability partnership",
  "Limited partnership",
  "General partnership",
  "Sole trader",
  "Cooperative",
  "Charity or non-profit",
]

const INDUSTRIES: MidnightIndustry[] = [
  { value: "agriculture", label: "Farming, fishing or forestry", words: ["farm", "fish", "crop", "forest", "livestock"] },
  { value: "building", label: "Building work or property", words: ["builder", "building", "construct", "property", "rent", "renovat", "plumb"] },
  { value: "consulting", label: "Consulting or business services", words: ["consult", "advis", "account", "legal", "recruit"] },
  { value: "design", label: "Design, media or marketing", words: ["design", "brand", "market", "advert", "video", "photo", "studio", "content"] },
  { value: "education", label: "Education or training", words: ["teach", "school", "course", "train", "tutor", "educat"] },
  { value: "energy", label: "Energy or raw materials", words: ["energy", "solar", "mining", "oil", "gas"] },
  { value: "events", label: "Events, arts or entertainment", words: ["event", "music", "art", "film", "game", "ticket"] },
  { value: "finance", label: "Financial services or holdings", words: ["financ", "invest", "insur", "loan", "holding"] },
  { value: "food", label: "Food and drink", words: ["food", "restaurant", "cafe", "coffee", "bak", "drink", "catering"] },
  { value: "health", label: "Health, fitness or personal care", words: ["health", "clinic", "fitness", "gym", "beauty", "care", "dental"] },
  { value: "retail", label: "Shops, wholesale or making things", words: ["shop", "retail", "wholesale", "store", "manufactur", "furniture", "clothes", "handmade"] },
  { value: "software", label: "Software or IT services", words: ["software", "app", "website", "saas", "platform", "hosting", "web"] },
  { value: "transport", label: "Transport, vehicles or delivery", words: ["transport", "deliver", "taxi", "vehicle", "car", "logistic", "courier"] },
  { value: "travel", label: "Travel or places to stay", words: ["travel", "hotel", "tour", "hostel"] },
  { value: "other", label: "Something else" },
]

const CUSTOMERS: MidnightChoice[] = [
  { value: "people", label: "People, for themselves" },
  { value: "small", label: "Small businesses" },
  { value: "large", label: "Large companies" },
  { value: "public", label: "Public bodies or non-profits" },
  { value: "marketplaces", label: "Marketplaces that sell for us" },
]

const VOLUMES = [{ from: 0, to: 10_000 }, { from: 10_000, to: 50_000 }, { from: 50_000, to: 250_000 }, { from: 250_000, to: 1_000_000 }, { from: 1_000_000 }]
/* For currencies whose unit is small, so ten thousand of them is not a sum a company thinks in. */
const SCALE: Record<string, number> = { JPY: 100, INR: 100, ISK: 100, HUF: 100, PHP: 50, CZK: 20, MXN: 20, NOK: 10, SEK: 10, DKK: 10, HKD: 10 }

const DOCUMENTS: MidnightDocument[] = [
  { id: "registration", title: "Proof of registration", text: "The certificate or extract from the company register. It has to show the full name and number, and be less than six months old." },
  { id: "business", title: "Proof of what you do", text: "An invoice, a contract or an order from the last three months, with the name of the business on it." },
  {
    id: "authority",
    title: "Letter that says you may apply",
    text: "Signed by a director. It has to name you and say that you may open an account for the company.",
    when: (application) => application.role === "representative",
  },
]

const EMPTY: MidnightApplication = {
  country: "",
  type: "",
  updates: false,
  company: { name: "", tradeName: "", number: "", founded: "" },
  address: { line1: "", line2: "", city: "", postcode: "" },
  role: "",
  activity: "",
  industry: "",
  customers: [],
  volume: null,
  owners: [],
  documents: [],
}

const PLAIN_DATE = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" })
const fullName = (owner: { firstName: string; lastName: string }) => `${owner.firstName} ${owner.lastName}`.trim()
const roundShare = (share: number) => Math.round(share * 100) / 100
const totalShare = (owners: MidnightOwner[]) => roundShare(owners.reduce((sum, o) => sum + (o.shareholder ? o.share : 0), 0))
const fileSize = (bytes: number) => (bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`)

function volumeText({ currency, from, to }: MidnightVolume) {
  const sum = (n: number) => money(n * minorUnits(currency), currency, { maximumFractionDigits: 0 })
  if (!to) return `More than ${sum(from)}`
  return from ? `${sum(from)} to ${sum(to)}` : `Up to ${sum(to)}`
}

/** What an owner does and owns, in words. */
function partOf(owner: MidnightOwner) {
  if (owner.director && owner.shareholder) return "Director and shareholder"
  return owner.director ? "Director" : "Shareholder"
}

type Problem = [field: string, text: string]
type Rules = { country?: MidnightCountry; minText: number; minShare: number; today?: string }

/* The one place that knows what an answer needs. The button, the messages, the review and the last check all ask it. */
function problemsOf(step: MidnightOnboardingStep, a: MidnightApplication, { country, minText, minShare, today = "9999-12-31" }: Rules): Problem[] {
  const found: Problem[] = []
  const need = (ok: unknown, field: string, text: string) => void (ok || found.push([field, text]))
  if (step === "country") need(country, "country", "Pick the country it is registered in.")
  if (step === "type") need(a.type.trim(), "type", "Pick the legal form. If it isn't in the list, write it yourself.")
  if (step === "company") {
    need(a.company.name.trim(), "name", "Enter the name in the company register.")
    need(/^[\p{L}\d][\p{L}\d ./-]{3,}$/u.test(a.company.number.trim()), "number", "Enter the registration number. It has at least four letters or digits.")
    need(/^\d{4}-\d\d-\d\d$/.test(a.company.founded), "founded", "Enter the date it was registered.")
    if (a.company.founded) need(a.company.founded <= today && a.company.founded >= "1500-01-01", "founded", "This date has to be in the past.")
  }
  if (step === "address") {
    need(a.address.line1.trim(), "line1", "Enter the street and number.")
    need(a.address.city.trim(), "city", "Enter the city or town.")
    need(a.address.postcode.trim() || country?.noPostcode, "postcode", "Enter the postcode.")
  }
  if (step === "role") need(a.role, "role", "Pick the one that fits you.")
  if (step === "activity") {
    const left = minText - a.activity.trim().length
    need(left <= 0, "activity", a.activity.trim() ? `Say a little more. ${left} more ${left === 1 ? "character" : "characters"} will do.` : "Say what the business does.")
  }
  if (step === "industry") need(a.industry, "industry", "Pick an industry.")
  if (step === "customers") need(a.customers.length, "customers", "Pick at least one.")
  if (step === "volume") need(a.volume && a.volume.currency === country?.currency, "volume", a.volume ? "The country changed, so pick the amount again." : "Pick an amount.")
  if (step === "owners") {
    need(a.owners.length, "owners", "Add at least one person.")
    if (a.owners.length) need(a.owners.some((o) => o.director), "owners", "One of them has to be a director. Open a person to change what they do.")
    if (a.role === "only") need(a.owners.length < 2, "owners", "You said you are the only director and shareholder. Remove the others, or change that answer.")
    need(totalShare(a.owners) <= 100, "owners", "The shares add up to more than 100%.")
    need(a.owners.every((o) => !o.shareholder || o.share >= minShare), "owners", `Only list shares of ${minShare}% or more.`)
  }
  return found
}

/* ---- Small parts ---- */

/* Flags on a square of 24, cut to a circle, with only what can be seen at this size. */
const down = (...colours: string[]) => colours.map((fill, n) => <path key={n} d={`M${(24 / colours.length) * n} 0h24v24h-24Z`} fill={fill} />)
const across = (...colours: string[]) => colours.map((fill, n) => <path key={n} d={`M0 ${(24 / colours.length) * n}h24v24h-24Z`} fill={fill} />)
const plus = (d: string, colour: string, width: number) => <path d={d} stroke={colour} strokeWidth={width} />
const nordic = (ground: string, wide: string, thin?: string) => (
  <>
    {across(ground)}
    {plus("M9 0v24M0 12h24", wide, 5)}
    {thin && plus("M9 0v24M0 12h24", thin, 2.5)}
  </>
)
const union = (
  <>
    {across("#012169")}
    {plus("m0 0 24 24M24 0 0 24", "#fff", 4.5)}
    {plus("m0 0 24 24M24 0 0 24", "#c8102e", 1.6)}
    {plus("M12 0v24M0 12h24", "#fff", 7)}
    {plus("M12 0v24M0 12h24", "#c8102e", 4)}
  </>
)
const dots = (fill: string, size: number, ...at: [number, number][]) => at.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={size} fill={fill} />)
const southern = (star: string) => (
  <>
    {across("#012169")}
    <g transform="translate(1.5 2) scale(0.46)">
      <path d="M0 0h24v24H0Z" fill="#012169" />
      {union}
    </g>
    {dots(star, 1.2, [17.5, 5.5], [17.5, 18.5], [14.5, 11.5], [20.5, 10.5])}
  </>
)
/* A shield at the hoist, for the flags that carry their arms. */
const shield = "M5 7.5h7v5.5c0 2.3-1.5 3.7-3.5 4.5-2-.8-3.5-2.2-3.5-4.5Z"

const FLAGS: Record<string, React.ReactNode> = {
  AE: <>{across("#00843d", "#fff", "#1a1a1a")}<path d="M0 0h7.5v24H0Z" fill="#ef3340" /></>,
  AT: across("#ed2939", "#fff", "#ed2939"),
  AU: <>{southern("#fff")}{dots("#fff", 1.8, [7, 17.5])}</>,
  BE: down("#1a1a1a", "#fdda24", "#ef3340"),
  BG: across("#fff", "#00966e", "#d62612"),
  BR: <>{across("#009c3b")}<path d="m12 4 10 8-10 8L2 12Z" fill="#ffdf00" />{dots("#002776", 4, [12, 12])}</>,
  CA: <>{down("#d80621", "#fff", "#fff", "#d80621")}<path d="m12 6 1.3 2.4 1.4-.7-.6 3.1 1.8-1 .3 1.3 1.5.2-2.3 2.6.3 1.3-3.2-.4v2.7h-1v-2.7l-3.2.4.3-1.3-2.3-2.6 1.5-.2.3-1.3 1.8 1-.6-3.1 1.4.7Z" fill="#d80621" /></>,
  CH: <>{across("#da291c")}{plus("M12 6v12M6 12h12", "#fff", 4)}</>,
  CY: <>{across("#fff")}<path d="M5 12c1-2 4-2 6-3l7-3-3.5 4c1 2-2 4-5 4.2C7 14.5 5.5 14 5 12Z" fill="#d57800" /><path d="M7.5 17c3 1.5 6 1.5 9 0" fill="none" stroke="#4e5b31" strokeWidth="1.5" /></>,
  CZ: <>{across("#fff", "#d7141a")}<path d="M0 0v24l12-12Z" fill="#11457e" /></>,
  DE: across("#1a1a1a", "#dd0000", "#ffce00"),
  DK: nordic("#c8102e", "#fff"),
  EE: across("#0072ce", "#1a1a1a", "#fff"),
  ES: across("#c60b1e", "#ffc400", "#ffc400", "#c60b1e"),
  FI: nordic("#fff", "#003580"),
  FR: down("#0a2a8c", "#fff", "#ef233c"),
  GB: union,
  GR: <>{across("#0d5eaf", "#fff", "#0d5eaf", "#fff", "#0d5eaf", "#fff", "#0d5eaf")}<path d="M0 0h13.7v13.7H0Z" fill="#0d5eaf" />{plus("M8 0v13.7M0 7h13.7", "#fff", 2.6)}</>,
  HK: <>{across("#de2910")}{[0, 72, 144, 216, 288].map((turn) => <ellipse key={turn} cx="12" cy="7.8" rx="2.1" ry="3.4" fill="#fff" transform={`rotate(${turn} 12 12)`} />)}</>,
  HR: <>{across("#e2001a", "#fff", "#171796")}<path d="M8 7h8v9H8Z" fill="#fff" /><path d="M8 7h2.7v3H8ZM13.3 7H16v3h-2.7ZM10.7 10h2.6v3h-2.6ZM8 13h2.7v3H8ZM13.3 13H16v3h-2.7Z" fill="#e2001a" /></>,
  HU: across("#ce2939", "#fff", "#477050"),
  IE: down("#169b62", "#fff", "#ff883e"),
  IN: <>{across("#ff9933", "#fff", "#138808")}<circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" /></>,
  IS: nordic("#02529c", "#fff", "#dc1e35"),
  IT: down("#009246", "#fff", "#ce2b37"),
  JP: <>{across("#fff")}{dots("#bc002d", 6, [12, 12])}</>,
  LT: across("#fdb913", "#006a44", "#c1272d"),
  LU: across("#ef3340", "#fff", "#00a3e0"),
  LV: across("#9d2235", "#9d2235", "#fff", "#9d2235", "#9d2235"),
  MT: down("#fff", "#cf142b"),
  MX: <>{down("#006847", "#fff", "#ce1126")}<circle cx="12" cy="12" r="2" fill="none" stroke="#8c6a2f" strokeWidth="1.5" /></>,
  NL: across("#ae1c28", "#fff", "#21468b"),
  NO: nordic("#ba0c2f", "#fff", "#00205b"),
  NZ: southern("#cc142b"),
  PH: <>{across("#0038a8", "#ce1126")}<path d="M0 0v24l13-12Z" fill="#fff" />{dots("#fcd116", 2.2, [5, 12])}</>,
  PL: across("#fff", "#dc143c"),
  PT: <>{down("#046a38", "#046a38", "#da291c", "#da291c", "#da291c")}{dots("#ffe900", 3.5, [9.6, 12])}{dots("#da291c", 1.7, [9.6, 12])}</>,
  RO: down("#002b7f", "#fcd116", "#ce1126"),
  SE: nordic("#006aa7", "#fecc00"),
  SG: <>{across("#ee2536", "#fff")}{dots("#fff", 3.5, [8, 6.5])}{dots("#ee2536", 3.2, [9.6, 6.5])}{dots("#fff", 0.6, [12, 4.5], [14, 6], [10.5, 6], [13.2, 8.2], [11.2, 8.2])}</>,
  SI: <>{across("#fff", "#005da4", "#ed1c24")}<path d={shield} fill="#005da4" /><path d="m6 13.5 2.5-3 2.5 3Z" fill="#fff" /></>,
  SK: <>{across("#fff", "#0b4ea2", "#ee1c25")}<path d={shield} fill="#ee1c25" stroke="#fff" strokeWidth="0.8" />{plus("M8.5 8.5v7M6.5 10.3h4M6 12.5h5", "#fff", 1)}</>,
  US: <>{across("#b31942", "#fff", "#b31942", "#fff", "#b31942", "#fff", "#b31942", "#fff", "#b31942")}<path d="M0 0h13v13.3H0Z" fill="#0a3161" />{dots("#fff", 0.8, [4, 5.5], [7, 4], [10, 5.5], [4, 9.5], [7, 8], [10, 9.5], [7, 11.5])}</>,
}

function Flag({ country, className }: { country: MidnightCountry; className?: string }) {
  const code = country.code.toUpperCase()
  const flag = country.flag ?? FLAGS[code]
  return (
    <span
      aria-hidden
      className={cn("relative grid size-6 shrink-0 place-items-center overflow-hidden rounded-full bg-(--tile) text-[10px] leading-none font-semibold text-ink after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_0_1px_rgb(20_28_38/0.14)]", className)}
    >
      {flag ? (
        <svg viewBox="0 0 24 24" className="size-full">
          {flag}
        </svg>
      ) : (
        code.slice(0, 2)
      )}
    </span>
  )
}

function Tile({ tone, children }: { tone?: "file"; children: React.ReactNode }) {
  return (
    <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-(--tile) text-[14px] font-medium text-ink", tone && "bg-(--tint) text-brand")}>
      {children}
    </span>
  )
}

/** The words under a field, or what is wrong with it. */
function Under({ id, hint, error, count }: { id: string; hint?: React.ReactNode; error?: React.ReactNode; count?: React.ReactNode }) {
  if (!hint && !error && count === undefined) return null
  return (
    <div className={cn("flex justify-between gap-4 px-4 pt-1", small)}>
      {error ? (
        <p id={id} role="alert" className="animate-[midnight-rise_200ms] font-medium text-danger-ink">
          {error}
        </p>
      ) : (
        <p id={id} className="text-ink-2">
          {hint}
        </p>
      )}
      {count !== undefined && <span className="shrink-0 text-ink-2 tabular-nums">{count}</span>}
    </div>
  )
}

type FieldProps = {
  id: string
  label: string
  hint?: React.ReactNode
  error?: React.ReactNode
  count?: React.ReactNode
  end?: React.ReactNode
}

const floating = cn(
  "pointer-events-none absolute start-4 top-1.5 text-[12px] leading-[18px] text-ink-2 transition-[top,font-size,line-height] duration-200",
  EASE,
  "peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[16px] peer-placeholder-shown:leading-[22px]",
  "peer-focus:top-1.5 peer-focus:text-[12px] peer-focus:leading-[18px]"
)

/** A field with its label inside. The label moves up when there is something in it. */
function Field({ id, label, hint, error, count, end, className, ...props }: FieldProps & Omit<React.ComponentProps<"input">, "id">) {
  return (
    <div className={className}>
      <div className={cn(box, "hover:bg-(--field-over)", error && "bg-(--wrong) shadow-[inset_0_0_0_1px_var(--danger)] hover:bg-(--wrong)")}>
        <input
          id={id}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? `${id}-under` : undefined}
          className={cn("peer h-14 w-full scroll-mb-40 appearance-none rounded-2xl bg-transparent px-4 pt-[15px] text-start text-[16px] leading-[22px] text-ink focus-ring", end && "pe-14")}
          {...props}
        />
        <label htmlFor={id} className={floating}>
          {label}
        </label>
        {end && <span className="pointer-events-none absolute end-4 top-4 grid size-6 place-items-center text-ink-2">{end}</span>}
      </div>
      <Under id={`${id}-under`} hint={hint} error={error} count={count} />
    </div>
  )
}

/** The same field as a button, for an answer that is picked from a list. */
function PickField({ label, value, lead, error, end, ref, className, ...props }: Omit<FieldProps, "count"> & { value?: string; lead?: React.ReactNode } & React.ComponentProps<"button">) {
  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-describedby={error ? `${props.id}-under` : undefined}
        className={cn(box, "flex min-h-14 cursor-pointer items-center gap-2 px-4 focus-ring hover:bg-(--field-over)", error && "bg-(--wrong) shadow-[inset_0_0_0_1px_var(--danger)] hover:bg-(--wrong)", className)}
        {...props}
      >
        {lead}
        <span className={cn("min-w-0 flex-1", value && "-mt-1")}>
          <span className={cn("block text-ink-2", value && "text-[12px] leading-[18px]")}>{label}</span>
          {value && <span className="block truncate">{value}</span>}
        </span>
        <span className="grid size-6 shrink-0 place-items-center text-ink-2">{end}</span>
      </button>
      <Under id={`${props.id}-under`} error={error} />
    </>
  )
}

/** An answer from an earlier step that can't be changed here. */
function Locked({ label, value }: { label: string; value: string }) {
  return (
    <dl className="flex min-h-14 flex-col justify-center rounded-2xl bg-(--over) px-4 pb-1 text-ink-3">
      <dt className={small}>{label}</dt>
      <dd className="text-[16px] leading-[22px]">{value}</dd>
    </dl>
  )
}

/** A row that is an answer or opens something. */
function Row({ lead, title, text, tag, on, busy, className, ...props }: { lead?: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; tag?: string; on?: boolean; busy?: boolean } & Omit<React.ComponentProps<"button">, "title">) {
  return (
    <li>
      <button type="button" aria-current={on ? "true" : undefined} className={cn(row, lead || tag || text ? "min-h-[76px] py-3" : "min-h-[52px] py-3.5", className)} {...props}>
        {lead}
        <span className={cn("min-w-0 flex-1", tag && "-mt-1")}>
          <span className={cn("block text-[16px] leading-[22px]", lead && "font-medium")}>{title}</span>
          {text && <span className={cn("block", quiet)}>{text}</span>}
          {tag && <span className="mt-1.5 block w-fit rounded-full bg-(--tag) px-2 text-[11px] leading-[18px] font-semibold">{tag}</span>}
        </span>
        <span className="grid size-6 shrink-0 place-items-center text-ink-2">
          {busy ? <Spinner label="Saving" /> : on ? <CheckIcon size={20} strokeWidth={2} className="text-ink" /> : <ChevronRightIcon size={18} strokeWidth={1.75} className="rtl:-scale-x-100" />}
        </span>
      </button>
    </li>
  )
}

/** A tick box with words that are part of it. */
function Tick({ id, on, onChange, title, text, error, children, className }: { id: string; on: boolean; onChange: (on: boolean) => void; title: string; text?: string; error?: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 px-4 transition-colors duration-300 hover:bg-(--over)", text ? "min-h-[76px] py-3" : "min-h-14", className)}>
      <span className="grid size-6 shrink-0 place-items-center">
        <Checkbox id={id} checked={on} aria-invalid={error ? true : undefined} aria-describedby={text ? `${id}-text` : undefined} onCheckedChange={(next) => onChange(next === true)} className={tick} />
      </span>
      {/* The words reach to the edges of the row, so all of it can be pressed. */}
      <span className={cn("min-w-0 flex-1", text && "-my-3")}>
        <label htmlFor={id} className={cn("block cursor-pointer", text ? "pt-3 font-medium" : "py-[17px]")}>
          {title}
        </label>
        {text && (
          <label htmlFor={id} id={`${id}-text`} className={cn("block cursor-pointer pb-3", quiet)}>
            {text}
          </label>
        )}
      </span>
      {children}
    </div>
  )
}

/* ---- Lists with a search ---- */

type Found = { key: string; title: string; text?: string; lead?: React.ReactNode; on?: boolean }

/* The cursor stays in the search while the arrows move through the list under it. */
function useOptions(count: number, onPick: (index: number) => void) {
  const id = React.useId()
  const [at, setAt] = React.useState(-1)
  const active = Math.min(at, count - 1)
  const move = (to: number) => {
    setAt(to)
    document.getElementById(`${id}-${to}`)?.scrollIntoView({ block: "nearest" })
  }
  return {
    reset: (to: number) => setAt(to),
    list: { id, role: "listbox" as const },
    option: (n: number) => ({ id: `${id}-${n}`, role: "option" as const, "aria-selected": n === active, onClick: () => onPick(n), onPointerMove: () => n !== at && setAt(n) }),
    input: {
      role: "combobox" as const,
      "aria-expanded": count > 0,
      "aria-controls": id,
      "aria-autocomplete": "list" as const,
      "aria-activedescendant": active >= 0 ? `${id}-${active}` : undefined,
      autoComplete: "off",
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "ArrowDown") move(Math.min(active + 1, count - 1))
        else if (event.key === "ArrowUp") move(Math.max(active - 1, 0))
        else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
          if (active >= 0) onPick(active)
        } else return
        event.preventDefault()
      },
    },
  }
}

type Finding = { state: "idle" | "busy" | "ready" | "failed"; message?: string }

/** A dialog with a search and what it finds. Give it all the rows, or a `find` that asks for them. */
function Finder({
  open,
  title,
  label,
  rows,
  find,
  other,
  onOther,
  onPick,
  onClose,
  onCloseAutoFocus,
}: {
  open: boolean
  title?: string
  label: string
  rows?: Found[]
  find?: (query: string) => Promise<{ rows: Found[]; message?: string }>
  other?: string
  onOther?: () => void
  onPick: (key: string) => void
  onClose: () => void
  onCloseAutoFocus?: (event: Event) => void
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        aria-describedby={undefined}
        className={cn(popup, "sm:h-[640px] max-sm:h-[calc(100dvh-2rem)]")}
        onCloseAutoFocus={onCloseAutoFocus}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).querySelector<HTMLElement>("input")?.focus()
        }}
      >
        <FinderBody {...{ title, label, rows, find, other, onOther, onPick, onClose }} />
      </DialogContent>
    </Dialog>
  )
}

/* On its own, so it starts empty each time the dialog opens. */
function FinderBody({ title, label, rows, find, other, onOther, onPick, onClose }: Omit<React.ComponentProps<typeof Finder>, "open" | "onCloseAutoFocus">) {
  const [query, setQuery] = React.useState("")
  const [found, setFound] = React.useState<Found[]>([])
  const [finding, setFinding] = React.useState<Finding>({ state: rows ? "ready" : "idle" })
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  /* Only the last question counts. An answer to an older one is dropped. */
  const turn = React.useRef(0)
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(
    () => () => {
      clearTimeout(timer.current)
      turn.current = -1
    },
    []
  )

  const words = query.trim().toLowerCase()
  const shown = rows ? rows.filter((r) => `${r.title} ${r.key}`.toLowerCase().includes(words)) : found
  const options = useOptions(shown.length, (n) => onPick(shown[n].key))

  async function ask(text: string) {
    if (!find) return
    const mine = ++turn.current
    setFinding({ state: "busy" })
    const answer = await find(text)
    if (mine !== turn.current) return
    setFound(answer.rows)
    options.reset(answer.rows.length ? 0 : -1)
    setFinding(answer.message ? { state: "failed", message: answer.message } : { state: "ready" })
  }

  function type(text: string) {
    setQuery(text)
    options.reset(text.trim() ? 0 : -1)
    if (rows) return
    clearTimeout(timer.current)
    turn.current++
    if (text.trim().length < 2) {
      setFound([])
      setFinding({ state: "idle" })
      return
    }
    setFinding({ state: "busy" })
    timer.current = setTimeout(() => ask(text.trim()), 300)
  }

  const { state, message } = finding
  const none = state === "ready" && !shown.length
  return (
    <>
      <div className="px-6 pt-6 pb-4">
        <DialogTitle className={title ? "pb-4 text-[20px] leading-7 font-bold" : "sr-only"}>{title ?? label}</DialogTitle>
        <div className="flex items-center gap-4">
          <div className="relative min-w-0 flex-1">
            <SearchIcon size={20} strokeWidth={1.5} className="pointer-events-none absolute start-2.5 top-2 text-ink" />
            <input
              {...options.input}
              ref={input}
              value={query}
              aria-label={label}
              placeholder={label}
              onChange={(event) => type(event.target.value)}
              className="h-9 w-full rounded-full bg-field ps-9 pe-9 text-[16px] leading-5 text-ink shadow-[inset_0_0_0_1px_var(--line-field)] transition-colors duration-300 placeholder:text-ink-2 focus-ring hover:bg-(--field-over) sm:text-[14px]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear"
                className="absolute end-1.5 top-1.5 grid size-6 cursor-pointer place-items-center rounded-full focus-ring"
                onClick={() => {
                  type("")
                  input.current?.focus()
                }}
              >
                <span className="grid size-[18px] place-items-center rounded-full bg-ink-2 text-(--popup)">
                  <XIcon size={12} strokeWidth={2} />
                </span>
              </button>
            )}
          </div>
          <button type="button" className={cn(link, "py-2 text-[14px] leading-5 font-medium")} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>

      <p role="status" className="sr-only">
        {state === "busy" ? "Searching" : state === "ready" && query ? `${shown.length} found` : ""}
      </p>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 [scrollbar-color:var(--line-field)_transparent] [scrollbar-width:thin]">
        <div className={panel}>
          {state === "idle" && (
            <div className="flex min-h-[76px] items-center gap-4 px-4 text-ink-2">
              <Tile>
                <SearchIcon size={20} strokeWidth={1.75} />
              </Tile>
              What you search for shows here
            </div>
          )}
          {other && state !== "idle" && state !== "busy" && (
            <button type="button" className={cn(row, "min-h-[52px] font-medium text-brand")} onClick={onOther}>
              {other}
            </button>
          )}
          {state === "busy" && (
            <div aria-hidden className="grid gap-5 p-4 py-5">
              {["70%", "52%", "61%"].map((width, n) => (
                <span key={width} style={{ width, animationDelay: `${n * 120}ms` }} className="h-3 animate-[midnight-wait_1500ms_ease-in-out_infinite] rounded-full bg-fill motion-reduce:animate-none" />
              ))}
            </div>
          )}
          {state === "failed" && (
            <div role="alert" className="grid gap-1 p-4">
              {message}
              <button type="button" className={cn(link, "justify-self-start font-medium")} onClick={() => {
                  input.current?.focus()
                  ask(query.trim())
                }}>
                Search again
              </button>
            </div>
          )}
          {none && <p className="p-4 text-ink-2">Nothing found for “{query.trim()}”. Check the spelling, or try fewer words.</p>}
          {state === "ready" && shown.length > 0 && (
            <ul {...options.list} aria-label={title ?? label}>
              {shown.map((r, n) => (
                <li key={r.key} {...options.option(n)} className={cn("flex cursor-pointer items-center gap-4 px-4 aria-selected:bg-(--over)", r.lead ? "min-h-[76px]" : "min-h-[52px] py-[15px]")}>
                  {r.lead}
                  <span className="min-w-0 flex-1">
                    <span className={cn("block", (r.text || r.lead) && "font-medium")}>{r.title}</span>
                    {r.text && <span className={cn("block", quiet)}>{r.text}</span>}
                  </span>
                  {r.on && (
                    <>
                      <span className="sr-only">Picked</span>
                      <CheckIcon size={20} strokeWidth={2} />
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

/** The legal form: a field that opens a list under it, with a search. */
function TypeField({ id, value, types, error, onChange }: { id: string; value: string; types: string[]; error?: string; onChange: (type: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const [own, setOwn] = React.useState(!!value && !types.includes(value))

  if (own) {
    const pick = (
      <button
        type="button"
        className={link}
        onClick={() => {
          onChange("")
          setOwn(false)
          setTimeout(() => document.getElementById(id)?.focus())
        }}
      >
        Pick from the list
      </button>
    )
    return <Field id={id} label="Legal form" value={value} error={error && <>{error} {pick}</>} hint={pick} maxLength={80} onChange={(event) => onChange(event.target.value)} />
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <PickField id={id} label="Legal form" value={value} error={error} end={<ChevronDownIcon size={20} strokeWidth={1.75} className={cn("transition-[rotate] duration-200", open && "rotate-180")} />} />
      </PopoverTrigger>
      <PopoverContent
        data-density="comfortable"
        aria-label="Legal form"
        align="start"
        sideOffset={8}
        className={cn(look, "flex max-h-[min(343px,var(--radix-popover-content-available-height))] w-(--radix-popover-trigger-width) flex-col overflow-hidden rounded-2xl border-0 bg-(--menu) p-0 text-[16px] leading-[22px] text-ink")}
      >
        <TypeList
          types={types}
          onPick={(type) => {
            onChange(type)
            setOpen(false)
          }}
          onOther={() => {
            onChange("")
            setOwn(true)
            setOpen(false)
            setTimeout(() => document.getElementById(id)?.focus(), 50)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function TypeList({ types, onPick, onOther }: { types: string[]; onPick: (type: string) => void; onOther: () => void }) {
  const [query, setQuery] = React.useState("")
  const shown = types.filter((type) => type.toLowerCase().includes(query.trim().toLowerCase()))
  const options = useOptions(shown.length, (n) => onPick(shown[n]))
  return (
    <>
      <div className="relative shrink-0">
        <input
          {...options.input}
          value={query}
          aria-label="Search legal forms"
          placeholder="Search"
          className="h-14 w-full rounded-2xl bg-transparent ps-4 pe-14 text-[16px] text-ink placeholder:text-ink-2 focus-ring-inset"
          onChange={(event) => {
            setQuery(event.target.value)
            options.reset(event.target.value ? 0 : -1)
          }}
        />
        <SearchIcon size={22} strokeWidth={1.5} className="pointer-events-none absolute end-[17px] top-[17px]" />
      </div>
      <ul {...options.list} aria-label="Legal forms" className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:var(--line-field)_transparent] [scrollbar-width:thin]">
        {shown.map((type, n) => (
          <li key={type} {...options.option(n)} className="cursor-pointer px-4 py-3 aria-selected:bg-fill">
            {type}
          </li>
        ))}
        {!shown.length && <li className="px-4 py-3 text-ink-2">Nothing in the list has that in its name.</li>}
      </ul>
      <button type="button" className={cn("h-14 shrink-0 cursor-pointer rounded-2xl font-medium text-brand focus-ring-inset hover:underline dark:text-[color-mix(in_srgb,var(--brand),var(--ink)_35%)]")} onClick={onOther}>
        It isn&apos;t in the list
      </button>
    </>
  )
}

/* ---- The people ---- */

type Draft = Omit<MidnightOwner, "share"> & { share: string }

function OwnerDialog({ start, owners, minShare, onSave, onRemove, onClose, onCloseAutoFocus }: { start: Draft | null; owners: MidnightOwner[]; minShare: number; onSave: (owner: MidnightOwner) => void; onRemove: (id: string) => void; onClose: () => void; onCloseAutoFocus?: (event: Event) => void }) {
  return (
    <Dialog open={!!start} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        className={cn(popup, "sm:h-[640px] max-sm:h-[calc(100dvh-2rem)]")}
        onCloseAutoFocus={onCloseAutoFocus}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).querySelector<HTMLElement>("input")?.focus()
        }}
      >
        {start && <OwnerForm {...{ start, owners, minShare, onSave, onRemove, onClose }} />}
      </DialogContent>
    </Dialog>
  )
}

function OwnerForm({ start, owners, minShare, onSave, onRemove, onClose }: Omit<React.ComponentProps<typeof OwnerDialog>, "start" | "onCloseAutoFocus"> & { start: Draft }) {
  const id = React.useId()
  const [draft, setDraft] = React.useState(start)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [scrolled, setScrolled] = React.useState(false)
  const [about, setAbout] = React.useState(false)
  const [added, setAdded] = React.useState("")
  const form = React.useRef<HTMLFormElement>(null)
  React.useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(""), 2800)
    return () => clearTimeout(timer)
  }, [added])

  const set = (patch: Partial<Draft>) => {
    setDraft({ ...draft, ...patch })
    setErrors({})
  }
  const others = owners.filter((o) => o.id !== draft.id)
  const listed = others.length < owners.length
  const share = Number.parseFloat(draft.share.replace(",", ".")) || 0
  const left = roundShare(100 - totalShare(others))
  const wrong: Record<string, string> = {}
  if (!draft.firstName.trim()) wrong.first = "Enter the first name."
  if (!draft.lastName.trim()) wrong.last = "Enter the last name."
  if (!draft.director && !draft.shareholder) wrong.part = "Pick at least one of the two."
  else if (draft.shareholder && share < minShare) wrong.share = `Enter ${minShare}% or more. Leave this off for a smaller share.`
  else if (draft.shareholder && share > left) wrong.share = left > 0 ? `Only ${left}% is left. The others own the rest.` : "The others already own 100%."
  const ready = !Object.keys(wrong).length

  function save(more: boolean) {
    if (!ready) {
      setErrors(wrong)
      const first = Object.keys(wrong)[0]
      document.getElementById(`${id}-${first === "part" ? "director" : first}`)?.focus()
      /* The last message is at the end of what scrolls, under the buttons. */
      if (first === "part" || first === "share") setTimeout(() => document.getElementById(`${id}-share-under`)?.scrollIntoView({ block: "center" }))
      return
    }
    const owner = { ...draft, firstName: draft.firstName.trim(), lastName: draft.lastName.trim(), alias: draft.alias.trim(), share: draft.shareholder ? roundShare(share) : 0 }
    onSave(owner)
    if (!more) return onClose()
    setAdded(fullName(owner))
    setDraft({ id: newId("person"), firstName: "", lastName: "", alias: "", director: false, shareholder: false, share: "" })
    document.getElementById(`${id}-first`)?.focus()
  }

  return (
    <form
      ref={form}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        /* The page under the dialog is a form too, and React would hand this on to it. */
        event.stopPropagation()
        save(false)
      }}
    >
      <div className="relative flex h-[52px] shrink-0 items-center justify-center pt-1">
        <button type="button" aria-label="Close" className="absolute start-4 top-3 grid size-9 cursor-pointer place-items-center rounded-full transition-colors duration-300 focus-ring hover:bg-(--over)" onClick={onClose}>
          <XIcon size={20} strokeWidth={1.75} />
        </button>
        <span aria-hidden className={cn("font-medium transition-opacity duration-100", scrolled ? "opacity-100" : "opacity-0")}>
          Personal details
        </span>
      </div>
      <div
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 [scrollbar-color:var(--line-field)_transparent] [scrollbar-width:thin]"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 6)}
      >
        <DialogTitle className={cn("pt-1 text-[24px] leading-[30px] font-bold tracking-normal transition-opacity duration-100", scrolled && "opacity-0")}>Personal details</DialogTitle>
        <DialogDescription className="sr-only">The name, and what they do or own.</DialogDescription>
        <div className="grid gap-4 pt-4">
          <Field id={`${id}-first`} label="First name" autoComplete="off" value={draft.firstName} error={errors.first} maxLength={80} onChange={(event) => set({ firstName: event.target.value })} />
          <Field id={`${id}-last`} label="Last name" autoComplete="off" value={draft.lastName} error={errors.last} maxLength={80} onChange={(event) => set({ lastName: event.target.value })} />
          <Field
            id={`${id}-alias`}
            label="Other name"
            autoComplete="off"
            value={draft.alias}
            maxLength={80}
            onChange={(event) => set({ alias: event.target.value })}
            hint={
              <>
                Only if they have one.{" "}
                {about ? (
                  "It is a name they also use on papers, such as one from before a marriage."
                ) : (
                  <button
                    type="button"
                    className={link}
                    onClick={() => {
                      setAbout(true)
                      /* The answer takes the place of this button, and is read out with the field. */
                      setTimeout(() => document.getElementById(`${id}-alias`)?.focus())
                    }}
                  >
                    What counts?
                  </button>
                )}
              </>
            }
          />
          <div role="group" aria-label="What they do or own">
            <div className={panel}>
              <Tick id={`${id}-director`} on={draft.director} error={errors.part} title="Director" text="Runs the company, alone or with others" onChange={(director) => set({ director })} />
              <Tick id={`${id}-owner`} on={draft.shareholder} error={errors.part} title="Shareholder" text={`Owns ${minShare}% or more of it`} onChange={(shareholder) => set({ shareholder })}>
                <span className="flex items-baseline">
                  <input
                    id={`${id}-share`}
                    aria-label="Share in percent"
                    aria-invalid={errors.share ? true : undefined}
                    aria-describedby={errors.share ? `${id}-share-under` : undefined}
                    inputMode="decimal"
                    placeholder="0"
                    value={draft.share}
                    className="w-[calc(var(--digits)*1ch+2px)] min-w-[2ch] rounded-[4px] border-b border-dashed border-line-field bg-transparent text-end text-[16px] leading-[22px] tabular-nums placeholder:text-ink-2 focus-ring aria-invalid:border-danger"
                    style={{ "--digits": Math.max(draft.share.length, 1) } as React.CSSProperties}
                    onChange={(event) => /^\d{0,3}([.,]\d{0,2})?$/.test(event.target.value) && set({ share: event.target.value, shareholder: draft.shareholder || !!event.target.value })}
                  />
                  <span aria-hidden>%</span>
                </span>
              </Tick>
            </div>
            <Under id={`${id}-share-under`} error={errors.part ?? errors.share} />
          </div>
        </div>
      </div>
      <div className="relative grid shrink-0 gap-4 px-6 pt-1 pb-6 before:pointer-events-none before:absolute before:inset-x-0 before:-top-5 before:h-5 before:bg-linear-to-t before:from-(--popup) before:to-transparent">
        {added && (
          <p className="pointer-events-none absolute inset-x-0 -top-14 mx-auto flex w-fit max-w-[88%] animate-[midnight-rise_300ms_cubic-bezier(0.175,0.885,0.21,1.65)] items-center gap-3 rounded-2xl bg-(--menu) px-5 py-3 text-[14px] leading-5 font-medium shadow-(--elev-pop)">
            <UserPlusIcon size={18} className="shrink-0" />
            <span className="truncate">{added} added</span>
          </p>
        )}
        <p role="status" className="sr-only">
          {added && `${added} added`}
        </p>
        <Button type="submit" aria-disabled={!ready || undefined} className={main}>
          {listed ? "Save" : "Continue"}
        </Button>
        {listed ? (
          <Button type="button" className={cn(second, "text-danger-ink")} onClick={() => onRemove(draft.id)}>
            Remove this person
          </Button>
        ) : (
          <Button type="button" aria-disabled={!ready || undefined} className={cn(second, "aria-disabled:bg-(--over) aria-disabled:text-ink-2")} onClick={() => save(true)}>
            Add next
          </Button>
        )}
      </div>
    </form>
  )
}

/* ---- The papers ---- */

/** A file on its way. It stays here while they look at another step. */
type Sending = { id: string; document: string; file: File; part: number | null; error?: string; stop: AbortController }

function FileRow({ name, text, error, part, onRemove, onRetry }: { name: string; text: string; error?: string; part?: number | null; onRemove: () => void; onRetry?: () => void }) {
  return (
    <li className={cn(panel, "animate-[midnight-rise_300ms]")}>
      <div className="flex min-h-[76px] items-center gap-4 px-4 py-3">
        <Tile tone="file">{part === undefined || error ? <FileTextIcon variant="solid" size={20} /> : <Spinner label={`Uploading ${name}`} className="size-5" />}</Tile>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{name}</p>
          {error ? (
            <p role="alert" className="text-[14px] leading-5 text-danger-ink">
              {error}{" "}
              <button type="button" className={cn(link, "font-medium")} onClick={onRetry}>
                Try again
              </button>
            </p>
          ) : (
            <p className={quiet}>{text}</p>
          )}
          {typeof part === "number" && !error && <Progress aria-label={`Uploading ${name}`} value={part * 100} className="mt-2 h-1" />}
        </div>
        <button type="button" aria-label={`Remove ${name}`} className="-me-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-ink-2 transition-colors duration-300 focus-ring hover:bg-(--over) hover:text-ink" onClick={onRemove}>
          <TrashIcon variant="solid" size={20} />
        </button>
      </div>
    </li>
  )
}

/** Where a file is dropped or picked. */
function DropZone({ id, error, onFiles }: { id: string; error?: string; onFiles: (files: File[]) => void }) {
  const input = React.useRef<HTMLInputElement>(null)
  const [over, setOver] = React.useState(false)
  return (
    <div>
      <div
        className={cn(panel, "p-4")}
        onDragOver={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node | null) && setOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          onFiles(Array.from(event.dataTransfer.files))
        }}
      >
        <button
          id={id}
          type="button"
          aria-describedby={error ? `${id}-under` : undefined}
          className={cn(
            "flex min-h-[94px] w-full cursor-pointer items-center justify-center gap-4 rounded-xl border border-dashed border-[color-mix(in_srgb,var(--ink)_45%,transparent)] px-4 text-start transition-colors duration-300 focus-ring hover:border-ink-2 hover:bg-(--over)",
            over && "border-brand bg-(--tint)",
            error && "border-danger bg-(--wrong)"
          )}
          onClick={() => input.current?.click()}
        >
          <Tile>
            <PlusIcon size={20} strokeWidth={2} />
          </Tile>
          <span>
            <span className="block font-medium text-brand">{over ? "Drop it here" : "Add a document"}</span>
            <span className={cn("mt-[3px] block text-ink-2", small)}>PDF, JPG or PNG</span>
          </span>
        </button>
        <input
          ref={input}
          type="file"
          hidden
          multiple
          accept={FILE_TYPES.join()}
          onChange={(event) => {
            onFiles(Array.from(event.target.files ?? []))
            /* So the same file can be picked again after it was removed. */
            event.target.value = ""
          }}
        />
      </div>
      <Under id={`${id}-under`} error={error} />
    </div>
  )
}

/* ---- The page ---- */

/** The light behind the page. It drifts, and stands still for people who ask for less motion. */
function Glow() {
  const circle = "absolute size-[clamp(500px,50vw,800px)] rounded-full bg-[radial-gradient(closest-side,var(--glow)_18%,color-mix(in_srgb,var(--glow)_78%,transparent)_48%,color-mix(in_srgb,var(--glow)_40%,transparent)_70%,color-mix(in_srgb,var(--glow)_12%,transparent)_88%,transparent)] mix-blend-(--blend) motion-reduce:animate-none"
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-[400px] start-[calc(max(0px,50vw-800px)-600px)] size-[1200px]">
        <div className={cn(circle, "start-[282px] top-[122px] animate-[midnight-a_16s_cubic-bezier(0.4,0,0.8,1)_infinite]")} />
        <div className={cn(circle, "start-[200px] top-[150px] animate-[midnight-b_16s_cubic-bezier(0.4,0,0.8,1)_infinite]")} />
        <div className={cn(circle, "start-[240px] top-[200px] animate-[midnight-c_16s_cubic-bezier(0.4,0,0.8,1)_infinite]")} />
      </div>
    </div>
  )
}

/** The form with every line ticked and your mark as a seal on its corner, for the last page. */
function SentForm({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden className="relative mx-auto h-[172px] w-[148px]">
      <div className="absolute inset-0 grid animate-[midnight-rise_300ms] content-start gap-[18px] rounded-[16px] border border-line bg-(--popup) px-5 pt-6">
        {["68%", "84%", "52%", "74%"].map((width, n) => (
          <div key={width} className="flex h-4 items-center gap-3">
            <span style={{ animationDelay: `${200 + n * 110}ms` }} className="grid size-4 shrink-0 animate-[midnight-rise_300ms_backwards] place-items-center rounded-full bg-(--tint) text-brand">
              <CheckIcon size={10} strokeWidth={2.5} />
            </span>
            <span className="min-w-0 flex-1">
              <span style={{ width }} className="block h-1.5 rounded-full bg-fill" />
            </span>
          </div>
        ))}
      </div>
      <span className="absolute -end-7 -bottom-2 grid size-[72px] animate-[midnight-seal_300ms_cubic-bezier(0.15,0.5,0.5,1)_700ms_backwards] place-items-center rounded-full bg-ink text-[30px] leading-none font-extrabold text-page shadow-[0_0_0_6px_var(--page)]">{children}</span>
    </div>
  )
}

const ORDER: MidnightOnboardingStep[] = ["country", "type", "company", "address", "role", "activity", "industry", "customers", "volume", "owners", "documents", "review"]
/* A press on these is the answer, so they have no button. */
const PRESSED: MidnightOnboardingStep[] = ["role", "industry", "volume"]

/* A step on its own, or one that was opened from the list of answers to change it. */
type Place = MidnightOnboardingStep | `${"review" | "submitted"}:${MidnightOnboardingStep}`
const stepOf = (place: Place) => place.slice(place.indexOf(":") + 1) as MidnightOnboardingStep
/** How far along it is, to know which way a step comes in. */
function rank(place: Place) {
  const step = stepOf(place)
  return (place === step ? 0 : 100) + (step === "submitted" ? 50 : step === "upload" ? ORDER.indexOf("documents") + 0.5 : ORDER.indexOf(step))
}

function MidnightOnboardingScreen({
  appName = "Plain",
  logo,
  person,
  countries = COUNTRIES,
  types = TYPES,
  industries = INDUSTRIES,
  customers = CUSTOMERS,
  volumes = VOLUMES,
  documents = DOCUMENTS,
  minText = 60,
  minShare = 25,
  maxFileSize = 10,
  defaultStep = "country",
  defaultApplication,
  onStepChange,
  history = true,
  onSave,
  onSearchCompany,
  onSearchAddress,
  onUpload,
  onRemoveFile,
  onSubmit,
  onDone,
  homeHref = "/",
  invitedHref,
  termsHref = "/terms",
  privacyHref = "/privacy",
  languages,
  language,
  onLanguageChange,
  className,
}: {
  appName?: string
  /** Your mark, as the seal on the last page. The first letter of the name without it. */
  logo?: React.ReactNode
  /** Who is signed in. The name is filled in when they own the company. */
  person?: { name: string; email?: string }
  countries?: MidnightCountry[]
  types?: string[]
  industries?: MidnightIndustry[]
  customers?: MidnightChoice[]
  /** In whole units. Currencies with a small unit are scaled. */
  volumes?: { from: number; to?: number }[]
  documents?: MidnightDocument[]
  /** The fewest characters that say what the business does. */
  minText?: number
  /** The smallest share worth listing, in percent. */
  minShare?: number
  /** In MB. */
  maxFileSize?: number
  defaultStep?: MidnightOnboardingStep
  defaultApplication?: Partial<MidnightApplication>
  onStepChange?: (step: MidnightOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  onSave?: (step: MidnightOnboardingStep, application: MidnightApplication) => SaveAnswer
  onSearchCompany?: (query: string, country: string) => Promise<MidnightCompanyResult[] | ActionError>
  onSearchAddress?: (query: string, country: string) => Promise<MidnightAddress[] | ActionError>
  onUpload?: (upload: MidnightUpload) => Promise<{ id?: string } | void | ActionError>
  onRemoveFile?: (document: string, file: MidnightFile) => SaveAnswer
  onSubmit?: (application: MidnightApplication) => SaveAnswer
  onDone?: (application: MidnightApplication) => void
  homeHref?: string
  invitedHref?: string
  termsHref?: string
  privacyHref?: string
  languages?: { value: string; label: string }[]
  language?: string
  onLanguageChange?: (language: string) => void
  className?: string
}) {
  const id = React.useId()
  const field = (name: string) => `${id}-${name}`
  const [a, setA] = React.useState<MidnightApplication>({ ...EMPTY, ...defaultApplication })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [problem, setProblem] = React.useState("")
  /* What is being saved: the value of the row that was pressed, or "button". */
  const [busy, setBusy] = React.useState("")
  const [finder, setFinder] = React.useState<"country" | "company" | "address" | null>(null)
  const [byHand, setByHand] = React.useState({ company: !onSearchCompany || !!a.company.name, address: !onSearchAddress || !!a.address.line1 })
  const [owner, setOwner] = React.useState<Draft | null>(null)
  const [paper, setPaper] = React.useState(documents[0]?.id ?? "")
  const [sending, setSending] = React.useState<Sending[]>([])
  /* The answers as they were when they said it is all correct. After a change they have to say it again. */
  const [agreed, setAgreed] = React.useState("")
  const title = React.useRef<HTMLHeadingElement>(null)
  const working = React.useRef(false)
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  /* The uploads that are under way, to stop them when the screen goes away. */
  const uploads = React.useRef(new Set<AbortController>())
  /* What to focus when a dialog closes, if it is not what opened it. */
  const landOn = React.useRef("")

  const visit = useVisit(() => {
    uploads.current.forEach((stop) => stop.abort())
    uploads.current.clear()
    /* When they come back, each of them can be sent again. */
    setSending((all) => all.map((s) => (s.error ? s : { ...s, error: STOPPED })))
  })

  const flow = useFlow<Place>(defaultStep, (place) => onStepChange?.(stepOf(place)), { history, about: JSON.stringify(a), name: "midnight-onboarding" })
  const step = stepOf(flow.step)
  /* Where an answer that is being changed goes back to. */
  const editing = flow.step === step ? null : (flow.step.slice(0, flow.step.indexOf(":")) as "review" | "submitted")
  const from = useFrom(flow, () => {
    setErrors({})
    setProblem("")
    setFinder(null)
    setOwner(null)
  })
  const isForward = !from || rank(flow.step) > rank(from)
  /* A save that ends after they went to another step changes nothing there. An upload goes on. */
  const stay = useVisit(() => {
    working.current = false
    setBusy("")
  }, flow.visit)
  useStepShown(flow.visit, () => {
    const last = from ? stepOf(from) : step
    /* Back from a detail, they are on the row it belongs to. */
    const row = step === "documents" && last === "upload" ? `paper-${paper}` : from === `${step}:${last}` ? `edit-${last}` : "title"
    const target = document.getElementById(field(row)) ?? title.current
    window.scrollTo({ top: 0, behavior: "instant" })
    target?.focus()
  })

  const country = countries.find((c) => c.code === a.country)
  const rules = { country, minText, minShare }
  const scale = SCALE[country?.currency ?? ""] ?? 1
  const wanted = documents.filter((d) => !d.when || d.when(a))
  const order = ORDER.filter((s) => s !== "documents" || (onUpload && wanted.length))
  const at = order.indexOf(step === "upload" ? "documents" : step)
  const filesOf = (documentId: string) => a.documents.find((d) => d.id === documentId)?.files ?? []
  const missing = onUpload ? wanted.filter((d) => !filesOf(d.id).length) : []
  const open = documents.find((d) => d.id === paper)
  const files = filesOf(paper)
  const onTheWay = sending.filter((s) => s.document === paper)
  const uploading = sending.some((s) => !s.error)
  /* A file that is on its way counts, so it can arrive after they said yes. */
  const listed = documents.map((d) => {
    const names = [...filesOf(d.id), ...sending.flatMap((s) => (s.document === d.id && !s.error ? s.file : []))].map((f) => `${f.name} ${f.size}`)
    return [d.id, a.documents.find((p) => p.id === d.id)?.note ?? "", ...names.sort()]
  })
  const said = JSON.stringify({ ...a, updates: undefined, documents: listed })
  const sure = agreed === said

  const wrong = problemsOf(step, a, rules)
  if (step === "upload" && !files.length) wrong.push(["drop", "Add at least one file."])
  if (step === "documents" && missing.length) wrong.push(["documents", "Add what is missing, or press Not now and send it later."])
  if (step === "review" && !sure) wrong.push(["sure", "Tick this before you send it."])
  /* Forms that are typed keep a bright button, as nobody can tell from the outside what is missing. */
  const dim = wrong.length > 0 && step !== "activity" && !(step === "company" && byHand.company)

  function change(patch: Partial<MidnightApplication>) {
    setA((now) => ({ ...now, ...patch }))
    setErrors({})
    setProblem("")
  }

  /** The same step for somebody who is changing an answer, who goes back to the list after it. */
  const within = (to: MidnightOnboardingStep): Place => (editing ? `${editing}:${to}` : to)

  function back() {
    if (working.current) return
    if (step === "upload") return flow.go(within("documents"))
    if (editing) return flow.go(editing)
    if (at > 0) flow.go(order[at - 1])
  }

  function tell(list: Problem[]) {
    setErrors(Object.fromEntries([...list].reverse()))
    document.getElementById(field(list[0][0]))?.focus()
  }

  /* Saves the step and goes on. `patch` is the answer a row gives, `key` the row. */
  async function next(patch: Partial<MidnightApplication> = {}, key = "button", skip = false) {
    if (working.current) return
    const now = { ...a, ...patch }
    const name = person?.name.trim().split(/\s+/)
    if (patch.role === "only" && !now.owners.length && name?.[0])
      now.owners = [{ id: newId("person"), firstName: name[0], lastName: name.slice(1).join(" "), alias: "", director: true, shareholder: true, share: 100 }]
    setA(now)
    const list = skip ? [] : Object.keys(patch).length ? problemsOf(step, now, rules) : [...problemsOf(step, now, { ...rules, today: localDay() }), ...wrong.filter(([f]) => ["drop", "documents"].includes(f))]
    if (step === "upload" && onTheWay.some((s) => !s.error)) list.unshift(["drop", "Wait until the upload is done."])
    if (list.length) {
      const hidden = (step === "company" || step === "address") && !byHand[step]
      return tell(hidden ? [["find", step === "company" ? "Find your company first, or press the search and enter it yourself." : "Find the address first, or press the search and enter it yourself."]] : list)
    }
    working.current = true
    const isHere = stay()
    setProblem("")
    setErrors({})
    setBusy(key)
    const answer = await attempt(() => onSave?.(step, now), WRONG)
    if (!isHere()) return
    working.current = false
    setBusy("")
    if (!answer.ok) return setProblem(answer.message)
    flow.go(step === "upload" ? within("documents") : (editing ?? order[at + 1]))
  }

  /* What was sent can't be changed. Somebody who went back while it was on its way may have, so it shows what was sent. A file they added since is kept. */
  const inSent = React.useRef(a)
  const sent = useLatest(() => {
    setA((now) => ({ ...inSent.current, documents: now.documents }))
    flow.go("submitted", "close")
  })
  async function submit() {
    if (working.current) return
    const first = order.find((s) => problemsOf(s, a, { ...rules, today: localDay() }).length)
    if (first) {
      setProblem("One answer is missing or no longer fits. It is marked in the list.")
      return document.getElementById(field(`edit-${first}`))?.focus()
    }
    if (!sure) return tell([["sure", "Tick this before you send it."]])
    if (uploading) return setProblem(UPLOADING)
    working.current = true
    const isHere = stay()
    const isOpen = visit()
    /* One application is sent, whatever they change while it is on its way. */
    setProblem("")
    setBusy("button")
    const answer = await attempt(() => once("submit", "", () => onSubmit?.((inSent.current = a))), "The application was not sent. Your answers are still here, so try again.")
    /* It is sent, also for somebody who went back while it was on its way. */
    if (answer.ok) return void (isOpen() && sent())
    if (!isHere()) return
    working.current = false
    setBusy("")
    setProblem(answer.message)
  }

  async function send(item: Sending) {
    const { id: key, document: to, file, stop } = item
    const isHere = visit()
    const now = (patch: Partial<Sending>) => setSending((all) => all.map((s) => (s.id === key ? { ...s, ...patch } : s)))
    uploads.current.add(stop)
    const answer = await attempt(
      async () => onUpload?.({ document: to, file, signal: stop.signal, onProgress: (part) => now({ part: Math.min(Math.max(part, 0), 1) }) }),
      STOPPED
    )
    uploads.current.delete(stop)
    if (stop.signal.aborted || !isHere()) return
    /* It told them to wait, and that is over. */
    setErrors((all) => (all.drop || all.documents ? {} : all))
    setProblem((now) => (now === UPLOADING ? "" : now))
    if (!answer.ok) return now({ error: answer.message })
    const saved = { id: answer.value?.id ?? key, name: file.name, size: file.size }
    setSending((all) => all.filter((s) => s.id !== key))
    setA((old) => {
      const had = old.documents.find((d) => d.id === to)
      const paperNow = { id: to, note: had?.note ?? "", files: [...(had?.files ?? []), saved] }
      return { ...old, documents: had ? old.documents.map((d) => (d.id === to ? paperNow : d)) : [...old.documents, paperNow] }
    })
  }

  function addFiles(list: File[]) {
    const good = list.filter((file) => FILE_TYPES.includes(file.type) && file.size <= maxFileSize * 1_000_000 && file.size > 0)
    const bad = list.find((file) => !good.includes(file))
    setProblem("")
    setErrors(
      !bad
        ? {}
        : { drop: !FILE_TYPES.includes(bad.type) ? `${bad.name} is not a PDF, JPG or PNG.` : bad.size ? `${bad.name} is larger than ${maxFileSize} MB.` : `${bad.name} is empty.` }
    )
    const items = good.map((file): Sending => ({ id: newId("file"), document: paper, file, part: null, stop: new AbortController() }))
    setSending((all) => [...all, ...items])
    items.forEach(send)
  }

  function putNote(note: string) {
    const had = a.documents.some((d) => d.id === paper)
    change({ documents: had ? a.documents.map((d) => (d.id === paper ? { ...d, note } : d)) : [...a.documents, { id: paper, files: [], note }] })
  }

  /* The row goes at once and comes back when the server says no. */
  async function removeFile(file: MidnightFile) {
    const without = (from: MidnightApplication, list: (files: MidnightFile[]) => MidnightFile[]) => ({ ...from, documents: from.documents.map((d) => (d.id === paper ? { ...d, files: list(d.files) } : d)) })
    const place = files.findIndex((f) => f.id === file.id)
    setProblem("")
    setA((now) => without(now, (all) => all.filter((f) => f.id !== file.id)))
    document.getElementById(field("drop"))?.focus()
    const answer = await attempt(() => onRemoveFile?.(paper, file), `${file.name} could not be removed. Try again.`)
    if (answer.ok) return
    setA((now) => without(now, (all) => all.toSpliced(place, 0, file)))
    setProblem(answer.message)
  }

  function land(event: Event) {
    const target = landOn.current && document.getElementById(field(landOn.current))
    landOn.current = ""
    if (!target) return
    event.preventDefault()
    target.focus()
  }

  function newPerson(): Draft {
    const name = !a.owners.length && a.role !== "representative" ? (person?.name.trim().split(/\s+/) ?? []) : []
    return { id: newId("person"), firstName: name[0] ?? "", lastName: name.slice(1).join(" "), alias: "", director: false, shareholder: false, share: "" }
  }

  function openOwner(draft: Draft) {
    setErrors({})
    setOwner(draft)
  }

  async function searched<T>(run: () => Promise<T[] | ActionError>, toRow: (item: T, n: number) => Found, keep: (items: T[]) => void) {
    const answer = await attempt(run, "The search did not work.")
    if (!answer.ok) return { rows: [], message: answer.message }
    const items = answer.value as T[]
    keep(items)
    return { rows: items.map(toRow) }
  }
  const companies = React.useRef<MidnightCompanyResult[]>([])
  const addresses = React.useRef<MidnightAddress[]>([])

  const text = a.activity.toLowerCase()
  const suggested = industries.filter((i) => i.words?.some((word) => new RegExp(`(^|[^\\p{L}])${word}`, "u").test(text))).slice(0, 4)
  const volumeList = country ? volumes.map(({ from, to }): MidnightVolume => ({ currency: country.currency, from: from * scale, to: to && to * scale })) : []

  const saysOf: Partial<Record<MidnightOnboardingStep, string>> = {
    country: country?.name,
    type: a.type,
    company: [a.company.name, a.company.number, formatDate(a.company.founded, PLAIN_DATE)].filter(Boolean).join(", "),
    address: [a.address.line1, a.address.line2, a.address.city, a.address.postcode].filter(Boolean).join(", "),
    role: ROLES.find((r) => r.value === a.role)?.label,
    activity: a.activity,
    industry: industries.find((i) => i.value === a.industry)?.label,
    customers: customers.filter((c) => a.customers.includes(c.value)).map((c) => c.label).join(", "),
    volume: a.volume ? `${volumeText(a.volume)} a month` : "",
    owners: a.owners.map((o) => `${fullName(o)}${o.shareholder ? ` ${o.share}%` : ""}`).join(", "),
  }

  const lastStep = step === "submitted"
  const heads: Record<MidnightOnboardingStep, [title: string, text?: string]> = {
    country: ["Where is your business?", "Pick the country it is registered in"],
    type: ["What kind of business is it?", "Pick the legal form on the registration papers. It decides what we ask next, and which documents we need"],
    company: ["About your business"],
    address: ["Registered address", "The one in the company register. It is fine when you work somewhere else, or when it belongs to your accountant"],
    role: ["What is your part in the company?"],
    activity: ["What does the business do?", "Say what you sell, and where most of the money comes from"],
    industry: ["Which industry fits best?"],
    customers: ["Who are your customers?"],
    volume: ["How much will come in each month?"],
    owners: ["Who runs and owns it?", `List every director, and everyone who owns ${minShare}% or more. We ask each of them for proof of who they are later`],
    documents: ["Documents"],
    upload: [open?.title ?? ""],
    review: ["Check your answers", "Press any of them to change it. You come back here after"],
    submitted: ["Application sent"],
  }
  const [heading, lead] = heads[step]
  const list = "grid gap-4"

  return (
    <div data-density="comfortable" className={cn(look, "relative isolate flex min-h-svh flex-col bg-page text-[16px] leading-[22px] text-ink antialiased", className)}>
      <style>{MOTION}</style>
      <Glow />

      <form
        noValidate
        className="flex flex-1 flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          if (step === "submitted") {
            if (uploading) setProblem(UPLOADING)
            else handOver(() => onDone?.(a))
          } else if (step === "review") submit()
          else if (!PRESSED.includes(step)) next()
        }}
      >
        <main className="mx-auto flex w-full max-w-[660px] flex-1 flex-col px-4 pt-[26px]">
          {!lastStep && (
            <div className="flex h-6 items-center justify-between">
              {step === "country" && !editing ? (
                <a href={homeHref} aria-label="Leave" className="-ms-2.5 grid size-10 place-items-center rounded-full transition-colors duration-300 focus-ring hover:bg-(--over)">
                  <ArrowLeftIcon size={23} strokeWidth={1.75} className="rtl:-scale-x-100" />
                </a>
              ) : (
                <button type="button" aria-label="Back" className="-ms-2.5 grid size-10 cursor-pointer place-items-center rounded-full transition-colors duration-300 focus-ring hover:bg-(--over)" onClick={back}>
                  <ArrowLeftIcon size={23} strokeWidth={1.75} className="rtl:-scale-x-100" />
                </button>
              )}
              <div className="flex items-center gap-5">
                {!editing && at >= 0 && (
                  <p id={field("count")} className={cn(quiet, "tabular-nums")}>
                    <span className="sr-only">Step </span>
                    {at + 1} of {order.length}
                  </p>
                )}
                {step === "documents" && missing.length > 0 && (
                  <button type="button" className={cn(link, "py-2 text-[16px]")} onClick={() => next({}, "skip", true)}>
                    Not now
                  </button>
                )}
              </div>
            </div>
          )}

          <div key={flow.visit} style={{ "--from": isForward ? "24px" : "-24px" } as React.CSSProperties} className={cn("flex flex-1 animate-[midnight-in_300ms_cubic-bezier(0.15,0.5,0.5,1)] flex-col pb-8", lastStep ? "pt-8" : "pt-[11px]")}>
            {lastStep ? (
              <div className="pb-6 text-center">
                <SentForm>{logo ?? appName.slice(0, 1)}</SentForm>
                <h1 ref={title} id={field("title")} tabIndex={-1} className="mx-auto max-w-[420px] pt-8 text-[28px] leading-[34px] font-bold text-balance outline-none sm:text-[32px] sm:leading-[38px]">
                  {heading}
                </h1>
                <p className="mx-auto max-w-[360px] pt-3 text-balance">
                  {missing.length
                    ? `We start on it when we have ${missing.length === 1 ? "one more document" : `${missing.length} more documents`}.`
                    : person?.email
                      ? `We check it now and write to ${person.email} when it is done.`
                      : "We check it now and write to you when it is done."}
                </p>
                <Progress aria-label="What we have" value={wanted.length && onUpload ? 100 * ((1 + wanted.length - missing.length) / (2 + wanted.length)) : 50} className="mx-auto mt-4 h-1 max-w-[280px]" />
              </div>
            ) : (
              <>
                <h1 ref={title} id={field("title")} tabIndex={-1} aria-describedby={!editing && at >= 0 ? field("count") : undefined} className="text-[24px] leading-[30px] font-bold text-balance outline-none">
                  {heading}
                </h1>
                {lead && <p className={cn("pt-1.5 text-pretty", quiet)}>{lead}</p>}
              </>
            )}

            <div className={cn(!lastStep && (lead ? "pt-[17px]" : "pt-[15px]"))}>
              {step === "country" && (
                <PickField
                  id={field("country")}
                  label="Country of registration"
                  value={country?.name}
                  error={errors.country}
                  aria-haspopup="dialog"
                  lead={country ? <Flag country={country} /> : <GlobeIcon size={24} strokeWidth={1.25} className="shrink-0 text-ink-2" />}
                  end={<ChevronDownIcon size={20} strokeWidth={1.75} />}
                  onClick={() => setFinder("country")}
                />
              )}

              {step === "type" && <TypeField id={field("type")} value={a.type} types={types} error={errors.type} onChange={(type) => change({ type })} />}

              {step === "company" && (
                <div className={list}>
                  {country && <Locked label="Country of registration" value={country.name} />}
                  {onSearchCompany && (
                    <div>
                      <PickField id={field("find")} label="Search by name or number" error={errors.find} aria-haspopup="dialog" end={<SearchIcon size={22} strokeWidth={1.5} />} onClick={() => setFinder("company")} />
                    </div>
                  )}
                  {byHand.company && (
                    <>
                      <Field id={field("name")} label="Legal name" autoComplete="organization" maxLength={160} value={a.company.name} error={errors.name} onChange={(event) => change({ company: { ...a.company, name: event.target.value } })} />
                      <Field id={field("tradeName")} label="Name your customers know" hint="Optional" autoComplete="off" maxLength={160} value={a.company.tradeName} onChange={(event) => change({ company: { ...a.company, tradeName: event.target.value } })} />
                      <Field id={field("number")} label="Registration number" hint="It is on the certificate and on most letters from the company register." autoComplete="off" maxLength={40} value={a.company.number} error={errors.number} onChange={(event) => change({ company: { ...a.company, number: event.target.value } })} />
                      <Field
                        id={field("founded")}
                        type="date"
                        label="Date of registration"
                        value={a.company.founded}
                        error={errors.founded}
                        max="9999-12-31"
                        end={<CalendarIcon size={20} strokeWidth={1.5} />}
                        /* The calendar button in the field is a Tab stop of its own, and does not count as focus-visible. */
                        className="[&_input:focus-within]:focus-outline [&_input::-webkit-calendar-picker-indicator]:absolute [&_input::-webkit-calendar-picker-indicator]:end-4 [&_input::-webkit-calendar-picker-indicator]:top-4 [&_input::-webkit-calendar-picker-indicator]:size-6 [&_input::-webkit-calendar-picker-indicator]:cursor-pointer [&_input::-webkit-calendar-picker-indicator]:p-0 [&_input::-webkit-calendar-picker-indicator]:opacity-0 [&_label]:top-1.5! [&_label]:text-[12px]! [&_label]:leading-[18px]!"
                        onChange={(event) => change({ company: { ...a.company, founded: event.target.value } })}
                      />
                    </>
                  )}
                </div>
              )}

              {step === "address" && (
                <div className={list}>
                  {country && <Locked label="Country of registration" value={country.name} />}
                  {onSearchAddress && (
                    <div>
                      <PickField id={field("find")} label="Search for the address" error={errors.find} aria-haspopup="dialog" end={<SearchIcon size={22} strokeWidth={1.5} />} onClick={() => setFinder("address")} />
                    </div>
                  )}
                  {byHand.address && (
                    <>
                      <Field id={field("line1")} label="Street and number" autoComplete="address-line1" maxLength={160} value={a.address.line1} error={errors.line1} onChange={(event) => change({ address: { ...a.address, line1: event.target.value } })} />
                      <Field id={field("line2")} label="Floor, unit or building" hint="Optional" autoComplete="address-line2" maxLength={160} value={a.address.line2} onChange={(event) => change({ address: { ...a.address, line2: event.target.value } })} />
                      <Field id={field("city")} label="City or town" autoComplete="address-level2" maxLength={80} value={a.address.city} error={errors.city} onChange={(event) => change({ address: { ...a.address, city: event.target.value } })} />
                      <Field id={field("postcode")} label="Postcode" hint={country?.noPostcode ? "Optional" : undefined} autoComplete="postal-code" maxLength={16} value={a.address.postcode} error={errors.postcode} onChange={(event) => change({ address: { ...a.address, postcode: event.target.value } })} />
                    </>
                  )}
                </div>
              )}

              {step === "role" && (
                <ul className={panel}>
                  {ROLES.map(({ value, label, text, icon: Icon }) => (
                    <Row key={value} lead={<Tile><Icon variant="solid" size={20} /></Tile>} title={label} text={text(minShare)} on={a.role === value} busy={busy === value} onClick={() => next({ role: value }, value)} />
                  ))}
                </ul>
              )}

              {step === "activity" && (
                <div>
                  <div className={cn(box, "hover:bg-(--field-over)", errors.activity && "bg-(--wrong) shadow-[inset_0_0_0_1px_var(--danger)] hover:bg-(--wrong)")}>
                    <textarea
                      id={field("activity")}
                      rows={1}
                      placeholder=" "
                      maxLength={600}
                      enterKeyHint="next"
                      value={a.activity}
                      aria-invalid={errors.activity ? true : undefined}
                      aria-describedby={field("activity-under")}
                      className="peer block field-sizing-content max-h-60 min-h-14 w-full scroll-mb-40 resize-none rounded-2xl bg-transparent px-4 pt-6 pb-[9px] text-[16px] leading-[22px] text-ink focus-ring"
                      onChange={(event) => change({ activity: event.target.value.replace(/\n/g, " ") })}
                      onKeyDown={(event) => {
                        if (event.key !== "Enter" || event.nativeEvent.isComposing) return
                        event.preventDefault()
                        event.currentTarget.form?.requestSubmit()
                      }}
                    />
                    <label htmlFor={field("activity")} className={floating}>
                      Description
                    </label>
                  </div>
                  <Under id={field("activity-under")} hint={`${minText} characters or more`} error={errors.activity} count={a.activity.trim().length || ""} />
                </div>
              )}

              {step === "industry" && (
                <ul className={panel}>
                  {[...suggested, ...industries.filter((i) => !suggested.includes(i))].map((i) => (
                    <Row key={i.value} title={i.label} tag={suggested.includes(i) ? "Suggested" : undefined} on={a.industry === i.value} busy={busy === i.value} onClick={() => next({ industry: i.value }, i.value)} />
                  ))}
                </ul>
              )}

              {step === "customers" && (
                <div role="group" aria-labelledby={field("title")}>
                  <div className={panel}>
                    {customers.map((c, n) => (
                      <Tick
                        key={c.value}
                        id={field(n ? `customer-${c.value}` : "customers")}
                        title={c.label}
                        text={c.text}
                        error={errors.customers}
                        on={a.customers.includes(c.value)}
                        onChange={(on) => change({ customers: customers.map((o) => o.value).filter((value) => (value === c.value ? on : a.customers.includes(value))) })}
                      />
                    ))}
                  </div>
                  <Under id={field("customers-under")} hint="Pick all that fit" error={errors.customers} />
                </div>
              )}

              {step === "volume" && (
                <ul className={panel}>
                  {volumeList.map((v) => (
                    <Row key={v.from} title={volumeText(v)} on={a.volume?.currency === v.currency && a.volume.from === v.from} busy={busy === String(v.from)} onClick={() => next({ volume: v }, String(v.from))} />
                  ))}
                </ul>
              )}

              {step === "owners" && (
                <div className={list}>
                  <div>
                    <button id={field("owners")} type="button" aria-describedby={errors.owners ? field("owners-under") : undefined} className={cn(panel, row, "min-h-[76px] font-medium hover:bg-fill")} onClick={() => openOwner(newPerson())}>
                      <Tile>
                        <UserIcon variant="solid" size={20} />
                      </Tile>
                      <span className="flex-1">Add a person</span>
                      <PlusIcon size={24} strokeWidth={1.25} />
                    </button>
                    <Under id={field("owners-under")} error={errors.owners} />
                  </div>
                  {a.owners.length > 0 && (
                    <ul className={list}>
                      {a.owners.map((o) => (
                        <li key={o.id} className="animate-[midnight-rise_300ms]">
                          <button type="button" className={cn(panel, row, "min-h-[76px] py-4 hover:bg-fill")} onClick={() => openOwner({ ...o, share: o.share ? String(o.share) : "" })}>
                            <Tile>{initials(fullName(o))}</Tile>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-medium">{fullName(o)}</span>
                              <span className={cn("block", quiet)}>{partOf(o)}</span>
                              {o.shareholder && <span className={cn("block", quiet)}>Owns {o.share}%</span>}
                            </span>
                            <ChevronRightIcon size={18} strokeWidth={1.75} className="me-[3px] shrink-0 text-ink-2 rtl:-scale-x-100" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {totalShare(a.owners) > 0 && <p className={cn("px-4 text-ink-2", small)}>{totalShare(a.owners)}% of the shares {totalShare(a.owners) < 100 ? `listed. Leave out anyone with less than ${minShare}%.` : "listed."}</p>}
                </div>
              )}

              {step === "documents" && (
                <div className={list}>
                  <div className={cn(panel, "p-4")}>
                    <p className="font-medium">What makes a good copy</p>
                    <p className={cn("pt-1", quiet)}>A scan or a clear photo is fine. All four corners and every word have to be readable. If you don&apos;t have something here, press Not now and send it later. We start when we have it all.</p>
                  </div>
                  <div>
                    <ul className={panel}>
                      {wanted.map((d, n) => {
                        const count = filesOf(d.id).length
                        const wait = sending.some((s) => s.document === d.id && !s.error)
                        return (
                          <Row
                            key={d.id}
                            id={field(`paper-${d.id}`)}
                            lead={<Tile tone="file"><FileTextIcon variant="solid" size={20} /></Tile>}
                            title={d.title}
                            text={wait ? "Uploading" : count ? `${count} ${count === 1 ? "file" : "files"} added` : <span className="text-warn-ink">Still needed</span>}
                            aria-describedby={errors.documents && !n ? field("documents-under") : undefined}
                            onClick={() => {
                              if (working.current) return
                              setPaper(d.id)
                              flow.go(within("upload"))
                            }}
                          />
                        )
                      })}
                    </ul>
                    <Under id={field("documents-under")} error={errors.documents} />
                  </div>
                </div>
              )}

              {step === "upload" && open && (
                <div className={list}>
                  <p className={cn(panel, "p-4", quiet)}>
                    {open.text}{" "}
                    {open.exampleHref && (
                      <a href={open.exampleHref} target="_blank" rel="noreferrer" className={link}>
                        See an example
                      </a>
                    )}
                  </p>
                  <DropZone id={field("drop")} error={errors.drop} onFiles={addFiles} />
                  <p role="status" className="sr-only">
                    {files.length > 0 && onTheWay.every((s) => s.error) && `${files.length} ${files.length === 1 ? "file" : "files"} added`}
                  </p>
                  {files.length + onTheWay.length > 0 && (
                    <ul className={list}>
                      {files.map((f) => (
                        <FileRow key={f.id} name={f.name} text={fileSize(f.size)} onRemove={() => removeFile(f)} />
                      ))}
                      {onTheWay.map((s) => (
                        <FileRow
                          key={s.id}
                          name={s.file.name}
                          text={s.part === null ? "Uploading" : `${Math.round(s.part * 100)}% of ${fileSize(s.file.size)}`}
                          part={s.part}
                          error={s.error}
                          onRemove={() => {
                            s.stop.abort()
                            setSending((all) => all.filter((o) => o.id !== s.id))
                            document.getElementById(field("drop"))?.focus()
                          }}
                          onRetry={() => {
                            const again = { ...s, error: undefined, part: null, stop: new AbortController() }
                            setSending((all) => all.map((o) => (o.id === s.id ? again : o)))
                            /* The button that was pressed goes away. */
                            document.getElementById(field("drop"))?.focus()
                            send(again)
                          }}
                        />
                      ))}
                    </ul>
                  )}
                  <Field id={field("note")} label="Anything we should know about it" hint="Optional" maxLength={300} value={a.documents.find((d) => d.id === paper)?.note ?? ""} onChange={(event) => putNote(event.target.value)} />
                </div>
              )}

              {step === "review" && (
                <div className="grid gap-6">
                  {REVIEW.map(({ title: name, steps }) => (
                    <section key={name} aria-label={name}>
                      <h2 className="pb-2 text-[16px] leading-[22px] font-medium text-ink-2">{name}</h2>
                      <ul className={panel}>
                        {steps
                          .filter(({ step: s }) => order.includes(s))
                          .map(({ step: s, title: label, icon: Icon }) => {
                            const bad = problemsOf(s, a, rules)[0]?.[1]
                            const papers = s === "documents"
                            return (
                              <Row
                                key={s}
                                id={field(`edit-${s}`)}
                                lead={<Tile><Icon variant="solid" size={20} /></Tile>}
                                title={label}
                                text={
                                  bad || (papers && missing.length) ? (
                                    <span className="text-warn-ink">{bad ?? `${missing.length} of ${wanted.length} still needed. You can send ${missing.length === 1 ? "it" : "them"} later.`}</span>
                                  ) : (
                                    <span className="line-clamp-2 wrap-anywhere">{papers ? `${wanted.length} of ${wanted.length} added` : saysOf[s]}</span>
                                  )
                                }
                                onClick={() => !working.current && flow.go(`review:${s}`)}
                              />
                            )
                          })}
                      </ul>
                    </section>
                  ))}
                  <div>
                    <div className={cn(panel, errors.sure && "bg-(--wrong)")}>
                      <Tick
                        id={field("sure")}
                        on={sure}
                        error={errors.sure}
                        title={`This is all correct, and I may apply for ${a.company.name || "this company"}`}
                        onChange={(on) => {
                          setAgreed(on ? said : "")
                          setErrors({})
                        }}
                      />
                    </div>
                    <Under id={field("sure-under")} error={errors.sure} />
                  </div>
                </div>
              )}

              {lastStep && (
                <ul className={panel}>
                  <li className="flex min-h-[76px] items-center gap-4 px-4 py-3">
                    <Tile><StoreIcon variant="solid" size={20} /></Tile>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{a.company.name || "Application"}</span>
                      <span className={cn("block", quiet)}>Sent</span>
                    </span>
                    <CheckIcon size={20} strokeWidth={2} className="me-0.5 shrink-0 text-ok-ink" />
                  </li>
                  {onUpload && wanted.length > 0 && (
                    <Row
                      id={field("edit-documents")}
                      lead={<Tile><FileTextIcon variant="solid" size={20} /></Tile>}
                      title="Documents"
                      text={missing.length ? <span className="text-warn-ink">{missing.length} still needed</span> : "Sent"}
                      onClick={() => flow.go("submitted:documents")}
                    />
                  )}
                  <li className="flex min-h-[76px] items-center gap-4 px-4 py-3">
                    <Tile><ShieldIcon variant="solid" size={20} /></Tile>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">Our checks</span>
                      <span className={cn("block", quiet)}>{missing.length ? "Starts when we have the documents" : "Under way"}</span>
                    </span>
                    <ClockIcon size={20} className="me-0.5 shrink-0 text-ink-2" />
                  </li>
                </ul>
              )}
            </div>
          </div>
        </main>

        {(!PRESSED.includes(step) || problem) && (
          <div
            className={cn(
              "pointer-events-none sticky bottom-0 z-10 px-6 pt-8 pb-6 *:pointer-events-auto",
              "before:pointer-events-none! before:absolute before:inset-0 before:-z-10 before:bg-page/70 before:mask-linear-[0deg,black_45%,transparent] before:backdrop-blur-[6px]"
            )}
          >
            {step === "country" && !editing && (
              <p className={cn("mx-auto max-w-[343px] animate-[midnight-rise_300ms] pb-8 text-center text-ink-2", small)}>
                When you go on, you agree to the <a href={termsHref} className={link}>terms</a>, and you have read what we do with your data in the <a href={privacyHref} className={link}>privacy policy</a>
              </p>
            )}
            {step === "type" && (
              <div className={cn("mx-auto flex w-fit animate-[midnight-rise_300ms] items-center gap-4 pb-[26px] text-ink-2", small)}>
                <Checkbox id={field("updates")} checked={a.updates} onCheckedChange={(on) => change({ updates: on === true })} className={tick} />
                <label htmlFor={field("updates")} className="cursor-pointer">Write to me about new things in {appName}</label>
              </div>
            )}
            {problem && (
              <p role="alert" className="mx-auto mb-4 flex w-fit max-w-[343px] animate-[midnight-rise_200ms] items-start gap-2 rounded-2xl bg-(--wrong) px-4 py-3 text-[14px] leading-5 font-medium text-danger-ink">
                <TriangleAlertIcon size={18} className="mt-px shrink-0" />
                {problem}
              </p>
            )}
            {!PRESSED.includes(step) && (
              <Button type="submit" aria-disabled={dim || undefined} aria-busy={busy ? true : undefined} className={cn(main, "mx-auto flex max-w-[343px]")}>
                {busy ? <Spinner label="Saving" className="size-5" /> : lastStep ? `Go to ${appName}` : step === "review" ? "Send the application" : editing && step !== "upload" ? "Save" : "Continue"}
              </Button>
            )}
            {step === "country" && !editing && invitedHref && (
              <a href={invitedHref} className={cn(link, "mx-auto mt-3.5 flex h-[52px] w-fit items-center px-4 text-center font-medium")}>
                Somebody invited me to a company
              </a>
            )}
            {step === "country" && !editing && languages && languages.length > 0 && (
              <label className={cn("mx-auto mt-[11px] -mb-1 flex w-fit items-center gap-1 text-ink-2", small)}>
                Language:
                <select value={language} className="cursor-pointer appearance-none rounded-[4px] bg-transparent py-1 font-semibold text-brand focus-ring max-sm:text-[16px]" onChange={(event) => onLanguageChange?.(event.target.value)}>
                  {languages.map((l) => (
                    <option key={l.value} value={l.value} className="bg-(--popup) text-ink">
                      {l.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}
      </form>

      <Finder
        open={finder === "country"}
        title="Country"
        label="Search"
        rows={countries.map((c) => ({ key: c.code, title: c.name, lead: <Flag country={c} className="size-10 text-[14px]" />, on: c.code === a.country }))}
        onPick={(code) => {
          change({ country: code })
          setFinder(null)
        }}
        onClose={() => setFinder(null)}
      />
      {onSearchCompany && (
        <Finder
          open={finder === "company"}
          label="Search by name or number"
          other="My company isn't here"
          find={(query) => searched(() => onSearchCompany(query, a.country), (c, n) => ({ key: String(n), title: c.name, text: [c.number, c.address?.city].filter(Boolean).join(", ") }), (all) => void (companies.current = all))}
          onOther={() => {
            setByHand({ ...byHand, company: true })
            setErrors({})
            landOn.current = "name"
            setFinder(null)
          }}
          onPick={(key) => {
            const { address, ...found } = companies.current[Number(key)]
            change({ company: { ...EMPTY.company, ...found }, ...(address && { address: { ...EMPTY.address, ...address } }) })
            setByHand({ company: true, address: byHand.address || !!address })
            setFinder(null)
          }}
          onClose={() => setFinder(null)}
          onCloseAutoFocus={land}
        />
      )}
      {onSearchAddress && (
        <Finder
          open={finder === "address"}
          label="Search for the address"
          other="My address isn't here"
          find={(query) => searched(() => onSearchAddress(query, a.country), (d, n) => ({ key: String(n), title: [d.line1, d.line2, d.city, d.postcode].filter(Boolean).join(", ") }), (all) => void (addresses.current = all))}
          onOther={() => {
            setByHand({ ...byHand, address: true })
            setErrors({})
            landOn.current = "line1"
            setFinder(null)
          }}
          onPick={(key) => {
            change({ address: { ...EMPTY.address, ...addresses.current[Number(key)] } })
            setByHand({ ...byHand, address: true })
            setFinder(null)
          }}
          onClose={() => setFinder(null)}
          onCloseAutoFocus={land}
        />
      )}
      <OwnerDialog
        start={owner}
        owners={a.owners}
        minShare={minShare}
        onClose={() => setOwner(null)}
        onSave={(saved) => change({ owners: a.owners.some((o) => o.id === saved.id) ? a.owners.map((o) => (o.id === saved.id ? saved : o)) : [...a.owners, saved] })}
        onRemove={(gone) => {
          change({ owners: a.owners.filter((o) => o.id !== gone) })
          landOn.current = "owners"
          setOwner(null)
        }}
        onCloseAutoFocus={land}
      />
    </div>
  )
}

const ROLES: { value: MidnightRole; label: string; text: (minShare: number) => string; icon: typeof UserIcon }[] = [
  { value: "only", label: "I run it and own it alone", text: () => "Nobody else is a director or has a large share", icon: UserIcon },
  { value: "one-of", label: "I run or own it with others", text: (minShare) => `You are a director too, or hold ${minShare}% or more`, icon: UsersIcon },
  { value: "representative", label: "I'm applying for somebody else", text: () => "You work for the company, or it is your client", icon: FileTextIcon },
]

const REVIEW: { title: string; steps: { step: MidnightOnboardingStep; title: string; icon: typeof UserIcon }[] }[] = [
  {
    title: "The company",
    steps: [
      { step: "country", title: "Country", icon: MapPinIcon },
      { step: "type", title: "Legal form", icon: TagIcon },
      { step: "company", title: "Company", icon: StoreIcon },
      { step: "address", title: "Registered address", icon: HomeIcon },
    ],
  },
  {
    title: "What it does",
    steps: [
      { step: "activity", title: "Description", icon: FileTextIcon },
      { step: "industry", title: "Industry", icon: BarChartIcon },
      { step: "customers", title: "Customers", icon: UsersIcon },
      { step: "volume", title: "Money coming in", icon: ReceiptIcon },
    ],
  },
  {
    title: "People and papers",
    steps: [
      { step: "role", title: "Your part", icon: UserIcon },
      { step: "owners", title: "Directors and owners", icon: UsersIcon },
      { step: "documents", title: "Documents", icon: FileTextIcon },
    ],
  },
]

export {
  MidnightOnboardingScreen,
  type MidnightAddress,
  type MidnightApplication,
  type MidnightChoice,
  type MidnightCompany,
  type MidnightCompanyResult,
  type MidnightCountry,
  type MidnightDocument,
  type MidnightFile,
  type MidnightIndustry,
  type MidnightOnboardingStep,
  type MidnightOwner,
  type MidnightPaper,
  type MidnightRole,
  type MidnightUpload,
  type MidnightVolume,
}
