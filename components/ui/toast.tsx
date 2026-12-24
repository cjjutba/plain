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
  const dark = React.useSyncExternalStore(
    watchMode,
    () => document.documentElement.classList.contains("dark"),
    () => false
  )
  const given = Object.entries(toastOptions?.classNames ?? {}) as [keyof ClassNames, string | undefined][]

  return (
    <Sonner
      theme={dark ? "dark" : "light"}
      data-slot="toaster"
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

function inTurn<Message>(show: (message: Message, data?: ExternalToast) => Id) {
  return (message: Message, data?: ExternalToast) => {
    const id = data?.id
    if (id === undefined) return show(message, data)
    const send = () => void show(message, watched(id, data!))
    const old = leaving.get(id)
    if (old) old.waiting.push(send)
    else send()
    return id
  }
}

const toast: typeof sonner = Object.assign(inTurn(sonner), {
  ...sonner,
  success: inTurn(sonner.success),
  info: inTurn(sonner.info),
  warning: inTurn(sonner.warning),
  error: inTurn(sonner.error),
  message: inTurn(sonner.message),
  loading: inTurn(sonner.loading),
  custom: inTurn(sonner.custom),
  dismiss: (id?: Id) => {
    for (const [one, old] of leaving) if (id === undefined || id === one) old.waiting = []
    return sonner.dismiss(id)
  },
})

export { Toaster, toast }
