"use client"

import * as React from "react"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"
import { SignIn, type Provider } from "@/components/blocks/sign-in"

type News = { title: string; text: string; date: string }

/* Sample data. Replace it with your own last few releases. */
const NEWS: News[] = [
  {
    title: "Calendar shows every due date",
    text: "Drag an issue to another day and its due date follows.",
    date: "Dec 16",
  },
  {
    title: "Ask about your own projects",
    text: "Answers link to the issues they came from.",
    date: "Dec 9",
  },
  {
    title: "Roles for guests",
    text: "Share one project with a client and nothing else.",
    date: "Nov 28",
  },
]

/*
 * Sign in on the left and what is new on the right, for people who come back
 * often. Pass your own `aside` for anything else. It hides below 1024px.
 */
function SplitSignInScreen({
  appName = "Acme",
  logo,
  onSignIn,
  onProvider,
  providers = ["google", "microsoft"],
  onDone,
  news = NEWS,
  aside,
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
  /** Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<string | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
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
}) {
  return (
    <AuthLayout
      title={`Sign in to ${appName}`}
      appName={appName}
      logo={logo}
      action={<AuthLink href={helpHref}>Help</AuthLink>}
      aside={aside ?? <WhatsNew appName={appName} news={news} />}
      homeHref={homeHref}
      termsHref={termsHref}
      privacyHref={privacyHref}
    >
      <SignIn
        bare
        appName={appName}
        providers={providers}
        providerLayout="row"
        forgotHref={forgotHref}
        signUpHref={signUpHref}
        onSignIn={async (details) => {
          const message = await onSignIn(details)
          if (message) return message
          onDone?.()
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
    </AuthLayout>
  )
}

function WhatsNew({ appName, news }: { appName: string; news: News[] }) {
  return (
    <section aria-labelledby="whats-new" className="mt-auto max-w-[520px]">
      <h2 id="whats-new" className="text-[28px] leading-tight font-semibold tracking-[-0.025em]">
        New in {appName}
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
