"use client"

import "@fontsource-variable/inter"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { KeyIcon } from "@/components/icons/key"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a product with a friendly voice: one cream card under a blue
 * sky, buttons with a thick lower edge that sinks, and two code comments that
 * type themselves in the corner of the window. A step that belongs to the same
 * form slides open inside the card. A step that is another page rises in.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --sky-1 to 3 are the page, --frame the edge under the main button, --edge and
 * --shelf the same for a quiet button, --note the comments.
 */
const look = [
  "font-['Inter_Variable',system-ui,sans-serif] tracking-[-0.29px]",
  "[--page:#dbe8f4] [--sky-1:#eef4fa] [--sky-2:#dbe8f4] [--sky-3:#c4d8ea] [--glow:rgb(255_255_255/0.55)]",
  "[--surface:#f6f5f0] [--field:#ffffff] [--hover:#f2f2f0] [--tint:rgb(0_0_0/0.075)] [--card-line:#e3e0d4] [--card-shadow:rgb(20_44_72/0.18)]",
  "[--ink:#111111] [--ink-2:#404040] [--ink-3:#666666] [--line:#86887d] [--line-soft:#dbded4] [--edge:#86887d] [--shelf:#e1dddd]",
  "[--brand:#f7a501] [--brand-ink:#111111] [--frame:#9d6a12] [--frame-hover:#7d5002]",
  "[--link:#bd3c00] [--link-hover:#a03300] [--mention:#1b5fcc] [--focus:#e04700] [--danger:#bd2f05] [--danger-ink:var(--danger)] [--ok:#388600] [--note:rgb(30_56_84/0.82)] [--foot:#46525e]",
  "dark:[--page:#132237] dark:[--sky-1:#0c1627] dark:[--sky-2:#132237] dark:[--sky-3:#1c3150] dark:[--glow:rgb(120_160_220/0.14)]",
  "dark:[--surface:#23241f] dark:[--field:#171814] dark:[--hover:#33352d] dark:[--tint:rgb(255_255_255/0.1)] dark:[--card-line:#3d3f36] dark:[--card-shadow:rgb(0_0_0/0.45)]",
  "dark:[--ink:#f4f4ef] dark:[--ink-2:#c9cbc0] dark:[--ink-3:#a2a497] dark:[--line:#797b6e] dark:[--line-soft:#45473d] dark:[--edge:#797b6e] dark:[--shelf:#3a3c33]",
  "dark:[--frame:#96640a] dark:[--frame-hover:#c98a10]",
  "dark:[--link:#ff8b4d] dark:[--link-hover:#ffa674] dark:[--mention:#8ab8ff] dark:[--focus:#ff7a33] dark:[--danger:#ff8d6b] dark:[--ok:#74c443] dark:[--note:rgb(196_216_244/0.74)] dark:[--foot:#a9bbd4]",
  "[--elev-card:none] [--motion-press:1]",
]

const ring = "focus-visible:ring-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--focus)"
/* The lower edge is a border and an inner shadow. It grows as the pointer arrives and sinks on a press, at once. */
const raised =
  "border transition-none hover:-translate-y-[0.5px] active:translate-y-[0.5px] active:scale-100 shadow-[inset_0_-2px_0_var(--under)] hover:shadow-[inset_0_-2.5px_0_var(--under)] active:shadow-[inset_0_-1.5px_0_var(--under)] disabled:translate-y-0"
const mainButton = cn(
  raised,
  "h-[49px] w-full gap-3 rounded-[6px]! border-(--frame) bg-brand px-3 pb-[3px] text-[16px] tracking-[-0.36px] text-brand-ink [--under:var(--frame)] hover:border-(--frame-hover) hover:bg-brand has-[>svg:first-child]:ps-3",
  ring
)
const quietButton = cn(
  raised,
  "h-[49px] w-full rounded-[6px]! border-(--edge) bg-transparent px-3 pb-[3px] text-[16px] tracking-[-0.36px] text-ink [--under:var(--shelf)] hover:border-ink-3 hover:bg-transparent has-[>svg:first-child]:ps-3",
  ring
)
/* Logos in a row, each named under the pointer. */
const providerButton = cn(
  "relative h-[49px] w-[52px] gap-0 rounded-[6px]! border-0 bg-transparent p-0 text-[0px] text-ink shadow-none transition-none hover:bg-(--tint) active:scale-100 has-[>svg:first-child]:ps-0 [&_svg]:size-7!",
  "after:pointer-events-none after:absolute after:bottom-full after:start-1/2 after:z-10 after:mb-1.5 after:hidden after:-translate-x-1/2 rtl:after:translate-x-1/2 after:rounded-[6px] after:bg-[#1d1f27] after:px-2.5 after:py-1.5 after:text-[13px] after:leading-4 after:tracking-normal after:whitespace-nowrap after:text-white after:content-[attr(aria-label)] hover:after:block focus-visible:after:block",
  ring
)
const link = cn("cursor-pointer rounded-[4px] outline-(--focus) focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45")
const strong = cn(link, "font-semibold text-ink underline-offset-2 hover:underline")
const orange = cn(link, "text-(--link) hover:text-(--link-hover)")
const label = "text-[14px] leading-6 font-semibold"

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30
/** How long the last step stays before onDone, in milliseconds. */
const DONE_AFTER = 2200
/* How the comments type: a wait, a letter at a time, and a longer wait between the two lines. */
const TYPE_AFTER = 400
const TYPE_EVERY = 40
const LINE_PAUSE = 440

type SkyAuthStep =
  | "log-in"
  | "password"
  | "two-step"
  | "sso"
  | "sign-up"
  | "sign-up-password"
  | "verify"
  | "reset"
  | "reset-sent"
  | "new-password"
  | "changed"
  | "done"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

/** What the link in an email is for. */
type LinkReason = "verify" | "reset"

/** Where their data is kept. `flag` is an emoji, `points` are listed behind "which one is for me?". */
type Region = { value: string; label: string; flag?: string; points?: string[] }

/** The two comments in the corner. */
type Comment = [string, string]

type SkyAuthActions = {
  /** Check the email and the password. Answer { twoStep: true } to ask for a code next. */
  onLogIn: (details: { email: string; password: string; region?: string }) => Promise<Said | { twoStep: true }>
  /** Make the account and email a link that confirms the address. */
  onSignUp: (details: { email: string; password: string; region?: string }) => Answer
  /** Email a link, for a new password or to send either one again. */
  onSendLink: (email: string, reason: LinkReason) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Check the code from their authenticator app. Needed when onLogIn can answer { twoStep: true }. */
  onCode?: (code: string) => Answer
  /** Send them to their company's own login page. Leave out to hide SSO. */
  onSso?: (email: string) => Answer
  /** Leave out to hide the logos and the passkey. */
  onProvider?: (provider: Provider) => Answer
  /** Logged in. Go to the app. */
  onDone?: () => void
}

/* Steps on the same page share a form, so one slides into the next. */
const PAGE: Record<SkyAuthStep, string> = {
  "log-in": "log-in",
  password: "log-in",
  "two-step": "two-step",
  sso: "sso",
  "sign-up": "sign-up",
  "sign-up-password": "sign-up",
  verify: "verify",
  reset: "reset",
  "reset-sent": "reset-sent",
  "new-password": "new-password",
  changed: "changed",
  done: "done",
}

