import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.5 13.5v-4c0-2-1-3-3-3H2.25" },
  { part: "head", as: "line", d: "M5.5 10L2.45 6.95Q1.84 6.5 2.45 6.05L5.5 3", stone: true },
]

/* The arrow turns the corner. */
const motion: IconMotion = {
  line: shift(-0.8, 0),
  head: nudge(-1.3, 0, { delay: 50 }),
}

function CornerUpLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerUpLeftIcon }
