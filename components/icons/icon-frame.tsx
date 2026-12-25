"use client"

import * as React from "react"

import type { IconDrawing, IconHandle, IconMotion, IconProps } from "@/components/icons/icon"
import { EASE_IN, EASE_OUT, SPRING } from "@/components/icons/icon-motion"
import { paintIcon } from "@/components/icons/icon-styles"

/*
 * The svg every Plain icon sits in, and the code that plays its motion. Import
 * it from icon.tsx, which has the curves and the types too.
 *
 * Motion runs on the browser's own animation API. It moves the parts marked
 * with data-part, plays once, and stays still when the visitor asks for less
 * motion. A play that has started always finishes, so leaving the button
 * early never snaps the icon back.
 */

/* The control the icon belongs to. The whole control sets it off. */
const TRIGGER =
  "[data-icon-trigger],button,a[href],label,summary,[role=button],[role^=menuitem],[role=option],[role=tab],[role=treeitem]"

/* One overshoot, for a browser that does not know linear(). An easing it cannot read would stop the whole play. */
const SPRING_OLD = "cubic-bezier(0.34, 1.56, 0.64, 1)"
const DURATION = 500

let springs: boolean | undefined
function curve(easing: unknown) {
  if (easing !== SPRING) return easing as string
  /* A test runner's page may have no CSS object at all. */
  springs ??= typeof CSS !== "undefined" && CSS.supports("animation-timing-function", SPRING)
  return springs ? SPRING : SPRING_OLD
}

/* The frames of a line that draws itself. A motion is plain data, so an icon can be a server component. */
function line(length: number, appeared: boolean): Keyframe[] {
  const strokeDasharray = `${length} ${length + 3}`
  /* Far enough that the round end of the line is gone too. */
  const gone = length + 1.5
  const drawn = [
    { strokeDasharray, strokeDashoffset: gone, easing: EASE_OUT },
    { strokeDasharray, strokeDashoffset: 0 },
  ]
  if (appeared) return drawn
  return [
    { strokeDasharray, strokeDashoffset: 0, easing: EASE_IN },
    { strokeDasharray, strokeDashoffset: -gone, offset: 0.3 },
    { ...drawn[0], offset: 0.3 },
    drawn[1],
  ]
}

function Icon({
  drawing,
  variant = "outline",
  motion,
  play = "hover",
  size = 16,
  strokeWidth = 1.5,
  ref,
  children,
  style,
  ...props
}: IconProps & {
  motion: IconMotion
  /** The shapes, painted in the style that is asked for. */
  drawing?: IconDrawing
  /** For an icon of your own that has only one style, in place of a drawing. */
  children?: React.ReactNode
}) {
  /* Letters and digits alone, so it can stand in a url(). */
  const id = `icon${React.useId().replace(/\W/g, "")}`
  const svg = React.useRef<SVGSVGElement>(null)
  const running = React.useRef<Animation[]>([])

  const start = React.useCallback(
    (appeared = false) => {
      if (!svg.current || running.current.some((a) => a.playState === "running")) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      running.current = Array.from(svg.current.querySelectorAll<SVGElement>("[data-part]")).flatMap((part) => {
        const move = motion[part.dataset.part!]
        if (!move) return []
        const { origin = "8px 8px", duration = DURATION, delay = 0, easing = "ease-in-out" } = move
        const frames = move.draw ? line(move.draw, appeared) : (move.frames ?? [])
        return part.animate(
          frames.map((frame) => ({ transformOrigin: origin, ...frame, easing: curve(frame.easing ?? easing) })),
          { duration, delay, fill: "backwards" }
        )
      })
    },
    [motion]
  )

  /* The element itself, so a Tooltip or a Popover can sit straight on an icon and measure it. */
  React.useImperativeHandle(ref as React.Ref<IconHandle>, () => Object.assign(svg.current!, { play: () => start() }), [start])

  /* Before the first paint, so a tick that draws itself in is never seen whole first. */
  React.useLayoutEffect(() => {
    if (play === "mount") start(true)
  }, [play, start])

  React.useEffect(() => {
    if (play === "none" || play === "mount" || !svg.current) return

    /* An icon with a tabindex of its own is a control too. */
    const control = svg.current.closest(TRIGGER) ?? (svg.current.hasAttribute("tabindex") ? svg.current : null)
    const trigger = control ?? svg.current
    const onFocus = () => trigger.matches(":focus-visible") && start()
    const go = () => start()
    if (play === "click") {
      trigger.addEventListener("click", go)
    } else {
      trigger.addEventListener("pointerenter", go)
      /* A browser makes an svg that listens for the focus a Tab stop, so only a control does. */
      control?.addEventListener("focus", onFocus)
    }
    return () => {
      trigger.removeEventListener("click", go)
      trigger.removeEventListener("pointerenter", go)
      trigger.removeEventListener("focus", onFocus)
    }
  }, [play, start])

  return (
    <svg
      ref={svg}
      data-slot="icon"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props["aria-label"] ? undefined : true}
      role={props["aria-label"] ? "img" : undefined}
      style={{ overflow: "visible", ...style }}
      {...props}
    >
      {drawing ? paintIcon(drawing, variant, Number(strokeWidth), id) : children}
    </svg>
  )
}

export { Icon }
