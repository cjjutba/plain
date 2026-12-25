"use client"

import * as React from "react"
import "@fontsource-variable/dm-sans"

import { useCall, useFlow, useFrom, useHandOver, useLatest, useOnce, useStepCall, useStepShown, useVisit } from "@/lib/block-hooks"
import { attempt, minorUnits, money, newId, type ActionError, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { BellIcon } from "@/components/icons/bell"
import { CheckIcon } from "@/components/icons/check"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { GripVerticalIcon } from "@/components/icons/grip-vertical"
import { LandmarkIcon } from "@/components/icons/landmark"
import { LinkIcon } from "@/components/icons/link"
import { PlusIcon } from "@/components/icons/plus"
import { SearchIcon } from "@/components/icons/search"
import { ThumbsDownIcon } from "@/components/icons/thumbs-down"
import { ThumbsUpIcon } from "@/components/icons/thumbs-up"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

/*
 * Setting up a money app: why they came, how the trial works and what it
 * costs, the banks to connect, a short questionnaire about what matters to
 * them, and goals with real amounts. A thin line under the header runs on
 * through all of it, and the answers live in one object, so Back and Save and
 * exit never lose one.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow, and
 * the dialogs and lists that open over the page carry the same tokens.
 * --coral is the line under the header, --brand the darker coral of the
 * buttons and ticks, --coral-ink the coral of words, --tint a chosen row. The
 * --warm pair fills a chosen pill, --dusk the band over the trial, --bank the
 * marks of the sample banks and --art the small pictures.
 */
const look = [
  "[font-family:'DM_Sans_Variable','DM_Sans',system-ui,sans-serif] tracking-[0.006em] [--font-weight-medium:580]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--popover:#ffffff] [--fill:#f0f4f7] [--hover:#e4ebf0]",
  "[--ink:#0b2360] [--ink-2:#33456f] [--ink-3:#5a6783] [--line:#e3e8ee] [--line-field:#8792aa] [--edge:#7885a0]",
  "[--brand:#cc4839] [--brand-ink:#ffffff] [--brand-hover:#b93d2f] [--focus:#0b2360]",
  "[--coral:#f07c6f] [--coral-ink:#b5402f] [--tint:#fdf0ee] [--idle:#f9c9c3] [--idle-ink:#7a2a20]",
  "[--ok:#1f8a60] [--ok-ink:#0f7a50] [--danger:#b3213f] [--danger-ink:#b3213f] [--danger-tint:#fdeef1]",
  "[--warm-1:#c63a66] [--warm-2:#cc4839] [--dusk-1:#cc4839] [--dusk-2:#96456f] [--dusk-3:#554579]",
  "[--bank-1:#1f5fbf] [--bank-2:#0f7a50] [--bank-3:#8a3ea8] [--bank-4:#b5402f] [--bank-5:#0b7285] [--bank-6:#8f5a00]",
  "[--art-sky:#fde3dc] [--art-sun:#f6a63c] [--art-far:#e58a92] [--art-near:#7a4a80] [--art-deep:#0b2360] [--art-calm:#9fd3c7] [--art-pale:#ffffff]",
  "dark:[--page:#0a1230] dark:[--surface:#111b40] dark:[--field:#0a1230] dark:[--popover:#16214a] dark:[--fill:#16214a] dark:[--hover:#1e2b5a]",
  "dark:[--ink:#eef2ff] dark:[--ink-2:#c6d0ea] dark:[--ink-3:#9aa7c9] dark:[--line:#243056] dark:[--line-field:#6f7ca5] dark:[--edge:#7583ac]",
  "dark:[--brand:#f28a7e] dark:[--brand-ink:#2a0d0a] dark:[--brand-hover:#ffa79c] dark:[--focus:#eef2ff]",
  "dark:[--coral-ink:#ffa79c] dark:[--tint:#3a2036] dark:[--idle:#5b2f3a] dark:[--idle-ink:#ffd3cc]",
  "dark:[--ok:#5fd3a2] dark:[--ok-ink:#5fd3a2] dark:[--danger:#ff9aae] dark:[--danger-ink:#ff9aae] dark:[--danger-tint:#3d1a33]",
  "dark:[--bank-1:#8db8ff] dark:[--bank-2:#6fd6ab] dark:[--bank-3:#dba4f2] dark:[--bank-4:#ffa79c] dark:[--bank-5:#74d3e4] dark:[--bank-6:#f0c26b]",
  "[--card-radius:8px] [--elev-card:0_1px_2px_rgb(11_35_96/0.07)] dark:[--elev-card:none]",
  "[--elev-pop:0_12px_32px_rgb(11_35_96/0.24)] dark:[--elev-pop:0_12px_32px_rgb(0_0_0/0.5)]",
  "[--motion-press:0.985]",
]

/* A new step slides in from the side it lies on. The sun climbs from where it
   stood on the last question, it comes up once over the band, and the paper falls once. */
const MOTION = `
@keyframes coral-in{from{opacity:0;translate:var(--from) 0}}
@keyframes coral-up{from{opacity:0;translate:0 8px}}
@keyframes coral-sun{from{translate:0 var(--sun-from)}}
@keyframes coral-rise{from{translate:0 64px}}
@keyframes coral-drift{from{translate:-36px 0}}
@keyframes coral-dot{0%,60%,100%{opacity:.3}30%{opacity:1}}
@keyframes coral-pop{from{opacity:0;scale:.6}}
@keyframes coral-fall{0%{opacity:1;translate:0 -8vh;rotate:0deg}80%{opacity:1}100%{opacity:0;translate:var(--sway) 78vh;rotate:var(--turn)}}
[data-slot=dialog-overlay]:has(+[data-coral]){--overlay:rgb(26 50 103/.42)}
.dark [data-slot=dialog-overlay]:has(+[data-coral]){--overlay:rgb(3 7 22/.66)}
@media (prefers-reduced-motion:reduce){@keyframes coral-in{from{opacity:0}}@keyframes coral-up{from{opacity:0}}}
`

const button = "w-full rounded-[4px] px-4 font-medium tracking-[0.006em] duration-[150ms] ease-out"
const primary = cn(button, "h-10 bg-brand text-[16px] text-brand-ink hover:bg-(--brand-hover)")
const big = cn(primary, "h-12 text-[18px]")
/* Looks not ready but can be pressed, so it can say what is missing. */
const idle = "bg-(--idle) text-(--idle-ink) hover:bg-(--idle)"
const outline = cn(button, "h-10 border-line bg-surface text-[14px] text-ink hover:bg-fill")
const quiet =
  "cursor-pointer rounded-[2px] text-[16px] leading-6 font-medium text-ink-3 transition-colors duration-[150ms] ease-out hover:text-ink focus-ring disabled:cursor-default disabled:opacity-60"
const field = "h-10 rounded-[4px] px-3 text-[16px] tracking-[0.006em] md:text-[16px]"
const label = "block text-[14px] leading-5 font-medium"
const body = "text-[16px] leading-6"
const row =
  "relative flex min-h-12 cursor-pointer items-start gap-4 rounded-[6px] bg-fill px-3 py-3 text-[16px] leading-6 font-medium transition-colors duration-[150ms] ease-out hover:bg-hover has-[:focus-visible]:focus-outline has-aria-checked:bg-(--tint) has-aria-checked:text-(--coral-ink)"
const box = "mt-0.5 size-5 rounded-[4px] focus-visible:outline-none [&_svg]:size-3.5"

const WRONG = "Something went wrong and nothing was saved. Try again."
/** How long to wait after the last key before a search starts, in milliseconds. */
const PAUSE = 300

type CoralOnboardingStep =
  | "reasons"
  | "you"
  | "trial"
  | "plan"
  | "connect"
  | "hello"
  | "priorities"
  | "order"
  | "connected"
  | "debt"
  | "insurance"
  | "goals"
  | "monthly"
  | "building"
  | "done"

type YesNo = "yes" | "no" | ""

/** Amounts are in the smallest unit of the currency, so 125000 is $1,250. */
type CoralAccount = {
  id: string
  name: string
  /** The id of an account type. */
  type: string
  /** Below zero for what they owe. */
  balance: number
  /** The bank it came from. Empty for one they added by hand. */
  bank?: string
  /** The last digits. */
  ending?: string
}

type CoralGoal = {
  /** The id of the priority it came from, or a new one. */
  id: string
  name: string
  /** What they want to have in the end. 0 while they have not said. */
  target: number
  /** What they put aside each month. */
  monthly: number
}

/** Everything they answered. */
type CoralOnboardingAnswers = {
  /** The ids of the reasons, and what they typed under "Something else". */
  reasons: string[]
  otherReason: string
  name: string
  /** The code of the country, such as "US". */
  country: string
  partner: YesNo
  advisor: YesNo
  /** The id of the plan. */
  plan: string
  accounts: CoralAccount[]
  /** The ids of the priorities, the most important first. */
  priorities: string[]
  /** Whether every account they have is in. */
  allConnected: YesNo
  debts: string[]
  insurance: string[]
  goals: CoralGoal[]
  /** The questions they answered with "I don't know". */
  unsure: CoralOnboardingStep[]
}

type CoralOption = { id: string; label: string }
/** `goal` makes it one to save for, and is its name in the list of goals. `art` fills a square of 40. */
type CoralPriority = CoralOption & { goal?: string; art?: React.ReactNode }
type CoralPlan = {
  id: string
  per: "month" | "year"
  /** For the whole month or the whole year, in the smallest unit of the currency. */
  amount: number
}
type CoralBank = {
  id: string
  name: string
  /** Shown under the name in the search. */
  url?: string
  /** Fills a square of 32. Without it a bank is drawn. */
  mark?: React.ReactNode
  /** A few words when it does not work well right now. */
  issue?: string
}
/** `owed` counts against the total. */
type CoralAccountType = CoralOption & { owed?: boolean }
type CoralCountry = { code: string; name: string }

type CoralOnboardingActions = {
  /**
   * Connect a bank. Open the connector you use here and answer with the
   * accounts it found, or with `{ error }`. They can close the dialog and go
   * on while it runs.
   */
  onConnect: (bank: CoralBank) => Promise<CoralAccount[] | ActionError> | CoralAccount[] | ActionError
  /** Look for a bank while they type. Leave out and it looks through `banks`. */
  onSearchBanks?: (query: string) => Promise<CoralBank[]> | CoralBank[]
  /** Save an account they typed in. May answer the saved one, so your id is used. */
  onAddAccount?: (account: CoralAccount) => SaveAnswer
  /** Take an account away. Leave out and they cannot. */
  onRemoveAccount?: (account: CoralAccount) => SaveAnswer
  /**
   * Start the trial. Open your checkout here. It runs again only when they pick another plan.
   * Throw when nobody knows if it started. Then `key` stays the same on the next try, so your server can start it once.
   */
  onStartTrial?: (plan: CoralPlan, key: string) => SaveAnswer
  /** Save as they go. Called with all the answers so far when a step is done. */
  onSave?: (answers: CoralOnboardingAnswers, step: CoralOnboardingStep) => SaveAnswer
  /** Prepare the app. A list of what is going on shows until it answers. Leave out to skip that wait. */
  onBuild?: (answers: CoralOnboardingAnswers) => SaveAnswer
  /** The button on the last page. Go to the app. */
  onDone?: (answers: CoralOnboardingAnswers) => void
  /** Save what there is and leave. Leave out to hide the button. */
  onExit?: (answers: CoralOnboardingAnswers) => SaveAnswer
}

/* The questions that can be answered with "I don't know", and an empty answer to each. */
const UNSURE = {
  priorities: { priorities: [], goals: [] },
  order: {},
  connected: { allConnected: "" },
  debt: { debts: [] },
  insurance: { insurance: [] },
} satisfies Partial<Record<CoralOnboardingStep, Partial<CoralOnboardingAnswers>>>

const FLOW: CoralOnboardingStep[] = ["reasons", "you", "trial", "plan", "connect", "hello", "priorities", "order", "connected", "debt", "insurance", "goals", "monthly"]
const ORDER: CoralOnboardingStep[] = [...FLOW, "building", "done"]
/* The ones with the round picture. Its sun climbs a little with each. */
const PICTURED: CoralOnboardingStep[] = ["hello", "priorities", "order", "connected", "debt", "insurance"]

/* What the parts deep inside a step need. */
const FlowContext = React.createContext<{ moved: boolean; count: string; cash: (amount: number, isFull?: boolean) => string; read: (text: string) => number | null }>({
  moved: false,
  count: "",
  cash: String,
  read: () => null,
})

function CoralOnboardingScreen({
  appName = "Plain",
  logo,
  reasons = REASONS,
  countries = COUNTRIES,
  plans = PLANS,
  trialDays = 14,
  banks = BANKS,
  accountTypes = ACCOUNT_TYPES,
  priorities = PRIORITIES,
  debts = DEBTS,
  insurance = INSURANCE,
  buildLines = BUILD_LINES,
  currency = "USD",
  locale = "en-US",
  defaultStep = "reasons",
  defaultAnswers,
  onStepChange,
  history = true,
  className,
  ...actions
}: CoralOnboardingActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** Why they came. The one with the id "other" asks for a few words. */
  reasons?: CoralOption[]
  /** The first is picked until they change it. */
  countries?: CoralCountry[]
  /** The first is picked until they change it. Pass none to leave out the trial and the price. */
  plans?: CoralPlan[]
  /** How long it is free, in days. */
  trialDays?: number
  /** The first six show as tiles, and all of them before a search. */
  banks?: CoralBank[]
  accountTypes?: CoralAccountType[]
  priorities?: CoralPriority[]
  /** The one with the id "none" clears the others, in `insurance` too. */
  debts?: CoralOption[]
  insurance?: CoralOption[]
  /** What shows while `onBuild` runs. */
  buildLines?: string[]
  /** The currency of every amount, such as "USD". */
  currency?: string
  locale?: string
  /** Where it starts, for somebody who comes back. Pass their answers too. */
  defaultStep?: CoralOnboardingStep
  defaultAnswers?: Partial<CoralOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: CoralOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  className?: string
}) {
  const [answers, setAnswers] = React.useState<CoralOnboardingAnswers>(() => ({
    reasons: [],
    otherReason: "",
    name: "",
    country: countries[0]?.code ?? "",
    partner: "",
    advisor: "",
    plan: plans[0]?.id ?? "",
    accounts: [],
    priorities: [],
    allConnected: "",
    debts: [],
    insurance: [],
    goals: goalsFor(defaultAnswers?.priorities ?? [], [], [], priorities),
    unsure: [],
    ...defaultAnswers,
  }))
  const flow = useFlow(defaultStep, onStepChange, { history, about: JSON.stringify(answers), name: "coral-onboarding" })
  const { step, moved } = flow
  const from = useFrom(flow) ?? step
  const isBack = ORDER.indexOf(step) < ORDER.indexOf(from)
  /* The bank that is being connected. It goes on when they close the dialog or leave the step. */
  const [job, setJob] = React.useState<Job | null>(null)
  /* The plan the trial was started with, so going back and on does not start it again. */
  const [started, setStarted] = React.useState(defaultAnswers?.plan && FLOW.indexOf(defaultStep) > FLOW.indexOf("plan") ? defaultAnswers.plan : "")
  const root = React.useRef<HTMLDivElement>(null)
  const exit = useCall(undefined, flow.visit)
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  /* The key of a trial whose answer never came, by plan. */
  const trialKeys = React.useRef<Record<string, string>>({})
  const visit = useVisit(undefined, flow.visit)

  /* The newest answers, for a save that has been waiting while a bank added its accounts. */
  const latest = React.useRef(answers)
  function update(change: (all: CoralOnboardingAnswers) => Partial<CoralOnboardingAnswers>) {
    latest.current = { ...latest.current, ...change(latest.current) }
    setAnswers(latest.current)
    /* They go on after "Save & exit" worked, so it can save the new answers. */
    exit.free()
  }
  const set = (patch: Partial<CoralOnboardingAnswers>) => update(() => patch)
  const flowOf = (all: CoralOnboardingAnswers) =>
    FLOW.filter((s) => {
      if (s === "trial" || s === "plan") return plans.length > 0
      if (s === "order") return all.priorities.length > 1
      if (s === "monthly") return all.goals.length > 0
      return true
    })
  const pages = flowOf(answers)
  const here = step === "building" ? pages.length - 1 : step === "done" ? pages.length : pages.indexOf(step)
  const count = step === "done" ? "" : `Step ${here + 1} of ${pages.length}`

  /** There is no way back from the last page. */
  const go = (next: CoralOnboardingStep) => flow.go(next, next === "done" ? "close" : undefined)
  useStepShown(flow.visit, () => {
    if (step !== "building") root.current?.scrollIntoView({ block: "start" })
  })

  /** Keeps the answers, saves them, and goes on when that worked. Answers what went wrong. */
  async function next(patch: Partial<CoralOnboardingAnswers> = {}, isHere = visit()) {
    /* Gone already, while something before this ran. */
    if (!isHere()) return
    update((all) => ({ unsure: all.unsure.filter((s) => s !== step), ...patch }))
    if (actions.onSave) {
      const saved = await attempt(() => actions.onSave?.(latest.current, step), WRONG)
      if (!saved.ok) return saved.message
    }
    /* They went back while it saved, or left. They may even be on this step again. */
    if (!isHere()) return
    const way = flowOf(latest.current)
    go(way[way.indexOf(step) + 1] ?? (actions.onBuild ? "building" : "done"))
  }

  const unsure = (question: keyof typeof UNSURE) => () =>
    next({ ...(UNSURE[question] as Partial<CoralOnboardingAnswers>), unsure: [...answers.unsure.filter((s) => s !== question), question] })

  const setPriorities = (ids: string[]) => update((all) => ({ priorities: ids, goals: goalsFor(ids, all.priorities, all.goals, priorities) }))

  async function connect(bank: CoralBank) {
    setJob({ bank, state: "syncing" })
    const answer = await attempt(() => actions.onConnect(bank), `${bank.name} did not answer. Try again in a minute.`)
    if (!answer.ok) return setJob({ bank, state: "failed", message: answer.message })
    const found = answer.value.map((account) => ({ ...account, bank: bank.name }))
    if (!found.length) return setJob({ bank, state: "failed", message: `We found no accounts at ${bank.name} with this login.` })
    update((all) => ({ accounts: [...all.accounts.filter((a) => !found.some((b) => b.id === a.id)), ...found] }))
    setJob({ bank, state: "synced", accounts: found })
  }

  /* Whole amounts have no cents, unless the price has to be exact. */
  const cash = (amount: number, isFull = false) => money(amount, currency, { locale, ...(!isFull && amount % minorUnits(currency) === 0 && { minimumFractionDigits: 0 }) })
  const read = (text: string) => readAmount(text, currency, locale)
  const picture = <Picture at={PICTURED.indexOf(step)} from={PICTURED.indexOf(from)} />

  const steps: Record<Exclude<CoralOnboardingStep, "building">, () => React.ReactNode> = {
    reasons: () => <ReasonsStep appName={appName} options={reasons} answers={answers} onChange={set} onNext={next} />,
    you: () => <YouStep countries={countries} answers={answers} onChange={set} onNext={next} />,
    trial: () => <TrialStep days={trialDays} onNext={next} />,
    plan: () => (
      <PlanStep
        appName={appName}
        plans={plans}
        days={trialDays}
        value={answers.plan}
        isStarted={!!started && started === answers.plan}
        onChange={(plan) => set({ plan })}
        onNext={async (plan) => {
          const isHere = visit()
          if (plan.id !== started && actions.onStartTrial) {
            const start = async () => {
              const answer = await actions.onStartTrial?.(plan, (trialKeys.current[plan.id] ??= newId("trial")))
              delete trialKeys.current[plan.id]
              return answer
            }
            const answer = await attempt(() => once("trial", plan.id, start), "We don't know if your trial started. Try again.")
            if (!answer.ok) return answer.message
          }
          setStarted(plan.id)
          return next({}, isHere)
        }}
      />
    ),
    connect: () => (
      <ConnectStep
        appName={appName}
        logo={logo}
        banks={banks}
        types={accountTypes}
        accounts={answers.accounts}
        job={job}
        onConnect={connect}
        onSearch={actions.onSearchBanks}
        onAdd={async (account) => {
          const saved = await attempt(() => actions.onAddAccount?.(account), "The account could not be saved. Try again.")
          if (!saved.ok) return saved.message
          const own = isAccount(saved.value) ? saved.value : account
          update((all) => ({ accounts: [...all.accounts, own] }))
        }}
        onRemove={
          actions.onRemoveAccount &&
          (async (account) => {
            const gone = await attempt(() => actions.onRemoveAccount?.(account), `${account.name} could not be removed. Try again.`)
            if (!gone.ok) return gone.message
            update((all) => ({ accounts: all.accounts.filter((a) => a.id !== account.id) }))
          })
        }
        onNext={next}
      />
    ),
    hello: () => (
      <div className="mx-auto w-full max-w-[518px] px-6 pt-[103px] pb-24 max-sm:pt-12">
        {picture}
        <Heading className="mt-[43px] text-[28px] leading-10 font-medium max-sm:mt-8">{answers.name ? `Hello ${answers.name.trim().split(/\s+/)[0]},` : "Hello,"}</Heading>
        <div className={cn(body, "mt-[26px] grid gap-6 text-pretty")}>
          <p>The next few questions are about what you want your money to do. They take about three minutes.</p>
          <p>Your answers decide what {appName} shows you first, and in which order. There are no wrong ones, and you can say that you don&apos;t know.</p>
          <p>At the end you put an amount on each goal, and see how long it takes to get there. You can change every answer later in your settings.</p>
        </div>
        <Next label="Get started" className={cn(big, "mt-[72px] w-auto px-4 max-sm:mt-12 max-sm:w-full")} onNext={next} />
      </div>
    ),
    priorities: () => (
      <PickStep
        key="priorities"
        art={picture}
        title="What matters most to you right now?"
        text="Tick the ones you have begun and the ones you would like to begin."
        options={priorities}
        value={answers.priorities}
        onChange={setPriorities}
        onNext={next}
        onUnsure={unsure("priorities")}
      />
    ),
    order: () => (
      <OrderStep
        art={picture}
        items={answers.priorities.map((id) => ({ id, label: priorities.find((p) => p.id === id)?.label ?? id }))}
        onChange={setPriorities}
        onNext={next}
        onUnsure={unsure("order")}
      />
    ),
    connected: () => (
      <YesNoStep
        art={picture}
        title="Is every account you use in here?"
        text="Your advice gets better when it can see all of your money, with your cards and loans too. You can add the rest at any time."
        value={answers.allConnected}
        onChange={(allConnected) => set({ allConnected })}
        onNext={next}
        onUnsure={unsure("connected")}
      />
    ),
    debt: () => (
      <PickStep
        key="debt"
        art={picture}
        title="Which of these do you owe money on?"
        text={`${appName} can work out which one to pay off first, and how to make the most of what you have left each month.`}
        options={debts}
        value={answers.debts}
        onChange={(ids) => set({ debts: ids })}
        onNext={next}
        onUnsure={unsure("debt")}
      />
    ),
    insurance: () => (
      <PickStep
        key="insurance"
        art={picture}
        title="What are you insured for?"
        text="They cover you and the people who live with you when something goes wrong."
        options={insurance}
        value={answers.insurance}
        onChange={(ids) => set({ insurance: ids })}
        onNext={next}
        onUnsure={unsure("insurance")}
      />
    ),
    goals: () => <GoalsStep goals={answers.goals} priorities={priorities} onChange={(goals) => set({ goals })} onNext={next} />,
    monthly: () => <MonthlyStep goals={answers.goals} priorities={priorities} onChange={(goals) => set({ goals })} onNext={next} />,
    done: () => <DoneStep appName={appName} answers={answers} onDone={() => handOver(() => actions.onDone?.(answers))} />,
  }
  /* The list of what is going on opens over the page before it. */
  const page = step === "building" ? (pages[pages.length - 1] as Exclude<CoralOnboardingStep, "building">) : step

  return (
    <FlowContext value={{ moved, count, cash, read }}>
      <div ref={root} data-density="comfortable" className={cn("flex min-h-svh flex-col bg-page text-ink", look, className)}>
        <style href="coral-onboarding-screen" precedence="default">
          {MOTION}
        </style>
        <header className="sticky top-0 z-20 grid h-16 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 bg-page px-6 shadow-[0_1px_6px_rgb(11_35_96/0.06)] max-sm:px-3 dark:shadow-[0_1px_0_var(--line)]">
          <div>
            {here > 0 && step !== "done" && (
              <HeaderButton onClick={() => go(pages[here - 1])}>
                <ArrowLeftIcon className="size-3" strokeWidth={1.4} />
                Back
              </HeaderButton>
            )}
          </div>
          <span className="flex items-center gap-2 text-[22px] leading-7 font-semibold tracking-[-0.01em] max-sm:text-[18px]">
            {logo && (
              <span aria-hidden className="flex text-(--coral)">
                {logo}
              </span>
            )}
            {appName}
          </span>
          <div className="flex justify-end">
            {actions.onExit && step !== "done" && (
              <HeaderButton
                aria-busy={exit.pending || undefined}
                onClick={() =>
                  exit.call(async () => {
                    const left = await attempt(() => actions.onExit?.(latest.current), "Your answers could not be saved, so stay here for now. Try again.")
                    if (!left.ok) return left.message
                  })
                }
              >
                {exit.pending && <Spinner label="Saving" className="size-3.5" />}
                Save &amp; exit
              </HeaderButton>
            )}
          </div>
          {step !== "done" && (
            <div
              role="progressbar"
              aria-label="Setup"
              aria-valuemin={1}
              aria-valuemax={pages.length}
              aria-valuenow={here + 1}
              aria-valuetext={count}
              className="absolute inset-x-0 bottom-0 h-1 overflow-hidden"
            >
              <div
                className="h-full rounded-e-full bg-(--coral) transition-[width] duration-[450ms] ease-out motion-reduce:transition-none"
                style={{ width: `${((here + 1) / (pages.length + 1)) * 100}%` }}
              />
            </div>
          )}
        </header>
        {exit.error && (
          <div className="mx-auto w-full max-w-[488px] px-6 pt-6">
            <Notice className="mt-0">{exit.error}</Notice>
          </div>
        )}
        <main
          key={page}
          className={cn("flex min-w-0 flex-1 flex-col max-sm:pb-16", moved && "animate-[coral-in_280ms_cubic-bezier(0.22,1,0.36,1)]")}
          style={{ "--from": isBack ? "-16px" : "16px" } as React.CSSProperties}
        >
          {steps[page]()}
        </main>
        <Dialog open={step === "building"} onOpenChange={(open) => !open && go(page)}>
          <Panel
            className="gap-0 p-0 sm:mt-[116px]"
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              root.current?.querySelector<HTMLElement>("[data-next]")?.focus()
            }}
          >
            <Building lines={buildLines} onBuild={() => attempt(() => once("build", JSON.stringify(answers), () => actions.onBuild?.(answers)), "We could not get everything ready. Your answers are safe. Try again.")} onBuilt={() => go("done")} />
          </Panel>
        </Dialog>
      </div>
    </FlowContext>
  )
}

/* ---------------------------------------------------------------- the steps */

type Go = () => Promise<string | undefined>
type Change = (patch: Partial<CoralOnboardingAnswers>) => void

function ReasonsStep({ appName, options, answers, onChange, onNext }: { appName: string; options: CoralOption[]; answers: CoralOnboardingAnswers; onChange: Change; onNext: Go }) {
  const { pending, error, setError, call } = useStepCall()
  const [wrong, setWrong] = React.useState("")
  const id = React.useId()

  return (
    <Form
      className="max-w-[422px] pt-[85px] max-sm:pt-10"
      onSubmit={(form) => {
        if (pending) return
        if (answers.reasons.length) return call(onNext)
        setWrong("Pick at least one, so we know where to start")
        form.querySelector("input")?.focus()
      }}
    >
      <Heading className="text-center text-[20px] leading-7 font-medium text-balance">{`What should ${appName} help you with?`}</Heading>
      <p className={cn(body, "mt-2 text-center text-pretty")}>Pick all that fit, and we start you off there.</p>
      <div role="group" aria-label="What you want help with" aria-describedby={wrong ? `${id}-wrong` : undefined} className="mt-8 grid gap-4">
        {options.map((option) => (
          <label
            key={option.id}
            className="relative flex min-h-12 cursor-pointer items-center rounded-[24px] bg-fill px-6 py-3 text-[16px] leading-6 font-medium transition-colors duration-[150ms] ease-out hover:bg-hover has-checked:bg-linear-to-r has-checked:from-(--warm-1) has-checked:to-(--warm-2) has-checked:text-white has-[:focus-visible]:focus-outline"
          >
            <input
              type="checkbox"
              className="sr-only"
              checked={answers.reasons.includes(option.id)}
              onChange={(event) => {
                onChange({ reasons: event.target.checked ? [...answers.reasons, option.id] : answers.reasons.filter((r) => r !== option.id) })
                setWrong("")
                setError("")
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
      {answers.reasons.includes("other") && (
        <div className="mt-[18px] motion-safe:animate-[coral-up_200ms_ease-out]">
          <label htmlFor={`${id}-other`} className={label}>
            In a few words, if you like
          </label>
          <Input id={`${id}-other`} className={cn(field, "mt-2.5")} maxLength={200} value={answers.otherReason} onChange={(event) => onChange({ otherReason: event.target.value })} />
        </div>
      )}
      <Problem id={`${id}-wrong`}>{wrong}</Problem>
      <Notice>{error}</Notice>
      <Submit className={cn(primary, "mt-[23px]")} pending={pending}>
        Continue
      </Submit>
    </Form>
  )
}

function YouStep({ countries, answers, onChange, onNext }: { countries: CoralCountry[]; answers: CoralOnboardingAnswers; onChange: Change; onNext: Go }) {
  const { pending, error, call } = useStepCall()
  const [wrong, setWrong] = React.useState<{ name?: string; country?: string; partner?: string; advisor?: string }>({})
  const id = React.useId()
  const ready = answers.name.trim() && answers.country && answers.partner && answers.advisor

  return (
    <Form
      className="max-w-[422px] pt-[85px] max-sm:pt-10"
      onSubmit={(form) => {
        if (pending) return
        const found = {
          name: answers.name.trim() ? "" : "Tell us what to call you",
          country: answers.country ? "" : "Pick the country you live in",
          partner: answers.partner ? "" : "Pick yes or no",
          advisor: answers.advisor ? "" : "Pick yes or no",
        }
        setWrong(found)
        const first = (["name", "country", "partner", "advisor"] as const).find((key) => found[key])
        if (!first) return call(onNext)
        const part = form.querySelector<HTMLElement>(`[data-part=${first}]`)
        ;(part?.querySelector<HTMLElement>("[role=radio]") ?? part)?.focus()
      }}
    >
      <Heading className="text-center text-[20px] leading-7 font-medium">A little about you</Heading>
      <p className={cn(body, "mt-2 text-center text-pretty")}>A few details help us fit the app to how you handle your money.</p>
      <label htmlFor={`${id}-name`} className={cn(label, "mt-[58px] max-sm:mt-10")}>
        Full name
      </label>
      <Input
        id={`${id}-name`}
        data-part="name"
        className={cn(field, "mt-3.5")}
        placeholder="Your first and last name"
        autoComplete="name"
        aria-invalid={wrong.name ? true : undefined}
        aria-describedby={wrong.name ? `${id}-name-wrong` : undefined}
        value={answers.name}
        onChange={(event) => {
          onChange({ name: event.target.value })
          setWrong({ ...wrong, name: "" })
        }}
      />
      <Problem id={`${id}-name-wrong`}>{wrong.name}</Problem>
      <label htmlFor={`${id}-country`} className={cn(label, "mt-[15px]")}>
        Country you live in
      </label>
      <Select
        autoComplete="country"
        value={answers.country}
        onValueChange={(country) => {
          onChange({ country })
          setWrong({ ...wrong, country: "" })
        }}
      >
        <SelectTrigger
          id={`${id}-country`}
          data-part="country"
          className={cn(field, "mt-[13px] w-full pe-3")}
          aria-invalid={wrong.country ? true : undefined}
          aria-describedby={wrong.country ? `${id}-country-wrong` : undefined}
        >
          <SelectValue placeholder="Pick a country" />
        </SelectTrigger>
        <Options options={countries.map((c) => ({ id: c.code, label: c.name }))} />
      </Select>
      <Problem id={`${id}-country-wrong`}>{wrong.country}</Problem>
      {(
        [
          ["partner", "Do you share money with a partner?", 15],
          ["advisor", "Do you get help from a financial adviser?", 16],
        ] as const
      ).map(([key, question, gap]) => (
        <div key={key} style={{ marginTop: gap }}>
          <p id={`${id}-${key}`} className={label}>
            {question}
          </p>
          <RadioGroup
            data-part={key}
            aria-labelledby={`${id}-${key}`}
            aria-describedby={wrong[key] ? `${id}-${key}-wrong` : undefined}
            className="mt-[13px] gap-2"
            value={answers[key]}
            onValueChange={(value) => {
              onChange({ [key]: value })
              setWrong({ ...wrong, [key]: "" })
            }}
          >
            {(["yes", "no"] as const).map((value) => (
              <label key={value} className={row}>
                <RadioGroupItem value={value} className="mt-0.5 size-5 focus-visible:outline-none [&>span]:size-2" />
                {value === "yes" ? "Yes" : "No"}
              </label>
            ))}
          </RadioGroup>
          <Problem id={`${id}-${key}-wrong`}>{wrong[key]}</Problem>
        </div>
      ))}
      <Notice>{error}</Notice>
      <Submit className={cn(primary, "mt-[54px]", !ready && idle)} pending={pending}>
        Continue
      </Submit>
    </Form>
  )
}

function TrialStep({ days, onNext }: { days: number; onNext: Go }) {
  const warn = Math.max(1, days - 2)
  const lines = [
    { icon: <LinkIcon />, title: "Today", text: "Everything is open. Connect your accounts and see all of your money in one place." },
    { icon: <BellIcon />, title: `In ${plural(warn, "day")}`, text: "We send you an email that the trial is about to end, with a link to cancel it." },
    { icon: <CreditCardIcon />, title: `In ${plural(days, "day")}`, text: "Your plan starts and the first payment is made, unless you cancelled before." },
  ]

  return (
    <>
      <div className="relative isolate h-36 shrink-0 overflow-hidden bg-linear-to-r from-(--dusk-1) via-(--dusk-2) to-(--dusk-3)">
        <Morning />
        <div className="flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <p className="text-[24px] leading-8 font-semibold">{plural(days, "day")} free</p>
          <p className="mt-1 text-[16px] leading-6">You pay nothing today</p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[602px] px-6 pt-[37px] pb-24">
        <Heading className="text-center text-[20px] leading-7 font-medium">Your free days, step by step</Heading>
        <ol className="relative mt-6 pt-[18px]">
          <li aria-hidden className="absolute start-0 top-0 h-[330px] w-12 rounded-t-full bg-linear-to-b from-(--warm-1) to-(--warm-2) [mask-image:linear-gradient(#000_86%,transparent)] max-sm:h-[calc(100%-24px)]" />
          {lines.map((line) => (
            <li key={line.title} className="relative flex min-h-28 gap-[23px] pb-4">
              <span aria-hidden className="flex w-12 shrink-0 justify-center pt-0.5 text-white [&>svg]:size-7">
                {line.icon}
              </span>
              <div className="min-w-0">
                <h2 className="text-[18px] leading-[26px] font-medium">{line.title}</h2>
                <p className={cn(body, "text-pretty")}>{line.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Next label="Continue" className={cn(primary, "mt-[33px]")} onNext={onNext} />
      </div>
    </>
  )
}

function PlanStep({
  appName,
  plans,
  days,
  value,
  isStarted,
  onChange,
  onNext,
}: {
  appName: string
  plans: CoralPlan[]
  days: number
  value: string
  isStarted: boolean
  onChange: (plan: string) => void
  onNext: (plan: CoralPlan) => Promise<string | undefined>
}) {
  const { pending, error, setError, call } = useStepCall()
  const { cash } = React.use(FlowContext)
  const monthly = (plan: CoralPlan) => (plan.per === "year" ? Math.round(plan.amount / 12) : plan.amount)
  const dearest = Math.max(...plans.map(monthly))
  const picked = plans.find((plan) => plan.id === value) ?? plans[0]
  const id = React.useId()

  return (
    <Form className="max-w-[488px] pt-[61px] max-sm:pt-8" onSubmit={() => (pending ? undefined : call(() => onNext(picked)))}>
      <Heading className="text-center text-[20px] leading-7 font-medium">{`Try all of ${appName}`}</Heading>
      <p className={cn(body, "mx-auto mt-[25px] max-w-[330px] text-center text-pretty max-sm:mt-3")}>You get an email before the first payment. Stop before then and it costs nothing.</p>
      <div role="radiogroup" aria-label="Plan" className="mt-[30px] grid gap-3">
        {plans.map((plan) => {
          const save = Math.round((1 - monthly(plan) / dearest) * 100)
          return (
            <label
              key={plan.id}
              className="relative flex min-h-[84px] cursor-pointer flex-col justify-center gap-0.5 rounded-[6px] border border-line bg-surface px-[18px] py-3 transition-colors duration-[150ms] ease-out hover:bg-fill has-checked:border-brand has-checked:bg-(--tint) has-checked:shadow-[inset_0_0_0_1px_var(--brand)] has-[:focus-visible]:focus-outline"
            >
              <input
                type="radio"
                name={`${id}-plan`}
                className="sr-only"
                checked={plan.id === picked.id}
                onChange={() => {
                  /* The checkout is open for the other one. */
                  if (pending) return
                  onChange(plan.id)
                  setError("")
                }}
              />
              <span className="text-[16px] leading-6 font-semibold">{cash(monthly(plan))} / month</span>
              <span className="text-[14px] leading-5">{plan.per === "year" ? `${cash(plan.amount)} once a year` : "Billed every month"}</span>
              {save > 0 && <span className="absolute end-0 top-0 rounded-se-[5px] rounded-es-[4px] bg-brand px-2 py-1 text-[12px] leading-4 font-semibold text-brand-ink">Save {save}%</span>}
            </label>
          )
        })}
      </div>
      <dl className="mt-7 text-[16px] leading-6 font-medium">
        <div className="flex min-h-[43px] items-center justify-between gap-4">
          <dt>To pay today</dt>
          <dd className="tabular-nums">{cash(0, true)}</dd>
        </div>
        <div className="flex min-h-[43px] items-center justify-between gap-4" aria-live="polite">
          <dt>After {plural(days, "day")}</dt>
          <dd className="tabular-nums">{cash(picked.amount, true)}</dd>
        </div>
      </dl>
      <Notice>{error}</Notice>
      <Submit className={cn(big, "mt-5")} pending={pending}>
        {isStarted ? "Continue" : `Start your ${days} free days`}
      </Submit>
      <p className="mt-3 text-center text-[14px] leading-5 text-ink-2">{isStarted ? "Your trial is running. Pick another plan to change it." : `Nothing is charged for ${plural(days, "day")}.`}</p>
    </Form>
  )
}

/** The bank that is being connected, and how that went. */
type Job =
  | { bank: CoralBank; state: "syncing" }
  | { bank: CoralBank; state: "failed"; message: string }
  | { bank: CoralBank; state: "synced"; accounts: CoralAccount[] }

function ConnectStep({
  appName,
  logo,
  banks,
  types,
  accounts,
  job,
  onConnect,
  onSearch,
  onAdd,
  onRemove,
  onNext,
}: {
  appName: string
  logo: React.ReactNode
  banks: CoralBank[]
  types: CoralAccountType[]
  accounts: CoralAccount[]
  job: Job | null
  onConnect: (bank: CoralBank) => void
  onSearch: CoralOnboardingActions["onSearchBanks"]
  onAdd: (account: CoralAccount) => Promise<string | undefined>
  onRemove?: (account: CoralAccount) => Promise<string | undefined>
  onNext: Go
}) {
  const [view, setView] = React.useState<"" | "search" | "job" | "manual">("")
  /* The dialog keeps its last page while it fades out. */
  const [last, setLast] = React.useState<"search" | "job" | "manual">("search")
  const [removing, setRemoving] = React.useState("")
  /* An account that could not be saved after they closed the dialog. */
  const [missed, setMissed] = React.useState("")
  const remove = useStepCall()
  const { cash } = React.use(FlowContext)
  const opener = React.useRef<HTMLElement | null>(null)
  const search = React.useRef<HTMLButtonElement>(null)
  /* What is open now, for a save that comes back later. */
  const now = React.useRef<typeof view>("")
  const list = React.useRef<HTMLHeadingElement>(null)
  /* Whether the focus is on the line that says a bank is still connecting. */
  const isOnLine = React.useRef(false)
  const id = React.useId()
  const isSyncing = job?.state === "syncing"
  const type = (account: CoralAccount) => types.find((t) => t.id === account.type)?.label ?? account.type

  /* That line goes away when the bank is done, so the focus moves on to the accounts. */
  React.useEffect(() => {
    if (isSyncing || !isOnLine.current) return
    isOnLine.current = false
    ;(list.current ?? search.current)?.focus()
  }, [isSyncing])

  function show(next: "search" | "job" | "manual", from?: HTMLElement) {
    if (from) opener.current = from
    now.current = next
    setLast(next)
    setView(next)
    setMissed("")
  }
  function close() {
    now.current = ""
    setView("")
  }
  function connect(bank: CoralBank, from?: HTMLElement) {
    /* One at a time. While one runs, a tile shows how it is going. */
    if (!isSyncing) onConnect(bank)
    show("job", from)
  }

  return (
    <div className="mx-auto w-full max-w-[567px] px-6 pt-[89px] pb-24 max-sm:pt-10">
      <Heading className="text-center text-[24px] leading-9 font-medium text-balance max-sm:text-[22px] max-sm:leading-8">Start with the account you spend the most from</Heading>
      <p className={cn(body, "mx-auto mt-[13px] text-center text-pretty")}>{appName} can only read your accounts, never move your money. What we see stays between you and us.</p>
      <button
        ref={search}
        type="button"
        aria-haspopup="dialog"
        className="mt-12 flex h-10 w-full cursor-pointer items-center gap-2 rounded-[4px] border border-line-field bg-field px-3 text-start text-[16px] text-ink-3 transition-colors duration-[150ms] hover:border-ink-3 focus-ring max-sm:mt-8"
        onClick={(event) => show("search", event.currentTarget)}
      >
        <SearchIcon className="shrink-0" />
        <span className="truncate">Search banks and cards</span>
      </button>
      <ul className="mt-6 grid grid-cols-3 gap-6 max-sm:grid-cols-2 max-sm:gap-3">
        {banks.slice(0, 6).map((bank) => (
          <li key={bank.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              className="flex h-24 w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[6px] bg-fill px-2 text-center text-[14px] leading-5 font-semibold transition-colors duration-[150ms] ease-out hover:bg-hover focus-ring"
              onClick={(event) => connect(bank, event.currentTarget)}
            >
              <BankMark bank={bank} className="size-7" />
              {bank.name}
            </button>
          </li>
        ))}
      </ul>

      {/* Always here, so a screen reader hears what is put into it. */}
      <p role="status" className="sr-only">
        {view ? "" : isSyncing ? `Connecting ${job.bank.name}` : job?.state === "synced" ? `${job.bank.name} is connected` : ""}
      </p>
      {!view && isSyncing && (
        <button
          type="button"
          className={cn(quiet, "mt-6 flex w-full items-center justify-center gap-2 text-[14px]")}
          onFocus={() => (isOnLine.current = true)}
          onBlur={() => (isOnLine.current = false)}
          onClick={() => {
            isOnLine.current = false
            show("job")
          }}
        >
          <Spinner label="" aria-hidden role={undefined} />
          Still connecting {job.bank.name}. See how it is going
        </button>
      )}
      {!view && job?.state === "failed" && !accounts.some((a) => a.bank === job.bank.name) && (
        <Notice>{`${job.bank.name} is not connected. ${job.message}`}</Notice>
      )}

      <Notice>{missed}</Notice>

      {accounts.length > 0 && (
        <section aria-labelledby={`${id}-accounts`} className="mt-10 motion-safe:animate-[coral-up_240ms_ease-out]">
          <div className="flex items-baseline justify-between gap-4 text-[16px] leading-6 font-semibold">
            <h2 id={`${id}-accounts`} ref={list} tabIndex={-1} className="outline-none">
              {plural(accounts.length, "account")} connected
            </h2>
            <span className="tabular-nums">{cash(accounts.reduce((sum, a) => sum + a.balance, 0), true)}</span>
          </div>
          <ul className="mt-3 divide-y divide-line rounded-[8px] border border-line">
            {accounts.map((account) => (
              <AccountRow key={account.id} account={account} type={type(account)} mark={<BankMark bank={banks.find((b) => b.name === account.bank)} className="size-8" />}>
                {onRemove && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove ${account.name}`}
                    className="-me-1.5 rounded-[4px] text-ink-3"
                    aria-busy={(remove.pending && removing === account.id) || undefined}
                    onClick={async () => {
                      if (remove.pending) return
                      setRemoving(account.id)
                      if (await remove.call(() => onRemove(account))) return
                      /* The list goes away with its last account. */
                      const next = accounts.length > 1 ? list : search
                      next.current?.focus()
                    }}
                  >
                    {remove.pending && removing === account.id ? <Spinner label="Removing" /> : <XIcon />}
                  </Button>
                )}
              </AccountRow>
            ))}
          </ul>
          <Notice>{remove.error}</Notice>
        </section>
      )}

      {accounts.length > 0 ? (
        <Next label="Continue" className={cn(primary, "mt-8")} onNext={onNext} />
      ) : (
        <Next label="Skip for now" className={cn(outline, "mt-12 max-sm:mt-8")} onNext={onNext} />
      )}

      <Dialog open={!!view} onOpenChange={(open) => !open && close()}>
        <Panel
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(opener.current ?? search.current)?.focus()
          }}
        >
          {last === "search" && <BankSearch banks={banks} onSearch={onSearch} onPick={(bank) => connect(bank)} onManual={() => show("manual")} />}
          {last === "manual" && (
            <ManualAccount
              types={types}
              onBack={() => show("search")}
              onAdd={async (account) => {
                const problem = await onAdd(account)
                const isOpen = now.current === "manual"
                if (problem && !isOpen) setMissed(`${account.name} was not added. ${problem}`)
                if (problem) return problem
                if (isOpen) close()
              }}
            />
          )}
          {last === "job" && job?.state === "syncing" && <Syncing bank={job.bank} logo={logo} />}
          {last === "job" && job?.state === "failed" && (
            <div className="flex flex-col items-center py-6 text-center">
              <span aria-hidden className="grid size-[60px] place-items-center rounded-full bg-(--danger-tint) text-danger-ink motion-safe:animate-[coral-pop_240ms_ease-out]">
                <TriangleAlertIcon className="size-7" />
              </span>
              <PanelTitle className="mt-5 pe-0 text-[20px]">{`${job.bank.name} is not connected`}</PanelTitle>
              <p role="alert" className={cn(body, "mt-2 max-w-[380px] text-pretty")}>
                {job.message}
              </p>
              <Button type="button" className={cn(primary, "mt-8")} onClick={() => connect(job.bank)}>
                Try again
              </Button>
              <div className="mt-3 grid w-full gap-3 sm:grid-cols-2">
                <Button type="button" className={outline} onClick={() => show("search")}>
                  Pick another bank
                </Button>
                <Button type="button" className={outline} onClick={() => show("manual")}>
                  Add it by hand
                </Button>
              </div>
            </div>
          )}
          {last === "job" && job?.state === "synced" && (
            <div className="flex flex-col items-center pt-6 text-center">
              <span aria-hidden className="grid size-[60px] place-items-center rounded-full bg-ok text-page motion-safe:animate-[coral-pop_240ms_ease-out]">
                <CheckIcon play="mount" className="size-7" />
              </span>
              <PanelTitle className="mt-5 pe-0 text-[20px]">{`${job.bank.name} is connected`}</PanelTitle>
              <p className={cn(body, "mt-1 text-ink-3")}>We found {plural(job.accounts.length, "account")}.</p>
              <ul className="mt-6 w-full divide-y divide-line rounded-[8px] border border-line text-start">
                {job.accounts.map((account) => (
                  <AccountRow key={account.id} account={account} type={type(account)} mark={<BankMark bank={job.bank} className="size-8" />} />
                ))}
              </ul>
              <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
                <Button type="button" className={cn(outline, "max-sm:order-2")} onClick={() => show("search")}>
                  Connect another
                </Button>
                <Button type="button" className={primary} onClick={close}>
                  Done
                </Button>
              </div>
            </div>
          )}
        </Panel>
      </Dialog>
    </div>
  )
}

function BankSearch({ banks, onSearch, onPick, onManual }: { banks: CoralBank[]; onSearch: CoralOnboardingActions["onSearchBanks"]; onPick: (bank: CoralBank) => void; onManual: () => void }) {
  const [query, setQuery] = React.useState("")
  const [found, setFound] = React.useState<{ query: string; banks: CoralBank[]; error?: string } | null>(null)
  const input = useFirst<HTMLInputElement>()
  const turn = React.useRef(0)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const words = query.trim()
  /* What shows is behind what they typed. */
  const waiting = !!words && found?.query !== words

  React.useEffect(() => () => clearTimeout(timer.current), [])

  async function look(text: string) {
    const mine = ++turn.current
    const answer = await attempt(
      () => (onSearch ? onSearch(text) : banks.filter((bank) => `${bank.name} ${bank.url ?? ""}`.toLowerCase().includes(text.toLowerCase()))),
      "The search did not answer."
    )
    /* An older answer that comes in late is dropped. */
    if (mine !== turn.current) return
    /* A bank you already gave a mark keeps it here. */
    const marked = answer.ok ? answer.value.map((bank) => ({ ...bank, mark: bank.mark ?? banks.find((b) => b.id === bank.id)?.mark })) : []
    setFound(answer.ok ? { query: text, banks: marked } : { query: text, banks: [], error: answer.message })
  }
  function type(text: string) {
    setQuery(text)
    clearTimeout(timer.current)
    turn.current += 1
    if (text.trim()) timer.current = setTimeout(() => look(text.trim()), PAUSE)
    else setFound(null)
  }

  /* The list stays, paler, until the first answer. */
  const shown = words && found ? found.banks : banks
  return (
    <>
      <PanelTitle focus={false}>Banks and cards</PanelTitle>
      <div className="relative -mt-1">
        <SearchIcon aria-hidden className="pointer-events-none absolute start-3 top-3 text-ink-3" />
        <Input ref={input} data-first="" type="text" role="searchbox" aria-label="Search banks and cards" placeholder="Name of your bank or card" autoComplete="off" className={cn(field, "ps-9 pe-10")} value={query} onChange={(event) => type(event.target.value)} />
        <span className="absolute end-1.5 top-1.5 grid size-7 place-items-center">
          {waiting ? (
            <Spinner label="Searching" className="text-ink-3" />
          ) : (
            query && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Clear the search"
                className="rounded-[4px]"
                onClick={() => {
                  type("")
                  input.current?.focus()
                }}
              >
                <XIcon />
              </Button>
            )
          )}
        </span>
      </div>
      <p role="status" className="sr-only">
        {words && !waiting && !found?.error ? `${plural(shown.length, "bank")} found` : ""}
      </p>
      {found?.error && !waiting ? (
        <div role="alert" className="flex min-h-40 flex-col items-center justify-center gap-4 text-center">
          <p className={body}>{found.error}</p>
          <Button
            type="button"
            className={cn(outline, "w-auto")}
            onClick={() => {
              setFound(null)
              look(words)
              input.current?.focus()
            }}
          >
            Search again
          </Button>
        </div>
      ) : words && !waiting && !shown.length ? (
        <div className="flex min-h-40 flex-col items-center justify-center text-center">
          <p className="text-[16px] leading-6 font-medium wrap-anywhere">Nothing found for &ldquo;{words}&rdquo;</p>
          <p className="mt-1 text-[14px] leading-5 text-ink-3">Check the spelling, or add the account by hand.</p>
        </div>
      ) : (
        <div className={cn("transition-opacity duration-[150ms]", waiting && "opacity-50")}>
          {!(words && found) && <p className="mb-2 text-[14px] leading-5 font-medium text-ink-3">Picked most often</p>}
          <ul className="-mx-1 -mb-1 grid max-h-[min(396px,46svh)] gap-2 overflow-y-auto overscroll-contain p-1">
            {shown.map((bank) => (
              <li key={bank.id}>
                <button
                  type="button"
                  className="flex min-h-[58px] w-full cursor-pointer items-center gap-3 rounded-[8px] bg-fill px-4 py-2 text-start transition-colors duration-[150ms] ease-out hover:bg-hover focus-ring-inset"
                  onClick={() => onPick(bank)}
                >
                  <BankMark bank={bank} className="size-8" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] leading-[22px] font-medium">
                      {bank.name}
                      {bank.issue && (
                        <span className="inline-flex items-center gap-1 rounded-[4px] bg-(--danger-tint) px-1.5 text-[12px] leading-5 text-danger-ink">
                          <TriangleAlertIcon className="size-3" />
                          {bank.issue}
                        </span>
                      )}
                    </span>
                    {bank.url && <span className="block truncate text-[12px] leading-4 text-ink-3">{bank.url}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" className={cn(quiet, "mx-auto text-[14px] leading-5")} onClick={onManual}>
        Not here? Add an account by hand
      </button>
    </>
  )
}

function Syncing({ bank, logo }: { bank: CoralBank; logo: React.ReactNode }) {
  return (
    <>
      <PanelTitle className="-mx-6 -mt-6 border-b border-line px-6 py-5 text-[17px]">{`Connecting ${bank.name}`}</PanelTitle>
      <div aria-hidden className="mt-5 flex items-center justify-center gap-8">
        <span className="grid size-12 place-items-center rounded-full bg-(--tint) text-[24px] text-(--coral)">{logo ?? <LinkIcon className="size-6" />}</span>
        <span className="grid grid-cols-6 gap-x-2 gap-y-1.5">
          {Array.from({ length: 12 }, (_, n) => (
            <i key={n} className="size-1.5 rounded-full bg-edge motion-safe:animate-[coral-dot_1.4s_ease-in-out_infinite]" style={{ animationDelay: `${(n % 6) * 110}ms` }} />
          ))}
        </span>
        <BankMark bank={bank} className="size-12" />
      </div>
      <Lines className="mt-4" lines={["Talking to your bank", "Finding your accounts", "Reading the balances", "Reading what you spent lately"]} />
      <p className="pb-3 text-center text-[14px] leading-5 text-ink-3">This can take a minute. You can close this, it goes on.</p>
    </>
  )
}

function ManualAccount({ types, onBack, onAdd }: { types: CoralAccountType[]; onBack: () => void; onAdd: (account: CoralAccount) => Promise<string | undefined> }) {
  const { pending, error, call } = useStepCall()
  const { read, cash } = React.use(FlowContext)
  const [name, setName] = React.useState("")
  const [type, setType] = React.useState(types[0]?.id ?? "")
  const [balance, setBalance] = React.useState("")
  const [wrong, setWrong] = React.useState<{ name?: string; balance?: string }>({})
  const id = React.useId()
  const owed = types.find((t) => t.id === type)?.owed

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        if (pending) return
        const amount = read(balance)
        const found = { name: name.trim() ? "" : "Give it a name you know it by", balance: balance.trim() ? (amount === null ? NOT_AN_AMOUNT : "") : "Type what is in it, 0 is fine" }
        setWrong(found)
        if (found.name || found.balance) return event.currentTarget.querySelector<HTMLElement>(found.name ? "[data-part=name]" : "[data-part=balance]")?.focus()
        call(() => onAdd({ id: newId("account"), name: name.trim(), type, balance: (owed && amount ? -amount : amount) ?? 0 }))
      }}
    >
      <PanelTitle>Add an account by hand</PanelTitle>
      <p className="mt-1 text-[14px] leading-5 text-ink-3">You keep its balance up to date yourself.</p>
      <label htmlFor={`${id}-name`} className={cn(label, "mt-6")}>
        Name
      </label>
      <Input
        id={`${id}-name`}
        data-part="name"
        className={cn(field, "mt-2")}
        placeholder="Savings at home"
        autoComplete="off"
        value={name}
        aria-invalid={wrong.name ? true : undefined}
        aria-describedby={wrong.name ? `${id}-name-wrong` : undefined}
        onChange={(event) => {
          setName(event.target.value)
          setWrong({ ...wrong, name: "" })
        }}
      />
      <Problem id={`${id}-name-wrong`}>{wrong.name}</Problem>
      <label htmlFor={`${id}-type`} className={cn(label, "mt-4")}>
        Kind of account
      </label>
      <Select value={type} onValueChange={setType}>
        <SelectTrigger id={`${id}-type`} className={cn(field, "mt-2 w-full pe-3")}>
          <SelectValue />
        </SelectTrigger>
        <Options options={types} />
      </Select>
      <label htmlFor={`${id}-balance`} className={cn(label, "mt-4")}>
        {owed ? "What you owe" : "What is in it"}
      </label>
      <Input
        id={`${id}-balance`}
        data-part="balance"
        className={cn(field, "mt-2 tabular-nums")}
        inputMode="decimal"
        autoComplete="off"
        placeholder={cash(0)}
        value={balance}
        aria-invalid={wrong.balance ? true : undefined}
        aria-describedby={wrong.balance ? `${id}-balance-wrong` : undefined}
        onChange={(event) => {
          setBalance(event.target.value)
          setWrong({ ...wrong, balance: "" })
        }}
      />
      <Problem id={`${id}-balance-wrong`}>{wrong.balance}</Problem>
      <Notice>{error}</Notice>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button type="button" className={cn(outline, "max-sm:order-2")} onClick={onBack}>
          Back to the search
        </Button>
        <Submit className={primary} pending={pending}>
          Add account
        </Submit>
      </div>
    </form>
  )
}

/** A question with rows to tick. "None of these" and the others clear each other. */
function PickStep({
  art,
  title,
  text,
  options,
  value,
  onChange,
  onNext,
  onUnsure,
}: {
  art: React.ReactNode
  title: string
  text: string
  options: CoralOption[]
  value: string[]
  onChange: (ids: string[]) => void
  onNext: Go
  onUnsure: Go
}) {
  const [wrong, setWrong] = React.useState("")
  const id = React.useId()

  return (
    <Question
      art={art}
      title={title}
      text={text}
      wrong={wrong}
      wrongId={`${id}-wrong`}
      onNext={onNext}
      onUnsure={() => {
        setWrong("")
        return onUnsure()
      }}
      check={(form) => {
        if (value.length) return true
        setWrong("Pick at least one, or say that you don't know")
        form.querySelector<HTMLElement>("[role=checkbox]")?.focus()
      }}
    >
      <div role="group" aria-label={title} aria-describedby={wrong ? `${id}-wrong` : undefined} className="grid gap-2">
        {options.map((option) => (
          <label key={option.id} className={row}>
            <Checkbox
              className={box}
              checked={value.includes(option.id)}
              onCheckedChange={(checked) => {
                setWrong("")
                if (!checked) return onChange(value.filter((v) => v !== option.id))
                onChange(option.id === "none" ? ["none"] : [...value.filter((v) => v !== "none"), option.id])
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
    </Question>
  )
}

function YesNoStep({ art, title, text, value, onChange, onNext, onUnsure }: { art: React.ReactNode; title: string; text: string; value: YesNo; onChange: (value: YesNo) => void; onNext: Go; onUnsure: Go }) {
  const [wrong, setWrong] = React.useState("")
  const id = React.useId()

  return (
    <Question
      art={art}
      title={title}
      text={text}
      wrong={wrong}
      wrongId={`${id}-wrong`}
      isReady={!!value}
      onNext={onNext}
      onUnsure={() => {
        setWrong("")
        return onUnsure()
      }}
      check={(form) => {
        if (value) return true
        setWrong("Pick yes or no, or say that you don't know")
        form.querySelector("input")?.focus()
      }}
    >
      <div role="radiogroup" aria-label={title} aria-describedby={wrong ? `${id}-wrong` : undefined} className="grid grid-cols-2 gap-[60px] max-sm:gap-4">
        {(["yes", "no"] as const).map((answer) => (
          <label
            key={answer}
            className="relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-3.5 rounded-[6px] bg-fill text-[16px] leading-6 font-medium transition-[background-color,box-shadow,color] duration-[150ms] ease-out hover:bg-hover has-checked:bg-(--tint) has-checked:text-(--coral-ink) has-checked:shadow-[inset_0_0_0_1.5px_var(--brand),inset_0_0_36px_color-mix(in_srgb,var(--coral)_28%,transparent)] has-[:focus-visible]:focus-outline"
          >
            <input
              type="radio"
              name={`${id}-answer`}
              className="sr-only"
              checked={value === answer}
              onChange={() => {
                onChange(answer)
                setWrong("")
              }}
            />
            {answer === "yes" ? <ThumbsUpIcon play="click" className="size-6" strokeWidth={0.9} /> : <ThumbsDownIcon play="click" className="size-6" strokeWidth={0.9} />}
            {answer === "yes" ? "Yes" : "No"}
          </label>
        ))}
      </div>
    </Question>
  )
}

/** The priorities in their own order. Drag a row, or move it with the arrow keys on its handle. */
function OrderStep({ art, items, onChange, onNext, onUnsure }: { art: React.ReactNode; items: CoralOption[]; onChange: (ids: string[]) => void; onNext: Go; onUnsure: Go }) {
  const list = React.useRef<HTMLOListElement>(null)
  const rows = React.useRef(new Map<string, HTMLDivElement>())
  /* Where each row stood before the order changed, so it can glide from there. */
  const stood = React.useRef<Map<string, number> | null>(null)
  const refocus = React.useRef("")
  const grab = React.useRef<{ from: number; y: number; middles: number[]; height: number } | null>(null)
  const [drag, setDrag] = React.useState<{ id: string; from: number; to: number; dy: number; height: number } | null>(null)
  const [said, setSaid] = React.useState("")
  const id = React.useId()
  const ids = items.map((item) => item.id)

  function move(item: CoralOption, to: number) {
    if (to < 0 || to >= ids.length) return
    stood.current = new Map([...rows.current].map(([key, el]) => [key, el.getBoundingClientRect().top]))
    const next = ids.filter((other) => other !== item.id)
    next.splice(to, 0, item.id)
    setDrag(null)
    onChange(next)
    setSaid(`${item.label} is number ${to + 1} of ${ids.length}`)
  }

  React.useLayoutEffect(() => {
    const old = stood.current
    if (!old) return
    stood.current = null
    if (refocus.current) rows.current.get(refocus.current)?.querySelector("button")?.focus()
    refocus.current = ""
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    for (const [key, el] of rows.current) {
      const by = (old.get(key) ?? 0) - el.getBoundingClientRect().top
      if (old.has(key) && by) el.animate([{ translate: `0 ${by}px` }, { translate: "0 0" }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
    }
  })

  const top = () => list.current?.getBoundingClientRect().top ?? 0
  function start(event: React.PointerEvent<HTMLDivElement>, from: number) {
    /* A finger scrolls the page on the row and drags on the handle. */
    if (event.button || (event.pointerType !== "mouse" && !(event.target as Element).closest("button"))) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const boxes = ids.map((key) => rows.current.get(key)?.getBoundingClientRect())
    const height = boxes[from]?.height ?? 48
    grab.current = { from, y: event.clientY - top(), middles: boxes.map((b) => (b ? b.top + b.height / 2 - top() : 0)), height }
    setDrag({ id: ids[from], from, to: from, dy: 0, height })
  }
  function pull(event: React.PointerEvent<HTMLDivElement>) {
    const held = grab.current
    if (!held || !drag) return
    const dy = event.clientY - top() - held.y
    const middle = held.middles[held.from] + dy
    let to = held.from
    while (to < ids.length - 1 && middle > held.middles[to + 1]) to++
    while (to > 0 && middle < held.middles[to - 1]) to--
    if (to !== drag.to) rows.current.get(ids[to])?.scrollIntoView({ block: "nearest" })
    setDrag({ ...drag, dy, to })
  }
  function drop(item: CoralOption) {
    if (!grab.current || !drag) return
    grab.current = null
    move(item, drag.to)
  }

  return (
    <Question art={art} title="Which comes first?" text="Put the most important one at the top. We work on them in this order." gap="mt-11" onNext={onNext} onUnsure={onUnsure} check={() => true}>
      <p id={`${id}-how`} hidden>
        Use the up and down arrow keys to move it
      </p>
      <p role="status" className="sr-only">
        {said}
      </p>
      <ol ref={list} className="grid gap-2">
        {items.map((item, n) => {
          const isHeld = drag?.id === item.id
          const by = !drag || isHeld ? 0 : n > drag.from && n <= drag.to ? -drag.height - 8 : n < drag.from && n >= drag.to ? drag.height + 8 : 0
          return (
            <li key={item.id} className="relative flex items-center">
              <span aria-hidden className="absolute -start-8 text-[12px] font-bold tabular-nums max-sm:static max-sm:w-8 max-sm:shrink-0">
                #{n + 1}
              </span>
              <div
                ref={(el) => {
                  if (el) rows.current.set(item.id, el)
                  return () => {
                    rows.current.delete(item.id)
                  }
                }}
                className={cn(
                  "relative flex min-h-12 min-w-0 flex-1 cursor-grab scroll-mt-20 scroll-mb-8 items-center rounded-[6px] bg-fill text-[16px] leading-6 font-medium select-none",
                  drag && !isHeld && "transition-[translate] duration-[180ms] ease-out motion-reduce:transition-none",
                  isHeld && "z-10 cursor-grabbing bg-(--tint) text-(--coral-ink) shadow-(--elev-pop)"
                )}
                style={isHeld ? { translate: `0 ${drag.dy}px` } : by ? { translate: `0 ${by}px` } : undefined}
                onPointerDown={(event) => start(event, n)}
                onPointerMove={pull}
                onPointerUp={() => drop(item)}
                onPointerCancel={() => {
                  grab.current = null
                  setDrag(null)
                }}
              >
                <button
                  type="button"
                  aria-label={`Move ${item.label}, number ${n + 1} of ${items.length}`}
                  aria-describedby={`${id}-how`}
                  className="grid min-h-[34px] w-[34px] shrink-0 cursor-[inherit] touch-none place-items-center self-stretch rounded-[6px] text-ink-3 focus-ring-inset"
                  onKeyDown={(event) => {
                    const by = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0
                    if (!by) return
                    event.preventDefault()
                    if (!items[n + by]) return
                    refocus.current = item.id
                    move(item, n + by)
                  }}
                >
                  <GripVerticalIcon />
                </button>
                <span className="min-w-0 py-3 pe-3">{item.label}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </Question>
  )
}

function GoalsStep({ goals, priorities, onChange, onNext }: { goals: CoralGoal[]; priorities: CoralPriority[]; onChange: (goals: CoralGoal[]) => void; onNext: Go }) {
  const { pending, error, call } = useStepCall()
  const { read } = React.use(FlowContext)
  const [wrong, setWrong] = React.useState<Record<string, { name?: string; amount?: string }>>({})
  const [added, setAdded] = React.useState("")
  const add = React.useRef<HTMLButtonElement>(null)
  const id = React.useId()
  const change = (goal: CoralGoal, patch: Partial<CoralGoal>) => {
    onChange(goals.map((g) => (g.id === goal.id ? { ...g, ...patch } : g)))
    setWrong({ ...wrong, [goal.id]: {} })
  }

  return (
    <Form
      className="max-w-[548px] pt-[51px] max-sm:px-3"
      onSubmit={(form) => {
        if (pending) return
        const found: typeof wrong = {}
        const value = (key: string) => form.querySelector<HTMLInputElement>(`[id="${id}-${key}"]`)?.value ?? ""
        let first = ""
        for (const goal of goals) {
          const text = value(goal.id)
          const amount = read(text)
          found[goal.id] = {
            name: goal.name.trim() ? "" : "Give this goal a name",
            amount: !text.trim() ? "How much do you want to have? Or take this goal away" : amount === null ? NOT_AN_AMOUNT : amount === 0 ? "Type more than zero" : "",
          }
          first ||= found[goal.id].name ? `${goal.id}-name` : found[goal.id].amount ? goal.id : ""
        }
        setWrong(found)
        if (first) return form.querySelector<HTMLElement>(`[id="${id}-${first}"]`)?.focus()
        call(onNext)
      }}
    >
      <Heading className="text-center text-[24px] leading-9 font-medium text-balance max-sm:text-[22px] max-sm:leading-8">What will each goal cost?</Heading>
      <p className={cn(body, "mt-1.5 text-center text-balance")}>An amount makes a goal easier to keep. A rough one is fine.</p>
      <ul className="mt-[30px] divide-y divide-line border-t border-line">
        {goals.map((goal, n) => {
          const own = priorities.every((p) => p.id !== goal.id)
          const problem = wrong[goal.id] ?? {}
          return (
            <li key={goal.id} className={cn("px-6 pt-[25px] pb-[23px] max-sm:px-3", goal.id === added && "motion-safe:animate-[coral-up_240ms_ease-out]")}>
              <div className="flex min-h-10 items-center gap-3.5">
                <Thumb goal={goal} priorities={priorities} />
                <div className="min-w-0 flex-1">
                  <span aria-hidden className="block text-[12px] leading-4 text-ink-3 tabular-nums">
                    #{n + 1}
                  </span>
                  {own ? (
                    <Input
                      id={`${id}-${goal.id}-name`}
                      aria-label={`Name of goal ${n + 1}`}
                      placeholder="What are you saving for?"
                      autoComplete="off"
                      autoFocus={goal.id === added}
                      className="mt-0.5 h-8 rounded-[4px] px-2 text-[16px] font-medium md:text-[16px]"
                      value={goal.name}
                      aria-invalid={problem.name ? true : undefined}
                      aria-describedby={problem.name ? `${id}-${goal.id}-name-wrong` : undefined}
                      onChange={(event) => change(goal, { name: event.target.value })}
                    />
                  ) : (
                    <label htmlFor={`${id}-${goal.id}`} className="block truncate text-[16px] leading-6 font-medium">
                      {goal.name}
                    </label>
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Take away ${goal.name || `goal ${n + 1}`}`}
                  className="rounded-[4px] text-ink-3"
                  onClick={() => {
                    onChange(goals.filter((g) => g.id !== goal.id))
                    add.current?.focus()
                  }}
                >
                  <XIcon />
                </Button>
              </div>
              <Problem id={`${id}-${goal.id}-name-wrong`}>{problem.name}</Problem>
              <Amount
                id={`${id}-${goal.id}`}
                className="mt-[19px]"
                label={own ? `Amount for ${goal.name || `goal ${n + 1}`}` : undefined}
                placeholder="How much in the end"
                value={goal.target}
                wrong={problem.amount}
                onValue={(target) => change(goal, { target })}
              />
            </li>
          )
        })}
        <li className="px-6 py-4 max-sm:px-3">
          <Button
            ref={add}
            type="button"
            variant="ghost"
            className="h-10 rounded-[4px] px-2 text-[16px] text-ink"
            onClick={() => {
              const goal = { id: newId("goal"), name: "", target: 0, monthly: 0 }
              setAdded(goal.id)
              onChange([...goals, goal])
            }}
          >
            <PlusIcon />
            Add a goal
          </Button>
          {!goals.length && <p className="mt-2 px-2 text-[14px] leading-5 text-ink-3">You have no goals yet. Add one, or go on without.</p>}
        </li>
      </ul>
      <div className="px-6 max-sm:px-3">
        <Notice>{error}</Notice>
        <Submit className={cn(big, "mt-6")} pending={pending}>
          {goals.length ? "Next" : "Go on without a goal"}
        </Submit>
      </div>
    </Form>
  )
}

function MonthlyStep({ goals, priorities, onChange, onNext }: { goals: CoralGoal[]; priorities: CoralPriority[]; onChange: (goals: CoralGoal[]) => void; onNext: Go }) {
  const { pending, error, call } = useStepCall()
  const { cash, read } = React.use(FlowContext)
  const [wrong, setWrong] = React.useState<Record<string, string>>({})
  const id = React.useId()
  const total = goals.reduce((sum, goal) => sum + goal.monthly, 0)

  return (
    <Form
      className="max-w-[548px] pt-[51px] max-sm:px-3"
      onSubmit={(form) => {
        if (pending) return
        const inputs = [...form.querySelectorAll<HTMLInputElement>("input")]
        /* Nothing is fine here. They can start later. */
        const bad = inputs.filter((input) => input.value.trim() && read(input.value) === null)
        setWrong(Object.fromEntries(bad.map((input) => [input.id, NOT_AN_AMOUNT])))
        if (bad.length) return bad[0].focus()
        call(onNext)
      }}
    >
      <Heading className="mx-auto max-w-[430px] text-center text-[24px] leading-9 font-medium text-balance max-sm:text-[22px] max-sm:leading-8">How much can you put aside each month for these?</Heading>
      <p className={cn(body, "mx-auto mt-1.5 max-w-[452px] text-center text-pretty")}>It goes into your budget, so you can see if you keep up. Leave one empty to start with it later.</p>
      <p aria-live="polite" className="mx-6 mt-[19px] flex min-h-12 items-center justify-center rounded-[6px] bg-fill px-4 text-center text-[20px] leading-7 font-semibold text-(--ok-ink) tabular-nums max-sm:mx-3">
        {cash(total)} per month
      </p>
      <p className="mt-3 text-center text-[13px] leading-5 text-ink-3 tabular-nums">{total ? `That is ${cash(total * 12)} in a year.` : "Type an amount below to see the total."}</p>
      <ul className="mt-3.5 divide-y divide-line border-t border-line">
        {goals.map((goal, n) => (
          <li key={goal.id} className="px-6 pt-[25px] pb-[23px] max-sm:px-3">
            <div className="flex min-h-10 items-center gap-3.5">
              <Thumb goal={goal} priorities={priorities} />
              <div className="min-w-0 flex-1">
                <span className="flex justify-between gap-3 text-[12px] leading-4 text-ink-3 tabular-nums">
                  <span aria-hidden>#{n + 1}</span>
                  {goal.target > 0 && <span className="text-[13px]">{cash(goal.target)}</span>}
                </span>
                <span className="flex items-baseline justify-between gap-3">
                  <label htmlFor={`${id}-${goal.id}`} className="min-w-0 wrap-anywhere text-[16px] leading-6 font-medium">
                    {goal.name}
                  </label>
                  <span id={`${id}-${goal.id}-time`} className="shrink-0 text-[14px] leading-6 text-ink-2">
                    {goal.monthly > 0 && goal.target > 0 && time(Math.ceil(goal.target / goal.monthly))}
                  </span>
                </span>
              </div>
            </div>
            <Amount
              id={`${id}-${goal.id}`}
              className="mt-[19px]"
              describedBy={`${id}-${goal.id}-time`}
              placeholder="How much each month"
              value={goal.monthly}
              wrong={wrong[`${id}-${goal.id}`]}
              onValue={(monthly) => {
                onChange(goals.map((g) => (g.id === goal.id ? { ...g, monthly } : g)))
                setWrong({ ...wrong, [`${id}-${goal.id}`]: "" })
              }}
            />
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-6 max-sm:px-3">
        <Notice>{error}</Notice>
        <Submit className={cn(big, "mt-6")} pending={pending}>
          Next
        </Submit>
      </div>
    </Form>
  )
}

function Building({ lines, onBuild, onBuilt }: { lines: string[]; onBuild: () => ReturnType<typeof attempt>; onBuilt: () => void }) {
  const [state, setState] = React.useState<{ error?: string; ready?: boolean }>({})
  const visit = useVisit()

  async function build() {
    const isHere = visit()
    const answer = await onBuild()
    if (!isHere()) return
    if (!answer.ok) return setState({ error: answer.message })
    /* Every line gets its tick before the page changes. */
    setState({ ready: true })
    setTimeout(() => isHere() && onBuilt(), 700)
  }
  const start = useLatest(() => void (state.error || build()))
  React.useEffect(() => {
    const soon = setTimeout(() => start())
    return () => clearTimeout(soon)
  }, [start])

  return (
    <>
      {/* A new one for each state, as the button that had the focus goes away. */}
      <PanelTitle key={state.error ? "failed" : "waiting"} className="flex min-h-16 items-center border-b border-line px-6 pe-14 text-[17px]">
        {state.error ? "Not ready yet" : "Getting things ready"}
      </PanelTitle>
      {state.error ? (
        <div className="p-6">
          <Notice className="mt-0">{state.error}</Notice>
          <Button
            type="button"
            className={cn(primary, "mt-6")}
            onClick={() => {
              setState({})
              void build()
            }}
          >
            Try again
          </Button>
        </div>
      ) : (
        <Lines lines={lines} isReady={state.ready} tall />
      )}
    </>
  )
}

function DoneStep({ appName, answers, onDone }: { appName: string; answers: CoralOnboardingAnswers; onDone: () => void }) {
  const { cash } = React.use(FlowContext)
  const monthly = answers.goals.reduce((sum, goal) => sum + goal.monthly, 0)
  const facts = [
    answers.accounts.length > 0 && [plural(answers.accounts.length, "account"), "connected"],
    answers.goals.length > 0 && [plural(answers.goals.length, "goal"), "to work on"],
    monthly > 0 && [cash(monthly), "to put aside each month"],
  ].filter((fact): fact is string[] => !!fact)

  return (
    <div className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden bg-fill px-6 pt-16 pb-28 text-center">
      <Paper />
      <Picture at={PICTURED.length} from={PICTURED.length - 1} />
      <Heading className="mt-8 text-[32px] leading-10 font-medium text-balance max-sm:text-[28px] max-sm:leading-9">{answers.name ? `Everything is ready, ${answers.name.trim().split(/\s+/)[0]}` : "Everything is ready"}</Heading>
      <p className={cn(body, "mt-3 max-w-[440px] text-balance text-ink-2")}>Your overview has what matters most to you at the top.</p>
      {facts.length > 0 && (
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {facts.map(([amount, words]) => (
            <li key={words} className="min-w-[150px] rounded-[8px] border border-line bg-surface px-5 py-3.5 max-sm:w-full">
              <span className="block text-[18px] leading-[26px] font-semibold tabular-nums">{amount}</span>
              <span className="block text-[14px] leading-5 text-ink-2">{words}</span>
            </li>
          ))}
        </ul>
      )}
      <Button type="button" className={cn(big, "mt-10 w-auto min-w-[220px] max-sm:w-full")} onClick={onDone}>
        Go to {appName}
      </Button>
    </div>
  )
}

/* ----------------------------------------------------------- shared parts */

/** The title of a step. A screen reader comes to it when the step changes, and hears how far it is. */
function Heading({ className, children }: { className?: string; children: string }) {
  const { moved, count } = React.use(FlowContext)
  const heading = React.useRef<HTMLHeadingElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    if (moved) heading.current?.focus({ preventScroll: true })
  }, [moved])

  return (
    <>
      {count && (
        <p id={id} hidden>
          {count}
        </p>
      )}
      <h1 ref={heading} tabIndex={-1} aria-describedby={count ? id : undefined} className={cn("tracking-[0.002em] outline-none", className)}>
        {children}
      </h1>
    </>
  )
}

function Form({ className, onSubmit, children }: { className?: string; onSubmit: (form: HTMLFormElement) => unknown; children: React.ReactNode }) {
  return (
    <form
      noValidate
      className={cn("mx-auto w-full px-6 pb-24", className)}
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(event.currentTarget)
      }}
      /* Enter goes on from a tick or a dot too, as it does in a text field. */
      onKeyDown={(event) => {
        if (event.key === "Enter" && ["checkbox", "radio"].includes((event.target as HTMLElement).getAttribute("role") ?? "")) event.currentTarget.requestSubmit()
      }}
    >
      {children}
    </form>
  )
}

function Question({
  art,
  title,
  text,
  gap = "mt-9",
  wrong = "",
  wrongId = "",
  isReady = true,
  check,
  onNext,
  onUnsure,
  children,
}: {
  art: React.ReactNode
  title: string
  text: string
  gap?: string
  wrong?: string
  wrongId?: string
  isReady?: boolean
  /** Whether they can go on. If not it says why and puts the focus there. */
  check: (form: HTMLFormElement) => boolean | undefined
  onNext: Go
  onUnsure: Go
  children: React.ReactNode
}) {
  const { pending, error, call } = useStepCall()
  const [isUnsure, setUnsure] = React.useState(false)

  return (
    <Form
      className="flex max-w-[713px] flex-col items-center pt-16 max-sm:pt-8"
      onSubmit={(form) => {
        if (pending || !check(form)) return
        setUnsure(false)
        call(onNext)
      }}
    >
      {art}
      <Heading className="mt-[25px] text-center text-[24px] leading-9 font-medium text-balance max-sm:mt-5 max-sm:text-[22px] max-sm:leading-8">{title}</Heading>
      <p className={cn(body, "mt-[7px] w-full text-center text-pretty")}>{text}</p>
      <div className={cn("w-full max-w-[440px]", gap, "max-sm:mt-7")}>
        {children}
        <Problem id={wrongId}>{wrong}</Problem>
        <Notice>{error}</Notice>
        <Submit className={cn(big, "mt-[46px] max-sm:mt-8", !isReady && idle)} pending={pending && !isUnsure}>
          Next
        </Submit>
        <button
          type="button"
          className={cn(quiet, "mx-auto mt-[17px] flex items-center gap-2")}
          onClick={() => {
            if (pending) return
            setUnsure(true)
            call(onUnsure)
          }}
        >
          {pending && isUnsure && <Spinner label="Saving" />}
          I don&apos;t know
        </button>
      </div>
    </Form>
  )
}

function HeaderButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      type="button"
      className={cn("h-[38px] gap-2 rounded-[4px] border-line bg-page px-3.5 text-[14px] font-medium tracking-[0.006em] text-ink shadow-(--elev-card) duration-[150ms] ease-out hover:bg-fill has-[>svg:first-child]:ps-3.5 max-sm:px-2.5 max-sm:has-[>svg:first-child]:ps-2.5", className)}
      {...props}
    />
  )
}

/** The button of a form. It stays in reach while it waits, so the focus is not lost. */
function Submit({ pending, className, children }: { pending: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Button type="submit" data-next="" aria-busy={pending || undefined} className={className}>
      {pending && <Spinner label="Saving" />}
      {children}
    </Button>
  )
}

/** The button of a step with nothing to fill in. */
function Next({ label: words, className, onNext }: { label: string; className?: string; onNext: Go }) {
  const { pending, error, call } = useStepCall()
  return (
    <>
      <Notice>{error}</Notice>
      <Button type="button" data-next="" aria-busy={pending || undefined} className={className} onClick={() => call(() => onNext())}>
        {pending && <Spinner label="Saving" />}
        {words}
      </Button>
    </>
  )
}

/** What is wrong with a field, under it. */
function Problem({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-[14px] leading-5 text-danger-ink motion-safe:animate-[coral-up_180ms_ease-out]">
      <TriangleAlertIcon play="none" className="mt-0.5 shrink-0" />
      {children}
    </p>
  )
}

/** What went wrong with a save, over the button that tries it again. */
function Notice({ className, children }: { className?: string; children?: string }) {
  if (!children) return null
  return (
    <div role="alert" className={cn("mt-6 flex items-start gap-3 rounded-[6px] bg-(--danger-tint) px-4 py-3 text-start text-[16px] leading-6 text-danger-ink motion-safe:animate-[coral-up_180ms_ease-out]", className)}>
      <TriangleAlertIcon play="none" className="mt-1 shrink-0" />
      <p>{children}</p>
    </div>
  )
}

function Options({ options }: { options: CoralOption[] }) {
  return (
    <SelectContent data-density="comfortable" className={cn(look, "max-h-[320px] rounded-[6px]")}>
      {options.map((option) => (
        <SelectItem key={option.id} value={option.id} className="min-h-10 rounded-[4px] ps-3 text-[16px]">
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  )
}

/* Whether the dialog is open and watches the focus. */
const PanelContext = React.createContext<React.RefObject<boolean> | null>(null)

/** The white card over the page. It carries the look with it, as it opens outside the screen. */
function Panel({ className, children, ...props }: React.ComponentProps<typeof DialogContent>) {
  const isOpen = React.useRef(false)
  return (
    <DialogContent
      data-coral=""
      data-density="comfortable"
      aria-describedby={undefined}
      onOpenAutoFocus={(event) => {
        event.preventDefault()
        isOpen.current = true
        ;(event.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-first]")?.focus()
      }}
      className={cn(look, "mt-14 mb-auto max-h-[calc(100dvh-4.5rem)] border-0 text-[16px] sm:max-w-[540px] max-sm:mt-4 max-sm:max-h-[calc(100dvh-2rem)]", className)}
      {...props}
    >
      <PanelContext value={isOpen}>{children}</PanelContext>
    </DialogContent>
  )
}

/**
 * Gives the focus to the part marked with data-first when a page of the dialog
 * comes up. The first page leaves it to the dialog: a focus that is there
 * before it watches can be tabbed out of it.
 */
function useFirst<T extends HTMLElement>(isOn = true) {
  const isOpen = React.use(PanelContext)
  const part = React.useRef<T>(null)
  React.useEffect(() => {
    if (isOn && isOpen?.current) part.current?.focus()
  }, [isOn, isOpen])
  return part
}

/** Its page changes while it is open, so each title takes the focus when it comes up. */
function PanelTitle({ focus = true, className, children }: { focus?: boolean; className?: string; children: string }) {
  const title = useFirst<HTMLHeadingElement>(focus)
  return (
    <DialogTitle ref={title} data-first={focus ? "" : undefined} tabIndex={-1} className={cn("pe-8 text-[18px] leading-6 font-semibold tracking-[0.004em] outline-none", className)}>
      {children}
    </DialogTitle>
  )
}

/** An amount of money. It takes "10,000" and "$10,000.00", and tidies it up when they leave. */
function Amount({
  id,
  label: words,
  value,
  wrong,
  describedBy = "",
  className,
  placeholder,
  onValue,
}: {
  id: string
  label?: string
  value: number
  wrong?: string
  describedBy?: string
  className?: string
  placeholder: string
  onValue: (amount: number) => void
}) {
  const { cash, read } = React.use(FlowContext)
  const [text, setText] = React.useState(value ? cash(value) : "")
  return (
    <div className={className}>
      <Input
        id={id}
        aria-label={words}
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        className={cn(field, "tabular-nums")}
        aria-invalid={wrong ? true : undefined}
        aria-describedby={cn(wrong && `${id}-wrong`, describedBy) || undefined}
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          onValue(read(event.target.value) ?? 0)
        }}
        onBlur={() => {
          const amount = read(text)
          if (amount !== null) setText(cash(amount))
        }}
      />
      <Problem id={`${id}-wrong`}>{wrong}</Problem>
    </div>
  )
}

function AccountRow({ account, type, mark, children }: { account: CoralAccount; type: string; mark: React.ReactNode; children?: React.ReactNode }) {
  const { cash } = React.use(FlowContext)
  return (
    <li className="flex min-h-[72px] items-center gap-3 px-4 py-3">
      {mark}
      <div className="min-w-0 flex-1">
        <p className="text-[16px] leading-6 font-medium wrap-anywhere">{account.name}</p>
        <p className="text-[14px] leading-5 text-ink-3">
          {type}
          {account.ending && (
            <>
              <span aria-hidden className="whitespace-nowrap"> •• {account.ending}</span>
              <span className="sr-only">, ends in {account.ending}</span>
            </>
          )}
        </p>
      </div>
      <span className="text-[16px] leading-6 font-medium tabular-nums">{cash(account.balance, true)}</span>
      {children}
    </li>
  )
}

/** Your own mark for a bank, or a small building. */
function BankMark({ bank, className }: { bank?: CoralBank; className?: string }) {
  return (
    <span aria-hidden className={cn("grid shrink-0 place-items-center overflow-hidden rounded-full [&>svg]:size-full", !bank?.mark && "border border-line bg-page text-ink-2 [&>svg]:size-[56%]", className)}>
      {bank?.mark ?? <LandmarkIcon />}
    </span>
  )
}

/** What is going on, one line after the other. The last one waits until the work is done. */
function Lines({ lines, isReady = false, tall = false, className }: { lines: string[]; isReady?: boolean; tall?: boolean; className?: string }) {
  const [at, setAt] = React.useState(0)
  React.useEffect(() => {
    if (isReady || at >= lines.length - 1) return
    const timer = setTimeout(() => setAt(at + 1), 1100)
    return () => clearTimeout(timer)
  }, [at, isReady, lines.length])
  const active = isReady ? lines.length : at

  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(transparent,#000_30%,#000_60%,transparent)]", tall ? "h-[300px]" : "h-44", className)}>
      <p role="status" className="sr-only">
        {isReady ? "Ready" : lines[at]}
      </p>
      <ul
        aria-hidden
        className="mx-auto w-fit max-w-full px-6 transition-[translate] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ translate: `0 ${(tall ? 98 : 48) - Math.min(active, lines.length - 1) * 56}px` }}
      >
        {lines.map((line, n) => (
          <li key={line} className={cn("flex h-14 items-center gap-[18px] text-[18px] leading-6 transition-colors duration-300", n > active && "text-ink-3")}>
            <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", n < active ? "bg-ok text-page" : "bg-fill text-ink-3")}>
              {n < active ? <CheckIcon play="mount" className="size-3.5" strokeWidth={1.4} /> : n === active && <Spinner label="" role={undefined} />}
            </span>
            {line}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* --------------------------------------------------------------- pictures */

/** A round window on some hills. The sun is a little higher on each question. */
function Picture({ at, from }: { at: number; from: number }) {
  /* 0 is just over the hills and 1 is the top of the day. */
  const low = (n: number) => 34 - (Math.max(0, n) / PICTURED.length) * 34
  return (
    <div aria-hidden className="relative size-[100px] shrink-0 overflow-hidden rounded-full bg-(--art-sky)">
      <svg viewBox="0 0 100 100" className="size-full">
        <g style={{ translate: `0 ${low(at)}px`, "--sun-from": `${low(from < 0 ? at - 1 : from)}px` } as React.CSSProperties} className="motion-safe:animate-[coral-sun_900ms_cubic-bezier(0.22,1,0.36,1)]">
          <circle cx="50" cy="30" r="21" fill="var(--art-sun)" opacity="0.28" />
          <circle cx="50" cy="30" r="14" fill="var(--art-sun)" />
        </g>
        <path d="M0 66c14-10 26-12 40-4s30 6 60-8v46H0Z" fill="var(--art-far)" />
        <path d="M0 80c20-12 38-8 54-2s30 4 46-6v28H0Z" fill="var(--art-near)" />
        <path d="M56 100c-3-6 6-9 1-14s2-6 0-8" fill="none" stroke="var(--art-sky)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  )
}

/** Hills along the foot of the band, and a sun that comes up behind them once. The hills are darker than the band, so the words on it stay easy to read. */
function Morning() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <svg viewBox="0 0 1440 144" preserveAspectRatio="xMidYMax slice" className="size-full">
        <g className="motion-safe:animate-[coral-rise_1600ms_cubic-bezier(0.22,1,0.36,1)]">
          <circle cx="1160" cy="78" r="44" fill="var(--art-sun)" opacity="0.22" />
          <circle cx="1160" cy="78" r="27" fill="var(--art-sun)" />
        </g>
        <g fill="none" stroke="var(--art-pale)" strokeWidth="7" strokeLinecap="round" opacity="0.28" className="motion-safe:animate-[coral-drift_4s_cubic-bezier(0.22,1,0.36,1)]">
          <path d="M1262 40h58M1244 54h46M150 46h52M176 60h64" />
        </g>
        <path d="M0 112c120-34 210-40 330-12s220 26 350 4 230-14 340 2 190-34 290-26 90 22 130 26v38H0Z" fill="var(--art-deep)" opacity="0.2" />
        <path d="M0 132c160-26 280-10 420 0s260-22 410-14 250 22 370 6 170-22 240-12v32H0Z" fill="var(--art-deep)" opacity="0.32" />
      </svg>
    </div>
  )
}

/** Bits of paper that fall once. Where each one starts comes from its number, so it is the same on the server. */
function Paper() {
  const colors = ["--coral", "--art-sun", "--art-near", "--art-calm", "--bank-1"]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: 54 }, (_, n) => (
        <i
          key={n}
          className={cn("absolute top-0 animate-[coral-fall_var(--time)_cubic-bezier(0.3,0.4,0.6,1)_var(--wait)_both]", n % 4 ? "h-3 w-1.5 rounded-[1px]" : "size-2 rounded-full")}
          style={
            {
              insetInlineStart: `${(n * 37) % 100}%`,
              background: `var(${colors[n % colors.length]})`,
              "--time": `${2200 + ((n * 53) % 9) * 180}ms`,
              "--wait": `${((n * 29) % 17) * 70}ms`,
              "--sway": `${((n * 41) % 15) * 8 - 56}px`,
              "--turn": `${180 + ((n * 67) % 12) * 60}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

function Thumb({ goal, priorities }: { goal: CoralGoal; priorities: CoralPriority[] }) {
  return (
    <span aria-hidden className="size-10 shrink-0 overflow-hidden rounded-[4px] bg-(--art-sky) [&>svg]:size-full">
      {priorities.find((p) => p.id === goal.id)?.art ?? <SavingsArt />}
    </span>
  )
}

const sun = <circle cx="29" cy="12" r="5" fill="var(--art-sun)" />

const SavingsArt = () => (
  <svg viewBox="0 0 40 40">
    <path d="M12 14h16v15a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4Z" fill="var(--art-calm)" />
    <path d="M12 23h16v6a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4Z" fill="var(--art-sun)" />
    <path d="M11 9.5h18V14H11Z" fill="var(--art-near)" />
  </svg>
)
const HomeArt = () => (
  <svg viewBox="0 0 40 40">
    {sun}
    <path d="M0 31c12-5 26-5 40 0v9H0Z" fill="var(--art-calm)" />
    <path d="M10 21h16v12H10Z" fill="var(--art-pale)" />
    <path d="M7 22 18 12l11 10Z" fill="var(--art-near)" />
    <path d="M16 26h4.5v7H16Z" fill="var(--coral)" />
  </svg>
)
const CarArt = () => (
  <svg viewBox="0 0 40 40">
    {sun}
    <path d="M0 30h40v10H0Z" fill="var(--art-near)" />
    <path d="M11 24l3-6h10l5 6Z" fill="var(--art-pale)" />
    <path d="M6 26a3 3 0 0 1 3-3h20a4 4 0 0 1 4 4v3H6Z" fill="var(--coral)" />
    <circle cx="13" cy="30.5" r="3" fill="var(--art-deep)" />
    <circle cx="26" cy="30.5" r="3" fill="var(--art-deep)" />
  </svg>
)
const RainArt = () => (
  <svg viewBox="0 0 40 40">
    <path d="M9 5v4M17 3v4M25 4v4M33 7v4" stroke="var(--bank-1)" strokeWidth="1.75" strokeLinecap="round" />
    <path d="M7 23a13 13 0 0 1 26 0Z" fill="var(--coral)" />
    <path d="M15.5 23c0-6 2-11 4.5-13 2.5 2 4.5 7 4.5 13Z" fill="var(--art-pale)" opacity="0.6" />
    <path d="M20 23v9a2.5 2.5 0 0 0 5 0" fill="none" stroke="var(--art-near)" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
const HolidayArt = () => (
  <svg viewBox="0 0 40 40">
    {sun}
    <path d="M0 25h40v15H0Z" fill="var(--art-calm)" />
    <path d="M18 8v16H7c1-7 5-13 11-16Z" fill="var(--art-pale)" />
    <path d="M20 12c5 3 8 7 9 12h-9Z" fill="var(--coral)" />
    <path d="M6 26h26c-2 4-5 6-8 6H13c-3 0-6-2-7-6Z" fill="var(--art-near)" />
  </svg>
)
const LaterArt = () => (
  <svg viewBox="0 0 40 40">
    <circle cx="20" cy="22" r="9" fill="var(--art-sun)" />
    <path d="M0 24c10-6 20-4 40 1v15H0Z" fill="var(--art-far)" />
    <path d="M0 31c14-5 24-3 40-1v10H0Z" fill="var(--art-near)" />
  </svg>
)

/* ---------------------------------------------------------------- helpers */

const NOT_AN_AMOUNT = "Type an amount in numbers, such as 5,000"
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

/** How long it takes, in words. */
function time(months: number) {
  const years = Math.floor(months / 12)
  if (years >= 50) return "More than 50 years"
  return [years && plural(years, "year"), months % 12 && plural(months % 12, "month")].filter(Boolean).join(", ")
}

/** Reads an amount as somebody in that place writes it, into the smallest unit. Null when it is not one. */
function readAmount(text: string, currency: string, locale: string) {
  const parts = new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 1 }).formatToParts(12345.5)
  const symbol = parts.find((p) => p.type === "currency")?.value ?? ""
  const point = parts.find((p) => p.type === "decimal")?.value ?? "."
  const comma = parts.find((p) => p.type === "group")?.value.trim() ?? ""
  const units = minorUnits(currency)
  const [whole, rest = "", more] = text.replace(symbol, "").replace(/[\s\p{Sc}]/gu, "").split(point)
  const groups = comma ? whole.split(comma) : [whole]
  const isWhole = /^\d{1,12}$/.test(groups.join("")) && (groups.length === 1 || (groups[0].length <= 3 && groups.at(-1)?.length === 3 && groups.slice(1, -1).every((g) => g.length === 2 || g.length === 3)))
  if (more !== undefined || !isWhole || !/^\d*$/.test(rest) || rest.length > Math.log10(units)) return null
  return Number(groups.join("")) * units + (rest ? Number(rest.padEnd(Math.log10(units), "0")) : 0)
}

/** The goals that go with the priorities, in their order. What they added themselves stays at the end. */
function goalsFor(ids: string[], before: string[], goals: CoralGoal[], priorities: CoralPriority[]) {
  const known = new Set(priorities.map((p) => p.id))
  const fresh = priorities.filter((p) => p.goal && ids.includes(p.id) && !before.includes(p.id) && !goals.some((g) => g.id === p.id)).map((p) => ({ id: p.id, name: p.goal ?? p.label, target: 0, monthly: 0 }))
  const kept = goals.filter((g) => !known.has(g.id) || ids.includes(g.id))
  const place = (goal: CoralGoal) => (known.has(goal.id) ? ids.indexOf(goal.id) : ids.length)
  return [...kept, ...fresh].sort((a, b) => place(a) - place(b))
}

const isAccount = (value: unknown): value is CoralAccount =>
  typeof value === "object" && value !== null && ["id", "name", "type", "balance"].every((key) => key in value)

/* ------------------------------------------------------- what it starts with */

const REASONS: CoralOption[] = [
  { id: "overview", label: "See all of my money in one place" },
  { id: "budget", label: "Make a budget and keep to it" },
  { id: "spending", label: "Know where my money goes" },
  { id: "debt", label: "Get out of debt" },
  { id: "purchase", label: "Save for something big" },
  { id: "partner", label: "Handle money with my partner" },
  { id: "investments", label: "Follow my investments" },
  { id: "other", label: "Something else" },
]
const COUNTRIES: CoralCountry[] = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "NZ", name: "New Zealand" },
]
/* Samples. Put your own prices here. */
const PLANS: CoralPlan[] = [
  { id: "yearly", per: "year", amount: 9600 },
  { id: "monthly", per: "month", amount: 1200 },
]
/* Made up. Pass the banks your connector knows, with marks you may show. */
const BANKS: CoralBank[] = [
  { id: "example-bank", name: "Example Bank", url: "bank.example.com", mark: <Mark n={1} d="M10 22V10h7a3 3 0 0 1 0 6h-7 8a3 3 0 0 1 0 6Z" /> },
  { id: "sample-savings", name: "Sample Savings", url: "savings.example.com", mark: <Mark n={2} d="M16 8v16M10 13c0-4 12-4 12 0s-12 2-12 6 12 4 12 0" /> },
  { id: "demo-card", name: "Demo Card", url: "card.example.com", mark: <Mark n={3} d="M8 11h16v10H8ZM8 15h16" /> },
  { id: "acme-bank", name: "Acme Bank", url: "acme.example.com", mark: <Mark n={4} d="M9 22 16 9l7 13M12 18h8" /> },
  { id: "test-trust", name: "Test Trust", url: "trust.example.com", mark: <Mark n={5} d="M9 10h14M16 10v13" /> },
  { id: "placeholder-union", name: "Placeholder Union", url: "union.example.com", mark: <Mark n={6} d="M10 9v8a6 6 0 0 0 12 0V9" /> },
]
const ACCOUNT_TYPES: CoralAccountType[] = [
  { id: "checking", label: "Checking" },
  { id: "savings", label: "Savings" },
  { id: "card", label: "Credit card", owed: true },
  { id: "loan", label: "Loan", owed: true },
  { id: "investment", label: "Investments" },
  { id: "cash", label: "Cash" },
]
const PRIORITIES: CoralPriority[] = [
  { id: "home", label: "Buy a home", goal: "A home", art: <HomeArt /> },
  { id: "car", label: "Buy a car", goal: "A car", art: <CarArt /> },
  { id: "family", label: "Get ready for a child" },
  { id: "emergency", label: "Have money for bad days", goal: "Money for bad days", art: <RainArt /> },
  { id: "holiday", label: "Go on a holiday", goal: "A holiday", art: <HolidayArt /> },
  { id: "budget", label: "Keep to a budget" },
  { id: "credit", label: "Get a better credit score" },
  { id: "cards", label: "Pay off my credit cards" },
  { id: "student", label: "Pay off my student loans" },
  { id: "retirement", label: "Save for retirement", goal: "Retirement", art: <LaterArt /> },
  { id: "invest", label: "Start to invest" },
  { id: "cover", label: "Get the right insurance" },
]
const DEBTS: CoralOption[] = [
  { id: "cards", label: "Credit cards with money still owed from last month" },
  { id: "student", label: "Student loans" },
  { id: "mortgage", label: "A mortgage" },
  { id: "car", label: "A car loan" },
  { id: "high", label: "Another loan at 10% interest or more" },
  { id: "low", label: "Another loan under 10% interest" },
  { id: "none", label: "None of these" },
]
const INSURANCE: CoralOption[] = [
  { id: "health", label: "Health" },
  { id: "car", label: "Car" },
  { id: "home", label: "Home or renters" },
  { id: "life", label: "Life" },
  { id: "disability", label: "Income when you can't work" },
  { id: "none", label: "None of these" },
]
const BUILD_LINES = ["Reading your answers", "Sorting what you spent", "Planning your goals", "Putting your overview together"]

/** The mark of a sample bank: a line on a circle. */
function Mark({ n, d }: { n: number; d: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="16" r="16" fill={`var(--bank-${n})`} />
      <path d={d} stroke="var(--page)" />
    </svg>
  )
}

export {
  CoralOnboardingScreen,
  type CoralAccount,
  type CoralAccountType,
  type CoralBank,
  type CoralCountry,
  type CoralGoal,
  type CoralOnboardingAnswers,
  type CoralOnboardingStep,
  type CoralOption,
  type CoralPlan,
  type CoralPriority,
}
