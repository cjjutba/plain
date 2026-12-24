"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { EventCalendar, KINDS, useTimeZone, type CalendarEvent, type CalendarView, type EventKind } from "@/components/blocks/event-calendar"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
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
import { DatePicker } from "@/components/ui/date-picker"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { attempt, localDay, newId } from "@/lib/block-utils"
import { likeBefore, onTheWall, toDay, wallTime } from "@/lib/event-time"
import { addItem, dropItems, patchItems, restoreItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"

type TeamEvent = CalendarEvent & {
  /** Notes, an agenda, a link to a call. */
  text?: string
  who?: string[]
  /** The page it is about, for example the issue that is due. */
  href?: string
}

const longDay = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })
const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
const showDay = (iso: string) => longDay.format(new Date(`${iso.slice(0, 10)}T00:00Z`))
const showTime = (iso: string) => clock.format(new Date(`${iso}Z`))

/** For an event whose times are what the clock says. "Tue, Dec 22, 1:00 PM to 2:00 PM" or "Thu, Dec 24 to Sun, Dec 27" */
function when({ start, end }: CalendarEvent) {
  const same = start.slice(0, 10) === end.slice(0, 10)
  if (!start.includes("T")) return same ? showDay(start) : `${showDay(start)} to ${showDay(end)}`
  return `${showDay(start)}, ${showTime(start)} to ${same ? "" : `${showDay(end)}, `}${showTime(end)}`
}

type Draft = Partial<TeamEvent> & Pick<TeamEvent, "start" | "end">

/*
 * The team's calendar, with the open event beside it and a form for a new
 * one. Click an empty day or hour to add something there. A change shows right
 * away and goes back when it was not saved.
 */
function CalendarScreen({
  defaultEvents,
  kinds = KINDS,
  timeZone,
  defaultDate,
  defaultView = "month",
  defaultOpenId = null,
  weekStart = 1,
  me = "You",
  onCreate,
  onUpdate,
  onDelete,
  onRestore,
  onChange,
  onViewChange,
  onNavigate,
  onSearch,
  shell,
}: {
  /** New data in it shows. */
  defaultEvents?: TeamEvent[]
  /** What an event can be, with its colour. The first one is the default in the form. */
  kinds?: EventKind[]
  /** Where the clock is, such as "Asia/Manila". Without it, where the reader is. */
  timeZone?: string
  /** The day to start on, an ISO date. Without it the calendar starts today, once it runs in the browser. */
  defaultDate?: string
  defaultView?: CalendarView
  /** The event to start with, from the URL. */
  defaultOpenId?: string | null
  /** 0 for Sunday, 1 for Monday. */
  weekStart?: 0 | 1
  /** The name of the person who is signed in. New events have them on it. */
  me?: string
  /**
   * Save a new event. Its times are what the clock says in `timeZone`, with no zone in them. `toMoments` in
   * lib/event-time turns them into UTC. Answer the saved one, so it gets the id of your server. If it fails, the form stays open.
   */
  onCreate?: (event: Omit<TeamEvent, "id">, timeZone: string) => Created<TeamEvent>
  /** Save new values of one event: from the form, a drag or the panel. If it throws or answers `{ error }`, they go back. */
  onUpdate?: (id: string, values: Partial<TeamEvent>, timeZone: string) => Answer
  /** Delete it. If it fails it comes back. */
  onDelete?: (id: string) => Answer
  /** Bring back what was just deleted. Without it Delete asks first, because there is no Undo. */
  onRestore?: (event: TeamEvent) => Created<TeamEvent>
  /** Called with the whole list once a change is saved. On its own it turns every change on. */
  onChange?: (events: TeamEvent[]) => void
  /** Save it, to open the same view next time. */
  onViewChange?: (view: CalendarView) => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const { items: events, change, current, currentId, idNow } = useSavedList<TeamEvent>({ defaultItems: defaultEvents, onChange })
  const zone = useTimeZone(timeZone)
  const [day, setDay] = React.useState(defaultDate)
  const [openId, setOpenId] = React.useState(defaultOpenId)
  /* Stays set while the dialog closes, so the text does not change on the way out. */
  const [draft, setDraft] = React.useState<Draft | null>(null)
  const [writing, setWriting] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  /* The event a delete asks about. It stays while the dialog closes. */
  const [asking, setAsking] = React.useState({ open: false, id: "", title: "" })
  const [canCreate, canUpdate, canDelete] = [onCreate, onUpdate, onDelete].map((save) => !!(save || onChange))
  const canRestore = !!onRestore || !onDelete

  /* The same events, with what the clock says in this zone. */
  const shown = events.flatMap((e) => onTheWall(e, zone) ?? []).sort((a, b) => a.start.localeCompare(b.start))
  const at = shown.findIndex((e) => e.id === idNow(openId ?? ""))
  const open = at < 0 ? undefined : shown[at]

  const update = (id: string, values: Partial<TeamEvent>) =>
    change({ ids: [id], apply: patchItems<TeamEvent>([id], values), save: onUpdate && ((now) => onUpdate(now(id), values, zone)) })

  function write(next: Draft) {
    setDraft(next)
    setWriting(true)
  }

  /** Answers what went wrong. */
  async function store(values: Omit<TeamEvent, "id">) {
    const old = draft?.id ? current().find((e) => e.id === currentId(draft.id!)) : undefined
    if (old) return (await update(old.id, { ...values, ...likeBefore(old, values, zone) }))?.error
    const next = { who: [me], ...values }
    const saved = await attempt(() => onCreate?.(next, zone), "It was not added. Try again.")
    if (!saved.ok) return saved.message
    const event: TeamEvent = { ...next, id: newId(), ...(saved.value ?? {}) }
    change({ ids: [event.id], apply: addItem(event, true) })
    setOpenId(event.id)
  }

  /** The form stays open until it is saved, so nothing typed is lost. */
  async function submit(values: Omit<TeamEvent, "id">) {
    setSaving(true)
    const problem = await store(values)
    setSaving(false)
    if (!problem) setWriting(false)
    return problem
  }

  async function remove(id: string) {
    const before = current()
    const event = before.find((e) => e.id === id)
    if (!event) return
    let gone = true
    async function restore() {
      const failed = await change({
        ids: [id],
        creates: true,
        apply: restoreItems([id], before),
        /* The delete may have failed by now, and then there is nothing to bring back. */
        save: onRestore && (() => (gone ? onRestore(event!) : undefined)),
      })
      if (failed) toast.error(`${event!.title} was not brought back`, { description: failed.error })
    }
    setOpenId(null)
    toast(`${event.title} is deleted`, { id: "calendar", action: canRestore ? { label: "Undo", onClick: restore } : undefined })
    const failed = await change({ ids: [id], apply: dropItems<TeamEvent>([id]), save: onDelete && ((now) => onDelete(now(id))) })
    if (!failed) return
    gone = false
    toast.error(`${event.title} was not deleted`, { id: "calendar", description: `It is back in the calendar. ${failed.error}` })
  }

  const detail: Detail | null = open
    ? {
        id: open.id,
        label: "Event",
        title: open.title,
        text: open.text,
        href: open.href,
        fields: [
          { id: "when", label: "When", value: when(open) },
          ...(open.where ? [{ id: "where", label: "Where", value: open.where }] : []),
          ...(kinds.length ? [{ id: "kind", label: "Kind", value: open.kind ?? kinds[0].id, options: kinds.map((k) => ({ value: k.id, label: k.label })) }] : []),
          ...(open.who?.length ? [{ id: "who", label: "People", value: open.who.join(", ") }] : []),
        ],
      }
    : null

  return (
    <AppShell
      flush
      title="Calendar"
      current="/calendar"
      onNavigate={onNavigate}
      onSearch={onSearch}
      {...shell}
      actions={
        canCreate && (
          <Button
            onClick={() => {
              const on = day ?? toDay(wallTime(Date.now(), zone))
              write({ start: `${on}T10:00`, end: `${on}T11:00` })
            }}
          >
            <PlusIcon />
            New event
          </Button>
        )
      }
    >
      <div className="flex h-full">
        <EventCalendar
          events={events}
          kinds={kinds}
          timeZone={timeZone}
          defaultDate={defaultDate}
          defaultView={defaultView}
          weekStart={weekStart}
          openId={open?.id}
          onOpen={setOpenId}
          onPick={canCreate ? write : undefined}
          /* The button above does the same. */
          addButton={false}
          onMove={canUpdate ? update : undefined}
          onViewChange={onViewChange}
          onDateChange={setDay}
          className="flex-1 p-4 md:p-6"
        />
        <DetailPanel
          item={detail}
          onClose={() => setOpenId(null)}
          onNavigate={onNavigate}
          onPrevious={at > 0 ? () => setOpenId(shown[at - 1].id) : undefined}
          onNext={at >= 0 && at < shown.length - 1 ? () => setOpenId(shown[at + 1].id) : undefined}
          onChange={canUpdate ? (id, field, value) => update(id, { [field]: value }) : undefined}
        >
          {open && (canUpdate || canDelete) && (
            <div className="flex gap-2">
              {canUpdate && (
                <Button variant="outline" onClick={() => write(open)}>
                  <PencilIcon />
                  Edit
                </Button>
              )}
              {canDelete && (
                <Button variant="ghost" onClick={() => (canRestore ? remove(open.id) : setAsking({ open: true, id: open.id, title: open.title }))}>
                  <TrashIcon />
                  Delete
                </Button>
              )}
            </div>
          )}
        </DetailPanel>
      </div>

      <Dialog open={writing} onOpenChange={(next) => !saving && setWriting(next)}>
        <DialogContent>{draft && <EventForm draft={draft} kinds={kinds} pending={saving} onSubmit={submit} />}</DialogContent>
      </Dialog>

      <AlertDialog open={asking.open} onOpenChange={(next) => setAsking((now) => ({ ...now, open: next }))}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {asking.title}?</AlertDialogTitle>
            <AlertDialogDescription>It goes for everyone. You can&apos;t undo this.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => remove(asking.id)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  )
}

/* The picker works with midnight here. Keep the day, not the moment. */
const toDate = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00`)

function EventForm({
  draft,
  kinds,
  pending,
  onSubmit,
}: {
  draft: Draft
  kinds: EventKind[]
  pending: boolean
  onSubmit: (values: Omit<TeamEvent, "id">) => Promise<string | undefined>
}) {
  const [allDay, setAllDay] = React.useState(!draft.start.includes("T"))
  const [from, setFrom] = React.useState(draft.start.slice(0, 10))
  const [to, setTo] = React.useState(draft.end.slice(0, 10))
  const [error, setError] = React.useState<{ title?: string; time?: string; save?: string }>({})
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const read = (name: string) => String(data.get(name) ?? "").trim()
    const title = read("title")
    const start = allDay ? from : `${from}T${read("start")}`
    const end = allDay ? to : `${to}T${read("end")}`
    const next = {
      title: title ? undefined : "Give the event a title.",
      time: !allDay && !(read("start") && read("end")) ? "Fill in both times." : allDay ? (end < start ? "It ends before it starts." : undefined) : end <= start ? "It ends before it starts." : undefined,
    }
    setError(next)
    if (next.title || next.time) return
    const save = await onSubmit({ title, start, end, kind: read("kind") || undefined, where: read("where"), text: read("text") })
    setError({ save })
  }

  const date = (key: "from" | "to", label: string, value: string, set: (iso: string) => void) => (
    <Field>
      <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
      <DatePicker id={`${id}-${key}`} value={toDate(value)} onValueChange={(d) => d && set(localDay(d))} clearable={false} className="w-full" />
    </Field>
  )
  const time = (key: "start" | "end", label: string) => (
    <Field invalid={!!error.time}>
      <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
      <Input
        id={`${id}-${key}`}
        name={key}
        type="time"
        step={300}
        defaultValue={draft[key].split("T")[1] ?? (key === "start" ? "10:00" : "11:00")}
        aria-invalid={!!error.time}
        aria-describedby={error.time ? `${id}-time` : undefined}
      />
    </Field>
  )

  return (
    <form onSubmit={submit} className="grid gap-5">
      <DialogHeader>
        <DialogTitle>{draft.id ? "Edit event" : "New event"}</DialogTitle>
        <DialogDescription>{draft.id ? "Everyone on it sees the change." : "Everyone in the workspace can see it."}</DialogDescription>
      </DialogHeader>
      <Field invalid={!!error.title}>
        <FieldLabel htmlFor={`${id}-title`}>Title</FieldLabel>
        <Input
          id={`${id}-title`}
          name="title"
          autoComplete="off"
          placeholder="Planning"
          defaultValue={draft.title}
          aria-invalid={!!error.title}
          aria-describedby={error.title ? `${id}-title-error` : undefined}
        />
        <FieldError id={`${id}-title-error`}>{error.title}</FieldError>
      </Field>
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <label htmlFor={`${id}-all`} className="font-medium">
            All day
          </label>
          <Switch id={`${id}-all`} checked={allDay} onCheckedChange={setAllDay} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {date("from", "From", from, (next) => {
            /* A later start takes the end along. */
            if (next > to || from === to) setTo(next)
            setFrom(next)
          })}
          {date("to", "To", to, setTo)}
          {!allDay && time("start", "Starts at")}
          {!allDay && time("end", "Ends at")}
        </div>
        <FieldError id={`${id}-time`}>{error.time}</FieldError>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {kinds.length > 0 && (
          <Field>
            <FieldLabel htmlFor={`${id}-kind`}>Kind</FieldLabel>
            <Select name="kind" defaultValue={draft.kind ?? kinds[0].id}>
              <SelectTrigger id={`${id}-kind`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {kinds.map((kind) => (
                  <SelectItem key={kind.id} value={kind.id}>
                    {kind.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}
        <Field>
          <FieldLabel htmlFor={`${id}-where`}>Where</FieldLabel>
          <Input id={`${id}-where`} name="where" autoComplete="off" placeholder="Room 2" defaultValue={draft.where} />
        </Field>
      </div>
      <Field>
        <FieldLabel htmlFor={`${id}-text`}>Notes</FieldLabel>
        <Textarea id={`${id}-text`} name="text" defaultValue={draft.text} />
      </Field>
      <FieldError>{error.save}</FieldError>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline" disabled={pending}>
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit" disabled={pending}>
          {pending && <Spinner />}
          {draft.id ? "Save" : "Add event"}
        </Button>
      </DialogFooter>
    </form>
  )
}

export { CalendarScreen, type TeamEvent }
