import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M8 1.5v7.25M11.25 5.75L8.45 8.55Q8 9.16 7.55 8.55L4.75 5.75" },
  { part: "dot", as: "dot", d: "M9.5 12.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
]

/* It goes in. */
const motion: IconMotion = {
  arrow: nudge(0, 1.2),
  dot: pop(1.25, "8px 12.75px"),
}

function StepIntoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StepIntoIcon }
