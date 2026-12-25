import { Icon, settle, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M14.45 7.2A6.5 6.5 0 1 0 8.8 14.45" },
  { part: "hands", as: "line", d: "M8 4.5V8l1.75 1.15" },
  { part: "mark", as: "line", d: "M11 10.5v3.75M13.75 10.5v3.75", stone: true },
]

/* The clock stops. */
const motion: IconMotion = {
  ring: settle(0.4),
  hands: turn(360),
  mark: stretchY(0.6, "12.4px 12.4px"),
}

function ClockPauseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockPauseIcon }
