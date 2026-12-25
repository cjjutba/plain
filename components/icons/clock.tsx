import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "hands", as: "line", d: "M8 4.5V8l2.25 1.5", cut: true, stone: true },
]

/* The hands sweep once round, run a little past the hour and tick back. */
const motion: IconMotion = {
  hands: turn(360, "8px 8px", { duration: 750 }),
  ring: pop(0.96),
}

function ClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockIcon }
