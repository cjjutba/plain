import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "line", d: "M6.25 1.5h3.5" },
  { part: "button", as: "line", d: "M8 1.5v2" },
  { part: "face", as: "body", d: "M13.5 9a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "hand", as: "line", d: "M8 9l2.25-2.25", cut: true, stone: true },
]

/* The button is pressed and the hand jumps. */
const motion: IconMotion = {
  button: settle(0.8),
  face: settle(0.3, { delay: 80 }),
  hand: turn(360, "8px 9px"),
}

function TimerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimerIcon }
