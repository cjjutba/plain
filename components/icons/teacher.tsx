import { Icon, draw, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "line", d: "M7.25 2.5h4.5c1.85 0 2.75.9 2.75 2.75v3.5c0 1.85-.9 2.75-2.75 2.75H11", low: true },
  { part: "mark", as: "line", d: "M9.75 5.25h2M9.75 8h2", stone: true },
  { part: "head", as: "body", d: "M7 6.25a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z" },
  { part: "body", as: "body", d: "M4.75 10.25C7 10.25 8.25 11.4 8.25 13.1C8.25 14.05 7.8 14.5 6.9 14.5L4.75 14.5L2.6 14.5C1.7 14.5 1.25 14.05 1.25 13.1C1.25 11.4 2.5 10.25 4.75 10.25Z" },
]

/* The teacher explains. */
const motion: IconMotion = {
  board: settle(0.2),
  mark: draw(),
  head: hop(0.7, "4.75px 8.5px"),
  body: settle(0.3),
}

function TeacherIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TeacherIcon }
