import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "body", d: "M14.5 7.75l-13 0l0-3c0-1.65 .85-2.5 2.5-2.5l8 0c1.65 0 2.5 .85 2.5 2.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M8 7.5l0-5", cut: true },
  { part: "mark", as: "line", d: "M8 14.5l0-4.25M10.15 12.4l-4.3 0", stone: true },
]

/* A row is added. */
const motion: IconMotion = {
  rest: settle(0.3),
  line: settle(0.3),
  mark: turn(90, "8px 12.4px"),
}

function RowInsertBottomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RowInsertBottomIcon }
