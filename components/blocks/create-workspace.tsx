"use client"

import * as React from "react"

import { ask, useBusy, type Answer } from "@/lib/block-hooks"
import { attempt, type ActionError } from "@/lib/block-utils"
import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { TagInput } from "@/components/ui/tag-input"

type NewWorkspace = { name: string; slug: string; invites: string[] }

const MAX_INVITES = 10

/*
 * The first thing after sign up. The address follows the name until someone
 * edits it, and says whether it is free as they type. Invites can wait. After
 * it worked the form stays locked while the next page loads.
 */
function CreateWorkspace({
  domain,
  onCheck,
  onCreate,
  className,
}: {
  /** Shown before the address, such as "acme.app/". */
  domain?: string
  /** Return true if the address is free. Leave out to skip the check. */
  onCheck?: (slug: string) => Promise<boolean | ActionError>
  /** Return nothing when it worked, or the message to show. */
  onCreate: (workspace: NewWorkspace) => Promise<Answer> | Answer
  className?: string
}) {
  const [name, setName] = React.useState("")
  const [typed, setTyped] = React.useState<string | null>(null)
  const [invites, setInvites] = React.useState<string[]>([])
  /* The last answer, with the address it was for. */
  const [checked, setChecked] = React.useState<{ slug: string; answer: "free" | "taken" | "failed" } | null>(null)
  /* One more each time someone asks to check again. */
  const [tries, setTries] = React.useState(0)
  const { busy, start, finish, fail, free: unlock } = useBusy()
  const [error, setError] = React.useState("")
  const slugInput = React.useRef<HTMLInputElement>(null)
  const invitesInput = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const shown = typed ?? toSlug(name)
  /* A dash at the end is fine while typing, not in the address. */
  const slug = toSlug(shown)
  const answer = checked?.slug === slug ? checked.answer : null
  const taken = answer === "taken"
  const checks = !!onCheck
  const wrong = invites.filter((email) => !/^\S+@\S+\.\S+$/.test(email))

  /* The newest onCheck, so a new function on each render does not start the check over. */
  const check = React.useRef(onCheck)
  React.useEffect(() => {
    check.current = onCheck
  })

  React.useEffect(() => {
    if (!slug || !checks) return
    let gone = false
    const timer = setTimeout(async () => {
      const result = await attempt(() => check.current?.(slug), "")
      if (gone) return
      /* A failed check stops nobody. Your server has the last word when it is created. */
      setChecked({ slug, answer: result.ok && result.value === true ? "free" : result.ok && result.value === false ? "taken" : "failed" })
    }, 350)
    return () => {
      gone = true
      clearTimeout(timer)
    }
  }, [slug, checks, tries])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    if (!slug || taken) return slugInput.current?.focus()
    if (wrong.length > 0) return invitesInput.current?.focus()
    start("send")
    setError("")
    const message = await ask(() => onCreate({ name: name.trim(), slug, invites }), "The workspace was not made. Try again.")
    if (!message) return finish()
    setError(message)
    fail()
  }

  return (
    <Card className={className}>
      <CardHeader>
        <h2 className="col-start-1 text-[19px] leading-snug font-semibold tracking-[-0.01em]">Create a workspace</h2>
        <CardDescription>Where your team keeps its projects. You can change all of this later.</CardDescription>
      </CardHeader>

      <form onSubmit={submit} onChange={unlock} className="grid gap-5">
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
            {domain && <InputGroupAddon>{domain}</InputGroupAddon>}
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
              className={domain ? "ps-0.5" : undefined}
            />
            <InputGroupAddon align="inline-end">
              {checks && slug && answer === null && <Spinner className="size-3.5" label="Checking" />}
              {answer === "free" && <CheckIcon aria-hidden play="mount" className="text-ok-ink" />}
            </InputGroupAddon>
          </InputGroup>
          {/* The error is an alert already, so only the other lines are live. */}
          <div id={`${id}-state`}>
            <FieldDescription aria-live="polite">
              {answer === "free" && "It is free."}
              {answer === "failed" && "We could not check this address."}
              {answer === null && "Lowercase letters, numbers and dashes."}
            </FieldDescription>
            {taken && <FieldError>That address is taken. Try another.</FieldError>}
          </div>
          {answer === "failed" && (
            <button
              type="button"
              onClick={() => {
                setChecked(null)
                setTries(tries + 1)
                slugInput.current?.focus()
              }}
              className="w-fit cursor-pointer rounded-sm text-[13px] font-medium text-ink underline underline-offset-4 focus-ring"
            >
              Check again
            </button>
          )}
        </Field>

        <Field invalid={wrong.length > 0}>
          <FieldLabel htmlFor={`${id}-invites`}>
            Invite people <span className="font-normal text-ink-2">(optional)</span>
          </FieldLabel>
          <TagInput
            ref={invitesInput}
            id={`${id}-invites`}
            value={invites}
            onValueChange={setInvites}
            max={MAX_INVITES}
            inputMode="email"
            placeholder="name@company.com"
            aria-describedby={`${id}-invites-hint`}
          />
          <div id={`${id}-invites-hint`}>
            {wrong.length > 0 ? (
              <FieldError>{`${wrong[0]} is not an email address.`}</FieldError>
            ) : (
              <FieldDescription>Press Enter or a comma after each one.</FieldDescription>
            )}
          </div>
        </Field>

        <FieldError>{error}</FieldError>
        <Button type="submit" size="lg" disabled={busy !== null}>
          {busy === "send" && <Spinner />}
          {busy === "done" && <CheckIcon aria-hidden play="mount" />}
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
