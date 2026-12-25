import { Icon, draw, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "one", as: "line", d: "M5 5.75h6", cut: true },
  { part: "two", as: "line", d: "M5 8.75h3.5", cut: true, stone: true },
]

/* The bubble rocks on its tail as the words are written in again. */
const motion: IconMotion = {
  bubble: swing(-5, "3px 13.5px"),
  one: draw(),
  two: draw({ delay: 120 }),
}

function MessageTextIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageTextIcon }
