"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useBusy, useDrawn, useFlow, useOnce, useVisit } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { AppWindowIcon } from "@/components/icons/app-window"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { BellIcon } from "@/components/icons/bell"
import { BlocksIcon } from "@/components/icons/blocks"
import { BookOpenIcon } from "@/components/icons/book-open"
import { BoxIcon } from "@/components/icons/box"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { FileTextIcon } from "@/components/icons/file-text"
import { GlobeIcon } from "@/components/icons/globe"
import { HeadphonesIcon } from "@/components/icons/headphones"
import { HomeIcon } from "@/components/icons/home"
import { ImageIcon } from "@/components/icons/image"
import { KanbanIcon } from "@/components/icons/kanban"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { MonitorIcon } from "@/components/icons/monitor"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { ReceiptIcon } from "@/components/icons/receipt"
import { RocketIcon } from "@/components/icons/rocket"
import { ShapesIcon } from "@/components/icons/shapes"
import { SmartphoneIcon } from "@/components/icons/smartphone"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StarIcon } from "@/components/icons/star"
import { SunIcon } from "@/components/icons/sun"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Spinner } from "@/components/ui/spinner"

/*
 * The first run of a workspace app on a warm paper page, with people drawn in
 * black line. Someone in the corner shows the way. What they pick on the
 * second step decides which steps come after it.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here.
 * --press is the main button under the pointer, --pale the same button before
 * it can be used, --link blue text, --plate the square behind a letter.
 * The drawings have their own: --draw is the line, --hair what is filled,
 * --chalk a line on that, --skin what is left open, then --red, --sun, --sky.
 */
const look = [
  "[font-family:-apple-system,system-ui,'Segoe_UI',Roboto,'Helvetica_Neue',Arial,sans-serif]",
  "[--page:#f4f2ee] [--canvas:#f4f2ee] [--surface:#fefefd] [--field:#fefefd] [--well:#f6f6f5] [--tile:#fbf9f7] [--hover:#efedea] [--fill:#eae8e3] [--plate:#dfddd9]",
  "[--ink:#302f2b] [--ink-2:#65635f] [--ink-3:#706e69] [--line:#d9d7d2] [--line-field:#8c8a84] [--edge:#8a8882] [--track:#e5e3de]",
  "[--brand:#1b73d9] [--brand-ink:#ffffff] [--press:#0b62c4] [--pale:#a9c7ed] [--pale-ink:#1c4577] [--link:#1465c0] [--focus:#1b73d9]",
  "[--danger:#c4352b] [--danger-ink:#b32a21] [--ok:#2f7d54] [--overlay:rgb(15_15_15/0.65)]",
  "[--draw:#0f0f0e] [--hair:#0f0f0e] [--skin:#fefefd] [--chalk:#fefefd] [--red:#ee4b36] [--sun:#f6ab1c] [--sky:#2f86ee]",
  "dark:[--page:#191918] dark:[--canvas:#191918] dark:[--surface:#262624] dark:[--field:#20201f] dark:[--well:#1e1e1d] dark:[--tile:#20201f] dark:[--hover:#2d2d2b] dark:[--fill:#30302d] dark:[--plate:#3a3936]",
  "dark:[--ink:#eceae5] dark:[--ink-2:#aeaba4] dark:[--ink-3:#98958e] dark:[--line:#3a3936] dark:[--line-field:#75736d] dark:[--edge:#7d7b75] dark:[--track:#2f2e2c]",
  "dark:[--press:#1767c6] dark:[--pale:#24426a] dark:[--pale-ink:#a9c9ef] dark:[--link:#6fb0f7] dark:[--focus:#5aa2f2]",
  "dark:[--danger:#ec6a5e] dark:[--danger-ink:#f58d82] dark:[--ok:#6fc297] dark:[--overlay:rgb(0_0_0/0.7)]",
  "dark:[--draw:#eceae5] dark:[--hair:#4a4843] dark:[--skin:#262624] dark:[--chalk:#eceae5] dark:[--red:#ee6452] dark:[--sun:#eeb13c] dark:[--sky:#4b97ef]",
  "[--elev-card:none] [--motion-press:0.99]",
]

/* A step slides in from the side it comes from. The rest belongs to the drawings. */
const MOTION = `
@keyframes paper-in{from{opacity:0;translate:var(--from) 0}to{opacity:1;translate:0 0}}
@keyframes paper-out{to{opacity:0;translate:var(--to) 0}}
@keyframes paper-fade{from{opacity:0}to{opacity:1}}
@keyframes paper-rise{from{opacity:0;translate:0 8px;scale:.96}to{opacity:1;translate:0 0;scale:1}}
@keyframes paper-row{from{opacity:0;height:0;margin-top:0}}
@keyframes paper-wave{0%,100%{rotate:0deg}20%{rotate:-15deg}45%{rotate:5deg}70%{rotate:-8deg}}
@keyframes paper-blink{0%,94%,100%{scale:1 1}97%{scale:1 .08}}
@keyframes paper-hop{0%,100%{translate:0 0}40%{translate:0 -9px}70%{translate:0 2px}}
@keyframes paper-place{0%{translate:16px -13px;rotate:9deg}60%{translate:-2px 1px;rotate:-2deg}100%{translate:0 0;rotate:0deg}}
@keyframes paper-nod{0%,100%{rotate:0deg}35%{rotate:4deg}70%{rotate:-2deg}}
@keyframes paper-turn{to{rotate:360deg}}
@keyframes paper-bob{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:3deg}}
@keyframes paper-pop{0%{scale:1}35%{scale:1.22;rotate:-9deg}70%{scale:.95;rotate:4deg}100%{scale:1}}
`

/* ---- What it asks. Pass your own through the props. ---- */

export type PaperOnboardingStep = "profile" | "use" | "company" | "interests" | "workspace" | "invite" | "plan" | "app"

/** One card on "How will you use it?". `steps` are the ones that come after it. */
export type PaperUse = { value: string; title: string; text: string; art?: React.ReactNode; steps: PaperOnboardingStep[] }
/** One card on "Who is it with?". `invite` adds the step that asks for addresses. */
export type PaperCompany = { value: string; title: string; text: string; art?: React.ReactNode; invite?: boolean }
export type PaperInterest = { value: string; label: string; icon?: React.ReactNode }
export type PaperWorkspaceIcon = { value: string; label: string; icon: React.ReactNode }
export type PaperTrial = {
  /** The name of the plan. */
  name: string
  days: number
  /** What it costs after the trial, as you write it: "$8 per member a month". */
  price: string
  /** The name of the plan without the trial. */
  free: string
  /** The small print, for a card, for an invoice, and for how to stop. Say only what your billing does. */
  cardTerms: string
  invoiceTerms: string
  stopTerms: string
}

/** Everything they answered. What they skipped is empty. Card details are never in here. */
export type PaperOnboardingAnswers = {
  name: string
  photo: File | null
  /** They ticked the box for news by email. */
  news: boolean
  use: string
  company: string
  interests: string[]
  /** `icon` is empty when they kept the letter. */
  workspace: { name: string; icon: string }
  invites: string[]
  /** Anyone with an address at `domain` may join. */
  openToDomain: boolean
  plan: "" | "trial" | "free"
}

/** What the trial form holds. Hand the card to your payment provider at once and keep none of it. */
export type PaperPayment = {
  name: string
  business: string
  method: "card" | "invoice"
  /** Filled when the method is "card" and you passed no `cardFields`. */
  card?: { number: string; expiry: string; cvc: string; country: string; postcode: string }
  /** Filled when the method is "invoice". */
  invoiceEmail?: string
}

const USES: PaperUse[] = [
  { value: "team", title: "With my team", text: "Share pages, plans and what everybody knows.", art: <TeamDrawing />, steps: ["workspace", "invite", "plan", "app"] },
  { value: "personal", title: "For myself", text: "Write things down, plan the week, find it again.", art: <CalendarDrawing />, steps: ["company", "interests", "app"] },
  { value: "school", title: "For my studies", text: "Keep notes, reading and deadlines together.", art: <BooksDrawing />, steps: ["interests", "app"] },
]

const COMPANIES: PaperCompany[] = [
  { value: "others", title: "With other people", text: "Plan a trip, share the chores or run a club", art: <FriendsDrawing />, invite: true },
  { value: "alone", title: "Just me", text: "Track money, keep a diary and stay on top of things", art: <AloneDrawing /> },
]

const INTERESTS: PaperInterest[] = [
  { value: "job", label: "Finding a job", icon: <FileTextIcon variant="solid" /> },
  { value: "books", label: "Books and films", icon: <BookOpenIcon variant="solid" /> },
  { value: "to-dos", label: "To-do lists", icon: <ListIcon variant="solid" /> },
  { value: "website", label: "A website", icon: <MonitorIcon variant="solid" /> },
  { value: "travel", label: "Travel", icon: <GlobeIcon variant="solid" /> },
  { value: "projects", label: "Side projects", icon: <KanbanIcon variant="solid" /> },
  { value: "money", label: "Money matters", icon: <CreditCardIcon variant="solid" /> },
  { value: "music", label: "Music practice", icon: <HeadphonesIcon variant="solid" /> },
  { value: "hobbies", label: "Hobbies", icon: <StarIcon variant="solid" /> },
  { value: "diary", label: "A diary", icon: <SquarePenIcon variant="solid" /> },
  { value: "home", label: "Home and family", icon: <HomeIcon variant="solid" /> },
  { value: "photos", label: "Photos", icon: <ImageIcon variant="solid" /> },
  { value: "week", label: "The week ahead", icon: <CalendarIcon variant="solid" /> },
  { value: "habits", label: "Daily habits", icon: <CheckIcon variant="solid" /> },
]

const WORKSPACE_ICONS: PaperWorkspaceIcon[] = [
  { value: "home", label: "House", icon: <HomeIcon variant="solid" size={28} /> },
  { value: "rocket", label: "Rocket", icon: <RocketIcon variant="solid" size={28} /> },
  { value: "shapes", label: "Shapes", icon: <ShapesIcon variant="solid" size={28} /> },
  { value: "blocks", label: "Blocks", icon: <BlocksIcon variant="solid" size={28} /> },
  { value: "star", label: "Star", icon: <StarIcon variant="solid" size={28} /> },
  { value: "sun", label: "Sun", icon: <SunIcon variant="solid" size={28} /> },
  { value: "globe", label: "Globe", icon: <GlobeIcon variant="solid" size={28} /> },
  { value: "box", label: "Box", icon: <BoxIcon variant="solid" size={28} /> },
  { value: "pencil", label: "Pencil", icon: <PencilIcon variant="solid" size={28} /> },
]

const APP_POINTS: { text: string; icon?: React.ReactNode }[] = [
  { text: "Opens from your dock", icon: <AppWindowIcon size={17} /> },
  { text: "Tells you when someone replies", icon: <BellIcon size={17} /> },
  { text: "On your phone as well", icon: <SmartphoneIcon size={17} /> },
]

const TRIAL: PaperTrial = {
  name: "Plus",
  days: 14,
  price: "$8 per member a month",
  free: "Free",
  cardTerms: "We keep the card and charge it when the 14 days are over. We send you an email a few days before.",
  invoiceTerms: "The first invoice comes when the 14 days are over, and you have two weeks to pay it.",
  stopTerms: "You can stop at any time in the settings. Stop before the trial ends and you pay nothing at all.",
}

const COUNTRIES = ["Australia", "Brazil", "Canada", "France", "Germany", "India", "Japan", "Mexico", "Netherlands", "Philippines", "Spain", "United Kingdom", "United States"]

/** The largest photo it takes, in megabytes. */
const PHOTO_MB = 5
/** How many rows the invites start with. */
const ROWS = 3
/** How long the old step takes to leave, in milliseconds. */
const LEAVE = 130

