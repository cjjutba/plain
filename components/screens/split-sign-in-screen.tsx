"use client"

import * as React from "react"

import { problemIn, type Answer } from "@/lib/block-hooks"
import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import type { Provider } from "@/components/blocks/provider-buttons"
import { SignIn } from "@/components/blocks/sign-in"

type News = { title: string; text: string; date: string }

/*
 * Sign in on the left and what is new on the right, for people who come back
 * often. Pass your own `aside` for anything else. It hides below 1024px, and with
 * no news and no aside the form has the page to itself.
 */
function SplitSignInScreen({
  appName,
  logo,
  onSignIn,
  onProvider,
  providers = ["google", "microsoft"],
  onDone,
  news = [],
  aside,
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
  /** Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. */
  providers?: Provider[]
  /** Signed in. Go to the app. */
  onDone?: () => void
  /** What the right half lists, newest first. */
  news?: News[]
  /** Takes the place of the news. */
  aside?: React.ReactNode
  homeHref?: string
  forgotHref?: string
  signUpHref?: string
  helpHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  return (
    <AuthLayout
      title={appName ? `Sign in to ${appName}` : "Sign in"}
      heading={false}
      appName={appName}
      logo={logo}
      action={
        <AuthLink href={helpHref} onNavigate={onNavigate}>
          Help
        </AuthLink>
      }
      aside={aside ?? (news.length > 0 && <WhatsNew appName={appName} news={news} />)}
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
      onNavigate={onNavigate}
    >
      <SignIn
        bare
        appName={appName}
        providers={providers}
        providerLayout="row"
        forgotHref={forgotHref}
        signUpHref={signUpHref}
        onNavigate={onNavigate}
        onSignIn={async (details) => {
          const message = await onSignIn(details)
          if (problemIn(message)) return message
          onDone?.()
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
    </AuthLayout>
  )
}

function WhatsNew({ appName, news }: { appName?: string; news: News[] }) {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className="mt-auto max-w-[520px]">
      <h2 id={id} className="text-[28px] leading-tight font-semibold tracking-[-0.025em]">
        {appName ? `New in ${appName}` : "What is new"}
      </h2>
      <ul className="mt-6">
        {news.map((item) => (
          <li key={item.title} className="flex items-baseline gap-6 border-t border-line py-4 last:pb-0">
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-medium">{item.title}</h3>
              <p className="mt-0.5 leading-relaxed text-ink-2">{item.text}</p>
            </div>
            <span className="shrink-0 font-mono text-[12px] text-ink-2">{item.date}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { SplitSignInScreen, type News }
