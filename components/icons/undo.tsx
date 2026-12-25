import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M6.1 13.6h3.5c2.9 0 4.5-1.6 4.5-4.3S12.5 5 9.6 5H2.9" },
  { part: "head", as: "line", d: "M5.7 8.5C5.14 6.79 4.02 5.62 2.1 5C4.02 4.38 5.14 3.21 5.7 1.5", stone: true },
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
