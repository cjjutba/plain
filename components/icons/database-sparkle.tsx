import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "data", as: "body", d: "M8 1.5c3.4 0 5.5 1 5.5 2.5v8c0 1.5-2.1 2.5-5.5 2.5S2.5 13.5 2.5 12V4C2.5 2.5 4.6 1.5 8 1.5Z", low: true, joined: true },
  { part: "top", as: "line", d: "M2.75 4.5C3.4 5.75 5.35 6.5 8 6.5s4.6-.75 5.25-2", cut: true },
  { part: "mark", as: "body", d: "M8 7.8C8.42 9.61 8.79 9.98 10.6 10.4C8.79 10.82 8.42 11.19 8 13C7.58 11.19 7.21 10.82 5.4 10.4C7.21 9.98 7.58 9.61 8 7.8Z", cut: true, stone: true },
]

/* Ask your data. */
const motion: IconMotion = {
  data: settle(0.4),
  top: settle(0.4),
  mark: turn(90, "8px 10.4px"),
}

function DatabaseSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DatabaseSparkleIcon }
