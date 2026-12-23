"use client"

import * as React from "react"

import { followLink } from "@/lib/block-utils"
import { cn } from "@/lib/utils"

const linkClasses =
  "rounded-sm text-ink-2 underline-offset-4 transition-colors duration-(--motion-fast) hover:text-ink hover:underline focus-ring"

/*
 * The page around a sign in form: your name at the top, the form in the
 * middle and the small print under it. Pass `aside` and the form moves to the
 * left half, with that beside it. The aside hides below 1024px.
 */
function AuthLayout({
  title,
  heading = true,
  appName,
  logo,
  action,
  aside,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  onNavigate,
  className,
  children,
}: {
  /** The name of the step. A new one fades in and takes the focus. */
  title: string
  /** The title is also the h1 of the page, for screen readers. The forms of the kit draw their own, so pass false for them. */
  heading?: boolean
  /** Shown at the top. Without a name and a logo there is no link home. */
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** What sits top right, such as a link to help. */
  action?: React.ReactNode
  /** The other half of the page. */
  aside?: React.ReactNode
  homeHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  className?: string
  children: React.ReactNode
}) {
  const step = React.useRef<HTMLDivElement>(null)
  const shown = React.useRef(title)

  /* The button that led here is gone, so the focus moves to the new step, unless a field in it took it. */
  React.useEffect(() => {
    if (shown.current === title) return
    shown.current = title
    if (!step.current || step.current.contains(document.activeElement)) return
    const target = step.current.querySelector<HTMLElement>("h1") ?? step.current
    target.tabIndex = -1
    target.focus()
  }, [title])

  return (
    <div
      className={cn(
        "grid min-h-dvh bg-canvas text-[length:var(--fs-ui)] text-ink",
        aside && "bg-page lg:grid-cols-2",
        className
      )}
    >
      <div className="flex min-w-0 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
          {appName || logo ? (
            <a
              href={homeHref}
              onClick={(event) => followLink(event, homeHref, onNavigate)}
              aria-label={appName ? undefined : "Home"}
              className="flex items-center gap-2.5 rounded-sm font-semibold tracking-[-0.01em] focus-ring"
            >
              {logo ?? (
                <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
                  {appName?.slice(0, 1)}
                </span>
              )}
              {appName}
            </a>
          ) : (
            <span />
          )}
          {action}
        </header>

        <main className="grid flex-1 place-items-center px-5 py-8">
          {/* Keyed by the title, so the next step fades in as a new one. */}
          <div
            key={title}
            ref={step}
            className="w-full max-w-[400px] animate-in outline-none fade-in-0 duration-(--motion-slow) ease-plain [&_h1]:outline-none"
          >
            {heading && <h1 className="sr-only">{title}</h1>}
            {children}
          </div>
        </main>

        <footer className="flex shrink-0 flex-wrap justify-center gap-x-5 gap-y-1 px-5 pt-2 pb-7 text-[13px]">
          <AuthLink href={termsHref} onNavigate={onNavigate}>
            Terms
          </AuthLink>
          <AuthLink href={privacyHref} onNavigate={onNavigate}>
            Privacy
          </AuthLink>
        </footer>
      </div>

      {aside && (
        <aside className="hidden p-3 lg:block">
          <div className="flex h-full flex-col rounded-(--card-radius) border border-line bg-canvas p-10 xl:p-14">{aside}</div>
        </aside>
      )}
    </div>
  )
}

/** A quiet link, for the top right corner. */
function AuthLink({
  href,
  onClick,
  onNavigate,
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & {
  href: string
  /** Go to the page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event)
        followLink(event, href, onNavigate)
      }}
      className={cn(linkClasses, className)}
      {...props}
    />
  )
}

export { AuthLayout, AuthLink }
