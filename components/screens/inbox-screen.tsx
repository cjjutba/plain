"use client"

import * as React from "react"

import { ArchiveIcon } from "@/components/icons/archive"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { InboxIcon } from "@/components/icons/inbox"
import { MailIcon } from "@/components/icons/mail"
import { attempt, followLink, initials, newId, type ActionError } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Comments, type CommentEntry } from "@/components/blocks/comments"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type InboxItem = {
  id: string
  who: string
  /** What they did: "mentioned you in". */
  did: string
  /** What it is about, and the page it is on. */
  what: string
  href: string
  /** Already worded for the reader: "12m", "Yesterday". */
  time: string
  /** The issue or the note itself, above the replies. */
  text?: string
  thread?: CommentEntry[]
  read?: boolean
  archived?: boolean
}

const VIEWS = { all: "All", unread: "Unread", archived: "Archived" } as const
type View = keyof typeof VIEWS

const EMPTY: Record<View, [title: string, text: string]> = {
  all: ["Your inbox is empty", "Mentions, assignments and replies show up here."],
  unread: ["You have read everything", "New ones show up here first."],
  archived: ["Nothing is archived", "What you archive moves here, and you can bring it back."],
}

/* A change made here. It lies on top of the list until the list from your app has it too. */
type Change = {
  key: string
  ids: string[]
  part?: Partial<Pick<InboxItem, "read" | "archived">>
  /** A reply, and how long the thread was before it. */
  reply?: CommentEntry
  after?: number
  /** Saved, on top of this list. A newer list from your app has it, so the change is dropped then. */
  saved?: { on: InboxItem[] | undefined }
}

function apply(items: InboxItem[], changes: Change[]) {
  return changes.reduce(
    (list, { ids, part, reply, after = 0 }) =>
      list.map((item) => {
        if (!ids.includes(item.id)) return item
        if (!reply) return { ...item, ...part }
        const thread = item.thread ?? []
        /* The new list may arrive before the save has answered. */
        const there = thread.some((entry, n) => entry.id === reply.id || (n >= after && entry.who === reply.who && entry.text === reply.text))
        return there ? item : { ...item, thread: [...thread, reply] }
      }),
    items
  )
}

const NONE: InboxItem[] = []

/*
 * What needs an answer, with the conversation beside it. Opening an item
 * marks it as read. Below 1024px the item takes the place of the list. A
 * change shows at once, and is taken back when it could not be saved.
 */
function InboxScreen({
  defaultItems = NONE,
  items: controlled,
  defaultOpenId = null,
  me = "You",
  onRead,
  onArchive,
  onChange,
  onReply,
  onNavigate,
  onSearch,
  shell,
}: {
  /** The list to start with. The screen keeps it from then on. */
  defaultItems?: InboxItem[]
  /** The list, when it can change while the screen is open. Pass a new one after each save, or when something comes in. */
  items?: InboxItem[]
  /** The item to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. */
  me?: string
  /** Save that these are read, or unread again. If it throws or answers `{ error }`, they go back and a toast says so. */
  onRead?: (ids: string[], read: boolean) => Promise<void | ActionError> | void | ActionError
  /** Save that these are archived, or back in the inbox. It fails the same way as onRead. */
  onArchive?: (ids: string[], archived: boolean) => Promise<void | ActionError> | void | ActionError
  /** Called with the whole list after a change to read or archived is saved. */
  onChange?: (items: InboxItem[]) => void
  /** Save a reply. If it throws, the text stays in the box. Answer the saved entry to use its id. Without it there is no box. */
  onReply?: (item: string, text: string) => Promise<CommentEntry | void | ActionError> | CommentEntry | void | ActionError
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [first] = React.useState(defaultItems)
  const [changes, setChanges] = React.useState<Change[]>([])
  const [view, setView] = React.useState<View>("all")
  const [openId, setOpenId] = React.useState(defaultOpenId)
  const list = React.useRef<HTMLDivElement>(null)
  const pane = React.useRef<HTMLHeadingElement>(null)

  const base = controlled ?? first
  const live = changes.filter((change) => !change.saved || change.saved.on === controlled)
  const items = apply(base, live)
  /* The same as it is right now, for a save that ends later and an Undo pressed after something else changed. */
  const latest = React.useRef({ controlled, base, changes })
  React.useLayoutEffect(() => {
    latest.current = { ...latest.current, controlled, base }
  }, [controlled, base])
  /* One save at a time, so an Undo never overtakes what it undoes. */
  const queue = React.useRef<Promise<unknown>>(null)

  const open = items.find((i) => i.id === openId)
  const unread = items.filter((i) => !i.read && !i.archived).length
  /* The open one stays in Unread until you leave it. */
  const shown = items.filter((i) => (view === "archived" ? i.archived : !i.archived && (view === "all" || !i.read || i.id === openId)))
  const canRead = !!(onRead || onChange)
  const canArchive = !!(onArchive || onChange)

  function setAll(next: (all: Change[]) => Change[]) {
    latest.current.changes = next(latest.current.changes)
    setChanges(latest.current.changes)
  }

  function settle(key: string) {
    const { controlled: on, base: now } = latest.current
    setAll((all) => all.filter((c) => !c.saved || c.saved.on === on).map((c) => (c.key === key ? { ...c, saved: { on } } : c)))
    /* Without the ones that are still on their way, because those may fail. */
    return apply(now, latest.current.changes.filter((c) => c.saved))
  }

  async function change(ids: string[], part: NonNullable<Change["part"]>, save: (() => ReturnType<NonNullable<typeof onRead>>) | undefined, problem: string) {
    const key = newId("change")
    setAll((all) => [...all, { key, ids, part }])
    if (save) {
      const run = () => attempt(save, problem)
      const answer = queue.current ? queue.current.then(run) : run()
      queue.current = answer
      const done = await answer
      if (queue.current === answer) queue.current = null
      if (!done.ok) {
        setAll((all) => all.filter((c) => c.key !== key))
        /* It takes the place of the toast with Undo, which has nothing left to undo. */
        toast.error(done.message, { id: "inbox", action: undefined })
        return
      }
    }
    onChange?.(settle(key))
  }

  const markRead = (ids: string[], read: boolean) =>
    change(ids, { read }, onRead && (() => onRead(ids, read)), read ? "It could not be marked as read." : "It could not be marked as unread.")
  const setArchived = (id: string, archived: boolean) =>
    change([id], { archived }, onArchive && (() => onArchive([id], archived)), archived ? "It was not archived. Try again." : "It was not moved back. Try again.")

  /* The item in the URL counts as opened too, once it is there. */
  const startsOpen = React.useRef(defaultOpenId)
  React.useEffect(() => {
    if (!open || open.id !== startsOpen.current) return
    startsOpen.current = null
    if (!open.read) markRead([open.id], true)
  })

  /** Opens an item, or none. `near` is where the focus goes when the one you leave is gone from the list. */
  function show(id: string | null, near?: string) {
    const from = openId
    setOpenId(id)
    if (id && !items.find((i) => i.id === id)?.read) markRead([id], true)
    /* On a narrow window the list and the item swap places, so the focus moves along. */
    requestAnimationFrame(() => {
      if (id && !list.current?.offsetParent) pane.current?.focus()
      if (id || !from) return
      const row = (item?: string) => Array.from(list.current?.querySelectorAll<HTMLElement>("[data-item]") ?? []).find((el) => el.dataset.item === item)
      ;(row(from) ?? row(near) ?? list.current)?.focus()
    })
  }

  async function reply(item: InboxItem, text: string) {
    const answer = (await onReply?.(item.id, text)) ?? {}
    /* The box keeps the text and shows the message. */
    if ("error" in answer) throw new Error(answer.error)
    const entry = "id" in answer ? answer : { id: newId("reply"), who: me, text, time: "Just now" }
    const key = newId("change")
    setAll((all) => [...all, { key, ids: [item.id], reply: entry, after: item.thread?.length ?? 0 }])
    settle(key)
  }

  function archive(item: InboxItem) {
    const at = shown.findIndex((i) => i.id === item.id)
    /* It may be open while the list shows another view. Then it has no neighbour, and nothing opens. */
    const next = at < 0 ? undefined : (shown[at + 1] ?? shown[at - 1])
    const archived = !item.archived
    /* Before the change, so a save that fails at once has the last word. */
    toast(archived ? "Archived" : "Back in your inbox", {
      id: "inbox",
      action: { label: "Undo", onClick: () => setArchived(item.id, !archived) },
    })
    setArchived(item.id, archived)
    /* Beside the list, the next one opens. Alone on a phone, you go back to the list. */
    show(list.current?.offsetParent && next ? next.id : null, next?.id)
  }

  return (
    <AppShell flush title="Inbox" current="/inbox" onNavigate={onNavigate} onSearch={onSearch} {...shell} counts={{ ...shell?.counts, "/inbox": unread }}>
      <div className="flex h-full">
        <div
          ref={list}
          tabIndex={-1}
          role="region"
          aria-label="Inbox"
          className={cn("flex w-full shrink-0 flex-col border-line outline-none lg:w-[340px] lg:border-r", open && "max-lg:hidden")}
        >
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-4">
            <ToggleGroup
              type="single"
              aria-label="Show"
              value={view}
              /* Pressing the active one again sends an empty value. Keep it on. */
              onValueChange={(value) => value && setView(value as View)}
            >
              {(Object.keys(VIEWS) as View[]).map((key) => (
                <ToggleGroupItem key={key} value={key}>
                  {VIEWS[key]}
                  {key === "unread" && unread > 0 && <span className="font-mono text-[11.5px] font-normal text-ink-2 tabular-nums">{unread}</span>}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            {canRead && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Mark all as read"
                title="Mark all as read"
                disabled={unread === 0}
                onClick={() => markRead(items.filter((i) => !i.read && !i.archived).map((i) => i.id), true)}
              >
                <CheckCheckIcon />
              </Button>
            )}
          </div>

          {shown.length === 0 ? (
            <EmptyState className="flex-1">
              <EmptyStateIcon>
                <InboxIcon />
              </EmptyStateIcon>
              <EmptyStateTitle>{EMPTY[view][0]}</EmptyStateTitle>
              <EmptyStateDescription>{EMPTY[view][1]}</EmptyStateDescription>
            </EmptyState>
          ) : (
            <ul className="min-h-0 flex-1 overflow-y-auto p-2">
              {shown.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    data-item={item.id}
                    aria-current={item.id === openId || undefined}
                    onClick={() => show(item.id)}
                    className="flex w-full gap-3 rounded-xl p-2.5 text-left transition-colors duration-(--motion-fast) hover:bg-hover focus-ring-inset aria-[current=true]:bg-fill"
                  >
                    <Avatar>
                      <AvatarFallback>{initials(item.who)}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="flex items-baseline justify-between gap-3 text-[13px] text-ink-2">
                        <span className="truncate">
                          {item.who} {item.did}
                        </span>
                        <span className="shrink-0 text-[12.5px] text-ink-2">{item.time}</span>
                      </span>
                      <span className="mt-0.5 flex items-center gap-2">
                        <span className={cn("min-w-0 flex-1 truncate", item.read ? "text-ink-2" : "font-medium")}>{item.what}</span>
                        {!item.read && (
                          <span className="size-2 shrink-0 rounded-full bg-brand">
                            <span className="sr-only">Unread</span>
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={cn("flex min-w-0 flex-1 flex-col", !open && "max-lg:hidden")}>
          {open ? (
            <article aria-label={open.what} className="flex min-h-0 flex-1 flex-col">
              <div className="flex h-14 shrink-0 items-center gap-1 border-b border-line px-3 lg:justify-end">
                <Button variant="ghost" onClick={() => show(null)} className="mr-auto lg:hidden">
                  <ArrowLeftIcon />
                  Inbox
                </Button>
                {canRead && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      markRead([open.id], false)
                      show(null)
                    }}
                  >
                    <MailIcon />
                    Mark as unread
                  </Button>
                )}
                {canArchive && (
                  <Button variant="ghost" onClick={() => archive(open)}>
                    {open.archived ? <InboxIcon /> : <ArchiveIcon />}
                    {open.archived ? "Move to inbox" : "Archive"}
                  </Button>
                )}
              </div>
              {/* Keyed by the item, so a half written reply does not follow you to the next one. */}
              <div key={open.id} className="min-h-0 flex-1 overflow-y-auto px-4 py-6 md:px-6">
                <div className="mx-auto grid max-w-[640px] gap-6">
                  <header className="grid gap-1.5">
                    <p className="text-ink-2">
                      <span className="font-medium text-ink">{open.who}</span> {open.did}
                    </p>
                    <h2 ref={pane} tabIndex={-1} className="text-[20px] leading-snug font-semibold tracking-[-0.015em] text-balance outline-none">
                      <a
                        href={open.href}
                        onClick={(event) => followLink(event, open.href, onNavigate)}
                        className="rounded-sm underline-offset-4 hover:underline focus-ring"
                      >
                        {open.what}
                      </a>
                    </h2>
                    {open.text && <p className="mt-1.5 leading-relaxed whitespace-pre-wrap text-ink-2">{open.text}</p>}
                  </header>
                  <div className="border-t border-line pt-6">
                    <Comments
                      me={me}
                      title="Conversation"
                      placeholder="Write a reply"
                      button="Reply"
                      items={open.thread ?? []}
                      onSend={onReply && ((text) => reply(open, text))}
                    />
                  </div>
                </div>
              </div>
            </article>
          ) : (
            <EmptyState className="flex-1">
              <EmptyStateIcon>
                <InboxIcon />
              </EmptyStateIcon>
              <EmptyStateTitle>Nothing is open</EmptyStateTitle>
              <EmptyStateDescription>
                {unread > 0 ? `${unread} unread. Pick one from the list to read it here.` : "Pick one from the list to read it here."}
              </EmptyStateDescription>
            </EmptyState>
          )}
        </div>
      </div>
    </AppShell>
  )
}

export { InboxScreen, type InboxItem }
