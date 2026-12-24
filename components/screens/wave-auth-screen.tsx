"use client"

import "@fontsource-variable/hanken-grotesk"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { KeyIcon } from "@/components/icons/key"
import { MessageTextIcon } from "@/components/icons/message-text"
import { SmartphoneIcon } from "@/components/icons/smartphone"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a product that handles money: one white card on a white page
 * with two thin guide lines, and a wide ribbon of colour that moves slowly
 * behind it. Log in, a company's own login, the second step, sign up, the
 * email that confirms it, and a new password.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --edge is the line round a field, --guide the lines of the page, --idle the
 * main button while the form is empty. The ribbon's shape and colours are at
 * the bottom of this file.
 */
const look = [
  "font-['Hanken_Grotesk_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--card:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--hover:#f6f8fa] [--fill:#ebf0f4]",
  "[--ink:#3c4257] [--ink-2:#414552] [--ink-3:#5f6b80] [--label:#3c4f69] [--strong:#1a2c44]",
  "[--line:#d4dee9] [--edge:#8792a2] [--guide:rgb(26_44_68/0.08)] [--strip:rgb(245_245_245/0.4)] [--strip-line:#ecf1f6]",
  "[--brand:#675dff] [--brand-ink:#ffffff] [--link:#5b4ee8] [--idle:#b3aeff] [--idle-ink:#2a2270] [--focus:#7a6ff0] [--halo:#e0d9fb]",
  "[--danger:#c0123c] [--danger-ink:var(--danger)] [--ok:#217005] [--veil:rgb(214_221_232/0.78)]",
  "dark:[--page:#0d1017] dark:[--card:#171b26] dark:[--surface:#171b26] dark:[--field:#11141d] dark:[--hover:#222838] dark:[--fill:#232939]",
  "dark:[--ink:#eef0f7] dark:[--ink-2:#c6cbda] dark:[--ink-3:#9ea6ba] dark:[--label:#c6cbda] dark:[--strong:#e3e6f0]",
  "dark:[--line:#2e3547] dark:[--edge:#6c758c] dark:[--guide:rgb(255_255_255/0.08)] dark:[--strip:rgb(23_27_38/0.62)] dark:[--strip-line:rgb(255_255_255/0.08)]",
  "dark:[--link:#aaa5ff] dark:[--idle:#453f8f] dark:[--idle-ink:#fff] dark:[--focus:#8d85ff] dark:[--halo:rgb(141_133_255/0.3)]",
  "dark:[--danger:#ff8ea6] dark:[--ok:#86d977] dark:[--veil:rgb(8_10_16/0.72)]",
  "[--elev-card:none] [--motion-press:1]",
]

const focusRing = "outline-(--focus) focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2"
const link = cn(
  "cursor-pointer rounded-[4px] text-[14px] leading-[18px] font-medium text-(--link) hover:text-ink disabled:pointer-events-none disabled:opacity-45",
  focusRing
)
const primary = cn(
  "h-11 w-full rounded-[6px]! bg-brand px-4 text-[16px] leading-6 text-brand-ink hover:bg-brand",
  focusRing
)
const secondary = cn(
  "h-[42px] w-full rounded-[6px]! border-transparent px-3 text-[16px] font-medium text-(--strong) has-[>svg:first-child]:ps-3",
  focusRing
)
/* A button whose edge lights up near the pointer. The light is placed by `useGlow`. */
const glow =
  "[background:linear-gradient(var(--card),var(--card))_padding-box,radial-gradient(circle_80px_at_var(--x,-200px)_var(--y,-200px),var(--brand),transparent)_border-box,linear-gradient(var(--line),var(--line))_border-box] hover:[background:linear-gradient(var(--hover),var(--hover))_padding-box,radial-gradient(circle_80px_at_var(--x,-200px)_var(--y,-200px),var(--brand),transparent)_border-box,linear-gradient(var(--line),var(--line))_border-box]"

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** How long to wait before another email or text can be sent, in seconds. */
const RESEND_AFTER = 30

type WaveAuthStep =
  | "log-in"
  | "sso"
  | "code"
  | "another-way"
  | "text-code"
  | "backup-code"
  | "sign-up"
  | "verify"
  | "verified"
  | "reset"
  | "sent"
  | "new-password"
  | "changed"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

/** How they are proving it is them on the second step. */
type CodeMethod = "app" | "text" | "backup"

/** What the link in an email is for. */
type LinkReason = "verify" | "reset"

type NewAccount = { email: string; name: string; password: string; country: string; updates: boolean }

type Benefit = { title: string; text: string }

type WaveAuthActions = {
  /** Check the email and the password. Answer `{ twoStep: true }` to ask for a code next. */
  onLogIn: (details: { email: string; password: string; remember: boolean }) => Promise<Said | { twoStep: true }>
  /** Check the code of the second step. */
  onCode: (details: { code: string; method: CodeMethod }) => Answer
  /** Text a code to the phone on the account. Leave out to hide that way. */
  onSendCode?: () => Answer
  /** Make the account and email a link that confirms the address. */
  onSignUp: (account: NewAccount) => Answer
  /** Email a link, for a new password or to confirm the address again. */
  onSendLink: (email: string, reason: LinkReason, backupEmail?: string) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Send them to their company's own login page. Leave out to hide SSO. */
  onSso?: (email: string) => Answer
  /** Google and the passkey. Leave out to hide them. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

function WaveAuthScreen({
  appName = "Plain",
  logo,
  providers = ["google", "passkey", "sso"],
  countries = ["Australia", "Canada", "Germany", "Japan", "Netherlands", "Philippines", "United Kingdom", "United States"],
  benefits = [
    { title: "One account for the whole team", text: "Invite people and choose what each of them can do." },
    { title: "Set up at your pace", text: "Start with the basics and add the rest when you need it." },
    { title: "Try it before it counts", text: "A test mode keeps what you try away from what is real." },
  ],
  mailHref,
  defaultStep = "log-in",
  defaultEmail = "",
  onStepChange,
  history = true,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: WaveAuthActions & {
  appName?: string
  /** Your mark, before the name. */
  logo?: React.ReactNode
  /** Which buttons under the form, in order. "sso" turns the form into the company login. */
  providers?: Provider[]
  /** What the country menu of the sign up lists. */
  countries?: string[]
  /** Beside the sign up form, on a wide window. Write what is true of your product. */
  benefits?: Benefit[]
  /** Where "Open your mail" goes after a sign up. Leave out to hide it. */
  mailHref?: string
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: WaveAuthStep
  defaultEmail?: string
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: WaveAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  /* What was typed on the way, for when they come back to it. */
  const [remember, setRemember] = React.useState(true)
  const [backupEmail, setBackupEmail] = React.useState("")
  const [person, setPerson] = React.useState({ name: "", country: "United States", updates: false })
  const { step, moved, go, end } = useFlow(defaultStep, onStepChange, { history, about: [email, backupEmail, person.name, person.country, person.updates], start: "log-in", name: "wave-auth" })

  function done() {
    end()
    actions.onDone?.()
  }

  const createLine = (
    <>
      New to {appName}?{" "}
      <button type="button" className={cn(link, "text-[13px]")} onClick={() => go("sign-up")}>
        Create account
      </button>
    </>
  )
  const signInLine = (
    <>
      Already have an account?{" "}
      <button type="button" className={cn(link, "text-[13px]")} onClick={() => go("log-in")}>
        Sign in
      </button>
    </>
  )
  const back = (text: string, to: WaveAuthStep, className?: string) => (
    <button type="button" className={cn(link, "mx-auto mt-5 block", className)} onClick={() => go(to)}>
      {text}
    </button>
  )

  const code = (method: CodeMethod, title: string, text: React.ReactNode) => (
    <>
      <Title>{title}</Title>
      <Lead className="mt-6">{text}</Lead>
      <CodeForm
        key={method}
        focus={moved}
        method={method}
        onCode={async (typed) => {
          const message = problemIn(await actions.onCode({ code: typed, method }))
          if (message) return message
          done()
        }}
      />
      {method === "text" && actions.onSendCode && <Resend label="Send another code" justSent={moved} onResend={actions.onSendCode} plain />}
      {back("Sign in another way", "another-way", "mt-[26px]")}
    </>
  )

  const view = step === "sso" ? "log-in" : step

  const views: Record<Exclude<WaveAuthStep, "sso">, () => { body: React.ReactNode; foot?: React.ReactNode }> = {
    "log-in": () => ({
      body: (
        <LogIn
          sso={step === "sso"}
          focus={moved}
          email={email}
          onEmail={setEmail}
          providers={providers}
          actions={actions}
          onForgot={() => go("reset")}
          onMode={(sso) => go(sso ? "sso" : "log-in")}
          onTwoStep={() => go("code")}
          remember={remember}
          onRemember={setRemember}
          onDone={done}
        />
      ),
      foot: createLine,
    }),
    code: () => ({
      body: code("app", "Use your authenticator app", "Enter the 6 digit verification code that your authenticator app shows for this account."),
    }),
    "text-code": () => ({
      body: code("text", "Check your phone", "Enter the 6 digit verification code we sent by text message to the phone on this account."),
    }),
    "backup-code": () => ({
      body: (
        <>
          <Title>Use a backup code</Title>
          <Lead>Enter one of the codes you saved when you set up two step sign in. Each one works once.</Lead>
          <BackupForm
            focus={moved}
            onCode={async (typed) => {
              const message = problemIn(await actions.onCode({ code: typed, method: "backup" }))
              if (message) return message
              done()
            }}
          />
          {back("Sign in another way", "another-way")}
        </>
      ),
    }),
    "another-way": () => ({
      body: (
        <>
          <Title focus={moved}>Sign in another way</Title>
          <Lead>Choose how to confirm that it is you.</Lead>
          <Ways
            ways={[
              { label: "Authenticator app", icon: <SmartphoneIcon />, run: async () => go("code") },
              ...(actions.onSendCode
                ? [
                    {
                      label: "Text message",
                      icon: <MessageTextIcon />,
                      run: async () => {
                        const message = problemIn(await actions.onSendCode?.())
                        if (message) return message
                        go("text-code")
                      },
                    },
                  ]
                : []),
              ...(actions.onProvider
                ? [
                    {
                      label: "Passkey",
                      icon: <KeyIcon />,
                      run: async () => {
                        const message = problemIn(await actions.onProvider?.("passkey"))
                        if (message) return message
                        done()
                      },
                    },
                  ]
                : []),
              { label: "Backup code", icon: <CheckIcon />, run: async () => go("backup-code") },
            ]}
          />
          {back("Return to sign in", "log-in")}
        </>
      ),
    }),
    "sign-up": () => ({
      body: (
        <SignUp
          appName={appName}
          focus={moved}
          email={email}
          countries={countries}
          person={person}
          onTyped={(typed, about) => {
            setEmail(typed)
            setPerson(about)
          }}
          onProvider={
            actions.onProvider &&
            (async (provider) => {
              const message = problemIn(await actions.onProvider?.(provider))
              if (message) return message
              done()
            })
          }
          onSignUp={async (account) => {
            const message = problemIn(await actions.onSignUp(account))
            if (message) return message
            setEmail(account.email)
            go("verify")
          }}
        />
      ),
      foot: signInLine,
    }),
    verify: () => ({
      body: (
        <>
          <Title focus={moved}>Verify your email</Title>
          <Lead>
            Open the link we sent to <Strong>{email || "your address"}</Strong> to confirm it. You can also{" "}
            <button type="button" className={link} onClick={() => go("sign-up")}>
              change your email
            </button>{" "}
            if you need to.
          </Lead>
          <Resend
            label="Resend email"
            justSent={moved}
            onResend={() => actions.onSendLink(email, "verify")}
            before={
              mailHref && (
                <Button asChild size="lg" className={primary}>
                  <a href={mailHref}>Open your mail</a>
                </Button>
              )
            }
          />
        </>
      ),
      foot: signInLine,
    }),
    verified: () => ({
      body: (
        <>
          <Title focus={moved}>Email verified</Title>
          <Lead>
            {email ? (
              <>
                <Strong>{email}</Strong> is confirmed.
              </>
            ) : (
              "Your email is confirmed."
            )}{" "}
            Your account is ready to use.
          </Lead>
          <Button size="lg" className={cn(primary, "mt-6")} onClick={done}>
            Continue to {appName}
          </Button>
        </>
      ),
    }),
    reset: () => ({
      body: (
        <>
          <Title>Reset your password</Title>
          <Lead>Enter the email address of your account and we will send you a link to set a new password.</Lead>
          <ResetForm
            focus={moved}
            email={email}
            onTyped={setEmail}
            backupEmail={backupEmail}
            onBackupEmail={setBackupEmail}
            onReset={async (typed, backup) => {
              const message = problemIn(await actions.onSendLink(typed, "reset", backup))
              if (message) return message
              setEmail(typed)
              go("sent")
            }}
          />
          {back("Return to sign in", "log-in")}
        </>
      ),
    }),
    sent: () => ({
      body: (
        <>
          <Title focus={moved}>Check your email</Title>
          <Lead>
            If there is an account for <Strong>{email || "that address"}</Strong>, a link to set a new password is on its way.
          </Lead>
          <Resend label="Send it again" justSent={moved} onResend={() => actions.onSendLink(email, "reset")} />
          {back("Return to sign in", "log-in")}
        </>
      ),
    }),
    "new-password": () => ({
      body: (
        <>
          <Title>Reset your password</Title>
          <NewPasswordForm
            focus={moved}
            email={email}
            onPassword={async (password) => {
              const message = problemIn(await actions.onNewPassword(password))
              if (message) return message
              go("changed", "close")
            }}
          />
        </>
      ),
    }),
    changed: () => ({
      body: (
        <>
          <Title focus={moved}>You have successfully changed your password</Title>
          <Button size="lg" className={cn(primary, "mt-6")} onClick={done}>
            Continue to {appName}
          </Button>
        </>
      ),
    }),
  }

  const { body, foot } = views[view]()
  /* The sign up is a wide sheet over the app on a wide window, and a card like the rest below that. */
  const sheet = view === "sign-up"

  return (
    <div
      data-density="comfortable"
      className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-x-clip bg-page text-[14px] font-[500] leading-5 text-ink", className)}
    >
      <Ribbon />
      {sheet && <Backdrop />}

      <div aria-hidden className="pointer-events-none absolute top-[66px] bottom-0 start-[max(16px,calc(50%-633px))] hidden w-px bg-(--guide) min-[500px]:block md:top-[77px]" />
      <div aria-hidden className="pointer-events-none absolute top-[66px] end-[max(16px,calc(50%-633px))] bottom-0 hidden w-px bg-(--guide) min-[500px]:block md:top-[77px]" />

      <header className={cn("relative flex h-[67px] shrink-0 items-center border-b border-(--guide) md:h-[77px]", sheet && "min-[1025px]:invisible")}>
        <a
          href={homeHref}
          aria-label={appName}
          className={cn(
            "ms-8 flex items-center gap-2 rounded-[4px] text-[24px] leading-7 font-bold tracking-[-0.03em] text-(--strong) min-[500px]:ms-[calc(max(16px,50%-633px)+18px)]",
            focusRing
          )}
        >
          {logo}
          {appName}
        </a>
      </header>

      <main
        className={cn(
          "relative mx-auto flex w-full flex-col min-[500px]:max-md:mt-[calc(8vh-7px)] min-[500px]:max-md:w-[382px] md:max-lg:mt-[max(12px,calc(11vh-58px))] lg:max-[1025px]:mt-[max(8px,calc(11vh-62px))] md:max-[1025px]:w-[max(368px,min(496px,calc(50vw-16px)))]",
          sheet
            ? "min-[1025px]:absolute min-[1025px]:top-[max(24px,calc(50%-371px))] min-[1025px]:start-1/2 min-[1025px]:mt-0 min-[1025px]:w-[960px] min-[1025px]:-translate-x-1/2 rtl:min-[1025px]:translate-x-1/2"
            : "min-[1025px]:mt-[max(16px,calc(18vh-101px))] min-[1025px]:w-[min(540px,calc(50vw-16px))]"
        )}
      >
        <div
          className={cn(
            "flex flex-col min-[500px]:rounded-[12px] min-[500px]:shadow-[0_15px_35px_rgb(48_49_61/0.08),0_5px_15px_rgb(0_0_0/0.12)]",
            sheet && "min-[1025px]:min-h-[736px] min-[1025px]:flex-row min-[1025px]:rounded-[8px] min-[1025px]:bg-card"
          )}
        >
          <div
            className={cn(
              "px-8 pt-[21px] pb-4 min-[500px]:rounded-t-[12px] min-[500px]:bg-card min-[500px]:px-4 min-[500px]:pt-4 max-lg:min-[500px]:pt-3 lg:max-[1025px]:pb-6 min-[1025px]:pt-12 min-[1025px]:pb-11",
              sheet ? "min-[1025px]:w-[480px] min-[1025px]:rounded-s-[8px] min-[1025px]:rounded-se-none min-[1025px]:px-12 min-[1025px]:pt-[47px] min-[1025px]:pb-7" : "min-[1025px]:px-16",
              !foot && "min-[500px]:pb-3 min-[1025px]:pb-9"
            )}
          >
            {/* Keyed by the step, so each one starts clean and comes in from a blur. */}
            <div
              key={view}
              className={cn(moved && "animate-in fade-in-0 blur-in-[6px] duration-250 ease-in-out motion-reduce:animate-none")}
            >
              {body}
            </div>
            {sheet && foot && <p className="mt-[22px] hidden text-center text-[13px] text-ink-2 min-[1025px]:block">{foot}</p>}
          </div>

          {sheet && (
            <aside className="hidden flex-1 py-8 min-[1025px]:block">
              <div className="h-full border-s border-line px-12 pt-8">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="mb-[34px]">
                    <h2 className="leading-[22px] font-semibold text-(--strong)">{benefit.title}</h2>
                    <p className="mt-1 text-ink-2">{benefit.text}</p>
                  </div>
                ))}
              </div>
            </aside>
          )}

          {foot ? (
            /* The last strip of the card is glass, so the colour behind shows through it. */
            <div className={cn("px-8 pb-4 min-[500px]:rounded-b-[12px] min-[500px]:border-[6px] min-[500px]:border-card min-[500px]:p-0", sheet && "min-[1025px]:hidden")}>
              <p className="flex min-h-16 flex-wrap items-center justify-center gap-x-1 rounded-[6px] border border-(--strip-line) bg-(--strip) px-3 py-2 text-center text-[13px] text-ink-2 backdrop-blur-[8px]">
                {foot}
              </p>
            </div>
          ) : (
            <div aria-hidden className="hidden h-3 rounded-b-[12px] bg-card min-[500px]:block" />
          )}
        </div>
      </main>

      <footer className={cn("relative mt-auto flex gap-[19px] px-8 pt-12 pb-[30px] leading-[18px] text-(--strong) min-[500px]:px-[calc(max(16px,50%-633px)+36px)] min-[500px]:pt-[90px]", sheet && "min-[1025px]:invisible")}>
        <span>© {appName}</span>
        <a href={privacyHref} className={cn("rounded-[4px] hover:text-(--link)", focusRing)}>
          Privacy
        </a>
        <a href={termsHref} className={cn("rounded-[4px] hover:text-(--link)", focusRing)}>
          Terms
        </a>
      </footer>
    </div>
  )
}

