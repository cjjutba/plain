"use client"

import * as React from "react"

import { CopyIcon } from "@/components/icons/copy"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/*
 * Copies `value`, then shows a green check for a moment.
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
  className,
  variant = "ghost",
  size = "icon-sm",
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value"> & {
  /** The text that lands on the clipboard. */
  value: string
  /** What a screen reader hears. Becomes "Copied" after a click. */
  label?: string
  /** The text a string label turns into after a click. */
  copiedLabel?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), [])

  const text = typeof children === "string" ? children : null

  return (
    <Button
      data-slot="copy-button"
      data-copied={copied || undefined}
      variant={variant}
      size={size}
      aria-label={children ? undefined : copied ? "Copied" : label}
      className={cn("text-ink-2", className)}
      onClick={async (event) => {
        onClick?.(event)
        try {
          await navigator.clipboard.writeText(value)
        } catch {
          return
        }
        setCopied(true)
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(() => setCopied(false), 1800)
      }}
      {...props}
    >
      <CopyIcons copied={copied} />
      {text !== null ? (
        <>
          <RollingText from={text} to={copiedLabel} on={copied} />
          <span className="sr-only">{copied ? copiedLabel : text}</span>
        </>
      ) : (
        children
      )}
    </Button>
  )
}

/* The copy icon and the check share one cell and trade places. */
function CopyIcons({ copied }: { copied: boolean }) {
  return (
    <span aria-hidden className="inline-grid shrink-0 place-items-center *:col-start-1 *:row-start-1">
      <CopyIcon
        className={cn(
          "transition-[opacity,scale,filter] ease-plain",
          copied
            ? "scale-50 opacity-0 blur-[2px] duration-(--motion-fast) motion-reduce:scale-100"
            : "duration-(--motion-base) delay-75"
        )}
      />
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "text-ok-ink transition-[opacity,scale]",
          copied
            ? "duration-(--motion-base) ease-spring"
            : "scale-50 opacity-0 duration-(--motion-fast) ease-plain motion-reduce:scale-100"
        )}
      >
        <path
          d="M3 8.5l3.25 3.25L13 4.5"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={copied ? 0 : 1}
          className={cn(
            "transition-[stroke-dashoffset] ease-plain motion-reduce:transition-none",
            copied ? "delay-75 duration-(--motion-slow)" : "duration-(--motion-fast)"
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
 */
function RollingText({ from, to, on }: { from: string; to: string; on: boolean }) {
  let shared = 0
  while (shared < from.length && shared < to.length && from[shared] === to[shared]) shared++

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
      className="inline-flex overflow-x-clip whitespace-pre transition-[width] duration-(--motion-slow) ease-plain"
      style={widths ? { width: on ? widths.to : widths.from } : undefined}
    >
      <span ref={head}>{from.slice(0, shared)}</span>
      <span className="inline-grid justify-items-start *:col-start-1 *:row-start-1">
        <Letters ref={tailFrom} text={from.slice(shared)} shown={!on} moved={moved} />
        <Letters ref={tailTo} text={to.slice(shared)} shown={on} moved={moved} />
      </span>
    </span>
  )
}

function Letters({
  ref,
  text,
  shown,
  moved,
}: {
  ref: React.Ref<HTMLSpanElement>
  text: string
  shown: boolean
  /** False until the first change, so the first paint is still. */
  moved: boolean
}) {
  return (
    <span ref={ref} className="inline-flex">
      {Array.from(text).map((char, i) => (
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
