import { Icon, blink, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "field", as: "body", d: "M4 3.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "arrow", as: "line", d: "M4.5 6.25L6.25 8 4.5 9.75", cut: true },
  { part: "mark", as: "line", d: "M8.25 9.75h3.25", cut: true, stone: true },
]

/* The cursor blinks. */
const motion: IconMotion = {
  field: settle(0.2),
  arrow: nudge(0.6, 0),
  mark: blink("9.9px 9.75px"),
}

function PromptIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PromptIcon }
