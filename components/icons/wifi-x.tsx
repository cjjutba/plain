import { Icon, hop, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 6.25c3.7-3.65 9.3-3.65 13 0", low: true },
  { part: "inner", as: "line", d: "M4 9.1c1.35-1.3 3.05-1.85 4.7-1.6", low: true },
  { part: "dot", as: "dot", d: "M7.75 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "mark", as: "line", d: "M10.5 10l3.5 3.5M14 10l-3.5 3.5", stone: true },
]

/* There is no connection. */
const motion: IconMotion = {
  outer: nudge(0, -0.7, { delay: 120 }),
  inner: nudge(0, -0.7, { delay: 60 }),
  dot: hop(0.8, "6.75px 13.25px"),
  mark: pop(0.6, "12.25px 11.75px"),
}

function WifiXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiXIcon }
