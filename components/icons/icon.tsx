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
 * early never snaps the icon back.
 */

type IconPlay = "hover" | "click" | "mount" | "none"

type IconMotion = Record<
  string,
  {
    /** What the part does. Lengths are in grid units, so they scale with the icon. */
    frames: Keyframe[]
    /** The point it turns or scales around, on the 16 grid. */
    origin?: string
    duration?: number
    delay?: number
    easing?: string
  }
>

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
const DURATION = 400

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

  const start = React.useCallback(() => {
    if (!svg.current || running.current.some((a) => a.playState === "running")) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    running.current = Array.from(svg.current.querySelectorAll<SVGElement>("[data-part]")).flatMap((part) => {
      const move = motion[part.dataset.part!]
      if (!move) return []
      const { frames, origin = "8px 8px", duration = DURATION, delay = 0, easing = "ease-in-out" } = move
      return part.animate(
        frames.map((frame) => ({ easing, transformOrigin: origin, ...frame })),
        { duration, delay, fill: "backwards" }
      )
    })
  }, [motion])

  /* The element itself, so a Tooltip or a Popover can sit straight on an icon and measure it. */
  React.useImperativeHandle(ref as React.Ref<IconHandle>, () => Object.assign(svg.current!, { play: start }), [start])

  React.useEffect(() => {
    if (play === "none" || !svg.current) return
    if (play === "mount") return start()

    /* An icon with a tabindex of its own is a control too. */
    const control = svg.current.closest(TRIGGER) ?? (svg.current.hasAttribute("tabindex") ? svg.current : null)
    const trigger = control ?? svg.current
    const onFocus = () => trigger.matches(":focus-visible") && start()
    if (play === "click") {
      trigger.addEventListener("click", start)
    } else {
      trigger.addEventListener("pointerenter", start)
      /* A browser makes an svg that listens for the focus a Tab stop, so only a control does. */
      control?.addEventListener("focus", onFocus)
    }
    return () => {
      trigger.removeEventListener("click", start)
      trigger.removeEventListener("pointerenter", start)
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

export { Icon, SOLID, EASE_OUT }
export type { IconProps, IconMotion, IconHandle, IconPlay }
