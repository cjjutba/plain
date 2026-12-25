import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fin", as: "body", d: "M3 10.25C6 9 7.6 5 10.9 2.6c.4-.3.8-.05.7.45C11.1 5.6 11.6 8.3 13 10.25Z", low: true },
  { part: "water", as: "line", d: "M1.5 13c1.1-1.35 2.15-1.35 3.25 0s2.15 1.35 3.25 0 2.15-1.35 3.25 0 2.15 1.35 3.25 0", stone: true },
]

/* The fin cuts the water. */
const motion: IconMotion = {
  fin: nudge(-1, 0),
  water: nudge(0.8, 0),
}

function SharkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SharkIcon }
