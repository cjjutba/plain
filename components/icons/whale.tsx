import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "jet", as: "line", d: "M5.25 3.75V2.5M5.25 2.5C5.25 1.7 4.6 1.4 3.75 1.4M5.25 2.5c0-.8.65-1.1 1.5-1.1", stone: true },
  { part: "whale", as: "body", d: "M1.5 8.75c0-2.1 1.45-3.25 3.75-3.25 3 0 3.75 3.25 5.5 3.25.95 0 1.25-.7 1.25-1.75-1.4 0-2.1-.65-2.1-2 1.35-.1 2.15.3 2.6 1.1.45-.8 1.1-1.2 2-1.1 0 1.25-.45 1.9-1.25 2 .75 5.1-1.5 7-6 7H6c-3 0-4.5-1.75-4.5-5.25Z", low: true },
  { part: "eye", as: "line", d: "M4.4 9h.1", cut: true },
  { part: "belly", as: "line", d: "M3.6 11.65c1.5.35 3 .2 4.4-.4", cut: true },
]

/* It blows a jet of water. */
const motion: IconMotion = {
  jet: nudge(0, -0.8),
  whale: swing(4),
  eye: swing(4),
  belly: swing(4),
}

function WhaleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WhaleIcon }
