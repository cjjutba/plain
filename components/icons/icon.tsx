"use client"

import * as React from "react"

/*
 * The frame every Plain icon sits in, and the code that plays its motion.
 *
 * Icons are drawn on a 16 grid with a 1.5 line, because 16px is the size the
 * kit shows them at. They take the text colour around them.
 *
 * Motion runs on the browser's own animation API. It moves the parts marked
 * with data-part, plays once, and stays still when the visitor asks for less
 * motion. A play that has started always finishes, so leaving the button
 * early never snaps the icon back. A part can sit inside a <g> that is a part
 * too, so the whole thing moves while its details do something of their own.
 */

type IconPlay = "hover" | "click" | "mount" | "none"

type IconMove = {
  /** What the part does. It starts and ends at rest. Lengths are in grid units, so they scale with the icon. */
  frames?: Keyframe[]
  /**
   * For a line, in place of frames: how long it is on the grid, rounded up.
   * The line is wiped away from its start and drawn again in one movement.
   * An icon that has just appeared has nothing to wipe, so it is only drawn.
   */
  draw?: number
  /** The point it turns or scales around, on the 16 grid. */
  origin?: string
  duration?: number
  delay?: number
  /** The curve between two frames. A frame can name its own. */
  easing?: string
}

type IconMotion = Record<string, IconMove>

/** The svg element, with one method more: play() runs the motion. */
type IconHandle = SVGSVGElement & { play: () => void }

type IconProps = Omit<React.ComponentProps<"svg">, "ref" | "children"> & {
  /** Outline for most places. Solid for the selected item. */
  variant?: "outline" | "solid"
  /** When it moves. "none" leaves it to `ref.current.play()`. */
  play?: IconPlay
  /** Any CSS length. A size class wins over it. */
  size?: number | string
  ref?: React.Ref<IconHandle> | React.Ref<SVGSVGElement>
}

/* The control the icon belongs to. The whole control sets it off. */
const TRIGGER =
  "[data-icon-trigger],button,a[href],label,summary,[role=button],[role^=menuitem],[role=option],[role=tab],[role=treeitem]"

/* Quick start, soft landing. The same curve as --motion-out. */
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)"
/* Slow start, for a wind up or a fall. */
const EASE_IN = "cubic-bezier(0.5, 0, 0.9, 0.5)"
/* Slow at both ends, for a swing or a full turn. The same curve as --motion-in-out. */
const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)"
/* A spring. It passes its mark by a sixth, comes back and settles. */
const SPRING =
  "linear(0, 0.049, 0.172, 0.337, 0.517, 0.691, 0.844, 0.969, 1.061, 1.122, 1.154, 1.163, 1.154, 1.134, 1.107, 1.077, 1.049, 1.024, 1.004, 0.989, 0.98, 0.975, 0.973, 0.975, 0.978, 0.983, 0.988, 0.992, 0.996, 0.999, 1.002, 1.003, 1)"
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
  motion,
  play = "hover",
  size = 16,
  /* Past 20px the same line looks heavy, so it thins a little. */
  strokeWidth = typeof size === "number" && size >= 20 ? 1.25 : 1.5,
  ref,
  children,
  style,
  ...props
}: Omit<IconProps, "variant"> & { motion: IconMotion; children: React.ReactNode }) {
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
      {children}
    </svg>
  )
}

/* A solid part is a filled shape with no line, so a see-through text colour never doubles up. */
const SOLID = { fill: "currentColor", stroke: "none", fillRule: "evenodd" } as const

export { Icon, SOLID, EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING }
export type { IconProps, IconMotion, IconMove, IconHandle, IconPlay }
