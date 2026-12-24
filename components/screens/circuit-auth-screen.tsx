"use client"

import "@fontsource-variable/geist"

import * as React from "react"

import { problemIn, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { KeyIcon } from "@/components/icons/key"
import { MailIcon } from "@/components/icons/mail"
import { PauseIcon } from "@/components/icons/pause"
import { PencilIcon } from "@/components/icons/pencil"
import { PlayIcon } from "@/components/icons/play"
import { ShieldIcon } from "@/components/icons/shield"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a product for developers: one small card with strips under it,
 * on a page where light runs along faint traces. Email first, then a password,
 * a code by email or a passkey. Sign up has a second half that shows what you
 * get.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --edge is the line of a control, --foot the strips under the card, --half
 * the left half of the sign up, --press the main button under the pointer and
 * --beam-from and --beam-to the two ends of the light, as red green blue.
 */
const look = [
  "font-['Geist_Variable',system-ui,sans-serif]",
  "[--page:#ececee] [--surface:#ffffff] [--field:#ffffff] [--foot:#f7f7f7] [--half:#f2f2f2] [--hover:rgb(0_0_0/0.04)]",
  "[--ink:#2b2b34] [--ink-2:#5f5f6f] [--ink-3:#686878] [--line:rgb(0_0_0/0.07)] [--edge:#8c8c94] [--rim:rgb(0_0_0/0.07)]",
  "[--brand:#6c47ff] [--brand-ink:#ffffff] [--link:#6c47ff] [--press:#5f3bf0] [--danger:#d32626] [--ok:#167c3a]",
  "[--trace:rgb(0_0_0/0.06)] [--wing:#ffffff] [--glow:0.32] [--beam-from:58_190_235] [--beam-to:98_72_246]",
  "dark:[--page:#1b1b1f] dark:[--surface:#1b1b1f] dark:[--field:#1b1b1f] dark:[--foot:#222226] dark:[--half:#202025] dark:[--hover:rgb(255_255_255/0.04)]",
  "dark:[--ink:#f6f6f7] dark:[--ink-2:#adadb7] dark:[--ink-3:#9d9da8] dark:[--line:rgb(255_255_255/0.07)] dark:[--edge:#6e6e76] dark:[--rim:rgb(255_255_255/0.07)]",
  "dark:[--brand:#846bff] dark:[--brand-ink:#000000] dark:[--link:#9078ff] dark:[--press:#9d89ff] dark:[--danger:#f73d3d] dark:[--ok:#45c66a]",
  "dark:[--trace:rgb(255_255_255/0.05)] dark:[--wing:rgb(255_255_255/0.04)] dark:[--glow:0.05] dark:[--beam-from:58_212_253]",
  "[--elev-card:none] [--motion-press:1]",
]

const ring = "outline-(--link) focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2"
const link = cn("cursor-pointer rounded-[4px] font-medium text-(--link) hover:underline disabled:pointer-events-none disabled:opacity-50", ring)
const quiet = cn("rounded-[4px] hover:text-ink hover:underline", ring)
const control = "h-[33.4px] w-full gap-3 rounded-[6px]! border-0 px-3 text-[14px] leading-[19.4px] duration-100 has-[>svg:first-child]:ps-3"
const primary = cn(
  control,
  "relative gap-2 bg-brand text-brand-ink hover:bg-(--press)",
  "shadow-[0_0_0_1px_var(--brand),inset_0_1px_1px_rgb(255_255_255/0.07),0_2px_3px_rgb(34_42_53/0.2),0_1px_1px_rgb(0_0_0/0.24)]",
  /* The light along its top edge. */
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[6px] before:bg-linear-to-b before:from-white/11 before:to-transparent",
  "outline-(--link) focus-visible:ring-4 focus-visible:ring-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2"
)
const other = cn(
  control,
  "bg-transparent text-ink-2 shadow-[0_0_0_1px_var(--edge),0_2px_3px_-1px_rgb(0_0_0/0.08)]! hover:bg-hover",
  ring,
  "[&_svg]:size-4"
)

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** How long to wait before another code can be sent, in seconds. */
const RESEND_AFTER = 30
/** How long one highlight stays, in milliseconds. */
const HIGHLIGHT_FOR = 7000

type CircuitAuthStep =
  | "log-in"
  | "password"
  | "methods"
  | "code"
  | "passkey"
  | "sign-up"
  | "verify"
  | "forgot"
  | "reset-code"
  | "new-password"
  | "changed"

/** What a code by email is for. */
type CodeReason = "log-in" | "sign-up" | "reset"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

/** One thing to say beside the sign up. */
type Highlight = { icon: React.ReactNode; title: string; label: string; detail: string }

type CircuitAuthActions = {
  /** Check the email and the password. */
  onLogIn: (details: { email: string; password: string }) => Answer
  /** Make the account and email a code that confirms the address. */
  onSignUp: (details: { email: string; password: string }) => Answer
  /** Email a code. Also called to send any code again. Answer nothing when there is no such account. */
  onSendCode: (email: string, reason: CodeReason) => Answer
  /** Check a code. */
  onCode: (details: { email: string; code: string; reason: CodeReason }) => Answer
  /** Save the new password. */
  onNewPassword: (details: { password: string; signOutOthers: boolean }) => Answer
  /** Ask the browser for a passkey. Leave out to hide it. */
  onPasskey?: () => Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

function CircuitAuthScreen({
  appName = "Plain",
  logo,
  providers = ["microsoft", "gitlab", "github", "google"],
  highlights = HIGHLIGHTS,
  defaultStep = "log-in",
  defaultEmail = "",
  onStepChange,
  homeHref = "/",
  supportHref = "/support",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: CircuitAuthActions & {
  appName?: string
  /** Your mark, 20px, beside the name. */
  logo?: React.ReactNode
  /** Which buttons, in order. */
  providers?: Provider[]
  /** What the other half of the sign up says, one after another. Pass an empty list to leave it out. */
  highlights?: Highlight[]
  /** Where it starts: "sign-up" on your sign up page. */
  defaultStep?: CircuitAuthStep
  defaultEmail?: string
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: CircuitAuthStep) => void
  homeHref?: string
  /** "Support", and "Get help" for someone who has no way left to sign in. */
  supportHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [step, setStep] = React.useState(defaultStep)
  const [email, setEmail] = React.useState(defaultEmail)
  /* The first step leaves focus alone. Every step after it takes it. */
  const [moved, setMoved] = React.useState(false)

  function go(next: CircuitAuthStep) {
    setMoved(true)
    setStep(next)
    onStepChange?.(next)
  }

  const done = () => actions.onDone?.()
  const split = step === "sign-up" || step === "verify"
  const who = email || "your address"

  async function provide(provider: Provider) {
    const message = problemIn(await actions.onProvider?.(provider))
    if (message) return message
    done()
  }

  async function sendCode(reason: CodeReason, next: CircuitAuthStep) {
    const message = problemIn(await actions.onSendCode(email, reason))
    if (message) return message
    go(next)
  }

  const brand = (
    <a href={homeHref} aria-label={appName} className={cn("mx-auto mb-4 flex h-6 w-fit items-center gap-1.5 rounded-[4px] text-[22px] font-semibold tracking-[-0.03em]", ring)}>
      {logo}
      {appName}
    </a>
  )

  const address = (
    <span className="mt-1 flex items-center justify-center gap-2 text-ink-2">
      <span className="min-w-0 truncate">{who}</span>
      <button type="button" aria-label="Use another email" className={cn("shrink-0 cursor-pointer rounded-[4px] text-(--link)", ring)} onClick={() => go("log-in")}>
        <PencilIcon />
      </button>
    </span>
  )

  const under = (text: string, onClick: () => void) => (
    <button type="button" className={cn(link, "mx-auto mt-3 block")} onClick={onClick}>
      {text}
    </button>
  )

  /* The ways in that are not the one they are on. */
  const methods = (
    <Methods
      email={email}
      providers={actions.onProvider ? providers : []}
      onProvider={provide}
      onCode={email ? () => sendCode("log-in", "code") : undefined}
      onPasskey={actions.onPasskey && (() => go("passkey"))}
      onPassword={step === "methods" && email ? () => go("password") : undefined}
    />
  )

  const code = (reason: CodeReason, next: () => void) => (
    <CodeForm
      focus={moved}
      onCode={async (typed) => actions.onCode({ email, code: typed, reason })}
      onResend={() => actions.onSendCode(email, reason)}
      onPassed={next}
    />
  )

  const steps: Record<CircuitAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <>
        {brand}
        <Title sub="Welcome back! Please sign in to continue">{`Sign in to ${appName}`}</Title>
        <Entry
          focus={moved}
          providers={actions.onProvider ? providers : []}
          onProvider={provide}
          defaultEmail={email}
          onEntry={async (details) => {
            setEmail(details.email)
            go("password")
          }}
        />
        {actions.onPasskey && (
          <button type="button" className={cn(link, "mx-auto mt-8 block")} onClick={() => go("passkey")}>
            Use passkey instead
          </button>
        )}
      </>
    ),
    password: () => (
      <>
        {brand}
        <Title
          sub={
            <>
              Enter the password for your account
              {address}
            </>
          }
        >
          Enter your password
        </Title>
        <PasswordStep
          focus={moved}
          email={email}
          onForgot={() => go("forgot")}
          onPassword={async (password) => {
            const message = problemIn(await actions.onLogIn({ email, password }))
            if (message) return message
            done()
          }}
        />
        {under("Use another method", () => go("methods"))}
      </>
    ),
    methods: () => (
      <>
        {brand}
        <Title focus={moved} sub="Trouble getting in? Any of these will sign you in.">
          Use another method
        </Title>
        <div className="mt-8">{methods}</div>
        {under("Back", () => go(email ? "password" : "log-in"))}
      </>
    ),
    forgot: () => (
      <>
        {brand}
        <Title focus={moved}>Forgot password?</Title>
        <ResetStart onReset={() => sendCode("reset", "reset-code")} />
        <Divider className="my-6">Or, sign in with another method</Divider>
        {methods}
        {under("Back", () => go("password"))}
      </>
    ),
    code: () => (
      <>
        <Title
          sub={
            <>
              If there is an account for this address, we sent it a code
              {address}
            </>
          }
        >
          Check your email
        </Title>
        {code("log-in", done)}
        {under("Use another method", () => go("methods"))}
      </>
    ),
    passkey: () => (
      <>
        {brand}
        <Title focus={moved} sub="Your browser will ask for your fingerprint, face or screen lock.">
          Use your passkey
        </Title>
        <PasskeyStep
          onPasskey={async () => {
            if (!actions.onPasskey) return "Passkeys can't be checked here. Use another method."
            const message = problemIn(await actions.onPasskey())
            if (message) return message
            done()
          }}
        />
        {email ? under("Use another method", () => go("methods")) : under("Back", () => go("log-in"))}
      </>
    ),
    "sign-up": () => (
      <>
        {brand}
        <Title sub="It takes a minute to set up.">Create your account</Title>
        <Entry
          isNew
          focus={moved}
          providers={actions.onProvider ? providers : []}
          onProvider={provide}
          defaultEmail={email}
          onEntry={async (details) => {
            const message = problemIn(await actions.onSignUp(details))
            if (message) return message
            setEmail(details.email)
            go("verify")
          }}
        />
      </>
    ),
    verify: () => (
      <>
        <Title
          sub={
            <>
              Enter the verification code sent to your email
              {address}
            </>
          }
        >
          Verify your email
        </Title>
        {code("sign-up", done)}
      </>
    ),
    "reset-code": () => (
      <>
        <Title
          sub={
            <>
              If there is an account for this address, enter the code we sent to it
              {address}
            </>
          }
        >
          Reset password
        </Title>
        {code("reset", () => go("new-password"))}
        {under("Back", () => go("forgot"))}
      </>
    ),
    "new-password": () => (
      <>
        {brand}
        <Title>Set new password</Title>
        <NewPassword
          focus={moved}
          email={email}
          onPassword={async (details) => {
            const message = problemIn(await actions.onNewPassword(details))
            if (message) return message
            go("changed")
          }}
        />
        {under("Back", () => go("log-in"))}
      </>
    ),
    changed: () => (
      <>
        {brand}
        <Title focus={moved} sub="Your new password is saved.">
          Password changed
        </Title>
        <Button className={cn(primary, "mt-8")} onClick={done}>
          Continue
        </Button>
      </>
    ),
  }

  const swap =
    step === "log-in" ? (
      <>
        Don&apos;t have an account?{" "}
        <button type="button" className={link} onClick={() => go("sign-up")}>
          Sign up
        </button>
      </>
    ) : step === "sign-up" ? (
      <>
        Already have an account?{" "}
        <button type="button" className={link} onClick={() => go("log-in")}>
          Sign in
        </button>
      </>
    ) : step === "methods" || step === "forgot" ? (
      <>
        Don&apos;t have any of these?{" "}
        <a href={supportHref} className={link}>
          Get help
        </a>
      </>
    ) : null

  const links = [
    { text: "Support", href: supportHref },
    { text: "Privacy", href: privacyHref },
    { text: "Terms", href: termsHref },
  ]
  const terms = (
    <p>
      By signing up, you agree to our{" "}
      <a href={termsHref} className={cn(quiet, "font-medium")}>
        Terms of Service
      </a>{" "}
      and{" "}
      <a href={privacyHref} className={cn(quiet, "font-medium")}>
        Privacy Policy
      </a>
      .
    </p>
  )

  return (
    <div data-density="comfortable" className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-hidden bg-page text-[14px] leading-[19.4px] text-ink", className)}>
      <Backdrop split={split} />

      <main className={cn("flex flex-1 flex-col items-center justify-center px-5 py-4", split && "lg:w-[608px] lg:pt-0 lg:pb-5")}>
        {/* The card and the strips under it. */}
        <div className="relative w-full max-w-[400px] animate-in fade-in-0 duration-200 ease-in-out">
          {split && (
            <div aria-hidden className="absolute -inset-x-2 top-10 bottom-0 -z-10 rounded-[16px] bg-linear-to-b from-[rgb(58_212_253)] to-[rgb(98_72_246)] opacity-(--glow) blur-xl" />
          )}
          <div className="rounded-[12px] bg-(--foot) shadow-[0_0_0_1px_var(--rim),0_5px_15px_rgb(0_0_0/0.08),0_15px_35px_-5px_rgb(0_0_0/0.2)]">
            <div className="relative -mx-px -mt-px rounded-[8px] bg-surface px-10 py-8 shadow-[0_0_2px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.06),0_0_0_1px_var(--line)]">
              <Grow>
                {/* Keyed by the step, so each one starts clean and fades in. */}
                <div key={step} className="animate-in fade-in-0 duration-200 ease-in-out">
                  {steps[step]()}
                </div>
              </Grow>
            </div>
            <div className="text-center">
              {swap && <p className="px-8 py-4 text-ink-2">{swap}</p>}
              <p className={cn("flex h-[49px] items-center justify-center gap-1.5 text-[12px] leading-4 font-medium text-ink-2", swap && "border-t border-line")}>
                Protected by
                <span className="flex items-center gap-1 *:size-3.5! *:rounded-[4px]! *:opacity-70">{logo}</span>
                {appName}
              </p>
            </div>
          </div>
        </div>
      </main>

      {split && highlights.length > 0 && <Highlights highlights={highlights} logo={logo} />}

      {split ? (
        <footer className="pb-6 text-center leading-5 text-ink-2 lg:pb-0">
          <div className="px-4 text-balance lg:absolute lg:bottom-6 lg:start-0 lg:w-[608px]">{terms}</div>
          <p className="mt-2 lg:absolute lg:bottom-6 lg:start-1/2 lg:mt-0 lg:w-[616px]">
            <a href={supportHref} className={quiet}>
              Support
            </a>
            <span aria-hidden className="px-2">
              ·
            </span>
            © {appName}
          </p>
        </footer>
      ) : (
        <footer className="mx-auto flex w-full max-w-[440px] justify-between gap-3 px-5 pb-6 leading-5 text-ink-2">
          <span>© {appName}</span>
          <ul className="flex">
            {links.map((one, n) => (
              <li key={one.text} className="flex">
                {n > 0 && (
                  <span aria-hidden className="px-[7px]">
                    ·
                  </span>
                )}
                <a href={one.href} className={quiet}>
                  {one.text}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </div>
  )
}

/* ---- The forms ---- */

/** Runs one call at a time and keeps what it answered. */
function useCall() {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  async function call(work: () => Answer) {
    if (pending) return
    setPending(true)
    setError("")
    let message: string
    try {
      message = problemIn(await work())
    } catch {
      message = "Something went wrong. Try again."
    }
    setPending(false)
    if (message) setError(message)
    return message
  }

  return { pending, error, setError, call }
}

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address"
  if (!field.validity.valid) return "That email address is not complete"
}

/** The first card of signing in or up: the providers, then the email, and a password for a new account. */
function Entry({
  isNew = false,
  focus,
  providers,
  defaultEmail,
  onProvider,
  onEntry,
}: {
  isNew?: boolean
  focus: boolean
  providers: Provider[]
  defaultEmail: string
  onProvider: (provider: Provider) => Answer
  onEntry: (details: { email: string; password: string }) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const [emailError, setEmailError] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [providing, setProviding] = React.useState(false)
  const email = React.useRef<HTMLInputElement>(null)
  const secret = React.useRef<HTMLInputElement>(null)

  return (
    <>
      {providers.length > 0 && (
        <>
          {/* Icons alone, side by side. The name is still what a screen reader hears. */}
          <ProviderButtons
            className="mt-8 [&>div:first-child]:flex [&>div:first-child]:gap-2 [&>div:first-child>*]:flex-1"
            buttonClassName={cn(other, "min-w-0 gap-0 px-0 text-[0px] has-[>svg:first-child]:ps-0")}
            providers={providers}
            onProvider={onProvider}
            onPendingChange={setProviding}
            disabled={pending}
          />
          <Divider className="mt-6">or</Divider>
        </>
      )}
      <form
        method="post"
        noValidate
        className={providers.length > 0 ? "mt-6" : "mt-8"}
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || providing || !email.current) return
          const wrong = checkEmail(email.current)
          if (wrong) {
            setEmailError(wrong)
            return email.current.focus()
          }
          if (isNew && password.length < MIN_PASSWORD) {
            setError(password ? `Your password must have ${MIN_PASSWORD} or more characters.` : "Choose a password")
            return secret.current?.focus()
          }
          const details = { email: email.current.value, password }
          if (await call(() => onEntry(details))) (isNew ? secret : email).current?.focus()
        }}
      >
        <TextField
          ref={email}
          label="Email address"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="Enter your email address"
          defaultValue={defaultEmail}
          autoFocus={focus}
          readOnly={pending}
          dim={pending || providing}
          error={emailError || (isNew ? "" : error)}
          onChange={() => {
            setEmailError("")
            setError("")
          }}
        />
        {isNew && (
          <div className="mt-6">
            <NewField
              ref={secret}
              label="Password"
              placeholder="Create a password"
              value={password}
              readOnly={pending}
              dim={pending || providing}
              error={error}
              onChange={(event) => {
                setPassword(event.target.value)
                setError("")
              }}
            />
          </div>
        )}
        <Submit pending={pending} disabled={providing}>
          Continue
        </Submit>
      </form>
    </>
  )
}

function PasswordStep({
  focus,
  email,
  onForgot,
  onPassword,
}: {
  focus: boolean
  email: string
  onForgot: () => void
  onPassword: (password: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-8"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const password = input.current?.value ?? ""
        if (!password) setError("Enter your password")
        else if (!(await call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        ref={input}
        label="Password"
        beside={
          <button type="button" className={cn(link, "text-[12px] leading-4")} disabled={pending} onClick={onForgot}>
            Forgot password?
          </button>
        }
        placeholder="Enter your password"
        autoComplete="current-password"
        autoFocus={focus}
        readOnly={pending}
        dim={pending}
        error={error}
        onChange={() => setError("")}
      />
      <Submit pending={pending}>Continue</Submit>
    </form>
  )
}

/** A new password, typed twice, and whether to sign out everywhere else. */
function NewPassword({
  focus,
  email,
  onPassword,
}: {
  focus: boolean
  email: string
  onPassword: (details: { password: string; signOutOthers: boolean }) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const [again, setAgain] = React.useState("")
  const [signOut, setSignOut] = React.useState(true)
  const [wrong, setWrong] = React.useState<{ password?: string; again?: string }>({})
  const first = React.useRef<HTMLInputElement>(null)
  const second = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  return (
    <form
      method="post"
      noValidate
      className="mt-8"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const found = {
          password: password.length < MIN_PASSWORD ? `Your password must have ${MIN_PASSWORD} or more characters.` : "",
          again: !again ? "Type the password again" : again !== password ? "Passwords don't match." : "",
        }
        setWrong(found)
        setError("")
        if (found.password) return first.current?.focus()
        if (found.again) return second.current?.focus()
        if (await call(() => onPassword({ password, signOutOthers: signOut }))) first.current?.focus()
      }}
    >
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <NewField
        ref={first}
        label="New password"
        value={password}
        autoFocus={focus}
        readOnly={pending}
        dim={pending}
        error={wrong.password || error}
        onChange={(event) => {
          setPassword(event.target.value)
          setWrong({})
          setError("")
        }}
      />
      <div className="mt-6">
        <PasswordField
          ref={second}
          label="Confirm password"
          autoComplete="new-password"
          value={again}
          readOnly={pending}
          dim={pending}
          error={wrong.again}
          ok={again && again === password ? "Passwords match." : undefined}
          onChange={(event) => {
            setAgain(event.target.value)
            setWrong({})
          }}
        />
      </div>
      <div className="mt-6 flex items-center gap-2">
        <Checkbox id={id} className={cn("size-3.5 rounded-[3px] border-(--edge)", ring)} checked={signOut} onCheckedChange={(checked) => setSignOut(checked === true)} />
        <label htmlFor={id} className="font-medium">
          Sign out of all other devices
        </label>
      </div>
      <Submit pending={pending} arrow={false}>
        Reset password
      </Submit>
    </form>
  )
}

/** Six boxes that send themselves when the last one is filled, and a way to get another code. */
function CodeForm({
  focus,
  onCode,
  onResend,
  onPassed,
}: {
  focus: boolean
  onCode: (code: string) => Answer
  onResend: () => Answer
  onPassed: () => void
}) {
  const { pending, error, setError, call } = useCall()
  const resend = useCall()
  const [code, setCode] = React.useState("")
  const [passed, setPassed] = React.useState(false)
  /* A code has just been sent, so the next one has to wait. */
  const [wait, setWait] = React.useState(RESEND_AFTER)
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const next = React.useRef(onPassed)

  React.useEffect(() => {
    next.current = onPassed
  })

  React.useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  /* Long enough to read that the code was right. */
  React.useEffect(() => {
    if (!passed) return
    const timer = setTimeout(() => next.current(), 800)
    return () => clearTimeout(timer)
  }, [passed])

  async function check(typed: string) {
    if (pending || passed) return
    if (typed.length < 6) setError("Enter the six digits")
    else if (!(await call(() => onCode(typed)))) return setPassed(true)
    setCode("")
    input.current?.focus()
  }

  return (
    <form
      method="post"
      noValidate
      className="mt-8"
      onSubmit={(event) => {
        event.preventDefault()
        check(code)
      }}
    >
      <InputOTP
        ref={input}
        maxLength={6}
        value={code}
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus={focus}
        readOnly={pending || passed}
        aria-label="Verification code"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        containerClassName="justify-center"
        onChange={(value) => {
          setCode(value.replace(/\D/g, ""))
          if (value) setError("")
        }}
        onComplete={check}
      >
        <InputOTPGroup className="w-full justify-center gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <InputOTPSlot
              key={n}
              index={n}
              className={cn(
                "h-[38px] w-auto max-w-10 min-w-0 flex-1 rounded-[6px] border-0 font-sans font-medium shadow-[0_0_0_1px_var(--edge)]",
                "data-[active=true]:shadow-[0_0_0_1px_var(--ink-2),0_0_0_4px_rgb(128_128_140/0.25)] data-[active=true]:ring-0",
                error && "shadow-[0_0_0_1px_var(--danger)]",
                passed && "shadow-[0_0_0_1px_var(--ok)]"
              )}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <Note id={`${id}-error`} error={error} ok={passed ? "Success" : undefined} center />
      <p className="mt-1.5 text-center text-[12px] leading-4">
        <button
          type="button"
          className={cn(link, "disabled:text-ink-3 disabled:no-underline disabled:opacity-100")}
          disabled={wait > 0 || resend.pending || passed}
          onClick={async () => {
            if (await resend.call(onResend)) return
            setWait(RESEND_AFTER)
            input.current?.focus()
          }}
        >
          Didn&apos;t receive a code? Resend{wait > 0 && ` (${wait})`}
        </button>
      </p>
      <span role="status" className="sr-only">
        {wait > 0 && "Code sent"}
      </span>
      <Note error={resend.error} center />
      <Submit pending={pending || passed}>Continue</Submit>
    </form>
  )
}

function ResetStart({ onReset }: { onReset: () => Answer }) {
  const { pending, error, call } = useCall()

  return (
    <div className="mt-8">
      <Button className={cn(primary, pending && "pointer-events-none opacity-50")} aria-disabled={pending} onClick={() => call(onReset)}>
        {pending ? <Busy /> : "Reset your password"}
      </Button>
      <Note error={error} center />
    </div>
  )
}

function PasskeyStep({ onPasskey }: { onPasskey: () => Answer }) {
  const { pending, error, call } = useCall()

  return (
    <div className="mt-8">
      <Button className={cn(primary, pending && "pointer-events-none opacity-50")} aria-disabled={pending} onClick={() => call(onPasskey)}>
        {pending ? <Busy /> : "Continue"}
      </Button>
      <Note error={error} center />
    </div>
  )
}

/** Every other way in: the providers by name, then a code, a passkey or the password. */
function Methods({
  email,
  providers,
  onProvider,
  onCode,
  onPasskey,
  onPassword,
}: {
  email: string
  providers: Provider[]
  onProvider: (provider: Provider) => Answer
  onCode?: () => Answer
  onPasskey?: () => void
  onPassword?: () => void
}) {
  const { pending, error, call } = useCall()
  const [away, setAway] = React.useState(false)
  const busy = pending || away
  const row = cn(other, "h-auto! min-h-[33.4px] min-w-0 gap-3 py-1.5 font-medium")

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      {providers.length > 0 && (
        /* Two to a row, and a last one on its own takes the whole row. */
        <ProviderButtons layout="row" columns={2} providers={providers} onProvider={onProvider} disabled={pending} onPendingChange={setAway} buttonClassName={cn(other, "min-w-0 gap-2 overflow-hidden px-2 has-[>svg:first-child]:ps-2 sm:gap-3")} />
      )}
      {onCode && (
        <Button variant="outline" className={cn(row, "whitespace-normal", busy && "pointer-events-none opacity-50")} aria-disabled={busy} onClick={() => !away && call(onCode)}>
          {pending ? <Busy /> : <MailIcon />}
          <span className="min-w-0 break-words">Email code to {email}</span>
        </Button>
      )}
      {onPasskey && (
        <Button variant="outline" className={row} disabled={busy} onClick={onPasskey}>
          <KeyIcon />
          Use your passkey
        </Button>
      )}
      {onPassword && (
        <Button variant="outline" className={row} disabled={busy} onClick={onPassword}>
          <ShieldIcon />
          Use your password
        </Button>
      )}
      <Note error={error} center />
    </div>
  )
}

/* ---- The parts ---- */

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, sub, focus = false }: { children: string; sub?: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <div className="text-center">
      <h1 ref={heading} tabIndex={-1} className="text-[16px] leading-[22.6px] font-medium outline-none">
        {children}
      </h1>
      {sub && <p className="mt-1 text-ink-2">{sub}</p>}
    </div>
  )
}

/**
 * Keeps the card as tall as what is in it, and grows or shrinks to the new
 * height. The room around it keeps focus rings from being cut off.
 */
function Grow({ children }: { children: React.ReactNode }) {
  const inner = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState<number>()

  React.useEffect(() => {
    const box = inner.current
    if (!box) return
    const watch = new ResizeObserver(() => setHeight(box.offsetHeight))
    watch.observe(box)
    return () => watch.disconnect()
  }, [])

  return (
    <div className="-m-2 overflow-clip transition-[height] duration-200 ease-[ease] motion-reduce:transition-none" style={{ height }}>
      <div ref={inner} className="flow-root p-2">
        {children}
      </div>
    </div>
  )
}

function Divider({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-center text-ink-2 before:h-px before:min-w-4 before:flex-1 before:bg-line after:h-px after:min-w-4 after:flex-1 after:bg-line", className)}>
      {children}
    </div>
  )
}

type FieldProps = React.ComponentProps<"input"> & {
  label: string
  /** Across from the label. */
  beside?: React.ReactNode
  /** While a call runs. */
  dim?: boolean
  error?: string
  hint?: string
  ok?: string
  /** A button inside the field, at the end. */
  end?: React.ReactNode
}

function TextField({ label, beside, dim, error, hint, ok, end, className, ...props }: FieldProps) {
  const id = React.useId()
  const noted = error || ok || hint

  return (
    <div className={cn("transition-opacity duration-200", dim && "opacity-50")}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {beside}
      </div>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={noted ? `${id}-note` : undefined}
          className={cn(
            /* 16px on a phone, or iOS zooms in on the field. */
            "block h-[33.4px] w-full min-w-0 appearance-none rounded-[6px] bg-field px-3 text-base text-ink placeholder:text-ink-3 sm:text-[14px]",
            "shadow-[0_0_0_1px_var(--edge)] outline-2 outline-transparent transition-shadow duration-200",
            "hover:shadow-[0_0_0_1px_var(--ink-3)] focus:shadow-[0_0_0_1px_var(--ink-2),0_0_0_4px_rgb(128_128_140/0.25)]",
            "aria-invalid:shadow-[0_0_0_1px_var(--danger)] aria-invalid:focus:shadow-[0_0_0_1px_var(--danger),0_0_0_4px_rgb(247_61_61/0.2)]",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:[-webkit-text-fill-color:var(--ink)] autofill:transition-[background-color] autofill:delay-[9999s]",
            end && "pe-10",
            className
          )}
          {...props}
        />
        {end}
      </div>
      <Note id={`${id}-note`} error={error} ok={ok} hint={hint} />
    </div>
  )
}

function PasswordField(props: Omit<FieldProps, "end" | "type" | "name">) {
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
          className={cn("absolute top-[3px] end-px grid h-[27.4px] w-8 cursor-pointer place-items-center rounded-[3px] text-ink-2 hover:text-ink", ring, "focus-visible:outline-offset-0")}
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

/**
 * A password being chosen. What it needs shows from the first time the field
 * has focus, and turns green once it is met. It stays after that: a line that
 * left on blur would move the button out from under the pointer.
 */
function NewField({ value, onFocus, ...props }: Omit<FieldProps, "end" | "type" | "name" | "value"> & { value: string }) {
  const [touched, setTouched] = React.useState(false)
  const met = value.length >= MIN_PASSWORD

  return (
    <PasswordField
      autoComplete="new-password"
      value={value}
      hint={touched && !met ? `Your password must have ${MIN_PASSWORD} or more characters.` : undefined}
      ok={met ? "Your password is long enough." : undefined}
      onFocus={(event) => {
        setTouched(true)
        onFocus?.(event)
      }}
      {...props}
    />
  )
}

/** A line under a field. The room opens first, then the words come down into it. */
function Note({ id, error, ok, hint, center }: { id?: string; error?: string; ok?: string; hint?: string; center?: boolean }) {
  const text = error || ok || hint
  if (!text) return null

  return (
    <p
      key={text}
      id={id}
      role={error ? "alert" : undefined}
      className={cn(
        "flex items-start gap-1 pt-1.5 pb-[5.6px] animate-in fade-in-0 fill-mode-both slide-in-from-top-[5px] delay-200 duration-[250ms] ease-out motion-reduce:animate-none",
        center && "justify-center text-center",
        error ? "text-danger" : ok ? "text-(--ok)" : "text-ink-2"
      )}
    >
      {error && <CircleAlertIcon play="none" className="mt-px shrink-0" />}
      {!error && ok && <CircleCheckIcon play="none" className="mt-px shrink-0" />}
      {text}
    </p>
  )
}

/** The arc that turns while a call runs. */
function Busy() {
  return <Spinner label="Loading" className="size-4! [animation-duration:400ms] [&>circle:first-child]:hidden [&>circle:last-child]:[stroke-dasharray:28_12]" />
}

function Submit({ pending, disabled, arrow = true, children }: { pending: boolean; disabled?: boolean; arrow?: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" aria-disabled={pending} disabled={disabled} className={cn(primary, "mt-8", pending && "pointer-events-none opacity-50")}>
      {pending ? (
        <Busy />
      ) : (
        <>
          {children}
          {arrow && (
            <span aria-hidden className="grid size-4 place-items-center opacity-60">
              <PlayIcon variant="solid" play="none" className="size-2.5!" />
            </span>
          )}
        </>
      )}
    </Button>
  )
}

/* ---- What the sign up shows beside the card ---- */

const LESS_MOTION = "(prefers-reduced-motion: reduce)"
function watchMotion(changed: () => void) {
  const query = window.matchMedia(LESS_MOTION)
  query.addEventListener("change", changed)
  return () => query.removeEventListener("change", changed)
}
const useStill = () => React.useSyncExternalStore(watchMotion, () => window.matchMedia(LESS_MOTION).matches, () => false)

/**
 * One highlight at a time: the old one grows, tilts and blurs away as the next
 * one settles. They wait under the pointer and on the keyboard, stop with the
 * button, and never start for someone who asked for less motion.
 */
function Highlights({ highlights, logo }: { highlights: Highlight[]; logo?: React.ReactNode }) {
  const still = useStill()
  const [at, setAt] = React.useState(0)
  const [asked, setAsked] = React.useState<boolean | null>(null)
  const [held, setHeld] = React.useState(false)
  const playing = asked ?? !still
  const count = highlights.length

  React.useEffect(() => {
    if (!playing || held || count < 2) return
    const timer = setTimeout(() => setAt((at + 1) % count), HIGHLIGHT_FOR)
    return () => clearTimeout(timer)
  }, [at, playing, held, count])

  return (
    <aside
      aria-label="What you get"
      className="absolute top-[calc(50%-131.5px)] start-[calc(50%+136px)] hidden w-[344px] lg:block"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="grid" aria-live={playing ? "off" : "polite"}>
        {highlights.map((one, n) => (
          <div
            key={one.title}
            inert={n !== at}
            className={cn(
              "col-start-1 row-start-1 flex flex-col transition-[opacity,scale,rotate,filter] duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              n !== at && "opacity-0 blur-[4px]",
              n !== at && (n === (at + count - 1) % count ? "scale-[1.02] -rotate-1" : "scale-[0.98] rotate-1")
            )}
          >
            <span aria-hidden className="h-[43px] text-ink-3 *:size-5">
              {one.icon}
            </span>
            <p className="min-h-[132px] text-[22px] leading-[26.4px] font-medium">{one.title}</p>
            <div className="mt-6 flex items-center gap-3 pe-10">
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-[8px] bg-hover shadow-[inset_0_0_0_1px_var(--line)]">
                {logo ?? one.icon}
              </span>
              <span className="min-w-0 leading-[22px]">
                <span className="block font-medium">{one.label}</span>
                <span className="block text-ink-2">{one.detail}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
      {count > 1 && (
        <button
          type="button"
          aria-label={playing ? "Stop the highlights" : "Play the highlights"}
          className={cn("absolute end-0 bottom-2.5 grid size-6 cursor-pointer place-items-center rounded-[6px] text-ink-3 hover:bg-hover hover:text-ink", ring)}
          onClick={() => setAsked(!playing)}
        >
          {playing ? <PauseIcon variant="solid" className="size-3!" /> : <PlayIcon variant="solid" className="size-3!" />}
        </button>
      )}
    </aside>
  )
}

const HIGHLIGHTS: Highlight[] = [
  { icon: <KeyIcon />, title: "Passkeys, passwords and codes by email, in one card that knows which to ask for next.", label: "Ways in", detail: "You choose which ones show" },
  { icon: <ShieldIcon />, title: "Reset a password with a short code, and sign out every other device while you are at it.", label: "Recovery", detail: "No support ticket needed" },
  { icon: <MailIcon />, title: "Confirm an address with six digits. Paste them in and the form sends itself.", label: "Verification", detail: "Works with autofill" },
]

/* ---- The page behind ---- */

/** A side block with its corners cut, lit from the top. Mirrored for the left side. */
const WING = "M2 141 40 101Q42 99 45 99H139Q142 99 144 97L232 5Q234 3 237 3H285Q288 3 288 6V438Q288 441 285 441H5Q2 441 2 438Z"

/** The lines on the page, each as the points it turns at. */
const TOP: Point[] = [[0, 110], [351, 110], [457, 1.5], [759, 1.5], [865, 110], [1216, 110]]
const FALL: Point[] = [[0, 0.5], [84, 0.5], [180, 96], [180, 263]]
const STEP: Point[] = [[0, 0.5], [262, 0.5], [362, 100.5], [498, 100.5]]

function Backdrop({ split }: { split: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden rtl:-scale-x-100" dir="ltr">
      {/* Two soft bands of colour, on boxes twice the page so their edges never show. */}
      <div className={cn("dark:hidden", split && "lg:hidden")}>
        <div className="absolute -inset-1/2 bg-[radial-gradient(17%_44%_at_50%_50%,rgb(224_251_255/0.9),transparent_100%)] [rotate:-45deg] [translate:-16%_-19%]" />
        <div className="absolute -inset-1/2 bg-[radial-gradient(35%_13%_at_50%_50%,rgb(214_214_255/0.75),transparent_100%)] [rotate:40deg] [translate:16%_19%]" />
      </div>
      {split && (
        <div className="absolute inset-y-0 start-0 hidden w-1/2 bg-(--half) [clip-path:polygon(0_0,calc(100%-32px)_0,100%_34px,100%_calc(100%-34px),calc(100%-32px)_100%,0_100%)] lg:block" />
      )}
      {split ? (
        <>
          <Trace key="top" points={TOP} period={6500} className="top-[calc(50%-306.5px)] start-[calc(50%-300px)] max-lg:hidden" />
          <Trace points={STEP} period={7000} className="top-[calc(50%+135.5px)] start-[calc(50%+136px)] max-lg:hidden" />
          <Trace points={FALL} period={5000} className="top-[calc(50%+227px)] start-[calc(50%-88px)] max-lg:hidden" />
        </>
      ) : null}
      <div className={cn(split && "lg:hidden")}>
        {["start-[calc(50%+208px)]", "end-[calc(50%+208px)] -scale-x-100"].map((side) => (
          <svg
            key={side}
            width="288"
            height="441"
            viewBox="0 0 288 441"
            className={cn("absolute top-[calc(50%-237.8px)] fill-(--wing) drop-shadow-[0_0_1px_rgb(0_0_0/0.12)] [mask-image:radial-gradient(circle_at_top_left,black,transparent_288px)]", side)}
          >
            <path d={WING} />
          </svg>
        ))}
        <Trace points={TOP} period={6000} className="top-[calc(50%-261.8px)] start-[calc(50%-608px)]" />
      </div>
    </div>
  )
}

type Point = [number, number]

/** The path through the points, with its corners rounded off. */
function rounded(points: Point[]) {
  let d = `M${points[0]}`
  for (let n = 1; n < points.length - 1; n++) {
    const [x, y] = points[n]
    const near = ([px, py]: Point) => {
      const k = Math.min(0.5, 8 / Math.hypot(px - x, py - y))
      return `${(x + (px - x) * k).toFixed(2)},${(y + (py - y) * k).toFixed(2)}`
    }
    d += `L${near(points[n - 1])}Q${x},${y} ${near(points[n + 1])}`
  }
  return `${d}L${points[points.length - 1]}`
}

/* The light: how long it is, how far apart its dots are, and how fast it goes. */
const LENGTH = 72
const APART = 3.6
const SPEED = 300

/**
 * A faint line, and every `period` milliseconds a short dotted light that runs
 * along it. It draws only while it is on screen and the tab is open, and not
 * at all for someone who asked for less motion.
 */
function Trace({ points, period, className }: { points: Point[]; period: number; className?: string }) {
  const still = useStill()
  const ref = React.useRef<HTMLCanvasElement>(null)
  const width = Math.max(...points.map(([x]) => x)) + 1
  const height = Math.max(...points.map(([, y]) => y)) + 1

  React.useEffect(() => {
    const canvas = ref.current
    const paint = canvas?.getContext("2d")
    if (still || !canvas || !paint) return

    const ratio = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = width * ratio
    canvas.height = height * ratio
    paint.scale(ratio, ratio)

    const lengths = points.slice(1).map(([x, y], n) => Math.hypot(x - points[n][0], y - points[n][1]))
    const total = lengths.reduce((sum, one) => sum + one, 0)
    function place(far: number): Point {
      let n = 0
      while (n < lengths.length - 1 && far > lengths[n]) far -= lengths[n++]
      const k = far / lengths[n]
      const [x, y] = points[n]
      return [x + (points[n + 1][0] - x) * k, y + (points[n + 1][1] - y) * k]
    }

    let frame = 0
    let start = 0
    let from = [0, 0, 0]
    let to = [0, 0, 0]
    let read = 0

    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (!start) start = now + 900
      /* The colours follow the mode, so they are read again now and then. */
      if (now - read > 500) {
        read = now
        const style = getComputedStyle(canvas!)
        from = style.getPropertyValue("--beam-from").split("_").join(" ").trim().split(" ").map(Number)
        to = style.getPropertyValue("--beam-to").split("_").join(" ").trim().split(" ").map(Number)
      }
      paint!.clearRect(0, 0, width, height)
      if (now < start) return
      const head = (((now - start) % period) / 1000) * SPEED
      for (let far = Math.max(0, head - LENGTH); far < Math.min(total, head); far += APART) {
        /* 0 at the tail, 1 at the head. */
        const k = (far - head + LENGTH) / LENGTH
        const mix = Math.max(0, (k - 0.45) / 0.55)
        const [r, g, b] = from.map((value, n) => Math.round(value + (to[n] - value) * mix))
        const [x, y] = place(far)
        paint!.fillStyle = `rgb(${r} ${g} ${b} / ${k < 0.45 ? k / 0.45 : 1 - mix * 0.45})`
        paint!.beginPath()
        paint!.arc(x, y, 1, 0, Math.PI * 2)
        paint!.fill()
      }
    }

    let seen = false
    function run() {
      cancelAnimationFrame(frame)
      if (seen && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      run()
    })
    watch.observe(canvas)
    document.addEventListener("visibilitychange", run)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
      document.removeEventListener("visibilitychange", run)
      paint.setTransform(1, 0, 0, 1, 0, 0)
    }
  }, [still, points, period, width, height])

  return (
    <div className={cn("absolute", className)} style={{ width, height }}>
      {/* The line fades out before its ends. The light runs the whole of it. */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="absolute inset-0 stroke-(--trace) [mask-image:linear-gradient(to_right,transparent_12%,black_24%,black_76%,transparent_88%)]"
      >
        <path d={rounded(points)} />
      </svg>
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </div>
  )
}

export { CircuitAuthScreen, type CircuitAuthActions, type CircuitAuthStep, type CodeReason, type Highlight }
