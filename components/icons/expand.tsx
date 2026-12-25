import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "in", as: "line", d: "M2.5 9.4c.35 1.45.35 2.7 0 4.1 1.45-.35 2.7-.35 4.1 0M3 13l3.6-3.6" },
  { part: "out", as: "line", d: "M13.5 6.6c-.35-1.45-.35-2.7 0-4.1-1.45.35-2.7.35-4.1 0M13 3L9.4 6.6", stone: true },
]

/* The corners pinch in, then pull away from each other. */
const motion: IconMotion = {
  in: nudge(-1.1, 1.1),
  out: nudge(1.1, -1.1),
}

function ExpandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ExpandIcon }
