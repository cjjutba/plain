"use client"

import "@fontsource-variable/figtree"
import "@fontsource-variable/inter"
import "@fontsource-variable/source-serif-4/opsz.css"
import "@fontsource-variable/source-serif-4/opsz-italic.css"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

/*
 * The way in to a tool people use all day. Log in, sign up and the first set up
 * are a white card over the app itself, blurred and dimmed. The password, the
 * codes and a new password are a second kind of page: a plain card on a warm
 * page with wide curved bands.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours and the fonts
 * here. --sand is the soft button, --pale the main button before it is ready,
 * --band the lines behind the second page.
 */
const look = [
  "font-['Figtree_Variable',system-ui,sans-serif] tracking-[0.005em]",
  "[--page:#faf9f7] [--surface:#ffffff] [--field:#ffffff] [--hover:#f4e7dd]",
  "[--ink:#211217] [--ink-2:#755760] [--ink-3:#755760] [--line:#a98a90] [--line-soft:#f4e7dd]",
  "[--brand:#4c2934] [--brand-ink:#ffffff] [--brand-hover:#28030f] [--brand-press:#211217]",
  "[--sand:#f4e7dd] [--sand-hover:#f0dfd1] [--sand-press:#ecd7c6] [--pale:#eadde1]",
  "[--danger:#c4262c] [--danger-ink:var(--danger)] [--focus:var(--halo)] [--link:#1a55c0] [--halo:#2255c3] [--band:#f5ede8] [--quiet:#f5f5f5] [--edge:#8c8c8c] [--overlay:rgb(0_0_0/0.5)]",
  "dark:[--page:#171213] dark:[--surface:#221a1c] dark:[--field:#1c1517] dark:[--hover:#3a2b2e]",
  "dark:[--ink:#f7efec] dark:[--ink-2:#c9b1b6] dark:[--ink-3:#b49ca2] dark:[--line:#7d666b] dark:[--line-soft:#3a2d30]",
  "dark:[--brand:#f2dbe1] dark:[--brand-ink:#2b0d17] dark:[--brand-hover:#fff0f3] dark:[--brand-press:#e3c3cb]",
  "dark:[--sand:#382a2c] dark:[--sand-hover:#443336] dark:[--sand-press:#4f3c3f] dark:[--pale:#3d2c30]",
  "dark:[--danger:#ff9094] dark:[--link:#a3c0ff] dark:[--halo:#8fb0ff] dark:[--band:#221b1c] dark:[--quiet:#31272a] dark:[--edge:#7d7375] dark:[--overlay:rgb(0_0_0/0.62)]",
  "[--elev-card:none] [--motion-press:1]",
]

const serif = "[font-family:'Source_Serif_4_Variable',Georgia,serif]"
/* The second kind of page is set in another face. */
const sheetType = "[font-family:'Inter_Variable',system-ui,sans-serif] tracking-normal"
const ease = "ease-[cubic-bezier(0.4,0,0.2,1)]!"
const ring = "outline-(--halo) focus-visible:outline-2 focus-visible:outline-offset-1"
const solid = cn(
  "w-full rounded-[12px]! text-[16px] duration-200",
  ease,
  ring,
  "bg-brand text-brand-ink hover:bg-(--brand-hover) active:bg-(--brand-press)"
)
const soft = cn(
  "w-full rounded-[12px]! border-transparent bg-(--sand) text-[16px] shadow-none duration-200 hover:bg-(--sand-hover) active:bg-(--sand-press) [&_svg:not([class*='size-'])]:size-[18px]",
  ease,
  ring
)
const textLink = cn("cursor-pointer rounded-[6px] aria-disabled:cursor-default aria-disabled:no-underline", ring)

/** The shortest password that is accepted. Your server has to check it too. */
const MIN_PASSWORD = 8
/** The length of the codes that are sent or shown by an app. */
const CODE_LENGTH = 6
/** How long to wait before another code can be sent, in seconds. */
const RESEND_AFTER = 30

type DialogAuthStep =
  | "log-in"
  | "password"
  | "method"
  | "app-code"
  | "email-code"
  | "sign-up"
  | "verify"
  | "set-password"
  | "profile"
  | "reset-code"
  | "new-password"
  | "done"

/** How a second step is done. */
type TwoStep = "app" | "email" | "sms"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>
/** The same, or the ways to do a second step, when the account asks for one. */
type PasswordAnswer = Promise<Said | { verify: TwoStep[] }>

type SignUpDetails = { firstName: string; lastName: string; email: string; country: string }
type Profile = { workspace: string; field: string; teamSize: string; role: string }
type Option = { value: string; label: string }

type DialogAuthActions = {
  /** Before the password step. Do not say whether there is an account. */
  onEmail?: (email: string) => Answer
  /** Check the email and the password. */
  onPassword: (details: { email: string; password: string }) => PasswordAnswer
  /** Send a code for a second step, to the email or the phone, and to send it again. */
  onSendCode: (email: string, method: "email" | "sms") => Answer
  /** Check the code of a second step. */
  onSecondStep: (code: string, method: TwoStep) => Answer
  /** Keep the details and email a code. Also used to send that code again. */
  onSignUp: (details: SignUpDetails) => Answer
  /** Check the code that confirms a new email. */
  onVerify: (email: string, code: string) => Answer
  /** Save the first password. */
  onSetPassword: (password: string) => Answer
  /** Save what they told you about their work. */
  onProfile: (profile: Profile) => Answer
  /** Email a code to reset the password. Answer the same for an unknown email. */
  onSendReset: (email: string) => Answer
  /** Check the reset code. */
  onCheckReset: (email: string, code: string) => Answer
  /** Save the new password. It can ask for a second step, like a log in. */
  onNewPassword: (password: string) => PasswordAnswer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
}

const OVER_APP: DialogAuthStep[] = ["log-in", "sign-up", "profile"]

const COUNTRIES: Option[] = [
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "AU", label: "Australia" },
  { value: "CA", label: "Canada" },
  { value: "DE", label: "Germany" },
  { value: "PH", label: "Philippines" },
  { value: "SG", label: "Singapore" },
]
const FIELDS: Option[] = ["Design", "Engineering", "Operations", "Research", "Sales", "Something else"].map((label) => ({ value: label, label }))
const ROLES: Option[] = ["Owner", "Manager", "Team member", "Contractor"].map((label) => ({ value: label, label }))
const TEAM_SIZES = ["Just me", "2-5", "6-20", "21-50", "51+"]

function DialogAuthScreen({
  appName = "Plain",
  logo,
  backdrop,
  providers = ["google", "microsoft", "apple"],
  signUpProviders = ["google"],
  countries = COUNTRIES,
  fields = FIELDS,
  roles = ROLES,
  teamSizes = TEAM_SIZES,
  defaultStep = "log-in",
  defaultEmail = "",
  defaultMethods = ["app", "email", "sms"],
  onStepChange,
  history = true,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: DialogAuthActions & {
  appName?: string
  /** Your mark, drawn at 1em. It is shown large above the name. */
  logo?: React.ReactNode
  /** What is behind the card, blurred. Your own app, or leave out for a drawing of one. */
  backdrop?: React.ReactNode
  /** Which buttons on the log in, in order. */
  providers?: Provider[]
  /** Which buttons on the sign up. */
  signUpProviders?: Provider[]
  countries?: Option[]
  /** The kinds of work in the set up. */
  fields?: Option[]
  roles?: Option[]
  teamSizes?: string[]
  /** Where it starts: "sign-up" on your sign up page. */
  defaultStep?: DialogAuthStep
  defaultEmail?: string
  /** The ways offered, when it starts on a second step. */
  defaultMethods?: TwoStep[]
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: DialogAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const [details, setDetails] = React.useState<SignUpDetails>({ firstName: "", lastName: "", email: defaultEmail, country: countries[0]?.value ?? "" })
  const [agreed, setAgreed] = React.useState(false)
  const [methods, setMethods] = React.useState(defaultMethods)
  const [method, setMethod] = React.useState<TwoStep>(defaultStep === "app-code" ? "app" : "email")
  /* What the last step is the end of. */
  const [changed, setChanged] = React.useState(false)
  /* A provider button is working, or the form beside them is. The other one waits. */
  const [away, setAway] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const { step, moved, visit, go, end } = useFlow(defaultStep, onStepChange, {
    history,
    about: [email, ...Object.values(details), agreed, method],
    start: "log-in",
    name: "dialog-auth",
  })
  /* This call belongs to the screen and not to a step, so it starts over with each one. */
  const shared = useCall(undefined, visit)

  function done() {
    end()
    actions.onDone?.()
  }

  /* A second step, when the account asks for one. */
  function secondStep(verify: TwoStep[], how?: "close") {
    setMethods(verify)
    go("method", how)
  }

  async function provide(provider: Provider) {
    const message = problemIn(await actions.onProvider?.(provider))
    if (message) return message
    done()
  }

  const mark = logo ?? <Mark />
  const address = email || "your address"

  function logoLink(size: "small" | "large" | "mark") {
    return (
      <a href={homeHref} aria-label={appName} className={cn("flex w-fit flex-col items-center", size === "large" ? "gap-2.5" : "gap-1.5", ring, "rounded-[8px]")}>
        <span className={cn("flex justify-center leading-none", size === "large" ? "text-[52px]" : size === "small" ? "text-[36px]" : "text-[42px]")}>
          {mark}
        </span>
        {size !== "mark" && (
          <span aria-hidden className={cn(serif, "font-semibold", size === "large" ? "text-[34px] leading-[33px]" : "text-[22px] leading-5")}>
            {appName}
          </span>
        )}
      </a>
    )
  }

  function dialog() {
    if (step === "sign-up") {
      return (
        <>
          <div className="flex justify-center">{logoLink("mark")}</div>
          <Heading className="mt-3.5">{`Join ${appName}`}</Heading>
          <p className="mt-2 text-center text-[14px] leading-[21px] font-medium text-ink-2">Set up your account and start today.</p>
          <SignUpForm
            away={away}
            onPending={setBusy}
            focus={moved}
            details={details}
            agreed={agreed}
            onTyped={(typed, agreed) => {
              setDetails(typed)
              setAgreed(agreed)
              setEmail(typed.email.trim())
            }}
            countries={countries}
            appName={appName}
            termsHref={termsHref}
            privacyHref={privacyHref}
            onSignUp={async (next) => {
              const message = problemIn(await actions.onSignUp(next))
              if (message) return message
              setDetails(next)
              setEmail(next.email)
              go("verify")
            }}
          />
          {actions.onProvider && signUpProviders.length > 0 && (
            <ProviderButtons providers={signUpProviders} verb="Sign up with" onProvider={provide} disabled={busy} onPendingChange={setAway} className="mt-3" buttonClassName={soft} />
          )}
          <Button variant="ghost" size="lg" className={cn("mt-3 w-full rounded-[12px]! text-[16px] font-semibold text-ink hover:text-ink", ring)} onClick={() => go("log-in")}>
            Already have an account? Log in
            <ArrowRightIcon />
          </Button>
        </>
      )
    }

    if (step === "profile") {
      return (
        <>
          <span aria-hidden className="flex justify-center text-[18px] leading-none">
            {mark}
          </span>
          <Heading className="mt-4">{`Set up your ${appName}`}</Heading>
          <p className="mt-2 text-center text-[16px] leading-6 text-balance text-ink-2">
            Tell us a little about your work, so {appName} can start you off with the right things.
          </p>
          <ProfileForm
            focus={moved}
            fields={fields}
            roles={roles}
            teamSizes={teamSizes}
            onProfile={async (profile) => {
              const message = problemIn(await actions.onProfile(profile))
              if (message) return message
              setChanged(false)
              go("done", "close")
            }}
          />
        </>
      )
    }

    return (
      <>
        <div className="flex justify-center">{logoLink("small")}</div>
        <Heading className="mt-6">
          Welcome back
        </Heading>
        <p className={cn(serif, "mt-1 text-center text-[24px] leading-[30px] text-ink-2 italic")}>To the work that matters</p>
        <EmailForm
          away={away}
          onPending={setBusy}
          focus={moved}
          defaultEmail={email}
          onTyped={(typed) => {
            setEmail(typed)
            setDetails((now) => ({ ...now, email: typed }))
          }}
          onEmail={async (typed) => {
            const message = problemIn(await actions.onEmail?.(typed))
            if (message) return message
            setEmail(typed)
            go("password")
          }}
        />
        {actions.onProvider && providers.length > 0 && (
          <>
            <OrDivider className="mt-2 h-6 gap-6 text-[16px] text-ink-2 before:bg-line-soft after:bg-line-soft">or</OrDivider>
            <ProviderButtons providers={providers} onProvider={provide} disabled={busy} onPendingChange={setAway} className="mt-2" buttonClassName={soft} />
          </>
        )}
        <Button variant="ghost" size="lg" className={cn("mt-3 w-full rounded-[12px]! text-[16px] font-normal text-ink hover:text-ink", ring)} onClick={() => go("sign-up")}>
          No account? Create one
        </Button>
      </>
    )
  }

  function sheet() {
    if (step === "password") {
      return (
        <>
          <Title text={<Who email={address} lead="Enter your password for" onChange={() => go("log-in")} />}>Enter your password</Title>
          <PasswordForm
            focus={moved}
            email={email}
            onPassword={async (password) => {
              const answer = await actions.onPassword({ email, password })
              const message = problemIn(answer)
              if (message) return message
              if (answer && typeof answer === "object" && "verify" in answer) return secondStep(answer.verify)
              done()
            }}
          />
          <p className="mt-6 text-center leading-6">
            Can&apos;t sign in?{" "}
            <button
              type="button"
              className={cn(textLink, "font-medium text-(--link) hover:underline")}
              /* Not `disabled`, which would drop the focus while it sends. */
              aria-disabled={shared.pending}
              onClick={async () => {
                if (shared.pending) return
                if (!(await shared.call(() => actions.onSendReset(email)))) go("reset-code")
              }}
            >
              Reset password
            </button>
          </p>
          <Problem className="mt-2 text-center">{shared.error}</Problem>
        </>
      )
    }

    if (step === "method") {
      const names: Record<TwoStep, string> = { app: "Authenticator app", email: "Email", sms: "Text message" }
      return (
        <>
          <Title focus={moved} text="Choose how to confirm it is you.">
            Verify your identity
          </Title>
          <div className="mt-6 grid gap-4">
            {methods.map((id) => (
              <Button
                key={id}
                size="lg"
                className={cn("h-12 w-full rounded-[12px]! bg-(--quiet) text-[16px] text-ink duration-200 hover:bg-(--sand) active:bg-(--sand-press)", ease, ring)}
                aria-disabled={shared.pending}
                onClick={async () => {
                  if (shared.pending) return
                  setMethod(id)
                  if (id === "app") return go("app-code")
                  if (!(await shared.call(() => actions.onSendCode(email, id)))) go("email-code")
                }}
              >
                {shared.pending && method === id && <Spinner />}
                {names[id]}
              </Button>
            ))}
          </div>
          <Problem className="mt-2 text-center">{shared.error}</Problem>
        </>
      )
    }

    if (step === "app-code" || step === "email-code") {
      const app = step === "app-code"
      const by: TwoStep = app ? "app" : method === "sms" ? "sms" : "email"
      return (
        <>
          <Title
            text={
              app
                ? "Open your authenticator app and enter the code it shows."
                : by === "sms"
                  ? "Enter the code we sent by text message to finish logging in."
                  : `Enter the code we sent to ${address} to finish logging in.`
            }
          >
            {app ? "Authenticator app" : "We sent you a code"}
          </Title>
          <CodeForm
            focus={moved}
            label={app ? "One-time code" : "Code"}
            onCode={async (code) => {
              const message = problemIn(await actions.onSecondStep(code, by))
              if (message) return message
              done()
            }}
          />
          {by === "app" ? (
            <p className="mt-6 text-center leading-6">
              <button type="button" className={cn(textLink, "font-medium text-(--link) hover:underline")} onClick={() => go("method")}>
                Choose another method
              </button>
            </p>
          ) : (
            <>
              <Resend justSent={moved} onResend={() => actions.onSendCode(email, by)} />
              <p className="mt-2 text-center leading-6">
                <button type="button" className={cn(textLink, "font-medium text-(--link) hover:underline")} onClick={() => go("method")}>
                  Choose another method
                </button>
              </p>
            </>
          )}
        </>
      )
    }

    if (step === "verify") {
      return (
        <>
          <Title text={`To continue, enter the code we just sent to ${mask(address)}.`}>We sent you a code</Title>
          <CodeForm
            focus={moved}
            label="Code"
            submit="Verify your email"
            onCode={async (code) => {
              const message = problemIn(await actions.onVerify(email, code))
              if (message) return message
              go("set-password", "close")
            }}
          />
          <Resend justSent={moved} onResend={() => actions.onSignUp({ ...details, email })} />
          <p className="mt-2 text-center leading-6">
            <button type="button" className={cn(textLink, "font-medium text-(--link) hover:underline")} onClick={() => go("sign-up")}>
              Use another email
            </button>
          </p>
        </>
      )
    }

    if (step === "set-password") {
      return (
        <>
          <Title text={`Use at least ${MIN_PASSWORD} characters.`}>Set your password</Title>
          <NewPasswordForm
            focus={moved}
            email={email}
            onPassword={async (password) => {
              const message = problemIn(await actions.onSetPassword(password))
              if (message) return message
              go("profile", "close")
            }}
          />
        </>
      )
    }

    if (step === "reset-code") {
      return (
        <>
          <Title text={`If there is an account for ${address}, we sent it a code. Enter it to set a new password.`}>Check your email</Title>
          <CodeForm
            focus={moved}
            label="Code"
            onCode={async (code) => {
              const message = problemIn(await actions.onCheckReset(email, code))
              if (message) return message
              go("new-password", "close")
            }}
          />
          <Resend justSent={moved} onResend={() => actions.onSendReset(email)} />
          <p className="mt-2 text-center leading-6">
            <button type="button" className={cn(textLink, "font-medium text-(--link) hover:underline")} onClick={() => go("password")}>
              Back to password
            </button>
          </p>
        </>
      )
    }

    if (step === "new-password") {
      return (
        <>
          <Title text={`Use at least ${MIN_PASSWORD} characters.`}>Reset password</Title>
          <NewPasswordForm
            focus={moved}
            email={email}
            onPassword={async (password) => {
              const answer = await actions.onNewPassword(password)
              const message = problemIn(answer)
              if (message) return message
              if (answer && typeof answer === "object" && "verify" in answer) return secondStep(answer.verify, "close")
              setChanged(true)
              go("done", "close")
            }}
          />
        </>
      )
    }

    return (
      <>
        <Title focus={moved} text={changed ? "Your new password is saved and you are logged in." : `Your ${appName} account is ready to use.`}>
          {changed ? "Password changed" : "You are all set"}
        </Title>
        <Button size="lg" className={cn(solid, "mt-6 h-12")} onClick={done}>
          Continue
        </Button>
      </>
    )
  }

  const over = OVER_APP.includes(step)

  return (
    <div
      data-density="comfortable"
      className={cn(look, "relative isolate flex min-h-dvh flex-col overflow-x-clip bg-page text-ink", className)}
    >
      {over ? (
        <div key="app" aria-hidden inert className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
          <div className="absolute -inset-4 blur-[6px]">{backdrop ?? <AppDrawing />}</div>
          <div className="absolute inset-0 animate-in bg-overlay fade-in-0 duration-150 ease-[ease] motion-reduce:animate-none" />
        </div>
      ) : (
        <Bands key="bands" />
      )}

      {over ? (
        <main className="flex flex-1 flex-col justify-end pt-16 sm:items-center sm:justify-start sm:px-4 sm:pt-0">
          {/* Keyed by the step, so each card comes in the way the first one does. */}
          <div
            key={step}
            className="w-full animate-in rounded-t-[10px] bg-surface p-8 shadow-[0_30px_60px_-12px_rgb(120_90_60/0.25),0_18px_36px_-18px_rgb(120_90_60/0.12)] fade-in-0 slide-in-from-bottom-[2%] zoom-in-95 duration-150 ease-[ease] motion-reduce:animate-none sm:my-auto sm:max-w-[512px] sm:rounded-[24px] dark:shadow-[0_30px_60px_-12px_rgb(0_0_0/0.6)]"
          >
            {dialog()}
          </div>
        </main>
      ) : (
        <main className={cn(sheetType, "flex flex-1 flex-col items-center px-4")}>
          <div
            className={cn(
              "my-auto w-full max-w-[496px] rounded-[24px] bg-surface px-6 pt-10 pb-8 text-[16px] sm:px-12 sm:pt-[65px] sm:pb-12",
              "animate-in fade-in-0 duration-150 ease-[ease] motion-reduce:animate-none",
              step === "method" && "sm:pb-16"
            )}
          >
            <div className="flex h-[85px] justify-center">{logoLink("large")}</div>
            {/* Keyed by the step, so each one starts clean and fades in. */}
            <div key={step} className="mt-10 animate-in fade-in-0 duration-150 ease-[ease] motion-reduce:animate-none sm:mt-[65px]">
              {sheet()}
            </div>
          </div>
        </main>
      )}
    </div>
  )
}

/* ---- The forms ---- */

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address"
  if (!field.validity.valid || !/@.+\../.test(field.value)) return "That email address is not complete"
}

function EmailForm({
  away,
  onPending,
  focus,
  defaultEmail,
  onTyped,
  onEmail,
}: {
  /** A provider button is working. */
  away: boolean
  onPending: (pending: boolean) => void
  focus: boolean
  defaultEmail: string
  /** Called when they leave the field, so the other steps start with what is in it. */
  onTyped: (email: string) => void
  onEmail: (email: string) => Answer
}) {
  const form = useCall(onPending)
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        const field = input.current
        if (form.pending || away || !field) return
        const wrong = checkEmail(field)
        if (wrong) form.setError(wrong)
        else if (!(await form.call(() => onEmail(field.value)))) return
        field.focus()
      }}
    >
      <CardField
        ref={input}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="name@company.com"
        defaultValue={defaultEmail}
        autoFocus={focus}
        error={form.error}
        onChange={() => form.setError("")}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <Submit pending={form.pending} waiting={away} className="mt-8 h-10">
        Sign in with email
      </Submit>
    </form>
  )
}

function SignUpForm({
  away,
  onPending,
  focus,
  details,
  agreed: before,
  onTyped,
  countries,
  appName,
  termsHref,
  privacyHref,
  onSignUp,
}: {
  away: boolean
  onPending: (pending: boolean) => void
  focus: boolean
  details: SignUpDetails
  agreed: boolean
  /** Called when they leave a field, so it is there when they come back. */
  onTyped: (details: SignUpDetails, agreed: boolean) => void
  countries: Option[]
  appName: string
  termsHref: string
  privacyHref: string
  onSignUp: (details: SignUpDetails) => Answer
}) {
  const form = useCall(onPending)
  const [value, setValue] = React.useState(details)
  const [agreed, setAgreed] = React.useState(before)
  const [wrong, setWrong] = React.useState<{ firstName?: string; lastName?: string; email?: string; agreed?: string }>({})
  const element = React.useRef<HTMLFormElement>(null)
  const countryId = React.useId()
  const agreeId = React.useId()
  const ready = value.firstName.trim() && value.lastName.trim() && value.email.trim()

  function set(key: keyof SignUpDetails, next: string) {
    setValue((current) => ({ ...current, [key]: next }))
    setWrong((current) => ({ ...current, [key]: undefined }))
    form.setError("")
  }

  return (
    <form
      method="post"
      ref={element}
      noValidate
      onBlur={() => onTyped(value, agreed)}
      className="mt-4 grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault()
        if (form.pending || away) return
        const field = (name: string) => element.current!.elements.namedItem(name) as HTMLInputElement
        const next = {
          firstName: value.firstName.trim() ? undefined : "Enter your first name",
          lastName: value.lastName.trim() ? undefined : "Enter your last name",
          email: checkEmail(field("email")),
          agreed: agreed ? undefined : "Agree to the terms to continue",
        }
        setWrong(next)
        if (next.firstName) return field("firstName").focus()
        if (next.lastName) return field("lastName").focus()
        if (next.email) return field("email").focus()
        if (next.agreed) return document.getElementById(agreeId)?.focus()
        await form.call(() => onSignUp({ ...value, firstName: value.firstName.trim(), lastName: value.lastName.trim(), email: value.email.trim() }))
      }}
    >
      <div className="grid grid-cols-2 items-start gap-4">
        <CardField
          label="First name"
          name="firstName"
          autoComplete="given-name"
          placeholder="Jane"
          value={value.firstName}
          autoFocus={focus}
          error={wrong.firstName}
          onChange={(event) => set("firstName", event.target.value)}
        />
        <CardField
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          placeholder="Doe"
          value={value.lastName}
          error={wrong.lastName}
          onChange={(event) => set("lastName", event.target.value)}
        />
      </div>
      <CardField
        label="Work email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="name@company.com"
        value={value.email}
        error={wrong.email || form.error}
        hint="You can use any email. With a work address, the people you work with can find you and invite you to what they already use."
        onChange={(event) => set("email", event.target.value)}
      />
      <div>
        <label htmlFor={countryId} className="block w-fit text-[14px] leading-5 font-medium">
          Country
        </label>
        <Select value={value.country} onValueChange={(next) => set("country", next)}>
          <SelectTrigger
            id={countryId}
            className="mt-1 w-full rounded-[12px]! text-base data-[size=default]:h-10! outline-(--halo) focus-visible:outline-2 focus-visible:outline-offset-1 sm:text-[14px]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {countries.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <div className="flex items-start gap-2">
          <Checkbox
            id={agreeId}
            checked={agreed}
            aria-invalid={wrong.agreed ? true : undefined}
            aria-describedby={wrong.agreed ? `${agreeId}-error` : undefined}
            className="mt-2 rounded-full! border-line outline-(--halo) focus-visible:outline-2 focus-visible:outline-offset-1"
            onCheckedChange={(next) => {
              setAgreed(next === true)
              setWrong((current) => ({ ...current, agreed: undefined }))
            }}
          />
          <p className="text-[12px] leading-[16.5px]">
            <label htmlFor={agreeId}>I have read and agree to follow the </label>
            <a href={termsHref} className={cn(textLink, "font-semibold text-(--link) hover:underline")}>
              terms of use
            </a>{" "}
            and the{" "}
            <a href={privacyHref} className={cn(textLink, "font-semibold text-(--link) hover:underline")}>
              privacy policy
            </a>{" "}
            whenever I use {appName} at work or at home.
          </p>
        </div>
        <Problem id={`${agreeId}-error`} className="mt-1">
          {wrong.agreed}
        </Problem>
      </div>
      <Submit pending={form.pending} waiting={away} ready={!!ready} className="h-10">
        Join for free
      </Submit>
    </form>
  )
}

function ProfileForm({
  focus,
  fields,
  roles,
  teamSizes,
  onProfile,
}: {
  focus: boolean
  fields: Option[]
  roles: Option[]
  teamSizes: string[]
  onProfile: (profile: Profile) => Answer
}) {
  const form = useCall()
  const [value, setValue] = React.useState<Profile>({ workspace: "", field: "", teamSize: "", role: "" })
  const [wrong, setWrong] = React.useState<{ workspace?: string; field?: string }>({})
  const name = React.useRef<HTMLInputElement>(null)
  const fieldId = React.useId()
  const roleId = React.useId()
  const sizeId = React.useId()

  function set(key: keyof Profile, next: string) {
    setValue((current) => ({ ...current, [key]: next }))
    setWrong((current) => ({ ...current, [key]: undefined }))
    form.setError("")
  }

  const trigger =
    "mt-1.5 w-full rounded-[12px]! text-base data-[size=default]:h-10! outline-(--halo) focus-visible:outline-2 focus-visible:outline-offset-1 sm:text-[14px]"

  return (
    <form
      method="post"
      noValidate
      className="mt-4 grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault()
        if (form.pending) return
        const next = {
          workspace: value.workspace.trim() ? undefined : "Enter a name for your workspace",
          field: value.field ? undefined : "Choose your kind of work",
        }
        setWrong(next)
        if (next.workspace) return name.current?.focus()
        if (next.field) return document.getElementById(fieldId)?.focus()
        await form.call(() => onProfile({ ...value, workspace: value.workspace.trim() }))
      }}
    >
      <CardField
        ref={name}
        label="Workspace name"
        required
        name="organization"
        autoComplete="organization"
        placeholder="Your team or company"
        value={value.workspace}
        autoFocus={focus}
        error={wrong.workspace}
        gap="mt-1.5"
        onChange={(event) => set("workspace", event.target.value)}
      />
      <div>
        <label htmlFor={fieldId} className="block w-fit text-[14px] leading-5 font-medium">
          Kind of work
          <span aria-hidden className="text-danger">
            {" "}
            *
          </span>
        </label>
        <Select value={value.field} onValueChange={(next) => set("field", next)}>
          <SelectTrigger
            id={fieldId}
            aria-required
            aria-invalid={wrong.field ? true : undefined}
            aria-describedby={wrong.field ? `${fieldId}-error` : undefined}
            className={trigger}
          >
            <SelectValue placeholder="Select a kind of work" />
          </SelectTrigger>
          <SelectContent>
            {fields.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Problem id={`${fieldId}-error`} className="mt-1">
          {wrong.field}
        </Problem>
      </div>
      <fieldset>
        <legend id={sizeId} className="text-[14px] leading-5 font-medium">
          How many people do you work with?
        </legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {teamSizes.map((size) => (
            <label
              key={size}
              className={cn(
                "flex h-[30px] cursor-pointer items-center rounded-[10px] border border-line px-2.5 text-[12px] font-medium transition-colors duration-200 hover:bg-(--sand-hover)",
                "has-checked:border-brand has-checked:bg-(--sand) outline-(--halo) has-focus-visible:outline-2 has-focus-visible:outline-offset-1"
              )}
            >
              <input type="radio" name="size" value={size} checked={value.teamSize === size} onChange={() => set("teamSize", size)} className="sr-only" />
              {size}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={roleId} className="block w-fit text-[14px] leading-5 font-medium">
          What is your role there?
        </label>
        <Select value={value.role} onValueChange={(next) => set("role", next)}>
          <SelectTrigger id={roleId} className={trigger}>
            <SelectValue placeholder="Please select" />
          </SelectTrigger>
          <SelectContent>
            {roles.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Problem>{form.error}</Problem>
      <Submit pending={form.pending} ready={!!(value.workspace.trim() && value.field)} className="mt-3 h-10">
        Finish setup
      </Submit>
    </form>
  )
}

function PasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const form = useCall()
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (form.pending) return
        const password = input.current?.value ?? ""
        if (!password) form.setError("Enter your password")
        else if (!(await form.call(() => onPassword(password)))) return
        input.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField ref={input} label="Password" autoComplete="current-password" autoFocus={focus} error={form.error} onChange={() => form.setError("")} />
      <Submit pending={form.pending} className="mt-4 h-12">
        Continue
      </Submit>
    </form>
  )
}

function NewPasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const form = useCall()
  const [wrong, setWrong] = React.useState<{ first?: string; second?: string }>({})
  const first = React.useRef<HTMLInputElement>(null)
  const second = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (form.pending) return
        const password = first.current?.value ?? ""
        const again = second.current?.value ?? ""
        const next = {
          first: password.length < MIN_PASSWORD ? `Use at least ${MIN_PASSWORD} characters` : undefined,
          second: !again ? "Type the password again" : again !== password ? "The two passwords do not match" : undefined,
        }
        setWrong(next)
        if (next.first) return first.current?.focus()
        if (next.second) return second.current?.focus()
        if (await form.call(() => onPassword(password))) first.current?.focus()
      }}
    >
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        ref={first}
        label="Password"
        autoComplete="new-password"
        autoFocus={focus}
        error={wrong.first || form.error}
        onChange={() => {
          setWrong({})
          form.setError("")
        }}
      />
      <div className="mt-4">
        <PasswordField ref={second} label="Confirm password" autoComplete="new-password" error={wrong.second} onChange={() => setWrong({})} />
      </div>
      <Submit pending={form.pending} className="mt-4 h-12">
        Continue
      </Submit>
    </form>
  )
}

