"use client"

import * as React from "react"

import { problemIn, type Answer } from "@/lib/block-hooks"
import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { CheckEmail } from "@/components/blocks/check-email"
import { ForgotPassword } from "@/components/blocks/forgot-password"

/*
 * A forgotten password: the email, then a note that the link is on its way.
 * Going back keeps the email.
 */
function ForgotPasswordScreen({
  appName,
  logo,
  onSend,
  defaultEmail = "",
  homeHref = "/",
  signInHref = "/sign-in",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
  onNavigate,
}: {
  /** The name at the top. */
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** Send the link, also when they ask for another. Return nothing when it was sent, or the message to show. */
  onSend: (email: string) => Promise<Answer> | Answer
  /** Fills in the email, when they typed it on the sign in page. */
  defaultEmail?: string
  homeHref?: string
  signInHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  const [sent, setSent] = React.useState(false)
  const [email, setEmail] = React.useState(defaultEmail)

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Forgot your password?"}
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
          onNavigate={onNavigate}
          onSend={async (value) => {
            const message = await onSend(value)
            if (problemIn(message)) return message
            setEmail(value)
            setSent(true)
          }}
        />
      )}
    </AuthLayout>
  )
}

export { ForgotPasswordScreen }
