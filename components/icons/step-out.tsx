import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M8 9V1.75M4.75 4.85L7.55 2.05Q8 1.44 8.45 2.05L11.25 4.85" },
  { part: "dot", as: "dot", d: "M9.5 12.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
]

/* It comes back out. */
const motion: IconMotion = {
  arrow: nudge(0, -1),
  dot: pop(1.25, "8px 12.75px"),
}

function StepOutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StepOutIcon }
