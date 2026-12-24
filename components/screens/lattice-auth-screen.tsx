"use client"

import "@fontsource-variable/anybody"
import "@fontsource-variable/dm-sans"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a tool for developers: a narrow form beside a column of woven
 * strings with tiles that a marker travels between. The reset, the link and
 * the last step stand alone in the middle of the page.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --stage is the panel, --strand-a to c the strings, --tile and --dots the
 * tiles, --mark the four squares and the caption.
 */
const look = [
  "font-['DM_Sans_Variable',system-ui,sans-serif]",
  "[--page:#ececee] [--canvas:#ececee] [--surface:#ffffff] [--field:#ffffff] [--hover:#f4f4f5] [--fill:#ededef]",
  "[--ink:#171717] [--ink-2:#55555c] [--ink-3:#66666d] [--line:#85858c] [--line-soft:#dcdce0]",
  "[--brand:#2be9a0] [--brand-ink:#000000] [--edge:#12855a] [--link:#2450d8] [--danger:#b4231f] [--danger-ink:var(--danger)] [--focus:#171717]",
  "[--stage:#4c58d9] [--strand-a:#ff9a70] [--strand-b:#ffc6f2] [--strand-c:#eef0ff] [--tile:#7ab4ff] [--dots:#ffffff] [--mark:#ecffa3]",
  "dark:[--page:#171717] dark:[--canvas:#171717] dark:[--surface:#1b1b1b] dark:[--field:#1b1b1b] dark:[--hover:#222222] dark:[--fill:#313131]",
  "dark:[--ink:#f7f7f7] dark:[--ink-2:#a3a3a3] dark:[--ink-3:#a3a3a3] dark:[--line:#6e6e6e] dark:[--line-soft:#333333]",
  "dark:[--edge:#2be9a0] dark:[--link:#5f89ff] dark:[--danger:#ff6b6b] dark:[--focus:#f7f7f7]",
  "dark:[--stage:#3d3654] dark:[--strand-a:#ff7f57] dark:[--strand-b:#ffaaff] dark:[--strand-c:#ffcaf4] dark:[--tile:#71adff] dark:[--dots:#c4ffdc]",
  "[--elev-card:none] [--motion-press:1]",
]

const ring = "outline-(--focus) focus-visible:outline-2 focus-visible:outline-offset-2"
const quiet = cn("cursor-pointer rounded-[2px] text-ink-2 transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-45", ring)
const linked = cn("cursor-pointer rounded-[2px] font-bold text-(--link) underline hover:opacity-80", ring)
const box = "rounded-[4px]!"
const main = cn(
  box,
  ring,
  "h-10 w-full gap-4 border-(--edge) bg-brand text-[14px] font-normal text-brand-ink hover:border-(--edge)/90 hover:bg-brand/90 focus-visible:ring-0 disabled:opacity-30"
)
const other = cn(
  box,
  ring,
  "h-10 w-full gap-4 border-line bg-fill px-6 text-[14px] font-normal text-ink shadow-none hover:border-ink-3 hover:bg-[color-mix(in_srgb,var(--fill),var(--ink)_6%)] focus-visible:ring-0 disabled:opacity-30 aria-disabled:opacity-30 has-[>svg:first-child]:ps-6"
)

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** What a new password needs. The ones that are missing are listed under the field. */
const RULES: { label: string; met: (password: string) => boolean }[] = [
  { label: `At least ${MIN_PASSWORD} characters`, met: (p) => p.length >= MIN_PASSWORD },
  { label: "One uppercase letter", met: (p) => /\p{Lu}/u.test(p) },
  { label: "One number", met: (p) => /\d/.test(p) },
  { label: "One special character", met: (p) => /[^\p{L}\p{N}]/u.test(p) },
]
const CODE_LENGTH = 6
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30

type LatticeAuthStep = "log-in" | "sso" | "sign-up" | "verify" | "reset" | "sent" | "new-password" | "done"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

type LatticeAuthActions = {
  /** Check the email and the password. Say the same thing whichever of the two is wrong. */
  onLogIn: (details: { email: string; password: string }) => Answer
  /** Make the account and email a code that confirms the address. */
  onSignUp: (details: { email: string; password: string }) => Answer
  /** Check the code from that email. */
  onVerify: (code: string) => Answer
  /** Email a new code. */
  onResendCode: (email: string) => Answer
  /** Email a link to set a new password. */
  onSendLink: (email: string) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Send them to their company's own sign in page. Leave out to hide SSO. */
  onSso?: (email: string) => Answer
  /** Leave out to hide the provider buttons. SSO stays if onSso is there. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

/* The steps with the panel beside them. The others stand alone. */
const SPLIT: LatticeAuthStep[] = ["log-in", "sso", "sign-up", "verify"]

function LatticeAuthScreen({
  appName = "Plain",
  logo,
  providers = ["github", "gitlab", "chatgpt", "google"],
  defaultStep = "log-in",
  defaultEmail = "",
  onStepChange,
  history = true,
  caption = "The woven\nsystem",
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: LatticeAuthActions & {
  appName?: string
  /** Your mark, above the title. Size it in em: it is 48px, and 32px on a phone. */
  logo?: React.ReactNode
  /** The buttons under the form, in order. SSO is added after them. */
  providers?: Provider[]
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: LatticeAuthStep
  defaultEmail?: string
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: LatticeAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** Two short lines beside the strings. Pass null to leave them out. */
  caption?: string | null
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const { step, moved, go, end } = useFlow(defaultStep, onStepChange, { history, about: email, start: "log-in", name: "lattice-auth" })
  const [changed, setChanged] = React.useState(false)
  /* One of the provider buttons is working. */
  const [away, setAway] = React.useState(false)

  const split = SPLIT.includes(step)

  /* The buttons of a step. SSO and email are steps of this screen, the rest are yours. */
  function done() {
    end()
    actions.onDone?.()
  }

  function others(verb: string, list: Provider[], busy: boolean) {
    /* Without onProvider only the two that are steps of this screen are left. */
    const shown = actions.onProvider ? list : list.filter((id) => id === "sso" || id === "email")
    if (!shown.length) return null
    return (
      <ProviderButtons
        key={step}
        providers={shown}
        verb={verb}
        disabled={busy}
        onPendingChange={setAway}
        className={cn("[&>div:first-child]:gap-3", step === "sign-up" && "[&>div:first-child]:gap-4")}
        buttonClassName={other}
        onProvider={async (id) => {
          if (id === "sso") return go("sso")
          if (id === "email") return go("log-in")
          const message = problemIn(await actions.onProvider?.(id))
          if (message) return message
          done()
        }}
      />
    )
  }

  const withSso: Provider[] = actions.onSso ? [...providers, "sso"] : providers

  const hasOthers = Boolean(actions.onSso) || Boolean(actions.onProvider && providers.length)

  const backToLogIn = (
    <button type="button" className={cn(quiet, "mx-auto mt-6 block text-[14px] leading-5 font-medium text-ink")} onClick={() => go("log-in")}>
      Back to log in
    </button>
  )

  const toSignUp = (
    <Under>
      Don&apos;t have an account?{" "}
      <button type="button" className={linked} onClick={() => go("sign-up")}>
        Sign up
      </button>
    </Under>
  )

  const steps: Record<LatticeAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <>
        <Title>Log in to your account</Title>
        {toSignUp}
        <AccountForm
          focus={moved}
          email={email}
          onEmail={setEmail}
          away={away}
          submit="Log in"
          onForgot={() => go("reset")}
          onAccount={async (details) => {
            const message = problemIn(await actions.onLogIn(details))
            if (message) return message
            done()
          }}
        >
          {(busy) =>
            hasOthers && (
              <>
                <div className="my-5 flex items-center gap-3 text-[12px] leading-4 text-ink-2 before:h-px before:flex-1 before:bg-(--line-soft) after:h-px after:flex-1 after:bg-(--line-soft)">
                  Or log in with
                </div>
                {others("Sign in with", withSso, busy)}
              </>
            )
          }
        </AccountForm>
      </>
    ),
    sso: () => (
      <>
        <Title>Log in to your account</Title>
        {toSignUp}
        {/* It ends on another site, so there is no onDone. */}
        <EmailForm
          focus={moved}
          email={email}
          onEmail={setEmail}
          away={away}
          label="Enter work email"
          submit="Sign in with SSO"
          onSend={async (typed) => actions.onSso?.(typed)}
        >
          {(busy) =>
            hasOthers ? (
              <>
                <div className="my-5 flex items-center gap-3 text-[12px] leading-4 text-ink-2 before:h-px before:flex-1 before:bg-(--line-soft) after:h-px after:flex-1 after:bg-(--line-soft)">
                  Or log in with
                </div>
                {others("Sign in with", [...providers, "email"], busy)}
              </>
            ) : (
              backToLogIn
            )
          }
        </EmailForm>
      </>
    ),
    "sign-up": () => (
      <>
        <Title>Create an account</Title>
        <Under>
          Already have an account?{" "}
          <button type="button" className={linked} onClick={() => go("log-in")}>
            Log in
          </button>
        </Under>
        <AccountForm
          isNew
          focus={moved}
          email={email}
          onEmail={setEmail}
          away={away}
          submit={`Start using ${appName}`}
          onAccount={async (details) => {
            const message = problemIn(await actions.onSignUp(details))
            if (message) return message
            setEmail(details.email)
            go("verify")
          }}
        >
          {(busy) => <div className="mt-4">{others("Sign up with", providers, busy)}</div>}
        </AccountForm>
      </>
    ),
    verify: () => (
      <>
        <Title>Check your email</Title>
        <Under>
          Enter the {CODE_LENGTH} digit code we sent to <span className="break-words text-ink">{email || "your address"}</span>.
        </Under>
        <CodeForm
          focus={moved}
          onVerify={async (code) => {
            const message = problemIn(await actions.onVerify(code))
            if (message) return message
            setChanged(false)
            go("done", "close")
          }}
          onResend={() => actions.onResendCode(email)}
        />
        <button type="button" className={cn(quiet, "mx-auto mt-4 block text-[14px] leading-5")} onClick={() => go("sign-up")}>
          Use another email
        </button>
      </>
    ),
    reset: () => (
      <>
        <Title small>Forgot your password?</Title>
        <p className="mt-2 text-center text-[14px] leading-5 text-ink-2">Enter your email to receive a reset link.</p>
        <EmailForm
          alone
          focus={moved}
          email={email}
          onEmail={setEmail}
          away={false}
          label="Email"
          submit="Send reset link"
          onSend={async (typed) => {
            const message = problemIn(await actions.onSendLink(typed))
            if (message) return message
            setEmail(typed)
            go("sent")
          }}
        />
        {backToLogIn}
      </>
    ),
    sent: () => (
      <>
        <Title small focus={moved}>
          Check your email
        </Title>
        <p className="mt-2 text-center text-[14px] leading-5 text-ink-2">
          If there is an account for <span className="break-words text-ink">{email || "that address"}</span>, a link to set a new password is on
          its way.
        </p>
        <div className="mt-6">
          <Resend label="Send it again" className={main} justSent={moved} onResend={() => actions.onSendLink(email)} />
        </div>
        {backToLogIn}
      </>
    ),
    "new-password": () => (
      <>
        <Title small>Set a new password</Title>
        <p className="mt-2 text-center text-[14px] leading-5 text-ink-2">You will use it the next time you log in.</p>
        <NewPasswordForm
          focus={moved}
          email={email}
          onPassword={async (password) => {
            const message = problemIn(await actions.onNewPassword(password))
            if (message) return message
            setChanged(true)
            go("done", "close")
          }}
        />
        {backToLogIn}
      </>
    ),
    done: () => (
      <>
        <Title small focus={moved}>
          {changed ? "Password changed" : "Your account is ready"}
        </Title>
        <p className="mt-2 text-center text-[14px] leading-5 text-ink-2">
          {changed ? "You can log in with your new password now." : `Your email is confirmed. ${appName} is set up for you.`}
        </p>
        <Button size="lg" autoFocus={false} className={cn(main, "mt-6")} onClick={() => (changed ? go("log-in", "close") : done())}>
          {changed ? "Log in" : "Continue"}
          <ArrowRightIcon className="size-3!" />
        </Button>
      </>
    ),
  }

  return (
    <div data-density="comfortable" className={cn(look, "flex min-h-dvh bg-canvas text-[14px] leading-5 text-ink", className)}>
      <div className={cn("flex w-full min-w-0 flex-col", split && "px-2 py-2 sm:px-4 lg:w-2/5")}>
        <main className={cn("flex flex-1 flex-col", split && "rounded-[4px] bg-surface")}>
          <div className={cn("flex flex-1 flex-col justify-center", split ? "px-10 py-12 sm:px-12" : "px-5 py-12")}>
            {/* Keyed by the step, so each one starts clean and fades in. */}
            <div
              key={step}
              className={cn(
                "mx-auto w-full animate-in fade-in-0 duration-(--motion-slow) ease-plain motion-reduce:animate-none",
                split ? "max-w-[380px]" : "max-w-[350px]"
              )}
            >
              <a
                href={homeHref}
                aria-label={appName}
                className={cn(
                  "mx-auto flex w-fit items-center justify-center rounded-[4px] text-brand",
                  ring,
                  split ? "mb-1 h-8 text-[32px] sm:h-16 sm:text-[48px]" : "mb-16 h-12 text-[48px]"
                )}
              >
                {logo ?? <span aria-hidden className="block size-[1em] rounded-[0.2em] bg-brand" />}
              </a>
              {steps[step]()}
            </div>
          </div>
          {step === "sign-up" && (
            <p className="mx-auto max-w-[320px] px-4 pt-2 pb-4 text-center text-ink-2">
              By signing up, you agree to the
              <br />
              <a href={termsHref} className={cn(quiet, "underline")}>
                Terms of service
              </a>{" "}
              and{" "}
              <a href={privacyHref} className={cn(quiet, "underline")}>
                Privacy policy
              </a>
              .
            </p>
          )}
        </main>
      </div>
      {split && (
        <aside aria-hidden className="relative hidden min-w-0 flex-1 overflow-hidden bg-(--stage) lg:block">
          <Lattice caption={caption} />
        </aside>
      )}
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

/** An email and a password, to log in or to sign up. What the server says goes in a box over both. */
function AccountForm({
  isNew = false,
  focus,
  email: typed,
  onEmail,
  away,
  submit,
  onForgot,
  onAccount,
  children,
}: {
  isNew?: boolean
  focus: boolean
  email: string
  onEmail: (email: string) => void
  away: boolean
  submit: string
  onForgot?: () => void
  onAccount: (details: { email: string; password: string }) => Answer
  /** What comes under the button. It is told when the form is busy. */
  children: (busy: boolean) => React.ReactNode
}) {
  const { pending, error, setError, call } = useCall()
  const [emailError, setEmailError] = React.useState("")
  const [passwordError, setPasswordError] = React.useState("")
  const [password, setPassword] = React.useState("")
  const email = React.useRef<HTMLInputElement>(null)
  const secret = React.useRef<HTMLInputElement>(null)
  const rules = React.useId()
  const missing = isNew ? RULES.filter((rule) => !rule.met(password)) : []
  const listed = password !== "" && missing.length > 0

  return (
    <>
      <form
        method="post"
        noValidate
        className="mt-7 sm:mt-10 lg:mt-12"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || away || !email.current || !secret.current) return
          setError("")
          const wrong = checkEmail(email.current)
          if (wrong) {
            setEmailError(wrong)
            return email.current.focus()
          }
          if (!password) setPasswordError(isNew ? "Choose a password" : "Enter your password")
          else if (missing.length > 0) setPasswordError("That password does not have all of these yet")
          else if (!(await call(() => onAccount({ email: email.current!.value, password })))) return
          secret.current?.focus()
        }}
      >
        <Problem banner className="mb-5">
          {error}
        </Problem>
        <Field
          ref={email}
          label="Enter work email"
          gap={isNew ? "mt-2" : "mt-1"}
          name="email"
          type="email"
          autoComplete="username"
          placeholder="me@example.com"
          defaultValue={typed}
          readOnly={pending}
          autoFocus={focus}
          error={emailError}
          onChange={(event) => {
            setEmailError("")
            setError("")
            onEmail(event.target.value)
          }}
        />
        <div className={isNew ? "mt-4" : "mt-5"}>
          <PasswordField
            ref={secret}
            label="Enter password"
            gap={isNew ? "mt-2" : "mt-1"}
            autoComplete={isNew ? "new-password" : "current-password"}
            placeholder="••••••••••••••••"
            aria-describedby={listed ? rules : undefined}
            error={passwordError}
            attached={listed}
            end={
              onForgot && (
                <button type="button" className={cn(quiet, "text-[14px] leading-5")} disabled={pending} onClick={onForgot}>
                  Forgot password?
                </button>
              )
            }
            onChange={(event) => {
              setPassword(event.target.value)
              setPasswordError("")
              setError("")
            }}
          />
          {isNew && <Rules id={rules} open={listed} missing={missing.map((rule) => rule.label)} />}
        </div>
        <Submit pending={pending} disabled={away} className={isNew ? "mt-10" : "mt-11"}>
          {submit}
        </Submit>
      </form>
      {children(pending)}
    </>
  )
}

function EmailForm({
  alone = false,
  focus,
  email: typed,
  onEmail,
  away,
  label,
  submit,
  onSend,
  children,
}: {
  /** On a page of its own, where the field and the gaps are smaller. */
  alone?: boolean
  focus: boolean
  email: string
  onEmail: (email: string) => void
  away: boolean
  label: string
  submit: string
  onSend: (email: string) => Answer
  children?: (busy: boolean) => React.ReactNode
}) {
  const { pending, error, setError, call } = useCall()
  const [emailError, setEmailError] = React.useState("")
  const email = React.useRef<HTMLInputElement>(null)

  return (
    <>
      <form
        method="post"
        noValidate
        className={alone ? "mt-6" : "mt-7 sm:mt-10 lg:mt-12"}
        onSubmit={async (event) => {
          event.preventDefault()
          const field = email.current
          if (pending || away || !field) return
          setError("")
          const wrong = checkEmail(field)
          if (wrong) setEmailError(wrong)
          else if (!(await call(() => onSend(field.value)))) return
          email.current?.focus()
        }}
      >
        <Problem banner className="mb-5">
          {error}
        </Problem>
        <Field
          ref={email}
          label={label}
          gap={alone ? "mt-2" : "mt-1"}
          className={alone ? "sm:h-8 sm:text-[14px] lg:h-8" : undefined}
          strong={alone}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={alone ? "you@example.com" : "me@example.com"}
          defaultValue={typed}
          readOnly={pending}
          autoFocus={focus}
          error={emailError}
          onChange={(event) => {
            setEmailError("")
            setError("")
            onEmail(event.target.value)
          }}
        />
        <Submit pending={pending} disabled={away} className={alone ? "mt-4" : "mt-11"} arrow={!alone}>
          {submit}
        </Submit>
      </form>
      {children?.(pending)}
    </>
  )
}

function NewPasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const [passwordError, setPasswordError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const rules = React.useId()
  const missing = RULES.filter((rule) => !rule.met(password))
  const listed = password !== "" && missing.length > 0

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        setError("")
        if (!password) setPasswordError("Choose a password")
        else if (missing.length > 0) setPasswordError("That password does not have all of these yet")
        else if (!(await call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <Problem banner className="mb-5">
        {error}
      </Problem>
      <PasswordField
        ref={input}
        label="New password"
        gap="mt-2"
        strong
        autoComplete="new-password"
        autoFocus={focus}
        aria-describedby={listed ? rules : undefined}
        error={passwordError}
        attached={listed}
        onChange={(event) => {
          setPassword(event.target.value)
          setPasswordError("")
        }}
      />
      <Rules id={rules} open={listed} missing={missing.map((rule) => rule.label)} />
      <Submit pending={pending} className="mt-4" arrow={false}>
        Save password
      </Submit>
    </form>
  )
}

/** The code from an email. The last digit checks it. */
function CodeForm({ focus, onVerify, onResend }: { focus: boolean; onVerify: (code: string) => Answer; onResend: () => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [code, setCode] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function check(value: string) {
    if (value.length < CODE_LENGTH) setError(`Enter all ${CODE_LENGTH} digits`)
    else if (!(await call(() => onVerify(value)))) return
    else setCode("")
    input.current?.focus()
  }

  return (
    <>
      <form
        method="post"
        noValidate
        className="mt-7 sm:mt-10 lg:mt-12"
        onSubmit={(event) => {
          event.preventDefault()
          if (!pending) check(code)
        }}
      >
        <label htmlFor={id} className="block text-ink-2">
          Code from the email
        </label>
        <InputOTP
          ref={input}
          id={id}
          maxLength={CODE_LENGTH}
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus={focus}
          value={code}
          readOnly={pending}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          containerClassName="mt-2"
          onChange={(value) => {
            setCode(value)
            setError("")
          }}
          onComplete={check}
        >
          <InputOTPGroup className="w-full gap-2">
            {Array.from({ length: CODE_LENGTH }, (_, n) => (
              <InputOTPSlot
                key={n}
                index={n}
                aria-invalid={error ? true : undefined}
                className="h-11 w-auto min-w-0 flex-1 rounded-[4px] font-[inherit] data-[active=true]:border-ink data-[active=true]:ring-ink/25"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <Problem id={`${id}-error`} className="mt-2">
          {error}
        </Problem>
        <Submit pending={pending} className="mt-11">
          Confirm email
        </Submit>
      </form>
      <div className="mt-3">
        <Resend label="Send a new code" className={other} justSent={focus} onResend={onResend} />
      </div>
    </>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ label, className, justSent, onResend }: { label: string; className: string; justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="lg"
        className={cn(className, "tabular-nums aria-disabled:pointer-events-none aria-disabled:opacity-30")}
        /* Not `disabled`, which would drop the focus while it waits. */
        aria-disabled={off}
        onClick={send}
      >
        {pending && <Spinner />}
        {left > 0 ? `${label} in ${left}s` : label}
      </Button>
      <span role="status" className="sr-only">
        {sent && "Email sent"}
      </span>
      <Problem className="mt-2">{error}</Problem>
    </>
  )
}

/* ---- The parts ---- */

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, small = false, focus = false }: { children: string; small?: boolean; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <h1
      ref={heading}
      tabIndex={-1}
      className={cn(
        "text-center [font-family:'Anybody_Variable','DM_Sans_Variable',sans-serif] font-semibold outline-none",
        small ? "text-[24px] leading-8 tracking-[-0.025em]" : "text-[24px] leading-8 tracking-[0.005em] sm:text-[30px] sm:leading-9"
      )}
    >
      {children}
    </h1>
  )
}

function Under({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-center text-ink-2">{children}</p>
}

function Field({
  label,
  gap,
  strong = false,
  error,
  end,
  inside,
  attached = false,
  className,
  "aria-describedby": describedBy,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  /** From the label to the field. */
  gap: string
  /** A label in the colour of the text, on a page of its own. */
  strong?: boolean
  error?: string
  /** Beside the label, at the end. */
  end?: React.ReactNode
  /** A button inside the field, at the end. */
  inside?: React.ReactNode
  /** A box hangs from the bottom of the field. */
  attached?: boolean
}) {
  const id = React.useId()

  return (
    <div>
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-x-2">
        <label htmlFor={id} className={cn("leading-6", !strong && "text-ink-2")}>
          {label}
        </label>
        {end}
      </div>
      <div className={cn("relative", gap)}>
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={cn(error && `${id}-error`, describedBy) || undefined}
          className={cn(
            /* 16px on a phone, or iOS zooms in on the field. */
            "block h-9 w-full min-w-0 appearance-none rounded-[4px] border border-line bg-field px-3 text-base text-ink transition-colors placeholder:text-ink-3 hover:bg-hover sm:h-10 lg:h-11",
            "outline-none focus:border-ink focus:outline-hidden focus:shadow-[0_0_0_1px_var(--ink)] aria-invalid:border-danger aria-invalid:focus:shadow-[0_0_0_1px_var(--danger)]",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_40px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            attached && "rounded-b-none",
            inside && "pe-11",
            className
          )}
          {...props}
        />
        {inside}
      </div>
      <Problem id={`${id}-error`} className="mt-2">
        {error}
      </Problem>
    </div>
  )
}

function PasswordField(props: Omit<React.ComponentProps<typeof Field>, "inside" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)

  return (
    <Field
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      inside={
        <button
          type="button"
          className={cn(
            "absolute inset-y-px end-px grid w-10 cursor-pointer place-items-center rounded-[3px] text-ink-2 hover:text-ink focus-visible:-outline-offset-2",
            "outline-(--focus) focus-visible:outline-2"
          )}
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

/** What a new password still needs. It slides open under the field and closes when nothing is missing. */
function Rules({ id, open, missing }: { id: string; open: boolean; missing: string[] }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-(--motion-base) ease-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <ul
          id={id}
          aria-label="Still missing from the password"
          className={cn("-mt-px grid gap-1 rounded-b-[4px] border border-line bg-surface p-4 text-[12px] leading-4 text-danger sm:grid-cols-2", !open && "invisible")}
        >
          {missing.map((label) => (
            <li key={label} className="flex items-center gap-1.5">
              <CircleAlertIcon play="none" className="size-3 shrink-0" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Submit({
  pending,
  disabled = false,
  arrow = true,
  className,
  children,
}: {
  pending: boolean
  disabled?: boolean
  arrow?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <Button type="submit" size="lg" aria-disabled={pending || disabled} className={cn(main, (pending || disabled) && "pointer-events-none opacity-30", className)}>
      {pending ? (
        <>
          <Spinner label="Checking" />
          Loading...
        </>
      ) : (
        <>
          {children}
          {arrow && <ArrowRightIcon className="size-3!" />}
        </>
      )}
    </Button>
  )
}

/** A problem. With `banner` it is a box over the form, for what the server said. */
function Problem({ children, id, banner = false, className }: { children?: React.ReactNode; id?: string; banner?: boolean; className?: string }) {
  if (!children) return null

  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "text-[14px] leading-5 text-danger",
        banner ? "rounded-[4px] border border-danger/50 bg-danger/10 p-3" : "flex items-start gap-1.5",
        className
      )}
    >
      {!banner && <CircleAlertIcon play="none" className="mt-[3px] size-3.5 shrink-0" />}
      {children}
    </p>
  )
}

/* ---- The strings and the tiles ---- */

/*
 * Drawn on a canvas, on a column 900 units tall that is scaled to the window.
 * The strings are two hands of helices round a cylinder, wound at two pitches
 * so that where they cross drifts down the column. All of them slide down at
 * DRIFT. A marker of four squares travels between five tiles, turning a
 * quarter as it goes, and the tile under it grows. Now and then the tiles
 * stutter out and come back.
 */
const RADIUS = 127.5
const STRANDS = 21
const PITCH = [630, 600]
const DRIFT = 16
const TILES = [97, 266, 450, 634, 803]
const ROUTE = [4, 1, 0, 2, 3, 1, 4, 2, 0, 3]
const MOVE = 2000
const TRAVEL = 1000
const CYCLE = 13300
const TAU = Math.PI * 2

type Point = [number, number, number]

/** Dots along a line, at an even step. */
function dotted(line: (t: number) => Point, count: number) {
  return Array.from({ length: count }, (_, n) => line(n / count))
}

/** Dots along the straight edges between pairs of points. `round` pushes them out to a ball. */
function edges(pairs: [Point, Point][], each: number, round = false) {
  return pairs.flatMap(([a, b]) =>
    dotted((t) => {
      const p: Point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
      const length = round ? Math.hypot(...p) : 1
      return [p[0] / length, p[1] / length, p[2] / length]
    }, each)
  )
}

/** A cube of three by three, its edges. */
function cage() {
  const at = [-0.58, 0, 0.58]
  return edges(
    at.flatMap((a) =>
      at.flatMap((b): [Point, Point][] => [
        [
          [-0.58, a, b],
          [0.58, a, b],
        ],
        [
          [a, -0.58, b],
          [a, 0.58, b],
        ],
        [
          [a, b, -0.58],
          [a, b, 0.58],
        ],
      ])
    ),
    18
  )
}

/** Eight faces cut into triangles and blown up to a ball. */
function facets() {
  const cuts = 3
  const pairs: [Point, Point][] = []
  for (const x of [1, -1])
    for (const y of [1, -1])
      for (const z of [1, -1]) {
        const at = (i: number, j: number): Point => [(x * i) / cuts, (y * j) / cuts, (z * (cuts - i - j)) / cuts]
        for (let i = 0; i < cuts; i++)
          for (let j = 0; i + j < cuts; j++) pairs.push([at(i, j), at(i + 1, j)], [at(i, j), at(i, j + 1)], [at(i + 1, j), at(i, j + 1)])
      }
  return edges(pairs, 9, true)
}

/* One figure for each tile: a ring, a wound ball, a cube, a faceted ball and three hoops. */
const FIGURES: Point[][] = [
  Array.from({ length: 14 }, (_, ring) =>
    dotted((t) => {
      const u = (ring / 14) * TAU
      const r = 0.68 + 0.3 * Math.cos(t * TAU)
      return [r * Math.cos(u), 0.3 * Math.sin(t * TAU), r * Math.sin(u)]
    }, 34)
  ).flat(),
  [0, Math.PI].flatMap((turn) =>
    dotted((t) => {
      const lat = (t - 0.5) * Math.PI
      const lon = lat * 13 + turn
      return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]
    }, 260)
  ),
  cage(),
  facets(),
  [0, 1, 2].flatMap((axis) =>
    [1, 0.72].flatMap((r) =>
      dotted((t) => {
        const p = [r * Math.cos(t * TAU), r * Math.sin(t * TAU), 0]
        return [p[axis], p[(axis + 1) % 3], p[(axis + 2) % 3]]
      }, 80)
    )
  ),
]

/** The same number between 0 and 1 every time, for the stutter. */
function chance(a: number, b: number) {
  let n = Math.imul(a + 1, 374761393) + Math.imul(b + 1, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

/** How solid a tile is at this time. */
function presence(tile: number, time: number) {
  const at = time % CYCLE
  if (at < 9900) return 1
  const likely = at < 11000 ? 1 - (at - 9900) / 1100 : at < 12300 ? 0 : (at - 12300) / 1000
  const step = Math.floor(time / 66)
  const roll = chance(tile, step)
  const level = chance(tile + 9, step)
  if (roll < likely) return level < 0.6 ? 1 : 0.7
  return level < (at >= 11000 && at < 12300 ? 0.85 : 0.5) ? 0 : 0.2
}

function ease(t: number) {
  if (t <= 0 || t >= 1) return t <= 0 ? 0 : 1
  return t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (10 - 20 * t)) / 2
}

type Paint = { strands: string[]; tile: string; dots: string; mark: string }

/* How far the strings slide before they are drawn again, and the room beside the column for the width of a line. */
const STRETCH = 64
const HALF = RADIUS + 2

/** The strings from `top` to `bottom`, as they are after sliding this far. */
function drawStrings(ctx: CanvasRenderingContext2D, top: number, bottom: number, slide: number, colours: string[]) {
  /* One path for each colour, in front of the column and behind it. */
  const paths = colours.map(() => [new Path2D(), new Path2D()])
  for (let hand = 0; hand < 2; hand++) {
    const way = hand ? -1 : 1
    for (let n = 0; n < STRANDS; n++) {
      const colour = n % 5 === 0 ? 0 : n % 2 ? 1 : 2
      const radius = RADIUS - (n % 3)
      let before = -1
      let x = 0
      for (let y = top; y <= bottom; y += 6) {
        const angle = (way * TAU * (y - slide)) / PITCH[hand] + (TAU * n) / STRANDS + hand * 0.4
        const next = radius * Math.sin(angle)
        const side = Math.cos(angle) > 0 ? 0 : 1
        if (y > top) {
          const path = paths[colour][side]
          if (side !== before || y === top + 6) path.moveTo(x, y - 6)
          path.lineTo(next, y)
        }
        before = side
        x = next
      }
    }
  }
  ctx.lineWidth = 1.2
  paths.forEach((sides, colour) => {
    ctx.strokeStyle = colours[colour]
    for (const side of [1, 0]) {
      ctx.globalAlpha = side ? 0.55 : 1
      ctx.stroke(sides[side])
    }
  })
  ctx.globalAlpha = 1
}

/**
 * All the strings slide down together, so they are drawn once on a strip a
 * little taller than the column, and a frame only copies it lower. The strip
 * is drawn again when it has slid its length, and when a colour or the size is new.
 */
function strings() {
  const strip = document.createElement("canvas")
  const ctx = strip.getContext("2d")
  let key = ""
  let from = 0
  let left = 0
  let above = 0

  return (on: CanvasRenderingContext2D, height: number, scale: number, time: number, paint: Paint) => {
    if (!ctx) return
    const slide = (time / 1000) * DRIFT
    const top = -STRETCH - 6
    const now = `${scale} ${paint.strands}`
    if (now !== key || slide < from || slide - from > STRETCH) {
      key = now
      from = slide
      /* Whole pixels on the left and above, or the copy is softer than the drawing. */
      left = Math.ceil(HALF * scale)
      above = Math.ceil(-top * scale)
      strip.width = left * 2
      strip.height = above + Math.ceil((height + 6) * scale)
      ctx.setTransform(scale, 0, 0, scale, left, above)
      drawStrings(ctx, top, height + 6, slide, paint.strands)
    }
    on.drawImage(strip, -left / scale, slide - from - above / scale, strip.width / scale, strip.height / scale)
  }
}

function draw(ctx: CanvasRenderingContext2D, time: number, paint: Paint) {
  /* Where the marker is. */
  const leg = Math.floor(time / MOVE)
  const to = ROUTE[leg % ROUTE.length]
  const from = leg ? ROUTE[(leg - 1) % ROUTE.length] : to
  const local = time % MOVE
  const gone = ease(local / TRAVEL)
  const marker = TILES[from] + (TILES[to] - TILES[from]) * gone

  TILES.forEach((y, n) => {
    const solid = presence(n, time)
    if (!solid) return
    const size = 66 + 66 * Math.max(0, 1 - Math.abs(y - marker) / 150)
    ctx.globalAlpha = solid
    ctx.fillStyle = paint.tile
    ctx.fillRect(-size / 2, y - size / 2, size, size)

    const turn = time / 2900 + n * 1.3
    const cos = Math.cos(turn)
    const sin = Math.sin(turn)
    const reach = size * 0.4
    ctx.fillStyle = paint.dots
    for (const [px, py, pz] of FIGURES[n]) {
      const rx = px * cos + pz * sin
      const rz = pz * cos - px * sin
      const ry = py * 0.88 - rz * 0.47
      const depth = py * 0.47 + rz * 0.88
      ctx.globalAlpha = solid * (depth > 0 ? 0.95 : 0.35)
      ctx.fillRect(rx * reach - 0.6, y + ry * reach - 0.6, 1.3, 1.3)
    }
  })

  /* The squares wink twice after they arrive. */
  const wink = leg && ((local > 1250 && local < 1350) || (local > 1550 && local < 1600))
  if (!wink) {
    ctx.save()
    ctx.translate(0, marker)
    ctx.rotate((Math.sign(TILES[to] - TILES[from]) * gone * TAU) / 4)
    ctx.globalAlpha = presence(to, time)
    ctx.fillStyle = paint.mark
    for (let n = 0; n < 4; n++) {
      ctx.fillRect(-7.5, -96, 15, 15)
      ctx.rotate(TAU / 4)
    }
    ctx.restore()
  }
  ctx.globalAlpha = 1
}

/** The canvas and its caption. It runs only while it can be seen, and holds still for less motion. */
function Lattice({ caption }: { caption: string | null }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const element = canvas.current
    const ctx = element?.getContext("2d")
    if (!element || !ctx) return

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let time = 0
    let last = 0
    let read = 0
    let seen = false
    let paint: Paint
    const drawColumn = strings()

    function colours() {
      const style = getComputedStyle(element!)
      const get = (name: string) => style.getPropertyValue(name).trim()
      paint = { strands: [get("--strand-a"), get("--strand-b"), get("--strand-c")], tile: get("--tile"), dots: get("--dots"), mark: get("--mark") }
    }

    function render() {
      const width = element!.clientWidth
      const height = element!.clientHeight
      if (!width || !height) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const scale = height / 900
      if (element!.width !== Math.round(width * ratio) || element!.height !== Math.round(height * ratio)) {
        element!.width = Math.round(width * ratio)
        element!.height = Math.round(height * ratio)
      }
      ctx!.setTransform(1, 0, 0, 1, 0, 0)
      ctx!.clearRect(0, 0, element!.width, element!.height)
      ctx!.setTransform(ratio * scale, 0, 0, ratio * scale, (width / 2) * ratio, 0)
      drawColumn(ctx!, 900, ratio * scale, time, paint)
      draw(ctx!, time, paint)
    }

    function tick(now: number) {
      /* A long gap, such as a hidden tab, does not move the drawing on. */
      time += last ? Math.min(now - last, 100) : 0
      last = now
      /* The mode can change while it runs. */
      if (now - read > 400) {
        colours()
        read = now
      }
      render()
      frame = requestAnimationFrame(tick)
    }

    function run() {
      cancelAnimationFrame(frame)
      last = 0
      colours()
      if (!seen) return
      if (calm.matches) {
        time = 0
        render()
      } else if (!document.hidden) frame = requestAnimationFrame(tick)
    }

    const sight = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      run()
    })
    const size = new ResizeObserver(() => seen && render())
    /* A still picture has to be painted again when the mode changes. */
    const mode = new MutationObserver(() => {
      if (!calm.matches || !seen) return
      colours()
      render()
    })
    sight.observe(element)
    size.observe(element)
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    calm.addEventListener("change", run)
    document.addEventListener("visibilitychange", run)
    return () => {
      cancelAnimationFrame(frame)
      sight.disconnect()
      size.disconnect()
      mode.disconnect()
      calm.removeEventListener("change", run)
      document.removeEventListener("visibilitychange", run)
    }
  }, [])

  return (
    <div className="absolute inset-x-0 top-1/2 h-[min(100%,100dvh)] -translate-y-1/2">
      <canvas ref={canvas} className="block size-full" />
      {caption && (
        <p className="absolute bottom-6 start-[calc(50%+min(18dvh,162px))] max-w-[calc(50%-min(18dvh,162px)-8px)] text-[14px] leading-5 font-bold tracking-[-0.025em] whitespace-pre-line text-(--mark)">
          {caption}
        </p>
      )}
    </div>
  )
}

export { LatticeAuthScreen, type LatticeAuthActions, type LatticeAuthStep }
