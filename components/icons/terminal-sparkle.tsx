import { Icon, draw, nudge, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "prompt", as: "line", d: "M2 4.5L5.05 7.55Q5.5 8 5.05 8.45L2 11.5" },
  { part: "line", as: "line", d: "M7.5 12.5h6.5" },
  { part: "mark", as: "body", d: "M11 1.8C11.51 4.03 11.97 4.49 14.2 5C11.97 5.51 11.51 5.97 11 8.2C10.49 5.97 10.03 5.51 7.8 5C10.03 4.49 10.49 4.03 11 1.8Z", stone: true },
]

/* It runs the command. */
const motion: IconMotion = {
  prompt: nudge(0.9, 0),
  line: draw(),
  mark: turn(90, "11px 5px"),
}

function TerminalSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TerminalSparkleIcon }