function SkyAuthScreen({
  appName = "Plain",
  logo,
  providers = ["google", "github", "gitlab", "sso", "passkey"],
  regions = REGIONS,
  region,
  onRegionChange,
  comments,
  defaultStep = "log-in",
  defaultEmail = "",
  onStepChange,
  history = true,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  supportHref,
  className,
  ...actions
}: SkyAuthActions & {
  appName?: string
  /** Your mark, before the name. It fills a square as tall as the line. */
  logo?: React.ReactNode
  /** Which logos, in order. The passkey is left off the sign up. */
  providers?: Provider[]
  /** The places data can be kept. Pass an empty list to leave the menu out. */
  regions?: Region[]
  region?: string
  onRegionChange?: (region: string) => void
  /** Your own two lines for any step. */
  comments?: Partial<Record<SkyAuthStep, Comment>>
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: SkyAuthStep
  defaultEmail?: string
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: SkyAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  /** Shows "Can't log in?" under the login. */
  supportHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const { step, moved, visit, go, end } = useFlow(defaultStep, onStepChange, { history, about: email, start: "log-in", name: "sky-auth" })
  const [picked, setPicked] = React.useState(regions[0]?.value ?? "")
  const [about, setAbout] = React.useState<"region" | "team" | null>(null)
  /* What had focus when the dialog opened, so it goes back there. */
  const asked = React.useRef<Element | null>(null)
  /* A provider button is working, or the form beside them is. The other one waits. */
  const [away, setAway] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const at = region ?? picked
  const page = PAGE[step]

  function done() {
    end()
    actions.onDone?.()
  }

  function explain(what: "region" | "team") {
    asked.current = document.activeElement
    setAbout(what)
  }

  async function provide(provider: Provider) {
    if (provider === "sso") return go("sso")
    const message = problemIn(await actions.onProvider?.(provider))
    if (message) return message
    go("done", "close")
  }

  const shownProviders = providers.filter((one) => (one !== "sso" || actions.onSso) && (one !== "passkey" || page === "log-in"))

  const others = (words: string) =>
    actions.onProvider &&
    shownProviders.length > 0 && (
      <>
        <div aria-hidden className="my-4 h-px bg-[repeating-linear-gradient(to_right,var(--line-soft)_0_4px,transparent_4px_8px)]" />
        <p className="leading-[22px] text-ink-2">{words}</p>
        <ProviderButtons
          className="mt-4 [&>div:first-child]:flex [&>div:first-child]:flex-wrap [&>div:first-child]:justify-center [&>div:first-child]:gap-4 max-[420px]:[&>div:first-child]:gap-1.5"
          buttonClassName={providerButton}
          providers={shownProviders}
          onProvider={provide}
          disabled={busy}
          onPendingChange={setAway}
        />
      </>
    )

  const regionField = regions.length > 0 && (
    <RegionField
      regions={regions}
      value={at}
      onChange={(value) => {
        setPicked(value)
        onRegionChange?.(value)
      }}
      onAbout={() => explain("region")}
    />
  )

  const back = (
    <button
      type="button"
      className={cn(link, "flex h-[33px] items-center gap-2 px-2 text-[14px] font-medium text-(--foot) hover:text-ink")}
      onClick={() => go("log-in")}
    >
      <ChevronLeftIcon className="size-5" />
      Back to log in
    </button>
  )

  /* What one page holds: the card, and anything under it. */
  function content(): { card: React.ReactNode; under?: React.ReactNode } {
    switch (step) {
      case "log-in":
      case "password":
        return {
          card: (
            <>
              <Heading
                title={
                  <>
                    Log in to <span className="rounded-[6px] bg-(--mention)/10 px-1 text-(--mention)">@{appName}</span>
                  </>
                }
              >
                New here?{" "}
                <button type="button" className={strong} onClick={() => go("sign-up")}>
                  Create an account
                </button>
              </Heading>
              <EntryForm
                open={step === "password"}
                away={away}
                onPending={setBusy}
                moved={moved}
                visit={visit}
                email={email}
                setEmail={setEmail}
                before={regionField}
                submit={step === "password" ? "Log in" : "Continue"}
                onContinue={() => go("password")}
                onBack={() => go("log-in")}
                onForgot={() => go("reset")}
                onPasskey={actions.onProvider && providers.includes("passkey") ? () => provide("passkey") : undefined}
                onPassword={async (password) => {
                  const answer = await actions.onLogIn({ email, password, region: at || undefined })
                  const message = problemIn(answer)
                  if (message) return message
                  if (answer && typeof answer === "object" && "twoStep" in answer && answer.twoStep) go("two-step")
                  else go("done", "close")
                }}
              />
              {others("or continue with")}
              {supportHref && (
                <p className="mt-6 leading-5 text-ink-2">
                  Can&apos;t log in?{" "}
                  <a href={supportHref} className={strong}>
                    Contact support
                  </a>
                </p>
              )}
            </>
          ),
        }
      case "sign-up":
      case "sign-up-password": {
        const open = step === "sign-up-password"
        return {
          card: (
            <>
              <Heading title={open ? "Create your account" : "Get started"}>
                {open ? (
                  "Choose a password for your new account. You can change it at any time."
                ) : (
                  <>
                    Already have an account?{" "}
                    <button type="button" className={strong} onClick={() => go("log-in")}>
                      Log in
                    </button>
                  </>
                )}
              </Heading>
              <EntryForm
                isNew
                open={open}
                away={away}
                onPending={setBusy}
                moved={moved}
                visit={visit}
                email={email}
                setEmail={setEmail}
                before={regionField}
                submit={open ? "Create account" : "Continue"}
                onContinue={() => go("sign-up-password")}
                onBack={() => go("sign-up")}
                onPasskey={actions.onProvider && providers.includes("passkey") ? () => provide("passkey") : undefined}
                onPassword={async (password) => {
                  const message = problemIn(await actions.onSignUp({ email, password, region: at || undefined }))
                  if (message) return message
                  go("verify")
                }}
                after={
                  open && (
                    <p className="text-[12px] leading-4 tracking-[-0.25px] text-ink-2">
                      Already have an account?{" "}
                      <button type="button" className={strong} onClick={() => go("log-in")}>
                        Log in
                      </button>
                    </p>
                  )
                }
              />
              {others(open ? "or sign up with" : "or continue with")}
              {!open && (
                <button type="button" className={cn(strong, "mt-5 text-[12px] leading-[18px] tracking-[-0.25px] text-ink-2")} onClick={() => explain("team")}>
                  Trying to join a team that is already here?
                </button>
              )}
            </>
          ),
          under: open && (
            <p className="mt-5 max-w-[414px] text-center text-[12px] leading-[19.5px] tracking-[-0.25px] text-(--foot)">
              By creating an account, you agree to our{" "}
              <a href={termsHref} className={cn(link, "font-semibold underline underline-offset-2 hover:text-ink")}>
                terms of service
              </a>{" "}
              and{" "}
              <a href={privacyHref} className={cn(link, "font-semibold underline underline-offset-2 hover:text-ink")}>
                privacy policy
              </a>
              .
            </p>
          ),
        }
      }
      case "two-step":
        return {
          card: (
            <>
              <Heading title="Two step code">
                Enter the 6 digits from your authenticator app.
              </Heading>
              <OneField
                key="code"
                moved={moved}
                name="code"
                label="Code"
                submit="Verify"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000000"
                check={(field) => {
                  /* A pasted code can come with spaces or a dash. */
                  field.value = field.value.replace(/[\s-]/g, "")
                  return /^\d{6}$/.test(field.value) ? "" : "Enter all 6 digits"
                }}
                onValue={async (code) => {
                  if (!actions.onCode) return "Codes can't be checked here. Log in another way."
                  const message = problemIn(await actions.onCode(code))
                  if (message) return message
                  go("done", "close")
                }}
              />
            </>
          ),
          under: back,
        }
      case "sso":
        return {
          card: (
            <>
              <Heading title="Log in with SSO">Enter your work email to log in on your company&apos;s own page.</Heading>
              {/* It ends on another site, so there is no next step. */}
              <OneField key="sso" moved={moved} defaultValue={email} submit="Continue with SSO" {...EMAIL} onBlur={(event) => setEmail(event.target.value.trim())} onValue={async (typed) => actions.onSso?.(typed)} />
            </>
          ),
          under: back,
        }
      case "reset":
        return {
          card: (
            <>
              <Heading title="Forgot your password?">It happens. We will email you a link.</Heading>
              <OneField
                key="reset"
                moved={moved}
                defaultValue={email}
                submit="Continue"
                {...EMAIL}
                onBlur={(event) => setEmail(event.target.value.trim())}
                onValue={async (typed) => {
                  const message = problemIn(await actions.onSendLink(typed, "reset"))
                  if (message) return message
                  setEmail(typed)
                  go("reset-sent")
                }}
              />
            </>
          ),
          under: back,
        }
      case "verify":
      case "reset-sent":
        return {
          card: (
            <>
              <Heading title="Check your email" focus={moved}>
                {step === "verify" ? "Open the link we sent to " : "If there is an account for "}
                {email ? <span className="font-semibold break-words text-ink">{email}</span> : "that address"}
                {step === "verify" ? " to finish your account." : ", a link to set a new password is on its way."}
              </Heading>
              <Resend justSent={moved} onResend={() => actions.onSendLink(email, step === "verify" ? "verify" : "reset")} />
            </>
          ),
          under: back,
        }
      case "new-password":
        return {
          card: (
            <>
              <Heading title="Set a new password">You will use it the next time you log in.</Heading>
              <NewPassword
                moved={moved}
                email={email}
                onPassword={async (password) => {
                  const message = problemIn(await actions.onNewPassword(password))
                  if (message) return message
                  go("changed", "close")
                }}
              />
            </>
          ),
        }
      case "changed":
        return {
          card: (
            <>
              <Heading title="Password changed" focus={moved}>
                You can log in with your new password now.
              </Heading>
              <Button size="lg" className={mainButton} onClick={() => go("log-in", "close")}>
                Log in
              </Button>
            </>
          ),
        }
      case "done":
        return {
          card: (
            <>
              <Heading title="You are in" focus={moved}>
                Opening {appName} for you.
              </Heading>
              <Progress onDone={done} />
            </>
          ),
        }
    }
  }

  const { card, under } = content()
  const chosen = comments?.[step] ?? COMMENTS[step]

  return (
    <div
      data-density="comfortable"
      className={cn(
        look,
        "relative isolate flex min-h-dvh flex-col overflow-x-clip bg-page bg-[radial-gradient(80%_70%_at_50%_30%,var(--glow),transparent_70%),linear-gradient(var(--sky-1),var(--sky-2)_55%,var(--sky-3))] text-[14px] text-ink",
        className
      )}
    >
      <style href="sky-auth" precedence="default">
        {"@keyframes sky-auth-blink{0%,50%{opacity:1}50.01%,100%{opacity:0}}@keyframes sky-auth-fill{from{width:0}to{width:100%}}"}
      </style>
      {/* The dialog has no way to blur what is behind it, so the page blurs itself. */}
      <div className={cn("flex flex-1 flex-col transition-[filter] duration-200 ease-out", about && "blur-[5px]")}>
        <Comments key={chosen.join()} lines={chosen} />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-[72px] min-[576px]:px-10">
          {/* Keyed by the page, so each one rises in as a new page would. */}
          <div
            key={page}
            className="flex w-[432px] max-w-full animate-in flex-col items-center duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none"
          >
            <a
              href={homeHref}
              aria-label={appName}
              className={cn(link, "mb-4 flex h-7 items-center gap-2.5 text-[26px] leading-none font-bold tracking-[-0.04em] min-[576px]:h-10 min-[576px]:gap-3 min-[576px]:text-[37px]")}
            >
              {logo}
              {appName}
            </a>
            <div className="w-full rounded-[16px] border border-(--card-line) bg-surface px-5 py-8 text-center shadow-[0_16px_40px_var(--card-shadow)] min-[576px]:px-9">
              {card}
            </div>
            {under}
          </div>
        </main>
      </div>
      <About about={about} region={regions} from={asked} onClose={() => setAbout(null)} />
    </div>
  )
}

/* ---- The forms ---- */

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email to continue"
  if (!field.validity.valid) return "That email address is not complete"
  return ""
}

function checkPassword(password: string) {
  if (!password) return "Choose a password to continue"
  if (password.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters`
  return ""
}

const EMAIL = {
  name: "email",
  label: "Email",
  type: "email",
  autoComplete: "username",
  placeholder: "you@company.com",
  check: checkEmail,
}

/**
 * The email, then the password under it. The password slides open in the same
 * card. It opens for every email, so nothing tells whether there is an account.
 */
function EntryForm({
  isNew = false,
  open,
  away,
  onPending,
  moved,
  visit,
  email,
  setEmail,
  before,
  after,
  submit,
  onContinue,
  onBack,
  onForgot,
  onPasskey,
  onPassword,
}: {
  isNew?: boolean
  open: boolean
  /** A provider button is working. */
  away: boolean
  onPending: (pending: boolean) => void
  moved: boolean
  visit: number
  email: string
  setEmail: (email: string) => void
  before: React.ReactNode
  after?: React.ReactNode
  submit: string
  onContinue: () => void
  onBack: () => void
  onForgot?: () => void
  onPasskey?: () => Answer
  onPassword: (password: string) => Answer
}) {
  const { pending, error, setError, call, free } = useCall(onPending, visit)
  const passkey = useCall(onPending, visit)
  const [wrongEmail, setWrongEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const was = React.useRef(open)
  const waiting = away || passkey.pending
  /* A password is for the email it was typed with, and is not kept after Back. */
  if (!open && password) setPassword("")

  /* Back from another page starts on the email. Sliding open starts on the password. */
  React.useEffect(() => {
    if (open && (moved || !was.current)) passwordField.current?.focus()
    else if (!open && moved) emailField.current?.focus()
    was.current = open
  }, [open, moved])

  return (
    <form
      method="post"
      noValidate
      className="flex flex-col gap-4 text-start"
      onSubmit={async (event) => {
        event.preventDefault()
        const field = emailField.current
        if (pending || waiting || !field) return
        const wrong = checkEmail(field)
        setWrongEmail(wrong)
        setEmail(field.value)
        if (wrong) return field.focus()
        if (!open) {
          /* A moment, as if it were looking, and the same moment for every email. */
          await call(() => new Promise<void>((done) => setTimeout(done, 450)))
          free()
          return onContinue()
        }
        const bad = isNew ? checkPassword(password) : password ? "" : "Enter your password to continue"
        if (bad) setError(bad)
        else if (!(await call(() => onPassword(password)))) return
        passwordField.current?.focus()
      }}
    >
      {before}
      <div>
        <Field
          ref={emailField}
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          value={email}
          readOnly={pending}
          error={wrongEmail}
          onChange={(event) => {
            setEmail(event.target.value)
            setWrongEmail("")
            setError("")
            passkey.setError("")
            if (open) {
              setPassword("")
              onBack()
            }
          }}
        />
        <div
          inert={!open}
          className={cn("grid transition-[grid-template-rows] duration-100 ease-in-out motion-reduce:transition-none", open ? "-mb-1 grid-rows-[1fr]" : "grid-rows-[0fr]")}
        >
          {/* The room on each side keeps the focus ring from being cut off. */}
          <div className="-mx-1 min-h-0 overflow-hidden px-1">
            <div className="pt-4 pb-1">
              <PasswordField
                ref={passwordField}
                label={isNew ? "Choose a password" : "Password"}
                autoComplete={isNew ? "new-password" : "current-password"}
                value={password}
                error={error}
                beside={
                  isNew ? (
                    <Strength password={password} />
                  ) : (
                    onForgot && (
                      <button type="button" className={cn(orange, "text-[14px] leading-6")} disabled={pending} onClick={onForgot}>
                        Forgot your password?
                      </button>
                    )
                  )
                }
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError("")
                }}
              />
              {onPasskey && (
                <Button
                  type="button"
                  variant="ghost"
                  disabled={pending || away}
                  aria-disabled={passkey.pending}
                  className={cn(
                    "mt-2 h-[33px]! gap-2 rounded-[6px]! aria-disabled:pointer-events-none px-2 text-[14px] tracking-[-0.29px] text-ink transition-none hover:bg-(--tint) has-[>svg:first-child]:ps-2 [&_svg]:size-5!",
                    ring
                  )}
                  onClick={() => passkey.call(onPasskey)}
                >
                  {passkey.pending ? <Spinner /> : <KeyIcon />}
                  Use a passkey instead
                </Button>
              )}
              <Problem>{passkey.error}</Problem>
            </div>
          </div>
        </div>
      </div>
      <Submit pending={pending} waiting={waiting}>{submit}</Submit>
      {after && <div className="text-center">{after}</div>}
    </form>
  )
}

/** A form of one field: an email or a code. */
function OneField({
  moved,
  submit,
  check,
  onValue,
  ...props
}: Omit<React.ComponentProps<typeof Field>, "error" | "onChange"> & {
  moved: boolean
  submit: string
  check: (field: HTMLInputElement) => string
  onValue: (value: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const input = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (moved) input.current?.focus()
  }, [moved])

  return (
    <form
      method="post"
      noValidate
      className="flex flex-col gap-4 text-start"
      onSubmit={async (event) => {
        event.preventDefault()
        const field = input.current
        if (pending || !field) return
        const wrong = check(field)
        if (wrong) setError(wrong)
        else if (!(await call(() => onValue(field.value)))) return
        input.current?.focus()
      }}
    >
      <Field ref={input} {...props} error={error} onChange={() => setError("")} />
      <Submit pending={pending}>{submit}</Submit>
    </form>
  )
}

function NewPassword({ moved, email, onPassword }: { moved: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (moved) input.current?.focus()
  }, [moved])

  return (
    <form
      method="post"
      noValidate
      className="flex flex-col gap-4 text-start"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const wrong = checkPassword(password)
        if (wrong) setError(wrong)
        else if (!(await call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        ref={input}
        label="New password"
        autoComplete="new-password"
        value={password}
        error={error}
        beside={<Strength password={password} />}
        onChange={(event) => {
          setPassword(event.target.value)
          setError("")
        }}
      />
      <Submit pending={pending}>Save password</Submit>
    </form>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ justSent, onResend }: { justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <div>
      <Button
        variant="outline"
        size="lg"
        className={cn(quietButton, "tabular-nums aria-disabled:pointer-events-none aria-disabled:text-ink-3 aria-disabled:opacity-100")}
        /* Not `disabled`, which would drop the focus while it waits. */
        aria-disabled={off}
        onClick={send}
      >
        {pending && <Spinner className="size-5" />}
        {left > 0 ? `Send it again in ${left}s` : "Send it again"}
      </Button>
      <span role="status" className="sr-only">
        {sent && "Email sent"}
      </span>
      <Problem>{error}</Problem>
    </div>
  )
}

/* ---- The parts ---- */

/** The top of the card. With `focus` the title takes focus, on a step that has no field to start in. */
function Heading({ title, children, focus = false }: { title: React.ReactNode; children: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <div className="mb-6">
      <h1 ref={heading} tabIndex={-1} className="text-[20px] leading-[25px] font-bold tracking-[-0.96px] outline-none">
        {title}
      </h1>
      <p className="mt-2 leading-5 text-pretty text-ink-2">{children}</p>
    </div>
  )
}

function Field({
  label: text,
  beside,
  error,
  end,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  /** Across from the label. */
  beside?: React.ReactNode
  error?: string
  /** A button inside the field, at the end. */
  end?: React.ReactNode
}) {
  const id = React.useId()

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className={label}>
          {text}
        </label>
        {beside}
      </div>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "block h-[37px] w-full min-w-0 appearance-none rounded-[6px] border border-line bg-field px-2 text-[14px] tracking-[-0.29px] text-ink outline-none max-[575px]:text-[16px]",
            "placeholder:text-ink-3 hover:border-ink-3 focus:border-ink-3 focus:shadow-[0_0_0_3px_var(--tint)] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--focus)",
            "aria-invalid:border-danger",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_37px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            end && "pe-10"
          )}
          {...props}
        />
        {end}
      </div>
      <Problem id={`${id}-error`}>{error}</Problem>
    </div>
  )
}

function PasswordField(props: Omit<React.ComponentProps<typeof Field>, "end" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)

  return (
    <Field
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <button
          type="button"
          className={cn(link, "absolute top-1/2 end-2 grid size-6 -translate-y-1/2 place-items-center text-ink-3 hover:bg-(--tint) hover:text-ink")}
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
        </button>
      }
      {...props}
    />
  )
}

/** A bar beside the label that fills and turns green as the password gets harder to guess. */
function Strength({ password }: { password: string }) {
  const points = [password.length >= MIN_PASSWORD, password.length >= 12, /\p{Lu}/u.test(password) && /\p{Ll}/u.test(password), /[\d\W]/.test(password)].filter(Boolean).length
  const level = !password ? 0 : password.length < MIN_PASSWORD || points < 2 ? 1 : points < 4 ? 2 : 3

  return (
    <span className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-(--tint)">
      <span
        className={cn("block h-full rounded-full transition-all duration-150 motion-reduce:transition-none", level === 1 ? "bg-danger" : level === 2 ? "bg-brand" : "bg-(--ok)")}
        style={{ width: `${[0, 25, 60, 100][level]}%` }}
      />
      <span role="status" className="sr-only">
        {["", "Weak password", "Fair password", "Strong password"][level]}
      </span>
    </span>
  )
}

/* The spinner sits beside the words, which stay. */
function Submit({ pending, waiting = false, children }: { pending: boolean; waiting?: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" size="lg" aria-disabled={pending || waiting} className={cn(mainButton, (pending || waiting) && "pointer-events-none", waiting && "opacity-45")}>
      {pending && <Spinner label="Checking" className="size-6" />}
      {children}
    </Button>
  )
}

function Problem({ children, id }: { children?: React.ReactNode; id?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1 text-start text-[14px] leading-5 text-danger">
      <CircleAlertIcon play="none" className="size-5 shrink-0" />
      {children}
    </p>
  )
}

/** The menu of places, with a link to what they mean. */
function RegionField({ regions, value, onChange, onAbout }: { regions: Region[]; value: string; onChange: (value: string) => void; onAbout: () => void }) {
  const id = React.useId()

  return (
    <div>
      <div className="flex items-center gap-1">
        <label htmlFor={id} className={label}>
          Where we keep your data
        </label>
        <button type="button" className={cn(orange, "text-[14px] leading-6")} onClick={onAbout}>
          (which one is for me?)
        </button>
      </div>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          className={cn(
            raised,
            "mt-2 w-full rounded-[6px] border-(--edge) bg-transparent pe-2 pb-0.5 ps-2 font-medium text-ink [--under:var(--shelf)] hover:border-ink-3 data-[size=default]:h-[37px]! data-[state=open]:border-ink-3 data-[state=open]:bg-field [&>svg]:size-4! [&>svg]:text-ink-2",
            ring
          )}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          sideOffset={4}
          className={cn(look, "rounded-[10px] border-(--edge) bg-field text-ink shadow-[0_3px_0_var(--shelf)] duration-[50ms]!")}
        >
          {regions.map((one) => (
            <SelectItem key={one.value} value={one.value} className="h-[33px] rounded-[6px] text-[14px] font-medium">
              <span className="flex items-center gap-2">
                {one.flag && (
                  <span aria-hidden className="w-[18px] shrink-0 leading-none">
                    {one.flag}
                  </span>
                )}
                {one.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

/** The two things worth explaining, in a dialog near the top of the window. */
function About({
  about,
  region,
  from,
  onClose,
}: {
  about: "region" | "team" | null
  region: Region[]
  from: React.RefObject<Element | null>
  onClose: () => void
}) {
  return (
    <Dialog open={about !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (from.current instanceof HTMLElement) from.current.focus()
        }}
        className={cn(
          look,
          "top-4 max-h-[calc(100dvh-2rem)] translate-y-0 gap-0 overflow-y-auto rounded-[6px]! border-(--card-line) bg-field p-4 text-[14px] text-ink duration-200! sm:max-w-[448px]"
        )}
      >
        <DialogTitle className="pe-10 text-[18px] leading-6 font-bold tracking-[-0.6px]">
          {about === "team" ? "Joining a team" : "Which region should you pick?"}
        </DialogTitle>
        <DialogDescription className="mt-3 border-b border-line-soft pb-4 text-ink">
          {about === "team" ? "You do not need a new account for a team that is already here." : "It decides where your data is kept."}
        </DialogDescription>
        {about === "team" ? (
          <p className="pt-4 leading-5">Ask someone on the team to invite you. The invite comes by email, and its link sets up your login.</p>
        ) : (
          region.map((one) => (
            <section key={one.value} className="border-b border-dashed border-line-soft py-3 first-of-type:pt-6 last-of-type:border-b-0">
              <h2 className="text-[18px] leading-6 font-semibold tracking-[-0.6px]">{one.label}</h2>
              <ul className="mt-2 grid gap-1.5 font-medium">
                {one.points?.map((point) => (
                  <li key={point} className="flex items-start gap-2 leading-5">
                    <CircleCheckIcon play="none" className="size-5 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </DialogContent>
    </Dialog>
  )
}

/** The bar of the last step. It calls onDone when it is full. */
function Progress({ onDone }: { onDone?: () => void }) {
  const done = React.useRef(onDone)
  React.useEffect(() => {
    done.current = onDone
  })
  React.useEffect(() => {
    const timer = setTimeout(() => done.current?.(), DONE_AFTER)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-(--tint)">
      <div className="h-full w-full rounded-full bg-brand motion-safe:animate-[sky-auth-fill_2.2s_cubic-bezier(0.16,1,0.3,1)]" />
    </div>
  )
}

/* ---- The comments ---- */

const LESS_MOTION = "(prefers-reduced-motion: reduce)"
function watchMotion(changed: () => void) {
  const query = window.matchMedia(LESS_MOTION)
  query.addEventListener("change", changed)
  return () => query.removeEventListener("change", changed)
}

/** Two lines that type themselves behind a blinking block. All there at once with less motion. */
function Comments({ lines }: { lines: Comment }) {
  const still = React.useSyncExternalStore(watchMotion, () => window.matchMedia(LESS_MOTION).matches, () => false)
  const [typed, setTyped] = React.useState(0)
  const [first, second] = lines.map((line) => `// ${line}`)
  const all = first.length + second.length
  const at = still ? all : typed

  React.useEffect(() => {
    if (still || typed >= all) return
    const wait = typed === 0 ? TYPE_AFTER : typed === first.length ? LINE_PAUSE : TYPE_EVERY
    const timer = setTimeout(() => setTyped(typed + 1), wait)
    return () => clearTimeout(timer)
  }, [typed, still, all, first.length])

  const caret = (
    <span className="ms-0.5 inline-block h-[1.05em] w-2 rounded-[1px] bg-brand [vertical-align:-2px] motion-safe:animate-[sky-auth-blink_1.05s_steps(1)_infinite]" />
  )
  const inSecond = at - first.length

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-[clamp(20px,4vh,40px)] start-[clamp(20px,4vw,44px)] hidden font-mono text-[12px] leading-[19.5px] tracking-normal whitespace-pre text-(--note) min-[576px]:block"
    >
      <div className="font-semibold">
        {first.slice(0, at)}
        {at > 0 && inSecond <= 0 && caret}
      </div>
      {inSecond > 0 && (
        <div>
          {second.slice(0, inSecond)}
          {caret}
        </div>
      )}
    </div>
  )
}

/* ---- What it says until you pass your own ---- */

const COMMENTS: Record<SkyAuthStep, Comment> = {
  "log-in": ["welcome back", "your work is where you left it"],
  password: ["one more thing", "your password, then you are in"],
  "two-step": ["just making sure", "the code is in your app"],
  sso: ["the company door", "we will walk you over"],
  "sign-up": ["make an account", "it only takes a minute"],
  "sign-up-password": ["nearly there", "pick a password you like"],
  verify: ["go and look", "the link is on its way"],
  reset: ["no worries", "we all forget one"],
  "reset-sent": ["sit tight", "give it a minute or two"],
  "new-password": ["a fresh start", "make it a good one"],
  changed: ["all set", "that one is saved"],
  done: ["nice to have you", "opening your things"],
}

const REGIONS: Region[] = [
  { value: "us", label: "United States", flag: "🇺🇸", points: ["Faster if you and your users are in the Americas", "Your data is kept in the United States"] },
  { value: "eu", label: "European Union", flag: "🇪🇺", points: ["Faster if you and your users are in Europe", "Your data is kept in the European Union"] },
]

export { SkyAuthScreen, type SkyAuthActions, type SkyAuthStep, type Region as SkyAuthRegion }
