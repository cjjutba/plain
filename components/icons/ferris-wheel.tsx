import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M8 6.75L5 14.5M8 6.75l3 7.75M3.5 14.5h9" },
  { part: "wheel", as: "line", d: "M12.75 6.75a4.75 4.75 0 1 1 -9.5 0a4.75 4.75 0 1 1 9.5 0Z", over: true },
  { part: "spokes", as: "line", d: "M8 2.25v9M3.5 6.75h9" },
  { part: "cabins", as: "dot", d: "M9.4 2a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
  { part: "cabins", as: "dot", d: "M14.15 6.75a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
  { part: "cabins", as: "dot", d: "M9.4 11.5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
  { part: "cabins", as: "dot", d: "M4.65 6.75a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
]

/* The wheel turns. */
const motion: IconMotion = {
  legs: settle(0.1),
  wheel: turn(90, "8px 6.75px"),
  spokes: turn(90, "8px 6.75px"),
  cabins: turn(90, "8px 6.75px"),
}

function FerrisWheelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FerrisWheelIcon }
