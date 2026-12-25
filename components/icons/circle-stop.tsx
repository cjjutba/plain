import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "stop", as: "body", d: "M6.85 5.75h2.3c.68 0 1.1 .42 1.1 1.1v2.3c0 .68-.42 1.1-1.1 1.1h-2.3c-.68 0-1.1-.42-1.1-1.1v-2.3c0-.68 .42-1.1 1.1-1.1Z", cut: true, stone: true },
]

/* The square is pressed in. */
const motion: IconMotion = {
  ring: pop(0.95),
  stop: pop(0.75),
}

function CircleStopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleStopIcon }
