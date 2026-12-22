"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

const linkClasses =
  "rounded-sm font-medium text-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"

/*
 * The first step of signing in without a password: only the email. What comes
 * next is up to your server, a code, a link or the company's own sign in.
 */
function EmailSignIn({
  appName = "Acme",
  logo,
  title = `Sign in to ${appName}`,
  description = "We email you a code. No password needed.",
  onEmail,
  onProvider,
  providers = ["google", "apple", "microsoft", "sso"],
  providerLayout = "stack",
  defaultEmail,
  signUpHref = "/sign-up",
  autoFocus = false,
  bare = false,
  className,
}: {
  appName?: string
  logo?: React.ReactNode
  title?: string
  description?: string
  /** Return nothing when it worked, or the message to show. */
  onEmail: (email: string) => Promise<string | void>
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Which buttons, in order. */
  providers?: Provider[]
  providerLayout?: "stack" | "row"
  /** Fills in the email, for someone who comes back to this step. */
  defaultEmail?: string
  signUpHref?: string
  /** Start in the email. Use it when this is the only thing on the page. */
  autoFocus?: boolean
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const [pending, setPending] = React.useState<"email" | "provider" | null>(null)
  const [error, setError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const email = String(new FormData(event.currentTarget).get("email")).trim()
    setPending("email")
    setError("")
    let message: string | void
    try {
      message = await onEmail(email)
    } catch {
      message = "Something went wrong. Try again."
    }
    setPending(null)
    if (!message) return
    setError(message)
    input.current?.focus()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none!", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <CardTitle className={bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px]"}>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <form onSubmit={submit} className="grid gap-3">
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
            className="h-10!"
          />
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
        <Button type="submit" size="lg" disabled={pending !== null}>
          {pending === "email" && <Spinner />}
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
            disabled={pending === "email"}
            onPendingChange={(busy) => setPending(busy ? "provider" : null)}
          />
        </>
      )}

      <p className="text-center text-ink-2">
        New here?{" "}
        <a href={signUpHref} className={linkClasses}>
          Create an account
        </a>
      </p>
    </Card>
  )
}

export { EmailSignIn }