/* ---- The drawings ---- */

/*
 * One hand for all of them: a round line of one width, hair and some clothes
 * filled in, a face of two dots, two brows, a nose and a mouth. Limbs are a
 * thick line with a thinner one on it. Drawn at twice the size they show at.
 */
function Drawing({ box, line = 3, className, children }: { box: [number, number]; line?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${box[0]} ${box[1]}`}
      fill="none"
      stroke="var(--draw)"
      strokeWidth={line}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("overflow-visible motion-reduce:[&_*]:animate-none!", className)}
    >
      {children}
    </svg>
  )
}

const skin = { fill: "var(--skin)" }
const solid = { fill: "var(--hair)" }

function Limb({ d, width = 18, line = 3, dark = false }: { d: string; width?: number; line?: number; dark?: boolean }) {
  return (
    <>
      <path d={d} strokeWidth={width} />
      <path d={d} strokeWidth={width - line * 2} stroke={dark ? "var(--hair)" : "var(--skin)"} />
    </>
  )
}

/** `look` is where the nose points: 1 to the right, -1 to the left. */
function Face({ x, y, size = 1, look: to = 1, shut = false, late = 0 }: { x: number; y: number; size?: number; look?: number; shut?: boolean; late?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size * to} ${size})`} strokeWidth={2.4 / size}>
      <path d="M-9.5 -7.5c1.6-2 4-2.4 6-1.4M4.5 -8.9c2-1 4.4-.4 5.8 1.5" />
      {shut ? (
        <path d="M-9 0c1.4 2.2 4 2.2 5.2 0M4.5 0c1.4 2.2 4 2.2 5.2 0" />
      ) : (
        <g className="[transform-box:fill-box] origin-center animate-[paper-blink_5s_infinite]" style={{ animationDelay: `${late}s` }}>
          <circle cx={-6} r={1.9} fill="var(--draw)" stroke="none" />
          <circle cx={6.8} r={1.9} fill="var(--draw)" stroke="none" />
        </g>
      )}
      <path d="M1.5 -3c.6 3.6 2 6.6 3.8 9.2-1 1.4-2.6 1.7-4.2 1.2" />
      <path d="M-3.5 13c2.4 2.2 5.6 2.2 7.6-.4" />
    </g>
  )
}

/** The one in the corner who shows the way. */
function Host({ wave, className }: { wave: string; className?: string }) {
  return (
    <Drawing box={[200, 340]} line={4} className={className}>
      {/* shoes, trousers */}
      <path d="M58 314h34v18H36c0-9 9-13 22-18ZM106 314h30c10 5 22 8 23 18h-53Z" style={skin} />
      <path d="M50 220h84l4 98h-36l-8-66-6 66H48Z" style={solid} />
      {/* coat */}
      <path d="M58 112c-11 4-15 18-17 44l-9 86h114l-9-88c-3-26-7-38-20-42Z" style={skin} />
      <g fill="var(--draw)" stroke="none">
        {[[78, 190], [68, 210], [84, 214], [66, 230], [112, 146], [126, 166], [108, 184], [130, 200], [114, 216], [134, 230]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={3} />
        ))}
      </g>
      <path d="M92 128v114" />
      {/* the arm that hangs */}
      <path d="M36 214c-3 8-3 20 3 24 7 4 15 0 16-8l1-16Z" style={skin} />
      <Limb d="M57 134c-10 26-14 50-13 78" width={27} line={4} />
      <path d="m31 208 26 3" />
      {/* the arm with the flag of a tour guide */}
      <g key={wave} className="origin-[122px_136px] animate-[paper-wave_1400ms_var(--motion-in-out)_300ms_both]">
        <path d="M184 198 164-8" strokeWidth={8} />
        <path d="m165-4 62 14-56 30Z" className="fill-(--sun)" />
        <Limb d="M122 132c10 28 34 24 49-20" width={27} line={4} />
        <path d="m160 106 23 8" />
        <path d="M159 90c0-10 7-14 16-14s16 5 16 14v9c0 8-6 12-15 12s-17-4-17-12Z" style={skin} />
        <path d="M161 88h20M161 98h20" strokeWidth={3} />
      </g>
      {/* scarf */}
      <path d="M72 88v22h32V88" style={skin} />
      <path d="m70 116-10 54h22l10-50Z" style={solid} />
      <path d="M62 100c8 9 44 10 54 0 5 5 5 14 1 20-12 11-44 11-56 0-4-6-4-14 1-20Z" style={solid} />
      <path d="M68 108c12 7 32 7 44 0M66 156l18 4" stroke="var(--chalk)" />
      {/* head */}
      <circle cx={63} cy={68} r={7} style={skin} />
      <path d="M66 48c0-18 46-20 47 0 2 12 1 26-4 36-6 11-30 13-38 0-5-10-6-24-5-36Z" style={skin} />
      <path d="M64 62c-11 0-20-9-17-19-9-9-2-23 9-22 2-13 20-19 28-9 8-10 26-6 28 6 12-1 18 12 11 20 5 9-1 19-10 19 1-7-2-12-8-14-8 5-18 4-23-2-6 6-12 6-15 5-2 5-3 10-3 16Z" style={solid} />
      <Face x={90} y={65} size={1.15} />
    </Drawing>
  )
}

/** Two people hold up one big page. The block on it turns blue when the choice is made. */
function TeamDrawing() {
  return (
    <Drawing box={[236, 162]} className="h-[81px] w-[118px]">
      <path d="M34 126c0-28 14-34 46-34s46 6 46 34Z" style={solid} />
      <path d="M108 126c0-28 14-34 45-34s46 6 46 34Z" style={skin} />
      <path d="M112 108h84M110 118h88" />
      <g transform="translate(-123 -2)">
        <g className="origin-[200px_96px] group-has-checked:animate-[paper-nod_900ms_var(--motion-in-out)_120ms]">
          <path d="M191 88v13c6 6 14 6 20 0V86" style={skin} />
          <circle cx={222} cy={60} r={6} style={skin} />
          <path d="M184 42c0-14 37-14 37 2 1 14 1 26-4 36-6 9-22 9-28 0-5-9-6-24-5-38Z" style={skin} />
          <path d="M221 58c0 16-1 26-8 32-8 6-18 4-23-3-4-6-5-12-6-20 6 4 10 4 14 3 8-2 14 1 18-1 3-3 3-7 5-11Z" style={solid} />
          <path d="M196 78c3 2 7 2 9-1" stroke="var(--chalk)" />
          <path d="M182 46c-6-14 0-28 14-30 4-8 20-6 24 2 12 2 12 20 4 30-4-6-8-9-16-9-10 1-20-1-26 7Z" style={solid} />
          <g transform="translate(199 56) scale(-.95 .95)" strokeWidth={2.6}>
            <path d="M-9-7c1.6-2 4-2.4 6-1.4M4.5-8.5c2-1 4.4-.4 5.8 1.5M1.5-3c.6 3.6 2 6 3.6 8-1 1.4-2.4 1.6-4 1.2" />
            <circle cx={-6} r={1.9} fill="var(--draw)" stroke="none" />
            <circle cx={6.5} r={1.9} fill="var(--draw)" stroke="none" />
          </g>
        </g>
      </g>
      <g transform="translate(110 -2)">
        <g className="origin-[36px_96px] group-has-checked:animate-[paper-nod_900ms_var(--motion-in-out)]">
          <path d="M18 66C6 58 10 22 38 20c24-2 32 20 26 34-2 8 2 14-2 22-4 12 2 18-6 24-10 8-36 6-42-4-6-8 0-18 4-30Z" style={solid} />
          <path d="M30 92v10c5 5 13 5 18 0V88" style={skin} />
          <path d="M24 56c10-2 20-8 24-16 3 6 8 10 14 12 2 14 1 24-5 33-6 7-20 7-26-1-6-8-8-18-7-28Z" style={skin} />
          <Face x={44} y={62} size={0.95} late={1.3} />
        </g>
      </g>
      <rect x={16} y={98} width={204} height={62} rx={5} style={skin} />
      <rect x={28} y={109} width={44} height={11} rx={2} style={solid} />
      <path d="M28 132h52M28 146h38M168 113h38M168 125h24" />
      <g className="origin-[124px_128px] group-has-checked:animate-[paper-place_700ms_var(--motion-out)]">
        <rect x={98} y={109} width={52} height={40} rx={3} className="fill-(--skin) transition-[fill] duration-300 group-has-checked:fill-(--sky)" />
      </g>
      <path d="m168 142 6 6 11-13" className="stroke-(--red)" strokeWidth={4} />
      <path d="M34 106v-9c0-8 20-8 20 0v9Z" style={skin} />
      <path d="M182 106v-9c0-8 20-8 20 0v9Z" style={skin} />
      <path d="M44 98v7M192 98v7" strokeWidth={2.4} />
    </Drawing>
  )
}

/** Someone with the week in their hands. A tick lands on it. */
function CalendarDrawing() {
  return (
    <Drawing box={[152, 166]} className="h-[83px] w-[76px]">
      <path d="M24 162c0-34 14-58 48-62 34 2 50 24 50 62" style={solid} />
      <path d="M62 84v16c5 9 17 9 22 0V84" style={skin} />
      <path d="M56 100c8 12 26 12 34 0l5 5c-10 17-34 17-44 0Z" style={skin} />
      <g className="origin-[74px_96px] group-has-checked:animate-[paper-nod_900ms_var(--motion-in-out)]">
        <path d="M60 16c-3-14 24-18 26-4 3 10-24 16-26 4Z" style={solid} />
        <circle cx={48} cy={63} r={6.5} style={skin} />
        <circle cx={98} cy={63} r={6.5} style={skin} />
        <path d="M52 46c2-20 42-20 43 0 2 14 0 26-5 34-7 11-25 11-32 0-5-9-7-22-6-34Z" style={skin} />
        <path d="M49 58c-10-22 4-38 24-38 22 0 34 16 25 38-2-9-6-14-13-17-6 5-22 6-26 0-6 4-9 9-10 17Z" style={solid} />
        <g strokeWidth={2.4}>
          <circle cx={64} cy={62} r={8} />
          <circle cx={84} cy={62} r={8} />
          <path d="M72 61c1-1.5 3-1.5 4 0M56 60l-5-2M92 60l5-2" />
        </g>
        <g className="[transform-box:fill-box] origin-center animate-[paper-blink_5s_infinite_.7s]" fill="var(--draw)" stroke="none">
          <circle cx={64} cy={64} r={2} />
          <circle cx={84} cy={64} r={2} />
        </g>
        <path d="M74 66c1 3 2 5 4 7-1 1.3-2.5 1.5-4 1M70 81c2.4 1.8 5.6 1.8 7.6-.2" strokeWidth={2.4} />
      </g>
      <rect x={42} y={114} width={64} height={48} rx={5} style={skin} />
      <path d="M47 114h54c3 0 5 2 5 5v7H42v-7c0-3 2-5 5-5Z" className="fill-(--sun)" />
      <path d="M58 109v9M90 109v9" />
      <g fill="var(--draw)" stroke="none">
        {[[55, 137], [68, 137], [81, 137], [94, 137], [55, 150], [68, 150], [81, 150], [94, 150]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} />
        ))}
      </g>
      <path
        d="m62 143 10 10 22-24"
        strokeWidth={5}
        className="stroke-(--red) transition-[stroke-dashoffset] duration-500 [stroke-dasharray:48] [stroke-dashoffset:48] group-has-checked:[stroke-dashoffset:0] motion-reduce:transition-none"
        strokeLinecap="butt"
      />
      <Limb d="M29 124c-8 16-6 26 6 27" width={17} dark />
      <Limb d="M119 124c8 16 6 26-6 27" width={17} dark />
      <Limb d="M37 150c3 0 5-1 8-2" width={12} />
      <Limb d="M111 150c-3 0-5-1-8-2" width={12} />
    </Drawing>
  )
}

/** Someone with an armful of books. The apple on top hops. */
function BooksDrawing() {
  return (
    <Drawing box={[160, 166]} className="h-[83px] w-20">
      <path d="M24 164c0-38 14-62 54-66 42 2 58 28 58 66" style={skin} />
      <path d="M50 104v20M108 104v20" strokeWidth={9} />
      <path d="M50 106v18M108 106v18" stroke="var(--sun)" strokeWidth={4} />
      <path d="M67 82v18c6 7 18 7 24 0V82" style={skin} />
      <path d="M62 98c8 10 26 10 34 0" />
      <g className="origin-[80px_92px] group-has-checked:animate-[paper-nod_900ms_var(--motion-in-out)]">
        <circle cx={54} cy={60} r={7} style={skin} />
        <circle cx={104} cy={60} r={7} style={skin} />
        <path d="M58 40c4-16 40-16 43 0 2 14 1 28-4 38-7 11-26 11-34 0-6-10-7-24-5-38Z" style={skin} />
        <path d="M55 54C45 48 48 30 57 28 56 14 72 8 81 14c7-10 24-4 24 7 10 4 10 20 0 32-1-8-3-12-6-15-6 3-11 1-14-2-5 5-12 5-16 2-6 3-12 6-14 16Z" style={solid} />
        <Face x={79} y={59} size={1.05} late={2.4} />
      </g>
      <path d="M38 118h78v15H38ZM46 133h74v15H46ZM34 148h80v15H34Z" style={skin} />
      <path d="M46 133h16v15H46Z" style={solid} />
      <path d="M50 118v15M56 118v15M102 148v15" />
      <path d="M78 141h30M46 155.5h36" strokeWidth={2.4} />
      <g className="group-has-checked:animate-[paper-hop_620ms_var(--motion-out)]">
        <path d="M83 100c6-4 14 0 13 7-1 6-5 10-8 10-2 0-3-1-5-1s-3 1-5 1c-4 0-8-5-8-11 0-7 7-10 13-6Z" className="fill-(--red)" />
        <path d="M83 100c0-4 1-7 4-9" />
      </g>
      <Limb d="M37 160c4 1 8 0 11-3" width={12} />
      <Limb d="M30 128c-9 20-7 30 7 32" width={17} />
      <Limb d="M120 160c-4 1-8 0-11-3" width={12} />
      <Limb d="M129 128c8 20 6 30-9 32" width={17} />
    </Drawing>
  )
}

/** Three friends, arm in arm. */
function FriendsDrawing() {
  return (
    <Drawing box={[178, 116]} line={2.8} className="h-[58px] w-[89px]">
      <path d="M4 114c1-26 10-40 30-42 20 1 28 14 30 42" style={skin} />
      <path d="M8 104h52M10 94h48M16 84h36" strokeWidth={2.4} />
      <path d="M116 114c1-24 8-38 28-40 20 1 30 14 30 40" style={skin} />
      <path d="M56 114c-1-30 8-46 32-48 24 1 34 18 33 48" style={solid} />
      <path d="M80 56v12c4 5 12 5 16 0V56" style={skin} />
      <path d="M28 66v9c3 4 9 4 12 0v-9M138 66v10c4 4 9 4 12 0V66" style={skin} />
      <path d="M20 62C4 66 4 38 16 24c12-13 34-6 36 9 2 12 6 20 0 27-6 4-26 6-32 2Z" style={solid} />
      <path d="M24 40c8-1 14-5 17-11 2 5 5 7 9 9 1 9 0 17-4 23-5 6-14 6-18-1-3-6-4-12-4-20Z" style={skin} />
      <Face x={38} y={45} size={0.72} late={0.6} />
      <circle cx={71} cy={36} r={4.5} style={skin} />
      <circle cx={105} cy={36} r={4.5} style={skin} />
      <path d="M74 22c2-13 28-13 29 0 1 11 0 20-3 27-5 8-18 8-23 0-3-8-4-17-3-27Z" style={skin} />
      <path d="M73 30C68 14 74 4 84 6c4-6 18-3 18 3 6 4 5 14 1 21-1-6-3-9-6-11-6 2-14 2-19 0-3 2-4 6-5 11Z" style={solid} />
      <Face x={88} y={35} size={0.74} late={1.9} />
      <path d="M126 56c-8-2-10-14-3-19-3-9 5-17 13-15 5-8 19-6 22 2 9 0 13 10 8 17 5 8 0 17-8 16Z" style={solid} />
      <path d="M131 42c6 1 10-1 12-5 3 4 9 6 14 5 1 9 0 15-4 20-5 6-14 5-18-1-3-6-4-12-4-19Z" style={skin} />
      <Face x={144} y={47} size={0.7} look={-1} late={3.1} />
      <Limb d="M60 82c-9-8-20-9-30-2" width={12} line={2.6} dark />
      <Limb d="M27 82c-3 1-4 4-4 6" width={9} line={2.6} />
      <Limb d="M117 82c9-8 20-8 30 0" width={12} line={2.6} dark />
      <Limb d="M150 84c3 1 4 4 4 6" width={9} line={2.6} />
    </Drawing>
  )
}

/** One person with music on and a cup. */
function AloneDrawing() {
  return (
    <Drawing box={[128, 120]} line={2.8} className="h-[60px] w-16">
      <path d="M14 118c0-30 14-46 46-48 34 2 48 18 48 48" style={skin} />
      <path d="M50 60v12c5 6 15 6 20 0V60" style={skin} />
      <path d="M44 74c8 11 24 11 32 0" />
      <path d="M28 52c-8-26 8-44 32-44s42 18 32 44c-2 10-2 16 2 22-10 4-18-2-20-12H46c-2 10-10 16-20 12 5-6 4-12 2-22Z" style={solid} />
      <path d="M38 34c12 1 24-4 30-12 4 7 9 11 15 12 1 14 0 24-6 31-8 9-25 8-32-1-6-8-8-18-7-30Z" style={skin} />
      <Face x={60} y={43} size={0.95} shut />
      <path d="M30 44C28 6 92 6 90 44" stroke="var(--skin)" strokeWidth={8} />
      <path d="M31 42C30 8 90 8 89 42" strokeWidth={4} />
      <rect x={24} y={36} width={12} height={22} rx={6} fill="var(--sky)" />
      <rect x={84} y={36} width={12} height={22} rx={6} fill="var(--sky)" />
      <path d="M36 118c0-10 2-18 6-24M86 118c0-10-2-18-4-22" />
      <path d="M50 92h22v16c0 5-3 8-7 8h-8c-4 0-7-3-7-8Z" style={skin} />
      <Limb d="M46 106c2-3 5-5 9-5" width={10} line={2.6} />
      <Limb d="M76 106c-2-3-5-5-9-5" width={10} line={2.6} />
      <path d="M57 86c-3-4 2-5 0-9M65 86c-3-4 2-5 0-9" strokeWidth={2.2} />
    </Drawing>
  )
}

/** A laptop with a page on it, and a cat that sleeps on the warm edge. */
function LaptopDrawing({ className }: { className?: string }) {
  return (
    <Drawing box={[226, 154]} className={className}>
      <path d="M128 40c14-2 18 10 12 26" strokeWidth={9} />
      <rect x={44} y={42} width={124} height={82} rx={7} style={skin} />
      <rect x={56} y={54} width={46} height={12} rx={2} style={solid} />
      <path d="M56 78h40M56 90h46M56 102h30" />
      <rect x={114} y={54} width={42} height={26} rx={3} className="fill-(--sky)" />
      <rect x={114} y={88} width={42} height={22} rx={3} className="fill-(--sun)" />
      <path d="M44 124h124l16 27H28Z" style={skin} />
      <path d="M52 133h108M92 143h28" />
      <g transform="translate(72 -141) scale(1.2)">
        <path d="M4 152c0-14 8-20 18-19 26-6 32 6 32 19Z" style={solid} />
        <path d="M2 151c0-11 7-17 16-17s16 6 16 17ZM6 138l-2-11 9 6M22 133l6-9 3 12" style={skin} />
        <path d="M9 144c1.5 1.6 3.5 1.6 5 0M21 144c1.5 1.6 3.5 1.6 5 0" strokeWidth={2.2} />
      </g>
      <path d="M206 130c-2-18-10-26-18-28-2 14 4 24 18 28 0-24 2-36 8-44 8 14 4 30-8 44 6-14 12-18 20-18-2 12-8 18-20 18Z" style={solid} />
      <path d="M194 130h24l-3 20h-18Z" style={skin} />
      <path d="M2 151.5h222" />
    </Drawing>
  )
}

/** The big one: someone who keeps many things in the air. One of them jumps each time an interest is picked. */
function JugglerDrawing({ picks, className }: { picks: number; className?: string }) {
  /* A new key starts the jump again. The rest keep drifting. */
  const thing = (at: number, drift: string) => {
    const jumps = picks > 0 && picks % 6 === at
    return { key: jumps ? `jump-${picks}` : "drift", className: cn("[transform-box:fill-box] origin-center", jumps ? "animate-[paper-pop_560ms_var(--motion-out)]" : drift) }
  }
  const things = [
    /* a flower */
    <>
      <path d="M0-50a19 19 0 0 1 16 28A19 19 0 0 1 47-15 19 19 0 0 1 28 14 19 19 0 0 1 29 40 19 19 0 0 1 0 31 19 19 0 0 1-29 40 19 19 0 0 1-28 14 19 19 0 0 1-47-15 19 19 0 0 1-16-22 19 19 0 0 1 0-50Z" className="fill-(--sun)" />
      <circle r={14} style={skin} />
    </>,
    /* a letter */
    <>
      <path d="M-52-34H52V34H-52Z" style={skin} />
      <path d="m-52-34 44 38c5 4 11 4 16 0l44-38" className="fill-(--red)" />
    </>,
    /* a clock */
    <>
      <circle r={44} className="fill-(--sky)" />
      <circle r={29} style={skin} />
      <path d="M0-16V0l11 8" />
    </>,
    /* a paper plane */
    <>
      <path d="M-46 4 48-38 22 42-6 20Z" style={skin} />
      <path d="M48-38-6 20l-4 26 16-17" style={skin} />
    </>,
    /* a page */
    <>
      <path d="M-34-46h46l24 24v68h-70Z" style={skin} />
      <path d="M12-46v24h24M-18-14h16M-18 6h36M-18 26h28" />
    </>,
    /* a planet */
    <>
      <circle r={32} className="fill-(--red)" />
      <path d="M-29-13c-20 10-32 20-29 27 6 12 40 6 72-10s50-32 44-42c-4-7-16-7-32-2" />
    </>,
  ]
  const places = ["translate(92 322) scale(1.15)", "translate(166 164) scale(1.2) rotate(-14)", "translate(332 76) scale(1.25)", "translate(490 158) scale(1.25)", "translate(560 322) scale(1.1) rotate(10)", "translate(332 226) scale(1.1)"]
  const drifts = [
    "animate-[paper-turn_24s_linear_infinite]",
    "animate-[paper-bob_7s_ease-in-out_infinite]",
    "animate-[paper-bob_9s_ease-in-out_infinite_-3s]",
    "animate-[paper-bob_6s_ease-in-out_infinite_-2s]",
    "animate-[paper-bob_8s_ease-in-out_infinite_-5s]",
    "animate-[paper-bob_10s_ease-in-out_infinite_-1s]",
  ]
  return (
    <Drawing box={[612, 657]} line={7} className={className}>
      {/* arms, the second one mirrored */}
      {["", "translate(664 0) scale(-1 1)"].map((side) => (
        <g key={side} transform={side}>
          <path d="M84 492c-12-22-14-46-5-55 9-6 15 5 17 19 0-19 2-32 11-34 11 0 11 15 11 32 2-15 6-25 15-23 9 4 7 21 2 36 6-9 15-13 21-6 4 9-8 27-23 37Z" style={skin} />
          <path d="M228 588C152 648 104 600 112 506" strokeWidth={74} />
          <path d="M228 588C152 648 104 600 112 506" strokeWidth={60} className="stroke-(--red)" />
          <path d="M80 526l66 4" />
        </g>
      ))}
      {/* sweater and neck */}
      <path d="M190 662c0-74 20-114 64-128h156c44 14 64 54 64 128Z" className="fill-(--red)" />
      <path d="M300 500v40c14 20 50 20 64 0v-40" style={skin} />
      <path d="M286 532c18 34 74 34 92 0" />
      <path d="M212 636h240M206 652h252" strokeWidth={5} />
      {/* head, hair and hat */}
      <path d="M262 424c-14 34-12 62 4 78 14-18 16-46 14-78ZM402 424c14 34 12 62-4 78-14-18-16-46-14-78Z" style={solid} />
      <path d="M272 412h120c2 38 0 62-13 84-21 30-73 30-94 0-13-22-15-46-13-84Z" style={skin} />
      <g>
        <path d="M292 438c7-8 17-10 26-5M346 433c9-5 19-3 26 5" />
        <g className="[transform-box:fill-box] origin-center animate-[paper-blink_5s_infinite]" fill="var(--draw)" stroke="none">
          <circle cx={307} cy={455} r={6} />
          <circle cx={359} cy={455} r={6} />
        </g>
        <path d="M334 452c2 11 6 18 12 24-4 5-10 6-15 4M312 494c11 10 29 10 40 0" />
      </g>
      <circle cx={332} cy={328} r={17} style={skin} />
      <path d="M266 408c-4-86 136-86 132 0Z" className="fill-(--sun)" />
      <rect x={252} y={396} width={160} height={30} rx={15} style={skin} />
      <path d="M286 403v16M318 403v16M350 403v16M382 403v16" strokeWidth={5} />
      {/* the way the things go */}
      <path d="M62 232c5-14 11-25 19-35M236 88c8-6 16-10 25-14M404 76c9 4 17 9 25 15M572 214c7 10 12 20 16 32" strokeWidth={5} />
      {things.map((drawing, at) => {
        const { key, className } = thing(at, drifts[at])
        return (
          <g key={at} transform={places[at]}>
            <g key={key} className={className}>
              {drawing}
            </g>
          </g>
        )
      })}
    </Drawing>
  )
}

