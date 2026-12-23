"use client"

import { useEffect, useRef, useState } from "react"

import { PlusIcon } from "@/components/icons/plus"
import { SlidersIcon } from "@/components/icons/sliders"
import { Button } from "@/components/ui/button"
import { SearchField } from "@/components/ui/search-field"

export function FocusShortcut() {
  const projects = ["Website redesign", "Public API", "Mobile app", "Billing", "Docs", "Infrastructure"]
  const field = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const found = projects.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement
      if (event.key !== "/" || target.closest("input, textarea, select, [contenteditable]")) return
      event.preventDefault()
      field.current?.focus()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="w-full max-w-xs">
      <SearchField
        ref={field}
        value={query}
        onValueChange={setQuery}
        placeholder="Search projects"
        shortcut="/"
        aria-label="Search projects"
        aria-keyshortcuts="/"
      />
      <p aria-live="polite" className="mt-2 px-1 text-[13px] text-ink-2">
        {found.length} of {projects.length} projects
      </p>
      <ul className="mt-1 grid text-[length:var(--fs-ui)]">
        {found.map((name) => (
          <li key={name} className="flex h-9 items-center border-b border-line px-1 last:border-b-0">
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SubmitToSearch() {
  const [query, setQuery] = useState("")
  const [searched, setSearched] = useState("")

  return (
    <form
      role="search"
      className="grid w-full max-w-xs gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        setSearched(query.trim())
      }}
    >
      <SearchField
        value={query}
        onValueChange={(next) => {
          setQuery(next)
          if (!next) setSearched("")
        }}
        placeholder="Search customers"
        enterKeyHint="search"
        aria-label="Search customers"
      />
      <p aria-live="polite" className="px-1 text-[13px] text-ink-2">
        {searched ? `Showing customers that match "${searched}".` : "Press Enter to search. Nothing runs while you type."}
      </p>
    </form>
  )
}

export function InToolbar() {
  return (
    <div className="flex w-full max-w-lg items-center gap-2">
      <SearchField defaultValue="acme" placeholder="Search invoices" aria-label="Search invoices" className="flex-1" />
      <Button variant="outline" size="icon" aria-label="Filters">
        <SlidersIcon />
      </Button>
      <Button>
        <PlusIcon />
        New invoice
      </Button>
    </div>
  )
}
