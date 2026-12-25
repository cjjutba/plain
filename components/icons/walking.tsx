import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "dot", d: "M9.9 2.6a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
  { part: "body", as: "line", d: "M8.1 5.6v4.15l2.15 1.95.85 2.8M8 9.75L6.25 14.5M8.1 5.6L5.25 7.4v2.35M8.3 5.9l1.85 2h2.1" },
]

/* A step at a time. */
const motion: IconMotion = {
  head: nudge(0.6, -0.2),
  body: nudge(0.6, 0),
}

function WalkingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WalkingIcon }
