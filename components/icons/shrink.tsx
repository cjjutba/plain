import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "in", as: "line", d: "M6.6 13.6c-.35-1.45-.35-2.8 0-4.2-1.45.35-2.8.35-4.2 0M6.1 9.9l-3.7 3.7" },
  { part: "out", as: "line", d: "M9.4 2.4c.35 1.45.35 2.8 0 4.2 1.45-.35 2.8-.35 4.2 0M9.9 6.1l3.7-3.7", stone: true },
]

/* The corners pull apart, then pinch in. */
const motion: IconMotion = {
  in: nudge(1, -1),
  out: nudge(-1, 1),
}

function ShrinkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShrinkIcon }
