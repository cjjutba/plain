"use client"

import * as React from "react"

import { problemIn, type Answer } from "@/lib/block-hooks"
import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import type { Provider } from "@/components/blocks/provider-buttons"
import { SignIn } from "@/components/blocks/sign-in"
import { VerifyCode } from "@/components/blocks/verify-code"

/*
 * The whole way in: email and password, then the code from an email. Going
 * back keeps the email. Leave onVerify out to sign in without a code.
 */
function SignInScreen({
  appName,
  logo,
  onSignIn,
  onProvider,
  providers,
  onVerify,
  onResend,
  onDone,
  homeHref = "/",
  forgotHref = "/forgot-password",
  signUpHref = "/sign-up",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
  onNavigate,
}: {
  /** The name at the top and in the title. */
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Check the password and send the code. Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. Google and GitHub when left out. */
  providers?: Provider[]
  /** Check the code. Return nothing when it worked, or the message to show. Leave out to skip this step. */
  onVerify?: (code: string, email: string) => Promise<Answer> | Answer
  /** Send another code. Leave out to hide the button. */
  onResend?: (email: string) => Promise<Answer> | Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
  homeHref?: string
  forgotHref?: string
  signUpHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  const [step, setStep] = React.useState<"sign-in" | "code">("sign-in")
  const [email, setEmail] = React.useState("")

  return (
    <AuthLayout
      title={step === "code" ? "Check your email" : appName ? `Sign in to ${appName}` : "Sign in"}
      heading={false}
      appName={appName}
      logo={logo}
      action={
        <AuthLink href={helpHref} onNavigate={onNavigate}>
          Help
        </AuthLink>
      }
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
      onNavigate={onNavigate}
    >
      {step === "code" && onVerify ? (
        <VerifyCode
          autoFocus
          email={email}
          onVerify={async (code) => {
            const message = await onVerify(code, email)
            if (problemIn(message)) return message
            onDone?.()
          }}
          onResend={onResend && (() => onResend(email))}
          onChangeEmail={() => setStep("sign-in")}
        />
      ) : (
        <SignIn
          appName={appName}
          defaultEmail={email}
          forgotHref={forgotHref}
          signUpHref={signUpHref}
          onNavigate={onNavigate}
          onSignIn={async (details) => {
            const message = await onSignIn(details)
            if (problemIn(message)) return message
            setEmail(details.email)
            if (onVerify) setStep("code")
            else onDone?.()
          }}
          providers={providers}
          onProvider={
            onProvider &&
            (async (provider) => {
              const message = await onProvider(provider)
              if (problemIn(message)) return message
              onDone?.()
            })
          }
        />
      )}
    </AuthLayout>
  )
}

export { SignInScreen }
