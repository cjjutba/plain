import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M4 8h2M10 8h2M5 6.35L3.4 8 5 9.65M11 6.35L12.6 8 11 9.65", stone: true },
  { part: "line", as: "line", d: "M8 2.75v10.5" },
]

/* One cell becomes two. */
const motion: IconMotion = {
  frame: settle(0.2),
  line: settle(0.2),
  mark: stretch(1.1),
}

function CellsSplitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CellsSplitIcon }
