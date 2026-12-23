"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { TagInput } from "@/components/ui/tag-input"

export function InviteByEmail() {
  const [emails, setEmails] = useState<string[]>([])
  const [error, setError] = useState("")

  function change(next: string[]) {
    const bad = next.filter((email) => !/^\S+@\S+\.\S+$/.test(email))
    setEmails(next.filter((email) => !bad.includes(email)))
    setError(bad.length ? `${bad[0]} is not an email address.` : "")
  }

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Field invalid={Boolean(error)}>
        <FieldLabel htmlFor="invite-emails">Invite people</FieldLabel>
        <TagInput
          id="invite-emails"
          value={emails}
          onValueChange={change}
          placeholder="Add an email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "invite-emails-error" : undefined}
        />
        <FieldDescription>Press Enter or a comma after each address, or paste a list.</FieldDescription>
        <FieldError id="invite-emails-error">{error}</FieldError>
      </Field>
      <Button disabled={emails.length === 0} className="justify-self-start">
        {emails.length ? `Send ${emails.length} ${emails.length === 1 ? "invite" : "invites"}` : "Send invites"}
      </Button>
    </div>
  )
}

export function States() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Field>
        <FieldLabel htmlFor="tags-full">Keywords</FieldLabel>
        <TagInput
          id="tags-full"
          aria-describedby="tags-full-hint"
          defaultValue={["billing", "invoices", "export"]}
          max={3}
          placeholder="Add a keyword"
        />
        <FieldDescription id="tags-full-hint">3 of 3 used. Remove one to add another.</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel htmlFor="tags-off">Reviewers</FieldLabel>
        <TagInput id="tags-off" disabled defaultValue={["ana", "jo"]} />
        <FieldDescription>Only the project owner can change reviewers.</FieldDescription>
      </Field>
    </div>
  )
}

export function InAForm() {
  const [sent, setSent] = useState<string[]>([])

  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(new FormData(event.currentTarget).getAll("keywords").map(String))
      }}
    >
      <Field>
        <FieldLabel htmlFor="form-keywords">Keywords</FieldLabel>
        <TagInput id="form-keywords" name="keywords" required defaultValue={["design"]} placeholder="Add a keyword" />
      </Field>
      <Button type="submit" className="justify-self-start">
        Save keywords
      </Button>
      {sent.length > 0 && (
        <p className="font-mono text-[12.5px] text-ink-2">{sent.map((tag) => `keywords=${tag}`).join("&")}</p>
      )}
    </form>
  )
}