function CodeForm({
  focus,
  label,
  submit = "Continue",
  onCode,
}: {
  focus: boolean
  label: string
  submit?: string
  onCode: (code: string) => Answer
}) {
  const form = useCall()
  const input = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (form.pending) return
        const code = input.current?.value.replace(/[\s-]/g, "") ?? ""
        if (!code) form.setError("Enter the code")
        else if (!new RegExp(`^\\d{${CODE_LENGTH}}$`).test(code)) form.setError(`The code is ${CODE_LENGTH} digits`)
        else if (!(await form.call(() => onCode(code)))) return
        input.current?.focus()
      }}
    >
      <SheetField
        ref={input}
        label={label}
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus={focus}
        error={form.error}
        onChange={() => form.setError("")}
      />
      <Submit pending={form.pending} className="mt-4 h-12">
        {submit}
      </Submit>
    </form>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ justSent, onResend }: { justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <div className="mt-6 text-center leading-6">
      <p>
        Didn&apos;t receive a code?{" "}
        <button
          type="button"
          className={cn(textLink, "font-medium text-(--link) tabular-nums hover:underline aria-disabled:cursor-default aria-disabled:text-ink-2 aria-disabled:no-underline")}
          aria-disabled={off}
          onClick={send}
        >
          {pending ? "Sending" : left > 0 ? `Resend in ${left}s` : "Resend code"}
        </button>
      </p>
      <span role="status" className="sr-only">
        {sent && "Code sent"}
      </span>
      <Problem className="mt-2">{error}</Problem>
    </div>
  )
}

/* ---- The parts ---- */

/** The serif title of a card over the app. Those cards have a field to start in. */
function Heading({ children, className }: { children: string; className?: string }) {
  return <h1 className={cn(serif, "text-center text-[30px] leading-[37.5px] font-medium tracking-[-0.003em] text-balance", className)}>{children}</h1>
}

/** The title of a plain card, and the line under it. With `focus` it takes focus, on a step with no field to start in. */
function Title({ children, text, focus = false }: { children: string; text: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="text-[24px] leading-8 font-semibold tracking-[-0.006em] outline-none">
        {children}
      </h1>
      <p className="mt-4 leading-6 break-words">{text}</p>
    </>
  )
}

function Who({ email, lead, onChange }: { email: string; lead: string; onChange: () => void }) {
  return (
    <>
      {lead} {email}.{" "}
      <button type="button" className={cn(textLink, "text-(--link) hover:underline")} onClick={onChange}>
        Change
      </button>
    </>
  )
}

/** A field on a card over the app. */
function CardField({
  label,
  error,
  hint,
  gap = "mt-1",
  className,
  ...props
}: React.ComponentProps<"input"> & { label: string; error?: string; hint?: string; gap?: string }) {
  const id = React.useId()

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block w-fit text-[14px] leading-5 font-medium">
        {label}
        {props.required && (
          <span aria-hidden className="text-danger">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined}
        className={cn(
          /* 16px on a phone, or iOS zooms in on the field. */
          "block h-10 w-full min-w-0 appearance-none rounded-[12px] border border-line bg-field px-3 text-base text-ink transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-ink-3 hover:border-ink-2 sm:text-[14px]",
          "focus-visible:border-ink-2 focus-visible:outline-hidden focus-visible:ring-[1.5px] focus-visible:ring-ink-2/60 aria-invalid:border-danger aria-invalid:ring-danger/40",
          "autofill:shadow-[inset_0_0_0_40px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
          gap,
          className
        )}
        {...props}
      />
      <Problem id={`${id}-error`} className="mt-1">
        {error}
      </Problem>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[11px] leading-4 text-ink-2">
          {hint}
        </p>
      )}
    </div>
  )
}

/** A field on a plain card. */
function SheetField({
  label,
  error,
  end,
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
      <label htmlFor={id} className="block w-fit leading-6 font-medium">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "block h-12 w-full min-w-0 appearance-none rounded-[8px] border border-(--edge) bg-field px-4 text-[16px] text-ink transition-[border-color,box-shadow] duration-150 outline-none hover:border-ink-2",
            "focus-visible:border-(--link) focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-(--link) aria-invalid:border-danger aria-invalid:ring-danger",
            "autofill:shadow-[inset_0_0_0_48px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]",
            end && "pe-14"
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

function PasswordField(props: Omit<React.ComponentProps<typeof SheetField>, "end" | "type" | "name">) {
  const [shown, setShown] = React.useState(false)

  return (
    <SheetField
      name="password"
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <button
          type="button"
          className={cn("absolute inset-y-1 end-2 grid w-10 cursor-pointer place-items-center rounded-[6px] text-ink-2 hover:bg-(--quiet) hover:text-ink", ring)}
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
 * The main button of a form. With `ready` false it is pale, and pressing it
 * still says what is missing.
 */
function Submit({ pending, waiting = false, ready = true, className, children }: { pending: boolean; waiting?: boolean; ready?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      size="lg"
      aria-disabled={pending || waiting}
      className={cn(
        solid,
        !ready && "bg-(--pale) text-brand hover:bg-(--pale) hover:brightness-95 active:bg-(--pale) dark:text-ink",
        (pending || waiting) && "pointer-events-none opacity-60",
        className
      )}
    >
      {pending ? <Spinner label="Checking" className="size-5" /> : children}
    </Button>
  )
}

function Problem({ children, id, className }: { children?: React.ReactNode; id?: string; className?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("text-[14px] leading-5 text-danger", className)}>
      {children}
    </p>
  )
}

/** Keeps the first letter of each part of an address. */
function mask(email: string) {
  const [name, host] = email.split("@")
  if (!host) return email
  const dot = host.lastIndexOf(".")
  return `${name[0]}•••••@${host[0]}•••••${dot > 0 ? host.slice(dot) : ""}`
}

/** The mark when none is given. */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="7" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  )
}

/* ---- What is behind ---- */

/** Wide curved bands behind the plain card. */
function Bands() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1512 945"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      strokeWidth={42}
      className="pointer-events-none fixed inset-0 -z-10 size-full stroke-(--band)"
    >
      {/* Two arches and two hanging curves, then a tilted ring at each corner. */}
      <path d="M330 -40C520 120 620 300 756 300S992 120 1182 -40" />
      <path d="M330 985C520 825 620 645 756 645s236 180 426 340" />
      <rect x="-190" y="-110" width="340" height="470" rx="170" transform="rotate(28 -20 125)" />
      <rect x="1362" y="-110" width="340" height="470" rx="170" transform="rotate(-28 1532 125)" />
      <rect x="-190" y="585" width="340" height="470" rx="170" transform="rotate(-28 -20 820)" />
      <rect x="1362" y="585" width="340" height="470" rx="170" transform="rotate(28 1532 820)" />
    </svg>
  )
}

