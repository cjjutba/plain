"use client"

import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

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

export { Toaster, toast }
