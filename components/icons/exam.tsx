import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "a", as: "line", d: "M5 12l1.75-4.5L8.5 12M5.6 10.6h2.3", cut: true },
  { part: "mark", as: "line", d: "M10.6 8v2M9.6 9h2", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* Top marks. */
const motion: IconMotion = {
  page: settle(0.4),
  a: settle(0.4),
  mark: turn(90, "10.6px 9px"),
}

function ExamIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ExamIcon }
