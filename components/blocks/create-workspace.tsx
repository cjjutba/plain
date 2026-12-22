"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { TagInput } from "@/components/ui/tag-input"

type NewWorkspace = { name: string; slug: string; invites: string[] }

const MAX_INVITES = 10

/*
 * The first thing after sign up. The address follows the name until someone
 * edits it, and says whether it is free as they type. Invites can wait.
 */
function CreateWorkspace({
  domain = "acme.app/",
  onCheck,
  onCreate,
  className,
}: {
  /** Shown before the address. */
  domain?: string
  /** Return true if the address is free. Leave out to skip the check. */
  onCheck?: (slug: string) => Promise<boolean>
  /** Return nothing when it worked, or the message to show. */
  onCreate: (workspace: NewWorkspace) => Promise<string | void>
  className?: string
}) {
  const [name, setName] = React.useState("")
  const [typed, setTyped] = React.useState<string | null>(null)
  const [invites, setInvites] = React.useState<string[]>([])
  /* The last answer, with the address it was for. */
  const [checked, setChecked] = React.useState<{ slug: string; free: boolean } | null>(null)
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const slugInput = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const shown = typed ?? toSlug(name)
  /* A dash at the end is fine while typing, not in the address. */
  const slug = toSlug(shown)
  const answer = checked?.slug === slug ? checked.free : null
  const taken = answer === false
  const wrong = invites.filter((email) => !/^\S+@\S+\.\S+$/.test(email))

  const check = React.useEffectEvent(async (value: string, stale: () => boolean) => {
    try {
      const free = await onCheck?.(value)
      if (!stale() && free !== undefined) setChecked({ slug: value, free })
    } catch {
      /* Can't tell. Your server has the last word when it is created. */
    }
  })

  React.useEffect(() => {
    if (!slug) return
    let gone = false
    const timer = setTimeout(() => check(slug, () => gone), 350)
    return () => {
      gone = true
      clearTimeout(timer)
    }
  }, [slug])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (pending) return
    if (!slug || taken) return slugInput.current?.focus()
    if (wrong.length > 0) return
    setPending(true)
    setError("")
    try {
      const message = await onCreate({ name: name.trim(), slug, invites })
      if (message) setError(message)
    } catch {
      setError("The workspace was not made. Try again.")
    }
    setPending(false)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-[19px]">Create a workspace</CardTitle>
        <CardDescription>Where your team keeps its projects. You can change all of this later.</CardDescription>
      </CardHeader>

      <form onSubmit={submit} className="grid gap-5">
        <Field>
          <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
          <Input
            id={`${id}-name`}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Acme"
            autoComplete="organization"
            maxLength={60}
            required
          />
        </Field>

        <Field invalid={taken}>
          <FieldLabel htmlFor={`${id}-slug`}>Address</FieldLabel>
          <InputGroup>
            <InputGroupAddon>{domain}</InputGroupAddon>
            <InputGroupInput
              ref={slugInput}
              id={`${id}-slug`}
              value={shown}
              onChange={(event) => setTyped(toSlug(event.target.value, true))}
              placeholder="acme"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={40}
              required
              aria-invalid={taken}
              aria-describedby={`${id}-state`}
              className="pl-0.5"
            />
            <InputGroupAddon align="end">
              {onCheck && slug && answer === null && <Spinner className="size-3.5" label="Checking" />}
              {answer && <CheckIcon aria-hidden play="mount" className="text-ok-ink" />}
            </InputGroupAddon>
          </InputGroup>
          <div id={`${id}-state`} aria-live="polite">
            {taken ? (
              <FieldError>That address is taken. Try another.</FieldError>
            ) : (
              <FieldDescription>{answer ? "It is free." : "Lowercase letters, numbers and dashes."}</FieldDescription>
            )}
          </div>
        </Field>

        <Field invalid={wrong.length > 0}>
          <FieldLabel htmlFor={`${id}-invites`}>
            Invite people <span className="font-normal text-ink-2">(optional)</span>
          </FieldLabel>
          <TagInput
            id={`${id}-invites`}
            value={invites}
            onValueChange={setInvites}
            max={MAX_INVITES}
            inputMode="email"
            placeholder="sam@acme.dev"
            aria-describedby={`${id}-invites-hint`}
          />
          <div id={`${id}-invites-hint`} aria-live="polite">
            {wrong.length > 0 ? (
              <FieldError>{`${wrong[0]} is not an email address.`}</FieldError>
            ) : (
              <FieldDescription>Press Enter or a comma after each one.</FieldDescription>
            )}
          </div>
        </Field>

        <FieldError>{error}</FieldError>
        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Spinner />}
          Create workspace
        </Button>
      </form>
    </Card>
  )
}

/** "Café & Co" becomes "cafe-co". `typing` leaves a dash at the end alone. */
function toSlug(text: string, typing = false) {
  const slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-/, "")
    .slice(0, 40)
  return typing ? slug : slug.replace(/-$/, "")
}

export { CreateWorkspace, type NewWorkspace }
