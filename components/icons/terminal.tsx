import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "prompt", as: "line", d: "M2.5 3.5L6.05 7.05Q6.66 7.5 6.05 7.95L2.5 11.5" },
  { part: "line", as: "line", d: "M8.5 12.5h5", stone: true },
]

/* The prompt nudges forward and the line is typed again. */
const motion: IconMotion = {
  prompt: nudge(1.2, 0),
  line: draw({ delay: 100 }),
}

function TerminalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TerminalIcon }
