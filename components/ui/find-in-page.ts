"use client"

import * as React from "react"

/*
 * A long list that draws only the rows near the window hides the others from the
 * browser's own find. The keys that open it reach the page first, so the list can
 * draw every row then, and go back to a few after it.
 */

/** Calls `onOpen` before the browser's find opens, and `onClose` at the next key or press in the page. */
export function useFindInPage(onOpen: () => void, onClose?: () => void) {
  const calls = React.useRef({ onOpen, onClose })
  React.useEffect(() => {
    calls.current = { onOpen, onClose }
  })
  React.useEffect(() => {
    let finding = false
    const close = () => {
      if (finding) calls.current.onClose?.()
      finding = false
    }
    const key = (event: KeyboardEvent) => {
      const command = event.ctrlKey || event.metaKey
      /* The code is for a keyboard with other letters. A page with a search of its own on this key prevents the event. */
      const opens = event.key === "F3" || (command && !event.altKey && !event.shiftKey && (event.key.toLowerCase() === "f" || event.code === "KeyF"))
      if (opens && !event.defaultPrevented) {
        finding = true
        calls.current.onOpen()
      } else if (!command && !["Control", "Meta", "Shift", "Alt", "Escape"].includes(event.key)) close()
    }
    window.addEventListener("keydown", key)
    window.addEventListener("pointerdown", close)
    return () => {
      window.removeEventListener("keydown", key)
      window.removeEventListener("pointerdown", close)
    }
  }, [])
}
