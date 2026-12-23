"use client"

import "@fontsource-variable/figtree"

import * as React from "react"

import { problemIn, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/*
 * The whole way in, one question at a time: log in, sign up, the code from an
 * email, the profile and a new password. Every field and button is a pill, and
 * a field's label moves up onto its border.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 */
const look = [
  "font-['Figtree_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--hover:#f5f5f5]",
  "[--ink:#131313] [--ink-2:#5d5d5d] [--ink-3:#767676] [--line:#d9d9d9]",
  "[--brand:#3e68ff] [--danger:#d00e17] [--ok:#1a9f52]",
  "dark:[--page:#121212] dark:[--surface:#121212] dark:[--field:#121212] dark:[--hover:#1f1f1f]",
  "dark:[--ink:#f3f3f3] dark:[--ink-2:#b4b4b4] dark:[--ink-3:#949494] dark:[--line:#3d3d3d]",
  "dark:[--brand:#8ca6ff] dark:[--danger:#ff7b7b] dark:[--ok:#3ccf7d]",
]

const pill = "h-13 w-full text-base font-normal shadow-none"
const link =
  "cursor-pointer rounded-sm text-brand underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-45"

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 12
const CODE_LENGTH = 6
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30

type PillAuthStep =
  | "log-in"
  | "password"
  | "sign-up"
  | "create-password"
  | "code"
  | "profile"
  | "reset"
  | "new-password"
  | "changed"

/** What a code is for. */
type CodeReason = "log-in" | "sign-up" | "reset"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

type PillAuthActions = {
  /** Check the email and the password. */
  onLogIn: (details: { email: string; password: string }) => Answer
  /** Make the account and email the code. */
  onSignUp: (details: { email: string; password: string }) => Answer
  /** Email a code, for a login or a sign up with no password, for a reset, or once more. */
  onSendCode: (email: string, reason: CodeReason) => Answer
  onCheckCode: (code: string, email: string, reason: CodeReason) => Answer
  /** Save the new password, after the code for a reset was right. */
  onNewPassword: (password: string, email: string) => Answer
  /** Save the name and the birthday, as 1990-04-23. Leave out to skip that step. */
  onProfile?: (profile: { name: string; birthday: string }) => Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

function PillAuthScreen({
  appName = "Plain",
  logo,
  providers = ["google", "apple", "microsoft"],
  defaultStep = "log-in",
  defaultEmail = "",
  defaultReason = defaultStep === "code" ? "sign-up" : "log-in",
  onStepChange,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: PillAuthActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Where it starts: "sign-up" on your sign up page. */
  defaultStep?: PillAuthStep
  defaultEmail?: string
  /** What the code is for, when it starts on "code". */
  defaultReason?: CodeReason
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: PillAuthStep) => void
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [step, setStep] = React.useState(defaultStep)
  const [reason, setReason] = React.useState(defaultReason)
  const [email, setEmail] = React.useState(defaultEmail)
  /* The first step leaves focus alone. Every step after it takes it. */
  const [moved, setMoved] = React.useState(false)

  function go(next: PillAuthStep) {
    setMoved(true)
    setStep(next)
    onStepChange?.(next)
  }

  async function sendCode(to: string, why: CodeReason) {
    const message = problemIn(await actions.onSendCode(to, why))
    if (message) return message
    setReason(why)
    go("code")
  }

  function finishSignUp() {
    if (actions.onProfile) go("profile")
    else actions.onDone?.()
  }

  const provider = actions.onProvider && {
    providers,
    onProvider: async (id: Provider) => {
      const message = problemIn(await actions.onProvider?.(id))
      if (message) return message
      actions.onDone?.()
    },
  }

  const steps: Record<PillAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <EmailStep
        title="Welcome back"
        focus={moved}
        defaultEmail={email}
        provider={provider}
        onEmail={(value) => {
          setEmail(value)
          go("password")
        }}
        other={<Other text="Don't have an account?" action="Sign up" onClick={() => go("sign-up")} />}
      />
    ),
    "sign-up": () => (
      <EmailStep
        title="Create an account"
        focus={moved}
        defaultEmail={email}
        provider={provider}
        onEmail={(value) => {
          setEmail(value)
          go("create-password")
        }}
        other={<Other text="Already have an account?" action="Log in" onClick={() => go("log-in")} />}
      />
    ),
    password: () => (
      <PasswordStep
        focus={moved}
        email={email}
        onEdit={() => go("log-in")}
        onForgot={() => go("reset")}
        onSignUp={() => go("sign-up")}
        onCode={() => sendCode(email, "log-in")}
        onPassword={async (password) => {
          const message = problemIn(await actions.onLogIn({ email, password }))
          if (message) return message
          actions.onDone?.()
        }}
      />
    ),
    "create-password": () => (
      <CreatePasswordStep
        focus={moved}
        appName={appName}
        email={email}
        onEdit={() => go("sign-up")}
        onLogIn={() => go("log-in")}
        onCode={() => sendCode(email, "sign-up")}
        onPassword={async (password) => {
          const message = problemIn(await actions.onSignUp({ email, password }))
          if (message) return message
          setReason("sign-up")
          go("code")
        }}
      />
    ),
    code: () => (
      <CodeStep
        focus={moved}
        email={email}
        onResend={() => actions.onSendCode(email, reason)}
        onCode={async (code) => {
          const message = problemIn(await actions.onCheckCode(code, email, reason))
          if (message) return message
          if (reason === "reset") go("new-password")
          else if (reason === "sign-up") finishSignUp()
          else actions.onDone?.()
        }}
      />
    ),
    profile: () => (
      <ProfileStep
        focus={moved}
        termsHref={termsHref}
        privacyHref={privacyHref}
        onProfile={async (profile) => {
          const message = problemIn(await actions.onProfile?.(profile))
          if (message) return message
          actions.onDone?.()
        }}
      />
    ),
    reset: () => <ResetStep focus={moved} email={email} onSend={() => sendCode(email, "reset")} onBack={() => go("log-in")} />,
    "new-password": () => (
      <NewPasswordStep
        focus={moved}
        email={email}
        onPassword={async (password) => {
          const message = problemIn(await actions.onNewPassword(password, email))
          if (message) return message
          go("changed")
        }}
      />
    ),
    changed: () => (
      <div className="grid justify-items-center">
        <CircleCheckIcon play="mount" className="mb-8 size-16 text-ok [&_path]:stroke-[0.75]" />
        <Title focus={moved} text="You can log in with your new password now.">
          Password changed
        </Title>
        <Button size="lg" className={pill} onClick={() => go("log-in")}>
          Log in
        </Button>
      </div>
    ),
  }

  return (
    <div data-density="comfortable" className={cn(look, "flex min-h-dvh flex-col bg-page text-base text-ink", className)}>
      <header className="flex h-16 shrink-0 items-center px-6">
        <a
          href={homeHref}
          className="flex items-center gap-2 rounded-sm text-[20px] font-semibold tracking-[-0.02em] outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
        >
          {logo}
          {appName}
        </a>
      </header>

      <main className="mx-auto w-full max-w-[388px] flex-1 px-6 pt-8 pb-10 sm:pt-[78px]">
        {/* Keyed by the step, so each one starts clean and fades in. */}
        <div key={step} className="animate-in fade-in-0 duration-(--motion-slow) ease-plain">
          {steps[step]()}
        </div>
        <footer className="mt-12 flex justify-center gap-3.5 text-[14px] text-ink-2">
          <TextLink href={termsHref}>Terms of use</TextLink>
          <span aria-hidden>|</span>
          <TextLink href={privacyHref}>Privacy policy</TextLink>
        </footer>
      </main>
    </div>
  )
}

