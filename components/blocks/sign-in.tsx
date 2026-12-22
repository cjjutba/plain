"use client"

import * as React from "react"

import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

type Provider = "google" | "github"

/* Remove the ones you don't offer. */
const PROVIDERS: { id: Provider; label: string; icon: React.ReactNode }[] = [
  { id: "google", label: "Continue with Google", icon: <GoogleLogo /> },
  { id: "github", label: "Continue with GitHub", icon: <GitHubLogo /> },
]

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
  defaultEmail,
  forgotHref = "/forgot-password",
  signUpHref = "/sign-up",
  className,
}: {
  appName?: string
  logo?: React.ReactNode
  /** Return nothing when it worked, or the message to show. */
  onSignIn: (details: { email: string; password: string }) => Promise<string | void>
  /** Leave out to hide the provider buttons. It may return a message too. */
  onProvider?: (provider: Provider) => Promise<string | void>
  /** Fills in the email, for someone who comes back to this form. */
  defaultEmail?: string
  forgotHref?: string
  signUpHref?: string
  className?: string
}) {
  const [pending, setPending] = React.useState<Provider | "password" | null>(null)
  const [error, setError] = React.useState("")
  const [visible, setVisible] = React.useState(false)
  const password = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  async function run(which: Provider | "password", work: () => Promise<string | void>) {
    if (pending) return false
    setPending(which)
    setError("")
    let message: string | void
    try {
      message = await work()
    } catch {
      message = "Something went wrong. Try again."
    }
    setPending(null)
    if (message) setError(message)
    return !message
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const ok = await run("password", () =>
      onSignIn({ email: String(data.get("email")).trim(), password: String(data.get("password")) })
    )
    if (!ok) {
      password.current?.focus()
      password.current?.select()
    }
  }

  return (
    <Card className={className}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <CardTitle className="text-[19px]">Sign in to {appName}</CardTitle>
        <CardDescription>Welcome back.</CardDescription>
      </CardHeader>

      {onProvider && (
        <>
          <div className="grid gap-2">
            {PROVIDERS.map((p) => (
              <Button
                key={p.id}
                variant="outline"
                size="lg"
                disabled={pending !== null}
                onClick={() => run(p.id, () => onProvider(p.id))}
              >
                {pending === p.id ? <Spinner /> : p.icon}
                {p.label}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[13px] text-ink-3 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
            or
          </div>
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
          />
        </Field>
        <Field invalid={!!error}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
            <a href={forgotHref} className={`${linkClasses} text-[13px] text-ink-2 hover:text-ink`}>
              Forgot it?
            </a>
          </div>
          <InputGroup>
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

/* The logos keep their own colours, as each brand asks. */
function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

function GitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

export { SignIn, type Provider }
