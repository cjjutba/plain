"use client"

import * as React from "react"

import { CircleCheckIcon } from "@/components/icons/circle-check"
import { FileUpIcon } from "@/components/icons/file-up"
import { MessageIcon } from "@/components/icons/message"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { attempt, followLink, formatDate, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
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
  /** One of the kinds below. Any other word from your server shows with a plain dot, under All. */
  kind: Kind | (string & {})
  who: string
  /** What they did, in the past tense: "closed". */
  did: string
  /** What they did it to. */
  what?: string
  href?: string
  /** A comment or a note, shown under the line. */
  text?: string
  /** An ISO time. */
  at: string
}

const KINDS: Record<Kind, { label: string; icon: React.ReactNode; tone?: "ok" }> = {
  comment: { label: "Comments", icon: <MessageIcon /> },
  done: { label: "Closed", icon: <CircleCheckIcon />, tone: "ok" },
  file: { label: "Files", icon: <FileUpIcon /> },
  member: { label: "People", icon: <UserPlusIcon /> },
}

const KIND_NAMES = Object.keys(KINDS) as Kind[]

/** Undefined for a kind this file does not know, so one new kind does not take the page down. */
const lookOf = (kind: string) => (Object.hasOwn(KINDS, kind) ? KINDS[kind as Kind] : undefined)

/*
 * What happened, newest first, under a heading for each day. A switch narrows
 * it to one kind. Pass `onLoadMore` while there is more to fetch.
 */
function ActivityFeed({
  items = [],
  onLoadMore,
  onNavigate,
  timeZone = "UTC",
  className,
}: {
  /** Newest first. */
  items?: Activity[]
  /** Fetch the next page and add it to `items`. Leave out when there is no more. If it throws or answers `{ error }`, the feed says so. */
  onLoadMore?: () => SaveAnswer
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** The reader's time zone. It decides which day an event falls on. */
  timeZone?: string
  className?: string
}) {
  const [kind, setKind] = React.useState<Kind | "all">("all")
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState("")
  const id = React.useId()

  const day = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone })
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone })

  const days: { label: string; items: Activity[] }[] = []
  for (const item of items) {
    if (kind !== "all" && item.kind !== kind) continue
    const label = formatDate(item.at, day, "No date")
    if (days.at(-1)?.label === label) days.at(-1)!.items.push(item)
    else days.push({ label, items: [item] })
  }

  async function more() {
    if (loading || !onLoadMore) return
    setLoading(true)
    setError("")
    const done = await attempt(onLoadMore, "The older activity did not load. Try again.")
    if (!done.ok) setError(done.message)
    setLoading(false)
  }

  return (
    <div className={cn("min-w-0 text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-[-0.015em]">Activity</h2>
        {items.length > 0 && (
          <ToggleGroup
            type="single"
            aria-label="Show"
            value={kind}
            /* Pressing the active one again sends an empty value. Keep it on. */
            onValueChange={(next) => next && setKind(next as Kind | "all")}
            className="max-sm:w-full"
          >
            {(["all", ...KIND_NAMES] as const).map((k) => (
              <ToggleGroupItem key={k} value={k} className="max-sm:flex-auto max-sm:px-1.5">
                {k === "all" ? "All" : KINDS[k].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </div>

      {days.map((group, n) => (
        <section key={n} aria-labelledby={`${id}-${n}`} className="mt-7">
          <h3 id={`${id}-${n}`} className="mb-4 text-[13px] font-medium text-ink-2">
            {group.label}
          </h3>
          <Timeline>
            {group.items.map((item) => (
              <TimelineItem key={item.id}>
                <TimelineDot tone={lookOf(item.kind)?.tone}>{lookOf(item.kind)?.icon}</TimelineDot>
                <TimelineContent>
                  <div className="flex items-baseline justify-between gap-4">
                    <TimelineTitle className="min-w-0 font-normal text-ink-2">
                      <span className="font-medium text-ink">{item.who}</span> {item.did}{" "}
                      {item.what &&
                        (item.href ? (
                          <a
                            href={item.href}
                            onClick={(event) => followLink(event, item.href!, onNavigate)}
                            className="rounded-sm font-medium break-words text-ink underline-offset-4 hover:underline focus-ring"
                          >
                            {item.what}
                          </a>
                        ) : (
                          <span className="font-medium break-words text-ink">{item.what}</span>
                        ))}
                    </TimelineTitle>
                    {formatDate(item.at, time) && <TimelineTime dateTime={item.at} className="shrink-0 whitespace-nowrap">{formatDate(item.at, time)}</TimelineTime>}
                  </div>
                  {item.text && (
                    <TimelineDescription className="mt-1 rounded-xl bg-fill px-3.5 py-2.5 text-ink">
                      {item.text}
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
          {items.length === 0 ? "Nothing has happened yet." : onLoadMore ? "Nothing of this kind so far. There may be some further back." : "Nothing of this kind yet."}
        </p>
      )}

      {onLoadMore && (
        <div className="mt-7 grid justify-items-start gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {/* Not disabled while it loads, or the keyboard would lose its place. */}
            <Button variant="outline" onClick={more} aria-disabled={loading} className="aria-disabled:opacity-45">
              {loading && <Spinner />}
              Show older
            </Button>
            {/* With one kind picked, a page with none of it would look as if nothing had loaded. */}
            <p role="status" className="text-[13px] text-ink-2">
              {kind !== "all" && `From the ${items.length} loaded so far`}
            </p>
          </div>
          <FieldError>{error}</FieldError>
        </div>
      )}
    </div>
  )
}

export { ActivityFeed, type Activity }
