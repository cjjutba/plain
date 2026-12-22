"use client"

import * as React from "react"

type Host = {
  /** The open dialog's own element. Null for a moment while it mounts. */
  container: HTMLElement | null
  /** Notes a list that is open on top of it. Answers how to forget it. */
  track: (popup: HTMLElement) => () => void
}

const PortalContainerContext = React.createContext<Host | null>(null)

/* Gives `ref` the element too, and answers what to run when the element goes. */
function hand<T>(ref: React.Ref<T> | undefined, node: T) {
  if (typeof ref === "function") return ref(node) ?? (() => void ref(null))
  if (ref) ref.current = node
  return () => {
    if (ref) ref.current = null
  }
}

type HostHandlers = {
  onEscapeKeyDown?: (event: KeyboardEvent) => void
  onOpenAutoFocus?: (event: Event) => void
  onCloseAutoFocus?: (event: Event) => void
}

/*
 * An open dialog switches off clicks and scrolling everywhere outside its own
 * element. A Combobox or Autocomplete list is drawn at the end of the page, so
 * it would be switched off too. Dialog, AlertDialog, Sheet and Drawer share
 * their element through here, and the list goes inside it instead.
 *
 * Escape closes one thing at a time: the dialog leaves the key alone while a
 * list is open on top of it.
 *
 * Closing gives the focus back to what had it. Radix does that only for a
 * dialog with a Trigger, and one that `open` controls often has none.
 */
function usePortalHost(
  ref: React.Ref<HTMLDivElement> | undefined,
  { onEscapeKeyDown, onOpenAutoFocus, onCloseAutoFocus }: HostHandlers
) {
  const [container, setContainer] = React.useState<HTMLElement | null>(null)
  const popups = React.useRef(new Set<HTMLElement>())
  const track = React.useCallback((popup: HTMLElement) => {
    const open = popups.current
    open.add(popup)
    return () => void open.delete(popup)
  }, [])
  const host = React.useMemo(() => ({ container, track }), [container, track])

  /* Stable, so the element is not taken out and put back on every render. */
  const attach = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return
      setContainer(node)
      const done = hand(ref, node)
      return () => {
        setContainer(null)
        done()
      }
    },
    [ref]
  )

  const from = React.useRef<Element | null>(null)

  return {
    host,
    ref: attach,
    onOpenAutoFocus(event: Event) {
      /* The focus has not moved yet. */
      from.current = document.activeElement
      onOpenAutoFocus?.(event)
    },
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event)
      const back = from.current
      from.current = null
      /* A menu item that opened it is gone by now, so the Trigger gets it, if there is one. */
      if (event.defaultPrevented || !(back instanceof HTMLElement) || back === document.body || !back.isConnected) return
      event.preventDefault()
      back.focus()
    },
    onEscapeKeyDown(event: KeyboardEvent) {
      onEscapeKeyDown?.(event)
      if (Array.from(popups.current).some((popup) => popup.hasAttribute("data-open"))) event.preventDefault()
    },
  }
}

const PortalHost = PortalContainerContext.Provider

/** For a list: where to draw it, and a ref for its popup so the dialog knows it is there. */
function usePortalContainer(ref: React.Ref<HTMLDivElement> | undefined) {
  const host = React.useContext(PortalContainerContext)
  const track = host?.track

  const popupRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return
      const done = hand(ref, node)
      const forget = track?.(node)
      return () => {
        forget?.()
        done()
      }
    },
    [track, ref]
  )

  /* Undefined is the end of the page. Null waits for the dialog to mount. */
  return { inside: !!host, container: host ? host.container : undefined, popupRef }
}

export { PortalHost, usePortalContainer, usePortalHost }
