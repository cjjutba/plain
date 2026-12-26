import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "balloon", as: "body", d: "M8 1.5C10.9 1.5 12.75 3.4 12.75 6C12.75 8.6 10.6 11 8 11C5.4 11 3.25 8.6 3.25 6C3.25 3.4 5.1 1.5 8 1.5Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M6 6c0-1.1.7-1.9 1.75-2", cut: true },
  { part: "string", as: "line", d: "M8 11c-.9 1.25.9 2.1 0 3.75", stone: true },
]

/* It floats up. */
const motion: IconMotion = {
  balloon: nudge(0, -0.9),
  shine: nudge(0, -0.9),
  string: nudge(0, -0.9),
}

function BalloonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BalloonIcon }
