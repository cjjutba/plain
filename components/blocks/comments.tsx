"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"

type CommentEntry = {
  id: string
  who: string
  avatar?: string
  /** What they wrote. */
  text?: string
  /** What they did, for a line of history: "moved it to In progress". Leave `text` out. */
  did?: string
  /** Already worded for the reader: "2h ago". */
  time: string
}

/* Sample data. Pass your own through `items` or `defaultItems`, oldest first. */
const SAMPLE: CommentEntry[] = [
  { id: "1", who: "Maya Chen", text: "I can reproduce it with an empty workspace. The date range comes back null.", time: "Yesterday" },
  { id: "2", who: "Jonas Weber", did: "moved it to In progress", time: "3h ago" },
  { id: "3", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

/*
 * What people said about something, with the changes in between, and a box to
 * add to it. The text stays in the box until it is sent, so nothing is lost
 * when sending fails.
 */
function Comments({
  defaultItems = SAMPLE,
  items: controlled,
  me = "Jo Rivera",
  title = "Comments",
  placeholder = "Write a comment",
  button = "Comment",
  onSend,
  className,
}: {
  defaultItems?: CommentEntry[]
  /** The list, when you keep it yourself. Add to it in onSend. */
  items?: CommentEntry[]
  /** The name of the person who is signed in. */
  me?: string
  title?: string
  placeholder?: string
  /** What the button says. */
  button?: string
  /** Save the comment. If it throws, the text stays in the box and a message says so. */
  onSend?: (text: string) => Promise<void> | void
  className?: string
}) {
  const [own, setOwn] = React.useState(defaultItems)
  const [text, setText] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const id = React.useId()

  const items = controlled ?? own
  const count = items.filter((item) => item.text).length
  const ready = text.trim() !== ""

  async function send() {
    if (!ready || pending) return
    const sent = text.trim()
    setPending(true)
    setError("")
    try {
      await onSend?.(sent)
      setOwn((all) => [...all, { id: crypto.randomUUID(), who: me, text: sent, time: "Just now" }])
      setText("")
    } catch {
      setError("It was not sent. Your text is still here, so try again.")
    }
    setPending(false)
  }

  return (
    <section aria-labelledby={id} className={cn("grid min-w-0 gap-4 text-[length:var(--fs-ui)] text-ink", className)}>
      <h3 id={id} className="font-medium">
        {title}
        {count > 0 && <span className="ml-1.5 font-mono text-[11.5px] font-normal text-ink-3">{count}</span>}
      </h3>

      {items.length > 0 && (
        <ol className="grid gap-4">
          {items.map((item) => (
            <li key={item.id} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2.5">
              {item.text ? (
                <>
                  <Avatar size="sm">
                    {item.avatar && <AvatarImage src={item.avatar} alt="" />}
                    <AvatarFallback>{initials(item.who)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="flex items-baseline gap-2 leading-6">
                      <span className="truncate font-medium">{item.who}</span>
                      <span className="shrink-0 text-[12.5px] text-ink-3">{item.time}</span>
                    </p>
                    <p className="leading-relaxed break-words whitespace-pre-wrap text-ink-2">{item.text}</p>
                  </div>
                </>
              ) : (
                <>
                  <span aria-hidden className="mt-2 size-1.5 justify-self-center rounded-full bg-ink-3" />
                  <p className="text-[13px] leading-relaxed text-ink-2">
                    <span className="font-medium text-ink">{item.who}</span> {item.did}
                    <span className="ml-2 text-[12.5px] whitespace-nowrap text-ink-3">{item.time}</span>
                  </p>
                </>
              )}
            </li>
          ))}
        </ol>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
        className="grid gap-2"
      >
        <Textarea
          aria-label={placeholder}
          placeholder={placeholder}
          value={text}
          readOnly={pending}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            /* Enter starts a new line. ⌘ Enter or Ctrl Enter sends. */
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) send()
            /* Escape may close the panel this sits in, so not while there is text to lose. */
            if (event.key === "Escape" && ready) event.preventDefault()
          }}
        />
        <FieldError>{error}</FieldError>
        <Button type="submit" variant="secondary" disabled={!ready || pending} className="justify-self-end">
          {pending && <Spinner />}
          {button}
        </Button>
      </form>
    </section>
  )
}

export { Comments, type CommentEntry }
