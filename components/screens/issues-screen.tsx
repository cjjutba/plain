"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Comments, type CommentEntry, type SentComment } from "@/components/blocks/comments"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { IssueTable, STATUS, type Issue, type Status } from "@/components/blocks/issue-table"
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
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { useFollowed } from "@/lib/block-hooks"
import { addSent, attempt, localDay, newId } from "@/lib/block-utils"
import { addItem, dropItems, patchItems, restoreItems, useSavedList, type Answer, type Created, type Restored } from "@/lib/use-saved-list"

type IssueComment = CommentEntry & {
  /** The id of the issue it is on. */
  issue: string
}

type Draft = Omit<Issue, "id" | "updated">

const NONE: never[] = []
const isNew = (issue: Issue) => issue.id.startsWith("new-")

/*
 * A list with filters, and the open issue beside it. Previous and next follow
 * the list the way it was sorted and filtered when the issue was opened. A
 * change shows right away and goes back when it was not saved.
 */
function IssuesScreen({
  defaultIssues,
  defaultComments = NONE,
  defaultOpenId = null,
  me = "You",
  onCreate,
  onUpdate,
  onDelete,
  onRestore,
  onChange,
  onComment,
  onNavigate,
  onSearch,
  shell,
}: {
  /** New data in it shows. */
  defaultIssues?: Issue[]
  defaultComments?: IssueComment[]
  /** The issue to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. */
  me?: string
  /** Save a new issue. Answer the saved one, so it gets the id of your server. If it throws or answers `{ error }`, the form stays open. */
  onCreate?: (issue: Draft) => Created<Issue>
  /** Save new values of one issue. If it throws or answers `{ error }`, they go back. */
  onUpdate?: (id: string, values: Partial<Issue>) => Answer
  /** Delete these. If it fails they come back. */
  onDelete?: (ids: string[]) => Answer
  /** Bring back what was just deleted. Without it Delete asks first, because there is no Undo. */
  onRestore?: (issues: Issue[]) => Restored<Issue>
  /** Called with the whole list once a change is saved. On its own it turns every change on. */
  onChange?: (issues: Issue[]) => void
  /** Save the comment, and answer the saved one. If it throws, the text stays in the box. Without it there is no box. */
  onComment?: (issue: string, text: string) => Promise<SentComment> | SentComment
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const { items: issues, change, current, currentId, idNow, keyOf } = useSavedList<Issue>({ defaultItems: defaultIssues, onChange })
  const [comments, setComments] = useFollowed(defaultComments)
  const [openId, setOpenId] = React.useState(defaultOpenId)
  /* How the table showed them when one was opened. */
  const [order, setOrder] = React.useState<string[] | null>(null)
  /* The list before a delete, to put each one back in its place. */
  const before = React.useRef<Issue[]>([])
  const [creating, setCreating] = React.useState(false)

  const people = [...new Set([...issues.map((i) => i.assignee), me])].sort()
  const open = issues.find((i) => i.id === idNow(openId ?? ""))
  /* Deleted ones are skipped. */
  const walk = order ? order.map(idNow).filter((id) => issues.some((i) => i.id === id)) : issues.map((i) => i.id)
  const at = walk.indexOf(open?.id ?? "")
  const [canUpdate, canDelete] = [!!(onUpdate || onChange), !!(onDelete || onChange)]

  const update = (id: string, values: Partial<Issue>) =>
    change({ ids: [id], apply: patchItems<Issue>([id], { ...values, updated: localDay() }), save: onUpdate && ((now) => onUpdate(now(id), values)) })

  function remove(ids: string[]) {
    before.current = current()
    return change({ ids, apply: dropItems<Issue>(ids), save: onDelete && ((now) => onDelete(ids.map(now))) })
  }

  async function restore(gone: Issue[]) {
    const ids = gone.map((i) => i.id)
    const failed = await change({ ids, creates: true, apply: restoreItems(ids, before.current), save: onRestore && (() => onRestore(gone)) })
    /* The table has to know their new ids too. */
    return failed ?? gone.map((i) => ({ ...i, id: currentId(i.id) }))
  }

  /** Answers what went wrong, for the form. */
  async function create(draft: Draft) {
    const saved = await attempt(() => onCreate?.(draft), "It was not created. Try again.")
    if (!saved.ok) return saved.message
    const issue: Issue = { ...draft, id: newId(), updated: localDay(), ...(saved.value ?? {}) }
    change({ ids: [issue.id], apply: addItem(issue) })
    setOrder([issue.id, ...walk])
    setOpenId(issue.id)
    setCreating(false)
  }

  async function comment(issue: string, text: string) {
    const sent = await attempt<SentComment>(() => onComment?.(issue, text), "It was not sent. Your text is still here, so try again.")
    if (!sent.ok) return { error: sent.message }
    const entry: IssueComment = { id: newId(), who: me, text, time: "Just now", ...(sent.value ?? {}), issue }
    setComments((all) => addSent(all, entry, comments, !!sent.value?.id))
  }

  const detail: Detail | null = open
    ? {
        id: open.id,
        label: isNew(open) ? "New issue" : undefined,
        title: open.title,
        text: open.text,
        href: isNew(open) ? undefined : `/issues/${open.id}`,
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
      onSearch={onSearch}
      {...shell}
      actions={
        (onCreate || onChange) && (
          <Button onClick={() => setCreating(true)}>
            <PlusIcon />
            New issue
          </Button>
        )
      }
    >
      <div className="flex h-full">
        <div className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          <IssueTable
            issues={issues}
            onUpdate={canUpdate ? update : undefined}
            onDelete={canDelete ? remove : undefined}
            onRestore={onRestore || !onDelete ? restore : undefined}
            openId={open?.id}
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
          onChange={canUpdate ? (id, field, value) => update(id, { [field]: value }) : undefined}
        >
          {open && !isNew(open) && (
            <Comments
              /* A half written comment does not follow you to the next issue. */
              key={keyOf(open.id)}
              me={me}
              items={comments.filter((c) => c.issue === open.id)}
              onSend={onComment && ((text) => comment(open.id, text))}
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
  onCreate: (draft: Draft) => Promise<string | undefined>
}) {
  const [error, setError] = React.useState("")
  /* What the server said, which is not about one field. */
  const [failed, setFailed] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const title = String(data.get("title")).trim()
    if (!title) return setError("Give the issue a title.")
    setPending(true)
    setFailed("")
    setFailed((await onCreate({ title, text: String(data.get("text")).trim(), assignee: String(data.get("assignee")), status: "open" })) ?? "")
    setPending(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return
        setError("")
        setFailed("")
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
          <FieldError>{failed}</FieldError>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={pending}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending && <Spinner />}
              Create issue
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { IssuesScreen, type IssueComment }
