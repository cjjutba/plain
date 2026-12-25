import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.5 11.5l3-6c.25-.45.65-.45.9 0l2.5 5c.25.45.65.45.9 0l4.7-7" },
  { part: "head", as: "line", d: "M10.25 2.75h2.6c.65 0 1 .35 1 1v2.6", stone: true },
]

/* It goes this way and that. */
const motion: IconMotion = {
  mark: draw(),
  head: nudge(0.8, -0.8),
}

function ArrowZigzagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowZigzagIcon }
