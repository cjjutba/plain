"use client"

import * as React from "react"

import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { LinkIcon } from "@/components/icons/link"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
import { cn } from "@/lib/utils"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Comments, type CommentEntry } from "@/components/blocks/comments"
import { DetailFields, type Detail } from "@/components/blocks/detail-panel"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

type SubTask = { id: string; title: string; done?: boolean }

/* Sample data. Pass your own through the props. */
const PEOPLE = ["Jo Rivera", "Jonas Weber", "Maya Chen", "Priya Nair", "Tomas Silva"].map((name) => ({ value: name, label: name }))
const ISSUE: Detail = {
  id: "PLN-142",
  title: "Export fails for accounts with no invoices",
  text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.\n\nIt should give an empty file with the column names in it.",
  fields: [
    {
      id: "status",
      label: "Status",
      value: "open",
      options: [
        { value: "open", label: "Open" },
        { value: "progress", label: "In progress" },
        { value: "done", label: "Done" },
      ],
    },
    {
      id: "priority",
      label: "Priority",
      value: "high",
      options: [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
      ],
    },
    { id: "assignee", label: "Assignee", value: "Jo Rivera", options: PEOPLE },
    { id: "project", label: "Project", value: "Billing" },
    { id: "due", label: "Due", value: "2026-12-23", mono: true },
    { id: "created", label: "Created", value: "2026-12-17", mono: true },
  ],
}
const TASKS: SubTask[] = [
  { id: "1", title: "Return the column names when there are no rows", done: true },
  { id: "2", title: "Use the whole month when the range is empty" },
  { id: "3", title: "Say in the dialog that the file will be empty" },
]
const HISTORY: CommentEntry[] = [
  { id: "1", who: "Maya Chen", did: "opened this issue", time: "Dec 17" },
  { id: "2", who: "Maya Chen", text: "I can reproduce it with an empty workspace. The date range comes back null.", time: "2h ago" },
  { id: "3", who: "Maya Chen", did: "assigned it to Jo Rivera", time: "2h ago" },
  { id: "4", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
]

/*
 * One issue on a page of its own: the text, the tasks in it, the conversation
 * and the fields. A changed field also adds a line to the conversation. On a
 * narrow window the fields sit under the text. It keeps everything itself and
 * calls back after each change.
 */
function IssueDetailScreen({
  issue = ISSUE,
  defaultTasks = TASKS,
  defaultHistory = HISTORY,
  me = "Jo Rivera",
  listHref = "/issues",
  onField,
  onEdit,
  onTasks,
  onComment,
  onDelete,
  onNavigate,
  onSearch,
  shell,
}: {
  issue?: Detail
  defaultTasks?: SubTask[]
  /** Comments and changes, oldest first. */
  defaultHistory?: CommentEntry[]
  /** The name of the person who is signed in. */
  me?: string
  /** The list it came from. */
  listHref?: string
  /** Save one field. If it throws, the field goes back. */
  onField?: (field: string, value: string) => Promise<void> | void
  /** Save the title and the text. If it throws, the form stays open. */
  onEdit?: (next: { title: string; text: string }) => Promise<void> | void
  /** Called with every task after one is ticked or added. */
  onTasks?: (tasks: SubTask[]) => void
  /** Save a comment. If it throws, the text stays in the box. */
  onComment?: (text: string) => Promise<void> | void
  /** Delete it and leave the page. Leave out to hide the action. */
  onDelete?: () => Promise<void> | void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [current, setCurrent] = React.useState(issue)
  const [tasks, setTasks] = React.useState(defaultTasks)
  const [history, setHistory] = React.useState(defaultHistory)
  const [editing, setEditing] = React.useState(false)
  const [deleting, setDeleting] = React.useState(false)
  const edit = React.useRef<HTMLButtonElement>(null)

  const log = (entry: Pick<CommentEntry, "text" | "did">) =>
    setHistory((all) => [...all, { ...entry, id: crypto.randomUUID(), who: me, time: "Just now" }])

  async function change(id: string, value: string) {
    await onField?.(id, value)
    setCurrent((now) => ({ ...now, fields: now.fields.map((f) => (f.id === id ? { ...f, value } : f)) }))
    const field = current.fields.find((f) => f.id === id)
    const label = field?.options?.find((o) => o.value === value)?.label ?? value
    log({ did: `changed ${field?.label.toLowerCase()} to ${label}` })
  }

  function saveTasks(next: SubTask[]) {
    setTasks(next)
    onTasks?.(next)
  }

  function closeForm() {
    setEditing(false)
    requestAnimationFrame(() => edit.current?.focus())
  }

  return (
    <AppShell
      title={
        <span className="flex min-w-0 items-center gap-1.5">
          <a
            href={listHref}
            onClick={(event) => {
              /* Leave new tab and new window clicks to the browser. */
              if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
              event.preventDefault()
              onNavigate(listHref)
            }}
            className="rounded-sm font-medium text-ink-2 transition-colors duration-(--motion-fast) hover:text-ink focus-ring"
          >
            Issues
          </a>
          <ChevronRightIcon aria-hidden play="none" className="size-3.5 shrink-0 text-ink-3" />
          <span className="truncate font-mono text-[13px] font-medium">{current.id}</span>
        </span>
      }
      current={listHref}
      onNavigate={onNavigate}
      onSearch={onSearch} {...shell}
      actions={
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="More actions">
              <MoreIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onSelect={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href)
                  toast.success("Link copied")
                } catch {
                  toast.error("The link was not copied", { description: "Copy it from the address bar." })
                }
              }}
            >
              <LinkIcon />
              Copy link
            </DropdownMenuItem>
            {onDelete && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(true)}>
                  <TrashIcon />
                  Delete
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      }
    >
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-x-12 gap-y-8 pt-2 pb-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:grid-rows-[auto_1fr]">
        {editing ? (
          <EditForm
            title={current.title}
            text={current.text ?? ""}
            onCancel={closeForm}
            onSave={async (next) => {
              await onEdit?.(next)
              setCurrent((now) => ({ ...now, ...next }))
              closeForm()
            }}
          />
        ) : (
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <h2 className="min-w-0 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-balance break-words">{current.title}</h2>
              <Button ref={edit} variant="outline" onClick={() => setEditing(true)}>
                <PencilIcon />
                Edit
              </Button>
            </div>
            <p className="mt-4 max-w-[68ch] leading-relaxed whitespace-pre-wrap text-ink-2">{current.text || "No description yet."}</p>
          </div>
        )}

        <aside aria-label="Details" className="min-w-0 self-start rounded-(--card-radius) border border-line bg-surface px-5 py-4 shadow-(--elev-card) lg:row-span-2">
          <DetailFields fields={current.fields} onChange={change} />
        </aside>

        <div className="grid min-w-0 content-start gap-8">
          <Tasks tasks={tasks} onChange={saveTasks} />
          <div className="border-t border-line pt-8">
            <Comments
              me={me}
              title="Activity"
              items={history}
              onSend={async (text) => {
                await onComment?.(text)
                log({ text })
              }}
            />
          </div>
        </div>
      </div>

      {onDelete && <DeleteDialog id={current.id} open={deleting} onOpenChange={setDeleting} onDelete={onDelete} />}
    </AppShell>
  )
}

