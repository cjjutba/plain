"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function MoveToProject() {
  const projects = ["Website redesign", "Public API", "Mobile app", "Billing and invoices", "Docs and guides", "Infrastructure"]
  const [open, setOpen] = useState(false)
  const [project, setProject] = useState<string | null>(null)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Move issue</Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Move issue" className="grid gap-3">
        <Field>
          <FieldLabel htmlFor="move-project">Move issue to</FieldLabel>
          <Combobox items={projects} value={project} onValueChange={setProject}>
            <ComboboxInput id="move-project" placeholder="Search projects" />
            <ComboboxContent>
              <ComboboxEmpty>No project by that name.</ComboboxEmpty>
              <ComboboxList>
                {(name: string) => (
                  <ComboboxItem key={name} value={name}>
                    {name}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
        <Button disabled={!project} className="justify-self-end" onClick={() => setOpen(false)}>
          Move
        </Button>
      </PopoverContent>
    </Popover>
  )
}

export function SearchByEmail() {
  const people = [
    { value: "ana", label: "Ana Costa", email: "ana@acme.co" },
    { value: "jo", label: "Jo Rivera", email: "jo.rivera@northwind.io" },
    { value: "sam", label: "Sam Okafor", email: "sam@acme.co" },
    { value: "mia", label: "Mia Andersson", email: "mia@fjord.studio" },
    { value: "kai", label: "Kai Dvorak", email: "kai@northwind.io" },
  ]
  type Person = (typeof people)[number]

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="reviewer-search">Reviewer</FieldLabel>
      <Combobox
        items={people}
        filter={(person: Person, query: string) =>
          `${person.label} ${person.email}`.toLowerCase().includes(query.trim().toLowerCase())
        }
      >
        <ComboboxInput id="reviewer-search" placeholder="Name or email" />
        <ComboboxContent>
          <ComboboxEmpty>No one matches that name or email.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.value} value={person}>
                <span className="flex flex-col">
                  <span>{person.label}</span>
                  <span className="text-[12.5px] text-ink-2">{person.email}</span>
                </span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>Type part of a name or an email domain, like northwind.</FieldDescription>
    </Field>
  )
}

export function InADialog() {
  const people = ["Ana Costa", "Jo Rivera", "Sam Okafor", "Mia Andersson", "Kai Dvorak", "Lena Fischer"]
  const [owner, setOwner] = useState<string | null>(null)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{owner ? `Owner: ${owner}` : "Assign an owner"}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign an owner</DialogTitle>
          <DialogDescription>They get a message about the issue.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Field>
            <FieldLabel htmlFor="dialog-owner">Owner</FieldLabel>
            <Combobox items={people} value={owner} onValueChange={setOwner}>
              <ComboboxInput id="dialog-owner" placeholder="Pick a person" />
              <ComboboxContent>
                <ComboboxEmpty>No one by that name.</ComboboxEmpty>
                <ComboboxList>
                  {(name: string) => (
                    <ComboboxItem key={name} value={name}>
                      {name}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function RequiredReviewer() {
  const reviewers = ["Ana Costa", "Jo Rivera", "Sam Okafor", "Mia Andersson"]
  const [reviewer, setReviewer] = useState<string | null>(null)
  const [error, setError] = useState("")

  return (
    <form
      className="grid w-full max-w-xs gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setError(reviewer ? "" : "Choose a reviewer before you send this.")
      }}
    >
      <Field invalid={Boolean(error)}>
        <FieldLabel htmlFor="required-reviewer">Reviewer</FieldLabel>
        <Combobox
          items={reviewers}
          value={reviewer}
          onValueChange={(next) => {
            setReviewer(next)
            setError("")
          }}
        >
          <ComboboxInput
            id="required-reviewer"
            placeholder="Pick a person"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "required-reviewer-error" : undefined}
          />
          <ComboboxContent>
            <ComboboxEmpty>No one by that name.</ComboboxEmpty>
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  {name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldError id="required-reviewer-error">{error}</FieldError>
      </Field>
      <Button type="submit" className="justify-self-start">
        Request review
      </Button>
    </form>
  )
}
