"use client"

import * as React from "react"

type Host = {
  /** Where the focus was when it opened. */
  fromRef: React.RefObject<Element | null>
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

/* For each open element, what had the focus before it. A dialog that opens the next one and closes leaves its own behind. */
const openedFrom = new WeakMap<Element, Element | null>()

/** What has the focus now. For a row of a menu that is the button that opened the menu, because the row is about to go. */
function opener() {
  if (typeof document === "undefined") return null
  let el = document.activeElement
  for (;;) {
    const label: string | null | undefined = el?.closest("[role=menu]")?.getAttribute("aria-labelledby")
    const button = label ? document.getElementById(label) : null
    if (!button) return el
    el = button
  }
}

/** The element to go back to. When it is gone with the dialog it was in, what that dialog was opened from. */
function wayBack(from: Element | null) {
  const seen = new Set<Element>()
  let el = from
  while (el && !el.isConnected && !seen.has(el)) {
    seen.add(el)
    let around: Element | null = el
    while (around && !openedFrom.has(around)) around = around.parentElement
    el = (around && openedFrom.get(around)) ?? null
  }
  return el instanceof HTMLElement && el.isConnected && el !== document.body ? el : null
}

type HostHandlers = {
  onEscapeKeyDown?: (event: KeyboardEvent) => void
  onCloseAutoFocus?: (event: Event) => void
}

/*
 * An open dialog switches off clicks and scrolling everywhere outside its own
 * element. A Combobox or Autocomplete list is drawn at the end of the page, so
 * it would be switched off too. Dialog, AlertDialog, Sheet, Drawer
 * and Popover share their element through here, and the list goes inside it
 * instead.
 *
 * Escape closes one thing at a time: the dialog leaves the key alone while a
 * list is open on top of it.
 *
 * Closing gives the focus back to what had it. Radix does that only for a
 * dialog with a Trigger, and one that `open` controls often has none. When the
 * focus is somewhere else by then, such as a field pressed outside a dialog
 * that is not modal, it stays there.
 */
function usePortalHost(
  ref: React.Ref<HTMLDivElement> | undefined,
  { onEscapeKeyDown, onCloseAutoFocus }: HostHandlers
) {
  const [container, setContainer] = React.useState<HTMLElement | null>(null)
  const fromRef = React.useRef<Element | null>(null)
  const popups = React.useRef(new Set<HTMLElement>())
  const track = React.useCallback((popup: HTMLElement) => {
    const open = popups.current
    open.add(popup)
    return () => void open.delete(popup)
  }, [])
  const host = React.useMemo(() => ({ fromRef, container, track }), [container, track])

  /* Stable, so the element is not taken out and put back on every render. */
  const attach = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return
      setContainer(node)
      openedFrom.set(node, fromRef.current)
      const done = hand(ref, node)
      return () => {
        setContainer(null)
        done()
      }
    },
    [ref]
  )

  return {
    host,
    ref: attach,
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event)
      const now = document.activeElement
      if (event.defaultPrevented || (now && now !== document.body)) return
      const back = wayBack(fromRef.current)
      if (!back) return
      event.preventDefault()
      back.focus()
    },
    onEscapeKeyDown(event: KeyboardEvent) {
      onEscapeKeyDown?.(event)
      if (Array.from(popups.current).some((popup) => popup.hasAttribute("data-open"))) event.preventDefault()
    },
  }
}

/** Goes around what is in the element. */
function PortalHost({ value, children }: { value: Host; children?: React.ReactNode }) {
  /* Read while it renders for the first time. An autoFocus inside moves the focus right after that. */
  const [came] = React.useState(opener)
  const { fromRef } = value
  React.useLayoutEffect(() => {
    fromRef.current = came
  }, [fromRef, came])

  return <PortalContainerContext.Provider value={value}>{children}</PortalContainerContext.Provider>
}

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
