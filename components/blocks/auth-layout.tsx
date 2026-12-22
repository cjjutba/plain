import * as React from "react"

import { cn } from "@/lib/utils"

const linkClasses =
  "rounded-sm text-ink-2 underline-offset-4 transition-colors duration-(--motion-fast) outline-none hover:text-ink hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"

/*
 * The page around a sign in form: your name at the top, the form in the
 * middle and the small print under it. Pass `aside` and the form moves to the
 * left half, with that beside it. The aside hides below 1024px.
 */
function AuthLayout({
  title,
  appName = "Acme",
  logo,
  action,
  aside,
  homeHref = "/",
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  children,
}: {
  /** The page's heading, for screen readers. The form shows its own. */
  title: string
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
  className?: string
  children: React.ReactNode
}) {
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
          <a
            href={homeHref}
            className="flex items-center gap-2.5 rounded-sm font-semibold tracking-[-0.01em] outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
          >
            {logo ?? (
              <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
                {appName.slice(0, 1)}
              </span>
            )}
            {appName}
          </a>
          {action}
        </header>

        <main className="grid flex-1 place-items-center px-5 py-8">
          <h1 className="sr-only">{title}</h1>
          {/* Keyed by the title, so the next step fades in as a new one. */}
          <div key={title} className="w-full max-w-[400px] animate-in fade-in-0 duration-(--motion-slow) ease-plain">
            {children}
          </div>
        </main>

        <footer className="flex shrink-0 flex-wrap justify-center gap-x-5 gap-y-1 px-5 pt-2 pb-7 text-[13px]">
          <a href={termsHref} className={linkClasses}>
            Terms
          </a>
          <a href={privacyHref} className={linkClasses}>
            Privacy
          </a>
        </footer>
      </div>

      {aside && (
        <aside className="hidden p-3 lg:block">
          <div className="flex h-full flex-col rounded-card border border-line bg-canvas p-10 xl:p-14">{aside}</div>
        </aside>
      )}
    </div>
  )
}

/** A quiet link for the top right corner. */
function AuthLink({ className, ...props }: React.ComponentProps<"a">) {
  return <a className={cn(linkClasses, className)} {...props} />
}

export { AuthLayout, AuthLink }
