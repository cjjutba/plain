import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "x", as: "line", d: "M2.5 5l6 8.5M8.5 5l-6 8.5" },
  { part: "two", as: "line", d: "M11 3.2c.15-.85.75-1.35 1.6-1.35.95 0 1.6.6 1.6 1.4 0 1.35-2.15 1.75-3.2 3.5h3.4", stone: true },
]

/* The small number hops up. */
const motion: IconMotion = {
  x: settle(0.3),
  two: nudge(0, -0.9),
}

function SuperscriptIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SuperscriptIcon }
