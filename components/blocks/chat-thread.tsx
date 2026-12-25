"use client"

import * as React from "react"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { FileIcon } from "@/components/icons/file"
import { RotateCcwIcon } from "@/components/icons/rotate-ccw"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  text: string
  /** What came with the message. The files of the Chat composer fit as they are. */
  files?: { name: string }[]
  /** Shown above the text: steps, a card to approve, a file. */
  before?: React.ReactNode
}

/*
 * A conversation with an assistant, with room for a composer under it. It
 * follows new text while you are at the bottom, and stays where you are once
 * you scroll up. Give it a height, or a flex parent that has one.
 */
function ChatThread({
  messages = [],
  busy = false,
  error,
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
  /** Why the last reply did not come, for the reader. Shown at the end, with the button to try again. */
  error?: React.ReactNode
  /** Ask for the last reply again, also when there is none under the last message. Leave out to hide the button. */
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
  const failed = !busy && !!error
  /* Your message with nothing after it: the reply was stopped or never came. */
  const unanswered = !busy && last?.role === "user"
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

  function retry() {
    /* The button goes away while the reply is written, so the focus moves to the conversation. */
    scroller.current?.focus({ preventScroll: true })
    onRetry?.()
  }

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
          /*
           * relative keeps the hidden "You said" inside, or a long chat would stretch
           * the page. The same room on both sides keeps it above the composer when
           * there is a scrollbar.
           */
          className="relative h-full overflow-y-auto [scrollbar-gutter:stable_both-edges] focus-ring-inset"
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
                  <div key={message.id} className="ms-auto grid max-w-[85%] justify-items-end gap-1.5">
                    <span className="sr-only">You said</span>
                    {message.before}
                    <Files files={message.files} className="justify-end" />
                    {message.text && (
                      <p className="max-w-full rounded-[20px] bg-fill px-4 py-2.5 leading-relaxed break-words whitespace-pre-wrap">
                        {message.text}
                      </p>
                    )}
                  </div>
                )
              }
              return (
                <div key={message.id} className="group/message grid min-w-0 grid-cols-1 gap-3">
                  <span className="sr-only">The assistant said</span>
                  {message.before}
                  {message.text && (
                    <div className="leading-[1.7] break-words">
                      <ReplyText text={message.text} renderText={renderText} />
                    </div>
                  )}
                  <Files files={message.files} />
                  {!writing && message.text && (
                    <ReplyActions
                      text={message.text}
                      last={message === last}
                      /* Only the last one gets it, so a new function never draws the older ones again. */
                      onRetry={onRetry && message === last && !failed ? retry : undefined}
                    />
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

            {(failed || (unanswered && onRetry)) && (
              <div className={cn("-mt-3 flex flex-wrap items-center gap-x-3 gap-y-2", unanswered && "justify-end")}>
                {failed && <FieldError className="text-[length:var(--fs-ui)]">{error}</FieldError>}
                {onRetry && (
                  <Button variant={failed ? "outline" : "ghost"} size="sm" onClick={retry}>
                    <RotateCcwIcon />
                    Try again
                  </Button>
                )}
              </div>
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
            className="absolute bottom-3 left-1/2 -ml-4 animate-in bg-surface shadow-(--elev-pop) fade-in-0 duration-(--motion-base) ease-plain"
          >
            <ArrowDownIcon />
          </Button>
        )}
      </div>

      {children && <div className="mx-auto w-full max-w-[720px] px-4 pb-4">{children}</div>}
    </div>
  )
}

/*
 * A long chat draws again for every word that comes in. The text and the buttons
 * of a reply are the slow parts, so they stay as they are until they change.
 */
const ReplyText = React.memo(function ReplyText({
  text,
  renderText,
}: {
  text: string
  renderText?: (text: string) => React.ReactNode
}) {
  return renderText ? <Drawn>{renderText(text)}</Drawn> : <p className="whitespace-pre-wrap">{text}</p>
})

/*
 * A renderText written inside the app's component is a new function every time, and
 * may draw something new. So it is asked again, but the same answer is not drawn again.
 */
const Drawn = React.memo(
  function Drawn({ children }: { children: React.ReactNode }) {
    return children
  },
  (before, after) => same(before.children, after.children)
)

/* Whether two answers of renderText say the same. When in doubt they don't, and it is drawn again. */
function same(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (React.isValidElement(a)) {
    return React.isValidElement(b) && a.type === b.type && a.key === b.key && sameKeys(a.props, b.props, same)
  }
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((item, n) => same(item, b[n]))
  /* One level of a plain object, such as a style. It may hold anything below that, itself included. */
  return isPlain(a) && isPlain(b) && !React.isValidElement(b) && sameKeys(a, b, Object.is)
}

function isPlain(value: unknown): value is object {
  return typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype
}

function sameKeys(a: unknown, b: unknown, equal: (a: unknown, b: unknown) => boolean) {
  const one = a as Record<string, unknown>
  const two = b as Record<string, unknown>
  const keys = Object.keys(one)
  return keys.length === Object.keys(two).length && keys.every((key) => key in two && equal(one[key], two[key]))
}

const ReplyActions = React.memo(function ReplyActions({
  text,
  last,
  onRetry,
}: {
  text: string
  last: boolean
  onRetry?: () => void
}) {
  return (
    <div
      className={cn(
        "-ms-1.5 flex items-center gap-0.5 transition-opacity duration-(--motion-fast) ease-plain",
        /* Older replies show theirs on hover, in the space before the next message. */
        !last &&
          "-mb-7 [@media(hover:hover)]:opacity-0 group-focus-within/message:opacity-100! group-hover/message:opacity-100!"
      )}
    >
      <CopyButton value={text} label="Copy the reply" />
      {onRetry && (
        <Button variant="ghost" size="icon-sm" aria-label="Try again" className="text-ink-2" onClick={onRetry}>
          <RotateCcwIcon />
        </Button>
      )}
    </div>
  )
})

function Files({ files = [], className }: { files?: { name: string }[]; className?: string }) {
  if (files.length === 0) return null
  return (
    <ul aria-label="Attached files" className={cn("flex max-w-full flex-wrap gap-1.5", className)}>
      {files.map((file, n) => (
        <li key={n} className="flex max-w-full items-center gap-2 rounded-full bg-fill px-3 py-1.5">
          <FileIcon aria-hidden className="size-3.5 shrink-0 text-ink-2" />
          <span className="max-w-44 truncate font-mono text-[12px]">{file.name}</span>
        </li>
      ))}
    </ul>
  )
}

export { ChatThread, type ChatMessage }
