import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M5 6.75V5c0-1.9 1.1-3.25 3-3.25S11 3.1 11 5v1.75" },
  { part: "body", as: "body", d: "M5 6.75h6c1.5 0 2.5 1 2.5 2.5v.5c0 2.84-1.66 4.5-4.5 4.5h-2c-2.83 0-4.5-1.66-4.5-4.5v-.5c0-1.5 1-2.5 2.5-2.5Z" },
  { part: "hole", as: "dot", d: "M6.56 10.4a1.44 1.44 0 1 0 2.88 0a1.44 1.44 0 1 0 -2.87 0Z", cut: true, stone: true },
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
