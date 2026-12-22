"use client"

import * as React from "react"

import { ask, useBusy, type Answer } from "@/lib/block-hooks"
import { followLink } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

const linkClasses =
  "rounded-sm font-medium text-ink underline-offset-4 hover:underline focus-ring"

/*
 * The first step of signing in without a password: only the email. What comes
 * next is up to your server, a code, a link or the company's own sign in.
 * After it worked it stays locked while that page loads.
 */
function EmailSignIn({
  appName,
  logo,
  title = appName ? `Sign in to ${appName}` : "Sign in",
  description = "We email you a code. No password needed.",
  onEmail,
  onProvider,
  providers = ["google", "apple", "microsoft", "sso"],
  providerLayout = "stack",
  defaultEmail,
  signUpHref = "/sign-up",
  onNavigate,
  autoFocus = false,
  bare = false,
  className,
}: {
  /** The name in the title. */
  appName?: string
  logo?: React.ReactNode
  title?: string
  description?: string
  /** Return nothing when it worked, or the message to show. */
  onEmail: (email: string) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. */
  providers?: Provider[]
  providerLayout?: "stack" | "row"
  /** Fills in the email, for someone who comes back to this step. */
  defaultEmail?: string
  signUpHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** Start in the email. Use it when this is the only thing on the page. */
  autoFocus?: boolean
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const { busy, start, finish, fail, free } = useBusy<"email" | "provider">()
  const [error, setError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const email = String(new FormData(event.currentTarget).get("email")).trim()
    start("email")
    setError("")
    const message = await ask(() => onEmail(email), "Something went wrong. Try again.")
    if (!message) return finish()
    setError(message)
    fail()
    input.current?.focus()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <h1 className={cn("col-start-1 leading-snug font-semibold", bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px] tracking-[-0.01em]")}>{title}</h1>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      {/* post, so a send before the page is ready never puts the email in the address. */}
      <form method="post" onSubmit={submit} onChange={free} className="grid gap-3">
        <Field invalid={!!error}>
          <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
          <Input
            ref={input}
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            defaultValue={defaultEmail}
            autoFocus={autoFocus}
            required
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={() => setError("")}
            className="h-10"
          />
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
        <Button type="submit" size="lg" disabled={busy !== null}>
          {busy === "email" && <Spinner />}
          {busy === "done" && <CheckIcon aria-hidden play="mount" />}
          Continue
        </Button>
      </form>

      {onProvider && (
        <>
          <OrDivider />
          <ProviderButtons
            providers={providers}
            layout={providerLayout}
            onProvider={onProvider}
            disabled={busy === "email" || busy === "done"}
            onPendingChange={(pending) => (pending ? start("provider") : fail())}
          />
        </>
      )}

      <p className="text-center text-ink-2">
        New here?{" "}
        <a href={signUpHref} onClick={(event) => followLink(event, signUpHref, onNavigate)} className={linkClasses}>
          Create an account
        </a>
      </p>
    </Card>
  )
}

export { EmailSignIn }
