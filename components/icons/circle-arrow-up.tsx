import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "arrow", as: "line", d: "M8 11v-5.75", cut: true, stone: true },
  { part: "arrow", as: "line", d: "M5.75 7.25L7.55 5.45Q8 4.84 8.45 5.45L10.25 7.25", cut: true, stone: true },
]

/* The arrow darts inside its ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  arrow: nudge(0, -1.1),
}

function CircleArrowUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleArrowUpIcon }
