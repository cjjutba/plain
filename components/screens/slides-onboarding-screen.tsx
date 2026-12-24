"use client"

import * as React from "react"

import "@fontsource-variable/hanken-grotesk"
import "@fontsource-variable/inter"
import "@fontsource-variable/source-serif-4"

import { cn } from "@/lib/utils"
import { useHandOver, useLatest, useOnce, useVisit } from "@/lib/block-hooks"
import { attempt, money, type SaveAnswer } from "@/lib/block-utils"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { CheckIcon } from "@/components/icons/check"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { ExpandIcon } from "@/components/icons/expand"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { RedoIcon } from "@/components/icons/redo"
import { SparklesIcon } from "@/components/icons/sparkles"
import { UndoIcon } from "@/components/icons/undo"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@/components/ui/number-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

/*
 * Setting up a tool that makes slides. The questions are on the left, with a
 * two line title and a column of ticks for the progress. On the right a row of
 * slides stands in space and moves towards you. It turns into the editor, then
 * into a deck with their own title on it, and back into the row while it is made.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here: --stage is
 * the panel, --rest a button that waits for an answer, and the last lines are
 * the slides, which keep their colours in the dark. The data-density on that
 * element makes the tokens built from these follow.
 */
const look = [
  "[font-family:'Inter_Variable',-apple-system,system-ui,sans-serif] [--title-font:'Hanken_Grotesk_Variable',-apple-system,system-ui,sans-serif] [--serif:'Source_Serif_4_Variable',Georgia,serif]",
  "[--page:#ffffff] [--stage:#f9f9f9] [--surface:#ffffff] [--field:#ffffff] [--fill:#eeeeee] [--hover:#e6e6e6] [--rest:#757575]",
  "[--ink:#0b0b0b] [--ink-2:#636363] [--ink-3:#6e6e6e] [--line:#dedede] [--line-field:#919191] [--edge:#8a8a8a] [--mark:#808080] [--danger:#c4262c] [--danger-ink:#b42025]",
  "[--window:#ffffff] [--tool:#ffffff] [--shade:rgb(0_0_0/0.1)]",
  "dark:[--page:#080808] dark:[--stage:#141414] dark:[--surface:#1c1c1c] dark:[--field:#101010] dark:[--fill:#262626] dark:[--hover:#303030] dark:[--rest:#8a8a8a]",
  "dark:[--ink:#f0f0f0] dark:[--ink-2:#a6a6a6] dark:[--ink-3:#969696] dark:[--line:#2e2e2e] dark:[--line-field:#707070] dark:[--edge:#7a7a7a] dark:[--mark:#7d7d7d] dark:[--danger:#ff6166] dark:[--danger-ink:#ff8589]",
  "dark:[--window:#1c1c1c] dark:[--tool:#2a2a2a] dark:[--shade:rgb(0_0_0/0.5)]",
  "[--brand:var(--ink)] [--brand-ink:var(--page)] [--focus:var(--ink)] [--switch-off:var(--edge)] [--card-radius:8px] [--elev-card:none] [--motion-press:0.98]",
  "[--chalk:#ffffff] [--night:#141c3a] [--cobalt:#2d4be0] [--cream:#f6efe2] [--plum:#4b1c4a] [--sky:#aed6f4] [--teal:#0d5f63] [--butter:#ffd460] [--rose:#f59ab5]",
]

/*
 * Where the row stands. A slide is 342 by 192.5 and the next one is 40 to the
 * side and 186 behind it. The row turns as one, without perspective, so the
 * slides stay the same size all the way back.
 */
const STEP_X = 40.4
const STEP_Z = 186.3
/** How far along the row starts, in slides. The still row stays here. */
const FROM = 0.146
/** How long one slide takes to reach the place of the one before it, in seconds. */
const PER_SLIDE = 4
/** How many slides stand in front of the middle and behind it. */
const AHEAD = 5
const along = (n: number) => `translate3d(${(-STEP_X * n).toFixed(1)}px,0,${(STEP_Z * n).toFixed(1)}px)`

/** How long a step takes to leave, in milliseconds. */
const LEAVE = 130
/** The least time each line of the wait is shown, in milliseconds. */
const LINE_FOR = 900

/* ---- What it asks. Pass your own through the props. ---- */

export type SlidesOnboardingStep = "workspace" | "team" | "create" | "plan" | "start" | "setup" | "ready"

export type SlidesOption = { value: string; label: string }

/** What they can make. `title` and `layout` are the slide the editor turns to when it is picked. */
export type SlidesKind = SlidesOption & { title?: string; layout?: "timeline" | "chart" | "statement" | "grid" }

/** Prices are in the smallest unit of the currency, for one seat a month. `yearly` is that price when they pay for a year. */
export type SlidesPlan = {
  value: string
  name: string
  text: string
  monthly: number
  yearly?: number
  /** Shows how many seats, and "/ seat / month". */
  seats?: boolean
  /** The one that stands out, with this word on it. */
  badge?: string
  action?: string
  /** A line over the features. */
  lead?: string
  features: string[]
}

/** A way to begin the first deck. `field` is what it asks for next. */
export type SlidesStart = SlidesOption & { field?: "line" | "text" | "url"; ask?: string; placeholder?: string }

export type SlidesEnterprise = { title: string; lead: string; features: string[]; action: string; href: string }

/** Everything they answered. What they skipped is empty. */
export type SlidesOnboardingAnswers = {
  workspace: string
  role: string
  size: string
  /** Where they heard of you. "other" with the words in `sourceOther`. */
  source: string
  sourceOther: string
  /** What they will make. "other" with the words in `kindOther`. */
  kinds: string[]
  kindOther: string
  plan: string
  seats: number
  yearly: boolean
  /** How the first deck begins, and what they typed for it. */
  start: string
  startText: string
}

const list = (labels: string[]): SlidesOption[] => labels.map((label) => ({ value: label.toLowerCase().replace(/[^a-z0-9+]+/g, "-"), label }))

const ROLES = list(["Founder", "Sales", "Marketing", "Product", "Design", "Engineering", "Data and research", "Consulting", "Operations", "Finance", "People", "Customer support", "Teaching", "Something else"])
const SIZES = list(["Just me", "2 to 10", "11 to 50", "51 to 200", "201 to 1000", "Over 1000"])
const SOURCES = list(["Search", "Social media", "A chatbot", "A newsletter", "Video", "Podcast", "Friend or colleague"])
const KINDS: SlidesKind[] = [
  { value: "sales", label: "Sales pitch", title: "Why now is the time", layout: "statement" },
  { value: "proposal", label: "Proposal", title: "What you get", layout: "grid" },
  { value: "update", label: "Project update", title: "The week before launch", layout: "timeline" },
  { value: "results", label: "Results", title: "How the year went", layout: "chart" },
  { value: "roadmap", label: "Roadmap", title: "What comes when", layout: "timeline" },
  { value: "investors", label: "News for investors", title: "The quarter so far", layout: "chart" },
  { value: "demo", label: "Product demo", title: "Six things it does", layout: "grid" },
  { value: "workshop", label: "Workshop", title: "What we do today", layout: "timeline" },
  { value: "class", label: "Class or course", title: "The one thing to learn", layout: "statement" },
  { value: "case", label: "Case study", title: "Before and after", layout: "chart" },
  { value: "brand", label: "Brand book", title: "How we look", layout: "grid" },
  { value: "keynote", label: "Keynote", title: "One idea to take home", layout: "statement" },
]
const PLANS: SlidesPlan[] = [
  {
    value: "free",
    name: "Free",
    text: "For a first look around",
    monthly: 0,
    action: "Start free",
    lead: "Upgrade when you need more",
    features: ["Up to 5 decks", "Every editing tool", "Basic themes", "Publish to a link", "Export to PDF", "2 guest editors"],
  },
  {
    value: "solo",
    name: "Solo",
    text: "For people who present now and then",
    monthly: 1200,
    yearly: 960,
    seats: true,
    features: ["400 drafts per seat / month", "Decks without a limit", "Longer videos", "No Plain mark on slides", "Your own themes", "Export to PDF and images", "Shared workspace", "Up to 10 guest editors"],
  },
  {
    value: "team",
    name: "Team",
    text: "For teams who present every week",
    monthly: 2400,
    yearly: 1920,
    seats: true,
    badge: "Popular",
    features: ["1000 drafts per seat / month", "An assistant that edits slides", "Better picture models", "Save and reuse templates", "Export to PowerPoint", "Guest editors without a limit"],
  },
  {
    value: "studio",
    name: "Studio",
    text: "For agencies with decks every day",
    monthly: 4800,
    yearly: 3840,
    seats: true,
    features: ["2500 drafts per seat / month", "Your own fonts", "Brand rules for each client", "Help within a day"],
  },
]
const ENTERPRISE: SlidesEnterprise = {
  title: "Need this for the whole company?",
  lead: "Company has everything in Studio, and:",
  features: ["One pool of drafts for everyone", "Training for your team", "Templates made for you", "Finer admin controls", "SAML and SSO", "An agreed response time"],
  action: "Contact us",
  href: "#",
}
const STARTS: SlidesStart[] = [
  { value: "idea", label: "An idea", field: "line", ask: "What is it about?", placeholder: "A plan for the spring launch" },
  { value: "notes", label: "My notes", field: "text", ask: "Paste your notes", placeholder: "Notes, an outline or a whole page" },
  { value: "page", label: "A web page", field: "url", ask: "Which page?", placeholder: "example.com/about" },
  { value: "blank", label: "A blank deck" },
]
const SETUP_LINES = ["Making the workspace", "Picking templates that fit", "Laying out the first slides"]

const TICKS: SlidesOnboardingStep[] = ["workspace", "team", "create", "plan", "start"]
const PATH: SlidesOnboardingStep[] = [...TICKS, "setup", "ready"]

const EMPTY: SlidesOnboardingAnswers = {
  workspace: "",
  role: "",
  size: "",
  source: "",
  sourceOther: "",
  kinds: [],
  kindOther: "",
  plan: "",
  seats: 1,
  yearly: false,
  start: "",
  startText: "",
}

const MOTION = `
@keyframes slides-in{from{opacity:0;translate:0 var(--from)}to{opacity:1;translate:0 0}}
@keyframes slides-out{to{opacity:0;translate:0 var(--to)}}
@keyframes slides-fade{from{opacity:0}to{opacity:1}}
@keyframes slides-gone{to{opacity:0}}
@keyframes slides-run{from{transform:${along(FROM)}}to{transform:${along(FROM + 8)}}}
@keyframes slides-deal{from{opacity:0;transform:var(--away)}35%{opacity:1}to{opacity:1;transform:var(--at)}}
@keyframes slides-sway{from{transform:rotateX(-13deg) rotateY(-25deg)}to{transform:rotateX(-17deg) rotateY(-32deg)}}
@keyframes slides-dot{0%,100%{opacity:.12}40%,60%{opacity:1}}
@keyframes slides-turn-in{from{translate:var(--from) 0}to{translate:0 0}}
@keyframes slides-turn-out{from{translate:0 0}to{translate:var(--to) 0}}
@media (prefers-reduced-motion:reduce){@keyframes slides-in{from{opacity:0}to{opacity:1}}@keyframes slides-out{to{opacity:0}}@keyframes slides-turn-in{from{opacity:0}to{opacity:1}}@keyframes slides-turn-out{to{opacity:0}}}
`

/* ---- The slides in the row. Each one is 342 by 192.5, drawn in code. ---- */

type FaceProps = { name: string; topic: string }

/** The small line at the top of a slide. */
function Head({ name, end, className }: { name: string; end?: string; className?: string }) {
  return (
    <span className={cn("absolute inset-x-3 top-2.5 flex justify-between gap-4 text-[5.5px] leading-[8px] opacity-75", className)}>
      <span className="truncate">{name}</span>
      {end && <span>{end}</span>}
    </span>
  )
}

/** Grey bars where a slide has text too small to read. */
function Bars({ widths, className }: { widths: number[]; className?: string }) {
  return (
    <span className={cn("absolute flex flex-col gap-[4.5px]", className)}>
      {widths.map((width, n) => (
        <span key={n} className="h-[2.5px] rounded-full bg-current opacity-55" style={{ width }} />
      ))}
    </span>
  )
}

/** Three round shapes on a grid, and the name of the workspace. */
function CoverFace({ name, topic }: FaceProps) {
  return (
    <div className="size-full bg-(--cobalt) text-(--chalk)">
      <svg viewBox="0 0 342 192.5" className="absolute inset-0 size-full">
        <path d="M246 0h96v96a96 96 0 0 1-96-96Z" fill="var(--butter)" />
        <circle cx={294} cy={144} r={48.5} fill="var(--rose)" />
        <path d="M246 96v96.500a48 48 0 0 1 0-96.500Z" fill="var(--night)" />
        <path d="M294 96a48 48 0 0 1 48 48h-48Z" fill="var(--chalk)" />
      </svg>
      <span className="absolute start-4 top-3.5 max-w-24 truncate text-[7px] leading-[9px]">{name}</span>
      <span className="absolute start-4 bottom-4 line-clamp-3 max-w-[180px] font-(family-name:--title-font) text-[27px] leading-[28px] font-semibold tracking-[-0.03em] wrap-anywhere">{topic || name}</span>
    </div>
  )
}

/** What comes, with a big number for each part. */
function AgendaFace({ name }: FaceProps) {
  return (
    <div className="size-full bg-(--cream) text-(--night)">
      <Head name={name} end="10 minutes" />
      <span className="absolute start-3 top-8 w-20 font-(family-name:--title-font) text-[17px] leading-[17px] font-semibold tracking-[-0.03em]">What we talk about</span>
      <div className="absolute start-[116px] end-3 top-7 bottom-3 grid grid-rows-4">
        {["The problem", "What we made", "What it costs", "What we need"].map((part, n) => (
          <span key={part} className="flex items-center gap-4 border-t border-(--night)">
            <span className="w-7 font-(family-name:--serif) text-[27px] leading-none text-(--cobalt)">{n + 1}</span>
            <span className="text-[10px] leading-3 font-medium">{part}</span>
            <span className="ms-auto text-[6px] leading-none opacity-75">{[2, 4, 2, 2][n]} min</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** One sentence, as big as it gets. */
function QuoteFace({ name }: FaceProps) {
  return (
    <div className="size-full bg-(--plum) text-(--chalk)">
      <svg viewBox="0 0 60 44" className="absolute start-5 top-5 h-9 w-12" fill="var(--rose)">
        <path d="M0 44V25C0 10 8 2 24 0v9c-7 1-10 5-10 11h11v24ZM33 44V25C33 10 41 2 57 0v9c-7 1-10 5-10 11h11v24Z" />
      </svg>
      <span className="absolute start-5 top-[70px] w-[290px] font-(family-name:--serif) text-[29px] leading-[30px] tracking-[-0.025em]">
        If they remember one slide, let it be <i className="text-(--butter)">this one</i>
      </span>
      <span className="absolute start-5 bottom-4 max-w-40 truncate text-[7px] leading-[9px] opacity-80">{name}</span>
    </div>
  )
}

/** Five steps up. */
function StepsFace({ name }: FaceProps) {
  return (
    <div className="size-full bg-(--sky) text-(--night)">
      <Head name={name} />
      <span className="absolute start-3 top-7 font-(family-name:--title-font) text-[18px] leading-[18px] font-semibold tracking-[-0.03em]">
        One step
        <br />
        at a time
      </span>
      {["Ask", "Sketch", "Build", "Test", "Ship"].map((part, n) => (
        <span
          key={part}
          className={cn("absolute bottom-0 w-[60px] rounded-t-[5px] ps-2 pt-1.5 text-[8px] leading-[10px] font-medium", n === 4 ? "bg-(--rose)" : "bg-(--cobalt) text-(--chalk)")}
          style={{ insetInlineStart: 12 + n * 64.5, height: 34 + n * 29, opacity: n === 4 ? 1 : 0.55 + n * 0.15 }}
        >
          {part}
        </span>
      ))}
    </div>
  )
}

/** A phone with an app on it, and what to look at. */
function PhoneFace({ name }: FaceProps) {
  return (
    <div className="size-full bg-(--teal) text-(--chalk)">
      <Head name={name} />
      <span className="absolute start-3 bottom-4 w-28 font-(family-name:--title-font) text-[19px] leading-[19px] font-semibold tracking-[-0.03em]">It fits in one hand</span>
      <svg viewBox="0 0 342 192.5" className="absolute inset-0 size-full">
        <rect x={150} y={22} width={98} height={190} rx={15} fill="var(--night)" />
        <rect x={155} y={27} width={88} height={180} rx={11} fill="var(--cream)" />
        <path d="M155 38a11 11 0 0 1 11-11h66a11 11 0 0 1 11 11v45h-88Z" fill="var(--butter)" />
        <circle cx={199} cy={60} r={14} fill="var(--teal)" />
        <path d="m193 60 4.500 4.500 8-9" fill="none" stroke="var(--chalk)" strokeWidth={2.500} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M164 96h48M164 106h64" stroke="var(--night)" strokeWidth={4} strokeLinecap="round" />
        <rect x={162} y={118} width={74} height={24} rx={6} fill="var(--rose)" />
        <rect x={162} y={148} width={74} height={24} rx={6} fill="var(--sky)" />
        <path d="M214 60h52M236 130h30" stroke="currentColor" strokeWidth={1} />
        <circle cx={266} cy={60} r={2.500} fill="currentColor" />
        <circle cx={266} cy={130} r={2.500} fill="currentColor" />
      </svg>
      <span className="absolute start-[274px] top-[55px] w-16 text-[8px] leading-[10px] font-medium">Done in a tap</span>
      <span className="absolute start-[274px] top-[125px] w-16 text-[8px] leading-[10px] font-medium">Next up</span>
    </div>
  )
}

/** A ring in three parts, and what they are. */
function RingFace({ name }: FaceProps) {
  const parts = [
    { label: "Making it", tone: "var(--night)", from: 0, to: 52 },
    { label: "Talking about it", tone: "var(--cobalt)", from: 54, to: 80 },
    { label: "Looking for the file", tone: "var(--rose)", from: 82, to: 98 },
  ]
  return (
    <div className="size-full bg-(--butter) text-(--night)">
      <Head name={name} />
      <svg viewBox="0 0 140 140" className="absolute start-4 top-8 size-[140px] -rotate-90" fill="none" strokeWidth={27}>
        {parts.map((part) => (
          <circle key={part.label} cx={70} cy={70} r={55} pathLength={100} stroke={part.tone} strokeDasharray={`${part.to - part.from} 100`} strokeDashoffset={-part.from} />
        ))}
      </svg>
      <span className="absolute start-[186px] top-8 font-(family-name:--title-font) text-[19px] leading-[19px] font-semibold tracking-[-0.03em]">
        Where the
        <br />
        week goes
      </span>
      <span className="absolute start-[186px] bottom-5 grid gap-2">
        {parts.map((part) => (
          <span key={part.label} className="flex items-center gap-1.5 text-[8.5px] leading-[10px] font-medium">
            <span className="size-2.5 rounded-full" style={{ background: part.tone }} />
            {part.label}
          </span>
        ))}
      </span>
    </div>
  )
}

/** The same six blocks twice: in a heap, and in order. */
function CompareFace({ name }: FaceProps) {
  const heap = [
    [34, 92, -18],
    [66, 74, 24],
    [96, 96, 8],
    [50, 122, 34],
    [84, 128, -28],
    [116, 124, 14],
  ]
  const tones = ["var(--plum)", "var(--cobalt)", "var(--butter)", "var(--chalk)", "var(--teal)", "var(--plum)"]
  return (
    <div className="size-full bg-(--rose) text-(--night)">
      <Head name={name} />
      <span className="absolute inset-y-0 end-0 w-1/2 bg-(--chalk) opacity-35" />
      <span className="absolute start-4 top-7 font-(family-name:--title-font) text-[17px] leading-none font-semibold tracking-[-0.03em]">Before</span>
      <span className="absolute start-[187px] top-7 font-(family-name:--title-font) text-[17px] leading-none font-semibold tracking-[-0.03em]">After</span>
      <svg viewBox="0 0 342 192.5" className="absolute inset-0 size-full">
        {tones.map((tone, n) => (
          <React.Fragment key={n}>
            <rect x={heap[n][0] - 16} y={heap[n][1] - 16} width={32} height={32} rx={5} fill={tone} transform={`rotate(${heap[n][2]} ${heap[n][0]} ${heap[n][1]})`} />
            <rect x={187 + (n % 3) * 44} y={66 + Math.floor(n / 3) * 44} width={38} height={38} rx={5} fill={tone} />
          </React.Fragment>
        ))}
      </svg>
      <Bars widths={[74, 52]} className="start-4 bottom-4" />
      <Bars widths={[88, 60]} className="start-[187px] bottom-4" />
    </div>
  )
}

/** The last one: where to go from here. */
function NextFace({ name }: FaceProps) {
  return (
    <div className="size-full bg-(--night) text-(--chalk)">
      <Head name={name} />
      <svg viewBox="0 0 342 192.5" className="absolute inset-0 size-full" fill="none">
        <circle cx={262} cy={96} r={62} fill="var(--butter)" />
        <path d="M224 96h72M270 68l28 28-28 28" stroke="var(--night)" strokeWidth={13} />
      </svg>
      <span className="absolute start-4 top-[54px] font-(family-name:--title-font) text-[52px] leading-none font-semibold tracking-[-0.05em]">Next</span>
      <span className="absolute start-4 bottom-5 grid gap-[5px] text-[8px] leading-[10px]">
        <span>Pick a date</span>
        <span>Send the first draft</span>
      </span>
    </div>
  )
}

const FACES = [NextFace, CoverFace, AgendaFace, QuoteFace, StepsFace, PhoneFace, RingFace, CompareFace]

const sheet = "absolute -start-[171px] -top-[96.25px] h-[192.5px] w-[342px] overflow-hidden rounded-[6px]"

/* ---- The panel ---- */

type Pose = "stand" | "rush"

/** How the row is turned on each step that shows it. */
const POSES: Record<Pose, { turn: string; rate: number }> = {
  stand: { turn: "rotateX(-29.8deg) rotateY(-35.1deg)", rate: 1 },
  rush: { turn: "rotateX(-34deg) rotateY(-46deg) scale3d(0.94,0.94,0.94)", rate: 7 },
}

/** The slides that come towards you, one after another, for as long as `runs`. */
const Row = React.memo(function Row({ name, topic, pose, runs }: FaceProps & { pose: Pose; runs: boolean }) {
  const track = React.useRef<HTMLDivElement>(null)
  const { turn, rate } = POSES[pose]

  /* The speed changes over 700ms, so the row never jumps. */
  React.useEffect(() => {
    const run = track.current?.getAnimations()[0]
    if (!run) return
    const from = run.playbackRate
    const began = performance.now()
    let frame = 0
    const ramp = (now: number) => {
      const part = Math.min(1, Math.max(0, now - began) / 700)
      run.updatePlaybackRate(from + (rate - from) * part)
      if (part < 1) frame = requestAnimationFrame(ramp)
    }
    if (from !== rate) frame = requestAnimationFrame(ramp)
    return () => cancelAnimationFrame(frame)
  }, [rate])

  return (
    <div className="transform-3d transition-transform duration-1100 ease-(--motion-in-out) motion-reduce:transition-none" style={{ transform: turn }}>
      <div
        ref={track}
        className="animate-[slides-run_linear_infinite] transform-3d motion-reduce:animate-none"
        style={{ transform: along(FROM), animationDuration: `${FACES.length * PER_SLIDE}s`, animationPlayState: runs ? "running" : "paused" }}
      >
        {Array.from({ length: FACES.length + AHEAD * 2 }, (_, n) => {
          const place = n - AHEAD
          const Face = FACES[(place + FACES.length) % FACES.length]
          return (
            <div key={place} className={sheet} style={{ transform: along(-place) }}>
              <Face name={name} topic={topic} />
            </div>
          )
        })}
      </div>
    </div>
  )
})

/** The deck. The back slides land first and the cover last. Until it is made, the slides behind the cover are `blank`. */
function Deck({ name, topic, blank, runs }: FaceProps & { blank: boolean; runs: boolean }) {
  const faces = [CoverFace, AgendaFace, QuoteFace, StepsFace, RingFace, CompareFace]
  return (
    <div
      className="[transform:rotateX(-15deg)_rotateY(-28deg)] animate-[slides-sway_9s_ease-in-out_infinite_alternate] transform-3d motion-reduce:animate-none"
      style={{ animationPlayState: runs ? "running" : "paused" }}
    >
      {faces.map((Face, n) => (
        <div
          key={n}
          className={cn(sheet, "animate-[slides-deal_900ms_var(--motion-out)_both] motion-reduce:animate-none")}
          style={
            {
              "--at": `translate3d(${n * 8 - 20}px,${n * -2}px,${150 - n * 62}px) scale(1.42)`,
              "--away": `translate3d(${n * 8 + 90}px,${-190 - n * 2}px,${420 - n * 62}px) scale(1.42)`,
              transform: "var(--at)",
              animationDelay: `${(faces.length - 1 - n) * 110}ms`,
            } as React.CSSProperties
          }
        >
          {blank && n > 0 ? (
            <div className="size-full rounded-[inherit] border border-line bg-(--tool)">
              <span className="absolute end-3 bottom-2.5 text-[7px] leading-none text-ink-2 tabular-nums">{n + 1}</span>
            </div>
          ) : (
            <Face name={name} topic={topic} />
          )}
        </div>
      ))}
    </div>
  )
}

/** What the editor shows. A new `value` turns to the next slide. */
type Shown = { value: string; title: string; layout: NonNullable<SlidesKind["layout"]> }

/** A slide in the editor, 580 by 326. The small one in the strip is the same one, scaled down. */
function BigSlide({ name, title, layout }: FaceProps & Omit<Shown, "value">) {
  const tone = { timeline: "bg-(--sky) text-(--night)", chart: "bg-(--cream) text-(--night)", statement: "bg-(--cobalt) text-(--chalk)", grid: "bg-(--butter) text-(--night)" }[layout]
  const text = "text-[10.5px] leading-[14px]"
  return (
    <div className={cn("relative h-[326px] w-[580px] font-normal", tone)}>
      <span className="absolute start-7 top-5 max-w-[200px] truncate text-[9px] leading-3">{name}</span>
      <span className={cn("absolute start-7 top-[42px] font-(family-name:--title-font) font-semibold tracking-[-0.03em]", layout === "statement" ? "max-w-[250px] text-[42px] leading-[42px]" : layout === "grid" ? "max-w-[150px] text-[28px] leading-[29px]" : "max-w-[500px] text-[28px] leading-[29px]")}>{title}</span>
      {layout === "timeline" && (
        <>
          <span className="absolute inset-x-7 top-[96px] flex justify-between border-b border-(--night)/25 pb-1.5 text-[9px] leading-3 font-medium">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
              <span key={day} className="w-[104px]">
                {day}
              </span>
            ))}
          </span>
          {(
            [
              ["Write", 28, 168, "var(--cobalt)", true],
              ["Draw", 133, 188, "var(--rose)", false],
              ["Try it on people", 238, 210, "var(--butter)", false],
              ["Show it", 448, 104, "var(--plum)", true],
            ] as const
          ).map(([label, start, width, fill, light], n) => (
            <span key={label} className={cn("absolute flex h-9 items-center rounded-full px-4 text-[11px] font-medium", light && "text-(--chalk)")} style={{ insetInlineStart: start, width, top: 124 + n * 45, background: fill }}>
              {label}
            </span>
          ))}
        </>
      )}
      {layout === "chart" && (
        <>
          <svg viewBox="0 0 524 190" className="absolute start-7 top-[88px] h-[190px] w-[524px]">
            {[54, 72, 64, 96, 118, 108, 146, 172].map((height, n) => (
              <rect key={n} x={n * 67} y={190 - height} width={55} height={height} rx={6} fill={n === 7 ? "var(--rose)" : "var(--cobalt)"} opacity={n === 7 ? 1 : 0.35 + n * 0.09} />
            ))}
          </svg>
          <span className="absolute inset-x-7 top-[278px] h-px bg-(--night)" />
          <span className={cn("absolute start-7 bottom-4", text)}>The last bar is the one to talk about.</span>
        </>
      )}
      {layout === "statement" && (
        <>
          <span className={cn("absolute start-7 bottom-7 w-[210px] text-[12px] leading-[17px]")}>Say it in one sentence that people can repeat. All that comes after is proof.</span>
          <svg viewBox="0 0 270 326" className="absolute inset-y-0 end-0 h-full w-[270px]">
            <path d="M0 326V163a163 163 0 0 1 163 163Z" fill="var(--butter)" />
            <circle cx={188} cy={82} r={82} fill="var(--rose)" />
            <path d="M188 0a82 82 0 0 1 82 82h-82Z" fill="var(--chalk)" />
            <path d="M163 163h107v163a107 163 0 0 1-107-163Z" fill="var(--night)" />
          </svg>
        </>
      )}
      {layout === "grid" && (
        <>
          <span className={cn("absolute start-7 bottom-7 w-[140px]", text)}>Six things, with one picture each. Point at them in the order they matter.</span>
          <svg viewBox="0 0 364 270" className="absolute start-[188px] top-7 h-[270px] w-[364px]">
            {["var(--cobalt)", "var(--rose)", "var(--teal)", "var(--plum)", "var(--sky)", "var(--night)"].map((fill, n) => (
              <rect key={fill} x={(n % 3) * 124} y={Math.floor(n / 3) * 138} width={116} height={132} rx={8} fill={fill} />
            ))}
            <path d="M26 92a32 32 0 0 1 64 0Z" fill="var(--butter)" />
            <path d="M182 34 214 98h-64Z" fill="var(--chalk)" />
            <circle cx={306} cy={66} r={31} fill="none" stroke="var(--butter)" strokeWidth={12} />
            <path d="M28 176h60v14H28ZM28 197h42v14H28ZM28 218h60v14H28Z" fill="var(--rose)" />
            <path d="M152 204h60M182 174v60" stroke="var(--night)" strokeWidth={12} />
            <path d="M276 204a30 30 0 0 1 60 0 30 30 0 0 1-60 0Zm30-30v60" fill="var(--sky)" stroke="var(--night)" strokeWidth={6} />
          </svg>
        </>
      )}
    </div>
  )
}

/** The app itself: a slide, the strip of all of them, and the line where they ask for a change. */
function Editor({ name, topic, shown, asked }: FaceProps & { shown: Shown; asked: string }) {
  /* The slide before this one, for as long as it takes to move out of the way. */
  const [now, setNow] = React.useState(shown)
  const [gone, setGone] = React.useState<Shown | null>(null)
  if (now.value !== shown.value) {
    setGone(now)
    setNow(shown)
  }
  const thumb = "relative h-[58px] w-[103px] shrink-0 overflow-hidden rounded-[5px]"
  const small = (Face: (props: FaceProps) => React.ReactNode, key: string) => (
    <span key={key} className={thumb}>
      <span className="absolute start-0 top-0 h-[192.5px] w-[342px] origin-top-left scale-[0.3012]">
        <Face name={name} topic={topic} />
      </span>
    </span>
  )
  return (
    <div className="absolute -start-[310px] top-0 h-[520px] w-[620px] text-[12px] leading-4 font-medium text-ink">
      <div className="h-[474px] rounded-[14px] bg-(--window) px-5 shadow-[0_0_0_1px_var(--line),0_18px_50px_-12px_var(--shade)]">
        <div className="flex h-[52px] items-center gap-3 [&_svg]:size-3.5">
          <PanelLeftIcon className="text-ink-2" />
          <span className="max-w-[260px] truncate">{name}: first deck</span>
          <span className="ms-auto flex gap-3 text-ink-2">
            <UndoIcon />
            <RedoIcon />
          </span>
          <span className="ms-1 flex h-7 items-center gap-1.5 rounded-[7px] bg-ink px-2.5 text-page">
            <ExpandIcon className="size-3!" />
            Present
          </span>
        </div>
        <div className="relative h-[326px] w-[580px] overflow-hidden rounded-[8px]">
          {gone && (
            <div key={`${gone.value}-out`} className="absolute inset-0 animate-[slides-turn-out_620ms_var(--motion-in-out)_both] [--to:-103%]" onAnimationEnd={() => setGone(null)}>
              <BigSlide name={name} topic={topic} title={gone.title} layout={gone.layout} />
            </div>
          )}
          <div key={shown.value} className={cn("absolute inset-0 [--from:103%]", gone && "animate-[slides-turn-in_620ms_var(--motion-in-out)_both]")}>
            <BigSlide name={name} topic={topic} title={shown.title} layout={shown.layout} />
          </div>
        </div>
        <div className="mt-4 flex justify-between">
          {small(CoverFace, "cover")}
          <span className={cn(thumb, "overflow-visible outline-2 outline-offset-2 outline-ink")}>
            <span className="absolute inset-0 overflow-hidden rounded-[5px]">
              <span key={shown.value} className="absolute start-0 top-0 block origin-top-left scale-[0.1779] animate-[slides-fade_500ms_ease-out_both]">
                <BigSlide name={name} topic={topic} title={shown.title} layout={shown.layout} />
              </span>
            </span>
          </span>
          {small(QuoteFace, "quote")}
          {small(StepsFace, "steps")}
          {small(NextFace, "next")}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 mx-auto flex h-[58px] w-[470px] items-center gap-3 rounded-full bg-(--tool) ps-5 pe-[9px] shadow-[0_0_0_1px_var(--line),0_10px_30px_-4px_var(--shade)]">
        <SparklesIcon className="size-4.5 text-(--cobalt) dark:text-(--sky)" />
        <span key={asked} className="line-clamp-2 min-w-0 flex-1 animate-[slides-in_320ms_var(--motion-out)_both] text-[13px] leading-[17px] font-normal wrap-anywhere [--from:8px]">
          {asked}
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-ink text-page">
          <ArrowRightIcon className="size-4.5" />
        </span>
      </div>

      {/* The colours of the deck, hanging over the corner of the window. */}
      <div className="absolute -end-5 top-[104px] grid gap-2.5 rounded-full bg-(--tool) p-2.5 shadow-[0_0_0_1px_var(--line),0_10px_30px_-4px_var(--shade)]">
        {["bg-(--cobalt)", "bg-(--butter)", "bg-(--rose)", "bg-(--teal)", "bg-(--plum)"].map((tone, n) => (
          <span key={tone} className={cn("size-5 rounded-full", tone, !n && "outline-[1.5px] outline-offset-2 outline-ink")} />
        ))}
      </div>
    </div>
  )
}

/** The panel. It is only there to look at, so nothing in it is read out or takes the focus. */
function Stage({ step, name, topic, shown, asked, rush, className }: FaceProps & { step: SlidesOnboardingStep; shown: Shown; asked: string; rush: boolean; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [seen, setSeen] = React.useState(true)
  React.useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting))
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])

  const scene = step === "team" || step === "create" ? "editor" : step === "start" || step === "ready" ? "deck" : step === "plan" ? "none" : "row"
  /* The deck stays while it fades, and a new one is dealt on the last step. */
  const [deck, setDeck] = React.useState("")
  if (scene === "deck" && deck !== step) setDeck(step)
  const layer = "absolute transition-[opacity,translate,visibility] duration-700 ease-plain motion-reduce:transition-[opacity,visibility]"
  return (
    <div ref={box} aria-hidden inert dir="ltr" className={cn("pointer-events-none overflow-hidden rounded-[12px] bg-(--stage) select-none [contain:paint] [&_svg]:shrink-0", className)}>
      <div className={cn(layer, "start-1/2 top-1/2 -mt-[3px] scale-[0.6] sm:scale-[0.8] lg:scale-100", scene !== "row" && "invisible -translate-x-24 translate-y-11 opacity-0")}>
        <Row name={name} topic={step === "workspace" ? "" : topic} pose={rush ? "rush" : "stand"} runs={seen && scene === "row"} />
      </div>
      <div
        className={cn(
          layer,
          "start-1/2 top-5 scale-[0.52] sm:scale-[0.78] lg:top-1/2 lg:scale-[0.74] xl:scale-[0.92] min-[1400px]:scale-100 lg:[&>div]:-translate-y-1/2",
          scene !== "editor" && "invisible translate-y-16 opacity-0"
        )}
      >
        <Editor name={name} topic={topic} shown={shown} asked={asked} />
      </div>
      <div className={cn(layer, "start-1/2 top-1/2 scale-[0.45] sm:scale-[0.7] xl:scale-[0.92]", scene !== "deck" && "invisible opacity-0")}>
        {deck && <Deck key={deck} name={name} topic={topic} blank={deck === "start"} runs={seen && scene === "deck"} />}
      </div>
    </div>
  )
}

/* ---- The flow ---- */

type SlidesOnboardingActions = {
  /** Make the workspace, or say the name is taken. An error shows under the name. */
  onWorkspace?: (name: string) => SaveAnswer
  onTeam?: (team: Pick<SlidesOnboardingAnswers, "role" | "size" | "source" | "sourceOther">) => SaveAnswer
  onKinds?: (kinds: Pick<SlidesOnboardingAnswers, "kinds" | "kindOther">) => SaveAnswer
  /** They picked a plan. Skip does not call this. */
  onPlan?: (plan: Pick<SlidesOnboardingAnswers, "plan" | "seats" | "yearly">) => SaveAnswer
  onStart?: (start: Pick<SlidesOnboardingAnswers, "start" | "startText">) => SaveAnswer
  /** Runs while the wait is shown, with every answer. The last step comes when it is done. */
  onSetup?: (answers: SlidesOnboardingAnswers) => SaveAnswer
  /** They pressed the last button. Open the app. */
  onDone?: (answers: SlidesOnboardingAnswers) => void
}

export type SlidesOnboardingScreenProps = SlidesOnboardingActions & {
  appName?: string
  /** Your mark, 24 by 24 at the top. */
  logo?: React.ReactNode
  /** Under the ticks, at the bottom. Pass null to leave it out. */
  tagline?: React.ReactNode
  defaultStep?: SlidesOnboardingStep
  /** What you know already. */
  defaultAnswers?: Partial<SlidesOnboardingAnswers>
  roles?: SlidesOption[]
  sizes?: SlidesOption[]
  sources?: SlidesOption[]
  kinds?: SlidesKind[]
  plans?: SlidesPlan[]
  /** The wide card under the plans. Pass null to leave it out. */
  enterprise?: SlidesEnterprise | null
  currency?: string
  starts?: SlidesStart[]
  /** What the wait says it is doing, line by line. */
  setupLines?: string[]
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: SlidesOnboardingStep) => void
  className?: string
}

/** What every step gets. `save` answers what went wrong, or nothing when the next step comes. */
type StepProps = {
  answers: SlidesOnboardingAnswers
  change: (patch: Partial<SlidesOnboardingAnswers>) => void
  save: (patch: Partial<SlidesOnboardingAnswers>, run?: () => SaveAnswer) => Promise<string | undefined>
  back?: () => void
  busy: boolean
  /** False on the first step they see, so the page never takes the focus as it loads. */
  focus: boolean
}

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

export function SlidesOnboardingScreen({
  appName = "Plain",
  logo,
  tagline = (
    <>
      Slides that are worth
      <br />
      the time to present them.
    </>
  ),
  defaultStep = "workspace",
  defaultAnswers,
  roles = ROLES,
  sizes = SIZES,
  sources = SOURCES,
  kinds = KINDS,
  plans = PLANS,
  enterprise = ENTERPRISE,
  currency = "USD",
  starts = STARTS,
  setupLines = SETUP_LINES,
  onStepChange,
  onWorkspace,
  onTeam,
  onKinds,
  onPlan,
  onStart,
  onSetup,
  onDone,
  className,
}: SlidesOnboardingScreenProps) {
  const [step, setStep] = React.useState(defaultStep)
  /* Where it goes next while the old step leaves. The panel and the ticks are already there. */
  const [leaving, setLeaving] = React.useState<{ to: SlidesOnboardingStep; back: boolean } | null>(null)
  const [cameBack, setCameBack] = React.useState(false)
  const [moved, setMoved] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [answers, setAnswers] = React.useState<SlidesOnboardingAnswers>(() => ({ ...EMPTY, start: starts[0]?.value ?? "", ...defaultAnswers }))
  /* The kind they picked last is the slide on the screen. */
  const [lastKind, setLastKind] = React.useState("")
  /* The setup failed, so the row slows down again. */
  const [stopped, setStopped] = React.useState(false)
  /* Nothing may happen after the screen is gone. */
  const visit = useVisit(() => {
    setLeaving(null)
    setBusy(false)
  })
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()

  const at = leaving?.to ?? step

  async function go(to: SlidesOnboardingStep, back = false) {
    setLeaving({ to, back })
    setStopped(false)
    onStepChange?.(to)
    const isHere = visit()
    await wait(LEAVE)
    if (!isHere()) return
    setStep(to)
    setCameBack(back)
    setMoved(true)
    setLeaving(null)
    setBusy(false)
    window.scrollTo({ top: 0 })
  }

  const change = (patch: Partial<SlidesOnboardingAnswers>) => setAnswers((now) => ({ ...now, ...patch }))

  async function save(patch: Partial<SlidesOnboardingAnswers>, run?: () => SaveAnswer) {
    if (busy || leaving) return
    change(patch)
    if (run) {
      setBusy(true)
      const isHere = visit()
      const saved = await attempt(run, "That did not save. Check your connection and try again.")
      if (!isHere()) return
      if (!saved.ok) {
        setBusy(false)
        return saved.message
      }
    }
    await go(PATH[PATH.indexOf(step) + 1])
  }

  const index = PATH.indexOf(step)
  const props: StepProps = { answers, change, save, busy, focus: moved, back: index > 0 ? () => !busy && !leaving && go(PATH[index - 1], true) : undefined }

  const name = answers.workspace.trim() || appName
  const kind = kinds.find((one) => one.value === lastKind && answers.kinds.includes(one.value)) ?? kinds.find((one) => one.value === answers.kinds[answers.kinds.length - 1])
  const shown: Shown = at === "create" && kind ? { value: kind.value, title: kind.title ?? kind.label, layout: kind.layout ?? "statement" } : { value: "first", title: "The week before launch", layout: "timeline" }
  const role = roles.find((one) => one.value === answers.role)?.label
  const asked =
    at === "create" && kind ? `Next one: ${kind.label.toLowerCase()}. Keep the style of ${name}.` : role ? `Write it for people in this field: ${role.toLowerCase()}.` : "Put the work of each day in one row, and make the last one stand out."
  const topic = starts.find((one) => one.value === answers.start)?.field === "line" ? answers.startText.trim() : ""

  const steps: Record<SlidesOnboardingStep, () => React.ReactNode> = {
    workspace: () => <WorkspaceStep {...props} appName={appName} onWorkspace={onWorkspace && ((name) => once("workspace", name, () => onWorkspace(name)))} />,
    team: () => <TeamStep {...props} appName={appName} roles={roles} sizes={sizes} sources={sources} onTeam={onTeam} />,
    create: () => <CreateStep {...props} appName={appName} kinds={kinds} onLast={setLastKind} onKinds={onKinds} />,
    plan: () => <PlanStep {...props} appName={appName} plans={plans} enterprise={enterprise} currency={currency} onPlan={onPlan && ((plan) => once("plan", JSON.stringify(plan), () => onPlan(plan)))} />,
    start: () => <StartStep {...props} starts={starts} onStart={onStart} />,
    setup: () => <SetupStep {...props} name={name} lines={setupLines} onStop={setStopped} onSetup={onSetup} />,
    ready: () => <ReadyStep {...props} name={name} onDone={() => handOver(() => onDone?.(answers))} />,
  }
  const wide = step === "plan"
  const tick = TICKS.indexOf(at)
  const said = tick < 0 ? "Setup" : `Step ${tick + 1} of ${TICKS.length}`
  const shift = leaving ? leaving.back : cameBack

  return (
    <div data-density="comfortable" className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-x-clip bg-page text-[14px] leading-5 text-ink", className)}>
      <style>{MOTION}</style>
      <p aria-live="polite" className="sr-only">
        {moved && tick >= 0 && said}
      </p>

      <header className="flex h-16 shrink-0 items-center gap-5 ps-6 pe-6 lg:absolute lg:start-8 lg:top-6 lg:h-6 lg:px-0">
        <span className="grid size-6 place-items-center text-[24px] leading-none">
          {logo}
          <span className="sr-only">{appName}</span>
        </span>
        <div
          role="progressbar"
          aria-label="Setup"
          aria-valuemin={0}
          aria-valuemax={TICKS.length}
          aria-valuenow={tick < 0 ? TICKS.length : tick + 1}
          aria-valuetext={said}
          className={cn(
            "flex items-center gap-2 transition-opacity duration-300 lg:fixed lg:start-5 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:items-start",
            tick < 0 && "opacity-0"
          )}
        >
          {TICKS.map((one, n) => (
            <span
              key={one}
              className={cn(
                "block h-2 w-px transition-[width,height,background-color] duration-400 ease-plain motion-reduce:transition-none lg:h-px lg:w-2",
                n === tick ? "h-[18px] bg-ink lg:h-px lg:w-[18px]" : "bg-(--mark)"
              )}
            />
          ))}
        </div>
      </header>

      <Stage
        step={at}
        name={name}
        topic={topic}
        shown={shown}
        asked={asked}
        rush={at === "setup" && !stopped}
        className={cn(
          "relative mx-3 h-[196px] shrink-0 transition-[translate,opacity,height] duration-700 ease-(--motion-in-out) motion-reduce:transition-opacity sm:h-[300px] lg:absolute lg:inset-y-3 lg:end-3 lg:mx-0 lg:h-auto lg:w-1/2",
          at === "plan" && "h-0 opacity-0 sm:h-0 lg:h-auto lg:translate-x-[calc(100%+24px)]"
        )}
      />

      <main
        inert={Boolean(leaving)}
        className={cn("flex flex-1 flex-col px-6 lg:px-14", wide ? "pt-2 pb-10 lg:pt-[111px] lg:pb-3.5 xl:px-20" : "justify-start pt-9 pb-24 sm:items-center lg:w-[calc(50%-36px)] lg:justify-center lg:py-24")}
      >
        <div
          key={step}
          className={cn(
            "w-full",
            /* The plans only fade. A box that moves would take Skip out of the corner of the page. */
            wide
              ? ["mx-auto max-w-[1280px]", leaving ? "animate-[slides-gone_130ms_ease-in_both]" : moved && "animate-[slides-fade_420ms_ease-out_both]"]
              : ["max-w-[420px]", leaving ? "animate-[slides-out_130ms_ease-in_both]" : moved && "animate-[slides-in_420ms_var(--motion-out)_both]"]
          )}
          style={{ "--from": shift ? "-16px" : "16px", "--to": shift ? "8px" : "-8px" } as React.CSSProperties}
        >
          {steps[step]()}
        </div>
      </main>

      {tagline && !wide && <p className="absolute start-8 bottom-12 hidden text-[12px] leading-4 text-ink-2 lg:[@media(min-height:760px)]:block">{tagline}</p>}
    </div>
  )
}

/* ---- What the steps share ---- */

/** Black on the first line, grey on the second. Both are the title. */
function Title({ children, second, focus, large }: { children: React.ReactNode; second: React.ReactNode; focus?: boolean; large?: boolean }) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) ref.current?.focus({ preventScroll: true })
  }, [focus])
  return (
    <h1
      ref={ref}
      tabIndex={-1}
      className={cn(
        "relative -top-0.5 font-(family-name:--title-font) font-[530] tracking-[-0.012em] text-balance wrap-anywhere outline-none",
        large ? "text-[24px] leading-[30px] sm:text-[28px] sm:leading-[34px] sm:tracking-[-0.02em]" : "text-[24px] leading-[30px]"
      )}
    >
      {children}
      {/* The space keeps the two lines apart when they are read out. */}{" "}
      <span className="block text-ink-2">{second}</span>
    </h1>
  )
}

function Problem({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className={cn("flex items-start gap-1.5 text-[13px] leading-[18px] text-danger-ink", className)}>
      <CircleAlertIcon className="mt-px size-4 shrink-0" />
      <span>{children}</span>
    </p>
  )
}

const flat = "h-8 min-w-[52px] rounded-[8px]! px-[9px]! text-[14px] transition-colors duration-200 ease-linear pointer-coarse:h-10"

function Next({ busy, resting, children = "Next", className, ...props }: React.ComponentProps<typeof Button> & { busy?: boolean; resting?: boolean }) {
  return (
    <Button aria-disabled={busy || undefined} className={cn(flat, "relative aria-disabled:opacity-100", resting && "bg-(--rest) hover:bg-(--rest)", className)} {...props}>
      <span className={cn("transition-opacity duration-150", busy && "opacity-0")}>{children}</span>
      {busy && <Spinner aria-label="Saving" className="absolute" />}
    </Button>
  )
}

function Buttons({ back, busy, children }: { back?: () => void; busy: boolean; children?: React.ReactNode }) {
  return (
    <div className="mt-8 flex gap-3">
      {back && (
        <Button type="button" variant="secondary" disabled={busy} className={cn(flat, "border-line")} onClick={back}>
          Back
        </Button>
      )}
      <Next type="submit" busy={busy}>
        {children}
      </Next>
    </div>
  )
}

const chip =
  "relative inline-flex min-h-8 cursor-pointer items-center rounded-[8px] border border-line bg-field px-[9px] text-[14px] leading-5 font-medium transition-colors duration-200 ease-linear select-none hover:bg-hover has-checked:border-ink has-checked:bg-fill has-checked:shadow-[inset_0_0_0_1px_var(--ink)] has-checked:hover:bg-hover has-[input:focus-visible]:focus-outline pointer-coarse:min-h-10"

/**
 * One or many answers, as real radio buttons or boxes to tick. With `other`,
 * the last one turns into a field when it is picked.
 */
function Chips({
  legend,
  type,
  options,
  value,
  onPick,
  other,
  onOther,
  onNoOther,
  problem,
  className,
}: {
  legend: string
  type: "radio" | "checkbox"
  options: SlidesOption[]
  value: string[]
  onPick: (value: string, on: boolean) => void
  other?: string
  onOther?: (text: string) => void
  onNoOther?: () => void
  problem?: string
  className?: string
}) {
  const id = React.useId()
  const field = React.useRef<HTMLInputElement>(null)
  const pick = React.useRef<HTMLInputElement>(null)
  const open = Boolean(onOther) && value.includes("other")

  return (
    <fieldset className={cn("min-w-0", className)} aria-describedby={problem ? `${id}-problem` : undefined}>
      <legend className="mb-2 text-[12px] leading-4">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, n) => (
          <label key={option.value} className={chip}>
            <input
              type={type}
              name={id}
              value={option.value}
              checked={value.includes(option.value)}
              aria-invalid={(problem && n === 0) || undefined}
              className="absolute inset-0 cursor-pointer appearance-none opacity-0"
              onChange={(event) => onPick(option.value, event.target.checked)}
            />
            {option.label}
          </label>
        ))}
        {onOther && (
          <>
            {open && <span className="h-0 w-full" />}
            <div className={open ? "relative flex h-9 w-60 max-w-full items-center rounded-[8px] border border-ink bg-field has-[input:focus-visible]:focus-outline-inset pointer-coarse:h-11" : chip}>
              <input
                ref={pick}
                id={`${id}-other`}
                type={type}
                name={id}
                value="other"
                checked={open}
                aria-label="Other"
                className={cn("absolute cursor-pointer appearance-none opacity-0", open ? "pointer-events-none size-px" : "inset-0")}
                onChange={(event) => {
                  onPick("other", event.target.checked)
                  if (event.target.checked) requestAnimationFrame(() => field.current?.focus())
                }}
              />
              {open ? (
                <>
                  <input
                    ref={field}
                    value={other}
                    maxLength={80}
                    aria-label={`${legend} Other`}
                    placeholder="Other..."
                    className="h-full min-w-0 flex-1 bg-transparent ps-2 text-[14px] outline-none placeholder:text-ink-3 max-sm:text-[16px]"
                    onChange={(event) => onOther(event.target.value)}
                  />
                  <button
                    type="button"
                    aria-label="Close other"
                    className="grid h-full w-8 shrink-0 cursor-pointer place-items-center rounded-[8px] text-ink-2 hover:text-ink focus-ring-inset"
                    onClick={() => {
                      onNoOther?.()
                      requestAnimationFrame(() => pick.current?.focus())
                    }}
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </>
              ) : (
                <label htmlFor={`${id}-other`} className="cursor-pointer">
                  Other...
                </label>
              )}
            </div>
          </>
        )}
      </div>
      {problem && (
        <Problem id={`${id}-problem`} className="mt-2">
          {problem}
        </Problem>
      )}
    </fieldset>
  )
}

/** Moves the focus to the first field that is wrong. */
const toWrong = (form: HTMLElement | null) => requestAnimationFrame(() => form?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())

/* ---- The steps ---- */

function WorkspaceStep({ answers, change, save, busy, focus, appName, onWorkspace }: StepProps & { appName: string; onWorkspace?: SlidesOnboardingActions["onWorkspace"] }) {
  const id = React.useId()
  const field = React.useRef<HTMLInputElement>(null)
  const [problem, setProblem] = React.useState("")
  React.useEffect(() => {
    if (focus) field.current?.focus({ preventScroll: true })
  }, [focus])
  const name = answers.workspace.trim()

  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (busy) return
        setProblem("")
        const message = name ? await save({ workspace: name }, onWorkspace && (() => onWorkspace(name))) : "Give your workspace a name to go on."
        setProblem(message ?? "")
        if (message) field.current?.focus()
      }}
    >
      <Title second="First, a name for your workspace">Welcome to {appName}</Title>
      <input
        ref={field}
        aria-label="Workspace name"
        aria-invalid={Boolean(problem) || undefined}
        aria-describedby={problem ? id : undefined}
        readOnly={busy}
        value={answers.workspace}
        maxLength={60}
        placeholder="Workspace name"
        autoComplete="organization"
        className="mt-8 block h-12 w-full min-w-0 bg-transparent text-[32px] leading-[48px] font-medium tracking-[-0.016em] caret-ink outline-none transition-shadow duration-200 ease-linear placeholder:text-ink-2 focus:outline-hidden focus:shadow-[0_1px_0_var(--line-field)] sm:text-[40px] lg:mt-[59.5px]"
        onChange={(event) => {
          setProblem("")
          change({ workspace: event.target.value })
        }}
      />
      {/* The message has its place already, so nothing moves when it comes. */}
      <div className="h-[62.5px] pt-3">{problem && <Problem id={id}>{problem}</Problem>}</div>
      <Next type="submit" busy={busy} resting={!name} />
    </form>
  )
}

function Choice({ label, options, value, placeholder, problem, disabled, onChange, className }: { label: string; options: SlidesOption[]; value: string; placeholder: string; problem?: string; disabled: boolean; onChange: (value: string) => void; className?: string }) {
  const id = React.useId()
  return (
    <div className={className}>
      <label id={`${id}-label`} htmlFor={id} className="mb-2 block text-[12px] leading-4">
        {label}
      </label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={id}
          aria-invalid={Boolean(problem) || undefined}
          aria-describedby={problem ? `${id}-problem` : undefined}
          className="h-9 w-full rounded-[8px] ps-[11px] pe-[9px] text-[14px] font-medium transition-colors duration-200 ease-linear hover:bg-hover data-[placeholder]:text-ink data-[state=open]:border-line-field data-[state=open]:bg-hover max-sm:text-[16px] md:text-[14px] pointer-coarse:h-11 [&_svg]:text-ink"
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          data-density="comfortable"
          sideOffset={4}
          className={cn(look, "max-h-[min(383px,var(--radix-select-content-available-height))] rounded-[8px] border-line-field shadow-none [&_[data-slot=select-item]]:rounded-[5px] [&_[data-slot=select-item]]:ps-[9px] [&_[data-slot=select-item]]:text-[14px]")}
        >
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {problem && (
        <Problem id={`${id}-problem`} className="mt-2">
          {problem}
        </Problem>
      )}
    </div>
  )
}

function TeamStep({
  answers,
  change,
  save,
  busy,
  focus,
  back,
  appName,
  roles,
  sizes,
  sources,
  onTeam,
}: StepProps & { appName: string; roles: SlidesOption[]; sizes: SlidesOption[]; sources: SlidesOption[]; onTeam?: SlidesOnboardingActions["onTeam"] }) {
  const form = React.useRef<HTMLFormElement>(null)
  const [tried, setTried] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const { role, size, source } = answers

  return (
    <form
      ref={form}
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (busy) return
        setProblem("")
        setTried(true)
        if (!role || !size) return toWrong(form.current)
        const sourceOther = source === "other" ? answers.sourceOther.trim() : ""
        setProblem((await save({ sourceOther }, onTeam && (() => onTeam({ role, size, source, sourceOther })))) ?? "")
      }}
    >
      <Title focus={focus} second="What kind of team are you on?">
        Nice to meet you
      </Title>
      <Choice className="mt-[30px]" label="Which of these is closest to your work?" placeholder="Select role" options={roles} value={role} disabled={busy} problem={tried && !role ? "Pick the one that is closest." : undefined} onChange={(value) => change({ role: value })} />
      <Choice className="mt-6" label="How many people work there?" placeholder="Select size" options={sizes} value={size} disabled={busy} problem={tried && !size ? "Pick a size. A guess is fine." : undefined} onChange={(value) => change({ size: value })} />
      <Chips
        className="mt-6"
        legend={`Where did you hear about ${appName}?`}
        type="radio"
        options={sources}
        value={[source]}
        onPick={(value) => change({ source: value })}
        other={answers.sourceOther}
        onOther={(sourceOther) => change({ sourceOther })}
        onNoOther={() => change({ source: "" })}
      />
      {problem && <Problem className="mt-5 -mb-2">{problem}</Problem>}
      <Buttons back={back} busy={busy} />
    </form>
  )
}

function CreateStep({
  answers,
  change,
  save,
  busy,
  focus,
  back,
  appName,
  kinds,
  onLast,
  onKinds,
}: StepProps & { appName: string; kinds: SlidesKind[]; onLast: (value: string) => void; onKinds?: SlidesOnboardingActions["onKinds"] }) {
  const form = React.useRef<HTMLFormElement>(null)
  const [tried, setTried] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const picked = answers.kinds

  return (
    <form
      ref={form}
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (busy) return
        setProblem("")
        setTried(true)
        if (!picked.length) return toWrong(form.current)
        const kindOther = picked.includes("other") ? answers.kindOther.trim() : ""
        setProblem((await save({ kindOther }, onKinds && (() => onKinds({ kinds: picked, kindOther })))) ?? "")
      }}
    >
      <Title focus={focus} second="What do you need slides for?">
        Set {appName} up your way
      </Title>
      <Chips
        className="mt-[30px]"
        legend="Pick as many as you like"
        type="checkbox"
        options={kinds}
        value={picked}
        problem={tried && !picked.length ? "Pick at least one, so we can show templates that fit." : undefined}
        onPick={(value, on) => {
          change({ kinds: on ? [...picked, value] : picked.filter((one) => one !== value) })
          if (on && value !== "other") onLast(value)
        }}
        other={answers.kindOther}
        onOther={(kindOther) => change({ kindOther })}
        onNoOther={() => change({ kinds: picked.filter((one) => one !== "other") })}
      />
      {problem && <Problem className="mt-5 -mb-2">{problem}</Problem>}
      <Buttons back={back} busy={busy} />
    </form>
  )
}

const MOST_SEATS = 999

function PlanStep({
  answers,
  change,
  save,
  busy,
  focus,
  back,
  appName,
  plans,
  enterprise,
  currency,
  onPlan,
}: StepProps & { appName: string; plans: SlidesPlan[]; enterprise: SlidesEnterprise | null; currency: string; onPlan?: SlidesOnboardingActions["onPlan"] }) {
  const id = React.useId()
  const [problem, setProblem] = React.useState<{ plan: string; text: string } | null>(null)
  const [pressed, setPressed] = React.useState("")
  const [seats, setSeats] = React.useState<Record<string, number>>(() => (answers.plan ? { [answers.plan]: answers.seats } : {}))
  const [yearly, setYearly] = React.useState(answers.yearly)
  const saving = Math.max(0, ...plans.map((plan) => (plan.yearly && plan.monthly ? Math.round((1 - plan.yearly / plan.monthly) * 100) : 0)))
  const price = (amount: number) => money(amount, currency, { minimumFractionDigits: amount % 100 ? undefined : 0 })

  async function choose(plan: SlidesPlan) {
    if (busy) return
    const count = plan.seats ? (seats[plan.value] ?? 1) : 1
    /* A plan with no price for a year is paid by the month. */
    const picked = { plan: plan.value, seats: count, yearly: yearly && plan.yearly !== undefined }
    setProblem(null)
    setPressed(plan.value)
    const text = await save(picked, onPlan && (() => onPlan(picked)))
    if (text) setProblem({ plan: plan.value, text })
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <Title large focus={focus} second="Pick one now, or skip and decide later">
          {appName} for one, or for all of you
        </Title>
        {saving > 0 && (
          <label htmlFor={id} className="flex cursor-pointer items-center gap-[9px] tracking-[-0.01em] sm:mt-1">
            Pay yearly (save {saving}%)
            <Switch id={id} checked={yearly} className="h-5 w-[30px] [--thumb:16px] [--travel:10px]" onCheckedChange={(on) => {
                setYearly(on)
                change({ yearly: on })
              }} />
          </label>
        )}
      </div>
      <div className="mt-4 flex gap-2 sm:absolute sm:end-8 sm:top-4 sm:mt-0 lg:top-6">
        {back && (
          <Button type="button" variant="ghost" disabled={busy} className={flat} onClick={back}>
            Back
          </Button>
        )}
        <Button type="button" variant="secondary" disabled={busy} className={cn(flat, "min-w-12 border-line")} onClick={() => save({ plan: "", seats: 1, yearly: false })}>
          Skip
        </Button>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:mt-8 min-[74rem]:grid-cols-4">
        {plans.map((plan) => {
          const count = seats[plan.value] ?? 1
          const each = yearly && plan.yearly !== undefined ? plan.yearly : plan.monthly
          return (
            <li key={plan.value} className={cn("flex flex-col rounded-(--card-radius) border border-line bg-surface px-4 pt-[17px] pb-[30px]", plan.badge && "shadow-[0_4px_14px_var(--shade)]")}>
              <div className="flex h-4 items-center justify-between">
                <h2 className="text-[18px] leading-4 font-medium tracking-[-0.01em]">{plan.name}</h2>
                {plan.badge && <span className="rounded-[4px] bg-ink px-1 text-[12px] leading-[18px] font-medium text-page">{plan.badge}</span>}
              </div>
              <p className="mt-[11px] text-[12px] leading-4 text-ink-2">{plan.text}</p>
              <div className="mt-[17px] flex h-8 gap-4">
                <p key={each} className="animate-[slides-fade_240ms_ease-out_both] text-[28px] leading-8 font-medium tracking-[-0.045em] tabular-nums">
                  {price(each)}
                </p>
                <p className="text-[12px] leading-4 font-medium">
                  {plan.seats ? "/ seat / month" : "/ user"}
                  <span aria-live="polite" className="block font-normal text-ink-2">
                    {plan.seats && (yearly || count > 1) && (yearly ? `${price(each * count * 12)} a year` : `${price(each * count)} a month`)}
                  </span>
                </p>
              </div>
              {plan.seats && (
                <NumberField
                  className="mt-[17px] w-full"
                  value={count}
                  min={1}
                  max={MOST_SEATS}
                  disabled={busy}
                  onValueChange={(next) => setSeats((now) => ({ ...now, [plan.value]: Math.min(MOST_SEATS, Math.max(1, next ?? 1)) }))}
                >
                  <NumberFieldGroup className="h-[33px] items-center rounded-[8px] pointer-coarse:h-11">
                    <NumberFieldDecrement aria-label={`One seat less on ${plan.name}`} className="h-[27px] w-[37px] rounded-s-[6px] text-ink [&_svg]:size-[18px]" />
                    <span className="flex h-full min-w-0 flex-1 cursor-text items-center justify-center gap-1" onPointerDown={(event) => event.target === event.currentTarget && (event.preventDefault(), event.currentTarget.querySelector("input")?.focus())}>
                      <NumberFieldInput
                        aria-label={`Seats on ${plan.name}`}
                        className="flex-none px-0 text-end text-[14px] max-sm:text-[16px]"
                        style={{ width: `${String(count).length + 0.1}ch` }}
                      />
                      <span aria-hidden className="pointer-events-none">
                        {count === 1 ? "seat" : "seats"}
                      </span>
                    </span>
                    <NumberFieldIncrement aria-label={`One seat more on ${plan.name}`} className="h-[27px] w-[37px] rounded-e-[6px] text-ink [&_svg]:size-[18px]" />
                  </NumberFieldGroup>
                </NumberField>
              )}
              <Next
                type="button"
                variant={plan.badge ? "default" : "secondary"}
                busy={busy && pressed === plan.value}
                disabled={busy && pressed !== plan.value}
                aria-label={`${plan.action ?? "Select plan"}: ${plan.name}`}
                className={cn("h-9 w-full pointer-coarse:h-11", !plan.badge && "border-line", plan.seats ? "mt-4" : "mt-[17px] min-[74rem]:mt-[66px]")}
                onClick={() => choose(plan)}
              >
                {plan.action ?? "Select plan"}
              </Next>
              {problem?.plan === plan.value && <Problem className="mt-3">{problem.text}</Problem>}
              <div className="mt-4 border-t border-line pt-4 text-[12px] leading-4">
                {plan.lead && <p className="mb-2.5 font-medium">{plan.lead}</p>}
                <Features items={plan.features} />
              </div>
            </li>
          )
        })}
      </ul>

      {enterprise && (
        <section className="mt-6 flex flex-col gap-6 rounded-(--card-radius) border border-line p-5 sm:flex-row sm:justify-center sm:gap-10 lg:mt-8 lg:min-h-[217px] lg:gap-0">
          <div className="flex flex-col items-start justify-between gap-6 lg:w-[244px]">
            <h2 className="max-w-[190px] text-[18px] leading-[22px] font-medium tracking-[-0.011em]">{enterprise.title}</h2>
            <Button asChild className={cn(flat, "h-9 px-3!")}>
              <a href={enterprise.href}>{enterprise.action}</a>
            </Button>
          </div>
          <div className="text-[12px] leading-4 lg:w-[348px]">
            <p className="mb-2.5 text-[14px] leading-5 font-medium">{enterprise.lead}</p>
            <Features items={enterprise.features} />
          </div>
        </section>
      )}
    </>
  )
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <CheckIcon className="size-4 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** True for "example.com/about", with or without https. */
function isPage(text: string) {
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(text) ? text : `https://${text}`)
    return /^https?:$/.test(url.protocol) && /[^.]\.[^.\d]{2,}$/.test(url.hostname)
  } catch {
    return false
  }
}

function StartStep({ answers, change, save, busy, focus, back, starts, onStart }: StepProps & { starts: SlidesStart[]; onStart?: SlidesOnboardingActions["onStart"] }) {
  const id = React.useId()
  const form = React.useRef<HTMLFormElement>(null)
  const [wrong, setWrong] = React.useState("")
  const [problem, setProblem] = React.useState("")
  const way = starts.find((one) => one.value === answers.start) ?? starts[0]
  /* What they typed for each way stays when they look at another one. */
  const [typed, setTyped] = React.useState<Record<string, string>>({ [answers.start]: answers.startText })
  const field = {
    id,
    value: answers.startText,
    readOnly: busy,
    placeholder: way?.placeholder,
    "aria-invalid": Boolean(wrong) || undefined,
    "aria-describedby": wrong ? `${id}-wrong` : undefined,
    className:
      "block w-full rounded-[8px] border border-line-field bg-field px-[11px] text-[14px] leading-5 placeholder:text-ink-3 focus-ring-inset aria-invalid:border-danger max-sm:text-[16px]",
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setWrong("")
      setTyped((now) => ({ ...now, [answers.start]: event.target.value }))
      change({ startText: event.target.value })
    },
  }

  return (
    <form
      ref={form}
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (busy) return
        const startText = way?.field ? answers.startText.trim() : ""
        const message = !way?.field ? "" : !startText ? "Write something here, or pick a blank deck." : way.field === "url" && !isPage(startText) ? "That does not look like a web address." : ""
        setWrong(message)
        setProblem("")
        if (message) return toWrong(form.current)
        const start = way?.value ?? ""
        setProblem((await save({ start, startText }, onStart && (() => onStart({ start, startText })))) ?? "")
      }}
    >
      <Title focus={focus} second="What do you have so far?">
        Make your first deck
      </Title>
      <Chips
        className="mt-[30px]"
        legend="Begin with"
        type="radio"
        options={starts}
        value={[way?.value ?? ""]}
        onPick={(value) => {
          setWrong("")
          change({ start: value, startText: typed[value] ?? "" })
        }}
      />
      {way?.field && (
        <div key={way.value} className="mt-6 animate-[slides-in_320ms_var(--motion-out)_both] [--from:8px]">
          <label htmlFor={id} className="mb-2 block text-[12px] leading-4">
            {way.ask ?? way.label}
          </label>
          {way.field === "text" ? (
            <textarea {...field} rows={5} className={cn(field.className, "min-h-[116px] resize-none py-2")} />
          ) : (
            <input {...field} type="text" inputMode={way.field === "url" ? "url" : undefined} autoCapitalize={way.field === "url" ? "none" : undefined} maxLength={way.field === "url" ? 500 : 80} className={cn(field.className, "h-9 pointer-coarse:h-11")} />
          )}
          {wrong && (
            <Problem id={`${id}-wrong`} className="mt-2">
              {wrong}
            </Problem>
          )}
        </div>
      )}
      {problem && <Problem className="mt-5 -mb-2">{problem}</Problem>}
      <Buttons back={back} busy={busy}>
        Finish
      </Buttons>
    </form>
  )
}

/** Five by five dots. The light goes from the middle to the edge. */
function Dots() {
  return (
    <div aria-hidden className="grid w-9 grid-cols-5 gap-[2.75px]">
      {Array.from({ length: 25 }, (_, n) => {
        const far = Math.abs((n % 5) - 2) + Math.abs(Math.floor(n / 5) - 2)
        return <span key={n} className="aspect-square animate-[slides-dot_1.4s_ease-in-out_infinite] rounded-full bg-ink motion-reduce:animate-none" style={{ animationDelay: `${far * 150 - 1400}ms`, opacity: far === 1 || far === 2 ? 1 : 0.12 }} />
      })}
    </div>
  )
}

function SetupStep({ answers, save, focus, back, name, lines, onStop, onSetup }: StepProps & { name: string; lines: string[]; onStop: (stopped: boolean) => void; onSetup?: SlidesOnboardingActions["onSetup"] }) {
  const [at, setAt] = React.useState(0)
  const [problem, setProblem] = React.useState("")
  const [tries, setTries] = React.useState(0)
  const work = React.useRef({ save, run: () => onSetup?.(answers) as SaveAnswer })
  React.useEffect(() => {
    work.current = { save, run: () => onSetup?.(answers) as SaveAnswer }
  })

  /* The setup that runs. Coming back to the page waits for it, and does not start another. */
  const making = React.useRef<ReturnType<typeof attempt>>(undefined)
  const failed = useLatest(() => problem !== "")

  /* It starts by itself. */
  React.useEffect(() => {
    if (failed()) return
    let live = true
    const begin = setTimeout(async () => {
      const saved = (making.current ??= attempt(work.current.run, "We could not finish setting up. Your answers are still here."))
      for (let n = 0; n < lines.length; n++) {
        if (!live) return
        setAt(n)
        /* The last line stays for as long as the work takes. A failure does not wait for the lines. */
        const early = await Promise.race([wait(LINE_FOR).then(() => null), saved.then((answer) => (answer.ok ? new Promise<null>(() => {}) : answer))])
        if (early) break
      }
      const answer = await saved
      if (!live) return
      if (answer.ok) work.current.save({})
      else {
        making.current = undefined
        setProblem(answer.message)
        onStop(true)
      }
    }, 0)
    return () => {
      live = false
      clearTimeout(begin)
    }
  }, [tries, lines.length, onStop, failed])

  const again = () => {
    onStop(false)
    setProblem("")
    setAt(0)
    setTries((n) => n + 1)
  }

  return (
    <>
      <div className={cn("mb-8 transition-opacity", problem && "opacity-30 [&_span]:animate-none")}>
        <Dots />
      </div>
      {/* Try again takes its own button away, so a new try gives the focus back to the title. */}
      <Title key={tries} focus={focus || tries > 0} second={problem ? "Something stopped us" : "This takes a few seconds"}>
        Setting up {name}
      </Title>
      {problem ? (
        <>
          <Problem className="mt-[30px]">{problem}</Problem>
          <div className="mt-8 flex gap-3">
            <Button type="button" variant="secondary" className={cn(flat, "border-line")} onClick={back}>
              Back
            </Button>
            <Next type="button" onClick={again}>
              Try again
            </Next>
          </div>
        </>
      ) : (
        <ol className="mt-[30px] flex flex-col gap-2.5">
          {lines.map((text, n) => (
            <li key={text} aria-current={n === at ? "step" : undefined} className={cn("flex items-center gap-2 transition-colors duration-300", n > at && "text-ink-3")}>
              <span className="grid size-4 shrink-0 place-items-center">
                {n < at ? <CheckIcon play="mount" className="size-4" /> : <span className={cn("size-1.5 rounded-full", n === at ? "bg-ink" : "bg-(--mark)")} />}
              </span>
              {text}
            </li>
          ))}
        </ol>
      )}
      <p role="status" className="sr-only">
        {!problem && lines[at]}
      </p>
    </>
  )
}

function ReadyStep({ focus, name, onDone }: StepProps & { name: string; onDone: () => void }) {
  return (
    <>
      <Title focus={focus} second="Your first deck is open and waiting">
        {name} is ready
      </Title>
      <Next type="button" className="mt-8 max-w-full" onClick={onDone}>
        Open the deck
      </Next>
    </>
  )
}
