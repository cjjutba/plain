import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "in", as: "line", d: "M6.1 9.9l-3.6 3.6M6.5 13v-2.5c0-.65-.35-1-1-1H3" },
  { part: "out", as: "line", d: "M9.9 6.1l3.6-3.6M9.5 3v2.5c0 .65.35 1 1 1H13", stone: true },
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