/* ---- The steps ---- */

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

function EmailStep({
  title,
  focus,
  defaultEmail,
  provider,
  onEmail,
  other,
}: {
  title: string
  focus: boolean
  defaultEmail: string
  provider?: { providers: Provider[]; onProvider: (provider: Provider) => Answer }
  onEmail: (email: string) => void
  other: React.ReactNode
}) {
  const [error, setError] = React.useState("")
  const [away, setAway] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <>
      <Title>{title}</Title>
      <form
        method="post"
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          const field = input.current
          if (!field) return
          field.value = field.value.trim()
          if (field.value && field.validity.valid) return onEmail(field.value)
          setError(field.value ? "That email address is not complete." : "Enter your email address.")
          field.focus()
        }}
      >
        <PillField
          ref={input}
          label="Email address"
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={defaultEmail}
          autoFocus={focus}
          error={error}
          onChange={() => setError("")}
        />
        <Button type="submit" size="lg" className={pill} disabled={away}>
          Continue
        </Button>
      </form>
      {other}
      {provider && (
        <>
          <Or />
          <ProviderButtons
            {...provider}
            onPendingChange={setAway}
            className="[&>div]:gap-3"
            buttonClassName={cn(pill, "justify-start gap-4 has-[>svg:first-child]:ps-6 [&_svg:not([class*='size-'])]:size-[18px]")}
          />
        </>
      )}
    </>
  )
}

function PasswordStep({
  focus,
  email,
  onEdit,
  onForgot,
  onSignUp,
  onCode,
  onPassword,
}: {
  focus: boolean
  email: string
  onEdit: () => void
  onForgot: () => void
  onSignUp: () => void
  onCode: () => Answer
  onPassword: (password: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const code = useCall()
  const input = React.useRef<HTMLInputElement>(null)
  const busy = pending || code.pending

  return (
    <>
      <Title>Enter your password</Title>
      <form
        method="post"
        noValidate
        onSubmit={async (event) => {
          event.preventDefault()
          if (busy) return
          const password = input.current?.value
          if (!password) setError("Enter your password.")
          else if (!(await call(() => onPassword(password)))) return
          input.current?.focus()
        }}
      >
        <div className="grid gap-3">
          <SentTo email={email} onEdit={onEdit} />
          <PasswordField ref={input} label="Password" autoComplete="current-password" autoFocus={focus} error={error} onChange={() => setError("")} />
        </div>
        <button type="button" className={cn(link, "mt-3.5 ms-3 text-[14px]")} disabled={busy} onClick={onForgot}>
          Forgot password?
        </button>
        <Submit pending={pending} disabled={code.pending} className="mt-4" />
      </form>
      <Other text="Don't have an account?" action="Sign up" onClick={onSignUp} />
      <Or />
      <CodeInstead text="Log in with a one-time code" disabled={pending} code={code} onCode={onCode} />
    </>
  )
}

function CreatePasswordStep({
  focus,
  appName,
  email,
  onEdit,
  onLogIn,
  onCode,
  onPassword,
}: {
  focus: boolean
  appName: string
  email: string
  onEdit: () => void
  onLogIn: () => void
  onCode: () => Answer
  onPassword: (password: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const code = useCall()
  const [password, setPassword] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <>
      <Title text={`You'll use this password to log in to ${appName}.`}>Create a password</Title>
      <form
        method="post"
        noValidate
        className="grid gap-6"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || code.pending) return
          if (password.length < MIN_PASSWORD) setError("Your password is too short.")
          else if (!(await call(() => onPassword(password)))) return
          input.current?.focus()
        }}
      >
        <SentTo email={email} onEdit={onEdit} />
        <PasswordField
          ref={input}
          label="Password"
          autoComplete="new-password"
          aria-describedby="password-rules"
          autoFocus={focus}
          error={error}
          onChange={(event) => {
            setPassword(event.target.value)
            setError("")
          }}
        />
        <Rules password={password} />
        <Submit pending={pending} disabled={code.pending} />
      </form>
      <Or />
      <CodeInstead text="Sign up with a one-time code" disabled={pending} code={code} onCode={onCode} />
      <Other text="Already have an account?" action="Log in" onClick={onLogIn} />
    </>
  )
}

function CodeStep({
  focus,
  email,
  onCode,
  onResend,
}: {
  focus: boolean
  email: string
  onCode: (code: string) => Answer
  onResend: () => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const resend = useCall()
  const [wait, setWait] = React.useState(0)
  const input = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  return (
    <>
      <Title
        text={
          <>
            Enter the code we just sent to <span className="break-words text-ink">{email || "your email"}</span>
          </>
        }
      >
        Check your inbox
      </Title>
      <form
        method="post"
        noValidate
        className="grid gap-6"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending) return
          const code = input.current?.value ?? ""
          if (code.length < CODE_LENGTH) setError(`The code has ${CODE_LENGTH} digits.`)
          else if (!(await call(() => onCode(code)))) return
          input.current?.focus()
        }}
      >
        <PillField
          ref={input}
          label="Code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus={focus}
          error={error}
          className="tabular-nums"
          onChange={(event) => {
            /* A pasted code can come with spaces or a dash. */
            event.target.value = event.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH)
            setError("")
          }}
        />
        <Submit pending={pending} />
      </form>
      <div className="mt-5 grid justify-items-center gap-2 text-center">
        <button
          type="button"
          className={cn(link, "text-ink")}
          disabled={wait > 0 || resend.pending || pending}
          onClick={async () => {
            if (!(await resend.call(onResend))) setWait(RESEND_AFTER)
          }}
        >
          {wait > 0 ? `Resend email in ${wait}s` : "Resend email"}
        </button>
        <span role="status" className="sr-only">
          {wait > 0 && "Email sent"}
        </span>
        <Problem>{resend.error}</Problem>
      </div>
    </>
  )
}

function ProfileStep({
  focus,
  termsHref,
  privacyHref,
  onProfile,
}: {
  focus: boolean
  termsHref: string
  privacyHref: string
  onProfile: (profile: { name: string; birthday: string }) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const [missing, setMissing] = React.useState<"name" | "birthday" | null>(null)
  const name = React.useRef<HTMLInputElement>(null)
  const birthday = React.useRef<HTMLInputElement>(null)

  function clear() {
    setMissing(null)
    setError("")
  }

  return (
    <>
      <Title text="We use your birthday to check that you are old enough.">Tell us about you</Title>
      <form
        method="post"
        noValidate
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || !name.current || !birthday.current) return
          const profile = { name: name.current.value.trim(), birthday: birthday.current.value }
          if (!profile.name) {
            setMissing("name")
            return name.current.focus()
          }
          /* The parts of a birthday. A date that has not come yet is a typing mistake. */
          if (!profile.birthday || new Date(profile.birthday) > new Date()) {
            setMissing("birthday")
            return birthday.current.focus()
          }
          if (await call(() => onProfile(profile))) birthday.current?.focus()
        }}
      >
        <div className="grid gap-3">
          <PillField
            ref={name}
            label="Full name"
            name="name"
            autoComplete="name"
            autoFocus={focus}
            error={missing === "name" ? "Enter your name." : ""}
            onChange={clear}
          />
          <PillField
            ref={birthday}
            label="Birthday"
            name="birthday"
            type="date"
            autoComplete="bday"
            up
            error={missing === "birthday" ? "Enter your birthday." : error}
            onChange={clear}
          />
        </div>
        <p className="mx-auto mt-6 max-w-[300px] text-center text-[14px] leading-5 text-balance text-ink-2">
          By going on, you agree to the <TextLink href={termsHref}>terms</TextLink> and have read the{" "}
          <TextLink href={privacyHref}>privacy policy</TextLink>.
        </p>
        <Submit pending={pending} className="mt-6" />
      </form>
    </>
  )
}

function ResetStep({ focus, email, onSend, onBack }: { focus: boolean; email: string; onSend: () => Answer; onBack: () => void }) {
  const { pending, error, call } = useCall()

  return (
    <>
      <Title
        focus={focus}
        text={
          <>
            We will email a code to <span className="break-words text-ink">{email || "you"}</span>
          </>
        }
      >
        Reset password
      </Title>
      <form
        method="post"
        onSubmit={(event) => {
          event.preventDefault()
          call(onSend)
        }}
      >
        <Submit pending={pending} />
        <Problem className="mt-3 justify-center">{error}</Problem>
      </form>
      <div className="mt-5 text-center">
        <button type="button" className={cn(link, "text-ink")} disabled={pending} onClick={onBack}>
          Back to login
        </button>
      </div>
    </>
  )
}

function NewPasswordStep({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const [differs, setDiffers] = React.useState(false)
  const first = React.useRef<HTMLInputElement>(null)
  const second = React.useRef<HTMLInputElement>(null)

  function clear() {
    setError("")
    setDiffers(false)
  }

  return (
    <>
      <Title text="Enter a new password for your account.">Reset your password</Title>
      <form
        method="post"
        noValidate
        className="grid gap-6"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending) return
          if (password.length >= MIN_PASSWORD && password !== second.current?.value) {
            setDiffers(true)
            return second.current?.focus()
          }
          if (password.length < MIN_PASSWORD) setError("Your password is too short.")
          else if (!(await call(() => onPassword(password)))) return
          first.current?.focus()
        }}
      >
        <div className="grid gap-3">
          {/* Tells a password manager which account this is for. */}
          <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
          <PasswordField
            ref={first}
            label="New password"
            autoComplete="new-password"
            aria-describedby="password-rules"
            autoFocus={focus}
            error={error}
            onChange={(event) => {
              setPassword(event.target.value)
              clear()
            }}
          />
          <PasswordField
            ref={second}
            label="Re-enter new password"
            name="password-again"
            autoComplete="new-password"
            error={differs ? "The two passwords are not the same." : ""}
            onChange={clear}
          />
        </div>
        <Rules password={password} />
        <Submit pending={pending} />
      </form>
    </>
  )
}

/* ---- The parts ---- */

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, text, focus = false }: { children: React.ReactNode; text?: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <div className="mb-8 text-center">
      <h1 ref={heading} tabIndex={-1} className="text-[32px] leading-10 font-[450] tracking-[-0.015em] text-balance outline-none">
        {children}
      </h1>
      {text && <p className="mx-auto mt-3 max-w-[310px] leading-6 text-balance text-ink-2">{text}</p>}
    </div>
  )
}

/** A field whose label is its placeholder, until it has focus or a value and the label moves up onto the border. */
function PillField({
  label,
  error,
  end,
  up = false,
  id,
  className,
  "aria-describedby": describedBy,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: string
  /** A button inside the field, at the end. */
  end?: React.ReactNode
  /** Keep the label on the border, for a date, which is never empty to look at. */
  up?: boolean
}) {
  const auto = React.useId()
  const field = id ?? auto

  return (
    <div>
      <div className="relative">
        <input
          id={field}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={cn(describedBy, error && `${field}-error`) || undefined}
          className={cn(
            "peer block h-13 w-full min-w-0 appearance-none rounded-full border border-line bg-field px-[21px] text-base text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain outline-none",
            "focus:border-brand focus:ring-1 focus:ring-brand/40 read-only:focus:border-line read-only:focus:ring-0",
            "aria-invalid:border-danger aria-invalid:focus:ring-danger/40",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_60px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            end && "pe-16",
            className
          )}
          {...props}
        />
        <label
          htmlFor={field}
          className={cn(
            "pointer-events-none absolute top-0 start-[15px] -translate-y-1/2 bg-page px-1.5 text-[14px] leading-none text-ink-3 transition-[top,font-size,color] duration-(--motion-base) ease-plain motion-reduce:transition-none",
            "peer-focus:text-brand peer-read-only:text-ink-3 peer-aria-invalid:text-danger",
            !up &&
              "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-autofill:top-0 peer-autofill:text-[14px] peer-focus:top-0 peer-focus:text-[14px]"
          )}
        >
          {label}
        </label>
        {end && <div className="absolute inset-y-0 end-3 flex items-center">{end}</div>}
      </div>
      <Problem id={`${field}-error`} className="mt-2">
        {error}
      </Problem>
    </div>
  )
}

