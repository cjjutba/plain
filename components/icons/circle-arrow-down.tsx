import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "arrow", as: "line", d: "M8 5v5.75", cut: true, stone: true },
  { part: "arrow", as: "line", d: "M10.25 8.75L8.45 10.55Q8 11.16 7.55 10.55L5.75 8.75", cut: true, stone: true },
]

/* The arrow darts inside its ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  arrow: nudge(0, 1.1),
}

function CircleArrowDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleArrowDownIcon }
