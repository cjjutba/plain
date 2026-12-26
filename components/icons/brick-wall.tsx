import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wall", as: "body", d: "M3.25 2.5h9.5c1.09 0 1.75 .67 1.75 1.75v7.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-7.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "rows", as: "line", d: "M1.75 6.15h12.5M1.75 9.85h12.5", cut: true, joined: true },
  { part: "joints", as: "line", d: "M8 2.75V6M5 6.4v3.25M11 6.4v3.25M8 10.1v3.15", cut: true, stone: true },
]

/* The bricks settle. */
const motion: IconMotion = {
  wall: settle(0.4),
  rows: settle(0.3),
  joints: settle(0.6),
}

function BrickWallIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BrickWallIcon }
