"use client"

import * as React from "react"

/* A mouse drags after this many pixels. A finger holds for this many milliseconds first, so a swipe still scrolls. */
const FAR = 5
const HOLD = 250

type Handlers = {
  /** The drag begins: the pointer went far enough, or the finger was held long enough. */
  onStart?: () => void
  /** Where the pointer is. Asked on every frame, also when it rests, so you can scroll at an edge. */
  onMove: (x: number, y: number) => void
  /** It is over. `kept` is false after Escape, or when the browser took the pointer away. */
  onEnd: (kept: boolean) => void
}

/**
 * Dragging with a mouse, a pen or a finger. Call what it gives you from
 * onPointerDown. Escape lets go without a change, and letting go is not a
 * click on what is under the pointer.
 */
export function useDrag() {
  const cancel = React.useRef<(() => void) | null>(null)
  /* What you hold can leave the page while you hold it. */
  React.useEffect(() => () => cancel.current?.(), [])
  return React.useCallback((press: React.PointerEvent, handlers: Handlers) => {
    if (press.button === 0) cancel.current = startDrag(press, handlers)
  }, [])
}

function startDrag(press: React.PointerEvent, { onStart, onMove, onEnd }: Handlers) {
  const { clientX: x0, clientY: y0, pointerId } = press
  const touch = press.pointerType === "touch"
  /*
   * Touch events go to the element the finger came down on, for as long as it
   * is down. React may take that element out when what you hold changes column
   * or day. From then on they no longer reach the window, only the element
   * itself. So the finger is followed there: a touchmove nobody stops lets the
   * browser scroll, and it then takes the pointer away.
   */
  const pressed = press.target as Element
  let at = { x: x0, y: y0 }
  let held = false
  let over = false
  let frame = 0
  const listening = new AbortController()

  const tick = () => {
    onMove(at.x, at.y)
    frame = requestAnimationFrame(tick)
  }
  const begin = () => {
    held = true
    onStart?.()
    tick()
  }
  const hold = touch ? setTimeout(begin, HOLD) : undefined

  function finish(kept: boolean) {
    if (over) return
    over = true
    clearTimeout(hold)
    cancelAnimationFrame(frame)
    listening.abort()
    if (!held) return
    if (kept) {
      swallowClick()
      onMove(at.x, at.y)
    }
    onEnd(kept)
  }

  function follow(x: number, y: number) {
    at = { x, y }
    if (held || Math.hypot(x - x0, y - y0) < FAR) return
    /* A finger that moves before the hold is over is a swipe. */
    if (touch) finish(false)
    else begin()
  }

  const { signal } = listening
  const mine = (then: (event: PointerEvent) => void) => (event: PointerEvent) => {
    if (event.pointerId === pointerId) then(event)
  }
  window.addEventListener("pointermove", mine((e) => follow(e.clientX, e.clientY)), { signal })
  window.addEventListener(
    "pointerup",
    mine((e) => {
      at = { x: e.clientX, y: e.clientY }
      finish(true)
    }),
    { signal }
  )
  window.addEventListener("pointercancel", mine(() => finish(false)), { signal })
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || !held) return
      event.preventDefault()
      event.stopPropagation()
      window.addEventListener("pointerup", swallowClick, { once: true })
      finish(false)
    },
    { signal, capture: true }
  )
  /* No long press menu while a finger holds something. */
  window.addEventListener("contextmenu", (event) => held && event.preventDefault(), { signal })

  if (touch) {
    const finger = (event: Event) => (event as TouchEvent).targetTouches?.[0]
    pressed.addEventListener(
      "touchmove",
      (event) => {
        if (held) event.preventDefault()
        const now = finger(event)
        if (now) follow(now.clientX, now.clientY)
      },
      { signal, passive: false }
    )
    /* These come after pointerup and pointercancel, and do something only where those did not come. */
    pressed.addEventListener("touchend", (event) => !finger(event) && finish(true), { signal })
    pressed.addEventListener("touchcancel", () => finish(false), { signal })
  }
  return () => finish(false)
}

/** The click that follows is the end of the drag. */
function swallowClick() {
  const stop = (event: Event) => {
    event.preventDefault()
    event.stopPropagation()
  }
  window.addEventListener("click", stop, { capture: true, once: true })
  setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0)
}
