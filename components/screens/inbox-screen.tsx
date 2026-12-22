"use client"

import * as React from "react"

import { ArchiveIcon } from "@/components/icons/archive"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { InboxIcon } from "@/components/icons/inbox"
import { MailIcon } from "@/components/icons/mail"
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

/* Sample data, newest first. Pass your own through `defaultItems`. */
const ITEMS: InboxItem[] = [
  {
    id: "7",
    who: "Maya Chen",
    did: "mentioned you in",
    what: "Export fails for accounts with no invoices",
    href: "/issues/PLN-142",
    time: "12m",
    text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.",
    thread: [
      { id: "1", who: "Maya Chen", text: "I can reproduce it with an empty workspace.", time: "2h ago" },
      { id: "2", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
      { id: "3", who: "Maya Chen", text: "@jo can you check the date range here? I think it should be the whole month.", time: "12m ago" },
    ],
  },
  {
    id: "6",
    who: "Priya Nair",
    did: "assigned you",
    what: "Webhook retries stop after the third try",
    href: "/issues/PLN-139",
    time: "2h",
    text: "The docs promise five tries. Either retry five times or fix the page.",
    thread: [
      { id: "1", who: "Priya Nair", text: "Could we make the number of tries a setting?", time: "Yesterday" },
      { id: "2", who: "Priya Nair", did: "assigned it to Jo Rivera", time: "2h ago" },
    ],
  },
  {
    id: "5",
    who: "Tomas Silva",
    did: "asked for your review of",
    what: "Audit log shows UTC for every viewer",
    href: "/issues/PLN-141",
    time: "3h",
    text: "Show the time in the reader's own time zone. Keep UTC in the CSV export.",
    thread: [{ id: "1", who: "Tomas Silva", text: "It reads the time zone from the browser now. Could you try it from yours?", time: "3h ago" }],
  },
  {
    id: "4",
    who: "Maya Chen",
    did: "shared",
    what: "Website redesign",
    href: "/projects/website-redesign",
    time: "5h",
    text: "New pages for the product, pricing and the docs, before the launch in February.",
    thread: [],
  },
  {
    id: "3",
    who: "Jonas Weber",
    did: "closed",
    what: "Password reset link opens twice",
    href: "/issues/PLN-124",
    time: "Yesterday",
    read: true,
    text: "Some mail apps open every link to check it, which uses up the reset link before the person clicks.",
    thread: [
      { id: "1", who: "Jonas Weber", text: "The link now opens a page with a button, and only the button uses it up.", time: "Yesterday" },
      { id: "2", who: "Jonas Weber", did: "moved it to Done", time: "Yesterday" },
    ],
  },
  {
    id: "2",
    who: "Priya Nair",
    did: "replied to you in",
    what: "CSV import drops the last row",
    href: "/issues/PLN-130",
    time: "Dec 18",
    read: true,
    text: "Only when the file does not end with a line break.",
    thread: [
      { id: "1", who: "Jo Rivera", text: "Is there a file I can test with?", time: "Dec 18" },
      { id: "2", who: "Priya Nair", text: "I put one on the issue. It has three rows, and two of them arrive.", time: "Dec 18" },
    ],
  },
]

const VIEWS = { all: "All", unread: "Unread", archived: "Archived" } as const
type View = keyof typeof VIEWS

const EMPTY: Record<View, [title: string, text: string]> = {
  all: ["Your inbox is empty", "Mentions, assignments and replies show up here."],
  unread: ["You have read everything", "New ones show up here first."],
  archived: ["Nothing is archived", "What you archive moves here, and you can bring it back."],
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

/*
 * What needs an answer, with the conversation beside it. Opening an item
 * marks it as read. Below 1024px the item takes the place of the list. It
 * keeps the items itself and calls back after each change.
 */
function InboxScreen({
  defaultItems = ITEMS,
  defaultOpenId = null,
  me = "Jo Rivera",
  onChange,
  onReply,
  onNavigate,
  onSearch,
  shell,
}: {
  defaultItems?: InboxItem[]
  /** The item to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. */
  me?: string
  /** Called with the whole list after an item is read, marked as unread, archived or brought back. */
  onChange?: (items: InboxItem[]) => void
  /** Save a reply. If it throws, the text stays in the box. */
  onReply?: (item: string, text: string) => Promise<void> | void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const [items, setItems] = React.useState(() => defaultItems.map((i) => (i.id === defaultOpenId ? { ...i, read: true } : i)))
  /* The list as it is now, for an Undo pressed after something else changed. */
  const latest = React.useRef(items)
  const [view, setView] = React.useState<View>("all")
  const [openId, setOpenId] = React.useState(defaultOpenId)
  const list = React.useRef<HTMLDivElement>(null)
  const pane = React.useRef<HTMLHeadingElement>(null)

  const open = items.find((i) => i.id === openId)
  const unread = items.filter((i) => !i.read && !i.archived).length
  /* The open one stays in Unread until you leave it. */
  const shown = items.filter((i) => (view === "archived" ? i.archived : !i.archived && (view === "all" || !i.read || i.id === openId)))

  function save(next: InboxItem[]) {
    latest.current = next
    setItems(next)
    onChange?.(next)
  }

  function change(id: string, part: Partial<InboxItem>) {
    save(latest.current.map((i) => (i.id === id ? { ...i, ...part } : i)))
  }

  function show(id: string | null) {
    const from = openId
    setOpenId(id)
    if (id && !latest.current.find((i) => i.id === id)?.read) change(id, { read: true })
    /* On a narrow window the list and the item swap places, so the focus moves along. */
    requestAnimationFrame(() => {
      if (id && !list.current?.offsetParent) pane.current?.focus()
      if (!id && from) list.current?.querySelector<HTMLElement>(`[data-item="${from}"]`)?.focus()
    })
  }

  function archive(item: InboxItem) {
    const at = shown.findIndex((i) => i.id === item.id)
    const next = shown[at + 1] ?? shown[at - 1]
    const archived = !item.archived
    change(item.id, { archived })
    /* Beside the list, the next one opens. Alone on a phone, you go back to the list. */
    show(list.current?.offsetParent && next ? next.id : null)
    toast(archived ? "Archived" : "Back in your inbox", {
      id: "inbox",
      action: { label: "Undo", onClick: () => change(item.id, { archived: !archived }) },
    })
  }

  return (
    <AppShell flush title="Inbox" current="/inbox" onNavigate={onNavigate} onSearch={onSearch} {...shell} counts={{ ...shell?.counts, "/inbox": unread }}>
      <div className="flex h-full">
        <div
          ref={list}
          className={cn("flex w-full shrink-0 flex-col border-line lg:w-[340px] lg:border-r", open && "max-lg:hidden")}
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
            <Button
              variant="ghost"
              size="icon"
              aria-label="Mark all as read"
              title="Mark all as read"
              disabled={unread === 0}
              onClick={() => save(items.map((i) => (i.archived ? i : { ...i, read: true })))}
            >
              <CheckCheckIcon />
            </Button>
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
                <Button
                  variant="ghost"
                  onClick={() => {
                    change(open.id, { read: false })
                    show(null)
                  }}
                >
                  <MailIcon />
                  Mark as unread
                </Button>
                <Button variant="ghost" onClick={() => archive(open)}>
                  {open.archived ? <InboxIcon /> : <ArchiveIcon />}
                  {open.archived ? "Move to inbox" : "Archive"}
                </Button>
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
                        onClick={(event) => {
                          /* Leave new tab and new window clicks to the browser. */
                          if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
                          event.preventDefault()
                          onNavigate(open.href)
                        }}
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
                      onSend={async (text) => {
                        await onReply?.(open.id, text)
                        const reply = { id: crypto.randomUUID(), who: me, text, time: "Just now" }
                        latest.current = latest.current.map((i) => (i.id === open.id ? { ...i, thread: [...(i.thread ?? []), reply] } : i))
                        setItems(latest.current)
                      }}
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

export { InboxScreen, ITEMS, type InboxItem }
