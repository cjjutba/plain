import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "dot", d: "M13.6 6.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", stone: true },
  { part: "body", as: "line", d: "M3 10L6.75 7.6 5.25 4.5l4-1.5M6.75 7.6l3 2.6" },
  { part: "water", as: "line", d: "M1.5 13c1.1-1.35 2.15-1.35 3.25 0s2.15 1.35 3.25 0 2.15-1.35 3.25 0 2.15 1.35 3.25 0" },
]

/* The arm reaches out. */
const motion: IconMotion = {
  head: nudge(0.7, 0),
  body: nudge(0.7, 0),
  water: nudge(-0.8, 0),
}

function SwimmerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SwimmerIcon }
