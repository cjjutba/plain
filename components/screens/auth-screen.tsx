"use client"

import * as React from "react"

import { problemIn, useCall, useFlow, useOnce, type Answer } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { VerifyCode } from "@/components/blocks/verify-code"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in, in Plain's own look. Signing in is an open page with the email
 * first and no password. Signing up is one wide card that asks what it is for
 * before it asks who you are. The main button is ink. Links, the chosen answer
 * and focus take your accent. It sets no colour of its own.
 */

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 12

type AuthStep = "sign-in" | "password" | "sign-up" | "join" | "code" | "reset" | "new-password" | "changed"

/** What a code is for. */
type AuthReason = "sign-in" | "sign-up" | "reset"

/** An answer to what the account is for, on the first page of the sign up. */
type AuthUse = { id: string; label: string; /** A short word at the end of the row, such as the plan. */ tag?: string }

/** What the first page of the sign up asked. */
type AuthAccount = { name: string; /** The id of the use that was picked. */ use?: string }

/* Taller than the controls of the app, because there are only a few. They follow the density. */
const tall = "h-[calc(var(--control)+12px)]"
/* Not on a field, which has 16px text on a phone so that iOS does not zoom in. */
const tallButton = cn(tall, "text-[15px]")

function AuthScreen({
  appName,
  logo,
  homeHref = "/",
  termsHref,
  privacyHref,
  signUpTitle = "Create your account",
  useLabel = "What is it for?",
  uses = [],
  nameLabel = "Workspace name",
  providers = ["google", "github", "passkey"],
  defaultStep = "sign-in",
  defaultEmail = "",
  defaultAccount,
  defaultReason = "sign-in",
  history = true,
  onStepChange,
  onSendCode,
  onCheckCode,
  onSignUp,
  onPassword,
  onNewPassword,
  onProvider,
  onDone,
  className,
}: {
  /** The name in the title. */
  appName?: string
  /** Your mark, at the top left. */
  logo?: React.ReactNode
  homeHref?: string
  /** Leave out both this and privacyHref to hide the links. */
  termsHref?: string
  privacyHref?: string
  /** Over the first page of the sign up. */
  signUpTitle?: string
  /** Over the uses. */
  useLabel?: string
  /** What an account can be for. The first one is picked at the start. Leave out to ask only for the name. */
  uses?: AuthUse[]
  nameLabel?: string
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Where it starts: "sign-up" on your sign up page. */
  defaultStep?: AuthStep
  defaultEmail?: string
  /** The answers of the first page of the sign up. It needs a name to start on "join". */
  defaultAccount?: AuthAccount
  /** What the code is for, when it starts on "code". */
  defaultReason?: AuthReason
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: AuthStep) => void
  /** Email a code for a sign in or a reset, or another one for a sign up. */
  onSendCode: (email: string, reason: AuthReason) => Promise<Answer> | Answer
  /** Check the code. Return nothing when it is right, or the message to show. */
  onCheckCode: (code: string, email: string, reason: AuthReason) => Promise<Answer> | Answer
  /** Make the account and email the code. Leave out to hide the way to sign up. */
  onSignUp?: (details: AuthAccount & { email: string }) => Promise<Answer> | Answer
  /** Check an email and a password. Leave out for an app with no passwords. */
  onPassword?: (details: { email: string; password: string }) => Promise<Answer> | Answer
  /** Save the new password, after the code for a reset was right. Leave out to hide the reset. */
  onNewPassword?: (password: string, email: string) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. A sign up passes what it asked. */
  onProvider?: (provider: Provider, account?: AuthAccount) => Promise<Answer> | Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const [answers, setAccount] = React.useState<AuthAccount>(defaultAccount ?? { name: "" })
  /* The uses can come later, so the first one is picked here and not in the state. */
  const account = { ...answers, use: uses.some((use) => use.id === answers.use) ? answers.use : uses[0]?.id }
  const [reason, setReason] = React.useState(defaultReason)
  const first = canStart() ? defaultStep : defaultStep === "join" && onSignUp ? "sign-up" : "sign-in"
  const { step, moved, visit, go, end } = useFlow(first, onStepChange, {
    history,
    about: [email, account.name, account.use],
    start: "sign-in",
    name: "auth",
  })
  const latest = React.useRef(visit)
  React.useLayoutEffect(() => {
    latest.current = visit
  })

  const once = useOnce()
  /* The sign up whose code they have seen. */
  const seen = React.useRef("")

  /** A step that has nothing to call would look as if it worked. */
  function canStart() {
    if (defaultStep === "password") return !!onPassword
    if (defaultStep === "sign-up") return !!onSignUp
    if (defaultStep === "join") return !!onSignUp && !!defaultAccount?.name.trim()
    if (defaultStep === "reset" || defaultStep === "new-password" || defaultStep === "changed") return !!onNewPassword
    return defaultStep !== "code" || defaultReason !== "reset" || !!onNewPassword
  }

  function done() {
    end()
    onDone?.()
  }

  function toCode(why: AuthReason) {
    /* An answer that comes after they went elsewhere must not change what the code there is for. */
    if (latest.current !== visit) return
    setReason(why)
    go("code")
  }

  const ways = (isNew: boolean) =>
    onProvider && providers.length > 0
      ? {
          providers,
          onProvider: async (id: Provider) => {
            const message = problemIn(await (isNew ? onProvider(id, account) : onProvider(id)))
            if (message) return message
            done()
          },
        }
      : undefined

  const steps: Record<AuthStep, () => React.ReactNode> = {
    "sign-in": () => (
      <Column>
        <Title>{appName ? `Sign in to ${appName}` : "Sign in"}</Title>
        <EmailStep
          button="Continue with email"
          focus={moved}
          email={email}
          ways={ways(false)}
          onEmail={setEmail}
          onSubmit={async (to) => {
            const message = problemIn(await onSendCode(to, "sign-in"))
            if (message) return message
            toCode("sign-in")
          }}
        />
        <div className="grid justify-items-center gap-5">
          {onPassword && <TextButton onClick={() => go("password")}>Use a password</TextButton>}
          {onSignUp && (
            <p className="text-center text-ink-2">
              Don&apos;t have an account? <TextButton onClick={() => go("sign-up")}>Sign up</TextButton>
            </p>
          )}
        </div>
      </Column>
    ),
    password: () => (
      <Column>
        <Title>Use your password</Title>
        <PasswordStep
          focus={moved}
          email={email}
          onEmail={setEmail}
          onForgot={onNewPassword && (() => go("reset"))}
          onSubmit={async (details) => {
            const message = problemIn(await onPassword?.(details))
            if (message) return message
            done()
          }}
        />
        <Back onClick={() => go("sign-in")}>Other ways to sign in</Back>
      </Column>
    ),
    "sign-up": () => (
      <Panel>
        <Title focus={moved}>{signUpTitle}</Title>
        <AccountStep
          account={account}
          uses={uses}
          useLabel={useLabel}
          nameLabel={nameLabel}
          onAccount={setAccount}
          onContinue={() => go("join")}
        />
      </Panel>
    ),
    join: () => (
      <Panel>
        <Title text={<>For <span className="font-medium wrap-anywhere text-ink">{account.name}</span></>} hideText={!account.name}>
          How do you want to sign in?
        </Title>
        <EmailStep
          button="Continue with email"
          focus={moved}
          email={email}
          ways={ways(true)}
          onEmail={setEmail}
          onSubmit={async (to) => {
            const details = { ...account, email: to }
            const what = JSON.stringify(details)
            /* The account is there already when they come back from its code, so it only needs another one. */
            const message = problemIn(await (seen.current === what ? onSendCode(to, "sign-up") : once("sign-up", what, () => onSignUp?.(details))))
            if (message) return message
            if (latest.current === visit) seen.current = what
            toCode("sign-up")
          }}
        />
        <Legal termsHref={termsHref} privacyHref={privacyHref} />
        <Back onClick={() => go("sign-up")}>Back</Back>
      </Panel>
    ),
    code: () => {
      const code = (
        <VerifyCode
          className="[&_h1]:text-[28px] [&_h1]:leading-[1.15] [&_h1]:tracking-[-0.03em] sm:[&_h1]:text-[32px]"
          bare
          email={email}
          autoFocus={moved}
          onVerify={async (value) => {
            const message = problemIn(await onCheckCode(value, email, reason))
            if (message) return message
            if (reason === "reset") go("new-password", "close")
            else done()
          }}
          onResend={() => onSendCode(email, reason)}
          onChangeEmail={reason === "reset" ? () => go("reset") : reason === "sign-in" ? () => go("sign-in") : onSignUp && (() => go("join"))}
        />
      )
      return reason === "sign-up" ? <Panel>{code}</Panel> : <Column>{code}</Column>
    },
    reset: () => (
      <Column>
        <Title text="Enter your email and we will send you a code.">Reset your password</Title>
        <EmailStep
          button="Send code"
          focus={moved}
          email={email}
          onEmail={setEmail}
          onSubmit={async (to) => {
            const message = problemIn(await onSendCode(to, "reset"))
            if (message) return message
            toCode("reset")
          }}
        />
        <Back onClick={() => go("sign-in")}>Back to sign in</Back>
      </Column>
    ),
    "new-password": () => (
      <Column>
        <Title text={<>For <span className="font-medium wrap-anywhere text-ink">{email}</span></>} hideText={!email}>
          New password
        </Title>
        <NewPasswordStep
          focus={moved}
          email={email}
          onPassword={async (password) => {
            const message = problemIn(await onNewPassword?.(password, email))
            if (message) return message
            go("changed", "close")
          }}
        />
      </Column>
    ),
    changed: () => (
      <Column>
        <CircleCheckIcon aria-hidden play="mount" className="mx-auto size-8 text-ok-ink" />
        <Title focus={moved} text="You can sign in with your new password now.">
          Password changed
        </Title>
        <Button className={tallButton} onClick={() => go(onPassword ? "password" : "sign-in", "close")}>
          Sign in
        </Button>
      </Column>
    ),
  }

  const joining = step === "sign-up" || step === "join"

  return (
    <div className={cn("flex min-h-dvh flex-col bg-canvas text-[length:var(--fs-ui)] text-ink", className)}>
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <a href={homeHref} aria-label={appName ? `${appName} home` : "Home"} className="flex min-w-0 items-center rounded-lg focus-ring">
          {logo ?? (
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink text-[13px] font-semibold text-page">
              {appName?.slice(0, 1)}
            </span>
          )}
        </a>
        {joining ? (
          <Button type="button" variant="outline" onClick={() => go("sign-in")}>
            Sign in
          </Button>
        ) : (
          onSignUp &&
          (step === "sign-in" || step === "password") && (
            <Button type="button" variant="outline" onClick={() => go("sign-up")}>
              Sign up
            </Button>
          )
        )}
      </header>

      {/* The room over it follows the window, so a step does not jump when the next one is taller. */}
      <main className="flex w-full flex-1 flex-col items-center px-4 pt-[clamp(16px,9vh,104px)] pb-12">
        {/* A new one each time a step shows, so each starts clean and fades in. */}
        <div key={visit} className="grid w-full animate-in justify-items-center fade-in-0 duration-(--motion-slow) ease-plain">
          {steps[step]()}
        </div>
      </main>

      {(termsHref || privacyHref) && (
        <footer className="flex shrink-0 justify-center gap-5 px-5 pb-6 text-[13px] text-ink-2">
          {termsHref && <SmallLink href={termsHref}>Terms</SmallLink>}
          {privacyHref && <SmallLink href={privacyHref}>Privacy</SmallLink>}
        </footer>
      )}
    </div>
  )
}

/* ---- The two shapes of a page ---- */

/** On the page itself. For coming back. */
function Column({ children }: { children: React.ReactNode }) {
  return <div className="grid w-full max-w-[336px] gap-7">{children}</div>
}

/** One wide card. For making an account. */
function Panel({ children }: { children: React.ReactNode }) {
  return (
    <Card className="w-full max-w-[552px] justify-items-center px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto grid w-full max-w-[392px] gap-8">{children}</div>
    </Card>
  )
}

/* ---- The steps ---- */

/** The email and its button, then the other ways under a line. */
function EmailStep({
  button,
  focus,
  email,
  ways,
  onEmail,
  onSubmit,
}: {
  button: string
  focus: boolean
  email: string
  ways?: { providers: Provider[]; onProvider: (provider: Provider) => Promise<Answer> }
  /** Called with what is in the field, so the other steps start with it. */
  onEmail: (email: string) => void
  onSubmit: (email: string) => Promise<Answer>
}) {
  const { pending, error, setError, call, free } = useCall()
  const [away, setAway] = React.useState(false)
  const [wrong, setWrong] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <div className="grid gap-6">
      <form
        method="post"
        noValidate
        className="grid gap-3"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || away || !input.current) return
          const problem = emailProblem(input.current)
          setWrong(problem)
          if (problem) return input.current.focus()
          const to = input.current.value
          onEmail(to)
          if (await call(() => onSubmit(to))) input.current?.focus()
        }}
      >
        <EmailField
          ref={input}
          defaultValue={email}
          autoFocus={focus}
          readOnly={pending}
          error={wrong || error}
          onChange={() => {
            setWrong("")
            setError("")
            free()
          }}
          onBlur={(event) => onEmail(event.target.value.trim())}
        />
        <Submit pending={pending} disabled={away}>
          {button}
        </Submit>
      </form>
      {ways && (
        <>
          <Separator />
          <ProviderButtons {...ways} disabled={pending} onPendingChange={setAway} className="gap-3" buttonClassName={tallButton} />
        </>
      )}
    </div>
  )
}

