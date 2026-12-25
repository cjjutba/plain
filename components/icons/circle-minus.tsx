import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M5.5 8h5", cut: true, stone: true },
]

/* The minus draws in and springs back. */
const motion: IconMotion = {
  ring: pop(0.94),
  mark: stretch(0.4),
}

function CircleMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleMinusIcon }
