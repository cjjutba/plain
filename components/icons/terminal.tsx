import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "prompt", as: "line", d: "M3 3C4.12 4.61 5.43 6.03 7 7.25C5.43 8.47 4.12 9.89 3 11.5" },
  { part: "line", as: "line", d: "M8.75 12.5h4.75", stone: true },
]

/* The prompt nudges forward and the line is typed again. */
const motion: IconMotion = {
  prompt: nudge(1.2, 0),
  line: draw(6, { delay: 100 }),
}

function TerminalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TerminalIcon }