/** A line of text, drawn. */
function Line({ width, className }: { width: number | string; className?: string }) {
  return <span className={cn("block h-2.5 shrink-0 rounded-full bg-ink/25", className)} style={{ width }} />
}

const PEOPLE = [
  "#e4d36a",
  "#8fbf9a",
  "#d9b08f",
  "#e4d36a",
  "#8fa9e0",
  "#8fbf9a",
  "#d9c36a",
  "#8fbf9a",
]
const NOTE = [
  [560, 520, 380],
  [545],
  [580, 555, 470],
  [530, 300],
  [565, 510, 540, 260],
]

/** An app with a rail, a list and a page. It is only ever seen blurred. */
function AppDrawing() {
  return (
    <div className="flex size-full bg-surface p-4">
      <div className="flex w-[68px] shrink-0 flex-col items-center gap-8 bg-(--band) py-4">
        <span className="size-8 rounded-[10px] bg-ink/30" />
        <span className="size-9 rounded-[10px] bg-brand" />
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("size-9 rounded-[10px]", n === 1 ? "bg-(--sand)" : "border-4 border-ink/15")} />
        ))}
        <span className="mt-auto size-6 rounded-full bg-ink/60" />
      </div>
      <div className="hidden w-[380px] shrink-0 flex-col bg-(--band) p-4 md:flex">
        <Line width={180} />
        <span className="mt-8 h-9 w-32 rounded-[12px] bg-brand" />
        <Line width={60} className="mt-10" />
        <div className="mt-5 flex items-center gap-3 rounded-[12px] bg-(--sand) p-3">
          <span className="size-5 rounded-full bg-[#8fbf9a]" />
          <span className="grid gap-2">
            <Line width={110} className="bg-brand/60" />
            <Line width={90} className="bg-brand/30" />
          </span>
          <Line width={52} className="ms-auto bg-brand/30" />
        </div>
        <Line width={48} className="mt-8" />
        {PEOPLE.map((colour, n) => (
          <div key={n} className="flex items-center gap-3 px-3 py-[9px]">
            <span className="size-5 rounded-full" style={{ background: colour }} />
            <span className="grid gap-2">
              <Line width={70 + ((n * 37) % 50)} />
              <Line width={100 + ((n * 53) % 60)} className="bg-ink/15" />
            </span>
            <Line width={46} className="ms-auto bg-ink/15" />
          </div>
        ))}
      </div>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="flex h-14 items-center gap-6 px-4">
          <Line width={90} />
          <Line width={70} />
          <Line width={74} />
          <span className="h-8 w-20 rounded-[10px] bg-brand" />
          <Line width={90} className="ms-auto" />
        </div>
        <span className="absolute top-[72px] end-6 h-7 w-20 rounded-[8px] bg-(--sand)" />
        <div className="mx-auto max-w-[600px] px-4 pt-14">
          {NOTE.map((lines, n) => (
            <div key={n} className="mb-11 grid gap-3">
              <Line width={70} className="mb-2 bg-ink/45" />
              {lines.map((width, line) => (
                <Line key={line} width={`${(width / 600) * 100}%`} />
              ))}
            </div>
          ))}
        </div>
        <span className="absolute inset-x-0 bottom-8 mx-auto flex h-24 w-[min(600px,90%)] items-end rounded-[16px] border border-line-soft bg-surface p-4 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
          <Line width={200} />
          <span className="ms-auto size-7 rounded-full bg-brand" />
        </span>
      </div>
    </div>
  )
}

export { DialogAuthScreen, type DialogAuthActions, type DialogAuthStep, type PasswordAnswer, type Profile, type SignUpDetails, type TwoStep }
