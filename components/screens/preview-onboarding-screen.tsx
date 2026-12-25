"use client"

import * as React from "react"
import "@fontsource-variable/inter/opsz.css"

import { useFileUrl, useFlow, useFrom, useHandOver, useLatest, useOnce, useVisit } from "@/lib/block-hooks"
import { attempt, initials, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { BellIcon } from "@/components/icons/bell"
import { BoxIcon } from "@/components/icons/box"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { ClockIcon } from "@/components/icons/clock"
import { EyeIcon } from "@/components/icons/eye"
import { FileIcon } from "@/components/icons/file"
import { LockIcon } from "@/components/icons/lock"
import { MailIcon } from "@/components/icons/mail"
import { MoreIcon } from "@/components/icons/more"
import { PlusIcon } from "@/components/icons/plus"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SparklesIcon } from "@/components/icons/sparkles"
import { UploadIcon } from "@/components/icons/upload"
import { UserIcon } from "@/components/icons/user"
import { UsersIcon } from "@/components/icons/users"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

/*
 * Setting up a workspace beside a drawing of the app it makes. The drawing
 * moves to the part being filled in, lifts it out and shows what was typed.
 * At the end it opens to the whole window and its grey bars turn into words.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. --press is
 * the main button under the pointer, --tint and --tint-2 a chosen card and a
 * chosen pill, --tile the line of a card or a pill, --halo the glow round a part that is lifted out, --soft the
 * shadow of a white button. The line that starts with --side is the drawing.
 */
const look = [
  "[font-family:'Inter_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#f5f5f6] [--surface:#ffffff] [--field:#ffffff] [--fill:#eef0f1] [--hover:#f6f7f8]",
  "[--ink:#17181a] [--ink-2:#5c5e63] [--ink-3:#6d7076] [--line:#eeeff0] [--tile:#e6e7ea] [--edge:#8f9197] [--switch-off:var(--edge)]",
  "[--brand:#3b6be8] [--brand-ink:#ffffff] [--focus:#3b6be8] [--press:#2c58cc] [--tint:#ebf0fe] [--tint-2:#d8e2fc] [--halo:#bccdf5]",
  "[--danger-ink:#c4262c] [--danger-fill:#c9343a]",
  "[--soft:0_0_0_1px_rgb(28_40_64/0.06),0_2px_4px_-2px_rgb(28_40_64/0.16)] [--sheet-lift:inset_0_0_0_3px_#ffffff,inset_0_0_0_4px_#eeeff0,0_0_0_1px_rgb(28_40_64/0.07),0_16px_64px_0_rgb(24_41_75/0.18)] [--lift:0_0_0_1px_rgb(28_40_64/0.05),0_4px_8px_-4px_rgb(28_40_64/0.12),0_4px_12px_-2px_rgb(24_41_75/0.16)]",
  "[--side:#fbfbfb] [--bar:#e8eaea] [--dot:#cbcdcf] [--mark:#4a4c4e] [--sheet:#52ad81] [--spark:#735fb3]",
  "dark:[--page:#101112] dark:[--canvas:#0b0c0d] dark:[--surface:#1b1c1f] dark:[--field:#17181a] dark:[--fill:#26282b] dark:[--hover:#26282b]",
  "dark:[--ink:#f1f2f3] dark:[--ink-2:#a4a7ac] dark:[--ink-3:#8d9096] dark:[--line:#26282b] dark:[--tile:#34363a] dark:[--edge:#6e7178]",
  "dark:[--brand:#3d6ce9] dark:[--brand-ink:#ffffff] dark:[--focus:#6d99ff] dark:[--press:#2f5cd2] dark:[--tint:#17233f] dark:[--tint-2:#243864] dark:[--halo:#2b4175]",
  "dark:[--danger-ink:#ff7a7a] dark:[--danger-fill:#c9343a]",
  "dark:[--soft:inset_0_0_0_1px_#34363a] dark:[--sheet-lift:inset_0_0_0_3px_#1b1c1f,inset_0_0_0_4px_#2b2d31,0_0_0_1px_#34363a,0_24px_64px_0_rgb(0_0_0/0.7)] dark:[--lift:0_0_0_1px_#2f3135,0_12px_32px_-8px_rgb(0_0_0/0.7)]",
  "dark:[--side:#151618] dark:[--bar:#2a2c30] dark:[--dot:#3a3d42] dark:[--mark:#9fa2a8] dark:[--sheet:#4ab583] dark:[--spark:#a58be8]",
  "[--motion-press:1] [--motion-fast:200ms]",
]

/* The moves of this screen. The still frame for people who ask for less motion is at the end. */
const MOTION = `
@keyframes preview-step { from { opacity: 0; filter: blur(2px); transform: translateX(var(--from)); } }
@keyframes preview-word { from { opacity: 0; filter: blur(2.5px); } }
@keyframes preview-leave { to { opacity: 0; } }
@keyframes preview-open { from { clip-path: inset(var(--t) var(--r) var(--b) var(--l) round var(--round)); } to { clip-path: inset(0 0 0 0 round 0); } }
@keyframes preview-zoom { from { transform: translate(var(--x), var(--y)); } }
@keyframes preview-sheet { from { opacity: 0; transform: translateY(12px) scale(0.97); } }
@keyframes preview-run { 0% { stroke-dashoffset: 30; } 16%, 100% { stroke-dashoffset: -100; } }
@keyframes preview-glow { 0% { background-color: var(--tint-2); } 14%, 100% { background-color: var(--surface); } }
@keyframes preview-row { 0%, 4% { background-color: var(--dot); } 12%, 74% { background-color: var(--brand); } 90%, 100% { background-color: var(--dot); } }
@keyframes preview-grow { 0%, 6% { transform: scaleX(0); } 16%, 74% { transform: scaleX(1); opacity: 1; } 90%, 100% { transform: scaleX(1); opacity: 0; } }
.preview-step { animation: preview-step 340ms cubic-bezier(0.33, 1, 0.68, 1); }
.preview-word { animation: preview-word 340ms cubic-bezier(0.33, 1, 0.68, 1) backwards; }
.preview-leave { animation: preview-leave 200ms ease-out forwards; }
.preview-open { animation: preview-open 700ms cubic-bezier(0.2, 0, 0, 1); }
.preview-zoom { animation: preview-zoom 700ms cubic-bezier(0.2, 0, 0, 1); }
.preview-sheet { animation: preview-sheet 420ms cubic-bezier(0.2, 0, 0, 1); }
.preview-live .preview-run { animation: preview-run 4.8s cubic-bezier(0.4, 0, 0.6, 1) infinite backwards; }
.preview-live .preview-glow { animation: preview-glow 4.8s ease-out infinite backwards; }
.preview-live .preview-row { animation: preview-row 4.8s ease-out infinite backwards; }
.preview-live .preview-grow { animation: preview-grow 4.8s cubic-bezier(0.2, 0, 0, 1) infinite backwards; }
@media (prefers-reduced-motion: reduce) {
  .preview-step, .preview-word, .preview-open, .preview-zoom, .preview-sheet { animation: none; }
  .preview-live :is(.preview-run, .preview-glow, .preview-row, .preview-grow) { animation: none; }
  .preview-leave { animation-duration: 1ms; }
}
`

type PreviewOnboardingStep = "profile" | "workspace" | "sync" | "sync-check" | "customize" | "invite" | "setup" | "trial" | "done"

type Invite = { email: string; role: string }

/** Everything the person answered. */
type PreviewOnboardingAnswers = {
  firstName: string
  lastName: string
  photo: File | null
  /** The switch for product emails. It starts off. */
  updates: boolean
  company: string
  companyLogo: File | null
  handle: string
  country: string
  heardFrom: string
  /** The id of the choice in `sharing`. */
  sharing: string
  /** The account they connected, or null when they went on without one. */
  connected: Provider | null
  /** The label of what they use it for, and of what they work on now. */
  use: string
  work: string
  /** Filled in when they picked "Other". */
  team: string
  /** Only the rows with an address in them. */
  invites: Invite[]
}

type Sharing = { id: string; title: string; text: string }

/** `work` is the second question, `lists` are the lists the workspace starts with. */
type Use = { label: string; work: string[]; lists: string[] }

/** The words of the drawing. It shows grey bars until the workspace is made. */
type PreviewWords = { sources: [string, string]; search: string; nav: [string, string, string]; records: [string, string, string]; lists: string; help: string; view: string; columns: string[] }

