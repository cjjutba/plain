import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "walls", as: "body", d: "M3.25 1.5h9.5c1.09 0 1.75 .67 1.75 1.75v9.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-9.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "rooms", as: "line", d: "M7.5 1.75v3M7.5 7.5v3M1.75 9.25h5.5M11 9.25h3.25", cut: true },
  { part: "door", as: "line", d: "M7.5 14.25V12.75c1.9 0 3.25-1.2 3.25-3.1", cut: true, joined: true, stone: true },
]

/* The door swings open. */
const motion: IconMotion = {
  walls: settle(0.2),
  rooms: settle(0.2),
  door: swing(-8, "7.5px 14px"),
}

function FloorPlanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FloorPlanIcon }
