"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { SignIn, type Provider } from "@/components/blocks/sign-in"
import { VerifyCode } from "@/components/blocks/verify-code"

/*
 * The whole way in: email and password, then the code from an email. Going
 * back keeps the email. Leave onVerify out to sign in without a code.
 */
function SignInScreen({
  appName = "Acme",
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
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Check the password and send the code. Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<string | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Which buttons, in order. Google and GitHub when left out. */
  providers?: Provider[]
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
    <AuthLayout
      title={step === "code" ? "Enter the code" : `Sign in to ${appName}`}
      appName={appName}
      logo={logo}
      action={<AuthLink href={helpHref}>Help</AuthLink>}
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
    >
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
          providers={providers}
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

export { SignInScreen }
