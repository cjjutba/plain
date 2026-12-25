import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M8 5.5v5M5.5 8h5", cut: true, stone: true },
]

/* The plus makes a half turn in its ring. */
const motion: IconMotion = {
  ring: pop(0.94),
  mark: turn(180),
}

function CirclePlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CirclePlusIcon }
