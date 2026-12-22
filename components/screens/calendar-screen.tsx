"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { EventCalendar, KINDS, type CalendarEvent, type CalendarView, type EventKind } from "@/components/blocks/event-calendar"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

type TeamEvent = CalendarEvent & {
  /** Notes, an agenda, a link to a call. */
  text?: string
  who?: string[]
  /** The page it is about, for example the issue that is due. */
  href?: string
}

/* Sample data. Pass your own through `defaultEvents`. */
const EVENTS: TeamEvent[] = [
  { id: "1", title: "Planning", start: "2026-12-07T10:00", end: "2026-12-07T11:00", kind: "meeting", where: "Room 2", who: ["Jo Rivera", "Maya Chen", "Priya Nair", "Tomas Silva"] },
  { id: "2", title: "Design review", start: "2026-12-10T14:00", end: "2026-12-10T15:00", kind: "meeting", where: "Video call", who: ["Maya Chen", "Jo Rivera"] },
  { id: "3", title: "Priya away", start: "2026-12-14", end: "2026-12-16", kind: "off", who: ["Priya Nair"] },
  { id: "4", title: "Dark mode", start: "2026-12-18", end: "2026-12-18", kind: "release", text: "Every page in dark, with no flash on the first load.", href: "/projects/dark-mode" },
  { id: "5", title: "Planning", start: "2026-12-21T10:00", end: "2026-12-21T11:00", kind: "meeting", where: "Room 2", who: ["Jo Rivera", "Maya Chen", "Priya Nair", "Tomas Silva"], text: "The last one this year. Bring what you want to finish before the 24th." },
  { id: "6", title: "Webhook retries", start: "2026-12-22", end: "2026-12-22", kind: "due", who: ["Jo Rivera"], href: "/issues/PLN-139" },
  { id: "7", title: "Stand-up", start: "2026-12-22T09:30", end: "2026-12-22T09:45", kind: "meeting", where: "Video call", who: ["Jo Rivera", "Jonas Weber", "Maya Chen"] },
  { id: "8", title: "Call with Northwind", start: "2026-12-22T13:00", end: "2026-12-22T14:00", kind: "meeting", where: "Video call", who: ["Jo Rivera", "Jonas Weber"], text: "Their card was declined twice. Ask if they want to pay by invoice from January." },
  { id: "9", title: "Billing exports", start: "2026-12-22T13:30", end: "2026-12-22T15:00", kind: "meeting", where: "Room 2", who: ["Maya Chen", "Priya Nair"] },
  { id: "10", title: "Export fix", start: "2026-12-23", end: "2026-12-23", kind: "due", who: ["Jo Rivera"], href: "/issues/PLN-142" },
  { id: "11", title: "One to one", start: "2026-12-23T11:00", end: "2026-12-23T11:30", kind: "meeting", where: "Room 1", who: ["Jo Rivera", "Maya Chen"] },
  { id: "12", title: "Office closed", start: "2026-12-24", end: "2026-12-27", kind: "off" },
  { id: "13", title: "Audit log", start: "2026-12-30", end: "2026-12-30", kind: "release", text: "Who changed what, in the reader's own time zone.", href: "/projects/audit-log" },
  { id: "14", title: "Launch rehearsal", start: "2027-01-06T15:00", end: "2027-01-06T16:30", kind: "meeting", where: "Room 2", who: ["Maya Chen", "Tomas Silva", "Jo Rivera"] },
]

const longDay = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })
const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
const showDay = (iso: string) => longDay.format(new Date(`${iso.slice(0, 10)}T00:00Z`))
const showTime = (iso: string) => clock.format(new Date(`${iso}Z`))

/** "Tue, Dec 22, 1:00 PM to 2:00 PM" or "Thu, Dec 24 to Sun, Dec 27" */
function when({ start, end }: CalendarEvent) {
  const same = start.slice(0, 10) === end.slice(0, 10)
  if (!start.includes("T")) return same ? showDay(start) : `${showDay(start)} to ${showDay(end)}`
  return `${showDay(start)}, ${showTime(start)} to ${same ? "" : `${showDay(end)}, `}${showTime(end)}`
}

type Draft = Partial<TeamEvent> & Pick<TeamEvent, "start" | "end">

/*
 * The team's calendar, with the open event beside it and a form for a new
 * one. Click an empty day or hour to add something there. It keeps the events
 * itself and calls back after each change.
 */
function CalendarScreen({
  defaultEvents = EVENTS,
  kinds = KINDS,
  defaultDate = "2026-12-22",
  defaultView = "month",
  defaultOpenId = null,
  weekStart = 1,
  me = "Jo Rivera",
  onChange,
  onViewChange,
  onNavigate,
  onSearch,
  shell,
}: {
  defaultEvents?: TeamEvent[]
  /** What an event can be, with its colour. The first one is the default in the form. */
  kinds?: EventKind[]
  /** The day to start on, an ISO date. Pass today. */
  defaultDate?: string
  defaultView?: CalendarView
  /** The event to start with, from the URL. */
  defaultOpenId?: string | null
  /** 0 for Sunday, 1 for Monday. */
  weekStart?: 0 | 1
  /** The name of the person who is signed in. New events have them on it. */
  me?: string
  /** Called with the whole list after an event is added, changed, moved, deleted or brought back. */
  onChange?: (events: TeamEvent[]) => void
  /** Save it, to open the same view next time. */
  onViewChange?: (view: CalendarView) => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [events, setEvents] = React.useState(defaultEvents)
  /* The list as it is now, for an Undo pressed after something else changed. */
  const latest = React.useRef(events)
  const [day, setDay] = React.useState(defaultDate)
  const [openId, setOpenId] = React.useState(defaultOpenId)
  /* Stays set while the dialog closes, so the text does not change on the way out. */
  const [draft, setDraft] = React.useState<Draft>({ start: defaultDate, end: defaultDate })
  const [writing, setWriting] = React.useState(false)

  const order = [...events].sort((a, b) => a.start.localeCompare(b.start))
  const at = order.findIndex((e) => e.id === openId)
  const open = events.find((e) => e.id === openId)

  function save(next: TeamEvent[]) {
    latest.current = next
    setEvents(next)
    onChange?.(next)
  }

  function change(id: string, part: Partial<TeamEvent>) {
    save(latest.current.map((e) => (e.id === id ? { ...e, ...part } : e)))
  }

  function write(next: Draft) {
    setDraft(next)
    setWriting(true)
  }

  function submit(values: Omit<TeamEvent, "id">) {
    if (draft.id) change(draft.id, values)
    else {
      /* Stands in for the id your server gives it. */
      const id = crypto.randomUUID()
      save([...latest.current, { who: [me], ...values, id }])
      setOpenId(id)
    }
    setWriting(false)
  }

  function remove(event: TeamEvent) {
    save(latest.current.filter((e) => e.id !== event.id))
    setOpenId(null)
    toast(`${event.title} is deleted`, { id: "calendar", action: { label: "Undo", onClick: () => save([...latest.current, event]) } })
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
          { id: "kind", label: "Kind", value: open.kind ?? kinds[0].id, options: kinds.map((k) => ({ value: k.id, label: k.label })) },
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
      onSearch={onSearch} {...shell}
      actions={
        <Button onClick={() => write({ start: `${day}T10:00`, end: `${day}T11:00` })}>
          <PlusIcon />
          New event
        </Button>
      }
    >
      <div className="flex h-full">
        <EventCalendar
          events={events}
          kinds={kinds}
          defaultDate={defaultDate}
          defaultView={defaultView}
          weekStart={weekStart}
          openId={openId}
          onOpen={setOpenId}
          onPick={write}
          onMove={change}
          onViewChange={onViewChange}
          onDateChange={setDay}
          className="flex-1 p-4 md:p-6"
        />
        <DetailPanel
          item={detail}
          onClose={() => setOpenId(null)}
          onNavigate={onNavigate}
          onPrevious={at > 0 ? () => setOpenId(order[at - 1].id) : undefined}
          onNext={at >= 0 && at < order.length - 1 ? () => setOpenId(order[at + 1].id) : undefined}
          onChange={(id, field, value) => change(id, { [field]: value })}
        >
          {open && (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => write(open)}>
                <PencilIcon />
                Edit
              </Button>
              <Button variant="ghost" onClick={() => remove(open)}>
                <TrashIcon />
                Delete
              </Button>
            </div>
          )}
        </DetailPanel>
      </div>

      <Dialog open={writing} onOpenChange={setWriting}>
        <DialogContent>
          <EventForm draft={draft} kinds={kinds} onSubmit={submit} />
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}

/* The picker works with midnight here. Keep the day, not the moment. */
const toDate = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00`)
const fromDate = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-")

function EventForm({ draft, kinds, onSubmit }: { draft: Draft; kinds: EventKind[]; onSubmit: (values: Omit<TeamEvent, "id">) => void }) {
  const [allDay, setAllDay] = React.useState(!draft.start.includes("T"))
  const [from, setFrom] = React.useState(draft.start.slice(0, 10))
  const [to, setTo] = React.useState(draft.end.slice(0, 10))
  const [error, setError] = React.useState<{ title?: string; time?: string }>({})
  const id = React.useId()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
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
    onSubmit({ title, start, end, kind: read("kind"), where: read("where"), text: read("text") })
  }

  const date = (key: "from" | "to", label: string, value: string, set: (iso: string) => void) => (
    <Field>
      <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
      <DatePicker id={`${id}-${key}`} value={toDate(value)} onValueChange={(d) => d && set(fromDate(d))} className="w-full" />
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
        <Field>
          <FieldLabel htmlFor={`${id}-where`}>Where</FieldLabel>
          <Input id={`${id}-where`} name="where" autoComplete="off" placeholder="Room 2" defaultValue={draft.where} />
        </Field>
      </div>
      <Field>
        <FieldLabel htmlFor={`${id}-text`}>Notes</FieldLabel>
        <Textarea id={`${id}-text`} name="text" defaultValue={draft.text} />
      </Field>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit">{draft.id ? "Save" : "Add event"}</Button>
      </DialogFooter>
    </form>
  )
}

export { CalendarScreen, type TeamEvent }
