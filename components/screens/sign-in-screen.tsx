"use client"

import * as React from "react"

import { SignIn, type Provider } from "@/components/blocks/sign-in"
import { VerifyCode } from "@/components/blocks/verify-code"

const linkClasses =
  "rounded-sm text-ink-2 underline-offset-4 transition-colors duration-(--motion-fast) outline-none hover:text-ink hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"

/*
 * The whole way in: email and password, then the code from an email. Going
 * back keeps the email. Leave onVerify out to sign in without a code.
 */
function SignInScreen({
  appName = "Acme",
  logo,
  onSignIn,
  onProvider,
  onVerify,
  onResend,
  onDone,
  homeHref = "/",
  forgotHref = "/forgot-password",
  signUpHref = "/sign-up",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Check the password and send the code. Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<string | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Check the code. Return nothing when it worked, or the message to show. Leave out to skip this step. */
  onVerify?: (code: string, email: string) => Promise<string | void>
  onResend?: (email: string) => Promise<string | void>
  /** Signed in. Go to the app. */
  onDone?: () => void
  homeHref?: string
  forgotHref?: string
  signUpHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
}) {
  const [step, setStep] = React.useState<"sign-in" | "code">("sign-in")
  const [email, setEmail] = React.useState("")

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-[length:var(--fs-ui)] text-ink">
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <a href={homeHref} className="flex items-center gap-2.5 rounded-sm font-semibold tracking-[-0.01em] outline-none focus-visible:ring-3 focus-visible:ring-brand/25">
          {logo ?? (
            <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
              {appName.slice(0, 1)}
            </span>
          )}
          {appName}
        </a>
        <a href={helpHref} className={linkClasses}>
          Help
        </a>
      </header>

      <main className="grid flex-1 place-items-center px-4 py-8">
        <h1 className="sr-only">{step === "code" ? "Enter the code" : `Sign in to ${appName}`}</h1>
        {/* Keyed by the step, so the next card fades in as a new one. */}
        <div key={step} className="w-full max-w-[400px] animate-in fade-in-0 duration-(--motion-slow) ease-plain">
          {step === "code" && onVerify ? (
            <VerifyCode
              autoFocus
              email={email}
              onVerify={async (code) => {
                const message = await onVerify(code, email)
                if (message) return message
                onDone?.()
              }}
              onResend={async () => onResend?.(email)}
              onChangeEmail={() => setStep("sign-in")}
            />
          ) : (
            <SignIn
              appName={appName}
              defaultEmail={email}
              forgotHref={forgotHref}
              signUpHref={signUpHref}
              onSignIn={async (details) => {
                const message = await onSignIn(details)
                if (message) return message
                setEmail(details.email)
                if (onVerify) setStep("code")
                else onDone?.()
              }}
              onProvider={
                onProvider &&
                (async (provider) => {
                  const message = await onProvider(provider)
                  if (message) return message
                  onDone?.()
                })
              }
            />
          )}
        </div>
      </main>

      <footer className="flex shrink-0 flex-wrap justify-center gap-x-5 gap-y-1 px-5 pt-2 pb-7 text-[13px]">
        <a href={termsHref} className={linkClasses}>
          Terms
        </a>
        <a href={privacyHref} className={linkClasses}>
          Privacy
        </a>
      </footer>
    </div>
  )
}

export { SignInScreen }
