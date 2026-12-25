import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "body", d: "M10.5 8a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", low: true },
  { part: "moon", as: "body", d: "M14.5 8a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", over: true, stone: true },
]

/* The moon moves in front. */
const motion: IconMotion = {
  sun: settle(0.2),
  moon: nudge(-1.3, 0),
}

function EclipseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EclipseIcon }
