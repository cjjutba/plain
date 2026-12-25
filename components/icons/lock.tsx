import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.5 0V6.5", low: true },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z" },
  { part: "hole", as: "line", d: "M8 9.75v1.5", cut: true, stone: true },
]

/* It rattles and stays shut. */
const motion: IconMotion = {
  shackle: nudge(0, -0.9),
  body: jiggle(5),
  hole: jiggle(5),
}

function LockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockIcon }
