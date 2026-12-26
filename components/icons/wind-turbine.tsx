import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tower", as: "line", d: "M8 7.75V14.5M6 14.5h4" },
  { part: "blades", as: "line", d: "M8 4.75l0-4", stone: true },
  { part: "blades", as: "line", d: "M9.08 6.63l3.46 2", stone: true },
  { part: "blades", as: "line", d: "M6.92 6.63l-3.46 2", stone: true },
  { part: "hub", as: "body", d: "M9.25 6a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", joined: true, stone: true },
]

/* The blades turn. */
const motion: IconMotion = {
  tower: settle(0.1),
  blades: turn(120, "8px 6px"),
  hub: settle(0.1),
}

function WindTurbineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindTurbineIcon }
