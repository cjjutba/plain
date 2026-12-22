"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { CheckEmail } from "@/components/blocks/check-email"
import { ForgotPassword } from "@/components/blocks/forgot-password"

/*
 * A forgotten password: the email, then a note that the link is on its way.
 * Going back keeps the email.
 */
function ForgotPasswordScreen({
  appName = "Acme",
  logo,
  onSend,
  defaultEmail = "",
  homeHref = "/",
  signInHref = "/sign-in",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Send the link, also when they ask for another. Return nothing when it was sent, or the message to show. */
  onSend: (email: string) => Promise<string | void>
  /** Fills in the email, when they typed it on the sign in page. */
  defaultEmail?: string
  homeHref?: string
  signInHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
}) {
  const [sent, setSent] = React.useState(false)
  const [email, setEmail] = React.useState(defaultEmail)

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Forgot your password?"}
      appName={appName}
      logo={logo}
      action={<AuthLink href={helpHref}>Help</AuthLink>}
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
    >
      {sent ? (
        <CheckEmail
          email={email}
          what="a link to set a new password"
          expires="It works for an hour."
          onResend={() => onSend(email)}
          onChangeEmail={() => setSent(false)}
        />
      ) : (
        <ForgotPassword
          defaultEmail={email}
          signInHref={signInHref}
          onSend={async (value) => {
            const message = await onSend(value)
            if (message) return message
            setEmail(value)
            setSent(true)
          }}
        />
      )}
    </AuthLayout>
  )
}

export { ForgotPasswordScreen }
