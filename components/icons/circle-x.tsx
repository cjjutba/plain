import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "cross", as: "line", d: "M6 6l4 4M10 6l-4 4", cut: true, stone: true },
]

/* The cross makes a quarter turn that runs a little past and rocks back. */
const motion: IconMotion = {
  cross: turn(90),
  ring: pop(0.95),
}

function CircleXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleXIcon }
