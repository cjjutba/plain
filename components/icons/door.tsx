import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "body", d: "M5.5 1.5h5c1.35 0 2 .65 2 2v11h-9v-11c0-1.35.65-2 2-2Z", low: true, joined: true },
  { part: "floor", as: "line", d: "M1.5 14.5h13" },
  { part: "handle", as: "line", d: "M9.9 7.75v1.25", cut: true, stone: true },
]

/* It knocks, and the handle turns. */
const motion: IconMotion = {
  door: settle(0.3),
  floor: settle(0.1),
  handle: swing(30, "9.9px 7.75px"),
}

function DoorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DoorIcon }
