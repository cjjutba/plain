import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 6.25c3.7-3.65 9.3-3.65 13 0" },
  { part: "inner", as: "line", d: "M4 9.1c2.3-2.2 5.7-2.2 8 0" },
  { part: "dot", as: "dot", d: "M9 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* The signal climbs from the dot to the outer line. */
const motion: IconMotion = {
  dot: hop(1, "8px 13.75px"),
  inner: nudge(0, -0.9, { delay: 80 }),
  outer: nudge(0, -0.9, { delay: 210 }),
}

function WifiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiIcon }
