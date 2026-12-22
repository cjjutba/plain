"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

const linkClasses =
  "rounded-sm font-medium text-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"

/*
 * Sign in with a provider, or an email and password. Return a message from
 * onSignIn when it fails and the form shows it, keeps the email and puts the
 * cursor back in the password.
 */
function SignIn({
  appName = "Acme",
  logo,
  onSignIn,
  onProvider,
  providers,
  providerLayout,
  defaultEmail,
  forgotHref = "/forgot-password",
  signUpHref = "/sign-up",
  bare = false,
  className,
}: {
  appName?: string
  logo?: React.ReactNode
  /** Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<string | void>
  /** Leave out to hide the provider buttons. It may return a message too. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Which buttons, in order. Google and GitHub when left out. */
  providers?: Provider[]
  providerLayout?: "stack" | "row"
  /** Fills in the email, for someone who comes back to this form. */
  defaultEmail?: string
  forgotHref?: string
  signUpHref?: string
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const [pending, setPending] = React.useState<"provider" | "password" | null>(null)
  const [error, setError] = React.useState("")
  const [visible, setVisible] = React.useState(false)
  const password = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    setPending("password")
    setError("")
    let message: string | void
    try {
      message = await onSignIn({ email: String(data.get("email")).trim(), password: String(data.get("password")) })
    } catch {
      message = "Something went wrong. Try again."
    }
    setPending(null)
    if (!message) return
    setError(message)
    password.current?.focus()
    password.current?.select()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none!", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <CardTitle className={bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px]"}>Sign in to {appName}</CardTitle>
        <CardDescription>Welcome back.</CardDescription>
      </CardHeader>

      {onProvider && (
        <>
          <ProviderButtons
            providers={providers}
            layout={providerLayout}
            onProvider={onProvider}
            disabled={pending === "password"}
            onPendingChange={(busy) => setPending(busy ? "provider" : null)}
          />
          <OrDivider />
        </>
      )}

      <form onSubmit={submit} className="grid gap-4">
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
            className="h-10!"
          />
        </Field>
        <Field invalid={!!error}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
            <a href={forgotHref} className={`${linkClasses} text-[13px] text-ink-2 hover:text-ink`}>
              Forgot it?
            </a>
          </div>
          <InputGroup className="h-10!">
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
        <Button type="submit" size="lg" disabled={pending !== null}>
          {pending === "password" && <Spinner />}
          Sign in
        </Button>
      </form>

      <p className="text-center text-ink-2">
        New here?{" "}
        <a href={signUpHref} className={linkClasses}>
          Create an account
        </a>
      </p>
    </Card>
  )
}

export { SignIn, type Provider }
