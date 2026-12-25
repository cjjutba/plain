import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.5 8h11" },
  { part: "one", as: "dot", d: "M9 3.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "two", as: "dot", d: "M9 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* The dots jump apart. */
const motion: IconMotion = {
  line: stretch(0.7),
  one: nudge(0, -0.9),
  two: nudge(0, 0.9),
}

function DivideIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DivideIcon }
