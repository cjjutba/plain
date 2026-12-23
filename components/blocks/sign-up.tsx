"use client"

import * as React from "react"

import { problemIn, useBusy, type Answer } from "@/lib/block-hooks"
import { followLink } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { OrDivider, ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"
import { CheckIcon } from "@/components/icons/check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

type NewAccount = { name: string; email: string; password: string }

/** Which field a message belongs to. */
type SignUpProblem = { field: "email" | "password"; message: string }

const MIN_PASSWORD = 8

const linkClasses =
  "rounded-sm font-medium text-ink underline-offset-4 hover:underline focus-ring"

/*
 * A new account: a provider, or a name, an email and one password. There is
 * no second password box, because the eye shows what was typed. Return a
 * problem with its field and the message shows under that field. After it
 * worked it stays locked, so nobody sends it twice while the next page loads.
 */
function SignUp({
  appName,
  logo,
  description,
  onSignUp,
  onProvider,
  providers = ["google", "github"],
  providerLayout = "row",
  defaultValues,
  signInHref = "/sign-in",
  termsHref = "/terms",
  privacyHref = "/privacy",
  onNavigate,
  bare = false,
  className,
}: {
  /** The name in the title. */
  appName?: string
  logo?: React.ReactNode
  /** One line under the title, such as what is free. */
  description?: string
  /** Return nothing when it worked, a message, or a message with its field. */
  onSignUp: (account: NewAccount) => Promise<Answer | SignUpProblem> | Answer | SignUpProblem
  /** Leave out to hide the provider buttons. */
  onProvider?: (provider: Provider) => Promise<Answer> | Answer
  /** Which buttons, in order. */
  providers?: Provider[]
  providerLayout?: "stack" | "row"
  /** Fills in the name and the email, for an invite or someone who comes back. */
  defaultValues?: { name?: string; email?: string }
  signInHref?: string
  termsHref?: string
  privacyHref?: string
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** No card around it, for a page that is only this form. */
  bare?: boolean
  className?: string
}) {
  const { busy, start, finish, fail, free } = useBusy<"form" | "provider">()
  const [problem, setProblem] = React.useState<{ field: "email" | "password" | "form"; message: string } | null>(null)
  const [visible, setVisible] = React.useState(false)
  const [length, setLength] = React.useState(0)
  const email = React.useRef<HTMLInputElement>(null)
  const password = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const emailError = problem?.field === "email" ? problem.message : ""
  const passwordError = problem?.field === "password" ? problem.message : ""
  const clear = (field: "email" | "password") => problem?.field === field && setProblem(null)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    const secret = String(data.get("password"))
    if (secret.length < MIN_PASSWORD) {
      setProblem({ field: "password", message: `Use at least ${MIN_PASSWORD} characters.` })
      password.current?.focus()
      return
    }
    start("form")
    setProblem(null)
    let answer: Answer | SignUpProblem
    try {
      answer = await onSignUp({ name: String(data.get("name")).trim(), email: String(data.get("email")).trim(), password: secret })
    } catch {
      answer = "Something went wrong. Try again."
    }
    const next = hasField(answer) ? answer : { field: "form" as const, message: problemIn(answer) }
    if (!next.message) return finish()
    setProblem(next)
    fail()
    if (next.field === "email") email.current?.focus()
    if (next.field === "password") password.current?.focus()
  }

  return (
    <Card className={cn(bare && "border-0 bg-transparent p-0 shadow-none", className)}>
      <CardHeader className="grid-cols-1 justify-items-center text-center">
        {logo && <div className="mb-3">{logo}</div>}
        <h1 className={cn("col-start-1 leading-snug font-semibold", bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px] tracking-[-0.01em]")}>{appName ? `Create your ${appName} account` : "Create your account"}</h1>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      {onProvider && (
        <>
          <ProviderButtons
            providers={providers}
            layout={providerLayout}
            onProvider={onProvider}
            disabled={busy === "form" || busy === "done"}
            onPendingChange={(pending) => (pending ? start("provider") : fail())}
          />
          <OrDivider />
        </>
      )}

      {/* post, so a send before the page is ready never puts the password in the address. */}
      <form method="post" onSubmit={submit} onChange={free} className="grid gap-4">
        <Field>
          <FieldLabel htmlFor={`${id}-name`}>Full name</FieldLabel>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            placeholder="Jo Park"
            defaultValue={defaultValues?.name}
            required
            className="h-10"
          />
        </Field>

        <Field invalid={!!emailError}>
          <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
          <Input
            ref={email}
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            defaultValue={defaultValues?.email}
            required
            aria-invalid={!!emailError}
            aria-describedby={emailError ? `${id}-email-error` : undefined}
            onChange={() => clear("email")}
            className="h-10"
          />
          <FieldError id={`${id}-email-error`}>{emailError}</FieldError>
        </Field>

        <Field invalid={!!passwordError}>
          <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
          <InputGroup className="h-10">
            <InputGroupInput
              ref={password}
              id={`${id}-password`}
              name="password"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              required
              aria-invalid={!!passwordError}
              aria-describedby={`${id}-password-hint`}
              onChange={(event) => {
                setLength(event.target.value.length)
                clear("password")
              }}
            />
            <InputGroupAddon align="inline-end">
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
          <div id={`${id}-password-hint`}>
            {passwordError ? (
              <FieldError>{passwordError}</FieldError>
            ) : (
              <FieldDescription className="flex items-center gap-1.5">
                {length >= MIN_PASSWORD && <CheckIcon aria-hidden play="mount" className="size-3.5 text-ok-ink" />}
                At least {MIN_PASSWORD} characters
              </FieldDescription>
            )}
          </div>
        </Field>

        <FieldError>{problem?.field === "form" ? problem.message : ""}</FieldError>
        <Button type="submit" size="lg" disabled={busy !== null}>
          {busy === "form" && <Spinner />}
          {busy === "done" && <CheckIcon aria-hidden play="mount" />}
          Create account
        </Button>
        <p className="text-center text-[13px] leading-relaxed text-balance text-ink-2">
          By creating an account you agree to the{" "}
          <a href={termsHref} onClick={(event) => followLink(event, termsHref, onNavigate)} className={linkClasses}>
            terms
          </a>{" "}
          and the{" "}
          <a href={privacyHref} onClick={(event) => followLink(event, privacyHref, onNavigate)} className={linkClasses}>
            privacy policy
          </a>
          .
        </p>
      </form>

      <p className="text-center text-ink-2">
        Have an account?{" "}
        <a href={signInHref} onClick={(event) => followLink(event, signInHref, onNavigate)} className={linkClasses}>
          Sign in
        </a>
      </p>
    </Card>
  )
}

/** Whether an answer names the field its message belongs to. */
function hasField(answer: Answer | SignUpProblem): answer is SignUpProblem {
  return typeof answer === "object" && answer !== null && "field" in answer
}

export { SignUp, type NewAccount, type SignUpProblem }
