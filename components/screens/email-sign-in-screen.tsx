"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { EmailSignIn } from "@/components/blocks/email-sign-in"
import type { Provider } from "@/components/blocks/provider-buttons"
import { VerifyCode } from "@/components/blocks/verify-code"

/*
 * Sign in without a password: the email, then the code from it. The form sits
 * on the page itself, with no card. Going back keeps the email.
 */
function EmailSignInScreen({
  appName = "Acme",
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
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Send the code, also when they ask for another. Return nothing when it worked, or the message to show. */
  onEmail: (email: string) => Promise<string | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Check the code. Return nothing when it worked, or the message to show. */
  onVerify: (code: string, email: string) => Promise<string | void>
  /** Signed in. Go to the app. */
  onDone?: () => void
  homeHref?: string
  signUpHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
}) {
  const [step, setStep] = React.useState<"email" | "code">("email")
  const [email, setEmail] = React.useState("")

  return (
    <AuthLayout
      title={step === "code" ? "Enter the code" : `Sign in to ${appName}`}
      appName={appName}
      logo={logo}
      action={<AuthLink href={helpHref}>Help</AuthLink>}
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
      className="bg-page"
    >
      {step === "code" ? (
        <VerifyCode
          bare
          autoFocus
          email={email}
          onVerify={async (code) => {
            const message = await onVerify(code, email)
            if (message) return message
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
          onEmail={async (value) => {
            const message = await onEmail(value)
            if (message) return message
            setEmail(value)
            setStep("code")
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
    </AuthLayout>
  )
}

export { EmailSignInScreen }
