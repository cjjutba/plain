import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "in", as: "line", d: "M6.5 9.5l-3.6 3.6M2.5 10v2.5c0 .65.35 1 1 1H6" },
  { part: "out", as: "line", d: "M9.5 6.5l3.6-3.6M10 2.5h2.5c.65 0 1 .35 1 1V6", stone: true },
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
