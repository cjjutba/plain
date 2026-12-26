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

/* The Escapes that a field in a dialog uses itself, so the dialog stayed open. */
const spared = new WeakSet<Event>()

/** Whether the dialog around it let this Escape go, and prevented it only to stay open. */
function wasSpared(event: Event) {
  return spared.has(event)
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
    const menu: Element | null | undefined = el?.closest("[role=menu]")
    if (!menu) return el
    /* aria-controls first: a menu you name yourself has another aria-labelledby, and it can be in the menu. */
    const button: Element | null =
      (menu.id ? document.querySelector(`[aria-controls="${CSS.escape(menu.id)}"]`) : null) ??
      document.getElementById(menu.getAttribute("aria-labelledby") ?? "")
    if (!button?.matches("[aria-haspopup]") || menu.contains(button)) return el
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

type OutsideEvent = CustomEvent<{ originalEvent: PointerEvent }> | CustomEvent<{ originalEvent: FocusEvent }>

type HostHandlers = {
  onEscapeKeyDown?: (event: KeyboardEvent) => void
  onInteractOutside?: (event: OutsideEvent) => void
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
 * that is not modal, it stays there. A press on an empty part of the page
 * leaves it nowhere, so the page does not jump to a button out of view. It
 * also stays in a dialog that this one opened as it closed: that would take it
 * back with the whole field selected, and the next key wipes what was typed.
 */
function usePortalHost(
  ref: React.Ref<HTMLDivElement> | undefined,
  { onEscapeKeyDown, onInteractOutside, onCloseAutoFocus }: HostHandlers
) {
  const [container, setContainer] = React.useState<HTMLElement | null>(null)
  const fromRef = React.useRef<Element | null>(null)
  const left = React.useRef(false)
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
      /*
       * After a press outside, the app can keep it open to ask first. A press or
       * a focus after that is a new step, so the first press no longer counts.
       * These run before the one of Radix that notes a press outside.
       */
      const page = node.ownerDocument
      const again = () => void (left.current = false)
      page.addEventListener("pointerdown", again, true)
      page.addEventListener("focusin", again, true)
      return () => {
        page.removeEventListener("pointerdown", again, true)
        page.removeEventListener("focusin", again, true)
        setContainer(null)
        done()
      }
    },
    [ref]
  )

  return {
    host,
    ref: attach,
    onInteractOutside(event: OutsideEvent) {
      onInteractOutside?.(event)
      /* A toast lies over everything, so pressing Undo on one is not leaving. */
      if ((event.target as Element).closest("[data-sonner-toaster]")) return event.preventDefault()
      /* A modal one switches off the page under it, so a press beside it only closes it. */
      left.current = !event.defaultPrevented && !(event.target as Element).closest("[data-slot$=-overlay]") && document.body.style.pointerEvents !== "none"
    },
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event)
      const now = document.activeElement
      const pressed = left.current
      left.current = false
      if (now?.parentElement?.closest("[role=dialog], [role=alertdialog]")) event.preventDefault()
      if (event.defaultPrevented || pressed || (now && now !== document.body)) return
      const back = wayBack(fromRef.current)
      if (!back) return
      event.preventDefault()
      back.focus({ preventScroll: true })
    },
    onEscapeKeyDown(event: KeyboardEvent) {
      left.current = false
      onEscapeKeyDown?.(event)
      if (Array.from(popups.current).some((popup) => popup.hasAttribute("data-open"))) event.preventDefault()
      /* A SearchField with text or a CodeEditor in it: Escape is for that first. One outside, that a popover hangs from, does not count. */
      if (!event.defaultPrevented && container?.contains(event.target as Node) && (event.target as Partial<Element>).closest?.("[data-escape]")) {
        event.preventDefault()
        spared.add(event)
      }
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

const FOCUSABLE = ["a[href]", "button", "input:not([type=hidden])", "select", "textarea", "summary", "iframe", "[contenteditable]", "[tabindex]"]
  .map((part) => `${part}:not(:disabled, [tabindex="-1"])`)
  .join()

/**
 * For the part of a dialog that scrolls. While it scrolls and holds nothing to
 * focus, it is a Tab stop itself, so the arrow keys reach the end of a long text.
 */
function useScrollStop(ref: React.Ref<HTMLDivElement> | undefined) {
  const box = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => box.current!, [])
  const [stop, setStop] = React.useState(false)

  React.useEffect(() => {
    const el = box.current!
    /* While it has the focus it stays a stop, or the focus would be lost. */
    const look = () => setStop((was) => (was && el === document.activeElement) || (el.scrollHeight > el.clientHeight && !el.querySelector(FOCUSABLE)))
    /* A frame later, so the focus of the opening goes to a control first, and a radio group has its Tab stop. */
    const first = requestAnimationFrame(look)
    const size = new ResizeObserver(look)
    const content = new MutationObserver(look)
    size.observe(el)
    content.observe(el, { childList: true, subtree: true, characterData: true, attributeFilter: ["tabindex", "disabled"] })
    el.addEventListener("load", look, true)
    el.addEventListener("blur", look)
    return () => {
      cancelAnimationFrame(first)
      el.removeEventListener("load", look, true)
      el.removeEventListener("blur", look)
      size.disconnect()
      content.disconnect()
    }
  }, [])

  return { ref: box, tabIndex: stop ? 0 : undefined }
}

export { PortalHost, usePortalContainer, usePortalHost, useScrollStop, wasSpared }
