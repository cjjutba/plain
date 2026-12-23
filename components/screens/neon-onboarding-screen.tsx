"use client"

import * as React from "react"
import "@fontsource-variable/inter-tight"
import "@fontsource-variable/noto-serif-display/wdth.css"

import { attempt, money, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckIcon } from "@/components/icons/check"
import { PauseIcon } from "@/components/icons/pause"
import { PlayIcon } from "@/components/icons/play"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { CopyButton } from "@/components/ui/copy-button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"

/*
 * The first minutes in a music app: a birthday, who they are, a picture with
 * a username, what they listen to, a plan, a link for friends, and the wait
 * while it all gets ready. One narrow column with a large light serif title,
 * between two grainy glows that never quite stand still.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --glow-1 to --glow-4 are the light in the corners: orange, pink, violet and
 * indigo. --aura-1 to --aura-3 are the light behind the plans. --ember,
 * --amber, --rose and --coral fill the main button, and --label is the darker
 * pool under its words, which keeps them readable while the colours move.
 */
const look = [
  "[font-family:'Inter_Tight_Variable','Inter_Tight',system-ui,sans-serif] [--display:'Noto_Serif_Display_Variable','Noto_Serif_Display',Georgia,serif]",
  "[--page:#f7f4ef] [--canvas:#f7f4ef] [--surface:#fffdfa] [--field:#fbf9f6] [--fill:rgb(48_28_16/0.07)] [--hover:rgb(48_28_16/0.12)] [--sheet:rgb(255_253_250/0.62)]",
  "[--ink:#101012] [--ink-2:#47423d] [--ink-3:#6b655f] [--line:rgb(48_28_16/0.16)] [--line-field:#8b847c] [--edge:#77706a] [--dot:#a39c94] [--dot-off:#d9d4cc]",
  "[--brand:#101012] [--brand-ink:#f7f4ef] [--focus:#c2256b] [--pink:#c2256b] [--pink-ink:#ffffff] [--ok:#14783f] [--ok-ink:#14703b] [--danger:#c32906] [--danger-ink:#a32004]",
  "[--glow-1:#ffb482] [--glow-2:#ffa3c4] [--glow-3:#c3a6ff] [--glow-4:#d9ccff] [--aura-1:#ffc3a6] [--aura-2:#ffd98c] [--aura-3:#ffb3cd]",
  "[--ember:#e04b27] [--amber:#e5771c] [--rose:#e6397c] [--coral:#e5474f] [--label:#cf3b14]",
  "dark:[--page:#101012] dark:[--canvas:#101012] dark:[--surface:#1c1c1e] dark:[--field:#101012] dark:[--fill:rgb(255_255_255/0.035)] dark:[--hover:rgb(255_255_255/0.09)] dark:[--sheet:rgb(255_255_255/0.05)]",
  "dark:[--ink:#f7f4ef] dark:[--ink-2:#b7b3ae] dark:[--ink-3:#8f8c89] dark:[--line:rgb(255_255_255/0.1)] dark:[--line-field:#6b6a6e] dark:[--edge:#c6c6c8] dark:[--dot:#545356] dark:[--dot-off:#1f1f21]",
  "dark:[--brand:#f7f4ef] dark:[--brand-ink:#101012] dark:[--focus:#ff5c9d] dark:[--pink:#f0468c] dark:[--pink-ink:#101012] dark:[--ok:#02d95c] dark:[--ok-ink:#02d95c] dark:[--danger:#f8441b] dark:[--danger-ink:#ff8063]",
  "dark:[--glow-1:#662a17] dark:[--glow-2:#4a0f34] dark:[--glow-3:#260436] dark:[--glow-4:#190828] dark:[--aura-1:#80352a] dark:[--aura-2:#7f5c1f] dark:[--aura-3:#6c2338]",
  "[--elev-pop:0_12px_32px_-8px_rgb(48_28_16/0.18)] dark:[--elev-pop:0_12px_32px_-8px_rgb(0_0_0/0.7)] [--elev-card:none]",
]

/* A new step slides in from the side it lies on, and the old one leaves the
   other way. The glows turn, the button drifts, the bars play. */
const MOTION = `
@keyframes neon-in{from{opacity:0;translate:var(--side) 0}}
@keyframes neon-out{to{opacity:0;translate:calc(var(--side)*-0.7) 0}}
@keyframes neon-rise{from{opacity:0;translate:0 12px}}
@keyframes neon-pop{from{opacity:0;scale:.86}}
@keyframes neon-turn{to{rotate:1turn}}
@keyframes neon-drift{from{translate:-6% 4%}to{translate:7% -5%;scale:1.12}}
@keyframes neon-flow{0%{translate:0 0}35%{translate:7% 6%}70%{translate:-8% -5%}100%{translate:3% 8%}}
@keyframes neon-grow{from{width:10px;background-color:var(--dot)}}
@keyframes neon-shrink{from{width:32px;background-color:var(--ink)}}
@keyframes neon-bar{0%,100%{scale:1 .5}25%{scale:1 1}50%{scale:1 .22}75%{scale:1 .82}}
@media (prefers-reduced-motion:reduce){@keyframes neon-in{from{opacity:0}}@keyframes neon-out{to{opacity:0}}@keyframes neon-rise{from{opacity:0}}@keyframes neon-pop{from{opacity:0}}}
`
/** How long the old step takes to leave, in milliseconds. */
const LEAVE = 140

const title =
  "relative -top-1.5 text-center font-[family-name:var(--display)] text-[50px] leading-[52.8px] font-[370] tracking-[-0.022em] max-sm:text-balance text-ink outline-none [font-stretch:62.5%] max-sm:-top-1 max-sm:text-[40px] max-sm:leading-[43px]"
const lead = "mt-[7px] text-center text-[18px] leading-[27px] tracking-[-0.008em] text-ink max-sm:text-[17px] max-sm:leading-[25px]"
const link = "rounded-[3px] underline decoration-1 underline-offset-[0.16em] transition-colors duration-(--motion-fast) hover:text-ink-2 focus-ring"
const quiet = "h-11 rounded-full px-8 text-[17px] font-medium"
const box =
  "h-[52px] rounded-[10px] border border-line-field bg-field px-[19px] text-[17px] text-ink transition-[border-color] duration-(--motion-fast) hover:border-ink-2 md:text-[17px]"
const wrong = "aria-invalid:border-danger aria-invalid:ring-0"

/** The youngest somebody can be. */
const MIN_AGE = 13
const OLDEST = 120
/** The largest photo, in megabytes. */
const MAX_PHOTO = 10
const WRONG = "Something went wrong and nothing was saved. Try again."

type NeonOnboardingStep = "birthday" | "role" | "profile" | "genres" | "plan" | "invite" | "setup" | "ready"

/** Everything they answered. */
type NeonOnboardingAnswers = {
  /** As yyyy-mm-dd. */
  birthday: string
  /** The id of the line they picked. */
  role: string
  username: string
  fullName: string
  /** The picture they chose. Without one, `pattern` is the number NeonPattern draws. */
  photo: File | null
  pattern: number
  /** The names they picked, their own ones too. */
  genres: string[]
  /** The id of the plan. */
  plan: string
  yearly: boolean
}

type NeonRole = { id: string; label: string }

type NeonPlan = {
  id: string
  name: string
  text: string
  /** The price of a month, in the smallest unit of the currency. */
  monthly: number
  /** The price of a month when they pay for a year. */
  yearly: number
  /** What is in it. `no` shows a cross, for what is not. */
  features: { text: string; no?: boolean }[]
  /** Words in a small pill. */
  badge?: string
  /** Draws the line around it and the brighter button. */
  highlight?: boolean
}

type NeonOnboardingActions = {
  /** Save as they go. Called with all the answers so far when a step is done. With a paid plan, open your checkout here. */
  onSave?: (answers: NeonOnboardingAnswers, step: NeonOnboardingStep) => SaveAnswer
  /** Is this username free? Answer `{ error }` when it is not. It runs when they leave the field and before they go on. */
  onCheckUsername?: (username: string) => SaveAnswer
  /** Get everything ready. The waiting page stays until it answers. Leave out to skip that page. */
  onSetup?: (answers: NeonOnboardingAnswers) => SaveAnswer
  /** The button on the last page. Go to the app. */
  onDone?: (answers: NeonOnboardingAnswers) => void
}

const EMPTY: NeonOnboardingAnswers = {
  birthday: "",
  role: "",
  username: "",
  fullName: "",
  photo: null,
  pattern: 3,
  genres: [],
  plan: "",
  yearly: true,
}

const ORDER: NeonOnboardingStep[] = ["birthday", "role", "profile", "genres", "plan", "invite", "setup", "ready"]
/* The steps with a dot. */
const COUNTED = ORDER.slice(0, 6)

type Birth = { month: number | null; day: number | null; year: number | null }

function toBirth(birthday: string): Birth {
  const [year, month, day] = birthday.split("-").map(Number)
  return { month: month || null, day: day || null, year: year || null }
}

function NeonOnboardingScreen({
  appName = "Plain",
  logo = <Mark />,
  roles = ROLES,
  genres = GENRES,
  plans = PLANS,
  currency = "USD",
  minAge = MIN_AGE,
  inviteUrl = (username) => `https://plain.dev/invite/@${username}`,
  waits = WAITS,
  privacyHref = "/privacy",
  homeHref = "/",
  defaultStep = "birthday",
  defaultAnswers,
  onStepChange,
  className,
  ...actions
}: NeonOnboardingActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** The answers to who they are. */
  roles?: NeonRole[]
  genres?: string[]
  /** Leave out a plan step with an empty list. */
  plans?: NeonPlan[]
  currency?: string
  /** The youngest somebody can be, in years. */
  minAge?: number
  /** Makes the link they send to a friend. */
  inviteUrl?: (username: string) => string
  /** The lines that take turns on the waiting page. */
  waits?: string[]
  /** Why you ask for a birthday. */
  privacyHref?: string
  homeHref?: string
  /** Where it starts, for somebody who comes back. Pass their answers too. */
  defaultStep?: NeonOnboardingStep
  defaultAnswers?: Partial<Omit<NeonOnboardingAnswers, "photo">>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: NeonOnboardingStep) => void
  className?: string
}) {
  const [answers, setAnswers] = React.useState<NeonOnboardingAnswers>({ ...EMPTY, ...defaultAnswers })
  const [birth, setBirth] = React.useState(() => toBirth(answers.birthday))
  /* Genres they added themselves stay in the list when they come back to it. */
  const [added, setAdded] = React.useState(() => answers.genres.filter((g) => !genres.includes(g)))
  const [photoUrl, setPhotoUrl] = React.useState("")
  const [at, setAt] = React.useState<{ step: NeonOnboardingStep; from: NeonOnboardingStep | null; next: NeonOnboardingStep | null }>({
    step: defaultStep,
    from: null,
    next: null,
  })
  const [paused, setPaused] = React.useState(false)
  const [away, setAway] = React.useState(false)
  /* Goes up with each change of step, so a save or a check that ends after they went back is dropped. */
  const visit = React.useRef(0)
  const root = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  React.useEffect(() => () => URL.revokeObjectURL(photoUrl), [photoUrl])
  /* Out of view, as in a page with this screen in it, everything rests. */
  React.useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting))
    seen.observe(root.current!)
    return () => seen.disconnect()
  }, [])

  const { step, from, next } = at
  const shown = COUNTED.filter((s) => s !== "plan" || plans.length > 0)
  const change = (patch: Partial<NeonOnboardingAnswers>) => setAnswers((all) => ({ ...all, ...patch }))

  function go(to: NeonOnboardingStep) {
    clearTimeout(timer.current)
    visit.current += 1
    setAt((now) => ({ ...now, next: to }))
    timer.current = setTimeout(() => {
      setAt({ step: to, from: step, next: null })
      root.current?.scrollIntoView({ block: "start" })
      onStepChange?.(to)
    }, LEAVE)
  }

  /** Keeps the answers, saves them, and goes on when that worked. Answers what went wrong. */
  async function save(patch: Partial<NeonOnboardingAnswers>, to: NeonOnboardingStep) {
    const mine = visit.current
    const all = { ...answers, ...patch }
    change(patch)
    if (actions.onSave) {
      const saved = await attempt(() => actions.onSave?.(all, step), WRONG)
      if (mine !== visit.current) return
      if (!saved.ok) return saved.message
    }
    go(to)
  }

  const place = shown.indexOf(step)
  const previous = step === "ready" || step === "setup" ? null : shown[place - 1]
  const heading = { focus: from !== null, progress: place < 0 ? "" : `Step ${place + 1} of ${shown.length}` }
  const dots = <Dots count={shown.length} at={place} from={from ? shown.indexOf(from) : -1} />
  const forwards = (a: NeonOnboardingStep, b: NeonOnboardingStep) => ORDER.indexOf(b) > ORDER.indexOf(a)

  const steps: Record<NeonOnboardingStep, () => React.ReactNode> = {
    birthday: () => (
      <BirthdayStep {...heading} dots={dots} birth={birth} onBirth={setBirth} minAge={minAge} privacyHref={privacyHref} container={root} onNext={(birthday) => save({ birthday }, "role")} />
    ),
    role: () => <RoleStep {...heading} dots={dots} roles={roles} value={answers.role} onValue={(role) => change({ role })} onNext={() => save({}, "profile")} />,
    profile: () => (
      <ProfileStep
        {...heading}
        dots={dots}
        answers={answers}
        photoUrl={photoUrl}
        onChange={change}
        onPhoto={(photo, url) => {
          setPhotoUrl(url)
          change({ photo })
        }}
        onCheck={actions.onCheckUsername}
        onNext={(patch) => save(patch, "genres")}
      />
    ),
    genres: () => (
      <GenresStep
        {...heading}
        dots={dots}
        genres={[...genres, ...added]}
        value={answers.genres}
        onValue={(picked) => change({ genres: picked })}
        onAdd={(name) => setAdded((all) => [...all, name])}
        onNext={() => save({}, plans.length > 0 ? "plan" : "invite")}
      />
    ),
    plan: () => (
      <PlanStep {...heading} dots={dots} plans={plans} currency={currency} yearly={answers.yearly} onYearly={(yearly) => change({ yearly })} onPlan={(plan) => save({ plan }, "invite")} />
    ),
    invite: () => <InviteStep {...heading} dots={dots} url={inviteUrl(answers.username)} onNext={() => save({}, actions.onSetup ? "setup" : "ready")} />,
    setup: () => (
      <SetupStep
        focus={heading.focus}
        waits={waits}
        onSetup={() => attempt(() => actions.onSetup?.(answers), "We could not get everything ready. Your answers are kept.")}
        onReady={() => go("ready")}
        onBack={() => go("invite")}
      />
    ),
    ready: () => <ReadyStep focus={heading.focus} appName={appName} answers={answers} photoUrl={photoUrl} onDone={() => actions.onDone?.(answers)} />,
  }

  return (
    <div
      ref={root}
      data-density="comfortable"
      style={{ "--play": paused || away ? "paused" : "running" } as React.CSSProperties}
      className={cn(look, "relative isolate min-h-dvh bg-page text-[17px] text-ink antialiased", className)}
    >
      <style href="neon-onboarding" precedence="default">
        {MOTION}
      </style>
      <Light step={next ?? step} />

      <header className="absolute inset-x-0 top-0 z-10 mx-auto flex h-[72px] w-full max-w-[1012px] items-center gap-2 px-7 max-sm:h-16 max-sm:px-5">
        <a href={homeHref} className="me-auto flex items-center gap-2.5 rounded-[6px] text-[21px] leading-6 font-semibold tracking-[-0.02em] focus-ring [&_svg]:size-6">
          {logo}
          {appName}
        </a>
        {previous && (
          <Button type="button" variant="ghost" className="h-9 px-3.5 text-[15px] text-ink" onClick={() => !next && go(previous)}>
            <ArrowLeftIcon />
            Back
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          aria-label={paused ? "Play the background" : "Pause the background"}
          className="size-9 px-0 text-ink motion-reduce:hidden"
          onClick={() => setPaused(!paused)}
        >
          {paused ? <PlayIcon variant="solid" /> : <PauseIcon variant="solid" />}
        </Button>
      </header>

      {/* Keyed by the step, so each one starts clean and comes in from its own side. */}
      <main
        key={step}
        inert={next !== null}
        className={cn(
          "relative flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-[83px] pb-[72px]",
          forwards(next ? step : (from ?? step), next ?? step) ? "[--side:24px] rtl:[--side:-24px]" : "[--side:-24px] rtl:[--side:24px]",
          next ? "animate-[neon-out_140ms_ease-in_both]" : from && "animate-[neon-in_420ms_var(--motion-out)_backwards]"
        )}
      >
        {steps[step]()}
      </main>
    </div>
  )
}

type Heading = { focus: boolean; progress: string; dots: React.ReactNode }

/** The large title. It takes the focus when a step comes in, so a screen reader starts there. */
function Title({ focus, progress, className, children }: { focus: boolean; progress?: string; className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    if (focus) ref.current?.focus({ preventScroll: true })
  }, [focus])

  return (
    <>
      <h1 ref={ref} tabIndex={-1} aria-describedby={progress ? id : undefined} className={cn(title, className)}>
        {children}
      </h1>
      {progress && (
        <p id={id} className="sr-only">
          {progress}
        </p>
      )}
    </>
  )
}

/* The long dot is where they are. It grows out of a short one, and the one they left shrinks back. */
function Dots({ count, at, from }: { count: number; at: number; from: number }) {
  return (
    <div aria-hidden className="mx-auto mt-8 flex justify-center gap-2">
      {Array.from({ length: count }, (_, n) => (
        <span
          key={n}
          className={cn(
            "h-2.5 rounded-full",
            n === at ? "w-8 bg-ink" : n < at ? "w-2.5 bg-(--dot)" : "w-2.5 bg-(--dot-off)",
            from >= 0 && n === at && "animate-[neon-grow_420ms_var(--motion-out)_60ms_backwards] motion-reduce:animate-none",
            from >= 0 && n === from && n !== at && "animate-[neon-shrink_420ms_var(--motion-out)_60ms_backwards] motion-reduce:animate-none"
          )}
        />
      ))}
    </div>
  )
}

function Problem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p role="alert" className={cn("animate-[neon-rise_180ms_var(--motion-out)] text-center text-[15px] leading-[21px] text-pretty text-danger-ink", className)}>
      {children}
    </p>
  )
}

/** Runs one save at a time and keeps what went wrong. */
function useSaving() {
  const [saving, setSaving] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const busy = React.useRef(false)

  async function run(job: () => Promise<string | undefined | void>) {
    if (busy.current) return
    busy.current = true
    setSaving(true)
    setProblem("")
    const message = await job()
    busy.current = false
    setSaving(false)
    if (message) setProblem(message)
  }
  return { saving, problem, run }
}

/* ---------- the light ---------- */

/* Grain, as a tile the browser draws once. It is a mask, so the same tile
   works in light and dark. `gain` and `cut` say how much of it is left. */
const grain = (frequency: number, gain: number, cut: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="3" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${gain} 0 0 0 ${-cut}"/></filter><rect width="256" height="256" filter="url(#n)"/></svg>`
  )}")`
const GRAIN: React.CSSProperties = { maskImage: grain(0.7, 1.5, 0.6), maskSize: "256px" }
const SPECKS: React.CSSProperties = { maskImage: grain(0.66, 12, 8), maskSize: "200px" }

/* A blob that fades out the way a blur does, painted as a gradient. Nothing
   here is blurred while it moves, so a frame only costs the browser a transform. */
const FADE = [1, 0.95, 0.83, 0.66, 0.47, 0.3, 0.16, 0.06, 0]
const blob = (color: string, x: string, y: string, radius: number, strength = 1, squash = 1) =>
  `radial-gradient(ellipse ${radius}px ${radius * squash}px at ${x} ${y}, ${FADE.map(
    (alpha, n) => `color-mix(in srgb, var(${color}) ${Math.round(alpha * strength * 100)}%, transparent) ${(n / (FADE.length - 1)) * 100}%`
  ).join(", ")})`

const WARM: React.CSSProperties = {
  background: [blob("--glow-1", "33%", "38%", 270), blob("--glow-2", "66%", "58%", 290), blob("--glow-4", "46%", "74%", 230, 0.8)].join(", "),
}
const COOL: React.CSSProperties = { background: [blob("--glow-3", "52%", "47%", 175), blob("--glow-3", "50%", "50%", 330, 0.42)].join(", ") }
const AURA: React.CSSProperties = {
  background: [
    blob("--aura-2", "88%", "18%", 560),
    blob("--aura-2", "36%", "44%", 340, 0.45),
    blob("--aura-3", "62%", "30%", 420, 0.5),
    blob("--aura-1", "14%", "10%", 760),
    blob("--aura-1", "58%", "0%", 820),
  ].join(", "),
}

/* Where the two glows stand on each step. They turn a little with every step,
   come to the middle while things get ready, and go back half way at the end. */
const STAND: Record<NeonOnboardingStep, [string, string, number]> = {
  birthday: ["0 0", "0 0", 0],
  role: ["-2vw 1vh", "-1vw -5vh", 70],
  profile: ["-1vw 3vh", "1vw 2vh", 150],
  genres: ["1vw 1vh", "3vw -1vh", 215],
  plan: ["6vw -6vh", "-2vw 5vh", 260],
  invite: ["-2vw 2vh", "2vw -3vh", 320],
  setup: ["-31vw 27vh", "31vw -27vh", 470],
  ready: ["-14vw 5vh", "14vw -8vh", 560],
}

function Light({ step }: { step: NeonOnboardingStep }) {
  const [first, second, turn] = STAND[step]
  const slow = "transition-[translate,rotate,scale,opacity] duration-[1600ms] ease-plain motion-reduce:transition-none"

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* As tall as the window and stuck to it, so a long page keeps its light. */}
      <div className="sticky top-0 h-dvh max-h-full overflow-hidden">
        <div className={cn("absolute inset-x-0 top-0 h-[58%] [mask-image:linear-gradient(#000,transparent)]", slow, step !== "plan" && "opacity-0")}>
          <div style={AURA} className="absolute -inset-x-[10%] -top-[10%] h-[120%] animate-[neon-drift_26s_ease-in-out_infinite_alternate] will-change-transform [animation-play-state:var(--play)] motion-reduce:animate-none" />
        </div>
        <Glow className={cn("-end-[250px] -top-[290px] max-sm:-end-[330px] max-sm:-top-[330px]", slow, step === "plan" && "opacity-0")} translate={first} turn={turn} />
        <Glow className={cn("-start-[285px] -bottom-[225px] max-sm:-start-[330px] max-sm:-bottom-[330px]", slow, step === "plan" && "opacity-60")} translate={second} turn={turn * -0.8 + 165} reverse />
        <div style={GRAIN} className="absolute inset-0 bg-page will-change-transform" />
      </div>
    </div>
  )
}

function Glow({ translate, turn, reverse, className }: { translate: string; turn: number; reverse?: boolean; className?: string }) {
  const play = "absolute inset-0 will-change-transform [animation-play-state:var(--play)] motion-reduce:animate-none"
  return (
    <div style={{ translate, rotate: `${turn}deg` }} className={cn("absolute size-[760px] max-sm:scale-[0.62]", className)}>
      <div className={cn(play, reverse ? "animate-[neon-drift_23s_ease-in-out_infinite_alternate-reverse]" : "animate-[neon-drift_19s_ease-in-out_infinite_alternate]")}>
        <div style={WARM} className={cn(play, reverse ? "animate-[neon-turn_74s_linear_infinite_reverse]" : "animate-[neon-turn_62s_linear_infinite]")} />
        <div style={COOL} className={cn(play, "animate-[neon-drift_13s_ease-in-out_infinite_alternate]")} />
      </div>
    </div>
  )
}

/* The paint of the button is wider and taller than the button, and slides
   under it: warm at the start, pink at the end, with a wave of coral between.
   The words stand on a still, darker pool. */
const PAINT: React.CSSProperties = {
  backgroundColor: "var(--ember)",
  backgroundImage: [
    blob("--rose", "88%", "60%", 210, 1, 0.55),
    blob("--rose", "70%", "34%", 120, 0.75, 0.6),
    blob("--amber", "14%", "38%", 190, 1, 0.55),
    blob("--amber", "33%", "66%", 110, 0.7, 0.6),
    blob("--coral", "52%", "26%", 130, 0.9, 0.5),
  ].join(", "),
}

const POOL: React.CSSProperties = {
  backgroundImage: "radial-gradient(ellipse 190px 74px at 50% 50%, color-mix(in srgb, var(--label) 86%, transparent) 32%, color-mix(in srgb, var(--label) 56%, transparent) 55%, color-mix(in srgb, var(--label) 20%, transparent) 78%, transparent)",
}

/** The main button. While it works it keeps the focus and turns a ring. */
function Aura({ busy, busyLabel = "Saving", className, children, ...props }: React.ComponentProps<"button"> & { busy?: boolean; busyLabel?: string }) {
  return (
    <Button
      type="submit"
      aria-disabled={busy || undefined}
      className={cn(
        "group/aura relative isolate h-14 w-full overflow-hidden rounded-full bg-(--ember) px-6 text-[17px] font-medium text-white hover:bg-(--ember) disabled:opacity-50 aria-disabled:opacity-100 forced-colors:border-[ButtonText]",
        className
      )}
      {...props}
    >
      <span aria-hidden className="absolute -inset-x-[20%] -inset-y-full -z-10 transition-[translate] duration-[900ms] ease-plain group-hover/aura:translate-x-[3%] group-active/aura:translate-x-[5%] motion-reduce:transition-none">
        <span style={PAINT} className="absolute inset-0 animate-[neon-flow_28s_ease-in-out_infinite_alternate] will-change-transform [animation-play-state:var(--play)] motion-reduce:animate-none">
          <span style={SPECKS} className="absolute inset-0 bg-white/50" />
        </span>
      </span>
      <span aria-hidden style={POOL} className="absolute inset-0 -z-10" />
      {busy ? (
        <>
          <Spinner className="size-5" label="" />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </Button>
  )
}

/* ---------- the steps ---------- */

const form = "flex w-full max-w-[500px] flex-col"

const MONTHS = Array.from({ length: 12 }, (_, n) => ({
  value: n + 1,
  label: new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2000, n, 1))),
}))
const numbers = (from: number, count: number, by = 1) => Array.from({ length: count }, (_, n) => ({ value: from + n * by, label: String(from + n * by) }))
const still = () => () => {}

function BirthdayStep({
  focus,
  progress,
  dots,
  birth,
  onBirth,
  minAge,
  privacyHref,
  container,
  onNext,
}: Heading & {
  birth: Birth
  onBirth: (birth: Birth) => void
  minAge: number
  privacyHref: string
  container: React.RefObject<HTMLDivElement | null>
  onNext: (birthday: string) => Promise<string | undefined>
}) {
  const { saving, problem, run } = useSaving()
  const [invalid, setInvalid] = React.useState("")
  const month = React.useRef<HTMLInputElement>(null)
  const day = React.useRef<HTMLInputElement>(null)
  const year = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  /* The server does not know the reader's year, so the list of years fills in the browser. */
  const thisYear = React.useSyncExternalStore(still, () => new Date().getFullYear(), () => 0)
  const days = new Date(Date.UTC(birth.year ?? 2000, birth.month ?? 1, 0)).getUTCDate()
  const isFull = birth.month !== null && birth.day !== null && birth.year !== null

  function set(patch: Partial<Birth>) {
    const all = { ...birth, ...patch }
    /* 31 is no day in April, so it empties when the month changes under it. */
    const isGone = all.day && all.day > new Date(Date.UTC(all.year ?? 2000, all.month ?? 1, 0)).getUTCDate()
    setInvalid(isGone ? `That month has no day ${all.day}. Pick the day again.` : "")
    if (isGone) all.day = null
    onBirth(all)
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!isFull) {
      const empty = (["month", "day", "year"] as const).filter((name) => birth[name] === null)
      setInvalid(`Pick the ${new Intl.ListFormat("en-US").format(empty)}.`)
      ;(birth.month === null ? month : birth.day === null ? day : year).current?.focus()
      return
    }
    const now = new Date()
    const born = [birth.year!, birth.month!, birth.day!]
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    const isBefore = (a: number[], b: number[]) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]
    const why =
      isBefore(born, today) > 0
        ? "That day is still to come. Check the year."
        : isBefore([born[0] + minAge, born[1], born[2]], today) > 0
          ? `You have to be ${minAge} or older to go on.`
          : ""
    if (why) {
      setInvalid(why)
      year.current?.focus()
      return
    }
    run(() => onNext(born.map((n) => String(n).padStart(2, "0")).join("-")))
  }

  /* With a part still empty only that one is wrong. */
  const part = (value: number | null) => ({ container, value, invalid: !!invalid && (isFull || value === null), describedBy: invalid ? `${id}-why` : undefined })

  return (
    <form noValidate className={form} onSubmit={submit}>
      <Title focus={focus} progress={progress}>
        When were you born?
      </Title>
      <p className={cn(lead, "text-balance")}>
        Your birthday stays private.{" "}
        <a href={privacyHref} className={link}>
          Read why
        </a>{" "}
        we ask for it and what we use it for
      </p>
      <fieldset className="mt-12 grid min-w-0 grid-cols-[196fr_140fr_140fr] gap-3 max-sm:mt-9 max-sm:grid-cols-2 max-sm:gap-y-5">
        <legend className="sr-only">Your birthday</legend>
        <Pick {...part(birth.month)} ref={month} className="max-sm:col-span-2" label="Month" items={MONTHS} onValue={(month) => set({ month })} />
        <Pick {...part(birth.day)} ref={day} label="Day" items={numbers(1, days)} onValue={(day) => set({ day })} numeric />
        <Pick {...part(birth.year)} ref={year} label="Year" items={numbers(thisYear, thisYear ? OLDEST : 0, -1)} onValue={(value) => set({ year: value })} numeric />
      </fieldset>
      {invalid && (
        <Problem className="mt-4 -mb-5">
          <span id={`${id}-why`}>{invalid}</span>
        </Problem>
      )}
      {problem && <Problem className="mt-4 -mb-5">{problem}</Problem>}
      <Aura className="mt-12" aria-disabled={!isFull || saving || undefined} busy={saving} style={{ opacity: isFull ? undefined : 0.5 }}>
        Continue
      </Aura>
      {dots}
    </form>
  )
}

/** One part of the date: a list you can also type into. */
function Pick({
  ref,
  label,
  items,
  value,
  onValue,
  numeric,
  container,
  invalid,
  describedBy,
  className,
}: {
  ref?: React.Ref<HTMLInputElement>
  label: string
  items: { value: number; label: string }[]
  value: number | null
  onValue: (value: number | null) => void
  numeric?: boolean
  container: React.RefObject<HTMLDivElement | null>
  invalid: boolean
  describedBy?: string
  className?: string
}) {
  const id = React.useId()
  const picked = value === null ? null : (items.find((item) => item.value === value) ?? { value, label: String(value) })

  /* Somebody who types 29 and presses Tab means 29, without Enter in between. */
  function take(typed: string) {
    const text = typed.trim().toLowerCase()
    if (!text) return
    const starts = items.filter((item) => item.label.toLowerCase().startsWith(text))
    const meant = starts.find((item) => item.label.toLowerCase() === text) ?? (starts.length === 1 ? starts[0] : undefined)
    if (meant && meant.value !== value) onValue(meant.value)
  }

  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-2 block text-[13px] leading-5 font-medium">
        {label}
      </label>
      <Combobox items={items} value={picked} onValueChange={(item) => onValue(item?.value ?? null)} isItemEqualToValue={(a, b) => a.value === b.value} autoHighlight>
        <ComboboxInput
          ref={ref}
          id={id}
          placeholder={label}
          showClear={false}
          openLabel={`Open the list for ${label.toLowerCase()}`}
          inputMode={numeric ? "numeric" : undefined}
          autoComplete="off"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onBlur={(event) => take(event.currentTarget.value)}
          className="h-[54px] rounded-[8px] border-line-field pe-3 hover:border-ink-2 has-[input:focus-visible]:border-focus has-[input[aria-invalid=true]]:ring-0 [&_button]:text-ink [&_input]:ps-[17px] [&_input]:text-[16px]"
        />
        <ComboboxContent container={container} sideOffset={5} className="max-h-[min(202px,var(--available-height))] rounded-[8px] bg-page">
          <ComboboxEmpty className="py-3 text-[15px]">Not in the list</ComboboxEmpty>
          <ComboboxList>
            {(item: { value: number; label: string }) => (
              <ComboboxItem key={item.value} value={item} className="h-10 rounded-[5px] ps-[13px] text-[16px]">
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

/** Radios swallow Enter. In a form with one question it should go on. */
function enterGoesOn(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key === "Enter" && event.target instanceof HTMLElement && event.target.role === "radio") event.currentTarget.closest("form")?.requestSubmit()
}

function RoleStep({
  focus,
  progress,
  dots,
  roles,
  value,
  onValue,
  onNext,
}: Heading & { roles: NeonRole[]; value: string; onValue: (role: string) => void; onNext: () => Promise<string | undefined> }) {
  const { saving, problem, run } = useSaving()
  const [missing, setMissing] = React.useState(false)
  const group = React.useRef<HTMLDivElement>(null)
  const id = React.useId()

  return (
    <form
      noValidate
      className={form}
      onSubmit={(event) => {
        event.preventDefault()
        if (value) return run(onNext)
        setMissing(true)
        group.current?.querySelector<HTMLElement>("[role=radio]")?.focus()
      }}
    >
      <Title focus={focus} progress={progress}>
        <span id={`${id}-title`}>Which of these sounds most like you?</span>
      </Title>
      <p className={lead}>It helps us set things up the right way</p>
      <RadioGroup
        ref={group}
        value={value}
        onValueChange={(role) => {
          setMissing(false)
          onValue(role)
        }}
        onKeyDown={enterGoesOn}
        aria-labelledby={`${id}-title`}
        aria-describedby={missing ? `${id}-why` : undefined}
        aria-invalid={missing || undefined}
        className="mt-[47px] gap-4 max-sm:mt-9"
      >
        {roles.map((role) => (
          <div key={role.id} className="group/row flex items-start gap-2">
            <RadioGroupItem
              value={role.id}
              id={`${id}-${role.id}`}
              aria-invalid={missing || undefined}
              className="size-6 border-2 bg-transparent after:-inset-x-2 after:-inset-y-2 group-hover/row:border-ink aria-checked:border-ink aria-checked:bg-ink aria-invalid:ring-0 [&>span]:size-2.5"
            />
            <label htmlFor={`${id}-${role.id}`} className="flex-1 cursor-pointer text-[18px] leading-6 tracking-[0.013em]">
              {role.label}
            </label>
          </div>
        ))}
      </RadioGroup>
      {missing && (
        <Problem className="mt-4 -mb-5">
          <span id={`${id}-why`}>Pick the one that comes closest.</span>
        </Problem>
      )}
      {problem && <Problem className="mt-4 -mb-5">{problem}</Problem>}
      <Aura className="mt-12" busy={saving}>
        Continue
      </Aura>
      {dots}
    </form>
  )
}

const HANDLE = /^[a-z0-9_]{3,24}$/i

function ProfileStep({
  focus,
  progress,
  dots,
  answers,
  photoUrl,
  onChange,
  onPhoto,
  onCheck,
  onNext,
}: Heading & {
  answers: NeonOnboardingAnswers
  photoUrl: string
  onChange: (patch: Partial<NeonOnboardingAnswers>) => void
  onPhoto: (photo: File | null, url: string) => void
  onCheck?: (username: string) => SaveAnswer
  onNext: (patch: Partial<NeonOnboardingAnswers>) => Promise<string | undefined>
}) {
  const { saving, problem, run } = useSaving()
  const [errors, setErrors] = React.useState<{ photo?: string; username?: string; fullName?: string }>({})
  /* The last username that was asked about, and what the answer was. */
  const [checked, setChecked] = React.useState<{ username: string; isFree: boolean } | null>(null)
  const handle = React.useRef<HTMLInputElement>(null)
  const name = React.useRef<HTMLInputElement>(null)
  const file = React.useRef<HTMLInputElement>(null)
  const latest = React.useRef("")
  const isHere = React.useRef(true)
  React.useEffect(() => {
    isHere.current = true
    return () => {
      isHere.current = false
    }
  }, [])
  const id = React.useId()

  /** Answers true when the username can be used. */
  async function check(username: string) {
    const why = !username ? "Pick a username." : HANDLE.test(username) ? "" : "Use 3 to 24 letters, numbers or _"
    if (why) {
      setErrors((all) => ({ ...all, username: why }))
      return false
    }
    if (!onCheck || (checked?.username === username && checked.isFree)) return true
    latest.current = username
    const answer = await attempt(() => onCheck(username), "We could not check this. Try again.")
    /* They typed on while it was being checked, so this answer is about an old name. */
    if (latest.current !== username) return false
    setChecked({ username, isFree: answer.ok })
    setErrors((all) => ({ ...all, username: answer.ok ? undefined : answer.message }))
    return answer.ok
  }

  async function submit() {
    const username = answers.username.trim()
    const fullName = answers.fullName.trim()
    const noName = fullName ? undefined : "Tell us your name."
    setErrors((all) => ({ ...all, fullName: noName }))
    const isFree = await check(username)
    /* They went back while it was being checked. */
    if (!isHere.current) return
    if (!isFree || noName) {
      ;(isFree ? name : handle).current?.focus()
      return
    }
    return onNext({ username, fullName })
  }

  function choose(photo: File | undefined) {
    if (!photo) return
    const why = !photo.type.startsWith("image/") ? "That file is not a picture." : photo.size > MAX_PHOTO * 1024 * 1024 ? `Pick a picture under ${MAX_PHOTO} MB.` : ""
    setErrors((all) => ({ ...all, photo: why }))
    if (why) return
    onPhoto(photo, URL.createObjectURL(photo))
  }

  return (
    <form
      noValidate
      className={form}
      onSubmit={(event) => {
        event.preventDefault()
        run(submit)
      }}
    >
      <Title focus={focus} progress={progress}>
        Set up your profile
      </Title>
      <Picture
        className="mx-auto mt-6"
        pattern={answers.pattern}
        url={photoUrl}
        onBroken={() => {
          onPhoto(null, "")
          setErrors((all) => ({ ...all, photo: "That picture could not be opened." }))
        }}
      />
      <div className="mt-4 flex justify-center gap-4 max-sm:gap-2.5">
        <Button type="button" variant="secondary" className={cn(quiet, "max-sm:px-6")} onClick={() => file.current?.click()}>
          {photoUrl ? "Change photo" : "Add a photo"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          className={cn(quiet, "max-sm:px-6")}
          onClick={() => {
            onPhoto(null, "")
            setErrors((all) => ({ ...all, photo: undefined }))
            onChange({ pattern: answers.pattern + 1 })
          }}
        >
          Shuffle
        </Button>
        <input
          ref={file}
          type="file"
          accept="image/*"
          hidden
          aria-label="Your photo"
          onChange={(event) => {
            choose(event.target.files?.[0])
            event.target.value = ""
          }}
        />
      </div>
      <p role="status" className="sr-only">
        {photoUrl && "Your photo is in place"}
      </p>
      {errors.photo && <Problem className="mt-3 -mb-1">{errors.photo}</Problem>}

      <Label htmlFor={`${id}-handle`} error={errors.username} className="mt-[23px]">
        Username
      </Label>
      <div className="relative">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 start-[19px] flex items-center text-[17px]">
          @
        </span>
        <Input
          ref={handle}
          id={`${id}-handle`}
          value={answers.username}
          onChange={(event) => {
            latest.current = ""
            setChecked(null)
            setErrors((all) => ({ ...all, username: undefined }))
            onChange({ username: event.target.value.replace(/^@+|\s/g, "") })
          }}
          onBlur={() => answers.username && !saving && void check(answers.username.trim())}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={errors.username ? true : undefined}
          aria-describedby={errors.username ? `${id}-handle-why` : checked?.isFree ? `${id}-free` : undefined}
          className={cn(box, wrong, "ps-[35px] pe-12")}
        />
        {checked?.isFree && checked.username === answers.username && (
          <span id={`${id}-free`} className="pointer-events-none absolute inset-y-0 end-4 flex animate-[neon-pop_240ms_var(--motion-spring)] items-center text-ok-ink">
            <CheckIcon size={18} play="mount" />
            <span role="status" className="sr-only">
              This username is free
            </span>
          </span>
        )}
      </div>
      <Label htmlFor={`${id}-name`} error={errors.fullName} className="mt-[23px]">
        Full name
      </Label>
      <Input
        ref={name}
        id={`${id}-name`}
        value={answers.fullName}
        onChange={(event) => {
          setErrors((all) => ({ ...all, fullName: undefined }))
          onChange({ fullName: event.target.value })
        }}
        autoComplete="name"
        maxLength={80}
        aria-invalid={errors.fullName ? true : undefined}
        aria-describedby={errors.fullName ? `${id}-name-why` : undefined}
        className={cn(box, wrong)}
      />
      {problem && <Problem className="mt-4 -mb-5">{problem}</Problem>}
      <Aura className="mt-12" busy={saving}>
        Continue
      </Aura>
      {dots}
    </form>
  )
}

/** A label with what is wrong at the end of its line. */
function Label({ htmlFor, error, className, children }: { htmlFor: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mb-[10.5px] flex flex-wrap items-baseline justify-between gap-x-4", className)}>
      <label htmlFor={htmlFor} className="text-[16px] leading-6 tracking-[0.01em]">
        {children}
      </label>
      {error && (
        <p id={`${htmlFor}-why`} role="alert" className="animate-[neon-rise_180ms_var(--motion-out)] text-end text-[12px] leading-4 font-medium text-danger-ink">
          {error}
        </p>
      )}
    </div>
  )
}

function Picture({ pattern, url, onBroken, className }: { pattern: number; url: string; onBroken?: () => void; className?: string }) {
  return (
    <div className={cn("size-[116px] shrink-0 overflow-hidden rounded-full", className)}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element -- a file they just picked, which only this page can read
        <img src={url} alt="Your photo" onError={onBroken} className="size-full object-cover" />
      ) : (
        <NeonPattern key={pattern} pattern={pattern} className="size-full animate-[neon-pop_320ms_var(--motion-out)]" />
      )}
    </div>
  )
}

const PAIRS = [
  ["#ffb35c", "#7a2fd0"],
  ["#8be0b4", "#24459c"],
  ["#ffd45e", "#e0446b"],
  ["#5a2ad1", "#ffc46b"],
  ["#c9b2ff", "#e8552f"],
  ["#12604f", "#ff9fc4"],
]

/** The picture somebody has until they add a photo: rings of sound that lean to one side. The same number always draws the same one. */
function NeonPattern({ pattern, className }: { pattern: number; className?: string }) {
  const [ground, ring] = PAIRS[pattern % PAIRS.length]
  return (
    <svg viewBox="0 0 116 116" aria-hidden className={className}>
      <path d="M0 0h116v116H0z" fill={ground} />
      <g transform={`rotate(${(pattern * 67) % 360} 58 58)`}>
        {[62, 47, 32, 17].map((radius, n) => (
          <circle key={radius} cx={96 - n * (5 + (pattern % 4) * 4)} cy={58} r={radius} fill={n % 2 ? ground : ring} />
        ))}
      </g>
    </svg>
  )
}

const chip =
  "relative flex h-10 cursor-pointer items-center rounded-full bg-fill px-4 text-[12px] leading-4 font-medium whitespace-nowrap transition-[background-color,color,scale] duration-(--motion-fast) select-none active:scale-(--motion-press) max-sm:text-[13px]"

function GenresStep({
  focus,
  progress,
  dots,
  genres,
  value,
  onValue,
  onAdd,
  onNext,
}: Heading & { genres: string[]; value: string[]; onValue: (genres: string[]) => void; onAdd: (name: string) => void; onNext: () => Promise<string | undefined> }) {
  const { saving, problem, run } = useSaving()
  const [adding, setAdding] = React.useState(false)
  /* One stop for Tab. The arrow keys go from one to the next. */
  const [stop, setStop] = React.useState(0)
  const group = React.useRef<HTMLDivElement>(null)
  const add = React.useRef<HTMLButtonElement>(null)
  const id = React.useId()

  function close(back: boolean) {
    setAdding(false)
    if (back) requestAnimationFrame(() => add.current?.focus())
  }

  function put(typed: string, back: boolean) {
    const name = typed.trim().replace(/\s+/g, " ")
    if (name) {
      const known = genres.find((g) => g.toLowerCase() === name.toLowerCase())
      if (!known) onAdd(name)
      if (!value.includes(known ?? name)) onValue([...value, known ?? name])
    }
    close(back)
  }

  return (
    <form
      noValidate
      className={form}
      onSubmit={(event) => {
        event.preventDefault()
        run(onNext)
      }}
    >
      <Title focus={focus} progress={progress}>
        <span id={`${id}-title`}>Pick your genres</span>
      </Title>
      <p className={lead}>Your first page starts from these</p>
      <div
        ref={group}
        role="group"
        aria-labelledby={`${id}-title`}
        className="mt-[47px] flex flex-wrap gap-2 max-sm:mt-9"
        onKeyDown={(event) => {
          if (!(event.target instanceof HTMLInputElement) || event.target.type !== "checkbox") return
          const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
          if (!by) return
          event.preventDefault()
          const all = [...group.current!.querySelectorAll<HTMLInputElement>("input[type=checkbox]")]
          const flip = getComputedStyle(event.currentTarget).direction === "rtl" && event.key.match(/Left|Right/) ? -1 : 1
          all[(all.indexOf(event.target) + by * flip + all.length) % all.length].focus()
        }}
      >
        {genres.map((genre, n) => (
          <label key={genre} className={cn(chip, "hover:bg-hover has-checked:bg-ink has-checked:text-page has-focus-visible:focus-outline")}>
            <input
              type="checkbox"
              className="absolute inset-0 size-full cursor-pointer appearance-none rounded-full outline-none"
              checked={value.includes(genre)}
              tabIndex={n === stop ? 0 : -1}
              onFocus={() => setStop(n)}
              onChange={() => onValue(value.includes(genre) ? value.filter((g) => g !== genre) : [...value, genre])}
            />
            <span className="pointer-events-none">{genre}</span>
          </label>
        ))}
        {adding ? (
          <input
            autoFocus
            aria-label="Another genre"
            placeholder="Name it"
            maxLength={30}
            enterKeyHint="done"
            className="h-10 w-[132px] rounded-full border border-line-field bg-field px-4 text-[13px] text-ink outline-none placeholder:text-ink-3 focus-ring-inset max-md:text-[16px]"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                put(event.currentTarget.value, true)
              }
              if (event.key === "Escape") close(true)
            }}
            onBlur={(event) => put(event.currentTarget.value, false)}
          />
        ) : (
          <button ref={add} type="button" className={cn(chip, "gap-1 focus-ring hover:bg-hover")} onClick={() => setAdding(true)}>
            <span aria-hidden>+</span> Add genre
          </button>
        )}
      </div>
      {problem && <Problem className="mt-4 -mb-5">{problem}</Problem>}
      <Aura className="mt-12" busy={saving}>
        Continue
      </Aura>
      {dots}
    </form>
  )
}

function PlanStep({
  focus,
  progress,
  dots,
  plans,
  currency,
  yearly,
  onYearly,
  onPlan,
}: Heading & { plans: NeonPlan[]; currency: string; yearly: boolean; onYearly: (yearly: boolean) => void; onPlan: (plan: string) => Promise<string | undefined> }) {
  const { saving, problem, run } = useSaving()
  const [picked, setPicked] = React.useState("")
  const id = React.useId()
  const saves = Math.max(0, ...plans.map((p) => (p.monthly ? Math.round((1 - p.yearly / p.monthly) * 100) : 0)))
  const price = (amount: number) => money(amount, currency, { trailingZeroDisplay: "stripIfInteger" } as Intl.NumberFormatOptions)

  return (
    <div className="flex w-full max-w-[1232px] flex-col items-center">
      <Title focus={focus} progress={progress} className="text-[42px] leading-[46px] max-sm:text-[38px]">
        Choose how you play
      </Title>
      <p className="mt-1 text-center text-[14px] leading-5 text-ink-2">Start free and change it whenever you like</p>
      <RadioGroup
        aria-label="How to pay"
        orientation="horizontal"
        value={yearly ? "yearly" : "monthly"}
        onValueChange={(every) => onYearly(every === "yearly")}
        className="mt-4 justify-center data-[orientation=horizontal]:gap-4"
      >
        {["monthly", "yearly"].map((every) => (
          <div key={every} className="flex items-center gap-2">
            <span className="relative grid size-5 place-items-center">
              <RadioGroupItem value={every} id={`${id}-${every}`} className="size-5 border-ink-3 bg-transparent aria-checked:border-ink-2 aria-checked:bg-transparent [&>span]:hidden" />
              <CheckIcon size={12} strokeWidth={2} play="none" className="pointer-events-none absolute scale-50 opacity-0 transition-[scale,opacity] duration-(--motion-base) ease-spring peer-aria-checked:scale-100 peer-aria-checked:opacity-100" />
            </span>
            <label htmlFor={`${id}-${every}`} className="cursor-pointer text-[17px] leading-6">
              {every === "yearly" ? "Yearly" : "Monthly"}
            </label>
            {every === "yearly" && saves > 0 && <Badge pink>Save {saves}%</Badge>}
          </div>
        ))}
      </RadioGroup>

      <ul className={cn("mt-10 grid w-full gap-6 max-lg:max-w-[500px]", plans.length === 2 ? "max-w-[812px] lg:grid-cols-2" : "lg:grid-cols-3")}>
        {plans.map((plan) => {
          const amount = yearly ? plan.yearly : plan.monthly
          return (
            <li
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-[24px] border bg-(--sheet) p-6",
                /* The line starts pink at the top and thins out on the way down. */
                plan.highlight
                  ? "border-transparent before:pointer-events-none before:absolute before:-inset-px before:rounded-[25px] before:bg-linear-to-b before:from-(--pink) before:to-[color-mix(in_srgb,var(--pink)_45%,transparent)] before:p-px before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                  : "border-line"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 id={`${id}-${plan.id}`} className="font-[family-name:var(--display)] text-[28px] leading-8 font-[370] tracking-[-0.01em] [font-stretch:62.5%]">
                  {plan.name}
                </h2>
                {plan.badge && <Badge pink={plan.highlight}>{plan.badge}</Badge>}
              </div>
              <p className="mt-1.5 text-[14px] leading-5 text-ink-2">{plan.text}</p>
              <p className="mt-[17px] flex items-baseline gap-1.5">
                <span key={amount} className={cn("text-[24px] leading-7 tabular-nums", "animate-[neon-rise_220ms_var(--motion-out)]")}>
                  {price(amount)}
                </span>
                <span className="text-[14px] text-ink-2">a month</span>
              </p>
              <p className="min-h-[34px] text-[12.5px] leading-[17px] text-ink-2">
                {plan.monthly === 0 ? "No card needed" : yearly ? `${price(plan.yearly * 12)} for a year. Tax comes on top` : "Paid every month. Tax comes on top"}
              </p>
              <Button
                type="button"
                variant={plan.highlight ? "default" : "secondary"}
                aria-describedby={`${id}-${plan.id}`}
                aria-disabled={saving || undefined}
                className={cn("mt-6 h-14 w-full text-[17px]", saving && picked !== plan.id ? "aria-disabled:opacity-45" : "aria-disabled:opacity-100")}
                onClick={() => {
                  if (saving) return
                  setPicked(plan.id)
                  run(() => onPlan(plan.id))
                }}
              >
                {saving && picked === plan.id ? (
                  <>
                    <Spinner className="size-5" label="" />
                    One moment
                  </>
                ) : plan.monthly === 0 ? (
                  "Start for free"
                ) : (
                  `Get ${plan.name}`
                )}
              </Button>
              {/* Beside the button they pressed, on a ground of its own, as the light behind the card moves. */}
              {problem && picked === plan.id && <Problem className="mt-3 rounded-[12px] bg-surface px-3 py-2.5">{problem}</Problem>}
              <ul className="mt-10 grid gap-2 max-lg:mt-7">
                {plan.features.map(({ text, no }) => (
                  <li key={text} className="flex gap-2 text-[14.5px] leading-5">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-fill">
                      {no ? <XIcon size={10} strokeWidth={2} play="none" className="text-ink-2" /> : <CheckIcon size={11} strokeWidth={2} play="none" className="text-ok-ink" />}
                    </span>
                    <span>
                      {no && <span className="sr-only">Not included: </span>}
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
      {dots}
    </div>
  )
}

function Badge({ pink, children }: { pink?: boolean; children: React.ReactNode }) {
  return (
    <span className={cn("rounded-full px-2 text-[11px] leading-[19px] font-medium whitespace-nowrap", pink ? "bg-(--pink) text-(--pink-ink)" : "bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]")}>
      {children}
    </span>
  )
}

function InviteStep({ focus, progress, dots, url, onNext }: Heading & { url: string; onNext: () => Promise<string | undefined> }) {
  const { saving, problem, run } = useSaving()
  const [blocked, setBlocked] = React.useState(false)
  const id = React.useId()
  return (
    <form
      noValidate
      className={form}
      onSubmit={(event) => {
        event.preventDefault()
        run(onNext)
      }}
    >
      <div className="rounded-[32px] bg-surface px-6 pt-[43px] pb-[41px] max-sm:rounded-[26px] max-sm:px-5 max-sm:pt-8 max-sm:pb-7">
        <Title focus={focus} progress={progress} className="text-start text-[32px] leading-[38px] tracking-[-0.012em] max-sm:text-[30px] max-sm:leading-9">
          Bring somebody to play with
        </Title>
        <p className="mt-3 text-[14px] leading-5 tracking-[-0.006em]">
          Send somebody your link. Once they are in, you can hear what the other one is working on, leave a note on it, and start something together. You both get to say what the other can see.
        </p>
        <label htmlFor={id} className="sr-only">
          Your invite link
        </label>
        <div className="mt-[22px] flex h-[54px] items-center rounded-[14px] border border-line-field bg-page ps-6 pe-2 has-[input:focus-visible]:focus-outline max-sm:ps-4">
          <input id={id} readOnly value={url} className="min-w-0 flex-1 bg-transparent text-[16px] text-ellipsis outline-none" onFocus={(event) => event.currentTarget.select()} />
          <CopyButton value={url} label="Copy the link" size="icon-lg" className="text-ink" onClick={() => setBlocked(false)} onCopyError={() => setBlocked(true)} />
        </div>
        {blocked ? (
          <Problem className="mt-[21px]">Your browser did not let us copy it. Select the link and copy it.</Problem>
        ) : (
          <p className="mt-[21px] text-center text-[14px] leading-[21px] text-ink-2">You can find it again in your settings</p>
        )}
      </div>
      {problem && <Problem className="mt-4 -mb-3">{problem}</Problem>}
      <Aura className="mt-8" busy={saving}>
        Continue
      </Aura>
      {dots}
    </form>
  )
}

/* How tall each bar stands, and when it starts. */
const BARS = [22, 38, 60, 44, 76, 96, 68, 52, 84, 112, 90, 64, 104, 120, 98, 72, 116, 88, 54, 80, 100, 66, 46, 74, 58, 36, 48, 26]

function SetupStep({
  focus,
  waits,
  onSetup,
  onReady,
  onBack,
}: {
  focus: boolean
  waits: string[]
  onSetup: () => Promise<{ ok: true } | { ok: false; message: string }>
  onReady: () => void
  onBack: () => void
}) {
  const [problem, setProblem] = React.useState("")
  const [line, setLine] = React.useState(0)
  const [tried, setTried] = React.useState(false)
  const isHere = React.useRef(false)
  const started = React.useRef(false)

  const start = React.useEffectEvent(async () => {
    const answer = await onSetup()
    if (!isHere.current) return
    if (answer.ok) onReady()
    else setProblem(answer.message)
  })
  React.useEffect(() => {
    isHere.current = true
    if (!started.current) start()
    started.current = true
    return () => {
      isHere.current = false
    }
  }, [])

  const isWaiting = !problem
  React.useEffect(() => {
    if (!isWaiting) return
    const timer = setInterval(() => setLine((n) => n + 1), 1900)
    return () => clearInterval(timer)
  }, [isWaiting])

  const again = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (problem) again.current?.focus()
  }, [problem])

  async function retry() {
    setProblem("")
    setTried(true)
    const answer = await onSetup()
    if (!isHere.current) return
    if (answer.ok) onReady()
    else setProblem(answer.message)
  }

  return (
    <div className={form}>
      <div
        aria-hidden
        className="mx-auto mb-9 flex h-[120px] w-full max-w-[332px] items-center justify-between [--violet:#7a3cff] dark:[--violet:#8d5bff]"
      >
        {BARS.map((height, n) => (
          <span
            key={n}
            style={{ height, animationDelay: `${-((n * 370) % 1900)}ms`, backgroundImage: "linear-gradient(to right, var(--amber), var(--rose) 50%, var(--violet))", backgroundSize: "332px 100%", backgroundPosition: `${(n / (BARS.length - 1)) * 100}% 0` }}
            className={cn(
              "w-1.5 rounded-full transition-[opacity] duration-500 motion-reduce:animate-none max-[360px]:w-1",
              isWaiting ? "animate-[neon-bar_1.9s_ease-in-out_infinite] [animation-play-state:var(--play)]" : "scale-y-[0.12] opacity-40"
            )}
          />
        ))}
      </div>
      {/* A new title for each try, so the focus is never left on a button that is gone. */}
      <Title key={problem ? "failed" : "waiting"} focus={!problem && (focus || tried)}>
        {problem ? "That did not work" : "Tuning things to you"}
      </Title>
      {problem ? (
        <>
          <Problem className="mt-3 text-[17px] leading-[25px] text-ink">{problem}</Problem>
          <Aura ref={again} type="button" className="mt-10" onClick={retry}>
            Try again
          </Aura>
          <Button type="button" variant="ghost" className="mx-auto mt-3 h-11 px-6 text-[16px] text-ink" onClick={onBack}>
            Go back
          </Button>
        </>
      ) : (
        <p role="status" className={cn(lead, "min-h-[27px]")}>
          <span key={line} className="inline-block animate-[neon-rise_360ms_var(--motion-out)]">
            {waits[line % waits.length]}
          </span>
        </p>
      )}
    </div>
  )
}

function ReadyStep({ focus, appName, answers, photoUrl, onDone }: { focus: boolean; appName: string; answers: NeonOnboardingAnswers; photoUrl: string; onDone: () => void }) {
  const first = answers.fullName.trim().split(/\s+/)[0]
  const picked = answers.genres.slice(0, 3)
  const list = new Intl.ListFormat("en-US").format(picked)
  return (
    <div className={form}>
      <div className="mx-auto animate-[neon-pop_520ms_var(--motion-spring)_120ms_backwards]">
        <Picture pattern={answers.pattern} url={photoUrl} />
      </div>
      <Title focus={focus} className="mt-6">
        {first ? `You are in, ${first}` : "You are in"}
      </Title>
      {answers.username && <p className={lead}>@{answers.username}</p>}
      <p className={cn(lead, "mt-1 text-pretty text-ink-2")}>{picked.length ? `We start you off with ${list}.` : "Play a few things and we learn what you like."}</p>
      <Aura type="button" className="mt-12" onClick={onDone}>
        Open {appName}
      </Aura>
    </div>
  )
}

function Mark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 1 10 10H12Z" />
      <path d="M2 12a10 10 0 0 0 10 10V12Z" />
      <circle cx="17" cy="17" r="3.4" />
      <circle cx="7" cy="7" r="3.4" />
    </svg>
  )
}

/* ---------- the words, to change ---------- */

const ROLES: NeonRole[] = [
  { id: "listener", label: "I listen more than I make" },
  { id: "words", label: "I write words, poems or lyrics" },
  { id: "hobby", label: "I play or record for fun" },
  { id: "creator", label: "I make videos, streams or podcasts" },
  { id: "client", label: "I make things for clients or brands" },
  { id: "professional", label: "I write, play or produce for a living" },
]

const GENRES = [
  ..."Indie,Soul,House,Jazz,Folk,Hip hop,Ambient,Pop,Punk,Amapiano,Classical,Disco,R&B,Shoegaze,Techno,Bossa nova,Country,Metal,Gospel,Reggae,Film scores,K-pop,Garage,Salsa,Blues,Synth pop".split(","),
]

/* Samples. Put your own plans and prices here, or pass them as `plans`. */
const PLANS: NeonPlan[] = [
  {
    id: "free",
    name: "Free",
    text: "A place to try things out.",
    monthly: 0,
    yearly: 0,
    features: [
      { text: "The standard tools" },
      { text: "New songs every day" },
      { text: "Listen on every device" },
      { text: "A page of your own" },
      { text: "Songs for your work", no: true },
      { text: "Separate voices and instruments", no: true },
    ],
  },
  {
    id: "plus",
    name: "Plus",
    text: "The best tools, and room to use them.",
    monthly: 1200,
    yearly: 900,
    badge: "Our pick",
    highlight: true,
    features: [
      { text: "Everything in Free" },
      { text: "The newest tools as they come out" },
      { text: "More songs every month" },
      { text: "Use your songs in your work" },
      { text: "Bring in recordings of your own" },
      { text: "Separate voices and instruments" },
      { text: "No waiting in line" },
    ],
  },
  {
    id: "studio",
    name: "Studio",
    text: "For people who do this all day.",
    monthly: 3000,
    yearly: 2400,
    features: [
      { text: "Everything in Plus" },
      { text: "The full studio, track by track" },
      { text: "The most songs every month" },
      { text: "Longer recordings" },
      { text: "Export to other music software" },
      { text: "Share projects with other people" },
      { text: "First to try what is new" },
    ],
  },
]

const WAITS = ["Saving your profile", "Listening to your genres", "Putting your first page together"]

export { NeonOnboardingScreen, NeonPattern }
export type { NeonOnboardingActions, NeonOnboardingAnswers, NeonOnboardingStep, NeonPlan, NeonRole }
