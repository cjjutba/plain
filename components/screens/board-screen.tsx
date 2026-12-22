"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Board, moveCard, type BoardColumn } from "@/components/blocks/board"
import { Comments, type CommentEntry } from "@/components/blocks/comments"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { STATUS, type Issue, type Status } from "@/components/blocks/filter-table"
import { FilterIcon } from "@/components/icons/filter"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SearchField } from "@/components/ui/search-field"

type BoardComment = CommentEntry & {
  /** The id of the issue it is on. */
  issue: string
}

/* Sample data. Pass your own through the props. The order of the issues is their order on the board. */
const ME = "Jo Rivera"
const LIMITS: Partial<Record<Status, number>> = { progress: 3 }
const ISSUES: Issue[] = [
  { id: "PLN-142", title: "Export fails for accounts with no invoices", status: "open", assignee: "Jo Rivera", updated: "2026-12-21", text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500." },
  { id: "PLN-139", title: "Webhook retries stop after the third try", status: "open", assignee: "Jo Rivera", updated: "2026-12-20", text: "The docs promise five tries. Either retry five times or fix the page." },
  { id: "PLN-128", title: "Search ignores archived projects", status: "open", assignee: "Jo Rivera", updated: "2026-12-15", text: "Include them at the end of the results, with a mark that says archived." },
  { id: "PLN-121", title: "Sort order resets after an edit", status: "open", assignee: "Maya Chen", updated: "2026-12-11", text: "Sort by assignee, change a status, and the list goes back to the default order." },
  { id: "PLN-141", title: "Audit log shows UTC for every viewer", status: "progress", assignee: "Tomas Silva", updated: "2026-12-21", text: "Show the time in the reader's own time zone. Keep UTC in the CSV export." },
  { id: "PLN-137", title: "Seat count lags behind invites", status: "progress", assignee: "Jonas Weber", updated: "2026-12-19", text: "Accepting an invite does not change the seat count until the next day." },
  { id: "PLN-133", title: "Dark mode flashes on first load", status: "done", assignee: "Maya Chen", updated: "2026-12-18", text: "The page paints light for a moment before the saved mode is read." },
  { id: "PLN-130", title: "CSV import drops the last row", status: "done", assignee: "Priya Nair", updated: "2026-12-16", text: "Only when the file does not end with a line break." },
]
const COMMENTS: BoardComment[] = [
  { id: "1", issue: "PLN-142", who: "Maya Chen", text: "I can reproduce it with an empty workspace.", time: "2h ago" },
  { id: "2", issue: "PLN-139", who: "Priya Nair", text: "Could we make the number of tries a setting?", time: "Yesterday" },
]

const COLUMNS: BoardColumn[] = (Object.keys(STATUS) as Status[]).map((id) => ({ id, title: STATUS[id].label, limit: LIMITS[id] }))
const today = () => new Date().toISOString().slice(0, 10)
const toCard = (issue: Issue) => ({ id: issue.id, column: issue.status, title: issue.title, code: issue.id, who: issue.assignee })

/*
 * The issues as a board, one column for each status, and the open one beside
 * it. It keeps the issues and comments itself and calls back after each
 * change. Moving a card while a filter is on keeps the hidden ones in place.
 */
function BoardScreen({
  defaultIssues = ISSUES,
  defaultComments = COMMENTS,
  defaultOpenId = null,
  me = ME,
  onChange,
  onComment,
  onNavigate,
  onSearch,
  shell,
}: {
  /** In the order of the board, top to bottom. */
  defaultIssues?: Issue[]
  defaultComments?: BoardComment[]
  /** The issue to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. New issues are theirs. */
  me?: string
  /** Called with the whole list after a move, an edit or a new issue. */
  onChange?: (issues: Issue[]) => void
  /** Save the comment. If it throws, the text stays in the box. */
  onComment?: (issue: string, text: string) => Promise<void> | void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [issues, setIssues] = React.useState(defaultIssues)
  const [comments, setComments] = React.useState(defaultComments)
  const [openId, setOpenId] = React.useState(defaultOpenId)
  const [query, setQuery] = React.useState("")
  const [who, setWho] = React.useState<string[]>([])

  const people = [...new Set([...issues.map((i) => i.assignee), me])].sort()
  const needle = query.trim().toLowerCase()
  const shown = issues.filter((i) => `${i.id} ${i.title}`.toLowerCase().includes(needle) && (who.length === 0 || who.includes(i.assignee)))
  /* Previous and next go down one column and on to the top of the next. */
  const walk = COLUMNS.flatMap((c) => shown.filter((i) => i.status === c.id)).map((i) => i.id)
  const at = walk.indexOf(openId ?? "")
  const open = issues.find((i) => i.id === openId)

  function save(next: Issue[]) {
    setIssues(next)
    onChange?.(next)
  }

  function move(id: string, column: string, before: string | null) {
    save(
      moveCard(issues.map(toCard), id, column, before).map((card) => {
        const issue = issues.find((i) => i.id === card.id)!
        return card.id === id && card.column !== issue.status ? { ...issue, status: card.column as Status, updated: today() } : issue
      })
    )
  }

  function add(column: string, title: string) {
    /* Stands in for the id your server gives it. */
    const highest = Math.max(0, ...issues.map((i) => Number(i.id.split("-").at(-1)) || 0))
    save([{ id: `PLN-${highest + 1}`, title, status: column as Status, assignee: me, updated: today() }, ...issues])
    /* A filter could hide the new card. */
    setQuery("")
    setWho((names) => (names.length && !names.includes(me) ? [...names, me] : names))
  }

  const detail: Detail | null = open
    ? {
        id: open.id,
        title: open.title,
        text: open.text,
        href: `/issues/${open.id}`,
        fields: [
          { id: "status", label: "Status", value: open.status, options: COLUMNS.map((c) => ({ value: c.id, label: c.title })) },
          { id: "assignee", label: "Assignee", value: open.assignee, options: people.map((name) => ({ value: name, label: name })) },
          { id: "updated", label: "Updated", value: open.updated, mono: true },
        ],
      }
    : null

  return (
    <AppShell flush title="Board" current="/board" onNavigate={onNavigate} onSearch={onSearch} {...shell}>
      <div className="flex h-full">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center gap-2 px-4 pt-4 md:px-6 md:pt-6">
            <SearchField value={query} onValueChange={setQuery} placeholder="Search the board" aria-label="Search the board" className="min-w-0 flex-1 sm:max-w-60" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <FilterIcon />
                  Assignee
                  {who.length > 0 && <span className="font-mono text-[11.5px] text-ink-2">{who.length}</span>}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Show the cards of</DropdownMenuLabel>
                {people.map((name) => (
                  <DropdownMenuCheckboxItem
                    key={name}
                    checked={who.includes(name)}
                    /* Stays open, to pick more than one. */
                    onSelect={(event) => event.preventDefault()}
                    onCheckedChange={(checked) => setWho((names) => (checked ? [...names, name] : names.filter((n) => n !== name)))}
                  >
                    {name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {(needle || who.length > 0) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setQuery("")
                  setWho([])
                }}
              >
                Clear
              </Button>
            )}
          </div>
          <Board
            columns={COLUMNS}
            cards={shown.map(toCard)}
            openId={openId}
            onOpen={setOpenId}
            onMove={move}
            onAdd={add}
            className="min-h-0 flex-1 p-4 md:px-6 md:pb-6"
          />
        </div>
        <DetailPanel
          item={detail}
          onClose={() => setOpenId(null)}
          onNavigate={onNavigate}
          onPrevious={at > 0 ? () => setOpenId(walk[at - 1]) : undefined}
          onNext={at >= 0 && at < walk.length - 1 ? () => setOpenId(walk[at + 1]) : undefined}
          onChange={(id, field, value) => save(issues.map((i) => (i.id === id ? { ...i, [field]: value, updated: today() } : i)))}
        >
          {open && (
            <Comments
              /* A half written comment does not follow you to the next issue. */
              key={open.id}
              me={me}
              items={comments.filter((c) => c.issue === open.id)}
              onSend={async (text) => {
                await onComment?.(open.id, text)
                setComments((all) => [...all, { id: crypto.randomUUID(), issue: open.id, who: me, text, time: "Just now" }])
              }}
            />
          )}
        </DetailPanel>
      </div>
    </AppShell>
  )
}

export { BoardScreen, type BoardComment }
