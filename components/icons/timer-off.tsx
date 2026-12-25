import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "line", d: "M6.25 1.5h3.5" },
  { part: "face", as: "body", d: "M13.5 9a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true },
  { part: "slash", as: "line", d: "M2 3l12 12", over: true, stone: true },
]

/* The timer is off. */
const motion: IconMotion = {
  button: settle(0.4),
  face: settle(0.4),
  slash: draw(),
}

function TimerOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimerOffIcon }
