import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "body", d: "M7.75 1.5l0 13l-3 0c-1.65 0-2.5-.85-2.5-2.5l0-8c0-1.65 .85-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M7.5 8l-5 0", cut: true },
  { part: "mark", as: "line", d: "M14.5 8l-4.25 0M12.4 5.85l0 4.3", stone: true },
]

/* A column is added. */
const motion: IconMotion = {
  rest: settle(0.3),
  line: settle(0.3),
  mark: turn(90, "12.4px 8px"),
}

function ColumnInsertRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ColumnInsertRightIcon }
