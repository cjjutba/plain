import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "body", d: "M8.25 14.5l0-13l3 0c1.65 0 2.5 .85 2.5 2.5l0 8c0 1.65-.85 2.5-2.5 2.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M8.5 8l5 0", cut: true },
  { part: "mark", as: "line", d: "M1.5 8l4.25 0M3.6 10.15l0-4.3", stone: true },
]

/* A column is added. */
const motion: IconMotion = {
  rest: settle(0.3),
  line: settle(0.3),
  mark: turn(90, "3.6px 8px"),
}

function ColumnInsertLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ColumnInsertLeftIcon }
