import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "roof", as: "body", d: "M7.1 2.2c.6-.55 1.2-.55 1.8 0l5 4.6c.55.5.35 1.2-.45 1.2H2.55c-.8 0-1-.7-.45-1.2Z", stone: true },
  { part: "walls", as: "body", d: "M3.75 8h8.5v3.75h-8.5Z", low: true },
  { part: "door", as: "line", d: "M8 9.5v2", cut: true },
  { part: "legs", as: "line", d: "M4.25 11.75v3M11.75 11.75v3M2.5 11.75h11" },
]

/* A cool breeze. */
const motion: IconMotion = {
  roof: nudge(0, -0.6),
  walls: settle(0.1),
  door: settle(0.1),
  legs: settle(0.1),
}

function StiltHouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StiltHouseIcon }
