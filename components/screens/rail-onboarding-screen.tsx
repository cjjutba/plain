"use client"

import * as React from "react"
import "@fontsource-variable/wix-madefor-display"

import { useDrawn, useFlow, useHandOver, useLatest, useOnce, useVisit } from "@/lib/block-hooks"
import { attempt, initials, newId, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { AppWindowIcon } from "@/components/icons/app-window"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { AtSignIcon } from "@/components/icons/at-sign"
import { BookOpenIcon } from "@/components/icons/book-open"
import { BoxIcon } from "@/components/icons/box"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ClipboardIcon } from "@/components/icons/clipboard"
import { ClockIcon } from "@/components/icons/clock"
import { GlobeIcon } from "@/components/icons/globe"
import { GraduationCapIcon } from "@/components/icons/graduation-cap"
import { GridIcon } from "@/components/icons/grid"
import { HeadphonesIcon } from "@/components/icons/headphones"
import { HomeIcon } from "@/components/icons/home"
import { ImageIcon } from "@/components/icons/image"
import { LinkIcon } from "@/components/icons/link"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { MapPinIcon } from "@/components/icons/map-pin"
import { MinusIcon } from "@/components/icons/minus"
import { MonitorIcon } from "@/components/icons/monitor"
import { MoonIcon } from "@/components/icons/moon"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { ServiceBellIcon } from "@/components/icons/service-bell"
import { SettingsIcon } from "@/components/icons/settings"
import { ShapesIcon } from "@/components/icons/shapes"
import { SmartphoneIcon } from "@/components/icons/smartphone"
import { SparklesIcon } from "@/components/icons/sparkles"
import { StarIcon } from "@/components/icons/star"
import { SunIcon } from "@/components/icons/sun"
import { SwatchBookIcon } from "@/components/icons/swatch-book"
import { TagIcon } from "@/components/icons/tag"
import { TrashIcon } from "@/components/icons/trash"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { TrophyIcon } from "@/components/icons/trophy"
import { TruckIcon } from "@/components/icons/truck"
import { UploadIcon } from "@/components/icons/upload"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Slider } from "@/components/ui/slider"

/*
 * Somebody who sells a service sets up their listing: what they do, about
 * them, where, photos, the words, a price list, the terms, and one last look
 * before it is sent. A black rail holds a tile for each chapter, and the tile
 * fills with what they gave.
 *
 * The look of this screen: Plain's tokens, set again on its outer element and
 * on its dialogs, so nothing outside it changes. Change the colours here.
 * --stage is the black behind the sheet, --tile an empty chapter, --off the
 * words of a button that waits for an answer, --big the hint in a very large
 * field, --card-line the edge of a card, --rim the edge of a round button, --go
 * the one coloured button. The --art names colour the drawings.
 */
const look = [
  "[font-family:'Wix_Madefor_Display_Variable',-apple-system,system-ui,'Segoe_UI',Roboto,sans-serif]",
  "font-[430] [--font-weight-medium:590] [--font-weight-semibold:660] [--font-weight-bold:760]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--canvas:#f7f7f7] [--fill:#f2f2f2] [--hover:#ebebeb]",
  "[--ink:#222222] [--ink-2:#6a6a6a] [--ink-3:#737373] [--line:#ebebeb] [--line-field:#8c8c8c] [--edge:#8c8c8c]",
  "[--card-line:#dddddd] [--rim:#b0b0b0] dark:[--card-line:#434343] dark:[--rim:#5e5e5e]",
  "[--off:#6e6e6e] [--big:#919191] [--press:#000000] [--danger-ink:#b8321a] [--overlay:rgb(0_0_0/0.4)]",
  "dark:[--page:#1b1b1b] dark:[--surface:#242424] dark:[--field:#1b1b1b] dark:[--canvas:#2a2a2a] dark:[--fill:#2e2e2e] dark:[--hover:#383838]",
  "dark:[--ink:#f5f5f5] dark:[--ink-2:#b0b0b0] dark:[--ink-3:#9a9a9a] dark:[--line:#363636] dark:[--line-field:#858585] dark:[--edge:#858585]",
  "dark:[--off:#a0a0a0] dark:[--big:#8a8a8a] dark:[--press:#ffffff] dark:[--danger-ink:#ff9d87]",
  "[--stage:#111111] [--stage-ink:#ffffff] [--stage-ink-2:#a6a6a6] [--stage-line:#2c2c2c] [--tile:#1f1f1f] [--tile-ink:#757575] dark:[--stage:#080808] dark:[--tile:#1c1c1c]",
  "[--chip:#262626] [--chip-line:#4a4a4a] [--tile-hover:#333333] [--badge:#222222] dark:[--badge:#383838]",
  /* What sits on a photo, a map or a printed card is white with dark words in both modes. */
  "[--paper-ink:#222222] [--paper-ink-2:#6a6a6a] [--paper-danger:#b8321a]",
  "[--go-from:#d92b4b] [--go-to:#bd1457] [--brand:var(--ink)] [--focus:var(--ink)] [--brand-ink:var(--page)] [--card-radius:20px] [--elev-card:none]",
  "[--motion-press:0.96] [--motion-base:250ms] [--motion-spring:cubic-bezier(0.2,0,0,1)]",
  "[--spring:linear(0,0.16,0.42,0.63,0.78,0.875,0.93,0.965,0.985,1)] [--bounce:linear(0,0.18,0.49,0.76,0.93,1.01,1.036,1.032,1.02,1.008,1)]",
  "[--shift:48px] motion-reduce:[--shift:0px]",
  "[--art-red:#d5493f] [--art-pink:#e79bab] [--art-blue:#4d82b4] [--art-green:#5a9a57] [--art-gold:#e8b23f] [--art-wood:#c98f56]",
  "[--art-dark:#2f3338] [--art-steel:#c3c9ce] [--art-cream:#f6efe2] [--art-clay:#cf7350]",
  "[--map-land:#f3f1ec] [--map-road:#ffffff] [--map-park:#d5e9cd] [--map-water:#c9dfee] [--map-bare:#e4ebf1] [--art-mat:#f0f0f0]",
]

/* The pages that are black from edge to edge, in light and in dark. */
const night =
  "[--page:var(--stage)] [--ink:var(--stage-ink)] [--ink-2:var(--stage-ink-2)] [--line:var(--stage-line)] [--fill:#262626] [--hover:#333333] [--brand:var(--stage-ink)] [--focus:var(--stage-ink)] [--danger-ink:#ff9d87] dark:[--page:var(--stage)] dark:[--fill:#262626] dark:[--line:var(--stage-line)]"

const KEYFRAMES = `
@keyframes rail-from-below{from{opacity:0;translate:0 var(--shift)}to{opacity:1;translate:0 0}}
@keyframes rail-from-above{from{opacity:0;translate:0 calc(var(--shift) * -1)}to{opacity:1;translate:0 0}}
@keyframes rail-away-up{to{opacity:0;translate:0 calc(var(--shift) * -0.4)}}
@keyframes rail-away-down{to{opacity:0;translate:0 calc(var(--shift) * 0.4)}}
@keyframes rail-fill{from{opacity:0;scale:0.5}to{opacity:1;scale:1}}
@keyframes rail-fan{from{opacity:0;translate:0 60px;rotate:0deg}30%{opacity:1}}
@keyframes rail-open{from{transform:perspective(900px) rotateY(var(--shut)) skewY(var(--lean))}}
@keyframes rail-dot{0%,60%,100%{opacity:0.35;translate:0 0}30%{opacity:1;translate:0 -3px}}
@keyframes rail-turn{from{transform:perspective(1400px) translateY(24px) rotateY(-180deg)}to{transform:perspective(1400px) rotateY(0deg)}}
`

const heading = "text-[28px] leading-8 font-semibold tracking-[-0.034em] text-balance text-ink md:text-[40px] md:leading-11"
const lead = "text-[16px] leading-5 text-balance text-ink-2"
const dark = "h-12 rounded-[12px] text-[16px] leading-5 hover:bg-(--press) aria-disabled:cursor-not-allowed aria-disabled:bg-fill aria-disabled:text-(--off) aria-disabled:opacity-100 aria-disabled:hover:bg-fill aria-disabled:active:scale-100"
const quiet = "h-10 gap-1 rounded-full px-[18px] text-[14px] leading-[18px] text-ink"
const words = "cursor-pointer rounded-[8px] text-[16px] leading-5 font-medium text-ink underline-offset-4 focus-ring hover:underline disabled:pointer-events-none"
const card = "cursor-pointer rounded-(--card-radius) bg-surface text-start text-ink shadow-[inset_0_0_0_1px_var(--card-line)] transition-[box-shadow,scale] duration-250 ease-[cubic-bezier(0.2,0,0,1)] focus-ring hover:shadow-[inset_0_0_0_1px_var(--ink)] active:scale-[0.99] motion-reduce:active:scale-100"
const chosen = "shadow-[inset_0_0_0_2px_var(--ink)] hover:shadow-[inset_0_0_0_2px_var(--ink)]"

/* ---- What it asks, and in which order ---- */

type RailOnboardingStep =
  | "service"
  | "start"
  | "years"
  | "qualifications"
  | "profiles"
  | "location"
  | "photos"
  | "title"
  | "expertise"
  | "offerings-intro"
  | "offerings"
  | "offering-kind"
  | "offering-photo"
  | "offering-title"
  | "offering-text"
  | "offering-price"
  | "requirements"
  | "submit"
  | "submitted"

const FLOW: RailOnboardingStep[] = [
  "service",
  "start",
  "years",
  "qualifications",
  "profiles",
  "location",
  "photos",
  "title",
  "expertise",
  "offerings-intro",
  "offerings",
  "requirements",
  "submit",
  "submitted",
]
/* One offering is made in these. They start from the list, and end there. */
const MAKE: RailOnboardingStep[] = ["offering-kind", "offering-photo", "offering-title", "offering-text", "offering-price"]
/* The steps of an offering lie between the list they start from and the rest. An offering that is saved goes on to that list. */
const placeOf = (step: RailOnboardingStep) => (MAKE.includes(step) ? FLOW.indexOf("offerings") + (MAKE.indexOf(step) + 1) / 10 : FLOW.indexOf(step))
const isBefore = (step: RailOnboardingStep, other: RailOnboardingStep) => placeOf(step) < placeOf(other) && !(other === "offering-price" && step === "offerings")

type Chapter = "about" | "location" | "photos" | "service" | "offerings" | "details"

const CHAPTERS: { id: Chapter; label: string; first: RailOnboardingStep; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "about", label: "About you", first: "years", icon: UserIcon },
  { id: "location", label: "Location", first: "location", icon: MapPinIcon },
  { id: "photos", label: "Photos", first: "photos", icon: ImageIcon },
  { id: "service", label: "Service", first: "title", icon: ServiceBellIcon },
  { id: "offerings", label: "Offerings", first: "offerings", icon: TagIcon },
  { id: "details", label: "Details", first: "requirements", icon: ClipboardIcon },
]

const CHAPTER_OF: Partial<Record<RailOnboardingStep, Chapter>> = {
  years: "about",
  qualifications: "about",
  profiles: "about",
  location: "location",
  photos: "photos",
  title: "service",
  expertise: "service",
  "offerings-intro": "offerings",
  offerings: "offerings",
  "offering-kind": "offerings",
  "offering-photo": "offerings",
  "offering-title": "offerings",
  "offering-text": "offerings",
  "offering-price": "offerings",
  requirements: "details",
}

type RailKind = {
  id: string
  label: string
  icon?: React.ReactNode
  /** Shown on the example cards and as the hint in the price field. Your own guess at a fair start. */
  price: number
}

type RailService = {
  id: string
  label: string
  /** After "For how many years have you worked as": "a photographer". */
  role: string
  /** In "What kind of photo session is it?": "photo session". */
  field: string
  /** The hint in the field for the name of the service. */
  example: string
  /** Fills a square. It also becomes the Service tile in the rail. */
  art: React.ReactNode
  /** What an offering can be. */
  kinds: RailKind[]
}

type RailQualification = { id: string; label: string; hint: string; title: string; example: string; optional?: boolean; icon?: React.ReactNode }

type RailPhoto = {
  id: string
  /** The address of the picture, or the preview of a file that was just chosen. */
  url: string
  name: string
  /** The file itself, for a photo chosen on this visit. */
  file?: File
}

type RailOffering = {
  id: string
  /** The id of one of the kinds of the service. */
  kind: string
  /** The id of one of the photos. */
  photo: string
  title: string
  text: string
  price: number | null
  /** One of `units`. */
  unit: string
}

type RailAddress = { street: string; unit: string; city: string; postalCode: string }

type RailAnswers = {
  service: string | null
  years: number
  /** By the id of the question. */
  qualifications: Record<string, string>
  profiles: string[]
  /** The area they cover, when they go to the client. */
  area: { place: string; radius: number } | null
  /** Their own address, when the client comes to them. */
  address: RailAddress | null
  /** The first one is the cover. */
  photos: RailPhoto[]
  title: string
  expertise: string
  offerings: RailOffering[]
  /** An offering they have not finished. Give it back in `defaultAnswers`, and they go on with it. */
  draft?: RailOffering | null
  agreed: boolean
}

type RailOnboardingActions = {
  /** Runs on Next with everything so far, but not on the last step, and once for all the steps of an offering, after its price. Throw or answer `{ error }` to stay on the step with a message. */
  onSave?: (answers: RailAnswers, step: RailOnboardingStep) => SaveAnswer
  /** Stores one photo. Answer its address, or nothing to keep the preview. */
  onUpload?: (file: File) => string | void | { error: string } | Promise<string | void | { error: string }>
  /** Sends the listing in. */
  onSubmit?: (answers: RailAnswers) => SaveAnswer
  /** Keeps a draft and leaves. Without it the button is not there. */
  onExit?: (answers: RailAnswers) => SaveAnswer
  /** The button on the last page. */
  onDone?: (answers: RailAnswers) => void
}

const EMPTY: RailAnswers = {
  service: null,
  years: 5,
  qualifications: {},
  profiles: [],
  area: null,
  address: null,
  photos: [],
  title: "",
  expertise: "",
  offerings: [],
  agreed: false,
}

const QUALIFICATIONS: RailQualification[] = [
  { id: "experience", label: "Experience", hint: "Add the job you are proudest of", title: "What job are you proudest of?", example: "Shot the opening season of a small theatre, on stage and behind it", icon: <TrophyIcon size={24} /> },
  { id: "training", label: "Training", hint: "Add a course or a degree", title: "Where did you learn it?", example: "Two years as an assistant in a portrait studio", icon: <GraduationCapIcon size={24} /> },
  { id: "highlight", label: "Highlight", hint: "Add a prize or an article", title: "What else should clients know?", example: "My street series hung in the town library", optional: true, icon: <StarIcon size={24} /> },
]

const TIPS: Partial<Record<RailOnboardingStep, string[]>> = {
  qualifications: ["Name one real job, and what came out of it.", "Say where you trained and for how long.", "Leave out what a client cannot picture."],
  photos: ["Start with your clearest picture. It is the cover.", "Mix close ups with a view of you at work.", "Use daylight, and leave out text and logos."],
  title: ["Say what you do in the first two words.", "Add your name, so people remember you.", "Leave out words like best and top."],
  expertise: ["Say how long you have done this and for whom.", "One thing that sets you apart is enough."],
  "offering-title": ["Use the words a client would search for.", "Keep each one different from your other offerings."],
  "offering-text": ["Start with what is included.", "Say how long it takes and what to bring.", "End with what they take home."],
  "offering-price": ["Start with one lower price, so people can try you out.", "Think of your travel and your material too."],
}

/* ---- The screen ---- */

function RailOnboardingScreen({
  appName = "Plain",
  logo,
  personName = "",
  services = SERVICES,
  qualifications = QUALIFICATIONS,
  tips = TIPS,
  units = ["session", "hour", "person"],
  currency = "USD",
  distanceUnit = "mi",
  maxRadius = 50,
  minPhotos = 5,
  minOfferings = 1,
  maxPhotoSize = 10_000_000,
  samplePhotos,
  termsHref = "/terms",
  rulesHref = "/rules",
  cancellationHref = "/cancellation",
  privacyHref = "/privacy",
  homeHref = "/",
  defaultStep = "service",
  defaultAnswers,
  onStepChange,
  history = true,
  onSave,
  onUpload,
  onSubmit,
  onExit,
  onDone,
  className,
}: RailOnboardingActions & {
  appName?: string
  /** Your mark, in the corner. It takes the colour of the text. */
  logo?: React.ReactNode
  /** Whose account this is. The first letter is their tile, and it goes in the examples. */
  personName?: string
  services?: RailService[]
  qualifications?: RailQualification[]
  /** What "Get tips" shows, by step. A step without tips has no button. */
  tips?: Partial<Record<RailOnboardingStep, string[]>>
  /** What a price is for. The first one is chosen for them. */
  units?: string[]
  currency?: string
  distanceUnit?: string
  /** How far the slider for the area goes. */
  maxRadius?: number
  minPhotos?: number
  minOfferings?: number
  /** In bytes. */
  maxPhotoSize?: number
  /** Offered beside the file button, for a demo. */
  samplePhotos?: RailPhoto[]
  termsHref?: string
  rulesHref?: string
  cancellationHref?: string
  privacyHref?: string
  homeHref?: string
  defaultStep?: RailOnboardingStep
  /** A draft to go on with. */
  defaultAnswers?: Partial<RailAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: RailOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  className?: string
}) {
  const [answers, setAnswers] = React.useState<RailAnswers>(() => ({ ...EMPTY, ...defaultAnswers }))
  const [furthest, setFurthest] = React.useState(() => FLOW.indexOf(MAKE.includes(defaultStep) ? "offerings" : defaultStep))
  const [draft, setDraft] = React.useState<RailOffering>(() => answers.draft ?? answers.offerings[0] ?? blank(units[0]))
  const [pending, setPending] = React.useState<"next" | "exit" | null>(null)
  const [problem, setProblem] = React.useState("")
  const [saved, setSaved] = React.useState(false)
  /* What a change to the photos did, for a screen reader. */
  const [told, setTold] = React.useState("")
  const [open, setOpen] = React.useState<string | null>(null)
  const [wide, setWide] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const [picked, setPicked] = React.useState<DOMRect | null>(null)
  const flow = useFlow(defaultStep, onStepChange, { history, about: JSON.stringify([answers, draft]), name: "rail-onboarding" })
  /* The old step goes first, and the new one comes after it. The first step leaves focus alone. Every step after it takes it. */
  const { step, from, moved, leaving, visit: drawn } = useDrawn(flow, 140, (last) => {
    setFurthest((now) => Math.max(now, FLOW.indexOf(flow.step)))
    setProblem("")
    setSaved(false)
    setTold("")
    /* The tile that was pressed grows into the next page, and only there. */
    if (last !== "service" || flow.step !== "start") setPicked(null)
  })
  const backwards = leaving ? isBefore(flow.step, step) : isBefore(step, from ?? step)
  const urls = usePreviews((fresh) => {
    setAnswers((now) => ({ ...now, photos: now.photos.map((photo) => ({ ...photo, url: fresh.get(photo.url) ?? photo.url })) }))
  })
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()

  /* An answer that comes after the step or the screen is gone moves nothing. */
  const stay = useVisit(() => {
    setPending(null)
    setOpen(null)
  }, drawn)
  const isOpen = useVisit()
  /* What was sent can't be changed. Somebody who went back while it was on its way may have, so it shows what was sent. */
  const inSent = React.useRef(answers)
  const sent = useLatest(() => {
    /* A photo may have a new address since, and one that was removed needs one again. */
    const photos = inSent.current.photos.map((photo) => answers.photos.find((one) => one.id === photo.id) ?? (photo.file ? { ...photo, url: urls.make(photo.file) } : photo))
    setAnswers({ ...inSent.current, photos })
    flow.go("submitted", "close")
  })

  React.useEffect(() => {
    if (!moved) return
    const box = root.current
    const first = box?.querySelector<HTMLElement>("[data-first]") ?? box?.querySelector<HTMLElement>("h1")
    first?.focus({ preventScroll: true })
    box?.querySelector("[data-scroll]")?.scrollTo(0, 0)
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView()
  }, [drawn, moved])

  const service = services.find((one) => one.id === answers.service) ?? services[0]
  const kind = service?.kinds.find((one) => one.id === draft.kind)
  const photoOf = (id: string) => answers.photos.find((photo) => photo.id === id)
  const first = personName.trim().split(/\s+/)[0]
  const example = service ? (first ? `${service.example} by ${first}` : service.example) : ""
  const chapter = CHAPTER_OF[step]
  const at = CHAPTERS.findIndex((one) => one.id === chapter)

  function set(next: Partial<RailAnswers>) {
    setAnswers((now) => ({ ...now, ...next }))
    setProblem("")
    setSaved(false)
  }

  function edit(next: Partial<RailOffering>) {
    setDraft((now) => ({ ...now, ...next }))
    setProblem("")
  }

  function go(next: RailOnboardingStep) {
    if (leaving || pending) return
    setProblem("")
    setSaved(false)
    setTold("")
    flow.go(next)
  }

  /** Once they have seen the last page, a chapter leads back to it. */
  const checked = furthest >= FLOW.indexOf("submit")

  function after(from: RailOnboardingStep): RailOnboardingStep {
    if (MAKE.includes(from)) return MAKE[MAKE.indexOf(from) + 1] ?? "offerings"
    const next = FLOW[FLOW.indexOf(from) + 1]
    return checked && CHAPTER_OF[from] && CHAPTER_OF[next] !== CHAPTER_OF[from] ? "submit" : next
  }

  function before(from: RailOnboardingStep): RailOnboardingStep {
    if (from === "offering-kind") return "offerings"
    if (MAKE.includes(from)) return MAKE[MAKE.indexOf(from) - 1]
    return FLOW[FLOW.indexOf(from) - 1]
  }

  /** What still has to be given on this step, in words. Empty when they can go on. */
  function missing(from: RailOnboardingStep = step): string {
    const asked = qualifications.find((one) => !one.optional && !answers.qualifications[one.id])
    switch (from) {
      case "qualifications":
        return asked ? `Add something under ${asked.label} to go on` : ""
      case "profiles":
        return answers.profiles.length ? "" : "Add a profile, or skip this step"
      case "location":
        return answers.area || answers.address ? "" : "Choose where you work to go on"
      case "photos":
        return answers.photos.length < minPhotos ? `Add ${minPhotos - answers.photos.length} more ${minPhotos - answers.photos.length === 1 ? "photo" : "photos"} to go on` : ""
      case "title":
        return answers.title.trim() ? "" : "Give your service a name to go on"
      case "expertise":
        return answers.expertise.trim() ? "" : "Write a line about your work to go on"
      case "offerings":
        return answers.offerings.length < minOfferings ? `Add ${minOfferings === 1 ? "an offering" : `at least ${minOfferings} offerings`} to go on` : ""
      case "offering-kind":
        return kind ? "" : "Choose a type to go on"
      case "offering-photo":
        return photoOf(draft.photo) ? "" : "Pick a photo to go on"
      case "offering-title":
        return draft.title.trim() ? "" : "Name this offering to go on"
      case "offering-text":
        return draft.text.trim() ? "" : "Say what is included to go on"
      case "offering-price":
        return draft.price ? "" : "Set a price to go on"
      case "submit": {
        /* They can come here again from a chapter they emptied. */
        const gap = FLOW.find((one) => one !== "submit" && one !== "profiles" && missing(one))
        return gap ? `${CHAPTERS.find((one) => one.id === CHAPTER_OF[gap])?.label}: ${missing(gap)}` : ""
      }
      default:
        return ""
    }
  }

  function ask(message: string) {
    setProblem(message)
    root.current?.querySelector<HTMLElement>("[data-ask]")?.focus()
  }

  /* The offering they are in the middle of, new or opened again. */
  const isKept = answers.offerings.some((one) => one.id === draft.id)
  const unfinished = draft.kind && (MAKE.includes(step) || !isKept) ? draft : null

  async function next() {
    if (pending || leaving) return
    const wait = missing()
    if (wait) return ask(wait)
    const made: RailOffering = { ...draft, title: draft.title.trim(), text: draft.text.trim() }
    /* What this step adds. It goes over what they have by then, so nothing they changed during the wait is lost. */
    const add = (to: RailAnswers): RailAnswers => {
      if (step === "requirements") return { ...to, agreed: true }
      if (step !== "offering-price") return to
      const has = to.offerings.some((one) => one.id === made.id)
      return { ...to, offerings: has ? to.offerings.map((one) => (one.id === made.id ? made : one)) : [...to.offerings, made] }
    }
    const all = add({ ...answers, title: answers.title.trim(), expertise: answers.expertise.trim(), draft: step === "offering-price" ? null : unfinished })
    /* An offering is saved whole, after its price. */
    const isPart = MAKE.includes(step) && step !== "offering-price"
    if (!isPart) {
      setProblem("")
      setSaved(false)
      setPending("next")
      const isHere = stay()
      const isStillOpen = isOpen()
      const answer = await attempt(() => (step === "submit" ? once("submit", "", () => onSubmit?.((inSent.current = all))) : onSave?.(all, step)), "That was not saved. Try again.")
      /* It is sent, also for somebody who went back while it was on its way. */
      if (step === "submit" && answer.ok) return void (isStillOpen() && sent())
      if (!isHere()) return
      setPending(null)
      if (!answer.ok) return ask(answer.message)
    }
    setAnswers(add)
    go(after(step))
  }

  async function exit() {
    if (pending || leaving) return
    setProblem("")
    setPending("exit")
    const isHere = stay()
    const answer = await attempt(() => onExit?.({ ...answers, draft: unfinished }), "Your draft was not saved. Try again.")
    if (!isHere()) return
    setPending(null)
    if (answer.ok) setSaved(true)
    else setProblem(answer.message)
  }

  function choose(id: string, from: DOMRect) {
    if (pending || leaving) return
    setPicked(from)
    const same = id === answers.service
    /* Another line of work has other kinds, so the offerings start again. */
    const all = { ...answers, service: id, offerings: same ? answers.offerings : [] }
    setAnswers(all)
    if (!same) setDraft(blank(units[0]))
    go("start")
  }

  /** What had the focus is gone from the page, so the title takes it. */
  function toTitle() {
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-scroll] h1")?.focus())
  }

  function movePhoto(photos: RailPhoto[], photo: RailPhoto) {
    set({ photos })
    const place = photos.indexOf(photo)
    setTold(place ? `${photo.name} is photo ${place + 1} of ${photos.length}` : `${photo.name} is the cover`)
  }

  /** An offering with this photo takes the cover instead. */
  function removePhoto(photo: RailPhoto) {
    const left = answers.photos.filter((one) => one !== photo)
    urls.drop(photo.url)
    setTold(`${photo.name} is removed`)
    set({ photos: left, offerings: answers.offerings.map((one) => (one.photo === photo.id ? { ...one, photo: left[0]?.id ?? "" } : one)) })
    if (draft.photo === photo.id) edit({ photo: left[0]?.id ?? "" })
    toTitle()
  }

  function removeOffering(id: string) {
    set({ offerings: answers.offerings.filter((one) => one.id !== id) })
    if (draft.id === id) setDraft(blank(units[0]))
    toTitle()
  }

  const money = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }), [currency])
  const place = answers.area?.place || answers.address?.city || ""
  const count = answers.photos.length

  /** What a chapter shows once it holds something. */
  const media: Record<Chapter, React.ReactNode> = {
    about: qualifications.every((one) => one.optional || answers.qualifications[one.id]) && (
      <span className="grid size-full place-items-center rounded-full bg-(--chip) text-[14px] font-semibold text-(--stage-ink) shadow-[inset_0_0_0_1px_var(--chip-line)]">{initials(first || appName)}</span>
    ),
    location: (answers.area || answers.address) && <MapArt pin={!answers.area} className="size-full" />,
    photos: count >= minPhotos && step !== "photos" && <Picture photo={answers.photos[0]} />,
    service: answers.title && answers.expertise && chapter !== "service" && <span className="grid size-full place-items-center bg-(--art-mat) p-1">{service?.art}</span>,
    offerings: answers.offerings.length > 0 && !MAKE.includes(step) && <Picture photo={photoOf(answers.offerings[0].photo)} />,
    details: (answers.agreed || step === "requirements") && <Signed />,
  }
  const said: Record<Chapter, string> = {
    about: Object.values(answers.qualifications).some(Boolean) ? `${answers.years} ${answers.years === 1 ? "year" : "years"} of work` : "",
    location: place,
    photos: count ? `${count} ${count === 1 ? "photo" : "photos"}` : "",
    service: answers.title,
    offerings: answers.offerings.map((one) => one.title).join(", "),
    details: answers.agreed ? "Terms accepted" : "",
  }

  function visit(to: Chapter) {
    const target = CHAPTERS.find((one) => one.id === to)!
    if (target.first === step) return
    go(target.first)
  }

  const mark = (
    <a href={homeHref} aria-label={appName} className="grid size-10 shrink-0 place-items-center rounded-[8px] text-[32px] leading-none focus-ring">
      {logo ?? <span className="size-[0.8em] rounded-full border-[0.16em] border-current" />}
    </a>
  )

  const leave = onExit && (
    <Button type="button" variant="secondary" aria-disabled={pending === "exit" || undefined} className={cn(quiet, "aria-disabled:opacity-100")} onClick={exit}>
      {pending === "exit" ? (
        <Dots label="Saving" />
      ) : (
        <span>
          Save<span className="max-[359px]:sr-only"> and exit</span>
        </span>
      )}
    </Button>
  )

  const note = (
    <Note problem={problem} saved={saved} className={step === "submit" ? "xl:start-10 xl:end-auto" : undefined} />
  )

  const motion = cn(
    "motion-safe:[&_[data-late]]:animate-[rail-from-below_600ms_var(--spring)_70ms_backwards]",
    leaving
      ? cn("pointer-events-none fill-mode-forwards", backwards ? "animate-[rail-away-down_140ms_cubic-bezier(0.4,0,1,1)_forwards]" : "animate-[rail-away-up_140ms_cubic-bezier(0.4,0,1,1)_forwards]")
      : moved && (backwards ? "animate-[rail-from-above_584ms_var(--spring)_backwards]" : "animate-[rail-from-below_584ms_var(--spring)_backwards]")
  )

  /* ---- The pages without a rail ---- */

  if (step === "service" || step === "start") {
    return (
      <Frame ref={root} className={cn("flex min-h-dvh flex-col bg-page text-ink", className)}>
        <header className="flex h-[100px] shrink-0 items-center justify-between px-5 max-md:h-[72px] md:px-11">
          {mark}
          {step === "start" && (
            <Button type="button" variant="secondary" className={cn(quiet, "px-7")} onClick={() => go("service")}>
              Back
            </Button>
          )}
        </header>
        {step === "service" ? (
          <main key="service" className={cn("flex-1 px-5 pt-6 pb-12 md:px-11 md:pt-[62px]", motion)}>
            <h1 tabIndex={-1} className="mx-auto max-w-[420px] text-center text-[32px] leading-9 font-semibold tracking-[-0.034em] text-balance outline-none md:text-[48px] md:leading-[56px]">
              What kind of work do you do?
            </h1>
            <ul className="mx-auto mt-8 grid max-w-[1124px] grid-cols-2 gap-3 md:mt-[46px] md:grid-cols-5 md:gap-4">
              {services.map((one) => (
                <li key={one.id}>
                  <button
                    type="button"
                    aria-pressed={one.id === answers.service}
                    className={cn(card, "group flex h-[176px] w-full flex-col items-center px-3 pt-4 text-center active:scale-[0.98] md:h-[240px] md:pt-[30px]", one.id === answers.service && chosen)}
                    onClick={(event) => choose(one.id, event.currentTarget.getBoundingClientRect())}
                  >
                    <span className="size-[92px] transition-[scale,translate] duration-[574ms] ease-(--bounce) group-hover:-translate-y-1 group-hover:scale-[1.06] motion-reduce:transform-none md:size-[126px]">{one.art}</span>
                    <span className="grid flex-1 place-items-center pb-2 text-[15px] leading-5 font-medium text-balance md:pb-[22px] md:text-[16px]">{one.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </main>
        ) : (
          <>
            <main key="start" className={cn("mx-auto flex w-full max-w-[1512px] flex-1 items-center gap-10 px-5 py-6 max-lg:flex-col-reverse max-lg:justify-center md:px-10 lg:ps-[10.4%] lg:pe-[10.6%]", leaving && motion)}>
              <div className={cn("max-lg:text-center lg:flex-1", !leaving && moved && "animate-[rail-from-below_745ms_var(--spring)_backwards]")}>
                <h1 tabIndex={-1} className="text-[40px] leading-11 font-semibold tracking-[-0.036em] text-balance outline-none md:text-[56px] md:leading-[60px] xl:text-[72px] xl:leading-[80px]">
                  Set up your listing
                </h1>
                <p className="mt-3 max-w-[460px] text-[18px] leading-6 text-ink-2 max-lg:text-balance max-lg:mx-auto lg:mt-[27px] lg:mb-1">Six short chapters, and you can stop at any point. Nothing is public until we have read it.</p>
              </div>
              <Chosen key={service?.id} from={picked} label={service?.label ?? ""}>
                {service?.art}
              </Chosen>
            </main>
            <footer className="sticky bottom-0 flex h-20 shrink-0 items-center justify-end border-t border-line bg-page px-5 md:h-[97px] md:px-[22px]">
              <Button type="button" className={cn(dark, "w-full sm:w-[168px]")} onClick={next}>
                {pending === "next" ? <Dots label="Saving" /> : "Get started"}
              </Button>
              {problem && note}
            </footer>
          </>
        )}
      </Frame>
    )
  }

  if (step === "submit" || step === "submitted") {
    const isSent = step === "submitted"
    return (
      <Frame ref={root} className={cn(night, "flex min-h-dvh flex-col bg-(--stage) text-ink", className)}>
        <header className="flex h-20 shrink-0 items-center justify-between px-5 max-md:h-[72px] md:mt-5 md:px-10">
          {mark}
          {!isSent && leave}
        </header>
        <main className="mx-auto flex w-full max-w-[1002px] flex-1 items-start justify-between gap-12 px-5 pt-3.5 pb-10 max-lg:flex-col max-lg:items-center max-lg:gap-8 md:px-10 lg:px-0">
          <div key={drawn} className={cn("w-full max-w-[560px] lg:max-w-[600px]", motion)}>
            <h1 tabIndex={-1} className="text-[40px] leading-11 font-semibold tracking-[-0.036em] text-balance outline-none md:text-[58px] md:leading-[64px]">
              {isSent ? "Your listing is in" : "Send in your listing"}
            </h1>
            <p className="mt-3 text-[18px] leading-6 text-pretty text-ink-2 md:mt-5">
              {isSent ? "We read it next. You do not have to do anything now." : "Open a chapter if you want to change it. After that, it is our turn."}
            </p>
            {isSent ? (
              <ol className="mt-10 max-w-[440px] md:mt-12">
                {[
                  ["We read your listing", "We check it against the terms you accepted."],
                  ["You get a message", "We tell you if it is fine, or what to change."],
                  ["Clients can find you", "It goes live when it is approved."],
                ].map(([title, text], n) => (
                  <li key={title} className="flex gap-4 pb-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-(--chip) text-[16px] font-semibold shadow-[inset_0_0_0_1px_var(--chip-line)]">{n + 1}</span>
                    <span className="pt-1 text-[14px] leading-[22px]">
                      <span className="block text-[15px] font-semibold">{title}</span>
                      <span className="block text-ink-2">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-8 max-w-[434px] border-b border-line pb-[23px] md:mt-10">
                {CHAPTERS.map((one) => (
                  <li key={one.id}>
                    <button type="button" className="group -mx-3 flex h-[72px] w-[calc(100%+24px)] cursor-pointer items-center gap-4 rounded-[16px] px-3 text-start transition-colors duration-200 focus-ring-inset hover:bg-(--tile)" onClick={() => visit(one.id)}>
                      <span className={cn("block size-12 shrink-0 overflow-hidden", one.id === "about" ? "rounded-full" : "rounded-[12px]")}>{media[one.id]}</span>
                      <span className="min-w-0 flex-1 text-[14px] leading-[18px]">
                        <span className="block font-semibold">{one.label}</span>
                        <span className="mt-1.5 block truncate text-ink-2">{said[one.id] || "Nothing yet"}</span>
                      </span>
                      <ChevronRightIcon size={20} className="me-2.5 text-ink-2 transition-[translate] duration-250 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Listing
            key={isSent ? "sent" : "ready"}
            className={cn("max-lg:order-first lg:mt-[126px]", isSent ? "motion-safe:animate-[rail-turn_1400ms_var(--bounce)_backwards]" : moved && "motion-safe:animate-[rail-from-below_745ms_var(--bounce)_90ms_backwards]")}
            photo={answers.photos[0]}
            letter={initials(first || appName)}
            title={answers.title}
            person={personName}
            status={isSent ? "In review" : undefined}
          />
        </main>
        <footer className="sticky bottom-0 z-10 flex min-h-20 shrink-0 flex-wrap items-center justify-end gap-x-[22px] gap-y-3 border-t border-line bg-(--stage) px-5 py-3 md:min-h-[89px] md:px-[38px]">
          {isSent ? (
            <Button type="button" className="h-12 rounded-[12px] bg-ink px-8 text-[16px] text-page hover:bg-ink/90 max-sm:w-full" onClick={() => handOver(() => onDone?.(answers))}>
              Done
            </Button>
          ) : (
            <>
              {note}
              <p className="text-[12px] leading-4 max-sm:text-center">
                When you send it, you accept the <TermsLink href={termsHref}>terms for services</TermsLink>.
              </p>
              <Button
                type="button"
                aria-disabled={pending === "next" || undefined}
                className="h-10 min-w-[156px] rounded-[12px] bg-transparent bg-[linear-gradient(90deg,var(--go-from),var(--go-to))] px-6 text-[14px] text-white max-sm:h-12 max-sm:text-[16px] hover:brightness-90 aria-disabled:opacity-100 max-sm:w-full"
                onClick={next}
              >
                {pending === "next" ? <Dots label="Sending" /> : "Send for review"}
              </Button>
            </>
          )}
        </footer>
      </Frame>
    )
  }

  /* ---- The chapters ---- */

  const wait = missing()
  const kindIcon = kind?.icon

  const steps: Partial<Record<RailOnboardingStep, () => React.ReactNode>> = {
    years: () => (
      <Body className="md:pt-[20px]">
        <h1 tabIndex={-1} id="rail-years" className={cn(heading, "mx-auto max-w-[480px] text-center outline-none")}>
          For how many years have you worked as {service?.role}?
        </h1>
        <Years value={answers.years} onChange={(years) => set({ years })} />
      </Body>
    ),
    qualifications: () => (
      <Body className="md:pt-[min(86px,9vh)] md:pb-6">
        <span data-late className="mx-auto grid size-[72px] place-items-center rounded-full border-2 border-surface bg-(--badge) text-[26px] font-medium text-white shadow-[0_6px_20px_rgb(0_0_0/0.14)] md:size-[100px] md:border-3 md:text-[30px]" aria-hidden>
          {initials(first || appName)}
        </span>
        <h1 tabIndex={-1} className={cn(heading, "mt-6 text-center outline-none md:mt-[29px]")}>
          Show what you know
        </h1>
        <p className={cn(lead, "mt-2 text-center md:mt-[13px]")}>It tells clients who they are about to hire.</p>
        <ul className="mx-auto mt-6 w-full max-w-[624px] md:mt-8">
          {qualifications.map((one) => {
            const text = answers.qualifications[one.id]
            return (
              <li key={one.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  {...(!text && !one.optional && { "data-ask": "" })}
                  className="group flex min-h-[88px] w-full cursor-pointer items-center gap-4 rounded-[16px] py-3 text-start focus-ring md:min-h-28 md:gap-5"
                  onClick={() => setOpen(one.id)}
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-[12px] bg-canvas transition-colors duration-300 group-hover:bg-hover md:size-16">
                    <span key={text ? "has" : "none"} className={cn(text && "motion-safe:animate-[rail-fill_456ms_var(--bounce)]")}>
                      {text ? (one.icon ?? <CheckIcon size={24} />) : <PlusIcon size={20} />}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] leading-5 font-medium">
                      {one.label}
                      {one.optional && <span className="font-normal text-ink-2"> (optional)</span>}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[14px] leading-[18px] text-ink-2">{text || one.hint}</span>
                  </span>
                  <ChevronRightIcon size={20} className="-me-[3px] mb-5 rtl:-scale-x-100" strokeWidth={1.4} />
                </button>
              </li>
            )
          })}
        </ul>
      </Body>
    ),
    profiles: () => (
      <Body className="max-md:pb-6 md:pb-[36px]">
        <h1 tabIndex={-1} className={cn(heading, "text-center outline-none")}>
          Where can we see your work?
        </h1>
        <p className={cn(lead, "mx-auto mt-[15px] max-w-[480px] text-center md:text-[16px] md:leading-[22px]")}>A portfolio or a page with your work helps us check your listing. The links stay between you and us.</p>
        {answers.profiles.length ? (
          <ul className="mx-auto mt-10 w-full max-w-[624px] md:mt-14">
            {answers.profiles.map((url) => (
              <li key={url} className="flex min-h-16 items-center gap-3 border-b border-line text-[16px] last:border-0">
                <LinkIcon size={20} />
                <span className="min-w-0 flex-1 truncate">{url}</span>
                <button type="button" aria-label={`Remove ${url}`} className="grid size-10 cursor-pointer place-items-center rounded-full focus-ring hover:bg-fill" onClick={() => (set({ profiles: answers.profiles.filter((one) => one !== url) }), toTitle())}>
                  <TrashIcon size={18} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ProfilePage />
        )}
        <Button type="button" data-ask aria-haspopup="dialog" className={cn(dark, "mx-auto mt-8 h-10 px-[18px] text-[14px]", answers.profiles.length ? "md:mt-6" : "md:mt-[34px]")} onClick={() => setOpen("profile")}>
          {answers.profiles.length ? "Add another" : "Add a profile"}
        </Button>
      </Body>
    ),
    location: () => (
      <Body className="md:pb-[19px]">
        <h1 tabIndex={-1} className={cn(heading, "mx-auto max-w-[440px] text-center outline-none")}>
          Where does your work take place?
        </h1>
        <p className={cn(lead, "mt-3.5 text-center")}>You can pick both.</p>
        <div className="mx-auto mt-10 flex w-full max-w-[624px] flex-col gap-4 md:mt-[66px]">
          <Place title="You go to the client" hint="Set the area you cover" value={answers.area && `${answers.area.place}, within ${answers.area.radius} ${distanceUnit}`} asked={!answers.address} onOpen={() => setOpen("area")} />
          <Place title="The client comes to you" hint="Add your address" value={answers.address && [answers.address.street, answers.address.city].join(", ")} onOpen={() => setOpen("address")} />
        </div>
      </Body>
    ),
    photos: () => (
      <Body top>
        <h1 tabIndex={-1} className={cn(heading, "mx-auto max-w-[500px] text-center outline-none")}>
          Show people what you have made
        </h1>
        <p className={cn(lead, "mt-[15px] text-center")}>{count < minPhotos && count > 0 ? `${count} of ${minPhotos} photos added.` : `It takes ${minPhotos} photos or more.`}</p>
        {count === 0 ? (
          <>
            <PhotoRow />
            <Button type="button" data-ask aria-haspopup="dialog" className={cn(dark, "mx-auto mt-10 h-10 w-[96px] px-4 text-[14px] md:mt-[94px]")} onClick={() => setOpen("photos")}>
              Add
            </Button>
          </>
        ) : (
          <ul className="mx-auto mt-8 grid w-full max-w-[624px] grid-cols-2 gap-3 pb-10 sm:grid-cols-3 md:mt-[61px] md:gap-4">
            {answers.photos.map((photo, n) => (
              <li key={photo.id} className="relative aspect-square motion-safe:animate-[rail-fill_456ms_var(--bounce)_backwards]" style={{ animationDelay: `${Math.min(n, 8) * 40}ms` }}>
                <span className="block size-full overflow-hidden rounded-[14px] bg-canvas">
                  <Picture photo={photo} named />
                </span>
                {n === 0 && <span className="absolute start-4 bottom-4 rounded-full bg-white px-3 py-2 text-[12px] leading-4 font-medium text-(--paper-ink)">Cover</span>}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button type="button" aria-label={`Change ${photo.name}`} className="absolute end-2 top-2 grid size-8 cursor-pointer place-items-center rounded-full bg-white text-(--paper-ink) shadow-[0_1px_4px_rgb(0_0_0/0.3)] transition-[scale] duration-250 focus-ring hover:scale-106">
                      <MoreIcon size={16} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" collisionPadding={12} data-density="comfortable" className={cn(look)}>
                    {n > 0 && <DropdownMenuItem onSelect={() => movePhoto([photo, ...answers.photos.filter((one) => one !== photo)], photo)}>Make it the cover</DropdownMenuItem>}
                    {n > 0 && <DropdownMenuItem onSelect={() => movePhoto(swap(answers.photos, n, n - 1), photo)}>Move it back</DropdownMenuItem>}
                    {n < count - 1 && <DropdownMenuItem onSelect={() => movePhoto(swap(answers.photos, n, n + 1), photo)}>Move it on</DropdownMenuItem>}
                    <DropdownMenuItem onSelect={() => removePhoto(photo)}>Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))}
            <li className="aspect-square">
              <AddTile onClick={() => setOpen("photos")} />
            </li>
          </ul>
        )}
      </Body>
    ),
    title: () => (
      <Body className="md:pb-[117px]" foot={<Count className="pb-4" used={answers.title.length} of={50} />}>
        <h1 id="rail-ask" className={cn(heading, "text-center")}>
          What do you call your service?
        </h1>
        <Large className="mt-10 md:mt-[101px]" value={answers.title} max={50} placeholder={example} wrong={!!problem} onChange={(title) => set({ title })} onEnter={next} />
      </Body>
    ),
    expertise: () => (
      <Body className="md:pb-[20px]" foot={<Count className="pb-4" used={answers.expertise.length} of={90} />}>
        <h1 id="rail-ask" className={cn(heading, "text-center")}>
          Say what you do best
        </h1>
        <p className="mt-6 text-center text-[36px] leading-10 font-semibold tracking-[-0.036em] text-balance [overflow-wrap:anywhere] md:mt-[53px] md:text-[59px] md:leading-[64px]">{answers.title || example}</p>
        <Small className="mt-8 md:mt-[91px]" value={answers.expertise} max={90} placeholder={`${answers.years} ${answers.years === 1 ? "year" : "years"} as ${service?.role}, and no two jobs were the same`} wrong={!!problem} onChange={(expertise) => set({ expertise })} onEnter={next} />
      </Body>
    ),
    "offerings-intro": () => (
      <Body className="md:pt-6 md:pb-9">
        <Menu service={service} say={(amount) => money.format(amount)} unit={units[0]} />
        <h1 tabIndex={-1} className="mt-6 text-center text-[36px] leading-10 font-semibold tracking-[-0.036em] text-balance outline-none md:mt-[53px] md:text-[59px] md:leading-[64px]">
          Make your price list
        </h1>
        <p data-late className="mx-auto mt-3 max-w-[500px] text-center text-[18px] leading-6 text-balance text-ink-2 md:mt-6 md:text-[25px] md:leading-[30px]">
          Put down what a client can book and what it costs. One line is enough to start.
        </p>
      </Body>
    ),
    offerings: () => (
      <Body top>
        <h1 tabIndex={-1} className={cn(heading, "text-center outline-none")}>
          Your offerings
        </h1>
        <p className={cn(lead, "mx-auto mt-3.5 max-w-[480px] text-center leading-[22px]")}>This is what a client can book. Change it whenever you like.</p>
        <ul className="mx-auto mt-8 flex w-full max-w-[600px] flex-col gap-4 pb-8 md:mt-[64px]">
          {answers.offerings.map((one) => (
            <li key={one.id} className="relative motion-safe:animate-[rail-fill_456ms_var(--bounce)_backwards]">
              <button
                type="button"
                className={cn(card, "flex min-h-28 w-full items-center gap-4 p-4 pe-16 md:p-6 md:pe-18")}
                onClick={() => {
                  setDraft(one)
                  go("offering-kind")
                }}
              >
                <span className="block size-16 shrink-0 overflow-hidden rounded-[10px] bg-canvas">
                  <Picture photo={photoOf(one.photo)} />
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 text-[16px] leading-5 font-medium [overflow-wrap:anywhere]">{one.title}</span>
                  <span className="mt-0.5 block text-[14px] leading-[18px] text-ink-2">
                    {money.format(one.price ?? 0)} / {one.unit}
                  </span>
                </span>
              </button>
              <button type="button" aria-label={`Remove ${one.title}`} className="absolute end-5 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-2 focus-ring hover:bg-fill hover:text-ink" onClick={() => removeOffering(one.id)}>
                <TrashIcon size={18} />
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              data-ask
              className={cn(card, "flex min-h-28 w-full items-center gap-4 p-4 md:p-6")}
              onClick={() => {
                if (isKept) setDraft(blank(units[0]))
                go("offering-kind")
              }}
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-[10px] bg-canvas">
                <PlusIcon size={18} strokeWidth={1.2} />
              </span>
              <span className="text-[16px] leading-5 font-medium">{answers.offerings.length ? "Add another offering" : "Add an offering"}</span>
            </button>
          </li>
        </ul>
      </Body>
    ),
    "offering-kind": () => (
      <Body top>
        <h1 tabIndex={-1} id="rail-ask" className={cn(heading, "mx-auto max-w-[400px] text-center outline-none")}>
          What kind of {service?.field} is it?
        </h1>
        <div role="radiogroup" aria-labelledby="rail-ask" className="mx-auto mt-8 flex w-full max-w-[600px] flex-col gap-4 pb-8 md:mt-[78px]">
          {service?.kinds.map((one, n) => (
            <label key={one.id} className={cn(card, "flex h-20 items-center gap-5 px-6 has-focus-visible:focus-outline md:h-24 md:px-9", one.id === draft.kind && chosen)}>
              <input
                type="radio"
                name="rail-kind"
                className="sr-only"
                value={one.id}
                checked={one.id === draft.kind}
                {...(n === 0 && { "data-ask": "" })}
                onChange={() => edit({ kind: one.id })}
              />
              <span className="grid size-6 place-items-center">{one.icon ?? <TagIcon size={24} />}</span>
              <span className="text-[16px] leading-5 font-medium">{one.label}</span>
            </label>
          ))}
        </div>
      </Body>
    ),
    "offering-photo": () => (
      <Body top className="md:pt-[62px] xl:ps-11">
        <div className="mx-auto flex w-full max-w-[1036px] flex-col gap-8 pb-8 xl:flex-row xl:justify-between">
          <div className="w-full max-xl:mx-auto max-xl:max-w-[624px] xl:w-[432px]">
            <h1 tabIndex={-1} id="rail-ask" className={cn(heading, "outline-none max-xl:text-center")}>
              Which photo goes with it?
            </h1>
            <div className="mt-8 flex h-24 items-center gap-6 rounded-[16px] bg-surface px-4 shadow-[0_0_0_1px_var(--line),0_8px_24px_rgb(0_0_0/0.1)] max-xl:hidden xl:mt-[66px]">
              <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-[8px]">
                {photoOf(draft.photo) ? (
                  <span key={draft.photo} className="block size-full motion-safe:animate-[rail-fill_456ms_var(--bounce)]">
                    <Picture photo={photoOf(draft.photo)} />
                  </span>
                ) : (
                  (kindIcon ?? <TagIcon size={24} />)
                )}
              </span>
              <span className="text-[16px] leading-5 font-medium">{kind?.label}</span>
            </div>
          </div>
          <div role="radiogroup" aria-labelledby="rail-ask" className="grid w-full grid-cols-2 content-start gap-3 max-xl:mx-auto max-xl:max-w-[624px] sm:grid-cols-3 sm:gap-4 xl:w-[530px] xl:gap-3.5">
            {answers.photos.map((photo, n) => {
              const on = photo.id === draft.photo
              return (
                <label key={photo.id} className="relative block aspect-square cursor-pointer rounded-[14px] transition-[scale] duration-250 has-focus-visible:focus-outline active:scale-[0.98]">
                  <input
                    type="radio"
                    name="rail-photo"
                    className="sr-only"
                    aria-label={photo.name}
                    checked={on}
                    {...(n === 0 && { "data-ask": "" })}
                    onChange={() => edit({ photo: photo.id })}
                  />
                  <span className="block size-full overflow-hidden rounded-[14px] bg-canvas">
                    <Picture photo={photo} />
                  </span>
                  {on && (
                    <>
                      <span className="absolute -inset-0.5 rounded-[16px] shadow-[inset_0_0_0_2px_var(--ink),inset_0_0_0_4px_var(--surface)]" />
                      <span className="absolute end-2.5 top-2.5 grid size-7 place-items-center rounded-full bg-white text-(--paper-ink) shadow-[0_1px_4px_rgb(0_0_0/0.3)] motion-safe:animate-[rail-fill_456ms_var(--bounce)]">
                        <CheckIcon size={14} play="mount" strokeWidth={1.4} />
                      </span>
                    </>
                  )}
                </label>
              )
            })}
            <AddTile onClick={() => setOpen("photos")} {...(answers.photos.length === 0 && { "data-ask": "" })} />
          </div>
        </div>
      </Body>
    ),
    "offering-title": () => (
      <Body className="md:pb-[7px]" foot={<Count className="pb-4 md:pb-[29px]" used={draft.title.length} of={32} />}>
        <h1 id="rail-ask" className={cn(heading, "text-center")}>
          Name this offering
        </h1>
        <span data-late className="mx-auto mt-8 block size-20 overflow-hidden rounded-[18px] bg-canvas md:mt-[77px] md:size-[99px]">
          <Picture photo={photoOf(draft.photo)} />
        </span>
        <Large className="mt-6 md:mt-[46px]" value={draft.title} max={32} placeholder={kind?.label ?? ""} wrong={!!problem} onChange={(title) => edit({ title })} onEnter={next} />
      </Body>
    ),
    "offering-text": () => (
      <Body className="md:pt-[9px]" foot={<Count className="pb-4 md:pb-[29px]" used={draft.text.length} of={250} />}>
        <h1 id="rail-ask" className={cn(heading, "text-center")}>
          What does the client get?
        </h1>
        <p className="mt-6 text-center text-[36px] leading-10 font-semibold tracking-[-0.036em] text-balance [overflow-wrap:anywhere] md:mt-[85px] md:text-[59px] md:leading-[64px]">{draft.title || kind?.label}</p>
        <Small className="mt-8 md:mt-[91px]" min="min-h-[64px]" value={draft.text} max={250} placeholder="Say what is included, such as how long it takes, what you bring, and what they get when it is done" wrong={!!problem} onChange={(text) => edit({ text })} onEnter={next} />
      </Body>
    ),
    "offering-price": () => (
      <Body className="md:pb-[40px]">
        <h1 id="rail-ask" className={cn(heading, "text-center")}>
          Set a price
        </h1>
        <p className={cn(lead, "mt-2 text-center")}>You can change it at any time.</p>
        <Price value={draft.price} currency={currency} hint={kind?.price ?? 0} wrong={!!problem} onChange={(price) => edit({ price })} />
        {units.length > 1 && (
          <div role="radiogroup" aria-label="What the price is for" className="mx-auto mt-10 flex flex-wrap justify-center gap-2">
            {units.map((unit) => (
              <label key={unit} className={cn(card, "flex h-11 items-center rounded-full px-5 text-[14px] font-medium has-focus-visible:focus-outline", unit === draft.unit && chosen)}>
                <input type="radio" name="rail-unit" className="sr-only" checked={unit === draft.unit} onChange={() => edit({ unit })} />
                Per {unit}
              </label>
            ))}
          </div>
        )}
      </Body>
    ),
    requirements: () => (
      <Body top>
        <h1 tabIndex={-1} className={cn(heading, "text-center outline-none")}>
          What you agree to
        </h1>
        <p className={cn(lead, "mt-3.5 text-center")}>The last thing before you look it all over.</p>
        <div className="mx-auto mt-8 w-full max-w-[624px] pb-8 text-[14px] leading-[19px] md:mt-[66px]">
          <p>By selecting I agree, you say that:</p>
          <ul className="mt-4 flex list-disc flex-col gap-3 ps-7 [&>li]:ps-1">
            <li>
              you accept the <TermsLink href={termsHref}>terms for services</TermsLink> and what they say about <TermsLink href={cancellationHref}>cancelling a booking</TermsLink>.
            </li>
            <li>
              you keep to the <TermsLink href={rulesHref}>rules for listings</TermsLink>, and to the law on {service?.label.toLowerCase()} where you work.
            </li>
            <li>you hold each licence, permit and insurance your work asks for.</li>
          </ul>
          <p className="mt-4">
            {appName} may check what you wrote here. The <TermsLink href={privacyHref}>privacy policy</TermsLink> says what happens with it.
          </p>
        </div>
      </Body>
    ),
  }

  const isMaking = MAKE.includes(step)
  const canSkip = step === "profiles" && !answers.profiles.length

  return (
    <Frame ref={root} className={cn("flex min-h-dvh flex-col bg-(--stage) text-ink md:h-dvh md:min-h-[600px] md:flex-row", className)}>
      <Rail at={at} reached={FLOW.slice(0, furthest + 1).reduce((most, one) => Math.max(most, CHAPTERS.findIndex((c) => c.id === CHAPTER_OF[one])), checked ? CHAPTERS.length - 1 : 0)} wide={wide} onWide={setWide} mark={mark} media={media} said={said} busy={pending !== null} onVisit={visit} />
      <form
        noValidate
        className="flex min-w-0 flex-1 flex-col bg-page max-md:rounded-t-[20px] md:my-3 md:me-3 md:min-h-0 md:rounded-[20px]"
        onSubmit={(event) => {
          event.preventDefault()
          void next()
        }}
      >
        <header className="relative flex h-[60px] shrink-0 items-center justify-between gap-2 px-4 md:h-20 md:px-6">
          <Button type="button" variant="secondary" size="icon" aria-label="Back" aria-disabled={pending !== null || undefined} className="size-10 rounded-full text-ink aria-disabled:opacity-100" onClick={() => go(before(step))}>
            <ArrowLeftIcon size={16} className="rtl:-scale-x-100" />
          </Button>
          {step !== "offerings-intro" && (
            <p className="pointer-events-none whitespace-nowrap text-[14px] leading-5 md:absolute md:inset-x-0 md:text-center md:text-[16px]">
              <span className="font-medium max-[399px]:sr-only">{CHAPTERS[at]?.label}</span>{" "}
              <span className="font-[500] text-ink-2 md:ms-0.5">
                Step {at + 1} of {CHAPTERS.length}
              </span>
            </p>
          )}
          {leave || <span className="size-10" />}
        </header>
        <span role="status" className="sr-only">
          {told || (moved && `${CHAPTERS[at]?.label}, step ${at + 1} of ${CHAPTERS.length}`)}
        </span>
        <main data-scroll key={drawn} className={cn("relative flex min-h-0 flex-1 flex-col md:overflow-y-auto md:overscroll-contain", motion)}>
          {steps[step]?.()}
        </main>
        <footer className={cn("sticky bottom-0 z-10 flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-b-[20px] border-t border-line bg-page px-4 py-3 max-md:rounded-none md:px-6 md:pb-6", isMaking ? "md:pt-3" : "md:pt-6")}>
          {note}
          {canSkip ? (
            <button type="button" className={words} onClick={() => go(after(step))}>
              Skip
            </button>
          ) : tips[step] ? (
            <button type="button" aria-haspopup="dialog" className={words} onClick={() => setOpen("tips")}>
              Get tips
            </button>
          ) : (
            <span />
          )}
          <Button type="submit" aria-disabled={!!wait || pending === "next" || undefined} className={cn(dark, "ms-auto w-[132px] md:w-[166px]", pending === "next" && "aria-disabled:bg-ink aria-disabled:text-page aria-disabled:hover:bg-ink")}>
            {pending === "next" ? <Dots label="Saving" /> : step === "requirements" ? "I agree" : "Next"}
          </Button>
        </footer>
      </form>

      {/* Outside the form, so Enter in a dialog sends only the dialog. */}
      {qualifications.map((one) => (
        <LineDialog
          key={one.id}
          open={open === one.id}
          title={one.title}
          example={one.example}
          value={answers.qualifications[one.id] ?? ""}
          optional={one.optional || !!answers.qualifications[one.id]}
          onClose={() => setOpen(null)}
          onSave={(text) => set({ qualifications: { ...answers.qualifications, [one.id]: text } })}
        />
      ))}
      <ProfileDialog open={open === "profile"} taken={answers.profiles} onClose={() => setOpen(null)} onSave={(url) => set({ profiles: [...answers.profiles, url] })} />
      <AreaDialog open={open === "area"} value={answers.area} max={maxRadius} unit={distanceUnit} onClose={() => setOpen(null)} onSave={(area) => set({ area })} />
      <AddressDialog open={open === "address"} value={answers.address} onClose={() => setOpen(null)} onSave={(address) => set({ address })} />
      <PhotosDialog
        open={open === "photos"}
        max={maxPhotoSize}
        samples={samplePhotos?.filter((sample) => !photoOf(sample.id))}
        urls={urls}
        onUpload={onUpload}
        onClose={() => setOpen(null)}
        onAdd={(more) => {
          /* An offering whose photo was removed takes the first new one. */
          setAnswers((now) => {
            const photos = [...now.photos, ...more]
            return { ...now, photos, offerings: now.offerings.map((one) => (photos.some((photo) => photo.id === one.photo) ? one : { ...one, photo: more[0].id })) }
          })
          setProblem("")
          if (step === "offering-photo" && !photoOf(draft.photo)) edit({ photo: more[0].id })
        }}
      />
      <TipsDialog open={open === "tips"} tips={tips[step] ?? []} onClose={() => setOpen(null)} />
    </Frame>
  )
}

function blank(unit = ""): RailOffering {
  return { id: newId("offering"), kind: "", photo: "", title: "", text: "", price: null, unit }
}

function swap<T>(list: T[], a: number, b: number) {
  const next = [...list]
  ;[next[a], next[b]] = [next[b], next[a]]
  return next
}

/** Previews of chosen files. They are given back when the screen goes, and made again when Next shows the page again. */
function usePreviews(onRenew: (fresh: Map<string, string>) => void) {
  const made = React.useRef(new Map<string, File>())
  const renew = useLatest(() => {
    if (!made.current.size) return
    const files = [...made.current]
    made.current.clear()
    onRenew(
      new Map(
        files.map(([old, file]) => {
          const url = URL.createObjectURL(file)
          made.current.set(url, file)
          return [old, url]
        })
      )
    )
  })
  React.useEffect(() => {
    renew()
    const all = made.current
    return () => all.forEach((_, url) => URL.revokeObjectURL(url))
  }, [renew])
  return React.useMemo(
    () => ({
      make(file: File) {
        const url = URL.createObjectURL(file)
        made.current.set(url, file)
        return url
      },
      /** The address a file has now, which is a new one after the page was hidden. */
      of(file: File) {
        return [...made.current].find((one) => one[1] === file)?.[0]
      },
      drop(url: string) {
        if (made.current.delete(url)) URL.revokeObjectURL(url)
      },
    }),
    []
  )
}

/* ---- The frame ---- */

function Frame({ ref, className, children }: { ref: React.Ref<HTMLDivElement>; className?: string; children: React.ReactNode }) {
  return (
    <div ref={ref} data-density="comfortable" className={cn(look, "text-base [&_main_:is(a,button,input,textarea)]:scroll-mb-44 md:[&_main_:is(a,button,input,textarea)]:scroll-mb-28", className)}>
      <style href="rail-onboarding" precedence="default">
        {KEYFRAMES}
      </style>
      <Paints />
      {children}
    </div>
  )
}

/** A tile for each chapter. The ring goes to the open one, and a finished one fills. On a phone it lies down above the sheet. */
function Rail({
  at,
  reached,
  wide,
  onWide,
  mark,
  media,
  said,
  busy,
  onVisit,
}: {
  at: number
  reached: number
  wide: boolean
  onWide: (wide: boolean) => void
  mark: React.ReactNode
  media: Record<Chapter, React.ReactNode>
  said: Record<Chapter, string>
  busy: boolean
  onVisit: (chapter: Chapter) => void
}) {
  return (
    <nav
      aria-label="Chapters"
      className={cn(
        "flex shrink-0 items-center gap-3 px-4 py-3 text-(--stage-ink) [--gap:8px] [--tile-size:32px] md:flex-col md:justify-between md:gap-4 md:overflow-hidden md:px-0 md:pt-8 md:pb-10 md:transition-[width] md:duration-[584ms] md:ease-(--spring) md:[--gap:24px] md:[--tile-size:48px] motion-reduce:transition-none min-[400px]:[--gap:12px] md:[@media(max-height:700px)]:[--gap:12px]",
        "[--brand:var(--stage-ink)] [--focus:var(--stage-ink)]",
        wide ? "md:w-[288px]" : "md:w-32"
      )}
    >
      <div className="max-md:[&>a]:size-8 max-md:[&>a]:text-[24px] md:w-32 md:self-start md:[&>a]:mx-auto">{mark}</div>
      <ol className="relative flex gap-(--gap) max-md:ms-auto md:mt-[3px] md:w-full md:flex-col md:ps-10">
        {/* The ring. It slides, so the eye follows it to the next tile. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute size-[calc(var(--tile-size)+10px)] border-[1.5px] border-(--stage-ink) transition-[inset-inline-start,top,border-radius] duration-[584ms] ease-(--spring) motion-reduce:transition-none md:size-[62px]",
            "start-[calc(var(--at)*(var(--tile-size)+var(--gap))-5px)] -top-[5px] md:start-[33px] md:top-[calc(var(--at)*(var(--tile-size)+var(--gap))-7px)]",
            at === 0 ? "rounded-[32px]" : "rounded-[14px] md:rounded-[17px]"
          )}
          style={{ "--at": at } as React.CSSProperties}
        />
        {CHAPTERS.map((one, n) => {
          const filled = media[one.id]
          const can = n <= reached && !busy
          return (
            <li key={one.id}>
              <button
                type="button"
                disabled={!can}
                aria-current={n === at ? "step" : undefined}
                aria-label={filled ? `${one.label}, done` : one.label}
                className={cn("flex cursor-pointer items-center gap-4 rounded-[14px] text-start outline-offset-8! focus-ring disabled:cursor-default", !wide && "md:w-(--tile-size)")}
                onClick={() => onVisit(one.id)}
              >
                <span
                  className={cn(
                    "relative grid size-(--tile-size) shrink-0 place-items-center overflow-hidden bg-(--tile) transition-colors duration-300",
                    n === 0 ? "rounded-full" : "rounded-[9px] md:rounded-[12px]",
                    n === at ? "text-(--stage-ink)" : "text-(--tile-ink)"
                  )}
                >
                  <one.icon size={20} />
                  {filled && <span className="absolute inset-0 motion-safe:animate-[rail-fill_574ms_var(--bounce)]">{filled}</span>}
                </span>
                <span className={cn("w-[148px] text-[14px] leading-[18px] transition-opacity duration-300 max-md:hidden", wide ? "opacity-100 delay-100" : "opacity-0")}>
                  <span className="block font-semibold">{one.label}</span>
                  <span className="mt-0.5 block truncate text-(--stage-ink-2)">{said[one.id]}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="self-start ps-10 max-md:hidden">
        <button
          type="button"
          aria-expanded={wide}
          aria-label={wide ? "Hide chapter names" : "Show chapter names"}
          className="grid size-12 cursor-pointer place-items-center rounded-full bg-(--tile) transition-colors duration-300 focus-ring hover:bg-(--tile-hover)"
          onClick={() => onWide(!wide)}
        >
          <span className={cn("grid place-items-center transition-[rotate] duration-[584ms] ease-(--spring) motion-reduce:transition-none", wide && "rotate-180")}>
            <span className="flex items-center rtl:-scale-x-100">
              <ArrowRightIcon size={16} />
              <span className="-ms-px h-3 w-[1.5px] rounded-full bg-current" />
            </span>
          </span>
        </button>
      </div>
    </nav>
  )
}

/** The part between the header and the footer. In the middle, or from the top when it can grow. */
function Body({ top = false, className, foot, children }: { top?: boolean; className?: string; foot?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <div className={cn("flex flex-1 flex-col px-4 pt-6 pb-6 md:px-6 md:pb-0", top ? "md:pt-[61px]" : "justify-center md:pt-0", className)}>{children}</div>
      {foot}
    </>
  )
}

/** What went wrong, or that the draft is kept. It sits in the footer, so it covers nothing. */
function Note({ problem, saved, className }: { problem: string; saved: boolean; className?: string }) {
  const show = problem || saved
  return (
    <div className={cn("pointer-events-none flex justify-center max-xl:basis-full xl:absolute xl:inset-x-0", !show && "max-xl:sr-only", className)}>
      <p role="alert" className="contents">
        {problem && (
          <span key={problem} className="flex items-center gap-2 text-[14px] leading-5 font-medium text-danger-ink motion-safe:animate-[rail-from-below_355ms_var(--bounce)] motion-safe:[--shift:16px]">
            <TriangleAlertIcon size={16} className="shrink-0" />
            {problem}
          </span>
        )}
      </p>
      <p role="status" className="contents">
        {saved && !problem && (
          <span className="flex items-center gap-2 text-[14px] leading-5 font-medium text-ink motion-safe:animate-[rail-from-below_355ms_var(--bounce)] motion-safe:[--shift:16px]">
            <CheckIcon size={16} play="mount" />
            Your draft is saved. You can go on later.
          </span>
        )}
      </p>
    </div>
  )
}

function Dots({ label }: { label: string }) {
  return (
    <span role="status" aria-label={label} className="flex items-center gap-1">
      {[0, 1, 2].map((n) => (
        <span key={n} className="size-1.5 rounded-full bg-current motion-safe:animate-[rail-dot_1.1s_ease-in-out_infinite]" style={{ animationDelay: `${n * 130}ms` }} />
      ))}
    </span>
  )
}

function TermsLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-[4px] font-semibold underline underline-offset-2 focus-ring">
      {children}
    </a>
  )
}

function Picture({ photo, named = false }: { photo?: RailPhoto; named?: boolean }) {
  const [broken, setBroken] = React.useState(false)
  if (!photo || broken)
    return (
      <span className="grid size-full place-items-center gap-1 bg-canvas p-1 text-center text-[12px] leading-4 text-ink-2">
        <ImageIcon size={20} />
      </span>
    )
  /* eslint-disable-next-line @next/next/no-img-element -- a preview of a local file, which next/image cannot load */
  return <img src={photo.url} alt={named ? photo.name : ""} className="size-full object-cover" draggable={false} onError={() => setBroken(true)} />
}

function AddTile(props: React.ComponentProps<"button">) {
  return (
    <button type="button" aria-label="Add photos" aria-haspopup="dialog" className="grid aspect-square size-full cursor-pointer place-items-center rounded-[14px] bg-canvas text-ink-2 transition-colors duration-300 focus-ring hover:bg-hover hover:text-ink" {...props}>
      <PlusIcon size={26} />
    </button>
  )
}

/* ---- The fields ---- */

function Count({ className, used, of }: { className?: string; used: number; of: number }) {
  return (
    <p id="rail-count" className={cn("shrink-0 text-center text-[12px] leading-4 text-ink-2", className)}>
      <span className="font-bold tabular-nums">
        {used}/{of}
      </span>{" "}
      characters
    </p>
  )
}

type Writing = { className?: string; value: string; max: number; placeholder: string; wrong: boolean; onChange: (value: string) => void; onEnter: () => void }

/* The text lies twice on the same spot: once unseen, which gives the height, and once in the field. */
function Grow({ value, max, placeholder, wrong, onChange, onEnter, type, min }: Omit<Writing, "className"> & { type: string; min?: string }) {
  return (
    <span className="grid w-full">
      <span aria-hidden className={cn(type, min, "invisible col-start-1 row-start-1 [overflow-wrap:anywhere] whitespace-pre-wrap")}>
        {value || placeholder}{" "}
      </span>
      <textarea
        data-first
        data-ask
        rows={1}
        aria-labelledby="rail-ask"
        aria-describedby="rail-count"
        aria-invalid={wrong || undefined}
        maxLength={max}
        value={value}
        placeholder={placeholder}
        className={cn(type, "col-start-1 row-start-1 size-full resize-none overflow-hidden rounded-[12px] bg-transparent text-ink caret-ink outline-none [overflow-wrap:anywhere] focus-visible:outline-hidden")}
        onChange={(event) => onChange(event.target.value.replace(/\n/g, " "))}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return
          event.preventDefault()
          onEnter()
        }}
      />
    </span>
  )
}

/** One very large line in the middle of the sheet. */
function Large({ className, ...props }: Writing) {
  return (
    <div className={cn("mx-auto -mb-3 w-full max-w-[800px]", className)}>
      <Grow {...props} type="px-2 pb-3 text-center text-[36px] leading-10 font-semibold tracking-[-0.036em] placeholder:text-(--big) md:text-[59px] md:leading-[64px]" />
    </div>
  )
}

/** A few lines of normal text, in the middle too. */
function Small({ className, min, ...props }: Writing & { min?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[640px]", className)}>
      <Grow {...props} min={min} type="px-2 text-center text-[16px] leading-5 placeholder:text-ink-3" />
    </div>
  )
}

const MOST_YEARS = 70

function Years({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const input = React.useRef<HTMLInputElement>(null)
  /* The first digit starts a new number, and the next one goes on with it. */
  const typing = React.useRef(false)

  /* The number comes in from the side it counts to. */
  function to(next: number) {
    const now = Math.min(MOST_YEARS, Math.max(0, next))
    if (now === value) return
    onChange(now)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    input.current?.animate([{ translate: `0 ${now > value ? 28 : -28}px`, opacity: 0.2 }, { translate: "0 0", opacity: 1 }], { duration: 293, easing: "cubic-bezier(0.1, 0.9, 0.2, 1)" })
  }

  const round = "grid size-10 cursor-pointer place-items-center rounded-full text-ink-2 shadow-[inset_0_0_0_1px_var(--rim)] transition-[box-shadow,scale,color] duration-250 focus-ring hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--ink)] active:scale-[0.92] aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:text-ink-2 aria-disabled:hover:shadow-[inset_0_0_0_1px_var(--rim)] aria-disabled:active:scale-100"

  return (
    <div className="mx-auto mt-10 flex items-start md:mt-[82px]">
      <button type="button" aria-label="One year less" className={cn(round, "mt-4 md:mt-10")} aria-disabled={value <= 0 || undefined} onClick={() => to(value - 1)}>
        <MinusIcon size={16} />
      </button>
      <input
        ref={input}
        data-first
        inputMode="numeric"
        role="spinbutton"
        aria-labelledby="rail-years"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={MOST_YEARS}
        aria-valuetext={`${value} ${value === 1 ? "year" : "years"}`}
        value={value}
        className="w-[120px] rounded-[16px] bg-transparent text-center text-[88px] leading-[88px] font-bold tracking-[-0.04em] text-ink outline-none focus:outline-hidden md:w-[147px] md:text-[116px] md:leading-[116px]"
        onChange={(event) => onChange(Math.min(MOST_YEARS, Number(event.target.value.replace(/\D/g, "").slice(-2))))}
        onBlur={() => (typing.current = false)}
        onKeyDown={(event) => {
          const isDigit = /^\d$/.test(event.key)
          if (isDigit && !typing.current) event.currentTarget.select()
          typing.current = isDigit || event.key === "Backspace"
          const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[event.key]
          if (!by) return
          event.preventDefault()
          to(value + by)
        }}
      />
      <button type="button" aria-label="One year more" className={cn(round, "mt-4 md:mt-10")} aria-disabled={value >= MOST_YEARS || undefined} onClick={() => to(value + 1)}>
        <PlusIcon size={16} />
      </button>
    </div>
  )
}

function Price({ value, currency, hint, wrong, onChange }: { value: number | null; currency: string; hint: number; wrong: boolean; onChange: (value: number | null) => void }) {
  const parts = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).formatToParts(1), [currency])
  const sign = parts.find((part) => part.type === "currency")?.value ?? currency
  const isAfter = parts[0].type !== "currency"
  const say = (amount: number) => amount.toLocaleString("en-US")
  const text = value ? say(value) : ""
  const type = "text-[64px] leading-[72px] font-bold tracking-[-0.04em] md:text-[96px] md:leading-[104px]"

  return (
    <label className={cn(type, "mx-auto mt-8 flex max-w-full cursor-text items-baseline justify-center md:mt-[52px]", isAfter && "flex-row-reverse")}>
      <span className={cn("transition-colors duration-300", !value && "text-(--big)")}>{sign}</span>
      <span className="relative min-w-0">
        <span aria-hidden className="invisible pe-1 whitespace-pre">
          {text || say(hint)}
        </span>
        <input
          data-first
          data-ask
          inputMode="numeric"
          autoComplete="off"
          aria-labelledby="rail-ask"
          aria-invalid={wrong || undefined}
          value={text}
          placeholder={say(hint)}
          className="absolute inset-0 size-full bg-transparent text-ink outline-none focus:outline-hidden placeholder:text-(--big)"
          onChange={(event) => onChange(Number(event.target.value.replace(/\D/g, "").slice(0, 6)) || null)}
        />
      </span>
    </label>
  )
}

function Place({ title, hint, value, asked = false, onOpen }: { title: string; hint: string; value: string | null; asked?: boolean; onOpen: () => void }) {
  return (
    <button type="button" aria-haspopup="dialog" {...(asked && !value && { "data-ask": "" })} className={cn(card, "flex min-h-[92px] w-full items-center gap-4 rounded-[16px] px-6 py-4", value && chosen)} onClick={onOpen}>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] leading-5 font-medium">{title}</span>
        <span className="mt-1 block truncate text-[14px] leading-[18px] text-ink-2">{value || hint}</span>
      </span>
      {value && (
        <span className="motion-safe:animate-[rail-fill_456ms_var(--bounce)]">
          <CheckIcon size={24} play="mount" />
          <span className="sr-only">Chosen</span>
        </span>
      )}
    </button>
  )
}

/* ---- The dialogs ---- */

const window = cn(
  look,
  "gap-0 overflow-hidden rounded-[32px] border-0 bg-surface p-0 text-[16px] leading-5 shadow-[0_8px_28px_rgb(0_0_0/0.28),0_0_0_200vmax_rgb(0_0_0/0.2)]",
  "sm:max-w-[568px] max-sm:mb-0 max-sm:max-w-full max-sm:rounded-b-none",
  "data-[state=open]:duration-400 data-[state=open]:ease-[cubic-bezier(0.1,0.9,0.2,1)] data-[state=open]:slide-in-from-bottom-[100px] data-[state=open]:zoom-in-100",
  "data-[state=closed]:duration-150 data-[state=closed]:slide-out-to-bottom-[40px] data-[state=closed]:zoom-out-100"
)

/** Gives the focus back to what opened a dialog, or to the title of the step when that is gone. */
function useWayBack() {
  const from = React.useRef<Element | null>(null)
  const keep = () => {
    from.current = document.activeElement
  }
  const giveBack = (event: Event) => {
    event.preventDefault()
    const to = from.current?.isConnected && from.current !== document.body ? from.current : document.querySelector("[data-scroll] h1")
    if (to instanceof HTMLElement) to.focus()
  }
  return [keep, giveBack] as const
}

/** A card on the tint, with a cross, a title in the middle, and Cancel and Save at the bottom. */
function Window({
  open,
  title,
  text,
  save = "Save",
  busy = false,
  problem,
  tall = false,
  onClose,
  onSave,
  children,
}: {
  open: boolean
  title: string
  text?: string
  save?: string
  busy?: boolean
  problem?: string
  tall?: boolean
  onClose: () => void
  onSave: () => void
  children: React.ReactNode
}) {
  const [keep, giveBack] = useWayBack()
  return (
    <Dialog open={open} onOpenChange={(next) => !next && !busy && onClose()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        {...(!text && { "aria-describedby": undefined })}
        className={cn(window, tall && "sm:h-[523px]")}
        onCloseAutoFocus={giveBack}
        onOpenAutoFocus={(event) => {
          keep()
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).querySelector<HTMLElement>("textarea, input")?.focus()
        }}
      >
        <form
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            if (!busy) onSave()
          }}
        >
          <Cross className="absolute end-4 top-4 z-10" onClick={onClose} />
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-6 pt-12 pb-5 sm:pt-[86px]">
            <DialogTitle className="text-center text-[24px] leading-[30px] font-semibold tracking-[-0.026em] text-balance sm:text-[26px]">{title}</DialogTitle>
            {text && <DialogDescription className="mt-2 text-center text-[14px] leading-5 text-balance text-ink-2">{text}</DialogDescription>}
            {children}
          </div>
          {problem && (
            <p role="alert" className="flex items-center justify-center gap-2 px-6 pb-3 text-center text-[14px] font-medium text-danger-ink">
              <TriangleAlertIcon size={16} className="shrink-0" />
              {problem}
            </p>
          )}
          <Bar save={save} busy={busy} onClose={onClose} />
        </form>
      </DialogContent>
    </Dialog>
  )
}

function Cross({ className, onClick }: { className?: string; onClick: () => void }) {
  return (
    <button type="button" aria-label="Close" className={cn("grid size-8 cursor-pointer place-items-center rounded-full transition-colors duration-300 focus-ring hover:bg-fill", className)} onClick={onClick}>
      <XIcon size={16} strokeWidth={1.2} />
    </button>
  )
}

function Bar({ save, busy = false, off = false, onClose }: { save: string; busy?: boolean; off?: boolean; onClose: () => void }) {
  return (
    <div className="flex h-20 shrink-0 items-center justify-between border-t border-line px-6">
      <button type="button" className={words} disabled={busy} onClick={onClose}>
        Cancel
      </button>
      <Button type="submit" aria-disabled={off || busy || undefined} className={cn(dark, "w-28 px-4", busy && "aria-disabled:bg-ink aria-disabled:text-page aria-disabled:hover:bg-ink")}>
        {busy ? <Dots label="Saving" /> : save}
      </Button>
    </div>
  )
}

/** Keeps what is typed until it is saved, and starts from the saved words each time it opens. */
function LineDialog({ open, title, example, value, optional, onClose, onSave }: { open: boolean; title: string; example: string; value: string; optional?: boolean; onClose: () => void; onSave: (text: string) => void }) {
  const [text, setText] = useFresh(open, value)
  const [problem, setProblem] = useFresh(open, "")
  const field = React.useRef<HTMLSpanElement>(null)

  function save() {
    if (!text.trim() && !optional) {
      setProblem("Write a line first")
      field.current?.querySelector("textarea")?.focus()
      return
    }
    onSave(text.trim())
    onClose()
  }

  return (
    <Window open={open} title={title} problem={problem} tall onClose={onClose} onSave={save}>
      <h2 id="rail-ask" className="sr-only">
        {title}
      </h2>
      <span ref={field} className="flex flex-1 flex-col justify-center py-6">
        <Grow
          type="text-center text-[16px] leading-5 placeholder:text-ink-3"
          min="min-h-[60px]"
          value={text}
          max={90}
          placeholder={example}
          wrong={!!problem}
          onChange={(next) => {
            setText(next)
            setProblem("")
          }}
          onEnter={save}
        />
      </span>
      <Count used={text.length} of={90} />
    </Window>
  )
}

/** State that starts again from `from` each time it opens. */
function useFresh<T>(open: boolean, from: T) {
  const [value, setValue] = React.useState(from)
  const [was, setWas] = React.useState(open)
  if (open !== was) {
    setWas(open)
    if (open) setValue(from)
  }
  return [value, setValue] as const
}

const field = "h-14 w-full rounded-[12px] bg-field px-4 pt-[18px] text-[16px] leading-5 text-ink shadow-[inset_0_0_0_1px_var(--edge)] outline-none transition-shadow duration-200 focus:outline-hidden focus:shadow-[inset_0_0_0_2px_var(--ink)] aria-invalid:shadow-[inset_0_0_0_2px_var(--danger-ink)]"

/** A field with its label inside, over the text. */
function Labelled({ label, className, ...props }: React.ComponentProps<"input"> & { label: string }) {
  const id = React.useId()
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="pointer-events-none absolute start-4 top-2 text-[12px] leading-4 text-ink-2">
        {label}
      </label>
      <input id={id} className={field} {...props} />
    </div>
  )
}

function ProfileDialog({ open, taken, onClose, onSave }: { open: boolean; taken: string[]; onClose: () => void; onSave: (url: string) => void }) {
  const [url, setUrl] = useFresh(open, "")
  const [problem, setProblem] = useFresh(open, "")
  const box = React.useRef<HTMLInputElement>(null)

  function save() {
    const typed = url.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "")
    const wrong = !typed ? "Paste the link to your profile" : !/^[^\s/@]+\.[^\s/@.]{2,}(\/\S*)?$/.test(typed) ? "That link is not complete" : taken.includes(typed) ? "You added that one already" : ""
    if (wrong) {
      setProblem(wrong)
      box.current?.focus()
      return
    }
    onSave(typed)
    onClose()
  }

  return (
    <Window open={open} title="Add a profile" text="A page with your work on it, such as a portfolio." save="Add" problem={problem} onClose={onClose} onSave={save}>
      <Labelled
        ref={box}
        className="my-8"
        label="Link"
        type="url"
        inputMode="url"
        autoCapitalize="none"
        placeholder="example.com/your-name"
        value={url}
        aria-invalid={!!problem || undefined}
        onChange={(event) => {
          setUrl(event.target.value)
          setProblem("")
        }}
      />
    </Window>
  )
}

function AreaDialog({ open, value, max, unit, onClose, onSave }: { open: boolean; value: RailAnswers["area"]; max: number; unit: string; onClose: () => void; onSave: (area: RailAnswers["area"]) => void }) {
  const [area, setArea] = useFresh(open, value ?? { place: "", radius: Math.min(10, max) })
  const [problem, setProblem] = useFresh(open, "")
  const box = React.useRef<HTMLInputElement>(null)

  function save() {
    if (!area.place.trim()) {
      setProblem("Enter a city or a postal code")
      box.current?.focus()
      return
    }
    onSave({ ...area, place: area.place.trim() })
    onClose()
  }

  return (
    <Window open={open} title="Set the area you cover" problem={problem} onClose={onClose} onSave={save}>
      <Labelled
        ref={box}
        className="mt-7"
        label="City or postal code"
        autoComplete="address-level2"
        value={area.place}
        aria-invalid={!!problem || undefined}
        onChange={(event) => {
          setArea({ ...area, place: event.target.value })
          setProblem("")
        }}
      />
      <div className="relative mt-4 h-[180px] shrink-0 overflow-hidden rounded-[16px]">
        <MapArt radius={area.radius / max} className="size-full" />
        {area.place.trim() && <span className="absolute inset-x-4 bottom-4 mx-auto w-fit max-w-[80%] truncate rounded-full bg-white px-4 py-2 text-[14px] font-medium text-(--paper-ink) shadow-[0_2px_8px_rgb(0_0_0/0.2)]">{area.place}</span>}
      </div>
      <div className="mt-5 mb-2 flex items-center gap-5">
        <Slider
          aria-label="How far you go"
          min={1}
          max={max}
          value={[area.radius]}
          getValueText={(radius) => `${radius} ${unit}`}
          className="[&_[data-slot=slider-thumb]]:size-6"
          onValueChange={([radius]) => setArea({ ...area, radius })}
        />
        <span className="w-14 shrink-0 text-end text-[16px] font-medium tabular-nums">
          {area.radius} {unit}
        </span>
      </div>
      {value && <Remove onClick={() => (onSave(null), onClose())}>I do not go to clients</Remove>}
    </Window>
  )
}

function Remove(props: React.ComponentProps<"button">) {
  return <button type="button" className="mx-auto mt-4 cursor-pointer rounded-[4px] text-[14px] font-medium underline underline-offset-2 focus-ring" {...props} />
}

const NO_ADDRESS: RailAddress = { street: "", unit: "", city: "", postalCode: "" }

function AddressDialog({ open, value, onClose, onSave }: { open: boolean; value: RailAddress | null; onClose: () => void; onSave: (address: RailAddress | null) => void }) {
  const [address, setAddress] = useFresh(open, value ?? NO_ADDRESS)
  const [wrong, setWrong] = useFresh<keyof RailAddress | null>(open, null)
  const box = React.useRef<HTMLDivElement>(null)
  const problems: Partial<Record<keyof RailAddress, string>> = { street: "Enter your street and number", city: "Enter your city", postalCode: "Enter your postal code" }

  function save() {
    const empty = (["street", "city", "postalCode"] as const).find((key) => !address[key].trim())
    if (empty) {
      setWrong(empty)
      box.current?.querySelector<HTMLElement>(`[name=${empty}]`)?.focus()
      return
    }
    onSave({ street: address.street.trim(), unit: address.unit.trim(), city: address.city.trim(), postalCode: address.postalCode.trim() })
    onClose()
  }

  const input = (name: keyof RailAddress, label: string, autoComplete: string) => (
    <Labelled
      name={name}
      label={label}
      autoComplete={autoComplete}
      value={address[name]}
      aria-invalid={wrong === name || undefined}
      onChange={(event) => {
        setAddress({ ...address, [name]: event.target.value })
        setWrong(null)
      }}
    />
  )

  return (
    <Window open={open} title="Add your address" text="Clients only see it after they book." problem={(wrong && problems[wrong]) || ""} onClose={onClose} onSave={save}>
      <div ref={box} className="mt-7 mb-2 flex flex-col gap-3">
        {input("street", "Street and number", "address-line1")}
        {input("unit", "Flat, floor or studio (optional)", "address-line2")}
        <div className="grid gap-3 sm:grid-cols-2">
          {input("city", "City", "address-level2")}
          {input("postalCode", "Postal code", "postal-code")}
        </div>
      </div>
      {value && <Remove onClick={() => (onSave(null), onClose())}>Clients do not come to me</Remove>}
    </Window>
  )
}

function TipsDialog({ open, tips, onClose }: { open: boolean; tips: string[]; onClose: () => void }) {
  const [keep, giveBack] = useWayBack()
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent data-density="comfortable" showCloseButton={false} aria-describedby={undefined} className={window} onOpenAutoFocus={keep} onCloseAutoFocus={giveBack}>
        <Cross className="absolute end-4 top-4" onClick={onClose} />
        <div className="overflow-y-auto px-6 pt-12 pb-10 sm:px-12 sm:pt-[72px]">
          <DialogTitle className="text-center text-[26px] leading-[30px] font-semibold tracking-[-0.026em]">A few tips</DialogTitle>
          <ol className="mt-8 flex flex-col gap-6">
            {tips.map((tip, n) => (
              <li key={tip} className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-canvas text-[14px] font-semibold">{n + 1}</span>
                {tip}
              </li>
            ))}
          </ol>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Files they chose wait here, with a preview, until they add them. */
function PhotosDialog({
  open,
  max,
  samples,
  urls,
  onUpload,
  onClose,
  onAdd,
}: {
  open: boolean
  max: number
  samples?: RailPhoto[]
  urls: ReturnType<typeof usePreviews>
  onUpload: RailOnboardingActions["onUpload"]
  onClose: () => void
  onAdd: (photos: RailPhoto[]) => void
}) {
  const [waiting, setWaiting] = useFresh<RailPhoto[]>(open, [])
  const [failed, setFailed] = useFresh<string[]>(open, [])
  const [problem, setProblem] = useFresh(open, "")
  const [busy, setBusy] = React.useState(false)
  const [over, setOver] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const form = React.useRef<HTMLFormElement>(null)
  const [keep, giveBack] = useWayBack()

  /* The button they used is gone, so the next one takes the focus. */
  function toButton(find: string) {
    requestAnimationFrame(() => {
      const all = form.current?.querySelectorAll<HTMLElement>(find)
      all?.[all.length - 1]?.focus()
    })
  }

  function take(list: FileList | null) {
    const files = Array.from(list ?? [])
    const wrong = files.find((file) => !file.type.startsWith("image/"))
    const large = files.find((file) => file.size > max)
    const fine = files.filter((file) => file.type.startsWith("image/") && file.size <= max)
    setProblem(wrong ? `${wrong.name} is not a photo` : large ? `${large.name} is larger than ${Math.round(max / 1_000_000)} MB` : "")
    const more = fine.map((file) => ({ id: newId("photo"), url: urls.make(file), name: file.name, file }))
    setWaiting((now) => [...now, ...more])
    if (more.length) toButton("[type=submit]")
  }

  function close() {
    waiting.forEach((photo) => urls.drop(photo.url))
    onClose()
  }

  async function add() {
    if (busy) return
    if (!waiting.length) return setProblem("Choose a photo first")
    setProblem("")
    setBusy(true)
    const answers = await Promise.all(
      waiting.map(async (photo) => {
        const { file } = photo
        const answer = file && onUpload ? await attempt(() => onUpload(file), "") : { ok: true as const, value: undefined }
        return { photo, answer }
      })
    )
    setBusy(false)
    const good = answers.flatMap(({ photo, answer }) => (answer.ok ? [{ ...photo, url: answer.value || (photo.file && urls.of(photo.file)) || photo.url }] : []))
    const bad = answers.flatMap(({ photo, answer }) => (answer.ok ? [] : [{ photo, message: answer.message }]))
    if (good.length) onAdd(good)
    if (!bad.length) return onClose()
    setWaiting(bad.map((one) => one.photo))
    setFailed(bad.map((one) => one.photo.id))
    setProblem(bad[0].message || `${bad.length === 1 ? "One photo was" : `${bad.length} photos were`} not saved. Try again.`)
  }

  const small = "grid size-8 cursor-pointer place-items-center rounded-full transition-colors duration-300 focus-ring hover:bg-fill disabled:opacity-40"

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !busy && close()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        className={window}
        onOpenAutoFocus={(event) => {
          keep()
          event.preventDefault()
          form.current?.querySelector<HTMLElement>("[data-choose]")?.focus()
        }}
        onCloseAutoFocus={giveBack}
      >
        <form
          ref={form}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            void add()
          }}
        >
          <div className="grid h-[72px] shrink-0 grid-cols-[32px_1fr_32px] items-center px-4 text-center">
            <Cross onClick={() => !busy && close()} />
            <div>
              <DialogTitle className="text-[16px] leading-5 font-semibold tracking-normal">Add photos</DialogTitle>
              <DialogDescription aria-live="polite" className="text-[12px] leading-4 text-ink-2">{waiting.length ? `${waiting.length} ${waiting.length === 1 ? "photo" : "photos"} chosen` : "Nothing chosen yet"}</DialogDescription>
            </div>
            <button type="button" aria-label="Choose more" disabled={busy} className={small} onClick={() => input.current?.click()}>
              <PlusIcon size={16} strokeWidth={1.2} />
            </button>
          </div>
          <input ref={input} type="file" accept="image/*" multiple hidden onChange={(event) => (take(event.target.files), (event.target.value = ""))} />
          <div
            className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-[18px] pb-6"
            onDragOver={(event) => {
              event.preventDefault()
              setOver(true)
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(event) => {
              event.preventDefault()
              setOver(false)
              if (!busy) take(event.dataTransfer.files)
            }}
          >
            {waiting.length ? (
              <ul className="grid grid-cols-2 gap-4">
                {waiting.map((photo) => (
                  <li key={photo.id} className="relative aspect-square overflow-hidden rounded-[12px] bg-canvas motion-safe:animate-[rail-fill_456ms_var(--bounce)]">
                    <Picture photo={photo} named />
                    {busy && (
                      <span className="absolute inset-0 grid place-items-center bg-black/50 text-white">
                        <Dots label={`Saving ${photo.name}`} />
                      </span>
                    )}
                    {!busy && failed.includes(photo.id) && <span className="absolute inset-x-3 bottom-3 mx-auto w-fit rounded-full bg-white px-3 py-1.5 text-[12px] leading-4 font-medium text-(--paper-danger)">Not saved</span>}
                    {!busy && (
                      <button
                        type="button"
                        aria-label={`Remove ${photo.name}`}
                        data-remove
                        className="absolute end-2.5 top-2.5 grid size-8 cursor-pointer place-items-center rounded-full bg-black text-white outline-white! focus-ring-inset"
                        onClick={() => {
                          urls.drop(photo.url)
                          setWaiting(waiting.filter((one) => one !== photo))
                          setProblem("")
                          toButton(waiting.length > 1 ? "[data-remove]" : "[data-choose]")
                        }}
                      >
                        <TrashIcon size={16} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className={cn("flex h-[252px] flex-col items-center justify-center rounded-[16px] border-2 border-dashed border-(--rim) text-center transition-colors duration-200", over && "border-ink bg-canvas")}>
                <ImageIcon size={40} />
                <p className="mt-4 text-[18px] leading-6 font-semibold">Drop your photos here</p>
                <p className="mt-1 text-[14px] text-ink-2">or choose them from your device</p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Button type="button" data-choose className={cn(dark, "h-10 gap-2 px-5 text-[14px]")} onClick={() => input.current?.click()}>
                    <UploadIcon size={16} />
                    Choose files
                  </Button>
                  {!!samples?.length && (
                    <Button type="button" variant="secondary" className="h-10 rounded-[12px] px-5 text-[14px]" onClick={() => (setProblem(""), setWaiting(samples), toButton("[type=submit]"))}>
                      Use samples
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
          {problem && (
            <p role="alert" className="flex items-center justify-center gap-2 px-6 pb-3 text-center text-[14px] font-medium text-danger-ink">
              <TriangleAlertIcon size={16} className="shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{problem}</span>
            </p>
          )}
          <Bar save="Add" busy={busy} off={!waiting.length} onClose={close} />
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* ---- The moving drawings ---- */

/** The card they picked grows out of its place in the grid and turns once on the way. */
function Chosen({ from, label, children }: { from: DOMRect | null; label: string; children: React.ReactNode }) {
  const place = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const box = place.current
    if (!from || !box || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const end = box.getBoundingClientRect()
    const x = from.x + from.width / 2 - end.x - end.width / 2
    const y = from.y + from.height / 2 - end.y - end.height / 2
    const move = box.animate([{ transform: `translate(${x}px, ${y}px) scale(${from.width / end.width})` }, { transform: "none" }], { duration: 800, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" })
    const turn = box.firstElementChild?.animate([{ transform: "perspective(1400px) rotateY(-360deg) rotate(-5deg)" }, { transform: "perspective(1400px) rotateY(0deg) rotate(3deg)", offset: 0.62 }, { transform: "perspective(1400px) rotateY(0deg) rotate(-1deg)", offset: 0.82 }, { transform: "perspective(1400px) rotateY(0deg) rotate(0deg)" }], { duration: 1300, easing: "cubic-bezier(0.3, 0.1, 0.2, 1)" })
    return () => {
      move.cancel()
      turn?.cancel()
    }
  }, [from])

  return (
    <div ref={place} className="shrink-0">
      <div className="flex h-[250px] w-[208px] rotate-5 transform-3d flex-col items-center rounded-[24px] bg-surface text-center shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_4px_14px_rgb(0_0_0/0.13)] md:h-[320px] md:w-[266px] lg:h-[434px] lg:w-[350px] lg:rounded-[32px] dark:shadow-[0_0_0_1px_var(--line),0_8px_28px_rgb(0_0_0/0.4)] [&>*]:backface-hidden">
        <span className="mt-[16%] w-[56%] lg:mt-[80px]">{children}</span>
        <span className="mt-[7%] px-4 text-[22px] leading-8 font-medium tracking-[-0.02em] text-balance lg:mt-[22px] lg:text-[32px] lg:leading-9">{label}</span>
      </div>
    </div>
  )
}

/** A price list that opens like a menu: their service on the left, the first lines of it on the right. */
function Menu({ service, say, unit }: { service?: RailService; say: (amount: number) => string; unit?: string }) {
  const leaf = "absolute top-5 h-[296px] bg-surface shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_10px_28px_rgb(0_0_0/0.12)] motion-safe:animate-[rail-open_900ms_var(--spring)_backwards] dark:shadow-[0_0_0_1px_var(--line),0_10px_28px_rgb(0_0_0/0.4)]"
  return (
    <div aria-hidden className="relative mx-auto h-[202px] w-[258px] md:h-[336px] md:w-[428px]">
      <div className="absolute start-0 top-0 h-[336px] w-[428px] origin-top-left max-md:scale-[0.6] rtl:origin-top-right">
        <div className={cn(leaf, "start-1 flex w-[196px] origin-right skew-y-4 flex-col items-center justify-center rounded-s-[20px] px-5 text-center [--lean:4deg] [--shut:-80deg] rtl:origin-left rtl:-skew-y-4 rtl:[--lean:-4deg] rtl:[--shut:80deg]")}>
          <span className="size-[124px]">{service?.art}</span>
          <span className="mt-4 text-[20px] leading-6 font-semibold tracking-[-0.02em] text-balance">{service?.label}</span>
          <span className="mt-3 h-[3px] w-8 rounded-full bg-(--art-red)" />
        </div>
        <ul className={cn(leaf, "end-1 flex w-[224px] origin-left -skew-y-4 flex-col justify-center gap-5 rounded-e-[20px] bg-[linear-gradient(90deg,rgb(0_0_0/0.07),transparent_16%)] px-6 [--lean:-4deg] [--shut:80deg] rtl:origin-right rtl:skew-y-4 rtl:[--lean:4deg] rtl:[--shut:-80deg]")}>
          {service?.kinds.slice(0, 4).map((one) => (
            <li key={one.id} className="flex items-baseline gap-2 text-[15px] leading-5">
              <span className="min-w-0">
                <span className="block truncate font-medium tracking-[-0.01em]">{one.label}</span>
                {unit && <span className="block text-[13px] leading-[18px] text-ink-2">Per {unit}</span>}
              </span>
              <span className="min-w-3 flex-1 border-b-2 border-dotted border-(--rim)" />
              <span className="font-semibold tabular-nums">{say(one.price)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** A page with work on it, and the two ways to point at one: a name and a link. */
function ProfilePage() {
  const disc = "absolute grid place-items-center rounded-full text-white shadow-[0_6px_18px_rgb(0_0_0/0.16)] motion-safe:animate-[rail-fill_574ms_var(--bounce)_backwards]"
  return (
    <div aria-hidden className="relative mx-auto mt-10 h-[110px] w-[270px] md:mt-[64px] md:h-[176px] md:w-[435px]">
      <div className="absolute start-0 top-0 h-[176px] w-[435px] origin-top-left max-md:scale-[0.62] rtl:origin-top-right">
        <div className="absolute inset-x-[60px] inset-y-0 overflow-hidden rounded-[20px] bg-surface p-3 shadow-[0_0_0_1px_rgb(0_0_0/0.05),0_8px_24px_rgb(0_0_0/0.1)] motion-safe:animate-[rail-from-below_600ms_var(--spring)_backwards] dark:shadow-[0_0_0_1px_var(--line),0_8px_24px_rgb(0_0_0/0.4)]">
          <span className="flex h-7 items-center gap-2 rounded-full bg-fill px-3 text-ink-2">
            <GlobeIcon size={14} />
            <span className="h-1.5 w-24 rounded-full bg-(--card-line)" />
          </span>
          <span className="mt-3 grid h-[112px] grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-2 [&>span]:rounded-[8px]">
            <span className="row-span-2 grid place-items-center overflow-hidden bg-(--art-blue)">
              <svg viewBox="0 0 140 112" preserveAspectRatio="xMidYMax slice" className="size-full">
                <circle cx="100" cy="34" r="14" fill="var(--art-gold)" />
                <path d="M0 112V80l36-34 30 32 22-18 52 38v14Z" fill="var(--art-green)" />
                <path d="M0 112V96c40-14 90-8 140 6v10Z" fill="var(--art-dark)" fillOpacity="0.5" />
              </svg>
            </span>
            <span className="bg-(--art-pink)" />
            <span className="bg-(--art-gold)" />
            <span className="col-span-2 bg-(--art-cream) dark:bg-(--art-clay)" />
          </span>
        </div>
        <span className={cn(disc, "start-[22px] top-[78px] size-[76px] bg-(--art-red) [animation-delay:200ms]")}>
          <AtSignIcon size={36} />
        </span>
        <span className={cn(disc, "end-[30px] top-[20px] size-[60px] bg-(--art-dark) [animation-delay:290ms]")}>
          <LinkIcon size={26} />
        </span>
      </div>
    </div>
  )
}

/** Three drawn pictures in a row, where their own will be. The middle one stands in front. */
function PhotoRow() {
  const side = "absolute top-8 size-[136px] overflow-hidden rounded-[18px] motion-safe:animate-[rail-fan_798ms_var(--bounce)_90ms_backwards]"
  return (
    <div aria-hidden className="relative mx-auto mt-10 h-[200px] w-[318px] max-w-full md:mt-[86px]">
      <span className={cn(side, "start-0")}>
        <svg viewBox="0 0 136 136" className="size-full">
          <path d="M0 0h136v136H0Z" fill="var(--art-green)" fillOpacity="0.45" />
          <path d="M0 100h136v36H0Z" fill="var(--art-green)" />
          <path d="M18 100V58h40v42Z" fill="var(--art-cream)" />
          <path d="M12 60 38 36l26 24Z" fill="var(--art-red)" />
          <path d="M32 100V78h12v22Z" fill="var(--art-wood)" />
        </svg>
      </span>
      <span className={cn(side, "end-0")}>
        <svg viewBox="0 0 136 136" className="size-full">
          <path d="M0 0h136v136H0Z" fill="var(--art-gold)" fillOpacity="0.55" />
          <path d="M0 98h136v38H0Z" fill="var(--art-wood)" />
          <path d="M72 62h36v26a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14Z" fill="var(--art-blue)" />
          <path d="M108 68h5a8 8 0 0 1 0 16h-5" fill="none" stroke="var(--art-blue)" strokeWidth="5" />
          <path d="M83 52c-4-6 4-8 0-15M97 52c-4-6 4-8 0-15" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="absolute inset-x-0 top-0 mx-auto size-[200px] overflow-hidden rounded-[24px] shadow-[0_0_0_5px_var(--page),0_10px_28px_rgb(0_0_0/0.22)] motion-safe:animate-[rail-fan_798ms_var(--bounce)_backwards]">
        <svg viewBox="0 0 166 166" className="size-full">
          <path d="M0 0h166v166H0Z" fill="var(--art-pink)" />
          <circle cx="112" cy="62" r="22" fill="var(--art-gold)" />
          <path d="M0 98c28-22 48-24 76-6s54 10 90-14v88H0Z" fill="var(--art-blue)" fillOpacity="0.55" />
          <path d="M0 122c40-20 70-10 98 2s46 8 68-4v46H0Z" fill="var(--art-blue)" />
          <path d="M0 146c50-12 100 6 166-8v28H0Z" fill="var(--art-dark)" fillOpacity="0.6" />
        </svg>
      </span>
    </div>
  )
}

/** How the listing will look, with their own cover, name and title. */
function Listing({ photo, letter, title, person, status, className }: { photo?: RailPhoto; letter: string; title: string; person: string; status?: string; className?: string }) {
  return (
    <div className={cn("relative flex h-[340px] w-[240px] shrink-0 transform-3d flex-col [&>*]:backface-hidden items-center rounded-[24px] bg-white p-2 text-center text-(--paper-ink) lg:h-[456px] lg:w-[321px]", className)}>
      <span className="block h-[168px] w-full overflow-hidden rounded-[17px] lg:h-[225px]">
        <Picture photo={photo} />
      </span>
      <span className="-mt-8 grid size-16 place-items-center rounded-full border-4 border-white bg-(--paper-ink) text-[20px] font-medium text-white lg:-mt-10 lg:size-20 lg:text-[24px]" aria-hidden>
        {letter}
      </span>
      <span className="mt-6 line-clamp-2 px-4 text-[20px] leading-6 font-semibold tracking-[-0.026em] text-balance [overflow-wrap:anywhere] lg:mt-[35px] lg:text-[26px] lg:leading-[30px]">{title || "Your service"}</span>
      <span className="mt-1 text-[16px] leading-6 text-(--paper-ink-2) lg:text-[18px]">{person}</span>
      {status && (
        <span className="absolute start-5 top-5 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[14px] leading-4 font-medium motion-safe:animate-[rail-fill_574ms_var(--bounce)_900ms_backwards]">
          <span className="size-2 rounded-full bg-(--art-gold)" />
          {status}
        </span>
      )}
    </div>
  )
}

/** A made up map. The ring grows with the area, and a pin stands for an address. */
function MapArt({ radius, pin = false, className }: { radius?: number; pin?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("relative block overflow-hidden bg-(--map-land)", className)}>
      <svg viewBox="0 0 520 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <path d="M0 150c60-20 90 20 150 10s70-40 120-20 90 30 140 10 70-10 110-20v50H0Z" fill="var(--map-water)" />
        <path d="M330 18h70l14 44-58 16-34-28ZM70 30l54-8 10 40-46 14ZM222 118l26-6 6 22-26 6Z" fill="var(--map-park)" />
        <g stroke="var(--map-road)" fill="none">
          <path d="M-10 60 530 20M-10 112l540-44M150-10l40 200M300-10l22 200M420-10l30 200M60-10 80 190" strokeWidth="7" />
          <path d="M-10 86 530 44M100-10l24 200M212-10l28 200M258-10l24 200M360-10l24 200M480-10l24 200M-10 30l300-24M190 150l340-40" strokeWidth="3" />
        </g>
      </svg>
      {pin ? (
        <span className="absolute inset-0 m-auto grid h-full max-h-12 place-items-center">
          <svg viewBox="0 0 24 24" className="h-[62%]">
            <path d="M12 1.5a8 8 0 0 1 8 8c0 5-5 9.6-7.2 12.3a1 1 0 0 1-1.6 0C9 19.1 4 14.5 4 9.500a8 8 0 0 1 8-8Z" fill="#222222" />
            <circle cx="12" cy="9.5" r="2.8" fill="#ffffff" />
          </svg>
        </span>
      ) : (
        <>
          <span className="absolute inset-0 m-auto aspect-square rounded-full bg-[color-mix(in_srgb,var(--paper-ink)_18%,transparent)] transition-[height] duration-[355ms] ease-(--spring)" style={{ height: radius === undefined ? "66%" : `${30 + radius * 90}%` }} />
          <span className="absolute inset-0 m-auto grid aspect-square h-[37%] max-h-7 place-items-center rounded-full bg-(--paper-ink)">
            <span className="size-[28%] rounded-full bg-white" />
          </span>
        </>
      )}
    </span>
  )
}

/** A signed page with a seal on it. */
function Signed() {
  return (
    <span className="grid size-full place-items-center bg-(--map-bare)">
      <svg viewBox="0 0 48 48" aria-hidden className="size-full">
        <path d="M14 8h14l7 7v23a2.5 2.5 0 0 1-2.5 2.500h-18.500A2.5 2.5 0 0 1 11.5 38V10.500A2.5 2.5 0 0 1 14 8Z" fill="#ffffff" />
        <path d="M28 8l7 7h-5a2 2 0 0 1-2-2Z" fill="var(--art-steel)" />
        <path d="M16 19h13M16 23.500h9" stroke="var(--art-steel)" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M15.5 33.500c2-5 4-5 3.5-1.500s2 1 3-1 2 2 4 .5" fill="none" stroke="var(--art-blue)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m31 35-2 8 4-2 4 2-2-8Z" fill="var(--art-clay)" />
        <circle cx="33" cy="32" r="6" fill="var(--art-red)" />
        <circle cx="33" cy="32" r="3.2" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.2" />
      </svg>
    </span>
  )
}

/* ---- The ten drawings ---- */

/** Light and shade for every drawing, once per screen. */
function Paints() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="rail-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="rail-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="0.45" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="rail-tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000000" stopOpacity="0.25" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="rail-ball" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.4" />
        </radialGradient>
        <radialGradient id="rail-floor">
          <stop offset="0" stopColor="#000000" stopOpacity="0.3" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

type Paint = "shine" | "shade" | "tube" | "ball"

/** A flat shape with light over it. `c` is one of the --art colours. */
function Solid({ d, c, p = "shine" }: { d: string; c: string; p?: Paint }) {
  return (
    <>
      <path d={d} fill={`var(--art-${c})`} />
      <path d={d} fill={`url(#rail-${p})`} />
    </>
  )
}

/** A circle or an ellipse as a path. */
const oval = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0Z`

function Art({ floor = [60, 100, 46], children }: { floor?: [number, number, number]; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="block size-full">
      <ellipse cx={floor[0]} cy={floor[1]} rx={floor[2]} ry={floor[2] * 0.2} fill="url(#rail-floor)" />
      {children}
    </svg>
  )
}

const CameraArt = (
  <Art floor={[62, 97, 50]}>
    {/* Two prints behind it. */}
    <g transform="rotate(-16 36 34)">
      <Solid c="cream" d="M18 10h34a2.5 2.5 0 0 1 2.5 2.500v44H15.500v-44A2.5 2.5 0 0 1 18 10Z" />
      <path d="M20 15h30v28H20Z" fill="var(--art-blue)" />
      <path d="M20 43V33l9-8 8 9 5-4 8 8v5Z" fill="var(--art-green)" />
    </g>
    <g transform="rotate(13 78 30)">
      <Solid c="cream" d="M62 5h34a2.5 2.5 0 0 1 2.5 2.500v44h-39v-44A2.5 2.5 0 0 1 62 5Z" />
      <path d="M64 10h30v28H64Z" fill="var(--art-pink)" />
      <circle cx="79" cy="24" r="7.5" fill="var(--art-gold)" />
    </g>
    <g transform="rotate(-7 60 68)">
      <Solid c="dark" d="M43 44l5-9a5 5 0 0 1 4.4-2.600h15.200A5 5 0 0 1 72 35l5 9Z" />
      <Solid c="steel" d="M80 38h11a2 2 0 0 1 2 2v5H78v-5a2 2 0 0 1 2-2Z" p="tube" />
      <Solid c="steel" d="M24 43h72a9 9 0 0 1 9 9v34a9 9 0 0 1-9 9H24a9 9 0 0 1-9-9V52a9 9 0 0 1 9-9Z" p="shade" />
      <Solid c="dark" d="M15 57h90v24H15Z" p="shade" />
      <Solid c="steel" d={oval(60, 70, 24)} />
      <Solid c="dark" d={oval(60, 70, 20.5)} p="ball" />
      <Solid c="blue" d={oval(60, 70, 13)} p="ball" />
      <path d={oval(60, 70, 6)} fill="#0d1b2a" fillOpacity="0.65" />
      <ellipse cx="54" cy="63" rx="4" ry="2.8" fill="#ffffff" fillOpacity="0.85" transform="rotate(-35 54 63)" />
      <Solid c="cream" d="M22 47h12v6H22Z" />
      <circle cx="95" cy="50.5" r="2.5" fill="var(--art-red)" />
    </g>
  </Art>
)

const CleaningArt = (
  <Art floor={[62, 102, 44]}>
    <Solid c="gold" d="M66 78l32-8a4 4 0 0 1 5 3l4 15a4 4 0 0 1-3 5l-32 8a4 4 0 0 1-5-3l-4-15a4 4 0 0 1 3-5Z" />
    <Solid c="green" d="M66 78l32-8a4 4 0 0 1 5 3l1.5 6-39.5 10-1.5-6a4 4 0 0 1 2.5-5Z" />
    <circle cx="78" cy="92" r="1.8" fill="#000000" fillOpacity="0.18" />
    <circle cx="88" cy="94" r="1.3" fill="#000000" fillOpacity="0.18" />
    <circle cx="97" cy="87" r="1.8" fill="#000000" fillOpacity="0.18" />
    <Solid c="blue" d="M40 42h18c0 9 14 11 14 27v29a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V69c0-16 14-18 14-27Z" p="tube" />
    <Solid c="cream" d="M26 72h46v20H26Z" p="tube" />
    <path d="M34 82c5-6 9 5 14 0s9 5 15 0" fill="none" stroke="var(--art-blue)" strokeWidth="3" strokeLinecap="round" />
    <Solid c="dark" d="M40 34h18v9H40Z" p="tube" />
    <Solid c="red" d="M37 18h30a6 6 0 0 1 6 6v3h-9l-4 9H40l-7-9a6 6 0 0 1 4-9Z" p="shade" />
    <Solid c="dark" d="M73 20h7v6h-7Z" />
    <path d="M63 29c0 6 1 10 6 14" fill="none" stroke="var(--art-dark)" strokeWidth="4" strokeLinecap="round" />
    <g stroke="var(--art-blue)" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
      <path d="M86 23h7M86 18l6-4M86 28l6 4" />
    </g>
  </Art>
)

const HairArt = (
  <Art floor={[60, 100, 42]}>
    <g transform="rotate(24 74 62)">
      <Solid c="dark" d="M66 16h13a4 4 0 0 1 4 4v84a4 4 0 0 1-4 4H66Z" p="tube" />
      <path d={Array.from({ length: 21 }, (_, n) => `M66 ${19 + n * 4.2}h-13`).join("")} stroke="var(--art-dark)" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    <Solid c="steel" d="M30 12c10 14 24 38 28 50l-7 4C42 52 32 30 30 12Z" />
    <Solid c="steel" d="M70 10C64 28 52 48 41 62l7 5C60 54 70 32 70 10Z" />
    <circle cx="50" cy="55" r="3.2" fill="var(--art-dark)" />
    <g fill="none" stroke="var(--art-red)" strokeWidth="6.5">
      <ellipse cx="66" cy="80" rx="10" ry="14" transform="rotate(-28 66 80)" />
      <ellipse cx="33" cy="80" rx="10" ry="14" transform="rotate(32 33 80)" />
    </g>
    <g fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round">
      <path d="M57 74c-1 6 2 13 7 17M40 72c-3-3-8 0-12 7" />
    </g>
  </Art>
)

const DogArt = (
  <Art floor={[58, 98, 50]}>
    <Solid c="red" d="M18 58h76l9 32a8 8 0 0 1-8 8H17a8 8 0 0 1-8-8Z" p="tube" />
    <Solid c="steel" d={oval(56, 58, 39, 13)} />
    <path d={oval(56, 59, 33, 10)} fill="#000000" fillOpacity="0.45" />
    {[
      [36, 56],
      [46, 52],
      [57, 50],
      [68, 52],
      [77, 56],
      [42, 60],
      [53, 58],
      [64, 59],
      [72, 61],
      [50, 64],
      [61, 65],
    ].map(([x, y]) => (
      <Solid key={`${x}-${y}`} c="wood" d={oval(x, y, 6.5, 5)} p="ball" />
    ))}
    <path d="M44 82c3-4 8-2 8 2 3-3 8 0 6 4M66 84h.1" stroke="#ffffff" strokeOpacity="0" />
    <g transform="rotate(-16 86 92)">
      <Solid c="cream" d="M70 87a6 6 0 1 1 6-8 6 6 0 0 1 3 5h16a6 6 0 1 1 9 5 6 6 0 1 1-9 6H79a6 6 0 1 1-9-8Z" />
    </g>
    <Solid c="green" d={oval(24, 30, 13)} p="ball" />
    <path d="M12 27c8 3 14 0 17-9M20 42c0-8 6-13 16-12" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" />
  </Art>
)

const CookingArt = (
  <Art floor={[52, 96, 48]}>
    <g transform="rotate(-24 80 56)">
      <Solid c="wood" d="M78 51h34a5 5 0 0 1 0 11H78Z" p="shade" />
      <Solid c="steel" d="M72 52h10v9H72Z" />
      <circle cx="110" cy="56.5" r="1.8" fill="#000000" fillOpacity="0.35" />
    </g>
    <Solid c="dark" d="M8 66h84c0 20-16 30-42 30S8 86 8 66Z" p="tube" />
    <Solid c="steel" d={oval(50, 66, 42, 20)} />
    <path d={oval(50, 67, 38, 17)} fill="var(--art-dark)" />
    <path d={oval(50, 67, 38, 17)} fill="url(#rail-ball)" />
    <path d="M28 62c4-9 14-6 20-8s16 0 16 8-2 6-1 11-12 6-20 5-19-6-15-16Z" fill="#ffffff" />
    <Solid c="gold" d={oval(45, 64, 8.5, 6.5)} p="ball" />
    <Solid c="red" d={oval(74, 62, 7, 5.5)} p="ball" />
    <Solid c="red" d={oval(72, 73, 6, 4.8)} p="ball" />
    <path d="M60 78c4-5 9-5 12-3-3 4-8 5-12 3Zm-30-1c-5-1-8-4-8-7 5 0 8 3 8 7Z" fill="var(--art-green)" />
    <g fill="none" stroke="var(--art-steel)" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8">
      <path d="M38 40c-5-6 5-9 0-16M52 36c-5-6 5-9 0-16M66 40c-5-6 5-9 0-16" />
    </g>
  </Art>
)

const FitnessArt = (
  <Art floor={[58, 101, 50]}>
    <Solid c="blue" d="M72 32h22a5 5 0 0 1 5 5v52a7 7 0 0 1-7 7H74a7 7 0 0 1-7-7V37a5 5 0 0 1 5-5Z" p="tube" />
    <Solid c="dark" d="M71 20h24v12H71Z" p="tube" />
    <Solid c="dark" d="M78 12h10v8H78Z" p="tube" />
    <path d="M67 52h32v18H67Z" fill="#ffffff" fillOpacity="0.55" />
    <g transform="rotate(-18 48 80)">
      <Solid c="steel" d="M22 76h54v9H22Z" p="shade" />
      <Solid c="dark" d="M12 62h12a3 3 0 0 1 3 3v31a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V65a3 3 0 0 1 3-3Z" p="shade" />
      <Solid c="red" d="M27 67h7a2 2 0 0 1 2 2v23a2 2 0 0 1-2 2h-7Z" p="shade" />
      <Solid c="red" d="M64 67h7v27h-7a2 2 0 0 1-2-2V69a2 2 0 0 1 2-2Z" p="shade" />
      <Solid c="dark" d="M74 62h12a3 3 0 0 1 3 3v31a3 3 0 0 1-3 3H74a3 3 0 0 1-3-3V65a3 3 0 0 1 3-3Z" p="shade" />
    </g>
  </Art>
)

const roll = (x: number, y: number, c: string) => (
  <g key={`${x}-${y}`}>
    <Solid c={c} d={`M${x} ${y - 15}h34a15 15 0 0 1 0 30H${x}Z`} p="shade" />
    <Solid c={c} d={oval(x, y, 12, 15)} />
    <path d={`M${x} ${y}c-3-3 3-6 5-1s-3 9-7 6-4-12 2-13 10 6 8 13`} fill="none" stroke="#000000" strokeOpacity="0.25" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

const MassageArt = (
  <Art floor={[60, 102, 50]}>
    <Solid c="gold" d="M80 34h16c0 5 8 6 8 14v40a5 5 0 0 1-5 5H77a5 5 0 0 1-5-5V48c0-8 8-9 8-14Z" p="tube" />
    <Solid c="dark" d="M80 22h16v12H80Z" p="tube" />
    <path d="M72 58h32v18H72Z" fill="#ffffff" fillOpacity="0.85" />
    {[roll(22, 88, "blue"), roll(54, 90, "cream"), roll(36, 62, "pink")]}
  </Art>
)

const GardenArt = (
  <Art floor={[56, 104, 44]}>
    <g>
      <path d="M50 66C44 48 26 46 14 50c4 14 20 22 36 16Zm2 0C44 44 46 24 58 12c12 14 12 38-2 54Zm4 0c4-20 20-26 36-24-2 18-18 30-36 24Z" fill="var(--art-green)" />
      <path d="M50 66C44 48 26 46 14 50c4 14 20 22 36 16Zm2 0C44 44 46 24 58 12c12 14 12 38-2 54Zm4 0c4-20 20-26 36-24-2 18-18 30-36 24Z" fill="url(#rail-shine)" />
      <path d="M20 52c12 2 24 7 32 16M57 20c-1 18-3 32-3 46M88 45C74 50 62 56 55 67" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
    </g>
    <Solid c="clay" d="M30 72h48l-6 28a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5Z" p="tube" />
    <Solid c="clay" d="M26 63h56a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H26a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z" p="tube" />
    <g transform="rotate(22 94 80)">
      <Solid c="wood" d="M90 38h8a3 3 0 0 1 3 3v22H87V41a3 3 0 0 1 3-3Z" p="tube" />
      <Solid c="dark" d="M91.5 63h5v10h-5Z" p="tube" />
      <Solid c="steel" d="M84 73h20v14c0 9-6 15-10 19-4-4-10-10-10-19Z" p="tube" />
    </g>
  </Art>
)

const MusicArt = (
  <Art floor={[52, 104, 40]}>
    <g transform="rotate(38 60 60)">
      <Solid c="dark" d="M56 4h8v58h-8Z" p="tube" />
      <Solid c="wood" d="M54-12h12a2 2 0 0 1 2 2l-2 16H54l-2-16a2 2 0 0 1 2-2Z" p="shade" />
      <path d="M51-7h-3M51-1h-3M69-7h3M69-1h3" stroke="var(--art-steel)" strokeWidth="3" strokeLinecap="round" />
      <Solid c="wood" d="M60 48c12 0 19 6 19 15 0 6-3 8-3 13 0 6 9 9 9 21 0 14-12 21-25 21s-25-7-25-21c0-12 9-15 9-21 0-5-3-7-3-13 0-9 7-15 19-15Z" />
      <path d="M60 51.500c10 0 15.5 5 15.5 12 0 5-3 7.5-3 13 0 7 9 9.5 9 20.5 0 11.5-10 17.5-21.5 17.500S38.5 108.5 38.5 97c0-11 9-13.5 9-20.5 0-5.5-3-8-3-13 0-7 5.5-12 15.5-12Z" fill="#ffffff" fillOpacity="0.28" />
      <circle cx="60" cy="78" r="8.5" fill="var(--art-dark)" />
      <Solid c="dark" d="M50 99h20v5H50Z" p="shade" />
      <path d="M57.5-6v107M60-6v107M62.5-6v107" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="0.7" />
    </g>
  </Art>
)

const RepairArt = (
  <Art floor={[60, 101, 52]}>
    <g transform="rotate(-14 38 40)">
      <Solid c="wood" d="M35 26h7v44h-7Z" p="tube" />
      <Solid c="steel" d="M22 14h26c5 0 8 3 9 7-5-1-7 1-9 5H22Z" p="shade" />
    </g>
    <g transform="rotate(20 84 40)">
      <Solid c="steel" d="M80 30v40h8V30c5-2 7-7 6-13l-6 4-4-1v-1l-4 2-6-4c-1 6 1 11 6 13Z" p="tube" />
    </g>
    <path d="M42 56V46a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v10" fill="none" stroke="var(--art-dark)" strokeWidth="5.5" />
    <Solid c="red" d="M18 54h84a6 6 0 0 1 6 6v14H12V60a6 6 0 0 1 6-6Z" p="shade" />
    <Solid c="red" d="M12 74h96v22a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6Z" p="shade" />
    <path d="M12 74h96" stroke="#000000" strokeOpacity="0.35" strokeWidth="2" />
    <Solid c="steel" d="M28 68h12v14H28Z" p="shade" />
    <Solid c="steel" d="M80 68h12v14H80Z" p="shade" />
  </Art>
)

const icon = (Icon: React.ComponentType<{ size?: number }>) => <Icon size={24} />

/** What people can sell here. Put your own list in `services`. */
const SERVICES: RailService[] = [
  {
    id: "photography",
    label: "Photography",
    role: "a photographer",
    field: "photo session",
    example: "Portraits",
    art: CameraArt,
    kinds: [
      { id: "portrait", label: "Portrait session", icon: icon(UserIcon), price: 90 },
      { id: "family", label: "Family session", icon: icon(UsersIcon), price: 140 },
      { id: "event", label: "Event coverage", icon: icon(CalendarIcon), price: 220 },
      { id: "product", label: "Product photos", icon: icon(BoxIcon), price: 160 },
    ],
  },
  {
    id: "cleaning",
    label: "Cleaning",
    role: "a cleaner",
    field: "cleaning",
    example: "Bright homes",
    art: CleaningArt,
    kinds: [
      { id: "regular", label: "Regular clean", icon: icon(HomeIcon), price: 60 },
      { id: "deep", label: "Deep clean", icon: icon(SparklesIcon), price: 120 },
      { id: "moving", label: "Moving out", icon: icon(TruckIcon), price: 180 },
      { id: "windows", label: "Windows", icon: icon(AppWindowIcon), price: 50 },
    ],
  },
  {
    id: "hair",
    label: "Hair",
    role: "a hairdresser",
    field: "appointment",
    example: "Cuts at home",
    art: HairArt,
    kinds: [
      { id: "cut", label: "Cut", icon: icon(UserIcon), price: 45 },
      { id: "colour", label: "Colour", icon: icon(SwatchBookIcon), price: 90 },
      { id: "styling", label: "Styling", icon: icon(SparklesIcon), price: 60 },
      { id: "group", label: "Wedding party", icon: icon(UsersIcon), price: 240 },
    ],
  },
  {
    id: "dogs",
    label: "Dog walking",
    role: "a dog walker",
    field: "walk",
    example: "Long walks",
    art: DogArt,
    kinds: [
      { id: "short", label: "Short walk", icon: icon(ClockIcon), price: 15 },
      { id: "long", label: "Long walk", icon: icon(SunIcon), price: 25 },
      { id: "together", label: "Walk with others", icon: icon(UsersIcon), price: 12 },
      { id: "night", label: "Overnight stay", icon: icon(MoonIcon), price: 50 },
    ],
  },
  {
    id: "cooking",
    label: "Private cooking",
    role: "a cook",
    field: "meal",
    example: "Sunday dinners",
    art: CookingArt,
    kinds: [
      { id: "dinner", label: "Dinner at home", icon: icon(HomeIcon), price: 80 },
      { id: "week", label: "Meals for the week", icon: icon(CalendarIcon), price: 150 },
      { id: "party", label: "Party menu", icon: icon(UsersIcon), price: 300 },
      { id: "class", label: "Cooking class", icon: icon(BookOpenIcon), price: 70 },
    ],
  },
  {
    id: "fitness",
    label: "Personal training",
    role: "a trainer",
    field: "training",
    example: "Stronger in spring",
    art: FitnessArt,
    kinds: [
      { id: "one", label: "One to one", icon: icon(UserIcon), price: 55 },
      { id: "group", label: "Small group", icon: icon(UsersIcon), price: 25 },
      { id: "online", label: "Online session", icon: icon(MonitorIcon), price: 35 },
      { id: "plan", label: "Training plan", icon: icon(ListChecksIcon), price: 80 },
    ],
  },
  {
    id: "massage",
    label: "Massage",
    role: "a massage therapist",
    field: "massage",
    example: "Calm hour",
    art: MassageArt,
    kinds: [
      { id: "calm", label: "Relaxing massage", icon: icon(MoonIcon), price: 70 },
      { id: "sports", label: "Sports massage", icon: icon(StarIcon), price: 85 },
      { id: "short", label: "Short massage", icon: icon(ClockIcon), price: 35 },
      { id: "two", label: "For two people", icon: icon(UsersIcon), price: 140 },
    ],
  },
  {
    id: "garden",
    label: "Gardening",
    role: "a gardener",
    field: "garden work",
    example: "Small gardens",
    art: GardenArt,
    kinds: [
      { id: "care", label: "Regular care", icon: icon(CalendarIcon), price: 45 },
      { id: "plant", label: "Planting", icon: icon(SunIcon), price: 90 },
      { id: "design", label: "Garden design", icon: icon(PencilIcon), price: 200 },
      { id: "balcony", label: "Balcony", icon: icon(GridIcon), price: 60 },
    ],
  },
  {
    id: "music",
    label: "Music lessons",
    role: "a music teacher",
    field: "lesson",
    example: "First chords",
    art: MusicArt,
    kinds: [
      { id: "first", label: "First lesson", icon: icon(StarIcon), price: 25 },
      { id: "one", label: "One to one", icon: icon(UserIcon), price: 40 },
      { id: "online", label: "Online lesson", icon: icon(HeadphonesIcon), price: 30 },
      { id: "group", label: "Group lesson", icon: icon(UsersIcon), price: 20 },
    ],
  },
  {
    id: "repairs",
    label: "Home repairs",
    role: "a handyperson",
    field: "job",
    example: "Fixed by Friday",
    art: RepairArt,
    kinds: [
      { id: "small", label: "Small repairs", icon: icon(SettingsIcon), price: 40 },
      { id: "furniture", label: "Furniture assembly", icon: icon(BoxIcon), price: 55 },
      { id: "walls", label: "Painting", icon: icon(ShapesIcon), price: 180 },
      { id: "smart", label: "Smart home setup", icon: icon(SmartphoneIcon), price: 75 },
    ],
  },
]

export {
  RailOnboardingScreen,
  type RailAddress,
  type RailAnswers,
  type RailKind,
  type RailOffering,
  type RailOnboardingActions,
  type RailOnboardingStep,
  type RailPhoto,
  type RailQualification,
  type RailService,
}
