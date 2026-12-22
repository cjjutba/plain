"use client"

import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

import { CircleAlertIcon } from "@/components/icons/circle-alert"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { InfoIcon } from "@/components/icons/info"
import { LoaderIcon } from "@/components/icons/loader"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"

/*
 * Render <Toaster /> once, near the root. Call toast() from anywhere.
 * Every toast is a surface card. Only the icon takes the state colour.
 */
function Toaster({ style, toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      data-slot="toaster"
      position="bottom-right"
      gap={10}
      icons={{
        success: <CircleCheckIcon className="size-4 text-ok-ink" />,
        info: <InfoIcon className="size-4 text-ink-2" />,
        warning: <TriangleAlertIcon className="size-4 text-warn-ink" />,
        error: <CircleAlertIcon className="size-4 text-danger-ink" />,
        loading: <LoaderIcon play="none" className="size-4 animate-spin text-ink-2" />,
      }}
      style={
        {
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--ink)",
          "--normal-border": "var(--line)",
          "--border-radius": "14px",
          fontFamily: "inherit",
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: "shadow-(--elev-pop)! text-[length:var(--fs-ui)]!",
          description: "text-ink-2!",
          actionButton: "rounded-full! bg-ink! px-3! font-medium! text-page!",
          cancelButton: "rounded-full! bg-fill! px-3! font-medium! text-ink!",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
