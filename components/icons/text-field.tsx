import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "field", as: "body", d: "M3.25 4.5h9.5c1.09 0 1.75 .67 1.75 1.75v3.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-3.5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "caret", as: "line", d: "M4.75 6.75v2.5", cut: true, stone: true },
  { part: "text", as: "line", d: "M7.25 8h4", cut: true },
]

/* The cursor blinks. */
const motion: IconMotion = {
  field: settle(0.2),
  caret: blink("4.75px 8px"),
  text: settle(0.2),
}

function TextFieldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextFieldIcon }
