"use client"

import * as React from "react"

import { ask, useBusy, type Answer } from "@/lib/block-hooks"
import { followLink } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

/*
 * Ask for the email and send a link. Answer the same way whether or not the
 * email has an account, so nobody can use this form to find out. After it
 * worked it stays locked while the next page loads.
 */
function ForgotPassword({
  onSend,
  defaultEmail,
  signInHref = "/sign-in",
  onNavigate,
  autoFocus = false,
  bare = false,
  className,
}: {
  /** Send the link. Return nothing when it was sent, or the message to show. */
  onSend: (email: string) => Promise<Answer> | Answer
  /** Fills in the email, when they typed it on the sign in page. */
  defaultEmail?: string
  signInHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** Start in the email. Use it when this is the only thing on the page. */
  autoFocus?: boolean
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const { busy, start, finish, fail, free } = useBusy()
  const [error, setError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const email = String(new FormData(event.currentTarget).get("email")).trim()
    start("send")
    setError("")
    const message = await ask(() => onSend(email), "The email could not be sent. Try again.")
    if (!message) return finish()
    setError(message)
    fail()
    input.current?.focus()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        <h1 className={cn("col-start-1 leading-snug font-semibold", bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px] tracking-[-0.01em]")}>Forgot your password?</h1>
        <CardDescription className="text-balance">Enter the email you signed up with and we send you a link to set a new one.</CardDescription>
      </CardHeader>

      {/* post, so a send before the page is ready never puts the email in the address. */}
      <form method="post" onSubmit={submit} onChange={free} className="grid gap-4">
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
          {busy === "send" && <Spinner />}
          {busy === "done" && <CheckIcon aria-hidden play="mount" />}
          Send the link
        </Button>
      </form>

      <Button asChild variant="ghost" className="self-center">
        <a href={signInHref} onClick={(event) => followLink(event, signInHref, onNavigate)}>
          <ArrowLeftIcon />
          Back to sign in
        </a>
      </Button>
    </Card>
  )
}

export { ForgotPassword }
