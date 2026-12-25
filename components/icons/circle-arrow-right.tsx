import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "arrow", as: "line", d: "M5 8h5.75", cut: true, stone: true },
  { part: "arrow", as: "line", d: "M8.75 5.75L10.55 7.55Q11.16 8 10.55 8.45L8.75 10.25", cut: true, stone: true },
]

/* The arrow darts inside its ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  arrow: nudge(1.1, 0),
}

function CircleArrowRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleArrowRightIcon }
