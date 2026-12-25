import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "cross", as: "line", d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5", cut: true, stone: true },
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
