import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M3.25 1.5h9.5c1.09 0 1.75 .67 1.75 1.75v4.75c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-4.75c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "square", as: "line", d: "M5.75 7.5V4.75h4.5V7.5", cut: true },
  { part: "rim", as: "line", d: "M4 8.25h8", lined: true },
  { part: "rim", as: "line", d: "M4 9.75h8", filled: true },
  { part: "net", as: "line", d: "M4.75 8.5l1.25 6M11.25 8.5l-1.25 6M8 8.5v5.5M5.4 11.5h5.2", lined: true, stone: true },
  { part: "net", as: "line", d: "M5 10.5l1 4M11 10.5l-1 4M8 10.5v3.5", filled: true, stone: true },
]

/* The net swishes. */
const motion: IconMotion = {
  board: settle(0.2),
  square: settle(0.2),
  rim: settle(0.4),
  net: stretchY(1.1, "8px 8.5px"),
}

function BasketballHoopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BasketballHoopIcon }
