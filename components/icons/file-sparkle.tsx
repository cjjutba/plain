import { Icon, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "body", d: "M8 6.85C8.48 8.94 8.91 9.37 11 9.85C8.91 10.33 8.48 10.76 8 12.85C7.52 10.76 7.09 10.33 5 9.85C7.09 9.37 7.52 8.94 8 6.85Z", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* A page writes itself. */
const motion: IconMotion = {
  page: settle(0.4),
  mark: [pop(0.8, "8px 9.85px"), turn(90, "8px 9.85px")],
}

function FileSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileSparkleIcon }
