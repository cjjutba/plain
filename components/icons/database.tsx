import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tub", as: "body", d: "M2.5 4v8c0 1.45 2.2 2.5 5.5 2.5s5.5-1.05 5.5-2.5V4C13.5 2.55 11.3 1.5 8 1.5S2.5 2.55 2.5 4Z", low: true, joined: true },
  { part: "band", as: "line", d: "M2.5 8c0 1.45 2.2 2.5 5.5 2.5s5.5-1.05 5.5-2.5", cut: true, through: true, stone: true },
  { part: "lid", as: "line", d: "M2.5 4c0 1.45 2.2 2.5 5.5 2.5s5.5-1.05 5.5-2.5", lined: true },
  { part: "lid", as: "body", d: "M8 1.5C4.7 1.5 2.5 2.55 2.5 4S4.7 6.5 8 6.5 13.5 5.45 13.5 4 11.3 1.5 8 1.5Z", over: true, filled: true },
]

/* The lid lifts off the stack, the middle follows, and both drop back. */
const motion: IconMotion = {
  lid: nudge(0, 1),
  band: nudge(0, 0.8, { delay: 60 }),
  tub: stretchY(0.92, "8px 14.25px"),
}

function DatabaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DatabaseIcon }
