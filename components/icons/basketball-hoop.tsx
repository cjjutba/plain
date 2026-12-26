import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M3.25 1.5h9.5c1.09 0 1.75.67 1.75 1.75v3.75c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-3.75c0-1.08.67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "square", as: "line", d: "M5.75 6.5V4.25h4.5V6.5", cut: true },
  { part: "net", as: "line", d: "M4.75 8.85l1.1 5.65M11.25 8.85l-1.1 5.65M8 8.85v5.65M5.3 11.5h5.4", stone: true },
]

/* The net swishes. */
const motion: IconMotion = {
  board: settle(0.2),
  square: settle(0.2),
  net: stretchY(1.12, "8px 8.75px"),
}

function BasketballHoopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BasketballHoopIcon }
