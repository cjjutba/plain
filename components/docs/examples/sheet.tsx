"use client"

import { useState } from "react"

import { FolderIcon } from "@/components/icons/folder"
import { InboxIcon } from "@/components/icons/inbox"
import { MenuIcon } from "@/components/icons/menu"
import { ReceiptIcon } from "@/components/icons/receipt"
import { SettingsIcon } from "@/components/icons/settings"
import { SlidersIcon } from "@/components/icons/sliders"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"

export function Sides() {
  const notifications = ["Mia commented on ENG-214", "Build 1842 passed on main", "Invoice INV-2041 was paid"]

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Notifications</SheetTitle>
              <SheetDescription>This sheet slides in from the {side} edge.</SheetDescription>
            </SheetHeader>
            <ul className="grid gap-2 text-ink-2">
              {notifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Mark all as read</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}

export function Filters() {
  const [open, setOpen] = useState(false)
  const [archived, setArchived] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">
          <SlidersIcon />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter issues</SheetTitle>
          <SheetDescription>Narrow the list by status and owner.</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid content-start gap-6">
          <div role="group" aria-labelledby="filter-status" className="grid gap-3">
            <p id="filter-status" className="text-[13px] font-medium">
              Status
            </p>
            {["Backlog", "In progress", "In review", "Done"].map((status) => (
              <Label key={status} className="font-normal">
                <Checkbox defaultChecked={status !== "Done"} />
                {status}
              </Label>
            ))}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="filter-owner">Owner</Label>
            <Select defaultValue="anyone">
              <SelectTrigger id="filter-owner" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="anyone">Anyone</SelectItem>
                <SelectItem value="me">Assigned to me</SelectItem>
                <SelectItem value="none">Unassigned</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="filter-archived">Show archived</Label>
            <Switch id="filter-archived" checked={archived} onCheckedChange={setArchived} />
          </div>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <Button
            onClick={() => {
              setOpen(false)
              toast("Filters applied", { description: "Showing 24 issues." })
            }}
          >
            Show 24 issues
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export function MobileMenu() {
  const links = [
    { label: "Inbox", icon: <InboxIcon /> },
    { label: "Projects", icon: <FolderIcon /> },
    { label: "Invoices", icon: <ReceiptIcon /> },
    { label: "Settings", icon: <SettingsIcon /> },
  ]

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Open menu">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Acme</SheetTitle>
          <SheetDescription className="sr-only">Main navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="grid gap-1">
          {links.map((link) => (
            <SheetClose key={link.label} asChild>
              <Button variant="ghost" className="justify-start">
                {link.icon}
                {link.label}
              </Button>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