type PreviewOnboardingActions = {
  onProfile?: (answers: Pick<PreviewOnboardingAnswers, "firstName" | "lastName" | "photo" | "updates">) => SaveAnswer
  /** Runs before onWorkspace. Answer `{ error }` when the handle is taken, and it shows under the handle. */
  onCheckHandle?: (handle: string) => SaveAnswer
  onWorkspace?: (answers: Pick<PreviewOnboardingAnswers, "company" | "companyLogo" | "handle" | "country" | "heardFrom">) => SaveAnswer
  /** Open the provider's own page and answer when it is connected. */
  onConnect?: (provider: Provider, sharing: string) => SaveAnswer
  onCustomize?: (answers: Pick<PreviewOnboardingAnswers, "use" | "work" | "team">) => SaveAnswer
  onInvite?: (invites: Invite[]) => SaveAnswer
  /** Make the workspace. The drawing fills in while this runs. */
  onSetup?: (answers: PreviewOnboardingAnswers) => SaveAnswer
  onTrial?: () => SaveAnswer
  /** The workspace is ready. Go to the app. */
  onDone?: (answers: PreviewOnboardingAnswers) => void
}

const OTHER = "Other"

const SHARING: Sharing[] = [
  { id: "subjects", title: "Subject, people and time", text: "Your team sees the subject, the people and the time. What you wrote stays private until you choose to share it." },
  { id: "details", title: "People and time", text: "Your team sees the people and the time and nothing more. Subject lines and what you wrote stay private until you share them." },
]

const USES: Use[] = [
  { label: "Sales", work: ["Closing deals", "Finding leads"], lists: ["Leads", "Deals", "Renewals"] },
  { label: "Recruiting", work: ["Hiring people", "Finding candidates"], lists: ["Open roles", "Candidates", "Interviews"] },
  { label: "Marketing", work: ["Planning a launch", "Running events"], lists: ["Campaigns", "Events", "Partners"] },
  { label: "Investing", work: ["Finding deals", "Helping founders"], lists: ["Deal flow", "Portfolio", "Founders"] },
  { label: "Customer support", work: ["New accounts", "Managing accounts"], lists: ["Accounts", "Onboarding", "Requests"] },
  { label: "Human resources", work: ["Growing the team", "Running reviews"], lists: ["Employees", "Reviews", "Time off"] },
  { label: "Fundraising", work: ["Raising a round", "Finding donors"], lists: ["Investors", "Meetings", "Donors"] },
  { label: "Content planning", work: ["Weekly posts", "Working with writers"], lists: ["Ideas", "Drafts", "Writers"] },
  { label: "PR", work: ["Press for a launch", "Meeting reporters"], lists: ["Reporters", "Pitches", "Coverage"] },
]

const WORDS: PreviewWords = {
  sources: ["Email", "Calendar"],
  search: "Search",
  nav: ["Notifications", "Tasks", "Notes"],
  records: ["Records", "People", "Companies"],
  lists: "Lists",
  help: "First steps",
  view: "All companies",
  columns: ["Company", "Website", "Last contact", "Owner"],
}

const COUNTRIES = ["Australia", "Brazil", "Canada", "France", "Germany", "India", "Japan", "Netherlands", "Philippines", "Singapore", "Spain", "United Kingdom", "United States"]

const EMPTY: PreviewOnboardingAnswers = {
  firstName: "",
  lastName: "",
  photo: null,
  updates: false,
  company: "",
  companyLogo: null,
  handle: "",
  country: "",
  heardFrom: "",
  sharing: "",
  connected: null,
  use: "",
  work: "",
  team: "",
  invites: [],
}

/** The steps that count. "sync-check" is a question on top of "sync". */
const COUNTED = ["profile", "workspace", "sync", "customize", "invite"] as const
const ORDER: PreviewOnboardingStep[] = [...COUNTED, "setup", "trial", "done"]
type FormStep = (typeof COUNTED)[number]

const TITLES: Record<FormStep, string> = {
  profile: "Tell us who you are",
  workspace: "Set up your workspace",
  sync: "Connect your email and calendar",
  customize: "Make the workspace yours",
  invite: "Bring your team",
}

type View = { x: number; y: number; zoom: number }

/** Where the drawing sits in its half of the card on each step, and how large. It is 1440 by 900. */
const VIEW: Record<FormStep, View> = {
  profile: { x: 63.5, y: 95.5, zoom: 0.5556 },
  workspace: { x: 121.5, y: 139.5, zoom: 1 },
  sync: { x: -272.5, y: 346, zoom: 0.9 },
  customize: { x: 121.5, y: -112.5, zoom: 1 },
  invite: { x: -958.5, y: 113.5, zoom: 1 },
}

/** The same on a tablet, where it is a strip of 240px over the form. */
const STRIP: Record<FormStep, View> = {
  profile: { x: 48, y: -298, zoom: 0.5556 },
  workspace: { x: 72, y: 56, zoom: 1 },
  sync: { x: -186, y: 220, zoom: 0.7 },
  customize: { x: 82, y: -288, zoom: 1 },
  invite: { x: -866, y: 72, zoom: 1 },
}
const WIDE = "(min-width: 1024px)"

const PICTURE_TYPES = ["image/png", "image/jpeg"]
const PICTURE_MB = 10
/** How many rows for an address, at most. One is added when all are filled. */
const MOST_INVITES = 5
/** How long each part of the workspace takes to fill in at least, in milliseconds. */
const FILL_FOR = 420
const FILLS = 6

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const HANDLE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])$/

const text = "text-[14px] leading-5 font-medium tracking-[-0.0165em]"
const small = "text-[12px] leading-4 font-medium tracking-[-0.012em]"
const primary = cn(text, "h-10 w-full rounded-[10px]! bg-brand text-brand-ink hover:bg-(--press) sm:h-9")
const soft = cn(text, "h-10 rounded-[10px]! border-transparent bg-surface px-[10px] shadow-(--soft) hover:bg-hover has-[>svg:first-child]:ps-[10px] sm:h-9")
const quiet = cn(text, "h-10 rounded-[8px]! px-3 text-ink-2 hover:bg-hover sm:h-8")
const link = "rounded-[3px] underline underline-offset-2 hover:text-ink focus-ring"
const control =
  "w-full rounded-[8px] border border-edge bg-field text-[16px] leading-5 font-medium tracking-[-0.0165em] text-ink outline-none transition-[border-color,box-shadow] duration-[140ms] placeholder:text-ink-3 focus:border-brand focus:outline-hidden focus:shadow-[0_0_0_1px_var(--brand)] aria-invalid:border-danger-ink aria-invalid:focus:shadow-[0_0_0_1px_var(--danger-ink)] sm:text-[14px]"

/** "Acme Labs" to "acme-labs". */
function toHandle(name: string) {
  return name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
}

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

function PreviewOnboardingScreen({
  appName = "Plain",
  logo,
  email = "",
  handlePrefix = "app.plain.dev/",
  countries = COUNTRIES,
  providers = ["google", "microsoft"],
  sharing = SHARING,
  uses = USES,
  roles = ["Member", "Admin"],
  words = WORDS,
  plan = "Team",
  trialDays = 14,
  defaultStep = "profile",
  defaultAnswers,
  onStepChange,
  history = true,
  owner,
  homeHref = "/",
  privacyHref = "/privacy",
  termsHref = "/terms",
  supportHref = "/support",
  signOutHref = "/sign-out",
  className,
  ...actions
}: PreviewOnboardingActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** The address the account was made with. It shows and cannot be changed here. */
  email?: string
  /** Comes before the handle, as the address of the workspace. */
  handlePrefix?: string
  countries?: string[]
  /** Which accounts can be connected, in order. */
  providers?: Provider[]
  /** Who sees what of a connected inbox. The first one starts chosen. */
  sharing?: Sharing[]
  /** What they can use it for. "Other" is added at the end and asks for their team. */
  uses?: Use[]
  /** The first one is chosen for a new row. */
  roles?: string[]
  /** The words the drawing of the app ends on. */
  words?: PreviewWords
  /** The plan the trial is for. */
  plan?: string
  /** Pass 0 to leave the trial out. */
  trialDays?: number
  defaultStep?: PreviewOnboardingStep
  /** Answers you have already, to go on from a later step. */
  defaultAnswers?: Partial<PreviewOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: PreviewOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** Who owns the product, in the line at the bottom. It says `appName` when left out. */
  owner?: string
  homeHref?: string
  privacyHref?: string
  termsHref?: string
  supportHref?: string
  signOutHref?: string
  className?: string
}) {
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const pane = React.useRef<HTMLDivElement>(null)
  const [answers, setAnswers] = React.useState<PreviewOnboardingAnswers>(() => ({ ...EMPTY, sharing: sharing[0]?.id ?? "", ...defaultAnswers }))
  const [rows, setRows] = React.useState<Invite[]>(() => {
    const given = defaultAnswers?.invites ?? []
    return [...given, ...Array.from({ length: Math.max(0, 2 - given.length) }, () => ({ email: "", role: roles[0] ?? "" }))]
  })
  const pictures = { photo: useFileUrl(answers.photo), companyLogo: useFileUrl(answers.companyLogo) }
  const [problems, setProblems] = React.useState<Record<string, string>>({})
  const [pending, setPending] = React.useState(false)
  /* The field with the focus. The drawing lifts out the part it fills. */
  const [at, setAt] = React.useState("")
  /* 1 forwards and -1 backwards. 0 on the first step, which leaves the focus alone. */
  const [way, setWay] = React.useState<-1 | 0 | 1>(0)
  /* Where the drawing was in the window when the last form left, so it can open from there. */
  const [from, setFrom] = React.useState<React.CSSProperties | null>(null)
  /* The last form, on its way out. */
  const [leaving, setLeaving] = React.useState(false)
  const [fill, setFill] = React.useState(defaultStep === "trial" || defaultStep === "done" ? FILLS : 0)
  const [setupProblem, setSetupProblem] = React.useState("")

  const flow = useFlow(defaultStep, onStepChange, { history, about: [JSON.stringify([answers, rows]), answers.photo, answers.companyLogo], name: "preview-onboarding" })
  const { step } = flow
  useFrom(flow, (last) => {
    const place = (one: PreviewOnboardingStep) => ORDER.indexOf(one === "sync-check" ? "sync" : one)
    if (place(step) !== place(last)) setWay(place(step) > place(last) ? 1 : -1)
    setProblems({})
    setAt("")
  })

  const finishing = step === "setup" || step === "trial" || step === "done"
  const formStep: FormStep = finishing ? "invite" : step === "sync-check" ? "sync" : step
  const count = COUNTED.indexOf(formStep) + 1

  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  const visit = useVisit(() => setPending(false), flow.visit)
  useVisit(() => setLeaving(false))

  /* The first thing to fill in takes the focus, or the title where there is a choice to read first. */
  React.useEffect(() => {
    if (!way) return
    root.current?.scrollIntoView({ block: "start" })
    root.current?.querySelector<HTMLElement>("[data-first]:not([inert] *)")?.focus({ preventScroll: true })
  }, [formStep, finishing, way])
  React.useEffect(() => {
    if (step === "trial" || step === "done") root.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true })
  }, [step])

  /** There is no way back to the questions once the workspace is being made. */
  const go = (next: PreviewOnboardingStep) => flow.go(next, next === "setup" || next === "trial" || next === "done" ? "close" : undefined)

  function set(patch: Partial<PreviewOnboardingAnswers>) {
    /* What is on its way to the app stays as it was sent. */
    if (pending) return
    setAnswers((now) => ({ ...now, ...patch }))
    setProblems({})
  }

  /** Shows the problems and puts the focus on the first. "form" is the message over the button. */
  function show(found: Record<string, string>) {
    setProblems(found)
    const first = Object.keys(found)[0]
    root.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    return !first
  }

  /** Runs what the app does with this step and goes on when it worked. */
  async function save(run: () => SaveAnswer, next: () => void, field = "form") {
    if (pending) return
    setProblems({})
    setPending(true)
    const isHere = visit()
    const answer = await attempt(run, "That did not save. Check your connection and try again.")
    if (!isHere()) return
    setPending(false)
    if (answer.ok) next()
    else show({ [field]: answer.message })
  }

  function pick(field: "photo" | "companyLogo", file: File | undefined) {
    if (!file || pending) return
    if (!PICTURE_TYPES.includes(file.type)) return show({ [field]: "Choose a PNG or a JPEG file" })
    if (file.size > PICTURE_MB * 1024 * 1024) return show({ [field]: `That file is larger than ${PICTURE_MB} MB` })
    set({ [field]: file })
  }

  function remove(field: "photo" | "companyLogo") {
    if (pending) return
    set({ [field]: null })
    /* The button that was pressed goes off, so the focus goes back to choosing one. */
    root.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus()
  }

  const invited = rows.map((row) => ({ ...row, email: row.email.trim() })).filter((row) => row.email)
  /* Once they are past the form it is what they sent, which is nobody when they skipped with an address typed. */
  const team = finishing ? answers.invites : invited

  function finish(invites: Invite[]) {
    setAnswers((now) => ({ ...now, invites }))
    const box = pane.current?.getBoundingClientRect()
    /* On a phone the drawing is not shown, so there is nothing to open from. */
    if (box?.width) {
      const width = document.documentElement.clientWidth
      const wide = window.matchMedia(WIDE).matches
      const view = (wide ? VIEW : STRIP).invite
      setFrom({
        "--t": `${box.top}px`,
        "--l": `${box.left}px`,
        "--round": wide ? "0 20px 20px 0" : "20px 20px 0 0",
        "--r": `${width - box.right}px`,
        "--b": `${window.innerHeight - box.bottom}px`,
        "--x": `${box.left + view.x + 1440 - width}px`,
        "--y": `${box.top + view.y}px`,
      } as React.CSSProperties)
    }
    setLeaving(true)
    go("setup")
  }

  /* The work that runs. Coming back to the page waits for it, and does not start another. */
  const making = React.useRef<ReturnType<typeof attempt>>(undefined)
  /* Fills the drawing a part at a time. The last part waits for the app to say it is done. */
  async function setUp() {
    setSetupProblem("")
    const isHere = visit()
    const made = (making.current ??= attempt(() => actions.onSetup?.(answers), "Your workspace could not be made. Your answers are safe."))
    for (let part = 1; part < FILLS; part++) {
      await wait(FILL_FOR)
      if (!isHere()) return
      setFill((now) => Math.max(now, part))
    }
    const answer = await made
    if (!isHere()) return
    if (!answer.ok) {
      making.current = undefined
      return setSetupProblem(answer.message)
    }
    setFill(FILLS)
    await wait(FILL_FOR * 1.5)
    if (isHere()) go(trialDays > 0 ? "trial" : "done")
  }
  function retry() {
    /* The button goes away, so the title takes the focus. */
    root.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true })
    void setUp()
  }
  const startSetup = useLatest(() => void (setupProblem || setUp()))
  React.useEffect(() => {
    if (step === "setup") startSetup()
  }, [step, startSetup])

  /* ---- The parts of a form ---- */

  const problem = (name: string) =>
    problems[name] && (
      <FieldError id={`${id}-${name}-problem`} className="mt-1 text-[12px] leading-4">
        {problems[name]}
      </FieldError>
    )
  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": problems[name] ? true : undefined,
    "aria-describedby": problems[name] ? `${id}-${name}-problem` : undefined,
    onFocus: () => setAt(name),
    onBlur: () => setAt(""),
  })
  const label = (name: string, words: string) => (
    <label htmlFor={`${id}-${name}`} className={cn(small, "mb-1 block text-ink-2")}>
      {words}
    </label>
  )
  const submit = (words: string, className?: string) => (
    <div className={className}>
      <FieldError className="mb-3 text-center">{problems.form}</FieldError>
      <Button type="submit" className={primary} aria-disabled={pending}>
        {pending && <Spinner />}
        {words}
      </Button>
    </div>
  )
  const picture = (name: "photo" | "companyLogo", title: string, letters: string, shape: string) => (
    <div className="mt-8 flex items-center gap-5">
      <Face picture={pictures[name]} letters={letters} className={cn("size-16 text-[22px]", shape)} />
      <div className="min-w-0 flex-1">
        <p id={`${id}-${name}-title`} className="text-[14px] leading-5 font-semibold tracking-[-0.0165em]">
          {title}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-2">
          <input
            {...field(name)}
            type="file"
            accept={PICTURE_TYPES.join()}
            aria-labelledby={`${id}-${name}-title`}
            className="peer sr-only"
            onChange={(event) => {
              pick(name, event.target.files?.[0])
              event.target.value = ""
            }}
          />
          <Button asChild variant="outline" className={cn(soft, "cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus")}>
            <label htmlFor={`${id}-${name}`}>
              <UploadIcon />
              {pictures[name] ? "Replace image" : "Upload image"}
            </label>
          </Button>
          <Button type="button" variant="outline" className={cn(soft, !pictures[name] && "bg-transparent shadow-none max-[360px]:hidden")} disabled={!pictures[name]} onClick={() => remove(name)}>
            Remove
          </Button>
        </div>
        {problem(name) || <p className="mt-3.5 text-[11px] leading-4 font-medium tracking-[-0.014em] text-ink-2">PNG or JPEG files up to {PICTURE_MB} MB</p>}
      </div>
    </div>
  )
  const pills = (name: "use" | "work", title: string, options: string[]) => (
    <fieldset aria-describedby={problems[name] ? `${id}-${name}-problem` : undefined}>
      <legend className={cn(small, "mb-[11px] text-ink-2")}>{title}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              text,
              "relative flex h-9 cursor-pointer items-center rounded-full border border-(--tile) bg-surface px-3 sm:h-[30px] transition-[background-color,border-color,box-shadow] duration-200 hover:bg-hover has-checked:border-brand has-checked:bg-(--tint-2) has-checked:shadow-[0_0_0_1px_var(--brand)] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus"
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={answers[name] === option}
              onChange={() => set(name === "use" ? { use: option, work: "" } : { work: option })}
              className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
            />
            {option}
          </label>
        ))}
      </div>
      {problem(name)}
    </fieldset>
  )

  const use = uses.find((one) => one.label === answers.use)
  const lists = use ? [...(answers.work && answers.work !== OTHER ? [answers.work] : []), ...use.lists] : []

  /* ---- The steps ---- */

  const forms: Record<FormStep, () => React.ReactNode> = {
    profile: () => (
      <Form
        title={TITLES.profile}
        onSubmit={() => {
          const found: Record<string, string> = {}
          if (!answers.firstName.trim()) found.firstName = "Enter your first name"
          if (!answers.lastName.trim()) found.lastName = "Enter your last name"
          if (show(found)) {
            const { firstName, lastName, photo, updates } = answers
            void save(() => actions.onProfile?.({ firstName: firstName.trim(), lastName: lastName.trim(), photo, updates }), () => go("workspace"))
          }
        }}
      >
        {picture("photo", "Profile picture", initials(`${answers.firstName} ${answers.lastName}`), "rounded-full")}
        <div className="mt-[31.5px]">
          {label("firstName", "First name")}
          <input {...field("firstName")} data-first autoComplete="given-name" placeholder="Your first name" className={cn(control, "h-10 sm:h-[34px] px-2.5")} value={answers.firstName} onChange={(event) => set({ firstName: event.target.value })} />
          {problem("firstName")}
        </div>
        <div className="mt-4">
          {label("lastName", "Last name")}
          <input {...field("lastName")} autoComplete="family-name" placeholder="Your last name" className={cn(control, "h-10 sm:h-[34px] px-2.5")} value={answers.lastName} onChange={(event) => set({ lastName: event.target.value })} />
          {problem("lastName")}
        </div>
        <div className="mt-4">
          {label("email", "Email")}
          <input id={`${id}-email`} type="email" disabled value={email} className={cn(control, "h-10 sm:h-[34px] border-line px-2.5 text-ink-3")} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-6 border-t border-line pt-[21px]">
          <div>
            <label htmlFor={`${id}-updates`} className={cn(small, "block")}>
              Email me when something is new
            </label>
            <p id={`${id}-updates-text`} className="mt-1 text-[11px] leading-4 font-medium tracking-[-0.014em] text-ink-2">
              News about features, now and then. Nothing else.
            </p>
          </div>
          <Switch id={`${id}-updates`} aria-describedby={`${id}-updates-text`} size="sm" checked={answers.updates} onCheckedChange={(updates) => set({ updates })} />
        </div>
        {submit("Continue", "mt-7")}
      </Form>
    ),
    workspace: () => (
      <Form
        title={TITLES.workspace}
        onSubmit={() => {
          const { company, companyLogo, handle, country, heardFrom } = answers
          const found: Record<string, string> = {}
          if (!company.trim()) found.company = "Enter the name of your company"
          if (!handle) found.handle = "Enter a handle for your workspace"
          else if (!HANDLE.test(handle)) found.handle = "Use two or more letters, numbers or dashes, and no dash at either end"
          if (!country) found.country = "Choose your country"
          if (show(found)) {
            void save(
              /* Asked once. Their own workspace may have it by now. */
              () => once("handle", handle, () => actions.onCheckHandle?.(handle)),
              () => {
                const details = { company: company.trim(), companyLogo, handle, country, heardFrom: heardFrom.trim() }
                void save(() => once("workspace", [JSON.stringify(details), companyLogo], () => actions.onWorkspace?.(details)), () => go("sync"))
              },
              "handle"
            )
          }
        }}
      >
        {picture("companyLogo", "Company logo", initials(answers.company.trim().slice(0, 1)), "rounded-[20px]")}
        <div className="mt-[31.5px]">
          {label("company", "Company name")}
          <input
            {...field("company")}
            data-first
            autoComplete="organization"
            placeholder="Your company name"
            className={cn(control, "h-10 sm:h-[34px] px-2.5")}
            value={answers.company}
            onChange={(event) => {
              const company = event.target.value
              /* The handle follows the name until somebody writes their own. */
              set({ company, ...(answers.handle === toHandle(answers.company) && { handle: toHandle(company) }) })
            }}
          />
          {problem("company")}
        </div>
        <div className="mt-4">
          {label("handle", "Workspace handle")}
          <div
            dir="ltr"
            className={cn(
              control,
              "flex h-10 items-center ps-[9px] sm:h-[34px] focus-within:border-brand focus-within:outline-hidden focus-within:shadow-[0_0_0_1px_var(--brand)]",
              problems.handle && "border-danger-ink focus-within:border-danger-ink focus-within:shadow-[0_0_0_1px_var(--danger-ink)]"
            )}
          >
            <span aria-hidden className="shrink-0 text-ink-2">
              {handlePrefix}
            </span>
            <input
              {...field("handle")}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="my-workspace"
              className="h-full min-w-0 flex-1 rounded-e-[7px] bg-transparent pe-2.5 tracking-[inherit] outline-none placeholder:text-ink-3"
              value={answers.handle}
              onChange={(event) => set({ handle: event.target.value.toLowerCase().replace(/\s+/g, "-") })}
            />
          </div>
          {problem("handle")}
        </div>
        <div className="mt-4">
          {label("country", "Billing country")}
          <div className="relative">
            <select {...field("country")} autoComplete="country-name" className={cn(control, "h-10 appearance-none sm:h-8 ps-[13px] pe-8", !answers.country && "text-ink-3")} value={answers.country} onChange={(event) => set({ country: event.target.value })}>
              <option value="" disabled>
                Choose a country
              </option>
              {countries.map((country) => (
                <option key={country}>{country}</option>
              ))}
            </select>
            <ChevronDownIcon aria-hidden size={12} className="pointer-events-none absolute inset-y-0 end-2 my-auto text-ink-2" />
          </div>
          {problem("country")}
        </div>
        <div className="mt-4">
          {label("heardFrom", "How did you hear about us? (optional)")}
          <textarea {...field("heardFrom")} rows={2} placeholder="A friend, a search, a talk" className={cn(control, "block h-[52px] resize-none px-[13px] py-1.5")} value={answers.heardFrom} onChange={(event) => set({ heardFrom: event.target.value })} />
        </div>
        {submit("Continue", "mt-7")}
      </Form>
    ),
    sync: () => (
      <Form
        title={TITLES.sync}
        focusTitle
        intro={[`Plain work starts with who you know. Connect once and ${appName} makes a profile for everyone you write to.`]}
        onSubmit={() => go("customize")}
      >
        <ul className="mt-2 text-ink-2">
          {["Emails and meetings are filed for you", "Profiles fill in from public sources", "Records stay up to date by themselves"].map((line) => (
            <li key={line} className={cn(text, "flex h-[22px] items-center gap-[9px]")}>
              <CheckIcon size={14} className="text-ink" />
              {line}
            </li>
          ))}
        </ul>
        <fieldset className="mt-[29.5px]">
          <legend className="sr-only">What your team can see</legend>
          {sharing.map((one, index) => (
            <label
              key={one.id}
              className={cn(
                "relative flex cursor-pointer items-center gap-[13px] border border-(--tile) bg-surface px-[13px] py-3 transition-colors duration-200 first-of-type:rounded-t-[10px] last-of-type:rounded-b-[10px] not-first-of-type:-mt-px hover:bg-hover",
                "has-checked:z-1 has-checked:border-brand has-checked:bg-(--tint) has-checked:shadow-[inset_0_0_0_1px_var(--brand)] has-focus-visible:z-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
              )}
            >
              <input type="radio" name="sharing" value={one.id} checked={answers.sharing === one.id} onChange={() => set({ sharing: one.id })} className="absolute inset-0 cursor-pointer appearance-none outline-none" />
              <Letter locked={index > 0} />
              <span>
                <span className={cn(text, "block")}>{one.title}</span>
                <span className="block text-[12px] leading-4 font-medium tracking-[-0.012em] text-ink-2">{one.text}</span>
              </span>
            </label>
          ))}
        </fieldset>
        {answers.connected ? (
          <>
            <p className={cn(text, "mt-7 flex items-center justify-center gap-2 text-ink-2")}>
              <CircleCheckIcon className="text-brand" />
              Your account is connected
            </p>
            {submit("Continue", "mt-3")}
          </>
        ) : (
          <>
            <ProviderButtons
              className="mt-7 [&>div]:gap-3"
              buttonClassName={cn(primary, "border-transparent shadow-none has-[>svg:first-child]:ps-3 [&>svg[aria-hidden]]:size-4 [&>svg[aria-hidden]]:rounded-[4px] [&>svg[aria-hidden]]:bg-white [&>svg[aria-hidden]]:p-0.5")}
              verb="Connect"
              providers={providers}
              onPendingChange={setPending}
              onProvider={async (provider) => {
                const isHere = visit()
                const answer = await attempt(() => actions.onConnect?.(provider, answers.sharing), "That account did not connect. Try again.")
                if (!answer.ok) return answer.message
                /* It is connected, also for somebody who left the page and came back meanwhile. */
                setAnswers((now) => ({ ...now, connected: provider }))
                if (isHere()) go("customize")
              }}
            />
            <p role="status" className="sr-only">
              {pending && "Connecting your account"}
            </p>
            <Button type="button" variant="ghost" data-without className={cn(quiet, "mx-auto mt-8 flex")} disabled={pending} onClick={() => go("sync-check")}>
              Go on without an account
            </Button>
          </>
        )}
        <p className="mt-auto pt-3 text-center text-[11px] leading-4 font-medium tracking-[-0.014em] text-ink-2">
          We read only what we need to do this. See our{" "}
          <a href={privacyHref} className={link}>
            privacy policy
          </a>
        </p>
      </Form>
    ),
    customize: () => (
      <Form
        title={TITLES.customize}
        focusTitle
        intro={[
          `Every team works in its own way, so ${appName} starts from yours and not from ours.`,
          "Pick what comes closest and we add lists to begin with. You can rename them, change them or start from nothing at any time.",
        ]}
        onSubmit={() => {
          const team = answers.team.trim()
          if (!answers.use) return show({ use: "Choose what you will use it for" })
          if (answers.use === OTHER && !team) return show({ team: "Enter your team" })
          void save(() => actions.onCustomize?.({ use: answers.use, work: answers.work, team: answers.use === OTHER ? team : "" }), () => go("invite"))
        }}
      >
        <div className="mt-[33px] flex flex-1 flex-col lg:-mx-[5px]">
          {pills("use", `What kind of work is ${appName} for?`, [...uses.map((one) => one.label), OTHER])}
          {answers.use && (
            <div key={answers.use} className="preview-word mt-[26px]">
              {answers.use === OTHER ? (
                <>
                  {label("team", "Tell us your team")}
                  <input {...field("team")} placeholder="Engineering" className={cn(control, "h-10 sm:h-[34px] px-2.5")} value={answers.team} onChange={(event) => set({ team: event.target.value })} />
                  {problem("team")}
                </>
              ) : (
                pills("work", "And what comes first? (optional)", [...(use?.work ?? []), OTHER])
              )}
            </div>
          )}
          {submit("Continue", "mt-auto pt-8 lg:pb-[27px] lg:*:data-[slot=button]:h-[33px]")}
        </div>
      </Form>
    ),
    invite: () => (
      <Form
        title={TITLES.invite}
        intro={[
          `${appName} gets better with each person who joins, because everyone sees the same thing.`,
          "Start with the people you work with most. Each of them gets an email with a link and lands in this workspace, with the lists you just chose and everything you add from here on. What each person may see and change is up to you, and you can take someone out in settings.",
        ]}
        onSubmit={() => {
          const found: Record<string, string> = {}
          rows.forEach((row, index) => {
            if (row.email.trim() && !EMAIL.test(row.email.trim())) found[`invite-${index}`] = "That is not a whole email address"
          })
          if (!invited.length) found["invite-0"] = "Enter an email, or skip this for now"
          if (show(found)) void save(() => once("invite", JSON.stringify(invited), () => actions.onInvite?.(invited)), () => finish(invited))
        }}
      >
        <fieldset className="mt-[31.5px]">
          <legend className={cn(small, "mb-[17px] text-ink-2")}>Invite people to your workspace</legend>
          <div className="grid gap-2">
            {rows.map((row, index) => {
              const name = `invite-${index}`
              const change = (patch: Partial<Invite>) => {
                if (pending) return
                const next = rows.map((one, place) => (place === index ? { ...one, ...patch } : one))
                if (next.length < MOST_INVITES && next.every((one) => one.email.trim())) next.push({ email: "", role: roles[0] ?? "" })
                setRows(next)
                setProblems({})
              }
              return (
                <div key={index} className={index > 1 ? "preview-word" : undefined}>
                  <div className="relative">
                    <input
                      {...field(name)}
                      data-first={index ? undefined : true}
                      type="email"
                      inputMode="email"
                      aria-label={`Email of person ${index + 1}`}
                      placeholder="name@company.com"
                      className={cn(control, "h-10 sm:h-[34px] ps-2.5 pe-[104px]")}
                      value={row.email}
                      onChange={(event) => change({ email: event.target.value })}
                    />
                    <div className="absolute inset-y-px end-px flex items-center">
                      <select
                        aria-label={`Role of person ${index + 1}`}
                        className={cn(text, "h-full appearance-none rounded-e-[7px] bg-transparent ps-2 pe-[30px] focus-ring-inset")}
                        value={row.role}
                        onChange={(event) => change({ role: event.target.value })}
                      >
                        {roles.map((role) => (
                          <option key={role}>{role}</option>
                        ))}
                      </select>
                      <ChevronDownIcon aria-hidden size={12} className="pointer-events-none absolute end-3 text-ink-2" />
                    </div>
                  </div>
                  {problem(name)}
                </div>
              )
            })}
          </div>
        </fieldset>
        {submit(invited.length > 1 ? `Send ${invited.length} invites` : "Send invites", "mt-7 lg:*:data-[slot=button]:h-[33px]")}
        <Button type="button" variant="ghost" className={cn(quiet, "mx-auto mt-3 flex")} disabled={pending} onClick={() => finish([])}>
          Skip for now
        </Button>
        <p className="mt-auto pt-8 text-[10px] lg:pb-[3.5px] leading-[14px] font-medium tracking-[-0.014em] text-ink-2">
          By going on you agree to the{" "}
          <a href={termsHref} className={link}>
            terms
          </a>{" "}
          for the company you are setting up. {appName} is made for work and not for use at home. By going on you also say that you work for this company, and that you may accept terms like these in its name. Ask the owner first when you are not sure.
        </p>
      </Form>
    ),
  }

  const name = (
    <a href={homeHref} aria-label={appName} className="flex items-center gap-2 rounded-[4px] text-[24px] leading-none font-semibold tracking-[-0.035em] focus-ring">
      {logo}
      {appName}
    </a>
  )

  const drawing = {
    person: `${answers.firstName} ${answers.lastName}`.trim(),
    photo: pictures.photo,
    company: answers.company.trim(),
    companyLogo: pictures.companyLogo,
    use: answers.use === OTHER ? answers.team.trim() : answers.use,
    lists,
    invites: team,
    words,
  }
  const [view, strip] = [VIEW[formStep], STRIP[formStep]]
  const typing = {
    foot: formStep === "profile" && (at === "firstName" || at === "lastName") && drawing.person !== "",
    head: formStep === "workspace" && ((at === "company" && drawing.company !== "") || at === "companyLogo"),
    lists: formStep === "customize" && lists.length > 0,
    people: formStep === "invite" && at.startsWith("invite") && invited.length > 0,
  }

  return (
    <div ref={root} data-density="comfortable" className={cn(look, "relative min-h-dvh bg-page text-[14px] text-ink", finishing && "h-dvh overflow-hidden", className)}>
      <style href="preview-onboarding" precedence="default">
        {MOTION}
      </style>
      <p role="status" className="sr-only">
        {finishing ? "" : `Step ${count} of ${COUNTED.length}. ${TITLES[formStep]}`}
      </p>

      {/* The last form stays for a moment and fades under the drawing that opens over it. */}
      {(!finishing || leaving) && (
        <div
          inert={finishing}
          className={cn("flex min-h-dvh flex-col", finishing && "preview-leave absolute inset-0")}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setLeaving(false)
          }}
        >
          <header className="flex h-16 shrink-0 items-center justify-center lg:h-[89px]">{name}</header>
          <main className="flex flex-1 items-start justify-center px-5 md:max-lg:pt-4 lg:items-center lg:px-6">
            <div className="flex w-full max-w-[360px] flex-col md:max-lg:max-w-[640px] md:max-lg:rounded-[20px] md:max-lg:border md:max-lg:border-line lg:grid lg:min-h-[692px] lg:max-w-[1130px] lg:grid-cols-2 lg:rounded-[20px] lg:border lg:border-line">
              <div
                key={formStep}
                style={{ "--from": `${way * 14}px` } as React.CSSProperties}
                className={cn("relative flex flex-col pt-6 pb-10 md:max-lg:mx-auto md:max-lg:w-[360px] lg:ms-24 lg:w-[360px] lg:pt-[55px] lg:pb-[28.5px]", way !== 0 && !finishing && "preview-step")}
              >
                {count > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Back"
                    disabled={pending}
                    className="absolute start-[-14px] top-3 size-10 rounded-[8px]! lg:start-[-41px] lg:top-[64px] lg:size-7"
                    onClick={() => go(COUNTED[count - 2])}
                  >
                    <ChevronLeftIcon size={12} strokeWidth={1.4} className="rtl:-scale-x-100" />
                  </Button>
                )}
                <p aria-hidden className={cn(small, "text-ink-2", count > 1 && "ps-6 lg:ps-0")}>
                  {count}/{COUNTED.length}
                </p>
                {forms[formStep]()}
              </div>
              {/* A drawing, with nothing in it to press. It is left to right in every language. */}
              <div ref={pane} aria-hidden dir="ltr" className="relative hidden overflow-hidden select-none md:block md:max-lg:order-first md:max-lg:h-60 md:max-lg:rounded-t-[19px] md:max-lg:border-b md:max-lg:border-line lg:rounded-e-[19px]">
                <Sources on={formStep === "sync"} names={words.sources} />
                <div
                  style={{ "--at": `${view.x}px, ${view.y}px`, "--in": view.zoom, "--at-strip": `${strip.x}px, ${strip.y}px`, "--in-strip": strip.zoom } as React.CSSProperties}
                  className="absolute start-0 top-0 h-[900px] w-[1440px] origin-top-left [transform:translate(var(--at))_scale(var(--zoom))] [--zoom:var(--in)] max-lg:[--at:var(--at-strip)]! max-lg:[--zoom:var(--in-strip)] transition-transform duration-[550ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
                >
                  <App {...drawing} live={formStep === "sync"} />
                  <Pop on={typing.foot} grow={1.9} origin="0 100%" className="bottom-0 start-0 h-[68px] w-[273px]">
                    <Foot {...drawing} fill={0} />
                  </Pop>
                  <Pop on={typing.head} grow={1.2} origin="100% 100%" shift="-3px, -2px" className="start-0 top-0 h-[118px] w-[273px]">
                    <Head {...drawing} fill={0} />
                  </Pop>
                  <Pop on={typing.lists} grow={1.2} origin="100% 100%" shift="-3px, -2px" className="start-0 top-[332px] h-[171px] w-[273px]">
                    <div className="absolute inset-x-0 -top-[330px]">
                      <Lists {...drawing} fill={0} />
                    </div>
                  </Pop>
                  <Pop on={typing.people} grow={1.2} origin="100% 100%" shift="-3px, -2px" className="end-0 top-0 h-[53px] w-[210px]">
                    <People {...drawing} fill={0} />
                  </Pop>
                </div>
                <div className={cn("absolute inset-x-0 bottom-0 h-16 bg-linear-to-b lg:h-[217px] from-transparent to-canvas transition-opacity duration-[550ms] motion-reduce:transition-none", formStep === "profile" && "opacity-0")} />
              </div>
            </div>
          </main>
          <footer className={cn("flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 px-5 py-6 text-ink-2 lg:h-[72px] lg:py-0", small)}>
            <span>© {owner ?? appName}</span>
            <a href={privacyHref} className={link}>
              Privacy policy
            </a>
            <a href={supportHref} className={link}>
              Support
            </a>
            <a href={signOutHref} className={link}>
              Sign out
            </a>
          </footer>
        </div>
      )}

      {finishing && (
        <div style={from ?? undefined} className={cn("absolute inset-0 overflow-hidden", from ? "preview-open" : way !== 0 && "preview-word")}>
          <div aria-hidden dir="ltr" className={cn("absolute inset-0 select-none", from && "preview-zoom")}>
            <App {...drawing} full fill={fill} />
          </div>
          <main className="absolute inset-0 overflow-y-auto">
            {step === "setup" ? (
              <div style={{ animationDelay: "320ms" }} className="preview-word absolute inset-x-0 top-[59.5%] flex -translate-y-1/2 flex-col items-center gap-1.5 px-6 text-center md:ps-[298px]">
                <h1 data-first tabIndex={-1} className={cn(text, "flex items-center gap-2.5 text-ink-2 outline-none")}>
                  {!setupProblem && <Spinner aria-hidden className="size-3.5" />}
                  Setting up {drawing.company || "your workspace"}
                </h1>
                {setupProblem ? (
                  <>
                    <FieldError className="text-[12px]">{setupProblem}</FieldError>
                    <Button type="button" className={cn(primary, "mt-2 w-auto px-4")} onClick={retry}>
                      Try again
                    </Button>
                  </>
                ) : (
                  <p role="status" className={cn(small, "text-ink-2")}>
                    {[
                      "Adding your name and logo",
                      "Setting up your menu",
                      "Adding people and companies",
                      lists.length ? "Making your lists" : "Making room for your lists",
                      team.length ? `Saving a place for ${team.length} ${team.length > 1 ? "people" : "person"}` : "Opening your first page",
                      "Almost there",
                      "Ready",
                    ][fill]}
                  </p>
                )}
              </div>
            ) : (
              <section
                key={step}
                aria-labelledby={`${id}-last`}
                className="preview-sheet mx-auto mt-[88px] flex w-[calc(100%-32px)] max-w-[486px] flex-col items-center rounded-[16px] bg-surface px-6 pt-[58px] pb-[37px] text-center shadow-(--sheet-lift) sm:mt-[134px] sm:px-[52px]"
              >
                <span aria-hidden className="grid size-10 place-items-center rounded-[12px] bg-brand text-brand-ink">
                  {step === "trial" ? <SparklesIcon size={22} variant="solid" /> : <CheckIcon size={22} play="mount" />}
                </span>
                <h1 id={`${id}-last`} tabIndex={-1} className="mt-[18px] text-[24px] leading-8 font-semibold text-balance outline-none">
                  {step === "trial" ? `Try ${appName} ${plan} for ${trialDays} days` : `${drawing.company || "Your workspace"} is ready`}
                </h1>
                {(step === "trial"
                  ? [
                      `Your workspace starts on the ${plan} plan, and it is free for ${trialDays} days. Bring in your team, try all of it on real work and see what you end up using.`,
                      `When the ${trialDays} days are over the choice is yours. Stay on ${plan}, or go on with the free plan and keep your work.`,
                    ]
                  : [
                      `Everything you told us is in place${lists.length ? `, with ${lists.length} lists to start from` : ""}.${team.length ? ` We sent ${team.length} ${team.length > 1 ? "invites" : "invite"}.` : ""}`,
                    ]
                ).map((line) => (
                  <p key={line} className={cn(text, "mt-2.5 text-balance text-ink-2 not-first-of-type:mt-[23px]")}>
                    {line}
                  </p>
                ))}
                <FieldError className="mt-4">{problems.form}</FieldError>
                <Button
                  type="button"
                  className={cn(primary, "mt-[19px] w-auto px-3")}
                  aria-disabled={pending}
                  onClick={() => (step === "trial" ? void save(() => once("trial", true, () => actions.onTrial?.()), () => go("done")) : handOver(() => actions.onDone?.(answers)))}
                >
                  {pending && <Spinner />}
                  {step === "trial" ? "Start trial" : `Open ${drawing.company || appName}`}
                </Button>
              </section>
            )}
          </main>
        </div>
      )}

      <AlertDialog open={step === "sync-check"} onOpenChange={(open) => !open && step === "sync-check" && go("sync")}>
        <AlertDialogContent
          data-density="comfortable"
          onCloseAutoFocus={(event) => {
            /* When it was open from the start there is no button that opened it. */
            const opener = root.current?.querySelector<HTMLElement>("[data-without]")
            if (way || defaultStep !== "sync-check" || !opener) return
            event.preventDefault()
            opener.focus()
          }}
          className={cn(look, "gap-0 rounded-[14px] border-transparent p-4 shadow-(--lift) sm:max-w-[500px]")}
        >
          <AlertDialogHeader className="gap-0">
            <AlertDialogTitle className="text-[18px] leading-6 font-semibold tracking-[-0.017em]">Go on without an account?</AlertDialogTitle>
            <AlertDialogDescription className={cn(text, "mt-1")}>
              Without your email and calendar the workspace starts empty, and you add people by hand. You can connect an account later in settings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-5 items-stretch pt-0 sm:items-center">
            <AlertDialogCancel className={cn(soft, "rounded-[8px]! sm:h-8")}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              className={cn(text, "h-10 rounded-[8px]! px-2.5 sm:h-8")}
              onClick={(event) => {
                /* The step closes it, so it must not close by itself and go back to "sync". */
                event.preventDefault()
                go("customize")
              }}
            >
              Yes, go on
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

/** One step: the title, the text under it and the fields. Enter sends it. */
function Form({ title, intro, focusTitle, onSubmit, children }: { title: string; intro?: string[]; focusTitle?: boolean; onSubmit: () => void; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <form
      noValidate
      aria-labelledby={id}
      className="flex flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <h1 id={id} data-first={focusTitle} tabIndex={-1} className="mt-1 text-[20px] leading-6 font-semibold tracking-[-0.005em] outline-none lg:mt-1">
        {title}
      </h1>
      {intro?.map((line) => (
        <p key={line} className={cn(text, "mt-2 text-ink-2")}>
          {line}
        </p>
      ))}
      {children}
    </form>
  )
}

/* ---- The drawing of the app ---- */

type Drawing = {
  person: string
  photo?: string
  company: string
  companyLogo?: string
  use: string
  lists: string[]
  invites: Invite[]
  words: PreviewWords
  /** How many parts of it have words in place of bars. */
  fill: number
}

/** A picture, or the first letters while there is none. */
function Face({ picture, letters, className }: { picture?: string; letters: string; className?: string }) {
  return (
    <span
      aria-hidden
      style={picture ? { backgroundImage: `url("${picture}")` } : undefined}
      className={cn("grid shrink-0 place-items-center overflow-hidden bg-brand bg-cover bg-center leading-none font-semibold text-brand-ink", className)}
    >
      {!picture && letters}
    </span>
  )
}

