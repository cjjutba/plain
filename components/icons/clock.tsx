import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "hands", as: "line", d: "M8 4.4v3.2c0 .4.15.7.5.9l2 1.25", cut: true, stone: true },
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