/* ---- The steps with a form ---- */

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address."
  if (!field.validity.valid || !/@[^@]+\.[^@]+$/.test(field.value)) return "Enter a complete email address."
}

/**
 * The login and the company login are one form. Going between them folds the
 * password and the checkbox away, so the card closes up around what is left.
 */
function LogIn({
  sso,
  focus,
  email,
  onEmail,
  providers,
  actions,
  onForgot,
  onMode,
  onTwoStep,
  remember,
  onRemember,
  onDone,
}: {
  sso: boolean
  focus: boolean
  email: string
  onEmail: (email: string) => void
  providers: Provider[]
  actions: Pick<WaveAuthActions, "onLogIn" | "onSso" | "onProvider">
  remember: boolean
  onRemember: (remember: boolean) => void
  onDone: () => void
  onForgot: () => void
  onMode: (sso: boolean) => void
  onTwoStep: () => void
}) {
  const { pending, error, setError, call } = useCall()
  const [emailError, setEmailError] = React.useState("")
  const [filled, setFilled] = React.useState({ email: email !== "", password: false })
  const [waiting, setWaiting] = React.useState(false)
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const idle = !filled.email || (!sso && !filled.password)

  /* The form is the same element in both, so the field is focused by hand. */
  React.useEffect(() => {
    if (focus) emailField.current?.focus()
  }, [focus, sso])

  const others = providers.flatMap((provider): Provider[] => {
    if (provider === "sso") return !actions.onSso ? [] : sso ? ["email"] : ["sso"]
    return actions.onProvider ? [provider] : []
  })

  return (
    <>
      <Title>Sign in to your account</Title>
      <form
        method="post"
        noValidate
        className="mt-6 max-lg:mt-px"
        onSubmit={async (event) => {
          event.preventDefault()
          const field = emailField.current
          if (pending || waiting || !field) return
          setError("")
          const wrong = checkEmail(field)
          if (wrong) {
            setEmailError(wrong)
            return field.focus()
          }
          onEmail(field.value)
          if (sso) {
            /* It ends on another site, so there is no onDone. */
            if (await call(async () => actions.onSso?.(field.value))) emailField.current?.focus()
            return
          }
          const password = passwordField.current?.value ?? ""
          if (!password) {
            setError("Enter your password.")
            return passwordField.current?.focus()
          }
          const problem = await call(async () => {
            const answer = await actions.onLogIn({ email: field.value, password, remember })
            const message = problemIn(answer)
            if (message) return message
            if (answer && typeof answer === "object" && "twoStep" in answer && answer.twoStep) onTwoStep()
            else onDone()
          })
          if (problem) passwordField.current?.focus()
        }}
      >
        <Field
          ref={emailField}
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={email}
          readOnly={pending}
          error={emailError}
          aria-errormessage={sso && error ? `${id}-problem` : undefined}
          onChange={(event) => {
            setEmailError("")
            setFilled((now) => ({ ...now, email: event.target.value !== "" }))
          }}
          onBlur={(event) => onEmail(event.target.value.trim())}
        />

        <Fold open={!sso}>
          <div className="pt-5 max-lg:pt-4">
            <PasswordField
              ref={passwordField}
              label="Password"
              autoComplete="current-password"
              readOnly={pending}
              invalid={!sso && !!error}
              describedBy={!sso && error ? `${id}-problem` : undefined}
              aside={
                <button type="button" className={link} onClick={onForgot}>
                  Forgot your password?
                </button>
              }
              onChange={(event) => {
                setError("")
                setFilled((now) => ({ ...now, password: event.target.value !== "" }))
              }}
            />
          </div>
        </Fold>

        <Problem id={`${id}-problem`} className="mt-3">
          {error}
        </Problem>

        <Fold open={!sso}>
          <div className="flex items-center gap-2 pt-4">
            <Checkbox
              id={`${id}-remember`}
              checked={remember}
              onCheckedChange={(on) => onRemember(on === true)}
              className="size-3.5 rounded-[4px] border-(--edge) data-[state=checked]:border-brand [&_svg]:size-2.5"
            />
            <label htmlFor={`${id}-remember`} className="text-(--strong)">
              Remember me on this device
            </label>
          </div>
        </Fold>

        <Submit
          pending={pending}
          idle={idle}
          className={cn("transition-[margin,background-color] duration-250 ease-in-out motion-reduce:transition-none", sso ? "mt-5" : "mt-4 max-lg:mt-3.5")}
        >
          {sso ? "Continue with SSO" : "Sign in"}
        </Submit>
      </form>

      {others.length > 0 && (
        <>
          <OrDivider className="mt-[18px] mb-[19px] gap-[9px] text-[12px] leading-3 tracking-[-0.15px] text-(--label)">Or sign in with</OrDivider>
          <Glow>
            {/* SSO and email are steps of this form, so the buttons start fresh after one. */}
            <ProviderButtons
              key={sso ? "sso" : "password"}
              layout="row"
              columns={3}
              providers={others}
              disabled={pending}
              onPendingChange={setWaiting}
              className="[&>div:first-child]:grid-cols-1 [&>div:first-child]:gap-2"
              buttonClassName={cn(secondary, glow, "col-span-1! gap-2 [&>svg]:size-4 [&>svg]:text-brand")}
              onProvider={async (provider) => {
                setError("")
                setEmailError("")
                if (provider === "sso") return onMode(true)
                if (provider === "email") return onMode(false)
                const message = problemIn(await actions.onProvider?.(provider))
                if (message) return message
                onDone()
              }}
            />
          </Glow>
        </>
      )}
    </>
  )
}

