import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "line", d: "M13.9 9.25A6 6 0 1 1 6.75 2.1" },
  { part: "slice", as: "line", d: "M9.5 2.2a6 6 0 0 1 4.3 4.3", stone: true },
  { part: "hub", as: "line", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z" },
]

/* The ring turns once. */
const motion: IconMotion = {
  rest: turn(360),
  slice: turn(360),
  hub: pop(0.9),
}

function DonutChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DonutChartIcon }
