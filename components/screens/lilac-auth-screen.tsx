"use client"

import "@fontsource-variable/instrument-sans"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { CheckIcon } from "@/components/icons/check"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ClockIcon } from "@/components/icons/clock"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { KeyIcon } from "@/components/icons/key"
import { LockIcon } from "@/components/icons/lock"
import { PrinterIcon } from "@/components/icons/printer"
import { SparklesIcon } from "@/components/icons/sparkles"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

/*
 * The way in to a product that guards money or something like it: a quiet
 * lilac page, a white card, small pill buttons that hug their words, a
 * passkey part of its own, a six digit code with a dash in it, and a device
 * you can trust. Sign up asks one thing at a time.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --focus is the ring of a field, --press the main button under the pointer,
 * --pale the main button before there is anything to send.
 */
const look = [
  "font-['Instrument_Sans_Variable',system-ui,sans-serif]",
  "[--page:#ededf3] [--surface:#ffffff] [--field:#fbfcfd] [--field-on:#ffffff] [--well:#f4f5f9]",
  "[--ink:#1e1e2a] [--body:#363644] [--ink-2:#535461] [--ink-3:#70707d] [--ghost:#8b8b98]",
  "[--line:#8c8ea8] [--line-soft:rgb(112_115_147/0.12)] [--fill:rgb(112_115_147/0.1)] [--hover:rgb(112_115_147/0.16)]",
  "[--brand:#5266eb] [--brand-ink:#ffffff] [--press:#465bd1] [--pale:#bac2f7] [--pale-ink:#27317a]",
  "[--link:#465bd1] [--focus:#707393] [--danger:#b0175f] [--danger-ink:var(--danger)] [--alert:#d03275] [--ok:#177a4c]",
  "dark:[--page:#10101a] dark:[--surface:#171721] dark:[--field:#1e1e2a] dark:[--field-on:#252532] dark:[--well:#20202c]",
  "dark:[--ink:#f4f5f9] dark:[--body:#dddde5] dark:[--ink-2:#c3c3cc] dark:[--ink-3:#9d9da8] dark:[--ghost:#767685]",
  "dark:[--line:#70728c] dark:[--line-soft:rgb(180_183_200/0.12)] dark:[--fill:rgb(180_183_200/0.12)] dark:[--hover:rgb(175_178_206/0.2)]",
  "dark:[--press:#4354c8] dark:[--pale:#2b3163] dark:[--pale-ink:#c5cbfa]",
  "dark:[--link:#8da4f5] dark:[--focus:#b4b7c8] dark:[--danger:#fc92b4] dark:[--alert:#fc92b4] dark:[--ok:#77c599]",
  "[--toast:#1e1e2a] [--toast-ink:#ffffff] [--tick:#77c599] [--tick-ink:#10101a] dark:[--toast:#3a3a4c]",
  "[--paper:#ffffff] [--print-top:#c56aa8] [--print-end:#5266eb]",
  "[--elev-card:none] [--motion-press:0.99]",
]

/* The loading dots rise one after another. The message rises from the edge,
   waits, and fades. */
const MOTION = `
@keyframes lilac-wave{0%,100%{opacity:0;transform:translateY(0)}25%,75%{opacity:1;transform:translateY(-6px)}}
@keyframes lilac-in{from{opacity:0;translate:0 48px}to{opacity:1;translate:0 0}}
@keyframes lilac-fade-in{from{opacity:0}to{opacity:1}}
@keyframes lilac-out{to{opacity:0}}
`

const ring = "outline-(--focus) focus-visible:outline-2 focus-visible:outline-offset-1"
const button = cn(
  "relative inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-8 text-[15px] leading-6 font-[480] tracking-[0.05px] whitespace-nowrap select-none active:scale-[0.99]",
  ring
)
const primary = cn(button, "bg-brand text-brand-ink hover:bg-(--press)")
const pale = "bg-(--pale) text-(--pale-ink) hover:bg-(--pale)"
const secondary = cn(button, "bg-fill text-(--body) hover:bg-hover")
const wide = "max-[540px]:w-full"
const link = cn(
  "cursor-pointer rounded-[4px] underline-offset-[3px] decoration-[color-mix(in_srgb,currentColor_60%,transparent)] disabled:pointer-events-none disabled:opacity-60",
  ring
)
const action = cn(link, "text-[15px] leading-6 text-(--link) hover:underline")
const small = "text-[13px] leading-5 tracking-[0.16px]"
const tiny = "text-[12px] leading-5 tracking-[0.25px]"
const box = cn(
  "block h-10 w-full min-w-0 appearance-none rounded-[8px] border border-line bg-field px-[11px] text-[15px] leading-6 text-ink outline-none max-sm:text-[16px]",
  "transition-all duration-[80ms] ease-linear hover:bg-(--field-on) hover:shadow-[0_1px_4px_rgb(244_245_249/0.1)]",
  "focus:border-transparent focus:bg-(--field-on) focus:shadow-none focus:outline-solid focus:outline-2 focus:-outline-offset-1 focus:outline-(--focus) focus:transition-none",
  "aria-invalid:border-(--alert) aria-invalid:focus:outline-(--alert)",
  /* Chrome paints its own colour on a field it filled in. */
  "autofill:shadow-[inset_0_0_0_44px_var(--field)] autofill:[-webkit-text-fill-color:var(--ink)]"
)
const card =
  "w-full rounded-[12px] bg-surface shadow-[0_0_2px_rgb(175_178_206/0.56),0_1px_4px_rgb(4_4_52/0.1)] dark:shadow-[0_0_0_1px_var(--line-soft),0_1px_4px_rgb(0_0_0/0.4)] max-[540px]:bg-transparent max-[540px]:shadow-none dark:max-[540px]:shadow-none"

/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30

type LilacAuthStep =
  | "log-in"
  | "two-factor"
  | "backup-code"
  | "passkey"
  | "verify-device"
  | "reset"
  | "reset-sent"
  | "new-password"
  | "password-changed"
  | "sign-up"
  | "sign-up-password"
  | "verify-email"
  | "email-verified"
  | "company"
  | "handle"
  | "set-up-code"
  | "backup-codes"
  | "add-passkey"
  | "done"

/** What an email with a link in it is for. */
type LilacAuthLink = "device" | "email" | "reset"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

/** A second thing to check before they are in. */
type LogInAnswer = Promise<Said | { next: "two-factor" | "passkey" | "verify-device" }>

type LilacAuthActions = {
  /** Check the email and the password. Answer `next` to ask for more. Never say whether the account exists. */
  onLogIn: (details: { email: string; password: string }) => LogInAnswer
  /** The six digits from their app. `trust` is the box for this device. */
  onCode: (code: string, trust: boolean) => LogInAnswer
  /** One of the codes they saved for when the app is gone. */
  onBackupCode: (code: string) => LogInAnswer
  /** Ask the browser for a passkey and check it. Leave out to hide passkeys. */
  onPasskey?: () => Answer
  /** They say they opened the link. Answer nothing once you saw it was opened. */
  onCheckLink: (reason: "device" | "email", trust: boolean) => Answer
  /** Email a link. For "reset", answer the same whether or not there is an account. */
  onSendLink: (email: string, reason: LilacAuthLink) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Make the account and email a link that confirms the address. */
  onSignUp: (details: { firstName: string; lastName: string; email: string; password: string }) => Answer
  /** The company's name, then the short name of its workspace. */
  onWorkspace: (details: { company: string; handle: string }) => Answer
  /** Turn two step sign in on with the first code from their app. */
  onSetUpCode: (code: string) => Answer
  /** Make a passkey. Leave out to skip that step. */
  onAddPasskey?: () => Answer
  /** Logged in, or done signing up. Go to the app. */
  onDone?: () => void
}

function LilacAuthScreen({
  appName = "Plain",
  logo,
  defaultStep = "log-in",
  defaultEmail = "",
  minPassword = 10,
  setupKey,
  qr,
  backupCodes = [],
  onStepChange,
  history = true,
  homeHref = "/",
  passkeyHelpHref = "#",
  guideHref = "#",
  helpHref = "#",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: LilacAuthActions & {
  appName?: string
  /** Your mark, about 32px. */
  logo?: React.ReactNode
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: LilacAuthStep
  defaultEmail?: string
  /** The shortest password a new account takes. Your server has to check it too. */
  minPassword?: number
  /** The secret to type into an authenticator app, from your server. */
  setupKey?: string
  /** The QR code of that secret, from your server. */
  qr?: React.ReactNode
  /** The single use codes to save, from your server. */
  backupCodes?: string[]
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: LilacAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  /** How to set a passkey up. */
  passkeyHelpHref?: string
  /** About authenticator apps. */
  guideHref?: string
  /** For someone who cannot get in. */
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const [name, setName] = React.useState({ firstName: "", lastName: "" })
  const [company, setCompany] = React.useState("")
  const [handle, setHandle] = React.useState("")
  const [trust, setTrust] = React.useState(false)
  const [toast, setToast] = React.useState("")
  const { step, moved, go, end } = useFlow(defaultStep, onStepChange, { history, about: [email, name.firstName, name.lastName, company, handle], start: "log-in", name: "lilac-auth" })

  function done() {
    end()
    actions.onDone?.()
  }

  /** After a check that worked: ask for the next thing, or they are in. */
  function after(answer: Awaited<LogInAnswer>, how?: "close") {
    const message = problemIn(answer)
    if (message) return message
    if (answer && typeof answer === "object" && "next" in answer) go(answer.next, how)
    else done()
  }

  const title = (children: string, under?: React.ReactNode, focus = false) => (
    <Title focus={focus && moved} under={under}>
      {children}
    </Title>
  )
  const back = (text: string, to: LilacAuthStep) => (
    <button type="button" className={cn(link, small, "mt-8 flex h-8 items-center gap-1.5 text-(--body) hover:underline")} onClick={() => go(to)}>
      <ChevronLeftIcon play="none" size={12} />
      {text}
    </button>
  )
  const help = (
    <div className={cn("mt-6 flex items-center justify-center border-line-soft pt-4 text-[14px] leading-5 text-(--body)", "max-[540px]:border-t")}>
      <a href={guideHref} className={cn(link, "hover:underline")}>
        2FA app guide
      </a>
      <span aria-hidden className="mx-3 h-5 w-px bg-line-soft" />
      <a href={helpHref} className={cn(link, "hover:underline")}>
        Trouble logging in?
      </a>
    </div>
  )
  const other = (text: string, to: LilacAuthStep) => (
    <button type="button" className={cn(action, "w-fit max-[540px]:mx-auto")} onClick={() => go(to)}>
      {text}
    </button>
  )
  const trustBox = <Trust checked={trust} onChange={setTrust} />

  const steps: Record<LilacAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <LogIn
        focus={moved}
        defaultEmail={email}
        passkeyHelpHref={passkeyHelpHref}
        privacyHref={privacyHref}
        onTyped={setEmail}
        onForgot={(typed) => {
          setEmail(typed)
          go("reset")
        }}
        onLogIn={async (details) => {
          setEmail(details.email)
          return after(await actions.onLogIn(details))
        }}
        onPasskey={
          actions.onPasskey &&
          (async () => {
            const message = problemIn(await actions.onPasskey?.())
            if (message) return message
            done()
          })
        }
      />
    ),
    "two-factor": () => (
      <>
        {title("Enter your 2FA code", "Type the 6 digit code from your authenticator app.")}
        <CodeForm
          focus={moved}
          submit="Log in"
          under={trustBox}
          onCode={async (code) => after(await actions.onCode(code, trust), "close")}
        />
        <div className="mt-6 grid gap-1">
          {other("Use a backup code instead", "backup-code")}
          {actions.onPasskey && other("Use a passkey instead", "passkey")}
        </div>
        {help}
      </>
    ),
    "backup-code": () => (
      <>
        {title("Backup code", "Enter one of the single use codes you saved.")}
        <BackupForm focus={moved} under={trustBox} onCode={async (code) => after(await actions.onBackupCode(code), "close")} />
        <div className="mt-6 grid gap-1">
          {other("Use a 2FA code instead", "two-factor")}
          {actions.onPasskey && other("Use a passkey instead", "passkey")}
        </div>
        {help}
      </>
    ),
    passkey: () => (
      <>
        {title("Use a passkey", "Press the button and your device will ask for your face, fingerprint or screen lock.", true)}
        {trustBox}
        <Act
          label="Use passkey"
          icon={<KeyIcon play="none" size={14} />}
          onAct={async () => {
            if (!actions.onPasskey) return "Passkeys can't be checked here. Use a 2FA code instead."
            const message = problemIn(await actions.onPasskey())
            if (message) return message
            done()
          }}
        />
        <div className="mt-6 grid gap-1">{other("Use a 2FA code instead", "two-factor")}</div>
        {help}
      </>
    ),
    "verify-device": () => (
      <>
        {title(
          "Verify your device",
          <>
            We emailed you a link{email ? <> at <Email>{email}</Email></> : null}. Open it on this device to finish logging in.
          </>,
          true
        )}
        {trustBox}
        <Act
          label="I opened the link"
          onAct={async () => {
            const message = problemIn(await actions.onCheckLink("device", trust))
            if (message) return message
            done()
          }}
        />
        <Resend justSent={moved} onResend={() => actions.onSendLink(email, "device")} />
        <a href={helpHref} className={cn(link, small, "mt-4 block w-fit text-(--link) hover:underline max-[540px]:mx-auto")}>
          Can&apos;t get to this email?
        </a>
        {back("Back to log in", "log-in")}
      </>
    ),
    reset: () => (
      <>
        {title("Reset password", "Enter your email address and we will send you a way to set a new password.")}
        <ResetForm
          focus={moved}
          defaultEmail={email}
          onTyped={setEmail}
          onEmail={async (typed) => {
            const message = problemIn(await actions.onSendLink(typed, "reset"))
            if (message) return message
            setEmail(typed)
            go("reset-sent")
            setToast("Password reset link sent")
          }}
        />
        {back("Back to log in", "log-in")}
      </>
    ),
    "reset-sent": () => (
      <>
        {title(
          "Password reset",
          <>
            If there is an account for {email ? <Email>{email}</Email> : "that address"}, a link is on its way. If it does not show up, look in
            your spam folder.
          </>,
          true
        )}
        <button type="button" className={cn(primary, wide)} onClick={() => go("log-in")}>
          Back to log in
        </button>
        <Resend justSent={moved} onResend={() => actions.onSendLink(email, "reset")} />
      </>
    ),
    "new-password": () => (
      <>
        {title("Set a new password", "You will use it the next time you log in.")}
        <NewPassword
          focus={moved}
          email={email}
          min={minPassword}
          onPassword={async (password) => {
            const message = problemIn(await actions.onNewPassword(password))
            if (message) return message
            go("password-changed", "close")
          }}
        />
      </>
    ),
    "password-changed": () => (
      <>
        {title("Password changed", "You can log in with your new password now.", true)}
        <button type="button" className={cn(primary, wide)} onClick={() => go("log-in", "close")}>
          Log in
        </button>
      </>
    ),
    "sign-up": () => (
      <>
        {title("Create your account", "What is your legal name?")}
        <NameForm
          focus={moved}
          value={name}
          onTyped={setName}
          onName={(typed) => {
            setName(typed)
            go("sign-up-password")
          }}
        />
      </>
    ),
    "sign-up-password": () => (
      <>
        {title("What is your email and password?", "You will use these to log in on any device.")}
        <AccountForm
          focus={moved}
          defaultEmail={email}
          min={minPassword}
          onTyped={setEmail}
          termsHref={termsHref}
          privacyHref={privacyHref}
          onAccount={async (details) => {
            const message = problemIn(await actions.onSignUp({ ...name, ...details }))
            if (message) return message
            setEmail(details.email)
            go("verify-email")
          }}
        />
        {back("Back", "sign-up")}
      </>
    ),
    "verify-email": () => (
      <>
        {title(
          "Verify your email",
          <>
            Open the link we sent to {email ? <Email>{email}</Email> : "your address"} to confirm it is yours.
          </>,
          true
        )}
        <Act
          label="I opened the link"
          onAct={async () => {
            const message = problemIn(await actions.onCheckLink("email", false))
            if (message) return message
            go("email-verified", "close")
          }}
        />
        <Resend justSent={moved} onResend={() => actions.onSendLink(email, "email")} />
        {back("Use another email", "sign-up-password")}
      </>
    ),
    "email-verified": () => (
      <>
        {title("Email verified", undefined, true)}
        <p className="mb-10 text-[14px] leading-5 text-(--body)">Thanks. Your address is confirmed, and you can carry on setting up.</p>
        <button type="button" className={cn(secondary, wide, "text-(--link)")} onClick={() => go("company", "close")}>
          Continue
        </button>
      </>
    ),
    company: () => (
      <>
        {title("What is your company's name?", "It shows on your account. It does not have to be the legal name, you can add that later.")}
        <OneField
          focus={moved}
          label="Company name"
          placeholder="The name people know you by"
          autoComplete="organization"
          defaultValue={company}
          onTyped={setCompany}
          missing="Enter your company's name"
          note="By going on, you say that you may agree to this for your company."
          onValue={async (value) => {
            setCompany(value)
            go("handle")
          }}
        />
      </>
    ),
    handle: () => (
      <>
        {title("Pick a short name", "It goes in your workspace's address and in your referral link. Customers do not see it.")}
        <OneField
          focus={moved}
          label="Short name"
          autoComplete="off"
          missing="Enter a short name"
          hint="Numbers, letters and dashes only."
          pattern={/^[a-z0-9-]+$/i}
          defaultValue={handle}
          onTyped={setHandle}
          onValue={async (handle) => {
            const message = problemIn(await actions.onWorkspace({ company, handle }))
            if (message) return message
            go("set-up-code", "close")
          }}
        />
        {back("Back", "company")}
      </>
    ),
    "set-up-code": () => (
      <SetUpCode
        focus={moved}
        setupKey={setupKey}
        qr={qr}
        guideHref={guideHref}
        onCode={async (code) => {
          const message = problemIn(await actions.onSetUpCode(code))
          if (message) return message
          go("backup-codes", "close")
        }}
      />
    ),
    "backup-codes": () => (
      <BackupCodes
        focus={moved}
        appName={appName}
        codes={backupCodes}
        skin={cn(look, "text-ink")}
        onDone={() => go(actions.onAddPasskey ? "add-passkey" : "done", "close")}
      />
    ),
    "add-passkey": () => (
      <AddPasskey
        focus={moved}
        passkeyHelpHref={passkeyHelpHref}
        onSkip={() => go("done", "close")}
        onAdd={async () => {
          const message = problemIn(await actions.onAddPasskey?.())
          if (message) return message
          go("done", "close")
          setToast("Passkey added")
        }}
      />
    ),
    done: () => (
      <>
        {title("You are all set", `Your ${appName} account is ready. You can invite your team from the settings.`, true)}
        <button type="button" className={cn(primary, wide)} onClick={done}>
          Go to your dashboard
        </button>
      </>
    ),
  }

  /* With no passkeys there is nothing to show on those two steps. */
  const shown = step === "passkey" && !actions.onPasskey ? "two-factor" : step === "add-passkey" && !actions.onAddPasskey ? "done" : step
  const flat = shown === "set-up-code" || shown === "backup-codes"
  const signingUp = ["sign-up", "sign-up-password", "email-verified", "company", "handle"].includes(shown)
  const corner: [string, LilacAuthStep] | null =
    shown === "log-in" ? ["Create an account", "sign-up"] : shown.startsWith("sign-up") ? ["Log in", "log-in"] : null
  /* These two pad their own parts. */
  const bare = shown === "log-in" || shown === "add-passkey"

  return (
    <div
      data-density="comfortable"
      className={cn(look, "relative flex min-h-dvh flex-col bg-page text-(--body) max-[540px]:bg-surface", flat && "bg-surface", className)}
    >
      <style href="lilac-auth" precedence="default">
        {MOTION}
      </style>
      <header className="absolute inset-x-0 top-9 flex h-8 items-center justify-between gap-4 px-10 max-[540px]:top-5 max-[540px]:px-5">
        <a href={homeHref} aria-label={appName} className={cn("flex items-center gap-3 rounded-[4px] text-ink", ring)}>
          {logo}
          {(flat || !logo) && <span className="text-[14px] font-semibold tracking-[0.18em] uppercase">{appName}</span>}
        </a>
        {corner && (
          <button
            type="button"
            data-icon-trigger
            className={cn(link, "flex items-center gap-1.5 text-[16px] leading-4 text-(--body) hover:underline")}
            onClick={() => go(corner[1])}
          >
            {corner[0]}
            <ChevronRightIcon size={13} />
          </button>
        )}
      </header>
      <main className={cn("flex flex-1 flex-col items-center justify-center py-[104px] max-[540px]:justify-start max-[540px]:pt-[88px] max-[540px]:pb-8", !flat && "min-[540px]:px-4")}>
        {/* Keyed by the step, so each one starts clean. It changes at once, with no motion. */}
        <div
          key={shown}
          className={cn(
            "w-full",
            flat
              ? "max-w-[540px] px-5 min-[580px]:px-0"
              : cn(
                  card,
                  shown === "add-passkey" ? "max-w-[768px]" : signingUp ? "max-w-[540px]" : "max-w-[468px]",
                  !bare && "p-10 max-[540px]:px-5 max-[540px]:py-0"
                )
          )}
        >
          {steps[shown]()}
        </div>
      </main>
      {toast && (
        <p
          role="status"
          className="fixed inset-x-0 bottom-12 z-20 mx-auto flex w-max max-w-[calc(100%-32px)] items-center gap-3 rounded-[8px] bg-(--toast) px-4 py-3 text-[14px] leading-6 text-(--toast-ink) shadow-[0_1px_4px_rgb(183_187_219/0.14),0_8px_12px_rgb(14_14_45/0.08),0_14px_20px_rgb(4_4_52/0.02)] [animation:lilac-in_500ms_both,lilac-out_500ms_3500ms_forwards] motion-reduce:[animation:lilac-fade-in_500ms_both,lilac-out_500ms_3500ms_forwards]"
          onAnimationEnd={(event) => event.animationName === "lilac-out" && setToast("")}
        >
          <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-(--tick) text-(--tick-ink)">
            <CheckIcon play="none" size={12} />
          </span>
          {toast}
        </p>
      )}
    </div>
  )
}

/* ---- The log in ---- */

function LogIn({
  focus,
  defaultEmail,
  passkeyHelpHref,
  privacyHref,
  onTyped,
  onForgot,
  onLogIn,
  onPasskey,
}: {
  focus: boolean
  defaultEmail: string
  passkeyHelpHref: string
  privacyHref: string
  /** Called when they leave the field, so the other steps start with what is in it. */
  onTyped: (email: string) => void
  onForgot: (email: string) => void
  onLogIn: (details: { email: string; password: string }) => Answer
  onPasskey?: () => Answer
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState("")
  const [wrong, setWrong] = React.useState<{ email?: string; password?: string }>({})
  const { pending, call, setError, error } = useCall()
  const passkey = useCall()
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const problem = wrong.email || error

  return (
    <>
      <div className="px-10 pt-10">
        <Title>Log in</Title>
      </div>
      <form
        method="post"
        noValidate
        className="px-10 pb-6"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending || passkey.pending || !emailField.current) return
          const found = { email: checkEmail(emailField.current), password: password ? "" : "Enter your password" }
          setWrong(found)
          setError("")
          if (found.email) return emailField.current.focus()
          if (found.password) return passwordField.current?.focus()
          if (await call(() => onLogIn({ email: emailField.current!.value, password }))) emailField.current?.focus()
        }}
      >
        <Field
          ref={emailField}
          label="Email"
          name="email"
          type="email"
          autoComplete={onPasskey ? "username webauthn" : "username"}
          autoFocus={focus}
          value={email}
          error={problem}
          onChange={(event) => {
            setEmail(event.target.value)
            setWrong({ ...wrong, email: "" })
            setError("")
          }}
          onBlur={(event) => onTyped(event.target.value.trim())}
        />
        <div className="mt-4">
          <Password
            ref={passwordField}
            label="Password"
            autoComplete="current-password"
            value={password}
            error={wrong.password}
            onChange={(event) => {
              setPassword(event.target.value)
              setWrong({ ...wrong, password: "" })
              setError("")
            }}
          />
        </div>
        <button type="button" className={cn(link, tiny, "mt-1 block text-ink-3 hover:underline")} onClick={() => onForgot(email.trim())}>
          Forgot password?
        </button>
        <Submit pending={pending} dim={passkey.pending || !email || !password || Boolean(problem)} className="mt-8">
          Log in
        </Submit>
      </form>
      <div className="border-t border-line-soft px-10 pt-6 pb-10">
        {onPasskey && (
          <>
            <button
              type="button"
              aria-busy={passkey.pending}
              aria-disabled={pending}
              className={cn(secondary, "ps-7")}
              onClick={() => !pending && !passkey.pending && passkey.call(onPasskey)}
            >
              <Busy pending={passkey.pending}>
                <KeyIcon play="none" size={14} />
                Continue with passkey
              </Busy>
            </button>
            <Problem>{passkey.error}</Problem>
            <p className={cn(small, "mt-4 text-ink-2")}>
              Log in safely with one click, your face or your fingerprint.{" "}
              <a href={passkeyHelpHref} data-icon-trigger className={cn(link, "whitespace-nowrap underline hover:text-ink")}>
                Learn how to set it up
                <ArrowUpRightIcon size={12} className="ms-1 inline align-[-1px]" />
              </a>
            </p>
          </>
        )}
        <p className={cn(small, onPasskey && "mt-4")}>
          <a href={privacyHref} className={cn(link, "text-ink-2 underline hover:text-ink")}>
            Privacy policy
          </a>
        </p>
      </div>
    </>
  )
}

/* ---- The other forms ---- */

/** Trims the email in place. Answers what is wrong with it. */
function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address"
  if (!field.validity.valid) return "That email address is not complete"
  return ""
}

function ResetForm({
  focus,
  defaultEmail,
  onTyped,
  onEmail,
}: {
  focus: boolean
  defaultEmail: string
  /** Called when they leave the field, so it is there when they come back. */
  onTyped: (email: string) => void
  onEmail: (email: string) => Answer
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !field.current) return
        const wrong = checkEmail(field.current)
        if (wrong) setError(wrong)
        else if (!(await call(() => onEmail(field.current!.value)))) return
        field.current?.focus()
      }}
    >
      <Field
        ref={field}
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        autoFocus={focus}
        value={email}
        error={error}
        onBlur={() => onTyped(email.trim())}
        onChange={(event) => {
          setEmail(event.target.value)
          setError("")
        }}
      />
      <Submit pending={pending} dim={!email || Boolean(error)} className="mt-8">
        Reset password
      </Submit>
    </form>
  )
}

function NameForm({
  focus,
  value,
  onTyped,
  onName,
}: {
  focus: boolean
  value: { firstName: string; lastName: string }
  /** Called when they leave a field, so it is there when they come back. */
  onTyped: (name: { firstName: string; lastName: string }) => void
  onName: (name: { firstName: string; lastName: string }) => void
}) {
  const [name, setName] = React.useState(value)
  const [wrong, setWrong] = React.useState({ firstName: "", lastName: "" })
  const first = React.useRef<HTMLInputElement>(null)
  const last = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      onBlur={() => onTyped(name)}
      onSubmit={(event) => {
        event.preventDefault()
        const typed = { firstName: name.firstName.trim(), lastName: name.lastName.trim() }
        const found = {
          firstName: typed.firstName ? "" : "Enter your first name",
          lastName: typed.lastName ? "" : "Enter your last name",
        }
        setWrong(found)
        if (found.firstName) return first.current?.focus()
        if (found.lastName) return last.current?.focus()
        onName(typed)
      }}
    >
      <div className="grid grid-cols-2 items-start gap-4 max-[400px]:grid-cols-1">
        <Field
          ref={first}
          label="First name"
          name="given-name"
          autoComplete="given-name"
          autoFocus={focus}
          value={name.firstName}
          error={wrong.firstName}
          onChange={(event) => {
            setName({ ...name, firstName: event.target.value })
            setWrong({ ...wrong, firstName: "" })
          }}
        />
        <Field
          ref={last}
          label="Last name"
          name="family-name"
          autoComplete="family-name"
          value={name.lastName}
          error={wrong.lastName}
          onChange={(event) => {
            setName({ ...name, lastName: event.target.value })
            setWrong({ ...wrong, lastName: "" })
          }}
        />
      </div>
      <Submit pending={false} dim={false} className="mt-8">
        Next
      </Submit>
    </form>
  )
}

function AccountForm({
  focus,
  defaultEmail,
  min,
  termsHref,
  privacyHref,
  onTyped,
  onAccount,
}: {
  focus: boolean
  defaultEmail: string
  min: number
  termsHref: string
  privacyHref: string
  onTyped: (email: string) => void
  onAccount: (details: { email: string; password: string }) => Answer
}) {
  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState("")
  const [wrong, setWrong] = React.useState({ email: "", password: false })
  const { pending, error, setError, call } = useCall()
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)
  const under = cn(link, "underline hover:text-ink")

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending || !emailField.current) return
        const found = { email: checkEmail(emailField.current), password: password.length < min }
        setWrong(found)
        setError("")
        if (found.email) return emailField.current.focus()
        if (found.password) return passwordField.current?.focus()
        if (await call(() => onAccount({ email: emailField.current!.value, password }))) emailField.current?.focus()
      }}
    >
      <Field
        ref={emailField}
        label="Work email"
        name="email"
        type="email"
        autoComplete="username"
        autoFocus={focus}
        value={email}
        error={wrong.email || error}
        onChange={(event) => {
          setEmail(event.target.value)
          setWrong({ ...wrong, email: "" })
          setError("")
        }}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <div className="mt-4">
        <Password
          ref={passwordField}
          label="Password"
          autoComplete="new-password"
          value={password}
          rule={{ text: `Minimum ${min} characters`, met: password.length >= min, broken: wrong.password }}
          onChange={(event) => {
            setPassword(event.target.value)
            setWrong({ ...wrong, password: false })
          }}
        />
      </div>
      <Submit pending={pending} dim={false} className="mt-8">
        Create account
      </Submit>
      <p className={cn(tiny, "mt-6 text-ink-3")}>
        By choosing &quot;Create account&quot;, you agree to the{" "}
        <a href={termsHref} className={under}>
          terms of use
        </a>{" "}
        and the{" "}
        <a href={privacyHref} className={under}>
          privacy policy
        </a>
        , and to get messages about your account by email.
      </p>
    </form>
  )
}

function NewPassword({ focus, email, min, onPassword }: { focus: boolean; email: string; min: number; onPassword: (password: string) => Answer }) {
  const [password, setPassword] = React.useState("")
  const [broken, setBroken] = React.useState(false)
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        setBroken(password.length < min)
        setError("")
        if (password.length >= min && !(await call(() => onPassword(password)))) return
        field.current?.focus()
      }}
    >
      {/* Tells a password manager which account this is for. */}
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <Password
        ref={field}
        label="New password"
        autoComplete="new-password"
        autoFocus={focus}
        value={password}
        error={error}
        rule={{ text: `Minimum ${min} characters`, met: password.length >= min, broken }}
        onChange={(event) => {
          setPassword(event.target.value)
          setBroken(false)
          setError("")
        }}
      />
      <Submit pending={pending} dim={!password} className="mt-8">
        Save password
      </Submit>
    </form>
  )
}

function OneField({
  focus,
  label,
  missing,
  hint,
  note,
  pattern,
  defaultValue = "",
  placeholder,
  autoComplete,
  onTyped,
  onValue,
}: {
  focus: boolean
  label: string
  missing: string
  hint?: string
  note?: string
  pattern?: RegExp
  defaultValue?: string
  placeholder?: string
  autoComplete: string
  /** Called when they leave the field, so it is there when they come back. */
  onTyped: (value: string) => void
  onValue: (value: string) => Answer
}) {
  const [value, setValue] = React.useState(defaultValue)
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const typed = value.trim()
        if (!typed) setError(missing)
        else if (pattern && !pattern.test(typed)) setError("Use only numbers, letters and dashes")
        else if (!(await call(() => onValue(typed)))) return
        field.current?.focus()
      }}
    >
      <Field
        ref={field}
        label={label}
        name={label.toLowerCase().replace(" ", "-")}
        autoComplete={autoComplete}
        autoCapitalize={pattern ? "none" : undefined}
        spellCheck={false}
        autoFocus={focus}
        placeholder={placeholder}
        value={value}
        error={error}
        hint={hint}
        onChange={(event) => {
          setValue(event.target.value)
          setError("")
        }}
        onBlur={() => onTyped(value)}
      />
      <Submit pending={pending} dim={!value.trim() || Boolean(error)} className="mt-8">
        Next
      </Submit>
      {note && <p className={cn(tiny, "mt-6 text-ink-3")}>{note}</p>}
    </form>
  )
}

/* ---- Codes ---- */

/**
 * One field for six digits, with a dash after the third. A faint 000-000
 * sits under it and is used up as the digits arrive.
 */
function CodeInput({
  value,
  error,
  ref,
  onValue,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange"> & {
  /** The digits alone. */
  value: string
  error?: boolean
  onValue: (digits: string) => void
}) {
  const shown = value.length > 3 ? `${value.slice(0, 3)}-${value.slice(3)}` : value
  const type = "text-[38px] leading-[60px] tracking-[12px] tabular-nums"

  return (
    <div className="relative h-16 w-[268px] max-w-full shrink-0">
      <input
        ref={ref}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={7}
        aria-invalid={error ? true : undefined}
        className={cn(
          "size-full rounded-[8px] border-b border-line bg-field pb-0.5 ps-[15px] text-ink outline-none",
          "focus:outline-solid focus:outline-2 focus:-outline-offset-1 focus:outline-(--focus) aria-invalid:outline-solid aria-invalid:outline-2 aria-invalid:-outline-offset-1 aria-invalid:outline-(--alert) read-only:text-ink-3",
          type
        )}
        value={shown}
        onChange={(event) => onValue(event.target.value.replace(/\D/g, "").slice(0, 6))}
        {...props}
      />
      <span aria-hidden className={cn("pointer-events-none absolute top-0 start-[15px] h-[62px] whitespace-pre", type)}>
        <span className="invisible">{shown}</span>
        <span className="text-(--ghost)">{"000-000".slice(shown.length)}</span>
      </span>
    </div>
  )
}

function CodeForm({
  focus,
  submit,
  under,
  onCode,
}: {
  focus: boolean
  submit: string
  under: React.ReactNode
  onCode: (code: string) => Answer
}) {
  const [code, setCode] = React.useState("")
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        if (code.length < 6) setError("Enter all six digits of the code")
        else if (!(await call(() => onCode(code)))) return
        field.current?.focus()
      }}
    >
      <CodeInput
        ref={field}
        aria-label="6 digit code"
        aria-describedby={error ? `${id}-error` : undefined}
        autoFocus={focus}
        value={code}
        error={Boolean(error)}
        onValue={(digits) => {
          setCode(digits)
          setError("")
        }}
      />
      <Problem id={`${id}-error`} plain>
        {error}
      </Problem>
      {under}
      <Submit pending={pending} dim={code.length < 6 || Boolean(error)}>
        {submit}
      </Submit>
    </form>
  )
}

function BackupForm({ focus, under, onCode }: { focus: boolean; under: React.ReactNode; onCode: (code: string) => Answer }) {
  const [code, setCode] = React.useState("")
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  return (
    <form
      method="post"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        if (code.length < 19) setError("Enter the whole code")
        else if (!(await call(() => onCode(code)))) return
        field.current?.focus()
      }}
    >
      <input
        ref={field}
        aria-label="Backup code"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        autoFocus={focus}
        placeholder="ABCD-EFGH-IJKL-MNOP"
        className={cn(box, "h-14 text-[19px] tracking-[1.5px] uppercase placeholder:text-(--ghost) max-sm:text-[16px]")}
        value={code}
        onChange={(event) => {
          const letters = event.target.value.replace(/[^a-z0-9]/gi, "").slice(0, 16).toUpperCase()
          setCode(letters.match(/.{1,4}/g)?.join("-") ?? "")
          setError("")
        }}
      />
      <Problem id={`${id}-error`}>{error}</Problem>
      {under}
      <Submit pending={pending} dim={code.length < 19 || Boolean(error)}>
        Log in
      </Submit>
    </form>
  )
}

function Trust({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  const id = React.useId()

  return (
    <div className="mt-4 mb-6 flex items-center gap-3 text-[14px] leading-5">
      <Checkbox
        id={id}
        className={cn("size-[18px] rounded-[4px] border-line focus-visible:ring-0", ring)}
        checked={checked}
        onCheckedChange={(next) => onChange(next === true)}
      />
      <label htmlFor={id}>Skip the code here for 30 days</label>
    </div>
  )
}

/* ---- After the account is made ---- */

/** Answers whether it worked. On a page without https there is no clipboard at all. */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

function SetUpCode({
  focus,
  setupKey,
  qr,
  guideHref,
  onCode,
}: {
  focus: boolean
  setupKey?: string
  qr?: React.ReactNode
  guideHref: string
  onCode: (code: string) => Answer
}) {
  const [code, setCode] = React.useState("")
  const [copied, setCopied] = React.useState("")
  const { pending, error, setError, call } = useCall()
  const field = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const number = (n: number, text: string) => (
    <p className="flex items-center gap-3 text-[15px] leading-6 text-ink">
      <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-fill text-[12px] text-ink-2">
        {n}
      </span>
      {text}
    </p>
  )

  async function send(digits: string) {
    if (await call(() => onCode(digits))) field.current?.focus()
  }

  return (
    <>
      <Heading focus={focus}>Set up your authentication app</Heading>
      <p className="mt-4 text-[15px] leading-6">
        Each time you log in, you will type a code that an app on your phone makes. Not sure which app to use?{" "}
        <a href={guideHref} className={cn(link, "text-(--link) underline")}>
          Read our guide
        </a>
        .
      </p>
      <ol className="mt-8 grid gap-6">
        <li>{number(1, "Open your authentication app and add an account")}</li>
        <li>
          {number(2, qr ? "Scan this QR code with the app" : "Type this key into the app")}
          <div className="mt-3 flex flex-wrap items-center gap-4 ps-9">
            {qr && (
              <div role="img" aria-label="QR code for your authentication app" className="size-[104px] shrink-0 rounded-[8px] border border-line-soft bg-(--paper) p-2 *:size-full">
                {qr}
              </div>
            )}
            {setupKey && (
              <div className="min-w-0">
                {qr && <p className={cn(tiny, "text-ink-3")}>Or type this key into the app</p>}
                <button
                  type="button"
                  data-icon-trigger
                  className={cn("mt-1 flex max-w-full cursor-pointer items-center gap-2 rounded-[8px] bg-(--well) px-3 py-2 text-start font-mono text-[13px] leading-5 break-all text-ink-2 hover:text-ink", ring)}
                  onClick={async () => {
                    setCopied((await copy(setupKey.replace(/\s/g, ""))) ? "Key copied" : "The key was not copied. Type it in instead.")
                  }}
                >
                  <CopyIcon size={14} className="shrink-0" />
                  {setupKey}
                </button>
                <p role="status" className={cn(tiny, "text-ink-3")}>
                  {copied}
                </p>
              </div>
            )}
          </div>
        </li>
        <li>
          {number(3, "Enter the code the app shows")}
          <form
            method="post"
            noValidate
            className="mt-3 ps-9 max-[400px]:ps-0"
            onSubmit={(event) => {
              event.preventDefault()
              if (pending) return
              if (code.length < 6) return setError("Enter all six digits of the code")
              send(code)
            }}
          >
            <div className="flex items-center gap-3">
              <CodeInput
                ref={field}
                aria-label="6 digit code"
                aria-describedby={error ? `${id}-error` : undefined}
                autoFocus={focus}
                readOnly={pending}
                value={code}
                error={Boolean(error)}
                onValue={(digits) => {
                  setCode(digits)
                  setError("")
                  /* The sixth digit sends it. */
                  if (digits.length === 6 && digits !== code) send(digits)
                }}
              />
              {pending && <Ring />}
            </div>
            <Problem id={`${id}-error`} plain>
              {error}
            </Problem>
          </form>
        </li>
      </ol>
    </>
  )
}

function BackupCodes({
  focus,
  appName,
  codes,
  skin,
  onDone,
}: {
  focus: boolean
  appName: string
  codes: string[]
  /** The look again, for the question that opens outside the screen. */
  skin: string
  onDone: () => void
}) {
  const [saved, setSaved] = React.useState(false)
  const [asking, setAsking] = React.useState(false)
  const [said, setSaid] = React.useState("")
  const done = React.useRef<HTMLButtonElement>(null)

  function download() {
    const url = URL.createObjectURL(new Blob([`${appName} backup codes\n\n${codes.join("\n")}\n`], { type: "text/plain" }))
    const file = document.createElement("a")
    file.href = url
    file.download = "backup-codes.txt"
    file.click()
    /* Safari reads it after the click, so it can't go at once. */
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setSaved(true)
    setSaid("Codes downloaded")
  }

  const tool = cn(
    "flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 text-[14px] text-ink-2 hover:bg-fill hover:text-ink max-[360px]:gap-1.5 max-[360px]:text-[13px]",
    ring,
    "focus-visible:-outline-offset-2"
  )

  return (
    <>
      <Heading focus={focus}>Save your backup codes</Heading>
      <p className="mt-4 text-[15px] leading-6">
        These get you in if you cannot reach your authentication app. Each code works once, and old codes stop working.
      </p>
      <p className="mt-4 text-[15px] leading-6">Keep them in a password manager, or print a copy and put it somewhere safe.</p>
      <div className="mt-6 overflow-hidden rounded-[8px] border border-line-soft">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1 bg-(--well) px-4 py-4 text-center font-mono text-[13px] leading-5 text-ink-2 max-[420px]:grid-cols-1">
          {codes.map((code) => (
            <li key={code}>{code}</li>
          ))}
        </ul>
        <div className="flex divide-x divide-line-soft border-t border-line-soft">
          <button
            type="button"
            className={tool}
            onClick={async () => {
              if (!(await copy(codes.join("\n")))) return setSaid("The codes were not copied. Print or download them.")
              setSaved(true)
              setSaid("Codes copied")
            }}
          >
            <CopyIcon />
            Copy
          </button>
          <button
            type="button"
            className={tool}
            onClick={() => {
              setSaved(true)
              window.print()
            }}
          >
            <PrinterIcon />
            Print
          </button>
          <button type="button" className={tool} onClick={download}>
            <DownloadIcon />
            Download
          </button>
        </div>
      </div>
      <p role="status" className={cn(small, "mt-2 h-5 text-center text-ink-3")}>
        {said}
      </p>
      <div className="mt-2 flex justify-center">
        <button ref={done} type="button" className={cn(primary, wide)} onClick={() => (saved ? onDone() : setAsking(true))}>
          Done
        </button>
      </div>
      <Dialog open={asking} onOpenChange={setAsking}>
        <DialogContent
          data-density="comfortable"
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            done.current?.focus()
          }}
          className={cn(skin, "gap-0 rounded-[12px]! border-0 bg-surface p-10 max-sm:p-6 sm:max-w-[468px]")}
        >
          <DialogTitle className="text-[19px] leading-7 font-normal tracking-normal text-ink">Have you saved your backup codes?</DialogTitle>
          <DialogDescription className="mt-4 text-[14px] leading-5 text-(--body)">
            Without them, getting back in takes much longer if you lose your authentication app. Print them, keep them in a password manager, or
            download them to a computer only you use.
          </DialogDescription>
          <button type="button" className={cn(action, "mt-4 flex w-fit items-center gap-1.5 text-[14px]")} onClick={() => setAsking(false)}>
            <ChevronLeftIcon play="none" size={12} />
            Go back
          </button>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button type="button" className={cn(secondary, "px-6 text-(--link)")} onClick={onDone}>
              Skip
            </button>
            <button
              type="button"
              className={cn(primary, "px-6")}
              onClick={() => {
                download()
                setAsking(false)
              }}
            >
              <DownloadIcon size={14} />
              Download
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

/** Rings of a fingertip, drawn as arcs that stop at different places. */
const RIDGES = [
  "M58 66a7 7 0 0 1 14 0c0 12 2 20 7 26",
  "M51 70v-5a14 14 0 0 1 28 0c0 9 2 16 7 20",
  "M65 66v6c0 14 4 24 10 30",
  "M58 75c0 13 3 23 9 31",
  "M44 80c1-5 1-9 1-15a20 20 0 0 1 40 0c0 6 1 10 3 14",
  "M50 80c0 10 3 19 7 26",
  "M39 68c0-20 11-32 26-32 14 0 26 11 26 29 0 3 0 5 1 8",
  "M43 89c1 5 3 9 5 13",
  "M36 80c1-3 1-6 1-8",
  "M40 42c6-8 15-13 25-13 9 0 16 3 22 9",
]

function AddPasskey({ focus, passkeyHelpHref, onAdd, onSkip }: { focus: boolean; passkeyHelpHref: string; onAdd: () => Answer; onSkip: () => void }) {
  const { pending, error, call } = useCall()
  const id = React.useId()
  const reasons = [
    { icon: <ClockIcon play="none" />, text: "Logging in takes less time" },
    { icon: <LockIcon play="none" />, text: "No password or code to type" },
    { icon: <SparklesIcon play="none" />, text: "Set up in seconds" },
  ]

  return (
    <div className="grid gap-10 p-10 max-[540px]:px-5 max-[540px]:py-0 md:grid-cols-[minmax(0,1fr)_280px]">
      <div className="self-center">
        <Heading focus={focus}>Log in faster with passkeys</Heading>
        <p className="mt-2 text-[14px] leading-5">One click to log in with your face, your fingerprint, a security key and more.</p>
        <a href={passkeyHelpHref} data-icon-trigger className={cn(link, "mt-2 flex w-fit items-center gap-1 text-[14px] leading-5 text-(--link) hover:underline")}>
          Learn more
          <ChevronRightIcon size={12} />
        </a>
        <ul className="mt-6 grid gap-1 text-[14px] leading-6">
          {reasons.map((one) => (
            <li key={one.text} className="flex items-center gap-2">
              <span className="text-brand">{one.icon}</span>
              {one.text}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" aria-busy={pending} className={cn(primary, wide, pending && pale)} onClick={() => !pending && call(onAdd)}>
            <Busy pending={pending}>Add passkey</Busy>
          </button>
          <button type="button" className={cn(button, wide, "text-(--link) hover:bg-fill")} onClick={onSkip}>
            Not now
          </button>
        </div>
        <Problem>{error}</Problem>
      </div>
      <div aria-hidden className="grid h-[360px] place-items-center rounded-[18px] border border-line-soft bg-linear-to-b from-(--field) to-(--page) max-md:hidden">
        <div className="grid size-[170px] place-items-center rounded-full bg-surface shadow-[0_10px_30px_rgb(4_4_52/0.1),inset_0_0_20px_rgb(112_115_147/0.08)]">
          <svg viewBox="0 0 130 130" className="size-[130px]" fill="none" strokeWidth="1.5" strokeLinecap="round">
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0.2" style={{ stopColor: "var(--print-top)" }} />
              <stop offset="0.85" style={{ stopColor: "var(--print-end)" }} />
            </linearGradient>
            <g stroke={`url(#${id})`}>
              {RIDGES.map((ridge) => (
                <path key={ridge} d={ridge} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* ---- The parts ---- */

/** The heading of a card. With `focus` it takes focus, on a step with no field to start in. */
function Title({ children, under, focus = false }: { children: string; under?: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])

  return (
    <div className="mb-8">
      <h1 ref={heading} tabIndex={-1} className="text-[19px] leading-7 text-balance text-ink outline-none">
        {children}
      </h1>
      {under && <p className="mt-2 text-[14px] leading-5 tracking-[0.06px] text-ink-3">{under}</p>}
    </div>
  )
}

/** The larger heading of the steps that fill the page. */
function Heading({ children, focus }: { children: string; focus: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    /* A step with a field of its own has already put focus there. */
    if (focus && !document.activeElement?.matches("input")) heading.current?.focus()
  }, [focus])

  return (
    <h1 ref={heading} tabIndex={-1} className="text-[28px] leading-9 text-balance text-ink outline-none">
      {children}
    </h1>
  )
}

function Email({ children }: { children: string }) {
  return <span className="break-words text-ink">{children}</span>
}

function Field({
  label,
  error,
  hint,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: string
  hint?: string
}) {
  const id = React.useId()

  return (
    <div className="min-w-0">
      <label htmlFor={id} className={cn(small, "block h-6 text-ink-2")}>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(box, "placeholder:text-(--ghost)")}
        {...props}
      />
      <Problem id={`${id}-error`}>{error}</Problem>
      {hint && !error && (
        <p id={`${id}-hint`} className={cn(tiny, "mt-1 text-ink-3")}>
          {hint}
        </p>
      )}
    </div>
  )
}

/** A password with its own button to show it, joined on at the end. */
function Password({
  label,
  error,
  rule,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: string
  /** What a new password needs, under the field. */
  rule?: { text: string; met: boolean; broken: boolean }
}) {
  const [shown, setShown] = React.useState(false)
  const id = React.useId()
  const bad = Boolean(error) || rule?.broken

  return (
    <div>
      <label htmlFor={id} className={cn(small, "block h-6", rule?.broken ? "text-(--danger)" : "text-ink-2")}>
        {label}
      </label>
      <div className="flex">
        <input
          id={id}
          name="password"
          type={shown ? "text" : "password"}
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={bad ? true : undefined}
          aria-describedby={cn(error && `${id}-error`, rule && `${id}-rule`) || undefined}
          className={cn(box, "relative flex-1 rounded-e-none border-e-0 focus:z-10 focus:border-e-0")}
          {...props}
        />
        <button
          type="button"
          data-icon-trigger
          aria-label={shown ? "Hide password" : "Show password"}
          className={cn(
            "grid h-10 w-11 shrink-0 cursor-pointer place-items-center rounded-e-[8px] border border-line bg-field text-ink-3 hover:bg-(--field-on) focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-(--focus)",
            bad && "border-(--alert)"
          )}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon variant="solid" size={18} /> : <EyeIcon variant="solid" size={18} />}
        </button>
      </div>
      <Problem id={`${id}-error`}>{error}</Problem>
      {rule && (
        <p
          id={`${id}-rule`}
          role={rule.broken ? "alert" : undefined}
          className={cn(tiny, "mt-1 flex items-center gap-1.5", rule.met ? "text-(--ok)" : rule.broken ? "text-(--danger)" : "text-ink-3")}
        >
          {rule.met ? <CheckIcon play="mount" size={13} /> : rule.broken && <TriangleAlertIcon play="none" variant="solid" size={13} className="text-(--alert)" />}
          {rule.text}
          <span className="sr-only">{rule.met ? ", done" : ""}</span>
        </p>
      )}
    </div>
  )
}

/** The three dots, over the words they stand in for. */
function Busy({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <>
      <span className={cn("flex items-center gap-2", pending && "invisible")}>{children}</span>
      {pending && (
        <span className="absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 60 20" aria-hidden className="h-5 w-[60px]" fill="currentColor">
            {[7, 30, 53].map((x, n) => (
              <circle
                key={x}
                cx={x}
                cy="16"
                r="4"
                className="[animation:lilac-wave_1.5s_cubic-bezier(0.05,0.2,0.35,1)_infinite_both] motion-reduce:-translate-y-1.5 motion-reduce:[animation:none]"
                style={{ animationDelay: `${n * 0.1}s` }}
              />
            ))}
          </svg>
          <span className="sr-only">Loading</span>
        </span>
      )}
    </>
  )
}

/** The ring that turns beside a code while it is checked. */
function Ring() {
  return (
    <span role="status" className="shrink-0 text-brand">
      <svg viewBox="0 0 24 24" aria-hidden className="size-[25px] animate-spin [animation-duration:0.8s] motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" className="opacity-25" />
        <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
      </svg>
      <span className="sr-only">Checking</span>
    </span>
  )
}

/** The main button of a form. It looks faint until there is something to send, and still says why if pressed. */
function Submit({ pending, dim, className, children }: { pending: boolean; dim: boolean; className?: string; children: React.ReactNode }) {
  return (
    <button type="submit" aria-busy={pending} className={cn(primary, wide, (dim || pending) && pale, pending && "pointer-events-none", className)}>
      <Busy pending={pending}>{children}</Busy>
    </button>
  )
}

/** A step that is one button: a passkey, or "I opened the link". */
function Act({ label, icon, onAct }: { label: string; icon?: React.ReactNode; onAct: () => Answer }) {
  const { pending, error, call } = useCall()

  return (
    <div>
      <button type="button" aria-busy={pending} className={cn(primary, wide, pending && pale)} onClick={() => !pending && call(onAct)}>
        <Busy pending={pending}>
          {icon}
          {label}
        </Busy>
      </button>
      <Problem>{error}</Problem>
    </div>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ justSent, onResend }: { justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <div className="mt-4">
      <button
        type="button"
        className={cn(action, "block text-[14px] tabular-nums max-[540px]:mx-auto", left > 0 && "cursor-default text-ink-3 hover:no-underline")}
        aria-disabled={off}
        onClick={send}
      >
        {pending ? "Sending" : left > 0 ? `Send it again in ${left}s` : "Send the email again"}
      </button>
      <span role="status" className="sr-only">
        {sent && "Email sent"}
      </span>
      <Problem>{error}</Problem>
    </div>
  )
}

/** `plain` leaves out the sign, as under a code. */
function Problem({ children, id, plain = false }: { children?: React.ReactNode; id?: string; plain?: boolean }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("mt-1 flex items-start gap-1.5 text-(--danger)", plain ? small : tiny)}>
      {!plain && <TriangleAlertIcon play="none" variant="solid" size={13} className="mt-[3px] ms-px shrink-0 text-(--alert)" />}
      {children}
    </p>
  )
}

export { LilacAuthScreen, type LilacAuthActions, type LilacAuthLink, type LilacAuthStep }
