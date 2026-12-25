import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "tick", as: "line", d: "M5.25 8.25l2 2L11 6", cut: true, stone: true },
]

/* The ring takes a breath as the tick is drawn again. */
const motion: IconMotion = {
  ring: pop(0.93),
  tick: draw(),
}

function CircleCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleCheckIcon }
