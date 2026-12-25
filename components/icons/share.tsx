import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M5.6 7l4.7-2.4M5.6 9l4.7 2.4" },
  { part: "sender", as: "dot", d: "M1.65 8a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z" },
  { part: "top", as: "dot", d: "M10.25 3.75a1.85 1.85 0 1 0 3.7 0a1.85 1.85 0 1 0 -3.7 0Z", stone: true },
  { part: "bottom", as: "dot", d: "M10.25 12.25a1.85 1.85 0 1 0 3.7 0a1.85 1.85 0 1 0 -3.7 0Z", stone: true },
]

/* What was shared moves out to the others, and the sender kicks back. */
const motion: IconMotion = {
  sender: nudge(-0.7, 0),
  top: nudge(0.9, -0.6),
  bottom: nudge(0.9, 0.6, { delay: 60 }),
}

function ShareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShareIcon }
