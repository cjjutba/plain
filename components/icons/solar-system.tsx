import { Icon, beat, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "dot", d: "M9.4 8a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
  { part: "orbit", as: "line", d: "M11.9 8a3.9 3.9 0 1 1 -7.8 0a3.9 3.9 0 1 1 7.8 0Z" },
  { part: "far", as: "line", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z" },
  { part: "near", as: "dot", d: "M6.35 10.75a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", over: true },
  { part: "away", as: "dot", d: "M14 3.4a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", over: true },
]

/* The planets go round. */
const motion: IconMotion = {
  sun: beat(),
  orbit: settle(0.1),
  far: settle(0.1),
  near: turn(360),
  away: turn(360),
}

function SolarSystemIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SolarSystemIcon }
