"use client"

import * as React from "react"
import "@fontsource-variable/instrument-sans/index.css"
import "@fontsource-variable/inter/index.css"

import { useDrawn, useFlow, useHandOver, useLatest, useOnce, useVisit } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { AppWindowIcon } from "@/components/icons/app-window"
import { BellIcon } from "@/components/icons/bell"
import { BlocksIcon } from "@/components/icons/blocks"
import { CheckIcon } from "@/components/icons/check"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { InfoIcon } from "@/components/icons/info"
import { KanbanIcon } from "@/components/icons/kanban"
import { LockIcon } from "@/components/icons/lock"
import { MailIcon } from "@/components/icons/mail"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { ShieldIcon } from "@/components/icons/shield"
import { SparklesIcon } from "@/components/icons/sparkles"
import { StarIcon } from "@/components/icons/star"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

/*
 * Setting up a workspace in a dialog over the empty app. The words and the
 * button are on the left. The coloured panel on the right holds the answers,
 * and its white parts turn into the ones of the next step.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. --sky,
 * --peach, --lilac, --mint and --night are the panel, each with the shadow
 * its white parts drop on it. --app is the app behind, --veil what greys it.
 */
const look = [
  "[font-family:'Inter_Variable',system-ui,sans-serif] [--display:'Instrument_Sans_Variable','Inter_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#f5f5f5] [--surface:#ffffff] [--field:#ffffff] [--fill:#ececec] [--hover:#f1f1f1]",
  "[--ink:#202020] [--ink-2:#5f5f5f] [--ink-3:#707070] [--line:#dcdcdc] [--line-field:#7f8488] [--edge:#575757]",
  "[--brand:#202020] [--brand-ink:#ffffff] [--focus:#202020] [--danger:#c4262c] [--danger-ink:#b3202a] [--ok-ink:#18703d]",
  "[--dot:#bbbbbb] [--app:#ffffff] [--app-line:#c4c4c4] [--veil:rgb(0_0_0/0.35)] [--dialog:0_0_0_1px_rgb(0_0_0/0.07),0_8px_24px_rgb(0_0_0/0.15)]",
  "[--sky:#d5effe] [--sky-lift:0_20px_25px_-6px_rgb(119_172_255/0.26),0_66px_36px_-14px_rgb(119_172_255/0.14)] [--frame:#7dbbe8]",
  "[--peach:#ffdfb6] [--peach-lift:0_20px_25px_-6px_rgb(255_150_67/0.24),0_66px_36px_-14px_rgb(255_150_67/0.37)]",
  "[--lilac:#f2e2fc] [--lilac-lift:0_20px_25px_-6px_rgb(163_112_222/0.26),0_40px_36px_-14px_rgb(163_112_222/0.14)] [--lilac-line:#cbb5df] [--lilac-edge:#8b6bb3] [--lilac-tab:#e6d3f6] [--lilac-ink:#3a1a55]",
  "[--mint:#d8f3e0] [--mint-lift:0_20px_25px_-6px_rgb(70_170_110/0.22),0_66px_36px_-14px_rgb(70_170_110/0.14)]",
  "[--night:#232220] [--night-top:#3f4650] [--night-lift:none]",
  "[--mark:#f2b91d] [--mark-ink:#3d2c00] [--stage:#ffce92] [--stage-ink:#5b3300]",
  "dark:[--page:#222222] dark:[--canvas:#1c1c1c] dark:[--surface:#1c1c1c] dark:[--field:#1c1c1c] dark:[--fill:#3a3a3a] dark:[--hover:#2e2e2e]",
  "dark:[--ink:#eeeeee] dark:[--ink-2:#b9b9b9] dark:[--ink-3:#9d9d9d] dark:[--line:#3d3d3d] dark:[--line-field:#8d9296] dark:[--edge:#a8a8a8]",
  "dark:[--brand:#eeeeee] dark:[--brand-ink:#191919] dark:[--focus:#eeeeee] dark:[--danger:#ff8a86] dark:[--danger-ink:#ffaca8] dark:[--ok-ink:#6fdc9c]",
  "dark:[--dot:#5c5c5c] dark:[--app:#191919] dark:[--app-line:#4a4a4a] dark:[--veil:rgb(0_0_0/0.4)] dark:[--dialog:0_0_0_1px_#383838,0_16px_48px_rgb(0_0_0/0.5)]",
  "dark:[--sky:#1b4258] dark:[--sky-lift:0_20px_25px_-6px_rgb(4_20_30/0.5),0_66px_36px_-14px_rgb(4_20_30/0.3)] dark:[--frame:#3f7391]",
  "dark:[--peach:#6b4522] dark:[--peach-lift:0_20px_25px_-6px_rgb(40_20_4/0.42),0_66px_36px_-14px_rgb(40_20_4/0.3)]",
  "dark:[--lilac:#46335f] dark:[--lilac-lift:0_20px_25px_-6px_rgb(20_10_34/0.5),0_40px_36px_-14px_rgb(20_10_34/0.3)] dark:[--lilac-line:#6b5487] dark:[--lilac-edge:#9b7fc0] dark:[--lilac-tab:#58427a] dark:[--lilac-ink:#ecdffa]",
  "dark:[--mint:#1d4a36] dark:[--mint-lift:0_20px_25px_-6px_rgb(4_26_16/0.5),0_66px_36px_-14px_rgb(4_26_16/0.3)]",
  "dark:[--night:#141312] dark:[--night-top:#39404a]",
  "[--motion-press:0.985]",
]

/* The moves inside a scene. What turns one scene into the next is in useMorph. */
const MOTION = `
@keyframes peach-drop { from { opacity: 0; transform: translateY(8px) scale(0.98); } }
@keyframes peach-pop { from { opacity: 0; transform: scale(0.94); } }
@keyframes peach-frame { from { opacity: 0; transform: scale(1.22); } }
@keyframes peach-thread { from { stroke-dashoffset: 1; } }
@keyframes peach-tick { from { opacity: 0; transform: scale(0.4); } }
.peach-drop { animation: peach-drop 420ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.peach-pop { animation: peach-pop 460ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.peach-frame { animation: peach-frame 520ms cubic-bezier(0.22, 1, 0.36, 1) 380ms backwards; }
.peach-thread { animation: peach-thread 420ms cubic-bezier(0.32, 0.02, 0.08, 1) 700ms backwards; }
.peach-tick { animation: peach-tick 260ms cubic-bezier(0.34, 1.4, 0.64, 1) backwards; }
@media (prefers-reduced-motion: reduce) {
  .peach-drop, .peach-pop, .peach-frame, .peach-thread, .peach-tick { animation: none; }
}
`

/** One curve for all that moves between two steps, so it reads as one move. */
const EASE = "cubic-bezier(0.32, 0.02, 0.08, 1)"
const MOVE = 620

type PeachOnboardingStep = "welcome" | "name" | "company" | "goal" | "connect" | "capture" | "invite" | "trial" | "ready"

type Connected = { provider: Provider; email: string }

/** Everything the person answered. */
type PeachOnboardingAnswers = {
  firstName: string
  lastName: string
  company: string
  companyType: string
  companySize: string
  /** How many people will use it. */
  seats: string
  /** The id of the choice in `goals`. */
  goal: string
  connected: Connected[]
  /** They asked for the browser extension. */
  extension: boolean
  /** Only the rows with an address in them. */
  invites: string[]
  trial: boolean
}

/** `noun` ends the sentences of the next steps, `group` is the first list and `columns` are its stages. */
type Goal = { id: string; label: string; noun: string; group: string; columns: [string, string] }

type Pledge = { text: string; icon: React.ReactNode }

type PlanFeature = { title: string; text: string; icon: React.ReactNode }

type PeachOnboardingActions = {
  onName?: (name: Pick<PeachOnboardingAnswers, "firstName" | "lastName">) => SaveAnswer
  onCompany?: (company: Pick<PeachOnboardingAnswers, "company" | "companyType" | "companySize" | "seats">) => SaveAnswer
  onGoal?: (goal: string) => SaveAnswer
  /** Open the provider's page. Answer `{ email }` to show which account it was. Without it there is no such step. */
  onConnect?: (provider: Provider) => SaveAnswer
  /** Open the page of your browser extension. Without it there is no such step. */
  onExtension?: () => SaveAnswer
  onInvite?: (emails: string[]) => SaveAnswer
  /** Start the trial. Without it there is no such step. */
  onTrial?: () => SaveAnswer
  /** Make the workspace. The last step waits for it. */
  onSetup?: (answers: PeachOnboardingAnswers) => SaveAnswer
  /** All set. Go to the app. */
  onDone?: (answers: PeachOnboardingAnswers) => void
}

const BENEFITS = ["Keep every contact together", "Write emails people answer", "Build your own pipelines", "Work with the tools you have", "Win more of your deals"]

const COMPANY_TYPES = ["Agency", "Startup", "Small business", "Enterprise", "Investment firm", "Nonprofit", "School", "Just me"]
const COMPANY_SIZES = ["1", "2 to 9", "10 to 49", "50 to 199", "200 or more"]
const SEATS = ["Just me", "2 to 4", "5 to 9", "10 to 49", "50 or more"]

const GOALS: Goal[] = [
  { id: "sell", label: "Find customers", noun: "customers", group: "Customers", columns: ["To contact", "In talks"] },
  { id: "hire", label: "Hire people", noun: "candidates", group: "Candidates", columns: ["Applied", "Interview"] },
  { id: "raise", label: "Raise a round", noun: "investors", group: "Investors", columns: ["To meet", "In talks"] },
  { id: "invest", label: "Invest in companies", noun: "founders", group: "Deal flow", columns: ["New", "Looking into"] },
  { id: "partner", label: "Work with partners", noun: "partners", group: "Partners", columns: ["To contact", "In talks"] },
  { id: "other", label: "Something else", noun: "contacts", group: "Contacts", columns: ["New", "Active"] },
]

const PROMISES: Pledge[] = [
  { icon: <UserIcon />, text: "Your contacts, emails and calendar come in on their own" },
  { icon: <ShieldIcon />, text: "Private to you until you share" },
  { icon: <LockIcon />, text: "Disconnect whenever you like" },
  { icon: <InfoIcon />, text: "Nothing is sent without you" },
]

const CAPTURE_POINTS = ["Works on any page", "You choose what to save"]

const FEATURES: PlanFeature[] = [
  { icon: <UsersIcon />, title: "Groups", text: "Lists of contacts you can shape and share" },
  { icon: <KanbanIcon />, title: "Pipelines", text: "Stages that follow the way you work" },
  { icon: <AppWindowIcon />, title: "Browser extension", text: "Add people from the page you are on" },
  { icon: <SparklesIcon />, title: "Fill in the blanks", text: "One click to find what is missing" },
  { icon: <BlocksIcon />, title: "Integrations", text: "Connect the other tools you use" },
  { icon: <StarIcon />, title: "And the rest of the plan", text: "Sequences, dashboards, help moving in and more" },
]

const EMPTY: PeachOnboardingAnswers = {
  firstName: "",
  lastName: "",
  company: "",
  companyType: "",
  companySize: "",
  seats: "",
  goal: "",
  connected: [],
  extension: false,
  invites: [],
  trial: false,
}

type Tone = "sky" | "peach" | "lilac" | "mint" | "night"

const TONES: Record<PeachOnboardingStep, Tone> = {
  welcome: "sky",
  name: "sky",
  company: "sky",
  goal: "peach",
  connect: "sky",
  capture: "lilac",
  invite: "mint",
  trial: "night",
  ready: "sky",
}

/** Rows for an address on the invite step: how many it starts with, and how many at most. */
const INVITE_ROWS = 3
const MOST_INVITES = 6
/** How long each line of the last step takes at least, in milliseconds. */
const TASK_FOR = 750

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const label = "text-[15px] leading-[18px] font-medium"
const small = "text-[13px] leading-[18px] font-medium"
const control =
  "h-11 w-full rounded-none border border-line-field bg-field px-[11px] text-[16px] text-ink shadow-none outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-3 hover:border-ink focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)] focus-visible:outline-hidden aria-invalid:border-danger aria-invalid:ring-0 aria-invalid:focus:shadow-[0_0_0_1px_var(--danger)] md:h-[30px] md:text-[13px]"
const primary = "h-11 w-full border-0 text-[15px] transition-[scale,opacity] hover:bg-primary hover:opacity-80 md:h-9 md:text-[13px]"
const quiet = cn(small, "inline-flex h-11 items-center justify-center rounded-full px-3 text-ink-2 transition-colors duration-150 hover:text-ink focus-ring md:h-7")

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

type Box = { x: number; y: number; width: number; height: number; fill: string; edge: string; round: string; lift: string; dot: boolean }

/*
 * Turns one step into the next. The parts marked with data-piece are the white
 * shapes of a scene. `take` runs before the step changes: it notes where they
 * are and keeps a copy of the old words. `play` runs after: plain white shapes
 * go from the old places to the new ones under the new scene, which comes up
 * on top of them. A scene with more parts splits the old ones, and one with
 * fewer pulls them together.
 */
