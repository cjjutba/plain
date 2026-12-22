"use client"

import * as React from "react"

import { CircleCheckIcon } from "@/components/icons/circle-check"
import { CloudAlertIcon } from "@/components/icons/cloud-alert"
import { FileQuestionIcon } from "@/components/icons/file-question"
import { LockIcon } from "@/components/icons/lock"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

type StatusKind = "not-found" | "error" | "no-access"

const STATUS = {
  "not-found": {
    icon: FileQuestionIcon,
    title: "This page does not exist",
    text: "The link may be old or mistyped, or someone moved or deleted the page.",
  },
  error: {
    icon: CloudAlertIcon,
    title: "This page did not load",
    text: "Something broke on our side. Try again in a moment. If it keeps failing, send us the reference below.",
  },
  "no-access": {
    icon: LockIcon,
    title: "You can't open this page",
    text: "It exists, but your account has no access to it. An owner of the workspace can let you in.",
  },
} as const

const linkClasses =
  "rounded-sm text-ink-2 underline-offset-4 transition-colors duration-(--motion-fast) outline-none hover:text-ink hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"

/*
 * The page for when there is no page: a wrong link, something that broke, or
 * a page this account may not see. It says what happened and what to do next.
 */
function StatusScreen({
  kind = "not-found",
  title,
  text,
  appName = "Acme",
  logo,
  reference,
  email,
  homeHref = "/overview",
  homeLabel = "Go to the overview",
  helpHref = "/help",
  onBack,
  onRetry,
  onAsk,
  onSwitch,
  onNavigate,
}: {
  kind?: StatusKind
  /** In place of the title for this kind. */
  title?: React.ReactNode
  /** In place of the text for this kind. */
  text?: React.ReactNode
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** The id of the error in your logs. Leave out and the text does not mention it. */
  reference?: string
  /** The account that is signed in, for no-access. */
  email?: string
  homeHref?: string
  homeLabel?: string
  helpHref?: string
  /** Go back one page. Shown for not-found. */
  onBack?: () => void
  /** Load the page again. Shown for error. */
  onRetry?: () => Promise<void> | void
  /** Ask an owner for access. Shown for no-access. */
  onAsk?: () => Promise<void> | void
  /** Sign in with another account. Shown for no-access. */
  onSwitch?: () => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  const [pending, setPending] = React.useState(false)
  const [asked, setAsked] = React.useState(false)
  const [error, setError] = React.useState("")
  const status = STATUS[kind]
  const Icon = status.icon

  async function run(action: () => Promise<void> | void, done?: () => void) {
    if (pending) return
    setPending(true)
    setError("")
    try {
      await action()
      done?.()
    } catch {
      setError(kind === "error" ? "It still does not load." : "It was not sent. Try again.")
    }
    setPending(false)
  }

  /* Leave new tab and new window clicks to the browser. */
  const link = (href: string) => ({
    href,
    onClick: (event: React.MouseEvent) => {
      if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
      event.preventDefault()
      onNavigate(href)
    },
  })

  const main =
    kind === "error" && onRetry
      ? { label: "Try again", onClick: () => run(onRetry) }
      : kind === "no-access" && onAsk && !asked
        ? { label: "Ask for access", onClick: () => run(onAsk, () => setAsked(true)) }
        : null

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-[length:var(--fs-ui)] text-ink">
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <a
          {...link(homeHref)}
          className="flex items-center gap-2.5 rounded-sm font-semibold tracking-[-0.01em] outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
        >
          {logo ?? (
            <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
              {appName.slice(0, 1)}
            </span>
          )}
          {appName}
        </a>
        <a {...link(helpHref)} className={linkClasses}>
          Help
        </a>
      </header>

      <main className="grid flex-1 place-items-center px-5 pt-6 pb-24">
        <div className="grid w-full max-w-[420px] justify-items-center text-center">
          <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-fill text-ink-2">
            <Icon className="size-5" />
          </span>
          <h1 className="mt-5 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-balance">{title ?? status.title}</h1>
          <p className="mt-2.5 leading-relaxed text-pretty text-ink-2">
            {text ?? (kind === "error" && !reference ? "Something broke on our side. Try again in a moment." : status.text)}
          </p>

          <div aria-live="polite" className="grid justify-items-center">
            {asked && (
              <p className="mt-5 flex items-center gap-2 font-medium">
                <CircleCheckIcon aria-hidden className="size-4 shrink-0 text-ok" />
                We asked the owners. You get an email when one answers.
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {main && (
              <Button size="lg" disabled={pending} onClick={main.onClick}>
                {pending && <Spinner />}
                {main.label}
              </Button>
            )}
            <Button asChild size="lg" variant={main || asked ? "outline" : "default"}>
              <a {...link(homeHref)}>{homeLabel}</a>
            </Button>
            {kind === "not-found" && onBack && (
              <Button size="lg" variant="outline" onClick={onBack}>
                Go back
              </Button>
            )}
          </div>
          <FieldError className="mt-3">{error}</FieldError>

          {kind === "error" && reference && (
            <p className="mt-8 flex items-center gap-1.5 text-[13px] text-ink-2">
              Reference
              <span className="font-mono text-[12.5px] text-ink">{reference}</span>
              <CopyButton value={reference} label="Copy the reference" />
            </p>
          )}
          {kind === "no-access" && email && (
            <p className="mt-8 text-[13px] text-ink-2">
              You are signed in as <span className="font-medium break-all text-ink">{email}</span>.
              {onSwitch && (
                <>
                  {" "}
                  <button type="button" onClick={onSwitch} className={`${linkClasses} cursor-pointer underline`}>
                    Use another account
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </main>
    </div>
  )
}

export { StatusScreen, type StatusKind }
