import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "body", d: "M8 4.35C8.46 6.37 8.88 6.79 10.9 7.25C8.88 7.71 8.46 8.13 8 10.15C7.54 8.13 7.12 7.71 5.1 7.25C7.12 6.79 7.54 6.37 8 4.35Z", cut: true, stone: true },
]

/* It has an idea. */
const motion: IconMotion = {
  bubble: settle(0.4),
  mark: turn(90, "8px 7.25px"),
}

function MessageSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageSparkleIcon }
