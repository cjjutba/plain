import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.25 5.5h8a4 4 0 0 1 0 8H6.5" },
  { part: "head", as: "line", d: "M5.5 9L2.45 5.95Q1.84 5.5 2.45 5.05L5.5 2", stone: true },
]

/* It winds forward and takes a step back round the bend. */
const motion: IconMotion = {
  line: nudge(-1.1, 0),
  head: nudge(-1.5, 0),
}

function UndoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UndoIcon }
