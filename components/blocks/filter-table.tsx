"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { FilterIcon } from "@/components/icons/filter"
import { TrashIcon } from "@/components/icons/trash"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SearchField } from "@/components/ui/search-field"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Status = "open" | "progress" | "done"
type Issue = {
  id: string
  title: string
  status: Status
  assignee: string
  /** An ISO date, like 2026-12-18. */
  updated: string
  /** The rest of the issue. The table does not show it. */
  text?: string
}

const STATUS: Record<Status, { label: string; badge: "default" | "warn" | "ok" }> = {
  open: { label: "Open", badge: "default" },
  progress: { label: "In progress", badge: "warn" },
  done: { label: "Done", badge: "ok" },
}
const STATUSES = Object.keys(STATUS) as Status[]

/* Sample data. Pass your own through `defaultIssues`. */
const SAMPLE: Issue[] = [
  { id: "PLN-142", title: "Export fails for accounts with no invoices", status: "open", assignee: "Maya Chen", updated: "2026-12-21" },
  { id: "PLN-141", title: "Audit log shows UTC for every viewer", status: "progress", assignee: "Tomas Silva", updated: "2026-12-21" },
  { id: "PLN-139", title: "Webhook retries stop after the third try", status: "open", assignee: "Priya Nair", updated: "2026-12-20" },
  { id: "PLN-137", title: "Seat count lags behind invites", status: "progress", assignee: "Jonas Weber", updated: "2026-12-19" },
  { id: "PLN-133", title: "Dark mode flashes on first load", status: "done", assignee: "Maya Chen", updated: "2026-12-18" },
  { id: "PLN-130", title: "CSV import drops the last row", status: "done", assignee: "Priya Nair", updated: "2026-12-16" },
  { id: "PLN-128", title: "Search ignores archived projects", status: "open", assignee: "Tomas Silva", updated: "2026-12-15" },
  { id: "PLN-124", title: "Password reset link opens twice", status: "done", assignee: "Jonas Weber", updated: "2026-12-12" },
  { id: "PLN-121", title: "Sort order resets after an edit", status: "open", assignee: "Maya Chen", updated: "2026-12-11" },
  { id: "PLN-118", title: "Avatar upload rejects PNG files", status: "progress", assignee: "Priya Nair", updated: "2026-12-09" },
]

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })

const titleClasses = "block max-w-[44ch] truncate font-medium @max-xl:max-w-[calc(100cqw-172px)]"

/* The columns drop out by the room the table has, not the window, so it also fits beside a panel. */
const COLUMNS: DataTableColumn<Issue>[] = [
  {
    id: "id",
    header: "ID",
    value: (row) => row.id,
    cell: (row) => <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{row.id}</span>,
    sortable: true,
    className: "hidden @xl:table-cell",
  },
  {
    id: "title",
    header: "Title",
    value: (row) => row.title,
    cell: (row) => <span className={titleClasses}>{row.title}</span>,
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
    value: (row) => STATUS[row.status].label,
    cell: (row) => <Badge variant={STATUS[row.status].badge}>{STATUS[row.status].label}</Badge>,
  },
  {
    id: "assignee",
    header: "Assignee",
    value: (row) => row.assignee,
    cell: (row) => <span className="whitespace-nowrap">{row.assignee}</span>,
    sortable: true,
    className: "hidden @2xl:table-cell",
  },
  {
    id: "updated",
    header: "Updated",
    /* The ISO date sorts in order. The cell shows it for people. */
    value: (row) => row.updated,
    cell: (row) => (
      <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{day.format(new Date(row.updated))}</span>
    ),
    sortable: true,
    align: "right",
    className: "hidden @4xl:table-cell",
  },
]

/*
 * A list with search, a status switch, an assignee filter and actions on the
 * rows you tick. Ticked rows stay ticked when the filters change, and the bar
 * says how many of them are out of view. It keeps the list itself, unless
 * you pass `issues`.
 */
