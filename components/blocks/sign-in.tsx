"use client"

import * as React from "react"

import { ask, useBusy, type Answer } from "@/lib/block-hooks"
import { followLink } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

const linkClasses =
  "rounded-sm font-medium text-ink underline-offset-4 hover:underline focus-ring"

/*
 * Sign in with a provider, or an email and password. Return a message from
 * onSignIn when it fails and the form shows it, keeps the email and puts the
 * cursor back in the password. After it worked it stays locked, so nobody
 * sends it twice while the next page loads.
 */
function SignIn({
  appName,
  logo,
  onSignIn,
  onProvider,
  providers,
  providerLayout,
  defaultEmail,
  forgotHref = "/forgot-password",
  signUpHref = "/sign-up",
  onNavigate,
  bare = false,
  className,
}: {
  /** The name in the title. */
  appName?: string
  logo?: React.ReactNode
  /** Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<Answer> | Answer
  /** Leave out to hide the provider buttons. It may return a message too. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. Google and GitHub when left out. */
  providers?: Provider[]
  providerLayout?: "stack" | "row"
  /** Fills in the email, for someone who comes back to this form. */
  defaultEmail?: string
  forgotHref?: string
  signUpHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const { busy, start, finish, fail, free } = useBusy<"provider" | "password">()
  const [error, setError] = React.useState("")
  const [visible, setVisible] = React.useState(false)
  const password = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    start("password")
    setError("")
    const details = { email: String(data.get("email")).trim(), password: String(data.get("password")) }
    const message = await ask(() => onSignIn(details), "Something went wrong. Try again.")
    if (!message) return finish()
    setError(message)
    fail()
    password.current?.focus()
    password.current?.select()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <h1 className={cn("col-start-1 leading-snug font-semibold", bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px] tracking-[-0.01em]")}>{appName ? `Sign in to ${appName}` : "Sign in"}</h1>
        <CardDescription>Welcome back.</CardDescription>
      </CardHeader>

      {onProvider && (
        <>
          <ProviderButtons
            providers={providers}
            layout={providerLayout}
            onProvider={onProvider}
            disabled={busy === "password" || busy === "done"}
            onPendingChange={(pending) => (pending ? start("provider") : fail())}
          />
          <OrDivider />
        </>
      )}

      {/* post, so a send before the page is ready never puts the password in the address. */}
      <form method="post" onSubmit={submit} onChange={free} className="grid gap-4">
        <Field>
          <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            defaultValue={defaultEmail}
            required
            className="h-10"
          />
        </Field>
        <Field invalid={!!error}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
            <a
              href={forgotHref}
              onClick={(event) => followLink(event, forgotHref, onNavigate)}
              className={`${linkClasses} text-[13px] text-ink-2 hover:text-ink`}
            >
              Forgot it?
            </a>
          </div>
          <InputGroup className="h-10">
            <InputGroupInput
              ref={password}
              id={`${id}-password`}
              name="password"
              type={visible ? "text" : "password"}
              autoComplete="current-password"
              required
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              onChange={() => setError("")}
            />
            <InputGroupAddon align="end">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOffIcon /> : <EyeIcon />}
              </Button>
            </InputGroupAddon>
          </InputGroup>
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
        <Button type="submit" size="lg" disabled={busy !== null}>
          {busy === "password" && <Spinner />}
          {busy === "done" && <CheckIcon aria-hidden play="mount" />}
          Sign in
        </Button>
      </form>

      <p className="text-center text-ink-2">
        New here?{" "}
        <a href={signUpHref} onClick={(event) => followLink(event, signUpHref, onNavigate)} className={linkClasses}>
          Create an account
        </a>
      </p>
    </Card>
  )
}

export { SignIn, type Provider }
