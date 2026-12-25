import { Icon, hop, pop, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M11.4 13.55A6.5 6.5 0 1 1 13.9 5.25" },
  { part: "hands", as: "line", d: "M8 4.5V8l2 1.25" },
  { part: "mark", as: "line", d: "M14 8.25v2.5", stone: true },
  { part: "mark", as: "dot", d: "M14.75 13.25a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", stone: true },
]

/* The hands tick on and the mark jumps. */
const motion: IconMotion = {
  ring: pop(0.95),
  hands: twist(24),
  mark: hop(1.1, "14px 14px"),
}

function ClockAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockAlertIcon }
