import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.5 4.5l3.6 4c.45.5 1 .5 1.45.05l1.4-1.4c.45-.45 1-.45 1.45.05l4.7 4.9" },
  { part: "head", as: "line", d: "M10 12.5h3.5c.65 0 1-.35 1-1V8", stone: true },
]

/* The line is drawn again and the tip shoots down. */
const motion: IconMotion = {
  line: draw(),
  head: nudge(1.1, 1.1, { delay: 120 }),
}

function TrendingDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrendingDownIcon }
