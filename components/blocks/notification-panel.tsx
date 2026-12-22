"use client"

import * as React from "react"

import { BellIcon } from "@/components/icons/bell"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { SettingsIcon } from "@/components/icons/settings"
import { attempt, followLink, initials, type ActionError } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Notice = {
  id: string
  who: string
  avatar?: string
  /** What they did: "mentioned you in". */
  did: string
  what?: string
  /** A line from the comment or the message. */
  body?: string
  /** Already worded for the reader: "2h", "Yesterday". */
  time: string
  href: string
  read?: boolean
}

/*
 * A bell with a dot, and the list behind it. Opening the list does not mark
 * anything as read. Opening an item does, and so does the button on top.
 */
function NotificationPanel({
  items = [],
  onRead,
  onOpenItem,
  onSettings,
  defaultOpen = false,
  className,
}: {
  /** Newest first. */
  items?: Notice[]
  /** Save the ids that are now read. If it throws or answers `{ error }`, they turn unread again. Without it there is no Mark all read. */
  onRead?: (ids: string[]) => Promise<void | ActionError> | void | ActionError
  /** Go to the item with your router, in place of a full page load. */
  onOpenItem?: (item: Notice) => void
  /** Leave out to hide the button. */
  onSettings?: () => void
  defaultOpen?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [only, setOnly] = React.useState<"all" | "unread">("all")
  /* Read here, on top of what `items` says, so the dot clears at once. */
  const [read, setRead] = React.useState<string[]>([])
  const [error, setError] = React.useState("")
  /* Open from the start means nobody asked for focus to move here. Later on somebody did. */
  const asked = React.useRef(!defaultOpen)
  const isRead = (item: Notice) => item.read || read.includes(item.id)
  const unread = items.filter((item) => !isRead(item))
  const shown = only === "unread" ? unread : items

  async function markRead(ids: string[]) {
    if (ids.length === 0) return
    setRead((all) => [...all, ...ids])
    setError("")
    const done = await attempt(() => onRead?.(ids), "That was not saved. Try again.")
    if (done.ok) return
    setRead((all) => all.filter((id) => !ids.includes(id)))
    setError(done.message)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={unread.length > 0 ? `Notifications, ${unread.length} unread` : "Notifications"}
          className={cn("relative", className)}
        >
          <BellIcon />
          {unread.length > 0 && (
            <span aria-hidden className="absolute top-1 right-1 size-2 rounded-full bg-brand ring-2 ring-page" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        collisionPadding={12}
        aria-label="Notifications"
        onOpenAutoFocus={(event) => {
          if (!asked.current) event.preventDefault()
          asked.current = true
        }}
        className="flex max-h-[min(560px,var(--radix-popover-content-available-height))] w-[min(400px,calc(100vw-24px))] flex-col p-0"
      >
        <div className="flex items-center gap-1 px-4 pt-3.5 pb-3">
          <h2 className="mr-auto text-[15px] font-semibold tracking-[-0.01em]">Notifications</h2>
          {onRead && (
            <Button variant="ghost" size="sm" disabled={unread.length === 0} onClick={() => markRead(unread.map((i) => i.id))}>
              <CheckCheckIcon />
              Mark all read
            </Button>
          )}
          {onSettings && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Notification settings"
              onClick={() => {
                setOpen(false)
                onSettings()
              }}
            >
              <SettingsIcon />
            </Button>
          )}
        </div>
        <div className="border-b border-line px-4 pb-3">
          <ToggleGroup type="single" aria-label="Show" value={only} onValueChange={(next) => next && setOnly(next as "all" | "unread")}>
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="unread">Unread{unread.length > 0 && ` ${unread.length}`}</ToggleGroupItem>
          </ToggleGroup>
          <FieldError className="mt-2">{error}</FieldError>
        </div>

        {shown.length === 0 ? (
          <p className="px-6 py-14 text-center text-ink-2">
            {only === "unread" ? "You have read everything." : "Nothing yet. Mentions and assignments show up here."}
          </p>
        ) : (
          <ul className="min-h-0 flex-1 overflow-y-auto p-1.5">
            {shown.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(event) => {
                    if (!isRead(item)) markRead([item.id])
                    followLink(event, item.href, onOpenItem && (() => onOpenItem(item)))
                    /* A click that opens a new tab leaves the list as it is. */
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setOpen(false)
                  }}
                  className="flex gap-3 rounded-lg px-2.5 py-2.5 focus-ring-inset hover:bg-hover"
                >
                  <Avatar>
                    {item.avatar && <AvatarImage src={item.avatar} alt="" />}
                    <AvatarFallback>{initials(item.who)}</AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1 leading-snug text-ink-2">
                    <span className="block text-pretty">
                      <span className="font-medium text-ink">{item.who}</span> {item.did}{" "}
                      {item.what && <span className="font-medium text-ink">{item.what}</span>}
                    </span>
                    {item.body && <span className="mt-1 line-clamp-2 text-[13px]">{item.body}</span>}
                    <span className="mt-1 block font-mono text-[11.5px] text-ink-2">{item.time}</span>
                  </span>
                  <span className="grid h-5 w-2 shrink-0 place-items-center">
                    {!isRead(item) && (
                      <span className="size-2 rounded-full bg-brand">
                        <span className="sr-only">Unread</span>
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { NotificationPanel, type Notice }
