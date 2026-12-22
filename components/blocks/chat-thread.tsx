"use client"

import * as React from "react"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Spinner } from "@/components/ui/spinner"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  text: string
  /** Shown above the text: steps, a card to approve, a file. */
  before?: React.ReactNode
}

/* Sample data. Pass your own through `messages`. */
const SAMPLE: ChatMessage[] = [
  { id: "1", role: "user", text: "Which invoices are overdue?" },
  {
    id: "2",
    role: "assistant",
    text: "Two are overdue.\n\nINV-0040 for Northwind is 12 days late, at $36. INV-0037 for Fabrikam is 3 days late, at $48.\n\nNorthwind's card was declined, so a reminder alone may not help.",
  },
  { id: "3", role: "user", text: "Draft a reminder to Northwind that asks for a new card." },
  {
    id: "4",
    role: "assistant",
    text: "Hi Sam,\n\nYour payment for INV-0040 did not go through, because the card on file was declined. Could you add a new one from your billing page? The invoice is $36 and was due on December 10.\n\nThanks,\nJo",
  },
]

/*
 * A conversation with an assistant, with room for a composer under it. It
 * follows new text while you are at the bottom, and stays where you are once
 * you scroll up. Give it a height, or a flex parent that has one.
 */
function ChatThread({
  messages = SAMPLE,
  busy = false,
  onRetry,
  renderText,
  empty = "Ask something to start.",
  children,
  className,
}: {
  /** Oldest first. */
  messages?: ChatMessage[]
  /** A reply is on its way. */
  busy?: boolean
  /** Ask for the last reply again. Leave out to hide the button. */
  onRetry?: () => void
  /** Turn a reply into markup, for example with your markdown renderer. */
  renderText?: (text: string) => React.ReactNode
  /** Shown before the first message. */
  empty?: React.ReactNode
  /** Goes under the messages. A composer. */
  children?: React.ReactNode
  className?: string
}) {
  const scroller = React.useRef<HTMLDivElement>(null)
  const content = React.useRef<HTMLDivElement>(null)
  const follow = React.useRef(true)
  const [atEnd, setAtEnd] = React.useState(true)
  const last = messages.at(-1)
  const lastSent = messages.findLast((m) => m.role === "user")?.id

  /* Sending a message always goes to the bottom. */
  React.useLayoutEffect(() => {
    follow.current = true
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lastSent])

  /* Text that streams in, steps that open and images that load all change the height. */
  React.useEffect(() => {
    const el = scroller.current
    if (!el || !content.current) return
    const watch = new ResizeObserver(() => {
      if (follow.current) el.scrollTop = el.scrollHeight
    })
    watch.observe(content.current)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  return (
    <div className={cn("relative flex h-full min-h-0 min-w-0 flex-col text-[length:var(--fs-ui)] text-ink", className)}>
      <div className="relative min-h-0 flex-1">
        <div
          ref={scroller}
          /* Lets the keyboard scroll it. */
          tabIndex={0}
          role="region"
          aria-label="Conversation"
          onScroll={(event) => {
            const el = event.currentTarget
            const end = el.scrollHeight - el.scrollTop - el.clientHeight < 32
            follow.current = end
            setAtEnd(end)
          }}
          className="h-full overflow-y-auto outline-none focus-visible:ring-3 focus-visible:ring-brand/25 focus-visible:ring-inset"
        >
          <div
            ref={content}
            role="log"
            aria-busy={busy}
            className="mx-auto flex min-h-full w-full max-w-[720px] flex-col gap-7 px-4 py-6"
          >
            {messages.length === 0 && <div className="m-auto text-center text-ink-2">{empty}</div>}

            {messages.map((message) => {
              const writing = busy && message === last
              if (message.role === "user") {
                return (
                  <div key={message.id} className="ml-auto max-w-[85%]">
                    <span className="sr-only">You said</span>
                    {message.before}
                    <p className="rounded-[20px] bg-fill px-4 py-2.5 leading-relaxed break-words whitespace-pre-wrap">
                      {message.text}
                    </p>
                  </div>
                )
              }
              return (
                <div key={message.id} className="group/message grid min-w-0 grid-cols-1 gap-3">
                  <span className="sr-only">The assistant said</span>
                  {message.before}
                  {message.text && (
                    <div className="leading-[1.7] break-words">
                      {renderText ? renderText(message.text) : <p className="whitespace-pre-wrap">{message.text}</p>}
                    </div>
                  )}
                  {!writing && message.text && (
                    <div
                      className={cn(
                        "-ml-1.5 flex items-center gap-0.5 transition-opacity duration-(--motion-fast) ease-plain",
                        /* Older replies show theirs on hover, in the space before the next message. */
                        message !== last &&
                          "-mb-7 [@media(hover:hover)]:opacity-0 group-focus-within/message:opacity-100! group-hover/message:opacity-100!"
                      )}
                    >
                      <CopyButton value={message.text} label="Copy the reply" />
                      {onRetry && message === last && (
                        <Button variant="ghost" size="icon-sm" aria-label="Try again" className="text-ink-2" onClick={onRetry}>
                          <RotateCcwIcon />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}

            {/* Nothing has come back yet. */}
            {busy && (last?.role === "user" || (last && !last.text && !last.before)) && (
              <p className="flex items-center gap-2.5 text-ink-2">
                <Spinner label="Working" />
                Thinking
              </p>
            )}
          </div>
        </div>

        {!atEnd && (
          <Button
            variant="outline"
            size="icon"
            aria-label="Go to the latest message"
            onClick={() => {
              const el = scroller.current
              el?.scrollTo({
                top: el.scrollHeight,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              })
            }}
            className="absolute bottom-3 left-1/2 -ml-4 animate-in bg-surface shadow-pop fade-in-0 duration-(--motion-base) ease-plain"
          >
            <ArrowDownIcon />
          </Button>
        )}
      </div>

      {children && <div className="mx-auto w-full max-w-[720px] px-4 pb-4">{children}</div>}
    </div>
  )
}

export { ChatThread, type ChatMessage }