function FilterTable({
  defaultIssues = SAMPLE,
  issues: controlled,
  onChange,
  onOpen,
  openId,
  pageSize = 8,
  className,
}: {
  defaultIssues?: Issue[]
  /** The list, when you keep it yourself. Save what onChange sends. */
  issues?: Issue[]
  /** Called with the whole list after a bulk action or an undo. */
  onChange?: (issues: Issue[]) => void
  /** Makes each title a button. `order` is every id that is left, as sorted, for next and previous. */
  onOpen?: (id: string, order: string[]) => void
  /** The issue that is open beside the table. */
  openId?: string | null
  pageSize?: number
  className?: string
}) {
  const [own, setOwn] = React.useState(defaultIssues)
  const issues = controlled ?? own
  /* The list as it is now, for an Undo pressed after something else changed. */
  const latest = React.useRef(issues)
  React.useEffect(() => {
    latest.current = issues
  }, [issues])
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<Status | "all">("all")
  const [people, setPeople] = React.useState<string[]>([])
  const [selected, setSelected] = React.useState<string[]>([])

  const everyone = [...new Set(issues.map((i) => i.assignee))].sort()
  const needle = query.trim().toLowerCase()
  /* Everything but the status, so each status can show its own count. */
  const found = issues.filter(
    (i) =>
      (people.length === 0 || people.includes(i.assignee)) &&
      `${i.id} ${i.title} ${i.assignee}`.toLowerCase().includes(needle)
  )
  const rows = status === "all" ? found : found.filter((i) => i.status === status)
  const hidden = selected.filter((id) => !rows.some((row) => row.id === id)).length

  const columns = !onOpen
    ? COLUMNS
    : COLUMNS.map((column) =>
        column.id !== "title"
          ? column
          : {
              ...column,
              cell: (row: Issue, shown: Issue[]) => (
                <button
                  type="button"
                  aria-current={row.id === openId || undefined}
                  onClick={() => onOpen(row.id, shown.map((i) => i.id))}
                  className={cn(titleClasses, "rounded-sm text-left underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-brand/25")}
                >
                  {row.title}
                </button>
              ),
            }
      )

  function save(next: Issue[]) {
    setOwn(next)
    onChange?.(next)
  }

  function apply(next: Issue[], message: string) {
    const before = issues
    const touched = selected
    save(next)
    setSelected([])
    /* Puts back the ones this changed, and leaves alone what happened to the others since. */
    const undo = () => {
      const now = new Map(latest.current.map((i) => [i.id, i]))
      const old = before.flatMap((i) => (touched.includes(i.id) ? i : (now.get(i.id) ?? [])))
      save([...latest.current.filter((i) => !before.some((b) => b.id === i.id)), ...old])
    }
    /* One id, so a new toast replaces the last and Undo only ever takes back the latest change. */
    toast(message, { id: "filter-table", action: { label: "Undo", onClick: undo } })
  }

  const count = `${selected.length} ${selected.length === 1 ? "issue" : "issues"}`

  function clear() {
    setQuery("")
    setStatus("all")
    setPeople([])
  }

  return (
    <div className={cn("@container grid min-w-0 grid-cols-1 gap-3 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          aria-label="Status"
          value={status}
          /* Pressing the active one again sends an empty value. Keep it on. */
          onValueChange={(next) => next && setStatus(next as Status | "all")}
          className="@max-xl:w-full"
        >
          {(["all", ...STATUSES] as const).map((s) => (
            <ToggleGroupItem key={s} value={s} className="@max-xl:flex-1 @max-xl:px-1.5">
              {s === "all" ? "All" : STATUS[s].label}
              <span className="font-mono text-[11.5px] font-normal text-ink-3 tabular-nums @max-[390px]:hidden">
                {s === "all" ? found.length : found.filter((i) => i.status === s).length}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="flex min-w-0 flex-1 items-center gap-2 @xl:justify-end">
          <SearchField
            value={query}
            onValueChange={setQuery}
            placeholder="Search issues"
            aria-label="Search issues"
            className="min-w-0 flex-1 @xl:max-w-60"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <FilterIcon />
                Assignee
                {people.length > 0 && <span className="font-mono text-[11.5px] tabular-nums">{people.length}</span>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Assigned to</DropdownMenuLabel>
              {everyone.map((name) => (
                <DropdownMenuCheckboxItem
                  key={name}
                  checked={people.includes(name)}
                  onCheckedChange={(on) => setPeople((p) => (on ? [...p, name] : p.filter((n) => n !== name)))}
                  /* Stay open, so you can pick more than one. */
                  onSelect={(event) => event.preventDefault()}
                >
                  {name}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="rounded-card border border-line bg-surface p-2 pb-2.5 shadow-card [&_tr:has([aria-current=true])]:bg-hover">
        {selected.length > 0 && (
          <div role="group" aria-label="Selected issues" className="mb-2 flex flex-wrap items-center gap-2 rounded-xl bg-fill p-1.5">
            <Button size="icon-sm" variant="ghost" aria-label="Clear selection" onClick={() => setSelected([])}>
              <XIcon />
            </Button>
            <p aria-live="polite" className="mr-auto tabular-nums">
              {selected.length} selected
              {hidden > 0 && <span className="text-ink-2">, {hidden} hidden by filters</span>}
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                apply(
                  issues.map((i) => (selected.includes(i.id) ? { ...i, status: "done" } : i)),
                  `${count} marked as done`
                )
              }
            >
              <CheckIcon play="mount" />
              Mark as done
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() =>
                apply(
                  issues.filter((i) => !selected.includes(i.id)),
                  `${count} deleted`
                )
              }
            >
              <TrashIcon />
              Delete
            </Button>
          </div>
        )}
        <DataTable
          columns={columns}
          rows={rows}
          rowId={(row) => row.id}
          pageSize={pageSize}
          selectable
          selected={selected}
          onSelectionChange={setSelected}
          empty={
            issues.length === 0 ? (
              "No issues yet."
            ) : (
              <div className="grid justify-items-center gap-3 py-6">
                <p>No issues match these filters.</p>
                <Button size="sm" variant="outline" onClick={clear}>
                  Clear filters
                </Button>
              </div>
            )
          }
        />
      </div>
    </div>
  )
}

export { FilterTable, STATUS, type Issue, type Status }
