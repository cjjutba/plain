"use client"

import * as React from "react"

import { CircleCheckIcon } from "@/components/icons/circle-check"
import { FileUpIcon } from "@/components/icons/file-up"
import { MessageIcon } from "@/components/icons/message"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Kind = "comment" | "done" | "file" | "member"
type Activity = {
  id: string
  kind: Kind
  who: string
  /** What they did, in the past tense: "closed". */
  did: string
  /** What they did it to. */
  what?: string
  href?: string
  /** A comment or a note, shown under the line. */
  body?: string
  /** An ISO time. */
  at: string
}

const KINDS: Record<Kind, { label: string; icon: React.ReactNode; tone?: "ok" }> = {
  comment: { label: "Comments", icon: <MessageIcon /> },
  done: { label: "Closed", icon: <CircleCheckIcon />, tone: "ok" },
  file: { label: "Files", icon: <FileUpIcon /> },
  member: { label: "People", icon: <UserPlusIcon /> },
}

/* Sample data. Pass your own through `items`, newest first. */
const SAMPLE: Activity[] = [
  { id: "8", kind: "comment", who: "Maya Chen", did: "commented on", what: "Export fails for accounts with no invoices", href: "#", body: "I can reproduce it with an empty workspace. The date range comes back null.", at: "2026-12-21T15:42:00Z" },
  { id: "7", kind: "done", who: "Jonas Weber", did: "closed", what: "Seat count lags behind invites", href: "#", at: "2026-12-21T13:05:00Z" },
  { id: "6", kind: "file", who: "Priya Nair", did: "uploaded", what: "invoice-template.pdf", href: "#", at: "2026-12-21T09:18:00Z" },
  { id: "5", kind: "member", who: "Jo Rivera", did: "invited", what: "tomas@acme.dev", at: "2026-12-20T16:30:00Z" },
  { id: "4", kind: "comment", who: "Priya Nair", did: "commented on", what: "Webhook retries stop after the third try", href: "#", body: "Could we make the number of tries a setting?", at: "2026-12-20T11:12:00Z" },
  { id: "3", kind: "done", who: "Maya Chen", did: "closed", what: "Dark mode flashes on first load", href: "#", at: "2026-12-18T17:51:00Z" },
]

/*
 * What happened, newest first, under a heading for each day. A switch narrows
 * it to one kind. Pass `onLoadMore` while there is more to fetch.
 */
function ActivityFeed({
  items = SAMPLE,
  onLoadMore,
  timeZone = "UTC",
  className,
}: {
  items?: Activity[]
  /** Fetch the next page and add it to `items`. Leave out when there is no more. */
  onLoadMore?: () => Promise<void>
  /** The reader's time zone. It decides which day an event falls on. */
  timeZone?: string
  className?: string
}) {
  const [kind, setKind] = React.useState<Kind | "all">("all")
  const [loading, setLoading] = React.useState(false)
  const id = React.useId()

  const day = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone })
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone })

  const days: { label: string; items: Activity[] }[] = []
  for (const item of items) {
    if (kind !== "all" && item.kind !== kind) continue
    const label = day.format(new Date(item.at))
    if (days.at(-1)?.label === label) days.at(-1)!.items.push(item)
    else days.push({ label, items: [item] })
  }

  async function more() {
    setLoading(true)
    try {
      await onLoadMore?.()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={cn("min-w-0 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.015em]">Activity</h2>
        <ToggleGroup
          type="single"
          aria-label="Show"
          value={kind}
          /* Pressing the active one again sends an empty value. Keep it on. */
          onValueChange={(next) => next && setKind(next as Kind | "all")}
          className="max-sm:w-full"
        >
          {(["all", "comment", "done", "file", "member"] as const).map((k) => (
            <ToggleGroupItem key={k} value={k} className="max-sm:flex-auto max-sm:px-1.5">
              {k === "all" ? "All" : KINDS[k].label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {days.map((group, n) => (
        <section key={group.label} aria-labelledby={`${id}-${n}`} className="mt-7">
          <h3 id={`${id}-${n}`} className="mb-4 text-[13px] font-medium text-ink-2">
            {group.label}
          </h3>
          <Timeline>
            {group.items.map((item) => (
              <TimelineItem key={item.id}>
                <TimelineDot tone={KINDS[item.kind].tone}>{KINDS[item.kind].icon}</TimelineDot>
                <TimelineContent>
                  <div className="flex items-baseline justify-between gap-4">
                    <TimelineTitle className="min-w-0 font-normal text-ink-2">
                      <span className="font-medium text-ink">{item.who}</span> {item.did}{" "}
                      {item.what &&
                        (item.href ? (
                          <a
                            href={item.href}
                            className="rounded-sm font-medium break-words text-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-brand/25"
                          >
                            {item.what}
                          </a>
                        ) : (
                          <span className="font-medium break-words text-ink">{item.what}</span>
                        ))}
                    </TimelineTitle>
                    <TimelineTime dateTime={item.at}>{time.format(new Date(item.at))}</TimelineTime>
                  </div>
                  {item.body && (
                    <TimelineDescription className="mt-1 rounded-xl bg-fill px-3.5 py-2.5 text-ink">
                      {item.body}
                    </TimelineDescription>
                  )}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </section>
      ))}

      {days.length === 0 && (
        <p className="py-14 text-center text-ink-2">
          {items.length === 0 ? "Nothing has happened yet." : "Nothing of this kind yet."}
        </p>
      )}

      {onLoadMore && (
        <Button variant="outline" onClick={more} disabled={loading} className="mt-7">
          {loading && <Spinner />}
          Show older
        </Button>
      )}
    </div>
  )
}

export { ActivityFeed, type Activity }
