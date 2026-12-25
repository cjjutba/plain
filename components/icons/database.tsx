import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tub", as: "body", d: "M2.5 4.1v7.2c0 1.85 2.1 2.95 5.5 2.95s5.5-1.1 5.5-2.95V4.1c0-1.45-2.1-2.35-5.5-2.35S2.5 2.65 2.5 4.1Z" },
  { part: "lid", as: "line", d: "M2.5 4.4c.3 1.35 2.4 2.1 5.5 2.1s5.2-.75 5.5-2.1", cut: true },
  { part: "band", as: "line", d: "M5.4 10.4c.8.2 1.65.3 2.6.3", cut: true, stone: true },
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
