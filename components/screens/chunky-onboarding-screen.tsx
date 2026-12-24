"use client"

import "@fontsource-variable/baloo-2"

import * as React from "react"

import { useHandOver, useLatest, useVisit } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { BellIcon } from "@/components/icons/bell"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"

/*
 * The first minutes of a learning app. A guide asks one thing at a time from a
 * speech bubble, answers what you pick, and gets the first lesson ready.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --face and --lip are the front and the bottom edge of the big button, --pick
 * the chosen answer, --off a button that waits. The --c- ones are the paint of
 * the drawings, and --skin, --gill and --belly are the guide.
 */
const look = [
  "[font-family:'Baloo_2_Variable',ui-rounded,system-ui,sans-serif]",
  "[--page:#ffffff] [--surface:#ffffff] [--hover:#faf9fb] [--line:#e5e2e8] [--edge:#968d9d]",
  "[--ink:#4a4450] [--ink-2:#6f6875] [--danger:#d63649] [--danger-ink:#b8202f]",
  "[--face:#ff85b4] [--lip:#d4457c] [--off:#e5e2e8] [--off-ink:#68616e] [--mark:#8a4fd6]",
  "[--pick:#e0f3ff] [--pick-edge:#2f8fd0] [--pick-ink:#0f659f]",
  "[--brand:#e1447e] [--brand-ink:#ffffff] [--focus:var(--ink)]",
  "dark:[--page:#1b1622] dark:[--surface:#1b1622] dark:[--hover:#29222f] dark:[--line:#3d3546] dark:[--edge:#7f748b]",
  "dark:[--ink:#f4f0f7] dark:[--ink-2:#b5acbd] dark:[--danger:#ff7a86] dark:[--danger-ink:#ff9aa3]",
  "dark:[--face:#ff85b4] dark:[--lip:#c04a78] dark:[--off:#3d3546] dark:[--off-ink:#aca2b5] dark:[--mark:#c9a2ff]",
  "dark:[--pick:#1d3042] dark:[--pick-edge:#4ba3dd] dark:[--pick-ink:#86cbf7]",
  "dark:[--brand:#ff85b4] dark:[--brand-ink:#3d0a20]",
  "[--on-face:#3d0a20] [--skin:#ff9cc2] [--skin-2:#fb84b2] [--gill:#ee4d8a] [--belly:#ffd6e5] [--eye:#3b2140] [--ground:var(--line)]",
  "[--c-red:#ff5d62] [--c-amber:#ffbe3b] [--c-orange:#e78a14] [--c-blue:#38b3f7] [--c-deep:#1a78bd] [--c-sky:#a9ddfb]",
  "[--c-green:#2fc38a] [--c-violet:#b98bff] [--c-lilac:#dcc7ff] [--c-brown:#a8653a] [--c-peach:#f5b993] [--c-dark:#4a4450] [--c-soft:#eceaef] [--c-white:#ffffff]",
]

/*
 * The product's own times: a page leaves in 400ms and the next one comes in as
 * long, the bubble pops open in 300ms, then its letters land 7ms apart and the
 * answers follow. What the guide does by itself is ours.
 */
const LEAVE = 400
/** How long the guide shows off its microphone before the questions. */
const SHOW_OFF = 1200

/* All of it is inside the media query, so less motion leaves the still drawing. */
const MOTION = `
@keyframes chunky-in{from{opacity:0;transform:translateX(calc(var(--way)*200px))}to{opacity:1;transform:none}}
@keyframes chunky-out{to{opacity:0;transform:translateX(calc(var(--way)*-200px))}}
@keyframes chunky-show{from{opacity:0}to{opacity:1}}
@keyframes chunky-hide{to{opacity:0}}
@keyframes chunky-pop{from{transform:scale(0)}to{transform:none}}
@keyframes chunky-dot{0%,100%{opacity:1;transform:none}33%{opacity:.3;transform:scale(.8)}66%{opacity:.5;transform:scale(.8)}}
@keyframes chunky-point{0%,100%{transform:none}50%{transform:translateY(-5px)}}
@keyframes chunky-blink{0%,40%,44%,86%,90%,92%,96%,100%{transform:none}42%,88%,94%{transform:scaleY(.08)}}
@keyframes chunky-gaze{0%,22%,58%,100%{transform:none}28%,50%{transform:translate(3px,2px)}68%,84%{transform:translate(-3px,1px)}}
@keyframes chunky-breathe{from{transform:none}to{transform:scale(1.012,.98)}}
@keyframes chunky-sway{from{transform:rotate(-3deg)}to{transform:rotate(5deg)}}
@keyframes chunky-wave{0%,60%,100%{transform:none}10%,30%,50%{transform:rotate(-16deg)}20%,40%{transform:rotate(12deg)}}
@keyframes chunky-hop{0%,44%,100%{transform:none}8%{transform:scale(1.05,.93)}20%{transform:translateY(-15px) scale(.97,1.04)}34%{transform:scale(1.03,.96)}}
@keyframes chunky-nod{0%{transform:none}18%{transform:scale(1.06,.92)}45%{transform:translateY(-12px) scale(.97,1.05)}72%{transform:scale(1.03,.97)}100%{transform:none}}
@keyframes chunky-glad{0%,80%{opacity:1}81%,100%{opacity:0}}
@keyframes chunky-open{0%,80%{opacity:0}81%,100%{opacity:1}}
@keyframes chunky-ask{0%,100%{transform:none}50%{transform:translate(4px,-5px) rotate(9deg)}}
@keyframes chunky-stack{0%{opacity:0;transform:translateY(-34px) rotate(-6deg)}9%{opacity:1}14%{transform:translateY(2px)}18%,86%{opacity:1;transform:none}96%,100%{opacity:0;transform:none}}
@keyframes chunky-spark{0%{opacity:0;transform:scale(0)}35%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.5) rotate(40deg)}}
@keyframes chunky-burst{0%{opacity:0;transform:translate(0,40px) scale(.3)}12%{opacity:1}55%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--x)*1.12),calc(var(--y) + 46px)) rotate(calc(var(--r)*2))}}
.chunky-spark,.chunky-burst{opacity:0}
@media (prefers-reduced-motion:no-preference){
.chunky-in{animation:chunky-in .4s ease-in-out .45s both}
.chunky-out{animation:chunky-out .4s ease-in-out both}
.chunky-show{animation:chunky-show .3s linear .3s both}
.chunky-hide{animation:chunky-hide .3s linear both}
.chunky-pop{animation:chunky-pop .3s ease both}
.chunky-type>span{animation:chunky-show 1ms linear both;animation-delay:calc(300ms + var(--n)*7ms)}
.chunky-dots>i{animation:chunky-dot 1.2s ease-in-out infinite}
.chunky-point{animation:chunky-point 1s ease-in-out infinite}
.chunky-guide{transition:inset-inline-start .4s ease-in-out,top .4s ease-in-out,width .4s ease-in-out}
.chunky-guide g{transition:rotate .35s var(--motion-spring)}
.chunky-eyes{transform-origin:75px 60px;animation:chunky-blink 6s linear infinite}
.chunky-gaze{animation:chunky-gaze 7s ease-in-out infinite}
.chunky-breathe{transform-origin:75px 146px;animation:chunky-breathe 1.5s ease-in-out infinite alternate}
.chunky-sway{animation:chunky-sway 1.7s ease-in-out infinite alternate}
[data-pose=wave] .chunky-hand{animation:chunky-wave 2.4s ease-in-out infinite}
[data-pose=cheer] .chunky-body{transform-origin:75px 146px;animation:chunky-hop 1.8s ease-in-out infinite}
[data-pose=pack] .chunky-book{animation:chunky-stack 3s ease-in infinite both;animation-delay:calc(var(--n)*320ms)}
.chunky-nod{transform-origin:75px 146px;animation:chunky-nod .5s ease-out}
[data-pose=ask] .chunky-nod .chunky-glad{animation:chunky-glad 1.1s linear both}
[data-pose=ask] .chunky-nod .chunky-open{animation:chunky-open 1.1s linear both}
[data-pose=ask] .chunky-nod .chunky-mic{animation:chunky-ask .55s ease-in-out 2}
.chunky-spark{animation:chunky-spark .7s ease-out both;animation-delay:calc(var(--n)*90ms)}
.chunky-burst{animation:chunky-burst 1.3s cubic-bezier(.2,.7,.4,1) .1s both}
.chunky-still *{animation-play-state:paused!important}
}
`

type ChunkyOnboardingStep =
  | "subject"
  | "hello"
  | "ready"
  | "source"
  | "reason"
  | "level"
  | "promise"
  | "goal"
  | "reminder"
  | "start"
  | "saving"
  | "done"

/** One answer. `reply` is what the guide says to it, and *stars* colour a part of it. */
type ChunkyChoice = { value: string; label: string; detail?: string; reply?: string; art?: React.ReactNode }
/** Something to learn. `detail` is its name in its own language, and `lang` says which one that is. */
type ChunkySubject = { value: string; label: string; detail?: string; lang?: string; art?: React.ReactNode }
type ChunkyGoal = { minutes: number; label: string; reply?: string }
type ChunkyPromise = { title: string; text: string; art?: React.ReactNode }

/** Everything they answered. A question they have not reached is null. */
type ChunkyAnswers = {
  subject: string | null
  source: string | null
  reason: string | null
  level: string | null
  /** Minutes a day. */
  goal: number | null
  reminders: boolean | null
  start: string | null
}

/* ---- What it asks. In every text, {subject}, {app} and {guide} are filled in. ---- */

const SUBJECTS: ChunkySubject[] = [
  { value: "es", label: "Spanish", detail: "Español", lang: "es", art: <Flag stripes={["red", "amber", "amber", "red"]} /> },
  { value: "fr", label: "French", detail: "Français", lang: "fr", art: <Flag down stripes={["blue", "soft", "red"]} /> },
  { value: "chess", label: "Chess", art: <Flag stripes={["green"]} sign="chess" /> },
  { value: "de", label: "German", detail: "Deutsch", lang: "de", art: <Flag stripes={["dark", "red", "amber"]} /> },
  { value: "ja", label: "Japanese", detail: "日本語", lang: "ja", art: <Flag stripes={["soft"]} sign="disc" /> },
  { value: "it", label: "Italian", detail: "Italiano", lang: "it", art: <Flag down stripes={["green", "soft", "red"]} /> },
  { value: "math", label: "Math", art: <Flag stripes={["violet"]} sign="math" /> },
  { value: "sv", label: "Swedish", detail: "Svenska", lang: "sv", art: <Flag stripes={["blue"]} sign="cross" /> },
  { value: "nl", label: "Dutch", detail: "Nederlands", lang: "nl", art: <Flag stripes={["red", "soft", "deep"]} /> },
  { value: "uk", label: "Ukrainian", detail: "Українська", lang: "uk", art: <Flag stripes={["blue", "amber"]} /> },
  { value: "music", label: "Music", art: <Flag stripes={["orange"]} sign="music" /> },
  { value: "pl", label: "Polish", detail: "Polski", lang: "pl", art: <Flag stripes={["soft", "red"]} /> },
]

const SOURCES: ChunkyChoice[] = [
  { value: "friends", label: "Friends or family", reply: "Say thank you to them from me!", art: <Art name="people" /> },
  { value: "search", label: "Online search", reply: "Good find!", art: <Art name="search" /> },
  { value: "video", label: "A video", reply: "I hope I looked good in it!", art: <Art name="video" /> },
  { value: "social", label: "Social media", reply: "Scrolling pays off sometimes!", art: <Art name="phone" /> },
  { value: "article", label: "News or a blog", reply: "Reading is a good habit!", art: <Art name="news" /> },
  { value: "tv", label: "TV", reply: "So that is where the camera was!", art: <Art name="tv" /> },
  { value: "podcast", label: "A podcast", reply: "You are a good listener. That helps!", art: <Art name="headphones" /> },
  { value: "other", label: "Somewhere else", reply: "However you got here, welcome!", art: <Art name="gift" /> },
]

const REASONS: ChunkyChoice[] = [
  { value: "people", label: "Talk to people", reply: "I will get you talking early.", art: <Art name="people" /> },
  { value: "school", label: "Help with school", reply: "We will make homework easier.", art: <Art name="backpack" /> },
  { value: "time", label: "Use my time well", reply: "A few good minutes a day go far.", art: <Art name="bulb" /> },
  { value: "fun", label: "For the fun of it", reply: "The best reason there is!", art: <Art name="balloon" /> },
  { value: "travel", label: "Get ready to travel", reply: "You will order lunch like a local.", art: <Art name="map" /> },
  { value: "work", label: "Get ahead at work", reply: "Good plan. Let's get you ready.", art: <Art name="laptop" /> },
  { value: "other", label: "Something else", reply: "Your reason is a good one too.", art: <Art name="gift" /> },
]

const LEVELS: ChunkyChoice[] = [
  { value: "new", label: "{subject} is new for me", reply: "Fresh start! We go step by step." },
  { value: "some", label: "I know a few basics", reply: "Great, that gives us a head start." },
  { value: "simple", label: "I manage simple things", reply: "Nice! We can skip the first steps." },
  { value: "most", label: "I manage most things", reply: "Impressive. I will find you a challenge." },
  { value: "deep", label: "I can go into detail", reply: "Wow. Let's make it perfect!" },
]

const PROMISES: ChunkyPromise[] = [
  { title: "Speak up without the nerves", text: "Short exercises to listen and answer", art: <Art name="megaphone" /> },
  { title: "Know the words that matter", text: "The ones you use every day come first", art: <Art name="books" /> },
  { title: "Keep it going", text: "A daily goal, and a nudge if you want one", art: <Art name="calendar" /> },
]

const GOALS: ChunkyGoal[] = [
  { minutes: 5, label: "Easy" },
  { minutes: 10, label: "Steady" },
  { minutes: 15, label: "Keen" },
  { minutes: 20, label: "All in" },
]

const STARTS: ChunkyChoice[] = [
  { value: "first", label: "Start at the beginning", detail: "Lesson one, no {subject} needed yet", reply: "One step at a time. I like it!", art: <Art name="stairs" /> },
  { value: "check", label: "See where I stand", detail: "A short test, and {guide} picks the lesson that fits you", reply: "Good idea. Show me what you know!", art: <Art name="gauge" /> },
]

/** What the guide says on each step. */
const LINES: Record<ChunkyOnboardingStep, string> = {
  subject: "What would you like to learn?",
  hello: "Hi! My name is {guide}.",
  ready: "A few quick questions!",
  source: "Where did you find {app}?",
  reason: "What made you pick {subject}?",
  level: "Have you tried any {subject} before?",
  promise: "Here is what we will do together!",
  goal: "How much time do you have each day?",
  reminder: "Want a small nudge from me each day?",
  start: "So, where shall we begin?",
  saving: "One moment, I am stacking up your first lessons...",
  done: "All set! Your first {subject} lesson is ready.",
}

/** The steps that count in the bar at the top. */
const COUNTED: ChunkyOnboardingStep[] = ["source", "reason", "level", "promise", "goal", "reminder", "start"]
const ORDER: ChunkyOnboardingStep[] = ["subject", "hello", "ready", ...COUNTED, "saving", "done"]
const NOTHING: ChunkyAnswers = { subject: null, source: null, reason: null, level: null, goal: null, reminders: null, start: null }

const area = "mx-auto w-full max-w-[1084px] px-4 min-[700px]:px-6"
const ring = "outline-(--focus) focus-visible:outline-3 focus-visible:outline-offset-3"
/* An answer: a 2px line, and 2px more under it that go away while it is held. The chosen one also gets a tick. */
const block =
  "group relative rounded-[12px] border-2 border-line bg-page shadow-[0_2px_0_var(--line)] select-none hover:bg-hover active:translate-y-0.5 active:shadow-none has-checked:border-(--pick-edge) has-checked:bg-(--pick) has-checked:text-(--pick-ink) has-checked:shadow-[0_2px_0_var(--pick-edge)] has-checked:active:shadow-none has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--focus)"

type ChunkyOnboardingScreenProps = {
  appName?: string
  /** Your mark, before the name on the first page. */
  logo?: React.ReactNode
  homeHref?: string
  /** What the guide calls itself. */
  guideName?: string
  subjects?: ChunkySubject[]
  sources?: ChunkyChoice[]
  reasons?: ChunkyChoice[]
  levels?: ChunkyChoice[]
  promises?: ChunkyPromise[]
  goals?: ChunkyGoal[]
  starts?: ChunkyChoice[]
  /** Other words for any step. */
  lines?: Partial<Record<ChunkyOnboardingStep, string>>
  /** Shows the language menu on the first page, from 1100px. */
  languages?: { value: string; label: string }[]
  language?: string
  onLanguageChange?: (language: string) => void
  defaultStep?: ChunkyOnboardingStep
  /** What you know already, or what they answered before they left. */
  defaultAnswers?: Partial<ChunkyAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: ChunkyOnboardingStep) => void
  /** After each question, before the next one comes. `step` is the one they just answered. */
  onAnswer?: (answers: ChunkyAnswers, step: ChunkyOnboardingStep) => SaveAnswer
  /** They want a reminder: ask the browser if you may send notifications. */
  onReminders?: () => SaveAnswer
  /** Make the course. The guide writes until this is done. */
  onFinish?: (answers: ChunkyAnswers) => SaveAnswer
  /** The button on the last page. Go to the first lesson. */
  onDone?: (answers: ChunkyAnswers) => void
  className?: string
}

