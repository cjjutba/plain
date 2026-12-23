"use client"

import * as React from "react"

import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { LinkIcon } from "@/components/icons/link"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
import { useFollowed } from "@/lib/block-hooks"
import { addOnce, addSent, attempt, followLink, newId } from "@/lib/block-utils"
import { addItem, patchItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Comments, type CommentEntry, type SentComment } from "@/components/blocks/comments"
import { DetailFields, type Detail } from "@/components/blocks/detail-panel"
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

const NONE: never[] = []

/*
 * One issue on a page of its own: the text, the tasks in it, the conversation
 * and the fields. A changed field also adds a line to the conversation. On a
 * narrow window the fields sit under the text. What the app does not save has
 * no control.
 */
function IssueDetailScreen({
  defaultIssue,
  defaultTasks,
  defaultHistory = NONE,
  me = "You",
  listHref = "/issues",
  onFieldChange,
  onEdit,
  onTaskAdd,
  onTaskChange,
  onTasksChange,
  onComment,
  onDelete,
  onNavigate,
  onSearch,
  shell,
}: {
  /** New data in it shows, and so does new data in the two below. */
  defaultIssue: Detail
  defaultTasks?: SubTask[]
  /** Comments and changes, oldest first. */
  defaultHistory?: CommentEntry[]
  /** The name of the person who is signed in. */
  me?: string
  /** The list it came from. */
  listHref?: string
  /** Save one field. If it throws or answers `{ error }`, the field goes back. */
  onFieldChange?: (field: string, value: string) => Answer
  /** Save the title and the text. If it throws or answers `{ error }`, the form stays open. */
  onEdit?: (next: { title: string; text: string }) => Answer
  /** Save a new task. Answer the saved one, so it gets the id of your server. */
  onTaskAdd?: (title: string) => Created<SubTask>
  /** Save that a task is done, or not. If it throws or answers `{ error }`, the tick goes back. */
  onTaskChange?: (id: string, done: boolean) => Answer
  /** Save every task at once, in place of the two above. If it throws or answers `{ error }`, the last change goes back. */
  onTasksChange?: (tasks: SubTask[]) => Answer
  /** Save a comment, and answer the saved one. If it throws, the text stays in the box. */
  onComment?: (text: string) => Promise<SentComment> | SentComment
  /** Delete it and leave the page. If it throws or answers `{ error }`, the dialog says so. */
  onDelete?: () => Answer
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [current, setCurrent] = useFollowed(defaultIssue)
  const [history, setHistory] = useFollowed(defaultHistory)
  const [editing, setEditing] = React.useState(false)
  const [deleting, setDeleting] = React.useState(false)
  const edit = React.useRef<HTMLButtonElement>(null)

  const more = React.useRef<HTMLButtonElement>(null)

  const mine = (entry: Partial<CommentEntry>) => ({ id: newId(), who: me, time: "Just now", ...entry })

  async function change(id: string, value: string) {
    const saved = await attempt(() => onFieldChange?.(id, value), "Try again.")
    if (!saved.ok) return { error: saved.message }
    setCurrent((now) => ({ ...now, fields: now.fields.map((f) => (f.id === id ? { ...f, value } : f)) }))
    const field = current.fields.find((f) => f.id === id)
    const label = field?.options?.find((o) => o.value === value)?.label ?? value
    const entry = mine({ did: `changed ${field?.label.toLowerCase()} to ${label}` })
    setHistory((all) => addOnce(all, entry))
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
            onClick={(event) => followLink(event, listHref, onNavigate)}
            /* The mark sits inside, because the title of the page is cut off at its edges. */
            className="rounded-sm px-1 font-medium text-ink-2 transition-colors duration-(--motion-fast) hover:text-ink focus-ring-inset"
          >
            Issues
          </a>
          <ChevronRightIcon aria-hidden play="none" className="size-3.5 shrink-0 text-ink-3" />
          <span className="truncate font-mono text-[13px] font-medium">{current.id}</span>
        </span>
      }
      current={listHref}
      onNavigate={onNavigate}
      onSearch={onSearch}
      {...shell}
      actions={
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button ref={more} variant="ghost" size="icon" aria-label="More actions">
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
              const saved = await attempt(() => onEdit?.(next), "It was not saved. Try again.")
              if (!saved.ok) return saved.message
              setCurrent((now) => ({ ...now, ...next }))
              closeForm()
            }}
          />
        ) : (
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <h2 className="min-w-0 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-balance break-words">{current.title}</h2>
              {onEdit && (
                <Button ref={edit} variant="outline" onClick={() => setEditing(true)}>
                  <PencilIcon />
                  Edit
                </Button>
              )}
            </div>
            <p className="mt-4 max-w-[68ch] leading-relaxed whitespace-pre-wrap text-ink-2">{current.text || "No description yet."}</p>
          </div>
        )}

        <aside aria-label="Details" className="min-w-0 self-start rounded-(--card-radius) border border-line bg-surface px-5 py-4 shadow-(--elev-card) lg:row-span-2">
          <DetailFields fields={current.fields} onChange={onFieldChange && change} />
        </aside>

        <div className="grid min-w-0 content-start gap-8">
          <Tasks defaultTasks={defaultTasks} onAdd={onTaskAdd} onTick={onTaskChange} onAll={onTasksChange} />
          <div className="border-t border-line pt-8">
            <Comments
              me={me}
              title="Activity"
              count={history.length}
              items={history}
              onSend={
                onComment &&
                (async (text) => {
                  const sent = await attempt<SentComment>(() => onComment(text), "It was not sent. Your text is still here, so try again.")
                  if (!sent.ok) return { error: sent.message }
                  const entry = mine({ text, ...(sent.value ?? {}) })
                  setHistory((all) => addSent(all, entry, history, !!sent.value?.id))
                })
              }
            />
          </div>
        </div>
      </div>

      {onDelete && <DeleteDialog id={current.id} open={deleting} onOpenChange={setDeleting} onDelete={onDelete} from={more} />}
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
  /** Answers what went wrong. */
  onSave: (next: { title: string; text: string }) => Promise<string | undefined>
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
    const problem = await onSave(next)
    if (!problem) return
    setError(problem)
    setPending(false)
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

function Tasks({
  defaultTasks,
  onAdd,
  onTick,
  onAll,
}: {
  defaultTasks?: SubTask[]
  onAdd?: (title: string) => Created<SubTask>
  onTick?: (id: string, done: boolean) => Answer
  onAll?: (tasks: SubTask[]) => Answer
}) {
  const { items: tasks, change, current, keyOf } = useSavedList<SubTask>({ defaultItems: defaultTasks })
  const [title, setTitle] = React.useState("")
  const [error, setError] = React.useState("")
  const id = React.useId()
  const done = tasks.filter((t) => t.done).length
  const canTick = !!(onTick || onAll)
  /* The whole list goes out one save at a time, or an older one could end up on top. */
  const after = onAll ? tasks.map((t) => t.id) : []

  async function add() {
    const task = { id: newId(), title: title.trim() }
    if (!task.title) return
    setTitle("")
    setError("")
    const save = onAdd ? () => onAdd(task.title) : () => onAll?.(current())
    const failed = await change({ ids: [task.id], after, creates: true, apply: addItem<SubTask>(task, true), save })
    if (!failed) return
    setError(`${task.title} was not added. ${failed.error}`)
    setTitle((now) => now || task.title)
  }

  async function tick(task: SubTask, on: boolean) {
    setError("")
    const save = (now: (id: string) => string) => (onTick ? onTick(now(task.id), on) : onAll?.(current()))
    const failed = await change({ ids: [task.id], after, apply: patchItems<SubTask>([task.id], { done: on }), save })
    if (failed && !failed.replaced) setError(`${task.title} was not saved. ${failed.error}`)
  }

  return (
    <section aria-labelledby={id} className="grid gap-3">
      <h3 id={id} className="font-medium">
        Tasks{" "}
        {tasks.length > 0 && (
          <span className="ms-0.5 font-mono text-[11.5px] font-normal text-ink-2">
            {done} of {tasks.length}
          </span>
        )}
      </h3>
      {tasks.length > 0 && (
        <ul className="-mx-2">
          {tasks.map((task) => (
            <li key={keyOf(task.id)}>
              <label
                className={cn(
                  "flex min-h-(--control) items-center gap-2.5 rounded-lg px-2 py-1.5 leading-snug transition-colors duration-(--motion-fast)",
                  canTick && "cursor-pointer hover:bg-hover"
                )}
              >
                <Checkbox checked={!!task.done} disabled={!canTick} onCheckedChange={(on) => tick(task, on === true)} />
                <span className={cn("min-w-0 break-words", task.done && "text-ink-2 line-through")}>{task.title}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {tasks.length === 0 && !(onAdd || onAll) && <p className="text-ink-2">No tasks.</p>}
      <FieldError>{error}</FieldError>
      {(onAdd || onAll) && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            add()
          }}
          className="flex gap-2"
        >
          <Input aria-label="Add a task" placeholder="Add a task" value={title} onChange={(event) => setTitle(event.target.value)} autoComplete="off" />
          <Button type="submit" variant="secondary" size="icon" aria-label="Add" disabled={!title.trim()}>
            <PlusIcon />
          </Button>
        </form>
      )}
    </section>
  )
}

function DeleteDialog({
  id,
  open,
  onOpenChange,
  onDelete,
  from,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete: () => Answer
  /** The button of the menu that opened it. The menu item is gone when it closes. */
  from: React.RefObject<HTMLButtonElement | null>
}) {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  async function remove() {
    setPending(true)
    setError("")
    const gone = await attempt(onDelete, "It was not deleted. Try again.")
    if (gone.ok) onOpenChange(false)
    else setError(gone.message)
    setPending(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <AlertDialogContent
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          from.current?.focus()
        }}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {id}?</AlertDialogTitle>
          <AlertDialogDescription>Its tasks and comments go with it, for everyone. You can&apos;t undo this.</AlertDialogDescription>
        </AlertDialogHeader>
        <FieldError>{error}</FieldError>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={pending}
            onClick={(event) => {
              /* It closes when the delete is through, not before. */
              event.preventDefault()
              remove()
            }}
          >
            {pending && <Spinner />}
            Delete issue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { IssueDetailScreen, type SubTask }
