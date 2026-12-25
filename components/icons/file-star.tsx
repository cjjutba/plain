import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "body", d: "M7.82 7.79C7.93 7.55 8.07 7.55 8.18 7.79L8.66 8.88C8.71 9 8.83 9.08 8.96 9.1L10.14 9.22C10.4 9.25 10.45 9.38 10.25 9.55L9.37 10.35C9.27 10.44 9.22 10.57 9.25 10.7L9.5 11.86C9.55 12.12 9.44 12.2 9.21 12.07L8.19 11.48C8.07 11.41 7.93 11.41 7.81 11.48L6.79 12.07C6.56 12.2 6.45 12.12 6.5 11.86L6.75 10.7C6.78 10.57 6.73 10.44 6.63 10.35L5.75 9.55C5.55 9.38 5.6 9.25 5.86 9.22L7.04 9.1C7.17 9.08 7.29 9 7.34 8.88Z", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* It is a favourite. */
const motion: IconMotion = {
  page: settle(0.4),
  mark: turn(72, "8px 10.1px"),
}

function FileStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileStarIcon }
