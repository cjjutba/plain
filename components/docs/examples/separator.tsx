"use client"


import { BoldIcon } from "@/components/icons/bold"
import { ItalicIcon } from "@/components/icons/italic"
import { KeyIcon } from "@/components/icons/key"
import { LinkIcon } from "@/components/icons/link"
import { ListIcon } from "@/components/icons/list"
import { ListOrderedIcon } from "@/components/icons/list-ordered"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

export function OrDivider() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Button variant="outline">
        <KeyIcon />
        Continue with SSO
      </Button>
      <div className="flex items-center gap-3 text-[12px] text-ink-3">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </div>
      <Input type="email" placeholder="you@acme.co" aria-label="Email" />
      <Button>Continue with email</Button>
    </div>
  )
}

export function Toolbar() {
  return (
    <div
      role="group"
      aria-label="Text formatting"
      className="flex items-center gap-1 rounded-xl border border-line bg-surface p-1 shadow-card"
    >
      <Button size="icon-sm" variant="ghost" aria-label="Bold">
        <BoldIcon />
      </Button>
      <Button size="icon-sm" variant="ghost" aria-label="Italic">
        <ItalicIcon />
      </Button>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <Button size="icon-sm" variant="ghost" aria-label="Bulleted list">
        <ListIcon />
      </Button>
      <Button size="icon-sm" variant="ghost" aria-label="Numbered list">
        <ListOrderedIcon />
      </Button>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <Button size="icon-sm" variant="ghost" aria-label="Link">
        <LinkIcon />
      </Button>
    </div>
  )
}
