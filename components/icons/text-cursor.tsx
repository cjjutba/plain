import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letters", as: "line", d: "M1.75 11.5l2.5-7h.4l2.5 7M2.6 9.25h3.7" },
  { part: "cursor", as: "line", d: "M11.5 3.75v8.5M9.5 1.75c1.25 0 2 .75 2 2 0-1.25.75-2 2-2M9.5 14.25c1.25 0 2-.75 2-2 0 1.25.75 2 2 2", stone: true },
]

/* It blinks. */
const motion: IconMotion = {
  letters: settle(0.1),
  cursor: blink("11.5px 8px"),
}

function TextCursorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextCursorIcon }
