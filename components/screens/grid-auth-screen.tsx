"use client"

import "@fontsource-variable/inter-tight"

import * as React from "react"

import { problemIn, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a tool for developers: sign in, a company's own sign in, sign
 * up, and a new password by a link in an email. Everything is square, and a
 * grid fills two corners of the page. The corners change with the step.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --focus is the ring of a field and --press the button under the pointer.
 */
const look = [
  "font-['Inter_Tight_Variable',system-ui,sans-serif] tracking-[0.01em]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--hover:#f5f5f5]",
  "[--ink:#141414] [--ink-2:#6b6b6b] [--ink-3:#757575] [--line:#c7c7c7] [--line-soft:#e3e3e3]",
  "[--brand:#8a05ff] [--danger:#af1d27] [--focus:#0088e5] [--press:#8a05ff]",
  "dark:[--page:#0d0d0d] dark:[--surface:#0d0d0d] dark:[--field:#0d0d0d] dark:[--hover:#1f1f1f]",
  "dark:[--ink:#ffffff] dark:[--ink-2:#c7c7c7] dark:[--ink-3:#8f8f8f] dark:[--line:#6b6b6b] dark:[--line-soft:#4d4d4d]",
  "dark:[--brand:#d1b8ff] dark:[--danger:#e23642] dark:[--focus:#8ad6ff]",
  "[--elev-card:none] [--motion-press:1]",
]

const square = "rounded-none! font-normal"
const link =
  "cursor-pointer outline-offset-4 outline-(--focus) hover:underline hover:underline-offset-4 focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-45"
const small = cn(link, "text-[13px] leading-[18px] text-ink-2 hover:text-ink")

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30

type GridAuthStep = "sign-in" | "sso" | "sign-up" | "reset" | "sent" | "new-password" | "changed"

/** What the link in an email is for. */
type LinkReason = "sign-up" | "reset"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

type GridAuthActions = {
  /** Check the email and the password. */
  onSignIn: (details: { email: string; password: string }) => Answer
  /** Make the account and email a link that confirms the address. */
  onSignUp: (details: { email: string; password: string }) => Answer
  /** Email a link, for a new password or to send either one again. */
  onSendLink: (email: string, reason: LinkReason) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Send them to their company's own sign in page. Leave out to hide SSO. */
  onSso?: (email: string) => Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

function GridAuthScreen({
  appName = "Plain",
  logo,
  providers = ["github", "google", "sso"],
  moreProviders = ["gitlab", "bitbucket"],
  defaultStep = "sign-in",
  defaultEmail = "",
  defaultReason = "reset",
  onStepChange,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  supportEmail,
  className,
  ...actions
}: GridAuthActions & {
  appName?: string
  /** Your mark, 32px, in place of the name above the title. */
  logo?: React.ReactNode
  /** Which buttons, in order. "sso" opens its own step. */
  providers?: Provider[]
  /** The ones behind "More options". */
  moreProviders?: Provider[]
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: GridAuthStep
  defaultEmail?: string
  /** What the link is for, when it starts on "sent". */
  defaultReason?: LinkReason
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: GridAuthStep) => void
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  /** Shown on the reset step, for someone who has lost their email too. */
  supportEmail?: string
  className?: string
}) {
  const [step, setStep] = React.useState(defaultStep)
  const [reason, setReason] = React.useState(defaultReason)
  const [email, setEmail] = React.useState(defaultEmail)
  /* A provider button is working, or the form beside them is. The other one waits. */
  const [away, setAway] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  /* The first step leaves focus alone. Every step after it takes it. */
  const [moved, setMoved] = React.useState(false)

  function go(next: GridAuthStep) {
    setMoved(true)
    setStep(next)
    onStepChange?.(next)
  }

  function sent(to: string, why: LinkReason) {
    setEmail(to)
    setReason(why)
    go("sent")
  }

  /* The buttons of a step. SSO and email are steps of this screen, the rest are yours. */
  function others(at: "sign-in" | "sso" | "sign-up") {
    if (!actions.onProvider) return null
    const fit = (list: Provider[]) =>
      list.flatMap((id): Provider[] => {
        if (id !== "sso") return [id]
        if (at === "sso") return ["email"]
        return at === "sign-in" && actions.onSso ? [id] : []
      })
    return (
      <Others
        key={at}
        providers={fit(providers)}
        more={fit(moreProviders)}
        disabled={busy}
        onPendingChange={setAway}
        onProvider={async (id) => {
          if (id === "sso") return go("sso")
          if (id === "email") return go("sign-in")
          const message = problemIn(await actions.onProvider?.(id))
          if (message) return message
          actions.onDone?.()
        }}
      />
    )
  }

  const toSignIn = (
    <button type="button" className={cn(small, "mx-auto mt-6 flex items-center gap-1.5")} onClick={() => go("sign-in")}>
      <ArrowLeftIcon />
      Back to sign in
    </button>
  )

  const steps: Record<GridAuthStep, () => React.ReactNode> = {
    "sign-in": () => (
      <>
        <Title>{`Welcome back to ${appName}`}</Title>
        <AccountForm
          away={away}
          onPending={setBusy}
          focus={moved}
          defaultEmail={email}
          submit="Sign in"
          onAccount={async (details) => {
            const message = problemIn(await actions.onSignIn(details))
            if (message) return message
            actions.onDone?.()
          }}
          onForgot={(typed) => {
            setEmail(typed)
            go("reset")
          }}
        />
        {others("sign-in")}
        <Switch onClick={() => go("sign-up")}>Don&apos;t have an account?</Switch>
      </>
    ),
    sso: () => (
      <>
        <Title>{`Welcome back to ${appName}`}</Title>
        {/* It ends on another site, so there is no onDone. */}
        <EmailForm away={away} onPending={setBusy} focus={moved} label="Work email" placeholder="you@company.com" submit="Sign in with SSO" onEmail={async (typed) => actions.onSso?.(typed)} />
        {others("sso")}
        <Switch onClick={() => go("sign-up")}>Don&apos;t have an account?</Switch>
      </>
    ),
    "sign-up": () => (
      <>
        <Title>{`Create your ${appName} account`}</Title>
        <AccountForm
          isNew
          away={away}
          onPending={setBusy}
          focus={moved}
          defaultEmail={email}
          submit="Create account"
          onAccount={async (details) => {
            const message = problemIn(await actions.onSignUp(details))
            if (message) return message
            sent(details.email, "sign-up")
          }}
        />
        {others("sign-up")}
        <Switch onClick={() => go("sign-in")}>Already have an account?</Switch>
      </>
    ),
    reset: () => (
      <>
        <Title text="We will email you a link to set a new one.">Reset your password</Title>
        <EmailForm
          focus={moved}
          defaultEmail={email}
          submit="Send reset link"
          className="mt-6"
          onEmail={async (typed) => {
            const message = problemIn(await actions.onSendLink(typed, "reset"))
            if (message) return message
            sent(typed, "reset")
          }}
        />
        {supportEmail && (
          <p className="mt-4 text-center text-[14px] leading-5 text-ink-2">
            No access to that email? Write to{" "}
            <a href={`mailto:${supportEmail}`} className={cn(link, "text-brand")}>
              {supportEmail}
            </a>
          </p>
        )}
        {toSignIn}
      </>
    ),
    sent: () => (
      <>
        <Title
          focus={moved}
          text={
            <>
              {reason === "reset" ? "If there is an account for " : "Open the link we sent to "}
              <span className="break-words text-ink">{email || "that address"}</span>
              {reason === "reset" ? ", a link to set a new password is on its way." : " to finish your account."}
            </>
          }
        >
          Check your email
        </Title>
        <Resend onResend={() => actions.onSendLink(email, reason)} />
        {toSignIn}
      </>
    ),
    "new-password": () => (
      <>
        <Title text={`Use at least ${MIN_PASSWORD} characters.`}>Set a new password</Title>
        <NewPasswordForm
          focus={moved}
          email={email}
          onPassword={async (password) => {
            const message = problemIn(await actions.onNewPassword(password))
            if (message) return message
            go("changed")
          }}
        />
      </>
    ),
    changed: () => (
      <>
        <Title focus={moved} text="You can sign in with your new password now.">
          Password changed
        </Title>
        <Button size="lg" className={cn(square, "mt-6 h-12 w-full text-base hover:bg-(--press) hover:text-white")} onClick={() => go("sign-in")}>
          Sign in
        </Button>
      </>
    ),
  }

  const art = step === "sign-up" ? "right" : step === "sign-in" || step === "sso" ? "left" : "sides"

  return (
    <div
      data-density="comfortable"
      className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-hidden bg-page px-4 pb-8 text-base text-ink", className)}
    >
      <Grid key={art} at={art} />

      <main className="mx-auto flex w-full max-w-[364px] flex-1 flex-col justify-start pt-12 pb-10 sm:justify-center sm:py-12">
        <a
          href={homeHref}
          aria-label={appName}
          className="mx-auto mb-4 flex h-8 items-center text-[22px] font-semibold tracking-[-0.02em] outline-offset-4 outline-(--focus) focus-visible:outline-2"
        >
          {logo ?? appName}
        </a>
        {/* Keyed by the step, so each one starts clean and fades in. */}
        <div key={step} className="animate-in fade-in-0 duration-(--motion-slow) ease-plain">
          {steps[step]()}
        </div>
      </main>

      {step === "sign-up" && (
        <p className="text-center text-[13px] leading-[18px] text-balance text-ink-3">
          By signing up, you agree to the{" "}
          <a href={termsHref} className={cn(link, "underline underline-offset-2 hover:text-ink")}>
            terms
          </a>{" "}
          and the{" "}
          <a href={privacyHref} className={cn(link, "underline underline-offset-2 hover:text-ink")}>
            privacy policy
          </a>
          .
        </p>
      )}
    </div>
  )
}

/* ---- The forms ---- */

/** Runs one call at a time and keeps what it answered. `onPending` tells the buttons beside the form to wait. */
function useCall(onPending?: (pending: boolean) => void) {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  async function call(work: () => Answer) {
    if (pending) return
    setPending(true)
    onPending?.(true)
    setError("")
    let message: string
    try {
      message = problemIn(await work())
    } catch {
      message = "Something went wrong. Try again."
    }
    setPending(false)
    onPending?.(false)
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

/** An email and a password, to sign in or to sign up. A new account shows the password once the email has something in it. */
function AccountForm({
  isNew = false,
  away,
  onPending,
  focus,
  defaultEmail,
  submit,
  onAccount,
  onForgot,
}: {
  isNew?: boolean
  /** A provider button is working. */
  away: boolean
  onPending: (pending: boolean) => void
  focus: boolean
  defaultEmail: string
  submit: string
  onAccount: (details: { email: string; password: string }) => Answer
  onForgot?: (email: string) => void
}) {
  const { pending, error, setError, call } = useCall(onPending)
  const [emailError, setEmailError] = React.useState("")
  const [open, setOpen] = React.useState(!isNew || defaultEmail !== "")
  const email = React.useRef<HTMLInputElement>(null)
  const password = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-8"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || away || !email.current || !password.current) return
        const wrong = checkEmail(email.current)
        if (wrong) {
          setEmailError(wrong)
          return email.current.focus()
        }
        const details = { email: email.current.value, password: password.current.value }
        if (!details.password) setError(isNew ? "Choose a password" : "Enter your password")
        else if (isNew && details.password.length < MIN_PASSWORD) setError(`Use at least ${MIN_PASSWORD} characters`)
        else if (!(await call(() => onAccount(details)))) return
        password.current?.focus()
      }}
    >
      <SquareField
        ref={email}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="you@example.com"
        defaultValue={defaultEmail}
        autoFocus={focus}
        error={emailError}
        onChange={(event) => {
          setEmailError("")
          if (event.target.value) setOpen(true)
        }}
      />
      <div
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-(--motion-slow) ease-plain motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
        )}
      >
        {/* The room on each side keeps the focus ring from being cut off. */}
        <div className="-mx-1 min-h-0 overflow-hidden px-1">
          <div className="pt-4 pb-1">
            <PasswordField
              ref={password}
              label="Password"
              placeholder={isNew ? `At least ${MIN_PASSWORD} characters` : undefined}
              autoComplete={isNew ? "new-password" : "current-password"}
              error={error}
              onChange={() => setError("")}
            />
          </div>
        </div>
      </div>
      {onForgot && (
        <button type="button" className={cn(small, "mt-[9px] block")} disabled={pending} onClick={() => onForgot(email.current?.value.trim() ?? "")}>
          Forgot password?
        </button>
      )}
      <Submit pending={pending} waiting={away} className={onForgot ? "mt-[13px]" : open ? "mt-2" : "mt-3"}>
        {submit}
      </Submit>
    </form>
  )
}

function EmailForm({
  away = false,
  onPending,
  focus,
  label = "Email",
  placeholder = "you@example.com",
  defaultEmail,
  submit,
  className,
  onEmail,
}: {
  away?: boolean
  onPending?: (pending: boolean) => void
  focus: boolean
  label?: string
  placeholder?: string
  defaultEmail?: string
  submit: string
  className?: string
  onEmail: (email: string) => Answer
}) {
  const { pending, error, setError, call } = useCall(onPending)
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
      <SquareField
        ref={email}
        label={label}
        name="email"
        type="email"
        autoComplete="email"
        placeholder={placeholder}
        defaultValue={defaultEmail}
        autoFocus={focus}
        error={error}
        onChange={() => setError("")}
      />
      <Submit pending={pending} waiting={away} className={className ? "mt-6" : "mt-3"}>
        {submit}
      </Submit>
    </form>
  )
}

function NewPasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const password = input.current?.value ?? ""
        if (password.length < MIN_PASSWORD) setError(`Use at least ${MIN_PASSWORD} characters`)
        else if (!(await call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField ref={input} label="New password" autoComplete="new-password" autoFocus={focus} error={error} onChange={() => setError("")} />
      <Submit pending={pending} className="mt-6">
        Save password
      </Submit>
    </form>
  )
}

function Resend({ onResend }: { onResend: () => Answer }) {
  const { pending, error, call } = useCall()
  const [wait, setWait] = React.useState(0)

  React.useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  return (
    <div className="mt-6">
      <Button
        variant="outline"
        size="lg"
        className={cn(square, "h-12 w-full text-base")}
        disabled={wait > 0 || pending}
        onClick={async () => {
          if (!(await call(onResend))) setWait(RESEND_AFTER)
        }}
      >
        {pending && <Spinner />}
        {wait > 0 ? `Send it again in ${wait}s` : "Send it again"}
      </Button>
      <span role="status" className="sr-only">
        {wait > 0 && "Email sent"}
      </span>
      <Problem className="mt-2">{error}</Problem>
    </div>
  )
}

/* ---- The parts ---- */

/** The heading of a step. Its letters rise in one after another. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, text, focus = false }: { children: string; text?: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  let n = 0

  return (
    <div className="text-center">
      <h1
        ref={heading}
        tabIndex={-1}
        aria-label={children}
        /* Each letter is a box of its own, so the text says which way they run. */
        dir="auto"
        className="-mx-3 text-[28px] leading-9 font-medium tracking-[-0.01em] outline-none sm:text-[32px]"
      >
        {/* Whole words, so a long title only breaks between them. */}
        {children.split(" ").map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && " "}
            <span aria-hidden className="inline-block whitespace-nowrap">
              {Array.from(word, (letter, l) => (
                <span
                  key={l}
                  className="inline-block animate-in fade-in-0 fill-mode-both slide-in-from-bottom-3 duration-300 ease-plain motion-reduce:animate-none"
                  style={{ animationDelay: `${n++ * 12}ms` }}
                >
                  {letter}
                </span>
              ))}
            </span>
          </React.Fragment>
        ))}
      </h1>
      {text && <p className="mt-8 leading-6 text-balance text-ink-2">{text}</p>}
    </div>
  )
}

function SquareField({
  label,
  error,
  end,
  className,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: string
  /** A button inside the field, at the end. */
  end?: React.ReactNode
}) {
  const id = React.useId()

  return (
    <div>
      <label htmlFor={id} className="block w-fit text-[14px] leading-5 font-medium">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            /* 16px on a phone, or iOS zooms in on the field. */
            "block h-10 w-full min-w-0 appearance-none rounded-none border border-line bg-field px-3 text-base text-ink placeholder:text-ink-3 hover:border-ink-3 sm:text-[14px]",
            "outline-(--focus) focus:outline-2 aria-invalid:border-danger aria-invalid:outline-danger",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_40px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            end && "pe-12",
            className
          )}
          {...props}
        />
        {end}
      </div>
      <Problem id={`${id}-error`} className="mt-2">
        {error}
      </Problem>
    </div>
  )
}

function PasswordField(props: Omit<React.ComponentProps<typeof SquareField>, "end" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)

  return (
    <SquareField
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <button
          type="button"
          className="absolute inset-y-px end-px grid w-10 cursor-pointer place-items-center text-ink outline-(--focus) hover:bg-hover focus-visible:outline-2"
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

function Submit({ pending, waiting = false, className, children }: { pending: boolean; waiting?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      size="lg"
      aria-disabled={pending || waiting}
      className={cn(
        square,
        "h-12 w-full text-base outline-offset-2 outline-(--focus) hover:bg-(--press) hover:text-white focus-visible:ring-0 focus-visible:outline-2",
        (pending || waiting) && "pointer-events-none",
        waiting && "opacity-45",
        className
      )}
    >
      {pending ? <Spinner label="Checking" className="size-5" /> : children}
    </Button>
  )
}

/** The other ways in. "More options" adds the rest to the same rows. */
function Others({
  providers,
  more,
  disabled,
  onProvider,
  onPendingChange,
}: {
  providers: Provider[]
  more: Provider[]
  /** The form over them is busy. */
  disabled: boolean
  onProvider: (provider: Provider) => Answer
  onPendingChange: (pending: boolean) => void
}) {
  const [all, setAll] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)

  return (
    <div ref={box}>
      <OrDivider className="mt-6 mb-6 gap-4 text-[14px] leading-5 text-ink-2 before:bg-line-soft after:bg-line-soft">Or continue with</OrDivider>
      <ProviderButtons
        layout="row"
        columns={providers.length < 3 ? 2 : 3}
        providers={all ? [...providers, ...more] : providers}
        onProvider={onProvider}
        disabled={disabled}
        onPendingChange={onPendingChange}
        buttonClassName={cn(square, "px-2 text-[14px] has-[>svg:first-child]:ps-2 outline-(--focus) focus-visible:ring-0 focus-visible:outline-2")}
      />
      {more.length > 0 && !all && (
        <button
          type="button"
          className={cn(small, "mx-auto mt-4 block")}
          onClick={() => {
            setAll(true)
            /* This button goes away, so focus moves to the first one it added. */
            requestAnimationFrame(() => box.current?.querySelectorAll("button")[providers.length]?.focus())
          }}
        >
          More options
        </button>
      )}
    </div>
  )
}

/** To the other form, under everything. */
function Switch({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" className={cn(link, "mx-auto mt-8 block text-[14px] leading-5 text-brand")} onClick={onClick}>
      {children}
    </button>
  )
}

function Problem({ children, id, className }: { children?: React.ReactNode; id?: string; className?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("flex items-start gap-1.5 text-[14px] leading-5 text-danger dark:text-ink", className)}>
      <CircleAlertIcon variant="solid" play="none" className="mt-[3px] size-3.5 shrink-0" />
      {children}
    </p>
  )
}

/* ---- The grid ---- */

const CELL = 32
const WAVES = 6

/** The same number between 0 and 1 every time, so the server and the browser draw the same grid. */
function chance(col: number, row: number, seed: number) {
  let n = Math.imul(col + 1, 374761393) + Math.imul(row + 1, 668265263) + Math.imul(seed, 1274126177)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

/**
 * The squares of one corner, as lines, in the waves they appear in. `reach` is
 * how many squares each row has. Its edge frays: a square just inside it can
 * be missing, and one just outside it can be there on its own.
 */
function squares(rows: number, reach: (row: number) => number, seed: number) {
  const waves = Array.from({ length: WAVES }, () => "")
  let width = 0
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < reach(row) + 3; col++) {
      const inside = reach(row) - col
      if (chance(col, row, seed) > (inside > 2 ? 1 : inside > 0 ? 0.8 : 0.16)) continue
      width = Math.max(width, col + 1)
      waves[Math.floor(chance(row, col, seed + 7) * WAVES)] += `M${col * CELL + 0.5} ${row * CELL + 0.5}h${CELL}v${CELL}h-${CELL}z`
    }
  }
  return { waves, width: width * CELL + 1, height: rows * CELL + 1 }
}

const corner = (row: number) => 14 * (1 - row / 16) * (1 - row / 28)
const edge = (row: number) => 8 + Math.round(3 * chance(0, row >> 2, 1))
const CORNERS = [squares(16, corner, 3), squares(16, corner, 11)]
/* Tall enough for a page of 1920px. */
const EDGES = [squares(60, edge, 5), squares(60, edge, 23)]

const PLACES = {
  left: [
    { art: CORNERS[0], className: "top-0 start-0" },
    { art: CORNERS[1], className: "end-0 bottom-0 -scale-100" },
  ],
  right: [
    { art: CORNERS[0], className: "top-0 end-0 -scale-x-100" },
    { art: CORNERS[1], className: "bottom-0 start-0 -scale-y-100" },
  ],
  sides: [
    { art: EDGES[0], className: "top-0 start-0" },
    { art: EDGES[1], className: "top-0 end-0 -scale-x-100" },
  ],
}

/** The squares around the form, on a window wide enough for both. */
function Grid({ at }: { at: keyof typeof PLACES }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block" dir="ltr">
      {PLACES[at].map(({ art, className }) => (
        <svg key={className} width={art.width} height={art.height} fill="none" className={cn("absolute stroke-line-soft", className)}>
          {art.waves.map((d, n) => (
            <path
              key={n}
              d={d}
              className="animate-in fade-in-0 fill-mode-both duration-(--motion-base) motion-reduce:animate-none"
              style={{ animationDelay: `${n * 50}ms` }}
            />
          ))}
        </svg>
      ))}
    </div>
  )
}

export { GridAuthScreen, type GridAuthActions, type GridAuthStep, type LinkReason }
