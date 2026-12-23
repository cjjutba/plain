"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { CheckEmail } from "@/components/blocks/check-email"

/*
 * Where people wait for a link: to sign in, or to confirm an address. The
 * link itself opens a page of yours.
 */
function CheckEmailScreen({
  appName,
  logo,
  email,
  what,
  expires,
  wait,
  onResend,
  onChangeEmail,
  homeHref = "/",
  helpHref = "/help",
  termsHref = "/terms",
  privacyHref = "/privacy",
  onNavigate,
}: React.ComponentProps<typeof CheckEmail> & {
  /** The name at the top. */
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  homeHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  return (
    <AuthLayout
      title="Check your email"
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
      <CheckEmail bare email={email} what={what} expires={expires} wait={wait} onResend={onResend} onChangeEmail={onChangeEmail} />
    </AuthLayout>
  )
}

export { CheckEmailScreen }
