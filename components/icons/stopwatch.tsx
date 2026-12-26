import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "line", d: "M6.5 1.5h3M8 1.5v2M12.6 3.4l1 1" },
  { part: "face", as: "body", d: "M13.5 9a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "ticks", as: "line", d: "M8 5.75v.1M11.25 9h.1M8 12.15v.1M4.65 9h.1", cut: true },
  { part: "mark", as: "line", d: "M8 9l1.5-1.5", cut: true, stone: true },
]

/* It runs. */
const motion: IconMotion = {
  button: settle(0.6),
  face: settle(0.2),
  ticks: settle(0.2),
  mark: turn(360, "8px 9px"),
}

function StopwatchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StopwatchIcon }
