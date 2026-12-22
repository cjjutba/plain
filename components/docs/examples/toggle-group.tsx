"use client"

import { useState } from "react"

import { GridIcon } from "@/components/icons/grid"
import { KanbanIcon } from "@/components/icons/kanban"
import { ListIcon } from "@/components/icons/list"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function ViewSwitcher() {
  const [view, setView] = useState("list")

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        type="single"
        value={view}
        onValueChange={(next) => next && setView(next)}
        aria-label="Issue view"
      >
        <ToggleGroupItem value="list">
          <ListIcon />
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="board">
          <KanbanIcon />
          Board
        </ToggleGroupItem>
        <ToggleGroupItem value="grid">
          <GridIcon />
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
      <p className="text-ink-2">Showing 24 issues as a {view}.</p>
    </div>
  )
}

export function StatusFilters() {
  const [filters, setFilters] = useState<string[]>(["open", "mine"])

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup type="multiple" value={filters} onValueChange={setFilters} aria-label="Filter issues">
        <ToggleGroupItem value="open">Open</ToggleGroupItem>
        <ToggleGroupItem value="mine">Assigned to me</ToggleGroupItem>
        <ToggleGroupItem value="unassigned">Unassigned</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-ink-2">
        {filters.length === 0 ? "No filters on." : `${filters.length} of 3 filters on.`}
      </p>
    </div>
  )
}

export function DisabledSegment() {
  return (
    <ToggleGroup type="single" defaultValue="monthly" aria-label="Billing period">
      <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
      <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
      <ToggleGroupItem value="lifetime" disabled>
        Lifetime
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