/** A grey bar, or the word that takes its place. */
function Bar({ width, word, className }: { width: number; word?: string | false; className?: string }) {
  if (!word) return <span style={{ width }} className={cn("h-2 shrink-0 rounded-full bg-(--bar)", className)} />
  return <span className={cn("preview-word truncate text-[14px] leading-5 font-medium tracking-[-0.0165em]", className)}>{word}</span>
}

/** One line of the menu. `top` is its middle. */
function Line({ top, bottom, inset = 11, children }: { top?: number; bottom?: number; inset?: number; children: React.ReactNode }) {
  return (
    <div style={{ top: top && top - 10, bottom: bottom && bottom - 10, paddingInlineStart: inset }} className="absolute inset-x-0 isolate flex h-5 items-center gap-[5.5px] pe-3 text-(--mark)">
      {children}
    </div>
  )
}

function Head({ company, companyLogo, words, fill }: Drawing) {
  return (
    <div className="absolute inset-x-0 top-0 h-[118px]">
      <div className="flex h-[53px] items-center border-b border-line ps-3 pe-10">
        <Face picture={companyLogo} letters={company.slice(0, 1).toUpperCase()} className="size-6 rounded-[7px] text-[12px]" />
        <span className="ms-3 truncate text-[16px] leading-6 font-semibold tracking-[-0.012em]">{company || "Your workspace"}</span>
        <ChevronDownIcon size={12} strokeWidth={1.4} className="ms-1 shrink-0 text-(--mark)" />
        <ChevronDownIcon size={12} className="absolute end-[17px] text-(--mark)" />
      </div>
      <div className="absolute inset-x-[9px] top-[70px] flex h-8 items-center gap-2.5 rounded-[8px] bg-surface ps-1.5 pe-1.5 shadow-(--soft)">
        <SearchIcon size={14} className="shrink-0 text-(--mark)" />
        <Bar width={43} word={fill > 0 && words.search} className="text-ink-2" />
        <span className="ms-auto h-5 w-[19px] rounded-[5px] bg-(--bar)/45" />
        <span className="-ms-1 h-5 w-[19px] rounded-[5px] bg-(--bar)/45" />
      </div>
    </div>
  )
}

