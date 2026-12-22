"use client"

import { useState } from "react"

import { ShareIcon } from "@/components/icons/share"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { toast } from "@/components/ui/toast"

export function Placement() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} aria-label="Sprint 14" className="w-56">
            <p className="font-medium">Sprint 14</p>
            <p className="mt-1 text-ink-2">Ends Friday. 18 of 26 issues are done.</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}

export function ShareLink() {
  const [open, setOpen] = useState(false)
  const link = "https://acme.co/reports/q4-2026"

  function copy() {
    void navigator.clipboard.writeText(link)
    setOpen(false)
    toast("Link copied")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <ShareIcon />
          Share
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-label="Share report" className="grid gap-3">
        <div className="grid gap-1">
          <p className="font-medium">Share Q4 report</p>
          <p className="text-[13px] text-ink-2">Anyone with the link can view it.</p>
        </div>
        <Input readOnly value={link} aria-label="Report link" onFocus={(event) => event.currentTarget.select()} />
        <div className="flex justify-end gap-2">
          <PopoverClose asChild>
            <Button size="sm" variant="ghost">
              Done
            </Button>
          </PopoverClose>
          <Button size="sm" onClick={copy}>
            Copy link
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function Anchored() {
  return (
    <Popover>
      <PopoverAnchor asChild>
        <div className="flex items-center gap-3 rounded-lg border border-line bg-field py-1 pr-1 pl-3 text-[length:var(--fs-ui)] text-ink-2">
          Estimate: 3 days
          <PopoverTrigger asChild>
            <Button size="sm" variant="secondary">
              Change
            </Button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent align="start" aria-label="Change estimate" className="grid w-64 gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="estimate-days">Days</Label>
          <Input id="estimate-days" type="number" min={1} defaultValue={3} />
        </div>
        <PopoverClose asChild>
          <Button size="sm" className="justify-self-end">
            Update
          </Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}
