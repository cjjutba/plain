"use client"

import * as React from "react"

import { addSent, attempt, initials, newId, type ActionError } from "@/lib/block-utils"
import { useFollowed } from "@/lib/block-hooks"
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

/** What sending may answer: nothing, the comment your server saved or a part of it such as its id, or why it was not sent. */
type SentComment = Partial<CommentEntry> | ActionError | void

const NONE: CommentEntry[] = []

/*
 * What people said about something, with the changes in between, and a box to
 * add to it. The text stays in the box until it is sent, so nothing is lost
 * when sending fails. Without onSend there is no box, for people who may only read.
 */
function Comments({
  defaultItems = NONE,
  items: controlled,
  me = "You",
  title = "Comments",
  count: total,
  placeholder = "Write a comment",
  button = "Comment",
  onSend,
  className,
}: {
  /** Oldest first. The block adds what is sent. New data in it shows. */
  defaultItems?: CommentEntry[]
  /** The list, when you keep it yourself. Add to it in onSend. */
  items?: CommentEntry[]
  /** The name of the person who is signed in. */
  me?: string
  title?: string
  /** The number beside the title. The comments to begin with, without the changes in between. */
  count?: number
  placeholder?: string
  /** What the button says. */
  button?: string
  /** Save the comment. If it throws or answers `{ error }`, the text stays in the box and a message says so. Leave it out to hide the box. */
  onSend?: (text: string) => Promise<SentComment> | SentComment
  className?: string
}) {
  const [text, setText] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [own, setOwn] = useFollowed(defaultItems)
  const [error, setError] = React.useState("")
  const id = React.useId()

  const items = controlled ?? own
  const count = total ?? items.filter((item) => item.text).length
  const ready = text.trim() !== ""

  const box = React.useRef<HTMLTextAreaElement>(null)

  async function send() {
    if (!ready || pending) return
    const sent = text.trim()
    const from = document.activeElement
    setPending(true)
    setError("")
    const result = await attempt<SentComment>(() => onSend?.(sent), "It was not sent. Your text is still here, so try again.")
    if (result.ok) {
      const entry = { id: newId(), who: me, text: sent, time: "Just now", ...(result.value ?? {}) }
      setOwn((all) => addSent(all, entry, own, !!result.value?.id))
      setText("")
    } else setError(result.message)
    setPending(false)
    /* The button is off now, and the focus went with it. */
    if (document.activeElement === document.body || document.activeElement === from) box.current?.focus()
  }

  return (
    <section aria-labelledby={id} className={cn("grid min-w-0 gap-4 text-[length:var(--fs-ui)] text-ink", className)}>
      <h3 id={id} className="font-medium">
        {title}{" "}
        {count > 0 && <span className="ms-0.5 font-mono text-[11.5px] font-normal text-ink-2">{count}</span>}
      </h3>

      {items.length === 0 && <p className="text-ink-2">Nothing here yet.</p>}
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
                      <span className="shrink-0 text-[12.5px] text-ink-2">{item.time}</span>
                    </p>
                    <p className="leading-relaxed break-words whitespace-pre-wrap text-ink-2">{item.text}</p>
                  </div>
                </>
              ) : (
                <>
                  <span aria-hidden className="mt-2 size-1.5 justify-self-center rounded-full bg-ink-3" />
                  <p className="text-[13px] leading-relaxed text-ink-2">
                    <span className="font-medium text-ink">{item.who}</span> {item.did}{" "}
                    <span className="ms-1 text-[12.5px] whitespace-nowrap text-ink-2">{item.time}</span>
                  </p>
                </>
              )}
            </li>
          ))}
        </ol>
      )}

      {onSend && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            send()
          }}
          className="grid gap-2"
        >
          <Textarea
            ref={box}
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
      )}
    </section>
  )
}

export { Comments, type CommentEntry, type SentComment }
