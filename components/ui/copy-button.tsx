"use client"

import * as React from "react"

import { CopyIcon } from "@/components/icons/copy"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/*
 * Copies `value`, then shows a green check for a moment, or a red cross when
 * the browser would not copy, as it won't on a page without https.
 *
 * The copy icon shrinks and blurs away while the check grows in and draws
 * its stroke the way a hand does: down the short arm, then up the long one.
 * A text label rolls letter by letter: the letters both words share stay
 * put ("Cop" in "Copy" and "Copied"), the old ending rolls up and out, and
 * the new ending rolls up from below, one letter after another. The button
 * grows or shrinks to fit the new word as the letters roll.
 */
function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Not copied",
  onCopyError,
  className,
  variant = "ghost",
  children,
  size = children ? "sm" : "icon-sm",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value"> & {
  /** The text that lands on the clipboard, or a function that gets it when someone copies. */
  value: string | (() => Promise<string>)
  /** What a screen reader hears on the icon button. Not used with a text label, which is read instead. */
  label?: string
  /** What the label becomes after a copy, for a screen reader and in a text label. */
  copiedLabel?: string
  /** What it becomes when the copy did not work. */
  failedLabel?: string
  /** Called with the browser's error when the copy did not work. */
  onCopyError?: (error: unknown) => void
}) {
  /* `on` is what the button shows. `failed` stays as it was while the label rolls back. */
  const [on, setOn] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), [])

  function show(didFail: boolean) {
    setFailed(didFail)
    setOn(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setOn(false), 1800)
  }

  const text = typeof children === "string" ? children : null
  const after = failed ? failedLabel : copiedLabel

  return (
    <Button
      type="button"
      data-slot="copy-button"
      data-copied={(on && !failed) || undefined}
      data-failed={(on && failed) || undefined}
      variant={variant}
      size={size}
      aria-label={children ? undefined : on ? after : label}
      className={cn("text-ink-2", className)}
      onClick={async (event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        try {
          if (typeof value === "string") await navigator.clipboard.writeText(value)
          else {
            /* A promise inside the item keeps the write tied to the click, which Safari requires. */
            const text = value().then((t) => new Blob([t], { type: "text/plain" }))
            await navigator.clipboard.write([new ClipboardItem({ "text/plain": text })])
          }
        } catch (error) {
          show(true)
          onCopyError?.(error)
          return
        }
        show(false)
      }}
      {...props}
    >
      <CopyIcons on={on} failed={failed} />
      {text !== null ? (
        <>
          <RollingText from={text} to={after} on={on} />
          <span className="sr-only">{on ? after : text}</span>
        </>
      ) : (
        <>
          {children}
          {on && <span className="sr-only">{` ${after}`}</span>}
        </>
      )}
    </Button>
  )
}

/* The copy icon and the mark share one cell and trade places. The mark is a check, or a cross when it failed. */
function CopyIcons({ on, failed }: { on: boolean; failed: boolean }) {
  return (
    <span aria-hidden className="inline-grid shrink-0 place-items-center *:col-start-1 *:row-start-1">
      <CopyIcon
        className={cn(
          "transition-[opacity,scale,filter] ease-plain",
          on
            ? "scale-50 opacity-0 blur-[2px] duration-(--motion-fast) motion-reduce:scale-100"
            : "duration-(--motion-base) delay-75"
        )}
      />
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          failed ? "text-danger-ink" : "text-ok-ink",
          "transition-[opacity,scale]",
          on
            ? "duration-(--motion-base) ease-spring"
            : "scale-50 opacity-0 duration-(--motion-fast) ease-plain motion-reduce:scale-100"
        )}
      >
        <path
          d={failed ? "M4.5 4.5l7 7M11.5 4.5l-7 7" : "M3 8.5l3.25 3.25L13 4.5"}
          pathLength={failed ? 2 : 1}
          strokeDasharray={1}
          strokeDashoffset={on ? 0 : 1}
          className={cn(
            "transition-[stroke-dashoffset] ease-plain motion-reduce:transition-none",
            on ? "delay-75 duration-(--motion-slow)" : "duration-(--motion-fast)"
          )}
        />
      </svg>
    </span>
  )
}

/*
 * Rolls `from` into `to` one letter at a time, keeping the shared start.
 * Every change rolls upward in both directions: the leaving letters rise
 * and blur out, the arriving ones rise from below. The label's width moves
 * to the width of the new word at the same time, so the button grows or
 * shrinks to fit. Widths come from ResizeObserver, which ignores the press
 * scale on the button.
 *
 * Letters that join up, as in Arabic or Hindi, fall apart when each has its
 * own box, so those words roll in one piece.
 */
const SEPARATE_LETTERS =
  /^[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{N}\p{P}\p{Z}]*$/u

function RollingText({ from, to, on }: { from: string; to: string; on: boolean }) {
  const apart = SEPARATE_LETTERS.test(from + to)
  let shared = 0
  while (apart && shared < from.length && shared < to.length && from[shared] === to[shared]) shared++

  /* No animation until the first change, so nothing rolls on page load. */
  const [prev, setPrev] = React.useState(on)
  const [moved, setMoved] = React.useState(false)
  if (on !== prev) {
    setPrev(on)
    setMoved(true)
  }

  const head = React.useRef<HTMLSpanElement>(null)
  const tailFrom = React.useRef<HTMLSpanElement>(null)
  const tailTo = React.useRef<HTMLSpanElement>(null)
  const [widths, setWidths] = React.useState<{ from: number; to: number } | null>(null)

  React.useLayoutEffect(() => {
    const parts = [head.current, tailFrom.current, tailTo.current]
    if (parts.some((el) => !el)) return
    const size = new Map<Element, number>()
    const watch = new ResizeObserver((entries) => {
      for (const e of entries) size.set(e.target, e.borderBoxSize[0]?.inlineSize ?? 0)
      const [h, a, b] = parts.map((el) => size.get(el!) ?? 0)
      setWidths({ from: Math.ceil(h + a), to: Math.ceil(h + b) })
    })
    parts.forEach((el) => watch.observe(el!))
    return () => watch.disconnect()
  }, [from, to])

  return (
    <span
      aria-hidden
      /* The boxes of the letters would follow a right to left page and spell the word backwards. */
      dir={apart ? "ltr" : undefined}
      className="inline-flex overflow-x-clip whitespace-pre transition-[width] duration-(--motion-slow) ease-plain motion-reduce:transition-none"
      style={widths ? { width: on ? widths.to : widths.from } : undefined}
    >
      <span ref={head}>{from.slice(0, shared)}</span>
      {/* Until the widths are known, the ending that waits takes no room, or the button starts out too wide. */}
      <span className={cn("relative inline-grid justify-items-start *:col-start-1 *:row-start-1", !widths && (on ? "*:first:absolute" : "*:last:absolute"))}>
        <Letters ref={tailFrom} text={from.slice(shared)} apart={apart} shown={!on} moved={moved} />
        <Letters ref={tailTo} text={to.slice(shared)} apart={apart} shown={on} moved={moved} />
      </span>
    </span>
  )
}

function Letters({
  ref,
  text,
  apart,
  shown,
  moved,
}: {
  ref: React.Ref<HTMLSpanElement>
  text: string
  /** One box per letter, or one for the whole word. */
  apart: boolean
  shown: boolean
  /** False until the first change, so the first paint is still. */
  moved: boolean
}) {
  return (
    <span ref={ref} className="inline-flex">
      {(apart ? Array.from(text) : [text]).map((char, i) => (
        <span
          key={i}
          className={cn(
            "inline-block whitespace-pre motion-reduce:[--tw-enter-translate-y:0]! motion-reduce:[--tw-exit-translate-y:0]! motion-reduce:[--tw-enter-blur:0]! motion-reduce:[--tw-exit-blur:0]!",
            !moved && !shown && "opacity-0",
            moved &&
              (shown
                ? "animate-in fade-in-0 slide-in-from-bottom-[0.7em] blur-in-[3px] fill-mode-[both] duration-(--motion-slow) ease-spring"
                : "animate-out fade-out-0 slide-out-to-top-[0.7em] blur-out-[3px] fill-mode-[forwards] duration-(--motion-base) ease-plain")
          )}
          /* Arriving letters wait for the leaving ones to start, then follow each other. */
          style={{ animationDelay: `${shown ? 60 + i * 28 : i * 14}ms` }}
        >
          {char}
        </span>
      ))}
    </span>
  )
}

export { CopyButton }
