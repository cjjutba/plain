import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "up", as: "line", d: "M4.75 2.75l2.8 2.8c.35.35.55.35.9 0l2.8-2.8" },
  { part: "down", as: "line", d: "M4.75 13.25l2.8-2.8c.35-.35.55-.35.9 0l2.8 2.8", stone: true },
]

/* They move together. */
const motion: IconMotion = {
  up: nudge(0, 0.9),
  down: nudge(0, -0.9),
}

function ChevronsDownUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsDownUpIcon }
