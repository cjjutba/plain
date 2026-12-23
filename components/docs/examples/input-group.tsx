"use client"

import { useState } from "react"

import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { LockIcon } from "@/components/icons/lock"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function WorkspaceUrl() {
  const [slug, setSlug] = useState("Acme Corp")
  const invalid = slug !== "" && !/^[a-z0-9-]+$/.test(slug)

  return (
    <Field invalid={invalid} className="w-full max-w-sm">
      <FieldLabel htmlFor="workspace-url">Workspace URL</FieldLabel>
      <InputGroup>
        <InputGroupAddon>plain.app/</InputGroupAddon>
        <InputGroupInput
          id="workspace-url"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? "workspace-url-error" : undefined}
          className="pl-0.5"
        />
      </InputGroup>
      <FieldDescription>This is the address your team will use.</FieldDescription>
      <FieldError id="workspace-url-error">
        {invalid && "Use lowercase letters, numbers and hyphens only, like acme-corp."}
      </FieldError>
    </Field>
  )
}

export function PasswordToggle() {
  const [shown, setShown] = useState(false)

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="new-password">New password</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="new-password"
          type={shown ? "text" : "password"}
          defaultValue="correct horse battery"
          autoComplete="new-password"
        />
        <InputGroupAddon align="inline-end">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Show password"
            aria-pressed={shown}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}

export function TitleCounter() {
  const [title, setTitle] = useState("Checkout fails on Safari")
  const max = 60

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="issue-title">Issue title</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="issue-title"
          value={title}
          maxLength={max}
          onChange={(event) => setTitle(event.target.value)}
        />
        <InputGroupAddon align="inline-end" className="tabular-nums">
          {title.length}/{max}
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>A short line people can scan in a list.</FieldDescription>
    </Field>
  )
}

export function Managed() {
  return (
    <Field disabled className="w-full max-w-sm">
      <FieldLabel htmlFor="login-email">Email</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <LockIcon />
        </InputGroupAddon>
        <InputGroupInput id="login-email" type="email" defaultValue="sam@acme.co" disabled />
      </InputGroup>
      <FieldDescription>Your company login manages this address.</FieldDescription>
    </Field>
  )
}
