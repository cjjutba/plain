import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "net", as: "line", d: "M5 3v9.5M8 3v5.5M11 3v9.5M1.75 6h12.5M1.75 9.25h3.75M10.5 9.25h3.75", low: true },
  { part: "frame", as: "line", d: "M1.5 13.5V4.25c0-1.15.6-1.75 1.75-1.75h9.5c1.15 0 1.75.6 1.75 1.75v9.25" },
  { part: "ball", as: "body", d: "M10.15 12.1a2.15 2.15 0 1 1 -4.3 0a2.15 2.15 0 1 1 4.3 0Z", over: true, stone: true },
]

/* Goal! */
const motion: IconMotion = {
  net: nudge(0, -0.5),
  frame: settle(0.1),
  ball: nudge(0, -1.6),
}

function GoalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GoalIcon }
