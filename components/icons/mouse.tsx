import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mouse", as: "body", d: "M8 1.5h0c2.52 0 4.5 1.98 4.5 4.5v4c0 2.52-1.98 4.5-4.5 4.5h0c-2.52 0-4.5-1.98-4.5-4.5v-4c0-2.52 1.98-4.5 4.5-4.5Z", low: true },
  { part: "wheel", as: "line", d: "M8 4.5V6.5", cut: true, stone: true },
]

/* The wheel rolls. */
const motion: IconMotion = {
  mouse: settle(0.4),
  wheel: nudge(0, 1.3),
}

function MouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MouseIcon }
