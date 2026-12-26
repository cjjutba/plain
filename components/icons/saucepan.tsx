import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "steam", as: "line", d: "M4 2.25c-.75.95.75 1.75 0 3M7.5 2.25c-.75.95.75 1.75 0 3", stone: true },
  { part: "handle", as: "line", d: "M10.25 8.6l4.25-1.35" },
  { part: "pan", as: "body", d: "M1.75 7.75h8.5v1.75c0 2.65-1.35 4-4 4h-.75c-2.65 0-4-1.35-4-4V8c0-.15.1-.25.25-.25Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M4 9.75c.1.8.45 1.25 1.1 1.45", cut: true },
]

/* A flick of the pan. */
const motion: IconMotion = {
  steam: nudge(0, -0.9),
  handle: swing(-9, "14.5px 7px"),
  pan: swing(-9, "14.5px 7px"),
  shine: swing(-9, "14.5px 7px"),
}

function SaucepanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SaucepanIcon }
