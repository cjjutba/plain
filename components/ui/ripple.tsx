"use client"

import * as React from "react"

type Drop = { id: number; x: number; y: number; size: number }

/*
 * A ring of the text colour that spreads from where the pointer went down
 * and fades as it grows. It listens on its parent, so put it inside the
 * element it belongs to. That element needs `position: relative` and
 * `overflow: hidden`; Button sets both when you pass `ripple`.
 *
 * The keyboard makes no ripple, and neither does anyone who asks for less
 * motion.
 */
function Ripple() {
  const host = React.useRef<HTMLSpanElement>(null)
  const [drops, setDrops] = React.useState<Drop[]>([])

  React.useEffect(() => {
    const el = host.current?.parentElement
    if (!el) return
    let next = 0
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const box = el.getBoundingClientRect()
      /* The pressed button is scaled, so map the pointer back to its real size. */
      const k = box.width ? el.offsetWidth / box.width : 1
      const size = Math.max(el.offsetWidth, el.offsetHeight) * 2
      const drop = { id: next++, x: (event.clientX - box.left) * k, y: (event.clientY - box.top) * k, size }
      setDrops((all) => [...all, drop])
    }
    el.addEventListener("pointerdown", down)
    return () => el.removeEventListener("pointerdown", down)
  }, [])

  return (
    <span
      ref={host}
      aria-hidden
      data-slot="ripple"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="absolute rounded-full bg-current animate-out fade-out-0 fill-mode-[forwards] duration-800 ease-plain"
          style={{
            left: drop.x - drop.size / 2,
            top: drop.y - drop.size / 2,
            width: drop.size,
            height: drop.size,
            opacity: 0.22,
            transform: "scale(0.05)",
          }}
          onAnimationEnd={() => setDrops((all) => all.filter((d) => d.id !== drop.id))}
        />
      ))}
    </span>
  )
}

export { Ripple }
