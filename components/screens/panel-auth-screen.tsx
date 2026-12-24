"use client"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { GlobeIcon } from "@/components/icons/globe"
import { PauseIcon } from "@/components/icons/pause"
import { PlayIcon } from "@/components/icons/play"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

/*
 * The way in to a product that shows itself off: a form on one side and a dark
 * panel with moving slides on the other. The panel is on the right to log in
 * and on the left to sign up. The steps that need no selling have no panel.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --stage is the panel, the same in light and dark. --focus is the ring of a
 * button, --press the main button under the pointer, --alert a wrong field.
 */
const look = [
  "[font-family:-apple-system,system-ui,'Segoe_UI',Roboto,'Helvetica_Neue',Arial,sans-serif]",
  "[--page:#ffffff] [--canvas:#f7f7f8] [--surface:#fdfdfd] [--field:#fafafa] [--hover:#f0eff1]",
  "[--ink:#3c323e] [--ink-2:#655d67] [--ink-3:#746d76] [--line:rgb(81_76_84/0.15)] [--switch-off:#b5b1b6]",
  "[--ok:#3d7346] [--danger:#913b21] [--danger-ink:var(--danger)] [--alert:#ce5d55] [--focus:#b05fce] [--press:#655d67] [--stage:#2a222b]",
  "dark:[--page:#151016] dark:[--canvas:#1e181f] dark:[--surface:#2a232b] dark:[--field:#191419] dark:[--hover:#362d37]",
  "dark:[--ink:#f3f3f4] dark:[--ink-2:#c4c1c5] dark:[--ink-3:#a39fa4] dark:[--line:rgb(255_255_255/0.14)] dark:[--switch-off:#5a525c]",
  "dark:[--ok:#8fcf9a] dark:[--danger:#f2a996] dark:[--focus:#d9a3ee] dark:[--press:#d0ced1]",
  "[--brand:var(--ink)] [--brand-ink:var(--page)] [--elev-card:none] [--motion-press:1]",
]

const ring = "outline-(--focus) focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-1"
const button = cn("h-11 w-full rounded-[12px]! px-3 text-base has-[>svg:first-child]:ps-3", ring)
const providerButton = cn(button, "gap-2 text-ink-2 [&_svg]:size-6!")
const link = cn(
  "cursor-pointer rounded-[4px] text-[14px] leading-5 font-medium text-ink underline underline-offset-2 hover:text-ink-2 disabled:pointer-events-none disabled:opacity-45",
  ring
)

/** What a password needs. Your server has to check it too. */
const RULES: { text: string; met: (password: string, email: string) => boolean }[] = [
  { text: "At least 10 characters", met: (password) => password.length >= 10 },
  { text: "An uppercase letter", met: (password) => /\p{Lu}/u.test(password) },
  { text: "A lowercase letter", met: (password) => /\p{Ll}/u.test(password) },
  { text: "A number", met: (password) => /\d/.test(password) },
  { text: "A symbol", met: (password) => /[^\p{L}\d\s]/u.test(password) },
  {
    text: "No part of your email",
    met: (password, email) =>
      !email
        .toLowerCase()
        .split("@")[0]
        .split(/[^\p{L}\d]+/u)
        .some((part) => part.length > 2 && password.toLowerCase().includes(part)),
  },
]
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30
/** How long a slide stays, in milliseconds. */
const SLIDE_FOR = 5000

type PanelAuthStep = "log-in" | "password" | "sso" | "sign-up" | "sign-up-email" | "sent" | "reset" | "new-password" | "changed"

/** What the link in an email is for. */
type LinkReason = "sign-up" | "reset"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

type Slide = { label: string; title: string; art: React.ReactNode }

/** Something they can turn on when they sign up. All of them start off. */
type Choice = { id: string; label: React.ReactNode }

type PanelAuthActions = {
  /** Check the email and the password. */
  onLogIn: (details: { email: string; password: string }) => Answer
  /** Make the account and email a link that confirms the address. `choices` are the ids that were on. */
  onSignUp: (details: { email: string; password: string; choices: string[] }) => Answer
  /** Email a link, for a new password or to send either one again. */
  onSendLink: (email: string, reason: LinkReason) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Send them to their company's own login page. Leave out to hide SSO. */
  onSso?: (email: string) => Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Answer
  /** Logged in. Go to the app. */
  onDone?: () => void
}

function PanelAuthScreen({
  appName = "Plain",
  logo,
  tagline = "See the answers that came in while you were away, and ask the next question.",
  signUpTitle = "Sign up today. Ask a question, get an answer.",
  panelTitle = "Everything you need to ask well and act on what you hear",
  slides = SLIDES,
  panelFooter,
  providers = ["google", "microsoft"],
  choices = CHOICES,
  languages,
  language,
  onLanguageChange,
  defaultStep = "log-in",
  defaultEmail = "",
  defaultReason = "reset",
  onStepChange,
  history = true,
  homeHref = "/",
  contactHref,
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: PanelAuthActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** Under the title of the login. */
  tagline?: string
  signUpTitle?: string
  /** Over the slides, on the login. */
  panelTitle?: string
  /** What the panel shows. `art` fills a box of 492 by 230. */
  slides?: Slide[]
  /** Under the slides on the sign up, for the logos of real customers. */
  panelFooter?: React.ReactNode
  /** Which buttons, in order. */
  providers?: Provider[]
  /** The switches behind "See options" on the sign up. Pass an empty list to leave them out. */
  choices?: Choice[]
  /** Shows the language menu. */
  languages?: { value: string; label: string }[]
  language?: string
  onLanguageChange?: (language: string) => void
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: PanelAuthStep
  defaultEmail?: string
  /** What the link is for, when it starts on "sent". */
  defaultReason?: LinkReason
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: PanelAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  /** Shows "Have a question?" at the top. */
  contactHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [reason, setReason] = React.useState(defaultReason)
  /* What was picked on the way to an account, for when they come back to it. */
  const [agreed, setAgreed] = React.useState(false)
  const [picked, setPicked] = React.useState<string[]>([])
  const [email, setEmail] = React.useState(defaultEmail)
  const { step, moved, go, end } = useFlow(defaultStep, onStepChange, { history, about: [email, agreed, ...picked], start: "log-in", name: "panel-auth" })
  /* A provider button is working, so the form waits. */
  const [away, setAway] = React.useState(false)

  function done() {
    end()
    actions.onDone?.()
  }

  function sent(to: string, why: LinkReason) {
    setEmail(to)
    setReason(why)
    go("sent")
  }

  async function provide(provider: Provider) {
    const message = problemIn(await actions.onProvider?.(provider))
    if (message) return message
    done()
  }

  const name = (
    <a href={homeHref} aria-label={appName} className={cn("flex items-center gap-2 rounded-[4px] font-semibold tracking-[-0.02em]", ring)}>
      {logo}
      {appName}
    </a>
  )

  const under = (text: string, next: PanelAuthStep) => (
    <button type="button" className={cn(link, "mx-auto mt-4 block")} onClick={() => go(next)}>
      {text}
    </button>
  )

  const steps: Record<PanelAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <>
        <Title text={tagline}>Log in</Title>
        {actions.onProvider && (
          <ProviderButtons className="mt-12 [&>div]:gap-4" buttonClassName={providerButton} providers={providers} onProvider={provide} onPendingChange={setAway} />
        )}
        <EmailForm
          away={away}
          focus={moved}
          defaultEmail={email}
          submit="Continue with email"
          className={actions.onProvider ? "mt-4" : undefined}
          onTyped={setEmail}
          onEmail={async (typed) => {
            setEmail(typed)
            go("password")
          }}
        />
        {actions.onSso && under("Log in with SSO", "sso")}
        <p className="mt-7 border-t border-line pt-7 text-center text-[14px] leading-5 text-ink-2">
          Don&apos;t have an account?{" "}
          <button type="button" className={link} onClick={() => go("sign-up")}>
            Sign up
          </button>
        </p>
      </>
    ),
    password: () => (
      <>
        <Title text={<>Enter the password for {email ? <Email>{email}</Email> : "your account"}.</>}>Log in</Title>
        <PasswordForm
          focus={moved}
          email={email}
          submit="Log in"
          onForgot={() => go("reset")}
          onPassword={async (password) => {
            const message = problemIn(await actions.onLogIn({ email, password }))
            if (message) return message
            done()
          }}
        />
        {under("Use another email", "log-in")}
      </>
    ),
    sso: () => (
      <>
        <Title text="Enter your work email to log in on your company's own page.">Log in with SSO</Title>
        {/* It ends on another site, so there is no onDone. */}
        <EmailForm focus={moved} defaultEmail={email} submit="Continue with SSO" onTyped={setEmail} onEmail={async (typed) => actions.onSso?.(typed)} />
        {under("Log in without SSO", "log-in")}
      </>
    ),
    "sign-up": () => (
      <>
        <ProviderButtons
          verb="Sign up with"
          className="[&>div]:gap-4"
          buttonClassName={providerButton}
          providers={providers}
          onProvider={provide}
          onPendingChange={setAway}
        />
        <p className="my-4 text-center text-[14px] leading-5 text-ink-2">OR</p>
        <Button size="lg" className={cn(button, "hover:bg-(--press)")} disabled={away} onClick={() => go("sign-up-email")}>
          Sign up with email
        </Button>
      </>
    ),
    "sign-up-email": () => (
      <SignUpForm
        focus={moved}
        defaultEmail={email}
        choices={choices}
        termsHref={termsHref}
        privacyHref={privacyHref}
        onTyped={setEmail}
        agreed={agreed}
        onAgreed={setAgreed}
        picked={picked}
        onPicked={setPicked}
        onAccount={async (details) => {
          const message = problemIn(await actions.onSignUp(details))
          if (message) return message
          sent(details.email, "sign-up")
        }}
      />
    ),
    sent: () => (
      <>
        <Title
          focus={moved}
          text={
            <>
              {reason === "reset" ? "If there is an account for " : "Open the link we sent to "}
              {email ? <Email>{email}</Email> : "that address"}
              {reason === "reset" ? ", a link to set a new password is on its way." : " to finish your account."}
            </>
          }
        >
          Check your email
        </Title>
        <Resend justSent={moved} onResend={() => actions.onSendLink(email, reason)} />
        {under("Back to log in", "log-in")}
      </>
    ),
    reset: () => (
      <>
        <Title text="Enter the email you log in with. We will send you a link to set a new password.">Reset your password</Title>
        <EmailForm
          focus={moved}
          defaultEmail={email}
          submit="Send the link"
          onTyped={setEmail}
          onEmail={async (typed) => {
            const message = problemIn(await actions.onSendLink(typed, "reset"))
            if (message) return message
            sent(typed, "reset")
          }}
        />
        {under("Back to log in", "log-in")}
      </>
    ),
    "new-password": () => (
      <>
        <Title text="You will use it the next time you log in.">Set a new password</Title>
        <PasswordForm
          isNew
          focus={moved}
          email={email}
          submit="Save password"
          onPassword={async (password) => {
            const message = problemIn(await actions.onNewPassword(password))
            if (message) return message
            go("changed", "close")
          }}
        />
      </>
    ),
    changed: () => (
      <>
        <Title focus={moved} text="You can log in with your new password now.">
          Password changed
        </Title>
        <Button size="lg" className={cn(button, "mt-8 hover:bg-(--press)")} onClick={() => go("log-in", "close")}>
          Log in
        </Button>
      </>
    ),
  }

  /* With no providers there is nothing to choose, so a sign up starts on the form. */
  const shown = step === "sign-up" && !actions.onProvider ? "sign-up-email" : step
  const isSignUp = shown === "sign-up" || shown === "sign-up-email"
  const isLogin = shown === "log-in" || shown === "password"
  const menu = languages && <Languages languages={languages} value={language} onChange={onLanguageChange} />
  /* Keyed by the step, so each one starts clean and fades in. */
  const body = (
    <div key={shown} className="animate-in fade-in-0 duration-(--motion-slow) ease-plain">
      {steps[shown]()}
    </div>
  )

  if (isSignUp) {
    return (
      <div data-density="comfortable" className={cn(look, "grid min-h-dvh bg-page text-base text-ink lg:grid-cols-2 lg:bg-(--stage)", className)}>
        <Panel slides={slides} footer={panelFooter} />
        <div className="flex min-w-0 flex-col bg-page lg:rounded-s-[12px]">
          <header className="flex h-14 shrink-0 items-center gap-3 px-4 text-[14px] leading-5">
            {menu}
            <span className="ms-auto whitespace-nowrap max-[430px]:sr-only">Already have an account?</span>
            <Button variant="outline" className={cn("h-8 rounded-[8px]! px-3 text-[14px] text-ink-2 max-[430px]:ms-auto", ring)} onClick={() => go("log-in")}>
              Log in
            </Button>
          </header>
          <main className="flex flex-1 flex-col justify-center px-4 py-10">
            <div className="mx-auto w-full max-w-[400px]">
              <div className="flex h-[26px] justify-center text-[26px] leading-none">{name}</div>
              <h1 className="mt-6 mb-6 text-center text-[24px] leading-8 text-balance sm:-mx-10 xl:-mx-16">{signUpTitle}</h1>
              {body}
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div data-density="comfortable" className={cn(look, "flex min-h-dvh flex-col bg-page px-5 pb-4 text-base text-ink", className)}>
      <header className="flex h-14 shrink-0 items-center gap-4 text-[14px] leading-5 sm:gap-8">
        <div className="me-auto text-[21px] leading-none">{name}</div>
        {contactHref && (
          <p className="whitespace-nowrap text-ink-2 max-[360px]:hidden">
            <span className="max-sm:sr-only">Have a question? </span>
            <a href={contactHref} className={link}>
              Contact us
            </a>
          </p>
        )}
        {menu}
      </header>
      <div className={cn("grid flex-1 overflow-hidden rounded-[12px] bg-canvas", isLogin && "lg:grid-cols-2")}>
        <main className="flex min-w-0 flex-col px-4 py-4 md:py-12 lg:justify-center">
          <div className="mx-auto w-full max-w-[400px]">{body}</div>
        </main>
        {isLogin && <Panel title={panelTitle} slides={slides} />}
      </div>
    </div>
  )
}

/* ---- The forms ---- */

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address"
  if (!field.validity.valid) return "That email address is not complete"
}

function EmailForm({
  away = false,
  focus,
  defaultEmail,
  submit,
  className,
  onTyped,
  onEmail,
}: {
  away?: boolean
  focus: boolean
  defaultEmail: string
  submit: string
  className?: string
  /** Called when they leave the field, so the other steps start with what is in it. */
  onTyped: (email: string) => void
  onEmail: (email: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const email = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className={cn("mt-8", className)}
      onSubmit={async (event) => {
        event.preventDefault()
        const field = email.current
        if (pending || away || !field) return
        const wrong = checkEmail(field)
        if (wrong) setError(wrong)
        else if (!(await call(() => onEmail(field.value)))) return
        email.current?.focus()
      }}
    >
      <TextField
        ref={email}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        defaultValue={defaultEmail}
        autoFocus={focus}
        error={error}
        onChange={() => setError("")}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <Submit pending={pending} waiting={away}>{submit}</Submit>
    </form>
  )
}

/** One password. A new one shows what it needs while they type. */
function PasswordForm({
  isNew = false,
  focus,
  email,
  submit,
  onForgot,
  onPassword,
}: {
  isNew?: boolean
  focus: boolean
  email: string
  submit: string
  onForgot?: () => void
  onPassword: (password: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-8"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const wrong = isNew ? checkPassword(password, email) : password ? "" : "Enter your password"
        if (wrong) setError(wrong)
        else if (!(await call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        ref={input}
        label={isNew ? "New password" : "Password"}
        beside={
          onForgot && (
            <button type="button" className={link} disabled={pending} onClick={onForgot}>
              Forgot password?
            </button>
          )
        }
        autoComplete={isNew ? "new-password" : "current-password"}
        autoFocus={focus}
        value={password}
        error={error}
        onChange={(event) => {
          setPassword(event.target.value)
          setError("")
        }}
      />
      {isNew && <Rules password={password} email={email} />}
      <Submit pending={pending}>{submit}</Submit>
    </form>
  )
}

function SignUpForm({
  focus,
  defaultEmail,
  choices,
  termsHref,
  privacyHref,
  onTyped,
  agreed,
  onAgreed,
  picked,
  onPicked,
  onAccount,
}: {
  focus: boolean
  defaultEmail: string
  choices: Choice[]
  termsHref: string
  privacyHref: string
  onTyped: (email: string) => void
  agreed: boolean
  onAgreed: (agreed: boolean) => void
  picked: string[]
  onPicked: (picked: string[]) => void
  onAccount: PanelAuthActions["onSignUp"]
}) {
  const { pending, error, setError, call } = useCall()
  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [wrong, setWrong] = React.useState<{ email?: string; password?: string; terms?: string }>({})
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const terms = React.useRef<HTMLButtonElement>(null)
  const id = React.useId()

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !emailField.current) return
        const found = {
          email: checkEmail(emailField.current),
          password: checkPassword(password, emailField.current.value),
          terms: agreed ? "" : "Tick the box to agree before you go on",
        }
        setWrong(found)
        setError("")
        if (found.email) return emailField.current.focus()
        if (found.password) return passwordField.current?.focus()
        if (found.terms) return terms.current?.focus()
        const details = { email: emailField.current.value, password, choices: picked }
        if (await call(() => onAccount(details))) emailField.current?.focus()
      }}
    >
      <TextField
        ref={emailField}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        value={email}
        autoFocus={focus}
        error={wrong.email || error}
        onChange={(event) => {
          setEmail(event.target.value)
          setWrong({ ...wrong, email: "" })
          setError("")
        }}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <div className="mt-4">
        <PasswordField
          ref={passwordField}
          label="Password"
          autoComplete="new-password"
          value={password}
          error={wrong.password}
          onChange={(event) => {
            setPassword(event.target.value)
            setWrong({ ...wrong, password: "" })
          }}
        />
        <Rules password={password} email={email} />
      </div>
      <div className="mt-6 flex gap-3 text-[14px] leading-5 text-ink-2">
        <Checkbox
          ref={terms}
          id={`${id}-terms`}
          className={cn("size-5 rounded-[4px] border-ink-3", ring)}
          checked={agreed}
          aria-invalid={wrong.terms ? true : undefined}
          aria-describedby={wrong.terms ? `${id}-terms-error` : undefined}
          onCheckedChange={(checked) => {
            onAgreed(checked === true)
            setWrong({ ...wrong, terms: "" })
          }}
        />
        <label htmlFor={`${id}-terms`}>
          I agree to the{" "}
          <a href={termsHref} className={cn("rounded-[4px] underline underline-offset-2 hover:text-ink", ring)}>
            terms of service
          </a>{" "}
          and the{" "}
          <a href={privacyHref} className={cn("rounded-[4px] underline underline-offset-2 hover:text-ink", ring)}>
            privacy policy
          </a>
          .
        </label>
      </div>
      <Problem id={`${id}-terms-error`}>{wrong.terms}</Problem>
      {choices.length > 0 && (
        <>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-options`}
            className={cn("mt-4 flex h-6 w-full cursor-pointer items-center justify-between rounded-[6px] px-2 text-[13px] font-medium text-ink-2 hover:text-ink", ring)}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide options" : "See options"}
            <ChevronDownIcon play="none" className={cn("transition-[rotate] duration-(--motion-base) ease-plain", open && "rotate-180")} />
          </button>
          <div
            id={`${id}-options`}
            inert={!open}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-(--motion-slow) ease-plain motion-reduce:transition-none",
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
            )}
          >
            {/* The room on each side keeps the focus ring from being cut off. */}
            <div className="-mx-2 min-h-0 overflow-hidden px-2">
              <div className="grid gap-5 pt-5 pb-1 text-[14px] leading-5 text-ink-2">
                {choices.map((choice) => (
                  <label key={choice.id} className="flex items-start justify-between gap-8">
                    <span>{choice.label}</span>
                    <Switch
                      className={cn("mt-px", ring)}
                      checked={picked.includes(choice.id)}
                      onCheckedChange={(checked) => onPicked(checked ? [...picked, choice.id] : picked.filter((one) => one !== choice.id))}
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      <Submit pending={pending} className="mt-6">
        Create my account
      </Submit>
    </form>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ justSent, onResend }: { justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <div className="mt-8">
      <Button
        variant="outline"
        size="lg"
        className={cn(button, "text-ink-2 tabular-nums aria-disabled:pointer-events-none aria-disabled:text-ink-3 aria-disabled:opacity-100")}
        /* Not `disabled`, which would drop the focus while it waits. */
        aria-disabled={off}
        onClick={send}
      >
        {pending && <Spinner />}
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

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, text, focus = false }: { children: string; text: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="text-[24px] leading-8 outline-none">
        {children}
      </h1>
      <p className="mt-2 leading-5 text-pretty text-ink-2">{text}</p>
    </>
  )
}

function Email({ children }: { children: string }) {
  return <span className="font-medium break-words text-ink">{children}</span>
}

function TextField({
  label,
  beside,
  error,
  end,
  className,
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
      <div className="flex items-center justify-between text-ink-2">
        <label htmlFor={id}>{label}</label>
        {beside}
      </div>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "block h-11 w-full min-w-0 appearance-none rounded-[12px] border border-line bg-field px-3 text-base text-ink outline-none",
            "transition-[background-color,border-color] duration-(--motion-base) focus:border-ink focus:outline-hidden focus:ring-1 focus:ring-ink",
            "aria-invalid:border-(--alert) aria-invalid:bg-(--alert)/5 aria-invalid:focus:ring-(--alert)",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_44px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            end && "pe-12",
            className
          )}
          {...props}
        />
        {end}
      </div>
      <Problem id={`${id}-error`}>{error}</Problem>
    </div>
  )
}

function PasswordField(props: Omit<React.ComponentProps<typeof TextField>, "end" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)

  return (
    <TextField
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <button
          type="button"
          className={cn("absolute inset-y-1.5 end-1.5 grid w-8 cursor-pointer place-items-center rounded-[8px] text-ink-3 hover:bg-hover hover:text-ink", ring)}
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      }
      {...props}
    />
  )
}

/** Answers what is wrong with a new password. */
function checkPassword(password: string, email: string) {
  if (!password) return "Choose a password"
  if (!RULES.every((rule) => rule.met(password, email))) return "That password is missing something from the list"
}

/** What the password needs, once there is something typed. A rule that is met gets a tick. */
function Rules({ password, email }: { password: string; email: string }) {
  if (!password) return null

  return (
    <div className="mt-3 text-[13px] leading-[17px] text-ink-2">
      Your password needs:
      <ul className="mt-2.5 grid gap-[7px]">
        {RULES.map((rule) => {
          const met = rule.met(password, email)
          return (
            <li key={rule.text} className={cn("flex items-center gap-2", met && "text-(--ok)")}>
              <span className="grid size-4 place-items-center">
                {met ? <CheckIcon play="mount" /> : <span className="size-1 rounded-full bg-current" />}
              </span>
              {rule.text}
              <span className="sr-only">{met ? ", done" : ", not yet"}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Submit({ pending, waiting = false, className, children }: { pending: boolean; waiting?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Button type="submit" size="lg" aria-disabled={pending || waiting} className={cn(button, "mt-4 hover:bg-(--press)", (pending || waiting) && "pointer-events-none", waiting && "opacity-45", className)}>
      {pending ? <Spinner label="Checking" className="size-5" /> : children}
    </Button>
  )
}

function Problem({ children, id }: { children?: React.ReactNode; id?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1 text-[12px] leading-4 text-danger">
      <TriangleAlertIcon play="none" className="shrink-0" />
      {children}
    </p>
  )
}

/** The browser's own menu, so it is a wheel on a phone. */
function Languages({ languages, value, onChange }: { languages: { value: string; label: string }[]; value?: string; onChange?: (language: string) => void }) {
  return (
    <div data-icon-trigger className="relative shrink-0 text-ink-2 hover:text-ink">
      <GlobeIcon className="pointer-events-none absolute top-2 start-3" />
      <select
        aria-label="Language"
        className={cn("h-8 cursor-pointer appearance-none rounded-[8px] border border-line bg-surface pe-9 ps-9 text-[14px] hover:bg-hover", ring)}
        {...(value === undefined ? {} : { value })}
        onChange={(event) => onChange?.(event.target.value)}
      >
        {languages.map((one) => (
          <option key={one.value} value={one.value}>
            {one.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon play="none" className="pointer-events-none absolute top-2 end-3" />
    </div>
  )
}

/* ---- The panel ---- */

const LESS_MOTION = "(prefers-reduced-motion: reduce)"
function watchMotion(changed: () => void) {
  const query = window.matchMedia(LESS_MOTION)
  query.addEventListener("change", changed)
  return () => query.removeEventListener("change", changed)
}

/**
 * The dark side, on a window wide enough for both. The slides move on their
 * own. They wait under the pointer and while the keyboard is on them, stop
 * with the button, and never start for someone who asked for less motion.
 */
function Panel({ title, slides, footer }: { title?: string; slides: Slide[]; footer?: React.ReactNode }) {
  const still = React.useSyncExternalStore(watchMotion, () => window.matchMedia(LESS_MOTION).matches, () => false)
  const [at, setAt] = React.useState(0)
  const [asked, setAsked] = React.useState<boolean | null>(null)
  const [held, setHeld] = React.useState(false)
  const playing = asked ?? !still
  const last = slides.length - 1

  React.useEffect(() => {
    if (!playing || held || last < 1) return
    const timer = setTimeout(() => setAt(at === last ? 0 : at + 1), SLIDE_FOR)
    return () => clearTimeout(timer)
  }, [at, playing, held, last])

  const control =
    "grid size-6 cursor-pointer place-items-center rounded-[6px] text-white outline-[#d9a3ee] hover:bg-white/10 focus-visible:outline-2 aria-disabled:cursor-default aria-disabled:text-white/35 aria-disabled:hover:bg-transparent"

  return (
    <aside aria-label="About the product" className="hidden min-w-0 flex-col overflow-hidden bg-(--stage) text-white lg:flex">
      <div className="flex flex-1 flex-col justify-center py-10">
        {title && <p className="mx-auto mb-10 max-w-[346px] px-4 text-center text-[21px] leading-7 text-balance">{title}</p>}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="What it does"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <div
            aria-live={playing ? "off" : "polite"}
            className="flex translate-x-(--moved) px-[12.5%] transition-[translate] rtl:-translate-x-(--moved) duration-[450ms] ease-plain motion-reduce:transition-none"
            style={{ "--moved": `${at * -75}%` } as React.CSSProperties}
          >
            {slides.map((slide, n) => (
              <div
                key={n}
                role="group"
                aria-roledescription="slide"
                aria-label={`${n + 1} of ${slides.length}`}
                inert={n !== at}
                className={cn(
                  "flex w-full shrink-0 flex-col rounded-[20px] border border-[#b96dd5]/60 bg-white/[0.02] p-6 text-center shadow-[inset_0_0_40px_rgb(0_0_0/0.35)]",
                  "transition-[scale,opacity] duration-[450ms] ease-plain motion-reduce:transition-none",
                  n !== at && "scale-95 opacity-60"
                )}
              >
                <p className="leading-5">{slide.label}</p>
                <p className="mt-1 text-[18px] leading-6 font-medium text-balance">{slide.title}</p>
                <div className="mt-auto pt-4">
                  <div className="aspect-[492/230] overflow-hidden rounded-[8px] *:size-full">{slide.art}</div>
                </div>
              </div>
            ))}
          </div>
          {last > 0 && (
            <div className="mt-4 flex justify-center gap-3">
              <button type="button" aria-label="Previous slide" aria-disabled={at === 0} className={control} onClick={() => at > 0 && setAt(at - 1)}>
                <ChevronLeftIcon />
              </button>
              <button type="button" aria-label={playing ? "Stop the slides" : "Play the slides"} className={control} onClick={() => setAsked(!playing)}>
                {playing ? <PauseIcon variant="solid" /> : <PlayIcon variant="solid" />}
              </button>
              <div className="flex">
                {slides.map((slide, n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Slide ${n + 1}, ${slide.label}`}
                    aria-current={n === at ? true : undefined}
                    className={control}
                    onClick={() => setAt(n)}
                  >
                    <span className={cn("size-2 rounded-full transition-colors duration-(--motion-base)", n === at ? "bg-white" : "bg-[#847e85]")} />
                  </button>
                ))}
              </div>
              <button type="button" aria-label="Next slide" aria-disabled={at === last} className={control} onClick={() => at < last && setAt(at + 1)}>
                <ChevronRightIcon />
              </button>
            </div>
          )}
        </div>
      </div>
      {footer && <div className="px-14 pb-20 text-center text-[14px] leading-5 font-medium text-[#d0ced1]">{footer}</div>}
    </aside>
  )
}

/* ---- What it says and shows until you pass your own ---- */

const CHOICES: Choice[] = [
  { id: "tips", label: "Send me tips and offers by email." },
  { id: "activity", label: "Use what I do in the app to suggest things to me." },
]

/** Question, options and an answer, with the request that made them in front. */
function AskArt() {
  return (
    <svg viewBox="0 0 492 230" aria-hidden direction="ltr" className="bg-[linear-gradient(200deg,#c493dd_0%,#7d4a96_32%,#3a2b3e_70%,#2a222b_100%)] text-[13px]">
      <rect x="206" y="62" width="262" height="190" rx="12" fill="#f8f1e7" />
      <text x="230" y="98" fill="#3c323e" fontSize="16" fontWeight="600">
        How was your first week?
      </text>
      {["Better than I hoped", "About right", "Harder than I hoped"].map((text, n) => (
        <g key={text} transform={`translate(230 ${116 + n * 38})`}>
          <rect width="214" height="30" rx="8" fill={n === 0 ? "#2f6b45" : "#eadfce"} />
          <rect x="7" y="7" width="16" height="16" rx="4" fill={n === 0 ? "#f8f1e7" : "#fffaf2"} />
          <text x="15" y="19" textAnchor="middle" fontSize="10" fontWeight="600" fill={n === 0 ? "#2f6b45" : "#655d67"}>
            {"ABC"[n]}
          </text>
          <text x="33" y="19.5" fill={n === 0 ? "#ffffff" : "#3c323e"}>
            {text}
          </text>
        </g>
      ))}
      <rect x="28" y="34" width="190" height="82" rx="12" fill="#322834e0" stroke="#ffffff40" />
      <text x="44" y="60" fill="#ecd6f7">
        Ask new customers how
      </text>
      <text x="44" y="79" fill="#ecd6f7">
        their first week went
      </text>
      <path d="M169 68v14" stroke="#ecd6f7" strokeWidth="1.5" />
      <circle cx="201" cy="99" r="9" fill="#c493dd" />
      <path d="M201 103.5v-9m-3.5 3.5 3.5 -3.5 3.5 3.5" fill="none" stroke="#322834" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const PEOPLE = [
  { initials: "MO", width: 92, tag: "Needs a reply", fill: "#f2c14e", tagFill: "#fbe6b0", ink: "#5e4200" },
  { initials: "IR", width: 118, tag: "Happy", fill: "#8fcf9a", tagFill: "#d3efd8", ink: "#1f4d2e" },
  { initials: "TS", width: 76, tag: "New", fill: "#c493dd", tagFill: "#ecd6f7", ink: "#542c69" },
  { initials: "AK", width: 104, tag: "Happy", fill: "#f0a594", tagFill: "#d3efd8", ink: "#1f4d2e" },
]

/** People in a list, each with a tag, and how many are waiting. */
function SortArt() {
  return (
    <svg viewBox="0 0 492 230" aria-hidden direction="ltr" className="bg-[linear-gradient(160deg,#2a222b_20%,#4d3158_60%,#9a5bb8_100%)] text-[12px]">
      <rect x="56" y="38" width="330" height="214" rx="12" fill="#fdfbff" />
      {PEOPLE.map((one, n) => (
        <g key={one.initials} transform={`translate(56 ${46 + n * 46})`}>
          {n > 0 && <path d="M16 0.5h298" stroke="#3c323e1f" />}
          <circle cx="32" cy="23" r="13" fill={one.fill} />
          <text x="32" y="26.5" textAnchor="middle" fontSize="10" fontWeight="600" fill="#2a222b">
            {one.initials}
          </text>
          <rect x="56" y="14" width={one.width} height="7" rx="3.5" fill="#3c323e" />
          <rect x="56" y="27" width={one.width * 0.66} height="6" rx="3" fill="#c4c1c5" />
          <rect x={314 - one.tag.length * 6.4 - 18} y="12" width={one.tag.length * 6.4 + 18} height="22" rx="11" fill={one.tagFill} />
          <text x={314 - (one.tag.length * 6.4 + 18) / 2} y="27" textAnchor="middle" fontWeight="500" fill={one.ink}>
            {one.tag}
          </text>
        </g>
      ))}
      <rect x="318" y="22" width="138" height="38" rx="10" fill="#322834" stroke="#ffffff40" />
      <circle cx="338" cy="41" r="4" fill="#f2c14e" />
      <text x="351" y="45.5" fontSize="13" fontWeight="500" fill="#ffffff">
        1 needs a reply
      </text>
    </svg>
  )
}

const NODES = [
  { x: 28, y: 95, width: 122, text: "New answer", dot: "#c493dd" },
  { x: 196, y: 42, width: 96, text: "Happy", dot: "#8fcf9a" },
  { x: 196, y: 148, width: 96, text: "Unhappy", dot: "#f0a594" },
  { x: 334, y: 42, width: 134, text: "Ask for a review", dot: "#f2c14e" },
  { x: 334, y: 148, width: 134, text: "Tell the team", dot: "#f2c14e" },
]

/** One answer that goes two ways. */
function ActArt() {
  return (
    <svg viewBox="0 0 492 230" aria-hidden direction="ltr" className="bg-[radial-gradient(90%_120%_at_100%_0%,#a566c4_0%,#5a386a_45%,#2a222b_100%)] text-[13px]">
      <path d="M150 115h12c22 0 12 -53 34 -53M150 115h12c22 0 12 53 34 53M292 62h42M292 168h42" fill="none" stroke="#e3c8f2" strokeWidth="1.5" />
      {NODES.map((one) => (
        <g key={one.text} transform={`translate(${one.x} ${one.y})`}>
          <rect width={one.width} height="40" rx="10" fill="#fdfbff" />
          <circle cx="17" cy="20" r="5" fill={one.dot} />
          <text x="30" y="24.5" fontWeight="500" fill="#3c323e">
            {one.text}
          </text>
        </g>
      ))}
    </svg>
  )
}

const SLIDES: Slide[] = [
  { label: "Ask", title: "Say what you want to know and get a form", art: <AskArt /> },
  { label: "Sort", title: "See who answered and who is waiting", art: <SortArt /> },
  { label: "Act", title: "Send every answer to the right place", art: <ActArt /> },
]

export { PanelAuthScreen, type PanelAuthActions, type PanelAuthStep }
