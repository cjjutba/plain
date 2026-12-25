import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.9 4.3l2.85 3.2c.85.95 1.75 1 2.65.15l.2-.2c.9-.85 1.8-.8 2.6.15l3.2 3.8" },
  { part: "head", as: "line", d: "M13.9 7.4c-.35 1.6-.35 3.1 0 4.75-1.65-.3-3.15-.25-4.7.25", stone: true },
]

/* The line is drawn again and the tip shoots down. */
const motion: IconMotion = {
  line: draw(16),
  head: nudge(1.1, 1.1, { delay: 120 }),
}

function TrendingDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrendingDownIcon }
