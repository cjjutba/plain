import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5H8.4c.1 2.7 1.6 4.4 4.1 4.75.8.1 1.4.1 2-.1v3.6c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-5.5C1.5 3.4 2.4 2.5 4.25 2.5Z", low: true, joined: true },
  { part: "hill", as: "line", d: "M2.1 11.5l2.65-2.75c.6-.65 1.3-.65 1.9 0l4.35 4.3", cut: true },
  { part: "mark", as: "body", d: "M12.5 1.15C12.92 2.96 13.29 3.33 15.1 3.75C13.29 4.17 12.92 4.54 12.5 6.35C12.08 4.54 11.71 4.17 9.9 3.75C11.71 3.33 12.08 2.96 12.5 1.15Z", stone: true },
]

/* A picture appears. */
const motion: IconMotion = {
  frame: settle(0.3),
  hill: settle(0.5),
  mark: turn(90, "12.5px 3.75px"),
}

function ImageSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImageSparkleIcon }
