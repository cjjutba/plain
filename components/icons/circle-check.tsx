import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "tick", as: "line", d: "M5.1 8.5c.9.45 1.5 1.1 1.9 2 .7-2 1.95-3.6 3.9-4.9", cut: true, stone: true },
]

/* The ring takes a breath as the tick is drawn again. */
const motion: IconMotion = {
  ring: pop(0.93),
  tick: draw(10),
}

function CircleCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleCheckIcon }
