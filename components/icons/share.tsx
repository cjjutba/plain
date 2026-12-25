import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M5.75 7l4.5-2.5M5.75 9l4.5 2.5", low: true },
  { part: "sender", as: "body", d: "M6 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "top", as: "body", d: "M14 3.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "bottom", as: "body", d: "M14 12.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
]

/* What was shared moves out to the others, and the sender kicks back. */
const motion: IconMotion = {
  sender: nudge(-0.7, 0),
  top: nudge(0.9, -0.6),
  bottom: nudge(0.9, 0.6, { delay: 60 }),
  lines: pop(0.94),
}

function ShareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShareIcon }
