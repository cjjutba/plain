"use client"

import * as React from "react"

import { problemIn, type Answer } from "@/lib/block-hooks"
import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { EmailSignIn } from "@/components/blocks/email-sign-in"
import type { Provider } from "@/components/blocks/provider-buttons"
import { VerifyCode } from "@/components/blocks/verify-code"

/*
 * Sign in without a password: the email, then the code from it. The form sits
 * on the page itself, with no card. Going back keeps the email.
 */
function EmailSignInScreen({
  appName,
  logo,
  onEmail,
  onProvider,
  providers,
  onVerify,
  onDone,
  homeHref = "/",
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
  /** Send the code, also when they ask for another. Return nothing when it worked, or the message to show. */
  onEmail: (email: string) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Check the code. Return nothing when it worked, or the message to show. */
  onVerify: (code: string, email: string) => Promise<Answer> | Answer
  /** Signed in. Go to the app. */
  onDone?: () => void
  homeHref?: string
  signUpHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  const [step, setStep] = React.useState<"email" | "code">("email")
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
      className="bg-page"
    >
      {step === "code" ? (
        <VerifyCode
          bare
          autoFocus
          email={email}
          onVerify={async (code) => {
            const message = await onVerify(code, email)
            if (problemIn(message)) return message
            onDone?.()
          }}
          onResend={() => onEmail(email)}
          onChangeEmail={() => setStep("email")}
        />
      ) : (
        <EmailSignIn
          bare
          appName={appName}
          defaultEmail={email}
          providers={providers}
          signUpHref={signUpHref}
          onNavigate={onNavigate}
          onEmail={async (value) => {
            const message = await onEmail(value)
            if (problemIn(message)) return message
            setEmail(value)
            setStep("code")
          }}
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

export { EmailSignInScreen }
