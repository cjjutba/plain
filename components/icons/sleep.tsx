import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "big", as: "line", d: "M2 6.5h6L2 14h6.25" },
  { part: "small", as: "line", d: "M10.25 2h3.75l-3.75 4.75H14", stone: true },
]

/* The letters float up. */
const motion: IconMotion = {
  big: nudge(0.5, -0.8),
  small: nudge(0.5, -0.8, { delay: 90 }),
}

function SleepIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SleepIcon }
