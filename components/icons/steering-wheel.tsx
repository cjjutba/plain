import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wheel", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "hub", as: "body", d: "M9.75 8.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, joined: true, stone: true },
  { part: "spokes", as: "line", d: "M1.75 7.25c1.35-.6 2.8-.75 4.75.6M14.25 7.25c-1.35-.6-2.8-.75-4.75.6M8 10.75v3.5", cut: true },
]

/* It steers left, then right. */
const motion: IconMotion = {
  wheel: swing(30),
  hub: swing(30),
  spokes: swing(30),
}

function SteeringWheelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SteeringWheelIcon }