/** The face in the circle before there is a photo. */
function FaceDrawing({ className }: { className?: string }) {
  return (
    <Drawing box={[96, 96]} line={3} className={className}>
      <path d="M12 96c2-14 14-20 36-20s34 6 36 20Z" style={solid} />
      <path d="M40 66v14c4 6 12 6 16 0V66" style={skin} />
      <path d="M31 32c2-16 34-16 36 0 2 14 0 24-4 31-6 9-22 9-28 0-4-7-6-17-4-31Z" style={skin} />
      <path d="M29 44C18 26 30 8 46 10c12-6 30 6 24 34-3-8-6-12-12-16-10 6-20 4-22 2-4 4-6 8-7 14Z" style={solid} />
      <Face x={49} y={46} size={0.9} />
    </Drawing>
  )
}

/* ---- The flow ---- */

type PaperOnboardingActions = {
  onProfile?: (profile: { name: string; photo: File | null; news: boolean }) => SaveAnswer
  onUse?: (use: string) => SaveAnswer
  onCompany?: (company: string) => SaveAnswer
  onInterests?: (interests: string[]) => SaveAnswer
  /** Makes the workspace. Answer `{ error }` when the name is taken and it shows under the field. */
  onWorkspace?: (workspace: { name: string; icon: string }) => SaveAnswer
  onInvite?: (invite: { emails: string[]; openToDomain: boolean }) => SaveAnswer
  /** Answers the link to copy. Without it there is no link button. */
  onInviteLink?: () => string | Promise<string>
  /** `payment` comes with "trial" only. */
  onPlan?: (plan: "trial" | "free", payment?: PaperPayment) => SaveAnswer
  /** Starts the download. Without it the step about the app is left out. */
  onGetApp?: () => SaveAnswer
  /** The last save, with everything they answered. It waits for this before it says all is ready. */
  onFinish?: (answers: PaperOnboardingAnswers) => SaveAnswer
}

export type PaperOnboardingScreenProps = PaperOnboardingActions & {
  appName?: string
  logo?: React.ReactNode
  defaultStep?: PaperOnboardingStep
  defaultAnswers?: Partial<PaperOnboardingAnswers>
  uses?: PaperUse[]
  companies?: PaperCompany[]
  interests?: PaperInterest[]
  workspaceIcons?: PaperWorkspaceIcon[]
  appPoints?: { text: string; icon?: React.ReactNode }[]
  /** Pass null to leave the step about the plan out. */
  trial?: PaperTrial | null
  /** Your payment provider's own fields, in place of the card fields here. */
  cardFields?: React.ReactNode
  countries?: string[]
  /** Their company's domain, such as "acme.com". With it they can let everyone there join. */
  domain?: string
  termsHref?: string
  privacyHref?: string
  languages?: { value: string; label: string }[]
  language?: string
  onLanguageChange?: (language: string) => void
  onStepChange?: (step: PaperOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** Draws "Cancel" at the top. */
  onCancel?: () => void
  onDone?: (answers: PaperOnboardingAnswers) => void
  className?: string
}

const EMPTY: PaperOnboardingAnswers = {
  name: "",
  photo: null,
  news: false,
  use: "",
  company: "",
  interests: [],
  workspace: { name: "", icon: "" },
  invites: [],
  openToDomain: false,
  plan: "",
}

/** The billing details they typed, without the card, so going back does not lose them. */
type Billing = { name: string; business: string; method: "card" | "invoice"; email: string; country: string; postcode: string }

/** What every step gets. `save` answers what went wrong, or nothing when the next step comes. */
type StepProps = {
  answers: PaperOnboardingAnswers
  change: (patch: Partial<PaperOnboardingAnswers>) => void
  save: (patch: Partial<PaperOnboardingAnswers>, run?: () => SaveAnswer) => Promise<string | undefined>
  busy: boolean
  /** False on the first step they see, so the page never takes the focus as it loads. */
  focus: boolean
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

/** Every step this person sees, in order. */
function pathFor(answers: PaperOnboardingAnswers, uses: PaperUse[], companies: PaperCompany[], has: { plan: boolean; app: boolean }) {
  const after = [...((uses.find((one) => one.value === answers.use) ?? uses[0])?.steps ?? [])]
  if (companies.find((one) => one.value === answers.company)?.invite && after.includes("company") && !after.includes("invite")) {
    const app = after.indexOf("app")
    after.splice(app < 0 ? after.length : app, 0, "invite")
  }
  return (["profile", "use", ...after] as PaperOnboardingStep[]).filter((step) => (step !== "plan" || has.plan) && (step !== "app" || has.app))
}

export function PaperOnboardingScreen({
  appName = "Plain",
  logo,
  defaultStep = "profile",
  defaultAnswers,
  uses = USES,
  companies = COMPANIES,
  interests = INTERESTS,
  workspaceIcons = WORKSPACE_ICONS,
  appPoints = APP_POINTS,
  trial = TRIAL,
  cardFields,
  countries = COUNTRIES,
  domain,
  termsHref,
  privacyHref,
  languages,
  language,
  onLanguageChange,
  onStepChange,
  history = true,
  onCancel,
  onDone,
  onProfile,
  onUse,
  onCompany,
  onInterests,
  onWorkspace,
  onInvite,
  onInviteLink,
  onPlan,
  onGetApp,
  onFinish,
  className,
}: PaperOnboardingScreenProps) {
  const [saving, setSaving] = React.useState(false)
  const [covered, setCover] = React.useState<"" | "working" | "ready">("")
  /* The app opens. The page waits under its cover, and works again when they come back. */
  const { busy: opening, finish, free } = useBusy()
  const busy = saving || opening !== null
  const cover = opening ? "ready" : covered
  const pressed = React.useRef<Element | null>(null)
  const [picks, setPicks] = React.useState(0)
  const [answers, setAnswers] = React.useState<PaperOnboardingAnswers>(() => {
    const start = { ...EMPTY, ...defaultAnswers }
    /* Started in the middle, it takes the first use that has this step. */
    if (!start.use && defaultStep !== "profile" && defaultStep !== "use") start.use = uses.find((one) => one.steps.includes(defaultStep))?.value ?? ""
    return start
  })
  const [photo, setPhoto] = React.useState("")
  const [billing, setBilling] = React.useState<Billing>({ name: "", business: "", method: "card", email: "", country: countries.includes("United States") ? "United States" : (countries[0] ?? ""), postcode: "" })
  const flow = useFlow(defaultStep, onStepChange, { history, about: [JSON.stringify([answers, billing]), answers.photo], name: "paper-onboarding" })
  /* The old step leaves first. */
  const { step, from, moved, leaving, visit: drawn } = useDrawn(flow, LEAVE, () => {
    free()
    /* In the same turn as the new step, which can't take the focus under the cover. */
    setSaving(false)
    setCover("")
  })
  /* Nothing may happen after the step or the screen is gone. */
  const visit = useVisit(() => {
    setSaving(false)
    setCover("")
  }, drawn)
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  /* What was finished, so coming back and pressing again opens the app and does not finish twice. The photo is a file, which has no text to compare. */
  const over = React.useRef<{ text: string; photo: unknown } | null>(null)

  const has = { plan: Boolean(trial), app: Boolean(onGetApp) }
  const path = pathFor(answers, uses, companies, has)
  const at = Math.max(0, path.indexOf(step))

  /* Under the cover nothing keeps the focus. The button they pressed gets it back, to try again. */
  React.useEffect(() => {
    if (busy || cover) return
    if (document.activeElement === document.body && pressed.current instanceof HTMLElement) pressed.current.focus()
    pressed.current = null
  }, [busy, cover])

  async function save(patch: Partial<PaperOnboardingAnswers>, run?: () => SaveAnswer) {
    if (busy || leaving) return
    pressed.current = document.activeElement
    const now = { ...answers, ...patch }
    const steps = pathFor(now, uses, companies, has)
    const next = steps[steps.indexOf(step) + 1]
    setAnswers(now)
    setSaving(true)
    const makes = step === "workspace" && Boolean(run)
    if (makes) setCover("working")
    const isHere = visit()
    const saved = run ? await attempt(run, "That did not save. Check your connection and try again.") : { ok: true as const }
    if (!isHere()) return
    if (saved.ok && next) {
      flow.go(next)
      return
    }
    let message = saved.ok ? "" : saved.message
    if (saved.ok) {
      const all = finished(now, steps)
      const answered = JSON.stringify(all)
      if (onFinish && !(over.current?.text === answered && over.current.photo === all.photo)) {
        setCover("working")
        const done = await attempt(() => onFinish(all), "We could not finish setting up. Try again.")
        if (done.ok) over.current = { text: answered, photo: all.photo }
        if (!isHere()) return
        if (!done.ok) message = done.message
      }
      if (!message) {
        setCover("ready")
        await wait(1100)
        if (!isHere()) return
        setCover("")
        setSaving(false)
        finish()
        onDone?.(all)
        return
      }
    }
    setCover("")
    setSaving(false)
    return message
  }

  /* What is being saved stays as it was sent. */
  const change = (patch: Partial<PaperOnboardingAnswers>) => {
    if (!busy && !leaving) setAnswers((now) => ({ ...now, ...patch }))
  }
  const props: StepProps = { answers, change, save, busy, focus: moved }
  const steps: Record<PaperOnboardingStep, () => React.ReactNode> = {
    profile: () => <ProfileStep {...props} appName={appName} photo={photo} onPhoto={setPhoto} termsHref={termsHref} privacyHref={privacyHref} onProfile={onProfile} />,
    use: () => <UseStep {...props} appName={appName} uses={uses} onUse={onUse} />,
    company: () => <CompanyStep {...props} companies={companies} onCompany={onCompany} />,
    interests: () => <InterestsStep {...props} interests={interests} onPick={() => setPicks(picks + 1)} onInterests={onInterests} />,
    workspace: () => <WorkspaceStep {...props} icons={workspaceIcons} onWorkspace={onWorkspace && ((details) => once("workspace", JSON.stringify(details), () => onWorkspace(details)))} />,
    invite: () => <InviteStep {...props} domain={answers.company ? undefined : domain} onInvite={onInvite && ((invite) => once("invite", JSON.stringify(invite), () => onInvite(invite)))} onInviteLink={onInviteLink} />,
    plan: () => trial && <PlanStep {...props} trial={trial} billing={billing} onBilling={(patch) => setBilling({ ...billing, ...patch })} cardFields={cardFields} countries={countries} onPlan={onPlan && ((plan, payment) => once("plan", plan, () => onPlan(plan, payment)))} />,
    app: () => <AppStep {...props} appName={appName} logo={logo} points={appPoints} onGetApp={onGetApp} />,
  }
  const juggles = step === "interests"
  const shift = path.indexOf(flow.step) < path.indexOf(leaving ? step : (from ?? step))

  return (
    <div data-density="comfortable" className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-clip bg-page text-[14px] leading-5 text-ink [--slide:22px] rtl:[--slide:-22px]", className)}>
      <style>{MOTION}</style>
      <div role="progressbar" aria-label="Setup" aria-valuemin={0} aria-valuemax={path.length} aria-valuenow={at + 1} aria-valuetext={`Step ${at + 1} of ${path.length}`} className="absolute inset-x-0 top-0 h-1 bg-(--track)">
        <div className="h-full rounded-e-full bg-ink transition-[width] duration-500 ease-plain motion-reduce:transition-none" style={{ width: `${((at + 1) / path.length) * 100}%` }} />
      </div>
      <p aria-live="polite" className="sr-only">
        {moved && `Step ${at + 1} of ${path.length}`}
      </p>

      <header inert={Boolean(cover)} className="flex h-[68px] shrink-0 items-center gap-[15px] ps-5 pe-5">
        {at > 0 ? (
          <button
            type="button"
            aria-label="Back"
            disabled={busy || leaving}
            className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-[4px] text-ink-2 hover:bg-hover hover:text-ink focus-ring max-sm:size-10 max-sm:-ms-1.5"
            onClick={() => flow.go(path[at - 1])}
          >
            <ChevronLeftIcon className="rtl:-scale-x-100" />
          </button>
        ) : (
          <span className="grid size-7 shrink-0 place-items-center text-[20px] leading-none max-sm:size-10 max-sm:-ms-1.5">
            {logo}
            <span className="sr-only">{appName}</span>
          </span>
        )}
        {languages && <Languages languages={languages} value={language} onChange={onLanguageChange} />}
        {onCancel && (
          <button type="button" className="ms-auto cursor-pointer rounded-[4px] px-[7px] py-1 text-ink-2 hover:bg-hover hover:text-ink focus-ring max-sm:py-2.5" onClick={onCancel}>
            Cancel
          </button>
        )}
      </header>

      <main className="relative z-1 flex flex-1 flex-col justify-center px-5 pt-3 pb-20" inert={leaving || Boolean(cover)}>
        <div
          key={drawn}
          className={cn(
            "motion-reduce:animate-none",
            leaving ? "animate-[paper-out_130ms_ease-in_both]" : moved && "animate-[paper-in_280ms_var(--motion-out)_both]"
          )}
          style={{ "--from": `calc(var(--slide) * ${shift ? -1 : 1})`, "--to": `calc(var(--slide) * ${shift ? 1 : -1})` } as React.CSSProperties}
        >
          {steps[step]()}
        </div>
      </main>

      {/* The one in the corner has room from 1024px up, on a window tall enough. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute start-11 bottom-1.5 hidden h-[170px] w-[100px] transition-[translate,opacity] duration-(--motion-slow) ease-plain motion-reduce:transition-none lg:[@media(min-height:720px)]:block",
          juggles && "translate-y-6 opacity-0"
        )}
      >
        <Host wave={step} className="size-full" />
      </div>
      {juggles && (
        <JugglerDrawing
          picks={picks}
          className={cn(
            "pointer-events-none absolute end-0 bottom-0 hidden h-auto max-h-[calc(100dvh-72px)] w-[42.5vw] motion-reduce:animate-none lg:block",
            leaving ? "animate-[paper-fade_130ms_ease-in_reverse_both]" : "animate-[paper-rise_420ms_var(--motion-out)_both] origin-bottom"
          )}
        />
      )}

      {cover && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-overlay animate-[paper-fade_180ms_ease-out_both] motion-reduce:animate-none">
          <Wait ready={cover === "ready"} />
        </div>
      )}
    </div>
  )
}

/** The box on the cover. It takes the focus while the page under it is out of reach, so it is read out. */
function Wait({ ready }: { ready: boolean }) {
  const box = React.useRef<HTMLParagraphElement>(null)
  React.useEffect(() => box.current?.focus(), [])
  return (
    <p ref={box} tabIndex={-1} role="status" className="flex h-[59px] min-w-[180px] items-center justify-center gap-2.5 rounded-[5px] bg-surface px-6 text-[14px] text-ink outline-none">
      {ready ? <CheckIcon key="ready" play="mount" className="text-ok" /> : <Spinner role="presentation" aria-hidden className="text-ink-2 [animation-duration:1.2s]" />}
      {ready ? "All set" : "Setting things up"}
    </p>
  )
}

/** What the app gets: trimmed, and only what the steps they saw asked for. */
function finished(answers: PaperOnboardingAnswers, steps: PaperOnboardingStep[]): PaperOnboardingAnswers {
  const saw = (step: PaperOnboardingStep) => steps.includes(step)
  return {
    ...answers,
    company: saw("company") ? answers.company : "",
    interests: saw("interests") ? answers.interests : [],
    workspace: saw("workspace") ? answers.workspace : EMPTY.workspace,
    invites: saw("invite") ? answers.invites.filter(Boolean) : [],
    openToDomain: saw("invite") && answers.openToDomain,
    plan: saw("plan") ? answers.plan : "",
  }
}

/* ---- The steps ---- */

function ProfileStep({
  answers,
  change,
  save,
  busy,
  focus,
  appName,
  photo,
  onPhoto,
  termsHref,
  privacyHref,
  onProfile,
}: StepProps & { appName: string; photo: string; onPhoto: (url: string) => void } & Pick<PaperOnboardingScreenProps, "termsHref" | "privacyHref" | "onProfile">) {
  const [wrong, setWrong] = React.useState<{ photo?: string; name?: string; save?: string }>({})
  const file = React.useRef<HTMLInputElement>(null)
  const add = React.useRef<HTMLButtonElement>(null)
  const name = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  function pick(chosen: File | undefined) {
    if (!chosen) return
    if (!chosen.type.startsWith("image/")) return setWrong({ ...wrong, photo: "That file is not a picture. Use a JPG or a PNG." })
    if (chosen.size > PHOTO_MB * 1024 * 1024) return setWrong({ ...wrong, photo: `That picture is over ${PHOTO_MB} MB. Pick a smaller one.` })
    const reader = new FileReader()
    reader.onload = () => onPhoto(String(reader.result))
    reader.readAsDataURL(chosen)
    change({ photo: chosen })
    setWrong({ ...wrong, photo: "" })
  }

  return (
    <form
      noValidate
      className="mx-auto flex w-full max-w-[456px] flex-col items-center sm:pb-[16.5vh]"
      onSubmit={async (event) => {
        event.preventDefault()
        const profile = { name: answers.name.trim(), photo: answers.photo, news: answers.news }
        if (!profile.name) {
          setWrong({ name: "Enter your name" })
          return name.current?.focus()
        }
        setWrong({})
        const problem = await save(profile, onProfile && (() => onProfile(profile)))
        if (problem) setWrong({ save: problem })
      }}
    >
      <SmallTitle focus={focus} text={`This is how others see you in ${appName}`}>
        Tell us who you are
      </SmallTitle>
      <input ref={file} type="file" accept="image/*" tabIndex={-1} aria-hidden className="hidden" onChange={(event) => { pick(event.target.files?.[0]); event.target.value = "" }} />
      <div className="mt-[65px] grid size-[60px] place-items-end justify-center overflow-hidden rounded-full bg-(--plate) max-sm:mt-10">
        {/* The photo is a data URL from their own disk, so an image service has nothing to do. */}
        {photo ? <span role="img" aria-label="Your photo" className="size-full bg-cover bg-center" style={{ backgroundImage: `url(${photo})` }} /> : <FaceDrawing className="size-[48px]" />}
      </div>
      <div className="mt-[11px] flex items-center gap-1">
        <button ref={add} type="button" aria-describedby={wrong.photo ? `${id}-photo` : undefined} className={cn(quiet, "gap-1.5")} onClick={() => file.current?.click()}>
          <ImageIcon />
          {photo ? "Change photo" : "Add a photo"}
        </button>
        {photo && (
          <button type="button" className={quiet} onClick={() => { onPhoto(""); change({ photo: null }); add.current?.focus() }}>
            Remove
          </button>
        )}
      </div>
      <Problem id={`${id}-photo`}>{wrong.photo}</Problem>
      <div className="w-full max-w-[288px]">
        <TextField
          ref={name}
          className="mt-[35px]"
          inputClassName="mt-1 h-[31px] rounded-[6px]"
          label="Your name"
          name="name"
          autoComplete="name"
          placeholder="Such as Sam Reyes"
          value={answers.name}
          error={wrong.name}
          onChange={(event) => { change({ name: event.target.value }); setWrong({ ...wrong, name: "" }) }}
        />
        <Go ready={Boolean(answers.name.trim())} busy={busy} className="mt-[70px] h-[31px] w-full rounded-[6px] max-sm:mt-6">
          Continue
        </Go>
        <Problem className="text-center">{wrong.save}</Problem>
      </div>
      <Tick className="mt-3 text-[12px] leading-[15px]" checked={answers.news} onChange={(news) => change({ news })}>
        Email me tips and news about {appName}
      </Tick>
      {(termsHref || privacyHref) && (
        <p className="mt-[46px] text-center text-[12px] leading-[15px] text-ink-2">
          By going on you accept the {termsHref && <a href={termsHref} className={legal}>terms of use</a>}
          {termsHref && privacyHref && " and the "}
          {privacyHref && <a href={privacyHref} className={legal}>privacy policy</a>}.
        </p>
      )}
    </form>
  )
}

function UseStep({ answers, change, save, busy, focus, appName, uses, onUse }: StepProps & { appName: string; uses: PaperUse[] } & Pick<PaperOnboardingActions, "onUse">) {
  const [problem, setProblem] = React.useState("")
  const first = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  return (
    <form
      noValidate
      className="mx-auto w-full max-w-[740px] sm:pb-[34px]"
      onSubmit={async (event) => {
        event.preventDefault()
        if (!answers.use) {
          setProblem("Pick one to go on")
          return first.current?.focus()
        }
        setProblem("")
        setProblem((await save({}, onUse && (() => onUse(answers.use)))) ?? "")
      }}
    >
      <Title focus={focus} gap="mt-1" id={`${id}-title`} text="Your first pages will fit what you pick.">
        What will you use {appName} for?
      </Title>
      <fieldset aria-labelledby={`${id}-title`} aria-describedby={problem ? `${id}-problem` : undefined} className="mt-[54px] grid gap-3 max-sm:mt-7 sm:grid-cols-3 sm:gap-[22px]">
        {uses.map((one, n) => (
          <label
            key={one.value}
            className="group relative flex cursor-pointer items-center gap-4 rounded-[5px] border border-line bg-(--tile) p-4 pe-12 transition-[background-color,box-shadow,border-color] duration-(--motion-base) hover:bg-surface has-focus-visible:focus-outline has-checked:border-brand has-checked:bg-surface has-checked:shadow-[inset_0_0_0_1px_var(--brand),0_6px_20px_-8px_rgb(15_15_15/0.16)] motion-reduce:transition-none sm:h-[282px] sm:flex-col sm:gap-0 sm:px-4 sm:pt-[49px] sm:pb-0"
          >
            <span className="grid shrink-0 place-items-center max-sm:w-[84px] max-sm:[&_svg]:h-[58px] max-sm:[&_svg]:w-auto sm:h-[83px] sm:place-items-end sm:justify-center">{one.art}</span>
            <span className="min-w-0 sm:mt-[26px] sm:text-center">
              <span className="block text-[18px] leading-[26px] font-semibold text-ink max-sm:text-[16px] max-sm:leading-5">{one.title}</span>
              <span className="mt-1 block text-[14px] leading-[18.5px] text-ink-2 sm:mt-[9px]">{one.text}</span>
            </span>
            <span className="absolute end-[13px] top-1/2 -translate-y-1/2 sm:top-[12px] sm:translate-y-0">
              <input
                ref={n ? undefined : first}
                type="radio"
                name={`${id}-use`}
                value={one.value}
                checked={answers.use === one.value}
                className="peer block size-[23px] cursor-pointer appearance-none rounded-full border border-(--edge) bg-field outline-none transition-[background-color,border-color] duration-(--motion-base) checked:border-brand checked:bg-brand"
                onChange={() => { change({ use: one.value }); setProblem("") }}
              />
              <Tock className="absolute inset-0 m-auto size-3.5 text-brand-ink peer-checked:[stroke-dashoffset:0]" />
            </span>
          </label>
        ))}
      </fieldset>
      <Go ready={Boolean(answers.use)} busy={busy} className="mx-auto mt-[43px] flex max-sm:mt-7">
        Continue
      </Go>
      <Problem id={`${id}-problem`} className="text-center">
        {problem}
      </Problem>
    </form>
  )
}

function CompanyStep({ answers, save, busy, focus, companies, onCompany }: StepProps & { companies: PaperCompany[] } & Pick<PaperOnboardingActions, "onCompany">) {
  const [problem, setProblem] = React.useState("")
  return (
    <div className="mx-auto flex max-w-[456px] flex-col items-center sm:pb-[17.8vh]">
      <SmallTitle focus={focus} text="You can ask people in at any time">
        Is anyone joining you?
      </SmallTitle>
      <div className="mt-[65px] flex w-full flex-wrap justify-center gap-[18px] max-sm:mt-8 max-sm:gap-3">
        {companies.map((one) => (
          <button
            key={one.value}
            type="button"
            aria-pressed={answers.company === one.value}
            aria-disabled={busy || undefined}
            className="group flex w-[165px] min-w-0 cursor-pointer flex-col items-center rounded-[12px] border border-line bg-(--tile) px-3 pb-5 text-center transition-[background-color,box-shadow,border-color,scale] duration-(--motion-base) hover:bg-surface focus-ring active:scale-(--motion-press) aria-disabled:cursor-default aria-pressed:border-brand aria-pressed:bg-surface aria-pressed:shadow-[inset_0_0_0_1px_var(--brand)] max-[360px]:w-full sm:h-[192px]"
            onClick={async () => setProblem((await save({ company: one.value }, onCompany && (() => onCompany(one.value)))) ?? "")}
          >
            <span className="mt-[18px] grid h-[61px] place-items-end justify-center">
              <span className="origin-bottom group-hover:animate-[paper-nod_700ms_var(--motion-in-out)] motion-reduce:animate-none!">{one.art}</span>
            </span>
            <span className="mt-[14px] text-[14px] leading-5 font-medium">{one.title}</span>
            <span className="mt-[2px] text-[13px] leading-[18.75px] text-ink-2">{one.text}</span>
          </button>
        ))}
      </div>
      <Problem>{problem}</Problem>
      {busy && <Spinner label="Saving" className="mt-6 text-ink-2 [animation-duration:1.2s]" />}
    </div>
  )
}

function InterestsStep({ answers, change, save, busy, focus, interests, onPick, onInterests }: StepProps & { interests: PaperInterest[]; onPick: () => void } & Pick<PaperOnboardingActions, "onInterests">) {
  const [problem, setProblem] = React.useState("")
  const first = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const on = answers.interests

  async function send(list: string[]) {
    setProblem("")
    setProblem((await save({ interests: list }, onInterests && (() => onInterests(list)))) ?? "")
  }

  return (
    <form
      noValidate
      className="mx-auto w-full max-w-[387px] sm:pb-[4vh] lg:ms-[calc(13.68vw-20px)] lg:me-0"
      onSubmit={(event) => {
        event.preventDefault()
        if (on.length) return void send(on)
        setProblem("Pick at least one, or skip this")
        first.current?.focus()
      }}
    >
      <SmallTitle focus={focus} id={`${id}-title`} className="text-start" text="We will start you off with pages for it">
        What do you want to keep here?
      </SmallTitle>
      <p aria-live="polite" className="mt-[31px] text-[12px] leading-4 font-semibold text-ink-2 max-sm:mt-7">
        {on.length} selected
      </p>
      <fieldset aria-labelledby={`${id}-title`} aria-describedby={problem ? `${id}-problem` : undefined} className="mt-[8px] flex flex-wrap gap-x-2 gap-y-[11.5px]">
        {interests.map((one, n) => (
          <label
            key={one.value}
            className="flex h-[38px] cursor-pointer items-center gap-[9px] rounded-[6px] border border-line bg-(--tile) ps-[14px] pe-4 text-[14px] font-medium text-ink-2 transition-[background-color,box-shadow,color,border-color] duration-(--motion-fast) select-none hover:bg-surface hover:text-ink has-focus-visible:focus-outline has-checked:border-brand has-checked:bg-surface has-checked:text-ink has-checked:shadow-[inset_0_0_0_1px_var(--brand)] max-sm:h-11 [&_svg]:size-[18px]"
          >
            <input
              ref={n ? undefined : first}
              type="checkbox"
              className="sr-only"
              checked={on.includes(one.value)}
              onChange={(event) => {
                change({ interests: event.target.checked ? [...on, one.value] : on.filter((other) => other !== one.value) })
                if (event.target.checked) onPick()
                setProblem("")
              }}
            />
            {one.icon}
            {one.label}
          </label>
        ))}
      </fieldset>
      <Go ready={on.length > 0} busy={busy} className="mt-[29px] h-[34px] w-full rounded-[6px]">
        Continue
      </Go>
      <Problem id={`${id}-problem`} className="text-center">
        {problem}
      </Problem>
      <button type="button" aria-disabled={busy || undefined} className={cn(quiet, "mx-auto mt-[11px] flex font-medium")} onClick={() => send([])}>
        Skip for now
      </button>
    </form>
  )
}

function WorkspaceStep({ answers, change, save, busy, focus, icons, onWorkspace }: StepProps & { icons: PaperWorkspaceIcon[] } & Pick<PaperOnboardingActions, "onWorkspace">) {
  const [error, setError] = React.useState("")
  const [open, setOpen] = React.useState(false)
  /* Safari calls a press on the label a press with no pointer, like an arrow key, so the label remembers it. */
  const pressed = React.useRef(false)
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const { name, icon } = answers.workspace
  const letter = Array.from(name.trim())[0]?.toUpperCase()
  const choices = [{ value: "", label: "First letter", icon: <span className="text-[22px] leading-none">{letter ?? "A"}</span> }, ...icons]

  return (
    <form
      noValidate
      className="mx-auto w-full max-w-[480px] sm:pt-[9px]"
      onSubmit={async (event) => {
        event.preventDefault()
        const workspace = { name: name.trim(), icon }
        if (!workspace.name) setError("Give your workspace a name")
        else {
          setError("")
          const problem = await save({ workspace }, onWorkspace && (() => onWorkspace(workspace)))
          if (!problem) return
          setError(problem)
          /* The page behind the cover takes the focus again once it is gone. */
          await wait(0)
        }
        input.current?.focus()
      }}
    >
      <Title focus={focus} text="The place where your team keeps its pages.">
        Name your workspace
      </Title>
      <div className="mx-auto mt-[38px] w-full max-w-[280px]">
        <Popover open={open} onOpenChange={setOpen}>
          <div className="flex flex-col items-center">
            <PopoverTrigger asChild>
              <button type="button" aria-label="Choose an icon" className="group flex cursor-pointer flex-col items-center gap-1 rounded-[4px] text-[12px] leading-[22px] font-medium text-ink-2 hover:text-ink focus-ring">
                <span key={icon} className="grid size-[62px] place-items-center rounded-[3px] bg-(--plate) text-[44px] leading-none font-normal text-ink/75 transition-[filter] group-hover:brightness-97 animate-[paper-rise_240ms_var(--motion-out)] motion-reduce:animate-none [&_svg]:size-9">
                  {icons.find((one) => one.value === icon)?.icon ?? letter ?? <ImageIcon variant="solid" play="none" />}
                </span>
                Choose an icon
              </button>
            </PopoverTrigger>
          </div>
          <PopoverContent
            data-density="comfortable"
            aria-label="Workspace icon"
            className={cn(look, "w-auto rounded-[8px] p-2")}
            /* It opens on the icon they have, not on the first one. */
            onOpenAutoFocus={(event) => {
              const chosen = (event.currentTarget as HTMLElement | null)?.querySelector<HTMLInputElement>("input:checked")
              if (!chosen) return
              event.preventDefault()
              chosen.focus()
            }}
          >
            <div
              role="radiogroup"
              aria-label="Workspace icon"
              className="grid grid-cols-5 gap-1"
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== "Tab") return
                /* The list is at the end of the page, so Tab would start again at the top. Closed, it gives the focus back to its button. */
                event.preventDefault()
                setOpen(false)
              }}
            >
              {choices.map((one) => (
                <label key={one.value} title={one.label} onClick={(event) => (pressed.current = !(event.target instanceof HTMLInputElement))} className="grid size-11 cursor-pointer place-items-center rounded-[5px] text-ink-2 hover:bg-hover hover:text-ink has-checked:bg-brand/12 has-checked:text-ink has-checked:shadow-[inset_0_0_0_2px_var(--brand)] has-focus-visible:focus-outline">
                  <input
                    type="radio"
                    name={`${id}-icon`}
                    aria-label={one.label}
                    className="sr-only"
                    checked={icon === one.value}
                    onChange={() => change({ workspace: { name, icon: one.value } })}
                    onClick={(event) => (event.detail > 0 || pressed.current) && setOpen(false)}
                  />
                  {one.icon}
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <TextField
          ref={input}
          className="mt-[14px]"
          label="Workspace name"
          name="organization"
          autoComplete="organization"
          placeholder="Such as Acme"
          hint="Your company or team works well."
          autoFocus={focus}
          value={name}
          error={error}
          onChange={(event) => { change({ workspace: { name: event.target.value, icon } }); setError("") }}
        />
        <Go ready={Boolean(name.trim())} busy={busy} className="mt-[21px] w-full">
          Continue
        </Go>
      </div>
    </form>
  )
}

function InviteStep({ answers, change, save, busy, focus, domain, onInvite, onInviteLink }: StepProps & { domain?: string } & Pick<PaperOnboardingActions, "onInvite" | "onInviteLink">) {
  const [wrong, setWrong] = React.useState<Record<number, string>>({})
  const [problem, setProblem] = React.useState("")
  const [link, setLink] = React.useState<{ busy?: boolean; copied?: boolean; error?: string }>({})
  const list = React.useRef<HTMLDivElement>(null)
  const [added, setAdded] = React.useState(-1)
  const id = React.useId()
  const rows = answers.invites.length < ROWS ? [...answers.invites, ...Array<string>(ROWS - answers.invites.length).fill("")] : answers.invites
  const emails = rows.map((row) => row.trim()).filter(Boolean)

  React.useEffect(() => {
    if (!link.copied) return
    const timer = setTimeout(() => setLink({}), 2000)
    return () => clearTimeout(timer)
  }, [link.copied])

  function put(at: number, text: string[]) {
    const next = [...rows]
    text.forEach((one, n) => (next[at + n] = one))
    change({ invites: next })
    setWrong({})
  }

  async function copy() {
    if (!onInviteLink || link.busy) return
    setLink({ busy: true })
    const made = await attempt(async () => navigator.clipboard.writeText(await onInviteLink()), "The link was not copied. Try again.")
    setLink(made.ok ? { copied: true } : { error: made.message })
  }

  return (
    <form
      noValidate
      className="mx-auto w-full max-w-[460px] sm:pb-[3px]"
      onSubmit={async (event) => {
        event.preventDefault()
        const found: Record<number, string> = {}
        rows.forEach((row, n) => {
          const email = row.trim().toLowerCase()
          if (!email) return
          if (!EMAIL.test(email)) found[n] = "That email address is not complete"
          else if (rows.slice(0, n).some((other) => other.trim().toLowerCase() === email)) found[n] = "You already have this one above"
        })
        setWrong(found)
        const bad = Object.keys(found)[0]
        if (bad) return list.current?.querySelectorAll("input")[Number(bad)]?.focus()
        setProblem("")
        const openToDomain = Boolean(domain) && answers.openToDomain
        setProblem((await save({ invites: emails, openToDomain }, onInvite && (() => onInvite({ emails, openToDomain })))) ?? "")
      }}
    >
      <Title focus={focus} text={answers.company ? "Pages are better with the people in them." : "They get an email with a link to join."}>
        {answers.company ? "Who is joining you?" : "Bring your team in"}
      </Title>
      <div className="mt-[36px] flex min-h-6 flex-wrap items-center justify-between gap-x-4 max-sm:mt-7">
        <h2 id={`${id}-label`} className="text-[14px] leading-6 font-semibold text-ink-2">
          Invite by email
        </h2>
        {onInviteLink && (
          <button type="button" className="flex cursor-pointer items-center gap-1.5 rounded-[4px] px-1 py-0.5 -me-1 font-medium text-(--link) hover:underline focus-ring max-sm:py-2" onClick={copy}>
            {link.copied ? <CheckIcon play="mount" /> : link.busy ? <Spinner label="Getting the link" /> : <LinkIcon />}
            <span aria-live="polite">{link.copied ? "Link copied" : "Copy an invite link"}</span>
          </button>
        )}
      </div>
      <Problem>{link.error}</Problem>
      <div ref={list} role="group" aria-labelledby={`${id}-label`} className="mt-[6px] grid gap-2.5">
        {rows.map((row, n) => (
          <div key={n} className={cn(n === added && "animate-[paper-row_220ms_var(--motion-out)] motion-reduce:animate-none")}>
            <input
              type="email"
              inputMode="email"
              autoComplete="off"
              aria-label={`Email ${n + 1}`}
              placeholder="Email"
              value={row}
              autoFocus={(focus && n === 0) || n === added}
              aria-invalid={wrong[n] ? true : undefined}
              aria-describedby={wrong[n] ? `${id}-${n}` : undefined}
              className={cn(field, "h-10 max-sm:h-11")}
              onChange={(event) => put(n, [event.target.value])}
              onPaste={(event) => {
                const many = event.clipboardData.getData("text").split(/[\s,;]+/).filter(Boolean)
                if (many.length < 2) return
                event.preventDefault()
                put(n, many)
              }}
            />
            <Problem id={`${id}-${n}`}>{wrong[n]}</Problem>
          </div>
        ))}
      </div>
      <button type="button" className={cn(quiet, "mt-[12px] gap-2")} onClick={() => { setAdded(rows.length); change({ invites: [...rows, ""] }) }}>
        <PlusIcon />
        Add another, or paste a list
      </button>
      {domain && (
        <div className="mt-[18px] border-t border-line pt-[19px]">
          <Tick checked={answers.openToDomain} onChange={(openToDomain) => change({ openToDomain })} className="px-1.5 leading-[21px]">
            Let everyone with an <strong className="font-semibold text-ink">@{domain}</strong> address in without an invite. You can turn this off later in the settings.
          </Tick>
        </div>
      )}
      <Go busy={busy} className="mx-auto mt-[36px] flex max-sm:mt-7">
        {emails.length ? "Invite and continue" : "Continue without inviting"}
      </Go>
      <Problem className="text-center">{problem}</Problem>
    </form>
  )
}

const onlyDigits = (text: string) => text.replace(/\D/g, "")
const cardNumber = (text: string) => onlyDigits(text).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ")
const cardExpiry = (text: string) => {
  const digits = onlyDigits(/^[2-9]/.test(text) ? `0${text}` : text).slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits
}

/** The check every card number passes: double each second digit from the end, add them up, and it ends in 0. */
function isCard(number: string) {
  const digits = onlyDigits(number)
  const sum = [...digits].reverse().reduce((all, digit, n) => all + (n % 2 ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][Number(digit)] : Number(digit)), 0)
  return digits.length >= 12 && sum % 10 === 0
}

/** True until the last day of the month on the card. */
function isAhead(expiry: string) {
  const [month, year] = [Number(expiry.slice(0, 2)), Number(expiry.slice(-2))]
  return expiry.length === 7 && month > 0 && month < 13 && new Date(2000 + year, month, 1) > new Date()
}

type PayField = "name" | "number" | "expiry" | "cvc" | "postcode" | "email"

function PlanStep({
  save,
  busy,
  focus,
  trial,
  billing,
  onBilling,
  cardFields,
  countries,
  onPlan,
}: StepProps & { trial: PaperTrial; billing: Billing; onBilling: (patch: Partial<Billing>) => void; cardFields?: React.ReactNode; countries: string[] } & Pick<PaperOnboardingActions, "onPlan">) {
  const [card, setCard] = React.useState({ number: "", expiry: "", cvc: "" })
  const [wrong, setWrong] = React.useState<Partial<Record<PayField, string>>>({})
  const [problem, setProblem] = React.useState("")
  const form = React.useRef<HTMLFormElement>(null)
  const id = React.useId()
  const byCard = billing.method === "card"
  const focusOn = (name: string) => form.current?.querySelector<HTMLInputElement>(`[data-field=${name}]`)?.focus()

  /** One field of this form: its value, its error and what typing in it does. */
  const wire = (name: PayField, value: string, onText: (text: string) => void) => ({
    "data-field": name,
    value,
    error: wrong[name],
    onText: (text: string) => {
      onText(text)
      setProblem("")
      setWrong({ ...wrong, [name]: "" })
    },
  })

  return (
    <form
      ref={form}
      noValidate
      className="mx-auto w-full max-w-[483px] sm:pt-[5px]"
      onSubmit={async (event) => {
        event.preventDefault()
        const found: Partial<Record<PayField, string>> = {}
        if (!billing.name.trim()) found.name = "Enter your name"
        if (byCard && !cardFields) {
          if (!isCard(card.number)) found.number = card.number ? "That card number is not right" : "Enter the card number"
          if (!isAhead(card.expiry)) found.expiry = card.expiry.length === 7 ? "This card has run out" : "Enter the month and year"
          if (card.cvc.length < 3) found.cvc = "Enter the code"
          if (!billing.postcode.trim()) found.postcode = "Enter your postcode"
        }
        if (!byCard && !EMAIL.test(billing.email.trim())) found.email = billing.email.trim() ? "That email address is not complete" : "Enter the email for invoices"
        setWrong(found)
        const bad = Object.keys(found)[0]
        if (bad) return focusOn(bad)
        const payment: PaperPayment = { name: billing.name.trim(), business: billing.business.trim(), method: billing.method }
        if (!byCard) payment.invoiceEmail = billing.email.trim()
        else if (!cardFields) payment.card = { number: onlyDigits(card.number), expiry: card.expiry, cvc: card.cvc, country: billing.country, postcode: billing.postcode.trim() }
        setProblem("")
        const message = await save({ plan: "trial" }, onPlan && (() => onPlan("trial", payment)))
        if (!message) return
        setProblem(message)
        focusOn(byCard ? "number" : "email")
      }}
    >
      <Title focus={focus} gap="mt-1" text={`Every feature, and nothing to pay for ${trial.days}\u00a0days. After that it is ${trial.price}.`}>
        Try {trial.name} for free
      </Title>
      <div className="mt-[26px] rounded-[8px] border border-line bg-surface p-5 max-sm:-mx-1 max-sm:p-4">
        <div className="grid gap-2">
          <Float short label="Your name" autoComplete="name" {...wire("name", billing.name, (name) => onBilling({ name }))} />
          <Float short label="Business name (optional)" autoComplete="organization" value={billing.business} onText={(business) => onBilling({ business })} />
        </div>
        <fieldset className="mt-2 grid grid-cols-2 gap-2">
          <legend className="sr-only">How to pay</legend>
          {([["card", "Card", <CreditCardIcon key="card" />], ["invoice", "Invoice", <ReceiptIcon key="invoice" />]] as const).map(([value, label, icon]) => (
            <label key={value} className="flex h-[55px] cursor-pointer flex-col justify-center gap-1 rounded-[4px] border border-line bg-(--well) px-3 text-[13px] leading-4 font-medium text-ink-2 transition-[background-color,box-shadow,color] duration-(--motion-fast) hover:text-ink has-focus-visible:focus-outline has-checked:border-brand has-checked:bg-surface has-checked:text-(--link) has-checked:shadow-[inset_0_0_0_1px_var(--brand)]">
              <input type="radio" name={`${id}-method`} className="sr-only" checked={billing.method === value} onChange={() => { onBilling({ method: value }); setWrong({}); setProblem("") }} />
              {icon}
              {label}
            </label>
          ))}
        </fieldset>
        <div className="mt-2 grid gap-2">
          {!byCard && <Float label="Email for invoices" type="email" autoComplete="email" {...wire("email", billing.email, (email) => onBilling({ email }))} />}
          {byCard && cardFields}
          {byCard && !cardFields && (
            <>
              <Float label="Card number" inputMode="numeric" autoComplete="cc-number" format={cardNumber} {...wire("number", card.number, (number) => setCard({ ...card, number }))} />
              <div className="grid grid-cols-2 gap-2">
                <Float label="Month / year" inputMode="numeric" autoComplete="cc-exp" format={cardExpiry} {...wire("expiry", card.expiry, (expiry) => setCard({ ...card, expiry }))} />
                <Float label="Security code" inputMode="numeric" autoComplete="cc-csc" format={(text) => onlyDigits(text).slice(0, 4)} {...wire("cvc", card.cvc, (cvc) => setCard({ ...card, cvc }))} />
                <div className="relative">
                  <select id={`${id}-country`} autoComplete="country-name" value={billing.country} className={cn(field, "h-[43px] cursor-pointer appearance-none truncate bg-(--well) ps-3 pe-8 pt-[15px]")} onChange={(event) => onBilling({ country: event.target.value })}>
                    {countries.map((one) => (
                      <option key={one}>{one}</option>
                    ))}
                  </select>
                  <label htmlFor={`${id}-country`} className="pointer-events-none absolute start-3 top-[6px] text-[11px] leading-[14px] text-ink-2">
                    Country
                  </label>
                  <ChevronDownIcon play="none" className="pointer-events-none absolute end-2.5 top-3.5 text-ink-2" />
                </div>
                <Float label="Postcode" autoComplete="postal-code" {...wire("postcode", billing.postcode, (postcode) => onBilling({ postcode }))} />
              </div>
            </>
          )}
        </div>
        <Problem>{problem}</Problem>
        <p className="mt-[13px] text-[12px] leading-[15px] text-ink-2">
          {byCard ? trial.cardTerms : trial.invoiceTerms}
        </p>
        <p className="mt-[9px] text-[12px] leading-[15px] text-ink-2">{trial.stopTerms}</p>
        <Go busy={busy} className="mt-[20px] w-full">
          Start the free trial
        </Go>
      </div>
      <button
        type="button"
        aria-disabled={busy || undefined}
        className="mx-auto mt-[12px] flex cursor-pointer rounded-[4px] px-2 py-0.5 text-center font-medium text-(--link) hover:underline focus-ring max-sm:py-2.5"
        onClick={async () => setProblem((await save({ plan: "free" }, onPlan && (() => onPlan("free")))) ?? "")}
      >
        Keep the {trial.free} plan for now
      </button>
    </form>
  )
}

function AppStep({ save, busy, focus, appName, logo, points, onGetApp }: StepProps & { appName: string; logo?: React.ReactNode; points: { text: string; icon?: React.ReactNode }[] } & Pick<PaperOnboardingActions, "onGetApp">) {
  const [problem, setProblem] = React.useState("")
  return (
    <div className="mx-auto w-full max-w-[457px]">
      {logo && (
        <div aria-hidden className="mb-5 grid size-[63px] place-items-center rounded-[14px] border border-line bg-surface text-[34px] leading-none">
          {logo}
        </div>
      )}
      <TitleText focus={focus} className="max-w-[380px] text-[28px] leading-[34.5px] font-bold text-balance">
        Put {appName} on your computer too
      </TitleText>
      <p className="mt-2 text-[15px] leading-6 text-ink-2">The same pages, in a window of their own.</p>
      <div className="mt-[44px] flex items-end justify-between gap-4">
        <ul className="grid gap-[12.5px] self-center">
          {points.map((point) => (
            <li key={point.text} className="flex items-center gap-2.5 text-[13px] leading-[18px]">
              <span className="grid w-[17px] shrink-0 place-items-center text-ink-2">{point.icon}</span>
              {point.text}
            </li>
          ))}
        </ul>
        <LaptopDrawing className="h-[77px] w-[113px] shrink-0 max-[340px]:hidden" />
      </div>
      <Go
        type="button"
        busy={busy}
        className="mt-[41px] h-[34px] w-full rounded-[8px]"
        onClick={async () => setProblem((await save({}, onGetApp)) ?? "")}
      >
        Download for desktop
        <ArrowRightIcon className="rtl:-scale-x-100" />
      </Go>
      <Problem className="text-center">{problem}</Problem>
      <Button
        type="button"
        variant="secondary"
        aria-disabled={busy || undefined}
        className="mt-3 h-[34px] w-full rounded-[8px] text-[14px] max-sm:h-10"
        onClick={async () => setProblem((await save({})) ?? "")}
      >
        Skip for now
      </Button>
    </div>
  )
}

/* ---- The parts the steps share ---- */

const field =
  "block w-full rounded-[4px] border border-line-field bg-field px-2.5 text-[14px] leading-5 text-ink transition-[border-color,box-shadow] duration-(--motion-fast) outline-none placeholder:text-ink-3 focus:border-brand focus:outline-hidden focus:shadow-[inset_0_0_0_1px_var(--brand)] aria-invalid:border-danger aria-invalid:shadow-[inset_0_0_0_1px_var(--danger)] max-sm:text-[16px]"
const quiet = "inline-flex cursor-pointer items-center rounded-[4px] px-1.5 py-0.5 text-[14px] leading-5 text-ink-2 hover:bg-hover hover:text-ink focus-ring aria-disabled:pointer-events-none max-sm:py-2.5"
const legal = "rounded-[2px] text-inherit underline underline-offset-2 hover:text-ink focus-ring"

/** The heading of a step. It takes the focus when the step comes in, so a screen reader reads it. */
function TitleText({ focus, className, ...props }: React.ComponentProps<"h1"> & { focus: boolean }) {
  const title = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    /* A step whose first field already took the focus keeps it there. */
    if (focus && !title.current?.closest("form")?.contains(document.activeElement)) title.current?.focus()
  }, [focus])
  return <h1 ref={title} tabIndex={-1} className={cn("outline-none", className)} {...props} />
}

function Title({ text, gap = "mt-0.5", ...props }: React.ComponentProps<typeof TitleText> & { text: string; gap?: string }) {
  return (
    <div className="mx-auto max-w-[560px] text-center">
      <TitleText {...props} className="text-[28px] leading-[34px] font-semibold text-balance max-sm:text-[24px] max-sm:leading-[30px]" />
      <p className={cn("text-[18px] leading-[23px] text-balance text-ink-2 max-sm:mt-1.5 max-sm:text-[16px] max-sm:leading-[22px]", gap)}>{text}</p>
    </div>
  )
}

/** The quieter one, with a second line of the same size in grey. */
function SmallTitle({ text, className, ...props }: React.ComponentProps<typeof TitleText> & { text: string }) {
  return (
    <div className={cn("w-full text-center", className)}>
      <TitleText {...props} className="text-[21px] leading-[30px] font-semibold text-balance max-sm:leading-[27px]" />
      <p className="text-[21px] leading-[30px] font-medium text-balance text-ink-3 max-sm:text-[18px] max-sm:leading-6">{text}</p>
    </div>
  )
}

/** The blue button. It is pale while something is missing. Pressing it then says what. */
function Go({ ready = true, busy, className, children, type = "submit", ...props }: React.ComponentProps<typeof Button> & { ready?: boolean; busy: boolean }) {
  return (
    <Button
      type={type}
      aria-busy={busy || undefined}
      className={cn(
        "h-8 w-[280px] max-w-full rounded-[4px] text-[14px] transition-colors duration-[20ms] ease-in max-sm:h-11 max-sm:text-[15px]",
        ready && !busy ? "bg-brand text-brand-ink hover:bg-(--press)" : "bg-(--pale) text-(--pale-ink) hover:bg-(--pale)",
        busy && "pointer-events-none",
        className,
        "max-sm:h-11"
      )}
      {...props}
    >
      {busy ? <Spinner label="Saving" className="[animation-duration:1.2s]" /> : children}
    </Button>
  )
}

function Problem({ children, className, id }: { children?: React.ReactNode; className?: string; id?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className={cn("mt-1.5 text-[12px] leading-4 text-danger-ink", className)}>
      {children}
    </p>
  )
}

/** A label above, a box, and one line under it for the hint or the error. */
function TextField({ label, hint, error, className, inputClassName, ...props }: React.ComponentProps<"input"> & { label: string; hint?: string; error?: string; inputClassName?: string }) {
  const id = React.useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[12px] leading-4 font-medium text-ink-2">
        {label}
      </label>
      <input id={id} type="text" aria-invalid={error ? true : undefined} aria-describedby={error || hint ? `${id}-note` : undefined} className={cn(field, "mt-[5px] h-8 rounded-[4px] max-sm:h-11", inputClassName)} {...props} />
      {error ? (
        <Problem id={`${id}-note`}>{error}</Problem>
      ) : (
        hint && (
          <p id={`${id}-note`} className="mt-1 text-[12px] leading-4 text-ink-2">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

/** A box whose label is inside it, and moves up when there is something to read. */
function Float({
  label,
  error,
  value,
  format,
  short,
  onText,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange"> & { label: string; error?: string; value: string; format?: (text: string) => string; short?: boolean; onText: (text: string) => void }) {
  const id = React.useId()
  return (
    <div className="relative min-w-0">
      <input
        id={id}
        type="text"
        placeholder=" "
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(field, "peer h-[43px] bg-(--well) px-3 pt-[15px]", short && "h-[39.5px] pt-[14px] max-sm:h-[43px]")}
        onChange={(event) => {
          const box = event.target
          if (!format) return onText(box.value)
          /* The spaces it adds must not push the caret away from where they type. */
          const before = onlyDigits(box.value.slice(0, box.selectionStart ?? undefined)).length
          const atEnd = box.selectionStart === box.value.length
          const text = format(box.value)
          onText(text)
          if (atEnd) return
          let caret = 0
          for (let seen = 0; seen < before && caret < text.length; caret++) if (/\d/.test(text[caret])) seen++
          requestAnimationFrame(() => box.setSelectionRange(caret, caret))
        }}
        {...props}
      />
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute start-3 max-w-[calc(100%-1.5rem)] truncate text-[11px] leading-[14px] text-ink-2 transition-[top,font-size] duration-(--motion-fast) ease-plain peer-placeholder-shown:peer-not-focus:text-[14px] motion-reduce:transition-none",
          short ? "top-[5px] peer-placeholder-shown:peer-not-focus:top-[12.5px]" : "top-[6px] peer-placeholder-shown:peer-not-focus:top-[14px]"
        )}
      >
        {label}
      </label>
      <Problem id={`${id}-error`}>{error}</Problem>
    </div>
  )
}

/** A small box with its text beside it. */
function Tick({ checked, onChange, className, children }: { checked: boolean; onChange: (checked: boolean) => void; className?: string; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <div className={cn("flex items-start gap-2.5 text-ink-2", className)}>
      <Checkbox id={id} checked={checked} className="size-3.5 rounded-[3px] [margin-block-start:calc((1lh-14px)/2)]" onCheckedChange={(on) => onChange(on === true)} />
      <label htmlFor={id} className="cursor-pointer">
        {children}
      </label>
    </div>
  )
}

/** A tick that draws itself when the circle beside it is chosen. */
function Tock({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("pointer-events-none [stroke-dasharray:14] [stroke-dashoffset:14] transition-[stroke-dashoffset] duration-(--motion-slow) ease-plain motion-reduce:transition-none", className)}>
      <path d="m3.5 8.5 3 3 6-6.5" />
    </svg>
  )
}

function Languages({ languages, value, onChange }: { languages: { value: string; label: string }[]; value?: string; onChange?: (language: string) => void }) {
  return (
    <div data-icon-trigger className="relative flex items-center text-ink-2 hover:text-ink">
      <select
        aria-label="Language"
        className="cursor-pointer appearance-none rounded-[4px] bg-transparent py-1 pe-[18px] text-[14px] leading-5 [field-sizing:content] focus-ring max-sm:py-2.5 max-sm:text-[16px] [&_option]:bg-surface [&_option]:text-ink"
        {...(value === undefined ? {} : { value })}
        onChange={(event) => onChange?.(event.target.value)}
      >
        {languages.map((one) => (
          <option key={one.value} value={one.value}>
            {one.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon play="none" size={13} className="pointer-events-none absolute end-0" />
    </div>
  )
}