function Lists({ use, lists, words, fill }: Drawing) {
  return (
    <>
      <Line top={341.5}>
        <ChevronDownIcon size={14} />
        <Bar width={44} word={use || (fill > 3 && words.lists)} className="text-ink-2" />
        <PlusIcon size={14} className="ms-auto me-[2px]" />
      </Line>
      {[61, 61, 32.5, 53].map((width, index) => (
        <Line key={index} top={374.5 + index * 36} inset={38}>
          {(lists[index] || fill < 4) && (
            <>
              <Bar key={lists[index]} width={width} word={lists[index]} />
              <ChevronDownIcon size={12} className="ms-1 shrink-0" />
            </>
          )}
        </Line>
      ))}
    </>
  )
}

function Foot({ person, photo, words, fill }: Drawing) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-16">
      <Line bottom={47}>
        <Face picture={photo} letters={initials(person)} className={cn("size-4 rounded-full text-[7px]", !person && !photo && "bg-(--dot)")} />
        <Bar width={110} word={person} />
      </Line>
      <Line bottom={20.5}>
        <ClockIcon size={15} />
        <Bar width={65} word={fill > 1 && words.help} />
        {fill < 2 && <Bar width={41} />}
      </Line>
    </div>
  )
}

/** The top right corner: who is in the workspace. */
function People({ person, photo, invites }: Drawing) {
  return (
    <div className="absolute end-0 top-0 flex h-[53px] items-center pe-[23px]">
      {invites.map((one, index) => (
        <Face key={index} letters={one.email.slice(0, 1).toUpperCase()} className="preview-word -me-1.5 size-6 rounded-full border-2 border-surface bg-ink text-[10px] text-page" />
      ))}
      {(invites.length > 0 || photo) && <Face picture={photo} letters={initials(person)} className="me-2 size-6 rounded-full border-2 border-surface text-[9px]" />}
      <span className="text-[10px] leading-4 font-medium">{person.split(" ")[0]}</span>
      <MoreIcon size={12} className="ms-3 rotate-90 text-(--mark)" />
    </div>
  )
}

