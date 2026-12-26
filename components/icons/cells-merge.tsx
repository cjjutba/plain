import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M3.75 8h2.5M9.75 8h2.5M5 6.5L6.5 8 5 9.5M11 6.5L9.5 8 11 9.5", stone: true },
  { part: "line", as: "line", d: "M8 2.75v2M8 11.25v2" },
]

/* Two cells become one. */
const motion: IconMotion = {
  frame: settle(0.2),
  mark: stretch(0.85),
  line: settle(0.2),
}

function CellsMergeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CellsMergeIcon }