/** Six boxes. The code goes off by itself on the last digit. */
function CodeForm({ focus, method, onCode }: { focus: boolean; method: CodeMethod; onCode: (code: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [value, setValue] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function send(code: string) {
    if (code.length < 6) {
      setError("Enter all 6 digits.")
      return input.current?.focus()
    }
    if (await call(() => onCode(code))) {
      setValue("")
      input.current?.focus()
    }
  }

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={(event) => {
        event.preventDefault()
        if (!pending) send(value)
      }}
    >
      <InputOTP
        ref={input}
        maxLength={6}
        value={value}
        readOnly={pending}
        autoFocus={focus}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="^[0-9]*$"
        aria-label={method === "app" ? "Code from your authenticator app" : "Code from the text message"}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-problem` : undefined}
        containerClassName="justify-center has-disabled:opacity-100"
        onChange={(next) => {
          setValue(next)
          if (next) setError("")
        }}
        onComplete={send}
      >
        <InputOTPGroup className="gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <InputOTPSlot
              key={n}
              index={n}
              aria-invalid={error ? true : undefined}
              className="h-14 w-11 rounded-[8px] border-(--edge) font-[inherit] text-[20px] font-semibold text-(--strong) aria-invalid:border-danger data-[active=true]:border-(--strong) data-[active=true]:ring-1 data-[active=true]:ring-(--strong) max-[360px]:w-9"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <Problem id={`${id}-problem`} className="mt-3 justify-center">
        {error}
      </Problem>
      <Submit pending={pending} idle={value.length < 6} className="mt-6">
        Continue
      </Submit>
    </form>
  )
}

function BackupForm({ focus, onCode }: { focus: boolean; onCode: (code: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [value, setValue] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        if (!value.trim()) setError("Enter a backup code.")
        else if (!(await call(() => onCode(value.trim())))) return
        input.current?.focus()
      }}
    >
      <Field
        ref={input}
        label="Backup code"
        name="code"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        autoFocus={focus}
        readOnly={pending}
        value={value}
        error={error}
        onChange={(event) => {
          setValue(event.target.value)
          setError("")
        }}
      />
      <Submit pending={pending} idle={!value} className="mt-6">
        Continue
      </Submit>
    </form>
  )
}

function ResetForm({
  focus,
  email,
  onTyped,
  backupEmail,
  onBackupEmail,
  onReset,
}: {
  focus: boolean
  email: string
  /** Called when they leave the field, so it is there when they come back. */
  onTyped: (email: string) => void
  backupEmail: string
  onBackupEmail: (email: string) => void
  onReset: (email: string, backup?: string) => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const [emailError, setEmailError] = React.useState("")
  const [backupError, setBackupError] = React.useState("")
  const [filled, setFilled] = React.useState(email !== "")
  const field = React.useRef<HTMLInputElement>(null)
  const backup = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !field.current || !backup.current) return
        const wrong = checkEmail(field.current)
        if (wrong) {
          setEmailError(wrong)
          return field.current.focus()
        }
        backup.current.value = backup.current.value.trim()
        if (backup.current.value && !backup.current.validity.valid) {
          setBackupError("Enter a complete email address, or leave this empty.")
          return backup.current.focus()
        }
        await call(() => onReset(field.current?.value ?? "", backup.current?.value || undefined))
      }}
    >
      <Field
        ref={field}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        defaultValue={email}
        autoFocus={focus}
        readOnly={pending}
        error={emailError}
        onChange={(event) => {
          setEmailError("")
          setError("")
          setFilled(event.target.value !== "")
        }}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <div className="mt-6">
        <Field
          ref={backup}
          label="Backup email (optional)"
          name="backup-email"
          type="email"
          autoComplete="off"
          readOnly={pending}
          error={backupError}
          aria-describedby="wave-backup-help"
          defaultValue={backupEmail}
          onChange={() => setBackupError("")}
          onBlur={(event) => onBackupEmail(event.target.value.trim())}
        />
      </div>
      <p id="wave-backup-help" className="mt-6 leading-[18px] text-ink-2">
        If your account has a backup email, enter it to get the link at both addresses.
      </p>
      <Problem className="mt-3">{error}</Problem>
      <Submit pending={pending} idle={!filled} className="mt-6">
        Continue
      </Submit>
    </form>
  )
}

/** How good a password looks, 1 to 3. A guess for the person typing, not a rule. */
function strength(password: string) {
  if (password.length < MIN_PASSWORD) return 1
  const kinds = [/\p{Ll}/u, /\p{Lu}/u, /\d/, /[^\p{L}\d]/u].filter((kind) => kind.test(password)).length
  return password.length >= 12 && kinds >= 3 ? 3 : 2
}

const STRENGTH = ["Too short", "Good", "Strong"]

/** A new password, with a line under it that fills as it gets better. */
function StrongPassword({ password, ...props }: { password: string } & React.ComponentProps<typeof PasswordField>) {
  const score = password ? strength(password) : 0

  return (
    <div>
      <PasswordField
        {...props}
        aside={
          score > 0 && (
            <span role="status" className={cn("text-[12px] font-semibold", score === 1 ? "text-ink-3" : "text-(--ok)")}>
              {STRENGTH[score - 1]}
            </span>
          )
        }
      />
      <div aria-hidden className={cn("grid grid-cols-3 gap-1 overflow-hidden transition-[height,margin] duration-250 ease-in-out motion-reduce:transition-none", score ? "mt-2 h-0.5" : "mt-0 h-0")}>
        {[1, 2, 3].map((n) => (
          <span key={n} className="bg-(--line)">
            <span
              className={cn(
                "block h-full origin-left transition-transform duration-250 ease-in-out motion-reduce:transition-none",
                score === 1 ? "bg-(--ink-3)" : "bg-(--ok)",
                score >= n ? "scale-x-100" : "scale-x-0"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  )
}

function SignUp({
  appName,
  focus,
  email,
  countries,
  person,
  onTyped,
  onSignUp,
  onProvider,
}: {
  appName: string
  focus: boolean
  email: string
  countries: string[]
  person: { name: string; country: string; updates: boolean }
  /** Called when they leave a field, so it is there when they come back. */
  onTyped: (email: string, person: { name: string; country: string; updates: boolean }) => void
  onSignUp: (account: NewAccount) => Answer
  onProvider?: (provider: Provider) => Answer
}) {
  const { pending, error, call } = useCall()
  const [wrong, setWrong] = React.useState<{ email?: string; name?: string; password?: string }>({})
  const [filled, setFilled] = React.useState({ email: email !== "", name: person.name !== "" })
  const [password, setPassword] = React.useState("")
  /* Google is working, so the form waits. */
  const [away, setAway] = React.useState(false)
  const [updates, setUpdates] = React.useState(person.updates)
  const emailField = React.useRef<HTMLInputElement>(null)
  const nameField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const country = React.useRef<HTMLSelectElement>(null)
  const id = React.useId()

  const google = onProvider && (
    <>
      <Glow>
        <ProviderButtons
          layout="row"
          providers={["google"]}
          onProvider={onProvider}
          disabled={pending}
          onPendingChange={setAway}
          className="[&>div:first-child]:grid-cols-1"
          buttonClassName={cn(secondary, glow, "col-span-1! [&>svg]:size-4")}
        />
      </Glow>
    </>
  )

  return (
    <>
      <Title className="min-[1025px]:text-[26px] min-[1025px]:font-semibold">Create your {appName} account</Title>
      <form
        method="post"
        noValidate
        className="mt-5"
        onBlur={() =>
          onTyped(emailField.current?.value.trim() ?? "", { name: nameField.current?.value ?? "", country: country.current?.value ?? "", updates })
        }
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || away || !emailField.current || !nameField.current) return
          const name = nameField.current.value.trim()
          const next = {
            email: checkEmail(emailField.current),
            name: name ? undefined : "Enter your name.",
            password: password.length < MIN_PASSWORD ? `Use at least ${MIN_PASSWORD} characters.` : undefined,
          }
          setWrong(next)
          const first = next.email ? emailField : next.name ? nameField : next.password ? passwordField : null
          if (first) return first.current?.focus()
          await call(() =>
            onSignUp({ email: emailField.current?.value ?? "", name, password, country: country.current?.value ?? "", updates })
          )
        }}
      >
        <div className="flex flex-col gap-3">
          <Field
            tight
            ref={emailField}
            label="Email"
            name="email"
            type="email"
            autoComplete="username"
            defaultValue={email}
            autoFocus={focus}
            readOnly={pending}
            error={wrong.email}
            onChange={(event) => {
              setWrong((now) => ({ ...now, email: undefined }))
              setFilled((now) => ({ ...now, email: event.target.value !== "" }))
            }}
          />
          <Field
            tight
            ref={nameField}
            label="Full name"
            name="name"
            autoComplete="name"
            defaultValue={person.name}
            readOnly={pending}
            error={wrong.name}
            onChange={(event) => {
              setWrong((now) => ({ ...now, name: undefined }))
              setFilled((now) => ({ ...now, name: event.target.value !== "" }))
            }}
          />
          <StrongPassword
            tight
            ref={passwordField}
            label="Password"
            autoComplete="new-password"
            password={password}
            readOnly={pending}
            error={wrong.password}
            onChange={(event) => {
              setWrong((now) => ({ ...now, password: undefined }))
              setPassword(event.target.value)
            }}
          />
          <div className="mt-0.5">
            <label htmlFor={`${id}-country`} className="block text-(--strong)">
              Country
            </label>
            <div className="relative mt-1.5">
              <select
                ref={country}
                id={`${id}-country`}
                name="country"
                autoComplete="country-name"
                defaultValue={person.country}
                className="h-[46px] w-full cursor-pointer appearance-none rounded-[6px] border border-(--edge) bg-field pe-10 ps-3 text-base text-ink outline-none focus-visible:border-(--focus) focus-visible:outline-hidden focus-visible:shadow-[0_0_0_3px_var(--halo)] md:text-[14px]"
              >
                {countries.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              <ChevronsUpDownIcon play="none" className="pointer-events-none absolute top-1/2 end-4 size-3.5 -translate-y-1/2" />
            </div>
          </div>
        </div>
        <div className="mt-[18px] flex gap-2">
          <Checkbox
            id={`${id}-updates`}
            checked={updates}
            onCheckedChange={(on) => setUpdates(on === true)}
            className="mt-[3px] size-3.5 rounded-[4px] border-(--edge) data-[state=checked]:border-brand [&_svg]:size-2.5"
          />
          <label htmlFor={`${id}-updates`} className="text-ink">
            Email me news about product changes and events from {appName}. I can stop these at any time.
          </label>
        </div>
        <Problem className="mt-3">{error}</Problem>
        <Submit pending={pending} idle={away || !filled.email || !filled.name || !password} className="mt-3.5 min-[1025px]:h-[38px]">
          Create account
        </Submit>
      </form>
      {google && (
        <>
          <OrDivider className="mt-[18px] mb-[18px] gap-[9px] text-[12px] leading-3 tracking-[-0.15px] text-(--label)">Or sign up with</OrDivider>
          {google}
        </>
      )}
    </>
  )
}

function NewPasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const [again, setAgain] = React.useState("")
  const [mismatch, setMismatch] = React.useState("")
  const first = React.useRef<HTMLInputElement>(null)
  const second = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-[17px]"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        if (password.length < MIN_PASSWORD) {
          setError(`Use at least ${MIN_PASSWORD} characters.`)
          return first.current?.focus()
        }
        if (again !== password) {
          setMismatch("The two passwords are not the same.")
          return second.current?.focus()
        }
        if (await call(() => onPassword(password))) first.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <StrongPassword
        ref={first}
        label="New password"
        autoComplete="new-password"
        autoFocus={focus}
        password={password}
        readOnly={pending}
        error={error}
        aria-describedby="wave-password-help"
        onChange={(event) => {
          setPassword(event.target.value)
          setError("")
        }}
      />
      <p id="wave-password-help" className="mt-3 text-[12px] leading-5 text-ink-3">
        Use at least {MIN_PASSWORD} characters. Longer is better.
      </p>
      <div className="mt-[26px]">
        <PasswordField
          ref={second}
          label="Confirm your password"
          autoComplete="new-password"
          readOnly={pending}
          error={mismatch}
          onChange={(event) => {
            setAgain(event.target.value)
            setMismatch("")
          }}
        />
      </div>
      <Submit pending={pending} idle={!password || !again} className="mt-16">
        Continue
      </Submit>
    </form>
  )
}

/** A second button that counts down after it has sent something. */
function Resend({
  label,
  justSent,
  onResend,
  before,
  plain = false,
}: {
  label: string
  /** Starts the wait at once, when the step opened because something was sent. */
  justSent: boolean
  onResend: () => Answer
  before?: React.ReactNode
  plain?: boolean
}) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  const text = left ? `${label} in ${left}s` : label

  return (
    <div className={cn("grid gap-2", plain ? "mt-4 justify-items-center" : "mt-6")}>
      {before}
      {plain ? (
        <button type="button" className={cn(link, "tabular-nums aria-disabled:cursor-default aria-disabled:text-ink-3")} aria-disabled={off} onClick={send}>
          {pending ? "Sending" : text}
        </button>
      ) : (
        <Button
          variant="outline"
          size="lg"
          className={cn(secondary, "border-(--line) tabular-nums aria-disabled:text-ink-3 aria-disabled:opacity-100")}
          aria-disabled={off}
          onClick={send}
        >
          {pending && <Spinner />}
          {text}
        </Button>
      )}
      <span role="status" className="sr-only">
        {sent && "Sent"}
      </span>
      <Problem>{error}</Problem>
    </div>
  )
}

/** The ways to do the second step, each a button. */
function Ways({ ways }: { ways: { label: string; icon: React.ReactNode; run: () => Answer }[] }) {
  const { pending, error, call } = useCall()
  const [picked, setPicked] = React.useState("")

  return (
    <div className="mt-6">
      <Glow>
        <div className="grid gap-2">
          {ways.map((way) => (
            <Button
              key={way.label}
              variant="outline"
              size="lg"
              className={cn(secondary, glow, "gap-2 aria-disabled:pointer-events-none")}
              /* The pressed one is not `disabled`, which would drop the focus. */
              disabled={pending && picked !== way.label}
              aria-disabled={pending}
              onClick={() => {
                if (pending) return
                setPicked(way.label)
                call(way.run)
              }}
            >
              <span className="text-brand">{pending && picked === way.label ? <Spinner /> : way.icon}</span>
              {way.label}
            </Button>
          ))}
        </div>
      </Glow>
      <Problem className="mt-3 justify-center">{error}</Problem>
    </div>
  )
}

/* ---- The parts ---- */

/** Lights the edges of the buttons inside it near the pointer. */
function Glow({ children }: { children: React.ReactNode }) {
  return (
    <div
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return
        for (const button of event.currentTarget.querySelectorAll("button")) {
          const box = button.getBoundingClientRect()
          button.style.setProperty("--x", `${event.clientX - box.left}px`)
          button.style.setProperty("--y", `${event.clientY - box.top}px`)
        }
      }}
      onPointerLeave={(event) => {
        for (const button of event.currentTarget.querySelectorAll("button")) button.style.removeProperty("--x")
      }}
    >
      {children}
    </div>
  )
}

/** The heading of a step. With `focus` it takes focus, on a step with no field to start in. */
function Title({ children, focus = false, className }: { children: React.ReactNode; focus?: boolean; className?: string }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <h1 ref={heading} tabIndex={-1} className={cn("text-[22px] leading-9 font-[560] tracking-[-0.6px] text-ink outline-none max-lg:text-[20px] max-lg:tracking-[-0.5px]", className)}>
      {children}
    </h1>
  )
}

function Lead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mt-2 leading-[18px] text-ink-2", className)}>{children}</p>
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold break-all text-(--strong)">{children}</span>
}

/** A section that opens and closes, and blurs as it goes. */
function Fold({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity,filter] duration-250 ease-in-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0 blur-[6px]"
      )}
    >
      {/* The room round it keeps a focus ring from being cut off. */}
      <div className="-mx-1 -mb-1 min-h-0 overflow-hidden px-1 pb-1">{children}</div>
    </div>
  )
}

const fieldClass =
  "block h-11 w-full min-w-0 appearance-none rounded-[6px] border border-(--edge) bg-field px-3 text-base text-(--strong) outline-none transition-[box-shadow,border-color] duration-240 read-only:bg-fill read-only:text-ink-3 focus-visible:border-(--focus) focus-visible:outline-hidden focus-visible:shadow-[0_0_0_3px_var(--halo)] aria-invalid:border-danger autofill:shadow-[inset_0_0_0_40px_var(--field)] autofill:[-webkit-text-fill-color:var(--strong)]"

function Field({
  label,
  aside,
  error,
  invalid,
  describedBy,
  end,
  tight = false,
  className,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  /** At the end of the label's line. */
  aside?: React.ReactNode
  error?: string
  /** Wrong, with the message somewhere else. */
  invalid?: boolean
  describedBy?: string
  /** A button inside the field, at the end. */
  end?: React.ReactNode
  /** Closer to its label and a little taller, as the sign up has them. */
  tight?: boolean
}) {
  const id = React.useId()

  return (
    <div>
      <div className="flex min-h-5 flex-wrap items-center justify-between gap-x-3">
        <label htmlFor={id} className="text-(--label)">
          {label}
        </label>
        {aside}
      </div>
      <div className={cn("relative", tight ? "mt-1.5" : "mt-3 max-lg:mt-0.5")}>
        <input
          id={id}
          aria-invalid={error || invalid ? true : undefined}
          className={cn(fieldClass, tight ? "h-[46px]" : "max-lg:h-[46px]", end && "pe-12", className)}
          {...props}
          aria-describedby={error ? `${id}-error` : (describedBy ?? props["aria-describedby"])}
        />
        {end}
      </div>
      <Problem id={`${id}-error`} className="mt-3">
        {error}
      </Problem>
    </div>
  )
}

/** A password field. The button that shows it comes in once there is something to show. */
function PasswordField({ onChange, ...props }: Omit<React.ComponentProps<typeof Field>, "end" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)
  const [some, setSome] = React.useState(false)

  return (
    <Field
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      onChange={(event) => {
        setSome(event.target.value !== "")
        onChange?.(event)
      }}
      end={
        some && (
          <button
            type="button"
            className={cn("absolute top-1.5 end-3 grid size-8 cursor-pointer place-items-center rounded-[4px] text-ink animate-in fade-in-0 duration-150 ease-out", focusRing)}
            aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )
      }
      {...props}
    />
  )
}

/** The main button. It is pale while the form is empty, and still says what is missing when pressed. */
function Submit({ pending, idle, className, children }: { pending: boolean; idle: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      size="lg"
      aria-disabled={idle || pending}
      className={cn(primary, (idle || pending) && "bg-(--idle) text-(--idle-ink) hover:bg-(--idle)", pending && "pointer-events-none", className)}
    >
      {pending ? <Spinner label="Checking" className="animate-[spin_700ms_linear_infinite]" /> : children}
    </Button>
  )
}

function Problem({ children, id, className }: { children?: React.ReactNode; id?: string; className?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("flex items-start gap-2 leading-5 text-danger", className)}>
      <CircleAlertIcon play="none" className="mt-[3px] size-3.5 shrink-0" />
      {children}
    </p>
  )
}

/** A plain drawing of an app, blurred, behind the sign up sheet. There is nothing in it to read. */
function Backdrop() {
  const bar = "absolute rounded-[4px] bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]"

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden bg-page min-[1025px]:block">
      <div className="absolute inset-0 blur-[5px]">
        <div className="absolute inset-y-0 start-0 w-60 border-e border-line" />
        <div className={cn(bar, "top-5 start-6 h-6 w-36")} />
        {[90, 120, 150, 180, 210, 300, 330, 360, 390].map((top, n) => (
          <div key={top} className={cn(bar, "start-6 h-3")} style={{ top, width: 70 + ((n * 37) % 60) }} />
        ))}
        <div className={cn(bar, "top-4 start-72 h-8 w-[560px] opacity-50")} />
        <div className={cn(bar, "top-24 start-72 h-7 w-32")} />
        <div className={cn(bar, "top-[198px] start-72 h-6 w-24")} />
        <div className={cn(bar, "top-[198px] start-[410px] h-6 w-20")} />
        <svg className="absolute top-[280px] start-72 h-24 w-[720px] text-brand opacity-60" viewBox="0 0 720 96" fill="none" preserveAspectRatio="none">
          <path d="M0 80 120 78 180 52 300 54 360 76 440 40 520 44 620 12 720 8" stroke="currentColor" strokeWidth="3" />
        </svg>
        <div className={cn(bar, "top-[440px] start-72 h-7 w-44")} />
        {[0, 1, 2].map((n) => (
          <div key={n} className="absolute top-[510px] h-80 w-[330px] rounded-[8px] border border-line" style={{ insetInlineStart: 280 + n * 394 }}>
            <div className={cn(bar, "top-4 start-4 h-4 w-28")} />
            <div className="absolute top-12 end-4 start-4 h-4 rounded-[4px] bg-brand opacity-40" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-(--veil)" />
    </div>
  )
}

/* ---- The ribbon ---- */

/*
 * Five sheets of colour, drawn in a box of 1440 by 900 and stretched to the
 * window. Each curve is where it is across the box at seven heights, from the
 * top to the bottom. Change the shape here.
 */
const CURVES = {
  left: [288, 388, 498, 628, 796, 1052, 1246],
  fold: [592, 668, 738, 885, 1090, 1215, 1280],
  crest: [868, 955, 1045, 1150, 1208, 1255, 1288],
  inner: [894, 988, 1074, 1168, 1234, 1274, 1310],
  outer: [1081, 1156, 1224, 1276, 1296, 1312, 1325],
  right: [1081, 1167, 1241, 1298, 1345, 1420, 1505],
}

/*
 * How far the two outside edges swing, at seven heights. Each edge is two slow
 * waves that travel down the ribbon: how wide, and where in the turn each
 * height is, in degrees. The curves between them swing with a mix of both.
 */
const SWING = {
  left: [
    { size: [44, 37, 26, 19, 11, 8, 13], turn: [164, 126, 73, 30, 2, -40, -8] },
    { size: [23, 26, 30, 37, 48, 49, 14], turn: [-98, -141, -223, -285, -336, -428, -502] },
  ],
  right: [
    { size: [12, 7, 10, 13, 9, 10, 12], turn: [-65, -121, -218, -243, -238, -310, -395] },
    { size: [49, 42, 34, 26, 10, 10, 12], turn: [30, -9, -62, -100, -137, -250, -329] },
  ],
}
/** How long each wave takes to come round, in seconds. */
const PERIODS = [17.5, 14.25]

/*
 * The sheets, back to front. `from` and `to` are the curves it lies between and
 * how much of the right edge's swing each one takes. `colors` has a row for
 * each of the seven heights and five colours across. `strands` is how strong
 * the fine lines are and `lines` how many there are across. `soft` is how far
 * each side fades, in pixels.
 */
type Curve = keyof typeof CURVES
const SHEETS: { from: [Curve, number]; to: [Curve, number]; soft: [number, number]; strands: number; lines: number; colors: string[] }[] = [
  {
    from: ["outer", 1],
    to: ["right", 1],
    soft: [2, 12],
    strands: 0.05,
    lines: 40,
    colors: [
      "f4a9d6 f4a9d6 f4a9d6 f4a9d6 f4a9d6",
      "f27ab8 f27fba f385be f385be f385be",
      "ff74b8 ff86b0 ff90a8 ff90a0 ff90a0",
      "ff62b8 ff74b0 ff88a0 ff9092 ff9490",
      "ff62bc ff70ae ff8e90 ff9a92 ffa094",
      "b462d4 d86cc4 ff8592 ff8a90 ff8e8e",
      "8a5cee 9560e8 e878b0 ff8d88 ff9182",
    ],
  },
  {
    from: ["inner", 0.9],
    to: ["outer", 1],
    soft: [1, 3],
    strands: 0.05,
    lines: 60,
    colors: [
      "ff5038 fb5652 f55e70 ed659a ea6cae",
      "ff5e4a fd6460 f76b78 f1759e ef74aa",
      "ff8064 fe8176 fa858e f481a6 f481b4",
      "ffa674 ff9d86 fb9fa6 fa8ea8 fa91b4",
      "ffb67a ffb292 ffaba8 ff9d9a ffa0a2",
      "ffb874 ffba92 ffae8a ffa982 fba894",
      "ffb574 ffb676 f0ad8a d499ac b47ed0",
    ],
  },
  {
    from: ["left", 0],
    to: ["fold", 0.72],
    soft: [13, 2],
    strands: 0.06,
    lines: 120,
    colors: [
      "eef8ff d4ebff bcdcff b4d6ff c8cfea",
      "e4f2ff c9e6ff bfd8ff c5c5f5 e2b9d8",
      "d2e9ff c3deff c3d4ff d0c2fd f4aedc",
      "bcc9ff b6bcff bdb5fe d2a5f6 fdaae6",
      "c4a2fb d697f3 ee90ed ff89e8 ff8ae6",
      "ff8aea ff85e5 ff85e5 ff85e4 ff80d8",
      "ffc4f2 ff95e9 ff81e3 ff81e1 ff7ad0",
    ],
  },
  {
    from: ["fold", 0.72],
    to: ["crest", 0.82],
    soft: [3, 1.5],
    strands: 0.13,
    lines: 105,
    colors: [
      "d8d2d2 ffb840 ffa012 ff9008 ff8406",
      "f4b47c ffa41c ff980e ff920c ff860a",
      "ffa25c ff9812 ff9c14 ff9012 ff9c14",
      "ff9444 ff8e1e ff8a1c ff8a1e ff9410",
      "ff6a74 ff6c4c ff6a40 ff6a3a ff7a34",
      "ff6ab8 ff5e90 ff5878 ff6a58 ff8438",
      "ff8ac2 ff8fb0 ff9998 ff9f88 ffa678",
    ],
  },
  {
    from: ["crest", 0.82],
    to: ["inner", 0.9],
    soft: [1.5, 1.5],
    strands: 0.03,
    lines: 14,
    colors: [
      "ff7a18 ff6e20 ff6428 ff5c30 ff5438",
      "ff8418 ff7c1e ff7628 ff6e34 ff6840",
      "ff9a1c ff9428 ff903c ff8a48 ff8450",
      "ffa80c ffa40c ffa418 ffa038 ff9c54",
      "ff9820 ff9a24 ffa040 ffaa60 ffb07c",
      "ff9440 ff9844 ffa658 ffb470 ffb284",
      "ff9c48 ffa85c ffbe84 ffb88a ffac78",
    ],
  },
]

/** The value at a height between 0 and 1, smooth through the points it is given at. */
function at(points: number[], v: number) {
  const s = Math.min(Math.max(v, 0), 1) * (points.length - 1)
  const i = Math.min(Math.floor(s), points.length - 2)
  const f = s - i
  const p0 = points[i - 1] ?? 2 * points[i] - points[i + 1]
  const p1 = points[i]
  const p2 = points[i + 1]
  const p3 = points[i + 2] ?? 2 * p2 - p1
  const slope = v < 0 ? (p2 - p1) * (points.length - 1) * v : v > 1 ? (p2 - p1) * (points.length - 1) * (v - 1) : 0
  return (
    p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))) + slope
  )
}

function swing(side: keyof typeof SWING, v: number, seconds: number) {
  return SWING[side].reduce((sum, wave, n) => {
    const size = at(wave.size, Math.min(Math.max(v, 0), 1))
    const turn = at(wave.turn, Math.min(Math.max(v, 0), 1))
    return sum + size * Math.sin((seconds / PERIODS[n]) * Math.PI * 2 + (turn * Math.PI) / 180)
  }, 0)
}

/** Where an edge of a sheet is, in the 1440 by 900 box. */
function edge([curve, share]: [Curve, number], v: number, seconds: number) {
  return at(CURVES[curve], v) + swing("left", v, seconds) * (1 - share) + swing("right", v, seconds) * share
}

const VERTEX = `
attribute vec2 place;
attribute vec3 spot;
varying vec3 vSpot;
varying float vAcross;
uniform vec2 size;
void main() {
  vSpot = spot;
  vAcross = place.x;
  gl_Position = vec4(place.x / size.x * 2.0 - 1.0, 1.0 - place.y / size.y * 2.0, 0.0, 1.0);
}`

/* vSpot is the two sides of the sheet at this height, in pixels, and how far down the box it is. */
const FRAGMENT = `
precision highp float;
varying vec3 vSpot;
varying float vAcross;
uniform sampler2D paint;
uniform float sheet;
uniform float strands;
uniform float lines;
uniform vec2 soft;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1137));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
float bump(float x, float w) {
  float d = x / w;
  return exp(-d * d);
}

void main() {
  /* Worked out here, not at the corners, or the lines would zigzag from row to row. */
  float width = vSpot.y - vSpot.x, v = vSpot.z;
  float left = vAcross - vSpot.x, right = vSpot.y - vAcross;
  float u = left / width;
  vec3 color = texture2D(paint, vec2((0.5 + u * 4.0) / 5.0, (sheet * 7.0 + 0.5 + clamp(v, 0.0, 1.0) * 6.0) / 35.0)).rgb;

  /* Fine lines that follow the sheet, leaning a little across it. */
  float q = u * lines - v * lines * 0.28 + sin(v * 3.0 + time * 0.21) * 0.6;
  float run = v * 5.0 - time * 0.09;
  float silk = (noise(vec2(q, run)) - 0.5) + (noise(vec2(q * 0.37 + 11.0, run * 0.6)) - 0.5) * 0.9;
  float warm = clamp((color.r - color.b) * 1.3, 0.0, 1.0);
  float shown = smoothstep(0.02, 0.3, v) * (0.55 + 0.45 * noise(vec2(u * 7.0, v * 2.0 - time * 0.05)));
  color += silk * strands * shown * mix(vec3(0.55, 0.55, 0.4), vec3(0.25, 1.15, 0.1), warm);

  if (sheet == 3.0) {
    color = mix(color, vec3(1.0, 0.95, 0.98), bump(left - 3.0, 3.5) * bump(v - 0.46, 0.17));
    color = mix(color, vec3(1.0, 0.88, 0.16), bump(right - 6.0, 4.5) * bump(v - 0.42, 0.11));
  }
  if (sheet == 2.0) color = mix(color, vec3(1.0, 0.82, 0.98), bump(right - 9.0, 8.0) * bump(v - 0.5, 0.2) * 0.8);
  if (sheet == 1.0) {
    color = mix(color, vec3(1.0, 0.84, 0.8), bump((u - 0.56) * width, 7.0) * smoothstep(0.25, 0.6, v) * 0.45);
    color = mix(color, vec3(1.0, 0.27, 0.2), bump(left - 7.0, 7.0) * (1.0 - smoothstep(0.15, 0.55, v)) * 0.55);
  }
  if (sheet == 4.0) {
    /* The fold: a lit middle and a fine pale line down its far side. */
    color = mix(color, vec3(1.0, 0.82, 0.62), bump(u - 0.62, 0.2) * smoothstep(0.55, 0.9, v) * 0.5);
    color = mix(color, vec3(1.0, 0.76, 0.1), bump(left - 5.0, 6.0) * bump(v - 0.5, 0.18) * 0.8);
    color = mix(color, vec3(1.0, 0.88, 0.82), bump(right - 3.0, 2.0) * smoothstep(0.3, 0.7, v) * 0.55);
  }

  color += (hash(gl_FragCoord.xy) - 0.5) * 0.02;

  float alpha = smoothstep(0.0, soft.x, left) * smoothstep(0.0, soft.y, right);
  if (sheet == 0.0) alpha *= smoothstep(0.46, 0.58, v) + (1.0 - smoothstep(0.2, 0.4, v));
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
}`

const ROWS = 72

/** Draws the ribbon on the canvas. Answers how to stop it, or nothing when there is no WebGL. */
function weave(canvas: HTMLCanvasElement, onDrawn: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" })
  if (!gl) return

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!program || !shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    /* The program keeps it for as long as it needs it. */
    gl.deleteShader(shader)
  }
  if (!program) return
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)

  const colors = new Uint8Array(SHEETS.flatMap((sheet) => sheet.colors.flatMap((row) => row.split(" ").flatMap((hex) => [0, 2, 4].map((n) => parseInt(hex.slice(n, n + 2), 16))))))
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 5, SHEETS.length * 7, 0, gl.RGB, gl.UNSIGNED_BYTE, colors)
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR)

  /* Two corners to a row, and five numbers to a corner. */
  const mesh = new Float32Array((ROWS + 1) * 2 * 5)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  const place = gl.getAttribLocation(program, "place")
  const spot = gl.getAttribLocation(program, "spot")
  gl.enableVertexAttribArray(place)
  gl.enableVertexAttribArray(spot)
  gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 20, 0)
  gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, 20, 8)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const uniforms = { size: uniform("size"), sheet: uniform("sheet"), strands: uniform("strands"), lines: uniform("lines"), soft: uniform("soft"), time: uniform("time") }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)")
  let width = 0
  let height = 0
  let frame = 0
  let seen = true
  let drawn = false
  let last = 0

  function draw(now: number) {
    if (!gl || !width || !height) return
    const seconds = still.matches ? 0 : now / 1000
    /* A narrow window keeps the slope, moves the ribbon right and gathers it up. */
    const wide = width >= 1112
    const across = wide ? width / 1440 : height / 960
    const shift = wide ? 0 : width * 0.42 - 301 * across
    const gather = wide ? 1 : 0.6

    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uniforms.time, seconds)
    SHEETS.forEach((sheet, n) => {
      for (let row = 0; row <= ROWS; row++) {
        const v = (row / ROWS) * 1.04 - 0.02
        const left = edge(["left", 0], v, seconds)
        const place = (side: [Curve, number]) => shift + (left + (edge(side, v, seconds) - left) * gather) * across
        const from = place(sheet.from)
        const to = Math.max(from + 0.5, place(sheet.to))
        /* A little under the next sheet, so nothing shows between them. */
        const end = to + (n === 0 ? 0 : 3)
        mesh.set([from, v * height, from, end, v, end, v * height, from, end, v], row * 10)
      }
      gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.DYNAMIC_DRAW)
      gl.uniform1f(uniforms.sheet, n)
      gl.uniform1f(uniforms.strands, sheet.strands)
      gl.uniform1f(uniforms.lines, sheet.lines)
      gl.uniform2f(uniforms.soft, sheet.soft[0], sheet.soft[1])
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (ROWS + 1) * 2)
    })
    if (!drawn) {
      drawn = true
      onDrawn()
    }
  }

  function loop(now: number) {
    /* The waves take many seconds, so half the frames of a screen are enough. */
    if (now - last > 30) {
      last = now
      draw(now)
    }
    if (!still.matches) frame = requestAnimationFrame(loop)
  }

  /* Runs only while it can be seen, and holds one frame for less motion. */
  function run() {
    cancelAnimationFrame(frame)
    if (!seen || document.hidden || !width) return
    frame = requestAnimationFrame(still.matches ? draw : loop)
  }

  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width
    height = entry.contentRect.height
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uniforms.size, width, height)
    draw(performance.now())
    run()
  })
  resize.observe(canvas)
  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    run()
  })
  watch.observe(canvas)
  document.addEventListener("visibilitychange", run)
  still.addEventListener("change", run)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    watch.disconnect()
    document.removeEventListener("visibilitychange", run)
    still.removeEventListener("change", run)
    gl.deleteBuffer(buffer)
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
  }
}

/* The same shape standing still, for before the canvas has drawn and for a browser with no WebGL. */
const HEIGHTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const STILL = SHEETS.map((sheet) => {
  const points = (side: [Curve, number]) => HEIGHTS.map((n) => `${at(CURVES[side[0]], n / 12).toFixed(1)} ${n * 75}`)
  return {
    d: `M${points(sheet.from).join("L")}L${points(sheet.to).reverse().join("L")}Z`,
    stops: sheet.colors.map((row) => `#${row.split(" ")[2]}`),
  }
})

/** The wide band of colour behind the card. It is decoration, and it is left out on a phone. */
function Ribbon() {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const [drawn, setDrawn] = React.useState(false)
  const id = React.useId()

  React.useEffect(() => {
    const node = canvas.current
    if (!node) return
    let stop = weave(node, () => setDrawn(true))
    const lost = (event: Event) => {
      event.preventDefault()
      setDrawn(false)
    }
    const restored = () => {
      stop?.()
      stop = weave(node, () => setDrawn(true))
    }
    node.addEventListener("webglcontextlost", lost)
    node.addEventListener("webglcontextrestored", restored)
    return () => {
      node.removeEventListener("webglcontextlost", lost)
      node.removeEventListener("webglcontextrestored", restored)
      stop?.()
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden min-[500px]:block">
      {!drawn && (
        <svg className="absolute inset-0 size-full" viewBox="0 0 1440 900" preserveAspectRatio="none">
          {STILL.map((sheet, n) => (
            <React.Fragment key={n}>
              <linearGradient id={`${id}-${n}`} x1="0" y1="0" x2="0" y2="1">
                {sheet.stops.map((color, stop) => (
                  <stop key={stop} offset={stop / 6} stopColor={color} />
                ))}
              </linearGradient>
              <path d={sheet.d} fill={`url(#${id}-${n})`} />
            </React.Fragment>
          ))}
        </svg>
      )}
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  )
}

export { WaveAuthScreen, type Benefit, type CodeMethod, type LinkReason, type NewAccount, type WaveAuthActions, type WaveAuthStep }
