"use client"

import * as React from "react"

import { BellIcon } from "@/components/icons/bell"
import { CheckCheckIcon } from "@/components/icons/check-check"
import { SettingsIcon } from "@/components/icons/settings"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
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

/* Sample data. Pass your own through `items`, newest first. */
const SAMPLE: Notice[] = [
  { id: "5", who: "Maya Chen", did: "mentioned you in", what: "Export fails for accounts with no invoices", body: "@jo can you check the date range here?", time: "12m", href: "#" },
  { id: "4", who: "Priya Nair", did: "assigned you", what: "Webhook retries stop after the third try", time: "2h", href: "#" },
  { id: "3", who: "Jonas Weber", did: "closed", what: "Seat count lags behind invites", time: "5h", href: "#", read: true },
  { id: "2", who: "Tomas Silva", did: "joined the workspace", time: "Yesterday", href: "#", read: true },
  { id: "1", who: "Maya Chen", did: "shared", what: "Website redesign", time: "Dec 18", href: "#", read: true },
]

/*
 * A bell with a dot, and the list behind it. Opening the list does not mark
 * anything as read. Opening an item does, and so does the button on top.
 */
function NotificationPanel({
  items = SAMPLE,
  onRead,
  onOpenItem,
  onSettings,
  defaultOpen = false,
  className,
}: {
  items?: Notice[]
  /** Called with the ids that are now read. Save them. */
  onRead?: (ids: string[]) => void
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
  const isRead = (item: Notice) => item.read || read.includes(item.id)
  const unread = items.filter((item) => !isRead(item))
  const shown = only === "unread" ? unread : items

  function markRead(ids: string[]) {
    if (ids.length === 0) return
    setRead((all) => [...all, ...ids])
    onRead?.(ids)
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
        /* Open from the start means nobody asked for focus to move here. */
        onOpenAutoFocus={(event) => defaultOpen && event.preventDefault()}
        className="flex max-h-[min(560px,var(--radix-popover-content-available-height))] w-[min(400px,calc(100vw-24px))] flex-col p-0"
      >
        <div className="flex items-center gap-1 px-4 pt-3.5 pb-3">
          <h2 className="mr-auto text-[15px] font-semibold tracking-[-0.01em]">Notifications</h2>
          <Button variant="ghost" size="sm" disabled={unread.length === 0} onClick={() => markRead(unread.map((i) => i.id))}>
            <CheckCheckIcon />
            Mark all read
          </Button>
          {onSettings && (
            <Button variant="ghost" size="icon-sm" aria-label="Notification settings" onClick={onSettings}>
              <SettingsIcon />
            </Button>
          )}
        </div>
        <div className="border-b border-line px-4 pb-3">
          <ToggleGroup type="single" aria-label="Show" value={only} onValueChange={(next) => next && setOnly(next as "all" | "unread")}>
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="unread">Unread{unread.length > 0 && ` ${unread.length}`}</ToggleGroupItem>
          </ToggleGroup>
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
                    /* Leave new tab and new window clicks to the browser. */
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return
                    if (onOpenItem) {
                      event.preventDefault()
                      onOpenItem(item)
                    }
                    setOpen(false)
                  }}
                  className="flex gap-3 rounded-lg px-2.5 py-2.5 outline-none hover:bg-hover focus-visible:bg-hover"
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
                    <span className="mt-1 block font-mono text-[11.5px] text-ink-3">{item.time}</span>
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

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
}

export { NotificationPanel, type Notice }
