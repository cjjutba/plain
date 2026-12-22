"use client"

import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/toast"

export function InviteForm() {
  const [open, setOpen] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get("email")
    setOpen(false)
    toast.success("Invite sent", { description: `${email} can join Acme now.` })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Invite teammate</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={onSubmit} className="grid gap-5">
          <DialogHeader>
            <DialogTitle>Invite a teammate</DialogTitle>
            <DialogDescription>They get an email with a link that works for seven days.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="invite-email">Email</Label>
              <Input id="invite-email" name="email" type="email" placeholder="name@acme.co" required />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="invite-role">Role</Label>
              <Select name="role" defaultValue="member">
                <SelectTrigger id="invite-role" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send invite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function ReleaseNotes() {
  const releases = [
    { version: "2.4.0", date: "12 Dec", notes: ["Export invoices as CSV from the billing page.", "Filters remember their last value per project.", "Fixed a crash on comments with 200 mentions."] },
    { version: "2.3.2", date: "28 Nov", notes: ["Webhook retries back off up to one hour.", "Fixed the wrong total on partial refunds."] },
    { version: "2.3.0", date: "14 Nov", notes: ["Added a Viewer role that cannot edit issues.", "The sidebar remembers which groups you closed.", "Search covers comments."] },
    { version: "2.2.1", date: "30 Oct", notes: ["Fixed dates shifting by a day in the Pacific time zone.", "Faster load for projects with over 5,000 issues."] },
    { version: "2.2.0", date: "16 Oct", notes: ["Issues can have a due date.", "Bulk edit from the list with Shift click.", "New keyboard shortcut for assigning to yourself."] },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Release notes</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[min(80dvh,560px)] grid-rows-[auto_minmax(0,1fr)_auto]">
        <DialogHeader>
          <DialogTitle>Release notes</DialogTitle>
          <DialogDescription>What changed in the last five releases.</DialogDescription>
        </DialogHeader>
        <div className="-mx-6 grid gap-5 overflow-y-auto px-6">
          {releases.map((release) => (
            <section key={release.version} className="grid gap-1.5">
              <h3 className="font-medium">
                {release.version} <span className="font-normal text-ink-3">{release.date}</span>
              </h3>
              <ul className="grid list-disc gap-1 pl-4 text-ink-2">
                {release.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function PublishConfirm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Publish changelog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader className="pr-0">
          <DialogTitle>Publish version 2.4?</DialogTitle>
          <DialogDescription>The changelog goes live for 1,204 workspaces. You can unpublish it later.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <DialogClose asChild>
            <Button>Publish</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
