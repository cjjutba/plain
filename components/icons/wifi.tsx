import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 6.3c3.9-3.7 9.1-3.7 13 0" },
  { part: "inner", as: "line", d: "M4.2 9.3c2.3-2 5.3-2 7.6 0" },
  { part: "dot", as: "dot", d: "M6.65 12.4a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0Z", stone: true },
]

/* The signal climbs from the dot to the outer line. */
const motion: IconMotion = {
  dot: hop(1, "8px 13.75px"),
  inner: nudge(0, -0.9, { delay: 80 }),
  outer: nudge(0, -0.9, { delay: 160 }),
}

function WifiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiIcon }
