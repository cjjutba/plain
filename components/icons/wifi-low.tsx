import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "inner", as: "line", d: "M5.25 9.4c1.6-1.45 3.9-1.45 5.5 0", low: true },
  { part: "dot", as: "dot", d: "M9 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* Only a little gets through. */
const motion: IconMotion = {
  inner: nudge(0, -0.7),
  dot: hop(0.8, "8px 13.25px"),
}

function WifiLowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiLowIcon }
