import { Icon, blink, nudge, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M4.5 5.75h4.5c1.86 0 3 1.14 3 3v2.25c0 1.86-1.14 3-3 3h-4.5c-1.86 0-3-1.14-3-3v-2.25c0-1.86 1.14-3 3-3Z", low: true },
  { part: "eyes", as: "line", d: "M5.25 9.1v1.5M8.25 9.1v1.5", cut: true },
  { part: "mark", as: "body", d: "M12.25 1.1C12.65 2.84 13.01 3.2 14.75 3.6C13.01 4 12.65 4.36 12.25 6.1C11.85 4.36 11.49 4 9.75 3.6C11.49 3.2 11.85 2.84 12.25 1.1Z", stone: true },
]

/* The agent is awake. */
const motion: IconMotion = {
  face: nudge(0, 0.8),
  eyes: [nudge(0, 0.8), blink("6.75px 9.85px")],
  mark: turn(90, "12.25px 3.6px"),
}

function BotSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BotSparkleIcon }
