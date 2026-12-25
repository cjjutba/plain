import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "waves", as: "line", d: "M2.25 7.5c3.75 0 6.25 2.5 6.25 6.25M2.25 2.75c6.5 0 11 4.5 11 11" },
  { part: "dot", as: "body", d: "M5 12.4a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
]

/* The signal spreads. */
const motion: IconMotion = {
  waves: nudge(0.6, -0.6),
  dot: pop(1.2, "3.6px 12.4px"),
}

function RssIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RssIcon }