function EditForm({
  title,
  text,
  onSave,
  onCancel,
}: {
  title: string
  text: string
  onSave: (next: { title: string; text: string }) => Promise<void>
  onCancel: () => void
}) {
  const [error, setError] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const next = { title: String(data.get("title")).trim(), text: String(data.get("text")).trim() }
    if (!next.title) return setError("Give the issue a title.")
    setPending(true)
    setError("")
    try {
      await onSave(next)
    } catch {
      setError("It was not saved. Try again.")
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid min-w-0 gap-4">
      <Field invalid={!!error}>
        <FieldLabel htmlFor={`${id}-title`}>Title</FieldLabel>
        <Input
          autoFocus
          id={`${id}-title`}
          name="title"
          defaultValue={title}
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <FieldError id={`${id}-error`}>{error}</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-text`}>Description</FieldLabel>
        <Textarea id={`${id}-text`} name="text" defaultValue={text} className="min-h-40" />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending && <Spinner />}
          Save
        </Button>
        <Button type="button" variant="ghost" disabled={pending} onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

function Tasks({ tasks, onChange }: { tasks: SubTask[]; onChange: (tasks: SubTask[]) => void }) {
  const [title, setTitle] = React.useState("")
  const id = React.useId()
  const done = tasks.filter((t) => t.done).length

  return (
    <section aria-labelledby={id} className="grid gap-3">
      <h3 id={id} className="font-medium">
        Tasks
        {tasks.length > 0 && (
          <span className="ml-1.5 font-mono text-[11.5px] font-normal text-ink-2">
            {done} of {tasks.length}
          </span>
        )}
      </h3>
      {tasks.length > 0 && (
        <ul className="-mx-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <label className="flex min-h-(--control) cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 leading-snug transition-colors duration-(--motion-fast) hover:bg-hover">
                <Checkbox checked={!!task.done} onCheckedChange={(on) => onChange(tasks.map((t) => (t.id === task.id ? { ...t, done: on === true } : t)))} />
                <span className={cn("min-w-0 break-words", task.done && "text-ink-3 line-through")}>{task.title}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!title.trim()) return
          onChange([...tasks, { id: crypto.randomUUID(), title: title.trim() }])
          setTitle("")
        }}
        className="flex gap-2"
      >
        <Input aria-label="Add a task" placeholder="Add a task" value={title} onChange={(event) => setTitle(event.target.value)} autoComplete="off" />
        <Button type="submit" variant="secondary" size="icon" aria-label="Add" disabled={!title.trim()}>
          <PlusIcon />
        </Button>
      </form>
    </section>
  )
}

function DeleteDialog({
  id,
  open,
  onOpenChange,
  onDelete,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete: () => Promise<void> | void
}) {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  async function remove() {
    setPending(true)
    setError("")
    try {
      await onDelete()
      onOpenChange(false)
    } catch {
      setError("It was not deleted. Try again.")
    }
    setPending(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {id}?</AlertDialogTitle>
          <AlertDialogDescription>Its tasks and comments go with it, for everyone. You can&apos;t undo this.</AlertDialogDescription>
        </AlertDialogHeader>
        <FieldError>{error}</FieldError>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <Button variant="destructive" disabled={pending} onClick={remove}>
            {pending && <Spinner />}
            Delete issue
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { ISSUE, IssueDetailScreen, type SubTask }
