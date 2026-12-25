import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M2.5 7.4a5.5 5.9 0 0 1 11 0c0 .7-.35 1.1-1 1.1h-9c-.65 0-1-.4-1-1.1Z", low: true },
  { part: "eyes", as: "line", d: "M6.25 5.6v.4M9.75 5.6v.4", cut: true },
  { part: "arms", as: "line", d: "M4.75 10.25c-.9 1.1.9 2.1 0 3.4M8 10.25c-.9 1.3.9 2.9 0 4.25M11.25 10.25c-.9 1.1.9 2.1 0 3.4", stone: true },
]

/* It floats up. */
const motion: IconMotion = {
  bell: nudge(0, -0.9),
  eyes: nudge(0, -0.9),
  arms: stretchY(0.8, "8px 9px"),
}

function JellyfishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JellyfishIcon }
