import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "steam", as: "line", d: "M5 1.5c-.75.9.75 1.6 0 2.75M8 1.5c-.75.9.75 1.6 0 2.75M11 1.5c-.75.9.75 1.6 0 2.75", stone: true },
  { part: "bowl", as: "body", d: "M2.25 6.75h11.5c.5 0 .75.25.75.75a6.5 6.5 0 0 1-13 0c0-.5.25-.75.75-.75Z", low: true },
  { part: "shine", as: "line", d: "M4 9.5c.4.9 1 1.6 1.75 2.1", cut: true },
]

/* The steam rises from the bowl. */
const motion: IconMotion = {
  steam: nudge(0, -0.9),
  bowl: settle(0.4),
  shine: settle(0.4),
}

function SoupIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SoupIcon }
