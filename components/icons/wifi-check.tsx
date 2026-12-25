import { Icon, draw, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 6.25c3.7-3.65 9.3-3.65 13 0", low: true },
  { part: "inner", as: "line", d: "M4 9.1c1.35-1.3 3.05-1.85 4.7-1.6", low: true },
  { part: "dot", as: "dot", d: "M7.75 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "mark", as: "line", d: "M10.2 12.26l1.42 1.42 2.78 -3.15", stone: true },
]

/* It is connected. */
const motion: IconMotion = {
  outer: nudge(0, -0.7, { delay: 120 }),
  inner: nudge(0, -0.7, { delay: 60 }),
  dot: hop(0.8, "6.75px 13.25px"),
  mark: draw(),
}

function WifiCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiCheckIcon }
