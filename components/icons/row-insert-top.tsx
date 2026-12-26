import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "body", d: "M1.5 8.25l13 0l0 3c0 1.65-.85 2.5-2.5 2.5l-8 0c-1.65 0-2.5-.85-2.5-2.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M8 8.5l0 5", cut: true },
  { part: "mark", as: "line", d: "M8 1.5l0 4.25M5.85 3.6l4.3 0", stone: true },
]

/* A row is added. */
const motion: IconMotion = {
  rest: settle(0.3),
  line: settle(0.3),
  mark: turn(90, "8px 3.6px"),
}

function RowInsertTopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RowInsertTopIcon }
