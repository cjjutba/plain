"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { FilterIcon } from "@/components/icons/filter"
import { TrashIcon } from "@/components/icons/trash"
import { XIcon } from "@/components/icons/x"
import { formatDate } from "@/lib/block-utils"
import { dropItems, patchItems, restoreItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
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

/** A status your server sends and this file does not know shows as it is. */
const statusOf = (status: string) => (Object.hasOwn(STATUS, status) ? STATUS[status as Status] : { label: status, badge: "default" as const })

/** What people call it: its id, or "New" until your server has given it one. */
const issueCode = (id: string) => (id.startsWith("new-") ? "New" : id)

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })

const titleClasses = "block max-w-[44ch] truncate font-medium @max-xl:max-w-[calc(100cqw-172px)]"

/* The columns drop out by the room the table has, not the window, so it also fits beside a panel. */
const COLUMNS: DataTableColumn<Issue>[] = [
  {
    id: "id",
    header: "ID",
    value: (row) => row.id,
    cell: (row) => <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{issueCode(row.id)}</span>,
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
    value: (row) => statusOf(row.status).label,
    cell: (row) => <Badge variant={statusOf(row.status).badge}>{statusOf(row.status).label}</Badge>,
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
      <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{formatDate(row.updated, day)}</span>
    ),
    sortable: true,
    align: "right",
    className: "hidden @4xl:table-cell",
  },
]

/*
 * A list with search, a status switch, an assignee filter and actions on the
 * rows you tick. Ticked rows stay ticked when the filters change, and the bar
 * says how many of them are out of view. A change shows right away and goes
 * back when it was not saved. It keeps the list itself, unless you pass
 * `issues`.
 */
function FilterTable({
  defaultIssues,
  issues: controlled,
  onUpdate,
  onDelete,
  onRestore,
  onChange,
  onOpen,
  openId,
  pageSize = 8,
  className,
}: {
  /** The table keeps the changes itself. New data in it shows. */
  defaultIssues?: Issue[]
  /** The list, when you keep it yourself. Update it in the callbacks below. */
  issues?: Issue[]
  /** Save new values of one issue. Called once for each ticked one, so one that fails goes back alone. */
  onUpdate?: (id: string, values: Partial<Issue>) => Answer
  /** Delete these. If it throws or answers `{ error }`, they come back. */
  onDelete?: (ids: string[]) => Answer
  /** Bring back what was just deleted. Without it Delete asks first, because there is no Undo. */
  onRestore?: (issues: Issue[]) => Created<Issue> | Promise<Issue[]> | Issue[]
  /** Called with the whole list once a change is saved. On its own it turns every action on. */
  onChange?: (issues: Issue[]) => void
  /** Makes each title a button. `order` is every id that is left, as sorted, for next and previous. */
  onOpen?: (id: string, order: string[]) => void
  /** The issue that is open beside the table. */
  openId?: string | null
  pageSize?: number
  className?: string
}) {
  const { items: issues, change, idNow } = useSavedList<Issue>({ items: controlled, defaultItems: defaultIssues, onChange })
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<Status | "all">("all")
  const [people, setPeople] = React.useState<string[]>([])
  const [picked, setSelected] = React.useState<string[]>([])
  /* Keeps its numbers while it closes, when the ticked rows are already gone. */
  const [asking, setAsking] = React.useState({ open: false, picked: 0, hidden: 0 })
  const card = React.useRef<HTMLDivElement>(null)
  /* Counts the actions, so a late failure does not cover the message of a newer one. */
  const turn = React.useRef(0)

  /* A ticked row can leave the list, or get its id from the server. */
  const selected = picked.map(idNow).filter((id) => issues.some((i) => i.id === id))
  const canUpdate = !!(onUpdate || onChange)
  const canDelete = !!(onDelete || onChange)
  const canRestore = !!onRestore || !onDelete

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
                  className={cn(titleClasses, "rounded-sm text-left underline-offset-4 hover:underline focus-ring")}
                >
                  {row.title}
                </button>
              ),
            }
      )

  const count = (n: number) => `${n} ${n === 1 ? "issue" : "issues"}`

  /** Says what happened, with an Undo. One id, so a new message replaces the last and Undo only ever takes back the latest change. */
  function say(message: string, undo?: () => void) {
    toast(message, { id: "filter-table", action: undo && { label: "Undo", onClick: undo } })
    setSelected([])
    /* The bar goes away, and the button that has the focus with it. */
    card.current?.focus()
    return (turn.current += 1)
  }

  function sayFailed(at: number, title: string, description: string) {
    toast.error(title, { id: at === turn.current ? "filter-table" : undefined, description })
  }

  /** One save for each issue. With only onChange there is one call for all of them. */
  function put(next: { id: string; values: Partial<Issue> }[]) {
    if (onUpdate) return Promise.all(next.map(({ id, values }) => change({ ids: [id], apply: patchItems([id], values), save: (now) => onUpdate(now(id), values) })))
    return Promise.all([change({ ids: next.map((n) => n.id), apply: (list, now) => next.reduce((all, { id, values }) => patchItems([id], values)(all, now), list) })])
  }

  async function mark(status: Status) {
    /* The ones that have it already need no save, and no Undo. */
    const old = issues.filter((i) => selected.includes(i.id) && i.status !== status).map((i) => ({ id: i.id, values: { status: i.status } }))
    if (!old.length) return setSelected([])
    const at = say(`${count(old.length)} marked as ${STATUS[status].label.toLowerCase()}`, async () => {
      const failed = (await put(old)).filter((f) => f && !f.replaced)
      if (failed.length) toast.error("The change was not undone", { description: failed[0]!.error })
    })
    const failed = (await put(old.map(({ id }) => ({ id, values: { status } })))).filter((f) => f && !f.replaced)
    if (failed.length) sayFailed(at, `${count(failed.length)} not changed`, `Back to the old status. ${failed[0]!.error}`)
  }

  async function remove() {
    const ids = selected
    const before = issues
    let gone = true
    async function restore() {
      const failed = await change({
        ids,
        creates: true,
        apply: restoreItems(ids, before),
        /* The delete may have failed by now, and then there is nothing to bring back. */
        save: onRestore && ((now) => (gone ? onRestore(before.filter((i) => ids.includes(i.id)).map((i) => ({ ...i, id: now(i.id) }))) : undefined)),
      })
      if (failed) toast.error(`${count(ids.length)} not brought back`, { description: failed.error })
    }
    const at = say(`${count(ids.length)} deleted`, canRestore ? restore : undefined)
    const failed = await change({ ids, apply: dropItems(ids), save: onDelete && ((now) => onDelete(ids.map(now))) })
    if (!failed) return
    gone = false
    sayFailed(at, `${count(ids.length)} not deleted`, `Back in the list. ${failed.error}`)
  }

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
              <span className="font-mono text-[11.5px] font-normal text-ink-2 tabular-nums @max-[390px]:hidden">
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

      <div ref={card} tabIndex={-1} className="rounded-(--card-radius) border border-line bg-surface p-2 pb-2.5 outline-none shadow-(--elev-card) [&_tr:has([aria-current=true])]:bg-hover">
        {selected.length > 0 && (
          <div role="group" aria-label="Selected issues" className="mb-2 flex flex-wrap items-center gap-2 rounded-xl bg-fill p-1.5">
            <Button size="icon-sm" variant="ghost" aria-label="Clear selection" onClick={() => setSelected([])}>
              <XIcon />
            </Button>
            <p aria-live="polite" className="mr-auto tabular-nums">
              {selected.length} selected
              {hidden > 0 && <span className="text-ink-2">, {hidden} hidden by filters</span>}
            </p>
            {canUpdate && (
              <Button size="sm" variant="outline" onClick={() => mark("done")}>
                <CheckIcon play="mount" />
                Mark as done
              </Button>
            )}
            {canDelete && (
              <Button size="sm" variant="destructive" onClick={() => (canRestore ? remove() : setAsking({ open: true, picked: selected.length, hidden }))}>
                <TrashIcon />
                Delete
              </Button>
            )}
          </div>
        )}
        <DataTable
          columns={columns}
          rows={rows}
          rowId={(row) => row.id}
          pageSize={pageSize}
          selectable={canUpdate || canDelete}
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

      <AlertDialog open={asking.open} onOpenChange={(open) => setAsking((now) => ({ ...now, open }))}>
        <AlertDialogContent
          onCloseAutoFocus={(event) => {
            /* The button that opened it can be gone by now. */
            event.preventDefault()
            card.current?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {count(asking.picked)}?</AlertDialogTitle>
            <AlertDialogDescription>
              {asking.hidden > 0 ? `${asking.hidden} of them ${asking.hidden === 1 ? "is" : "are"} hidden by the filters. ` : ""}You can&apos;t undo this.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={remove}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export { FilterTable, issueCode, STATUS, type Issue, type Status }
