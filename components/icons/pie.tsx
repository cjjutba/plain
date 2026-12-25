import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "crust", as: "body", d: "M2 7.75a6 4.75 0 0 1 12 0Z", low: true },
  { part: "slits", as: "line", d: "M8 4.6v1.4M5.6 5.4l.45 1.1M10.4 5.4l-.45 1.1", cut: true, stone: true },
  { part: "dish", as: "body", d: "M2.25 7.75h11.5c.6 0 .85.3.7.9l-.9 3.4c-.25.95-.8 1.45-1.75 1.45H4.2c-.95 0-1.5-.5-1.75-1.45l-.9-3.4c-.15-.6.1-.9.7-.9Z", over: true },
]

/* Fresh from the oven. */
const motion: IconMotion = {
  crust: nudge(0, -0.6),
  slits: nudge(0, -0.6),
  dish: settle(0.3),
}

function PieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PieIcon }
