"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Comments, type CommentEntry } from "@/components/blocks/comments"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { FilterTable, STATUS, type Issue, type Status } from "@/components/blocks/filter-table"
import { PlusIcon } from "@/components/icons/plus"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type Comment = CommentEntry & {
  /** The id of the issue it is on. */
  issue: string
}

/* Sample data. Pass your own through the props. */
const ME = "Jo Rivera"
const ISSUES: Issue[] = [
  { id: "PLN-142", title: "Export fails for accounts with no invoices", status: "open", assignee: "Jo Rivera", updated: "2026-12-21", text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.\n\nIt should give an empty file with the column names in it." },
  { id: "PLN-141", title: "Audit log shows UTC for every viewer", status: "progress", assignee: "Tomas Silva", updated: "2026-12-21", text: "Show the time in the reader's own time zone. Keep UTC in the CSV export." },
  { id: "PLN-139", title: "Webhook retries stop after the third try", status: "open", assignee: "Jo Rivera", updated: "2026-12-20", text: "The docs promise five tries. Either retry five times or fix the page." },
  { id: "PLN-137", title: "Seat count lags behind invites", status: "progress", assignee: "Jonas Weber", updated: "2026-12-19", text: "Accepting an invite does not change the seat count until the next day." },
  { id: "PLN-133", title: "Dark mode flashes on first load", status: "done", assignee: "Maya Chen", updated: "2026-12-18", text: "The page paints light for a moment before the saved mode is read." },
  { id: "PLN-130", title: "CSV import drops the last row", status: "done", assignee: "Priya Nair", updated: "2026-12-16", text: "Only when the file does not end with a line break." },
  { id: "PLN-128", title: "Search ignores archived projects", status: "open", assignee: "Jo Rivera", updated: "2026-12-15", text: "Include them at the end of the results, with a mark that says archived." },
  { id: "PLN-124", title: "Password reset link opens twice", status: "done", assignee: "Jonas Weber", updated: "2026-12-12", text: "Some mail apps open every link to check it, which uses up the reset link before the person clicks." },
  { id: "PLN-121", title: "Sort order resets after an edit", status: "open", assignee: "Maya Chen", updated: "2026-12-11", text: "Sort by assignee, change a status, and the list goes back to the default order." },
  { id: "PLN-118", title: "Avatar upload rejects PNG files", status: "progress", assignee: "Priya Nair", updated: "2026-12-09", text: "Files saved from a phone have the extension in capitals, and the check is case sensitive." },
]
const COMMENTS: Comment[] = [
  { id: "1", issue: "PLN-142", who: "Maya Chen", text: "I can reproduce it with an empty workspace.", time: "2h ago" },
  { id: "2", issue: "PLN-142", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
  { id: "3", issue: "PLN-139", who: "Priya Nair", text: "Could we make the number of tries a setting?", time: "Yesterday" },
]

const today = () => new Date().toISOString().slice(0, 10)

/*
 * A list with filters, and the open issue beside it. Previous and next follow
 * the list the way it was sorted and filtered when the issue was opened. It
 * keeps the issues and comments itself and calls back after each change.
 */
function IssuesScreen({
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
  defaultIssues?: Issue[]
  defaultComments?: Comment[]
  /** The issue to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. */
  me?: string
  /** Called with the whole list after a new issue, an edit, a delete or an undo. */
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
  const [order, setOrder] = React.useState(() => defaultIssues.map((i) => i.id))
  const [creating, setCreating] = React.useState(false)

  const people = [...new Set([...issues.map((i) => i.assignee), me])].sort()
  const open = issues.find((i) => i.id === openId)
  /* Deleted ones are skipped. */
  const walk = order.filter((id) => issues.some((i) => i.id === id))
  const at = walk.indexOf(openId ?? "")

  function save(next: Issue[]) {
    setIssues(next)
    onChange?.(next)
  }

  function create(draft: Pick<Issue, "title" | "text" | "assignee">) {
    /* Stands in for the id your server gives it. */
    const highest = Math.max(0, ...issues.map((i) => Number(i.id.split("-").at(-1)) || 0))
    const id = `PLN-${highest + 1}`
    save([{ ...draft, id, status: "open", updated: today() }, ...issues])
    setOrder([id, ...walk])
    setOpenId(id)
    setCreating(false)
  }

  const detail: Detail | null = open
    ? {
        id: open.id,
        title: open.title,
        text: open.text,
        href: `/issues/${open.id}`,
        fields: [
          {
            id: "status",
            label: "Status",
            value: open.status,
            options: (Object.keys(STATUS) as Status[]).map((value) => ({ value, label: STATUS[value].label })),
          },
          { id: "assignee", label: "Assignee", value: open.assignee, options: people.map((name) => ({ value: name, label: name })) },
          { id: "updated", label: "Updated", value: open.updated, mono: true },
        ],
      }
    : null

  return (
    <AppShell
      flush
      title="Issues"
      current="/issues"
      onNavigate={onNavigate}
      onSearch={onSearch} {...shell}
      actions={
        <Button onClick={() => setCreating(true)}>
          <PlusIcon />
          New issue
        </Button>
      }
    >
      <div className="flex h-full">
        <div className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          <FilterTable
            issues={issues}
            onChange={save}
            openId={openId}
            onOpen={(id, shown) => {
              setOrder(shown)
              setOpenId(id)
            }}
            pageSize={12}
            className="mx-auto max-w-[1200px]"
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

      <NewIssue open={creating} onOpenChange={setCreating} people={people} me={me} onCreate={create} />
    </AppShell>
  )
}

function NewIssue({
  open,
  onOpenChange,
  people,
  me,
  onCreate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  people: string[]
  me: string
  onCreate: (draft: Pick<Issue, "title" | "text" | "assignee">) => void
}) {
  const [error, setError] = React.useState("")
  const id = React.useId()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const title = String(data.get("title")).trim()
    if (!title) return setError("Give the issue a title.")
    onCreate({ title, text: String(data.get("text")).trim(), assignee: String(data.get("assignee")) })
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setError("")
        onOpenChange(next)
      }}
    >
      <DialogContent>
        <form onSubmit={submit} className="grid gap-5">
          <DialogHeader>
            <DialogTitle>New issue</DialogTitle>
            <DialogDescription>It starts as open. You can change the rest later.</DialogDescription>
          </DialogHeader>
          <Field invalid={!!error}>
            <FieldLabel htmlFor={`${id}-title`}>Title</FieldLabel>
            <Input
              id={`${id}-title`}
              name="title"
              autoComplete="off"
              placeholder="What is wrong, in one line"
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              onChange={() => setError("")}
            />
            <FieldError id={`${id}-error`}>{error}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-text`}>Details</FieldLabel>
            <Textarea id={`${id}-text`} name="text" placeholder="What you did, what happened, what you expected" />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-assignee`}>Assignee</FieldLabel>
            <Select name="assignee" defaultValue={me}>
              <SelectTrigger id={`${id}-assignee`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {people.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Create issue</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { COMMENTS, ISSUES, IssuesScreen, type Comment }
