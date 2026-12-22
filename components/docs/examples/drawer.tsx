"use client"

import { useState, useSyncExternalStore } from "react"

import { ArchiveIcon } from "@/components/icons/archive"
import { CopyIcon } from "@/components/icons/copy"
import { LinkIcon } from "@/components/icons/link"
import { MoreIcon } from "@/components/icons/more"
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
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

export function ResponsiveDialog() {
  const [open, setOpen] = useState(false)
  const wide = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(min-width: 640px)")
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia("(min-width: 640px)").matches,
    () => true
  )

  const field = (
    <div className="grid gap-1.5">
      <Label htmlFor="reply-body">Comment</Label>
      <Textarea id="reply-body" placeholder="Write a reply" />
    </div>
  )

  function post() {
    setOpen(false)
    toast.success("Comment posted")
  }

  if (wide) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Reply to Mia</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reply to Mia</DialogTitle>
            <DialogDescription>Mia is notified when you post.</DialogDescription>
          </DialogHeader>
          {field}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button onClick={post}>Post comment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline">Reply to Mia</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Reply to Mia</DrawerTitle>
          <DrawerDescription>Mia is notified when you post.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>{field}</DrawerBody>
        <DrawerFooter>
          <Button size="lg" onClick={post}>
            Post comment
          </Button>
          <DrawerClose asChild>
            <Button size="lg" variant="ghost">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export function PickProject() {
  const projects = [
    "Website redesign",
    "Mobile app",
    "Billing",
    "Design system",
    "Onboarding",
    "Analytics",
    "Public API",
    "Help centre",
    "Integrations",
    "Security review",
    "Q1 planning",
    "Hiring",
  ]
  const [project, setProject] = useState(projects[0])

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Move issue</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move to project</DrawerTitle>
          <DrawerDescription>The issue keeps its comments and history.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="max-h-[45dvh]">
          <RadioGroup value={project} onValueChange={setProject} className="gap-0">
            {projects.map((name) => (
              <Label key={name} className="h-12 justify-between border-b border-line font-normal last:border-b-0">
                {name}
                <RadioGroupItem value={name} />
              </Label>
            ))}
          </RadioGroup>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button size="lg" onClick={() => toast.success(`Moved to ${project}`)}>
              Move issue
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export function ActionSheet() {
  const actions = [
    { label: "Copy link", icon: <LinkIcon /> },
    { label: "Duplicate", icon: <CopyIcon /> },
    { label: "Archive", icon: <ArchiveIcon /> },
  ]

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Issue actions">
          <MoreIcon />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Fix webhook retries</DrawerTitle>
          <DrawerDescription>ENG-214 in Website redesign</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="grid gap-1 py-2">
          {actions.map((action) => (
            <DrawerClose key={action.label} asChild>
              <Button
                variant="ghost"
                size="lg"
                className="justify-start"
                onClick={() => toast(`${action.label}: ENG-214`)}
              >
                {action.icon}
                {action.label}
              </Button>
            </DrawerClose>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button size="lg" variant="outline">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
