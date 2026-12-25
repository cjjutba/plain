import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "arrow", as: "line", d: "M11 8h-5.75", cut: true, stone: true },
  { part: "arrow", as: "line", d: "M7.25 10.25L5.45 8.45Q4.84 8 5.45 7.55L7.25 5.75", cut: true, stone: true },
]

/* The arrow darts inside its ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  arrow: nudge(-1.1, 0),
}

function CircleArrowLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleArrowLeftIcon }
