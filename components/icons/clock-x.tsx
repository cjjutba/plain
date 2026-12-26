import { Icon, jiggle, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M14.45 7.2A6.5 6.5 0 1 0 8.8 14.45" },
  { part: "hands", as: "line", d: "M8 4.5V8l1.75 1.15" },
  { part: "mark", as: "line", d: "M10.75 10.75l3.5 3.5M14.25 10.75l-3.5 3.5", stone: true },
]

/* The time is up. */
const motion: IconMotion = {
  ring: settle(0.4),
  hands: twist(-55),
  mark: jiggle(10, "12.5px 12.5px"),
}

function ClockXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockXIcon }
