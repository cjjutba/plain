import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "low", as: "body", d: "M6.25 12a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true },
  { part: "low", as: "line", d: "M5.7 10.5L14 3" },
  { part: "high", as: "line", d: "M5.7 5.5L14 13", over: true, stone: true },
  { part: "high", as: "body", d: "M6.25 4a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true },
]

/* The blades snip twice. */
const motion: IconMotion = {
  low: swing(-11, "9.1px 8.3px"),
  high: swing(11, "9.1px 8.3px"),
}

function ScissorsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScissorsIcon }
