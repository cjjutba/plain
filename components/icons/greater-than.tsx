import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M4 3l8 4.55c.4.25.4.65 0 .9L4 13", stone: true },
]

/* It points on. */
const motion: IconMotion = {
  mark: nudge(1.1, 0),
}

function GreaterThanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GreaterThanIcon }
