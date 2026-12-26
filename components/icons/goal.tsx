import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "net", as: "line", d: "M4.6 3v10.5M8 3v5.5M11.4 3v10.5M1.75 5.75h12.5M1.75 8.5h12.5", low: true },
  { part: "frame", as: "line", d: "M1.5 13.5V4.25c0-1.15.6-1.75 1.75-1.75h9.5c1.15 0 1.75.6 1.75 1.75v9.25", joined: true },
  { part: "ball", as: "body", d: "M9.9 12.1a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", over: true, stone: true },
]

/* Goal! */
const motion: IconMotion = {
  frame: settle(0.1),
  net: settle(0.4, { delay: 160 }),
  ball: hop(1.6, "8px 14px"),
}

function GoalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GoalIcon }
