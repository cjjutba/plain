import type * as React from "react"

import { Icon } from "@/components/icons/icon-frame"

/*
 * What every Plain icon is made from: the frame, the curves and the look of a
 * solid part.
 *
 * Icons are drawn on a 16 grid with a 1.5 line, because 16px is the size the
 * kit shows them at. They take the text colour around them.
 *
 * This file has no "use client", so an icon in a server component gets the
 * values below. From a client file it would get a reference, and a solid part
 * would lose its fill.
 */

/** The styles it is drawn in. */
type IconVariant = "outline" | "solid"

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
  variant?: IconVariant
  /** When it moves. "none" leaves it to `ref.current.play()`. */
  play?: IconPlay
  /** Any CSS length. A size class wins over it. */
  size?: number | string
  ref?: React.Ref<IconHandle> | React.Ref<SVGSVGElement>
}

/* Quick start, soft landing. The same curve as --motion-out. */
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)"
/* Slow start, for a wind up or a fall. */
const EASE_IN = "cubic-bezier(0.5, 0, 0.9, 0.5)"
/* Slow at both ends, for a swing or a full turn. The same curve as --motion-in-out. */
const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)"
/* A spring. It passes its mark by a sixth, comes back and settles. */
const SPRING =
  "linear(0, 0.049, 0.172, 0.337, 0.517, 0.691, 0.844, 0.969, 1.061, 1.122, 1.154, 1.163, 1.154, 1.134, 1.107, 1.077, 1.049, 1.024, 1.004, 0.989, 0.98, 0.975, 0.973, 0.975, 0.978, 0.983, 0.988, 0.992, 0.996, 0.999, 1.002, 1.003, 1)"

/* A solid part is a filled shape with no line, so a see-through text colour never doubles up. */
const SOLID = { fill: "currentColor", stroke: "none", fillRule: "evenodd" } as const

export { Icon, SOLID, EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING }
export type { IconProps, IconMotion, IconMove, IconHandle, IconPlay, IconVariant }
