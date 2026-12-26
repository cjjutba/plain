"use client"

import * as React from "react"
import { Toaster as Sonner, toast as sonner, type ExternalToast, type ToasterProps } from "sonner"

import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { InfoIcon } from "@/components/icons/info"
import { LoaderIcon } from "@/components/icons/loader"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { cn } from "@/lib/utils"

/* Dark mode is the dark class on the page, so follow that class. */
function watchMode(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

type ClassNames = NonNullable<NonNullable<ToasterProps["toastOptions"]>["classNames"]>

/* Sonner marks the focus with a shadow that ours covers, so each part gets the outline. */
const classNames: ClassNames = {
  toast: "focus-ring! shadow-(--elev-pop)! text-[length:var(--fs-ui)]!",
  description: "text-ink-2!",
  actionButton: "focus-ring! rounded-full! bg-ink! px-3! font-medium! text-page!",
  cancelButton: "focus-ring! rounded-full! bg-fill! px-3! font-medium! text-ink!",
  closeButton: "focus-ring!",
}

/*
 * Render <Toaster /> once, near the root. Call toast() from anywhere.
 * Every toast is a surface card. Only the icon takes the state colour.
 * Sonner draws its close button and rich colours for light or dark, so it is
 * told which one the page is in. Pass `theme` to set it yourself.
 */
function Toaster({ style, toastOptions, ...props }: ToasterProps) {
  const { id, visibleToasts = 3 } = props
  const duration = toastOptions?.duration ?? props.duration
  React.useEffect(() => {
    const mine = { id, visibleToasts, duration }
    toasters.add(mine)
    return () => void toasters.delete(mine)
  }, [id, visibleToasts, duration])
  const dark = React.useSyncExternalStore(
    watchMode,
    () => document.documentElement.classList.contains("dark"),
    () => false
  )
  const given = Object.entries(toastOptions?.classNames ?? {}) as [keyof ClassNames, string | undefined][]

  return (
    <Sonner
      theme={dark ? "dark" : "light"}
      position="bottom-right"
      gap={10}
      icons={{
        success: <CircleCheckIcon className="size-4 text-ok-ink" />,
        info: <InfoIcon className="size-4 text-ink-2" />,
        warning: <TriangleAlertIcon className="size-4 text-warn-ink" />,
        error: <CircleAlertIcon className="size-4 text-danger-ink" />,
        loading: <LoaderIcon play="none" className="size-4 animate-spin text-ink-2 motion-reduce:animate-pulse" />,
      }}
      style={
        {
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--ink)",
          "--normal-border": "var(--line)",
          "--border-radius": "14px",
          fontFamily: "inherit",
          /* An open dialog switches off the pointer on the page, and a toast lies over it. */
          pointerEvents: "auto",
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: { ...classNames, ...Object.fromEntries(given.map(([part, name]) => [part, cn(classNames[part], name)])) },
      }}
      {...props}
    />
  )
}

/*
 * Sonner takes a toast off the page 200ms after it closes, by its id. A new
 * toast with that id would go with it, and its Undo too. So one that is sent
 * in that time waits until the old one is gone. After it takes one off, Sonner
 * needs two more frames to forget the id, which is long on a slow phone.
 */
const LEAVES_IN = 250

type Id = string | number
const leaving = new Map<Id, { waiting: (() => void)[] }>()

function settle(id: Id) {
  const old = leaving.get(id)
  if (!old) return
  leaving.delete(id)
  old.waiting.forEach((send) => send())
}

function leave(id: Id) {
  const mine = { waiting: leaving.get(id)?.waiting ?? [] }
  leaving.set(id, mine)
  const end = () => {
    /* It closed again since, or it stayed after all. */
    if (leaving.get(id) === mine) settle(id)
  }
  setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(end)), LEAVES_IN)
}

/** The button of a toast, which closes the toast when it is pressed. */
function closing(id: Id, button: ExternalToast["action"], stays: (event: React.MouseEvent) => boolean): ExternalToast["action"] {
  if (!button || typeof button !== "object" || !("label" in button)) return button
  return {
    ...button,
    onClick: (event) => {
      leave(id)
      button.onClick?.(event)
      if (stays(event)) settle(id)
    },
  }
}

function watched(id: Id, data: ExternalToast): ExternalToast {
  const now = sonner.getToasts().find((one) => one.id === id)
  const { onDismiss, onAutoClose } = { ...(now && "title" in now ? now : undefined), ...data }
  return {
    ...data,
    ...(data.action !== undefined && { action: closing(id, data.action, (event) => event.defaultPrevented) }),
    ...(data.cancel !== undefined && { cancel: closing(id, data.cancel, () => data.dismissible === false) }),
    onDismiss: (one) => {
      leave(id)
      onDismiss?.(one)
    },
    onAutoClose: (one) => {
      leave(id)
      onAutoClose?.(one)
    },
  }
}

/*
 * Sonner draws every toast it gets on its own and measures all the others again,
 * though it shows three. A hundred in a second would stop the page. So the first few
 * of a frame go straight on, and the rest wait until those are drawn. Then the ones
 * that lie too deep to be seen are left out, or closed if they were on the page.
 * That is only for plain words. An error or a warning is left out only under enough
 * others like it, so it is never lost under what went well. A toast with an id, a
 * button or a callback, or one that stays, is always shown. getHistory() still has all.
 */
const AT_ONCE = 3
const UNDER = 9

type Plain = { id: Id; kind?: string; data?: ExternalToast; title?: React.ReactNode; send?: () => void }
const toasters = new Set<{ id?: string; visibleToasts: number; duration?: number }>()
let held: Plain[] = []
let drawn: Id[] = []
/* The ids of the ones that wait. Numbers, as Sonner's are, but far from those and from the ids of an app's own rows. */
let count = 2 ** 52
/* The ones that were never sent, each with the id of the next one that was. */
let missed: { before?: Id; one: Plain }[] = []
let sent = 0
let waits = false

function isPlain(message: unknown, data: ExternalToast = {}) {
  const words = [message, data.description].every((one) => one == null || typeof one === "string" || typeof one === "number")
  return words && !data.action && !data.cancel && !data.onDismiss && !data.onAutoClose && typeof requestAnimationFrame === "function"
}

/** The toasts that have too many newer ones on top, which stay at least as long. */
function buried(all: Plain[]) {
  const piles = new Map<string, { kind?: string; time: number }[]>()
  return all.toReversed().filter(({ kind, data }) => {
    const places = [...toasters].filter((one) => (one.id || "") === (data?.toasterId || ""))
    const time = data?.duration || Math.max(...places.map((one) => one.duration || 4000))
    if (!places.length || time === Infinity) return false
    const name = `${data?.toasterId} ${data?.position}`
    const pile = piles.get(name) ?? []
    piles.set(name, pile)
    const over = pile.filter((other) => other.time >= time && ((kind !== "error" && kind !== "warning") || other.kind === kind))
    if (over.length >= UNDER + Math.max(...places.map((one) => one.visibleToasts))) return true
    pile.push({ kind, time })
    return false
  })
}

function sendHeld() {
  /* One that got a button, a callback or a loading state since is not plain any more. */
  const now = new Map(sonner.getToasts().map((one) => [one.id, one]))
  const open = drawn.flatMap((id): Plain[] => {
    const one = now.get(id)
    return one && "title" in one && !one.jsx && !one.promise && one.type !== "loading" && isPlain(one.title, one) ? [{ id, kind: one.type, data: one }] : []
  })
  const out = new Set(buried([...open, ...held]))
  const next = held.filter((one) => !out.has(one))
  drawn = [...open.filter((one) => !out.has(one)), ...next].map((one) => one.id)
  let before: Id | undefined
  const left: typeof missed = []
  for (const one of held.toReversed()) {
    if (out.has(one)) left.push({ before, one })
    else before = one.id
  }
  /* Sonner remembers as many. */
  missed = [...missed, ...left.reverse()].slice(-100)
  held = []
  for (const { id, send } of out) {
    if (send) continue
    leave(id)
    sonner.dismiss(id)
  }
  next.forEach((one) => one.send?.())
}

/** Runs after the toasts that wait, so nothing passes them. */
function inOrder<Run extends (...args: never[]) => unknown>(run: Run) {
  return ((...args) => {
    if (held.length) sendHeld()
    return run(...args)
  }) as Run
}

/** What Sonner remembers, with the ones that were left out in their places. */
function history() {
  return sonner.getHistory().flatMap((next) => [
    ...missed.filter(({ before }) => before === next.id).map(({ one: { id, kind, title, data } }) => ({ dismissible: true, ...data, id, title, type: kind }) as typeof next),
    next,
  ])
}

function paced(send: (id?: Id) => Id, title: React.ReactNode, kind?: string, data?: ExternalToast) {
  if (!waits) {
    waits = true
    /* Sonner draws from a timer, so a timer after the frame comes when it is done. */
    requestAnimationFrame(() =>
      setTimeout(() => {
        waits = false
        sent = 0
        sendHeld()
      })
    )
  }
  if (sent < AT_ONCE) {
    sent += 1
    const id = send()
    drawn.push(id)
    return id
  }
  const id = (count += 1)
  held.push({ id, kind, data, title, send: () => void send(id) })
  return id
}

function inTurn<Message>(show: (message: Message, data?: ExternalToast) => Id, kind?: string, stays = false) {
  const now = inOrder(show)
  return (message: Message, data?: ExternalToast) => {
    const id = data?.id
    if (id === undefined && !stays && isPlain(message, data)) return paced((mine) => show(message, mine ? { ...data, id: mine } : data), message as React.ReactNode, kind, data)
    if (id === undefined) return now(message, data)
    const send = () => void now(message, watched(id, data!))
    const old = leaving.get(id)
    if (old) old.waiting.push(send)
    else send()
    return id
  }
}

const toast: typeof sonner = Object.assign(inTurn(sonner), {
  ...sonner,
  success: inTurn(sonner.success, "success"),
  info: inTurn(sonner.info, "info"),
  warning: inTurn(sonner.warning, "warning"),
  error: inTurn(sonner.error, "error"),
  message: inTurn(sonner.message),
  loading: inTurn(sonner.loading, "loading", true),
  custom: inTurn(sonner.custom, "custom", true),
  promise: inOrder(sonner.promise),
  getToasts: inOrder(sonner.getToasts),
  getHistory: inOrder(history),
  dismiss: (id?: Id) => {
    for (const [one, old] of leaving) if (id === undefined || id === one) old.waiting = []
    held = id === undefined ? [] : held.filter((one) => one.id !== id)
    const ids = id === undefined ? sonner.getToasts().map((one) => one.id) : [id]
    /* Sonner draws a toast from a timer, and misses a close that comes first. So close it once more after that timer, unless it was sent again. */
    setTimeout(() => {
      const open = new Set(sonner.getToasts().map((one) => one.id))
      for (const one of ids) if (!open.has(one)) sonner.dismiss(one)
    })
    return sonner.dismiss(id)
  },
})

export { Toaster, toast }
