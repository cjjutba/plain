import { Icon, nudge, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.75 4.5L1.7 7.5Q1.3 8 1.7 8.5L4.75 11.5", low: true },
  { part: "right", as: "line", d: "M11.25 4.5l3.05 3Q14.7 8 14.3 8.5l-3.05 3", low: true },
  { part: "mark", as: "body", d: "M8 4.9C8.5 7.06 8.94 7.5 11.1 8C8.94 8.5 8.5 8.94 8 11.1C7.5 8.94 7.06 8.5 4.9 8C7.06 7.5 7.5 7.06 8 4.9Z", stone: true },
]

/* It writes the code. */
const motion: IconMotion = {
  left: nudge(-0.5, 0),
  right: nudge(0.5, 0),
  mark: turn(90),
}

function CodeSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CodeSparkleIcon }
