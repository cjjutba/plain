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

/**
 * For a long list: it starts with its first `size` rows, and draws the next ones when what `end` is on comes into
 * view, or on `more`. A screen reader reads every row that is drawn, which is not so for a row with
 * content-visibility. The browser's find gets them all.
 */
export function useParts(total: number, size = 60) {
  const [count, setCount] = React.useState(size)
  const [whole, setWhole] = React.useState(false)
  useFindInPage(
    () => setWhole(true),
    () => setWhole(false)
  )
  const drawn = whole ? total : Math.min(count, total)
  const more = React.useCallback(() => setCount((n) => n + size), [size])
  const end = React.useCallback(
    (node: HTMLElement | null) => {
      if (!node || typeof IntersectionObserver === "undefined") return
      /* The margin counts from the box that scrolls, not from the window. */
      let root = node.parentElement
      while (root && !/auto|scroll/.test(getComputedStyle(root).overflowY)) root = root.parentElement
      const seen = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && more(), { root, rootMargin: "0px 0px 800px" })
      seen.observe(node)
      return () => seen.disconnect()
    },
    /* A new watch after each part, or a mark that stays in view would not be reported again. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [more, drawn]
  )
  return { drawn, end, more }
}