function PasswordField({ name = "password", ...props }: Omit<React.ComponentProps<typeof PillField>, "end" | "type">) {
  const [shown, setShown] = React.useState(false)

  return (
    <PillField
      name={name}
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <Button
          type="button"
          variant="ghost"
          size="icon-md"
          className="text-ink"
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
        </Button>
      }
      {...props}
    />
  )
}

/** The email from the step before, with a way back to change it. */
function SentTo({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <PillField
      label="Email address"
      name="email"
      type="email"
      autoComplete="username"
      value={email}
      readOnly
      end={
        <button type="button" className={cn(link, "me-2")} onClick={onEdit}>
          Edit<span className="sr-only"> email address</span>
        </button>
      }
    />
  )
}

/** What the password still needs. It is there from the first character. */
function Rules({ password }: { password: string }) {
  const long = password.length >= MIN_PASSWORD

  return (
    <div id="password-rules" className={cn("rounded-[4px] border border-line px-3 py-3.5 text-[14px]", !password && "sr-only")}>
      <p>Your password must have:</p>
      <p className={cn("mt-2.5 flex items-center gap-2.5 ps-1", long && "text-brand")}>
        <span aria-hidden className="grid size-4 place-items-center">
          {long ? <CheckIcon play="mount" className="size-4" /> : "·"}
        </span>
        At least {MIN_PASSWORD} characters
        {long && <span className="sr-only">, done</span>}
      </p>
    </div>
  )
}

function Submit({ pending, disabled, className }: { pending: boolean; disabled?: boolean; className?: string }) {
  return (
    <Button type="submit" size="lg" className={cn(pill, pending && "pointer-events-none", className)} disabled={disabled} aria-disabled={pending}>
      {pending ? <Spinner label="Checking" className="size-5" /> : "Continue"}
    </Button>
  )
}

/** The other way through this step, without a password. */
function CodeInstead({
  text,
  code,
  disabled,
  onCode,
}: {
  text: string
  code: ReturnType<typeof useCall>
  disabled: boolean
  onCode: () => Answer
}) {
  return (
    <>
      <Button type="button" variant="outline" size="lg" className={pill} disabled={disabled || code.pending} onClick={() => code.call(onCode)}>
        {code.pending && <Spinner />}
        {text}
      </Button>
      <Problem className="mt-3 justify-center">{code.error}</Problem>
    </>
  )
}

function Problem({ children, id, className }: { children?: React.ReactNode; id?: string; className?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("flex items-start gap-2 text-[13px] leading-4 text-danger", className)}>
      <CircleAlertIcon variant="solid" play="none" className="size-4 shrink-0" />
      {children}
    </p>
  )
}

/** "Have an account? Log in", under the form. */
function Other({ text, action, onClick }: { text: string; action: string; onClick: () => void }) {
  return (
    <p className="mt-6 text-center">
      {text}{" "}
      <button type="button" className={link} onClick={onClick}>
        {action}
      </button>
    </p>
  )
}

function Or() {
  return <OrDivider className="my-6 gap-4 text-[13px] leading-4 font-medium text-ink">OR</OrDivider>
}

function TextLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "rounded-sm underline underline-offset-2 outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25",
        className
      )}
      {...props}
    />
  )
}

export { PillAuthScreen, type CodeReason, type PillAuthActions, type PillAuthStep }
