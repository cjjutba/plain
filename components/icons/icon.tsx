import type * as React from "react"

import { Icon } from "@/components/icons/icon-frame"

import {
  EASE_IN,
  EASE_OUT,
  act,
  beat,
  blink,
  draw,
  drift,
  flip,
  fly,
  hold,
  hop,
  jiggle,
  lean,
  look,
  nudge,
  pop,
  scribble,
  settle,
  squash,
  stretch,
  stretchY,
  sway,
  swing,
  tip,
  trail,
  turn,
  twist,
  wave,
  type IconCurve,
} from "@/components/icons/icon-motion"

/*
 * What every Plain icon is made from: the frame, the moves and the types of a
 * drawing.
 *
 * Icons are drawn on a 16 grid with a line of 1, because 16px is the size the
 * kit shows them at. They take the text colour around them. An icon is drawn
 * once, and icon-styles.tsx paints that drawing in every style.
 *
 * This file has no "use client", so an icon in a server component gets the
 * moves and the values below. From a client file it would get a reference.
 */

/** The styles it is drawn in. */
type IconVariant = "outline" | "solid" | "duotone" | "tonal" | "glass" | "accent"

type IconShape = {
  /** The name its motion uses. Shapes with one name move together. */
  part?: string
  /** A body is closed and can be filled. A line never is. A dot always is. */
  as: "body" | "line" | "dot"
  d: string
  /** For a body whose line is open: the shape that is filled. */
  fill?: string
  /** It lies on a body, so a filled body has a hole there. */
  cut?: boolean
  /** It lies over what comes before it, which keeps clear of it. */
  over?: boolean
  /** Lines run into it. In another colour they stop at its edge, with no gap. Of two joined shapes the later one is in front. */
  joined?: boolean
  /** A detail that goes all the way through, so there is a hole in every filled style. */
  through?: boolean
  /** It steps back in the styles with two tones, behind the rest. */
  low?: boolean
  /** Only in the filled styles: solid, tonal and glass. */
  filled?: boolean
  /** Only in the styles with lines: outline, duotone and accent. */
  lined?: boolean
  /** The small part that carries the meaning, and the accent colour. Every icon has one. */
  stone?: boolean
}

/** The shapes of an icon, from back to front. */
type IconDrawing = readonly IconShape[]

type IconPlay = "hover" | "click" | "mount" | "none"

/** Where a part goes. Lengths are in units of the grid, angles in degrees, and 0.1 of a scale is a tenth larger. */
type IconPose = { x?: number; y?: number; rotate?: number; skew?: number; scaleX?: number; scaleY?: number }

type IconMove = {
  /** The furthest pose, and the curve that takes the part there and home. */
  to?: IconPose
  curve?: IconCurve
  /** It is dragged along: how many milliseconds it is behind the part that carries it. */
  lag?: number
  /** What the part does. It starts and ends at rest. Lengths are in grid units, so they scale with the icon. */
  frames?: Keyframe[]
  /**
   * For a line, in place of frames. The line is wiped away from its start and
   * drawn again in one movement. The browser measures it, so true is enough. A
   * number is a length on the grid of your own.
   * An icon that has just appeared has nothing to wipe, so it is only drawn.
   */
  draw?: number | true
  /** The point it turns or scales around, on the 16 grid. */
  origin?: string
  duration?: number
  delay?: number
  /** The curve between two frames. A frame can name its own. */
  easing?: string
}

/** One move for each part, or a list. The first of a list carries the ones after it, the way an arm carries a hand. */
type IconMotion = Record<string, IconMove | readonly IconMove[]>

/** The svg element, with one method more: play() runs the motion. */
type IconHandle = SVGSVGElement & { play: () => void }

type IconProps = Omit<React.ComponentProps<"svg">, "ref" | "children"> & {
  /** Outline for most places. Solid for the selected item. The others are for larger icons. */
  variant?: IconVariant
  /** When it moves. "none" leaves it to `ref.current.play()`. */
  play?: IconPlay
  /** Any CSS length. A size class wins over it. */
  size?: number | string
  ref?: React.Ref<IconHandle> | React.Ref<SVGSVGElement>
}

/* For an icon of your own that is drawn as children: the look of a filled part. */
const SOLID = { fill: "currentColor", stroke: "none", fillRule: "evenodd" } as const

export { Icon, SOLID }
export { EASE_IN, EASE_OUT }
export { act, beat, blink, draw, drift, flip, fly, hold, hop, jiggle, lean, look, nudge, pop, scribble, settle, squash, stretch, stretchY, sway, swing, tip, trail, turn, twist, wave }
export type { IconCurve, IconPose, IconDrawing, IconShape, IconProps, IconMotion, IconMove, IconHandle, IconPlay, IconVariant }
