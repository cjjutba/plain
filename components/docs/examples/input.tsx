"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Types() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="types-email">Work email</Label>
        <Input id="types-email" type="email" autoComplete="email" placeholder="maya@acme.co" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="types-password">Password</Label>
        <Input id="types-password" type="password" autoComplete="new-password" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="types-logo">Workspace logo</Label>
        <Input id="types-logo" type="file" accept="image/png,image/svg+xml" />
      </div>
    </div>
  )
}

export function DisabledAndReadOnly() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="state-invoice">Invoice ID</Label>
        <Input id="state-invoice" defaultValue="INV-2041" readOnly className="font-mono" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="state-plan">Plan</Label>
        <Input id="state-plan" defaultValue="Team, billed yearly" disabled />
      </div>
    </div>
  )
}

export function Controlled() {
  const [name, setName] = useState("Website redesign")
  const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="controlled-name">Project name</Label>
      <Input id="controlled-name" value={name} onChange={(event) => setName(event.target.value)} />
      <p className="font-mono text-[12.5px] text-ink-3">/projects/{slug || "untitled"}</p>
    </div>
  )
}

export function BesideButton() {
  const [sent, setSent] = useState("")

  return (
    <form
      className="grid w-full max-w-sm gap-1.5"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(String(new FormData(event.currentTarget).get("email")))
      }}
    >
      <Label htmlFor="invite-email">Invite a teammate</Label>
      <div className="flex gap-2">
        <Input id="invite-email" name="email" type="email" placeholder="sam@acme.co" required />
        <Button type="submit">Invite</Button>
      </div>
      <p role="status" className="text-[13px] text-ink-2">
        {sent ? `Invite sent to ${sent}.` : "They get an email with a link."}
      </p>
    </form>
  )
}
