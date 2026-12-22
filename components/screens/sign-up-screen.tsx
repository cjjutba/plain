"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import type { Provider } from "@/components/blocks/provider-buttons"
import { SignUp, type NewAccount, type SignUpProblem } from "@/components/blocks/sign-up"
import { VerifyCode } from "@/components/blocks/verify-code"

/*
 * A new account: the form, then the code that proves the email is theirs.
 * Going back keeps the name and the email. Leave onVerify out to skip the code.
 */
function SignUpScreen({
  appName = "Acme",
  logo,
  onSignUp,
  onProvider,
  providers,
  onVerify,
  onResend,
  onDone,
  defaultEmail,
  homeHref = "/",
  signInHref = "/sign-in",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Make the account and send the code. Return nothing when it worked, a message, or a message with its field. */
  onSignUp: (account: NewAccount) => Promise<string | SignUpProblem | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Check the code. Return nothing when it worked, or the message to show. Leave out to skip this step. */
  onVerify?: (code: string, email: string) => Promise<string | void>
  onResend?: (email: string) => Promise<string | void>
  /** The account is ready. Go to onboarding. */
  onDone?: () => void
  /** Fills in the email, for someone who was invited. */
  defaultEmail?: string
  homeHref?: string
  signInHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
}) {
  const [step, setStep] = React.useState<"form" | "code">("form")
  const [typed, setTyped] = React.useState({ name: "", email: defaultEmail ?? "" })

  return (
    <AuthLayout
      title={step === "code" ? "Enter the code" : `Create your ${appName} account`}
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
          email={typed.email}
          onVerify={async (code) => {
            const message = await onVerify(code, typed.email)
            if (message) return message
            onDone?.()
          }}
          onResend={async () => onResend?.(typed.email)}
          onChangeEmail={() => setStep("form")}
        />
      ) : (
        <SignUp
          appName={appName}
          defaultValues={typed}
          providers={providers}
          signInHref={signInHref}
          termsHref={termsHref}
          privacyHref={privacyHref}
          onSignUp={async (account) => {
            const problem = await onSignUp(account)
            if (problem) return problem
            setTyped({ name: account.name, email: account.email })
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
    </AuthLayout>
  )
}

export { SignUpScreen }