/** A column's name with its small round mark. */
function Column({ start, width, word, spark }: { start: number; width: number; word?: string | false; spark?: boolean }) {
  return (
    <div style={{ insetInlineStart: start, width }} className="absolute inset-y-0 flex items-center gap-2.5">
      <span className="grid size-3.5 shrink-0 place-items-center rounded-full bg-(--mark) text-surface">
        <span className="mt-px border-x-[3.5px] border-t-4 border-x-transparent border-t-current" />
      </span>
      <Bar width={86.5} word={word} className="text-ink-2" />
      {spark && <SparklesIcon size={13} variant="solid" className="absolute end-[9px] text-(--spark)" />}
    </div>
  )
}

/** The green mark of a table. */
function Table() {
  return (
    <span className="grid size-[15px] shrink-0 grid-cols-2 place-content-center place-items-center gap-0.5 rounded-[4px] bg-(--sheet) p-[2.5px] *:size-1 *:rounded-[1.5px] *:bg-surface">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

const chip = "absolute top-[17px] flex h-8 items-center gap-2 rounded-[8px] bg-surface text-(--mark) shadow-(--soft)"

/** The whole app, 1440 by 900 beside a form and as large as the window at the end. */
function App({ full = false, live = false, fill = 0, ...props }: Omit<Drawing, "fill"> & { full?: boolean; live?: boolean; fill?: number }) {
  const { words, company, companyLogo } = props
  const drawing = { ...props, fill }
  const table = fill > 4
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-surface", !full && "rounded-[10px] shadow-(--lift)", live && "preview-live")}>
      <div className={cn("absolute inset-y-0 start-0 w-[273px] border-e border-line bg-(--side)", full && "max-md:hidden")}>
        <Head {...drawing} />
        {[
          [BellIcon, 44, fill > 1 && words.nav[0]],
          [CircleCheckIcon, 35, fill > 1 && words.nav[1]],
          [FileIcon, 35, fill > 1 && words.nav[2]],
          [MoreIcon, 30, false],
          [ChevronDownIcon, 44, fill > 2 && words.records[0]],
          [UsersIcon, 67, fill > 2 && words.records[1]],
          [BoxIcon, 67, fill > 2 && words.records[2]],
        ].map(([Mark, width, word], index) => {
          const Drawn = Mark as typeof BellIcon
          return (
            <Line key={index} top={131.5 + index * 30}>
              {index === 6 && table && <span className="preview-word absolute inset-x-2 -inset-y-1 -z-1 rounded-[8px] bg-fill" />}
              <Drawn size={15} className={cn("shrink-0", index === 3 && "rotate-90")} />
              <Bar width={width as number} word={word as string | false} className={index === 4 ? "text-ink-2" : undefined} />
            </Line>
          )
        })}
        <Lists {...drawing} />
        <Foot {...drawing} />
      </div>
      <div className={cn("absolute inset-y-0 end-0 start-[273px]", full && "max-md:start-0")}>
        <div className="absolute inset-x-0 top-0 flex h-[53px] items-center border-b border-line ps-[22px]">
          <Bar width={46} word={table && words.records[2]} className={table ? "text-[16px] font-semibold" : "ms-10"} />
          <People {...drawing} />
        </div>
        <div className="absolute inset-x-0 top-[53px] h-[65px] border-b border-line">
          <div className={cn(chip, "start-[20px] w-[159px] ps-[7px] pe-3")}>
            <Table />
            <Bar width={72} word={table && words.view} />
            <ChevronDownIcon size={12} className="ms-auto shrink-0" />
          </div>
          <div className={cn(chip, "start-[188px] w-[112px] ps-[9px] pe-2", full && "max-lg:hidden")}>
            <Table />
            <Bar width={33.5} />
            <span className="ms-auto flex h-5 items-center gap-1 rounded-[6px] bg-(--tint-2) px-1.5 text-[12px] font-medium text-(--press) dark:text-ink">
              <EyeIcon size={13} />7
            </span>
          </div>
          <div className={cn(chip, "start-[311.5px] w-[70px] ps-2.5", full && "max-lg:hidden")}>
            <ArrowUpDownIcon size={14} />
            <Bar width={28} />
          </div>
          <div className={cn(chip, "end-[186px] w-[129px] ps-2.5", full && "max-lg:hidden")}>
            <SettingsIcon size={15} />
            <Bar width={88} />
          </div>
          <div className={cn(chip, "end-[19px] w-[156px] ps-2.5 pe-2.5", full && "max-sm:hidden")}>
            <PlusIcon size={13} />
            <Bar width={88} />
            <PlusIcon size={13} className="ms-auto" />
          </div>
        </div>
        <div className="absolute inset-x-0 top-[118px] h-[39.5px] border-b border-line">
          <span className="absolute start-[27.5px] top-3 size-[15px] rounded-[4px] border border-(--dot)" />
          {[54, 290.5, 550.5, 810.5, 1070.5].map((start, index) => (
            <Column key={start} start={start} width={index ? 247 : 224} word={fill > 5 && words.columns[index]} spark={index === 2} />
          ))}
        </div>
        {Array.from({ length: 17 }, (_, row) => (
          <div
            key={row}
            style={{ top: 157.5 + row * 36, transitionDelay: `${(16 - row) * 14}ms` }}
            /* Beside a form the table is full of empty rows. At the end only the first one has something to show. */
            className={cn("absolute inset-x-0 flex h-9 items-center border-b border-line ps-[27.5px] transition-opacity duration-300 motion-reduce:transition-none", full && row > 0 && "opacity-0 starting:opacity-100")}
          >
            <span className="size-[15px] shrink-0 rounded-[4px] border border-(--dot)" />
            {row === 0 && fill > 5 && company ? (
              <>
                <Face picture={companyLogo} letters={company.slice(0, 1).toUpperCase()} className="ms-2 size-[18px] rounded-[5px] text-[10px]" />
                <Bar width={0} word={company} className="ms-2" />
              </>
            ) : (
              <>
                <span style={{ animationDelay: `${1500 + row * 110}ms` }} className="preview-row ms-2 size-4 rounded-full bg-(--dot)" />
                {live && <span style={{ animationDelay: `${1500 + row * 110}ms`, width: 64 + ((row * 37) % 60) }} className="preview-grow ms-2.5 h-2 origin-left rounded-full bg-(--bar)" />}
              </>
            )}
          </div>
        ))}
        {[278, 538, 798, 1058].map((start) => (
          <span key={start} style={{ insetInlineStart: start }} className={cn("absolute top-[118px] h-[692px] w-px bg-line transition-[height] duration-500 motion-reduce:transition-none", full && "h-[76px] starting:h-[692px]")} />
        ))}
        {!full && (
          <>
            <div className="absolute inset-x-0 top-[769.5px] flex h-10 items-center gap-2.5 border-b border-line ps-[38px] text-(--mark)">
              <PlusIcon size={12} />
              <Bar width={86} />
            </div>
            <div className="absolute inset-x-0 top-[809.5px] h-[34px] border-b border-line text-(--mark)">
              {[178.5, 438.5, 698.5, 958.5].map((start) => (
                <span key={start} style={{ insetInlineStart: start }} className="absolute inset-y-0 flex items-center gap-2.5">
                  <Bar width={71} />
                  <ChevronDownIcon size={12} />
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/** Lifts a part of the drawing out of it while that part is filled in. */
function Pop({ on, grow, origin, shift = "0px, 0px", className, children }: { on: boolean; grow: number; origin: string; shift?: string; className?: string; children: React.ReactNode }) {
  return (
    <div
      /* The line and the glow keep their width however large the drawing is. */
      style={{ transformOrigin: origin, transform: on ? `translate(${shift}) scale(${grow})` : "translate(0px, 0px) scale(1)", "--px": `calc(1px / (${grow} * var(--zoom)))` } as React.CSSProperties}
      className={cn(
        "absolute overflow-hidden rounded-[12px] bg-(--side) shadow-[0_0_0_calc(1.4*var(--px))_var(--brand),0_0_0_calc(9*var(--px))_var(--halo),0_12px_28px_4px_rgb(24_41_75/0.14)] transition-[transform,opacity] duration-[340ms,200ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none",
        !on && "opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}

/**
 * Over the table on the sync step. The inbox and the calendar run together
 * into one profile, which fills in and then drops into the first row.
 */
function Sources({ on, names }: { on: boolean; names: [string, string] }) {
  const node = "preview-glow absolute flex items-center bg-surface shadow-(--soft)"
  const lines = ["M94 90v16a28 28 0 0 0 28 28h30a28 28 0 0 1 28 28v6", "M266 90v16a28 28 0 0 1-28 28h-30a28 28 0 0 0-28 28v6", "M180 262v84"]
  return (
    <div className={cn("absolute inset-x-0 top-0 h-[346px] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none", on ? "preview-live" : "-translate-y-10 opacity-0")}>
      <div className="absolute inset-x-0 mx-auto h-[346px] w-[360px] max-lg:-top-7 max-lg:origin-top max-lg:scale-72">
        <svg viewBox="0 0 360 346" fill="none" strokeWidth="1.5" className="absolute inset-0 size-full">
          {lines.map((line, index) => (
            <React.Fragment key={line}>
              <path d={line} className="stroke-line" />
              <path d={line} pathLength={100} strokeDasharray="30 200" strokeDashoffset={30} strokeLinecap="butt" style={{ animationDelay: index === 2 ? "1500ms" : `${index * 160}ms` }} className="preview-run stroke-brand" />
            </React.Fragment>
          ))}
        </svg>
        <div className={cn(node, text, "start-[34px] top-[54px] h-9 w-[120px] justify-center gap-2 rounded-full")}>
          <MailIcon size={16} className="text-(--mark)" />
          <span className="truncate">{names[0]}</span>
        </div>
        <div style={{ animationDelay: "160ms" }} className={cn(node, text, "end-[34px] top-[54px] h-9 w-[120px] justify-center gap-2 rounded-full")}>
          <CalendarIcon size={16} className="text-(--mark)" />
          <span className="truncate">{names[1]}</span>
        </div>
        <div style={{ animationDelay: "640ms" }} className={cn(node, "inset-x-0 top-[168px] mx-auto h-[94px] w-[236px] gap-4 rounded-[14px] px-4")}>
          <span style={{ animationDelay: "700ms" }} className="preview-row grid size-12 shrink-0 place-items-center rounded-full bg-(--dot) text-surface">
            <UserIcon size={24} variant="solid" />
          </span>
          <span className="grid flex-1 gap-2.5">
            {[78, 122, 98].map((width, index) => (
              <span key={width} style={{ width, animationDelay: `${820 + index * 140}ms` }} className={cn("preview-grow h-2 origin-left rounded-full", index ? "bg-(--bar)" : "bg-(--mark)")} />
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}

/** A small letter for the two kinds of sharing. */
function Letter({ locked }: { locked: boolean }) {
  return (
    <span aria-hidden className={cn("relative grid h-[34px] w-[54px] shrink-0 content-center gap-1 rounded-[4px] px-2", locked ? "bg-(--dot)" : "bg-surface shadow-(--soft)")}>
      <span className="h-1 rounded-full bg-(--mark)" />
      <span className="flex gap-1">
        <span className="h-1 flex-3 rounded-full bg-(--dot) brightness-85" />
        <span className="h-1 flex-2 rounded-full bg-(--dot) brightness-85" />
      </span>
      <span className="h-1 w-3/5 rounded-full bg-(--dot) brightness-85" />
      {locked && (
        <span className="absolute inset-0 m-auto grid size-[22px] place-items-center rounded-full bg-surface text-ink">
          <LockIcon size={12} />
        </span>
      )}
    </span>
  )
}

export { PreviewOnboardingScreen, type Invite, type PreviewOnboardingAnswers, type PreviewOnboardingStep, type PreviewWords, type Sharing, type Use }
