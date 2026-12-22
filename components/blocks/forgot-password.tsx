"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

/*
 * Ask for the email and send a link. Answer the same way whether or not the
 * email has an account, so nobody can use this form to find out.
 */
function ForgotPassword({
  onSend,
  defaultEmail,
  signInHref = "/sign-in",
  autoFocus = false,
  bare = false,
  className,
}: {
  /** Send the link. Return nothing when it was sent, or the message to show. */
  onSend: (email: string) => Promise<string | void>
  /** Fills in the email, when they typed it on the sign in page. */
  defaultEmail?: string
  signInHref?: string
  /** Start in the email. Use it when this is the only thing on the page. */
  autoFocus?: boolean
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const email = String(new FormData(event.currentTarget).get("email")).trim()
    setPending(true)
    setError("")
    let message: string | void
    try {
      message = await onSend(email)
    } catch {
      message = "The email could not be sent. Try again."
    }
    setPending(false)
    if (!message) return
    setError(message)
    input.current?.focus()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none!", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        <CardTitle className={bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px]"}>Forgot your password?</CardTitle>
        <CardDescription className="text-balance">Enter the email you signed up with and we send you a link to set a new one.</CardDescription>
      </CardHeader>

      <form onSubmit={submit} className="grid gap-4">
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
        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Spinner />}
          Send the link
        </Button>
      </form>

      <Button asChild variant="ghost" className="self-center">
        <a href={signInHref}>
          <ArrowLeftIcon />
          Back to sign in
        </a>
      </Button>
    </Card>
  )
}

export { ForgotPassword }