function PasswordStep({
  focus,
  email,
  onEmail,
  onForgot,
  onSubmit,
}: {
  focus: boolean
  email: string
  onEmail: (email: string) => void
  onForgot?: () => void
  onSubmit: (details: { email: string; password: string }) => Promise<Answer>
}) {
  const { pending, error, setError, call, free } = useCall()
  const [wrong, setWrong] = React.useState<{ field: "email" | "password"; text: string } | null>(null)
  const emailInput = React.useRef<HTMLInputElement>(null)
  const passwordInput = React.useRef<HTMLInputElement>(null)

  function clear() {
    setWrong(null)
    setError("")
    free()
  }

  return (
    <form
      method="post"
      noValidate
      className="grid gap-3"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !emailInput.current || !passwordInput.current) return
        const problem = emailProblem(emailInput.current)
        if (problem) {
          setWrong({ field: "email", text: problem })
          return emailInput.current.focus()
        }
        const details = { email: emailInput.current.value, password: passwordInput.current.value }
        if (!details.password) {
          setWrong({ field: "password", text: "Enter your password." })
          return passwordInput.current.focus()
        }
        onEmail(details.email)
        if (await call(() => onSubmit(details))) passwordInput.current?.focus()
      }}
    >
      <EmailField
        ref={emailInput}
        defaultValue={email}
        autoFocus={focus && !email}
        readOnly={pending}
        error={wrong?.field === "email" ? wrong.text : ""}
        onChange={clear}
        onBlur={(event) => onEmail(event.target.value.trim())}
      />
      <PasswordField
        ref={passwordInput}
        label="Password"
        autoComplete="current-password"
        autoFocus={focus && !!email}
        readOnly={pending}
        error={wrong?.field === "password" ? wrong.text : error}
        onChange={clear}
      />
      <Submit pending={pending}>Sign in</Submit>
      {onForgot && (
        <div className="mt-3 text-center">
          <TextButton onClick={onForgot}>Forgot your password?</TextButton>
        </div>
      )}
    </form>
  )
}

/** What the account is for and what it is called. Nothing is saved yet. */
function AccountStep({
  account,
  uses,
  useLabel,
  nameLabel,
  onAccount,
  onContinue,
}: {
  account: AuthAccount
  uses: AuthUse[]
  useLabel: string
  nameLabel: string
  onAccount: (account: AuthAccount) => void
  onContinue: () => void
}) {
  const [wrong, setWrong] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  return (
    <form
      noValidate
      className="grid gap-7"
      onSubmit={(event) => {
        event.preventDefault()
        const name = account.name.trim()
        if (!name) {
          setWrong("Give it a name. You can change it later.")
          return input.current?.focus()
        }
        onAccount({ ...account, name })
        onContinue()
      }}
    >
      {uses.length > 0 && (
        <div className="grid gap-2">
          <span id={`${id}-use`} className="text-[13px] text-ink-2">
            {useLabel}
          </span>
          <RadioGroup
            aria-labelledby={`${id}-use`}
            value={account.use}
            onValueChange={(use) => onAccount({ ...account, use })}
            className="gap-0 overflow-hidden rounded-lg border border-line-field bg-field"
          >
            {uses.map((use) => (
              <label
                key={use.id}
                className="flex min-h-[calc(var(--control)+12px)] cursor-pointer items-center gap-3 border-line px-3.5 py-2 text-ink-2 transition-colors duration-(--motion-fast) ease-plain not-last:border-b hover:bg-hover has-aria-checked:bg-brand/6 has-aria-checked:text-ink"
              >
                <RadioGroupItem value={use.id} />
                <span className="min-w-0 flex-1 wrap-anywhere">{use.label}</span>
                {use.tag && <Badge variant={account.use === use.id ? "brand" : "default"}>{use.tag}</Badge>}
              </label>
            ))}
          </RadioGroup>
        </div>
      )}
      <Field invalid={!!wrong}>
        <FieldLabel htmlFor={`${id}-name`} className="font-normal text-ink-2">
          {nameLabel}
        </FieldLabel>
        <Input
          ref={input}
          id={`${id}-name`}
          name="organization"
          autoComplete="organization"
          value={account.name}
          aria-invalid={!!wrong}
          aria-describedby={wrong ? `${id}-error` : undefined}
          className={tall}
          onChange={(event) => {
            setWrong("")
            onAccount({ ...account, name: event.target.value })
          }}
        />
        <FieldError id={`${id}-error`}>{wrong}</FieldError>
      </Field>
      <Button type="submit" className={tallButton}>
        Continue
      </Button>
    </form>
  )
}

function NewPasswordStep({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Promise<Answer> }) {
  const { pending, error, setError, call, free } = useCall()
  const [wrong, setWrong] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="grid gap-3"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !input.current) return
        const password = input.current.value
        if (password.length < MIN_PASSWORD) {
          setWrong(`Use at least ${MIN_PASSWORD} characters.`)
          return input.current.focus()
        }
        if (await call(() => onPassword(password))) input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        ref={input}
        label="New password"
        autoComplete="new-password"
        autoFocus={focus}
        readOnly={pending}
        hint={`At least ${MIN_PASSWORD} characters.`}
        error={wrong || error}
        onChange={() => {
          setWrong("")
          setError("")
          free()
        }}
      />
      <Submit pending={pending}>Save password</Submit>
    </form>
  )
}

/* ---- The parts ---- */

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, text, hideText = false, focus = false }: { children: React.ReactNode; text?: React.ReactNode; hideText?: boolean; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <div className="grid gap-2 text-center">
      <h1 ref={heading} tabIndex={-1} className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-balance wrap-anywhere outline-none sm:text-[32px]">
        {children}
      </h1>
      {text && !hideText && <p className="text-balance text-ink-2">{text}</p>}
    </div>
  )
}

/* No label in sight, as the placeholder says it. A screen reader still gets one. */
function EmailField({ error, ...props }: React.ComponentProps<"input"> & { error: string }) {
  const id = React.useId()

  return (
    <Field invalid={!!error}>
      <FieldLabel htmlFor={id} className="sr-only">
        Email
      </FieldLabel>
      <Input
        id={id}
        name="email"
        type="email"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="Email address"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={tall}
        {...props}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  )
}

function PasswordField({ label, hint, error, ...props }: React.ComponentProps<"input"> & { label: string; hint?: string; error: string }) {
  const [shown, setShown] = React.useState(false)
  const id = React.useId()

  return (
    <Field invalid={!!error}>
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <InputGroup className={tall}>
        <InputGroupInput
          id={id}
          name="password"
          type={shown ? "text" : "password"}
          autoCapitalize="none"
          spellCheck={false}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={error || hint ? `${id}-text` : undefined}
          className="px-3"
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <Button type="button" variant="ghost" size="icon-sm" aria-label={shown ? "Hide password" : "Show password"} onClick={() => setShown(!shown)}>
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      {error ? <FieldError id={`${id}-text`}>{error}</FieldError> : hint && <FieldDescription id={`${id}-text`}>{hint}</FieldDescription>}
    </Field>
  )
}

/* Not `disabled` while it sends, which would drop the focus. */
function Submit({ pending, disabled, children }: { pending: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" className={tallButton} disabled={disabled} aria-disabled={pending || undefined}>
      {pending && <Spinner />}
      {children}
    </Button>
  )
}

/** Words that go to another step, in the accent. */
function TextButton(props: React.ComponentProps<typeof Button>) {
  return <Button type="button" variant="link" {...props} />
}

function Back({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <div className="text-center">
      <TextButton onClick={onClick}>
        <ArrowLeftIcon aria-hidden />
        {children}
      </TextButton>
    </div>
  )
}

function SmallLink(props: React.ComponentProps<"a">) {
  return <a className="rounded-sm underline-offset-4 hover:text-ink hover:underline focus-ring" {...props} />
}

function Legal({ termsHref, privacyHref }: { termsHref?: string; privacyHref?: string }) {
  if (!termsHref && !privacyHref) return null
  const plain = "rounded-sm text-ink underline-offset-4 hover:underline focus-ring"

  return (
    <p className="text-center text-[13px] leading-snug text-balance text-ink-2">
      By joining you agree to the{" "}
      {termsHref && (
        <a href={termsHref} className={plain}>
          terms
        </a>
      )}
      {termsHref && privacyHref && " and the "}
      {privacyHref && (
        <a href={privacyHref} className={plain}>
          privacy policy
        </a>
      )}
      .
    </p>
  )
}

/** Trims the email in the field, and says what is wrong with it. */
function emailProblem(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email."
  return field.validity.valid ? "" : "That email is not complete."
}

export { AuthScreen, type AuthAccount, type AuthReason, type AuthStep, type AuthUse }