function useMorph() {
  const panel = React.useRef<HTMLDivElement>(null)
  const scene = React.useRef<HTMLDivElement>(null)
  const shapes = React.useRef<HTMLDivElement>(null)
  const copy = React.useRef<HTMLDivElement>(null)
  const foot = React.useRef<HTMLDivElement>(null)
  const copyOut = React.useRef<HTMLDivElement>(null)
  const old = React.useRef<{ boxes: Box[]; top: number } | null>(null)

  /* Places are counted from the corner of the panel, and `top` is where the panel is in the dialog. */
  const read = React.useCallback(() => {
    const at = panel.current?.getBoundingClientRect() ?? new DOMRect()
    const found = scene.current?.querySelectorAll<HTMLElement>("[data-piece], [data-pieces] button") ?? []
    const boxes = Array.from(found, (el): Box => {
      const { x, y, width, height } = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      const dot = el.dataset.piece === "dot"
      /* A round corner of 9999px would only show at the very end of the move. */
      const round = `${Math.min(parseFloat(style.borderTopLeftRadius) || 0, height / 2)}px`
      return { x: x - at.x, y: y - at.y, width, height, dot, round, fill: style.backgroundColor, edge: dot || !parseFloat(style.borderTopWidth) ? "transparent" : style.borderTopColor, lift: style.boxShadow }
    })
    return { boxes, top: at.y - (copyOut.current?.getBoundingClientRect().y ?? 0) }
  }, [])

  const clear = React.useCallback(() => {
    shapes.current?.replaceChildren()
    copyOut.current?.replaceChildren()
  }, [])

  const take = React.useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    clear()
    old.current = read()
    /* A copy that only fades. It must not answer to anything, or take the choice of a radio with the same name. */
    const keep = (from: HTMLElement | null, to: HTMLElement | null) => {
      if (!from || !to) return
      const twin = from.cloneNode(true) as HTMLElement
      for (const el of [twin, ...twin.querySelectorAll<HTMLElement>("*")]) {
        for (const name of ["id", "name", "for", "role", "data-first"]) el.removeAttribute(name)
        el.style.animation = "none"
        if (el.matches("[data-piece], [data-pieces] button")) Object.assign(el.style, { background: "transparent", boxShadow: "none", borderColor: "transparent" })
      }
      const { top, left, width, height } = from.getBoundingClientRect()
      const within = to.getBoundingClientRect()
      Object.assign(twin.style, { position: "absolute", top: `${top - within.top}px`, left: `${left - within.left}px`, width: `${width}px`, height: `${height}px` })
      to.append(twin)
      return twin
    }
    keep(copy.current, copyOut.current)
    keep(scene.current, shapes.current)
    for (const part of foot.current?.querySelectorAll<HTMLElement>("[data-foot]") ?? []) keep(part, copyOut.current)
  }, [clear, read])

  const play = React.useCallback(
    (way: number) => {
      const before = old.current
      old.current = null
      const layer = shapes.current
      if (!before || !layer) return
      const after = read()
      const from = before.boxes
      const to = after.boxes
      const run: Animation[] = []
      const move = (el: Element | null | undefined, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
        if (el) run.push(el.animate(frames, { easing: EASE, fill: "both", ...timing }))
      }

      /* On a phone the words above the panel push it up or down. */
      if (before.top !== after.top) move(panel.current, [{ transform: `translateY(${before.top - after.top}px)` }, { transform: "none" }], { duration: MOVE - 60 })

      const [copyTwin, ...feet] = copyOut.current?.querySelectorAll<HTMLElement>(":scope > *") ?? []
      const sceneTwin = layer.firstElementChild
      const gone = { duration: 140, easing: "linear" }
      for (const twin of [sceneTwin, copyTwin]) move(twin, [{ opacity: 1 }, { opacity: 0 }], gone)
      move(copyTwin, [{ transform: "none" }, { transform: `translateX(${way * -14}px)` }], { duration: 200 })
      move(copy.current, [{ opacity: 0, transform: `translateX(${way * 22}px)` }, { opacity: 1, transform: "none" }], { duration: MOVE - 120, delay: 120 })
      move(scene.current, [{ opacity: 0 }, { opacity: 0, offset: 0.48 }, { opacity: 1, offset: 0.84 }, { opacity: 1 }], { duration: MOVE, easing: "linear" })

      /* A button that both steps have stays where it is. One that only one of them has fades. */
      const had = feet.map((twin) => twin.dataset.foot)
      const has = Array.from(foot.current?.querySelectorAll<HTMLElement>("[data-foot]") ?? [])
      for (const twin of feet) {
        if (has.some((part) => part.dataset.foot === twin.dataset.foot)) twin.remove()
        else move(twin, [{ opacity: 1 }, { opacity: 0 }], gone)
      }
      for (const part of has) if (!had.includes(part.dataset.foot)) move(part, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 160, easing: "ease-out" })

      const count = from.length && to.length ? Math.max(from.length, to.length) : 0
      const at = (b: Box, fill: string) => ({
        left: `${b.x}px`,
        top: `${b.y}px`,
        width: `${b.width}px`,
        height: `${b.height}px`,
        borderRadius: b.round,
        backgroundColor: fill,
        borderColor: b.edge,
      })
      /* The nearest one in order, so three rows become six without crossing. */
      const pick = (list: Box[], n: number) => list[Math.min(list.length - 1, Math.floor((n * list.length) / count))]
      for (let n = 0; n < count; n++) {
        const a = pick(from, n)
        const b = pick(to, n)
        const shape = document.createElement("div")
        shape.className = "absolute box-border border"
        layer.insertBefore(shape, sceneTwin)
        const timing = { duration: MOVE - 60, delay: n * 10 }
        /* An icon has no fill, so there it is the other end's. */
        move(shape, [at(a, a.dot ? b.fill : a.fill), at(b, b.dot ? a.fill : b.fill)], timing)
        /* The real part drops the same shadow, so this one lets go of it as that comes up. */
        move(shape, [{ boxShadow: a.lift }, { boxShadow: b.lift, offset: 0.5 }, { boxShadow: "none", offset: 0.8 }, { boxShadow: "none" }], timing)
        if (a.dot || b.dot) move(shape, [{ opacity: a.dot ? 0 : 1 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.55 }, { opacity: b.dot ? 0 : 1, offset: 0.8 }, { opacity: b.dot ? 0 : 1 }], timing)
      }

      const end = () => run.forEach((one) => one.cancel())
      Promise.all(run.map((one) => one.finished)).then(
        () => {
          end()
          clear()
        },
        () => {}
      )
      return end
    },
    [clear, read]
  )

  return { panel, scene, shapes, copy, foot, copyOut, take, play }
}

function PeachOnboardingScreen({
  appName = "Plain",
  logo,
  email = "",
  benefits = BENEFITS,
  companyTypes = COMPANY_TYPES,
  companySizes = COMPANY_SIZES,
  seats = SEATS,
  goals = GOALS,
  providers = ["google", "microsoft"],
  promises = PROMISES,
  capturePoints = CAPTURE_POINTS,
  plan = "Premium",
  trialDays = 14,
  features = FEATURES,
  defaultStep = "welcome",
  defaultAnswers,
  onStepChange,
  history = true,
  signOutHref = "/sign-out",
  className,
  ...actions
}: PeachOnboardingActions & {
  appName?: string
  /** Your mark. It is on the card of the browser extension in the drawing. */
  logo?: React.ReactNode
  /** The address the account was made with. It cannot be invited. */
  email?: string
  /** The list under the welcome. */
  benefits?: string[]
  companyTypes?: string[]
  companySizes?: string[]
  /** How many people will use it. */
  seats?: string[]
  /** The choices of "What do you want to do first?". Each one names the first group. */
  goals?: Goal[]
  /** Which accounts can be connected, in order. */
  providers?: Provider[]
  /** What you promise about their email. Only say what is true of your app. */
  promises?: Pledge[]
  /** Two short lines under the drawing of the extension. */
  capturePoints?: string[]
  /** The plan the trial is for. */
  plan?: string
  trialDays?: number
  /** What the plan has. Six fit without scrolling. */
  features?: PlanFeature[]
  defaultStep?: PeachOnboardingStep
  /** Answers you have already, to go on from a later step. */
  defaultAnswers?: Partial<PeachOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: PeachOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  signOutHref?: string
  className?: string
}) {
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const { panel, scene, shapes, copy, foot, copyOut, take, play } = useMorph()

  const [answers, setAnswers] = React.useState<PeachOnboardingAnswers>({ ...EMPTY, ...defaultAnswers })
  const [rows, setRows] = React.useState<string[]>(() => {
    const given = defaultAnswers?.invites ?? []
    return [...given, ...Array.from({ length: Math.max(0, INVITE_ROWS - given.length) }, () => "")]
  })
  const [problems, setProblems] = React.useState<Record<string, string>>({})
  const [pending, setPending] = React.useState(false)
  const flow = useFlow(defaultStep, onStepChange, { history, about: [JSON.stringify(answers), JSON.stringify(rows)], name: "peach-onboarding" })
  /* The old step does not wait to go, but it has to be measured before the next one is drawn. */
  const { step, leaving } = useDrawn(flow, 0, (last) => {
    work.current = undefined
    setProblems({})
    move(placeOf(flow.step) >= placeOf(last) ? 1 : -1)
  })
  /* How many lines of the last step are done. */
  const [made, setMade] = React.useState(0)
  /* Which way the last change went, and a number that grows with each. 0 is the first page, which stays still. */
  const [turn, setTurn] = React.useState({ way: 1, count: 0 })

  const steps = (["welcome", "name", "company", "goal", "connect", "capture", "invite", "trial"] as const).filter(
    (one) => (one !== "connect" || actions.onConnect) && (one !== "capture" || actions.onExtension) && (one !== "trial" || actions.onTrial)
  )
  const placeOf = (one: PeachOnboardingStep) => (one === "ready" ? steps.length : steps.indexOf(one))
  const place = placeOf(step)
  const tone = TONES[step]
  const goal = goals.find((one) => one.id === answers.goal) ?? goals[goals.length - 1]
  const invites = rows.map((row) => row.trim()).filter(Boolean)
  const company = answers.company.trim()
  const left = providers.filter((one) => !answers.connected.some((account) => account.provider === one))

  /* A new number for each save and each change of step, so an answer that comes late is dropped. */
  const run = React.useRef(0)
  useVisit(() => {
    run.current += 1
    setPending(false)
  }, flow.visit)
  /* The visit that shows now, for an account that is connected after they went on. */
  const shown = React.useRef(flow.visit)
  React.useLayoutEffect(() => {
    shown.current = flow.visit
  })
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  /* The setup that runs. Coming back to the page waits for it, and does not start another. */
  const work = React.useRef<ReturnType<typeof attempt>>(undefined)

  React.useLayoutEffect(() => {
    if (turn.count) return play(turn.way)
  }, [turn, play])

  React.useEffect(() => {
    if (!turn.count) return
    root.current?.scrollIntoView({ block: "start" })
    root.current?.querySelector<HTMLElement>("[data-first]")?.focus({ preventScroll: true })
  }, [turn])

  /** Call it in the same turn as a change to what the panel shows, so that change moves. */
  function move(way: number) {
    take()
    setTurn((now) => ({ way, count: now.count + 1 }))
  }

  /** There is no way back once the space is being made. */
  function onward() {
    const next = steps[place + 1]
    if (next) flow.go(next)
    else flow.go("ready", "close")
  }

  function set(patch: Partial<PeachOnboardingAnswers>) {
    setAnswers((now) => ({ ...now, ...patch }))
    if (Object.keys(problems).length) setProblems({})
  }

  /** Shows the problems and puts the focus on the first. "form" is the message over the button. */
  function show(found: Record<string, string>) {
    setProblems(found)
    const first = Object.keys(found)[0]
    if (first && first !== "form") root.current?.querySelector<HTMLElement>(`[id="${id}${first}"]`)?.focus()
    return !first
  }

  /** Runs what the app does with this step. Answers what came back, or null when it failed or was left. */
  async function save(action: (() => SaveAnswer) | undefined, field = "form") {
    if (pending) return null
    const mine = (run.current += 1)
    setProblems({})
    setPending(true)
    const answer = await attempt(() => action?.(), "That did not save. Check your connection and try again.")
    if (mine !== run.current) return null
    setPending(false)
    if (answer.ok) return { value: answer.value }
    show({ [field]: answer.message })
    return null
  }

  async function next(event: React.FormEvent) {
    event.preventDefault()
    if (pending || leaving) return
    const { firstName, lastName, companyType, companySize, seats: people } = answers
    const found: Record<string, string> = {}

    if (step === "name") {
      if (!firstName.trim()) found.firstName = "Enter your first name"
      if (!lastName.trim()) found.lastName = "Enter your last name"
      if (show(found) && (await save(() => actions.onName?.({ firstName: firstName.trim(), lastName: lastName.trim() })))) onward()
    } else if (step === "company") {
      if (!company) found.company = "Enter the name of your company"
      if (!companyType) found.companyType = "Choose the closest one"
      if (!companySize) found.companySize = "Choose a size"
      if (!people) found.seats = "Choose a number"
      if (show(found) && (await save(() => actions.onCompany?.({ company, companyType, companySize, seats: people })))) onward()
    } else if (step === "goal") {
      if (!answers.goal) {
        setProblems({ form: "Choose one to go on" })
        root.current?.querySelector<HTMLElement>("input[type=radio]")?.focus()
      } else if (await save(() => actions.onGoal?.(answers.goal))) onward()
    } else if (step === "capture") {
      if (await save(actions.onExtension)) {
        set({ extension: true })
        onward()
      }
    } else if (step === "invite") {
      rows.forEach((row, n) => {
        const address = row.trim().toLowerCase()
        if (!address) return
        if (!EMAIL.test(address)) found[`invite${n}`] = "That is not an email address"
        else if (address === email.toLowerCase()) found[`invite${n}`] = "That is you"
        else if (rows.findIndex((other) => other.trim().toLowerCase() === address) < n) found[`invite${n}`] = "This one is in the list already"
      })
      if (!invites.length) found.invite0 = "Enter at least one address"
      if (show(found) && (await save(() => once("invite", invites.join(), () => actions.onInvite?.(invites))))) {
        set({ invites })
        onward()
      }
    } else if (step === "trial") {
      if (await save(() => once("trial", true, () => actions.onTrial?.()))) {
        set({ trial: true })
        onward()
      }
    } else if (step === "ready") {
      if (problems.form) setup()
      else if (made >= tasks.length) handOver(() => actions.onDone?.({ ...answers, company }))
    } else onward()
  }

  async function connect(provider: Provider) {
    const mine = (run.current += 1)
    const answer = await attempt(() => actions.onConnect?.(provider), "That did not connect. Try again.")
    /* Skipped while the provider's page was open. */
    if (shown.current !== flow.visit) return
    if (!answer.ok) return answer.message
    const value: unknown = answer.value
    const address = typeof value === "object" && value !== null && "email" in value && typeof value.email === "string" ? value.email : email
    const add = () => setAnswers((now) => ({ ...now, connected: [...now.connected, { provider, email: address }] }))
    /* They left the page and came back while it was open. It is connected all the same. */
    if (mine === run.current) move(1)
    add()
  }

  const tasks = [
    company ? `Making a space for ${company}` : "Making your space",
    `Adding a group for your ${goal.noun}`,
    ...(answers.connected.length ? ["Bringing in your contacts"] : []),
    ...(answers.invites.length ? [answers.invites.length === 1 ? "Inviting one person" : `Inviting ${answers.invites.length} people`] : []),
  ]

  /* The lines tick at their own pace, and the last one waits for the app. */
  async function setup() {
    const mine = (run.current += 1)
    const last = tasks.length - 1
    setProblems({})
    setMade(0)
    const setUp = (work.current ??= attempt(() => actions.onSetup?.({ ...answers, company }), "We could not finish the setup. Your answers are safe."))
    for (let n = 0; n < last; n++) {
      await wait(TASK_FOR)
      if (mine !== run.current) return
      setMade(n + 1)
    }
    const [answer] = await Promise.all([setUp, wait(TASK_FOR)])
    if (mine !== run.current) return
    if (!answer.ok) {
      work.current = undefined
      return setProblems({ form: answer.message })
    }
    setMade(tasks.length)
  }

  /* It starts on its own when the last step comes, also when the screen starts there. */
  const begin = useLatest(() => {
    if (made < tasks.length && !problems.form) void setup()
  })
  React.useEffect(() => {
    if (step !== "ready") return
    const soon = setTimeout(() => begin())
    return () => clearTimeout(soon)
  }, [step, begin])

  const ready = step === "ready" && made >= tasks.length
  const field = (name: string) => ({
    id: id + name,
    "aria-invalid": problems[name] ? true : undefined,
    "aria-describedby": problems[name] ? `${id}${name}-problem` : undefined,
  })
  const problem = (name: string) => (
    <FieldError id={`${id}${name}-problem`} className="mt-1 text-[12px] leading-4 font-medium">
      {problems[name]}
    </FieldError>
  )

  const words: Record<PeachOnboardingStep, { title: string; text?: string; button?: string }> = {
    welcome: { title: `Welcome to ${appName}, one home for everyone you know`, button: "Next" },
    name: { title: "Let's make this space yours", text: "Two minutes, and you are ready to go", button: "Next" },
    company: { title: "Now a bit about your company", text: "It helps us set things up the right way", button: "Next" },
    goal: { title: "What do you want to do first?", text: "We'll add a group that fits, so you don't start empty. You can add more later.", button: "Next" },
    connect: answers.connected.length ? { title: `Your ${goal.noun} are on their way`, button: "Next" } : { title: `Connect your email to bring in your ${goal.noun}` },
    capture: { title: `Save ${goal.noun} from any page you visit`, text: `Add the ${appName} extension to your browser and keep the people you come across in one click.`, button: "Get the extension" },
    invite: { title: "Bring in the people you work with", text: "They get an email with a link to join. You share the same groups and notes.", button: "Send invites" },
    trial: { title: `Have ${plan} free for ${trialDays} days`, text: `Try everything ${appName} can do. When the ${trialDays} days are over, you choose what comes next.`, button: "Start free trial" },
    ready: ready
      ? { title: `${company || "Your space"} is ready${answers.firstName ? `, ${answers.firstName.trim()}` : ""}`, button: `Open ${appName}` }
      : { title: `Setting up ${company || "your space"}`, button: problems.form ? "Try again" : "Almost there" },
  }
  const { title, text, button } = words[step]
  const working = step === "ready" && !ready && !problems.form

  return (
    <div ref={root} data-slot="peach-onboarding-screen" data-density="comfortable" className={cn(look, "relative isolate flex min-h-svh flex-col bg-(--app) text-ink antialiased md:items-center md:justify-center md:p-6", className)}>
      <style>{MOTION}</style>
      <AppBehind company={company} />

      {/* On a phone this is the strip of the app above the dialog. */}
      <a
        href={signOutHref}
        className={cn(small, "absolute start-4 top-4 z-10 flex h-8 items-center rounded-full bg-page px-3 text-ink transition-colors duration-150 hover:bg-hover focus-ring md:top-auto md:bottom-[17px] md:h-[26px] md:px-2.5")}
      >
        Log out
      </a>

      <main className="relative mt-16 flex w-full flex-1 flex-col bg-page shadow-(--dialog) md:mt-0 md:max-w-[850px] md:flex-none">
        <form noValidate onSubmit={next} className="relative flex flex-1 flex-col overflow-x-clip md:grid md:min-h-[420px] md:flex-none md:grid-cols-[39fr_46fr] md:grid-rows-[1fr_auto]">
          <div ref={copyOut} inert aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden" />
          <div className="md:col-start-1 md:row-start-1">
            <div ref={copy} className="px-6 pt-5 pb-5 md:px-8 md:pt-[30px] md:pb-4 lg:px-10">
              {place > 0 && step !== "ready" && (
                <button type="button" onClick={() => flow.go(steps[place - 1])} className={cn(small, "-ms-2 -mt-2.5 mb-1 flex h-9 items-center gap-0.5 rounded-full ps-1.5 pe-2.5 text-ink-2 hover:text-ink focus-ring md:-mt-1 md:mb-[10px] md:h-7 md:ps-2")}>
                  <ChevronLeftIcon className="size-3.5" />
                  Back
                </button>
              )}
              <h1
                key={step}
                tabIndex={-1}
                data-first={["name", "company", "invite"].includes(step) ? undefined : ""}
                aria-describedby={step === "ready" ? undefined : id + "progress"}
                className="[font-family:var(--display)] text-[28px] leading-[31px] font-[590] tracking-[-0.022em] text-balance outline-none lg:text-[32px] lg:leading-[35.2px] lg:text-wrap"
              >
                {title}
              </h1>
              {step !== "ready" && (
                <p id={id + "progress"} className="sr-only">
                  Step {place + 1} of {steps.length}
                </p>
              )}
              {text && <p className="mt-3 text-[15px] leading-[18px] text-ink-2 md:mt-[13px]">{text}</p>}
              {step === "welcome" && (
                <ul className="mt-3 grid gap-2 text-[15px] leading-[18px] text-ink-2 md:mt-[17px]">
                  {benefits.map((one) => (
                    <li key={one} className="relative ps-3 before:absolute before:start-px before:top-[7px] before:size-[5px] before:rounded-full before:bg-current">
                      {one}
                    </li>
                  ))}
                </ul>
              )}
              {step === "connect" && (
                <ul className="mt-3 grid gap-2.5 text-[15px] leading-[18px] text-ink-2 md:mt-[25px] md:gap-[18px]">
                  {promises.map((one) => (
                    <li key={one.text} className="flex items-center gap-2.5 ps-0.5">
                      <span aria-hidden>{one.icon}</span>
                      {one.text}
                    </li>
                  ))}
                </ul>
              )}
              {step === "ready" && (
                <ul className="mt-4 grid gap-3 text-[15px] leading-[18px] md:mt-[17px]">
                  {tasks.map((task, n) => (
                    <li key={task} className={cn("flex items-center gap-2.5 transition-colors duration-300", n < made ? "text-ink" : "text-ink-2")}>
                      <span aria-hidden className="flex size-4 items-center justify-center">
                        {n < made ? <CheckIcon className="peach-tick" /> : n === made && !problems.form ? <Spinner role={undefined} label="" aria-hidden className="size-3.5" /> : <span className="size-[5px] rounded-full bg-(--dot)" />}
                      </span>
                      {task}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div
            ref={panel}
            data-tone={tone}
            className="relative isolate flex min-h-[352px] flex-1 flex-col overflow-hidden transition-[background-color] duration-(--move) ease-(--ease) motion-reduce:transition-none md:col-start-2 md:row-span-2 md:row-start-1 md:min-h-0"
            style={{ backgroundColor: `var(--${tone})`, "--lift": `var(--${tone}-lift)`, "--move": `${MOVE}ms`, "--ease": EASE } as React.CSSProperties}
          >
            <div aria-hidden className={cn("absolute inset-0 -z-10 bg-linear-to-b from-(--night-top) to-(--night) transition-opacity duration-(--move) ease-(--ease) motion-reduce:transition-none", tone !== "night" && "opacity-0")} />
            <div ref={shapes} inert aria-hidden className="pointer-events-none absolute inset-0" />
            <div ref={scene} className="relative flex flex-1 flex-col">
              {step === "welcome" && <AppPreview group={goals[0].group} columns={goals[0].columns} others={goals.slice(1, 5).map((one) => one.group)} />}

              {step === "name" && (
                <Fields>
                  <div>
                    <label htmlFor={id + "firstName"} className={cn(label, "block")}>
                      What&apos;s your first name?
                    </label>
                    <input {...field("firstName")} data-first data-piece value={answers.firstName} onChange={(event) => set({ firstName: event.target.value })} autoComplete="given-name" placeholder="Jo" className={cn(control, "mt-1 block")} />
                    {problem("firstName")}
                  </div>
                  <div>
                    <label htmlFor={id + "lastName"} className={cn(label, "block")}>
                      What&apos;s your last name?
                    </label>
                    <input {...field("lastName")} data-piece value={answers.lastName} onChange={(event) => set({ lastName: event.target.value })} autoComplete="family-name" placeholder="Rivera" className={cn(control, "mt-1 block")} />
                    {problem("lastName")}
                  </div>
                </Fields>
              )}

              {step === "company" && (
                <Fields>
                  <div>
                    <label htmlFor={id + "company"} className={cn(label, "block")}>
                      What is your company called?
                    </label>
                    <input {...field("company")} data-first data-piece value={answers.company} onChange={(event) => set({ company: event.target.value })} autoComplete="organization" placeholder="Acme" className={cn(control, "mt-1 block")} />
                    {problem("company")}
                  </div>
                  {(
                    [
                      ["companyType", "What kind of company is it?", companyTypes],
                      ["companySize", "How many people work there?", companySizes],
                      ["seats", `How many of you will use ${appName}?`, seats],
                    ] as const
                  ).map(([name, question, options]) => (
                    <div key={name}>
                      <label htmlFor={id + name} className={cn(label, "block")}>
                        {question}
                      </label>
                      <Select value={answers[name]} onValueChange={(value) => set({ [name]: value })}>
                        <SelectTrigger {...field(name)} data-piece className={cn(control, "mt-1 flex pe-[9px] md:h-7 data-[state=open]:border-ink [&_svg]:text-ink-2")}>
                          <SelectValue placeholder="Choose one" />
                        </SelectTrigger>
                        <SelectContent data-density="comfortable" sideOffset={3} className={cn(look, "rounded-none border-line bg-surface shadow-[0_8px_24px_rgb(0_0_0/0.16)]")}>
                          {options.map((one) => (
                            <SelectItem key={one} value={one} className="rounded-none text-[15px] focus:bg-hover md:text-[13px]">
                              {one}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {problem(name)}
                    </div>
                  ))}
                </Fields>
              )}

              {step === "goal" && (
                <fieldset className="m-auto w-full max-w-[348px] px-6 py-6" aria-describedby={problems.form ? id + "problem" : undefined}>
                  <legend className="sr-only">{title}</legend>
                  <div className="grid gap-3 md:gap-4">
                    {goals.map((one) => (
                      <label
                        key={one.id}
                        data-piece
                        className={cn(
                          label,
                          "relative flex min-h-11 cursor-pointer items-center gap-3 rounded-full bg-surface py-2 ps-4 pe-5 shadow-(--lift) transition-[translate] duration-200 ease-out hover:-translate-y-px active:translate-y-0 has-[input:focus-visible]:focus-outline motion-reduce:transition-none"
                        )}
                      >
                        <input type="radio" name={id + "goal"} value={one.id} checked={answers.goal === one.id} onChange={() => set({ goal: one.id })} className="peer sr-only" />
                        <span
                          aria-hidden
                          className="flex size-[18px] shrink-0 items-center justify-center rounded-full border border-edge transition-colors duration-150 peer-checked:border-ink peer-checked:bg-ink *:scale-0 peer-checked:*:scale-100"
                        >
                          <span className="size-2 rounded-full bg-surface transition-[scale] duration-(--motion-base) ease-spring motion-reduce:transition-none" />
                        </span>
                        {one.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === "connect" && (
                <div className="m-auto grid w-full max-w-[348px] justify-items-center gap-5 px-6 py-6 md:pt-12">
                  {answers.connected.map((account) => (
                    <p key={account.provider} role="status" data-piece className="flex h-[60px] w-full items-center gap-3 rounded-full bg-surface ps-5 pe-6 shadow-(--lift)">
                      <CircleCheckIcon play="mount" className="size-5 shrink-0 text-ok-ink" />
                      <span className="min-w-0">
                        <span className={cn(small, "block")}>
                          <span className="capitalize">{account.provider}</span> connected
                        </span>
                        {account.email && <span className="block truncate text-[13px] leading-[17px] text-ink-2">{account.email}</span>}
                      </span>
                    </p>
                  ))}
                  {left.length > 0 && (
                    <div data-pieces role="group" aria-label="Accounts to connect" className="w-full">
                      <ProviderButtons
                        key={left.length}
                        providers={left}
                        verb="Connect with"
                        onProvider={connect}
                        onPendingChange={() => setProblems({})}
                        className="gap-3 [&>div]:gap-5"
                        buttonClassName="h-[60px] w-full border-0 bg-surface text-[15px] text-ink shadow-(--lift) hover:bg-[color-mix(in_srgb,var(--surface),var(--ink)_4%)] disabled:opacity-100 aria-disabled:opacity-100 md:text-[13px]"
                      />
                    </div>
                  )}
                  {!answers.connected.length && (
                    <button type="button" onClick={onward} className={cn(quiet, "md:mt-1")}>
                      No thanks, I&apos;ll add them by hand
                    </button>
                  )}
                </div>
              )}

              {step === "capture" && <CaptureScene appName={appName} logo={logo} group={goal.group} points={capturePoints} />}

              {step === "invite" && (
                <Fields>
                  <fieldset>
                    <legend className={cn(label, "mb-1")}>Who works with you?</legend>
                    <div className="grid gap-3">
                      {rows.map((row, n) => (
                        <div key={n}>
                          <input
                            {...field(`invite${n}`)}
                            data-first={n ? undefined : ""}
                            data-piece
                            type="email"
                            inputMode="email"
                            autoComplete="off"
                            aria-label={`Email address ${n + 1}`}
                            placeholder="name@work-email.com"
                            value={row}
                            onChange={(event) => {
                              setRows((now) => now.map((other, at) => (at === n ? event.target.value : other)))
                              setProblems({})
                            }}
                            className={cn(control, "block")}
                          />
                          {problem(`invite${n}`)}
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {rows.length < MOST_INVITES && (
                    <button
                      type="button"
                      onClick={() => {
                        const at = rows.length
                        setRows([...rows, ""])
                        requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[id="${id}invite${at}"]`)?.focus())
                      }}
                      className={cn(quiet, "-ms-3 -mt-2 justify-self-start")}
                    >
                      Add another
                    </button>
                  )}
                </Fields>
              )}

              {step === "trial" && (
                <ul className="m-auto grid w-full max-w-[460px] gap-5 px-6 py-8 text-white md:gap-[26px] md:px-10 md:py-0 lg:px-[50px]">
                  {features.map((one) => (
                    <li key={one.title} className="grid grid-cols-[16px_1fr] gap-x-[7px] md:h-[35px]">
                      <span aria-hidden data-piece="dot" className="mt-0.5 block size-4 rounded-[4px]">
                        {one.icon}
                      </span>
                      <span className={small}>{one.title}</span>
                      <span className="col-start-2 text-[13px] leading-[17px] text-white/75 md:text-[12px]">{one.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {step === "ready" && <AppPreview company={company} group={goal.group} columns={goal.columns} owner={answers.firstName.trim()} invited={answers.invites} filled={ready ? 4 : Math.min(3, made + 1)} />}
            </div>
          </div>

          <div ref={foot} className="relative flex flex-col bg-page px-6 pt-4 md:col-start-1 md:row-start-2 md:px-8 md:pt-0 lg:px-10">
            <FieldError id={id + "problem"} className="mb-3 text-center text-[13px] leading-[17px] font-medium">
              {problems.form}
            </FieldError>
            {(step === "capture" || step === "invite") && (
              <button type="button" data-foot={step} onClick={onward} className={cn(quiet, "mb-1 self-center md:mb-4")}>
                {step === "capture" ? "Maybe later" : "I'll work alone for now"}
              </button>
            )}
            {button && (
              <Button type="submit" data-foot="button" aria-disabled={pending || working || undefined} className={cn(primary, "aria-disabled:opacity-100")}>
                {(pending || working) && <Spinner role={undefined} label="" aria-hidden className="size-3.5" />}
                {button}
              </Button>
            )}
            <div aria-hidden className={cn("flex h-10 items-center justify-center transition-opacity duration-300 md:h-[54px]", step === "ready" && "opacity-0")}>
              <span className="relative flex gap-2">
                {steps.map((one) => (
                  <span key={one} className="size-1.5 rounded-full bg-(--dot)" />
                ))}
                <span className="absolute start-0 size-1.5 rounded-full bg-ink transition-transform duration-(--move) ease-(--ease) motion-reduce:transition-none rtl:-scale-x-100" style={{ transform: `translateX(${place * 14}px)`, "--move": `${MOVE}ms`, "--ease": EASE } as React.CSSProperties} />
              </span>
            </div>
          </div>
        </form>
      </main>

      <p aria-live="polite" className="sr-only">
        {step === "ready" ? (ready ? title : (tasks[made] ?? "")) : pending ? "Saving" : ""}
      </p>
    </div>
  )
}

function Fields({ children }: { children: React.ReactNode }) {
  return <div className="m-auto grid w-full max-w-[380px] gap-3.5 px-6 py-6 md:gap-4">{children}</div>
}

/** The empty app the dialog is over. The name fills in as it is typed. */
function AppBehind({ company }: { company: string }) {
  const nav = [
    [<SearchIcon key="i" />, "Search"],
    [<BellIcon key="i" />, "Notifications"],
    [<MailIcon key="i" />, "Messages"],
    [<SettingsIcon key="i" />, "Settings"],
  ] as const
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-(--app) text-ink-2">
      <div className="absolute inset-y-0 start-0 w-60 border-e border-(--app-line) max-md:hidden">
        <ul className={cn(small, "grid gap-3 pt-[65px] ps-[17px]")}>
          {nav.map(([icon, name]) => (
            <li key={name} className="flex items-center gap-1.5">
              {icon}
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute inset-x-0 top-0 h-16 border-b border-(--app-line) md:h-12">
        <div className={cn(small, "absolute start-[92px] top-6 flex max-w-[120px] items-center gap-1.5 md:start-[15px] md:top-[15px] md:max-w-[210px]")}>
          <Mark company={company} className="size-4 rounded-[4px] text-[10px]" />
          <span className="truncate">{company}</span>
        </div>
        <div className="absolute start-[264px] top-3 size-6 bg-line max-md:hidden" />
        <div className="absolute start-[296px] top-5 h-2 w-16 bg-line max-md:hidden" />
      </div>
      <div className="absolute inset-0 bg-(--veil)" />
    </div>
  )
}

/** The first letter of the company, on yellow. */
function Mark({ company, className }: { company: string; className?: string }) {
  return <span className={cn("flex shrink-0 items-center justify-center bg-(--mark) leading-none font-semibold text-(--mark-ink)", className)}>{Array.from(company.trim())[0]?.toUpperCase()}</span>
}

const FACES = [
  { back: "#ffc18a", wear: "#a8501a", skin: "#f8dcc6", hair: 0 },
  { back: "#f3da6b", wear: "#7c5c06", skin: "#c58a5f", hair: 1 },
  { back: "#a9d4fb", wear: "#1f5c96", skin: "#8f5f41", hair: 2 },
  { back: "#d9c1f4", wear: "#6438a0", skin: "#e8b995", hair: 1 },
  { back: "#b5e4c5", wear: "#1f6a44", skin: "#f3cfb3", hair: 2 },
  { back: "#f6bccb", wear: "#96304f", skin: "#a8714d", hair: 0 },
]
/* Short, long, and tied up. */
const HAIR = [
  "M9 13.500C8.200 8.600 11 6 15 6s6.800 2.600 6 7.500c-1.100-2.600-3.300-3.600-6-3.600s-4.900 1-6 3.600Z",
  "M8 19.500C6.900 11 8.700 5.800 15 5.800S23.100 11 22 19.500c-2-.7-2.100-5.400-3.100-7.900-2.500 1.100-5.300 1.100-7.800 0-1 2.500-1.100 7.200-3.100 7.900Z",
  "M15 1.800a2.500 2.500 0 0 1 2 4.100c2.900.8 4.700 3.200 4 7.600-1.100-2.600-3.300-3.600-6-3.600s-4.900 1-6 3.600c-.7-4.400 1.100-6.800 4-7.600a2.500 2.500 0 0 1 2-4.100Z",
]

/** Somebody. Drawn from four shapes, nobody in particular. */
function Face({ of, className }: { of: number; className?: string }) {
  const { back, wear, skin, hair } = FACES[of % FACES.length]
  return (
    <svg viewBox="0 0 30 30" className={cn("shrink-0 rounded-full", className)}>
      <path d="M0 0h30v30H0z" fill={back} />
      <path d="M15 20.500c6 0 10 3.500 10.800 9.500H4.200c.8-6 4.800-9.500 10.800-9.500Z" fill={wear} />
      <path d="M15 7.500a5.700 5.900 0 0 1 0 11.800a5.700 5.900 0 0 1 0-11.800Z" fill={skin} />
      <path d={HAIR[hair]} fill={wear} />
    </svg>
  )
}

function Bar({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <span className={cn("block h-1 rounded-[1px] bg-fill", className)} style={style} />
}

const CONTACTS = [
  { face: 0, name: 58, tag: "Warm", tint: "#bfe3fb", ink: "#174a6b" },
  { face: 3, name: 44, tag: "New", tint: "#ffd9df", ink: "#7a2036" },
  { face: 2, name: 66, tag: "Warm", tint: "#bfe3fb", ink: "#174a6b" },
  { face: 1, name: 50, tag: "Later", tint: "#fbe7a8", ink: "#5f4600" },
  { face: 4, name: 62, tag: "New", tint: "#ffd9df", ink: "#7a2036" },
  { face: 5, name: 40, tag: "Warm", tint: "#bfe3fb", ink: "#174a6b" },
]
/** The row that is open in the card. */
const OPEN = 1

/*
 * The app, small, running out of the panel at the end and the bottom: a list
 * of people under their stages, with one of them open beside it. `filled` goes
 * from 1 to 4 while the workspace is made: its name, the group, the stages and
 * the people. It starts full on the welcome.
 */
function AppPreview({
  company = "",
  group,
  columns,
  others = [],
  owner,
  invited = [],
  filled = 4,
}: {
  company?: string
  group: string
  columns: [string, string]
  /** More groups beside the first. Only on the welcome, as a new workspace has one. */
  others?: string[]
  owner?: string
  invited?: string[]
  filled?: number
}) {
  const has = (part: number) => filled >= part
  /* On the last step the people come one by one. On the welcome they are there. */
  const after = (n: number) => (owner === undefined ? undefined : { animationDelay: `${n * 70}ms` })
  const open = CONTACTS[OPEN]
  const who = owner ? <span className="max-w-[60px] truncate">{owner}</span> : <Bar className="w-5 bg-ink-3" />
  return (
    <div data-piece aria-hidden className="absolute start-6 top-7 -bottom-px min-h-[374px] w-[640px] border border-(--frame) bg-surface text-[9px] leading-[12px] font-medium text-ink md:start-12 md:top-[47px]">
      <div className="flex h-[34px] items-center gap-1.5 border-b border-line ps-3">
        <Mark company={company} className="size-3.5 rounded-[3px] text-[8px]" />
        {company ? <span className="peach-drop max-w-[120px] truncate">{company}</span> : <Bar className="w-14" />}
        <span className="absolute start-[196px] flex h-[19px] w-[152px] items-center gap-1 rounded-full bg-fill ps-2 text-ink-2">
          <SearchIcon className="size-2.5" />
          Search
        </span>
      </div>

      <div className="flex h-[29px] gap-4 border-b border-line ps-3">
        {has(2) ? (
          <span key={group} className="peach-drop -mb-px flex items-center gap-1 border-b-[1.5px] border-ink">
            <GroupMark of={0} className="size-3.5 rounded-[3px]" />
            {group}
          </span>
        ) : (
          <Bar className="my-auto w-16" />
        )}
        {others.map((name, n) => (
          <span key={name} className="flex items-center gap-1 text-ink-2">
            <GroupMark of={n + 1} className="size-3.5 rounded-[3px]" />
            {name}
          </span>
        ))}
      </div>

      <div className="flex h-[46px] items-center gap-3 ps-3">
        {has(2) ? <span className="peach-drop [font-family:var(--display)] text-[17px] leading-5 font-semibold tracking-[-0.02em]">{group}</span> : <Bar className="h-2.5 w-24" />}
        <span className="flex ps-1">
          {invited.slice(0, 4).map((address, n) => (
            <span key={address} className="peach-pop -ms-1 flex size-[17px] items-center justify-center rounded-full border border-surface bg-fill text-[8px] leading-none" style={{ animationDelay: `${n * 70}ms` }}>
              {address[0].toUpperCase()}
            </span>
          ))}
        </span>
      </div>

      {columns.map((column, c) => (
        <div key={column} className="mb-[14px]">
          <p className="flex h-[21px] items-start gap-1.5 ps-3">
            {has(3) ? <span className={cn("peach-drop rounded-full px-1.5 leading-[14px]", c ? "bg-(--stage) text-(--stage-ink)" : "bg-fill")}>{column}</span> : <Bar className="mt-1 w-12" />}
          </p>
          {CONTACTS.slice(c * 3, c * 3 + 3).map((person, n) => (
            <div key={person.face} className={cn("relative h-[30px] border-t border-line", has(4) && c * 3 + n === OPEN && "bg-fill")}>
              {has(4) && (
                <div className="peach-drop flex h-full items-center ps-3" style={after(c * 3 + n)}>
                  <Face of={person.face} className="size-[19px]" />
                  <Bar className="ms-2 h-[5px] bg-ink-2" style={{ width: person.name }} />
                  <span className="absolute start-[122px] rounded-full px-1.5 leading-[14px]" style={{ background: person.tint, color: person.ink }}>
                    {person.tag}
                  </span>
                  <span className="absolute start-[172px] flex items-center gap-1 text-ink-2">
                    <UserIcon className="size-2.5" />
                    {who}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}

      {has(4) && (
        <div className="peach-pop absolute start-[246px] top-[128px] w-[142px] rounded-[6px] border border-line bg-surface p-3 shadow-(--lift)" style={after(6)}>
          <Face of={open.face} className="size-9" />
          <Bar className="mt-2.5 h-[7px] w-[72px] bg-ink" />
          <Bar className="mt-[7px] w-[96px]" />
          <div className="mt-3 grid gap-[9px] border-t border-line pt-3 text-ink-2">
            <Row icon={<MailIcon className="size-2.5" />}>
              <Bar className="w-[74px]" />
            </Row>
            <Row icon={<KanbanIcon className="size-2.5" />}>
              <span className="max-w-[92px] truncate text-ink">{columns[0]}</span>
            </Row>
            <Row icon={<BellIcon className="size-2.5" />}>
              <span className="text-ink">Next week</span>
            </Row>
          </div>
        </div>
      )}
    </div>
  )
}

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="flex h-[12px] items-center gap-[6px]">
      {icon}
      {children}
    </span>
  )
}

const MARKS = [
  { icon: UsersIcon, back: "#c9ecd6", front: "#123d29" },
  { icon: UserIcon, back: "#e2d5f8", front: "#43217a" },
  { icon: SparklesIcon, back: "#ffd9b0", front: "#6b3400" },
  { icon: StarIcon, back: "#cfe3fb", front: "#123f75" },
  { icon: BlocksIcon, back: "#f7d3e2", front: "#7a1d48" },
]

function GroupMark({ of, className }: { of: number; className?: string }) {
  const { icon: Icon, back, front } = MARKS[of % MARKS.length]
  return (
    <span className={cn("flex shrink-0 items-center justify-center", className)} style={{ background: back, color: front }}>
      <Icon className="size-[64%]" />
    </span>
  )
}

/** Somebody's page, the frame that found them on it, and the card that keeps them. It plays once. */
function CaptureScene({ appName, logo, group, points }: { appName: string; logo?: React.ReactNode; group: string; points: string[] }) {
  return (
    <div className="absolute start-1/2 top-0 h-[420px] w-[460px] -translate-x-1/2 max-md:bottom-0 max-md:my-auto max-md:h-[352px] text-[10px] font-medium max-[359px]:scale-[0.78] rtl:translate-x-1/2">
      <div aria-hidden>
        <div data-piece className="absolute start-[56px] top-[38px] h-[262px] w-[292px] overflow-hidden rounded-t-[10px] border border-b-0 border-(--lilac-line) bg-surface [mask-image:linear-gradient(#000_62%,transparent)]">
          <span className="flex h-[27px] items-center justify-center">
            <span className="flex h-[15px] w-[148px] items-center rounded-full bg-fill ps-1.5 text-ink-2">
              <LockIcon className="size-2" />
            </span>
          </span>
          <span className="block h-[52px] bg-(--lilac-tab)" />
          <Bar className="absolute start-6 top-[126px] h-[9px] w-[104px] bg-ink" />
          <Bar className="absolute start-6 top-[143px] h-[6px] w-[78px] bg-ink-3" />
          {[244, 226, 238, 150].map((width, n) => (
            <Bar key={width} className="absolute start-6 h-[5px]" style={{ width, top: 172 + n * 14 }} />
          ))}
        </div>
        <Face of={3} className="absolute start-[78px] top-[86px] size-[66px] border-[3px] border-surface" />

        {/* The four corners close in on the person. */}
        <span className="peach-frame absolute start-[68px] top-[76px] h-[122px] w-[132px]">
          {["start-0 top-0 border-s-2 border-t-2 rounded-ss-[6px]", "end-0 top-0 border-e-2 border-t-2 rounded-se-[6px]", "start-0 bottom-0 border-s-2 border-b-2 rounded-es-[6px]", "end-0 bottom-0 border-e-2 border-b-2 rounded-ee-[6px]"].map((corner) => (
            <span key={corner} className={cn("absolute size-4 border-(--lilac-edge)", corner)} />
          ))}
        </span>
        <svg viewBox="0 0 118 48" className="absolute start-[200px] top-[110px] h-12 w-[118px] text-(--lilac-edge) rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path className="peach-thread" pathLength={1} strokeDasharray="1" d="M1 25C46 12 104 2 104 46" />
        </svg>

        <div data-piece className="absolute start-[212px] top-[156px] h-[146px] w-[194px] rounded-[10px] border border-(--lilac-edge) bg-surface shadow-(--lift)">
          <p className="flex h-[33px] items-center gap-2 border-b border-line ps-3 text-[11px]">
            <span className="flex size-[18px] items-center justify-center rounded-full bg-ink text-[10px] text-page">{logo ?? <CheckIcon className="size-2.5" />}</span>
            <span className="max-w-[140px] truncate">{appName}</span>
          </p>
          <span className="peach-drop absolute start-3 top-[43px] flex items-center gap-2.5 [animation-delay:760ms]">
            <Face of={3} className="size-[30px]" />
            <span className="grid gap-[7px]">
              <Bar className="h-[6px] w-[74px] bg-ink" />
              <Bar className="w-[52px]" />
            </span>
          </span>
          <span className="peach-drop absolute start-3 top-[84px] flex items-center gap-1.5 text-ink-2 [animation-delay:850ms]">
            Add to
            <GroupMark of={0} className="size-3.5 rounded-[3px]" />
            <span className="max-w-[104px] truncate text-ink">{group}</span>
          </span>
          <span className="peach-drop absolute inset-x-3 bottom-3 flex h-6 items-center justify-center gap-1 rounded-full bg-ink text-page [animation-delay:940ms]">
            <CheckIcon className="size-2.5" />
            Saved
          </span>
        </div>
      </div>

      <ul className="absolute inset-x-0 top-[366px] flex justify-center gap-7 text-[13px] leading-[18px] text-(--lilac-ink) max-md:top-[322px]">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-1.5">
            <CheckIcon aria-hidden />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

export {
  PeachOnboardingScreen,
  type Connected as PeachOnboardingAccount,
  type Goal as PeachOnboardingGoal,
  type PeachOnboardingActions,
  type PeachOnboardingAnswers,
  type PeachOnboardingStep,
  type Pledge as PeachOnboardingPromise,
  type PlanFeature as PeachOnboardingFeature,
}
