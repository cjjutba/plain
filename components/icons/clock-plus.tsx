import { Icon, pop, turn, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M14.45 7.2A6.5 6.5 0 1 0 8.8 14.45" },
  { part: "hands", as: "line", d: "M8 4.5V8l1.75 1.15" },
  { part: "mark", as: "line", d: "M12.25 10.25v4M10.25 12.25h4", stone: true },
]

/* The hands wind back and tick on while the plus turns. */
const motion: IconMotion = {
  ring: pop(0.97),
  hands: twist(-55),
  mark: turn(90, "12.25px 12.25px"),
}

function ClockPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockPlusIcon }
