"use client"

import * as React from "react"

import type { IconDrawing, IconHandle, IconMotion, IconMove, IconProps } from "@/components/icons/icon"
import { EASE_IN, EASE_OUT, valueAt } from "@/components/icons/icon-motion"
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

const DURATION = 500

/* Longer than any line on the grid, for a browser that can't measure one. */
const LONGEST = 60

/* A little more than the line, or its round end would be cut off. */
const lengthOf = (part: SVGElement) => Math.ceil((part as SVGPathElement).getTotalLength?.() ?? LONGEST)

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

/* One frame for each time the screen is drawn, so the motion is the curve itself and never a line between a few points of it. */
const FRAME = 1000 / 60

/* How far a move is at each of its frames. */
function values({ curve = "act", duration = DURATION, lag = 0 }: IconMove): number[] {
  const all = duration + lag
  const count = Math.ceil(all / FRAME)
  return Array.from({ length: count + 1 }, (_, step) => {
    const time = (step / count) * all
    const own = valueAt(curve, time / duration)
    return lag ? valueAt(curve, (time - lag) / duration) - own : own
  })
}

/* The frames of a move. The point it turns on is part of the transform, so moves can stand on each other. */
const known = new WeakMap<IconMove, Keyframe[]>()
function follow(move: IconMove): Keyframe[] {
  /* A style may draw a part several times, in its masks. They share their frames. */
  const before = known.get(move)
  if (before) return before
  const { to = {}, origin = "8px 8px" } = move
  const [x, y] = origin.split(" ")
  const frames = values(move).map((value) => {
    const by = (amount = 0) => +(amount * value).toFixed(4)
    return {
      transform: `translate(${x}, ${y}) translate(${by(to.x)}px, ${by(to.y)}px) rotate(${by(to.rotate)}deg) skewX(${by(to.skew)}deg) scale(${1 + by(to.scaleX)}, ${1 + by(to.scaleY)}) translate(-${x}, -${y})`,
    }
  })
  known.set(move, frames)
  return frames
}

/* Whether a part gets larger or smaller as a whole, and not flatter. */
const grows = ({ to }: IconMove) => Boolean(to?.scaleX) && to!.scaleX === to!.scaleY

/* A part that grows keeps its line as thin as it was. One that shrinks away takes its line with it. */
const thin = (move: IconMove, width: number): Keyframe[] =>
  values(move).map((value) => ({ strokeWidth: `${(width / Math.max(0.7, 1 + move.to!.scaleX! * value)).toFixed(4)}px` }))

/* Moves every part of the svg that has a motion. */
function animate(svg: SVGSVGElement, motion: IconMotion, appeared: boolean) {
  const parts = Array.from(svg.querySelectorAll<SVGElement>("[data-part]")).flatMap((part) => {
    const moves = [motion[part.dataset.part!] ?? []].flat() as IconMove[]
    /* A class may set the line, so ask the browser. All are read before the first one moves, or each would be worked out again. */
    const width = part.getAttribute("stroke") !== "none" && moves.some(grows) ? Number.parseFloat(getComputedStyle(part).strokeWidth) : NaN
    return moves.map((move) => ({ part, move, width }))
  })
  return parts.flatMap(({ part, move, width }) => {
    const { origin = "8px 8px", duration = DURATION, delay = 0, easing = "ease-in-out" } = move
    if (move.to) {
      const timing = { duration: duration + (move.lag ?? 0), delay, fill: "backwards" } as const
      const played = part.animate(follow(move), { ...timing, composite: "add" })
      return grows(move) && width ? [played, part.animate(thin(move, width), timing)] : [played]
    }
    const frames = move.draw ? line(move.draw === true ? lengthOf(part) : move.draw, appeared) : (move.frames ?? [])
    return part.animate(
      frames.map((frame) => ({ transformOrigin: origin, ...frame, easing: frame.easing ?? easing })),
      { duration, delay, fill: "backwards" }
    )
  })
}

function Icon({
  drawing,
  variant = "outline",
  motion,
  play = "hover",
  size = 16,
  strokeWidth = 1,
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
  /* The width as a number, to work out how much a line covers. It may come with a unit, or be a variable. */
  const width = Number.parseFloat(String(strokeWidth))
  const svg = React.useRef<SVGSVGElement>(null)
  const running = React.useRef<Animation[]>([])

  const start = React.useCallback(
    (appeared = false) => {
      if (!svg.current || running.current.some((a) => a.playState === "running")) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      running.current = animate(svg.current, motion, appeared)
    },
    [motion]
  )

  /* The element itself, so a Tooltip or a Popover can sit straight on an icon and measure it. */
  React.useImperativeHandle(ref as React.Ref<IconHandle>, () => Object.assign(svg.current!, { play: () => start() }), [start])

  /*
   * Another style is made of other elements. A press that also turns an icon
   * solid has started a play on the old ones, so the new ones take it over
   * where it was.
   */
  React.useLayoutEffect(() => {
    const at = running.current.find((a) => a.playState === "running")?.currentTime
    if (at === undefined || !svg.current) return
    running.current.forEach((a) => a.cancel())
    running.current = animate(svg.current, motion, false)
    running.current.forEach((a) => (a.currentTime = at))
  }, [variant, motion])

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
      {drawing ? paintIcon(drawing, variant, Number.isNaN(width) ? 1 : width, id) : children}
    </svg>
  )
}

export { Icon }
