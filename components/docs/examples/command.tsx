"use client"

import { useState } from "react"

import { CheckIcon } from "@/components/icons/check"
import { CircleDotIcon } from "@/components/icons/circle-dot"
import { SearchIcon } from "@/components/icons/search"
import { TagIcon } from "@/components/icons/tag"
import { UserIcon } from "@/components/icons/user"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { toast } from "@/components/ui/toast"

export function IssueSwitcher() {
  const issues = [
    { id: "ENG-214", title: "Fix webhook retries", status: "In progress" },
    { id: "ENG-198", title: "Export invoices as CSV", status: "In review" },
    { id: "ENG-187", title: "Dark mode flicker on first load", status: "Backlog" },
    { id: "ENG-176", title: "Rate limit the public API", status: "Done" },
  ]
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(issues[0])

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <SearchIcon />
        Go to issue
        <span className="font-mono text-[12px] text-ink-2">{current.id}</span>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Go to issue" description="Search issues by number or title.">
        <CommandInput placeholder="Search issues" />
        <CommandList>
          <CommandEmpty>No issue matches.</CommandEmpty>
          <CommandGroup heading="Recent issues">
            {issues.map((issue) => (
              <CommandItem
                key={issue.id}
                value={`${issue.id} ${issue.title}`}
                onSelect={() => {
                  setCurrent(issue)
                  setOpen(false)
                }}
              >
                <span className="font-mono text-[12px] text-ink-2">{issue.id}</span>
                {issue.title}
                <span className="ml-auto text-[12px] text-ink-2">{issue.status}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export function ChangeStatus() {
  const statuses = ["Backlog", "In progress", "In review", "Done"]
  const people = ["Mia Andersson", "Noah Okafor", "Priya Raman"]
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState<"home" | "status" | "owner">("home")
  const [search, setSearch] = useState("")

  function onOpenChange(next: boolean) {
    setOpen(next)
    if (!next) {
      setPage("home")
      setSearch("")
    }
  }

  function go(next: "status" | "owner") {
    setPage(next)
    setSearch("")
  }

  function pick(message: string) {
    toast(message)
    onOpenChange(false)
  }

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Update ENG-214
      </Button>
      <CommandDialog open={open} onOpenChange={onOpenChange} title="Update ENG-214" description="Change the status or the owner.">
        <CommandInput
          placeholder={page === "home" ? "What do you want to change?" : page === "status" ? "Pick a status" : "Pick an owner"}
          value={search}
          onValueChange={setSearch}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && search === "" && page !== "home") {
              event.preventDefault()
              setPage("home")
            }
          }}
        />
        <CommandList>
          <CommandEmpty>Nothing found.</CommandEmpty>
          {page === "home" && (
            <CommandGroup heading="ENG-214">
              <CommandItem onSelect={() => go("status")}>
                <CircleDotIcon />
                Change status
              </CommandItem>
              <CommandItem onSelect={() => go("owner")}>
                <UserIcon />
                Change owner
              </CommandItem>
            </CommandGroup>
          )}
          {page === "status" && (
            <CommandGroup heading="Status">
              {statuses.map((status) => (
                <CommandItem key={status} onSelect={() => pick(`ENG-214 moved to ${status}`)}>
                  {status}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          {page === "owner" && (
            <CommandGroup heading="Owner">
              {people.map((person) => (
                <CommandItem key={person} onSelect={() => pick(`ENG-214 assigned to ${person}`)}>
                  {person}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}

export function LabelPicker() {
  const labels = ["Bug", "Feature", "Design", "Docs", "Infrastructure"]
  const [selected, setSelected] = useState(["Bug"])

  function toggle(label: string) {
    setSelected((current) => (current.includes(label) ? current.filter((item) => item !== label) : [...current, label]))
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <TagIcon />
          Labels{selected.length > 0 && ` (${selected.length})`}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Labels" className="w-60 p-0">
        <Command label="Labels">
          <CommandInput placeholder="Find a label" />
          <CommandList>
            <CommandEmpty>No label found.</CommandEmpty>
            <CommandGroup>
              {labels.map((label) => (
                <CommandItem key={label} value={label} onSelect={() => toggle(label)}>
                  {selected.includes(label) ? <CheckIcon /> : <span className="size-4" />}
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