function ChunkyOnboardingScreen({
  appName = "Plain",
  logo,
  homeHref = "/",
  guideName = "Pip",
  subjects = SUBJECTS,
  sources = SOURCES,
  reasons = REASONS,
  levels = LEVELS,
  promises = PROMISES,
  goals = GOALS,
  starts = STARTS,
  lines,
  languages,
  language,
  onLanguageChange,
  defaultStep = "subject",
  defaultAnswers,
  onStepChange,
  onAnswer,
  onReminders,
  onFinish,
  onDone,
  className,
}: ChunkyOnboardingScreenProps) {
  const [step, setStep] = React.useState(defaultStep)
  const [answers, setAnswers] = React.useState<ChunkyAnswers>({ ...NOTHING, ...defaultAnswers })
  /* Where it is going while the old page leaves. The first page does not slide in. */
  const [leaving, setLeaving] = React.useState<ChunkyOnboardingStep | null>(null)
  const [showOff, setShowOff] = React.useState(false)
  const [back, setBack] = React.useState(false)
  const [moved, setMoved] = React.useState(false)
  /* Counts the picks on this page. The guide only answers what was picked just now. */
  const [picks, setPicks] = React.useState(0)
  const [pending, setPending] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const [scrolled, setScrolled] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const title = React.useRef<HTMLHeadingElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  /* The last save. Coming back to the page waits for the one that runs, and does not send another. */
  const making = React.useRef<ReturnType<typeof attempt>>(undefined)
  const handOver = useHandOver()
  const still = useOutOfView(root)

  /* A save that ends after the screen is gone must not turn a page. */
  const visit = useVisit(() => {
    clearTimeout(timer.current)
    setPending(false)
    setShowOff(false)
    setLeaving(null)
  })
  React.useEffect(() => {
    if (moved) title.current?.focus({ preventScroll: true })
  }, [moved, step])
  /* A problem sends the focus to the answer that caused it, or to the button that tries again. */
  React.useEffect(() => {
    if (problem) root.current?.querySelector<HTMLElement>("input:checked, [aria-pressed=true], [data-again]")?.focus()
  }, [problem])
  /* The tiles go away while a course opens, and the focus with them. */
  const opening = step === "subject" && (pending || Boolean(leaving))
  React.useEffect(() => {
    if (opening) root.current?.querySelector<HTMLElement>("[data-opening]")?.focus()
  }, [opening])

  const subject = subjects.find((s) => s.value === answers.subject)?.label
  const say = (text: string) =>
    text.replaceAll("{subject}", subject ?? "it").replaceAll("{app}", appName).replaceAll("{guide}", guideName)
  const line = say(lines?.[step] ?? LINES[step])

  function arrive(next: ChunkyOnboardingStep) {
    making.current = undefined
    setStep(next)
    setLeaving(null)
    setMoved(true)
    setPicks(0)
    setScrolled(false)
    onStepChange?.(next)
  }

  function go(next: ChunkyOnboardingStep) {
    if (leaving) return
    setProblem("")
    setBack(ORDER.indexOf(next) < ORDER.indexOf(step))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return arrive(next)
    const leave = () => {
      setShowOff(false)
      setLeaving(next)
      timer.current = setTimeout(() => arrive(next), LEAVE)
    }
    if (step !== "ready" || next !== "source") return leave()
    setShowOff(true)
    timer.current = setTimeout(leave, SHOW_OFF)
  }

  const following = () => ORDER[ORDER.indexOf(step) + 1]

  function pick(answer: Partial<ChunkyAnswers>) {
    /* What is being saved stays as it was sent. */
    if (pending || leaving) return
    setAnswers((now) => ({ ...now, ...answer }))
    setPicks((n) => n + 1)
    setProblem("")
  }

  async function chooseSubject(value: string) {
    if (pending) return
    const next = { ...answers, subject: value }
    setAnswers(next)
    setProblem("")
    setPending(true)
    const isHere = visit()
    const saved = await attempt(() => onAnswer?.(next, "subject"), "That course could not be opened. Try again.")
    if (!isHere()) return
    setPending(false)
    if (saved.ok) go("hello")
    else setProblem(saved.message)
  }

  async function finish() {
    setProblem("")
    const isHere = visit()
    const mine = (making.current ??= attempt(() => onFinish?.(answers), "Your course was not saved. Your answers are still here."))
    const made = await mine
    /* They left, or went back to change an answer. */
    if (!isHere() || making.current !== mine) return
    if (made.ok) return go("done")
    making.current = undefined
    setProblem(made.message)
  }

  async function next(event: React.FormEvent) {
    event.preventDefault()
    if (pending || cannot) return
    if (step === "done") return handOver(() => onDone?.(answers))
    if (step === "saving") {
      /* The button waits now, so the title takes the focus and says so. */
      title.current?.focus({ preventScroll: true })
      return void finish()
    }
    if (step === "hello" || step === "ready" || step === "promise") return go(following())
    setPending(true)
    setProblem("")
    const answered = step === "reminder" ? { ...answers, reminders: answers.reminders ?? false } : answers
    setAnswers(answered)
    const isHere = visit()
    const asked =
      step === "reminder" && answered.reminders
        ? await attempt(() => onReminders?.(), "Reminders could not be turned on. Try again, or choose Not now.")
        : null
    const saved = asked && !asked.ok ? asked : await attempt(() => onAnswer?.(answered, step), "Your answer was not saved. Try again.")
    if (!isHere()) return
    setPending(false)
    if (saved.ok) go(following())
    else setProblem(saved.message)
  }

  /* It saves by itself when the page opens. "Try again" is the button. */
  const finishing = useLatest(() => void (problem || finish()))
  React.useEffect(() => {
    if (step !== "saving") return
    const start = setTimeout(() => finishing())
    return () => clearTimeout(start)
  }, [step, finishing])

  const questions: Partial<Record<ChunkyOnboardingStep, { value: string | number | null; reply?: string; body: React.ReactNode }>> = {
    source: {
      value: answers.source,
      reply: sources.find((s) => s.value === answers.source)?.reply,
      body: <Choices columns label={line} name="source" choices={sources} value={answers.source} say={say} onPick={(source) => pick({ source })} />,
    },
    reason: {
      value: answers.reason,
      reply: reasons.find((r) => r.value === answers.reason)?.reply,
      body: <Choices columns label={line} name="reason" choices={reasons} value={answers.reason} say={say} onPick={(reason) => pick({ reason })} />,
    },
    level: {
      value: answers.level,
      reply: levels.find((l) => l.value === answers.level)?.reply,
      body: (
        <Choices
          label={line}
          name="level"
          choices={levels.map((level, n) => ({ ...level, art: level.art ?? <Petals of={levels.length - 1} on={n} /> }))}
          value={answers.level}
          say={say}
          onPick={(level) => pick({ level })}
        />
      ),
    },
    goal: {
      value: answers.goal,
      reply: goals.filter((g) => g.minutes === answers.goal).map((g) => g.reply ?? `Seven days of that is *${g.minutes * 7} minutes*. Not bad!`)[0],
      body: (
        <Choices
          label={line}
          name="goal"
          choices={goals.map((goal) => ({ value: String(goal.minutes), label: `${goal.minutes} min a day`, side: goal.label }))}
          value={answers.goal === null ? null : String(answers.goal)}
          say={say}
          onPick={(minutes) => pick({ goal: Number(minutes) })}
        />
      ),
    },
    reminder: {
      value: "optional",
      reply: answers.reminders === null ? undefined : answers.reminders ? "Great! One nudge a day, no more." : "No problem. You can turn them on later.",
      body: <Reminder appName={appName} label={line} value={answers.reminders} onPick={(reminders) => pick({ reminders })} />,
    },
    start: {
      value: answers.start,
      reply: starts.find((s) => s.value === answers.start)?.reply,
      body: <Choices tall label={line} name="start" choices={starts} value={answers.start} say={say} onPick={(start) => pick({ start })} />,
    },
    promise: {
      value: "nothing",
      body: (
        <ul className="mx-auto w-full max-w-[425px] px-2 pt-[9px] min-[700px]:px-0 min-[700px]:pt-[17.5px] min-[700px]:pb-[15px]">
          {promises.map((promise) => (
            <li key={promise.title} className="flex gap-3 border-b-2 border-line/50 px-3 py-3 last:border-0 min-[700px]:gap-4 min-[700px]:px-4 min-[700px]:py-8">
              <span className="grid size-12 shrink-0 place-items-center min-[700px]:size-16 min-[700px]:[&>svg]:size-11">{promise.art}</span>
              <div>
                <h2 className="text-[17px] leading-6 font-bold min-[700px]:text-[19px] min-[700px]:leading-7">{say(promise.title)}</h2>
                <p className="text-[15px] leading-6 text-ink-2 min-[700px]:mt-2 min-[700px]:text-[17px]">{say(promise.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      ),
    },
  }

  const question = questions[step]
  const reply = picks > 0 && question?.reply ? say(question.reply) : undefined
  const place = leaving ?? step
  const pose = showOff
    ? "tada"
    : step === "hello"
      ? "wave"
      : step === "ready" && !leaving
        ? "cheer"
        : step === "done" && !leaving
          ? "cheer"
          : step === "saving" && !problem
            ? "pack"
            : "ask"
  const at = COUNTED.indexOf(step)
  const heading = (
    <h1 ref={title} tabIndex={-1} className="sr-only">
      {line}
    </h1>
  )

  const shell = cn(
    look,
    "bg-page text-[17px] leading-6 tracking-[-0.01em] text-ink [-webkit-tap-highlight-color:transparent] rtl:[--turn:-1]",
    back ? "[--way:calc(var(--turn,1)*-1)]" : "[--way:var(--turn,1)]",
    still && "chunky-still"
  )
  const motion = (
    <style href="chunky-onboarding" precedence="default">
      {MOTION}
    </style>
  )

  if (step === "subject") {
    return (
      <div ref={root} data-density="comfortable" className={cn(shell, "min-h-dvh", leaving && "chunky-hide", className)}>
        {motion}
        <header className="mx-auto flex h-[72px] w-full max-w-[1036px] items-center justify-center px-6 min-[1100px]:justify-between">
          <a href={homeHref} className={cn("flex items-center gap-2.5 rounded-[8px] text-[32px] leading-none font-extrabold tracking-[-0.03em]", ring)}>
            {logo}
            {appName}
          </a>
          {languages && (
            <div className="relative flex items-center text-[15px] font-bold tracking-[0.8px] text-ink-2 uppercase max-[1099px]:hidden">
              <select
                aria-label="Site language"
                value={language}
                onChange={(event) => onLanguageChange?.(event.target.value)}
                className={cn("cursor-pointer appearance-none rounded-[8px] bg-transparent py-1 pe-6 uppercase [&>option]:bg-page [&>option]:text-ink", ring)}
              >
                {languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {`Site language: ${l.label}`}
                  </option>
                ))}
              </select>
              <ChevronDownIcon play="none" className="pointer-events-none absolute end-0 size-4" />
            </div>
          )}
        </header>
        <main className="px-6 pt-[42px] pb-16 min-[1100px]:pt-[68px]">
          <h1 ref={title} tabIndex={-1} className="text-center text-[32px] leading-10 font-bold outline-none">
            {line}
          </h1>
          {/* It stays at the top, so it can be read next to a tile further down. */}
          <div role="alert" className={cn("-mx-6 mt-1 -mb-2 flex min-h-10 items-center justify-center gap-2 bg-page px-6 py-2 font-bold text-danger-ink", problem && "sticky top-0 z-10")}>
            {problem && (
              <>
                <TriangleAlertIcon play="none" variant="solid" className="size-5 shrink-0" />
                {problem}
              </>
            )}
          </div>
          {opening ? (
            <div data-opening tabIndex={-1} className="mt-[72px] outline-none">
              <Dots label="Opening your course" className="[&>i]:size-[18px]" />
            </div>
          ) : (
            <ul className="mx-auto mt-12 grid w-full max-w-[860px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 min-[700px]:gap-x-[19px] min-[700px]:gap-y-6 max-[699px]:px-1 min-[700px]:max-[860px]:px-[10px] min-[1100px]:w-[839px] min-[1100px]:grid-cols-4 min-[1100px]:gap-x-[13px]">
              {subjects.map((s) => (
                <li key={s.value}>
                  <button
                    type="button"
                    aria-pressed={answers.subject === s.value}
                    onClick={() => chooseSubject(s.value)}
                    className={cn(
                      "group relative flex h-[217px] w-full cursor-pointer flex-col items-center justify-center rounded-[16px] border-2 border-b-4 border-line px-3 pt-[25px] select-none hover:bg-hover active:translate-y-0.5 active:border-b-2 active:mb-0.5 active:h-[215px]",
                      "aria-pressed:border-(--pick-edge) aria-pressed:bg-(--pick) aria-pressed:text-(--pick-ink)",
                      ring
                    )}
                  >
                    <Tick />
                    {s.art}
                    <span className="mt-[27px] leading-5 font-bold text-balance">{s.label}</span>
                    {s.detail && (
                      <span lang={s.lang} className="mt-[5px] leading-5 text-ink-2 in-aria-pressed:text-(--pick-ink)">
                        {s.detail}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    )
  }

  const onStage = !question
  const guide = (
    <div
      aria-hidden
      className={cn(
        "chunky-guide pointer-events-none absolute z-10",
        questions[place]
          ? "start-[39px] top-[75px] w-[95px] min-[700px]:start-[47px] min-[700px]:top-[99px] min-[1084px]:start-[calc(50%-495px)]"
          : "start-[calc(50%-75px)] top-[calc(50%-35px)] w-[150px] min-[700px]:top-[calc(50%-8px)]"
      )}
    >
      <Guide pose={pose} nods={picks} />
    </div>
  )
  const backTo: ChunkyOnboardingStep | null = step === "saving" ? (problem ? "start" : null) : step === "done" ? null : ORDER[ORDER.indexOf(step) - 1]
  /* Off, but still focusable while a page leaves, so the focus is not lost on the way. */
  const turning = Boolean(leaving) || showOff
  const unready = question ? question.value === null : step === "saving" && !problem
  const cannot = turning || unready

  return (
    <div ref={root} data-density="comfortable" className={cn(shell, "relative flex h-dvh min-h-[540px] flex-col overflow-hidden", className)}>
      {motion}
      <form
        className="flex min-h-0 flex-1 flex-col"
        noValidate
        onSubmit={next}
        onKeyDown={(event) => {
          /* The title has the focus on a new page, so Enter goes on from there too. */
          if (event.key === "Enter" && event.target === title.current) event.currentTarget.requestSubmit()
        }}
      >
        <main className="relative flex min-h-0 flex-1 flex-col">
          {guide}
          <div className={cn("relative z-10 shrink-0", !onStage && "border-b-2", scrolled ? "border-line" : "border-transparent")}>
            <div className={cn(area, "flex h-[35px] items-end gap-4 min-[700px]:h-[59px]")}>
              {backTo && (
                <button
                  type="button"
                  aria-label="Back"
                  aria-disabled={pending || turning || undefined}
                  onClick={() => !pending && !turning && go(backTo)}
                  className={cn("relative grid size-[18px] shrink-0 cursor-pointer place-items-center rounded-[4px] text-edge before:absolute before:-inset-3 hover:text-ink", ring)}
                >
                  <ArrowLeftIcon className="-m-0.5 size-[22px] rtl:-scale-x-100" />
                </button>
              )}
              {!onStage && (
                <div
                  role="progressbar"
                  aria-label="Setup"
                  aria-valuemin={0}
                  aria-valuemax={COUNTED.length}
                  aria-valuenow={at + 1}
                  aria-valuetext={`Step ${at + 1} of ${COUNTED.length}`}
                  className="mb-px h-4 flex-1 rounded-full bg-(--line)"
                >
                  <div className="relative h-full rounded-full bg-brand transition-[width] duration-400 ease-[ease] motion-reduce:transition-none" style={{ width: `${10 + at * 12.83}%` }}>
                    <span className="absolute inset-x-2 top-1 h-[3px] rounded-full bg-(--c-white)/30" />
                  </div>
                </div>
              )}
            </div>
            {!onStage && (
              <div className={cn(area, "mt-[39px]")}>
                <div className="flex min-h-[105px] items-center ps-[140px]">
                  {heading}
                  <Bubble key={reply ?? step} text={reply ?? line} side leaving={Boolean(leaving)} />
                </div>
                <div className="h-5" />
              </div>
            )}
          </div>
          {question ? (
            <div
              key={step}
              className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4 [scrollbar-width:thin] min-[700px]:px-14"
              onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
            >
              {/* A third of the room above the answers and two thirds under them. */}
              <div className="min-h-3 flex-1" />
              <div className={cn("w-full shrink-0", leaving ? "chunky-out" : moved && "chunky-in")} inert={Boolean(leaving)}>
                {question.body}
              </div>
              <div className="flex-[2_0_20px]" />
            </div>
          ) : (
            <div className={cn("absolute inset-x-0 bottom-[calc(50%+58px)] z-20 flex justify-center px-4", step === "saving" || step === "done" ? "min-[700px]:bottom-[calc(50%+36px)]" : "min-[700px]:bottom-[calc(50%+30px)]")}>
              {heading}
              {!showOff && <Bubble key={step} text={line} leaving={Boolean(leaving)} />}
            </div>
          )}
          <p aria-live="polite" className="sr-only">
            {reply?.replaceAll("*", "")}
          </p>
        </main>
        <footer className="shrink-0 border-t-2 border-line pt-5 pb-5 min-[700px]:min-h-[148px] min-[700px]:pt-12">
          <div className="mx-auto flex w-full max-w-[1140px] items-center justify-end gap-x-6 gap-y-3 px-4 max-[699px]:flex-col max-[699px]:items-stretch min-[700px]:px-6">
            <div role="alert" className="flex items-center gap-3 font-bold text-danger-ink empty:hidden min-[700px]:me-auto min-[700px]:ms-[28px]">
              {problem && (
                <>
                  <TriangleAlertIcon play="none" variant="solid" className="size-6 shrink-0" />
                  {problem}
                </>
              )}
            </div>
            <button
              type="submit"
              disabled={unready}
              aria-disabled={turning || undefined}
              data-again={(step === "saving" && !unready) || undefined}
              aria-busy={pending || undefined}
              className={cn(
                "mb-1 grid h-[46px] shrink-0 cursor-pointer place-items-center rounded-[16px] bg-(--face) px-[41.5px] text-[15px] font-bold tracking-[0.8px] text-(--on-face) uppercase shadow-[0_4px_0_var(--lip)] select-none hover:brightness-105 active:translate-y-1 active:shadow-none max-[699px]:w-full min-[700px]:min-w-[159px]",
                "disabled:pointer-events-none disabled:translate-y-1 disabled:bg-(--off) disabled:text-(--off-ink) disabled:shadow-none",
                "aria-disabled:pointer-events-none aria-disabled:translate-y-1 aria-disabled:bg-(--off) aria-disabled:text-(--off-ink) aria-disabled:shadow-none",
                ring
              )}
            >
              {pending ? <Dots label="Saving" /> : step === "done" ? "Start my first lesson" : step === "saving" && problem ? "Try again" : "Continue"}
            </button>
          </div>
        </footer>
      </form>
    </div>
  )
}

/** True while the screen is scrolled away, so nothing keeps moving there. A hidden tab stops by itself. */
function useOutOfView(ref: React.RefObject<HTMLElement | null>) {
  const [out, setOut] = React.useState(false)
  React.useEffect(() => {
    if (!ref.current) return
    const seen = new IntersectionObserver(([entry]) => setOut(!entry.isIntersecting))
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [ref])
  return out
}

/* ---- Parts ---- */

/** What the guide says. The box opens first, then its letters land one by one. */
function Bubble({ text, side = false, leaving }: { text: string; side?: boolean; leaving: boolean }) {
  /* "a *b* c" to words, each with its letters and whether it is coloured. */
  const letters = text.split("*").flatMap((part, n) => Array.from(part, (letter) => ({ letter, marked: n % 2 === 1 })))
  return (
    <div
      aria-hidden
      className={cn(
        "relative rounded-[12px] border-2 border-line bg-page px-4 py-3 text-[20px] leading-6",
        side ? "chunky-pop origin-left max-[699px]:max-w-[min(192px,100%)] rtl:origin-right" : "chunky-pop max-w-[280px] origin-bottom",
        leaving && "chunky-hide"
      )}
    >
      <svg
        viewBox="0 0 20 20"
        className={cn("absolute size-5 overflow-visible", side ? "top-1/2 -start-[18px] -mt-2 rtl:-scale-x-100" : "top-full start-1/2 -mt-0.5")}
      >
        <path d={side ? "M18 2 3.4 12.2C1.2 13.8 1.8 15 4 15H18" : "M4.5 2V14.2C4.5 16.6 6.2 17 7.8 15.2L18 2"} className="fill-page stroke-line" strokeWidth={2} strokeLinejoin="round" />
        {/* Hides the line of the box where the tail begins. */}
        <path d={side ? "M19 2.4V14" : "M5.5 1H17.4"} className="stroke-page" strokeWidth={2.4} />
      </svg>
      <span className="chunky-type">
        {letters.map(({ letter, marked }, n) => (
          <span key={n} className={marked ? "font-bold text-(--mark)" : undefined} style={{ "--n": n } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </div>
  )
}

function Dots({ label, className }: { label: string; className?: string }) {
  return (
    <span role="status" className={cn("chunky-dots flex items-center justify-center gap-1.5", className)}>
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((n) => (
        <i key={n} aria-hidden className="size-2 rounded-full bg-current" style={{ animationDelay: `${n * 400 - 1200}ms` }} />
      ))}
    </span>
  )
}

/** On the corner of the chosen answer, so the colour is not all that tells. */
function Tick() {
  return (
    <span aria-hidden className="chunky-pop absolute -top-[11px] -end-[11px] hidden size-6 place-items-center rounded-full border-2 border-page bg-(--pick-edge) text-page group-has-checked:grid group-aria-pressed:grid">
      <CheckIcon play="none" className="size-3.5" />
    </span>
  )
}

/** One question. They are real radio buttons, so the arrow keys pick and Enter goes on. */
function Choices({
  label,
  name,
  choices,
  value,
  columns = false,
  tall = false,
  say,
  onPick,
}: {
  label: string
  name: string
  choices: (ChunkyChoice & { side?: string })[]
  value: string | null
  columns?: boolean
  tall?: boolean
  say: (text: string) => string
  onPick: (value: string) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("mx-auto grid w-full gap-y-[14px] pb-0.5 min-[1000px]:gap-y-[18px]", columns ? "max-w-[744px] gap-x-4 min-[700px]:grid-cols-2" : "min-[700px]:max-w-[484px]")}
    >
      {choices.map((choice) => (
        <label
          key={choice.value}
          className={cn(block, "flex cursor-pointer items-center gap-4 px-4 font-bold", tall ? "min-h-[132px] py-3" : columns ? "min-h-[60px] py-1.5 min-[700px]:min-h-[76px]" : "min-h-[60px] py-1.5")}
        >
          <input type="radio" name={name} value={choice.value} checked={value === choice.value} onChange={() => onPick(choice.value)} className="sr-only" />
          <Tick />
          {choice.art && <span className={cn("grid shrink-0 place-items-center", tall ? "w-16 min-[360px]:w-20" : "w-10")}>{choice.art}</span>}
          <span className="relative top-px min-w-0 flex-1">
            {say(choice.label)}
            {choice.detail && <span className="mt-1 block font-normal text-ink-2 group-has-checked:text-(--pick-ink)">{say(choice.detail)}</span>}
          </span>
          {choice.side && <span className="font-normal">{choice.side}</span>}
        </label>
      ))}
    </div>
  )
}

/** Drawn like the box a browser opens next, so its question is no surprise. */
function Reminder({ appName, label, value, onPick }: { appName: string; label: string; value: boolean | null; onPick: (on: boolean) => void }) {
  return (
    <div className="mx-auto w-full max-w-[448px] min-[700px]:pt-[30px]">
      <div className="rounded-[8px] border-2 border-line px-[25px] pt-[25px] pb-6 shadow-[3px_3px_3px_2px_color-mix(in_srgb,var(--line)_30%,transparent)]">
        <p className="relative top-px text-[20px] leading-5">{appName} would like to</p>
        <p className="mt-3 flex items-center gap-2 text-[16px] leading-5">
          <BellIcon play="none" variant="solid" className="size-5" />
          Send you one reminder a day
        </p>
        <div role="radiogroup" aria-label={label} className="mt-[22px] flex justify-end gap-3">
          {[false, true].map((on) => (
            <label key={String(on)} className={cn(block, "grid h-[47.5px] min-w-[97.5px] cursor-pointer place-items-center rounded-[8px] px-3 shadow-none has-checked:shadow-none font-bold tracking-[0.5px] uppercase", on ? "text-(--pick-ink)" : "text-ink-2")}>
              <input type="radio" name="reminders" value={on ? "on" : "off"} checked={value === on} onChange={() => onPick(on)} className="sr-only" />
              <Tick />
              {on ? "Allow" : "Not now"}
            </label>
          ))}
        </div>
      </div>
      <div aria-hidden className="mt-[14.5px] flex justify-end pe-[67px] text-(--pick-edge)">
        <svg viewBox="0 0 18 26" className="chunky-point h-[26px] w-[18px]">
          <path d="M9 24.5V2.5M1.5 10 9 2l7.5 8" className="fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/** How much they know, as a flower with a petal for each level. */
function Petals({ of, on }: { of: number; on: number }) {
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden className="size-9">
      {Array.from({ length: of }, (_, n) => (
        <ellipse key={n} cy="-11" rx={Math.min(8, 28 / of)} ry="8" transform={`rotate(${(n * 360) / of + 180 / of})`} className={n < on ? "fill-(--c-violet)" : "fill-(--c-lilac)/50 dark:fill-(--c-lilac)/20"} />
      ))}
      <circle r="4.5" className="fill-(--c-amber)" />
    </svg>
  )
}

/* ---- The guide, a small axolotl. Drawn on 150 by 163. ---- */

type Pose = "wave" | "cheer" | "tada" | "ask" | "pack"

/** How far each arm turns, in degrees, from hanging down. */
const ARMS: Record<Pose, [number, number]> = { wave: [4, -92], cheer: [88, -88], tada: [70, -70], ask: [8, -34], pack: [-34, 34] }

/** The pile it carries while your app saves: where each book starts, its width and its colour. */
const BOOKS: [number, number, string][] = [
  [42, 66, "fill-(--c-deep)"],
  [47, 58, "fill-(--c-amber)"],
  [44, 60, "fill-(--c-green)"],
]

const SPARKS = [
  [6, 26],
  [142, 18],
  [-6, 88],
  [156, 74],
  [132, 112],
]

/** Where each piece of paper flies, and its colour. */
const BURST: [number, number, number, string][] = [
  [-86, -34, 120, "fill-(--c-violet)"],
  [-72, -66, -90, "fill-(--c-amber)"],
  [-52, -88, 160, "fill-(--c-blue)"],
  [-30, -104, -140, "fill-(--c-violet)"],
  [-8, -92, 80, "fill-(--c-amber)"],
  [12, -106, -60, "fill-(--gill)"],
  [36, -96, 150, "fill-(--c-amber)"],
  [58, -78, -120, "fill-(--c-blue)"],
  [78, -58, 90, "fill-(--gill)"],
  [90, -26, -150, "fill-(--c-violet)"],
  [-60, -40, 60, "fill-(--gill)"],
  [-34, -66, -70, "fill-(--c-blue)"],
  [30, -68, 110, "fill-(--c-blue)"],
  [62, -36, -100, "fill-(--c-amber)"],
]

function Guide({ pose, nods }: { pose: Pose; nods: number }) {
  const [left, right] = ARMS[pose]
  const glad = pose === "cheer" || pose === "tada"
  const holds = pose === "ask" || pose === "tada"
  const turn = (degrees: number, origin: string) => ({ rotate: `${degrees}deg`, transformOrigin: origin }) as React.CSSProperties
  /* The arms are the same drawing, mirrored. */
  const arm = "M42 101 25 123"
  const gills = (
    <>
      <path d="M31 40C18 38 6 30 1 19C-1 13 6 9 11 13C18 21 28 27 38 29Z" />
      <path d="M25 54C12 56 -1 53 -9 46C-14 41-9 34-3 36C6 41 17 43 27 42Z" />
      <path d="M28 66C18 74 7 77-3 74C-9 71-6 63 0 63C9 64 19 60 26 54Z" />
    </>
  )
  return (
    <svg viewBox="0 0 150 163" className="block w-full overflow-visible rtl:-scale-x-100" data-pose={pose}>
      <ellipse cx="78" cy="153" rx="54" ry="8" className="fill-(--ground)" />
      {/* A new key on each pick starts the nod again. */}
      <g key={nods} className={nods > 0 ? "chunky-nod" : undefined}>
        <g className="chunky-body">
          <g className="chunky-breathe">
            <path d="M104 140C126 147 146 136 146 118C146 105 131 103 130 114C129 122 118 122 108 114Z" className="fill-(--gill)" />
            <path d="M104 138C122 143 138 134 138 119C138 112 131 112 131 118C129 126 118 126 106 118Z" className="fill-(--skin-2)" />
            <g className="fill-(--gill)">
              <g className="chunky-sway" style={{ transformOrigin: "30px 48px" }}>
                {gills}
              </g>
              <g transform="translate(150 0) scale(-1 1)">
                <g className="chunky-sway" style={{ transformOrigin: "30px 48px" }}>
                  {gills}
                </g>
              </g>
            </g>
            <ellipse cx="55" cy="146" rx="13" ry="8.5" className="fill-(--skin-2)" />
            <ellipse cx="95" cy="146" rx="13" ry="8.5" className="fill-(--skin-2)" />
            <path
              d="M75 9C113 9 134 28 134 55C134 73 125 85 114 91C118 100 120 111 118 122C115 139 97 147 75 147C53 147 35 139 32 122C30 111 32 100 36 91C25 85 16 73 16 55C16 28 37 9 75 9Z"
              className="fill-(--skin)"
            />
            <path d="M75 101C93 101 102 112 102 124C102 138 90 144 75 144C60 144 48 138 48 124C48 112 57 101 75 101Z" className="fill-(--belly)" />
            <g className="fill-(--gill) opacity-55">
              <circle cx="62" cy="22" r="3" />
              <circle cx="75" cy="17.5" r="2.4" />
              <circle cx="87" cy="23" r="3.2" />
            </g>
            <ellipse cx="35" cy="73" rx="8" ry="5.5" className="fill-(--gill) opacity-45" />
            <ellipse cx="115" cy="73" rx="8" ry="5.5" className="fill-(--gill) opacity-45" />
            <g className={cn("chunky-open", glad && "opacity-0")}>
              <g className="chunky-gaze">
                <g className="chunky-eyes">
                  <ellipse cx="48" cy="55" rx="10" ry="13" className="fill-(--eye)" />
                  <ellipse cx="102" cy="55" rx="10" ry="13" className="fill-(--eye)" />
                  <g className="fill-(--c-white)">
                    <circle cx="51.5" cy="49.5" r="4" />
                    <circle cx="105.5" cy="49.5" r="4" />
                    <circle cx="45" cy="61" r="2" />
                    <circle cx="99" cy="61" r="2" />
                  </g>
                </g>
              </g>
              <path d="M65 69C68.5 75 81.5 75 85 69" className="fill-none stroke-(--eye)" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <g className={cn("chunky-glad", !glad && "opacity-0")}>
              <path d="M38 59C41 47 55 47 58 59M92 59C95 47 109 47 112 59" className="fill-none stroke-(--eye)" strokeWidth="5" strokeLinecap="round" />
              <path d="M62 66H88C89 66 90 67 89.7 68.5C88 77 82 81.5 75 81.5C68 81.5 62 77 60.3 68.5C60 67 61 66 62 66Z" className="fill-(--eye)" />
              <path d="M67 77C69 73.5 81 73.5 83 77C80.5 80 78 81.5 75 81.5C72 81.5 69.5 80 67 77Z" className="fill-(--c-red)" />
            </g>
            {pose === "pack" && (
              <g>
                {BOOKS.map(([x, width, colour], n) => (
                  <g key={n} className="chunky-book" style={{ "--n": n, transformOrigin: "75px 130px" } as React.CSSProperties}>
                    <rect x={x} y={129 - n * 12} width={width} height="11.5" rx="2.5" className={colour} />
                    <path d={`M${x + 7} ${129 - n * 12}v11.5M${x + width - 7} ${129 - n * 12}v11.5`} className="stroke-(--c-white)/70" strokeWidth="2.5" />
                  </g>
                ))}
              </g>
            )}
            <g style={turn(left, "42px 101px")}>
              <path d={arm} className="stroke-(--skin-2)" strokeWidth="17" strokeLinecap="round" />
            </g>
            <g style={turn(right, "108px 101px")}>
              <g className={holds ? undefined : "opacity-0"} style={turn(-right + (pose === "ask" ? 38 : 16), "125px 123px")}>
                <g className="chunky-mic" style={{ transformOrigin: "125px 123px" }}>
                  <path d="M120.5 106H129.5L127.5 139C127.4 141 122.6 141 122.5 139Z" className="fill-(--c-violet)" />
                  <circle cx="125" cy="97" r="11" className="fill-(--c-dark)" />
                  <path d="M116 92C121 95 129 95 134 92M114.3 98.5C121 102 129 102 135.7 98.5" className="fill-none stroke-(--c-soft)/45" strokeWidth="1.8" />
                  <rect x="117" y="104.5" width="16" height="5" rx="2.5" className="fill-(--c-amber)" />
                </g>
              </g>
              <g className="chunky-hand" style={{ transformOrigin: "108px 101px" }}>
                <path d={arm} transform="translate(150 0) scale(-1 1)" className="stroke-(--skin-2)" strokeWidth="17" strokeLinecap="round" />
              </g>
            </g>
          </g>
        </g>
      </g>
      {(pose === "tada" || (pose === "ask" && nods > 0)) && (
        <g key={`${pose}-${nods}`} className="fill-(--c-amber)">
          {SPARKS.map(([x, y], n) => (
            <path key={n} d="M0-8C1-2 2-1 8 0C2 1 1 2 0 8C-1 2-2 1-8 0C-2-1-1-2 0-8Z" className="chunky-spark" style={{ "--n": n, translate: `${x}px ${y}px` } as React.CSSProperties} />
          ))}
        </g>
      )}
      {pose === "cheer" &&
        BURST.map(([x, y, turned, colour], n) => (
          <rect key={n} x="71" y="42" width="9" height="9" rx="1.5" className={cn("chunky-burst", colour)} style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${turned}deg`, transformOrigin: "75px 46px" } as React.CSSProperties} />
        ))}
    </svg>
  )
}

/* ---- Small drawings, in the --c- colours above ---- */

const FILL = {
  red: "fill-(--c-red)",
  amber: "fill-(--c-amber)",
  orange: "fill-(--c-orange)",
  blue: "fill-(--c-blue)",
  deep: "fill-(--c-deep)",
  green: "fill-(--c-green)",
  violet: "fill-(--c-violet)",
  dark: "fill-(--c-dark)",
  soft: "fill-(--c-soft)",
}

/** A tile of 80 by 60 with stripes, across or down, and one sign on it. */
function Flag({ stripes, down = false, sign }: { stripes: (keyof typeof FILL)[]; down?: boolean; sign?: "disc" | "cross" | "chess" | "math" | "music" }) {
  const size = (down ? 80 : 60) / stripes.length
  return (
    <span className="block h-[60px] w-20 shrink-0 overflow-hidden rounded-[12px]">
      <svg viewBox="0 0 80 60" aria-hidden className="size-full">
        {stripes.map((colour, n) => (
          <rect key={n} {...(down ? { x: n * size, y: 0, width: size + 0.5, height: 60 } : { x: 0, y: n * size, width: 80, height: size + 0.5 })} className={FILL[colour]} />
        ))}
        {sign === "disc" && <circle cx="40" cy="30" r="16" className="fill-(--c-red)" />}
        {sign === "cross" && <path d="M23 0H34V24H80V35H34V60H23V35H0V24H23Z" className="fill-(--c-amber)" />}
        {sign === "chess" && <path d="M40 11C45 11 48.5 14.5 48.5 19C48.5 21.5 47.5 23.5 46 25H50V30H45.5C46 36 48 40 52 43V49H28V43C32 40 34 36 34.5 30H30V25H34C32.5 23.5 31.5 21.5 31.5 19C31.5 14.5 35 11 40 11Z" className="fill-(--c-white)" />}
        {sign === "math" && <path d="M27 30H53M40 17V17.1M40 42.9V43" className="stroke-(--c-white)" strokeWidth="7" strokeLinecap="round" />}
        {sign === "music" && <path d="M33 43V18L53 13V38M33 43A5.5 5 0 1 1 22 43 5.5 5 0 0 1 33 43ZM53 38A5.5 5 0 1 1 42 38 5.5 5 0 0 1 53 38Z" className="fill-(--c-white) stroke-(--c-white) [fill-rule:evenodd]" strokeWidth="4" strokeLinejoin="round" />}
      </svg>
    </span>
  )
}

const DRAWINGS = {
  people: (
    <>
      <path d="M1 38C1 28 6 24 13 24C20 24 24 28 24 38Z" className="fill-(--c-red)" />
      <circle cx="13" cy="11" r="10" className="fill-(--c-dark)" />
      <circle cx="13" cy="15" r="7" className="fill-(--c-brown)" />
      <path d="M17 38C17 31 21 28 28 28C35 28 39 31 39 38Z" className="fill-(--c-blue)" />
      <path d="M18.5 28V19C18.5 13 22 9.5 28 9.5C34 9.5 37.5 13 37.5 19V28Z" className="fill-(--c-orange)" />
      <circle cx="28" cy="21.5" r="7" className="fill-(--c-peach)" />
      <path d="M20.5 20C24 19.5 27 17.5 28.5 15C30 17.5 32.5 19.5 35.5 20C35.5 15 32.5 12.5 28 12.5C23.5 12.5 20.5 15 20.5 20Z" className="fill-(--c-orange)" />
    </>
  ),
  search: (
    <>
      <path d="M26 26 35 35" className="stroke-(--c-dark)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="17" cy="17" r="12" className="fill-(--c-sky) stroke-(--c-blue)" strokeWidth="5" />
      <path d="M11.5 16C12 13 14 11.5 17 11" className="fill-none stroke-(--c-white)" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="12" width="36" height="24" rx="5" className="fill-(--c-dark)" />
      <path d="M3 5.5 36 2.5C37 2.5 37.5 3 37.5 4L38 9 3.5 12 3 7Z" className="fill-(--c-red)" />
      <path d="M11 5 15 11M20 4 24 10M29 3.3 33 9.3" className="stroke-(--c-white)" strokeWidth="3" />
      <path d="M17 18.5V29.5L26.5 24Z" className="fill-(--c-amber) stroke-(--c-amber)" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <>
      <rect x="9" y="2" width="22" height="36" rx="5" className="fill-(--c-dark)" />
      <rect x="12" y="6" width="16" height="26" rx="2" className="fill-(--c-sky)" />
      <path d="M20 26C14 22 14 15.5 17.5 15.5C19 15.5 20 17 20 17C20 17 21 15.5 22.5 15.5C26 15.5 26 22 20 26Z" className="fill-(--c-red)" />
      <circle cx="20" cy="35" r="1.5" className="fill-(--c-white)" />
    </>
  ),
  news: (
    <>
      <path d="M30 12H36C37 12 38 13 38 14V32C38 35 36 36 34 36H28Z" className="fill-(--ink-3)" />
      <path d="M5 5H29C30.5 5 31 6 31 7V32C31 34.5 32 36 34 36H7C4 36 3 34 3 32V7C3 6 3.5 5 5 5Z" className="fill-(--c-soft) stroke-(--ink-3)" strokeWidth="2" />
      <rect x="7.5" y="10" width="19" height="6" rx="1" className="fill-(--c-red)" />
      <path d="M8 21H16M8 26H16M8 31H16" className="stroke-(--ink-3)" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="19.5" y="20" width="7" height="12" rx="1" className="fill-(--c-blue)" />
    </>
  ),
  tv: (
    <>
      <path d="M13 3 20 10 28 2" className="fill-none stroke-(--ink-3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 33 7 38M30 33 33 38" className="stroke-(--c-orange)" strokeWidth="3" strokeLinecap="round" />
      <rect x="2" y="10" width="36" height="25" rx="6" className="fill-(--c-orange)" />
      <rect x="6" y="14" width="22" height="17" rx="4" className="fill-(--c-dark)" />
      <path d="M10 21C11 18.5 12.5 17.5 15 17.5" className="fill-none stroke-(--c-sky)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="33" cy="18.5" r="2" className="fill-(--c-white)" />
      <circle cx="33" cy="25" r="2" className="fill-(--c-white)" />
    </>
  ),
  headphones: (
    <>
      <path d="M6 25V20C6 11 12 5 20 5C28 5 34 11 34 20V25" className="fill-none stroke-(--c-violet)" strokeWidth="5" />
      <rect x="2" y="21" width="11" height="16" rx="5" className="fill-(--c-red)" />
      <rect x="27" y="21" width="11" height="16" rx="5" className="fill-(--c-red)" />
    </>
  ),
  gift: (
    <>
      <path d="M20 11C13 11 9 3 14 3C18 3 20 11 20 11C20 11 22 3 26 3C31 3 27 11 20 11Z" className="fill-none stroke-(--c-red)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M6 17H34V33C34 35.5 32.5 37 30 37H10C7.5 37 6 35.5 6 33Z" className="fill-(--c-green)" />
      <rect x="3" y="11" width="34" height="9" rx="3" className="fill-(--c-blue)" />
      <path d="M17 11H23V37H17Z" className="fill-(--c-red)" />
    </>
  ),
  backpack: (
    <>
      <path d="M15 7V6C15 1.5 25 1.5 25 6V7" className="fill-none stroke-(--c-dark)" strokeWidth="3" />
      <rect x="3" y="20" width="34" height="13" rx="4" className="fill-(--c-orange)" />
      <path d="M7 18C7 10 12 6 20 6C28 6 33 10 33 18V33C33 35.5 31.5 37 29 37H11C8.5 37 7 35.5 7 33Z" className="fill-(--c-red)" />
      <path d="M13 15H27" className="stroke-(--c-white)" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="12" y="21" width="16" height="11" rx="3" className="fill-(--c-amber)" />
      <path d="M20 21V25.5" className="stroke-(--c-dark)" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  bulb: (
    <>
      <path d="M20 2C11.5 2 6 8 6 15.5C6 21 9 24 11.5 27C12.5 28.2 13 29 13 30H27C27 29 27.5 28.2 28.5 27C31 24 34 21 34 15.5C34 8 28.5 2 20 2Z" className="fill-(--c-amber)" />
      <path d="M11.5 15C11.5 11 14 8 18 7.5" className="fill-none stroke-(--c-white)" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M16 30V21L20 24 24 21V30" className="fill-none stroke-(--c-orange)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M13 30H27V34C27 37 24 38.5 20 38.5C16 38.5 13 37 13 34Z" className="fill-(--c-dark)" />
    </>
  ),
  balloon: (
    <>
      <path d="M14 26C14 31 20 31 20 38M27 21C27 28 21 30 20 38" className="fill-none stroke-(--ink-3)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M27 1.5C33 1.5 37 6 37 11.5C37 17 32 21.5 27 21.5C22 21.5 18 17 18 11.5C18 6 21 1.5 27 1.5Z" className="fill-(--c-blue)" />
      <path d="M14 5.5C20 5.5 24.5 10 24.5 15.5C24.5 21.5 19 26.5 14 26.5C9 26.5 3.5 21.5 3.5 15.5C3.5 10 8 5.5 14 5.5Z" className="fill-(--c-red)" />
      <path d="M8 15C8 12 10 10 12.5 9.8" className="fill-none stroke-(--c-white)" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  map: (
    <>
      <path d="M2 13 14 9V34L2 38Z" className="fill-(--c-green)" />
      <path d="M14 9 26 13V38L14 34Z" className="fill-(--c-sky)" />
      <path d="M26 13 38 9V34L26 38Z" className="fill-(--c-green)" />
      <path d="M6 30C10 24 16 31 21 26" className="fill-none stroke-(--c-white)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 4.5" />
      <path d="M27 1C32 1 35.5 4.6 35.5 9.3C35.5 15 30 18 27 24C24 18 18.5 15 18.5 9.3C18.5 4.6 22 1 27 1Z" className="fill-(--c-red)" />
      <circle cx="27" cy="9.5" r="3.2" className="fill-(--c-white)" />
    </>
  ),
  laptop: (
    <>
      <rect x="6" y="6" width="28" height="22" rx="3.5" className="fill-(--c-dark)" />
      <rect x="9" y="9" width="22" height="16" rx="1.5" className="fill-(--c-white)" />
      <path d="M12.5 21.5 17.5 16.5 21.5 19 27.5 12.5" className="fill-none stroke-(--c-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 29H38C38 32.5 36 34 33.5 34H6.5C4 34 2 32.5 2 29Z" className="fill-(--c-violet)" />
    </>
  ),
  megaphone: (
    <>
      <path d="M10 23H18L20 33.5C20.4 36.5 13.2 36.5 12.6 33.5Z" className="fill-(--c-dark)" />
      <path d="M7 13H15L28 5V33L15 25H7C4 25 2 22.5 2 19C2 15.5 4 13 7 13Z" className="fill-(--c-red)" />
      <path d="M15 13V25H7C4 25 2 22.5 2 19C2 15.5 4 13 7 13Z" className="fill-(--c-white) stroke-(--c-red)" strokeWidth="2" />
      <rect x="26" y="3.5" width="5" height="31" rx="2.5" className="fill-(--c-orange)" />
      <path d="M35 13.5C37.5 17 37.5 21 35 24.5" className="fill-none stroke-(--c-amber)" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  books: (
    <>
      <rect x="4" y="27" width="32" height="10" rx="2.5" className="fill-(--c-green)" />
      <rect x="7" y="16.5" width="27" height="10" rx="2.5" className="fill-(--c-amber)" />
      <path d="M9 5.5 32 2.5C33.5 2.3 34.4 3 34.6 4.4L35.3 9.8C35.5 11.2 34.8 12.2 33.4 12.4L10.4 15.4C9 15.6 8 14.8 7.8 13.4L7.1 8C6.9 6.6 7.6 5.7 9 5.5Z" className="fill-(--c-deep)" />
      <path d="M10 27V37M30 27V37M13 16.5V26.5M28 16.5V26.5M12.6 5 13.9 15M29.2 2.9 30.5 12.8" className="stroke-(--c-white)" strokeWidth="2.4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="6" width="34" height="31" rx="6" className="fill-(--c-soft)" />
      <path d="M9 6H31C35 6 37 8 37 12V15H3V12C3 8 5 6 9 6Z" className="fill-(--c-violet)" />
      <path d="M12 3V9M28 3V9" className="stroke-(--c-dark)" strokeWidth="3" strokeLinecap="round" />
      <path d="M13 26 18 31 27.5 20.5" className="fill-none stroke-(--c-green)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  stairs: (
    <>
      <path d="M2 38V31C2 30 3 29 4 29H12V22C12 21 13 20 14 20H23V13C23 12 24 11 25 11H36C37 11 38 12 38 13V38Z" className="fill-(--c-amber)" />
      <path d="M2 31C2 30 3 29 4 29H12V32H2ZM12 22C12 21 13 20 14 20H23V23H12ZM23 13C23 12 24 11 25 11H36C37 11 38 12 38 13V14H23Z" className="fill-(--c-orange)" />
      <path d="M7 29V12" className="stroke-(--c-dark)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 11.5 18 14.5 7 19.5Z" className="fill-(--c-red) stroke-(--c-red)" strokeWidth="1.2" strokeLinejoin="round" />
    </>
  ),
  gauge: (
    <>
      <path d="M2 28A18 18 0 0 1 38 28Z" className="fill-(--c-lilac)" />
      <path d="M7.5 28A12.5 12.5 0 0 1 13.75 17.2" className="fill-none stroke-(--c-green)" strokeWidth="5" />
      <path d="M13.75 17.2A12.5 12.5 0 0 1 26.25 17.2" className="fill-none stroke-(--c-amber)" strokeWidth="5" />
      <path d="M26.25 17.2A12.5 12.5 0 0 1 32.5 28" className="fill-none stroke-(--c-red)" strokeWidth="5" />
      <path d="M18 27 27.5 16.5 22 29Z" className="fill-(--c-dark) stroke-(--c-dark)" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="1" y="27" width="38" height="8" rx="4" className="fill-(--c-violet)" />
    </>
  ),
}

/** One of the drawings, on a grid of 40. It fills the start cards and is 40px anywhere else. */
function Art({ name }: { name: keyof typeof DRAWINGS }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={name === "stairs" || name === "gauge" ? "w-full max-w-[68px]" : "size-10"}>
      {DRAWINGS[name]}
    </svg>
  )
}

export {
  ChunkyOnboardingScreen,
  type ChunkyAnswers,
  type ChunkyChoice,
  type ChunkyGoal,
  type ChunkyOnboardingScreenProps,
  type ChunkyOnboardingStep,
  type ChunkyPromise,
  type ChunkySubject,
}
