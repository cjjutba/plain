"use client"

import { useState } from "react"

import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { CircleDotIcon } from "@/components/icons/circle-dot"
import { ColumnsIcon } from "@/components/icons/columns"
import { UserIcon } from "@/components/icons/user"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"

export function SortBy() {
  const options = [
    { value: "updated", label: "Last updated" },
    { value: "created", label: "Newest" },
    { value: "priority", label: "Priority" },
    { value: "title", label: "Title" },
  ]
  const [sort, setSort] = useState("updated")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <ArrowUpDownIcon />
          Sort: {options.find((option) => option.value === sort)?.label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Sort issues by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Columns() {
  const [columns, setColumns] = useState([
    { key: "status", label: "Status", shown: true },
    { key: "assignee", label: "Assignee", shown: true },
    { key: "due", label: "Due date", shown: false },
    { key: "priority", label: "Priority", shown: true },
  ])

  function toggle(key: string, shown: boolean) {
    setColumns((current) => current.map((column) => (column.key === key ? { ...column, shown } : column)))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <ColumnsIcon />
          Columns
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Show columns</DropdownMenuLabel>
        {columns.map((column) => (
          <DropdownMenuCheckboxItem
            key={column.key}
            checked={column.shown}
            onCheckedChange={(shown) => toggle(column.key, shown)}
            onSelect={(event) => event.preventDefault()}
          >
            {column.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Submenus() {
  const statuses = ["Backlog", "In progress", "In review", "Done"]
  const people = ["Mia Andersson", "Noah Okafor", "Priya Raman"]
  const more = ["Sam Lindqvist", "Tomas Reyes"]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          ENG-214
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <CircleDotIcon />
            Set status
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {statuses.map((status) => (
              <DropdownMenuItem key={status} onSelect={() => toast(`ENG-214 moved to ${status}`)}>
                {status}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <UserIcon />
            Assign to
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {people.map((person) => (
              <DropdownMenuItem key={person} onSelect={() => toast(`ENG-214 assigned to ${person}`)}>
                {person}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>More people</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {more.map((person) => (
                  <DropdownMenuItem key={person} onSelect={() => toast(`ENG-214 assigned to ${person}`)}>
                    {person}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
