import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "bars", as: "line", d: "M6.5 5.75v4.5M9.5 5.75v4.5", cut: true, stone: true },
]

/* The bars squeeze together. */
const motion: IconMotion = {
  ring: pop(0.95),
  bars: stretch(0.55),
}

function CirclePauseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CirclePauseIcon }
