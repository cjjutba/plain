import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.5 4.5h5M4 4.5v7" },
  { part: "mark", as: "line", d: "M8.75 11.5v-7l2.85 4.25 2.9-4.25v7", stone: true },
]

/* It is marked. */
const motion: IconMotion = {
  one: nudge(0, -0.7),
  mark: nudge(0, -0.7, { delay: 70 }),
}

function TrademarkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrademarkIcon }
