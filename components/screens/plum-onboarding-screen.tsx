"use client"

import "@fontsource-variable/commissioner"

import * as React from "react"

import { useDrawn, useFileUrl, useFlow, useHandOver, useOnce, useStepCall, useVisit } from "@/lib/block-hooks"
import { attempt, initials, type ActionError, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ProviderButtons } from "@/components/blocks/provider-buttons"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { CheckIcon } from "@/components/icons/check"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { HashIcon } from "@/components/icons/hash"
import { HomeIcon } from "@/components/icons/home"
import { LinkIcon } from "@/components/icons/link"
import { MoreIcon } from "@/components/icons/more"
import { PlusIcon } from "@/components/icons/plus"
import { SendIcon } from "@/components/icons/send"
import { SparklesIcon } from "@/components/icons/sparkles"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"

/*
 * The first minutes of a new team workspace, asked inside the app itself. The
 * frame and its empty sidebar are there from the first question, and what
 * they answer lands in it while they type: the name, the person, the people
 * they invite and the first channel. On a phone the sidebar is a strip at the
 * top that fills in the same way.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --plum is the main button, --plum-0 the one on the first page, --plum-2 the
 * plan you push, --off a button with nothing to send yet. --frame-* are the three
 * stops of the app frame, --chosen the row that is open in the sidebar, --face-*
 * people with no photo, and --art-* the drawing on the first page.
 */
const look = [
  "font-['Commissioner_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#faf6f3] [--surface:#ffffff] [--field:#ffffff] [--fill:#f2f2f2] [--hover:#f8f8f8]",
  "[--ink:#1d1c1d] [--ink-2:#5e5d60] [--ink-3:#6b6a6d] [--line:#dddddd] [--edge:#7c7a7f] [--ghost:#868686]",
  "[--brand:#2f6fee] [--brand-ink:#ffffff] [--link:#1264a3] [--focus:#1264a3] [--glow:0_0_0_1px_var(--focus),0_0_0_5px_rgb(18_100_163/0.3)]",
  "[--plum:#431949] [--plum-press:#5b2a62] [--plum-0:#5a2466] [--plum-0-press:#6b3078] [--plum-2:#7a3c86] [--plum-2-press:#8a4b96] [--plum-ink:#4a154b]",
  "[--off:#dddddd] [--off-ink:#4a494b] [--chip:#edf5f9] [--badge:#e3dde4] [--alert:#c01343] [--alert-chip:#fdecf0] [--ok:#2b7556] [--ok-ink:#ffffff]",
  "[--frame-1:#431848] [--frame-2:#360d3b] [--frame-3:#3a1040] [--chosen:#f9edff] [--chosen-ink:#39063a]",
  "dark:[--page:#1a1d21] dark:[--canvas:#211a23] dark:[--surface:#1f2226] dark:[--field:#1a1d21] dark:[--fill:#2d3035] dark:[--hover:#26292e]",
  "dark:[--ink:#f1f1f2] dark:[--ink-2:#b9babd] dark:[--ink-3:#a2a4a8] dark:[--line:#43464c] dark:[--edge:#85888f] dark:[--ghost:#85888f]",
  "dark:[--brand:#4d8bf5] dark:[--brand-ink:#0d1420] dark:[--link:#62b5ea] dark:[--focus:#62b5ea] dark:[--glow:0_0_0_1px_var(--focus),0_0_0_5px_rgb(98_181_234/0.3)]",
  "dark:[--plum:#93509f] dark:[--plum-press:#9d5caa] dark:[--plum-0:#93509f] dark:[--plum-0-press:#9d5caa] dark:[--plum-2:#9d5caa] dark:[--plum-2-press:#9253a0] dark:[--plum-ink:#dfa9ea]",
  "dark:[--off:#363a40] dark:[--off-ink:#b0b2b6] dark:[--chip:#213746] dark:[--badge:#43304a] dark:[--alert:#ff8ba3] dark:[--alert-chip:#47212b] dark:[--ok:#53c094] dark:[--ok-ink:#0f1d17]",
  "dark:[--frame-1:#2b0f2f] dark:[--frame-2:#1e0721] dark:[--frame-3:#240a28] dark:[--chosen:#5b2f63] dark:[--chosen-ink:#ffffff]",
  "[--face:#f8f8f8] [--face-1:#4a9bd1] [--face-2:#2b9a66] [--face-3:#d1822a] [--me:#a05ab5] [--shape:#4a2350]",
  "[--art-room:#431949] [--art-line:#2a1030] [--art-paper:#fffaf3] [--art-words:#cdbfd0] [--art-gold:#f4b445] [--art-coral:#ee7d6b] [--art-lilac:#cda8e4] [--art-teal:#5fb9ae]",
  "dark:[--art-room:#5a2864] dark:[--art-paper:#f3ebf0]",
  "[--elev-card:none] [--motion-press:1] [--settle:cubic-bezier(0.165,0.84,0.44,1)]",
  "text-[15px] leading-[22px] tracking-[-0.0125em] text-ink",
]

/* The ring is a line and a glow. The clear outline shows it in Windows high contrast, which drops shadows. */
const ring = "outline-2 outline-offset-2 outline-transparent focus-visible:shadow-(--glow) focus-visible:outline-2 focus-visible:outline-transparent"
const button = cn("h-11 md:h-9 cursor-pointer rounded-[8px] px-4 text-[15px] leading-[22px] font-[650] aria-disabled:opacity-100", ring)
const plain = cn(button, "border-line bg-surface text-ink hover:bg-surface hover:shadow-[0_1px_4px_rgb(0_0_0/0.3)]")
const link = "cursor-pointer rounded-[4px] text-(--link) hover:underline focus-ring"
const quiet = "cursor-pointer rounded-[4px] text-[13px] leading-[18px] tracking-normal text-ink-2 hover:text-ink hover:underline focus-ring disabled:pointer-events-none disabled:opacity-60"

/** How long the old question takes to leave, in milliseconds. */
const LEAVE = 120
/** How long the finished page stays before onDone, in milliseconds. */
const OPEN_AFTER = 1600
/** How many people the sidebar lists before it counts the rest. */
const LISTED = 6
/** The largest photo, in bytes. */
const PHOTO_MAX = 5 * 1024 * 1024
/** The longest workspace name. */
const NAME_MAX = 50

type PlumOnboardingStep = "welcome" | "workspace" | "name" | "team" | "project" | "plan" | "ready"

type PlumPlan = {
  id: string
  name: string
  /** Who it is for, in the corner. */
  badge?: string
  /** The large line, such as "$0" or "50% off *". */
  price: string
  /** Small, after the large line. */
  unit?: string
  /** An old price, struck through. */
  was?: string
  detail?: string
  /** What the button says. */
  action: string
  points: string[]
  /** Gives it the coloured edge and button. */
  featured?: boolean
}

type PlumOnboardingAnswers = {
  /** They ticked the box about email on the first page. */
  news: boolean
  workspace: string
  /** Anyone with the same email domain may join. */
  openToDomain: boolean
  name: string
  photo: File | null
  invites: string[]
  project: string
  /** The project as a channel name, such as "spring-launch". */
  channel: string
  /** The id of the plan, or "" when there are none. */
  plan: string
}

type PlumOnboardingActions = {
  /** They pressed the button on the first page. */
  onStart?: (details: Pick<PlumOnboardingAnswers, "news">) => SaveAnswer
  /** Make the workspace. Answer `{ error }` when the name is taken. */
  onWorkspace?: (details: Pick<PlumOnboardingAnswers, "workspace" | "openToDomain">) => SaveAnswer
  onProfile?: (details: Pick<PlumOnboardingAnswers, "name" | "photo">) => SaveAnswer
  /** Send the invitations. Not called when they skip. */
  onInvite?: (emails: string[]) => SaveAnswer
  onProject?: (details: Pick<PlumOnboardingAnswers, "project" | "channel">) => SaveAnswer
  onPlan?: (plan: string) => SaveAnswer
  /** Let them pick people from Google. Answer with the addresses. Leave out to hide the link. */
  onContacts?: () => Promise<string[] | ActionError>
  /** Go back to your sign up for another email. Shows the box about an existing team. */
  onChangeEmail?: () => void
  /** Everything is saved. Open the app. */
  onDone?: (answers: PlumOnboardingAnswers) => void
}

const EMPTY: PlumOnboardingAnswers = { news: false, workspace: "", openToDomain: false, name: "", photo: null, invites: [], project: "", channel: "", plan: "" }

/** The plans until you pass your own. */
const PLANS: PlumPlan[] = [
  {
    id: "free",
    name: "Free",
    badge: "For a team trying it out",
    price: "$0",
    unit: "USD",
    detail: "per person, per month",
    action: "Start for free",
    points: ["Messages from the last 90 days", "Calls between two people", "Ten connected apps"],
  },
  {
    id: "plus",
    name: "Plus",
    badge: "For a growing team",
    price: "Half price *",
    was: "$8",
    detail: "$4 USD per person, per month",
    action: "Upgrade to Plus",
    points: ["Every message you ever sent", "Calls for the whole team", "As many apps as you like"],
    featured: true,
  },
]

/** "Spring launch!" to "spring-launch". */
function channelName(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}_]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
}

const isEmail = (text: string) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]+$/.test(text)

function PlumOnboardingScreen({
  appName = "Plain",
  logo,
  email = "",
  domain = "",
  intro = "One place to talk, share files and make decisions with everyone you work with, instead of a pile of email threads.",
  newsLabel = "Send me an email now and then with news and tips for a new team. I can stop them at any time.",
  plans = PLANS,
  planNote = "* Half price for your first three months",
  pricingHref,
  inviteLink,
  defaultStep = "welcome",
  defaultAnswers,
  onStepChange,
  history = true,
  termsHref = "/terms",
  privacyHref = "/privacy",
  contactHref,
  className,
  ...actions
}: PlumOnboardingActions & {
  appName?: string
  /** Your mark, on the first page. */
  logo?: React.ReactNode
  /** The address they signed up with. Shown on the first page. */
  email?: string
  /** Their company's email domain. Shows the box that lets others with it join. Leave out for an address like gmail.com. */
  domain?: string
  /** Under the title of the first page. */
  intro?: string
  /** The box about email. Null leaves it out. */
  newsLabel?: React.ReactNode
  /** Pass an empty list for no plan step. */
  plans?: PlumPlan[]
  /** The small print under the plans. */
  planNote?: string
  /** Shows a link to your pricing page. */
  pricingHref?: string
  /** Shows the button that copies it. */
  inviteLink?: string
  /** Where it starts. */
  defaultStep?: PlumOnboardingStep
  /** What you know already, such as a name from their Google account. */
  defaultAnswers?: Partial<PlumOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: PlumOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  termsHref?: string
  privacyHref?: string
  /** Shows "Contact us" on the first page. */
  contactHref?: string
  className?: string
}) {
  const [answers, setAnswers] = React.useState<PlumOnboardingAnswers>({ ...EMPTY, openToDomain: domain !== "", ...defaultAnswers })
  const [first] = React.useState(answers)
  const photoUrl = useFileUrl(answers.photo)
  const flow = useFlow(defaultStep, onStepChange, { history, about: [JSON.stringify(answers), answers.photo], name: "plum-onboarding" })
  const { step, leaving: isLeaving, visit: drawn } = useDrawn(flow, flow.step === "ready" ? 0 : LEAVE)
  /* The finished page is the last question, so nothing leaves for it. */
  const leaving = isLeaving && flow.step !== "ready"
  /* The app opens by itself at the end, unless they are gone by then. */
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useVisit(() => clearTimeout(timer.current))
  /* The answers as they are now. A save that took a second must not bring back the ones it started with. */
  const latest = React.useRef(answers)
  /* They went to another step, and the old one is still moving out. */
  const moving = React.useRef(false)
  React.useLayoutEffect(() => {
    moving.current = isLeaving
  })
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  const heading = React.useRef<HTMLHeadingElement>(null)

  const order: PlumOnboardingStep[] = plans.length ? ["workspace", "name", "team", "project", "plan"] : ["workspace", "name", "team", "project"]
  const last = order[order.length - 1]
  /* Which way the last move went. Null until the first one, which leaves focus and everything on screen alone. */
  const [went, setWent] = React.useState<{ step: PlumOnboardingStep; visit: number; way: "next" | "back" | null }>({ step: flow.step, visit: flow.visit, way: null })
  const { way } = went
  if (went.visit !== flow.visit) {
    const isBack = flow.step === "welcome" || order.indexOf(flow.step) < order.indexOf(went.step)
    setWent({ step: flow.step, visit: flow.visit, way: flow.step === "ready" ? way : isBack ? "back" : "next" })
  }
  /* The finished page is the last question with everything done. */
  const done = step === "ready"
  const page = done || !["welcome", ...order].includes(step) ? last : step
  const at = order.indexOf(page)
  /* From the first change on, what arrives in the frame moves in. What was there at the start is just there. */
  const moved = way !== null || answers !== first

  /* The plans have no field to put focus in, so their title takes it. */
  React.useEffect(() => {
    if (page === "plan" && way) heading.current?.focus()
  }, [page, way, drawn])

  function patch(change: Change) {
    latest.current = { ...latest.current, ...(typeof change === "function" ? change(latest.current) : change) }
    setAnswers(latest.current)
  }

  /** The step after this one. After the last the frame is finished, and the app opens. */
  function goOn(change: Partial<PlumOnboardingAnswers> = {}) {
    /* They pressed Back while it was saving. */
    if (moving.current) return
    patch(change)
    if (page !== last) return flow.go(order[at + 1])
    /* There is no way back once the app opens. */
    flow.go("ready", "close")
    timer.current = setTimeout(open, OPEN_AFTER)
  }

  function open() {
    clearTimeout(timer.current)
    handOver(() => actions.onDone?.(latest.current))
  }

  /* The first page moves away under the frame, so its step has no question of its own. */
  const move = cn(
    "transition-[opacity,translate] duration-[120ms] ease-in",
    leaving && "opacity-0",
    leaving && (way === "back" ? "translate-x-3 rtl:-translate-x-3" : "-translate-x-3 rtl:translate-x-3"),
    "motion-reduce:translate-x-0"
  )
  const enter =
    way &&
    cn(
      "animate-in fade-in-0 duration-[420ms] ease-(--settle) motion-reduce:[--tw-enter-translate-x:0]!",
      way === "back" ? "[--tw-enter-translate-x:-24px] rtl:[--tw-enter-translate-x:24px]" : "[--tw-enter-translate-x:24px] rtl:[--tw-enter-translate-x:-24px]"
    )

  if (page === "welcome") {
    return (
      <div data-density="comfortable" className={cn(look, "flex min-h-dvh flex-col bg-page", className)}>
        <Welcome
          appName={appName}
          logo={logo}
          email={email}
          intro={intro}
          newsLabel={newsLabel}
          news={answers.news}
          onNews={(news) => patch({ news })}
          focus={way !== null}
          leaving={leaving}
          termsHref={termsHref}
          privacyHref={privacyHref}
          contactHref={contactHref}
          onChangeEmail={actions.onChangeEmail}
          onStart={() => actions.onStart?.({ news: answers.news })}
          onNext={() => flow.go("workspace")}
        />
      </div>
    )
  }

  const titles: Record<string, string> = {
    workspace: "What do you call your company or team?",
    name: "And what is your name?",
    team: `Who is joining you on the ${answers.workspace.trim() || appName} team?`,
    project: "What should your first channel be about?",
    plan: "Last thing, which plan suits your team?",
  }
  const save = { opening: done ? `Opening ${answers.workspace.trim() || appName}` : "", focus: way !== null, onOpen: open }

  return (
    <div
      data-density="comfortable"
      className={cn(
        look,
        "flex min-h-dvh flex-col bg-[linear-gradient(to_bottom_right,var(--frame-1),var(--frame-2)_50%,var(--frame-3))]",
        "md:grid md:h-dvh md:min-h-0 md:grid-cols-[70px_clamp(200px,100vw-779px,344px)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] md:pe-1 md:pt-10 md:pb-1",
        way && "animate-in fade-in-0 duration-[420ms] ease-(--settle)",
        className
      )}
    >
      <Rail answers={answers} photo={photoUrl} at={at} done={done} moved={moved} />
      <Side answers={answers} photo={photoUrl} at={at} done={done} moved={moved} />
      <Strip answers={answers} photo={photoUrl} at={at} moved={moved} />
      <main className="flex-1 rounded-t-[12px] bg-page px-5 pt-6 pb-24 max-md:overflow-x-clip md:overflow-x-clip md:overflow-y-auto md:rounded-s-none md:rounded-e-[6px] md:px-8 md:pt-16 md:pb-16 lg:px-16">
        <p role="status" className="sr-only">
          {(way || done) && !leaving && (done ? save.opening : `Step ${at + 1} of ${order.length}. ${titles[page]}`)}
        </p>
        <div key={page} inert={leaving} className={cn("@container max-w-[660px]", move, !leaving && enter)}>
          <div className="relative flex h-[18px] items-center gap-2 text-[13px] leading-[18px] tracking-normal text-ink-2">
            {!done && (
              <button
                type="button"
                aria-label="Back"
                className={cn("grid size-7 cursor-pointer place-items-center rounded-[6px] text-ink-2 hover:bg-hover hover:text-ink max-lg:-ms-1.5 lg:absolute lg:end-full lg:me-2", ring)}
                onClick={() => flow.go(at ? order[at - 1] : "welcome")}
              >
                <ChevronLeftIcon />
              </button>
            )}
            Step {at + 1} of {order.length}
          </div>
          <h1
            tabIndex={-1}
            ref={heading}
            className="mt-[9px] text-[34px] leading-9 font-[660] tracking-[-0.02em] text-balance outline-none sm:text-[40px] sm:leading-10 lg:text-[48px] lg:leading-[46px] lg:text-wrap"
          >
            {page === "team" ? (
              <>
                Who is joining you <br className="max-sm:hidden" />
                on the <span className="break-words text-(--plum-ink)">{answers.workspace.trim() || appName}</span> team?
              </>
            ) : (
              titles[page]
            )}
          </h1>
          {page === "workspace" && (
            <WorkspaceForm {...save} appName={appName} domain={domain} answers={answers} onChange={patch} onSave={actions.onWorkspace && ((details) => once("workspace", JSON.stringify(details), () => actions.onWorkspace?.(details)))} onNext={goOn} />
          )}
          {page === "name" && (
            <NameForm
              {...save}
              answers={answers}
              photo={photoUrl}
              onChange={patch}
              onPhoto={(photo) => patch({ photo })}
              onSave={actions.onProfile}
              onNext={goOn}
            />
          )}
          {page === "team" && (
            <TeamForm
              {...save}
              domain={domain}
              inviteLink={inviteLink}
              answers={answers}
              onChange={patch}
              onContacts={actions.onContacts}
              onSave={actions.onInvite && ((emails) => once("invite", emails.join(), () => actions.onInvite?.(emails)))}
              onNext={goOn}
            />
          )}
          {page === "project" && <ProjectForm {...save} answers={answers} onChange={patch} onSave={actions.onProject && ((details) => once("project", JSON.stringify(details), () => actions.onProject?.(details)))} onNext={goOn} />}
          {page === "plan" && (
            <Plans
              plans={plans}
              note={planNote}
              pricingHref={pricingHref}
              chosen={done ? answers.plan || plans[0].id : ""}
              opening={save.opening}
              onSave={actions.onPlan && ((plan) => once("plan", plan, () => actions.onPlan?.(plan)))}
              onNext={goOn}
              onOpen={open}
            />
          )}
        </div>
      </main>
    </div>
  )
}

/* ---- What they share ---- */

/** Runs one save at a time, and keeps what went wrong. */
function useSave() {
  const { pending, error, setError, call } = useStepCall()

  /** True when it worked and they are still here to go on. */
  async function save(run: () => SaveAnswer) {
    const message = await call(async () => {
      const answer = await attempt(run, "It was not saved. Try again.")
      return answer.ok ? undefined : answer.message
    })
    return message === undefined
  }

  return { pending, error, setError, save }
}

type Change = Partial<PlumOnboardingAnswers> | ((now: PlumOnboardingAnswers) => Partial<PlumOnboardingAnswers>)

type FormProps<Save> = {
  /** Take focus, on every step but the one it opened on. */
  focus: boolean
  /** What the button says when everything is done. */
  opening: string
  /** Opens the app at once, when everything is done. */
  onOpen: () => void
  answers: PlumOnboardingAnswers
  onChange: (change: Change) => void
  onSave: Save | undefined
  onNext: (change?: Partial<PlumOnboardingAnswers>) => void
}

/** Looks off until there is something to send. It still takes a press then, to say what is missing. */
function Next({ on, pending, opening, className, children = "Next", ...props }: React.ComponentProps<"button"> & { on: boolean; pending: boolean; opening?: string }) {
  return (
    <Button
      type="submit"
      aria-disabled={pending}
      className={cn(
        button,
        "min-w-[122px] text-white duration-[80ms]",
        on && !pending ? "bg-(--plum) hover:bg-(--plum-press)" : "bg-(--off) text-(--off-ink) hover:bg-(--off)",
        pending && "pointer-events-none",
        className
      )}
      {...props}
    >
      {opening ? <CheckIcon play="mount" /> : null}
      {pending ? <Spinner label="Saving" className="size-5 text-(--link)" /> : opening || children}
    </Button>
  )
}

function Problem({ id, children }: { id: string; children: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1 text-[13px] leading-[18px] text-(--alert) animate-in fade-in-0 duration-[80ms]">
      <TriangleAlertIcon play="none" className="mt-px shrink-0" />
      {children}
    </p>
  )
}

/** One line of text. `left` is how many letters still fit, shown while they type. */
function Field({ error, left, className, ...props }: React.ComponentProps<"input"> & { error: string; left?: number }) {
  const id = React.useId()

  return (
    <div className={className}>
      <div className="group/field relative max-w-[577px]">
        <input
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? id : undefined}
          className={cn(
            "block h-11 w-full min-w-0 appearance-none rounded-[4px] border border-(--edge) bg-field px-3 text-base text-ink placeholder:text-ink-2 md:h-9 md:text-[15px]",
            "outline-2 outline-transparent transition-[border-color,box-shadow] duration-[80ms] ease-out focus:border-(--focus) focus:shadow-(--glow)",
            "aria-invalid:border-(--alert) aria-invalid:focus:border-(--focus)",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_44px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            left !== undefined && "focus:pe-11"
          )}
          {...props}
        />
        {left !== undefined && (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 end-3 hidden items-center text-[13px] text-ink-2 tabular-nums group-focus-within/field:flex">
            {left}
          </span>
        )}
      </div>
      <Problem id={id}>{error}</Problem>
    </div>
  )
}

/** A face with no features, until there is a real one. */
function Person({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 124 124" aria-hidden className={className}>
      <circle cx="62" cy="48" r="28" fill="currentColor" />
      <path d="M62 83c33 0 54 15 58.500 38.500a2.500 2.500 0 0 1-2.500 2.500H6a2.500 2.500 0 0 1-2.500-2.500C8 98 29 83 62 83Z" fill="currentColor" />
    </svg>
  )
}

/* ---- The questions ---- */

function WorkspaceForm({
  focus,
  opening, onOpen,
  appName,
  domain,
  answers,
  onChange,
  onSave,
  onNext,
}: FormProps<PlumOnboardingActions["onWorkspace"]> & { appName: string; domain: string }) {
  const { pending, error, setError, save } = useSave()
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const workspace = answers.workspace.trim()

  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (opening) return onOpen()
        if (pending) return
        if (!workspace) setError("Type a name to go on. You can change it later.")
        else if (await save(() => onSave?.({ workspace, openToDomain: answers.openToDomain }))) return onNext({ workspace })
        input.current?.focus()
      }}
    >
      <p id={`${id}-about`} className="mt-6 max-w-[577px] text-pretty">
        This names your {appName} workspace, so pick something that everyone on your team will know when they see it.
      </p>
      <Field
        ref={input}
        aria-label="Company or team name"
        name="organization"
        autoComplete="organization"
        autoFocus={focus}
        className="mt-[27px]"
        placeholder="Acme, or Acme design"
        maxLength={NAME_MAX}
        left={NAME_MAX - answers.workspace.length}
        value={answers.workspace}
        error={error}
        readOnly={pending}
        onChange={(event) => {
          onChange({ workspace: event.target.value })
          setError("")
        }}
      />
      {domain && (
        <div className="mt-[27px] flex max-w-[577px] items-start gap-3">
          <Checkbox
            id={`${id}-domain`}
            className={cn("mt-1 size-[13px] rounded-[3px] [&_svg]:size-[11px]", ring)}
            checked={answers.openToDomain}
            onCheckedChange={(checked) => !pending && onChange({ openToDomain: checked === true })}
          />
          <label htmlFor={`${id}-domain`} className="min-w-0 break-words">
            People with an <b className="font-[650]">@{domain}</b> email can join without an invitation.
          </label>
        </div>
      )}
      <Next on={workspace !== ""} pending={pending} opening={opening} className="mt-7" />
    </form>
  )
}

function NameForm({
  focus,
  opening, onOpen,
  answers,
  photo,
  onChange,
  onPhoto,
  onSave,
  onNext,
}: FormProps<PlumOnboardingActions["onProfile"]> & { photo: string; onPhoto: (photo: File | null) => void }) {
  const { pending, error, setError, save } = useSave()
  const [wrongPhoto, setWrongPhoto] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const file = React.useRef<HTMLInputElement>(null)
  const choose = React.useRef<HTMLButtonElement>(null)
  const id = React.useId()
  const name = answers.name.trim()

  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (opening) return onOpen()
        if (pending) return
        if (!name) setError("Type your name to go on.")
        else if (await save(() => onSave?.({ name, photo: answers.photo }))) return onNext({ name })
        input.current?.focus()
      }}
    >
      <p className="mt-6 max-w-[577px] text-pretty">Your name and your photo show beside everything you write, so people know who they are talking to.</p>
      <Field
        ref={input}
        aria-label="Your full name"
        name="name"
        autoComplete="name"
        autoFocus={focus}
        className="mt-[27px]"
        placeholder="Your full name"
        maxLength={80}
        value={answers.name}
        error={error}
        readOnly={pending}
        onChange={(event) => {
          onChange({ name: event.target.value })
          setError("")
        }}
      />
      <div role="group" aria-labelledby={`${id}-photo`} aria-describedby={`${id}-photo-help`}>
        <p id={`${id}-photo`} className="mt-[29px]">
          <span className="font-[650]">Your photo</span> <span className="text-ink-2">(optional)</span>
        </p>
        <p id={`${id}-photo-help`} className="mt-1">
          A clear picture of your face works best, in PNG or JPG.
        </p>
        <div className="mt-[15px] size-31 overflow-hidden rounded-[8px] bg-hover text-(--ghost)">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- a picture from their own device, which no server has yet
            <img key={photo} src={photo} alt="The photo you chose" className="size-full object-cover animate-in fade-in-0 duration-[420ms] ease-(--settle)" />
          ) : (
            <Person className="size-full" />
          )}
        </div>
        <input
          ref={file}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          hidden
          onChange={(event) => {
            const picked = event.target.files?.[0]
            /* So the same file can be chosen again. */
            event.target.value = ""
            if (!picked) return
            const wrong = !picked.type.startsWith("image/") ? "That file is not a picture. Choose a PNG or a JPG." : picked.size > PHOTO_MAX ? "That picture is over 5 MB. Choose a smaller one." : ""
            setWrongPhoto(wrong)
            if (!wrong) onPhoto(picked)
          }}
        />
        <div className="mt-5 flex items-center gap-4">
          <Button
            ref={choose}
            type="button"
            variant="outline"
            aria-describedby={wrongPhoto ? `${id}-photo-error` : undefined}
            className={cn(plain, "min-w-[122px]")}
            onClick={() => !pending && file.current?.click()}
          >
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo && (
            <button
              type="button"
              className={quiet}
              disabled={pending}
              onClick={() => {
                onPhoto(null)
                choose.current?.focus()
              }}
            >
              Remove photo
            </button>
          )}
        </div>
        <Problem id={`${id}-photo-error`}>{wrongPhoto}</Problem>
      </div>
      <Next on={name !== ""} pending={pending} opening={opening} className="mt-7" />
    </form>
  )
}

function TeamForm({
  focus,
  opening, onOpen,
  domain,
  inviteLink,
  answers,
  onChange,
  onContacts,
  onSave,
  onNext,
}: FormProps<PlumOnboardingActions["onInvite"]> & { domain: string; inviteLink?: string; onContacts: PlumOnboardingActions["onContacts"] }) {
  const { pending, error, setError, save } = useSave()
  const [text, setText] = React.useState("")
  /* The contacts link locks after it worked, because it mostly leaves the page. Here they stay, so it starts over. */
  const [round, setRound] = React.useState(0)
  /* Who came or went last, for somebody who can't see the box. */
  const [said, setSaid] = React.useState("")
  const [picking, setPicking] = React.useState(false)
  useVisit(() => setPicking(false))
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const emails = answers.invites

  /** The list with what was typed. */
  function withText(raw: string, list = emails) {
    const next = [...list]
    for (const part of raw.split(/[\s,;]+/)) if (part && !next.some((one) => one.toLowerCase() === part.toLowerCase())) next.push(part)
    return next
  }
  function tell(next: string[], before = emails) {
    const came = next.filter((one) => !before.includes(one))
    const went = before.filter((one) => !next.includes(one))
    const who = came.length ? came : went
    if (who.length) setSaid(`${who.length > 3 ? `${who.length} people` : who.join(", ")} ${came.length ? "added" : "removed"}. ${next.length} in all.`)
  }
  function add(raw: string) {
    const next = withText(raw)
    if (next.length !== emails.length) {
      onChange({ invites: next })
      tell(next)
    }
    setText("")
    return next
  }
  function remove(email: string) {
    if (pending) return
    const next = emails.filter((one) => one !== email)
    onChange({ invites: next })
    tell(next)
    setError("")
    input.current?.focus()
  }

  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (opening) return onOpen()
        if (pending || picking) return
        const invites = add(text)
        const wrong = invites.filter((one) => !isEmail(one))
        if (!invites.length) setError("Add an email address, or skip this for now.")
        else if (wrong.length) setError(wrong.length === 1 ? `${wrong[0]} is not a whole email address.` : `${wrong.length} of these are not whole email addresses.`)
        else if (await save(() => onSave?.(invites))) return onNext({ invites })
        input.current?.focus()
      }}
    >
      <div className="mt-[33px] flex min-h-[22px] max-w-[577px] flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px] tracking-normal">
        <label htmlFor={`${id}-emails`} className="font-[650]">
          Add people by email
        </label>
        {onContacts && (
          <ProviderButtons
            key={round}
            providers={["google"]}
            verb="Add from"
            disabled={pending}
            className="-my-1.5 [&_[data-slot=field-error]:empty]:hidden"
            buttonClassName="h-7 gap-1.5 rounded-[4px] border-0 bg-transparent px-0 text-[13px] font-[650] text-(--link) hover:bg-transparent hover:underline has-[>svg:first-child]:ps-0 [&_svg]:size-[18px]! aria-disabled:opacity-60"
            onProvider={async () => {
              setError("")
              setPicking(true)
              const answer = await attempt(onContacts, "Your contacts did not open. Try again.")
              /* They skipped this step while their contacts were open. */
              if (!input.current) return
              if (!answer.ok) setError(answer.message)
              else
                onChange((now) => {
                  const invites = withText(answer.value.join(","), now.invites)
                  tell(invites, now.invites)
                  return { invites }
                })
              setPicking(false)
              setRound(round + 1)
              input.current.focus()
            }}
          />
        )}
      </div>
      <div
        className={cn(
          "mt-3.5 flex min-h-32 max-w-[577px] cursor-text flex-wrap content-start items-start gap-1.5 rounded-[4px] border border-(--edge) bg-field p-[11px] pt-3",
          "outline-2 outline-transparent transition-[border-color,box-shadow] duration-[80ms] ease-out has-[input:focus]:border-(--focus) has-[input:focus]:shadow-(--glow)",
          error && "border-(--alert)"
        )}
        /* A press on the empty part of the box goes to the input. */
        onMouseDown={(event) => {
          if (event.target !== event.currentTarget && !(event.target instanceof HTMLUListElement)) return
          event.preventDefault()
          input.current?.focus()
        }}
      >
        <ul aria-label="People to invite" className="contents">
          {emails.map((one) => {
            const good = isEmail(one)
            return (
              <li
                key={one}
                className={cn(
                  "flex h-[26px] max-w-full items-center gap-1.5 rounded-[3px] ps-2 pe-1 font-[650] animate-in fade-in-0 zoom-in-95 duration-[180ms] ease-(--settle) motion-reduce:[--tw-enter-scale:1]!",
                  good ? "bg-(--chip)" : "bg-(--alert-chip) text-(--alert)"
                )}
              >
                {good ? <SendIcon play="mount" className="shrink-0" /> : <TriangleAlertIcon play="none" className="shrink-0" />}
                <span className="truncate">{one}</span>
                {!good && <span className="sr-only">, not a whole address</span>}
                <button
                  type="button"
                  aria-label={`Remove ${one}`}
                  className="relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-[4px] hover:bg-ink/8 focus-ring-inset max-md:after:absolute max-md:after:-inset-2"
                  onClick={() => remove(one)}
                >
                  <XIcon />
                </button>
              </li>
            )
          })}
        </ul>
        <input
          ref={input}
          id={`${id}-emails`}
          name="emails"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          autoFocus={focus}
          value={text}
          readOnly={pending}
          placeholder={emails.length ? undefined : `mia@${domain || "example.com"}, sam@${domain || "example.com"}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-[26px] min-w-[14ch] flex-1 bg-transparent text-base outline-none placeholder:text-ink-2 md:text-[15px]"
          onChange={(event) => {
            setError("")
            const typed = event.target.value
            if (/[\s,;]/.test(typed.trimStart())) add(typed)
            else setText(typed)
          }}
          onBlur={() => add(text)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            /* Enter adds what is typed. With nothing typed it goes on. */
            if (event.key === "Enter" && text) {
              event.preventDefault()
              add(text)
            } else if (event.key === "Backspace" && !text && emails.length && !event.repeat && !pending) remove(emails[emails.length - 1])
          }}
        />
      </div>
      <Problem id={`${id}-error`}>{error}</Problem>
      <p role="status" className="sr-only">
        {said}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Next on={(emails.length > 0 || text !== "") && !picking} pending={pending} opening={opening} />
        {inviteLink && <CopyLink value={inviteLink} />}
        <button type="button" disabled={pending} className={quiet} onClick={() => onNext({ invites: [] })}>
          Skip for now
        </button>
      </div>
    </form>
  )
}

function CopyLink({ value }: { value: string }) {
  const [said, setSaid] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <Button
      type="button"
      variant="outline"
      className={cn(plain, "min-w-[151px] gap-1 px-3")}
      onClick={async () => {
        const copied = await attempt(() => navigator.clipboard.writeText(value), "")
        setSaid(copied.ok ? "Link copied" : "Not copied")
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setSaid(""), 2000)
      }}
    >
      {said === "Link copied" ? <CheckIcon play="mount" className="text-(--ok)" /> : <LinkIcon />}
      <span aria-live="polite">{said || "Copy invite link"}</span>
    </Button>
  )
}

function ProjectForm({ focus, opening, onOpen, answers, onChange, onSave, onNext }: FormProps<PlumOnboardingActions["onProject"]>) {
  const { pending, error, setError, save } = useSave()
  const input = React.useRef<HTMLInputElement>(null)
  const project = answers.project.trim()

  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (opening) return onOpen()
        if (pending) return
        const channel = answers.channel
        if (!project) setError("Type a project, an event, or anything you talk about.")
        else if (!channel) setError("Use a letter or a number, so the channel has a name.")
        else if (await save(() => onSave?.({ project, channel }))) return onNext({ project })
        input.current?.focus()
      }}
    >
      <p className="mt-6 max-w-[577px] text-pretty">A launch, an event, a client, anything you talk about a lot. You can add more channels later.</p>
      <Field
        ref={input}
        aria-label="What your first channel is about"
        name="project"
        autoComplete="off"
        autoFocus={focus}
        className="mt-[27px]"
        placeholder="Spring launch, or hiring plan"
        maxLength={80}
        value={answers.project}
        error={error}
        readOnly={pending}
        onChange={(event) => {
          onChange({ project: event.target.value, channel: channelName(event.target.value) })
          setError("")
        }}
      />
      <Next on={project !== ""} pending={pending} opening={opening} className="mt-7" />
    </form>
  )
}

function Plans({
  plans,
  note,
  pricingHref,
  chosen,
  opening,
  onSave,
  onNext,
  onOpen,
}: {
  plans: PlumPlan[]
  note?: string
  pricingHref?: string
  /** The one that is saved, once it is. */
  chosen: string
  opening: string
  onSave: PlumOnboardingActions["onPlan"]
  onNext: (change: Partial<PlumOnboardingAnswers>) => void
  /** They could not wait for the app to open. */
  onOpen: () => void
}) {
  const { pending, error, save } = useSave()
  const [pressed, setPressed] = React.useState("")
  const id = React.useId()

  return (
    <div>
      <p className="mt-6">Pick a plan to start with:</p>
      <ul className="mt-[23px] flex max-w-[570px] flex-wrap gap-2.5 @max-[569px]:flex-col">
        {plans.map((plan, n) => {
          const busy = pending && pressed === plan.id
          const picked = chosen === plan.id
          return (
            <li
              key={plan.id}
              className={cn(
                "flex min-h-[283px] w-[280px] flex-col rounded-[12px] border border-line bg-surface px-4 pt-[17px] pb-[26px] text-[13px] leading-[18px] tracking-normal shadow-[0_4px_12px_rgb(0_0_0/0.09)] @max-[569px]:w-full",
                plan.featured && "border-2 border-(--plum-2) px-[15px] pt-4",
                "transition-opacity duration-[420ms]",
                opening && !picked && "opacity-55"
              )}
            >
              <div className="flex min-h-[27px] items-center justify-between gap-3">
                <h2 id={`${id}-${n}`} className="text-[18px] leading-6 font-[800] tracking-[-0.02em]">
                  {plan.name}
                </h2>
                {plan.badge && (
                  <span className={cn("flex items-center gap-1 rounded-[4px] px-2.5 py-[4.5px]", plan.featured ? "bg-(--badge) text-(--plum-ink) ps-2" : "bg-fill")}>
                    {plan.featured && <SparklesIcon variant="solid" play="none" className="shrink-0" />}
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="mt-3.5 text-[15px] leading-9">
                <span className="me-1 text-[28px] font-[780] tracking-[-0.035em]">{plan.price}</span> {plan.unit}
              </p>
              <p className="mt-[3px]">
                {plan.was && (
                  <>
                    <span className="sr-only">Was </span>
                    <s>{plan.was}</s>
                    <span className="sr-only">, now</span>{" "}
                  </>
                )}
                {plan.detail}
              </p>
              <Button
                type="button"
                variant="outline"
                aria-describedby={`${id}-${n}`}
                aria-disabled={pending || (opening !== "" && !picked)}
                className={cn(
                  plain,
                  "mt-4 w-full",
                  plan.featured && "border-transparent bg-(--plum-2) text-white hover:bg-(--plum-2-press)",
                  (pending || (opening && !picked)) && "pointer-events-none border-transparent bg-(--off) text-(--off-ink)",
                  picked && "border-transparent bg-(--ok) text-(--ok-ink) hover:bg-(--ok)"
                )}
                onClick={async () => {
                  if (picked) return onOpen()
                  if (pending || opening) return
                  setPressed(plan.id)
                  if (await save(() => onSave?.(plan.id))) onNext({ plan: plan.id })
                }}
              >
                {picked && <CheckIcon play="mount" />}
                {busy ? <Spinner label="Saving" className="size-5 text-(--link)" /> : <span className="truncate">{picked ? opening : plan.action}</span>}
              </Button>
              {/* Under the button they pressed. Below the cards it is off a phone's screen. */}
              {pressed === plan.id && <Problem id={`${id}-error`}>{error}</Problem>}
              <ul className="mt-[13px] grid gap-1.5">
                {plan.points.map((point) => (
                  <li key={point} className="flex items-start">
                    {plan.featured ? (
                      <CheckIcon variant="solid" play="none" className="me-2.5 size-[18px] shrink-0 text-(--ok)" />
                    ) : (
                      <span aria-hidden className="mt-[7px] me-[13px] size-[5px] shrink-0 rounded-full bg-current" />
                    )}
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
      <div className="mt-[42px] grid justify-items-start gap-2 text-[13px] leading-[18px] tracking-normal">
        {pricingHref && (
          <a href={pricingHref} className={cn(link, "flex items-center gap-0.5")}>
            Compare the plans on our pricing page
            <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
          </a>
        )}
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}

/* ---- The app that fills in ----
 *
 * All of it is decoration: it says again what is in the fields. A part that is
 * waiting is dim, one that has its answer is lit, and what arrives makes room
 * for itself first.
 */

const lit = (on: boolean, dim = "opacity-37") => cn("transition-opacity duration-[420ms] ease-(--settle)", !on && dim)
/** The colours of people with no photo, in turn. */
const FACES = ["text-(--face-1)", "text-(--face-2)", "text-(--face-3)", "text-(--me)"]
const nameOf = (email: string) => email.split("@")[0]

type PreviewProps = { answers: PlumOnboardingAnswers; at: number; moved: boolean }

/** Makes room for what is in it, and gives the room back when it is empty. */
function Room({ open, moved, children }: { open: boolean; moved: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[420ms] ease-(--settle) motion-reduce:transition-[opacity]",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
        moved && "starting:grid-rows-[0fr] starting:opacity-0"
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

function Rail({ answers, photo, at, done, moved }: PreviewProps & { photo: string; done: boolean }) {
  const letter = initials(answers.workspace).slice(0, 1)
  const home = answers.invites.some(isEmail) || answers.channel !== "" || at > 2 || done
  const tile = "grid size-9 place-items-center rounded-[8px] bg-white/23 text-white"

  return (
    <div aria-hidden className="flex flex-col items-center pt-2 pb-5 text-[11px] leading-3 text-white select-none max-md:hidden">
      <div className={cn(tile, "text-[18px] font-[650] ring-1 ring-white/10 transition-[opacity,scale] duration-[420ms] ease-(--settle)", !letter && "scale-75 opacity-0")}>
        {letter}
      </div>
      <div className={cn("mt-5 grid justify-items-center gap-1 font-[650]", lit(home))}>
        <span className={tile}>
          <HomeIcon size={20} variant={home ? "solid" : "outline"} play="none" />
        </span>
        Home
      </div>
      <div className={cn("mt-4 grid justify-items-center gap-[5px] font-[600]", lit(done))}>
        <span className="grid size-9 place-items-center">
          <MoreIcon size={20} variant="solid" play="none" />
        </span>
        More
      </div>
      <div className="mt-auto grid justify-items-center gap-4">
        <span className={cn("grid size-9 place-items-center rounded-full bg-white/23 transition-[opacity,scale] duration-[420ms] ease-(--settle)", !done && "scale-75 opacity-0")}>
          <PlusIcon size={18} play="none" />
        </span>
        <Me answers={answers} photo={photo} shown={at > 0} moved={moved} />
      </div>
    </div>
  )
}

/** Them: a shape, then their initials, then their photo. */
function Me({ answers, photo, shown, moved }: { answers: PlumOnboardingAnswers; photo: string; shown: boolean; moved: boolean }) {
  const named = initials(answers.name)
  return (
    <span
      className={cn(
        "relative block size-8 overflow-hidden rounded-[8px] bg-white/23 text-[13px] text-white transition-[opacity,background-color] duration-[420ms] ease-(--settle)",
        !shown && !named && "opacity-0",
        (named || photo) && "bg-(--me)"
      )}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a picture from their own device, which no server has yet
        <img key={photo} src={photo} alt="" className={cn("size-full object-cover transition-opacity duration-[420ms]", moved && "starting:opacity-0")} />
      ) : named ? (
        <span className="grid size-full place-items-center font-[650] tracking-normal">{named}</span>
      ) : (
        <Person className="size-full text-(--shape)" />
      )}
    </span>
  )
}

function Side({ answers, photo, at, done, moved }: PreviewProps & { photo: string; done: boolean }) {
  const people = answers.invites.filter(isEmail)
  const channel = answers.channel
  const heading = (on: boolean) => cn("flex h-7 items-center px-4 text-[13px] leading-[18px] font-[620]", lit(on, "opacity-75"))
  const row = "flex h-7 items-center rounded-[6px] font-[430]"

  return (
    <div aria-hidden className="overflow-hidden rounded-s-[6px] bg-white/11 text-white select-none max-md:hidden">
      <p className="flex h-[49px] items-center px-4 pb-0.5 text-[18px] font-[800] tracking-[-0.025em]">
        <span className="truncate">{answers.workspace}</span>
      </p>
      <Room open={at > 2 || channel !== ""} moved={false}>
        <p className={heading(channel !== "")}>Channels</p>
        <div className="mx-2 mb-3 h-7">
          <p
            className={cn(
              row,
              "gap-1.5 ps-3.5 pe-2 transition-[opacity,translate,background-color,color] duration-[420ms] ease-(--settle)",
              !channel && "-translate-y-1 opacity-0 motion-reduce:translate-y-0",
              done && "bg-(--chosen) text-(--chosen-ink)"
            )}
          >
            <HashIcon size={16} play="none" className="shrink-0" />
            <span className="truncate">{channel}</span>
          </p>
        </div>
      </Room>
      <Room open={at > 1 || people.length > 0} moved={false}>
        <p className={heading(people.length > 0 || done)}>Direct messages</p>
        {people.slice(0, LISTED).map((one, n) => (
          <Room key={one} open moved={moved}>
            <p className={cn(row, "mx-2 gap-2 ps-3 pe-2")}>
              <span className={cn("size-5 shrink-0 overflow-hidden rounded-[5px] bg-(--face)", FACES[n % FACES.length])}>
                <Person className="size-full" />
              </span>
              <span className="truncate">{nameOf(one)}</span>
            </p>
          </Room>
        ))}
        {people.length > LISTED && <p className={cn(row, "mx-2 ps-10 opacity-75")}>and {people.length - LISTED} more</p>}
        <Room open={done && answers.name !== ""} moved={false}>
          <p className={cn(row, "mx-2 gap-2 ps-3 pe-2")}>
            <span className="grid size-5 shrink-0 place-items-center overflow-hidden rounded-[5px] bg-(--me) text-[9px] font-[700] tracking-normal">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- a picture from their own device, which no server has yet
                <img src={photo} alt="" className="size-full object-cover" />
              ) : (
                initials(answers.name)
              )}
            </span>
            <span className="truncate">{answers.name}</span>
            <span className="opacity-75">you</span>
          </p>
        </Room>
      </Room>
    </div>
  )
}

/** The same sidebar on a phone, as a strip over the question. */
function Strip({ answers, photo, at, moved }: PreviewProps & { photo: string }) {
  const people = answers.invites.filter(isEmail)
  const letter = initials(answers.workspace).slice(0, 1)

  return (
    <div aria-hidden className="px-5 text-white select-none md:hidden">
      <div className="flex h-14 items-center gap-3">
        <span className={cn("grid size-8 shrink-0 place-items-center rounded-[8px] bg-white/23 font-[650]", lit(letter !== ""))}>{letter}</span>
        <span className="min-w-0 flex-1 truncate text-[17px] font-[800] tracking-[-0.025em]">{answers.workspace}</span>
        <Me answers={answers} photo={photo} shown={at > 0} moved={moved} />
      </div>
      <Room open={answers.channel !== "" || people.length > 0} moved={false}>
        <div className="flex h-11 items-start gap-4 pt-1">
          {answers.channel && (
            <span className="flex min-w-0 items-center gap-1.5">
              <HashIcon play="none" className="shrink-0" />
              <span className="truncate">{answers.channel}</span>
            </span>
          )}
          {people.length > 0 && (
            <span className="flex min-w-0 shrink-0 items-center gap-1.5">
              {people.slice(0, 4).map((one, n) => (
                <span key={one} className={cn("size-5 overflow-hidden rounded-[5px] bg-(--face)", FACES[n % FACES.length], "transition-opacity duration-[420ms]", moved && "starting:opacity-0")}>
                  <Person className="size-full" />
                </span>
              ))}
              {people.length > 4 ? `+${people.length - 4}` : people.length === 1 && !answers.channel && <span className="max-w-40 truncate">{nameOf(people[0])}</span>}
            </span>
          )}
        </div>
      </Room>
    </div>
  )
}

/* ---- The first page ---- */

function Welcome({
  appName,
  logo,
  email,
  intro,
  newsLabel,
  news,
  onNews,
  focus,
  leaving,
  termsHref,
  privacyHref,
  contactHref,
  onChangeEmail,
  onStart,
  onNext,
}: {
  appName: string
  logo?: React.ReactNode
  email: string
  intro: string
  newsLabel: React.ReactNode
  news: boolean
  onNews: (news: boolean) => void
  focus: boolean
  leaving: boolean
  termsHref: string
  privacyHref: string
  contactHref?: string
  onChangeEmail?: () => void
  onStart: () => SaveAnswer
  onNext: () => void
}) {
  const { pending, error, save } = useSave()
  const heading = React.useRef<HTMLHeadingElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])
  const legal = "text-inherit underline decoration-current/40 underline-offset-2 hover:decoration-current rounded-[2px] focus-ring"

  return (
    <div inert={leaving} className={cn("flex flex-1 flex-col transition-opacity duration-[120ms]", leaving && "opacity-0", focus && !leaving && "animate-in fade-in-0 duration-[420ms]")}>
      <main className="bg-canvas px-5 pt-8 pb-12 md:pt-12 md:pb-[49px]">
        <p className="flex h-[26px] items-center justify-center gap-2 text-[23px] leading-none font-[750] tracking-[-0.03em]">
          {logo}
          {appName}
        </p>
        {email && (
          <p className="mx-auto mt-[17px] flex min-h-8 w-fit max-w-full flex-wrap items-center justify-center gap-x-1.5 rounded-[16px] bg-surface px-4 py-1.5 text-[13px] leading-5 tracking-normal">
            <span>Signed up as</span>
            <b className="min-w-0 font-[650] break-all">{email}</b>
            {onChangeEmail && (
              <button type="button" className="ms-1 cursor-pointer rounded-[4px] text-ink-2 hover:text-ink hover:underline focus-ring" onClick={onChangeEmail}>
                Change
              </button>
            )}
          </p>
        )}
        <div className="mx-auto mt-9 grid max-w-[800px] gap-10 md:grid-cols-[minmax(0,406px)_minmax(0,342px)] md:justify-between md:gap-6">
          <div>
            <h1 ref={heading} tabIndex={-1} className="text-[38px] leading-[42px] font-[660] tracking-[-0.016em] outline-none md:text-[44px] md:leading-12">
              Start your team <br />
              on {appName}
            </h1>
            <p className="mt-[21px] text-[18px] leading-[27px]">{intro}</p>
            <Button
              type="button"
              aria-disabled={pending}
              className={cn(button, "mt-[19px] w-full rounded-[12px] md:h-11 bg-(--plum-0) text-[18px] text-white hover:bg-(--plum-0-press)", pending && "pointer-events-none bg-(--off)")}
              onClick={async () => {
                if (!pending && (await save(onStart))) onNext()
              }}
            >
              {pending ? <Spinner label="Saving" className="size-5 text-(--link)" /> : "Create a workspace"}
            </Button>
            <Problem id={`${id}-error`}>{error}</Problem>
            <div className="mt-[15px] grid gap-[15px] text-[13px] leading-[18px] tracking-normal text-ink-2">
              {newsLabel && (
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`${id}-news`}
                    className={cn("mt-0.5 size-[13px] rounded-[3px] [&_svg]:size-[11px]", ring)}
                    checked={news}
                    onCheckedChange={(checked) => onNews(checked === true)}
                  />
                  <label htmlFor={`${id}-news`}>{newsLabel}</label>
                </div>
              )}
              <p>
                By going on you agree to our{" "}
                <a href={termsHref} className={legal}>
                  terms of service
                </a>
                , for you and for everyone you invite. What we keep about you, and what we do with it, is in our{" "}
                <a href={privacyHref} className={legal}>
                  privacy policy
                </a>
                .
              </p>
            </div>
          </div>
          <Talk />
        </div>
      </main>
      <div className="px-5 pt-12 pb-7 text-center text-ink-2">
        {email && onChangeEmail && (
          <section className="mx-auto max-w-[800px] rounded-[4px] border border-line px-5 pt-[41px] pb-12">
            <h2 className="text-[18px] leading-6 font-[780]">Looking for your team?</h2>
            <p className="mx-auto mt-2 max-w-[400px] break-words">There is no workspace that {email} can join. Your team may know you by another address.</p>
            <Button type="button" variant="outline" className={cn(plain, "mt-[19px]")} onClick={onChangeEmail}>
              Use a different email
            </Button>
          </section>
        )}
        <p className={cn("flex justify-center gap-5", email && onChangeEmail && "mt-[33px]")}>
          <a href={privacyHref} className="rounded-[4px] hover:underline focus-ring">
            Privacy and terms
          </a>
          {contactHref && (
            <a href={contactHref} className="rounded-[4px] hover:underline focus-ring">
              Contact us
            </a>
          )}
        </p>
      </div>
    </div>
  )
}

/*
 * A team talking in one place: one big speech bubble, and everybody in it is a
 * speech bubble too. They come in one by one when the page opens, and turn
 * their eyes to the last one. With less motion they are all there already.
 */
const TALK = `
@keyframes plum-join{0%{scale:0.4;opacity:0}40%{opacity:1}100%{scale:1;opacity:1}}
@keyframes plum-look{0%{translate:0 0}}
@media (prefers-reduced-motion:reduce){.plum-join,.plum-look{animation:none!important}}
`

/** One of them. x and y are the middle of the face, look is where the eyes end up, and after is the wait in milliseconds. */
const TEAM = [
  { fill: "var(--art-gold)", body: "M54 30h72a32 32 0 0 1 32 32v28a32 32 0 0 1-32 32H30a8 8 0 0 1-8-8V62a32 32 0 0 1 32-32Z", from: "22px 122px", x: 88, y: 68, look: "5px 4px", mouth: "M-10 14h20c0 8-4 13-10 13s-10-5-10-13Z", open: true, after: 120 },
  { fill: "var(--art-teal)", body: "M64 134a42 42 0 0 1 42 42v30a8 8 0 0 1-8 8H60a38 38 0 0 1-38-38 42 42 0 0 1 42-42Z", from: "106px 214px", x: 63, y: 168, look: "5px 0", mouth: "M-6 14c3 4 9 4 12 0", after: 260 },
  { fill: "var(--art-lilac)", body: "M250 92h34a36 36 0 0 1 36 36v78a8 8 0 0 1-8 8h-62a36 36 0 0 1-36-36v-50a36 36 0 0 1 36-36Z", from: "320px 214px", x: 266, y: 140, look: "-6px 2px", mouth: "M-7 15c4 5 10 5 14 0", after: 400 },
  { fill: "var(--art-coral)", body: "M160 134a42 42 0 0 1 42 42 38 38 0 0 1-38 38h-38a8 8 0 0 1-8-8v-30a42 42 0 0 1 42-42Z", from: "118px 214px", x: 160, y: 168, look: "0 -4px", mouth: "M-8 14h16c0 6-3 10-8 10s-8-4-8-10Z", open: true, after: 900 },
]

const join = "plum-join animate-[plum-join_420ms_cubic-bezier(0.2,1.3,0.4,1)_both]"

function Talk() {
  return (
    <svg viewBox="0 0 342 284" aria-hidden className="mx-auto w-full max-w-[342px] md:mt-[11px]">
      <style>{TALK}</style>
      <path d="M32 8h278a32 32 0 0 1 32 32v164a32 32 0 0 1-32 32H104c-8 22-28 38-56 44 10-12 15-27 15-44H32a32 32 0 0 1-32-32V40A32 32 0 0 1 32 8Z" fill="var(--art-room)" />

      {/* What somebody wrote, and a heart for it. */}
      <g className={join} style={{ transformOrigin: "320px 30px", animationDelay: "560ms" }}>
        <path d="M194 30h118a8 8 0 0 1 8 8v18a24 24 0 0 1-24 24H194a24 24 0 0 1-24-24v-2a24 24 0 0 1 24-24Z" fill="var(--art-paper)" />
        <path d="M193 47h104M193 63h62" stroke="var(--art-words)" strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className={join} style={{ transformOrigin: "186px 107px", animationDelay: "1300ms" }}>
        <circle cx="186" cy="107" r="16" fill="var(--art-paper)" />
        <path d="M186 115.500c-5-3.500-8.500-6.500-8.500-10.300a4.700 4.700 0 0 1 8.500-2.700 4.700 4.700 0 0 1 8.500 2.700c0 3.800-3.500 6.800-8.500 10.300Z" fill="var(--art-coral)" />
      </g>

      {TEAM.map((one) => (
        <g key={one.fill} className={join} style={{ transformOrigin: one.from, animationDelay: `${one.after}ms` }}>
          <path d={one.body} fill={one.fill} />
          <g transform={`translate(${one.x} ${one.y})`} stroke="var(--art-line)" strokeLinecap="round">
            <path
              d="M-14 0h.01M14 0h.01"
              strokeWidth="10"
              className="plum-look animate-[plum-look_420ms_cubic-bezier(0.165,0.84,0.44,1)_1150ms_backwards]"
              style={{ translate: one.look }}
            />
            <path d={one.mouth} strokeWidth="3" strokeLinejoin="round" fill={one.open ? "var(--art-line)" : "none"} />
          </g>
        </g>
      ))}
    </svg>
  )
}

export { PlumOnboardingScreen, type PlumOnboardingActions, type PlumOnboardingAnswers, type PlumOnboardingStep, type PlumPlan }
